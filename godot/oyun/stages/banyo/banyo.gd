# Banyo: 1) tıpayı tak  2) iki pedalla küveti doldur  3) ördekten sıçrayıp sabunu düşür  4) aynadaki şifreyi gir
extends Stage

const DRAIN := Vector3(-2, .25, -5.2)
const PLUG_HOME := Vector3(9, 1.5, .8)
const PEDALS := [Vector3(-10, .06, -.9), Vector3(6.2, .06, -1.2)]
const BUTTONS := [Vector3(4.2, .06, 5.8), Vector3(-5.5, .06, 3.6), Vector3(8.6, .06, 6.4)]
const COLORS := [Color("#e2463a"), Color("#f2bd2c"), Color("#2f7ac6")]
const NAMES := ["kırmızı", "sarı", "mavi"]
const LEVEL_MIN := .9   # su düzeyi hedef bandı
const LEVEL_MAX := 1.35

var plug := Node3D.new()
var plugged := false
var water: MeshInstance3D
var level := 0.0
var stream: MeshInstance3D
var pads: Array[MeshInstance3D] = []
var duck := Node3D.new()
var duck_solid: Solid
var soap: MeshInstance3D
var soap_fall := -1.0
var code: Array[int] = []
var entered := 0
var fog: MeshInstance3D
var symbols: Array[MeshInstance3D] = []
var buttons: Array[MeshInstance3D] = []
var _on: Array[bool] = [false, false, false]
var door := Node3D.new()
var door_solid: Solid
var steam: Array[MeshInstance3D] = []
var message := ""
var _bot_done := false  # otomatik oyuncu pedaldan indi mi

# otomatik oyuncular: 2. bulmacada biri öteki pedala basar, kapı açılınca kapıya, yoksa boş zeminde seni izler
func bot_goal(i: int) -> Vector3:
	var hero: Actor = game.actors[game.me]
	var k := i - 1 if i > game.me else i  # kaçıncı yardımcı
	if current >= 4:
		return Vector3(-10.4 + (k % 2) * .5, 0, 3.0 + k * 1.1)
	if current == 1 and active(1) and k == 0:
		if level < .05:
			_bot_done = false  # su taştıysa yeniden
		if level >= 1.1:
			_bot_done = true
		if not _bot_done:
			# sen mavi pedala gidersen yardımcı kırmızıya geçer
			return PEDALS[0] if near(hero, PEDALS[1], 2.2) else PEDALS[1]
	var spot := Vector3(clampf(hero.position.x + (k - 1) * 1.6, -8.0, 6.0), 0, clampf(hero.position.z + 2.0, .6, 6.5))
	for b: Vector3 in BUTTONS:
		var away := Vector2(spot.x - b.x, spot.z - b.z)
		if away.length() < 1.6:
			away = away.normalized() * 1.6 if away.length() > .01 else Vector2(0, -1.6)
			spot = Vector3(b.x + away.x, 0, b.z + away.y)
	return spot

func spawn(i: int) -> Vector3:
	return Vector3(-1.5 + i * 1.5, .1, 3)

func build() -> void:
	load_scene("res://stages/banyo")
	puzzles = [
		{"name": "Tıpa", "hint": "dolabın üstündeki tıpayı gidere tak", "auto": _plug_in},
		{"name": "Musluk", "hint": "iki pedala birlikte bas, su yeşil çizgide kalsın", "auto": _auto_fill},
		{"name": "Sabun", "hint": "ördeğin üstüne atla, rafa sıçra, sabunu it", "auto": _drop_soap},
		{"name": "Şifre", "hint": "aynadaki sırayla renkli düğmelere bas", "auto": _open_door},
	]
	# tıpa + zinciri
	part(cylinder(.42, .22, .34), Color("#2a2830"), Vector3(0, .11, 0), plug)
	var ring := TorusMesh.new()
	ring.inner_radius = .13
	ring.outer_radius = .2
	part(ring, Color("#d9a441"), Vector3(0, .4, 0), plug, .25).rotation.x = PI / 2
	add_child(plug)
	# su, hedef çizgileri
	water = part(box(Vector3(11.4, 1, 4.4)), Color(.3, .75, .95, .55), Vector3(-2, .25, -5.2), null, .1)
	for y: float in [LEVEL_MIN, LEVEL_MAX]:
		part(box(Vector3(11.4, .07, .04)), Color("#3fbf5a"), Vector3(-2, .25 + y, -7.42))
	stream = part(cylinder(.14, 1), Color(.55, .85, 1, .75), Vector3(-7.3, 2, -5.2))
	for i in 2:
		pads.append(part(cylinder(.85, .14), COLORS[0 if i == 0 else 2], PEDALS[i]))
	# ördek
	var yellow := Color("#ffd23a")
	part(sphere(.95), yellow, Vector3(0, -.35, 0), duck).scale = Vector3(1.25, .62, 1.0)
	part(sphere(.45), yellow, Vector3(.85, .15, 0), duck)
	part(cylinder(.2, .4, .02), Color("#f2801c"), Vector3(1.35, .1, 0), duck).rotation.z = -PI / 2
	for z: float in [-.3, .3]:
		part(sphere(.07), Color("#18141c"), Vector3(1.18, .3, z), duck, .1)
	part(cylinder(.62, .08), Color("#f2b01c"), Vector3(-.15, .2, 0), duck)
	add_child(duck)
	duck_solid = solid(Vector3(0, -5, -5), Vector3(1.9, .5, 1.9))
	duck_solid.bounce = 16.5
	# sabun
	soap = part(box(Vector3(1.1, .45, .75)), Color("#f29ab0"), Vector3(1.6, 5.85, -7.0), null, .2)
	# ayna: buğu + şifre
	for i in 3:
		var s := part(sphere(.48), Color.WHITE, Vector3(6.75 + i * 1.05, 3.65, -7.9))
		s.scale = Vector3(1, 1, .18)
		symbols.append(s)
	fog = part(box(Vector3(3.55, 2.25, .06)), Color(.88, .92, .95, .96), Vector3(7.8, 3.65, -7.77), null, .9)
	for i in 3:
		buttons.append(part(cylinder(.8, .3, .7), COLORS[i], BUTTONS[i] + Vector3(0, .1, 0)))
	# buhar
	for i in 14:
		var puff := part(sphere(.45), Color(.95, .97, 1, .22), Vector3.ZERO, null, 1.0)
		puff.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		steam.append(puff)
	# kapı
	part(box(Vector3(.25, 4.5, 3.55)), Color("#c9814a"), Vector3(0, 2.25, 1.8), door)
	for y: float in [1.2, 3.2]:
		part(box(Vector3(.1, 1.3, 2.6)), Color("#b06a38"), Vector3(.15, y, 1.8), door)
	part(sphere(.18), Color("#e8c25a"), Vector3(.3, 2.2, 3.0), door, .2)
	door.position = Vector3(-11.15, 0, 2.4)
	add_child(door)
	door_solid = solid(Vector3(-11.15, 2.3, 4.2), Vector3(.4, 4.6, 3.6))

func reset() -> void:
	current = 0
	_wait = 0.0
	plugged = false
	plug.position = PLUG_HOME
	level = 0.0
	soap_fall = -1.0
	soap.position = Vector3(1.6, 5.85, -7.0)
	soap.rotation = Vector3.ZERO
	entered = 0
	_on = [false, false, false]
	_bot_done = false
	code = [0, 1, 2]
	code.shuffle()
	for i in 3:
		(symbols[i].material_override as StandardMaterial3D).albedo_color = COLORS[code[i]]
		(symbols[i].material_override as StandardMaterial3D).emission = COLORS[code[i]] * .7
		symbols[i].visible = false
	fog.visible = false
	door.rotation.y = 0.0
	door_solid.on = true
	message = ""

# --- tıpa ---
func use_label(a: Actor) -> String:
	if a.carry == plug:
		return "TAK" if near(a, DRAIN, 1.6) else "BIRAK"
	if not plugged and a.carry == null and near(a, plug.position, 1.5):
		return "AL"
	return ""

func use(a: Actor) -> void:
	match use_label(a):
		"AL":
			a.carry = plug
			game.sfx.play("click")
		"TAK":
			a.carry = null
			_plug_in()
		"BIRAK":
			a.carry = null
			plug.position = a.position + Vector3(sin(a.face), 0, cos(a.face)) * .7
			game.sfx.play("thud")

func _plug_in() -> void:
	for a in game.actors:
		if a.carry == plug:
			a.carry = null
	plugged = true
	plug.position = DRAIN + Vector3(0, .06, 0)
	solve(0)

# --- su ---
func _auto_fill() -> void:
	level = move_toward(level, 1.12, .016)
	if level >= 1.12:
		solve(1)

func _drop_soap() -> void:
	if soap_fall < 0:
		soap_fall = 0.0
		game.sfx.play("whistle")

func _open_door() -> void:
	fog.visible = true
	for s in symbols:
		s.visible = true
	door_solid.on = false
	solve(3)

func tick(dt: float, clock: float) -> void:
	# düşen nesneler gidere dönsün
	var held := false
	for a in game.actors:
		held = held or a.carry == plug
	if not plugged and not held:
		var floor_y := 0.0
		for s in solids:
			if s.on and plug.position.x > s.min.x and plug.position.x < s.max.x and plug.position.z > s.min.z and plug.position.z < s.max.z and s.max.y <= plug.position.y + .3:
				floor_y = maxf(floor_y, s.max.y)
		plug.position.y = move_toward(plug.position.y, floor_y, dt * 9)

	# musluk: iki pedal birden
	var both := true
	for i in 2:
		var p := pressed(PEDALS[i])
		both = both and p
		pads[i].position.y = PEDALS[i].y - (.05 if p else 0.0)
	var pouring := false
	if current == 1 and active(1):
		if both:
			pouring = true
			level += dt * .22
			if level > LEVEL_MAX + .12:
				level = 0.0
				game.sfx.play("boom")
				game.flash("Su taştı! Küvet boşaldı, yeniden dene.")
		elif level >= LEVEL_MIN and level <= LEVEL_MAX:
			solve(1)
	elif current == 1:
		pouring = true
	water.visible = level > .02
	water.scale.y = maxf(.01, level)
	water.position.y = .25 + level / 2
	stream.visible = pouring
	var top := .25 + level
	stream.scale.y = 3.4 - top
	stream.position.y = (3.4 + top) / 2

	# ördek suyun üstünde gezer
	var dx := -1.2 + sin(clock * .45) * 4.2
	duck.position = Vector3(dx, .25 + level + .28 + sin(clock * 2.3) * .04, -5.3)
	duck.rotation.y = 0.0 if cos(clock * .45) > 0 else PI
	duck_solid.on = current >= 2
	duck_solid.move(Vector3(dx, duck.position.y - .05, -5.3) - duck_solid.center())

	# sabun: itince raftan küvete düşer
	if current == 2 and active(2) and soap_fall < 0:
		for a in game.actors:
			if near(a, soap.position - Vector3(0, .25, 0), .95):
				_drop_soap()
	if soap_fall >= 0:
		soap_fall += dt
		var t := minf(soap_fall, 1.1)
		soap.position = Vector3(1.6, 5.85 - 3.0 * t * t, -7.0 + t * 1.6)
		soap.position.y = maxf(soap.position.y, .25 + level)
		soap.rotation = Vector3(t * 6, t * 3, 0) if t < 1.1 else Vector3.ZERO
		if soap_fall > 1.1 and current == 2:
			game.sfx.play("quack")
			solve(2)

	# buhar ve ayna
	var steamy := current >= 3
	if steamy and not fog.visible:
		fog.visible = true
	for i in steam.size():
		var k := fmod(clock * .18 + i / float(steam.size()), 1.0)
		steam[i].visible = steamy and level > .1
		steam[i].position = Vector3(-6.5 + fmod(i * 3.7, 9.0), .4 + level + k * 3.5, -6.8 + fmod(i * 1.9, 3.2))
		steam[i].scale = Vector3.ONE * (.4 + k)
	var shown := 1.0 if current >= 3 else 0.0
	var fm: StandardMaterial3D = fog.material_override
	fm.albedo_color.a = move_toward(fm.albedo_color.a, .96 - shown * .85, dt * .5)
	for s in symbols:
		s.visible = current >= 3

	# renk düğmeleri
	for i in 3:
		var p := pressed(BUTTONS[i])
		if game.bots:
			var hero: Actor = game.actors[game.me]
			p = near(hero, BUTTONS[i], .95) and hero.ground != null
		buttons[i].position.y = BUTTONS[i].y + (.02 if p else .1)
		if p and not _on[i] and current == 3 and active(3):
			if code[entered] == i:
				entered += 1
				game.sfx.play("coin")
				if entered == 3:
					_open_door()
			else:
				entered = 0
				game.sfx.play("boom")
				game.flash("Yanlış sıra (%s). Baştan." % NAMES[i])
		_on[i] = p
	door.rotation.y = move_toward(door.rotation.y, 1.7 if current >= 4 else 0.0, dt * 1.6)

	# tehlike: sulu küvete düşen dışarı döner
	if level > .5:
		for a in game.actors:
			var p: Vector3 = a.position
			if p.x > -7.8 and p.x < 3.8 and p.z > -7.45 and p.z < -3.0 and p.y < .25 + level - .45:
				a.put(Vector3(-3.7, 1.2, -1.1))
				game.sfx.play("quack")
				game.flash("Suya düştün!")

	# çıkış: herkes kapıda
	if current >= 4:
		var out := true
		for a in game.actors:
			out = out and a.position.x < -9.6 and a.position.z > 2.2 and a.position.z < 6.2
		if out:
			game.win()
