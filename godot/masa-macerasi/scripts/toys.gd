# Karakterle etkileşen oyuncaklar: itilen zarlar, top, domino, ksilofon, davul, ördek, saat, tren, lamba, mum.
class_name Toys
extends RefCounted

var _updates: Array[Callable] = []
var _resets: Array[Callable] = []
var _uses: Array[Dictionary] = []
var _current := {}
var g  # ana oyun (main.gd)

func _near(x: float, z: float, r: float) -> bool:
	return Vector2(g.pos.x - x, g.pos.z - z).length() < r and g.pos.y < 2.5

func _speed() -> float:
	return Vector2(g.vel.x, g.vel.z).length()

static func _overlap(a: Solid, b: Solid) -> bool:
	return a.min.x < b.max.x and a.max.x > b.min.x and a.min.y < b.max.y - .02 and a.max.y > b.min.y + .02 and a.min.z < b.max.z and a.max.z > b.min.z

func _init(game) -> void:
	g = game
	_dice()
	_ball()
	_domino()
	_xylophone()
	_drum_duck()
	_clock()
	_train()
	_lamp_candle()
	_plants()
	_decor()

func _dice() -> void:
	for d: Array in [[0.0, 4.6, .5], [21.0, 8.4, -.3]]:
		var home := Vector3(d[0], .55, d[1])
		var node: Node3D = Assets.model("die", g, home)
		node.rotation.y = d[2]
		var s: Solid = g.solid(home, Vector3(1.1, 1.1, 1.1))
		var state := {"v": Vector3.ZERO, "pos": home}
		s.push = func(k: int, vel: float) -> void:
			state.v[k] = vel * .9
		var back := func() -> void:
			s.move(home - state.pos)
			state.pos = home
			state.v = Vector3.ZERO
			node.position = home
		_resets.append(back)
		_updates.append(func(dt: float, _t: float) -> void:
			for k: int in [0, 2]:
				if absf(state.v[k]) < .05:
					continue
				var move := Vector3.ZERO
				move[k] = state.v[k] * dt
				s.move(move)
				var blocked := false
				for o: Solid in g.solids:
					if o != s and _overlap(s, o) and o.max.y > s.min.y + .05:
						blocked = true
						break
				if blocked:
					s.move(-move)
					state.v[k] *= -.3
					g.sfx.play("thud")
				else:
					state.pos += move
					node.rotation.y += move[k] * .25
				state.v[k] *= pow(.02, dt)
			# masadan düşerse başa döner
			if absf(state.pos.x - 10) > 24 or absf(state.pos.z) > 12:
				state.v.y -= 24 * dt
				var fall := Vector3(0, state.v.y * dt, 0)
				s.move(fall)
				state.pos += fall
				if state.pos.y < -15:
					back.call()
			node.position = state.pos)

func _ball() -> void:
	const R := .75
	var home := Vector3(-10.5, R, 8)
	var node: Node3D = Assets.model("ball", g, home)
	var state := {"v": Vector3.ZERO}
	_resets.append(func() -> void:
		node.position = home
		state.v = Vector3.ZERO)
	_updates.append(func(dt: float, _t: float) -> void:
		var p := node.position
		var v: Vector3 = state.v
		var dx: float = p.x - g.pos.x
		var dz: float = p.z - g.pos.z
		var d := Vector2(dx, dz).length()
		if d < R + .4 and g.pos.y < p.y + R:
			var k: float = 15.0 if g.dash > 0 else maxf(3.0, _speed() * 1.35)
			var l := d if d > 0 else 1.0
			v = Vector3(dx / l * k, 7.0 if g.dash > 0 else maxf(v.y, _speed() * .35), dz / l * k)
			g.sfx.play("thud")
		v.y -= 22 * dt
		p += v * dt
		var on_table := absf(p.x - 10) < 24 and absf(p.z) < 12
		if on_table and p.y < R and p.y > -.5:
			p.y = R
			v.y = -v.y * .55 if v.y < -3 else 0.0
			v.x *= pow(.35, dt)
			v.z *= pow(.35, dt)
		for s: Solid in g.solids:
			var n := p - p.clamp(s.min, s.max)
			var l := n.length()
			if l >= R or l < 1e-4 or s.max.y <= .01:
				continue
			n /= l
			p += n * (R - l)
			var into := v.dot(n)
			if into < 0:
				v += n * (-1.6 * into)
		var sp := Vector2(v.x, v.z).length()
		if sp > .02:
			node.global_rotate(Vector3(v.z / sp, 0, -v.x / sp), sp * dt / R)
		if p.y < -15:
			p = home
			v = Vector3.ZERO
		node.position = p
		state.v = v)

func _domino() -> void:
	const N := 14
	const X0 := -7.0
	const GAP := .74
	const Z := 10.2
	var run := []
	for i in N:
		var hinge := Node3D.new()
		hinge.position = Vector3(X0 + i * GAP, 0, Z)
		g.add_child(hinge)
		run.append({"hinge": hinge, "body": Assets.model("domino", hinge, Vector3(0, .65, 0)), "dir": 0, "a": 0.0, "w": 0.0})
	var prize: Node3D = g.add_button(Vector3(X0 + N * GAP + .9, .8, Z), true)
	var state := {"shown": false}
	var push := func(i: int, dir: int) -> void:
		if i < 0 or i >= N or run[i].dir != 0:
			return
		var d: Dictionary = run[i]
		d.dir = dir
		d.w = 1.2
		d.hinge.position.x += dir * .11
		d.body.position.x = -dir * .11
		g.sfx.play("clack")
	_resets.append(func() -> void:
		for i in N:
			var d: Dictionary = run[i]
			d.dir = 0
			d.a = 0.0
			d.w = 0.0
			d.hinge.rotation.z = 0.0
			d.hinge.position.x = X0 + i * GAP
			d.body.position.x = 0.0
		state.shown = false
		prize.visible = false)
	_updates.append(func(dt: float, _t: float) -> void:
		for i in N:
			var d: Dictionary = run[i]
			if d.dir == 0:
				if _near(d.hinge.position.x, Z, .55):
					push.call(i, 1 if g.pos.x < d.hinge.position.x else -1)
				continue
			var last: bool = i + d.dir < 0 or i + d.dir >= N
			var stop := PI / 2 if last else 1.22
			if d.a < stop:
				d.w += 9 * dt
				d.a = minf(stop, d.a + d.w * dt)
				d.hinge.rotation.z = -d.dir * d.a
				if d.a > .5:
					push.call(i + d.dir, d.dir)
				if d.a >= stop and last and not state.shown:
					state.shown = true
					prize.visible = true
					g.sfx.play("bell"))

func _xylophone() -> void:
	var notes := [523, 587, 659, 698, 784, 880, 988, 1047]
	var colors := ["#d83a34", "#ee7a22", "#f2bd2c", "#62a83a", "#1f9e90", "#2f7ac6", "#5a52b4", "#b0408e"]
	const CX := 14.6
	const CZ := 9.2
	Assets.model("xyframe", g.still, Vector3(CX, 0, CZ))
	for i in notes.size():
		var mat: StandardMaterial3D = Assets.mat("key").duplicate()
		mat.albedo_color = Color(colors[i])
		mat.emission_enabled = true
		mat.emission = Color(colors[i])
		mat.emission_energy_multiplier = 0.0
		var x := CX - 2.52 + i * .72
		var node: Node3D = Assets.model("key", g, Vector3(x, .2, CZ), {"key": mat})
		node.scale.z = 1 - i * .045
		var s: Solid = g.solid(Vector3(x, .14, CZ), Vector3(.66, .28, 2 * node.scale.z))
		var state := {"was": false, "glow": 0.0}
		var note := str(notes[i])
		_updates.append(func(dt: float, _t: float) -> void:
			var on: bool = g.ground == s
			if on and not state.was:
				g.sfx.play(note)
				state.glow = 1.0
			state.was = on
			state.glow = maxf(0.0, state.glow - dt * 1.6)
			node.position.y = .2 - state.glow * .07
			mat.emission_energy_multiplier = state.glow * 1.4)

func _squashy(node: Node3D, boing: Callable) -> void:
	var state := {"k": 0.0}
	_updates.append(func(dt: float, _t: float) -> void:
		if boing.call():
			state.k = .35
		state.k = maxf(0.0, state.k - dt)
		var q: float = sin(state.k * 26) * state.k * .7
		var yaw := node.rotation.y
		node.scale = Vector3(1 + q * .5, 1 - q, 1 + q * .5)
		node.rotation.y = yaw)

func _drum_duck() -> void:
	var drum: Node3D = Assets.model("drum", g, Vector3(3.4, 0, 6.2))
	var ds: Solid = g.solid(Vector3(3.4, .53, 6.2), Vector3(2.2, 1.06, 2.2))
	ds.bounce = 14.0
	var was := {"v": 0.0, "on": false}
	_squashy(drum, func() -> bool:
		var hit: bool = g.vel.y == 14.0 and was.v != 14.0 and _near(3.4, 6.2, 1.8)
		was.v = g.vel.y
		if hit:
			g.sfx.play("boom")
		return hit)
	var duck: Node3D = Assets.model("duck", g, Vector3(-5, 0, 6.8))
	var s: Solid = g.solid(Vector3(-5, .5, 6.8), Vector3(1.35, 1, 1.1))
	duck.rotation.y = -.5
	_squashy(duck, func() -> bool:
		var on: bool = g.ground == s
		var fresh: bool = on and not was.on
		was.on = on
		if fresh:
			g.sfx.play("quack")
		return fresh)
	_uses.append({"x": -5.0, "z": 6.8, "r": 1.6, "label": "VAKLA", "act": func() -> void: g.sfx.play("quack")})

func _clock() -> void:
	var node: Node3D = Assets.model("clock", g, Vector3(16, 0, -7.2))
	g.solid(Vector3(16, 1.2, -7.2), Vector3(1.9, 2.4, .7))
	var state := {"ring": 0.0}
	_uses.append({"x": 16.0, "z": -7.2, "r": 2.2, "label": "ÇAL", "act": func() -> void:
		if state.ring <= 0:
			state.ring = 2.6
			g.sfx.play("ring")})
	_updates.append(func(dt: float, _t: float) -> void:
		state.ring -= dt
		node.rotation.z = sin(state.ring * 70) * .09 if state.ring > 0 else 0.0
		node.position.y = absf(sin(state.ring * 35)) * .12 if state.ring > 0 else 0.0)

func _train() -> void:
	const CX := 29.0
	const CZ := 6.2
	const R := 3.0
	Assets.model("track", g.still, Vector3(CX, 0, CZ))
	var cars := []
	for c: Array in [["loco", 0.0, 1.6, 1.2], ["wagon", -.66, .9, 1.3]]:
		cars.append({"off": c[1], "g": Assets.model(c[0], g, Vector3(CX, .1, CZ)), "s": g.solid(Vector3(CX + R, .1 + c[2] / 2, CZ), Vector3(c[3], c[2], c[3]))})
	var state := {"a": 0.0, "v": 0.0, "on": false}
	var place := func() -> void:
		for c: Dictionary in cars:
			var t: float = state.a + c.off
			var x := CX + cos(t) * R
			var z := CZ - sin(t) * R
			var mid: Vector3 = c.s.center()
			var d := Vector3(x - mid.x, 0, z - mid.z)
			c.s.move(d)
			if g.ground == c.s:
				g.pos += d
			c.g.position = Vector3(x, .1, z)
			c.g.rotation.y = t + PI / 2
	place.call()
	var lever: Node3D = Assets.model("lever", g, Vector3(24.6, 0, 8.6))
	_uses.append({"x": 24.6, "z": 8.6, "r": 1.8, "label": "KOL", "act": func() -> void:
		state.on = not state.on
		lever.rotation.y = PI if state.on else 0.0
		g.sfx.play("click")
		if state.on:
			g.sfx.play("whistle")})
	_updates.append(func(dt: float, _t: float) -> void:
		state.v += ((.75 if state.on else 0.0) - state.v) * minf(1.0, dt * 1.5)
		if state.v > .001:
			state.a += state.v * dt
			place.call())
	_resets.append(func() -> void:
		state.on = false
		state.v = 0.0
		state.a = 0.0
		lever.rotation.y = 0.0
		place.call())

func _lamp_candle() -> void:
	var state := {"lamp": true, "lit": true}
	var flame: Node3D = Assets.model("flame", g, Vector3(-12, 2.05, -2))
	for m: MeshInstance3D in flame.find_children("*", "MeshInstance3D", true, false):
		m.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	Assets.model("candle", g.still, Vector3(-12, 0, -2))
	g.solid(Vector3(-12, 1, -2), Vector3(1, 2, 1))
	_uses.append({"x": 11.0, "z": -7.4, "r": 2.6, "label": "LAMBA", "act": func() -> void:
		state.lamp = not state.lamp
		g.mood.lamp(state.lamp)
		g.sfx.play("click")})
	_uses.append({"x": -12.0, "z": -2.0, "r": 2.0, "label": "MUM", "act": func() -> void:
		state.lit = not state.lit
		flame.visible = state.lit
		g.sfx.play("click")})
	_updates.append(func(_dt: float, t: float) -> void:
		var f := 1 + sin(t * 13) * .08 + sin(t * 31) * .06
		flame.scale = Vector3(1, f, 1)
		g.mood.candle.light_energy = g.mood.CANDLE * f if state.lit else 0.0)
	_resets.append(func() -> void:
		state.lamp = true
		state.lit = true
		flame.visible = true
		g.mood.lamp(true))

func _plants() -> void:
	for p: Array in [[-13.0, 10.8], [31.8, -3.0]]:
		var x: float = p[0]
		var z: float = p[1]
		Assets.model("pot", g.still, Vector3(x, 0, z))
		g.solid(Vector3(x, .8, z), Vector3(1.9, 1.6, 1.9))
		var leaves := []
		for i in 11:
			var node := Node3D.new()
			node.position = Vector3(x, 1.4, z)
			node.rotation_order = EULER_ORDER_XYZ
			node.rotation.y = i * 2.4
			g.add_child(node)
			Assets.model("leaf", node, Vector3(0, (i % 3) * .14, 0)).scale = Vector3.ONE * (.75 + (i % 4) * .14)
			node.rotation.z = (i % 3) * .28
			leaves.append(node)
		var state := {"shake": 0.0}
		_updates.append(func(dt: float, t: float) -> void:
			if _near(x, z, 1.9) and _speed() > 1:
				state.shake = 1.0
			state.shake = maxf(0.0, state.shake - dt * .8)
			for i in leaves.size():
				leaves[i].rotation.x = sin(t * (11 if state.shake > 0 else 1.3) + i) * (.025 + state.shake * .12))

func _decor() -> void:
	Assets.model("globe", g.still, Vector3(30.6, 0, 1.2))
	g.solid(Vector3(30.6, 1.2, 1.2), Vector3(1.9, 2.4, 1.9))
	Assets.model("scissors", g.still, Vector3(18.6, 0, 6.2)).rotation.y = .4
	for d: Array in [["#d83a34", -10.0, 10.6, .3], ["#2f7ac6", -9.2, 9.6, -.5], ["#f2bd2c", 19.5, 10.3, .15], ["#62a83a", -2.5, -8.0, 1.2]]:
		var mat: StandardMaterial3D = Assets.mat("label").duplicate()
		mat.albedo_color = Color(d[0])
		Assets.model("tube", g.still, Vector3(d[1], 0, d[2]), {"label": mat}).rotation.y = d[3]
	for i in 16:
		var x := -5 + fmod(i * 7.31, 33)
		var z := 3.4 + fmod(i * 3.17, 7.8)
		Assets.model("clip", g.still, Vector3(x, 0, z)).rotation.y = i * 2.2

# KULLAN düğmesinin göstereceği etiket ("" = yakında eşya yok)
func update(dt: float, t: float) -> String:
	for u in _updates:
		u.call(dt, t)
	_current = {}
	for u in _uses:
		if _near(u.x, u.z, u.r):
			_current = u
			break
	return _current.get("label", "")

func use() -> void:
	if not _current.is_empty():
		_current.act.call()

func reset() -> void:
	for r in _resets:
		r.call()
