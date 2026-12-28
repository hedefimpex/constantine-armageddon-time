# 3. karakter: kullanıcının gönderdiği altı görünüşlü tasarım (Sparta miğferli savaşçı kız).
#   python karakter_03.py <klasör>           karşılaştırma görüntüsü (ön, sağ, arka, sol; kollar açık)
#   python karakter_03.py export <klasör>    oyun modeli k3.glb + dokular + seçim portresi p3.png
# Ölçüler görseldeki pikselden: X=(px-260)/150, Z=(456-py)/150 ; ön = -y.
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "characters.py")).read()
exec(src.split("def face(")[0])   # ortak malzeme ve parça yardımcıları
random.seed(11)
from mathutils import Matrix

def P(px, py, y=0.0): return Vector(((px - 260) / 150, y, (456 - py) / 150))
def Z(py): return (456 - py) / 150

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
def iron(): return speckle("demir", "#6f6c69", "#979390", "#8a6248", .48, .7)
def hide(): return speckle("deri", "#4a2a1a", "#70452a", "#2c1710", .62, 0.0)
def rope(): return mat("#b08152", "yarn")
def wine(): return mat("#8e4248", "knit", .9)
def red(k=0): return mat(("#9c3a26", "#7c2a1c", "#b5492c")[k % 3], "felt", .8)

_tube = tube
def tube(points, r, m):   # oyun modelinde uzun ipler seyreltilir
    if EXPORT and len(points) > 10: points = points[:-1:2] + [points[-1]]
    _tube(points, r, m)

def cone(a, b, r0, m, r1=.001, segs=3 if EXPORT else 4):
    a, b = Vector(a), Vector(b); d = b - a; bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=False, segments=segs, radius1=r0, radius2=r1, depth=d.length)
    bmesh.ops.rotate(bm, matrix=d.to_track_quat("Z", "Y").to_matrix(), verts=bm.verts); return obj(bm, m, (a + b) / 2)

def fray(prof, z, n, length, color):   # saçaklı kenar
    for i in range(n):
        a = 2 * math.pi * i / n + random.uniform(-.04, .04); p = surf(prof, a, z, .005)
        cone(p, p + Vector((math.sin(a) * .02, -math.cos(a) * .02, -length * random.uniform(.6, 1.25))), .012, mat(color, "yarn"), .004)

TORSO = [(Z(302), .35, .27, 0, 0), (Z(290), .30, .24, 0, 0), (Z(272), .215, .18, 0, 0), (Z(252), .165, .145, 0, 0), (Z(232), .185, .155, 0, 0),
         (Z(208), .235, .17, 0, 0), (Z(190), .27, .165, 0, 0), (Z(178), .19, .13, 0, 0), (Z(170), .09, .08, 0, 0)]
HELM = [(Z(178), .262, .29), (Z(166), .285, .312), (Z(150), .30, .325), (Z(128), .312, .338), (Z(108), .308, .332), (Z(92), .275, .295), (Z(80), .215, .23), (Z(72), .12, .13), (Z(69), .02, .02)]

def helm_r(z):
    if z <= HELM[0][0]: return HELM[0][1], HELM[0][2]
    for a, b in zip(HELM, HELM[1:]):
        if a[0] <= z <= b[0]:
            t = (z - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t
    return HELM[-1][1], HELM[-1][2]
def helm_pt(x, z, off=.0, back=False):
    rx, ry = helm_r(z); s = math.sqrt(max(0, 1 - (x / rx) ** 2)); return Vector((x, (ry * s + off) * (1 if back else -1), z))

def opening(x, z):   # miğferin T biçimli açıklığı (görsel pikseli)
    px, py = x * 150, 456 - z * 150
    if 5.5 < abs(px) < 33:
        top = 119 + max(0, abs(px) - 24) * .5; bottom = 135 - max(0, abs(px) - 10) * .25
        return top < py < bottom
    return abs(px) <= 6.5 and 128 < py < 185
def lower_edge(a):   # alt kenar (0 = ön, pi = arka)
    c = math.cos(a)
    front_, side_, back_ = 176, 154, 162
    if c > 0: t = min(1.0, c / .75); return Z(side_ + (front_ - side_) * t)
    t = min(1.0, -c / .8); return Z(side_ + (back_ - side_) * t)

def helmet():
    seg, rows = (64, 36) if EXPORT else (192, 110)
    z0, z1 = Z(178), Z(69); bm = bmesh.new(); grid = []
    for i in range(rows + 1):
        z = z0 + (z1 - z0) * i / rows; rx, ry = helm_r(z)
        grid.append([bm.verts.new((rx * math.sin(2 * math.pi * j / seg), -ry * math.cos(2 * math.pi * j / seg), z)) for j in range(seg)])
    for i in range(rows):
        for j in range(seg):
            f = [grid[i][j], grid[i][(j + 1) % seg], grid[i + 1][(j + 1) % seg], grid[i + 1][j]]
            c = sum((v.co for v in f), Vector()) / 4; a = 2 * math.pi * (j + .5) / seg
            if c.z < lower_edge(a) or (c.y < 0 and opening(c.x, c.z)): continue
            bm.faces.new(f)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context="VERTS")
    o = obj(bm, iron()); s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = .028; s.offset = 0
    # kenar pervazları
    n = 64; tube([Vector((helm_r(lower_edge(a))[0] * math.sin(a), -helm_r(lower_edge(a))[1] * math.cos(a), lower_edge(a))) for a in [2 * math.pi * (i + .0) / n for i in range(n + 1)] if abs(math.sin(a)) > .06 or math.cos(a) < 0], .014, iron())
    for sx in (-1, 1):
        outline = [(5.5, 122), (14, 119), (24, 119), (33, 124), (33, 129), (24, 131.5), (12, 134.5), (7, 137)]
        tube([helm_pt(sx * px / 150, Z(py), .012) for px, py in outline], .013, iron())
        tube([helm_pt(sx * 7 / 150, Z(py), .012) for py in (137, 148, 160, 174)], .013, iron())
        tube([helm_pt(sx * px / 150, Z(py), .016) for px, py in [(3, 116), (18, 110), (34, 111), (41, 118)]], .013, iron())
    tube([helm_pt(0, Z(py), .012) for py in (72, 85, 100, 115, 124)], .022, iron())
    tube([helm_pt(0, Z(py), .012, True) for py in (72, 85, 100, 120, 140, 160)], .022, iron())
    for py in (82, 100, 120, 140, 155): ball(helm_pt(0, Z(py), .035, True), .014, metal("#9a7a4e", .4))

def crest():
    cz = Z(116)
    def arc(th, r): return Vector((0, math.sin(th) * r, cz + math.cos(th) * r))
    t0, t1 = math.radians(-42), math.radians(118)
    band = [arc(t0 + (t1 - t0) * i / 24, .345) for i in range(25)]
    for x in (-.045, .045): tube([p + Vector((x, 0, 0)) for p in band], .022, iron())
    tube(band, .045, iron())
    for i in range(1, 24, 3):
        for x in (-.062, .062): ball(band[i] + Vector((x, 0, 0)), .012, metal("#9a7a4e", .4))
    N = 520 if EXPORT else 1500
    for i in range(N):
        t = random.uniform(t0 - .08, t1 + .12); w = random.triangular(-1, 1, 0)
        length = random.uniform(.30, .37) * (1.0 - .25 * w * w)
        if t > math.radians(95): length *= 1.0 - (t - math.radians(95)) * .25
        a = arc(t + random.uniform(-.03, .03), .35) + Vector((w * .09, 0, 0))
        b = arc(t + random.uniform(-.06, .06) + .06, .35 + length) + Vector((w * .3 + random.uniform(-.02, .02), 0, 0))
        cone(a, b, .024 if EXPORT else .013, red(random.randrange(3)), .003)
    for i in range(3, 25):   # içi dolu görünsün
        t = t0 + (t1 - t0) * i / 25; ball(arc(t, .45), .085, red(1), (1.35, 1, 1))

def strip(ang, color_m, long):
    top, bot = Z(294), Z(358 if long else 350); half = .108
    pts = [(-half, top), (half, top), (half * 1.04, bot + .04), (0, bot), (-half * 1.04, bot + .04)]
    bm = bmesh.new(); vs = []
    for u, z in pts:
        t = (top - z) / (top - bot); r = .285 + .09 * t
        a = ang + u / r
        vs.append(bm.verts.new((r * 1.04 * math.sin(a), -r * .85 * math.cos(a), z)))
    bm.faces.new(vs)
    o = obj(bm, color_m, smooth=False); s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = .024; s.offset = 0
    edge = [v for v in [(u, z) for u, z in pts]] ; path = []
    for u, z in edge + [edge[0]]:
        r = .285 + .09 * (top - z) / (top - bot); a = ang + u / r
        path.append(Vector(((r + .016) * 1.04 * math.sin(a), -(r + .016) * .85 * math.cos(a), z)))
    tube(path, .008, rope() if color_m != wine() else mat("#a95f62", "yarn"))

def braid3(side):
    path = [Vector((side * .22, -.14, Z(158))), Vector((side * .27, -.22, Z(175))), Vector((side * .30, -.235, Z(192))), Vector((side * .34, -.22, Z(205)))]
    for k, (a, b) in enumerate(zip(path, path[1:])):
        for i in range(3):
            p = a.lerp(b, i / 3); off = .024 if (i + k) % 2 else -.024
            ball(p + Vector((off, 0, 0)), .062 - k * .007, mat("#8e3a26", "yarn"), (1, .9, 1.15))
    tie = path[-1] + Vector((side * .008, 0, -.035))
    torus(tie, .035, .018, mat("#c99a4a", "yarn"))
    for i in range(34):
        a = random.uniform(0, 6.28); r = random.uniform(0, .03)
        p = tie + Vector((math.cos(a) * r, math.sin(a) * r, -.01)); cone(p, p + Vector((side * .03 + math.cos(a) * r, math.sin(a) * r, -random.uniform(.11, .17))), .011, red(i), .004)

def build(parent):
    root = empty("savasci", (0, 0, 0), parent); ROOT[0] = root
    body = empty("savasci_govde", (0, 0, .95), root); PARENT[0] = body
    lathe(TORSO, burlap())
    fray(TORSO, Z(301), 70, .05, "#e3cda6")
    for x in (-.13, .13):                                   # ön dikişler
        for py in range(268, 298, 9):
            p = front(TORSO, x, Z(py), .014); tube([p + Vector((-.022, 0, .022)), p + Vector((.022, 0, -.022))], .008, thread()); tube([p + Vector((-.022, 0, -.022)), p + Vector((.022, 0, .022))], .008, thread())
    for side in (-1, 1): seam([surf(TORSO, side * 1.45, Z(py), .012) for py in (272, 285, 298)], .04, .06)
    for i, (py, tilt) in enumerate([(243, .05), (250, -.09), (258, .11), (263, -.03)]):     # ip kuşak
        _, rx, ry, cx, cy = at(TORSO, Z(py))
        pts = [Vector(((rx + .022) * math.sin(a), -(ry + .022) * math.cos(a), Z(py) + math.sin(a) * tilt * .5)) for a in [2 * math.pi * k / 40 for k in range(41)]]
        tube(pts, .02, rope())
    k = front(TORSO, -.09, Z(256), .05); ball(k, .045, rope(), (1.2, .8, 1))
    for dx in (-.03, .035): tube([k, k + Vector((dx, -.02, -.1)), k + Vector((dx * 1.8, -.03, -.19))], .017, rope())
    for i in range(14):   # etek şeritleri
        a = 2 * math.pi * i / 14
        strip(a, wine() if i % 2 == 0 else hide(), i % 2 == 0)
    ball((0, 0, Z(300)), .22, burlap(), (1.05, .85, .5))
    # boyun atkısı (önde ve arkada üçgen)
    bm = bmesh.new(); seg = 64; grid = []
    for k, (py, rx, ry) in enumerate([(164, .11, .11), (175, .19, .17), (184, .25, .195), (192, .265, .205)]):
        row = []
        for j in range(seg):
            a = 2 * math.pi * j / seg; drop = 0.0
            if k >= 2: drop = (abs(math.cos(a)) ** 5) * (.07 if k == 2 else .17)
            z = Z(py) - drop; extra = max(0.0, at(TORSO, z)[2] + .025 - ry) * abs(math.cos(a))
            row.append(bm.verts.new((rx * math.sin(a), -(ry + extra) * math.cos(a), z)))
        grid.append(row)
    for a, b in zip(grid, grid[1:]):
        for j in range(seg): bm.faces.new([a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]])
    o = obj(bm, wine()); s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = .022; s.offset = 0
    tube([v for v in [Vector((.268 * math.sin(a), -(.205 + max(0, at(TORSO, Z(192) - abs(math.cos(a)) ** 5 * .17)[2] + .025 - .205) * abs(math.cos(a)) + .006) * math.cos(a), Z(192) - abs(math.cos(a)) ** 5 * .17)) for a in [2 * math.pi * i / 64 for i in range(65)]]], .011, mat("#a95f62", "yarn"))
    # kollar (T duruşu)
    skin = burlap("#c9a478")
    for side, key in ((-1, "sol"), (1, "sag")):
        arm = empty("savasci_kol_" + key, (side * .27, 0, Z(193)), root); PARENT[0] = arm
        z = Z(193)
        limb((side * .24, 0, z), (side * .66, 0, z), .1, .088, burlap())
        for i in range(46):
            a = 2 * math.pi * i / 46; p = Vector((side * .665, math.cos(a) * .09, z + math.sin(a) * .09))
            cone(p, p + Vector((side * random.uniform(.03, .065), math.cos(a) * .025, math.sin(a) * .025)), .012, mat("#e3cda6", "yarn"), .004)
        torus((side * .665, 0, z), .085, .026, burlap(), (0, math.pi / 2, 0))
        limb((side * .70, 0, z), (side * 1.02, 0, z), .082, .07, hide())
        for x in (.71, 1.01): torus((side * x, 0, z), .083 if x < .8 else .074, .017, rope(), (0, math.pi / 2, 0))
        for d in (1, -1):
            tube([Vector((side * (.72 + .29 * t), -(.086 - .012 * t) * math.cos(d * t * 9.4), z + (.086 - .012 * t) * math.sin(d * t * 9.4))) for t in [i / 40 for i in range(41)]], .012, rope())
        ball((side * 1.1, 0, z), .075, skin, (1.15, .75, 1.0))
        for dz, ang, ln in [(.052, .28, .13), (.018, .08, .15), (-.018, -.1, .145), (-.052, -.3, .115)]:
            p = Vector((side * 1.15, 0, z + dz)); d = Vector((side * math.cos(ang), 0, math.sin(ang)))
            limb(p, p + d * ln, .023, .019, skin)
        limb((side * 1.08, -.01, z + .045), (side * 1.13, -.02, z + .14), .027, .021, skin)
    # bacaklar ve çizmeler
    for side, key in ((-1, "sol"), (1, "sag")):
        x = side * .19
        leg = empty("savasci_bacak_" + key, (side * .15, 0, Z(330)), root); PARENT[0] = leg
        limb((side * .14, 0, Z(322)), (x, 0, Z(384)), .1, .085, burlap())
        limb((x, 0, Z(384)), (x, 0, Z(438)), .112, .102, hide())
        torus((x, 0, Z(381)), .11, .028, hide()); torus((x, 0, Z(385)), .122, .012, rope())
        for d in (1, -1):
            tube([Vector((x + .122 * math.sin(d * t * 11), -.122 * math.cos(d * t * 11), Z(388) - (Z(388) - Z(436)) * t)) for t in [i / 48 for i in range(49)]], .015, rope())
        ball((x, -.07, Z(442)), .125, hide(), (1.05, 1.45, .68))
        for yy, r in [(-.1, .128), (-.18, .105)]:
            tube([Vector((x + r * math.cos(a), yy, Z(442) + r * .72 * math.sin(a))) for a in [math.pi * i / 12 for i in range(13)]], .017, rope())
        box((x, -.07, Z(452.5)), (.28, .45, .05), speckle("taban", "#8a5a34", "#a8764a", "#5a361e", .8, 0.0), .045)
        torus((x, -.07, Z(449)), .14, .016, rope(), s=(1, 1.6, 1))
    # baş: miğfer içi karanlık, örgüler, tuğ
    head = empty("savasci_bas", (0, 0, Z(166)), root); PARENT[0] = head
    d = mat("#0c0807", "plain"); d.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0.0
    ball((0, .01, Z(128)), .25, d, (1.0, 1.05, 1.25))
    limb((0, 0, Z(176)), (0, 0, Z(160)), .075, .075, skin)
    helmet(); crest()
    for side in (-1, 1): braid3(side)
    PARENT[0] = None
    return root

NO, SCALE, MID, CLOSE, PSCALE, PMID = 3, 3.41, Z(233), Z(140), 2.3, Z(135)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "referans_ortak.py")).read())
