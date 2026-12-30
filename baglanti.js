// Oda, davet edenin sekmesinde yaşar (server.mjs'in tarayıcı karşılığı). Arkadaşlar PeerJS ile doğrudan ona bağlanır.
// link({code, token, onroom}) WebSocket gibi davranan bir nesne verir: send, close, onopen, onmessage, onclose.
import {roomState,enter,leave,apply,view,moving,active,reset,MAX} from './rules.js'
import {TABLE,context,openGame,joinGame,goHome,quit,over,stops,stopAt} from './durak.js'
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
 r.games=old?.games||{};r.where=old?.where||[];r.mine=0
 if(!TABLE.includes(r.g.mode)&&r.g.mode!=='heroes'){reset(r.g);r.g.mode='animals'}
 const at=i=>r.games[r.where[i]]||r.g,all3=()=>[r.g,...Object.values(r.games)]
 const inside=(g,fn)=>{const m=at(r.mine);if(g===m||solo.on)return fn();context(g);try{return fn()}finally{context(at(r.mine))}} // öbür oturumun eşya düzeniyle çalış, sonra kendi düzenine dön
 all3().forEach(upgrade)
 if(r.g.mode==='heroes')r.g.mode='animals'
 if(r.g.mode==='custom')try{r.pics=JSON.parse(read('orman-resimler'))}catch{}
 r.deck=w=>{if(r.g.mode==='custom')r.pics?.forEach((pic,i)=>w.send(JSON.stringify({type:'deck',i,pic})))}
 const allIn=g=>m=>{const t=JSON.stringify(m);r.peers.forEach((w,i)=>{if(w&&at(i)===g)w.send(t)})}
 setInterval(()=>{if(!solo.on)for(const g of all3())inside(g,()=>tidy(g,allIn(g)))},1000)
 setInterval(()=>{for(const g of Object.values(r.games))if(inside(g,()=>tickHide(g)||tickRace(g,enter)))r.close(g.sid)?r.sync():r.sync(g)},500)
 const step=(g,all)=>i=>{const p=g.people[i];if(p)all({type:'move',index:i,x:+p.x.toFixed(3),z:+p.z.toFixed(3),y:p.y||0,yaw:+(p.yaw||0).toFixed(2),pitch:0,walk:!!p.walk,run:!!p.run,low:false,pose:0,hover:-1})}
 setInterval(()=>{for(const g of Object.values(r.games)){const all=allIn(g);if(inside(g,()=>tickFun(g,{move:step(g,all),hit:(i,j)=>play(g,i,{type:'slap',id:j,part:1},all),all})))r.close(g.sid)?r.sync():r.sync(g)}},100)
 for(const g of all3())g.people.forEach((p,i)=>{if(p&&!p.bot){p.online=false;r.cleanup[i]=setTimeout(()=>r.drop(i),75000)}})
 const save=()=>{try{sessionStorage.setItem('orman-oda-'+r.code,JSON.stringify({g:r.g,games:r.games,where:r.where,keys:r.keys}))}catch{}}
 r.sync=g=>{ // g verilirse yalnızca o oyundakilere
  save();const rooms={};for(const k in r.games)rooms[k]=r.games[k].people.filter(p=>p&&!p.bot).map(p=>p.name)
  r.peers.forEach((w,i)=>{const q=at(i);if(w&&(!g||q===g)&&q.people[i])w.send(JSON.stringify({type:'state',invite:r.invite,game:{...view(q,i),rooms}}))})}
 r.close=k=>{ // oyun bitti: herkes durağın yanına döner
  const q=r.games[k];if(!q||!over(q))return false;context(r.g)
  q.people.forEach((p,i)=>{if(p&&!p.bot){r.where[i]='';goHome(r.g,q,i)}});delete r.games[k];context(at(r.mine));return true}
 r.station=(i,k)=>{ // halkadan başlat ya da süren oyuna katıl
  if(!stops[k]||r.where[i])return;const p=r.g.people[i];if(stopAt(p.x,p.z)!==k)throw Error('Önce halkaya gir.')
  if(r.games[k])inside(r.games[k],()=>joinGame(r.g,r.games[k],i));else{const q=openGame(r.g,k,i);r.games[k]=q;upgrade(q);q.people.forEach((o,n)=>{if(o&&!o.bot)r.where[n]=k})}
  r.where[i]=k;context(at(r.mine));r.sync();const m=inkFor(r.games[k]);if(m)r.peers[i]?.send(JSON.stringify(m))}
 r.exit=i=>{const k=r.where[i],q=r.games[k];if(!q)return;inside(q,()=>quit(r.g,q,i));r.where[i]='';r.close(k);context(at(r.mine));r.sync()}
 r.drop=i=>{const g=at(i),k=r.where[i];if(!g.people[i])return;clearTimeout(r.cleanup[i]);r.keys[i]=null;r.peers[i]=null;inside(g,()=>{drop(g,i);leave(g,i)});r.where[i]='';if(k)r.close(k);r.sync()}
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
     if(i<0||!at(i).people[i]){for(i=0;i<MAX&&all3().some(g=>g.people[i]);)i++;r.where[i]='';enter(r.g,a.name,false,i);r.keys[i]=key()}
     if(ws.own)r.mine=i
     index=i;clearTimeout(r.cleanup[i])
     const was=r.peers[i];r.peers[i]=ws;was?.close(4001)
     at(i).people[i].online=true
     ws.send(JSON.stringify({type:'hello',code:r.code,token:r.keys[i],invite:r.invite}));r.deck(ws);r.sync();const k=inkFor(at(i));if(k)ws.send(JSON.stringify(k));return
    }
    if(r.peers[index]!==ws)return
    const G=at(index),all=allIn(G),k=r.where[index];if(!G.people[index])return
    if(a.type==='move'){
     if(now<frame)return;frame=now+34+r.links.size*5;inside(G,()=>moving(G,index,a))
     const {x,z,y,yaw,pitch,walk,run,low,pose,hover}=G.people[index],m=JSON.stringify({type:'move',index,x,z,y,yaw,pitch,walk,run,low,pose,hover})
     r.peers.forEach((w,i)=>{if(i!==index&&w&&at(i)===G&&!w.busy?.())w.send(m)});return
    }
    if(a.type==='pen'){pen(G,index,a,all);return}
    if(a.type==='station'){r.station(index,a.k);return}
    if(a.type==='out'){r.exit(index);return}
    if(acts.includes(a.type)){inside(G,()=>play(G,index,a,all));return}
    if(a.type==='leave'){r.drop(index);ws.close(1000);return}
    if(a.type==='boot'){if(index===r.g.host&&Number.isInteger(a.id)&&at(a.id).people[a.id]?.online===false)r.drop(a.id);return}
    if(a.type==='restart'&&!k&&index===r.g.host)r.where.forEach((q,i)=>{if(q)r.exit(i)}) // oda sahibi her şeyi sıfırlarsa duraklar da kapanır
    inside(G,()=>apply(G,index,a));if(k&&r.close(k))r.sync();else r.sync(G)
   }catch(e){ws.send(JSON.stringify({type:'error',text:String(e.message).slice(0,128)}))}
  }
  ws.gone=()=>{
   r.links.delete(ws);if(index<0||r.peers[index]!==ws)return
   const i=index,p=at(i).people[i];if(p)p.online=false;r.peers[i]=null;r.sync()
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
  const far={own:true,send:m=>setTimeout(()=>{if(ws.readyState===1)ws.onmessage?.({data:m})}),close:c=>{far.gone();down(c)}}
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
