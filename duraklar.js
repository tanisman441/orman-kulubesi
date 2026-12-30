// Durakların yeri: x, z, tabelanın yönü, renk, simge
const PI=Math.PI
export const stops={
 race:{x:-2.2,z:36.7,a:0,c:'#f0a63c',n:'Ada Parkuru',e:'🏝️',t:'Survivor parkuru, 1’e 1 ya da 2’ye 2'},
 draw:{x:7.4,z:19.4,a:PI/2,c:'#5fae4c',n:'Çiz Bakalım',e:'🎨',t:'Biri çizer, diğerleri canlı izleyip bilir'},
 bomb:{x:-14.1,z:30.2,a:-PI/2,c:'#e2503b',n:'Bomba Kimde',e:'💣',t:'Patlamadan tokatla başkasına geçir'},
 sumo:{x:14.2,z:35.2,a:PI/2,c:'#4aa9dc',n:'Buz Pisti Sumo',e:'🧊',t:'Kaygan pistte herkesi suya it'},
 hide:{x:-8.4,z:20.4,a:0,c:'#a07be0',n:'Saklambaç',e:'🫣',t:'Eşyaya dönüş, ebe seni bulmasın'}
}
export const RING=1.75
export const stopAt=(x,z)=>{for(const k in stops)if(Math.hypot(x-stops[k].x,z-stops[k].z)<RING)return k;return ''}
export const stand=(k,i)=>{const s=stops[k],b=((i%5)-2)*.45,f=-1.3+(i%2)*.35;return [s.x+Math.sin(s.a)*f+Math.cos(s.a)*b,s.z+Math.cos(s.a)*f-Math.sin(s.a)*b,s.a+PI]}
