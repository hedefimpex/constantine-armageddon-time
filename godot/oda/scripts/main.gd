# Retro Oda: ışığı Blender'da pişirilmiş izometrik oda. Sürükle: döndür, iki parmak: yakınlaştır/kaydır, çift dokunuş: sıfırla.
extends Node3D

const AZIMUTH := PI * 3 / 4      # referans görselin bakış açısı (Blender Y = Godot -Z)
const ELEVATION := 0.5521        # asin(13.8 / 26.3)
const ROOM_WIDTH := 14.9         # odanın ekrandaki genişliği (birim)
const ROOM_HEIGHT := 15.2
const CENTER := Vector3(5.0, 2.4, -5.0)

var camera := Camera3D.new()
var yaw := AZIMUTH
var zoom := 1.0
var pan := Vector2.ZERO
var _fingers := {}
var _last_tap := -1000

func _ready() -> void:
	var room: Node3D = load("res://assets/oda.glb").instantiate()
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.albedo_texture = load("res://assets/oda.jpg")
	mat.cull_mode = BaseMaterial3D.CULL_DISABLED
	mat.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC
	for m: MeshInstance3D in room.find_children("*", "MeshInstance3D", true, false):
		m.material_override = mat
	add_child(room)
	camera.projection = Camera3D.PROJECTION_ORTHOGONAL
	add_child(camera)
	get_viewport().size_changed.connect(_aim)
	_aim()

func reset_view() -> void:
	yaw = AZIMUTH
	zoom = 1.0
	pan = Vector2.ZERO
	_aim()

func _aim() -> void:
	var view := get_viewport().get_visible_rect().size
	var aspect := view.x / view.y
	# Godot'da ortografik "size" dikey ölçüdür: dar ekranda genişliği sığdır
	camera.size = maxf(ROOM_HEIGHT, ROOM_WIDTH / aspect) / zoom
	var dir := Vector3(sin(yaw) * cos(ELEVATION), sin(ELEVATION), cos(yaw) * cos(ELEVATION))
	camera.position = CENTER + dir * 40.0
	camera.look_at(CENTER)
	camera.position += camera.basis.x * pan.x + camera.basis.y * pan.y

func _input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		if event.pressed:
			if _fingers.is_empty():
				var now := Time.get_ticks_msec()
				if now - _last_tap < 300:
					reset_view()
				_last_tap = now
			_fingers[event.index] = event.position
		else:
			_fingers.erase(event.index)
	elif event is InputEventScreenDrag and _fingers.has(event.index):
		var before: Array = _fingers.values().duplicate()
		_fingers[event.index] = event.position
		var after: Array = _fingers.values()
		var view := get_viewport().get_visible_rect().size
		if after.size() == 1:
			# iki duvar açık olduğu için dönüş referans açısının ±32°'siyle sınırlı
			yaw = clampf(yaw - event.relative.x * 0.004, AZIMUTH - 0.56, AZIMUTH + 0.56)
		elif after.size() == 2:
			var d0: float = before[0].distance_to(before[1])
			var d1: float = after[0].distance_to(after[1])
			if d0 > 10.0:
				zoom = clampf(zoom * d1 / d0, 1.0, 4.0)
			var move: Vector2 = (after[0] + after[1] - before[0] - before[1]) / 2.0
			var unit := camera.size / view.y
			pan += Vector2(-move.x, move.y) * unit
		pan = pan.clamp(Vector2(-7, -7) * (1.0 - 1.0 / zoom), Vector2(7, 7) * (1.0 - 1.0 / zoom))
		_aim()
