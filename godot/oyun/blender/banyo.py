# Banyo bölümü: sabit sahneyi kurar, ışığı tek dokuya pişirir, çarpışma kutularını yazar.
#   python banyo.py <godot/oyun/stages/banyo>
# Ölçüler Godot koordinatıdır: x sağa, y yukarı, z kameraya doğru (Blender'da x, -z, y).
import bpy, bmesh, math, os, sys, json, random
from mathutils import Vector

OUT = sys.argv[-1]; os.makedirs(OUT, exist_ok=True); random.seed(5)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
SOLIDS = []

def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]

MATS = {}
def mat(color, rough=.7, emit=0.0):
    key = (color, rough, emit)
    if key in MATS: return MATS[key]
    m = bpy.data.materials.new("m%d" % len(MATS)); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(color); b.inputs["Roughness"].default_value = rough
    if emit: b.inputs["Emission Color"].default_value = lin(color); b.inputs["Emission Strength"].default_value = emit
    MATS[key] = m; return m

# dünya konumuna göre fayans (axis "floor": x-y düzlemi, "wall": yatay+yükseklik)
def tiles(name, a, b, grout, size, axis):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; bsdf = nt.nodes["Principled BSDF"]
    geo = nt.nodes.new("ShaderNodeNewGeometry"); sep = nt.nodes.new("ShaderNodeSeparateXYZ"); comb = nt.nodes.new("ShaderNodeCombineXYZ")
    nt.links.new(geo.outputs["Position"], sep.inputs[0])
    if axis == "floor":
        nt.links.new(sep.outputs["X"], comb.inputs["X"]); nt.links.new(sep.outputs["Y"], comb.inputs["Y"])
    else:
        add = nt.nodes.new("ShaderNodeMath"); add.operation = "ADD"
        nt.links.new(sep.outputs["X"], add.inputs[0]); nt.links.new(sep.outputs["Y"], add.inputs[1])
        nt.links.new(add.outputs[0], comb.inputs["X"]); nt.links.new(sep.outputs["Z"], comb.inputs["Y"])
    br = nt.nodes.new("ShaderNodeTexBrick"); br.offset = 0.0
    br.inputs["Color1"].default_value = lin(a); br.inputs["Color2"].default_value = lin(b); br.inputs["Mortar"].default_value = lin(grout)
    br.inputs["Scale"].default_value = 1.0; br.inputs["Mortar Size"].default_value = .035; br.inputs["Brick Width"].default_value = size; br.inputs["Row Height"].default_value = size
    nt.links.new(comb.outputs[0], br.inputs["Vector"]); nt.links.new(br.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = .35
    return m

def add(bm, material, smooth=False):
    me = bpy.data.meshes.new("p"); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new("p", me); scene.collection.objects.link(o); me.materials.append(material)
    if smooth:
        for p in me.polygons: p.use_smooth = True
    return o

def box(x0, x1, y0, y1, z0, z1, m, bevel=.08, solid=False):
    if isinstance(m, str): m = mat(m)
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); size = Vector((x1 - x0, z1 - z0, y1 - y0))
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    b = min(bevel, min(size) * .45)
    if b > .004: bmesh.ops.bevel(bm, geom=list(bm.edges), offset=b, segments=3, affect="EDGES", profile=.6, clamp_overlap=True)
    o = add(bm, m); o.location = ((x0 + x1) / 2, -(z0 + z1) / 2, (y0 + y1) / 2)
    if solid: SOLIDS.append([x0, x1, y0, y1, z0, z1])
    return o

def solid(x0, x1, y0, y1, z0, z1): SOLIDS.append([x0, x1, y0, y1, z0, z1])

def cyl(x, z, y0, y1, r, color, r2=None, rough=.6, emit=0.0, seg=32):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=y1 - y0)
    o = add(bm, mat(color, rough, emit)); o.location = (x, -z, (y0 + y1) / 2)
    mod = o.modifiers.new("b", "BEVEL"); mod.width = min(.06, (y1 - y0) * .3, r * .3); mod.segments = 2; mod.limit_method = "ANGLE"
    return o

def ball(x, y, z, r, color, s=(1, 1, 1), emit=0.0):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=3, radius=r)
    o = add(bm, mat(color, .5, emit), True); o.location = (x, -z, y); o.scale = (s[0], s[2], s[1]); return o

def rod(a, b, r, color, rough=.3):
    a = Vector((a[0], -a[2], a[1])); b = Vector((b[0], -b[2], b[1])); d = b - a
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=16, radius1=r, radius2=r, depth=d.length)
    o = add(bm, mat(color, rough), True); o.location = (a + b) / 2; o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y")

# ---------- kabuk ----------
floor = tiles("zemin", "#d9ccb8", "#8fbcb4", "#6d5f57", 1.6, "floor")
wall = tiles("duvar", "#7fb7c9", "#90c4d0", "#e8e4da", 1.25, "wall")
upper = mat("#f0d9c0", .9)
box(-11.6, 11.6, -.6, 0, -8.6, 10.5, floor, .02); solid(-12, 12, -1, 0, -9, 11)
# arka duvar, sol duvar (kapı boşluklu), sağ duvar
box(-11.6, 11.6, 0, 4.6, -8.6, -8, wall, .02); box(-11.6, 11.6, 4.6, 9, -8.6, -8.05, upper, .02); solid(-12, 12, 0, 12, -9, -8)
box(11, 11.6, 0, 4.6, -8, 8, wall, .02); box(11.05, 11.6, 4.6, 9, -8, 8, upper, .02); solid(11, 12, 0, 12, -8, 8)
for z0, z1 in [(-8, 2.4), (6.0, 8)]:
    box(-11.6, -11, 0, 4.6, z0, z1, wall, .02); box(-11.6, -11.05, 4.6, 9, z0, z1, upper, .02); solid(-12, -11, 0, 12, z0, z1)
box(-11.6, -11.05, 4.6, 9, 2.4, 6.0, upper, .02); solid(-12, -11, 4.6, 12, 2.4, 6.0)
box(-13.2, -11.6, -.6, 0, 2.4, 6.0, "#3b2a52", .02)
box(-13.3, -13.1, 0, 4.6, 2.2, 6.2, mat("#ffd58a", .9, 2.2), .02)      # kapının ardındaki ışık
solid(-14, -13, 0, 12, 2, 7); solid(-13, -11, 0, 5, 1.9, 2.4); solid(-13, -11, 0, 5, 6, 6.5)
for z in (2.3, 6.1): box(-11.1, -10.9, 0, 4.9, z - .15, z + .15, "#b3764a")
box(-11.1, -10.9, 4.6, 5.0, 2.15, 6.25, "#b3764a")
for x in (-12, 12): solid(min(x, x * 1.1), max(x, x * 1.1), 0, 12, -9, 14)
solid(-12, 12, 0, 12, 10.5, 11)
for a in (-8.0,): box(-11, 11, 4.55, 4.8, a, a + .12, "#e2a06a"); box(10.88, 11, 4.55, 4.8, -8, 8, "#e2a06a")

# ---------- küvet ----------
tub = mat("#f6f1ea", .25)
TX0, TX1, TZ0, TZ1, TH = -8.4, 4.4, -8.0, -2.4, 2.2
box(TX0, TX1, 0, .25, TZ0, TZ1, tub, .05, True)
box(TX0, TX1, .2, TH, TZ1 - .65, TZ1, tub, .25, True)
box(TX0, TX1, .2, TH, TZ0, TZ0 + .55, tub, .2, True)
box(TX0, TX0 + .65, .2, TH, TZ0 + .5, TZ1 - .6, tub, .25, True)
box(TX1 - .65, TX1, .2, TH, TZ0 + .5, TZ1 - .6, tub, .25, True)
box(TX0 + .1, TX1 - .1, .25, .5, TZ1 - .02, TZ1 + .04, "#d9a441", .02)   # altın şerit
for x in (TX0 + .5, TX1 - .5): ball(x, .2, TZ1 - .05, .32, "#d9a441", (1, .9, .8))
cyl(-2, -5.2, .25, .29, .55, "#8a8f99", rough=.25)                      # gider
cyl(-2, -5.2, .29, .3, .36, "#23222a")
# musluk
rod((-9.3, 2.0, -5.2), (-9.3, 3.9, -5.2), .2, "#d9dde6"); rod((-9.3, 3.9, -5.2), (-7.3, 3.9, -5.2), .2, "#d9dde6"); rod((-7.3, 3.9, -5.2), (-7.3, 3.4, -5.2), .23, "#d9dde6")
box(-10.3, -8.4, 0, 2.0, -6.6, -3.8, "#c9b49a", .15, True)
for z, c in [(-6.1, "#d8473a"), (-4.3, "#2f7ac6")]: cyl(-9.3, z, 2.0, 2.45, .28, "#d9dde6", rough=.3); ball(-9.3, 2.55, z, .2, c)
# sabun rafı (yalnız ördekten sıçrayarak çıkılır)
box(-.2, 3.4, 5.25, 5.6, -8, -6.1, "#b3764a", .08, True)
for x in (.2, 3.0): rod((x, 4.4, -8), (x, 5.3, -6.6), .09, "#d9a441")
box(.0, .5, 5.6, 6.5, -7.8, -7.3, "#9a78c0", .2); cyl(.25, -7.55, 6.5, 6.75, .16, "#f4ecd8")
# tabure
box(-4.6, -2.8, .8, 1.15, -1.9, -.3, "#c98a52", .1, True)
for x in (-4.4, -3.0):
    for z in (-1.7, -.5): cyl(x, z, 0, .85, .14, "#a86b3c")
# dolap (tıpa üstünde)
box(7.4, 10.6, 0, 1.5, -.6, 2.2, "#4f8a7a", .12, True)
box(7.35, 7.45, .15, 1.3, -.4, .75, "#5f9d8c", .04); box(7.35, 7.45, .15, 1.3, .85, 2.0, "#5f9d8c", .04)
for z in (.55, 1.05): ball(7.3, .8, z, .1, "#d9a441")
# klozet ve lavabo (sağ duvar)
cyl(9.2, -5.4, 0, 1.5, .75, "#f6f1ea", r2=1.0, rough=.25); solid(8.2, 10.2, 0, 1.9, -6.4, -4.4)
cyl(9.2, -5.4, 1.5, 1.85, 1.15, "#f6f1ea", rough=.25); box(10.1, 11, 1.4, 4.0, -6.4, -4.4, "#f6f1ea", .3, True)
cyl(10.0, -2.2, 0, 2.6, .35, "#f6f1ea", r2=.5, rough=.25); box(8.9, 11, 2.6, 3.2, -3.4, -1.0, tub, .25, True)
rod((10.6, 3.2, -2.2), (10.6, 3.8, -2.2), .1, "#d9dde6"); rod((10.6, 3.8, -2.2), (9.9, 3.8, -2.2), .1, "#d9dde6")
# ayna (arka duvar, varsayılan bakışta görünür)
for x0, x1, y0, y1 in [(5.8, 9.8, 4.75, 5.0), (5.8, 9.8, 2.3, 2.55), (5.8, 6.05, 2.5, 4.8), (9.55, 9.8, 2.5, 4.8)]: box(x0, x1, y0, y1, -8.05, -7.82, "#d9a441", .08)
box(6.0, 9.6, 2.5, 4.8, -8.06, -7.94, mat("#a9c6d4", .1), .01)
# pencere (sağ duvar)
box(10.98, 11.1, 5.2, 8.0, -4.0, -.4, mat("#bfe4ff", .9, 1.6), .01)
for y0, y1, z0, z1 in [(5.0, 5.25, -4.2, -.2), (7.95, 8.2, -4.2, -.2), (5.2, 8, -4.2, -3.95), (5.2, 8, -.45, -.2), (5.2, 8, -2.32, -2.08), (6.5, 6.7, -4, -.4)]:
    box(10.85, 11.12, y0, y1, z0, z1, "#f4ecd8", .04)
# havlu, askı, paspas, tuvalet kâğıdı, sepet, şişeler, oyuncaklar
rod((-7.5, 6.2, -7.7), (-4.5, 6.2, -7.7), .08, "#d9a441")
box(-7.0, -5.0, 3.5, 6.3, -7.85, -7.62, "#e2604a", .1); box(-7.0, -5.0, 4.0, 4.3, -7.66, -7.58, "#f6d8a8", .02)
box(-3.0, 3.4, 0, .06, 1.2, 5.0, "#e88fa0", .02); box(-2.6, 3.0, .05, .09, 1.6, 4.6, "#f4c6ce", .02)
for y in (0, 1.0): cyl(5.8, -7.0, y, y + .95, .75, "#f7f2ea", rough=.9); cyl(5.8, -7.0, y + .94, y + .96, .25, "#8a6a50")
solid(5.1, 6.5, 0, 1.95, -7.7, -6.3)
cyl(6.6, 9.2, 0, 2.2, 1.0, "#c99a66", r2=1.2, rough=.95); solid(5.4, 7.8, 0, 2.2, 8.1, 10.3)
for y in (.5, 1.1, 1.7): cyl(6.6, 9.2, y, y + .12, 1.08 + y * .09, "#a8784a")
ball(6.4, 2.35, 9.0, .5, "#9fd0e0"); ball(7.0, 2.3, 9.4, .4, "#f2bd2c")
for i, (c, h) in enumerate([("#57b8a4", 1.3), ("#f2b51c", 1.0), ("#e8607a", 1.6)]):
    x = 7.8 + i * .75; cyl(x, -7.4, 0, h, .3, c, rough=.3); cyl(x, -7.4, h, h + .25, .14, "#f4ecd8")
solid(7.4, 9.7, 0, 1.2, -7.8, -7.0)
for x, z, c in [(2.0, 7.6, "#d8473a"), (3.0, 8.1, "#2f7ac6"), (2.6, 7.0, "#62a83a")]: box(x - .3, x + .3, 0, .6, z - .3, z + .3, c, .07, True)
# düğme ve pedal yuvaları
for x, z in [(-10, -.9), (6.2, -1.2), (4.2, 5.8), (-5.5, 3.6), (8.6, 6.4)]: cyl(x, z, 0, .06, .95, "#6d5f57")

json.dump({"solids": SOLIDS}, open(os.path.join(OUT, "duzen.json"), "w"))

# ---------- ışık ve pişirme ----------
world = bpy.data.worlds.new("w"); scene.world = world; world.use_nodes = True
bg = world.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = lin("#a9b4e0"); bg.inputs["Strength"].default_value = .55
def light(x, y, z, color, energy, size):
    l = bpy.data.lights.new("a", "AREA"); l.color = lin(color)[:3]; l.energy = energy; l.size = size
    o = bpy.data.objects.new("a", l); scene.collection.objects.link(o); o.location = (x, -z, y)
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = (Vector((0, 2, 0)) - Vector((x, -z, y))).to_track_quat("-Z", "Y")
light(-3, 13, 6, "#ffe2b8", 2300, 5); light(9.5, 7, -2.2, "#cfe8ff", 600, 3); light(-6, 8, -2, "#ffd0a0", 500, 2.5); light(9, 8, 6, "#ffc9d8", 500, 3); light(-12, 3, 4.2, "#ffd58a", 250, 2)

bpy.context.view_layer.update()
objs = [o for o in scene.collection.objects if o.type == "MESH"]
bpy.ops.object.select_all(action="DESELECT")
for o in objs: o.select_set(True)
bpy.context.view_layer.objects.active = objs[0]
bpy.ops.object.convert(target="MESH"); bpy.ops.object.join()
room = bpy.context.view_layer.objects.active; room.name = "banyo"
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
while room.data.uv_layers: room.data.uv_layers.remove(room.data.uv_layers[0])
room.data.uv_layers.new(name="UVMap")
bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.001)
bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=.0012, rotate=True)
bpy.ops.object.mode_set(mode="OBJECT")
SIZE = 2048
img = bpy.data.images.new("bake", SIZE, SIZE, float_buffer=True, alpha=False)
for m in room.data.materials:
    n = m.node_tree.nodes.new("ShaderNodeTexImage"); n.image = img; m.node_tree.nodes.active = n
scene.render.engine = "CYCLES"; scene.cycles.samples = int(os.environ.get("SAMPLES", "128")); scene.cycles.max_bounces = 6
bpy.ops.object.bake(type="COMBINED", pass_filter={"DIRECT", "INDIRECT", "COLOR", "DIFFUSE", "EMIT"}, margin=4)
# gürültü temizliği + sRGB
import numpy as np
from PIL import Image, ImageFilter
px = np.empty(SIZE * SIZE * 4, dtype=np.float32); img.pixels.foreach_get(px)
a = px.reshape(SIZE, SIZE, 4)[::-1, :, :3]
a = a / (1 + np.maximum(a - .8, 0) * .8)   # parlak yerleri yumuşat
a = np.clip(a, 0, 1); a = np.where(a <= .0031308, a * 12.92, 1.055 * a ** (1 / 2.4) - .055)
Image.fromarray((a * 255 + .5).astype(np.uint8)).filter(ImageFilter.MedianFilter(3)).save(os.path.join(OUT, "banyo.jpg"), quality=92)
flat = bpy.data.materials.new("duz"); room.data.materials.clear(); room.data.materials.append(flat)
for p in room.data.polygons: p.material_index = 0
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "banyo.glb"), export_format="GLB", use_selection=True, export_cameras=False, export_lights=False)
print("bitti", len(SOLIDS), "kutu", sum(len(p.vertices) - 2 for p in room.data.polygons), "üçgen")
