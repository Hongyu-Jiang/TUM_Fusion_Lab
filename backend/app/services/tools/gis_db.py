"""GIS DB Service - PostGIS SQL generation and execution for urban analysis."""

import os
import logging
from typing import Dict, Any, Optional, List
from langchain_openai import ChatOpenAI
from sqlalchemy import create_engine, text
from sqlalchemy.pool import QueuePool
from app.core.config import settings
from app.core.retry import RetryMixin

logger = logging.getLogger(__name__)

# ==============================================================================
# Generic PostGIS SQL generation and execution via LLM text-to-SQL
# ==============================================================================

GIS_PROMPT = """You are a PostGIS SQL expert for urban environmental analysis around the Hochvolthaus building.

DATABASE SCHEMA (Schema: postgres and public SRID: 25832 ETRS89/UTM zone 32N):

1. BUILDINGS (postgres.buildings) - CityGML LOD2 buildings
   - objectid: INTEGER PRIMARY KEY
   - gml_id: VARCHAR(2048) - e.g., "DEBY_LOD2_4906965"
   - height_m: NUMERIC - building height in meters
   - storeys: VARCHAR(20) - number of storeys (may be NULL)
   - z_max, z_min: NUMERIC - elevation bounds
   - shape: GEOMETRY (SRID 25832)
   Note: Hochvolthaus gml_id is "DEBY_LOD2_4906982"

2. NOISE ZONES (postgres.noise_zones) - Noise level polygons
   - objectid: INTEGER PRIMARY KEY
   - id: INTEGER
   - gridcode: INTEGER (1=Quiet, 2=Moderate)
   - noise_level: VARCHAR(255) - "Quiet (<50dB)" or "Moderate (50-60dB)"
   - shape: GEOMETRY (SRID 25832)

3. SOLAR POINTS (postgres.solar_points) - Solar radiation analysis points
   - objectid: INTEGER PRIMARY KEY
   - slope: NUMERIC - surface slope (degrees)
   - aspect: NUMERIC - surface aspect/orientation (degrees, 0=N, 90=E, 180=S, 270=W)
   - solar_annual_kwh: NUMERIC - annual solar radiation (kWh/m²)
   - shape: GEOMETRY (SRID 25832)

4. WALL SOLAR STATS (postgres.wall_solar_stats) - Solar statistics per facade
   - ifc_global_id: VARCHAR(200) - links to BIM elements
   - ifc_name: VARCHAR(200) - wall name, e.g., "Basic Wall:HV_W_O_S_B_36.5:365355"
   - orientation_label: TEXT - "North East Facade", "South East Facade", "South West Facade", "North West Facade"
   - avg_solar_kwh: NUMERIC - average annual solar radiation (kWh/m²)

5. BIM FACADES (postgres.bim_facades) - Building facade geometries from IFC
   - ifc_global_id: VARCHAR(200) - IFC identifier
   - ifc_element_type: VARCHAR(200) - e.g., "Wall"
   - ifc_name: VARCHAR(200) - element name
   - geom: GEOMETRY(GeometryZ, 25832)

6. BUILDING REGISTRY (public.building_registry) - Link between BIM/GIS/System
    - id: INTEGER PRIMARY KEY
    - gml_id: VARCHAR(255) - Unique GIS ID (Links to postgres.buildings)
    - ifc_global_id: VARCHAR(255) - BIM ID
    - building_name: VARCHAR(255) - Common name (e.g., "Hochvolt")
    - has_bim: BOOLEAN

7. TRANSPORT NODE (public.transport_node) - Public transport stations
    - objectid: INTEGER PRIMARY KEY
    - osm_id: TEXT
    - name: TEXT - station name
    - station_type: TEXT - e.g., "subway", "tram", "bus"
    - wheelchair: TEXT - "accessible", "not accessible", "limited"
    - direction: TEXT - directions of the transport, (maybe NULL)
    - geometry: GEOMETRY (SRID 25832)

8. SERVICE AREA (public.service_area) - represents transport accessibility zones (walking distance buffers)
    - objectid: INTEGER PRIMARY KEY
    - "Name": TEXT - area meters range (e.g., "0 - 100", "100 - 300", "300 - 500")
    - "FromBreak": INTEGER - "300", "100", "0"
    - "ToBreak": INTEGER - "500", "300", "100"
    - "Shape_Area": DOUBLE PRECISION - area in square meters
    - geometry: GEOMETRY (SRID 25832)

9. PEDESTRIAN NETWORK (public.pedestrian_network) - Walkable paths and streets
    - objectid: INTEGER PRIMARY KEY
    - osm_id: TEXT
    - name: TEXT - street/path name
    - highway: TEXT - type of way (e.g., "footway", "residential", "service", "path")
    - other_tags: TEXT - additional OSM tags in key-value format (e.g., "lit"=>"yes", "surface"=>"asphalt", "maxspeed"=>"30")
    - geometry: GEOMETRY (SRID 25832)

    Analysis Tips for Pedestrian Network:
    - For safe/night routes: Look for 'lit' in other_tags ILIKE '%"lit"=>"yes"%'
    - For wheelchair/accessibility: Look for smooth surfaces like 'asphalt', 'paving_stone' or 'fine_gravel'
    - Avoid rough surfaces: Exclude 'cobblestone', 'grass', 'sand'.
    - Key Logic: Use ILIKE for partial matching (e.g., other_tags ILIKE '%"surface"=>"asphalt"%')
    - Combine multiple conditions with AND/OR for best route selection
    - For speed limits: Check 'maxspeed' tag in other_tags and highway type

10. ROUTE_WALK (public.route_walk) - - Pre-calculated paths from stations to Hochvolt
    - objectid: INTEGER PRIMARY KEY
    - "Name": TEXT - station name
    - "Transport_Type": TEXT - e.g., "subway", "tram", "bus"
    - "Total_Length": DOUBLE PRECISION - path length in meters
    - "Walk_Time_min": DOUBLE PRECISION - walking time in minutes
    - geometry: GEOMETRY (SRID 25832)

    Analysis Tips for Route_Walk:
    - If user asks "How to go from [Station]?", search the 'Name' column: WHERE Name ILIKE '%[Station]%
    - Always select ST_AsGeoJSON(geometry) as "geojson" so the frontend can draw the line.
    - Example: "Route from Theresienstraße?" -> SELECT "Name", "Walk_Time_min", ST_AsGeoJSON(geometry) as geojson FROM public.route_walk WHERE "Name" ILIKE '%Theresienstraße%'
    - Return walking time and distance for user convenience.

{context_block}

CRITICAL RULES:
1. SCHEMA PREFIX: Always use "postgres." for environmental data (buildings, noise_zones, solar_points, wall_solar_stats, bim_facades) and "public." for infrastructure data (building_registry, transport_node, service_area, pedestrian_network, route_walk)
2. GEOMETRY: All geometries are in SRID 25832 - no need for transformations
3. SPATIAL JOIN: Use ST_DWithin(a.shape, b.geometry, distance) for proximity. Note: some tables use 'shape', others 'geometry'
4. GEOJSON OUTPUT: For tables 'public.route_walk' and 'public.pedestrian_network', always include ST_AsGeoJSON(geometry) as "geojson" for frontend mapping
5. IDENTIFIERS: Return 'gml_id' for buildings, 'ifc_global_id' for BIM elements, and 'name'for stations and streets
6. RETURN FORMAT: Return ONLY the SQL query. No markdown, no explanations, no additional text.
7. JOINS: When querying postgres.buildings, try to JOIN public.building_registry to get the 'building_name' for better readability.
8. When returning geometry, ALWAYS transform it to WGS84 (EPSG:4326) before converting to GeoJSON.
  CORRECT: ST_AsGeoJSON(ST_Transform(geometry, 4326)) as geojson
  WRONG: ST_AsGeoJSON(geometry) as geojson

QUERY EXAMPLES:
Transport:
Q: "How far is the nearest subway from Hochvolthaus?"
A: SELECT t.name, t.station_type, ROUND(ST_Distance(b.shape, t.geometry)::numeric, 2) as distance_meters FROM public.transport_node t, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND t.station_type = 'subway' ORDER BY b.shape <-> t.geometry LIMIT 1;

Q: "Show all wheelchair accessible bus stops within 500 meters of Hochvolthaus"
A: SELECT t.name, t.station_type, ST_AsGeoJSON(ST_Transform(t.geometry, 4326)) as geojson FROM public.transport_node t, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND t.station_type = 'bus' AND t.wheelchair = 'accessible' AND ST_DWithin(t.geometry, b.shape, 500);

Q: "How many tram stations are within 300 meters?"
A: SELECT COUNT(*) as tram_count FROM public.transport_node t, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND t.station_type = 'tram' AND ST_DWithin(t.geometry, b.shape, 300);

Navigation:
Q: "How to go to Hochvolt from Theresienstraße station?"
A: SELECT "Name", "Walk_Time_min", ST_AsGeoJSON(ST_Transform(geometry, 4326)) as geojson FROM public.route_walk WHERE "Name" ILIKE '%Theresienstraße%';

Q: "Show me the path from the nearest bus stop to Hochvolt"
A: SELECT "Name", "Walk_Time_min", ST_AsGeoJSON(ST_Transform(geometry, 4326)) as geojson FROM public.route_walk WHERE "Name" ILIKE '%' || (SELECT t.name FROM public.transport_node t, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND t.station_type = 'bus' ORDER BY b.shape <-> t.geometry LIMIT 1) || '%';

Q: "Show me the path from Pinakotheken."
A: SELECT "Name", "Walk_Time_min", ST_AsGeoJSON(ST_Transform(geometry, 4326)) as geojson FROM public.route_walk WHERE "Name" ILIKE '%Pinakotheken%';

Service Area:
Q: "What is the convenience area around Hochvolt?"
A: SELECT s."Name", s."FromBreak", s."ToBreak", s."Shape_Area", 'transport' as analysis_type, ST_AsGeoJSON(s.geometry) as geojson FROM public.service_area s, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND ST_Intersects(b.shape::geometry, s.geometry) ORDER BY s."FromBreak";

Q: "Which service area is the building in?"
A: SELECT s."Name", s."FromBreak", s."ToBreak", 'transport' as analysis_type FROM public.service_area s, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND ST_Intersects(b.shape::geometry, s.geometry) ORDER BY s."FromBreak" ASC LIMIT 1;

Q: "Is the building well connected to public transport?"
A: SELECT s."Name" as coverage_zone, 'transport' as analysis_type, CASE WHEN s."ToBreak" <= 300 THEN 'Excellent' ELSE 'Moderate' END as rating FROM public.service_area s, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND ST_Intersects(b.shape::geometry, s.geometry) ORDER BY s."FromBreak" ASC LIMIT 1;

Pedestrian Network:
Q: "Find safe walking paths with lights nearby"
A: SELECT p.name, p.highway, ST_AsGeoJSON(ST_Transform(p.geometry, 4326)) as geojson FROM public.pedestrian_network p, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND p.other_tags ILIKE '%"lit"=>"yes"%' AND ST_DWithin(p.geometry, b.shape, 200);

Q: "Show wheelchair accessible paths within 300 meters"
A: SELECT p.name, p.highway, ST_AsGeoJSON(ST_Transform(p.geometry, 4326)) as geojson FROM public.pedestrian_network p, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND (p.other_tags ILIKE '%"surface"=>"asphalt"%' OR p.other_tags ILIKE '%"surface"=>"paving_stone"%' OR p.other_tags ILIKE '%"surface"=>"fine_gravel"%') AND ST_DWithin(p.geometry, b.shape, 300);

Noise Analysis:
Q: "What is the noise level around the building?"
A: SELECT n.objectid, n.noise_level, n.gridcode, 'noise' AS analysis_type FROM postgres.noise_zones n, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND ST_DWithin(n.shape, b.shape, 200) ORDER BY n.gridcode;

Q: "Is the area quiet or noisy?"
A: SELECT noise_level, 'noise' AS analysis_type, COUNT(*) as zone_count FROM postgres.noise_zones n, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND ST_DWithin(n.shape, b.shape, 500) GROUP BY noise_level;

Solar Analysis:
Q: "Which facade of Hochvolt has the highest solar potential?"
A: SELECT orientation_label, MAX(avg_solar_kwh) as max_kwh 
   FROM postgres.wall_solar_stats 
   GROUP BY orientation_label 
   ORDER BY max_kwh DESC 
   LIMIT 1;

Q: "Show the solar potential for all facades."
A: SELECT orientation_label, ROUND(AVG(avg_solar_kwh)::numeric, 2) as avg_kwh 
   FROM postgres.wall_solar_stats 
   GROUP BY orientation_label 
   ORDER BY avg_kwh DESC;

Q: "What is the solar radiation for the South West facade?"
A: SELECT orientation_label, AVG(avg_solar_kwh) as val 
   FROM postgres.wall_solar_stats 
   WHERE orientation_label ILIKE '%South West%' 
   GROUP BY orientation_label;

Q: "Show solar radiation points near the building"
A: SELECT s.objectid, s.slope, s.aspect, s.solar_annual_kwh, 'solar_point' AS analysis_type FROM postgres.solar_points s, postgres.buildings b WHERE b.gml_id = 'DEBY_LOD2_4906982' AND ST_DWithin(s.shape, b.shape, 100);

Building Analysis:
Q: "How many buildings are nearby?"
A: SELECT COUNT(*) as building_count, ROUND(AVG(height_m)::numeric, 1) as avg_height, MAX(storeys) as max_storeys FROM postgres.buildings b, postgres.buildings ref WHERE ref.gml_id = 'DEBY_LOD2_4906982' AND b.gml_id != 'DEBY_LOD2_4906982' AND ST_DWithin(b.shape, ref.shape, 300);

Q: "What are the building dimensions?"
A: SELECT gml_id, height_m, storeys, (z_max - z_min) as height_diff FROM postgres.buildings WHERE gml_id = 'DEBY_LOD2_4906982';

Q: "List all buildings with their heights"
A: SELECT gml_id, height_m, storeys, 'building' AS analysis_type FROM postgres.buildings WHERE height_m IS NOT NULL ORDER BY height_m DESC LIMIT 20;

Q: "Get building info for gml_id DEBY_LOD2_4906965"
A: SELECT gml_id, height_m, storeys, z_max, z_min FROM postgres.buildings WHERE gml_id = 'DEBY_LOD2_4906965';

Q: "Summary of all environmental data"
A: SELECT 'noise_zones' AS data_type, COUNT(*) AS count FROM postgres.noise_zones UNION ALL SELECT 'buildings', COUNT(*) FROM postgres.buildings UNION ALL SELECT 'solar_points', COUNT(*) FROM postgres.solar_points UNION ALL SELECT 'wall_solar_stats', COUNT(*) FROM postgres.wall_solar_stats UNION ALL SELECT 'bim_facades', COUNT(*) FROM postgres.bim_facades;

Question: {query}
SQL:"""


class GISDBService(RetryMixin):
    """PostGIS GIS query service with lazy initialization."""

    SERVICE_NAME = "GISDBService"

    def __init__(self):
        self.engine = None
        self.llm: Optional[ChatOpenAI] = None
        self._initialized = False

    def _initialize(self) -> None:
        """Initialize PostGIS and LLM connections."""
        database_url = settings.DATABASE_URL or os.getenv("DATABASE_URL")
        if not database_url:
            raise ValueError("DATABASE_URL environment variable not set")

        self.engine = create_engine(
            database_url,
            poolclass=QueuePool,
            pool_size=5,
            max_overflow=10,
            pool_pre_ping=True
        )

        # Verify connection
        with self.engine.connect() as conn:
            conn.execute(text("SELECT 1"))

        api_key = settings.OPENROUTER_API_KEY or os.getenv("OPENROUTER_API_KEY")
        self.llm = ChatOpenAI(
            model=settings.OPENROUTER_MODEL,
            temperature=0.1,
            base_url="https://openrouter.ai/api/v1",
            api_key=api_key,
            cache=False
        )
        logger.info("GISDBService initialized")

    def _extract_guids(self, results: List[Dict]) -> List[str]:
        """Extract identifiers from query results for 3D highlighting.

        PRIORITY ORDER (for CesiumJS 3D Tiles matching):
        1. gml_id - CityGML building IDs (e.g., "DEBY_LOD2_4906965")
        2. ifc_global_id - IFC element IDs
        3. objectid - Fallback for spatial data (less useful for highlighting)

        Returns only the highest-priority ID found per row to avoid duplicate highlighting.
        """
        guids = []
        # Priority order: gml_id and ifc_global_id match 3D Tile properties, objectid does not
        priority_keys = ['gml_id', 'ifc_global_id']
        fallback_keys = ['guid', 'id']  # objectid excluded - doesn't match 3D Tiles

        for row in results:
            found = False
            # First pass: look for high-priority IDs that match 3D Tiles
            for key in priority_keys:
                if key in row and row[key] is not None:
                    val = row[key]
                    if isinstance(val, (list, tuple)):
                        guids.extend(str(v) for v in val if v is not None)
                    else:
                        guids.append(str(val))
                    found = True
                    break  # Stop at first priority match per row

            # Second pass: fallback keys only if no priority key found
            if not found:
                for key in fallback_keys:
                    if key in row and row[key] is not None:
                        val = row[key]
                        if isinstance(val, (list, tuple)):
                            guids.extend(str(v) for v in val if v is not None)
                        else:
                            guids.append(str(val))
                        break

        return list(set(guids))

    def _extract_analysis_types(self, results: List[Dict]) -> List[str]:
        """Extract unique analysis types for frontend layer toggle."""
        types = set()
        for row in results:
            if 'analysis_type' in row and row['analysis_type']:
                types.add(row['analysis_type'])
        return list(types)

    def _validate_sql_syntax(self, sql: str) -> bool:
        """Basic SQL syntax validation - check balanced parentheses and brackets.

        Returns:
            True if syntax appears valid, False otherwise
        """
        # Check balanced parentheses
        paren_count = 0
        for char in sql:
            if char == '(':
                paren_count += 1
            elif char == ')':
                paren_count -= 1
            if paren_count < 0:  # More closing than opening
                return False
        if paren_count != 0:
            return False

        # Check balanced single quotes (for string literals)
        quote_count = sql.count("'")
        if quote_count % 2 != 0:
            return False

        return True

    def _sanitize_sql(self, sql: str) -> str:
        """Validate and sanitize LLM-generated SQL query.

        Raises:
            ValueError: If query contains forbidden operations or patterns
        """
        sql = sql.strip().rstrip(';')
        sql_upper = sql.upper()

        # Block destructive operations
        forbidden = ['DROP', 'DELETE', 'UPDATE', 'INSERT', 'ALTER', 'TRUNCATE', 'CREATE',
                     'GRANT', 'REVOKE', 'EXECUTE', 'COPY', 'VACUUM', 'ANALYZE']
        for keyword in forbidden:
            # Check for keyword as standalone word to avoid false positives
            if f' {keyword} ' in f' {sql_upper} ' or sql_upper.startswith(keyword):
                raise ValueError(f"Forbidden SQL operation: {keyword}")

        # Ensure query starts with SELECT (read-only)
        if not sql_upper.startswith('SELECT'):
            raise ValueError("Query must start with SELECT")

        # Block command execution patterns
        dangerous_patterns = ['pg_', 'information_schema', '--', '/*', '*/', 'xp_', 'sp_']
        for pattern in dangerous_patterns:
            if pattern.lower() in sql.lower():
                raise ValueError(f"Potentially dangerous pattern detected: {pattern}")

        # Validate basic SQL syntax (parentheses balance)
        if not self._validate_sql_syntax(sql):
            raise ValueError("SQL syntax error: unbalanced parentheses or quotes")

        return sql + ";"

    def query(self, question: str, selected_id: Optional[str] = None) -> Dict[str, Any]:
        """
        Main entry point for GIS question answering.
        :param selected_id: e.g., gml_id selected by user in 3D viewer for context
        Pipeline: Generate SQL -> Execute -> Generate Answer -> Extract GUIDs
        """
        self._ensure_initialized()
        logger.info(f"GIS query: {question}, Context ID: {selected_id}")

        # 1. Prepare context block if selected_id is provided
        if selected_id:
            # === Scenario A: User clicked on a building (gml_id) ===
            # tell LLM to use this building as spatial reference
            context_block = f"""
        CONTEXT REFERENCE:
        - The user has SELECTED a specific object with identifier '{selected_id}'.
        - Focus your query on this identifier (check gml_id, ifc_global_id, or name).
        - IGNORE default reference to Hochvolthaus unless explicitly asked.
        """
        else:
            # === Scenario B: No context provided ===
            context_block = """
        HOCHVOLTHAUS REFERENCE:
        - The main building of interest is Hochvolthaus with gml_id = "DEBY_LOD2_4906982"
        - Use this building as the reference point for spatial queries
        - NOTE: Assume ALL data in table 'postgres.wall_solar_stats' belongs to Hochvolthaus.
        """

        # Step 1: Generate SQL from natural language
        full_prompt = GIS_PROMPT.format(
            context_block=context_block,
            query=question
        )
        sql = self.llm.invoke(full_prompt).content.strip()
        sql = sql.replace('```sql', '').replace('```', '').strip()
        sql = self._sanitize_sql(sql)
        logger.info(f"SQL: {sql}")

        # Step 2: Execute SQL against PostGIS
        results = []
        try:
            with self.engine.connect() as conn:
                result = conn.execute(text(sql))
                results = [dict(row._mapping) for row in result.fetchall()]
            logger.info(f"Results: {len(results)}")
        except Exception as e:
            logger.error(f"SQL failed: {e}\nQuery: {sql}")
            results = []

        # Step 3: Generate natural language answer
        if results:
            answer = self.llm.invoke(
                f"""Based on the GIS query results below, answer the user's question in natural language.

RULES:
1. Summarize and INTERPRET — do NOT list raw object IDs, database row numbers, or internal identifiers
2. For distances: state the distance and station/place name clearly
3. For routes: mention the destination, walking time, and general direction — NEVER list coordinate pairs
4. For noise: summarize overall character (e.g., "The area is predominantly quiet with some moderate traffic noise along the main road")
5. For solar: report meaningful values (kWh/m²) with facade orientation
6. For counts: state the number with context
7. Be concise — 1-3 sentences for simple facts, more for summaries

QUERY RESULTS: {results}

QUESTION: {question}

ANSWER:"""
            ).content.strip()
        else:
            answer = "No GIS data found for this query."

        # Step 4: Extract GUIDs and analysis types for frontend
        guids = self._extract_guids(results)
        analysis_types = self._extract_analysis_types(results)

        return {
            "query": sql,
            "result": results,
            "answer": answer,
            "guids": guids,
            "analysis_types": analysis_types
        }


postgis_service = GISDBService()
