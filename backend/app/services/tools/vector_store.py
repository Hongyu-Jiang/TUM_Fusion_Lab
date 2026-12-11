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
EMBEDDING_MODEL = "text-embedding-3-small"
EMBEDDING_DIMENSION = 1536

VECTOR_ANSWER_PROMPT = """You are a technical assistant for a BIM renovation project.

PROJECT CONTEXT:
- **As-built**: Original building (historical/existing state)
- **Proposed**: New design (future state after renovation)

INSTRUCTIONS:
1. Answer using ONLY the provided context
2. Distinguish "As-built" vs "Proposed" when relevant
3. If context is insufficient, say "I don't have enough information."
4. Be concise and technical

CONTEXT:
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
    
    def close(self) -> None:
        """Close the Neo4j driver connection."""
        if self.driver:
            self.driver.close()
            self.driver = None
            self._initialized = False


vector_service = VectorStoreService()
