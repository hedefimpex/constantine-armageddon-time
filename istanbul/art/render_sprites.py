"""Özgün karakter ve nesne sprite'larını modelleyip render eder.
Kullanım: python3.11 render_sprites.py <çıktı_klasörü>   (pip: bpy==5.0.1 pillow)"""
import bpy, bmesh, math, random, sys, os
from mathutils import Vector, Matrix
from PIL import Image

OUT = sys.argv[-1]; TMP = os.path.join(OUT, "_tmp"); os.makedirs(TMP, exist_ok=True)

def lin(c): return tuple((v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in c)
def hexc(h): return lin(tuple(int(h[i:i+2], 16) / 255 for i in (0, 2, 4)))

def material(name, col, rough=.7, bump=0, scale=60, col2=None, cscale=8, sss=0, metal=0, stretch=None):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*hexc(col), 1); b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if sss:
        b.inputs["Subsurface Weight"].default_value = sss; b.inputs["Subsurface Scale"].default_value = .02
    tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping")
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    if stretch: mp.inputs["Scale"].default_value = stretch
    def noise(s, d=6):
        n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = s; n.inputs["Detail"].default_value = d
        nt.links.new(mp.outputs["Vector"], n.inputs["Vector"]); return n
    if col2:
        r = nt.nodes.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .38; r.color_ramp.elements[1].position = .64
        r.color_ramp.elements[0].color = (*hexc(col), 1); r.color_ramp.elements[1].color = (*hexc(col2), 1)
        nt.links.new(noise(cscale).outputs["Fac"], r.inputs["Fac"]); nt.links.new(r.outputs["Color"], b.inputs["Base Color"])
    if bump:
        bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump; bp.inputs["Distance"].default_value = .01
        nt.links.new(noise(scale).outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m

def obj(name, bm, mat, parent=None, smooth=True):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(mat)
    if smooth:
        for p in me.polygons: p.use_smooth = True
    if parent: o.parent = parent
    return o

def ball(bm, c, r, sc=(1, 1, 1), rot=None):
    M = Matrix.Translation(c) @ (rot or Matrix()) @ Matrix.Diagonal((*sc, 1))
    bmesh.ops.create_icosphere(bm, subdivisions=3, radius=r, matrix=M)
def capsule(bm, a, b, r0, r1):
    a, b = Vector(a), Vector(b); d = b - a
    ball(bm, a, r0); ball(bm, b, r1)
    M = Matrix.Translation((a + b) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=24, radius1=r0, radius2=r1, depth=d.length, matrix=M)

def blob(name, parts, mat, parent, voxel=.007, wrinkle=0, wsize=.06, smooth=3):
    bm = bmesh.new()
    for p in parts:
        if p[0] == "c": capsule(bm, *p[1:])
        else: ball(bm, *p[1:])
    o = obj(name, bm, mat, parent)
    r = o.modifiers.new("r", "REMESH"); r.mode = 'VOXEL'; r.voxel_size = voxel; r.use_smooth_shade = True
    s = o.modifiers.new("s", "SMOOTH"); s.iterations = smooth; s.factor = .6
    if wrinkle:
        t = bpy.data.textures.new(name, 'CLOUDS'); t.noise_scale = wsize
        d = o.modifiers.new("d", "DISPLACE"); d.texture = t; d.strength = wrinkle; d.mid_level = .5
    return o

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 40; sc.cycles.use_denoising = True
    sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = (.45, .6, .85, 1); bg.inputs["Strength"].default_value = .55
    def sun(direction, col, power, angle=.05):
        l = bpy.data.lights.new("s", 'SUN'); l.color = col; l.energy = power; l.angle = angle
        o = bpy.data.objects.new("s", l); sc.collection.objects.link(o)
        o.rotation_euler = Vector(direction).normalized().to_track_quat('Z', 'Y').to_euler()
    sun((.6, -.7, .75), (1, .9, .76), 3.6, .2)    # güneş: sağ üst ön
    sun((-.8, .5, .45), (.7, .82, 1), 2.2)        # kenar ışığı
    sun((-.3, -1, .1), (.9, .92, 1), .5, .5)      # dolgu

def render(path, center, scale, w, h):
    sc = bpy.context.scene
    cam = bpy.data.cameras.new("c"); cam.type = 'ORTHO'; cam.ortho_scale = scale
    c = bpy.data.objects.new("c", cam); sc.collection.objects.link(c); sc.camera = c
    c.location = (center[0], -5, center[1]); c.rotation_euler = (math.pi / 2, 0, 0)
    sc.render.resolution_x, sc.render.resolution_y = w, h; sc.render.filepath = path
    bpy.ops.render.render(write_still=True)

# ---------------- karakter ----------------
def v(x, y, z): return Vector((x, y, z))
def down(a, L): return v(math.sin(a) * L, 0, -math.cos(a) * L)   # a>0: öne doğru
rad = math.radians

def character(path, legs, arms, lean=0, lift=None, head_pitch=0, scarf_wave=0):
    reset()
    skin = material("skin", "c98d68", .55, .15, 220, "bb7a58", 25, sss=.35)
    jacket = material("jacket", "1d6f70", .82, .5, 260, "17595d", 14)
    jeans = material("jeans", "2e4468", .85, .6, 320, "3d5a85", 18)
    leather = material("leather", "6a3d24", .45, .35, 120, "4e2b19", 12)
    sole = material("sole", "d8d2c4", .8, .2, 90)
    hair = material("hair", "2a1a12", .5, 1.0, 420, "4a2e1c", 60, stretch=(3, 3, 1))
    scarf = material("scarf", "d2621f", .9, .8, 160, "b64c16", 30, stretch=(1, 1, 5))
    cap = material("cap", "7c2c33", .85, .4, 240, "69242c", 20)
    canvas = material("canvas", "8a6a43", .9, .6, 200, "73552f", 16)
    white = material("white", "e9e4dc", .3); iris = material("iris", "3a2415", .15)
    lip = material("lip", "a4584a", .45, sss=.3); brow = material("brow", "2a180f", .7)

    root = bpy.data.objects.new("root", None); bpy.context.collection.objects.link(root)
    L1, L2 = .43, .42
    def leg_points(hip, th, kn):
        knee = hip + down(th, L1); ankle = knee + down(th - kn, L2); return knee, ankle
    hipz = .93
    if lift is None:  # en alttaki ayak yere değsin
        low = min(leg_points(v(0, 0, hipz), *l)[1].z for l in legs); hipz += .085 - low
    else: hipz = lift
    hip = v(0, 0, hipz)
    up = lambda d: v(math.sin(lean) * d, 0, math.cos(lean) * d)
    chest, neck = hip + up(.36), hip + up(.52)
    for i, (th, kn) in enumerate(legs):
        y = -.095 if i == 0 else .095
        h = hip + v(0, y, -.02); knee, ankle = leg_points(h, th, kn)
        blob(f"leg{i}", [("c", h, knee, .088, .06), ("c", knee, ankle, .062, .044)], jeans, root, wrinkle=.012)
        a = max(-.5, min(.7, th - kn)) if ankle.z > .12 else 0
        fwd = v(math.cos(a), 0, math.sin(a)); heel = ankle + v(0, 0, -.035)
        blob(f"shoe{i}", [("c", heel + fwd * -.02, heel + fwd * .13, .052, .042), ("c", ankle, heel, .05, .05)], leather, root, .005)
        blob(f"sole{i}", [("c", heel + v(0, 0, -.038) + fwd * -.03, heel + v(0, 0, -.04) + fwd * .14, .026, .024)], sole, root, .004, smooth=1)
    # kalça, gövde
    blob("pelvis", [("c", hip + v(0, -.06, 0), hip + v(0, .06, 0), .105, .105)], jeans, root)
    blob("torso", [("c", hip + up(.07), chest, .122, .142), ("c", chest + v(0, -.09, .05), chest + v(0, .09, .05), .105, .105),
                   ("c", chest, neck, .13, .062)], jacket, root, .008, wrinkle=.016, wsize=.09)
    blob("belt", [("c", hip + up(.06) + v(0, -.02, 0), hip + up(.06) + v(0, .02, 0), .128, .128)], leather, root, .006) if False else None
    for i, (sh, el) in enumerate(arms):
        y = -.19 if i == 0 else .19
        s = chest + up(.09) + v(0, y, 0); e = s + down(sh, .29); wr = e + down(sh + el, .25); hd = wr + down(sh + el, .075)
        blob(f"arm{i}", [("c", s, e, .062, .045), ("c", e, wr, .046, .034)], jacket, root, .006, wrinkle=.01)
        blob(f"cuff{i}", [("c", wr + down(sh + el, -.02), wr, .037, .037)], scarf if False else leather, root, .004, smooth=1)
        blob(f"hand{i}", [("c", wr, hd, .026, .03), ("b", hd + down(sh + el, .02), .024), ("c", wr + down(sh + el, .02), hd + v(.03, 0, 0), .014, .011)],
             skin, root, .004, smooth=2)
    # sırt çantası ve askı
    back = hip + up(.27) + v(-.17 * math.cos(lean), 0, .17 * math.sin(lean))
    blob("pack", [("c", back + up(-.09), back + up(.11), .095, .085)], canvas, root, .007, wrinkle=.012)
    blob("flap", [("c", back + up(.08) + v(-.035, -.01, 0), back + up(.13) + v(-.01, 0, 0), .07, .06)], leather, root, .006)
    for y in (-.13,):
        blob("strap", [("c", back + up(.14) + v(.03, y, 0), chest + up(.13) + v(.04, y - .015, 0), .02, .02),
                       ("c", chest + up(.13) + v(.04, y - .015, 0), chest + up(-.06) + v(.13, y, 0), .018, .016)], leather, root, .005, smooth=1)
    # baş
    H = bpy.data.objects.new("head", None); bpy.context.collection.objects.link(H); H.parent = root
    H.location = neck + up(.14); H.rotation_euler = (0, head_pitch, 0)
    blob("neck", [("c", neck + up(-.02), neck + up(.1), .05, .046)], skin, root, .005)
    blob("face", [("b", v(0, 0, .012), .104, (1.02, .9, 1.04)), ("c", v(.02, 0, -.03), v(.062, 0, -.078), .064, .03),
                  ("c", v(.092, 0, .012), v(.116, 0, -.022), .012, .019), ("b", v(.085, -.038, -.012), .026), ("b", v(.085, .038, -.012), .026)],
         skin, H, .004, smooth=4)
    for s in (-1, 1):
        ball_o = lambda name, c, r, m, sc=(1, 1, 1): obj(name, (lambda bm: (ball(bm, c, r, sc), bm)[1])(bmesh.new()), m, H)
        ball_o("eye", v(.089, s * .034, .016), .0145, white)
        ball_o("iris", v(.102, s * .0345, .016), .0075, iris)
        blob("brow", [("c", v(.099, s * .018, .041), v(.093, s * .056, .043), .0055, .004)], brow, H, .002, smooth=1)
        blob("ear", [("b", v(-.012, s * .095, -.004), .027, (.75, .4, 1.1))], skin, H, .003)
    blob("lips", [("c", v(.092, -.022, -.052), v(.101, 0, -.051), .006, .008), ("c", v(.101, 0, -.051), v(.092, .022, -.052), .008, .006)], lip, H, .002, smooth=1)
    blob("hair", [("b", v(-.022, 0, .032), .108, (1, .92, .98)), ("c", v(-.05, 0, 0), v(-.062, 0, -.05), .072, .042),
                  ("b", v(-.01, -.066, .0), .034), ("b", v(-.01, .066, 0), .034)], hair, H, .005, wrinkle=.014, wsize=.02, smooth=1)
    blob("cap", [("b", v(-.006, 0, .075), .11, (1.06, 1, .66))], cap, H, .005)
    blob("visor", [("b", v(.115, 0, .074), .07, (1.1, .9, .13))], cap, H, .003, smooth=1)
    # atkı
    blob("collar", [("b", neck + up(.015) + v(.012, 0, 0), .075, (1.1, 1.1, .55)), ("b", neck + up(-.02) + v(.035, -.02, 0), .058, (1, 1, .7))],
         scarf, root, .005, wrinkle=.014, wsize=.03)
    p0 = neck + v(-.06, -.03, 0); p1 = p0 + v(-.14, 0, -.04 + scarf_wave * .5); p2 = p1 + v(-.13, 0, -.05 - scarf_wave)
    blob("tail", [("c", p0, p1, .036, .028), ("c", p1, p2, .028, .016)], scarf, root, .005, wrinkle=.012, wsize=.03)
    root.rotation_euler = (0, 0, rad(-24))  # hafif kameraya dönük
    render(path, (0, .98), 2.3, 368, 368)

def walk(i):
    p = i / 8 * 2 * math.pi
    leg = lambda q: (rad(27) * math.sin(q), rad(5 + 58 * max(0, math.cos(q)) ** 1.3))
    arm = lambda q: (rad(-24) * math.sin(q), rad(18 + 14 * max(0, -math.sin(q))))
    return dict(legs=[leg(p), leg(p + math.pi)], arms=[arm(p), arm(p + math.pi)], lean=rad(5), scarf_wave=.035 * math.sin(p * 2))
poses = [walk(i) for i in range(8)] + [
    dict(legs=[(rad(2), rad(4)), (rad(-6), rad(4))], arms=[(rad(-4), rad(12)), (rad(6), rad(14))], lean=rad(1)),                       # 8 duruş
    dict(legs=[(rad(58), rad(85)), (rad(-18), rad(52))], arms=[(rad(95), rad(35)), (rad(-45), rad(35))], lean=rad(10), lift=.98, scarf_wave=.08),  # 9 zıplama
    dict(legs=[(rad(78), rad(128)), (rad(40), rad(125))], arms=[(rad(28), rad(50)), (rad(5), rad(45))], lean=rad(36), head_pitch=rad(-8)),        # 10 eğilme
    dict(legs=[(rad(34), rad(28)), (rad(-28), rad(12))], arms=[(rad(88), rad(2)), (rad(-35), rad(70))], lean=rad(13), scarf_wave=.05)]            # 11 vurma

# ---------------- nesneler ----------------
def simit(path):
    reset()
    crust = material("crust", "a9571a", .38, .5, 55, "d98a2e", 14); dark = material("crust2", "8c3f10", .42, .5, 55, "c26c1e", 20)
    seed = material("seed", "ecd9a6", .5, .2, 80, "c9a466", 30)
    R, r, rnd = .5, .105, random.Random(5)
    def strand(phase, mat):
        N, S = 220, 18; bm = bmesh.new(); rings = []
        for i in range(N):
            t = i / N * 2 * math.pi; tw = t * 9 + phase
            c = Vector((math.cos(t) * (R + math.cos(tw) * .052), math.sin(tw) * .052, math.sin(t) * (R + math.cos(tw) * .052)))
            out = Vector((math.cos(t), 0, math.sin(t)))
            rr = r * (1 + .09 * math.sin(t * 23 + phase * 3))
            rings.append([bm.verts.new(c + (out * math.cos(a) + Vector((0, 1, 0)) * math.sin(a)) * rr) for a in [k / S * 2 * math.pi for k in range(S)]])
        for i in range(N):
            for k in range(S):
                bm.faces.new((rings[i][k], rings[(i + 1) % N][k], rings[(i + 1) % N][(k + 1) % S], rings[i][(k + 1) % S]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        obj("strand", bm, mat)
    strand(0, crust); strand(math.pi, dark)
    bm = bmesh.new()
    for _ in range(520):
        t = rnd.random() * 2 * math.pi; a = -math.pi / 2 + rnd.uniform(-1.3, 1.3)
        rad_ = R + rnd.uniform(-.13, .13); y = -(.052 + r) * max(.45, math.cos((rad_ - R) * 9)) - .002
        M = Matrix.Translation((math.cos(t) * rad_, y, math.sin(t) * rad_)) @ Matrix.Rotation(rnd.random() * 7, 4, 'Y') @ Matrix.Diagonal((1, .45, .55, 1))
        bmesh.ops.create_icosphere(bm, subdivisions=1, radius=.024, matrix=M)
    obj("seeds", bm, seed)
    bpy.context.scene.collection.objects  # kameraya hafif eğik
    for o in bpy.context.collection.objects:
        if o.type == 'MESH': o.rotation_euler = (rad(-6), 0, rad(14))
    render(path, (0, 0), 1.45, 192, 192)

def crate(path):
    reset()
    woods = [material(f"wood{i}", a, .65, .8, 26, b, 5, stretch=s) for i, (a, b, s) in enumerate(
        [("8f5c2e", "bd874a", (1, 6, 14)), ("7d4d26", "a9743c", (14, 6, 1)), ("9a6a38", "c99a5c", (6, 6, 6))])]
    iron = material("iron", "4a4540", .45, .4, 90, metal=.85)
    root = bpy.data.objects.new("root", None); bpy.context.collection.objects.link(root)
    def board(c, size, mat, roty=0):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Diagonal((*size, 1)))
        o = obj("b", bm, mat, root, smooth=False); o.location = c; o.rotation_euler = (0, roty, 0)
        b = o.modifiers.new("b", "BEVEL"); b.width = .012; b.segments = 2
    board((0, .04, .5), (.96, .9, .96), woods[1])
    for k in range(5): board((0, -.43, .116 + k * .192), (.9, .05, .18), woods[0])
    for x in (-.44, .44): board((x, -.47, .5), (.13, .06, 1.0), woods[1])
    for z in (.065, .935): board((0, -.485, z), (1.02, .06, .13), woods[0])
    board((0, -.475, .5), (1.04, .05, .12), woods[0], rad(-45))
    bm = bmesh.new()
    for x in (-.44, .44):
        for z in (.065, .935): ball(bm, (x, -.525, z), .024, (1, .5, 1))
    obj("nails", bm, iron, root)
    root.rotation_euler = (0, 0, rad(18))
    render(path, (0, .52), 1.36, 192, 192)

def gull(path, wing):
    reset()
    white = material("white", "eceae6", .75, .35, 110, "dddbd6", 30, stretch=(1, 3, 5)); grey = material("grey", "8e9aa6", .7, .4, 90, "7c8894", 22, stretch=(2, 2, 7))
    black = material("black", "1d1d22", .6, .3, 90); beak = material("beak", "e8a21c", .35); red = material("red", "c2361f", .4); eye = material("eye", "151008", .1)
    root = bpy.data.objects.new("root", None); bpy.context.collection.objects.link(root)
    # sola bakar (-X)
    blob("body", [("c", v(-.2, 0, 0), v(.22, 0, .02), .15, .09), ("c", v(-.22, 0, .03), v(-.36, 0, .13), .1, .072),
                  ("b", v(-.39, 0, .15), .082), ("c", v(.22, 0, .02), v(.46, 0, .04), .075, .02)], white, root, .006)
    blob("beak", [("c", v(-.455, 0, .14), v(-.58, 0, .115), .028, .009)], beak, root, .003, smooth=1)
    blob("spot", [("b", v(-.545, 0, .108), .011)], red, root, .002, smooth=0)
    bm = bmesh.new(); ball(bm, v(-.425, -.072, .17), .015); obj("eye", bm, eye, root)
    for side in (-1, 1):
        def wingmesh(name, pts, mat, thick):
            bm = bmesh.new(); vs = [bm.verts.new(p) for p in pts]; bm.faces.new(vs)
            o = obj(name, bm, mat, root, smooth=False)
            s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = thick; s.offset = 0
            b = o.modifiers.new("b", "BEVEL"); b.width = .006
        lift = wing
        S = lambda x, t, dz=0: v(x, side * (.08 + t * .62), .05 + lift * t * .46 + dz)
        wingmesh("w1", [S(-.2, 0), S(-.14, .35, .05 * lift), S(-.02, .7, .04 * lift), S(.16, .7), S(.2, .4), S(.2, 0)], grey, .028)
        wingmesh("w2", [S(-.02, .7, .04 * lift), S(.22, 1.05), S(.3, 1.02), S(.16, .7)], black, .016)
    blob("tail", [("c", v(.4, 0, .045), v(.55, -.035, .05), .026, .012), ("c", v(.4, 0, .045), v(.55, .035, .05), .026, .012)], white, root, .005)
    root.rotation_euler = (rad(14), 0, rad(8))
    render(path, (-.02, .08), 1.45, 256, 224)

def sheet(files, name, cols):
    ims = [Image.open(f).convert("RGBA") for f in files]; w, h = ims[0].size
    out = Image.new("RGBA", (w * cols, h * math.ceil(len(ims) / cols)))
    for i, im in enumerate(ims): out.paste(im, (i % cols * w, i // cols * h))
    out.save(os.path.join(OUT, name + ".webp"), quality=92, method=6)

only = os.environ.get("ONLY")
frames = []
for i, p in enumerate(poses):
    f = os.path.join(TMP, f"h{i}.png"); frames.append(f)
    if not only or f"h{i}" in only.split(","): character(f, **p)
for name, fn in [("simit", simit), ("crate", crate), ("gull0", lambda p: gull(p, 1)), ("gull1", lambda p: gull(p, -.6))]:
    if not only or name in only.split(","): fn(os.path.join(TMP, name + ".png"))
if not only:
    sheet(frames, "hero", 4)
    sheet([os.path.join(TMP, "gull0.png"), os.path.join(TMP, "gull1.png")], "gull", 2)
    for n in ("simit", "crate"): sheet([os.path.join(TMP, n + ".png")], n, 1)
