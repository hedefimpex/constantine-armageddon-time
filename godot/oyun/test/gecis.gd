# Balon geçişinden kareler alır (1 ve 4 oyuncu, iki yöne de) ve sıradaki bölümün yüklendiğini denetler.
extends SceneTree

func _init() -> void:
	_run(OS.get_cmdline_user_args()[0])

func _run(out: String) -> void:
	var game = load("res://main.tscn").instantiate()
	root.add_child(game)
	game.manual = true
	await process_frame
	for c: Array in [[0, 4, 1], [1, 4, 0], [0, 1, 1]]:
		game.load_stage(c[0])
		game.hud.selecting = false
		game.setup(0, c[1])
		game.depart(c[2])
		var shot := 0
		var at := [1.4, 2.5, 4.2, 6.0, 8.6]
		for i in 700:
			game.step(1.0 / 60)
			if game.travel == null:
				break
			if shot < at.size() and game.travel.t >= at[shot]:
				await process_frame
				await process_frame
				await RenderingServer.frame_post_draw
				root.get_texture().get_image().save_png("%s/g%d%d_%d.png" % [out, c[0], c[1], shot])
				shot += 1
		print("oyuncu ", c[1], " gecis bitti ", game.travel == null, " bolum ", game.stage.title(), " aktor ", game.actors.size())
	quit()
