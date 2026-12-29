// Kulübenin planı: odalar, kapılar, engeller, oturulan yerler, devrilen eşyalar. Kurallar da çizim de bunu kullanır.
const {PI,sin,cos,abs,hypot}=Math
export const angles=[0,PI,PI/2,-PI/2]
export const rooms=[[-7,7,-6,6],[-7,7,6,15],[7,17,6,15],[-14,-7,6,15],[-5,5,15,22]] // kulübe, salon, oyun odası, mutfak, market
export const doors=[[0,6,0],[7,10.5,1],[-7,10.5,1],[0,15,0]] // x, z, x yönünde mi açılır
export const hoop={x:16.1,y:2.75,z:10.5,r:.3},dartboard={x:10.5,y:1.75,z:6.16,r:.45}
const turn=(x,z,a,dx,dz)=>[x+cos(a)*dx+sin(a)*dz,z-sin(a)*dx+cos(a)*dz]
const kitchen=[0,1,2,3].map(k=>[-10.4+1.25*sin(k*PI/2+PI/4),12.5+1.25*cos(k*PI/2+PI/4),k*PI/2+PI/4+PI])
const desk=[[-.38,.97,PI],[.38,.97,PI],[1.45,-.09,-PI/2]].map(([dx,dz,a])=>[...turn(-3.6,-3.85,-.28,dx,dz),a-.28])
// koltuklar: x, z, yön, üçlü mü
export const sofas=[[5.42,-3.26,-.76,0],[4.01,4.88,PI,1],[-5.83,.72,PI/2,0],[-4,14,PI,1],[-6.05,12.4,PI/2,0],[4,14,PI,1],[6.05,12.4,-PI/2,0],[-5.95,8.4,PI/2,0],[13,14,PI,1],[9.6,14,PI,1]]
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
 ...kitchen.map(([x,z,a],i)=>[x,z,a,.68,movers.length-4+i])]
const solid=[[0,0,1.75],...angles.map(a=>[sin(a)*2,cos(a)*2,.54]),[-4.65,-.89,.61],[4.23,3.55,.62],[4.91,-2.03,.34],[2.29,4.9,.32],[-5.81,1.86,.32],
 [-4,12.5,.62],[4,12.5,.62],[-10.4,12.5,.95],...movers.filter(m=>m.y===0&&(m.z>6||m.k==='chair')).map(m=>[m.x,m.z,m.k==='chair'?.42:m.r*.8])]
// dikdörtgen engeller: x0, x1, z0, z1
const blocks=[...sofas.slice(3).map(([x,z,a,two])=>{const s=abs(cos(a))>.5,w=two?1.36:.72;return s?[x-w,x+w,z-.7,z+.7]:[x-.7,x+.7,z-w,z+w]}),
 [-6.3,-2.2,6,6.95],[3.1,5.3,6,7],[3.8,4.6,7.3,7.9],[-14,-12.75,6.4,12.3],[-14,-12.7,12.9,14.2],[11.7,12.7,6,6.95],[-3.4,-1.2,20.2,21],[1.2,3.4,20.2,21],[-5,-3.9,17,20],[3.9,5,17,20]]
export const inside=(x,z,r=0,y=0)=>rooms.some(([a,b,c,d])=>x>a+.15+r&&x<b-.15-r&&z>c+.15+r&&z<d-.15-r)||
 y<2.6&&doors.some(([a,b,s])=>{const [u,v]=s?[z-b,x-a]:[x-a,z-b];return abs(u)<.95-r&&abs(v)<.5+r})
export function clear(x,z){
 if(solid.some(([a,b,r])=>hypot(x-a,z-b)<r+.245))return false
 if(z<5.24&&abs(x)<6.06&&z>-5.24)return !(x<-1.51&&z< -2.24)&&!(x>-.34&&z<-4.57)&&!(x>4.28&&z< -2.22)&&!(x>2.26&&z>3.92)&&!(x< -5&&z>-.46)&&!(abs(x)>5.44&&(abs(z)>1.15||x>0))
 return (z>6||z>5.2&&abs(x)<.66)&&inside(x,z,.3)&&!blocks.some(([a,b,c,d])=>x>a-.245&&x<b+.245&&z>c-.245&&z<d+.245)
}
export const atTable=p=>!!p.sit&&!p.up
export const spot=p=>atTable(p)?[sin(angles[p.seat])*1.965,cos(angles[p.seat])*1.965]:p.rest>=0?rests[p.rest]:[p.x,p.z]
export const eye=p=>atTable(p)?[sin(angles[p.seat])*2.62,1.62,cos(angles[p.seat])*2.62]:p.rest>=0?[rests[p.rest][0],1.5,rests[p.rest][1]]:[p.x,(p.low?1.1:1.74)+(p.y||0),p.z]
export function exit(p){ // kalkınca ayakta durulacak yer
 const [x,z,a]=p.rest>=0?rests[p.rest]:[sin(angles[p.seat])*2,cos(angles[p.seat])*2,angles[p.seat]]
 for(let r=.5;r<3;r+=.1)for(const d of [0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4,PI]){const u=x+sin(a+d)*r,v=z+cos(a+d)*r;if(clear(u,v))return [u,v]}
 return [1.62,4.76]
}
