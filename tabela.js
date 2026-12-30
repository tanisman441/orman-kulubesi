// Bahçedeki oyun durakları: renkli halka, tabela, oyunun simgesi ve kaç kişinin oynadığı.
import {T,PI,TAU,cos,sin,group,box,egg,cyl,ring,bar,plane,ao,glow,batch} from './art.js'
import {stops,RING} from './duraklar.js'
const WOOD='@#a86a3a',DARK='@#7a4a2a'
const emblem={
 race(g){for(const d of [-1,1]){cyl(g,DARK,d*1.75,.75,.1,.06,1.5,.08,8);cyl(g,'#4a3526',d*1.75,1.56,.1,.14,.18,.08,10);egg(g,'!#ffb03a',d*1.75,1.76,.1,.09,.18,.09,8);glow(g,d*1.75,1.85,.1,.9)}
  const p=group(g,1.15,0,.75);for(let i=0;i<4;i++)cyl(p,i%2?'@#9a6a3c':'@#ab7845',.05*i,.25+.42*i,0,.09,.46,.11,10);for(let i=0;i<7;i++){const l=group(p,.18,1.8,0,i*TAU/7);for(let k=0;k<2;k++){const e=egg(l,k?'#5f9e3c':'#4b8a35',0,.05-.12*k,.22+.3*k,.13,.03,.25,8);e.rotation.x=.2+.5*k}}},
 draw(g){const e=group(g,1.75,0,-.1,.5);for(const d of [-1,1]){const l=box(e,DARK,d*.32,.75,0,.06,1.55,.06);l.rotation.z=d*.12}box(e,'@#8a5430',0,1.02,-.05,.95,.72,.05,.02);box(e,'!#fffdf6',0,1.02,-.08,.84,.61,.02);egg(e,'!#f7c81e',-.18,1.12,-.09,.1,.1,.01);box(e,'!#2f7fd6',.14,.9,-.095,.34,.06,.01).rotation.z=.3;box(e,'!#e23c34',.2,1.12,-.095,.18,.05,.01).rotation.z=-.5
  for(const [x,c] of [[-1.7,'#e23c34'],[-1.4,'#2f7fd6']]){cyl(g,'#e8e2d4',x,.15,.1,.14,.28,.11,16);cyl(g,c,x,.28,.1,.12,.03,.12,16)}},
 bomb(g){const e=group(g,1.75,.42,.1);egg(e,'#25222b',0,0,0,.42,.42,.42,24);cyl(e,'#4a4552',0,.42,0,.13,.14,.15,14);bar(e,'#d8b98a',[0,.45,0],[.16,.68,0],.025);egg(e,'!#ffd25a',.16,.7,0,.06);glow(e,.16,.7,0,.8);egg(e,'!#ffffff',-.15,.19,-.34,.07,.05,.03);ao(g,1.75,.005,.1,1,1)},
 sumo(g){box(g,'#bfe6f7',1.75,.32,.1,.75,.64,.7,.06);box(g,'#dff4fd',1.7,.8,.12,.5,.34,.48,.05);for(const d of [-1,0,1])egg(g,'#fff',-1.75+.25*d,.12+.06*(d===0),.1+.1*d,.27,.17,.24,12);const s=group(g,-1.75,.2,.1);egg(s,'#fff',0,.3,0,.26);egg(s,'#fff',0,.66,0,.18);egg(s,'#222',-.06,.7,-.16,.022);egg(s,'#222',.06,.7,-.16,.022);const n=cyl(s,'#f58a1f',0,.65,-.23,.003,.16,.03,8);n.rotation.x=-PI/2},
 hide(g){box(g,WOOD,1.75,.32,.1,.64,.62,.64,.03);for(const d of [-1,1])box(g,DARK,1.75,.32+.25*d,-.23,.66,.09,.03);egg(g,'!#fff',1.65,.37,-.25,.07,.09,.02);egg(g,'!#fff',1.85,.37,-.25,.07,.09,.02);egg(g,'!#222',1.65,.36,-.27,.03,.045,.015);egg(g,'!#222',1.85,.36,-.27,.03,.045,.015)
  cyl(g,'#c9744f',-1.7,.24,.1,.22,.46,.15,18);for(let i=0;i<6;i++){const e=egg(g,i%2?'#5f9e3c':'#4b8a35',-1.7+.16*sin(i*1.05),.68,.1+.16*cos(i*1.05),.07,.28,.07,8);e.rotation.z=-.4*sin(i*1.05);e.rotation.x=.4*cos(i*1.05)}}
}
function board(p,w,h,y,z,px){ // yazısı değişebilen levha, halkaya bakar
 const c=document.createElement('canvas');c.width=512;c.height=px;const g=c.getContext('2d'),map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const m=plane(p,new T.MeshBasicMaterial({map,toneMapped:false}),0,y,z,w,h);m.rotation.y=PI;m.castShadow=false
 return (back,fore,text,size)=>{g.fillStyle=back;g.fillRect(0,0,512,px);g.strokeStyle='#ffe6ae';g.lineWidth=8;g.strokeRect(8,8,496,px-16);g.fillStyle=fore;g.font='bold '+size+'px "Trebuchet MS",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,px/2+3,470);map.needsUpdate=true}
}
export function stopSigns(scene){
 const root=group(scene),still=group(root),list=[]
 for(const [k,s] of Object.entries(stops)){
  const g=group(still,s.x,0,s.z),b=group(g,1.5*sin(s.a),0,1.5*cos(s.a),s.a),v=group(root,s.x,0,s.z),w=group(v,1.5*sin(s.a),0,1.5*cos(s.a),s.a)
  cyl(g,s.c,0,.012,0,RING,.02,RING,44);cyl(g,'#fff4d6',0,.018,0,RING-.14,.02,RING-.14,44);cyl(g,s.c,0,.024,0,RING-.3,.02,RING-.3,44);cyl(g,'#fff9ea',0,.03,0,RING-.38,.02,RING-.38,44)
  for(const d of [-1,1]){cyl(b,DARK,d*1.28,1.25,0,.08,2.5,.1,10);egg(b,s.c,d*1.28,2.56,0,.13)}
  box(b,'@#8a5430',0,2.12,0,2.75,.62,.1,.04);box(b,'@#8a5430',0,1.62,0,2.2,.32,.07,.03);emblem[k](b)
  board(w,2.62,.5,2.12,-.056,98)(s.c,'#fffaf0',s.e+' '+s.n,54)
  const say=board(w,2.08,.25,1.62,-.041,62),halo=ring(v,'!'+s.c,0,.05,0,RING-.07,.035);halo.castShadow=false;list.push({k,say,halo,text:''})
 }
 batch(still)
 return {root,update(t,rooms,counts){for(const o of list){
  const r=rooms?.[o.k]?.length||0,w=counts[o.k]||0,text=r?r+' kişi oynuyor, gir katıl':w?w+' kişi bekliyor':'Halkaya gir, başlat'
  if(text!==o.text){o.text=text;o.say(r?'#2e6b3a':'#4a2d1a','#fff3d2',text,38)}
  o.halo.position.y=.08+.05*sin(t*2.4);o.halo.scale.setScalar(1+(w||r?.035*sin(t*5):0))
 }}}
}
