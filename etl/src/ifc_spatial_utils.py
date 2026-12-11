"""
IFC Spatial Utilities — pure functions for geometry operations.

No class or module state. Every function receives its dependencies as parameters.
"""

import logging
from typing import Dict, List, Optional, Tuple

import ifcopenshell.geom
from tqdm import tqdm

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Type aliases
# ---------------------------------------------------------------------------
Point3D = Tuple[float, float, float]
BoundingBox = Dict[str, Point3D]  # {"min": (x,y,z), "max": (x,y,z)}


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def create_geom_settings():
    """Factory for ifcopenshell geometry settings (world-coordinate mode)."""
    settings = ifcopenshell.geom.settings()
    settings.set(settings.USE_WORLD_COORDS, True)
    return settings


def get_element_centroid(geom_settings, element) -> Optional[Point3D]:
    """Return the centroid (x, y, z) of *element*, or ``None`` on failure."""
    try:
        shape = ifcopenshell.geom.create_shape(geom_settings, element)
        verts = shape.geometry.verts
        n = len(verts) // 3
        if n == 0:
            return None
        return (sum(verts[0::3]) / n, sum(verts[1::3]) / n, sum(verts[2::3]) / n)
    except Exception:
        return None


def compute_space_bounds(
    geom_settings,
    spaces,
    progress: bool = True,
) -> Dict[str, BoundingBox]:
    """Compute axis-aligned bounding boxes and floor area for IfcSpace elements.

    Returns ``{global_id: {"min": (x,y,z), "max": (x,y,z), "floor_area": float}}``.

    Floor area is computed from the triangulated mesh by summing horizontal
    triangles whose vertices all sit at the space's minimum z (within 1 cm
    tolerance).  This gives the true floor footprint and works even when the
    IFC model carries no ``Qto_SpaceBaseQuantities`` or ``Dimensions.Area``.
    """
    bounds: Dict[str, BoundingBox] = {}
    iterator = tqdm(spaces, desc="Computing space bounds") if progress else spaces
    for space in iterator:
        try:
            shape = ifcopenshell.geom.create_shape(geom_settings, space)
            verts = shape.geometry.verts
            faces = shape.geometry.faces
            if len(verts) < 3:
                continue

            xs = verts[0::3]
            ys = verts[1::3]
            zs = verts[2::3]
            min_z = min(zs)

            # Sum area of floor-level triangles (all 3 vertices at min_z)
            z_tol = 0.01  # 1 cm
            floor_area = 0.0
            for i in range(0, len(faces), 3):
                i0, i1, i2 = faces[i], faces[i + 1], faces[i + 2]
                if (abs(zs[i0] - min_z) < z_tol
                        and abs(zs[i1] - min_z) < z_tol
                        and abs(zs[i2] - min_z) < z_tol):
                    # 2D triangle area via cross-product z-component
                    ax, ay = xs[i1] - xs[i0], ys[i1] - ys[i0]
                    bx, by = xs[i2] - xs[i0], ys[i2] - ys[i0]
                    floor_area += abs(ax * by - ay * bx) * 0.5

            bounds[space.GlobalId] = {
                "min": (min(xs), min(ys), min_z),
                "max": (max(xs), max(ys), max(zs)),
                "floor_area": round(floor_area, 2),
            }
        except Exception:
            logger.debug(f"Could not compute bounds for space {space.GlobalId}")
    return bounds


def point_in_box(point: Point3D, box: BoundingBox, margin: float = 0.5) -> bool:
    """Check whether *point* lies inside *box* (with *margin* tolerance)."""
    return all(
        box["min"][i] - margin <= point[i] <= box["max"][i] + margin
        for i in range(3)
    )


def find_spaces_near_element(
    geom_settings,
    element,
    space_bounds: Dict[str, BoundingBox],
    margin: float = 0.5,
) -> List[str]:
    """Return global-IDs of spaces whose bounding box contains the element centroid."""
    centroid = get_element_centroid(geom_settings, element)
    if not centroid:
        return []
    return [
        guid
        for guid, box in space_bounds.items()
        if point_in_box(centroid, box, margin)
    ]
