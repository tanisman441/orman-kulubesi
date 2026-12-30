// Oyun durakları: bahçedeki halkalar. Her durağın oyunu ayrı bir oturumdur, aynı anda hepsi oynanabilir.
import {roomState,apply,enter,leave,reset} from './rules.js'
import {applyMoved,applyCage,applyGone,clear,jailed} from './harita.js'
import {funOn,spot as funSpot} from './eglence.js'
import {racing} from './parkur.js'
import {drop} from './saka.js'
import {stops,stopAt,stand} from './duraklar.js'
export {stops,stopAt}
export const TABLE=['animals','celebs','custom','party','uno'] // masada oynananlar
const {sin,cos}=Math,fail=t=>{throw Error(t)}
export const context=g=>{applyMoved(g.moved);applyCage(g.cage);applyGone(g.mode==='hide'?g.hide?.gone:null)} // eşyaların bu oturumdaki yeri
export const put=(g,i,p)=>{while(g.people.length<=i)g.people.push(null);g.people[i]=p}
export function beside(p,k,i){const [x,z,yaw]=stand(k,i);
 Object.assign(p,{x,z,yaw,y:0,sit:false,up:false,seat:null,rest:-1,hold:null,pose:0,walk:false,run:false,low:false,score:0,closed:[],ready:false,jail:false,prop:null});delete p.secret;p.epoch=(p.epoch||0)+1}
const ready=(hub,i)=>{const p=hub.people[i];if(p.sit&&hub.phase!=='lobby')fail('Masadaki oyundasın. Önce tur bitsin ya da oyunu bitir.');drop(hub,i);p.sit=false;p.seat=null;return p}
export function waiting(hub,k){return hub.people.map((p,i)=>p&&p.online!==false&&!p.sit&&!(p.rest>=0)&&!jailed(p)&&stopAt(p.x,p.z)===k?i:-1).filter(i=>i>=0)}
export function openGame(hub,k,i){ // halkadaki herkesle başlar; tek kişiyse botlar katılır
 const who=waiting(hub,k);if(!who.includes(i))fail('Başlatmak için halkaya gir.')
 const q=roomState('animals');Object.assign(q,{mode:k,sid:k,host:i,raceSet:hub.raceSet,funSet:hub.funSet,epoch:hub.epoch,moved:{},cage:false})
 for(const n of who){const p=ready(hub,n);hub.people[n]=null;p.score=0;put(q,n,p)}
 if(who.length<2)for(const name of {race:[],draw:['Fındık'],hide:['Fındık','Ceviz']}[k]||['Fındık','Ceviz','Kestane'])enter(q,name,true)
 apply(q,i,{type:'start'});return q
}
export function joinGame(hub,q,i){ // süren oyuna: sıradaki elde oynar, o zamana kadar izler
 const p=ready(hub,i);hub.people[i]=null;Object.assign(p,{score:0,prop:null,pose:0,hold:null,rest:-1,hurt:0,face:0,marks:[]});p.epoch=(p.epoch||0)+1;put(q,i,p)
 if(racing(q)){p.x=10;p.z=202+Math.random()*3;p.yaw=Math.PI/2}else if(funOn(q))funSpot(q,i);else{p.x=(i%5-2)*.7;p.z=10.2}
}
export function goHome(hub,q,i){const p=q.people[i];if(!p)return;q.people[i]=null;put(hub,i,p);beside(p,q.sid,i)}
export function quit(hub,q,i){ // biri çıkar, oyun kalanlarla sürer
 const p=q.people[i];leave(q,i);if(p){put(hub,i,p);beside(p,q.sid,i)}
}
export const over=q=>q.phase==='lobby'||!q.people.some(p=>p&&!p.bot)
