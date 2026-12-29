// "Kendi kartlarım" destesi: resimler oyuncunun bilgisayarından okunur, yalnızca odadakilere gider; siteye yüklenmez.
// Dosya adı kartın adıdır. İsteğe bağlı sorular.txt satırı: Yeşil miyim? = Ad, Ad
import {clean} from './rules.js'
const KEY='orman-kartlarim'
export let pool=null
try{pool=JSON.parse(localStorage.getItem(KEY))}catch{}
if(!(pool?.cards?.length>=24))pool=null
async function shrink(file){
 const b=await createImageBitmap(file),c=document.createElement('canvas');c.width=300;c.height=306
 const g=c.getContext('2d'),k=Math.max(300/b.width,306/b.height),w=b.width*k,h=b.height*k
 g.imageSmoothingQuality='high';g.drawImage(b,(300-w)/2,(306-h)*.2,w,h);b.close();return c.toDataURL('image/jpeg',.84)
}
export async function read(files){
 const cards=[],seen=new Set();let text=''
 for(const f of [...files].slice(0,150)){
  if(/\.txt$/i.test(f.name)){text=(await f.text()).slice(0,20000);continue}
  const name=clean(f.name.normalize('NFC').replace(/\.[^.]+$/,''),18)
  if(!f.type.startsWith('image/')||!name||seen.has(name))continue
  try{cards.push([name,await shrink(f)]);seen.add(name)}catch{}
 }
 if(cards.length<24)throw Error('En az 24 resim seçmelisin. '+cards.length+' resim okundu.')
 const asks=text.split(/\r?\n/).map(l=>l.split('=')).filter(l=>l.length===2).slice(0,60).map(([q,l])=>[clean(q,115),l.split(',').map(n=>clean(n,18))])
 pool={cards,asks};try{localStorage.setItem(KEY,JSON.stringify(pool))}catch{}
}
export function take(p){ // hazır paket (oyuncunun bilgisayarındaki Kartlarla-Oyna.html)
 if(!Array.isArray(p?.cards)||!Array.isArray(p.asks))return false
 const cards=p.cards.slice(0,150).filter(c=>Array.isArray(c)&&goodPic(c[1])).map(c=>[clean(c[0],18),c[1]]).filter(c=>c[0])
 if(cards.length<24)return false
 pool={cards,asks:p.asks.slice(0,60).filter(a=>Array.isArray(a)&&Array.isArray(a[1])).map(([q,l])=>[clean(q,115),l.slice(0,150).map(n=>clean(n,18))])}
 try{localStorage.setItem(KEY,JSON.stringify(pool))}catch{}return true
}
export function deal(){
 const l=pool.cards.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}
 const cards=l.slice(0,24),names=cards.map(c=>c[0]),qs=pool.asks.map(([q,own])=>[q,...names.flatMap((n,i)=>own.includes(n)?[i]:[])])
 qs.push(['Adım birden fazla kelime mi?',...names.flatMap((n,i)=>n.includes(' ')?[i]:[])],['Adım yedi harften uzun mu?',...names.flatMap((n,i)=>n.replace(/[^\p{L}]/gu,'').length>7?[i]:[])])
 for(const l of 'aeioıurnlkmstdbhvgpcwxy')qs.push(['Adımda “'+l.toLocaleUpperCase('tr')+'” harfi var mı?',...names.flatMap((n,i)=>n.toLowerCase().includes(l)?[i]:[])])
 return {names,pics:cards.map(c=>c[1]),qs:qs.filter(q=>q.length>1&&q.length<25)}
}
export const goodPic=p=>typeof p==='string'&&p.length<150000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p)
