# Oyun çekirdeği: oyuncular, kamera, kumanda, bölüm akışı.
# Tek telefonlu deneme: birden fazla oyuncuda SIRADAKİ ile karakterler arasında geçilir (ağ henüz yok).
extends Node3D

const STAGES := [preload("res://stages/banyo/banyo.gd")]
const STAGE_NAMES := ["Banyo"]

var sfx := Sfx.new()
var hud := Hud.new()
var camera := Camera3D.new()
var stage: Stage
var stage_index := -1
var stylized := false  # görsel tarz: stilize / klasik (seçim ekranından değişir)
var travel: Transition   # bölümler arası balon yolculuğu
var env := Environment.new()
var sun := DirectionalLight3D.new()
var actors: Array[Actor] = []
var me := 0
var bots := true                # GEÇİCİ test ayarı: sen 1. oyuncusun, diğerleri otomatik
var _stuck := {}
var _last := {}   # otomatik oyuncunun önceki yeri (duvara dayanınca hızı sıfırlanmaz)
var picked := 0

var started := false
var won := false
var won_at := 0.0
var time := 0.0
var clock := 0.0
var manual := false             # testte adımlar dışarıdan verilir
var wish_world := Vector2.ZERO  # test: dünya yönünde yürüt
var yaw := 0.0
var pitch := .52
var idle := 9.0
var aimed := false
var look := Vector3(0, 1.4, 3)
var cam_dist := 10.0
var _flash := 0.0

# geriye 3 adım yürününce kamera karakterin arkasına geçer
const CAM_DIST := 7.5
var behind := false           # joystick basılıyken yön, basıldığı andaki kamera açısına göre okunur
var _behind_yaw := 0.0
var _behind_stick := Vector2.ZERO

func _ready() -> void:
	add_child(sfx)
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color("#171026")
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color("#c9c4e8")
	env.ambient_light_energy = .55
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)
	sun.rotation = Vector3(-.9, -.35, 0)
	add_child(sun)
	camera.fov = 50
	camera.near = .1
	camera.far = 100
	add_child(camera)
	var layer := CanvasLayer.new()
	add_child(layer)
	layer.add_child(hud)
	hud.started_touch.connect(start)
	hud.looked.connect(turn)
	hud.picked.connect(_pick)
	hud.next_stage.connect(func(): load_stage((stage_index + 1) % STAGES.size()))
	hud.change_character.connect(choose)
	hud.style_toggled.connect(toggle_style)
	hud.next_player.connect(next_player)
	var cfg := ConfigFile.new()
	var first := 0
	if cfg.load("user://secim.cfg") == OK:
		picked = clampi(cfg.get_value("oyuncu", "karakter", 0), 0, 9)
		hud.count = clampi(cfg.get_value("oyuncu", "sayi", 1), 1, 4)
		first = clampi(cfg.get_value("oyuncu", "bolum", 0), 0, STAGES.size() - 1)
		stylized = cfg.get_value("oyuncu", "stilize", false)
	load_stage(first)
	choose()

func load_stage(i: int) -> void:
	if stage:
		stage.free()
	stage_index = i
	env.background_mode = Environment.BG_COLOR
	# varsayılan ışık; bölüm kendi havasını verebilir
	env.background_color = Color("#171026")
	env.ambient_light_color = Color("#c9c4e8")
	env.ambient_light_energy = .55
	sun.light_color = Color("#ffe6c4")
	sun.light_energy = .9
	stage = STAGES[i].new()
	stage.game = self
	add_child(stage)
	stage.build()
	stage.mood(env, sun)
	hud.stylized = stylized
	Style.grade(env, sun, stylized)
	if stylized:
		Style.apply(stage)
	hud.stage_name = STAGE_NAMES[i]
	hud.stage_count = STAGES.size()
	camera.fov = 55.0
	setup(picked, hud.count)

# n oyuncu: ilki seçilen karakter, diğerleri sıradaki farklı karakterler
func setup(character: int, n: int) -> void:
	for a in actors:
		a.free()
	actors.clear()
	for i in n:
		var a := Actor.new((character + i * 3) % Character.NAMES.size())
		add_child(a)
		actors.append(a)
		if stylized:
			Style.apply(a, .045)  # karakter modeli 0.63 ölçekli
	picked = character
	hud.count = n
	reset()

func _pick(i: int) -> void:
	var cfg := ConfigFile.new()
	cfg.set_value("oyuncu", "karakter", i)
	cfg.set_value("oyuncu", "sayi", hud.count)
	cfg.set_value("oyuncu", "bolum", stage_index)
	cfg.set_value("oyuncu", "stilize", stylized)
	cfg.save("user://secim.cfg")
	setup(i, hud.count)
	hud.selecting = false
	sfx.play("coin")

func toggle_style() -> void:
	stylized = not stylized
	load_stage(stage_index)
	sfx.play("click")

func choose() -> void:
	hud.release_all()
	hud.selected = picked
	hud.selecting = true

func reset() -> void:
	_cancel_behind()
	stage.reset()
	won = false
	started = false
	time = 0.0
	me = 0
	for i in actors.size():
		actors[i].carry = null
		actors[i].put(stage.spawn(i))
		actors[i].face = PI   # sırtı kameraya
		actors[i].head = PI
	yaw = 0.0
	pitch = .45
	aimed = false
	show_info()
	hud.message(stage.title(), "Dört bulmaca birbirine bağlı; oyuncu sayısı kadarı sana kalır (%d), gerisi kendiliğinden çözülür.\nSoldaki joystick ile yürü, boş yerde parmağını kaydırarak bak. ZIPLA'ya iki kez basarsan çift zıplarsın.\n%s\n\nBaşlamak için dokun." % [actors.size(), "Test ayarı: diğer oyuncular otomatik hareket eder." if bots else "Birden fazla oyuncuda SIRADAKİ ile karakter değiştir."])

func start() -> void:
	if travel:
		travel.skip()
		return
	if hud.selecting:
		return
	if won:
		if clock - won_at < 1.5:
			return
		depart((stage_index + 1) % STAGES.size())
		return
	started = true
	hud.message("", "")

# sıradaki bölüme balonla geç
func depart(i: int) -> void:
	var cast := actors.map(func(a: Actor): return a.character.id)
	for a in actors:
		a.free()
	actors.clear()
	stage.free()
	stage = null
	hud.release_all()
	hud.message("", "")
	hud.cinema = true
	hud.fade = 1.0
	hud.caption = ("Sıradaki bölüm: %s" if STAGES.size() > 1 else "Yeni tur: %s") % STAGE_NAMES[i]
	travel = Transition.new(self, cast, i)
	add_child(travel)
	if stylized:
		Style.apply(travel)

func _travel(dt: float) -> void:
	travel.update(dt)
	hud.fade = maxf(1.0 - travel.t / .5, smoothstep(Transition.FADE, Transition.END - .2, travel.t))
	if travel.done:
		var i := travel.next
		travel.free()
		travel = null
		hud.cinema = false
		load_stage(i)
		look = actors[0].position + Vector3(0, 1.4, 0)
		cam_dist = 10.0

func next_player() -> void:
	if bots:
		return
	me = (me + 1) % actors.size()
	_cancel_behind()
	hud.release_all()
	idle = 0.0
	aimed = false
	sfx.play("click")
	show_info()

func turn(d: Vector2) -> void:
	if not started:
		return
	yaw -= d.x * .0065
	pitch = clampf(pitch + d.y * .005, .1, 1.2)
	idle = 0.0
	if d.x != 0:
		_cancel_behind()
		actors[me].head = yaw + PI
		aimed = true

func show_info() -> void:
	var who: String = Character.NAMES[actors[me].character.id]
	hud.info(("%s  |  " % who if actors.size() > 1 else "") + stage.info())

func flash(text: String) -> void:
	_flash = 2.5
	hud.info(text)

func win() -> void:
	if won:
		return
	won = true
	won_at = clock
	sfx.play("win")
	hud.message(stage.win_title(), "%d oyuncu · %d sn\nSıradaki bölüm için dokun." % [actors.size(), int(time)])

func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_FOCUS_OUT:
		hud.release_all()

func step(dt: float) -> void:
	clock += dt
	if travel:
		_travel(dt)
		return
	hud.fade = maxf(0.0, hud.fade - dt * 2.0)
	var hero := actors[me]
	var wish := Vector2.ZERO
	var jump := hud.jump
	hud.jump = false
	_track_back()
	if started and not won:
		time += dt
		if wish_world != Vector2.ZERO:
			wish = wish_world.limit_length()
		elif hud.stick != Vector2.ZERO:
			aimed = true
			wish = stick_world(hud.stick)
		if hud.use:
			stage.use(hero)
		stage.update(dt, clock)
	hud.use = false
	hud.use_label = stage.use_label(hero) if started else ""
	hud.players = 1 if bots else actors.size()  # otomatik modda SIRADAKİ yok
	for a in actors:
		var mine := a == hero
		var move := wish if mine else Vector2.ZERO
		var hop := jump and mine and started
		if bots and not mine and started and not won:
			var drive := _drive(a)
			move = drive[0]
			hop = drive[1]
		var sound := a.step(dt, stage.solids, move, hop)
		if sound != "":
			sfx.play(sound)
		if a.position.y < -5:
			a.put(stage.spawn(actors.find(a)))
		a.animate(dt, clock + actors.find(a) * 1.7, stage.solids, won or not started)
	if _flash > 0:
		_flash -= dt
		if _flash <= 0:
			show_info()
	_follow(dt)

# joystick yönü ekrana göredir: yukarı = kameranın baktığı yön
func stick_world(s: Vector2) -> Vector2:
	var frame := _behind_yaw if behind else yaw
	var forward := Vector2(sin(frame + PI), cos(frame + PI))
	var right := Vector2(cos(frame), -sin(frame))
	return (right * s.x - forward * s.y).limit_length()

func _cancel_behind() -> void:
	behind = false

# kamera dönerken karakter düz yürüsün (daireler çizmesin) diye yön çerçevesi sabit tutulur;
# parmak belirgin biçimde başka yöne kayınca o anki kamera açısına göre yeniden okunur
func _track_back() -> void:
	var s := hud.stick
	if s == Vector2.ZERO:
		_cancel_behind()
	elif not behind or absf(s.angle_to(_behind_stick)) > .6:
		behind = true
		_behind_yaw = yaw
		_behind_stick = s

# otomatik oyuncu: bölümün söylediği yere yürür, takılırsa zıplar
func _drive(a: Actor) -> Array:
	var goal := stage.bot_goal(actors.find(a))
	var d := Vector2(goal.x - a.position.x, goal.z - a.position.z)
	if d.length() < .3:
		return [Vector2.ZERO, false]
	var was: Vector3 = _last.get(a, Vector3.INF)
	_last[a] = a.position
	var moving := Vector2(a.position.x - was.x, a.position.z - was.z).length() > .015
	_stuck[a] = 0 if moving else _stuck.get(a, 0) + 1
	var hop: bool = _stuck[a] > 12 and a.ground != null
	if hop:
		_stuck[a] = 0
	return [d.normalized() * minf(.85, d.length()), hop]

# kamera hep karakterin arkasında gezer
func _follow(dt: float) -> void:
	var hero := actors[me]
	if started and not won and (hud.stick != Vector2.ZERO or wish_world != Vector2.ZERO):
		var turn_by := angle_difference(yaw, hero.head + PI)
		yaw += clampf(turn_by * minf(1.0, dt * 3.0), -dt * 3.0, dt * 3.0)
	look = look.lerp(hero.position + Vector3(0, 1.4, 0), minf(1.0, dt * 8))
	var back := Vector2(sin(yaw), cos(yaw))
	var reach := CAM_DIST * cos(pitch)
	# duvara yaklaşınca geri gidemeyen kamera yukarı çıkar (uzaklık aynı kalır)
	var room := reach
	if absf(back.x) > .001:
		room = minf(room, (stage.side_x - signf(back.x) * look.x) / absf(back.x))
	if back.y < -.001:
		room = minf(room, (look.z - stage.back_z) / -back.y)
	room = maxf(room, 1.5)
	cam_dist += (room - cam_dist) * minf(1.0, dt * (12.0 if room < cam_dist else 3.0))
	var h := minf(cam_dist, CAM_DIST - .1)
	camera.position = look + Vector3(back.x * h, sqrt(CAM_DIST * CAM_DIST - h * h), back.y * h)
	camera.look_at(look)

func _process(delta: float) -> void:
	if manual:
		return
	var left := minf(.1, delta)
	while left > 1e-4:
		step(minf(1.0 / 60, left))
		left -= 1.0 / 60

func _unhandled_key_input(event: InputEvent) -> void:
	if event.pressed and not event.echo:
		match event.keycode:
			KEY_SPACE: hud.jump = true
			KEY_E: hud.use = true
			KEY_TAB: next_player()
		start()
