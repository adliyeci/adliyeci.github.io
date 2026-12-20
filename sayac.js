// ---------- sayaçlar: üst paneldeki çerçeveye dokundukça sırayla değişir (Türkiye saati) ----------
const GUN=864e5,TRS=3*36e5;
try{localStorage.removeItem('kantin-arac')}catch(e){}
const trT=s=>Date.parse(s+':00+03:00');
// resmî tatiller ve bayramlar: [başlangıç, bitiş, sayaç başlığı, tatil içindeki yazı]. Arefeler 13:00'te başlar.
const TATIL=[
 ['2027-01-01T00:00','2027-01-02T00:00','Yılbaşı tatiline','Yılbaşı tatili, mutlu yıllar!'],
 ['2027-03-08T13:00','2027-03-12T00:00','Ramazan Bayramına','Ramazan Bayramı, iyi bayramlar!'],
 ['2027-04-23T00:00','2027-04-24T00:00','23 Nisan tatiline','23 Nisan, bayramınız kutlu olsun!'],
 ['2027-05-01T00:00','2027-05-02T00:00','1 Mayıs tatiline','1 Mayıs tatili, iyi dinlenmeler!'],
 ['2027-05-15T13:00','2027-05-20T00:00','Kurban Bayramına','Kurban Bayramı, iyi bayramlar!'],
 ['2027-07-15T00:00','2027-07-16T00:00','15 Temmuz tatiline','15 Temmuz, şehitlerimizi anıyoruz'],
 ['2027-08-30T00:00','2027-08-31T00:00','Zafer Bayramına','Zafer Bayramı kutlu olsun!'],
 ['2027-10-28T13:00','2027-10-30T00:00','Cumhuriyet Bayramına','Cumhuriyet Bayramı kutlu olsun!'],
 ['2028-01-01T00:00','2028-01-02T00:00','Yılbaşı tatiline','Yılbaşı tatili, mutlu yıllar!']
].map(([a,b,s,i])=>[trT(a),trT(b),s,i]);
function hsKalan(simdi){const x=simdi+TRS,pzt=Math.floor(x/GUN)*GUN-(new Date(x).getUTCDay()+6)%7*GUN;return Math.max(0,pzt+4*GUN+17*36e5-x)}
function sure(k,gun=true){const s=Math.ceil(k/1000),g=Math.floor(s/86400);return `${gun||g?`<b>${g}</b>g `:''}<b>${Math.floor(s/3600)%24}</b>s <b>${Math.floor(s/60)%60}</b>dk <b>${s%60}</b>sn`}
// her sayaç [başlık, süre ya da kutlama] verir
const SAYAC={
 hs(n){const k=hsKalan(n);return k?['Hafta sonu tatiline',sure(k)]:['Hafta sonu tatili başladı','İyi dinlenmeler!']},
 maas(n){const d=new Date(n+TRS),y=d.getUTCFullYear(),a=d.getUTCMonth();if(d.getUTCDate()===15)return['Maaş günü','Hayırlı olsun!'];return['Maaş gününe',sure(Date.UTC(y,a+(d.getUTCDate()>15),15)-TRS-n)]},
 tatil(n){const t=TATIL.find(t=>t[1]>n);return !t?['Resmî tatil','Takvim yakında güncellenecek']:t[0]<=n?['Resmî tatil',t[3]]:[t[2],sure(t[0]-n)]}
};
const HSL=Object.keys(SAYAC);
let hsMod=(()=>{try{const m=localStorage.getItem('sayac');return HSL.includes(m)?m:'hs'}catch(e){return 'hs'}})();
const hsIc=(m=hsMod,n=Date.now())=>{const[b,s]=SAYAC[m](n);return `<span class="hs1">${b}<span class="hsn" aria-hidden="true">${HSL.map(x=>`<i${x===m?' class="on"':''}></i>`).join('')}</span></span><span class="hs2">${s}</span>`};
const hsSatir=()=>`<button class="hs" id="hs" data-a="sayac" role="timer" aria-live="off" aria-label="Sayaç, değiştirmek için dokun">${hsIc()}</button>`;
function hsDegis(){hsMod=HSL[(HSL.indexOf(hsMod)+1)%HSL.length];try{localStorage.setItem('sayac',hsMod)}catch(e){}const e=$('#hs');if(e){e.innerHTML=hsIc();e.classList.add('kay');setTimeout(()=>e.classList.remove('kay'),400)}}
// ---------- Bugün kartı: üç sayaç yan yana; halkada kalan gün (bir günden azsa saat) ----------
// [ad, halka içi, ekran okuyucu yazısı, dolu yüzde]
const bgKalan=(k,top)=>{const p=Math.round(100-k/top*100);if(k>=GUN){const g=Math.ceil(k/GUN);return [g,g+' gün kaldı',p]}const s=Math.max(1,Math.ceil(k/36e5));return [s+'<small>sa</small>',s+' saat kaldı',p]};
const BUGUN={
 hs(n){const k=hsKalan(n);return k?['Hafta sonu',...bgKalan(k,7*GUN)]:['Hafta sonu','✓','başladı',100]},
 tatil(n){const t=TATIL.find(t=>t[1]>n);if(!t)return['Resmî tatil','–','takvim yakında',0];const ad=t[2].replace(/ tatiline$/,'').replace(/ Bayramına$/,' Bayramı');return t[0]<=n?[ad,'✓','tatildesin',100]:[ad,...bgKalan(t[0]-n,90*GUN)]},
 maas(n){const d=new Date(n+TRS),y=d.getUTCFullYear(),a=d.getUTCMonth();if(d.getUTCDate()===15)return['Maaş','✓','bugün',100];return['Maaş',...bgKalan(Date.UTC(y,a+(d.getUTCDate()>15),15)-TRS-n,30*GUN)]}
};
const BRENK={hs:'#ffc81f',tatil:'#8fb4ff',maas:'#62dc93'};
function selam(n=Date.now()){const s=new Date(n+TRS).getUTCHours();return s<5?'İyi geceler':s<12?'Günaydın':s<18?'İyi günler':s<23?'İyi akşamlar':'İyi geceler'}
const bugunIc=(n=Date.now())=>`<p class="bg1"><b>${selam(n)}${B?.isim||B?.ad?', '+esc(B.isim||B.ad):''}</b><span>Kaç gün kaldı?</span></p><div class="bgr">${Object.keys(BUGUN).map(m=>{const[a,s,y,p]=BUGUN[m](n);return `<div><i style="--p:${Math.max(4,Math.min(100,p))};--r:${BRENK[m]}" aria-hidden="true">${s}</i><b aria-hidden="true">${a}</b><span class="gz">${a}: ${y}</span></div>`}).join('')}</div>`;const bugunKart=()=>`<section class="bugun" id="hs" role="timer" aria-live="off" aria-label="Bugün">${bugunIc()}</section>`;
const tarihY=()=>new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long',timeZone:'Europe/Istanbul'});
setInterval(()=>{const e=$('#hs.bugun');if(e&&!document.hidden)e.innerHTML=bugunIc()},30000);// ---------- sayaç sonu ----------
