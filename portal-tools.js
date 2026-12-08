'use strict';
addEventListener('portalready',({detail:api})=>{
 const C=window.PortalToolsCore,{data}=api,en=document.documentElement.lang==='en',t=(pl,eng)=>en?eng:pl,$=id=>document.getElementById(id);
 const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
 const button=(label,fn)=>{const n=node('button',label,'soft-button');n.type='button';n.onclick=fn;return n;};
 const anchor=(label,url)=>{const a=node('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;};
 function dialog(title,cls=''){const d=node('dialog',null,'portal-tool-dialog '+cls),close=button('×',()=>d.close());close.className='tool-close';close.setAttribute('aria-label',t('Zamknij','Close'));const h=node('h2',title);h.id='tool-title-'+Math.random().toString(36).slice(2);d.setAttribute('aria-labelledby',h.id);d.append(close,h);d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();});document.body.append(d);return d;}
 const projects=new Map((data.projects||[]).map(p=>[p.id,p])),videos=new Map((data.posts||[]).map(p=>[p.videoId,p]));
 const detail=$('detail'),gallery=$('gallery'),app=dialog(t('Podgląd aplikacji','App preview'),'app-tool-dialog');
 const appNote=node('p'),appActions=node('div',null,'portal-tool-actions'),frameSlot=node('div');frameSlot.style.cssText='display:flex;flex:1;min-height:0';app.append(appNote,appActions,frameSlot);let frame=null,frameTimer;
 const nav={applying:false,openProject:p=>navigate({kind:'project',id:p.id}),openGallery:(p,index=0)=>navigate({kind:'gallery',id:p.id,index}),section:i=>navigate({kind:'section',id:i===1?'projekty':'materialy'})};window.portalNav=nav;
 if('scrollRestoration'in history)history.scrollRestoration='manual';
 function snapshot(){if(nav.applying)return;history.replaceState({...history.state,portalNavigation:{...(history.state?.portalNavigation||{}),y:scrollY,detailScroll:detail.scrollTop,galleryScroll:gallery.scrollTop,view:window.mobilePortal?.getView?.()}},'',location.href);}
 function navigate(route,{replace=false}={}){snapshot();const next=C.hash(route);if(next===location.hash&&!replace)return;const previous=history.state?.portalNavigation;const sameGallery=C.parse(location.hash).kind==='gallery'&&route.kind==='gallery';const state={...history.state,portalNavigation:{y:scrollY,parent:!replace,closeDepth:sameGallery?(previous?.closeDepth||1)+1:1,view:previous?.view}};history[replace?'replaceState':'pushState'](state,'',next||location.pathname+location.search);applyRoute(route,state.portalNavigation,false);}
 function closeRoute(){if(nav.applying)return;if(history.state?.portalNavigation?.parent)history.go(-(history.state.portalNavigation.closeDepth||1));else navigate({kind:'section',id:'projekty'},{replace:true});}
 function removeFrame(){clearTimeout(frameTimer);if(frame){frame.src='about:blank';frame.remove();frame=null;}}
 app.addEventListener('close',()=>{removeFrame();if(!app.open&&C.parse(location.hash).kind==='app')closeRoute();});
 for(const [d,kind]of [[detail,'project'],[gallery,'gallery']])d.addEventListener('close',()=>{if(!d.open&&C.parse(location.hash).kind===kind)closeRoute();});
 function openApp(project){removeFrame();app.querySelector('h2').textContent=project.title;frameSlot.replaceChildren();appActions.replaceChildren();const url=C.embeddable(project.url,location.origin);
  appNote.textContent=t('Uruchamiasz zewnętrzną aplikację. Obowiązują jej zasady prywatności. Jeśli podgląd jest pusty lub funkcja nie działa, otwórz aplikację w nowej karcie.','You are opening an external app under its own privacy rules. If the preview is blank or a feature fails, open the app in a new tab.');
  const external=C.webUrl(project.url);if(external)appActions.append(anchor(t('Otwórz w nowej karcie ↗','Open in a new tab ↗'),external));
  if(url){const start=()=>{removeFrame();frameSlot.replaceChildren();frame=document.createElement('iframe');frame.title=project.title;frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms');frame.setAttribute('allow',"camera 'none'; microphone 'none'; geolocation 'none'; clipboard-read 'none'; clipboard-write 'none'");frame.referrerPolicy='no-referrer';frame.src=url;frameSlot.append(frame);};appActions.append(button(t('Uruchom podgląd','Start preview'),start));frameSlot.append(node('p',t('Podgląd pobierze się dopiero po kliknięciu „Uruchom podgląd”.','The app loads only after you choose Start preview.')));}else frameSlot.append(node('p',t('Dla tego adresu podgląd jest niedostępny. Skorzystaj z nowej karty.','Preview is unavailable for this address. Open a new tab.')));
  app.showModal();
 }
 function applyRoute(route,state={},restore=false){nav.applying=true;try{
  const active=route.kind==='project'?detail:route.kind==='gallery'?gallery:route.kind==='app'?app:null;
  [detail,gallery,app].forEach(d=>{if(d!==active&&d.open)d.close();});
  const p=projects.get(route.id);
  if(['project','gallery','app'].includes(route.kind)){
   if(!p){navNotice(t('Tego projektu nie ma już w katalogu.','This project is no longer listed.'));return;}
   window.mobilePortal?.selectTab(1,false);
   if(route.kind==='project'){if(!detail.open||$('detail-title').textContent!==p.title)api.openProject(p);decorateDetail(p);detail.scrollTop=state.detailScroll||0;}
   if(route.kind==='gallery'){if(!gallery.open||api.getGallery().projectId!==p.id)api.openGallery(p);api.setGalleryIndex(route.index);gallery.scrollTop=state.galleryScroll||0;}
   if(route.kind==='app')openApp(p);
  }else if(route.kind==='video'){
   const post=videos.get(route.id);if(post){window.mobilePortal?.selectTab(0,false);$('video-'+post.videoId)?.scrollIntoView({block:'start'});}else navNotice(t('Tego filmu nie ma już na stronie.','This video is no longer listed.'));
  }
  else{if(['materialy','projekty'].includes(route.id))window.mobilePortal?.selectTab(route.id==='projekty'?1:0,false);if(!restore&&route.id)$(route.id)?.scrollIntoView({block:'start'});}
  requestAnimationFrame(()=>{if(restore&&Number.isFinite(state.y))scrollTo({top:state.y,behavior:'instant'});nav.applying=false;});
 }finally{requestAnimationFrame(()=>{nav.applying=false;});}}
 const notice=node('p',null,'portal-toast');notice.role='status';document.body.append(notice);let noticeTimer;
 function navNotice(message){notice.textContent=message;notice.classList.add('visible');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>notice.classList.remove('visible'),3500);}
 function decorateDetail(p){const actions=$('detail-link');if(!actions||actions.querySelector('.tools-detail'))return;const group=node('div',null,'portal-tool-actions tools-detail');group.append(button(t('Galeria','Gallery'),()=>navigate({kind:'gallery',id:p.id,index:0})),button(t('Udostępnij','Share'),()=>shareItem(p,'project')));actions.append(group);}
 addEventListener('portal-gallery-change',()=>{if(nav.applying)return;const s=api.getGallery();if(!s.projectId)return;const route={kind:'gallery',id:s.projectId,index:s.index};if(C.hash(route)!==location.hash)navigate(route);});
 const pop=()=>applyRoute(C.parse(location.hash),history.state?.portalNavigation||{},true);addEventListener('popstate',pop);addEventListener('hashchange',()=>{if(!nav.applying)pop();});
 let scrollFrame=0;addEventListener('scroll',()=>{if(scrollFrame||nav.applying)return;scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;snapshot();});},{passive:true});
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const u=new URL(a.href,location.href);if(u.origin!==location.origin||u.pathname!==location.pathname||!u.hash)return;const route=C.parse(u.hash);if(!route.id)return;e.preventDefault();navigate(route);});
 // One share panel for the page, project and both types of videos.
 const share=dialog(t('Udostępnij','Share')),shareTitle=node('p'),choice=node('select'),urlField=node('input');choice.setAttribute('aria-label',t('Rodzaj linku','Link type'));urlField.readOnly=true;urlField.setAttribute('aria-label',t('Link do udostępnienia','Share link'));const shareActions=node('div',null,'portal-tool-actions'),shareStatus=node('p',null,'portal-status'),qr=node('canvas');qr.hidden=true;shareStatus.role='status';share.append(shareTitle,choice,urlField,shareActions,qr,shareStatus);let currentShare=null;
 function selectedUrl(){return choice.value==='youtube'?C.webUrl(currentShare.item.url):C.pageLink(location.href,currentShare.type==='page'?{kind:'section',id:''}:{kind:currentShare.type==='project'?'project':'video',id:currentShare.type==='project'?currentShare.item.id:currentShare.item.videoId});}
 function syncShare(){urlField.value=selectedUrl()||'';email.href='mailto:?subject='+encodeURIComponent(currentShare.item.title||data.name)+'&body='+encodeURIComponent(urlField.value);qr.hidden=true;shareStatus.textContent='';}
 async function copy(){try{if(!navigator.clipboard||!isSecureContext)throw Error();await navigator.clipboard.writeText(urlField.value);shareStatus.textContent=t('Link skopiowany.','Link copied.');}catch{urlField.focus();urlField.select();shareStatus.textContent=t('Zaznaczyliśmy link. Skopiuj go ręcznie.','The link is selected. Copy it manually.');}}
 const native=button(t('Więcej aplikacji…','More apps…'),async()=>{try{await navigator.share({title:currentShare.item.title||data.name,url:urlField.value});shareStatus.textContent=t('Przekazano do menu udostępniania.','Passed to the sharing menu.');}catch(error){if(error.name!=='AbortError')shareStatus.textContent=t('Udostępnianie niedostępne. Skopiuj link lub użyj e-maila.','Sharing unavailable. Copy the link or use email.');}});native.hidden=typeof navigator.share!=='function';
 const email=node('a',t('E-mail','Email'));email.href='mailto:';email.onclick=()=>{email.href='mailto:?subject='+encodeURIComponent(currentShare.item.title||data.name)+'&body='+encodeURIComponent(urlField.value);};
 shareActions.append(native,button(t('Kopiuj link','Copy link'),copy),email,button(t('Kod QR','QR code'),()=>{try{const code=qrcodegen.QrCode.encodeText(urlField.value,qrcodegen.QrCode.Ecc.MEDIUM),scale=6,border=4;qr.width=qr.height=(code.size+2*border)*scale;const ctx=qr.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,qr.width,qr.height);ctx.fillStyle='#000';for(let y=0;y<code.size;y++)for(let x=0;x<code.size;x++)if(code.getModule(x,y))ctx.fillRect((x+border)*scale,(y+border)*scale,scale,scale);qr.hidden=false;qr.setAttribute('role','img');qr.setAttribute('aria-label',t('Kod QR wybranego linku','QR code for the selected link'));}catch{shareStatus.textContent=t('Nie udało się utworzyć QR. Skopiuj link.','Could not create QR. Copy the link instead.');}}));
 choice.onchange=syncShare;
 function shareItem(item,type){currentShare={item,type};shareTitle.textContent=item.title||data.name;choice.replaceChildren();for(const [value,label]of type==='video'?[['youtube','YouTube'],['page',t('Materiał na tej stronie','Material on this site')]]:[['page',t('Link do tej strony','Link to this site')]]){const option=node('option',label);option.value=value;choice.append(option);}choice.hidden=type!=='video';syncShare();share.showModal();}
 window.portalSharing={open:shareItem};
 for(const p of projects.values()){const card=$('project-'+p.id),actions=card?.querySelector('.project-actions');const tools=card?.querySelector('.item-tools');if(tools){const b=[...tools.querySelectorAll('button')].find(x=>x.textContent.includes(t('Udostępnij','Share')));if(b)b.onclick=()=>shareItem(p,'project');}}
 for(const p of videos.values()){const tools=$('video-'+p.videoId)?.querySelector('.item-tools');const b=tools&&[...tools.querySelectorAll('button')].find(x=>x.textContent.includes(t('Udostępnij','Share')));if(b)b.onclick=()=>shareItem(p,'video');}
 const siteButton=button(t('Udostępnij stronę','Share this site'),()=>shareItem({title:data.name},'page'));siteButton.className='site-share-button';document.querySelector('.footer-bottom')?.append(siteButton);
 // Client-side image failures keep cards usable; CI supplies durable repair/reporting.
 document.querySelectorAll('.card img,.post-card img,.short-card img').forEach(image=>image.addEventListener('error',()=>{if(image.dataset.fallback)return;image.dataset.fallback='true';image.removeAttribute('srcset');image.src='assets/branding/preview-unavailable.svg';},{once:true}));
 if(location.protocol!=='file:')fetch('health.json').then(r=>r.ok?r.json():null).then(report=>{for(const entry of report?.links||[]){if(!['broken'].includes(entry.status))continue;const p=[...projects.values()].find(p=>p.url===entry.url);const card=p&&$('project-'+p.id);if(card)card.append(node('span',t('Ostatnia kontrola: adres chwilowo niedostępny.','Last check: this address was unavailable.'),'link-health-warning'));}}).catch(()=>{});
 if(!history.state?.portalNavigation)history.replaceState({...history.state,portalNavigation:{y:scrollY,parent:false}},'',location.href);
 applyRoute(C.parse(location.hash),history.state.portalNavigation,false);
});
