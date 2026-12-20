// Adliyeci sesli arama. Ses şifreli gider ve Supabase'in yayın kanalından geçer; hiçbir yere kaydedilmez.
// app.js'ten önce yüklenir; buradaki işlevler ancak uygulama açıldıktan sonra çağrılır.
let GA=null,GAs=0; // süren arama: {u, giden, as:'kur'|'caliyor'|'geliyor'|'baglan'|'acik', id, mik, ctx, kanal, ver/al (şifreler), bas, sessiz, zayif}
Object.assign(IC,{tel:'M5 3.5h3.6l1.8 4.6-2.3 1.7a13 13 0 0 0 6.1 6.1l1.700-2.300 4.600 1.800V19a2 2 0 0 1-2.200 2A17 17 0 0 1 3 5.700 2 2 0 0 1 5 3.500z',mik:'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3',mikk:'M9 9v3a3 3 0 0 0 4.500 2.600M15 11V6a3 3 0 0 0-5.800-1M5.500 11.500a6.500 6.500 0 0 0 10 5.500M18.500 11.500a6.500 6.500 0 0 1-.6 2.700M12 18v3M4 4l16 16'});
const ARD=document.createElement('dialog'),ARB=document.createElement('button');
ARD.id='ard';ARD.tabIndex=-1;ARD.setAttribute('aria-label','Sesli arama');ARB.id='arb';ARB.dataset.a='ardon';ARB.hidden=true;document.body.append(ARD,ARB);
const arSure=s=>{s=Math.max(0,Math.floor(s));const p=n=>String(n).padStart(2,'0'),h=Math.floor(s/3600);return (h?h+':':'')+p(Math.floor(s/60)%60)+':'+p(s%60)};
const arKisa=s=>s<60?s+' sn':Math.floor(s/60)+' dk'+(s%60?' '+s%60+' sn':'');
const arDur=g=>g.as==='acik'?(g.zayif?'Bağlantı zayıf…':arSure((Date.now()-g.bas)/1000)):{kur:'Hazırlanıyor…',caliyor:'Çalıyor…',geliyor:'Seni arıyor…',baglan:'Bağlanıyor…'}[g.as];
const arDug=(a,i,c,n,ek='')=>`<button data-a="${a}"${ek}><i class="${c}">${ic(i)}</i>${n}</button>`;
function arCiz(son){const g=son||GA;if(!g)return;
 ARD.innerHTML=`<p class="ust1">${g.as==='geliyor'?'Adliyeci sesli arama':'Sesli görüşme'}</p><div class="hal${g.as==='caliyor'||g.as==='geliyor'?' cal':''}">${av(kisiy(g.u),148)}</div><h2>${esc(g.u.isim||'@'+g.u.ad)}</h2><p class="mes">${MES[g.u.rol]}</p><p class="sur" role="status">${esc(g.son||arDur(g))}</p><div class="dug">${g.son?'':g.as==='geliyor'?arDug('arkapat','tel','kr','Reddet')+arDug('arac','tel','ys','Aç'):arDug('arsessiz',g.sessiz?'mikk':'mik',g.sessiz?'sc':'',g.sessiz?'Sesi aç':'Sessize al',` aria-pressed="${!!g.sessiz}"`)+arDug('arkapat','tel','kr','Kapat')+arDug('armesaj','mes','','Mesaj')}</div>`;
 if(!g.kucuk&&!ARD.open){ARD.showModal();ARD.focus()}arBar()}
function arBar(){const g=GA;ARB.hidden=!g||!g.kucuk;if(g)ARB.innerHTML=`${ic('tel')}<span>${esc(g.u.isim||'@'+g.u.ad)}</span><b>${arDur(g)}</b>`;arUst()}
// sohbetin üstündeki telefon düğmesi: görüşme sürüyorsa görüşmeye döndürür
const arUstH=()=>GA?`<button class="ara dn" data-a="ardon" aria-label="Görüşmeye dön">${ic('tel')}</button>`:KS?.ara?`<button class="ara" data-a="arbas" aria-label="${esc(KS.isim||KS.ad)} adlı arkadaşını sesli ara">${ic('tel')}</button>`:'';
function arUst(){const e=$('#aru'),h=arUstH();if(e&&e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}}
setInterval(()=>{const g=GA;if(!g)return;const y=arDur(g),s=ARD.querySelector('.sur'),b=ARB.querySelector('b');if(s&&s.textContent!==y)s.textContent=y;if(b&&b.textContent!==y)b.textContent=y},500);

// çalma sesi: dosya indirmeden, telefonun kendisi üretir
let arZil=null,arSc=null;
function arSus(){clearInterval(arZil);arZil=null;try{navigator.vibrate?.(0)}catch(e){}}
function arCal(gelen){arSus();const bip=()=>{try{arSc=arSc||new (window.AudioContext||window.webkitAudioContext)();if(arSc.state==='suspended')arSc.resume().catch(()=>{});const t=arSc.currentTime;for(const [f,b,s] of gelen?[[660,0,.22],[880,.26,.22],[660,.7,.22],[880,.96,.3]]:[[425,0,.9]]){const o=arSc.createOscillator(),k=arSc.createGain();o.frequency.value=f;k.gain.setValueAtTime(0,t+b);k.gain.linearRampToValueAtTime(gelen?.16:.05,t+b+.03);k.gain.setValueAtTime(gelen?.16:.05,t+b+s-.05);k.gain.linearRampToValueAtTime(0,t+b+s);o.connect(k).connect(arSc.destination);o.start(t+b);o.stop(t+b+s)}if(gelen)navigator.vibrate?.([350,150,350])}catch(e){}};bip();arZil=setInterval(bip,gelen?2400:3500)}

const arHata=e=>/NotAllowed|Security/.test(e?.name||'')?'Mikrofon izni verilmedi. Telefonunun tarayıcı ayarlarından Adliyeci’ye mikrofon izni ver.':/NotFound|NotReadable|Overconstrained/.test(e?.name||'')?'Mikrofona ulaşılamadı. Başka bir uygulama kullanıyor olabilir.':e?.name==='Error'?e.message:'Arama başlatılamadı. Tekrar dene.';
async function arMik(){if(!navigator.mediaDevices?.getUserMedia||!window.AudioEncoder||!window.AudioDecoder||!window.AudioWorkletNode)throw new Error('Bu telefonun tarayıcısı sesli aramayı desteklemiyor. Chrome’u güncelleyip tekrar dene.');return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1},video:false})}
// ---- ses hattı: ses 0,2 saniyelik paketlerle, yalnızca bu iki telefonun açabildiği şifreyle Supabase'in yayın kanalından geçer. Taraflar birbirinin IP adresini görmez.
const arB64=b=>{let s='';for(const x of new Uint8Array(b))s+=String.fromCharCode(x);return btoa(s)},arCoz=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const arIv=n=>{const v=new DataView(new ArrayBuffer(12));v.setUint32(8,n);return v.buffer};
async function arAnahtar(g){g.es=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);return 'v=0 '+arB64(await crypto.subtle.exportKey('raw',g.es.publicKey))}
// iki tarafın anahtarından ortak sır, ondan da her yön için ayrı şifre çıkar
async function arSir(g,acik){const p=await crypto.subtle.importKey('raw',arCoz(acik.slice(4)),{name:'ECDH',namedCurve:'P-256'},false,[]),o=await crypto.subtle.importKey('raw',await crypto.subtle.deriveBits({name:'ECDH',public:p},g.es.privateKey,256),'HKDF',false,['deriveKey']),e=new TextEncoder(),k=y=>crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:e.encode(g.id),info:e.encode('adliyeci '+y)},o,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);const [a,b]=await Promise.all([k('arayan'),k('aranan')]);g.ver=g.giden?a:b;g.al=g.giden?b:a}
// tür: 0 buradayım, 1 ses, 2 kapattım
async function arYolla(g,tur,par=[]){if(!g.ver||g.kanal?.state!=='joined')return;const n=g.no=(g.no||0)+1,b=new Uint8Array(1+par.reduce((t,p)=>t+2+p.length,0));b[0]=tur;let i=1;for(const p of par){b[i]=p.length>>8;b[i+1]=p.length&255;b.set(p,i+2);i+=2+p.length}g.sonYol=Date.now();const c=await crypto.subtle.encrypt({name:'AES-GCM',iv:arIv(n)},g.ver,b);if(g.kanal?.state==='joined')return g.kanal.send({type:'broadcast',event:'s',payload:{k:g.giden?1:0,n,d:arB64(c)}})}
// paketler sırayla açılır; eski, yinelenen ya da başkasından gelen paket atılır
function arAl(g,m){g.sira=(g.sira||Promise.resolve()).then(async()=>{const p=m?.payload;if(GA!==g||!g.al||!p||p.k===(g.giden?1:0)||!(p.n>(g.alNo||0))||typeof p.d!=='string'||p.d.length>16000)return;const b=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:arIv(p.n)},g.al,arCoz(p.d)));if(GA!==g)return;g.alNo=p.n;g.gor=Date.now();g.zayif=false;
 if(b[0]===2){arBitir('Görüşme bitti');return}if(g.as!=='acik'){arSus();g.as='acik';g.bas=Date.now();arCiz();arUyanik(g);arYolla(g,0)}
 if(b[0]===1&&g.coz?.state==='configured')for(let i=1;i+2<=b.length;){const u=b[i]<<8|b[i+1];g.coz.decode(new EncodedAudioChunk({type:'key',timestamp:(g.ct=(g.ct||0)+20000),data:b.slice(i+2,i+2+u)}));i+=2+u}}).catch(()=>{})}
// dokunuş anında çağrılır: tarayıcı sesi ancak o zaman açar
function arCtx(g){try{g.ctx=new AudioContext({sampleRate:48000,latencyHint:'interactive'});g.ctx.resume().catch(()=>{})}catch(e){}}
async function arHat(g){await g.ctx.audioWorklet.addModule('arama-ses.js');if(GA!==g)return;const mik=new AudioWorkletNode(g.ctx,'ar-mik',{numberOfOutputs:0}),cal=new AudioWorkletNode(g.ctx,'ar-cal',{numberOfInputs:0,outputChannelCount:[1]});cal.connect(g.ctx.destination);
 const guc=a=>{let t=0;for(const x of a)t+=x*x;return Math.sqrt(t/a.length)};let par=[],onceki=null,konusma=0,taban=.004,ts=0,acikti=false;
 g.coz=new AudioDecoder({output:a=>{const f=new Float32Array(a.numberOfFrames);a.copyTo(f,{planeIndex:0,format:'f32-planar'});a.close();if(guc(f)>.02)g.uzak=Date.now();cal.port.postMessage(f,[f.buffer])},error:()=>{}});g.coz.configure({codec:'opus',sampleRate:48000,numberOfChannels:1});
 g.kod=new AudioEncoder({output:c=>{const d=new Uint8Array(c.byteLength);c.copyTo(d);par.push(d);if(par.length<10)return;const p=par,ses=Date.now()-konusma<700;par=[];if(GA!==g||!g.ver)return;
  // yalnızca konuşurken gönderilir; sözün başı kesilmesin diye bir önceki paket de eklenir
  if(ses){arYolla(g,1,acikti||!onceki?p:[...onceki,...p]);acikti=true}else{acikti=false;onceki=p;if(Date.now()-(g.sonYol||0)>=1500)arYolla(g,0)}},error:()=>{if(GA===g)arBitir('Arama başlatılamadı. Tekrar dene.')}});g.kod.configure({codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:24000});
 // karşı taraf konuşurken eşik yükselir: hoparlörden çıkan ses geri gitmesin
 mik.port.onmessage=({data:f})=>{if(GA!==g||g.kod.state!=='configured')return;const r=guc(f);taban=r<taban?Math.max(.0008,r):Math.min(.02,taban*1.002);if(!g.sessiz&&r>Math.max(.006,taban*2.500)*(Date.now()-(g.uzak||0)<600?3:1))konusma=Date.now();if(g.sessiz)konusma=0;if(g.kod.encodeQueueSize<25)g.kod.encode(new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:960,numberOfChannels:1,timestamp:ts,data:f}));ts+=20000};
 g.ctx.createMediaStreamSource(g.mik).connect(mik)}
// iki taraf da aramaya özel, tahmin edilemeyen adlı kanala girer
const arKanal=g=>new Promise((ok,ol)=>{const z=setTimeout(()=>ol(new Error('Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.')),12000);g.kanal=sb.channel('arama-'+g.id,{config:{broadcast:{self:false,ack:false}}});g.kanal.on('broadcast',{event:'s'},m=>arAl(g,m)).subscribe(s=>{if(s==='SUBSCRIBED'){clearTimeout(z);ok()}})});
function arHatKapat(g){for(const x of [g.kod,g.coz])try{if(x&&x.state!=='closed')x.close()}catch(e){}g.ctx?.close().catch(()=>{});g.mik?.getTracks().forEach(t=>t.stop());const k=g.kanal;g.kanal=null;if(k)sb.removeChannel(k).catch(()=>{})}
async function arUyanik(g){try{const k=await navigator.wakeLock?.request('screen');if(GA===g)g.kilit=k;else k?.release()}catch(e){}}

function arKapan(yazi){const g=GA;if(!g)return;GA=null;GAs++;arSus();arHatKapat(g);g.kilit?.release().catch(()=>{});arBar();
 if(g.id)navigator.serviceWorker?.getRegistration().then(r=>r?.getNotifications({tag:'arama-'+g.u.ad})).then(l=>l?.forEach(n=>n.close())).catch(()=>{});
 if(ARD.open){g.son=yazi;arCiz(g);const n=GAs;setTimeout(()=>{if(!GA&&n===GAs)ARD.close()},/izni|ulaşılamadı|desteklemiyor|kurulamadı\./.test(yazi)?4500:1600)}else if(yazi!=='Görüşme bitti')toast(yazi);
 if(KS&&sohAcik(KS))sohYenile().catch(()=>{})}
function arBitir(yazi){const g=GA,id=g?.id;if(g?.ver&&g.kanal){const k=g.kanal;g.kanal=null;arYolla({...g,kanal:k,no:(g.no||0)+1},2).catch(()=>{}).finally(()=>setTimeout(()=>sb.removeChannel(k).catch(()=>{}),300))}arKapan(yazi);if(id)return api('arama_bitir',{p_id:id}).catch(()=>{})}

// aramanın durumunu sunucudan izler: açıldı mı, kapandı mı
function arIzle(g){const t0=Date.now();let bag=0;const tur=async()=>{if(GA!==g)return;try{const d=await api('arama_durum',{p_id:g.id});if(GA!==g)return;
   if(d.durum>=2){arKapan(d.durum===2||g.as==='acik'?'Görüşme bitti':g.giden?'Cevap verilmedi':'Arama sona erdi');return}
   if(d.durum===1&&!g.giden&&g.as==='geliyor'){arKapan('Başka bir cihazda açtın');return}
   if(d.durum===1&&g.giden&&d.cevap&&g.as==='caliyor'){g.as='baglan';arSus();arCiz();await arSir(g,d.cevap);arYolla(g,0)}}catch(e){if(GA===g&&/sona ermiş/.test(e.message)){arKapan('Görüşme bitti');return}}
  if(GA!==g)return;if(g.as==='caliyor'&&Date.now()-t0>45e3){arBitir('Cevap verilmedi');return}
  if(g.as==='baglan'){bag=bag||Date.now();if(Date.now()-bag>25e3){arBitir('Bağlantı kurulamadı');return}}
  if(g.as==='acik'){const y=Date.now()-g.gor;g.zayif=y>5000;if(y>25e3){arBitir('Bağlantı koptu');return}}
  if(g.as==='acik'&&Date.now()-g.bas>36e5){arBitir('Görüşme süresi doldu');return}
  setTimeout(tur,g.as==='acik'?4000:1500)};setTimeout(tur,1000)}

const arMikAl=async g=>{const m=await arMik();if(GA!==g){m.getTracks().forEach(t=>t.stop());return false}g.mik=m;return true};
async function arBasla(u){if(GA){A.ardon();return}const g=GA={u,giden:true,as:'kur'};GAs++;arCtx(g);arCiz();try{
  if(!await arMikAl(g))return;const k=await arAnahtar(g);if(GA!==g)return;
  const id=await api('arama_baslat',{p_ad:u.ad,p_teklif:k});if(GA!==g){api('arama_bitir',{p_id:id}).catch(()=>{});return}g.id=id;g.as='caliyor';arCiz();arCal(false);arIzle(g);await Promise.all([arKanal(g),arHat(g)])}catch(e){if(GA===g)arBitir(arHata(e))}}
async function arAc(){const g=GA;if(!g||g.as!=='geliyor')return;g.as='baglan';arSus();arCtx(g);arCiz();try{
  const [m,d,k]=await Promise.all([arMikAl(g),api('arama_durum',{p_id:g.id}),arAnahtar(g)]);if(!m||GA!==g)return;if(!d.teklif)throw new Error('Arama sona ermiş.');
  await Promise.all([arSir(g,d.teklif),arKanal(g),arHat(g)]);if(GA!==g)return;await api('arama_cevapla',{p_id:g.id,p_cevap:k});if(GA===g)arYolla(g,0)}catch(e){if(GA===g)arBitir(arHata(e))}}

// biri arıyor mu: uygulama açıkken birkaç saniyede bir ve bildirim gelince hemen bakılır
let arBakiyor=false;
async function aramaBak(){if(!B?.arama||!B.arama_acik||GA||arBakiyor||document.hidden)return;arBakiyor=true;try{const r=await api('arama_bak');if(r&&!GA&&B){const g=GA={u:r.u,id:r.id,as:'geliyor'};GAs++;arCiz();arCal(true);arIzle(g)}}catch(e){}finally{arBakiyor=false}}
setInterval(aramaBak,6000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){aramaBak();if(GA?.as==='acik')arUyanik(GA);GA?.ctx?.resume().catch(()=>{})}});
ARD.addEventListener('cancel',e=>{e.preventDefault();if(GA)arKucult()});ARD.addEventListener('close',()=>{if(GA&&!GA.kucuk){GA.kucuk=true;arBar()}});
function arKucult(){if(GA){GA.kucuk=true;ARD.close();arBar()}}

// sohbette aramalar mesajların arasında, yapıldıkları yerde görünür
const arSatir=r=>{const c=r.durum===2;return `<p class="agr${c?'':' yok'}"><i>${ic('tel')}</i><span><b>${c?'Sesli arama':r.benim?'Cevap verilmedi':r.durum===3?'Reddettiğin arama':'Cevapsız arama'}</b>${c?' · '+arKisa(r.sn):''}<small>${mzaman(r.zaman)}</small></span></p>`};
function arSerp(KL,KR,tum,mesK){const l=(KR||[]).filter(r=>tum||!KL[0]||r.zaman>=KL[0].zaman);let i=0,h='';KL.forEach((m,n)=>{while(i<l.length&&new Date(l[i].zaman)<new Date(m.zaman))h+=arSatir(l[i++]);h+=mesK(m,n)});while(i<l.length)h+=arSatir(l[i++]);return h}

const ARAMA={
arbas(){if(KS)arBasla(KS)},
arkisi(d){const s=(MS||[]).find(x=>x.u.ad===d.ad);if(s)arBasla(s.u)},
arac(){arAc()},
arkapat(){const g=GA;if(g)arBitir(g.as==='acik'||g.as==='baglan'?'Görüşme bitti':g.as==='geliyor'?'Arama reddedildi':'Arama iptal edildi')},
arsessiz(){const g=GA;if(!g)return;g.sessiz=!g.sessiz;g.mik?.getAudioTracks().forEach(t=>{t.enabled=!g.sessiz});arCiz()},
ardon(){if(GA){GA.kucuk=false;arCiz()}},
armesaj(){const g=GA;if(!g)return;arKucult();if(!(KS?.ad===g.u.ad&&sohAcik(KS)))A.sohbet({ad:g.u.ad})},
araizin(d,b){return is(b,'#dh',async()=>{const v=!B.arama_acik;await api('arama_ayar',{p_durum:v});B.arama_acik=v;ayarTaze()})}};
