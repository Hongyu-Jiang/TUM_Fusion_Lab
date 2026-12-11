"""
IFC Element Utilities — pure functions for IFC property extraction.

No Neo4j, no state. Every function receives its dependencies as parameters.
"""

import logging
from typing import Any, Dict, List, Optional

import ifcopenshell.util.element

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Constants (IFC domain knowledge)
# ---------------------------------------------------------------------------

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

# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------


def extract_pset_value(psets: Dict, keys: List[str], default=None):
    """Extract first matching key from property sets."""
    for pset_data in psets.values():
        if isinstance(pset_data, dict):
            for key in keys:
                if key in pset_data:
                    return pset_data[key]
    return default


def serialize_material(element) -> Optional[str]:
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


def convert_ifc_coordinate(coord_tuple) -> Optional[float]:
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


def find_containing_space(element) -> Optional[Any]:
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
        logger.debug(f"Could not find containing space for {element.GlobalId}")
        return None


def is_elevator(element) -> bool:
    """Check if transport element is an elevator."""
    predefined_type = getattr(element, "PredefinedType", None)
    name = (getattr(element, "Name", "") or "").lower()
    return predefined_type == "ELEVATOR" or "elevator" in name or "lift" in name


def create_located_on_rel(element) -> Optional[Dict]:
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
