const V='cr-v1';
const OCR=['ocr/pdf.min.js','ocr/pdf.worker.min.js','ocr/tesseract.min.js','ocr/worker.min.js','ocr/tesseract-core-lstm.wasm.js','ocr/tesseract-core-simd-lstm.wasm.js','ocr/lang/eng.traineddata.gz'];
const CORE=['./','index.html','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(CORE);for(const u of OCR){try{await c.add(u)}catch(_){}}})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const isOcr=r.url.includes('/ocr/');
 e.respondWith((async()=>{
  const c=await caches.open(V);
  if(isOcr){const m=await c.match(r,{ignoreSearch:true});if(m)return m;const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}
  try{
   const n=await Promise.race([fetch(r),new Promise((_,j)=>setTimeout(j,4000))]);
   if(n&&n.ok)c.put(r,n.clone());return n;
  }catch(_){const m=await c.match(r,{ignoreSearch:true})||await c.match('index.html');if(m)return m;throw _}
 })());
});
