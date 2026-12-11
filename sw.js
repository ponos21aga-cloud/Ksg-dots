const CACHE='pokrov-dota-v082';
const ASSETS=['./','./index.html','./styles.css','./styles-sulfur-violet.css','./styles-visual-cards.css','./styles-personal-builds.css','./app.js','./guide.js','./manifest.webmanifest','./version.json','./data/dota-stats.json','./data/guide-data.json'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==location.origin)return;
 if(url.pathname.includes('/data/')){event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));return;}
 event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));return res;})));
});
