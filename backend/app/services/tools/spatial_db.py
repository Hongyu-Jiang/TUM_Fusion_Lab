import os
import logging
from sqlalchemy import create_engine, text
from shapely import wkt
from app.core.config import settings
from app.utils.raster_utils import calculate_green_ratio

logger = logging.getLogger(__name__)

engine = create_engine(settings.DATABASE_URL) if settings.DATABASE_URL else None

# Path to the GeoTIFF file (inside the docker container)
NDVI_FILE_PATH = "/data/raw_gis/NDVI_COP.tif"

def analyze_building_surroundings(identifier: str = None) -> str:
    """
    Analyzes the greenery (NDVI) around a specific building.
    Input: 'identifier' can be a Building Name (e.g. 'Hochvolt') OR GML ID.
    If identifier is None, defaults to Hochvolt.
    """

    if not identifier:
        identifier = "Hochvolt"

    logger.info(f"Analyzing NDVI for building: {identifier}")

    is_id = "DEBY" in identifier or "LOD2" in identifier
    # 1. check if the GeoTIFF file exists
    if not os.path.exists(NDVI_FILE_PATH):
        return f"System error: NDVI file not found at {NDVI_FILE_PATH}."
    
    try:
        with engine.connect() as connection:
            # 2. retrieve building geometry from the database
            if is_id:
                sql = text("""
                    SELECT
                        COALESCE(reg.building_name, 'Unknown Building (' || b.gml_id || ')') as building_name,
                        ST_AsText(b.shape) as wkt_geom
                    FROM postgres.buildings b
                    LEFT JOIN public.building_registry reg ON b.gml_id = reg.gml_id
                    WHERE b.gml_id = :id
                """)
            else:
                sql = text("""
                    SELECT
                        reg.building_name,
                        ST_AsText(b.shape) as wkt_geom
                    FROM public.building_registry reg
                    JOIN postgres.buildings b ON reg.gml_id = b.gml_id
                    WHERE reg.building_name ILIKE :id
                """)
            
            result = connection.execute(sql, {"id": identifier}).fetchone()

            if not result:
                return f"No building found with identifier '{identifier}'."
            
            # 3. convert WKT to shapely geometry
            building_geom = wkt.loads(result.wkt_geom)

            # 4. calculate green ratio using the utility function
            stats = calculate_green_ratio(building_geom, NDVI_FILE_PATH, buffer_meters=8)

            if "error" in stats:
                return f"Error during analysis: {stats['error']}"
            
            # 5. format the result for LLM
            return(
                f"Greenery analysis for building '{result.building_name}':\n"
                f"- Buffer Zone: {stats['buffer_meters']} meters\n"
                f"- Mean NDVI: {stats['mean_ndvi']:.4f}\n"
                f"- Green Coverage Ratio: {stats['green_ratio']:.1f}%\n"
                f"(Note: A Green Ratio > 30% indicates good vegetation coverage.)"
            )
        
    except Exception as e:
        logger.error(f"An error occurred during building analysis: {e}")
        return f"Error executing analysis: {str(e)}"