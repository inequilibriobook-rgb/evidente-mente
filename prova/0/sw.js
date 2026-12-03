/* Scanner della Scientifica: la memoria del telefono (scritto dal motore, non a mano) */
const QUI='|'+self.registration.scope,E='evidente-0-20261203-233136'+QUI,FILE=["index.html", "fonti/big-shoulders-display-latin-700-normal.woff2", "fonti/big-shoulders-display-latin-800-normal.woff2", "fonti/caveat-latin-600-normal.woff2", "fonti/ibm-plex-mono-latin-500-normal.woff2", "fonti/ibm-plex-sans-latin-400-normal.woff2", "fonti/ibm-plex-sans-latin-600-normal.woff2", "fonti/ibm-plex-serif-latin-400-italic.woff2", "fonti/ibm-plex-serif-latin-400-normal.woff2", "img/codex_d_biglietti_2x2.jpg", "img/codex_d_cassaforte.jpg", "img/codex_d_chiavi_carlo.jpg", "img/codex_d_cucina_dopo.jpg", "img/codex_d_cucina_prima.jpg", "img/codex_d_fazzoletti.jpg", "img/codex_d_firme.jpg", "img/codex_d_libreria.jpg", "img/codex_d_orologio.jpg", "img/codex_d_studio.jpg", "img/codex_villa.jpg", "img/d_telefono.jpg", "img/distintivo.webp", "img/e_2145.jpg", "img/e_vista_cell.jpg", "img/e_vuota.jpg", "img/luce_0.png", "img/sfondo.jpg", "img/sfondo_giorno.jpg", "img/taccuino.webp", "audio/amb_pioggia.mp3", "audio/amb_vento.mp3", "audio/benv/pagina_1.mp3", "audio/benv/pagina_2.mp3", "audio/benv/pagina_3.mp3", "audio/come/passo_1.mp3", "audio/come/passo_2.mp3", "audio/come/passo_3.mp3", "audio/come/passo_4.mp3", "audio/come/passo_5.mp3", "audio/come/passo_6.mp3", "audio/come/passo_7.mp3", "audio/come/passo_8.mp3", "audio/fx_giusto.mp3", "audio/fx_sbagliato.mp3", "audio/fx_scanner.mp3", "audio/fx_scatto.mp3", "audio/fx_vento.mp3", "audio/fx_vento_forte.mp3", "audio/musica.mp3", "audio/voce_copertina.mp3", "jsqr.min.js"];      /* la memoria porta il nome dell'indirizzo: la demo e la prova non si cancellano a vicenda */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(kk=>Promise.all(kk.filter(k=>k.indexOf('evidente-0-')===0&&k.slice(-QUI.length)===QUI&&k!==E).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data!=='tutto')return;e.waitUntil((async()=>{const c=await caches.open(E);let n=0;
  for(const f of FILE){try{if(!(await c.match(f))){const r=await fetch(f,{cache:'no-cache'});if(r.status===200)await c.put(f,r)}n++}catch(_){}}
  (await self.clients.matchAll()).forEach(x=>x.postMessage({pronti:n,tutti:FILE.length}))})())});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(E),chiave=u.pathname.slice(-1)==='/'?u.pathname+'index.html':u.pathname,pezzo=q.headers.get('range');
    try{const copia=await c.match(chiave),rete=fetch(q);rete.catch(()=>{});
      const r=copia?await Promise.race([rete,new Promise((_,no)=>setTimeout(()=>no(new Error('lenta')),3500))]):await rete;
      if(r&&r.status===200&&!pezzo)c.put(chiave,r.clone()).catch(()=>{});
      return r}
    catch(_){const m=await c.match(chiave);
      if(!m)return new Response('Senza rete: questa parte non è ancora in memoria.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
      if(!pezzo)return m;
      const buf=await m.arrayBuffer(),mm=/bytes=(\d+)-(\d*)/.exec(pezzo)||[0,0,''],a=+mm[1],b=mm[2]?Math.min(+mm[2],buf.byteLength-1):buf.byteLength-1;
      return new Response(buf.slice(a,b+1),{status:206,headers:{'Content-Type':m.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+a+'-'+b+'/'+buf.byteLength,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}})}})())});
