// Süper Kahraman destesi: 24 özgün kahraman. Portreler kahraman.jpg içinde 8x3 dizili.
// k kadın, m göz maskesi, p pelerin, h kask ya da başlık, b sakal, g parlayan göz, a ateş, i buz ya da su, y şimşek, w kanat, r robot, u uzun saç
const rows=`Kızılkor,kırmızı,ba
Alevra,kırmızı,kmau
Kalkan,kırmızı,mp
Demirci,kırmızı,gr
Kıvılcım,sarı,kmy
Yıldırım,sarı,pby
Şahin,sarı,hw
Güneş,sarı,kpga
Volta,mavi,khy
Buzkıran,mavi,pbi
Ayaz,mavi,kpiu
Dalga,mavi,mi
Kobalt,mavi,gr
Gölge,siyah,mph
Gece,siyah,kmgu
Kuzgun,siyah,mw
Pars,siyah,khg
Zümrüt,yeşil,kpgu
Sarmaşık,yeşil,ku
Kaya,yeşil,b
Çekirge,yeşil,h
Kozmo,mor,phg
Galaksi,mor,kmpu
Mekanik,mor,kru`.split('\n').map(l=>l.split(','))
export const heroes=rows.map(r=>r[0])
const has=k=>r=>r[2].includes(k),suit=c=>r=>r[1]===c
export const heroQs=[
 ['Kadın mıyım?',has('k')],['Göz maskem var mı?',has('m')],['Pelerinim var mı?',has('p')],['Kaskım ya da başlığım var mı?',has('h')],
 ['Saçım uzun mu?',has('u')],['Sakalım var mı?',has('b')],['Gözlerim parlıyor mu?',has('g')],['Robot muyum?',has('r')],
 ['Kanatlarım var mı?',has('w')],['Gücüm ateş mi?',has('a')],['Gücüm buz ya da su mu?',has('i')],['Gücüm şimşek mi?',has('y')],
 ['Kostümüm kırmızı mı?',suit('kırmızı')],['Kostümüm sarı mı?',suit('sarı')],['Kostümüm mavi mi?',suit('mavi')],
 ['Kostümüm siyah mı?',suit('siyah')],['Kostümüm yeşil mi?',suit('yeşil')],['Kostümüm mor mu?',suit('mor')]
].map(([q,f])=>[q,...rows.flatMap((r,i)=>f(r)?[i]:[])])
