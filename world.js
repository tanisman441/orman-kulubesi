import {T,sin,cos,PI} from './art.js'
import {room} from './room.js'
import {table,board,makeDeck} from './deck.js'
import {friend} from './friends.js'
import {ids} from './rules.js'
import {angles,clear,inside,atTable,rests,movers,exit} from './harita.js'
import {annex,knockables} from './odalar.js'
import {props,glove,stars} from './seyler.js'
import {kinds,size} from './saka.js'
import {wheel,emotes} from './emotlar.js'
import {unoTable,unoBack,layout,turnMark} from './unokart.js'
import {slots,playable} from './uno.js'
const $=id=>document.getElementById(id)
export function world({state,send,pick,seat,act,sound}){
 const canvas=$('world'),scene=new T.Scene(),camera=new T.PerspectiveCamera(61,1,.03,54)
 const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 renderer.setPixelRatio(Math.min(1.65,devicePixelRatio))
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 renderer.outputColorSpace=T.SRGBColorSpace
 const updateRoom=room(scene),board_=annex(scene),knocks=knockables(scene),wait=new Map(),spinner=table(scene),deck=makeDeck(),seats=[],buddies=[]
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
 const mark=turnMark(scene);let unoKey='',unoHits=[]
 function aimed(){ // nişandaki kart; Uno'da yalnızca dolu yuvalar ve çekme destesi (24)
  if(!isUno())return ray.intersectObjects(hitboxes,false)[0]?.object.userData.id??-1
  const g=state(),k=g.step+'|'+g.uno?.hand;if(k!==unoKey){unoKey=k;const m=myCards();unoHits=[...hitboxes.filter(h=>m.has(h.userData.id)),uno.hit]}
  return ray.intersectObjects(unoHits,false)[0]?.object.userData.id??-1
 }
 const cardLabel=k=>k===24?'Desteden kart çek':deck.names[k]||''
 const target=new T.Mesh(new T.CylinderGeometry(1.84,1.85,1.12,32),dummy);target.position.y=.57;target.updateMatrixWorld()
 let w,h,portrait,aspect,x=1.62,z=4.76,yaw=.3,pitch=-.135,walk=false,hover=-1,focus=0,just=true,aimX=0,aimY=0,camYaw=.30,camPitch=-.135,turn=0
 const things=props(scene),gloves=[],star=stars(scene),hearts=stars(scene,true),flying=new Map(),slaps=[],later=[],v1=new T.Vector3(),v2=new T.Vector3(),ghost={hurt:0}
 let seatPitch=-.226,aimItem=-1,shake=0,flash=0,now=0,shown=-1,free=false,px=null,edge=0
 let y=0,vy=0,low=false,run=false,pose=0,poseAt=0,third=false,dist=0,tp=false,mirror=false,pink=0,held=false
 const menu=wheel($('wheel'),k=>{pose=k;poseAt=now})
 const locked=()=>document.pointerLockElement===canvas
 const mine=()=>(state()?.items||[]).findIndex(o=>o.by===state().you)
 function lock(){ // fare kilidi olmayan yerlerde (gömülü pencere) bakış imleci izler
  if(matchMedia('(pointer:coarse)').matches||locked())return
  const no=e=>{if(e?.name==='WrongDocumentError'||e?.name==='NotSupportedError')free=true}
  try{const q=canvas.requestPointerLock();if(q?.catch)q.catch(no);else if(!canvas.requestPointerLock)free=true}catch(e){no(e)}
 }
 function unlock(){if(!locked())return false;document.exitPointerLock();return true}
 document.addEventListener('pointerlockchange',()=>{$('app').classList.toggle('locked',locked());hover=aimItem=-1;$('hover').textContent='';drag=null})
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
 function toss(){const d=ray.ray.direction;act('throw',{d:[d.x,d.y,d.z].map(v=>+v.toFixed(3))})}
 function slap(kind='slap'){ // bakılan kişiye; yakında kimse yoksa boşa sallar
  const g=state();if(!g)return;const me=g.people[g.you];let best=-1,top=atTable(me)?.72:.55
  camera.getWorldDirection(v2);const from=atTable(me)?camera.position.clone():new T.Vector3(x,1.6+y,z)
  if(tp)v2.y=0,v2.normalize()
  buddies.forEach((b,i)=>{
   if(i===g.you||!b.root.visible)return
   b.head.getWorldPosition(v1);const d=v1.distanceTo(from);if(!atTable(me)&&d>2.7)return
   if(tp)v1.y=from.y
   const c=v1.sub(from).normalize().dot(v2);if(c>top){top=c;best=i}
  })
  if(best>=0&&!g.people[best]){ghost.hurt=Math.max(0,Math.min(100,ghost.hurt+(kind==='kiss'?-14:9)));fx({kind,from:g.you,to:best});return}
  if(best<0&&kind==='slap'&&!atTable(me)){ // önünde devrilecek eşya var mı
   let k=-1,far=1.9;movers.forEach((m,j)=>{const dx=m.x-x,dz=m.z-z,l=Math.hypot(dx,dz)-m.r;if(l<far&&(dx*-sin(yaw)+dz*-cos(yaw))/(l+m.r)>.72){far=l;k=j}})
   if(k>=0){act('knock',{id:k,a:Math.atan2(movers[k].x-x,movers[k].z-z)});return}
  }
  if(best>=0)act(kind,{id:best})
  else if(kind==='kiss'){sound('kiss');if(tp)buddies[g.you].kiss(now)}
  else{slaps.push({from:g.you,to:-1,t:now,done:true});sound('miss')}
 }
 function hit(to,from,f){ // darbe anı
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
  b.punch(dx,dz,f);star.burst(v1.clone(),f>=1?9:7);sound('slap')
 }
 function fx(a){
  if(a.kind==='slap'){slaps.push({from:a.from,to:a.to,t:now,done:false})}
  if(a.kind==='kiss'){
   buddies[a.from]?.kiss(now)
   later.push({t:now+.26,go:()=>{const b=buddies[a.to];sound('kiss');if(a.to===state().you){pink=1;if(!tp){camera.localToWorld(v1.set(0,-.35,-1.9));hearts.burst(v1.clone(),8);return}}b.happy(now);b.head.getWorldPosition(v1);v1.y+=.25;hearts.burst(v1.clone(),8)}})
  }
  if(a.kind==='grab')sound('pop')
  if(a.kind==='knock'){sound('knock')}
  if(a.knocked){wait.set(a.knocked[0],now+a.knocked[1]);later.push({t:now+a.knocked[1],go:()=>sound('knock')})}
  if(a.win)later.push({t:now+(a.path.length/3-1)/20*(a.win.game==='darts'?1:.45),go:()=>{sound('win');v1.set(...a.path.slice(-3));if(a.win.game==='hoops')v1.set(16.1,2.9,10.5);star.burst(v1.clone(),14)}})
  if(a.kind==='throw'){flying.set(a.id,{path:a.path,t:now});sound('miss');if(a.hits.length)later.push({t:now+a.hits[1],go:()=>hit(a.hits[0],a.from,.7)})}
 }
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
  if(e.pointerType==='mouse'){
   if(!locked()&&!free){if(e.button===0)lock();return}
   if(e.button!==0)return
   if(free){cursor(e);aimItem=findItem()}
   if(mine()>=0)toss();else if(aimItem>=0)act('grab',{id:aimItem});else if(hover>=0)pick(hover);else if(free&&hover===-2)seat()
   return
  }
  canvas.setPointerCapture(e.pointerId);const [u,v]=point(e)
  drag={id:e.pointerId,u,v,lastX:u,lastY:v,moved:false,hit:rayAt(e),right:e.button===2}
 }
 canvas.onpointermove=e=>{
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
  if(drag?.id!==e.pointerId)return
  const g=state()
  if(!drag.right&&!drag.moved&&g){
   rayAt(e);const k=findItem()
   if(mine()>=0)toss();else if(k>=0)act('grab',{id:k})
   else if(drag.hit>=0&&g.phase==='play')pick(drag.hit)
   else if(drag.hit===-2)seat()
  }
  drag=null;if(e.pointerType==='touch'){hover=-1;$('hover').textContent=''}
 }
 canvas.onpointercancel=()=>{drag=null}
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
 })
 window.addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='KeyG')menu.close(true)})
 window.addEventListener('blur',()=>{keys.clear();menu.close();drag=null;joypad.onpointerup()})
 function sync(g,force=false){
  const i=g.you,p=g.people[i]
  deck.select(g.mode,g.names,g.uno)
  if(i!==viewID||force){
   x=p.x;z=p.z;yaw=Math.atan2(x,z);pitch=-.135;camYaw=yaw;camPos.set(x,1.74,z)
   viewID=i;just=true
  }
  g.people.forEach((q,k)=>{if(q)buddy(k,q.look)})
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
   b.visible(g.phase!=='lobby'&&g.people.some(q=>q?.sit&&q.seat===k),p.sit&&p.seat===k)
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
  if(rest!==oldRest){
   if(rest>=0){[x,z]=rests[rest];yaw=rests[rest][2]+PI;pitch=-.1}else if(!sit){[x,z]=exit({rest:oldRest})}
   oldRest=rest;y=vy=0
  }
  if(locked()){
   pointer.set(0,0);ray.setFromCamera(pointer,camera)
   aimItem=mine()>=0||modal?-1:findItem();hover=g.phase==='play'&&sit&&aimItem<0&&mine()<0?aimed():-1
   aimX=Math.max(-1,Math.min(1,-turn/1.05));aimY=Math.max(-1,Math.min(1,(-.226-seatPitch)/.5))
   $('hover').textContent=mine()>=0?'Tıkla, fırlat':aimItem>=0?kinds[aimItem]+' · tıkla, al':hover>=0?cardLabel(hover):''
   $('app').classList.toggle('aim',aimItem>=0||hover>=0||mine()>=0)
  }
  else if(free&&!modal){
   if(!sit)yaw-=edge*dt*1.7
   const a=findItem();aimItem=mine()<0?a:-1
   $('hover').textContent=mine()>=0?'Tıkla, fırlat':aimItem>=0?kinds[aimItem]+' · tıkla, al':hover>=0?cardLabel(hover):''
  }
 { // kartı yakından göster
   const on=hover>=0&&hover<24&&!isUno()&&g.phase==='play'&&!modal?hover:-1
   if(on!==shown){shown=on;$('lens').hidden=on<0;if(on>=0){$('lens').innerHTML='<img alt="" src="'+deck.images[on].image.toDataURL()+'">';$('lens').className=on%8<4?'right':''}}
  }
  { // yakındaki koltuk ve market için tuş ipucu
   const el=$('hover'),k=touchy||sit||rest>=0||modal?'':z>15.2?'M · Kıyafet seç':api.near()>=0?'R · Otur':''
   if(!el.textContent||el.textContent===tipText){if(k!==tipText||el.textContent!==k)el.textContent=k;tipText=k}
  }
  ghost.hurt=Math.max(0,ghost.hurt-dt)
  if(!sit&&rest<0&&!modal){
   const f=(+keys.has('KeyW')||+keys.has('ArrowUp'))-(+keys.has('KeyS')||+keys.has('ArrowDown'))-joyY
   const r=+keys.has('KeyD')-keys.has('KeyA')+joyX
   yaw+=(+keys.has('ArrowLeft')-keys.has('ArrowRight'))*dt*1.98
   yaw=Math.atan2(sin(yaw),cos(yaw))
   low=held||keys.has('KeyC');run=!low&&(keys.has('ShiftLeft')||keys.has('ShiftRight'))
   if(keys.has('Space')&&y===0){vy=3.75;sound('jump');keys.delete('Space')}
   const speed=dt*(low?1.25:run?4.7:2.36)/Math.max(1,Math.hypot(f,r))
   let nx=x+(cos(yaw)*r-sin(yaw)*f)*speed,nz=z-(sin(yaw)*r+cos(yaw)*f)*speed
   if(run&&(f||r)&&t>bump&&!clear(nx,nz)){ // koşarken çarpan devirir
    const k=movers.findIndex((m,j)=>!g.tips?.[j]&&Math.hypot(m.x-nx,m.z-nz)<m.r+.5);if(k>=0){bump=t+.6;act('knock',{id:k,a:Math.atan2(movers[k].x-x,movers[k].z-z)})}
   }
   if(clear(nx,z))x=nx
   if(clear(x,nz))z=nz
   walk=!!(f||r)
  }else low=run=false
  run&&=walk
  if(y>0||vy){y+=vy*dt;vy-=10.5*dt;if(y<=0){y=0;vy=0}}
  if(pose&&(walk||y>0||low||(sit||rest>=0)&&pose>8||emotes[pose-1][2]&&t-poseAt>emotes[pose-1][2]))pose=0
  tp=(third||!!pose||mirror)&&!sit
  focus+=((sit?1:0)-focus)*e
  const height=(rest>=0?1.5:low?1.12:1.74)+y+(walk?.031*sin((run?15:11)*t):0)
  camTarget.set(sit?sin(a)*2.62:x,sit?1.62:height,sit?cos(a)*2.62:z)
  camPos.lerp(camTarget,sit||rest>=0||focus>.03?e:1-Math.exp(-dt*23))
  camera.position.copy(camPos);camera.position.y+=.54*sin(focus*PI)
  let diff=(sit?a+turn:yaw)-camYaw
  camYaw+=Math.atan2(sin(diff),cos(diff))*(!locked()&&sit||focus>.04&&focus<.96?e:1)
  camPitch+=((sit?seatPitch:pitch)-camPitch)*(!locked()&&sit||focus>.04&&focus<.96?e:1)
  camera.rotation.set(camPitch-.13*sin(focus*PI),camYaw,walk?.0022*sin(t*6):0,'YXZ')
  dist+=((tp?2.7:0)-dist)*(1-Math.exp(-dt*9))
  if(mirror&&!sit){dist=2.7;tp=true}else if(dist>.02){ // 3. şahıs: arkadan, duvara girmeden
   const bx=sin(camYaw)*cos(camPitch),by=-sin(camPitch),bz=cos(camYaw)*cos(camPitch),cx=camera.position.x,cy=camera.position.y,cz=camera.position.z
   let d=dist;while(d>.35&&(!inside(cx+bx*d,cz+bz*d,.2,cy+by*d)||cy+by*d>4.3||cy+by*d<.25))d-=.08
   camera.position.set(cx+bx*d,cy+by*d+.12*d/2.7,cz+bz*d);tp&&=d>.8
  }else tp=false
  if(mirror&&tp){ // market: karakterin karşısından
   const f=rest>=0?rests[rest][2]+PI:yaw;let d=2.6;while(d>.9&&!inside(x-sin(f)*d,z-cos(f)*d,.15))d-=.1
   const s=aspect>1.1?-.8:0;v1.set(x+cos(f)*s,1.05,z-sin(f)*s);camera.position.set(x-sin(f)*d+cos(f)*s,1.35,z-cos(f)*d-sin(f)*s);camera.lookAt(v1)
  }
  shake=Math.max(0,shake-dt*2.6);flash=Math.max(0,flash-dt*2.2)
  if(shake>0){camera.rotation.z+=shake*.16*sin(t*31);camera.rotation.y+=shake*.09*sin(t*27)}
  $('sore').style.opacity=Math.min(.95,(me.hurt||0)/125+flash*.45)
  pink=Math.max(0,pink-dt*.8);$('love').style.opacity=pink*.8
  const fov=61-6*focus+(run?6:0)+Math.max(0,1.43-aspect)*31
  if(Math.abs(camera.fov-fov)>.005){camera.fov+=(fov-camera.fov)*(just?1:1-Math.exp(-dt*12));camera.updateProjectionMatrix()}
  updateRoom(t);spinner.rotation.y=t*.45;spinner.visible=!(isUno()&&g.phase!=='lobby')
  uno.update(g,t,camera,hover)
  { // sıra kimdeyse o parlar
   const k=g.phase==='play'?g.pending?g.pending.to:g.turn:-1,q=k>=0?g.people[k]:null
   mark(q?.seat!=null?q:null,k===g.you&&sit,t);$('turn').hidden=k!==g.you
  }
  const mineNow=g.uno&&g.turn===g.you&&g.phase==='play'?myCards():null
  for(let i=0;i<buddies.length;i++){
   let p=g.people[i]
   if(p&&i!==g.you&&p.walk)knocks.sway(p.x,p.z,dt*(p.run?9:4))
   if(!p&&i===1&&g.phase==='lobby'&&g.people.filter(Boolean).length===1&&g.you===0)p={name:'Fındık · Bot',hurt:ghost.hurt,sit:true,seat:atTable(me)&&me.seat===1?0:1,yaw:.51*sin(t*.82),pitch:.09}
   if(p)p.holding=(g.items||[]).some(o=>o.by===i)
   const b=buddies[i];b.update(i===g.you?tp?{...me,self:true,x,z,y,yaw,pitch,walk,run,low,pose,holding:p.holding}:null:p,t,dt,just)
   if(p&&i!==g.you&&p.secret!=null)b.badge.lookAt(camera.position)
   if(!g.people[i]?.sit||g.phase==='lobby')continue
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
  if(walk)knocks.sway(x,z,dt*(run?9:4))
  if(knocks.update(g.tips,dt,t,wait))renderer.shadowMap.needsUpdate=true
  board_(g.people)
  camera.updateMatrixWorld()
  ;(g.items||[]).forEach((o,k)=>{
   const m=things[k],f=flying.get(k);m.visible=true
   if(f){
    const q=(t-f.t)*20,n=f.path.length/3-1
    if(q>=n){flying.delete(k);m.position.set(o.x,o.y,o.z);m.rotation.set(0,k>12?PI:m.rotation.y,0);return}
    const a=Math.floor(q)*3,u=q%1;m.position.set(...[0,1,2].map(c=>f.path[a+c]*(1-u)+f.path[a+3+c]*u));if(k>12)m.lookAt(f.path[a+3],f.path[a+4],f.path[a+5]);else{m.rotation.x+=dt*11*(1-q/n);m.rotation.y+=dt*4*(1-q/n)}
   }else if(o.by===g.you&&!tp){m.position.set(.3,-.235-.35*size(k),-.62-size(k));camera.localToWorld(m.position);m.quaternion.copy(camera.quaternion);if(k>12)m.rotateY(PI)}
   else if(o.by>=0){const b=buddies[o.by];if(!b.root.visible){m.visible=false;return}m.position.set(.08,-.3-size(k)*.5,.06);b.arms[1].localToWorld(m.position)}
   else{m.position.set(o.x,o.y,o.z);m.rotation.x=m.rotation.z=0;if(k>12)m.rotation.y=PI}
   m.scale.setScalar(k===aimItem?1.1+.05*sin(t*9):o.by===g.you&&!tp&&!f?.62:1)
  })
  for(const m of gloves)if(m)m.visible=false
  for(let n=slaps.length-1;n>=0;n--){
   const s=slaps[n],q=(t-s.t)/.36,m=gloves[s.from]||=glove(scene,s.from);if(q>=1){slaps.splice(n,1);continue}
   const self=s.from===g.you&&!tp
   if(self)camera.localToWorld(v1.set(.42,-.34,-.5));else{const b=buddies[s.from];if(!b.root.visible){slaps.splice(n,1);if(!s.done)hit(s.to,s.from,1);continue}b.arms[1].localToWorld(v1.set(0,-.2,.1))}
   if(s.to===g.you&&!tp)camera.localToWorld(v2.set(.18,-.02,-.42));else if(s.to<0)camera.localToWorld(v2.set(-.35,-.05,-1.1));else{buddies[s.to].head.getWorldPosition(v2)}
   const dx=v2.x-v1.x,dz=v2.z-v1.z,l=Math.hypot(dx,dz)||1,k=q<.5?1-(1-q*2)**2:1-((q-.5)*2)**2,w=q<.5?1-q*2:-(q-.5)*1.6
   m.visible=true;m.position.lerpVectors(v1,v2,k);m.position.x+=-dz/l*w*.75-dx/l*.3*k*(s.to===g.you?0:1);m.position.z+=dx/l*w*.75-dz/l*.3*k*(s.to===g.you?0:1);m.position.y+=.12*sin(q*PI)
   m.quaternion.copy(camera.quaternion);m.rotateY(w*1.2);m.rotateZ(-w*.5)
   if(q>=.45&&!s.done){s.done=true;hit(s.to,s.from,1)}
  }
  for(let n=later.length-1;n>=0;n--)if(t>=later[n].t)later.splice(n,1)[0].go()
  star.update(dt,camera);hearts.update(dt,camera)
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
 return api={mirror(v){mirror=v},get table(){return atTable(state().people[state().you])},near(){ // yakındaki boş koltuk
  const g=state(),me=g.people[g.you];let k=-1,far=1.75;if(atTable(me)||me.rest>=0)return -1
  rests.forEach((q,j)=>{const l=Math.hypot(q[0]-x,q[1]-z);if(l<far&&!g.people.some(p=>p&&p.rest===j)&&!(q[4]!=null&&g.tips?.[q[4]])){far=l;k=j}});return k},
  sync,deck,fx,slap,lock,unlock,menu,jump(){keys.add('Space')},crouch(){held=!held;return held},view(){third=!third},dbg:{get v(){return {x,y,z,yaw,pose,tp,low,run,dist}},buddies,camera,go(a,b,c=yaw,d=0){x=a;z=b;yaw=c;pitch=d}}}
}

