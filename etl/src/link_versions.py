"""Link as-built and proposed versions via mapping_table.csv.

This module creates EVOLVED_TO and EVOLVED_FROM relationships between
Space nodes from different BIM model versions based on a CSV mapping file.
"""

import os
import csv
import logging
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv
from neo4j import GraphDatabase
from neo4j.exceptions import ServiceUnavailable, AuthError

load_dotenv()
logger = logging.getLogger(__name__)


def link_versions(csv_path: str) -> bool:
    """
    Create version evolution relationships from a mapping CSV file.

    Args:
        csv_path: Path to the mapping_table.csv file

    Returns:
        True if linking completed successfully, False otherwise

    Raises:
        FileNotFoundError: If the CSV file does not exist
        ValueError: If required environment variables are missing
    """
    # Validate CSV file exists
    if not os.path.exists(csv_path):
        raise FileNotFoundError(f"Mapping file not found: {csv_path}")

    # Validate environment variables
    neo4j_uri = os.getenv("NEO4J_URI")
    neo4j_user = os.getenv("NEO4J_USER")
    neo4j_password = os.getenv("NEO4J_PASSWORD")

    if not all([neo4j_uri, neo4j_user, neo4j_password]):
        raise ValueError("Missing required environment variables: NEO4J_URI, NEO4J_USER, NEO4J_PASSWORD")

    driver: Optional[GraphDatabase.driver] = None
    try:
        driver = GraphDatabase.driver(neo4j_uri, auth=(neo4j_user, neo4j_password))
        driver.verify_connectivity()

        with driver.session() as session, open(csv_path, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)

            # Validate CSV has required columns
            required_columns = {'from_rooms', 'to_rooms', 'change_type'}
            if not required_columns.issubset(set(reader.fieldnames or [])):
                raise ValueError(f"CSV missing required columns: {required_columns - set(reader.fieldnames or [])}")

            for row_num, row in enumerate(reader, start=2):
                try:
                    from_rooms_raw = row.get('from_rooms', '')
                    to_rooms_raw = row.get('to_rooms', '')
                    change_type = row.get('change_type', '').strip()
                    note = row.get('note', '')

                    from_rooms = [r.strip() for r in from_rooms_raw.split(',') if r.strip()]
                    to_rooms = [r.strip() for r in to_rooms_raw.split(',') if r.strip()]

                    if not change_type:
                        logger.warning(f"Row {row_num}: Skipping row with empty change_type")
                        continue

                    if change_type == "DELETE":
                        for room in from_rooms:
                            session.run(
                                "MATCH (s:Space {name: $room, model_version: 'as-built'}) SET s.evolution_status = 'DELETED'",
                                room=room
                            )
                    elif not from_rooms:  # CREATE
                        for room in to_rooms:
                            session.run(
                                "MATCH (s:Space {name: $room, model_version: 'proposed'}) SET s.evolution_status = 'CREATED'",
                                room=room
                            )
                    else:  # UPDATE, MERGE, SPLIT
                        for old in from_rooms:
                            for new in to_rooms:
                                session.run("""
                                    MATCH (a:Space {name: $old, model_version: 'as-built'})
                                    MATCH (b:Space {name: $new, model_version: 'proposed'})
                                    MERGE (a)-[:EVOLVED_TO {change_type: $type, note: $note}]->(b)
                                    MERGE (b)-[:EVOLVED_FROM {change_type: $type, note: $note}]->(a)
                                """, old=old, new=new, type=change_type, note=note)

                except KeyError as e:
                    logger.error(f"Row {row_num}: Missing column {e}")
                    continue
                except Exception as e:
                    logger.error(f"Row {row_num}: Failed to process - {e}")
                    continue

        logger.info("Version linking completed successfully")
        return True

    except ServiceUnavailable as e:
        logger.error(f"Neo4j connection failed: {e}")
        raise
    except AuthError as e:
        logger.error(f"Neo4j authentication failed: {e}")
        raise
    except Exception as e:
        logger.error(f"Version linking failed: {e}")
        raise
    finally:
        if driver:
            driver.close()


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    csv_file = str(Path(__file__).parent.parent.parent / "data/mappings/mapping_table.csv")
    link_versions(csv_file)
