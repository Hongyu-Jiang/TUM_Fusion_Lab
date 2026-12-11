"""
Project Info → Neo4j Project Node Enrichment Pipeline

Reads project intro markdown files and writes the full text + embedding
directly onto the shared Project node as version-specific properties.

No chunking — intro files are small enough (< 10 KB) for a single embedding.
Fine-grained chunked search is already handled by ingest_docs.py (ProjectIntro nodes).

Standalone CLI::

    uv run python src/ingest_project_info.py --md path/to/intro.md --version as-built
"""

import os
import logging
import time
import argparse
from pathlib import Path
from dotenv import load_dotenv

from langchain_openai import OpenAIEmbeddings
from neo4j import GraphDatabase

load_dotenv()
logger = logging.getLogger(__name__)

EMBEDDING_MODEL = "text-embedding-3-small"
EMBEDDING_DIMENSION = 1536


class ProjectInfoIngester:
    """Write project intro markdown content + embedding onto Neo4j Project node."""

    def __init__(self, neo4j_uri: str, neo4j_user: str, neo4j_password: str, openrouter_api_key: str):
        self.driver = GraphDatabase.driver(neo4j_uri, auth=(neo4j_user, neo4j_password))
        self.driver.verify_connectivity()
        self.embeddings = OpenAIEmbeddings(
            model=EMBEDDING_MODEL,
            api_key=openrouter_api_key,
            base_url="https://openrouter.ai/api/v1",
            dimensions=EMBEDDING_DIMENSION,
        )

    def close(self):
        self.driver.close()

    def execute(self, md_path: str, version: str):
        """Read markdown file, embed full text, MERGE onto Project node.

        Sets version-specific properties on the shared Project node::

            description_as_built / description_as_built_embedding
            description_proposed / description_proposed_embedding
        """
        start = time.time()
        path = Path(md_path)
        if not path.exists():
            raise FileNotFoundError(f"Markdown file not found: {md_path}")

        text = path.read_text(encoding="utf-8")
        logger.info(f"Read {len(text)} chars from {path.name}")

        embedding = self.embeddings.embed_query(text)

        ver_key = version.replace("-", "_")  # "as-built" → "as_built"
        desc_prop = f"description_{ver_key}"
        emb_prop = f"description_{ver_key}_embedding"

        with self.driver.session() as session:
            result = session.run("MATCH (p:Project) RETURN count(p) AS cnt")
            cnt = result.single()["cnt"]
            if cnt == 0:
                raise ValueError("No Project node found. Run BIM ingestion first.")

            session.run(
                f"""
                MATCH (p:Project)
                SET p.`{desc_prop}` = $text,
                    p.`{emb_prop}` = $embedding
                """,
                text=text,
                embedding=embedding,
            )

        logger.info(f"Project info ({version}) written in {time.time() - start:.2f}s")


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")

    parser = argparse.ArgumentParser(description="Write project intro markdown to Neo4j Project node")
    parser.add_argument("--md", required=True, help="Path to markdown file")
    parser.add_argument("--version", required=True, choices=["as-built", "proposed"], help="Model version")
    args = parser.parse_args()

    neo4j_uri = os.getenv("NEO4J_URI")
    neo4j_user = os.getenv("NEO4J_USER")
    neo4j_password = os.getenv("NEO4J_PASSWORD")
    openrouter_api_key = os.getenv("OPENROUTER_API_KEY")

    if not all([neo4j_uri, neo4j_user, neo4j_password, openrouter_api_key]):
        raise ValueError("Missing required environment variables (NEO4J_URI, NEO4J_USER, NEO4J_PASSWORD, OPENROUTER_API_KEY)")

    ingester = None
    try:
        ingester = ProjectInfoIngester(neo4j_uri, neo4j_user, neo4j_password, openrouter_api_key)
        ingester.execute(args.md, args.version)
        logger.info("Project info ingestion completed successfully")
    except Exception as e:
        logger.error(f"Project info ingestion failed: {e}", exc_info=True)
        raise
    finally:
        if ingester:
            ingester.close()
