"""Vector Store Service - Semantic search and RAG for project documentation."""

import os
import logging
from typing import List, Dict, Any, Optional

from neo4j import GraphDatabase
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from app.core.config import settings
from app.core.retry import RetryMixin

logger = logging.getLogger(__name__)

# Vector index configuration
VECTOR_INDEX_NAME = "project_intro_embeddings"
SPACE_VECTOR_INDEX_NAME = "space_info_embeddings"
EMBEDDING_MODEL = "text-embedding-3-small"
EMBEDDING_DIMENSION = 1536

VECTOR_ANSWER_PROMPT = """You are a technical assistant for the Hochvolthaus BIM renovation project at TUM Munich.

PROJECT CONTEXT:
- **As-built**: Original building (1957-1963, architects Eichberg & Hart, high-voltage laboratory)
- **Proposed**: New design (future state after renovation into modern research/education facility)

INSTRUCTIONS:
1. Synthesize a thorough answer from ALL provided context chunks — combine information across chunks
2. Distinguish "As-built" vs "Proposed" when the context covers both
3. Only say you lack information if the context is truly UNRELATED to the question
4. Be informative but concise — highlight the most relevant details

CONTEXT:
{context}

QUESTION: {question}

ANSWER:"""

SPACE_ANSWER_PROMPT = """You are a BIM room/space assistant for the Hochvolthaus renovation project.

INSTRUCTIONS:
1. Answer using the provided room/space context — recommend the BEST matching rooms
2. Reference specific room numbers, usage, area, and capacity
3. If the user asks for a capacity requirement, prioritize rooms that meet or exceed it
4. If no room fully matches, suggest the closest options and explain why
5. Only say you lack information if no rooms in the context are even remotely relevant
6. Be concise — recommend 1-3 best options with key details

ROOM CONTEXT:
{context}

QUESTION: {question}

ANSWER:"""


class VectorStoreService(RetryMixin):
    """Vector search service with lazy initialization and retry logic."""

    SERVICE_NAME = "VectorStoreService"

    def __init__(self):
        self.driver = None
        self.embeddings: Optional[OpenAIEmbeddings] = None
        self.llm: Optional[ChatOpenAI] = None
        self._initialized = False

    def _initialize(self) -> None:
        """Initialize Neo4j, OpenAI embeddings, and LLM."""
        # Neo4j connection
        self.driver = GraphDatabase.driver(
            settings.NEO4J_URI,
            auth=(settings.NEO4J_USER, settings.NEO4J_PASSWORD)
        )
        self.driver.verify_connectivity()

        # OpenAI embeddings
        api_key = settings.OPENAI_API_KEY or settings.OPENROUTER_API_KEY
        if not api_key:
            raise ValueError("No API key found for embeddings")

        embedding_kwargs = {
            "model": EMBEDDING_MODEL,
            "api_key": api_key,
            "dimensions": EMBEDDING_DIMENSION
        }

        if settings.OPENROUTER_API_KEY and not settings.OPENAI_API_KEY:
            embedding_kwargs["base_url"] = "https://openrouter.ai/api/v1"

        self.embeddings = OpenAIEmbeddings(**embedding_kwargs)

        # Initialize LLM (reuse across queries)
        llm_api_key = settings.OPENROUTER_API_KEY or settings.OPENAI_API_KEY
        self.llm = ChatOpenAI(
            model=settings.OPENROUTER_MODEL,
            api_key=llm_api_key,
            base_url="https://openrouter.ai/api/v1" if settings.OPENROUTER_API_KEY else None,
            temperature=0.3,
            cache=False
        )

        logger.info("VectorStoreService initialized successfully")
    
    def search(self, query: str, limit: int = 5) -> List[Dict[str, Any]]:
        """Perform semantic similarity search against Neo4j vector index."""
        self._ensure_initialized()

        try:
            query_embedding = self.embeddings.embed_query(query)

            with self.driver.session() as session:
                results = session.run("""
                    CALL db.index.vector.queryNodes($index_name, $limit, $query_embedding)
                    YIELD node, score
                    RETURN node.text as text, node.source_file as source_file,
                           node.chunk_index as chunk_index, score as similarity_score
                    ORDER BY score DESC
                """, index_name=VECTOR_INDEX_NAME, limit=limit, query_embedding=query_embedding)

                chunks = [{"text": r["text"], "source_file": r["source_file"],
                          "chunk_index": r["chunk_index"], "similarity_score": r["similarity_score"]} for r in results]

                logger.info(f"Vector search returned {len(chunks)} results")
                return chunks

        except Exception as e:
            logger.error(f"Vector search failed: {e}", exc_info=True)
            return []
    
    def query(self, question: str) -> Dict[str, Any]:
        """
        Main entry point for document-based question answering.

        Pipeline: Semantic Search -> Format Context -> Generate Answer
        """
        try:
            self._ensure_initialized()

            # Step 1: Retrieve relevant document chunks via semantic search
            search_results = self.search(question, limit=5)
            if not search_results:
                return {"answer": "I don't have enough information to answer that question.", "context": []}

            # Step 2: Format retrieved chunks as context for LLM
            context_text = "\n\n".join([
                f"[{r['source_file']}, Chunk {r['chunk_index']}, Similarity: {r['similarity_score']:.2f}]\n{r['text']}"
                for r in search_results
            ])

            # Step 3: Generate answer using context-augmented prompt
            prompt = VECTOR_ANSWER_PROMPT.format(context=context_text, question=question)
            answer = self.llm.invoke(prompt).content.strip()

            return {"answer": answer, "context": search_results}

        except Exception as e:
            logger.error(f"Vector query failed: {e}", exc_info=True)
            return {"answer": "An error occurred while processing your question.", "context": [], "error": str(e)}
    
    def search_spaces(self, query: str, limit: int = 5) -> List[Dict[str, Any]]:
        """Perform semantic similarity search over Space nodes (room descriptions)."""
        self._ensure_initialized()

        try:
            query_embedding = self.embeddings.embed_query(query)

            with self.driver.session() as session:
                results = session.run("""
                    CALL db.index.vector.queryNodes($index_name, $limit, $query_embedding)
                    YIELD node, score
                    RETURN node.bim_guid AS bim_guid,
                           node.room_number AS room_number,
                           node.usage AS usage,
                           node.capacity AS capacity,
                           node.info AS info,
                           node.door_count AS door_count,
                           node.window_count AS window_count,
                           node.area_m2 AS area_m2,
                           node.clear_height_m AS clear_height_m,
                           node.model_version AS model_version,
                           score AS similarity_score
                    ORDER BY score DESC
                """, index_name=SPACE_VECTOR_INDEX_NAME, limit=limit, query_embedding=query_embedding)

                spaces = [dict(r) for r in results]
                logger.info(f"Space vector search returned {len(spaces)} results")
                return spaces

        except Exception as e:
            logger.error(f"Space vector search failed: {e}", exc_info=True)
            return []

    def query_spaces(self, question: str) -> Dict[str, Any]:
        """
        Semantic question answering over room/space descriptions.

        Pipeline: search_spaces() -> Format Context -> LLM Answer
        Returns: {answer, context, guids}
        """
        try:
            self._ensure_initialized()

            # Step 1: Retrieve relevant spaces via semantic search
            search_results = self.search_spaces(question, limit=5)
            if not search_results:
                return {
                    "answer": "I don't have enough information about matching rooms.",
                    "context": [],
                    "guids": []
                }

            # Step 2: Format retrieved spaces as context for LLM
            context_text = "\n\n".join([
                f"Room {r.get('room_number', 'N/A')} (Usage: {r.get('usage', 'N/A')}, "
                f"Capacity: {r.get('capacity', 'N/A')}, "
                f"Area: {r.get('area_m2', 'N/A')}m², "
                f"Doors: {r.get('door_count', 0)}, Windows: {r.get('window_count', 0)}, "
                f"Similarity: {(r.get('similarity_score') or 0):.2f})\n{r.get('info', '')}"
                for r in search_results
            ])

            # Step 3: Generate answer using context-augmented prompt
            prompt = SPACE_ANSWER_PROMPT.format(context=context_text, question=question)
            answer = self.llm.invoke(prompt).content.strip()

            # Extract guids from results
            guids = [r["bim_guid"] for r in search_results if r.get("bim_guid")]

            return {"answer": answer, "context": search_results, "guids": guids}

        except Exception as e:
            logger.error(f"Space query failed: {e}", exc_info=True)
            return {
                "answer": "An error occurred while searching for rooms.",
                "context": [],
                "guids": [],
                "error": str(e)
            }

    def close(self) -> None:
        """Close the Neo4j driver connection."""
        if self.driver:
            self.driver.close()
            self.driver = None
            self._initialized = False


vector_service = VectorStoreService()
