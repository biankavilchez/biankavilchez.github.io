var C='bv-v5';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf('/imagenes/')<0)return;
  e.respondWith(caches.open(C).then(function(c){return c.match(e.request).then(function(r){
    return r||fetch(e.request).then(function(n){if(n.ok)c.put(e.request,n.clone());return n})})}));
});
