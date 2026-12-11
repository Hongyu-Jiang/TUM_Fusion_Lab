"""Orchestrator Service - Query decomposition, routing, and synthesis."""

import os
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
        "Calculate NDVI for this builing",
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
1. Split ONLY if question asks for MULTIPLE distinct things
2. Each sub-question = ONE queryable aspect
3. Preserve original phrasing where possible
4. Return as JSON array

EXAMPLES:
Q: "What is this building and how many doors?"
["What is this building?", "How many doors are there?"]

Q: "How many doors?"
["How many doors are there?"]

Q: "Show me spaces near the entrance on level 2"
["Which spaces are near the entrance on level 2?"]

Q: "Building history and spaces larger than 50m2"
["What is the building history?", "Which spaces are larger than 50m2?"]

Question: {question}
JSON:"""

ROUTING_PROMPT = """Route this question to the best tool.

TOOLS:
- VECTOR: Document search for context, design intent, regulations, specifications
  Keywords: design, concept, purpose, why, regulation, code, intent, background, document, philosophy, architect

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
3. BIM elements/counts/rooms/connections/IFC data/interior -> GRAPH
4. Context/design philosophy/regulations/documents -> VECTOR

Return ONLY: "vector", "graph", or "gis"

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
            'subway', 'tram', 'bus', 'station', 'route', 'path', 'walk', 'transport',
            'distance to', 'height', 'storeys', 'building height', 'how to go to', 'nearest'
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
            if "vector" in tool:
                return "vector"
            return "graph"

        except Exception as e:
            logger.warning(f"Routing failed: {e}, defaulting to graph")
            return "graph"
    
    def _execute_sub_question(self, sq: str, selected_id: Optional[str] = None) -> Dict[str, Any]:
        """Route and execute a single sub-question, returning structured result."""
        tool = self._route_sub_question(sq)
        logger.info(f"'{sq}' -> {tool}")

        if tool == "raster":
            try:
                result_text = analyze_building_surroundings(identifier=selected_id)
            except Exception as e:
                logger.error(f"Raster analysis failed: {e}")
                result_text = f"Error performing greenery analysis: {str(e)}"
                
            return {
                "sub_question": sq,
                "tool": "raster",
                "answer": result_text,
                "context": [{"type": "raster analysis result", "report": result_text}],
                "analysis_types": ["greenery"]
            }

        if tool == "vector":
            result = vector_service.query(sq)
            return {
                "sub_question": sq,
                "tool": "vector",
                "answer": result.get("answer", ""),
                "context": result.get("context", [])
            }

        if tool == "gis":
            result = postgis_service.query(sq, selected_id=selected_id)
            return {
                "sub_question": sq,
                "tool": "gis",
                "answer": result.get("answer", ""),
                "sql": result.get("query", ""),
                "context": result.get("result", []),
                "guids": result.get("guids", []),
                "analysis_types": result.get("analysis_types", [])
            }

        # Default: graph query for BIM structure
        result = graph_service.query(sq)
        return {
            "sub_question": sq,
            "tool": "graph",
            "answer": result.get("answer", ""),
            "cypher": result.get("query", ""),
            "context": result.get("result", []),
            "guids": result.get("guids", [])
        }

    def query(self, question: str, selected_id: Optional[str] = None) -> Dict[str, Any]:
        """
        Main entry point for query processing.

        Pipeline: Decompose -> Route -> Execute -> Synthesize
        """
        try:
            # Step 1: Decompose complex question into atomic sub-questions
            sub_questions = self._decompose_question(question)
            logger.info(f"Sub-questions: {sub_questions}")

            # Step 2: Route and execute each sub-question with appropriate tool
            results = [self._execute_sub_question(sq, selected_id=selected_id) for sq in sub_questions]

            # Step 3: Aggregate metadata from all sub-results
            tools_used = list(set(r["tool"] for r in results))
            all_guids = [g for r in results for g in r.get("guids", [])]
            cypher_queries = [r["cypher"] for r in results if r.get("cypher")]
            sql_queries = [r["sql"] for r in results if r.get("sql")]
            analysis_types = list(set(
                t for r in results for t in r.get("analysis_types", [])
            ))

            # Step 4: Synthesize final answer and return unified response
            tool_label = tools_used[0] if len(tools_used) == 1 else "multi"
            return {
                "answer": self._synthesize_sub_results(question, results),
                "highlighted_guids": list(set(all_guids)),
                "tool_used": tool_label,
                "cypher_query": "\n\n".join(cypher_queries) if cypher_queries else None,
                "sql_query": "\n\n".join(sql_queries) if sql_queries else None,
                "analysis_types": analysis_types if analysis_types else None,
                "context": {"sub_results": results},
                "metadata": {"sub_questions": sub_questions, "tools_used": tools_used}
            }

        except Exception as e:
            logger.error(f"Query failed: {e}", exc_info=True)
            return {"answer": f"Error: {str(e)}", "tool_used": "error", "context": []}
    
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

Create a natural, flowing answer that addresses the original question completely.
Be concise and direct.

FINAL ANSWER:"""
            return self.llm.invoke(prompt).content.strip()

        except Exception as e:
            logger.error(f"Synthesis failed: {e}")
            return " ".join([r["answer"] for r in results if r.get("answer")])


orchestrator = OrchestratorService()
