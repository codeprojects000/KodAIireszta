'use strict';
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.PortalToolsCore=factory();})(typeof window==='object'?window:globalThis,function(){
 const id=value=>typeof value==='string'&&/^[\w.-]{1,160}$/.test(value);
 function parse(hash){const raw=String(hash||'').replace(/^#/,''),q=new URLSearchParams(raw);if(id(q.get('projekt')))return{kind:q.get('widok')==='aplikacja'?'app':q.get('widok')==='galeria'?'gallery':'project',id:q.get('projekt'),index:Math.max(0,Math.min(999,Math.floor(Number(q.get('ekran')))||0))};if(id(q.get('film')))return{kind:'video',id:q.get('film')};if(raw.startsWith('project-')&&id(raw.slice(8)))return{kind:'project',id:raw.slice(8)};if(raw.startsWith('video-')&&id(raw.slice(6)))return{kind:'video',id:raw.slice(6)};return{kind:'section',id:['materialy','projekty','shorts','o-mnie','ulubione'].includes(raw)?raw:''};}
 function hash(route){if(['project','app','gallery'].includes(route.kind)){if(!id(route.id))throw Error('Invalid project');const q=new URLSearchParams({projekt:route.id});if(route.kind!=='project')q.set('widok',route.kind==='app'?'aplikacja':'galeria');if(route.kind==='gallery')q.set('ekran',String(Math.max(0,Math.floor(route.index)||0)));return '#'+q;}if(route.kind==='video'&&id(route.id))return '#film='+route.id;return route.id?'#'+route.id:'';}
 function pageLink(base,route){const url=new URL(base);url.search='';url.hash=hash(route);return url.href;}
 function webUrl(value){try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password?u.href:null;}catch{return null;}}
 function embeddable(value,origin){try{const u=new URL(value);return u.protocol==='https:'&&u.hostname==='codeprojects000.github.io'&&u.origin!==origin&&!u.username&&!u.password?u.href:null;}catch{return null;}}
 return{parse,hash,pageLink,webUrl,embeddable};
});
