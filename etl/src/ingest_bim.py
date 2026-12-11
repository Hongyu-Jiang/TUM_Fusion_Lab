"""
IFC → Neo4j Extraction Pipeline

Multi-version BIM extraction with:
- Stable anchoring via bim_guid (GlobalId)
- Natural labeling (Space, Level, Door, Stair, Ramp, Opening, Elevator, Element)
- Property flattening for AI/LLM-friendly queries
- Explicit topology with ACCESS relationships
"""

import os
import logging
import time
from typing import List, Dict, Any, Optional
from datetime import datetime
from pathlib import Path
from dotenv import load_dotenv
from tqdm import tqdm

import ifcopenshell
import ifcopenshell.util.element
import ifcopenshell.geom
from neo4j import GraphDatabase

load_dotenv()
logger = logging.getLogger(__name__)

# IFC entity → Neo4j label mapping
IFC_LABEL_MAPPING = {
    "IfcProject": "Project",
    "IfcBuildingStorey": "Level",
    "IfcSpace": "Space",
    "IfcDoor": "Door",
    "IfcStair": "Stair",
    "IfcRamp": "Ramp",
    "IfcOpeningElement": "Opening",
    "IfcTransportElement": "Elevator",  # For elevators
    "IfcFurniture": "Element",
    "IfcDistributionElement": "Element",
}

# Cost weights for ACCESS relationship traversal
DEFAULT_COSTS = {
    "Door": 1.0,
    "Opening": 1.0,
    "Ramp": 2.0,
    "Stair": 5.0,
    "Elevator": 1.0,
}


class IfcNeo4jExtractor:
    """IFC → Neo4j extractor with multi-version support and explicit topology."""

    ROUTE_ELEMENTS = {
        "IfcDoor": "Door",
        "IfcStair": "Stair",
        "IfcRamp": "Ramp",
        "IfcOpeningElement": "Opening",
    }

    VALID_LABELS = {"Door", "Stair", "Ramp", "Opening", "Elevator", "Element", "Level", "Space", "Project"}

    def __init__(self, neo4j_uri: str, neo4j_user: str, neo4j_password: str, model_version: str):
        self.driver = GraphDatabase.driver(neo4j_uri, auth=(neo4j_user, neo4j_password))
        self.model_version = model_version
        self.driver.verify_connectivity()

        # Geometry settings (reused for all spatial operations)
        self._geom_settings = ifcopenshell.geom.settings()
        self._geom_settings.set(self._geom_settings.USE_WORLD_COORDS, True)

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
            except Exception:
                pass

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
            for ifc_type, label in self.ROUTE_ELEMENTS.items():
                self._extract_route_element(session, model, ifc_type, label, source_file)
            self._extract_elevators(session, model, source_file)

            # Step 3: Extract furniture and distribution elements
            self._extract_elements(session, model, source_file)

            # Step 4: Build ACCESS relationships for navigation graph
            self._build_connectivity(session, model)

            # Step 5: Create entrance anchor for wayfinding
            self._create_entrance_anchor(session, model)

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
            lat = self._convert_ifc_coordinate(getattr(site, "RefLatitude", None))
            lon = self._convert_ifc_coordinate(getattr(site, "RefLongitude", None))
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

        nodes = []
        rels = []

        for space in tqdm(spaces, desc="Extracting Spaces"):
            psets = ifcopenshell.util.element.get_psets(space)
            qto = psets.get("Qto_SpaceBaseQuantities", {}) or psets.get("BaseQuantities", {}) or {}

            props = {
                "bim_guid": space.GlobalId,
                "model_version": self.model_version,
                "name": getattr(space, "Name", None) or "Unnamed Space",
                "number": getattr(space, "LongName", None) or "",
                "ifc_entity": "IfcSpace",
                "area_m2": float(qto.get("NetFloorArea", 0) or qto.get("GrossFloorArea", 0) or 0),
                "clear_height_m": float(qto.get("FinishCeilingHeight", 0) or qto.get("ClearHeight", 0) or 0),
                "source_file": source_file,
                "status": "available",
                "checkin_state": None,
                "booking_id": None,
            }

            function = self._extract_pset_value(psets, ["SpaceType", "Category"])
            if function:
                props["function"] = function

            material_str = self._serialize_material(space)
            if material_str:
                props["materials"] = material_str

            nodes.append(props)

            rel = self._create_located_on_relationship(space)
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

        elevators = [e for e in elements if self._is_elevator(e)]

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

            rel = self._create_located_on_relationship(elevator)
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

            material_str = self._serialize_material(element)
            if material_str:
                props["materials"] = material_str

            nodes.append(props)

            rel = self._create_located_on_relationship(element)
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
            containing_space = self._find_containing_space(element)
            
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

    def _get_element_centroid(self, element) -> Optional[tuple]:
        """Get element centroid from geometry. Returns (x, y, z) or None."""
        try:
            shape = ifcopenshell.geom.create_shape(self._geom_settings, element)
            verts = shape.geometry.verts
            n = len(verts) // 3
            if n == 0:
                return None
            return (sum(verts[0::3]) / n, sum(verts[1::3]) / n, sum(verts[2::3]) / n)
        except Exception:
            return None

    def _get_space_bounds(self, spaces: List) -> Dict[str, Dict]:
        """Get bounding boxes for all spaces. Returns {guid: {min, max}}."""
        if self._space_bounds_cache is not None:
            return self._space_bounds_cache

        bounds = {}
        for space in tqdm(spaces, desc="Computing space bounds"):
            try:
                shape = ifcopenshell.geom.create_shape(self._geom_settings, space)
                verts = shape.geometry.verts
                if len(verts) < 3:
                    continue
                bounds[space.GlobalId] = {
                    'min': (min(verts[0::3]), min(verts[1::3]), min(verts[2::3])),
                    'max': (max(verts[0::3]), max(verts[1::3]), max(verts[2::3])),
                }
            except Exception:
                pass

        self._space_bounds_cache = bounds
        return bounds

    def _point_in_box(self, point: tuple, box: Dict, margin: float = 0.5) -> bool:
        """Check if point is within box bounds (with margin)."""
        return all(box['min'][i] - margin <= point[i] <= box['max'][i] + margin for i in range(3))

    def _find_spaces_near_element(self, element, space_bounds: Dict, margin: float = 0.5) -> List[str]:
        """Find spaces whose bounding box contains the element centroid."""
        centroid = self._get_element_centroid(element)
        if not centroid:
            return []
        return [guid for guid, box in space_bounds.items() if self._point_in_box(centroid, box, margin)]

    def _build_connectivity(self, session, model):
        """Build ACCESS and CONNECTS_TO relationships with spatial fallback."""
        access_rels = []
        connects_rels = []  # Door <-> Space connections

        # Pre-compute space bounding boxes for spatial fallback
        spaces = model.by_type("IfcSpace")
        space_bounds = self._get_space_bounds(spaces)
        logger.info(f"Computed bounding boxes for {len(space_bounds)} spaces")

        # 1. Process IfcRelConnectsSpaces (IFC2x3 only)
        try:
            connects_spaces = model.by_type("IfcRelConnectsSpaces")
        except RuntimeError:
            connects_spaces = []

        for rel in connects_spaces:
            try:
                s1, s2 = getattr(rel, "RelatingSpace", None), getattr(rel, "RelatedSpace", None)
                if s1 and s2 and s1.is_a("IfcSpace") and s2.is_a("IfcSpace"):
                    conn = getattr(rel, "RelatingConnectionType", None)
                    via_type = IFC_LABEL_MAPPING.get(conn.is_a(), "Opening") if conn else "Opening"
                    access_rels.append({
                        "source": s1.GlobalId, "target": s2.GlobalId,
                        "via_guid": conn.GlobalId if conn else None,
                        "via_type": via_type, "cost": DEFAULT_COSTS.get(via_type, 1.0)
                    })
            except Exception as e:
                logger.debug(f"IfcRelConnectsSpaces failed: {e}")

        # 2. Process route elements (Door, Stair, Ramp, Opening)
        for ifc_type, label in self.ROUTE_ELEMENTS.items():
            elements = model.by_type(ifc_type)
            for element in tqdm(elements, desc=f"Connecting {label}s"):
                try:
                    # Try IFC relationships first
                    space_boundaries = [
                        rel.RelatingSpace for rel in model.get_inverse(element)
                        if rel.is_a("IfcRelSpaceBoundary") and
                           getattr(rel, 'RelatingSpace', None) and
                           rel.RelatingSpace.is_a("IfcSpace")
                    ]
                    connected_guids = [s.GlobalId for s in space_boundaries]

                    # Fallback: spatial proximity if no IFC relationships
                    if not connected_guids:
                        connected_guids = self._find_spaces_near_element(element, space_bounds)

                    # Create CONNECTS_TO (Door <-> Space) for all connected spaces
                    if label == "Door":
                        for guid in connected_guids:
                            connects_rels.append({"door": element.GlobalId, "space": guid})

                    # Create ACCESS (Space <-> Space via element) if 2+ spaces connected
                    if len(connected_guids) >= 2:
                        access_rels.append({
                            "source": connected_guids[0], "target": connected_guids[1],
                            "via_guid": element.GlobalId, "via_type": label,
                            "cost": DEFAULT_COSTS.get(label, 1.0)
                        })
                except Exception as e:
                    logger.debug(f"Failed {label} {element.GlobalId}: {e}")

        # 3. Process elevators
        for elevator in model.by_type("IfcTransportElement"):
            if not self._is_elevator(elevator):
                continue
            try:
                space_boundaries = [
                    rel.RelatingSpace.GlobalId for rel in model.get_inverse(elevator)
                    if rel.is_a("IfcRelSpaceBoundary") and
                       getattr(rel, 'RelatingSpace', None) and
                       rel.RelatingSpace.is_a("IfcSpace")
                ]
                if not space_boundaries:
                    space_boundaries = self._find_spaces_near_element(elevator, space_bounds)

                for i, s1 in enumerate(space_boundaries):
                    for s2 in space_boundaries[i+1:]:
                        access_rels.append({
                            "source": s1, "target": s2,
                            "via_guid": elevator.GlobalId, "via_type": "Elevator",
                            "cost": DEFAULT_COSTS["Elevator"]
                        })
            except Exception as e:
                logger.debug(f"Elevator failed: {e}")

        # Write ACCESS relationships
        if access_rels:
            session.run("""
                UNWIND $rels AS rel
                MATCH (s1:Space {bim_guid: rel.source, model_version: $version})
                MATCH (s2:Space {bim_guid: rel.target, model_version: $version})
                MERGE (s1)-[:ACCESS {via_guid: rel.via_guid, via_type: rel.via_type, cost: rel.cost}]->(s2)
                MERGE (s2)-[:ACCESS {via_guid: rel.via_guid, via_type: rel.via_type, cost: rel.cost}]->(s1)
            """, rels=access_rels, version=self.model_version)
            logger.info(f"Created {len(access_rels)} ACCESS relationships")

        # Write CONNECTS_TO relationships (Door <-> Space)
        if connects_rels:
            session.run("""
                UNWIND $rels AS rel
                MATCH (d:Door {bim_guid: rel.door, model_version: $version})
                MATCH (s:Space {bim_guid: rel.space, model_version: $version})
                MERGE (s)-[:CONNECTS_TO]->(d)
                MERGE (d)-[:CONNECTS_TO]->(s)
            """, rels=connects_rels, version=self.model_version)
            logger.info(f"Created {len(connects_rels)} CONNECTS_TO relationships")

    def _create_entrance_anchor(self, session, model):
        """Create :Entrance_Anchor with spatial fallback for space detection."""
        doors = model.by_type("IfcDoor")
        if not doors:
            logger.warning("No doors found, cannot create Entrance_Anchor")
            return

        # Find entrance door by name heuristic
        entrance_door = next(
            (d for d in doors if any(
                kw in ((getattr(d, "Name", "") or "") + (getattr(d, "LongName", "") or "")).lower()
                for kw in ["entrance", "main", "entry", "lobby", "eingang"]
            )),
            doors[0]
        )

        # Find connected space (IFC relationship first, then spatial fallback)
        space_boundaries = [
            rel.RelatingSpace for rel in model.get_inverse(entrance_door)
            if rel.is_a("IfcRelSpaceBoundary") and
               getattr(rel, 'RelatingSpace', None) and
               rel.RelatingSpace.is_a("IfcSpace")
        ]

        if space_boundaries:
            entrance_space_guid = space_boundaries[0].GlobalId
            method = "ifc_boundary"
        else:
            # Use cached space bounds (already computed in _build_connectivity)
            space_bounds = self._get_space_bounds(model.by_type("IfcSpace"))
            nearby = self._find_spaces_near_element(entrance_door, space_bounds)
            if not nearby:
                logger.warning(f"Entrance door {entrance_door.GlobalId} has no connected spaces")
                return
            entrance_space_guid = nearby[0]
            method = "spatial_proximity"

        session.run("""
            MERGE (anchor:Entrance_Anchor {id: $anchor_id})
            SET anchor.method = $method, anchor.via_guid = $door_guid,
                anchor.door_name = $door_name, anchor.model_version = $version
            WITH anchor
            MATCH (s:Space {bim_guid: $space_guid, model_version: $version})
            MERGE (anchor)-[:STARTS_AT {via_guid: $door_guid, method: $method}]->(s)
        """,
        anchor_id=f"main_entrance_{self.model_version}",
        door_guid=entrance_door.GlobalId,
        door_name=getattr(entrance_door, "Name", "Unknown"),
        space_guid=entrance_space_guid,
        method=method,
        version=self.model_version)
        logger.info(f"Created Entrance_Anchor via {method}")

    # --- Helper Methods ---

    def _is_elevator(self, element) -> bool:
        """Check if transport element is an elevator."""
        predefined_type = getattr(element, "PredefinedType", None)
        name = (getattr(element, "Name", "") or "").lower()
        return predefined_type == "ELEVATOR" or "elevator" in name or "lift" in name

    def _create_located_on_relationship(self, element) -> Optional[Dict]:
        """Create LOCATED_ON relationship data to containing level."""
        try:
            container = ifcopenshell.util.element.get_container(element)
            if container and container.is_a("IfcBuildingStorey"):
                return {
                    "source": element.GlobalId,
                    "target": container.GlobalId,
                }
        except Exception as e:
            logger.debug(f"Failed to get container for {element.GlobalId}: {e}")
        return None

    def _extract_pset_value(self, psets: Dict, keys: List[str], default=None):
        """Extract first matching key from property sets."""
        for pset_data in psets.values():
            if isinstance(pset_data, dict):
                for key in keys:
                    if key in pset_data:
                        return pset_data[key]
        return default

    def _batch_create_nodes(self, session, label: str, nodes: List[Dict]):
        """Batch create nodes with composite key."""
        if nodes:
            session.run(f"""
                UNWIND $nodes AS node
                MERGE (n:{label} {{bim_guid: node.bim_guid, model_version: node.model_version}})
                SET n += node
            """, nodes=nodes)

    def _serialize_material(self, element) -> Optional[str]:
        """Serialize IfcMaterialLayerSet as string (e.g., 'Brick (0.10m) | Concrete (0.20m)')."""
        try:
            mat_data = ifcopenshell.util.element.get_material(element)
            if not mat_data:
                return None

            if mat_data.is_a("IfcMaterial"):
                return mat_data.Name or "Unnamed Material"
            
            elif mat_data.is_a("IfcMaterialLayerSetUsage"):
                layers = []
                for layer in mat_data.ForLayerSet.MaterialLayers:
                    if layer.Material and layer.Material.Name:
                        thickness = layer.LayerThickness if hasattr(layer, 'LayerThickness') else 0
                        layers.append(f"{layer.Material.Name} ({thickness:.2f}m)")
                
                return " | ".join(layers) if layers else None
            
            elif mat_data.is_a("IfcMaterialLayerSet"):
                layers = []
                for layer in mat_data.MaterialLayers:
                    if layer.Material and layer.Material.Name:
                        thickness = layer.LayerThickness if hasattr(layer, 'LayerThickness') else 0
                        layers.append(f"{layer.Material.Name} ({thickness:.2f}m)")
                
                return " | ".join(layers) if layers else None
            
            return None

        except Exception as e:
            logger.debug(f"Material serialization failed for {element.GlobalId}: {e}")
            return None

    def _convert_ifc_coordinate(self, coord_tuple) -> Optional[float]:
        """Convert IFC DMS (degrees, minutes, seconds) to decimal degrees."""
        try:
            if not coord_tuple or len(coord_tuple) < 3:
                return None
            
            degrees = float(coord_tuple[0])
            minutes = float(coord_tuple[1])
            seconds = float(coord_tuple[2])
            
            decimal = degrees + (minutes / 60.0) + (seconds / 3600.0)
            return decimal
        except Exception as e:
            logger.debug(f"Coordinate conversion failed: {e}")
            return None

    def _find_containing_space(self, element) -> Optional[Any]:
        """Find the space that contains an element."""
        try:
            # Use spatial structure to find containing space
            for inverse_rel in getattr(element, 'ContainedInStructure', []):
                if inverse_rel.is_a("IfcRelContainedInSpatialStructure"):
                    relating_structure = inverse_rel.RelatingStructure
                    if relating_structure and relating_structure.is_a("IfcSpace"):
                        return relating_structure
            
            return None
        except Exception:
            return None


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

