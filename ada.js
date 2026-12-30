// Ada Parkuru'nun sahnesi: deniz, kumsal, dört şerit, istasyonlar, atış alanı ve uçan atışlar.
import {T,PI,TAU,cos,sin,tex,group,box,egg,cyl,ring,bar,plane,ao,glow,batch,label} from './art.js'
import {AZ,LANES,WET,BEAM,POSTS,PADS,BARS,BALLS,SACK,BIN,stations,games,build,ball,toss,release} from './pist.js'
import {TCOL,teamOf} from './parkur.js'
const SAND='#f0d49a',WOOD='@#a86a3a',DARK='@#7a4a2a',ROPE='#e2c48c',PAD=['#e2503b','#f5b83d','#4caf6e','#8a5bd0']
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647
function sign(p,text,x,y,z,w=2.5,back='#7a4a2a'){ // koşana (güneye) bakar
 const m=new T.MeshBasicMaterial({toneMapped:false,map:tex(512,128,g=>{g.fillStyle=back;g.fillRect(0,0,512,128);g.strokeStyle='#ffdf9a';g.lineWidth=9;g.strokeRect(9,9,494,110);g.fillStyle='#fff3d2';g.font='bold 60px "Trebuchet MS",Arial';g.textAlign='center';g.fillText(text,256,85,460)})})
 const o=plane(p,m,x,y,z,w,w/4);o.rotation.y=PI;o.castShadow=false;return o
}
function palm(p,x,z,h,a){
 const g=group(p,x,0,z,a);let u=0
 for(let i=0;i<6;i++){const r=.2-.018*i;const c=cyl(g,i%2?'@#9a6a3c':'@#ab7845',u,h*(i+.5)/6,0,r*.85,h/6+.06,r,10);c.rotation.z=-.07*i;u+=.05*i+.04}
 for(let i=0;i<8;i++){const q=i*TAU/8,l=group(g,u,h+.02,0,q);for(let k=0;k<3;k++){const e=egg(l,k%2?'#5f9e3c':'#4b8a35',0,.1-.17*k*k,.4+.52*k,.23-.045*k,.045,.42,10);e.rotation.x=.18+.42*k}}
 for(let i=0;i<3;i++)egg(g,'#7a4a24',u+.17*sin(i*2.1),h-.16,.17*cos(i*2.1),.13)
 ao(g,0,.005,0,1.5,1.5)
}
export function island(scene){
 const root=group(scene,0,0,AZ),still=group(root)
 const sea=plane(root,new T.MeshStandardMaterial({color:'#35b4cf',roughness:.25,metalness:.05}),0,-.62,32,190,190,true);sea.castShadow=false
 const foam=egg(root,'#dff6f2',0,-.63,32,21.5,.05,47,48);foam.castShadow=false
 for(const d of [-1,1]){box(still,SAND,d*11,-.55,32.5,7.2,1.1,79);const e=egg(still,'#ecce92',d*13.5,-.95,32.5,5.5,.93,44,32);e.castShadow=false}
 box(still,SAND,0,-.55,-5.2,14.9,1.1,4.6);box(still,SAND,0,-.55,68,14.9,1.1,9)
 for(const x of [-7.4,-4,0,4,7.4])box(still,'#e9c988',x,-.55,30,x*x>50?.3:1.2,1.1,67) // şerit araları
 for(const x of [-4,0,4])for(let z=0;z<55;z+=5)cyl(still,WOOD,x,.3,z,.05,.7,.06,8)
 for(const x of [-4,0,4])for(let z=0;z<50;z+=5)bar(still,ROPE,[x,.55,z],[x,.55,z+5],.018)
 for(let i=0;i<22;i++){const d=i%2?1:-1;palm(still,d*(11.6+rnd()*2.6),-4+i*3.3+rnd(),3.4+rnd()*1.7,rnd()*TAU)}
 for(let i=0;i<16;i++){const d=i%2?1:-1,z=i*4.6+rnd()*2;egg(still,i%3?'#a99c8a':'#8f8475',d*(14.6+rnd()*2),-.1,z,.5+rnd()*.7,.4+rnd()*.4,.5+rnd()*.6,9)}
 // başlangıç takı
 for(const x of [-7.5,7.5]){cyl(still,DARK,x,2,-.9,.2,4,.26,12);for(let k=0;k<4;k++)egg(still,['#e2503b','#f5b83d','#3b8ac0','#4caf6e'][k],x,.6+.75*k,-1.12,.24,.26,.1)}
 bar(still,DARK,[-7.8,3.9,-.9],[7.8,3.9,-.9],.17);sign(still,'ADA PARKURU',0,3.9,-1.12,6.4,'#8c3a26')
 for(let i=0;i<14;i++){const f=egg(still,TCOL[i%2],-7+i*1.077,3.42,-.9,.17,.3,.03,4);f.castShadow=false}
 // tribün ve meşaleler
 for(const d of [-1,1])for(let k=0;k<3;k++){const z=9+k*18;for(let r=0;r<2;r++)box(still,WOOD,d*(12.4+r*.8),.3+.35*r,z,.7,.12,5);for(const q of [-2,2])for(let r=0;r<2;r++)box(still,DARK,d*(12.4+r*.8),.13+.17*r,z+q,.5,.3+.35*r,.14)}
 const fires=[];for(const d of [-1,1])for(let k=0;k<6;k++){const z=-3+k*11.5,x=d*8.3;cyl(still,DARK,x,.8,z,.06,1.6,.08,8);cyl(still,'#4a3526',x,1.66,z,.15,.2,.09,10);fires.push([egg(root,'!#ffb03a',x,1.88,z,.1,.2,.1,8),glow(root,x,1.95,z,1.1)])}
 // bitişte kulübe
 {const g=group(still,0,0,69.5);box(g,WOOD,0,.35,0,7,.3,3.4);for(const x of [-3.2,3.2])for(const z of [-1.4,1.4])cyl(g,DARK,x,1.6,z,.09,2.6,.11,8);for(let k=0;k<7;k++)for(const d of [-1,1]){const b=box(g,k%2?'#c9a050':'#b98f42',0,3.55-.17*k,d*(.18+.3*k),7.8,.1,.42);b.rotation.x=d*.5}}
 batch(still)
 let course=null,key='',tracks=null,gates=[],pads=[],swing=[],shots=[],peg=[],sacks=[]
 const balls=[],arc=Array.from({length:26},()=>{const m=egg(root,'!#fff6c8',0,-9,0,.02,.02,.02,8);m.visible=false;return m})
 const hand=group(scene),held=[0,1,2,3].map(k=>thing(hand,k));hand.scale.setScalar(.55);hand.visible=false
 function thing(p,k){ // atılan şey
  const g=group(p);if(k===0)ring(g,'#ffd23f',0,0,0,.2,.035);else if(k===1)egg(g,'#e2503b',0,0,0,.13,.13,.13,18);else if(k===2)egg(g,'#c8a468',0,0,0,.17,.1,.15,12);else{egg(g,'#e07a30',0,0,0,.17,.17,.17,20);ring(g,'#3a2418',0,0,0,.171,.008)}
  return g
 }
 function put(R){ // yeni sıraya göre parkuru kur
  if(course){course.traverse(m=>{if(m.isInstancedMesh){m.dispose();m.material.dispose()}if(m.material?.map&&m.material.isMeshBasicMaterial&&m.geometry.type==='PlaneGeometry'&&m.material.toneMapped===false){m.material.map.dispose();m.material.dispose()}});root.remove(course)}
  course=group(root);gates=[];pads=[];swing=[];peg=[];sacks=[];tracks=build(R.order);const E=tracks.E,fix=group(course)
  LANES.forEach((c,lane)=>{
   const L=group(fix,c),D=group(course,c),who=+Object.keys(R.lanes).find(i=>R.lanes[i]===lane),used=!Number.isNaN(who),col=used?TCOL[R.run.findIndex(t=>t.includes(who))]:'#b59a6c'
   const land=(a,b)=>{if(b>a)box(L,SAND,0,-.55,(a+b)/2,2.8,1.1,b-a)};let from=-3
   box(L,col,0,.008,-1.5,1.5,.02,1.1);for(const d of [-1,1])box(L,col,d*1.34,.03,(E+1.6)/2-.5,.07,.05,E+1.6)
   for(const q of tracks.list){
    const S=stations[q.k],g=group(L,0,0,q.s0),v=group(D,0,0,q.s0);let a=-1,b=-1;for(let s=0;s<=S.l;s+=.05)if(S.g(1.39,s)<-.5){if(a<0)a=s;b=s}
    if(a>=0){land(from,q.s0+a);from=q.s0+b;box(g,'#d9b877',0,WET-.06,(a+b)/2,2.8,.12,b-a);const w=plane(v,water,0,-.36,(a+b)/2,2.8,b-a,true);w.castShadow=false}
    if(q.k===0)BARS.forEach(s=>{for(const d of [-1,1])cyl(g,DARK,d*1.25,.33,s,.06,.66,.07,8);for(let i=0;i<5;i++){const m=box(g,i%2?'#fff3d8':'#e2503b',-.98+.49*i,.44,s,.49,.12,.12);m.castShadow=true}ao(g,0,.004,s,2.6,.4)})
    if(q.k===1)for(let i=1;i<BEAM.length;i++){const [s,u]=BEAM[i-1],[t,w]=BEAM[i],l=Math.hypot(t-s,w-u),m=group(g,(u+w)/2,0,(s+t)/2,Math.atan2(w-u,t-s));if(s>=.5&&t<=7.5){box(m,WOOD,0,0,0,.6,.2,l+.1,.05);cyl(g,DARK,u,-.5,s+.05,.12,.9,.14,10)}}
    if(q.k===2){box(g,'#a87b4a',0,.012,3.2,2.6,.024,5);for(let i=0;i<5;i++){const s=.75+1.22*i;for(const d of [-1,1])cyl(g,DARK,d*1.3,.62,s,.05,1.24,.06,8);bar(g,WOOD,[-1.32,1.22,s],[1.32,1.22,s],.035)}for(let u=-1;u<=1;u+=.4)bar(g,ROPE,[u,1.22,.75],[u,1.22,5.63],.014);for(let s=1.1;s<5.6;s+=.4)bar(g,ROPE,[-1.3,1.22,s],[1.3,1.22,s],.014)}
    if(q.k===3)POSTS.forEach(([s,u])=>{cyl(g,WOOD,u,-.42,s,.44,1.14,.46,20);cyl(g,'#d9a866',u,.151,s,.4,.012,.4,20);ring(g,ROPE,u,-.02,s,.46,.03)})
    if(q.k===4){
     PADS.forEach(([u,s],i)=>{cyl(g,DARK,u,.012,s,.46,.024,.46,24);const m=cyl(v,new T.MeshStandardMaterial({color:PAD[i],roughness:.6,emissive:PAD[i],emissiveIntensity:0}),u,.045,s,.4,.05,.4,24);pads.push({m,lane,i})})
     for(const d of [-1,1])cyl(g,DARK,d*1.3,1.4,4.9,.09,2.8,.11,10);box(g,'#5f3a22',0,2.45,4.85,2.7,.72,.1)
     R.seq.forEach((k,i)=>{const o=cyl(g,'!'+PAD[k],.8-.8*i,2.45,4.77,.25,.05,.25,24);o.rotation.x=PI/2;if(i)box(g,'!#ffe8b0',1.2-.8*i,2.45,4.78,.16,.05,.03)})
     gate(v,lane,q.k,q.s0,4.9)
    }
    if(q.k===5){[[1,1.95,.5],[1.95,2.9,1],[2.9,3.9,1.5]].forEach(([a,b,h],i)=>{for(let u=-.93;u<1;u+=.93){box(g,i%2?'@#b87a45':'@#c08a52',u,h/2,(a+b)/2,.9,h,b-a,.02);box(g,DARK,u,h-.06,a-.01,.9,.08,.05)}});const r=box(g,'#48b3dd',0,.72,4.95,2.5,.08,2.58);r.rotation.x=Math.atan(1.5/2.1);for(const d of [-1,1]){const w=box(g,'#f5b83d',d*1.28,.82,4.95,.09,.22,2.58);w.rotation.x=r.rotation.x;cyl(g,DARK,d*1.2,.72,3.95,.06,1.44,.07,8)}}
    if(q.k===6){box(g,WOOD,0,0,4.5,1.04,.2,8);for(const s of [1,4.5,8])cyl(g,DARK,0,-.55,s,.13,.9,.16,10);BALLS.forEach((s,j)=>{for(const d of [-1,1])cyl(g,DARK,d*1.42,1.5,s,.08,4.8,.1,10);bar(g,DARK,[-1.5,3.85,s],[1.5,3.85,s],.09);const m=group(v,0,3.8,s);cyl(m,ROPE,0,-1.45,0,.025,2.9,.025,8);egg(m,j%2?'#3b4b56':'#b2402e',0,-3,0,.42,.42,.42,24);ring(m,'#f5c04a',0,-3,0,.425,.03);swing.push({m,lane,j})})}
    if(q.k===7){box(g,DARK,SACK[0],.06,SACK[1],.9,.1,.7);const own=[0,1].map(i=>egg(v,'#cda768',SACK[0]-.2+.4*i,.22,SACK[1],.21,.13,.28,14)),tub=[0,1].map(i=>egg(v,'#cda768',BIN[0]-.13+.26*i,.5,BIN[1],.2,.12,.26,14));sacks.push({lane,own,tub});cyl(g,'@#b5793f',BIN[0],.25,BIN[1],.46,.5,.36,18);ring(g,'#f5b83d',BIN[0],.5,BIN[1],.46,.035);const o=ring(g,'!#f5b83d',BIN[0],.02,BIN[1],.62,.02);o.castShadow=false;gate(v,lane,q.k,q.s0,5.7)}
    const p=group(g,1.62,0,.15);if(lane<3){cyl(p,DARK,.38,.62,0,.05,1.24,.06,8)}
   }
   land(from,E+6.5);box(L,'#dcb56e',0,-.55,E+(66-E)/2+3.2,2.8,1.08,66-E-6.4)
   // atış alanı
   const G=games[R.game],F=group(L,0,0,E+1.8),V=group(D,0,0,E+1.8)
   box(L,'!#fff6d8',0,.02,E+1.7,2.6,.03,.1);box(L,col,0,.01,E+.65,2.5,.02,1.7)
   G.at.forEach(([u,s,h],i)=>{
    if(R.game===0){cyl(F,DARK,u,.04,s,.4,.08,.44,20);cyl(F,'#e2503b',u,.36,s,.045,.64,.05,12);egg(F,'#ffd23f',u,.7,s,.075)}
    if(R.game===1){cyl(F,DARK,u,(h-.24)/2,s,.05,h-.24,.07,8);const m=group(V,u,h,s);box(m,['#f5b83d','#4caf6e','#f08a3a'][i],0,0,0,.44,.44,.3,.03);const c=ring(m,'#fff6e0',0,0,-.16,.13,.03,false);c.castShadow=false;peg.push({m,lane,i})}
    if(R.game===2){const b=group(F,u,.6,s);b.rotation.x=-.32;const w=.75;for(const d of [-1,1]){box(b,WOOD,d*.55,-.02,0,.4,.06,2*w);box(b,WOOD,0,-.02,d*.55,.72,.06,.4)}ring(b,'#e2503b',0,.02,0,.35,.035);for(const [a,k,z] of [[-.6,.22,-.6],[.6,.22,-.6],[-.6,.78,.6],[.6,.78,.6]])cyl(F,DARK,u+a,k/2,s+z,.04,k,.05,8)}
    if(R.game===3){ring(F,'#f07a28',u,2.6,s,.33,.03);for(let k=0;k<10;k++){const a=k*TAU/10;bar(F,'#fff6e8',[u+.33*sin(a),2.6,s+.33*cos(a)],[u+.17*sin(a+.3),2.15,s+.17*cos(a+.3)],.009)}box(F,'#fff6e4',u,3.03,s+.45,1.44,1.15,.06);box(F,'#e2503b',u,2.95,s+.41,.55,.42,.02);cyl(F,DARK,u,1.6,s+.62,.09,3.2,.11,12);box(F,DARK,u,2.6,s+.4,.1,.06,.36)}
   })
  })
  batch(fix)
 }
 const water=new T.MeshStandardMaterial({color:'#2fa9cc',roughness:.18,transparent:true,opacity:.8})
 function gate(p,lane,k,s0,s){const m=group(p,0,0,s);for(let i=0;i<5;i++)box(m,i%2?WOOD:'@#b9804c',-.96+.48*i,1,0,.44,2,.1,.02);box(m,'#e2503b',0,1.55,-.06,2.4,.12,.04);gates.push({m,lane,k,z:AZ+s0+s,o:0})}
 return {
  root,hand,get E(){return tracks?.E||0},
  shot(R,e,now,from,hit){const f=toss(R.game,R.lanes[e.i],build(R.order).E,e.from,e.v,e.down);const m=thing(root,R.game);shots.push({m,f,i:e.i,at:now,from,hit,done:false})},
  aim(R,lane,from,d,c){ // yolun ilk yarısı görünür, gerisi göz kararı
   const p=d&&toss(R.game,lane,tracks.E,from,release(d,c,R.game)).path,n=p?p.length*.55:0;arc.forEach((m,i)=>{const q=2+(i+1)*(n-2)/arc.length;m.visible=!!p&&q<n;if(!m.visible)return;const a=Math.floor(q),u=q%1,A=p[a],B=p[a+1]||A;m.position.set(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,A[2]+(B[2]-A[2])*u-AZ)})},
  update(g,t,dt,clock,me,rr){ // clock: yarış saati (sn)
   const R=g?.race;root.visible=!!R;if(!R){hand.visible=false;if(shots.length){shots.forEach(s=>s.m.removeFromParent());shots=[]}key='';return false}
   const k=R.order.join()+'|'+R.game+'|'+R.seq.join()+'|'+JSON.stringify(R.lanes);let fresh=false
   held.forEach((m,i)=>{m.visible=i===(rr.carry?2:R.game)})
   if(k!==key){key=k;seed=11;put(R);fresh=true}
   const at=i=>{const q=+Object.keys(R.lanes).find(n=>R.lanes[n]===i);return Number.isNaN(q)?null:q},mine=R.lanes[me]
   fires.forEach(([f,gl],i)=>{f.scale.y=.2+.05*sin(t*9+i*2);gl.scale.setScalar(1.05+.12*sin(t*7+i))})
   swing.forEach(o=>{o.m.rotation.z=Math.asin(ball(o.j,o.lane,clock)/3)})
   gates.forEach(o=>{const i=at(o.lane),open=o.lane===mine?rr.open[o.k]:i!=null&&zOf(g,i)>o.z-.9;o.o+=((open?1:0)-o.o)*(1-Math.exp(-dt*7));o.m.position.y=-2.05*o.o;o.m.visible=o.o<.97})
   pads.forEach(o=>{const on=o.lane===mine&&rr.seq.includes(o.i);o.m.material.emissiveIntensity=on?.7:0;o.m.position.y=on?.028:.045})
   sacks.forEach(o=>{const n=o.lane===mine?rr.sacks:0,c=o.lane===mine&&rr.carry?1:0;o.own.forEach((m,i)=>{m.visible=i<2-n-c});o.tub.forEach((m,i)=>{m.visible=i<n})})
   peg.forEach(o=>{const i=at(o.lane),fly=shots.some(s=>s.i===i&&!s.done&&s.f.hit===o.i),down=i!=null&&(R.down[i]||[]).includes(o.i)&&!fly;o.m.rotation.x+=((down?PI/2:0)-o.m.rotation.x)*(1-Math.exp(-dt*12));o.m.visible=o.m.rotation.x<1.45})
   shots=shots.filter(s=>{
    const q=(t-s.at)*20,n=s.f.path.length-1
    if(q>=n&&!s.done){s.done=true;s.hit(s.f.path[n],s.f.hit>=0)}
    if(q>n+(s.f.hit>=0&&R.game!==1?0:16)){s.m.removeFromParent();return false}
    const a=Math.min(n,Math.floor(q)),A=s.f.path[a],B=s.f.path[Math.min(n,a+1)],u=Math.min(1,q-a)
    s.m.position.set(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,A[2]+(B[2]-A[2])*u-AZ);if(q<n){s.m.rotation.y+=dt*8;if(R.game)s.m.rotation.x+=dt*6}return true})
   return fresh
  }
 }
 function zOf(g,i){return g.people[i]?.z||0}
}
