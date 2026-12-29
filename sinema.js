// Perde: video, sahnenin arkasındaki bir çerçevede oynar; perde yüzeyi tuvalde delik açar, böylece önünden geçenler görünür.
import {T,PI,tex} from './art.js'
import {screen as S} from './harita.js'
const W=1280,H=720,k=S.w/W
export function cinema(scene,box){
 const hole=new T.MeshBasicMaterial({color:0,opacity:0,transparent:false,blending:T.NoBlending,fog:false,toneMapped:false})
 const poster=new T.MeshBasicMaterial({toneMapped:false,fog:false,map:tex(1024,576,g=>{const q=g.createLinearGradient(0,0,0,576);q.addColorStop(0,'#2d2048');q.addColorStop(1,'#120c1f');g.fillStyle=q;g.fillRect(0,0,1024,576);g.textAlign='center';g.fillStyle='#ffe6a3';g.font='bold 84px "Trebuchet MS",Arial';g.fillText('Orman Sineması',512,250);g.font='40px "Trebuchet MS",Arial';g.fillStyle='#ffffffcc';g.fillText('M tuşuna bas, video linkini yapıştır',512,340)})})
 const m=new T.Mesh(new T.PlaneGeometry(S.w,H*k),poster);m.position.set(S.x+.01,S.y,S.z);m.rotation.y=PI/2;scene.add(m)
 const M=new T.Matrix4(),model=new T.Matrix4().set(0,0,1,S.x+.01, 0,-k,0,S.y+H/2*k, -k,0,0,S.z+W/2*k, 0,0,0,1)
 let el=null,key='',paused=null
 const at=(f,skew)=>f.paused!=null?f.paused:Math.max(0,(Date.now()+skew-f.t0)/1000),tell=(func,args=[])=>el.contentWindow?.postMessage(JSON.stringify({event:'command',func,args}),'*')
 function drop(){if(el){el.remove();el=null}key='';m.material=poster;box.hidden=true}
 return {drop,get el(){return el},update(film,skew,near,camera,w,h){
  if(!film||!near){if(el||key)drop();return}
  if(key!==String(film.n)){
   drop();key=String(film.n);paused=film.paused!=null;const s=at(film,skew)
   if(film.k==='yt'){el=document.createElement('iframe');el.allow='autoplay; encrypted-media';el.referrerPolicy='strict-origin-when-cross-origin';el.src='https://www.youtube-nocookie.com/embed/'+film.src+'?autoplay='+(paused?0:1)+'&start='+Math.floor(s)+'&controls=0&rel=0&playsinline=1&enablejsapi=1&origin='+encodeURIComponent(location.origin)}
   else{const v=el=document.createElement('video');v.src=film.src;v.playsInline=true;v.onloadedmetadata=()=>{const n=at(film,skew);v.currentTime=Math.min(n,Math.max(0,(v.duration||n)-.1));if(!paused)v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}}
   el.title='Sinema';box.append(el);box.hidden=false;m.material=hole
  }
  if((film.paused!=null)!==paused){paused=film.paused!=null;if(film.k==='yt'){tell(paused?'pauseVideo':'playVideo');if(!paused)tell('seekTo',[at(film,skew),true])}else if(paused)el.pause();else{el.currentTime=at(film,skew);el.play().catch(()=>{})}}
  M.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(model);const e=M.elements,c=n=>[(e[n]+e[n+3])*w/2,(e[n+3]-e[n+1])*h/2,0,e[n+3]]
  el.style.transform='matrix3d('+[...c(0),...c(4),0,0,1,0,...c(12)].map(v=>v.toFixed(9)).join()+')'
 }}
}
