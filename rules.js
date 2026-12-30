import {cleanLook} from './kiyafet.js'
import {dealUno,joinUno,playUno,unoView,order} from './uno.js'
import {newWord,playParty,after} from './parti.js'
import {lobbyHide,startHide,playHide,leaveHide,running,role} from './sakla.js'
import {racing,startRace,playRace,endRace,leaveRace,setOf} from './parkur.js'
import {playFilm} from './film.js'
import {FUN,funOn,kind,funView,startFun,playFun,leaveFun,talk,spot as funSpot,inYard} from './eglence.js'
import {dealStars,shuffle,starQuestions} from './unluler.js'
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
 ['Kartımda boynuzum var mı?',10,16,22],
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
 ['Adım 5 harften uzun mu?',0,2,3,6,10,11,13,15,19],
 ['Böcek miyim?',20],
 ['Havlar mıyım?',18],
 ['Kanatlarım var mı?',6,11,19,20],
 ['Sütüm için yetiştirilir miyim?',16,21],
 ['Adımda “a” harfi var mı?',...ids.filter(i=>animals[i].toLocaleLowerCase('tr').includes('a'))],
 ['Adım sesli harfle mi bitiyor?',...ids.filter(i=>/[aeıioöuü]$/.test(animals[i]))]
]
export const namesFor=g=>g?.names??animals
export const questionsFor=g=>g?.qs??qs
function deal(g){
 if(g.mode==='celebs'){
  g.names=dealStars(g.names)
  g.qs=starQuestions(g.names)
 }else if(g.mode==='animals'){
  const order=shuffle(ids)
  g.names=order.map(i=>animals[i])
  g.qs=qs.map(([text,...matches])=>[text,...ids.filter(i=>matches.includes(order[i]))])
 }
}
export const answer=(q,id,g)=>questionsFor(g)[q].includes(id)?'Evet':'Hayır'
export const clean=(a,l=16)=>String(a||'').replace(/[<>\x00-\x1f\u202a-\u202e]/g,'').trim().slice(0,l)
export {angles,clear,inside,atTable} from './harita.js'
import {angles,clear,atTable,jailed,cage,place} from './harita.js'
import {follow,fresh,free} from './saka.js'
export const spawns=[[1.62,4.76],[-3.58,2.44],[3.32,-1.83],[-3.25,-1.1]]
export const colors=['#ef8c39','#92c74c','#69cbd8','#fc9d9b','#c79be8','#f4d35e','#8fd6a5','#e5738a','#8ea9f0','#d9a679','#b8c2cc','#e8e07a']
export const MAX=30 // odadaki kişi; masada 4 koltuk var, gerisi ayakta izler
export function roomState(mode='animals'){const g={mode,people:[null,null,null,null],host:0,phase:'lobby',turn:0,history:[],log:[],pending:null,step:0,round:1,winner:null,seq:0,items:null};if(mode==='celebs')deal(g);if(mode==='hide')g.hide=lobbyHide();return g}
export function enter(g,name,bot=false,slot=-1){
 let i=slot>=0?slot:g.people.indexOf(null)
 if(bot&&g.sid)for(i=MAX;g.people[i];)i++ // duraktaki botlar, gerçek kişilerin numarasını almaz
 else if(i<0)i=g.people.length
 while(g.people.length<i)g.people.push(null)
 if(i>=MAX&&!(bot&&g.sid))throw Error('Kulübe çok kalabalık. Biri çıkınca tekrar dene.')
 let [x,z]=spawns[i%4]
 for(let n=0;n<40&&i>3;n++){const u=x+Math.random()*2.4-1.2,v=z+Math.random()*2.4-1.2;if(clear(u,v)){x=u;z=v;break}}
 g.people[i]={name:clean(name)||'Misafir '+(i+1),x,z,yaw:Math.atan2(x,z),pitch:0,walk:false,sit:bot,seat:bot?1:null,bot,online:true,closed:[],score:0,emote:null,ready:false}
 if(racing(g)&&!bot){const p=g.people[i];p.x=10;p.z=AZ+2+Math.random()*3;p.yaw=Math.PI/2}
 if(funOn(g)&&!bot)funSpot(g,i,true)
 return i
}
export function active(g){return g.people.map((p,i)=>p?i:-1).filter(i=>i!==-1)}
export const players=g=>active(g).filter(i=>g.people[i].sit)
function sitDown(g,p){ // en yakın boş koltuk
 const free=[0,1,2,3].filter(k=>!g.people.some(q=>q?.sit&&q.seat===k)).sort((a,b)=>Math.hypot(p.x-Math.sin(angles[a])*2,p.z-Math.cos(angles[a])*2)-Math.hypot(p.x-Math.sin(angles[b])*2,p.z-Math.cos(angles[b])*2))
 if(!free.length)fail('Masa dolu. Biri kalkınca oturabilirsin.')
 p.sit=true;p.up=false;p.rest=-1;p.seat=free[0];p.walk=false;p.closed=[];p.ready=false
}
export function reset(g){
 const hid=g.mode==='hide',raced=!!g.race||!!g.fun
 if(g.race)endRace(g)
 delete g.fun
 if(g.mode==='celebs')deal(g)
 g.phase='lobby';g.pending=null;g.step++;g.round=1;g.winner=null;g.history=[];delete g.uno;delete g.party
 for(let p of g.people)if(p){p.sit=p.bot;p.up=false;if(!p.bot)p.seat=null;p.closed=[];p.ready=false;p.score=0;delete p.secret;delete p.prop}
 if(hid){fresh(g);g.hide=lobbyHide();for(const p of g.people)if(p&&!clear(p.x,p.z)){const q=place(p.x,p.z);if(q){[p.x,p.z]=q;p.epoch=(p.epoch||0)+1}}}else delete g.hide
 if(raced){fresh(g);g.people.forEach((p,k)=>{if(p){[p.x,p.z]=spawns[k%4];if(k>3){const q=place(p.x,p.z);if(q)[p.x,p.z]=q}p.epoch=(p.epoch||0)+1}})}
}
export function leave(g,i){
 const played=g.people[i]?.sit
 g.people[i]=null
 if(g.host===i)g.host=active(g).find(k=>!g.people[k].bot)??0
 if(running(g)){if(leaveHide(g,i))reset(g);return}
 if(racing(g)){if(leaveRace(g,i,enter))reset(g);return}
 if(funOn(g)){if(leaveFun(g,i))reset(g);return}
 if(g.phase!=='lobby'&&played)reset(g)
}
export function view(g,i){
 return {...g,wordsUsed:undefined,filmNo:undefined,now:Date.now(),you:i,...(g.uno?{uno:unoView(g,i)}:{}),...(g.hide?{hide:{...g.hide},history:g.history.slice()}:{}),...(g.fun?{fun:funView(g,i)}:{}),...(g.race?{race:JSON.parse(JSON.stringify(g.race))}:{}),people:g.people.map((p,n)=>{if(!p)return null
 const {secret,...copy}=p
 if(i!==n||g.phase==='done'||g.party?.found.includes(n))copy.secret=secret
 return copy})}
}
function start(g){
 if(g.mode==='animals'||g.mode==='celebs'&&(g.phase==='done'||!g.names))deal(g)
 const list=order(g),deck=ids.slice()
 g.turn=list[(g.round-1)%list.length];g.phase='play';g.people.forEach(q=>{if(q&&!q.sit)delete q.secret});g.pending=null;g.history=[];g.winner=null
 for(let i of list){
  let p=g.people[i]
  if(g.mode==='uno')delete p.secret;else if(g.mode==='party')p.secret=newWord(g);else p.secret=deck.splice(Math.floor(Math.random()*deck.length),1)[0]
  p.closed=[];p.ready=p.bot;p.up=false;p.rest=-1
 }
 if(g.mode==='uno')dealUno(g,list);else delete g.uno
 if(g.mode==='party')g.party={found:[]};else delete g.party
 g.step++
}
import {AZ,LANES} from './pist.js'
import {stops,stand} from './duraklar.js'
const fail=msg=>{throw Error(msg)}
function next(g){let l=order(g);return l[(l.indexOf(g.turn)+1)%l.length]}
function note(g,item){item.n=++g.notes||(g.notes=1);g.history.push(item);if(g.history.length>64)g.history.shift()}
export function apply(g,i,a){
 const p=g.people[i],id=a.id,type=a.type
 if(!p)fail('Oyuncu bulunamadı.')
 if(type==='chat'||type==='wave'){
  const text=type==='wave'?'El salladı!':clean(a.text,120)
  if(!text)return
  if(type==='chat'&&talk(g,i,text))return
  g.log.push({i,name:p.name,text,n:++g.seq});g.log=g.log.slice(-30)
  if(type==='wave')p.emote=g.seq
  return
 }
 if(type==='name'){p.name=clean(a.name)||p.name;return}
 if(type==='look'){p.look=cleanLook(a.look);return}
 if(type==='team'){p.team=a.team===0||a.team===1?a.team:null;return}
 if(type==='raceset'){g.raceSet={fmt:a.fmt===2?2:1,to:[3,5,10].includes(a.to)?a.to:3};return}
 if(type==='funset'){g.funSet={to:[3,5,7].includes(a.to)?a.to:3,laps:[1,2,3].includes(a.laps)?a.laps:2};return}
 if(type==='goto'){ // oyun listesinden yanına git
  if(g.sid)return
  if(jailed(p))fail('Kafestesin! Kapı yalnızca dışarıdan açılır.')
  free(g,i);if(p.sit){if(g.phase==='lobby'){p.sit=false;p.seat=null}else p.up=true}
  const q=stops[a.k]?stand(a.k,i):place(...spawns[i%4]);if(q){[p.x,p.z]=q;if(q[2]!=null)p.yaw=q[2]}
  p.epoch=(p.epoch||0)+1;return
 }
 if(type==='lobby'){if(i!==g.host&&!p.sit)fail(g.sid?'Oyunu başlatan kişi bitirebilir. Sen Çık ile ayrılabilirsin.':'Bitirmek için masada olmalısın.');reset(g);return}
 if(type==='film'){playFilm(g,i,a);return}
 if(type==='unstick'){
  if(role(g,i)==='seeker'&&g.hide.stage==='hide')return
  if(racing(g)){const l=g.race.lanes[i];p.x=l!=null?LANES[l]:10;p.z=l!=null?AZ-1.5:AZ+2;p.epoch=(p.epoch||0)+1;return}
  if(funOn(g)){if(!g.fun.alive.includes(i)&&g.fun.by!==i||g.fun.k==='bomb')funSpot(g,i);return}
  if(jailed(p)&&Date.now()-(p.jailAt||0)<60000)fail('Kafestesin! Arkadaşın açmazsa bir dakika sonra buradan çıkabilirsin.')
  p.jail=false;free(g,i);if(p.sit){if(g.phase==='lobby'){p.sit=false;p.seat=null}else p.up=true}[p.x,p.z]=spawns[i%4];p.epoch=(p.epoch||0)+1;return}
 if(type==='restart'){
  if(i!==g.host)fail('Her şeyi yalnızca oda sahibi sıfırlar.')
  reset(g);fresh(g);delete g.film;g.epoch=(g.epoch||0)+1
  g.people.forEach((q,k)=>{if(q){[q.x,q.z]=spawns[k%4];if(k>3){const a=k*2.4;for(let r=.3;r<3;r+=.2){const u=q.x+Math.sin(a)*r,v=q.z+Math.cos(a)*r;if(clear(u,v)){q.x=u;q.z=v;break}}}}});return
 }
 if(type==='boot'){
  if(i!==g.host||!g.people[id]||g.people[id].online)fail('Bu oyuncu çıkarılamaz.')
  leave(g,id);return
 }
 if(g.phase==='lobby'){
  if(type==='sit'){if(jailed(p))fail('Kafestesin! Kapı yalnızca dışarıdan açılır.');if(p.sit){p.sit=false;p.seat=null}else sitDown(g,p);return}
  if(type==='mode'){
   if(i!==g.host&&!p.sit)fail('Oyunu seçmek için masaya otur.')
   if(!['animals','celebs','uno','party','hide','race',...Object.keys(FUN)].includes(a.mode))fail('Geçersiz oyun modu.')
   if(g.mode!==a.mode){
    g.mode=a.mode;delete g.names;delete g.qs
    if(g.mode==='celebs')deal(g)
    if(g.mode==='hide')g.hide=lobbyHide();else delete g.hide
    g.step++
   }
   return
  }
  if(type==='start'){
   if(i!==g.host&&!p.sit)fail('Başlatmak için masaya otur.')
   if(FUN[g.mode]){if(g.people.filter(q=>q&&q.online).length<2)fail(FUN[g.mode]+' için en az iki kişi gerekli.');fresh(g);startFun(g,g.mode);return}
   if(g.mode==='race'){fresh(g);startRace(g,enter);return}
   if(g.mode==='hide'){
    if(g.people.filter(q=>q&&q.online).length<2)fail('Saklambaç için en az iki kişi gerekli.')
    g.round=1;for(const q of g.people)if(q)q.score=0
    startHide(g);return
   }
   if(players(g).length<2)fail('Masaya en az iki kişi oturmalı.')
   if(players(g).some(k=>!g.people[k].online))fail('Masadaki birinin bağlantısı koptu.')
   g.round=1;for(const q of g.people)if(q)q.score=0
   start(g);return
  }
  fail('Henüz oyun başlamadı.')
 }
 if(running(g)){playHide(g,i,a,note);return}
 if(racing(g)){playRace(g,i,a,enter);return}
 if(funOn(g)){playFun(g,i,a);return}
 if(type==='sit'){ // oyun sürerken: masadaki kalkıp dolaşır (eli durur), boş koltuğa oturan oyuna katılır
  if(p.sit){ // kafesten masaya dönülür (oyun kilitlenmesin), kalkınca yine kafese
   if(p.up&&jailed(p))p.jail=true
   p.up=!p.up;p.rest=-1
   if(p.up&&p.jail){p.jail=false;if(cage.shut){p.x=cage.x;p.z=cage.z;p.epoch=(p.epoch||0)+1}}
   return
  }
  if(jailed(p))fail('Kafestesin! Kapı yalnızca dışarıdan açılır.')
  sitDown(g,p);p.score=0
  if(g.mode==='uno'){if(g.phase==='play')joinUno(g,i)}
  else if(g.mode==='party'){if(g.phase==='play')p.secret=newWord(g)}
  else if(g.phase==='play'){const left=ids.filter(k=>!g.people.some(q=>q&&q.secret===k));p.secret=left[Math.floor(Math.random()*left.length)]}
  return
 }
 if(!p.sit)fail('Ayakta izliyorsun. Boş koltuk varsa oturup katılabilirsin.')
 if(g.phase==='done'){
  if(type!=='ready')return
  p.ready=true
  if(players(g).every(k=>g.people[k].ready)){
   if(g.mode!=='party'&&g.people[g.winner].score>=2){g.round=1;for(const q of g.people)if(q)q.score=0}else g.round++
   start(g)
  }
  return
 }
 if(g.mode==='uno'){playUno(g,i,a,note);return}
 if(g.mode==='party'){playParty(g,i,a,note);return}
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
 if(role(g,i)==='seeker'&&g.hide.stage==='hide')return
 if(kind(g)==='bomb'&&!inYard(a.x,a.z)||(kind(g)==='draw'||kind(g)==='sumo')&&!(a.z>290))return // oyun alanından çıkılmaz, eski yerden gelen haber sayılmaz
 const held=g.people.some(q=>q?.hold?.t==='p'&&g.people[q.hold.k]===p),still=atTable(p)||p.rest>=0||held
 if(!still&&Number.isFinite(a.x)&&Number.isFinite(a.z)&&clear(a.x,a.z)){p.x=a.x;p.z=a.z}
 p.walk=!!a.walk&&!still;p.run=p.walk&&!!a.run;p.low=!!a.low&&!still;if(!held)p.y=still?0:Math.max(0,Math.min(5,+a.y||0));p.pose=Number.isInteger(a.pose)&&a.pose>0&&a.pose<14?a.pose:0
 p.yaw=Math.max(-50,Math.min(50,+a.yaw||0))
 p.pitch=Math.max(-1,Math.min(1,+a.pitch||0));p.hover=ids.includes(a.hover)?a.hover:-1;follow(g,i)
}


