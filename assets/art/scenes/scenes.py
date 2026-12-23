"""The still lifes. python scenes.py <scene> <percent of full size> <samples> writes render/<scene>.png"""
import sys, math, os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

name = sys.argv[1]
pct = int(sys.argv[2]) if len(sys.argv) > 2 else 28
smp = int(sys.argv[3]) if len(sys.argv) > 3 else 20
SUN = "#ffeeda"
reset()


def bg(v):
    bpy.context.scene.world.node_tree.nodes["Background"].inputs[1].default_value = v


def tex(n):
    return f"{ART}/textures/{n}.png"


def std():
    world("#9db8ee", 0.6)
    return dict(
        navy=mat("navy", "#20245c", rough=0.8, bump=0.3, scale=240, spec=0.15),
        blue=mat("blue", "#1d4bb0", rough=0.75, bump=0.22, scale=300, spec=0.2),
        sky=mat("sky", "#a9c6f2", rough=0.8, bump=0.22, scale=300, spec=0.15),
        paper=mat("paperblank", "#fbfaf5", rough=0.85, bump=0.12, scale=420, spec=0.15),
        steel=mat("steel", "#eef1fa", rough=0.16, metallic=1.0),
        stone=mat("stone", "#e3cfae", rough=0.92, bump=0.5, scale=90, bump2=0.35, scale2=5, mottled=0.12, spec=0.1),
    )


def pic(n, color="#fdfcf8"):
    return mat(n, color, rough=0.82, bump=0.1, scale=420, image=tex(n), spec=0.15)


L = (-0.55, 0.6, 0.62)

if name in ("hero-d", "hero-m"):
    M = std()
    plane("ground", 60, 60, m=M["navy"])
    f = slab("folder", (2.75, 3.75, 0.05), (0.12, -0.05, 0.03), M["blue"], bevel=0.02)
    f.rotation_euler[2] = math.radians(-9)
    paper("p3", pic("letter"), loc=(0.26, 0.12, 0.062), rz=-15, seed=3, wave=0.004)
    paper("p2", pic("letter"), loc=(-0.1, 0.02, 0.078), rz=-4, seed=5, wave=0.004)
    paper("p1", pic("checklist"), loc=(0.05, 0, 0.098), rz=-9.5, seed=9, wave=0.006, curl=0.55)
    mark(0.58, 0.12, M["steel"], loc=(0.98, -1.28, 0.175), rot=(0, 0, -9), bevel=0.016)
    area((3.5, 3.5, 3), (0.9, -1.2, 0), 3, 60)
    sun(L, 7.5, angle=0.45, color=SUN)
    screen(L, cell=1.75, hole=0.40, roll=53, offset=(0.05, 0.3), window=(-1.5, 6, -9, 9), feather=1.2, stretch=1.1)
    if name == "hero-d":
        camera((0.55, -5.2, 5.4), (-0.75, 0.0, 0), lens=58, fstop=6.3, focus=(0, -0.2, 0.1))
        render(name, 2400, 1500, smp, pct)
    else:
        camera((0.42, -4.2, 6.2), (0.1, 0.0, 0), lens=62, fstop=6.3, focus=(0, -0.2, 0.1))
        render(name, 1290, 1290, smp, pct)

elif name in ("doors", "enfilade", "enfilade-m"):
    world("#3f7fd8", 1.0)
    wn = bpy.context.scene.world.node_tree
    tc = wn.nodes.new("ShaderNodeTexCoord"); sp_ = wn.nodes.new("ShaderNodeSeparateXYZ"); cr = wn.nodes.new("ShaderNodeValToRGB")
    wn.links.new(tc.outputs["Generated"], sp_.inputs[0]); wn.links.new(sp_.outputs[2], cr.inputs[0]); wn.links.new(cr.outputs[0], wn.nodes["Background"].inputs[0])
    cr.color_ramp.elements[0].color = srgb("#9ecbf8"); cr.color_ramp.elements[0].position = 0.0
    cr.color_ramp.elements[1].color = srgb("#1657cc"); cr.color_ramp.elements[1].position = 0.55
    wall = mat("wall", "#dcbf95", rough=0.95, bump=0.55, scale=34, detail=10, bump2=0.7, scale2=1.6, mottled=0.1, spec=0.05)
    gyp = mat("gyp", "#f4eee2", rough=0.9, bump=0.3, scale=40, spec=0.05)
    floor = mat("floor", "#d9c3a0", rough=0.95, bump=0.35, scale=20, detail=10, mottled=0.08, scale2=3, spec=0.05)
    plane("floor", 80, 80, m=floor)

    def wallmesh(n, x0, x1, h, doors, y, thick=0.5, tri=True, crenel=True, m=wall):
        """One solid wall as a filled curve: stepped Najdi crenels on top, doorways and triangular vents cut through."""
        c = bpy.data.curves.new(n, "CURVE")
        c.dimensions = "2D"
        c.fill_mode = "BOTH"
        c.extrude = thick / 2
        c.bevel_depth = 0.012
        c.bevel_resolution = 2

        def sp(pts):
            s = c.splines.new("POLY")
            s.points.add(len(pts) - 1)
            for p, q in zip(s.points, pts):
                p.co = (q[0], q[1], 0, 1)
            s.use_cyclic_u = True

        top = [(x1, h)]
        if crenel:
            w, step = 0.92, 0.13
            x = x1 - 0.4
            while x - w > x0 + 0.2:
                k = 4
                pts = []
                for i in range(k):
                    pts += [(x - i * w / 2 / k, h + i * step), (x - i * w / 2 / k, h + (i + 1) * step)]
                for i in range(k):
                    a = x - w / 2 - i * w / 2 / k
                    pts += [(a - w / 2 / k * 1.0, h + (k - i) * step), (a - w / 2 / k * 1.0, h + (k - i - 1) * step)]
                top += pts
                x -= w + 0.42
        top.append((x0, h))
        sp([(x0, -0.2), (x1, -0.2)] + top)
        for dx, dw, dh in doors:
            sp([(dx - dw / 2, -0.1), (dx - dw / 2, dh), (dx + dw / 2, dh), (dx + dw / 2, -0.1)])
            if tri:
                for i in (-1, 0, 1):
                    cx, cy, r = dx + i * 0.46, dh + 0.62, 0.15
                    sp([(cx - r, cy), (cx, cy + r * 1.75), (cx + r, cy)])
        o = bpy.data.objects.new(n, c)
        bpy.context.collection.objects.link(o)
        o.rotation_euler[0] = math.radians(90)
        o.location = (0, y, 0)
        c.materials.append(m)
        return o

    def frame(dx, dw, dh, y):
        t = 0.09
        for sx in (-1, 1):
            slab("fr", (t, 0.06, dh), (dx + sx * (dw / 2 + t / 2), y, dh / 2), gyp, bevel=0.012)
        slab("fr", (dw + 2 * t + 0.02, 0.075, t), (dx, y, dh + t / 2 - 0.004), gyp, bevel=0.012)

    if name == "doors":
        ds = [(-3.3, 1.35, 2.9), (0, 1.35, 2.9), (3.3, 1.35, 2.9)]
        wallmesh("w", -9, 9, 4.35, ds, 0)
        for d in ds:
            frame(*d, -0.27)
        for x in (-1.65, 1.65, -5.2, 5.2):
            slab("div", (0.3, 5, 4.2), (x, 2.75, 2.1), wall, bevel=0.03)
        wallmesh("back", -9, 9, 2.2, [], 5.2, tri=False)
        sun((-0.86, -0.42, 0.62), 5.6, angle=0.5, color="#ffdcae")
        slab("off", (0.5, 9, 7.2), (-10.6, -4.2, 3.6), wall, bevel=0.03)
        slab("step", (18, 1.1, 0.16), (0, -0.75, 0.08), floor, bevel=0.03)
        camera((-1.6, -12.2, 1.7), (0.15, 0, 2.5), lens=40)
        render(name, 2400, 1350, smp, pct)
    else:
        for i, y in enumerate((0, 3.4, 6.8, 10.2)):
            d = (0.0, 1.5, 3.05)
            wallmesh(f"w{i}", -7, 7, 4.4 + (0.5 if i % 2 else 0), [d], y, crenel=(i in (0, 3)))
            frame(*d, y - 0.27)
        sun((-0.8, -0.5, 0.6), 5.8, angle=0.5, color="#ffdaaa")
        slab("off", (0.5, 6, 4.6), (-5.2, -4.4, 2.3), wall, bevel=0.03)
        if name == "enfilade":
            camera((1.0, -10.6, 1.6), (-0.95, 0, 2.55), lens=37)
            render(name, 2400, 1500, smp, pct)
        else:
            camera((0.55, -7.2, 1.6), (0, 3, 2.0), lens=40)
            render(name, 1200, 1500, smp, pct)

elif name == "folders":
    M = std()
    plane("ground", 60, 60, m=M["navy"])
    cols = [M["sky"], M["blue"], M["stone"], M["sky"], M["blue"], M["paper"]]
    cols = [mat(f"f{i}", c, rough=0.78, bump=0.22, scale=260, spec=0.18) for i, c in enumerate(["#a9c6f2", "#1d4bb0", "#dcc59c", "#8fb2ec", "#2a2f78", "#f3f1ea"])]
    for i in range(6):
        y = -1.5 + i * 0.62
        a = 14 + i * 1.5
        z = 0.95
        o = slab(f"fo{i}", (3.3, 0.03, 2.0), (0, y, z), cols[i], bevel=0.012, rot=(-a, 0, 0))
        tx = [-1.05, 0.0, 1.05][i % 3]
        up = 1.0 + 0.13
        t = slab(f"tab{i}", (1.05, 0.03, 0.34), (tx, y + math.sin(math.radians(a)) * up, z + math.cos(math.radians(a)) * up), cols[i], bevel=0.014, rot=(-a, 0, 0))
        lb = plane(f"lb{i}", 0.92, 0.19, m=pic(f"tab{i}"))
        lb.rotation_euler = (math.radians(90 - a), 0, 0)
        n = Vector((0, -math.cos(math.radians(a)), math.sin(math.radians(a))))
        lb.location = Vector((tx, y + math.sin(math.radians(a)) * (up + 0.03), z + math.cos(math.radians(a)) * (up + 0.03))) + n * 0.0175
        for k in range(3):
            q = slab(f"s{i}{k}", (3.05 - 0.05 * k, 0.012, 1.94), (0.02 * k, y + 0.05 + k * 0.035, z - 0.02), M["paper"], bevel=0.003, rot=(-a, 0, 0))
    D = (-0.6, -0.35, 0.62)
    sun(D, 6.0, angle=0.5, color=SUN)
    screen(D, cell=1.5, hole=0.42, roll=50, offset=(0.1, 0.1), window=(-1.2, 3.2, -2.6, 3.4), feather=0.8, stretch=1.1)
    camera((-0.9, -6.3, 5.6), (0.02, 0.35, 1.62), lens=66, fstop=9, focus=(0, -0.6, 1.9))
    render(name, 1800, 1500, smp, pct)

elif name == "seal":
    M = std()
    plane("ground", 60, 60, m=M["sky"])
    paper("p2", pic("letter"), loc=(0.35, 0.2, 0.01), rz=14, seed=5, wave=0.004)
    paper("p1", M["paper"], loc=(0, 0, 0.03), rz=6, seed=9, wave=0.005)
    # a blind-embossed seal: ring and the mark raised in the paper itself
    for r, w in ((0.62, 0.022), (0.54, 0.012)):
        bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=w, major_segments=160, minor_segments=16, location=(0.12, -0.55, 0.045))
        t = bpy.context.object
        t.scale[2] = 1.0
        t.data.materials.append(M["paper"])
        for p in t.data.polygons:
            p.use_smooth = True
    mark(0.62, 0.034, M["paper"], loc=(0.12, -0.55, 0.054), rot=(0, 0, 6), bevel=0.011)
    # the hand stamp that made it
    wood = mat("handle", "#20245c", rough=0.3, spec=0.5)
    base = (1.05, 0.55)
    def cyl(r, h, z, m, b=0.02, v=96):
        bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=v, location=(base[0], base[1], z))
        o = bpy.context.object
        bm = o.modifiers.new("b", "BEVEL"); bm.width = b; bm.segments = 5; bm.limit_method = "ANGLE"
        o.data.materials.append(m)
        for p in o.data.polygons: p.use_smooth = True
        o.modifiers.new("e", "WEIGHTED_NORMAL")
        return o
    cyl(0.6, 0.2, 0.15, M["steel"], 0.03); cyl(0.34, 0.12, 0.3, M["steel"], 0.03)
    # turned handle
    prof = [(0.0, 0.34), (0.2, 0.34), (0.16, 0.5), (0.13, 0.7), (0.17, 0.95), (0.27, 1.15), (0.31, 1.36), (0.25, 1.56), (0.12, 1.66), (0.0, 1.68)]
    c = bpy.data.curves.new("h", "CURVE"); c.dimensions = "3D"
    s = c.splines.new("NURBS"); s.points.add(len(prof) - 1)
    for p, (r, z) in zip(s.points, prof): p.co = (r, 0, z, 1)
    s.use_endpoint_u = True; s.order_u = 3; s.resolution_u = 16
    o = bpy.data.objects.new("h", c); bpy.context.collection.objects.link(o)
    o.location = (base[0], base[1], 0)
    sc = o.modifiers.new("s", "SCREW"); sc.steps = 128; sc.render_steps = 128; sc.use_smooth_shade = True; sc.use_merge_vertices = True
    c.materials.append(wood)
    area((3, -3, 4), (1, 0.5, 0.6), 2, 70)
    D = (-0.7, 0.35, 0.5)
    sun(D, 6.2, angle=1.1, color=SUN)
    screen(D, cell=3.5, hole=0.44, roll=48, offset=(0.45, 0.80), stretch=1.1)
    camera((-0.9, -4.7, 3.9), (0.4, 0.05, 0.3), lens=62, fstop=6.3, focus=(0.12, -0.55, 0.05))
    render(name, 1500, 1500, smp, pct)

elif name == "stone":
    M = std()
    st = mat("slab", "#dfc8a1", rough=0.95, bump=0.55, scale=70, detail=12, bump2=0.5, scale2=3, mottled=0.14, spec=0.05)
    slab("s", (9, 9, 0.6), (0, 0, -0.3), st, bevel=0.03)
    mk = mark(2.5, 0.34, st, loc=(0, 0, 0.12), rot=(0, 0, 0), bevel=0.02)
    D = (-0.75, 0.42, 0.42)
    sun(D, 6.4, angle=0.5, color=SUN)
    screen(D, cell=3.4, hole=0.46, roll=47, offset=(0.02, 0.44), stretch=1.15)
    camera((-0.5, -5.0, 5.2), (0.05, -0.02, 0), lens=68, fstop=8)
    render(name, 1500, 1500, smp, pct)

elif name == "key":
    M = std()
    plane("ground", 60, 60, m=M["blue"])
    slab("tray", (3.0, 2.1, 0.12), (0, 0, 0.06), mat("traystone", "#e6d3b0", rough=0.9, bump=0.4, scale=80, bump2=0.25, scale2=4, mottled=0.1, spec=0.1), bevel=0.05, rot=(0, 0, 12))
    metal = M["steel"]
    def bar(size, loc, rz, b=0.015):
        o = slab("k", size, (0, 0, 0), metal, bevel=b); o.location = loc; o.rotation_euler[2] = math.radians(rz); return o
    import mathutils
    def key(x, y, rz, z):
        R = mathutils.Matrix.Rotation(math.radians(rz), 4, "Z")
        def at(px, py): v = R @ Vector((px, py, 0)); return (x + v.x, y + v.y, z)
        c = bpy.data.curves.new("key", "CURVE"); c.dimensions = "2D"; c.fill_mode = "BOTH"; c.extrude = 0.018; c.bevel_depth = 0.008; c.bevel_resolution = 3
        def sp(pts):
            s = c.splines.new("POLY"); s.points.add(len(pts) - 1)
            for p, q in zip(s.points, pts): p.co = (q[0], q[1], 0, 1)
            s.use_cyclic_u = True
        r = 0.27; bow = [(r * math.cos(t), r * math.sin(t)) for t in [math.radians(a) for a in range(18, 343, 5)]]
        cuts = [(0.36, -0.085), (0.5, -0.085)]
        xs = 0.5; teeth = []
        for d in (0.0, 0.05, 0.02, 0.065, 0.03, 0.05, 0.01):
            teeth += [(xs, -0.085 + d), (xs + 0.07, -0.085 + d)]; xs += 0.095
        blade = [(0.33, -0.085)] + teeth + [(1.24, -0.03), (1.29, 0.02), (1.2, 0.085), (0.33, 0.085)]
        sp(bow + blade[:0] + [(0.33, -0.085)][:0] + blade)
        sp([(-0.13 + 0.075 * math.cos(t), 0.075 * math.sin(t)) for t in [math.radians(a) for a in range(0, 360, 12)]])
        o = bpy.data.objects.new("key", c); bpy.context.collection.objects.link(o); c.materials.append(metal)
        o.location = (x, y, z); o.rotation_euler[2] = math.radians(rz)
    key(-0.05, 0.12, -32, 0.155); key(-0.02, 0.1, -58, 0.2)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.3, minor_radius=0.016, major_segments=128, location=(-0.38, 0.2, 0.17), rotation=(math.radians(5), math.radians(4), 0))
    t = bpy.context.object; t.data.materials.append(metal)
    for p in t.data.polygons: p.use_smooth = True
    fob = mat("fob", "#20245c", rough=0.45, bump=0.25, scale=200, spec=0.4)
    slab("fob", (0.62, 0.62, 0.07), (-0.92, -0.02, 0.16), fob, bevel=0.034, rot=(0, 0, 45 + 12), seg=6)
    mark(0.42, 0.02, metal, loc=(-0.92, -0.02, 0.2), rot=(0, 0, 12), bevel=0.004)
    area((2.5, 2.5, 3), (0, 0, 0.1), 2, 50); area((-2, -3, 3), (0, 0, 0.1), 2, 25)
    D = (-0.55, 0.6, 0.5)
    sun(D, 6.4, angle=0.5, color=SUN)
    screen(D, cell=2.0, hole=0.42, roll=50, offset=(0.05, 0.45), stretch=1.1)
    camera((0.25, -3.5, 3.4), (-0.05, -0.02, 0.05), lens=70, fstop=7, focus=(0, 0, 0.15))
    render(name, 1500, 1500, smp, pct)

elif name == "cards":
    M = std()
    plane("ground", 60, 60, m=M["sky"])
    pos = [(-1.55, 0.95, 9), (0.5, 1.2, -5), (-0.85, -0.05, -7), (1.35, 0.1, 6), (0.05, -1.2, 3)]
    for i, (x, y, r) in enumerate(pos):
        o = slab(f"c{i}", (1.75, 1.12, 0.03), (x, y, 0.03 + i * 0.024), M["paper"], bevel=0.012, rot=(0, 0, r))
        fc = plane(f"cf{i}", 1.73, 1.1, (x, y, 0.0465 + i * 0.024), (0, 0, math.radians(r)), m=pic(f"card{i}"))
    mark(0.5, 0.11, M["steel"], loc=(2.05, -1.05, 0.06), rot=(0, 0, 20), bevel=0.014)
    area((3.5, 3.5, 3), (1, -1, 0), 3, 50)
    sun(L, 6.2, angle=1.1, color=SUN)
    screen(L, cell=3.3, hole=0.44, roll=52, offset=(0.80, 0.55), stretch=1.1)
    camera((0.3, -5.4, 5.6), (0.15, -0.02, 0), lens=60, fstop=7, focus=(0, -0.3, 0.1))
    render(name, 1800, 1500, smp, pct)

elif name == "books":
    M = std()
    plane("ground", 60, 60, m=M["navy"])
    pos = [(1.75, 0.75, -14), (-1.75, 0.85, 12), (0.15, 0.95, 4), (-0.95, -0.55, -8), (0.95, -0.6, 7)]
    order = [4, 3, 2, 1, 0]
    for i, (x, y, r) in enumerate(pos):
        g = order[i]
        z = 0.05 + i * 0.075
        slab(f"b{i}", (1.55, 2.14, 0.06), (x, y, z), M["paper"], bevel=0.008, rot=(0, 0, r))
        plane(f"bf{i}", 1.56, 2.15, (x, y, z + 0.0315), (0, 0, math.radians(r)), m=pic(f"guide{g}"))
    sun(L, 7, angle=0.5, color=SUN)
    screen(L, cell=1.95, hole=0.42, roll=52, offset=(0.2, 0.3), window=(-1.9, 2.0, -2.6, 1.7), feather=0.9, stretch=1.1)
    camera((0.3, -5.8, 6.0), (0.1, 0.1, 0), lens=56, fstop=7, focus=(0, -0.3, 0.2))
    render(name, 1800, 1500, smp, pct)
