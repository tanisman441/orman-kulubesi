// Eşya Saklambacı: ebe gözünü kapatır, saklananlar eşyaya dönüşür, ebe asayla patlatarak arar.
import {clear,doors,rooms,movers,place,inPool,cage,tramp,pedestal,rests,field,applyGone,applyMoved} from './harita.js'
import {fresh,WAND} from './saka.js'
const {random,floor,hypot,sin,cos,min,max,PI,abs}=Math
export const HIDE=30,COST=6,GAIN=20
// ad, yarıçap, boy, nerede (1 içeride, 2 dışarıda, 3 her yerde)
export const things=[['Fıçı',.34,.95,3],['Kasa',.33,.62,3],['Kova',.2,.42,3],['Çöp kutusu',.25,.72,3],['Mantar',.3,.62,2],['Bal kabağı',.3,.46,2],['Hediye',.27,.56,1],['Kitap yığını',.23,.5,1],['Tabure',.25,.55,1],['Vazo',.2,.75,1],['Odun yığını',.42,.55,3],['Bahçe cücesi',.22,.82,2],['Dünya küresi',.25,.78,1],['Davul',.3,.5,1],['Kaktüs',.23,.85,3],['Koli',.34,.48,3],['Oyuncak ayı',.26,.68,1],['Koni',.24,.68,3],['Güğüm',.21,.72,3],['Karpuz',.24,.4,3]]
export const nameOf=k=>k>99?{pot:'Saksı',lamp:'Lamba',chair:'Sandalye'}[movers[k-100]?.k]:things[k]?.[0]
export const bodyOf=k=>{if(k>99){const m=movers[k-100];return [m.k==='chair'?.4:max(.18,m.r),m.k==='pot'?m.s*(m.y?.9:.8)+.1:m.h-m.y]}return [things[k][1],things[k][2]]}
const areas=[[-6.6,6.6,-5.4,5.6,6,1],[-6.6,6.6,6.6,14.6,15,1],[7.4,16.6,6.6,14.6,15,1],[-13.6,-7.4,6.6,14.6,9,1],[-4.6,4.6,15.5,21.6,8,1],[-25.6,-17.4,17.4,25.6,9,1],[-16.4,16.4,16,39.5,52,2]]
export function layout(){ // her tur eşyaların yeri değişir
 const out=[]
 for(const [a,b,c,d,n,w] of areas){
  const pool=things.map((q,k)=>q[3]&w?k:-1).filter(k=>k>=0)
  for(let got=0,t=0;got<n&&t<n*60;t++){
   const k=pool[floor(random()*pool.length)],r=things[k][1];let x=a+random()*(b-a),z=c+random()*(d-c)
   if(random()<(w===1?.7:.35)){const q=.1+random()*.7;if(random()<.5)x=random()<.5?a+q:b-q;else z=random()<.5?c+q:d-q}
   if(w===2&&(inPool(x,z)||abs(x)<5.6&&z<22.6||x<-16.2&&z<26.6||hypot(x-tramp[0],z-tramp[1])<tramp[2]+.6||abs(x-cage.x)<1.9&&z>24&&z<29||abs(x-field.x)<1.8&&(z<26||z>37)))continue
   if(![[0,0],[r,0],[-r,0],[0,r],[0,-r]].every(([u,v])=>clear(x+u*.7,z+v*.7)))continue
   if(doors.some(q=>hypot(q[0]-x,q[1]-z)<1.6)||hypot(pedestal[0]-x,pedestal[1]-z)<1||rests.some(q=>hypot(q[0]-x,q[1]-z)<.75+r)||out.some(q=>hypot(q[1]-x,q[2]-z)<r+things[q[0]][1]+.62)||hypot(x-1.62,z-4.76)<1)continue
   out.push([k,+x.toFixed(2),+z.toFixed(2),+(random()*2*PI).toFixed(2)]);got++
  }
 }
 return out
}
export const lobbyHide=()=>({props:layout(),gone:[],hiders:[],found:[],seeker:-1,stage:''})
export const running=g=>g?.mode==='hide'&&g.phase!=='lobby'&&!!g.hide
export const role=(g,i)=>!running(g)?'':g.phase==='done'?'ghost':g.hide.seeker===i?'seeker':g.hide.hiders.includes(i)&&!g.hide.found.includes(i)?'hider':'ghost'
export const alive=g=>g.hide.hiders.filter(i=>g.people[i]&&!g.hide.found.includes(i))
const event=(g,e)=>{g.hide.ev={...e,n:(g.hide.evn=(g.hide.evn||0)+1)}}
const free=(g,x,z)=>g.hide.props.every((q,j)=>g.hide.gone.includes(j)||hypot(q[1]-x,q[2]-z)>things[q[0]][1]+.45)
export function startHide(g,again=false){
 const who=g.people.map((p,i)=>p&&p.online?i:-1).filter(i=>i>=0),can=who.filter(i=>!g.people[i].bot),prev=again?g.hide?.seeker??-1:-1
 const seeker=prev<0?can[floor(random()*can.length)]:can.find(i=>i>prev)??can[0],evn=g.hide?.evn||0
 fresh(g);applyGone([]);applyMoved(g.moved)
 g.hide={...lobbyHide(),evn,seeker,hiders:who.filter(i=>i!==seeker),stage:'hide',ends:Date.now()+HIDE*1000,power:100};g.phase='play';g.winner=null;g.pending=null;g.history=[]
 let n=0;g.people.forEach((p,i)=>{if(!p)return
  Object.assign(p,{sit:false,up:false,seat:null,rest:-1,prop:null,whistles:0,walk:false,pose:0});delete p.secret;p.epoch=(p.epoch||0)+1
  if(i===seeker)[p.x,p.z]=[1.62,4.76];else{const a=n++*2.4;[p.x,p.z]=place(sin(a)*1.6,10.2+cos(a)*1.6,(x,z)=>free(g,x,z))||[0,10.2]}
  if(p.bot){ // eşyaların arasına karışır
   for(let t=0;t<200;t++){const q=g.hide.props[floor(random()*g.hide.props.length)],b=random()*7,l=1+random()*1.4,s=place(q[1]+sin(b)*l,q[2]+cos(b)*l,(x,z)=>free(g,x,z)&&!inPool(x,z));if(s&&g.people.every(o=>!o||o===p||hypot(o.x-s[0],o.z-s[1])>1.2)){[p.x,p.z]=s;p.prop=q[0];p.yaw=random()*6;break}}
  }
 })
 g.items[WAND].by=seeker;g.items[WAND].away=0;g.step++
}
function finish(g,seekerWon){
 const h=g.hide,left=alive(g);h.stage='done';h.won=seekerWon;h.ends=Date.now()+12000;g.phase='done'
 if(seekerWon){if(g.people[h.seeker])g.people[h.seeker].score+=2}else for(const i of left)g.people[i].score+=3
 for(const p of g.people)if(p)p.prop=null
 event(g,{k:'end',won:seekerWon});g.step++
}
const check=g=>{if(g.phase==='play'&&!alive(g).length)finish(g,true)}
export function tickHide(g){ // yarım saniyede bir; değişen varsa true
 if(!running(g))return false
 const h=g.hide,now=Date.now()
 if(h.stage==='hide'&&now>=h.ends){
  h.stage='seek';h.ends=now+min(300,110+30*h.hiders.length)*1000;h.next=now+25000
  for(const i of alive(g))g.people[i].prop??=h.props[floor(random()*h.props.length)][0]
  event(g,{k:'go'});g.step++;return true
 }
 if(h.stage==='seek'){
  if(now>=h.ends){finish(g,false);return true}
  if(now>=h.next){h.next=now+25000;event(g,{k:'whistle',who:alive(g)});return true}
 }
 if(h.stage==='done'&&now>=h.ends){
  if(g.people.filter(p=>p&&p.online).length<2)h.ends=now+5000;else{g.round++;startHide(g,true)}return true
 }
 return false
}
export function leaveHide(g,i){ // g.people[i] artık yok
 const h=g.hide;h.hiders=h.hiders.filter(k=>k!==i);h.found=h.found.filter(k=>k!==i);if(g.phase!=='play')return
 if(h.seeker===i){if(g.people.filter(p=>p&&p.online).length>1)startHide(g,true);else return true}else if(h.hiders.length)check(g);else return true
}
export function playHide(g,i,a,note){
 const p=g.people[i],h=g.hide,now=Date.now(),me=role(g,i)
 if(g.phase!=='play')return
 if(a.type==='become'&&me==='hider'){
  const k=a.k;if(!Number.isInteger(k)||!(k>=0&&k<things.length||k>99&&movers[k-100])||now-(p.changed||0)<(h.stage==='seek'?2500:250))return
  p.changed=now;p.prop=k;p.pose=0;event(g,{k:'become',i,at:[p.x,p.z]});return
 }
 if(a.type==='whistle'&&me==='hider'&&h.stage==='seek'){
  if(now-(p.whistled||0)<5000)return
  p.whistled=now;p.whistles=(p.whistles||0)+1;if(p.whistles<4)p.score++;event(g,{k:'whistle',who:[i]});return
 }
 if(a.type==='zap'&&me==='seeker'&&h.stage==='seek'){
  const at=Array.isArray(a.at)&&a.at.length===3&&a.at.every(Number.isFinite)?a.at.map(v=>+max(-60,min(60,v)).toFixed(2)):null
  if(!at||now-(p.zapped||0)<550||hypot(at[0]-p.x,at[2]-p.z)>17)return
  p.zapped=now;const e={k:'zap',from:i,at,hit:''}
  if(a.t==='p'&&role(g,a.id)==='hider'){
   const o=g.people[a.id];if(hypot(o.x-p.x,o.z-p.z)>17)return
   e.hit='p';e.id=a.id;e.was=o.prop;o.prop=null;h.found.push(a.id);p.score++;h.power=min(100,h.power+GAIN);note(g,{i,text:o.name+(e.was!=null?' bir '+nameOf(e.was).toLocaleLowerCase('tr')+' olmuştu, buldu!':' yakalandı!')})
  }else if(a.t==='d'&&h.props[a.id]&&!h.gone.includes(a.id)){e.hit='d';e.was=h.props[a.id][0];h.gone.push(a.id);h.power-=COST}
  else if(a.t==='m'&&movers[a.id]&&!h.gone.includes(a.id+1000)){e.hit='m';e.was=a.id+100;h.gone.push(a.id+1000);h.power-=COST;applyGone(h.gone);applyMoved(g.moved)}
  event(g,e);if(h.power<=0){h.power=0;finish(g,false);h.tired=true}else check(g)
 }
}
