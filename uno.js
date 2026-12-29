// Uno: kurallar ve bot. Kart 0-107 arası bir sayı; eller ve deste yalnızca oda sahibinde durur, unoView herkese kendi elini verir.
// Kurallar: +2/+4 üst üste konmaz, iki kişide yön kartı "atla" sayılır, tek karta inen UNO demezse yakalanıp 2 kart çeker.
import {angles} from './harita.js'
export const colorNames=['Kırmızı','Sarı','Yeşil','Mavi'],dots=['🔴','🟡','🟢','🔵']
export const face=id=>id>=104?[4,14]:id>=100?[4,13]:[Math.floor(id/25),id%25?1+((id%25-1)>>1):0]
export const cardName=id=>{const [c,v]=face(id);return v===14?'Renk seç +4':v===13?'Renk seç':colorNames[c]+' '+(v<10?v:['Atla','Yön değiştir','+2'][v-10])}
export const fits=(u,id)=>{const [c,v]=face(id);return c===4||c===u.color||v===face(u.top??u.pile.at(-1))[1]}
export const playable=(u,id)=>u.drawn==null?fits(u,id):u.drawn===id
export function layout(n){ // n kart rafta hangi yuvalarda durur: oyuncuya en yakın sıra önce dolar
 const out=[];n=Math.min(24,n)
 for(let row=2;row>=0&&n>0;row--){const k=Math.min(8,n),from=Math.floor((8-k)/2);for(let j=0;j<k;j++)out.push(row*8+from+j);n-=k}
 return out
}
export function slots(u){ // yuva → kart; elde 24'ten çok kart varsa oynanabilenler öne gelir
 let hand=u.hand||[];if(hand.length>24)hand=[...hand.filter(c=>playable(u,c)),...hand.filter(c=>!playable(u,c))]
 return new Map(layout(hand.length).map((s,k)=>[s,hand[k]]))
}
const fail=m=>{throw Error(m)}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// Sıra masanın etrafında akar: yön 1 iken herkes solundakine geçer
const round=p=>(angles[p.seat]+Math.PI*2)%(Math.PI*2)
export const order=g=>g.people.map((p,i)=>p?.sit?i:-1).filter(i=>i>=0).sort((a,b)=>round(g.people[b])-round(g.people[a]))
export function queue(g){const l=order(g),k=l.indexOf(g.turn);return l.map((_,n)=>l[(k+n*g.uno.dir+l.length*2)%l.length])}
const after=(g,i)=>{const l=order(g);return l[(l.indexOf(i)+g.uno.dir+l.length)%l.length]}
function take(g,i,n){
 const u=g.uno,got=[]
 while(n-->0){
  if(!u.deck.length){const top=u.pile.pop();u.deck=shuffle(u.pile);u.pile=[top]}
  if(!u.deck.length)break
  got.push(u.deck.pop())
 }
 u.hands[i].push(...got);u.hands[i].sort((a,b)=>a-b);if(got.length)u.said[i]=false
 return got
}
export function dealUno(g,list){
 const deck=shuffle(Array.from({length:108},(_,i)=>i)),at=deck.findIndex(c=>face(c)[1]<10),top=deck.splice(at,1)[0]
 g.uno={deck,pile:[top],color:face(top)[0],dir:1,drawn:null,open:null,hands:{},said:{}}
 for(const i of list)joinUno(g,i)
}
export function joinUno(g,i){g.uno.hands[i]=[];take(g,i,7)}
export function unoView(g,i){
 const {deck,pile,hands,drawn,...u}=g.uno
 return {...u,top:pile.at(-1),left:deck.length,hand:hands[i]||[],drawn:g.turn===i?drawn:null,counts:Object.fromEntries(Object.entries(hands).map(([k,h])=>[k,h.length]))}
}
export function playUno(g,i,a,note){
 const u=g.uno,hand=u.hands[i],type=a.type
 if(type==='uno'){
  if(hand.length>2||u.said[i])return
  u.said[i]=true;if(u.open===i)u.open=null
  note(g,{i,text:'UNO!'});return
 }
 if(type==='catch'){
  const k=u.open;if(k==null||k===i)return
  u.open=null;take(g,k,2);note(g,{i,text:g.people[k].name+' UNO demeyi unuttu, 2 kart çekti!'});return
 }
 if(!['card','draw','pass'].includes(type))fail('Geçersiz hamle.')
 if(g.step!==a.step)fail('Sıra değişti.')
 if(g.turn!==i)fail('Şu an sıra sende değil.')
 if(type==='pass'){
  if(u.drawn==null)fail('Önce kart çek.')
  u.drawn=null;note(g,{i,text:'Pas geçti.'});g.turn=after(g,i)
 }else if(type==='draw'){
  if(u.drawn!=null)fail('Çektiğin kartı oyna veya pas geç.')
  u.open=null;const [c]=take(g,i,1)
  if(c!=null&&fits(u,c)){u.drawn=c;note(g,{i,text:'Kart çekti.'})}
  else{note(g,{i,text:c==null?'Deste boş, pas geçti.':'Kart çekti, pas geçti.'});g.turn=after(g,i)}
 }else{
  const id=a.id;if(!hand.includes(id))fail('Bu kart elinde yok.')
  if(!playable(u,id))fail(u.drawn!=null?'Yalnızca çektiğin kartı oynayabilirsin.':'Bu kart uymuyor.')
  const [c,v]=face(id);if(c===4&&![0,1,2,3].includes(a.color))fail('Bir renk seç.')
  hand.splice(hand.indexOf(id),1);u.pile.push(id);u.color=c===4?a.color:c;u.drawn=null
  u.open=hand.length===1&&!u.said[i]?i:null
  let text=cardName(id)+(c===4?' → '+colorNames[u.color]:'')
  if(!hand.length){g.people[i].score++;g.phase='done';g.winner=i;note(g,{i,text})}
  else{
   if(v===11)u.dir*=-1
   let to=after(g,i)
   if(v===12||v===14){take(g,to,v===12?2:4);text+=' · '+g.people[to].name+' '+(v===12?2:4)+' kart çekti'}
   if(v===10||v===12||v===14||v===11&&order(g).length===2){if(v===10||v===11)text+=' · '+g.people[to].name+' atlandı';to=after(g,to)}
   g.turn=to;note(g,{i,text})
  }
 }
 g.step++
}
export function botMove(g,i){ // elinde en çok olan renge oynar, +4'ü sona saklar
 const u=g.uno,hand=u.hands[i],can=hand.filter(c=>playable(u,c)),count=c=>hand.filter(h=>face(h)[0]===c).length
 if(!can.length)return {type:u.drawn==null?'draw':'pass'}
 const threat=u.hands[after(g,i)].length<3,worth=c=>{const [k,v]=face(c);return v===14?(threat?60:-20):v===13?-10:count(k)*3+(v>9?(threat?25:4):v/10)}
 const id=can.sort((a,b)=>worth(b)-worth(a))[0]
 return {type:'card',id,color:[0,1,2,3].sort((a,b)=>count(b)-count(a))[0]}
}
