"""Auto-generate mapping_table.csv from 3D spatial overlap between IFC models.

Compares bounding boxes of every as-built space against every proposed space.
Overlap percentage > threshold produces an edge; classification follows from
the degree of each node in the bipartite graph.

Usage:
    cd etl && uv run python generate_mapping.py
"""

import sys
import csv
import logging
from pathlib import Path
from collections import Counter

logger = logging.getLogger(__name__)

sys.path.insert(0, str(Path(__file__).parent / "src"))

import ifcopenshell
from ifc_spatial_utils import create_geom_settings, compute_space_bounds

THRESHOLD = 0.05  # 5 % of smaller room's volume

BASE = Path(__file__).parent.parent
AB_IFC = BASE / "data/raw_ifc/Hochvolthaus_As-Built.Gorup2.ifc"
PR_IFC = BASE / "data/raw_ifc/HochvoltNexus_Proposed-Design.Gorup2.ifc"
OUTPUT = BASE / "data/mappings/mapping_table.csv"


def _vol(b):
    return max(0, (b["max"][0] - b["min"][0])
                * (b["max"][1] - b["min"][1])
                * (b["max"][2] - b["min"][2]))


def _overlap(a, b):
    dx = max(0, min(a["max"][0], b["max"][0]) - max(a["min"][0], b["min"][0]))
    dy = max(0, min(a["max"][1], b["max"][1]) - max(a["min"][1], b["min"][1]))
    dz = max(0, min(a["max"][2], b["max"][2]) - max(a["min"][2], b["min"][2]))
    return dx * dy * dz


def _bbox_size(b):
    return (b["max"][0] - b["min"][0], b["max"][1] - b["min"][1], b["max"][2] - b["min"][2])


def _bbox_centroid(b):
    return ((b["min"][0] + b["max"][0]) / 2,
            (b["min"][1] + b["max"][1]) / 2,
            (b["min"][2] + b["max"][2]) / 2)


def _compute_alignment_offset(ab_bounds, ab_names, pr_bounds, pr_names):
    """Find the coordinate offset between models using same-name rooms with matching dimensions."""
    ab_by_name = {v: k for k, v in ab_names.items()}
    pr_by_name = {v: k for k, v in pr_names.items()}
    common = set(ab_by_name) & set(pr_by_name)

    offsets = []
    for name in common:
        ab_b = ab_bounds.get(ab_by_name[name])
        pr_b = pr_bounds.get(pr_by_name[name])
        if not ab_b or not pr_b:
            continue
        sa, sp = _bbox_size(ab_b), _bbox_size(pr_b)
        # Keep only pairs where dimensions match within 20%
        if all(abs(a - p) < 0.2 * max(a, p, 0.1) for a, p in zip(sa, sp)):
            ca, cp = _bbox_centroid(ab_b), _bbox_centroid(pr_b)
            offsets.append((ca[0] - cp[0], ca[1] - cp[1], ca[2] - cp[2]))

    if not offsets:
        return (0, 0, 0)
    offsets.sort()
    mid = len(offsets) // 2
    return offsets[mid]


def _shift_bounds(bounds, offset):
    """Return a new bounds dict with all coordinates shifted by (dx, dy, dz)."""
    dx, dy, dz = offset
    return {
        gid: {
            "min": (b["min"][0] + dx, b["min"][1] + dy, b["min"][2] + dz),
            "max": (b["max"][0] + dx, b["max"][1] + dy, b["max"][2] + dz),
        }
        for gid, b in bounds.items()
    }


def main():
    logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
    logger.info("Loading models...")
    ab_model = ifcopenshell.open(str(AB_IFC))
    pr_model = ifcopenshell.open(str(PR_IFC))

    settings = create_geom_settings()
    ab_spaces = ab_model.by_type("IfcSpace")
    pr_spaces = pr_model.by_type("IfcSpace")

    logger.info(f"Computing bounds ({len(ab_spaces)} as-built, {len(pr_spaces)} proposed)...")
    ab_bounds = compute_space_bounds(settings, ab_spaces)
    pr_bounds = compute_space_bounds(settings, pr_spaces)

    ab_name = {s.GlobalId: (s.Name or s.GlobalId) for s in ab_spaces}
    pr_name = {s.GlobalId: (s.Name or s.GlobalId) for s in pr_spaces}

    # Auto-align: models may use different coordinate origins
    # (e.g. georeferenced vs local). Use same-name rooms with matching
    # dimensions (stairwells, etc.) to compute precise translation offset.
    offset = _compute_alignment_offset(ab_bounds, ab_name, pr_bounds, pr_name)
    if abs(offset[0]) > 100 or abs(offset[1]) > 100:
        logger.info(f"Coordinate offset detected — shifting proposed by ({offset[0]:.1f}, {offset[1]:.1f}, {offset[2]:.1f})")
        pr_bounds = _shift_bounds(pr_bounds, offset)

    # --- Find overlapping pairs ---
    edges = []
    for ag, ab in ab_bounds.items():
        va = _vol(ab)
        if va <= 0:
            continue
        for pg, pb in pr_bounds.items():
            vp = _vol(pb)
            if vp <= 0:
                continue
            ov = _overlap(ab, pb)
            if ov <= 0:
                continue
            pct = ov / min(va, vp)
            if pct >= THRESHOLD:
                edges.append((ag, pg, pct))

    # --- Prune: keep only edges that are the best match in at least one direction ---
    # For each proposed room, find which as-built room has highest overlap.
    # For each as-built room, find which proposed room has highest overlap.
    # An edge survives if it's the best match in either direction.
    best_ab_for_pr = {}  # pg -> (ag, pct)
    best_pr_for_ab = {}  # ag -> (pg, pct)
    for ag, pg, pct in edges:
        if pg not in best_ab_for_pr or pct > best_ab_for_pr[pg][1]:
            best_ab_for_pr[pg] = (ag, pct)
        if ag not in best_pr_for_ab or pct > best_pr_for_ab[ag][1]:
            best_pr_for_ab[ag] = (pg, pct)

    kept = set()
    for pg, (ag, _) in best_ab_for_pr.items():
        kept.add((ag, pg))
    for ag, (pg, _) in best_pr_for_ab.items():
        kept.add((ag, pg))

    edges = [(ag, pg, pct) for ag, pg, pct in edges if (ag, pg) in kept]

    # --- Degree counts for classification ---
    ab_deg = Counter(ag for ag, _, _ in edges)
    pr_deg = Counter(pg for _, pg, _ in edges)

    # --- Build rows ---
    rows = []
    for ag, pg, pct in edges:
        n_to = ab_deg[ag]
        n_from = pr_deg[pg]
        if n_to == 1 and n_from == 1:
            ct = "UPDATE"
        elif n_to > 1 and n_from == 1:
            ct = "SPLIT"
        elif n_to == 1 and n_from > 1:
            ct = "MERGE"
        else:
            ct = "TRANSFORM"
        rows.append({
            "from_rooms": ab_name[ag],
            "to_rooms": pr_name[pg],
            "change_type": ct,
            "note": f"{pct:.0%}",
        })

    # DELETE: as-built rooms with no overlap
    for ag in ab_bounds:
        if ag not in ab_deg:
            rows.append({"from_rooms": ab_name[ag], "to_rooms": "", "change_type": "DELETE", "note": ""})

    # CREATE: proposed rooms with no overlap
    for pg in pr_bounds:
        if pg not in pr_deg:
            rows.append({"from_rooms": "", "to_rooms": pr_name[pg], "change_type": "CREATE", "note": ""})

    # --- Write CSV ---
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with open(OUTPUT, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["from_rooms", "to_rooms", "change_type", "note"])
        w.writeheader()
        w.writerows(rows)

    logger.info(f"Wrote {len(rows)} rows → {OUTPUT}")
    for ct, n in sorted(Counter(r["change_type"] for r in rows).items()):
        logger.info(f"  {ct}: {n}")


if __name__ == "__main__":
    main()
