import logging

import rasterio
from rasterio.mask import mask
import numpy as np
from shapely.geometry import mapping

logger = logging.getLogger(__name__)

def calculate_green_ratio(geometry, tiff_path, buffer_meters=8):
    """
    Calculate the green ratio within a buffered geometry from a GeoTIFF file.
    Assuming the CRS of the geometry and the GeoTIFF are the same (EPSG:25832) in meters.
    """
    try:
        # Buffer the geometry
        buffered_geom = geometry.buffer(buffer_meters)

        # Open the GeoTIFF file
        with rasterio.open(tiff_path) as src:
            # rasterio expects geometries in GeoJSON format
            # mapping function converts shapely geometry to GeoJSON-like dict
            geoms = [mapping(buffered_geom)]

            try:
                # crop=True to crop the raster to the geometry bounds
                out_image, out_transform = mask(src, geoms, crop=True)
            except ValueError:
                # This error occurs if the geometry does not intersect the raster
                return {"error": "Building is outside the raster area."}
            
            # out_image shape is (bands, height, width)
            data = out_image[0]

            # data cleaning
            # filter out no data values (assuming no data is represented by 0)
            if src.nodata is not None:
                data = data[data != src.nodata]
            
            data = data[~np.isnan(data)]  # remove NaN values

            if data.size == 0:
                return {"error": "No valid data in the buffered area."}
            
            # core part: calculate green ratio
            green_pixels = data[data>0.2]
            green_ratio = (green_pixels.size / data.size) * 100

            return{
                'mean_ndvi': float(np.mean(data)),
                'green_ratio': float(green_ratio),
                'buffer_meters': buffer_meters
            }
    
    except Exception as e:
        logger.error(f"An error occurred: {e}")
        return {"error": "An unexpected error occurred during processing."}