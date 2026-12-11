"""One-shot script: Create proposed Entrance_Anchor pointing to F101 (main foyer).

The ETL's create_entrance_anchor() relies on door-name heuristics that may not
match the proposed IFC model.  This script manually creates the anchor so that
indoor-navigation queries ("path from entrance to room X") work immediately.

Usage:
    cd etl/src
    python create_entrance_proposed.py          # uses NEO4J_URI from .env
    python create_entrance_proposed.py --uri bolt://localhost:7687
"""

import argparse
import logging
import os
import sys

from neo4j import GraphDatabase

logger = logging.getLogger(__name__)

CYPHER = """
MATCH (s:Space {room_number: 'F101', model_version: 'proposed'})
MERGE (ea:Entrance_Anchor {id: 'main_entrance_proposed'})
SET ea.model_version = 'proposed', ea.method = 'manual'
MERGE (ea)-[:STARTS_AT]->(s)
RETURN s.room_number AS space, ea.id AS anchor
"""


def main():
    parser = argparse.ArgumentParser(description="Create proposed Entrance_Anchor")
    parser.add_argument("--uri", default=os.getenv("NEO4J_URI", "bolt://localhost:7687"))
    parser.add_argument("--user", default=os.getenv("NEO4J_USER", "neo4j"))
    parser.add_argument("--password", default=os.getenv("NEO4J_PASSWORD"))
    args = parser.parse_args()

    if not args.password:
        logger.error("NEO4J_PASSWORD not set. Pass --password or set NEO4J_PASSWORD env var.")
        sys.exit(1)

    driver = GraphDatabase.driver(args.uri, auth=(args.user, args.password))
    with driver.session() as session:
        result = session.run(CYPHER).single()
        if result:
            logger.info(f"Created Entrance_Anchor '{result['anchor']}' -> Space '{result['space']}'")
        else:
            logger.error("Space F101 (proposed) not found in Neo4j. Check data.")
            sys.exit(1)
    driver.close()


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
    main()
