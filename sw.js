// Uygulama kapalıyken gelen bildirimi gösterir; açılış hızlı olsun diye herkese açık site dosyalarını telefonda tutar. Mesaj, yazı, profil saklamaz.
const DEPO='site1',KOK=new URL('./',self.location).href,YEREL=self.location.hostname==='127.0.0.1';
const surumlu=u=>u.origin===self.location.origin&&/^\?v=\w+$/.test(u.search);
// yeni sürüm varsa önce dosyaları, en son sayfayı kaydeder: yarım sürüm açılmaz
const tazele=async()=>{const d=await caches.open(DEPO),r=await fetch(KOK,{cache:'no-cache'});if(!r.ok)return;const t=await r.clone().text(),e=await d.match(KOK);if(e&&await e.text()===t)return;
 const l=[...t.matchAll(/(?:src|href)="([\w.]+\?v=\w+)"/g)].map(m=>new URL(m[1],KOK).href);await Promise.all(l.map(async u=>{if(!await d.match(u))await d.add(new Request(u,{cache:'no-cache'}))}));await d.put(KOK,r);
 for(const k of await d.keys())if(surumlu(new URL(k.url))&&!l.includes(k.url))await d.delete(k);
 // eski sürüm açıksa haber ver: uygulama yeni açıldıysa kendini bir kez yeniler
 if(e)(await self.clients.matchAll({type:'window'})).forEach(c=>c.postMessage({surum:1}))};
const sakla=async q=>{const d=await caches.open(DEPO),e=await d.match(q);if(e)return e;const r=await fetch(q);if(r.ok||r.type==='opaque')await d.put(q,r.clone());return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(YEREL||q.method!=='GET')return;
 if(q.mode==='navigate'){if(u.href.split('#')[0]!==KOK)return;const y=tazele().catch(()=>{});e.waitUntil(y);e.respondWith(caches.open(DEPO).then(d=>d.match(KOK)).then(r=>r||fetch(q)));return}
 if(surumlu(u)||u.href.startsWith('https://cdn.jsdelivr.net/npm/@supabase/')||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith(sakla(q))});
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const acik=()=>self.clients.matchAll({type:'window',includeUncontrolled:true});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()||{}}catch(x){}
 e.waitUntil(acik().then(l=>{l.forEach(c=>c.postMessage({yenile:1}));
  // uygulama ekranda açıksa mesaj için ötme (iPhone her bildirimin gösterilmesini şart koşar)
  if(d.s&&l.some(c=>c.visibilityState==='visible')&&!/iPhone|iPad|Macintosh/.test(navigator.userAgent))return;
  // geç ulaşan arama bildirimi artık çalmıyordur
  const ar=d.y==='arama',gec=ar&&d.z&&Date.now()>d.z;if(gec){d.m=d.b.replace(' seni arıyor',' seni aradı.');d.b='Cevapsız arama';d.y='mesaj'}
  return self.registration.showNotification(d.b||'Adliyeci',{body:d.m||'Yeni bir bildirimin var.',...(ar&&!gec?{requireInteraction:true,vibrate:[400,200,400,200,400,200,400]}:{}),icon:'ikon-192.png',lang:'tr',data:{y:d.y||''},...(d.e?{tag:d.e,renotify:true}:{})})}))});
self.addEventListener('notificationclick',e=>{const y=e.notification.data?.y||'';e.notification.close();
 e.waitUntil(acik().then(l=>{if(!l[0])return self.clients.openWindow(y?'./?ac='+y:'./');if(y)l[0].postMessage({ac:y});return l[0].focus()}))});
