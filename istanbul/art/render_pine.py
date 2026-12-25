"""Çam Ormanı atmosferi: yumuşak kil dokulu 3B üslup (dalgalı kademeli çamlar, yosun, yuvarlak taşlar).
Kullanım: python3.11 render_pine.py <çıktı_klasörü>   (pip: bpy==5.0.1 pillow)
Birim: 1 Blender birimi = oyunda 1 birim. x sağa, z yukarı = 216 - ekran y."""
import bpy, math, random, sys, os
from mathutils import Vector, noise
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render_jungle as J  # ortak yardımcılar: malzeme, tüp, döşenebilir yerleştirme, render

MAIN = __name__ == "__main__"  # başka betik yalnızca yardımcıları alabilsin
J.OUT = OUT = sys.argv[-1]; J.TMP = os.path.join(OUT, "_tmp")
if MAIN: os.makedirs(J.TMP, exist_ok=True)
ONLY = os.environ.get("ONLY")
V = J.V; put = J.put; mesh = J.mesh; tube = J.tube; render = J.render; save = J.save
HAZE = (168, 190, 108)  # oyundaki fon gradyanının ufuk rengi

def reset(samples=24):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 4; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = (.55, .65, .35, 1); bg.inputs["Strength"].default_value = .55
    for d, col, e, a in [((-.6, -.55, .65), (1, .92, .7), 3.6, .9), ((.85, .2, .3), (.75, .9, .6), 1.2, .6)]:
        l = bpy.data.lights.new("s", 'SUN'); l.color = col; l.energy = e; l.angle = a
        o = bpy.data.objects.new("s", l); sc.collection.objects.link(o); o.rotation_euler = V(*d).normalized().to_track_quat('Z', 'Y').to_euler()

def mats():
    m = lambda n, a, b, s=.12, bump=.45, bs=1.6: J.mat(n, a, b, s, .92, bump, bs)
    return dict(
        pine=m("pine", "2f5418", "4a7422"), pine2=m("pine2", "3d6320", "62892c"), pine3=m("pine3", "274a18", "3c641e"),
        bark=J.mat("bark", "5a2e18", "8a4e28", .12, .9, .9, .5, stretch=(2.5, 2.5, .45)),
        moss=m("moss", "4f7212", "84a520", .08, .9, 1.3), moss2=m("moss2", "3f5e12", "6a8c1c", .1, .8, 1.2),
        soil=m("soil", "33200f", "55351a", .09, 1.4, .6), stone=m("stone", "7d7a6a", "a7a28d", .06, .5, .9),
        leaf=m("leaf", "4b7a14", "7ea82a", .15, .25), gold=m("gold", "8a4a10", "d39a2c", .2, .35),
        bird=m("bird", "2f7f8c", "4aa6ac", .15, .3), belly=m("belly", "d9cfa8", "f0e8c8", .2, .25),
        beak=m("beak", "d9861c", "f2ab30", .3, .2), eye=J.mat("eye", "0c0c10", "1a1a20", .3, .2),
        wood=J.mat("wood", "a9743a", "c99a58", .35, .8, .3, 1.5))

def grid(name, rows, m, close=True):
    """rows: aynı uzunlukta nokta halkaları; art arda halkalar yüzeyle bağlanır."""
    n = len(rows[0]); verts = [v for r in rows for v in r]; faces = []
    for i in range(len(rows) - 1):
        for k in range(n if close else n - 1):
            a, b = i * n + k, i * n + (k + 1) % n
            faces.append((a, a + n, b + n, b))
    return mesh(name, verts, faces, m)

def tier(rnd, R, h, m, lobes=11):
    """Çamın bir katı: tepeden etek ucuna inen, kenarı yuvarlak dişli koni."""
    N = 96; phase = rnd.random() * 6
    #        yarıçap, yükseklik (1 = tepe), dişlenme ağırlığı
    prof = [(.02, 1.0, 0), (.14, .86, 0), (.3, .66, 0), (.48, .46, .1), (.66, .28, .35), (.84, .13, .7),
            (.96, .03, 1), (1.0, -.055, 1), (.95, -.12, 1), (.84, -.11, .9), (.6, .0, .4), (.3, .12, 0), (.05, .2, 0)]
    rows = []
    for r, z, w in prof:
        row = []
        for k in range(N):
            a = k / N * math.tau
            lobe = abs(math.sin((a * lobes + phase) / 2)) ** .55  # yuvarlak dil, aralarda keskin çentik
            rr = R * r * (1 - w * .2 * (1 - lobe))
            zz = h * z - w * h * .17 * lobe + noise.noise(V(math.cos(a) * 3, math.sin(a) * 3, z * 4 + phase)) * h * .04
            row.append(V(rr * math.cos(a), rr * math.sin(a), zz))
        rows.append(row)
    return grid("tier", rows, m)

def pine(rnd, x, y, base, height, M, tiers=6):
    trunk_h = height * .3; R = height * .31; r = height * .045
    put(tube("trunk", [V(x, y, base - 2), V(x, y, base + trunk_h * .4), V(x, y, base + trunk_h * .7), V(x, y, base + trunk_h * 1.4)],
             r * 1.25, r * .9, M["bark"], sides=24, seg=20, gnarl=.22, seed=rnd.random() * 9), reach=90)
    for dx, dy in ((-1, -.5), (1, -.4), (.15, -1), (-.6, .4)):  # yayılan kökler
        put(tube("root", [V(x, y, base + r * 2.4), V(x + dx * r * .8, y + dy * r * .8, base + r * .6), V(x + dx * r * 1.7, y + dy * r * 1.7, base + r * .2), V(x + dx * r * 2.8, y + dy * r * 2.6, base - 1)],
                 r * .75, r * .18, M["bark"], sides=10, seg=18, gnarl=.15), reach=90)
    z = base + trunk_h; span = height - trunk_h
    for i in range(tiers):
        t = i / (tiers - 1)
        rad = R * (1 - .72 * t); th = span * (.3 - .07 * t)
        if i == tiers - 1: th = span * .28
        zz = z + (span - th) * (t ** .95)
        put(tier(rnd, rad, th, M[("pine", "pine")[i % 2] if i < tiers - 2 else "pine2"]), (x, y, zz), (0, 0, rnd.random() * 6), reach=R + 20)

def blob(rnd, r, m, squash=.75, rough=.14, freq=1.3):
    """Yuvarlak, yumuşak yamuk küre: taş, çalı, yosun tümseği."""
    N, K = 40, 24; seed = rnd.random() * 20; rows = []
    for j in range(K + 1):
        p = -math.pi / 2 + math.pi * j / K
        row = []
        for k in range(N):
            a = k / N * math.tau
            d = V(math.cos(p) * math.cos(a), math.cos(p) * math.sin(a), math.sin(p))
            s = r * (1 + rough * noise.noise(d * freq + V(seed, 0, 0)))
            row.append(V(d.x * s, d.y * s, d.z * s * squash))
        rows.append(row)
    return grid("blob", rows, m)

def pebble_leaf(M, L=9, W=3.6):
    rows = []
    for j in range(13):
        t = j / 12; w = W * math.sin(math.pi * min(.999, max(.001, t))) ** .7
        rows.append([V(t * L, math.cos(a) * w * .28, math.sin(a) * w) for a in (k / 12 * math.tau for k in range(12))])
    return grid("leaf", rows, M["leaf"])

def sprig(rnd, x, y, z, h, M, leaf):
    """Karşılıklı yuvarlak yapraklı fidan."""
    bend = rnd.uniform(-h * .25, h * .25)
    pts = [V(x, y, z), V(x + bend * .2, y, z + h * .4), V(x + bend * .7, y, z + h * .75), V(x + bend, y, z + h)]
    put(tube("stem", pts, h * .022, h * .01, M["moss2"], sides=8, seg=20, gnarl=0), reach=60)
    for i in range(1, 6):
        c = J.bez(pts, i / 6)
        for s in (-1, 1):
            put(leaf, (c.x, y - .5, c.z), (rnd.uniform(-.3, .3), -(math.pi / 2 - s * .95), 0), h / 36 * (1.15 - i * .07), reach=60)
    put(leaf, (pts[3].x, y - .5, pts[3].z - 1), (0, -math.pi / 2, 0), h / 42, reach=60)

def rocks(rnd, x, y, z, r, M):
    put(blob(rnd, r, M["stone"], .68), (x, y, z + r * .45), (0, rnd.uniform(-.2, .2), rnd.random() * 6), reach=60)
    for dx, k in ((-1.25, .42), (1.2, .3)):
        put(blob(rnd, r * k, M["stone"], .7), (x + dx * r, y - r * .5, z + r * k * .4), reach=60)

def bushes(rnd, x, y, z, r, M):
    for dx, dz, k in ((-.9, 0, .7), (0, .25, 1), (.95, -.05, .65), (.45, .05, .55)):
        put(blob(rnd, r * k, M["moss2" if k < 1 else "moss"], .8, .2, 2.4), (x + dx * r, y + rnd.uniform(-4, 4), z + dz * r), reach=80)

def layer(name, P, res, build, **kw):
    if not MAIN or (ONLY and name not in ONLY): return
    reset(); J.PERIOD = P; rnd = random.Random(sum(map(ord, name))); M = mats()
    build(rnd, M)
    save(render(name, P, 216, res, hazecol=HAZE, **kw), "p_" + name)

def far(rnd, M):
    x = 20
    while x < 640:
        pine(rnd, x, rnd.uniform(0, 30), 40, rnd.uniform(75, 140), M); x += rnd.uniform(48, 90)
    for i in range(16): bushes(rnd, i * 40 + rnd.uniform(-10, 10), -30, 40, rnd.uniform(14, 24), M)

def mid(rnd, M):
    for x, h in ((70, 165), (330, 138), (590, 175)):
        pine(rnd, x + rnd.uniform(-10, 10), 20, 46, h, M, tiers=6)
    for i in range(12): bushes(rnd, i * 64 + rnd.uniform(-15, 15), -20, rnd.uniform(46, 54), rnd.uniform(10, 18), M)

def near(rnd, M):
    pine(rnd, 190, 0, 45, 178, M, tiers=7)
    pine(rnd, 640, 10, 45, 150, M)
    leaf = pebble_leaf(M)
    for x in (270, 520, 820):
        sprig(rnd, x, -40, 45, rnd.uniform(36, 48), M, leaf); sprig(rnd, x + 12, -42, 45, rnd.uniform(22, 30), M, leaf)
    for x in (60, 420, 735): rocks(rnd, x, -35, 46, rnd.uniform(9, 13), M)
    for x in (130, 350, 690, 880): bushes(rnd, x, -10, 46, rnd.uniform(9, 14), M)

layer("far", 640, 3.5, far, haze=.62, blur=3.2)
layer("mid", 760, 4, mid, haze=.3, blur=1.3)
layer("near", 900, 4, near, haze=.05)

# ---------------- zemin: yosunlu üst yüzey, sarkan yosun dudağı, toprak kesiti ----------------
if MAIN and (not ONLY or "ground" in ONLY):
    reset(28); J.PERIOD = P = 384; rnd = random.Random(31); M = mats()
    wave = lambda x, a, b, c: a * math.sin(x / P * math.tau * 3 + c) + b * math.sin(x / P * math.tau * 8 + c * 2)
    def band(name, top, bot, y, m, bulge):
        xs = [i * 1.5 for i in range(-20, int(P / 1.5) + 21)]; rows = []
        for t in range(15):
            u = t / 14
            rows.append([V(x, y - bulge * math.sin(math.pi * u) ** .6, top(x) + (bot(x) - top(x)) * u) for x in xs])
        o = bpy.data.objects.new(name, grid(name, rows, m, close=False)); bpy.context.scene.collection.objects.link(o)
    lip = lambda x: 7.5 + wave(x, 1.6, .8, 1) - 4.5 * abs(math.sin(x / P * math.tau * 9 + .7)) ** 6
    band("soil", lambda x: 16, lambda x: -8, 0, M["soil"], 2)
    band("grass", lambda x: 49 + wave(x, 2, 1.2, 2), lip, -6, M["moss"], 7)
    for _ in range(46):  # toprağa gömülü taşlar
        r = rnd.uniform(1.6, 4.2); put(blob(rnd, r, M["soil" if rnd.random() < .6 else "stone"], .75), (rnd.uniform(0, P), -3, rnd.uniform(-2, 5)), reach=20)
    for _ in range(40):  # yumuşak yosun tümsekleri
        r = rnd.uniform(4, 11); put(blob(rnd, r, M["moss" if rnd.random() < .7 else "moss2"], .45, .18, 2), (rnd.uniform(0, P), -10, rnd.uniform(16, 46)), reach=30)
    tuft = blob(rnd, 1.1, M["moss2"], 1.7, .3, 3)
    for _ in range(650):
        put(tuft, (rnd.uniform(0, P), -14, rnd.uniform(11, 50)), (0, rnd.uniform(-.6, .6), 0), rnd.uniform(.4, 1.1), reach=8)
    for _ in range(9):
        r = rnd.uniform(1.8, 3.4); put(blob(rnd, r, M["stone"], .65), (rnd.uniform(0, P), -20, rnd.uniform(14, 44)), reach=15)
    save(render("ground", P, 56, 5, center=(P / 2, 26), scale=P), "p_ground")

# ---------------- ön plan: köşelerde bulanık fidan ve taşlar ----------------
def front(rnd, M):
    leaf = pebble_leaf(M)
    for x in (40, 470):
        for dx, h in ((-14, 44), (6, 62), (24, 36)): sprig(rnd, x + dx, -60, -8, h, M, leaf)
    for x in (130, 700): rocks(rnd, x, -60, -8, 15, M)
layer("front", 900, 3, front, blur=2.4)

# ---------------- nesneler ----------------
def sprite(name, w, h, res, build, center, samples=40):
    reset(samples); J.PERIOD = None; M = mats(); build(random.Random(5), M)
    return render(name, w, h, res, center=center, scale=max(w, h))

def stump(rnd, M):  # kesilecek / üstünden atlanacak kütük (boy ~24)
    put(tube("t", [V(0, 0, 0), V(0, 0, 7), V(0, 0, 14), V(0, 0, 20)], 13, 11.5, M["bark"], sides=40, seg=16, gnarl=.14))
    for a in (-2.7, -1.9, -.5, .35):
        d = V(math.cos(a), math.sin(a) * .8, 0)
        put(tube("r", [V(0, 0, 8), d * 11 + V(0, 0, 3), d * 15 + V(0, 0, 1.5), d * 21 + V(0, 0, 0)], 4.5, 1.2, M["bark"], sides=10, seg=14, gnarl=.1))
    tilt = (.28, 0, 0)  # kesik yüzey kameraya doğru eğik: halkalar görünsün
    for i, (r, m) in enumerate(((11.6, "bark"), (10, "wood"), (6.6, "bark"), (5.8, "wood"), (2.4, "bark"), (1.7, "wood"))):
        ring = [[V(math.cos(a) * rr, math.sin(a) * rr, z) for a in (k / 48 * math.tau for k in range(48))] for rr, z in ((r, 0), (r, 1), (.02, 1.05))]
        put(grid("ring", ring, M[m]), (0, 0, 19.2 + i * .12), tilt)
    put(blob(rnd, 4.5, M["moss"], .5, .2, 2), (-9, -9, 3))

def cone(rnd, M):  # toplanan altın kozalak (boy ~18)
    put(blob(rnd, 5, M["gold"], 1.5, .02), (0, 0, 8))
    scale_me = blob(rnd, 2.2, M["gold"], .55, .05)
    for i in range(46):
        t = i / 46; z = 1.5 + 13 * t; r = 6.2 * math.sin(math.pi * (.18 + .78 * t)) ** .8; a = i * 2.39996
        put(scale_me, (math.cos(a) * r, math.sin(a) * r, z), (0, .5, a), 1.15 - .45 * t)
    put(tube("s", [V(0, 0, 14), V(0, 0, 16), V(1, 0, 17), V(2, 0, 18)], .7, .5, M["bark"], sides=8, seg=8, gnarl=0))

def bird(flap):
    def build(rnd, M):  # sola uçan tombul kuş
        put(blob(rnd, 8, M["bird"], .85, .02), (0, 0, 0))
        put(blob(rnd, 5.8, M["belly"], .8, .02), (-1.6, -4, -2))
        put(blob(rnd, 5.6, M["bird"], .95, .02), (-6.5, -1, 4))
        put(blob(rnd, 1.25, M["eye"], 1, 0), (-8.4, -6, 5.4))
        put(tube("b", [V(-11, -2, 4), V(-12.5, -2, 3.7), V(-14, -2, 3.2), V(-15.5, -2, 2.6)], 2, .15, M["beak"], sides=10, seg=8, gnarl=0))
        for k in (-.35, 0, .35):
            put(tube("tail", [V(6, 0, 0), V(9, 0, k * 4), V(12, 0, k * 8), V(15, 0, 1 + k * 11)], 2.2, .5, M["bird"], sides=10, seg=10, gnarl=0))
        put(blob(rnd, 6.5, M["pine2"], .34, .02), (2.5, -7.5, 4.5 if flap else -2), (0, -.75 if flap else .55, 0))
    return build

if MAIN and (not ONLY or "sprites" in ONLY):
    save(sprite("stump", 48, 36, 7, stump, (0, 14)), "p_stump")
    save(sprite("cone", 24, 24, 9, cone, (0, 9)), "p_cone")
    sheet = Image.new("RGBA", (2 * 280, 224))
    for k in range(2): sheet.paste(sprite(f"bird{k}", 40, 32, 7, bird(k), (0, 1)), (k * 280, 0))
    save(sheet, "p_bird")
