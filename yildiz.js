import {tex,TAU} from './art.js'
import {groups,category} from './unluler.js'

const themes=[
 ['#b43c69','#591940','M75 103V53L151 36V89M75 67L151 50 M75 103a15 11 -21 1 1 -1 -5ZM151 89a15 11 -21 1 1 -1 -5Z'],
 ['#3a7297','#172952','M86 64H170V112H86ZM86 64L82 47L164 28L168 45ZM105 60L114 41M132 54L141 34M86 81H170M97 81L108 64M124 81L135 64M151 81L162 64M103 96H152'],
 ['#148776','#103f3e','M102 35H154Q154 84 128 86Q102 84 102 35ZM102 44H86Q86 72 111 72M154 44H170Q170 72 145 72M128 86V103M106 112H150L144 103H112Z'],
 ['#9c5baf','#401a58','M89 36Q128 48 167 36Q169 100 128 113Q87 100 89 36ZM101 63Q110 54 118 63M138 63Q147 54 155 63M108 78Q128 89 148 78Q128 113 108 78Z']
]
function star(g,x,y,r){
 g.beginPath()
 for(let i=0;i<10;i++){
  const a=i*TAU/10,d=i%2?r*.45:r
  g.lineTo(x+d*Math.sin(a),y-d*Math.cos(a))
 }
 g.closePath();g.fill()
}
export function starBack(){
 return tex(128,152,g=>{
  g.fillStyle='#2c163f';g.fillRect(0,0,128,152)
  g.strokeStyle=g.fillStyle='#ffda84';g.lineWidth=5;g.strokeRect(8,8,112,136)
  star(g,64,76,44)
 })
}
// unlu/foto.jpg: 8 sütunlu tek resim, sıra unluler.js'teki isim sırası. Kaynaklar ve lisanslar: fotograflar.html
const order=groups.flatMap(([,...n])=>n),none=['Tuba Büyüküstün','Cem Karaca', 'Naim Süleymanoğlu', 'Şahan Gökbakar', 'Kemal Sunal', 'Yasemin Sakallıoğlu', 'Doğu Demirkol', 'Ali Sunal']
let sheet=null
const waiting=[]
function photo(name,paint){
 if(none.includes(name))return
 if(!sheet){sheet=new Image();sheet.onload=()=>waiting.splice(0).forEach(f=>f());sheet.src='./unlu/foto.jpg?v=2'}
 const go=()=>paint(order.indexOf(name));if(sheet.complete&&sheet.naturalWidth)go();else waiting.push(go)
}
export function starCard(name){
 const k=category(name),[light,dark,path]=themes[k]
 const card=tex(256,306,g=>{
  const wash=g.createLinearGradient(30,0,224,286)
  wash.addColorStop(0,light);wash.addColorStop(1,dark)
  g.fillStyle=wash;g.fillRect(0,0,256,306)
  g.save();g.translate(128,76);g.fillStyle='#fff5bc12'
  for(let i=0;i<22;i++){g.rotate(TAU/22);g.fill(new Path2D('M0 0L205 -14V14Z'))}
  g.restore()
  const gold=g.createLinearGradient(0,0,255,285)
  gold.addColorStop(0,'#fff3bd');gold.addColorStop(.43,'#f7b450');gold.addColorStop(.77,'#fff5bf');gold.addColorStop(1,'#e69b40')
  g.strokeStyle=g.fillStyle=gold;g.lineWidth=6;g.strokeRect(5,5,246,296)
  for(let x of [36,220]){star(g,x,77,13);star(g,x,44,6);star(g,x,110,6)}
  g.fillStyle=dark;g.beginPath();g.arc(128,74,55,0,TAU);g.fill();g.lineWidth=3;g.stroke()
  g.lineWidth=6;g.lineCap='round';g.lineJoin='round'
  g.save()
  if(!k)g.translate(15,-3)
  g.stroke(new Path2D(path));g.restore()
  g.fillStyle='#fff3d1';g.fillRect(8,139,240,110)
  g.lineWidth=3;g.strokeRect(8,139,240,110)
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=dark
  const [first,last]=name.split(' ')
  g.font='900 '+(last?48:61)+'px "Trebuchet MS",Arial,sans-serif'
  g.fillText(first,128,last?171:198,222)
  if(last)g.fillText(last,128,222,222)
  g.fillStyle='#fff1c5';g.font='bold 25px "Trebuchet MS",Arial,sans-serif'
  g.fillText(groups[k][0].toLocaleUpperCase('tr'),128,278,216)
 })
 photo(name,i=>{
  const g=card.image.getContext('2d');g.setTransform(1,0,0,1,0,0)
  g.drawImage(sheet,i%8*256,Math.floor(i/8)*240,256,240,5,5,246,231)
  g.fillStyle=dark;g.fillRect(5,234,246,67);g.strokeStyle='#f7b450';g.lineWidth=6;g.strokeRect(5,5,246,296);g.lineWidth=3;g.beginPath();g.moveTo(5,235);g.lineTo(251,235);g.stroke()
  g.fillStyle='#fff3d1';g.textAlign='center';g.textBaseline='middle';let size=42;do g.font='900 '+size--+'px "Trebuchet MS",Arial,sans-serif';while(size>24&&g.measureText(name).width>230)
  g.fillText(name,128,269,232);card.needsUpdate=true
 })
 return card
}
