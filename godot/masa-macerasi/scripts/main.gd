# Masa Macerası (Godot): minik kahraman, dev çalışma masası. three.js sürümünün (game3d/) birebir taşınmışı.
extends Node3D

const RAD := .34
const TALL := 1.7

var solids: Array[Solid] = []
var still := Node3D.new()  # kımıldamayan her şey; sonda malzemeye göre birleştirilir
var sfx := Sfx.new()
var mood := Mood.new()
var hud := Hud.new()
var toys: Toys
var camera := Camera3D.new()

# oyuncu durumu (ileride her oyuncu için ayrı tutulacak)
var pos := Vector3.ZERO
var vel := Vector3.ZERO
var face := PI / 2
var head := PI / 2
var ground: Solid = null
var jumps := 0
var dash := 0.0
var dash_cool := 0.0
var safe := Vector3.ZERO
var got := 0
var won := false
var won_at := 0.0
var time := 0.0
var walked := 0.0
var aimed := false

var started := false
var clock := 0.0
var manual := false  # testte adımlar dışarıdan verilir
var axis := Vector2.ZERO  # klavye / test yönü
var yaw := -.35
var pitch := .48
var idle := 9.0
var look := Vector3(-8, 1.4, 3)
var cam_dist := 9.0

var buttons: Array[Node3D] = []
var stretch := 0.0
var stretch_v := 0.0
var _dent := 0.0
var _dent_v := 0.0
var _mat_node: Node3D
var _trampoline: Solid
var _lift: Solid
var _lift_node: Node3D
var _marbles := []
var _star: Node3D
var _hero := Node3D.new()
var _rig := Node3D.new()
var _legs: Array[Node3D] = []
var _arms: Array[Node3D] = []
var _tail: Node3D

func solid(center: Vector3, size: Vector3) -> Solid:
	var s := Solid.new(center, size)
	solids.append(s)
	return s

func add_button(at: Vector3, hidden := false) -> Node3D:
	var node := Node3D.new()
	Assets.model("button", node).rotation.x = PI / 2
	node.position = at
	node.visible = not hidden
	node.set_meta("hidden0", hidden)
	add_child(node)
	buttons.append(node)
	return node

func _slab(size: Vector3, material: String, at: Vector3, r := .12) -> void:
	Assets.mesh(still, Assets.rounded_box(size, r), Assets.mat(material), at)

func _textured(name: String, rough := .85) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_texture = Assets.tex(name)
	m.roughness = rough
	return m

func _decal(w: float, h: float, texture: String, at: Vector3, parent: Node) -> void:
	var m := _textured(texture, .6)
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	Assets.mesh(parent, Assets.plane(w, h), m, at, false)

func _book(n: int, center: Vector3, size: Vector3) -> void:
	Assets.model("book%d" % n, still, center)
	solid(center, size)

func _build_world() -> void:
	# masa, duvar, zemin
	_slab(Vector3(48, 1.2, 24), "table", Vector3(10, -.6, 0), .3)
	solid(Vector3(10, -.6, 0), Vector3(48, 1.2, 24))
	for p: Vector2 in [Vector2(-12, -10), Vector2(-12, 10), Vector2(32, -10), Vector2(32, 10)]:
		Assets.model("leg", still, Vector3(p.x, -9.6, p.y))
	var wall := Assets.mesh(still, Assets.plane(160, 80), Assets.mat("plaster"), Vector3(10, 10, -12.6), false)
	wall.rotation.x = PI / 2
	Assets.mesh(still, Assets.plane(160, 100), Assets.mat("floor"), Vector3(10, -18, 8), false)
	Assets.model("window", still, Vector3(-2, 9, -12.3))
	var sky := StandardMaterial3D.new()
	sky.albedo_texture = Assets.tex("sky")
	sky.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	Assets.mesh(still, Assets.plane(8, 8), sky, Vector3(-2, 9, -12.25), false).rotation.x = PI / 2
	# kesme matı ve kâğıtlar
	var cutmat := _textured("cutmat_c")
	Assets.mesh(still, Assets.plane(9, 7), cutmat, Vector3(-7, .031, 3), false)
	var note := _textured("note_c")
	for p: Vector3 in [Vector3(9, 6, .3), Vector3(11, 7, -.2), Vector3(25, 5, .5)]:
		Assets.mesh(still, Assets.plane(4, 5.4), note, Vector3(p.x, .033 + p.z * .01, p.y), false).rotation.y = p.z

	# kitap merdiveni
	_book(0, Vector3(-1, .45, -2), Vector3(4.2, .9, 5))
	_book(1, Vector3(2.6, .45, -2), Vector3(3.2, .9, 4.6))
	_book(2, Vector3(2.7, 1.35, -2), Vector3(2.9, .9, 4.2))
	_book(3, Vector3(5.6, .45, -2), Vector3(3, .9, 4.4))
	_book(4, Vector3(5.5, 1.35, -2), Vector3(2.8, .9, 4))
	_book(5, Vector3(5.6, 2.25, -2), Vector3(2.9, .9, 4.2))

	# cetvel köprü (kitaplardan küp kulesine)
	Assets.model("ruler", still, Vector3(10.1, 2.58, -2))
	solid(Vector3(10.1, 2.58, -2), Vector3(6.4, .24, 1.3))
	var cubes := [[14.2, .9, -2.0, 1.8], [14.2, 2.25, -2.0, .9], [16.0, .9, -2.0, 1.8], [12.6, .45, 2.5, .9]]
	for i in cubes.size():
		var c: Array = cubes[i]
		Assets.model("cube%d" % i, still, Vector3(c[0], c[1], c[2]))
		solid(Vector3(c[0], c[1], c[2]), Vector3.ONE * c[3])
	for i in 9:
		_decal(.3, .24, "label_%d" % i, Vector3(7.1 + i * .75, 2.702, -1.9), still)

	# trambolin
	Assets.model("tramp", still, Vector3(19.5, 0, -1))
	_mat_node = Assets.model("trampmat", self, Vector3(19.5, .47, -1))
	_trampoline = solid(Vector3(19.5, .275, -1), Vector3(2.2, .55, 2.2))
	_trampoline.bounce = 19.0

	# raflar
	for d: Array in [["shelfA", 22.0, 5.6, 9.0], ["shelfB", 36.0, 6.8, 6.0]]:
		Assets.model(d[0], still, Vector3(d[1], d[2] - .25, -8.5))
		solid(Vector3(d[1], d[2] - .25, -8.5), Vector3(d[3], .5, 8))
	_book(6, Vector3(20, 6.05, -10), Vector3(1.2, .9, 2.4))
	# kibrit kutusu: raflar arasında gidip gelen platform
	_lift = solid(Vector3(28.5, 5.85, -7), Vector3(2.6, .5, 2.6))
	_lift.moving = true
	_lift_node = Assets.model("matchbox", self, Vector3(28.5, 5.85, -7))
	_decal(1.45, .46, "label_kibrit", Vector3(0, .267, .34), _lift_node)

	# dev kupa, kalemlik, kalemler
	Assets.model("mug", still, Vector3(8, 0, 4))
	solid(Vector3(8, 1.55, 4), Vector3(2.9, 3.1, 2.9))
	Assets.model("cup", still, Vector3(-11, 1.3, -6))
	solid(Vector3(-11, 1.3, -6), Vector3(2.3, 2.6, 2.3))
	for i in 5:
		var p := Assets.model("pencil%d" % i, still, Vector3(-11 + (i - 2) * .27, 3.6, -6 + (i % 2) * .5 - .25))
		p.basis = Basis.from_euler(Vector3((i % 2 - .5) * .3, i * .9, (i - 2) * -.09), EULER_ORDER_XYZ)
	for d: Array in [[5, -4.0, 5.0, .25], [6, 23.0, 4.5, -.4]]:
		var p := Assets.model("pencil%d" % d[0], still, Vector3(d[1], .2, d[2]))
		p.basis = Basis.from_euler(Vector3(0, d[3], PI / 2), EULER_ORDER_XYZ)
	solid(Vector3(-4, .2, 5), Vector3(5, .4, .7))
	solid(Vector3(23, .2, 4.5), Vector3(4.8, .4, 1.2))

	# masa lambası
	Assets.model("lamp", still, Vector3(11, 0, -9))
	solid(Vector3(11, .2, -9), Vector3(3, .4, 3))

	# yuvarlanan bilyeler (çarparsa geri iter)
	for d: Array in [[1.0, 2.5, 6.0, 2.4, "#1f8fd0"], [23.0, 3.0, 5.0, 3.1, "#d63b84"], [-3.0, 8.0, 7.0, 1.7, "#5fa02c"]]:
		var glass: StandardMaterial3D = Assets.mat("glass").duplicate()
		glass.albedo_color = Color(d[4])
		_marbles.append({"x": d[0], "span": d[2], "v": d[3], "node": Assets.model("marble", self, Vector3(d[0], .55, d[1]), {"glass": glass})})

	# müzik kutusu (hedef) ve altın yıldız
	Assets.model("musicbox", still, Vector3(36, 7.3, -8.5))
	solid(Vector3(36, 7.3, -8.5), Vector3(2.2, 1, 2.2))
	solid(Vector3(36, 8.75, -9.7), Vector3(2.16, 2, .18))
	_star = Assets.model("star", self, Vector3(36, 9.3, -8.5))

	for p: Vector3 in [Vector3(-6, .8, 1), Vector3(-1, 1.7, -1), Vector3(2.6, 2.6, -2), Vector3(5.6, 3.5, -2), Vector3(10, 3.5, -2), Vector3(14.2, 3.5, -2),
			Vector3(8, .8, 7.5), Vector3(19.5, 4.8, -1), Vector3(23, 6.4, -6), Vector3(20, 7.3, -10), Vector3(30, 7.3, -7.5), Vector3(34.5, 7.6, -8.5)]:
		add_button(p)

func _build_hero() -> void:
	add_child(_hero)
	_hero.add_child(_rig)
	Assets.model("torso", _rig, Vector3(0, .55, 0))
	Assets.model("head", _rig, Vector3(0, 1.38, 0))
	for s: float in [-1.0, 1.0]:
		var leg := Node3D.new()
		leg.position = Vector3(s * .15, .55, 0)
		_rig.add_child(leg)
		Assets.model("leg_hero", leg)
		_legs.append(leg)
		var arm := Node3D.new()
		arm.rotation_order = EULER_ORDER_XYZ
		arm.position = Vector3(s * .33, .95, 0)
		arm.rotation.z = s * .25
		_rig.add_child(arm)
		Assets.model("arm_hero", arm).scale.x = s
		_arms.append(arm)
	_tail = Assets.model("tail", _rig, Vector3(-.1, 1.1, -.22))

func _ready() -> void:
	add_child(sfx)
	add_child(mood)
	add_child(still)
	_build_world()
	mood.build(still)
	toys = Toys.new(self)
	Assets.merge(still, self)
	still = null
	_build_hero()
	camera.fov = 48
	camera.near = .1
	camera.far = 200
	add_child(camera)
	var layer := CanvasLayer.new()
	add_child(layer)
	layer.add_child(hud)
	hud.started_touch.connect(start)
	hud.looked.connect(turn)
	reset()

func show_info() -> void:
	hud.info("● %d / %d  ·  Yıldıza ulaş" % [got, buttons.size()])

func _respawn(p: Vector3) -> void:
	pos = p
	vel = Vector3.ZERO
	ground = null
	dash = 0.0

func reset() -> void:
	got = 0
	won = false
	time = 0.0
	safe = Vector3(-8.5, .05, 3)
	_respawn(safe)
	for b in buttons:
		b.visible = not b.get_meta("hidden0")
	toys.reset()
	yaw = -.35
	pitch = .48
	head = PI / 2
	face = PI / 2
	aimed = false
	show_info()
	hud.message("Masa Macerası", "Dev çalışma masasında altın düğmeleri topla, en yüksek raftaki yıldıza ulaş.\nParmağını sağa sola kaydırarak dön, yukarı aşağı kaydırarak bak.\nYÜRÜ baktığın yöne götürür. ZIPLA'ya havada tekrar basarsan çift zıplarsın.\nZarları it, topu tekmele, dominoları devir, KULLAN ile eşyaları çalıştır.\n\nBaşlamak için dokun.")

func start() -> void:
	if won and time > 0:
		if clock - won_at < 1.5:
			return
		reset()
	started = true
	hud.message("", "")

# parmağı kaydırmak: sağa sola döner, yukarı aşağı bakar
func turn(d: Vector2) -> void:
	if not started:
		return
	yaw -= d.x * .0065
	pitch = clampf(pitch + d.y * .005, -.55, 1.3)
	idle = 0.0
	if d.x != 0:
		head = yaw + PI
		aimed = true

func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_FOCUS_OUT:
		hud.release_all()

func _hit(s: Solid) -> bool:
	return pos.x + RAD > s.min.x and pos.x - RAD < s.max.x and pos.z + RAD > s.min.z and pos.z - RAD < s.max.z and pos.y + TALL > s.min.y and pos.y < s.max.y

func _launch(s: Solid) -> void:
	vel.y = s.bounce
	jumps = 1
	ground = null
	stretch = -.45  # önce ezil, sonra uza
	stretch_v = 4.0
	if s == _trampoline:
		_dent_v -= 4.5
		sfx.play("boing")

func _slide(k: int, d: float) -> void:
	# bu hareketten önce de iç içe olunan kutu itmez (yoksa karakter kutunun öbür ucuna ışınlanır)
	var inside := solids.filter(_hit)
	pos[k] += d
	for s in solids:
		if not _hit(s) or inside.has(s):
			continue
		var up := s.max.y - pos.y
		if up < .3 and ground != null:
			pos.y = s.max.y  # küçük basamak
			continue
		if s.bounce > 0 and up <= .56:
			pos.y = s.max.y
			_launch(s)
			continue
		if s.push.is_valid():
			s.push.call(k, vel[k])
		pos[k] = s.min[k] - RAD - 1e-3 if d > 0 else s.max[k] + RAD + 1e-3

func step(dt: float) -> void:
	clock += dt
	# hareketli platform: üstündeki oyuncuyu taşır
	var k := .5 - .5 * cos(clock * .9)
	var to := Vector3(28 + k * 3.6, 5.85 + k * .7, -7.5)
	var moved := to - _lift.center()
	_lift.move(moved)
	_lift_node.position = to
	if ground == _lift:
		pos += moved
	hud.use_label = toys.update(dt, clock)
	if not started:
		hud.use_label = ""
	var want_jump := hud.jump
	var want_dash := hud.dash
	if hud.use:
		hud.use = false
		if started:
			toys.use()
	hud.jump = false
	hud.dash = false
	if started and not won:
		time += dt
		var i := axis.limit_length()
		var wish := Vector2.ZERO  # (x, z)
		if i.length() > .05:
			var c := cos(yaw)
			var s := sin(yaw)
			wish = Vector2(i.x * c + i.y * s, -i.x * s + i.y * c)
			head = atan2(wish.x, wish.y)
			aimed = true
		elif hud.walking:
			aimed = true
			head = yaw + PI
			wish = Vector2(sin(head), cos(head))
		dash -= dt
		dash_cool -= dt
		if want_dash and dash_cool <= 0:
			dash = .18
			dash_cool = .7
		if dash > 0:
			vel = Vector3(sin(face) * 17, 0, cos(face) * 17)
		else:
			# havada yön verilmiyorsa hız korunur
			var a := 0.0 if ground == null and wish == Vector2.ZERO else minf(1.0, dt * (14.0 if ground != null else 6.0))
			vel.x += (wish.x * 6.2 - vel.x) * a
			vel.z += (wish.y * 6.2 - vel.z) * a
			vel.y -= 24 * dt
		if want_jump and (ground != null or jumps < 2):
			if ground == null and jumps == 0:
				jumps = 1
			jumps += 1
			vel.y = 8.2 if jumps > 1 else 9.2
			sfx.play("jump")
			ground = null
			stretch_v += 6
		face += angle_difference(face, head) * minf(1.0, dt * 14)
		_slide(0, vel.x * dt)
		_slide(2, vel.z * dt)
		var was := ground
		ground = null
		pos.y += vel.y * dt
		for o in solids:
			if not _hit(o):
				continue
			if vel.y <= 0 and pos.y - vel.y * dt >= o.max.y - .35:
				pos.y = o.max.y
				if o.bounce > 0:
					_launch(o)
				else:
					if was == null and vel.y < -4:
						stretch_v += maxf(-7.0, vel.y * .45)  # yere inince ezil
					vel.y = 0
					ground = o
					jumps = 0
					if not o.moving:
						var mid := o.center()
						safe = mid.lerp(pos, .85 if o.max.x - o.min.x > 3 else .3)
						safe.y = o.max.y
			elif vel.y > 0:
				pos.y = o.min.y - TALL
				vel.y = 0
		if pos.y < -7:
			_respawn(safe)
		for mb: Dictionary in _marbles:
			var d := Vector2(pos.x - mb.node.position.x, pos.z - mb.node.position.z)
			if d.length() < .85 and pos.y < 1:
				var n := d.normalized()
				vel = Vector3(n.x * 9, 6, n.y * 9)
				pos.y += .05
				ground = null
				dash = 0
		for b in buttons:
			if b.visible and b.position.distance_to(pos + Vector3(0, .8, 0)) < 1.05:
				b.visible = false
				got += 1
				show_info()
				sfx.play("coin")
		if _star.position.distance_to(pos + Vector3(0, .9, 0)) < 1.6:
			won = true
			won_at = clock
			sfx.play("win")
			hud.message("Yıldıza ulaştın!", "%d / %d düğme · %d sn\nYeniden oynamak için dokun." % [got, buttons.size(), int(time)])
		walked += Vector2(vel.x, vel.z).length() * dt
	_animate(dt)
	_follow(dt)
	mood.update(clock, pos)

func _animate(dt: float) -> void:
	var run := minf(1.0, Vector2(vel.x, vel.z).length() / 6)
	var sw := sin(walked * 3.4) * .9 * run
	var air := ground == null and started
	_legs[0].rotation.x = -.7 if air else sw
	_legs[1].rotation.x = .35 if air else -sw
	_arms[0].rotation.x = -2.2 if air else -sw
	_arms[1].rotation.x = -2.2 if air else sw
	_tail.rotation.x = 1 + run * .5 + sin(clock * 12) * .12 * run
	stretch_v += (-stretch * 190 - stretch_v * 11) * dt
	stretch += stretch_v * dt
	var tall := clampf(1 + stretch + (0.0 if ground != null else minf(.22, absf(vel.y) * .013)), .55, 1.6)
	var wide := 1.0 / sqrt(tall)
	_rig.scale = Vector3(wide, tall, wide)
	_dent_v += (-_dent * 260 - _dent_v * 9) * dt
	_dent += _dent_v * dt
	_mat_node.position.y = .47 + clampf(_dent, -.3, .18)
	_rig.position.y = absf(cos(walked * 3.4)) * .07 * run if ground != null else 0.0
	_hero.position = pos
	_hero.rotation.y = face
	for mb: Dictionary in _marbles:
		var node: Node3D = mb.node
		var x: float = mb.x + sin(clock * mb.v / mb.span * 2) * mb.span / 2
		node.rotate_z(-(x - node.position.x) / .55)
		node.position.x = x
	for n in buttons.size():
		buttons[n].rotation.y = sin(clock * 1.4 + n) * 1.1
	_star.rotation.y = clock * 1.5
	_star.position.y = 9.3 + sin(clock * 2) * .15

# kamera: omuz üstü takip; araya nesne girerse yaklaşır
func _follow(dt: float) -> void:
	idle += dt
	if started and not won and aimed and idle > 2:
		var d := angle_difference(yaw, head + PI)
		var most := dt * 3.2
		yaw += clampf(d * minf(1.0, dt * 3.5), -most, most)
	look = look.lerp(pos + Vector3(0, 1.4, 0), minf(1.0, dt * 9))
	const LOW := .1
	var orbit := maxf(LOW, pitch)
	var dir := Vector3(sin(yaw) * cos(orbit), sin(orbit), cos(yaw) * cos(orbit))
	var dist := 9.0
	var d := 1.5
	while d < 9:
		var p := look + dir * d
		var blocked := p.z < -12
		for s in solids:
			if not s.push.is_valid() and s.max.y - s.min.y > .5 and p.x > s.min.x - .2 and p.x < s.max.x + .2 and p.y > s.min.y - .2 and p.y < s.max.y + .2 and p.z > s.min.z - .2 and p.z < s.max.z + .2:
				blocked = true
				break
		if blocked:
			dist = maxf(2.5, d - .3)
			break
		d += .25
	cam_dist += (dist - cam_dist) * minf(1.0, dt * (12.0 if dist < cam_dist else 3.0))
	camera.position = look + dir * cam_dist
	camera.look_at(look)
	if pitch < LOW:
		camera.rotate_object_local(Vector3.RIGHT, LOW - pitch)

func _process(delta: float) -> void:
	if manual:
		return
	axis = Vector2(
		float(Input.is_key_pressed(KEY_RIGHT) or Input.is_key_pressed(KEY_D)) - float(Input.is_key_pressed(KEY_LEFT) or Input.is_key_pressed(KEY_A)),
		float(Input.is_key_pressed(KEY_DOWN) or Input.is_key_pressed(KEY_S)) - float(Input.is_key_pressed(KEY_UP) or Input.is_key_pressed(KEY_W)))
	var left := minf(.1, delta)
	while left > 1e-4:
		step(minf(1.0 / 60, left))
		left -= 1.0 / 60

func _unhandled_key_input(event: InputEvent) -> void:
	if event.pressed and not event.echo:
		match event.keycode:
			KEY_SPACE: hud.jump = true
			KEY_Z: hud.dash = true
			KEY_E: hud.use = true
		start()
