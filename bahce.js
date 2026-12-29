// Bahçe (havuz, futbol sahası, trambolin, mangal) ve sinema odası.
const abs=Math.abs
import {T,PI,TAU,cos,sin,rnd,pick,tex,group,box,egg,cyl,ring,plane,bar,ao,glow,light,batch,label} from './art.js'
import {garden,pool,WATER,field,tramp,pedestal,cage,trees,benches,loungers,grill,parasol,ground,sofas,screen} from './harita.js'
import {wall,shell,sign,pendant} from './odalar.js'
import {upholstered,pot} from './room.js'
const oak='@#aa5a33',nut='@#70331e',cream='#fff0c3',white='#fff8ea'
const grassTex=tex(512,512,(g,w,h)=>{g.fillStyle='#8fc255';g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){g.strokeStyle=pick(['#7db14799','#a5d46a99','#6ea13f77','#b9e07e66']);g.lineWidth=1.5;const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd()*6-3,y-5-rnd()*9);g.stroke()}})
export function yard(scene){
 const s=group(scene),grass=new T.MeshStandardMaterial({map:grassTex,roughness:.95})
 for(const [a,b,c,d] of [[-17,-5.1,15.1,40],[-5.1,4,22.1,40],[5.1,17,15.1,22.1],[4,17,22.1,26],[4,17,34,40],[13,17,26,34]]){
  const q=plane(s,grass,(a+b)/2,.001,(c+d)/2,b-a,d-c,true),uv=q.geometry=q.geometry.clone(),k=uv.attributes.uv;for(let i=0;i<k.count;i++)k.setXY(i,(a+k.getX(i)*(b-a))/3,(c+k.getY(i)*(d-c))/3);q.castShadow=false
 }
 // taş yol
 for(let i=0;i<13;i++)cyl(s,pick(['#d9c9ac','#c9b797','#e3d6bb']),-9+rnd()*.3,.01,16+i*.62,.34+rnd()*.08,.03)
 for(let i=0;i<12;i++)cyl(s,pick(['#d9c9ac','#c9b797','#e3d6bb']),-8+i*1.02,.01,24+.4*sin(i),.34+rnd()*.08,.03)
 for(let i=0;i<8;i++)cyl(s,pick(['#d9c9ac','#c9b797']),-9.8-i*.9,.01,20+.2*i,.34,.03)
 // çit
 const post=(x,z)=>{box(s,white,x,.5,z,.13,1.05,.13,.02);egg(s,white,x,1.07,z,.09)}
 const rail=(x,z,w,along)=>{for(const y of [.35,.78])along?box(s,white,x,y,z,.05,.1,w):box(s,white,x,y,z,w,.1,.05)}
 const [x0,x1,z0,z1]=garden
 for(let x=x0;x<=x1;x+=1.7)post(x,z1);rail((x0+x1)/2,z1,x1-x0,false)
 for(let z=z0+.6;z<z1;z+=1.72){post(x1,z);if(z<17||z>26)post(x0,z)}
 rail(x1,(z0+z1)/2,z1-z0,true);rail(x0,16,2,true);rail(x0,33,14,true)
 // ağaçlar, çalılar, çiçekler
 for(const [x,z] of trees){cyl(s,'#83552c',x,1.1,z,.13,2.3,.2);for(const [dx,y,dz,r] of [[0,3,0,1.15],[.65,2.5,.3,.8],[-.6,2.6,-.2,.85],[.1,3.8,.1,.75]])egg(s,pick(['#5c9c4a','#6fb055','#7dbb58']),x+dx,y,z+dz,r,r*.85,r);if(rnd()<.5)for(let i=0;i<6;i++){const a=i*1.05;egg(s,'#e2503b',x+cos(a),2.7+.5*sin(i*2.1),z+sin(a),.09)}}
 for(let i=0;i<90;i++){const side=i%3,x=side===0?x0+.6+rnd()*.5:side===1?x1-.6-rnd()*.5:x0+rnd()*34,z=side===2?z1-.6-rnd()*.5:16+rnd()*23;if(x<-15&&z>16.8&&z<26.4)continue;const c=pick(['#f4d35e','#e5738a','#fff8ea','#c79be8','#ef8c39']);cyl(s,'#5c8f3c',x,.12,z,.012,.24);for(let k=0;k<5;k++)egg(s,c,x+.05*cos(k*1.256),.25,z+.05*sin(k*1.256),.036,.022,.036,7);egg(s,'#f0b13f',x,.26,z,.028)}
 for(const [x,z] of [[-5.9,16],[5.9,16],[-5.9,21.3],[5.9,21.3],[16.2,20]])for(let k=0;k<3;k++)egg(s,pick(['#5c9c4a','#7dbb58']),x+k*.28-.28,.32,z+rnd()*.2,.42,.38,.4)
 // havuz
 const [a,b,c,d]=pool,bowl=new T.PlaneGeometry(b-a,d-c,54,48);bowl.rotateX(-PI/2);const P=bowl.attributes.position;for(let i=0;i<P.count;i++)P.setY(i,ground(Math.max(a+1e-3,Math.min(b-1e-3,P.getX(i)+(a+b)/2)),Math.max(c+1e-3,Math.min(d-1e-3,P.getZ(i)+(c+d)/2))));bowl.computeVertexNormals()
 const tiles=tex(256,256,g=>{g.fillStyle='#7fd3e6';g.fillRect(0,0,256,256);g.strokeStyle='#ffffff88';g.lineWidth=5;for(let i=0;i<=4;i++){g.strokeRect(i*64,-4,64,264);g.strokeRect(-4,i*64,264,64)}});tiles.wrapS=tiles.wrapT=T.RepeatWrapping;tiles.repeat.set(9,8);grassTex.wrapS=grassTex.wrapT=T.RepeatWrapping
 const floor=new T.Mesh(bowl,new T.MeshStandardMaterial({map:tiles,roughness:.5}));floor.position.set((a+b)/2,0,(c+d)/2);floor.receiveShadow=true;s.add(floor)
 for(const [x,z,w,l] of [[(a+b)/2,c-.2,b-a+.8,.42],[(a+b)/2,d+.2,b-a+.8,.42],[a-.2,(c+d)/2,.42,d-c],[b+.2,(c+d)/2,.42,d-c]])box(s,'#efe3cb',x,.015,z,w,.07,l,.015)
 for(const k of [-1,1])bar(s,'#cfd8d8',[b-.35,-.6,30+k*.28],[b-.05,.75,30+k*.28],.03);for(const y of [-.35,-.05])bar(s,'#cfd8d8',[b-.25,y,29.72],[b-.25,y,30.28],.025)
 const rip=tex(256,256,g=>{g.fillStyle='#58bfe0';g.fillRect(0,0,256,256);g.lineWidth=3;for(let i=0;i<46;i++){g.strokeStyle=pick(['#ffffff66','#c9f3ff77','#3aa6cf66']);const x=rnd()*256,y=rnd()*256;g.beginPath();g.ellipse(x,y,14+rnd()*22,5+rnd()*8,rnd()*3,0,4);g.stroke()}});rip.wrapS=rip.wrapT=T.RepeatWrapping;rip.repeat.set(4,3.5)
 const water=new T.Mesh(new T.PlaneGeometry(b-a,d-c),new T.MeshStandardMaterial({map:rip,transparent:true,opacity:.62,roughness:.12,metalness:.1,depthWrite:false}));water.rotation.x=-PI/2;water.position.set((a+b)/2,WATER,(c+d)/2);scene.add(water)
 const float=group(scene,10.8,WATER+.04,28);ring(float,'#e5738a',0,0,0,.38,.13);for(let i=0;i<4;i++)egg(float,white,.38*cos(i*PI/2),.07,.38*sin(i*PI/2),.13,.08,.13)
 // futbol sahası
 const f=field,L=(x,z,w,l)=>box(s,white,x,.012,z,w,.012,l)
 for(const z of [f.a,(f.a+f.b)/2,f.b])L(f.x,z,8.4,.08);for(const k of [-1,1])L(f.x+k*4.2,(f.a+f.b)/2,.08,f.b-f.a)
 const circ=new T.Mesh(new T.RingGeometry(1.5,1.58,48),new T.MeshStandardMaterial({color:white}));circ.rotation.x=-PI/2;circ.position.set(f.x,.014,(f.a+f.b)/2);s.add(circ)
 for(const [z,k] of [[f.a,-1],[f.b,1]]){
  for(const u of [-1,1])cyl(s,white,f.x+u*f.w,f.h/2,z,.06,f.h);bar(s,white,[f.x-f.w,f.h,z],[f.x+f.w,f.h,z],.06)
  const net=new T.MeshBasicMaterial({map:tex(256,128,g=>{g.clearRect(0,0,256,128);g.strokeStyle='#ffffffcc';g.lineWidth=2;for(let i=0;i<=16;i++){g.beginPath();g.moveTo(i*16,0);g.lineTo(i*16,128);g.stroke()}for(let i=0;i<=8;i++){g.beginPath();g.moveTo(0,i*16);g.lineTo(256,i*16);g.stroke()}}),transparent:true,side:T.DoubleSide,depthWrite:false}),n=new T.Mesh(new T.PlaneGeometry(f.w*2,2.1),net);n.position.set(f.x,.93,z+k*.42);n.rotation.x=k*.42;s.add(n)
 }
 // trambolin, asa kaidesi
 const [tx,tz,tr]=tramp;cyl(s,'#2f3b52',tx,.47,tz,tr-.15,.05,tr-.15,40);ring(s,'#3b8ac0',tx,.49,tz,tr-.08,.12);for(let i=0;i<8;i++){const q=i*TAU/8;cyl(s,'#8fa0a0',tx+(tr-.1)*cos(q),.23,tz+(tr-.1)*sin(q),.04,.46)}
 const [px,pz]=pedestal;cyl(s,'#5c4376',px,.42,pz,.2,.84,.27);cyl(s,'#efac46',px,.87,pz,.27,.08);glow(scene,px,1.35,pz,1.5,0xb98cff,.4)
 // banklar, şezlonglar, mangal, şemsiyeli masa
 for(const [x,z,q] of benches){const o=group(s,x,0,z,q);for(let i=0;i<3;i++)box(o,'@#c98a55',0,.48,-.2+i*.2,1.8,.06,.17,.01);for(let i=0;i<2;i++)box(o,'@#c98a55',0,.75+i*.22,-.32,1.8,.16,.05,.01);for(const k of [-1,1])box(o,nut,k*.75,.45,-.08,.08,.9,.5)}
 loungers.forEach(([x,z],i)=>{const c=['#e5738a','#f4d35e','#69cbd8'][i];box(s,white,x,.27,z+.1,.72,.08,1.25,.02);box(s,c,x,.34,z+.1,.64,.09,1.2,.03);const q=box(s,c,x,.62,z+.92,.64,.09,.75,.03);q.rotation.x=-.95;for(const k of [-1,1])for(const m of [-.4,.6])box(s,white,x+k*.3,.12,z+m,.06,.24,.06)})
 cyl(s,'#2b2430',grill[0],.72,grill[1],.42,.3,.34);cyl(s,'#8fa0a0',grill[0],.88,grill[1],.4,.02);for(let i=0;i<3;i++)bar(s,'#2b2430',[grill[0],.6,grill[1]],[grill[0]+.35*cos(i*2.09),0,grill[1]+.35*sin(i*2.09)],.025);for(let i=0;i<4;i++)egg(s,'#8a4a2a',grill[0]-.2+i*.13,.93,grill[1]+.1*(i%2?1:-1),.05,.045,.13)
 cyl(s,oak,parasol[0],.72,parasol[1],.62,.07);cyl(s,white,parasol[0],1.25,parasol[1],.035,2.5);for(let i=0;i<8;i++){const c=new T.Mesh(new T.ConeGeometry(1.7,.6,1,1,true,i*TAU/8,TAU/8),new T.MeshStandardMaterial({color:i%2?'#e2503b':white,side:T.DoubleSide}));c.position.set(parasol[0],2.5,parasol[1]);c.castShadow=true;s.add(c)}
 // çatılar
 const roof=(x,z,w,l,y,h)=>{for(const k of [-1,1]){const q=box(s,'#b5533a',x+(w?0:0),y+h/2,z+k*l/4,w+.6,.14,Math.hypot(l/2,h)+.35);q.rotation.x=k*Math.atan2(h,l/2);q.castShadow=false}}
 roof(1.5,10.5,31,9,4.72,2.2)
 for(const k of [-1,1]){const q=box(s,'#8a6ba6',k*2.5,5.4,18.6,Math.hypot(5,1.5)+.35,.14,7.3);q.rotation.z=-k*Math.atan2(1.5,5);q.castShadow=false}
 {const q=box(s,'#4a3560',-21.5,4.78,21.5,9.5,.14,9.5);q.castShadow=false}
 // bulutlar, tepeler
 for(let i=0;i<9;i++){const q=i*.7+.3,x=36*cos(q),z=28+34*sin(q),y=11+rnd()*5;for(let k=0;k<4;k++)egg(s,'!#ffffff',x+k*1.7-2.5,y+.5*sin(k*2),z,1.9-.25*Math.abs(k-1.5),1.05,1.3).castShadow=false}
 for(let i=0;i<14;i++){const q=i*TAU/14;if(sin(q)<-.1)continue;egg(s,pick(['#7fb25a','#8fc46a','#6fa551']),40*cos(q),-3,28+36*sin(q),10,6,8).castShadow=false}
 for(let i=0;i<16;i++){const x=-16+i*2.1;cyl(s,'#83552c',x,1,43+rnd()*2,.16,2.4);egg(s,pick(['#5c9c4a','#6fb055']),x,3.1,43.5+rnd(),1.5,1.7,1.3)}
 // kafes
 const K=group(scene,cage.x,0,cage.z),R=cage.r,metal='#59636e',C=group(K);box(C,'#7a6a58',0,.03,0,R*2+.2,.08,R*2+.2,.02)
 for(const k of [-1,1])for(const m of [-1,1]){cyl(C,metal,k*R,1.2,m*R,.06,2.4);egg(C,'#efac46',k*R,2.45,m*R,.1)}
 for(const y of [.12,2.35]){for(const k of [-1,1])box(C,metal,k*R,y,0,.09,.09,R*2);box(C,metal,0,y,R,R*2,.09,.09)}box(C,metal,0,2.35,-R,R*2,.09,.09)
 for(let i=1;i<8;i++){const u=-R+i*R/4;for(const k of [-1,1])cyl(C,metal,k*R,1.2,u,.026,2.3);cyl(C,metal,u,1.2,R,.026,2.3);bar(C,metal,[u,2.35,-R],[u,2.35,R],.022);if(abs(u)>.72)cyl(C,metal,u,1.2,-R,.026,2.3)}
 for(const k of [-1,1])cyl(C,metal,k*.68,1.2,-R,.04,2.35);batch(C)
 const G=group(K,-.66,0,-R),D=group(G);for(let i=0;i<6;i++)cyl(D,'#8a96a3',.06+i*.24,1.15,0,.026,2.05);for(const y of [.14,1.15,2.16])box(D,'#8a96a3',.66,y,0,1.28,.08,.07);batch(D)
 const lock=group(G,1.2,1.1,-.08);box(lock,'#efac46',0,0,0,.2,.2,.09,.03);ring(lock,'#cfd8d8',0,.12,0,.065,.018,false);const plate=sign(K,'Kafes',0,2.75,-R,PI,1.2);let swing=1
 batch(s)
 { // sinema
  const o=group(scene),col='#4a3560',{x,y,z,w}=screen,h=w*9/16
  shell(o,-26,-17,17,26,['@#5a3322','@#4d2a1c','@#643a27']);wall(o,col,-17,21.5,9,true,2);wall(o,col,-26,21.5,9,true);wall(o,col,-21.5,17,9,false);wall(o,col,-21.5,26,9,false)
  box(o,'#15101c',x-.06,y,z,.08,h+.3,w+.3,.02);for(const k of [-1,1])for(let i=0;i<4;i++)box(o,i%2?'#9a2f3c':'#b43e4c',x+.05,2.3,z+k*(w/2+.3+i*.13),.16,4.3,.14,.05)
  sofas.slice(10).forEach(q=>upholstered(o,...q))
  box(o,'#7a2438',-20.4,.006,21.5,6.6,.012,1.5)
  const pop=group(o,-17.8,0,24.9);box(pop,'#c93a2c',0,.55,0,.9,1.1,.8,.03);box(pop,white,0,1.12,0,1,.07,.9,.02);for(let i=0;i<34;i++)egg(pop,pick(['#fff3c4','#ffe08a']),rnd()*.7-.35,1.2+rnd()*.22,rnd()*.6-.3,.06)
  for(const [px,pz] of [[-24.8,17.7],[-24.8,25.3]])pot(o,px,0,pz,1.7)
  sign(o,'Bahçe',-17.2,3.25,21.5,-PI/2,1.4);sign(o,'Sinema',-16.8,3.25,21.5,PI/2,1.6)
  light(scene,-19.5,3.4,21.5,0xffc9a0,6,8);batch(o)
 }
 return (t,dt=0)=>{const w=cage.shut?0:1;swing+=(w-swing)*(1-Math.exp(-dt*9));G.rotation.y=1.9*swing;lock.visible=swing<.1;rip.offset.set(.02*sin(t*.35),t*.012);float.position.y=WATER+.04+.03*sin(t*1.6);float.rotation.z=.05*sin(t*1.3);float.position.x=10.8+.4*sin(t*.13)}
}
