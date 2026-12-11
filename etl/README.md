# ETL Pipeline

IFC to Neo4j extraction pipeline with multi-version BIM support.

## Usage

```bash
# Run via Docker Compose
docker compose --profile etl up etl

# Or run directly
python -m src.main
```

## Pipeline Overview

```
IFC Files → ingest_bim.py → Neo4j Graph
Documents → ingest_docs.py → Neo4j (vector embeddings)
Versions  → link_versions.py → EVOLVED_TO/EVOLVED_FROM relationships
```

## Module Structure

### `ingest_bim.py` - IFC Extraction

```
IfcNeo4jExtractor
├── __init__()                        # Initialize driver, geom_settings, cache
├── execute()                         # Main pipeline (clears cache first)
│
├── Extraction Methods
│   ├── _extract_project()            # IfcProject → :Project
│   ├── _extract_levels()             # IfcBuildingStorey → :Level
│   ├── _extract_spaces()             # IfcSpace → :Space
│   ├── _extract_elevators()          # IfcTransportElement → :Elevator
│   ├── _extract_route_element()      # IfcDoor/Stair/Ramp/Opening → nodes
│   └── _extract_elements()           # IfcFurniture/Distribution → :Element
│
├── Connectivity Methods
│   ├── _get_element_centroid()       # Get xyz centroid from geometry
│   ├── _get_space_bounds()           # Compute space bounding boxes (cached)
│   ├── _point_in_box()               # Point-in-box proximity check
│   ├── _find_spaces_near_element()   # Spatial proximity lookup
│   ├── _build_connectivity()         # Create ACCESS + CONNECTS_TO relationships
│   └── _create_entrance_anchor()     # Create Entrance_Anchor node
│
└── Helper Methods
    ├── _is_elevator()                # Check if element is elevator
    ├── _create_located_on_relationship()
    ├── _extract_pset_value()         # Extract from IFC property sets
    ├── _batch_create_nodes()         # Batch Neo4j node creation
    ├── _serialize_material()         # Material layer serialization
    ├── _convert_ifc_coordinate()     # DMS to decimal degrees
    └── _find_containing_space()      # Find space containing element
```

### `link_versions.py` - Version Linking

Creates `EVOLVED_TO` and `EVOLVED_FROM` relationships between as-built and proposed spaces.

### `ingest_docs.py` - Document Ingestion

Extracts text from documents and creates vector embeddings for RAG queries.

## Neo4j Schema

### Nodes

| Label | Properties | Description |
|-------|------------|-------------|
| `:Project` | bim_guid, name | Root node (no version) |
| `:Level` | bim_guid, name, elevation_m, model_version | Building floors |
| `:Space` | bim_guid, name, area_m2, model_version, evolution_status | Rooms |
| `:Door` | bim_guid, name, model_version | Doors |
| `:Stair` | bim_guid, name, model_version | Stairs |
| `:Ramp` | bim_guid, name, model_version | Ramps |
| `:Opening` | bim_guid, name, model_version | Openings |
| `:Elevator` | bim_guid, name, model_version | Elevators |
| `:Element` | bim_guid, name, model_version | Furniture/Equipment |
| `:Entrance_Anchor` | id, method, via_guid | Building entrance |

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
