# 10. karakter: kullanıcının gönderdiği altı görünüşlü tasarım (sarıklı, peçeli çöl gezgini).
#   python karakter_10.py <klasör>           karşılaştırma görüntüsü (ön, sağ, arka, sol; kollar açık)
#   python karakter_10.py export <klasör>    oyun modeli k10.glb + dokular + seçim portresi p10.png
# Ölçüler görseldeki pikselden: X=(px-260)/160, Z=(507-py)/160 ; ön = -y.
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "characters.py")).read()
exec(src.split("def face(")[0])   # ortak malzeme ve parça yardımcıları
random.seed(11)
from mathutils import Matrix

def P(px, py, y=0.0): return Vector(((px - 260) / 160, y, (507 - py) / 160))
def Z(py): return (507 - py) / 160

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

LINEN, SAND, SHADE, PALE = "#b3a082", "#a08d70", "#6f5f49", "#d2c2a0"
def weave(c, k=1.0):   # keten dokuma
    key = "keten" + c
    if key not in MATS:
        m = bpy.data.materials.new(key); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = .95
        tc = nt.nodes.new("ShaderNodeTexCoord")
        def noise(sx, sy, sz, scale):
            mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (sx, sy, sz); nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
            n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; nt.links.new(mp.outputs["Vector"], n.inputs["Vector"]); return n.outputs["Fac"]
        add = nt.nodes.new("ShaderNodeMath"); add.operation = "ADD"; nt.links.new(noise(1, 1, 6, 11), add.inputs[0]); nt.links.new(noise(6, 6, 1, 11), add.inputs[1])
        r = nt.nodes.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = .82; r.inputs["From Max"].default_value = 1.18; nt.links.new(add.outputs[0], r.inputs["Value"])
        x = nt.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; nt.links.new(r.outputs["Result"], x.inputs["Factor"]); base = lin(c)
        x.inputs[6].default_value = [v * .72 for v in base[:3]] + [1]; x.inputs[7].default_value = [min(1, v * 1.2) for v in base[:3]] + [1]; nt.links.new(x.outputs[2], b.inputs["Base Color"])
        bu = nt.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .5; bu.inputs["Distance"].default_value = .02; nt.links.new(add.outputs[0], bu.inputs["Height"]); nt.links.new(bu.outputs["Normal"], b.inputs["Normal"])
        MATS[key] = m
    return MATS[key]
def motif(ground, line, cell=.13):   # işleme: üst üste iki kare kafesten geometrik yıldız deseni
    key = "isleme%s%s%s" % (ground, line, cell)
    if key not in MATS:
        m = bpy.data.materials.new(key); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = .9
        tc = nt.nodes.new("ShaderNodeTexCoord"); sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Object"], sep.inputs[0])
        def op(o, a, c=None):
            n = nt.nodes.new("ShaderNodeMath"); n.operation = o
            for i, v in enumerate((a, c)):
                if v is None: continue
                if isinstance(v, (int, float)): n.inputs[i].default_value = v
                else: nt.links.new(v, n.inputs[i])
            return n.outputs[0]
        u = op("ADD", sep.outputs["X"], sep.outputs["Y"]); v = sep.outputs["Z"]
        def cellf(s): return op("ABSOLUTE", op("SUBTRACT", op("FRACT", op("MULTIPLY", s, 1 / cell)), .5))
        fu, fv = cellf(u), cellf(v)
        diamond = op("LESS_THAN", op("ABSOLUTE", op("SUBTRACT", op("ADD", fu, fv), .46)), .085)
        square = op("LESS_THAN", op("ABSOLUTE", op("SUBTRACT", op("MAXIMUM", fu, fv), .24)), .06)
        fac = op("MAXIMUM", diamond, square)
        x = nt.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; nt.links.new(fac, x.inputs["Factor"])
        x.inputs[6].default_value = lin(ground); x.inputs[7].default_value = lin(line); nt.links.new(x.outputs[2], b.inputs["Base Color"])
        bu = nt.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .7; bu.inputs["Distance"].default_value = .02; nt.links.new(fac, bu.inputs["Height"]); nt.links.new(bu.outputs["Normal"], b.inputs["Normal"])
        MATS[key] = m
    return MATS[key]
def leath(): return mat("#6e4430", "felt", .8)
def brass(): return metal("#8f6c34", .4)
def ell(c, r, m, sub=3):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=(3 if sub > 2 else max(1, sub)) if EXPORT else sub + 1, radius=1)
    bmesh.ops.scale(bm, vec=Vector(r), verts=bm.verts); return obj(bm, m, c)

def sheet(grid, m, thick=.025):   # nokta ızgarasından kalınlıklı kumaş
    bm = bmesh.new(); V = [[bm.verts.new(p) for p in row] for row in grid]
    for a, b in zip(V, V[1:]):
        for j in range(len(a) - 1): bm.faces.new([a[j], a[j + 1], b[j + 1], b[j]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = obj(bm, m); s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = thick; s.offset = 0; return o

def rag(i, n, amp):   # yırtık kenar dişleri
    return random.uniform(-amp, amp * .3) + (-amp if i % 3 == 1 else 0)

def panel(a0, a1, z0, z1, r0, r1, m, edge=None, flare=1.0):   # bele asılı etek parçası (a=0 ön)
    n, k = (12, 6) if EXPORT else (28, 12); grid = []
    ends = [rag(i, n, .075) for i in range(n + 1)]
    for t_i in range(k + 1):
        t = t_i / k; row = []
        for i in range(n + 1):
            a = a0 + (a1 - a0) * i / n; z = z0 + (z1 + ends[i] * flare - z0) * t
            rx = r0[0] + (r1[0] - r0[0]) * t; ry = r0[1] + (r1[1] - r0[1]) * t
            wav = 1 + .05 * math.sin(a * 11) * t
            row.append(Vector((rx * wav * math.sin(a), -ry * wav * math.cos(a), z)))
        grid.append(row)
    sheet(grid, m)
    if edge:
        rows = [grid[k - 1], [grid[t][0] for t in range(k + 1)], [grid[t][n] for t in range(k + 1)]]
        for r in rows: _tube([Vector((p.x * 1.035, p.y * 1.035, p.z)) for p in r], .02, edge)

def drape(path, m, seg_w=8):   # sarkan kumaş şeridi: (nokta, yarı genişlik, genişlik yönü)
    pts = []
    for i in range(len(path) - 1):
        (p, w, s), (q, v, r) = path[i], path[i + 1]
        for j in range(3):
            t = j / 3; pts.append((Vector(p).lerp(Vector(q), t), w + (v - w) * t, Vector(s).lerp(Vector(r), t).normalized()))
    pts.append((Vector(path[-1][0]), path[-1][1], Vector(path[-1][2]).normalized()))
    ends = [rag(i, seg_w, .09) for i in range(seg_w + 1)]; grid = []
    for k, (p, w, s) in enumerate(pts):
        row = []
        for i in range(seg_w + 1):
            u = i / seg_w * 2 - 1; n = s.cross(Vector((0, 0, 1))).normalized()
            q = p + s * w * u + n * .025 * math.sin(u * 7 + k)
            if k == len(pts) - 1: q.z += ends[i]
            row.append(q)
        grid.append(row)
    sheet(grid, m)

def wrap(center, rx, ry, tilt_x, tilt_y, r, m, a0=0.0, a1=2 * math.pi, wob=.012):   # sarık/atkı dolaması
    pts = []; n = 40
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n
        p = Vector((rx * math.sin(a), -ry * math.cos(a), 0))
        p.z = tilt_x * math.sin(a) + tilt_y * math.cos(a) + wob * math.sin(a * 3)
        pts.append(Vector(center) + p)
    _tube(pts, r, m)

def build(parent):
    root = empty("gezgin", (0, 0, 0), parent); ROOT[0] = root
    body = empty("gezgin_govde", (0, 0, .95), root); PARENT[0] = body
    TORSO = [(Z(262), .30, .23, 0, 0), (Z(235), .28, .22, 0, 0), (Z(205), .33, .25, 0, 0), (Z(180), .36, .25, 0, 0), (Z(160), .28, .20, 0, 0), (Z(148), .12, .11, 0, 0)]
    lathe(TORSO, motif(SHADE, "#c2b08c", .15))
    for side in (-1, 1): _tube([surf(TORSO, side * (.75 - .06 * i), Z(160 + 10.5 * i), .012) for i in range(10)], .022, weave(PALE))
    # etek: içte uzun, üstte kanatlar
    panel(0, 2 * math.pi, Z(255), Z(408), (.30, .23), (.53, .42), weave(SAND))
    panel(.25, 2.5, Z(258), Z(365), (.325, .25), (.53, .43), motif("#8a785c", "#cbb994", .12), weave(PALE))
    panel(-2.5, -.25, Z(258), Z(378), (.325, .25), (.54, .44), motif("#8a785c", "#cbb994", .12), weave(PALE))
    panel(2.3, 3.98, Z(258), Z(392), (.33, .26), (.55, .45), motif(SHADE, "#b8a684", .14), weave(PALE))
    panel(-.3, .3, Z(258), Z(318), (.355, .275), (.42, .33), motif(SHADE, PALE, .11), weave(PALE), .4)
    # kemer, toka, kese
    for dz in (-.028, .028): wrap((0, 0, Z(256) + dz), .325, .255, 0, 0, .033, leath(), wob=0)
    by = -.285
    _tube([Vector(p) for p in [(-.075, by, Z(246)), (.095, by, Z(246)), (.095, by, Z(267)), (-.075, by, Z(267)), (-.075, by, Z(246))]], .019, brass())
    _tube([Vector((.01, by - .012, Z(246))), Vector((.01, by - .012, Z(267)))], .014, brass())
    px = (219 - 260) / 160
    box((px, -.30, Z(280)), (.25, .13, .27), leath(), .06)
    box((px, -.375, Z(267)), (.27, .045, .13), mat("#7d4e36", "felt", .8), .045)
    torus((px, -.385, Z(288)), .045, .012, brass(), (math.pi / 2, 0, 0)); ball((px, -.40, Z(279)), .022, brass())
    _tube([Vector((px + .12 * math.sin(a), -.402, Z(272) - .085 * math.cos(a) - .02)) for a in [-1.5 + .25 * i for i in range(13)]], .008, weave(PALE))
    # arkadan ve omuzlardan sarkan yırtık örtüler
    for side in (-1, 1):
        drape([((side * .25, .14, Z(150)), .13, (1, 0, 0)), ((side * .36, .25, Z(205)), .17, (1, .3 * side, 0)), ((side * .46, .24, Z(270)), .16, (1, .6 * side, 0)), ((side * .52, .24, Z(345)), .11, (1, .8 * side, 0))], weave(LINEN))
        drape([((side * .30, -.14, Z(160)), .06, (1, 0, 0)), ((side * .36, -.20, Z(210)), .08, (1, -.5 * side, 0)), ((side * .40, -.17, Z(268)), .055, (1, -.7 * side, 0))], weave(SAND))
    drape([((0, .34, Z(105)), .25, (1, 0, 0)), ((0, .37, Z(165)), .30, (1, 0, 0)), ((0, .34, Z(215)), .19, (1, 0, 0)), ((0, .30, Z(252)), .05, (1, 0, 0))], weave(PALE), 10)
    for k, py in enumerate((188, 205)):
        _tube([Vector((.25 * math.sin(a), .385 - .03 * k, Z(py - 42 + 42 * math.cos(a) ** 1))) for a in [-1.45 + .1 * i for i in range(30)]], .03, weave(LINEN if k else PALE))
    # ---- kollar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        z = Z(176)
        arm = empty("gezgin_kol_" + key, (side * .32, 0, z), root); PARENT[0] = arm
        ell((side * .33, 0, z), (.13, .13, .13), weave(SAND), 3)
        limb((side * .33, 0, z), (side * .82, 0, z), .12, .095, weave(SAND))
        for i in range(8):
            x = .40 + .052 * i
            torus((side * x, 0, z), .112 - .002 * i, .024, weave(PALE if i % 2 else LINEN), (0, math.pi / 2 + .12 * (i % 3 - 1), 0))
        limb((side * .80, 0, z), (side * 1.12, 0, z), .125, .10, motif("#6d604e", "#c9bb9c", .085))
        for x, r in ((.80, .128), (.85, .122), (1.07, .108), (1.12, .10)): torus((side * x, 0, z), r, .018, mat("#8d7c60", "clay"), (0, math.pi / 2, 0))
        limb((side * 1.12, 0, z), (side * 1.24, 0, z), .065, .07, weave(SAND))
        ell((side * 1.28, 0, z), (.095, .06, .085), weave(LINEN), 3)
        for dz, ln in ((.056, .12), (.019, .14), (-.019, .135), (-.056, .11)):
            a = Vector((side * 1.33, 0, z + dz)); b = a + Vector((side * ln, 0, 0))
            limb(a, b, .022, .018, weave(LINEN)); ell(b, (.019, .019, .019), weave(LINEN), 2)
        a = Vector((side * 1.27, -.03, z + .05)); b = a + Vector((side * .09, -.02, .07)); limb(a, b, .028, .022, weave(LINEN)); ell(b, (.023, .023, .023), weave(LINEN), 2)
    # ---- bacaklar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        x = side * .185
        leg = empty("gezgin_bacak_" + key, (side * .16, 0, Z(370)), root); PARENT[0] = leg
        limb((side * .15, 0, Z(370)), (x, 0, Z(415)), .12, .15, motif("#75664f", "#a8967a", .12))
        ell((x, 0, Z(422)), (.165, .17, .17), motif("#75664f", "#a8967a", .12), 3)
        limb((x, 0, Z(440)), (x, 0, Z(487)), .12, .125, weave("#8d7a5e"))
        ell((x, -.075, Z(492)), (.14, .22, .09), weave("#8d7a5e"), 3)
        box((x, -.07, Z(501)), (.29, .47, .075), mat("#5f4430", "felt", .8), .065)
        for py, r in ((441, .142), (449, .138), (464, .14), (476, .14)):
            wrap((x, 0, Z(py)), r, r, .02 * (py % 3 - 1), 0, .022, weave(PALE) if py < 455 else leath(), wob=0)
        for dx in (-1, 1): _tube([Vector((x - dx * .12, -.09, Z(466))), Vector((x, -.15, Z(474))), Vector((x + dx * .11, -.16, Z(487)))], .018, leath())
        for py in (445, 470): box((x, -.155, Z(py)), (.075, .03, .06), brass(), .01)
    # ---- baş ----
    head = empty("gezgin_bas", (0, 0, Z(150)), root); PARENT[0] = head
    skin = mat("#c99a74", "felt", .5); hc = Vector((0, 0, Z(86)))
    ell(hc, (.355, .31, .37), skin, 4)
    for side in (-1, 1):
        e = Vector((side * .135, -.292, Z(89)))
        ell(e, (.085, .035, .047), mat("#efe6d8", "gloss"), 3)
        ball(e + Vector((-side * .008, -.027, -.002)), .037, mat("#4a2a12", "gloss"))
        ball(e + Vector((-side * .008, -.057, -.002)), .018, mat("#0c0603", "gloss"))
        ball(e + Vector((-side * .008 + .012, -.073, .012)), .008, mat("#ffffff", "plain"))
        _tube([e + Vector((side * .098 * math.cos(t), -.028, .048 * math.sin(t) + .004)) for t in [math.pi * (.02 + .96 * i / 10) for i in range(11)]], .011, mat("#2a1a10", "clay"))
        _tube([Vector((side * (.055 + .165 * i / 8), -.315 + .045 * (i / 8) ** 2, Z(79) + .028 * math.sin(math.pi * (i / 8) * .8))) for i in range(9)], .014, mat("#4a321f", "yarn"))
    def shell_grid(a_lim, z0, z1, grow, n=20, k=8, dip=0.0):
        grid = []
        for t_i in range(k + 1):
            t = t_i / k; row = []
            for i in range(n + 1):
                a = -a_lim + 2 * a_lim * i / n; z = z0 + (z1 - z0) * t - dip * t * max(0, math.cos(a * 1.6))
                q = max(.0, 1 - ((z - hc.z) / .40) ** 2); rx = max(.19, .355 * math.sqrt(q)) + grow(t); ry = max(.17, .31 * math.sqrt(q)) + grow(t)
                fold = .012 * math.sin(t * 17 + a * 2)
                row.append(Vector(((rx + fold) * math.sin(a), -(ry + fold) * math.cos(a), z)))
            grid.append(row)
        return grid
    sheet(shell_grid(1.9, Z(98), Z(146), lambda t: .03 + .04 * t), weave(LINEN))      # peçe
    _tube(shell_grid(1.5, Z(98), Z(99), lambda t: .045)[0], .018, weave(PALE))
    for side in (-1, 1):   # yanlardaki örtü
        drape([((side * .34, -.02, Z(62)), .09, (0, 1, 0)), ((side * .40, -.04, Z(105)), .12, (.2 * side, 1, 0)), ((side * .36, -.06, Z(148)), .12, (.5 * side, 1, 0)), ((side * .24, -.20, Z(178)), .07, (1, .5 * side, 0))], weave(SAND), 6)
    ell((0, .12, Z(85)), (.37, .28, .36), weave(SAND), 3)
    # boyun atkısı: öne V inen kıvrımlar
    for k, (py, rx, ry, dip) in enumerate(((140, .29, .28, .10), (151, .33, .30, .16), (160, .36, .31, .22))):
        pts = []
        for i in range(41):
            a = 2 * math.pi * i / 40; c = max(0, math.cos(a))
            pts.append(Vector((rx * math.sin(a), -ry * math.cos(a) - .02 * c, Z(py) - dip * c ** 3 + .015 * math.sin(3 * a + k))))
        _tube(pts, .058, weave((PALE, LINEN, SAND)[k]))
    sheet(shell_grid(1.0, Z(142), Z(170), lambda t: .08 - .05 * t, 16, 6, .18), weave(LINEN))
    # sarık
    ell((0, .04, Z(48)), (.40, .38, .24), weave(SAND), 4)
    wrap((0, -.005, Z(70)), .405, .39, .012, .06, .036, motif("#7d6a4e", "#d8c79f", .075), wob=0)     # işlemeli alın bandı
    wrap((0, -.005, Z(65)), .41, .395, .012, .06, .040, motif("#7d6a4e", "#d8c79f", .075), wob=0)
    for k, (py, rx, ry, tx, ty, r, c) in enumerate(((49, .40, .38, .07, .07, .068, PALE), (41, .39, .37, -.09, .05, .075, LINEN), (38, .36, .36, .11, -.02, .068, PALE), (29, .31, .32, -.08, -.05, .065, SAND), (46, .41, .39, -.04, -.10, .06, LINEN))):
        wrap((0, .04, Z(py)), rx, ry, tx, ty, r, weave(c))
    ell((0, .08, Z(30)), (.25, .26, .14), weave(PALE), 3)
    PARENT[0] = None
    return root

AO_TABAN = .65
NO, SCALE, MID, CLOSE, PSCALE, PMID = 10, 3.7, Z(268), Z(110), 2.5, Z(110)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "referans_ortak.py")).read())
