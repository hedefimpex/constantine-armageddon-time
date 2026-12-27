# Masa Macerası (Godot 4.7)

three.js sürümünün (`game3d/`) Godot'ya taşınmış hali. Hedef: Android, tek başına ya da en çok 4 kişilik ekip (çok oyunculu henüz yok).

## Çalıştırma
Godot 4.7.2 ile bu klasördeki `project.godot` dosyasını aç ve F5'e bas. Masaüstünde fare dokunma yerine geçer; yön tuşları, boşluk, Z ve E de çalışır.

## Android APK
Godot'da Android dışa aktarma şablonlarını ve SDK yolunu ayarla, sonra `Android` ön ayarıyla dışa aktar (`export_presets.cfg`).

## Dosyalar
- `scripts/main.gd` dünya, karakter, çarpışma, kamera
- `scripts/character.gd` seçilebilen 10 oyuncak karakter ve hareketleri (`assets/karakter/`, kaynak: `godot/karakterler/blender/characters.py export`)
- `scripts/toys.gd` etkileşimli eşyalar
- `scripts/mood.gd` ışıklar ve atmosfer
- `scripts/hud.gd` dokunmatik düğmeler
- `assets/` modeller, dokular, malzemeler; `tools/export_assets.mjs` ile `game3d/` kaynaklarından üretilir
- `test/test.gd` dokunma denemesi ve bölümü baştan sona yürüyen bot:
  `godot --path godot/masa-macerasi -s test/test.gd -- /tmp/cikti`
