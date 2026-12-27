# Ses dosyası yok: efektler açılışta kodla üretilir (three.js sürümündeki WebAudio sesleriyle aynı tarif).
class_name Sfx
extends Node

const RATE := 22050
var _cache := {}
var _players: Array[AudioStreamPlayer] = []
var _next := 0

func _ready() -> void:
	for i in 10:
		var p := AudioStreamPlayer.new()
		p.volume_db = -6.0
		add_child(p)
		_players.append(p)

# nota: [frekans, süre, tür, ses, hedef frekans, gecikme]
static func _render(notes: Array) -> AudioStreamWAV:
	var total := 0.0
	for n: Array in notes:
		total = maxf(total, n[5] + n[1])
	var mix := PackedFloat32Array()
	mix.resize(int(total * RATE) + 1)
	for n: Array in notes:
		var freq: float = n[0]
		var dur: float = n[1]
		var phase := 0.0
		var start := int(n[5] * RATE)
		for i in int(dur * RATE):
			var t := float(i) / RATE
			phase = fmod(phase + freq * pow(maxf(20.0, n[4]) / freq, t / dur) / RATE, 1.0)
			var w := 0.0
			match n[2]:
				"sine": w = sin(phase * TAU)
				"square": w = 1.0 if phase < 0.5 else -1.0
				"saw": w = phase * 2.0 - 1.0
				"tri": w = 1.0 - 4.0 * absf(phase - 0.5)
			var env: float = n[3] * (t / 0.008 if t < 0.008 else pow(0.001 / n[3], (t - 0.008) / (dur - 0.008)))
			mix[start + i] += w * env
	var bytes := PackedByteArray()
	bytes.resize(mix.size() * 2)
	for i in mix.size():
		bytes.encode_s16(i * 2, int(clampf(mix[i], -1.0, 1.0) * 32767))
	var wav := AudioStreamWAV.new()
	wav.format = AudioStreamWAV.FORMAT_16_BITS
	wav.mix_rate = RATE
	wav.data = bytes
	return wav

func _notes(id: String) -> Array:
	match id:
		"coin": return [[988, .09, "square", .12, 988, 0], [1319, .22, "square", .12, 1319, .08]]
		"boom": return [[150, .4, "sine", .8, 45, 0]]
		"quack": return [[520, .16, "saw", .22, 260, 0], [470, .16, "saw", .18, 220, .17]]
		"clack": return [[1650, .05, "tri", .3, 400, 0]]
		"thud": return [[120, .12, "tri", .4, 60, 0]]
		"bell": return [[1568, 1.2, "sine", .25, 1568, 0], [2349, .8, "sine", .12, 2349, 0]]
		"ring":
			var out := []
			for i in 40:
				out.append([2100 if i % 2 else 1750, .06, "square", .08, 2100 if i % 2 else 1750, i * .065])
			return out
		"click": return [[700, .06, "square", .2, 300, 0]]
		"whistle": return [[740, .7, "tri", .2, 740, 0], [932, .7, "tri", .2, 932, 0]]
		"boing": return [[140, .3, "tri", .5, 560, 0], [280, .22, "sine", .15, 900, .03]]
		"jump": return [[300, .12, "sine", .15, 620, 0]]
		"win":
			var out := []
			var freqs := [523, 659, 784, 1047, 1319]
			for i in freqs.size():
				out.append([freqs[i], .5, "tri", .25, freqs[i], i * .13])
			return out
	var f := float(id)  # ksilofon notası
	return [[f, .9, "sine", .45, f, 0], [f * 4, .18, "sine", .08, f * 4, 0]]

func play(id: String) -> void:
	if not _cache.has(id):
		_cache[id] = _render(_notes(id))
	var p := _players[_next]
	_next = (_next + 1) % _players.size()
	p.stream = _cache[id]
	p.play()
