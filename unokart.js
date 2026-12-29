// Uno kartlarının çizimi ve masanın ortası: açık kart, çekme destesi, renk halkası, yön okları.
import {T,PI,TAU,cos,sin,tex,group,box,plane,glow} from './art.js'
import {angles} from './harita.js'
import {face,cardName,slots,layout,playable} from './uno.js'
const tones=['#df3d35','#f2b21b','#3fa046','#2b78cf'],dark='#241a22',cache=new Map()
function oval(g,fill){g.save();g.translate(128,153);g.rotate(-.42);g.beginPath();g.ellipse(0,0,96,132,.75,0,TAU);g.fillStyle=fill;g.fill();g.restore()}
function wedges(g,rx,ry){tones.forEach((c,i)=>{g.beginPath();g.moveTo(0,0);g.ellipse(0,0,rx,ry,0,i*PI/2-PI/2,i*PI/2);g.closePath();g.fillStyle=c;g.fill()})}
function sign(g,v,x,y,s,fill){ // atla ve yön işaretleri çizilir, gerisi yazı
 g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.lineCap='round';g.strokeStyle=dark;g.fillStyle=fill
 if(v===10)for(const [w,c] of [[25,dark],[15,fill]]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,0,42,0,TAU);g.moveTo(-28,28);g.lineTo(28,-28);g.stroke()}
 else if(v===11){g.rotate(.6);for(const d of [0,PI]){g.save();g.rotate(d);g.lineWidth=8;const p=new Path2D('M8 38V-14H-8L22 -50L52 -14H36V38Z');g.stroke(p);g.fill(p);g.restore()}}
 else{const t=v===12?'+2':v===14?'+4':String(v);g.font='900 118px "Trebuchet MS",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=16;g.strokeText(t,0,6);g.fillText(t,0,6);if(v===6||v===9){g.fillRect(-26,58,52,9)}}
 g.restore()
}
export function unoFace(id){
 const [c,v]=face(id),key=c*15+v;if(cache.has(key))return cache.get(key)
 const t=tex(256,306,g=>{
  g.fillStyle='#fffaf0';g.fillRect(0,0,256,306);g.fillStyle=c===4?dark:tones[c];g.beginPath();g.roundRect(13,13,230,280,20);g.fill()
  if(c===4){g.save();g.translate(128,153);g.rotate(.32);wedges(g,88,122);g.restore();if(v===14)sign(g,14,128,153,1,'#fff')}
  else{oval(g,'#fffaf0');sign(g,v,128,153,v>9?1.12:1.25,tones[c])}
  if(v!==13)for(const [x,y] of [[46,50],[210,256]])sign(g,v,x,y,v===10||v===11?.4:.42,'#fff')
 })
 cache.set(key,t);return t
}
const blank=()=>tex(256,306,g=>{g.fillStyle='#fffaf0';g.fillRect(0,0,256,306)})
export const unoBack=()=>tex(256,306,g=>{
 g.fillStyle='#fffaf0';g.fillRect(0,0,256,306);g.fillStyle='#3b2230';g.beginPath();g.roundRect(13,13,230,280,20);g.fill()
 g.save();g.translate(128,153);g.rotate(.32);wedges(g,82,116);g.restore();g.fillStyle='#fffaf0'
 for(const [x,y,a,b,r] of [[128,178,36,29,0],[84,142,13,18,-.4],[112,118,14,20,-.1],[144,118,14,20,.1],[172,142,13,18,.4]]){g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()}
})
let empty=null
export function unoSlots(deck,u){ // elimdeki kartları rafın yuvalarına yerleştirir
 const map=slots(u);empty||=blank()
 for(let i=0;i<24;i++){const c=map.get(i),t=c==null?empty:unoFace(c);deck.images[i]=t;deck.fronts[i].map=t}
 return Array.from({length:24},(_,i)=>map.has(i)?cardName(map.get(i)):'')
}
export function unoTable(scene,backMap){
 const root=group(scene),stand=group(root,0,1.13,0),mat=map=>new T.MeshBasicMaterial({map,toneMapped:false}),front=mat(backMap),back=mat(backMap)
 const card=group(stand,.2,0,0),pile=group(stand,-.2,0,0),fly=group(root),flyMat=mat(backMap)
 box(card,'#fff4dc',0,0,-.012,.345,.41,.02,.012);plane(card,front,0,0,.004,.335,.4)
 for(let j=0;j<4;j++)box(pile,j%2?'#fff4dc':'#d8c3a0',j*-.006,j*-.004,-.014-j*.02,.3,.357,.018,.01);plane(pile,back,0,0,.002,.29,.347)
 box(fly,'#fff4dc',0,0,-.006,.2,.24,.01,.005);plane(fly,flyMat,0,0,.003,.195,.235);fly.visible=false
 const ringMat=new T.MeshBasicMaterial({color:tones[0],toneMapped:false}),halo=new T.Mesh(new T.TorusGeometry(.4,.02,10,60),ringMat);halo.rotation.x=PI/2;halo.position.y=.79;root.add(halo)
 const arrows=group(root,0,.8,0),cone=new T.ConeGeometry(.045,.11,12),tips=[0,1,2].map(k=>{const m=new T.Mesh(cone,ringMat);m.position.set(.4*cos(k*TAU/3),0,.4*sin(k*TAU/3));arrows.add(m);return m})
 const hit=new T.Mesh(new T.BoxGeometry(.34,.4,.1),new T.MeshBasicMaterial());hit.userData.id=24;hit.visible=true;const hitBox=group(pile);hitBox.add(hit);hit.material.colorWrite=false;hit.material.depthWrite=false
 let top=null,since=-9,from=0;root.visible=false
 return {root,hit,update(g,t,camera,hover){
  const u=g.uno,on=!!u&&g.phase!=='lobby';root.visible=on;if(!on){top=null;return}
  if(u.top!==top){
   if(top!=null){since=t;const p=g.people[g.history.at(-1)?.i];from=angles[p?.seat??0];flyMat.map=unoFace(u.top)}else front.map=unoFace(u.top)
   top=u.top
  }
  const q=Math.min(1,(t-since)/.38);fly.visible=q<1
  if(q<1){fly.position.set(sin(from)*1.15*(1-q),1.13+.35*sin(q*PI),cos(from)*1.15*(1-q));fly.quaternion.copy(camera.quaternion);fly.rotateZ((1-q)*2.4)}else front.map=unoFace(top)
  const p=t-since-.38;card.scale.setScalar(p>0&&p<.3?1+.16*sin(p/.3*PI):1)
  stand.position.y=1.13+.012*sin(t*1.7);stand.rotation.y=Math.atan2(camera.position.x,camera.position.z)
  const mine=g.turn===g.you&&g.phase==='play'&&u.drawn==null;pile.scale.setScalar(hover===24?1.1:mine&&!u.hand.some(c=>playable(u,c))?1.04+.04*sin(t*6):1)
  ringMat.color.set(tones[u.color]);arrows.rotation.y=-u.dir*t*.7;tips.forEach((m,k)=>{m.rotation.set(u.dir*PI/2,0,0);m.rotation.order='YXZ';m.rotation.y=-k*TAU/3})
  root.updateMatrixWorld()
 }}
}
// Sırası gelen: başının üstünde zıplayan ok, omuzlarında ışık, arkasında ışık sütunu
export function turnMark(scene){
 const o=group(scene),m=new T.MeshBasicMaterial({color:'#ffd23f',toneMapped:false}),arrow=new T.Mesh(new T.ConeGeometry(.15,.3,4),m);arrow.rotation.x=PI;o.add(arrow)
 const beam=new T.Mesh(new T.CylinderGeometry(.62,.72,2.5,32,1,true),new T.MeshBasicMaterial({map:tex(8,128,g=>{const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'#ffd23f00');q.addColorStop(1,'#ffd23fff');g.fillStyle=q;g.fillRect(0,0,8,128)}),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,toneMapped:false}));beam.position.y=1.25;o.add(beam)
 const halo=new T.Mesh(new T.TorusGeometry(.7,.035,8,48),m);halo.rotation.x=PI/2;halo.position.y=.04;o.add(halo)
 glow(o,0,1.3,0,3,0xffcf3f,.55);o.visible=false
 return (p,self,t)=>{
  o.visible=!!p&&!self;if(!o.visible)return
  o.position.set(sin(angles[p.seat])*1.965,0,cos(angles[p.seat])*1.965)
  arrow.position.y=2.62+.09*Math.abs(sin(t*4));arrow.rotation.y=t*2.4;beam.material.opacity=.4+.2*sin(t*4);halo.scale.setScalar(1+.06*sin(t*4))
 }
}
export {layout}
