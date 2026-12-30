// Kulübenin planı: odalar, kapılar, engeller, oturulan yerler, devrilen eşyalar. Kurallar da çizim de bunu kullanır.
const {PI,sin,cos,abs,hypot}=Math
export const angles=[0,PI,PI/2,-PI/2]
export const rooms=[[-7,7,-6,6],[-7,7,6,15],[7,17,6,15],[-14,-7,6,15],[-5,5,15,22],[-26,-17,17,26]] // kulübe, salon, oyun odası, mutfak, market, sinema
export const doors=[[0,6,0],[7,10.5,1],[-7,10.5,1],[0,15,0],[-9,15,0],[-17,21.5,1]] // x, z, x yönünde mi açılır
export const hoop={x:16.1,y:2.75,z:10.5,r:.3},dartboard={x:10.5,y:1.75,z:6.16,r:.45}
// Bahçe: çit içi alan, havuz, futbol sahası (orta x, iki kale çizgisi, yarım kale), trambolin
export const garden=[-17,17,15,40],pool=[4,13,26,34],WATER=-.12,field={x:-8,a:24.2,b:38.8,w:1.5,h:1.9},tramp=[11,18.7,1.45],pedestal=[1.75,9.6]
export const trees=[[-15.7,17],[-15.9,27.4],[-15.9,33],[15.6,16.8],[15.7,23.8],[15.8,31.5],[15.6,38.6],[1.6,38.7],[-15.8,38.9]]
export const benches=[[.2,29,-PI/2],[.2,33.5,-PI/2],[-12.6,15.9,0]],loungers=[[6,35.9],[8.5,35.9],[11,35.9]],grill=[1.9,23.4],parasol=[8.5,23.9]
export const outside=(x,z,r=0)=>z>190||x>garden[0]+.15+r&&x<garden[1]-.15-r&&z>garden[2]+.15+r&&z<garden[3]-.15-r&&!(abs(x)<5.15+r&&z<22.15+r)
import {inArena,height} from './pist.js'
import {inPlace,floor} from './arena.js'
export const inPool=(x,z)=>x>pool[0]&&x<pool[1]&&z>pool[2]&&z<pool[3]
export function ground(x,z){ // ayağın bastığı yükseklik
 if(z<15)return 0
 if(z>190)return z>290?floor(x,z):height(x,z)
 if(inPool(x,z)){const d=Math.min(1,Math.min(x-pool[0],pool[1]-x,z-pool[2],pool[3]-z)/1.1);return -.95*d*d*(3-2*d)}
 if(broken.some(d=>d.name==='Trambolin'))return 0
 const r=hypot(x-tramp[0],z-tramp[1]);return r<tramp[2]?.5*Math.min(1,(tramp[2]-r)/.25):0
}
export const level=(x,z)=>inPool(x,z)?WATER:ground(x,z)
const turn=(x,z,a,dx,dz)=>[x+cos(a)*dx+sin(a)*dz,z-sin(a)*dx+cos(a)*dz]
const kitchen=[0,1,2,3].map(k=>[-10.4+1.25*sin(k*PI/2+PI/4),12.5+1.25*cos(k*PI/2+PI/4),k*PI/2+PI/4+PI])
const desk=[[-.38,.97,PI],[.38,.97,PI],[1.45,-.09,-PI/2]].map(([dx,dz,a])=>[...turn(-3.6,-3.85,-.28,dx,dz),a-.28])
// koltuklar: x, z, yön, üçlü mü
export const sofas=[[5.42,-3.26,-.76,0],[4.01,4.88,PI,1],[-5.83,.72,PI/2,0],[-4,14,PI,1],[-6.05,12.4,PI/2,0],[4,14,PI,1],[6.05,12.4,-PI/2,0],[-5.95,8.4,PI/2,0],[13,14,PI,1],[9.6,14,PI,1],...[[-21.6,19.5],[-21.6,23.5],[-19.2,19.5],[-19.2,23.5]].map(([x,z])=>[x,z,-PI/2,1])]
export const bushes=[[-5.9,16],[5.9,16],[-5.9,21.3],[5.9,21.3],[16.2,20]]
// evin kendi eşyaları (tür numarası sakla.js'teki listede): hep çizilir, saklambaçta kılık olur ve patlar
export const fixtures=[...sofas.map(([x,z,a,two])=>[two?21:20,x,z,a]),...benches.map(([x,z,a])=>[22,x,z,a]),...loungers.map(([x,z],i)=>[23+i,x,z,0]),...bushes.map(([x,z])=>[26,x,z,0]),[27,...grill,0],[28,-17.8,24.9,0],[29,4.2,7.6,0],[30,-13.4,13.55,PI/2]]
export const screen={x:-25.8,y:2.45,z:21.5,w:6.6}
// devrilebilenler: tür, x, z, y, boy, renk/çiçek, yön
export const movers=[
 ...[[-6.11,2.72,2],[6.02,3.72,1.9],[6.26,-1.37,2.1],[-6,-3.6,2],[5.92,1.3,1.85],[-1.86,5.33,1.64],[1.86,5.33,1.64],
 [-6.35,14.3,1.8],[6.35,14.3,1.8],[1.5,6.6,1.5],[-1.5,6.6,1.5],[7.7,14.3,1.9],[16.3,14.3,1.9],[16.3,6.7,1.8],[-7.7,14.3,1.7],[-4.4,15.7,1.5],[4.4,15.7,1.5]].map(([x,z,s],i)=>({k:'pot',x,z,y:0,s,c:i%2,r:.24*s*.8,h:.8*s})),
 ...[[-4.65,-.89],[4.23,3.55],[-4,12.5],[4,12.5]].map(([x,z])=>({k:'pot',x,z,y:.68,s:.68,c:1,r:.18,h:1.3})),{k:'pot',x:-10.4,z:12.5,y:.86,s:.7,c:1,r:.18,h:1.4},
 ...[[4.91,-2.03],[2.29,4.9],[-5.81,1.86],[-2.1,14.2],[2.1,14.2],[8,6.8]].map(([x,z])=>({k:'lamp',x,z,y:0,s:1,r:.29,h:2.1})),
 ...desk.map(([x,z,a],i)=>({k:'chair',x,z,y:0,s:1,c:['#db9829','#3b7978','#ac5330'][i],a,r:.42,h:1.6})),
 ...kitchen.map(([x,z,a],i)=>({k:'chair',x,z,y:0,s:1,c:['#d15132','#3b8a80','#e2a03c','#7a5a9e'][i],a,r:.42,h:1.6})),
]
// oturulan yerler: x, z, yön, yükseklik, (varsa) devrilen eşya numarası
export const rests=[...sofas.flatMap(([x,z,a,two])=>(two?[-.54,.54]:[0]).map(dx=>[...turn(x,z,a,dx,.16),a,.76])),
 ...kitchen.map(([x,z,a],i)=>[x,z,a,.68,movers.length-4+i]),
 ...benches.flatMap(([x,z,a])=>[-.45,.45].map(dx=>[...turn(x,z,a,dx,.1),a,.56])),...loungers.map(([x,z])=>[x,z+.15,PI,.5])]
const solid=[[0,0,1.75],...angles.map(a=>[sin(a)*2,cos(a)*2,.54]),[-4.65,-.89,.61],[4.23,3.55,.62],[4.91,-2.03,.34],[2.29,4.9,.32],[-5.81,1.86,.32],
 [-4,12.5,.62],[4,12.5,.62],[-10.4,12.5,.95],[...pedestal,.3],[...grill,.45],[...parasol,.55],...trees.map(([x,z])=>[x,z,.38])]
// devrilenlerin yeri asayla değişebilir; engel de onunla taşınır
const fixed=solid.length,homes=movers.map(m=>[m.x,m.z,m.y,m.h]),marks=movers.map(m=>{const on=m.y===0&&(m.z>6||m.k==='chair'),e=[on?m.x:999,m.z,m.k==='chair'?.42:m.r*.8];solid.push(e);return [e,on]})
let lost=new Set() // saklambaçta patlatılanlar
// Sahnedeki öbür bütün eşyalar (tablo, avize, kitaplık, ağaç…): çizilirken art.js'teki item() ile kaydolur
export const decor=[]
let broken=[]
const foot=(d,x,z,m)=>{const u=x-d.x,v=z-d.z,c=cos(d.a),s=sin(d.a);return abs(u*c-v*s)<d.hw+m&&abs(u*s+v*c)<d.hd+m}
export const above=(id,items,kinds)=>{ // bu eşya patlayınca üstündekiler de gider
 const d=decor[id],top=d.y0+d.h,on=(x,y,z)=>!d.mount&&y>.3&&y<top+.3&&foot(d,x,z,0),out=[]
 movers.forEach((m,j)=>{if(on(m.x,m.y,m.z))out.push(j+1000)});for(const k of kinds){const q=items[k];if(q&&q.by<0&&on(q.x,q.y,q.z))out.push(k+3000)}
 decor.forEach((e,j)=>{if(e.up.includes(id))out.push(j+5000)});return out
}
const open=new Set();let freed=[];export const applyGone=a=>{
 broken=(a||[]).filter(k=>k>4999&&decor[k-5000]).map(k=>decor[k-5000]).filter(d=>!d.mount&&d.h>.2)
 freed=(a||[]).filter(k=>k>1999&&k<2003).map(k=>fixtures[k-2000])
 lost=new Set((a||[]).filter(k=>k>999&&k<2000).map(k=>k-1000));open.clear()
 for(const d of broken)for(let i=0;i<fixed;i++)if(foot(d,solid[i][0],solid[i][1],.05))open.add('s'+i)
 for(const k of a||[])if(k>1999&&k<3000){const [,x,z]=fixtures[k-2000];blocks.forEach((b,i)=>{if(x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])open.add('b'+i)});solid.forEach((q,i)=>{if(q[0]===x&&q[1]===z)open.add('s'+i)})}
}
export function applyMoved(o){
 movers.forEach((m,j)=>{const q=o?.[j],[hx,hz,hy,hh]=homes[j];[m.x,m.z]=q||[hx,hz];m.y=q?0:hy;m.h=hh-hy+m.y;m.a2=q?.[2];const [e,on]=marks[j];e[0]=!lost.has(j)&&(q||on)?m.x:999;e[1]=m.z;rests.forEach(r=>{if(r[4]===j){r[0]=m.x;r[1]=m.z;r[2]=q?q[2]:m.a}})})
}
// dikdörtgen engeller: x0, x1, z0, z1
const blocks=[...sofas.slice(3).map(([x,z,a,two])=>{const s=abs(cos(a))>.5,w=two?1.36:.72;return s?[x-w,x+w,z-.7,z+.7]:[x-.7,x+.7,z-w,z+w]}),
 [-6.3,-2.2,6,6.95],[3.1,5.3,6,7],[3.8,4.6,7.3,7.9],[-14,-12.75,6.4,12.3],[-14,-12.7,12.9,14.2],[11.7,12.7,6,6.95],[-3.4,-1.2,20.2,21],[1.2,3.4,20.2,21],[-5,-3.9,17,20],[3.9,5,17,20],...benches.map(([x,z,a])=>abs(cos(a))>.5?[x-.95,x+.95,z-.35,z+.35]:[x-.35,x+.35,z-.95,z+.95]),...loungers.map(([x,z])=>[x-.4,x+.4,z-.85,z+.85])]
// Kafes: kapısı eve bakan yüzde; kapalıyken içeridekiler çıkamaz
export const cage={x:-1.8,z:27,r:1.25,shut:false}
export const applyCage=v=>{cage.shut=!!v}
export const inCage=(x,z)=>abs(x-cage.x)<cage.r&&abs(z-cage.z)<cage.r
export const jailed=p=>cage.shut&&inCage(p.x,p.z)&&!atTable(p)&&!(p.rest>=0)
const bars=(x,z)=>{if(broken.some(d=>d.name==='Kafes'))return false;const dx=x-cage.x,dz=z-cage.z,d=Math.max(abs(dx),abs(dz));return d>cage.r-.3&&d<cage.r+.3&&!(!cage.shut&&dz<0&&abs(dx)<.4)}
export function offBars(x,z){ // kapı kapanınca parmaklığa denk gelen: içerideki içeri, dışarıdaki dışarı kayar
 if(!cage.shut||!bars(x,z))return [x,z]
 const dx=x-cage.x,dz=z-cage.z,d=Math.max(abs(dx),abs(dz)),k=(d<cage.r?.85:cage.r+.36)/d;return [cage.x+dx*k,cage.z+dz*k]
}
export const inside=(x,z,r=0,y=0)=>z>190?(z>290?inPlace(x,z):inArena(x,z)):rooms.some(([a,b,c,d])=>x>a+.15+r&&x<b-.15-r&&z>c+.15+r&&z<d-.15-r)||outside(x,z,r)||
 y<2.6&&doors.some(([a,b,s])=>{const [u,v]=s?[z-b,x-a]:[x-a,z-b];return abs(u)<.95-r&&abs(v)<.5+r})
export function clear(x,z){
 if(z>190)return z>290?inPlace(x,z):inArena(x,z)
 if(bars(x,z))return false
 if(solid.some(([a,b,r],i)=>!open.has('s'+i)&&hypot(x-a,z-b)<r+.245))return false
 if(broken.length&&inside(x,z,.3)&&broken.some(d=>foot(d,x,z,.3)))return true
 if(z<5.24&&abs(x)<6.06&&z>-5.24)return freed.some(f=>hypot(x-f[1],z-f[2])<1.2)||!(x<-1.51&&z< -2.24)&&!(x>-.34&&z<-4.57)&&!(x>4.28&&z< -2.22)&&!(x>2.26&&z>3.92)&&!(x< -5&&z>-.46)&&!(abs(x)>5.44&&(abs(z)>1.15||x>0))
 return (z>6||z>5.2&&abs(x)<.66)&&inside(x,z,.3)&&!blocks.some(([a,b,c,d],i)=>!open.has('b'+i)&&x>a-.245&&x<b+.245&&z>c-.245&&z<d+.245)
}
export const atTable=p=>!!p.sit&&!p.up
export const spot=p=>atTable(p)?[sin(angles[p.seat])*1.965,cos(angles[p.seat])*1.965]:p.rest>=0?rests[p.rest]:[p.x,p.z]
export const eye=p=>atTable(p)?[sin(angles[p.seat])*2.62,1.62,cos(angles[p.seat])*2.62]:p.rest>=0?[rests[p.rest][0],1.5,rests[p.rest][1]]:[p.x,(p.low?1.1:1.74)+(p.y||0)+ground(p.x,p.z),p.z]
export function exit(p){ // kalkınca ayakta durulacak yer
 const [x,z,a]=p.rest>=0?rests[p.rest]:[sin(angles[p.seat])*2,cos(angles[p.seat])*2,angles[p.seat]]
 for(let r=.5;r<3;r+=.1)for(const d of [0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4,PI]){const u=x+sin(a+d)*r,v=z+cos(a+d)*r;if(clear(u,v))return [u,v]}
 return [1.62,4.76]
}
// Asayla tutulan şey nerede: tutanın bakış yönünde, duvardan geçmeden. t: p oyuncu, i eşya, m devrilen
export function carry(p,h,r=.12){
 const c=cos(p.pitch||0),dx=-sin(p.yaw)*c,dy=sin(p.pitch||0),dz=-cos(p.yaw)*c,[ex,ey,ez]=eye(p),drop=h.t==='i'?0:h.t==='p'?.95:.6;let out=[p.x,ground(p.x,p.z)+.3,p.z]
 for(let d=.7;d<=h.d+.001;d+=.1){
  const x=ex+dx*d,z=ez+dz*d,y=Math.max((h.t==='i'?level(x,z)+r:ground(x,z)),Math.min(outside(x,z)?5:2.5,ey+dy*d-drop))
  if(!inside(x,z,.2,y))break
  out=[x,y,z]
 }
 return out
}
export function place(x,z,ok=()=>true){ // en yakın basılabilir yer
 for(let r=0;r<5;r+=.15)for(let k=0;k<(r?14:1);k++){const u=x+sin(k*.449)*r,v=z+cos(k*.449)*r;if(clear(u,v)&&ok(u,v)&&inside((x+u)/2,(z+v)/2))return [+u.toFixed(3),+v.toFixed(3)]}
 return null
}
