"""Orman atmosferi: dikişsiz paralaks katmanları, sarmaşık ve et yiyen çiçek kareleri.
Kullanım: python3.11 render_jungle.py <çıktı_klasörü>   (pip: bpy==5.0.1 pillow)
Birim: 1 Blender birimi = oyunda 1 birim (ekran 216 birim yüksek). x sağa, z yukarı."""
import bpy, bmesh, math, random, sys, os
from mathutils import Vector, Matrix, noise
from PIL import Image, ImageChops, ImageFilter

OUT = sys.argv[-1]; TMP = os.path.join(OUT, "_tmp")
ONLY = os.environ.get("ONLY")
V = lambda x, y, z: Vector((x, y, z))

def rgb(h): return tuple(((c / 255 + .055) / 1.055) ** 2.4 for c in bytes.fromhex(h)) + (1,)

def mat(name, c1, c2, scale=.2, rough=.75, bump=0, bscale=1.0, emit=0, stretch=(1, 1, 1)):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = rough
    tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = stretch
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    def tex(s):
        n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = s; n.inputs["Detail"].default_value = 6
        nt.links.new(mp.outputs["Vector"], n.inputs["Vector"]); return n.outputs["Fac"]
    r = nt.nodes.new("ShaderNodeValToRGB"); e = r.color_ramp.elements; e[0].position, e[1].position = .4, .62
    e[0].color, e[1].color = rgb(c1), rgb(c2)
    nt.links.new(tex(scale), r.inputs["Fac"]); nt.links.new(r.outputs["Color"], b.inputs["Base Color"])
    if bump:
        bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 1; bp.inputs["Distance"].default_value = bump
        nt.links.new(tex(bscale), bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    if emit:
        b.inputs["Emission Color"].default_value = rgb(c2); b.inputs["Emission Strength"].default_value = emit
    return m

def reset(samples=20):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 4; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = (.25, .55, .5, 1); bg.inputs["Strength"].default_value = .7
    for d, col, e, a in [((.55, -.6, .7), (1, .9, .65), 4.2, .1), ((-.8, .35, .4), (.45, .85, 1), 3.0, .1), ((-.2, -1, .15), (.7, .9, .85), .7, .5)]:
        l = bpy.data.lights.new("s", 'SUN'); l.color = col; l.energy = e; l.angle = a
        o = bpy.data.objects.new("s", l); sc.collection.objects.link(o); o.rotation_euler = V(*d).normalized().to_track_quat('Z', 'Y').to_euler()

def mesh(name, verts, faces, m, smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.materials.append(m)
    for p in me.polygons: p.use_smooth = smooth
    me.update(); return me

PERIOD = None
TOP = 440      # dik ekran: uzak, orta ve ön katmanlar bu yüksekliğe kadar uzanır
E = TOP - 216
def put(me, loc=(0, 0, 0), rot=(0, 0, 0), sc=1, reach=80):
    """Nesneyi yerleştirir; karo kenarına yakınsa bir periyot ötede kopyasını koyar (dikişsiz tekrar)."""
    s = (sc, sc, sc) if not isinstance(sc, tuple) else sc
    for off in ((-PERIOD, 0, PERIOD) if PERIOD else (0,)):
        x = loc[0] + off
        if PERIOD and not (-reach < x < PERIOD + reach): continue
        o = bpy.data.objects.new(me.name, me); bpy.context.scene.collection.objects.link(o)
        o.location = (x, loc[1], loc[2]); o.rotation_euler = rot; o.scale = s

def bez(p, t):
    a, b, c, d = p; u = 1 - t
    return a * u**3 + b * 3 * u * u * t + c * 3 * u * t * t + d * t**3

def tube(name, pts, r0, r1, m, sides=14, seg=44, gnarl=.25, twist=0, seed=0):
    """Bezier boyunca incelen, boğumlu gövde/kök/sap."""
    verts, faces = [], []; a = None
    for i in range(seg + 1):
        t = i / seg; c = bez(pts, t); tan = (bez(pts, min(1, t + .01)) - bez(pts, max(0, t - .01))).normalized()
        a = tan.orthogonal() if a is None else a - tan * a.dot(tan)  # çerçeveyi taşı: halkalar dönüp kırılmasın
        a.normalize(); b = tan.cross(a)
        rad = r0 + (r1 - r0) * t
        for k in range(sides):
            ang = k / sides * math.tau + twist * t
            n = noise.noise(V(math.cos(ang) * 1.7 + seed, math.sin(ang) * 1.7, t * 6))
            ridge = 1 + gnarl * n + gnarl * .5 * math.sin(k / sides * math.tau * 5 + t * twist * 2)
            verts.append(c + (a * math.cos(ang) + b * math.sin(ang)) * rad * ridge)
    for i in range(seg):
        for k in range(sides):
            p, q = i * sides + k, i * sides + (k + 1) % sides
            faces.append((p, q, q + sides, p + sides))
    faces.append(tuple(range(seg * sides, (seg + 1) * sides)))
    return mesh(name, verts, faces, m)

def leaf_mesh(m, L=10, W=4, curl=.25, holes=False):
    """Sapı orijinde, +x yönünde uzanan, ortadan katlı yaprak."""
    N = 12; verts, faces = [], []
    for i in range(N + 1):
        t = i / N; w = W * math.sin(math.pi * min(1, t * .92 + .04)) ** .8 * (1 - t ** 3 * .6)
        if holes and i % 3 == 2: w *= .55
        z = -curl * L * t * t
        verts += [V(t * L, -w * .12, z + w * .5), V(t * L, w * .12, z), V(t * L, -w * .12, z - w * .5)]
    for i in range(N):
        a = i * 3
        faces += [(a, a + 3, a + 4, a + 1), (a + 1, a + 4, a + 5, a + 2)]
    return mesh("leaf", verts, faces, m, smooth=False)

def vine(rnd, x, y, top, length, m, leaves, r=.9, lsc=1.0):
    pts = [V(x, y, top), V(x + rnd.uniform(-12, 12), y, top - length * .35), V(x + rnd.uniform(-12, 12), y, top - length * .7), V(x + rnd.uniform(-8, 8), y, top - length)]
    put(tube("vine", pts, r, r * .35, m, sides=7, seg=30, gnarl=.15, seed=rnd.random() * 9), reach=60)
    for i in range(int(length / 5)):
        c = bez(pts, (i + rnd.random()) / (length / 5))
        side = 1 if i % 2 else -1
        put(rnd.choice(leaves), (c.x, y - 1, c.z), (rnd.uniform(-.5, .5), math.pi / 2 - side * rnd.uniform(.5, 1.2), 0), lsc * rnd.uniform(.5, 1.0), reach=60)

def mats():
    return dict(
        bark=mat("bark", "2c2018", "6a4a2c", .09, .9, 1.6, .5, stretch=(2.2, 2.2, .5)),
        bark2=mat("bark2", "33281e", "5d5530", .06, .9, 1.4, .4, stretch=(2, 2, .6)),
        vine=mat("vine", "1f3d17", "55702a", .12, .8, .5, 1.2),
        leafA=mat("leafA", "14582a", "4f9a2c", .09, .45, .35, .9), leafB=mat("leafB", "0c3f33", "1f7a54", .08, .5, .35, .9),
        leafC=mat("leafC", "46791c", "a9b833", .12, .5, .3, 1),
        moss=mat("moss", "1d3a14", "5d7d22", .1, .95, 1.2, 1.3), soil=mat("soil", "251a12", "4a3320", .09, .95, 1.5, .5),
        stone=mat("stone", "46463c", "77735c", .07, .85, 1.2, .5),
        cap=mat("cap", "7a1f6b", "e0559a", .15, .35, emit=.5), stem=mat("stem", "b7a988", "e8dcbc", .2, .6),
        glow=mat("glow", "1b8f86", "6ff7d8", .25, .4, emit=2.2))

def render(name, w, h, res, center=None, scale=None, haze=0, hazecol=(96, 168, 156), blur=0):
    sc = bpy.context.scene; cam = bpy.data.cameras.new("c"); cam.type = 'ORTHO'; cam.ortho_scale = scale or max(w, h)
    cam.clip_end = 2000; c = bpy.data.objects.new("c", cam); sc.collection.objects.link(c); sc.camera = c
    cx, cz = center or (w / 2, h / 2); c.location = (cx, -800, cz); c.rotation_euler = (math.pi / 2, 0, 0)
    sc.render.resolution_x, sc.render.resolution_y = int(w * res), int(h * res)
    f = os.path.join(TMP, name + ".png"); sc.render.filepath = f; bpy.ops.render.render(write_still=True)
    im = Image.open(f).convert("RGBA")
    if haze:
        a = im.getchannel("A"); im = Image.blend(im.convert("RGB"), Image.new("RGB", im.size, hazecol), haze).convert("RGBA"); im.putalpha(a)
    if blur: im = im.filter(ImageFilter.GaussianBlur(blur))
    return im

def save(im, name): im.save(os.path.join(OUT, name + ".webp"), quality=90, method=6); print("saved", name, im.size)

if __name__ == "__main__":
    os.makedirs(TMP, exist_ok=True)
    # ---------------- katmanlar (z = 216 - ekran y) ----------------
    def leaves_for(M): return [leaf_mesh(M[k], 10, 3.6) for k in ("leafA", "leafB", "leafC")] + [leaf_mesh(M["leafA"], 9, 4.5, holes=True)]

    def scatter_canopy(rnd, leaves, P, z0, z1, n, y, sc):
        for _ in range(n):
            x = rnd.uniform(0, P); z = rnd.uniform(z0, z1)
            put(rnd.choice(leaves), (x, y + rnd.uniform(-10, 10), z), (rnd.uniform(-1, 1), rnd.uniform(-math.pi, math.pi), rnd.uniform(-.6, .6)), sc * rnd.uniform(.6, 1.4), reach=50)

    def far_layer():
        global PERIOD
        reset(12); PERIOD = 640; rnd = random.Random(2); M = mats(); L = leaves_for(M)
        for i in range(16):
            x = i * 40 + rnd.uniform(-12, 12); r = rnd.uniform(3, 9)
            put(tube("t", [V(x, 0, 30), V(x + rnd.uniform(-20, 20), 0, 90 + E * .33), V(x + rnd.uniform(-20, 20), 0, 160 + E * .66), V(x + rnd.uniform(-10, 10), 0, 240 + E)], r * 1.5, r * .7, M["bark2"], seed=i), (0, rnd.uniform(0, 60), 0))
        scatter_canopy(rnd, L, PERIOD, TOP - 75, TOP + 5, 1100, -10, 1.8); scatter_canopy(rnd, L, PERIOD, 190, TOP - 90, 350, -5, 1.2); scatter_canopy(rnd, L, PERIOD, 30, 80, 800, -20, 1.7)
        for _ in range(14): vine(rnd, rnd.uniform(0, 640), -15, TOP + 5, rnd.uniform(60, 250), M["vine"], L, .7)
        save(render("far", 640, TOP, 3, haze=.66, blur=1.6), "j_far")

    def mid_layer():
        global PERIOD
        reset(); PERIOD = 760; rnd = random.Random(7); M = mats(); L = leaves_for(M)
        for i, x in enumerate((90, 330, 560)):  # dev gövdeler ve kemerli kökler
            r = rnd.uniform(17, 26)
            put(tube("trunk", [V(x, 0, 25), V(x + 26, 0, 90 + E * .33), V(x - 30, 0, 160 + E * .66), V(x + 8, 0, 250 + E)], r, r * .6, M["bark"], sides=28, seg=60, gnarl=.3, twist=2.4, seed=i), reach=140)
            for d, span, hgt in ((-1, 95, 92), (1, 110, 70), (-1, 55, 45), (1, 60, 115)):
                put(tube("root", [V(x, 0, hgt), V(x + d * span * .5, -18, hgt + rnd.uniform(-5, 30)), V(x + d * span, -22, hgt * .8), V(x + d * span * 1.15, -10, 25)],
                         r * .5, r * .16, M["bark"], sides=14, seg=50, gnarl=.35, twist=5, seed=i * 3 + d), reach=200)
        for i in range(5):  # gövdelere dolanan dev sarmaşıklar
            x = rnd.uniform(0, 760)
            put(tube("liana", [V(x, -30, TOP + 20), V(x + 60, -45, 60), V(x + 130, -30, 90), V(x + 190, -20, TOP + 25)], 4.5, 3, M["vine"], sides=10, seg=60, gnarl=.2, twist=9, seed=i), reach=220)
        scatter_canopy(rnd, L, PERIOD, TOP - 55, TOP + 5, 800, -45, 1.7); scatter_canopy(rnd, L, PERIOD, 34, 62, 500, -40, 1.5)
        for _ in range(16): vine(rnd, rnd.uniform(0, 760), -48, TOP, rnd.uniform(50, 220), M["vine"], L, 1.0)
        save(render("mid", 760, TOP, 3, haze=.3), "j_mid")

    def mushroom(M, x, y, z, s, rnd):
        put(tube("ms", [V(0, 0, 0), V(.6, 0, 3), V(.2, 0, 6), V(0, 0, 9)], 1.4, 1, M["stem"], sides=10, seg=10, gnarl=.05), (x, y, z), sc=s)
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=3, radius=5)
        for v in bm.verts: v.co.z = max(v.co.z, -.4) * .7
        me = bpy.data.meshes.new("mc"); bm.to_mesh(me); bm.free(); me.materials.append(M[rnd.choice(("cap", "cap", "glow"))])
        for p in me.polygons: p.use_smooth = True
        put(me, (x, y, z + 9 * s), (0, rnd.uniform(-.25, .25), 0), s)

    def near_layer():
        global PERIOD
        reset(); PERIOD = 720; rnd = random.Random(11); M = mats(); L = leaves_for(M)
        big = [leaf_mesh(M[k], 30, 9, .45) for k in ("leafA", "leafB", "leafC")] + [leaf_mesh(M["leafB"], 34, 15, .35, holes=True)]
        for i in range(9):  # eğrelti ve dev yaprak kümeleri
            x = i * 80 + rnd.uniform(-18, 18)
            for k in range(11):
                a = rnd.uniform(.25, 2.9)
                put(rnd.choice(big), (x, rnd.uniform(-8, 8), 48), (rnd.uniform(-.4, .4), -a, rnd.uniform(-.3, .3)), rnd.uniform(.55, 1.15))
        for i, x in enumerate((180, 520)):
            put(tube("root", [V(x - 110, 0, 36), V(x - 50, -16, 118), V(x + 20, -18, 100), V(x + 75, 0, 34)], 9, 5, M["bark"], sides=16, seg=55, gnarl=.4, twist=7, seed=i + 20), reach=200)
        for _ in range(34):
            mushroom(M, rnd.uniform(0, 720), -20, rnd.uniform(44, 52), rnd.uniform(.5, 1.25), rnd)
        save(render("near", 720, 216, 4, haze=.07), "j_near")

    def ground_layer():
        global PERIOD
        reset(); PERIOD = 384; rnd = random.Random(4); M = mats()
        moss = leaf_mesh(M["moss"], 3.2, 1.2, .2); dead = leaf_mesh(mat("dead", "5b3b14", "a5721f", .3), 6, 2.4, .1)
        put(mesh("face", [V(0, 6, -4), V(384, 6, -4), V(384, 6, 52), V(0, 6, 52)], [(0, 1, 2, 3)], M["soil"]), reach=400)
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1)
        for v in bm.verts: v.co *= 1 + .25 * noise.noise(v.co * 2)
        pebble = bpy.data.meshes.new("p"); bm.to_mesh(pebble); bm.free(); pebble.materials.append(M["stone"])
        z = 46.0
        for row in range(5):  # öne doğru büyüyen yosunlu taşlar
            w = 8 + row * 4; x = rnd.uniform(0, w)
            while x < 384:
                put(pebble, (x, rnd.uniform(-1, 2), z - w * .16), (0, rnd.uniform(-.2, .2), 0), (w * .48, 4, w * .26), reach=20)
                x += w * rnd.uniform(.95, 1.15)
            z -= w * .46
        for _ in range(1500):
            put(moss, (rnd.uniform(0, 384), rnd.uniform(-9, -4), 49 - abs(rnd.gauss(0, 6))), (rnd.random(), rnd.uniform(-math.pi, math.pi), 0), rnd.uniform(.5, 1.5), reach=8)
        for _ in range(90):
            put(dead, (rnd.uniform(0, 384), rnd.uniform(-10, -7), rnd.uniform(3, 44)), (1.2, rnd.uniform(-math.pi, math.pi), 0), rnd.uniform(.5, 1.1), reach=12)
        for i in range(7):  # zeminde kıvrılan kökler
            x = i * 55 + rnd.uniform(-14, 14); z = rnd.uniform(12, 40); d = rnd.choice((-1, 1)); n = rnd.uniform(34, 62)
            put(tube("r", [V(x, -8, z + rnd.uniform(4, 14)), V(x + d * n * .35, -13, z - 8), V(x + d * n * .65, -13, z + 7), V(x + d * n, -5, z - rnd.uniform(6, 14))],
                     rnd.uniform(1.6, 2.8), .4, M["bark"], sides=10, seg=34, gnarl=.4, twist=6, seed=i), reach=100)
        for _ in range(150):  # kenardan taşan çim ve yosun
            x = rnd.uniform(0, 384)
            for k in range(3):
                put(moss, (x + k, -6, 49), (0, -rnd.uniform(.7, 2.4), 0), rnd.uniform(.9, 2.0), reach=10)
        save(render("ground", 384, 56, 5, center=(192, 26), scale=384), "j_ground")

    def front_layer():
        global PERIOD
        reset(14); PERIOD = 900; rnd = random.Random(23); M = mats()
        big = [leaf_mesh(M[k], 46, 15, .4) for k in ("leafB", "leafA")] + [leaf_mesh(M["leafB"], 52, 24, .3, holes=True)]
        for x in (40, 370, 650):
            for k in range(9):
                put(rnd.choice(big), (x + rnd.uniform(-20, 20), rnd.uniform(-9, 9), -6), (rnd.uniform(-.4, .4), -rnd.uniform(.35, 2.8), 0), rnd.uniform(.6, 1.0))
        for i, x in enumerate((230, 760)):  # ekranı kesen dev kök
            put(tube("froot", [V(x, 0, -20), V(x - 30, 0, 70 + E * .33), V(x + 36, 0, 140 + E * .66), V(x - 6, 0, 250 + E)], 13, 8, M["bark"], sides=22, seg=60, gnarl=.4, twist=6, seed=i + 40))
        scatter_canopy(rnd, big, PERIOD, TOP - 12, TOP + 8, 90, -20, .65)
        im = render("front", 900, TOP, 3, haze=.34, hazecol=(3, 22, 20), blur=2.2)
        W, H = im.size; fade = Image.new("L", (W, H), 255)  # alt kenar yumuşasın: dik ekranda yolun altı görünür
        for k in range(60): fade.paste(int(255 * k / 60), (0, H - 1 - k, W, H - k))
        im.putalpha(ImageChops.multiply(im.getchannel("A"), fade))
        save(im, "j_front")

    # ---------------- sarmaşık (oyunda dalgalanır) ----------------
    def vine_sprite():
        global PERIOD
        reset(24); PERIOD = None; rnd = random.Random(9); M = mats(); L = leaves_for(M)
        for k, mname in ((0, "vine"), (1, "bark2")):
            pts = [V(0, 0, 162), V(9 - 18 * k, 0, 110), V(-9 + 18 * k, 0, 55), V(0, 0, 2)]
            put(tube("v", pts, 2.6 - k, .8, M[mname], sides=9, seg=70, gnarl=.2, twist=8, seed=k))
        for i in range(46):
            z = 158 - i * 3.3; side = 1 if i % 2 else -1
            put(rnd.choice(L), (rnd.uniform(-3, 3), rnd.uniform(-4, 1), z), (rnd.uniform(-.6, .6), math.pi / 2 - side * rnd.uniform(.5, 1.2), 0), rnd.uniform(.55, 1.05))
        save(render("vine", 40, 160, 5, center=(0, 80), scale=160), "j_vine")

    # ---------------- et yiyen çiçek: çeneler -x yönüne bakar ----------------
    def trap(open_):
        """open_: 0 kapalı .. 1 ardına kadar açık"""
        global PERIOD
        reset(32); PERIOD = None; rnd = random.Random(3); M = mats()
        skin = mat("trapskin", "3f7a1c", "a3b92a", .16, .4, .5, 1.2); inner = mat("inner", "7e0a20", "e0303f", .2, .28, .4, 1.4)
        tooth = mat("tooth", "d9d2a4", "f6f0d0", .5, .25); spot = mat("spot", "e8a02a", "ffd04a", .4, .35, emit=.25)
        hinge = V(8, 0, 25); ang = math.radians(3 + 47 * open_)
        for s in (1, -1):  # üst ve alt çene
            R = Matrix.Rotation(s * ang, 3, 'Y')
            def P(u, v, depth):
                # u: 0 menteşe .. 1 uç, v: -1..1 genişlik
                half = 11 * math.sin(math.pi * (u * .86 + .07)) ** .7
                return hinge + R @ V(-u * 24, v * half, s * (depth * (1 - v * v) * math.sin(math.pi * (u * .9 + .05)) + .15))
            N, K = 16, 14
            for depth, m_, nm in ((11.5, skin, "out"), (6.5, inner, "in")):
                verts = [P(i / N, k / K * 2 - 1, depth) for i in range(N + 1) for k in range(K + 1)]
                faces = [(i * (K + 1) + k, (i + 1) * (K + 1) + k, (i + 1) * (K + 1) + k + 1, i * (K + 1) + k + 1) for i in range(N) for k in range(K)]
                put(mesh(nm, verts, faces, m_))
            rim = [(i / 9, sd) for i in range(1, 10) for sd in (-1, 1)] + [(1, k / 3) for k in range(-2, 3)]
            for u, v in rim:  # dişler
                base = P(min(u, .98), v, 9); tip = base + R @ V(-1.6, v * .8, -s * 6.2 * (.75 + rnd.random() * .4))
                put(tube("tooth", [base, base.lerp(tip, .33), base.lerp(tip, .66), tip], 1.15, .05, tooth, sides=6, seg=5, gnarl=0))
            for i in range(10):
                c = P(rnd.uniform(.2, .85), rnd.uniform(-.7, .7), 6.3)
                put(tube("dot", [c, c + V(0, -.2, -s * .3), c + V(0, -.3, -s * .6), c + V(0, -.4, -s * .9)], .75, .2, spot, sides=6, seg=4, gnarl=0))
        put(tube("stem", [hinge + V(0, 0, 0), V(20, 0, 22), V(19, 0, 6), V(8, 0, -18)], 2.6, 3.6, M["vine"], sides=12, seg=30))
        leaf = leaf_mesh(skin, 19, 6, .35)
        for a, sc_ in ((.35, 1.0), (2.75, 1.05), (1.0, .7), (2.0, .75), (.05, .8), (3.1, .75)):
            put(leaf, (9, rnd.uniform(-5, 5), -17), (rnd.uniform(-.3, .3), -a, 0), sc_)
        for o in bpy.context.scene.collection.objects:  # ağız içi görünsün diye kameraya hafif çevir
            if o.type == 'MESH':
                T = Matrix.Translation(V(4, 0, 20)) @ Matrix.Rotation(math.radians(20), 4, 'Z') @ Matrix.Translation(V(-4, 0, -20))
                o.matrix_world = T @ Matrix.LocRotScale(o.location, o.rotation_euler, o.scale)
        return render(f"trap{int(open_ * 100)}", 60, 64, 5, center=(0, 16), scale=64)

    def traps():
        frames = [trap(k / 5) for k in range(6)]
        w, h = frames[0].size; sheet = Image.new("RGBA", (w * 6, h))
        for i, f in enumerate(frames): sheet.paste(f, (i * w, 0))
        save(sheet, "j_trap")

    for name, fn in [("far", far_layer), ("mid", mid_layer), ("near", near_layer), ("ground", ground_layer), ("front", front_layer), ("vine", vine_sprite), ("trap", traps)]:
        if not ONLY or name in ONLY.split(","): fn()
