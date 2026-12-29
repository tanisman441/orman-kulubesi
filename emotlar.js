// Hareket çarkı: G basılıyken açılır, fareyle seçilir, bırakınca oynar.
export const emotes=[['👋','El salla',3],['😘','Öpücük yolla',2.6],['🙅','Olmaz',2.6],['👏','Alkışla',4],['😂','Kahkaha',4],['🙌','Eller havaya',4],['💃','Dans et',0],['😤','Kollarını bağla',0],['🤸','Amuda kalk',0],['🧘','Bağdaş kur',0],['🐶','Aşağı bakan köpek',0],['🌳','Ağaç duruşu',0],['🍑','Twerk',0]] // süre 0: yürüyene kadar sürer
// yürürken de süren hareketler
export const onFoot=k=>k<9||k===13
export function wheel(el,done){
 let on=-1,vx=0,vy=0,open=false
 el.innerHTML=emotes.map(([e,n],i)=>'<button style="left:'+(50+38*Math.sin(i*Math.PI/6.5))+'%;top:'+(50-38*Math.cos(i*Math.PI/6.5))+'%" aria-label="'+n+'">'+e+'</button>').join('')+'<b></b>'
 const b=[...el.querySelectorAll('button')],name=el.querySelector('b')
 const mark=i=>{on=i;b.forEach((q,k)=>q.classList.toggle('on',k===i));name.textContent=i<0?'Hareket seç':emotes[i][1]}
 b.forEach((q,i)=>{q.onpointerenter=()=>mark(i);q.onclick=()=>{mark(i);me.close(true)}})
 const me={get active(){return open},open(){open=true;vx=vy=0;mark(-1);el.hidden=false},
 close(pick){if(!open)return;open=false;el.hidden=true;if(pick&&on>=0)done(on+1)},
 move(dx,dy){vx+=dx;vy+=dy;const l=Math.hypot(vx,vy);if(l>90){vx*=90/l;vy*=90/l}if(l>22)mark((Math.round(Math.atan2(vx,-vy)/(Math.PI/6.5))+13)%13)}}
 return me
}
