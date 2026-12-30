// Tokat ve fırlatma kuralları. Odayı açan tarayıcıda (ya da botla oynarken yerelde) çalışır, sonucu emit() ile herkese gider.
import {clear,inside,outside,atTable,eye,spot,rests,movers,hoop,dartboard,ground,level,field,pedestal,doors,carry,place,applyMoved,cage,inCage,jailed,applyCage,offBars} from './harita.js'
import {funOn,canTag,tag} from './eglence.js'
const {sin,cos,hypot,min,max,abs}=Math
export const kinds=['Domates','Kurabiye','Ördek','Top','Elma','Terlik','Kozalak','Marşmelov','Yastık','Yastık','Kocaman top','Basket topu','Basket topu','Dart','Dart','Dart','Futbol topu','Deniz topu','Sihirli asa']
export const WAND=18,isDart=k=>k>12&&k<16
const home=[...[0,1,2,3].flatMap(k=>{const a=Math.PI/4+k*Math.PI/2;return [[1.16*sin(a),.86,1.16*cos(a)],[.74*sin(a),.86,.74*cos(a)]]}),[3.05,.15,1.9],[-2.75,.15,3.3],[-2.6,.24,-1.75],[12,.15,12.4],[11.4,.15,8.6],[12,.93,6.55],[12.2,.93,6.55],[12.4,.93,6.55],[field.x,.15,31.5],[8.5,.1,30],[pedestal[0],1.3,pedestal[1]]]
export const size=k=>k===16?.15:k===17?.22:k===18?.1:k>12?.05:k>10?.15:k===10?.24:k>7?.17:.09
export const items=()=>home.map(([x,y,z])=>({x,y,z,by:-1,away:0}))
export const upgrade=g=>{if(!Array.isArray(g.items)||g.items.length!==home.length)g.items=items();if(g.tips?.length!==movers.length)g.tips=movers.map(()=>null);g.people.forEach((p,i)=>{if(!p)return;p.hurt||=0;p.face??=p.hurt;p.marks||=[];if(p.sit&&p.seat==null)p.seat=i%4});if(!g.moved){g.moved={}}applyMoved(g.moved);applyCage(g.cage);return g}
const rolling=new WeakMap(),paths=g=>{if(!rolling.has(g))rolling.set(g,new Map());return rolling.get(g)}
function now3(g,k){const o=g.items[k],f=paths(g).get(k);if(!f)return [o.x,o.y,o.z];const n=min(f.path.length/3-1,Math.floor((Date.now()-f.t)/50));return f.path.slice(n*3,n*3+3)}
const heldBy=(g,t,k)=>g.people.findIndex(p=>p?.hold&&p.hold.t===t&&p.hold.k===k)
export function drop(g,i){if(g.people[i]?.hold)settle(g,i);const h=heldBy(g,'p',i);if(h>=0)g.people[h].hold=null;(g.items||[]).forEach((o,k)=>{if(o.by===i){[o.x,o.y,o.z]=home[k];o.by=-1;o.away=0}})}
const pack=g=>({hurt:g.people.map(p=>p?Math.round(p.hurt||0):0),items:g.items,tips:g.tips.map(t=>t&&t.a),rest:g.people.map(p=>p?p.rest??-1:-1),hoops:g.people.map(p=>p?.hoops||0),darts:g.people.map(p=>p?.darts||0),goals:g.people.map(p=>p?.goals||0),face:g.people.map(p=>p?Math.round(p.face||0):0),marks:g.people.map(p=>p?p.marks||[]:[]),hold:g.people.map(p=>p?.hold||null),tab:g.people.map(p=>p?[!!p.sit,!!p.up,p.seat??null]:null),moved:g.moved,cage:!!g.cage})

// Eşyanın uçuşu bir kez burada hesaplanır; herkes aynı yolu oynatır (saniyede 20 nokta).
function flight(g,i,k,d,go){ // go: elden değil, verilen yerden ve hızla başlar
 const r=size(k),e=eye(g.people[i]),dt=1/120,path=[],hits=[],dart=isDart(k),bouncy=k===16||k===17,ball=k===11||k===12,power=dart?15:ball?7.7:10,fall=dart?2.5:k===17?3.4:7.5;let win=null,stuck=false,knocked=null
 if(dart)d=d.map(v=>v+(Math.random()-.5)*.03)
 let x=e[0]+d[0]*.5,y=e[1]+d[1]*.5-.1,z=e[2]+d[2]*.5,vx=d[0]*power,vy=d[1]*power+(dart?.3:ball?.9:1.3),vz=d[2]*power,slow=0
 if(go)[x,y,z,vx,vy,vz]=go;const soft=go&&hypot(vx,vz)<5.2
 const note=n=>path.push(+x.toFixed(3),+y.toFixed(3),+z.toFixed(3))
 for(let n=0;n<600;n++){
  if(n%6===0)note()
  const px=x,pz=z,py=y
  vy-=fall*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt
  if(dart&&z<dartboard.z+.03&&pz>dartboard.z&&x>7){ // tahtaya saplanır
   const dx=x-dartboard.x,dy=y-dartboard.y,q=hypot(dx,dy)/dartboard.r
   if(q<1){const n=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5][Math.round(Math.atan2(dx,dy)/(Math.PI/10)+20)%20];win={game:'darts',n:q<.075?50:q<.16?25:q>.84?0:n*(q>.76?2:q>.48&&q<.56?3:1)};stuck=true;z=dartboard.z+.25;break}
  }
  if(bouncy&&!win&&abs(x-field.x)<field.w&&y<field.h&&(pz>field.a&&z<=field.a||pz<field.b&&z>=field.b)){win={game:'goals',n:1};vx*=.1;vz*=.12}
  if(!inside(x,pz,r,y)){x=px;vx*=-.5}
  if(!inside(x,z,r,y)){z=pz;vz*=-.5}
  if(k>9&&!dart&&x>14&&z<15){ // pota ve çember
   if(x+r>16.52&&px+r<=16.53&&y>2.6&&y<3.75&&Math.abs(z-hoop.z)<.75+r*.5){x=px;vx*=-.45}
   const cx=x-hoop.x,cz=z-hoop.z,l=hypot(cx,cz)||1e-6
   if(ball&&vy<0&&l<.55&&y>hoop.y&&y<hoop.y+.7){x-=cx*dt*5;z-=cz*dt*5}
   if(ball&&!win&&py>hoop.y&&y<=hoop.y&&l<.26){win={game:'hoops',n:hypot(e[0]-hoop.x,e[2]-hoop.z)>4.55?3:2};vx*=.15;vz*=.15}
   const nx=cx-cx/l*hoop.r,ny=y-hoop.y,nz=cz-cz/l*hoop.r,q=hypot(nx,ny,nz)
   if(!win&&q<r+.01&&q>0){const s=(vx*nx+vy*ny+vz*nz)/q;if(s<0){vx-=1.5*s*nx/q;vy-=1.5*s*ny/q;vz-=1.5*s*nz/q}}
  }
  if(!knocked&&y<2.2)movers.forEach((m,j)=>{ // çarptığı eşya devrilir
   if(!knocked&&!g.tips[j]&&hypot(x-m.x,z-m.z)<m.r*.8+r&&y>m.y&&y<m.h){knocked=[j,+(n/120).toFixed(2)];g.tips[j]={a:+Math.atan2(vx,vz).toFixed(2),at:Date.now()};vx*=.5;vz*=.5}
  })
  if(y>(outside(x,z)?12:4.4)){y=py;vy=-Math.abs(vy)*.4}
  const c=hypot(x,z)
  if(c<1.74){
   if(y<.767+r&&py>=.72+r){y=.767+r;vy=vy<-.7?-vy*.42:0;vx*=.8;vz*=.8}
   else if(y<.767+r&&hypot(px,pz)>=1.74){x=px;z=pz;vx*=-.4;vz*=-.4}
   if(c<.27+r&&y<1.25&&hypot(px,pz)>=.27+r){x=px;z=pz;vx*=-.45;vz*=-.45}
  }else if(y<1.05&&c>2.9&&!clear(x,z)&&clear(px,pz)){x=px;z=pz;vx*=-.4;vz*=-.4}
  const lo=level(x,z)+r;if(y<lo){y=lo;vy=vy<-.7?-vy*(bouncy?.62:.42):0;const f=bouncy?.993:.86;vx*=f;vz*=f}
  g.people.forEach((p,j)=>{
   if(!p||j===i||hits.length||soft)return
   const [hx,hz]=spot(p),hy=atTable(p)||p.rest>=0?1.47:(p.low?.85:1.21)+(p.y||0)+ground(hx,hz),q=hypot(x-hx,y-hy,z-hz)
   if(q<.45+r||(hypot(x-hx,z-hz)<.32+r&&y<hy&&y>.3+(p.y||0)+ground(hx,hz))){
    hits.push(j,+(n/120).toFixed(2))
    const l=hypot(x-hx,z-hz)||1;vx=(x-hx)/l*2.2;vz=(z-hz)/l*2.2;vy=1.8
   }
  })
  slow=hypot(vx,vy,vz)<.16?slow+1:0
  if(slow>20)break
 }
 if(!stuck&&hypot(x,z)>=1.74)y=level(x,z)+r
 note();return {path,hits,end:[x,y,z],win,knocked}
}

export const acts=['slap','kiss','grab','throw','rest','knock','kick','wand','cage']
function launch(g,i,k,f,quick){ // uçuşu eşyaya işler
 const o=g.items[k],now=Date.now();paths(g).set(k,{path:f.path,t:now})
 ;[o.x,o.y,o.z]=f.end.map(v=>+v.toFixed(3));o.by=-1;o.free=now+(quick?0:f.path.length/3*50);o.away=now+f.path.length/3*50+(k===16&&f.win?1500:k===WAND?60000:k>10?(k>15?40000:9000):25000)
 if(f.win){const p=g.people[i];p[f.win.game]=(p[f.win.game]||0)+f.win.n;f.win.total=p[f.win.game]}
 if(f.hits.length){const q=g.people[f.hits[0]];q.hurt=min(100,(q.hurt||0)+6);q.face=min(100,(q.face||0)+6)}
}
function settle(g,i,fling){ // asa bırakır
 const p=g.people[i],h=p.hold;p.hold=null;if(!h)return null
 const at=carry(p,h,h.t==='i'?size(h.k):0),away=(x,z)=>doors.every(d=>hypot(d[0]-x,d[1]-z)>1.25)&&g.people.every((q,j)=>!q||atTable(q)||hypot(q.x-x,q.z-z)>.75)&&movers.every((m,j)=>j===h.k||hypot(m.x-x,m.z-z)>.6)
 if(h.t==='p'){const o=g.people[h.k];if(!o||atTable(o))return null;if(!inCage(p.x,p.z))for(let n=1;n<=20;n++){const u=p.x+(at[0]-p.x)*n/20,v=p.z+(at[2]-p.z)*n/20;if(abs(u-cage.x)<.8&&abs(v-cage.z)<.8){at[0]=u;at[2]=v;break}} // kafese doğru bırakılan içine düşer
  const q=place(at[0],at[2])||[p.x,p.z];[o.x,o.z]=q;if(inCage(...q)&&!inCage(p.x,p.z)){q[0]=o.x=max(cage.x-.8,min(cage.x+.8,o.x));q[1]=o.z=max(cage.z-.8,min(cage.z+.8,o.z));g.cage=true;applyCage(true);shutIn(g)}return {t:'p',k:h.k,at:q}}
 if(h.t==='m'){const q=place(at[0],at[2],away);if(q)g.moved[h.k]=[...q,+(p.yaw||0).toFixed(2)];g.tips[h.k]=null;applyMoved(g.moved);return {t:'m',k:h.k}}
 const v=fling?11:0,c=cos(p.pitch||0),f=flight(g,i,h.k,[0,0,0],[...at,-sin(p.yaw)*c*v,sin(p.pitch||0)*v+(v?1.2:0),-cos(p.yaw)*c*v]);launch(g,i,h.k,f)
 return {t:'i',k:h.k,id:h.k,path:f.path,hits:f.hits,win:f.win,knocked:f.knocked}
}
export function play(g,i,a,emit){
 if((g.mode==='hide'||g.mode==='race')&&g.phase!=='lobby')return
 const pass=funOn(g);if(pass&&!(a.type==='slap'&&canTag(g,i,a.id)))return // saklambaçta el şakası yok, yerini belli eder
 upgrade(g);const p=g.people[i],now=Date.now();if(!p)return
 if(a.type==='slap'){
  const o=g.people[a.id];if(!o||a.id===i||now-(p.slapAt||0)<330)return
  const [x,z]=spot(p),[u,v]=spot(o)
  if(!(atTable(p)&&atTable(o))&&hypot(x-u,z-v)>3)return
  const part=Number.isInteger(a.part)&&a.part>=0&&a.part<6?a.part:0,pt=Array.isArray(a.pt)&&a.pt.length===3&&a.pt.every(Number.isFinite)?a.pt.map(v=>+max(-1,min(1,v)).toFixed(3)):null
  p.slapAt=now;o.hurt=min(100,(o.hurt||0)+9);if(!part)o.face=min(100,(o.face||0)+9);if(pt){o.marks.push([part,...pt]);if(o.marks.length>10)o.marks.shift()}
  emit({type:'fx',kind:'slap',from:i,to:a.id,part,pt,...pack(g)});if(pass)tag(g,i,a.id)
 }else if(a.type==='kiss'){
  const o=g.people[a.id];if(!o||a.id===i||now-(p.slapAt||0)<330)return
  const [x,z]=spot(p),[u,v]=spot(o)
  if(!(atTable(p)&&atTable(o))&&hypot(x-u,z-v)>3)return
  p.slapAt=now;o.hurt=max(0,(o.hurt||0)-14);o.face=max(0,(o.face||0)-14);o.marks.splice(0,o.hurt?2:99);emit({type:'fx',kind:'kiss',from:i,to:a.id,...pack(g)})
 }else if(a.type==='grab'){
  const o=g.items[a.id],e=eye(p)
  if(o&&heldBy(g,'i',a.id)>=0)return
  if(o&&o.by<0&&a.id>15&&paths(g).has(a.id))[o.x,o.y,o.z]=now3(g,a.id)
  if(!o||o.by>=0||now<(o.free||0)||g.items.some(q=>q.by===i)||hypot(o.x-e[0],o.z-e[2])>(atTable(p)?4.2:2.6))return
  o.by=i;o.away=0;paths(g).delete(a.id);emit({type:'fx',kind:'grab',from:i,id:a.id,...pack(g)})
 }else if(a.type==='rest'){ // koltuk ve sandalyeler
  if(a.id===-1){p.rest=-1}
  else{const q=rests[a.id];if(!q||jailed(p)||atTable(p)||g.people.some(o=>o&&o.rest===a.id)||q[4]!=null&&g.tips[q[4]]||hypot(q[0]-p.x,q[1]-p.z)>2.6)return;p.rest=a.id;p.walk=false;p.y=0;p.low=false}
  emit({type:'fx',kind:'rest',from:i,...pack(g)})
 }else if(a.type==='knock'){ // devir ya da kaldır
  const m=movers[a.id];if(!m||heldBy(g,'m',a.id)>=0||now-(p.knockAt||0)<300||hypot(m.x-p.x,m.z-p.z)>2.8)return
  p.knockAt=now;g.tips[a.id]=g.tips[a.id]?null:{a:Number.isFinite(a.a)?+a.a.toFixed(2):0,at:now};emit({type:'fx',kind:'knock',from:i,id:a.id,...pack(g)})
 }else if(a.type==='throw'){
  const k=g.items.findIndex(o=>o.by===i),d=Array.isArray(a.d)?a.d.slice(0,3).map(Number):[]
  const l=hypot(...d);if(k<0||d.length!==3||!Number.isFinite(l)||l<.01)return
  if(k===WAND&&p.hold)settle(g,i)
  const f=flight(g,i,k,d.map(v=>v/l));launch(g,i,k,f,k===16||k===17)
  emit({type:'fx',kind:'throw',from:i,id:k,path:f.path,hits:f.hits,win:f.win,knocked:f.knocked,...pack(g)})
 }else if(a.type==='kick'){ // futbol ya da deniz topu: a.a yön, a.p 0 sürme, 1 koşarak, 2 şut
  const k=a.id,o=g.items[k];if(k!==16&&k!==17||!o||o.by>=0||heldBy(g,'i',k)>=0||atTable(p)||!Number.isFinite(a.a)||now-(p.kickAt||0)<170)return
  const at=now3(g,k);if(hypot(at[0]-p.x,at[2]-p.z)>2.1)return
  p.kickAt=now;const s=[3.1,5.6,10.5][a.p]||3.1,up=[.3,1.1,3.1][a.p]||.3,f=flight(g,i,k,[0,0,0],[at[0],max(at[1],level(at[0],at[2])+size(k)),at[2],sin(a.a)*s,up,cos(a.a)*s])
  launch(g,i,k,f,true);emit({type:'fx',kind:'throw',kick:true,from:i,id:k,path:f.path,hits:f.hits,win:f.win,knocked:f.knocked,...pack(g)})
 }else if(a.type==='cage'){ // kapıyı yalnızca dışarıdaki açıp kapatır
  if(atTable(p)||inCage(p.x,p.z)||now-(p.knockAt||0)<400||hypot(p.x-cage.x,p.z-cage.z)>3.2||heldBy(g,'p',i)>=0)return
  p.knockAt=now;g.cage=!g.cage;applyCage(g.cage)
  if(g.cage)shutIn(g)
  emit({type:'fx',kind:'cage',from:i,...pack(g)})
 }else if(a.type==='wand'){
  if(a.off){if(!p.hold)return;const r=settle(g,i,!!a.fling);emit({type:'fx',kind:'drop',from:i,...r,...pack(g)});return}
  if(Number.isFinite(a.d)&&p.hold){p.hold.d=max(1.5,min(8,a.d));emit({type:'fx',kind:'tick',...pack(g)});return}
  const k=a.k;if(g.items[WAND].by!==i||p.hold||atTable(p)||!Number.isInteger(k)||heldBy(g,a.t,k)>=0||heldBy(g,'p',i)>=0)return
  let q;if(a.t==='p'){const o=g.people[k];if(!o||k===i||jailed(o)||jailed(p))return;q=spot(o);if(hypot(q[0]-p.x,q[1]-p.z)>10)return
   if(o.hold)settle(g,k);[o.x,o.z]=q;o.rest=-1;o.walk=false;if(atTable(o)){if(g.phase==='lobby'){o.sit=false;o.seat=null}else o.up=true}}
  else if(a.t==='i'){const o=g.items[k];if(!o||k===WAND||o.by>=0)return;const v=now3(g,k);if(hypot(v[0]-p.x,v[2]-p.z)>10)return;[o.x,o.y,o.z]=v;o.away=0;paths(g).delete(k);q=[v[0],v[2]]}
  else if(a.t==='m'){const m=movers[k];if(!m||hypot(m.x-p.x,m.z-p.z)>10)return;q=[m.x,m.z];g.people.forEach(o=>{if(o&&o.rest>=0&&rests[o.rest][4]===k)o.rest=-1})}
  else return
  p.hold={t:a.t,k,at:now,d:max(1.8,min(7,hypot(q[0]-p.x,q[1]-p.z)))};follow(g,i);emit({type:'fx',kind:'wand',from:i,...pack(g)})
 }
}
export function fresh(g){ // her şey ilk haline
 g.items=items();g.tips=movers.map(()=>null);g.moved={};g.cage=false;applyCage(false);applyMoved(g.moved);paths(g).clear()
 for(const p of g.people)if(p)Object.assign(p,{hurt:0,face:0,marks:[],hold:null,rest:-1,y:0,pose:0,walk:false,low:false})
}
export function free(g,i){ // takılan kişi için: elindekini bırakır, onu tutan da bırakır
 const p=g.people[i],h=heldBy(g,'p',i);if(h>=0)g.people[h].hold=null;if(p.hold)settle(g,i);p.rest=-1;p.y=0;p.pose=0;p.walk=p.low=false
}
function shutIn(g){for(const q of g.people)if(q&&!atTable(q)&&!(q.rest>=0)){[q.x,q.z]=offBars(q.x,q.z);if(jailed(q))q.jailAt=Date.now()}}
export function follow(g,i){ // tutanın her hareketinde tutulan da taşınır
 const p=g.people[i],h=p?.hold;if(!h)return
 const at=carry(p,h,h.t==='i'?size(h.k):0)
 if(h.t==='p'){const o=g.people[h.k];if(!o||atTable(o)){p.hold=null;return}o.x=at[0];o.z=at[2];o.y=max(0,at[1]-ground(at[0],at[2]))}
 if(h.t==='i')[g.items[h.k].x,g.items[h.k].y,g.items[h.k].z]=at
}
// Saniyede bir: morluk yavaşça geçer, ortada kalan eşya yerine döner.
export function tidy(g,emit){
 upgrade(g);let on=false;const now=Date.now()
 g.tips.forEach((q,j)=>{if(q&&now-q.at>40000){g.tips[j]=null;on=true}})
 g.people.forEach((p,i)=>{if(p?.hold?.t==='p'&&now-p.hold.at>60000||p?.hold&&g.items[WAND].by!==i){const r=settle(g,i);emit({type:'fx',kind:'drop',from:i,...r,...pack(g)})}})
 for(const p of g.people)if(p?.hurt>0){p.hurt=max(0,p.hurt-1);p.face=max(0,(p.face||0)-1);p.marks.splice(0,max(0,p.marks.length-Math.ceil(p.hurt/9)));on=true}
 g.items.forEach((o,k)=>{if(o.away&&o.by<0&&now>o.away){[o.x,o.y,o.z]=home[k];o.away=0;paths(g).delete(k);on=true}})
 if(on)emit({type:'fx',kind:'tick',...pack(g)})
}
