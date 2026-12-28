# Araba içini baştan sona oynar (1 ve 4 oyuncu elle, 2 ve 4 oyuncu otomatik yardımcılarla).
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

func _jump_up() -> void:
	game.hud.jump = true

# kornaya kadar yürür; kasis gelmeden hemen önce zıplar
func _walk_bumps(x: float, z: float) -> void:
	var a: Actor = game.actors[game.me]
	var st = game.stage
	for i in 900:
		var d := Vector2(x - a.position.x, z - a.position.z)
		if d.length() < .3:
			break
		if st.current == 2 and st.bump < .3 and a.ground != null:
			game.hud.jump = true
		game.wish_world = d.limit_length()
		game.step(1.0 / 60)
	game.wish_world = Vector2.ZERO
	_steps(20)

func _play(n: int, bots: bool) -> void:
	game.bots = bots
	game.hud.selecting = false
	game.setup(0, n)
	game.start()
	_steps(40)
	var st = game.stage
	var a: Actor = game.actors[0]
	print("--- ", "otomatik " if bots else "", "oyuncu ", n)
	if n == 4 and bots:
		await _shot("baslangic")
	# merdiven yokken yukarı çıkılamamalı
	_go(6.0, -1.0)
	game.hud.jump = true
	for i in 90:
		game.wish_world = Vector2(0, -1)
		if i == 22:
			game.hud.jump = true
		game.step(1.0 / 60)
	game.wish_world = Vector2.ZERO
	_steps(30)
	print(" yukari kapali ", a.position.y < 1.0)
	# radyo
	_go(6.0, 4.4)
	_go(3.2, 4.4)
	_wait(func(): return st.tune >= st.target - .02, 900)
	_go(3.2, 7.0)
	_wait(func(): return st.current >= 1, 200)
	_check("radyo")
	if n == 1:
		_wait(func(): return st.current >= 4)
		_check("kendiliginden")
	else:
		_go(-6.5, .4)
		print(" etiket ", st.use_label(a))
		_use()
		_go(-4.6, -.6)
		_go(-3.0, -1.0)
		_go(-3.0, -2.9)
		_wait(func(): return st.lift.position.y >= st.DECK - .02, 600)
		if n == 4 and bots:
			await _shot("asansor")
		_go(-3.0, -5.6)
		_check("kemer")
	if st.current < 4 or st.active(2):
		pass
	if a.position.y < 3.0:  # kendiliğinden çözüldüyse minderlerden çık
		_go(-9.0, .6)
		for i in 200:
			if a.ground != null and i % 30 == 5:
				game.hud.jump = true
			game.wish_world = Vector2(0, -1)
			game.step(1.0 / 60)
			if a.position.z < -5.2:
				break
		game.wish_world = Vector2.ZERO
		_steps(30)
		print(" minderden cikti ", a.position.y > 3.8)
	if st.active(2) and st.current == 2:
		# zıplamadan beklersen geri atar
		_go(2.0, -6.0, 300)
		_wait(func(): return a.position.x < 0.0, 300)
		print(" kasis geri atti ", a.position.x < 0.0)
		_walk_bumps(8.0, -6.0)
		print(" etiket ", st.use_label(a))
		if n == 4 and bots:
			await _shot("kasis")
		_use()
		_check("kasis")
	if st.active(3) and st.current == 3:
		_go(8.6, -7.2)
		print(" etiket ", st.use_label(a))
		for i in 30:
			_use()
			_steps(10)
			if st.current >= 4:
				break
		_check("cam")
	if bots and n == 4:
		await _shot("cam")
	if bots:
		_go(9.4, -7.6)
		_wait(func(): return game.won, 1800)
	else:
		for i in n:
			game.actors[i].put(Vector3(9.6, 4.2, -9.4 + i * 1.3))
		_steps(30)
	print(" kazandi ", game.won)
	if n == 4 and bots:
		await _shot("son")

func _run() -> void:
	game.manual = true
	await process_frame
	await process_frame
	game.load_stage(3)
	await _play(1, false)
	await _play(4, false)
	await _play(2, true)
	await _play(4, true)
	game.depart(3)
	for i in 700:
		game.step(1.0 / 60)
		if game.travel and game.travel.t >= 8.8:
			await _shot("varis")
			break
	print("gecis bitti ", _wait(func(): return game.travel == null, 700), " bolum: ", game.stage.title())
	quit()
