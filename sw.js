self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
 let data={};try{data=event.data?.json()||{}}catch{}
 const test=data.tag==='renova-test';
 event.waitUntil(self.registration.showNotification('RENOVA',{
 body:test?'Test: Smartphone-Benachrichtigungen sind aktiv.':'Zahlungsziele oder Erstattungen stehen an. Öffne RENOVA für Details.',
 icon:'./icon.svg',tag:test?'renova-test':'renova-payment',data:{url:new URL('./?page=costs',self.registration.scope).href}
 }));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const target=new URL('./?page=costs',self.registration.scope).href;
 event.waitUntil((async()=>{
 const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 const existing=clients.find(c=>c.url.startsWith(self.registration.scope));
 if(existing){await existing.navigate(target);return existing.focus()}
 return self.clients.openWindow(target);
 })());
});
