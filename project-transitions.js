'use strict';
(function(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),override=document.createElement('style');override.id='project-transition-policy';document.head.append(override);
 const main=document.getElementById('project-page');let named=[],generation=0;
 function allowed(){if(reduced.matches)return false;if(window.portalSettings?.allowMotion)return window.portalSettings.allowMotion()&&window.portalAdvanced?.get().transitions!==false;try{const basic=JSON.parse(window.portalPrivacy?.local.getItem('portal-site-settings-v1')||'null'),advanced=JSON.parse(window.portalPrivacy?.local.getItem('portal-advanced-v1')||'null');return basic?.effects!=='off'&&!basic?.focus&&advanced?.transitions!==false;}catch{return true;}}
 function reconcile(){override.textContent=allowed()?'':'@view-transition{navigation:none;}';}
 function clear(expected){if(typeof expected==='number'&&expected!==generation)return;for(const n of named)n.style.removeProperty('view-transition-name');named=[];}
 function idFrom(value){try{const u=new URL(value,location.href);if(u.origin!==location.origin)return null;const m=u.pathname.match(/\/(?:projekty|projects)\/([a-zA-Z0-9_-]{1,240})\/(?:index\.html)?$/);if(m)return m[1];if(/\/project(?:-en)?\.html$/.test(u.pathname)){const id=u.searchParams.get('id');return /^[a-zA-Z0-9_-]{1,240}$/.test(id||'')?id:null;}}catch{}return null;}
 function nameCard(id){clear();const token=++generation;if(main||!allowed()||!id)return token;const card=document.getElementById('project-'+id);if(!card)return token;const media=card.querySelector('.live-preview-frame')||card.querySelector('.project-preview img'),title=card.querySelector('h3');if(media){media.style.viewTransitionName='project-media';named.push(media);}if(title){title.style.viewTransitionName='project-title';named.push(title);}return token;}
 function tolerateSkip(transition){transition.ready.catch(()=>{});transition.updateCallbackDone?.catch(()=>{});}
 document.addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!allowed())return;const a=e.target.closest('a.project-card-link,a.project-preview');if(a&&a.target!=='_blank')nameCard(idFrom(a.href));},{capture:false});
 addEventListener('pageswap',e=>{if(!e.viewTransition)return;tolerateSkip(e.viewTransition);const id=idFrom(e.activation?.entry?.url),token=id?nameCard(id):generation;e.viewTransition.finished.then(()=>clear(token),()=>clear(token));});
 addEventListener('pagereveal',e=>{if(!e.viewTransition){clear();return;}tolerateSkip(e.viewTransition);const token=!main?nameCard(idFrom(e.activation?.from?.url)):generation;e.viewTransition.finished.then(()=>clear(token),()=>clear(token));});
 reduced.addEventListener('change',reconcile);addEventListener('portalsettingschange',reconcile);addEventListener('portaladvancedchange',reconcile);reconcile();
})();
