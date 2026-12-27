# Dokunmatik düğmeler (hepsi sağda), bakış sürüklemesi, üst bilgi ve ileti kutusu.
class_name Hud
extends Control

signal started_touch
signal looked(delta: Vector2)
signal picked(index: int)
signal change_character
signal next_player

var count := 1     # oyuncu sayısı (seçim ekranı)
var players := 1

var selecting := false
var selected := 0
var _portraits: Array[Texture2D] = []  # çizim sırasında bellekte kalmalı

var walking := false
var jump := false
var use := false
var use_label := ""

var _walk_finger := -1
var _look_finger := -1
var _slid := ""
var _held := {}
var _info: Label
var _msg: PanelContainer
var _msg_title: Label
var _msg_body: Label

func _box(node: PanelContainer) -> void:
	var s := StyleBoxFlat.new()
	s.bg_color = Color("#2b1d14ea")
	s.border_color = Color("#e7b980")
	s.set_border_width_all(2)
	s.set_corner_radius_all(14)
	s.content_margin_left = 20
	s.content_margin_right = 20
	s.content_margin_top = 8
	s.content_margin_bottom = 8
	node.add_theme_stylebox_override("panel", s)
	node.mouse_filter = Control.MOUSE_FILTER_IGNORE

func _label(size: int) -> Label:
	var l := Label.new()
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", Color("#fff0cf"))
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	return l

func _ready() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	var top := PanelContainer.new()
	_box(top)
	top.set_anchors_and_offsets_preset(Control.PRESET_CENTER_TOP)
	top.grow_horizontal = Control.GROW_DIRECTION_BOTH
	top.offset_top = 6
	_info = _label(14)
	top.add_child(_info)
	add_child(top)
	_msg = PanelContainer.new()
	_box(_msg)
	var v := VBoxContainer.new()
	_msg_title = _label(22)
	_msg_body = _label(13)
	v.add_child(_msg_title)
	v.add_child(_msg_body)
	_msg.add_child(v)
	var middle := CenterContainer.new()
	middle.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	middle.offset_bottom = -40
	middle.mouse_filter = Control.MOUSE_FILTER_IGNORE
	middle.add_child(_msg)
	add_child(middle)

func info(text: String) -> void:
	_info.text = text

func message(title: String, body: String) -> void:
	_msg_title.text = title
	_msg_body.text = body
	_msg.visible = title != ""

# düğme adı -> [merkez, yarıçap]; kenar boşluğu çentik/yuvarlak köşe payı
func buttons() -> Dictionary:
	var w := size.x
	var h := size.y
	var m := 40.0
	var out := {
		"walk": [Vector2(w - m - 54, h - 18 - 54), 54.0],
		"jump": [Vector2(w - m - 54, h - 132 - 42), 42.0],
	}
	if players > 1:
		out["next"] = [Vector2(w - m - 116 - 35, h - 26 - 35), 35.0]
	if _msg.visible:
		out["who"] = [Vector2(w - m - 40, 44), 36.0]
	if use_label != "":
		out["use"] = [Vector2(w - m - 126 - 35, h - 126 - 35), 35.0]
	return out

func _hit(p: Vector2) -> String:
	var all := buttons()
	for n: String in all:
		if p.distance_to(all[n][0]) < all[n][1] + 4:
			return n
	return ""

func _press(n: String) -> void:
	match n:
		"jump": jump = true
		"next": next_player.emit()
		"use": use = true

func release_all() -> void:
	walking = false
	_walk_finger = -1
	_look_finger = -1
	_held.clear()

func _input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		var p: Vector2 = get_global_transform_with_canvas().affine_inverse() * event.position
		if selecting:
			if event.pressed:
				for n in 4:
					if count_box(n).has_point(p):
						count = n + 1
				for i in Character.NAMES.size():
					if card(i).has_point(p):
						picked.emit(i)
			return
		if event.pressed:
			var n := _hit(p)
			if n == "who":
				change_character.emit()
				return
			started_touch.emit()
			if n == "walk":
				walking = true
				_walk_finger = event.index
				_slid = ""
			elif n != "":
				_press(n)
				_held[event.index] = n
			elif _look_finger < 0:
				_look_finger = event.index
		else:
			if event.index == _walk_finger:
				walking = false
				_walk_finger = -1
			if event.index == _look_finger:
				_look_finger = -1
			_held.erase(event.index)
	elif event is InputEventScreenDrag and not selecting:
		if event.index == _walk_finger:
			# YÜRÜ'den başparmağı ZIPLA / ATIL üstüne kaydırmak da basar
			var n := _hit(get_global_transform_with_canvas().affine_inverse() * event.position)
			if n == "walk":
				n = ""
			if n != "" and n != _slid:
				_press(n)
			_slid = n
		elif event.index == _look_finger:
			looked.emit(event.relative)

func count_box(n: int) -> Rect2:
	return Rect2(size.x / 2 + 40 + n * 46, 8, 40, 32)

# seçim ekranındaki i. kartın yeri (5 x 2)
func card(i: int) -> Rect2:
	var cw := minf(128.0, (size.x - 90) / 5)
	var ch := minf(160.0, (size.y - 56) / 2)
	var origin := Vector2((size.x - cw * 5) / 2, 46)
	return Rect2(origin + Vector2(i % 5 * cw, floorf(i / 5.0) * ch), Vector2(cw, ch)).grow(-4)

func _process(_dt: float) -> void:
	_msg.modulate.a = 0.0 if selecting else 1.0
	_info.get_parent().visible = not selecting
	queue_redraw()

func _draw() -> void:
	var names := {"who": "DEĞİŞ", "walk": "YÜRÜ", "jump": "ZIPLA", "next": "SIRADAKİ", "use": use_label}
	var font := get_theme_default_font()
	if selecting:
		draw_rect(Rect2(Vector2.ZERO, size), Color("#1d1122ee"))
		draw_string(font, Vector2(0, 31), "Oyuncu sayısı:", HORIZONTAL_ALIGNMENT_RIGHT, size.x / 2 + 30, 17, Color("#fff0cf"))
		draw_string(font, Vector2(size.x / 2 - 330, 31), "Karakterini seç", HORIZONTAL_ALIGNMENT_LEFT, 200, 20, Color("#fff0cf"))
		for n in 4:
			var b := count_box(n)
			draw_rect(b, Color("#f39a2b") if count == n + 1 else Color("#4a3050"))
			draw_string(font, b.position + Vector2(0, 23), str(n + 1), HORIZONTAL_ALIGNMENT_CENTER, b.size.x, 18, Color("#fff0cf"))
		if _portraits.is_empty():
			for i in Character.NAMES.size():
				_portraits.append(Character.portrait(i))
		for i in Character.NAMES.size():
			var r := card(i)
			draw_rect(r, Color("#e8d3d0"))
			var ph := r.size.y - 26
			var pw := minf(r.size.x, ph * 0.9)
			draw_texture_rect(_portraits[i], Rect2(r.position + Vector2((r.size.x - pw) / 2, 2), Vector2(pw, ph)), false)
			draw_string(font, Vector2(r.position.x, r.end.y - 8), Character.NAMES[i], HORIZONTAL_ALIGNMENT_CENTER, r.size.x, 15, Color("#3a2632"))
			draw_rect(r, Color("#f39a2b") if i == selected else Color("#7b4434"), false, 4.0 if i == selected else 1.5)
		return
	var all := buttons()
	for n: String in all:
		var c: Vector2 = all[n][0]
		var r: float = all[n][1]
		var on := (n == "walk" and walking) or _held.values().has(n)
		var fill := Color("#f39a2bee") if on else (Color("#2f7ac6cc") if n == "use" else Color("#62302599"))
		draw_circle(c, r, fill, true, -1.0, true)
		draw_arc(c, r, 0, TAU, 48, Color("#9fe8ff") if n == "use" else Color("#ffe2b0cc"), 2.0, true)
		var fs := 18 if n == "walk" else 13
		draw_string(font, c + Vector2(-r, fs * .36), names[n], HORIZONTAL_ALIGNMENT_CENTER, r * 2, fs, Color("#fff0cf"))
