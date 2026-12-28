# Referans görselli karakterlerin ortak ışık, görüntü ve dışa aktarma adımları.
# Çağıran dosya build(parent), NO (sıra numarası) ve HEDEF (görüntü orta yüksekliği, ölçek) tanımlar.
# ---------- ışık ----------
def studio(scene):
    world = bpy.data.worlds.new("w"); scene.world = world; world.use_nodes = True
    bg = world.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = lin("#d6d6da"); bg.inputs["Strength"].default_value = .75
    def area(p, color, energy, size):
        l = bpy.data.lights.new("a", "AREA"); l.color = lin(color)[:3]; l.energy = energy; l.size = size
        o = bpy.data.objects.new("a", l); scene.collection.objects.link(o); o.location = p
        o.rotation_mode = "QUATERNION"; o.rotation_quaternion = (Vector((0, 0, 1.5)) - Vector(p)).to_track_quat("-Z", "Y")
    area((-4, -5, 5), "#fff0da", 320, 3); area((5, -2, 2), "#dce6ff", 110, 4); area((1, 5, 4), "#ffe2bc", 200, 3)

def shoot(scene, angle, w, h, scale, zc, path):
    cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"; cam.ortho_scale = scale
    co = bpy.data.objects.new("c", cam); scene.collection.objects.link(co)
    d = Vector((math.sin(angle), -math.cos(angle), 0))
    co.location = Vector((0, 0, zc)) + d * 12; co.rotation_mode = "QUATERNION"; co.rotation_quaternion = (-d).to_track_quat("-Z", "Y"); scene.camera = co
    scene.render.resolution_x, scene.render.resolution_y = w, h
    scene.render.filepath = path; bpy.ops.render.render(write_still=True)

def setup_render(scene, samples):
    scene.render.engine = "CYCLES"; scene.render.film_transparent = True
    scene.cycles.samples = samples; scene.cycles.use_denoising = True
    scene.view_settings.view_transform = "Standard"

if not EXPORT:
    build(None); studio(scene); setup_render(scene, int(os.environ.get("SAMPLES", "48")))
    views = []
    for i, ang in enumerate([0, math.pi / 2, math.pi, -math.pi / 2]):   # ön, sağ, arka, sol
        p = os.path.join(OUT, "v%d.png" % i); shoot(scene, ang, 512, 512, SCALE, MID, p); views.append(Image.open(p).convert("RGBA"))
    sheet = Image.new("RGBA", (1536, 1024), (208, 208, 210, 255)); dr = ImageDraw.Draw(sheet)
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 22)
    for (x, y), im, name in zip([(0, 0), (512, 0), (1024, 0), (0, 512)], views, ["ÖN", "SAĞ", "ARKA", "SOL"]):
        sheet.alpha_composite(im, (x, y)); dr.text((x + 256, y + 492), name, font=font, fill=(50, 50, 55, 255), anchor="mm")
    for x in (512, 1024): dr.line([(x, 0), (x, 1024)], fill=(170, 170, 174, 255), width=2)
    dr.line([(0, 512), (1536, 512)], fill=(170, 170, 174, 255), width=2)
    # kalan iki kare: yakın plan
    p = os.path.join(OUT, "yakin.png"); shoot(scene, -.55, 1024, 512, SCALE * .94, CLOSE, p); sheet.alpha_composite(Image.open(p).convert("RGBA"), (512, 512))
    dr.text((1024, 1004), "YAKIN", font=font, fill=(50, 50, 55, 255), anchor="mm")
    sheet.convert("RGB").save(os.path.join(OUT, "karsilastirma.jpg"), quality=93)
    print("bitti")
else:
    root = build(None); bpy.context.view_layer.update()
    # kolları oyundaki duruşa indir
    bpy.context.view_layer.update()
    for o in scene.collection.objects:
        if "_kol_" in o.name:
            o.rotation_euler.y = math.radians(52) * (1 if o.name.endswith("sag") else -1)
    # seçim portresi
    studio(scene); setup_render(scene, 48)
    shoot(scene, 0, 270, 300, PSCALE, PMID, os.path.join(OUT, "p%d.png" % NO))
    for o in list(scene.collection.objects):
        if o.type in ("LIGHT", "CAMERA"): bpy.data.objects.remove(o, do_unlink=True)
    im = Image.open(os.path.join(OUT, "p%d.png" % NO)).convert("RGBA"); bg = Image.new("RGBA", im.size, (232, 211, 208, 255)); bg.alpha_composite(im); bg.convert("RGB").save(os.path.join(OUT, "p%d.png" % NO))
    bpy.context.view_layer.update()
    scene.render.engine = "CYCLES"; scene.world.light_settings.distance = .35
    dg = bpy.context.evaluated_depsgraph_get(); groups = {}
    for o in [o for o in scene.collection.objects if o.type == "MESH"]:
        pivot = o.parent; key = pivot.name.split("_", 1)[1]
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
        me.transform(Matrix.Translation(-pivot.matrix_world.translation) @ o.matrix_world)
        groups.setdefault(key, (pivot.matrix_world.translation.copy(), []))[1].append(me)
    for o in list(scene.collection.objects): bpy.data.objects.remove(o, do_unlink=True)
    joined = []
    for key, (where, meshes) in groups.items():
        objs = []
        for me in meshes:
            o = bpy.data.objects.new("p", me); scene.collection.objects.link(o); objs.append(o)
        bpy.ops.object.select_all(action="DESELECT")
        for o in objs: o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join()
        o = bpy.context.view_layer.objects.active; o.name = key; o.data.name = key; o.location = where; joined.append(o)
    bpy.ops.object.select_all(action="DESELECT")
    for o in joined:
        o.select_set(True)
        while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
        o.data.uv_layers.new(name="UVMap")
    bpy.context.view_layer.objects.active = joined[0]
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.0015)
    bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=.0015, rotate=True)
    bpy.ops.object.mode_set(mode="OBJECT")
    mats = {m for o in joined for m in o.data.materials}; maps = {}
    for name, kind, args, samples in [("renk", "DIFFUSE", {"pass_filter": {"COLOR"}}, 4), ("golge", "AO", {}, 48), ("normal", "NORMAL", {}, 8)]:
        img = bpy.data.images.new(name, 1024, 1024, alpha=False)
        if name != "renk": img.colorspace_settings.name = "Non-Color"
        for m in mats:
            node = m.node_tree.nodes.get("bake") or m.node_tree.nodes.new("ShaderNodeTexImage"); node.name = "bake"; node.image = img; m.node_tree.nodes.active = node
        scene.cycles.samples = samples; bpy.ops.object.bake(type=kind, margin=4, **args)
        path = os.path.join(OUT, "k%d_%s.png" % (NO, name)); img.filepath_raw = path; img.file_format = "PNG"; img.save(); maps[name] = path
    from PIL import ImageChops, ImageFilter
    def doldur(im):   # atlastaki boş (siyah) aralıkları komşu renkle doldur: uzaktan siyah benek çıkmasın
        mask = im.convert("L").point(lambda v: 255 if v > 0 else 0)
        for _ in range(24):
            im = Image.composite(im, im.filter(ImageFilter.MaxFilter(3)), mask); mask = mask.filter(ImageFilter.MaxFilter(3))
        return im
    doldur(Image.open(maps["normal"]).convert("RGB")).save(maps["normal"])
    col = Image.open(maps["renk"]).convert("RGB"); ao = Image.open(maps["golge"]).convert("L").point(lambda v: int(255 * (globals().get("AO_TABAN", .5) + (1 - globals().get("AO_TABAN", .5)) * v / 255)))
    doldur(ImageChops.multiply(col, Image.merge("RGB", (ao, ao, ao)))).save(os.path.join(OUT, "k%d_renk.jpg" % NO), quality=92)
    for f in ("renk", "golge"): os.remove(maps[f])
    flat = bpy.data.materials.new("m%d" % NO)
    for o in joined:
        o.data.materials.clear(); o.data.materials.append(flat)
        for poly in o.data.polygons: poly.material_index = 0
    bpy.ops.object.select_all(action="DESELECT")
    for o in joined: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "k%d.glb" % NO), export_format="GLB", use_selection=True, export_cameras=False, export_lights=False, export_tangents=True)
    print("bitti üçgen", sum(len(p.vertices) - 2 for o in joined for p in o.data.polygons))
