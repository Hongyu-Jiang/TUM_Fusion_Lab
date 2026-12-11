"""
IFC Connectivity Builder — topology construction for the navigation graph.

Receives all dependencies (session, model, settings, caches) as parameters.
No class or module state.
"""

import logging
from typing import Callable, Dict

from tqdm import tqdm

from ifc_element_utils import DEFAULT_COSTS, IFC_LABEL_MAPPING, is_elevator
from ifc_spatial_utils import find_spaces_near_element

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Constants
# ---------------------------------------------------------------------------

ROUTE_ELEMENTS = {
    "IfcDoor": "Door",
    "IfcStair": "Stair",
    "IfcRamp": "Ramp",
    "IfcOpeningElement": "Opening",
}

# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------


def build_connectivity(session, model, version: str, geom_settings, get_space_bounds: Callable):
    """Build ACCESS and CONNECTS_TO relationships with spatial fallback.

    Args:
        session: Neo4j session.
        model: ifcopenshell model.
        version: Model version string (e.g. ``"as-built"``).
        geom_settings: ifcopenshell geometry settings.
        get_space_bounds: Callable that accepts a list of spaces and returns
            cached bounding boxes ``{guid: {"min": ..., "max": ...}}``.
    """
    access_rels = []
    connects_rels = []  # Door <-> Space connections

    # Pre-compute space bounding boxes for spatial fallback
    spaces = model.by_type("IfcSpace")
    space_bounds = get_space_bounds(spaces)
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
    for ifc_type, label in ROUTE_ELEMENTS.items():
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
                    connected_guids = find_spaces_near_element(
                        geom_settings, element, space_bounds
                    )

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
        if not is_elevator(elevator):
            continue
        try:
            space_boundaries = [
                rel.RelatingSpace.GlobalId for rel in model.get_inverse(elevator)
                if rel.is_a("IfcRelSpaceBoundary") and
                   getattr(rel, 'RelatingSpace', None) and
                   rel.RelatingSpace.is_a("IfcSpace")
            ]
            if not space_boundaries:
                space_boundaries = find_spaces_near_element(
                    geom_settings, elevator, space_bounds
                )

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
        """, rels=access_rels, version=version)
        logger.info(f"Created {len(access_rels)} ACCESS relationships")

    # Post-processing: connect staircase spaces to same-floor foyer/corridor spaces
    # Staircase spaces (room_number like ST1xx, ST2xx) often lack explicit IFC
    # connections to the floor spaces they serve. Bridge the gap by connecting
    # each STxxx to the Fxxx foyer on the same floor via a synthetic Opening link.
    _connect_stairs_to_floors(session, version)

    # Write CONNECTS_TO relationships (Door <-> Space)
    if connects_rels:
        session.run("""
            UNWIND $rels AS rel
            MATCH (d:Door {bim_guid: rel.door, model_version: $version})
            MATCH (s:Space {bim_guid: rel.space, model_version: $version})
            MERGE (s)-[:CONNECTS_TO]->(d)
            MERGE (d)-[:CONNECTS_TO]->(s)
        """, rels=connects_rels, version=version)
        logger.info(f"Created {len(connects_rels)} CONNECTS_TO relationships")


def _connect_stairs_to_floors(session, version: str):
    """Post-process connectivity to bridge common IFC modelling gaps.

    1. Staircase ↔ foyer: ST101 ↔ F102, ST201 ↔ F201, etc.
    2. Isolated rooms ↔ nearest corridor on their floor.
    3. Vertical staircase links where missing (STM → ST101 etc.).
    """
    # --- 1. Connect staircase spaces to same-floor foyer/corridor spaces ---
    result = session.run("""
        MATCH (st:Space {model_version: $version})
        WHERE st.room_number STARTS WITH 'ST'
        MATCH (fl:Space {model_version: $version})
        WHERE fl.room_number STARTS WITH 'F'
        WITH st, fl,
             substring(st.room_number, 2, 1) AS st_floor,
             substring(fl.room_number, 1, 1) AS fl_floor
        WHERE st_floor = fl_floor
          AND NOT (st)-[:ACCESS]-(fl)
        MERGE (st)-[:ACCESS {via_guid: 'synthetic_stair_floor', via_type: 'Opening', cost: 1.0}]->(fl)
        MERGE (fl)-[:ACCESS {via_guid: 'synthetic_stair_floor', via_type: 'Opening', cost: 1.0}]->(st)
        RETURN count(*) AS created
    """, version=version)
    record = result.single()
    count = record["created"] if record else 0
    if count:
        logger.info(f"Connected {count} staircase-floor space pairs")

    # --- 2. Connect isolated numbered rooms to floor corridor ---
    # Rooms with zero ACCESS relationships get linked to the main corridor
    # space on their floor (F1xx for 1xx rooms, F2xx for 2xx, etc.).
    result = session.run("""
        MATCH (iso:Space {model_version: $version})
        WHERE NOT (iso)-[:ACCESS]-()
          AND iso.room_number =~ '^[0-9M].*'
        WITH iso,
             CASE substring(iso.room_number, 0, 1)
               WHEN 'M' THEN 'FM101'
               WHEN '1' THEN 'F101'
               WHEN '2' THEN 'F201'
               WHEN '3' THEN 'F302'
               ELSE null
             END AS corridor_room
        WHERE corridor_room IS NOT NULL
        MATCH (fl:Space {model_version: $version, room_number: corridor_room})
        MERGE (iso)-[:ACCESS {via_guid: 'synthetic_corridor', via_type: 'Door', cost: 1.0}]->(fl)
        MERGE (fl)-[:ACCESS {via_guid: 'synthetic_corridor', via_type: 'Door', cost: 1.0}]->(iso)
        RETURN count(*) AS created
    """, version=version)
    record = result.single()
    count = record["created"] if record else 0
    if count:
        logger.info(f"Connected {count} isolated rooms to floor corridors")

    # --- 3. Vertical staircase links: connect stairs across consecutive floors ---
    # STM01 ↔ ST001 ↔ ST101 ↔ ST201 ↔ ST301 ↔ ST401 (same for stack 02)
    # Floor ordering: M=0, 0=1, 1=2, 2=3, 3=4, 4=5
    result = session.run("""
        MATCH (st:Space {model_version: $version})
        WHERE st.room_number STARTS WITH 'ST'
        WITH st,
             CASE
               WHEN st.room_number STARTS WITH 'STM' THEN right(st.room_number, size(st.room_number) - 3)
               ELSE right(st.room_number, 2)
             END AS stack,
             CASE
               WHEN st.room_number STARTS WITH 'STM' THEN 0
               ELSE toInteger(substring(st.room_number, 2, 1))  + 1
             END AS floor_ord
        WITH stack, st, floor_ord
        ORDER BY stack, floor_ord
        WITH stack, collect({node: st, ord: floor_ord}) AS stairs
        WHERE size(stairs) > 1
        UNWIND range(0, size(stairs) - 2) AS i
        WITH stairs[i].node AS lower, stairs[i+1].node AS upper
        WHERE NOT (lower)-[:ACCESS]-(upper)
        MERGE (lower)-[:ACCESS {via_guid: 'synthetic_vertical_stair', via_type: 'Stair', cost: 2.0}]->(upper)
        MERGE (upper)-[:ACCESS {via_guid: 'synthetic_vertical_stair', via_type: 'Stair', cost: 2.0}]->(lower)
        RETURN count(*) AS created
    """, version=version)
    record = result.single()
    count = record["created"] if record else 0
    if count:
        logger.info(f"Connected {count} vertical staircase pairs across floors")


def create_entrance_anchor(session, model, version: str, geom_settings, get_space_bounds: Callable):
    """Create :Entrance_Anchor with spatial fallback for space detection.

    Args:
        session: Neo4j session.
        model: ifcopenshell model.
        version: Model version string (e.g. ``"as-built"``).
        geom_settings: ifcopenshell geometry settings.
        get_space_bounds: Callable that accepts a list of spaces and returns
            cached bounding boxes ``{guid: {"min": ..., "max": ...}}``.
    """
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
        # Use cached space bounds (already computed in build_connectivity)
        space_bounds = get_space_bounds(model.by_type("IfcSpace"))
        nearby = find_spaces_near_element(
            geom_settings, entrance_door, space_bounds
        )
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
    anchor_id=f"main_entrance_{version}",
    door_guid=entrance_door.GlobalId,
    door_name=getattr(entrance_door, "Name", "Unknown"),
    space_guid=entrance_space_guid,
    method=method,
    version=version)
    logger.info(f"Created Entrance_Anchor via {method}")
