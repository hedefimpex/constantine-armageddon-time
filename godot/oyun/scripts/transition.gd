# Bölümler arası geçiş: oyuncular balona bağlı konserve kutusuna atlar, gece göğünde uçup sıradaki yere iner.
# Kamera, güneş ve ortam ışığı oyununkilerdir; iş bitince done = true olur.
class_name Transition
extends Node3D

const LIFT := 2.8     # havalanma
const ARRIVE := 6.8   # varış yeri görünür
const FADE := 9.3     # kararma
const END := 10.2
const RIM := 1.0      # kutunun boyu

var t := 0.0
var done := false
var game  # Game
var next := 0         # sıradaki bölümün numarası
var craft := Node3D.new()    # balon + kutu + yolcular
var ground := Node3D.new()   # kalkış yeri ve şehir
var goal := Node3D.new()     # varış yeri
var clouds: Array[Node3D] = []
var riders: Array[Character] = []
var lights := Node3D.new()   # aşağıda akan şehir ışıkları
var _hopped := {}
var _said := {}

func _init(g, cast: Array, next_index: int) -> void:
	game = g
	next = next_index
	for id: int in cast:
		riders.append(Character.new(id))

func _mat(color: Color, rough := .7, glow := 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.roughness = rough
	if color.a < 1:
		m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	if glow > 0:
		m.emission_enabled = true
		m.emission = Color(color, 1)
		m.emission_energy_multiplier = glow
	return m

func _add(parent: Node, mesh: Mesh, color: Color, at: Vector3, rough := .7, glow := 0.0) -> MeshInstance3D:
	var node := MeshInstance3D.new()
	node.mesh = mesh
	node.material_override = _mat(color, rough, glow)
	node.position = at
	parent.add_child(node)
	return node

func _ball(r: float) -> SphereMesh:
	var s := SphereMesh.new()
	s.radius = r
	s.height = r * 2
	return s

func _tube(r: float, h: float, top := -1.0, open := false) -> CylinderMesh:
	var c := CylinderMesh.new()
	c.bottom_radius = r
	c.top_radius = r if top < 0 else top
	c.height = h
	c.cap_top = not open
	return c

func _box(size: Vector3) -> BoxMesh:
	var b := BoxMesh.new()
	b.size = size
	return b

func _ring(inner: float, outer: float) -> TorusMesh:
	var r := TorusMesh.new()
	r.inner_radius = inner
	r.outer_radius = outer
	return r

# iki nokta arasında ip
func _rope(a: Vector3, b: Vector3, r := .022) -> void:
	var d := b - a
	var node := _add(craft, _tube(r, d.length()), Color("#d9c39a"), (a + b) / 2, .9)
	node.quaternion = Quaternion(Vector3.UP, d.normalized())

func _ready() -> void:
	var sky := Sky.new()
	var sm := ProceduralSkyMaterial.new()
	sm.sky_top_color = Color("#1b2350")
	sm.sky_horizon_color = Color("#e08a6a")
	sm.ground_horizon_color = Color("#8a5a72")
	sm.ground_bottom_color = Color("#141128")
	sm.sky_curve = .12
	sky.sky_material = sm
	game.env.sky = sky
	game.env.background_mode = Environment.BG_SKY
	game.env.ambient_light_color = Color("#c3b4e0")
	game.env.ambient_light_energy = .8
	game.sun.light_color = Color("#ffd2a0")
	game.sun.light_energy = 1.1
	add_child(craft)
	add_child(ground)
	add_child(goal)
	_build_craft()
	_build_ground()
	_build_goal()
	_build_sky()
	update(0.0)

func _build_craft() -> void:
	# konserve kutusu: ağzı açık, boğumlu, kâğıt etiketli
	var can := _add(craft, _tube(1.45, RIM, 1.45, true), Color("#aab2bc"), Vector3(0, RIM / 2, 0), .3)
	var tin: StandardMaterial3D = can.material_override
	tin.metallic = .55
	tin.cull_mode = BaseMaterial3D.CULL_DISABLED
	var label := _add(craft, _tube(1.47, .55, 1.47, true), Color("#c8453a"), Vector3(0, RIM * .48, 0), .85)
	label.mesh.cap_bottom = false
	_add(craft, _tube(1.48, .12, 1.48, true), Color("#f2d9a0"), Vector3(0, RIM * .48, 0), .85).mesh.cap_bottom = false
	for y: float in [.06, RIM]:
		_add(craft, _ring(1.4, 1.53), Color("#c5ccd6"), Vector3(0, y, 0), .25)
	# balon
	var top := Vector3(0, 5.5, -.3)
	_add(craft, _ball(1.55), Color("#e2463a"), top, .22, .12).scale = Vector3(1, 1.18, 1)
	_add(craft, _ball(.3), Color.WHITE, top + Vector3(-.65, .75, 1.25), .2, .5).scale = Vector3(.7, 1.25, .35)
	_add(craft, _tube(.04, .3, .2), Color("#b8342b"), top - Vector3(0, 1.92, 0), .4)
	var knot := top - Vector3(0, 2.05, 0)
	for a: float in [PI * .25, PI * .75, PI * 1.25, PI * 1.75]:
		_rope(Vector3(cos(a) * 1.45, RIM, sin(a) * 1.45), knot)
	for i in riders.size():
		ground.add_child(riders[i])

func _seat(i: int) -> Vector3:
	var n := riders.size()
	if n == 1:
		return Vector3(0, .42, 0)
	var x := (i - (n - 1) / 2.0) * minf(.85, 2.1 / (n - 1))
	return Vector3(x, .42, .4 if i % 2 == 0 else -.4)

func _build_ground() -> void:
	_add(ground, _box(Vector3(26, .5, 9)), Color("#6b4a52"), Vector3(0, -.3, 0), .95)
	for i in 14:
		_add(ground, _box(Vector3(1.7, .06, .9)), Color("#8a5f63"), Vector3(-11.5 + i * 1.8, -.02, 2.6 if i % 2 else 3.6), .9)
	var rng := RandomNumberGenerator.new()
	rng.seed = 7
	for i in 26:
		var h := rng.randf_range(2.0, 7.5)
		var at := Vector3(-25 + i * 2.0 + rng.randf_range(-.4, .4), h / 2 - 7.5, rng.randf_range(-13, -8))
		_add(ground, _box(Vector3(1.6, h, 1.4)), Color("#2b2344"), at, 1.0)
		for w in 4:
			if rng.randf() < .6:
				_add(ground, _box(Vector3(.22, .3, .05)), Color("#ffd27a"), at + Vector3(-.4 + (w % 2) * .8, h / 2 - .5 - (w / 2) * .8, .73), .5, 1.3)

func _build_goal() -> void:
	if next == 1:  # kanalizasyon: taş kapak deliği
		var stone := _mat(Color.WHITE)
		stone.albedo_texture = load("res://stages/kanalizasyon/tas_renk.jpg")
		stone.uv1_triplanar = true
		stone.uv1_scale = Vector3.ONE / 3.0
		_add(goal, _box(Vector3(14, .6, 8)), Color.WHITE, Vector3(0, -.3, 0)).material_override = stone
		_add(goal, _tube(1.9, .05), Color("#07140f"), Vector3(0, .03, 0), 1.0)
		_add(goal, _ring(1.85, 2.3), Color("#8a5a3a"), Vector3(0, .08, 0), .5)
		_add(goal, _ball(.6), Color("#50d0a0"), Vector3(0, -.45, 0), .4, 1.5)
	elif next == 2:  # çocuk odası: halı, küpler, yatak
		_add(goal, _box(Vector3(14, .6, 8)), Color("#b98048"), Vector3(0, -.3, 0))
		_add(goal, _tube(2.4, .06), Color("#7a5aa8"), Vector3(0, .03, 0), 1.0)
		for i in 3:
			_add(goal, _box(Vector3(1.0, 1.0, 1.0)), [Color("#e2463a"), Color("#2f7ac6"), Color("#62a83a")][i], Vector3(2.8 + i * .9, .5 + (i % 2) * .4, 1.6 - i))
		_add(goal, _box(Vector3(4.0, 1.0, 2.6)), Color("#d8556a"), Vector3(-3.6, .5, -1.2))
		_add(goal, _box(Vector3(1.0, .4, 2.0)), Color("#f6f1ea"), Vector3(-5.0, 1.2, -1.2))
	elif next == 3:  # araba: yolda tavanı açık oyuncak araba
		_add(goal, _box(Vector3(16, .6, 8)), Color("#55535c"), Vector3(0, -.3, 0))
		for i in 6:
			_add(goal, _box(Vector3(1.3, .05, .25)), Color.WHITE, Vector3(-6.5 + i * 2.6, .03, 2.8))
		_add(goal, _box(Vector3(6.0, 1.0, 3.0)), Color("#2f7ac6"), Vector3(0, 1.0, 0), .3)
		_add(goal, _box(Vector3(3.2, .9, 2.8)), Color("#9fd0f0"), Vector3(-.3, 1.9, 0), .2)
		_add(goal, _box(Vector3(1.6, .06, 1.6)), Color("#1c1a22"), Vector3(-.3, 2.38, 0))
		for x: float in [-2.0, 2.0]:
			for z: float in [-1.5, 1.5]:
				_add(goal, _tube(.65, .5), Color("#1c1a22"), Vector3(x, .65, z)).rotation.x = PI / 2
	else:          # banyo: köpüklü küvet
		_add(goal, _box(Vector3(14, .6, 8)), Color("#8fbcb4"), Vector3(0, -.3, 0), .3)
		for z: float in [-2.0, 2.0]:
			_add(goal, _box(Vector3(5.6, 1.2, .5)), Color("#f6f1ea"), Vector3(0, .6, z), .2)
		for x: float in [-2.6, 2.6]:
			_add(goal, _box(Vector3(.5, 1.2, 4.0)), Color("#f6f1ea"), Vector3(x, .6, 0), .2)
		for i in 26:
			_add(goal, _ball(.3 + (i % 3) * .12), Color("#eaf6ff"), Vector3(sin(i * 2.4) * 2.0, .55, cos(i * 1.7) * 1.4), .3)

func _build_sky() -> void:
	_add(self, _ball(1.6), Color("#fff1cf"), Vector3(9, 11, -24), 1.0, 1.1)
	for i in 12:
		var c := Node3D.new()
		for k in 4:
			_add(c, _ball(.8 - absf(k - 1.5) * .2), Color(1, .86, .86, .55), Vector3(k * .75, sin(k * 2.0) * .15, 0), 1.0, .15).scale.y = .6
		c.position = Vector3(-18 + fmod(i * 7.3, 36.0), -1.0 + fmod(i * 4.1, 11.0), -14 + fmod(i * 3.9, 9.0))
		add_child(c)
		clouds.append(c)

	add_child(lights)
	var rng := RandomNumberGenerator.new()
	rng.seed = 11
	for i in 140:
		var p := Vector3(rng.randf_range(-30, 30), rng.randf_range(-15, -13), rng.randf_range(-30, 2))
		_add(lights, _box(Vector3(.16, .05, .16)), Color("#ffcf7a") if i % 4 else Color("#9fd0ff"), p, .5, 1.5)

func skip() -> void:
	if t > .8:
		t = maxf(t, FADE)

func _once(key: String, sound: String) -> void:
	if not _said.has(key):
		_said[key] = true
		game.sfx.play(sound)

func update(dt: float) -> void:
	t += dt
	var up := smoothstep(LIFT, LIFT + 2.0, t)          # yerden kopuş
	var land := smoothstep(ARRIVE - .3, FADE, t)       # iniş
	craft.position = Vector3(sin(t * .9) * .35 * up, up * 1.4 + sin(t * 2.1) * .14 * up - land * 1.0, 0)
	craft.rotation.z = sin(t * 1.4) * .06 * up
	ground.position.y = -smoothstep(LIFT, ARRIVE - 1.0, t) * 24.0
	ground.visible = t < ARRIVE - .8
	goal.visible = t >= ARRIVE - .5
	goal.position.y = lerpf(-16.0, -1.0, land)
	lights.visible = t > LIFT + 1.0
	for p: Node3D in lights.get_children():
		p.position.x = wrapf(p.position.x - dt * 3.0 * up, -30.0, 30.0)
	for i in clouds.size():
		var c := clouds[i]
		c.position.x -= dt * (.4 + up * (2.0 + i % 3))
		c.position.y -= dt * up * (1.0 - land) * .5
		if c.position.x < -20:
			c.position.x += 40
			c.position.y = -1.0 + fmod(i * 4.1 + t, 11.0)

	for i in riders.size():
		var r := riders[i]
		var start := .2 + i * .3
		var walk := clampf((t - start) / .9, 0.0, 1.0)
		var hop := clampf((t - start - .9) / .55, 0.0, 1.0)
		var from := Vector3(-7.0 - i * .3, -.05, .6 + (i % 2) * .5)
		var edge := Vector3(-2.3, -.05, _seat(i).z)
		if hop <= 0:
			r.position = from.lerp(edge, walk)
			r.rotation.y = PI / 2
			r.pose(t, walk * 5.0, 1.0 if walk > 0 and walk < 1 else 0.0, false)
		elif hop < 1:
			if not _hopped.has(i):
				_hopped[i] = true
				game.sfx.play("jump")
			r.position = edge.lerp(_seat(i), hop) + Vector3(0, sin(hop * PI) * 1.9, 0)
			r.pose(t, 0, 0, true)
		else:
			if r.get_parent() != craft:
				r.reparent(craft, false)
				game.sfx.play("thud")
			r.position = _seat(i)
			r.rotation.y = 0.0 if t < ARRIVE else sin(t * 2.0 + i) * .3
			r.pose(t + i * 1.7, 0, 0, false, up > .5 and (i % 2 == 0 or land > .5))
	if t > LIFT:
		_once("lift", "whistle")
	if t > ARRIVE:
		_once("land", "bell")

	var swing := sin(clampf((t - LIFT) / (END - LIFT), 0.0, 1.0) * PI) * .55
	var focus := Vector3(0, 3.0 - land * 1.8, 0) + craft.position * Vector3(.5, .8, 0)
	var dist := lerpf(8.6, 10.0, up) + land * 2.0
	game.camera.position = focus + Vector3(sin(swing) * dist, lerpf(.6, .2, up) + land * 6.0, cos(swing) * dist)
	game.camera.look_at(focus)
	done = t >= END
