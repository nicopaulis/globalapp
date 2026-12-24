const C='armador-v6',A=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png", "media/barbell-back-squat.mp4", "media/barbell-back-squat.jpg", "media/barbell-bench-press-122b71.mp4", "media/barbell-bench-press-122b71.jpg", "media/barbell-deadlift.mp4", "media/barbell-deadlift.jpg", "media/dumbbell-lateral-raise-27a4de.mp4", "media/dumbbell-lateral-raise-27a4de.jpg", "media/hammer-curls.mp4", "media/hammer-curls.jpg", "media/single-arm-dumbbell-row-legs-apart.mp4", "media/single-arm-dumbbell-row-legs-apart.jpg", "media/dumbbell-goblet-squat-202e4f.mp4", "media/dumbbell-goblet-squat-202e4f.jpg", "media/goblet-squat-with-kettlebell.mp4", "media/goblet-squat-with-kettlebell.jpg", "media/kettlebell-swing.mp4", "media/kettlebell-swing.jpg", "media/lat-pulldown.mp4", "media/lat-pulldown.jpg", "media/seated-cable-row-close-v-bar-bccf4f.mp4", "media/seated-cable-row-close-v-bar-bccf4f.jpg", "media/seated-machine-chest-press.mp4", "media/seated-machine-chest-press.jpg", "media/cable-lateral-raise.mp4", "media/cable-lateral-raise.jpg", "media/cable-rope-face-pull.mp4", "media/cable-rope-face-pull.jpg", "media/cable-tricep-pushdown.mp4", "media/cable-tricep-pushdown.jpg", "media/overhead-cable-rope-extension.mp4", "media/overhead-cable-rope-extension.jpg", "media/leg-extension.mp4", "media/leg-extension.jpg", "media/leg-press.mp4", "media/leg-press.jpg"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(A.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const rng=async q=>{const r=await caches.match(q.url,{ignoreSearch:true});if(!r)return fetch(q);const b=await r.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(q.headers.get('range')||''),s=m?+m[1]:0,e=m&&m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Range':'bytes '+s+'-'+e+'/'+b.byteLength,'Content-Length':String(e-s+1)}})};
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(e.request.headers.has('range')){e.respondWith(rng(e.request));return}
  const isHtml=e.request.mode==='navigate'||(e.request.headers.get('accept')||'').includes('text/html');
  if(isHtml){
    e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});return res}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
