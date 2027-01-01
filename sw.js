const V="bc-e492028fda",PRODUITS="bc-produits-2026-12-24-fibres",CORE=["./", "manifest.webmanifest", "icones/piment-180.png", "icones/piment-192.png", "donnees/ciqual-en.js", "donnees/ciqual.js", "donnees/figtree-latin-300-normal.woff2", "donnees/figtree-latin-400-normal.woff2", "donnees/figtree-latin-500-normal.woff2", "donnees/figtree-latin-600-normal.woff2", "donnees/lecteur-code-barres.js", "donnees/plats-de-depart.js", "donnees/top.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bc-')&&n!==V&&n!==PRODUITS).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const put=(n,q,r)=>{if(r.ok){const c=r.clone();caches.open(n).then(x=>x.put(q,c)).catch(()=>{})}return r};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // page : reseau d'abord, copie locale si hors ligne ou trop lent
  if(e.request.mode==='navigate')return e.respondWith((async()=>{const k=await caches.match('./');const net=fetch('./',{cache:'no-cache'}).then(r=>put(V,'./',r));if(!k)return net;return Promise.race([net,new Promise(r=>setTimeout(()=>r(k),3000))]).catch(()=>k)})());
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>put(u.pathname.includes('/produits/')?PRODUITS:V,e.request,r))))});
