# Araba içi: 1) oklara basarak radyoyu yeşil istasyona getir  2) kemer tokasına bas, asansörle koltuğa çık
#   3) kasislerde havada ol, torpidodaki kornaya ulaş  4) cam kolunu hızlı hızlı çevir, camdan çık
# Sahne kodla kurulur, pişmiş model yoktur.
extends Stage

const DECK := 4.0                               # koltuk / torpido yüksekliği
const EDGE := -4.0                              # koltukların ön yüzü
const PADS := [Vector3(-3.2, .06, 4.4), Vector3(3.2, .06, 4.4)]
const BUCKLE := Vector3(-6.5, 0, -1.0)
const LIFT_AT := Vector3(-3.0, 0, -2.9)
const LOW := .28
const WAIT := 3.0                               # asansör altta / üstte bekleme
const MOVE := 2.0
const HORN := Vector3(9.0, DECK, -6.0)
const CRANK := Vector3(8.6, DECK, -8.6)
const BUMP_EVERY := 3.6
const TUNE_W := .07                             # yeşil bandın yarı genişliği

var needle: MeshInstance3D
var zone: MeshInstance3D
var tune := 0.0
var target := .5
var tune_hold := 0.0
var pads: Array[MeshInstance3D] = []
var lift := Node3D.new()
var lift_solid: Solid
var strap: MeshInstance3D
var ride := -1.0
var stairs: Array[Node3D] = []
var stair_solids: Array[Solid] = []
var bump := BUMP_EVERY
var horn: MeshInstance3D
var crank := Node3D.new()
var glass: MeshInstance3D
var wind := 0.0
var road: Array[Node3D] = []
var trees: Array[Node3D] = []
var dice := Node3D.new()

func title() -> String: return "Araba İçi"
func win_title() -> String: return "Arabadan çıktınız!"
func done_text() -> String: return "Cam açıldı! Herkes sağdaki cama"

func mood(env: Environment, sun: DirectionalLight3D) -> void:
	env.background_color = Color("#241c28")
	env.ambient_light_color = Color("#e6d8d0")
	env.ambient_light_energy = .6
	sun.light_color = Color("#fff0d0")
	sun.light_energy = 1.0

func block(x0: float, x1: float, y0: float, y1: float, z0: float, z1: float, color: Color, hard := true, parent: Node = null, rough := .85) -> MeshInstance3D:
	var size := Vector3(x1 - x0, y1 - y0, z1 - z0)
	var at := Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
	var node := part(box(size), color, at, parent, rough)
	if hard:
		solid(at, size)
	return node

func word(text: String, at: Vector3, size := 90, color := Color.WHITE, parent: Node = null) -> Label3D:
	var l := Label3D.new()
	l.text = text
	l.font_size = size
	l.outline_size = 16
	l.modulate = color
	l.pixel_size = .0055
	l.position = at
	(parent if parent else self).add_child(l)
	return l

func build() -> void:
	back_z = -10.6
	puzzles = [
		{"name": "Radyo", "hint": "oklara bas, ibreyi yeşile getirip in", "auto": _tuned},
		{"name": "Kemer", "hint": "tokaya bas, asansöre bin, koltuğa çık", "auto": _buckled},
		{"name": "Kasis", "hint": "KASİS anında zıpla, torpidodaki kornaya ulaş", "auto": _honk},
		{"name": "Cam", "hint": "cam kolunu HIZLI HIZLI çevir", "auto": _open_window},
	]
	# taban halısı
	block(-11.6, 11.6, -1, 0, -11, 11, Color("#3a3440"))
	for i in 9:
		block(-10 + i * 2.4, -9.2 + i * 2.4, 0, .02, -3.5, 10.5, Color("#453d4d"), false)
	# kapılar, görünmez arka
	block(-11.8, -11, 0, DECK + 1.2, -11, 11, Color("#8a5a4a"))
	solid(Vector3(-11.4, 9, 0), Vector3(.8, 8, 23))
	block(11, 11.8, 0, DECK + .4, -11, 11, Color("#8a5a4a"))
	solid(Vector3(11.4, 9, 0), Vector3(.8, 10, 23))
	solid(Vector3(0, 6, 11.5), Vector3(24, 16, 1))
	solid(Vector3(0, 8, -11.4), Vector3(24, 16, .8))
	# koltuklar ve torpido (üst kat)
	block(-11, 11, 0, DECK, -11, EDGE, Color("#2c2a34"))
	for x: float in [-7.0, 7.0]:
		block(x - 3.6, x + 3.6, DECK - .02, DECK + .04, -8.0, EDGE + .1, Color("#5a7a9a"), false)
		for k in 6:
			block(x - 3.2 + k * 1.15, x - 2.9 + k * 1.15, .2, DECK - .2, EDGE, EDGE + .06, Color("#4a688a"), false)
	block(-11, 11, DECK - .02, DECK + .03, -11, -8.4, Color("#4a3440"), false)
	# direksiyon
	var wheel := TorusMesh.new()
	wheel.inner_radius = 1.5
	wheel.outer_radius = 1.95
	part(wheel, Color("#26222c"), Vector3(-6, DECK + 2.0, -10.3), null, .5).rotation.x = PI / 2 - .25
	part(cylinder(.6, .3), Color("#3a3644"), Vector3(-6, DECK + 2.0, -10.3)).rotation.x = PI / 2
	for a: float in [0.0, 2.1, -2.1]:
		var spoke := part(box(Vector3(.25, 1.6, .2)), Color("#3a3644"), Vector3(-6 - sin(a) * .9, DECK + 2.0 - cos(a) * .9, -10.3))
		spoke.rotation.z = -a
	# ön cam: gök, yol, geçen ağaçlar
	block(-11, 11, DECK + .2, DECK + 7, -11.3, -11.1, Color("#9fd0f0"), false)
	block(-11, 11, DECK + .2, DECK + 1.6, -11.12, -11.05, Color("#6a6a72"), false)
	for i in 7:
		var line := Node3D.new()
		block(-.5, .5, -.06, .06, 0, .02, Color.WHITE, false, line)
		add_child(line)
		road.append(line)
		var tree := Node3D.new()
		part(cylinder(.14, .9), Color("#7a4a2c"), Vector3(0, .45, 0), tree)
		part(sphere(.6), Color("#4f9a4a"), Vector3(0, 1.3, 0), tree)
		tree.scale.z = .15
		add_child(tree)
		trees.append(tree)
	for x: float in [-11.0, -3.6, 3.6, 11.0]:
		block(x - .18, x + .18, DECK, DECK + 7, -11.1, -10.95, Color("#8a5a4a"), false)
	# ayna zarları
	for i in 2:
		part(cylinder(.02, 1.6), Color("#d9c39a"), Vector3(i * .7 - .35, -.8, 0), dice)
		part(box(Vector3(.5, .5, .5)), Color("#f6f1ea"), Vector3(i * .7 - .35, -1.8, 0), dice).rotation = Vector3(.4, i + .5, .2)
	dice.position = Vector3(1.5, DECK + 6.2, -10.4)
	add_child(dice)
	# radyo paneli (koltuğun ön yüzünde) ve ok plakaları
	block(-3.6, 3.6, .9, 3.3, EDGE, EDGE + .14, Color("#1c1a22"), false)
	block(-3.0, 3.0, 1.7, 2.5, EDGE + .14, EDGE + .18, Color("#f6ead0"), false)
	for i in 7:
		word(str(88 + i * 3), Vector3(-2.7 + i * .9, 2.82, EDGE + .2), 60, Color("#c9c4e8"))
	zone = part(box(Vector3(TUNE_W * 2 * 5.6, .7, .04)), Color("#3fbf5a"), Vector3(0, 2.1, EDGE + .2))
	needle = part(box(Vector3(.1, 1.0, .06)), Color("#e2463a"), Vector3(0, 2.1, EDGE + .24))
	word("♪ RADYO ♪", Vector3(0, 1.3, EDGE + .2), 70, Color("#f2bd2c"))
	for i in 2:
		pads.append(part(cylinder(.95, .14), Color("#2f7ac6"), PADS[i]))
		word("◀" if i == 0 else "▶", PADS[i] + Vector3(0, .14, 0), 150).rotation.x = -PI / 2
	# kemer tokası, asansör, kayış
	block(BUCKLE.x - .45, BUCKLE.x + .45, 0, .8, BUCKLE.z - .35, BUCKLE.z + .35, Color("#c5ccd6"))
	part(box(Vector3(.45, .2, .4)), Color("#e2463a"), BUCKLE + Vector3(0, .9, 0))
	part(box(Vector3(2.2, .26, 2.2)), Color("#26222c"), Vector3(0, -.13, 0), lift)
	part(box(Vector3(1.9, .04, 1.9)), Color("#f2bd2c"), Vector3(0, .01, 0), lift)
	add_child(lift)
	lift_solid = solid(LIFT_AT, Vector3(2.2, .26, 2.2))
	strap = part(box(Vector3(.5, 1, .08)), Color("#3a3644"), Vector3.ZERO)
	# minder basamakları: kemer çözülünce herkes için
	for i in 2:
		var h := DECK * (i + 1) / 3.0
		var z0 := EDGE + 1.5 * (1 - i)
		var s := Node3D.new()
		part(box(Vector3(2.4, h, 1.5)), Color("#d8a24a") if i == 0 else Color("#c9704a"), Vector3(0, h / 2, 0), s, .95)
		s.position = Vector3(-9.0, 0, z0 + .75)
		add_child(s)
		stairs.append(s)
		stair_solids.append(solid(Vector3(-9.0, h / 2, z0 + .75), Vector3(2.4, h, 1.5)))
	# korna ve cam kolu
	part(cylinder(1.0, .2), Color("#26222c"), HORN + Vector3(0, .1, 0))
	horn = part(cylinder(.7, .3, .55), Color("#e2463a"), HORN + Vector3(0, .3, 0), null, .3)
	word("KORNA", HORN + Vector3(0, 1.2, 0), 70, Color("#fff0cf")).billboard = BaseMaterial3D.BILLBOARD_ENABLED
	part(cylinder(.14, 1.0), Color("#c5ccd6"), CRANK + Vector3(0, .5, 0), null, .3)
	part(box(Vector3(.14, .2, 1.3)), Color("#c5ccd6"), Vector3.ZERO, crank, .3)
	part(sphere(.24), Color("#26222c"), Vector3(0, 0, .65), crank, .4)
	crank.position = CRANK + Vector3(0, 1.05, 0)
	add_child(crank)
	solid(CRANK + Vector3(0, .5, 0), Vector3(.4, 1.0, .4))
	# sağ cam
	block(11.0, 11.1, DECK + .4, DECK + 3.6, -10.2, -5.8, Color("#ffe6a8"), false)
	for z: float in [-10.3, -5.7]:
		block(10.85, 11.1, DECK + .4, DECK + 3.8, z - .15, z + .15, Color("#8a5a4a"), false)
	block(10.85, 11.1, DECK + 3.6, DECK + 3.9, -10.4, -5.6, Color("#8a5a4a"), false)
	glass = part(box(Vector3(.1, 3.2, 4.4)), Color(.55, .75, .9, .75), Vector3(10.9, DECK + 2.0, -8.0), null, .05)
	# yere dökülenler: patates kızartması, bozukluk, bardak
	for f: Array in [[-7.0, 7.5, .5], [6.5, 8.6, -.9], [8.0, 1.0, 1.3], [-8.5, 2.6, 2.2]]:
		part(box(Vector3(2.0, .28, .28)), Color("#f2c14e"), Vector3(f[0], .16, f[1])).rotation.y = f[2]
	for c: Array in [[5.0, 7.0], [-5.0, 9.0], [9.0, 5.0]]:
		part(cylinder(.6, .1), Color("#d9a441"), Vector3(c[0], .06, c[1]), null, .25)
	part(cylinder(.8, 2.4, 1.0), Color("#e2463a"), Vector3(9.3, 1.2, 9.2))
	part(cylinder(.07, 1.6), Color("#f6f1ea"), Vector3(9.5, 3.0, 9.2)).rotation.z = -.25
	solid(Vector3(9.3, 1.2, 9.2), Vector3(1.8, 2.4, 1.8))

func reset() -> void:
	current = 0
	_wait = 0.0
	target = randf_range(.45, .85)
	tune = .08
	tune_hold = 0.0
	ride = -1.0
	_move_lift(LOW)
	for i in 2:
		stairs[i].visible = false
		stair_solids[i].on = false
	bump = BUMP_EVERY
	wind = 0.0
	crank.rotation.x = 0.0

func spawn(i: int) -> Vector3:
	return Vector3(-2.1 + i * 1.4, .1, 8.4)

# --- bulmacalar ---
func use_label(a: Actor) -> String:
	if current == 1 and ride < 0 and near(a, BUCKLE, 1.7):
		return "TAK"
	if current == 2 and near(a, HORN, 1.7):
		return "ÇAL"
	if current == 3 and near(a, CRANK, 1.7):
		return "ÇEVİR"
	return ""

func use(a: Actor) -> void:
	match use_label(a):
		"TAK":
			if active(1):
				ride = 0.0
				game.sfx.play("click")
		"ÇAL":
			if active(2):
				_honk()
		"ÇEVİR":
			if active(3):
				wind = minf(1.0, wind + .13)
				crank.rotation.x += 1.3
				game.sfx.play("clack")
				if wind >= 1.0:
					_open_window()

func _tuned() -> void:
	tune = target
	game.sfx.play("coin")
	solve(0)

func _buckled() -> void:
	solve(1)

func _honk() -> void:
	if current == 2:
		game.sfx.play("whistle")
		solve(2)

func _open_window() -> void:
	if current == 3:
		wind = 1.0
		solve(3)

func _move_lift(top: float) -> void:
	lift.position = Vector3(LIFT_AT.x, top, LIFT_AT.z)
	lift_solid.move(Vector3(LIFT_AT.x, top - .13, LIFT_AT.z) - lift_solid.center())
	strap.scale.y = maxf(.1, DECK + 2.6 - top)
	strap.position = Vector3(LIFT_AT.x, top + strap.scale.y / 2, LIFT_AT.z - 1.0)

func tick(dt: float, clock: float) -> void:
	# yol akar, ağaçlar geçer, zarlar sallanır
	var jolt := maxf(0.0, .5 - (BUMP_EVERY - bump)) if current == 2 else 0.0
	for i in road.size():
		var x := wrapf(i * 3.3 - clock * 7.0, -11.0, 11.0)
		road[i].position = Vector3(x, DECK + .8 + jolt * .3, -11.0)
		trees[i].position = Vector3(wrapf(i * 3.1 - clock * 4.0, -10.5, 10.5), DECK + 1.6 + jolt * .3, -11.0)
	dice.rotation.z = sin(clock * 2.3) * .12 + jolt * sin(clock * 30.0)

	# 1: radyo
	var moved := 0.0
	for i in 2:
		var p := pressed(PADS[i])
		pads[i].position.y = PADS[i].y - (.05 if p else 0.0)
		if p:
			moved += -1.0 if i == 0 else 1.0
	if current == 0:
		if moved != 0:
			var before := int(tune * 24)
			tune = clampf(tune + moved * dt * .2, 0.0, 1.0)
			if int(tune * 24) != before:
				game.sfx.play("clack")
		tune_hold = tune_hold + dt if absf(tune - target) < TUNE_W and moved == 0 else 0.0
		if tune_hold >= .8:
			_tuned()
	needle.position.x = -2.8 + tune * 5.6
	zone.position.x = -2.8 + target * 5.6

	# 2: kemer asansörü (bekle, çık, bekle, in)
	var top := lift.position.y
	if ride >= 0:
		var before := ceili(WAIT - ride)
		ride += dt
		if ride < WAIT:
			top = LOW
			if ceili(WAIT - ride) != before:
				game.flash("Kemer çekiyor: %d" % ceili(WAIT - ride))
		elif ride < WAIT + MOVE:
			top = lerpf(LOW, DECK, (ride - WAIT) / MOVE)
		elif ride < WAIT * 2 + MOVE:
			top = DECK
		else:
			top = lerpf(DECK, LOW, clampf((ride - WAIT * 2 - MOVE) / MOVE, 0.0, 1.0))
			if ride >= WAIT * 2 + MOVE * 2:
				ride = -1.0
	var dy := top - lift.position.y
	if dy != 0:
		for a in game.actors:
			if a.ground == lift_solid:
				a.position.y += dy
		_move_lift(top)
	for i in 2:
		stairs[i].visible = current >= 2
		stair_solids[i].on = current >= 2
	if current == 1:
		for a in game.actors:
			if a.position.y > DECK - .1 and a.position.z < EDGE:
				_buckled()

	# 3: kasis — yalnız yönetilen oyuncu sınanır (ağ gelince herkes kendi zıplamasını yapacak)
	if current == 2 and active(2):
		var hero: Actor = game.actors[game.me]
		var up := hero.position.y > DECK - .3 and hero.position.z < EDGE
		var before := ceili(bump)
		bump -= dt
		if up and ceili(bump) != before and bump > 0 and bump <= 2.0:
			game.flash("Kasis geliyor: %d" % ceili(bump))
			game.sfx.play("bell" if ceili(bump) == 1 else "clack")
		if bump <= 0:
			bump += BUMP_EVERY
			game.sfx.play("boom")
			if up and hero.ground != null:
				hero.put(Vector3(LIFT_AT.x, DECK + .2, EDGE - 1.2))
				game.flash("Kasiste yere yapıştın! Baştan.")
			elif up:
				game.flash("Atlattın!")
	horn.position.y = HORN.y + (.18 if current >= 3 else .3)

	# 4: cam kolu; bırakınca cam geri kapanır
	if current == 3:
		wind = maxf(0.0, wind - dt * .14)
	glass.position.y = DECK + 2.0 - wind * 3.0

	if current >= 4:
		var out := true
		for a in game.actors:
			out = out and a.position.x > 8.4 and a.position.z < -5.4 and a.position.y > DECK - .3
		if out:
			game.win()

# --- otomatik oyuncular ---
func bot_goal(i: int) -> Vector3:
	var hero: Actor = game.actors[game.me]
	var bot: Actor = game.actors[i]
	var me := bot.position
	var k := i - 1 if i > game.me else i
	var up := me.y > DECK - .3 and me.z < EDGE + .2
	var want_up := current >= 4 or (hero.position.y > DECK - .3 and hero.position.z < EDGE)
	if up:
		if current >= 4:
			return Vector3(9.6, DECK, -9.4 + k * 1.5)
		return Vector3(clampf(hero.position.x + (k - 1) * 1.5, -9.5, 9.5), DECK, clampf(hero.position.z + 1.2, -9.0, EDGE - .8))
	if want_up and current >= 2:
		# minderlerin önüne gel, sonra yukarı yürü (takılınca zıplar)
		var lined := absf(me.x + 9.0) < .7 and me.z < 1.0
		return Vector3(-9.0, 0, EDGE - 1.5 if lined else .4)
	var spot := Vector3(clampf(hero.position.x + (k - 1) * 1.7, -9.0, 9.0), 0, clampf(hero.position.z + 2.0, EDGE + 2.0, 9.5))
	for p: Vector3 in PADS:
		if Vector2(spot.x - p.x, spot.z - p.z).length() < 1.7:
			spot.z = p.z + 2.0
	return spot
