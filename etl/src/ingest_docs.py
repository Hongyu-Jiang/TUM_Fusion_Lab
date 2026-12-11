"""
Document → Neo4j Vector Ingestion Pipeline

Pipeline: Read txt/md → Chunk → Embed → Ingest to Neo4j as ProjectIntro nodes
"""

import os
import logging
import time
from typing import List, Dict, Any
from datetime import datetime
from pathlib import Path
from dotenv import load_dotenv
from tqdm import tqdm

from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings
from neo4j import GraphDatabase

load_dotenv()
logger = logging.getLogger(__name__)

# Chunking configuration
CHUNK_SIZE = 600
CHUNK_OVERLAP = 100

# Embedding configuration
EMBEDDING_MODEL = "text-embedding-3-small"
EMBEDDING_DIMENSION = 1536
BATCH_SIZE = 50


class DocumentIndexer:
    """Document indexing pipeline: Read → Chunk → Embed → Ingest to Neo4j."""

    def __init__(self, neo4j_uri: str, neo4j_user: str, neo4j_password: str, openai_api_key: str):
        self.driver = GraphDatabase.driver(neo4j_uri, auth=(neo4j_user, neo4j_password))
        self.driver.verify_connectivity()
        
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=CHUNK_SIZE,
            chunk_overlap=CHUNK_OVERLAP,
            length_function=len,
            separators=["\n\n", "\n", ". ", " ", ""]
        )
        
        # Configure embeddings - use OpenAI API directly for embeddings
        # Note: OpenRouter uses "openai/model-name" format, but embeddings work better with direct OpenAI
        self.embeddings = OpenAIEmbeddings(
            model=EMBEDDING_MODEL,
            api_key=openai_api_key,
            base_url="https://openrouter.ai/api/v1",
            dimensions=EMBEDDING_DIMENSION
        )

    def close(self):
        self.driver.close()

    def setup_vector_index(self):
        """Create vector index for ProjectIntro nodes."""
        with self.driver.session() as session:
            try:
                session.run(f"""
                    CREATE VECTOR INDEX project_intro_embeddings IF NOT EXISTS
                    FOR (p:ProjectIntro)
                    ON p.embedding
                    OPTIONS {{
                        indexConfig: {{
                            `vector.dimensions`: {EMBEDDING_DIMENSION},
                            `vector.similarity_function`: 'cosine'
                        }}
                    }}
                """)
            except Exception as e:
                logger.debug(f"Vector index creation skipped: {e}")

    def execute(self, docs_directory: str, project_version: str = "As-Built"):
        """
        Execute full document indexing pipeline.

        Pipeline: Discover → Read → Chunk → Embed → Ingest
        """
        start_time = time.time()
        logger.info(f"Starting document indexing from: {docs_directory}")

        docs_path = Path(docs_directory)
        if not docs_path.exists():
            raise FileNotFoundError(f"Documents directory not found: {docs_directory}")

        # Step 1: Setup vector index in Neo4j
        self.setup_vector_index()

        # Step 2: Discover and process documents
        documents = self._discover_documents(docs_path)
        if not documents:
            logger.warning(f"No documents found in {docs_directory}")
            return

        all_chunks = []
        for doc_path in documents:
            all_chunks.extend(self._process_document(doc_path))
        if not all_chunks:
            logger.warning("No text chunks extracted from documents")
            return

        # Step 3: Generate embeddings and ingest to Neo4j
        chunks_with_embeddings = self._generate_embeddings(all_chunks)
        self._ingest_to_neo4j(chunks_with_embeddings, project_version)

        logger.info(f"Document indexing completed in {time.time() - start_time:.2f}s")

    def _discover_documents(self, docs_path: Path) -> List[Path]:
        """Discover all supported document files (.txt, .md) in the directory."""
        supported_extensions = {'.txt', '.md'}
        return [f for f in docs_path.rglob('*') if f.is_file() and f.suffix.lower() in supported_extensions]

    def _process_document(self, file_path: Path) -> List[Dict[str, Any]]:
        """Read and chunk a single document."""
        try:
            content = self._read_document(file_path)
            if not content or len(content.strip()) < 50:
                return []
            
            chunks = self.text_splitter.split_text(content)
            
            return [{
                "text": chunk_text,
                "source_file": file_path.name,
                "source_path": str(file_path),
                "chunk_index": idx,
                "total_chunks": len(chunks),
                "char_count": len(chunk_text),
            } for idx, chunk_text in enumerate(chunks)]
        
        except Exception as e:
            logger.error(f"Failed to process {file_path.name}: {e}")
            return []

    def _read_document(self, file_path: Path) -> str:
        """Read txt or md file content."""
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                return f.read()
        except UnicodeDecodeError:
            # Fallback encoding
            with open(file_path, 'r', encoding='latin-1') as f:
                return f.read()

    def _generate_embeddings(self, chunks: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Generate embeddings for all chunks using OpenAI API."""
        texts = [chunk["text"] for chunk in chunks]
        all_embeddings = []
        
        for i in tqdm(range(0, len(texts), BATCH_SIZE), desc="Embedding"):
            batch_texts = texts[i:i + BATCH_SIZE]
            batch_embeddings = self.embeddings.embed_documents(batch_texts)
            all_embeddings.extend(batch_embeddings)
            if i + BATCH_SIZE < len(texts):
                time.sleep(0.2)
        
        for chunk, embedding in zip(chunks, all_embeddings):
            chunk["embedding"] = embedding
        
        return chunks

    def _ingest_to_neo4j(self, chunks: List[Dict[str, Any]], project_version: str):
        """Ingest chunks into Neo4j as ProjectIntro nodes."""
        with self.driver.session() as session:
            # Find target Project node
            result = session.run("""
                MATCH (p:Project)
                WHERE p.name CONTAINS $version OR p.source_file CONTAINS $version
                RETURN p.bim_guid as guid, p.name as name
                LIMIT 1
            """, version=project_version)

            project = result.single()
            if not project:
                result = session.run("MATCH (p:Project) RETURN p.bim_guid as guid, p.name as name LIMIT 1")
                project = result.single()
                if not project:
                    raise ValueError("No Project node found. Run BIM ingestion first.")

            project_guid = project["guid"]
            

            batch_data = []
            for chunk in chunks:
                # Create unique ID for idempotent ingestion
                chunk_id = f"{chunk['source_file']}_{chunk['chunk_index']}"
                batch_data.append({
                    "chunk_id": chunk_id,
                    "text": chunk["text"],
                    "embedding": chunk["embedding"],
                    "source_file": chunk["source_file"],
                    "source_path": chunk["source_path"],
                    "chunk_index": chunk["chunk_index"],
                    "total_chunks": chunk["total_chunks"],
                    "char_count": chunk["char_count"],
                    "created_at": datetime.utcnow().isoformat(),
                    "project_guid": project_guid,
                })

            for i in tqdm(range(0, len(batch_data), BATCH_SIZE), desc="Ingesting"):
                batch = batch_data[i:i + BATCH_SIZE]
                session.run("""
                    UNWIND $batch AS node
                    MERGE (intro:ProjectIntro {chunk_id: node.chunk_id})
                    SET intro.text = node.text,
                        intro.embedding = node.embedding,
                        intro.source_file = node.source_file,
                        intro.source_path = node.source_path,
                        intro.chunk_index = node.chunk_index,
                        intro.total_chunks = node.total_chunks,
                        intro.char_count = node.char_count,
                        intro.updated_at = node.created_at
                    WITH intro, node
                    MATCH (p:Project {bim_guid: node.project_guid})
                    MERGE (p)-[:HAS_CONTEXT]->(intro)
                """, batch=batch)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
    
    neo4j_uri = os.getenv("NEO4J_URI")
    neo4j_user = os.getenv("NEO4J_USER")
    neo4j_password = os.getenv("NEO4J_PASSWORD")
    openrouter_api_key = os.getenv("OPENROUTER_API_KEY")
    docs_dir = os.getenv("DOCS_DIR", "./data/raw_docs")
    
    if not all([neo4j_uri, neo4j_user, neo4j_password, openrouter_api_key]):
        raise ValueError("Missing required environment variables (NEO4J_URI, NEO4J_USER, NEO4J_PASSWORD, OPENROUTER_API_KEY)")
    
    indexer = None
    try:
        indexer = DocumentIndexer(neo4j_uri, neo4j_user, neo4j_password, openrouter_api_key)
        indexer.execute(docs_directory=docs_dir, project_version="As-Built")
        logger.info("Document indexing completed successfully")
    except Exception as e:
        logger.error(f"Document indexing failed: {e}", exc_info=True)
        raise
    finally:
        if indexer:
            indexer.close()
