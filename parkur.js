// Ada Parkuru: iki takım, her sayıda 1'e 1 ya da 2'ye 2 yarış, sonunda atış. Boş yerleri bot doldurur.
import {AZ,LANES,stations,games,setTrack,build,toss,release,aimAt,botAt,botEnd} from './pist.js'
const {random,floor,min,max,PI,hypot}=Math
export const TEAMS=['Kırmızı','Mavi'],TCOL=['#e2503b','#3b8ac0'],LIMIT=150
export const racing=g=>g?.mode==='race'&&g.phase!=='lobby'&&!!g.race
export const setOf=g=>g.raceSet||{fmt:1,to:3}
export const need=g=>g.race.fmt===1?3:5
export const teamOf=(g,i)=>g.race?.teams.findIndex(t=>t.includes(i))??-1
export const runs=(g,i)=>racing(g)&&g.race.run.some(t=>t.includes(i))
export const sum=(g,t)=>g.race.run[t].reduce((n,i)=>n+(g.race.hits[i]||0),0)
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const event=(g,e)=>{const R=g.race;R.evs=[...(R.evs||[]),{...e,n:R.evn=(R.evn||0)+1}].slice(-8)}
const humans=g=>g.people.map((p,i)=>p&&p.online&&!p.bot?i:-1).filter(i=>i>=0)
const names=['Fındık','Ceviz','Kestane','Badem']
function fill(g,enter){ // oyuncuları takımlara dağıt, eksiği botla tamamla, fazlalık botu çıkar
 const R=g.race;R.teams=R.teams.map(t=>t.filter(i=>g.people[i]))
 for(const i of humans(g))if(teamOf(g,i)<0){const w=g.people[i].team,n=R.teams.map(t=>t.filter(k=>!g.people[k].bot).length);R.teams[w===0||w===1?w:n[1]<n[0]?1:0].push(i)}
 R.teams.forEach(t=>{
  while(t.length<R.fmt){const used=g.people.map(p=>p?.name),i=enter(g,names.find(n=>!used.includes(n))||'Bot',true);Object.assign(g.people[i],{sit:false,seat:null,racer:true});t.push(i)}
  for(let k=t.length-1;k>=0&&t.length>R.fmt;k--)if(g.people[t[k]].racer){g.people[t[k]]=null;t.splice(k,1)}
 })
}
export function startRace(g,enter){
 const {fmt,to}=setOf(g),old=g.race
 for(const p of g.people)if(p)Object.assign(p,{sit:false,up:false,seat:null,rest:-1,pose:0,walk:false,score:0,hold:null})
 g.race={fmt,to,teams:old?.teams||[[],[]],run:[[],[]],scores:[0,0],evn:old?.evn||0,round:0,hits:{},down:{},bots:{},lanes:{},order:[],game:floor(random()*4)}
 g.phase='play';g.round=1;g.winner=null;g.pending=null;g.history=[];nextRound(g,enter)
}
export function nextRound(g,enter,again=false){
 fill(g,enter);const R=g.race;if(!again)R.round++
 const n=R.round-1,flip=R.round%2===0
 R.run=R.teams.map(t=>Array.from({length:R.fmt},(_,k)=>t[(n*R.fmt+k)%t.length]))
 R.order=mix(stations.map((_,k)=>k)).slice(0,5);if(!again&&R.round>1)R.game=(R.game+1)%4
 R.seq=mix([0,1,2,3]).slice(0,3);R.hits={};R.down={};R.bots={};R.lanes={};R.won=-1
 R.run.forEach((t,w)=>t.forEach((i,k)=>{const side=flip?1-w:w;R.lanes[i]=R.fmt===1?1+side:side*2+k
  R.hits[i]=0;if(g.people[i].bot)R.bots[i]={t:R.order.map(q=>+(stations[q].t*(.95+random()*.5)+(random()<.18?2.4:0)+.3).toFixed(2)),next:0}}))
 R.stage='ready';R.t0=Date.now()+4500;R.ends=R.t0+LIMIT*1000;setTrack(R.order)
 let m=0;g.people.forEach((p,i)=>{if(!p)return;const l=R.lanes[i];if(l!=null){p.x=LANES[l];p.z=AZ-1.5}else{const s=m++;p.x=(s%2?1:-1)*(9.6+(s>>1)%3*1.1);p.z=AZ+2+floor(s/6)*1.4}
  p.y=0;p.yaw=PI;p.walk=p.low=false;p.pose=0;p.hover=-1;p.thrown=0;p.epoch=(p.epoch||0)+1})
 event(g,{k:'round'});g.step++
}
function point(g,w,late=false){
 const R=g.race;R.scores[w]++;R.won=w;R.late=late;R.stage=R.scores[w]>=R.to?'end':'point';R.ends=Date.now()+6000
 for(const i of R.run[w])if(g.people[i])g.people[i].score++
 if(R.stage==='end'){g.phase='done';R.champ=w}event(g,{k:R.stage,w});g.step++
}
function shoot(g,i,from,v){
 const R=g.race,E=build(R.order).E,down=R.down[i]||[],f=toss(R.game,R.lanes[i],E,from,v,down)
 if(f.hit>=0){R.hits[i]++;if(R.game===1){R.down[i]=[...down,f.hit];if(R.down[i].length===3)R.down[i]=[]}}
 event(g,{k:'toss',i,from,v,down,hit:f.hit,t:+f.t.toFixed(2)})
 const w=teamOf(g,i);if(sum(g,w)>=need(g))point(g,w)
}
export function tickRace(g,enter){ // yarım saniyede bir; değişen varsa true
 if(!racing(g))return false
 const R=g.race,now=Date.now();setTrack(R.order)
 if(R.stage==='ready'&&now>=R.t0){R.stage='run';event(g,{k:'go'});return true}
 if(R.stage==='run'){
  for(const k of Object.keys(R.bots)){const i=+k,b=R.bots[i];if(!g.people[i]||now<botEnd(R,i)||now<b.next)continue
   b.next=now+1700+random()*900;const q=botAt(R,i,now),from=[q.x+.2,1.7,q.z+.2],G=games[R.game],free=G.at.map((_,j)=>j).filter(j=>!(R.down[i]||[]).includes(j))
   shoot(g,i,from,aimAt(R.game,R.lanes[i],build(R.order).E,from,free[floor(random()*free.length)],random()<.42?0:(random()<.5?-1:1)*(.55+random()*.5)));return true}
  if(now>=R.ends){const v=[0,1].map(w=>sum(g,w)*1000+max(...R.run[w].map(i=>R.bots[i]?botAt(R,i,now).z:g.people[i]?.z||0)));point(g,v[1]>v[0]?1:0,true);return true}
 }
 if(R.stage==='point'&&now>=R.ends){g.round++;nextRound(g,enter);return true}
 return false
}
export function playRace(g,i,a,enter){
 const R=g.race,p=g.people[i],now=Date.now()
 if(a.type==='again'&&i===g.host&&R.stage==='end'){startRace(g,enter);return}
 if(a.type==='toss'&&R.stage==='run'&&runs(g,i)){
  const E=build(R.order).E,s=p.z-AZ,d=a.d
  if(s<E-.3||now-(p.thrown||0)<650||!Array.isArray(d)||d.length!==3||!d.every(Number.isFinite)||hypot(...d)<.1||!Number.isFinite(a.c))return
  p.thrown=now;shoot(g,i,[+p.x.toFixed(2),1.6,+(p.z+.2).toFixed(2)],release(d,max(0,min(1,a.c)),R.game))
 }
}
export function endRace(g){ // botlar gider
 g.people=g.people.map(p=>p?.racer?null:p);while(g.people.length>4&&!g.people.at(-1))g.people.pop();delete g.race
}
export function leaveRace(g,i,enter){ // g.people[i] artık yok; kimse kalmadıysa true
 if(!g.people.some(p=>p&&!p.bot))return true
 const ran=g.race.run.some(t=>t.includes(i));g.race.teams=g.race.teams.map(t=>t.filter(k=>k!==i))
 if(ran&&g.race.stage!=='end')nextRound(g,enter,true);return false
}
