import {T,PI,TAU,cos,sin,tex,group,box,egg,cyl,ring,line,plane,ao,mat,label,batch} from './art.js'
import {colors,angles} from './rules.js'
const bright=['#ffbb45','#c9ea64','#8ee9e0','#ffc4b3'],shades=['#267368','#bc4539','#d07930','#635490']
const ink='#392018'
export function friend(scene,i,deck){
 const root=group(scene),body=group(root),head=group(body,0,1.21,0),skin=colors[i%colors.length],hat=group(head),coat=shades[(i+(i>>2))%4],face=group(head)
 const shade=ao(root,0,.017,0,1.2,.83),legs=[],arms=[],eyes=[]
 egg(body,coat,0,.611,0,.324,.375,.27,24)
 egg(body,bright[(i+(i>>2))%4],0,.568,.167,.215,.222,.107,20)
 for(let j=0;j<2;j++)egg(body,ink,0,.53+j*.11,.278,.027,.027,.013)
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
  let l=group(root,d*.144,.353,0);legs.push(l)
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
 barStem()
 function barStem(){
  cyl(crown,'#5c6523',0,.046,0,.022,.12,.032)
  for(let d of [-1,1])egg(crown,d===1?'#629e35':'#91bd43',d*.105,.115,-.03,.142,.047,.076,16).rotation.z=d*.43
 }
 if(i%4>1)for(let j=0;j<6;j++)egg(crown,i===2?'#fff6d9':'#ffc54a',.054*cos(j*1.047),.135+.054*sin(j*1.047),.052,.047)
 const badge=group(head,0,.372,.283)
 box(badge,'#925527',0,0,0,.265,.322,.024,.011)
 let pic=plane(badge,deck.fronts[0],0,0,.013,.251,.306)
 box(badge,'#c88d46',0,.158,.02,.085,.036,.038,.005)
 // tokat: yüz yavaşça morarır, göz altı şişer, çok yiyince yara bandı çıkar
 const base=new T.Color(skin),purple=new T.Color('#7d35b8'),bruise=new T.MeshStandardMaterial({color:'#54246f',roughness:.9,transparent:true,opacity:0,depthWrite:false})
 const marks=[-1,1].map(d=>egg(face,bruise,d*.15,-.045,.352,.15,.15,.07,20)),lump=egg(head,bruise.clone(),.2,.33,.17,.1,.1,.1,18)
 lump.material.transparent=false;lump.material.depthWrite=true;lump.material.opacity=1;lump.material.color.set('#b0509a')
 const band=group(face,-.24,-.16,.36,-.5);box(band,'#f3cf9f',0,0,0,.15,.05,.012,.005).rotation.z=.6;box(band,'#f3cf9f',0,0,.003,.15,.05,.012,.005).rotation.z=-.6
 marks.forEach(m=>{m.castShadow=false});let sore=0,jx=0,jz=0,vx=0,vz=0
 let tag,oldName,lastWave,handTime=-5
 batch(hat)
 return {root,head,badge,arms,punch(dx,dz,f=1){vx+=dx*11*f;vz+=dz*11*f},update(p,t,dt,instant=false){
  if(!p){root.visible=false;return}
  root.visible=true
  if(p.name!==oldName){
   if(tag){root.remove(tag);tag.material.map.dispose();tag.material.dispose()}
   oldName=p.name;tag=label(p.name);tag.scale.set(1.58,.312,1);root.add(tag)
  }
  if(p.emote&&lastWave!==p.emote){handTime=t;lastWave=p.emote}
  const sit=p.sit,rate=instant?1:1-Math.exp(-12*dt),x=sit?sin(angles[p.seat])*1.965:p.x,z=sit?cos(angles[p.seat])*1.965:p.z
  sore+=((p.hurt||0)/100-sore)*(instant?1:1-Math.exp(-2.2*dt))
  fabric.color.copy(base).lerp(purple,sore*.9);bruise.opacity=Math.min(.8,sore*1.15);marks.forEach(m=>m.visible=sore>.04)
  marks[1].scale.setScalar(.12+.06*sore);marks[1].scale.z=.07+.05*sore
  lump.visible=sore>.3;lump.scale.setScalar(.03+.1*Math.min(1,sore));band.visible=sore>.6
  vx+=(-jx*130-vx*9)*dt;vz+=(-jz*130-vz*9)*dt;jx+=vx*dt;jz+=vz*dt
  root.position.x+=(x-root.position.x)*rate;root.position.z+=(z-root.position.z)*rate
  let a=(sit?angles[p.seat]:p.yaw)+PI-root.rotation.y;root.rotation.y+=Math.atan2(sin(a),cos(a))*rate
  tag.position.y=sit?2.24:2;tag.visible=!sit||p.secret==null
  body.position.y=sit?.261:.009+(p.walk?Math.abs(sin(t*8))*.067:.007*sin(t*3))
  head.position.y=1.2+sin(t*2.62+i)*.013
  const gaze=Math.max(-1,Math.min(1,p.yaw))
  head.rotation.y+=((sit?gaze*.52:sin(t*1.4+i)*.042)-head.rotation.y)*rate
  head.rotation.x+=((sit?.126+(p.pitch||0)*.27:-(p.pitch||0)*.49)-head.rotation.x)*rate
  { // darbe yönünü karakterin kendi eksenine çevir
   const c=cos(root.rotation.y),s=sin(root.rotation.y),side=jx*c-jz*s,fore=jx*s+jz*c
   head.rotation.z=.032*sin(t*1.8+i)-side*.9;body.rotation.z=-side*.35;body.rotation.x=fore*.35;head.position.x=side*.12
  }
  badge.visible=p.secret!=null
  pic.material=deck.fronts[p.secret??0]
  shade.visible=!sit
  eyes.forEach((e,j)=>{
   e.scale.y=1-.95*Math.max(0,cos(t*1.49+i))**230
   e.children[1].position.x=e.children[2].position.x=(sit?gaze*.027:0)
   e.children[2].position.x-=.021
   legs[j].rotation.x=sit?-1.03:p.walk?sin(t*8+j*PI)*.62:0
   arms[j].rotation.x=sit?-1.41+(p.hover>=0?.15*sin(t*6):0):p.walk?-sin(t*8+j*PI)*.65:-.17
   if(p.holding&&j===1)arms[j].rotation.x=-1.9
   arms[j].rotation.z=t-handTime<1.8&&j===1?2.35+.4*sin(t*15):(j?1:-1)*.19
  })
 }}
}

