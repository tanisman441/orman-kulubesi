// Tokat ve fırlatma kuralları. Odayı açan tarayıcıda (ya da botla oynarken yerelde) çalışır, sonucu emit() ile herkese gider.
import {angles,clear,inside,atTable,eye,spot,rests,movers,hoop,dartboard} from './harita.js'
const {sin,cos,hypot,min,max}=Math
export const kinds=['Domates','Kurabiye','Ördek','Top','Elma','Terlik','Kozalak','Marşmelov','Yastık','Yastık','Kocaman top','Basket topu','Basket topu','Dart','Dart','Dart']
const home=[...[0,1,2,3].flatMap(k=>{const a=Math.PI/4+k*Math.PI/2;return [[1.16*sin(a),.86,1.16*cos(a)],[.74*sin(a),.86,.74*cos(a)]]}),[3.05,.15,1.9],[-2.75,.15,3.3],[-2.6,.24,-1.75],[12,.15,12.4],[11.4,.15,8.6],[12,.93,6.55],[12.2,.93,6.55],[12.4,.93,6.55]]
export const size=k=>k>12?.05:k>10?.15:k===10?.24:k>7?.17:.09
export const items=()=>home.map(([x,y,z])=>({x,y,z,by:-1,away:0}))
export const upgrade=g=>{if(!Array.isArray(g.items)||g.items.length!==home.length)g.items=items();if(g.tips?.length!==movers.length)g.tips=movers.map(()=>null);g.people.forEach((p,i)=>{if(!p)return;p.hurt||=0;if(p.sit&&p.seat==null)p.seat=i%4});return g}
export function drop(g,i){(g.items||[]).forEach((o,k)=>{if(o.by===i){[o.x,o.y,o.z]=home[k];o.by=-1;o.away=0}})}
const pack=g=>({hurt:g.people.map(p=>p?Math.round(p.hurt||0):0),items:g.items,tips:g.tips.map(t=>t&&t.a),rest:g.people.map(p=>p?p.rest??-1:-1),hoops:g.people.map(p=>p?.hoops||0),darts:g.people.map(p=>p?.darts||0)})

// Eşyanın uçuşu bir kez burada hesaplanır; herkes aynı yolu oynatır (saniyede 20 nokta).
function flight(g,i,k,d){
 const r=size(k),e=eye(g.people[i]),dt=1/120,path=[],hits=[],dart=k>12,ball=k===11||k===12,power=dart?15:ball?7.7:10,fall=dart?2.5:7.5;let win=null,stuck=false,knocked=null
 if(dart)d=d.map(v=>v+(Math.random()-.5)*.03)
 let x=e[0]+d[0]*.5,y=e[1]+d[1]*.5-.1,z=e[2]+d[2]*.5,vx=d[0]*power,vy=d[1]*power+(dart?.3:ball?.9:1.3),vz=d[2]*power,slow=0
 const note=n=>path.push(+x.toFixed(3),+y.toFixed(3),+z.toFixed(3))
 for(let n=0;n<600;n++){
  if(n%6===0)note()
  const px=x,pz=z,py=y
  vy-=fall*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt
  if(dart&&z<dartboard.z+.03&&pz>dartboard.z&&x>7){ // tahtaya saplanır
   const dx=x-dartboard.x,dy=y-dartboard.y,q=hypot(dx,dy)/dartboard.r
   if(q<1){const n=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5][Math.round(Math.atan2(dx,dy)/(Math.PI/10)+20)%20];win={game:'darts',n:q<.075?50:q<.16?25:q>.84?0:n*(q>.76?2:q>.48&&q<.56?3:1)};stuck=true;z=dartboard.z+.25;break}
  }
  if(!inside(x,pz,r,y)){x=px;vx*=-.5}
  if(!inside(x,z,r,y)){z=pz;vz*=-.5}
  if(k>9&&!dart&&x>14){ // pota ve çember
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
  if(y>4.4){y=py;vy=-Math.abs(vy)*.4}
  const c=hypot(x,z)
  if(c<1.74){
   if(y<.767+r&&py>=.72+r){y=.767+r;vy=vy<-.7?-vy*.42:0;vx*=.8;vz*=.8}
   else if(y<.767+r&&hypot(px,pz)>=1.74){x=px;z=pz;vx*=-.4;vz*=-.4}
   if(c<.27+r&&y<1.25&&hypot(px,pz)>=.27+r){x=px;z=pz;vx*=-.45;vz*=-.45}
  }else if(y<1.05&&c>2.9&&!clear(x,z)&&clear(px,pz)){x=px;z=pz;vx*=-.4;vz*=-.4}
  if(y<r){y=r;vy=vy<-.7?-vy*.42:0;vx*=.86;vz*=.86}
  g.people.forEach((p,j)=>{
   if(!p||j===i||hits.length)return
   const [hx,hz]=spot(p),hy=atTable(p)||p.rest>=0?1.47:(p.low?.85:1.21)+(p.y||0),q=hypot(x-hx,y-hy,z-hz)
   if(q<.45+r||(hypot(x-hx,z-hz)<.32+r&&y<hy&&y>.3+(p.y||0))){
    hits.push(j,+(n/120).toFixed(2))
    const l=hypot(x-hx,z-hz)||1;vx=(x-hx)/l*2.2;vz=(z-hz)/l*2.2;vy=1.8
   }
  })
  slow=hypot(vx,vy,vz)<.16?slow+1:0
  if(slow>20)break
 }
 if(!stuck&&hypot(x,z)>=1.74)y=r
 note();return {path,hits,end:[x,y,z],win,knocked}
}

export const acts=['slap','kiss','grab','throw','rest','knock']
export function play(g,i,a,emit){
 upgrade(g);const p=g.people[i],now=Date.now();if(!p)return
 if(a.type==='slap'){
  const o=g.people[a.id];if(!o||a.id===i||now-(p.slapAt||0)<330)return
  const [x,z]=spot(p),[u,v]=spot(o)
  if(!(atTable(p)&&atTable(o))&&hypot(x-u,z-v)>3)return
  p.slapAt=now;o.hurt=min(100,(o.hurt||0)+9);emit({type:'fx',kind:'slap',from:i,to:a.id,...pack(g)})
 }else if(a.type==='kiss'){
  const o=g.people[a.id];if(!o||a.id===i||now-(p.slapAt||0)<330)return
  const [x,z]=spot(p),[u,v]=spot(o)
  if(!(atTable(p)&&atTable(o))&&hypot(x-u,z-v)>3)return
  p.slapAt=now;o.hurt=max(0,(o.hurt||0)-14);emit({type:'fx',kind:'kiss',from:i,to:a.id,...pack(g)})
 }else if(a.type==='grab'){
  const o=g.items[a.id],e=eye(p)
  if(!o||o.by>=0||now<(o.free||0)||g.items.some(q=>q.by===i)||hypot(o.x-e[0],o.z-e[2])>(atTable(p)?4.2:2.6))return
  o.by=i;o.away=0;emit({type:'fx',kind:'grab',from:i,id:a.id,...pack(g)})
 }else if(a.type==='rest'){ // koltuk ve sandalyeler
  if(a.id===-1){p.rest=-1}
  else{const q=rests[a.id];if(!q||atTable(p)||g.people.some(o=>o&&o.rest===a.id)||q[4]!=null&&g.tips[q[4]]||hypot(q[0]-p.x,q[1]-p.z)>2.6)return;p.rest=a.id;p.walk=false;p.y=0;p.low=false}
  emit({type:'fx',kind:'rest',from:i,...pack(g)})
 }else if(a.type==='knock'){ // devir ya da kaldır
  const m=movers[a.id];if(!m||now-(p.knockAt||0)<300||hypot(m.x-p.x,m.z-p.z)>2.8)return
  p.knockAt=now;g.tips[a.id]=g.tips[a.id]?null:{a:Number.isFinite(a.a)?+a.a.toFixed(2):0,at:now};emit({type:'fx',kind:'knock',from:i,id:a.id,...pack(g)})
 }else if(a.type==='throw'){
  const k=g.items.findIndex(o=>o.by===i),d=Array.isArray(a.d)?a.d.slice(0,3).map(Number):[]
  const l=hypot(...d);if(k<0||d.length!==3||!Number.isFinite(l)||l<.01)return
  const f=flight(g,i,k,d.map(v=>v/l)),o=g.items[k]
  ;[o.x,o.y,o.z]=f.end.map(v=>+v.toFixed(3));o.by=-1;o.free=now+f.path.length/3*50;o.away=o.free+(k>10?9000:25000);if(f.win){p[f.win.game]=(p[f.win.game]||0)+f.win.n;f.win.total=p[f.win.game]}
  if(f.hits.length)g.people[f.hits[0]].hurt=min(100,(g.people[f.hits[0]].hurt||0)+6)
  emit({type:'fx',kind:'throw',from:i,id:k,path:f.path,hits:f.hits,win:f.win,knocked:f.knocked,...pack(g)})
 }
}
// Saniyede bir: morluk yavaşça geçer, ortada kalan eşya yerine döner.
export function tidy(g,emit){
 upgrade(g);let on=false;const now=Date.now()
 g.tips.forEach((q,j)=>{if(q&&now-q.at>40000){g.tips[j]=null;on=true}})
 for(const p of g.people)if(p?.hurt>0){p.hurt=max(0,p.hurt-1);on=true}
 g.items.forEach((o,k)=>{if(o.away&&o.by<0&&now>o.away){[o.x,o.y,o.z]=home[k];o.away=0;on=true}})
 if(on)emit({type:'fx',kind:'tick',...pack(g)})
}
