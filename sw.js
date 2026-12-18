// Uygulama kapalıyken gelen bildirimi gösterir. Sayfa ya da mesaj saklamaz.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const acik=()=>self.clients.matchAll({type:'window',includeUncontrolled:true});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()||{}}catch(x){}
 e.waitUntil(acik().then(l=>{l.forEach(c=>c.postMessage({yenile:1}));
  // uygulama ekranda açıksa mesaj için ötme (iPhone her bildirimin gösterilmesini şart koşar)
  if(d.s&&l.some(c=>c.visibilityState==='visible')&&!/iPhone|iPad|Macintosh/.test(navigator.userAgent))return;
  return self.registration.showNotification(d.b||'Adliyeci',{body:d.m||'Yeni bir bildirimin var.',icon:'ikon-192.png',lang:'tr',data:{y:d.y||''},...(d.e?{tag:d.e,renotify:true}:{})})}))});
self.addEventListener('notificationclick',e=>{const y=e.notification.data?.y||'';e.notification.close();
 e.waitUntil(acik().then(l=>{if(!l[0])return self.clients.openWindow(y?'./?ac='+y:'./');if(y)l[0].postMessage({ac:y});return l[0].focus()}))});
