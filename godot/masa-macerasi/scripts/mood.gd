# Akşam atmosferi: ışıklar, gökyüzü yansıması, sis, parıltı, ip ışıklar, toz ve buhar.
class_name Mood
extends Node3D

const SUN := 2.5
const SPOT := 12.0
const GLOW := 2.4
const CANDLE := 2.2

var sun: DirectionalLight3D
var candle: OmniLight3D
var _spot: SpotLight3D
var _glow: OmniLight3D
var _bulbs: Array[StandardMaterial3D] = []
var _steam: Array[Sprite3D] = []
var _dust: MultiMeshInstance3D

func _omni(color: String, energy: float, reach: float, pos: Vector3) -> OmniLight3D:
	var l := OmniLight3D.new()
	l.light_color = Color(color)
	l.light_energy = energy
	l.omni_range = reach
	l.omni_attenuation = 1.4
	l.position = pos
	add_child(l)
	return l

func build(still: Node3D) -> void:
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color("#171022")
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color("#8d7398")
	env.ambient_light_energy = 0.62
	# metallerin yansıtacağı bir şey olsun
	var sky_mat := ProceduralSkyMaterial.new()
	sky_mat.sky_top_color = Color("#8a86c0")
	sky_mat.sky_horizon_color = Color("#ffc890")
	sky_mat.ground_horizon_color = Color("#a06848")
	sky_mat.ground_bottom_color = Color("#2a1a14")
	var sky := Sky.new()
	sky.sky_material = sky_mat
	env.sky = sky
	env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.tonemap_exposure = 1.12
	env.glow_enabled = true
	env.glow_intensity = 0.5
	env.glow_bloom = 0.0
	env.glow_hdr_threshold = 1.05
	env.fog_enabled = true
	env.fog_mode = Environment.FOG_MODE_DEPTH
	env.fog_light_color = Color("#171022")
	env.fog_depth_begin = 30.0
	env.fog_depth_end = 80.0
	env.fog_sky_affect = 0.0
	env.adjustment_enabled = true
	env.adjustment_contrast = 1.08
	env.adjustment_saturation = 1.12
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)

	sun = DirectionalLight3D.new()
	sun.light_color = Color("#ffa85c")
	sun.light_energy = SUN
	sun.shadow_enabled = true
	sun.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL
	sun.directional_shadow_max_distance = 40.0
	sun.sky_mode = DirectionalLight3D.SKY_MODE_LIGHT_ONLY
	add_child(sun)
	sun.look_at_from_position(Vector3(-9, 20, 12), Vector3.ZERO)

	_spot = SpotLight3D.new()
	_spot.light_color = Color("#ffc36b")
	_spot.light_energy = SPOT
	_spot.spot_range = 34.0
	_spot.spot_angle = 41.0
	_spot.spot_attenuation = 0.9
	_spot.shadow_enabled = true
	add_child(_spot)
	_spot.look_at_from_position(Vector3(5.3, 8.6, -7), Vector3(4, 0, 0))
	_glow = _omni("#ffb35c", GLOW, 16, Vector3(5.3, 8.2, -6.8))
	candle = _omni("#ff9436", CANDLE, 12, Vector3(-12, 2.7, -2))
	_omni("#4f7dff", 3.5, 34, Vector3(30, 8, 6))
	_omni("#ff5f9e", 2.4, 18, Vector3(36, 10, -6))
	_bulbs.append(Assets.mat("bulb"))

	# ip ışıklar (duvar boyunca sarkar)
	var sag := func(x: float) -> float: return 3.9 - absf(sin((x + 14) / 8.0 * PI)) * .9
	var glows: Array[StandardMaterial3D] = []
	for c: String in ["#ffcf6a", "#ff6f61", "#6ad1ff", "#9dff8a", "#ff8ad4"]:
		var m := StandardMaterial3D.new()
		m.albedo_color = Color("#222222")
		m.emission_enabled = true
		m.emission = Color(c)
		m.emission_energy_multiplier = 3.0
		glows.append(m)
	var x := -14.0
	var i := 0
	while x <= 40:
		Assets.model("bulb", still, Vector3(x, sag.call(x), -12.3), {"glow": glows[i % 5]})
		x += 1.15
		i += 1
	var wire := StandardMaterial3D.new()
	wire.albedo_color = Color("#1c140e")
	x = -14.0
	while x < 40:
		var a := Vector3(x, sag.call(x) + .25, -12.35)
		var b := Vector3(x + .5, sag.call(x + .5) + .25, -12.35)
		var seg := Assets.mesh(still, Assets.box(Vector3(a.distance_to(b), .06, .06)), wire, (a + b) / 2, false)
		seg.rotation.z = atan2(b.y - a.y, b.x - a.x)
		x += .5

	# havada toz
	var quad := QuadMesh.new()
	quad.size = Vector2(.05, .05)
	var dm := StandardMaterial3D.new()
	dm.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	dm.billboard_mode = BaseMaterial3D.BILLBOARD_ENABLED
	dm.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	dm.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	dm.albedo_color = Color(1.0, .85, .63, .55)
	dm.albedo_texture = Assets.tex("puff")
	quad.material = dm
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_3D
	mm.mesh = quad
	mm.instance_count = 320
	for k in 320:
		mm.set_instance_transform(k, Transform3D(Basis.IDENTITY, Vector3(-13 + fmod(k * 7.919, 50), .4 + fmod(k * 3.137, 10), -11 + fmod(k * 5.393, 21))))
	_dust = MultiMeshInstance3D.new()
	_dust.multimesh = mm
	_dust.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(_dust)

	# kupadan tüten buhar
	for k in 14:
		var s := Sprite3D.new()
		s.texture = Assets.tex("puff")
		s.billboard = BaseMaterial3D.BILLBOARD_ENABLED
		s.pixel_size = 1.0 / 128.0
		s.shaded = false
		add_child(s)
		_steam.append(s)

func lamp(on: bool) -> void:
	_spot.visible = on
	_glow.visible = on
	for m in _bulbs:
		m.emission_energy_multiplier = 3.0 if on else .15

func update(t: float, player: Vector3) -> void:
	_dust.position = Vector3(sin(t * .13) * .8, sin(t * .21) * .4, cos(t * .17) * .5)
	for i in _steam.size():
		var k := fmod(t * .25 + float(i) / _steam.size(), 1.0)
		var s := _steam[i]
		s.position = Vector3(8 + sin(k * 7 + i) * .5 * k, 2.8 + k * 3.6, 4 + cos(k * 5 + i * 2) * .4 * k)
		s.scale = Vector3.ONE * (.5 + k * 1.6)
		s.modulate = Color(1.0, .96, .92, .2 * sin(k * PI))
