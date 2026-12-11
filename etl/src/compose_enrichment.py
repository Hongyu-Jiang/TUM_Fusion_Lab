"""Compose enrichment_info paragraphs from CSV fields.

Reads room_info CSVs, combines all available fields (room_number, usage,
capacity, pset_description, ifc_data) into a vivid, engaging paragraph
per room and writes back to the same CSV.

Usage:
    uv run python compose_enrichment.py
"""

import csv
import logging
import random
import re
from pathlib import Path

logger = logging.getLogger(__name__)

CSV_COLUMNS = ["id", "room_number", "usage", "capacity", "pset_description", "enrichment_info", "ifc_data"]

DATA_DIR = Path(__file__).parent.parent / "data" / "raw_docs"

CSVS = {
    "as-built": DATA_DIR / "room_info_as-built.csv",
    "proposed": DATA_DIR / "room_info_proposed.csv",
}

# ---------------------------------------------------------------------------
# Usage-type flavour text
# ---------------------------------------------------------------------------

# Each entry: (vibe phrase, activity sentence)
_FLAVOUR = {
    "brainstorming": (
        "a creative hub designed for spontaneous idea exchange",
        "Whiteboards, flexible furniture, and an open layout invite teams to sketch, debate, and iterate freely.",
    ),
    "pitching": (
        "a presentation-ready venue built for persuasion",
        "Whether rehearsing a startup pitch or defending a thesis, the room's acoustics and sightlines keep every audience member engaged.",
    ),
    "meeting": (
        "a focused collaboration room",
        "Equipped for both in-person discussions and hybrid video calls, it offers a distraction-free setting for productive teamwork.",
    ),
    "focus room": (
        "a quiet retreat for deep, concentrated work",
        "Acoustic separation and minimal distractions make it ideal for writing, coding, or thinking through complex problems.",
    ),
    "group study": (
        "a shared learning zone for small teams",
        "The layout encourages peer-to-peer discussion and collaborative study sessions.",
    ),
    "office": (
        "a dedicated workspace for staff and researchers",
        "The room provides a professional environment for focused individual or small-team work.",
    ),
    "laboratory": (
        "a hands-on research environment",
        "Purpose-built for experimentation, it supports both delicate measurement work and robust equipment setups.",
    ),
    "high-voltage laboratory": (
        "a heavily shielded testing chamber engineered for high-voltage experiments",
        "The thick masonry walls of the original Hochvolthaus provide inherent electromagnetic isolation, keeping sensitive tests interference-free.",
    ),
    "seminar": (
        "a teaching and seminar space",
        "Tiered or flexible seating and integrated AV equipment make it suitable for lectures, workshops, and guest talks.",
    ),
    "open-working space": (
        "an expansive open-plan workspace",
        "Generous desk layouts and communal tables foster spontaneous collaboration while still supporting focused tasks.",
    ),
    "open-study space": (
        "a bright, open study area",
        "Designed for individual and small-group study, it combines quiet zones with collaborative corners.",
    ),
    "co-working": (
        "a vibrant co-working area",
        "Shared desks, power outlets at every seat, and a relaxed atmosphere attract a diverse mix of students and researchers.",
    ),
    "hangout area": (
        "a laid-back social gathering spot",
        "Comfortable seating and an informal vibe make it the go-to place for casual conversations and downtime between sessions.",
    ),
    "break zone": (
        "a relaxation and break area",
        "A welcome pause point during busy days, with comfortable seating that encourages informal chats and recharging.",
    ),
    "networking / events": (
        "a versatile networking and events venue",
        "Its open floor plan can be reconfigured for receptions, meetups, career fairs, or informal gatherings.",
    ),
    "event space": (
        "a flagship event venue",
        "The generous volume and flexible layout host everything from large conferences to hands-on workshops and exhibitions.",
    ),
    "exhibition": (
        "a curated gallery and exhibition space",
        "Showcasing student projects and faculty innovations, it bridges the gap between academic research and the public.",
    ),
    "entrance": (
        "the building's welcoming threshold",
        "As the first space visitors encounter, it sets the tone for the Hochvolthaus experience.",
    ),
    "main entrance": (
        "the building's grand main entrance and public forum",
        "This double-height reception area greets every visitor and channels foot traffic to all wings of the building.",
    ),
    "foyer": (
        "a spacious foyer and circulation hub",
        "Connecting corridors, staircases, and key rooms, the foyer functions as the social crossroads of the floor.",
    ),
    "corridor": (
        "a well-lit circulation spine",
        "More than just a passageway, it links the floor's rooms while allowing daylight to penetrate deep into the building.",
    ),
    "passage": (
        "a connecting passage",
        "It provides a smooth transition between different wings of the building.",
    ),
    "floor": (
        "a transitional circulation area",
        "It serves as a connector between adjacent functional zones on this level.",
    ),
    "staircase": (
        "a vertical circulation core",
        "Housed in one of the Hochvolthaus's distinctive stair towers, it connects the building's levels efficiently.",
    ),
    "stairs": (
        "a vertical circulation core",
        "It provides essential multi-floor connectivity within the building.",
    ),
    "cafe": (
        "a welcoming cafe for the building's community",
        "Grab a coffee, catch up with colleagues, or simply enjoy a change of scenery from the desk.",
    ),
    "pantry": (
        "a compact pantry and kitchenette",
        "Stocked with essentials for quick meals and beverages, it keeps teams fuelled without leaving the floor.",
    ),
    "kitchen": (
        "a shared kitchen and social hub",
        "Meal prep, coffee breaks, and impromptu conversations all happen here, making it one of the liveliest spots on the floor.",
    ),
    "seating": (
        "an open seating area",
        "Flexible seating arrangements support everything from casual lounging to impromptu group discussions.",
    ),
    "restroom": (
        "a modern restroom facility",
        "Maintained for comfort and accessibility, it serves the floor's occupants.",
    ),
    "wc": (
        "a modern restroom facility",
        "Maintained for comfort and accessibility, it serves the floor's occupants.",
    ),
    "storage": (
        "a dedicated storage room",
        "Shelving and clear organisation keep equipment, supplies, and materials easily accessible for adjacent spaces.",
    ),
    "archive": (
        "a secure document and sample archive",
        "Climate-appropriate conditions preserve research records, reference materials, and physical samples for long-term access.",
    ),
    "server room": (
        "a climate-controlled server and IT infrastructure room",
        "Housing networking equipment and data systems, it forms the digital backbone of the building.",
    ),
    "electrical room": (
        "an electrical distribution room",
        "It houses switchgear and distribution panels that power the building's technical systems.",
    ),
    "utility room": (
        "a building-services utility room",
        "HVAC controls and mechanical systems are consolidated here, keeping the rest of the floor free from equipment noise.",
    ),
    "print": (
        "a shared printing and reproduction room",
        "High-volume printers, plotters, and scanning equipment support academic and project documentation needs.",
    ),
    "printing": (
        "a shared printing and reproduction room",
        "High-volume printers, plotters, and scanning equipment support academic and project documentation needs.",
    ),
    "logistics": (
        "a logistics and distribution hub",
        "Deliveries, material handling, and internal supply chains are coordinated from this generously sized space.",
    ),
    "central hall": (
        "the monumental central hall of the original Hochvolthaus",
        "Once the site of groundbreaking high-voltage experiments, its towering ceiling and massive floor area recall the building's industrial heritage.",
    ),
    "central courtyard": (
        "the building's central courtyard and primary spatial connector",
        "Linking multiple levels visually and physically, it channels daylight deep into the structure and creates informal gathering spots throughout.",
    ),
    "art room": (
        "an inspiring art and creative expression room",
        "A space where artistic exploration meets technical skill, offering room for painting, sculpting, and mixed-media work.",
    ),
    "music room": (
        "a soundproofed music room",
        "Designed for rehearsal and recording, its acoustic treatment lets musicians and performers practice without disturbance.",
    ),
    "entertainment": (
        "a recreational entertainment lounge",
        "Games, screens, and relaxed seating offer a well-deserved escape for the building's community.",
    ),
    "terrace": (
        "an open-air rooftop terrace",
        "With panoramic views across the campus, it provides a refreshing outdoor extension for events, breaks, and informal meetings.",
    ),
    "team": (
        "a dedicated team workspace",
        "Designed for project groups to claim as their own, it supports sustained collaboration over weeks or months.",
    ),
    "interview": (
        "an acoustically separated interview and recording suite",
        "Equipped for user interviews, moderated tests, and high-quality audio/video capture.",
    ),
    "maker": (
        "a hands-on maker and prototyping lab",
        "From CNC machines to 3D printers, it puts fabrication tools at researchers' fingertips for rapid physical prototyping.",
    ),
    "data/digital lab": (
        "a computational design and digital fabrication lab",
        "Workstations loaded with CAD/CAM software bridge the gap between digital models and physical production.",
    ),
    "xr": (
        "an immersive XR and visualisation lab",
        "AR/VR headsets and motion-tracking systems enable design walkthroughs, user testing, and immersive data visualisation.",
    ),
    "smart building": (
        "a smart-building living lab",
        "Embedded sensors, IoT networks, and digital-twin dashboards turn the room itself into a research instrument.",
    ),
    "human-centered": (
        "a human-centred prototyping and UX studio",
        "Workshops, observation rooms, and flexible furniture support service design, experience mapping, and rapid user testing.",
    ),
    "circular materials": (
        "a circular-materials and upcycling workshop",
        "Hands-on reuse experiments, deconstruction mock-ups, and reversible detailing come to life in this resourceful maker space.",
    ),
    "project studio": (
        "an open-plan project studio for model-making and hands-on design",
        "Shared workbenches and ample floor space invite architectural model-building, material experiments, and creative prototyping.",
    ),
    "machine room": (
        "a workshop supporting light fabrication",
        "Small saws, drills, and hand tools enable quick modifications and finishing work alongside the main labs.",
    ),
    "flexible single": (
        "a set of modular single workstations",
        "Desks can be rearranged or combined on demand, striking a balance between solo focus and ad-hoc collaboration.",
    ),
    "phone": (
        "a private phone and video-call booth",
        "Acoustic panels ensure conversations stay confidential while the rest of the floor carries on undisturbed.",
    ),
}


def _match_flavour(usage: str):
    """Return (vibe, activity) for the best-matching usage keyword, or None."""
    u = usage.lower()
    # Try exact match first
    if u in _FLAVOUR:
        return _FLAVOUR[u]
    # Try substring match (longest keyword first for specificity)
    for key in sorted(_FLAVOUR, key=len, reverse=True):
        if key in u:
            return _FLAVOUR[key]
    return None


# ---------------------------------------------------------------------------
# Area descriptions
# ---------------------------------------------------------------------------

def _describe_area(area: float) -> str:
    if area >= 200:
        return "expansive"
    if area >= 80:
        return "generously sized"
    if area >= 40:
        return "mid-sized"
    if area >= 15:
        return "compact"
    return "intimate"


def _describe_height(height: float) -> str:
    if height >= 6:
        return "soaring"
    if height >= 4:
        return "lofty"
    if height >= 3:
        return "generous"
    return ""


# ---------------------------------------------------------------------------
# Spatial context descriptions (facade architecture by building side)
# ---------------------------------------------------------------------------

_FACADE_ARCHITECTURE = {
    "as-built": {
        "NE": "the sawtooth-profiled exposed brickwork with vertical window slits",
        "SE": "the closed masonry wall of the original High-Voltage Hall",
        "SW": "the sawtooth-profiled exposed brickwork with vertical window slits",
        "NW": "the reinforced concrete skeleton of the institute wing",
    },
    "proposed": {
        "NE": "the sawtooth-profiled exposed brickwork with vertical window slits",
        "SE": "the closed masonry wall of the original High-Voltage Hall",
        "SW": "the architect-designed parametric perforated brick screen that filters strong southern sunlight into shifting dappled patterns",
        "NW": "the reinforced concrete skeleton of the institute wing",
    },
}

_FACADE_LIGHT = {
    "NE": "gentle, diffuse daylight from the north-east",
    "SE": "soft morning light from the south-east",
    "SW": "strong afternoon sun from the south-west, the building's brightest exposure",
    "NW": "warm evening light from the north-west",
}


def _compose_spatial_context(parsed: dict, version: str, windows: int) -> list:
    """Return 0–1 sentences describing the space's building side.

    Handles both single sides (``"NE"``) and corner rooms (``"NE/SE"``).
    Uses version-specific facade descriptions and light quality.
    """
    side = parsed.get("side", "")
    if not side:
        return []

    arch_map = _FACADE_ARCHITECTURE.get(version, _FACADE_ARCHITECTURE["as-built"])
    parts = side.split("/")

    if len(parts) == 1:
        if side not in arch_map:
            return []
        arch_desc = arch_map[side]
        light_desc = _FACADE_LIGHT.get(side, "")
        if windows > 0 and light_desc:
            return [f"Positioned on the {side} facade, its windows catch {light_desc} through {arch_desc}."]
        return [f"Located along the {side} perimeter of the building, behind {arch_desc}."]

    # Corner room — two facades
    valid = [s for s in parts if s in arch_map]
    if len(valid) < 2:
        return []
    arch_descs = [arch_map[s] for s in valid]
    label = "/".join(valid)
    if windows > 0:
        light_descs = [_FACADE_LIGHT[s] for s in valid if s in _FACADE_LIGHT]
        if len(light_descs) >= 2:
            return [f"At the {label} corner of the building, between {arch_descs[0]} and {arch_descs[1]}, the space catches both {light_descs[0]} and {light_descs[1]}."]
    return [f"At the {label} corner of the building, between {arch_descs[0]} and {arch_descs[1]}."]


# ---------------------------------------------------------------------------
# Paragraph composer
# ---------------------------------------------------------------------------

def parse_ifc_data(ifc_data: str) -> dict:
    result = {}
    for match in re.finditer(r"(\w+)=([\w./]+)", ifc_data):
        key, val = match.group(1), match.group(2)
        # Strip trailing unit suffixes (e.g. "70.20m2" → "70.20") before numeric parse
        numeric_val = re.sub(r"[a-zA-Z]+\d*$", "", val)
        if numeric_val:
            try:
                result[key] = float(numeric_val) if "." in numeric_val else int(numeric_val)
                continue
            except ValueError:
                pass
        result[key] = val
    return result


def compose_paragraph(row: dict, version: str) -> str:
    room_number = row.get("room_number", "").strip()
    usage = row.get("usage", "").strip()
    capacity = int(row.get("capacity", 0) or 0)
    pset_desc = row.get("pset_description", "").strip()
    ifc_data = row.get("ifc_data", "").strip()

    parsed = parse_ifc_data(ifc_data)
    area = parsed.get("area", 0)
    height = parsed.get("height", 0)
    doors = parsed.get("doors", 0)
    windows = parsed.get("windows", 0)

    building_ctx = (
        "the renovated TUM Hochvolthaus" if version == "proposed"
        else "the original TUM Hochvolthaus"
    )

    label = f"Room {room_number}" if room_number else "This space"
    flavour = _match_flavour(usage) if usage else None

    parts = []

    # --- Opening sentence ---
    area_adj = _describe_area(area) if area > 0 else ""
    height_adj = _describe_height(height)

    if flavour:
        vibe = flavour[0]
        if area > 0:
            opening = f"{label} is {area_adj}, {vibe} spanning {area:.0f} m\u00b2 inside {building_ctx}."
        else:
            opening = f"{label} is {vibe} inside {building_ctx}."
    elif usage:
        if area > 0:
            opening = f"{label} is {area_adj} {usage} space covering {area:.0f} m\u00b2 inside {building_ctx}."
        else:
            opening = f"{label} serves as a {usage} space inside {building_ctx}."
    else:
        if area > 0:
            opening = f"{label} covers {area:.0f} m\u00b2 inside {building_ctx}."
        else:
            opening = f"{label} is located inside {building_ctx}."
    parts.append(opening)

    # --- Height + light ---
    if height_adj and height > 0:
        if windows > 0:
            parts.append(
                f"Its {height_adj} {height:.1f} m ceiling and {windows} window{'s' if windows != 1 else ''} "
                f"fill the room with natural daylight."
            )
        else:
            parts.append(f"Its {height_adj} {height:.1f} m ceiling lends the room a sense of openness.")
    elif height > 0 and windows > 0:
        parts.append(
            f"With a {height:.1f} m ceiling and {windows} window{'s' if windows != 1 else ''}, "
            f"the space feels bright and airy."
        )
    elif height > 0:
        parts.append(f"The {height:.1f} m ceiling provides comfortable proportions.")
    elif windows > 0:
        parts.append(f"Natural light streams in through {windows} window{'s' if windows != 1 else ''}.")

    # --- Doors ---
    if doors > 0:
        if doors >= 10:
            parts.append(f"No fewer than {doors} doorways ensure smooth circulation in and out of the space.")
        elif doors >= 4:
            parts.append(f"Multiple access points ({doors} doors) connect it seamlessly to neighbouring areas.")
        elif doors > 1:
            parts.append(f"{doors} doors provide convenient access from adjacent spaces.")
        else:
            parts.append("A single door provides private, focused access.")

    # --- Capacity ---
    if capacity > 0:
        if capacity >= 50:
            parts.append(f"The room can host up to {capacity} people, making it one of the building's largest gathering spaces.")
        elif capacity >= 20:
            parts.append(f"Comfortably seating up to {capacity} people, it handles medium-to-large group activities with ease.")
        elif capacity >= 5:
            parts.append(f"It comfortably seats up to {capacity} people.")
        else:
            parts.append(f"Designed for up to {capacity} {'person' if capacity == 1 else 'people'}, it offers a more personal setting.")

    # --- Spatial context (building side) ---
    spatial_sentences = _compose_spatial_context(parsed, version, windows)
    parts.extend(spatial_sentences)

    # --- Courtyard adjacency (proposed foyer rooms wrapping the central courtyard) ---
    if version == "proposed" and room_number.startswith("F"):
        parts.append(
            "Opening onto the central courtyard, it benefits from borrowed daylight "
            "and a visual connection to the building's communal heart."
        )

    # --- Flavour activity sentence ---
    if flavour:
        parts.append(flavour[1])

    # --- pset_description (IFC-authored detail) ---
    if pset_desc:
        parts.append(pset_desc)

    return " ".join(parts)


# ---------------------------------------------------------------------------
# CSV processing
# ---------------------------------------------------------------------------

def process_csv(csv_path: Path, version: str):
    if not csv_path.exists():
        logger.warning(f"  SKIP (not found): {csv_path}")
        return

    with open(csv_path, "r", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))

    count = 0
    for row in rows:
        row["enrichment_info"] = compose_paragraph(row, version)
        count += 1

    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=CSV_COLUMNS)
        writer.writeheader()
        writer.writerows(rows)

    logger.info(f"  OK: {csv_path.name} — {count} rooms enriched")


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
    for version, csv_path in CSVS.items():
        logger.info(f"Processing {csv_path.name}...")
        process_csv(csv_path, version)
    logger.info("Done.")
