# Oyun (çalışma adı yok) — bölüm altyapısı ve ilk bölüm: Banyo

1-4 oyuncu, bölüm başına birbirine bağlı 4 bulmaca; oyuncu sayısı kadarı aktif, kalanlar kendiliğinden çözülür.
Ağ henüz yok: tek telefonda SIRADAKİ ile karakter değiştirilerek denenir.
Kumanda: solda joystick (ekrana göre yön, hafif itince yavaş), sağda ZIPLA / kullan düğmesi, boş yerde sürükleyerek bakış. Geriye 3 adım yürününce kamera karakterin arkasına geçer.

- `scripts/main.gd` kumanda, kamera, oyuncular · `scripts/actor.gd` oyuncu hareketi
- `scripts/stage.gd` bölüm tabanı (bulmaca zinciri, plaka, yardımcılar)
- `stages/banyo/` banyo bulmacaları, pişmiş sahne (`banyo.glb`, `banyo.jpg`) ve çarpışma kutuları (`duzen.json`)
- `blender/banyo.py <godot/oyun/stages/banyo>` sahneyi yeniden üretir
- Test: `godot --path . -s test/test.gd -- <klasör>` bölümü 1 ve 4 oyuncuyla baştan sona oynar

Geçici test ayarı: `scripts/main.gd` içindeki `bots := true` ile yalnız 1. oyuncuyu sen yönetirsin; diğerleri otomatik yardım eder. `false` yapınca SIRADAKİ ile elle geçiş geri gelir.
