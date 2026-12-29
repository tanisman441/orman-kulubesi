// Tokat ve fırlatma kuralları. Odayı açan tarayıcıda (ya da botla oynarken yerelde) çalışır, sonucu emit() ile herkese gider.
import {angles,clear} from './rules.js'
const {sin,cos,hypot,min,max}=Math
export const kinds=['Domates','Kurabiye','Ördek','Top','Elma','Terlik','Kozalak','Marşmelov','Yastık','Yastık','Kocaman top']
const home=[...[0,1,2,3].flatMap(k=>{const a=Math.PI/4+k*Math.PI/2;return [[1.16*sin(a),.86,1.16*cos(a)],[.74*sin(a),.86,.74*cos(a)]]}),[3.05,.15,1.9],[-2.75,.15,3.3],[-2.6,.24,-1.75]]
export const size=k=>k===10?.24:k>7?.17:.09
export const items=()=>home.map(([x,y,z])=>({x,y,z,by:-1,away:0}))
export const upgrade=g=>{if(!Array.isArray(g.items)||g.items.length!==home.length)g.items=items();g.people.forEach((p,i)=>{if(!p)return;p.hurt||=0;if(p.sit&&p.seat==null)p.seat=i%4});return g}
export const eye=(p,i)=>p.sit?[sin(angles[p.seat])*2.62,1.62,cos(angles[p.seat])*2.62]:[p.x,(p.low?1.1:1.74)+(p.y||0),p.z]
export const spot=(p,i)=>p.sit?[sin(angles[p.seat])*1.965,cos(angles[p.seat])*1.965]:[p.x,p.z]
export function drop(g,i){(g.items||[]).forEach((o,k)=>{if(o.by===i){[o.x,o.y,o.z]=home[k];o.by=-1;o.away=0}})}
const pack=g=>({hurt:g.people.map(p=>p?Math.round(p.hurt||0):0),items:g.items})

// Eşyanın uçuşu bir kez burada hesaplanır; herkes aynı yolu oynatır (saniyede 20 nokta).
function flight(g,i,k,d){
 const r=size(k),e=eye(g.people[i],i),dt=1/120,path=[],hits=[]
 let x=e[0]+d[0]*.5,y=e[1]+d[1]*.5-.1,z=e[2]+d[2]*.5,vx=d[0]*10,vy=d[1]*10+1.3,vz=d[2]*10,slow=0
 const note=n=>path.push(+x.toFixed(3),+y.toFixed(3),+z.toFixed(3))
 for(let n=0;n<600;n++){
  if(n%6===0)note()
  const px=x,pz=z,py=y
  vy-=7.5*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt
  if(Math.abs(x)>6.75-r){x=px;vx*=-.5}
  if(Math.abs(z)>5.75-r){z=pz;vz*=-.5}
  if(y>4.2){y=py;vy=-Math.abs(vy)*.4}
  const c=hypot(x,z)
  if(c<1.74){
   if(y<.767+r&&py>=.72+r){y=.767+r;vy=vy<-.7?-vy*.42:0;vx*=.8;vz*=.8}
   else if(y<.767+r&&hypot(px,pz)>=1.74){x=px;z=pz;vx*=-.4;vz*=-.4}
   if(c<.27+r&&y<1.25&&hypot(px,pz)>=.27+r){x=px;z=pz;vx*=-.45;vz*=-.45}
  }else if(y<1.05&&c>2.9&&!clear(x,z)&&clear(px,pz)){x=px;z=pz;vx*=-.4;vz*=-.4}
  if(y<r){y=r;vy=vy<-.7?-vy*.42:0;vx*=.86;vz*=.86}
  g.people.forEach((p,j)=>{
   if(!p||j===i||hits.length)return
   const [hx,hz]=spot(p,j),hy=p.sit?1.47:(p.low?.85:1.21)+(p.y||0),q=hypot(x-hx,y-hy,z-hz)
   if(q<.45+r||(hypot(x-hx,z-hz)<.32+r&&y<hy&&y>.3+(p.sit?0:p.y||0))){
    hits.push(j,+(n/120).toFixed(2))
    const l=hypot(x-hx,z-hz)||1;vx=(x-hx)/l*2.2;vz=(z-hz)/l*2.2;vy=1.8
   }
  })
  slow=hypot(vx,vy,vz)<.16?slow+1:0
  if(slow>20)break
 }
 if(hypot(x,z)>=1.74)y=r
 note();return {path,hits,end:[x,y,z]}
}

export const acts=['slap','kiss','grab','throw']
export function play(g,i,a,emit){
 upgrade(g);const p=g.people[i],now=Date.now();if(!p)return
 if(a.type==='slap'){
  const o=g.people[a.id];if(!o||a.id===i||now-(p.slapAt||0)<330)return
  const [x,z]=spot(p,i),[u,v]=spot(o,a.id)
  if(!(p.sit&&o.sit)&&hypot(x-u,z-v)>3)return
  p.slapAt=now;o.hurt=min(100,(o.hurt||0)+9);emit({type:'fx',kind:'slap',from:i,to:a.id,...pack(g)})
 }else if(a.type==='kiss'){
  const o=g.people[a.id];if(!o||a.id===i||now-(p.slapAt||0)<330)return
  const [x,z]=spot(p,i),[u,v]=spot(o,a.id)
  if(!(p.sit&&o.sit)&&hypot(x-u,z-v)>3)return
  p.slapAt=now;o.hurt=max(0,(o.hurt||0)-14);emit({type:'fx',kind:'kiss',from:i,to:a.id,...pack(g)})
 }else if(a.type==='grab'){
  const o=g.items[a.id],e=eye(p,i)
  if(!o||o.by>=0||now<(o.free||0)||g.items.some(q=>q.by===i)||hypot(o.x-e[0],o.z-e[2])>(p.sit?4.2:2.6))return
  o.by=i;o.away=0;emit({type:'fx',kind:'grab',from:i,id:a.id,...pack(g)})
 }else if(a.type==='throw'){
  const k=g.items.findIndex(o=>o.by===i),d=Array.isArray(a.d)?a.d.slice(0,3).map(Number):[]
  const l=hypot(...d);if(k<0||d.length!==3||!Number.isFinite(l)||l<.01)return
  const f=flight(g,i,k,d.map(v=>v/l)),o=g.items[k]
  ;[o.x,o.y,o.z]=f.end.map(v=>+v.toFixed(3));o.by=-1;o.free=now+f.path.length/3*50;o.away=o.free+25000
  if(f.hits.length)g.people[f.hits[0]].hurt=min(100,(g.people[f.hits[0]].hurt||0)+6)
  emit({type:'fx',kind:'throw',from:i,id:k,path:f.path,hits:f.hits,...pack(g)})
 }
}
// Saniyede bir: morluk yavaşça geçer, ortada kalan eşya yerine döner.
export function tidy(g,emit){
 upgrade(g);let on=false;const now=Date.now()
 for(const p of g.people)if(p?.hurt>0){p.hurt=max(0,p.hurt-1);on=true}
 g.items.forEach((o,k)=>{if(o.away&&o.by<0&&now>o.away){[o.x,o.y,o.z]=home[k];o.away=0;on=true}})
 if(on)emit({type:'fx',kind:'tick',...pack(g)})
}
