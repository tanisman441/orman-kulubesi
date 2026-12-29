// İsimler ve kategori bilgisi her tarayıcıda aynı. Sırayı sadece oda sahibi belirler.
export const groups=[
 ['Müzik','Tarkan','Sezen Aksu','Sertab Erener','Barış Manço','Cem Karaca','Ajda Pekkan','Kenan Doğulu','Gülşen','Hadise','Mabel Matiz','Edis','Sıla'],
 ['Dizi ve sinema','Kıvanç Tatlıtuğ','Beren Saat','Haluk Bilginer','Tuba Büyüküstün','Şener Şen','Türkan Şoray','Kadir İnanır','Demet Evgar','Kenan İmirzalıoğlu','Çağatay Ulusoy','Hande Erçel','Afra Saraçoğlu'],
 ['Spor','Arda Güler','Mete Gazoz','Ebrar Karakurt','Hakan Çalhanoğlu','Zehra Güneş','Naim Süleymanoğlu','Yusuf Dikeç','Busenaz Sürmeneli','Arda Turan','Gizem Örge','Melissa Vargas','Cedi Osman'],
 ['Komedi','Cem Yılmaz','Ata Demirer','Gülse Birsel','Şahan Gökbakar','Kemal Sunal','Yılmaz Erdoğan','Beyazıt Öztürk','Gupse Özay','Yasemin Sakallıoğlu','Doğu Demirkol','Ali Sunal','Eser Yenenler']
]
export const category=name=>groups.findIndex(group=>group.includes(name))
export function shuffle(values){
 const a=values.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
export function dealStars(previous=[]){
 // Her gruptan en az üç yeni isim gelsin.
 return shuffle(groups.flatMap(([, ...pool])=>{
  const fresh=shuffle(pool.filter(name=>!previous.includes(name))).slice(0,3)
  return [...fresh,...shuffle(pool.filter(name=>!fresh.includes(name))).slice(0,6-fresh.length)]
 }))
}
export function starQuestions(names){
 const tests=[
  ['Müzik veya spor kategorisinde miyim?',n=>[0,2].includes(category(n))],
  ...groups.map(([label],i)=>[label+' kategorisinde miyim?',n=>category(n)===i]),
  ['Millî takımda futbol oynadım mı?',n=>['Arda Güler','Arda Turan','Hakan Çalhanoğlu'].includes(n)],
  ['Filenin Sultanları’nda oynadım mı?',n=>['Zehra Güneş','Melissa Vargas','Ebrar Karakurt','Gizem Örge'].includes(n)],
  ['Eurovision’da Türkiye’yi temsil ettim mi?',n=>['Ajda Pekkan','Sertab Erener','Kenan Doğulu','Hadise'].includes(n)],
  ['Hababam Sınıfı’nda rol aldım mı?',n=>['Kemal Sunal','Şener Şen'].includes(n)],
  ['Kartımda tek kelimelik bir isim mi var?',n=>!n.includes(' ')],
  ['İlk adım en fazla dört harfli mi?',n=>n.split(' ')[0].length<=4],
  ['İsmim sesli harfle mi başlıyor?',n=>/^[AEIİOÖUÜ]/.test(n)],
  ['İsmim sesli harfle mi bitiyor?',n=>/[aeıioöuü]$/.test(n)],
  ['Kartımda ondan fazla harf var mı?',n=>n.replaceAll(' ','').length>10],
  ['İsmimde Ç, Ğ, Ö, Ş veya Ü var mı?',n=>/[çğöşü]/.test(n.toLocaleLowerCase('tr'))],
  ['Kartımda iki kelime aynı harfle mi başlıyor?',n=>n.split(' ')[1]?.[0]===n[0]],
  ...Array.from('AERİLNMSKTYUOBDĞŞÇIÜÖGZHPVCFJ',l=>['İsmimde “'+l+'” harfi var mı?',n=>n.toLocaleUpperCase('tr').includes(l)])
 ]
 return tests.map(([q,match])=>[q,...names.flatMap((n,i)=>match(n)?[i]:[])]).filter(q=>q.length>1&&q.length<=names.length)
}


