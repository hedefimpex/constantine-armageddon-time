# Sahnedeki bir oyuncu. İleride ağdan gelen oyuncular da aynı sınıfı kullanacak.
class_name Actor
extends Node3D

const RAD := .34
const TALL := 1.7

var vel := Vector3.ZERO
var face := PI
var head := PI
var ground: Solid = null
var jumps := 0
var walked := 0.0
var carry: Node3D = null  # elde taşınan eşya
var rig := Node3D.new()
var shadow: MeshInstance3D
var character: Character
var stretch := 0.0
var stretch_v := 0.0

func _init(index: int) -> void:
	character = Character.new(index)
	add_child(rig)
	rig.add_child(character)
	var q := QuadMesh.new()
	q.size = Vector2(1.2, 1.2)
	q.orientation = PlaneMesh.FACE_Y
	var grad := Gradient.new()
	grad.colors = PackedColorArray([Color(0, 0, 0, .5), Color(0, 0, 0, 0)])
	grad.offsets = PackedFloat32Array([.35, 1.0])
	var tex := GradientTexture2D.new()
	tex.gradient = grad
	tex.fill = GradientTexture2D.FILL_RADIAL
	tex.fill_from = Vector2(.5, .5)
	tex.fill_to = Vector2(1, .5)
	var m := StandardMaterial3D.new()
	m.albedo_texture = tex
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	shadow = MeshInstance3D.new()
	shadow.mesh = q
	shadow.material_override = m
	shadow.top_level = true
	add_child(shadow)

func put(at: Vector3) -> void:
	position = at
	vel = Vector3.ZERO
	ground = null

func _hit(s: Solid) -> bool:
	var p := position
	return s.on and p.x + RAD > s.min.x and p.x - RAD < s.max.x and p.z + RAD > s.min.z and p.z - RAD < s.max.z and p.y + TALL > s.min.y and p.y < s.max.y

func _slide(solids: Array[Solid], k: int, d: float) -> void:
	var inside := solids.filter(_hit)  # zaten içinde olunan kutu itmez
	position[k] += d
	for s in solids:
		if not _hit(s) or inside.has(s):
			continue
		if s.max.y - position.y < .3 and ground != null:
			position.y = s.max.y  # küçük basamak
			continue
		position[k] = s.min[k] - RAD - 1e-3 if d > 0 else s.max[k] + RAD + 1e-3

# wish: istenen yön (x, z); döner: bu karede olan ses ("jump", "boing" ya da "")
func step(dt: float, solids: Array[Solid], wish: Vector2, want_jump: bool) -> String:
	var sound := ""
	if wish.length() > .05:
		head = atan2(wish.x, wish.y)
	var a := 0.0 if ground == null and wish == Vector2.ZERO else minf(1.0, dt * (14.0 if ground != null else 6.0))
	vel.x += (wish.x * 6.2 - vel.x) * a
	vel.z += (wish.y * 6.2 - vel.z) * a
	vel.y = maxf(-30.0, vel.y - 24 * dt)
	if want_jump and (ground != null or jumps < 2):
		if ground == null and jumps == 0:
			jumps = 1
		jumps += 1
		vel.y = 8.2 if jumps > 1 else 9.2
		ground = null
		stretch_v += 6
		sound = "jump"
	face += angle_difference(face, head) * minf(1.0, dt * 14)
	_slide(solids, 0, vel.x * dt)
	_slide(solids, 2, vel.z * dt)
	var was := ground
	ground = null
	position.y += vel.y * dt
	for s in solids:
		if not _hit(s):
			continue
		if vel.y <= 0 and position.y - vel.y * dt >= s.max.y - .35:
			position.y = s.max.y
			if s.bounce > 0:
				vel.y = s.bounce
				jumps = 1
				stretch = -.4
				stretch_v = 4.0
				sound = "boing"
			else:
				if was == null and vel.y < -4:
					stretch_v += maxf(-7.0, vel.y * .45)
				vel.y = 0
				ground = s
				jumps = 0
		elif vel.y > 0:
			position.y = s.min.y - TALL
			vel.y = 0
	walked += Vector2(vel.x, vel.z).length() * dt
	return sound

func animate(dt: float, clock: float, solids: Array[Solid], cheer: bool) -> void:
	var run := minf(1.0, Vector2(vel.x, vel.z).length() / 6)
	character.pose(clock, walked, run, ground == null, cheer, false, carry != null)
	stretch_v += (-stretch * 190 - stretch_v * 11) * dt
	stretch += stretch_v * dt
	var tall := clampf(1 + stretch + (0.0 if ground != null else minf(.22, absf(vel.y) * .013)), .55, 1.6)
	rig.scale = Vector3(1.0 / sqrt(tall), tall, 1.0 / sqrt(tall))
	rig.rotation.y = face
	if carry:
		carry.position = position + Vector3(0, TALL + .65, 0)
	var floor_y := 0.0
	for s in solids:
		if s.on and position.x > s.min.x and position.x < s.max.x and position.z > s.min.z and position.z < s.max.z and s.max.y <= position.y + .05:
			floor_y = maxf(floor_y, s.max.y)
	shadow.position = Vector3(position.x, floor_y + .035, position.z)
	shadow.scale = Vector3.ONE * clampf(1.0 - (position.y - floor_y) * .12, .4, 1.0)
