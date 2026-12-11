"""
Room Info → Neo4j Space Node Enrichment Pipeline

Pipeline: Read room info CSV → Parse ifc_data → Embed info text → MERGE onto Space nodes
"""

import os
import re
import csv
import logging
import time
import argparse
from pathlib import Path
from dotenv import load_dotenv
from tqdm import tqdm

from langchain_openai import OpenAIEmbeddings
from neo4j import GraphDatabase

load_dotenv()
logger = logging.getLogger(__name__)

EMBEDDING_MODEL = "text-embedding-3-small"
EMBEDDING_DIMENSION = 1536
BATCH_SIZE = 50


class RoomInfoIngester:
    """Enrich Neo4j Space nodes with room info CSV data and vector embeddings."""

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

    def setup_vector_index(self):
        """Create vector index for Space.info_embedding."""
        with self.driver.session() as session:
            try:
                session.run(f"""
                    CREATE VECTOR INDEX space_info_embeddings IF NOT EXISTS
                    FOR (s:Space)
                    ON s.info_embedding
                    OPTIONS {{
                        indexConfig: {{
                            `vector.dimensions`: {EMBEDDING_DIMENSION},
                            `vector.similarity_function`: 'cosine'
                        }}
                    }}
                """)
            except Exception as e:
                logger.debug(f"Vector index creation skipped: {e}")

    def execute(self, csv_path: str, model_version: str):
        """
        Execute room info ingestion pipeline.

        1. Read CSV
        2. Parse ifc_data for door_count / window_count
        3. Batch-embed info texts
        4. MERGE properties onto Space nodes matched by bim_guid + model_version
        """
        start_time = time.time()
        logger.info(f"Starting room info ingestion from: {csv_path}")

        path = Path(csv_path)
        if not path.exists():
            raise FileNotFoundError(f"Room info CSV not found: {csv_path}")

        self.setup_vector_index()

        # Step 1: Read CSV rows
        rows = self._read_csv(path)
        if not rows:
            logger.warning(f"No rows found in {csv_path}")
            return

        # Step 2: Parse ifc_data and prepare records
        records = []
        for row in rows:
            parsed = self._parse_ifc_data(row.get("ifc_data", ""))
            capacity_raw = row.get("capacity", "0")
            capacity = int(capacity_raw) if capacity_raw.isdigit() else 0

            # Compose info from pset_description + enrichment_info columns
            pset_desc = row.get("pset_description", "").strip()
            enrichment = row.get("enrichment_info", "").strip()
            info = pset_desc
            if enrichment:
                info = info + "\n" + enrichment if info else enrichment

            records.append({
                "bim_guid": row["id"],
                "room_number": row.get("room_number", ""),
                "usage": row.get("usage", ""),
                "info": info,
                "enrichment_info": enrichment,
                "capacity": capacity,
                "area_m2": parsed["area_m2"],
                "door_count": parsed["door_count"],
                "window_count": parsed["window_count"],
                "building_side": parsed["building_side"],
            })

        # Step 3: Generate embeddings for info texts (structured prefix for better retrieval)
        info_texts = [
            f"Room {r['room_number']} ({r['usage']}, capacity {r['capacity']}): {r['info']}"
            for r in records
        ]
        embeddings = self._generate_embeddings(info_texts)
        for rec, emb in zip(records, embeddings):
            rec["info_embedding"] = emb

        # Step 4: MERGE into Neo4j
        self._merge_to_neo4j(records, model_version)

        logger.info(f"Room info ingestion completed in {time.time() - start_time:.2f}s — {len(records)} spaces enriched")

    def _read_csv(self, path: Path) -> list:
        """Read CSV using DictReader."""
        with open(path, "r", encoding="utf-8") as f:
            return list(csv.DictReader(f))

    @staticmethod
    def _parse_ifc_data(ifc_data: str) -> dict:
        """Extract structured fields from ifc_data string.

        Expected format: 'area=70.20m2; height=3.62m; doors=12; windows=3; side=NE; courtyard=yes; exterior=yes'
        """
        area_match = re.search(r"area=([\d.]+)", ifc_data)
        door_match = re.search(r"doors=(\d+)", ifc_data)
        window_match = re.search(r"windows=(\d+)", ifc_data)
        side_match = re.search(r"side=([\w/]+)", ifc_data)
        return {
            "area_m2": float(area_match.group(1)) if area_match else 0.0,
            "door_count": int(door_match.group(1)) if door_match else 0,
            "window_count": int(window_match.group(1)) if window_match else 0,
            "building_side": side_match.group(1) if side_match else "",
        }

    def _generate_embeddings(self, texts: list) -> list:
        """Batch-embed texts using OpenAI embeddings via OpenRouter."""
        all_embeddings = []
        for i in tqdm(range(0, len(texts), BATCH_SIZE), desc="Embedding room info"):
            batch = texts[i : i + BATCH_SIZE]
            batch_embeddings = self.embeddings.embed_documents(batch)
            all_embeddings.extend(batch_embeddings)
            if i + BATCH_SIZE < len(texts):
                time.sleep(0.2)
        return all_embeddings

    def _merge_to_neo4j(self, records: list, model_version: str):
        """MERGE room info and embeddings onto existing Space nodes."""
        with self.driver.session() as session:
            for i in tqdm(range(0, len(records), BATCH_SIZE), desc="Merging room info"):
                batch = records[i : i + BATCH_SIZE]
                session.run(
                    """
                    UNWIND $batch AS row
                    MATCH (s:Space {bim_guid: row.bim_guid, model_version: $version})
                    SET s.room_number        = row.room_number,
                        s.usage              = row.usage,
                        s.info               = row.info,
                        s.enrichment_info    = row.enrichment_info,
                        s.capacity           = row.capacity,
                        s.area_m2            = row.area_m2,
                        s.door_count         = row.door_count,
                        s.window_count       = row.window_count,
                        s.building_side      = row.building_side,
                        s.info_embedding     = row.info_embedding
                    """,
                    batch=batch,
                    version=model_version,
                )


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")

    parser = argparse.ArgumentParser(description="Ingest room info CSV into Neo4j Space nodes")
    parser.add_argument("--csv", required=True, help="Path to room info CSV file")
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
        ingester = RoomInfoIngester(neo4j_uri, neo4j_user, neo4j_password, openrouter_api_key)
        ingester.execute(csv_path=args.csv, model_version=args.version)
        logger.info("Room info ingestion completed successfully")
    except Exception as e:
        logger.error(f"Room info ingestion failed: {e}", exc_info=True)
        raise
    finally:
        if ingester:
            ingester.close()
