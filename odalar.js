// Yan odalar (salon, oyun odası, mutfak, market) ve devrilebilen eşyalar.
import {T,PI,TAU,cos,sin,rnd,pick,tex,group,box,egg,cyl,ring,plane,ao,glow,light,batch,label} from './art.js'
import {movers,sofas,hoop,dartboard} from './harita.js'
import {pot,rug,painting,upholstered,shelf,windowWall,chair,fairy} from './room.js'
const oak='@#aa5a33',nut='@#70331e',pine='@#d79053',gold='#efac46',dark='@#482319',cream='#fff0c3'
export function lamp(s){cyl(s,nut,0,.93,0,.043,1.86);cyl(s,nut,0,.07,0,.29,.13);cyl(s,'!#ffbb58',0,1.87,0,.26,.52,.482);ring(s,gold,0,1.61,0,.48,.023);glow(s,0,1.625,.26,1.87,0xffad39,.33)}
export function wall(s,c,x,z,len,along,gap=0){ // gap: ortadaki kapı boşluğu
 const put=(u,w,y,h,col=c,t=.22)=>along?box(s,col,x,y,z+u,t,h,w):box(s,col,x+u,y,z,w,h,t)
 if(!gap){put(0,len,2.3,4.6);put(0,len,.14,.28,nut,.34);put(0,len,4.42,.2,nut,.36);return}
 for(const k of [-1,1]){const w=(len-gap)/2;put(k*(gap+w)/2,w,2.3,4.6);put(k*(gap+w)/2,w,.14,.28,nut,.34);put(k*(gap/2+.02),.17,1.4,2.8,oak,.4)}
 put(0,gap,3.7,1.8);put(0,gap+.36,2.85,.2,oak,.42)
}
export function doorway(s,c){wall(s,c,0,6,14,false,2)}
export function shell(s,x0,x1,z0,z1,floor){
 const w=x1-x0,d=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2
 if(floor==='fayans')for(let i=0;i<w;i++)for(let j=0;j<d;j++)box(s,(i+j)%2?'#f3e3c0':'#c8764f',x0+i+.5,-.068,z0+j+.5,.985,.136,.985,.008)
 else for(let j=0;j<d/.375;j++)for(let i=0;i<Math.ceil(w/2.4);i++){const l=w/Math.ceil(w/2.4);box(s,pick(floor),x0+l*(i+.5),-.068,z0+.1875+.375*j,l-.012,.136,.37,.006)}
 box(s,'@#ab724c',x,4.62,z,w,.18,d)
 for(let k=0;k<3;k++)box(s,nut,x,4.4,z0+d*(k+.5)/3,w,.3,.26,.019)
}
const wood=['@#a35b34','@#904627','@#a75532','@#ae6538','@#8d472b'],pale=['@#c98a55','@#bd7d49','@#d09660','@#c4854f']
function side(s,x,z){cyl(s,oak,x,.62,z,.632,.12);cyl(s,nut,x,.32,z,.112,.65,.176);cyl(s,nut,x,.051,z,.4,.09,.5)}
export function pendant(s,x,z,c='#255851'){cyl(s,dark,x,3.91,z,.016,1.06);cyl(s,c,x,3.37,z,.148,.33,.498);egg(s,'!#ffeca2',x,3.19,z,.136);glow(s,x,3.09,z,1.67,0xffdc76,.28)}
export function sign(s,text,x,y,z,a=0,w=1.5){const g=group(s,x,y,z,a);box(g,nut,0,0,0,w,.4,.07,.02);const map=tex(384,96,(c,W,H)=>{c.fillStyle='#8a4a2a';c.fillRect(0,0,W,H);c.fillStyle='#ffe6a3';c.font='bold 58px "Trebuchet MS",Arial';c.textAlign='center';c.fillText(text,W/2,68,W-24)});plane(g,new T.MeshStandardMaterial({map}),0,0,.04,w-.08,.33)}
export function annex(scene){
 { // salon
  const s=group(scene),c='#b9694c'
  shell(s,-7,7,6,15,wood)
  wall(s,c,-7,10.5,9,true,2);wall(s,c,7,10.5,9,true,2);wall(s,c,0,15,14,false,2)
  for(const x of [-7,7])box(s,c,x*.982,2.3,10.5,.03,.01,.01)
  rug(s,-4,12.6,4.6,3.3);rug(s,4,12.6,4.6,3.3);rug(s,0,8.3,2.3,3.4)
  sofas.slice(3,8).forEach(q=>upholstered(s,...q))
  side(s,-4,12.5);side(s,4,12.5)
  shelf(s,-5.3,6.5);shelf(s,-3.2,6.5)
  { // piyano
   const p=group(s,4.2,0,6.55);ao(p,0,0,.1,3,2)
   box(p,'#3a2030',0,.75,0,2.1,1.5,.62,.04);box(p,'#4d2c40',0,1.52,.02,2.2,.08,.72,.02);box(p,'#3a2030',0,.86,.42,2.1,.12,.42,.03)
   for(let i=0;i<24;i++)box(p,'#fff8ea',-.92+i*.08,.935,.46,.074,.03,.3);for(let i=0;i<24;i++)if([1,2,4,5,6].includes(i%7))box(p,'#20141c',-.96+i*.08,.96,.4,.045,.04,.18)
   box(p,cream,0,1.2,.33,.7,.42,.02);for(let k of [-1,1])cyl(p,gold,k*.8,1.63,.05,.05,.16,.07)
   cyl(p,nut,0,.27,1.05,.09,.54,.2);cyl(p,'#b43e25',0,.57,1.05,.34,.12)
  }
  for(const x of [-5,-2.6,2.6,5])painting(s,x,2.5,14.84,1.5,1.05,PI)
  painting(s,2.3,2.4,6.16,1.3,1);painting(s,5.7,2.6,6.16,1.1,.9);painting(s,-6.84,2.4,7.6,1.4,1,PI/2);painting(s,6.84,2.4,7.6,1.4,1,-PI/2);painting(s,-6.84,2.4,13.3,1.3,1,PI/2);painting(s,6.84,2.4,13.3,1.3,1,-PI/2)
  sign(s,'Mutfak',-6.8,3.25,10.5,PI/2);sign(s,'Oyun Odası',6.8,3.25,10.5,-PI/2,1.9);sign(s,'Market',0,3.25,14.8,PI);sign(s,'Kulübe',0,3.25,6.2)
  for(const x of [-4,0,4])pendant(s,x,10.4)
  for(const z of [7.6,10.6,13.6])fairy(s,[-6.6,4.05,z],[6.6,4.05,z],38)
  light(scene,0,3.3,10.6,0xffcf96,15,10);batch(s)
 }
 { // oyun odası
  const s=group(scene),c='#4f7f93'
  shell(s,7,17,6,15,pale);wall(s,c,12,6,10,false);wall(s,c,17,10.5,9,true);windowWall(group(s,12,0,15,PI),10,0,4.4,c)
  sofas.slice(8,10).forEach(q=>upholstered(s,...q))
  for(const k of [-1,1]){box(s,'#fff0c3',14.3,.012,10.5+k*1.6,3.9,.012,.06)}
  box(s,'#fff0c3',12.35,.012,10.5,.06,.012,3.2);const arc=new T.Mesh(new T.RingGeometry(4.5,4.56,60,1,PI/2+.42,PI-.84),new T.MeshStandardMaterial({color:'#fff0c3'}));arc.rotation.x=-PI/2;arc.position.set(16.1,.014,10.5);s.add(arc)
  const h=group(s,hoop.x,hoop.y,hoop.z) // pota
  box(h,'#fff8ea',.47,.45,0,.08,1.1,1.5,.02);for(const [y,z,b,d] of [[.45,.73,1.1,.06],[.45,-.73,1.1,.06],[.98,0,.06,1.5],[-.08,0,.06,1.5]])box(h,'#d5412a',.42,y,z,.03,b,d)
  for(const [y,z,b,d] of [[.62,0,.04,.56],[.2,0,.04,.56],[.41,.27,.45,.04],[.41,-.27,.45,.04]])box(h,'#d5412a',.42,y,z,.02,b,d)
  ring(h,'#ef6a2c',0,0,0,hoop.r,.022);box(h,'#ef6a2c',.37,0,0,.14,.05,.14);box(h,nut,.68,.45,0,.42,.16,.16)
  for(let i=0;i<14;i++){const a=i*TAU/14,b=a+TAU/14,p=[[hoop.r*cos(a),0,hoop.r*sin(a)],[.19*cos(b),-.4,.19*sin(b)]],q=[[hoop.r*cos(b),0,hoop.r*sin(b)],[.19*cos(a),-.4,.19*sin(a)]];for(const [u,v] of [p,q]){const m=box(h,'#fff8ea',(u[0]+v[0])/2,-.2,(u[2]+v[2])/2,.009,.42,.009);m.lookAt(0,0,0);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(v[0]-u[0],-.4,v[2]-u[2]).normalize())}}
  const D=group(s,dartboard.x,dartboard.y,dartboard.z),map=tex(512,512,g=>{ // dart tahtası
   const n=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],R=256;g.translate(256,256);g.fillStyle='#1d1512';g.beginPath();g.arc(0,0,R,0,TAU);g.fill()
   for(let i=0;i<20;i++)for(const [r0,r1,col] of [[0,.82,i%2?'#f1dfb4':'#2a1d18'],[.48,.56,i%2?'#3c8f55':'#c93a2c'],[.76,.84,i%2?'#3c8f55':'#c93a2c']]){const a=-PI/2+(i-.5)*TAU/20;g.fillStyle=col;g.beginPath();g.arc(0,0,R*r1,a,a+TAU/20);g.arc(0,0,R*r0,a+TAU/20,a,true);g.fill()}
   g.fillStyle='#3c8f55';g.beginPath();g.arc(0,0,R*.16,0,TAU);g.fill();g.fillStyle='#c93a2c';g.beginPath();g.arc(0,0,R*.075,0,TAU);g.fill()
   g.fillStyle='#fff0c3';g.font='bold 30px Arial';g.textAlign='center';g.textBaseline='middle';n.forEach((v,i)=>g.fillText(v,R*.92*sin(i*TAU/20),-R*.92*cos(i*TAU/20)))})
  box(D,'#5a3322',0,0,-.02,1.35,1.35,.05,.02);const face=new T.Mesh(new T.CircleGeometry(dartboard.r,48),new T.MeshStandardMaterial({map}));face.position.z=.012;D.add(face);ring(D,'#1d1512',0,0,0,dartboard.r,.02,false)
  box(s,'#d5412a',10.5,.012,8.7,1.3,.012,.07)
  box(s,oak,12.2,.86,6.5,.96,.08,.7,.02);for(const u of [-1,1])for(const v of [-1,1])box(s,nut,12.2+u*.4,.42,6.5+v*.27,.08,.84,.08)
  sign(s,'Dart',10.5,3,6.16);sign(s,'Basket',16.84,4.02,10.5,-PI/2)
  pendant(s,10,9.5,'#b43e25');pendant(s,13.5,11.5,'#b43e25');fairy(s,[7.3,4.05,7],[16.7,4.05,7],28);fairy(s,[7.3,4.05,13.6],[16.7,4.05,13.6],28)
  light(scene,12,3.3,10.3,0xffe0b0,16,10);batch(s)
 }
 { // mutfak
  const s=group(scene),c='#d9b25a'
  shell(s,-14,-7,6,15,'fayans');wall(s,c,-10.5,6,7,false);wall(s,c,-9,15,4,false,2);wall(s,c,-12.5,15,3,false);sign(s,'Bahçe',-9,3.25,14.8,PI,1.4);sign(s,'Mutfak',-9,3.25,15.2,0,1.5);windowWall(group(s,-14,0,10.5,PI/2),9,1.2,2.8,c)
  const k=group(s,-13.45,0,9.3,PI/2) // tezgah, ocak, lavabo
  box(k,'#3b7978',0,.44,0,5.7,.88,.86,.02);box(k,'@#c98a55',0,.93,.02,5.8,.1,.94,.02)
  for(let i=0;i<6;i++){box(k,'#4c9190',-2.38+i*.95,.45,.44,.84,.7,.04,.012);egg(k,gold,-2.08+i*.95,.6,.48,.035)}
  box(k,'#39302f',1.45,.985,0,.95,.02,.7);for(const x of [-1,1])for(const z of [-1,1])ring(k,'#e2553d',1.45+x*.23,1,z*.17,.1,.014)
  cyl(k,'#c0504a',1.68,1.14,.17,.17,.26);ring(k,'#c0504a',1.68,1.17,.17,.2,.018);cyl(k,'#e8e2d8',1.68,1.28,.17,.17,.02);egg(k,nut,1.68,1.32,.17,.03)
  box(k,'#cfd8d8',-.6,.985,0,.9,.02,.6);box(k,'#8fa0a0',-.6,.99,0,.76,.02,.46);cyl(k,'#cfd8d8',-.6,1.15,-.3,.025,.34);box(k,'#cfd8d8',-.6,1.32,-.2,.04,.04,.24)
  for(let i=0;i<4;i++)cyl(k,['#e6c498','#3c8a83','#ed984b','#9873a6'][i],-2.4+i*.27,1.09,.05,.09,.2,.075)
  egg(k,'#d99a4e',2.5,1.05,.1,.22,.1,.12)
  const f=group(s,-13.4,0,13.55,PI/2);box(f,'#e9efe6',0,1.05,0,1.1,2.1,1,.08);box(f,'#9fb4ad',0,1.38,.505,1,.012,.02);for(const y of [1.7,1.05])box(f,'#9fb4ad',.4,y,.54,.05,.36,.05,.01);box(f,'#e2503b',-.2,1.75,.51,.12,.12,.02)
  cyl(s,'@#c98a55',-10.4,.8,12.5,.95,.09,.95,48);cyl(s,nut,-10.4,.4,12.5,.12,.78,.2);cyl(s,nut,-10.4,.05,12.5,.42,.09,.52);ao(s,-10.4,0,12.5,3.4,3.4)
  for(let i=0;i<4;i++){const a=i*PI/2+PI/4;cyl(s,cream,-10.4+.62*sin(a),.855,12.5+.62*cos(a),.2,.02);egg(s,['#e2503b','#dfa63b','#8fbe3c','#c98a48'][i],-10.4+.62*sin(a),.9,12.5+.62*cos(a),.09,.06,.09)}
  for(const y of [2.1,2.75]){box(s,oak,-9.2,y,6.32,2.6,.07,.42,.01);for(let i=0;i<8;i++)cyl(s,pick(['#e6c498','#3c8a83','#ed984b','#c0504a']),-10.3+i*.31,y+.13,6.32,.09,.2,.08)}
  painting(s,-12.4,2.6,14.84,1.6,1.1,PI);painting(s,-7.16,2.4,13.3,1.2,.9,-PI/2)
  pendant(s,-10.4,12.4,'#b43e25');pendant(s,-11,8.6,'#b43e25');light(scene,-10.4,3.2,10.8,0xffdca8,14,9);batch(s)
 }
 { // market
  const s=group(scene),c='#8a6ba6'
  shell(s,-5,5,15,22,pale);wall(s,c,-5,18.5,7,true);wall(s,c,5,18.5,7,true);windowWall(group(s,0,0,22,PI),10,0,2.6,c)
  rug(s,0,17.9,4,3.6)
  for(const k of [-1,1]){ // askılar
   const a=group(s,k*4.45,0,18.5,-k*PI/2);box(a,oak,0,.06,0,2.9,.12,1,.02)
   for(const x of [-1.35,1.35])cyl(a,gold,x,.95,0,.035,1.9);const bar=cyl(a,gold,0,1.85,0,.03,2.75);bar.rotation.z=PI/2
   for(let i=0;i<9;i++){const q=group(a,-1.1+i*.275,1.36,0,PI/2+rnd()*.3-.15),col=['#d5412a','#3c8a83','#e2a03c','#7a5a9e','#8fbe3c','#e5738a','#4f7f93','#f4d35e','#2f3b52'][(i*2+(k+1))%9];box(q,col,0,0,0,.5,.72,.09,.04);for(const u of [-1,1])box(q,col,u*.29,.18,0,.16,.36,.085,.035).rotation.z=u*.35;box(q,gold,0,.42,0,.03,.14,.02)}
   const d=group(s,k*2.3,0,20.6);box(d,'#5c4376',0,.45,0,2.1,.9,.75,.03);box(d,pine,0,.94,0,2.2,.08,.85,.02) // tezgah
   for(let i=0;i<3;i++){const x=-.7+i*.7;cyl(d,cream,x,1.1,0,.03,.25,.09);const h=[['#2b2430',.16,.2,.17],['#d5412a',.03,.32,.19],['#f4c542',.17,.12,.19]][(i+(k>0?1:0))%3];cyl(d,h[0],x,1.24,0,.28,.02);cyl(d,h[0],x,1.24+h[2]/2,0,h[1],h[2],h[3])}
  }
  const m=group(s,0,0,21.2);box(m,gold,0,1.45,0,1.5,2.5,.08,.03);const glass=box(m,'#bfe0e4',0,1.45,.05,1.32,2.3,.02);glass.material=new T.MeshStandardMaterial({color:'#cfeaf0',roughness:.12,metalness:.35})
  sign(s,'Kıyafet Marketi',0,3.2,21.75,PI,2.4)
  pendant(s,-2.2,18,'#7a5a9e');pendant(s,2.2,18,'#7a5a9e');fairy(s,[-4.7,4.05,16.4],[4.7,4.05,16.4],26);fairy(s,[-4.7,4.05,20.4],[4.7,4.05,20.4],26)
  light(scene,0,3.3,18.4,0xffdfc0,14,8.5);batch(s)
 }
 // puan tablosu
 const c=document.createElement('canvas');c.width=640;c.height=420;const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const b=group(scene,14.5,2.35,6.17);box(b,nut,0,0,-.02,2.5,1.72,.07,.02);plane(b,new T.MeshStandardMaterial({map}),0,0,.03,2.35,1.55);let last=''
 return people=>{
  const row=k=>people.filter(p=>p&&p[k]>0).sort((a,b)=>b[k]-a[k]).slice(0,5).map(p=>[p.name,p[k]]),A=row('hoops'),B=row('darts'),key=JSON.stringify([A,B]);if(key===last)return;last=key
  const g=c.getContext('2d');g.fillStyle='#24382f';g.fillRect(0,0,640,420);g.fillStyle='#ffe6a3';g.font='bold 40px "Trebuchet MS",Arial';g.fillText('Basket',36,58);g.fillText('Dart',356,58);g.fillRect(318,24,3,370)
  g.font='30px "Trebuchet MS",Arial';for(const [L,x] of [[A,36],[B,356]]){if(!L.length){g.fillStyle='#ffffff88';g.fillText('İlk atışı yap!',x,118)}L.forEach(([n,v],i)=>{g.fillStyle='#fff';g.fillText(n,x,118+i*56,180);g.textAlign='right';g.fillText(v,x+246,118+i*56);g.textAlign='left'})}
  map.needsUpdate=true
 }
}
// Devrilen eşyalar: her biri kendi grubunda, taban kenarından devrilir.
export function knockables(scene){
 const list=movers.map(m=>{
  const o=group(scene,m.x,m.y,m.z),b=group(o,0,0,0,m.a||0)
  if(m.k==='pot')pot(b,0,0,0,m.s,!!m.c);if(m.k==='lamp')lamp(b);if(m.k==='chair'){ao(b,0,0,0,1.3,1.3);chair(b,m.c)}
  batch(b);const soft=[];b.traverse(q=>{if(q.material?.transparent)soft.push(q)})
  return {m,o,b,soft,fall:0,v:0,a:0,down:false,sx:0,sv:0}
 }),axis=new T.Vector3(),off=new T.Vector3()
 return {list,sway(x,z,k=1){for(const q of list)if(!q.down&&Math.hypot(x-q.m.x,z-q.m.z)<q.m.r+.62)q.sv+=k},
 update(tips,dt,t,wait,held){
  let moving=false
  list.forEach((q,i)=>{
   const a=tips?.[i],on=a!=null&&!(wait.get(i)>t);if(on&&!q.down){q.a=a;q.v=.8}
   q.down=on;const flat=q.m.y?1.25:q.m.k==='chair'?1.5:1.38
   if(on){if(q.fall<flat||q.v<0){q.v+=9*dt;q.fall+=q.v*dt;if(q.fall>flat){q.fall=flat;q.v=q.v>1?-q.v*.25:0}}}else if(q.fall>0){q.fall=Math.max(0,q.fall-dt*3);q.v=0}
   q.sv+=(-q.sx*90-q.sv*4)*dt;q.sx=Math.max(-.12,Math.min(.12,q.sx+q.sv*dt))
   const ang=q.fall+(q.down?0:q.sx),h=held?.get(i),[bx,by,bz,ba]=h||[q.m.x,q.m.y,q.m.z,q.m.a2??q.m.a??0],at=[bx,by,bz,ba].join(),was=q.shown;if(was===ang&&q.at===at)return;moving||=!h&&q.at!==at&&q.at!=null;q.at=at;q.shown=ang;q.b.rotation.y=ba;moving||=Math.abs(q.fall-(q.old||0))>.001;q.old=q.fall
   axis.set(cos(q.a),0,-sin(q.a));q.o.quaternion.setFromAxisAngle(axis,ang);const r=q.m.r*.8;off.set(sin(q.a)*r,0,cos(q.a)*r);q.o.position.set(bx+off.x,by,bz+off.z).sub(off.applyQuaternion(q.o.quaternion))
   q.soft.forEach(e=>{e.visible=q.fall<.1})
  });return moving
 }}
}
