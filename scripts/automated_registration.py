import os
import sys

# --- 0. ENVIRONMENT CHECK ---
VENV_PYTHON = "/Users/mohamedk.mahdy/Desktop/Point Cloud/env/bin/python3"
if os.path.exists(VENV_PYTHON) and sys.executable != VENV_PYTHON:
    print(f"🔄 Re-launching in dedicated environment...")
    os.execv(VENV_PYTHON, [VENV_PYTHON] + sys.argv)

import copy
import numpy as np
import open3d as o3d
import pye57
import ifcopenshell
import ifcopenshell.geom
import ifcopenshell.util.element



# --- 1. CONFIGURATION ---
SOURCE_E57_PATH = r"/Users/mohamedk.mahdy/Desktop/Point Cloud/manual_clean.e57"
TARGET_IFC_PATH = r"/Users/mohamedk.mahdy/Desktop/Point Cloud/Hochvolthaus-As-Built.ifc"

# Output
OUTPUT_DIR = os.path.dirname(SOURCE_E57_PATH)
ALIGNED_E57_OUTPUT = os.path.join(OUTPUT_DIR, "manual_clean_ALIGNED_HYBRID.e57")

# Parameters
VOXEL_SIZE = 0.2
COARSE_THRESHOLD_2D = 2.0  # 2m tolerance for rough 2D alignment
FINE_THRESHOLD_3D = 0.3    # 30cm for final 3D refinement
FPFH_RADIUS = VOXEL_SIZE * 5
RANSAC_ITERATIONS = 5000000
RANSAC_ITERATIONS = 5000000
SAVE_DECIMATION = 2 # Factor to reduce output size (2 = 50% points, 4 = 25% points)
VISUALIZE_STEPS = True # Set to False to run automatically without pausing

# --- HELPER FUNCTIONS ---

def visualize_step(geometries, window_name):
    """Helper to show geometry and pause execution for documentation screenshots."""
    if not VISUALIZE_STEPS: return
    print(f"    [VISUALIZER] Showing: {window_name} (Close window to continue...)")
    
    # Clone to prevent modifying actual processing data during view manipulation
    vis_geoms = []
    for g in geometries:
        if isinstance(g, o3d.geometry.PointCloud) or isinstance(g, o3d.geometry.TriangleMesh):
            vis_geoms.append(copy.deepcopy(g))
    
    # Paint first object Orange (Source), second Blue (Target) if not already colored?
    # Actually, let's just let open3d default or use current colors.
    # To ensure contrast:
    if len(vis_geoms) >= 2:
        vis_geoms[0].paint_uniform_color([1, 0.7, 0]) # Gold (Source)
        vis_geoms[1].paint_uniform_color([0, 0.6, 1]) # Blue (Target)
        
    o3d.visualization.draw_geometries(vis_geoms, window_name=window_name, width=1024, height=768, left=50, top=50)

def is_exterior_wall(wall):
    """Strict filter for exterior walls based on manual fix."""
    psets = ifcopenshell.util.element.get_psets(wall)
    if "Pset_WallCommon" in psets:
        is_ext = psets["Pset_WallCommon"].get("IsExternal")
        if is_ext is True: return True
    name = (wall.Name or "").lower()
    if any(ext in name for ext in ["ext", "außen", "fassade"]): return True
    return False

def load_simplified_ifc_shell(ifc_path):
    print(f"[1/5] Loading IFC & Simplifying to Continuous Walls...")
    try:
        ifc_file = ifcopenshell.open(ifc_path)
    except Exception as e:
        print(f"      Error: {e}"); return None

    settings = ifcopenshell.geom.settings()
    settings.set(settings.USE_WORLD_COORDS, True)
    settings.set(settings.DISABLE_OPENING_SUBTRACTIONS, True) # Solid Walls
    
    walls = ifc_file.by_type("IfcWall")
    final_vertices = []
    final_triangles = []
    
    for wall in walls:
        if is_exterior_wall(wall):
            try:
                shape = ifcopenshell.geom.create_shape(settings, wall)
                verts = np.array(shape.geometry.verts).reshape(-1, 3)
                faces = np.array(shape.geometry.faces).reshape(-1, 3)
                
                current_offset = len(np.vstack(final_vertices)) if final_vertices else 0
                final_triangles.append(faces + current_offset)
                final_vertices.append(verts)
            except: continue

    if not final_vertices:
        print("      Error: No exterior walls found.")
        return None

    mesh = o3d.geometry.TriangleMesh()
    mesh.vertices = o3d.utility.Vector3dVector(np.vstack(final_vertices))
    mesh.triangles = o3d.utility.Vector3iVector(np.vstack(final_triangles).astype(np.int32))
    mesh.compute_vertex_normals()
    return mesh

def get_vertical_facade(pcd):
    """Extracts vertical surfels to clean up the scan data."""
    pcd.estimate_normals(search_param=o3d.geometry.KDTreeSearchParamHybrid(radius=0.5, max_nn=30))
    normals = np.asarray(pcd.normals)
    mask = np.abs(normals[:, 2]) < 0.25 
    return pcd.select_by_index(np.where(mask)[0])

def apply_hidden_point_removal(pcd):
    """
    Simulates a 'virtual scan' of the IFC model from the outside.
    Removes internal points that are not visible from the exterior.
    """
    diameter = np.linalg.norm(np.asarray(pcd.get_max_bound()) - np.asarray(pcd.get_min_bound()))
    camera_locations = [
        [diameter, 0, 0], [-diameter, 0, 0],
        [0, diameter, 0], [0, -diameter, 0],
        [0, 0, diameter], [0, 0, -diameter] # 6 directions
    ]
    center = pcd.get_center()
    camera_locations = [np.array(loc) + center for loc in camera_locations]
    
    pt_map = set()
    for camera in camera_locations:
        _, pt_indices = pcd.hidden_point_removal(camera, diameter * 100)
        pt_map.update(pt_indices)
        
    return pcd.select_by_index(list(pt_map))

def flatten_to_2d(pcd):
    """Projects point cloud to Z=0 plane for 2D registration."""
    pcd_2d = copy.deepcopy(pcd)
    pts = np.asarray(pcd_2d.points)
    pts[:, 2] = 0
    pcd_2d.points = o3d.utility.Vector3dVector(pts)
    return pcd_2d

def sanitize_2d_matrix(T):
    """
    Extracts only the Z-rotation and XY-translation from a 4x4 matrix.
    Removes any potential X/Y rotation (tilt) or Z-flipping found by RANSAC on planar data.
    """
    R = T[:3, :3]
    t = T[:3, 3]
    
    # Extract Yaw (rotation around Z)
    # R approaches: [[cos, -sin, 0], [sin, cos, 0], [0, 0, 1]]
    theta = np.arctan2(R[1, 0], R[0, 0])
    
    # Reconstruct pure Z-rotation matrix
    c, s = np.cos(theta), np.sin(theta)
    clean_T = np.eye(4)
    clean_T[0, 0] = c
    clean_T[0, 1] = -s
    clean_T[1, 0] = s
    clean_T[1, 1] = c
    
    # Copy XY translation
    clean_T[0, 3] = t[0]
    clean_T[1, 3] = t[1]
    # Z translation is 0 for 2D align
    
    return clean_T

def preprocess_point_cloud(pcd, voxel_size):
    """Prepares data for RANSAC (Feature Extraction)."""
    pcd_down = pcd.voxel_down_sample(voxel_size)
    pcd_down.estimate_normals(o3d.geometry.KDTreeSearchParamHybrid(radius=voxel_size * 2, max_nn=30))
    # Enhance feature radius to capture larger context for reliable matching
    pcd_fpfh = o3d.pipelines.registration.compute_fpfh_feature(
        pcd_down,
        o3d.geometry.KDTreeSearchParamHybrid(radius=VOXEL_SIZE * 8, max_nn=100))
    return pcd_down, pcd_fpfh

def execute_robust_global_registration(source_down, target_down, source_fpfh, target_fpfh, voxel_size):
    """
    STRICT RANSAC IMPLEMENTATION (Coarse)
    Uses Feature Matching + Geometric Checks to find globally optimal alignment.
    """
    distance_threshold = voxel_size * 4 # Relaxed for coarse (was 1.5)
    print(f"      - Running RANSAC (Threshold: {distance_threshold:.2f}m)...")
    
    # We use multiple checkers to prevent wrong 90-degree rotations:
    # 1. EdgeLength: matches line segments
    # 2. Distance: matches point proximity
    # 3. Normal: CRITICAL! Ensures matched points face the same way (prevents N wall matching E wall)
    checkers = [
        o3d.pipelines.registration.CorrespondenceCheckerBasedOnEdgeLength(0.9),
        o3d.pipelines.registration.CorrespondenceCheckerBasedOnDistance(distance_threshold),
        o3d.pipelines.registration.CorrespondenceCheckerBasedOnNormal(np.deg2rad(10)) # STRICT: 10 deg to force parallel walls
    ]
    
    # We run RANSAC with high iterations for stability
    result = o3d.pipelines.registration.registration_ransac_based_on_feature_matching(
        source_down, target_down, source_fpfh, target_fpfh, True,
        distance_threshold,
        o3d.pipelines.registration.TransformationEstimationPointToPoint(False),
        3, checkers,
        o3d.pipelines.registration.RANSACConvergenceCriteria(RANSAC_ITERATIONS, 0.999)
    )
    return result

def main():
    print("=== LECTURE METHOD: RANSAC + ICP (ROBUST) ===")
    
    # 1. LOAD TARGET (IFC SOLID WALLS)
    ifc_mesh = load_simplified_ifc_shell(TARGET_IFC_PATH)
    if ifc_mesh is None: return

    # 2. LOAD SOURCE (SCAN)
    try:
        e57_in = pye57.E57(SOURCE_E57_PATH)
        scan_data = e57_in.read_scan(0, ignore_missing_fields=True)
        pts_raw = np.vstack([scan_data["cartesianX"], scan_data["cartesianY"], scan_data["cartesianZ"]]).transpose()
        pcd_full = o3d.geometry.PointCloud()
        pcd_full.points = o3d.utility.Vector3dVector(pts_raw)
    except Exception as e:
        print(f"Error reading E57: {e}"); return

    # 3. PREPROCESSING
    print("\n[2/5] Semantic Filtering & Feature Extraction...")
    # Filter for vertical walls to reduce noise (allowed "Preprocessing" step)
    source_walls = get_vertical_facade(pcd_full)
    # Denser sampling for IFC (100k) to create a more "solid" wall surface for HPR
    target_walls = get_vertical_facade(ifc_mesh.sample_points_poisson_disk(100000))
    
    # VISUALIZE 1: RAW INPUT (Filtered Walls)
    visualize_step([source_walls, target_walls], "Step 1: Raw Input (Filtered Walls)")
    
    # --- VIRTUAL SCAN (HPR) ---
    print("\n[2.2/5] Virtual Scan (Hidden Point Removal)...")
    target_walls = apply_hidden_point_removal(target_walls)
    print(f"      HPR: Reduced target to {len(target_walls.points)} visible points.")

    # VISUALIZE 2: VIRTUAL SCAN (HPR Result)
    visualize_step([source_walls, target_walls], "Step 2: Virtual Scan (HPR Result)")
    
    # --- SLIDE 39 STRATEGY: SPLIT VERTICAL & HORIZONTAL ---
    
    # 1. VERTICAL ALIGNMENT (Median Z)
    print("\n[2.5/5] Vertical Alignment (Median Height Analysis)...")
    source_z_median = np.median(np.asarray(source_walls.points)[:, 2])
    target_z_median = np.median(np.asarray(target_walls.points)[:, 2])
    z_offset = target_z_median - source_z_median
    print(f"      Source Median Z: {source_z_median:.2f}m")
    print(f"      Target Median Z: {target_z_median:.2f}m")
    print(f"      Vertical Shift (t_z): {z_offset:.2f}m")
    
    # Apply vertical shift to source immediately
    source_walls.translate([0, 0, z_offset])
    source_z_matrix = np.eye(4)
    source_z_matrix[2, 3] = z_offset
    print("      Vertical alignment applied.")

    # VISUALIZE 3: VERTICAL ALIGNMENT
    visualize_step([source_walls, target_walls], "Step 3: Vertical Alignment (Z-Shift Only)")

    # 2. HORIZONTAL ALIGNMENT (2D Projection)
    print("\n[3/5] Horizontal Alignment (2D RANSAC)...")
    source_2d = flatten_to_2d(source_walls)
    target_2d = flatten_to_2d(target_walls)
    
    # Compute features on 2D clouds
    source_down_2d, source_fpfh_2d = preprocess_point_cloud(source_2d, VOXEL_SIZE)
    target_down_2d, target_fpfh_2d = preprocess_point_cloud(target_2d, VOXEL_SIZE)
    
    # Run RANSAC in 2D
    ransac_2d_result = execute_robust_global_registration(source_down_2d, target_down_2d, source_fpfh_2d, target_fpfh_2d, VOXEL_SIZE)
    print(f"      2D RANSAC Fitness: {ransac_2d_result.fitness:.4f}")
    
    # Valid 2D RANSAC result is a 4x4 matrix, but Z components should be identity.
    # We apply this 2D transform to the *vertically aligned* 3D source.
    # CRITICAL FIX: Sanitize matrix to prevent "Flip" (Z -> -Z) errors on planar RANSAC
    ransac_transformation = sanitize_2d_matrix(ransac_2d_result.transformation)
    print("      Sanitized RANSAC matrix (Forced 2D rigid transform).")
    
    # RE-COMPUTE 3D CLOUDS for Fine ICP
    # Apply Z shift to 3D cloud
    # Apply 2D alignment to 3D cloud
    # Then run Fine ICP
    
    # Correct workflow implementation:
    # 1. Apply Z to source_walls (done)
    # 2. Apply RANSAC 2D result to source_walls
    source_walls.transform(ransac_transformation)
    
    # VISUALIZE 4: HORIZONTAL ALIGNMENT
    visualize_step([source_walls, target_walls], "Step 4: Horizontal Alignment (RANSAC 2D)")
    
    # 3. Prepare for Fine ICP
    s_down_3d, _ = preprocess_point_cloud(source_walls, VOXEL_SIZE)
    t_down_3d, _ = preprocess_point_cloud(target_walls, VOXEL_SIZE)
    
    fine_threshold = 0.2
    fine_threshold = 0.2
    
    # 5a. MEDIUM REGISTRATION (Bridge the gap)
    # Threshold = 1.0m (Allow rotation to snap in)
    print("      - Running Medium ICP (Threshold: 1.0m)...")
    icp_medium = o3d.pipelines.registration.registration_icp(
        s_down_3d, t_down_3d, 1.0, np.eye(4),
        o3d.pipelines.registration.TransformationEstimationPointToPlane(),
        o3d.pipelines.registration.ICPConvergenceCriteria(max_iteration=100)
    )
    
    # 5b. FINE REGISTRATION (Final Polish)
    # Threshold = 0.3m
    current_transform = icp_medium.transformation
    icp_fine = o3d.pipelines.registration.registration_icp(
        s_down_3d, t_down_3d, 0.3, current_transform,
        o3d.pipelines.registration.TransformationEstimationPointToPlane(),
        o3d.pipelines.registration.ICPConvergenceCriteria(max_iteration=1000) # More iterations for precision
    )
    
    # The final matrix applied to the ORIGINAL scan:
    # M_final = M_fine * (M_2D * M_Z)
    final_matrix = icp_fine.transformation @ ransac_transformation @ source_z_matrix
    
    print(f"      ICP Fitness: {icp_fine.fitness:.4f}")

    # 6. SAVE
    print("\n[5/5] Saving Point Cloud...")
    pts_h = np.vstack((pts_raw.T, np.ones(len(pts_raw)))).T
    pts_final = (final_matrix @ pts_h.T).T[:, :3]
    
    out_data = {
        "cartesianX": pts_final[:, 0],
        "cartesianY": pts_final[:, 1],
        "cartesianZ": pts_final[:, 2]
    }
    # Preserve Color with robust scaling
    color_found = False
    for f in ["colorRed", "colorGreen", "colorBlue"]:
        key = f if f in scan_data else (f.capitalize() if f.capitalize() in scan_data else None)
        if key:
            c_data = np.array(scan_data[key])
            # Check if normalized 0-1 and scale to 0-255 if needed
            if c_data.max() <= 1.5: # generous buffer for float 1.0
                c_data = c_data * 255
            out_data[f] = c_data.astype(np.uint8)
            color_found = True
    
    # Fallback if no color exists in original file
    if not color_found:
        print("      No original color found. Applying artificial color (Gold).")
        n_pts = len(pts_final)
        out_data["colorRed"] = np.full(n_pts, 255, dtype=np.uint8)
        out_data["colorGreen"] = np.full(n_pts, 165, dtype=np.uint8) # Orange-ish
        out_data["colorBlue"] = np.full(n_pts, 0, dtype=np.uint8)
    if "intensity" in scan_data: out_data["intensity"] = scan_data["intensity"]

    # Apply Decimation
    if SAVE_DECIMATION > 1:
        print(f"      Decimating output by factor {SAVE_DECIMATION} (Reducing size)...")
        for key in out_data:
            out_data[key] = out_data[key][::SAVE_DECIMATION]
        print(f"      Final Point Count: {len(out_data['cartesianX'])}")

    e57_write = pye57.E57(ALIGNED_E57_OUTPUT, mode='w')
    e57_write.write_scan_raw(out_data)
    e57_write.close()
    print(f"      Saved: {os.path.basename(ALIGNED_E57_OUTPUT)}")

    # VISUAL CHECK
    pcd_inspect = o3d.geometry.PointCloud()
    pcd_inspect.points = o3d.utility.Vector3dVector(pts_final)
    pcd_inspect.paint_uniform_color([1, 0.7, 0])
    ifc_mesh.paint_uniform_color([0, 0.6, 1])
    pcd_inspect.paint_uniform_color([1, 0.7, 0])
    ifc_mesh.paint_uniform_color([0, 0.6, 1])
    
    # VISUALIZE 5: FINAL RESULT
    print("    [VISUALIZER] Showing: Step 5: Final Result (RANSAC + ICP)")
    o3d.visualization.draw_geometries([pcd_inspect, ifc_mesh], window_name="Step 5: Final Result (RANSAC + ICP)", width=1024, height=768)
if __name__ == "__main__":
    main()
