import os
import sys
import logging
import geopandas as gpd
from sqlalchemy import create_engine
from geoalchemy2 import Geometry

logger = logging.getLogger(__name__)

data_dir_env = os.getenv("DATA_DIR")

if data_dir_env:
    raw_gis_path = os.path.join(data_dir_env, "raw_gis")
else:
    current_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.abspath(os.path.join(current_dir, "../../"))
    raw_gis_path = os.path.join(project_root, "data", "raw_gis")

env_db_url = os.getenv("DATABASE_URL")

if env_db_url:
    DATABASE_URL = env_db_url
    logger.info("Using DATABASE_URL from environment")
else:
    DB_USER = os.getenv("POSTGRES_USER", "postgres")
    DB_PASS = os.getenv("POSTGRES_PASSWORD", "postgres")
    DB_HOST = os.getenv("DB_HOST", "localhost")
    DB_NAME = os.getenv("POSTGRES_DB", "gis_db") 
    
    DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASS}@{DB_HOST}:5432/{DB_NAME}"
    logger.info(f"Constructed connection string for DB: {DB_NAME} on {DB_HOST}")

try:    
    engine= create_engine(DATABASE_URL)
except Exception as e:
    logger.error(f"Failed to create database engine: {e}")
    sys.exit(1)

def import_layer(file_name, table_name, geom_type):
    file_path = os.path.join(raw_gis_path, file_name)
    
    if not os.path.exists(file_path):
        logger.error(f"File {file_path} does not exist.")
        return
    
    logger.info(f"Reading {file_path} ...")
    gdf = gpd.read_file(file_path)

    if gdf.crs is None:
        gdf.set_crs("EPSG:25832", inplace=True)
    else:
        gdf = gdf.to_crs("EPSG:25832")

    logger.info(f"Importing {table_name} into database ...")
    gdf.to_postgis(
        name=table_name,
        con=engine,
        if_exists="replace",
        index=False,
        dtype={"geometry": Geometry(geom_type, srid=25832)}
    )
    logger.info(f"Imported {table_name} successfully.")

def main():
    tasks = [
        ("route_walk.geojson", "route_walk", "LINESTRING"),
        ("transport_node.geojson", "transport_node", "POINT"),
        ("pedestrian_network.geojson", "pedestrian_network", "LINESTRING"),
        ("service_area.geojson", "service_area", "MULTIPOLYGON"),
    ]

    logger.info("Starting GIS data import...")
    for file, table, geom in tasks:
        import_layer(file, table, geom)
    logger.info("GIS data import completed.")

if __name__ == "__main__":
    main()