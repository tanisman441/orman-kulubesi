import {T,PI,TAU,cos,sin,rnd,pick,tex,mat,group,box,egg,cyl,ring,line,bar,plane,ao,glow,light,batch} from './art.js'
const oak='@#aa5a33',nut='@#70331e',dark='@#482319',pine='@#d79053',gold='#efac46',walls='#92a451',cream='#fff0c3'
const spines=['#d05937','#587c7c','#dbab4c','#f3d291','#983c33','#64a493','#55404a']
const green=['#66883b','#8eb742','#348054','#a9c94d']
const wool=tex(1024,768,(g,w,h)=>{
 g.fillStyle='#933b2d';g.fillRect(0,0,w,h)
 for(let j=0;j<6;j++){let k=12+j*10;g.lineWidth=j===2?15:4;g.strokeStyle=['#ffdf95','#65312a','#e19751','#662215','#ffd599','#b36544'][j];g.strokeRect(k,k,w-2*k,h-2*k)}
 for(let j=0;j<8;j++)for(let i=0;i<11;i++){
  g.save();g.translate(112+i*80,104+j*80);g.rotate(.785)
  g.fillStyle=(i+j)%2?'#783127':'#b35237';g.fillRect(-26,-26,52,52)
  g.fillStyle='#efb757';g.fillRect(-8,-8,16,16);g.restore()
 }
 for(let i=0;i<60000;i++){g.fillStyle=rnd()<.5?'#22000017':'#ffffff0f';g.fillRect(rnd()*w,rnd()*h,3,1)}
})
function rug(p,x,z,w,d){plane(p,new T.MeshStandardMaterial({map:wool}),x,.012,z,w,d,true)}
function pot(p,x,y,z,s=1,flower=false){
 let a=group(p,x,y,z);a.scale.setScalar(s)
 ao(a,0,0,0,.8,.74);cyl(a,'#a9472a',0,.16,0,.205,.32,.135);cyl(a,'#db6c3d',0,.295,0,.23,.073);cyl(a,dark,0,.329,0,.19,.025)
 for(let i=0;i<10;i++){
  let b=group(a,0,.32,0,i*2.4),h=.23+.37*rnd()
  bar(b,'#548334',[0,0,0],[.22,h,0],.009)
  egg(b,pick(green),.195,h*.87,0,.1,.26,.042,8).rotation.z=-.55-rnd()*.57
  if(flower&&i%2===0){
   let c=pick(['#fab642','#f88879',cream])
   for(let j=0;j<5;j++)egg(b,c,.22+.066*cos(j*1.256),h+.18+.066*sin(j*1.256),0,.056,.046,.03,7)
   egg(b,gold,.22,h+.18,.03,.047)
  }
 }
}
function hanging(p,x,y,z){
 let a=group(p,x,y,z)
 for(let i=-1;i<2;i++)bar(a,pine,[0,.92,0],[.19*i,0,.15*(i===0?1:-1)],.012)
 cyl(a,'#c96438',0,0,0,.26,.33,.14);cyl(a,'#f49753',0,.13,0,.28,.07)
 for(let j=0;j<6;j++){
  let b=group(a,0,.14,0,j*1.047)
  let len=4+Math.floor(rnd()*7)
  for(let k=0;k<len;k++){
   egg(b,pick(green),.28+sin(k*.5)*.04,-.093*k,(k%2-.5)*.116,.055,.12,.067,7).rotation.x=k%2?.68:-.68
  }
 }
}
function shelf(p,x,z,a=0){
 let o=group(p,x,0,z,a);ao(o,0,0,0,2.8,1.6)
 box(o,dark,0,1.44,-.27,1.82,2.84,.07)
 for(let k of [-1,1]){
  box(o,oak,k*.91,1.46,0,.13,2.88,.62,.02)
  box(o,nut,k*.91,1.47,.32,.15,2.94,.1,.02)
 }
 for(let i=0;i<6;i++){
  let y=.12+i*.55
  box(o,i===5?pine:oak,0,y,0,i===5?2.13:1.88,.105,.75,.025)
  if(i===0){
   for(let k of [-1,1]){box(o,nut,k*.43,.405,.24,.84,.5,.13,.024);box(o,oak,k*.43,.403,.318,.72,.39,.035,.012);egg(o,gold,k*.12,.43,.38,.044)}
  }else if(i<5){
   for(let j=0;j<10;j++){
    let h=.28+rnd()*.19,w=.1+rnd()*.049
    if((i===3&&j>6)||(i===1&&j<3))continue
    let b=group(o,-.745+j*.163,y+.05,.1);if(j===6&&i===3)b.rotation.z=-.42
    box(b,pick(spines),0,h*.5,0,w,h,.38)
    for(let f of [.18,.8])box(b,gold,0,h*f,.197,w,.015,.009)
   }
  }
 }
 pot(o,.53,1.82,.15,.49);pot(o,-.56,2.94,0,1.13,true)
 box(o,nut,0,3,0,1.95,.11,.69,.026)
}
function painting(p,x,y,z,w,h,ang=0){
 const a=group(p,x,y,z,ang)
 box(a,nut,0,0,0,w+.17,h+.17,.09,.026);box(a,gold,0,0,.055,w+.058,h+.058,.034)
 const map=tex(384,272,(g,W,H)=>{
  let sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#87bdb0');sky.addColorStop(1,'#ffdf8c');g.fillStyle=sky;g.fillRect(0,0,W,H)
  g.fillStyle='#fff2c6';g.beginPath();g.arc(114,78,39,0,TAU);g.fill()
  for(let k=0;k<4;k++){
   g.fillStyle=['#7f9d80','#648b77','#2e6662','#16484a'][k]
   g.beginPath();g.moveTo(0,H);for(let i=0;i<12;i++)g.lineTo(i*38,110+k*38-60*rnd()+sin(k+i)*23);g.lineTo(W,H);g.fill()
  }
  for(let i=0;i<24;i++){let x=rnd()*W;g.beginPath();g.moveTo(x,H-28);g.lineTo(x+12,156+rnd()*75);g.lineTo(x+22,H-28);g.fill()}
 })
 plane(a,new T.MeshStandardMaterial({map}),0,0,.074,w,h)
}
function upholstered(p,x,z,a,sofa=false){
 const o=group(p,x,0,z,a),w=sofa?2.68:1.4,c=sofa?'#21746b':'#b43e25',d=sofa?'#48917c':'#d15132'
 ao(o,0,0,0,w*1.58,2.2)
 for(let k of [-1,1])for(let m of [-1,1])cyl(o,nut,k*(w/2-.15),.155,m*.45,.088,.29,.071)
 box(o,c,0,.41,0,w,.44,1.28,.155)
 box(o,c,0,1,-.5,w,1.48,.43,.2).rotation.x=-.12
 for(let k of [-1,1]){
  box(o,c,k*(w*.5-.122),.73,.052,.34,.72,1.27,.139)
  box(o,d,k*(w*.5-.122),1.014,.05,.352,.235,1.28,.108)
 }
 const count=sofa?2:1
 for(let j=0;j<count;j++){
  let dx=(j-(count-1)*.5)*(w-.51)/count
  box(o,d,dx,.637,.132,(w-.54)/count,.236,.92,.102)
  for(let i=0;i<3;i++)egg(o,nut,dx+(i-1)*.21,1.3,-.248,.032)
 }
 let b=box(o,'#ecac41',sofa?.68:.18,.952,-.08,.57,.57,.25,.117);b.rotation.z=-.32;b.rotation.x=-.26
}
function windowWall(root,width,cx,w){
 let l=cx-w/2,r=cx+w/2
 box(root,walls,(-width/2+l)/2,2.3,0,l+width/2,4.6,.21)
 box(root,walls,(width/2+r)/2,2.3,0,width/2-r,4.6,.21)
 box(root,walls,cx,.37,0,w,.74,.21);box(root,walls,cx,4.03,0,w,1.14,.21)
 for(let y of [.7,3.5])box(root,oak,cx,y,.12,w+.43,.176,.35,.025)
 box(root,pine,cx,.77,.22,w+.49,.082,.58,.018)
 for(let j=0;j<=4;j++)box(root,nut,l+j*w/4,2.08,.122,j===0||j===4?.166:.071,2.79,.24)
 box(root,nut,cx,2.79,.137,w,.067,.13)
 for(let k of [-1,1]){
  for(let j=0;j<5;j++){
   const q=group(root,cx+k*(w/2-j*.114),3.62,.34+j%2*.059)
   const a=box(q,j%2?'#e0a154':'#edb768',0,-1.48,0,.163,3.06,.14,.057)
   a.rotation.z=k*(.023*j)
  }
  hanging(root,cx+k*(w/2-.89),3.11,.54)
 }
 pot(root,cx+.34,.813,.23,.92,true)
 for(let y of [.16,.82,3.74])box(root,nut,0,y,y===.82?-.2:.135,width,.17,.17)
}
export function chair(p,c){
 for(let k of [-1,1]){
  for(let m of [-1,1])box(p,nut,.341*k,.245,.32*m,.092,.51,.1,.017)
  cyl(p,c,k*.366,1.06,-.36,.057,1.14)
  egg(p,gold,k*.366,1.63,-.36,.071)
 }
 box(p,nut,0,.51,0,.91,.14,.89,.047);box(p,c,0,.61,0,.83,.14,.82,.057)
 box(p,c,0,1.39,-.358,.87,.345,.135,.062)
 for(let i=-2;i<3;i++)cyl(p,c,i*.139,.932,-.36,.032,.618)
}
function hearth(p){
 const a=group(p,3.43,0,-5.51)
 ao(a,0,0,0,4.36,2.8)
 box(a,'#8a5341',0,2.25,-.21,2.1,4.5,.69)
 box(a,'#39201c',0,.82,.275,1.81,1.6,.38)
 for(let i=0;i<5;i++)for(let k of [-1,1])box(a,pick(['#a98767','#c39371','#d8a684']),k*1.05,i*.34+.17,.3,.545,.34,.73,.048)
 for(let i=-2;i<3;i++)box(a,'#c6916f',i*.47,1.565,.38,.47,.31,.6,.04)
 box(a,nut,0,1.78,.32,2.99,.19,1.12,.037);box(a,pine,0,1.89,.32,3.1,.08,1.15,.027)
 box(a,'#77513a',0,.103,.64,2.9,.2,1.39,.055)
 for(let i=0;i<4;i++){let q=cyl(a,nut,.05,.32+.1*i,.712,.124,1.36);q.rotation.z=1.57;q.rotation.y=.45*(i%2?1:-1)}
 for(let i=0;i<9;i++){let h=.28+rnd()*.48;egg(a,i%2?'!#ff871e':'!#ffdc62',(i-4)*.145,.51+h/3,.733+rnd()*.14,.14,h*.56,.12,9).rotation.z=rnd()*.4}
 painting(a,0,2.84,.15,1.4,.94)
 pot(a,-1.087,1.93,.39,.76)
 for(let i=0;i<3;i++){let h=.2+i*.088;cyl(a,cream,.75+i*.183,1.93+h/2,.57,.065,h);egg(a,'!#fff496',.75+i*.183,1.96+h,.57,.031,.085,.03)}
}
function fairy(p,a,b,n){
 const colors=['!#ffcb5f','!#ff9568','!#ffeeba','!#8af2ca','!#fff7b8']
 const pts=[]
 for(let j=0;j<=n;j++){
  let v=j/n,x=a[0]*(1-v)+b[0]*v,z=a[2]*(1-v)+b[2]*v,y=a[1]-.47*Math.abs(sin(PI*v*2))
  pts.push([x,y,z])
  cyl(p,dark,x,y-.025,z,.021,.054,.022,6)
  egg(p,pick(colors),x,y-.079,z,.032,.046,.032,7).castShadow=false
  if(j%3===0)glow(p,x,y-.083,z,.235,0xffc066,.46)
 }
 line(p,dark,pts,.011)
}
export function room(scene){
 const s=group(scene),out=group(scene)
 scene.background=new T.Color('#ffedc3')
 scene.fog=new T.FogExp2('#ffddaf',.028)
 const h=new T.HemisphereLight(0xfff2dc,0xf6a488,1.45);scene.add(h)
 const sun=new T.DirectionalLight(0xffdfaa,2.52);sun.position.set(-5.3,4.18,-8.5)
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-9,right:9,bottom:-8,top:8,near:.2,far:25})
 sun.shadow.bias=-.00023;sun.shadow.normalBias=.016;sun.shadow.radius=3;scene.add(sun)
 light(scene,0,3.27,1.16,0xffcc92,11,8)
 light(scene,-3.5,2.62,-4.14,0xfff0ca,8.4,7.3)
 let fire=light(scene,3.46,1.04,-4.27,0xff801a,6,4.7)
 glow(scene,3.43,.9,-4.48,2.9,0xff7b16,.49)
 for(let j=0;j<50;j++){
  let a=j*2.4,r=14+rnd()*12,x=r*cos(a),z=r*sin(a),ht=2.6+rnd()*6.2
  cyl(out,'#83552c',x,.54,z,.13,3)
  for(let i=0;i<3;i++)cyl(out,pick(['#528765','#709653','#45896e','#85b448']),x,ht*(.26+.21*i),z,.04,ht*.53,(1.3-i*.25)*ht/5,8)
 }
 out.traverse(m=>{m.castShadow=false;if(m.isMesh){m.material=mat('!#b4cc9a');if(m.position.y>2.4)m.material=mat('!#a1bd8c');if(m.position.y>4)m.material=mat('!#95b490')}})
 box(s,'#85a844',0,-.387,0,65,.18,65)
 for(let j=0;j<32;j++){
  let z=-5.8125+.375*j
  for(let i=-2;i<3;i++){
   box(s,pick(['@#a35b34','@#904627','@#a75532','@#ae6538','@#8d472b']),i*3.59+j%3*1.19-1.19,-.068,z,3.584,.136,.372,.006)
  }
 }
 rug(s,0,0,5.92,5.4);rug(s,-4.97,-.65,2.5,3.53);rug(s,4.1,3.85,3.76,2.14)
 windowWall(group(s,0,0,-6),14,-2.08,5.2)
 windowWall(group(s,-7,0,0,PI/2),12,.37,4.6)
 windowWall(group(s,7,0,0,-PI/2),12,2.6,3.6)
 const rear=group(s,0,0,6,PI)
 box(rear,walls,0,2.31,0,14,4.62,.22)
 box(rear,nut,0,1.51,.16,2.22,3.02,.22,.028)
 for(let j=-3;j<4;j++)box(rear,oak,j*.273,1.403,.29,.264,2.79,.089,.014)
 egg(rear,gold,.7,1.2,.42,.083)
 for(let y of [.29,2.53])box(rear,nut,0,y,.35,1.98,.14,.085)
 for(let k of [-1,1]){painting(rear,k*2.77,2.32,.12,1.8,1.14);pot(rear,k*1.86,0,.67,1.64)}
 for(let k of [-1,1]){
  box(s,nut,0,.14,k*5.83,14,.28,.18)
  box(s,nut,k*6.84,.14,0,.17,.28,12)
  box(s,nut,k*6.74,3.91,0,.38,.31,12)
  for(let z of [-5.75,-2.44,2.44,5.75])box(s,nut,k*6.74,2.15,z,.38,4.3,.35)
 }
 for(let i=-6;i<=6;i++)box(s,'@#ab724c',i*1.12,4.58,0,1.108,.18,12)
 for(let z of [-5.65,-2.7,.16,3,5.65]){
  box(s,nut,0,4.19,z,14,.39,.29,.019)
  for(let k of [-1,1])box(s,oak,k*6.12,3.59,z,.235,2.35,.213).rotation.z=-k*.83
  fairy(s,[-6.6,3.996,z+.15],[6.6,3.996,z+.15],42)
 }
 for(let x of [-4.88,4.88])fairy(s,[x,3.76,-5.8],[x,3.76,5.82],39)
 shelf(s,-5.8,-5.43);shelf(s,1.09,-5.49);shelf(s,6.43,-3.93,-PI/2)
 shelf(s,-6.44,4.38,PI/2);shelf(rear,5.39,.52)
 upholstered(s,5.42,-3.26,-.76);upholstered(s,4.01,4.88,PI,true)
 upholstered(s,-5.83,.72,PI/2)
 painting(s,5.68,2.53,-5.84,1.43,1.1)
 painting(s,6.86,2.47,-1.38,1.83,1.34,-PI/2)
 for(let [x,z] of [[-6.11,2.72],[6.02,3.72],[6.26,-1.37],[-6,-3.6],[5.92,1.3]])pot(s,x,0,z,1.75+rnd()*.64)
 hearth(s)
 const side=group(s,-3.6,0,-3.85,-.28)
 ao(side,0,0,0,3.66,2.76)
 box(side,oak,0,.895,0,2.43,.148,1.49,.069)
 for(let i of [-1,1])for(let j of [-1,1])box(side,nut,i*.96,.44,j*.54,.13,.88,.13)
 for(let i of [-1,1])chair(group(side,.38*i,0,.97,PI),i===1?'#3b7978':'#db9829')
 chair(group(side,1.45,0,-.09,-PI/2),'#ac5330');pot(side,-.36,.97,0,.85,true)
 for(let j=0;j<3;j++)box(side,pick(spines),.55,1.02+j*.102,0,.52,.1,.68,.019).rotation.y=j*.21
 for(let [x,z] of [[-4.65,-.89],[4.23,3.55]]){
  cyl(s,oak,x,.62,z,.632,.12);cyl(s,nut,x,.32,z,.112,.65,.176);cyl(s,nut,x,.051,z,.4,.09,.5);pot(s,x,.68,z,.68,true)
 }
 for(let [x,z] of [[4.91,-2.03],[2.29,4.9],[-5.81,1.86]]){
  cyl(s,nut,x,.93,z,.043,1.86);cyl(s,nut,x,.07,z,.29,.13);cyl(s,'!#ffbb58',x,1.87,z,.26,.52,.482)
  ring(s,gold,x,1.61,z,.48,.023);glow(s,x,1.625,z+.26,1.87,0xffad39,.33)
 }
 for(let x of [-3.6,0,3.6]){
  let z=x===0?0:-3.85
  cyl(s,dark,x,3.91,z,.016,1.06);cyl(s,'#255851',x,3.37,z,.148,.33,.498)
  ring(s,gold,x,3.205,z,.49,.025);egg(s,'!#ffeca2',x,3.19,z,.136)
  glow(s,x,3.09,z,1.67,0xffdc76,.28)
 }
  for(let x of [-3.9,-2.2,-.87])glow(s,x,2.28,-5.88,4.65,0xfff4b6,.26)
 for(let n=0;n<5;n++){
  const haze=tex(96,192,(g,w,h)=>{
   let grad=g.createLinearGradient(0,0,w,0)
   grad.addColorStop(0,'#fffabb00');grad.addColorStop(.3,'#ffe9ac4d');grad.addColorStop(.67,'#ffe8b55a');grad.addColorStop(1,'#fffabb00')
   g.fillStyle=grad;g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-in'
   grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#fff0');grad.addColorStop(.21,'#fff');grad.addColorStop(1,'#fff0')
   g.fillStyle=grad;g.fillRect(0,0,w,h)
  })
  const ray=plane(s,new T.MeshBasicMaterial({map:haze,side:T.DoubleSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.39}),-3.72+n*.88,1.76,-3.53,.85+n*.25,6.9)
  ray.rotation.order='YXZ';ray.rotation.y=-.8;ray.rotation.x=-.83
 }
 batch(s);batch(out)
 const coords=new Float32Array(225*3)
 for(let i=0;i<coords.length;i+=3){coords[i]=-5.8+9*rnd();coords[i+1]=4*rnd();coords[i+2]=-5.7+9*rnd()}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(coords,3))
 const dust=new T.Points(g,new T.PointsMaterial({color:0xffffc3,size:.021,opacity:.65,transparent:true,depthWrite:false}))
 scene.add(dust)
 return t=>{fire.intensity=5.9+.33*sin(t*12)+.24*cos(t*19);dust.position.y=.18*sin(t*.47);dust.position.x=.19*sin(t*.24)}
}

