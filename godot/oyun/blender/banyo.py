# Banyo bölümü (kullanıcının referans görseline göre): sahneyi kurar, ışığı dokulara pişirir, çarpışma kutularını yazar.
#   python -I banyo.py <godot/oyun/stages/banyo>          pişir + dışa aktar
#   ONIZLEME=<png> python -I banyo.py <klasör>            yalnız oyun kamerasından Cycles önizlemesi
# Ölçüler Godot koordinatıdır: x sağa, y yukarı, z kameraya doğru (Blender'da x, -z, y).
import bpy, bmesh, math, os, sys, json, random
from mathutils import Vector, noise

OUT = sys.argv[-1]; os.makedirs(OUT, exist_ok=True); random.seed(12)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
SOLIDS = []
def V(x, y, z): return Vector((x, -z, y))
def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]

# ---------- malzemeler ----------
MATS = {}
def mat(color, rough=.7, emit=0.0, var=0.0, scale=3.0, bump=0.0):
    key = (color, rough, emit, var, scale, bump)
    if key in MATS: return MATS[key]
    m = bpy.data.materials.new("m%d" % len(MATS)); m.use_nodes = True; nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(color); b.inputs["Roughness"].default_value = rough
    if emit: b.inputs["Emission Color"].default_value = lin(color); b.inputs["Emission Strength"].default_value = emit
    if var or bump:
        geo = nt.nodes.new("ShaderNodeNewGeometry")
        tx = nt.nodes.new("ShaderNodeTexNoise"); tx.inputs["Scale"].default_value = scale; tx.inputs["Detail"].default_value = 3
        nt.links.new(geo.outputs["Position"], tx.inputs["Vector"])
    if var:   # el boyaması gibi ton oynaması
        ramp = nt.nodes.new("ShaderNodeValToRGB"); c = lin(color)
        ramp.color_ramp.elements[0].position = .35; ramp.color_ramp.elements[0].color = [v * (1 - var) for v in c[:3]] + [1]
        ramp.color_ramp.elements[1].position = .68; ramp.color_ramp.elements[1].color = [min(1, v * (1 + var) + var * .03) for v in c[:3]] + [1]
        nt.links.new(tx.outputs["Fac"], ramp.inputs["Fac"]); nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    if bump:
        bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump; bp.inputs["Distance"].default_value = .08
        nt.links.new(tx.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    MATS[key] = m; return m

# dünya konumuna göre kare fayans: her fayansın tonu ayrı, derz açık renk
def tiles(name, shades, grout, size, axis):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; bsdf = nt.nodes["Principled BSDF"]
    N = nt.nodes.new
    def math_(op, a, b=None):
        n = N("ShaderNodeMath"); n.operation = op
        for i, v in enumerate([a, b]):
            if v is None: continue
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: nt.links.new(v, n.inputs[i])
        return n.outputs[0]
    geo = N("ShaderNodeNewGeometry"); sep = N("ShaderNodeSeparateXYZ"); nt.links.new(geo.outputs["Position"], sep.inputs[0])
    if axis == "floor": u, v = sep.outputs["X"], sep.outputs["Y"]
    else: u, v = math_("ADD", sep.outputs["X"], sep.outputs["Y"]), sep.outputs["Z"]
    u, v = math_("DIVIDE", u, size), math_("DIVIDE", v, size)
    fu, fv = math_("FRACT", u), math_("FRACT", v)
    edge = math_("MINIMUM", math_("MINIMUM", fu, math_("SUBTRACT", 1.0, fu)), math_("MINIMUM", fv, math_("SUBTRACT", 1.0, fv)))
    comb = N("ShaderNodeCombineXYZ"); nt.links.new(math_("FLOOR", u), comb.inputs["X"]); nt.links.new(math_("FLOOR", v), comb.inputs["Y"])
    wn = N("ShaderNodeTexWhiteNoise"); wn.noise_dimensions = "3D"; nt.links.new(comb.outputs[0], wn.inputs["Vector"])
    ramp = N("ShaderNodeValToRGB"); ramp.color_ramp.interpolation = "CONSTANT"
    el = ramp.color_ramp.elements
    while len(el) < len(shades): el.new(.5)
    for i, c in enumerate(shades): el[i].position = i / len(shades); el[i].color = lin(c)
    nt.links.new(wn.outputs["Value"], ramp.inputs["Fac"])
    # fayans içi parlaklık lekeleri (sır yansıması gibi)
    nz = N("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 1.6; nz.inputs["Detail"].default_value = 2; nt.links.new(geo.outputs["Position"], nz.inputs["Vector"])
    gl = N("ShaderNodeMix"); gl.data_type = "RGBA"; gl.blend_type = "OVERLAY"; nt.links.new(nz.outputs["Fac"], gl.inputs["B"]); nt.links.new(ramp.outputs["Color"], gl.inputs["A"]); gl.inputs["Factor"].default_value = .55
    mix = N("ShaderNodeMix"); mix.data_type = "RGBA"
    nt.links.new(math_("LESS_THAN", edge, .035), mix.inputs["Factor"]); nt.links.new(gl.outputs["Result"], mix.inputs["A"]); mix.inputs["B"].default_value = lin(grout)
    nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
    bp = N("ShaderNodeBump"); bp.inputs["Strength"].default_value = .7; bp.inputs["Distance"].default_value = .05
    nt.links.new(math_("MINIMUM", edge, .09), bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], bsdf.inputs["Normal"])
    bsdf.inputs["Roughness"].default_value = .3
    return m

def image_mat(name, path, rough=.8):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    t = nt.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(path)
    nt.links.new(t.outputs["Color"], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough
    return m

# çiçekli kumaş dokuları (perde, çanta, iç çamaşırı)
from PIL import Image, ImageDraw
def pattern(name, ground, flower, core, leaf, n, r, dots=False):
    im = Image.new("RGB", (512, 512), ground); d = ImageDraw.Draw(im); rg = random.Random(name)
    cells = int(n ** .5)
    for i in range(cells):
        for j in range(cells):
            x = (i + .5 + rg.uniform(-.25, .25) + (j % 2) * .5) * 512 / cells; y = (j + .5 + rg.uniform(-.25, .25)) * 512 / cells
            for ox in (-512, 0, 512):
                if not dots:
                    for a in (rg.uniform(0, 6), rg.uniform(0, 6)):
                        d.line([(x + ox, y), (x + ox + math.cos(a) * r * 2, y + math.sin(a) * r * 2)], fill=leaf, width=max(2, r // 6))
                        ex, ey = x + ox + math.cos(a) * r * 1.8, y + math.sin(a) * r * 1.8
                        d.ellipse([ex - r * .45, ey - r * .25, ex + r * .45, ey + r * .25], fill=leaf)
                    for k in range(5):
                        a = k * math.tau / 5 + rg.random() * .3
                        px, py = x + ox + math.cos(a) * r * .65, y + math.sin(a) * r * .65
                        d.ellipse([px - r * .55, py - r * .55, px + r * .55, py + r * .55], fill=flower)
                d.ellipse([x + ox - r * .35, y - r * .35, x + ox + r * .35, y + r * .35], fill=core)
    p = os.path.join(bpy.app.tempdir, name + ".png"); im.save(p); return image_mat(name, p)

# ---------- şekiller ----------
def obj(name, bm, m, grp, smooth=True):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); scene.collection.objects.link(o)
    me.materials.append(mat(m) if isinstance(m, str) else m); o["grp"] = grp
    if smooth:
        for p in me.polygons: p.use_smooth = True
    return o

def box(x0, x1, y0, y1, z0, z1, m, grp="esya", bevel=.08, solid=False, rot=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); size = Vector((x1 - x0, z1 - z0, y1 - y0))
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    b = min(bevel, min(size) * .45)
    if b > .004: bmesh.ops.bevel(bm, geom=list(bm.edges), offset=b, segments=3, affect="EDGES", profile=.6, clamp_overlap=True)
    o = obj("box", bm, m, grp, False); o.location = V((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
    if rot: o.rotation_euler.z = rot
    if solid: SOLIDS.append([x0, x1, y0, y1, z0, z1])
    return o
def solid(x0, x1, y0, y1, z0, z1): SOLIDS.append([x0, x1, y0, y1, z0, z1])

# döndürerek yapılan biçimler: profile = [(yarıçap, y)], sx/sz ile ovalleştirilir
def lathe(x, z, profile, m, grp="esya", seg=28, sx=1.0, sz=1.0, rot=0.0):
    bm = bmesh.new(); rings = []
    for r, y in profile:
        rings.append([bm.verts.new((math.cos(a) * r * sx, -math.sin(a) * r * sz, y)) for a in [i * math.tau / seg for i in range(seg)]])
    for a, b in zip(rings, rings[1:]):
        for i in range(seg): bm.faces.new((a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = obj("lathe", bm, m, grp); o.location = V(x, 0, z); o.rotation_euler.z = rot; return o

def ball(x, y, z, r, m, grp="ufak", s=(1, 1, 1), sub=2):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    o = obj("ball", bm, m, grp); o.location = V(x, y, z); o.scale = (s[0], s[2], s[1]); return o

def tube(pts, r, m, grp="esya", res=6, closed=False):
    cu = bpy.data.curves.new("t", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = r; cu.bevel_resolution = 3; cu.resolution_u = res; cu.use_fill_caps = True
    sp = cu.splines.new("BEZIER"); sp.bezier_points.add(len(pts) - 1)
    for p, c in zip(sp.bezier_points, pts):
        p.co = V(*c); p.handle_left_type = p.handle_right_type = "AUTO"
    sp.use_cyclic_u = closed
    o = bpy.data.objects.new("tube", cu); scene.collection.objects.link(o); cu.materials.append(mat(m) if isinstance(m, str) else m); o["grp"] = grp
    return o

def ring(x, y, z, R, r, m, grp="ufak", axis="y"):
    pts = []
    for i in range(10):
        a = i * math.tau / 10; c, s = math.cos(a) * R, math.sin(a) * R
        pts.append((x + c, y, z + s) if axis == "y" else ((x + c, y + s, z) if axis == "z" else (x, y + s, z + c)))
    return tube(pts, r, m, grp, 4, True)

# kumaş: f(u, v) -> (x, y, z); kalınlık verilir, UV atanır
def sheet(f, nu, nv, m, grp="ufak", thick=.06, uvs=1.0, keep=None):
    bm = bmesh.new(); uv = bm.loops.layers.uv.new("UVMap")
    grid = [[bm.verts.new(V(*f(i / nu, j / nv))) for j in range(nv + 1)] for i in range(nu + 1)]
    for i in range(nu):
        for j in range(nv):
            if keep and not keep((i + .5) / nu, (j + .5) / nv): continue
            fc = bm.faces.new((grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]))
            for l, (a, b) in zip(fc.loops, [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]): l[uv].uv = (a / nu * uvs, b / nv * uvs)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context="VERTS")
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = obj("sheet", bm, m, grp)
    if thick:
        mod = o.modifiers.new("s", "SOLIDIFY"); mod.thickness = thick; mod.offset = 0
    return o
def nz(a, b, c=0.0): return noise.noise(Vector((a, b, c)))

# yere atılmış giysi: kırışık, düzensiz kenarlı yığın
def cloth(x, z, w, d, m, h=.35, rot=0.0, y=.04, seed=1, grp="ufak", uvs=1.0):
    ca, sa = math.cos(rot), math.sin(rot)
    def f(u, v):
        a, b = (u - .5) * 2, (v - .5) * 2
        r = 1 + .22 * nz(a * 1.7 + seed, b * 1.7)
        px, pz = a * w / 2 * r * (1 - .18 * b * b), b * d / 2 * r * (1 - .18 * a * a)
        fold = max(0, 1 - (a * a + b * b) * .55)
        py = y + fold * h * (.55 + .9 * abs(nz(a * 2.6 + seed * 3, b * 2.6))) + .05 * nz(a * 7, b * 7 + seed)
        return (x + px * ca - pz * sa, py, z + px * sa + pz * ca)
    return sheet(f, 18, 18, m, grp, .07, uvs)

# askıdan/kenardan sarkan havlu: düzlem "x" (yan duvar) ya da "z" (ön yüz)
def drape(x, y, z, w, drop, m, face="z", out=.12, seed=2, grp="ufak"):
    def f(u, v):
        a = (u - .5) * w * (1 + .16 * v); down = v * drop
        wav = math.sin(u * math.pi * 4 + seed) * .09 * (.3 + v) + nz(u * 4 + seed, v * 3) * .06
        dy = y - down + (nz(u * 3, seed) * .12 if v > .95 else 0)
        o = out * (1 - v * .3) + wav
        return (x + a, dy, z + o) if face == "z" else ((x + o, dy, z + a) if face == "x" else (x - o, dy, z + a))
    return sheet(f, 16, 18, m, grp, .1)

def bottle(x, y, z, h, r, color, cap="#f4e6d8", grp="ufak"):
    lathe(x, z, [(0.001, y), (r, y + .02), (r, y + h * .68), (r * .42, y + h * .82), (r * .42, y + h * .86)], mat(color, .25), grp, 14)
    lathe(x, z, [(r * .5, y + h * .85), (r * .5, y + h), (.001, y + h + .01)], mat(cap, .4), grp, 12)

def leafy(x, y, z, n, spread, size, colors=("#4f8a3a", "#6fa843", "#3d7032"), grp="ufak"):
    for i in range(n):
        a, b = random.uniform(0, math.tau), random.uniform(0, 1)
        o = ball(x + math.cos(a) * spread * b, y + random.uniform(-.2, .55) * spread * 1.4, z + math.sin(a) * spread * b * .7, size * random.uniform(.7, 1.3), mat(random.choice(colors), .5), grp, (1, .22, .65), 1)
        o.rotation_euler = (random.uniform(-.7, .7), random.uniform(-.7, .7), random.uniform(0, math.tau))

def vine(pts, color="#3d7032", leaf=.17):
    tube(pts, .025, color, "ufak", 5)
    for a, b in zip(pts, pts[1:]):
        for k in range(4):
            t = (k + .5) / 4; p = [a[i] + (b[i] - a[i]) * t + random.uniform(-.14, .14) for i in range(3)]
            o = ball(p[0], p[1], p[2], leaf * random.uniform(.7, 1.25), mat(random.choice(["#4f8a3a", "#6fa843"]), .5), "ufak", (1, .2, .7), 1)
            o.rotation_euler = (random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(0, 6))

def wicker(x, z, r0, r1, y0, y1, grp="esya"):
    lathe(x, z, [(.001, y0), (r0, y0), (r1, y1), (r1 - .12, y1), (r0 - .12, y0 + .15), (.001, y0 + .15)], mat("#9a6432", .7, var=.35, scale=9), grp, 30)
    n = max(3, int((y1 - y0) / .26))
    for i in range(n):
        y = y0 + (i + .5) * (y1 - y0) / n; r = r0 + (r1 - r0) * (i + .5) / n
        ring(x, y, z, r + .02, .07, mat("#b57c42", .6, var=.3, scale=12), grp)
    ring(x, y1, z, r1 - .03, .15, mat("#a06a36", .6, var=.3, scale=10), grp)
    for i in range(int(r1 * 12)):
        a = i * math.tau / int(r1 * 12)
        tube([(x + math.cos(a) * (r0 + .05), y0, z + math.sin(a) * (r0 + .05)), (x + math.cos(a) * (r1 + .05), y1, z + math.sin(a) * (r1 + .05))], .05, "#8a5628", grp, 2)

# ---------- renkler ----------
WOOD = mat("#a9562f", .45, var=.22, scale=1.8)
WOOD2 = mat("#c4704a", .4, var=.12, scale=2.5)
SALMON = mat("#d9705a", .4, var=.08, scale=2)
BRASS = mat("#c8953f", .22, var=.15, scale=6)
CERAMIC = mat("#f3dcc4", .12, var=.04, scale=1.2)
CORAL = mat("#e06a52", .95, var=.22, scale=14, bump=1.0)
PINK = mat("#f2b6b0", .95, var=.14, scale=13, bump=.9)
MINT = mat("#a9cfc0", .95, var=.14, scale=13, bump=.9)
GREEN = mat("#4f7a52", .95, var=.2, scale=9, bump=.7)
CREAM = mat("#f4d9c8", .95, var=.1, scale=8, bump=.5)
PURPLE = mat("#a878b8", .95, var=.18, scale=15, bump=.9)
MAUVE = mat("#c77ba6", .7, var=.12, scale=10, bump=.4)
DENIM = mat("#46608a", .95, var=.25, scale=20, bump=.8)
YELLOW = mat("#e0a63c", .95, var=.18, scale=14, bump=.9)
curtain = pattern("perde", "#f6dcc4", "#e8684e", "#f6c35a", "#7a9a6a", 9, 48)
bagfab = pattern("canta", "#f0b0a8", "#fbe6dc", "#e0604e", "#c98a80", 36, 16)
dotfab = pattern("puan", "#f6bfae", "#e86a5a", "#e86a5a", "#e86a5a", 49, 20, dots=True)

# ---------- kabuk ----------
floor = tiles("zemin", ["#5f9288", "#6fa398", "#82ab9c", "#557f7a", "#90b4a2"], "#d9c3a0", 1.15, "floor")
wall = tiles("duvar", ["#4f8580", "#5f958c", "#6b9e95", "#457670", "#79a89c"], "#cdb893", .98, "wall")
box(-9.4, 9.4, -.5, 0, -9.4, 9.0, floor, "kabuk", .02); solid(-12, 12, -1, 0, -10, 11)
box(-9.4, 9.4, 0, 9.6, -9.4, -9, wall, "kabuk", .02); solid(-12, 12, 0, 14, -10, -9)
box(-9.4, -9, 0, 9.6, -9, 9, wall, "kabuk", .02); solid(-10, -9, 0, 14, -10, 11)
box(9, 9.4, 0, 9.6, -9, 9, wall, "kabuk", .02); solid(9, 10, 0, 14, -10, 11)
for a in [(-9.45, 9.45, -9.45, -8.92), (-9.45, -8.92, -9, 9.05), (8.92, 9.45, -9, 9.05)]:   # üst pervaz
    box(a[0], a[1], 9.55, 9.95, a[2], a[3], mat("#e9b79a", .8), "kabuk", .1)
# ön taraf: alçak kesit duvar ve kapı kasası (bebek evi gibi)
for x0, x1 in [(-9.4, -1.85), (1.85, 9.4)]:
    box(x0, x1, 0, .8, 8.6, 9.0, wall, "kabuk", .02); box(x0, x1, .8, 1.05, 8.55, 9.05, mat("#e9b79a", .7), "kabuk", .08)
for x in (-1.75, 1.75): box(x - .14, x + .14, 0, 2.85, 8.5, 9.1, SALMON, "kabuk", .06)
box(-1.6, 1.6, 0, .05, 8.4, 9.8, mat("#8a5a44", .9), "kabuk", .02)
solid(-12, -1.9, 0, 14, 8.6, 11); solid(1.9, 12, 0, 14, 8.6, 11); solid(-2, 2, 0, 14, 10.2, 11.5)

# ---------- küvet ----------
TX, TZ, TL = -5.35, -2.85, 4.65   # merkez ve yarı boy
def stadium(y, w, l, n=14):
    pts = []
    s = l - w
    for i in range(n + 1):
        a = math.pi * i / n; pts.append((TX + math.cos(a) * w, y, TZ + s + math.sin(a) * w * 1.0))
    for i in range(n + 1):
        a = math.pi + math.pi * i / n; pts.append((TX + math.cos(a) * w, y, TZ - s + math.sin(a) * w * 1.0))
    return pts
def shell(prof, m, grp="esya"):
    bm = bmesh.new(); rings = [[bm.verts.new(V(*p)) for p in stadium(y, w, l)] for y, w, l in prof]
    n = len(rings[0])
    for a, b in zip(rings, rings[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(rings[0]); bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return obj("kuvet", bm, m, grp)
shell([(.62, 1.2, 3.6), (.75, 1.75, 4.15), (1.25, 2.12, 4.48), (2.0, 2.26, 4.6), (2.48, 2.24, 4.6), (2.62, 2.42, 4.76), (2.8, 2.36, 4.72), (2.8, 2.12, 4.48),
       (2.55, 2.0, 4.36), (1.7, 1.86, 4.18), (1.05, 1.6, 3.85), (.92, 1.2, 3.4)], CERAMIC)
for sx in (-1, 1):
    for sz in (-1, 1):   # pençe ayaklar
        x, z = TX + sx * 1.45, TZ + sz * 3.2
        tube([(x, 1.15, z), (x + sx * .38, .75, z + sz * .15), (x + sx * .22, .32, z + sz * .1), (x + sx * .48, .14, z + sz * .2)], .2, BRASS)
        ball(x + sx * .5, .17, z + sz * .22, .24, BRASS, "esya", (1.1, .75, 1.1))
for x0, x1, z0, z1 in [(-7.75, -7.2, -6.9, 1.2), (-3.5, -2.95, -6.9, 1.2), (-7.4, -3.3, -7.5, -6.7), (-7.4, -3.3, 1.0, 1.8)]:
    solid(x0, x1, 0, 2.8, z0, z1)
solid(-7.6, -3.1, 0, .9, -7.3, 1.6)
lathe(TX, -2.4, [(.001, .93), (.34, .93), (.36, .95), (.26, .97), (.001, .97)], mat("#8a8f99", .25))   # gider
# musluk ve duş
for dx in (-.55, .55):
    tube([(TX + dx, 2.7, -7.42), (TX + dx, 3.5, -7.42), (TX + dx * .4, 3.75, -7.2)], .13, BRASS)
    for k in range(4):
        a = k * math.tau / 4
        tube([(TX + dx, 3.55, -7.42), (TX + dx + math.cos(a) * .3, 3.55 + math.sin(a) * .3, -7.42)], .06, BRASS)
tube([(TX - .55, 3.0, -7.42), (TX + .55, 3.0, -7.42)], .09, BRASS)
tube([(TX, 3.0, -7.42), (TX, 3.55, -7.2), (TX, 3.4, -6.6), (TX, 3.05, -6.55)], .14, BRASS)
tube([(TX - 1.4, 2.8, -7.2), (-8.0, 5.0, -8.6), (-8.2, 7.4, -8.6), (-7.3, 7.7, -7.6), (-6.4, 7.4, -6.6)], .11, BRASS)
lathe(-6.4, -6.6, [(.12, 7.4), (.24, 7.25), (.7, 6.85), (.72, 6.75), (.001, 6.75)], BRASS)
# perde borusu (kavisli) ve perde
ROD = [(-9.0, 7.95, 1.2), (-5.6, 8.0, .9), (-3.1, 8.05, -1.6), (-2.9, 8.05, -5.5), (-3.6, 8.1, -9.0)]
tube(ROD, .11, BRASS, "esya", 16)
def rod_at(t):
    k = min(int(t * (len(ROD) - 1)), len(ROD) - 2); f = t * (len(ROD) - 1) - k
    return [ROD[k][i] + (ROD[k + 1][i] - ROD[k][i]) * f for i in range(3)]
def curtain_f(u, v):
    p = rod_at(.03 + u * .27); wave = math.sin(u * math.pi * 15) * (.28 + .12 * v)
    gather = 1 - .5 * math.exp(-((v - .72) / .13) ** 2)      # ortadan bağlanmış
    x0, z0 = rod_at(.1)[0], rod_at(.1)[2]
    return (x0 + (p[0] - x0) * gather + wave * .35, p[1] - .2 - v * 6.3, z0 + (p[2] - z0) * gather + wave)
sheet(curtain_f, 90, 40, curtain, "esya", .05, 1.0)
for i in range(9):
    p = rod_at(.03 + i * .033); ring(p[0], p[1] - .06, p[2], .17, .04, BRASS, axis="x")
# küvetin üstündeki havlu, köşedeki şişe rafları ve lif
drape(-3.0, 2.92, -.4, 1.7, 1.7, CORAL, "x", .14, 4)
cloth(-3.35, -.4, .9, 1.7, CORAL, .15, 0, 2.82, 9)
for y in (4.6, 5.9):
    box(-8.0, -5.7, y, y + .08, -9, -8.35, BRASS, "esya", .02)
    tube([(-8.0, y + .45, -8.4), (-5.7, y + .45, -8.4)], .04, BRASS)
    for x in (-8.0, -5.7): tube([(x, y, -8.4), (x, y + .45, -8.4)], .04, BRASS)
    for i, c in enumerate(["#b77cc4", "#e8607a", "#d96a3c", "#f0c8b0"][: 4 if y < 5 else 3]):
        bottle(-7.6 + i * .58, y + .08, -8.7, .75 + (i % 2) * .2, .21, c)
for i in range(70):
    ball(-6.6 + random.uniform(-.33, .33), 3.75 + random.uniform(-.3, .3), -8.75 + random.uniform(-.2, .2), .2, mat("#f27f8e", .9, bump=1, scale=10), "ufak", (1, .7, .8), 1)
for x, z, h, c in [(-4.0, -7.3, 1.1, "#d96a3c"), (-7.55, -2.0, .9, "#f2b6b0"), (-7.55, -1.3, 1.15, "#e88a9a"), (-7.5, -4.4, .7, "#f4e6d8")]:
    bottle(x, 2.78, z, h, .24, c, "#c8953f")

# ---------- pencere ----------
box(-2.35, 1.25, 4.3, 8.1, -9.05, -8.93, mat("#ffe0b0", .9, 1.35), "kabuk", .01)
for x0, x1, y0, y1 in [(-2.6, -2.3, 4.2, 8.35), (1.2, 1.5, 4.2, 8.35), (-2.6, 1.5, 8.05, 8.4), (-2.6, 1.5, 4.1, 4.4), (-.67, -.43, 4.3, 8.1), (-2.4, 1.3, 6.25, 6.45)]:
    box(x0, x1, y0, y1, -9, -8.72, WOOD2, "kabuk", .06)
box(-2.85, 1.75, 3.8, 4.1, -9, -8.2, WOOD2, "esya", .08, True)
wicker(-1.3, -8.55, .32, .42, 4.1, 4.75, "ufak"); leafy(-1.3, 5.05, -8.5, 60, .6, .23)
vine([(-1.1, 4.8, -8.2), (-.75, 3.9, -8.0), (-1.0, 3.0, -8.75)]); vine([(-1.6, 4.8, -8.2), (-2.0, 4.2, -7.95), (-1.9, 3.4, -8.6)])
lathe(.75, -8.55, [(.001, 4.1), (.3, 4.1), (.34, 4.4), (.12, 4.75), (.12, 4.9), (.001, 4.9)], mat("#d9705a", .25))
for i in range(6):
    tube([(.75, 4.85, -8.55), (.75 + (i - 2.5) * .14, 5.75, -8.55 + random.uniform(-.1, .1))], .015, "#8a5a3a", "ufak", 2)

# ---------- klozet ----------
box(.7, 3.3, 2.2, 4.3, -9.0, -7.9, CERAMIC, "esya", .28, True); box(.6, 3.4, 4.3, 4.55, -9.0, -7.8, CERAMIC, "esya", .1)
ball(2.95, 3.7, -7.86, .14, BRASS, "esya")
lathe(2.0, -6.6, [(.001, 0), (.95, 0), (.88, .25), (.55, .65), (.52, 1.2), (.95, 1.6), (1.18, 2.05), (1.18, 2.15), (.001, 2.15)], CERAMIC, "esya", 32, 1.0, 1.18)
box(1.0, 3.0, .9, 2.1, -8.2, -7.2, CERAMIC, "esya", .3)
lathe(2.0, -6.5, [(.55, 2.16), (.62, 2.36), (.95, 2.42), (1.2, 2.34), (1.22, 2.18)], mat("#f7e4cf", .15), "esya", 32, 1.0, 1.2)
lathe(2.0, -6.5, [(.001, 2.18), (.56, 2.18)], mat("#9fc4c0", .05), "esya", 32, 1.0, 1.2)
lathe(2.0, -7.72, [(.001, 3.45), (1.05, 3.45), (1.05, 3.62), (.001, 3.62)], CERAMIC, "esya", 32, 1.0, 1.0)
o = lathe(2.0, 0, [(.001, -.09), (1.08, -.09), (1.12, 0), (1.08, .09), (.001, .09)], mat("#f7e4cf", .15), "esya", 32, 1.0, 1.15)
o.location = V(2.0, 3.25, -7.72); o.rotation_euler.x = math.radians(84)
solid(.85, 3.15, 0, 2.3, -7.9, -5.4)
# sifon üstü sepet: fırçalar, makyaj
wicker(2.2, -8.45, .6, .72, 4.55, 5.15, "ufak")
for i in range(9):
    x = 1.7 + i * .13; h = random.uniform(.5, 1.0)
    tube([(x, 5.0, -8.45), (x + random.uniform(-.15, .15), 5.0 + h, -8.45 + random.uniform(-.15, .15))], .045, random.choice(["#3a2a30", "#c8953f", "#e8a0a8"]), "ufak", 2)
    ball(x, 5.05 + h, -8.45, .1, mat(random.choice(["#6a4040", "#e86a6a", "#f2c8b0"]), .8), "ufak", (.8, 1.4, .8), 1)
box(2.85, 3.35, 4.55, 5.9, -8.55, -8.4, mat("#f0a0a0", .5), "ufak", .05); box(2.93, 3.27, 5.0, 5.75, -8.42, -8.36, mat("#d8e0e4", .05), "ufak", .02)
drape(1.15, 4.6, -7.82, .95, 1.6, CORAL, "z", .08, 7)
# tuvalet kâğıdı: askı + yere sarkan şerit
paper = mat("#f8efe2", .9, var=.05, scale=5, bump=.3)
o = lathe(0, 0, [(.001, -.42), (.36, -.42), (.36, .42), (.001, .42)], paper, "ufak", 20); o.location = V(-.35, 3.0, -8.55); o.rotation_euler.y = math.pi / 2
tube([(-.95, 3.0, -8.95), (-.95, 3.0, -8.55), (.25, 3.0, -8.55)], .07, BRASS)
def strip(u, v):
    x = -.35 + (u - .5) * .72 + (math.sin(v * 9) * .18 if v > .7 else 0)
    if v < .72: return (x, 2.95 - v / .72 * 2.88, -8.2 + math.sin(v * 12) * .06)
    t = (v - .72) / .28
    return (x, .07 + .05 * math.sin(t * 14), -8.2 + t * 3.0)
sheet(strip, 4, 40, paper, "ufak", .03)
# yedek rulo sepeti
wicker(-1.5, -7.6, .75, .9, 0, 1.15); solid(-2.4, -.6, 0, 1.5, -8.5, -6.7)
for x, z, y in [(-1.8, -7.6, 1.0), (-1.15, -7.4, 1.0), (-1.45, -7.75, 1.55)]:
    lathe(x, z, [(.001, y), (.37, y), (.37, y + .62), (.001, y + .62)], paper, "ufak", 18)
    lathe(x, z, [(.001, y + .625), (.13, y + .625)], mat("#a9845a", .9), "ufak", 14)

# ---------- raflar (klozetin üstü) ----------
for y, x0 in [(6.1, 3.0), (8.0, 3.2)]:
    box(x0, 7.6, y, y + .28, -9, -7.75, WOOD, "esya", .07, True)
    for x in (x0 + .35, 7.25):
        tube([(x, y - .9, -8.9), (x, y - .35, -8.45), (x, y, -7.95)], .11, WOOD)
for i in range(3):   # katlı havlular
    o = lathe(0, 0, [(.001, -.95), (.24, -.95), (.3, -.85), (.3, .85), (.24, .95), (.001, .95)], [CORAL, PINK, CORAL][i], "ufak", 16)
    o.location = V(4.3 + (i == 2) * .1, 6.68 + (i == 2) * .5 + 0, -8.45 + (i == 1) * .55); o.rotation_euler.y = math.pi / 2
bottle(5.8, 6.38, -8.35, 1.15, .26, "#f4c8c0"); bottle(6.45, 6.38, -8.4, .75, .22, "#c04a6a"); bottle(7.0, 6.38, -8.3, .95, .2, "#e0a63c")
wicker(6.5, -8.35, .55, .62, 8.28, 8.95, "ufak"); cloth(6.5, -8.35, .9, .7, CREAM, .25, 0, 8.88, 4)
wicker(4.2, -8.35, .36, .46, 8.28, 8.95, "ufak"); leafy(4.2, 9.2, -8.3, 70, .75, .25)
vine([(3.8, 8.9, -8.0), (3.0, 8.2, -7.8), (2.9, 7.0, -8.4), (3.1, 5.8, -8.8)]); vine([(4.3, 8.8, -7.7), (3.7, 7.6, -7.6), (3.9, 6.5, -8.5)])

# ---------- lavabo dolabı (sağ duvar) ----------
for x0, x1, y0, y1, z0, z1 in [(6.1, 9, 0, .3, -3.6, 1.4), (6.1, 9, 2.35, 2.65, -3.6, 1.4), (8.8, 9, .3, 2.35, -3.6, 1.4), (6.1, 9, .3, 2.35, -3.6, -3.35), (6.1, 9, .3, 2.35, 1.15, 1.4), (6.2, 8.8, 1.3, 1.45, -3.4, 1.2)]:
    box(x0, x1, y0, y1, z0, z1, WOOD2, "esya", .06)
solid(6.1, 9, 0, 2.65, -3.6, 1.4)
for z0, sgn in [(-3.6, -1), (1.4, 1)]:   # açık kapaklar
    a = math.radians(68) * sgn
    cx, cz = 6.05 - math.sin(abs(a)) * 1.15, z0 - sgn * math.cos(a) * 1.15
    o = box(cx - .08, cx + .08, .25, 2.4, cz - 1.15, cz + 1.15, WOOD2, "esya", .05, rot=a)
    o2 = box(cx - .13, cx - .02, .55, 2.1, cz - .8, cz + .8, mat("#b4603c", .4), "esya", .05, rot=a)
    ball(cx - .25, 1.35, cz + sgn * .65, .13, BRASS, "esya")
# lavabo tezgâhı ve çanak
box(5.7, 9, 2.65, 3.05, -3.9, 1.7, CERAMIC, "esya", .18, True)
lathe(7.3, -1.1, [(1.0, 3.06), (1.15, 3.16), (1.05, 3.22), (.9, 3.14), (.6, 3.07), (.001, 3.06)], CERAMIC, "esya", 32, .95, 1.25)
for z in (-1.9, -.3):
    tube([(8.55, 3.05, z), (8.55, 3.65, z), (8.2, 3.8, z)], .11, BRASS)
    for k in range(4):
        a = k * math.tau / 4
        tube([(8.55, 3.75, z), (8.55, 3.75 + math.sin(a) * .25, z + math.cos(a) * .25)], .05, BRASS)
tube([(8.6, 3.05, -1.1), (8.55, 3.9, -1.1), (7.9, 3.95, -1.1), (7.65, 3.6, -1.1)], .14, BRASS)
# diş fırçalı kupa, sabunluk, şişeler
lathe(7.6, -3.1, [(.001, 3.05), (.36, 3.05), (.4, 3.9), (.34, 3.9), (.32, 3.15), (.001, 3.15)], mat("#f6d0c4", .2, var=.25, scale=7), "ufak", 18)
for dx, c in [(-.15, "#3a8a9a"), (.05, "#e8607a"), (.18, "#f2bd2c")]:
    tube([(7.6 + dx, 3.2, -3.1), (7.6 + dx * 2.2, 4.55, -3.1 + dx)], .05, c, "ufak", 2); box(7.6 + dx * 2.2 - .06, 7.6 + dx * 2.2 + .06, 4.5, 4.75, -3.2 + dx, -3.0 + dx, mat("#f8f4ec", .7), "ufak", .03)
lathe(6.4, -2.9, [(.001, 3.05), (.42, 3.05), (.5, 3.2), (.001, 3.2)], mat("#f2b6b0", .3), "ufak", 18); ball(6.4, 3.3, -2.9, .3, mat("#e88aa0", .3), "ufak", (1.2, .55, .85))
for x, z, h, c in [(8.5, .6, 1.1, "#f4c8c0"), (8.5, 1.25, .85, "#c04a6a"), (7.9, 1.0, .6, "#e0a63c")]:
    bottle(x, 3.05, z, h, .24, c)
lathe(6.6, .9, [(.001, 3.05), (.3, 3.05), (.34, 3.75), (.001, 3.75)], mat("#e8607a", .35), "ufak", 16)
drape(5.68, 3.1, .35, 1.25, 1.9, MINT, "-x", .12, 5); cloth(6.1, .35, .9, 1.25, MINT, .1, 0, 3.04, 3)
# dolabın içi: kâğıt ruloları, sepet, şişeler, saç kurutma makinesi
for y in (.32, .95): lathe(6.55, -2.6, [(.001, y), (.34, y), (.34, y + .6), (.001, y + .6)], paper, "ufak", 16)
bottle(6.6, .32, -1.75, .9, .26, "#e88aa0"); bottle(6.7, 1.47, -2.6, .7, .24, "#f4e6d8"); bottle(6.6, 1.47, -1.9, .55, .3, "#c77ba6")
wicker(7.0, -.1, .7, .8, .32, 1.25, "ufak")
for i in range(3): cloth(7.0, -.1 + i * .1, 1.1, 1.0, [CREAM, PINK, MINT][i], .2, i, 1.0 + i * .08, i, "ufak")
o = lathe(0, 0, [(.001, -.65), (.3, -.65), (.42, -.3), (.42, .45), (.3, .65), (.001, .65)], mat("#e8506a", .25), "ufak", 18); o.location = V(6.05, 2.0, .1); o.rotation_euler.x = math.pi / 2
tube([(6.1, 1.95, .2), (6.15, 1.45, .35)], .17, mat("#e8506a", .25), "ufak")
tube([(6.15, 1.45, .35), (5.6, .9, .7), (5.9, .1, 1.3), (5.0, .08, 1.9), (5.6, .08, 2.6)], .06, "#2a2228", "ufak")
# makyaj çantası ve kozmetikler
sheet(lambda u, v: (4.9 + (u - .5) * 2.1, .05 + math.sin(v * math.pi) * .95 * (1 - .25 * (2 * u - 1) ** 4), 2.55 + (v - .5) * 1.1 * (1 - .2 * (2 * u - 1) ** 2)), 20, 16, bagfab, "ufak", .06, 1.0)
tube([(3.9, .5, 2.55), (4.9, 1.05, 2.55), (5.9, .5, 2.55)], .04, BRASS, "ufak")
box(4.6, 6.0, .0, .14, 4.0, 4.9, mat("#4a2830", .3), "ufak", .04, rot=-.3)
for i, c in enumerate(["#c0705a", "#e89a80", "#8a4a40", "#e8607a", "#f2c8a0", "#a85a50"]):
    box(4.82 + (i % 3) * .38, 5.12 + (i % 3) * .38, .13, .17, 4.15 + (i // 3) * .36, 4.43 + (i // 3) * .36, mat(c, .4), "ufak", .01)
o = lathe(0, 0, [(.001, 0), (.5, 0), (.5, .08), (.001, .08)], mat("#d9a080", .25), "ufak", 24); o.location = V(6.7, .55, 4.2); o.rotation_euler.x = math.radians(70)
lathe(6.7, 4.65, [(.001, .02), (.42, .02), (.44, .2), (.001, .2)], mat("#d8b0a0", .1), "ufak", 24)
for x0, z0, x1, z1, c in [(3.9, 5.2, 5.4, 5.6, "#8a2a40"), (3.3, 6.1, 4.2, 6.8, "#2a1c22"), (6.1, 5.3, 6.9, 5.9, "#c8953f")]:
    tube([(x0, .14, z0), (x1, .14, z1)], .12, c, "ufak"); ball(x1, .14, z1, .16, mat("#a86a50", .9), "ufak")
for x, z in [(1.3, 5.7), (3.4, 5.5)]: ring(x, .08, z, .42, .07, mat("#201820", .5))

# ---------- ayna, lamba, askılar ----------
box(8.93, 8.99, 4.2, 7.6, -2.9, .9, mat("#bcd0d0", .08, var=.12, scale=1.3), "kabuk", .01)
for y0, y1, z0, z1 in [(3.95, 4.25, -3.15, 1.15), (7.55, 7.85, -3.15, 1.15), (4.2, 7.6, -3.15, -2.85), (4.2, 7.6, .85, 1.15)]:
    box(8.7, 9.0, y0, y1, z0, z1, WOOD, "esya", .09)
tube([(9.0, 8.5, 1.9), (8.2, 9.0, 1.9), (7.7, 8.7, 1.9), (7.7, 8.3, 1.9)], .09, BRASS); ball(8.95, 8.5, 1.9, .3, BRASS, "esya", (.4, 1.3, 1))
lathe(7.7, 1.9, [(.18, 8.35), (.34, 8.2), (.45, 7.75), (.72, 7.4), (.68, 7.35), (.001, 7.4)], mat("#ffe6b8", .4, 2.2), "esya", 24)
box(-9.0, -8.75, 6.2, 6.5, 2.2, 5.4, WOOD, "esya", .06)
for z in (2.7, 3.9, 5.0): tube([(-8.75, 6.35, z), (-8.35, 6.3, z), (-8.3, 6.6, z)], .08, BRASS)
# bornoz
def robe(u, v):
    a = (u - .5) * (1.1 + .9 * min(1, v * 2.5)); d = v * 4.0
    return (-8.55 + .12 * math.sin(u * math.pi * 5) * (.3 + v) + .2 * math.sin(u * math.pi), 6.35 - d, 3.0 + a)
sheet(robe, 20, 30, PINK, "esya", .24)
for dz in (-.85, .85): tube([(-8.5, 5.7, 3.0 + dz * .5), (-8.35, 4.4, 3.0 + dz), (-8.4, 3.4, 3.0 + dz * 1.1)], .25, PINK)
tube([(-8.25, 4.2, 2.2), (-8.1, 4.1, 3.0), (-8.25, 4.2, 3.8)], .11, PINK)
drape(-8.7, 6.35, 5.0, 1.0, 2.9, CORAL, "x", .2, 11)

# ---------- halı, terlik, yerdeki çamaşırlar ----------
def rug(u, v):
    a, b = (u - .5) * 4.0, (v - .5) * 5.2
    return (-1.2 + a * .98 - b * .12, .07 + .05 * nz(a * 7, b * 7), .2 + b * .98 + a * .12)
sheet(rug, 60, 76, CORAL, "esya", .08)
for i in range(1500):
    u, v = random.random(), random.random(); p = rug(u, v)
    ball(p[0], .14, p[2], random.uniform(.045, .08), CORAL, "ufak", (1, .8, 1), 1)
def slipper(x, z, rot):
    ca, sa = math.cos(rot), math.sin(rot)
    def P(a, y, b): return (x + a * ca - b * sa, y, z + a * sa + b * ca)
    fur = mat("#f4c8ae", .95, var=.1, scale=18, bump=1)
    ball(*P(0, .2, 0), .62, fur, "ufak", (.95, .38, 1.45), 3)
    ball(*P(0, .45, .3), .56, fur, "ufak", (1, .72, .95), 3)
    lathe(*[P(0, 0, -.45)[0], P(0, 0, -.45)[2]], [(.3, .34), (.38, .46), (.26, .48), (.2, .36), (.001, .34)], mat("#e89a90", .9), "ufak", 18)
    for s in (-1, 1):
        tube([P(s * .2, .7, .15), P(s * .34, .95, -.25), P(s * .45, .72, -.62)], .15, fur, "ufak")
        ball(*P(s * .2, .6, .82), .06, "#3a2420", "ufak")
        ball(*P(s * .34, .45, .76), .09, mat("#f08a80", .9), "ufak", (1, .6, .5))
    ball(*P(0, .48, .88), .07, "#c85a5a", "ufak")
slipper(-3.0, 3.35, .5); slipper(-1.65, 3.0, .9)
tube([(-3.4, .16, 6.55), (-3.1, .18, 6.0), (-3.25, .2, 5.2), (-3.6, .22, 4.85)], .3, mat("#f6d2c2", .95, var=.1, scale=16, bump=1), "ufak", 10)
ball(-3.4, .2, 6.55, .32, mat("#f6d2c2", .95, bump=1, scale=16), "ufak", (1, .7, 1))
# puantiyeli külot
def pant(u, v):
    a, b = (u - .5) * 2, v
    w = 1.05 * (1 - .78 * b) if b < .8 else .25 + (b - .8) * .9
    return (-1.1 + a * w * 1.15, .06 + .05 * nz(a * 4, b * 4), 5.45 + b * 1.45)
sheet(pant, 16, 16, dotfab, "ufak", .08, 1.5)
tube([(-2.3, .1, 5.45), (-1.1, .13, 5.5), (.1, .1, 5.45)], .07, "#f08a80", "ufak")
# sütyen
bra = mat("#c883b4", .55, var=.12, scale=9, bump=.3)
for x, z, r in [(2.05, 4.25, -.5), (3.0, 3.85, -.3)]:
    o = lathe(0, 0, [(.001, .5), (.25, .46), (.48, .32), (.62, .06), (.58, .03), (.44, .26), (.001, .4)], bra, "ufak", 24, 1.0, .88)
    o.location = V(x, .02, z); o.rotation_euler = (.12, .1, r)
    ring(x, .09, z, .62, .06, bra)
tube([(1.55, .1, 4.3), (.8, .08, 4.9), (.55, .08, 4.3), (1.1, .08, 3.95), (1.7, .1, 4.1)], .06, bra, "ufak")
tube([(2.4, .2, 4.15), (2.6, .22, 4.05)], .12, bra, "ufak")
# yeşil ve beyaz giysiler
cloth(1.5, -.3, 2.6, 2.0, GREEN, .6, .35, .05, 21); tube([(.6, .2, .4), (1.4, .3, .9), (2.3, .2, .7)], .2, GREEN, "ufak")
cloth(2.4, 1.9, 2.5, 1.9, CREAM, .5, -.45, .05, 33); cloth(-2.9, 7.0, 1.4, 1.2, CREAM, .3, .8, .04, 8)

# ---------- çamaşır sepeti ----------
BX, BZ = -6.45, 5.7
wicker(BX, BZ, 1.75, 2.25, 0, 2.9)
for i, m_ in enumerate([DENIM, PURPLE, GREEN, CORAL, YELLOW, PINK, PURPLE, CREAM, GREEN, CORAL, PINK, YELLOW]):
    a = i * 2.4; r = 1.15 * ((i % 5) / 5 + .25)
    cloth(BX + math.cos(a) * r, BZ + math.sin(a) * r, 2.4, 2.0, m_, .8, a, 2.75 + (i % 4) * .26, i + 2)
drape(BX + 1.5, 3.2, BZ + 1.75, 1.3, 2.3, PURPLE, "z", .25, 3)
drape(BX + 2.25, 3.1, BZ - .1, 1.2, 1.7, DENIM, "x", .12, 6)
drape(BX - .2, 3.15, BZ + 2.22, 1.0, 1.5, YELLOW, "z", .12, 8)
for k in (-.33, .33): tube([(BX + 1.55 + k, 2.9, BZ + 2.1), (BX + 1.6 + k, 1.3, BZ + 2.15), (BX + 1.5 + k * 1.3, .9, BZ + 2.0)], .22, PURPLE, "ufak")
solid(BX - 2.0, BX + 2.0, 0, 2.9, BZ - 2.0, BZ + 2.0)

# tabure (küvete çıkış basamağı) — görselde yok, oyun için
box(-2.35, -1.0, .9, 1.2, -2.6, -1.2, WOOD2, "esya", .12, True)
for x in (-2.15, -1.2):
    for z in (-2.4, -1.4): lathe(x, z, [(.001, 0), (.13, 0), (.1, .9), (.001, .9)], WOOD, "esya", 10)
# küvetteki sabun rafı (yalnız ördekten sıçrayarak çıkılır)
box(-9.0, -7.3, 5.5, 5.8, -5.4, -1.4, WOOD, "esya", .07, True)
for z in (-5.0, -1.8): tube([(-8.9, 4.6, z), (-8.4, 5.1, z), (-7.5, 5.5, z)], .1, BRASS)
bottle(-8.6, 5.8, -5.0, .9, .24, "#c77ba6"); bottle(-8.6, 5.8, -1.8, 1.1, .22, "#e8607a")

# ---------- köpük ----------
foam = mat("#f4ecf2", .15, .12)
def bubbles(n, cx, cy, cz, rx, ry, rz, r0, r1, grp):
    for i in range(n):
        while True:
            a, b = random.uniform(-1, 1), random.uniform(-1, 1)
            if a * a + b * b <= 1: break
        ball(cx + a * rx, cy + random.uniform(0, ry) * (1 - (a * a + b * b) * .5), cz + b * rz, random.uniform(r0, r1), foam, grp, sub=1)
# suyla yükselen köpük (kopuk): kenar boyunca, gider açık kalır
for i in range(380):
    side = random.random()
    if side < .4: x, z = TX + random.choice([-1, 1]) * random.uniform(.85, 1.5), random.uniform(-5.9, .2)
    else: x, z = TX + random.uniform(-1.2, 1.2), random.choice([random.uniform(-6.5, -4.9), random.uniform(-.4, .8)])
    ball(x, random.uniform(-.1, .28), z, random.uniform(.1, .3), foam, "kopuk", sub=1)
# taşan köpük (sabit)
for i in range(46):
    t = i / 46; bubbles(1, -3.0 + .05, 2.7 - t * 2.6, -3.9 + math.sin(t * 7) * .25, .25, .2, .3, .1, .24, "ufak")
bubbles(60, -3.5, 2.75, -3.9, .5, .45, .9, .1, .27, "ufak")
bubbles(150, -2.55, .06, -3.7, 1.0, .45, 1.4, .08, .3, "ufak")
bubbles(70, -3.0, .05, 1.5, .9, .3, .9, .07, .22, "ufak")
bubbles(40, -6.7, 2.75, -6.9, .6, .4, .6, .1, .25, "ufak")

json.dump({"solids": SOLIDS}, open(os.path.join(OUT, "duzen.json"), "w"))

# ---------- ışık ----------
world = bpy.data.worlds.new("w"); scene.world = world; world.use_nodes = True
bg = world.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = lin("#d9a890"); bg.inputs["Strength"].default_value = .42
def area(at, to, color, energy, size):
    l = bpy.data.lights.new("a", "AREA"); l.color = lin(color)[:3]; l.energy = energy; l.size = size
    o = bpy.data.objects.new("a", l); scene.collection.objects.link(o); o.location = V(*at)
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = (V(*to) - V(*at)).to_track_quat("-Z", "Y")
area((2, 17, 6), (0, 0, -1), "#ffd9b0", 1800, 7)        # tavan
area((-.55, 6.2, -8.3), (0, 1, 2), "#ffc98a", 420, 3)   # pencere
area((-8, 9, 8), (0, 1, 0), "#e8d0ff", 300, 4)          # serin dolgu
def point(at, color, energy, size=.5):
    l = bpy.data.lights.new("p", "POINT"); l.color = lin(color)[:3]; l.energy = energy; l.shadow_soft_size = size
    o = bpy.data.objects.new("p", l); scene.collection.objects.link(o); o.location = V(*at)
point((7.2, 7.0, 1.9), "#ffb45a", 420); point((-6.0, 6.0, -2.0), "#ffcfa0", 110, 1.0)

scene.render.engine = "CYCLES"; scene.cycles.max_bounces = 5; scene.cycles.use_denoising = True
scene.view_settings.view_transform = "Standard"

if os.environ.get("ONIZLEME"):
    # oyundaki sabit kamera (main.gd ile aynı)
    cam = bpy.data.cameras.new("c"); cam.sensor_fit = "VERTICAL"; cam.angle_y = math.radians(float(os.environ.get("FOV", "42")))
    co = bpy.data.objects.new("c", cam); scene.collection.objects.link(co); scene.camera = co
    look = (0, 2.3, -1.4); pitch = .58; dist = 25.0
    at = (look[0], look[1] + math.sin(pitch) * dist, look[2] + math.cos(pitch) * dist)
    co.location = V(*at); co.rotation_mode = "QUATERNION"; co.rotation_quaternion = (V(*look) - V(*at)).to_track_quat("-Z", "Y")
    for o in scene.collection.objects:
        if o.get("grp") == "kopuk": o.location.z += 1.6
    scene.render.resolution_x, scene.render.resolution_y = 1170, 540; scene.cycles.samples = 24
    scene.render.filepath = os.environ["ONIZLEME"]; bpy.ops.render.render(write_still=True)
    sys.exit(0)

# ---------- birleştirme ve pişirme ----------
import numpy as np
from PIL import ImageFilter
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()
groups = {}
for o in [o for o in scene.collection.objects if o.type in ("MESH", "CURVE")]:
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    me.transform(o.matrix_world)
    groups.setdefault(o["grp"], []).append(me)
for o in list(scene.collection.objects):
    if o.type in ("MESH", "CURVE"): bpy.data.objects.remove(o, do_unlink=True)
joined = {}
for name, meshes in groups.items():
    objs = []
    for me in meshes:
        o = bpy.data.objects.new("p", me); scene.collection.objects.link(o); objs.append(o)
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; o.name = name; o.data.name = name; joined[name] = o
SIZES = {"kabuk": 2048, "esya": 2048, "ufak": 2048, "kopuk": 512}
scene.cycles.samples = int(os.environ.get("SAMPLES", "64"))
tris = {}
for name, o in joined.items():
    me = o.data
    # kumaş desenlerinin UV'si ayrı kalsın; pişirme için yeni bir UV açılır
    if not me.uv_layers: me.uv_layers.new(name="UVMap")
    keep = me.uv_layers[0].name
    bake_uv = me.uv_layers.new(name="pisir"); me.uv_layers.active = bake_uv
    me.uv_layers[keep].active_render = True
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.0008)
    bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=.0008, rotate=True)
    bpy.ops.object.mode_set(mode="OBJECT")
    SIZE = SIZES[name]
    img = bpy.data.images.new("bake_" + name, SIZE, SIZE, float_buffer=True, alpha=False)
    for m in o.data.materials:
        n = m.node_tree.nodes.get("bake") or m.node_tree.nodes.new("ShaderNodeTexImage"); n.name = "bake"; n.image = img; m.node_tree.nodes.active = n
    bpy.ops.object.bake(type="COMBINED", pass_filter={"DIRECT", "INDIRECT", "COLOR", "DIFFUSE", "EMIT"}, margin=4)
    px = np.empty(SIZE * SIZE * 4, dtype=np.float32); img.pixels.foreach_get(px)
    a = px.reshape(SIZE, SIZE, 4)[::-1, :, :3]
    a = a / (1 + np.maximum(a - .75, 0) * .9)          # parlak yerleri yumuşat
    a = np.clip(a, 0, 1); a = np.where(a <= .0031308, a * 12.92, 1.055 * a ** (1 / 2.4) - .055)
    g = a.mean(axis=2, keepdims=True); a = np.clip(g + (a - g) * 1.12, 0, 1)   # hafif canlılık
    Image.fromarray((a * 255 + .5).astype(np.uint8)).filter(ImageFilter.MedianFilter(3)).save(os.path.join(OUT, name + ".jpg"), quality=90)
    print("pişti", name, flush=True)
flat = bpy.data.materials.new("duz")
for name, o in joined.items():
    me = o.data
    for l in [l.name for l in me.uv_layers if l.name != "pisir"]: me.uv_layers.remove(me.uv_layers[l])
    me.materials.clear(); me.materials.append(flat)
    for p in me.polygons: p.material_index = 0
    tris[name] = sum(len(p.vertices) - 2 for p in me.polygons)
bpy.ops.object.select_all(action="DESELECT")
for o in joined.values(): o.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "banyo.glb"), export_format="GLB", use_selection=True, export_cameras=False, export_lights=False)
print("bitti", len(SOLIDS), "kutu, üçgen", tris)
