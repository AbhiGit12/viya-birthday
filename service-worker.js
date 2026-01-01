
self.addEventListener('install',e=>{
 e.waitUntil(caches.open('bday').then(c=>c.addAll(['./','index.html'])))
})
