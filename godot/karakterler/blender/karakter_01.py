# 1. karakter: kullanıcının gönderdiği altı görünüşlü tasarım (çuval bezi, pirinç gözler, bakır eller, sırt çantası).
#   python karakter_01.py <klasör>           karşılaştırma görüntüsü (ön, sağ, arka, sol; kollar açık)
#   python karakter_01.py export <klasör>    oyun modeli k1.glb + dokular + seçim portresi p1.png
# Ölçüler görseldeki pikselden: X=(px-269)/150, Z=(457-py)/150 ; ön = -y.
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "characters.py")).read()
exec(src.split("def face(")[0])   # ortak malzeme ve parça yardımcıları
random.seed(11)
from mathutils import Matrix

def P(px, py, y=0.0): return Vector(((px - 269) / 150, y, (457 - py) / 150))
def Z(py): return (457 - py) / 150

BURLAP = "#cfa971"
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

def patch(prof, x, z, w, h, color):
    bm = bmesh.new(); N = 6; g = [[bm.verts.new(front(prof, x + (i / N - .5) * w + random.uniform(-.008, .008), z + (j / N - .5) * h, .022)) for j in range(N + 1)] for i in range(N + 1)]
    for i in range(N):
        for j in range(N): bm.faces.new([g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]])
    obj(bm, burlap(color))
    c = [front(prof, x + sx * w / 2, z + sz * h / 2, .03) for sx, sz in [(-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1)]]
    stitches(c, thread(), .07, .06)

HEAD = [(Z(160), .10, .09, 0, -.02), (Z(154), .19, .18, 0, -.02), (Z(143), .27, .26, 0, -.02), (Z(125), .31, .31, 0, -.02), (Z(105), .30, .30, 0, -.02),
        (Z(85), .255, .25, -.02, -.01), (Z(65), .19, .185, -.03, 0), (Z(47), .13, .125, -.05, .01), (Z(33), .095, .09, -.09, .02), (Z(22), .07, .07, -.15, .02)]
BODY = [(Z(358), .10, .09, 0, .0), (Z(348), .25, .22, 0, 0), (Z(330), .37, .31, 0, -.01), (Z(308), .41, .34, 0, -.02), (Z(285), .39, .325, 0, -.02),
        (Z(262), .32, .28, 0, -.01), (Z(238), .26, .24, 0, 0), (Z(210), .23, .21, 0, .01), (Z(188), .18, .16, 0, .01), (Z(174), .09, .08, 0, 0)]

def build(parent):
    root = empty("cuval", (0, 0, 0), parent); ROOT[0] = root
    # ---- gövde ----
    body = empty("cuval_govde", (0, 0, .95), root); PARENT[0] = body
    lathe(BODY, burlap())
    for ang in (0.0, math.pi):
        seam([surf(BODY, ang, Z(py), .012) for py in (344, 325, 305) + ((290,) if ang else ())], .06)
    if True: seam([surf(BODY, math.pi, Z(py), .012) for py in (290, 265, 240, 215)], .05)
    for py in (258, 270, 282, 294):     # çapraz bağcık
        a, b, c, d = front(BODY, -.065, Z(py - 6), .03), front(BODY, .065, Z(py + 6), .03), front(BODY, .065, Z(py - 6), .03), front(BODY, -.065, Z(py + 6), .03)
        tube([a, b], .016, thread()); tube([c, d], .016, thread())
    patch(BODY, -.27, Z(299), .22, .24, "#a4532f"); patch(BODY, .30, Z(312), .15, .2, "#b98b58")
    # dişli arma
    g = front(BODY, 0, Z(238), .05)
    torus(g, .105, .028, brass(), (math.pi / 2, 0, 0)); ball(g, .034, brass())
    for i in range(6):
        a = i * math.pi / 3; e = g + Vector((math.cos(a) * .095, 0, math.sin(a) * .095)); tube([g, e], .015, brass())
    for i in range(10):
        a = i * math.pi / 5; box(g + Vector((math.cos(a) * .138, .01, math.sin(a) * .138)), (.035, .04, .035), brass(), .008, (0, -a, 0))
    ball(front(BODY, 0, Z(216), .04), .03, copper()); tube([g + Vector((0, 0, .14)), front(BODY, 0, Z(216), .05)], .014, brass())
    # çapraz kayış ve arka kayış
    pts = [surf(BODY, -.95 + 1.9 * t, Z(200 + 82 * t), .03) for t in [i / 10 for i in range(11)]]
    tube(pts, .026, leather())
    for side in (-1, 1): tube([surf(BODY, side * (.95 + i * .28), Z(282 - (282 - 205) * i / 5) if side > 0 else Z(200 + 10 * i), .028) for i in range(6)], .024, leather())
    # yeşil keçe pelerin yaka (dişli kenar)
    bm = bmesh.new(); seg = 56; rows = []
    for k, (py, rx, ry) in enumerate([(174, .13, .12), (186, .27, .23), (198, .37, .30), (212, .43, .34)]):
        row = []
        for j in range(seg):
            a = 2 * math.pi * j / seg; drop = 0.0
            if k == 3:
                drop = (.07 if j % 4 == 0 else .0 if j % 4 == 2 else .035) + max(0, math.cos(a)) ** 6 * .09
            squash = 1.0 - .12 * abs(math.sin(a)) ** 8
            row.append(bm.verts.new((rx * math.sin(a) * squash, .01 - ry * math.cos(a), Z(py) - drop)))
        rows.append(row)
    for a, b in zip(rows, rows[1:]):
        for j in range(seg): bm.faces.new([a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]])
    cape = obj(bm, mat("#6f7440", "felt", 1.2), smooth=True); s = cape.modifiers.new("s", "SOLIDIFY"); s.thickness = .022; s.offset = 0
    for j in range(0, seg, 4):
        a = 2 * math.pi * (j + 2) / seg; p = Vector((.395 * math.sin(a), .01 - .33 * math.cos(a), Z(209)))
        tube([p + Vector((-.025, 0, -.02)), p + Vector((.025, 0, .02))], .008, mat("#c9a860", "yarn")); tube([p + Vector((-.025, 0, .02)), p + Vector((.025, 0, -.02))], .008, mat("#c9a860", "yarn"))
    cl = Vector((-.04, -.30, Z(190))); torus(cl, .05, .018, brass(), (math.radians(70), 0, 0)); ball(cl, .035, brass(), (1, .6, 1))
    # ---- sırt çantası ve rulo ----
    box((0, .40, Z(242)), (.72, .30, .60), leather(), .09)
    box((0, .565, Z(228)), (.62, .06, .36), leather(), .04)                 # kapak
    for side in (-1, 1):
        box((side * .41, .38, Z(250)), (.13, .24, .40), leather(), .05)      # yan cep
        x = side * .18
        box((x, .60, Z(245)), (.07, .03, .50), mat("#8a5a30", "felt", .7), .012)
        for dz in (0.0, -.2):
            torus((x, .625, Z(228) + dz), .048, .013, brass(), (math.pi / 2, 0, 0), (1, 1.25, 1))
        ball((side * .48, .38, Z(235)), .022, brass()); ball((side * .48, .38, Z(268)), .022, brass())
    zr = Z(177); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=36, radius1=.15, radius2=.15, depth=.84)
    bmesh.ops.rotate(bm, matrix=Matrix.Rotation(math.pi / 2, 3, "Y"), verts=bm.verts); obj(bm, burlap("#bf9d70"), (0, .40, zr), False)
    for side in (-1, 1):
        torus((side * .25, .40, zr), .155, .022, leather(), (0, math.pi / 2, 0))
        sp = []
        for i in range(60):
            a = i * .33; r = .02 + .122 * i / 60; sp.append((side * .428, .40 + r * math.cos(a), zr + r * math.sin(a)))
        tube(sp, .009, thread())
        tube([(side * .25, .30, zr - .1), (side * .24, .22, Z(215))], .025, leather())
    # boyun yayı
    for i in range(5): torus((0, -.01, Z(175) + i * .027), .075, .016, metal("#8a6a3a", .35))
    # ---- kollar (T duruşu) ve mekanik eller ----
    for side, key in ((-1, "sol"), (1, "sag")):
        arm = empty("cuval_kol_" + key, (side * .26, 0, Z(196)), root); PARENT[0] = arm
        z = Z(196)
        limb((side * .24, 0, z), (side * .96, 0, z), .062, .055, burlap())
        for i in range(5): torus((side * (.36 + i * .14), 0, z), .061, .005, mat("#8a6b42", "yarn"), (0, math.pi / 2, 0))
        torus((side * .97, 0, z), .062, .025, brass(), (0, math.pi / 2, 0)); torus((side * 1.02, 0, z), .05, .02, copper(), (0, math.pi / 2, 0))
        box((side * 1.14, 0, z), (.17, .085, .19), copper(), .045)
        for p in [(1.1, .05), (1.18, -.05), (1.14, 0)]: ball((side * p[0], -.05, z + p[1]), .016, brass())
        for dz, ang, ln in [(.072, .34, .24), (.026, .1, .28), (-.022, -.08, .27), (-.068, -.3, .22)]:   # dört parmak
            p = Vector((side * 1.22, 0, z + dz)); d = Vector((side * math.cos(ang), 0, math.sin(ang)))
            for k in range(3):
                q = p + d * ln / 3; limb(p, q - d * .012, .031 - k * .002, .027 - k * .002, copper()); ball(q, .026 - k * .0015, brass()); p = q
        p = Vector((side * 1.11, -.01, z - .1)); d = Vector((side * .55, 0, -.83))
        for k in range(2):
            q = p + d * .08; limb(p, q, .035 - k * .003, .03 - k * .003, copper()); ball(q, .027, brass()); p = q
    # ---- bacaklar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        x = side * .215
        leg = empty("cuval_bacak_" + key, (side * .2, 0, Z(350)), root); PARENT[0] = leg
        lathe([(Z(402), .055, .055, x, 0), (Z(396), .08, .08, x, 0), (Z(385), .083, .085, x, 0), (Z(372), .105, .105, x * .98, 0), (Z(355), .15, .145, side * .19, 0), (Z(338), .15, .145, side * .17, 0)], burlap(), 28)
        seam([Vector((x, -.09, Z(392))), Vector((x, -.11, Z(372))), Vector((side * .2, -.155, Z(352)))], .035, .07)
        limb((x, 0, Z(400)), (x, 0, Z(428)), .035, .035, metal("#6a5236", .35))
        for py, r in [(402, .065), (411, .048), (419, .062)]: torus((x, 0, Z(py)), r, .02, brass() if py != 411 else copper())
        ball((x, -.09, Z(440)), .165, copper(), (1.02, 1.5, .78))          # ayakkabı
        ball((x, -.23, Z(444)), .135, copper(), (1.1, 1.05, .72))
        box((x, -.1, Z(454)), (.32, .54, .05), mat("#4a2a18", "felt", .6), .02)
        torus((x, -.02, Z(434)), .105, .022, leather(), (math.radians(8), 0, 0))
        tube([(x - .13, -.12, Z(440)), (x, -.2, Z(430)), (x + .13, -.12, Z(440))], .02, leather())
        ball((x + side * .13, -.1, Z(440)), .022, brass())
    # ---- baş ----
    head = empty("cuval_bas", (0, 0, Z(166)), root); PARENT[0] = head
    lathe(HEAD, burlap())
    # kıvrık uç
    tip = [Vector((-.13, .02, Z(24))), Vector((-.23, .02, Z(17))), Vector((-.32, .02, Z(20))), Vector((-.39, .02, Z(31)))]
    for i, (a, b) in enumerate(zip(tip, tip[1:])): limb(a, b, .065 - i * .014, .051 - i * .014, burlap())
    for k in range(3): torus(tip[2].lerp(tip[3], k * .3), .033, .011, mat("#8a4a2a", "yarn"), (0, math.radians(50), 0))
    base = tip[3]
    for i in range(9):    # turuncu yaprak
        t = i / 8; c = base + Vector((-.03 - .24 * t, 0, -.02 - .2 * t * t))
        for k in (-1, 1): tube([c, c + Vector((-.055 * (1 - t * .5), 0, k * .05 * (1 - t * .6)))], .014 * (1 - t * .5), mat("#b8602c", "felt"))
        if i: tube([prev, c], .012, mat("#8a4a2a", "felt"))
        prev = c
    bell = Vector((P(213, 68).x, -.01, Z(68)))
    tube([base, base + Vector((0, -.01, -.09)), bell + Vector((0, 0, .1))], .009, brass()); torus(bell + Vector((0, 0, .09)), .028, .009, brass(), (math.pi / 2, 0, 0))
    ball(bell, .07, brass()); torus(bell, .07, .008, copper())
    seam([surf(HEAD, 0, Z(py), .008) for py in (30, 48, 66, 80)], .04, .08)
    seam([surf(HEAD, math.pi, Z(py), .008) for py in (30, 55, 80, 105, 130, 152)], .05, .08)
    for side in (-1, 1): seam([surf(HEAD, side * math.pi / 2, Z(py), .008) for py in (50, 80, 110, 135)], .045, .08)
    # gözler
    for px, py, r in [(292, 103, .165), (246, 113, .105)]:
        x, z = (px - 269) / 150, Z(py); base_p = front(HEAD, x, z, 0)
        nrm = Vector((x * .9, -1, 0)).normalized(); c = base_p + nrm * .06
        q = nrm.to_track_quat("Z", "Y").to_euler()
        bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=32, radius1=r * .92, radius2=r * .86, depth=.1)
        o = obj(bm, brass(), c - nrm * .02, False); o.rotation_euler = q
        torus(c + nrm * .035, r * .87, r * .17, brass(), q); torus(c + nrm * .045, r * .66, r * .08, copper(), q)
        for rr, depth, col in [(r * .64, .035, "#efe2c4"), (r * .46, .05, "#6a4526"), (r * .3, .062, "#140c08")]:
            bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=28, radius1=rr, radius2=rr * .9, depth=.02)
            o = obj(bm, mat(col, "gloss"), c + nrm * depth, False); o.rotation_euler = q
        ball(c + nrm * .085 + Vector((r * .2, 0, r * .22)), r * .11, mat("#ffffff", "plain"))
        for i in range(4):
            a = i * math.pi / 2 + .5; ball(c + nrm * .06 + Vector((math.cos(a) * r * .87, 0, math.sin(a) * r * .87)), r * .06, copper())
    # dikişli gülümseme
    mouth = [front(HEAD, x, Z(142) - .045 * (1 - (x / .15) ** 2), .012) for x in [-.15 + .05 * i for i in range(7)]]
    tube(mouth, .011, thread())
    for p in mouth[1:-1]: tube([p + Vector((0, -.006, -.03)), p + Vector((0, -.006, .03))], .009, thread())
    PARENT[0] = None
    return root

NO, SCALE, MID, CLOSE, PSCALE, PMID = 1, 3.41, Z(256), Z(150), 2.3, Z(150)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "referans_ortak.py")).read())
