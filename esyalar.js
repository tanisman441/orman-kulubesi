// Saklambaç eşyaları: çizim, kılık, asa ışını, patlama parçaları.
import {T,PI,TAU,sin,cos,group,box,egg,cyl,ring,bar,ao,woodTex,batch,survey} from './art.js'
import {things,bodyOf,nameOf,running,role,floorItems} from './sakla.js'
import {size} from './saka.js'
import {upholstered} from './room.js'
import {decor,movers,fixtures,ground,inside,outside,WATER} from './harita.js'
const oak='@#aa5a33',nut='@#70331e',pine='@#d79053',gold='#efac46',iron='#59636e'
const make=[
 g=>{cyl(g,oak,0,.24,0,.34,.48,.28);cyl(g,oak,0,.71,0,.28,.48,.34);for(const y of [.14,.48,.82])cyl(g,iron,0,y,0,y===.48?.35:.315,.06);cyl(g,nut,0,.94,0,.25,.03)},
 g=>{box(g,pine,0,.31,0,.56,.56,.56);for(const x of [-1,1])for(const z of [-1,1])box(g,nut,x*.26,.31,z*.26,.09,.62,.09);for(const y of [.05,.57])for(const k of [-1,1]){box(g,nut,0,y,k*.27,.6,.09,.06);box(g,nut,k*.27,y,0,.06,.09,.6)}for(const k of [-1,1]){box(g,oak,0,.31,k*.285,.07,.66,.03).rotation.z=.75;box(g,oak,k*.285,.31,0,.03,.66,.07).rotation.x=.75}},
 g=>{cyl(g,'#4f8fb8',0,.2,0,.2,.38,.14);ring(g,'#e8eef0',0,.39,0,.2,.018);cyl(g,'#2d5b7a',0,.37,0,.175,.02);bar(g,'#e8eef0',[-.2,.38,0],[0,.56,0],.012);bar(g,'#e8eef0',[.2,.38,0],[0,.56,0],.012)},
 g=>{cyl(g,'#6f7f86',0,.31,0,.24,.62,.19);for(let i=0;i<10;i++){const a=i*TAU/10;box(g,'#5a6970',.225*sin(a),.32,.225*cos(a),.03,.54,.03)}cyl(g,'#8d9ca3',0,.64,0,.26,.05);egg(g,'#8d9ca3',0,.65,0,.23,.07);cyl(g,'#4b585e',0,.73,0,.05,.04)},
 g=>{cyl(g,'#fff0d2',0,.2,0,.09,.4,.13);egg(g,'#d8412f',0,.4,0,.31,.23,.31,16);cyl(g,'#ffe3c0',0,.385,0,.29,.03);for(const [a,h,r] of [[0,.53,.17],[1.3,.5,.21],[2.7,.52,.19],[4,.49,.22],[5.2,.54,.15]])egg(g,'#fff8ea',r*sin(a),h,r*cos(a),.05,.025,.05)},
 g=>{for(let i=0;i<8;i++){const a=i*TAU/8;egg(g,i%2?'#e8822c':'#dd7322',.12*sin(a),.21,.12*cos(a),.17,.2,.17)}cyl(g,'#5f7a35',0,.43,0,.03,.12,.045).rotation.z=.25;egg(g,'#6f9a3c',.1,.42,.05,.09,.015,.06)},
 g=>{box(g,'#d5412a',0,.2,0,.48,.4,.48,.02);box(g,'#e6563d',0,.42,0,.52,.1,.52,.02);box(g,'#ffd86b',0,.24,0,.09,.49,.53);box(g,'#ffd86b',0,.24,0,.53,.49,.09);for(const k of [-1,1])egg(g,'#ffd86b',k*.1,.52,0,.11,.055,.06).rotation.z=k*.5;egg(g,'#efac46',0,.5,0,.045)},
 g=>{[['#b43e25',.42,.3],['#2f6f73',.4,.29],['#e2a03c',.36,.27],['#7a5a9e',.38,.26],['#4f7a3a',.33,.24]].forEach(([c,w,d],i)=>{const q=group(g,0,.05+i*.1,0,[.1,-.25,.3,-.1,.5][i]);box(q,'#fff3d8',.01,0,0,w-.03,.075,d-.02);box(q,c,0,.042,0,w,.014,d);box(q,c,0,-.042,0,w,.014,d);box(q,c,-w/2,0,0,.014,.098,d)})},
 g=>{cyl(g,oak,0,.51,0,.24,.07);ring(g,nut,0,.51,0,.235,.02);for(let i=0;i<3;i++){const a=i*TAU/3;bar(g,nut,[.11*sin(a),.48,.11*cos(a)],[.21*sin(a),.01,.21*cos(a)],.026)}ring(g,nut,0,.2,0,.16,.014)},
 g=>{cyl(g,'#3a7a94',0,.05,0,.13,.1,.11);egg(g,'#3f86a2',0,.28,0,.2,.25,.2,18);cyl(g,'#3a7a94',0,.56,0,.08,.16,.1);cyl(g,'#f1e2b8',0,.65,0,.13,.04,.09);ring(g,'#f1e2b8',0,.32,0,.197,.014);ring(g,'#f1e2b8',0,.22,0,.193,.014);for(let i=0;i<8;i++){const a=i*TAU/8;egg(g,'#ffd86b',.198*sin(a),.27,.198*cos(a),.022)}},
 g=>{for(const [x,y] of [[-.26,.13],[0,.13],[.26,.13],[-.13,.355],[.13,.355]]){const l=cyl(g,nut,x,y,0,.128,.66);l.rotation.x=PI/2;for(const k of [-1,1]){const c=cyl(g,'#e9bd80',x,y,k*.332,.11,.012);c.rotation.x=PI/2;const d=cyl(g,'#c98a55',x,y,k*.335,.05,.012);d.rotation.x=PI/2}}},
 g=>{cyl(g,'#3c6fb0',0,.19,0,.14,.38,.21);cyl(g,nut,0,.2,0,.185,.05);box(g,gold,0,.2,.18,.07,.06,.02);for(const k of [-1,1]){egg(g,'#3a2418',k*.09,.04,.06,.08,.05,.12);egg(g,'#3c6fb0',k*.19,.28,.03,.06,.12,.07)}egg(g,'#f3c49a',0,.45,0,.13);egg(g,'#fff8ea',0,.37,.08,.12,.15,.07);egg(g,'#e79a7a',0,.45,.13,.03);for(const k of [-1,1])egg(g,'#20141c',k*.05,.49,.115,.014);cyl(g,'#d5412a',0,.67,0,.005,.32,.145);},
 g=>{cyl(g,nut,0,.03,0,.17,.06);cyl(g,gold,0,.14,0,.025,.18);const e=group(g,0,.48,0);e.rotation.z=.4;egg(e,'#3f8fc4',0,0,0,.21,.21,.21,20);for(const [x,y,z,w,h] of [[.1,.08,.15,.09,.07],[-.13,.02,.13,.06,.1],[.05,-.1,-.16,.1,.06],[-.1,.1,-.13,.08,.06],[.17,-.03,-.06,.05,.09]])egg(e,'#6fae4a',x,y,z,w,h,.05);ring(g,gold,0,.48,0,.235,.014,false);cyl(e,gold,0,.24,0,.015,.07);cyl(e,gold,0,-.24,0,.015,.07)},
 g=>{cyl(g,'#c93a2c',0,.25,0,.28,.42);for(const y of [.05,.45])cyl(g,gold,0,y,0,.295,.06);cyl(g,'#fff3d8',0,.487,0,.275,.02);for(let i=0;i<8;i++){const a=i*TAU/8,b=a+TAU/16;bar(g,'#fff3d8',[.285*sin(a),.44,.285*cos(a)],[.285*sin(b),.06,.285*cos(b)],.01)}for(const k of [-1,1])bar(g,pine,[k*.18,.51,-.12],[-k*.08,.51,.16],.014)},
 g=>{cyl(g,'#c8643c',0,.13,0,.19,.26,.14);ring(g,'#d97a4e',0,.26,0,.185,.025);cyl(g,'#5a3322',0,.25,0,.17,.02);cyl(g,'#4f9a4a',0,.5,0,.1,.5,.1);egg(g,'#4f9a4a',0,.75,0,.1);bar(g,'#4f9a4a',[.05,.45,0],[.2,.48,0],.05);bar(g,'#4f9a4a',[.2,.46,0],[.2,.66,0],.05);bar(g,'#4f9a4a',[-.05,.55,0],[-.18,.57,0],.045);bar(g,'#4f9a4a',[-.18,.55,0],[-.18,.72,0],.045);egg(g,'#ff7fa8',0,.85,0,.05,.035,.05)},
 g=>{box(g,'#c99a62',0,.22,0,.58,.44,.46);box(g,'#b98850',0,.445,0,.6,.02,.48);box(g,'#e8d3a0',0,.46,0,.09,.012,.485);for(const k of [-1,1])box(g,'#e8d3a0',0,.36,k*.232,.09,.19,.01);box(g,'#d5412a',.17,.14,.233,.12,.1,.01)},
 g=>{egg(g,'#a9713f',0,.22,0,.19,.2,.17);egg(g,'#d9a878',0,.2,.09,.12,.13,.1);egg(g,'#a9713f',0,.5,0,.16);egg(g,'#d9a878',0,.46,.13,.07,.055,.06);egg(g,'#2a1710',0,.485,.185,.024);for(const k of [-1,1]){egg(g,'#a9713f',k*.12,.63,0,.06);egg(g,'#d9a878',k*.12,.63,.035,.035);egg(g,'#20141c',k*.06,.54,.14,.018);egg(g,'#a9713f',k*.19,.27,.06,.06,.12,.07);egg(g,'#a9713f',k*.12,.07,.13,.075,.07,.12)}egg(g,'#d5412a',.05,.36,.15,.05,.03,.02);egg(g,'#d5412a',-.05,.36,.15,.05,.03,.02)},
 g=>{box(g,'#e2632a',0,.02,0,.44,.04,.44,.01);cyl(g,'#ef6a2c',0,.36,0,.035,.64,.17);cyl(g,'#fff8ea',0,.32,0,.113,.12,.139);cyl(g,'#fff8ea',0,.53,0,.069,.07,.084)},
 g=>{cyl(g,'#b9c4c9',0,.22,0,.18,.44);cyl(g,'#b9c4c9',0,.5,0,.09,.12,.18);cyl(g,'#cfd8dc',0,.6,0,.1,.1);cyl(g,'#8d9ca3',0,.67,0,.115,.04);for(const y of [.06,.4])ring(g,'#8d9ca3',0,y,0,.18,.014);for(const k of [-1,1])ring(g,'#8d9ca3',k*.17,.5,0,.05,.012,false)},
 g=>{egg(g,'#3f8a3c',0,.2,0,.24,.2,.2,18);for(let i=0;i<6;i++){const r=ring(g,'#2a6330',0,.2,0,.2,.012,false);r.scale.set(1.2,1,1);r.rotation.set(i*PI/6,0,0)}cyl(g,'#8a6a3a',.24,.22,0,.012,.05).rotation.z=-1.2},
 g=>upholstered(g,0,0,0,0),g=>upholstered(g,0,0,0,1),
 g=>{for(let i=0;i<3;i++)box(g,'@#c98a55',0,.48,-.2+i*.2,1.8,.06,.17,.01);for(let i=0;i<2;i++)box(g,'@#c98a55',0,.75+i*.22,-.32,1.8,.16,.05,.01);for(const k of [-1,1])box(g,nut,k*.75,.45,-.08,.08,.9,.5)},
 ...['#e5738a','#f4d35e','#69cbd8'].map(c=>g=>{const w='#fff8ea';box(g,w,0,.27,.1,.72,.08,1.25,.02);box(g,c,0,.34,.1,.64,.09,1.2,.03);const q=box(g,c,0,.62,.92,.64,.09,.75,.03);q.rotation.x=-.95;for(const k of [-1,1])for(const m of [-.4,.6])box(g,w,k*.3,.12,m,.06,.24,.06)}),
 g=>{for(let k=0;k<3;k++)egg(g,['#5c9c4a','#7dbb58','#67a852'][k],k*.28-.28,.32,[.1,.02,.14][k],.42,.38,.4)},
 g=>{const d='#2b2430';cyl(g,d,0,.72,0,.42,.3,.34);cyl(g,'#8fa0a0',0,.88,0,.4,.02);for(let i=0;i<3;i++)bar(g,d,[0,.6,0],[.35*cos(i*2.09),0,.35*sin(i*2.09)],.025);for(let i=0;i<4;i++)egg(g,'#8a4a2a',-.2+i*.13,.93,.1*(i%2?1:-1),.05,.045,.13)},
 g=>{box(g,'#c93a2c',0,.55,0,.9,1.1,.8,.03);box(g,'#fff8ea',0,1.12,0,1,.07,.9,.02);for(let i=0;i<34;i++)egg(g,i%2?'#fff3c4':'#ffe08a',((i*.37)%1)*.7-.35,1.2+((i*.61)%1)*.22,((i*.83)%1)*.6-.3,.06)},
 g=>{cyl(g,nut,0,.27,0,.09,.54,.2);cyl(g,'#b43e25',0,.57,0,.34,.12)},
 g=>{box(g,'#e9efe6',0,1.05,0,1.1,2.1,1,.08);box(g,'#9fb4ad',0,1.38,.505,1,.012,.02);for(const y of [1.7,1.05])box(g,'#9fb4ad',.4,y,.54,.05,.36,.05,.01);box(g,'#e2503b',-.2,1.75,.51,.12,.12,.02)}
]
const dark={20:[2.2,2.2],21:[4.2,2.2],22:[2.6,1.2],23:[1.2,2.4],24:[1.2,2.4],25:[1.2,2.4],26:[1.9,1.3],27:[1.3,1.3],28:[1.6,1.5],29:[1,1],30:[1.8,1.7]},shadeOf=k=>dark[k]||[things[k][1]*3.1,things[k][1]*3.1]
function merge(g){ // tek türün bütün parçaları iki ağda toplanır: ahşap ve düz
 g.updateMatrixWorld(true);const out=[];const list=[];g.traverse(m=>{if(m.isMesh&&!m.material.transparent)list.push(m)})
 for(const wood of [true,false]){
  const P=[],N=[],U=[],C=[];for(const m of list){if((m.material.map===woodTex)!==wood)continue
   const q=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrixWorld),c=m.material.color,n=q.attributes.position.count
   P.push(...q.attributes.position.array);N.push(...q.attributes.normal.array);U.push(...q.attributes.uv.array);for(let i=0;i<n;i++)C.push(c.r,c.g,c.b)}
  if(!P.length)continue
  const b=new T.BufferGeometry();for(const [k,a,s] of [['position',P,3],['normal',N,3],['uv',U,2],['color',C,3]])b.setAttribute(k,new T.Float32BufferAttribute(a,s))
  out.push([b,wood])
 }
 return out
}
// Tablo duvara, avize tavana oturur; yakında duvar ya da tavan yoksa yere konur.
function hang(d,x,z,a){
 const out=outside(x,z);if(d.mount==='tavan')return out?[x,ground(x,z),z,a]:[x,d.y0,z,a]
 let best=null;for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]])for(let s=.1;s<1.75;s+=.03){
  const X=x+u*s,Z=z+v*s;if(inside(X,Z,0,2.7))continue
  if(!(out&&!(Math.abs(X)<7&&Z<22.6||Z<15.3||X<-16.6&&Z>16.8&&Z<26.2))&&(!best||s<best[0]))best=[s,u,v];break}
 if(!best)return [x,ground(x,z),z,a]
 const [s,u,v]=best,k=s+(out?-.01:.02);return [x+u*k,d.y0,z+v*k,Math.atan2(-u,-v)]
}
const I4=new T.Matrix4(),O3=new T.Vector3(),D3=new T.Vector3(),PO=new T.Vector3(),PD=new T.Vector3()
const slab=(o,d,b,m)=>{let s=0,e=1e9;for(const k of ['x','y','z']){const lo=b.min[k]-m,hi=b.max[k]+m;if(Math.abs(d[k])<1e-9){if(o[k]<lo||o[k]>hi)return -1;continue}let p=(lo-o[k])/d[k],q=(hi-o[k])/d[k];if(p>q)[p,q]=[q,p];s=Math.max(s,p);e=Math.min(e,q);if(s>e)return -1}return s}
function touch(d,m,o,r){ // ışın eşyanın gerçek parçalarına değiyor mu; ufaklarda biraz pay var
 I4.copy(m).invert();O3.copy(o).applyMatrix4(I4);D3.copy(r).applyMatrix4(I4).sub(PO.set(0,0,0).applyMatrix4(I4))
 const tiny=Math.max(d.hw*2,d.hd*2,d.h)<.6,s=slab(O3,D3,d.box,tiny?.07:.02);if(s<0||tiny)return s
 let best=-1;for(const p of d.parts){if(p.soft)continue;PO.copy(O3).applyMatrix4(p.i);PD.copy(D3).add(O3).applyMatrix4(p.i).sub(PO);const q=slab(PO,PD,p.b,.002);if(q>=0&&(best<0||q<best))best=q}return best
}
export function hideStage(scene,knocks,shadow,items){
 const mats=[true,false].map(w=>new T.MeshStandardMaterial({vertexColors:true,map:w?woodTex:null,roughness:.78})),root=group(scene),hidden=new T.Matrix4().makeScale(0,0,0)
 const shade=ao(new T.Group(),0,0,0,1,1);survey();let kinds=null,shadeSet=null,propsKey='',goneKey='',list=[],goneSet=new Set()
 const build=()=>{kinds=make.map(f=>{const g=new T.Group();f(g);return {parts:merge(g),sets:[]}})}
 const at=(k,x,y,z,a)=>new T.Matrix4().makeRotationY(a).setPosition(x,y,z)
 function lay(props,gone){ // yer ve patlamış olanlar
  const pk=props?props.map(q=>q.join()).join(';'):'',gk=(gone||[]).join();if(kinds&&pk===propsKey&&gk===goneKey)return
  goneKey=gk;goneSet=new Set(gone||[]);shadow()
  decor.forEach((d,j)=>{const off=goneSet.has(j+5000);if(!!d.off===off)return;d.off=off;d.o.visible=!off;for(const r of d.raw){r.a.setMatrixAt(r.i,off?hidden:r.im);r.a.instanceMatrix.needsUpdate=true}})
  if(!kinds||pk!==propsKey){
   propsKey=pk;if(!kinds)build()
   for(const k of kinds){k.sets.forEach(m=>{root.remove(m);m.dispose()});k.sets=[]}if(shadeSet){root.remove(shadeSet);shadeSet.dispose()}
   list=[...(props||[]).map((q,j)=>[...q,j]),...fixtures.map((q,j)=>[...q,j+2000])].map(([k,x,z,a,id])=>({k,x,z,a,id,y:ground(x,z)}))
   kinds.forEach((k,i)=>{const n=list.filter(q=>q.k===i).length;if(n)k.sets=k.parts.map(([g,w])=>{const m=new T.InstancedMesh(g,mats[w?0:1],n);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;root.add(m);return m})})
   shadeSet=new T.InstancedMesh(shade.geometry,shade.material,list.length||1);shadeSet.frustumCulled=false;root.add(shadeSet)
  }
  const n={};list.forEach((q,j)=>{const off=goneSet.has(q.id),m=off?hidden:at(q.k,q.x,q.y,q.z,q.a),i=n[q.k]=(n[q.k]??-1)+1;kinds[q.k].sets.forEach(s=>{s.setMatrixAt(i,m);s.instanceMatrix.needsUpdate=true})
   const [w,d]=shadeOf(q.k);shadeSet.setMatrixAt(j,off?hidden:new T.Matrix4().makeRotationY(q.a).multiply(new T.Matrix4().makeRotationX(-PI/2)).scale(new T.Vector3(w,d,1)).setPosition(q.x,q.y+.011,q.z))});if(shadeSet)shadeSet.instanceMatrix.needsUpdate=true
 }
 function costume(k){
  const g=group(scene);if(k>299){
   const d=decor[k-300],n=group(g),i=g.userData.in=group(n),turn=Math.abs(sin(d.front))>.5;n.rotation.y=-d.front;if(d.mount==='duvar')n.position.z=turn?d.hw:d.hd
   i.position.set(-d.cx,-d.box.min.y,-d.cz)
   for(const p of d.parts){const m=p.sprite?new T.Sprite(p.c):new T.Mesh(p.g,p.c);p.l.decompose(m.position,m.quaternion,m.scale);m.castShadow=m.receiveShadow=!!p.cast;i.add(m)}
   batch(i);g.position.y=-50}
  else if(k>199){const c=items()[k-200].clone();c.position.set(0,size(k-200)*(k===208||k===209?.5:1),0);c.rotation.set(0,0,0);c.scale.setScalar(1);c.visible=true;g.add(c);const w=size(k-200)*3;ao(g,0,.002,0,w,w)}
  else if(k>99){const c=knocks.list[k-100].b.clone();c.position.set(0,0,0);c.rotation.set(0,0,0);c.traverse(o=>{o.visible=true});g.add(c)}
  else{if(!kinds)build();for(const [b,w] of kinds[k].parts){const m=new T.Mesh(b,mats[w?0:1]);m.castShadow=m.receiveShadow=true;g.add(m)}ao(g,0,.002,0,...shadeOf(k))}
  return g
 }
 const wear=[];let moved=0,shadowAt=0
 // patlama parçaları
 const N=90,bits=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.8}),N),B=Array.from({length:N},()=>({life:0,p:new T.Vector3(),v:new T.Vector3(),r:0,s:.1}));bits.frustumCulled=false;bits.visible=false;scene.add(bits);for(let i=0;i<N;i++){bits.setMatrixAt(i,hidden);bits.setColorAt(i,new T.Color('#fff'))}let bn=0
 const tint=['#aa5a33','#d79053','#4f8fb8','#6f7f86','#d8412f','#e8822c','#d5412a','#7a5a9e','#aa5a33','#3f86a2','#70331e','#3c6fb0','#3f8fc4','#c93a2c','#4f9a4a','#c99a62','#a9713f','#ef6a2c','#b9c4c9','#3f8a3c','#d15132','#21746b','#c98a55','#e5738a','#f4d35e','#69cbd8','#6fb055','#59636e','#c93a2c','#b43e25','#e9efe6']
 const beam=new T.Mesh(new T.CylinderGeometry(1,1,1,10,1,true),new T.MeshBasicMaterial({color:0xff8cf0,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false})),flash=new T.Mesh(new T.SphereGeometry(1,18,12),beam.material.clone());beam.visible=flash.visible=false;scene.add(beam,flash);let beamT=0,flashT=0
 const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),W=new T.Vector3()
 const api={
  lay,wear,
  update(g,t,dt,self){ // self: kendi anlık yerim
   const on=g.mode==='hide'&&g.hide;lay(on?g.hide.props:null,on?g.hide.gone:null)
   knocks.list.forEach((q,j)=>{q.o.visible=!goneSet.has(j+1000)})
   for(let i=0;i<Math.max(g.people.length,wear.length);i++){
    const p=g.people[i],k=running(g)&&p&&p.prop!=null?p.prop:null;let w=wear[i]
    if(w&&w.k!==k){scene.remove(w.o);wear[i]=w=null;moved=1}
    if(k==null)continue
    const me=i===g.you,a=me?self.yaw:p.yaw,own=k>299&&decor[k-300].mount?decor[k-300]:null;let x=me?self.x:p.x,z=me?self.z:p.z,y=(me?self.y:p.y||0)+Math.max(ground(x,z),WATER-.25),face=null
    if(own){const q=hang(own,x,z,a);[x,y,z]=q;if(own.mount==='duvar'&&q[3]!==a)face=q[3]}
    if(!w){w=wear[i]={k,o:costume(k),a:a+PI,x,y,z};moved=1}
    if(me?self.walk:p.walk)w.a+=Math.atan2(sin(a+PI-w.a),cos(a+PI-w.a))*(1-Math.exp(-dt*12))
    const e=me?1:1-Math.exp(-dt*14),d=Math.abs(x-w.x)+Math.abs(z-w.z);if(d>.004)moved=1;if(d>4){w.x=x;w.z=z}w.x+=(x-w.x)*e;w.z+=(z-w.z)*e;w.y+=(y-w.y)*e
    if(face!=null)w.a=face;w.o.position.set(w.x,w.y,w.z);w.o.rotation.y=w.a
   }
   if(moved&&t>shadowAt){shadowAt=t+.12;moved=0;shadow()}
   let live=false;B.forEach((b,i)=>{if(b.life<=0)return;b.life-=dt;live=true;b.v.y-=9*dt;b.p.addScaledVector(b.v,dt);const lo=ground(b.p.x,b.p.z)+b.s*.5;if(b.p.y<lo){b.p.y=lo;b.v.y*=-.35;b.v.x*=.7;b.v.z*=.7}b.r+=dt*7;const s=b.s*Math.min(1,Math.max(0,b.life)*3);bits.setMatrixAt(i,M.compose(b.p,Q.setFromEuler(E.set(b.r,b.r*.7,0)),V.set(s,s*.7,s*1.2)))})
   bits.visible=live;if(live)bits.instanceMatrix.needsUpdate=true
   beamT-=dt;beam.visible=beamT>0;beam.material.opacity=Math.max(0,beamT/.22);flashT-=dt;flash.visible=flashT>0;if(flashT>0){flash.material.opacity=flashT*2;flash.scale.setScalar(.25+(.35-flashT)*2.6)}
  },
  boom(from,to,kind,big){
   W.set(...to);const l=from.distanceTo(W)||.01;beam.position.lerpVectors(from,W,.5);beam.quaternion.setFromUnitVectors(V.set(0,1,0),M.lookAt(W,from,new T.Vector3(0,1,0))&&new T.Vector3().copy(W).sub(from).normalize());beam.scale.set(.035,l,.035);beamT=.22
   if(kind==null&&!big)return
   flash.position.copy(W);flashT=.35;const c=new T.Color(kind==null?'#efac46':kind>299?decor[kind-300].color:kind>199?'#e2a03c':kind>99?'#c8643c':tint[kind])
   for(let i=0;i<(big?40:24);i++){const b=B[bn],a=Math.random()*TAU,s=1+Math.random()*2.6;b.life=.9+Math.random()*.7;b.p.copy(W);b.v.set(cos(a)*s,1.5+Math.random()*3.2,sin(a)*s);b.r=Math.random()*6;b.s=.05+Math.random()*.1;bits.setColorAt(bn,big&&i%3===0?new T.Color('#ffd86b'):c.clone().offsetHSL(0,0,(Math.random()-.5)*.18));bn=(bn+1)%N}
   bits.instanceColor.needsUpdate=true
  },
  bump(g,x,z,nx,nz,y){ // eşyanın içine doğru yürünmez; saklananla gerçek eşya aynı davranır
   if(!g.hide||g.mode!=='hide')return false
   const into=(X,Z,r,h)=>{if(y>h-.12)return false;const d=Math.hypot(nx-X,nz-Z);return d<r*.8+.2&&d<Math.hypot(x-X,z-Z)}
   if(list.some(q=>q.id<2000&&!goneSet.has(q.id)&&into(q.x,q.z,...bodyOf(q.k))))return true
   return running(g)&&g.people.some((p,i)=>i!==g.you&&p?.prop!=null&&wear[i]&&into(wear[i].x,wear[i].z,...bodyOf(wear[i].k)))
  },
  aim(g,r,x,z,reach,seek,buddies){ // ışının değdiği ilk eşya ya da kişi
   const o=r.origin,d=r.direction;let wall=0;while(wall<reach+3){const X=o.x+d.x*wall,Y=o.y+d.y*wall,Z=o.z+d.z*wall;if(wall>.4&&(!inside(X,Z,0,Y)&&!(Y>4.6&&outside(X,Z))||Y<ground(X,Z)))break;wall+=.08}
   let best=null;const q=d.x*d.x+d.z*d.z,put=(t,id,k,X,Y,Z,R,h)=>{
    if(Math.hypot(X-x,Z-z)>reach)return;R+=.03;const ox=o.x-X,oz=o.z-Z,b=ox*d.x+oz*d.z,c=ox*ox+oz*oz-R*R,D=b*b-q*c;if(D<0||q<1e-6)return
    let s=Math.max(0,(-b-Math.sqrt(D))/q),e=(-b+Math.sqrt(D))/q;if(e<0)return
    let y=o.y+d.y*s;if(y>Y+h+.04||y<Y-.04){const s2=((y>Y+h?Y+h:Y)-o.y)/d.y;if(!(s2>=s&&s2<=e))return;s=s2}
    if(s<wall+.1&&(!best||s<best.s))best={t,id,k,s,x:X,z:Z,y:Y,h,r:R}
   }
   const len=Math.sqrt(q)||1e-6,look=(t,id,k,d,m)=>{const s=touch(d,m,o,r.direction);if(s>=0&&s*len<=reach+.5&&s<wall+.12&&(!best||s<best.s))best={t,id,k,s,x:m.elements[12],z:m.elements[14]}}
   decor.forEach((e,j)=>{if(!e.off)look('o',j,j+300,e,e.o.matrixWorld)})
   list.forEach(p=>{if(!goneSet.has(p.id))put(p.id<2000?'d':'f',p.id%2000,p.k,p.x,p.y,p.z,...bodyOf(p.k))})
   movers.forEach((m,j)=>{if(!goneSet.has(j+1000))put('m',j,j+100,m.x,m.y,m.z,...bodyOf(j+100))})
   for(const k of floorItems){const q=g.items?.[k];if(q&&q.by<0&&!goneSet.has(k+3000))put('i',k,k+200,q.x,q.y-size(k),q.z,Math.max(k<8?.1:.16,size(k)),size(k)*2)}
   if(seek)g.people.forEach((p,i)=>{if(role(g,i)!=='hider')return;const w=wear[i];if(w&&w.k>299){w.o.updateWorldMatrix(true,true);look('p',i,w.k,decor[w.k-300],w.o.userData.in.matrixWorld)}else if(w)put('p',i,w.k,w.x,w.y,w.z,...bodyOf(w.k));else if(buddies[i]?.root.visible){const b=buddies[i].root.position;put('p',i,null,b.x,b.y,b.z,.32,1.5)}})
   const s=best?best.s:Math.min(wall,reach);return {best,at:[o.x+d.x*s,o.y+d.y*s,o.z+d.z*s].map(v=>+v.toFixed(2))}
  }
 }
 return api
}
export {nameOf}
