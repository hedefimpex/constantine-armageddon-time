# Çocuk odası: 1) üç küpü işarete taşı, basamak olsun  2) yatakta zıplayıp raftaki düğmeyle lambayı yak
#   3) treni kur, legoların üstünden karşıya geç  4) kediyi uyandırmadan anahtarı alıp kapıyı aç
# Sahne kodla kurulur, pişmiş model yoktur.
extends Stage

const DROP := Vector3(1.4, .06, 6.4)          # küplerin bırakılacağı işaret
const HOMES := [Vector3(9.0, 0, 9.4), Vector3(-6.0, 0, 9.8), Vector3(9.2, 0, 5.2)]
const SWITCH := Vector3(-9.6, 6.0, 6.4)      # raftaki lamba düğmesi
const WINDER := Vector3(1.6, 0, 4.6)          # tren kurma kolu
const BAND := Vector2(-4.6, 4.0)              # legoların z aralığı
const CAR_X := 7.0
const CAR_NEAR := 2.9
const CAR_FAR := -3.5
const BOARD := 3.0                            # tren istasyonda bekleme süresi
const RIDE := 3.0
const CAT := Vector3(0, 0, -8.8)
const KEY_HOME := Vector3(-2.0, 0, -8.8)
const DOOR := Vector3(7.0, 0, -11)
const WAKE_R := 4.0
const WAKE_SPEED := 2.8

var blocks: Array[Node3D] = []
var placed: Array[bool] = [false, false, false]
var steps: Array[Node3D] = []
var step_solids: Array[Solid] = []
var floor_solid: Solid
var lamp_light: OmniLight3D
var lamp_shade: MeshInstance3D
var knob: MeshInstance3D
var car := Node3D.new()
var car_solid: Solid
var trip := -1.0
var crank := Node3D.new()
var bridge := Node3D.new()
var bridge_solid: Solid
var cat := Node3D.new()
var eyes: Array[MeshInstance3D] = []
var zzz: Array[Label3D] = []
var awake := 0.0
var key := Node3D.new()
var door := Node3D.new()
var door_solid: Solid

func title() -> String: return "Çocuk Odası"
func win_title() -> String: return "Odadan çıktınız!"

func mood(env: Environment, sun: DirectionalLight3D) -> void:
	env.background_color = Color("#10122a")
	env.ambient_light_color = Color("#8f9ae0")
	env.ambient_light_energy = .5
	sun.light_color = Color("#aab8ff")
	sun.light_energy = .5

# köşe koordinatlarıyla kutu; hard ise çarpışmalı
func block(x0: float, x1: float, y0: float, y1: float, z0: float, z1: float, color: Color, hard := true, parent: Node = null) -> MeshInstance3D:
	var size := Vector3(x1 - x0, y1 - y0, z1 - z0)
	var at := Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
	var node := part(box(size), color, at, parent, .85)
	if hard:
		solid(at, size)
	return node

func letter(text: String, at: Vector3, parent: Node, size := 120, color := Color.WHITE) -> Label3D:
	var l := Label3D.new()
	l.text = text
	l.font_size = size
	l.outline_size = 18
	l.modulate = color
	l.pixel_size = .0055
	l.position = at
	parent.add_child(l)
	return l

# harfli oyuncak küp (merkezi parent'ın kökünde, tabanı y=0)
func toy_cube(s: float, color: Color, text: String, parent: Node) -> void:
	part(box(Vector3(s, s, s)), color, Vector3(0, s / 2, 0), parent, .7)
	part(box(Vector3(s * .72, s * .72, .03)), Color("#f6ead0"), Vector3(0, s / 2, s / 2 + .01), parent, .8)
	letter(text, Vector3(0, s / 2, s / 2 + .04), parent, int(110 * s), color.darkened(.2))

func build() -> void:
	back_z = -10.6
	puzzles = [
		{"name": "Küpler", "hint": "3 küpü yıldıza taşı, yatağa basamak olsun", "auto": _auto_blocks},
		{"name": "Lamba", "hint": "yatakta zıpla, raftaki düğmeye ulaş", "auto": _light},
		{"name": "Tren", "hint": "kolu çevir, trene atla, legolara basma", "auto": _deploy},
		{"name": "Kedi", "hint": "kedinin yanında YAVAŞ yürü, anahtarı kapıya götür", "auto": _open_door},
	]
	# zemin: tahta döşeme (çarpışma tek kutu)
	for i in 22:
		block(-11 + i, -10.04 + i, -.5, 0, -11, 11, Color("#a8713f") if i % 2 else Color("#b98048"), false)
	floor_solid = solid(Vector3(0, -.6, 0), Vector3(23, 1.2, 23))
	# duvarlar (çizgili duvar kâğıdı) ve görünmez ön duvar
	block(-11.8, -11, 0, 8.5, -11, 11, Color("#6f93c4"))
	block(11, 11.8, 0, 8.5, -11, 11, Color("#6f93c4"))
	block(-11.8, 11.8, 0, 8.5, -11.8, -11, Color("#7ea3d0"), false)
	for i in 11:
		block(-10.6 + i * 2, -10.0 + i * 2, 0, 8.5, -11.02, -10.98, Color("#94b6dc"), false)
	solid(Vector3(-3.0, 4, -11.4), Vector3(17, 9, .8))
	solid(Vector3(10.0, 4, -11.4), Vector3(3.5, 9, .8))
	solid(Vector3(0, 5, 11.5), Vector3(24, 14, 1))
	block(-11, 11, 0, .5, -11.0, -10.9, Color("#f2e6d0"), false)
	# pencere ve ay
	block(-6.5, -2.5, 3.0, 6.6, -11.0, -10.93, Color("#1a2050"), false)
	part(sphere(.55), Color("#ffefb0"), Vector3(-3.6, 5.6, -10.9)).scale = Vector3(1, 1, .15)
	for x: float in [-6.5, -4.5, -2.5]:
		block(x - .09, x + .09, 3.0, 6.6, -10.92, -10.8, Color("#f2e6d0"), false)
	for y: float in [3.0, 4.8, 6.6]:
		block(-6.6, -2.4, y - .09, y + .09, -10.92, -10.8, Color("#f2e6d0"), false)
	# yatak: üstü yaylı
	for x: float in [-10.8, -3.3]:
		for z: float in [4.6, 8.2]:
			block(x - .2, x + .2, 0, 2.6, z - .2, z + .2, Color("#7a4a2c"), false)
	block(-11, -3, 2.5, 3.1, 4.4, 8.4, Color("#8f5a34"), false)
	block(-11, -3, 3.1, 3.6, 4.4, 8.4, Color("#d8556a"), false)
	block(-10.8, -9.0, 3.6, 3.85, 5.0, 7.8, Color("#f6f1ea"), false)
	block(-11, -10.8, 2.5, 5.0, 4.4, 8.4, Color("#7a4a2c"), false)
	var bed := solid(Vector3(-7, 1.8, 6.4), Vector3(8, 3.6, 4))
	bed.bounce = 13.0
	# raf, düğme, lamba
	block(-11, -7.8, 5.65, 6.0, 4.4, 8.4, Color("#c98a52"))
	block(SWITCH.x - .45, SWITCH.x + .45, 6.0, 6.15, SWITCH.z - .45, SWITCH.z + .45, Color("#444a55"), false)
	knob = part(sphere(.28), Color("#e2463a"), SWITCH + Vector3(0, .3, 0), null, .3)
	part(cylinder(.08, 1.0), Color("#c5ccd6"), Vector3(-10.4, 6.7, 7.8), null, .3)
	lamp_shade = part(cylinder(.7, .8, .35), Color("#ffd27a"), Vector3(-10.4, 7.5, 7.8))
	lamp_light = OmniLight3D.new()
	lamp_light.position = Vector3(-8.5, 7.2, 6.4)
	lamp_light.light_color = Color("#ffd8a0")
	lamp_light.omni_range = 22.0
	add_child(lamp_light)
	var night := OmniLight3D.new()
	night.position = Vector3(2, 2.5, -8)
	night.light_color = Color("#9fb0ff")
	night.light_energy = 1.0
	night.omni_range = 9.0
	add_child(night)
	# küp işareti, küpler, basamaklar
	part(cylinder(.9, .12), Color("#f2bd2c"), DROP, null, .5)
	letter("★", DROP + Vector3(0, .12, 0), self).rotation.x = -PI / 2
	var colors := [Color("#e2463a"), Color("#2f7ac6"), Color("#62a83a")]
	for i in 3:
		var b := Node3D.new()
		toy_cube(.85, colors[i], ["A", "B", "C"][i], b)
		add_child(b)
		blocks.append(b)
	var spots := [Vector3(-.8, 0, 6.4), Vector3(-2.3, 0, 6.4), Vector3(-2.3, 1.2, 6.4)]
	for i in 3:
		var s := Node3D.new()
		var tall := Vector3(1.5, 1.2, 4.0)
		part(box(tall), colors[i], Vector3(0, .6, 0), s, .7)
		letter(["A", "B", "C"][i], Vector3(0, .6, 2.03), s, 130)
		s.position = spots[i]
		add_child(s)
		steps.append(s)
		step_solids.append(solid(spots[i] + Vector3(0, .6, 0), tall))
	# legolar
	var rng := RandomNumberGenerator.new()
	rng.seed = 3
	var brick := [Color("#e2463a"), Color("#f2bd2c"), Color("#2f7ac6"), Color("#62a83a"), Color("#f6f1ea")]
	block(-11, 11, 0, .02, BAND.x, BAND.y, Color("#4a3a5a"), false)
	for i in 230:
		var color: Color = brick[i % brick.size()]
		var at := Vector3(rng.randf_range(-10.6, 10.6), .1, rng.randf_range(BAND.x + .3, BAND.y - .3))
		var b := part(box(Vector3(.62, .2, .34)), color, at, null, .4)
		b.rotation.y = rng.randf() * TAU
		for dx: float in [-.15, .15]:
			part(cylinder(.09, .1), color, Vector3(dx, .14, 0), b, .4)
	# tren: ray, vagon, kurma kolu
	for x: float in [CAR_X - .7, CAR_X + .7]:
		block(x - .07, x + .07, .02, .24, BAND.x, BAND.y, Color("#c5ccd6"), false)
	part(box(Vector3(2.2, .35, 2.2)), Color("#2f7ac6"), Vector3(0, .42, 0), car)
	for x: float in [-1.0, 1.0]:
		for z: float in [-.75, .75]:
			part(cylinder(.3, .16), Color("#26222c"), Vector3(x * 1.05, .3, z), car).rotation.z = PI / 2
		block(x * 1.02 - .08, x * 1.02 + .08, .6, .85, -1.1, 1.1, Color("#e2463a"), false, car)
	car.position.x = CAR_X
	add_child(car)
	car_solid = solid(Vector3(CAR_X, .3, CAR_NEAR), Vector3(2.2, .6, 2.2))
	part(box(Vector3(.6, .9, .6)), Color("#8a6436"), WINDER + Vector3(0, .45, 0))
	part(box(Vector3(.9, .14, .14)), Color("#f2bd2c"), Vector3.ZERO, crank, .3)
	part(sphere(.18), Color("#e2463a"), Vector3(.45, .15, 0), crank, .3)
	crank.position = WINDER + Vector3(0, 1.05, 0)
	add_child(crank)
	solid(WINDER + Vector3(0, .45, 0), Vector3(.6, .9, .6))
	# köprü: tren bulmacası çözülünce devrilen büyük kitap
	var length := BAND.y - BAND.x
	part(box(Vector3(2.4, .18, length)), Color("#3f8a6a"), Vector3(0, .09, 0), bridge)
	part(box(Vector3(2.1, .02, length - .4)), Color("#f6ead0"), Vector3(0, .19, 0), bridge)
	bridge.position = Vector3(CAR_X - 3.2, 0, (BAND.x + BAND.y) / 2)
	add_child(bridge)
	bridge_solid = solid(Vector3(CAR_X - 3.2, .1, (BAND.x + BAND.y) / 2), Vector3(2.4, .2, length))
	# kedi, anahtar, kapı
	_build_cat()
	var gold := Color("#f2bd2c")
	var ring := TorusMesh.new()
	ring.inner_radius = .16
	ring.outer_radius = .28
	part(ring, gold, Vector3(-.3, .12, 0), key, .25)
	part(box(Vector3(.6, .1, .12)), gold, Vector3(.2, .12, 0), key, .25)
	for x: float in [.3, .46]:
		part(box(Vector3(.09, .09, .26)), gold, Vector3(x, .12, .12), key, .25)
	add_child(key)
	part(box(Vector3(2.8, 4.6, .2)), Color("#c9814a"), Vector3(1.4, 2.3, 0), door)
	for y: float in [1.3, 3.3]:
		part(box(Vector3(2.1, 1.4, .08)), Color("#b06a38"), Vector3(1.4, y, .13), door)
	part(sphere(.18), Color("#e8c25a"), Vector3(2.4, 2.2, .25), door, .2)
	door.position = Vector3(DOOR.x - 1.4, 0, -10.9)
	add_child(door)
	door_solid = solid(Vector3(DOOR.x, 2.3, -11.0), Vector3(2.9, 4.6, .3))
	block(DOOR.x - 1.4, DOOR.x + 1.4, 0, 4.6, -11.05, -10.96, Color("#ffe6a8"), false)
	# süs oyuncaklar
	part(sphere(.9), Color("#f26b9a"), Vector3(9.4, .9, -9.4))
	solid(Vector3(9.4, .9, -9.4), Vector3(1.4, 1.8, 1.4))
	part(cylinder(.5, 2.0), Color("#f6f1ea"), Vector3(-9.6, 1.0, -9.6))
	part(cylinder(.5, .9, .02), Color("#e2463a"), Vector3(-9.6, 2.45, -9.6))
	solid(Vector3(-9.6, 1.0, -9.6), Vector3(1.0, 2.0, 1.0))

func _build_cat() -> void:
	var fur := Color("#e2913f")
	var cream := Color("#f6e2c0")
	part(cylinder(1.9, .08), Color("#7a5aa8"), Vector3(0, .04, 0), cat, 1.0)
	part(sphere(.9), fur, Vector3(.2, .55, 0), cat, .95).scale = Vector3(1.4, .75, 1.05)
	part(sphere(.6), fur, Vector3(-.95, .7, .35), cat, .95)
	part(sphere(.26), cream, Vector3(-1.05, .55, .82), cat, .95).scale = Vector3(1.3, .9, .8)
	part(sphere(.07), Color("#d8707a"), Vector3(-1.05, .65, 1.05), cat)
	for x: float in [-.3, .3]:
		part(cylinder(.2, .38, .01), fur, Vector3(-.95 + x, 1.28, .3), cat, .95)
		eyes.append(part(box(Vector3(.2, .04, .04)), Color("#3a2010"), Vector3(-.98 + x * .75, .82, .93), cat))
	for i in 9:
		part(sphere(.22), fur if i % 2 else cream, Vector3(1.4 - i * .17, .2, .65 + sin(i * .4) * .35), cat, .95)
	cat.position = CAT
	add_child(cat)
	for i in 3:
		var z := letter("z", Vector3.ZERO, self, 90 + i * 30, Color("#dfe6ff"))
		z.billboard = BaseMaterial3D.BILLBOARD_ENABLED
		zzz.append(z)

func reset() -> void:
	current = 0
	_wait = 0.0
	placed = [false, false, false]
	for i in 3:
		blocks[i].position = HOMES[i]
		blocks[i].visible = true
		steps[i].visible = false
		step_solids[i].on = false
	trip = -1.0
	_move_car(CAR_NEAR)
	bridge.visible = false
	bridge_solid.on = false
	awake = 0.0
	key.position = KEY_HOME
	door.rotation.y = 0.0
	door_solid.on = true

func spawn(i: int) -> Vector3:
	return Vector3(.5 + i * 1.4, .1, 9.4)

# --- bulmacalar ---
func _holding(a: Actor) -> int:
	return blocks.find(a.carry)

func _nearest_block(a: Actor) -> int:
	for i in 3:
		if not placed[i] and near(a, blocks[i].position, 1.4):
			return i
	return -1

func use_label(a: Actor) -> String:
	if _holding(a) >= 0:
		return "KOY" if near(a, DROP, 1.7) else "BIRAK"
	if a.carry == key:
		return "AÇ" if near(a, DOOR, 2.2) else "BIRAK"
	if current == 0 and a.carry == null and _nearest_block(a) >= 0:
		return "AL"
	if current == 2 and trip < 0 and near(a, WINDER, 1.6):
		return "KUR"
	if current == 3 and a.carry == null and near(a, key.position, 1.3):
		return "AL"
	return ""

func use(a: Actor) -> void:
	match use_label(a):
		"AL":
			if current == 0:
				a.carry = blocks[_nearest_block(a)]
			else:
				a.carry = key
			game.sfx.play("click")
		"KOY":
			_place(_holding(a))
			a.carry = null
		"KUR":
			if active(2):
				trip = 0.0
				game.sfx.play("ring")
		"AÇ":
			a.carry = null
			_open_door()
		"BIRAK":
			var thing := a.carry
			a.carry = null
			thing.position = a.position + Vector3(sin(a.face) * .9, 0, cos(a.face) * .9)
			thing.position.y = 0.0 if a.position.y < 1 else a.position.y
			game.sfx.play("thud")

func _place(i: int) -> void:
	placed[i] = true
	blocks[i].visible = false
	var n := placed.count(true)
	steps[n - 1].visible = true
	step_solids[n - 1].on = true
	game.sfx.play("clack")
	if n == 3:
		solve(0)
	else:
		game.flash("Küp %d/3" % n)

func _auto_blocks() -> void:
	for i in 3:
		if not placed[i]:
			_place(i)

func _light() -> void:
	solve(1)

func _deploy() -> void:
	if current == 2:
		game.sfx.play("thud")
		solve(2)

func _open_door() -> void:
	if current == 3:
		key.visible = false
		door_solid.on = false
		solve(3)

func _move_car(z: float) -> void:
	car.position.z = z
	car_solid.move(Vector3(CAR_X, .3, z) - car_solid.center())

func tick(dt: float, clock: float) -> void:
	# tren: bekle, git, bekle, dön
	var z := car.position.z
	if trip >= 0:
		var before := ceili(BOARD - trip)
		trip += dt
		if trip < BOARD:
			if ceili(BOARD - trip) != before:
				game.flash("Tren kalkıyor: %d" % ceili(BOARD - trip))
				game.sfx.play("clack")
		elif trip - dt < BOARD:
			game.sfx.play("whistle")
		var t := trip - BOARD
		if t < RIDE:
			z = lerpf(CAR_NEAR, CAR_FAR, clampf(t / RIDE, 0.0, 1.0))
		elif t < RIDE + BOARD:
			z = CAR_FAR
		else:
			z = lerpf(CAR_FAR, CAR_NEAR, clampf((t - RIDE - BOARD) / RIDE, 0.0, 1.0))
			if t >= RIDE * 2 + BOARD:
				trip = -1.0
	var dz := z - car.position.z
	if dz != 0:
		for a in game.actors:
			if a.ground == car_solid:
				a.position.z += dz
		_move_car(z)
	crank.rotation.y += dt * 9.0 if trip >= 0 else 0.0

	bridge.visible = current >= 3
	bridge_solid.on = current >= 3
	for a in game.actors:
		# legolar: zemine basan geri döner
		if a.ground == floor_solid and a.position.z > BAND.x + .15 and a.position.z < BAND.y - .15:
			var back := Vector3(2.0 + game.actors.find(a) * 1.0, .2, BAND.y + 1.2)
			if a.carry == key:
				a.carry = null
				key.position = KEY_HOME
			a.put(back)
			game.sfx.play("quack")
			game.flash("Ayağın legoya battı!")
		if current == 2 and a.position.z < BAND.x - .2:
			_deploy()

	if current == 1 and active(1):
		for a in game.actors:
			if near(a, SWITCH, 1.1):
				_light()
				break
	var lit := current >= 2
	knob.position.y = SWITCH.y + (.16 if lit else .3)
	lamp_light.light_energy = move_toward(lamp_light.light_energy, 2.2 if lit else 0.0, dt * 3)
	(lamp_shade.material_override as StandardMaterial3D).emission = Color("#ffd27a") * (1.4 if lit else .05)

	# kedi: yanında hızlı yürüyen ya da zıplayan uyandırır
	awake = maxf(0.0, awake - dt)
	if current == 3 and active(3) and awake <= 0:
		for a in game.actors:
			if game.bots and a != game.actors[game.me]:
				continue
			var close := Vector2(a.position.x - CAT.x, a.position.z - CAT.z).length() < WAKE_R
			if close and (Vector2(a.vel.x, a.vel.z).length() > WAKE_SPEED or a.vel.y > 2.0):
				awake = 1.8
				if a.carry == key:
					a.carry = null
					key.position = KEY_HOME
				a.put(Vector3(CAR_X, .3, BAND.x - 1.2))
				game.sfx.play("boom")
				game.flash("Kedi uyandı! Daha yavaş yürü.")
				break
	for i in eyes.size():
		eyes[i].scale.y = 5.0 if awake > 0 else 1.0
	for i in zzz.size():
		var k := fmod(clock * .35 + i / 3.0, 1.0)
		zzz[i].visible = awake <= 0 and current < 4
		zzz[i].position = CAT + Vector3(-.9 + k * 1.2 + i * .1, 1.5 + k * 1.8, .4)
		zzz[i].modulate.a = 1.0 - k
	cat.scale.y = 1.25 if awake > 0 else 1.0 + sin(clock * 2.2) * .04

	door.rotation.y = move_toward(door.rotation.y, 1.8 if current >= 4 else 0.0, dt * 1.8)
	if current >= 4:
		var out := true
		for a in game.actors:
			out = out and absf(a.position.x - DOOR.x) < 2.6 and a.position.z < -9.0
		if out:
			game.win()

# --- otomatik oyuncular ---
func bot_goal(i: int) -> Vector3:
	var hero: Actor = game.actors[game.me]
	var me: Vector3 = game.actors[i].position
	var k := i - 1 if i > game.me else i
	var bx := CAR_X - 3.2
	var far := me.z < BAND.x
	if current >= 3:
		var goal := Vector3(DOOR.x - 1.4 + k * 1.4, 0, -10.0) if current >= 4 else Vector3(5.0 + k * 1.3, 0, BAND.x - 1.0)
		if far:
			return goal
		# önce köprünün başına, sonra karşıya
		return Vector3(bx, 0, BAND.x - 1.0 if absf(me.x - bx) < .6 and me.z < BAND.y + 1.5 else BAND.y + .8)
	var spot := Vector3(clampf(hero.position.x + (k - 1) * 1.6, -9.5, 9.5), 0, clampf(hero.position.z + 2.0, BAND.y + .8, 10.0))
	# yatağın ve basamakların bulunduğu yere girme
	if spot.z < 9.2:
		spot.x = maxf(spot.x, 1.0 + k * 1.2)
	return spot
