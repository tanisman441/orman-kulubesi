import {T,PI,TAU,cos,sin,tex,group,box,egg,cyl,ring,line,plane,ao,mat,label,batch} from './art.js'
import {colors} from './rules.js'
import {angles,atTable,rests,spot,ground} from './harita.js'
import {emoji} from './parti.js'
import {palette,dressBody,dressHead,dressFace} from './kiyafet.js'
const bright=['#ffbb45','#c9ea64','#8ee9e0','#ffc4b3'],shades=['#267368','#bc4539','#d07930','#635490']
const ink='#392018'
const words=new Map()
export const wordTex=w=>{if(!words.has(w))words.set(w,tex(256,306,g=>{g.fillStyle='#fff4d6';g.fillRect(0,0,256,306);g.strokeStyle='#e2503b';g.lineWidth=14;g.strokeRect(7,7,242,292);g.textAlign='center';g.fillStyle='#000';g.font='128px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';g.fillText(emoji(w),128,168);g.fillStyle='#3a1d12';g.font='bold 42px "Trebuchet MS",Arial';const p=w.split(' ');if(w.length>11&&p.length>1){g.font='bold 34px "Trebuchet MS",Arial';const m=Math.ceil(p.length/2);g.fillText(p.slice(0,m).join(' '),128,230,220);g.fillText(p.slice(m).join(' '),128,270,220)}else g.fillText(w,128,252,220)}));return words.get(w)}
const wordMat=new Map(),wordCard=w=>{if(!wordMat.has(w))wordMat.set(w,new T.MeshBasicMaterial({map:wordTex(w),toneMapped:false}));return wordMat.get(w)}
export function friend(scene,i,deck,look=null){
 const root=group(scene),rig=group(root),body=group(rig),head=group(body,0,1.21,0),skin=look?palette[look.skin]:colors[i%colors.length],hat=group(head),coat=look?palette[look.color]:shades[(i+(i>>2))%4],face=group(head)
 const shade=ao(root,0,.017,0,1.2,.83),legs=[],arms=[],eyes=[]
 egg(body,coat,0,.611,0,.324,.375,.27,36)
 if(look)dressBody(body,look);else egg(body,bright[(i+(i>>2))%4],0,.575,.12,.2,.225,.185,36)
 if(!look)for(let j=0;j<2;j++)egg(body,ink,0,.52+j*.11,.303,.024,.024,.013)
 ring(body,'#ffcc6d',0,.814,0,.275,.059)
 const fabric=new T.MeshStandardMaterial({color:skin,roughness:.97,bumpMap:tex(256,256,(g,w,h)=>{
  for(let j=0;j<h;j+=4)for(let k=0;k<w;k+=4){g.fillStyle=(j+k)%8?'#999':'#fff';g.fillRect(k,j,3,3)}
 }),bumpScale:.012})
 egg(hat,fabric,0,0,0,.452,.422,.41,36)
 for(let d of [-1,1]){
  const a=group(body,d*.275,.744,0);arms.push(a)
  egg(a,coat,d*.047,-.069,.004,.116,.153,.118)
  egg(a,skin,d*.083,-.218,.04,.113,.121,.117,20)
  egg(a,bright[(i+(i>>2))%4],d*.018,-.181,.127,.052,.054,.045)
  let l=group(rig,d*.144,.353,0);legs.push(l)
  egg(l,skin,0,-.12,0,.082,.178,.084)
  egg(l,'#683926',0,-.244,.045,.118,.107,.166)
  egg(l,'#b86d36',0,-.291,.066,.119,.064,.16)
  const eye=group(face,d*.147,-.007,.371);eyes.push(eye)
  egg(eye,'#fff6d9',0,0,0,.119,.136,.078,24)
  egg(eye,ink,0,-.016,.059,.061,.071,.044,20)
  egg(eye,'!#ffffff',-.02,.012,.098,.013)
  egg(face,'#f08065',d*.265,-.127,.314,.071,.041,.019,20).rotation.y=d*.53
  egg(face,'#633821',d*.149,.161,.351,.066,.019,.022).rotation.z=-.15*d
  for(let n=0;n<9;n++){
   let phi=(n-4)*.254
   egg(hat,bright[(i+(i>>2))%4],d*.358*cos(phi),.396*sin(phi),.252*cos(phi),.009,.023,.009,7).rotation.z=d*phi
  }
 }
 egg(face,bright[(i+(i>>2))%4],0,-.09,.421,.051,.041,.043)
 line(face,ink,[[-.06,-.158,.382],[0,-.189,.378],[.06,-.158,.382]],.009)
 const crown=group(hat,0,.4,0)
 if(look){dressHead(hat,look);dressFace(face,look)}
 if(!look?.hat)barStem()
 function barStem(){
  cyl(crown,'#5c6523',0,.046,0,.022,.12,.032)
  for(let d of [-1,1])egg(crown,d===1?'#629e35':'#91bd43',d*.105,.115,-.03,.142,.047,.076,16).rotation.z=d*.43
 }
 if(i%4>1&&!look?.hat)for(let j=0;j<6;j++)egg(crown,i===2?'#fff6d9':'#ffc54a',.054*cos(j*1.047),.135+.054*sin(j*1.047),.052,.047)
 const badge=group(head,0,.372,.283)
 box(badge,'#925527',0,0,0,.265,.322,.024,.011)
 let pic=plane(badge,deck.fronts[0],0,0,.013,.251,.306)
 box(badge,'#c88d46',0,.158,.02,.085,.036,.038,.005)
 // tokat: yüz yavaşça morarır, göz altı şişer, çok yiyince yara bandı çıkar
 const base=new T.Color(skin),purple=new T.Color('#7d35b8'),bruise=new T.MeshStandardMaterial({color:'#54246f',roughness:.9,transparent:true,opacity:0,depthWrite:false})
 const marks=[-1,1].map(d=>egg(face,bruise,d*.15,-.045,.352,.15,.15,.07,20)),lump=egg(head,bruise.clone(),.2,.33,.17,.1,.1,.1,18)
 lump.material.transparent=false;lump.material.depthWrite=true;lump.material.opacity=1;lump.material.color.set('#b0509a')
 const band=group(face,-.24,-.16,.36,-.5);box(band,'#f3cf9f',0,0,0,.15,.05,.012,.005).rotation.z=.6;box(band,'#f3cf9f',0,0,.003,.15,.05,.012,.005).rotation.z=-.6
 marks.forEach(m=>{m.castShadow=false});const spotMat=new T.MeshStandardMaterial({color:'#6b2f8f',roughness:.9,transparent:true,opacity:.72,depthWrite:false}),dots=[];let dotKey=''
 const parts=[{o:head,c:[0,0,0],r:.43},{o:body,c:[0,.6,0],r:.33},{o:arms[0],c:[-.07,-.13,.02],r:.17},{o:arms[1],c:[.07,-.13,.02],r:.17},{o:legs[0],c:[0,-.15,.02],r:.16},{o:legs[1],c:[0,-.15,.02],r:.16}]
 let stroll=false,sore=0,wet=0,jx=0,jz=0,vx=0,vz=0
 let tag,oldName,lastWave,handTime=-5,ry=0,low=1,joy=-9,lean=-9,pose=0,poseAt=0,mix=0,hx=0,hy=0
 const grin=egg(face,'#8c2f2f',0,-.195,.372,.062,.036,.02,16);grin.visible=false
 batch(hat)
 return {root,head,badge,arms,parts,get wet(){return wet>.5},happy(t){joy=t},kiss(t){lean=t},punch(dx,dz,f=1){vx+=dx*11*f;vz+=dz*11*f},update(p,t,dt,instant=false){
  if(!p){root.visible=false;return}
  if(!root.visible||(p.z>190)!==(root.position.z>190))instant=true
  root.visible=true
  if(p.name!==oldName){
   if(tag){root.remove(tag);tag.material.map.dispose();tag.material.dispose()}
   oldName=p.name;tag=label(p.name);tag.scale.set(1.58,.312,1);root.add(tag)
  }
  if(p.emote&&lastWave!==p.emote){handTime=t;lastWave=p.emote}
  const couch=!atTable(p)&&p.rest>=0?rests[p.rest]:null,sit=atTable(p)||!!couch,rate=instant?1:1-Math.exp(-12*dt),[x,z]=spot(p),face=couch?couch[2]+PI:sit?angles[p.seat]:p.yaw
  {const k=JSON.stringify(p.marks||[]);if(k!==dotKey){dotKey=k;dots.splice(0).forEach(d=>d.removeFromParent());(p.marks||[]).forEach(([n,a,b,c],j)=>{const d=egg(parts[n].o,spotMat,a,b,c,.05+.006*(j%4),.05,.05,12);d.castShadow=false;dots.push(d)})}}
  sore+=((p.face??p.hurt??0)/100-sore)*(instant?1:1-Math.exp(-2.2*dt))
  fabric.color.copy(base).lerp(purple,sore*.9);bruise.opacity=Math.min(.8,sore*1.15);marks.forEach(m=>m.visible=sore>.04)
  marks[1].scale.setScalar(.12+.06*sore);marks[1].scale.z=.07+.05*sore
  lump.visible=sore>.3;lump.scale.setScalar(.03+.1*Math.min(1,sore));band.visible=sore>.6
  vx+=(-jx*130-vx*9)*dt;vz+=(-jz*130-vz*9)*dt;jx+=vx*dt;jz+=vz*dt
  root.position.x+=(x-root.position.x)*rate;root.position.z+=(z-root.position.z)*rate
  const deep=sit?0:ground(root.position.x,root.position.z);root.position.y+=(deep-root.position.y)*(instant?1:1-Math.exp(-18*dt));wet=deep<-.45&&(p.y||0)<.25?Math.min(1,wet+dt*4):Math.max(0,wet-dt*4)
  let a=face+PI-root.rotation.y;root.rotation.y+=Math.atan2(sin(a),cos(a))*rate
  ry+=((sit?0:p.y||0)-ry)*(instant?1:1-Math.exp(-26*dt));low+=((p.low&&!sit?.66:1)-low)*rate
  tag.position.y=sit?2.24:2*low+ry;tag.visible=!p.self&&(!atTable(p)||p.secret==null)
  body.position.z=0;body.position.y=sit?.261:.009+(p.walk?Math.abs(sin(t*(p.run?12:8)))*(p.run?.1:.067):.007*sin(t*3))
  head.position.y=1.2+sin(t*2.62+i)*.013
  const gaze=Math.max(-1.3,Math.min(1.3,couch?-Math.atan2(sin(p.yaw-face),cos(p.yaw-face)):p.yaw))
  hy+=((sit?gaze*.52:sin(t*1.4+i)*.042)-hy)*rate;head.rotation.y=hy
  hx+=((sit?.126+(p.pitch||0)*.27:-(p.pitch||0)*.49)-hx)*rate;head.rotation.x=hx
  { // darbe yönünü karakterin kendi eksenine çevir
   const c=cos(root.rotation.y),s=sin(root.rotation.y),side=jx*c-jz*s,fore=jx*s+jz*c
   head.rotation.z=.032*sin(t*1.8+i)-side*.9;body.rotation.z=-side*.35;body.rotation.x=fore*.35;head.position.x=side*.12
  }
  badge.visible=p.secret!=null
  {const w=typeof p.secret==='string';pic.material=w?wordCard(p.secret):deck.fronts[p.secret??0];badge.scale.setScalar(w?1.55:1);badge.position.y=w?.46:.372}
  shade.visible=!sit
  eyes.forEach((e,j)=>{
   e.scale.y=1-.95*Math.max(0,cos(t*1.49+i))**230
   e.children[1].position.x=e.children[2].position.x=(sit?gaze*.027:0)
   e.children[2].position.x-=.021
   legs[j].rotation.x=sit?-1.03:ry>.05?.5*(j?1:-1):p.walk?sin(t*(p.run?12:8)+j*PI)*(p.run?.95:.62):0
   arms[j].rotation.x=sit?-1.41+(p.hover>=0?.15*sin(t*6):0):ry>.05?-2.2:p.walk?-sin(t*(p.run?12:8)+j*PI)*(p.run?1.1:.65):-.17
   if(p.holding&&j===1)arms[j].rotation.x=-1.9
   arms[j].rotation.z=t-handTime<1.8&&j===1?2.35+.4*sin(t*15):(j?1:-1)*.19
   legs[j].rotation.z=0;legs[j].position.y=.353
  })
  { // öpülünce sevinir
   const q=t-joy,glad=q<3.2;grin.visible=glad
   if(glad){eyes.forEach(e=>{e.scale.y=.28});if(!sit)body.position.y+=.05*Math.abs(sin(q*9));head.rotation.z+=.12*sin(q*9)}
   const l=(t-lean)/.55;if(l>=0&&l<1){body.rotation.x+=.38*sin(l*PI);head.rotation.x-=.2*sin(l*PI)}
  }
  if(p.run&&p.walk)body.rotation.x+=.16
  if(p.carried){arms.forEach((o,j)=>{o.rotation.x=-2.6+.5*sin(t*11+j*2);o.rotation.z=(j?1:-1)*.5});legs.forEach((o,j)=>{o.rotation.x=.6*sin(t*9+j*PI)});body.rotation.z+=.12*sin(t*5)}
  else if(wet>0){body.position.y+=.1*wet+.03*sin(t*2.4)*wet;arms.forEach((o,j)=>{o.rotation.x=(p.walk?-1.6-1.2*sin(t*7+j*PI):-1.35)*wet+o.rotation.x*(1-wet);o.rotation.z=(j?1:-1)*(.35+(p.walk?0:.45*sin(t*3)))*wet+o.rotation.z*(1-wet)})}
  if((p.pose||0)!==pose){pose=p.pose||0;poseAt=t;mix=0}
  mix=Math.min(1,mix+dt*4.5);rig.position.set(0,ry+(couch?couch[3]-.68:0),0);rig.rotation.set(0,0,0);rig.scale.set(1,low,1);stroll=!!p.walk
  if(pose)act(pose,t-poseAt,mix*mix*(3-2*mix),sit)
 }}
 function act(k,q,m,sit){ // hareket çarkı
  const [L,R]=arms,[l,r]=legs,to=(o,x,z)=>{o.rotation.x+=(x-o.rotation.x)*m;o.rotation.z+=(z-o.rotation.z)*m}
  if(k===1)to(R,0,2.35+.4*sin(q*14))
  if(k===2){const u=Math.min(1,q/1.1);to(R,-2.3+1.1*u,-.5*(1-u));if(q>.7)eyes[1].scale.y=.12;head.rotation.z-=.12*m}
  if(k===3){to(L,-1.5,.75+.25*sin(q*9));to(R,-1.5,-.75-.25*sin(q*9));head.rotation.y+=.45*sin(q*9)*m}
  if(k===4){const c=.38+.32*Math.abs(sin(q*10));to(L,-1.45,.75-c);to(R,-1.45,c-.75)}
  if(k===5){head.rotation.x-=.3*m;body.position.y+=.035*Math.abs(sin(q*15));to(L,-.95,.55);to(R,-.95,-.55);eyes.forEach(e=>{e.scale.y=.2});grin.visible=true}
  if(k===6){to(L,-.3,-1.95-.25*sin(q*8));to(R,-.3,1.95+.25*sin(q*8));if(!sit)body.position.y+=.05*Math.abs(sin(q*8))}
  if(k===8){to(L,-1.15,.8);to(R,-1.25,-.8);head.rotation.x+=.1*m;head.rotation.z+=.06*sin(q*2)}
  if(sit)return
  if(k===7){const b=q*7.5;rig.position.x=.09*sin(b)*m;rig.rotation.y=.45*sin(b*.5)*m;body.position.y+=.06*Math.abs(sin(b))*m;body.rotation.z+=.17*sin(b)*m;to(L,-1.2-1.1*sin(b),-.6);to(R,-1.2+1.1*sin(b),.6);if(!stroll){l.rotation.x=.45*sin(b)*m;r.rotation.x=-.45*sin(b)*m}}
  if(k===13){const b=q*13;rig.rotation.y=stroll?0:PI*m;body.rotation.x+=(.5+.16*sin(b))*m;body.position.z=(-.1-.07*sin(b))*m;body.position.y+=(.02+.035*sin(b))*m;body.rotation.z+=.09*sin(b*.5)*m;head.rotation.x-=.45*m;to(L,-.75,-.3);to(R,-.75,.3);if(!stroll){l.rotation.x=.28*m;r.rotation.x=.28*m;l.rotation.z=-.22*m;r.rotation.z=.22*m}}
  if(k===9){rig.rotation.z=(PI+.06*sin(q*2.2))*m;rig.position.y=ry+1.66*m+.35*sin(m*PI);to(L,0,-2.45);to(R,0,2.45);l.rotation.z=(-.16-.14*sin(q*2.6))*m;r.rotation.z=(.16+.14*sin(q*2.6))*m;head.rotation.x*=1-m}
  if(k===10){rig.position.y=ry-.2*m+.012*sin(q*2);l.rotation.x=r.rotation.x=-1.42*m;l.rotation.z=.62*m;r.rotation.z=-.62*m;to(L,-.75,-.42);to(R,-.75,.42);eyes.forEach(e=>{e.scale.y=.15})}
  if(k===11){body.rotation.x+=1.32*m;body.position.y=.2*m;body.position.z=-.42*m;to(L,-1.62,-.12);to(R,-1.62,.12);l.rotation.x=r.rotation.x=.3*m;l.position.y=r.position.y=.353+.03*m;head.rotation.x+=.35*m}
  if(k===12){r.rotation.z=-.95*m;r.rotation.x=-.5*m;to(L,-1.35,.62);to(R,-1.35,-.62);rig.rotation.z=.045*sin(q*1.7)*m;eyes.forEach(e=>{e.scale.y=.15})}
  if(k!==11&&k!==13)body.position.z=0
 }
}


