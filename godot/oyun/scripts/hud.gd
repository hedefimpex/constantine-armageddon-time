# Dokunmatik kumanda: solda joystick, sağda düğmeler, boş yerde sürükleyerek bakış; üst bilgi ve ileti kutusu.
class_name Hud
extends Control

signal started_touch
signal looked(delta: Vector2)
signal picked(index: int)
signal change_character
signal next_player
signal next_stage
signal style_toggled

var stylized := true

var stage_name := "Banyo"
var stage_count := 1
var cinema := false  # geçiş sahnesi: kumanda gizli, dokunuş atlar
var fade := 0.0      # ekran kararması 0..1
var caption := ""

var count := 1     # oyuncu sayısı (seçim ekranı)
var players := 1

var selecting := false
var selected := 0
var _portraits: Array[Texture2D] = []  # çizim sırasında bellekte kalmalı

const STICK_R := 62.0      # joystick topunun gidebildiği uzaklık
const DEAD := .18          # ortadaki ölü bölge

var stick := Vector2.ZERO  # x: sağ, y: aşağı; uzunluk 0..1
var jump := false
var use := false
var use_label := ""

var _stick_finger := -1
var _stick_center := Vector2.ZERO
var _look_finger := -1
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
		"jump": [Vector2(w - m - 54, h - 26 - 54), 54.0],
	}
	if players > 1:
		out["next"] = [Vector2(w - m - 126 - 35, h - 18 - 35), 35.0]
	if _msg.visible:
		out["who"] = [Vector2(w - m - 40, 44), 36.0]
	if use_label != "":
		out["use"] = [Vector2(w - m - 40, h - 150 - 35), 38.0]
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

# joystick'in boştaki yeri (sol alt)
func stick_home() -> Vector2:
	return Vector2(40 + STICK_R + 14, size.y - STICK_R - 30)

# bu bölgeye dokununca joystick parmağın altında belirir
func stick_zone() -> Rect2:
	return Rect2(0, size.y * .35, size.x * .42, size.y * .65)

func _move_stick(p: Vector2) -> void:
	var v := (p - _stick_center) / STICK_R
	var l := v.length()
	stick = Vector2.ZERO if l < DEAD else v / l * minf(1.0, (l - DEAD) / (1.0 - DEAD))

func release_all() -> void:
	stick = Vector2.ZERO
	_stick_finger = -1
	_look_finger = -1
	_held.clear()

func _input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		var p: Vector2 = get_global_transform_with_canvas().affine_inverse() * event.position
		if cinema:
			if event.pressed:
				started_touch.emit()
			return
		if selecting:
			if event.pressed:
				for n in 4:
					if count_box(n).has_point(p):
						count = n + 1
				if style_box().has_point(p):
					style_toggled.emit()
				if stage_count > 1 and stage_box().has_point(p):
					next_stage.emit()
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
			if n != "":
				_press(n)
				_held[event.index] = n
			elif _stick_finger < 0 and stick_zone().has_point(p):
				_stick_finger = event.index
				_stick_center = p.clamp(Vector2(STICK_R + 8, STICK_R + 8), size - Vector2(STICK_R + 8, STICK_R + 8))
				_move_stick(p)
			elif _look_finger < 0:
				_look_finger = event.index
		else:
			if event.index == _stick_finger:
				stick = Vector2.ZERO
				_stick_finger = -1
			if event.index == _look_finger:
				_look_finger = -1
			_held.erase(event.index)
	elif event is InputEventScreenDrag and not selecting:
		if event.index == _stick_finger:
			_move_stick(get_global_transform_with_canvas().affine_inverse() * event.position)
		elif event.index == _look_finger:
			looked.emit(event.relative)

func count_box(n: int) -> Rect2:
	return Rect2(size.x / 2 + 40 + n * 46, 8, 40, 32)

# seçim ekranında bölüm değiştirme kutusu (sağ üst)
func stage_box() -> Rect2:
	return Rect2(size.x / 2 + 236, 8, 168, 32)

# seçim ekranında görsel tarz düğmesi (sol kenar)
func style_box() -> Rect2:
	return Rect2(8, size.y / 2 - 26, 84, 52)

# seçim ekranındaki i. kartın yeri (5 x 2)
func card(i: int) -> Rect2:
	var cw := minf(128.0, (size.x - 90) / 5)
	var ch := minf(160.0, (size.y - 56) / 2)
	var origin := Vector2((size.x - cw * 5) / 2, 46)
	return Rect2(origin + Vector2(i % 5 * cw, floorf(i / 5.0) * ch), Vector2(cw, ch)).grow(-4)

func _process(_dt: float) -> void:
	_msg.modulate.a = 0.0 if selecting else 1.0
	_info.get_parent().visible = not selecting and not cinema
	queue_redraw()

func _draw() -> void:
	var names := {"who": "DEĞİŞ", "jump": "ZIPLA", "next": "SIRADAKİ", "use": use_label}
	var font := get_theme_default_font()
	if cinema:
		if fade > 0:
			draw_rect(Rect2(Vector2.ZERO, size), Color(0, 0, 0, fade))
		draw_string_outline(font, Vector2(0, size.y - 34), caption, HORIZONTAL_ALIGNMENT_CENTER, size.x, 26, 8, Color("#1d1122"))
		draw_string(font, Vector2(0, size.y - 34), caption, HORIZONTAL_ALIGNMENT_CENTER, size.x, 26, Color("#fff0cf"))
		return
	if fade > 0 and not selecting:
		draw_rect(Rect2(Vector2.ZERO, size), Color(0, 0, 0, fade))
	if selecting:
		draw_rect(Rect2(Vector2.ZERO, size), Color("#1d1122ee"))
		draw_string(font, Vector2(0, 31), "Oyuncu sayısı:", HORIZONTAL_ALIGNMENT_RIGHT, size.x / 2 + 30, 17, Color("#fff0cf"))
		draw_string(font, Vector2(size.x / 2 - 330, 31), "Karakterini seç", HORIZONTAL_ALIGNMENT_LEFT, 200, 20, Color("#fff0cf"))
		for n in 4:
			var b := count_box(n)
			draw_rect(b, Color("#f39a2b") if count == n + 1 else Color("#4a3050"))
			draw_string(font, b.position + Vector2(0, 23), str(n + 1), HORIZONTAL_ALIGNMENT_CENTER, b.size.x, 18, Color("#fff0cf"))
		if stage_count > 1:
			var sb := stage_box()
			draw_rect(sb, Color("#2f7ac6"))
			draw_string(font, sb.position + Vector2(0, 22), "Bölüm: %s ›" % stage_name, HORIZONTAL_ALIGNMENT_CENTER, sb.size.x, 13, Color("#fff0cf"))
		var st := style_box()
		draw_rect(st, Color("#8a4fb0") if stylized else Color("#4a3050"))
		draw_string(font, st.position + Vector2(0, 21), "Görsel:", HORIZONTAL_ALIGNMENT_CENTER, st.size.x, 13, Color("#fff0cf"))
		draw_string(font, st.position + Vector2(0, 42), "Stilize" if stylized else "Klasik", HORIZONTAL_ALIGNMENT_CENTER, st.size.x, 16, Color("#fff0cf"))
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
	var held := _stick_finger >= 0
	var sc := _stick_center if held else stick_home()
	draw_circle(sc, STICK_R, Color("#62302566"), true, -1.0, true)
	draw_arc(sc, STICK_R, 0, TAU, 64, Color("#ffe2b0cc"), 2.0, true)
	var knob := sc + stick * STICK_R
	draw_circle(knob, 30, Color("#f39a2bee") if held else Color("#e7b980cc"), true, -1.0, true)
	draw_arc(knob, 30, 0, TAU, 40, Color("#fff0cf"), 2.0, true)
	var all := buttons()
	for n: String in all:
		var c: Vector2 = all[n][0]
		var r: float = all[n][1]
		var on := _held.values().has(n)
		var fill := Color("#f39a2bee") if on else (Color("#2f7ac6cc") if n == "use" else Color("#62302599"))
		draw_circle(c, r, fill, true, -1.0, true)
		draw_arc(c, r, 0, TAU, 48, Color("#9fe8ff") if n == "use" else Color("#ffe2b0cc"), 2.0, true)
		var fs := 18 if n == "jump" else 13
		draw_string(font, c + Vector2(-r, fs * .36), names[n], HORIZONTAL_ALIGNMENT_CENTER, r * 2, fs, Color("#fff0cf"))
