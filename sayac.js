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
setInterval(()=>{const e=$('#hs');if(e&&!document.hidden)e.innerHTML=hsIc()},1000);
// ---------- sayaç sonu ----------
