"""Shared kit for the Wasl Arabia still lifes: materials, sun, diamond screen, paper, mark, render."""
import bpy, math, os, random
from mathutils import Vector

ART = os.path.dirname(os.path.abspath(__file__))
SVG = os.path.join(ART, "../../../public/mark.svg")


def srgb(h):
    h = h.lstrip("#")
    c = [int(h[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c) + (1,)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    s.cycles.device = "CPU"
    s.view_settings.view_transform = "AgX"
    s.view_settings.look = "AgX - Medium High Contrast"
    s.unit_settings.system = "METRIC"
    return s


def world(color="#8fb4e8", strength=0.5):
    w = bpy.data.worlds.new("w")
    bpy.context.scene.world = w
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs[0].default_value = srgb(color)
    bg.inputs[1].default_value = strength


def mat(name, color, rough=0.6, metallic=0.0, bump=0.0, scale=400.0, detail=6, image=None, sheen=0.0, spec=0.4,
        translucent=0.0, bump2=0.0, scale2=6.0, mottled=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    n, l = nt.nodes, nt.links
    b = n["Principled BSDF"]
    b.inputs["Base Color"].default_value = srgb(color)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metallic
    b.inputs["Specular IOR Level"].default_value = spec
    if sheen:
        b.inputs["Sheen Weight"].default_value = sheen
    tc = n.new("ShaderNodeTexCoord")
    if image:
        t = n.new("ShaderNodeTexImage")
        t.image = bpy.data.images.load(image)
        t.interpolation = "Cubic"
        l.new(tc.outputs["UV"], t.inputs[0])
        mul = n.new("ShaderNodeMix")
        mul.data_type = "RGBA"
        mul.blend_type = "MULTIPLY"
        mul.inputs["Factor"].default_value = 1
        l.new(t.outputs[0], mul.inputs[6])
        mul.inputs[7].default_value = srgb(color)
        l.new(mul.outputs[2], b.inputs["Base Color"])
    elif mottled:
        no = n.new("ShaderNodeTexNoise")
        no.inputs["Scale"].default_value = scale2
        no.inputs["Detail"].default_value = 8
        l.new(tc.outputs["Object"], no.inputs["Vector"])
        hs = n.new("ShaderNodeHueSaturation")
        hs.inputs["Color"].default_value = srgb(color)
        mr = n.new("ShaderNodeMapRange")
        mr.inputs["To Min"].default_value = 1 - mottled
        mr.inputs["To Max"].default_value = 1 + mottled
        l.new(no.outputs[0], mr.inputs[0])
        l.new(mr.outputs[0], hs.inputs["Value"])
        l.new(hs.outputs[0], b.inputs["Base Color"])
    last = None
    if bump:
        no = n.new("ShaderNodeTexNoise")
        no.inputs["Scale"].default_value = scale
        no.inputs["Detail"].default_value = detail
        l.new(tc.outputs["Object"], no.inputs["Vector"])
        bp = n.new("ShaderNodeBump")
        bp.inputs["Strength"].default_value = bump
        bp.inputs["Distance"].default_value = 0.002
        l.new(no.outputs[0], bp.inputs["Height"])
        last = bp
    if bump2:
        no = n.new("ShaderNodeTexNoise")
        no.inputs["Scale"].default_value = scale2
        no.inputs["Detail"].default_value = 4
        l.new(tc.outputs["Object"], no.inputs["Vector"])
        bp = n.new("ShaderNodeBump")
        bp.inputs["Strength"].default_value = bump2
        bp.inputs["Distance"].default_value = 0.02
        l.new(no.outputs[0], bp.inputs["Height"])
        if last:
            l.new(last.outputs[0], bp.inputs["Normal"])
        last = bp
    if last:
        l.new(last.outputs[0], b.inputs["Normal"])
    return m


def plaster(name, lo="#c39c6b", mid="#d8b688", hi="#e8cfa6", streaks=0.16, cracks=0.5, grit=1.0):
    """Mud plaster laid by hand: uneven colour, straw flecks, trowel marks, fine cracks, weather streaks, dust at the foot.
    Laid out in world space, so every wall in a scene differs."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    n, l = nt.nodes, nt.links
    b = n["Principled BSDF"]
    b.inputs["Roughness"].default_value = 0.96
    b.inputs["Specular IOR Level"].default_value = 0.04
    pos = n.new("ShaderNodeNewGeometry").outputs["Position"]

    def noise(scale=(1, 1, 1), detail=6, rough=0.55, distort=0.0):
        mp = n.new("ShaderNodeMapping")
        mp.inputs["Scale"].default_value = scale
        l.new(pos, mp.inputs[0])
        t = n.new("ShaderNodeTexNoise")
        t.inputs["Scale"].default_value = 1
        t.inputs["Detail"].default_value = detail
        t.inputs["Roughness"].default_value = rough
        t.inputs["Distortion"].default_value = distort
        l.new(mp.outputs[0], t.inputs["Vector"])
        return t.outputs[0]

    def span(v, a, z, lo_=0.0, hi_=1.0):
        q = n.new("ShaderNodeMapRange")
        l.new(v, q.inputs[0])
        for k, x in zip(("From Min", "From Max", "To Min", "To Max"), (a, z, lo_, hi_)):
            q.inputs[k].default_value = x
        return q.outputs[0]

    def mul(col, fac_value):
        h = n.new("ShaderNodeHueSaturation")
        l.new(col, h.inputs["Color"])
        l.new(fac_value, h.inputs["Value"])
        return h.outputs[0]

    ramp = n.new("ShaderNodeValToRGB")
    e = ramp.color_ramp.elements
    e[0].position, e[0].color = 0.30, srgb(lo)
    e[1].position, e[1].color = 0.72, srgb(hi)
    k = e.new(0.5)
    k.color = srgb(mid)
    l.new(noise((0.55, 0.55, 0.75), 9, 0.62, 0.6), ramp.inputs[0])
    col = ramp.outputs[0]
    col = mul(col, span(noise((9, 9, 11), 8, 0.7), 0.3, 0.7, 0.93, 1.07))
    col = mul(col, span(noise((70, 70, 16), 3, 0.6, 1.5), 0.60, 0.70, 1.0, 0.86))
    col = mul(col, span(noise((22, 22, 95), 3, 0.6, 1.5), 0.63, 0.72, 1.0, 1.16))
    if streaks:
        col = mul(col, span(noise((3.4, 3.4, 0.22), 6, 0.6, 0.4), 0.42, 0.68, 1.0, 1 - streaks))
    sep = n.new("ShaderNodeSeparateXYZ")
    l.new(pos, sep.inputs[0])
    col = mul(col, span(sep.outputs[2], 0.0, 0.85, 0.84, 1.0))
    l.new(col, b.inputs["Base Color"])
    vo = n.new("ShaderNodeTexVoronoi")
    vo.feature = "DISTANCE_TO_EDGE"
    vo.inputs["Scale"].default_value = 1.15
    wob = n.new("ShaderNodeMix")
    wob.data_type = "VECTOR"
    wob.inputs["Factor"].default_value = 0.16
    tn = n.new("ShaderNodeTexNoise")
    tn.inputs["Scale"].default_value = 2.4
    tn.inputs["Detail"].default_value = 8
    l.new(pos, tn.inputs["Vector"])
    l.new(pos, wob.inputs[4])
    l.new(tn.outputs[1], wob.inputs[5])
    l.new(wob.outputs[1], vo.inputs["Vector"])
    last = None
    for h, dist, st in (
        (noise((1.7, 1.7, 2.1), 5, 0.5), 0.10, 0.6),
        (noise((3.2, 3.2, 10.0), 6, 0.6, 0.8), 0.030, 0.6),
        (noise((26, 26, 26), 8, 0.7), 0.010, 0.75 * grit),
        (noise((110, 110, 110), 4, 0.7), 0.004, 0.8 * grit),
        (span(vo.outputs[0], 0.0, 0.007), 0.006, cracks * 0.8),
    ):
        bp = n.new("ShaderNodeBump")
        bp.inputs["Strength"].default_value = st
        bp.inputs["Distance"].default_value = dist
        l.new(h, bp.inputs["Height"])
        if last:
            l.new(last.outputs[0], bp.inputs["Normal"])
        last = bp
    l.new(last.outputs[0], b.inputs["Normal"])
    return m


def handmade(o, voxel=0.03, amp=0.06, fine=0.014):
    """Turns a sharp shape into one built by hand: rounded, slightly swollen edges and faces."""
    bpy.context.view_layer.objects.active = o
    for x in bpy.data.objects:
        x.select_set(x == o)
    if o.type == "CURVE":
        bpy.ops.object.convert(target="MESH")
        o = bpy.context.object
    w = o.modifiers.new("w", "WELD")
    w.merge_threshold = 0.002
    r = o.modifiers.new("r", "REMESH")
    r.mode = "VOXEL"
    r.voxel_size = voxel
    r.use_smooth_shade = True
    s = o.modifiers.new("s", "SMOOTH")
    s.factor, s.iterations = 0.5, 3
    for size, strength in ((0.75, amp), (0.16, fine)):
        t = bpy.data.textures.new("c", "CLOUDS")
        t.noise_scale = size
        t.noise_depth = 3
        d = o.modifiers.new("d", "DISPLACE")
        d.texture = t
        d.texture_coords = "GLOBAL"
        d.strength = strength
        d.mid_level = 0.5
    return o


def lay(size, loc, rz, over=None):
    """Where a stiff sheet rests: flat on the table, or with its far edge lifted onto the sheet it overlaps.
    over=(height, distance): height of the edge it rests on, and how far that edge is from its own near edge.
    Returns centre, rotation (degrees) and the face normal."""
    t = math.asin(over[0] / over[1]) if over else 0.0
    z = size[2] / 2 + math.sin(t) * size[1] / 2
    r = math.radians(rz)
    nrm = Vector((math.sin(r) * math.sin(t), -math.cos(r) * math.sin(t), math.cos(t)))
    return Vector((loc[0], loc[1], z)), (math.degrees(t), 0, rz), nrm


def plane(name, sx, sy, loc=(0, 0, 0), rot=(0, 0, 0), m=None, sub=1):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=sub, y_subdivisions=sub, size=1, location=loc, rotation=rot)
    o = bpy.context.object
    o.name = name
    o.scale = (sx, sy, 1)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if m:
        o.data.materials.append(m)
    return o


def paper(name, m, w=2.1, h=2.97, loc=(0, 0, 0), rz=0.0, curl=0.0, thick=0.004, seed=0, wave=0.0, lift=None):
    """A sheet lying flat. curl lifts the far corner; wave gives the faint unevenness of real paper."""
    o = plane(name, w, h, (0, 0, 0), m=m, sub=80)
    rnd = random.Random(seed)
    ax, ay, ph = rnd.uniform(0.8, 1.6), rnd.uniform(0.6, 1.4), rnd.uniform(0, 6)
    for v in o.data.vertices:
        x, y = v.co.x / w, v.co.y / h
        z = wave * (math.sin(ax * 3 * x + ph) + math.cos(ay * 3 * y + ph * 1.7))
        if curl:
            d = max(0, (x * (lift or (1, 1))[0] + y * (lift or (1, 1))[1]) - 0.35)
            z += curl * d * d
        v.co.z += z
    for p in o.data.polygons:
        p.use_smooth = True
    s = o.modifiers.new("s", "SOLIDIFY")
    s.thickness = thick
    s.offset = 1
    o.location = loc
    o.rotation_euler[2] = math.radians(rz)
    return o


def slab(name, size, loc, m, bevel=0.01, rot=(0, 0, 0), seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=[math.radians(a) for a in rot])
    o = bpy.context.object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    b = o.modifiers.new("b", "BEVEL")
    b.width = bevel
    b.segments = seg
    if m:
        o.data.materials.append(m)
    for p in o.data.polygons:
        p.use_smooth = True
    return o


def mark(size, depth, m, loc=(0, 0, 0), rot=(0, 0, 0), bevel=0.0):
    """The logo's own path, imported from the brand SVG and given thickness."""
    before = set(bpy.data.objects)
    bpy.ops.import_curve.svg(filepath=SVG)
    o = [x for x in bpy.data.objects if x not in before][0]
    bpy.context.view_layer.objects.active = o
    for x in bpy.data.objects:
        x.select_set(x == o)
    c = o.data
    c.dimensions = "2D"
    c.fill_mode = "BOTH"
    c.resolution_u = 24
    bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="BOUNDS")
    k = size / o.dimensions.x
    c.extrude = depth / 2 / k
    c.bevel_depth = bevel / k
    c.bevel_resolution = 4
    o.scale = (k, k, k)
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    o.data.materials.clear()
    o.data.materials.append(m)
    return o


def sun(direction, strength=4.0, angle=0.55, color="#fff1dd"):
    """direction: where the light comes FROM."""
    d = bpy.data.lights.new("sun", "SUN")
    d.energy = strength
    d.angle = math.radians(angle)
    d.color = srgb(color)[:3]
    o = bpy.data.objects.new("sun", d)
    bpy.context.collection.objects.link(o)
    o.rotation_euler = Vector(direction).to_track_quat("Z", "Y").to_euler()
    return o


def screen(direction, dist=7.0, cell=0.9, hole=0.36, size=60, roll=0.0, offset=(0, 0), stretch=1.35, soft=0.02,
           window=None, feather=0.5, holes=None):
    """The Najdi-style screen: diamond openings between the sun and the scene, so sunlight lands as diamonds.
    The pattern is laid out in ground coordinates (z=0), so patches can be placed. window=(x0,x1,y0,y1) keeps the
    light inside a rectangle of the ground. stretch lengthens the diamonds along the sun, as a low sun does."""
    d = Vector(direction).normalized()
    m = bpy.data.materials.new("screen")
    m.use_nodes = True
    nt = m.node_tree
    n, l = nt.nodes, nt.links
    out = n["Material Output"]

    def M(op, a, b=0.0):
        x = n.new("ShaderNodeMath")
        x.operation = op
        for i, v in enumerate((a, b)):
            if isinstance(v, (int, float)):
                x.inputs[i].default_value = v
            else:
                l.new(v, x.inputs[i])
        return x.outputs[0]

    geo = n.new("ShaderNodeNewGeometry")
    sep = n.new("ShaderNodeSeparateXYZ")
    l.new(geo.outputs["Position"], sep.inputs[0])
    t = M("DIVIDE", sep.outputs[2], d.z)
    gx = M("SUBTRACT", sep.outputs[0], M("MULTIPLY", t, d.x))
    gy = M("SUBTRACT", sep.outputs[1], M("MULTIPLY", t, d.y))
    az = math.atan2(d.y, d.x)
    ca, sa = math.cos(az), math.sin(az)
    al = M("DIVIDE", M("ADD", M("MULTIPLY", gx, ca), M("MULTIPLY", gy, sa)), stretch)
    ac = M("SUBTRACT", M("MULTIPLY", gy, ca), M("MULTIPLY", gx, sa))
    r = math.radians(roll)
    u = M("ADD", M("MULTIPLY", al, math.cos(r)), M("MULTIPLY", ac, math.sin(r)))
    v = M("SUBTRACT", M("MULTIPLY", ac, math.cos(r)), M("MULTIPLY", al, math.sin(r)))

    def axis(o, off):
        return M("ABSOLUTE", M("SUBTRACT", M("FRACT", M("ADD", M("DIVIDE", o, cell), off + 100.5)), 0.5))

    s = M("ADD", axis(u, offset[0]), axis(v, offset[1]))
    mr = n.new("ShaderNodeMapRange")
    l.new(s, mr.inputs[0])
    mr.inputs["From Min"].default_value = hole - soft
    mr.inputs["From Max"].default_value = hole + soft
    block = mr.outputs[0]
    if window:
        def ramp(o, a, b):
            q = n.new("ShaderNodeMapRange")
            l.new(o, q.inputs[0])
            q.inputs["From Min"].default_value = a
            q.inputs["From Max"].default_value = b
            return q.outputs[0]
        x0, x1, y0, y1 = window
        for o, a, b in ((gx, x0, x0 - feather), (gx, x1, x1 + feather), (gy, y0, y0 - feather), (gy, y1, y1 + feather)):
            block = M("MAXIMUM", block, ramp(o, a, b))
    mix = n.new("ShaderNodeMixShader")
    tr = n.new("ShaderNodeBsdfTransparent")
    df = n.new("ShaderNodeBsdfDiffuse")
    df.inputs[0].default_value = (0, 0, 0, 1)
    l.new(block, mix.inputs[0])
    l.new(tr.outputs[0], mix.inputs[1])
    l.new(df.outputs[0], mix.inputs[2])
    l.new(mix.outputs[0], out.inputs[0])
    o = plane("screen", size, size, m=m)
    o.location = d * dist
    o.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
    for a in ("visible_camera", "visible_diffuse", "visible_glossy", "visible_transmission"):
        setattr(o, a, False)
    return o


def area(loc, target, size=3, energy=100, color="#ffffff"):
    d = bpy.data.lights.new("area", "AREA")
    d.energy = energy
    d.size = size
    d.color = srgb(color)[:3]
    o = bpy.data.objects.new("area", d)
    bpy.context.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(loc) - Vector(target)).to_track_quat("Z", "Y").to_euler()
    return o


def camera(loc, target, lens=70, fstop=None, focus=None, shift=(0, 0), roll=0):
    d = bpy.data.cameras.new("cam")
    d.lens = lens
    d.shift_x, d.shift_y = shift
    o = bpy.data.objects.new("cam", d)
    bpy.context.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(loc) - Vector(target)).to_track_quat("Z", "Y").to_euler()
    if roll:
        o.rotation_euler.rotate_axis("Z", math.radians(roll))
    if fstop:
        d.dof.use_dof = True
        d.dof.aperture_fstop = fstop
        d.dof.focus_distance = (Vector(focus or target) - Vector(loc)).length
    bpy.context.scene.camera = o
    return o


def render(name, w, h, samples=64, pct=100, exposure=0.0, threads=0):
    s = bpy.context.scene
    s.render.resolution_x, s.render.resolution_y = w, h
    s.render.resolution_percentage = pct
    s.cycles.samples = samples
    s.cycles.use_adaptive_sampling = True
    s.cycles.adaptive_threshold = 0.02
    s.cycles.use_denoising = True
    s.cycles.denoiser = "OPENIMAGEDENOISE"
    s.cycles.max_bounces = 6
    s.view_settings.exposure = exposure
    if threads:
        s.render.threads_mode = "FIXED"
        s.render.threads = threads
    s.render.image_settings.file_format = "PNG"
    s.render.filepath = f"{ART}/render/{name}.png"
    bpy.ops.render.render(write_still=True)
