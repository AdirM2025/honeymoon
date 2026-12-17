// Offline-first worker for this page only (own scope, overrides the parent worker)
const CACHE='liron-1797541998';
const FILES=["./", "index.html", "song1b.mp3", "song2.mp3", "img/degree.jpg", "img/invite.jpg", "img/n1.jpg", "img/n10.jpg", "img/n11.jpg", "img/n12.jpg", "img/n13.jpg", "img/n14.jpg", "img/n15.jpg", "img/n16.jpg", "img/n17.jpg", "img/n18.jpg", "img/n19.jpg", "img/n2.jpg", "img/n20.jpg", "img/n21.jpg", "img/n3.jpg", "img/n4.jpg", "img/n5.jpg", "img/n6.jpg", "img/n7.jpg", "img/n8.jpg", "img/n9.jpg", "img/p0.jpg", "img/p10.jpg", "img/p11.jpg", "img/p12.jpg", "img/p13.jpg", "img/p14.jpg", "img/p15.jpg", "img/p16.jpg", "img/p17.jpg", "img/p18.jpg", "img/p19.jpg", "img/p2.jpg", "img/p20.jpg", "img/p21.jpg", "img/p22.jpg", "img/p23.jpg", "img/p24.jpg", "img/p25.jpg", "img/p26.jpg", "img/p27.jpg", "img/p28.jpg", "img/p29.jpg", "img/p3.jpg", "img/p30.jpg", "img/p31.jpg", "img/p32.jpg", "img/p33.jpg", "img/p34.jpg", "img/p35.jpg", "img/p36.jpg", "img/p37.jpg", "img/p38.jpg", "img/p39.jpg", "img/p4.jpg", "img/p40.jpg", "img/p41.jpg", "img/p42.jpg", "img/p43.jpg", "img/p44.jpg", "img/p45.jpg", "img/p47.jpg", "img/p48.jpg", "img/p5.jpg", "img/p50.jpg", "img/p51.jpg", "img/p52.jpg", "img/p53.jpg", "img/p54.jpg", "img/p55.jpg", "img/p56.jpg", "img/p57.jpg", "img/p58.jpg", "img/p59.jpg", "img/p6.jpg", "img/p60.jpg", "img/p61.jpg", "img/p62.jpg", "img/p63.jpg", "img/p64.jpg", "img/p65.jpg", "img/p66.jpg", "img/p67.jpg", "img/p68.jpg", "img/p7.jpg", "img/p70.jpg", "img/p71.jpg", "img/p72.jpg", "img/p73.jpg", "img/p8.jpg", "img/p9.jpg", "img/ring.webp"];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);for(const f of FILES){try{await c.add(new Request(f,{cache:'reload'}))}catch(x){}}await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys()){if(k.startsWith('liron-')&&k!==CACHE)await caches.delete(k)}await self.clients.claim()})())});
async function ranged(req,res){
  const m=/bytes=(\d*)-(\d*)/.exec(req.headers.get('range')||'');
  if(!m||!res)return res;
  const buf=await res.arrayBuffer(),n=buf.byteLength;
  let s=m[1]===''?Math.max(0,n-parseInt(m[2],10)):parseInt(m[1],10);
  let en=m[1]===''||m[2]===''?n-1:Math.min(parseInt(m[2],10),n-1);
  if(s>en||s>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
  return new Response(buf.slice(s,en+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Content-Length':String(en-s+1),'Content-Range':'bytes '+s+'-'+en+'/'+n,'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin===location.origin){
    e.respondWith((async()=>{
      const c=await caches.open(CACHE);
      if(req.mode==='navigate'){
        try{const r=await fetch(req);if(r.ok)c.put('index.html',r.clone());return r}catch(x){return (await c.match('index.html'))||(await c.match('./'))}
      }
      const hit=await c.match(req,{ignoreSearch:true,ignoreVary:true});
      if(hit)return req.headers.get('range')?ranged(req,hit):hit;
      try{const r=await fetch(req);if(r.ok&&r.status===200&&!req.headers.get('range'))c.put(req,r.clone());return r}catch(x){return Response.error()}
    })());
  } else if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith((async()=>{
      const c=await caches.open(CACHE),hit=await c.match(req);
      const net=fetch(req).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r}).catch(()=>null);
      return hit||(await net)||Response.error();
    })());
  }
});
