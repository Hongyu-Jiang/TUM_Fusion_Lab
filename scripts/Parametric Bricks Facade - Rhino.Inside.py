import Rhino.Geometry as rg
import math

# Inputs:
#   Srf       : façade surface (BrepFace or Surface from DeBrep → Item)
#   U, V      : brick counts in U (width) / V (height)
#   BW, BH    : brick width (horizontal) / height (vertical)
#   T         : brick thickness (depth out of wall)
#   Ang       : max rotation angle in degrees
#   Wave      : number of horizontal waves
#   Off       : offset factor (multiplied by T)
#   VWave     : number of vertical waves
#   FlatStart : start of flat band in 0..1 (bottom=0, top=1)
#   FlatEnd   : end   of flat band in 0..1
#   HoleU0    : hole left   boundary in 0..1 (0=left, 1=right)
#   HoleU1    : hole right  boundary in 0..1
#   HoleV0    : hole bottom boundary in 0..1 (0=bottom, 1=top)
#   HoleV1    : hole top    boundary in 0..1
#
# Output:
#   Bricks : list of Breps (each one brick as a closed Box)

bricks = []

if Srf is None:
    Bricks = []
else:
    # If Brep, use first face
    if isinstance(Srf, rg.Brep):
        if Srf.Faces.Count == 0:
            Bricks = []
        else:
            Srf = Srf.Faces[0]

    # ---- numeric safety ----
    try:
        U = max(int(U), 1)
    except:
        U = 10

    try:
        V = max(int(V), 1)
    except:
        V = 10

    try:
        BW = float(BW)
    except:
        BW = 0.3

    try:
        BH = float(BH)
    except:
        BH = 0.1

    try:
        T = float(T)
    except:
        T = 0.1

    try:
        max_angle_deg = float(Ang)
    except:
        max_angle_deg = 30.0

    try:
        wave_count_h = float(Wave)
    except:
        wave_count_h = 3.0

    try:
        wave_count_v = float(VWave)
    except:
        wave_count_v = 1.0

    try:
        offset_factor = float(Off)
    except:
        offset_factor = 0.15

    try:
        flat_start = float(FlatStart)
    except:
        flat_start = 0.0

    try:
        flat_end = float(FlatEnd)
    except:
        flat_end = 0.0

    try:
        hu0 = float(HoleU0)
    except:
        hu0 = 0.0
    try:
        hu1 = float(HoleU1)
    except:
        hu1 = 0.0
    try:
        hv0 = float(HoleV0)
    except:
        hv0 = 0.0
    try:
        hv1 = float(HoleV1)
    except:
        hv1 = 0.0

    # normalize ranges
    if flat_start > flat_end:
        flat_start, flat_end = flat_end, flat_start
    if hu0 > hu1:
        hu0, hu1 = hu1, hu0
    if hv0 > hv1:
        hv0, hv1 = hv1, hv0

    max_angle = math.radians(max_angle_deg)
    offset_amp = offset_factor * T

    # surface domains
    du = Srf.Domain(0)
    dv = Srf.Domain(1)
    u0, u1 = du.T0, du.T1
    v0, v1 = dv.T0, dv.T1

    for i in range(U):
        for j in range(V):
            # normalised indices
            fu = (i + 0.5) / float(U)
            fv = (j + 0.5) / float(V)
            u = u0 + fu * (u1 - u0)
            v = v0 + fv * (v1 - v0)

            # ----- door / window hole: skip bricks in this region -----
            if (hu1 > hu0) and (hv1 > hv0):
                if (hu0 <= fu <= hu1) and (hv0 <= fv <= hv1):
                    continue

            ok, plane = Srf.FrameAt(u, v)
            if not ok:
                continue

            # --------- 2D wave / rotation ----------
            if wave_count_h != 0:
                f_h = math.sin(fu * math.pi * wave_count_h)
            else:
                f_h = 1.0

            if wave_count_v != 0:
                f_v = math.sin(fv * math.pi * wave_count_v)
            else:
                f_v = 1.0

            factor = f_h * f_v

            # flat band: lock factor to 0
            if flat_end > flat_start and flat_start <= fv <= flat_end:
                factor = 0.0

            angle = factor * max_angle

            # rotate around local vertical
            axis = plane.YAxis
            rot = rg.Transform.Rotation(angle, axis, plane.Origin)
            plane.Transform(rot)

            # offset origin outward/inward
            if offset_amp != 0:
                off_vec = plane.ZAxis
                off_vec.Unitize()
                off_vec *= (factor * offset_amp)
                plane.Origin += off_vec

            # --------- create solid box brick ---------
            x_int = rg.Interval(-BW * 0.5, BW * 0.5)
            y_int = rg.Interval(-BH * 0.5, BH * 0.5)
            z_int = rg.Interval(0.0, T)

            box = rg.Box(plane, x_int, y_int, z_int)
            brep = box.ToBrep()
            if not brep:
                continue

            if not brep.IsSolid:
                continue

            bricks.append(brep)

    Bricks = bricks
