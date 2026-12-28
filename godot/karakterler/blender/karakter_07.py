# 7. karakter: kullanıcının gönderdiği altı görünüşlü tasarım (pilot gözlüklü penguen).
#   python karakter_07.py <klasör>           karşılaştırma görüntüsü (ön, sağ, arka, sol; kollar açık)
#   python karakter_07.py export <klasör>    oyun modeli k7.glb + dokular + seçim portresi p7.png
# Ölçüler görseldeki pikselden: X=(px-259)/150, Z=(460-py)/150 ; ön = -y.
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "characters.py")).read()
exec(src.split("def face(")[0])   # ortak malzeme ve parça yardımcıları
random.seed(11)
from mathutils import Matrix

def P(px, py, y=0.0): return Vector(((px - 259) / 150, y, (460 - py) / 150))
def Z(py): return (460 - py) / 150

BURLAP = "#d9bd92"
def burlap(color=BURLAP):
    key = "burlap" + color
    if key not in MATS:
        m = bpy.data.materials.new(key); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = .95
        tc = nt.nodes.new("ShaderNodeTexCoord")
        def noise(scale, stretch):
            mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = stretch; nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
            n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = 2; nt.links.new(mp.outputs["Vector"], n.inputs["Vector"]); return n.outputs["Fac"]
        def mix(op, a, c):
            x = nt.nodes.new("ShaderNodeMath"); x.operation = op; nt.links.new(a, x.inputs[0]); nt.links.new(c, x.inputs[1]); return x.outputs[0]
        # yatay, düşey iplikler + pütür
        h = mix("ADD", mix("MAXIMUM", noise(14, (1, 1, 3.2)), noise(14, (3.2, 3.2, 1))), noise(34, (1, 1, 1)))
        rng = nt.nodes.new("ShaderNodeMapRange"); rng.inputs["From Min"].default_value = .9; rng.inputs["From Max"].default_value = 1.3; nt.links.new(h, rng.inputs["Value"])
        col = nt.nodes.new("ShaderNodeMix"); col.data_type = "RGBA"; base = lin(color)
        col.inputs["A"].default_value = [x * .62 for x in base[:3]] + [1]; col.inputs["B"].default_value = [min(1, x * 1.28) for x in base[:3]] + [1]
        nt.links.new(rng.outputs["Result"], col.inputs["Factor"]); nt.links.new(col.outputs["Result"], b.inputs["Base Color"])
        bu = nt.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .9; bu.inputs["Distance"].default_value = .035
        nt.links.new(h, bu.inputs["Height"]); nt.links.new(bu.outputs["Normal"], b.inputs["Normal"])
        MATS[key] = m
    return MATS[key]
def thread(): return mat("#5a3b22", "yarn")
def metal(c, rough=.32):
    key = ("metal" + c, rough)
    if key not in MATS:
        m = bpy.data.materials.new("metal" + c); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
        tc = nt.nodes.new("ShaderNodeTexCoord"); n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 9; n.inputs["Detail"].default_value = 5
        nt.links.new(tc.outputs["Object"], n.inputs["Vector"])
        mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"; base = lin(c)
        mix.inputs["A"].default_value = [x * .45 for x in base[:3]] + [1]; mix.inputs["B"].default_value = [min(1, x * 1.35) for x in base[:3]] + [1]
        rng = nt.nodes.new("ShaderNodeMapRange"); rng.inputs["From Min"].default_value = .35; rng.inputs["From Max"].default_value = .65
        nt.links.new(n.outputs["Fac"], rng.inputs["Value"]); nt.links.new(rng.outputs["Result"], mix.inputs["Factor"]); nt.links.new(mix.outputs["Result"], b.inputs["Base Color"])
        b.inputs["Roughness"].default_value = rough
        b.inputs["Metallic"].default_value = 0.0 if EXPORT else .85   # oyun dokusu yalnız rengi taşır
        MATS[key] = m
    return MATS[key]
def brass(): return metal("#c59a4a")
def copper(): return metal("#a86a42", .4)
def leather(): return metal("#6e4428", .55) if not EXPORT else mat("#6e4428", "felt", .8)

# döndürme yüzeyi: kesitler (z, rx, ry, cx, cy)
def smooth_prof(p, n=5):
    out = []
    for i in range(len(p) - 1):
        a, b, c, d = p[max(i - 1, 0)], p[i], p[i + 1], p[min(i + 2, len(p) - 1)]
        for k in range(n):
            t = k / n
            out.append([.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3) for j in range(5)])
    return out + [list(p[-1])]

def lathe(prof, m, seg=48):
    prof = smooth_prof(prof, 3 if EXPORT else 6); seg = 32 if EXPORT else 64
    bm = bmesh.new(); rings = []
    for z, rx, ry, cx, cy in prof:
        rings.append([bm.verts.new((cx + rx * math.cos(2 * math.pi * j / seg), cy + ry * math.sin(2 * math.pi * j / seg), z)) for j in range(seg)])
    for a, b in zip(rings, rings[1:]):
        for j in range(seg): bm.faces.new([a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]])
    bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1])
    return obj(bm, m)

def at(prof, z):
    if z <= prof[0][0]: return prof[0]
    for a, b in zip(prof, prof[1:]):
        if a[0] <= z <= b[0]:
            t = (z - a[0]) / (b[0] - a[0]); return [a[i] + (b[i] - a[i]) * t for i in range(5)]
    return prof[-1]

# yüzey noktası: açı 0 = tam ön, +π/2 = sağ (+x); off = yüzeyden dışarı
def surf(prof, ang, z, off=.01):
    _, rx, ry, cx, cy = at(prof, z)
    return Vector((cx + (rx + off) * math.sin(ang), cy - (ry + off) * math.cos(ang), z))
def front(prof, x, z, off=.01, back=False):
    _, rx, ry, cx, cy = at(prof, z)
    s = math.sqrt(max(.02, 1 - ((x - cx) / rx) ** 2))
    return Vector((x, cy + (ry * s + off) * (1 if back else -1), z))

def seam(points, size=.045, step=.085):   # dikiş: ana iplik + çapraz dikişler
    tube(points, .008, thread())
    for a, b in zip(points, points[1:]):
        a, b = Vector(a), Vector(b); d = (b - a); n = max(1, int(d.length / step))
        side = d.normalized().cross(Vector((a.x, a.y, 0)).normalized() if Vector((a.x, a.y, 0)).length > .01 else Vector((0, -1, 0))).normalized() * size / 1.4
        for i in range(n):
            p = a.lerp(b, (i + .5) / n); tube([p - side, p + side], .009, thread())

def speckle(key, base, light, spot, rough, metallic):
    if key not in MATS:
        m = bpy.data.materials.new(key); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
        b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = 0.0 if EXPORT else metallic
        tc = nt.nodes.new("ShaderNodeTexCoord")
        def noise(scale, lo, hi):
            n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = 6; nt.links.new(tc.outputs["Object"], n.inputs["Vector"])
            r = nt.nodes.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = lo; r.inputs["From Max"].default_value = hi; nt.links.new(n.outputs["Fac"], r.inputs["Value"]); return r.outputs["Result"]
        def mix(a, c, fac):
            x = nt.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; nt.links.new(fac, x.inputs["Factor"])
            for i, v in ((6, a), (7, c)):
                if isinstance(v, str): x.inputs[i].default_value = lin(v)
                else: nt.links.new(v, x.inputs[i])
            return x.outputs[2]
        col = mix(base, light, noise(5, .4, .62)); col = mix(col, spot, noise(19, .56, .66)); nt.links.new(col, b.inputs["Base Color"])
        bu = nt.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .6; bu.inputs["Distance"].default_value = .025
        nt.links.new(noise(16, .3, .7), bu.inputs["Height"]); nt.links.new(bu.outputs["Normal"], b.inputs["Normal"])
        MATS[key] = m
    return MATS[key]
_tube = tube
def tube(points, r, m):   # oyun modelinde uzun ipler seyreltilir
    if EXPORT and len(points) > 10: points = points[:-1:2] + [points[-1]]
    _tube(points, r, m)

def cone(a, b, r0, m, r1=.001, segs=3 if EXPORT else 4):
    a, b = Vector(a), Vector(b); d = b - a; bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=False, segments=segs, radius1=r0, radius2=r1, depth=d.length)
    bmesh.ops.rotate(bm, matrix=d.to_track_quat("Z", "Y").to_matrix(), verts=bm.verts); return obj(bm, m, (a + b) / 2)

NAVY, WHITE = "#262b3b", "#d8d6d0"
def down(c): return mat(c, "felt", .7)
def ell(c, r, m, sub=3):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=(3 if sub > 2 else 2) if EXPORT else sub + 1, radius=1)
    bmesh.ops.scale(bm, vec=Vector(r), verts=bm.verts); return obj(bm, m, c)

# (py, yarım genişlik, ön y, arka y)
PROF = [(425, .14, -.08, .20), (410, .40, -.24, .38), (390, .55, -.38, .52), (360, .65, -.58, .63), (320, .70, -.66, .70), (280, .69, -.68, .70),
        (240, .61, -.60, .69), (200, .52, -.47, .66), (165, .47, -.37, .62), (130, .44, -.31, .57), (95, .44, -.27, .50), (65, .40, -.24, .42), (45, .31, -.17, .33), (30, .16, -.04, .22), (25, .03, .08, .11)]
def lerp_t(t, x):
    if x <= t[0][0]: return t[0][1:]
    for a, b in zip(t, t[1:]):
        if a[0] <= x <= b[0]:
            f = (x - a[0]) / (b[0] - a[0]); return tuple(p + (q - p) * f for p, q in zip(a[1:], b[1:]))
    return t[-1][1:]
ASC = sorted(PROF)
def ring(py):
    rx, yf, yb = lerp_t(ASC, py); return rx, (yb - yf) / 2, (yb + yf) / 2
def point(py, a, off=0.0):   # a=0 ön
    rx, ry, cy = ring(py); return Vector(((rx + off) * math.sin(a), cy - (ry + off) * math.cos(a), Z(py)))
WHITE_W = [(92, -1), (105, .17), (130, .21), (160, .30), (200, .42), (250, .55), (300, .61), (355, .62), (385, .80), (400, 2), (430, 2)]
def is_white(py, a):
    w = lerp_t(WHITE_W, py)[0]
    if w >= 1.5: return True
    rx = ring(py)[0]
    return math.cos(a) > 0 and abs(rx * math.sin(a)) < w

def feathers(points, m, name):   # küçük tüy pulları tek ağda: (kök, yön, normal, boy)
    bm = bmesh.new()
    for p, d, n, L in points:
        s = d.cross(n).normalized() * L * .22
        a, b, t, c = bm.verts.new(p - s), bm.verts.new(p + s), bm.verts.new(p + d * L + n * .006), bm.verts.new(p + n * L * .09)
        for f in ((a, c, t), (c, b, t), (a, b, c)):
            face = bm.faces.new(f); face.normal_update()
            if face.normal.dot(n) < 0: face.normal_flip()
    obj(bm, m, smooth=False)

def shell(lo, hi, feather_count, off=0.0):
    seg, rows = (48, 34) if EXPORT else (128, 90)
    for white in (False, True):
        bm = bmesh.new(); V = {}
        def v(i, j):
            if (i, j % seg) not in V: V[i, j % seg] = bm.verts.new(point(lo + (hi - lo) * i / rows, 2 * math.pi * j / seg, off))
            return V[i, j % seg]
        for i in range(rows):
            for j in range(seg):
                if is_white(lo + (hi - lo) * (i + .5) / rows, 2 * math.pi * (j + .5) / seg) == white:
                    f = [v(i, j), v(i, j + 1), v(i + 1, j + 1), v(i + 1, j)]
                    face = bm.faces.new(f); face.normal_update()
                    c = face.calc_center_median(); out = Vector((c.x, c.y - ring(lo + (hi - lo) * (i + .5) / rows)[2], 0))
                    if face.normal.dot(out) < 0: face.normal_flip()
        obj(bm, down(WHITE if white else NAVY))
    pts = {0: [], 1: [], 2: [], 3: []}
    n = int(feather_count * (1 if EXPORT else 3.2)); L = .085 if EXPORT else .07
    for i in range(n):
        py = lo + (hi - lo) * (i + random.random()) / n; a = random.uniform(0, 2 * math.pi)
        if random.random() > (ring(py)[0] + ring(py)[1]) / 1.4: continue
        p = point(py, a, .006 + off); tang = point(py, a + .02) - point(py, a - .02); d = (point(py + 4, a) - point(py - 4, a)).normalized()
        nrm = d.cross(tang).normalized()
        if nrm.dot(Vector((math.sin(a), -math.cos(a), 0))) < 0: nrm.negate()
        d = (d + tang.normalized() * random.uniform(-.25, .25)).normalized()
        pts[(2 if is_white(py, a) else 0) + random.randrange(2)].append((p, d, nrm, L * random.uniform(.8, 1.3)))
    for k, col in enumerate((NAVY, "#333a4e", WHITE, "#c4c2bc")):
        if pts[k]: feathers(pts[k], down(col), k)

def loft(path, m, seg=16, caps=True):   # (merkez, yarı genişlik x, yarı yükseklik) boyunca y-z kesitli gövde
    bm = bmesh.new(); rings = []
    for i, (c, rx, rz) in enumerate(path):
        c = Vector(c); tan = (Vector(path[min(i + 1, len(path) - 1)][0]) - Vector(path[max(i - 1, 0)][0])).normalized()
        u = Vector((1, 0, 0)) if abs(tan.x) < .9 else Vector((0, 1, 0)); u = (u - tan * u.dot(tan)).normalized(); w = tan.cross(u)
        rings.append([bm.verts.new(c + u * rx * math.cos(2 * math.pi * j / seg) + w * rz * math.sin(2 * math.pi * j / seg)) for j in range(seg)])
    for a, b in zip(rings, rings[1:]):
        for j in range(seg): bm.faces.new([a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]])
    if caps: bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return obj(bm, m)

def build(parent):
    root = empty("penguen", (0, 0, 0), parent); ROOT[0] = root
    body = empty("penguen_govde", (0, 0, .95), root); PARENT[0] = body
    shell(166, 424, 2600)
    # kuyruk tutamı
    for i in range(24):
        a = Vector((random.uniform(-.13, .13), .55, Z(random.uniform(358, 385))))
        b = a + Vector((a.x * .3 + random.uniform(-.04, .04), random.uniform(.18, .33), random.uniform(-.06, .02)))
        cone(a, b, .045, down(NAVY), .002, 4)
    # ---- kanatlar (kollar) ----
    for side, key in ((-1, "sol"), (1, "sag")):
        arm = empty("penguen_kol_" + key, (side * .42, .08, Z(200)), root); PARENT[0] = arm
        stations = [(.30, 200, .19, .22), (.52, 201, .15, .20), (.80, 199, .10, .15), (1.10, 197, .068, .11), (1.38, 196, .048, .075), (1.55, 196, .025, .035), (1.60, 196, .006, .006)]
        loft([((side * x, .08, Z(py)), ry, rz) for x, py, ry, rz in stations], down(NAVY), 16 if EXPORT else 32)
        for k, col in enumerate((NAVY, "#333a4e")):
            pts = []
            for i in range(150 if EXPORT else 520):
                x = random.uniform(.45, 1.45)
                for (x0, p0, ry0, rz0), (x1, p1, ry1, rz1) in zip(stations, stations[1:]):
                    if x0 <= x <= x1: break
                f = (x - x0) / (x1 - x0); ry, rz, py = ry0 + (ry1 - ry0) * f, rz0 + (rz1 - rz0) * f, p0 + (p1 - p0) * f
                a = random.uniform(0, 2 * math.pi); n = Vector((0, math.cos(a) / ry, math.sin(a) / rz)).normalized()
                p = Vector((side * x, .08 + ry * math.cos(a), Z(py) + rz * math.sin(a)))
                pts.append((p, Vector((side, 0, -.1)).normalized(), n, random.uniform(.07, .11)))
            feathers(pts, down(col), k)
    # ---- ayaklar (bacaklar) ----
    orange = mat("#d08a2c", "clay")
    for side, key in ((-1, "sol"), (1, "sag")):
        x = side * .36
        leg = empty("penguen_bacak_" + key, (side * .3, 0, Z(405)), root); PARENT[0] = leg
        limb((side * .31, 0, Z(398)), (x, -.02, Z(446)), .13, .10, orange)
        for k in range(4): torus((x, -.02, Z(424 + 7 * k)), .112 - .006 * k, .014, mat("#b87422", "clay"))
        ell((x, -.05, Z(449)), (.13, .14, .07), orange)
        for dx in (-.15, 0, .15):
            tip = Vector((x + dx + side * .02, -.33 + abs(dx) * .35, Z(455)))
            loft([((x, -.05, Z(448)), .075, .065), ((x + dx * .65, -.21, Z(452)), .062, .05), (tip, .046, .035)], orange, 10 if EXPORT else 16)
            cone(tip + Vector((0, -.015, .005)), tip + Vector((dx * .2, -.1, -.03)), .03, mat("#2b2320", "gloss"), .003, 6)
    # ---- baş ----
    head = empty("penguen_bas", (0, .1, Z(172)), root); PARENT[0] = head
    shell(25, 178, 800, .008)
    yellow, yellow2 = mat("#e3ae2c", "clay"), mat("#c08a20", "clay")
    loft([((0, -.22, Z(100)), .15, .10), ((0, -.40, Z(103)), .11, .085), ((0, -.54, Z(112)), .07, .065), ((0, -.61, Z(125)), .04, .042), ((0, -.60, Z(140)), .006, .008)], yellow, 14 if EXPORT else 32)
    loft([((0, -.22, Z(120)), .12, .055), ((0, -.40, Z(123)), .07, .042), ((0, -.52, Z(128)), .012, .012)], yellow2, 14 if EXPORT else 32)
    for side in (-1, 1):
        _tube([Vector((side * .045, -.485, Z(103))), Vector((side * .03, -.52, Z(108)))], .012, mat("#5a3c10", "clay"))
        e = Vector((side * .13, -.262, Z(81)))
        ell(e, (.105, .07, .082), mat("#efe9dc", "gloss"))
        ball(e + Vector((-side * .012, -.068, -.012)), .028, mat("#1a0f08", "gloss"))
        ball(e + Vector((-side * .012 + .012, -.096, -.002)), .007, mat("#ffffff", "plain"))
        # ağır göz kapağı ve çatık kaş
        o = ell(e + Vector((0, -.018, .048)), (.122, .072, .05), down(NAVY)); o.rotation_euler.y = -side * .30
        o = ell(e + Vector((0, -.005, -.075)), (.11, .06, .028), down(NAVY))
        # pilot gözlüğü
        g = Vector((side * .175, -.255, Z(43)))
        o = torus(g, .128, .034, metal("#8a6a2e", .35), (math.radians(68), 0, side * .28))
        torus(g + Vector((0, .03, -.01)), .132, .03, leather(), (math.radians(68), 0, side * .28))
        o = ell(g + Vector((0, .008, 0)), (.118, .045, .112), mat("#8e9aa0", "gloss")); o.rotation_euler = (math.radians(-22), 0, side * .28)
        ball(g + Vector((-side * .035, -.05, .04)), .018, mat("#e8f0f2", "plain"))
    _tube([Vector((-.06, -.27, Z(43))), Vector((0, -.29, Z(39))), Vector((.06, -.27, Z(43)))], .022, metal("#8a6a2e", .35))
    strap = []
    for i in range(41):
        a = math.radians(52) + math.radians(256) * i / 40
        py = 42 + 34 * math.sin((a - math.radians(52)) / math.radians(256) * math.pi)
        strap.append(point(py, a, .032))
    loft([(p, .022, .05) for p in strap], leather(), 8, caps=False)
    for i in (9, 20, 31):
        p = strap[i]; t = (strap[i + 1] - strap[i - 1]).normalized(); n = Vector((p.x, p.y - .1, 0)).normalized()
        u = n.cross(t).normalized()
        c = p + n * .035
        _tube([c + t * .06 + u * .058, c - t * .06 + u * .058, c - t * .06 - u * .058, c + t * .06 - u * .058, c + t * .06 + u * .058], .012, metal("#a8833a", .3))
        _tube([c + u * .058, c - u * .058], .009, metal("#a8833a", .3))
    PARENT[0] = None
    return root

AO_TABAN = .8   # tüyler birbirini az gölgelesin
NO, SCALE, MID, CLOSE, PSCALE, PMID = 7, 3.55, Z(242), Z(105), 2.3, Z(115)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "referans_ortak.py")).read())
