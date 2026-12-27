# godot --path godot/oda -s test/test.gd -- <çıktı klasörü>
extends SceneTree

func _initialize() -> void:
	_run(OS.get_cmdline_user_args()[0])

func _shot(path: String) -> void:
	for i in 5:
		await process_frame
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(path)

func _event(e: InputEvent) -> void:
	Input.parse_input_event(e)
	Input.flush_buffered_events()

func _touch(i: int, p: Vector2, down: bool) -> void:
	var e := InputEventScreenTouch.new()
	e.index = i
	e.position = p
	e.pressed = down
	_event(e)

func _drag(i: int, p: Vector2, rel: Vector2) -> void:
	var e := InputEventScreenDrag.new()
	e.index = i
	e.position = p
	e.relative = rel
	_event(e)

func _run(out: String) -> void:
	var game = load("res://main.tscn").instantiate()
	root.add_child(game)
	await _shot(out + "/oda.png")
	_touch(0, Vector2(200, 400), true)
	_drag(0, Vector2(80, 400), Vector2(-120, 0))
	_touch(0, Vector2(80, 400), false)
	print("surukleme: aci ", roundi(rad_to_deg(game.yaw - game.AZIMUTH)))
	await _shot(out + "/donmus.png")
	await create_timer(0.4).timeout
	_touch(0, Vector2(150, 400), true)
	_touch(1, Vector2(250, 400), true)
	_drag(0, Vector2(80, 400), Vector2(-70, 0))
	_drag(1, Vector2(320, 400), Vector2(70, 0))
	_touch(0, Vector2(80, 400), false)
	_touch(1, Vector2(320, 400), false)
	print("iki parmak: yakinlik ", snappedf(game.zoom, 0.1))
	await _shot(out + "/yakin.png")
	await create_timer(0.4).timeout
	for n in 2:
		_touch(0, Vector2(200, 700), true)
		_touch(0, Vector2(200, 700), false)
	print("cift dokunus: yakinlik ", game.zoom, " aci ", roundi(rad_to_deg(game.yaw - game.AZIMUTH)))
	quit()
