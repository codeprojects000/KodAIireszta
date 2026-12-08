'use strict';
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory;else root.portalPrivacy=factory(root);})(typeof window==='object'?window:globalThis,function(env){
 const KEY='kodai-privacy-choice-v1',VERSION=1,TTL=180*86400000;
 const now=()=>Date.now(),owned=key=>typeof key==='string'&&key.startsWith('portal-');
 let nativeLocal,nativeSession,choice=null,persistent=true;
 try{nativeLocal=env.localStorage;const raw=JSON.parse(nativeLocal.getItem(KEY));if(raw&&raw.version===VERSION&&typeof raw.personalization==='boolean'&&typeof raw.offline==='boolean'&&Number.isFinite(raw.at)&&raw.at<=now()&&now()-raw.at<TTL)choice=raw;}catch{}
 try{nativeSession=env.sessionStorage;}catch{}
 const memories=[new Map(),new Map()];
 const allowed=()=>choice?.personalization===true;
 function adapter(native,memory){return {get length(){return allowed()&&native?Array.from({length:native.length},(_,i)=>native.key(i)).filter(owned).length:memory.size;},key(i){return (allowed()&&native?Array.from({length:native.length},(_,j)=>native.key(j)).filter(owned):[...memory.keys()])[i]??null;},getItem(key){if(!owned(key))return null;if(allowed()&&native)return native.getItem(key);return memory.get(key)??null;},setItem(key,value){if(!owned(key))throw Error('Unsupported storage key');if(allowed()&&native)native.setItem(key,String(value));else memory.set(key,String(value));},removeItem(key){if(!owned(key))return;memory.delete(key);if(allowed()&&native)native.removeItem(key);}};}
 function purge(){for(const native of [nativeLocal,nativeSession]){if(!native)continue;const keys=Array.from({length:native.length},(_,i)=>native.key(i));for(const key of keys)if(owned(key))native.removeItem(key);}memories.forEach(m=>m.clear());}
 function ownWorker(registration){try{const url=new URL(registration.active?.scriptURL||registration.waiting?.scriptURL||registration.installing?.scriptURL);return url.origin===env.location.origin&&url.pathname===new URL('sw.js',env.location.href).pathname;}catch{return false;}}
 async function clearOffline(){let detached=false;
  if(env.navigator?.serviceWorker){const registrations=await env.navigator.serviceWorker.getRegistrations();for(const registration of registrations)if(ownWorker(registration)){for(const worker of [registration.active,registration.waiting,registration.installing])worker?.postMessage({type:'PRIVACY_DISABLE'});await registration.unregister();detached=true;}}
  if(env.caches){for(const key of await env.caches.keys())if(key.startsWith('kodai-portal-'))await env.caches.delete(key);}
  return detached;
 }
 async function choose(value){const next={version:VERSION,personalization:value.personalization===true,offline:value.offline===true,at:now()};
  // Disable writes immediately, including while asynchronous cache cleanup runs.
  choice=next;if(!next.personalization)purge();if(!next.offline)await clearOffline();
  try{if(!nativeLocal)throw Error();nativeLocal.setItem(KEY,JSON.stringify(next));persistent=true;}catch{persistent=false;}
  env.dispatchEvent?.(new env.Event('portalprivacychange'));return persistent;
 }
 async function erase(){choice=null;purge();await clearOffline();nativeLocal?.removeItem(KEY);env.dispatchEvent?.(new env.Event('portalprivacychange'));}
 const api={local:adapter(nativeLocal,memories[0]),session:adapter(nativeSession,memories[1]),allowed,offline:()=>choice?.offline===true,get:()=>choice?{...choice}:null,choose,erase,clearOffline,storageKey:KEY};
 env.addEventListener?.('storage',event=>{if(event.key===KEY||event.key===null)env.location.reload();});
 return api;
});
