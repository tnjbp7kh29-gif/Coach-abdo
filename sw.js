// Offline copy of the site.
// Online: every file is checked with the server first, so a new publish shows up on the next open.
// Offline (or when the network is too slow): the saved copy is used.
// Nothing to edit here when exercises change: the file list is read from index.html and exercises.js.
const CACHE="coach-abdo";
const WAIT={gif:1500,other:4000}; // ms to wait for the network before using the saved copy
const REST=30000; // after one slow answer, use saved copies at once for this long
const HOME=new URL("./",self.location).href;

const path=u=>new URL(u,HOME).pathname;
async function save(cache,url,res){
  await cache.put(url,res);
  for(const k of await cache.keys())if(k.url!==url&&path(k.url)===path(url))await cache.delete(k); // drop the older ?v= copy
}
const saved=async(cache,url)=>await cache.match(url)||await cache.match(url,{ignoreSearch:true});

// save everything the site needs; downloads only what is missing
async function sync(){
  const cache=await caches.open(CACHE);
  const get=async url=>{
    const have=await cache.match(url);if(have)return have;
    const res=await fetch(url);if(!res.ok)throw new Error(url+" "+res.status);
    await save(cache,url,res.clone());return res;};
  const html=await (await get(HOME)).text();
  const core=[...html.matchAll(/(?:src|href)="([^":#]+)"|url\(([^)"':]+)\)/g)].map(m=>new URL(m[1]||m[2],HOME).href).filter(u=>u.startsWith(HOME)&&u!==HOME);
  await Promise.all([...new Set(core)].map(get));
  const list=core.find(u=>path(u).endsWith("/exercises.js"));
  const gifs=[...(await (await get(list)).text()).matchAll(/gif:\s*"([^"]+\.\w+)"/g)].map(m=>new URL(m[1],HOME).href);
  const done=await Promise.allSettled(gifs.map(get)); // one missing picture must not block the rest
  const keep=new Set([HOME,...core,...gifs].map(path));
  for(const k of await cache.keys())if(!keep.has(path(k.url)))await cache.delete(k);
  return done.every(d=>d.status==="fulfilled");
}

self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(sync());});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("message",e=>{if(e.data==="sync")e.waitUntil(sync().catch(()=>{}));});

let slowUntil=0;
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET"||!req.url.startsWith(HOME)||req.headers.has("range"))return;
  const url=req.mode==="navigate"?HOME:req.url.split("#")[0];
  const net=(async()=>{const res=await fetch(url,{cache:"no-cache"});
    if(res.ok)await save(await caches.open(CACHE),url,res.clone());
    return res;})();
  e.waitUntil(net.catch(()=>{})); // a slow answer still updates the saved copy
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE),old=await saved(cache,url);
    if(!old)return net;
    if(Date.now()<slowUntil&&req.cache!=="no-cache")return old; // the page's own update check always asks the server
    let timer;
    const late=new Promise(r=>{timer=setTimeout(()=>{slowUntil=Date.now()+REST;r(null);},/\.gif$/.test(path(url))?WAIT.gif:WAIT.other);});
    const res=await Promise.race([net,late]).catch(()=>null);clearTimeout(timer);
    return res&&res.ok?res:old;
  })());
});
