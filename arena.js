// Buz pisti ve çizim atölyesinin yeri. Kurallar da çizim de bunu kullanır.
const {hypot,abs,max}=Math
export const SZ=320,RINK=6.6,POOL=11.4,DZ=420,BZ=DZ+4.2,BW=4.8,BH=3,BY=2.45
export const radius=t=>max(.5,RINK-max(0,t-6)*.092) // altıncı saniyeden sonra küçülür
let ring=RINK;export const setRing=r=>{ring=r}
export const inPlace=(x,z)=>z<370?hypot(x,z-SZ)<14.8:abs(x)<6.4&&z>DZ-6.5&&z<BZ-.45
export const floor=(x,z)=>{if(z>370)return 0;const r=hypot(x,z-SZ);return r<ring?0:r<POOL?-1.15:.35}
export const facing=(x,z)=>z>370?Math.PI:Math.atan2(x,z-SZ) // ortaya ya da tahtaya bakan yön
