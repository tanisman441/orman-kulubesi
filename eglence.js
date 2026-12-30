// Çiz Bakalım, Bomba Kimde ve Buz Pisti Sumo'nun kuralları. Odayı açan tarayıcıda çalışır.
import {clear,outside,inPool,ground,place,applyCage} from './harita.js'
import {SZ,DZ,BZ,BW,RINK,POOL,radius,facing} from './arena.js'
import {words,sketches,plan,put,check,LIMIT} from './cizim.js'
import {plain} from './parti.js'
const {random,floor,min,max,hypot,sin,cos,PI,abs,atan2}=Math
export const FUN={draw:'Çiz Bakalım',bomb:'Bomba Kimde',sumo:'Buz Pisti Sumo'},DRAW=80
export const funOn=g=>!!g?.fun&&g.phase!=='lobby'
export const kind=g=>funOn(g)?g.fun.k:''
export const funSet=g=>g.funSet||{to:3,laps:2}
export const inYard=(x,z)=>z>15.2&&z<100&&outside(x,z,.1)
export const alive=(g,i)=>!!g.fun?.alive?.includes(i)
const fail=t=>{throw Error(t)},pick=a=>a[floor(random()*a.length)]
const on=g=>g.people.map((p,i)=>p&&p.online!==false?i:-1).filter(i=>i>=0)
const event=(g,e)=>{const F=g.fun;F.evs=[...(F.evs||[]),{...e,n:F.evn=(F.evn||0)+1}].slice(-10)}
const inks=new WeakMap(),bots=new WeakMap()
export const ink=g=>{if(!inks.has(g))inks.set(g,{list:[],size:0});return inks.get(g)}
const brain=(g,i)=>{if(!bots.has(g))bots.set(g,{});return bots.get(g)[i]||={}}
function stand(g,i,x,z,yaw=facing(x,z)){const p=g.people[i];Object.assign(p,{x:+x.toFixed(2),z:+z.toFixed(2),y:0,yaw,walk:false,run:false,low:false,pose:0,hover:-1});p.epoch=(p.epoch||0)+1}
export function spot(g,i,late=false){ // bu oyunda kişinin duracağı yer
 const k=g.fun.k
 if(k==='draw'){const n=i%15;stand(g,i,((n%5)-2)*1.5+random()*.3,DZ-2.7-floor(n/5)*1.35,PI);return}
 if(k==='sumo'){const a=i*2.4+random()*.3;stand(g,i,13.2*sin(a),SZ+13.2*cos(a));return}
 const a=i*2.4,q=place(-.5+sin(a)*3.2,30+cos(a)*3.2,(x,z)=>inYard(x,z)&&!inPool(x,z))||[-3.4,24];stand(g,i,q[0],q[1],random()*6)
}
export function startFun(g,k){
 const old=g.fun
 for(const p of g.people)if(p)Object.assign(p,{sit:false,up:false,seat:null,rest:-1,score:0,hold:null,jail:false})
 g.phase='play';g.round=1;g.winner=null;g.pending=null;g.history=[];g.turn=-1
 g.fun={k,stage:'',evn:old?.evn||0,evs:[],...funSet(g),alive:[]}
 if(k==='draw'){Object.assign(g.fun,{page:0,by:-1,drawn:{},found:[],used:[]});on(g).forEach(i=>spot(g,i));nextDraw(g);return}
 if(k==='bomb'){g.cage=false;applyCage(false);grid=null}
 round(g)
}
function winners(g){let b=-1;on(g).forEach(i=>{if(b<0||g.people[i].score>g.people[b].score)b=i});return b}
function end(g,w){const F=g.fun;F.stage='end';F.win=w;F.ends=Date.now()+1e10;event(g,{k:'champ',i:w});g.step++}

// --- Çiz Bakalım
function nextDraw(g){
 const F=g.fun,who=on(g),robot=who.filter(i=>g.people[i].bot),pool=robot.length?robot:who,laps=robot.length?6:F.laps
 const low=min(...who.map(i=>F.drawn[i]??99));for(const i of who)F.drawn[i]??=low>90?0:low // sonradan gelen sıraya girer
 if(who.length<2){F.stage='';return}
 const by=pool.slice().sort((a,b)=>F.drawn[a]-F.drawn[b]||a-b)[0]
 if(F.drawn[by]>=laps){end(g,winners(g));return}
 if(g.people[F.by]&&F.by!==by)spot(g,F.by)
 F.lap=F.drawn[by]+1;F.of=laps;F.by=by;F.drawn[by]++;F.page++;F.found=[];F.word='';F.mask='';F.stage='pick';F.ends=Date.now()+13000;const I=ink(g);I.list.length=0;I.size=0
 const left=(robot.length?sketches.map(s=>s[0]):words).filter(w=>!F.used.includes(w));F.words=[];while(F.words.length<3&&left.length)F.words.push(left.splice(floor(random()*left.length),1)[0])
 if(!F.words.length){F.used=[];F.words=['ev']}
 stand(g,by,-1.6,BZ-.85,PI);if(g.people[by].bot)choose(g,0);g.step++
}
function choose(g,k){
 const F=g.fun;F.word=F.words[k]||F.words[0];F.used=[...F.used,F.word].slice(-110);F.words=[];F.stage='draw';F.t0=Date.now();F.ends=F.t0+DRAW*1000;F.open=[];F.mask=mask(F)
 const b=brain(g,F.by);b.plan=g.people[F.by]?.bot?plan(F.word):null;b.at=0;g.step++
}
const mask=F=>[...F.word].map((c,i)=>c===' '?'  ':F.open.includes(i)?c.toLocaleUpperCase('tr'):'_').join(' ')
function show(g){const F=g.fun;F.stage='show';F.ends=Date.now()+6500;event(g,{k:'word'});g.step++}
const near=(a,b)=>{let i=0,j=0;if(abs(a.length-b.length)>1)return false;while(a[i]===b[i]&&i<a.length)i++;while(a.at(-1-j)===b.at(-1-j)&&j<min(a.length,b.length)-i)j++;return max(a.length,b.length)-i-j<=1}
export function talk(g,i,text){ // sohbet de tahmin sayılır. true: mesaj herkese gitmesin
 const F=g.fun;if(kind(g)!=='draw'||F.stage!=='draw')return false
 const t=plain(text),w=plain(F.word)
 if(i===F.by||F.found.includes(i)){if(t.includes(w))fail('Kelimeyi söyleme!');return false}
 if(t===w){
  F.found.push(i);const n=F.found.length;g.people[i].score+=n===1?3:n===2?2:1;if(n<4&&g.people[F.by])g.people[F.by].score++
  event(g,{k:'found',i});g.step++;if(on(g).every(k=>k===F.by||F.found.includes(k)))show(g);return true
 }
 if(t.length>3&&w.length>3&&near(t,w))fail('Çok yaklaştın!')
 return false
}
export function pen(g,i,a,emit){ // canlı çizgi: herkese hemen gider, oda durumuna yazılmaz
 const F=g.fun;if(kind(g)!=='draw'||F.stage!=='draw'||F.by!==i||a.page!==F.page)return
 const m=check(a),I=ink(g);if(!m||m.p&&(I.size+=m.p.length)>LIMIT)return
 put(I.list,m);emit({type:'pen',page:F.page,...m})
}
export const inkFor=g=>kind(g)==='draw'?{type:'ink',page:g.fun.page,list:ink(g).list}:null

// --- Bomba ve Sumo
function round(g){
 const F=g.fun,who=on(g);F.alive=who;F.won=-1;F.stage='ready';F.t0=Date.now()+4000;F.out={}
 if(F.k==='bomb'){who.forEach((i,n)=>{const a=n/who.length*2*PI,q=place(-.6+sin(a)*3.4,30.2+cos(a)*3.4,(x,z)=>inYard(x,z)&&!inPool(x,z))||[-3.4,24];stand(g,i,q[0],q[1],atan2(q[0]+.6,q[1]-30.2))});give(g,pick(who),F.t0)}
 else who.forEach((i,n)=>{const a=n/who.length*2*PI,r=who.length>8&&n%2?2.4:4.1;stand(g,i,r*sin(a),SZ+r*cos(a));Object.assign(brain(g,i),{vx:0,vz:0,push:0})})
 event(g,{k:'round'});g.step++
}
function give(g,i,from){const F=g.fun,d=(13+random()*13)*1000;F.by=i;F.fuse=from;F.ends=from+d;F.hold=from}
export const canTag=(g,i,j)=>kind(g)==='bomb'&&g.fun.stage==='run'&&g.fun.by===i&&alive(g,j)&&Date.now()>g.fun.hold
export function tag(g,i,j){if(!canTag(g,i,j))return;const F=g.fun;F.by=j;F.hold=Date.now()+900;event(g,{k:'pass',from:i,i:j});F.dirty=true}
function out(g,i){const F=g.fun;F.alive=F.alive.filter(k=>k!==i);F.out[i]=Date.now()
 if(F.alive.length<2){const w=F.alive[0]??-1;F.won=w;if(g.people[w])g.people[w].score++
  if(w>=0&&g.people[w].score>=F.to)end(g,w);else{F.stage='point';F.ends=Date.now()+5000;event(g,{k:'point',i:w})}g.step++;return true}
 return false
}
let grid=null
const C=.45,GX=-17,GZ=15,W=76,H=56,cell=(x,z)=>[max(0,min(W-1,floor((x-GX)/C))),max(0,min(H-1,floor((z-GZ)/C)))],mid=k=>[GX+(k%W+.5)*C,GZ+(floor(k/W)+.5)*C]
function nav(){if(grid)return grid;grid=new Uint8Array(W*H);for(let k=0;k<W*H;k++){const [x,z]=mid(k);grid[k]=clear(x,z)&&inYard(x,z)&&!inPool(x,z)&&ground(x,z)===0?1:0}return grid}
function flow(x,z){ // hedefe uzaklık haritası
 const G=nav(),d=new Int16Array(W*H).fill(-1);let [a,b]=cell(x,z),q=[];for(let r=0;r<8&&!q.length;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const u=a+i,v=b+j;if(!q.length&&u>=0&&v>=0&&u<W&&v<H&&G[v*W+u]){q=[v*W+u];d[q[0]]=0}}
 for(let n=0;n<q.length;n++){const k=q[n],u=k%W,v=floor(k/W);for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]]){const s=u+i,t=v+j,m=t*W+s;if(s>=0&&t>=0&&s<W&&t<H&&G[m]&&d[m]<0){d[m]=d[k]+1;q.push(m)}}}
 return d
}
function bombBot(g,i,dt,io){
 const F=g.fun,p=g.people[i],b=brain(g,i),now=Date.now(),hot=F.by===i,c=g.people[F.by];let to=null
 if(hot){let far=1e9;for(const j of F.alive)if(j!==i){const o=g.people[j],d=hypot(o.x-p.x,o.z-p.z);if(d<far){far=d;to=j}}
  if(to!=null&&far<1.45&&canTag(g,i,to)&&random()<.3){io.hit(i,to);return}}
 if(!b.flow||now>b.next||b.hot!==hot){
  b.hot=hot;if(hot&&to!=null){b.flow=flow(g.people[to].x,g.people[to].z);b.next=now+350}
  else{let best=null,s=-1e9;const G=nav();for(let n=0;n<14;n++){const k=floor(random()*W*H);if(!G[k])continue;const [x,z]=mid(k),v=c?min(12,hypot(x-c.x,z-c.z))-.35*hypot(x-p.x,z-p.z)+random()*2:random();if(v>s){s=v;best=[x,z]}}if(best)b.flow=flow(...best);b.next=now+1100+random()*900}
 }
 if(!b.flow)return
 const calm=!hot&&c&&hypot(c.x-p.x,c.z-p.z)>8;let left=(hot?4.7:calm?1.8:4.1)*dt,moved=false
 for(let n=0;n<4&&left>.001;n++){const [u,v]=cell(p.x,p.z);let k=v*W+u,m=-1,d=b.flow[k]<0?1e9:b.flow[k];for(let a=-1;a<=1;a++)for(let e=-1;e<=1;e++){const s=u+a,t=v+e,q=t*W+s;if(s<0||t<0||s>=W||t>=H||b.flow[q]<0||a&&e&&(b.flow[v*W+s]<0||b.flow[t*W+u]<0))continue;if(b.flow[q]<d){d=b.flow[q];m=q}}
  if(m<0)break;const [x,z]=mid(m),l=hypot(x-p.x,z-p.z)||.01,s=min(1,left/l);p.yaw=atan2(p.x-x,p.z-z);p.x+=(x-p.x)*s;p.z+=(z-p.z)*s;left-=l*s;moved=true}
 p.walk=moved;p.run=moved&&!calm
}
export function shove(g,i,dx,dz){ // sumo: önündekini iter
 const F=g.fun,p=g.people[i],b=brain(g,i),now=Date.now();if(F.k!=='sumo'||F.stage!=='run'||!alive(g,i)||now<b.push)return false
 const l=hypot(dx,dz);if(!(l>.01))return false;dx/=l;dz/=l;b.push=now+850;let to=-1,far=1.95
 for(const j of F.alive)if(j!==i){const o=g.people[j],a=o.x-p.x,c=o.z-p.z,d=hypot(a,c);if(d<far&&(d<.4||(a*dx+c*dz)/d>.35)){far=d;to=j}}
 if(to>=0){const o=brain(g,to);if(g.people[to].bot){o.vx=(o.vx||0)+dx*5.6;o.vz=(o.vz||0)+dz*5.6}}
 event(g,{k:'shove',i,to,x:+dx.toFixed(2),z:+dz.toFixed(2)});return true
}
function sumoBot(g,i,dt,R){
 const F=g.fun,p=g.people[i],b=brain(g,i),r=hypot(p.x,p.z-SZ);b.vx||=0;b.vz||=0;let o=null,far=1e9
 for(const j of F.alive)if(j!==i){const q=g.people[j],d=hypot(q.x-p.x,q.z-p.z);if(d<far){far=d;o=q}}
 let ax=0,az=0;const edge=r+.35*hypot(b.vx,b.vz)>R*.8
 if(edge||!o){ax=-p.x;az=SZ-p.z}else{ax=o.x-p.x;az=o.z-p.z;p.yaw=atan2(-ax,-az)}
 const l=hypot(ax,az)||1,A=edge?6:3.4;b.vx+=ax/l*A*dt;b.vz+=az/l*A*dt
 if(o&&far<1.6&&random()<.13&&shove(g,i,o.x-p.x,o.z-p.z))F.dirty=true
 for(const j of F.alive)if(j!==i){const q=g.people[j],a=p.x-q.x,c=p.z-q.z,d=hypot(a,c)||.01;if(d<.85){b.vx+=a/d*2.2*dt*10*(.85-d);b.vz+=c/d*2.2*dt*10*(.85-d);p.x+=a/d*(.85-d)*.5;p.z+=c/d*(.85-d)*.5}}
 const k=Math.exp(-1.25*dt);b.vx*=k;b.vz*=k;p.x+=b.vx*dt;p.z+=b.vz*dt;p.walk=true;p.run=false
}
let stamp=new WeakMap()
export function tickFun(g,io){ // saniyede on kez; durum değiştiyse true. io: move(i) bot yürüdü, hit(i,j) bot tokat attı, all(mesaj)
 if(!funOn(g))return false
 const F=g.fun,now=Date.now(),dt=min(.2,(now-(stamp.get(g)||now))/1000);stamp.set(g,now);let ch=!!F.dirty;F.dirty=false
 const who=on(g)
 if(F.k==='draw'){
  if(F.stage==='end')return ch
  if(who.length<2)return ch
  if(F.stage==='pick'&&now>=F.ends){choose(g,0);return true}
  if(['','pick','draw'].includes(F.stage)&&!who.includes(F.by)){nextDraw(g);return true}
  if(F.stage==='draw'){
   const b=brain(g,F.by),q=(now-F.t0)/1000
   if(b.plan&&q>1){const n=min(b.plan.length,floor((q-1)*b.plan.length/max(9,b.plan.length*.13)));while(b.at<n){const m=b.plan[b.at++],p=g.people[F.by];pen(g,F.by,{...m,page:F.page},io.all);p.x=+penX(m.p.at(-2)).toFixed(2);p.holding=true;io.move(F.by)}}
   const L=[...F.word].map((c,i)=>c===' '?-1:i).filter(i=>i>=0),need=q>DRAW*.72?2:q>DRAW*.45?1:0
   if(F.open.length<min(need,L.length-2)){F.open.push(pick(L.filter(i=>!F.open.includes(i))));F.mask=mask(F);ch=true}
   if(now>=F.ends||who.every(k=>k===F.by||F.found.includes(k))){show(g);return true}
  }
  if(F.stage==='show'&&now>=F.ends){nextDraw(g);return true}
  return ch
 }
 if(F.stage==='point'&&now>=F.ends){if(who.length>1){g.round++;round(g);return true}return ch}
 if(F.stage==='ready'&&now>=F.t0){F.stage='run';event(g,{k:'go'});ch=true}
 if(!['run','boom','ready'].includes(F.stage))return ch
 for(const i of F.alive.slice())if(!who.includes(i)){ // bağlantısı kopan elenir
  ch=true;if(out(g,i))return true;if(F.k==='bomb'&&F.by===i&&F.stage!=='boom')give(g,pick(F.alive),now+800)}
 if(F.k==='bomb'){
  if(F.stage==='boom'){if(now>=F.ends){F.stage='run';give(g,pick(F.alive),now+900);event(g,{k:'new',i:F.by});return true}}
  else if(F.stage==='run'&&now>=F.ends){const i=F.by,p=g.people[i];event(g,{k:'boom',i,at:[p.x,1.1,p.z]});F.by=-1;p.walk=p.run=false;if(!out(g,i)){F.stage='boom';F.ends=now+3000}return true}
  if(F.stage!=='ready')for(const i of F.alive)if(g.people[i].bot){bombBot(g,i,dt,io);io.move(i)}
  return ch||!!F.dirty
 }
 if(F.stage!=='run')return ch
 const R=radius((now-F.t0)/1000)
 for(const i of F.alive)if(g.people[i].bot){for(let n=0;n<4;n++)sumoBot(g,i,dt/4,R);io.move(i)}
 for(const i of F.alive.slice()){const p=g.people[i];if(p.z<290)continue;if(hypot(p.x,p.z-SZ)>R+.12){event(g,{k:'splash',i});ch=true;if(out(g,i))break}}
 for(const k of Object.keys(F.out))if(F.out[k]&&now-F.out[k]>1700){F.out[k]=0;if(g.people[k]&&F.stage==='run'){spot(g,+k);ch=true}}
 return ch||!!F.dirty
}
export const penX=x=>max(-3.2,min(1.6,(.5-x/1600)*BW-.95)) // çizen, kalemin yanında durur
export function funView(g,i){
 const F=g.fun,out={...F,dirty:undefined,used:undefined}
 if(F.k==='draw'){out.found=F.found.slice();out.drawn={...F.drawn};if(i!==F.by)out.words=undefined;if(F.stage==='draw'&&i!==F.by&&!F.found.includes(i))out.word=undefined}
 return out
}
export function playFun(g,i,a){
 const F=g.fun,type=a.type
 if(type==='again'&&i===g.host&&F.stage==='end'){startFun(g,F.k);return}
 if(F.k==='draw'){
  if(type==='word'&&F.stage==='pick'&&F.by===i&&F.words[a.id])choose(g,a.id)
  if(type==='skipword'&&F.stage==='draw'&&F.by===i){show(g)}
  return
 }
 if(type==='shove'&&Number.isFinite(a.x)&&Number.isFinite(a.z))shove(g,i,a.x,a.z)
}
export function leaveFun(g,i){ // kişi çıktı; oyun biterse true
 const F=g.fun;if(on(g).length<2||!on(g).some(k=>!g.people[k].bot))return true
 if(F.k==='draw'){F.found=F.found.filter(k=>k!==i);delete F.drawn[i];if(F.by===i&&F.stage!=='end'){F.by=-1;if(F.stage!=='show')nextDraw(g)}return false}
 if(F.alive.includes(i)&&['ready','run','boom'].includes(F.stage)&&!out(g,i)&&F.by===i&&F.stage!=='boom'){give(g,pick(F.alive),Date.now()+800);event(g,{k:'new',i:F.by})}
 return false
}
