// Fırlatılan eşyalar, tokat atan eller, çarpma yıldızları.
import {T,PI,sin,cos,group,box,egg,cyl,ring,glow} from './art.js'
import {colors} from './rules.js'
import {kinds} from './saka.js'
export function props(scene){
 return kinds.map((name,k)=>{
  const o=group(scene),b=group(o)
  if(k===0){egg(b,'#dd3b29',0,0,0,.092,.08,.092,18);for(let j=0;j<5;j++)egg(b,'#4e8a35',.03*cos(j*1.256),.076,.03*sin(j*1.256),.032,.008,.013)}
  if(k===1){cyl(b,'#c98a48',0,0,0,.098,.034);for(let j=0;j<7;j++)egg(b,'#4a2818',.062*cos(j*2.4)*(j/7+.3),.02,.062*sin(j*2.4)*(j/7+.3),.014,.009,.014)}
  if(k===2){egg(b,'#ffd23f',0,-.02,0,.085,.062,.105,18);egg(b,'#ffd23f',0,.065,.05,.054,.054,.054,16);egg(b,'#f48a2a',0,.058,.107,.028,.012,.026);for(let d of [-1,1]){egg(b,'#2b1a12',d*.027,.08,.092,.009);egg(b,'#f2b928',d*.075,0,-.01,.02,.035,.06)}}
  if(k===3){egg(b,'#e2503b',0,0,0,.09,.09,.09,20);ring(b,'#fff0c3',0,0,0,.083,.014);ring(b,'#fff0c3',0,0,0,.083,.014,false)}
  if(k===4){egg(b,'#8fbe3c',0,0,0,.086,.08,.086,18);cyl(b,'#5b3720',0,.09,0,.007,.05);egg(b,'#4e8a35',.03,.1,0,.03,.007,.015)}
  if(k===5){egg(b,'#c0504a',0,-.045,0,.06,.02,.13,18);egg(b,'#e77f6d',0,-.004,.055,.064,.046,.07,16);egg(b,'#fff4dc',0,.03,.045,.026,.022,.026)}
  if(k===6){for(let r=0;r<6;r++)for(let j=0;j<8;j++)egg(b,r%2?'#8c5a30':'#6f4222',.066*sin((r+1)*.45)*cos(j*.785+r*.4),-.075+r*.032,.066*sin((r+1)*.45)*sin(j*.785+r*.4),.027,.018,.027,8)}
  if(k===7){cyl(b,'#fff5ea',0,0,0,.075,.1);egg(b,'#fff5ea',0,.05,0,.075,.018,.075,16);for(let d of [-1,1])egg(b,'#4a2818',d*.026,.015,.075,.009);egg(b,'#f5a79c',0,-.008,.076,.016,.006,.004)}
  if(k===8||k===9){const c=k===8?'#3b8a80':'#e2a03c';box(b,c,0,0,0,.42,.16,.42,.075);for(let x of [-1,1])for(let z of [-1,1])egg(b,'#fff0c3',x*.2,0,z*.2,.03)}
  if(k===10){egg(b,'#4f9fb8',0,0,0,.24,.24,.24,26);ring(b,'#fff0c3',0,0,0,.234,.022);ring(b,'#f0b13f',0,0,0,.234,.022,false)}
  if(k===11||k===12){egg(b,k===11?'#e8782c':'#d5562a',0,0,0,.15,.15,.15,26);for(const [x,y] of [[0,0],[PI/2,0],[0,PI/2]]){const q=ring(b,'#3a1d12',0,0,0,.147,.007,false);q.rotation.set(x,y,0)}}
  if(k===16){egg(b,'#fff8ea',0,0,0,.15,.15,.15,26);for(const [x,y,z] of [[0,1,0],[0,-1,0],[.89,.45,0],[-.89,-.45,0],[.28,.45,.85],[-.28,-.45,-.85],[-.72,.45,.53],[.72,-.45,-.53],[-.72,.45,-.53],[.72,-.45,.53],[.28,.45,-.85],[-.28,-.45,.85]])egg(b,'#2b2430',x*.122,y*.122,z*.122,.047,.047,.047,10)}
  if(k===17)for(let j=0;j<6;j++){const c=['#e2503b','#fff8ea','#3b8ac0','#f4d35e','#fff8ea','#5cb36a'][j],q=new T.Mesh(new T.SphereGeometry(.22,10,20,j*PI/3,PI/3),new T.MeshStandardMaterial({color:c,roughness:.45}));b.add(q)}
  if(k===18){cyl(b,'@#70331e',0,0,0,.022,.72,.032);ring(b,'#efac46',0,.3,0,.035,.012);ring(b,'#efac46',0,-.12,0,.034,.01);for(let j=0;j<3;j++){const f=egg(b,'#efac46',.05*cos(j*2.09),.38,.05*sin(j*2.09),.016,.07,.016);f.rotation.z=-.4*cos(j*2.09)}egg(b,'!#c9a4ff',0,.45,0,.062,.075,.062,16);glow(b,0,.45,0,.55,0xb98cff,.7)}
  if(k>12&&k<16){b.scale.setScalar(2);const c=['#e2503b','#3b8ac0','#f4c542'][k-13],q=cyl(b,'#4a3a33',0,0,-.02,.011,.15,.014);q.rotation.x=PI/2;const n=cyl(b,'#cfd8d8',0,0,.09,.002,.08,.008);n.rotation.x=PI/2;for(let j=0;j<3;j++){const f=group(b,0,0,-.11);f.rotation.z=j*2.094;box(f,c,0,.026,0,.005,.052,.075)}}
  b.traverse(m=>{m.castShadow=false});return o
 })
}
export function glove(scene,i){
 const o=group(scene),c=colors[i%colors.length]
 egg(o,c,0,0,0,.115,.13,.05,18);for(let j=0;j<4;j++)egg(o,c,(j-1.5)*.054,.15,0,.029,.085,.033)
 egg(o,c,-.12,.01,0,.075,.032,.035).rotation.z=-.5;cyl(o,'#fff0c3',0,-.15,0,.075,.07)
 o.traverse(m=>{m.castShadow=false});o.visible=false;return o
}
export function stars(scene,heart=false,tint=0){
 const pool=[],m=new T.MeshBasicMaterial({color:tint||(heart?0xff4f7d:0xffdf5a),toneMapped:false,side:T.DoubleSide}),s=new T.Shape()
 if(heart){s.moveTo(0,-1);s.bezierCurveTo(-1.6,.1,-.9,1.2,0,.5);s.bezierCurveTo(.9,1.2,1.6,.1,0,-1)}else for(let j=0;j<10;j++){const r=j%2?.4:1,a=j*PI/5;s[j?'lineTo':'moveTo'](r*sin(a),r*cos(a))}
 const g=new T.ShapeGeometry(s)
 for(let j=0;j<28;j++){const q=new T.Mesh(g,m);q.visible=false;scene.add(q);pool.push({q,v:new T.Vector3(),life:0})}
 let n=0
 return {burst(p,count=9){for(let j=0;j<count;j++){const o=pool[n++%pool.length],a=j/count*2*PI;o.q.position.copy(p);o.v.set(cos(a)*1.5,.9+Math.random()*1.4,sin(a)*1.5);if(heart)o.v.set(cos(a)*.6,.9+Math.random()*.6,sin(a)*.6);o.life=heart?1.1:.65;o.q.visible=true}},
 update(dt,camera){for(const o of pool)if(o.life>0){o.life-=dt;o.v.y-=(heart?.2:4.5)*dt;o.q.position.addScaledVector(o.v,dt);o.q.quaternion.copy(camera.quaternion);o.q.rotateZ(heart?.3*sin(o.life*9):o.life*9);o.q.scale.setScalar((heart?.075:.062)*Math.min(1,Math.max(0,o.life)/.65)+.001);o.q.visible=o.life>0}}}
}
