# Referans görseldeki izometrik odayı kurar, ışığı tek dokuya pişirir ve GLB olarak dışa aktarır (Blender 5.0 / bpy).
#   python room.py preview <klasör>   hızlı karşılaştırma görüntüsü
#   python room.py bake <klasör>      oda.glb + oda.jpg
# Koordinat: X = sol duvar boyunca (arka köşeden), Y = sağ duvar boyunca, Z = yukarı.
# L(), R(), F() referans görseldeki piksel konumunu (551x587) oda koordinatına çevirir.
import bpy, bmesh, math, os, random, sys
from mathutils import Vector, Matrix
from PIL import Image, ImageDraw

MODE, OUT = sys.argv[-2], sys.argv[-1]
os.makedirs(OUT, exist_ok=True)
random.seed(7)
S, H = 10.0, 7.4
def L(sx, sy): u = (275 - sx) / 26.3; return u, (290 + 13.8 * u - sy) / 31.6
def R(sx, sy): v = (sx - 275) / 26.3; return v, (290 + 13.8 * v - sy) / 31.6
def F(sx, sy): a = (sx - 275) / 26.3; b = (sy - 290) / 13.8; return (b - a) / 2, (b + a) / 2

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]

MATS = {}
def mat(color, rough=.7, emit=0.0, image=None):
    key = (color, rough, emit, image)
    if key in MATS: return MATS[key]
    m = bpy.data.materials.new("m%d" % len(MATS)); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(color)
    b.inputs["Roughness"].default_value = rough
    if "Specular IOR Level" in b.inputs: b.inputs["Specular IOR Level"].default_value = .2
    if image:
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(image)
        nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
        if emit: nt.links.new(t.outputs["Color"], b.inputs["Emission Color"])
    if emit:
        if not image: b.inputs["Emission Color"].default_value = lin(color)
        b.inputs["Emission Strength"].default_value = emit
    MATS[key] = m
    return m

def obj(name, bm, material, smooth=False):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); scene.collection.objects.link(o)
    me.materials.append(material)
    if smooth:
        for p in me.polygons: p.use_smooth = True
    return o

# köşe koordinatlarıyla kutu (x0..x1, y0..y1, z0..z1), pahlı
def box(x0, x1, y0, y1, z0, z1, color, bevel=.035, rough=.7, emit=0.0, rot=0.0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    size = Vector((x1 - x0, y1 - y0, z1 - z0))
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    b = min(bevel, min(size) * .45)
    if b > .004: bmesh.ops.bevel(bm, geom=list(bm.edges), offset=b, segments=2, affect="EDGES", profile=.6, clamp_overlap=True)
    o = obj("box", bm, mat(color, rough, emit))
    o.location = ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); o.rotation_euler.z = rot
    return o

def cyl(x, y, z0, z1, r, color, r2=None, seg=24, rough=.7, emit=0.0, axis="z"):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=z1 - z0)
    o = obj("cyl", bm, mat(color, rough, emit))
    o.location = (x, y, (z0 + z1) / 2)
    if axis == "x": o.rotation_euler.y = math.pi / 2
    if axis == "y": o.rotation_euler.x = -math.pi / 2
    mod = o.modifiers.new("b", "BEVEL"); mod.width = min(.03, (z1 - z0) * .3, r * .3); mod.segments = 2; mod.limit_method = "ANGLE"
    return o

def ball(x, y, z, r, color, sx=1, sy=1, sz=1, emit=0.0, rough=.5):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r)
    o = obj("ball", bm, mat(color, rough, emit), True); o.location = (x, y, z); o.scale = (sx, sy, sz)
    return o

def rod(a, b, r, color, seg=8):
    a, b = Vector(a), Vector(b); d = b - a
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=d.length)
    o = obj("rod", bm, mat(color)); o.location = (a + b) / 2
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y")
    return o

# ---------- kodla çizilen resimler ----------
def picture(name, w, h, kind):
    W, Hh = 256, max(64, int(256 * h / w)); im = Image.new("RGB", (W, Hh)); d = ImageDraw.Draw(im)
    def grad(top, bot, y0=0, y1=Hh):
        for y in range(y0, y1):
            t = (y - y0) / max(1, y1 - y0 - 1); d.line([(0, y), (W, y)], fill=tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3)))
    def ridge(base, amp, col, step=28):
        pts = [(0, Hh)] + [(x, base + random.uniform(-amp, amp)) for x in range(0, W + step, step)] + [(W, Hh)]
        d.polygon(pts, fill=col)
    if kind == "land":
        grad((120, 170, 205), (235, 215, 180)); ridge(Hh * .55, Hh * .1, (120, 120, 140)); ridge(Hh * .68, Hh * .08, (168, 98, 62)); ridge(Hh * .84, Hh * .05, (95, 70, 45))
    elif kind == "mount":
        grad((80, 140, 200), (210, 225, 235))
        d.polygon([(10, Hh), (130, Hh * .2), (250, Hh)], fill=(92, 112, 140)); d.polygon([(95, Hh * .42), (130, Hh * .2), (166, Hh * .42), (145, Hh * .38), (130, Hh * .47), (112, Hh * .37)], fill=(235, 240, 245))
        ridge(Hh * .72, Hh * .09, (182, 100, 50)); ridge(Hh * .86, Hh * .05, (120, 66, 36))
    elif kind == "ship":
        grad((200, 190, 170), (235, 200, 150)); d.ellipse([40, Hh * .15, 216, Hh * .85], fill=(235, 225, 200)); d.polygon([(70, Hh * .6), (190, Hh * .6), (165, Hh * .73), (92, Hh * .73)], fill=(70, 50, 40))
        d.polygon([(128, Hh * .2), (128, Hh * .57), (80, Hh * .57)], fill=(160, 70, 50)); d.polygon([(134, Hh * .27), (134, Hh * .57), (178, Hh * .57)], fill=(60, 90, 110))
    elif kind == "poster":
        d.rectangle([0, 0, W, Hh], fill=(150, 60, 45)); d.rectangle([20, 20, W - 20, Hh - 20], fill=(215, 170, 110))
        d.ellipse([70, Hh * .14, 186, Hh * .14 + 116], fill=(190, 80, 50))
        for i in range(6): d.rectangle([44, int(Hh * .6) + i * int(Hh * .055), W - 44 - random.randint(0, 70), int(Hh * .6) + i * int(Hh * .055) + 8], fill=(90, 45, 35))
    elif kind == "portrait":
        grad((228, 205, 165), (185, 150, 120)); d.ellipse([88, Hh * .2, 168, Hh * .2 + 90], fill=(120, 80, 60)); d.pieslice([50, int(Hh * .55), 206, int(Hh * 1.3)], 180, 360, fill=(70, 80, 120))
    elif kind == "dark":
        d.rectangle([0, 0, W, Hh], fill=(40, 40, 46))
        for i in range(8): d.rectangle([40, 30 + i * (Hh - 60) // 8, W - 40 - random.randint(0, 100), 30 + i * (Hh - 60) // 8 + 9], fill=(200, 195, 180))
    elif kind == "desk":
        grad((35, 45, 70), (20, 22, 35)); d.rectangle([26, 26, 120, 40], fill=(90, 150, 190))
        for i in range(5): d.rectangle([26, 56 + i * 24, 26 + random.randint(60, 190), 64 + i * 24], fill=(70, 100, 130))
    path = os.path.join(OUT, name + ".png"); im.save(path); return path

def quad(corners, material):
    bm = bmesh.new(); vs = [bm.verts.new(c) for c in corners]; f = bm.faces.new(vs)
    uv = bm.loops.layers.uv.new("UVMap")
    for loop, t in zip(f.loops, [(0, 0), (1, 0), (1, 1), (0, 1)]): loop[uv].uv = t
    return obj("quad", bm, material)

N_PIC = [0]
# çerçeveli resim: side "L" (y=0 duvarı) ya da "R" (x=0 duvarı); merkez ve boyut referans pikseli
def frame(side, cx, cy, wpx, hpx, kind, color="#6b4327", border=.09):
    u, z = (L if side == "L" else R)(cx, cy); w, h = wpx / 26.3, hpx / 31.6
    N_PIC[0] += 1; path = picture("pic%d" % N_PIC[0], w, h, kind); z0, z1, a, b = z - h / 2, z + h / 2, u - w / 2, u + w / 2
    t = .1
    for p0, p1, q0, q1 in [(a, b, z1 - border, z1), (a, b, z0, z0 + border), (a, a + border, z0 + border, z1 - border), (b - border, b, z0 + border, z1 - border)]:
        if side == "L": box(p0, p1, 0, t, q0, q1, color, .025)
        else: box(0, t, p0, p1, q0, q1, color, .025)
    m = mat("#ffffff", .6, 0.0, path)
    a += border; b -= border; z0 += border; z1 -= border
    if side == "L": quad([(b, .05, z0), (a, .05, z0), (a, .05, z1), (b, .05, z1)], m)
    else: quad([(.05, a, z0), (.05, b, z0), (.05, b, z1), (.05, a, z1)], m)

# ---------- oda kabuğu ----------
T = .32
box(-T, S, -T, S, -1.1, -.14, "#4b3a5c", .08)                      # taban
box(-T, S, -T, S, -.14, -.02, "#8a5a3c", .02)
N = 14; c = S / N
TILES = ["#c9633a", "#e8c58f", "#b9522f", "#efd2a2", "#d27a45"]
for i in range(N):
    for j in range(N):
        col = TILES[random.choice([0, 0, 2, 4])] if (i + j) % 2 else TILES[random.choice([1, 1, 3])]
        box(i * c + .008, (i + 1) * c - .008, j * c + .008, (j + 1) * c - .008, -.05, random.uniform(0, .008), col, .012, .45)
box(-T, S, -T, 0, -.14, H, "#c2bba6", .03)                          # sol duvar
box(-T, 0, 0, S, -.14, H, "#c2bba6", .03)                           # sağ duvar
box(-T - .03, S + .02, -T - .03, .04, H, H + .14, "#ead9ae", .04)
box(-T - .03, .04, .04, S + .02, H, H + .14, "#ead9ae", .04)
box(.0, S, 0, .09, 0, .28, "#8d6a4a", .02); box(0, .09, .09, S, 0, .28, "#8d6a4a", .02)

# ---------- duvar süsleri (sol) ----------
frame("L", 38, 209, 27, 40, "portrait"); frame("L", 95, 200, 28, 52, "portrait", "#3d3037")
frame("L", 162, 160, 46, 46, "land", "#8a5a30"); frame("L", 162, 212, 44, 54, "poster", "#7a3e26")
frame("L", 213, 137, 40, 46, "ship", "#5a3a28"); frame("L", 251, 130, 16, 28, "poster", "#3b2a22", .05)
frame("L", 118, 288, 28, 62, "dark", "#26222a", .06)
u, z = L(214, 187)                                                   # turuncu ışıklı pano
box(u - .9, u + .9, 0, .16, z - .95, z + .95, "#7a3b1e", .05)
for i in range(9): box(u - .78 + i * .175, u - .78 + i * .175 + .15, .12, .24, z - .82, z + .82, "#ff8a1e" if i % 2 else "#ffa63a", .05, emit=2.2)
box(u - .9, u + .9, .1, .3, z + .82, z + .98, "#9a5226", .04)
u, z = L(59, 208); cyl(u, .08, z - .08, z + .08, .2, "#8b5a34", seg=6, axis="y")
u, z = L(125, 193); cyl(u, .1, z - .09, z + .09, .28, "#3a2c2c", axis="y"); cyl(u, .2, z - .02, z + .02, .18, "#d9cdb0", axis="y")
for i, (sx, sy, col) in enumerate([(111, 232, "#e2b84a"), (126, 230, "#d96b4a"), (112, 248, "#e8d9a8"), (127, 246, "#c9a15a")]):
    u, z = L(sx, sy); box(u - .25, u + .25, 0, .06, z - .25, z + .25, col, .02)
for sx in (150, 160, 170):                                           # asılı anahtar ve aletler
    u, z = L(sx, 254); rod((u, .1, z), (u, .1, z - .7 - random.random() * .4), .035, "#c9b27a"); cyl(u, .1, z - .06, z + .06, .1, "#b08a48", axis="y")
u, z = L(162, 256); cyl(u, .12, z - .05, z + .05, .2, "#5b2e4a", axis="y")
u, z = L(236, 224); box(u - .14, u + .14, 0, .14, z - .2, z + .2, "#b83a2e", .04)
for sy in (140, 152, 164): u, z = L(258, sy); ball(u, .08, z, .08, "#8a6a40")

# ---------- duvar süsleri (sağ) ----------
frame("R", 302, 114, 27, 36, "portrait", "#5d3b28"); frame("R", 302, 151, 22, 26, "poster", "#8c3328", .06)
frame("R", 339, 143, 28, 44, "land", "#4a3226")
for sx, sy in [(364, 146), (364, 170)]:
    v, z = R(sx, sy); box(0, .12, v - .3, v + .3, z - .3, z + .3, "#a9713e", .05); box(.1, .16, v - .14, v + .14, z - .14, z + .14, "#d9b47a", .03)
for sx, sy, r in [(336, 199, .42), (354, 208, .4), (371, 217, .38)]:  # asılı tavalar
    v, z = R(sx, sy); cyl(.14, v, z - .07, z + .07, r * .85, "#2b2628", axis="x", rough=.35); cyl(.22, v, z - .02, z + .02, r * .55, "#3d3638", axis="x")
    rod((.14, v, z + r * .8), (.14, v, z + r * 1.7), .06, "#4a362a")
v, z = R(318, 208)                                                   # ahşap figür
box(0, .18, v - .2, v + .2, z - .5, z + .35, "#b0773f", .09); ball(.12, v, z + .6, .22, "#c58a4c"); box(0, .2, v - .36, v + .36, z - .05, z + .12, "#9a6534", .06)
frame("R", 431, 238, 76, 82, "mount", "#6e4526", .14)
v, z = R(477, 186); rod((.12, v, z - .6), (.12, v, z + .7), .09, "#b98a50"); box(.05, .25, v - .18, v + .18, z + .2, z + .38, "#8d5e33", .04)
v, z = R(491, 210); rod((0, v, z + .1), (.45, v, z + .1), .045, "#8a7440"); ball(.5, v, z, .26, "#ffd9a0", emit=6.0); cyl(.5, v, z + .12, z + .34, .32, "#c79a3a", r2=.14)
WALL_LAMP = (.95, v, z - .1)
v, z = R(485, 297)                                                   # küçük raf ve saksı
box(0, .7, v - .7, v + .7, z - .12, z + .03, "#8a5a32"); box(0, .55, v - .5, v + .2, z - .75, z - .12, "#a06c3c", .05)
cyl(.38, v - .2, z + .03, z + .45, .2, "#b85c34", r2=.26)
for i in range(14): ball(.38 + random.uniform(-.2, .2), v - .2 + random.uniform(-.25, .25), z + .55 + random.random() * .35, .14, "#5c8a3c", .5, 1, 1.3)
box(.05, .5, v + .25, v + .55, z + .03, z + .42, "#c9a060", .06)
frame("R", 522, 243, 20, 26, "poster", "#3a2820", .05); frame("R", 522, 283, 24, 38, "portrait", "#43291e", .06)
frame("R", 525, 325, 30, 24, "land", "#d8c9a8", .05); frame("R", 457, 325, 18, 22, "dark", "#8b6a3c", .04)
for sx, sy, col in [(497, 233, "#e0b23c"), (516, 246, "#c23c30"), (530, 250, "#c23c30"), (480, 232, "#e8c04a"), (494, 262, "#d8a33a")]:
    v, z = R(sx, sy); box(0, .14, v - .14, v + .14, z - .17, z + .17, col, .06)

# ---------- kitaplık (sol köşe) ----------
WOOD, WOODD, WOODL = "#9a6434", "#6e4322", "#bd8449"
x0, x1, d, h = 7.6, 9.8, 1.2, 5.6
box(x0, x1, .02, .14, 0, h, WOODD)
for x in (x0, x1 - .14): box(x, x + .14, .02, d, 0, h, WOOD)
box(x0 - .08, x1 + .08, .02, d + .1, h, h + .18, WOODL)
levels = [.18, 1.55, 2.8, 4.15]
for z in levels: box(x0, x1, .02, d, z - .14, z, WOOD)
BOOKS = ["#b0372f", "#2f5f86", "#d89a3a", "#4f7a46", "#7b4a78", "#cdbb93", "#8a3b2c", "#35535e"]
def books(x, y, z, n, hmax, flat=False):
    for i in range(n):
        w = random.uniform(.09, .16); hh = random.uniform(hmax * .65, hmax)
        box(x, x + w - .012, y, y + random.uniform(.6, .75), z, z + hh, random.choice(BOOKS), .02)
        box(x, x + w - .012, y + .76 - .12, y + .77 - .06, z + hh * .75, z + hh * .8, "#e8d9ae", 0)
        x += w
books(x0 + .2, .25, .18, 12, 1.15); books(x0 + .55, .25, 1.55, 9, 1.0)
for i in range(4): box(x0 + .35 + i * .05, x0 + 1.35, .3, 1.0, 2.8 + i * .17, 2.8 + i * .17 + .15, BOOKS[i], .03)
ball(x1 - .55, .75, 3.1, .27, "#d9a03c"); cyl(x1 - .55, .75, 2.8, 2.9, .2, WOODD)
books(x0 + .25, .25, 2.8 + .7, 3, .45)
box(x0 + .9, x0 + 1.75, .25, .95, 4.15, 4.6, "#c9a15a", .08); cyl(x0 + .5, .7, 4.15, 4.75, .22, "#3f6a74"); ball(x0 + .5, .7, 4.85, .12, "#e0c070")
box(x0 + .3, x0 + .9, .4, 1.0, h + .18, h + .6, "#c78a46", .1); cyl(x0 + 1.5, .65, h + .18, h + .75, .26, "#e8d5a0", r2=.2); cyl(x0 + 1.5, .65, h + .75, h + .85, .14, "#8a4a2c")

# ---------- saksı bitkileri ----------
def leaf(p, dirv, size, color):
    bm = bmesh.new()
    pts = [(0, 0, 0), (size * .35, size * .26, .02), (size * .75, size * .2, .03), (size, 0, 0), (size * .75, -size * .2, .03), (size * .35, -size * .26, .02)]
    bm.faces.new([bm.verts.new(q) for q in pts])
    o = obj("leaf", bm, mat(color, .55)); o.location = p
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = Vector(dirv).to_track_quat("X", "Z")
    # yaprak tek yüzlü: pişen (aydınlık) yüzü bakış yönüne çevir
    if (o.rotation_quaternion @ Vector((0, 0, 1))).dot(Vector((1, 1, .8))) < 0: o.data.flip_normals()
def plant(x, y, scale):
    cyl(x, y, 0, .85 * scale, .34 * scale, "#8c4a2c", r2=.5 * scale); cyl(x, y, .8 * scale, .95 * scale, .54 * scale, "#a65a34")
    cyl(x, y, .9 * scale, .97 * scale, .45 * scale, "#3a2618")
    top = Vector((x, y, .95 * scale))
    for _ in range(9):
        tip = top + Vector((random.uniform(-.55, .55), random.uniform(-.55, .55), random.uniform(.9, 2.2))) * scale
        rod(top, tip, .028 * scale, "#5d4426", 5)
        for i in range(16):
            p = top.lerp(tip, random.uniform(.3, 1.05)) + Vector((random.uniform(-.2, .2), random.uniform(-.2, .2), random.uniform(-.15, .15))) * scale
            a = random.uniform(0, 6.28)
            leaf(p, (math.cos(a), math.sin(a), random.uniform(-.35, .55)), random.uniform(.24, .36) * scale, random.choice(["#3f6e33", "#54863c", "#6c9a45", "#355c2e"]))
plant(5.55, .85, 1.1)
plant(3.45, 9.0, 1.15)

# ---------- televizyon dolabı ----------
def drawers(face, a, b, z0, z1, pos, color, handle="#d9b36a"):
    if face == "y":
        box(a + .05, b - .05, pos, pos + .06, z0, z1, color, .02); box((a + b) / 2 - .16, (a + b) / 2 + .16, pos + .05, pos + .11, (z0 + z1) / 2 - .035, (z0 + z1) / 2 + .035, handle, .02)
    else:
        box(pos, pos + .06, a + .05, b - .05, z0, z1, color, .02); box(pos + .05, pos + .11, (a + b) / 2 - .16, (a + b) / 2 + .16, (z0 + z1) / 2 - .035, (z0 + z1) / 2 + .035, handle, .02)
for x in (1.2, 4.1):
    for y in (.15, 1.25): box(x, x + .14, y, y + .14, 0, .3, WOODD)
box(1.15, 4.35, .08, 1.42, .28, 1.35, WOOD); box(1.05, 4.45, .05, 1.52, 1.35, 1.5, WOODL)
for z in (.38, .86):
    drawers("y", 1.2, 2.05, z, z + .42, 1.42, "#8a8a86"); drawers("y", 3.45, 4.3, z, z + .42, 1.42, "#8a8a86")
box(2.12, 3.38, 1.38, 1.44, .38, 1.28, "#3a2416", 0); box(2.2, 3.3, 1.4, 1.52, .5, .72, "#2b2a30"); box(2.3, 2.55, 1.5, 1.54, .57, .65, "#6ad0a0", 0, emit=2.0)
books(2.2, .72, .76, 4, .42)
box(2.45, 3.25, .5, 1.0, 1.5, 1.6, "#2c2a2e", .04); box(2.75, 2.95, .65, .8, 1.55, 1.85, "#2c2a2e")
box(1.8, 3.95, .55, .78, 1.82, 3.3, "#d8d2c4", .07); box(1.9, 3.85, .76, .81, 1.92, 3.2, "#241f2a", .01, .25)
cyl(1.45, .75, 1.55, 2.25, .36, "#e9e2d2", axis="x", r2=.36); cyl(1.87, .75, 1.87, 1.93, .14, "#8a7a66", axis="x")
box(1.15, 1.8, .45, 1.05, 1.5, 1.62, "#b9b0a0")
box(3.95, 4.35, .5, 1.0, 1.5, 2.2, "#cfc8b8", .05); [box(4.0 + .11 * i, 4.07 + .11 * i, 1.0, 1.02, 1.6, 2.05, "#4a4a52", 0) for i in range(3)]
box(4.45, 4.95, .8, 1.3, 0, .7, "#3f7a80", .1)

# ---------- arka köşedeki dolap ----------
box(.05, 1.05, .05, 1.4, 0, 4.0, "#3d3a46", .1, .45)
box(1.04, 1.1, .15, 1.3, 2.2, 3.85, "#46424f", .03); box(1.04, 1.1, .15, 1.3, .2, 2.05, "#46424f", .03)
for z in (2.6, 1.4): box(1.09, 1.16, 1.05, 1.15, z, z + .5, "#c9c2b0", .02)
box(.2, .95, .25, 1.2, 4.0, 4.5, "#2f6e86", .13); box(.4, .75, .5, .95, 4.5, 4.62, "#24566a", .04); box(.94, 1.0, .5, .9, 4.15, 4.35, "#e0c890", .02)

# ---------- metal raf (sağ duvar) ----------
IRON = "#2c2830"
for x in (.12, .98):
    for y in (2.0, 3.35): box(x, x + .07, y, y + .07, 0, 3.3, IRON, .01)
for z in (.3, 1.15, 2.0, 2.85): box(.1, 1.08, 1.98, 3.45, z, z + .07, "#4a434c", .015)
cyl(.55, 2.4, .37, .85, .3, "#3c6a9a"); box(.2, .9, 2.85, 3.35, .37, .75, "#8a5a32", .08)
for i in range(3): cyl(.55, 2.3 + i * .38, 1.22, 1.62 - i * .06, .16, ["#c9543a", "#d8c9a0", "#4f7a46"][i])
box(.2, .95, 2.15, 2.85, 2.07, 2.45, "#b9b2a2", .08); cyl(.55, 3.15, 2.07, 2.6, .17, "#6a8a9a")
box(.2, .8, 2.35, 3.0, 2.92, 3.55, "#d8d0bc", .08); box(.79, .84, 2.45, 2.9, 3.05, 3.4, "#39506a", .02)
cyl(.55, 3.3, 2.92, 3.3, .1, "#c23c30"); ball(1.25, 3.55, .28, .28, IRON); rod((1.25, 3.55, .28), (.7, 3.3, 1.2), .04, IRON)
cyl(1.6, 3.6, .02, .12, .45, IRON)

# ---------- bilgisayar masası ----------
box(.1, 1.85, 4.05, 7.3, .2, 1.4, WOOD); box(.08, 1.98, 3.95, 7.42, 1.4, 1.55, WOODL)
for y in (4.12, 7.08):
    for x in (.2, 1.65): box(x, x + .14, y, y + .14, 0, .22, WOODD)
for i, (a, b) in enumerate([(4.1, 5.2), (5.2, 6.3), (6.3, 7.25)]):
    drawers("x", a, b, .3, .82, 1.84, "#a86f3a"); drawers("x", a, b, .86, 1.34, 1.84, "#a86f3a")
box(.35, 1.0, 5.2, 6.2, 1.55, 1.72, "#bfb8a6", .05)
box(.18, .8, 4.95, 6.4, 1.8, 3.35, "#cfc8b6", .14); box(.75, 1.0, 4.65, 6.75, 1.72, 3.55, "#e4ddcc", .1)
quad([(1.006, 4.83, 1.9), (1.006, 6.57, 1.9), (1.006, 6.57, 3.37), (1.006, 4.83, 3.37)], mat("#ffffff", .2, .5, picture("screen", 1.74, 1.47, "desk")))
box(.97, 1.04, 6.45, 6.6, 1.76, 1.84, "#4ac070", .01, emit=2.0)
box(1.2, 1.75, 4.55, 6.15, 1.55, 1.66, "#ded6c4", .03)
for r_ in range(3):
    for i in range(10): box(1.25 + r_ * .15, 1.36 + r_ * .15, 4.62 + i * .148, 4.73 + i * .148, 1.66, 1.7, "#a39b8c", .008)
box(1.35, 1.65, 6.4, 6.65, 1.55, 1.66, "#d8d0c0", .07)
cyl(.9, 7.05, 1.55, 2.05, .13, "#3f7a46"); cyl(.9, 7.05, 2.05, 2.25, .05, "#3f7a46"); ball(1.35, 7.15, 1.78, .22, "#ffa43a", emit=3.0); cyl(1.35, 7.15, 1.55, 1.6, .2, IRON)
box(.3, .9, 4.15, 4.65, 1.55, 1.9, "#8a3b2c", .06); ball(.6, 4.4, 2.1, .18, "#c23c30")

# ---------- siyah merdiven raf (sağ uç) ----------
for x in (.1, 1.2):
    for y in (8.6, 9.85): rod((x, y, 0), (x * .6 + .1, y, 3.7), .06, IRON)
for z, deep in [(.35, 1.3), (1.35, 1.18), (2.35, 1.02), (3.35, .85)]: box(.08, deep, 8.55, 9.92, z, z + .09, "#3b3540", .02)
books(.2, 8.7, 1.44, 3, .55); box(.2, 1.0, 9.15, 9.75, 1.44, 1.75, "#46606e", .08)
box(.2, .95, 8.65, 9.5, .44, .95, "#6a4a32", .1); cyl(.6, 9.65, .44, .9, .18, "#b9a060")
cyl(.55, 8.9, 2.44, 2.85, .22, "#2f2b33"); ball(.55, 8.9, 3.0, .17, "#39506a"); box(.2, .85, 9.2, 9.75, 2.44, 2.7, "#c9c0aa", .05)
box(.2, .7, 8.7, 9.3, 3.44, 3.75, "#2f5f86", .07); cyl(.45, 9.6, 3.44, 3.9, .14, "#3a3540"); ball(.45, 9.6, 4.0, .15, "#d8a33a")

# ---------- mavi dolap ve lamba ----------
box(1.7, 2.75, 8.6, 9.7, 0, 1.75, "#2f6ea8", .13)
for z in (.3, .55, .8, 1.05, 1.3): box(2.74, 2.78, 8.8, 9.5, z, z + .09, "#1f4a78", .01)
cyl(2.2, 9.15, 1.75, 1.85, .3, IRON); cyl(2.2, 9.15, 1.85, 2.15, .08, "#c9b27a"); cyl(2.2, 9.15, 2.1, 2.5, .34, "#3ad6d0", r2=.12, emit=2.6)
LAMP = (2.4, 9.0, 2.0)

# ---------- koltuk (sırtı öne) ----------
RED, REDD, BLUE = "#b23a3c", "#95292f", "#3d6488"
for x in (6.65, 8.55):
    for y in (2.45, 6.1): box(x, x + .2, y, y + .2, 0, .32, "#2c2630")
box(6.5, 8.85, 2.3, 6.4, .3, .95, BLUE, .09)
for a, b in [(2.62, 4.33), (4.37, 6.08)]: box(6.55, 8.3, a, b, .95, 1.38, RED, .17)
box(8.2, 8.88, 2.3, 6.4, .9, 2.35, RED, .22)
for a, b in [(2.62, 4.33), (4.37, 6.08)]: box(7.95, 8.35, a, b, 1.35, 2.2, REDD, .18)
for a in (2.3, 6.05): box(6.55, 8.5, a, a + .36, .9, 1.78, RED, .16)
cyl(8.7, 6.42, .25, .75, .26, "#3a3540", axis="y")
box(6.9, 7.5, 4.6, 5.3, 1.38, 1.62, "#d98a70", .11, rot=.3)

# ---------- sehpa ----------
for x in (3.75, 5.2):
    for y in (4.05, 5.45): box(x, x + .14, y, y + .14, 0, .82, WOODD)
box(3.6, 5.45, 3.9, 5.75, .8, .97, WOODL, .05)
for i in range(5): box(3.66 + i * .355, 3.99 + i * .355, 3.96, 5.69, .965, .982, "#b57c42" if i % 2 else "#c58c50", .004)
box(4.0, 4.6, 4.3, 4.75, .985, 1.04, "#e8dfc8", .02, rot=.4); box(4.7, 5.05, 5.0, 5.55, .985, 1.09, "#4a4a58", .03, rot=-.2); box(4.45, 4.62, 5.25, 5.6, .985, 1.06, "#c9c2b0", .02)

# ---------- yuvarlak masa (ön) ----------
cx, cy = 8.2, 8.5
cyl(cx, cy, 1.3, 1.46, .98, "#5a4438"); cyl(cx, cy, .5, .6, .7, "#4a372e"); cyl(cx, cy, 0, .12, .55, "#3a2a24")
cyl(cx, cy, .1, 1.3, .14, "#3a2a24")
for a in (0.4, 2.0, 3.6, 5.2): rod((cx + .72 * math.cos(a), cy + .72 * math.sin(a), 1.3), (cx + .62 * math.cos(a), cy + .62 * math.sin(a), 0), .07, "#4a372e")
box(cx + .55, cx + .9, cy + .3, cy + .65, 0, 1.3, "#6e4a30", .05)
box(cx - .6, cx - .05, cy - .2, cy + .15, 1.46, 1.54, "#4c5a68", .03, rot=.5); cyl(cx + .3, cy - .35, 1.46, 1.75, .16, "#b9a98a"); box(cx + .05, cx + .65, cy + .25, cy + .42, 1.46, 1.52, "#2f2b33", .02, rot=-.6)
cyl(cx - .15, cy + .5, 1.46, 1.55, .2, "#8a5a32")

# ---------- küçük tabure, tahta, ufak eşyalar ----------
for x in (5.85, 6.65):
    for y in (8.45, 9.25): rod((x + .05, y + .05, .85), (x + (-.1 if x < 6 else .2), y + (-.1 if y < 9 else .2), 0), .07, WOODD)
box(5.75, 6.95, 8.35, 9.55, .82, .97, WOODL, .06); box(6.1, 6.55, 8.7, 9.05, .97, 1.05, "#c9a060", .03, rot=.5)
box(3.7, 4.7, 7.5, 8.65, .02, .12, "#e8e0d0", .03, rot=.08); box(3.9, 4.45, 7.75, 8.3, .12, .17, "#b9c2c8", .02, rot=-.3)
for i in range(3): box(4.0 + i * .3, 4.22 + i * .3, 8.9, 9.8, .0, .12 + i * .03, ["#a9713e", "#b98550", "#8d5c32"][i], .03)
box(6.2, 6.65, 7.0, 7.45, 0, .12, "#e2808a", .05, rot=.6); box(6.75, 7.05, 7.4, 7.7, 0, .1, "#e8d8b0", .04, rot=-.4)
cyl(5.0, 1.9, 0, .22, .2, "#c9a060"); box(5.9, 6.3, 1.6, 2.1, 0, .2, "#d9706a", .06, rot=.3)
for i in range(3): box(.2, .8, 7.6, 8.2 - i * .06, i * .14, i * .14 + .13, BOOKS[i + 2], .025)

# ---------- ışık ----------
world = bpy.data.worlds.new("w"); scene.world = world; world.use_nodes = True
bg = world.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = lin("#c9a9c4"); bg.inputs["Strength"].default_value = .62
def light(kind, loc, color, energy, size=None, target=None):
    l = bpy.data.lights.new(kind, kind); l.color = lin(color)[:3]; l.energy = energy
    if kind == "SUN": l.angle = size
    elif kind == "AREA": l.size = size
    else: l.shadow_soft_size = size or .2
    o = bpy.data.objects.new(kind, l); scene.collection.objects.link(o); o.location = loc
    if target: o.rotation_mode = "QUATERNION"; o.rotation_quaternion = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y")
    return o
light("SUN", (14, 8, 16), "#ffe6c4", 2.4, math.radians(28), (2, 3, 0))
light("AREA", (7, 7, 10), "#ffd9b0", 220, 6, (3, 3, 0))
u, z = L(214, 187); light("AREA", (u, .7, z), "#ff8a2a", 45, 1.4, (u, 5, z - 1.5))
light("POINT", WALL_LAMP, "#ffb860", 40, .25)
light("POINT", LAMP, "#4ae0d8", 30, .2)
light("POINT", (1.8, 7.2, 2.0), "#ffa040", 14, .2)

# ---------- kamera (referansla aynı açı) ----------
elev = math.asin(13.8 / 26.3)
d = Vector((math.cos(elev) * .7071, math.cos(elev) * .7071, math.sin(elev)))
cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"; cam.ortho_scale = 587 / 37.2
co = bpy.data.objects.new("c", cam); scene.collection.objects.link(co)
co.location = Vector((0, 0, -.11)) + d * 40; co.rotation_mode = "QUATERNION"; co.rotation_quaternion = (-d).to_track_quat("-Z", "Y"); scene.camera = co

scene.render.engine = "CYCLES"; scene.cycles.device = "CPU"
scene.view_settings.view_transform = "Standard"; scene.view_settings.exposure = .12
scene.cycles.max_bounces = 6

# tüm parçaları tek ağda topla
dg = bpy.context.evaluated_depsgraph_get()
parts = [o for o in scene.collection.objects if o.type == "MESH"]
for o in parts:
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    o.modifiers.clear(); o.data = me
    if not me.uv_layers: me.uv_layers.new(name="UVMap")
    else: me.uv_layers[0].name = "UVMap"
    me.transform(o.matrix_world); o.matrix_world = Matrix.Identity(4); o.rotation_mode = "XYZ"
bpy.context.view_layer.update()
bpy.ops.object.select_all(action="DESELECT")
for o in parts: o.select_set(True)
bpy.context.view_layer.objects.active = parts[0]
bpy.ops.object.join()
room = bpy.context.view_layer.objects.active; room.name = "oda"
print("üçgen:", sum(len(p.vertices) - 2 for p in room.data.polygons), "malzeme:", len(room.data.materials))

if MODE == "preview":
    scene.render.resolution_x, scene.render.resolution_y = 826, 880
    scene.cycles.samples = 40; scene.cycles.use_denoising = True
    scene.render.film_transparent = True
    scene.render.filepath = os.path.join(OUT, "preview.png")
    bpy.ops.render.render(write_still=True)
    im = Image.open(scene.render.filepath).convert("RGBA"); back = Image.new("RGBA", im.size, (210, 167, 169, 255)); back.alpha_composite(im); back.save(scene.render.filepath)
else:
    SIZE = 2048
    atlas = room.data.uv_layers.new(name="Atlas")
    room.data.uv_layers.active = atlas
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.0012)
    bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=.0012, rotate=True)
    bpy.ops.object.mode_set(mode="OBJECT")
    img = bpy.data.images.new("bake", SIZE, SIZE, float_buffer=True, alpha=False)
    for m in room.data.materials:
        nt = m.node_tree
        # resim dokuları kendi UV'sinden okunmalı
        for t in [n for n in nt.nodes if n.type == "TEX_IMAGE"]:
            uvn = nt.nodes.new("ShaderNodeUVMap"); uvn.uv_map = "UVMap"; nt.links.new(uvn.outputs["UV"], t.inputs["Vector"])
        target = nt.nodes.new("ShaderNodeTexImage"); target.image = img; nt.nodes.active = target
    scene.cycles.samples = int(os.environ.get("SAMPLES", "400"))
    scene.cycles.use_adaptive_sampling = True; scene.cycles.adaptive_threshold = .02
    bpy.ops.object.bake(type="COMBINED", pass_filter={"DIRECT", "INDIRECT", "COLOR", "DIFFUSE", "EMIT"}, margin=3)
    scene.render.image_settings.file_format = "JPEG"; scene.render.image_settings.quality = 93
    img.save_render(os.path.join(OUT, "oda.jpg"), scene=scene)
    # dışa aktarımda yalnızca atlas UV'si ve tek düz malzeme kalsın
    room.data.uv_layers.remove(room.data.uv_layers["UVMap"])
    flat = bpy.data.materials.new("pismis"); room.data.materials.clear(); room.data.materials.append(flat)
    for p in room.data.polygons: p.material_index = 0
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "oda.glb"), export_format="GLB", use_selection=True, export_materials="EXPORT", export_cameras=False, export_lights=False)
print("bitti")
