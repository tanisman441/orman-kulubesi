import * as T from './three.js'
import {decor} from './harita.js'
import {RoundedBoxGeometry} from './rounded.js'
export {T}
export const PI=Math.PI,TAU=PI*2,cos=Math.cos,sin=Math.sin
let seed=619
export const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
export const pick=a=>a[Math.floor(rnd()*a.length)]
export function tex(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
}
export const woodTex=tex(512,128,(g,w,h)=>{
 g.fillStyle='#fbe9d8';g.fillRect(0,0,w,h)
 for(let i=0;i<550;i++){
  let x=rnd()*w,y=rnd()*h
  g.strokeStyle=pick(['#73301519','#c8692514','#fff8e143','#5624070a']);g.lineWidth=.4+rnd()*2
  g.beginPath();g.moveTo(x-170,y);g.bezierCurveTo(x-114,y+7*rnd(),x+13,y-6*rnd(),x+rnd()*240,y);g.stroke()
 }
 for(let i=0;i<5;i++){let x=rnd()*w,y=rnd()*h;for(let k=1;k<6;k++){g.beginPath();g.ellipse(x,y,k*6,k*1.12,0,0,TAU);g.strokeStyle='#7e3c1918';g.lineWidth=.75;g.stroke()}}
})
const cache=new Map(),materials=new Map()
function geo(key,make){if(!cache.has(key))cache.set(key,make());return cache.get(key)}
export function mat(c){
 if(c?.isMaterial)return c
 if(materials.has(c))return materials.get(c)
 let m=typeof c==='string'&&c[0]==='!'?new T.MeshBasicMaterial({color:c.slice(1),toneMapped:false}):
 new T.MeshStandardMaterial({color:typeof c==='string'&&c[0]==='@'?c.slice(1):c,map:typeof c==='string'&&c[0]==='@'?woodTex:null,roughness:.78})
 materials.set(c,m);return m
}
export function group(p,x=0,y=0,z=0,a=0){
 let b=new T.Group();p.add(b);b.position.set(x,y,z);b.rotation.y=a;return b
}
// Saklambaçta dönüşülen ve patlayan ev eşyası: ad, asılı mı ('duvar'/'tavan'), yüzünün yönü
export function item(p,name,mount='',front=0,x=0,y=0,z=0,a=0){const o=group(p,x,y,z,a);o.userData.d=decor.length;decor.push({name,mount,front,o,raw:[]});return o}
export function survey(){ // sahne kurulunca: her eşyanın parçaları, yeri ve ölçüsü
 const inv=new T.Matrix4(),v=new T.Vector3(),B=new T.Box3()
 for(const d of decor){
  const o=d.o;o.updateWorldMatrix(true,true);inv.copy(o.matrixWorld).invert()
  d.parts=d.raw.map(r=>({g:r.g,c:r.c,cast:r.cast,l:inv.clone().multiply(r.w)}))
  const walk=n=>{for(const c of n.children){if(c.userData.d!=null)continue;if((c.isMesh||c.isSprite)&&!c.isInstancedMesh)d.parts.push({g:c.geometry,c:c.material,cast:c.castShadow,l:inv.clone().multiply(c.matrixWorld),soft:c.isSprite||c.material===ink,sprite:c.isSprite});walk(c)}};walk(o)
  const b=d.box=new T.Box3();for(const p of d.parts){p.i=p.l.clone().invert();if(p.soft)continue;p.g.boundingBox||p.g.computeBoundingBox();p.b=p.g.boundingBox;b.union(B.copy(p.b).applyMatrix4(p.l))}
  const e=o.matrixWorld.elements;b.getCenter(v);d.cx=v.x;d.cz=v.z;d.hw=(b.max.x-b.min.x)/2;d.hd=(b.max.z-b.min.z)/2;d.h=b.max.y-b.min.y;d.a=Math.atan2(e[8],e[0]);v.applyMatrix4(o.matrixWorld);d.x=v.x;d.z=v.z;d.y0=e[13]+b.min.y
  d.up=[];for(let n=o.parent;n;n=n.parent)if(n.userData.d!=null)d.up.push(n.userData.d)
  d.color=d.parts.find(p=>!p.soft)?.c.color?.getStyle()||'#aa5a33'
 }
}
function mesh(p,g,c,x,y,z){
 let m=new T.Mesh(g,mat(c));m.position.set(x,y,z);m.receiveShadow=m.castShadow=!m.material.isMeshBasicMaterial;p.add(m);return m
}
export function box(p,c,x,y,z,w,h,d,r=0){
 let m=mesh(p,r?geo([w,h,d,r].join(','),()=>new RoundedBoxGeometry(w,h,d,1,r)):geo('cube',()=>new T.BoxGeometry()),c,x,y,z)
 if(!r)m.scale.set(w,h,d)
 return m
}
export function egg(p,c,x,y,z,w,h=w,d=w,segments=12){
 const m=mesh(p,geo('egg'+segments,()=>new T.SphereGeometry(1,segments,Math.ceil(segments*.72))),c,x,y,z)
 m.scale.set(w,h,d);return m
}
export function cyl(p,c,x,y,z,r,h,b=r,n=24){
 const m=mesh(p,geo('c'+n+':'+r/b,()=>new T.CylinderGeometry(r/b,1,1,n)),c,x,y,z)
 m.scale.set(b,h,b);return m
}
export function ring(p,c,x,y,z,r,t,flat=true){
 const m=mesh(p,geo('r'+r+':'+t,()=>new T.TorusGeometry(r,t,8,40)),c,x,y,z)
 if(flat)m.rotation.x=PI/2;return m
}
export function line(p,c,path,t=.018){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(path.map(q=>new T.Vector3(...q))),path.length*4,t,6,false),c,0,0,0)
}
export function bar(p,c,a,b,r){
 const A=new T.Vector3(...a),B=new T.Vector3(...b),mid=A.clone().lerp(B,.5)
 let m=cyl(p,c,...mid.toArray(),r,A.distanceTo(B),r,9);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return m
}
export function plane(p,c,x,y,z,w,h,flat=false){
 const m=mesh(p,geo('p',()=>new T.PlaneGeometry()),c,x,y,z);m.scale.set(w,h,1)
 if(flat)m.rotation.x=-PI/2;return m
}
const blur=tex(128,128,g=>{let l=g.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,'white');l.addColorStop(.32,'#ffffffac');l.addColorStop(.72,'#ffffff27');l.addColorStop(1,'#ffffff00');g.fillStyle=l;g.fillRect(0,0,128,128)})
const ink=new T.MeshBasicMaterial({color:0x310e06,map:blur,transparent:true,opacity:.72,depthWrite:false})
export function ao(p,x,y,z,w,d){
 const m=plane(p,ink,x,y+.009,z,w,d,true);m.castShadow=m.receiveShadow=false;return m
}
const gm=new Map()
export function glow(p,x,y,z,size,color=0xffad51,alpha=.33){
 const key=color+'-'+alpha
 if(!gm.has(key))gm.set(key,new T.SpriteMaterial({color,map:blur,transparent:true,opacity:alpha,blending:T.AdditiveBlending,depthWrite:false,fog:false}))
 const s=new T.Sprite(gm.get(key));s.position.set(x,y,z);s.scale.setScalar(size);p.add(s);return s
}
export function light(p,x,y,z,color,power,reach){
 const l=new T.PointLight(color,power,reach,1.6);l.position.set(x,y,z);p.add(l);return l
}
export function batch(root){
 root.updateWorldMatrix(true,true)
 const inverse=root.matrixWorld.clone().invert(),groups=new Map()
 root.traverse(b=>{
  if(!b.isMesh||b.isInstancedMesh||b.material.transparent)return
  let k=[b.geometry.id,b.material.map&&b.material.map!==woodTex||b.material.bumpMap?b.material.id:b.material.map?'wood':b.material.type,b.castShadow,b.receiveShadow].join(' ')
  if(!groups.has(k))groups.set(k,[]);groups.get(k).push(b)
 })
 for(let list of groups.values()){
  if(list.length<2)continue
  const m=list[0],material=m.material.clone()
  material.color.set(0xffffff)
  const a=new T.InstancedMesh(m.geometry,material,list.length)
  a.castShadow=m.castShadow;a.receiveShadow=m.receiveShadow
  list.forEach((n,i)=>{a.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inverse,n.matrixWorld));a.setColorAt(i,n.material.color);let q=n;while(q&&q.userData.d==null)q=q.parent;if(q){const im=new T.Matrix4();a.getMatrixAt(i,im);decor[q.userData.d].raw.push({g:n.geometry,c:n.material,cast:n.castShadow,w:n.matrixWorld.clone(),a,i,im})}n.removeFromParent()})
  root.add(a)
 }
}
export function label(text,color='#fff1c9',size=56){
 const map=tex(512,100,g=>{g.font='bold '+size+'px "Trebuchet MS", Arial';g.lineWidth=10;g.textAlign='center';g.lineJoin='round';g.strokeStyle='#402011';g.strokeText(text,256,68,486);g.fillStyle=color;g.fillText(text,256,68,486)})
 return new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,toneMapped:false}))
}
