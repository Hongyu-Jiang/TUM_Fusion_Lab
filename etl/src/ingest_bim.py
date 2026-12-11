"""
IFC → Neo4j Extraction Pipeline

Multi-version BIM extraction with:
- Stable anchoring via bim_guid (GlobalId)
- Natural labeling (Space, Level, Door, Stair, Ramp, Opening, Elevator, Element)
- Property flattening for AI/LLM-friendly queries
- Explicit topology with ACCESS relationships
"""

import os
import sys
import logging
import time
from typing import List, Dict, Optional
from datetime import datetime
from pathlib import Path

# Ensure sibling modules are importable when run standalone
sys.path.insert(0, str(Path(__file__).parent))

from dotenv import load_dotenv
from tqdm import tqdm

import ifcopenshell
import ifcopenshell.util.element
from neo4j import GraphDatabase

from ifc_element_utils import (
    extract_pset_value, serialize_material, convert_ifc_coordinate,
    find_containing_space, is_elevator, create_located_on_rel,
)
from ifc_connectivity import ROUTE_ELEMENTS, build_connectivity, create_entrance_anchor
from ifc_spatial_utils import (
    create_geom_settings,
    compute_space_bounds,
)

load_dotenv()
logger = logging.getLogger(__name__)


class IfcNeo4jExtractor:
    """IFC → Neo4j extractor with multi-version support and explicit topology."""

    VALID_LABELS = {"Door", "Stair", "Ramp", "Opening", "Elevator", "Element", "Level", "Space", "Project"}

    def __init__(self, neo4j_uri: str, neo4j_user: str, neo4j_password: str, model_version: str):
        self.driver = GraphDatabase.driver(neo4j_uri, auth=(neo4j_user, neo4j_password))
        self.model_version = model_version
        self.driver.verify_connectivity()

        # Geometry settings (reused for all spatial operations)
        self._geom_settings = create_geom_settings()

        # Cache for space bounding boxes (computed once per execute)
        self._space_bounds_cache: Optional[Dict[str, Dict]] = None

    def close(self):
        self.driver.close()

    def reset_database(self, reset: bool = False):
        """Optionally clear database and create indexes.

        Args:
            reset: If True, deletes ALL nodes and relationships. Use with caution.
        """
        with self.driver.session() as session:
            if reset:
                logger.warning("DESTRUCTIVE: Resetting database - all data will be deleted")
                session.run("MATCH (n) DETACH DELETE n")

            self._create_indexes(session)

    def _create_indexes(self, session):
        """Create composite and single-property indexes."""
        versioned_labels = ["Level", "Space", "Door", "Stair", "Ramp", "Opening", "Elevator", "Element"]

        indexes = ["CREATE INDEX project_bim_guid IF NOT EXISTS FOR (p:Project) ON (p.bim_guid)"]

        for label in versioned_labels:
            node_var = label[0].lower()
            label_lower = label.lower()
            indexes.extend([
                f"CREATE INDEX {label_lower}_composite IF NOT EXISTS FOR ({node_var}:{label}) ON ({node_var}.bim_guid, {node_var}.model_version)",
                f"CREATE INDEX {label_lower}_version IF NOT EXISTS FOR ({node_var}:{label}) ON ({node_var}.model_version)"
            ])

        indexes.append("CREATE INDEX entrance_id IF NOT EXISTS FOR (a:Entrance_Anchor) ON (a.id)")

        for idx in indexes:
            try:
                session.run(idx)
            except Exception as e:
                logger.debug(f"Index creation skipped: {e}")

    def execute(self, ifc_path: str):
        """
        Execute full IFC extraction pipeline.

        Pipeline: Project → Levels → Spaces → Route Elements → Elements → Connectivity → Entrance
        """
        start_time = time.time()
        logger.info(f"Starting IFC extraction from: {ifc_path}")

        # Reset cache for new extraction
        self._space_bounds_cache = None

        # Validate input file
        ifc_file = Path(ifc_path)
        if not ifc_file.exists():
            raise FileNotFoundError(f"IFC file not found: {ifc_path}")
        if not ifc_file.suffix.lower() == '.ifc':
            raise ValueError(f"File is not an IFC file: {ifc_path}")

        model = ifcopenshell.open(ifc_path)
        if not model.by_type("IfcProject"):
            raise ValueError(f"Invalid IFC file: No IfcProject found in {ifc_path}")

        source_file = os.path.basename(ifc_path)

        with self.driver.session() as session:
            # Step 1: Extract hierarchy (Project → Levels → Spaces)
            self._extract_project(session, model, source_file)
            self._extract_levels(session, model, source_file)
            self._extract_spaces(session, model, source_file)

            # Step 2: Extract route elements (Door, Stair, Ramp, Opening, Elevator)
            for ifc_type, label in ROUTE_ELEMENTS.items():
                self._extract_route_element(session, model, ifc_type, label, source_file)
            self._extract_elevators(session, model, source_file)

            # Step 3: Extract furniture and distribution elements
            self._extract_elements(session, model, source_file)

            # Step 4: Build ACCESS relationships for navigation graph
            build_connectivity(session, model, self.model_version,
                               self._geom_settings, self._get_or_compute_space_bounds)

            # Step 5: Create entrance anchor for wayfinding
            create_entrance_anchor(session, model, self.model_version,
                                   self._geom_settings, self._get_or_compute_space_bounds)

        logger.info(f"IFC extraction completed in {time.time() - start_time:.2f}s")

    def _extract_project(self, session, model, source_file: str):
        """Extract IfcProject → :Project node (shared across versions)."""
        projects = model.by_type("IfcProject")
        if not projects:
            logger.warning("No IfcProject found")
            return

        project = projects[0]
        props = {
            "bim_guid": project.GlobalId,
            "name": getattr(project, "Name", None) or "Unnamed Project",
            "ifc_entity": "IfcProject",
            "source_file": source_file,
            "last_synced_at": datetime.utcnow().isoformat(),
        }

        sites = model.by_type("IfcSite")
        if sites:
            site = sites[0]
            lat = convert_ifc_coordinate(getattr(site, "RefLatitude", None))
            lon = convert_ifc_coordinate(getattr(site, "RefLongitude", None))
            if lat:
                props["latitude"] = lat
            if lon:
                props["longitude"] = lon

        session.run("""
            MERGE (p:Project {bim_guid: $bim_guid})
            SET p += $props
        """, bim_guid=props["bim_guid"], props=props)

    def _extract_levels(self, session, model, source_file: str):
        """Extract IfcBuildingStorey → :Level nodes."""
        levels = model.by_type("IfcBuildingStorey")
        if not levels:
            logger.info("No levels found, skipping...")
            return

        project = model.by_type("IfcProject")[0] if model.by_type("IfcProject") else None
        nodes = []
        rels = []

        for level in tqdm(levels, desc="Extracting Levels"):
            props = {
                "bim_guid": level.GlobalId,
                "model_version": self.model_version,
                "name": getattr(level, "Name", None) or getattr(level, "LongName", None) or "Unnamed Level",
                "ifc_entity": "IfcBuildingStorey",
                "source_file": source_file,
            }

            elevation = getattr(level, "Elevation", None)
            if elevation is not None:
                props["elevation_m"] = float(elevation)

            nodes.append(props)

            if project:
                rels.append({
                    "source": project.GlobalId,
                    "target": level.GlobalId,
                })

        self._batch_create_nodes(session, "Level", nodes)

        if rels:
            session.run("""
                UNWIND $rels AS rel
                MATCH (p:Project {bim_guid: rel.source})
                MATCH (l:Level {bim_guid: rel.target, model_version: $version})
                MERGE (p)-[:HAS_LEVEL {version: $version}]->(l)
            """, rels=rels, version=self.model_version)

    def _extract_spaces(self, session, model, source_file: str):
        """Extract IfcSpace → :Space nodes with booking initialization fields."""
        spaces = model.by_type("IfcSpace")
        if not spaces:
            logger.info("No spaces found, skipping...")
            return

        # Pre-compute space bounds (area + height from geometry)
        space_bounds = self._get_or_compute_space_bounds(spaces)

        nodes = []
        rels = []

        for space in tqdm(spaces, desc="Extracting Spaces"):
            psets = ifcopenshell.util.element.get_psets(space)

            # Area and height from IfcSpace geometry (works for both as-built and proposed)
            bbox = space_bounds.get(space.GlobalId)
            area = bbox.get("floor_area", 0) if bbox else 0
            height = round(bbox["max"][2] - bbox["min"][2], 2) if bbox else 0

            props = {
                "bim_guid": space.GlobalId,
                "model_version": self.model_version,
                "name": getattr(space, "Name", None) or "Unnamed Space",
                "number": getattr(space, "LongName", None) or "",
                "ifc_entity": "IfcSpace",
                "area_m2": area,
                "clear_height_m": height,
                "source_file": source_file,
                "status": "available",
                "checkin_state": None,
                "booking_id": None,
            }

            function = extract_pset_value(psets, ["SpaceType", "Category"])
            if function:
                props["function"] = function

            material_str = serialize_material(space)
            if material_str:
                props["materials"] = material_str

            nodes.append(props)

            rel = create_located_on_rel(space)
            if rel:
                rels.append({
                    "source": rel["target"],
                    "target": rel["source"],
                })

        self._batch_create_nodes(session, "Space", nodes)

        if rels:
            session.run("""
                UNWIND $rels AS rel
                MATCH (l:Level {bim_guid: rel.source, model_version: $version})
                MATCH (s:Space {bim_guid: rel.target, model_version: $version})
                MERGE (l)-[:HAS_SPACE]->(s)
            """, rels=rels, version=self.model_version)

    def _extract_elevators(self, session, model, source_file: str):
        """Extract IfcTransportElement (elevators) → :Elevator nodes."""
        elements = model.by_type("IfcTransportElement")
        if not elements:
            logger.info("No transport elements found, skipping...")
            return

        elevators = [e for e in elements if is_elevator(e)]

        if not elevators:
            logger.info("No elevators found, skipping...")
            return

        nodes = []
        rels = []

        for elevator in tqdm(elevators, desc="Extracting Elevators"):
            props = {
                "bim_guid": elevator.GlobalId,
                "model_version": self.model_version,
                "name": getattr(elevator, "Name", None) or "Unnamed Elevator",
                "ifc_entity": "IfcTransportElement",
                "source_file": source_file,
            }

            nodes.append(props)

            rel = create_located_on_rel(elevator)
            if rel:
                rels.append(rel)

        self._batch_create_nodes(session, "Elevator", nodes)

        if rels:
            session.run("""
                UNWIND $rels AS rel
                MATCH (e:Elevator {bim_guid: rel.source, model_version: $version})
                MATCH (l:Level {bim_guid: rel.target, model_version: $version})
                MERGE (e)-[:LOCATED_ON]->(l)
            """, rels=rels, version=self.model_version)

    def _extract_route_element(self, session, model, ifc_type: str, label: str, source_file: str):
        """Generic extraction for route elements (Door, Stair, Ramp, Opening)."""
        # Validate label to prevent query injection
        if label not in self.VALID_LABELS:
            raise ValueError(f"Invalid label: {label}")

        elements = model.by_type(ifc_type)
        if not elements:
            logger.info(f"No {ifc_type} found, skipping...")
            return

        nodes = []
        rels = []

        for element in tqdm(elements, desc=f"Extracting {label}s"):
            props = {
                "bim_guid": element.GlobalId,
                "model_version": self.model_version,
                "name": getattr(element, "Name", None) or f"Unnamed {label}",
                "ifc_entity": ifc_type,
                "source_file": source_file,
            }

            material_str = serialize_material(element)
            if material_str:
                props["materials"] = material_str

            nodes.append(props)

            rel = create_located_on_rel(element)
            if rel:
                rels.append(rel)

        self._batch_create_nodes(session, label, nodes)

        if rels:
            session.run(f"""
                UNWIND $rels AS rel
                MATCH (e:{label} {{bim_guid: rel.source, model_version: $version}})
                MATCH (l:Level {{bim_guid: rel.target, model_version: $version}})
                MERGE (e)-[:LOCATED_ON]->(l)
            """, rels=rels, version=self.model_version)

    def _extract_elements(self, session, model, source_file: str):
        """
        Extract IfcFurniture + IfcDistributionElement → :Element nodes.
        Extract-if-exists: skip if model.by_type() returns empty or entity not in schema.
        """
        elements = []

        try:
            furniture = model.by_type("IfcFurniture")
            elements.extend(furniture)
        except RuntimeError:
            # IfcFurniture not available in this IFC schema version (e.g., IFC2X3)
            pass

        try:
            distribution = model.by_type("IfcDistributionElement")
            elements.extend(distribution)
        except RuntimeError:
            # IfcDistributionElement not available in this IFC schema version
            pass

        if not elements:
            logger.info("No furniture or distribution elements found, skipping...")
            return

        nodes = []
        located_on_rels = []
        contained_in_rels = []

        for element in tqdm(elements, desc="Extracting Elements"):
            props = {
                "bim_guid": element.GlobalId,
                "model_version": self.model_version,
                "name": getattr(element, "Name", None) or "Unnamed Element",
                "ifc_entity": element.is_a(),
                "source_file": source_file,
            }

            nodes.append(props)

            container = ifcopenshell.util.element.get_container(element)
            containing_space = find_containing_space(element)

            if containing_space:
                contained_in_rels.append({
                    "source": element.GlobalId,
                    "target": containing_space.GlobalId,
                })
            elif container and container.is_a("IfcBuildingStorey"):
                located_on_rels.append({
                    "source": element.GlobalId,
                    "target": container.GlobalId,
                })

        self._batch_create_nodes(session, "Element", nodes)

        if contained_in_rels:
            session.run("""
                UNWIND $rels AS rel
                MATCH (e:Element {bim_guid: rel.source, model_version: $version})
                MATCH (s:Space {bim_guid: rel.target, model_version: $version})
                MERGE (e)-[:CONTAINED_IN]->(s)
            """, rels=contained_in_rels, version=self.model_version)

        if located_on_rels:
            session.run("""
                UNWIND $rels AS rel
                MATCH (e:Element {bim_guid: rel.source, model_version: $version})
                MATCH (l:Level {bim_guid: rel.target, model_version: $version})
                MERGE (e)-[:LOCATED_ON]->(l)
            """, rels=located_on_rels, version=self.model_version)

    def _get_or_compute_space_bounds(self, spaces) -> Dict[str, Dict]:
        """Return cached space bounding boxes, computing them on first call."""
        if self._space_bounds_cache is not None:
            return self._space_bounds_cache
        self._space_bounds_cache = compute_space_bounds(self._geom_settings, spaces)
        return self._space_bounds_cache

    def _batch_create_nodes(self, session, label: str, nodes: List[Dict]):
        """Batch create nodes with composite key."""
        if nodes:
            session.run(f"""
                UNWIND $nodes AS node
                MERGE (n:{label} {{bim_guid: node.bim_guid, model_version: node.model_version}})
                SET n += node
            """, nodes=nodes)


if __name__ == "__main__":
    import argparse

    logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

    parser = argparse.ArgumentParser(description='IFC to Neo4j extraction with multi-version support')
    parser.add_argument('--file', type=str, required=True, help='IFC file path')
    parser.add_argument('--version', type=str, required=True, choices=['as-built', 'proposed'],
                        help='Model version label')
    parser.add_argument('--reset', action='store_true', help='Clear database before ingestion')
    args = parser.parse_args()

    neo4j_uri = os.getenv("NEO4J_URI")
    neo4j_user = os.getenv("NEO4J_USER")
    neo4j_password = os.getenv("NEO4J_PASSWORD")

    if not all([neo4j_uri, neo4j_user, neo4j_password]):
        raise ValueError("Missing required Neo4j environment variables (NEO4J_URI, NEO4J_USER, NEO4J_PASSWORD)")

    extractor = None
    try:
        extractor = IfcNeo4jExtractor(neo4j_uri, neo4j_user, neo4j_password, args.version)
        extractor.reset_database(reset=args.reset)
        extractor.execute(args.file)
        logger.info(f"Extraction completed successfully for version: {args.version}")
    except Exception as e:
        logger.error(f"Extraction failed: {e}", exc_info=True)
        raise
    finally:
        if extractor:
            extractor.close()
