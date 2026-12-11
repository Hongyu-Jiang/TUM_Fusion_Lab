# Standalone Scripts & Utilities

This folder contains standalone scripts and utility programs developed during the project that are **not directly integrated** into the web application (e.g., point cloud processing, data conversion, analysis scripts).

## Purpose

These scripts are included to:
- Document the complete development workflow
- Provide reproducibility for data processing steps
- Serve as reference material

## Scripts

### 1. Point Cloud Registration (`automated_registration.py`)
**Author:** Mohamed Ali

Automated point cloud to IFC model registration using RANSAC and ICP algorithms.

**Features:**
- Loads E57 point cloud files and IFC building models
- Extracts exterior walls from IFC for alignment reference
- Implements a robust 3-stage registration pipeline:
  1. **Vertical Alignment** - Median height analysis for Z-axis correction
  2. **Horizontal Alignment** - 2D RANSAC for XY plane registration
  3. **Fine Registration** - ICP (Iterative Closest Point) for precision refinement
- Exports aligned point cloud in E57 format with preserved colors

**Dependencies:** `open3d`, `pye57`, `ifcopenshell`, `numpy`

---

### 2. CityGML to IFC Converter (`CityGML2IFC/`)
**Author:** Omar Haddadin

Converts CityGML urban models to IFC (Industry Foundation Classes) format.

**Features:**
- Parses CityGML 1.0 and 2.0 XML files
- Extracts building geometry (walls, roofs, floors, ground surfaces)
- Generates valid IFC2X3 files with proper entity relationships
- Handles coordinate transformation (EPSG:28992 to WGS84)
- Assigns materials to different building elements

**Dependencies:** `xml.etree`, `numpy`, `pyproj`

---

### 3. Parametric Brick Facade Generator (`Parametric Bricks Facade - Rhino.Inside.py`)
**Author:** Omar Haddadin

Rhino.Inside script for generating parametric brick facade patterns on surfaces.

**Features:**
- Creates brick arrays on any given surface
- Supports wave deformation patterns (horizontal and vertical)
- Adjustable brick dimensions, rotation angles, and offsets
- Configurable door/window openings (hole regions)
- Flat band zones for smooth transitions
- Outputs solid Brep geometry for each brick

**Environment:** Rhino.Inside / Grasshopper Python

---

## Notes

- These scripts are **not part of the Docker deployment**
- They may have separate dependency requirements
- Some may require external tools (e.g., CloudCompare, Rhino, QGIS)
