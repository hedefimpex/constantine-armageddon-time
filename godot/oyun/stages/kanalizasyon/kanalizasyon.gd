# Kanalizasyon: 1) vanayı çevir, su insin  2) iki plakaya birlikte bas, ızgara açılsın
#   3) kolu çek, süre bitmeden diğer uçtaki kapaktan geç  4) peyniri kafese koy, fare girsin, borudan çık
# Sahne kodla kurulur; taş dokusu üç yönden (triplanar) kaplanır, pişmiş model yoktur.
extends Stage

const VALVE := Vector3(-8, 0, 7.4)
const PLATES := [Vector3(-7.5, .06, .6), Vector3(7.5, .06, .6)]
const LEVER := Vector3(8.6, 0, -3.2)
const CHEESE_HOME := Vector3(-8.6, .95, -7.0)
const CAGE := Vector3(8.2, 0, -6.6)
const OPEN_TIME := 4.5     # süreli kapağın açık kaldığı süre
const HOLD := .8           # iki plakada birlikte durma süresi
# bölmeler (z büyükten küçüğe) ve aralarındaki geçitler: [x, yakın yan z, uzak yan z]
const EDGES := [4.0, -2.0, -4.5]
const GATES := [[0.0, 5.9, 2.2], [0.0, -1.1, -3.0], [-7.2, -3.3, -5.7]]

var stone_mats := {}
var wheel := Node3D.new()
var water: MeshInstance3D
var water_y := -.35
var bridge := Node3D.new()
var bridge_solid: Solid
var gates: Array[Node3D] = []
var fences: Array[Node3D] = []  # sabit parmaklıklar; görüşü kapatınca alçalır
var gate_solids: Array[Solid] = []
var plates: Array[MeshInstance3D] = []
var hold := 0.0
var lever := Node3D.new()
var timer := 0.0
var cheese := Node3D.new()
var baited := false
var rat := Node3D.new()
var rat_t := 0.0
var rat_in := false
var cage_door: MeshInstance3D
var hatch := Node3D.new()
var _bot_done := false

func title() -> String: return "Kanalizasyon"
func win_title() -> String: return "Kanalizasyondan çıktınız!"
func done_text() -> String: return "Boru açıldı! Herkes borunun önüne"

func mood(env: Environment, sun: DirectionalLight3D) -> void:
	env.background_color = Color("#06090a")
	env.ambient_light_color = Color("#8fb0a8")
	env.ambient_light_energy = .75
	sun.light_color = Color("#cfe0ff")
	sun.light_energy = .45

func stone(tint: Color) -> StandardMaterial3D:
	if not stone_mats.has(tint):
		var m := StandardMaterial3D.new()
		m.albedo_texture = load("res://stages/kanalizasyon/tas_renk.jpg")
		m.albedo_color = tint
		m.normal_enabled = true
		m.normal_texture = load("res://stages/kanalizasyon/tas_normal.png")
		m.roughness_texture = load("res://stages/kanalizasyon/tas_puruz.jpg")
		m.uv1_triplanar = true
		m.uv1_world_triplanar = true
		m.uv1_scale = Vector3.ONE / 3.2
		m.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC
		stone_mats[tint] = m
	return stone_mats[tint]

# taş kutu (x0..x1, y0..y1, z0..z1); istenirse çarpışmalı
func block(x0: float, x1: float, y0: float, y1: float, z0: float, z1: float, tint := Color.WHITE, hard := true) -> void:
	var size := Vector3(x1 - x0, y1 - y0, z1 - z0)
	var at := Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
	var node := MeshInstance3D.new()
	node.mesh = box(size)
	node.material_override = stone(tint)
	node.position = at
	add_child(node)
	if hard:
		solid(at, size)

const IRON := Color("#4b4f55")
const RUST := Color("#8a5a3a")

# x0..x1 arasında demir parmaklık (görünür çubuklar + yüksek çarpışma kutusu)
func bars(x0: float, x1: float, z: float, parent: Node = null) -> void:
	var n := maxi(1, int((x1 - x0) / .8))
	for i in n + 1:
		part(cylinder(.055, 3.4), IRON, Vector3(lerpf(x0, x1, float(i) / n), 1.7, z), parent, .4)
	for y: float in [.35, 3.25]:
		part(box(Vector3(x1 - x0 + .1, .12, .12)), RUST, Vector3((x0 + x1) / 2, y, z), parent, .6)

func fence(z: float, gap_x: float) -> void:
	var fixed := Node3D.new()
	add_child(fixed)
	fixed.set_meta("z", z)
	fences.append(fixed)
	bars(-10.9, gap_x - 1.5, z, fixed)
	bars(gap_x + 1.5, 10.9, z, fixed)
	solid(Vector3((-11 + gap_x - 1.4) / 2, 2.2, z), Vector3(gap_x - 1.4 + 11, 4.4, .25))
	solid(Vector3((gap_x + 1.4 + 11) / 2, 2.2, z), Vector3(11 - gap_x - 1.4, 4.4, .25))
	for side: float in [-1.55, 1.55]:
		part(box(Vector3(.3, 3.7, .35)), RUST, Vector3(gap_x + side, 1.85, z), fixed, .6)
	var gate := Node3D.new()
	bars(gap_x - 1.35, gap_x + 1.35, z, gate)
	add_child(gate)
	gates.append(gate)
	gate_solids.append(solid(Vector3(gap_x, 2.2, z), Vector3(2.9, 4.4, .25)))

func lamp(at: Vector3, color: Color, energy: float, reach := 9.0) -> void:
	var l := OmniLight3D.new()
	l.position = at
	l.light_color = color
	l.light_energy = energy
	l.omni_range = reach
	add_child(l)

func glow(at: Vector3, color: Color) -> void:
	var p := part(sphere(.16), color, at)
	(p.material_override as StandardMaterial3D).emission = color * 1.4

func build() -> void:
	puzzles = [
		{"name": "Vana", "hint": "vanayı çevir, suyu indir", "auto": _drain},
		{"name": "Izgara", "hint": "iki plakaya birlikte bas", "auto": _open_grate},
		{"name": "Kapak", "hint": "sağdaki kolu çek, kapanmadan soldaki kapaktan geç", "auto": _open_shutter},
		{"name": "Fare", "hint": "peyniri kafese koy; fareye yakalanma", "auto": _trap},
	]
	# zemin (parça parça: her parça yakınındaki lambalardan ışık alır), su kanalı z 3..5
	var floor_tint := Color(.82, .8, .76)
	for x in 4:
		var x0 := -11.0 + x * 5.5
		block(x0, x0 + 5.5, -2, 0, 5, 10.5, floor_tint)
		block(x0, x0 + 5.5, -2, 0, -2, 3, floor_tint)
		block(x0, x0 + 5.5, -2, 0, -8, -2, floor_tint)
		block(x0, x0 + 5.5, -2.6, -2, 3, 5, Color(.35, .4, .36))
		block(x0, x0 + 5.5, 0, 5.2, -8.8, -8, Color(.95, .95, .95))
	for z: Array in [[-8.0, -2.0], [-2.0, 3.0], [5.0, 10.5]]:
		block(-11.8, -11, 0, 5.2, z[0], z[1])
		block(11, 11.8, 0, 5.2, z[0], z[1])
	block(-11.8, -11, -2, 5.2, 3, 5)
	block(11, 11.8, -2, 5.2, 3, 5)
	solid(Vector3(0, 5, 11), Vector3(24, 14, 1))
	# duvar süsleri: kemer dişleri, borular, akan su ağızları
	for x: float in [-9.0, -4.5, 4.5, 9.0]:
		block(x - .35, x + .35, 0, 4.6, -8, -7.65, Color(.75, .72, .68), false)
		block(x - .55, x + .55, 4.6, 5.0, -8, -7.55, Color(.9, .86, .8), false)
	for y: float in [3.6, 4.15]:
		var pipe := part(cylinder(.16, 22), RUST if y > 4 else Color("#4f6a5c"), Vector3(0, y, -7.45), null, .35)
		pipe.rotation.z = PI / 2
	for side: float in [-1.0, 1.0]:
		var mouth := part(cylinder(.7, .5), IRON, Vector3(side * 10.95, .7, 4), null, .4)
		mouth.rotation.z = PI / 2
		part(cylinder(.3, 2.4), Color(.35, .75, .6, .55), Vector3(side * 10.45, -.45, 4), null, .1)
	water = part(box(Vector3(22, .08, 2.0)), Color(.12, .45, .34, .78), Vector3(0, water_y, 4), null, .05)
	# köprü (sudan yükselir)
	for i in 5:
		part(box(Vector3(2.7, .16, .34)), Color("#8a6436"), Vector3(0, -.09, 3.2 + i * .4), bridge, .8)
	add_child(bridge)
	bridge_solid = solid(Vector3(0, -.2, 4), Vector3(2.8, .4, 2.1))
	# parmaklıklar ve kapılar
	fence(5.15, 0.0)
	fence(-2.0, 0.0)
	fence(-4.5, -7.2)
	# vana
	part(cylinder(.22, 1.6), IRON, VALVE + Vector3(0, .8, 0), null, .4)
	var ring := TorusMesh.new()
	ring.inner_radius = .55
	ring.outer_radius = .72
	part(ring, Color("#c0392b"), Vector3.ZERO, wheel, .35)
	for i in 3:
		part(box(Vector3(1.2, .09, .09)), Color("#c0392b"), Vector3.ZERO, wheel, .35).rotation.y = i * PI / 3
	wheel.position = VALVE + Vector3(0, 1.65, 0)
	add_child(wheel)
	solid(VALVE + Vector3(0, .8, 0), Vector3(.5, 1.6, .5))
	# plakalar
	for i in 2:
		part(cylinder(1.0, .06), IRON, PLATES[i] - Vector3(0, .03, 0))
		plates.append(part(cylinder(.85, .14), Color("#f2bd2c") if i == 0 else Color("#2f9ac6"), PLATES[i]))
	# kol ve süreli kapağın lambası
	part(box(Vector3(.9, .5, .6)), IRON, LEVER + Vector3(0, .25, 0), null, .4)
	part(cylinder(.08, 1.2), RUST, Vector3(0, .6, 0), lever)
	part(sphere(.2), Color("#e2463a"), Vector3(0, 1.25, 0), lever, .3)
	lever.position = LEVER + Vector3(0, .4, 0)
	add_child(lever)
	solid(LEVER + Vector3(0, .25, 0), Vector3(.9, .5, .6))
	# peynir ve sandığı
	part(box(Vector3(1.1, .8, 1.1)), Color("#8a6436"), Vector3(CHEESE_HOME.x, .4, CHEESE_HOME.z), null, .9)
	solid(Vector3(CHEESE_HOME.x, .4, CHEESE_HOME.z), Vector3(1.1, .8, 1.1))
	var wedge := PrismMesh.new()
	wedge.size = Vector3(.8, .45, .5)
	wedge.left_to_right = 0.0
	part(wedge, Color("#f4c33a"), Vector3(0, .1, 0), cheese)
	for h: Vector3 in [Vector3(-.2, 0, .26), Vector3(-.05, .14, .26), Vector3(.12, -.05, .26)]:
		part(sphere(.07), Color("#c9921c"), h, cheese)
	add_child(cheese)
	# kafes
	part(box(Vector3(2.6, .1, 2.0)), IRON, CAGE + Vector3(0, .05, 0))
	part(box(Vector3(2.6, .1, 2.0)), IRON, CAGE + Vector3(0, 1.55, 0))
	for i in 7:
		for z: float in [-.95, .95]:
			part(cylinder(.035, 1.5), IRON, CAGE + Vector3(-1.25 + i * .416, .8, z))
	for i in 5:
		part(cylinder(.035, 1.5), IRON, CAGE + Vector3(1.28, .8, -.95 + i * .475))
	cage_door = part(box(Vector3(.1, 1.45, 1.9)), Color(.55, .36, .22, .85), CAGE + Vector3(-1.3, 2.4, 0))
	_build_rat()
	# çıkış borusu ve kapağı
	var rim := TorusMesh.new()
	rim.inner_radius = 1.35
	rim.outer_radius = 1.7
	part(rim, RUST, Vector3(0, 1.5, -7.9), null, .5).rotation.x = PI / 2
	var dark := part(cylinder(1.38, .1), Color("#d8f0c0"), Vector3(0, 1.5, -7.97))
	dark.rotation.x = PI / 2
	for i in 7:
		var x := -1.2 + i * .4
		part(cylinder(.06, 2.0 * sqrt(maxf(.1, 1.9 - x * x))), IRON, Vector3(x, 0, 0), hatch)
	hatch.position = Vector3(0, 1.5, -7.75)
	add_child(hatch)
	# lambalar
	for p: Vector3 in [Vector3(-9.6, 3.2, 8), Vector3(9.6, 3.2, 8), Vector3(-9.6, 3.2, .5), Vector3(9.6, 3.2, .5), Vector3(-6, 3.0, -6.8), Vector3(6, 3.0, -6.8)]:
		lamp(p, Color("#ffb060"), 2.4)
		if p.z < 5:
			glow(p + Vector3(signf(p.x) * 1.2 if absf(p.x) > 7 else 0.0, .1, -1.0 if p.z < -5 else 0.0), Color("#ffc070"))
	lamp(Vector3(0, 2.2, -6.8), Color("#b8f0c8"), 1.6, 7.0)
	lamp(Vector3(0, 1.2, 4), Color("#50d0a0"), 1.2, 8.0)

func _build_rat() -> void:
	var fur := Color("#6d6058")
	var pink := Color("#d8918a")
	part(sphere(.6), fur, Vector3(0, .55, 0), rat, .9).scale = Vector3(1.35, .85, .9)
	part(sphere(.38), fur, Vector3(.82, .66, 0), rat, .9).scale = Vector3(1.2, .9, .9)
	part(cylinder(.17, .45, .02), fur, Vector3(1.3, .6, 0), rat, .9).rotation.z = -PI / 2
	part(sphere(.07), pink, Vector3(1.53, .6, 0), rat)
	for z: float in [-.28, .28]:
		part(sphere(.2), pink, Vector3(.72, 1.02, z), rat).scale = Vector3(.45, 1, 1)
		var eye := part(sphere(.07), Color("#ff3020"), Vector3(1.12, .78, z * .7), rat, .2)
		(eye.material_override as StandardMaterial3D).emission = Color("#ff3020")
		for x: float in [-.45, .45]:
			part(sphere(.14), pink, Vector3(x, .1, z * 1.4), rat)
	for i in 8:
		part(sphere(.11 - i * .01), pink, Vector3(-.85 - i * .17, .3 + sin(i * .7) * .12, sin(i * .9) * .12), rat)
	add_child(rat)

func reset() -> void:
	current = 0
	_wait = 0.0
	water_y = -.35
	wheel.rotation.y = 0.0
	bridge.position.y = -1.2
	bridge_solid.on = false
	for i in 3:
		gates[i].position.y = 0.0
		gate_solids[i].on = true
	hold = 0.0
	timer = 0.0
	lever.rotation.z = .5
	baited = false
	rat_in = false
	rat_t = 0.0
	cheese.position = CHEESE_HOME
	rat.position = Vector3(0, 0, -6.4)
	cage_door.position.y = CAGE.y + 2.4
	hatch.position.y = 1.5
	_bot_done = false

func spawn(i: int) -> Vector3:
	return Vector3(-2.1 + i * 1.4, .1, 8)

# --- bulmacalar ---
func use_label(a: Actor) -> String:
	if current == 0 and near(a, VALVE, 1.6):
		return "ÇEVİR"
	if current == 2 and timer <= 0 and near(a, LEVER, 1.6):
		return "ÇEK"
	if a.carry == cheese:
		return "KOY" if near(a, CAGE, 2.2) else "BIRAK"
	if not baited and a.carry == null and current >= 3 and near(a, Vector3(cheese.position.x, 0, cheese.position.z), 1.6):
		return "AL"
	return ""

func use(a: Actor) -> void:
	match use_label(a):
		"ÇEVİR":
			_drain()
		"ÇEK":
			if active(2):
				timer = OPEN_TIME
				game.sfx.play("ring")
		"AL":
			a.carry = cheese
			game.sfx.play("click")
		"KOY":
			_trap()
		"BIRAK":
			a.carry = null
			cheese.position = a.position + Vector3(sin(a.face) * .7, .25, cos(a.face) * .7)
			game.sfx.play("thud")

func _drain() -> void:
	if current == 0:
		game.sfx.play("whistle")
		solve(0)

func _open_grate() -> void:
	solve(1)

func _open_shutter() -> void:
	timer = 0.0
	solve(2)

func _trap() -> void:
	for a in game.actors:
		if a.carry == cheese:
			a.carry = null
	if not baited:
		baited = true
		cheese.position = CAGE + Vector3(.6, .3, 0)
		game.sfx.play("clack")

func tick(dt: float, clock: float) -> void:
	# 1: su iner, köprü yükselir, ilk kapı kalkar
	var drained := current >= 1
	wheel.rotation.y += dt * 4.0 if drained and water_y > -1.35 else 0.0
	water_y = move_toward(water_y, -1.4 if drained else -.35, dt * .7)
	water.position.y = water_y + sin(clock * 2.0) * .03
	bridge.position.y = move_toward(bridge.position.y, 0.0 if drained else -1.2, dt * 1.2)
	bridge_solid.on = bridge.position.y > -.3

	# 2: iki plaka
	var both := true
	for i in 2:
		var p := pressed(PLATES[i])
		both = both and p
		plates[i].position.y = PLATES[i].y - (.05 if p else 0.0)
	if current == 1 and active(1):
		hold = hold + dt if both else 0.0
		if hold >= HOLD:
			_open_grate()

	# 3: süreli kapak
	if current == 2 and active(2):
		if timer > 0:
			var before := ceili(timer)
			timer -= dt
			if timer <= 0:
				game.sfx.play("boom")
				game.flash("Kapak kapandı! Kolu yeniden çek.")
			elif ceili(timer) != before:
				game.flash("Kapak açık: %d sn" % ceili(timer))
				game.sfx.play("clack")
		for a in game.actors:
			if a.position.z < -5.0:
				_open_shutter()
				break
	lever.rotation.z = move_toward(lever.rotation.z, -.5 if timer > 0 or current >= 3 else .5, dt * 5)

	var open := [current >= 1, current >= 2, current >= 3 or timer > 0]
	for i in 3:
		gates[i].position.y = move_toward(gates[i].position.y, 3.5 if open[i] else 0.0, dt * 6)
		gate_solids[i].on = not open[i]

	# kamera ile oyuncu arasında kalan parmaklık alçalır (çarpışma aynı kalır)
	var cam := get_viewport().get_camera_3d()
	if cam:
		var hz: float = game.actors[game.me].position.z
		for i in 3:
			var z: float = fences[i].get_meta("z")
			var low := .2 if (cam.global_position.z - z) * (hz - z) < 0 else 1.0
			fences[i].scale.y = move_toward(fences[i].scale.y, low, dt * 3)
			gates[i].scale.y = fences[i].scale.y

	# 4: fare
	if current >= 3 and not rat_in:
		var goal := CAGE + Vector3(.1, 0, 0) if baited else Vector3(sin(rat_t * .62) * 6.2, 0, -6.4 + sin(rat_t * 1.7) * .9)
		rat_t += dt
		var before_pos := rat.position
		rat.position = rat.position.move_toward(goal, dt * (6.0 if baited else 4.0))
		var d := rat.position - before_pos
		if d.length() > .001:
			rat.rotation.y = atan2(-d.z, d.x)
		if baited:
			if rat.position.distance_to(goal) < .15:
				rat_in = true
				rat.rotation.y = PI
				game.sfx.play("quack")
				solve(3)
		else:
			for a in game.actors:
				if near(a, rat.position, 1.0):
					if a.carry == cheese:
						a.carry = null
						cheese.position = CHEESE_HOME
					a.put(Vector3(GATES[2][0], .2, GATES[2][1]))
					game.sfx.play("boom")
					game.flash("Fare yakaladı! Kapağa geri döndün.")
	rat.position.y = absf(sin(clock * 9.0)) * .07 if not rat_in and current >= 3 else 0.0
	cage_door.position.y = move_toward(cage_door.position.y, CAGE.y + (.8 if rat_in else 2.4), dt * 6)
	hatch.position.y = move_toward(hatch.position.y, 4.4 if current >= 4 else 1.5, dt * 2.5)

	# tehlike: kanala düşen geri döner
	for a in game.actors:
		if a.position.y < -.9:
			a.put(Vector3(-2.0 + game.actors.find(a) * 1.3, .2, 7.4 if current < 1 else 1.4))
			game.sfx.play("quack")
			game.flash("Kanala düştün!")

	# çıkış: herkes borunun önünde
	if current >= 4:
		var out := true
		for a in game.actors:
			out = out and absf(a.position.x) < 2.4 and a.position.z < -6.2
		if out:
			game.win()

# --- otomatik oyuncular ---
func _section(z: float) -> int:
	var s := 0
	for e: float in EDGES:
		if z < e:
			s += 1
	return s

# hedef başka bölmedeyse önce geçide gider
func _route(i: int, goal: Vector3) -> Vector3:
	var me: Vector3 = game.actors[i].position
	var from := _section(me.z)
	var to := _section(goal.z)
	if from == to:
		return goal
	var g := from if to > from else from - 1
	var gate: Array = GATES[g]
	var near_z: float = gate[1] if to > from else gate[2]
	var far_z: float = gate[2] if to > from else gate[1]
	var lined := absf(me.x - gate[0]) < .7 and absf(me.z - near_z) < 2.2
	var open := gate_solids[g].on == false and (g > 0 or bridge_solid.on)
	return Vector3(gate[0], 0, far_z if lined and open else near_z)

func bot_goal(i: int) -> Vector3:
	var hero: Actor = game.actors[game.me]
	var k := i - 1 if i > game.me else i
	if current >= 4:
		return _route(i, Vector3(-1.4 + k * 1.4, 0, -7.0))
	if current == 1 and active(1) and k == 0:
		# sen mavi plakaya gidersen yardımcı sarıya geçer
		return _route(i, PLATES[0] if near(hero, PLATES[1], 3.0) else PLATES[1])
	var z := hero.position.z + 1.5
	if _section(z) != _section(hero.position.z):
		z = hero.position.z
	var spot := Vector3(clampf(hero.position.x + (k - 1) * 1.5, -9.8, 9.8), 0, z)
	for p: Vector3 in PLATES:
		if current < 2 and Vector2(spot.x - p.x, spot.z - p.z).length() < 1.5:
			spot.x = p.x - signf(p.x) * 1.8
	return _route(i, spot)
