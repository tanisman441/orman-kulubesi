// Sinema: yapıştırılan bağlantıyı tanır. Yalnızca YouTube ve doğrudan video dosyaları (https).
export function parseFilm(text){
 let u;try{u=new URL(String(text||'').trim().slice(0,900))}catch{return null}
 if(u.protocol!=='https:')return null
 const h=u.hostname.replace(/^(www|m|music)\./,''),id=h==='youtu.be'?u.pathname.slice(1).split('/')[0]:h==='youtube.com'||h==='youtube-nocookie.com'?u.searchParams.get('v')||/^\/(?:shorts|embed|live)\/([\w-]+)/.exec(u.pathname)?.[1]:null
 if(id&&/^[\w-]{11}$/.test(id)){const m=/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(u.searchParams.get('t')||u.searchParams.get('start')||'');return {k:'yt',src:id,from:m?(+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0):0}}
 if(/\.(mp4|webm|ogv|ogg)$/i.test(u.pathname))return {k:'file',src:u.href,from:0}
 return null
}
export function playFilm(g,i,a){
 if(a.stop){delete g.film;return}
 if(typeof a.pause==='boolean'&&g.film){const f=g.film;if(a.pause===(f.paused!=null))return;if(a.pause)f.paused=Math.max(0,(Date.now()-f.t0)/1000);else{f.t0=Date.now()-f.paused*1000;f.paused=null};return}
 const f=parseFilm(a.url);if(!f)throw Error('Bu bağlantı açılmıyor. YouTube ya da .mp4 / .webm bağlantısı yapıştır.')
 g.film={k:f.k,src:f.src,t0:Date.now()-f.from*1000,paused:null,by:g.people[i].name,n:(g.filmNo=(g.filmNo||0)+1)}
}
