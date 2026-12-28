# Oyuncak karakter: Blender'dan gelen 6 parça (gövde, baş, kollar, bacaklar) kodla canlandırılır.
class_name Character
extends Node3D

const NAMES := ["Çuval", "Tahta", "Alev", "Bilge", "Pamuk", "Lokum", "Paytak", "Palamut", "Cıvata", "Rüzgar"]
const KINDS := ["Çuval bebek", "Ahşap robot", "Savaşçı kız", "Sakallı cüce", "Kutup ayısı", "Boynuzlu kuzu", "Pilot penguen", "Orman cini", "Minik robot", "Çöl gezgini"]
const SIZE := 0.63  # boy, çarpışma yüksekliğine (1.7) uyar

var id := 0
var _body: Node3D
var _head: Node3D
var _arms: Array[Node3D] = []
var _legs: Array[Node3D] = []
var _rest := {}

static func portrait(i: int) -> Texture2D:
	return load("res://assets/karakter/p%d.png" % (i + 1))

func _init(index: int) -> void:
	id = index
	var n := index + 1
	var model: Node3D = load("res://assets/karakter/k%d.glb" % n).instantiate()
	model.scale = Vector3.ONE * SIZE
	add_child(model)
	var m := StandardMaterial3D.new()
	m.albedo_texture = load("res://assets/karakter/k%d_renk.jpg" % n)
	m.normal_enabled = true
	m.normal_texture = load("res://assets/karakter/k%d_normal.png" % n)
	m.roughness = 0.9  # sabit mat: düşük pürüz bu ışıkta teni soluk/mor gösteriyor
	m.emission_enabled = true  # hafif dolgu: renkler renkli oda ışığında kaybolmasın
	m.emission_texture = m.albedo_texture
	m.emission_operator = BaseMaterial3D.EMISSION_OP_MULTIPLY
	m.emission = Color.WHITE
	m.emission_energy_multiplier = 0.2
	m.albedo_color = Color(0.82, 0.84, 0.86)
	for part: MeshInstance3D in model.find_children("*", "MeshInstance3D", true, false):
		part.material_override = m
		_rest[part] = part.position
	_body = model.find_child("govde", true, false)
	_head = model.find_child("bas", true, false)
	for side in ["sol", "sag"]:
		_arms.append(model.find_child("kol_" + side, true, false))
		_legs.append(model.find_child("bacak_" + side, true, false))

# walked: yürünen yol, run: 0..1 hız, air: havada mı, wave: el sallama, sit: oturma
func pose(t: float, walked: float, run: float, air: bool, wave := false, sit := false, hold := false) -> void:
	var sw := sin(walked * 3.4) * run
	var idle := 1.0 - run
	var bob := absf(cos(walked * 3.4)) * 0.09 * run + sin(t * 2.2) * 0.012 * idle
	for part: Node3D in [_body, _head, _arms[0], _arms[1]]:
		part.position = _rest[part] + Vector3(0, bob, 0)
	_body.rotation = Vector3(0.10 * run, sw * 0.12, sw * 0.04)
	_head.rotation = Vector3(-0.05 * run + sin(t * 1.3) * 0.04 * idle, sin(t * 0.7) * 0.28 * idle, -sw * 0.06 + sin(t * 1.1) * 0.03 * idle)
	for i in 2:
		var side := -1.0 if i == 0 else 1.0
		var leg := _legs[i]
		var arm := _arms[i]
		leg.rotation = Vector3(side * sw * 0.85, 0, 0)
		arm.rotation = Vector3(-side * sw * 0.9, 0, side * (0.04 + sin(t * 2.2) * 0.03 * idle))
		if air:
			leg.rotation.x = -0.75 if i == 0 else 0.4
			arm.rotation = Vector3(-0.2, 0, side * 1.85)
		if sit:
			leg.rotation = Vector3(-1.5, side * 0.15, 0)
			arm.rotation = Vector3(-0.7, 0, side * -0.1)
	if hold:
		for i in 2:
			_arms[i].rotation = Vector3(-0.3, 0, (-1.0 if i == 0 else 1.0) * 2.55)
	if wave:
		_arms[1].rotation = Vector3(0, 0, 2.2 + sin(t * 9) * 0.35)
