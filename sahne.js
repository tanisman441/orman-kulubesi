// Çizim atölyesi (canlı tahta), buz pisti ve elden ele gezen bomba.
import {T,PI,TAU,cos,sin,tex,group,box,egg,cyl,ring,bar,plane,ao,glow,batch} from './art.js'
import {SZ,DZ,BZ,BW,BH,BY,RINK,POOL} from './arena.js'
import {COLORS,SIZES,put} from './cizim.js'
const WOOD='@#a86a3a',DARK='@#7a4a2a'
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647
function tree(p,x,z,h,snow){
 const g=group(p,x,0,z,rnd()*TAU);cyl(g,DARK,0,h*.2,0,.13,h*.4,.19,10)
 if(snow)for(let k=0;k<4;k++){cyl(g,'#3f7a62',0,h*(.36+.19*k),0,.05,h*.3,h*(.3-.06*k),12);cyl(g,'#f4fbff',0,h*(.41+.19*k),0,.04,h*.2,h*(.2-.04*k),12)}
 else for(const [a,b,c,r,q] of [[0,.72,0,.34,'#5f9e3c'],[.22,.58,.1,.25,'#4f8f38'],[-.22,.6,-.08,.26,'#6bab45'],[.02,.56,-.24,.24,'#568f3a']])egg(g,q,a*h,b*h,c*h,r*h,r*h*.9,r*h,14)
 ao(g,0,.006,0,h*.7,h*.7)
}
export function atelier(scene){
 const root=group(scene,0,0,DZ),s=group(root),W=1024,H=640,k=W/1600
 cyl(s,'#86b558',0,-.3,0,24,.6,24,48);egg(s,'#7aa950',-19,-1.2,14,9,3.4,7,24);egg(s,'#7fae54',18,-1.4,15,10,3.8,7,24);egg(s,'#78a74e',0,-1.6,21,13,4,7,24)
 cyl(s,'@#c99257',0,.005,-1,7.4,.05,7.5,40);cyl(s,'#d9674a',0,.036,-1.4,4.6,.012,4.6,40);cyl(s,'#f0cf8e',0,.043,-1.4,3.7,.012,3.7,40);cyl(s,'#d9674a',0,.05,-1.4,3.3,.012,3.3,40)
 // tahta: ahşap şövale ve çerçeve
 const z=BZ-DZ
 box(s,'@#8a5430',0,BY,z+.06,BW+.34,BH+.34,.12,.04);for(const d of [-1,1]){const l=box(s,DARK,d*2.1,1.95,z+.2,.16,4.2,.14,.03);l.rotation.z=d*.04;const b=box(s,DARK,d*1.9,1.8,z+.95,.12,4.1,.12,.03);b.rotation.x=-.4}
 box(s,DARK,0,BY-BH/2-.22,z-.08,BW+.3,.08,.3,.02);for(let i=0;i<9;i++){const c=cyl(s,COLORS[i],1.9-.2*i,BY-BH/2-.15,z-.12,.03,.22,.03,8);c.rotation.z=PI/2-.3}
 // kovalar, tüpler, kütük banklar, ağaçlar, ışıklar
 for(const [x,c] of [[-3.5,1],[-3.1,5],[3.1,3],[3.5,4]]){cyl(s,'#e8e2d4',x,.2,z-.1,.19,.36,.15,18);cyl(s,COLORS[c],x,.37,z-.1,.165,.03,.165,18);bar(s,DARK,[x,.35,z-.1],[x+.12,.78,z-.02],.018)}
 for(const d of [-1,1])for(let i=0;i<3;i++){const b=cyl(s,WOOD,d*6.95,.3,-4.4+i*2.4,.24,1.9,.24,14);b.rotation.x=PI/2;for(const q of [-.6,.6])box(s,DARK,d*6.95,.08,-4.4+i*2.4+q,.5,.16,.18)}
 for(let i=0;i<17;i++){const a=-PI*.5+i*TAU/17,r=10.6+rnd()*3.6;if(Math.abs(sin(a)*r)<4.6&&cos(a)*r>0&&cos(a)*r<9)continue;tree(s,sin(a)*r,cos(a)*r,3.2+rnd()*2.1)}
 for(let i=0;i<46;i++){const a=rnd()*TAU,r=8+rnd()*3.4;egg(s,['#f07fb0','#f7c81e','#fff','#e2503b','#8a6fe0'][i%5],sin(a)*r,.13,cos(a)*r,.07,.06,.07,8);cyl(s,'#4f8f38',sin(a)*r,.05,cos(a)*r,.012,.14,.012,5)}
 const lamps=[];for(const d of [-1,1]){for(const q of [z-.2,-6.6])cyl(s,DARK,d*6.1,2,q,.06,4,.08,8);let last=null;for(let i=0;i<=12;i++){const u=i/12,p=[d*6.1,3.95-1.1*u*(1-u)*2,z-.2+(-6.4-z)*u];if(last)bar(s,'#5a3a26',last,p,.012);last=p;if(i%2)lamps.push([egg(root,'!#ffe29a',p[0],p[1]-.08,p[2],.06,.08,.06,10),glow(root,p[0],p[1]-.08,p[2],.55)])}}
 batch(s)
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;map.generateMipmaps=false;map.minFilter=T.LinearFilter
 const face=plane(root,new T.MeshBasicMaterial({map,toneMapped:false,fog:false}),0,BY,z-.012,BW,BH);face.rotation.y=PI;face.castShadow=false
 const pencil=group(root);cyl(pencil,'#f5b83d',0,.27,0,.032,.42,.032,8);cyl(pencil,'#f3d9a8',0,.03,0,.032,.06,.004,8).rotation.x=0;egg(pencil,'#e58a9b',0,.49,0,.035,.03,.035,8)
 const tip=egg(pencil,new T.MeshBasicMaterial({color:'#26211f'}),0,0,0,.022);pencil.visible=false
 const list=[];let q=[],px=0,py=0,dirty=true,at=null
 const paper=()=>{g.fillStyle=COLORS[9];g.fillRect(0,0,W,H);dirty=true}
 function dot(o){ // bir nokta: yeni çizgide yuvarlak, sürüyorsa çizgi
  g.strokeStyle=g.fillStyle=COLORS[o.c];g.lineWidth=SIZES[o.w]*k*(o.c===9?2.2:1);g.lineCap=g.lineJoin='round';g.beginPath()
  if(o.n){g.arc(o.x*k,o.y*k,g.lineWidth/2,0,TAU);g.fill()}else{g.moveTo(px*k,py*k);g.lineTo(o.x*k,o.y*k);g.stroke()}
  px=o.x;py=o.y;dirty=true;at=o
 }
 const split=(m,n)=>{const o=[];for(let i=0;i<m.p.length;i+=2)o.push({c:m.c,w:m.w,n:n&&!i,x:m.p[i],y:m.p[i+1]});return o}
 const redraw=()=>{q=[];paper();list.forEach(m=>split(m,true).forEach(dot))}
 paper()
 return {root,list,redraw,get left(){return q.length},get last(){return at},pixels(){return g.getImageData(0,0,W,H).data},
 reset(){list.length=0;at=null;redraw()},load(l){list.length=0;list.push(...l);redraw()},
 add(m,now){const first=m.n||!list.length;put(list,m);if(m.op){redraw();return}const d=split(m,first);if(now){q.forEach(dot);q=[];d.forEach(dot)}else q.push(...d)},
 update(t,dt,drawing,hidePen){
  for(let n=Math.min(q.length,Math.max(1,Math.ceil(q.length*dt/.09)));n-->0;)dot(q.shift())
  if(dirty){map.needsUpdate=true;dirty=false}
  pencil.visible=drawing&&!!at&&!hidePen
  if(at){const e=1-Math.exp(-dt*30);tip.material.color.set(COLORS[at.c]);pencil.position.x+=((.5-at.x/1600)*BW-pencil.position.x)*e;pencil.position.y+=(BY+BH/2-at.y/1000*BH-pencil.position.y)*e;pencil.position.z=z-.05;pencil.rotation.set(-.75,0,.55+.05*sin(t*20))}
 }}
}
export function rink(scene){
 const root=group(scene,0,0,SZ),s=group(root)
 const sea=plane(root,new T.MeshStandardMaterial({color:'#2f8fc4',roughness:.2,metalness:.05}),0,-.42,0,80,80,true);sea.castShadow=false
 const snow=new T.Mesh(new T.RingGeometry(POOL,26,64,1),new T.MeshStandardMaterial({color:'#f1f8ff',roughness:.9}));snow.rotation.x=-PI/2;snow.position.y=.35;snow.receiveShadow=true;root.add(snow)
 const wall=new T.Mesh(new T.CylinderGeometry(POOL,POOL+.1,1.6,64,1,true),new T.MeshStandardMaterial({color:'#b9dff2',roughness:.6,side:T.BackSide}));wall.position.y=-.45;root.add(wall)
 for(let i=0;i<40;i++){const a=i*TAU/40;egg(s,'#fafdff',sin(a)*POOL,.36,cos(a)*POOL,.95,.16+.05*(i%3),.42,12).rotation.y=a}
 for(let i=0;i<20;i++){const a=i*TAU/20+.1,r=16.6+rnd()*4;tree(s,sin(a)*r,cos(a)*r,3.4+rnd()*2.4,true)}
 for(let i=0;i<12;i++){const a=i*TAU/12;cyl(s,i%2?'#e2503b':'#fffaf0',sin(a)*15.2,.95,cos(a)*15.2,.05,1.3,.05,8);const b=(i+1)*TAU/12;for(let k=1;k<6;k++){const u=a+(b-a)*k/6,f=cyl(s,['#e2503b','#f7c81e','#2f7fd6','#43a047'][(i+k)%4],sin(u)*15.2,1.42-.22*sin(k/6*PI),cos(u)*15.2,.1,.2,.001,3);f.castShadow=false}}
 { // iglo ve kardan adam
  const g=group(s,-18.2,.35,6,1.9);egg(g,'#e6f3fb',0,0,0,2,1.7,2,24);for(let k=1;k<4;k++)ring(g,'#c5dfee',0,.42*k,0,2*Math.sqrt(1-(.42*k/1.7)**2),.02);const d=cyl(g,'#dcedf8',0,.35,1.9,.75,1.1,.75,20);d.rotation.x=PI/2;egg(g,'#24465c',0,.35,2.45,.5,.55,.05,16)
  const m=group(s,17.6,.35,3,-1.7);egg(m,'#fff',0,.55,0,.65);egg(m,'#fff',0,1.4,0,.44);egg(m,'#222',-.14,1.5,.4,.045);egg(m,'#222',.14,1.5,.4,.045);const n=cyl(m,'#f58a1f',0,1.4,.55,.005,.36,.06,8);n.rotation.x=PI/2;cyl(m,'#2b2430',0,1.86,0,.27,.34,.27,16);cyl(m,'#2b2430',0,1.72,0,.42,.05,.42,20);ring(m,'#e2503b',0,1.1,0,.36,.07)
 }
 const floes=[];for(let i=0;i<14;i++){const a=i*TAU/14+rnd()*.3,r=8.4+rnd()*2;const f=cyl(root,'#dff2fc',sin(a)*r,-.4,cos(a)*r,.25+rnd()*.35,.14,.3+rnd()*.35,7);f.rotation.y=rnd()*6;floes.push(f)}
 batch(s)
 const ice=group(root),map=tex(1024,1024,g=>{
  g.fillStyle='#d8f0fb';g.fillRect(0,0,1024,1024);for(let i=0;i<90;i++){g.strokeStyle=i%3?'#ffffffb0':'#a9d6ec90';g.lineWidth=1+rnd()*3;g.beginPath();const x=rnd()*1024,y=rnd()*1024,a=rnd()*6;g.moveTo(x,y);g.quadraticCurveTo(x+90*cos(a),y+90*sin(a),x+190*cos(a+.5),y+190*sin(a+.5));g.stroke()}
  g.lineWidth=16;for(const [r,c] of [[470,'#e2503b'],[300,'#5aa9d8'],[110,'#5aa9d8']]){g.strokeStyle=c+'99';g.beginPath();g.arc(512,512,r,0,TAU);g.stroke()}
 })
 const top=new T.Mesh(new T.CircleGeometry(1,72),new T.MeshStandardMaterial({map,roughness:.12,metalness:.08}));top.rotation.x=-PI/2;top.position.y=.004;top.receiveShadow=true;ice.add(top)
 const side=new T.Mesh(new T.CylinderGeometry(1,.93,1,72,1,true),new T.MeshStandardMaterial({color:'#8fcbe6',roughness:.3}));side.scale.y=.75;side.position.y=-.375;ice.add(side)
 const rim=new T.Mesh(new T.TorusGeometry(1,.012,8,72),new T.MeshBasicMaterial({color:'#ff6a4d',toneMapped:false}));rim.rotation.x=PI/2;rim.position.y=.01;ice.add(rim)
 return {root,update(t,r,small){ice.scale.set(r,1,r);rim.visible=small;rim.material.color.setHSL(.03,1,.55+.15*sin(t*7));floes.forEach((f,i)=>{f.position.y=-.4+.03*sin(t*1.3+i);f.rotation.y+=.0006})}}
}
export function bombModel(scene){
 const g=group(scene),m=new T.MeshStandardMaterial({color:'#25222b',roughness:.35,metalness:.25,emissive:'#ff2a12',emissiveIntensity:0});egg(g,m,0,0,0,.2,.2,.2,24);cyl(g,'#4a4552',0,.2,0,.065,.07,.075,14)
 bar(g,'#d8b98a',[0,.22,0],[.07,.33,0],.014);const s=egg(g,'!#ffd25a',.07,.34,0,.03),l=glow(g,.07,.34,0,.5);egg(g,'!#ffffff',-.07,.09,.165,.035,.025,.01)
 g.visible=false
 return {g,update(t,left){const q=Math.max(.12,Math.min(1,left/14)),b=.5+.5*sin(t*TAU/q/1.6);m.emissiveIntensity=left<9?b*.95:b*.35;const k=1+.12*b*(left<5?1.4:.6);g.scale.setScalar(k);s.scale.setScalar(.022+.016*rndom());l.scale.setScalar(.4+.25*rndom())}}
}
const rndom=Math.random
