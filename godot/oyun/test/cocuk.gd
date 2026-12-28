# Çocuk odasını baştan sona oynar (1 ve 4 oyuncu elle, 2 ve 4 oyuncu otomatik yardımcılarla).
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

# yavaş (sneak) yürüyüş
func _sneak(x: float, z: float, speed := .35) -> void:
	var a: Actor = game.actors[game.me]
	for i in 1500:
		var d := Vector2(x - a.position.x, z - a.position.z)
		if d.length() < .3 or game.stage.awake > 0:
			break
		game.wish_world = d.normalized() * speed
		game.step(1.0 / 60)
	game.wish_world = Vector2.ZERO
	_steps(20)

func _jump_to(x: float, z: float, double := true, frames := 110) -> void:
	var a: Actor = game.actors[game.me]
	game.hud.jump = true
	for i in frames:
		var d := Vector2(x - a.position.x, z - a.position.z)
		game.wish_world = d.limit_length() if d.length() > .15 else Vector2.ZERO
		if double and i == 22:
			game.hud.jump = true
		game.step(1.0 / 60)
		if i > 10 and a.ground != null:
			break
	game.wish_world = Vector2.ZERO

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
	# basamaksız yatağa çıkılamamalı
	_go(1.0, 6.4)
	_jump_to(-6, 6.4)
	print(" basamaksiz yatak kapali ", a.position.y < 3.0)
	# legolara basan geri döner
	_go(1.0, 5.0)
	_go(1.0, 1.0, 90)
	game.wish_world = Vector2.ZERO
	print(" lego geri atti ", a.position.z > 4.0)
	for i in 3:
		var h: Vector3 = st.HOMES[i]
		if i == 1:
			_go(2.0, 9.8)
		if i == 2:
			_go(3.0, 9.8)
			_go(9.2, 8.0)
		_go(h.x, h.z + (-.9 if i == 2 else 0.0) - (.0))
		_use()
		if i == 1:
			_go(2.0, 9.8)
		if i == 2:
			_go(9.2, 6.6)
		_go(1.6, 6.6)
		_use()
	_check("kupler")
	if n == 1:
		_wait(func(): return st.current >= 4)
		_check("kendiliginden")
	else:
		# basamak basamak yatağa
		_go(1.2, 6.4)
		_jump_to(-.8, 6.4, false)
		_jump_to(-2.3, 6.4)
		print(" basamak ustu ", snappedf(a.position.y, .1))
		if n == 4 and bots:
			await _shot("basamak")
		# yatakta zıplayıp rafa
		game.hud.jump = true
		var top := 0.0
		for i in 400:
			var target := Vector2(-6.0, 6.4) if top < 6.4 else Vector2(-9.6, 6.4)
			var d := target - Vector2(a.position.x, a.position.z)
			game.wish_world = d.limit_length() if d.length() > .2 else Vector2.ZERO
			if i == 22:
				game.hud.jump = true
			game.step(1.0 / 60)
			top = maxf(top, a.position.y)
			if st.current >= 2:
				break
		game.wish_world = Vector2.ZERO
		_check("lamba")
		_steps(90)
		if n == 4 and bots:
			await _shot("lamba")
		a.put(Vector3(2.0, .1, 9.4))
		if st.active(2):
			_go(1.6, 5.7)
			_use()
			_go(7.0, 5.0)
			_jump_to(7.0, st.car.position.z, false)
			print(" vagonda ", a.ground == st.car_solid)
			if n == 4 and bots:
				_steps(220)
				await _shot("tren")
			_wait(func(): return st.car.position.z <= st.CAR_FAR + .05, 600)
			_jump_to(7.0, -6.5, false)
			_check("tren")
		else:
			_wait(func(): return st.current >= 3)
			_go(3.8, 4.8)
			_go(3.8, -5.8)
	if st.active(3) and st.current == 3:
		_steps(150)
		_go(5.0, -6.0)
		# koşarak yaklaşınca kedi uyanmalı
		_go(1.0, -8.0, 200)
		game.wish_world = Vector2.ZERO
		print(" kosunca uyandi ", st.awake > 0)
		_steps(150)
		_sneak(2.6, -6.6)
		_sneak(0.0, -6.4)
		_sneak(-2.0, -7.8)
		print(" etiket ", st.use_label(a))
		_use()
		if n == 4 and bots:
			await _shot("kedi")
		_sneak(0.0, -6.4)
		_sneak(4.6, -6.4)
		print(" sessiz gecti ", a.carry == st.key)
		_go(7.0, -9.8)
		_use()
	_check("kapi")
	_steps(90)
	if bots:
		if a.position.z > -5:
			_go(3.8, 4.8)
			_go(3.8, -5.8)
		_go(7.0, -10.2)
		_wait(func(): return game.won, 1500)
	else:
		for i in n:
			game.actors[i].put(Vector3(5.6 + i * .9, .2, -10.0))
		_steps(30)
	print(" kazandi ", game.won)
	if n == 4 and bots:
		await _shot("son")

func _run() -> void:
	game.manual = true
	await process_frame
	await process_frame
	game.load_stage(2)
	await _play(1, false)
	await _play(4, false)
	await _play(2, true)
	await _play(4, true)
	game.clock += 3.0
	game.start()
	print("gecis bitti ", _wait(func(): return game.travel == null, 700), " siradaki bolum: ", game.stage.title())
	quit()
