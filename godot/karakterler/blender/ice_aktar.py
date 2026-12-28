# Dışarıda üretilmiş tek parça GLB karakterleri (T duruşu, ~1 milyon üçgen) oyunun 6 parçalı düzenine çevirir.
#   python -I ice_aktar.py <Ad> <kaynak.glb> <çıktı klasörü>
# Adımlar: sadeleştir, eklem yerlerinden kes, yüksek modelden renk + normal + gölge pişir, kolları indir.
import bpy, bmesh, math, os, sys
from mathutils import Vector, Matrix
from PIL import Image, ImageChops, ImageFilter

NAME, SRC, OUT = sys.argv[-3:]
# Ölçüler kaynak modelin birimindedir (Blender: z yukarı, -y ön).
#   no: oyundaki sıra, boy: oyundaki yükseklik, boyun: baş kesimi, kalca: bacak kesimi,
#   omuz: kol kesimi |x|, kol: kolun z aralığı, aci: kolun indirileceği açı, sakal: başa dahil ön bölge
P = {
    "Tink":   {"no": 1, "boy": 2.98, "boyun": .752, "kalca": .295, "omuz": .172, "kol": (.56, .74), "aci": 55},
    "Timber": {"no": 2, "boy": 3.03, "boyun": .645, "kalca": .360, "omuz": .170, "kol": (.45, .68), "aci": 52},
    "Alder":  {"no": 4, "boy": 3.00, "boyun": .665, "kalca": .262, "omuz": .165, "kol": (.50, .72), "aci": 50, "sakal": (.47, .15)},
    "Mochi":  {"no": 9, "boy": 3.07, "boyun": .574, "kalca": .222, "omuz": .212, "kol": (.36, .575), "aci": 46},
}[NAME]
PARTS = ["govde", "bas", "kol_sol", "kol_sag", "bacak_sol", "bacak_sag"]
os.makedirs(OUT, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
bpy.ops.import_scene.gltf(filepath=SRC)
high = next(o for o in scene.objects if o.type == "MESH")
bpy.context.view_layer.objects.active = high; high.select_set(True)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

# renk pişirirken ışık karışmasın: kaynağın renk dokusunu doğrudan yayınla
hm = high.data.materials[0]; nt = hm.node_tree
bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
colour = bsdf.inputs["Base Color"].links[0].from_socket
emit = nt.nodes.new("ShaderNodeEmission"); nt.links.new(colour, emit.inputs["Color"])
outp = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")

# ---------- sadeleştirme ----------
low = high.copy(); low.data = high.data.copy(); scene.collection.objects.link(low)
bm = bmesh.new(); bm.from_mesh(low.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bm.to_mesh(low.data); bm.free()
bpy.ops.object.select_all(action="DESELECT"); low.select_set(True); bpy.context.view_layer.objects.active = low
mod = low.modifiers.new("d", "DECIMATE"); mod.ratio = 38000 / len(low.data.polygons)
bpy.ops.object.modifier_apply(modifier=mod.name)

# ---------- eklem yerlerinden kesme ----------
# parça numarası malzeme yuvasında tutulur; yuvalar kesmeden önce açılmalı (sonradan temizlemek numaraları sıfırlar)
low.data.materials.clear()
mats = []
for n in PARTS:
    m = bpy.data.materials.new(n); m.use_nodes = True; low.data.materials.append(m); mats.append(m)
bm = bmesh.new(); bm.from_mesh(low.data)
def cut(co, no):
    bmesh.ops.bisect_plane(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces), plane_co=co, plane_no=no)
cut((0, 0, P["boyun"]), (0, 0, 1)); cut((0, 0, P["kalca"]), (0, 0, 1))
for x in (-P["omuz"], P["omuz"]): cut((x, 0, 0), (1, 0, 0))
def part_of(c):
    if abs(c.x) > P["omuz"] and P["kol"][0] < c.z < P["kol"][1]: return "kol_sag" if c.x > 0 else "kol_sol"
    if c.z > P["boyun"]: return "bas"
    if "sakal" in P and c.z > P["sakal"][0] and abs(c.x) < P["sakal"][1] and c.y < -.10: return "bas"
    if c.z < P["kalca"]: return "bacak_sag" if c.x > 0 else "bacak_sol"
    return "govde"
tag = {f: PARTS.index(part_of(f.calc_center_median())) for f in bm.faces}
# her parçayı ayırıp kesik ağızlarını kapat
bmesh.ops.split_edges(bm, edges=[e for e in bm.edges if len({tag[f] for f in e.link_faces}) > 1])
for f in bm.faces: f.material_index = tag[f]
for i in range(len(PARTS)):
    edges = {e for f in bm.faces if f.material_index == i for e in f.edges if e.is_boundary}
    if edges:
        for f in bmesh.ops.holes_fill(bm, edges=list(edges), sides=0)["faces"]: f.material_index = i
# eklem noktaları (kaynak birimde)
def centre(vs): return sum(vs, Vector()) / len(vs)
def verts(i): return [v.co.copy() for f in bm.faces if f.material_index == i for v in f.verts]
pivot = {"govde": Vector((0, 0, P["kalca"] + .02))}
pivot["bas"] = Vector((0, 0, P["boyun"]))
for n in ("kol_sol", "kol_sag"):
    side = 1 if n.endswith("sag") else -1
    near = [c for c in verts(PARTS.index(n)) if abs(c.x) < P["omuz"] + .03]
    c = centre(near); pivot[n] = Vector((side * (P["omuz"] + .005), c.y, c.z))
for n in ("bacak_sol", "bacak_sag"):
    near = [c for c in verts(PARTS.index(n)) if c.z > P["kalca"] - .04]
    c = centre(near); pivot[n] = Vector((c.x, c.y, P["kalca"] + .015))
bm.to_mesh(low.data); bm.free()

while low.data.uv_layers: low.data.uv_layers.remove(low.data.uv_layers[0])
low.data.uv_layers.new(name="UVMap")
bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.001)
bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=.0012, rotate=True)
bpy.ops.object.mode_set(mode="OBJECT")
for p in low.data.polygons: p.use_smooth = True

# ---------- pişirme ----------
scene.render.engine = "CYCLES"
world = bpy.data.worlds.new("w"); scene.world = world; world.light_settings.distance = .12
SIZE = 2048
def bake(name, kind, samples, from_high):
    img = bpy.data.images.new(name, SIZE, SIZE, alpha=False)
    if name != "renk": img.colorspace_settings.name = "Non-Color"
    for m in mats:
        node = m.node_tree.nodes.get("bake") or m.node_tree.nodes.new("ShaderNodeTexImage")
        node.name = "bake"; node.image = img; m.node_tree.nodes.active = node
    bpy.ops.object.select_all(action="DESELECT")
    high.hide_render = not from_high
    if from_high: high.select_set(True)
    low.select_set(True); bpy.context.view_layer.objects.active = low
    scene.cycles.samples = samples
    bpy.ops.object.bake(type=kind, margin=6, use_selected_to_active=from_high, cage_extrusion=.008, max_ray_distance=.03)
    path = os.path.join(OUT, name + ".png"); img.filepath_raw = path; img.file_format = "PNG"; img.save()
    im = Image.open(path).convert("RGB"); os.remove(path); return im
nt.links.new(emit.outputs[0], outp.inputs["Surface"])
renk = bake("renk", "EMIT", 4, True)
nt.links.new(bsdf.outputs[0], outp.inputs["Surface"])
normal = bake("normal", "NORMAL", 4, True)
golge = bake("golge", "AO", 32, False).convert("L")

def doldur(im):   # atlastaki boş (siyah) aralıkları komşu renkle doldur
    mask = im.convert("L").point(lambda v: 255 if v > 0 else 0)
    for _ in range(16):
        im = Image.composite(im, im.filter(ImageFilter.MaxFilter(3)), mask); mask = mask.filter(ImageFilter.MaxFilter(3))
    return im
ao = golge.point(lambda v: int(255 * (.72 + .28 * v / 255)))   # kaynak dokuda gölge zaten var: hafif tut
doldur(ImageChops.multiply(renk, Image.merge("RGB", (ao, ao, ao)))).save(os.path.join(OUT, "k%d_renk.jpg" % P["no"]), quality=90)
doldur(normal).resize((1024, 1024), Image.LANCZOS).save(os.path.join(OUT, "k%d_normal.png" % P["no"]))

# ---------- parçalara ayırma, ölçekleme, kolları indirme ----------
bpy.data.objects.remove(high, do_unlink=True)
bpy.ops.object.select_all(action="DESELECT"); low.select_set(True); bpy.context.view_layer.objects.active = low
bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.separate(type="MATERIAL"); bpy.ops.object.mode_set(mode="OBJECT")
objs = [o for o in scene.objects if o.type == "MESH"]
height = max((o.matrix_world @ v.co).z for o in objs for v in o.data.vertices)
S = P["boy"] / height
flat = bpy.data.materials.new("m%d" % P["no"])
assert len(objs) == len(PARTS), "parça sayısı %d" % len(objs)
named = []
for o in objs:
    n = o.data.materials[o.data.polygons[0].material_index].name
    at = pivot[n]
    turn = Matrix.Identity(4)
    if n.startswith("kol"):
        turn = Matrix.Rotation(math.radians(P["aci"]) * (1 if n.endswith("sag") else -1), 4, "Y")
    o.data.transform(Matrix.Scale(S, 4) @ turn @ Matrix.Translation(-at))
    o.location = at * S
    named.append((o, n))
for o, n in named: o.name = "_" + n
for o, n in named:
    o.name = n; o.data.name = n
    o.data.materials.clear(); o.data.materials.append(flat)
    for p in o.data.polygons: p.material_index = 0
bpy.ops.object.select_all(action="SELECT")
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "k%d.glb" % P["no"]), export_format="GLB", use_selection=True, export_cameras=False, export_lights=False, export_tangents=True)
tris = sum(len(p.vertices) - 2 for o, _ in named for p in o.data.polygons)

# ---------- seçim portresi (oyundakilerle aynı ışık ve kadraj) ----------
for o, n in named:
    m = bpy.data.materials.new("r_" + n); m.use_nodes = True; t = m.node_tree
    b = next(x for x in t.nodes if x.type == "BSDF_PRINCIPLED"); b.inputs["Roughness"].default_value = .85
    tex = t.nodes.new("ShaderNodeTexImage"); tex.image = bpy.data.images.load(os.path.join(OUT, "k%d_renk.jpg" % P["no"]))
    t.links.new(tex.outputs["Color"], b.inputs["Base Color"])
    o.data.materials.clear(); o.data.materials.append(m)
def lin(h): return [((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (1, 3, 5)]
world.use_nodes = True; bg = world.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = lin("#d6d6da") + [1]; bg.inputs["Strength"].default_value = .75
for at, col, energy, size in [((-4, -5, 5), "#fff0da", 320, 3), ((5, -2, 2), "#dce6ff", 110, 4), ((1, 5, 4), "#ffe2bc", 200, 3)]:
    l = bpy.data.lights.new("a", "AREA"); l.color = lin(col); l.energy = energy; l.size = size
    o = bpy.data.objects.new("a", l); scene.collection.objects.link(o); o.location = at
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = (Vector((0, 0, 1.5)) - Vector(at)).to_track_quat("-Z", "Y")
cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"; cam.ortho_scale = P["boy"] * .78
co = bpy.data.objects.new("c", cam); scene.collection.objects.link(co); scene.camera = co
co.location = (0, -12, P["boy"] * .66); co.rotation_euler = (math.pi / 2, 0, 0)
scene.render.film_transparent = True; scene.cycles.samples = 48; scene.view_settings.view_transform = "Standard"
scene.render.resolution_x, scene.render.resolution_y = 270, 300
pp = os.path.join(OUT, "p%d.png" % P["no"]); scene.render.filepath = pp; bpy.ops.render.render(write_still=True)
im = Image.open(pp).convert("RGBA"); back = Image.new("RGBA", im.size, (232, 211, 208, 255)); back.alpha_composite(im); back.convert("RGB").save(pp)
print("bitti", NAME, "üçgen", tris, {n: [round(v, 2) for v in pivot[n] * S] for n in PARTS})
