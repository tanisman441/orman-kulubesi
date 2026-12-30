// Çiz Bakalım: kelimeler, botun resimleri ve çizgi kaydı. Çizgi: {c renk, w kalınlık, p [x,y,x,y…]}, tahta 1600 x 1000.
export const words=`araba|uçak|gemi|bisiklet|tren|roket|traktör|helikopter|balon|kaykay|ev|çadır|köprü|kale|cami|deniz feneri|merdiven|kapı|pencere|baca|güneş|ay|yıldız|bulut|gökkuşağı|yağmur|şimşek|kar tanesi|kardan adam|volkan|ada|dağ|ağaç|palmiye|çiçek|kaktüs|mantar|yaprak|elma|muz|karpuz|çilek|kiraz|üzüm|limon|havuç|mısır|patlıcan|pizza|hamburger|dondurma|simit|pasta|yumurta|çay|kahve|peynir|balık|köpek balığı|ahtapot|yengeç|denizatı|penguen|kedi|köpek|tavşan|fil|zürafa|yılan|salyangoz|kaplumbağa|kelebek|arı|örümcek|kuş|baykuş|horoz|inek|koyun|deve|timsah|kirpi|fare|göz|kulak|el|ayak|diş|kalp|burun|dudak|bıyık|gözlük|şapka|kravat|çorap|ayakkabı|eldiven|tişört|pantolon|elbise|yüzük|taç|şemsiye|çanta|saat|anahtar|kilit|ampul|mum|lamba|sandalye|masa|yatak|televizyon|telefon|bilgisayar|klavye|kitap|kalem|makas|cetvel|top|kale direği|gitar|davul|piyano|düdük|mikrofon|kamera|çekiç|testere|balta|kürek|fırça|tarak|süpürge|bıçak|çatal|kaşık|tencere|bardak|şişe|kova|hediye|bayrak|harita|zar|satranç|uçurtma|robot|uzaylı|hayalet|korsan|kral|bebek|palyaço|vampir|cadı|ejderha|denizkızı|nazar boncuğu|trafik lambası|çöp kutusu|asansör|salıncak|kaydırak|olta|dürbün|pusula|çapa|bomba`.split('|')
export const COLORS=['#26211f','#e23c34','#f58a1f','#f7c81e','#43a047','#2f7fd6','#8a4fc4','#f07fb0','#8a5a34','#fffdf6'],SIZES=[9,20,46] // son renk silgi
const PI=Math.PI,cv=(x,y,a,b=a,f=0,t=2*PI)=>{const n=Math.max(8,Math.ceil(Math.abs(t-f)*7)),p=[];for(let i=0;i<=n;i++){const q=f+(t-f)*i/n;p.push(x+a*Math.cos(q),y+b*Math.sin(q))}return p}
export const sketches=[
 ['ev',[[0,0,[500,850,500,480,1100,480,1100,850,500,850]],[1,1,[440,490,800,190,1160,490]],[8,1,[720,850,720,640,860,640,860,850]],[5,1,[560,560,650,560,650,650,560,650,560,560]],[5,1,[950,560,1040,560,1040,650,950,650,950,560]]]],
 ['güneş',[[3,2,cv(800,500,170)],...[0,1,2,3,4,5,6,7].map(i=>{const a=i*PI/4;return [2,1,[800+250*Math.cos(a),500+250*Math.sin(a),800+370*Math.cos(a),500+370*Math.sin(a)]]}),[0,0,cv(800,520,80,60,.2,PI-.2)]]],
 ['balık',[[5,1,cv(740,500,290,170)],[5,1,[1010,500,1230,340,1230,660,1010,500]],[0,1,cv(580,450,16)],[2,0,cv(720,500,60,120,-1.2,1.2)],[0,0,[470,540,560,560]]]],
 ['araba',[[1,1,[360,660,360,500,560,480,680,340,980,340,1080,480,1240,520,1240,660,360,660]],[0,2,cv(560,680,70)],[0,2,cv(1040,680,70)],[5,0,[640,470,710,380,800,380,800,470,640,470]],[5,0,[850,470,850,380,950,380,1010,470,850,470]]]],
 ['ağaç',[[8,2,[770,880,770,560]],[8,2,[830,880,830,560]],[4,2,cv(800,360,230,190)],[4,2,cv(680,430,120)],[4,2,cv(930,430,120)],[1,1,cv(720,330,18)],[1,1,cv(890,380,18)]]],
 ['kalp',[[1,2,[800,820,520,560,430,400,480,260,610,210,730,250,800,350,870,250,990,210,1120,260,1170,400,1080,560,800,820]]]],
 ['kedi',[[0,1,cv(800,520,240,210)],[0,1,[610,390,590,170,760,320]],[0,1,[990,390,1010,170,840,320]],[4,1,cv(710,480,24)],[4,1,cv(890,480,24)],[7,1,[780,570,820,570,800,595,780,570]],[0,0,[560,560,720,580]],[0,0,[1040,560,880,580]],[0,0,[550,640,720,610]],[0,0,[1050,640,880,610]]]],
 ['şemsiye',[[6,1,cv(800,480,340,280,-PI,0)],[6,1,cv(630,480,170,60,-PI,0)],[6,1,cv(970,480,170,60,-PI,0)],[8,1,[800,420,800,820]],[8,1,cv(740,820,60,60,0,PI)]]],
 ['dondurma',[[8,1,[640,520,800,900,960,520,640,520]],[7,2,cv(720,420,100)],[3,2,cv(880,420,100)],[9,2,cv(800,270,60)],[1,2,cv(800,270,70)],[8,0,[700,640,900,600]],[8,0,[740,740,870,710]]]],
 ['kardan adam',[[0,1,cv(800,720,200,180)],[0,1,cv(800,400,130)],[0,1,cv(755,370,8)],[0,1,cv(845,370,8)],[2,1,[800,410,900,430]],[8,1,[610,660,440,540]],[8,1,[990,660,1160,540]],[0,2,[690,270,910,270]],[0,2,[730,250,730,140,870,140,870,250]],[0,1,cv(800,640,8)],[0,1,cv(800,740,8)]]],
 ['çiçek',[[4,1,[800,900,790,700,800,520]],[4,1,cv(890,730,90,40)],...[0,1,2,3,4].map(i=>[7,2,cv(800+120*Math.cos(i*1.257-1.57),380+120*Math.sin(i*1.257-1.57),65)]),[3,2,cv(800,380,40)]]],
 ['gökkuşağı',[1,2,3,4,5,6].map((c,i)=>[c,2,cv(800,780,520-i*52,520-i*52,-PI,0)])],
 ['yıldız',[[3,2,[800,150,890,410,1160,410,945,570,1025,830,800,670,575,830,655,570,440,410,710,410,800,150]]]],
 ['roket',[[0,1,[700,700,700,380,800,160,900,380,900,700,700,700]],[1,1,[700,560,590,740,700,700]],[1,1,[900,560,1010,740,900,700]],[5,1,cv(800,430,48)],[2,2,[750,740,800,900,850,740]],[3,1,[790,750,800,830,810,750]]]],
 ['gözlük',[[0,2,cv(600,500,150,130)],[0,2,cv(1000,500,150,130)],[0,2,cv(800,480,55,40,-PI,0)],[0,2,[450,470,350,400]],[0,2,[1150,470,1250,400]]]],
 ['kelebek',[[2,2,cv(650,380,150,120)],[2,2,cv(950,380,150,120)],[6,2,cv(680,620,110,95)],[6,2,cv(920,620,110,95)],[0,2,[800,300,800,740]],[0,0,[800,300,730,190]],[0,0,[800,300,870,190]]]]
]
const dense=p=>{const o=[p[0],p[1]];for(let i=2;i<p.length;i+=2){const x=p[i-2],y=p[i-1],l=Math.hypot(p[i]-x,p[i+1]-y),n=Math.max(1,Math.ceil(l/30));for(let k=1;k<=n;k++)o.push(Math.round(x+(p[i]-x)*k/n),Math.round(y+(p[i+1]-y)*k/n))}return o.map(Math.round)}
export const plan=w=>{const out=[];for(const [c,s,p] of sketches.find(q=>q[0]===w)[1]){const d=dense(p);for(let i=0,first=true;i<d.length;i+=10,first=false)out.push({c,w:s,n:first?1:0,p:d.slice(i,i+10)})}return out}
// Çizgi kaydı: oda sahibi de izleyenler de aynı kuralla biriktirir
export const LIMIT=24000
export function put(list,m){ // m: {n:1 yeni çizgi, c, w, p} ya da {op}
 if(m.op==='clear'){list.length=0;return true}
 if(m.op==='undo')return !!list.pop()
 if(m.n||!list.length)list.push({c:m.c,w:m.w,p:[]})
 list.at(-1).p.push(...m.p);return true
}
export function check(m){ // gelen paket geçerli mi, sadeleştir
 if(m.op==='clear'||m.op==='undo')return {op:m.op}
 const p=m.p;if(!Array.isArray(p)||!p.length||p.length>120||p.length%2||!p.every(Number.isFinite))return null
 return {n:m.n?1:0,c:COLORS[m.c]?m.c:0,w:SIZES[m.w]?m.w:0,p:p.map((v,i)=>Math.max(0,Math.min(i%2?1000:1600,Math.round(v))))}
}
