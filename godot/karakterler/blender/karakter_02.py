# 2. karakter: kullanıcının gönderdiği altı görünüşlü tasarım (ahşap robot, pirinç eklemler).
#   python karakter_02.py <klasör>           karşılaştırma görüntüsü (ön, sağ, arka, sol; kollar açık)
#   python karakter_02.py export <klasör>    oyun modeli k2.glb + dokular + seçim portresi p2.png
# Ölçüler görseldeki pikselden: X=(px-258)/150, Z=(466-py)/150 ; ön = -y.
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "characters.py")).read()
exec(src.split("def face(")[0])   # ortak malzeme ve parça yardımcıları
random.seed(11)
from mathutils import Matrix

def P(px, py, y=0.0): return Vector(((px - 258) / 150, y, (466 - py) / 150))
def Z(py): return (466 - py) / 150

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
def wood():
    key = "ahsap"
    if key not in MATS:
        m = bpy.data.materials.new(key); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
        b.inputs["Roughness"].default_value = .55
        tc = nt.nodes.new("ShaderNodeTexCoord")
        def noise(scale, stretch, detail=4):
            mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = stretch; nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
            n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = detail; nt.links.new(mp.outputs["Vector"], n.inputs["Vector"]); return n.outputs["Fac"]
        def ramp(src, lo, hi):
            r = nt.nodes.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = lo; r.inputs["From Max"].default_value = hi; nt.links.new(src, r.inputs["Value"]); return r.outputs["Result"]
        def mix(a, b_, fac):
            x = nt.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; nt.links.new(fac, x.inputs["Factor"])
            for i, v in ((6, a), (7, b_)):
                if isinstance(v, str): x.inputs[i].default_value = lin(v)
                else: nt.links.new(v, x.inputs[i])
            return x.outputs[2]
        grain = noise(6, (2.6, 2.6, .35), 8)          # dikey damarlar
        col = mix("#4c230f", "#8a471f", ramp(grain, .36, .64))
        col = mix(col, "#35180b", ramp(noise(30, (2.0, 2.0, .3), 2), .6, .72))   # ince koyu çizikler
        col = mix(col, "#b4713a", ramp(noise(3, (1, 1, 1)), .58, .78))           # aşınmış açık yerler
        nt.links.new(col, b.inputs["Base Color"])
        bu = nt.nodes.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .35; bu.inputs["Distance"].default_value = .02
        nt.links.new(grain, bu.inputs["Height"]); nt.links.new(bu.outputs["Normal"], b.inputs["Normal"])
        MATS[key] = m
    return MATS[key]
def brass(): return metal("#83662f", .42)
def dark():
    m = mat("#060403", "plain")
    m.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0.05
    return m

# yuvarlatılmış köşeli dikey gövde parçası: kesitler (z, yarı genişlik, yarı derinlik)
def smooth_rows(p, n):
    out = []
    for i in range(len(p) - 1):
        a, b, c, d = p[max(i - 1, 0)], p[i], p[i + 1], p[min(i + 2, len(p) - 1)]
        for k in range(n):
            t = k / n
            out.append([.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3) for j in range(3)])
    return out + [list(p[-1])]

def block(prof, m, n=3.2, cx=0.0):
    seg = 32 if EXPORT else 72
    prof = smooth_rows(prof, 2 if EXPORT else 6)
    bm = bmesh.new(); rings = []
    for z, rx, ry in prof:
        ring = []
        for j in range(seg):
            a = 2 * math.pi * j / seg; c, s = math.cos(a), math.sin(a)
            ring.append(bm.verts.new((cx + rx * math.copysign(abs(c) ** (2 / n), c), ry * math.copysign(abs(s) ** (2 / n), s), z)))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        for j in range(seg): bm.faces.new([a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j]])
    bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1])
    return obj(bm, m)

def cylx(p, r, length, m, axis="x", segs=28):   # x (yana) ya da y (öne) eksenli silindir
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=14 if EXPORT else segs, radius1=r, radius2=r, depth=length)
    bmesh.ops.rotate(bm, matrix=Matrix.Rotation(math.pi / 2, 3, "Y" if axis == "x" else "X"), verts=bm.verts)
    bmesh.ops.bevel(bm, geom=[e for e in bm.edges if len(e.link_faces) == 2 and abs(e.calc_face_angle(0)) > 1.0], offset=min(r, length) * .18, segments=2, affect="EDGES")
    return obj(bm, m, p, False)

def bolt(p, r, axis="y", flip=1):   # pirinç perçin
    cylx(p, r, .05, brass(), axis)
    d = Vector((0, -.035 * flip, 0)) if axis == "y" else Vector((.035 * flip, 0, 0))
    ball(Vector(p) + d, r * .55, metal("#9c7d3c", .36), (1, .55, 1) if axis == "y" else (.55, 1, 1))

def build(parent):
    root = empty("robot", (0, 0, 0), parent); ROOT[0] = root
    # ---- gövde ----
    body = empty("robot_govde", (0, 0, .95), root); PARENT[0] = body
    block([(Z(330), .40, .26), (Z(324), .45, .30), (Z(312), .46, .31), (Z(228), .46, .31), (Z(219), .43, .29), (Z(216), .36, .24)], wood())
    c = P(258, 268, -.315)
    cylx(c, .15, .05, brass(), "y"); torus(c + Vector((0, -.03, 0)), .118, .026, metal("#8a6a2e"), (math.pi / 2, 0, 0))
    ball(c + Vector((0, -.015, 0)), .085, metal("#6e5426", .45), (1, .5, 1))
    for i in range(8):
        a = i * math.pi / 4 + .39; ball(c + Vector((math.cos(a) * .128, -.038, math.sin(a) * .128)), .016, metal("#b3964f"))
    for k, py in enumerate((214, 208, 204)):     # boyun halkaları
        torus((0, 0, Z(py)), .17 - (k % 2) * .02, .028, brass() if k != 1 else metal("#6a4f24"))
    cylx((0, 0, Z(325)), .06, .5, metal("#5a4320", .4), "x")   # kalça mili
    # ---- kollar (T duruşu) ----
    for side, key in ((-1, "sol"), (1, "sag")):
        arm = empty("robot_kol_" + key, (side * .46, 0, Z(238)), root); PARENT[0] = arm
        z = Z(238)
        cylx((side * .49, 0, z), .085, .09, brass()); bolt((side * .53, -.1, z), .075)
        box((side * .73, 0, z), (.36, .12, .14), wood(), .035)
        cylx((side * .52, 0, z), .1, .09, wood(), "y")
        cylx((side * .93, 0, z), .09, .17, brass(), "y"); bolt((side * .93, -.11, z), .07)
        box((side * 1.0, 0, z), (.07, .12, .15), metal("#7a5c28"), .02)
        box((side * 1.135, 0, z), (.22, .13, .29), brass(), .03)                      # avuç levhası
        for dx, dz in [(-.07, .1), (.07, .1), (-.07, -.1), (.07, -.1)]: ball((side * (1.135 + dx), -.07, z + dz), .017, metal("#b3964f"))
        for i, ln in enumerate((.25, .29, .29, .24)):                                 # dört küt parmak
            fz = z + .105 - i * .072; x0 = 1.245
            for k in range(2):
                box((side * (x0 + ln * (k + .5) / 2), 0, fz), (ln / 2 - .012, .085, .062), wood(), .022)
                cylx((side * (x0 + ln * k / 2), 0, fz), .022, .1, metal("#6a4f24"), "y")
        box((side * 1.1, -.01, z + .18), (.1, .09, .09), wood(), .03, (0, -side * .25, 0))   # başparmak
        box((side * 1.2, -.01, z + .2), (.13, .085, .075), wood(), .028)
    # ---- bacaklar ----
    for side, key in ((-1, "sol"), (1, "sag")):
        x = side * .245
        leg = empty("robot_bacak_" + key, (side * .24, 0, Z(330)), root); PARENT[0] = leg
        box((x, 0, Z(352)), (.15, .14, .29), wood(), .035)
        cylx((x, 0, Z(330)), .09, .2, brass()); bolt((x, -.09, Z(336)), .05)
        cylx((x, 0, Z(381)), .095, .24, brass()); cylx((x, -.02, Z(381)), .075, .22, wood(), "y")
        for k in (-1, 1): cylx((x + k * .13, 0, Z(381)), .055, .04, metal("#c6a457"), "x")
        bolt((x, -.14, Z(381)), .06)
        box((x, 0, Z(397)), (.14, .13, .16), wood(), .03)
        block([(Z(463), .19, .21), (Z(456), .215, .235), (Z(434), .205, .22), (Z(412), .185, .185), (Z(404), .165, .16), (Z(402), .12, .12)], wood(), 2.6, x)
        pieces = None
        dome = [(Z(466), .19, .15), (Z(456), .215, .175), (Z(444), .20, .165), (Z(433), .165, .13), (Z(424), .09, .07), (Z(421), .02, .02)]
        o = block(dome, brass(), 2.2, x); o.location.y -= .2
        for k in (-1, 0, 1): ball((x + k * .14, -.37 + abs(k) * .045, Z(455)), .022, metal("#b3964f"))
        box((x, -.08, Z(466) + .0), (.38, .56, .035), brass(), .015)                   # taban
    # ---- baş ----
    head = empty("robot_bas", (0, 0, Z(205)), root); PARENT[0] = head
    block([(Z(201), .36, .30), (Z(197), .43, .365), (Z(187), .47, .40), (Z(112), .47, .40), (Z(95), .455, .385), (Z(80), .40, .335), (Z(70), .31, .26), (Z(63), .18, .15), (Z(61), .04, .03)], wood(), 2.7)
    for px in (228, 289):    # oyuk gözler
        c = P(px, 143, -.40)
        cylx(c + Vector((0, .02, 0)), .13, .05, dark(), "y")
        torus(c + Vector((0, -.012, 0)), .14, .027, brass(), (math.pi / 2, 0, 0))
        ball(c + Vector((.045, -.008, .05)), .016, mat("#7a6a58", "gloss"))
    box(P(258, 178, -.405), (.17, .03, .04), dark(), .018)     # ağız
    # anten
    a, b = P(292, 64, 0), P(307, 37, 0)
    torus(a, .065, .022, brass()); tube([a, b], .026, metal("#6a4f24")); torus(a.lerp(b, .1), .036, .016, brass())
    tip = P(312, 28, 0); bm = bmesh.new()
    R, H = .09, .12
    top, bot = bm.verts.new((0, 0, H)), bm.verts.new((0, 0, -H))
    ring = [bm.verts.new((R * math.cos(i * math.pi / 2 + .4), R * math.sin(i * math.pi / 2 + .4), 0)) for i in range(4)]
    for i in range(4): bm.faces.new([ring[i], ring[(i + 1) % 4], top]); bm.faces.new([ring[(i + 1) % 4], ring[i], bot])
    o = obj(bm, metal("#9c7d3c", .36), tip, False); o.rotation_euler.y = math.radians(28)
    PARENT[0] = None
    return root

NO, SCALE, MID, CLOSE, PSCALE, PMID = 2, 3.41, Z(255), Z(175), 2.3, Z(165)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "referans_ortak.py")).read())
