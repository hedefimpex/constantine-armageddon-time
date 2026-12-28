# 6. karakter: özgün kuzu (koç boynuzlu, yuvarlak yüzlü). Kazak, atkı ve yün gövde kullanıcının tasarımından;
# yüz ve baş, tanınmış bir çizgi film kuzusuna benzememesi için özgün tasarlandı.
#   python karakter_06.py <klasör>           karşılaştırma görüntüsü (ön, sağ, arka, sol; kollar açık)
#   python karakter_06.py export <klasör>    oyun modeli k6.glb + dokular + seçim portresi p6.png
# Ölçüler görseldeki pikselden: X=(px-260)/150, Z=(474-py)/150 ; ön = -y.
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "characters.py")).read()
exec(src.split("def face(")[0])   # ortak malzeme ve parça yardımcıları
random.seed(11)
from mathutils import Matrix

def P(px, py, y=0.0): return Vector(((px - 260) / 150, y, (474 - py) / 150))
def Z(py): return (474 - py) / 150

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

def felt(c): return mat(c, "felt", .9)
RUST, RUST2, GREEN, GREEN2 = "#b0602a", "#c1713a", "#3f6b45", "#4f7d52"
FACE, LEG = "#d9bd9c", "#8a7263"
def wool(k=0): return mat(("#eadbc0", "#e0cfae", "#f3e8d2")[k % 3], "yarn", .5)
def ell(c, r, m, sub=3):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=(3 if sub > 2 else 2) if EXPORT else sub + 1, radius=1)
    bmesh.ops.scale(bm, vec=Vector(r), verts=bm.verts); return obj(bm, m, c)

def curls(c, r, n, size, keep=lambda d: True):   # kıvırcık yün: yüzeye dağılmış bukleler
    ell(c, r, wool(0))
    golden = math.pi * (3 - 5 ** .5)
    if EXPORT: n = int(n * .62); size *= 1.2
    for i in range(n):
        y = 1 - 2 * (i + .5) / n; rr = math.sqrt(1 - y * y); a = golden * i
        d = Vector((math.cos(a) * rr, math.sin(a) * rr, y))
        if not keep(d): continue
        p = Vector(c) + Vector((d.x * r[0], d.y * r[1], d.z * r[2])) * 1.0
        s = size * random.uniform(.85, 1.15)
        ell(p, (s, s, s), wool(random.randrange(3)), 1 if EXPORT else 2)   # oyun modelinde 80 üçgen

SWEATER = [(Z(312), .44, .37, 0, 0), (Z(290), .45, .375, 0, 0), (Z(260), .43, .36, 0, 0), (Z(230), .38, .31, 0, 0),
           (Z(205), .33, .27, 0, 0), (Z(186), .24, .20, 0, 0), (Z(176), .13, .12, 0, 0)]

def cable(a0, z0, z1, off=.03):   # saç örgüsü: iç içe dolanan iki ip
    n = 20 if EXPORT else 60
    for k in (0, 1):
        pts = []
        for i in range(n + 1):
            z = z0 + (z1 - z0) * i / n; ph = i / n * (z1 - z0) / .17 * math.pi + k * math.pi
            _, rx, ry, _, _ = at(SWEATER, z); a = a0 + .085 * math.sin(ph) / max(.3, rx) * .42
            pts.append(surf(SWEATER, a, z, off + .008 * math.cos(ph)))
        _tube(pts, .03, mat(RUST2, "yarn"))

def ribs(cz, rx, ry, h, n, m, r):
    for i in range(n):
        a = 2 * math.pi * i / n
        limb((rx * math.sin(a), -ry * math.cos(a), cz - h), (rx * math.sin(a), -ry * math.cos(a), cz + h), r, r, m)

def build(parent):
    root = empty("kuzu", (0, 0, 0), parent); ROOT[0] = root
    body = empty("kuzu_govde", (0, 0, .95), root); PARENT[0] = body
    lathe(SWEATER, mat(RUST, "knit", .9))
    for a in (0, .62, -.62, 1.55, -1.55, 2.52, -2.52, math.pi): cable(a, Z(294), Z(200))
    ribs(Z(303), .455, .382, .07, 30, mat(RUST2, "yarn"), .034)
    curls((0, .0, Z(338)), (.40, .35, .27), 210 if EXPORT else 300, .068, lambda d: d.z < .6)
    curls((0, .42, Z(350)), (.11, .11, .11), 40, .045)
    # atkı
    for k, z in enumerate((Z(180), Z(164))):
        torus((0, 0, z), .25 - .02 * k, .085, mat(GREEN, "knit", .8), (0, 0, 0))
        _tube([Vector(((.25 - .02 * k + .085) * math.sin(a), -(.25 - .02 * k + .085) * math.cos(a), z)) for a in [2 * math.pi * i / 40 for i in range(41)]], .014, mat(GREEN2, "yarn"))
    pts = [Vector((.11, -.33, Z(176)))] + [front(SWEATER, .12 + .02 * (i / 8), Z(196 + 11.5 * i), .07) for i in range(9)]
    for dx in (-.075, -.045, -.015, .015, .045, .075):
        _tube([p + Vector((dx, 0, 0)) for p in pts], .022, mat(GREEN if int(dx * 100) % 2 else GREEN2, "yarn"))
    for i in range(9):
        a = pts[-1] + Vector((-.08 + .02 * i, 0, 0)); limb(a, a + Vector((0, -.004, -.07)), .01, .006, mat(GREEN2, "yarn"))
    # ---- kollar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        arm = empty("kuzu_kol_" + key, (side * .30, 0, Z(204)), root); PARENT[0] = arm
        z = Z(204)
        ball((side * .30, 0, z), .12, mat(RUST, "knit", .9))
        limb((side * .30, 0, z), (side * .93, 0, z), .115, .09, mat(RUST, "knit", .9))
        for dy in (-1, 1):
            _tube([Vector((side * (.36 + .54 * i / 20), dy * (.128 - .022 * i / 20), z + .03 * math.sin(i * 1.3))) for i in range(21)], .017, mat(RUST2, "yarn"))
        for j in range(16):
            a = 2 * math.pi * j / 16; o = Vector((0, math.cos(a) * .095, math.sin(a) * .095))
            limb(Vector((side * .92, 0, z)) + o, Vector((side * 1.05, 0, z)) + o, .022, .022, mat(RUST2, "yarn"))
        limb((side * 1.0, 0, z), (side * 1.19, 0, z), .08, .085, felt(LEG))
        ell((side * 1.23, 0, z), (.12, .095, .092), felt(LEG))
        _tube([Vector((side * 1.27, -.092, z)), Vector((side * 1.352, -.01, z))], .007, mat("#4a3a30", "yarn"))
    # ---- bacaklar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        x = side * .25
        leg = empty("kuzu_bacak_" + key, (side * .21, 0, Z(358)), root); PARENT[0] = leg
        limb((side * .21, 0, Z(355)), (x, 0, Z(458)), .10, .085, felt(LEG))
        ell((x, -.055, Z(462)), (.135, .18, .085), felt(LEG))
        _tube([Vector((x, -.225, Z(455))), Vector((x, -.21, Z(471)))], .008, mat("#4a3a30", "yarn"))
    # ---- baş (özgün) ----
    head = empty("kuzu_bas", (0, 0, Z(170)), root); PARENT[0] = head
    limb((0, 0, Z(182)), (0, -.02, Z(130)), .15, .17, felt(FACE))
    ell((0, -.04, Z(108)), (.43, .37, .39), felt(FACE), 4)
    ell((0, -.33, Z(128)), (.22, .17, .15), felt("#ecd9bd"))       # kısa burun
    ell((0, -.50, Z(119)), (.075, .045, .05), felt("#a8675a"))
    _tube([Vector((0, -.50, Z(125))), Vector((0, -.497, Z(134)))], .009, mat("#5a3428", "yarn"))
    _tube([Vector((x_, -.497 + 1.2 * x_ * x_, Z(137) - .05 * (1 - (x_ / .09) ** 2) + .02)) for x_ in [-.09 + .018 * i for i in range(11)]], .009, mat("#5a3428", "yarn"))
    for side in (-1, 1):
        e = Vector((side * .165, -.385, Z(99)))
        ell(e, (.085, .05, .10), mat("#fbf6ea", "gloss"))
        ball(e + Vector((-side * .006, -.038, -.008)), .048, mat("#3a2414", "gloss"))
        ball(e + Vector((-side * .006, -.072, -.008)), .026, mat("#0c0806", "gloss"))
        ball(e + Vector((-side * .006 + .018, -.094, .018)), .012, mat("#ffffff", "plain"))
        ell((side * .27, -.325, Z(125)), (.07, .03, .048), felt("#e0968a"))
        # yaprak kulak
        a = Vector((side * .40, .0, Z(112)))
        o = ell(a + Vector((side * .16, 0, -.035)), (.21, .065, .095), felt(FACE)); o.rotation_euler.y = side * .28
        o = ell(a + Vector((side * .17, -.052, -.04)), (.14, .022, .055), felt("#e0a597")); o.rotation_euler.y = side * .28
        # kıvrık koç boynuzu
        c = Vector((side * .40, .02, Z(77))); n = 26 if EXPORT else 48; prev = None; prad = 0
        for i in range(n + 1):
            t = i / n; ang = math.radians(150) - t * math.radians(410); R = .21 * (1 - .55 * t)
            p = c + Vector((side * (R * -math.cos(ang) * .55 + .10 * t), R * -math.cos(ang) * .75, R * math.sin(ang)))
            rad = .085 * (1 - .72 * t)
            if prev is not None:
                limb(prev, p, prad, rad, mat("#b98a55" if i % 3 else "#8f6438", "clay")); ball(p, rad, mat("#b98a55", "clay"))
            prev, prad = p, rad
    curls((0, .02, Z(68)), (.29, .28, .15), 100 if EXPORT else 150, .072, lambda d: d.z > -.45)
    for x_, z_ in ((-.17, 74), (0, 70), (.17, 74)): curls((x_, -.27, Z(z_)), (.07, .06, .055), 22, .038)
    curls((0, .25, Z(108)), (.30, .17, .28), 90 if EXPORT else 130, .07, lambda d: d.y > -.2)
    PARENT[0] = None
    return root

NO, SCALE, MID, CLOSE, PSCALE, PMID = 6, 3.5, Z(252), Z(130), 2.4, Z(128)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "referans_ortak.py")).read())
