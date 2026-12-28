# Stilize görünüm: kademeli (toon) gölge + kenar ışığı + dış hat + canlı renk.
# Dış hat, modelin biraz şişirilmiş arka yüzleridir (derinlik dokusu gerektirmez; mobil çizicide MSAA ile çalışır).
# Malzemeler StandardMaterial3D olarak kalır; bölüm kodları renklerini eskisi gibi değiştirebilir.
class_name Style
extends Object

const INK := Color(0.09, 0.05, 0.11)

static var _lines := {}  # kalınlık -> paylaşılan çizgi malzemesi

static func line(width: float) -> StandardMaterial3D:
	if not _lines.has(width):
		var m := StandardMaterial3D.new()
		m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		m.albedo_color = INK
		m.cull_mode = BaseMaterial3D.CULL_FRONT
		m.grow = true
		m.grow_amount = width
		_lines[width] = m
	return _lines[width]

# width: çizgi kalınlığı, modelin kendi biriminde
static func apply(root: Node, width := 0.028) -> void:
	for node: MeshInstance3D in root.find_children("*", "MeshInstance3D", true, false):
		var m := node.material_override as StandardMaterial3D
		if m == null or m.transparency != BaseMaterial3D.TRANSPARENCY_DISABLED or m.cull_mode != BaseMaterial3D.CULL_BACK:
			continue
		if m.shading_mode == BaseMaterial3D.SHADING_MODE_UNSHADED:
			continue  # pişmiş sahne: ışığı ve çizgisi dokusunda
		m.next_pass = line(width)
		m.diffuse_mode = BaseMaterial3D.DIFFUSE_TOON
		m.specular_mode = BaseMaterial3D.SPECULAR_TOON
		m.roughness_texture = null
		m.roughness = .55
		m.rim_enabled = true
		m.rim = .35
		m.rim_tint = .6
		if m.normal_enabled:
			m.normal_scale = .7

static func grade(env: Environment, sun: DirectionalLight3D, on: bool) -> void:
	env.adjustment_enabled = on
	if not on:
		return
	env.adjustment_saturation = 1.18
	sun.light_energy *= 1.2
	env.ambient_light_energy *= 1.3   # kademeli gölge zemini koyulaştırmasın
