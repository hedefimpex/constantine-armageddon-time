# Eksen hizalı çarpışma kutusu. İleride sunucu da aynı kutularla hesap yapabilsin diye fizik motoru kullanılmıyor.
class_name Solid
extends RefCounted

var min: Vector3
var max: Vector3
var bounce := 0.0
var push := Callable()
var moving := false
var on := true

func _init(center: Vector3, size: Vector3) -> void:
	min = center - size / 2.0
	max = center + size / 2.0

func move(d: Vector3) -> void:
	min += d
	max += d

func center() -> Vector3:
	return (min + max) / 2.0
