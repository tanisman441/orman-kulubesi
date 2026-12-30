// Eşya Saklambacı: ebe gözünü kapatır, saklananlar eşyaya dönüşür, ebe asayla patlatarak arar.
import {clear,movers,place,inPool,fixtures,decor,above,applyGone,applyMoved} from './harita.js'
import {fresh,WAND,kinds,size} from './saka.js'
const {random,floor,hypot,sin,cos,min,max,PI,abs}=Math
export const HIDE=30,COST=6,GAIN=20
// ad, yarıçap, boy, nerede (1 içeride, 2 dışarıda, 3 her yerde)
export const things=[['Fıçı',.34,.95,3],['Kasa',.33,.62,3],['Kova',.2,.42,3],['Çöp kutusu',.25,.72,3],['Mantar',.3,.62,2],['Bal kabağı',.3,.46,2],['Hediye',.27,.56,1],['Kitap yığını',.23,.5,1],['Tabure',.25,.55,1],['Vazo',.2,.75,1],['Odun yığını',.42,.55,3],['Bahçe cücesi',.22,.82,2],['Dünya küresi',.25,.78,1],['Davul',.3,.5,1],['Kaktüs',.23,.85,3],['Koli',.34,.48,3],['Oyuncak ayı',.26,.68,1],['Koni',.24,.68,3],['Güğüm',.21,.72,3],['Karpuz',.24,.4,3],
 // evin kendi eşyaları
 ['Koltuk',.72,1.65],['Kanepe',1.1,1.65],['Bank',.8,1],['Şezlong',.6,.85],['Şezlong',.6,.85],['Şezlong',.6,.85],['Çalı',.6,.72],['Mangal',.42,1],['Mısır makinesi',.55,1.35],['Piyano taburesi',.34,.62],['Buzdolabı',.62,2.12]]
export const floorItems=[0,1,2,3,4,5,6,7,8,9,10,11,12,16,17] // yerde duran yastık ve toplar da kılık olur
export const nameOf=k=>k>299?decor[k-300]?.name:k>199?kinds[k-200]:k>99?{pot:'Saksı',lamp:'Lamba',chair:'Sandalye'}[movers[k-100]?.k]:things[k]?.[0]
export const bodyOf=k=>{if(k>299){const d=decor[k-300];return !d||d.mount?[0,0]:[max(.14,min(1.2,d.hw,d.hd)),d.h]}if(k>199)return [size(k-200),size(k-200)*(k===208||k===209?1:2)];if(k>99){const m=movers[k-100];return [m.k==='chair'?.4:max(.18,m.r),m.k==='pot'?m.s*(m.y?.9:.8)+.1:m.h-m.y]}return [things[k][1],things[k][2]]}
// Yeni eşyalar yakıştıkları yerde durur: x, z, olabilecek türler, yön (boşsa rastgele). Her tur bazıları eksik kalır.
const spots=[
 // kulübe: şömine odunu, kitaplık dibinde kitaplar, çalışma masasının küresi
 [2.05,-4.3,[10],0],[.55,-4.3,[7]],[-1.15,-5.1,[12]],[-4.85,2,[16,7]],
 // salon: kitaplar, piyano köşesi, vazolar, oyuncak
 [-2.75,7.3,[7]],[-4.6,7.3,[7,12]],[5.95,6.85,[13]],[2.5,6.9,[7,9]],[6.45,8.9,[9]],[2.8,12.5,[16]],[-2.75,12.4,[7,16]],
 // oyun odası: antrenman konileri, dart taburesi, oyuncak köşesi
 [15.9,8.1,[17]],[15.9,12.9,[17]],[13.1,7.9,[17]],[13.7,12.6,[17]],[9.15,6.75,[8]],[8.5,7.1,[8,0]],[7.65,12.7,[6]],[7.7,13.4,[16]],[8.3,13.2,[13,6]],[16.4,9.2,[1],0],[16.4,11.9,[1,15],0],
 // mutfak: süt güğümleri, kova, çöp, sebze kasaları, fıçı
 [-12.15,6.65,[18]],[-11.65,6.6,[18]],[-12.35,8.7,[2]],[-12.15,14.35,[3]],[-10.6,6.65,[1],0],[-9.9,6.65,[1],0],[-9.25,6.65,[19,5]],[-7.65,6.7,[0]],[-7.65,7.5,[0,18]],[-7.55,12.6,[8]],
 // market: paketler, prova taburesi, koliler
 [-3.85,20.75,[6]],[-4.3,21.4,[15,6],0],[3.85,20.75,[6]],[4.3,21.4,[15],0],[1,20.4,[8]],[-1,20.4,[14]],[4.35,16.5,[15],0],[-4.35,16.5,[15,9],0],
 // sinema: çöp kutusu, köşede koliler
 [-17.55,23.9,[3]],[-17.65,17.6,[15],0],[-18.35,17.6,[15],0],[-25.3,18.7,[9]],[-25.3,24.3,[9]],
 // mutfak kapısının önü: odunlar, fıçı, kova, saksıda kaktüs
 [-14.3,15.7,[10],0],[-15.3,15.7,[10],0],[-11.05,15.65,[0]],[-10.45,15.65,[14]],[-7.5,15.65,[0]],[-6.85,15.6,[2]],
 // bostan: sıra sıra kabak ve karpuz
 ...[0,1,2,3].flatMap(i=>[[13.4,19.4+i*.95,[5]],[14.5,19.4+i*.95,[19]]]),[12.6,22.6,[2]],[15.4,22.4,[1],0],
 // ağaç dipleri: mantarlar ve cüceler
 [-15,28.2,[4]],[-15.3,32.1,[4]],[-14.8,33.7,[4]],[15,30.8,[4]],[14.9,32.2,[4]],[14.8,38.1,[4]],[2.4,38.3,[4]],[15,24.6,[4]],[-14.9,38.4,[11]],[.8,38.3,[11]],[14.9,17.3,[11]],[-14.9,27.2,[11]],[-5,22.7,[11]],[5,22.7,[11]],
 // saha kenarı konileri
 [-12.7,24.6,[17]],[-12.7,31.5,[17]],[-12.7,38.4,[17]],[-3.4,31.5,[17]],[-3.4,38.4,[17]],
 // mangal ve havuz başı
 [.95,23.1,[1],0],[3,23.1,[0]],[9.75,24.1,[8]],[7.3,24.3,[8]],[3.25,26.8,[2]],[3.25,33.2,[2]],[.2,31.2,[3]],[10.1,24.8,[19]],
 // çitin köşesinde depo
 [16.2,35.4,[1],0],[16.2,36.2,[1],0],[16.1,37,[0]],[-16.2,35.4,[0]],[-16.2,36.2,[0]],[-16.1,37,[1],0]
]
export function layout(){
 const out=[]
 for(const [x,z,ks,a] of spots){
  if(random()<.17)continue
  const k=ks[floor(random()*ks.length)],u=x+(random()-.5)*.12,v=z+(random()-.5)*.12
  out.push([k,+u.toFixed(2),+v.toFixed(2),+(a==null?random()*2*PI:a+(random()-.5)*.24).toFixed(2)])
 }
 return out
}
export const lobbyHide=()=>(applyGone([]),{props:layout(),gone:[],hiders:[],found:[],seeker:-1,stage:''})
export const running=g=>g?.mode==='hide'&&g.phase!=='lobby'&&!!g.hide
export const role=(g,i)=>!running(g)?'':g.phase==='done'?'ghost':g.hide.seeker===i?'seeker':g.hide.hiders.includes(i)&&!g.hide.found.includes(i)?'hider':'ghost'
export const alive=g=>g.hide.hiders.filter(i=>g.people[i]&&!g.hide.found.includes(i))
const event=(g,e)=>{g.hide.ev={...e,n:(g.hide.evn=(g.hide.evn||0)+1)}}
const free=(g,x,z)=>g.hide.props.every((q,j)=>g.hide.gone.includes(j)||hypot(q[1]-x,q[2]-z)>things[q[0]][1]+.45)
export function startHide(g,again=false){
 const who=g.people.map((p,i)=>p&&p.online?i:-1).filter(i=>i>=0),can=who.filter(i=>!g.people[i].bot),prev=again?g.hide?.seeker??-1:-1
 const seeker=prev<0?can[floor(random()*can.length)]:can.find(i=>i>prev)??can[0],evn=g.hide?.evn||0
 fresh(g);applyGone([]);applyMoved(g.moved)
 g.hide={...lobbyHide(),evn,seeker,hiders:who.filter(i=>i!==seeker),stage:'hide',ends:Date.now()+HIDE*1000,power:100};g.phase='play';g.winner=null;g.pending=null;g.history=[]
 let n=0;g.people.forEach((p,i)=>{if(!p)return
  Object.assign(p,{sit:false,up:false,seat:null,rest:-1,prop:null,whistles:0,walk:false,pose:0});delete p.secret;p.epoch=(p.epoch||0)+1
  if(i===seeker)[p.x,p.z]=[1.62,4.76];else{const a=n++*2.4;[p.x,p.z]=place(sin(a)*1.6,10.2+cos(a)*1.6,(x,z)=>free(g,x,z))||[0,10.2]}
  if(p.bot){ // eşyaların arasına karışır
   for(let t=0;t<200;t++){const q=g.hide.props[floor(random()*g.hide.props.length)],b=random()*7,l=1+random()*1.4,s=place(q[1]+sin(b)*l,q[2]+cos(b)*l,(x,z)=>free(g,x,z)&&!inPool(x,z));if(s&&g.people.every(o=>!o||o===p||hypot(o.x-s[0],o.z-s[1])>1.2)){[p.x,p.z]=s;p.prop=q[0];p.yaw=random()*6;break}}
  }
 })
 g.items[WAND].by=seeker;g.items[WAND].away=0;g.step++
}
function finish(g,seekerWon){
 const h=g.hide,left=alive(g);h.stage='done';h.won=seekerWon;h.ends=Date.now()+12000;g.phase='done'
 if(seekerWon){if(g.people[h.seeker])g.people[h.seeker].score+=2}else for(const i of left)g.people[i].score+=3
 for(const p of g.people)if(p)p.prop=null
 event(g,{k:'end',won:seekerWon});g.step++
}
const check=g=>{if(g.phase==='play'&&!alive(g).length)finish(g,true)}
export function tickHide(g){ // yarım saniyede bir; değişen varsa true
 if(!running(g))return false
 const h=g.hide,now=Date.now()
 if(h.stage==='hide'&&now>=h.ends){
  h.stage='seek';h.ends=now+min(300,110+30*h.hiders.length)*1000;h.next=now+25000
  for(const i of alive(g))g.people[i].prop??=h.props[floor(random()*h.props.length)][0]
  event(g,{k:'go'});g.step++;return true
 }
 if(h.stage==='seek'){
  if(now>=h.ends){finish(g,false);return true}
  if(now>=h.next){h.next=now+25000;event(g,{k:'whistle',who:alive(g)});return true}
 }
 if(h.stage==='done'&&now>=h.ends){
  if(g.people.filter(p=>p&&p.online).length<2)h.ends=now+5000;else{g.round++;startHide(g,true)}return true
 }
 return false
}
export function leaveHide(g,i){ // g.people[i] artık yok
 const h=g.hide;h.hiders=h.hiders.filter(k=>k!==i);h.found=h.found.filter(k=>k!==i);if(g.phase!=='play')return
 if(h.seeker===i){if(g.people.filter(p=>p&&p.online).length>1)startHide(g,true);else return true}else if(h.hiders.length)check(g);else return true
}
export function playHide(g,i,a,note){
 const p=g.people[i],h=g.hide,now=Date.now(),me=role(g,i)
 if(g.phase!=='play')return
 if(a.type==='become'&&me==='hider'){
  const k=a.k;if(!Number.isInteger(k)||!(k>=0&&k<things.length||k>99&&movers[k-100]||floorItems.includes(k-200)||decor[k-300])||now-(p.changed||0)<(h.stage==='seek'?2500:250))return
  p.changed=now;p.prop=k;p.pose=0;event(g,{k:'become',i,at:[p.x,p.z]});return
 }
 if(a.type==='whistle'&&me==='hider'&&h.stage==='seek'){
  if(now-(p.whistled||0)<5000)return
  p.whistled=now;p.whistles=(p.whistles||0)+1;if(p.whistles<4)p.score++;event(g,{k:'whistle',who:[i]});return
 }
 if(a.type==='zap'&&me==='seeker'&&h.stage==='seek'){
  const at=Array.isArray(a.at)&&a.at.length===3&&a.at.every(Number.isFinite)?a.at.map(v=>+max(-60,min(60,v)).toFixed(2)):null
  if(!at||now-(p.zapped||0)<550||hypot(at[0]-p.x,at[2]-p.z)>17)return
  p.zapped=now;const e={k:'zap',from:i,at,hit:''}
  if(a.t==='p'&&role(g,a.id)==='hider'){
   const o=g.people[a.id];if(hypot(o.x-p.x,o.z-p.z)>17)return
   e.hit='p';e.id=a.id;e.was=o.prop;o.prop=null;h.found.push(a.id);p.score++;h.power=min(100,h.power+GAIN);note(g,{i,text:o.name+(e.was!=null?' bir '+nameOf(e.was).toLocaleLowerCase('tr')+' olmuştu, buldu!':' yakalandı!')})
  }else if(a.t==='d'&&h.props[a.id]&&!h.gone.includes(a.id)){e.hit='d';e.was=h.props[a.id][0];h.gone.push(a.id);h.power-=COST}
  else if(a.t==='m'&&movers[a.id]&&!h.gone.includes(a.id+1000)){e.hit='m';e.was=a.id+100;h.gone.push(a.id+1000);h.power-=COST;applyGone(h.gone);applyMoved(g.moved)}
  else if(a.t==='f'&&fixtures[a.id]&&!h.gone.includes(a.id+2000)){e.hit='f';e.was=fixtures[a.id][0];h.gone.push(a.id+2000);h.power-=COST;applyGone(h.gone)}
  else if(a.t==='i'&&floorItems.includes(a.id)&&!h.gone.includes(a.id+3000)){e.hit='i';e.was=a.id+200;h.gone.push(a.id+3000);h.power-=COST}
  else if(a.t==='o'&&decor[a.id]&&!h.gone.includes(a.id+5000)){e.hit='o';e.was=a.id+300;for(const c of [a.id+5000,...above(a.id,g.items,floorItems)])if(!h.gone.includes(c))h.gone.push(c);h.power-=COST;applyGone(h.gone);applyMoved(g.moved)}
  event(g,e);if(h.power<=0){h.power=0;finish(g,false);h.tired=true}else check(g)
 }
}
