import {T,sin,cos,PI} from './art.js'
import {room} from './room.js'
import {table,board,makeDeck} from './deck.js'
import {friend} from './friends.js'
import {ids} from './rules.js'
import {angles,clear,inside,atTable,rests,movers,exit,ground,inPool,outside,tramp,carry,applyMoved,applyCage,applyGone,cage,inCage,offBars} from './harita.js'
import {annex,knockables} from './odalar.js'
import {yard} from './bahce.js'
import {cinema} from './sinema.js'
import {props,glove,stars} from './seyler.js'
import {kinds,size,isDart,WAND} from './saka.js'
import {wheel,emotes,onFoot} from './emotlar.js'
import {unoTable,unoBack,layout,turnMark} from './unokart.js'
import {slots,playable} from './uno.js'
import {hideStage,nameOf} from './esyalar.js'
import {running,role,bodyOf} from './sakla.js'
import {racing,teamOf} from './parkur.js'
import {AZ,LANES,stations,games,setTrack,runner,go as step,after,crawling,botAt} from './pist.js'
import {island} from './ada.js'
import {FUN,funOn,kind,alive,inYard,penX} from './eglence.js'
import {SZ,BZ,BW,BH,BY,RINK,POOL,radius,setRing,facing} from './arena.js'
import {atelier,rink,bombModel} from './sahne.js'
import {SIZES} from './cizim.js'
import {stopSigns} from './tabela.js'
import {stops,stopAt} from './duraklar.js'
const $=id=>document.getElementById(id)
export function world({state,go,send,pick,seat,act,sound,ink}){
 const canvas=$('world'),scene=new T.Scene(),camera=new T.PerspectiveCamera(61,1,.03,54)
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
 renderer.setPixelRatio(Math.min(1.65,devicePixelRatio))
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 renderer.outputColorSpace=T.SRGBColorSpace
 const updateRoom=room(scene),board_=annex(scene),updateYard=yard(scene),film=cinema(scene,$('film')),knocks=knockables(scene),wait=new Map(),spinner=table(scene),deck=makeDeck(),seats=[],buddies=[]
 for(let i=0;i<4;i++)seats.push(board(scene,deck,i))
 const worn=[]
 const buddy=(i,look=null)=>{ // kişi geldikçe; kıyafet değişince yeniden giydirilir
  const k=JSON.stringify(look||null),old=buddies[i];if(old&&worn[i]===k)return old
  const b=buddies[i]=friend(scene,i,deck,look);worn[i]=k
  if(old){b.root.position.copy(old.root.position);b.root.rotation.copy(old.root.rotation);scene.remove(old.root);old.root.traverse(m=>{if(m.isInstancedMesh){m.dispose();m.material.dispose()}if(m.isSprite){m.material.map?.dispose();m.material.dispose()}})}
  return b
 }
 for(let i=0;i<4;i++)buddy(i)
 const hitboxes=[],ray=new T.Raycaster(),pointer=new T.Vector2(),keys=new Set()
 const plate=new T.BoxGeometry(.176,.217,.027),dummy=new T.MeshBasicMaterial()
 for(let i of ids){
  const m=new T.Mesh(plate,dummy);m.position.set((i%8-3.5)*.178,1.091-Math.floor(i/8)*.103,.769+Math.floor(i/8)*.269)
  m.userData.id=i;hitboxes.push(m)
 }
 const uno=unoTable(scene,unoBack()),isUno=()=>state()?.mode==='uno',myCards=()=>{const g=state();return g.uno?slots(g.uno):new Map()}
 const hunt=hideStage(scene,knocks,()=>{renderer.shadowMap.needsUpdate=true},()=>things);let zapAt=0
 const mark=turnMark(scene);let unoKey='',unoHits=[]
 function aimed(){ // nişandaki kart; Uno'da yalnızca dolu yuvalar ve çekme destesi (24)
  if(state()?.mode==='party')return -1
  if(!isUno())return ray.intersectObjects(hitboxes,false)[0]?.object.userData.id??-1
  const g=state(),k=g.step+'|'+g.uno?.hand;if(k!==unoKey){unoKey=k;const m=myCards();unoHits=[...hitboxes.filter(h=>m.has(h.userData.id)),uno.hit]}
  return ray.intersectObjects(unoHits,false)[0]?.object.userData.id??-1
 }
 const cardLabel=k=>k===24?'Desteden kart çek':deck.names[k]||''
 const target=new T.Mesh(new T.CylinderGeometry(1.84,1.85,1.12,32),dummy);target.position.y=.57;target.updateMatrixWorld()
 let w,h,portrait,aspect,x=1.62,z=4.76,yaw=.3,pitch=-.135,walk=false,hover=-1,focus=0,just=true,aimX=0,aimY=0,camYaw=.30,camPitch=-.135,turn=0
 const things=props(scene),gloves=[],star=stars(scene),hearts=stars(scene,true),splash=stars(scene,false,0xa9e6ff),wetBefore=[],held3=new Map(),flying=new Map(),slaps=[],later=[],v1=new T.Vector3(),v2=new T.Vector3(),ghost={hurt:0,face:0,marks:[]}
 // Çiz Bakalım, Bomba Kimde, Buz Pisti Sumo
 let atl=null,ice=null,bomb=null,page=-1,wasPen=false,pressing=false,buf=[],bufNew=false,bufAt=0,lp=null,tickAt=0,pushAt=0;const gv={x:0,z:0},brush={c:0,w:1}
 const yaw0=g=>z>290?facing(x,z):z>190?Math.abs(x)>8?Math.sign(x)*PI/2:PI:kind(g)==='bomb'||!g.sid&&stopAt(x,z)?g.people[g.you].yaw:Math.atan2(x,z)
 const painting=()=>{const g=state();return kind(g)==='draw'&&g.fun.stage==='draw'&&g.fun.by===g.you}
 const atBoard=()=>{const g=state();return kind(g)==='draw'&&['pick','draw'].includes(g.fun.stage)&&g.fun.by===g.you}
 const funNow=g=>(Date.now()+skew-g.fun.t0)/1000
 function boardAt(e){ // imlecin tahtadaki yeri
  const [u,v]=point(e);pointer.set(2*u/w-1,1-2*v/h);ray.setFromCamera(pointer,camera);const r=ray.ray,k=(BZ-.012-r.origin.z)/r.direction.z,X=r.origin.x+r.direction.x*k,Y=r.origin.y+r.direction.y*k
  return [Math.max(0,Math.min(1600,Math.round((.5-X/BW)*1600))),Math.max(0,Math.min(1000,Math.round((BY+BH/2-Y)/BH*1000)))]
 }
 function stroke(e,first){
  const all=!first&&e.getCoalescedEvents?.()||[];for(const q of all.length?all:[e]){const p=boardAt(q);if(!first&&lp&&Math.hypot(p[0]-lp[0],p[1]-lp[1])<4)continue
   const n=first&&!buf.length?1:0;atl.add({n,c:brush.c,w:brush.w,p},true);if(n){bufNew=true}buf.push(...p);lp=p;first=false}
 }
 function flush(){while(buf.length){ink({type:'pen',page:state().fun.page,n:bufNew?1:0,c:brush.c,w:brush.w,p:buf.splice(0,100)});bufNew=false}}
 function funEvent(g,e){
  const me=e.i===g.you,p=g.people[e.i],b=buddies[e.i],s=p?far3(p.x,p.z):[0,1],over=(k=16)=>{if(!p)return;v1.set(me?x-sin(yaw)*1.6:p.x,(me?y+prevG:0)+1.9,me?z-cos(yaw)*1.6:p.z);star.burst(v1.clone(),k)}
  if(e.k==='pass'){sound(me?'knock':'pop',...(me?[]:s));if(me)shake=.7}
  if(e.k==='boom'){const f=far3(e.at[0],e.at[2]);sound('boom',f[0],Math.max(.25,f[1]));v1.set(...e.at);star.burst(v1.clone(),28);for(let k=0;k<3;k++)later.push({t:now+.07*k,go:()=>puff(e.at,k)});if(me){shake=1.4;flash=1}else if(Math.hypot(e.at[0]-x,e.at[2]-z)<5)shake=.8;b?.punch(0,1,1.3)}
  if(e.k==='found'){sound('win');over(12)}
  if(e.k==='word'||e.k==='go'||e.k==='new')sound(e.k==='new'?'knock':'win')
  if(e.k==='shove'){buddies[e.from]?.kiss(now);const o=g.people[e.from],f=o?far3(o.x,o.z):[0,1];sound(e.to<0?'miss':'slap',...f);if(e.to===g.you){gv.x+=e.x*5.9;gv.z+=e.z*5.9;shake=.8;flash=.35}if(e.to>=0)buddies[e.to]?.punch(e.x,e.z,1)}
  if(e.k==='splash'){sound('splash',...s);if(p){v1.set(p.x,0,p.z);splash.burst(v1.clone(),24)}}
  if(e.k==='point'||e.k==='champ')later.push({t:now+.6,go:()=>{sound('win');over(e.k==='champ'?28:16)}})
 }
 const signs=stopSigns(scene),puffs=[];function puff(at,k){const m=new T.Mesh(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:['#ffd25a','#ff7a2a','#57504e'][k],transparent:true,opacity:.85,depthWrite:false,toneMapped:false}));m.position.set(at[0]+.3*(k-1),at[1]+.25*k,at[2]);scene.add(m);puffs.push({m,t:now,s:1.1+.35*k})}
 let isle=null,rr=runner(),chargeAt=0
 const laneNow=()=>{const g=state();return racing(g)?g.race.lanes[g.you]:undefined}
 const raceClock=g=>(Date.now()+skew-g.race.t0)/1000
 const canToss=()=>{const g=state();return laneNow()!=null&&g.race.stage==='run'&&z-AZ>=isle.E-.25&&$('panel').hidden}
 const swell=()=>{const q=((performance.now()/1000-chargeAt)/1.35)%2;return q>1?2-q:q}
 function charge(on){ // basılı tut: güç dolar, bırakınca atar
  if(on){if(!chargeAt&&canToss())chargeAt=performance.now()/1000;return}
  if(!chargeAt)return;const c=swell(),d=aimRay().direction;chargeAt=0;if(canToss())go('toss',{d:[d.x,d.y,d.z].map(v=>+v.toFixed(3)),c:+c.toFixed(3)})
 }
 let seatPitch=-.226,aimItem=-1,shake=0,flash=0,now=0,shown=-1,free=false,px=null,edge=0
 let y=0,vy=0,low=false,run=false,pose=0,poseAt=0,third=false,dist=0,tp=false,mirror=false,pink=0,held=false
 const menu=wheel($('wheel'),k=>{pose=k;poseAt=now})
 const locked=()=>document.pointerLockElement===canvas
 const mine=()=>(state()?.items||[]).findIndex(o=>o.by===state().you)
 function lock(){if(atBoard())return; // fare kilidi olmayan yerlerde (gömülü pencere) bakış imleci izler
  if(matchMedia('(pointer:coarse)').matches||locked())return
  const no=e=>{if(e?.name==='WrongDocumentError'||e?.name==='NotSupportedError')free=true}
  try{const q=canvas.requestPointerLock();if(q?.catch)q.catch(no);else if(!canvas.requestPointerLock)free=true}catch(e){no(e)}
 }
 function unlock(){if(!locked())return false;document.exitPointerLock();return true}
 document.addEventListener('pointerlockchange',()=>{chargeAt=0;$('app').classList.toggle('locked',locked());hover=aimItem=-1;$('hover').textContent='';drag=null})
 function look(dx,dy,k=1){
  if(portrait)[dx,dy]=[dy,-dx]
  if(menu.active){menu.move(dx,dy);return}
  if(atTable(state().people[state().you])){turn=Math.max(-1.3,Math.min(1.3,turn-dx*k));seatPitch=Math.max(-.95,Math.min(.6,seatPitch-dy*k))}
  else{yaw-=dx*k;pitch=Math.max(-1.2,Math.min(1.1,pitch-dy*k))}
 }
 document.addEventListener('mousemove',e=>{if(locked()&&state()&&Math.abs(e.movementX)<400&&Math.abs(e.movementY)<400)look(e.movementX,e.movementY,.0021)})
 function findItem(){ // ışına en yakın, elin yetiştiği eşya
  const g=state(),me=g.people[g.you];let best=-1,far=1e9
  ;(g.items||[]).forEach((o,k)=>{
   if(o.by>=0||flying.has(k))return
   v1.set(o.x,o.y,o.z);const d=v1.distanceTo(camera.position),r=size(k)+.035
   if(Math.hypot(o.x-(atTable(me)?camera.position.x:x),o.z-(atTable(me)?camera.position.z:z))>(atTable(me)?4.1:2.5)||ray.ray.distanceSqToPoint(v1)>r*r)return
   if(d<far){far=d;best=k}
  });return best
 }
 const mineK=()=>mine(),wand=()=>{const g=state();return g&&g.items?.[WAND]?.by===g.you},self=()=>({...state().people[state().you],x,z,y,yaw,pitch,low})
 const holder=k=>(state().people||[]).findIndex(q=>q?.hold?.t==='p'&&q.hold.k===k)
 const c1=new T.Vector3(),c2=new T.Vector3(),line3=new T.Ray()
 function aimRay(){if(locked()||free){if(locked())pointer.set(0,0);else pointer.set(px?aimX:0,px?-aimY:0);ray.setFromCamera(pointer,camera);return ray.ray};camera.getWorldPosition(line3.origin);camera.getWorldDirection(line3.direction);return line3}
 function sphere(r,c,R,out){ // ışın küreye değiyor mu: uzaklık puanı ve değdiği nokta
  const t=Math.max(.01,c2.copy(c).sub(r.origin).dot(r.direction));out.copy(r.direction).multiplyScalar(t).add(r.origin);const d=out.distanceTo(c)
  if(d<R)out.addScaledVector(r.direction,-Math.sqrt(R*R-d*d));else out.sub(c).multiplyScalar(R/d).add(c)
  return {t,miss:Math.max(0,d-R)}
 }
 function aimBody(reach,slack){ // bakılan kişi, uzvu ve tam noktası
  const g=state(),me=g.people[g.you],r=aimRay(),p=new T.Vector3();let best=null
  buddies.forEach((b,i)=>{
   if(i===g.you||!b.root.visible)return
   const q=g.people[i],far=Math.hypot(b.root.position.x-(atTable(me)?camera.position.x:x),b.root.position.z-(atTable(me)?camera.position.z:z));if(far>(atTable(me)&&(!q||atTable(q))?6:reach))return
   b.parts.forEach((w,n)=>{w.o.localToWorld(c1.set(...w.c));const h=sphere(r,c1,w.r,p),s=h.miss?100+h.miss/h.t:h.t;if(h.miss/h.t<slack&&(!best||s<best.s))best={i,part:n,s,t:h.t,at:p.clone()}})
  });return best
 }
 function aimWand(){ // asanın tutacağı: kişi, eşya, saksı, lamba, sandalye
  const g=state(),r=aimRay(),b=aimBody(9.5,.09);let best=b&&{t:'p',k:b.i,s:b.s,name:g.people[b.i]?.name};if(best&&!g.people[b.i])best=null
  const p=new T.Vector3(),put=(t,k,X,Y,Z,R,name)=>{if(Math.hypot(X-x,Z-z)>9.5)return;const h=sphere(r,c1.set(X,Y,Z),R,p),s=h.miss?100+h.miss/h.t:h.t;if(h.miss/h.t<.07&&(!best||s<best.s))best={t,k,s,name}}
  g.items.forEach((o,k)=>{if(k!==WAND&&o.by<0)put('i',k,things[k].position.x,things[k].position.y,things[k].position.z,size(k)+.06,kinds[k])})
  movers.forEach((m,k)=>put('m',k,m.x,m.y+(m.h-m.y)/2,m.z,Math.max(.3,m.r),{pot:'Saksı',lamp:'Lamba',chair:'Sandalye'}[m.k]))
  return best
 }
 let kickAt=0
 const nearCage=()=>{const dx=cage.x-x,dz=cage.z-z,l=Math.hypot(dx,dz);return inCage(x,z)?cage.shut:l<3&&(dx*-sin(yaw)+dz*-cos(yaw))/l>.55}
 function kickBall(power){ // önündeki topa vur
  const g=state();for(const k of [16,17]){const o=g.items?.[k],m=things[k].position;if(!o||o.by>=0)continue
   const dx=m.x-x,dz=m.z-z,l=Math.hypot(dx,dz);if(l>(power===2?1.7:.62)||now<kickAt||m.y>1.6+ground(x,z))continue
   if(power===2&&l>.4&&(dx*-sin(yaw)+dz*-cos(yaw))/l<.3)continue
   kickAt=now+(power===2?.3:.24);act('kick',{id:k,p:power,a:+(power===2?Math.atan2(sin(yaw+PI),cos(yaw+PI)):Math.atan2(dx+(-sin(yaw))*.5,dz-cos(yaw)*.5)).toFixed(3)});return true}
  return false
 }
 function toss(){if(wand()&&state().people[state().you].hold){act('wand',{off:true,fling:true});return}const d=ray.ray.direction;act('throw',{d:[d.x,d.y,d.z].map(v=>+v.toFixed(3))})}
 function zap(r=aimRay()){ // ebe: asayla patlat
  const g=state();if(role(g,g.you)!=='seeker'||g.hide.stage!=='seek'||now<zapAt)return
  zapAt=now+.6;const {best,at}=hunt.aim(g,r,x,z,14,true,buddies);go('zap',{t:best?.t,id:best?.id,at})
 }
 function become(){ // saklanan: baktığı eşyaya dönüş
  const g=state();if(role(g,g.you)!=='hider')return
  const {best}=hunt.aim(g,aimRay(),x,z,5,false,buddies);if(best){pose=0;go('become',{k:best.k})}else sound('miss')
 }
 const far3=(a,b)=>{const dx=a-x,dz=b-z,l=Math.hypot(dx,dz)||1;return [Math.max(-1,Math.min(1,(dx*cos(yaw)-dz*sin(yaw))/l))*Math.min(1,l/3),Math.max(.07,(1-l/26)**2)]}
 function event(e){ // saklambaç olayları herkese aynı gelir
  const g=state()
  if(funOn(g)){funEvent(g,e);return}
  if(e.k==='toss'){if(isle&&racing(g)&&g.race.lanes[e.i]!=null)isle.shot(g.race,e,now,e.i,(p,ok)=>{const s=far3(p[0],p[2]);if(ok)star.burst(v2.set(...p).clone(),16);if(e.i===g.you)sound(ok?'win':'miss');else if(ok)sound('pop',...s)});sound('jump');return}
  if(e.k==='point'||e.k==='end'){later.push({t:now+.7,go:()=>{sound('win');star.burst(v2.set(x-sin(yaw)*3,2.2,z-cos(yaw)*3).clone(),e.k==='end'?40:18)}});return}
  if(e.k==='round')return
  if(e.k==='zap'){
   const b=buddies[e.from],mine=e.from===g.you
   if(mine&&!tp)camera.localToWorld(v1.set(.3,-.2,-.7));else if(b?.root.visible)b.arms[1].localToWorld(v1.set(.1,.1,.3));else v1.set(...e.at)
   hunt.boom(v1.clone(),e.at,e.hit?e.was:null,e.hit==='p');const s=far3(e.at[0],e.at[2]);sound(e.hit?'boom':'miss',...s)
   if(e.hit==='p'){star.burst(v2.set(...e.at).clone(),20);later.push({t:now+.12,go:()=>sound('win')});if(e.id===g.you){flash=1;shake=1}}
  }
  if(e.k==='become'){const s=far3(...e.at);if(e.i===g.you||role(g,g.you)!=='seeker')sound('pop',...s)}
  if(e.k==='whistle')e.who.forEach((i,n)=>{const p=g.people[i];if(p)later.push({t:now+n*.55,go:()=>{sound('whistle',...(i===g.you?[0,.5]:far3(p.x,p.z)));if(i===g.you||role(g,g.you)==='ghost'){v1.set(p.x,1.2,p.z);star.burst(v1.clone(),4)}}})})
  if(e.k==='go'||e.k==='end')sound('win')
 }
 function slap(kind='slap'){ // bakılan kişiye; yakında kimse yoksa boşa sallar
  const g=state();if(!g||racing(g))return;const me=g.people[g.you]
  if(funOn(g)){
   const F=g.fun;if(kind!=='slap')return
   if(F.k==='bomb'&&F.by===g.you&&F.stage==='run'){const q=aimBody(2.7,.35);if(q&&g.people[q.i]&&alive(g,q.i))act('slap',{id:q.i,part:q.part,pt:null});else{slaps.push({from:g.you,to:-1,t:now,done:true});sound('miss')}}
   if(F.k==='sumo'&&F.stage==='run'&&alive(g,g.you)&&now>pushAt){pushAt=now+.88;gv.x-=sin(yaw)*1.5;gv.z-=cos(yaw)*1.5;go('shove',{x:+(-sin(yaw)).toFixed(3),z:+(-cos(yaw)).toFixed(3)})}
   return
  }
  if(running(g)){if(role(g,g.you)==='seeker')zap();else if(kind==='kiss')go('whistle');else become();return}
  if(kind==='slap'&&wand()&&!atTable(me)){
   if(me.hold){if(touchy)act('wand',{off:true});return}
   const w=aimWand();if(w){act('wand',{t:w.t,k:w.k});sound('kiss')}else sound('miss');return
  }
  const hitAt=aimBody(2.7,.3);let best=-1,part=0,pt=null
  if(hitAt){best=hitAt.i;part=hitAt.part;const v=buddies[best].parts[part].o.worldToLocal(hitAt.at.clone());pt=[v.x,v.y,v.z].map(n=>+n.toFixed(3))}
  if(kind==='slap'&&!atTable(me)&&!(hitAt&&hitAt.s<100)&&kickBall(2))return
  if(kind==='slap'&&!atTable(me)&&!(hitAt&&hitAt.s<100)&&nearCage()){if(inCage(x,z))sound('knock');else act('cage');return}
  if(best>=0&&!g.people[best]){ghost.hurt=Math.max(0,Math.min(100,ghost.hurt+(kind==='kiss'?-14:9)));ghost.marks=kind==='kiss'?ghost.marks.slice(2):[...ghost.marks,[part,...pt]].slice(-10);if(kind==='kiss'||!part)ghost.face=Math.max(0,Math.min(100,ghost.face+(kind==='kiss'?-14:9)));fx({kind,from:g.you,to:best,part,pt});return}
  if(best<0&&kind==='slap'&&!atTable(me)){ // önünde devrilecek eşya var mı
   let k=-1,far=1.9;movers.forEach((m,j)=>{const dx=m.x-x,dz=m.z-z,l=Math.hypot(dx,dz)-m.r;if(l<far&&(dx*-sin(yaw)+dz*-cos(yaw))/(l+m.r)>.72){far=l;k=j}})
   if(k>=0){act('knock',{id:k,a:Math.atan2(movers[k].x-x,movers[k].z-z)});return}
  }
  if(best>=0)act(kind,kind==='slap'?{id:best,part,pt}:{id:best})
  else if(kind==='kiss'){sound('kiss');if(tp)buddies[g.you].kiss(now)}
  else{slaps.push({from:g.you,to:-1,t:now,done:true});sound('miss')}
 }
 function hit(to,from,f,part=0,pt=null){ // darbe anı
  const g=state(),b=buddies[to];if(!g)return
  if(to===g.you){
   shake=Math.min(1.4,shake+f);flash=1;sound('slap');if(tp)b.punch(sin(yaw),cos(yaw),f)
   const me=g.people[to],o=buddies[from]
   if(!atTable(me)&&!(me.rest>=0)&&o){const dx=x-o.root.position.x,dz=z-o.root.position.z,l=Math.hypot(dx,dz)||1;for(let n=0;n<6;n++){const nx=x+dx/l*.014*f,nz=z+dz/l*.014*f;if(clear(nx,nz)){x=nx;z=nz}}}
   return
  }
  b.head.getWorldPosition(v1);const s=from===g.you?camera.position:buddies[from]?.root.position||camera.position
  let dx=v1.x-s.x,dz=v1.z-s.z,l=Math.hypot(dx,dz)||1;dx/=l;dz/=l
  if(f>=1)[dx,dz]=[dx*.35-dz,dz*.35+dx]
  b.punch(dx*(part?.6:1),dz*(part?.6:1),f);if(pt)b.parts[part].o.localToWorld(v1.set(...pt));star.burst(v1.clone(),f>=1?9:7);sound('slap')
 }
 function fx(a){
  if(a.kind==='slap'){slaps.push({from:a.from,to:a.to,part:a.part,pt:a.pt,t:now,done:false})}
  if(a.kind==='kiss'){
   buddies[a.from]?.kiss(now)
   later.push({t:now+.26,go:()=>{const b=buddies[a.to];sound('kiss');if(a.to===state().you){pink=1;if(!tp){camera.localToWorld(v1.set(0,-.35,-1.9));hearts.burst(v1.clone(),8);return}}b.happy(now);b.head.getWorldPosition(v1);v1.y+=.25;hearts.burst(v1.clone(),8)}})
  }
  if(a.kind==='grab')sound('pop')
  if(a.kind==='wand')sound('win')
  if(a.kind==='cage')sound('knock')
  if((a.kind==='cage'||a.kind==='drop')&&!atTable(state().people[state().you])&&!(state().people[state().you].rest>=0))[x,z]=offBars(x,z)
  if(a.kind==='drop'){
   sound('pop');if(a.t==='p'&&a.k===state().you&&a.at){[x,z]=a.at;prevG=ground(x,z)}
   if(a.path){flying.set(a.id,{path:a.path,t:now});if(a.hits.length)later.push({t:now+a.hits[1],go:()=>hit(a.hits[0],a.from,.7)})}
  }
  if(a.kind==='knock'){sound('knock')}
  if(a.knocked){wait.set(a.knocked[0],now+a.knocked[1]);later.push({t:now+a.knocked[1],go:()=>sound('knock')})}
  if(a.win)later.push({t:now+(a.path.length/3-1)/20*(a.win.game==='darts'?1:.45),go:()=>{sound('win');v1.set(...a.path.slice(-3));if(a.win.game==='hoops')v1.set(16.1,2.9,10.5);star.burst(v1.clone(),14)}})
  if(a.kind==='throw'){flying.set(a.id,{path:a.path,t:now});sound(a.kick?'kick':'miss');if(a.hits.length)later.push({t:now+a.hits[1],go:()=>hit(a.hits[0],a.from,.7)})}
 }
 let prevG=0,out=null,epoch='',skew=0,beams=[];const day=new T.Color('#9fdcf5'),dusk=new T.Color('#ffedc3'),fogA=new T.Color('#ffddaf'),fogB=new T.Color('#d8f0fa')
 let drag,joy,joyX=0,joyY=0,lx,ly,last=0,stamp=0,prev='',viewID=-1,oldSit=false,oldSeat=-1,oldRest=-1,bump=0,tipText='',api=null
 const touchy=matchMedia('(pointer:coarse)').matches
 const camTarget=new T.Vector3(),camPos=new T.Vector3(x,1.74,z)
 camera.rotation.order='YXZ'
 function resize(){
  w=$('app').clientWidth;h=$('app').clientHeight;portrait=innerHeight>innerWidth;aspect=w/h
  camera.aspect=aspect;camera.updateProjectionMatrix()
  renderer.setSize(w,h,false)
 }
 resize();new ResizeObserver(resize).observe($('app'))
 function point(e){
  const r=canvas.getBoundingClientRect()
  let ax=(e.clientX-r.left)/r.width,ay=(e.clientY-r.top)/r.height
  const u=portrait?ay:ax,v=portrait?1-ax:ay
  return [u*w,v*h]
 }
 function rayAt(e){
  const g=state();if(!g)return -1
  const [u,v]=point(e);aimX=2*u/w-1;aimY=2*v/h-1
  pointer.set(aimX,-aimY);ray.setFromCamera(pointer,camera)
  if(!atTable(g.people[g.you]))return ray.intersectObject(target,false).length?-2:-1
  if(g.phase!=='play')return -1
  return aimed()
 }
 function cursor(e){
  if(locked())return
  hover=rayAt(e)
  canvas.style.cursor=hover===-1?'grab':'pointer'
  $('hover').textContent=hover>=0?cardLabel(hover):''
 }
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onpointerdown=e=>{
  if(drag||!state())return
  if(painting()){if(e.button!==0)return;if(locked())unlock();try{canvas.setPointerCapture(e.pointerId)}catch{};flush();pressing=e.pointerId;stroke(e,true);return}
  if(e.pointerType==='mouse'){
   if(!locked()&&!free){if(e.button===0)lock();return}
   if(e.button!==0)return
   if(racing(state())){charge(true);return}
   if(funOn(state())){slap();return}
   if(running(state())){if(free)cursor(e);if(role(state(),state().you)==='seeker')zap();return}
   if(free){cursor(e);aimItem=findItem()}
   if(mine()>=0)toss();else if(aimItem>=0)act('grab',{id:aimItem});else if(hover>=0)pick(hover);else if(free&&hover===-2)seat()
   return
  }
  canvas.setPointerCapture(e.pointerId);const [u,v]=point(e)
  drag={id:e.pointerId,u,v,lastX:u,lastY:v,moved:false,hit:rayAt(e),right:e.button===2}
 }
 canvas.onpointermove=e=>{
  if(painting()){canvas.style.cursor='crosshair';if(pressing===e.pointerId)stroke(e,false);return}
  if(!state()||locked())return
  if(!drag){
   cursor(e)
   if(free&&e.pointerType==='mouse'){
    if(px&&!atTable(state().people[state().you])){const k=Math.hypot(e.clientX-px[0],e.clientY-px[1]);if(k<300)look(e.clientX-px[0],e.clientY-px[1],.0034)}
    px=[e.clientX,e.clientY];edge=Math.abs(aimX)>.8?Math.sign(aimX):0
    if(atTable(state().people[state().you])){turn=-aimX*1.15;seatPitch=-.226-aimY*.42}
   }
   return
  }
  if(drag.id!==e.pointerId)return
  const [u,v]=point(e),dx=u-drag.lastX,dy=v-drag.lastY
  if(Math.hypot(u-drag.u,v-drag.v)>5)drag.moved=true
  let s=state()
  if(drag.moved){
   if(!atTable(s.people[s.you])){
    yaw-=dx*.005;pitch=Math.max(-1,Math.min(1,pitch-dy*.004))
   }else{turn=Math.max(-1.3,Math.min(1.3,turn-dx*.004));seatPitch=Math.max(-.95,Math.min(.6,seatPitch-dy*.003))}
   hover=-1;$('hover').textContent=''
  }
  drag.lastX=u;drag.lastY=v
 }
 canvas.onpointerup=e=>{
  if(pressing===e.pointerId){pressing=false;if(painting())flush();else buf=[];return}
  if(e.pointerType==='mouse'&&chargeAt)charge(false)
  if(drag?.id!==e.pointerId)return
  const g=state()
  if(!drag.right&&!drag.moved&&running(g)){rayAt(e);if(role(g,g.you)==='seeker')zap(ray.ray)}
  else if(funOn(g)){if(!drag.right&&!drag.moved){rayAt(e);slap()}}
  else if(!drag.right&&!drag.moved&&g){
   rayAt(e);const k=findItem()
   if(mine()>=0)toss();else if(k>=0)act('grab',{id:k})
   else if(drag.hit>=0&&g.phase==='play')pick(drag.hit)
   else if(drag.hit===-2)seat()
  }
  drag=null;if(e.pointerType==='touch'){hover=-1;$('hover').textContent=''}
 }
 canvas.onpointercancel=()=>{pressing=false;drag=null}
 canvas.onpointerleave=()=>{if(locked())return;edge=0;px=null;hover=-1;$('hover').textContent=''}
 const joypad=$('joystick')
 function joystick(e){
  if(joy!==e.pointerId)return
  let r=joypad.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2
  if(portrait)[dx,dy]=[dy,-dx]
  let len=Math.max(Math.hypot(dx,dy),r.width*.39)
  joyX=dx/len;joyY=dy/len
  $('knob').style.transform='translate('+joyX*75+'%,'+joyY*75+'%)'
 }
 joypad.onpointerdown=e=>{joy=e.pointerId;joypad.setPointerCapture(joy);joystick(e)}
 joypad.onpointermove=joystick
 joypad.onpointerup=joypad.onpointercancel=()=>{joy=null;joyX=joyY=0;$('knob').style.transform=''}
 window.addEventListener('keydown',e=>{
  if(!$('panel').hidden||e.ctrlKey||e.metaKey||e.altKey)return
  keys.add(e.code);if(e.code==='Space'){e.preventDefault();document.activeElement?.blur()}
  if(e.repeat)return
  if(e.code==='KeyV')third=!third
  if(e.code==='KeyG')menu.open()
  if(e.code==='KeyE'&&racing(state()))charge(true)
 })
 window.addEventListener('keyup',e=>{if(e.code==='KeyE'&&chargeAt)charge(false);keys.delete(e.code);if(e.code==='KeyG')menu.close(true);if(e.code==='KeyE'&&state()?.people[state().you]?.hold)act('wand',{off:true})})
 canvas.addEventListener('wheel',e=>{const h=state()?.people[state().you]?.hold;if(h&&now>kickAt){kickAt=now+.06;act('wand',{d:Math.max(1.5,Math.min(8,h.d-Math.sign(e.deltaY)*.5))})}},{passive:true})
 window.addEventListener('blur',()=>{chargeAt=0;keys.clear();menu.close();drag=null;joypad.onpointerup()})
 function sync(g,force=false){
  const i=g.you,p=g.people[i]
  setTrack(racing(g)?g.race.order:null);applyGone(g.mode==='hide'?g.hide?.gone:null);deck.select(g.mode==='party'||g.mode==='hide'||g.mode==='race'||FUN[g.mode]?'animals':g.mode,g.names,g.uno);applyMoved(g.moved);applyCage(g.cage);if(g.now)skew=g.now-Date.now()
  {const k=(g.epoch||0)+'|'+(p.epoch||0);if(epoch&&k!==epoch){x=p.x;z=p.z;y=vy=pose=0;held=false;if(!racing(g))third=kind(g)==='sumo'&&alive(g,g.you);gv.x=gv.z=0;chargeAt=0;rr=runner();prevG=0;keys.clear();flying.clear();slaps.length=later.length=0;oldRest=-1;oldSit=atTable(p);yaw=yaw0(g);pitch=kind(g)==='sumo'?-.3:kind(g)==='draw'?.07:-.135;camYaw=yaw;just=true}epoch=k}
  if(i!==viewID||force){
   x=p.x;z=p.z;yaw=yaw0(g);pitch=-.135;camYaw=yaw;camPos.set(x,1.74,z)
   viewID=i;just=true
  }
  g.people.forEach((q,k)=>{if(q)buddy(k,q.look)})
  if(kind(g)==='draw'){atl||=atelier(scene);if(g.fun.page!==page){page=g.fun.page;atl.reset();pressing=false;buf=[]}}else page=-1
  if(atBoard()!==wasPen){wasPen=!wasPen;pressing=false;buf=[];keys.clear();if(wasPen)unlock();else canvas.style.cursor='grab'}
  if(p.sit&&p.seat!==oldSeat){
   const i=oldSeat=p.seat
   for(const m of hitboxes){
    m.position.set((m.userData.id%8-3.5)*.178,1.091-Math.floor(m.userData.id/8)*.103,.769+Math.floor(m.userData.id/8)*.269).applyAxisAngle(new T.Vector3(0,1,0),angles[i])
    m.rotation.y=angles[i];m.updateMatrixWorld()
   }
  }
  if(atTable(p)!==oldSit){
   if(oldSit&&!(p.rest>=0)&&p.seat!=null||oldSit&&oldSeat>=0&&!(p.rest>=0)){[x,z]=exit({rest:-1,seat:oldSeat});yaw=Math.atan2(x,z);pitch=-.135}
   turn=0;seatPitch=-.226;hover=-1;$('hover').textContent='';oldSit=atTable(p);drag=null
  }
  $('joystick').classList.toggle('active',!atTable(p)&&!(p.rest>=0))
  seats.forEach((b,k)=>{
   b.visible(g.phase!=='lobby'&&g.mode!=='party'&&g.people.some(q=>q?.sit&&q.seat===k),p.sit&&p.seat===k)
   b.chairObj.visible=!(atTable(p)&&p.seat===k)
  })
  renderer.shadowMap.needsUpdate=true
 }
 function frame(ms){
  requestAnimationFrame(frame)
  const g=state()
  if(!g||document.hidden)return
  const t=ms*.001,dt=Math.min(.048,t-last||.016),e=1-Math.exp(-dt*8.3);last=t
  const me=g.people[g.you],a=angles[me.seat??0],sit=atTable(me),rest=!sit&&me.rest>=0?me.rest:-1,modal=!$('panel').hidden
  walk=false;now=t
  const fk=kind(g),F=g.fun,paints=atBoard(),mineIn=fk==='sumo'&&alive(g,g.you)
  if(fk==='sumo')setRing(F.stage==='ready'?RINK:radius(F.stage==='run'?funNow(g):F.rEnd??=funNow(g)))
  if(rest!==oldRest){
   if(rest>=0){[x,z]=rests[rest];yaw=rests[rest][2]+PI;pitch=-.1}else if(!sit){[x,z]=exit({rest:oldRest})}
   oldRest=rest;y=vy=0
  }
  if(locked()){
   pointer.set(0,0);ray.setFromCamera(pointer,camera)
   aimItem=mine()>=0||modal||running(g)||fk?-1:findItem();hover=g.phase==='play'&&sit&&aimItem<0&&mine()<0?aimed():-1
   aimX=Math.max(-1,Math.min(1,-turn/1.05));aimY=Math.max(-1,Math.min(1,(-.226-seatPitch)/.5))
   $('hover').textContent=mine()>=0?'Tıkla, fırlat':aimItem>=0?kinds[aimItem]+' · tıkla, al':hover>=0?cardLabel(hover):''
   $('app').classList.toggle('aim',aimItem>=0||hover>=0||mine()>=0)
  }
  else if(free&&!modal){
   if(!sit)yaw-=edge*dt*1.7
   const a=running(g)||fk?-1:findItem();aimItem=mine()<0?a:-1
   $('hover').textContent=mine()>=0?'Tıkla, fırlat':aimItem>=0?kinds[aimItem]+' · tıkla, al':hover>=0?cardLabel(hover):''
  }
 { // kartı yakından göster
   const on=hover>=0&&hover<24&&!isUno()&&g.phase==='play'&&!modal?hover:-1
   if(on!==shown){shown=on;$('lens').hidden=on<0;if(on>=0){$('lens').innerHTML='<img alt="" src="'+deck.images[on].image.toDataURL()+'">';$('lens').className=on%8<4?'right':''}}
  }
  { // yakındaki koltuk ve market için tuş ipucu
   const el=$('hover'),k=touchy||sit||modal||fk?'':inCage(x,z)&&cage.shut?'Kafestesin! Kapı yalnızca dışarıdan açılır':rest<0&&!inCage(x,z)&&nearCage()?(cage.shut?'K · Kafesi aç':'K · Kafesi kapat'):api.where()==='sinema'?'M · Video aç':rest>=0?'':api.where()==='market'?'M · Kıyafet seç':api.near()>=0?'R · Otur':''
   if(k.includes('afes'))el.textContent=tipText;if(!el.textContent||el.textContent===tipText){if(k!==tipText||el.textContent!==k)el.textContent=k;tipText=k}
  }
  const carrier=sit?-1:holder(g.you)
  if(me.hold&&!modal){$('hover').textContent='Bırak: E  ·  Fırlat: tıkla  ·  Uzaklık: tekerlek'}else if(wand()&&!sit&&!modal&&!tipText.includes('afes')&&(locked()||free)){const w=aimWand();$('hover').textContent=w?w.name+' · E basılı tut, taşı':'Asa sende · birine ya da bir eşyaya bak'}
  const rc=racing(g),lane=rc?g.race.lanes[g.you]:undefined
  if(rc)$('hover').textContent=''
  if($('app').classList.contains('race')!==rc)$('app').classList.toggle('race',rc)
  if(fk)$('hover').textContent=''
  const part=role(g,g.you),blind=part==='seeker'&&g.hide.stage==='hide',prop=running(g)&&me.prop!=null&&part==='hider'
  if(part){let k='';if(!modal&&part!=='ghost'){const {best}=hunt.aim(g,aimRay(),x,z,part==='seeker'?14:5,part==='seeker',buddies);k=blind?'':part==='seeker'?(touchy?'':'Tıkla, patlat'):best?nameOf(best.k)+' · '+(touchy?'Dönüş':'E ile dönüş'):prop?'':'Bir eşyaya yaklaş ve bak';$('app').classList.toggle('aim',!!best)}$('hover').textContent=k}
  if($('app').classList.contains('hunt')!==!!part)$('app').classList.toggle('hunt',!!part)
  ghost.hurt=Math.max(0,ghost.hurt-dt);ghost.face=Math.max(0,ghost.face-dt);if(ghost.marks.length>Math.ceil(ghost.hurt/9))ghost.marks=ghost.marks.slice(1)
  if(paints){if(atl.last)x+=(penX(atl.last.x)-x)*(1-Math.exp(-dt*9));z=BZ-.85;yaw=PI;pitch=0;low=run=false;if(buf.length&&t>bufAt){bufAt=t+.06;flush()}}
  if(!sit&&rest<0&&!modal&&carrier<0&&!blind&&!paints||mineIn){
   let f=(+keys.has('KeyW')||+keys.has('ArrowUp'))-(+keys.has('KeyS')||+keys.has('ArrowDown'))-joyY
   let r=+keys.has('KeyD')-keys.has('KeyA')+joyX
   yaw+=(+keys.has('ArrowLeft')-keys.has('ArrowRight'))*dt*1.98
   yaw=Math.atan2(sin(yaw),cos(yaw))
   low=held||keys.has('KeyC')||lane!=null&&crawling(x,z);run=!low&&(keys.has('ShiftLeft')||keys.has('ShiftRight')||lane!=null&&Math.hypot(joyX,joyY)>.85)
   if(keys.has('Space')&&y===0){vy=3.75;sound('jump');keys.delete('Space')}
   if(modal||mineIn&&F.stage==='ready')f=r=0
   const speed=dt*(fk==='bomb'&&F.by===g.you&&run?1.17:1)*(inPool(x,z)&&ground(x,z)<-.4?.62:1)*(low?lane!=null?2:1.25:run?4.7:2.36)/Math.max(1,Math.hypot(f,r))
   let nx=x+(cos(yaw)*r-sin(yaw)*f)*speed,nz=z-(sin(yaw)*r+cos(yaw)*f)*speed
   if(run&&(f||r)&&t>bump&&!part&&!fk&&!clear(nx,nz)){ // koşarken çarpan devirir
    const k=movers.findIndex((m,j)=>!g.tips?.[j]&&Math.hypot(m.x-nx,m.z-nz)<m.r+.5);if(k>=0){bump=t+.6;act('knock',{id:k,a:Math.atan2(movers[k].x-x,movers[k].z-z)})}
   }
   if(lane!=null){if(g.race.stage!=='ready'||nz<z||nz<AZ-.4)[x,z]=step(rr,lane,x,z,prevG+y,nx,nz,low,g.race.stage!=='ready')}
   else if(mineIn){ // buzda kayar
    const l=Math.hypot(f,r)||1,ix=(cos(yaw)*r-sin(yaw)*f)/l,iz=-(sin(yaw)*r+cos(yaw)*f)/l,on=prevG>-.3;if(on){gv.x+=ix*6.4*dt;gv.z+=iz*6.4*dt}
    g.people.forEach((q,i)=>{if(i===g.you||!q||!alive(g,i))return;const o=buddies[i].root.position,a=x-o.x,b=z-o.z,d=Math.hypot(a,b)||.01;if(d<.85){const n=(.85-d)*24*dt,vn=(gv.x*a+gv.z*b)/d;gv.x+=a/d*n;gv.z+=b/d*n;if(vn<0){const k=vn*Math.min(1,dt*7);gv.x-=a/d*k;gv.z-=b/d*k}}})
    const k=Math.exp(-dt*(on?1.25:3));gv.x*=k;gv.z*=k;let X=x+gv.x*dt,Z=z+gv.z*dt;const q=Math.hypot(X,Z-SZ);if(q>POOL-.4){X*=(POOL-.4)/q;Z=SZ+(Z-SZ)*(POOL-.4)/q}x=X;z=Z;run=false
   }
   else{
   const cr=Math.hypot(x,z-SZ),side=rc?q=>Math.abs(q)>8.1:fk==='sumo'?(q,v)=>cr>POOL&&Math.hypot(q,v-SZ)>POOL+.35:fk==='bomb'?(q,v)=>inYard(q,v):()=>true
   if(side(nx,z)&&clear(nx,z)&&!hunt.bump(g,x,z,nx,z,y))x=nx
   if((!fk||side(x,nz))&&clear(x,nz)&&!hunt.bump(g,x,z,x,nz,y))z=nz
   }
   walk=!!(f||r)
   if(walk&&!part&&!rc&&!fk)kickBall(run?1:0)
  }else low=run=false
  run&&=walk
  if(carrier>=0){const h=g.people[carrier].hold,at=carry(carrier===g.you?self():g.people[carrier],h),k=1-Math.exp(-dt*16);x+=(at[0]-x)*k;z+=(at[2]-z)*k;prevG=ground(x,z);y+=(Math.max(0,at[1]-prevG)-y)*k;vy=0;walk=run=false}
  else{
   const gr=sit||rest>=0?0:ground(x,z);if(y>0||prevG-gr>.15)y=Math.max(0,y+prevG-gr);prevG=gr
   if(y>0||vy){
    y+=vy*dt;vy-=10.5*dt
    if(y<=0){const on=Math.hypot(x-tramp[0],z-tramp[1])<tramp[2]-.15;if(on&&vy<-2&&!low){vy=Math.min(8.4,-vy*.9+(keys.has('Space')||keys.has('KeyW')?2:.6));y=.001;sound('jump')}else{y=0;vy=0}}
   }
  }
  if(lane!=null&&g.race.stage!=='ready'){ // parkur fiziği
   const [a,b,back]=after(rr,g.race,lane,x,z,y,raceClock(g),dt);x=a;z=b
   if(back){y=vy=0;prevG=ground(x,z);yaw=PI;just=true}
   if(rr.ev==='fall'){sound('miss')}else if(rr.ev==='hit'){shake=1;flash=.5;sound('slap')}else if(rr.ev==='ok')sound('pop');else if(rr.ev==='no')sound('knock');else if(rr.ev==='open')sound('win')
  }
  if(pose&&((walk||y>0||low)&&!onFoot(pose)||(sit||rest>=0)&&(pose>8||pose===7)||emotes[pose-1][2]&&t-poseAt>emotes[pose-1][2]))pose=0
  if(prop)pose=0
  tp=(third||!!pose||mirror||prop)&&!sit&&part!=='seeker'
  focus+=((sit?1:0)-focus)*e
  const height=(prop?Math.max(me.prop>299&&bodyOf(me.prop)[1]===0?1.9:1.25,Math.min(2.6,bodyOf(me.prop)[1]+.35)):rest>=0?1.5:low?1.12:1.74)+y+(sit||rest>=0?0:prevG)+(walk?.031*sin((run?15:11)*t):0)
  camTarget.set(sit?sin(a)*2.62:x,sit?1.62:height,sit?cos(a)*2.62:z)
  camPos.lerp(camTarget,sit||rest>=0||focus>.03?e:1-Math.exp(-dt*23))
  camera.position.copy(camPos);camera.position.y+=.54*sin(focus*PI)
  let diff=(sit?a+turn:yaw)-camYaw
  camYaw+=Math.atan2(sin(diff),cos(diff))*(!locked()&&sit||focus>.04&&focus<.96?e:1)
  camPitch+=((sit?seatPitch:pitch)-camPitch)*(!locked()&&sit||focus>.04&&focus<.96?e:1)
  camera.rotation.set(camPitch-.13*sin(focus*PI),camYaw,walk?.0022*sin(t*6):0,'YXZ')
  dist+=((tp?fk==='sumo'?4.2:2.7:0)-dist)*(1-Math.exp(-dt*9))
  if(mirror&&!sit){dist=2.7;tp=true}else if(dist>.02){ // 3. şahıs: arkadan, duvara girmeden
   const bx=sin(camYaw)*cos(camPitch),by=-sin(camPitch),bz=cos(camYaw)*cos(camPitch),cx=camera.position.x,cy=camera.position.y,cz=camera.position.z
   let d=dist;while(d>.35&&(!inside(cx+bx*d,cz+bz*d,.2,cy+by*d)||cy+by*d>(outside(cx+bx*d,cz+bz*d)?9:4.3)||cy+by*d<.25))d-=.08
   camera.position.set(cx+bx*d,cy+by*d+.12*d/2.7,cz+bz*d);tp&&=d>.8
  }else tp=false
  if(mirror&&tp){ // market: karakterin karşısından
   const f=rest>=0?rests[rest][2]+PI:yaw;let d=2.6;while(d>.9&&!inside(x-sin(f)*d,z-cos(f)*d,.15))d-=.1
   const s=aspect>1.1?-.8:0;v1.set(x+cos(f)*s,1.05,z-sin(f)*s);camera.position.set(x-sin(f)*d+cos(f)*s,1.35,z-cos(f)*d-sin(f)*s);camera.lookAt(v1)
  }
  if(paints){ // çizen tahtaya bakar, imleç kalem olur
   camera.position.set(0,BY-.02,BZ-4.05);camera.rotation.set(0,PI,0);camYaw=PI;tp=false;just=true
  }
  shake=Math.max(0,shake-dt*2.6);flash=Math.max(0,flash-dt*2.2)
  if(shake>0){camera.rotation.z+=shake*.16*sin(t*31);camera.rotation.y+=shake*.09*sin(t*27)}
  $('sore').style.opacity=Math.min(.95,(me.hurt||0)/125+flash*.45)
  pink=Math.max(0,pink-dt*.8);$('love').style.opacity=pink*.8
  const fov=61-6*focus+(run?6:0)+Math.max(0,1.43-aspect)*31
  if(Math.abs(camera.fov-fov)>.005){camera.fov+=(fov-camera.fov)*(just?1:1-Math.exp(-dt*12));camera.updateProjectionMatrix()}
  if(rc&&!isle)isle=island(scene)
  if(isle){
   if(isle.update(rc?g:null,t,dt,rc?raceClock(g):0,g.you,rr))renderer.shadowMap.needsUpdate=true
   const c=lane!=null&&canToss()&&!tp;isle.hand.visible=c||rr.carry&&!tp&&lane!=null;if(isle.hand.visible){isle.hand.position.set(.3,-.27,-.7);camera.updateMatrixWorld();camera.localToWorld(isle.hand.position);isle.hand.quaternion.copy(camera.quaternion)}
   if(rc)isle.aim(g.race,lane,[x,1.6,z+.2],chargeAt&&canToss()?aimRay().direction.toArray():null,chargeAt?swell():0)
   $('power').hidden=!chargeAt;if(chargeAt)$('power').firstElementChild.style.width=100*swell()+'%'
  }
  if(fk==='sumo')ice||=rink(scene);if(fk==='bomb')bomb||=bombModel(scene)
  if(atl){if(atl.root.visible!==(fk==='draw')){atl.root.visible=fk==='draw';renderer.shadowMap.needsUpdate=true}if(fk==='draw')atl.update(t,dt,F.stage==='draw',paints&&!pressing)}
  if(ice){if(ice.root.visible!==(fk==='sumo')){ice.root.visible=fk==='sumo';renderer.shadowMap.needsUpdate=true}if(fk==='sumo'){const r=F.stage==='ready'?RINK:radius(F.stage==='run'?funNow(g):F.rEnd);ice.update(t,r,r<RINK-.01)}}
  for(let n=puffs.length-1;n>=0;n--){const o=puffs[n],q=(t-o.t)/.7;if(q>=1){scene.remove(o.m);o.m.geometry.dispose();o.m.material.dispose();puffs.splice(n,1)}else{o.m.scale.setScalar(o.s*(1-(1-q)**3)+.05);o.m.material.opacity=.85*(1-q)}}
  {const f=rc?110:fk==='sumo'||fk==='draw'?80:54;if(camera.far!==f){camera.far=f;camera.updateProjectionMatrix()}}
  updateRoom(t);updateYard(t,dt);{ // dışarıda gökyüzü mavi, gölgeler bahçede
   const o=camera.position.z>15&&outside(camera.position.x,camera.position.z),k=just?1:1-Math.exp(-dt*3);scene.background.lerp(o?day:dusk,k);scene.fog.color.lerp(o?fogB:fogA,k);scene.fog.density+=((o?.009:.028)-scene.fog.density)*k
   const far=z>190?2+Math.floor((z-AZ+8)/7):z>15?1:0;if(far!==out){out=far;const u=scene.userData.sun;if(far>1){const q=AZ-8+(far-2)*7+9;u.target.position.set(0,0,q);u.position.set(14,19,q-12)}else if(far){u.target.position.set(-2,0,27);u.position.set(12,19,39)}else{u.target.position.set(1,0,7);u.position.set(-12.8,10.9,-15.1)}u.target.updateMatrixWorld();renderer.shadowMap.needsUpdate=true}
  }
  spinner.rotation.y=t*.45;spinner.visible=!((g.mode==='hide'||rc||isUno()||g.mode==='party')&&g.phase!=='lobby')
  uno.update(g,t,camera,hover)
  { // sıra kimdeyse o parlar
   const k=g.phase==='play'&&!part?g.pending?.to!=null?g.pending.to:g.turn:-1,q=k>=0?g.people[k]:null
   mark(q?.seat!=null?q:null,k===g.you&&sit,t);$('turn').hidden=k!==g.you&&!(fk==='bomb'&&F.by===g.you)
  }
  const mineNow=g.uno&&g.turn===g.you&&g.phase==='play'?myCards():null
  for(let i=0;i<buddies.length;i++){
   if(!buddies[i])continue
   let p=g.people[i]
   if(p&&i!==g.you&&p.walk&&!part)knocks.sway(p.x,p.z,dt*(p.run?9:4))
   if(!p&&i===1&&!g.sid&&g.phase==='lobby'&&g.people.filter(Boolean).length===1&&g.you===0&&!Object.keys(g.rooms||{}).length)p={name:'Fındık · Bot',hurt:ghost.hurt,face:ghost.face,marks:ghost.marks,sit:true,seat:atTable(me)&&me.seat===1?0:1,yaw:.51*sin(t*.82),pitch:.09}
   if(p){p.holding=(g.items||[]).some(o=>o.by===i)||fk==='bomb'&&F.by===i||fk==='draw'&&F.stage==='draw'&&F.by===i;const h=holder(i);p.carried=h>=0;if(h>=0&&i!==g.you){const at=carry(h===g.you?self():g.people[h],g.people[h].hold);p.x=at[0];p.z=at[2];p.y=Math.max(0,at[1]-ground(at[0],at[2]))}}
   if(rc&&p&&g.race.bots[i]){p={...p,...botAt(g.race,i,Date.now()+skew)};p.holding=p.z>AZ+isle.E&&!p.walk}
   const b=buddies[i];b.update(running(g)&&p?.prop!=null?null:i===g.you?tp?{...me,self:true,x,z,y,yaw,pitch,walk,run,low,pose,holding:p.holding,carried:carrier>=0}:null:p,t,dt,just)
   if(p&&i!==g.you&&p.secret!=null)b.badge.lookAt(camera.position)
   {const w=b.root.visible&&(i!==g.you||tp)?b.wet:i===g.you?prevG<-.45&&y<.2:false;if(w!==!!wetBefore[i]){wetBefore[i]=w;if(p||i===g.you)if(w){v1.set(i===g.you?x:b.root.position.x,.05,i===g.you?z:b.root.position.z);splash.burst(v1.clone(),14);if(Math.hypot(v1.x-x,v1.z-z)<9)sound('splash')}}}
   if(!g.people[i]?.sit||g.phase==='lobby'||g.mode==='party')continue
   if(g.mode==='uno'){
    const full=new Set(layout(g.uno?.counts[i]||0)),k=1-Math.exp(-dt*15)
    seats[p.seat].pivots.forEach((obj,j)=>{
     obj.visible=full.has(j);const on=(i===g.you?hover:p.hover)===j,ok=i===g.you&&mineNow?.has(j)&&playable(g.uno,mineNow.get(j))
     obj.rotation.x+=((on?.123:-.04)-obj.rotation.x)*k;obj.position.y+=(.993-.103*Math.floor(j/8)+(ok?.045:0)+(on?.018:0)-obj.position.y)*k
    });continue
   }
   for(let j of ids){
    const obj=seats[p.seat].pivots[j],down=p.closed.includes(j),on=(i===g.you?hover:p.hover)===j
    const target=down?(on?-1.03:-1.52):on?.123:-.04
    obj.rotation.x+=(target-obj.rotation.x)*(1-Math.exp(-dt*15))
    obj.position.y=.993-.103*Math.floor(j/8)+(on?.018:0)
   }
  }
  hunt.update(g,t,dt,{x,z,y,yaw,walk})
  {const v=!g.sid&&camera.position.z<100;if(signs.root.visible!==v){signs.root.visible=v;renderer.shadowMap.needsUpdate=true}if(v){const c={};g.people.forEach((p,i)=>{if(!p||p.sit)return;const k=i===g.you?stopAt(x,z):stopAt(p.x,p.z);if(k)c[k]=(c[k]||0)+1});signs.update(t,g.rooms,c)}}
  if(bomb){ // taşıyanın başının üstünde; bendeyse elimde
   const b=fk==='bomb'&&F.by>=0?buddies[F.by]:null,own=b&&F.by===g.you&&!tp;bomb.g.visible=!!b&&(own||b.root.visible)
   if(b){const left=(F.ends-Date.now()-skew)/1000;bomb.update(t,left);camera.updateMatrixWorld()
    if(own){v1.set(.62,-.42,-1.25);camera.localToWorld(v1);bomb.g.position.copy(v1)}else{b.head.getWorldPosition(v1);v1.y+=.78;if(just||bomb.g.position.distanceTo(v1)>9)bomb.g.position.copy(v1);else bomb.g.position.lerp(v1,1-Math.exp(-dt*13))}
    if(F.stage==='run'&&t>tickAt){tickAt=t+Math.max(.13,Math.min(1,left/13));const s=own?[0,1]:far3(b.root.position.x,b.root.position.z);sound('tick',s[0],s[1])}}
  }
  if(walk&&!part)knocks.sway(x,z,dt*(run?9:4))
  held3.clear();g.people.forEach((q,i)=>{if(q?.hold?.t==='m'){const w=i===g.you?self():q,at=carry(w,q.hold),o=movers[q.hold.k],l=o.p3||=[at[0],at[1],at[2]],k=1-Math.exp(-dt*16);for(let n=0;n<3;n++)l[n]+=(at[n]-l[n])*k;held3.set(q.hold.k,[l[0],l[1],l[2],w.yaw])}});movers.forEach((o,k)=>{if(o.p3&&!held3.has(k))o.p3=null})
  if(knocks.update(g.tips,dt,t,wait,held3))renderer.shadowMap.needsUpdate=true
  board_(g.people)
  camera.updateMatrixWorld()
  ;(g.items||[]).forEach((o,k)=>{
   const m=things[k],f=flying.get(k);m.visible=!(part&&g.hide.gone.includes(k+3000));if(!m.visible)return
   if(f){
    const q=(t-f.t)*20,n=f.path.length/3-1
    if(q>=n){flying.delete(k);m.position.set(o.x,o.y,o.z);m.rotation.set(0,isDart(k)?PI:m.rotation.y,0);return}
    const a=Math.floor(q)*3,u=q%1;m.position.set(...[0,1,2].map(c=>f.path[a+c]*(1-u)+f.path[a+3+c]*u));if(isDart(k))m.lookAt(f.path[a+3],f.path[a+4],f.path[a+5]);else{m.rotation.x+=dt*11*(1-q/n);m.rotation.y+=dt*4*(1-q/n)}
   }else if(g.people.some((q,i)=>{if(q?.hold?.t!=='i'||q.hold.k!==k)return false;const at=carry(i===g.you?self():q,q.hold,size(k));v1.set(...at);m.position.lerp(v1,1-Math.exp(-dt*16));m.rotation.y+=dt*2;return true})){}
   else if(k===WAND&&o.by===g.you&&!tp){m.position.set(.34,-.27,-.62);camera.localToWorld(m.position);m.quaternion.copy(camera.quaternion);m.rotateZ(.16);m.rotateX(-.75)}
   else if(k===WAND&&o.by>=0){const b=buddies[o.by];if(!b.root.visible){m.visible=false;return}m.position.set(.1,-.3,.2);b.arms[1].localToWorld(m.position);m.rotation.set(.75,b.root.rotation.y,0,'YXZ')}
   else if(o.by===g.you&&!tp){m.position.set(.3,-.235-.35*size(k),-.62-size(k));camera.localToWorld(m.position);m.quaternion.copy(camera.quaternion);if(isDart(k))m.rotateY(PI)}
   else if(o.by>=0){const b=buddies[o.by];if(!b.root.visible){m.visible=false;return}m.position.set(.08,-.3-size(k)*.5,.06);b.arms[1].localToWorld(m.position)}
   else{m.position.set(o.x,o.y,o.z);if(k!==16&&k!==17)m.rotation.x=m.rotation.z=0;if(isDart(k))m.rotation.y=PI;if(k===WAND){m.rotation.y=t;m.position.y+=.06*sin(t*2)}}
   m.scale.setScalar(k===aimItem?1.1+.05*sin(t*9):o.by===g.you&&!tp&&!f?.62:1)
  })
  beams.forEach(b=>{b.visible=false})
  g.people.forEach((q,i)=>{ // asadan tutulana ışık
   const h=q?.hold;if(!h||!things[WAND].visible)return
   if(h.t==='p'){const b=buddies[h.k];if(h.k===g.you&&!tp)camera.localToWorld(v2.set(0,-.5,-.6));else{v2.copy(b.root.position);v2.y+=.9+(h.k===g.you?y:g.people[h.k]?.y||0)}}
   else if(h.t==='i')v2.copy(things[h.k].position);else{const l=held3.get(h.k);if(!l)return;v2.set(l[0],l[1]+.5,l[2])}
   things[WAND].updateMatrixWorld();things[WAND].localToWorld(v1.set(0,.45,0));let b=beams[i];if(!b){b=beams[i]=new T.Mesh(new T.CylinderGeometry(1,1,1,10,1,true),new T.MeshBasicMaterial({color:0xc08cff,transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));scene.add(b)}
   const l=v1.distanceTo(v2)||.01;b.visible=true;b.position.lerpVectors(v1,v2,.5);b.quaternion.setFromUnitVectors(c1.set(0,1,0),c2.copy(v2).sub(v1).normalize());const w=.022+.008*sin(t*25);b.scale.set(w,l,w);if(Math.random()<dt*7)hearts.burst&&splash.burst(v2.clone(),2)
  })
  $('app').classList.toggle('kino',!!g.film&&x<-17.2&&z>16.7&&z<26.3)
  film.update(g.film,skew,z>16.7&&z<26.3&&x<-16.4,camera,w,h)
  for(const m of gloves)if(m)m.visible=false
  for(let n=slaps.length-1;n>=0;n--){
   const s=slaps[n],q=(t-s.t)/.36,m=gloves[s.from]||=glove(scene,s.from);if(q>=1){slaps.splice(n,1);continue}
   const self=s.from===g.you&&!tp
   if(self)camera.localToWorld(v1.set(.42,-.34,-.5));else{const b=buddies[s.from];if(!b.root.visible){slaps.splice(n,1);if(!s.done)hit(s.to,s.from,1,s.part,s.pt);continue}b.arms[1].localToWorld(v1.set(0,-.2,.1))}
   if(s.to===g.you&&!tp)camera.localToWorld(v2.set(.18,-.02,-.42));else if(s.to<0)camera.localToWorld(v2.set(-.35,-.05,-1.1));else{const w=buddies[s.to];if(s.pt)w.parts[s.part].o.localToWorld(v2.set(...s.pt));else w.head.getWorldPosition(v2)}
   const dx=v2.x-v1.x,dz=v2.z-v1.z,l=Math.hypot(dx,dz)||1,k=q<.5?1-(1-q*2)**2:1-((q-.5)*2)**2,w=q<.5?1-q*2:-(q-.5)*1.6
   m.visible=true;m.position.lerpVectors(v1,v2,k);m.position.x+=-dz/l*w*.75-dx/l*.3*k*(s.to===g.you?0:1);m.position.z+=dx/l*w*.75-dz/l*.3*k*(s.to===g.you?0:1);m.position.y+=.12*sin(q*PI)
   m.quaternion.copy(camera.quaternion);m.rotateY(w*1.2);m.rotateZ(-w*.5)
   if(q>=.45&&!s.done){s.done=true;hit(s.to,s.from,1,s.part,s.pt)}
  }
  for(let n=later.length-1;n>=0;n--)if(t>=later[n].t)later.splice(n,1)[0].go()
  star.update(dt,camera);splash.update(dt,camera);hearts.update(dt,camera)
  just=false
  if(t-stamp>.055){
   stamp=t
   let data={type:'move',x:+x.toFixed(3),z:+z.toFixed(3),y:+y.toFixed(2),walk,run,low,pose,yaw:+(sit?aimX:yaw).toFixed(2),pitch:+(sit?aimY:pitch).toFixed(2),hover}
   let key=JSON.stringify(data)
   if(key!==prev){send(data);prev=key}
  }
  renderer.render(scene,camera)
  $('load').hidden=true
 }
 requestAnimationFrame(frame)
 return api={charge,race(){ // koşucunun ekranı için: hangi istasyonda, ne yapacak
  const g=state(),l=laneNow();if(l==null||!isle)return null;const s=z-AZ;if(s>=isle.E-.25)return {toss:true}
  const q=setTrack(g.race.order).list,i=q.findIndex((o,n)=>s<o.s1+.6||n===q.length-1);return {no:i+1,of:q.length,k:q[i]?.k,rr}},cage(){if(running(state())||!nearCage())return;if(inCage(x,z))sound('knock');else act('cage')},where(){return x<-16.5&&z>16.5?'sinema':z>15.2&&z<22&&Math.abs(x)<5?'market':outside(x,z)?'bahce':''},film,mirror(v){mirror=v},get table(){return atTable(state().people[state().you])},near(){ // yakındaki boş koltuk
  const g=state(),me=g.people[g.you];let k=-1,far=1.75;if(running(g)||funOn(g)||atTable(me)||me.rest>=0)return -1
  rests.forEach((q,j)=>{const l=Math.hypot(q[0]-x,q[1]-z);if(l<far&&!g.people.some(p=>p&&p.rest===j)&&!(q[4]!=null&&g.tips?.[q[4]])){far=l;k=j}});return k},
  pen(m){const g=state();if(!atl||kind(g)!=='draw'||m.page!==g.fun.page||g.fun.by===g.you)return;atl.add(m)},ink(m){const g=state();if(atl&&kind(g)==='draw'&&m.page===g.fun.page)atl.load(m.list)},
  brush,penOp(op){if(!painting())return;flush();if(op==='undo'&&!atl.list.length)return;ink({type:'pen',page:state().fun.page,op});atl.add({op},true)},still(){keys.clear()},get atl(){return atl},
  spot(){const g=state(),me=g.people[g.you];if(g.sid)return '';if(me.sit)return 'masa';return stopAt(x,z)||(z<6&&Math.hypot(x,z)<5.6?'masa':'')},
  sync,deck,fx,event,hunt,slap,lock,unlock,menu,jump(){keys.add('Space')},crouch(){held=!held;return held},view(){third=!third},dbg:{aimBody,aimWand,aimRay,get v(){return {x,y,z,yaw,pose,tp,low,run,dist,rr}},look(a,b){yaw=a;pitch=b},get isle(){return isle},buddies,camera,go(a,b,c=yaw,d=0){x=a;z=b;yaw=c;pitch=d}}}
}

