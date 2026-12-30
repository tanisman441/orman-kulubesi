import {world} from './world.js'
import {colorNames,dots,cardName,face,playable,slots,botMove,queue} from './uno.js'
import {unoFace} from './unokart.js'
import {shop,cleanLook,randomLook,defaultLook} from './kiyafet.js'
import {roomState,enter,apply,moving,active,view,players as seated,namesFor,questionsFor,colors,answer,ids,clean} from './rules.js'
import {icon} from './icons.js'
import {link,closeRoom,setDeck} from './baglanti.js'
import * as ozel from './ozel.js'
import {solo as alonePlay} from './baglanti.js'
import {emoji,partyLeft,same} from './parti.js'
import {order} from './uno.js'
import {wordTex} from './friends.js'
import {parseFilm} from './film.js'
import {applyMoved,applyCage} from './harita.js'
import {play,tidy,upgrade} from './saka.js'
import {racing,tickRace,sum,need,setOf,runs,teamOf,TEAMS} from './parkur.js'
import {stations,games} from './pist.js'
import {FUN,DRAW,funOn,kind,funSet,alive as inGame,tickFun,pen} from './eglence.js'
import {COLORS} from './cizim.js'
import {TABLE,stops,stopAt} from './durak.js'
import {tickHide,running,role,alive,HIDE} from './sakla.js'
const $=id=>document.getElementById(id)
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const file=location.protocol==='file:'||document.documentElement.dataset.offline==='yes',touch=matchMedia('(pointer:coarse)').matches
const stored=(k,d='')=>{try{return localStorage.getItem(k)||d}catch{return d}}
let name=stored('orman-name','Fındıkçı'),s,local,online,ws,code=file?'':new URLSearchParams(location.search).get('oda')||'',url='',token='',live=false,manual=false
let guessing=false,modal='',toastTimer,botTimer,foldTimer,audio=true,ac,joinPending=!!code,stage
let preferred='animals',fresh=!code // yeni açılan oda: kayıtlı kartlar varsa onlarla başlar
function sound(f=350,down=false){
 if(!audio)return
 try{
  ac??=new AudioContext();if(ac.state==='suspended')ac.resume()
  const t=ac.currentTime,o=ac.createOscillator(),v=ac.createGain()
  o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(down?.4:1.32),t+.094)
  v.gain.setValueAtTime(.09,t);v.gain.exponentialRampToValueAtTime(.0001,t+.123)
  o.connect(v).connect(ac.destination);o.start();o.stop(t+.15)
 }catch{}
}
function notify(t,ms=2750){clearTimeout(toastTimer);$('message').textContent=t;toastTimer=setTimeout(()=>$('message').textContent='',ms)}
let beat=0,beatAt=0
function noise(type,pan=0,vol=1){ // tokat şaklaması, savurma, eşya alma
 if(!audio)return
 try{
  ac??=new AudioContext();if(ac.state==='suspended')ac.resume()
  if(type==='whistle'||type==='boom'){ // yönü ve uzaklığı duyulur
   const c=ac.currentTime,v=ac.createGain(),q=ac.createStereoPanner();q.pan.value=pan;v.connect(q).connect(ac.destination)
   if(type==='whistle'){const o=ac.createOscillator();o.frequency.setValueAtTime(1150,c);o.frequency.linearRampToValueAtTime(1750,c+.16);o.frequency.setValueAtTime(1300,c+.22);o.frequency.linearRampToValueAtTime(2100,c+.42);v.gain.setValueAtTime(.0001,c);v.gain.linearRampToValueAtTime(.3*vol,c+.03);v.gain.setValueAtTime(.3*vol,c+.36);v.gain.linearRampToValueAtTime(.0001,c+.46);o.connect(v);o.start(c);o.stop(c+.48);return}
   const b=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3
   const n=ac.createBufferSource(),f=ac.createBiquadFilter();n.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(1800,c);f.frequency.exponentialRampToValueAtTime(120,c+.4);v.gain.value=.8*vol;n.connect(f).connect(v);n.start(c);return
  }
  if(type==='pop'){sound(520);return}
  if(type==='tick'){const c=ac.currentTime,o=ac.createOscillator(),v=ac.createGain(),q=ac.createStereoPanner();q.pan.value=pan;o.type='square';o.frequency.value=1500;v.gain.setValueAtTime(.09*vol,c);v.gain.exponentialRampToValueAtTime(.0001,c+.045);o.connect(v).connect(q).connect(ac.destination);o.start(c);o.stop(c+.05);return}
  if(type==='knock'){sound(150,true);setTimeout(()=>sound(95,true),90);return}
  if(type==='win'){[660,880,1180].forEach((f,i)=>setTimeout(()=>sound(f),i*90));return}
  if(type==='jump'){sound(260);return}
  if(type==='kick'){sound(210,true);return}
  if(type==='kiss'){sound(880);setTimeout(()=>sound(1320),70);return}
  let loud=.75,tone=1500
  if(type==='slap'){ // art arda vurdukça kısılır, vuruşlar ritim tutar
   const now=performance.now();beat=now-beatAt<1300?beat+1:0;beatAt=now
   loud=Math.max(.2,.75*.88**beat);tone=[1500,1050,1300,800][beat%4]
   if(beat){const o=ac.createOscillator(),w=ac.createGain(),c=ac.currentTime;o.frequency.setValueAtTime(beat%2?170:120,c);o.frequency.exponentialRampToValueAtTime(48,c+.13);w.gain.setValueAtTime(loud*.6,c);w.gain.exponentialRampToValueAtTime(.0001,c+.17);o.connect(w).connect(ac.destination);o.start(c);o.stop(c+.18)}
  }
  const t=ac.currentTime,long=type==='slap'?.16:.2,b=ac.createBuffer(1,ac.sampleRate*long,ac.sampleRate),d=b.getChannelData(0)
  for(let i=0;i<d.length;i++){const q=i/d.length;d[i]=(Math.random()*2-1)*(type==='slap'?(1-q)**5:Math.sin(q*Math.PI)**2)}
  const n=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();n.buffer=b;f.type='bandpass';f.Q.value=.7;f.frequency.value=type==='slap'?tone:650;v.gain.value=type==='slap'?loud:.14
  n.connect(f).connect(v).connect(ac.destination);n.start(t)
 }catch{}
}
let relock=false
function close(){if(modal==='market'){$('panel').classList.remove('side');stage.mirror(false)}modal='';$('panel').hidden=true;if(relock){relock=false;stage?.lock()}}
function panel(id,heading,html,lock=false){
 if(modal==='market'&&id!=='market'){$('panel').classList.remove('side');stage.mirror(false)}
 if(stage?.unlock())relock=true
 modal=id;$('panel').hidden=false;$('topic').textContent=heading;$('content').innerHTML=html;$('sheet').scrollTop=0;$('exit').hidden=lock
}
$('exit').onclick=close
$('panel').onclick=e=>{if(e.target===$('panel')&&!$('exit').hidden)close()}
function action(target,label,handler,style='',symbol='',disabled=false){
 const b=document.createElement('button');b.innerHTML=(symbol?icon(symbol):'')+esc(label);b.className=style;b.onclick=handler;b.disabled=disabled;$(target).append(b);if(!touch&&['actions','extras','answers'].includes(target)){const k=document.createElement('kbd');const n=target==='extras'?($(target).children.length>1||$('actions').children.length>3?0:4):$(target).children.length;if(n&&n<5){k.textContent=n;b.append(k)}};return b
}
function showFace(i){if(typeof i==='string')return '<img alt="'+esc(i)+'" src="'+wordTex(i).image.toDataURL()+'"><p>'+esc(i)+'</p>';return '<img alt="'+stage.deck.names[i]+'" src="'+stage.deck.images[i].image.toDataURL()+'"><p>'+stage.deck.names[i]+'</p>'}
const modes={animals:'Hayvanlar',celebs:'Türk Ünlüler',custom:'Süper Kahraman',party:'Alın Kartı',uno:'Uno',hide:'Saklambaç',race:'Ada Parkuru',...FUN}
const rulesOf={
 draw:'<p>Bahçedeki atölyede kocaman bir tahta var. Sırası gelen üç kelimeden birini seçer ve çizer, herkes çizgileri <b>o anda</b> tahtada görür.</p><p><b>Çizen:</b> Fareyi basılı tutup çiz. Soldan renk ve kalınlık seç, yanlışsa geri al.</p><p><b>Diğerleri:</b> <b>T</b> ile tahminini yaz, Enter’a bas. İlk bilen 3, ikinci 2, diğerleri 1 puan. Her bilen çizene de puan getirir (en çok 3). Süre '+DRAW+' saniye, sonlara doğru harf açılır.</p>',
 bomb:'<p>Bahçede birinin elinde bomba var, fitili yanıyor. Kaç saniye kaldığını kimse bilmez, tıkırtı hızlandıkça az kalmıştır.</p><p><b>Bomba sendeyse:</b> birine koş, bak ve tıkla ya da <b>E</b> ile tokat at, bomba ona geçer. Sen biraz daha hızlı koşarsın.</p><p><b>Değilse:</b> Shift ile kaç! Patladığında bombayı tutan elenir, sona kalan sayıyı alır.</p>',
 sumo:'<p>Buzlu denizin ortasında kaygan bir pist var. Tıkla ya da <b>E</b> ile önündekini it, suya düşen elenir.</p><p>Buzda hemen duramazsın, önceden fren yap. Pist altı saniye sonra küçülmeye başlar, sona kalan sayıyı alır.</p>'}
function preview(mode=s.mode){
 if(FUN[mode]){panel('preview',FUN[mode],rulesOf[mode]);action('content','Tamam',close,'teal');return}
 if(mode==='race'){
  panel('preview','Ada Parkuru','<p>Kırmızı ve Mavi takım adada yarışır. 1’e 1 ya da 2’ye 2 koşulur, eksik oyuncunun yerine bot koşar. Kalabalıksanız her sayıda sıradakiler koşar, diğerleri kenardan izler.</p><p><b>Parkur:</b> '+stations.map(q=>q.n.toLowerCase()).join(', ')+'. Her sayıda bunlardan beşi, karışık sırayla gelir. Suya düşersen o istasyonun başına dönersin.</p><p><b>Atış:</b> Sonda '+games.map(q=>q.n.toLowerCase()).join(', ')+' sırayla gelir. Fareyi (ya da E) basılı tut, güç dolsun, bırakınca atarsın. 1’e 1’de 3, 2’ye 2’de takımca 5 isabeti ilk bulan sayıyı alır.</p><p>Bir sayı en çok 2,5 dakika sürer. Süre biterse çok isabeti olan, eşitse önde olan alır.</p>');action('content','Tamam',close,'teal');return
 }
 if(mode==='hide'){
  panel('preview','Eşya Saklambacı','<p>Biri ebe olur, gerisi eşyaya dönüşüp saklanır. Ev, salon, mutfak, market, sinema ve bahçe oyun alanı.</p><p><b>Saklanan:</b> '+HIDE+' saniyen var. Koltuk, tablo, avize, kitaplık, ağaç… gördüğün her eşyaya bakıp <b>E</b> ile dönüşebilirsin. Tablo duvara, avize tavana yapışır. Birini seç, yakışacağı bir yere geç ve kıpırdama. Yürürsen döner, belli olursun. <b>Q</b> ile ıslık çalıp ebeyi kızdırırsan ilk üçünde birer puan alırsın.</p><p><b>Ebe:</b> Asayla tıklayıp şüphelendiğin eşyayı patlat. Gerçek eşya vurursan enerjin azalır, birini bulursan artar. Enerjin ya da süren biterse saklananlar kazanır. 25 saniyede bir herkes ıslık çalar, sesin geldiği yöne git.</p>')
  action('content','Tamam',close,'teal');return
 }
 if(s.mode==='uno'){
  panel('preview','Uno','<div class="fan">'+[7,46,69,96,103,107].map(c=>'<img alt="'+cardName(c)+'" src="'+unoFace(c).image.toDataURL()+'">').join('')+'</div><p>Aynı renkte ya da aynı işarette kart at, elini ilk bitiren turu alır. Uyan kartın yoksa ortadaki desteden çek.</p><p>+2 ve +4 yiyen kartları çeker, sırasını kaybeder. Tek kartın kalırken <b>UNO!</b> demezsen yakalanıp 2 kart çekersin.</p>')
  action('content','Masaya dön',close,'teal');return
 }
 if(s.mode==='party'){
  panel('preview','Alın Kartı','<div class="fan">'+['Pizza','Penguen','Astronot','Korsan','Şemsiye','Ejderha'].map(c=>'<img alt="'+c+'" src="'+wordTex(c).image.toDataURL()+'">').join('')+'</div><p>2-4 kişi oynanır. Herkesin alnına gizli bir karakter ya da nesne yapışır: seninkini herkes görür, sen göremezsin.</p><p>Sıra saat yönünde döner. Evet / hayır sorusu sor, yazarak ya da sesli. <b>Evet</b> alırsan bir daha sorarsın, <b>Hayır</b> alırsan sıra geçer. Bulunca <b>Bildim!</b> de ve yaz.</p>')
  action('content','Masaya dön',close,'teal');return
 }
 const deck=stage.deck
 panel('preview',modes[s.mode],'<p>'+(s.mode==='celebs'?'48 isimden her tur 24 kart seçilir. Her kategoriden altı kart gelir.':s.mode==='animals'?'24 hayvan kartı her tur yeniden karıştırılır.':'Bu masanın 24 özel kartı.')+(s.mode==='celebs'?' <a href="./fotograflar.html" target="_blank" rel="noopener">Fotoğraf kaynakları</a>':'')+'</p><div id="album"></div>')
 for(const i of ids){
  const card=document.createElement('img')
  card.alt=deck.names[i];card.title=card.alt;card.src=deck.images[i].image.toDataURL()
  $('album').append(card)
 }
 action('content','Masaya dön',close,'teal')
}
function drawParty(i,me){
 const b=s.pending,turn=s.turn===i,found=s.party.found,out=found.includes(i),name=k=>k===i?'Sen':s.people[k].name
 $('title').textContent=b?(b.i===i?'Cevap bekleniyor':s.people[b.i].name+': '+(b.text.length>44?b.text.slice(0,43)+'…':b.text)):turn&&me.sit?'Sıra sende, sen kimsin?':s.people[s.turn].name+' soruyor'
 const l=order(s),k=l.indexOf(s.turn);$('status').textContent=l.map((_,n)=>l[(k+n)%l.length]).map(j=>(found.includes(j)?'✓ ':'')+name(j)).join(' → ')
 if(['reply','result'].includes(modal)||['ask','guess'].includes(modal)&&!turn)close()
 if(!me.sit){const full=seated(s).length>3;$('hint').textContent='Ayakta izliyorsun  ·  '+(full?'Masa dolu':'Boş koltuk var, oturup katılabilirsin');if(!full)action('actions','Masaya otur',seat,'gold','home');action('extras','Oyuncular',players);return}
 if(b&&b.i!==i){for(const t of ['Evet','Hayır','Bilmiyorum'])action('actions',t,()=>send('reply',{text:t}),t==='Evet'?'teal':t==='Hayır'?'gold':'');$('hint').textContent=s.people[b.i].name+' · '+emoji(s.people[b.i].secret)+' '+s.people[b.i].secret}
 else if(b)action('actions','Vazgeç',()=>send('pass'))
 else if(turn){
  action('actions','Soru sor',()=>{
   panel('ask','Evet / hayır sorusu sor','<form class="flex" id="ownq"><input maxlength="115" id="q" placeholder="Canlı mıyım? Yenir miyim?" autocomplete="off"><button class="teal">Sor</button></form><p>Sesli konuşuyorsanız yazmadan da sorabilirsin.</p>')
   $('ownq').onsubmit=e=>{e.preventDefault();const text=clean($('q').value,115);if(text){close();send('ask',{text})}};action('content','Sesli sordum',()=>{close();send('ask',{text:''})},'gold');if(!touch)$('q').focus()
  },'teal','chat')
  action('actions','Bildim!',()=>{
   panel('guess','Sen kimsin?','<form class="flex" id="gu"><input maxlength="40" id="q" placeholder="Tahminini yaz" autocomplete="off"><button class="teal">Söyle</button></form><p>Yanlış bilirsen sıra geçer.</p>')
   $('gu').onsubmit=e=>{e.preventDefault();const text=clean($('q').value,40);if(text){close();send('guess',{text})}};if(!touch)$('q').focus()
  },'gold','search')
  action('actions','Pas',()=>send('pass'),'','skip')
 }else $('hint').textContent=out?'Bildin: '+me.secret+'!  ·  Diğerlerinin sorularını cevapla':'Alnındaki kartı arkadaşların görüyor'
 if(me.up)action('extras','Masaya dön',seat,'gold','home');else action('extras','Kalk',seat)
}
function resetPanel(){
 panel('reset','Bir şey takıldı mı?','<p>Kendini başa al: Yerinde sıkıştıysan kulübenin girişine dönersin, oyun bozulmaz.</p>'+(s.host===s.you?'<p>Her şeyi sıfırla: Oyun biter, puanlar, eşyalar ve herkes başlangıç yerine döner. Oda açık kalır.</p>':'<p>Oyunu tamamen sıfırlamayı odayı açan kişi yapabilir.</p>'))
 action('content','Beni başa al',()=>{close();send('unstick')},'teal')
 if(s.host===s.you)action('content','Her şeyi sıfırla',()=>{close();send('restart');notify('Her şey başa döndü.')},'gold')
}
function cinemaPanel(){
 const f=s.film
 panel('film','Orman Sineması',(f?'<p>'+esc(f.by)+' açtı.</p>':'')+'<form class="flex" id="fu"><input id="furl" maxlength="900" placeholder="YouTube ya da .mp4 linki yapıştır" autocomplete="off"><button class="teal">Aç</button></form><p>Sinemadaki herkes aynı anda izler. Bazı YouTube videoları başka sitede açılmaya kapalıdır, onlar burada oynamaz.</p>')
 $('fu').onsubmit=e=>{e.preventDefault();const url=$('furl').value.trim();if(!parseFilm(url)){notify('Bu link açılmıyor. YouTube ya da .mp4 / .webm linki yapıştır.');return}close();send('film',{url})}
 if(f){action('content',f.paused!=null?'Devam et':'Duraklat',()=>{close();send('film',{pause:f.paused==null})});action('content','Filmi kapat',()=>{close();send('film',{stop:true})})}
 if(!touch)$('furl').focus()
}
const clock=()=>{const n=Math.max(0,Math.ceil((s.hide.ends-(Date.now()+(s.skew||0)))/1000));return n>59?Math.floor(n/60)+':'+String(n%60).padStart(2,'0'):n}
function hideText(){ // saniye saniye yenilenir
 if(!running(s))return
 const h=s.hide,me=role(s,s.you),left=alive(s).length,who=s.people[h.seeker]?.name||'Ebe',sec=clock(),put=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t},blind=me==='seeker'&&h.stage==='hide'
 $('blind').hidden=!blind;if(blind)put('blindText','Gözlerin kapalı, saklanıyorlar… '+sec)
 if(s.phase==='done'){put('title',h.won?who+' herkesi buldu!':'Saklananlar kazandı!');put('status',(h.tired?who+' yoruldu  ·  ':'')+'Yeni tur '+sec);return}
 put('title',h.stage==='hide'?(me==='seeker'?'Ebe sensin':'Saklan! '+sec):me==='seeker'?'Bul onları! '+sec:me==='hider'?'Kıpırdama! '+sec:sec+'  ·  İzliyorsun')
 put('status',h.stage==='hide'?'Ebe: '+who:'Saklanan '+left+' / '+h.hiders.length+'  ·  ⚡ '+h.power)
}
function raceText(){
 if(!racing(s)||!stage)return
 const R=s.race,w=teamOf(s,s.you),ran=runs(s,s.you),left=Math.max(0,Math.ceil((R.t0-Date.now()-(s.skew||0))/1000)),end=Math.max(0,Math.ceil((R.ends-Date.now()-(s.skew||0))/1000)),put=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t}
 const score='Kırmızı '+R.scores[0]+' - '+R.scores[1]+' Mavi'
 if(R.stage==='end'){put('title',TEAMS[R.champ]+' takım kazandı!');put('status',score);put('hint',w<0?'':w===R.champ?'Tebrikler, ada sizin!':'Rövanş için Tekrar oyna düğmesine bas');return}
 if(R.stage==='point'){put('title','Sayı '+TEAMS[R.won]+' takımın!');put('status',score+'  ·  Sıradaki '+end);put('hint',R.late?'Süre doldu, önde olan aldı':'');return}
 const vs=R.run.map(t=>t.map(i=>s.people[i]?.name).join(' + ')).join('  -  ')
 if(R.stage==='ready'){put('title',left?String(left):'Koş!');put('status',score+'  ·  '+R.to+' olan kazanır');put('hint',vs+'  ·  Atış: '+games[R.game].n);return}
 put('title',score);put('status','Atış  '+sum(s,0)+' - '+sum(s,1)+'  /  '+need(s)+'  ·  '+Math.floor(end/60)+':'+String(end%60).padStart(2,'0'))
 const q=stage.race();if(!ran||!q){put('hint',vs+'  ·  İzliyorsun, sıra sana da gelecek');return}
 if(q.toss){put('hint',games[R.game].n+': '+games[R.game].tip+'  ·  '+(touch?'At’a':'Fareye')+' basılı tut, bırak');return}
 const S=stations[q.k];if(!S)return;let tip=S.tip
 if(q.k===7&&!q.rr.open[7])tip=q.rr.carry?'Torba sende, sarı halkalı sepete götür ('+q.rr.sacks+'/2)':q.rr.sacks?'Bir torba daha al (1/2)':S.tip
 if(q.k===4&&!q.rr.open[4]&&q.rr.seq.length)tip='Doğru! '+q.rr.seq.length+' / 3'
 if(q.k===2&&touch)tip='Eğil’e bas, ağın altından sürün'
 put('hint',q.no+' / '+q.of+'  '+S.n+': '+tip)
}
function drawRace(i,me){
 raceText();if(s.race.stage==='end')action('actions','Yeni maç',()=>send('again'),'gold','play')
 if(s.host===i)action('actions','Oyunu bitir',()=>send('lobby'),'','home')
 action('extras','Oyuncular',players);exitBtn()
}
function exitBtn(){action('extras','Çık',()=>send('out'))}
const waits=k=>active(s).filter(j=>{const p=s.people[j];if(p.sit||p.online===false)return false;return (j===s.you?stage.spot():stopAt(p.x,p.z))===k})
function gameList(){ // bütün oyunlar ve nerede oldukları
 panel('games','Oyunlar','<p>Bahçedeki halkalara yürüyebilir ya da buradan yanına gidebilirsin. Halkaya giren herkes oyunu başlatabilir.</p><div class="list" id="spots"></div>')
 const row=(e,n,t,fn)=>{const b=document.createElement('button');b.className='spot';b.innerHTML='<span>'+e+'</span><div><b>'+esc(n)+'</b><small>'+esc(t)+'</small></div>';b.onclick=()=>{close();sound(520);fn()};$('spots').append(b)}
 for(const [k,q] of Object.entries(stops)){const r=s.rooms?.[k];row(q.e,q.n,r?.length?r.join(', ')+' oynuyor, katılabilirsin':q.t,()=>send('goto',{k}))}
 row('🎲','Masa oyunları','Hayvanlar, Türk Ünlüler, Süper Kahraman, Alın Kartı, Uno',()=>send('goto',{k:'masa'}))
}
function openStop(k){
 if(file||!online){solo(k);return}
 if(local){home();transmit({type:'goto',k});return}
 send('station',{k})
}
function drawStop(k,i,me){ // halkanın içindeyken
 const q=stops[k],r=s.rooms?.[k],w=waits(k),names=w.map(j=>j===i?'Sen':s.people[j].name)
 if(k==='race'&&!r)raceLobby(me);else if(FUN[k]&&!r)funLobby(k)
 $('title').textContent=q.e+' '+q.n
 $('status').textContent=r?r.join(', ')+' oynuyor':'Halkada: '+names.join(', ')
 $('hint').textContent=r?'Oyun sürüyor, katılıp sıradaki elde oynayabilirsin':w.length>1?'Halkadaki herkes birlikte başlar':'Arkadaşların da halkaya girsin ya da botlarla başla'
 if(r)action('actions','Katıl',()=>openStop(k),'gold','play')
 else action('actions',w.length>1?'Başlat · '+w.length+' kişi':'Botla başlat',()=>openStop(k),w.length>1?'gold':'teal','play')
 action('actions','Oyunlar',gameList);action('extras','Kurallar',()=>preview(k))
}
let spotKey='';setInterval(()=>{if(!s||!stage||s.sid)return;const k=stage.spot(),n=k+'|'+(stops[k]?waits(k):'');if(n!==spotKey){spotKey=n;draw()}},200)
function raceLobby(me){
 const {fmt,to}=setOf(s),t=me.team;$('hint').textContent=fmt===1?'1’e 1, '+to+' sayı alan kazanır. Eksik yere bot koşar':'2’ye 2, '+to+' sayı alan kazanır. Eksik yere bot koşar'
 action('actions','Takım: '+(TEAMS[t]||'Fark etmez'),()=>send('team',{team:t===0?1:t===1?null:0}),t===0?'red':t===1?'blue':'')
 {action('actions',fmt===1?'1’e 1':'2’ye 2',()=>send('raceset',{fmt:3-fmt,to}));action('actions',to+' sayı',()=>send('raceset',{fmt,to:to===3?5:to===5?10:3}))}
}
function drawHide(i,me){
 const part=role(s,i),h=s.hide;hideText()
 if(s.phase==='done'){$('hint').textContent=active(s).filter(k=>k===h.seeker||h.hiders.includes(k)).map(k=>s.people[k].name+' '+s.people[k].score).join('  ·  ');if(s.host===i)action('actions','Oyunu bitir',()=>send('lobby'))}
 else if(part==='hider'){$('hint').textContent=touch?'Eşyaya bak, Dönüş’e bas. Sonra kıpırdama':'E dönüş  ·  Q ıslık  ·  Shift koş  ·  Boşluk zıpla  ·  Durunca yönün sabit kalır';if(h.stage==='seek')action('actions','Islık çal',()=>send('whistle'),'gold','',(me.whistles||0)>2)}
 else if(part==='seeker')$('hint').textContent=h.stage==='seek'?'Yanlış eşya -6 enerji  ·  Bulunca +20':''
 else $('hint').textContent='Sıradaki tur başlayınca oyuna katılırsın, şimdilik gez ve izle'
 action('extras','Oyuncular',players);exitBtn()
}
function funText(){
 if(!funOn(s)||!stage)return
 const F=s.fun,i=s.you,nm=k=>k===i?'Sen':s.people[k]?.name||'Biri',sec=t=>Math.max(0,Math.ceil((t-Date.now()-(s.skew||0))/1000)),put=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t}
 const who=active(s).sort((a,b)=>s.people[b].score-s.people[a].score),score=who.slice(0,6).map(k=>nm(k)+' '+s.people[k].score).join('  ·  ')
 const draws=F.k==='draw',mine=draws&&F.by===i,got=draws&&F.found.includes(i)
 const feed=draws&&F.stage==='draw'?s.log.slice(-5).map(l=>'<div><b>'+esc(l.name)+'</b> '+esc(l.text)+'</div>').join(''):'';if($('feed').dataset.k!==feed){$('feed').dataset.k=feed;$('feed').innerHTML=feed}
 $('tell').hidden=!(draws&&F.stage==='draw'&&!mine&&!got&&$('panel').hidden);$('paint').hidden=!(mine&&F.stage==='draw'&&$('panel').hidden)
 if(F.stage==='end'){put('title',F.win===i?'Kazandın!':nm(F.win)+' kazandı!');put('status',score);put('hint','');return}
 if(draws){
  if(F.stage==='pick'){put('title',mine?'Ne çizeceksin?':nm(F.by)+' kelime seçiyor');put('status',score);put('hint',mine?(touch?'Bir kelimeye dokun':'1, 2, 3 ile seç')+'  ·  '+sec(F.ends):'Tur '+F.lap+' / '+F.of);return}
  if(F.stage==='show'){put('title','Kelime: '+F.word.toLocaleUpperCase('tr'));put('status',score);put('hint',F.found.length?F.found.map(nm).join(', ')+' bildi':'Kimse bilemedi');return}
  if(F.stage!=='draw')return
  put('title',(mine||got?F.word?.toLocaleUpperCase('tr'):F.mask)+'   '+sec(F.ends));put('status',mine?'Bilen: '+F.found.length:got?'Bildin! '+nm(F.by)+' çiziyor':nm(F.by)+' çiziyor  ·  '+[...F.mask].filter(c=>c!==' ').length+' harf');put('hint','');return
 }
 const live=inGame(s,i),left=F.alive.length
 if(F.stage==='point'){put('title',F.won<0?'Kimse kalmadı':F.won===i?'Sayı senin!':'Sayı: '+nm(F.won));put('status',score);put('hint','Yeni el '+sec(F.ends));return}
 if(F.stage==='ready'){put('title',sec(F.t0)?String(sec(F.t0)):'Başla!');put('status',F.k==='bomb'?(F.by===i?'Bomba sende başlıyor':'Bomba: '+nm(F.by)):F.to+' sayı alan kazanır');put('hint',F.k==='bomb'?(F.by===i?'Birine yaklaş, tokat at':'Shift ile kaç'):(touch?'İt':'Tıkla ya da E')+' ile it, suya düşme');return}
 if(F.k==='bomb'){put('title',F.stage==='boom'?'BOOM!':F.by===i?'BOMBA SENDE!':nm(F.by)+' bombayı taşıyor');put('status','Kalan '+left+'  ·  '+score);put('hint',!live?'Patladın, yeni eli bekle':F.stage==='boom'?'Yeni bomba geliyor, dağılın':F.by===i?(touch?'Yaklaş, Ver’e bas':'Yaklaş, tıkla ya da E ile geçir'):'Shift ile kaç');return}
 put('title',live?'İt gitsin!':'Suya düştün');put('status','Kalan '+left+'  ·  '+score);put('hint',live?'Buz küçülüyor, ortada kal':'Yeni eli bekle')
}
function drawFun(i){
 const F=s.fun;funText()
 if(F.k==='draw'&&F.stage==='pick'&&F.by===i)F.words.forEach((q,k)=>action('actions',q,()=>send('word',{id:k}),'gold'))
 if(F.k==='draw'&&F.stage==='draw'&&F.by===i)action('actions','Bu turu geç',()=>send('skipword'))
 if(F.stage==='end')action('actions','Tekrar oyna',()=>send('again'),'gold','play')
 if(F.stage==='end'&&s.host===i)action('actions','Oyunu bitir',()=>send('lobby'),'','home')
 action('extras','Oyuncular',players);exitBtn()
}
function funLobby(k){
 const q=funSet(s),d=k==='draw'
 action('actions',d?q.laps+' tur':q.to+' sayı',()=>send('funset',d?{...q,laps:q.laps%3+1}:{...q,to:q.to===3?5:q.to===5?7:3}))
}
const funIo={move:i=>{const p=local.people[i],q=s.people[i];if(p&&q){for(const k of ['x','z','yaw','walk','run'])q[k]=p[k]}},hit:(i,j)=>play(local,i,{type:'slap',id:j,part:1},effect),all:m=>stage.pen(m)}
setInterval(()=>{if(local&&kind(local)&&tickFun(local,funIo))receive(view(local,0))},100)
function inkOut(m){if(local)pen(local,0,m,()=>{});else if(live)transmit(m)}
setInterval(()=>{if(s&&stage){hideText();raceText();funText()}},150)
setInterval(()=>{if(local&&(tickHide(local)||tickRace(local,enter)))receive(view(local,0))},500)
function drawUno(i,me){
 const u=s.uno,turn=s.turn===i,other=s.people[s.turn],open=u.open!=null&&u.open!==i?s.people[u.open]:null
 $('title').textContent=turn&&me.sit?(u.drawn!=null?'Çektiğini oyna ya da pas geç':u.hand.some(c=>playable(u,c))?'Sıra sende':'Uyan kart yok, desteden çek'):other.name+' oynuyor'
 $('status').textContent=dots[u.color]+' '+colorNames[u.color]+'  ·  '+queue(s).map(k=>(k===i?'Sen':s.people[k].name)+' '+u.counts[k]).join(' → ')
 if(['reply','guess','ask','result'].includes(modal)||modal==='color'&&!turn)close()
 if(!me.sit){
  const full=seated(s).length>3;$('hint').textContent='Ayakta izliyorsun  ·  '+(full?'Masa dolu':'Boş koltuk var, oturup katılabilirsin')
  if(!full)action('actions','Masaya otur',seat,'gold','home')
  action('extras','Oyuncular',players);return
 }
 if(me.up)$('hint').textContent='Elin masada duruyor  ·  Dönmek için Masaya dön'
 if(u.drawn!=null)action('actions','Pas',()=>send('pass'),'','skip',!turn);else action('actions','Kart çek',()=>send('draw'),'teal','book',!turn)
 action('actions','UNO!',()=>send('uno'),'gold','',u.said[i]||!(u.hand.length===1||turn&&u.hand.length===2))
 if(open)action('actions',open.name+' UNO demedi!',()=>send('catch'),'gold')
 if(me.up)action('extras','Masaya dön',seat,'gold','home');else action('extras','Kalk',seat)
}
function unoPick(k){
 const u=s.uno;if(!u||s.turn!==s.you){notify('Şu an sıra sende değil.');return}
 if(k===24){if(u.drawn!=null)notify('Çektiğin kartı oyna veya pas geç.');else{sound(300);send('draw')}return}
 const id=slots(u).get(k);if(id==null)return
 if(!playable(u,id)){sound(170);notify(u.drawn!=null?'Yalnızca çektiğin kartı oynayabilirsin.':'Bu kart uymuyor.');return}
 if(face(id)[0]<4){send('card',{id});return}
 panel('color','Hangi renk?','<div class="flex colors" id="answers"></div>')
 colorNames.forEach((n,c)=>action('answers',n,()=>{close();send('card',{id,color:c})},'c'+c))
}
function unoBot(){
 const g=local,run=a=>{try{apply(local,1,{...a,step:local.step})}catch{return};receive(view(local,0));if(a.type!=='uno')bot()}
 const go=(ms,fn)=>{botTimer=setTimeout(()=>{if(local===g&&g.phase==='play')fn()},ms)},u=g.uno
 if(g.turn===1)go(u.drawn!=null?750:1300+Math.random()*900,()=>{if(u.hands[1].length===2&&!u.said[1]&&Math.random()<.8)run({type:'uno'});run(botMove(g,1))})
 else if(u.open===0)go(2600,()=>run({type:'catch'}))
}
function draw(){
 const i=s.you,me=s.people[i],list=active(s),host=s.host===i,alone=list.length===1,turn=s.turn===i&&!s.pending,other=s.people[s.turn],lobby=s.phase==='lobby',sitting=seated(s),full=sitting.length>3
 if(!turn||lobby||s.phase==='done')guessing=false
 const spot=s.sid?'':stage.spot();$('modebar').hidden=!lobby||!!s.sid||spot!=='masa'
 if(!running(s))$('blind').hidden=true
 if(racing(s))$('turn').hidden=true
 const fun=kind(s);for(const k of Object.keys(FUN))$('app').classList.toggle(k,fun===k);$('app').classList.toggle('painting',fun==='draw'&&s.fun.by===i&&s.fun.stage==='draw')
 if(!fun){$('tell').hidden=$('paint').hidden=true;$('feed').innerHTML='';$('feed').dataset.k=''}
 $('slap').textContent=!running(s)?'Tokat':role(s,i)==='seeker'?'Patlat':'Dönüş';$('kiss').textContent=running(s)?'Islık':'Öp';$('kiss').style.visibility=running(s)&&role(s,i)!=='hider'?'hidden':''
 if(racing(s)){$('slap').textContent='At';$('kiss').style.visibility='hidden'}
 if(fun){$('slap').textContent=fun==='sumo'?'İt':'Ver';$('kiss').style.visibility='hidden'}
 $('app').classList.toggle('uno',s.mode==='uno'&&!lobby)
 for(const k of TABLE){
  const selected=(s.mode||'animals')===k
  $(k).disabled=!(host||me.sit);$(k).classList.toggle('selected',selected)
  $(k).setAttribute('aria-pressed',String(selected))
  $(k).title=host||me.sit?modes[k]:'Seçmek için masaya otur'
 }
 $('club').innerHTML=icon('paw')+(lobby||!me.sit?list.length+' kişi':s.round+'. Tur  ·  '+me.score+' puan')
 $('invite').innerHTML=icon('user')+'Davet et'
 $('chat').innerHTML=icon('chat')+'<span>Sohbet</span>'
 $('book').innerHTML=icon('book');$('wave').innerHTML=icon('wave');$('sound').innerHTML=icon(audio?'audio':'mute');$('screen').innerHTML=icon('screen')
 $('actions').replaceChildren();$('extras').replaceChildren();$('hint').textContent=''
 if(stops[spot]){drawStop(spot,i,me);if(['reply','guess','ask','result'].includes(modal))close();return}
 if(!s.sid&&!me.sit)action('actions','Oyunlar',gameList,lobby?'gold':'','search')
 if(lobby){
  $('title').textContent='Orman Kulübesi'
  $('status').textContent=alone?(file?'Tek kişilik oyun':live?'Lobin açık':'Bağlanıyor…'):'Masada '+sitting.length+' / 4'+(list.length>sitting.length?'  ·  Ayakta '+(list.length-sitting.length):'')
  if(!me.sit)$('hint').textContent=touch?'Sol çubukla yürü • Sürükleyerek etrafa bak':'R otur  ·  Shift koş  ·  Boşluk zıpla  ·  C eğil  ·  E tokat  ·  Q öp  ·  G hareket  ·  V kamera  ·  M market'
  if(spot!=='masa'&&!me.sit)$('hint').textContent='Oyunlar bahçede ve masada  ·  1 ile listeyi aç  ·  '+(touch?'Sol çubukla yürü':'WASD yürü, Shift koş')
  if((spot==='masa')&&(!me.sit||!alone))action('actions',me.sit?'Kalk':full?'Masa dolu':'Masaya otur',seat,me.sit?'':'gold','home',!me.sit&&full)
  if(alone&&s.mode==='party')$('hint').textContent='Alın Kartı 2-4 kişiyle oynanır, arkadaşlarını davet et'
  if(alone&&spot==='masa'&&s.mode!=='party')action('actions','Botla oyna',()=>solo(),'teal','play')
  else if((host||me.sit)&&spot==='masa'&&sitting.length>1)action('actions','Oyunu başlat',()=>send('start'),'gold','play')
  if(alone&&me.sit)action('extras','Kalk',seat)
  else action('extras','Oyuncular',players)
  if(['reply','guess','ask','result'].includes(modal))close()
 }else if(running(s)){drawHide(i,me)
 }else if(racing(s)){drawRace(i,me)
 }else if(funOn(s)){drawFun(i)
 }else if(s.phase==='play'&&s.mode==='uno'){drawUno(i,me)
 }else if(s.phase==='play'&&s.mode==='party'){drawParty(i,me)
 }else if(s.phase==='play'){
  const answering=s.pending?.to===i
  $('title').textContent=guessing?(s.mode==='celebs'?'Hangi ünlüsün?':s.mode&&s.mode!=='animals'?'Hangi karaktersin?':'Hangi hayvansın?'):s.pending?(answering?'Sana bir soru var':s.people[s.pending.to].name+' yanıtlıyor'):turn?'Sıra sende':other.name+' düşünüyor'
  let recent=s.history.at(-1)
  let status=guessing?'Tahmin etmek için bir karta dokun':s.pending?s.pending.text:recent?recent.text+' '+(recent.reply||''):turn?'Soru sor veya tahmin et':me.sit?'Kartlarına dokunarak ele':'Soru bekleniyor'
  $('status').textContent=status.length>56?status.slice(0,55)+'…':status
  if(!me.sit){
   $('hint').textContent='Ayakta izliyorsun  ·  '+(full?'Masa dolu, R ile koltuklara oturabilirsin':'Boş koltuk var, oturup katılabilirsin')
   if(!full)action('actions','Masaya otur',seat,'gold','home')
   action('extras','Oyuncular',players)
   if(['reply','guess','ask','result'].includes(modal))close()
   return
  }
  if(me.up)$('hint').textContent='Elin masada duruyor  ·  Dönmek için Masaya dön'
  action('actions','Pas',()=>send('pass'),'','skip',!turn)
  action('actions','Soru sor',ask,'teal','chat',!turn)
  action('actions',guessing?'Vazgeç':'Tahmin et',()=>{guessing=!guessing;draw()},'gold','search',!turn)
  if(me.up)action('extras','Masaya dön',seat,'gold','home');else{if(touch)action('extras','Kalk',seat)}
  action('extras','Geri al',()=>send('flip',{id:me.closed.at(-1),down:false}),'','undo',!me.closed.length)
  if(!s.pending&&modal==='reply')close()
  if(answering&&modal!=='reply')reply()
 }else{
  $('title').textContent='Tur bitti';$('status').textContent=''
  if(!me.sit){
   $('title').textContent=s.people[s.winner]?.name+' kazandı!';$('status').textContent='Sıradaki tur bekleniyor'
   action('actions',full?'Masa dolu':'Masaya otur',seat,'gold','home',full);action('extras','Oyuncular',players);return
  }
  result()
 }
}
const known=new Set()
function receive(g,force=false){
 if(!g.sid)preferred=g.mode||'animals'
 const old=s,moved=!!old&&(old.sid||'')!==(g.sid||'');if(moved){force=true;close();guessing=false}s=g;s.skew=(g.now||Date.now())-Date.now()
 const i=s.you
 if(old&&!force){
  if(old.seq!==s.seq&&s.log.length){
   const a=s.log.at(-1)
   if(modal==='chat')updateChat()
   else notify(a.name+' · '+a.text)
  }
  if(s.step!==old.step&&s.turn===i)sound(638)
  const r=s.history.at(-1)
  if(r&&(r.n??s.history.length)!==(old.history.at(-1)?.n??old.history.length)&&!(s.mode==='uno'&&r.i===i&&!r.text.includes('unuttu'))){
   notify(s.people[r.i]?.name+' · '+r.text+' '+(r.reply||''),3400)
  }
  if(old.phase!==s.phase&&s.phase==='play')close()
  for(let j of active(s)){
   if(old.people[j]&&old.people[j].closed.length!==s.people[j].closed.length)sound(j===i?318:200,s.people[j].closed.length>old.people[j].closed.length)
   if(!old.people[j]&&j!==i&&!s.people[j].bot&&!known.has(j+s.people[j].name))notify(s.people[j].name+' katıldı!')
   known.add(j+s.people[j].name)
  }
 }
 stage.sync(g,force);draw()
 if(s.race&&old?.race&&!force)for(const e of s.race.evs||[])if(e.n>(old.race.evn||0))stage.event(e)
 if(s.fun&&old?.fun&&!force)for(const e of s.fun.evs||[])if(e.n>(old.fun.evn||0))stage.event(e)
 if(s.hide?.ev&&old?.hide&&s.hide.ev.n!==old.hide.ev?.n&&!force)stage.event(s.hide.ev)
 if(modal==='preview'&&old?.mode!==s.mode)close()
 if(modal==='players')players()
 if(modal==='invite')invitation()
}
function transmit(data){if(ws?.readyState===1)ws.send(JSON.stringify(data))}
function send(type,data={}){
 const a={type,step:s.step,...data}
 if(local){
  if(type==='out')return home()
  try{
   apply(local,0,a)
   if(type==='lobby'||type==='restart')return home()
   receive(view(local,0))
   if(['ask','reply','guess','pass','ready','card','draw','uno','catch','sit'].includes(type))bot()
  }catch(e){notify(e.message)}
 }else if(live)transmit(a)
 else notify('Bağlantı yeniden kuruluyor…')
}
function seat(){sound();send('sit')}
function rest(){ // R: koltuktan kalk, yakındaki koltuğa ya da masaya otur
 const me=s.people[s.you];if(me.rest>=0&&!(me.sit&&!me.up)){sound();act('rest',{id:-1});return}
 const k=stage.near();if(k>=0){sound();act('rest',{id:k})}else seat()
}
function act(type,data){ // tokat, eşya alma ve fırlatma
 if(local){upgrade(local);play(local,0,{type,...data},effect)}else if(live)transmit({type,...data})
}
function effect(a){
 for(const g of [s,local,online])if(g&&(g===s||(local?g===local:g===online))){g.items=a.items;g.tips=a.tips;g.people.forEach((p,i)=>{if(p){p.hurt=a.hurt[i];p.rest=a.rest[i];p.hoops=a.hoops[i];p.darts=a.darts[i];p.goals=a.goals[i];p.face=a.face[i];p.marks=a.marks[i];p.hold=a.hold[i];const q=a.tab[i];if(q)[p.sit,p.up,p.seat]=q}});g.moved=a.moved;g.cage=a.cage}
 applyMoved(a.moved);applyCage(a.cage)
 if(a.kind==='rest'&&a.from===s.you||a.kind==='wand'){stage.sync(s);draw()}
 if(a.win)setTimeout(()=>notify((s.people[a.from]?.name||'')+' · '+(a.win.game==='goals'?'GOL! +':a.win.game==='hoops'?'Basket! +':'Dart: ')+a.win.n+'  (toplam '+a.win.total+')',3000),a.win.game==='hoops'?900:350)
 stage.fx(a)
}
setInterval(()=>{alonePlay.on=!!local;if(local)tidy(local,effect)},1000)
function motion(a){
 if(local)moving(local,0,a)
 else if(live)transmit(a)
}
function home(){
 clearTimeout(botTimer);clearTimeout(foldTimer);close();guessing=false
 if(online){local=null;receive(online,true)}
 else{local=roomState(preferred==='custom'?'animals':preferred);enter(local,name);local.people[0].look=myLook;receive(view(local,0),true)}
}
function solo(k){
 clearTimeout(botTimer);clearTimeout(foldTimer);local=k?Object.assign(roomState('animals'),{mode:k}):Object.assign(roomState(preferred),s.mode!=='animals'?{names:s.names,qs:s.qs}:{});enter(local,name);local.people[0].look=myLook
 if(k)local.sid=k
 if(local.mode==='race'){local.raceSet=s.raceSet;local.people[0].team=s.people[s.you].team;apply(local,0,{type:'start'});close();sound();receive(view(local,0),true);return}
 if(FUN[local.mode]){local.funSet=s.funSet;enter(local,'Fındık',true);if(local.mode!=='draw'){enter(local,'Ceviz',true);enter(local,'Kestane',true)}apply(local,0,{type:'start'});close();sound();receive(view(local,0),true);return}
 enter(local,'Fındık',true)
 if(local.mode==='hide'){enter(local,'Ceviz',true);enter(local,'Kestane',true);apply(local,0,{type:'start'});close();sound();receive(view(local,0),true);return}
 apply(local,0,{type:'sit'});apply(local,0,{type:'start'})
 local.people[0].score=0;close();sound();receive(view(local,0))
}
function bot(){
 clearTimeout(botTimer)
 if(!local||local.phase!=='play')return
 if(local.mode==='hide'||local.mode==='race'||FUN[local.mode])return
 if(local.mode==='uno'){unoBot();return}
 const current=local
 const wait=(ms,fn)=>{botTimer=setTimeout(()=>{if(local===current&&local.phase==='play')fn()},ms)}
 const run=(type,a={})=>{apply(local,1,{type,step:local.step,...a});receive(view(local,0))}
 if(local.pending?.to===1){
  wait(960,()=>{run('reply',{text:answer(local.pending.q,local.people[0].secret,local)});bot()})
 }else if(local.turn===1&&!local.pending){
  const qs=questionsFor(local)
  let pool=ids.slice()
  for(const h of local.history.filter(h=>h.i===1)){
   if(h.q!=null&&h.reply!=='Bilmiyorum')pool=pool.filter(id=>answer(h.q,id,local)===h.reply)
   if(h.guess!=null)pool=pool.filter(id=>id!==h.guess)
  }
  if(!pool.length)pool=ids.filter(id=>!local.history.some(h=>h.i===1&&h.guess===id))
  clearTimeout(foldTimer)
  const remaining=ids.filter(id=>!pool.includes(id)&&!local.people[1].closed.includes(id))
  function fold(){
   if(current!==local||local.phase!=='play'||!remaining.length)return
   let id=remaining.shift();local.people[1].hover=id;local.people[1].yaw=(id%8-3.5)*.18;run('flip',{id,down:true})
   local.people[1].hover=-1
   foldTimer=setTimeout(fold,145)
  }
  fold()
  wait(3250,()=>{
   let options=qs.map((q,id)=>({id,score:Math.abs(pool.filter(x=>q.includes(x)).length-pool.length/2)})).filter(q=>!local.history.some(h=>h.i===1&&h.q===q.id)).sort((a,b)=>a.score-b.score)
   local.people[1].yaw=0
   if(pool.length<=1||!options.length||options[0].score>=pool.length/2){run('guess',{id:pool[0]});return}
   run('ask',{id:options[0].id})
  })
 }
}
function pick(id){
 if(s.mode==='uno'){unoPick(id);return}
 const down=s.people[s.you].closed.includes(id)
 if(!guessing||down){send('flip',{id,down:!down});return}
 panel('guess','Kartın bu mu?',showFace(id)+'<p>Yanlış tahminde sıra diğer oyuncuya geçer.</p>')
 action('content','Tahmin et',()=>{close();guessing=false;send('guess',{id})},'gold')
}
function ask(){
 guessing=false;draw()
 const qs=questionsFor(s)
 const used=new Set(s.history.filter(h=>h.i===s.you).map(h=>h.q))
 panel('ask','Bir soru sor',(local?'<p>Fındık için bir soru seç.</p>':'<form class="flex" id="ownq"><input maxlength="115" required id="q" placeholder="Kendi sorunu yaz…" autocomplete="off"><button class="teal">Sor</button></form>')+'<div id="qs" class="list"></div>')
 for(let [id,q] of qs.entries())action('qs',q[0]+(used.has(id)?' ✓':''),()=>{close();send('ask',{id})})
 if($('ownq'))$('ownq').onsubmit=e=>{e.preventDefault();let text=clean($('q').value,115);if(text){close();send('ask',{text})}}
}
function reply(){
 const b=s.pending
 panel('reply',esc(s.people[b.i].name)+' soruyor','<p>'+esc(b.text)+'</p>'+showFace(s.people[b.i].secret)+'<div class="flex" id="answers"></div>',true)
 for(const text of ['Evet','Hayır','Bilmiyorum'])action('answers',text,()=>{close();send('reply',{text})},text==='Evet'?'teal':'')
}
function result(){
 let win=s.people[s.winner],end=s.mode!=='party'&&win.score>=2,me=s.people[s.you]
 panel('result',s.mode==='party'?esc(win.name)+' ilk bildi!':s.winner===s.you?(end?'Maçı kazandın!':'Turu kazandın!'):esc(win.name)+' kazandı!',(me.secret==null?'':showFace(me.secret))+'<p>'+seated(s).map(i=>esc(s.people[i].name)+' '+s.people[i].score).join(' · ')+'</p>',true)
 action('content',me.ready?'Diğerleri bekleniyor…':end?'Rövanş':'Sıradaki tur',()=>send('ready'),'teal','',me.ready)
 if(s.people[s.you].sit)action('content','Oyunu bitir',()=>send('lobby'))
 else action('content','Odadan ayrıl',exitRoom)
}
function saveName(v){
 name=clean(v)||'Misafir';try{localStorage.setItem('orman-name',name)}catch{}
}
function useOwn(){close();if(!setDeck(ozel.deal()))notify('Oda hazırlanıyor, birazdan tekrar dene.')}
function ownCards(){
 panel('own','Süper Kahraman kartları','<p>Bilgisayarından en az 24 resim seç. Dosyanın adı kartın adı olur. Klasörü açıp Ctrl+A ile hepsini seçebilirsin.</p><input type="file" id="files" multiple accept="image/*,.txt"><p id="fileState">'+(ozel.pool?ozel.pool.cards.length+' kartın hazır.':'')+'</p><p>Resimler siteye yüklenmez, yalnızca bu odadaki arkadaşlarına gider.</p>')
 if(ozel.pool)action('content','Yeni 24 kart dağıt',useOwn,'gold')
 $('files').onchange=async e=>{
  $('fileState').textContent='Kartlar hazırlanıyor…'
  try{await ozel.read(e.target.files);useOwn()}catch(x){if($('fileState'))$('fileState').textContent=x.message}
 }
}
let myLook=null;try{myLook=cleanLook(JSON.parse(localStorage.getItem('orman-kiyafet')))}catch{}
function wear(l){myLook=cleanLook(l);try{localStorage.setItem('orman-kiyafet',JSON.stringify(myLook))}catch{}send('look',{look:myLook});if(local&&online)transmit({type:'look',look:myLook})}
function market(){
 if(stage.table){notify('Kıyafet değiştirmek için önce masadan kalk (R).');return}
 const l=myLook||defaultLook(s.you)
 panel('market','Kıyafet Marketi',shop.map(([k,t,list])=>'<div class="shelf"><b>'+t+'</b><div>'+list.map((v,i)=>'<button data-k="'+k+'" data-i="'+i+'" class="'+(v[0]==='#'?'swatch':'')+(l[k]===i?' on':'')+'"'+(v[0]==='#'?' style="background:'+v+'" aria-label="Renk '+(i+1)+'"':'')+'>'+(v[0]==='#'?'':v)+'</button>').join('')+'</div></div>').join(''))
 $('panel').classList.add('side');stage.mirror(true)
 const mark=()=>document.querySelectorAll('.shelf button').forEach(b=>b.classList.toggle('on',(myLook||l)[b.dataset.k]===+b.dataset.i))
 document.querySelectorAll('.shelf button').forEach(b=>b.onclick=()=>{sound(520);wear({...(myLook||l),[b.dataset.k]:+b.dataset.i});mark()})
 action('content','Rastgele giydir',()=>{sound(660);wear(randomLook());mark()},'gold')
 action('content','Tamam',close,'teal')
}
function players(){
 const animals=namesFor(s)
 panel('players','Kulübedekiler',active(s).map(i=>{
  let p=s.people[i]
  return '<div class="row"><span><i style="background:'+colors[i%colors.length]+'"></i>'+esc(p.name)+(s.you===i?' (sen)':'')+'</span><small>'+(!p.online?'Bağlantı yok':funOn(s)?(s.fun.k==='draw'?s.fun.by===i?'Çiziyor · ':'':inGame(s,i)?'Oyunda · ':'İzliyor · ')+p.score+' puan':racing(s)?(teamOf(s,i)<0?'İzliyor':TEAMS[teamOf(s,i)]+(runs(s,i)?' · koşuyor':''))+' · '+p.score+' sayı':running(s)?({seeker:'Ebe',hider:'Saklanıyor',ghost:s.hide.found.includes(i)?'Bulundu':'İzliyor'})[role(s,i)]+' · '+p.score+' puan':s.phase==='lobby'?(p.sit?'Masada':'Geziyor'):!p.sit?'Ayakta izliyor':s.uno?.counts[i]!=null?s.uno.counts[i]+' kart · '+p.score+' puan':typeof p.secret==='string'?p.secret+' · '+p.score+' puan':animals[p.secret]?animals[p.secret]+' · '+p.score+' puan':p.score+' puan')+'</small></div>'
 }).join('')+'<form class="flex" id="rename"><input id="nick" maxlength="16" aria-label="Adın" value="'+esc(name)+'"><button>Kaydet</button></form>')
 $('rename').onsubmit=e=>{e.preventDefault();saveName($('nick').value);close();send('name',{name});if(local&&online)transmit({type:'name',name})}
 action('content','Kıyafet marketi',market,'gold');action('content','Sinemada video aç',cinemaPanel)
 if(s.host===s.you){
  for(const i of active(s))if(!s.people[i].online)action('content',s.people[i].name+' oyuncusunu çıkar',()=>send('boot',{id:i}))
 }
 if(s.phase!=='lobby'&&(s.host===s.you||!s.sid&&s.people[s.you].sit))action('content','Oyunu bitir',()=>{close();send('lobby')})
 if(!file&&!local)action('content','Odadan ayrıl',exitRoom)
}
function exitRoom(){manual=true;if(!closeRoom())transmit({type:'leave'});setTimeout(()=>location.replace(location.pathname),350)}
function updateChat(){
 const el=$('logs')
 el.innerHTML=s.log.map(l=>'<div><small>'+esc(l.name)+'</small><br>'+esc(l.text)+'</div>').join('')||'<p>Henüz mesaj yok.</p>'
 el.scrollTop=el.scrollHeight
}
function chat(){
 panel('chat','Sohbet','<div class="list" id="logs"></div><form class="flex" id="talk"><input id="messageText" maxlength="120" placeholder="Mesaj yaz…" required autocomplete="off"><button class="teal">Gönder</button></form>')
 updateChat();$('messageText').focus()
 $('talk').onsubmit=e=>{e.preventDefault();send('chat',{text:$('messageText').value});$('messageText').value=''}
}
function invitation(){
 if(file){
  panel('invite','Online lobi','<p>Tek başına oynuyorsun. Arkadaşlarını davet etmek için oyunu GitHub Pages üzerinden aç.</p>');return
 }
 const link=url&&code?url+'/?oda='+code:''
 panel('invite','Arkadaşlarını çağır',link?'<p>Masada dört kişi oynar, diğerleri ayakta gezip izler.</p><input readonly id="link" value="'+esc(link)+'"><button id="copy" class="gold">Davet bağlantısını kopyala</button><p>Odayı açan kişinin sekmesi açık kaldığı sürece geçerli. Yalnızca arkadaşlarınla paylaş.</p>':'<p>Davet bağlantısı hazırlanıyor, birkaç saniye bekle. Gelmezse internetini kontrol et.</p>')
 if(!link)return
 $('link').onfocus=()=>$('link').select()
 $('copy').onclick=async()=>{
  let ok=false
  try{await navigator.clipboard.writeText(link);ok=true}catch{$('link').select();try{ok=document.execCommand('copy')}catch{}}
  if($('copy'))$('copy').textContent=ok?'Kopyalandı!':'Bağlantıyı elle kopyala'
 }
}

function connect(){
 if(manual)return
 ws=link(code)
 ws.onwait=()=>{const t='Kulübe şu an bulunamadı. Davet eden kişinin sekmesi açık olsun, tekrar deneniyor…';if(joinPending&&$('enter')){let q=$('wait');if(!q){q=document.createElement('p');q.id='wait';$('content').append(q)}q.textContent=t}else notify(t)}
 ws.onopen=()=>transmit({type:'join',code,token,name})
 ws.onmessage=e=>{
  let a=JSON.parse(e.data)
  if(a.type==='ping')return
  if(a.type==='deck'){if(Number.isInteger(a.i)&&a.i>=0&&a.i<24&&ozel.goodPic(a.pic))stage.deck.picture(a.i,a.pic);return}
  if(a.type==='pen'){if(!local&&online)stage.pen(a);return}
  if(a.type==='ink'){if(!local&&online)stage.ink(a);return}
  if(a.type==='fx'){if(!local&&online)effect(a);return}
  if(a.type==='gone'){manual=true;ws.close();panel('error','Kulübe kapandı','<p>Davet eden kişi odadan ayrıldı.</p>',true);action('content','Yeni lobi aç',()=>location.replace(location.pathname));return}
  if(a.type==='error'){
   if(!live){
    manual=true;ws.close()
    panel('error','Lobiye girilemedi','<p>'+esc(a.text)+'</p>',true)
    action('content','Yeni lobi aç',()=>location.replace(location.pathname))
   }else notify(a.text)
   return
  }
  if(a.type==='hello'){
   live=true;code=a.code;token=a.token;url=a.invite
   try{sessionStorage.setItem('orman-'+code,token);history.replaceState(null,'','?oda='+code)}catch{}
   if(joinPending){close();joinPending=false}
   if(myLook)transmit({type:'look',look:myLook})
  }
  if(a.type==='state'){
   const first=!online,changed=url!==a.invite
   url=a.invite;online=a.game
   if(local?.people[1]?.bot&&active(online).length===1){if(changed&&modal==='invite')invitation();return}
   if(local?.people[1]?.bot){close();notify('Arkadaşın geldi! Lobiye dönüldü.')}
   clearTimeout(botTimer);clearTimeout(foldTimer);local=null
   receive(online,first)
   if(fresh){fresh=false;if(ozel.pool&&online.phase==='lobby'&&!['uno','celebs'].includes(online.mode))setTimeout(()=>setDeck(ozel.deal()))}
  }
  if(a.type==='move'&&!local&&online?.people[a.index])Object.assign(online.people[a.index],a)
 }
 ws.onclose=e=>{
  live=false
  if(manual)return
  if(e.code===4001){manual=true;panel('other','Oturum taşındı','<p>Bu oyuncu başka bir sekmede bağlı.</p>',true);return}
  notify('Bağlantı yeniden kuruluyor…')
  setTimeout(connect,1800)
 }
}
function bind(){
 $('club').onclick=players;$('invite').onclick=invitation;$('chat').onclick=chat
 for(const mode of ['animals','celebs','uno','party'])$(mode).onclick=()=>{if(s.mode!==mode){sound(445);send('mode',{mode})}}
 $('animals').innerHTML=icon('paw')+modes.animals
 $('celebs').innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l3.3 7 7.7 1-5.6 5.5 1.4 7.6-6.8-3.6-6.8 3.6 1.4-7.6L1 9l7.7-1Z"/></svg>'+modes.celebs
 $('custom').innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 1L3 14h8l-2 9 12-14h-8Z"/></svg>'+modes.custom
 $('uno').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="11" height="16" rx="2" fill="#df3d35" stroke="#fff" transform="rotate(-14 7 13)"/><rect x="10" y="4" width="11" height="16" rx="2" fill="#2b78cf" stroke="#fff" transform="rotate(12 16 12)"/></svg>'+modes.uno
 $('party').innerHTML='<span aria-hidden="true">🤔</span>'+modes.party
 $('tell').onsubmit=e=>{e.preventDefault();const q=clean($('tellText').value,40);$('tellText').value='';if(q)send('chat',{text:q})}
 $('tellText').onfocus=()=>stage.still();$('tellText').onkeydown=e=>{e.stopPropagation();if(e.code==='Escape')$('tellText').blur()};$('tellText').onkeyup=e=>e.stopPropagation()
 {const P=$('paint'),mark=()=>P.querySelectorAll('[data-c],[data-w]').forEach(b=>b.classList.toggle('on',b.dataset.c!=null?+b.dataset.c===stage.brush.c:+b.dataset.w===stage.brush.w))
  P.innerHTML='<div>'+COLORS.map((c,k)=>'<button data-c="'+k+'" style="background:'+c+'" aria-label="'+(k===9?'Silgi':'Renk '+(k+1))+'" title="'+(k===9?'Silgi':'')+'">'+(k===9?'⌫':'')+'</button>').join('')+'</div><div>'+[.35,.6,1].map((r,k)=>'<button data-w="'+k+'" aria-label="Kalınlık '+(k+1)+'"><i style="width:'+r+'em;height:'+r+'em"></i></button>').join('')+'</div><button id="penUndo">Geri al</button><button id="penClear">Temizle</button>'
  P.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{stage.brush.c=+b.dataset.c;mark()});P.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{stage.brush.w=+b.dataset.w;mark()});mark();$('penUndo').onclick=()=>stage.penOp('undo');$('penClear').onclick=()=>stage.penOp('clear')}
 $('reset').onclick=resetPanel;if(touch)$('hover').onclick=()=>{stage.cage();if(stage.where()==='sinema')cinemaPanel()}
 $('preview').innerHTML=icon('search')
 $('preview').onclick=()=>preview()

 $('custom').onclick=()=>ozel.pool&&s.mode!=='custom'?useOwn():ownCards()
 $('slap').onclick=()=>stage.slap();$('slap').onpointerdown=e=>{if(racing(s)){stage.charge(true);try{$('slap').setPointerCapture(e.pointerId)}catch{}}};$('slap').onpointerup=$('slap').onpointercancel=()=>stage.charge(false);$('kiss').onclick=()=>stage.slap('kiss');$('jump').onclick=()=>stage.jump();$('crouch').onclick=()=>$('crouch').classList.toggle('on',stage.crouch());$('emote').onclick=()=>stage.menu.active?stage.menu.close():stage.menu.open();$('cam').onclick=()=>stage.view()
 $('wave').onclick=()=>send('wave');$('sound').onclick=()=>{audio=!audio;sound();draw()}
 $('screen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notify('Tam ekran için F11 tuşunu kullan.')}}
 $('book').onclick=()=>panel('book','Tur geçmişi','<div class="list">'+(s.history.slice().reverse().map(h=>'<div><small>'+esc(s.people[h.i]?.name)+'</small><br>'+esc(h.text)+' <b>'+esc(h.reply||'')+'</b></div>').join('')||'<p>Henüz hamle yok.</p>')+'</div>')
 $('help').onclick=()=>{
  panel('help','Ben Kimim?','<div class="list"><div><b>Oyunlar</b> Bahçedeki renkli halkalara yürü ya da alttaki Oyunlar düğmesine bas. Halkaya giren herkes başlatabilir, süren oyuna katılabilir, Çık ile ayrılabilir. Aynı anda farklı oyunlar oynanabilir.</div><div><b>Bak</b> Ekrana bir kez tıkla, sonra fareyi oynatman yeter. Esc fareyi geri verir. Telefonda sürükle.</div><div><b>Yürü</b> WASD veya sol çubuk. Shift koş, Boşluk zıpla, C eğil. R ile masaya ya da yanındaki koltuğa otur, kalk. Oyun sürerken de kalkıp gezebilirsin, elin masada durur.</div><div><b>Odalar</b> Büyük kapıdan salona çık: mutfak, oyun odası ve market orada. Oyun odasında dart ve basket at.</div><div><b>Ada Parkuru</b> Survivor tarzı yarış. Boşluk zıpla, Shift koş, C sürün. Atışta fareyi ya da E’yi basılı tut, bırakınca atarsın.</div><div><b>Devir</b> Saksıya, lambaya, sandalyeye koşarak çarp ya da E tuşuna bas. Bir daha E ile kaldır.</div><div><b>Bahçe</b> Mutfaktaki kapıdan çık. Topa yürüyerek sür, E ile şut çek. Havuzda yüz, trambolinde Boşluk ile yüksel. Bahçedeki sinemada M ile video linki yapıştır.</div><div><b>Asa</b> Salonda, girişin yanında durur. Al, birine ya da bir eşyaya bak, E tuşuna basılı tut ve taşı. Bırakınca iner, tıklarsan eşya fırlar, tekerlek uzaklığı ayarlar.</div><div><b>Saklambaç</b> Lobide üstten seç. Eşyaya bak, E ile dönüş, saklan. Ebe asayla tıklayıp eşyaları patlatır, 25 saniyede bir gelen ıslıkları takip eder.</div><div><b>Kafes</b> Bahçenin ortasında. Asayla birini içine bırakınca kapı kapanır. Dışarıdan K ile açılır, kapanır. İçerideki açamaz; bir dakika sonra ↺ ile çıkabilir.</div><div><b>Takıldın mı?</b> Üstteki ↺ düğmesi ya da Backspace.</div><div><b>V</b> birinci ve üçüncü şahıs arasında geçer.</div><div><b>G basılı tut</b>, hareket çarkından seç: dans, amuda kalkma, yoga ve dahası.</div><div><b>M ile market.</b> Ten, kıyafet, şapka, gözlük seç; hepsi ücretsiz.</div><div><b>Q ile öp.</b> Morluğu geçirir, mutlu eder.</div><div><b>E ile tokat</b> at, uyuyanı dürt. Üst üste yedikçe yüzü yavaşça morarır, sonra kendiliğinden geçer.</div><div><b>Fırlat</b> Masadaki veya yerdeki eşyaya tıkla, al. Bir daha tıkla, baktığın yere fırlat.</div><div><b>Düğmeler</b> 1, 2, 3 ve 4 tuşlarıyla da çalışır.</div><div><b>Davet et</b> ile bağlantıyı paylaş. İsim değiştirmek için sol üstteki patiye dokun. Herkes oturunca masadakilerden biri başlatır.</div><div><b>Alnındaki kartı bul.</b> Masaya oturan Hayvanlar ya da Türk Ünlüler destesini, oda sahibi kendi yüklediği Süper Kahraman kartlarını seçer. Büyüteçle desteyi inceleyebilirsin. Türk Ünlüler modunda soruları kartta yazan isim ve kategoriye göre yanıtla. Başkalarının kartlarını görürsün. Masayı sürükleyerek yanlara bakabilirsin.</div><div>Bir soru sor. Sıradaki oyuncu sana cevap verir ve sıra ona geçer. Kartları dokunarak kapat veya tekrar aç.</div><div><b>Pas</b> ile sıranı ver. Tahmin etmek için Tahmin et düğmesine ve bir karta dokun. Yanlış tahmin sıranı bitirir. İki tur kazanan maçı alır.</div><div>T ile sohbet et, F ile el salla. Geçmiş için kitap simgesini kullan.</div></div>')
  action('content','Anladım',close,'teal')
 }
 window.addEventListener('keydown',e=>{
  if(e.repeat)return
  const digit=/^(?:Digit|Numpad)([1-4])$/.exec(e.code)?.[1]
  if(!$('panel').hidden){if(digit&&(modal==='reply'||modal==='color'))$('answers').children[digit-1]?.click();if(e.code==='Escape'&&!$('exit').hidden)close();return}
  if(digit)($('actions').children[digit-1]||(digit==='4'?$('extras').children[0]:null))?.click()
  if(e.code==='KeyE')stage.slap()
  if(e.code==='KeyQ')stage.slap('kiss')
  if(e.code==='KeyR')rest()
  if(e.code==='KeyM'){if(stage.where()==='sinema'){e.preventDefault();cinemaPanel()}else market()}
  if(e.code==='KeyK')stage.cage()
  if(e.code==='Backspace'){e.preventDefault();resetPanel()}
  if(e.code==='KeyF')send('wave')
  if(['KeyT','Enter'].includes(e.code)&&!$('tell').hidden){e.preventDefault();$('tellText').focus();return}
  if(e.code==='KeyT'){e.preventDefault();chat()}
  if(e.code==='Escape'&&guessing){guessing=false;draw()}
 })
}
try{
 if(window.opener&&!file){
  let done=false
  addEventListener('message',e=>{
   if(done||e.source!==window.opener||e.data?.type!=='orman-kartlar'||!ozel.take(e.data))return
   done=true;let n=0;const go=setInterval(()=>{if(live&&setDeck(ozel.deal())){clearInterval(go);notify(ozel.pool.cards.length+' kartın yüklendi! Davet et ile arkadaşlarını çağır.',6000)}else if(++n>60)clearInterval(go)},500)
  })
  const ask=setInterval(()=>{if(done)clearInterval(ask);else try{window.opener.postMessage('orman-hazir','*')}catch{clearInterval(ask)}},400);setTimeout(()=>clearInterval(ask),20000)
 }
 stage=world({state:()=>s,go:send,send:motion,pick,seat,act,sound:noise,ink:inkOut})
 bind();home();if(location.hostname==='localhost'||location.search.includes('dbg'))window.__o={stage,get s(){return s},local:()=>local,push(){receive(view(local,0))}}
 if(!file){
  try{token=sessionStorage.getItem('orman-'+code)||''}catch{}
  if(code&&!token){
   panel('join','Orman Kulübesi','<form id="enter" class="flex"><input id="nickname" placeholder="Adın" value="'+esc(stored('orman-name'))+'" maxlength="16" required><button class="teal">Katıl</button></form>',true)
   $('enter').onsubmit=e=>{e.preventDefault();saveName($('nickname').value);$('enter').querySelector('button').disabled=true;connect()}
  }else connect()
 }
}catch(e){
 console.error(e);$('load').hidden=false;$('load').textContent='3D sahne açılamadı. WebGL 2 destekleyen Chrome veya Edge ile aç. '+e.message
}

