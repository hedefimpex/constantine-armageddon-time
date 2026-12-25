"""Açık dünya görselleri: 45° kuşbakışı (ortografik), kil üslubu, pişirilmiş yumuşak gölge.
Kullanım: python3.11 render_world.py <çıktı_klasörü>   (pip: bpy==5.0.1 pillow)
Dünya birimi: x sağa; Blender -y = ekranda aşağı (kameraya doğru); z yukarı.
Ekranda: sx = x, sy = dünya_y * sin45 - z * cos45. Her görselin tabanı (0,0,0) 'çapa' noktasıdır."""
import bpy, math, random, sys, os, json
from mathutils import Vector
from PIL import Image, ImageChops

here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(here, "..", "..", "istanbul", "art"))
import render_jungle as J
import render_pine as P

OUT = sys.argv[-1]; J.OUT = OUT; J.TMP = os.path.join(OUT, "_tmp"); os.makedirs(J.TMP, exist_ok=True)
ONLY = os.environ.get("ONLY")
V = J.V; put = J.put; mesh = J.mesh; tube = J.tube
E = math.radians(45); SIN, COS = math.sin(E), math.cos(E)
UP = V(0, SIN, COS); BACK = V(0, -COS, SIN)
RES = 4  # birim başına piksel (ekran 270 birim yüksek = 1080 px)
META = {}

def mats():
    M = P.mats()
    m = lambda n, a, b, s=.1, bump=.4: J.mat(n, a, b, s, .9, bump, 1.5)
    M.update(skin=m("skin", "d99a6c", "e8ab7c", .2, .1), shirt=m("shirt", "1d6f72", "2a8a8a", .2, .25),
             jeans=m("jeans", "2c4a80", "3a5d99", .3, .25), cap=m("capr", "8e2a2a", "b23a34", .3, .25),
             scarf=m("scarf", "d4621c", "f0852c", .3, .25), pack=m("pack", "7a5230", "9a6c40", .3, .3),
             hair=m("hair", "3a2416", "55361f", .5, .5), shoe=m("shoe", "4a241c", "6a342a", .3, .2),
             wall=m("wall", "c9a56a", "dfc18a", .06, .5), roof=m("roof", "8e3a26", "b4512f", .15, .6),
             glass=J.mat("glass", "f2b84a", "ffd978", .2, .3, emit=1.4), plank=m("plank", "6a4020", "8a5a2e", .2, .5),
             fur=m("fur", "b9a58c", "d8c8ae", .3, .5), white=m("wht", "e8e2d2", "f6f1e4", .3, .2),
             red=m("red", "a8262a", "cf3a36", .3, .2), flower=m("fl", "d9577f", "f07ba0", .3, .2),
             flower2=m("fl2", "e8b52a", "ffd24a", .3, .2))
    return M

def edge_fade(im, m=28):
    """Kare kenarında kesilen gölgeyi yumuşatır; nesnenin kendisine (opak piksel) dokunmaz."""
    al = im.getchannel("A"); W, H = im.size
    ramp = lambda n: [min(1, min(i, n - 1 - i) / m) for i in range(n)]
    rx, ry = ramp(W), ramp(H)
    mask = Image.new("L", (W, H)); mask.putdata([int(255 * min(x, y)) for y in ry for x in rx])
    soft = ImageChops.multiply(al, mask)
    im.putalpha(Image.composite(al, soft, al.point(lambda v: 255 if v > 190 else 0)))
    return im

def seamless(im):
    """Karo dikişini gizler: yarım kaydırılmış kopyayı kenarlarda karıştırır."""
    W, H = im.size; other = ImageChops.offset(im, W // 2, H // 2)
    ramp = lambda n: [max(0, 1 - min(i, n - 1 - i) / (n * .16)) for i in range(n)]
    rx, ry = ramp(W), ramp(H)
    mask = Image.new("L", (W, H)); mask.putdata([int(255 * max(x, y)) for y in ry for x in rx])
    return Image.composite(other, im, mask)

def shot(name, w, h, vc, samples=24, shadow=True):
    """w×h birimlik kare; vc: görüntü merkezinin tabandan ekran-yukarı uzaklığı."""
    sc = bpy.context.scene; sc.cycles.samples = samples
    if shadow:
        g = mesh("catch", [V(-400, -400, 0), V(400, -400, 0), V(400, 400, 0), V(-400, 400, 0)], [(0, 1, 2, 3)], J.mat("c", "808080", "808080"))
        o = bpy.data.objects.new("catch", g); sc.collection.objects.link(o); o.is_shadow_catcher = True
    cam = bpy.data.cameras.new("c"); cam.type = 'ORTHO'; cam.ortho_scale = max(w, h); cam.clip_end = 3000
    c = bpy.data.objects.new("c", cam); sc.collection.objects.link(c); sc.camera = c
    c.location = UP * vc + BACK * 900; c.rotation_euler = (math.pi / 2 - E, 0, 0)
    sc.render.resolution_x, sc.render.resolution_y = int(w * RES), int(h * RES)
    f = os.path.join(J.TMP, name + ".png"); sc.render.filepath = f; bpy.ops.render.render(write_still=True)
    im = Image.open(f).convert("RGBA")
    if shadow:  # gölge yakalayıcının tüm kareye yaydığı soluk perdeyi temizle, kenarda yumuşat
        al = im.getchannel("A"); W, H = im.size
        t = max(al.getpixel(p) for p in ((2, 2), (W - 3, 2), (2, H - 3), (W - 3, H - 3), (W // 2, 2), (2, H // 2), (W - 3, H // 2))) 
        t = min(150, t + 8)
        al = al.point(lambda v: 0 if v <= t else int((v - t) * 255 / (255 - t)))
        im.putalpha(al)
        im = edge_fade(im)
    return im

def keep(name, im, ax, ay):
    im.save(os.path.join(OUT, name + ".webp"), quality=90, method=6); META[name] = [ax, ay]
    print("saved", name, im.size)

def thing(name, w, h, build, below=14, seed=3, **kw):
    """Tek nesne: çapa yatayda ortada, alttan `below` birim yukarıda."""
    if ONLY and "things" not in ONLY: return
    P.reset(); J.PERIOD = None; M = mats(); build(random.Random(seed), M)
    vc = h / 2 - below
    keep(name, shot(name, w, h, vc, **kw), w * RES / 2, (h - below) * RES)

# ---------------- doğa ----------------
def pine(height, tiers, seed):
    return lambda rnd, M: P.pine(random.Random(seed), 0, 0, 0, height, M, tiers)
thing("pine1", 80, 120, pine(120, 6, 1), below=22)
thing("pine2", 68, 100, pine(96, 5, 7), below=20)
thing("pine3", 46, 66, pine(62, 4, 12), below=14)
thing("rock1", 52, 40, lambda r, M: P.rocks(r, 0, 0, -2, 12, M))
thing("rock2", 34, 28, lambda r, M: P.rocks(r, 0, 0, -1, 7, M), below=10, seed=8)
thing("bush", 56, 40, lambda r, M: P.bushes(r, 0, 0, 4, 11, M), below=14)
def fern(r, M):
    leaf = P.pebble_leaf(M)
    for dx, dy, h in ((-5, 2, 20), (3, -1, 26), (8, 4, 16)): P.sprig(r, dx, dy, 0, h, M, leaf)
thing("fern", 40, 40, fern, below=12)
def flowers(mat):
    def build(r, M):
        for _ in range(9):
            x, y, h = r.uniform(-11, 11), r.uniform(-9, 9), r.uniform(3, 7)
            put(tube("s", [V(x, y, 0), V(x, y, h * .4), V(x, y, h * .7), V(x, y, h)], .35, .3, M["moss2"], sides=6, seg=4, gnarl=0))
            for k in range(5):
                a = k * 1.2566; put(P.blob(r, 1.25, M[mat], .5, 0), (x + math.cos(a) * 1.5, y + math.sin(a) * 1.5, h))
            put(P.blob(r, 1, M["white"], .8, 0), (x, y, h + .4))
    return build
thing("flowerp", 34, 28, flowers("flower"), below=10, shadow=False)
thing("flowery", 34, 28, flowers("flower2"), below=10, seed=21, shadow=False)
def mush(r, M):
    for x, y, s in ((-3, 0, 1.0), (5, -3, .65), (3, 5, .5)):
        put(tube("s", [V(x, y, 0), V(x, y, 3 * s), V(x, y, 6 * s), V(x, y, 8 * s)], 2 * s, 1.6 * s, M["white"], sides=10, seg=6, gnarl=0))
        put(P.blob(r, 6 * s, M["red"], .6, .02), (x, y, 8 * s))
        for _ in range(6):
            a, q = r.uniform(0, 6.28), r.uniform(1, 4.2)
            put(P.blob(r, .8 * s, M["white"], .6, 0), (x + math.cos(a) * q * s, y + math.sin(a) * q * s, (8 + 3.6 * math.sqrt(max(0, 1 - (q / 6) ** 2))) * s))
thing("mush", 28, 28, mush, below=9)
thing("stump", 52, 46, P.stump, below=18)
def log(r, M):
    put(tube("l", [V(-24, 3, 6), V(-8, 0, 6), V(8, 0, 6), V(24, -3, 6)], 6.5, 6, M["bark"], sides=24, seg=20, gnarl=.12))
    for x, y, s in ((-24.3, 3, -1), (24.3, -3, 1)):
        for i, (rr, m) in enumerate(((6.2, "bark"), (5.2, "wood"), (3, "bark"), (2.4, "wood"))):
            o = P.blob(r, rr, M[m], 1, 0); put(o, (x + s * i * .12, y, 6), (0, 0, 0), (.06, 1, 1))
    put(P.blob(r, 5, M["moss"], .4, .2, 2), (-6, -1, 11.6))
thing("log", 68, 42, log, below=14)

# ---------------- yapılar ----------------
def box(name, x0, x1, y0, y1, z0, z1, m):
    v = [V(x, y, z) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
    o = bpy.data.objects.new(name, mesh(name, v, [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)], m, smooth=False))
    bpy.context.scene.collection.objects.link(o)
    b = o.modifiers.new("b", 'BEVEL'); b.width = 1.2; b.segments = 3
    return o
def cabin(r, M):  # taban 76×48, ön yüz kameraya
    box("body", -38, 38, -22, 26, 0, 34, M["wall"])
    for z in (8, 17, 26): box("band", -38.6, 38.6, -22.6, 26.6, z, z + .9, M["plank"])
    for x in (-38, 36): box("post", x, x + 2.5, -23.5, -21, 0, 36, M["plank"])
    for i in range(9):  # kiremit sıraları
        t = i / 9; z = 33 + t * 30
        for s in (1, -1):
            y = 2 + s * (31 - t * 31)
            for k in range(14):
                put(P.blob(r, 4.3, M["roof"], .55, .03), (-40 + k * 6.2 + (3 if i % 2 else 0), y, z), (s * .75, 0, 0))
    put(tube("ridge", [V(-44, 2, 63), V(-15, 2, 63.5), V(15, 2, 63.5), V(44, 2, 63)], 3, 3, M["plank"], sides=12, seg=10, gnarl=.05))
    for x in (-37.5, 37.5):
        o = bpy.data.objects.new("g", mesh("g", [V(x, -22, 34), V(x, 26, 34), V(x, 2, 60)], [(0, 1, 2)], M["wall"], smooth=False))
        bpy.context.scene.collection.objects.link(o)
    box("door", -7, 7, -23.5, -21, 0, 23, M["plank"]); put(P.blob(r, 1.2, M["gold"], 1, 0), (4, -24, 11))
    for x in (-24, 24):
        box("frame", x - 8, x + 8, -23, -21.5, 10, 26, M["plank"]); box("glass", x - 6.5, x + 6.5, -23.4, -22, 11.5, 24.5, M["glass"])
        box("bar", x - .6, x + .6, -24, -23, 11.5, 24.5, M["plank"]); box("bar2", x - 6.5, x + 6.5, -24, -23, 17.4, 18.6, M["plank"])
    box("chimney", 18, 28, 6, 18, 40, 68, M["stone"])
    for x, rr in ((-46, 6), (46, 7)): P.bushes(r, x, -20, 3, rr, M)
thing("cabin", 128, 116, cabin, below=30, samples=28)
def campfire(r, M):
    for k in range(9):
        a = k / 9 * 6.283; put(P.blob(r, 3.4, M["stone"], .7, .12), (math.cos(a) * 12, math.sin(a) * 12, 2), (0, 0, a))
    for a in (.3, 1.7, 3.3, 4.9):
        put(tube("w", [V(math.cos(a) * 11, math.sin(a) * 11, 1), V(math.cos(a) * 7, math.sin(a) * 7, 3), V(math.cos(a) * 3, math.sin(a) * 3, 5), V(0, 0, 7)], 2, 1.4, M["bark"], sides=10, seg=8, gnarl=.1))
thing("fire", 40, 34, campfire, below=14)
def sign(r, M):
    box("p", -1.5, 1.5, -1.5, 1.5, 0, 20, M["plank"]); box("b", -11, 11, -3.5, -1.5, 13, 23, M["wood"])
    for z in (16, 20): box("t", -7, 7, -4.2, -3.5, z, z + 1.2, M["bark"])
thing("sign", 34, 36, sign, below=10)

# ---------------- toplanacaklar ve hayvanlar ----------------
thing("cone", 24, 28, P.cone, below=8)
def rabbit(hop):
    def build(r, M):  # sağa bakar
        z = 4 if hop else 0
        put(P.blob(r, 6, M["fur"], .85, .03), (-1, 0, 5.5 + z), (0, -.3 if hop else 0, 0))
        put(P.blob(r, 4.2, M["fur"], .95, .02), (5, -1, 9.5 + z))
        for dy in (-2, 1.5): put(P.blob(r, 1.5, M["fur"], 3.4, 0), (3.5, dy, 16 + z), (0, -.45, 0))
        put(P.blob(r, .8, M["eye"], 1, 0), (8, -3.8, 10.5 + z)); put(P.blob(r, 2.4, M["white"], 1, .05), (-7.5, -1, 6.5 + z))
        for x in (-4, 3.5):
            for dy in (-3, 3): put(P.blob(r, 2.3, M["fur"], .6, 0), (x + (3 if hop and x > 0 else -3 if hop else 0), dy, 1.5 + z * .6))
    return build
thing("rabbit0", 34, 34, rabbit(False), below=10)
thing("rabbit1", 34, 34, rabbit(True), below=10)
def bird(flap):
    def build(r, M):
        P.bird(flap)(r, M)
        put(P.blob(r, 6.5, M["pine2"], .34, .02), (2.5, 7.5, 4.5 if flap else -2), (0, -.75 if flap else .55, 0))
    return build
thing("bird0", 40, 34, bird(False), below=14, shadow=False)
thing("bird1", 40, 34, bird(True), below=14, shadow=False)

# ---------------- karakter: 8 yön × (8 adım, duruş, vuruş) ----------------
def limb(name, a, b, c, r0, r1, m):
    put(tube(name, [a, a.lerp(b, .66), c.lerp(b, .66), c], r0, r1, m, sides=14, seg=12, gnarl=0))
    put(P.blob(random.Random(0), r0, m, 1, 0), tuple(a)); put(P.blob(random.Random(0), r1, m, 1, 0), tuple(c))

def hero(M, phase=None, attack=False):
    """-y yönüne (kameraya) bakan kil karakter, boy ~36."""
    r = random.Random(0); walk = phase is not None
    s = math.sin(phase) if walk else 0; lift = abs(math.cos(phase)) * 1.2 if walk else 0
    for side in (-1, 1):
        sw = s * side; hip = V(side * 2.8, 0, 11 + lift)
        foot = V(side * 2.9, -sw * 6.5, 2 + max(0, (math.cos(phase) * side if walk else 0)) * 3.5)
        knee = hip.lerp(foot, .5) + V(0, -1.6, 0)
        limb("leg", hip, knee, foot, 2.5, 2.0, M["jeans"])
        put(P.blob(r, 2.7, M["shoe"], .75, 0), (foot.x, foot.y - 1.3, foot.z - .4), (0, 0, 0), (1, 1.35, 1))
    put(P.blob(r, 6, M["shirt"], 1.25, .02), (0, 0, 17 + lift), (0, 0, 0), (1.05, .82, 1))
    put(P.blob(r, 3.6, M["jeans"], .8, 0), (0, 0, 11.6 + lift), (0, 0, 0), (1.35, 1.05, 1))
    for side in (-1, 1):
        sh = V(side * 5.6, 0, 20.5 + lift)
        hand = V(side * 8, s * side * 5.5, 12.5 + lift)
        if attack and side == 1: hand = V(3, -12, 19)
        limb("arm", sh, sh.lerp(hand, .5) + V(side * 1.2, 0, 0), hand, 1.9, 1.5, M["shirt"])
        put(P.blob(r, 1.8, M["skin"], 1, 0), tuple(hand))
    if attack:
        put(tube("stick", [V(3, -12, 19), V(1, -15, 22), V(-2, -17.5, 24), V(-6, -19, 25)], 1.1, .9, M["wood"], sides=10, seg=8, gnarl=0))
    put(P.blob(r, 6.6, M["skin"], .98, 0), (0, 0, 29 + lift))
    put(P.blob(r, 6.9, M["hair"], .9, .05), (0, 1.6, 30 + lift))
    put(P.blob(r, 6.9, M["cap"], .62, 0), (0, .4, 33.2 + lift))
    put(P.blob(r, 3.6, M["cap"], .28, 0), (0, -6.4, 32.2 + lift), (0, 0, 0), (1.15, 1, 1))
    for x in (-2.4, 2.4): put(P.blob(r, .95, M["eye"], 1.25, 0), (x, -6.25, 29 + lift))
    put(P.blob(r, 1.1, M["skin"], .9, 0), (0, -6.7, 27.2 + lift))
    put(P.blob(r, 3.9, M["scarf"], .42, .05), (0, -.3, 23 + lift), (0, 0, 0), (1.25, 1.15, 1))
    put(tube("tail", [V(-3, 4, 23 + lift), V(-4, 7, 22 + lift + s), V(-5, 9, 20 + lift), V(-6, 11, 19 + lift - s)], 1.6, .8, M["scarf"], sides=10, seg=10, gnarl=0))
    put(P.blob(r, 4.6, M["pack"], 1.15, .03), (0, 6, 18 + lift), (0, 0, 0), (1.1, .75, 1))

if not ONLY or "hero" in ONLY:
    W = H = 56; below = 12; cell = W * RES
    sheet = Image.new("RGBA", (cell * 10, cell * 8))
    for d in range(8):  # 0: sağ, 2: aşağı (kameraya), 4: sol, 6: yukarı
        for f in range(10):
            P.reset(); J.PERIOD = None; M = mats()
            hero(M, phase=f / 8 * math.tau if f < 8 else None, attack=f == 9)
            a = d * math.pi / 4
            turn = math.atan2(-math.sin(a), math.cos(a)) + math.pi / 2
            root = bpy.data.objects.new("root", None); bpy.context.scene.collection.objects.link(root)
            for o in list(bpy.context.scene.collection.objects):
                if o.type == 'MESH': o.parent = root
            root.rotation_euler = (0, 0, turn)
            sheet.paste(shot(f"h{d}_{f}", W, H, H / 2 - below, samples=16), (f * cell, d * cell))
    keep("hero", sheet, cell / 2, (H - below) * RES)

# ---------------- zemin karoları (dikişsiz, kameraya göre eğik) ----------------
def tile(name, m1, deco):
    """Ekranda 256×256 birim; dünyada y yönünde 256/sin45 birim."""
    P.reset(28); M = mats(); r = random.Random(sum(map(ord, name))); W = 256; D = 256 / SIN
    sc = bpy.context.scene
    base = mesh("g", [V(-W, -D * 1.5, 0), V(W * 2, -D * 1.5, 0), V(W * 2, D, 0), V(-W, D, 0)], [(0, 1, 2, 3)], M[m1])
    sc.collection.objects.link(bpy.data.objects.new("g", base))
    def scatter(me, n, z, lo, hi, sq=None):
        for _ in range(n):
            x, y, s, a = r.uniform(0, W), r.uniform(-D, 0), r.uniform(lo, hi), r.uniform(0, 6.28)
            for ox in (-W, 0, W):
                for oy in (-D, 0, D):
                    if -30 < x + ox < W + 30 and -D - 40 < y + oy < 40:
                        o = bpy.data.objects.new("d", me); sc.collection.objects.link(o)
                        o.location = (x + ox, y + oy, z); o.rotation_euler = (0, 0, a); o.scale = (s, s, s)
    deco(r, M, scatter)
    cam = bpy.data.cameras.new("c"); cam.type = 'ORTHO'; cam.ortho_scale = W; cam.clip_end = 3000
    c = bpy.data.objects.new("c", cam); sc.collection.objects.link(c); sc.camera = c
    c.location = V(W / 2, -D / 2, 0) + BACK * 900; c.rotation_euler = (math.pi / 2 - E, 0, 0)
    sc.render.resolution_x = sc.render.resolution_y = W * RES
    f = os.path.join(J.TMP, name + ".png"); sc.render.filepath = f; bpy.ops.render.render(write_still=True)
    keep(name, seamless(Image.open(f).convert("RGB")), 0, 0)

def grass_deco(r, M, scatter):
    scatter(P.blob(r, 14, M["moss2"], .07, .35, 2), 26, 0, .6, 1.5)
    scatter(P.blob(r, 1, M["moss"], 1.8, .3, 3), 1500, .6, .5, 1.3)
    scatter(P.blob(r, 1, M["moss2"], 2.2, .3, 3), 500, .8, .5, 1.2)
    scatter(P.blob(r, 1.1, M["stone"], .6, .1), 45, .3, .5, 1.3)
def dirt_deco(r, M, scatter):
    scatter(P.blob(r, 2, M["soil"], .5, .2), 500, 0, .4, 1.5)
    scatter(P.blob(r, 2.2, M["stone"], .45, .15), 220, .2, .4, 1.4)
if not ONLY or "ground" in ONLY:
    tile("grass", "moss", grass_deco)
    tile("dirt", "wood", dirt_deco)

meta = os.path.join(OUT, "meta.json")
old = json.load(open(meta)) if os.path.exists(meta) else {}
old.update(META); json.dump(old, open(meta, "w"))
