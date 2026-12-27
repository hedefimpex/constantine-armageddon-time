# Modeller (Sculta GLB), malzemeler (materials.json + kodla çizilmiş dokular) ve ağ (mesh) yardımcıları.
class_name Assets
extends RefCounted

static var _mats := {}
static var _scenes := {}
static var _data: Dictionary = {}

static func tex(name: String) -> Texture2D:
	return load("res://assets/textures/%s.png" % name)

static func mat(key: String) -> StandardMaterial3D:
	if _mats.has(key):
		return _mats[key]
	if _data.is_empty():
		_data = JSON.parse_string(FileAccess.get_file_as_string("res://assets/materials.json"))
	assert(_data.has(key), "malzeme yok: " + key)
	var d: Dictionary = _data[key]
	var m := StandardMaterial3D.new()
	m.albedo_color = Color(d.color)
	m.roughness = d.rough
	m.metallic = d.metal
	if d.coat > 0.0:
		m.clearcoat_enabled = true
		m.clearcoat = d.coat * 0.6
		m.clearcoat_roughness = d.coatRough
	if d.emitPower > 0.0 and Color(d.emit) != Color.BLACK:
		m.emission_enabled = true
		m.emission = Color(d.emit)
		m.emission_energy_multiplier = d.emitPower
	if d.map != null:
		m.albedo_texture = tex(d.map)
	if d.normal != null and d.depth > 0.0:
		m.normal_enabled = true
		m.normal_texture = tex(d.normal)
		m.normal_scale = d.depth
	# UV yerine üç eksenli kaplama: desen her nesnede aynı sıklıkta olur
	m.uv1_triplanar = true
	m.uv1_scale = Vector3.ONE * float(d.repeat)
	if d.double:
		m.cull_mode = BaseMaterial3D.CULL_DISABLED
	if d.unshaded:
		m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		m.albedo_color = Color(1.0, 0.72, 0.28)
		m.emission_enabled = true
		m.emission = Color(1.0, 0.6, 0.2)
		m.emission_energy_multiplier = 2.0
	_mats[key] = m
	return m

# Parça adının "_" öncesi malzemeyi seçer.
static func model(name: String, parent: Node, pos := Vector3.ZERO, swap := {}) -> Node3D:
	if not _scenes.has(name):
		_scenes[name] = load("res://assets/models/%s.glb" % name)
	var g: Node3D = _scenes[name].instantiate()
	for m: MeshInstance3D in g.find_children("*", "MeshInstance3D", true, false):
		var key := String(m.name).get_slice("_", 0)
		m.material_override = swap[key] if swap.has(key) else mat(key)
	g.position = pos
	parent.add_child(g)
	return g

static func mesh(parent: Node, shape: Mesh, material: Material, pos: Vector3, shadow := true) -> MeshInstance3D:
	var m := MeshInstance3D.new()
	m.mesh = shape
	m.material_override = material
	m.position = pos
	if not shadow:
		m.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	parent.add_child(m)
	return m

static func box(size: Vector3) -> BoxMesh:
	var b := BoxMesh.new()
	b.size = size
	return b

static func plane(w: float, h: float) -> PlaneMesh:
	var p := PlaneMesh.new()
	p.size = Vector2(w, h)
	return p

# köşeleri yuvarlatılmış kutu
static func rounded_box(size: Vector3, r: float) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var half := size / 2.0
	r = minf(r, minf(half.x, minf(half.y, half.z)) * 0.95)
	var inner := half - Vector3.ONE * r
	const SEG := 3
	for axis in 3:
		for side: float in [-1.0, 1.0]:
			var u: int = (axis + 1) % 3
			var v: int = (axis + 2) % 3
			var steps := func(i: int) -> Array:
				var out := []
				for k in SEG + 1:
					out.append(-half[i] + r * k / SEG)
				for k in SEG + 1:
					out.append(half[i] - r + r * k / SEG)
				return out
			var us: Array = steps.call(u)
			var vs: Array = steps.call(v)
			var vert := func(a: float, b: float) -> void:
				var p := Vector3.ZERO
				p[axis] = half[axis] * side
				p[u] = a
				p[v] = b
				var core := p.clamp(-inner, inner)
				var n := (p - core).normalized()
				st.set_normal(n)
				st.add_vertex(core + n * r)
			for i in us.size() - 1:
				for j in vs.size() - 1:
					var q := [Vector2(us[i], vs[j]), Vector2(us[i + 1], vs[j]), Vector2(us[i + 1], vs[j + 1]), Vector2(us[i], vs[j + 1])]
					var order := [0, 2, 1, 0, 3, 2] if side > 0 else [0, 1, 2, 0, 2, 3]
					for k: int in order:
						vert.call(q[k].x, q[k].y)
	return st.commit()

# duran nesneleri malzeme ve bölgeye göre tek çizimde birleştirir
static func merge(still: Node3D, into: Node3D) -> void:
	var groups := {}
	for m: MeshInstance3D in still.find_children("*", "MeshInstance3D", true, false):
		var xf := m.global_transform
		var key := [m.material_override, floori(xf.origin.x / 14.0), m.cast_shadow]
		if not groups.has(key):
			var st := SurfaceTool.new()
			st.begin(Mesh.PRIMITIVE_TRIANGLES)
			groups[key] = st
		for s in m.mesh.get_surface_count():
			var one := SurfaceTool.new()
			one.create_from(m.mesh, s)
			one.deindex()
			var arrays := one.commit_to_arrays()
			var verts: PackedVector3Array = arrays[Mesh.ARRAY_VERTEX]
			var normals: PackedVector3Array = arrays[Mesh.ARRAY_NORMAL]
			var uvs = arrays[Mesh.ARRAY_TEX_UV]
			var nb := xf.basis.inverse().transposed()
			var out: SurfaceTool = groups[key]
			for i in verts.size():
				out.set_normal((nb * normals[i]).normalized())
				out.set_uv(uvs[i] if uvs != null and i < uvs.size() else Vector2.ZERO)
				out.add_vertex(xf * verts[i])
	for key: Array in groups:
		var merged := MeshInstance3D.new()
		merged.mesh = groups[key].commit()
		merged.material_override = key[0]
		merged.cast_shadow = key[2]
		into.add_child(merged)
	still.free()
