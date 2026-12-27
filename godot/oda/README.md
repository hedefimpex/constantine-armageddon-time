# Retro Oda (Godot 4.7)

İzometrik retro oturma odası. Işık Blender'da tek dokuya pişirilir, Godot'da ışıksız gösterilir (telefonda hafif).

Kontroller: sürükle = döndür, iki parmak = yakınlaştır ve kaydır, çift dokunuş = sıfırla.

Odayı değiştirmek için `blender/room.py` dosyasını düzenle (Blender 5.0 `bpy`):

    python blender/room.py preview /tmp/oda     # hızlı önizleme
    python blender/room.py bake /tmp/oda        # oda.glb + oda.jpg -> assets/ içine kopyala
