"""Orchestrator Service - Query decomposition, routing, and synthesis."""

import os
import re
import logging
import json
import random
from typing import Dict, Any, List, Optional

from langchain_openai import ChatOpenAI
from app.core.config import settings
from app.core.retry import RetryMixin
from app.services.tools.graph_db import graph_service
from app.services.tools.vector_store import vector_service
from app.services.tools.gis_db import postgis_service
from app.services.tools.spatial_db import analyze_building_surroundings

logger = logging.getLogger(__name__)

# Suggestion pool - larger set to randomly sample from (categorized by query type)
SUGGESTION_POOL = {
    "spatial": [
        "Show the space layout on level L1",
        "List all meeting rooms",
        "Find spaces larger than 50m²",
        "What rooms are on L2?",
        "Which space has the largest area?",
        "Show all office spaces",
        "How many spaces are on L0?",
        "List all corridors",
        "Show spaces on level L3",
        "How many floors does the building have?",
    ],
    "navigation": [
        "Which spaces can I reach from the entrance?",
        "What doors are on level L2?",
        "Which spaces are connected?",
        "Where is the building entrance?",
        "List all stair locations",
        "Which doors connect to the corridor?",
        "Where are the elevators?",
        "Show the path from L1 to L3",
        "Show all entry points",
        "Which spaces have multiple doors?",
    ],
    "version": [
        "What changed between versions?",
        "Which rooms were deleted?",
        "What new spaces were added?",
        "How many rooms in the proposed version?",
        "Compare as-built and proposed",
        "Which spaces changed in area?",
        "Show all version changes",
        "What was added in the new design?",
        "What spaces existed in the original?",
        "Compare floor layouts between versions",
    ],
    "gis": [
        "What are the heights of surrounding buildings?",
        "What is the noise level in this area?",
        "Which facade has the highest solar radiation?",
        "How many buildings are nearby?",
        "Is the area quiet or noisy?",
        "Solar potential of the south facade",
        "Which nearby building is the tallest?",
        "Show all noise zones",
        "Solar potential of the east facade",
        "Average height of surrounding buildings",
        "List nearby tram stations",
        "Distance to nearest bus stop",
        "How far is the nearest subway station?",
        "Show walking route to nearest tram station",
    ],
    "raster": [
        "Analyze the greenery around the building",
        "What is the vegetation coverage here?",
        "Calculate NDVI for this building",
        "Is there enough green space nearby?",
    ],
    "element": [
        "How many doors are in the building?",
        "List all stairs",
        "Show all elevator locations",
        "How many openings are there?",
        "How many doors on L1?",
        "Show all ramps",
        "List furniture in the building",
        "List all equipment elements",
    ],
    "room_description": [
        "Find a room suitable for collaborative work",
        "Which rooms relate to electromagnetic testing?",
        "Describe room 301",
        "What kind of room is suitable for meetings?",
        "Find a space for laboratory work",
        "Which room has the most natural light?",
        "Tell me about the offices on level L2",
        "What rooms are related to research?",
    ],
    "general": [
        "List all levels",
        "How many rooms in the building?",
        "Show all door locations",
        "Building basic information",
        "How many total spaces?",
        "Show building overview",
        "What data is available?",
        "What is the total building area?",
    ],
}

NUM_SUGGESTIONS = 3


def _get_query_category(question: str) -> str:
    """Categorize question for fallback suggestions."""
    q = question.lower()
    if any(kw in q for kw in ["raster", "vegetation", "greenery", "ndvi", "vegetation index","tree","trees","park","nature"]):
        return "raster"
    if any(kw in q for kw in ["noise", "solar", "surrounding", "height", "urban", "citygml", "facade","transport","subway","tram","bus","station","environment","radiation"]):
        return "gis"
    if any(kw in q for kw in ["change", "version", "delete", "new", "evolve", "as-built", "proposed", "compare"]):
        return "version"
    if any(kw in q for kw in ["describe room", "room suitable", "room for", "what kind of room", "room related", "find a space", "room about", "room with", "which room has", "tell me about room", "what is room"]):
        return "room_description"
    if any(kw in q for kw in ["path", "route", "connect", "reach", "entrance", "door", "stair", "navigation", "access"]):
        return "navigation"
    if any(kw in q for kw in ["space", "room", "area", "floor", "level", "layout"]):
        return "spatial"
    if any(kw in q for kw in ["element", "furniture", "equipment", "ramp", "elevator", "opening"]):
        return "element"
    return "general"


def _build_fallback_response(question: str) -> str:
    """Build helpful fallback response with randomized suggestions."""
    category = _get_query_category(question)

    # Get category-specific suggestions + some general ones
    category_pool = SUGGESTION_POOL.get(category, [])
    general_pool = SUGGESTION_POOL.get("general", [])

    # Combine: 2 from category + 1 from general (randomized)
    if category != "general":
        cat_samples = random.sample(category_pool, min(2, len(category_pool)))
        gen_samples = random.sample(general_pool, min(1, len(general_pool)))
        suggestions = cat_samples + gen_samples
    else:
        suggestions = random.sample(general_pool, min(NUM_SUGGESTIONS, len(general_pool)))

    random.shuffle(suggestions)
    suggestions_text = "\n".join(f"  - {s}" for s in suggestions)

    return (
        f"No exact match found. The information may not be in the system, "
        f"or the query used non-standard terms.\n\n"
        f"Try these queries instead:\n{suggestions_text}"
    )


DECOMPOSITION_PROMPT = """Decompose this question into atomic sub-questions.

RULES:
1. Split ONLY if the question asks for MULTIPLE DISTINCT things (different topics/tools)
2. DO NOT split a single intent with qualifiers — "room for X with Y capacity" is ONE question
3. DO NOT create sub-questions that lose context from the original (e.g., never split "nearest subway and how far" into "how far is it?" without the subject)
4. Synonyms or near-synonyms do NOT need splitting — "vegetation and greenery" = ONE concept
5. Return as JSON array

EXAMPLES:
Q: "What is this building and how many doors?"
["What is this building?", "How many doors are there?"]

Q: "Find a space suitable for a workshop with at least 20 people"
["Find a space suitable for a workshop with at least 20 people"]

Q: "How many doors?"
["How many doors are there?"]

Q: "Show me spaces near the entrance on level 2"
["Which spaces are near the entrance on level 2?"]

Q: "What is the nearest subway station and how far is it?"
["What is the nearest subway station and how far is it?"]

Q: "How much vegetation and greenery surrounds the building?"
["How much vegetation and greenery surrounds the building?"]

Q: "Building history and spaces larger than 50m2"
["What is the building history?", "Which spaces are larger than 50m2?"]

Q: "Describe room 101 and what changed between versions"
["Describe room 101", "What changed between the as-built and proposed versions?"]

Question: {question}
JSON:"""

ROUTING_PROMPT = """Route this question to the best tool.

TOOLS:
- VECTOR: Document search for context, design intent, regulations, specifications
  Keywords: design, concept, purpose, why, regulation, code, intent, background, document, philosophy, architect

- ROOM_VECTOR: Semantic search over room/space descriptions — find rooms by description, suitability, or purpose
  Keywords: describe room, room suitable for, what kind of room, room for, find a space, room related to, room about, which room has

- GRAPH: Neo4j for BIM structure - rooms, doors, levels, elements, counts, connections, VERSION CHANGES
  Keywords: how many rooms, count, list spaces, doors, stairs, elevators, connects, floor, level, IFC, BIM elements
  **VERSION COMPARISON KEYWORDS (ALWAYS USE GRAPH):** changed, difference, evolution, evolved, comparison, what changed, modifications, as-built, proposed, version, deleted rooms, new rooms, added, removed

- GIS: PostGIS for URBAN CONTEXT, ENVIRONMENTAL analysis and TRANSPORT
  Available data:
  * Transport: subway, tram, bus stations, distances, wheelchair accessibility
  * Navigation: Walking routes, service areas, paths to/from stations, street quality (lit, surface)
  * Noise zones - quiet areas (<50dB) and moderate areas (50-60dB)
  * Solar analysis - facade solar potential, orientation, annual kWh
  * Building dimensions and 3D footprints
  * General urban context - surrounding buildings, heights, storeys
  Keywords: noise, noisy, quiet, solar, sun, radiation, facade orientation, surrounding buildings, nearby buildings, urban context, building height, storeys, CityGML, environment, subway, tram, bus, station, how to go to, route, path, walk, distance

DECISION LOGIC (IN ORDER):
1. Version comparison/changes/evolution/as-built vs proposed -> GRAPH (uses EVOLVED_TO relationships)
2. Noise/solar/surrounding buildings/urban context/CityGML/building heights -> GIS
3. Room descriptions/suitability/find room by description/what kind of room -> ROOM_VECTOR
4. BIM elements/counts/rooms/connections/IFC data/interior -> GRAPH
5. Context/design philosophy/regulations/documents -> VECTOR

Return ONLY: "vector", "room_vector", "graph", or "gis"

Question: {sub_question}
Tool:"""


class OrchestratorService(RetryMixin):
    """Orchestrator with lazy initialization and retry logic."""

    SERVICE_NAME = "Orchestrator"

    def __init__(self):
        self.llm: Optional[ChatOpenAI] = None
        self._initialized = False

    def _initialize(self) -> None:
        """Initialize LLM for tool selection."""
        api_key = settings.OPENROUTER_API_KEY or os.getenv("OPENROUTER_API_KEY")
        model = settings.OPENROUTER_MODEL

        self.llm = ChatOpenAI(
            model=model,
            temperature=0.1,
            base_url="https://openrouter.ai/api/v1",
            api_key=api_key,
            cache=False
        )
        logger.info("Orchestrator initialized")
    
    def _decompose_question(self, question: str) -> List[str]:
        """Decompose complex question into atomic sub-questions."""
        try:
            self._ensure_initialized()
            response = self.llm.invoke(DECOMPOSITION_PROMPT.format(question=question))
            content = response.content.strip()

            # Clean markdown artifacts
            if '```' in content:
                content = content.replace('```json', '').replace('```', '').strip()

            # Primary: parse as JSON array
            try:
                sub_questions = json.loads(content)
                if isinstance(sub_questions, list) and all(isinstance(q, str) for q in sub_questions):
                    logger.info(f"Decomposed into {len(sub_questions)} sub-questions")
                    return [q for q in sub_questions if q.strip()]
            except (json.JSONDecodeError, ValueError):
                pass

            # Fallback: parse numbered list format
            skip_tokens = {'[', ']', '{', '}', '```', '```json'}
            sub_questions = []
            for line in content.split('\n'):
                clean = line.strip().lstrip('0123456789.)-• "').rstrip('",').strip()
                if clean and clean not in skip_tokens and len(clean) > 3:
                    sub_questions.append(clean)

            return sub_questions if sub_questions else [question]

        except Exception as e:
            logger.warning(f"Decomposition failed: {e}, using original question")
            return [question]
    
    def _route_sub_question(self, sub_question: str) -> str:
        """Route a single sub-question to vector, graph, or gis.

        Uses keyword-based pre-routing for critical cases, then falls back to LLM routing.
        """
        q_lower = sub_question.lower()

        # PRE-ROUTING: Version comparison MUST go to graph (uses EVOLVED_TO relationships)
        version_keywords = [
            'changed', 'change', 'difference', 'evolution', 'evolved',
            'comparison', 'compare', 'as-built', 'as built', 'proposed',
            'version', 'deleted', 'removed', 'added', 'new rooms', 'modifications'
        ]
        if any(kw in q_lower for kw in version_keywords):
            logger.info(f"Pre-routed to graph (version keyword detected): {sub_question}")
            return "graph"

        # PRE-ROUTING: Indoor navigation / pathfinding — always graph
        navigation_keywords = [
            'how to get to room', 'path from room', 'navigate to room', 'way from room',
            'get from room', 'path to room', 'way to room', 'from room', 'to room',
            'indoor path', 'indoor route', 'indoor navigation', 'shortest path',
            'shortest route', 'route from room', 'walk from room',
        ]
        if any(kw in q_lower for kw in navigation_keywords):
            logger.info(f"Pre-routed to graph (navigation keyword detected): {sub_question}")
            return "graph"

        # PRE-ROUTING: Capacity / numerical room filter queries — always graph
        capacity_keywords = [
            'capacity', 'people', 'person', 'hold more', 'hold at least',
            'accommodate', 'seat', 'occupancy', 'fit more',
        ]
        if any(kw in q_lower for kw in capacity_keywords):
            logger.info(f"Pre-routed to graph (capacity keyword detected): {sub_question}")
            return "graph"

        # PRE-ROUTING: Room vector for semantic room description queries
        room_vector_keywords = [
            'describe room', 'room suitable for', 'room for', 'what kind of room',
            'room about', 'room related to', 'find a space for', 'room with',
            'which room has', 'tell me about room', 'what is room',
        ]
        if any(kw in q_lower for kw in room_vector_keywords):
            logger.info(f"Pre-routed to room_vector (room description keyword detected): {sub_question}")
            return "room_vector"

        raster_keywords = [
            'raster', 'vegetation', 'greenery', 'ndvi', 'vegetation index',
            'tree', 'trees', 'park', 'nature', 'coverage'
        ]
        if any(kw in q_lower for kw in raster_keywords):
            logger.info(f"Pre-routed to raster (raster keyword detected): {sub_question}")
            return "raster"

        # PRE-ROUTING: GIS keywords for environmental/urban queries
        gis_keywords = [
            'noise', 'solar', 'surrounding', 'nearby building', 'urban',
            'citygml', 'environment', 'radiation', 'facade orientation', 'accessibility',
            'subway', 'tram', 'bus', 'station', 'walking route', 'transport',
            'distance to', 'building height', 'storeys', 'how to go to',
            'nearest station', 'nearest stop', 'nearest bus', 'nearest tram', 'nearest subway'
        ]
        if any(kw in q_lower for kw in gis_keywords):
            logger.info(f"Pre-routed to gis (GIS keyword detected): {sub_question}")
            return "gis"

        # LLM-based routing for ambiguous questions
        try:
            self._ensure_initialized()
            prompt = ROUTING_PROMPT.format(sub_question=sub_question)
            response = self.llm.invoke(prompt)
            tool = response.content.strip().lower()

            if "gis" in tool:
                return "gis"
            if "room_vector" in tool:
                return "room_vector"
            if "vector" in tool:
                return "vector"
            return "graph"

        except Exception as e:
            logger.warning(f"Routing failed: {e}, defaulting to graph")
            return "graph"
    
    def _is_room_related_query(self, sub_question: str) -> bool:
        """Check if a query is related to rooms/spaces (for hybrid vector augmentation)."""
        room_indicators = [
            'room', 'space', 'office', 'lab', 'corridor', 'meeting',
            'hall', 'lobby', 'toilet', 'kitchen', 'storage', 'workshop',
            'classroom', 'lecture', 'seminar', 'studio',
        ]
        return any(kw in sub_question.lower() for kw in room_indicators)

    def _execute_sub_question(self, sq: str, selected_id: Optional[str] = None) -> Dict[str, Any]:
        """Route and execute a single sub-question, returning structured result."""
        tool = self._route_sub_question(sq)
        return self._execute_tool(sq, tool, selected_id)

    def _try_fast_route(self, question: str) -> Optional[str]:
        """Try keyword-based routing without LLM decomposition.

        Returns tool name if a confident match is found, None if the question
        likely needs decomposition (multi-intent).
        """
        q = question.lower()

        # --- Safety check: detect multi-intent questions ---
        # If the question matches keywords from 2+ different tool categories,
        # it likely needs decomposition. Fall back to full path.
        _tool_keyword_groups = {
            "graph": ['how many', 'count', 'list', 'show all', 'level', 'floor', 'door', 'stair', 'elevator',
                       'changed', 'change', 'evolution', 'as-built', 'proposed', 'version', 'compare',
                       'navigate', 'path to', 'how to get to room', 'way to room', 'get from room',
                       'from room', 'to room', 'indoor path', 'shortest path', 'route from room',
                       'capacity', 'people', 'person', 'hold more', 'accommodate', 'seat'],
            "gis": ['noise', 'solar', 'subway', 'tram', 'bus', 'station', 'walking route', 'transport', 'surrounding'],
            "raster": ['vegetation', 'greenery', 'ndvi', 'tree', 'green coverage'],
            "room_vector": ['describe room', 'room suitable', 'find a space', 'room for', 'which room'],
            "vector": ['design concept', 'regulation', 'architect', 'philosophy', 'intent'],
        }
        matched_tools = [tool for tool, kws in _tool_keyword_groups.items() if any(kw in q for kw in kws)]
        if len(matched_tools) > 1:
            logger.info(f"Multi-tool keywords detected ({matched_tools}), using full decomposition path")
            return None

        # --- Single-intent fast route (priority order) ---
        # Navigation / pathfinding — always graph (keywords include "room" to disambiguate from GIS routes)
        if any(kw in q for kw in ['how to get to room', 'path from room', 'navigate to room', 'way from room',
                                     'from room', 'to room', 'indoor path', 'indoor route',
                                     'shortest path', 'shortest route', 'route from room']):
            return "graph"
        # Version comparison — always graph
        if any(kw in q for kw in ['changed', 'change', 'evolution', 'as-built', 'proposed', 'version', 'compare']):
            return "graph"
        # Capacity / numerical room filter — always graph (must come before room_vector)
        if any(kw in q for kw in ['capacity', 'people', 'person', 'hold more', 'hold at least',
                                     'accommodate', 'seat', 'occupancy', 'fit more']):
            return "graph"
        # Raster
        if any(kw in q for kw in ['vegetation', 'greenery', 'ndvi', 'tree', 'green coverage']):
            return "raster"
        # Room vector — semantic room search
        if any(kw in q for kw in ['describe room', 'room suitable', 'find a space', 'room for', 'which room']):
            return "room_vector"
        # GIS
        if any(kw in q for kw in ['noise', 'solar', 'subway', 'tram', 'bus', 'station', 'walking route', 'transport', 'surrounding']):
            return "gis"
        # Document/design
        if any(kw in q for kw in ['design concept', 'regulation', 'architect', 'philosophy', 'intent']):
            return "vector"
        # Graph — BIM structure (most common)
        if any(kw in q for kw in ['how many', 'count', 'list', 'show all', 'level', 'floor', 'door', 'stair', 'elevator']):
            return "graph"

        return None

    # Ground-floor foyer — used as the default indoor starting point
    ENTRANCE_ROOM = "F101"

    def _try_end_to_end_navigation(
        self, question: str, selected_id: Optional[str] = None
    ) -> Optional[List[Dict[str, Any]]]:
        """Detect combined outdoor+indoor navigation: station → building → room.

        Returns a list of two sub-results (GIS + Graph) when the question asks
        for a route from a public-transport station to a specific room, or None
        if the pattern doesn't match.
        """
        q = question.lower()

        station_keywords = [
            'subway', 'metro', 'tram', 'bus', 'station', 'stop',
            'u-bahn', 's-bahn', 'ubahn', 'sbahn',
        ]
        has_station = any(kw in q for kw in station_keywords)
        room_match = re.search(r'room\s+(\w+)', q, re.IGNORECASE)

        if not has_station or not room_match:
            return None

        target_room = room_match.group(1).upper()
        if not re.match(r'^(?:\d|F|ST)', target_room):
            return None

        logger.info(f"End-to-end navigation: station -> {self.ENTRANCE_ROOM} -> {target_room}")

        # --- Part 1: GIS outdoor walking route ---
        # Strip the indoor portion so GIS only sees the outdoor question
        outdoor_q = re.sub(
            r'(?:,?\s*and)?\s*(?:the\s+)?(?:indoor\s+)?(?:path|route|navigation|way)\s+'
            r'(?:from\s+(?:the\s+)?(?:entrance|building)\s+)?to\s+room\s+\w+',
            '', question, flags=re.IGNORECASE
        ).strip().rstrip('.,;') or question
        gis_result = self._execute_tool(outdoor_q, "gis", selected_id)

        # --- Part 2: Graph indoor pathfinding (deterministic) ---
        indoor_raw = graph_service.pathfinding(self.ENTRANCE_ROOM, target_room)
        indoor_result = {
            "sub_question": f"Indoor path from entrance to room {target_room}",
            "tool": "graph",
            "answer": indoor_raw.get("answer", ""),
            "cypher": indoor_raw.get("query", ""),
            "context": indoor_raw.get("result", []),
            "guids": indoor_raw.get("guids", []),
        }

        return [gis_result, indoor_result]

    def query(self, question: str, selected_id: Optional[str] = None) -> Dict[str, Any]:
        """
        Main entry point for query processing.

        End-to-end: station + room → GIS outdoor route + Graph indoor path
        Fast path:  keyword match → skip decomposition → single tool → skip synthesis
        Full path:  Decompose → Route → Execute each → Synthesize
        """
        try:
            # === END-TO-END NAVIGATION: station → building → room ===
            e2e_results = self._try_end_to_end_navigation(question, selected_id)
            if e2e_results:
                return self._build_response(question, e2e_results)

            # === FAST PATH: skip decomposition if keyword routing is confident ===
            fast_tool = self._try_fast_route(question)
            if fast_tool:
                logger.info(f"Fast path: '{question}' -> {fast_tool}")
                result = self._execute_tool(question, fast_tool, selected_id)
                return self._build_response(question, [result])

            # === FULL PATH: decompose then route each sub-question ===
            sub_questions = self._decompose_question(question)
            logger.info(f"Sub-questions: {sub_questions}")
            results = [self._execute_sub_question(sq, selected_id=selected_id) for sq in sub_questions]

            # Single sub-question: skip synthesis LLM call
            if len(results) == 1:
                return self._build_response(question, results, skip_synthesis=True)

            return self._build_response(question, results)

        except Exception as e:
            logger.error(f"Query failed: {e}", exc_info=True)
            return {"answer": f"Error: {str(e)}", "tool_used": "error", "context": []}

    def _execute_tool(self, question: str, tool: str, selected_id: Optional[str] = None) -> Dict[str, Any]:
        """Execute a question with a specific tool (single dispatch point)."""
        logger.info(f"'{question}' -> {tool}")

        if tool == "raster":
            try:
                result_text = analyze_building_surroundings(identifier=selected_id)
            except Exception as e:
                logger.error(f"Raster analysis failed: {e}")
                result_text = f"Error performing greenery analysis: {str(e)}"
            return {
                "sub_question": question, "tool": "raster", "answer": result_text,
                "context": [{"type": "raster analysis result", "report": result_text}],
                "analysis_types": ["greenery"]
            }

        if tool == "room_vector":
            result = vector_service.query_spaces(question)
            return {
                "sub_question": question, "tool": "room_vector",
                "answer": result.get("answer", ""), "context": result.get("context", []),
                "guids": result.get("guids", [])
            }

        if tool == "vector":
            result = vector_service.query(question)
            return {
                "sub_question": question, "tool": "vector",
                "answer": result.get("answer", ""), "context": result.get("context", [])
            }

        if tool == "gis":
            result = postgis_service.query(question, selected_id=selected_id)
            return {
                "sub_question": question, "tool": "gis",
                "answer": result.get("answer", ""), "sql": result.get("query", ""),
                "context": result.get("result", []), "guids": result.get("guids", []),
                "analysis_types": result.get("analysis_types", [])
            }

        # Default: graph query for BIM structure
        # Detect room-to-room pathfinding and use deterministic Cypher template
        path_match = re.search(
            r'(?:from|between)\s+(?:room\s+)?(\w+)\s+(?:to|and)\s+(?:room\s+)?(\w+)',
            question, re.IGNORECASE
        )
        if path_match:
            from_room, to_room = path_match.group(1).upper(), path_match.group(2).upper()
            # Only intercept if both look like room numbers (digits, or F/ST prefix)
            if re.match(r'^(?:\d|F|ST)', from_room) and re.match(r'^(?:\d|F|ST)', to_room):
                logger.info(f"Pathfinding intercepted: {from_room} -> {to_room}")
                result = graph_service.pathfinding(from_room, to_room)
                return {
                    "sub_question": question, "tool": "graph",
                    "answer": result.get("answer", ""), "cypher": result.get("query", ""),
                    "context": result.get("result", []), "guids": result.get("guids", [])
                }

        result = graph_service.query(question)
        graph_guids = result.get("guids", [])

        # Hybrid augmentation: supplement graph results with vector search for room queries
        if self._is_room_related_query(question) and graph_guids:
            try:
                space_results = vector_service.search_spaces(question, limit=3)
                vector_guids = [
                    r["bim_guid"] for r in space_results
                    if r.get("bim_guid") and r.get("similarity_score", 0) > 0.75
                ]
                if vector_guids:
                    graph_guids = list(set(graph_guids + vector_guids))
                    logger.info(f"Hybrid augmentation added {len(vector_guids)} vector guids")
            except Exception as e:
                logger.warning(f"Hybrid vector augmentation failed (non-critical): {e}")

        return {
            "sub_question": question, "tool": "graph",
            "answer": result.get("answer", ""), "cypher": result.get("query", ""),
            "context": result.get("result", []), "guids": graph_guids
        }

    def _build_response(self, question: str, results: List[Dict], skip_synthesis: bool = False) -> Dict[str, Any]:
        """Build unified response from sub-results."""
        tools_used = list(set(r["tool"] for r in results))
        all_guids = [g for r in results for g in r.get("guids", [])]
        cypher_queries = [r["cypher"] for r in results if r.get("cypher")]
        sql_queries = [r["sql"] for r in results if r.get("sql")]
        analysis_types = list(set(t for r in results for t in r.get("analysis_types", [])))

        if skip_synthesis or len(results) == 1:
            answer = results[0].get("answer", "")
            # Check if the single answer is empty/no-data
            no_data = ["no data", "not found", "no result", "no match"]
            if not answer or any(ind in answer.lower() for ind in no_data):
                answer = _build_fallback_response(question)
        else:
            answer = self._synthesize_sub_results(question, results)

        return {
            "answer": answer,
            "highlighted_guids": list(set(all_guids)),
            "tool_used": tools_used[0] if len(tools_used) == 1 else "multi",
            "cypher_query": "\n\n".join(cypher_queries) if cypher_queries else None,
            "sql_query": "\n\n".join(sql_queries) if sql_queries else None,
            "analysis_types": analysis_types if analysis_types else None,
            "context": {"sub_results": results},
            "metadata": {"sub_questions": [r["sub_question"] for r in results], "tools_used": tools_used}
        }
    
    def _synthesize_sub_results(self, original_question: str, results: List[Dict]) -> str:
        """Synthesize answers from multiple sub-questions."""
        # Check if all results are empty or contain "no data" responses
        no_data_indicators = ["no data", "not found", "no result", "no match", "could not find"]
        all_empty = all(
            (not r.get("context") and r.get("tool")!="raster") or
            any(ind in r.get("answer", "").lower() for ind in no_data_indicators)
            for r in results
        )

        if all_empty:
            return _build_fallback_response(original_question)

        try:
            self._ensure_initialized()
            formatted = "\n\n".join([f"Q: {r['sub_question']}\nA: {r['answer']}" for r in results])
            prompt = f"""Combine these sub-answers into one coherent response to the original question.

ORIGINAL QUESTION: {original_question}

SUB-ANSWERS:
{formatted}

RULES:
1. Create a natural, flowing answer that addresses the original question completely
2. Summarize and INTERPRET data — do NOT dump raw database IDs, object IDs, or coordinate lists
3. For routes: describe direction, street names, and walking time — never list coordinate pairs
4. For noise/solar: summarize the overall character (e.g., "predominantly quiet with some moderate traffic noise")
5. For counts: state the number directly without meta-commentary about the data
6. For rooms: highlight the most relevant matches with key properties (area, capacity, usage)
7. Be concise — 2-4 sentences for simple questions, more for complex ones
8. If sub-answers are redundant or duplicate, merge them into one statement

FINAL ANSWER:"""
            return self.llm.invoke(prompt).content.strip()

        except Exception as e:
            logger.error(f"Synthesis failed: {e}")
            return " ".join([r["answer"] for r in results if r.get("answer")])


orchestrator = OrchestratorService()
