// Market: ten, kıyafet, renk, şapka, gözlük, ek. Herkes ücretsiz seçer; arkadaşlara yalnızca seçim numaraları gider.
import {T,PI,cos,sin,tex,group,box,egg,cyl,ring,plane} from './art.js'
export const palette=['#ef8c39','#92c74c','#69cbd8','#fc9d9b','#c79be8','#f4d35e','#e2503b','#3b7ac0','#267368','#f4ede0','#8a5a3c','#2f3142']
export const shop=[
 ['skin','Ten',palette],['top','Kıyafet',['Klasik','Çizgili','Takım elbise','Eşofman','Pelerinli','Elbise','Forma','Kapüşonlu']],['color','Kıyafet rengi',palette],
 ['hat','Şapka',['Yok','Kasket','Silindir','Taç','Parti','Kovboy','Bere','Çiçek tacı','Aşçı']],['face','Yüz',['Yok','Güneş gözlüğü','Yuvarlak gözlük','Kalp gözlük','Bıyık','Korsan bandı']],
 ['extra','Ek',['Yok','Atkı','Papyon','Sırt çantası','Kanat','Altın zincir']]]
export const cleanLook=l=>l&&typeof l==='object'?Object.fromEntries(shop.map(([k,,list])=>[k,Number.isInteger(l[k])&&l[k]>=0&&l[k]<list.length?l[k]:0])):null
export const randomLook=()=>Object.fromEntries(shop.map(([k,,list])=>[k,Math.floor(Math.random()*list.length)]))
export const defaultLook=i=>({skin:i%6,top:0,color:[8,6,0,4][i%4],hat:0,face:0,extra:0})
const gold='#ffcc6d',white='#fff8ea',ink='#2b2024',red='#d5412a'
export function dressBody(b,l){ // gövde: merkez .611, yarıçap .324 .375 .27
 const c=palette[l.color],k=l.top,alt=l.color===6?'#f4d35e':red
 const hoop=(y,col,t=.02)=>{const d=(y-.611)/.375,r=.326*Math.sqrt(Math.max(.05,1-d*d)),m=ring(b,col,0,y,0,1,.0625);m.scale.set(r,r*.835,t/.0625);return m}
 if(k===0){egg(b,white,0,.575,.12,.2,.225,.185,36);for(let j=0;j<2;j++)egg(b,ink,0,.52+j*.11,.303,.024,.024,.013)}
 if(k===1)for(const y of [.4,.52,.64,.76])hoop(y,l.color===9?red:white,.028)
 if(k===2){egg(b,white,0,.66,.13,.12,.2,.16,30);box(b,alt,0,.62,.292,.05,.2,.016,.006).rotation.x=-.05;box(b,alt,0,.735,.272,.065,.045,.03,.008);for(const d of [-1,1]){const q=box(b,ink,d*.105,.68,.262,.05,.23,.02,.006);q.rotation.z=d*.36;q.rotation.y=d*.3}egg(b,gold,0,.45,.262,.018)}
 if(k===3){box(b,white,0,.6,.268,.022,.4,.02,.004);for(const d of [-1,1])egg(b,white,d*.292,.6,.02,.045,.25,.07,16);hoop(.31,ink,.03)}
 if(k===4){hoop(.42,gold,.05);for(let j=0;j<5;j++){const q=box(b,gold,.06*sin(j*1.2566),.65+.06*cos(j*1.2566),.272,.05,.09,.02,.004);q.rotation.z=-j*1.2566}egg(b,gold,0,.65,.272,.05,.05,.02);const p=group(b,0,.82,-.2);p.rotation.x=.16;for(let j=-2;j<3;j++)box(p,alt,j*.125,-.37,-.04-.022*(j%2),.13,.76,.03,.012)}
 if(k===5){cyl(b,c,0,.37,0,.27,.3,.45,36);const m=ring(b,white,0,.225,0,1,.0625);m.scale.set(.45,.45,.35);for(let j=0;j<12;j++)egg(b,white,.375*sin(j*PI/6),.36,.375*cos(j*PI/6),.03,.03,.014);hoop(.52,white,.03)}
 if(k===6){const map=tex(128,128,g=>{g.fillStyle='#fff';g.strokeStyle='#26150f';g.lineWidth=8;g.font='bold 96px Arial';g.textAlign='center';g.strokeText('10',64,98);g.fillText('10',64,98)}),m=new T.MeshStandardMaterial({map,transparent:true});plane(b,m,0,.62,.292,.26,.26);plane(b,m,0,.62,-.292,.3,.3).rotation.y=PI;hoop(.8,white,.03)}
 if(k===7){const m=ring(b,c,0,.83,-.05,1,.0625);m.scale.set(.29,.28,1.5);egg(b,ink,0,.44,.13,.17,.1,.15,24);egg(b,c,0,.45,.139,.165,.095,.15,24);for(const d of [-1,1])cyl(b,white,d*.06,.69,.28,.009,.14)}
 if(l.extra===1){const m=ring(b,red,0,.83,0,1,.0625);m.scale.set(.29,.27,1.2);const t=box(b,red,.13,.64,.27,.11,.34,.04,.014);t.rotation.x=-.08;box(b,white,.13,.53,.285,.112,.045,.04,.01)}
 if(l.extra===2){egg(b,red,0,.79,.28,.03);for(const d of [-1,1])egg(b,red,d*.07,.79,.275,.06,.045,.025)}
 if(l.extra===3){box(b,'#3b7978',0,.62,-.34,.42,.48,.22,.07);box(b,'#e2a03c',0,.52,-.46,.3,.2,.07,.03);egg(b,gold,0,.58,-.5,.02);for(const d of [-1,1])box(b,'#2a5654',d*.19,.66,.215,.055,.32,.03,.01)}
 if(l.extra===4)for(const d of [-1,1])for(let j=0;j<4;j++){const q=egg(b,j%2?'#ffffff':'#f4ede0',d*(.22+j*.09),.72+.05*j,-.27,.075,.25-.03*j,.035,14);q.rotation.z=-d*(.5+j*.22)}
 if(l.extra===5){const m=ring(b,'#f4c542',0,.76,.045,1,.0625);m.scale.set(.235,.235,.42);m.rotation.x=PI/2+.35;egg(b,'#f4c542',0,.655,.29,.045,.045,.018)}
}
export function dressHead(h,l){ // kafa merkezi 0, yarıçap .452 .422 .41
 const k=l.hat,c=palette[l.color]
 const o=group(h,0,.33,-.02);o.rotation.x=-.08
 if(k===1){egg(o,red,0,.03,0,.36,.2,.34,30);egg(o,red,0,.03,.34,.22,.035,.2,20);egg(o,white,0,.225,0,.035)}
 if(k===2){cyl(o,ink,0,.05,0,.46,.035);cyl(o,ink,0,.27,0,.3,.42,.27,36);cyl(o,red,0,.11,0,.285,.08,.285,36)}
 if(k===3){cyl(o,'#f4c542',0,.1,0,.29,.14,.27,36);for(let j=0;j<8;j++){const a=j*PI/4;cyl(o,'#f4c542',.28*sin(a),.23,.28*cos(a),.008,.15,.055,8);egg(o,j%2?red:'#3b7ac0',.285*sin(a),.1,.285*cos(a),.035)}}
 if(k===4){cyl(o,'#3b7ac0',0,.29,0,.012,.52,.23,30);for(let j=0;j<9;j++)egg(o,['#f4d35e',red,'#92c74c'][j%3],(.2-j*.018)*sin(j*2.1),.11+j*.04,(.2-j*.018)*cos(j*2.1),.027);egg(o,'#f4d35e',0,.57,0,.055)}
 if(k===5){egg(o,'#8a5a3c',0,.05,0,.58,.03,.46,30);cyl(o,'#8a5a3c',0,.17,0,.24,.26,.29,30);cyl(o,ink,0,.09,0,.293,.05,.293,30);for(const d of [-1,1])egg(o,'#8a5a3c',d*.53,.09,0,.06,.09,.34,16)}
 if(k===6){egg(o,'#7a5a9e',0,.03,-.01,.385,.27,.36,30);const m=ring(o,white,0,.01,-.01,1,.0625);m.scale.set(.375,.355,.9);egg(o,white,0,.33,0,.085)}
 if(k===7)for(let j=0;j<11;j++){const a=j*2*PI/11,x=.33*sin(a),z=.31*cos(a);egg(o,'#4e8a35',.33*sin(a+.28),.04,.31*cos(a+.28),.05,.025,.05);for(let n=0;n<5;n++)egg(o,['#fc9d9b','#fff8ea','#f4d35e'][j%3],x+.045*cos(n*1.2566),.06+.045*sin(n*1.2566),z,.032);egg(o,'#ef8c39',x*1.08,.06,z*1.08,.025)}
 if(k===8){cyl(o,white,0,.1,0,.29,.2,.27,36);for(let j=0;j<7;j++)egg(o,white,j?.19*sin(j*1.047):0,.27+(j?0:.06),j?.19*cos(j*1.047):0,.16)}
}
export function dressFace(f,l){ // göz merkezleri ±.147 -.007 .371
 const k=l.face
 if(k===1){for(const d of [-1,1])egg(f,'#15151c',d*.15,-.005,.425,.145,.115,.06,24);box(f,'#15151c',0,.05,.44,.12,.025,.03,.006);for(const d of [-1,1])box(f,'#15151c',d*.33,.03,.28,.02,.028,.34).rotation.y=-d*.5}
 if(k===2){for(const d of [-1,1])ring(f,'#f4c542',d*.15,-.007,.455,.145,.014,false);box(f,'#f4c542',0,.02,.46,.05,.018,.02)}
 if(k===3){for(const d of [-1,1])for(const e of [-1,1]){egg(f,'#ff4f7d',d*.155+e*.05,.035,.44,.07,.07,.035,18);const q=box(f,'#ff4f7d',d*.155,-.022,.44,.115,.115,.05,.012);q.rotation.z=PI/4}box(f,'#ff4f7d',0,.03,.45,.08,.02,.02)}
 if(k===4)for(const d of [-1,1]){egg(f,'#3a2218',d*.07,-.15,.4,.08,.034,.035,16).rotation.z=-d*.3;egg(f,'#3a2218',d*.145,-.15,.375,.05,.024,.028,14).rotation.z=d*.6}
 if(k===5){egg(f,'#15151c',.15,-.005,.425,.13,.14,.05,24);const m=ring(f,'#15151c',0,.06,.0,1,.0625);m.scale.set(.455,.425,.25);m.rotation.y=.12}
}
