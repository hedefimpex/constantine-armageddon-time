# 10 el yapımı oyuncak karakter (5 kadın, 5 erkek) ve tanıtım görseli (Blender 5.0 / bpy).
#   python characters.py <çıktı klasörü>
# Her karakterin parçaları baş / gövde / kol / bacak boş nesnelerine bağlıdır (sonraki adımda canlandırma için).
import bpy, bmesh, math, os, random, sys
from mathutils import Vector
from PIL import Image, ImageDraw, ImageFont

OUT = sys.argv[-1]; os.makedirs(OUT, exist_ok=True)
EXPORT = "export" in sys.argv   # oyun için sade model + pişirilmiş doku
random.seed(3)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]

MATS = {}
# kind: fabric, knit, felt, wood, clay, cork, yarn, gloss, plain
def mat(color, kind="plain", soft=1.0):
    if (color, kind, soft) in MATS: return MATS[(color, kind, soft)]
    m = bpy.data.materials.new(kind + color); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = lin(color)
    rough = {"fabric": .9, "knit": .95, "felt": 1.0, "wood": .38, "clay": .6, "cork": .95, "yarn": .85, "gloss": .12, "plain": .6}[kind]
    b.inputs["Roughness"].default_value = rough
    tc = nt.nodes.new("ShaderNodeTexCoord")
    def node(t, **inputs):
        n = nt.nodes.new(t)
        for k, v in inputs.items(): n.inputs[k.replace("_", " ")].default_value = v
        return n
    def bump(height, strength, dist=.03):
        bu = node("ShaderNodeBump", Strength=strength * soft, Distance=dist); nt.links.new(height, bu.inputs["Height"]); nt.links.new(bu.outputs["Normal"], b.inputs["Normal"])
    def vary(fac, amount):
        mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"; base = lin(color); amount *= soft
        mix.inputs["A"].default_value = [c * (1 - amount) for c in base[:3]] + [1]
        mix.inputs["B"].default_value = [min(1, c * (1 + amount * .6) + amount * .01) for c in base[:3]] + [1]
        nt.links.new(fac, mix.inputs["Factor"]); nt.links.new(mix.outputs["Result"], b.inputs["Base Color"])
    def wave(direction, scale, dist=0.0):
        w = node("ShaderNodeTexWave", Scale=scale, Distortion=dist, Detail=1.5); w.bands_direction = direction; nt.links.new(tc.outputs["Object"], w.inputs["Vector"]); return w.outputs["Fac"]
    def noise(scale, detail=3.0):
        n = node("ShaderNodeTexNoise", Scale=scale, Detail=detail); nt.links.new(tc.outputs["Object"], n.inputs["Vector"]); return n.outputs["Fac"]
    def mul(a, c):
        x = nt.nodes.new("ShaderNodeMath"); x.operation = "MULTIPLY"; nt.links.new(a, x.inputs[0]); nt.links.new(c, x.inputs[1]); return x.outputs[0]
    if kind == "fabric":
        weave = mul(wave("X", 11), wave("Z", 11)); bump(weave, .55); vary(noise(9), .16)
    elif kind == "knit":
        stitch = mul(wave("Z", 5.2, .6), wave("DIAGONAL", 6.0, 2.0)); bump(stitch, 1.0, .08); vary(stitch, .28)
    elif kind == "felt":
        fuzz = noise(38, 6); bump(fuzz, .7, .05); vary(noise(16, 5), .2)
    elif kind == "wood":
        grain = wave("X", 2.2, 9); vary(grain, .22); bump(grain, .08); b.inputs["Coat Weight"].default_value = .5
    elif kind == "clay":
        bump(noise(5.5, 2), .5, .09); vary(noise(3), .07)
    elif kind == "cork":
        v = node("ShaderNodeTexVoronoi", Scale=13); nt.links.new(tc.outputs["Object"], v.inputs["Vector"]); vary(v.outputs["Distance"], .45); bump(v.outputs["Distance"], .8, .05)
    elif kind == "yarn":
        twist = wave("DIAGONAL", 14, 1); bump(twist, .8, .04); vary(twist, .25)
    MATS[(color, kind, soft)] = m
    return m

PARENT = [None]
def obj(bm, m, loc=(0, 0, 0), smooth=True):
    me = bpy.data.meshes.new("p"); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new("p", me); scene.collection.objects.link(o); me.materials.append(m)
    if smooth:
        for p in me.polygons: p.use_smooth = True
    o.parent = PARENT[0]; o.location = Vector(loc) - (PARENT[0].matrix_world.translation - ROOT[0].matrix_world.translation if PARENT[0] else Vector())
    return o

def ball(p, r, m, s=(1, 1, 1)):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=(4 if r >= .5 else 3 if r > .12 else 2 if r > .045 else 1) if EXPORT else 4, radius=r); bmesh.ops.scale(bm, vec=Vector(s), verts=bm.verts)
    return obj(bm, m, p)

# iki nokta arasında uçları yuvarlak, uçlara doğru incelebilen parça
def limb(a, b, r0, r1, m):
    a, b = Vector(a), Vector(b); d = b - a; bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=False, segments=14 if EXPORT else 28, radius1=r0, radius2=r1, depth=d.length)
    rot = d.to_track_quat("Z", "Y").to_matrix(); bmesh.ops.rotate(bm, matrix=rot, verts=bm.verts)
    o = obj(bm, m, (a + b) / 2); ball(a, r0, m); ball(b, r1, m); return o

def tube(points, r, m):
    for a, b in zip(points, points[1:]):
        a, b = Vector(a), Vector(b); d = b - a; bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=4 if EXPORT else 8, radius1=r, radius2=r, depth=d.length)
        bmesh.ops.rotate(bm, matrix=d.to_track_quat("Z", "Y").to_matrix(), verts=bm.verts); obj(bm, m, (a + b) / 2)
    for p in points: ball(p, r, m)

def box(p, s, m, bevel=.04, rot=(0, 0, 0)):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=Vector(s), verts=bm.verts)
    bmesh.ops.bevel(bm, geom=list(bm.edges), offset=min(bevel, min(s) * .45), segments=3, affect="EDGES", profile=.6)
    o = obj(bm, m, p, False); o.rotation_euler = rot; return o

def torus(p, R, r, m, rot=(0, 0, 0), s=(1, 1, 1)):
    bm = bmesh.new(); ring = []
    M, N = ((10, 4) if R < .12 else (16, 5) if R < .2 else (28, 6)) if EXPORT else (40, 10)
    for i in range(M):
        a = 2 * math.pi * i / M; row = []
        for j in range(N):
            c = 2 * math.pi * j / N; row.append(bm.verts.new(((R + r * math.cos(c)) * math.cos(a), (R + r * math.cos(c)) * math.sin(a), r * math.sin(c))))
        ring.append(row)
    for i in range(M):
        for j in range(N): bm.faces.new([ring[i][j], ring[(i + 1) % M][j], ring[(i + 1) % M][(j + 1) % N], ring[i][(j + 1) % N]])
    bmesh.ops.scale(bm, vec=Vector(s), verts=bm.verts); o = obj(bm, m, p); o.rotation_euler = rot; return o

ROOT = [None]
def empty(name, p, parent):
    e = bpy.data.objects.new(name, None); scene.collection.objects.link(e); e.parent = parent; e.location = p; bpy.context.view_layer.update(); return e

# ---------- ortak vücut ----------
HZ = 2.05          # baş merkezi
HR = (.66, .58, .62)  # baş yarıçapları (x, y, z)
def face_y(x, z):  # baş yüzeyinde ön noktanın y'si (ön = -y)
    t = 1 - (x / HR[0]) ** 2 - ((z - HZ) / HR[2]) ** 2
    return -HR[1] * math.sqrt(max(.02, t))

def stitches(points, m, step=.09, length=.045):
    for a, b in zip(points, points[1:]):
        a, b = Vector(a), Vector(b); n = max(1, int((b - a).length / step))
        for i in range(n):
            p = a.lerp(b, (i + .5) / n); d = (b - a).normalized() * length / 2; tube([p - d, p + d], .009, m)

def face(eyes, thread="#3a2222", cheek="#e07a72", mouth=True):
    for sx in (-.24, .24):
        z = HZ - .02; y = face_y(sx, z)
        if eyes == "button":
            bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=28, radius1=.11, radius2=.1, depth=.05)
            o = obj(bm, mat("#2a2330", "gloss"), (sx, y - .012, z), False); o.rotation_euler.x = math.pi / 2
            torus((sx, y - .038, z), .078, .016, mat("#2a2330", "gloss"), (math.pi / 2, 0, 0))
            tube([(sx - .035, y - .052, z - .035), (sx + .035, y - .052, z + .035)], .012, mat("#e8dcc0", "yarn"))
            tube([(sx - .035, y - .052, z + .035), (sx + .035, y - .052, z - .035)], .012, mat("#e8dcc0", "yarn"))
        else:
            ball((sx, y - .005, z), .085 if eyes == "bead" else .07, mat("#14101a", "gloss"), (1, .6, 1.1 if eyes == "bead" else 1.25))
            ball((sx + .025, y - .062, z + .035), .022, mat("#ffffff", "plain"))
        tube([(sx - .09, face_y(sx - .09, HZ + .14) - .012, HZ + .14), (sx, face_y(sx, HZ + .175) - .014, HZ + .175), (sx + .09, face_y(sx + .09, HZ + .14) - .012, HZ + .14)], .014, mat(thread, "yarn"))
        cz = HZ - .19; ball((sx * 1.55, face_y(sx * 1.55, cz) + .012, cz), .085, mat(cheek, "felt"), (1.15, .25, .8))
    ball((0, face_y(0, HZ - .13) - .005, HZ - .13), .042, mat(cheek, "felt"), (1.1, .8, .9))
    if mouth:
        pts = [(x, face_y(x, HZ - .25 - .065 * (1 - (x / .15) ** 2)) - .012, HZ - .25 - .065 * (1 - (x / .15) ** 2)) for x in [-.15 + .05 * i for i in range(7)]]
        tube(pts, .015, mat("#7a2d35", "yarn"))

def hair_cap(color, kind, front=.3, back=-.25, grow=1.06):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=4 if EXPORT else 5, radius=1)
    kill = [v for v in bm.verts if v.co.z < (back + (front - back) * max(0, -v.co.y) ** 1.0 if v.co.y < 0 else back)]
    bmesh.ops.delete(bm, geom=kill, context="VERTS")
    bmesh.ops.scale(bm, vec=Vector((HR[0] * grow, HR[1] * grow, HR[2] * grow)), verts=bm.verts)
    o = obj(bm, mat(color, kind), (0, 0, HZ)); s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = .05; s.offset = 1
    return o

def braid(x, z0, n, color):
    for i in range(n):
        z = z0 - i * .14; off = .035 if i % 2 else -.035
        ball((x + off, -.12, z), .11 - i * .004, mat(color, "yarn"), (1, .85, 1.05))
    torus((x, -.12, z0 - n * .14 + .04), .06, .03, mat("#f2c14e", "fabric")); ball((x, -.12, z0 - n * .14 - .08), .085, mat(color, "yarn"), (1, 1, 1.3))

def bow(p, color, s=1.0):
    for k in (-1, 1): ball((p[0] + k * .12 * s, p[1], p[2]), .1 * s, mat(color, "fabric"), (1.25, .55, .85))
    ball(p, .06 * s, mat(color, "fabric"))

def character(c, x, z):
    root = empty(c["name"], (x, 0, z), None); ROOT[0] = root
    skin = mat(c["skin"], c["skin_kind"], .28 if c["skin_kind"] in ("knit", "wood") else .55); top = mat(c["top"], c["top_kind"]); bottom = mat(c["bottom"], c.get("bottom_kind", c["top_kind"])); shoe = mat(c["shoe"], c.get("shoe_kind", "felt"))
    seam = mat(c.get("seam", "#f3e6c8"), "yarn")
    body = empty(c["name"] + "_govde", (0, 0, .95), root); PARENT[0] = body
    skirt = c.get("skirt", False)
    limb((0, 0, .9), (0, 0, 1.3), .32, .25, top)
    if skirt:
        bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=48, radius1=.53, radius2=.29, depth=.5); obj(bm, bottom, (0, 0, .9)); torus((0, 0, .655), .5, .05, seam, s=(1, 1, .7))
        stitches([(x_, -math.sqrt(max(0, .5 ** 2 - x_ ** 2)), .75) for x_ in [-.42 + .12 * i for i in range(8)]], seam)
    else:
        ball((0, 0, .82), .3, bottom, (1, .95, .62))
    torus((0, 0, 1.36), .21, .06, mat(c.get("collar", "#f4ecd8"), "fabric"))
    stitches([(0, -.372, .92), (0, -.34, 1.1), (0, -.29, 1.27)], seam, .08)
    for k, key in ((-1, "sol"), (1, "sag")):
        arm = empty(c["name"] + "_kol_" + key, (k * .3, 0, 1.24), root); PARENT[0] = arm
        hand = (k * .64, -.04, .82)
        limb((k * .3, 0, 1.24), (k * .57, -.03, .95), .13, .105, top)
        torus((k * .575, -.033, .94), .095, .026, seam, (0, -k * .72, 0))
        ball(hand, .135, skin, (1, .9, 1.05))
        leg = empty(c["name"] + "_bacak_" + key, (k * .18, 0, .7), root); PARENT[0] = leg
        limb((k * .18, 0, .68), (k * .21, 0, .25), .14, .12, mat(c.get("leg", c["bottom"]), c.get("leg_kind", c.get("bottom_kind", c["top_kind"]))))
        ball((k * .22, -.09, .14), .17, shoe, (1, 1.45, .82))
        if c.get("laces", True): tube([(k * .22 - .07, -.27, .22), (k * .22 + .07, -.27, .22)], .014, seam)
    head = empty(c["name"] + "_bas", (0, 0, 1.45), root); PARENT[0] = head
    ball((0, 0, HZ), 1, skin, HR)
    for k in (-1, 1): ball((k * .66, .02, HZ - .06), .11, skin, (.6, .8, 1.1))
    face(c["eyes"], c["hair"], c.get("cheek", "#e07a72"))
    if c.get("seams", True): stitches([(.0, face_y(0, HZ + .6) - .0, HZ + .6), (0, face_y(0, HZ + .4) - .01, HZ + .4), (0, face_y(0, HZ + .24) - .012, HZ + .24)], mat(c.get("seam", "#f3e6c8"), "yarn"), .075) if c.get("open_brow") else None
    c["extra"](c)
    PARENT[0] = None

# ---------- karakterlere özel saç ve aksesuar ----------
def elif_x(c):
    hair_cap(c["hair"], "yarn", .46)
    for i in range(11):
        x = -.45 + i * .09; tube([(x * .5, -.28, HZ + .55), (x, face_y(x, HZ + .36) - .05, HZ + .36 + random.uniform(-.03, .03))], .04, mat(c["hair"], "yarn"))
    for k in (-1, 1): braid(k * .72, HZ - .02, 5, c["hair"]); bow((k * .7, -.18, HZ + .06), "#2f7ac6", .85)
    for p in [(-.2, .8), (.25, .72)]: box((p[0], -.5, p[1]), (.17, .03, .17), mat("#f2c14e", "fabric"), .01, (0, .2, 0))

def zeynep_x(c):
    hair_cap(c["hair"], "knit", .4)
    ball((0, .05, HZ + .72), .28, mat(c["hair"], "yarn"), (1, 1, .9)); torus((0, .05, HZ + .55), .17, .045, mat("#f29ab0", "yarn"))
    for i in range(5):
        a = 2 * math.pi * i / 5; ball((.45 + .08 * math.cos(a), -.42, HZ + .4 + .08 * math.sin(a)), .06, mat("#ffe27a", "felt"), (1, .5, 1))
    ball((.45, -.46, HZ + .4), .045, mat("#e2603a", "felt"))

def defne_x(c):
    hair_cap(c["hair"], "wood", .33, -.62, 1.08)
    for k in (-1, 1): ball((k * .58, -.08, HZ - .32), .19, mat(c["hair"], "wood"), (.8, 1.15, 1.25))
    torus((0, 0, HZ + .34), .59, .05, mat("#d8473a", "wood"), (math.radians(-12), 0, 0), (1.08, .97, 1))
    ball((0, -.34, 1.08), .09, mat("#f2bd2c", "wood"), (1, .4, 1)); torus((0, 0, 1.02), .33, .035, mat("#f4ecd8", "wood"))

def mira_x(c):
    for i in range(150 if EXPORT else 300):
        u, v = random.uniform(0, 2 * math.pi), random.uniform(-.15, 1)
        d = Vector((math.cos(u) * math.sqrt(1 - v * v), math.sin(u) * math.sqrt(1 - v * v), v))
        if d.y < -.45 and v < .55: continue
        torus((d.x * HR[0] * 1.1, d.y * HR[1] * 1.1, HZ + d.z * HR[2] * 1.1), .095 if EXPORT else .07, .05 if EXPORT else .034, mat(c["hair"], "yarn"), (random.random() * 3, random.random() * 3, 0))
    for i in range(3): ball((0, -.36 + i * .012, .92 + i * .14), .042, mat("#3a5f9a", "gloss"), (1, .6, 1))
    for k in (-1, 1): box((k * .2, -.33, .9), (.16, .04, .1), mat("#d99a16", "felt"), .01)

def nehir_x(c):
    hair_cap(c["hair"], "clay", .42)
    limb((.62, 0, HZ + .3), (1.0, -.05, HZ - .3), .2, .07, mat(c["hair"], "clay")); bow((.66, -.22, HZ + .36), "#e8607a", 1.25)
    for k in (-1, 1):
        tube([(k * .19, -.33, .98), (k * .17, -.29, 1.2), (k * .15, -.2, 1.34)], .045, mat(c["bottom"], "clay")); ball((k * .19, -.355, .99), .045, mat("#f2bd2c", "clay"))
    box((0, -.34, .96), (.3, .06, .22), mat(c["bottom"], "clay"), .03)

def can_x(c):
    hair_cap(c["hair"], "felt", .5)
    hair_cap("#c23c30", "fabric", .56, .2, 1.13)
    box((0, -.66, HZ + .42), (.62, .34, .07), mat("#c23c30", "fabric"), .03, (math.radians(-8), 0, 0)); ball((0, 0, HZ + .72), .07, mat("#f2bd2c", "fabric"))
    for p, col, rz in [((-.17, -.36, 1.14), "#f2bd2c", .3), ((.16, -.37, .93), "#62a83a", -.25), ((.2, -.33, 1.2), "#d8473a", .1)]:
        box(p, (.17, .035, .15), mat(col, "fabric"), .01, (0, rz, 0)); stitches([(p[0] - .09, p[1] - .02, p[2] + .08), (p[0] + .09, p[1] - .02, p[2] + .08)], mat("#3a2222", "yarn"), .05, .025)

def kerem_x(c):
    hair_cap(c["hair"], "yarn", .46, -.3, 1.05)
    hair_cap("#2f8a8a", "knit", .52, .12, 1.13); torus((0, -.02, HZ + .27), .62, .085, mat("#f4ecd8", "knit"), (math.radians(-15), 0, 0), (1.08, .96, 1))
    ball((0, 0, HZ + .82), .17, mat("#f4ecd8", "yarn"))
    for z, col in [(.96, "#f4ecd8"), (1.14, "#d8473a")]: torus((0, 0, z), .345 - (z - .96) * .16, .035, mat(col, "knit"))

def aras_x(c):
    hair_cap(c["hair"], "wood", .44, -.2, 1.07); ball((-.2, -.35, HZ + .5), .24, mat(c["hair"], "wood"), (1.3, .9, .65))
    for i in range(3): torus((0, 0, .95 + i * .12), .345 - i * .022, .028, mat("#2b5ea8", "wood"))
    for k in (-1, 1): box((k * .15, -.25, 1.28), (.26, .06, .15), mat("#2b5ea8", "wood"), .02, (0, k * .45, 0))
    ball((0, -.33, 1.2), .065, mat("#d8473a", "wood"))
    for k in (-1, 1):
        for p in [(k * .3, -.12, 1.24), (k * .18, -.14, .7)]: ball(p, .045, mat("#d5a646", "gloss"), (1, .5, 1))

def emir_x(c):
    for i in range(26):
        a = random.uniform(0, 6.28); r = random.uniform(0, .25); p = (r * math.cos(a), r * math.sin(a), HZ + .58)
        tube([p, (p[0] * 2.1, p[1] * 2.1, HZ + .72 + random.uniform(0, .2))], .03, mat(c["hair"], "yarn"))
    hair_cap(c["hair"], "yarn", .5, .05, 1.04)
    for sx in (-.24, .24): torus((sx, face_y(sx, HZ - .02) - .085, HZ - .02), .16, .022, mat("#2b2530", "gloss"), (math.pi / 2, 0, 0))
    tube([(-.08, face_y(0, HZ) - .1, HZ), (.08, face_y(0, HZ) - .1, HZ)], .018, mat("#2b2530", "gloss"))
    for z in (.9, 1.06, 1.22): torus((0, 0, z), .352 - (z - .9) * .24, .04, mat("#f4ecd8", "knit"))

def bora_x(c):
    hair_cap(c["hair"], "yarn", .46, -.3)
    for i in range(14):
        x = -.4 + i * .062; tube([(x * .7, -.2, HZ + .62), (x * 1.1 + .06, face_y(x, HZ + .4) - .06, HZ + .38)], .035, mat(c["hair"], "yarn"))
    torus((0, 0, HZ + .34), .59, .055, mat("#6b4327", "felt"), (math.radians(-10), 0, 0), (1.1, 1, 1))
    for sx in (-.2, .2):
        torus((sx, face_y(sx, HZ + .36) - .08, HZ + .38), .14, .04, mat("#d5a646", "gloss"), (math.radians(78), 0, 0))
        ball((sx, face_y(sx, HZ + .36) - .07, HZ + .38), .12, mat("#8fd0e8", "gloss"), (1, .35, 1))
    torus((0, 0, 1.35), .26, .1, mat("#d8473a", "knit")); box((.17, -.31, 1.12), (.16, .07, .4), mat("#d8473a", "knit"), .03, (0, -.18, 0))
    box((0, .34, 1.02), (.46, .2, .5), mat("#8d6235", "fabric"), .08)

C = [
    dict(name="Elif", kind="Bez bebek", skin="#f2c9a4", skin_kind="fabric", hair="#b4502a", top="#d85a6a", top_kind="fabric", bottom="#d85a6a", skirt=True, shoe="#6a2f22", leg="#f4ecd8", eyes="button", open_brow=True, seam="#7a4a3a", extra=elif_x),
    dict(name="Zeynep", kind="Örgü bebek", skin="#e8b48c", skin_kind="knit", hair="#3a2320", top="#9a78c0", top_kind="knit", bottom="#7d5ca8", skirt=True, shoe="#f29ab0", shoe_kind="knit", leg="#f4ecd8", eyes="bead", extra=zeynep_x),
    dict(name="Defne", kind="Ahşap bebek", skin="#e6b884", skin_kind="wood", hair="#6b3a1c", top="#4f9a5a", top_kind="wood", bottom="#3f7f4a", skirt=True, shoe="#8c3328", shoe_kind="wood", leg="#e6b884", leg_kind="wood", eyes="dot", seams=False, laces=False, extra=defne_x),
    dict(name="Mira", kind="Keçe bebek", skin="#9a6446", skin_kind="felt", hair="#2a1a16", top="#f2b51c", top_kind="felt", bottom="#3a5f9a", shoe="#c23c30", eyes="bead", cheek="#c2554e", extra=mira_x),
    dict(name="Nehir", kind="Hamur bebek", skin="#f0bd9a", skin_kind="clay", hair="#d89a3a", top="#f4ecd8", top_kind="clay", bottom="#2f6ea8", shoe="#f4ecd8", shoe_kind="clay", eyes="dot", seams=False, extra=nehir_x),
    dict(name="Can", kind="Yamalı bebek", skin="#eebd96", skin_kind="fabric", hair="#4a2a1a", top="#3f7ac2", top_kind="fabric", bottom="#6a5038", shoe="#2f5f3a", eyes="button", seam="#f3e6c8", open_brow=False, extra=can_x),
    dict(name="Kerem", kind="Örgü bebek", skin="#c98a62", skin_kind="knit", hair="#241a1a", top="#e2803a", top_kind="knit", bottom="#44546e", shoe="#5a3320", shoe_kind="knit", eyes="bead", extra=kerem_x),
    dict(name="Aras", kind="Ahşap asker-denizci", skin="#eec89a", skin_kind="wood", hair="#3f2614", top="#f4ecd8", top_kind="wood", bottom="#2b4a7a", shoe="#2a2118", shoe_kind="wood", leg_kind="wood", eyes="dot", seams=False, laces=False, extra=aras_x),
    dict(name="Emir", kind="Çorap bebek", skin="#d8b89a", skin_kind="knit", hair="#c2502a", top="#3f9a86", top_kind="knit", bottom="#7a4a6a", shoe="#f2bd2c", shoe_kind="knit", eyes="dot", extra=emir_x),
    dict(name="Bora", kind="Mantar bebek", skin="#c99a66", skin_kind="cork", hair="#7a4a22", top="#57803a", top_kind="fabric", bottom="#8a6a44", shoe="#4a2c1c", eyes="bead", seam="#3a2418", cheek="#b8604a", extra=bora_x),
]
C[7]["kind"] = "Ahşap denizci"
# ---------- oyuna aktarım: her karakter için GLB (6 parça) + renk / normal dokusu ----------
def export_all():
    from mathutils import Matrix
    PARTS = {"govde": "govde", "bas": "bas", "kol_sol": "kol_sol", "kol_sag": "kol_sag", "bacak_sol": "bacak_sol", "bacak_sag": "bacak_sag"}
    scene.render.engine = "CYCLES"
    world = bpy.data.worlds.new("w"); scene.world = world
    world.light_settings.distance = .35
    for n, c in enumerate(C, 1):
        for o in list(scene.collection.objects): bpy.data.objects.remove(o, do_unlink=True)
        random.seed(3 + n); character(c, 0, 0); bpy.context.view_layer.update()
        dg = bpy.context.evaluated_depsgraph_get()
        groups = {}
        for o in [o for o in scene.collection.objects if o.type == "MESH"]:
            pivot = o.parent; key = pivot.name[len(c["name"]) + 1:]
            me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
            me.transform(Matrix.Translation(-pivot.matrix_world.translation) @ o.matrix_world)
            groups.setdefault(key, (pivot.matrix_world.translation.copy(), []))[1].append(me)
        for o in list(scene.collection.objects): bpy.data.objects.remove(o, do_unlink=True)
        joined = []
        for key, (at, meshes) in groups.items():
            objs = []
            for me in meshes:
                o = bpy.data.objects.new("p", me); scene.collection.objects.link(o); objs.append(o)
            bpy.ops.object.select_all(action="DESELECT")
            for o in objs: o.select_set(True)
            bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join()
            o = bpy.context.view_layer.objects.active; o.name = key; o.data.name = key; o.location = at; joined.append(o)
        bpy.ops.object.select_all(action="DESELECT")
        for o in joined:
            o.select_set(True)
            while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
            o.data.uv_layers.new(name="UVMap")
        bpy.context.view_layer.objects.active = joined[0]
        bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.002)
        bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=.002, rotate=True)
        bpy.ops.object.mode_set(mode="OBJECT")
        mats = {m for o in joined for m in o.data.materials}
        maps = {}
        for name, kind, args, samples in [("renk", "DIFFUSE", {"pass_filter": {"COLOR"}}, 4), ("golge", "AO", {}, 48), ("normal", "NORMAL", {}, 8)]:
            img = bpy.data.images.new(f"{n}_{name}", 1024, 1024, alpha=False)
            if name != "renk": img.colorspace_settings.name = "Non-Color"
            for m in mats:
                node = m.node_tree.nodes.get("bake") or m.node_tree.nodes.new("ShaderNodeTexImage"); node.name = "bake"; node.image = img; m.node_tree.nodes.active = node
            scene.cycles.samples = samples
            bpy.ops.object.bake(type=kind, margin=4, **args)
            img.filepath_raw = os.path.join(OUT, f"k{n}_{name}.png"); img.file_format = "PNG"; img.save(); maps[name] = img.filepath_raw
        col = Image.open(maps["renk"]).convert("RGB"); ao = Image.open(maps["golge"]).convert("L").point(lambda v: int(255 * (.55 + .45 * v / 255)))
        from PIL import ImageChops
        ImageChops.multiply(col, Image.merge("RGB", (ao, ao, ao))).save(os.path.join(OUT, f"k{n}_renk.jpg"), quality=92)
        for f in ("renk", "golge"): os.remove(maps[f])
        flat = bpy.data.materials.new(f"m{n}")
        for o in joined:
            o.data.materials.clear(); o.data.materials.append(flat)
            for poly in o.data.polygons: poly.material_index = 0
        bpy.ops.object.select_all(action="DESELECT")
        for o in joined: o.select_set(True)
        bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, f"k{n}.glb"), export_format="GLB", use_selection=True, export_cameras=False, export_lights=False, export_tangents=True)
        print("bitti", n, c["name"], "üçgen", sum(len(p.vertices) - 2 for o in joined for p in o.data.polygons), flush=True)

if EXPORT:
    export_all(); sys.exit(0)

CW, RH = 2.3, 3.75
for i, c in enumerate(C):
    x, z = (i % 5 - 2) * CW, (1 - i // 5) * RH
    character(c, x, z)
    for k in range(1):  # ahşap sergi diski
        ROOT[0] = None; PARENT[0] = None
        bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=64, radius1=.82, radius2=.8, depth=.16)
        obj(bm, mat("#c9955c", "wood"), (x, 0, z - .08), False)

# ---------- stüdyo ----------
world = bpy.data.worlds.new("w"); scene.world = world; world.use_nodes = True
bg = world.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = lin("#cfc6d8"); bg.inputs["Strength"].default_value = .55
def area(p, color, energy, size):
    l = bpy.data.lights.new("a", "AREA"); l.color = lin(color)[:3]; l.energy = energy; l.size = size
    o = bpy.data.objects.new("a", l); scene.collection.objects.link(o); o.location = p
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = (Vector((0, 0, 3)) - Vector(p)).to_track_quat("-Z", "Y")
area((-9, -10, 11), "#ffe8cc", 2200, 5); area((11, -6, 5), "#bcd4ff", 700, 7); area((2, 6, 10), "#ffd9a8", 900, 4)
cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"; cam.ortho_scale = CW * 5 + .2
co = bpy.data.objects.new("c", cam); scene.collection.objects.link(co)
d = Vector((0, -math.cos(math.radians(9)), math.sin(math.radians(9)))); target = Vector((0, 0, RH / 2 + 1.05))
co.location = target + d * 40; co.rotation_mode = "QUATERNION"; co.rotation_quaternion = (-d).to_track_quat("-Z", "Y"); scene.camera = co
scene.render.engine = "CYCLES"; scene.render.film_transparent = True
W = 2000; H = int(W * (RH * 2 + .75) / cam.ortho_scale)
scene.render.resolution_x, scene.render.resolution_y = W, H
scene.cycles.samples = int(os.environ.get("SAMPLES", "64")); scene.cycles.use_denoising = True
scene.view_settings.view_transform = "Standard"; scene.view_settings.exposure = -.15
scene.render.filepath = os.path.join(OUT, "raw.png")
bpy.ops.render.render(write_still=True)

# arka plan ve adlar
im = Image.open(scene.render.filepath).convert("RGBA")
back = Image.new("RGBA", im.size); dr = ImageDraw.Draw(back)
for y in range(H):
    t = y / H; dr.line([(0, y), (W, y)], fill=(int(236 - 30 * t), int(216 - 42 * t), int(208 - 30 * t), 255))
back.alpha_composite(im); dr = ImageDraw.Draw(back)
bold = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 38); thin = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 24)
from bpy_extras.object_utils import world_to_camera_view
bpy.context.view_layer.update()
for i, c in enumerate(C):
    x, z = (i % 5 - 2) * CW, (1 - i // 5) * RH
    p = world_to_camera_view(scene, co, Vector((x, -.82, z - .16))); px, py = p.x * W, (1 - p.y) * H
    dr.text((px, py + 26), f"{i + 1}. {c['name']}", font=bold, fill=(58, 38, 50, 255), anchor="mm")
    dr.text((px, py + 64), c["kind"], font=thin, fill=(100, 74, 88, 255), anchor="mm")
back.convert("RGB").save(os.path.join(OUT, "karakterler.jpg"), quality=92)
print("bitti", W, H)
