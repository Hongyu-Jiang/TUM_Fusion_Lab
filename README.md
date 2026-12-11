# Fusion Lab WS2025 Group 2 Project Repository

This repository contains the work for **Fusion Lab** Winter Semester 2025/26, part of the MSc program in **Information Technologies for the Built Environment** at the **Technical University of Munich (TUM)**.

> **About this public copy.** Public mirror of the `feat/GIS` branch of our team repository (TUM/LRZ GitLab), published by Hongyu Jiang without commit history. This branch is where the GIS data, PostGIS database and GIS query tools were developed before being merged; see the `main` branch for the final project and the contribution table. Large IFC, 3D Tiles and CityGML/Revit files are not included.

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
    User[User Query]
    Orchestrator[Orchestrator Agent]

    subgraph Agents [Expert Agents]
        BIM[BIM Agent]
        Design[Design Agent]
        GIS[GIS Agent]
    end

    subgraph Tools [Query Tools]
        Graph[Graph Tool]
        Vector[Vector Search]
        Spatial[Spatial Tool]
    end

    subgraph Data [Databases]
        Neo4j[(Neo4j)]
        PostGIS[(PostGIS)]
    end

    User --> Orchestrator

    Orchestrator --> BIM
    Orchestrator --> Design
    Orchestrator --> GIS

    BIM --> Graph
    Design --> Vector
    GIS --> Spatial

    Graph --> Neo4j
    Vector --> Neo4j
    Spatial --> PostGIS
```

### Multi-Version BIM Architecture

The system supports dual-version BIM models with evolution tracking:

- **As-built**: Historical/existing building state
- **Proposed**: Future/design state after renovation

Each IFC model gets a `model_version` property, with `EVOLVED_TO`/`EVOLVED_FROM` relationships linking corresponding spaces across versions.

```mermaid
graph TD
    Project[":Project<br/>name: Hochvolthaus"]
  
    AsBuiltLevels[":Level<br/>model_version: as-built"]
    ProposedLevels[":Level<br/>model_version: proposed"]
  
    AsBuiltSpaces[":Space<br/>model_version: as-built"]
    ProposedSpaces[":Space<br/>model_version: proposed"]
  
    Project -->|"HAS_LEVEL<br/>{version: as-built}"| AsBuiltLevels
    Project -->|"HAS_LEVEL<br/>{version: proposed}"| ProposedLevels
  
    AsBuiltLevels -->|HAS_SPACE| AsBuiltSpaces
    ProposedLevels -->|HAS_SPACE| ProposedSpaces
  
    AsBuiltSpaces -.->|"EVOLVED_TO<br/>(link_versions.py)"| ProposedSpaces
    ProposedSpaces -.->|"EVOLVED_FROM<br/>(link_versions.py)"| AsBuiltSpaces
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

> **Note:** PostGIS data (noise, NDVI, transport, solar) is pre-processed via ArcGIS and auto-loaded from `data/postgis/init.sql` on first startup. No ETL step required.

### 3. Verify Neo4j

Visit [http://localhost:7474](http://localhost:7474) and login with your `.env` credentials.

### 4. Run ETL Pipeline

**Option 1: Run all pipelines (BIM [As-built + Proposed + Version Linking] + Documents)**

```sh
docker-compose --profile etl run --rm etl
```

This ingests both IFC versions sequentially, creates `EVOLVED_TO`/`EVOLVED_FROM` relationships, and indexes documents.

**Option 2: Run specific pipeline only**

```sh
# BIM only - ingests both versions with version linking (IFC → Neo4j)
docker-compose --profile etl run --rm etl python src/main.py --only bim

# Documents only (Vector embeddings → Neo4j)
docker-compose --profile etl run --rm etl python src/main.py --only docs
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

# Run full multi-version BIM pipeline
uv run python src/main.py --only bim
```

**For document vectorization:**

- Ensure `.env` contains `OPENAI_API_KEY` or `OPENROUTER_API_KEY`
- Place documents in `./data/raw_docs` (supports `.txt` and `.md` files)
- Run: `uv run python src/main.py --only docs`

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

The backend uses a multi-tool RAG architecture with version awareness:

### Key Features

- **Multi-version Cypher Generation**: Automatically adds `model_version` filters based on query context
- **Query Decomposition**: Complex questions split into atomic sub-questions
- **Smart Routing**: Vector search for design intent, Graph search for BIM data queries
- **GUID Extraction**: Returns `bim_guid` for frontend 3D highlighting in Cesium
- **Version Comparison**: Track changes between as-built and proposed states

### Example Queries

| Query Type    | Example                          | Data Source                |
| ------------- | -------------------------------- | -------------------------- |
| BIM Query     | "How many doors are there?"      | Graph DB (Neo4j)           |
| BIM Query     | "What changed between versions?" | Graph DB + Evolution links |
| Design Query  | "What is the design concept?"    | Vector DB (embeddings)     |
| Spatial Query | "Show buildings near the site"   | Spatial DB (PostGIS)       |

Version-aware queries are automatically handled:

- "How many rooms in the new design?" → `{model_version: "proposed"}`
- "How many doors exist now?" → `{model_version: "as-built"}`
- "What is the design philosophy?" → Vector search in design documents

---

## Configuration

All services require `.env` configuration:

```env
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=your_password
OPENROUTER_API_KEY=your_key
OPENROUTER_MODEL=openai/gpt-4o-mini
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
│       │   └── config.py             # Centralized settings management (Pydantic)
│       ├── api/v1/endpoints/
│       │   └── chat.py               # API endpoints: /graph-query, /vector-query, /orchestrator-query
│       ├── schemas/
│       │   └── chat.py               # API Contract: Request/Response models
│       └── services/
│           ├── orchestrator.py       # Query decomposition & tool routing
│           └── tools/
│               ├── graph_db.py       # Version-aware Cypher generation (BIM queries)
│               ├── vector_store.py   # Semantic search (design intent/docs)
│               └── gis_db.py         # PostGIS queries (GIS data)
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
│       │   └── sections/             # Page sections (SmartQuery/, Context.tsx, Vision.tsx)
│       ├── lib/                      # Utilities (env.ts)
│       └── types/                    # TypeScript interfaces
│
├── etl/                              # [Data Engineering] Offline Data Pipeline Service
│   ├── Dockerfile
│   ├── pyproject.toml
│   ├── uv.lock
│   └── src/
│       ├── __init__.py
│       ├── main.py                   # Orchestrator: Runs all pipelines sequentially
│       ├── ingest_bim.py             # BIM Pipeline: Multi-version IFC -> Neo4j
│       ├── ingest_docs.py            # RAG Pipeline: Documents -> Neo4j Vector Index
│       └── link_versions.py          # Version linking: EVOLVED_TO/FROM relationships
│
├── scripts/                          # [Utilities] Standalone scripts (not part of web app)
│   └── README.md                     # Place scripts here (e.g., point cloud processing)
│
├── data/
│   ├── raw_ifc/                      # Source BIM files: asbuilt.ifc, proposed.ifc
│   ├── raw_docs/                     # Source documents (.md, .txt) for Vector Store
│   ├── postgis/                      # PostGIS init scripts (pre-processed via ArcGIS)
│   │   └── init.sql                  # Auto-loaded on first container startup
│   ├── mappings/
│   │   └── mapping_table.csv         # Version evolution mapping (Merge/Split/Update/Delete)
│   └── neo4j/plugins/                # Neo4j APOC plugin
│
├── nginx/                            # [Gateway] Reverse Proxy Configuration
│   ├── Dockerfile
│   └── nginx.conf                    # Rules: "/" -> Frontend, "/api" -> Backend
│
└── docs/                             # [Documentation] Project documentation
    └── CODE_REVIEW_CHANGES.md        # Detailed changelog from final code review
```

---

## Documentation

Detailed documentation for each module:

| Module | README | Description |
|--------|--------|-------------|
| **Frontend** | [`frontend/README.md`](./frontend/README.md) | Next.js app structure, viewer architecture, image assets guidelines |
| **ETL** | [`etl/README.md`](./etl/README.md) | IFC extraction pipeline, Neo4j schema, connectivity detection |
| **Scripts** | [`scripts/README.md`](./scripts/README.md) | Standalone utilities (point cloud, CityGML, parametric facade) |

---

## Team Contributions

| Member                  | Contributions                                                                                                              |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Meng-Ju Hsieh** | Backend development, ETL pipeline, RAG system implementation, Cesium viewer development & integration                     |
| **Pei-Ling Song** | Frontend development, UI/UX design, frontend-backend integration testing, Cesium viewer development                       |
| **Hongyu Jiang**  | GIS data processing & output, PostGIS setup (init.sql), Docker deployment, RAG system optimization, VCMap development      |
| **Omar Haddadin** | BIM modeling, CityGML2IFC converter, parametric facade design (Grasshopper/Rhino.Inside), graph schema design consultation |
| **Mohamed Ali**   | Point cloud processing & registration, as-built point cloud viewer, Speckle viewer frontend development                    |

> **Note:** Additional project contributions not integrated into the web application (e.g., point cloud registration, CityGML conversion, parametric facade design) are documented in the [`scripts/`](./scripts/) folder.
