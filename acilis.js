// Açılış: hareketlerin tamamı stil.css'te (yalnız transform/opacity), burada sadece sırası yönetilir.
// Giriş yapmamış kişide dalgalar giriş ekranının arka planı olarak kalır, üyede ekranı süpürüp uygulamayı açar.
const AC=(()=>{
 const D=document,ILK=800,SUPUR=850,GIRIS=1150,app=D.getElementById('app'),kalip=D.getElementById('acilis').cloneNode(true);
 let a=D.getElementById('acilis'),mod='',basladi=false,bitti=false,z=0;const t0=performance.now();
 // yazı tipi sonradan eklenir ki ilk görüntüyü bekletmesin
 const l=D.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Inter:wght@400;500;600;700;800&display=swap';D.head.append(l);
 const renk=r=>{const m=D.querySelector('meta[name=theme-color]');if(m&&m.content!==r)m.content=r};
 // kısa ekranda dalga başlığa değmesin
 const olc=()=>{const h=app.querySelector('.gust h1'),H=a.clientHeight;if(h)a.style.setProperty('--kay',-Math.max(0,Math.round(.372*H-h.offsetTop+6))+'px')};
 function son(){clearTimeout(z);bitti=true;app.classList.remove('gel');if(mod==='giris'){a.className='giris son';app.classList.add('saydam');renk('#0b1a3a');olc()}else{a.remove();app.classList.remove('saydam');if(typeof renkUygula==='function')renkUygula()}}
 function basla(){if(basladi||!a.isConnected)return;basladi=true;clearTimeout(z);renk('#0b1a3a');
  if(mod==='giris'){olc();app.classList.add('saydam','gel')}a.className=mod;z=setTimeout(son,mod==='giris'?GIRIS:SUPUR)}
 const sirala=()=>{clearTimeout(z);z=setTimeout(basla,Math.max(0,ILK-(performance.now()-t0)))};
 // APK'dan açılınca logo, APK'nın açılış ekranındaki boyutta ve yerde başlar; tek hareketle küçülür
 if(D.referrer.startsWith('android-app://com.adliyece.app')){const e=D.documentElement,yer=()=>{const g=a.querySelector('.a-logo');if(!g)return;
   a.style.setProperty('--ax',(g.offsetWidth/2-42)+'px');a.style.setProperty('--ab',(.526*a.clientWidth/83.6).toFixed(3))};
  e.classList.add('apk');yer();D.fonts?.addEventListener('loadingdone',()=>{if(!basladi)yer()})}
 renk('#1f4fd8');a.addEventListener('click',()=>{if(mod&&!bitti){basladi=true;son()}});
 z=setTimeout(()=>{if(!mod){mod='ak';basla()}},3000);
 addEventListener('resize',()=>{if(mod==='giris'&&a.isConnected)olc()});
 return {hazir(m){ // ekran çizilince çağrılır: 'giris' ya da 'ak'
  const once=mod;mod=m;
  if(!once)return sirala();
  if(m===once){if(m==='giris'){olc();if(bitti)renk('#0b1a3a')}return}
  if(m==='giris'&&!a.isConnected){a=kalip.cloneNode(true);app.before(a)}
  basladi=true;son()}}})();
