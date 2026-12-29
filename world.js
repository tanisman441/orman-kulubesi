import {T,sin,cos,PI} from './art.js'
import {room} from './room.js'
import {table,board,makeDeck} from './deck.js'
import {friend} from './friends.js'
import {angles,clear,animals,ids} from './rules.js'
const $=id=>document.getElementById(id)
export function world({state,send,pick,seat}){
 const canvas=$('world'),scene=new T.Scene(),camera=new T.PerspectiveCamera(61,1,.03,54)
 const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 renderer.setPixelRatio(Math.min(1.65,devicePixelRatio))
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 renderer.outputColorSpace=T.SRGBColorSpace
 const updateRoom=room(scene),spinner=table(scene),deck=makeDeck(),seats=[],buddies=[]
 for(let i=0;i<4;i++){seats.push(board(scene,deck,i));buddies.push(friend(scene,i,deck))}
 const hitboxes=[],ray=new T.Raycaster(),pointer=new T.Vector2(),keys=new Set()
 const plate=new T.BoxGeometry(.176,.217,.027),dummy=new T.MeshBasicMaterial()
 for(let i of ids){
  const m=new T.Mesh(plate,dummy);m.position.set((i%8-3.5)*.178,1.091-Math.floor(i/8)*.103,.769+Math.floor(i/8)*.269)
  m.userData.id=i;hitboxes.push(m)
 }
 const target=new T.Mesh(new T.CylinderGeometry(1.84,1.85,1.12,32),dummy);target.position.y=.57;target.updateMatrixWorld()
 let w,h,portrait,aspect,x=1.62,z=4.76,yaw=.3,pitch=-.135,walk=false,hover=-1,focus=0,just=true,aimX=0,aimY=0,camYaw=.30,camPitch=-.135,turn=0
 let drag,joy,joyX=0,joyY=0,lx,ly,last=0,stamp=0,prev='',viewID=-1,oldSit=false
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
  if(!g.people[g.you].sit)return ray.intersectObject(target,false).length?-2:-1
  if(g.phase!=='play')return -1
  return ray.intersectObjects(hitboxes,false)[0]?.object.userData.id??-1
 }
 function cursor(e){
  hover=rayAt(e)
  canvas.style.cursor=hover===-1?'grab':'pointer'
  $('hover').textContent=hover>=0?animals[hover]:''
 }
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onpointerdown=e=>{
  if(drag||!state())return
  canvas.setPointerCapture(e.pointerId);const [u,v]=point(e)
  drag={id:e.pointerId,u,v,lastX:u,lastY:v,moved:false,hit:rayAt(e),right:e.button===2}
 }
 canvas.onpointermove=e=>{
  if(!state())return
  if(!drag){cursor(e);return}
  if(drag.id!==e.pointerId)return
  const [u,v]=point(e),dx=u-drag.lastX,dy=v-drag.lastY
  if(Math.hypot(u-drag.u,v-drag.v)>5)drag.moved=true
  let s=state()
  if(drag.moved){
   if(!s.people[s.you].sit){
    yaw-=dx*.005;pitch=Math.max(-1,Math.min(1,pitch-dy*.004))
   }else turn=Math.max(-1.05,Math.min(1.05,turn-dx*.004))
   hover=-1;$('hover').textContent=''
  }
  drag.lastX=u;drag.lastY=v
 }
 canvas.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  const g=state()
  if(!drag.right&&!drag.moved&&g){
   if(drag.hit>=0&&g.phase==='play')pick(drag.hit)
   else if(drag.hit===-2)seat()
  }
  drag=null;turn=0;if(e.pointerType==='touch'){hover=-1;$('hover').textContent=''}
 }
 canvas.onpointercancel=()=>{drag=null;turn=0}
 canvas.onpointerleave=()=>{hover=-1;$('hover').textContent=''}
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
 window.addEventListener('keydown',e=>{if($('panel').hidden)keys.add(e.code)})
 window.addEventListener('keyup',e=>keys.delete(e.code))
 window.addEventListener('blur',()=>{keys.clear();drag=null;turn=0;joypad.onpointerup()})
 function sync(g,force=false){
  const i=g.you,p=g.people[i]
  if(i!==viewID||force){
   x=p.x;z=p.z;yaw=Math.atan2(x,z);pitch=-.135;camYaw=yaw;camPos.set(x,1.74,z)
   viewID=i;just=true
   for(const m of hitboxes){
    m.position.set((m.userData.id%8-3.5)*.178,1.091-Math.floor(m.userData.id/8)*.103,.769+Math.floor(m.userData.id/8)*.269).applyAxisAngle(new T.Vector3(0,1,0),angles[i])
    m.rotation.y=angles[i];m.updateMatrixWorld()
   }
  }
  if(p.sit!==oldSit){turn=0;hover=-1;$('hover').textContent='';oldSit=p.sit;drag=null}
  $('joystick').classList.toggle('active',!p.sit)
  seats.forEach((b,k)=>{
   b.visible(!!g.people[k]?.sit&&g.phase!=='lobby',k===i)
   b.chairObj.visible=!(p.sit&&k===i)
  })
  renderer.shadowMap.needsUpdate=true
 }
 function frame(ms){
  requestAnimationFrame(frame)
  const g=state()
  if(!g||document.hidden)return
  const t=ms*.001,dt=Math.min(.048,t-last||.016),e=1-Math.exp(-dt*8.3);last=t
  const me=g.people[g.you],a=angles[g.you],sit=me.sit,modal=!$('panel').hidden
  walk=false
  if(!sit&&!modal){
   const f=(+keys.has('KeyW')||+keys.has('ArrowUp'))-(+keys.has('KeyS')||+keys.has('ArrowDown'))-joyY
   const r=+keys.has('KeyD')-keys.has('KeyA')+joyX
   yaw+=(+keys.has('ArrowLeft')-keys.has('ArrowRight'))*dt*1.98
   yaw=Math.atan2(sin(yaw),cos(yaw))
   const speed=dt*(keys.has('ShiftLeft')?4.1:2.36)/Math.max(1,Math.hypot(f,r))
   let nx=x+(cos(yaw)*r-sin(yaw)*f)*speed,nz=z-(sin(yaw)*r+cos(yaw)*f)*speed
   if(clear(nx,z))x=nx
   if(clear(x,nz))z=nz
   walk=!!(f||r)
  }
  focus+=((sit?1:0)-focus)*e
  const height=1.74+(walk?.031*sin(11*t):0)
  camTarget.set(sit?sin(a)*2.62:x,sit?1.62:height,sit?cos(a)*2.62:z)
  camPos.lerp(camTarget,sit||focus>.03?e:1-Math.exp(-dt*23))
  camera.position.copy(camPos);camera.position.y+=.54*sin(focus*PI)
  let diff=(sit?a+turn:yaw)-camYaw
  camYaw+=Math.atan2(sin(diff),cos(diff))*(sit||focus>.04?e:1)
  camPitch+=((sit?-.226:pitch)-camPitch)*(sit||focus>.04?e:1)
  camera.rotation.set(camPitch-.13*sin(focus*PI),camYaw,walk?.0022*sin(t*6):0,'YXZ')
  const fov=61-6*focus+Math.max(0,1.43-aspect)*31
  if(Math.abs(camera.fov-fov)>.005){camera.fov=fov;camera.updateProjectionMatrix()}
  updateRoom(t);spinner.rotation.y=t*.45
  for(let i=0;i<4;i++){
   let p=g.people[i]
   if(!p&&i===1&&g.phase==='lobby'&&g.people.filter(Boolean).length===1&&g.you===0)p={name:'Fındık · Bot',sit:true,yaw:.51*sin(t*.82),pitch:.09}
   const b=buddies[i];b.update(i===g.you?null:p,t,dt,just)
   if(p&&i!==g.you&&p.secret!=null)b.badge.lookAt(camera.position)
   if(!g.people[i]?.sit||g.phase==='lobby')continue
   for(let j of ids){
    const obj=seats[i].pivots[j],down=p.closed.includes(j),on=(i===g.you?hover:p.hover)===j
    const target=down?(on?-1.03:-1.52):on?.123:-.04
    obj.rotation.x+=(target-obj.rotation.x)*(1-Math.exp(-dt*15))
    obj.position.y=.993-.103*Math.floor(j/8)+(on?.018:0)
   }
  }
  just=false
  if(t-stamp>.055){
   stamp=t
   let data={type:'move',x:+x.toFixed(3),z:+z.toFixed(3),walk,yaw:+(sit?aimX:yaw).toFixed(2),pitch:+(sit?aimY:pitch).toFixed(2),hover}
   let key=JSON.stringify(data)
   if(key!==prev){send(data);prev=key}
  }
  renderer.render(scene,camera)
  $('load').hidden=true
 }
 requestAnimationFrame(frame)
 return {sync,deck}
}
