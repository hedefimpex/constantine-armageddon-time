# Kanalizasyonu baştan sona oynar (1 ve 4 oyuncu elle, 2 ve 4 oyuncu otomatik yardımcılarla).
extends SceneTree
var game
var out := ""

func _init() -> void:
	out = OS.get_cmdline_user_args()[0]
	game = load("res://main.tscn").instantiate()
	root.add_child(game)
	_run()

func _steps(n: int) -> void:
	for i in n:
		game.step(1.0 / 60)

func _shot(name: String) -> void:
	await process_frame
	await process_frame
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png("%s/%s.png" % [out, name])

func _go(x: float, z: float, limit := 500) -> bool:
	var a: Actor = game.actors[game.me]
	for i in limit:
		var d := Vector2(x - a.position.x, z - a.position.z)
		if d.length() < .3:
			game.wish_world = Vector2.ZERO
			_steps(8)
			return true
		game.wish_world = d.normalized() * minf(1.0, d.length() * 1.6 + .05)
		game.step(1.0 / 60)
	game.wish_world = Vector2.ZERO
	print("  varilamadi: ", Vector2(x, z), " konum ", a.position, " label ", game.stage.use_label(a))
	return false

func _use() -> void:
	game.hud.use = true
	_steps(2)

func _wait(until: Callable, limit := 900) -> bool:
	game.wish_world = Vector2.ZERO
	for i in limit:
		if until.call():
			return true
		game.step(1.0 / 60)
	return false

func _check(t: String) -> void:
	print(" ", t, ": bulmaca ", game.stage.current, "/4")

func _play(n: int, bots: bool) -> void:
	game.bots = bots
	game.hud.selecting = false
	game.setup(0, n)
	game.start()
	_steps(40)
	print("--- ", "otomatik " if bots else "", "oyuncu ", n)
	if n == 4 and bots:
		await _shot("baslangic")
	# kapalı kapıdan geçilememeli
	_go(0, 1.5, 120)
	print(" kapali kapi tutuyor ", game.actors[0].position.z > 5.0)
	_go(-8, 8.6)
	_use()
	_check("vana")
	_steps(150)
	_go(0, 6.4)
	_go(0, 2)
	if n == 1:
		_wait(func(): return game.stage.current >= 3)
		_check("kendiliginden")
	else:
		_go(-7.5, .6)
		if not bots:
			var b: Actor = game.actors[1]
			b.put(Vector3(7.5, .2, .6))
		print(" plakalar ", _wait(func(): return game.stage.current >= 2))
		if n == 4 and bots:
			await _shot("plaka")
		if n == 2 and not bots:
			pass
		if game.stage.active(2):
			_steps(60)
			_go(0, -.8)
			_go(0, -3.2)
			_go(8.6, -2.2)
			_use()
			_go(-7.2, -3.3)
			if n == 4 and bots:
				await _shot("kapak")
			_go(-7.2, -5.6)
			_check("kapak")
		else:
			_wait(func(): return game.stage.current >= 3)
			_steps(60)
			_go(0, -.8)
			_go(0, -3.2)
	if _section_z() > -4.5:
		_go(0, -.8)
		_go(0, -3.2)
		_go(-7.2, -3.3)
		_go(-7.2, -5.6)
	if game.stage.active(3):
		var a: Actor = game.actors[0]
		# fare uzaktayken peyniri al ve kafese koy
		_wait(func(): return game.stage.rat.position.x > 1.0)
		_go(-8.6, -5.9)
		print(" etiket ", game.stage.use_label(a))
		_use()
		if n == 4 and bots:
			await _shot("fare")
		_wait(func(): return game.stage.rat.position.x < -1.0, 1500)
		for t in 8:
			_go(8.0, -4.9, 400)
			if a.carry != game.stage.cheese:
				break
			_use()
			if game.stage.baited:
				break
		print(" peynir kafeste ", game.stage.baited)
	print(" fare ", _wait(func(): return game.stage.current >= 4))
	_steps(90)
	if n == 4 and bots:
		await _shot("kafes")
	if bots:
		_go(0, -7.2)
		_wait(func(): return game.won, 1500)
	else:
		for i in n:
			game.actors[i].put(Vector3(-1.5 + i, .2, -7.0))
		_steps(30)
	print(" kazandi ", game.won)
	if n == 4 and bots:
		await _shot("son")

func _section_z() -> float:
	return game.actors[0].position.z

func _run() -> void:
	game.manual = true
	await process_frame
	await process_frame
	game.load_stage(1)
	game.hud.selecting = true
	await _shot("secim")
	await _play(1, false)
	await _play(4, false)
	await _play(2, true)
	await _play(4, true)
	# kazanınca dokunuş sıradaki bölüme geçmeli
	game.clock += 3.0
	game.start()
	print("gecis basladi ", game.travel != null)
	print("gecis bitti ", _wait(func(): return game.travel == null, 700), " siradaki bolum: ", game.stage.title())
	quit()
