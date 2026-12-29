# Ben Kimim? • Orman Kulübesi

2-4 kişilik tarayıcı oyunu. Aç, **Davet et** ile bağlantıyı kopyala, arkadaşına gönder.
Oda, davet eden kişinin sekmesinde yaşar; o sekme açık kalmalı. Tarayıcılar PeerJS ile birbirine bağlanır (`baglanti.js`).

Three.js ve PeerJS MIT lisanslıdır (`three-license.txt`).

**Kontroller:** ekrana tıkla ve fareyle bak, WASD yürü, R otur/kalk, E tokat, eşyaya tıkla al, bir daha tıkla fırlat, 1-4 düğmeler, Esc fareyi bırakır.
**Hareketler:** Shift koş, Boşluk zıpla, C eğil, Q öp, G basılı tut hareket çarkı, V birinci/üçüncü şahıs. Plan `harita.js`, yan odalar `odalar.js`, market `kiyafet.js`, hareketler `emotlar.js`.
**Uno:** kurallar ve bot `uno.js`, çizim `unokart.js`; eller yalnızca oda sahibinde durur, `unoView` herkese kendi elini verir. Ünlü fotoğrafları `unlu/foto.jpg`, kaynak ve lisansları `fotograflar.html`.
**Desteler:** Hayvanlar, Türk Ünlüler ve Süper Kahraman. Hayvanlar modunda her tur 24 resimli kart karıştırılır. Türk Ünlüler modunda müzik, dizi ve sinema, spor ve komediden altışar isim gelir. Lobide büyüteçle desteye bakabilirsin. Süper Kahraman kartlarını oyuncu kendi bilgisayarından yükler (en az 24 resim, dosya adı kart adıdır); resimler siteye konmaz, yalnızca odadakilere gider (`ozel.js`).
Yayından önce `python surum.py` çalıştır.

Odaya 30 kişiye kadar girilebilir (`MAX`, `rules.js`); masada 4 koltuk var, diğerleri ayakta gezer ve izler.
