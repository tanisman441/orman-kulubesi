// Ada Parkuru'nun geometrisi ve fiziği: istasyonlar, zemin, düşme, atış. Kurallar da çizim de bunu kullanır.
const {abs,hypot,sin,floor,min,max,PI}=Math
export const AZ=200,LANES=[-6,-2,2,6],HALF=1.4,GAP=1.3,WET=-.95
export const inArena=(x,z)=>abs(x)<14&&z>AZ-7&&z<AZ+72
const lerp=(p,s)=>{for(let i=1;i<p.length;i++)if(s<=p[i][0]){const [a,u]=p[i-1],[b,v]=p[i];return u+(v-u)*(s-a)/(b-a)}return p.at(-1)[1]}
export const BEAM=[[0,0],[.6,0],[2.9,.75],[5.4,-.75],[7.4,0],[8,0]],POSTS=[[1.3,.45],[2.85,-.45],[4.4,.45],[5.95,-.45],[7.45,.2]],PADS=[[-.7,1.5],[.7,1.5],[-.7,3.1],[.7,3.1]],BALLS=[2.4,4.5,6.6],BARS=[1.5,3.6,5.7],SACK=[-.75,1.1],BIN=[.75,4.6]
const pit=(s,l)=>s>.6&&s<l-.6
// ad, boy, ipucu, zemin, botun yolu (yana kayma), botun zıplaması, botun süresi
export const stations=[
 {n:'Engeller',l:7.2,tip:'Boşluk ile engellerin üstünden atla',g:(u,s)=>BARS.some(b=>abs(s-b)<.13)?.5:0,u:()=>0,hop:s=>max(0,...BARS.map(b=>.75*(1-((s-b)/.95)**2))),t:2.7},
 {n:'Denge kütüğü',l:8,tip:'Kütüğün üstünde kal, düşersen baştan',g:(u,s)=>!pit(s,8)?0:abs(u-lerp(BEAM,s))<.33?.1:WET,u:s=>lerp(BEAM,s),t:4},
 {n:'Sürünme',l:6.4,tip:'C basılı tut, ağın altından sürün',g:()=>0,u:()=>0,low:s=>s>.7&&s<5.7,t:4},
 {n:'Kazıklar',l:9,tip:'Kazıktan kazığa atla',g:(u,s)=>!pit(s,8.8)?0:POSTS.some(([a,b])=>hypot(s-a,u-b)<.46)?.15:WET,u:s=>lerp([[0,0],[.6,.3],...POSTS,[8.2,0],[9,0]],s),hop:s=>{const p=[.4,...POSTS.map(q=>q[0]),8.5];for(let i=1;i<p.length;i++)if(s>p[i-1]&&s<p[i]){const q=(s-p[i-1])/(p[i]-p[i-1]);return 2*q*(1-q)}return 0},t:4.6},
 {n:'Bulmaca',l:6,tip:'Renklere tabeladaki sırayla bas, kapı açılsın',g:()=>0,gate:4.9,u:s=>lerp([[0,0],[1.5,-.7],[2.3,.7],[3.1,-.7],[4.6,0],[6,0]],s),t:5.6},
 {n:'Tırmanma',l:7,tip:'Boşluk ile basamak basamak tırman, öbür yandan kay',g:(u,s)=>s<1?0:s<1.95?.5:s<2.9?1:s<3.9?1.5:s<6?1.5*(6-s)/2.1:0,u:()=>0,hop:s=>max(0,...[1,1.95,2.9].map(b=>.55*(1-((s-b)/.6)**2))),t:4},
 {n:'Sallanan gülleler',l:9,tip:'Gülle geçince koş, çarparsa suya düşersin',g:(u,s)=>!pit(s,9)?0:abs(u)<.52?.1:WET,u:()=>0,t:5.2},
 {n:'Kum torbası',l:6.6,tip:'İki torbayı sırayla sepete taşı, kapı açılsın',g:()=>0,gate:5.7,u:s=>lerp([[0,0],[1.1,-.75],[4.6,.75],[6.6,0]],s),t:8.5}
]
export const games=[
 {n:'Halka atma',tip:'Halkayı çubuklara geçir',r:.36,y:.62,at:[[-.75,3.4],[0,4.3],[.75,5.2]]},
 {n:'Hedef devirme',tip:'Topla kutuları devir',r:.38,at:[[-.85,4.2,1],[0,5,1.75],[.85,4.2,1.35]]},
 {n:'Kum torbası atışı',tip:'Torbayı delikten geçir',r:.34,y:.6,at:[[0,4.6]]},
 {n:'Basket',tip:'Topu potadan geçir',r:.31,y:2.6,at:[[0,4.4]]}
]
export function build(order){let s=0;const list=order.map(k=>{const q={k,s0:s,s1:s+stations[k].l};s=q.s1+GAP;return q});return {order:order.join(),list,E:s}}
let track=null
export const setTrack=order=>{if(!order){track=null;return null}if(track?.order!==order.join())track=build(order);return track}
export const laneOf=x=>LANES.findIndex(l=>abs(x-l)<=HALF+.01)
const find=s=>track?.list.find(q=>s>=q.s0&&s<q.s1)
export function height(x,z){const l=laneOf(x);if(l<0)return 0;const q=find(z-AZ);return q?stations[q.k].g(x-LANES[l],z-AZ-q.s0):0}
export const ball=(j,lane,t)=>1.3*sin(t*1.9+j*2.1+lane*1.3) // güllenin yana kayması
export const runner=()=>({open:{},seq:[],pad:-1,sacks:0,carry:false,wet:0,vx:0,check:-1.5,falls:0,ev:''})
export const crawling=(x,z)=>{const q=laneOf(x)>=0&&find(z-AZ);return !!q&&!!stations[q.k].low?.(z-AZ-q.s0)}
export function go(r,lane,x,z,h,nx,nz,low,on){ // bir adım: geçilebilen eksende ilerler. h: ayağın yüksekliği
 const c=LANES[lane],ok=(X,Z)=>{
  const s=Z-AZ,old=z-AZ;if(abs(X-c)>1.2||s<-2.8||s>(on?track.E+1.6:-.3)&&s>old)return false
  if(height(X,Z)-h>.3)return false
  for(const q of track.list){const S=stations[q.k],a=s-q.s0;if(S.low?.(a)&&!low)return false;if(S.gate&&!r.open[q.k]&&a>S.gate-.25&&old-q.s0<=S.gate+.1)return false}
  return true}
 if(ok(nx,z))x=nx;if(ok(x,nz))z=nz;return [x,z]
}
export function after(r,race,lane,x,z,y,t,dt){ // düşme, bulmaca, torba, gülle. Dönen: yeni yer
 const c=LANES[lane],s=z-AZ,q=find(s);r.ev=''
 if(r.vx){const X=max(c-1.2,min(c+1.2,x+r.vx*dt));x=X;r.vx*=Math.exp(-dt*3);if(abs(r.vx)<.3)r.vx=0}
 if(q&&s-q.s0<.7)r.check=max(r.check,q.s0-.4)
 if(!q)return [x,z,false]
 const S=stations[q.k],u=x-c,a=s-q.s0
 if(height(x,z)<-.5&&y<.12){r.wet+=dt;if(r.wet>.45){r.wet=0;r.vx=0;r.falls++;r.ev='fall';return [c,AZ+r.check,true]}}else r.wet=0
 if(q.k===4&&!r.open[4]){
  const p=y<.1?PADS.findIndex(([b,d])=>hypot(u-b,a-d)<.44):-1
  if(p!==r.pad){r.pad=p;if(p>=0&&!r.seq.includes(p)){if(race.seq[r.seq.length]===p){r.seq.push(p);r.ev='ok';if(r.seq.length===3){r.open[4]=true;r.ev='open'}}else{r.seq=[];r.ev='no'}}}
 }
 if(q.k===7&&!r.open[7]){
  if(!r.carry&&hypot(u-SACK[0],a-SACK[1])<.62){r.carry=true;r.ev='ok'}
  if(r.carry&&hypot(u-BIN[0],a-BIN[1])<.68){r.carry=false;r.sacks++;r.ev='ok';if(r.sacks>1){r.open[7]=true;r.ev='open'}}
 }
 if(q.k===6&&!r.vx)BALLS.forEach((b,j)=>{const w=ball(j,lane,t);if(abs(a-b)<.5&&abs(u-w)<.6&&y<1.2){r.vx=(u>=w?1:-1)*5;r.ev='hit'}})
 return [x,z,false]
}
// Atış: aynı girdiyle herkeste aynı sonuç. from [x,y,z], v [x,y,z]; down: devrilmiş kutular
export function toss(game,lane,E,from,v,down=[]){
 const G=games[game],c=LANES[lane],z0=AZ+E+1.8,dt=1/60,path=[];let [x,y,z]=from,[vx,vy,vz]=v,hit=-1,done=false
 for(let n=0;n<240&&!done;n++){
  if(n%3===0)path.push([+x.toFixed(3),+y.toFixed(3),+z.toFixed(3)])
  const py=y,pz=z;vy-=9*dt;x+=vx*dt;y+=vy*dt;z+=vz*dt
  if(game===3&&pz<z0+4.8&&z>=z0+4.8&&y>2.45&&y<3.6&&abs(x-c)<.72){z=pz;vz*=-.4}
  G.at.forEach(([u,d,h],i)=>{if(done)return;const X=c+u,Z=z0+d
   if(game===1){if(!down.includes(i)&&hypot(x-X,y-h,z-Z)<G.r){hit=i;done=true}}
   else if(vy<0&&py>=G.y&&y<G.y&&hypot(x-X,z-Z)<G.r){hit=i;done=true;x=X;z=Z}})
  if(y<.08){y=.08;done=true}
 }
 path.push([+x.toFixed(3),+y.toFixed(3),+z.toFixed(3)]);return {path,hit,t:path.length/20}
}
export const LOFT=[2.7,2,2.7,3.9] // atış kendiliğinden havalanır, oyuncu hedefe bakar
export const power=c=>2.6+6.4*c
export const release=(d,c,game)=>{const l=hypot(...d)||1,v=power(c);return [d[0]/l*v,d[1]/l*v+LOFT[game],d[2]/l*v].map(q=>+q.toFixed(3))}
export function aimAt(game,lane,E,from,i,miss=0){ // botun atışı
 const G=games[game],[u,d,h]=G.at[i],T=[.85,.7,.85,.88][game],X=LANES[lane]+u+miss,Y=h??G.y,Z=AZ+E+1.8+d+miss*.6
 return [(X-from[0])/T,(Y-from[1]+4.5*T*T)/T,(Z-from[2])/T].map(q=>+q.toFixed(3))
}
export function botAt(race,i,now){ // botun yeri yalnızca saate bağlı, ağdan gitmez
 const b=race.bots[i],lane=race.lanes[i],c=LANES[lane],t=(now-race.t0)/1000,T=build(race.order),still={x:c,z:AZ-1.5,y:0,yaw:PI,pitch:0,walk:false,run:false,low:false,pose:0,rest:-1}
 if(race.stage==='ready'||t<=0)return still
 for(let k=0,at=0;k<T.list.length;k++){
  const q=T.list[k],S=stations[q.k],from=k?q.s0-GAP:-1.5,len=q.s1-from;if(t>=at+b.t[k]){at+=b.t[k];continue}
  const s=from+len*(t-at)/b.t[k],a=s-q.s0
  return {...still,x:c+(a>0?S.u(a):0),z:AZ+s,y:a>0?max(0,S.hop?.(a)||0):0,walk:true,run:!S.low?.(a),low:!!S.low?.(a)}
 }
 return {...still,z:AZ+min(T.E+1.3,T.E-GAP+4.2*(t-b.t.reduce((p,v)=>p+v,0)))}
}
export const botEnd=(race,i)=>race.t0+race.bots[i].t.reduce((p,v)=>p+v,0)*1000+700
