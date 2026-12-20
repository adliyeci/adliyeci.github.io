// Adliyeci sesli arama. Ses telefonlar arasında şifreli gider ve aracı sunucudan geçer; hiçbir yere kaydedilmez.
// app.js'ten önce yüklenir; buradaki işlevler ancak uygulama açıldıktan sonra çağrılır.
let GA=null,GAs=0; // süren arama: {u, giden, as:'kur'|'caliyor'|'geliyor'|'baglan'|'acik', id, pc, mik, bas, sessiz, zayif}
Object.assign(IC,{tel:'M5 3.5h3.6l1.8 4.6-2.3 1.7a13 13 0 0 0 6.1 6.1l1.700-2.300 4.600 1.800V19a2 2 0 0 1-2.200 2A17 17 0 0 1 3 5.700 2 2 0 0 1 5 3.500z',mik:'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3',mikk:'M9 9v3a3 3 0 0 0 4.500 2.600M15 11V6a3 3 0 0 0-5.800-1M5.500 11.500a6.500 6.500 0 0 0 10 5.500M18.500 11.500a6.500 6.500 0 0 1-.6 2.700M12 18v3M4 4l16 16'});
const ARD=document.createElement('dialog'),ARB=document.createElement('button'),ARS=document.createElement('audio');
ARD.id='ard';ARD.tabIndex=-1;ARD.setAttribute('aria-label','Sesli arama');ARB.id='arb';ARB.dataset.a='ardon';ARB.hidden=true;ARS.autoplay=true;ARS.setAttribute('playsinline','');document.body.append(ARD,ARB,ARS);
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
async function arMik(){if(!navigator.mediaDevices?.getUserMedia||!window.RTCPeerConnection)throw new Error('Bu telefonun tarayıcısı sesli aramayı desteklemiyor.');return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false})}
async function arSunucu(ad){const {data,error}=await sb.functions.invoke('arama',{body:{ad}});if(error||!data?.iceServers){let m='';try{m=(await error.context.json()).hata}catch(e){}throw new Error(m||'Arama sunucusuna ulaşılamadı. Biraz sonra tekrar dene.')}return data}
function arPc(g,s){const pc=g.pc=new RTCPeerConnection({iceServers:s.iceServers,iceTransportPolicy:s.dogrudan?'all':'relay',bundlePolicy:'max-bundle'}); // yalnızca aracı sunucu: taraflar birbirinin IP adresini görmez
 for(const t of g.mik.getTracks())pc.addTrack(t,g.mik);pc.ontrack=e=>{ARS.srcObject=e.streams[0]||new MediaStream([e.track]);ARS.play().catch(()=>{})};
 pc.onconnectionstatechange=()=>{if(GA!==g)return;const d=pc.connectionState;if(d==='connected'){g.zayif=false;if(g.as!=='acik'){arSus();g.as='acik';g.bas=Date.now();arCiz();arUyanik(g)}}else if(d==='disconnected')g.zayif=true;else if(d==='failed')arBitir('Bağlantı koptu')};return pc}
// bağlantı adresleri tek seferde gönderilir: hepsi toplanınca ya da kısa bir süre sonra
const arTopla=pc=>new Promise((ok,ol)=>{const var_=()=>/a=candidate/.test(pc.localDescription?.sdp||'');let z1,z2;const bit=()=>{clearTimeout(z1);clearTimeout(z2);pc.onicegatheringstatechange=null;var_()?ok(pc.localDescription.sdp):ol(new Error('Arama sunucusuna ulaşılamadı. Biraz sonra tekrar dene.'))};pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')bit()};z1=setTimeout(()=>{if(var_())bit()},2000);z2=setTimeout(bit,8000);if(pc.iceGatheringState==='complete')bit()});
async function arUyanik(g){try{const k=await navigator.wakeLock?.request('screen');if(GA===g)g.kilit=k;else k?.release()}catch(e){}}

function arKapan(yazi){const g=GA;if(!g)return;GA=null;GAs++;arSus();g.mik?.getTracks().forEach(t=>t.stop());if(g.pc){g.pc.onconnectionstatechange=g.pc.ontrack=null;g.pc.close()}ARS.srcObject=null;g.kilit?.release().catch(()=>{});arBar();
 if(g.id)navigator.serviceWorker?.getRegistration().then(r=>r?.getNotifications({tag:'arama-'+g.u.ad})).then(l=>l?.forEach(n=>n.close())).catch(()=>{});
 if(ARD.open){g.son=yazi;arCiz(g);const n=GAs;setTimeout(()=>{if(!GA&&n===GAs)ARD.close()},/izni|ulaşılamadı|desteklemiyor/.test(yazi)?4500:1600)}else if(yazi!=='Görüşme bitti')toast(yazi);
 if(KS&&sohAcik(KS))sohYenile().catch(()=>{})}
function arBitir(yazi){const id=GA?.id;arKapan(yazi);if(id)return api('arama_bitir',{p_id:id}).catch(()=>{})}

// aramanın durumunu sunucudan izler: açıldı mı, kapandı mı
function arIzle(g){const t0=Date.now();let bag=0;const tur=async()=>{if(GA!==g)return;try{const d=await api('arama_durum',{p_id:g.id});if(GA!==g)return;
   if(d.durum>=2){arKapan(d.durum===2||g.as==='acik'?'Görüşme bitti':g.giden?'Cevap verilmedi':'Arama sona erdi');return}
   if(d.durum===1&&!g.giden&&g.as==='geliyor'){arKapan('Başka bir cihazda açtın');return}
   if(d.durum===1&&g.giden&&d.cevap&&g.as==='caliyor'){g.as='baglan';arSus();arCiz();await g.pc.setRemoteDescription({type:'answer',sdp:d.cevap})}}catch(e){if(GA===g&&/sona ermiş/.test(e.message)){arKapan('Görüşme bitti');return}}
  if(GA!==g)return;if(g.as==='caliyor'&&Date.now()-t0>45e3){arBitir('Cevap verilmedi');return}
  if(g.as==='baglan'){bag=bag||Date.now();if(Date.now()-bag>25e3){arBitir('Bağlantı kurulamadı');return}}
  if(g.as==='acik'&&Date.now()-g.bas>72e5){arBitir('Görüşme süresi doldu');return}
  setTimeout(tur,g.as==='acik'?4000:1500)};setTimeout(tur,1000)}

async function arBasla(u){if(GA){A.ardon();return}const g=GA={u,giden:true,as:'kur'};GAs++;arCiz();try{
  const [m,s]=await Promise.allSettled([arMik(),arSunucu(u.ad)]);if(m.status==='fulfilled'){if(GA!==g){m.value.getTracks().forEach(t=>t.stop());return}g.mik=m.value}if(GA!==g)return;if(m.reason)throw m.reason;if(s.reason)throw s.reason;
  const pc=arPc(g,s.value);await pc.setLocalDescription(await pc.createOffer());const t=await arTopla(pc);if(GA!==g)return;
  const id=await api('arama_baslat',{p_ad:u.ad,p_teklif:t});if(GA!==g){api('arama_bitir',{p_id:id}).catch(()=>{});return}g.id=id;g.as='caliyor';arCiz();arCal(false);arIzle(g)}catch(e){if(GA===g)arBitir(arHata(e))}}
async function arAc(){const g=GA;if(!g||g.as!=='geliyor')return;g.as='baglan';arSus();arCiz();try{
  const [m,s,d]=await Promise.allSettled([arMik(),arSunucu(g.u.ad),api('arama_durum',{p_id:g.id})]);if(m.status==='fulfilled'){if(GA!==g){m.value.getTracks().forEach(t=>t.stop());return}g.mik=m.value}if(GA!==g)return;for(const x of [m,s,d])if(x.reason)throw x.reason;if(!d.value.teklif)throw new Error('Arama sona ermiş.');
  const pc=arPc(g,s.value);await pc.setRemoteDescription({type:'offer',sdp:d.value.teklif});await pc.setLocalDescription(await pc.createAnswer());const t=await arTopla(pc);if(GA!==g)return;await api('arama_cevapla',{p_id:g.id,p_cevap:t})}catch(e){if(GA===g)arBitir(arHata(e))}}

// biri arıyor mu: uygulama açıkken birkaç saniyede bir ve bildirim gelince hemen bakılır
let arBakiyor=false;
async function aramaBak(){if(!B?.arama||!B.arama_acik||GA||arBakiyor||document.hidden)return;arBakiyor=true;try{const r=await api('arama_bak');if(r&&!GA&&B){const g=GA={u:r.u,id:r.id,as:'geliyor'};GAs++;arCiz();arCal(true);arIzle(g)}}catch(e){}finally{arBakiyor=false}}
setInterval(aramaBak,6000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){aramaBak();if(GA?.as==='acik')arUyanik(GA)}});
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
