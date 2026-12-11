# ETL Pipeline

IFC to Neo4j extraction pipeline with multi-version BIM support, room-info CSV export, document indexing, and GIS ingestion.

## Quick Start

```bash
# Run ALL pipelines (BIM + room-info + docs + GIS)
cd etl
uv run python src/main.py

# Run a single pipeline
uv run python src/main.py --only bim           # BIM → Neo4j (includes version linking + room/project info)
uv run python src/main.py --only room-info     # Room info extraction + embedding only
uv run python src/main.py --only project-info  # Project intro markdown → Project node
uv run python src/main.py --only docs          # Document indexing only
uv run python src/main.py --only gis           # GIS ingestion only

# Stop on first failure
uv run python src/main.py --fail-fast
```

### Run via Docker Compose

```bash
docker compose --profile etl up etl
```

## Standalone Scripts

Each script can be run independently without the orchestrator.

### BIM Ingestion

```bash
cd etl
uv run python src/ingest_bim.py \
  --file ../data/raw_ifc/Hochvolthaus_As-Built.Gorup2.ifc \
  --version as-built \
  --reset                          # optional: clear database first
```

### Room Info CSV Extraction

Extracts per-space room information (area, height, door/window counts) from IFC into CSV. No Neo4j required.

```bash
cd etl

# As-built model
uv run python src/extract_room_info.py \
  --file ../data/raw_ifc/Hochvolthaus_As-Built.Gorup2.ifc \
  --version as-built

# Proposed model
uv run python src/extract_room_info.py \
  --file ../data/raw_ifc/HochvoltNexus_Proposed-Design.Gorup2.ifc \
  --version proposed

# Custom output path
uv run python src/extract_room_info.py \
  --file ../data/raw_ifc/Hochvolthaus_As-Built.Gorup2.ifc \
  --version as-built \
  --output ./my_output.csv
```

Default output: `data/raw_docs/room_info_<version>.csv`

CSV columns:

| Column | Description |
|--------|-------------|
| `id` | IFC GlobalId |
| `room_number` | Room number / long name |
| `usage` | Manually curated usage label (preserved across re-runs) |
| `pset_description` | IFC property set description (auto-extracted) |
| `capacity` | Room capacity (curated) |
| `ifc_data` | Auto-extracted: `area=...m2; height=...m; doors=...; windows=...; side=NE; ...` |
| `enrichment_info` | Generated natural-language room description (via `compose_enrichment.py`) |

## Environment Variables

Required in `.env` (project root):

```bash
# Neo4j (required for BIM ingestion)
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=your_password

# IFC file paths (required for BIM + room-info pipelines)
IFC_AS_BUILT_PATH=./data/raw_ifc/Hochvolthaus_As-Built.Gorup2.ifc
IFC_PROPOSED_PATH=./data/raw_ifc/HochvoltNexus_Proposed-Design.Gorup2.ifc

# Document indexing (required for docs pipeline)
OPENROUTER_API_KEY=sk-or-...
DOCS_DIR=./data/raw_docs
```

## Pipeline Overview

```
IFC Files  → ingest_bim.py            → Neo4j Graph
IFC Files  → extract_room_info.py     → CSV (data/raw_docs/room_info_*.csv)
IFC Files  → extract_spatial_context.py → building side / exterior classification
CSV        → ingest_room_info.py      → Neo4j Space nodes (info + embeddings)
Markdown   → ingest_project_info.py   → Neo4j Project node (full text + embedding)
Documents  → ingest_docs.py           → Neo4j (chunked vector embeddings)
GeoJSON    → ingest_gis.py            → PostGIS
Versions   → link_versions.py         → EVOLVED_TO/EVOLVED_FROM relationships
IFC x 2    → generate_mapping.py      → mapping_table.csv (offline, 3D overlap)
CSV        → compose_enrichment.py    → enrichment paragraphs (offline)
```

When `main.py` runs the BIM pipeline (`--only bim`), the order is:

1. BIM ingestion (as-built) → Neo4j
2. BIM ingestion (proposed) → Neo4j
3. Version linking (as-built ↔ proposed)
4. Room info extraction (as-built) → CSV
5. Room info extraction (proposed) → CSV
6. Room info ingestion (as-built) → Neo4j Space nodes + embeddings
7. Room info ingestion (proposed) → Neo4j Space nodes + embeddings
8. Project info ingestion (as-built) → Neo4j Project node + embedding
9. Project info ingestion (proposed) → Neo4j Project node + embedding

The full orchestrated run (`main.py` with no `--only`) additionally runs:

10. Document indexing → Neo4j
11. GIS ingestion → PostGIS

## Module Structure

```
etl/
├── compose_enrichment.py       # Compose natural-language room descriptions (offline)
├── generate_mapping.py         # Auto-generate mapping_table.csv from 3D spatial overlap (offline)
└── src/
    ├── main.py                 # ETL orchestrator (entry point)
    ├── ingest_bim.py           # IFC → Neo4j extraction (IfcNeo4jExtractor class)
    ├── ingest_docs.py          # Document → Neo4j vector store (chunked embeddings)
    ├── ingest_room_info.py     # Room info CSV → Space node enrichment + embeddings
    ├── ingest_project_info.py  # Intro markdown → Project node (full text + embedding)
    ├── ingest_gis.py           # GeoJSON → PostGIS
    ├── extract_room_info.py    # IFC → room info CSV (with spatial context)
    ├── extract_spatial_context.py  # Building-side / exterior classification from AABBs
    ├── link_versions.py        # Cross-version space linking (EVOLVED_TO/FROM)
    ├── ifc_element_utils.py    # Pure IFC property helpers (no Neo4j dependency)
    ├── ifc_connectivity.py     # Topology builder (ACCESS/CONNECTS_TO relationships)
    └── ifc_spatial_utils.py    # Geometry utilities (bounding boxes, proximity)
```

### Module Dependency Graph (no cycles)

```
ifc_element_utils.py    ← ifcopenshell.util.element (pure helpers, constants)
ifc_spatial_utils.py    ← ifcopenshell.geom          (geometry, bounding boxes)
        ↑         ↑
ifc_connectivity.py     ← ifc_element_utils, ifc_spatial_utils
        ↑
ingest_bim.py           ← ifc_element_utils, ifc_spatial_utils, ifc_connectivity
        ↑
main.py                 ← ingest_bim, extract_room_info, link_versions, ...
```

### `ingest_bim.py` — IFC → Neo4j

```
IfcNeo4jExtractor
├── __init__()                    # Driver, geom_settings, cache
├── execute()                     # Main pipeline
├── reset_database()              # Clear DB + create indexes
│
├── Extraction Methods
│   ├── _extract_project()        # IfcProject → :Project
│   ├── _extract_levels()         # IfcBuildingStorey → :Level
│   ├── _extract_spaces()         # IfcSpace → :Space
│   ├── _extract_elevators()      # IfcTransportElement → :Elevator
│   ├── _extract_route_element()  # IfcDoor/Stair/Ramp/Opening → nodes
│   └── _extract_elements()       # IfcFurniture/Distribution → :Element
│
└── Internal
    ├── _get_or_compute_space_bounds()  # Cached bounding boxes
    ├── _batch_create_nodes()           # Batch Neo4j node creation
    └── _create_indexes()               # Neo4j index management
```

### `ifc_element_utils.py` — Pure IFC Helpers

| Function | Description |
|----------|-------------|
| `extract_pset_value(psets, keys)` | Extract first matching key from property sets |
| `serialize_material(element)` | Material layer → string (`Brick (0.10m) \| Concrete (0.20m)`) |
| `convert_ifc_coordinate(coord)` | IFC DMS → decimal degrees |
| `find_containing_space(element)` | Find IfcSpace containing an element |
| `is_elevator(element)` | Check if transport element is elevator |
| `create_located_on_rel(element)` | Build LOCATED_ON relationship data |

Constants: `IFC_LABEL_MAPPING`, `DEFAULT_COSTS`

### `ifc_connectivity.py` — Topology Builder

| Function | Description |
|----------|-------------|
| `build_connectivity(session, model, version, geom_settings, get_space_bounds)` | Create ACCESS + CONNECTS_TO relationships |
| `create_entrance_anchor(session, model, version, geom_settings, get_space_bounds)` | Create Entrance_Anchor node |

Constant: `ROUTE_ELEMENTS`

### `ifc_spatial_utils.py` — Geometry Utilities

| Function | Description |
|----------|-------------|
| `create_geom_settings()` | Factory for ifcopenshell geometry settings |
| `compute_space_bounds(settings, spaces)` | Axis-aligned bounding boxes for spaces |
| `get_element_centroid(settings, element)` | Element centroid (x, y, z) |
| `find_spaces_near_element(settings, element, bounds)` | Spaces whose bbox contains element |

### `extract_room_info.py` — Room Info CSV

```
RoomInfoExtractor
├── execute(ifc_path, output_path, version)  # Main entry
├── _count_elements_per_space()              # Door/window counts per space
└── _load_existing_csv()                     # Preserve curated usage/info
```

## Neo4j Schema

### Nodes

| Label | Properties | Description |
|-------|------------|-------------|
| `:Project` | bim_guid, name, description_as_built, description_proposed, *_embedding | Root node (no version) |
| `:Level` | bim_guid, name, elevation_m, model_version | Building floors |
| `:Space` | bim_guid, name, area_m2, model_version, evolution_status, room_number, usage, info, enrichment_info, capacity, door_count, window_count, building_side, info_embedding | Rooms |
| `:Door` | bim_guid, name, model_version | Doors |
| `:Stair` | bim_guid, name, model_version | Stairs |
| `:Ramp` | bim_guid, name, model_version | Ramps |
| `:Opening` | bim_guid, name, model_version | Openings |
| `:Elevator` | bim_guid, name, model_version | Elevators |
| `:Element` | bim_guid, name, model_version | Furniture/Equipment |
| `:Entrance_Anchor` | id, method, via_guid | Building entrance |
| `:ProjectIntro` | text, embedding, source, project_version | Document chunks (vector search) |

### Relationships

| Relationship | Pattern | Properties |
|--------------|---------|------------|
| `HAS_LEVEL` | `(:Project)-[:HAS_LEVEL]->(:Level)` | version |
| `HAS_SPACE` | `(:Level)-[:HAS_SPACE]->(:Space)` | - |
| `LOCATED_ON` | `(:Door/:Stair/...)-[:LOCATED_ON]->(:Level)` | - |
| `CONTAINED_IN` | `(:Element)-[:CONTAINED_IN]->(:Space)` | - |
| `ACCESS` | `(:Space)-[:ACCESS]->(:Space)` | via_guid, via_type, cost |
| `CONNECTS_TO` | `(:Space)<-[:CONNECTS_TO]->(:Door)` | - |
| `STARTS_AT` | `(:Entrance_Anchor)-[:STARTS_AT]->(:Space)` | via_guid, method |
| `EVOLVED_TO` | `(:Space {as-built})-[:EVOLVED_TO]->(:Space {proposed})` | change_type |
| `EVOLVED_FROM` | `(:Space {proposed})-[:EVOLVED_FROM]->(:Space {as-built})` | change_type |

## Connectivity Detection

The ETL uses two methods to detect space connectivity:

1. **IFC Relationships** (preferred): `IfcRelSpaceBoundary`, `IfcRelConnectsSpaces`
2. **Spatial Proximity** (fallback): Bounding box intersection with 0.5m margin

This ensures navigation relationships are created even when IFC files lack explicit space boundary definitions.
