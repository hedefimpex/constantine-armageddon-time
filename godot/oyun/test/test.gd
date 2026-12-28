# Bölümü baştan sona yürüyerek oynar ve ekran görüntüsü alır.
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

func _touch(at: Vector2, down: bool) -> void:
	var e := InputEventScreenTouch.new()
	e.index = 0
	e.position = game.hud.get_global_transform_with_canvas() * at
	e.pressed = down
	game.hud._input(e)

# hedefe yürü; takılırsa ya da hedef yukarıdaysa zıpla (çift zıplama dahil)
func _go(x: float, z: float, up := 0.0, limit := 420) -> bool:
	var a: Actor = game.actors[game.me]
	var stuck := 0
	for i in limit:
		var d := Vector2(x - a.position.x, z - a.position.z)
		if d.length() < .35 and a.ground != null and a.position.y >= up - .1:
			game.wish_world = Vector2.ZERO
			_steps(10)
			return true
		game.wish_world = d.normalized() * minf(1.0, d.length() * 1.6 + .05)
		var before := a.position
		game.step(1.0 / 60)
		stuck = stuck + 1 if a.position.distance_to(before) < .02 else 0
		if (stuck > 6 and a.ground != null) or (up > a.position.y + .1 and a.ground != null and d.length() < 2.6):
			game.hud.jump = true
			stuck = 0
		elif a.ground == null and a.vel.y < 1.5 and a.jumps < 2 and up > a.position.y:
			game.hud.jump = true
	game.wish_world = Vector2.ZERO
	print("  varilamadi: hedef ", Vector2(x, z), " konum ", a.position)
	return false

func _use() -> void:
	game.hud.use = true
	_steps(2)

func _check(name: String) -> void:
	print(name, ": bulmaca ", game.stage.current, "/4")

func _run() -> void:
	game.manual = true
	game.bots = false
	await process_frame
	await process_frame
	game.load_stage(0)
	_steps(30)
	await _shot("secim")
	for n in [1, 4]:
		game.hud.selecting = true
		_touch(game.hud.count_box(n - 1).get_center(), true)
		_touch(game.hud.card(0 if n == 1 else 3).get_center(), true)
		game.start()
		_steps(60)
		print("--- oyuncu ", game.actors.size())
		if n == 4:
			await _shot("baslangic")
		# 1: tıpa
		print(" dolap ", _go(6.6, .8), " ust ", _go(8.6, .8, 1.5), " etiket ", game.stage.use_label(game.actors[0]))
		_use()
		if n == 4:
			_steps(40)
			await _shot("tipa")
		_go(-3.7, .8)
		print(" tabure ", _go(-3.7, -1.1, 1.15), " kenar ", _go(-3.6, -2.7, 2.2), " gider ", _go(-2.0, -4.4), " etiket ", game.stage.use_label(game.actors[0]))
		_use()
		_check("tipa")
		if n == 1:
			_steps(600)
			_check("kendiliginden")
			print(" kapi ", _go(-3.6, -2.7, 2.2), _go(-8, 3), _go(-10.3, 4.2), " kazandi ", game.won)
			await _shot("son1")
			continue
		# 2: iki pedal
		print(" cikis ", _go(-3.6, -2.7, 2.2), " pedal1 ", _go(-10, -.9))
		game.next_player()
		_go(0, 2)
		print(" pedal2 ", _go(6.2, -1.2))
		for i in 600:
			game.step(1.0 / 60)
			if game.stage.level > 1.1:
				break
		if n == 4:
			await _shot("musluk")
		_go(6.2, 1.5)
		_check("su")
		# 3: ördek
		game.next_player()
		var a: Actor = game.actors[game.me]
		for i in 900:  # ördek rafa yaklaşana kadar bekle
			if absf(game.stage.duck.position.x - .5) < 1.0:
				break
			game.step(1.0 / 60)
		a.put(Vector3(game.stage.duck.position.x, 3.5, -5.3))
		var top := 0.0
		for i in 240:
			var d := Vector2(game.stage.duck.position.x - a.position.x, -5.3 - a.position.z)
			if a.position.y > 5.7:
				d = Vector2(1.6 - a.position.x, -7.0 - a.position.z)
			game.wish_world = d.limit_length()
			game.step(1.0 / 60)
			top = maxf(top, a.position.y)
			if game.stage.soap_fall >= 0:
				break
		if n == 4:
			await _shot("sabun")
		game.wish_world = Vector2.ZERO
		_steps(120)
		print(" sicrama yuksekligi ", snappedf(top, .1))
		_check("sabun")
		_steps(200)
		if n == 4:
			await _shot("ayna")
		if n == 4:  # aynaya yakından bak
			a.put(Vector3(6.5, .1, -1.5))
			game.hud.players = 4
			game.yaw = 0.0
			game.pitch = .42
			game.aimed = false
			_steps(90)
			await _shot("sifre")
			game.yaw = 0.0
			game.pitch = .52
		# 4: renk şifresi
		a.put(Vector3(0, .1, 2))
		_steps(10)
		for c: int in game.stage.code:
			var b: Vector3 = game.stage.BUTTONS[c]
			_go(b.x, b.z)
			_go(0, 2.0 if c != 0 else 3.0)
		_check("sifre")
		for i in 4:
			_go(-10.4 + (i % 2) * .5, 3.2 + i * .75)
			if i == 2:
				_steps(60)
				await _shot("kapi")
			game.next_player()
		_steps(30)
		print(" kazandi ", game.won)
		await _shot("son4")
	await _bots()
	quit()

func _wait(until: Callable, limit := 900) -> bool:
	game.wish_world = Vector2.ZERO
	for i in limit:
		if until.call():
			return true
		game.step(1.0 / 60)
	return false

# otomatik yardımcılarla: yalnız 1. oyuncu yönetilir
func _bots() -> void:
	for n in [2, 4]:
		game.bots = true
		game.hud.selecting = false
		game.setup(0, n)
		game.start()
		print("--- otomatik, oyuncu ", n)
		_steps(60)
		_go(6.6, .8)
		_go(8.6, .8, 1.5)
		_use()
		_go(-3.7, .8)
		_go(-3.7, -1.1, 1.15)
		_go(-3.6, -2.7, 2.2)
		_go(-2.0, -4.4)
		_use()
		_check("tipa")
		_go(-3.6, -2.7, 2.2)
		_go(-10, -.9)
		print(" pedal cozuldu ", _wait(func(): return game.stage.current >= 2))
		if n == 4:
			await _shot("bot-pedal")
		_go(-7, 2)
		if n > 2:  # sabun: ördeğe atlayışı doğrudan yerleştirerek yap
			var a: Actor = game.actors[0]
			_wait(func(): return absf(game.stage.duck.position.x - .5) < 1.0)
			a.put(Vector3(game.stage.duck.position.x, 3.5, -5.3))
			for i in 240:
				var d := Vector2(game.stage.duck.position.x - a.position.x, -5.3 - a.position.z)
				if a.position.y > 5.7:
					d = Vector2(1.6 - a.position.x, -7.0 - a.position.z)
				game.wish_world = d.limit_length()
				game.step(1.0 / 60)
				if game.stage.soap_fall >= 0:
					break
			_wait(func(): return game.stage.current >= 3)
			a.put(Vector3(0, .1, 2))
		_wait(func(): return game.stage.current >= 3)
		_steps(200)
		if n > 3:  # şifre
			for c: int in game.stage.code:
				var b: Vector3 = game.stage.BUTTONS[c]
				_go(b.x, b.z)
				_go(0, 2.0 if c != 0 else 3.0)
		_wait(func(): return game.stage.current >= 4)
		_check("son")
		_go(-10.3, 5.2)
		print(" kazandi ", _wait(func(): return game.won))
		if n == 4:
			await _shot("bot-kapi")
