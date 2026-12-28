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

## Bölümler

Seçim ekranının sağ üstündeki düğme bölümü değiştirir; bölüm bitince dokunuş sıradakine geçirir.

1. **Banyo**: tıpa, iki pedal, ördekten sıçrama, renk şifresi.
2. **Kanalizasyon** (`stages/kanalizasyon/`): vana (su iner, köprü çıkar), iki plaka, süreli kapak, fare tuzağı.
   Sahne kodla kurulur, taş dokusu `godot/dokular/kanalizasyon/tas.py` ile üretilir. Test: `test/kanal.gd`.
3. **Çocuk Odası** (`stages/cocuk/`): küplerden basamak, yataktan zıplayıp lamba, oyuncak trenle legoları geçme,
   uyuyan kediyi uyandırmadan anahtar (joystick’i az iterek yavaş yürünür). Test: `test/cocuk.gd`.
4. **Araba İçi** (`stages/araba/`): radyoyu yeşil istasyona getirme, emniyet kemeri asansörü, kasislerde zıplama,
   cam kolunu hızlı çevirme. Test: `test/araba.gd`.

Bölüm bitince dokunuşla balon yolculuğu başlar (`scripts/transition.gd`, ~10 sn, dokunarak atlanır). Test: `test/gecis.gd`.

## Dışarıda üretilen karakterler

Tink (1), Timber (2), Alder (4) ve Mochi (9), başka yerde üretilen GLB modellerinden
`godot/karakterler/blender/ice_aktar.py` ile çevrildi (kaynak dosyalar büyük olduğu için depoda değil).
`karakter_01/02/04/09.py` betikleri yeniden çalıştırılırsa bu modellerin üzerine yazar.

## Görsel tarz

Seçim ekranının solundaki **Görsel** düğmesi stilize / klasik arasında geçer (`scripts/style.gd`):
kademeli gölge, kenar ışığı, şişirilmiş arka yüzlerle dış hat ve biraz daha canlı renk.
Derinlik dokusuyla tam ekran çizgi denendi, mobil çizicide MSAA açıkken derinlik okunamadığı için bırakıldı.
