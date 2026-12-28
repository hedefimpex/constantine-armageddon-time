# 8. karakter: kullanıcının gönderdiği altı görünüşlü tasarım (yosun şapkalı, kozalak gövdeli orman cini).
#   python karakter_08.py <klasör>           karşılaştırma görüntüsü (ön, sağ, arka, sol; kollar açık)
#   python karakter_08.py export <klasör>    oyun modeli k8.glb + dokular + seçim portresi p8.png
# Ölçüler görseldeki pikselden: X=(px-253)/150, Z=(468-py)/150 ; ön = -y.
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "characters.py")).read()
exec(src.split("def face(")[0])   # ortak malzeme ve parça yardımcıları
random.seed(11)
from mathutils import Matrix

def P(px, py, y=0.0): return Vector(((px - 253) / 150, y, (468 - py) / 150))
def Z(py): return (468 - py) / 150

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

def tube(points, r, m):   # tek parça ince ip: ara kürelerden kaçınır (üçgen tasarrufu)
    pts = [Vector(p) for p in points]
    if EXPORT and len(pts) > 14: pts = pts[:-1:2] + [pts[-1]]
    seg = 3 if EXPORT else 8; bm = bmesh.new(); rings = []
    for i, p in enumerate(pts):
        t = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        u = t.orthogonal().normalized() if i == 0 else (u - t * u.dot(t)).normalized(); w = t.cross(u)
        rings.append([bm.verts.new(p + (u * math.cos(2 * math.pi * j / seg) + w * math.sin(2 * math.pi * j / seg)) * r * (1.25 if EXPORT else 1)) for j in range(seg)])
    for a, b in zip(rings, rings[1:]):
        for j in range(seg): bm.faces.new([a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]])
    bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); obj(bm, m)
_tube = tube

def grain(c1, c2, scale=2.2, dist=9, rough=.55):   # damarlı ahşap
    key = "damar%s%s%s%s" % (c1, c2, scale, dist)
    if key not in MATS:
        m = bpy.data.materials.new(key); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = rough
        tc = nt.nodes.new("ShaderNodeTexCoord"); w = nt.nodes.new("ShaderNodeTexWave"); w.inputs["Scale"].default_value = scale; w.inputs["Distortion"].default_value = dist; w.inputs["Detail"].default_value = 3
        nt.links.new(tc.outputs["Object"], w.inputs["Vector"]); x = nt.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; nt.links.new(w.outputs["Fac"], x.inputs["Factor"])
        x.inputs[6].default_value = lin(c1); x.inputs[7].default_value = lin(c2); nt.links.new(x.outputs[2], b.inputs["Base Color"])
        bu = nt.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .35; bu.inputs["Distance"].default_value = .02; nt.links.new(w.outputs["Fac"], bu.inputs["Height"]); nt.links.new(bu.outputs["Normal"], b.inputs["Normal"])
        MATS[key] = m
    return MATS[key]
def face_wood(): return grain("#c08248", "#d99f60", 1.7, 14)
def light_wood(): return grain("#b97c42", "#e0ad6c", 3, 5)
def limb_wood(): return grain("#8f5a2c", "#c08a50", 4, 6)
def dark_wood(): return grain("#4e2f17", "#7a4c26", 5, 6, .8)
SCALES = [("#7a421c", "#a8662c"), ("#99592a", "#c48442"), ("#613418", "#8a5426")]
def moss(k): return mat(("#6f7d1c", "#8a9424", "#545f16")[k % 3], "felt", 1.0)
def lichen(): return mat("#c9cfae", "felt", 1.0)
def ell(c, r, m, sub=3):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=(3 if sub > 2 else max(1, sub)) if EXPORT else sub + 1, radius=1)
    bmesh.ops.scale(bm, vec=Vector(r), verts=bm.verts); return obj(bm, m, c)

BODY = [(Z(438), .22, .20, 0, 0), (Z(420), .50, .43, 0, 0), (Z(390), .66, .55, 0, 0), (Z(350), .70, .58, 0, 0),
        (Z(312), .62, .52, 0, 0), (Z(283), .47, .40, 0, 0), (Z(264), .31, .27, 0, 0), (Z(250), .14, .13, 0, 0)]

def leaf(base, direction, normal, length, width, m, thick=.02):   # kenarı sivri, ortası damarlı yaprak
    base = Vector(base); d = Vector(direction).normalized(); n = Vector(normal).normalized(); s = d.cross(n).normalized(); n = s.cross(d).normalized()
    bm = bmesh.new(); N = 10; rows = []
    for i in range(N + 1):
        t = i / N; w = width * math.sin(math.pi * min(.97, t * .9 + .05)) * (1 - .25 * t)
        c = base + d * length * t + n * .05 * length * math.sin(math.pi * t)
        rows.append([bm.verts.new(c + s * w), bm.verts.new(c + n * thick), bm.verts.new(c - s * w), bm.verts.new(c - n * thick)])
    for a, b in zip(rows, rows[1:]):
        for j in range(4): bm.faces.new([a[j], a[(j + 1) % 4], b[(j + 1) % 4], b[j]])
    bm.faces.new(rows[0]); bm.faces.new(rows[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    obj(bm, m, smooth=False)
    _tube([base + n * (thick + .004), base + d * length * .5 + n * (thick + .05 * length + .004), base + d * length * .93 + n * (thick * .6 + .015)], .008, mat("#e8b080" if m.name.startswith("#b") else "#b9c65a", "yarn"))

def fern(pts):   # eğrelti: sap ve iki yana yapraklar
    pts = [Vector(p) for p in pts]; _tube(pts, .018, mat("#6c8a22", "yarn"))
    dense = []
    for a, b in zip(pts, pts[1:]): dense += [a.lerp(b, i / 4) for i in range(4)]
    for i, p in enumerate(dense[1:], 1):
        d = (dense[min(i + 1, len(dense) - 1)] - dense[i - 1]).normalized()
        n = Vector((p.x, p.y, (p.z - Z(345)) * .6)).normalized(); s = d.cross(n).normalized()
        L = .17 * (1 - .55 * i / len(dense))
        for k in (-1, 1): leaf(p + n * .02, s * k + d * .6, n, L, L * .28, mat("#86a524" if i % 2 else "#6f8f1e", "felt", .9), .008)

def pine_scale(py, a, w, h, k):   # kozalak pulu: alt ucu dışarı kalkık yuvarlak kalkan
    rx = at(BODY, Z(py))[1]
    top = surf(BODY, a, Z(py - h * 75), -.02); out = Vector((math.sin(a), -math.cos(a), 0))
    side = Vector((math.cos(a), math.sin(a), 0))
    bm = bmesh.new(); N = 8 if EXPORT else 16; M = 6 if EXPORT else 12; grid = []
    for i in range(N + 1):
        t = i / N; z = py - h * 75 + h * 150 * t
        base = surf(BODY, a, Z(z), .02 + .125 * t * t)
        half = w * (math.sqrt(max(0, 1 - ((t - .42) / .60) ** 2)))
        row = []
        for j in range(M + 1):
            u = j / M * 2 - 1
            bulge = .045 * (1 - u * u) * math.sin(math.pi * min(.95, t + .05))
            row.append(bm.verts.new(base + side * u * half + out * (bulge - .05 * u * u)))
        grid.append(row)
    for i in range(N):
        for j in range(M):
            f = bm.faces.new([grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]]); f.normal_update()
            if f.normal.dot(out) < 0: f.normal_flip()
    edge = [r[0] for r in grid] + grid[-1] + [r[-1] for r in reversed(grid)]
    edge = [v.co.copy() for v in edge]
    o = obj(bm, grain(*SCALES[k % 3], 6, 8))
    s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = .035; s.offset = -1
    _tube(edge, .017, grain("#b07a40", "#d8a866", 4, 4))

def spiral(c, r, normal_y, turns, m, tr, curve=0.0):   # -y'ye bakan spiral
    n = 90 if EXPORT else 220; pts = []
    for i in range(n + 1):
        t = i / n; a = t * turns * 2 * math.pi; rr = r * t
        pts.append(Vector((c[0] + rr * math.cos(a), c[1] + curve * t * t * normal_y, c[2] + rr * math.sin(a))))
    _tube(pts, tr, m)

HX, HY, HZc = 0.0, -.02, Z(192)
HR3 = (.76, .57, .46)
def head_front(x, z, off=0.0):
    q = max(0.0, 1 - (x / HR3[0]) ** 2 - ((z - HZc) / HR3[2]) ** 2)
    return Vector((x, HY - HR3[1] * math.sqrt(q) - off, z))

def edge_py(a):   # şapka kenarı: önde yüksek, yanlarda ve arkada alçak
    c = math.cos(a); s = math.sin(a)
    front_, back, left, right = 104, 194, 168, 158
    side = left if s < 0 else right
    return side + (front_ - side) * max(0, c) ** 1.6 + (back - side) * max(0, -c) ** 1.6
def cap_point(a, r, off=0.0):
    apex = Vector((-.08, .06, Z(68)))
    ex = -.10 + (1.12 if math.sin(a) < 0 else .92) * math.sin(a); ey = .04 - .78 * math.cos(a); ez = Z(edge_py(a))
    k = math.sin(r * math.pi / 2) ** .9
    return Vector((apex.x + (ex - apex.x) * k, apex.y + (ey - apex.y) * k, apex.z - (apex.z - ez) * r ** 2.4 + off))

def hat():
    seg, rows = (40, 10) if EXPORT else (90, 24)
    bm = bmesh.new()
    rings = [[bm.verts.new(cap_point(2 * math.pi * j / seg, i / rows)) for j in range(seg)] for i in range(1, rows + 1)]
    top = bm.verts.new(cap_point(0, 0))
    for j in range(seg): bm.faces.new([top, rings[0][j], rings[0][(j + 1) % seg]])
    for a, b in zip(rings, rings[1:]):
        for j in range(seg): bm.faces.new([a[j], b[j], b[(j + 1) % seg], a[(j + 1) % seg]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); obj(bm, moss(2))
    # alt yüz (ahşap) ve kenar
    bm = bmesh.new()
    a_ = [bm.verts.new(cap_point(2 * math.pi * j / seg, 1.0, -.012)) for j in range(seg)]
    mid = []
    for j in range(seg):
        a = 2 * math.pi * j / seg; e = cap_point(a, 1.0)
        mid.append(bm.verts.new(Vector((e.x * .62 - .02, e.y * .62, e.z + .10))))
    c = bm.verts.new((-.05, .02, Z(125)))
    for j in range(seg):
        bm.faces.new([a_[j], mid[j], mid[(j + 1) % seg], a_[(j + 1) % seg]]); bm.faces.new([mid[j], c, mid[(j + 1) % seg]])
    obj(bm, dark_wood())
    rim = [cap_point(2 * math.pi * j / 48, 1.0, -.012) for j in range(49)]
    _tube(rim, .052, dark_wood())
    # yosun tanecikleri
    for i in range(520 if EXPORT else 2600):
        a = random.uniform(0, 2 * math.pi); r = math.sqrt(random.random()) * .985
        s = random.uniform(.05, .075) if EXPORT else random.uniform(.032, .058)
        ell(cap_point(a, r, .008), (s, s, s * .8), moss(random.randrange(3)), 1)
    # liken öbekleri
    for a0, r0 in ((-1.0, .55), (-.55, .42), (-1.35, .4), (-.8, .25), (-.35, .62)):
        for i in range(34 if EXPORT else 80):
            a = a0 + random.gauss(0, .12) / max(.25, r0); r = max(.05, min(.95, r0 + random.gauss(0, .07)))
            ell(cap_point(a, r, .06 + random.uniform(-.015, .025)), (.036, .036, .016), lichen(), 1)
    # kıvrık dal, yapraklar, palamut
    base = Vector((.40, .05, Z(82)))
    pts = [base, Vector((.44, .03, Z(55))), Vector((.56, .0, Z(30))), Vector((.66, .0, Z(17))), Vector((.60, .0, Z(5))), Vector((.48, .0, Z(14))), Vector((.52, .0, Z(34))), Vector((.66, .0, Z(44))), Vector((.80, .0, Z(38)))]
    sm = []
    for i in range(len(pts) - 1):
        a, b, c, d = pts[max(i - 1, 0)], pts[i], pts[i + 1], pts[min(i + 2, len(pts) - 1)]
        for k in range(4):
            t = k / 4; sm.append((b * 2 + (c - a) * t + (a * 2 - b * 5 + c * 4 - d) * t * t + (b * 3 - a - c * 3 + d) * t ** 3) * .5)
    sm.append(pts[-1])
    bark = grain("#4a2c16", "#7b5030", 8, 5, .8)
    for p, q in zip(sm, sm[1:]): limb(p, q, .045, .04, bark); ell(q, (.042, .042, .042), bark, 1)
    red, red2 = mat("#b8462a", "felt", .8), mat("#a23a24", "felt", .8)
    leaf((.79, -.02, Z(40)), (1, 0, .16), (0, -1, .25), .56, .16, red)
    leaf((.77, -.02, Z(46)), (.95, 0, -.45), (0, -1, .2), .46, .13, red2)
    _tube([Vector((.80, 0, Z(40))), Vector((.83, -.01, Z(60))), Vector((.82, -.01, Z(76)))], .016, bark)
    ell((.82, -.01, Z(96)), (.095, .095, .12), light_wood())
    ell((.82, -.01, Z(83)), (.11, .11, .065), grain("#6a4522", "#9a6c38", 12, 3, .8))
    for i in range(26):
        a = 2 * math.pi * i / 13; zz = Z(80 if i < 13 else 75); rr = .10 if i < 13 else .08
        ell((.82 + rr * math.cos(a), -.01 + rr * math.sin(a), zz), (.022, .022, .022), mat("#7d5830", "clay"), 1)
    ell((.82, -.01, Z(112)), (.018, .018, .022), bark, 1)

def build(parent):
    root = empty("cin", (0, 0, 0), parent); ROOT[0] = root
    body = empty("cin_govde", (0, 0, .95), root); PARENT[0] = body
    lathe(BODY, grain("#3c2410", "#6a4320", 6, 7, .85))
    for row, (py, n, w, h) in enumerate([(280, 9, .19, .26), (312, 10, .23, .31), (346, 11, .245, .34), (381, 11, .235, .33), (413, 9, .20, .27)]):
        for i in range(n):
            a = 2 * math.pi * (i + .5 * (row % 2)) / n
            if math.cos(a) > .80 and 290 < py < 390: continue
            pine_scale(py, a, w, h, random.randrange(3))
    for i in range(150 if EXPORT else 420):
        a = random.uniform(0, 2 * math.pi); py = random.choice((268, 296, 330, 364, 398, 424)) + random.uniform(-5, 5)
        ell(surf(BODY, a, Z(py), .025), (.04, .04, .032), moss(random.randrange(3)), 1)
    # göbekteki spiral dilim
    c = Vector((0, -.60, Z(332)))
    ell(c, (.40, .10, .42), light_wood(), 3)
    spiral((0, c.y - .098, c.z), .345, 1, 3.3, grain("#7a4820", "#a86c34", 5, 3), .019, .05)
    torus(c + Vector((0, -.015, 0)), .39, .035, light_wood(), (math.pi / 2, 0, 0))
    # eğreltiler
    fern([(-.20, -.40, Z(266)), (-.36, -.50, Z(280)), (-.50, -.52, Z(300)), (-.62, -.47, Z(318))])
    fern([(-.20, .32, Z(266)), (-.36, .45, Z(282)), (-.50, .48, Z(304)), (-.60, .44, Z(324))])
    fern([(.12, -.36, Z(262)), (.28, -.42, Z(268)), (.44, -.42, Z(281))])
    # ---- kollar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        arm = empty("cin_kol_" + key, (side * .40, 0, Z(285)), root); PARENT[0] = arm
        z = Z(285)
        limb((side * .38, 0, z), (side * .80, .01, z + .012), .095, .078, limb_wood())
        limb((side * .80, .01, z + .012), (side * 1.12, 0, z), .078, .085, limb_wood())
        ell((side * .80, .01, z + .012), (.085, .085, .085), limb_wood(), 2)
        for x in (.60, 1.00):
            if x > .9:   # kabuk bileklik
                limb((side * .93, 0, z), (side * 1.09, 0, z), .15, .15, grain("#4c3a1e", "#76603a", 9, 9, .9))
                for i in range(70):
                    a = random.uniform(0, 2 * math.pi); q = Vector((side * random.uniform(.94, 1.08), .15 * math.cos(a), z + .15 * math.sin(a)))
                    ell(q, (.03, .03, .03), grain("#54421f", "#7e6a40", 9, 9, .9) if i % 4 else moss(i), 1)
        hand = Vector((side * 1.16, 0, z)); ell(hand, (.09, .08, .085), light_wood(), 2)
        for dz, ang, ln in ((.055, .22, .24), (-.005, .0, .28), (-.062, -.2, .22)):
            p = hand + Vector((side * .03, 0, dz)); q = p + Vector((side * math.cos(ang), 0, math.sin(ang))) * ln
            limb(p, q, .042, .034, light_wood()); ell(q, (.036, .036, .036), light_wood(), 2)
        p = hand + Vector((0, -.05, .04)); q = p + Vector((side * .10, -.04, .12)); limb(p, q, .042, .034, light_wood()); ell(q, (.036, .036, .036), light_wood(), 2)
    # ---- bacaklar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        x = side * .33
        leg = empty("cin_bacak_" + key, (side * .28, 0, Z(418)), root); PARENT[0] = leg
        limb((side * .30, 0, Z(415)), (x, -.01, Z(452)), .17, .18, limb_wood())
        ell((x, -.05, Z(454)), (.21, .22, .095), light_wood(), 3)
        for dx, ln in ((-.135, .0), (-.045, .025), (.048, .02), (.135, -.01)):
            ell((x + dx, -.22 - ln, Z(458)), (.055, .085, .06), light_wood(), 2)
        for i in range(5):   # taban halkaları
            torus((x, -.04, Z(468) + .001), .035 + .03 * i, .007, dark_wood(), (0, 0, 0))
        for i in range(26 if EXPORT else 70):
            a = random.uniform(0, 2 * math.pi)
            ell((x + .17 * math.sin(a), -.01 - .17 * math.cos(a), Z(random.uniform(422, 440))), (.04, .04, .045), moss(i), 1)
    # ---- baş ----
    head = empty("cin_bas", (0, 0, Z(248)), root); PARENT[0] = head
    limb((0, 0, Z(268)), (0, 0, Z(232)), .17, .20, limb_wood())
    ell((HX, HY, HZc), HR3, face_wood(), 4)
    for side in (-1, 1):
        e = head_front(side * .30, Z(177), -.012)
        ell(e, (.115, .05, .105), mat("#f3e6cc", "gloss"))
        ball(e + Vector((-side * .008, -.04, -.004)), .072, mat("#8a4a12", "gloss"))
        ball(e + Vector((-side * .008, -.092, -.004)), .038, mat("#160a04", "gloss"))
        ball(e + Vector((-side * .008 + .024, -.128, .026)), .015, mat("#ffffff", "plain"))
        _tube([head_front(side * (.30 + .125 * math.cos(t)), Z(177) + .115 * math.sin(t), .03) for t in [math.pi * (.05 + .9 * i / 10) for i in range(11)]], .019, dark_wood())
        _tube([head_front(side * (.17 + .30 * i / 8), Z(150) + .065 * math.sin(math.pi * i / 8 * .9 + .2), .012) for i in range(9)], .028, grain("#6a3c1a", "#955c2c", 8, 4))
        cz = Z(210); cx = side * .50
        o = ell(head_front(cx, cz, -.015), (.165, .06, .16), light_wood())
        o.rotation_euler.z = side * .55
        base = head_front(cx, cz, .048)
        _tube([Vector((cx + .135 * t * math.cos(t * 17), base.y + side * (.135 * t * math.cos(t * 17)) * .62, cz + .135 * t * math.sin(t * 17))) for t in [i / 60 for i in range(61)]], .010, grain("#8a5426", "#b87c40", 6, 3))
    ell(head_front(0, Z(197), .02), (.072, .07, .062), light_wood())
    _tube([head_front(x, Z(230) + .085 * (x / .22) ** 2, .006) for x in [-.22 + .044 * i for i in range(11)]], .017, dark_wood())
    hat()
    PARENT[0] = None
    return root

AO_TABAN = .85
NO, SCALE, MID, CLOSE, PSCALE, PMID = 8, 3.65, Z(254), Z(140), 2.95, Z(140)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "referans_ortak.py")).read())
