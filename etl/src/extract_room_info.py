"""
Room Info CSV Extractor

Generates room_info_<version>.csv from an IFC model.
Both as-built and proposed models share the same pset structure, so a single
code path handles both:

- **Area / Height**: computed from IfcSpace triangulated geometry.
- **Usage**: ``IfcSpace.LongName`` (skips generic "Room" label).
- **Description**: ``Text.Space Description`` pset.
- **Doors / Windows**: ``IfcRelSpaceBoundary`` relationships, with spatial
  proximity fallback for elements lacking boundary links.

Preserves manually-curated ``usage`` and ``enrichment_info`` columns when the
CSV already exists.

Standalone CLI::

    uv run python src/extract_room_info.py --file path/to/model.ifc --version as-built

Also callable from the ETL orchestrator.
"""

import csv
import logging
import sys
from pathlib import Path
from typing import Dict, List

# Ensure sibling modules are importable when run standalone
sys.path.insert(0, str(Path(__file__).parent))

import ifcopenshell
import ifcopenshell.util.element
from tqdm import tqdm

from ifc_spatial_utils import (
    create_geom_settings,
    compute_space_bounds,
    find_spaces_near_element,
    BoundingBox,
)
from extract_spatial_context import classify_all_spaces

logger = logging.getLogger(__name__)


# Occupancy rates: m² per person by usage-type keyword (most-specific first)
_OCCUPANCY_RATES = {
    "high-voltage": 15,
    "co-working": 5,
    "kitchenette": 5,
    "brainstorming": 3,
    "visualization": 8,
    "seminar": 2.5,
    "meeting": 3,
    "laboratory": 12,
    "office": 8,
    "foyer": 4,
    "entrance": 4,
    "corridor": 0,
    "courtyard": 0,
    "restroom": 4,
    "kitchen": 5,
    "print": 6,
    "phone": 4,
    "archive": 0,
    "storage": 0,
    "utility": 0,
    "electrical": 0,
    "server": 0,
    "plant": 0,
    "staircase": 0,
    "elevator": 0,
}

_KEYWORD_ORDER = list(_OCCUPANCY_RATES.keys())


def estimate_capacity(usage: str, area: float) -> int:
    """Estimate room capacity from usage type and floor area."""
    usage_lower = usage.lower()
    rate = None
    for keyword in _KEYWORD_ORDER:
        if keyword in usage_lower:
            rate = _OCCUPANCY_RATES[keyword]
            break
    if rate is None:
        rate = 6  # default fallback
    if rate == 0:
        return 0
    return max(1, int(area / rate))


class RoomInfoExtractor:
    """Extract per-space room information from an IFC model into CSV."""

    CSV_COLUMNS = ["id", "room_number", "usage", "capacity", "pset_description", "enrichment_info", "ifc_data"]

    def execute(self, ifc_path: str, output_path: str, version: str) -> str:
        """Run extraction and write CSV.

        Args:
            ifc_path: Path to the IFC file.
            output_path: Destination CSV path.
            version: Model version label (``as-built`` / ``proposed``).

        Returns:
            The *output_path* written to.
        """
        ifc_file = Path(ifc_path)
        if not ifc_file.exists():
            raise FileNotFoundError(f"IFC file not found: {ifc_path}")

        model = ifcopenshell.open(ifc_path)
        spaces = model.by_type("IfcSpace")
        if not spaces:
            logger.warning("No IfcSpace entities found — nothing to extract")
            return output_path

        # Geometry settings & space bounds (area, height, door/window proximity)
        geom_settings = create_geom_settings()
        space_bounds = compute_space_bounds(geom_settings, spaces)

        # Spatial context (building side, courtyard, exterior)
        spatial_ctx = classify_all_spaces(spaces, space_bounds)

        # Count doors & windows per space
        door_counts = self._count_elements_per_space(
            model, "IfcDoor", space_bounds, geom_settings
        )
        window_counts = self._count_elements_per_space(
            model, "IfcWindow", space_bounds, geom_settings
        )

        # Load manually-curated fields from existing CSV (if any)
        existing = self._load_existing_csv(output_path)

        rows: List[Dict[str, str]] = []
        for space in tqdm(spaces, desc=f"Building room info ({version})"):
            guid = space.GlobalId
            psets = ifcopenshell.util.element.get_psets(space)

            # Area and height from IfcSpace geometry (works for both as-built and proposed)
            bbox = space_bounds.get(guid)
            area = bbox.get("floor_area", 0) if bbox else 0
            height = round(bbox["max"][2] - bbox["min"][2], 2) if bbox else 0
            doors = door_counts.get(guid, 0)
            windows = window_counts.get(guid, 0)

            room_number = getattr(space, "Name", None) or ""

            # Usage from LongName (skip generic "Room" label)
            long_name = (getattr(space, "LongName", None) or "").strip()
            ifc_usage = long_name if long_name and long_name != "Room" else ""

            # Description from Text pset
            text_pset = psets.get("Text", {}) or {}
            pset_description = (text_pset.get("Space Description") or "").strip()

            # Preserve curated fields when the CSV already contains this row
            prev = existing.get(guid, {})
            usage = ifc_usage if ifc_usage else prev.get("usage", "")

            # Always preserve enrichment_info from existing CSV — it is
            # generated offline by compose_enrichment.py and must not
            # be overwritten by extraction.
            enrichment_info = prev.get("enrichment_info", "")

            capacity = estimate_capacity(usage, area)

            ifc_data = (
                f"area={area:.2f}m2; height={height:.2f}m; "
                f"doors={doors}; windows={windows}"
            )
            # Append spatial context fields (only non-default values)
            sc = spatial_ctx.get(guid, {})
            if "side" in sc:
                ifc_data += f"; side={sc['side']}"

            rows.append(
                {
                    "id": guid,
                    "room_number": room_number,
                    "usage": usage,
                    "capacity": str(capacity),
                    "pset_description": pset_description,
                    "enrichment_info": enrichment_info,
                    "ifc_data": ifc_data,
                }
            )

        # Sort by room_number for stable output
        rows.sort(key=lambda r: r["room_number"])

        Path(output_path).parent.mkdir(parents=True, exist_ok=True)
        with open(output_path, "w", newline="", encoding="utf-8") as fh:
            writer = csv.DictWriter(fh, fieldnames=self.CSV_COLUMNS)
            writer.writeheader()
            writer.writerows(rows)

        logger.info(f"Wrote {len(rows)} rooms to {output_path}")
        return output_path

    # ------------------------------------------------------------------
    # Internal helpers
    # ------------------------------------------------------------------

    def _count_elements_per_space(
        self,
        model,
        ifc_type: str,
        space_bounds: Dict[str, BoundingBox],
        geom_settings,
    ) -> Dict[str, int]:
        """Count how many elements of *ifc_type* belong to each space.

        Strategy:
        1. Use ``IfcRelSpaceBoundary`` relationships when available.
        2. Fall back to spatial proximity (centroid-in-bounding-box).
        """
        counts: Dict[str, int] = {}

        try:
            elements = model.by_type(ifc_type)
        except RuntimeError:
            return counts

        for element in elements:
            assigned_guids: List[str] = []

            # --- IFC relationship path ---
            try:
                for rel in model.get_inverse(element):
                    if (
                        rel.is_a("IfcRelSpaceBoundary")
                        and getattr(rel, "RelatingSpace", None)
                        and rel.RelatingSpace.is_a("IfcSpace")
                    ):
                        assigned_guids.append(rel.RelatingSpace.GlobalId)
            except Exception:
                logger.debug(f"Could not resolve space boundary for {element.GlobalId}")

            # --- Spatial fallback ---
            if not assigned_guids:
                assigned_guids = find_spaces_near_element(
                    geom_settings, element, space_bounds
                )

            for guid in assigned_guids:
                counts[guid] = counts.get(guid, 0) + 1

        return counts

    @staticmethod
    def _load_existing_csv(csv_path: str) -> Dict[str, Dict[str, str]]:
        """Load an existing room-info CSV and return ``{id: {usage, enrichment_info}}``."""
        result: Dict[str, Dict[str, str]] = {}
        path = Path(csv_path)
        if not path.exists():
            return result
        try:
            with open(path, newline="", encoding="utf-8") as fh:
                reader = csv.DictReader(fh)
                for row in reader:
                    rid = row.get("id", "")
                    if rid:
                        result[rid] = {
                            "usage": row.get("usage", ""),
                            "enrichment_info": row.get("enrichment_info", ""),
                        }
        except Exception as exc:
            logger.warning(f"Could not load existing CSV {csv_path}: {exc}")
        return result


# -----------------------------------------------------------------------
# CLI entry-point
# -----------------------------------------------------------------------

if __name__ == "__main__":
    import argparse

    logging.basicConfig(
        level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s"
    )

    parser = argparse.ArgumentParser(description="Extract room info CSV from IFC")
    parser.add_argument("--file", type=str, required=True, help="IFC file path")
    parser.add_argument(
        "--version",
        type=str,
        required=True,
        choices=["as-built", "proposed"],
        help="Model version label",
    )
    parser.add_argument(
        "--output",
        type=str,
        default=None,
        help="Output CSV path (default: data/raw_docs/room_info_<version>.csv)",
    )
    args = parser.parse_args()

    output = args.output or str(
        Path(__file__).parent.parent.parent
        / f"data/raw_docs/room_info_{args.version}.csv"
    )

    extractor = RoomInfoExtractor()
    extractor.execute(args.file, output, args.version)
