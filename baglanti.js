// Oda, davet edenin sekmesinde yaşar (server.mjs'in tarayıcı karşılığı). Arkadaşlar PeerJS ile doğrudan ona bağlanır.
// link({code, token, onroom}) WebSocket gibi davranan bir nesne verir: send, close, onopen, onmessage, onclose.
import {roomState,enter,leave,apply,view,moving,active} from './rules.js'
import {tickHide} from './sakla.js'
import {tickRace} from './parkur.js'
import {tickFun,pen,inkFor} from './eglence.js'
import {acts,play,tidy,upgrade,drop} from './saka.js'
const PRE='orman-kulubesi-tr1-',key=()=>[...crypto.getRandomValues(new Uint8Array(9))].map(b=>b.toString(16).padStart(2,'0')).join('')
const read=k=>{try{return sessionStorage.getItem(k)}catch{return null}}
const home=location.origin+location.pathname.replace(/index\.html$/,'').replace(/\/$/,'')
let room=null
export const solo={on:false} // botla yerelde oynarken boş oda eşyaları karıştırmasın
export function setDeck(d){ // yalnızca odayı açan, lobideyken
 if(!room||room.g.phase!=='lobby')return false
 Object.assign(room.g,{mode:'custom',names:d.names,qs:d.qs});room.g.step++;room.pics=d.pics
 try{sessionStorage.setItem('orman-resimler',JSON.stringify(d.pics))}catch{}
 room.peers.forEach(w=>w&&room.deck(w));room.sync();return true
}
export const hosting=code=>!code||!!room||!!read('orman-oda-'+code)
export const closeRoom=()=>{if(!room)return false;for(const w of room.links)w.send('{"type":"gone"}');try{sessionStorage.removeItem('orman-oda-'+room.code)}catch{}return true}

function openRoom(code){
 let old=null;try{old=JSON.parse(read('orman-oda-'+code))}catch{}
 const r={g:old?.g||roomState(),code:old?code:key(),keys:old?.keys||[],peers:[],cleanup:[],links:new Set(),invite:''}
 upgrade(r.g)
 if(r.g.mode==='heroes')r.g.mode='animals'
 if(r.g.mode==='custom')try{r.pics=JSON.parse(read('orman-resimler'))}catch{}
 r.deck=w=>{if(r.g.mode==='custom')r.pics?.forEach((pic,i)=>w.send(JSON.stringify({type:'deck',i,pic})))}
 const all=m=>{const t=JSON.stringify(m);r.peers.forEach(w=>w?.send(t))}
 setInterval(()=>{if(!solo.on)tidy(r.g,all)},1000)
 setInterval(()=>{if(tickHide(r.g)||tickRace(r.g,enter))r.sync()},500)
 const step=i=>{const p=r.g.people[i];if(p)all({type:'move',index:i,x:+p.x.toFixed(3),z:+p.z.toFixed(3),y:p.y||0,yaw:+(p.yaw||0).toFixed(2),pitch:0,walk:!!p.walk,run:!!p.run,low:false,pose:0,hover:-1})}
 setInterval(()=>{if(tickFun(r.g,{move:step,hit:(i,j)=>play(r.g,i,{type:'slap',id:j,part:1},all),all}))r.sync()},100)
 r.g.people.forEach((p,i)=>{if(p){p.online=false;r.cleanup[i]=setTimeout(()=>r.drop(i),75000)}})
 const save=()=>{try{sessionStorage.setItem('orman-oda-'+r.code,JSON.stringify({g:r.g,keys:r.keys}))}catch{}}
 r.sync=()=>{save();r.peers.forEach((w,i)=>w?.send(JSON.stringify({type:'state',invite:r.invite,game:view(r.g,i)})))}
 r.drop=i=>{if(!r.g.people[i])return;clearTimeout(r.cleanup[i]);r.keys[i]=null;r.peers[i]=null;drop(r.g,i);leave(r.g,i);r.sync()}
 r.attach=ws=>{
  let index=-1,t=0,count=0,frame=0;r.links.add(ws)
  ws.heard=data=>{
   try{
    if(typeof data!=='string'||data.length>2048)return
    const a=JSON.parse(data),now=Date.now()
    if(!a||typeof a.type!=='string')return
    if(now>t){count=0;t=now+1000}
    if(++count>56)return
    if(index<0){
     if(a.type!=='join')return
     let i=typeof a.token==='string'&&a.token?r.keys.indexOf(a.token):-1
     if(i<0||!r.g.people[i]){i=enter(r.g,a.name);r.keys[i]=key()}
     index=i;clearTimeout(r.cleanup[i])
     const was=r.peers[i];r.peers[i]=ws;was?.close(4001)
     r.g.people[i].online=true
     ws.send(JSON.stringify({type:'hello',code:r.code,token:r.keys[i],invite:r.invite}));r.deck(ws);r.sync();const k=inkFor(r.g);if(k)ws.send(JSON.stringify(k));return
    }
    if(r.peers[index]!==ws)return
    if(a.type==='move'){
     if(now<frame)return;frame=now+34+r.links.size*5;moving(r.g,index,a)
     const {x,z,y,yaw,pitch,walk,run,low,pose,hover}=r.g.people[index],m=JSON.stringify({type:'move',index,x,z,y,yaw,pitch,walk,run,low,pose,hover})
     r.peers.forEach((w,i)=>{if(i!==index&&w&&!w.busy?.())w.send(m)});return
    }
    if(a.type==='pen'){pen(r.g,index,a,all);return}
    if(acts.includes(a.type)){play(r.g,index,a,all);return}
    if(a.type==='leave'){r.drop(index);ws.close(1000);return}
    if(a.type==='boot'){if(index===r.g.host&&Number.isInteger(a.id)&&r.g.people[a.id]?.online===false)r.drop(a.id);return}
    apply(r.g,index,a);r.sync()
   }catch(e){ws.send(JSON.stringify({type:'error',text:String(e.message).slice(0,128)}))}
  }
  ws.gone=()=>{
   r.links.delete(ws);if(index<0||r.peers[index]!==ws)return
   const i=index;r.g.people[i].online=false;r.peers[i]=null;r.sync()
   r.cleanup[i]=setTimeout(()=>r.drop(i),75000)
  }
 }
 function publish(){
  const p=new Peer(PRE+r.code)
  p.on('open',()=>{if(!r.invite){r.invite=home;r.sync()}})
  p.on('connection',c=>{
   let seen=Date.now(),over=false
   const ws={send:m=>{if(c.open)c.send(m)},busy:()=>c.dataChannel?.bufferedAmount>32768,close:code=>{if(c.open)c.send(JSON.stringify({type:'bye',code}));setTimeout(end,400)}}
   const beat=setInterval(()=>{ws.send('{"type":"ping"}');if(Date.now()-seen>20000)end()},4000)
   function end(){if(over)return;over=true;clearInterval(beat);try{c.close()}catch{}ws.gone()}
   if(r.links.size>=36){over=true;clearInterval(beat);c.close();return}
   r.attach(ws)
   c.on('data',m=>{seen=Date.now();if(m!=='{"type":"ping"}')ws.heard(m)});c.on('close',end);c.on('error',end)
  })
  p.on('disconnected',()=>setTimeout(()=>{if(!p.destroyed&&p.disconnected)p.reconnect()},1500))
  p.on('error',()=>{if(p.destroyed)setTimeout(publish,3000);else if(!p.open&&!p.disconnected){p.destroy();setTimeout(publish,3000)}})
 }
 if(globalThis.Peer)publish()
 return r
}

export function link(code){
 const ws={readyState:0,bufferedAmount:0}
 const up=()=>{ws.readyState=1;ws.onopen?.()},down=c=>{if(ws.readyState===3)return;ws.readyState=3;ws.onclose?.({code:c||1006})}
 if(hosting(code)){ // kendi odam: araya ağ girmez
  room??=openRoom(code)
  const far={send:m=>setTimeout(()=>{if(ws.readyState===1)ws.onmessage?.({data:m})}),close:c=>{far.gone();down(c)}}
  room.attach(far)
  ws.send=m=>far.heard(m);ws.close=()=>{if(ws.readyState!==3){far.gone();down(1000)}}
  setTimeout(up);return ws
 }
 if(!globalThis.Peer){setTimeout(down);ws.send=ws.close=()=>{};return ws}
 const p=new Peer();let c,seen=Date.now()
 const stop=n=>{clearInterval(beat);clearTimeout(limit);p.destroy();down(n)}
 const limit=setTimeout(()=>{ws.onwait?.();stop()},15000)
 const beat=setInterval(()=>{if(c?.open){c.send('{"type":"ping"}');if(Date.now()-seen>20000)stop()}},4000)
 p.on('open',()=>{
  c=p.connect(PRE+code,{reliable:true})
  c.on('open',()=>{clearTimeout(limit);seen=Date.now();up()})
  c.on('data',m=>{
   seen=Date.now();if(typeof m!=='string'||m==='{"type":"ping"}')return
   if(m.startsWith('{"type":"bye"')){let n;try{n=JSON.parse(m).code}catch{}stop(n);return}
   ws.onmessage?.({data:m})
  })
  c.on('close',()=>stop());c.on('error',()=>stop())
 })
 p.on('error',()=>{if(c?.open)return;ws.onwait?.();stop()})
 ws.send=m=>{if(c?.open)c.send(m)};ws.close=()=>stop(1000)
 return ws
}
