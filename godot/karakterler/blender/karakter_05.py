# 5. karakter: kullanıcının gönderdiği altı görünüşlü tasarım (çizgili kazaklı, gökkuşağı atkılı kutup ayısı).
#   python karakter_05.py <klasör>           karşılaştırma görüntüsü (ön, sağ, arka, sol; kollar açık)
#   python karakter_05.py export <klasör>    oyun modeli k5.glb + dokular + seçim portresi p5.png
# Ölçüler görseldeki pikselden: X=(px-258)/150, Z=(492-py)/150 ; ön = -y.
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "characters.py")).read()
exec(src.split("def face(")[0])   # ortak malzeme ve parça yardımcıları
random.seed(11)
from mathutils import Matrix

def P(px, py, y=0.0): return Vector(((px - 258) / 150, y, (492 - py) / 150))
def Z(py): return (492 - py) / 150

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

def fur(color="#e9ddc4"):
    key = "kurk" + color
    if key not in MATS:
        m = bpy.data.materials.new(key); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = .95
        tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1, 1, .16); nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
        n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 46; n.inputs["Detail"].default_value = 3; nt.links.new(mp.outputs["Vector"], n.inputs["Vector"])
        r = nt.nodes.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = .38; r.inputs["From Max"].default_value = .62; nt.links.new(n.outputs["Fac"], r.inputs["Value"])
        x = nt.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; nt.links.new(r.outputs["Result"], x.inputs["Factor"]); base = lin(color)
        x.inputs[6].default_value = [c * .86 for c in base[:3]] + [1]; x.inputs[7].default_value = [min(1, c * 1.12) for c in base[:3]] + [1]; nt.links.new(x.outputs[2], b.inputs["Base Color"])
        bu = nt.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .45; bu.inputs["Distance"].default_value = .03; nt.links.new(n.outputs["Fac"], bu.inputs["Height"]); nt.links.new(bu.outputs["Normal"], b.inputs["Normal"])
        MATS[key] = m
    return MATS[key]
BLUE, CREAM = "#7d93a8", "#ddd3bd"
def wool(c): return mat(c, "knit", .85)
def paint(c): return mat(c, "fabric", .9)
def brown(): return mat("#7a4a2a", "felt", .9)
def black(): return mat("#141010", "gloss")
RAINBOW = ["#b8413a", "#d9713a", "#dcae42", "#9aa862", "#6f93a2", "#8c6a8e", "#c4545a", "#e0a259"]

def ell(c, r, m, sub=4):   # elipsoit (üçgen sayısı kontrollü)
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=(3 if sub > 3 else 2) if EXPORT else sub + 1, radius=1)
    bmesh.ops.scale(bm, vec=Vector(r), verts=bm.verts); return obj(bm, m, c)

BODY = [(Z(462), .24, .20, 0, 0), (Z(448), .52, .45, 0, 0), (Z(420), .70, .60, 0, -.01), (Z(390), .80, .70, 0, -.02), (Z(350), .85, .75, 0, -.02),
        (Z(300), .83, .73, 0, -.01), (Z(255), .78, .66, 0, .02), (Z(215), .70, .55, 0, .04), (Z(188), .56, .44, 0, .03), (Z(170), .34, .30, 0, 0), (Z(160), .20, .18, 0, 0)]
BANDS = [(215, 188, BLUE), (242, 215, CREAM), (270, 242, BLUE), (300, 270, CREAM), (328, 300, BLUE), (340, 328, CREAM)]

def shell(rows, m, seg=None):   # kesit halkalarından açık yüzey
    seg = seg or (36 if EXPORT else 80); bm = bmesh.new(); rings = []
    for z, rx, ry, cx, cy in rows:
        rings.append([bm.verts.new((cx + rx * math.sin(2 * math.pi * j / seg), cy - ry * math.cos(2 * math.pi * j / seg), z)) for j in range(seg)])
    for a, b in zip(rings, rings[1:]):
        for j in range(seg): bm.faces.new([a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]])
    return obj(bm, m)

def sweater():
    for lo, hi, col in BANDS:
        n = 3 if EXPORT else 6
        rows = []
        for i in range(n + 1):
            z = Z(lo) + (Z(hi) - Z(lo)) * i / n; _, rx, ry, cx, cy = at(BODY, z); rows.append((z, rx + .035, ry + .035, cx, cy))
        shell(rows, wool(col))
    # alt kenardaki kabarık örgü
    _, rx, ry, cx, cy = at(BODY, Z(345)); n = 46
    for i in range(n):
        a = 2 * math.pi * i / n
        o = ell((cx + (rx + .045) * math.sin(a), cy - (ry + .045) * math.cos(a), Z(345)), (.062, .05, .085), wool("#6f87a0"), 2); o.rotation_euler.z = a

def surface_y(x, z, off):   # kazağın ön yüzü
    return front(BODY, x, z, off)

def tail(side):   # atkı ucu: yatay renkli şeritler + boncuklu püsküller
    py = 196; i = 0
    cx = side * .375
    def pt(u, p, off):
        t = (p - 196) / 192; x = cx * (.82 + .18 * t) + u * (.19 + .05 * t)
        v = surface_y(x, Z(p), off)
        v.y = min(v.y, -.62 - off + .09) if p > 330 else min(v.y, -.30 - off - .34 * min(1, t * 2.2))
        return v
    while py < 386:
        h = 13.5; bm = bmesh.new(); g = [[bm.verts.new(pt(u, p, .1)) for p in (py, py + h / 2, py + h - 1.2)] for u in (-1, -.6, 0, .6, 1)]
        for a in range(4):
            for b in range(2): bm.faces.new([g[a][b], g[a][b + 1], g[a + 1][b + 1], g[a + 1][b]])
        o = obj(bm, paint(RAINBOW[(i + (3 if side > 0 else 0)) % len(RAINBOW)])); s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = .07; s.offset = 0
        py += h; i += 1
    for k in range(7):
        a = pt(-.9 + .3 * k, 388, .1); b = a + Vector((random.uniform(-.02, .02), -.01, -random.uniform(.1, .2)))
        _tube([a, b], .006, mat("#3a2a20", "yarn"))
        ball(b, .032, mat(RAINBOW[(k + i) % len(RAINBOW)], "clay"))

def neck_ring():   # boyundaki kalın atkı: dikey renkli dilimler
    n = 30; steps = 2 if EXPORT else 5; seg = 10 if EXPORT else 24
    def center(a):   # a=0 ön
        c = math.cos(a)
        return Vector((.53 * math.sin(a), .03 - .47 * c, Z(172) - .13 * c))
    for k in range(n):
        bm = bmesh.new(); rings = []
        for s in range(steps + 1):
            a = 2 * math.pi * (k + .02 + .96 * s / steps) / n; p = center(a); tan = (center(a + .02) - center(a - .02)).normalized()
            side = tan.orthogonal().normalized(); up = tan.cross(side)
            bulge = 1.0 - .09 * (abs(s / steps - .5) * 2) ** 4
            rings.append([bm.verts.new(p + Vector((0, 0, 1)) * math.sin(2 * math.pi * j / seg) * .17 * bulge + Vector((math.sin(a), -math.cos(a), 0)) * math.cos(2 * math.pi * j / seg) * .14 * bulge) for j in range(seg)])
        for a_, b_ in zip(rings, rings[1:]):
            for j in range(seg): bm.faces.new([a_[j], a_[(j + 1) % seg], b_[(j + 1) % seg], b_[j]])
        bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)     # kapalı dilim: yüzler dışa baksın
        obj(bm, paint(RAINBOW[k % len(RAINBOW)]))

def claws(p, forward, spread, n=4, r=.028):
    f = Vector(forward).normalized(); s = Vector(spread).normalized()
    for i in range(n):
        q = Vector(p) + s * (i - (n - 1) / 2) * .075
        cone(q, q + f * .065 + Vector((0, 0, -.015)), r, brown(), .006, 8)

def build(parent):
    root = empty("ayi", (0, 0, 0), parent); ROOT[0] = root
    body = empty("ayi_govde", (0, 0, .95), root); PARENT[0] = body
    lathe(BODY, fur())
    sweater(); neck_ring()
    for side in (-1, 1): tail(side)
    # ---- kollar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        arm = empty("ayi_kol_" + key, (side * .60, .02, Z(210)), root); PARENT[0] = arm
        z = Z(210); ball((side * .60, .02, z), .2, wool(BLUE))
        xs = [.60, .74, .91, 1.08, 1.24]; cols = [BLUE, CREAM, BLUE, CREAM]
        for i, col in enumerate(cols):
            r0 = .2 - .014 * i; limb((side * xs[i], .02, z), (side * xs[i + 1], .02, z), r0, r0 - .014, wool(col))
        torus((side * 1.245, .02, z), .12, .035, wool(BLUE), (0, math.pi / 2, 0))
        limb((side * 1.22, .0, z), (side * 1.42, -.01, z - .01), .11, .105, fur())
        ell((side * 1.48, -.01, z - .02), (.15, .12, .1), fur())
        claws((side * 1.6, -.02, z - .045), (side, 0, -.25), (0, 1, 0))
    # ---- bacaklar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        x = side * .47
        leg = empty("ayi_bacak_" + key, (side * .4, 0, Z(415)), root); PARENT[0] = leg
        limb((side * .40, 0, Z(415)), (x, 0, Z(462)), .27, .23, fur())
        ell((x + side * .02, -.08, Z(474)), (.25, .34, .13), fur())
        claws((x + side * .03, -.39, Z(482)), (side * .15, -1, 0), (1, 0, 0), 4, .034)
        ell((x, -.06, Z(490)), (.17, .22, .025), brown(), 2)
    # ---- baş ----
    head = empty("ayi_bas", (0, 0, Z(170)), root); PARENT[0] = head
    ell((0, -.02, Z(112)), (.47, .43, .46), fur(), 4)
    ell((0, .0, Z(150)), (.36, .33, .25), fur())
    ell((0, -.33, Z(120)), (.25, .31, .22), fur())                 # burun kökü
    ell((0, -.33, Z(143)), (.19, .25, .17), fur("#d6a564"))        # boyalı çene
    ell((0, -.50, Z(104)), (.18, .24, .135), mat("#4f8ea0", "clay"))   # mavi burun sırtı
    ell((0, -.70, Z(110)), (.135, .085, .105), mat("#1d1a1c", "clay"))
    for x in (-.058, .058): ell((x, -.775, Z(111)), (.036, .022, .045), black(), 2)
    _tube([Vector((0, -.69, Z(125))), Vector((0, -.625, Z(134))), Vector((0, -.585, Z(147)))], .011, mat("#3a1c14", "yarn"))
    torus((0, -.57, Z(153)), .032, .014, mat("#4a2018", "yarn"), (math.radians(75), 0, 0))
    ell((0, -.565, Z(154)), (.026, .012, .022), black(), 2)
    for side in (-1, 1):
        e = Vector((side * .165, -.385, Z(74)))
        ell(e, (.085, .05, .085), mat("#fbf6ea", "gloss"), 3)
        torus(e + Vector((0, -.022, 0)), .08, .008, mat("#4a3528", "yarn"), (math.pi / 2, 0, 0))
        ball(e + Vector((-side * .012, -.052, -.008)), .03, black())
        ball(e + Vector((-side * .012 + .012, -.082, .006)), .008, mat("#ffffff", "plain"))
        _tube([Vector((side * .09, -.40, Z(56))), Vector((side * .17, -.385, Z(53))), Vector((side * .24, -.345, Z(57)))], .009, mat("#6a4a34", "yarn"))
        ell((side * .30, -.335, Z(90)), (.075, .035, .055), mat("#e69d94", "felt", .6), 3)
        c = Vector((side * .42, -.02, Z(72)))                       # kulaklar
        ell(c, (.14, .09, .14), fur(), 3); torus(c + Vector((0, -.06, -.005)), .085, .04, fur(), (math.pi / 2, 0, 0))
        ell(c + Vector((0, -.08, -.01)), (.065, .02, .065), brown(), 2)
    for i in range(14):     # tepe perçemi
        a = Vector((random.uniform(-.03, .03), -.05 + random.uniform(-.03, .03), Z(48)))
        cone(a, a + Vector((random.uniform(-.09, .09), random.uniform(-.05, .05), random.uniform(.08, .15))), .008, mat("#d8ccb0", "yarn"), .002, 3)
    PARENT[0] = None
    return root

NO, SCALE, MID, CLOSE, PSCALE, PMID = 5, 3.6, Z(262), Z(130), 2.5, Z(145)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "referans_ortak.py")).read())
