'use strict';
const PREFIX='kodai-portal-',VERSION='__BUILD_ID__',CACHE=PREFIX+VERSION;
const SHELL=['project-identity.js','project-personalities.css','project-transitions.js','project-transitions.css','project-pages.js','project-page.css','project.html','project-en.html','refinements.css','live-previews.js','live-previews.css','portal-tools-core.js','portal-tools.js','portal-tools.css','qrcodegen.js','health.json','contact.html','contact-en.html','contact.js','contact.css','./','index.html','en.html','style.css','mobile.css','app.js','settings.js','content.js','content.json','effects.js','mobile.js','presentation.js','advanced-effects.js','pwa.js','layout-polish.css','layout-polish.js','advanced-model.js','advanced-runtime.js','advanced-settings.js','advanced-settings.css','preview-settings.js','brand-intro.js','monitor.js','manifest.webmanifest','favicon.svg','assets/icons/icon-192.png','assets/icons/icon-512.png','privacy.js','privacy-ui.js','privacy.css','privacy.html','privacy-en.html'];
const options=new URL(self.location.href).searchParams,expires=Number(options.get('expires'));
let enabled=options.get('offline')==='1'&&expires>Date.now();
const permitted=()=>enabled&&expires>Date.now();
const pending=new Set();
function track(promise){pending.add(promise);promise.finally(()=>pending.delete(promise)).catch(()=>{});return promise;}
async function clearOwned(){await Promise.allSettled([...pending]);for(const key of await caches.keys())if(key.startsWith(PREFIX))await caches.delete(key);}
self.addEventListener('install',event=>{if(enabled)event.waitUntil(track(caches.open(CACHE).then(async cache=>{if(enabled)await cache.addAll(SHELL);if(!enabled)await caches.delete(CACHE);})));});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&(!enabled||key!==CACHE))await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('message',event=>{if(event.data==='SKIP_WAITING')self.skipWaiting();if(event.data?.type==='PRIVACY_DISABLE'){enabled=false;event.waitUntil(clearOwned());}});
self.addEventListener('fetch',event=>{
 if(!permitted())enabled=false;
 const url=new URL(event.request.url);if(url.pathname.includes('/assets/live-previews/')&&url.pathname.endsWith('.mp4'))return; // Recordings stay network-only; offline uses the screenshot.
 if(!enabled||event.request.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 event.respondWith((async()=>{try{const response=await fetch(event.request);if(enabled&&response.ok&&response.type!=='opaque'){const copy=response.clone();event.waitUntil(track((async()=>{if(!enabled)return;const cache=await caches.open(CACHE);if(!enabled){await caches.delete(CACHE);return;}await cache.put(event.request,copy);if(!enabled){await caches.delete(CACHE);return;}const keys=await cache.keys();if(keys.length>130){const shellPaths=new Set(SHELL.map(p=>new URL(p,self.registration.scope).href));const stale=keys.filter(key=>!shellPaths.has(key.url));await Promise.all(stale.slice(0,keys.length-130).map(key=>cache.delete(key)));}})()));}return response;}catch{if(!enabled)return Response.error();const cache=await caches.open(CACHE);const saved=await cache.match(event.request);if(saved)return saved;if(event.request.mode==='navigate')return(await cache.match(url.pathname.endsWith('en.html')?'en.html':'index.html'))||Response.error();return Response.error();}})());
});
