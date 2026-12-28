# 4. karakter: kullanıcının gönderdiği altı görünüşlü tasarım (gözlüklü, sakallı, püsküllü şapkalı cüce).
#   python karakter_04.py <klasör>           karşılaştırma görüntüsü (ön, sağ, arka, sol; kollar açık)
#   python karakter_04.py export <klasör>    oyun modeli k4.glb + dokular + seçim portresi p4.png
# Ölçüler görseldeki pikselden: X=(px-258)/150, Z=(457-py)/150 ; ön = -y.
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "characters.py")).read()
exec(src.split("def face(")[0])   # ortak malzeme ve parça yardımcıları
random.seed(11)
from mathutils import Matrix

def P(px, py, y=0.0): return Vector(((px - 258) / 150, y, (457 - py) / 150))
def Z(py): return (457 - py) / 150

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
def rope(): return mat("#b08152", "yarn")
_tube = tube
def tube(points, r, m):   # oyun modelinde uzun ipler seyreltilir
    if EXPORT and len(points) > 10: points = points[:-1:2] + [points[-1]]
    _tube(points, r, m)

def cone(a, b, r0, m, r1=.001, segs=3 if EXPORT else 4):
    a, b = Vector(a), Vector(b); d = b - a; bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=False, segments=segs, radius1=r0, radius2=r1, depth=d.length)
    bmesh.ops.rotate(bm, matrix=d.to_track_quat("Z", "Y").to_matrix(), verts=bm.verts); return obj(bm, m, (a + b) / 2)

def tweed():
    key = "tuvit"
    if key not in MATS:
        m = bpy.data.materials.new(key); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = .95
        tc = nt.nodes.new("ShaderNodeTexCoord")
        def noise(scale, stretch=(1, 1, 1)):
            mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = stretch; nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
            n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = 1; nt.links.new(mp.outputs["Vector"], n.inputs["Vector"]); return n.outputs["Fac"]
        def ramp(src, lo, hi):
            r = nt.nodes.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = lo; r.inputs["From Max"].default_value = hi; nt.links.new(src, r.inputs["Value"]); return r.outputs["Result"]
        def mix(a, c, fac):
            x = nt.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; nt.links.new(fac, x.inputs["Factor"])
            for i, v in ((6, a), (7, c)):
                if isinstance(v, str): x.inputs[i].default_value = lin(v)
                else: nt.links.new(v, x.inputs[i])
            return x.outputs[2]
        v = nt.nodes.new("ShaderNodeTexVoronoi"); v.inputs["Scale"].default_value = 27; nt.links.new(tc.outputs["Object"], v.inputs["Vector"])   # ilmekler
        col = mix("#23262f", "#4b505d", ramp(noise(24, (1, 1, 2.4)), .42, .6))
        col = mix(col, "#8b8a8c", ramp(noise(42), .6, .68)); col = mix(col, "#8a6248", ramp(noise(34, (1.3, 1.3, 1)), .64, .72))
        col = mix(col, "#171a22", ramp(v.outputs["Distance"], .45, .75)); nt.links.new(col, b.inputs["Base Color"])
        bu = nt.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = 1.0; bu.inputs["Distance"].default_value = .04; bu.invert = True
        nt.links.new(v.outputs["Distance"], bu.inputs["Height"]); nt.links.new(bu.outputs["Normal"], b.inputs["Normal"])
        MATS[key] = m
    return MATS[key]
def skinwood():
    key = "acikahsap"
    if key not in MATS:
        m = bpy.data.materials.new(key); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = .5
        tc = nt.nodes.new("ShaderNodeTexCoord"); w = nt.nodes.new("ShaderNodeTexWave"); w.bands_direction = "X"; w.inputs["Scale"].default_value = 2.4; w.inputs["Distortion"].default_value = 11; w.inputs["Detail"].default_value = 2
        nt.links.new(tc.outputs["Object"], w.inputs["Vector"]); x = nt.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; nt.links.new(w.outputs["Fac"], x.inputs["Factor"])
        x.inputs[6].default_value = lin("#c8905c"); x.inputs[7].default_value = lin("#dfae78"); nt.links.new(x.outputs[2], b.inputs["Base Color"])
        MATS[key] = m
    return MATS[key]
def cream(): return mat("#d9c8a6", "knit", .7)
def hide(): return mat("#5e3823", "felt", 1.3)
def grey(k=0): return mat(("#b9b2a8", "#9d958b", "#d3cec4")[k % 3], "yarn", .6)
def trim(points, r=.022):   # iki renkli burma örgü kenar
    pts = [Vector(p) for p in points]; dense = []
    for a, b in zip(pts, pts[1:]):
        n = max(2, int((b - a).length / .03))
        dense += [a.lerp(b, i / n) for i in range(n)]
    dense.append(pts[-1])
    _tube(pts, r * .7, mat("#8a6a48", "yarn"))
    for i in range(0, len(dense) - 1, 2):
        a, b = dense[i], dense[min(i + 2, len(dense) - 1)]
        d = (b - a); side = d.orthogonal().normalized() * r * .5
        limb(a - side, b + side, r * .55, r * .55, mat("#cdb489", "yarn"))

COAT = [(Z(352), .60, .47, 0, 0), (Z(325), .565, .445, 0, 0), (Z(300), .52, .41, 0, 0), (Z(270), .465, .37, 0, 0), (Z(240), .42, .33, 0, 0),
        (Z(215), .40, .30, 0, 0), (Z(195), .34, .26, 0, 0), (Z(180), .22, .18, 0, 0), (Z(172), .10, .09, 0, 0)]

HATPATH = [((0, .03, Z(119)), .435), ((0, .05, Z(98)), .385), ((.01, .07, Z(76)), .31), ((.04, .10, Z(55)), .245), ((.13, .16, Z(34)), .18),
           ((.28, .25, Z(32)), .135), ((.43, .36, Z(48)), .10), ((.54, .46, Z(72)), .07), ((.60, .52, Z(92)), .05)]

def hat():
    sub = 3 if EXPORT else 7; path = []
    P_ = [(Vector(p), r) for p, r in HATPATH]
    for i in range(len(P_) - 1):
        a, b, c, d = P_[max(i - 1, 0)], P_[i], P_[i + 1], P_[min(i + 2, len(P_) - 1)]
        for k in range(sub):
            t = k / sub
            cr = lambda a_, b_, c_, d_: (b_ * 2 + (c_ - a_) * t + (a_ * 2 - b_ * 5 + c_ * 4 - d_) * t * t + (b_ * 3 - a_ - c_ * 3 + d_) * t ** 3) * .5
            path.append((cr(a[0], b[0], c[0], d[0]), cr(a[1], b[1], c[1], d[1])))
    path.append(P_[-1])
    seg = 36 if EXPORT else 72; bm = bmesh.new(); rings = []
    for i, (p, r) in enumerate(path):
        tan = (path[min(i + 1, len(path) - 1)][0] - path[max(i - 1, 0)][0]).normalized()
        q = Vector((0, 0, 1)).rotation_difference(tan); fold = max(0.0, 1 - i / (sub * 2.2)) ** 2
        ring = []
        for j in range(seg):
            a = 2 * math.pi * j / seg; v = p + q @ Vector((math.cos(a) * r, math.sin(a) * r * .95, 0))
            v.z -= fold * max(0.0, math.sin(a)) * .30      # arka kenar ense'ye iner
            v.z += fold * max(0.0, -math.sin(a)) * .02
            ring.append(bm.verts.new(v))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        for j in range(seg): bm.faces.new([a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]])
    bm.faces.new(rings[-1])
    edge = [v.co.copy() for v in rings[0]]
    obj(bm, tweed())
    _tube(edge + [edge[0]], .036, tweed())
    # püskül
    c = Vector((.63, .54, Z(100))); ball(c, .16, cream())
    for i in range(110 if EXPORT else 260):
        d = Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized()
        ball(c + d * random.uniform(.14, .175), random.uniform(.028, .044), mat(("#e3d3b0", "#cbb891", "#eee2c6")[i % 3], "yarn", .5))
    # işlemeli dal (ön yüz, yana doğru)
    def on_hat(ang, z):
        for (a, ra), (b, rb) in zip(path, path[1:]):
            if a.z <= z <= b.z:
                t = (z - a.z) / max(1e-5, b.z - a.z); p = a.lerp(b, t); r = ra + (rb - ra) * t; break
        else: p, r = path[0]
        return Vector((p.x + (r + .016) * math.sin(ang), p.y - (r * .95 + .016) * math.cos(ang), z))
    for base_ang in (.35, -2.3):
        stem = [on_hat(base_ang - .35 + .5 * t + .12 * math.sin(t * 3), Z(108) + (Z(50) - Z(108)) * t) for t in [i / 10 for i in range(11)]]
        _tube(stem, .011, mat("#d5bd92", "yarn"))
        for i in range(2, 11, 2):
            for side in (-1, 1):
                z = stem[i].z + .045; ang = base_ang - .35 + .5 * i / 10 + .12 * math.sin(i * .3) + side * .2
                p = on_hat(ang, z); d = (p - stem[i])
                mid = stem[i] + d * .65
                o = ball(mid, .045, mat("#a4532f" if (i + side) % 5 == 0 else "#d9c49c", "felt"), (.55, .4, 1.35))
                o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y")

def strands(center, rx, ry, rz, n, length, droop, spread=1.0, front_only=True):
    for i in range(n):
        while True:
            d = Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized()
            if not front_only or d.y < .35: break
        a = Vector((center[0] + d.x * rx * .9, center[1] + d.y * ry * .9, center[2] + d.z * rz * .9))
        t = Vector((d.x * spread, d.y * .5, -droop + d.z * .3)).normalized() * length * random.uniform(.6, 1.2)
        m = grey(random.randrange(3))
        mid = a + t * .55 + Vector((random.uniform(-.02, .02), d.y * .02, random.uniform(-.01, .02)))
        cone(a, mid, .02, m, .013, 3); cone(mid, a + t + Vector((random.uniform(-.03, .03), 0, 0)), .013, m, .002, 3)

def blob(c, m, r):   # sakal dolgusu: az üçgenli elips
    ball(c, .3, m, (r[0] / .3, r[1] / .3, r[2] / .3))

def build(parent):
    root = empty("cuce", (0, 0, 0), parent); ROOT[0] = root
    body = empty("cuce_govde", (0, 0, .95), root); PARENT[0] = body
    lathe(COAT, tweed())
    # iç kazak
    bm = bmesh.new(); N, M = 10, 24; g = []
    for i in range(N + 1):
        row = []
        for j in range(M + 1):
            z = Z(338) + (Z(200) - Z(338)) * j / M; half = .20 - .05 * j / M
            row.append(bm.verts.new(front(COAT, (i / N * 2 - 1) * half, z, .022)))
        g.append(row)
    for i in range(N):
        for j in range(M): bm.faces.new([g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]])
    obj(bm, cream())
    for x in [-.12 + .048 * i for i in range(6)]: _tube([front(COAT, x, Z(py), .028) for py in range(336, 205, -10)], .011, cream())
    for side in (-1, 1): trim([front(COAT, side * (.21 - .06 * j / 14), Z(352 - (352 - 196) * j / 14), .034) for j in range(15)], .03)
    trim([surf(COAT, a, Z(350), .012) for a in [2 * math.pi * i / 72 for i in range(73)]], .032)
    for side in (-1, 1):      # cepler
        x, z = side * .37, Z(298)
        pts = [front(COAT, x + u, z + w, .045) for u, w in [(-.14, .13), (.14, .13), (.14, -.12), (.08, -.16), (-.08, -.16), (-.14, -.12), (-.14, .13)]]
        bm = bmesh.new(); bm.faces.new([bm.verts.new(p) for p in pts[:-1]]); o = obj(bm, tweed(), smooth=False); s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = .05; s.offset = 0
        trim(pts, .018)
        trim([front(COAT, x + u, z + .05, .075) for u in (-.14, 0, .14)], .016)
        k = front(COAT, x, z + .03, .1); ball(k, .048, skinwood(), (1, .5, 1))
        for dx in (-.012, .012): ball(k + Vector((dx, -.025, 0)), .008, thread())
    # arka dikiş ve omuz yakası
    spine = [surf(COAT, math.pi, Z(py), .014) for py in range(345, 200, -12)]
    _tube(spine, .009, mat("#b9925f", "yarn"))
    for p in spine[::1]: _tube([p + Vector((-.04, 0, .025)), p + Vector((0, .006, -.012)), p + Vector((.04, 0, .025))], .009, mat("#b9925f", "yarn"))
    bm = bmesh.new(); seg = 56; rows = []
    for py, rx, ry in [(174, .20, .18), (188, .36, .29), (204, .43, .33)]:
        rows.append([bm.verts.new((rx * math.sin(2 * math.pi * j / seg), -ry * math.cos(2 * math.pi * j / seg), Z(py) - (.04 * max(0, -math.cos(2 * math.pi * j / seg)) if py == 204 else 0))) for j in range(seg)])
    for a, b in zip(rows, rows[1:]):
        for j in range(seg): bm.faces.new([a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]])
    edge = [v.co.copy() for v in rows[-1]]
    o = obj(bm, tweed()); s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = .03; s.offset = 0
    trim(edge + [edge[0]], .018)
    # ---- kollar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        arm = empty("cuce_kol_" + key, (side * .32, 0, Z(208)), root); PARENT[0] = arm
        z = Z(208)
        limb((side * .30, 0, z), (side * .80, 0, z), .13, .105, tweed())
        limb((side * .82, 0, z), (side * .91, 0, z), .112, .112, cream())
        for x in (.80, .93): torus((side * x, 0, z), .1, .026, cream(), (0, math.pi / 2, 0))
        ball((side * 1.03, 0, z), .1, skinwood(), (1.2, .7, 1.05))
        for dz, ang, ln in [(.073, .3, .15), (.025, .09, .18), (-.025, -.1, .175), (-.073, -.3, .14)]:
            p = Vector((side * 1.09, 0, z + dz)); d = Vector((side * math.cos(ang), 0, math.sin(ang)))
            limb(p, p + d * ln, .032, .026, skinwood())
        limb((side * 1.0, -.01, z + .06), (side * 1.07, -.03, z + .19), .038, .029, skinwood())
    # ---- bacaklar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        x = side * .19
        leg = empty("cuce_bacak_" + key, (side * .17, 0, Z(335)), root); PARENT[0] = leg
        sock = mat("#8d7d62", "knit")
        limb((side * .17, 0, Z(330)), (x, 0, Z(398)), .09, .082, sock)
        limb((x, 0, Z(399)), (x, 0, Z(434)), .12, .13, hide())
        trim([Vector((x + .128 * math.sin(a), -.128 * math.cos(a), Z(394))) for a in [2 * math.pi * i / 24 for i in range(25)]], .022)
        ball((x, -.09, Z(440)), .155, hide(), (1.05, 1.45, .7))
        box((x, -.08, Z(452)), (.34, .50, .075), mat("#3b2316", "felt", .7), .06)
        trim([Vector((x + .17 * math.sin(a), -.08 - .255 * math.cos(a), Z(447))) for a in [2 * math.pi * i / 28 for i in range(29)]], .018)
        for k, (yy, zz) in enumerate([(-.20, 425), (-.17, 413), (-.13, 402)]):
            _tube([Vector((x - .09, yy + .03, Z(zz))), Vector((x + .09, yy - .02, Z(zz - 9)))], .016, rope())
            _tube([Vector((x + .09, yy + .03, Z(zz))), Vector((x - .09, yy - .02, Z(zz - 9)))], .016, rope())
        knot = Vector((x, -.15, Z(394))); ball(knot, .03, rope())
        for dx in (-1, 1):
            _tube([knot, knot + Vector((dx * .08, -.03, .035)), knot + Vector((dx * .11, -.035, -.005)), knot], .015, rope())
            _tube([knot, knot + Vector((dx * .05, -.06, -.08))], .014, rope())
    # ---- baş ----
    head = empty("cuce_bas", (0, 0, Z(176)), root); PARENT[0] = head
    ball((0, .0, Z(140)), .35, skinwood(), (1.0, .95, 1.02))
    for side in (-1, 1):
        a = Vector((side * .32, .0, Z(150))); b = Vector((side * .66, .03, Z(124)))
        o = cone(a, b, .125, skinwood(), .006, 20); ball(a, .12, skinwood(), (1, .55, 1))
        cone(a + Vector((side * .06, -.06, .02)), a.lerp(b, .72) + Vector((0, -.045, 0)), .06, mat("#b8784c", "clay"), .004, 12)
        e = Vector((side * .14, -.325, Z(133))); ball(e, .038, mat("#2a160c", "gloss"), (1, .7, 1.1)); ball(e + Vector((.012, -.035, .016)), .01, mat("#ffffff", "plain"))
        for i in range(26 if EXPORT else 60):   # kaşlar
            t = random.random(); p = Vector((side * (.06 + .17 * t), -.34 + .05 * t * t, Z(119) - .02 * t))
            cone(p, p + Vector((side * .07, -.01, -.025 + random.uniform(-.015, .02))), .012, grey(i), .002, 3)
        g = Vector((side * .165, -.45, Z(134))); torus(g, .115, .011, metal("#6a4f2a", .35), (math.pi / 2, 0, 0))
        _tube([g + Vector((side * .115, 0, 0)), Vector((side * .36, -.2, Z(134))), Vector((side * .40, .02, Z(138)))], .01, metal("#6a4f2a", .35))
    _tube([Vector((-.05, -.45, Z(130))), Vector((0, -.485, Z(127))), Vector((.05, -.45, Z(130)))], .01, metal("#6a4f2a", .35))
    ball((0, -.54, Z(150)), .135, skinwood(), (1.05, 1.0, .98))
    # sakal ve bıyık
    for c, r in [((0, -.20, Z(182)), (.36, .24, .18)), ((0, -.29, Z(208)), (.27, .17, .19)), ((0, -.34, Z(235)), (.15, .11, .15))]:
        blob(c, grey(1), r)
        strands(c, r[0], r[1], r[2], 150 if EXPORT else 650, .17, .9, .55)
    strands((0, -.36, Z(248)), .08, .07, .08, 40 if EXPORT else 140, .13, 1.0, .3)
    for side in (-1, 1):
        blob((side * .15, -.42, Z(167)), grey(0), (.16, .08, .07))
        strands((side * .14, -.42, Z(166)), .14, .08, .055, 80 if EXPORT else 260, .17, .45, 1.6 if side > 0 else 1.6)
        blob((side * .30, -.10, Z(165)), grey(1), (.12, .16, .16))
        strands((side * .30, -.10, Z(165)), .12, .16, .16, 45 if EXPORT else 160, .15, .8, .8, False)
    blob((0, .20, Z(168)), grey(1), (.30, .16, .14))
    for i in range(90 if EXPORT else 300):   # ense saçı
        a = random.uniform(-1.6, 1.6); p = Vector((.31 * math.sin(a), .06 + .29 * math.cos(a), Z(random.uniform(155, 175))))
        cone(p, p + Vector((math.sin(a) * .05, math.cos(a) * .05, -random.uniform(.07, .13))), .018, grey(i), .002, 3)
    hat()
    PARENT[0] = None
    return root

NO, SCALE, MID, CLOSE, PSCALE, PMID = 4, 3.41, Z(233), Z(140), 2.3, Z(135)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "referans_ortak.py")).read())
