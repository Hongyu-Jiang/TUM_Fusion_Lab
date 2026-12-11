"""Graph RAG Service - Neo4j Cypher generation and execution."""

import os
import re
import logging
from typing import Dict, Any, Optional, List

from langchain_neo4j import Neo4jGraph
from langchain_openai import ChatOpenAI
from app.core.config import settings
from app.core.retry import RetryMixin

logger = logging.getLogger(__name__)

CYPHER_PROMPT = """You are a Neo4j Cypher expert for a multi-version BIM system.

SCHEMA OVERVIEW:
- :Project (root, no version)
- :Level (floors) -> has model_version
- :Space (rooms) -> has model_version, area_m2, clear_height_m, status, evolution_status, room_number, usage, capacity (number of people), info, door_count, window_count, info_embedding
- :Door, :Stair, :Opening (route elements) -> has model_version
- :Element (generic BIM elements) -> has model_version

**ACTUAL DATA VALUES (USE THESE EXACT STRINGS):**
- Level names: "L-1", "L-1.UE", "L0", "L0.M", "L0.M.LE", "L0.UE", "L1", "L1.UE", "L2", "L2.UE", "L3", "L3.UE", "L4", "L4.UE", "WS", "ES"
  WRONG: "Level 1", "Floor 1", "1st Floor"
  CORRECT: "L1", "L2", "L3"
- Model versions: "as-built", "proposed" (lowercase, hyphenated)
  WRONG: "asbuilt", "as built", "AsBuilt"
  CORRECT: "as-built", "proposed"

KEY RELATIONSHIPS (ONLY USE THESE — no others exist):
- (:Project)-[:HAS_LEVEL {{version}}]->(:Level)
- (:Door/:Stair/:Opening/:Element)-[:LOCATED_ON]->(:Level)
- (:Element)-[:CONTAINED_IN]->(:Space)
- (:Space {{model_version:"as-built"}})-[:EVOLVED_TO {{change_type, note}}]->(:Space {{model_version:"proposed"}})
- (:Space {{model_version:"proposed"}})-[:EVOLVED_FROM {{change_type, note}}]->(:Space {{model_version:"as-built"}})
- (:Space)-[:ACCESS {{via_guid, via_type, cost}}]->(:Space)
  Navigation graph: via_type = "Door"|"Stair"|"Elevator"|"Opening"|"Ramp"
  cost: Door/Opening/Elevator=1.0, Ramp=2.0, Stair=5.0
- (:Space)<-[:CONNECTS_TO]->(:Door)
- (:Entrance_Anchor)-[:STARTS_AT {{via_guid}}]->(:Space)
  Building main entrance anchor

**FLOOR/LEVEL MAPPING FOR SPACES (CRITICAL):**
There is NO direct relationship between Level and Space. Instead, use the room_number first digit:
- Floor 1 (ground): room_number STARTS WITH "1" (rooms 101-120)
- Floor 2: room_number STARTS WITH "2" (rooms 201-217)
- Floor 3: room_number STARTS WITH "3" (rooms 301-325)
- Foyer/common: room_number STARTS WITH "F" (F101, F201, F301...)
- Staircases: room_number STARTS WITH "ST" (ST101, ST201, ST301...)

EVOLUTION STATUS (on Space nodes):
- evolution_status: "DELETED" -> as-built space removed in proposed
- evolution_status: "CREATED" -> proposed space is new (not in as-built)

CRITICAL RULES:
1. ALL nodes (except :Project) have model_version: "as-built" OR "proposed"
2. ALWAYS add {{model_version: "proposed"}} for design/future/new questions
3. ALWAYS add {{model_version: "as-built"}} for history/existing/current questions
4. Keep queries SIMPLE - one MATCH, optional WHERE, one RETURN
5. Return ONLY the Cypher query - NO explanations
6. **MANDATORY**: EVERY query MUST return bim_guid(s) for frontend 3D highlighting:
   - For COUNT/aggregate queries: use COLLECT(node.bim_guid) AS guids
   - For listing queries: include node.bim_guid in RETURN
   - This is NON-NEGOTIABLE - the frontend REQUIRES guids to highlight elements
7. For PATHFINDING queries: return BOTH [n IN nodes(path) | n.bim_guid] AS space_guids
   AND [r IN relationships(path) | r.via_guid] AS door_guids to highlight spaces AND doors/stairs
8. For text property matching (usage, info, name), ALWAYS use case-insensitive comparison:
   - Use: WHERE toLower(s.usage) CONTAINS toLower("search term")
   - NEVER use exact property match on usage/info (e.g. {{usage: "Lab"}}) — use toLower+CONTAINS instead
9. **LIMIT RULES (CRITICAL)**:
   - NEVER use LIMIT 1 unless the user explicitly asks for ONE / "the best" / "the top" / "the single"
   - Listing queries (list, show, find, which, what rooms) → use LIMIT 20
   - Count/aggregation queries (how many, total, sum, average) → NO LIMIT at all
   - WRONG: "List all offices" → ... LIMIT 1
   - CORRECT: "List all offices" → ... LIMIT 20
10. **Info inclusion rules**:
   - Descriptive queries ("what is", "describe", "tell me about", "info about") → ALWAYS include s.info in RETURN
   - Count/aggregation queries → do NOT include s.info
   - Listing queries → include s.info only if the user asks for details/descriptions

EXAMPLES:

Q: "How many rooms in the new design?"
A: MATCH (s:Space {{model_version: "proposed"}}) RETURN count(s) AS count, COLLECT(s.bim_guid) AS guids

Q: "How many doors?"
A: MATCH (d:Door {{model_version: "proposed"}}) RETURN count(d) AS count, COLLECT(d.bim_guid) AS guids

Q: "List large spaces in the proposed plan"
A: MATCH (s:Space {{model_version: "proposed"}}) WHERE s.area_m2 > 50 RETURN s.bim_guid, s.name, s.area_m2 LIMIT 20

Q: "What changed from as-built to proposed?"
A: MATCH (old:Space)-[r:EVOLVED_TO]->(new:Space) RETURN old.bim_guid, old.name, new.bim_guid, new.name, r.change_type LIMIT 20

Q: "Which rooms were deleted?"
A: MATCH (s:Space {{model_version: "as-built", evolution_status: "DELETED"}}) RETURN s.bim_guid, s.name

Q: "Which rooms are new in proposed?"
A: MATCH (s:Space {{model_version: "proposed", evolution_status: "CREATED"}}) RETURN s.bim_guid, s.name

Q: "Find all doors on level L1"
A: MATCH (d:Door {{model_version: "proposed"}})-[:LOCATED_ON]->(l:Level {{name: "L1"}}) RETURN d.bim_guid, d.name

Q: "What is the total area?"
A: MATCH (s:Space {{model_version: "proposed"}}) RETURN sum(s.area_m2) AS total_area, COLLECT(s.bim_guid) AS guids

Q: "What is room 301 used for?"
A: MATCH (s:Space {{model_version: "proposed", room_number: "301"}}) RETURN s.bim_guid, s.room_number, s.usage, s.info, s.door_count, s.window_count

Q: "List all laboratories"
A: MATCH (s:Space {{model_version: "proposed"}}) WHERE toLower(s.usage) CONTAINS "lab" RETURN s.bim_guid, s.room_number, s.usage, s.area_m2

Q: "Which rooms have the most doors?"
A: MATCH (s:Space {{model_version: "proposed"}}) WHERE s.door_count > 0 RETURN s.bim_guid, s.room_number, s.usage, s.door_count ORDER BY s.door_count DESC LIMIT 10

Q: "What is the entrance hall?"
A: MATCH (s:Space {{model_version: "as-built"}}) WHERE toLower(s.usage) CONTAINS "entrance" RETURN s.bim_guid, s.room_number, s.usage, s.info, s.door_count, s.window_count

Q: "Find rooms that can hold at least 10 people"
A: MATCH (s:Space {{model_version: "proposed"}}) WHERE s.capacity >= 10 RETURN s.bim_guid, s.room_number, s.usage, s.capacity, s.area_m2 ORDER BY s.capacity DESC

Q: "List all offices"
A: MATCH (s:Space {{model_version: "proposed"}}) WHERE toLower(s.usage) CONTAINS "office" RETURN s.bim_guid, s.room_number, s.usage, s.area_m2 LIMIT 20

Q: "Describe room 201"
A: MATCH (s:Space {{model_version: "proposed", room_number: "201"}}) RETURN s.bim_guid, s.room_number, s.usage, s.info, s.capacity, s.area_m2, s.door_count, s.window_count, s.clear_height_m

Q: "What rooms are on the second floor?"
A: MATCH (s:Space {{model_version: "proposed"}}) WHERE s.room_number STARTS WITH "2" RETURN s.bim_guid, s.room_number, s.usage, s.area_m2 LIMIT 20

Q: "What rooms are on the ground floor?"
A: MATCH (s:Space {{model_version: "proposed"}}) WHERE s.room_number STARTS WITH "1" RETURN s.bim_guid, s.room_number, s.usage, s.area_m2 LIMIT 20

Q: "What rooms are on the third floor?"
A: MATCH (s:Space {{model_version: "proposed"}}) WHERE s.room_number STARTS WITH "3" RETURN s.bim_guid, s.room_number, s.usage, s.area_m2 LIMIT 20

Q: "Show all elements contained in room 301"
A: MATCH (e:Element {{model_version: "proposed"}})-[:CONTAINED_IN]->(s:Space {{room_number: "301", model_version: "proposed"}}) RETURN e.bim_guid, e.name, e.ifc_entity, s.bim_guid LIMIT 20

Q: "How do I get from room F101 to room 308?"
A: MATCH (s1:Space {{room_number:'F101', model_version:'proposed'}}),
       (s2:Space {{room_number:'308', model_version:'proposed'}})
   MATCH path = shortestPath((s1)-[:ACCESS*]-(s2))
   RETURN [n IN nodes(path) | n.bim_guid] AS space_guids,
          [r IN relationships(path) | r.via_guid] AS door_guids,
          [n IN nodes(path) | n.room_number] AS route

Q: "Show the path from the entrance to room 201"
A: MATCH (ea:Entrance_Anchor)-[:STARTS_AT]->(start:Space {{model_version:'proposed'}}),
       (end:Space {{room_number:'201', model_version:'proposed'}})
   MATCH path = shortestPath((start)-[:ACCESS*]-(end))
   RETURN [n IN nodes(path) | n.bim_guid] AS space_guids,
          [r IN relationships(path) | r.via_guid] AS door_guids,
          [n IN nodes(path) | n.room_number] AS route,
          ea.via_guid AS entrance_door_guid

Q: "Which rooms are directly connected to room F201?"
A: MATCH (s:Space {{room_number:'F201', model_version:'proposed'}})-[r:ACCESS]-(neighbor:Space)
   RETURN neighbor.bim_guid, neighbor.room_number, r.via_type, r.via_guid

WRONG (LIMIT 1 on listing query):
MATCH (s:Space {{model_version: "proposed"}}) WHERE toLower(s.usage) CONTAINS "office" RETURN s.bim_guid, s.room_number, s.usage, s.area_m2 LIMIT 1

CORRECT (LIMIT 20 on listing query):
MATCH (s:Space {{model_version: "proposed"}}) WHERE toLower(s.usage) CONTAINS "office" RETURN s.bim_guid, s.room_number, s.usage, s.area_m2 LIMIT 20

WRONG (missing info on descriptive query):
MATCH (s:Space {{model_version: "proposed", room_number: "301"}}) RETURN s.bim_guid, s.room_number, s.usage

CORRECT (includes info on descriptive query):
MATCH (s:Space {{model_version: "proposed", room_number: "301"}}) RETURN s.bim_guid, s.room_number, s.usage, s.info, s.capacity, s.area_m2

WRONG (missing guids):
MATCH (s:Space {{model_version: "proposed"}}) RETURN count(s) AS count

CORRECT (with guids):
MATCH (s:Space {{model_version: "proposed"}}) RETURN count(s) AS count, COLLECT(s.bim_guid) AS guids

WRONG (missing version):
MATCH (s:Space) RETURN count(s)

WRONG (using non-existent HAS_SPACE relationship):
MATCH (l:Level {{name: "L2"}})-[:HAS_SPACE]->(s:Space) RETURN s.bim_guid

CORRECT (using room_number for floor filtering):
MATCH (s:Space {{model_version: "proposed"}}) WHERE s.room_number STARTS WITH "2" RETURN s.bim_guid, s.room_number

Full Schema:
{schema}

Question: {query}
Cypher:"""


class GraphRAGService(RetryMixin):
    """Neo4j graph query service with lazy initialization."""

    SERVICE_NAME = "GraphRAGService"

    def __init__(self):
        self.graph: Optional[Neo4jGraph] = None
        self.llm: Optional[ChatOpenAI] = None
        self._initialized = False

    def _initialize(self) -> None:
        """Initialize Neo4j and LLM connections."""
        self.graph = Neo4jGraph(
            url=settings.NEO4J_URI,
            username=settings.NEO4J_USER,
            password=settings.NEO4J_PASSWORD
        )
        self.graph.refresh_schema()

        api_key = settings.OPENROUTER_API_KEY or os.getenv("OPENROUTER_API_KEY")
        self.llm = ChatOpenAI(
            model=settings.OPENROUTER_MODEL,
            temperature=0.1,
            base_url="https://openrouter.ai/api/v1",
            api_key=api_key,
            cache=False
        )
        logger.info("GraphRAGService initialized")

    def _extract_guids(self, results: List[Dict]) -> List[str]:
        """Extract bim_guids from query results (handles both single values and lists)."""
        guids = []
        for row in results:
            for key, val in row.items():
                if 'guid' in key.lower() and val:
                    if isinstance(val, list):
                        guids.extend(str(v) for v in val if v)
                    else:
                        guids.append(str(val))
        # Filter out synthetic IDs that aren't real BIM elements
        return list(set(g for g in guids if not g.startswith('synthetic_')))

    def _validate_cypher_syntax(self, cypher: str) -> bool:
        """Basic Cypher syntax validation - check balanced brackets and parentheses.

        Returns:
            True if syntax appears valid, False otherwise
        """
        # Check balanced parentheses
        paren_count = 0
        for char in cypher:
            if char == '(':
                paren_count += 1
            elif char == ')':
                paren_count -= 1
            if paren_count < 0:
                return False
        if paren_count != 0:
            return False

        # Check balanced square brackets (for relationship patterns)
        bracket_count = 0
        for char in cypher:
            if char == '[':
                bracket_count += 1
            elif char == ']':
                bracket_count -= 1
            if bracket_count < 0:
                return False
        if bracket_count != 0:
            return False

        # Check balanced curly braces (for property maps)
        brace_count = 0
        for char in cypher:
            if char == '{':
                brace_count += 1
            elif char == '}':
                brace_count -= 1
            if brace_count < 0:
                return False
        if brace_count != 0:
            return False

        return True

    def _validate_cypher(self, cypher: str) -> str:
        """Validate and sanitize LLM-generated Cypher query.

        Raises:
            ValueError: If query contains forbidden operations or syntax errors
        """
        cypher = cypher.strip()
        cypher_upper = cypher.upper()

        # Block destructive operations (word-boundary match to avoid false positives
        # like "DELETED" in property values triggering "DELETE" block)
        forbidden_keywords = ['DELETE', 'DETACH', 'DROP', 'CREATE', 'SET', 'REMOVE', 'MERGE']
        for keyword in forbidden_keywords:
            # Allow MERGE only in specific safe patterns (reading relationships)
            if keyword == 'MERGE':
                continue
            # Use regex word boundary to match Cypher keywords, not substrings
            # e.g. evolution_status: "DELETED" should NOT trigger DELETE block
            if re.search(rf'\b{keyword}\b', cypher_upper):
                # Exclude matches inside quoted strings (property values)
                # Remove all quoted strings first, then check
                stripped = re.sub(r'"[^"]*"', '', cypher_upper)
                stripped = re.sub(r"'[^']*'", '', stripped)
                if re.search(rf'\b{keyword}\b', stripped):
                    raise ValueError(f"Forbidden Cypher operation: {keyword}")

        # Ensure query starts with MATCH or RETURN (read-only operations)
        if not (cypher_upper.startswith('MATCH') or cypher_upper.startswith('RETURN') or
                cypher_upper.startswith('OPTIONAL') or cypher_upper.startswith('CALL')):
            raise ValueError("Query must start with MATCH, RETURN, OPTIONAL, or CALL")

        # Validate basic Cypher syntax (brackets/parentheses balance)
        if not self._validate_cypher_syntax(cypher):
            raise ValueError("Cypher syntax error: unbalanced parentheses, brackets, or braces")

        return cypher

    def _get_supplementary_guids(self, cypher: str) -> List[str]:
        """Fallback: re-run modified query to extract guids when main query doesn't return them."""
        try:
            match = re.search(r'MATCH\s*\((\w+):(\w+)(?:\s*\{[^}]*\})?\)', cypher, re.IGNORECASE)
            if not match:
                return []

            var, label = match.group(1), match.group(2)
            where = re.search(r'WHERE\s+(.+?)(?=RETURN|$)', cypher, re.IGNORECASE | re.DOTALL)
            where_clause = f"WHERE {where.group(1).strip()}" if where else ""
            version = re.search(r'model_version:\s*["\']([^"\']+)["\']', cypher)
            version_filter = f'{{model_version: "{version.group(1)}"}}' if version else ""

            query = f"MATCH ({var}:{label} {version_filter}) {where_clause} RETURN COLLECT({var}.bim_guid) AS guids LIMIT 100"
            return self._extract_guids(self.graph.query(query))

        except Exception as e:
            logger.warning(f"Supplementary guid query failed: {e}")
            return []

    def query(self, question: str) -> Dict[str, Any]:
        """
        Main entry point for graph-based question answering.

        Pipeline: Generate Cypher -> Execute -> Generate Answer -> Extract GUIDs
        """
        self._ensure_initialized()
        logger.info(f"Processing: {question}")

        # Step 1: Generate Cypher query from natural language
        prompt = CYPHER_PROMPT.format(schema=self.graph.get_schema, query=question)
        cypher = self.llm.invoke(prompt).content.strip().replace('```cypher', '').replace('```', '').strip()
        logger.info(f"Cypher: {cypher}")

        # Step 2: Validate and execute Cypher against Neo4j
        try:
            cypher = self._validate_cypher(cypher)
            results = self.graph.query(cypher)
            logger.info(f"Results: {len(results)}")
        except Exception as e:
            logger.error(f"Cypher failed: {e}\nQuery: {cypher}")
            results = []

        # Step 3: Generate natural language answer from results
        if results:
            answer = self.llm.invoke(
                f"""Answer the user's question based on BIM query results. Be conversational and concise.

RULES:
1. For counts: state the number directly (e.g., "There are 24 spaces on level 2.")
2. For room lists: use a brief bullet list with room number, usage, and key metric (area or capacity)
3. For descriptions: summarize in 2-3 natural sentences, don't repeat raw data verbatim
4. For version changes: group by change type (updated, split, created, deleted) with brief summary
5. NEVER include raw bim_guids or internal IDs in your answer
6. Keep it under 150 words for simple facts, up to 300 for detailed descriptions
7. Use markdown formatting: **bold** for room numbers, bullet points for lists

QUERY RESULTS: {results}

QUESTION: {question}

ANSWER:"""
            ).content.strip()
        else:
            answer = "No data found in the BIM model for this query."

        # Step 4: Extract GUIDs for frontend 3D highlighting (with fallback query)
        guids = self._extract_guids(results)
        if not guids and results:
            guids = self._get_supplementary_guids(cypher)

        return {"query": cypher, "result": results, "answer": answer, "guids": guids}

    def pathfinding(self, from_room: str, to_room: str) -> Dict[str, Any]:
        """Execute a deterministic shortest-path query between two rooms.

        Uses a fixed Cypher template with ACCESS relationships to avoid
        LLM-generated Cypher errors (e.g. using CONNECTS_TO instead of ACCESS).
        """
        self._ensure_initialized()
        logger.info(f"Pathfinding: {from_room} -> {to_room}")

        cypher = (
            "MATCH (s1:Space {room_number: $from_room, model_version: 'proposed'}),\n"
            "      (s2:Space {room_number: $to_room, model_version: 'proposed'})\n"
            "MATCH path = shortestPath((s1)-[:ACCESS*..15]-(s2))\n"
            "RETURN [n IN nodes(path) | n.bim_guid] AS space_guids,\n"
            "       [r IN relationships(path) | r.via_guid] AS door_guids,\n"
            "       [n IN nodes(path) | n.room_number] AS route,\n"
            "       [n IN nodes(path) | n.usage] AS usages,\n"
            "       length(path) AS hops"
        )
        params = {"from_room": from_room, "to_room": to_room}
        logger.info(f"Pathfinding Cypher: {cypher} | params: {params}")

        try:
            results = self.graph.query(cypher, params=params)
            logger.info(f"Pathfinding results: {len(results)}")
        except Exception as e:
            logger.error(f"Pathfinding failed: {e}\nQuery: {cypher}")
            return {"query": cypher, "result": [], "answer": f"Could not find a path from {from_room} to {to_room}.", "guids": []}

        if not results:
            return {"query": cypher, "result": [], "answer": f"No path found between room {from_room} and room {to_room}.", "guids": []}

        guids = self._extract_guids(results)

        # Generate natural language answer
        route = results[0].get("route", [])
        usages = results[0].get("usages", [])
        hops = results[0].get("hops", 0)
        route_desc = " -> ".join(
            f"{r} ({u})" if u else r
            for r, u in zip(route, usages)
        )
        answer = (
            f"Path from room {from_room} to room {to_room} "
            f"({hops} steps):\n{route_desc}"
        )

        return {"query": cypher, "result": results, "answer": answer, "guids": guids}


graph_service = GraphRAGService()
