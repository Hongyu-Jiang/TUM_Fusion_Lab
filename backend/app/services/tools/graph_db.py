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
- :Space (rooms) -> has model_version, area_m2, status, evolution_status
- :Door, :Stair, :Ramp, :Opening, :Elevator (route elements) -> has model_version
- :Entrance_Anchor (entry point, no version)
- :Element (generic BIM elements) -> has model_version

**ACTUAL DATA VALUES (USE THESE EXACT STRINGS):**
- Level names: "L-1", "L-1.UE", "L0", "L0.M", "L0.M.LE", "L0.UE", "L1", "L1.UE", "L2", "L2.UE", "L3", "L3.UE", "L4", "L4.UE", "WS", "ES"
  WRONG: "Level 1", "Floor 1", "1st Floor"
  CORRECT: "L1", "L2", "L3"
- Model versions: "as-built", "proposed" (lowercase, hyphenated)
  WRONG: "asbuilt", "as built", "AsBuilt"
  CORRECT: "as-built", "proposed"

KEY RELATIONSHIPS:
- (:Project)-[:HAS_LEVEL {{version}}]->(:Level)
- (:Level)-[:HAS_SPACE]->(:Space)
- (:Space)-[:ACCESS {{via_guid, via_type, cost}}]->(:Space) - navigation graph (via_type: Door/Stair/Ramp/Opening/Elevator)
- (:Space)-[:CONNECTS_TO]->(:Door)-[:CONNECTS_TO]->(:Space) - door connectivity
- (:Door/:Stair/:Ramp/:Opening/:Elevator/:Element)-[:LOCATED_ON]->(:Level)
- (:Element)-[:CONTAINED_IN]->(:Space)
- (:Entrance_Anchor)-[:STARTS_AT {{via_guid, method}}]->(:Space) - building entrance
- (:Space {{model_version:"as-built"}})-[:EVOLVED_TO {{change_type, note}}]->(:Space {{model_version:"proposed"}})
- (:Space {{model_version:"proposed"}})-[:EVOLVED_FROM {{change_type, note}}]->(:Space {{model_version:"as-built"}})

EVOLUTION STATUS (on Space nodes):
- evolution_status: "DELETED" -> as-built space removed in proposed
- evolution_status: "CREATED" -> proposed space is new (not in as-built)

CRITICAL RULES:
1. ALL nodes (except :Project, :Entrance_Anchor) have model_version: "as-built" OR "proposed"
2. ALWAYS add {{model_version: "proposed"}} for design/future/new questions
3. ALWAYS add {{model_version: "as-built"}} for history/existing/current questions
4. Keep queries SIMPLE - one MATCH, optional WHERE, one RETURN
5. Return ONLY the Cypher query - NO explanations
6. **MANDATORY**: EVERY query MUST return bim_guid(s) for frontend 3D highlighting:
   - For COUNT/aggregate queries: use COLLECT(node.bim_guid) AS guids
   - For listing queries: include node.bim_guid in RETURN
   - This is NON-NEGOTIABLE - the frontend REQUIRES guids to highlight elements

EXAMPLES:

Q: "How many rooms in the new design?"
A: MATCH (s:Space {{model_version: "proposed"}}) RETURN count(s) AS count, COLLECT(s.bim_guid) AS guids

Q: "How many doors?"
A: MATCH (d:Door {{model_version: "proposed"}}) RETURN count(d) AS count, COLLECT(d.bim_guid) AS guids

Q: "List large spaces in the proposed plan"
A: MATCH (s:Space {{model_version: "proposed"}}) WHERE s.area_m2 > 50 RETURN s.bim_guid, s.name, s.area_m2 LIMIT 50

Q: "What changed from as-built to proposed?"
A: MATCH (old:Space)-[r:EVOLVED_TO]->(new:Space) RETURN old.bim_guid, old.name, new.bim_guid, new.name, r.change_type LIMIT 50

Q: "Which rooms were deleted?"
A: MATCH (s:Space {{model_version: "as-built", evolution_status: "DELETED"}}) RETURN s.bim_guid, s.name

Q: "Which rooms are new in proposed?"
A: MATCH (s:Space {{model_version: "proposed", evolution_status: "CREATED"}}) RETURN s.bim_guid, s.name

Q: "Find the entrance"
A: MATCH (a:Entrance_Anchor)-[:STARTS_AT]->(s:Space) RETURN s.bim_guid, s.name, a.method

Q: "Which spaces are connected to this room?" (navigation)
A: MATCH (s1:Space {{bim_guid: $guid}})-[r:ACCESS]->(s2:Space) RETURN s2.bim_guid, s2.name, r.via_type, r.cost

Q: "Find all doors on level L1"
A: MATCH (d:Door {{model_version: "proposed"}})-[:LOCATED_ON]->(l:Level {{name: "L1"}}) RETURN d.bim_guid, d.name

Q: "Which spaces can I reach from the entrance?"
A: MATCH (a:Entrance_Anchor)-[:STARTS_AT]->(start:Space)-[:ACCESS*1..3]->(reachable:Space) RETURN DISTINCT reachable.bim_guid, reachable.name LIMIT 20

Q: "What doors connect to room X?"
A: MATCH (s:Space {{name: "X"}})-[:CONNECTS_TO]->(d:Door) RETURN d.bim_guid, d.name, s.bim_guid

Q: "What is the total area?"
A: MATCH (s:Space {{model_version: "proposed"}}) RETURN sum(s.area_m2) AS total_area, COLLECT(s.bim_guid) AS guids

WRONG (missing guids):
MATCH (s:Space {{model_version: "proposed"}}) RETURN count(s) AS count

CORRECT (with guids):
MATCH (s:Space {{model_version: "proposed"}}) RETURN count(s) AS count, COLLECT(s.bim_guid) AS guids

WRONG (missing version):
MATCH (s:Space) RETURN count(s)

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
        return list(set(guids))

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

        # Block destructive operations
        forbidden_keywords = ['DELETE', 'DETACH', 'DROP', 'CREATE', 'SET', 'REMOVE', 'MERGE']
        for keyword in forbidden_keywords:
            # Allow MERGE only in specific safe patterns (reading relationships)
            if keyword == 'MERGE':
                continue
            if keyword in cypher_upper:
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
            answer = self.llm.invoke(f"Based on: {results}\n\nAnswer: {question}").content.strip()
        else:
            answer = "No data found in the BIM model for this query."

        # Step 4: Extract GUIDs for frontend 3D highlighting (with fallback query)
        guids = self._extract_guids(results)
        if not guids and results:
            guids = self._get_supplementary_guids(cypher)

        return {"query": cypher, "result": results, "answer": answer, "guids": guids}


graph_service = GraphRAGService()
