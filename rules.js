import {heroes,heroQs} from './kahraman.js'
export const animals='Kaplan Fil Tavşan Kurbağa Aslan Panda Civciv Tilki Domuz Koala Zürafa Penguen Ayı Timsah Kedi Maymun İnek Fare Köpek Baykuş Arı Koyun Geyik Balık'.split(' ')

export const ids=animals.map((a,i)=>i)
export const qs=[
 ['Memeli miyim?',0,1,2,4,5,7,8,9,10,12,14,15,16,17,18,21,22],
 ['Yumurtadan mı çıkarım?',3,6,11,13,19,20,23],
 ['Kuş muyum?',6,11,19],
 ['Uçabilir miyim?',19,20],
 ['Çiftlik hayvanı mıyım?',6,8,16,21],
 ['Kedigillerden miyim?',0,4,14],
 ['Yeşil miyim?',3,13],
 ['Gagam var mı?',6,11,19],
 ['Kartımda boynuzum var mı?',10,16,21,22],
 ['Kürkümde siyah beyaz desen var mı?',5,16],
 ['Uzun kulaklı mıyım?',2],
 ['Evde sık beslenen bir hayvan mıyım?',14,18,23],
 ['Suda mı yaşarım?',23],
 ['Kükreyebilir miyim?',0,4],
 ['Hortumum var mı?',1],
 ['Yelem var mı?',4],
 ['Keseli miyim?',9],
 ['Primat mıyım?',15],
 ['Uzun boyunlu muyum?',10],
 ['Köpekgillerden miyim?',7,18],
 ['Sürüngen miyim?',13],
 ['Kemirgen miyim?',17],
 ['Kış uykusuna yatan bir ayı mıyım?',12],
 ['Miyavlar mıyım?',14],
 ['Adım A ile mi başlıyor?',4,12,20],
 ['Adım K ile mi başlıyor?',0,3,9,14,18,21],
 ['Adımın içinde i harfi var mı?',1,6,7,13,14,16,22],
 ['Adım 5 harften uzun mu?',0,2,3,6,10,11,13,15,19]
]
export const namesFor=g=>g?.mode==='custom'?g.names:g?.mode==='heroes'?heroes:animals
export const questionsFor=g=>g?.mode==='custom'?g.qs:g?.mode==='heroes'?heroQs:qs
export const answer=(q,id,g)=>questionsFor(g)[q].includes(id)?'Evet':'Hayır'
export const clean=(a,l=16)=>String(a||'').replace(/[<>\x00-\x1f\u202a-\u202e]/g,'').trim().slice(0,l)
export const angles=[0,Math.PI,Math.PI/2,-Math.PI/2]
export const spawns=[[1.62,4.76],[-3.58,2.44],[3.32,-1.83],[-3.25,-1.1]]
export const colors=['#ef8c39','#92c74c','#69cbd8','#fc9d9b']
const solid=[[0,0,1.75],...[0,1,2,3].map(i=>[Math.sin(angles[i])*2,Math.cos(angles[i])*2,.54]),[-4.65,-.89,.61],[4.23,3.55,.62],[4.91,-2.03,.34],[2.29,4.9,.32],[-5.81,1.86,.32]]
export function clear(x,z){
 return Math.abs(x)<6.06&&Math.abs(z)<5.24&&!solid.some(([a,b,r])=>Math.hypot(x-a,z-b)<r+.245)&&
 !(x<-1.51&&z< -2.24)&&!(x>-.34&&z<-4.57)&&!(x>4.28&&z< -2.22)&&!(x>2.26&&z>3.92)&&!(x< -5&&z>-.46)&&!(Math.abs(x)>5.44&&(Math.abs(z)>1.15||x>0))
}
export function roomState(mode='animals'){return {mode,people:[null,null,null,null],host:0,phase:'lobby',turn:0,history:[],log:[],pending:null,step:0,round:1,winner:null,seq:0,items:null}}
export function enter(g,name,bot=false){
 const i=g.people.indexOf(null)
 if(i<0)throw Error('Masa dolu. Bu kulübe dört kişilik.')
 if(g.phase!=='lobby')throw Error('Masada bir oyun var. Tur bittikten sonra tekrar dene.')
 const [x,z]=spawns[i]
 g.people[i]={name:clean(name)||'Misafir '+(i+1),x,z,yaw:angles[i],pitch:0,walk:false,sit:bot,bot,online:true,closed:[],score:0,emote:null,ready:false}
 return i
}
export function active(g){return g.people.map((p,i)=>p?i:-1).filter(i=>i!==-1)}
export function reset(g){
 g.phase='lobby';g.pending=null;g.step++;g.round=1;g.winner=null;g.history=[]
 for(let p of g.people)if(p){p.sit=p.bot;p.closed=[];p.ready=false;p.score=0;delete p.secret}
}
export function leave(g,i){
 g.people[i]=null
 if(g.host===i)g.host=active(g).find(k=>!g.people[k].bot)??0
 if(g.phase!=='lobby')reset(g)
}
export function view(g,i){
 return {...g,you:i,people:g.people.map((p,n)=>{if(!p)return null
 const {secret,...copy}=p
 if(i!==n||g.phase==='done')copy.secret=secret
 return copy})}
}
function start(g){
 const list=active(g),deck=ids.slice()
 g.turn=list[(g.round-1)%list.length];g.phase='play';g.pending=null;g.history=[];g.winner=null
 for(let i of list){
  let p=g.people[i]
  p.secret=deck.splice(Math.floor(Math.random()*deck.length),1)[0]
  p.closed=[];p.ready=p.bot
 }
 g.step++
}
const fail=msg=>{throw Error(msg)}
function next(g){let l=active(g);return l[(l.indexOf(g.turn)+1)%l.length]}
function note(g,item){g.history.push(item);if(g.history.length>64)g.history.shift()}
export function apply(g,i,a){
 const p=g.people[i],id=a.id,type=a.type
 if(!p)fail('Oyuncu bulunamadı.')
 if(type==='chat'||type==='wave'){
  const text=type==='wave'?'El salladı!':clean(a.text,120)
  if(!text)return
  g.log.push({i,name:p.name,text,n:++g.seq});g.log=g.log.slice(-30)
  if(type==='wave')p.emote=g.seq
  return
 }
 if(type==='name'){p.name=clean(a.name)||p.name;return}
 if(type==='lobby'){if(i!==g.host)fail('Lobiye yalnızca oda sahibi dönebilir.');reset(g);return}
 if(type==='boot'){
  if(i!==g.host||!g.people[id]||g.people[id].online)fail('Bu oyuncu çıkarılamaz.')
  leave(g,id);return
 }
 if(g.phase==='lobby'){
  if(type==='sit'){p.sit=!p.sit;p.walk=false;return}
  if(type==='mode'){
   if(i!==g.host)fail('Desteyi oda sahibi seçer.')
   if(['heroes','animals'].includes(a.mode)&&g.mode!==a.mode){g.mode=a.mode;delete g.names;delete g.qs;g.step++}
   return
  }
  if(type==='start'){
   if(i!==g.host)fail('Oyunu oda sahibi başlatır.')
   if(active(g).length<2)fail('Bir arkadaşını davet et.')
   if(g.people.some(b=>b&&(!b.sit||!b.online)))fail('Herkesin masaya oturmasını bekle.')
   start(g);return
  }
  fail('Henüz oyun başlamadı.')
 }
 if(g.phase==='done'){
  if(type!=='ready')return
  p.ready=true
  if(g.people.every(b=>!b||b.ready)){
   if(g.people[g.winner].score>=2){g.round=1;for(const q of g.people)if(q)q.score=0}else g.round++
   start(g)
  }
  return
 }
 if(type==='flip'&&ids.includes(id)){
  p.closed=p.closed.filter(k=>k!==id);if(a.down)p.closed.push(id);return
 }
 if(g.step!==a.step)fail('Sıra değişti.')
 if(type==='reply'){
  if(g.pending?.to!==i||!['Evet','Hayır','Bilmiyorum'].includes(a.text))fail('Bu soru sana gelmedi.')
  note(g,{...g.pending,reply:a.text});g.turn=i;g.pending=null;g.step++;return
 }
 if(g.turn!==i||g.pending)fail('Şu an sıra sende değil.')
 const to=next(g)
 if(type==='pass'){note(g,{i,text:'Pas geçti.'});g.turn=to}
 else if(type==='ask'){
  const list=questionsFor(g),q=Number.isInteger(id)&&list[id]?id:null
  const text=q===null?clean(a.text,115):list[q][0]
  if(!text||q===null&&g.people[to].bot)fail('Listeden bir soru seç.')
  g.pending={i,q,text,to}
 }else if(type==='guess'&&ids.includes(id)){
  let ok=id===p.secret
  note(g,{i,text:'Tahmin · '+namesFor(g)[id],reply:ok?'Doğru':'Yanlış',guess:id})
  if(ok){p.score++;g.phase='done';g.winner=i}else{if(!p.closed.includes(id))p.closed.push(id);g.turn=to}
 }else fail('Geçersiz hamle.')
 g.step++
}
export function moving(g,i,a){
 const p=g.people[i]
 if(!p)return
 if(!p.sit&&Number.isFinite(a.x)&&Number.isFinite(a.z)&&clear(a.x,a.z)){p.x=a.x;p.z=a.z}
 p.walk=!!a.walk&&!p.sit
 p.yaw=Math.max(-50,Math.min(50,+a.yaw||0))
 p.pitch=Math.max(-1,Math.min(1,+a.pitch||0));p.hover=ids.includes(a.hover)?a.hover:-1
}


