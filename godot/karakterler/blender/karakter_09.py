# 9. karakter: kullanıcının gönderdiği altı görünüşlü tasarım (krem gövdeli, turuncu ayrıntılı minik robot).
#   python karakter_09.py <klasör>           karşılaştırma görüntüsü (ön, sağ, arka, sol; kollar açık)
#   python karakter_09.py export <klasör>    oyun modeli k9.glb + dokular + seçim portresi p9.png
# Ölçüler görseldeki pikselden: X=(px-262)/150, Z=(481-py)/150 ; ön = -y.
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "characters.py")).read()
exec(src.split("def face(")[0])   # ortak malzeme ve parça yardımcıları
random.seed(11)
from mathutils import Matrix

def P(px, py, y=0.0): return Vector(((px - 262) / 150, y, (481 - py) / 150))
def Z(py): return (481 - py) / 150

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
def clay(c, speck, rough=.75):   # hafif benekli mat plastik kil
    key = "kil" + c
    if key not in MATS:
        m = bpy.data.materials.new(key); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = rough
        tc = nt.nodes.new("ShaderNodeTexCoord"); n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 38; n.inputs["Detail"].default_value = 2
        nt.links.new(tc.outputs["Object"], n.inputs["Vector"]); r = nt.nodes.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = .62; r.inputs["From Max"].default_value = .70
        nt.links.new(n.outputs["Fac"], r.inputs["Value"]); x = nt.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; nt.links.new(r.outputs["Result"], x.inputs["Factor"])
        x.inputs[6].default_value = lin(c); x.inputs[7].default_value = lin(speck); nt.links.new(x.outputs[2], b.inputs["Base Color"])
        bu = nt.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .25; bu.inputs["Distance"].default_value = .012; nt.links.new(n.outputs["Fac"], bu.inputs["Height"]); nt.links.new(bu.outputs["Normal"], b.inputs["Normal"])
        MATS[key] = m
    return MATS[key]
def cream(): return clay("#e9dcc2", "#bfa985")
def orange(): return clay("#c4592b", "#9a3f1c", .65)
def grey(): return clay("#55514d", "#38342f", .6)
def dark(): return mat("#2a211c", "clay")

def sgn(v, e): return math.copysign(abs(v) ** e, v)
def squircle(c, rx, ry, rz, m, ev=.45, eh=.45, taper=0.0):   # köşeleri yuvarlak kutu (süperelipsoit)
    seg, rows = (40, 26) if EXPORT else (96, 64); bm = bmesh.new(); rings = []; c = Vector(c)
    for i in range(1, rows):
        v = -math.pi / 2 + math.pi * i / rows; z = sgn(math.sin(v), ev); k = 1 - taper * (z + 1) / 2
        rings.append([bm.verts.new(c + Vector((rx * k * sgn(math.cos(v), ev) * sgn(math.sin(u), eh), -ry * sgn(math.cos(v), ev) * sgn(math.cos(u), eh), rz * z))) for u in [2 * math.pi * j / seg for j in range(seg)]])
    lo, hi = bm.verts.new(c - Vector((0, 0, rz))), bm.verts.new(c + Vector((0, 0, rz)))
    for j in range(seg): bm.faces.new([lo, rings[0][(j + 1) % seg], rings[0][j]]); bm.faces.new([hi, rings[-1][j], rings[-1][(j + 1) % seg]])
    for a, b in zip(rings, rings[1:]):
        for j in range(seg): bm.faces.new([a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return obj(bm, m)

def disc(c, r, depth, axis, m, bevel=.02, seg=None):   # kenarı yumuşatılmış silindir
    bm = bmesh.new(); seg = seg or (24 if EXPORT else 64); a = Vector(axis).normalized(); u = a.orthogonal().normalized(); w = a.cross(u); c = Vector(c)
    bevel = min(bevel, depth * .45, r * .3); rings = []
    for off, rad in ((-depth / 2, r - bevel), (-depth / 2 + bevel, r), (depth / 2 - bevel, r), (depth / 2, r - bevel)):
        rings.append([bm.verts.new(c + a * off + (u * math.cos(2 * math.pi * j / seg) + w * math.sin(2 * math.pi * j / seg)) * rad) for j in range(seg)])
    for p, q in zip(rings, rings[1:]):
        for j in range(seg): bm.faces.new([p[j], p[(j + 1) % seg], q[(j + 1) % seg], q[j]])
    bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return obj(bm, m)

def slab(cx, cz, w, h, y, depth, m, e=.3):   # öne bakan yuvarlak köşeli levha
    seg = 48 if EXPORT else 128; bm = bmesh.new()
    def ring(yy, s): return [bm.verts.new((cx + w * s * sgn(math.cos(2 * math.pi * j / seg), e), yy, cz + h * s * sgn(math.sin(2 * math.pi * j / seg), e))) for j in range(seg)]
    rings = [ring(y + depth, 1), ring(y + .012, 1), ring(y, .97)]
    for p, q in zip(rings, rings[1:]):
        for j in range(seg): bm.faces.new([p[j], p[(j + 1) % seg], q[(j + 1) % seg], q[j]])
    bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return obj(bm, m)

def build(parent):
    root = empty("robot", (0, 0, 0), parent); ROOT[0] = root
    body = empty("robot_govde", (0, 0, .95), root); PARENT[0] = body
    mz, hz = Z(316), (Z(243) - Z(390)) / 2
    squircle((0, 0, mz), .575, .42, hz, cream(), .42, .5, .10)
    disc((0, 0, Z(240)), .17, .10, (0, 0, 1), grey())
    # hoparlör
    disc((0, -.43, Z(326)), .285, .075, (0, -1, 0), cream(), .03)
    torus((0, -.462, Z(326)), .262, .012, clay("#d9cbae", "#bfa985"), (math.pi / 2, 0, 0))
    holes = [(0, 0)] + [(.085 * math.cos(a), .085 * math.sin(a)) for a in [math.pi * i / 3 for i in range(6)]] + [(.178 * math.cos(a), .178 * math.sin(a)) for a in [math.pi * i / 6 + .26 for i in range(12)]]
    for x, z in holes: disc((x, -.468, Z(326) + z), .028, .012, (0, -1, 0), dark(), .003, 12)
    for px, py, col in ((283, 273, "#a89a2c"), (305, 276, "#c2401f")):
        x = (px - 262) / 150; disc((x, -.405, Z(py)), .058, .05, (0, -1, 0), grey(), .01)
        ball((x, -.44, Z(py)), .046, mat(col, "gloss"), (1, .75, 1))
    # ---- kollar ----
    z = Z(276)
    for side, key in ((-1, "sol"), (1, "sag")):
        arm = empty("robot_kol_" + key, (side * .52, 0, z), root); PARENT[0] = arm
        disc((side * .59, 0, z), .115, .15, (1, 0, 0), grey())
        for i in range(3):
            disc((side * (.735 + .163 * i), 0, z), .158 - .004 * i, .155, (1, 0, 0), orange(), .03)
            disc((side * (.817 + .163 * i), 0, z), .12, .03, (1, 0, 0), dark(), .004)
        disc((side * 1.165, 0, z), .095, .07, (1, 0, 0), grey())
        ball((side * 1.265, 0, z), .12, grey(), (1.0, .9, 1.02))
        for dy, ln in ((-.072, .15), (0, .17), (.072, .15)):
            a = Vector((side * 1.32, dy, z + .025)); b = a + Vector((side * ln * .75, 0, -.01)); c = b + Vector((side * ln * .35, 0, -.065))
            limb(a, b, .042, .038, grey()); limb(b, c, .038, .032, grey()); ball(c, .033, grey())
        a = Vector((side * 1.24, -.08, z - .04)); b = a + Vector((side * .09, -.03, -.09)); limb(a, b, .046, .038, grey()); ball(b, .038, grey())
    # ---- bacaklar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        x = side * .30
        leg = empty("robot_bacak_" + key, (side * .28, 0, Z(390)), root); PARENT[0] = leg
        disc((x, 0, Z(408)), .15, .26, (0, 0, 1), dark())
        for k in range(3): torus((x, 0, Z(396 + 11.5 * k)), .165, .042, grey())
        squircle((x, -.05, Z(446)), .29, .37, .17, orange(), .75, .7)
        squircle((x, -.05, Z(468)), .30, .385, .085, grey(), .25, .7)
        n = 34
        for i in range(n):
            a = 2 * math.pi * i / n
            p = (x + .302 * sgn(math.sin(a), .7), -.05 - .387 * sgn(math.cos(a), .7), Z(468))
            disc(p, .019, .11, (0, 0, 1), dark(), .006, 8)
        for i in range(8): box((x, -.34 + .083 * i, Z(481) + .006), (.46 - .02 * abs(i - 3.5) ** 2, .045, .014), dark(), .006)
    # ---- baş ----
    head = empty("robot_bas", (0, 0, Z(240)), root); PARENT[0] = head
    hc, hh = Z(163), (Z(83) - Z(243)) / 2
    squircle((0, .0, hc), .745, .52, hh, cream(), .42, .42)
    # tepedeki ek yeri
    seam = [Vector((-.73 + 1.46 * i / 40, 0, 0)) for i in range(41)]
    pts = []
    for i in range(41):
        u = -1 + 2 * i / 40; x = .742 * u
        zz = max(0.0, 1 - abs(u) ** (2 / .42)) ** (.42 / 2)
        pts.append(Vector((x, .0, hc + hh * zz + .001)))
    _tube(pts, .006, clay("#b9a685", "#a08c6c"))
    # yüz
    slab(0, Z(172), .60, (Z(117) - Z(228)) / 2, -.555, .09, orange(), .34)
    slab(0, Z(172), .535, (Z(127) - Z(218)) / 2, -.566, .09, clay("#5a5754", "#44413e", .9), .36)
    for side in (-1, 1):
        e = Vector((side * .30, -.575, Z(170)))
        ball(e, .135, mat("#1c0d08", "gloss"), (1, .62, 1))
        torus(e + Vector((0, -.012, 0)), .132, .016, dark(), (math.pi / 2, 0, 0))
        ball(e + Vector((-.035, -.088, .048)), .025, mat("#ffffff", "plain"))
        ball(e + Vector((.035, -.086, -.04)), .011, mat("#d9c8c0", "plain"))
    _tube([Vector((x, -.575, Z(191) - .06 * (1 - (x / .10) ** 2))) for x in [-.10 + .02 * i for i in range(11)]], .017, mat("#120c0a", "clay"))
    # kulaklar
    for side in (-1, 1):
        c = Vector((side * .775, 0, Z(170)))
        disc(c, .272, .12, (side, 0, 0), orange(), .045)
        for r in (.17, .085):
            torus(c + Vector((side * .058, 0, 0)), r, .016, dark(), (0, math.pi / 2, 0))
    # antenler
    for px, top, col, tilt in ((243, 30, "#c4592b", -.02), (293, 55, "#4a4744", .015)):
        x = (px - 262) / 150
        squircle((x, 0, Z(79)), .09, .09, .05, orange(), .7, 1.0)
        a = Vector((x, 0, Z(78))); b = Vector((x + tilt * 2, 0, Z(top)))
        limb(a, b, .022, .022, dark())
        ball(b, .066 if col.startswith("#c4") else .056, clay(col, col, .5))
    PARENT[0] = None
    return root

_tube = tube
AO_TABAN = .65
NO, SCALE, MID, CLOSE, PSCALE, PMID = 9, 3.65, Z(258), Z(170), 2.4, Z(170)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "referans_ortak.py")).read())
