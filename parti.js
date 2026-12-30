// Alın Kartı: herkesin alnında bir karakter ya da nesne var, kendininkini göremez. Sıra saat yönünde döner.
import {order} from './uno.js'
export const words=`🍕 Pizza|🍌 Muz|🍉 Karpuz|🍦 Dondurma|🥚 Yumurta|🧀 Peynir|🍫 Çikolata|🌽 Mısır|🍔 Hamburger|☕ Kahve|🥨 Simit|🍯 Bal|🌶️ Biber|🍋 Limon|🐘 Fil|🦒 Zürafa|🐧 Penguen|🐙 Ahtapot|🦈 Köpek Balığı|🐝 Arı|🐢 Kaplumbağa|🦘 Kanguru|🐫 Deve|🦉 Baykuş|🐓 Horoz|🦔 Kirpi|🐊 Timsah|🦇 Yarasa|📱 Telefon|📺 Televizyon|☂️ Şemsiye|⌚ Saat|🔑 Anahtar|✂️ Makas|🪥 Diş Fırçası|🛏️ Yatak|🪞 Ayna|🧹 Süpürge|🎸 Gitar|🥁 Davul|⚽ Futbol Topu|🎈 Balon|🚲 Bisiklet|🚂 Tren|✈️ Uçak|🚁 Helikopter|🚜 Traktör|⛵ Yelkenli|🚀 Roket|🚽 Tuvalet|🧻 Tuvalet Kâğıdı|🧦 Çorap|👓 Gözlük|👑 Taç|💍 Yüzük|🎩 Sihirbaz|👨‍🚀 Astronot|👮 Polis|👨‍🍳 Aşçı|🧑‍🚒 İtfaiyeci|🦷 Dişçi|💈 Berber|⚽ Hakem|🤡 Palyaço|🏴‍☠️ Korsan|🧛 Vampir|🧟 Zombi|👻 Hayalet|🤖 Robot|👽 Uzaylı|🧜 Deniz Kızı|🧚 Peri|🐉 Ejderha|🦄 Tek Boynuzlu At|🎅 Noel Baba|🥷 Ninja|🤴 Prens|🧙 Büyücü|⛄ Kardan Adam|🦖 Dinozor|🎭 Nasreddin Hoca|🏹 Robin Hood|🕵️ Dedektif|🐺 Kurt Adam|🌙 Ay|☀️ Güneş|🌋 Yanardağ|🌈 Gökkuşağı|🌵 Kaktüs|🏝️ Ada|🗼 Kule|🎡 Dönme Dolap|🛝 Kaydırak|💣 Bomba|🧲 Mıknatıs|🔦 El Feneri|📚 Kitap|🎁 Hediye|🪁 Uçurtma|🎂 Doğum Günü Pastası`.split('|').map(t=>{const k=t.indexOf(' ');return [t.slice(0,k),t.slice(k+1)]})
export const emoji=w=>words.find(q=>q[1]===w)?.[0]||'❓'
const norm=t=>String(t||'').toLocaleLowerCase('tr').replace(/[âîû]/g,c=>({â:'a',î:'i',û:'u'})[c]).replace(/[^a-zçğıöşü0-9]/g,'')
export const plain=t=>norm(t).replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'})[c])
export const same=(a,b)=>plain(a)===plain(b)
export function newWord(g){
 const used=new Set([...(g.wordsUsed||[]),...g.people.map(p=>p?.secret)]),left=words.map(w=>w[1]).filter(w=>!used.has(w)),w=left[Math.floor(Math.random()*left.length)]
 g.wordsUsed=[...(g.wordsUsed||[]),w].slice(-60);return w
}
export const partyLeft=g=>order(g).filter(i=>!g.party.found.includes(i))
export function after(g,i){ // saat yönünde, hâlâ arayan bir sonraki kişi
 const l=order(g),k=l.indexOf(i);for(let n=1;n<=l.length;n++){const j=l[(k+n)%l.length];if(!g.party.found.includes(j))return j}return i
}
export function playParty(g,i,a,note){
 const p=g.people[i],type=a.type,b=g.pending
 if(type==='reply'){
  if(!b||b.i===i||a.step!==g.step||!['Evet','Hayır','Bilmiyorum'].includes(a.text))return
  note(g,{i:b.i,text:b.text,reply:a.text});g.pending=null;if(a.text==='Hayır')g.turn=after(g,b.i);g.step++;return
 }
 if(g.turn!==i)throw Error('Şu an sıra sende değil.')
 if(type==='pass'){if(b)g.pending=null;else{note(g,{i,text:'Pas geçti.'});g.turn=after(g,i)};g.step++;return}
 if(b)throw Error('Önce sorunun cevabını bekle.')
 const text=String(a.text||'').replace(/[<>\x00-\x1f\u202a-\u202e]/g,'').trim().slice(0,115)
 if(type==='ask')g.pending={i,text:text||'Sesli sordu',to:null}
 else if(type==='guess'){
  if(!text)throw Error('Tahminini yaz.')
  if(same(text,p.secret)){
   g.party.found.push(i);const left=partyLeft(g);p.score+=left.length||1;note(g,{i,text:'Bildi: '+p.secret+'!'})
   if(left.length<2){g.phase='done';g.winner=g.party.found[0]}else g.turn=after(g,i)
  }else{note(g,{i,text:'Tahmin · '+text,reply:'Yanlış'});g.turn=after(g,i)}
 }else throw Error('Geçersiz hamle.')
 g.step++
}
