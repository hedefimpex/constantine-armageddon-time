# Otomatik deneme: dokunma olayları, ekran görüntüleri ve bölümü baştan sona yürüyen rota botu.
# Çalıştır: godot --path godot/masa-macerasi -s test/test.gd -- <çıktı klasörü>
extends SceneTree

var game
var out := ""

func _initialize() -> void:
	out = OS.get_cmdline_user_args()[0]
	game = load("res://main.tscn").instantiate()
	root.add_child(game)
	_run()

func _steps(n: int) -> void:
	for i in n:
		game.step(1.0 / 60)

func _shot(name: String) -> void:
	for i in 4:
		await process_frame
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(out + "/" + name + ".png")

func _touch(i: int, p: Vector2, down: bool) -> void:
	var e := InputEventScreenTouch.new()
	e.index = i
	e.position = root.get_final_transform() * p
	e.pressed = down
	Input.parse_input_event(e)
	Input.flush_buffered_events()

func _drag(i: int, p: Vector2, rel: Vector2) -> void:
	var e := InputEventScreenDrag.new()
	e.index = i
	e.position = root.get_final_transform() * p
	e.relative = root.get_final_transform().basis_xform(rel)
	e.screen_relative = e.relative
	Input.parse_input_event(e)
	Input.flush_buffered_events()

func _run() -> void:
	game.manual = true
	await process_frame
	await process_frame
	_steps(60)
	await _shot("secim")
	var card: Rect2 = game.hud.card(3)
	_touch(0, card.get_center(), true)
	_touch(0, card.get_center(), false)
	print("secim: ", Character.NAMES[game.character.id], " secim ekrani kapali ", not game.hud.selecting, " oyun basladi mi ", game.started)
	_steps(60)
	await _shot("acilis")

	# dokunma: başlat, sağa kaydır, YÜRÜ
	_touch(0, Vector2(300, 150), true)
	_touch(0, Vector2(300, 150), false)
	_steps(30)
	await _shot("baslangic")
	var yaw0: float = game.yaw
	var p0: Vector3 = game.pos
	_touch(0, Vector2(300, 150), true)
	for k in 6:
		_drag(0, Vector2(300 + (k + 1) * 40, 150), Vector2(40, 0))
	_touch(0, Vector2(540, 150), false)
	_steps(30)
	print("kaydirma: donus ", roundi(rad_to_deg(game.yaw - yaw0)), " derece, yurudu mu ", game.pos.distance_to(p0) > .1)
	var walk: Vector2 = game.hud.buttons()["walk"][0]
	_touch(1, walk, true)
	var from: Vector3 = game.pos
	_steps(30)
	var went: Vector3 = game.pos - from
	print("yuru: ilerledi ", snappedf(went.length(), .1), " yon farki ", roundi(rad_to_deg(angle_difference(atan2(went.x, went.z), game.yaw + PI))))
	_drag(1, game.hud.buttons()["jump"][0], Vector2.ZERO)
	_steps(10)
	print("YURU'den ZIPLA'ya kaydirma: yukseklik ", snappedf(game.pos.y, .1))
	_touch(1, walk, false)
	_steps(90)
	await _shot("yurudu")

	for s: Array in [["kupa", Vector3(3.4, .1, 3), -.6], ["trambolin", Vector3(19.5, 2, -1), -.2], ["raf", Vector3(33, 8, -6.5), -.5], ["tren", Vector3(27, .1, 9.5), .4]]:
		game.pos = s[1]
		game.vel = Vector3.ZERO
		game.yaw = s[2]
		game.idle = 0.0
		for i in 90:
			game.idle = 0.0
			game.step(1.0 / 60)
		await _shot(s[0])

	_bot()
	await _shot("son")
	# on karakter yakın plan: duruş, yürüme, zıplama, oturma
	game.reset()
	game.hud.message("", "")
	game.hud.visible = false
	var cam: Camera3D = game.camera
	for i in 10:
		game.set_character(i)
		game.character.pose(1.0 + i, [0.0, 0.46, 0.0, 0.0][i % 4], [0.0, 1.0, 0.0, 0.0][i % 4], i % 4 == 2, false, i % 4 == 3)
		game._hero.position = Vector3(-6, 0.05, 3)
		game._hero.rotation.y = 0.35
		cam.position = Vector3(-6, 1.5, 6.6)
		cam.look_at(Vector3(-6, 0.9, 3))
		await _shot("k%d" % i)
	quit()

# Rota botu: ara noktaları gerçek fizikle yürür / zıplar; bölümün bitirilebildiğini doğrular.
func _bot() -> void:
	game.reset()
	game.start()
	var route := [[-6, 1, ""], [-3.6, -1.5, ""], [-1, -1.6, "j"], [2.4, -2, "j"], [5.6, -2, "jj"], [10, -2, ""], [14.2, -2, "j"], [16.5, 0, ""], [17.5, 1.5, ""], [19.5, -1, "pad"], [20, -6, "fly"], [20, -10, "jj"], [23, -7, ""], [26, -7.5, ""], ["board"], ["ride"], [34.4, -8.5, "jj"], [36, -8.5, "jj"]]
	var i := 0
	var t := 0.0
	var jt := 0.0
	var dbl := false
	var on := false
	const DT := 1.0 / 60
	while i < route.size() and not game.won:
		var r: Array = route[i]
		var o: String = r[2] if r.size() > 2 else ""
		var p: Vector3 = game.pos
		t += DT
		jt -= DT
		var tx := 0.0
		var tz := 0.0
		var go := true
		var special := r.size() == 1
		if special and r[0] == "board":
			var m: bool = absf(game._lift.center().x - 28) < .25
			tx = 28
			tz = -7.5
			if not on and m:
				on = true
			if not on:
				tx = 26
			if on and absf(p.x - 28) < .6 and game.ground != null:
				i += 1
				t = 0
				on = false
				continue
			if on and game.ground != null and p.x > 26.2 and jt <= 0:
				game.hud.jump = true
				jt = .8
		elif special:
			tx = p.x
			tz = p.z
			if game._lift.center().x > 31.4:
				i += 1
				t = 0
			go = false
		else:
			tx = r[0]
			tz = r[1]
		var dx := tx - p.x
		var dz := tz - p.z
		var d := Vector2(dx, dz).length()
		game.yaw = -.35
		game.idle = 0.0
		var c := cos(-.35)
		var s := sin(-.35)
		var k := minf(1.0, d) if go and d > .25 else 0.0
		var wx := dx / d * k if d > 0 else 0.0
		var wz := dz / d * k if d > 0 else 0.0
		game.axis = Vector2(wx * c - wz * s, wx * s + wz * c)
		if (o == "j" or o == "jj") and game.ground != null and jt <= 0 and d < 3.6:
			game.hud.jump = true
			jt = .6
			dbl = o == "jj"
		if dbl and game.ground == null and game.vel.y < 1 and game.jumps < 2:
			game.hud.jump = true
			dbl = false
		game.step(DT)
		var q: Vector3 = game.pos
		var done: bool = game.vel.y > 12 if o == "pad" else ((game.ground != null and d < .8 and q.y > 5) if o == "fly" else d < .6 and game.ground != null)
		if not special and done:
			i += 1
			t = 0
		if t > 14:
			print("bot TAKILDI adim ", i, " konum ", q)
			break
	game.axis = Vector2.ZERO
	print("bot: kazandi ", game.won, " dugme ", game.got, "/", game.buttons.size(), " adim ", i, "/", route.size())
