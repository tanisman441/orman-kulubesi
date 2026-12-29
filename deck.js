import {T,PI,TAU,cos,sin,tex,group,box,egg,cyl,ring,bar,line,plane,ao,batch,mat} from './art.js'
import {animals,ids,angles,colors} from './rules.js'
import {chair} from './room.js'
import {heroes} from './kahraman.js'
const ink='#432719',cream='#ffedc3',gold='#e0a143',walnut='@#63301e',oak='@#b25f2d'
const palette=['#ef973c','#94b6bf','#fff8ee','#88bf52','#f7b13d','#fffdf2','#ffd650','#e97a33','#ffad9e','#98a6b0','#fabc51','#303641','#b97840','#6db976','#faad58','#a8663f','#fff9e7','#adadba','#d99851','#af6837','#ffd13a','#fff9e8','#c9884d','#51baca']
function artwork(g,i){
 const fill=palette[i]
 g.lineWidth=5;g.strokeStyle=ink;g.lineCap='round';g.lineJoin='round'
 function oval(x,y,w,h,c,angle=0,b=true){
  g.beginPath();g.ellipse(x,y,w,h,angle,0,TAU);g.fillStyle=c;g.fill();if(b)g.stroke()
 }
 function path(s,c){let a=new Path2D(s);if(c){g.fillStyle=c;g.fill(a)}g.stroke(a)}
 const dot=(x,y,r,c)=>oval(x,y,r,r,c,0,false)
 g.save();g.translate(128,101);g.scale(.89,.89)
 if(i===23){
  path('M53 9 L101 -30 Q88 10 102 56 Z','#eb8a3f')
  path('M-35 -26 Q-16 -77 27 -46 L35 -25 Z','#ed8d31')
  oval(-8,12,77,55,fill)
  for(let x of [8,25,42])path('M'+x+' -19 q-16 28 0 54')
  dot(-52,4,9,ink);dot(-55,1,3,'white');path('M-79 26 q9 9 17 1')
  oval(-89,-38,8,8,'#a6f1f3');oval(-68,-59,5,5,'#a6f1f3');g.restore();return
 }
 for(let k of [-1,1]){
  g.save();g.scale(k,1)
  if(i===4||i===21)for(let j=0;j<6;j++)oval(72*sin(j*.628),9+61*cos(j*.628),29,28,i===4?'#b65b26':cream)
  if([7,14,8,19].includes(i))path('M20 -34 L68 -71 Q82 -22 66 3 Z',fill)
  if(i===2){oval(31,-48,20,56,fill,.17);oval(31,-52,9,36,'#ffb9ac',.17,false)}
  if([0,5,9,12,15,17].includes(i)){
   let r=i===9||i===17?36:25
   oval(54,i===15?7:-29,r,r,i===5?ink:fill)
   oval(54,i===15?7:-29,r*.62,r*.62,i===5?'#795245':'#f8bfa3',0,false)
  }
  if(i===1)oval(65,8,41,51,'#a3b5c9')
  if(i===18)oval(61,1,24,54,'#81432b',-.29)
  if(i===22){path('M32 -29 Q67 -61 62 -89 M51 -52 L39 -78 M58 -63 L81 -74')}
  if(i===10){path('M22 -30 L18 -71 L31 -71 L38 -27',fill);oval(24,-75,11,10,'#83451f')}
  if(i===16)path('M25 -33 Q62 -42 57 -72 Q83 -31 51 -14 Z','#efce85')
  if(i===21)oval(65,0,24,34,'#d3985d',.44)
  if([10,16,22].includes(i))oval(66,-22,17,32,fill,.98)
  if(i===20){oval(61,-20,28,42,'#ceedf1',.81);path('M21 -25 Q21 -54 34 -72');dot(35,-74,7,ink)}
  g.restore()
 }
 const r=i===2?52:i===3?77:66
 oval(0,12,r,i===2?58:61,fill)
 if(i===14||i===0)for(let j=-1;j<=1;j++)path('M'+j*20+' -43 l6 18 l6 -17',i===0?ink:'#e57836')
 if(i===20){path('M-51 -25 Q0 -9 51 -25 M-61 -9 Q0 3 61 -9')}
 if(i===16)oval(-29,-14,25,25,'#5a3c2a',0,false)
 if(i===10||i===22)for(let [x,y] of [[-38,-19],[-10,-34],[29,-26],[52,14]])dot(x,y,9,'#b06325')
 if(i===6)path('M-12 -43 Q-37 -74 -4 -51 Q-2 -72 10 -47','#ff9734')
 if(i===11||i===15||i===19)for(let k of [-1,1])oval(k*21,20,34,43,cream,k*.28,false)
 if(i===7)path('M-62 -1 Q-34 3 0 32 Q35 3 62 -1 Q64 50 0 67 Q-57 51 -62 -1',cream)
 for(let k of [-1,1]){
  let x=k*(i===3?37:27),y=i===3?-27:8
  if(i===5)oval(x,y,19,24,ink,-.44*k,false)
  if(i===3||i===19||i===13)oval(x,i===13?-9:y,23,24,'#fffeea')
  if(i===13)y=-9
  dot(x,y,i===19?13:8.3,'#301812');dot(x-2.2,y-3,2.85,'white')
  oval(42*k,27,10,5,'#f79276',0,false)
  if([0,14,17].includes(i))for(let j of [-1,1]){g.lineWidth=3;path('M'+45*k+' '+(35+j*4)+' l'+34*k+' '+j*9);g.lineWidth=5}
 }
 if(i===9)oval(0,21,14,20,ink)
 else if(i===1){path('M-13 19 L-13 62 Q-14 92 23 74 L18 62 L12 64 L12 19',fill);path('M-10 38 h12 M-11 50 h14')}
 else if([6,11,19].includes(i))path('M-15 25 Q0 12 15 25 L0 42 Z','#ffa523')
 else if(i===16||i===8||i===13||i===10){
  oval(0,44,i===13?67:42,24,i===13?'#99cb68':'#ffbfac')
  for(let k of [-1,1])dot(15*k,41,5,ink)
  if(i===13){path('M-49 55 Q0 65 49 55');for(let x of [-35,-13,15,35])path('M'+x+' 59 l7 11 l6 -11','#fff')}
 }else if(i===3||i===20){path('M-33 23 Q0 56 33 23')}
 else{
  if([0,4,12,15,18,21].includes(i))oval(0,37,33,22,'#ffe0a6',0,false)
  path('M-11 23 Q0 18 11 23 Q0 41 -11 23',i===17?'#f39b96':ink)
  path('M0 31 V39 q-10 11 -18 3 M0 39 q10 11 18 3')
 }
 g.restore()
}
export function makeDeck(){
 const images=ids.map(i=>tex(256,306,g=>{
  const grad=g.createLinearGradient(0,0,220,330);grad.addColorStop(0,'#fffef5');grad.addColorStop(1,'#f9e8be');g.fillStyle=grad;g.fillRect(0,0,256,306)
  g.strokeStyle='#d49849';g.lineWidth=3;g.strokeRect(7,7,242,292)
  g.save();g.translate(0,21);artwork(g,i);g.restore()
  g.fillStyle='#362214';g.font='bold 39px "Trebuchet MS",Arial';g.textAlign='center';g.fillText(animals[i],128,267,230)
 }))
 const fronts=images.map(map=>new T.MeshBasicMaterial({map,toneMapped:false}))
 const back=new T.MeshStandardMaterial({map:tex(128,152,g=>{
  g.fillStyle='#a85d27';g.fillRect(0,0,128,152);g.strokeStyle='#ffd889';g.lineWidth=5;g.strokeRect(9,9,110,134)
  g.fillStyle='#ffdea2';g.font='bold 95px Georgia';g.textAlign='center';g.fillText('?',64,108)
 })})
 const hero=heroes.map(()=>tex(256,306,g=>{g.fillStyle='#efe0bd';g.fillRect(0,0,256,306)})),animal=images.slice(),backs=[back.map,tex(128,152,g=>{
  const d=g.createLinearGradient(0,0,127,150);d.addColorStop(0,'#302565');d.addColorStop(1,'#100c30');g.fillStyle=d;g.fillRect(0,0,128,152);g.strokeStyle='#ffc95d';g.lineWidth=6;g.strokeRect(4,4,120,144)
  g.fillStyle='#ffdf80';g.fill(new Path2D('M76 20 L29 84 L58 84 L49 136 L100 63 L70 63 Z'))
 })]
 const sheet=new Image()
 sheet.onload=()=>hero.forEach((t,i)=>{
  const g=t.image.getContext('2d'),w=sheet.naturalWidth/8,h=sheet.naturalHeight/3
  g.imageSmoothingQuality='high';g.drawImage(sheet,i%8*w,Math.floor(i/8)*h,w,h*.955,6,6,244,250)
  g.strokeStyle='#c98a2c';g.lineWidth=6;g.strokeRect(3,3,250,300)
  g.fillStyle='#2c1c4d';g.fillRect(6,254,244,46);g.fillStyle='#ffe6a3';g.textAlign='center';g.font='bold 34px "Trebuchet MS",Arial';g.fillText(heroes[i],128,289,232);t.needsUpdate=true
 })
 sheet.src='./kahraman.jpg'
 const own=heroes.map(()=>tex(256,306,g=>{g.fillStyle='#2c1c4d';g.fillRect(0,0,256,306)})),pics=[]
 function paint(i){
  const t=own[i],g=t.image.getContext('2d');g.fillStyle='#2c1c4d';g.fillRect(0,0,256,306)
  if(pics[i])g.drawImage(pics[i],6,6,244,249)
  g.strokeStyle='#c98a2c';g.lineWidth=6;g.strokeRect(3,3,250,300);g.fillStyle='#2c1c4d';g.fillRect(6,255,244,45)
  g.fillStyle='#ffe6a3';g.textAlign='center';g.font='bold 32px "Trebuchet MS",Arial';g.fillText(ownNames[i]||'',128,289,234);t.needsUpdate=true
 }
 let last='animals',ownNames=[]
 return {images,fronts,back,names:animals,picture(i,src){const m=new Image();m.onload=()=>{pics[i]=m;paint(i)};m.src=src},select(mode='animals',names){
  if(mode==='custom'){
   const k=names.join();if(k===last)return;last=k;ownNames=this.names=names;back.map=backs[1]
   ids.forEach(i=>{paint(i);images[i]=own[i];fronts[i].map=own[i]});return
  }
  if(mode===last)return;last=mode;const h=mode==='heroes';this.names=h?heroes:animals
  back.map=backs[+h];ids.forEach(i=>{images[i]=h?hero[i]:animal[i];fronts[i].map=images[i]})
 }}
}
export function board(root,deck,index){
 const seat=group(root,0,0,0,angles[index]),base=group(seat),chairObj=group(seat,0,0,2.013,PI)
 chair(chairObj,colors[index]);batch(chairObj);ao(seat,0,0,2,1.62,1.51)
 let pivots=[],faces=[]
 for(let row=0;row<3;row++){
  const z=.769+.269*row,y=.992-.103*row
  box(base,walnut,0,(.763+y)/2,z,1.48,y-.736,.159,.012)
  box(base,oak,0,y-.017,z,1.483,.047,.093,.009)
  box(base,gold,0,y-.018,z+.047,1.426,.006,.004)
  for(let j=0;j<8;j++){
   const x=(j-3.5)*.178,i=row*8+j
   const b=group(seat,x,y+.001,z);pivots.push(b)
   let m=box(b,'#8b4b26',0,.099,0,.163,.198,.015,.006)
   let face=plane(b,deck.fronts[i],0,.099,.0081,.157,.191)
   let back=plane(b,deck.back,0,.099,-.0081,.157,.191)
   back.rotation.y=PI;faces.push({face,back,m})
   for(let k of [-1,1])cyl(base,gold,x+k*.059,y+.003,z+.005,.009,.021).rotation.z=PI/2
  }
 }
 batch(base)
 return {seat,chairObj,faces,pivots,visible(on,mine){
  base.visible=on;pivots.forEach(b=>b.visible=on)
  for(let {face,back} of faces){face.visible=mine;back.visible=!mine}
 }}
}
function cup(p,x,z,c){
 const b=group(p,x,.775,z,.32);ao(b,0,0,0,.46,.42)
 cyl(b,oak,0,.007,0,.167,.013);cyl(b,c,0,.128,0,.116,.234,.088)
 ring(b,c,0,.246,0,.11,.01);cyl(b,'#552711',0,.241,0,.106,.008)
 ring(b,c,-.116,.127,0,.067,.017,false)
 for(let j=0;j<4;j++)box(b,cream,.054*cos(j*1.7),.249,.051*sin(j*1.7),.042,.032,.041,.007).rotation.y=j
}
export function table(scene){
 const p=group(scene);ao(p,0,.012,0,5.87,5.87)
 cyl(p,walnut,0,.659,0,1.731,.162,1.68,80);cyl(p,'@#90502e',0,.741,0,1.737,.049,1.749,96)
 ring(p,oak,0,.738,0,1.731,.031);ring(p,gold,0,.689,0,1.723,.008)
 const top=tex(1024,1024,(g,w,h)=>{
  for(let j=0;j<12;j++){
   let y=j*86;g.fillStyle=pickWood(j);g.fillRect(0,y,w,86)
   for(let i=0;i<560;i++){
    let x=Math.random()*1024,v=y+Math.random()*86;g.strokeStyle=i%3?'#3f15090c':'#ffbf710e';g.lineWidth=.8+Math.random()*1.8
    g.beginPath();g.moveTo(x-182,v);g.bezierCurveTo(x-38,v+6,x+15,v-2,x+128,v);g.stroke()
   }
   g.fillStyle='#4a231b54';g.fillRect(0,y,w,1.35)
  }
  function pickWood(i){return ['#965333','#8c482d','#905033','#974f30','#8a482f'][i%5]}
  for(let r of [486,492]){g.strokeStyle='#e2a458a0';g.lineWidth=1.8;g.beginPath();g.arc(512,512,r,0,TAU);g.stroke()}
 })
 const surface=new T.Mesh(new T.CircleGeometry(1.734,96),new T.MeshStandardMaterial({map:top,roughness:.68}))
 surface.position.y=.767;surface.rotation.x=-PI/2;surface.receiveShadow=true;p.add(surface)
 for(let i=0;i<4;i++){
  const a=group(p,0,0,0,i*PI/2)
  cyl(a,walnut,.861,.346,.86,.091,.68,.07)
  cyl(a,oak,.861,.552,.86,.118,.084)
  cup(a,-.922,1.167,['#e6c498','#3c8a83','#ed984b','#9873a6'][i])
  for(let k=0;k<3;k++)cyl(a,k%2?gold:oak,.89+k*.064,.787,1.18+sin(k)*.09,.046,.025,.046,12)
 }
 cyl(p,cream,0,.769,0,.477,.005,.477,48)
 for(let i=0;i<36;i++)ring(p,cream,.47*cos(i*TAU/36),.774,.47*sin(i*TAU/36),.044,.007)
 for(let r of [.355,.405])ring(p,'#de7948',0,.775,0,r,.005)
 cyl(p,walnut,0,.812,0,.25,.06);cyl(p,gold,0,.838,0,.233,.022)
 batch(p)
 const spin=group(scene,0,.848,0)
 cyl(spin,oak,0,.016,0,.223,.027)
 cyl(spin,gold,0,.144,0,.019,.29)
 for(let k=0;k<8;k++){
  let b=group(spin,0,0,0,k*PI/4)
  cyl(b,gold,.164,.139,0,.005,.232,.005,8)
  egg(b,k%2?'#ca4739':'#537f72',.164,.129,0,.033,.03,.055)
  egg(b,cream,.164,.168,.036,.022,.033,.021)
  let can=new T.Mesh(new T.CylinderGeometry(.021,.254,.137,4,1,false,k*PI/4,PI/4),mat(k%2?cream:'#d5412a'))
  can.position.y=.32;can.castShadow=true;spin.add(can)
  egg(b,gold,.247,.25,0,.015)
 }
 egg(spin,gold,0,.397,0,.028);batch(spin)
 return spin
}
