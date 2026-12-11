# Fusion Lab WS2025 Group 2 Project Repository

This repository contains the work for **Fusion Lab** Winter Semester 2025/26, part of the MSc program in **Information Technologies for the Built Environment** at the **Technical University of Munich (TUM)**.

**Demo video (2 min): [GIS question answering and VC Map city viewer](https://youtu.be/YY4GTzric5A)**

> **About this public copy.** This is a public mirror of our team repository, which is hosted on the TUM/LRZ GitLab. It is published by Hongyu Jiang as a portfolio reference, with the commit history removed.
> Large model files are not included: the two IFC building models (`data/raw_ifc/`), the 3D Tiles and VC Map tile datasets (`frontend/public/3dtiles/`, `frontend/public/vcs/app/datasource-data/`) and the full CityGML and Revit sources in `scripts/CityGML2IFC/`. The BIM pipeline and the 3D viewers need these files to run; the PostGIS/GIS part runs from `data/raw_gis/db_init/init.sql` as it is.
> The branch [`feat/GIS`](../../tree/feat/GIS) holds the GIS feature branch as it was before it was merged.

### Hongyu Jiang's contribution

This is a five-person team project. The full team table is in [Team Contributions](#team-contributions). My own part, as recorded in the final report:

| Component | Share | Where to look |
| --- | --- | --- |
| GIS analyses (six in the final report), covering traffic noise, greenery (NDVI), solar radiation, public-transport access, service areas and walking routes; done in ArcGIS Pro and QGIS | 100% | `data/raw_gis/` |
| PostGIS database: schema, data loading, service in the Docker stack | 100% | `data/raw_gis/db_init/init.sql`, `etl/src/ingest_gis.py` |
| VC Map city-context viewer | 100% | `frontend/src/components/common/VCMapViewer.tsx`, `frontend/public/vcs/` |
| GIS and raster query tools of the assistant | main author | `backend/app/services/tools/spatial_db.py`, `backend/app/utils/raster_utils.py` |
| GIS SQL tool (schema description, transport prompts and examples) | shared | `backend/app/services/tools/gis_db.py` |
| ETL pipeline and RAG orchestrator | 50%, shared with Meng-Ju Hsieh | `etl/`, `backend/app/services/orchestrator.py` |

Backend architecture, repository setup and Docker deployment are by Meng-Ju Hsieh; frontend by Pei-Ling Song; BIM modelling by Omar Haddadin; point-cloud work by Mohamed Ali.

## Project Overview

This project explores a **multi-modal hybrid RAG (Retrieval-Augmented Generation) framework** for Digital Twin-based question answering in the built environment. The system integrates heterogeneous data sources:

- **IFC-based BIM models (Neo4j graph)** - Structured building elements, spaces, and relationships
- **Multi-version BIM comparison** - As-built vs proposed states with evolution tracking
- **Design documentation (Vector embeddings)** - Design intent, concepts, and project history
- **Geospatial data (PostGIS)** - Location-based queries and spatial analysis

The architecture employs **knowledge graph augmentation** combined with **vector similarity search**, enabling context-aware reasoning across spatial, semantic, and temporal dimensions.

### System Architecture

```mermaid
graph TB
    User["User Query"]
    Orchestrator["Orchestrator\nDecompose → Route → Synthesize"]

    subgraph Tools ["Query Tools"]
        Graph["graph_service\nVersion-aware Cypher"]
        Vector["vector_service\nDocument semantic search"]
        RoomVector["room_vector\nSpace info search"]
        GIS["postgis_service\nGeoJSON / SQL queries"]
        Raster["spatial_db\nRaster analysis"]
    end

    subgraph Data ["Databases"]
        Neo4j[("Neo4j\nGraph + Vector")]
        PostGIS[("PostGIS")]
    end

    User --> Orchestrator

    Orchestrator --> Graph
    Orchestrator --> Vector
    Orchestrator --> RoomVector
    Orchestrator --> GIS
    Orchestrator --> Raster

    Graph --> Neo4j
    Vector --> Neo4j
    RoomVector --> Neo4j
    GIS --> PostGIS
    Raster --> PostGIS
```

### Multi-Version BIM Architecture

The system supports dual-version BIM models with evolution tracking:

- **As-built**: Historical/existing building state
- **Proposed**: Future/design state after renovation

Each IFC model gets a `model_version` property, with `EVOLVED_TO`/`EVOLVED_FROM` relationships linking corresponding spaces across versions.

```mermaid
graph TD
    Project[":Project\nname: Hochvolthaus"]

    AsBuiltLevels[":Level\nmodel_version: as-built"]
    ProposedLevels[":Level\nmodel_version: proposed"]

    AsBuiltSpaces[":Space\nmodel_version: as-built"]
    ProposedSpaces[":Space\nmodel_version: proposed"]

    Project -->|"HAS_LEVEL\nversion: as-built"| AsBuiltLevels
    Project -->|"HAS_LEVEL\nversion: proposed"| ProposedLevels

    AsBuiltLevels -->|HAS_SPACE| AsBuiltSpaces
    ProposedLevels -->|HAS_SPACE| ProposedSpaces

    AsBuiltSpaces -.->|EVOLVED_TO| ProposedSpaces
    ProposedSpaces -.->|EVOLVED_FROM| AsBuiltSpaces
```

---

## Quick Start

### 1. Clone and Configure Environment

```sh
git clone <repository-url>
cd fl-ws2025-group2
cp env.template .env
```

Edit `.env` file with your credentials.

### 2. Start Services

```sh
docker-compose up -d
```

> **Note:** PostGIS data (noise, NDVI, transport, solar) is pre-processed via ArcGIS and auto-loaded from `data/raw_gis/db_init/init.sql` on first startup. No ETL step required.

### 3. Verify Neo4j

Visit [http://localhost:7474](http://localhost:7474) and login with your `.env` credentials.

### 4. Run ETL Pipeline

**Option 1: Run all pipelines**

```sh
docker-compose --profile etl run --rm etl
```

This runs the full pipeline: BIM ingestion (both versions) → version linking → room info extraction & embedding → project info embedding → document indexing → GIS ingestion.

**Option 2: Run specific pipeline only**

```sh
# BIM — ingests both versions + version linking + room/project info (IFC → Neo4j)
docker-compose --profile etl run --rm etl python src/main.py --only bim

# Room info — extract CSVs from IFC + embed & merge onto Space nodes
docker-compose --profile etl run --rm etl python src/main.py --only room-info

# Project info — embed intro markdown onto Project node
docker-compose --profile etl run --rm etl python src/main.py --only project-info

# Documents — chunked vector embeddings → Neo4j
docker-compose --profile etl run --rm etl python src/main.py --only docs

# GIS — GeoJSON → PostGIS
docker-compose --profile etl run --rm etl python src/main.py --only gis
```

**Offline utilities (not part of the orchestrated pipeline):**

```sh
cd etl

# Auto-generate mapping_table.csv from 3D spatial overlap between IFC models
uv run python generate_mapping.py

# Compose enrichment paragraphs for room info CSVs
uv run python compose_enrichment.py
```

### 5. Verify Data Ingestion

Count nodes by type and version:

```cypher
MATCH (n) WHERE n.model_version IS NOT NULL
RETURN labels(n)[0] AS type, n.model_version AS version, count(*) AS count
ORDER BY type, version
```

Check version linking status:

```cypher
MATCH (s:Space)
OPTIONAL MATCH (s)-[r:EVOLVED_TO|EVOLVED_FROM]->()
WITH s.model_version AS version,
     count(DISTINCT r) AS links,
     count(CASE WHEN s.evolution_status = 'DELETED' THEN 1 END) AS deleted,
     count(CASE WHEN s.evolution_status = 'CREATED' THEN 1 END) AS created
RETURN version, links, deleted, created
```

View evolution relationships:

```cypher
MATCH (old:Space {model_version: "as-built"})-[r:EVOLVED_TO]->(new:Space {model_version: "proposed"})
RETURN old.name AS from_space, new.name AS to_space, r.change_type AS type
LIMIT 20
```

Check document vectors:

```cypher
MATCH (p:ProjectIntro)
RETURN count(p) AS chunks, size(p.embedding) AS dimensions
LIMIT 1
```

Check room info enrichment on Space nodes:

```cypher
MATCH (s:Space) WHERE s.info IS NOT NULL
RETURN s.name, s.room_number, s.usage, substring(s.info, 0, 80) AS info_preview,
       s.enrichment_info IS NOT NULL AS has_enrichment,
       s.building_side, s.door_count, s.window_count,
       size(s.info_embedding) AS embedding_dims
LIMIT 5
```

Verify room info enrichment coverage (should be 100 %):

```cypher
MATCH (s:Space)
WITH s.model_version AS version,
     count(*) AS total,
     count(s.info) AS with_info,
     count(s.info_embedding) AS with_embedding,
     count(s.enrichment_info) AS with_enrichment
RETURN version, total, with_info, with_embedding, with_enrichment
ORDER BY version
```

Check project info on the shared Project node:

```cypher
MATCH (p:Project)
RETURN p.name,
       size(p.description_as_built) AS ab_chars,
       size(p.description_as_built_embedding) AS ab_emb_dims,
       size(p.description_proposed) AS pr_chars,
       size(p.description_proposed_embedding) AS pr_emb_dims
```

Verify `space_info_embeddings` vector index is ONLINE:

```cypher
SHOW INDEXES WHERE name = 'space_info_embeddings'
```

Visualize complete graph:

```cypher
MATCH (n)-[r]->(m) RETURN n, r, m LIMIT 500
```

### 6. Service Access URLs

| Service       | URL                                                   | Description                |
| ------------- | ----------------------------------------------------- | -------------------------- |
| Frontend      | [http://localhost:3000](http://localhost:3000)           | Next.js + Cesium 3D viewer |
| Backend API   | [http://localhost:8000](http://localhost:8000)           | FastAPI                    |
| Swagger Docs  | [http://localhost:8000/docs](http://localhost:8000/docs) | API documentation          |
| Neo4j Browser | [http://localhost:7474](http://localhost:7474)           | Graph database UI          |
| Neo4j Bolt    | `bolt://localhost:7687`                             | Database connection        |

---

## Local Development Setup

This section is for **developers** who need to modify the code and require IDE support, debugging, and faster iteration.

### Prerequisites

- Python 3.11+
- [uv](https://docs.astral.sh/uv/) (Python package manager)
- Node.js 18+ and npm (for frontend)
- Docker and Docker Compose (for running Neo4j and other services)

### 1. Start Database Services

```sh
docker-compose up -d neo4j
```

### 2. Setup Backend

```sh
cd backend
uv sync  # Install dependencies + create .venv for IDE support
uv run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 3. Setup ETL (Local Development)

```sh
cd etl
uv sync

# Run full pipeline (BIM + docs + GIS)
uv run python src/main.py

# Or run individual pipelines
uv run python src/main.py --only bim           # BIM + version linking + room/project info
uv run python src/main.py --only room-info     # Room info extraction + embedding only
uv run python src/main.py --only project-info  # Project intro markdown → Project node
uv run python src/main.py --only docs          # Document vectorization → Neo4j
uv run python src/main.py --only gis           # GeoJSON → PostGIS
```

Ensure `.env` contains `OPENROUTER_API_KEY` for embedding pipelines (room-info, project-info, docs).

### 4. Setup Frontend

```sh
cd frontend
npm install
npm run dev  # Available at [http://localhost:3000](http://localhost:3000)
```

### Development Tips

- Add Python dependencies: `uv add <package>`
- Backend/Frontend auto-reload on file changes
- Use `uv run` instead of activating virtualenv

---

## Backend RAG Features

The backend uses an orchestrator that decomposes complex questions into sub-questions, routes each to the appropriate tool, and synthesizes a final answer.

### Query Pipeline

1. **Decompose** — LLM splits a user question into atomic sub-questions
2. **Route** — Each sub-question is classified and sent to one of five tools:
   - `graph` — Version-aware Cypher generation against Neo4j (BIM data)
   - `vector` — Semantic search over document chunks (ProjectIntro nodes)
   - `room_vector` — Semantic search over Space node `info_embedding`
   - `gis` — SQL / GeoJSON queries against PostGIS (transport, solar, NDVI)
   - `raster` — Raster analysis (building surroundings, greenery)
3. **Synthesize** — Results merged, GUIDs extracted for 3D highlighting in Cesium

### Key Features

- **Multi-version Cypher** (`graph_service`): Automatically adds `model_version` filters based on query context
- **GUID Extraction**: Returns `bim_guid` from graph and GIS results for frontend 3D highlighting
- **Version Comparison**: Traverses `EVOLVED_TO`/`EVOLVED_FROM` relationships across model versions

### Example Queries

Below are 20 tested demo queries covering all system capabilities:

**IFC / BIM Graph Queries** (`graph`)

| # | Query                                                                             | Highlights              |
| - | --------------------------------------------------------------------------------- | ----------------------- |
| 1 | How do I get from room 104 to room 201?                                           | Path + doors            |
| 2 | How many doors are in the proposed design?                                        | All doors               |
| 3 | What rooms were added in the proposed version that did not exist in the as-built? | New rooms               |
| 4 | List all laboratories in the proposed version                                     | Lab spaces              |
| 5 | What rooms are on the second floor?                                               | Floor 2 spaces          |
| 6 | Which rooms can hold more than 10 people?                                         | High-capacity rooms     |
| 7 | Which rooms are directly connected to room F201?                                  | Adjacent spaces + doors |

**Room Semantic Search** (`room_vector`)

| #  | Query                                            | Highlights         |
| -- | ------------------------------------------------ | ------------------ |
| 8  | Which rooms face the south side of the building? | South-facing rooms |
| 9  | What is room 301 used for?                       | Room 301           |
| 10 | Find a room suitable for collaborative work      | Matching rooms     |

**Design & History** (`vector`)

| #  | Query                                             | Highlights |
| -- | ------------------------------------------------- | ---------- |
| 11 | What is the design concept of the Hochvolthaus?   | -          |
| 12 | What is the history of the Hochvolthaus building? | -          |

**GIS / Urban Context** (`gis`)

| #  | Query                                                   | Highlights    |
| -- | ------------------------------------------------------- | ------------- |
| 13 | What is the noise level around the building?            | Noise overlay |
| 14 | Which facade has the highest solar radiation?           | -             |
| 15 | How many surrounding buildings are nearby?              | -             |
| 16 | How far is the nearest subway station?                  | -             |

**Raster Analysis** (`raster`)

| #  | Query                                                   | Highlights       |
| -- | ------------------------------------------------------- | ---------------- |
| 17 | Analyze the greenery and vegetation around the building | Greenery overlay |

**Multi-Tool** (`multi`)

| #  | Query                                                                                | Highlights                    |
| -- | ------------------------------------------------------------------------------------ | ----------------------------- |
| 18 | What changed between the as-built and proposed versions and what is the noise level? | Changed rooms + noise overlay |
| 19 | What is the design history of the building and how many rooms does it have?          | -                             |

**End-to-End Navigation** (`gis` + `graph`)

| #  | Query                                                                                  | Highlights                                                 |
| -- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 20 | Show the walking route from the nearest subway station and the indoor path to room 202 | GIS walking route (GeoJSON line) + indoor spaces and doors |

Version-aware queries are automatically handled:

- "How many rooms in the new design?" -> `{model_version: "proposed"}`
- "How many doors exist now?" -> `{model_version: "as-built"}`
- "What is the design philosophy?" -> Vector search in design documents

---

## Configuration

All services require `.env` configuration (see `env.template` for full list):

```env
# Neo4j (BIM graph + vector store)
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=your_password

# PostGIS (GIS queries)
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_postgres_password
POSTGRES_DB=rag_db
DB_HOST=postgis_db

# LLM & Embeddings
OPENROUTER_API_KEY=your_key
OPENROUTER_MODEL=openai/gpt-4o-mini

# IFC file paths (ETL)
IFC_AS_BUILT_PATH=./data/raw_ifc/Hochvolthaus_As-Built.Gorup2.ifc
IFC_PROPOSED_PATH=./data/raw_ifc/HochvoltNexus_Proposed-Design.Gorup2.ifc

# Gemini API Key (for AI rendering on Vision page)
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

---

## Common Commands

```sh
# Stop services
docker-compose down

# View logs
docker-compose logs -f [backend|frontend|neo4j]

# Rebuild services
docker-compose build && docker-compose up -d

# Reset database and re-run full ETL
docker-compose down -v && docker-compose up -d && docker-compose --profile etl run --rm etl
```

---

## Project Structure

```
fl-ws2025-group2/
├── env.template
├── .gitignore
├── docker-compose.yml
├── README.md
│
├── backend/                          # [Backend Service] FastAPI Application (Port 8000)
│   ├── Dockerfile
│   ├── pyproject.toml
│   ├── uv.lock                       # Lockfile for reproducible builds
│   └── app/
│       ├── __init__.py
│       ├── main.py                   # [Entrypoint] App factory & CORS middleware
│       ├── core/
│       │   ├── config.py             # Centralized settings management (Pydantic)
│       │   └── retry.py              # Retry logic with exponential backoff
│       ├── api/v1/
│       │   └── endpoints/
│       │       └── chat.py           # API endpoints: /graph-query, /vector-query, /orchestrator-query
│       ├── schemas/
│       │   └── chat.py               # API Contract: Request/Response models
│       ├── services/
│       │   ├── orchestrator.py       # Query decomposition & tool routing
│       │   └── tools/
│       │       ├── graph_db.py       # Version-aware Cypher generation (BIM queries)
│       │       ├── vector_store.py   # Semantic search (design intent/docs)
│       │       ├── gis_db.py         # PostGIS queries (GIS data)
│       │       └── spatial_db.py     # Building surroundings analysis
│       └── utils/
│           └── raster_utils.py       # Raster data processing helpers
│
├── frontend/                         # [Frontend] Next.js + Cesium/Speckle/VCMap Viewers
│   ├── Dockerfile
│   ├── Dockerfile.dev                # Development Dockerfile
│   ├── package.json
│   ├── next.config.ts
│   ├── tsconfig.json
│   ├── public/
│   │   ├── cesium/                   # CesiumJS static assets
│   │   ├── 3dtiles/                  # 3D Tiles datasets
│   │   ├── vcs/                      # VCMap static assets
│   │   └── assets/
│   │       ├── image/                # Local images (WebP format)
│   │       └── video/
│   └── src/
│       ├── app/                      # Next.js App Router
│       │   ├── page.tsx              # Smart Query page (AI chat + Cesium)
│       │   ├── context/page.tsx      # Context page (GIS, VCMap)
│       │   └── vision/page.tsx       # Vision page (BIM, Speckle)
│       ├── components/
│       │   ├── common/               # Shared UI (Navbar, CesiumViewer, IFCViewer, VCMapViewer, etc.)
│       │   │   └── AppWrapper.tsx    # Root layout wrapper (loading screen, navbar)
│       │   └── sections/             # Page sections (SmartQuery/, Context.tsx, Vision.tsx)
│       │       └── vision/           # Vision page sub-components
│       │           ├── ElevationViewer.tsx
│       │           ├── FloorPlanViewer.tsx
│       │           ├── RenderViewer.tsx
│       │           └── SpacesGrid.tsx
│       ├── services/
│       │   └── gemini.ts             # Gemini AI image generation service
│       ├── lib/                      # Utilities (env.ts)
│       └── types/                    # TypeScript interfaces
│
├── etl/                              # [Data Engineering] Offline Data Pipeline Service
│   ├── Dockerfile
│   ├── pyproject.toml
│   ├── uv.lock
│   ├── compose_enrichment.py         # Compose natural-language room descriptions (offline)
│   ├── generate_mapping.py           # Auto-generate mapping_table.csv from 3D overlap (offline)
│   └── src/
│       ├── __init__.py
│       ├── main.py                   # Orchestrator: Runs all pipelines sequentially
│       ├── ingest_bim.py             # BIM Pipeline: Multi-version IFC → Neo4j
│       ├── ingest_docs.py            # RAG Pipeline: Documents → Neo4j Vector Index
│       ├── ingest_room_info.py       # Room Info Pipeline: CSV → Space node enrichment + embeddings
│       ├── ingest_project_info.py    # Project Info Pipeline: Intro markdown → Project node + embedding
│       ├── ingest_gis.py             # GIS Pipeline: GeoJSON → PostGIS
│       ├── extract_room_info.py      # Room Info Extraction: IFC → CSV with spatial context
│       ├── extract_spatial_context.py # Building-side / exterior classification from bounding boxes
│       ├── link_versions.py          # Version linking: EVOLVED_TO/FROM relationships
│       ├── ifc_spatial_utils.py      # Geometry utilities (bounding boxes, proximity)
│       ├── ifc_element_utils.py      # Pure IFC property helpers (psets, materials)
│       ├── ifc_connectivity.py       # Topology builder (ACCESS/CONNECTS_TO relationships)
│       └── create_entrance_proposed.py # One-shot entrance anchor creation
│
├── scripts/                          # [Utilities] Standalone scripts (not part of web app)
│   └── README.md                     # Place scripts here (e.g., point cloud processing)
│
├── data/
│   ├── raw_ifc/                      # Source BIM files (As-Built + Proposed IFC)
│   ├── raw_docs/                     # Source documents + generated room info CSVs
│   │   ├── as_built_intro.md         # As-built project description (→ Project node)
│   │   ├── proposed_design_intro.md  # Proposed design description (→ Project node)
│   │   ├── room_info_as-built.csv    # Per-space info with enrichment paragraphs
│   │   └── room_info_proposed.csv    # Per-space info with enrichment paragraphs
│   ├── raw_gis/                      # GIS source data (GeoJSON, TIFF)
│   │   └── db_init/init.sql          # PostGIS init script (auto-loaded on first startup)
│   ├── mappings/
│   │   └── mapping_table.csv         # Auto-generated version evolution mapping (UPDATE/SPLIT/MERGE/TRANSFORM/CREATE)
│   └── neo4j/plugins/                # Neo4j APOC plugin
│
└── nginx/                            # [Gateway] Reverse Proxy Configuration
    ├── Dockerfile
    └── nginx.conf                    # Rules: "/" -> Frontend, "/api" -> Backend
```

---

## Documentation

Detailed documentation for each module:

| Module             | README                                      | Description                                                         |
| ------------------ | ------------------------------------------- | ------------------------------------------------------------------- |
| **Frontend** | [`frontend/README.md`](./frontend/README.md) | Next.js app structure, viewer architecture, image assets guidelines |
| **ETL**      | [`etl/README.md`](./etl/README.md)           | IFC extraction pipeline, Neo4j schema, connectivity detection       |
| **Scripts**  | [`scripts/README.md`](./scripts/README.md)   | Standalone utilities (point cloud, CityGML, parametric facade)      |

---

## Team Contributions

| Member                  | Contributions                                                                                                              |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Meng-Ju Hsieh** | Backend development, ETL pipeline, RAG system implementation, Cesium viewer development & integration                     |
| **Pei-Ling Song** | Frontend development, UI/UX design, frontend-backend integration testing, Cesium viewer development                       |
| **Hongyu Jiang**  | GIS data processing & output, PostGIS setup (init.sql), Docker deployment, RAG system optimization, VCMap development      |
| **Omar Haddadin** | BIM modeling, CityGML2IFC converter, parametric facade design (Grasshopper/Rhino.Inside), graph schema design consultation |
| **Mohamed Ali**   | Point cloud processing & registration, Speckle viewer frontend development                                                |

> **Note:** Additional project contributions not integrated into the web application (e.g., point cloud registration, CityGML conversion, parametric facade design) are documented in the [`scripts/`](./scripts/) folder.
