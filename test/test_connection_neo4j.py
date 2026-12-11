"""
Neo4j Connection Test Script

Validates database connectivity before running ETL pipeline.
"""

from dotenv import load_dotenv
import os
from neo4j import GraphDatabase

load_dotenv()

NEO4J_URI = os.getenv("NEO4J_URI")
NEO4J_USER = os.getenv("NEO4J_USER")
NEO4J_PASSWORD = os.getenv("NEO4J_PASSWORD")

try:
    driver = GraphDatabase.driver(NEO4J_URI, auth=(NEO4J_USER, NEO4J_PASSWORD))
    driver.verify_connectivity()
    
    with driver.session() as session:
        result = session.run("RETURN 1 AS test")
        result.single()
    
    driver.close()
    print("Neo4j connection successful.")
    
except Exception as e:
    print(f"Connection failed: {e}")

