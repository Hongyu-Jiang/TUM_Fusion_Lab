"""
Spatial Context Classification — pure functions for enriching spaces
with building-side labels.

Only **exterior** spaces (bbox edge near building envelope) receive a side
label.  Interior spaces are omitted from the result.

Uses axis-aligned bounding boxes from ``ifc_spatial_utils.compute_space_bounds``
— no additional IFC relationship queries required.

The Hochvolthaus building axis is rotated ~23° from cardinal directions.
Local axes are derived from the IFC site placement (identical in both models).
"""

import logging
from typing import Dict, List, Tuple

from ifc_spatial_utils import BoundingBox

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Building local axes (from IFC site placement, both models identical)
# ---------------------------------------------------------------------------
BLDG_LOCAL_X: Tuple[float, float] = (0.9205, -0.3907)
BLDG_LOCAL_Y: Tuple[float, float] = (0.3907, 0.9205)

# ---------------------------------------------------------------------------
# Facade solar irradiance (kWh/m²·yr, from GIS wall_solar_stats)
# ---------------------------------------------------------------------------
FACADE_SOLAR: Dict[str, int] = {"NE": 163, "SE": 118, "SW": 477, "NW": 343}


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def compute_building_center(
    space_bounds: Dict[str, BoundingBox],
) -> Tuple[float, float]:
    """Average XY centroid of all spaces — approximates the building centre."""
    if not space_bounds:
        return (0.0, 0.0)
    xs, ys = [], []
    for bbox in space_bounds.values():
        xs.append((bbox["min"][0] + bbox["max"][0]) / 2)
        ys.append((bbox["min"][1] + bbox["max"][1]) / 2)
    return (sum(xs) / len(xs), sum(ys) / len(ys))


def compute_building_envelope(
    space_bounds: Dict[str, BoundingBox],
) -> BoundingBox:
    """Overall min/max bounding box enclosing all spaces."""
    all_min_x = min(b["min"][0] for b in space_bounds.values())
    all_min_y = min(b["min"][1] for b in space_bounds.values())
    all_min_z = min(b["min"][2] for b in space_bounds.values())
    all_max_x = max(b["max"][0] for b in space_bounds.values())
    all_max_y = max(b["max"][1] for b in space_bounds.values())
    all_max_z = max(b["max"][2] for b in space_bounds.values())
    return {
        "min": (all_min_x, all_min_y, all_min_z),
        "max": (all_max_x, all_max_y, all_max_z),
    }


def _is_exterior(bbox: BoundingBox, envelope: BoundingBox, margin: float) -> bool:
    """True when any XY edge of *bbox* is within *margin* of the envelope."""
    return (
        bbox["min"][0] <= envelope["min"][0] + margin
        or bbox["max"][0] >= envelope["max"][0] - margin
        or bbox["min"][1] <= envelope["min"][1] + margin
        or bbox["max"][1] >= envelope["max"][1] - margin
    )


def _classify_sides(
    bbox: BoundingBox,
    envelope: BoundingBox,
    center: Tuple[float, float],
    margin: float,
) -> List[str]:
    """Facade labels for an exterior space.

    Corner rooms (bbox near two perpendicular envelope edges) receive two
    labels.  Non-corner exterior rooms receive one.

    Mapping (building-local):
        +local_Y → NE,  -local_Y → SW  (long facades, sawtooth brick)
        +local_X → SE,  -local_X → NW  (short ends)
    """
    # Which global AABB edges is this bbox near?
    near_min_x = bbox["min"][0] <= envelope["min"][0] + margin
    near_max_x = bbox["max"][0] >= envelope["max"][0] - margin
    near_min_y = bbox["min"][1] <= envelope["min"][1] + margin
    near_max_y = bbox["max"][1] >= envelope["max"][1] - margin

    touches_x = near_min_x or near_max_x
    touches_y = near_min_y or near_max_y

    # Centroid projection onto building local axes
    cx = (bbox["min"][0] + bbox["max"][0]) / 2
    cy = (bbox["min"][1] + bbox["max"][1]) / 2
    dx = cx - center[0]
    dy = cy - center[1]
    proj_x = dx * BLDG_LOCAL_X[0] + dy * BLDG_LOCAL_X[1]
    proj_y = dx * BLDG_LOCAL_Y[0] + dy * BLDG_LOCAL_Y[1]

    if touches_x and touches_y:
        # Corner room — assign both perpendicular sides
        sides = []
        sides.append("SE" if proj_x > 0 else "NW")
        sides.append("NE" if proj_y > 0 else "SW")
        return sorted(sides)

    # Single-edge exterior — dominant projection
    if abs(proj_y) >= abs(proj_x):
        return ["NE"] if proj_y > 0 else ["SW"]
    else:
        return ["SE"] if proj_x > 0 else ["NW"]


def classify_all_spaces(
    spaces,
    space_bounds: Dict[str, BoundingBox],
    margin: float = 2.0,
) -> Dict[str, Dict[str, str]]:
    """Classify **exterior** spaces by the building facade they face.

    A space is exterior when any of its bounding-box edges is within
    *margin* of the building envelope.  Interior spaces are omitted.
    Corner rooms (near two perpendicular edges) get both sides joined
    by ``/`` (e.g. ``"NE/SE"``).

    Returns ``{guid: {"side": "NE"|"SE"|"NW/SW"|...}}``.
    """
    if not space_bounds:
        return {}

    center = compute_building_center(space_bounds)
    envelope = compute_building_envelope(space_bounds)
    result: Dict[str, Dict[str, str]] = {}

    for space in spaces:
        guid = space.GlobalId
        bbox = space_bounds.get(guid)
        if not bbox:
            continue

        if not _is_exterior(bbox, envelope, margin):
            continue

        sides = _classify_sides(bbox, envelope, center, margin)
        result[guid] = {"side": "/".join(sides)}

    return result
