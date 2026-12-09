'use strict';
(function(){
 const en=document.documentElement.lang==='en',valid=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,240}$/.test(id);
 window.portalProjectUrl=(project,english=en)=>{if(!valid(project?.id))return english?'en.html#projekty':'index.html#projekty';return document.documentElement.dataset.projectPages==='static'?(english?'projects/':'projekty/')+encodeURIComponent(project.id)+'/':(english?'project-en.html':'project.html')+'?id='+encodeURIComponent(project.id);};
 window.portalPreviewArrow=(button,right)=>{if(!button)return;button.classList.toggle('preview-arrow-right',right);button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5m7-7-7 7 7 7"/></svg>';};
 const main=document.getElementById('project-page');if(!main)return;
 const get=id=>document.getElementById(id),t=(pl,eng)=>en?eng:pl;
 const web=value=>{try{const u=new URL(value,document.baseURI);return ['https:','http:'].includes(u.protocol)?u.href:null;}catch{return null;}};
 function unavailable(){main.removeAttribute('aria-busy');get('project-name').textContent=t('Projekt niedostępny','Project unavailable');get('project-description').textContent=t('Ten projekt nie jest obecnie na stronie. Wróć do listy, aby zobaczyć pozostałe aplikacje.','This project is not currently listed. Return to the list to see the other apps.');get('project-launch').hidden=true;get('project-page-gallery').hidden=true;get('project-details').textContent='';if(get('project-story'))get('project-story').replaceChildren();}
 async function start(){let project;const seed=get('project-page-data');
  if(seed){try{project=JSON.parse(seed.textContent);}catch{}}
  if(!project){const id=new URLSearchParams(location.search).get('id');if(!valid(id)){unavailable();return;}let data=window.PORTAL_CONTENT;try{const response=await fetch(new URL('content.json',document.baseURI));if(response.ok)data=await response.json();}catch{}project=(en?data?.en?.projects:data?.projects)?.find(p=>p.id===id);}
  if(!project||project.portalHidden===true||!valid(project.id)){unavailable();return;}
  document.title=project.title+' — Kod, AI i reszta';get('project-name').textContent=project.title;get('project-category').textContent=project.category||'';get('project-description').textContent=project.description||'';get('project-details').textContent=project.details||project.description||'';
  const story=get('project-story');if(story&&window.PortalProjectStory){let materials=project.storyMaterials;if(!materials&&!story.children.length){const load=async file=>{try{const r=await fetch(new URL(file,document.baseURI));if(r.ok)return await r.json();}catch{}return {version:1,repos:{}};};const [media,sources]=await Promise.all([load('project-story-media.json'),load('project-story-sources.json')]);materials={media,sources};}if(!story.children.length)story.innerHTML=window.PortalProjectStory.render(project,en,materials);window.PortalProjectStory.mount(story);}
  const appearance=window.PortalProjectIdentity?.get(project)||{style:'workshop',accent:'#39decf'};main.dataset.projectStyle=appearance.style;main.style.setProperty('--project-accent',appearance.accent);
  const launch=web(project.url);get('project-launch').hidden=!launch;if(launch)get('project-launch').href=launch;
  const other=get('project-other-language');other.href=window.portalProjectUrl(project,!en);get('project-current-language').href=window.portalProjectUrl(project,en);
  const pictures=window.portalLivePreviews?.pictures(project)||(project.gallery||[{image:project.image,caption:project.title}]),image=get('project-page-image'),video=get('project-page-video'),counter=get('project-page-caption'),dots=get('project-page-dots');let index=0;
  function stop(){video.pause();video.removeAttribute('src');video.load();video.hidden=true;}
  function paint(){stop();const item=pictures[index];image.hidden=!!item.video;if(item.video){video.src=item.video;video.hidden=false;video.muted=true;}else{const src=web(item.image);image.src=src||'assets/branding/preview-unavailable.svg';image.alt=item.caption||project.title;}
   counter.textContent=`${index+1} / ${pictures.length} · `+(en?(item.captionEn||item.caption||project.title):(item.caption||project.title));[...dots.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));const hash=index?'#media='+index:'';history.replaceState(null,'',location.pathname+location.search+hash);
  }
  pictures.forEach((item,i)=>{const b=document.createElement('button');b.type='button';b.textContent=item.video?'▶':String(i+1).padStart(2,'0');b.setAttribute('aria-label',(item.video?t('Film','Video'):t('Zdjęcie','Image'))+' '+(i+1));b.onclick=()=>{index=i;paint();};dots.append(b);});
  const prev=get('project-page-prev'),next=get('project-page-next');window.portalPreviewArrow(prev,false);window.portalPreviewArrow(next,true);prev.disabled=next.disabled=pictures.length<2;prev.onclick=()=>{index=(index-1+pictures.length)%pictures.length;paint();};next.onclick=()=>{index=(index+1)%pictures.length;paint();};
  image.onerror=()=>{if(image.dataset.fallback)return;image.dataset.fallback='true';image.src='assets/branding/preview-unavailable.svg';};
  get('project-page-gallery').addEventListener('keydown',e=>{if(e.target.closest('video'))return;if(e.key==='ArrowLeft'){e.preventDefault();prev.click();}if(e.key==='ArrowRight'){e.preventDefault();next.click();}});
  let point=null;image.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')point={x:e.clientX,y:e.clientY};});image.addEventListener('pointerup',e=>{if(!point)return;const dx=e.clientX-point.x,dy=e.clientY-point.y;point=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)(dx<0?next:prev).click();});image.addEventListener('pointercancel',()=>point=null);
  index=Math.max(0,Math.min(pictures.length-1,Number(new URLSearchParams(location.hash.slice(1)).get('media'))||0));paint();main.removeAttribute('aria-busy');document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();});
 }
 try{const settings=JSON.parse(window.portalPrivacy?.local.getItem('portal-site-settings-v1')||'null');if(['dark','graphite','light'].includes(settings?.theme))document.body.dataset.theme=settings.theme;}catch{}
 start().catch(unavailable);
})();
