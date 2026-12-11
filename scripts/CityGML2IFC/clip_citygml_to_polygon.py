import re
import xml.etree.ElementTree as ET
from pyproj import Transformer, CRS

def ln(tag: str) -> str:
    return tag.split("}")[-1] 

# FUL polygon from the website
POLY_WKT = "SRID=4326;POLYGON((11.5672977 48.15187625,11.56581661 48.14953401,11.56903095 48.14879812,11.57039393 48.15102685,11.5672977 48.15187625))"
INP = "Source.gml"
OUT = "Source_clipped.gml"

def parse_wkt_lonlat(poly_wkt: str):
    if "POLYGON((" not in poly_wkt or "))" not in poly_wkt:
        raise ValueError("POLY_WKT must look like: SRID=4326;POLYGON((lon lat, lon lat, ...))")

    coords_txt = poly_wkt.split("POLYGON((")[1].split("))")[0]
    pts = []
    for pair in coords_txt.split(","):
        parts = pair.strip().split()
        if len(parts) != 2:
            raise ValueError(f"Bad coordinate pair: '{pair}'")
        lon, lat = parts
        pts.append((float(lon), float(lat)))

    if pts[0] != pts[-1]:
        pts.append(pts[0])

    if len(pts) < 4:
        raise ValueError("Polygon must have at least 3 vertices (plus closure).")

    return pts

def point_in_poly(x, y, poly):
    inside = False
    n = len(poly)
    for i in range(n - 1):
        x1, y1 = poly[i]
        x2, y2 = poly[i + 1]
        if (y1 > y) != (y2 > y):
            xinters = (x2 - x1) * (y - y1) / (y2 - y1 + 1e-30) + x1
            if x < xinters:
                inside = not inside
    return inside

def member_bbox(member):
    xs, ys = [], []
    for e in member.iter():
        if ln(e.tag) == "posList":
            nums = [float(v) for v in re.split(r"\s+", (e.text or "").strip()) if v]
            if len(nums) % 3 == 0 and len(nums) >= 3:
                for i in range(0, len(nums), 3):
                    xs.append(nums[i])
                    ys.append(nums[i + 1])
    if not xs:
        return None
    return min(xs), min(ys), max(xs), max(ys)

# --- main ---
tree = ET.parse(INP)
root = tree.getroot()

# Force CRS for Munich tiles (ETRS89 / UTM 32N)
target_crs = CRS.from_epsg(25832)
print("Using forced CityGML CRS: EPSG:25832")

tf = Transformer.from_crs(4326, target_crs, always_xy=True)

lonlat = parse_wkt_lonlat(POLY_WKT)
poly_xy = [tf.transform(lon, lat) for lon, lat in lonlat]

pxs = [p[0] for p in poly_xy]
pys = [p[1] for p in poly_xy]
pminx, pmaxx = min(pxs), max(pxs)
pminy, pmaxy = min(pys), max(pys)

kept = removed = 0

for child in list(root):
    if ln(child.tag) not in ("cityObjectMember", "featureMember"):
        continue

    # keep only members that contain a Building
    has_building = any(ln(e.tag) == "Building" for e in child.iter())
    if not has_building:
        root.remove(child); removed += 1; continue

    bb = member_bbox(child)
    if bb is None:
        root.remove(child); removed += 1; continue

    x0, y0, x1, y1 = bb

    # bbox reject vs polygon bbox
    if x1 < pminx or x0 > pmaxx or y1 < pminy or y0 > pmaxy:
        root.remove(child); removed += 1; continue

    # centroid-in-polygon
    cx = (x0 + x1) / 2.0
    cy = (y0 + y1) / 2.0
    if not point_in_poly(cx, cy, poly_xy):
        root.remove(child); removed += 1
    else:
        kept += 1

tree.write(OUT, encoding="utf-8", xml_declaration=True)
print("Kept buildings:", kept, "Removed members:", removed)
print("Wrote:", OUT)
