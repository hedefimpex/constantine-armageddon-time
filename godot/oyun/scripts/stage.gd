# Bölüm tabanı: pişmiş sahne + çarpışma kutuları + birbirine bağlı 4 bulmaca.
# Kural: oyuncu sayısı kadar bulmaca aktiftir; kalanlar sırası gelince kendiliğinden çözülür.
class_name Stage
extends Node3D

const AUTO_DELAY := 1.4

var game  # Game
var solids: Array[Solid] = []
var puzzles: Array[Dictionary] = []  # {name, hint, auto: Callable}
var current := 0
var _wait := 0.0
var back_z := -7.6  # kameranın arkaya gidebildiği sınır
var fixed_cam := false  # küçük odalar: kamera bütün odayı görür, oyuncuyu hafifçe izler

func load_scene(folder: String) -> void:
	var room: Node3D = load(folder + "/banyo.glb").instantiate()
	for m: MeshInstance3D in room.find_children("*", "MeshInstance3D", true, false):
		var mat := StandardMaterial3D.new()   # ışık dokuya pişmiş
		mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		mat.albedo_texture = load("%s/%s.jpg" % [folder, m.name])
		mat.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC
		m.material_override = mat
	add_child(room)
	for b: Array in JSON.parse_string(FileAccess.get_file_as_string(folder + "/duzen.json")).solids:
		solid(Vector3((b[0] + b[1]) / 2, (b[2] + b[3]) / 2, (b[4] + b[5]) / 2), Vector3(b[1] - b[0], b[3] - b[2], b[5] - b[4]))

func solid(center: Vector3, size: Vector3) -> Solid:
	var s := Solid.new(center, size)
	solids.append(s)
	return s

func active(i: int) -> bool:
	return i < game.actors.size()

func solve(i: int) -> void:
	if i != current:
		return
	current += 1
	_wait = 0.0
	game.sfx.play("win" if current == puzzles.size() else "bell")
	game.show_info()

func update(dt: float, clock: float) -> void:
	if current < puzzles.size() and not active(current):
		_wait += dt
		if _wait > AUTO_DELAY:
			puzzles[current].auto.call()
	tick(dt, clock)

func info() -> String:
	if current >= puzzles.size():
		return done_text()
	var p := puzzles[current]
	return "%d/4 %s · %s" % [current + 1, p.name, p.hint if active(current) else "kendiliğinden çözülüyor…"]

# --- yardımcılar ---
func part(mesh: Mesh, color: Color, at: Vector3, parent: Node = null, rough := .5) -> MeshInstance3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.roughness = rough
	if color.a < 1:
		m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.emission_enabled = true
	m.emission = Color(color, 1) * .12
	var node := MeshInstance3D.new()
	node.mesh = mesh
	node.material_override = m
	node.position = at
	(parent if parent else self).add_child(node)
	return node

func cylinder(r: float, h: float, top := -1.0) -> CylinderMesh:
	var c := CylinderMesh.new()
	c.bottom_radius = r
	c.top_radius = r if top < 0 else top
	c.height = h
	return c

func sphere(r: float) -> SphereMesh:
	var s := SphereMesh.new()
	s.radius = r
	s.height = r * 2
	return s

func box(size: Vector3) -> BoxMesh:
	var b := BoxMesh.new()
	b.size = size
	return b

func near(a: Actor, at: Vector3, r := 1.3) -> bool:
	return Vector2(a.position.x - at.x, a.position.z - at.z).length() < r and absf(a.position.y - at.y) < 1.2

# zemindeki basma plakasının üstünde biri var mı
func pressed(at: Vector3) -> bool:
	for a in game.actors:
		if near(a, at, .95) and a.ground != null:
			return true
	return false

# --- bölümlerin doldurduğu kısım ---
func title() -> String: return "Banyo"
func win_title() -> String: return "Banyodan çıktınız!"
func done_text() -> String: return "Kapı açıldı! Herkes kapıya"
func mood(_env: Environment, _sun: DirectionalLight3D) -> void: pass
func build() -> void: pass
func reset() -> void: pass
func tick(_dt: float, _clock: float) -> void: pass
func use_label(_a: Actor) -> String: return ""
func use(_a: Actor) -> void: pass
func spawn(_i: int) -> Vector3: return Vector3.ZERO

# otomatik oyuncunun gitmek istediği yer; varsayılan: seni takip eder
func bot_goal(i: int) -> Vector3:
	var hero: Actor = game.actors[game.me]
	return hero.position + Vector3((i - 2) * 1.4, 0, 1.8)
