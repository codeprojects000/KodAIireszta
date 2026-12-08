'use strict';
// Optional, hand-prepared recordings. Unlisted projects keep their normal screenshots.
(function(){
 const clips={
  'finanse-':'finance',
  'muzyczne-klocki':'music',
  'angielski':'english',
  'gra_skoczek':'jumper',
  'kalorie':'calories',
  'pip-angielski':'pip',
  'claudeos':'desktop',
  'systemos_web':'horizon'
 };
 function source(project){let repo;try{const u=new URL(project.repositoryUrl),parts=u.pathname.replace(/\/$/,'').split('/').filter(Boolean);if(u.hostname!=='github.com'||parts.length!==2||parts[0].toLowerCase()!=='codeprojects000')return null;repo=parts[1].toLowerCase();}catch{return null;}const recorded=project.previewVideo;if(recorded?.version===1&&/^assets\/live-previews\/auto-[a-f\d]+-[a-f\d]{16}\.mp4$/.test(recorded.src||''))return recorded.src;return clips[repo]?'assets/live-previews/'+clips[repo]+'.mp4':null;}
 window.portalLivePreviews={source,pictures:project=>{const images=project.gallery?.length?project.gallery:[{image:project.image,caption:project.title}],video=source(project),en=document.documentElement.lang==='en';return video?[...images,{video,caption:en?'App in action':'Aplikacja w ruchu'}]:images;}};
 addEventListener('portalready',({detail:{data}})=>{
 const en=document.documentElement.lang==='en',items=[],reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const enabled=()=>!reduced.matches&&!navigator.connection?.saveData&&navigator.connection?.effectiveType!=='2g'&&navigator.connection?.effectiveType!=='slow-2g'&&window.portalSettings?.allowMotion()!==false&&!document.hidden;
 let active=null;
 function stop(item,finished=false){
  item.video.pause();item.frame.classList.remove('is-playing');
  if(active===item)active=null;
  if(finished){item.done=true;item.video.removeAttribute('src');item.video.load();}
 }
 function visible(item){const r=item.frame.getBoundingClientRect();return r.width>0&&r.height>0&&r.top<innerHeight&&r.bottom>0&&!item.frame.closest('[inert],[hidden]');}
 function pump(){
  if(document.hidden||document.querySelector('dialog[open]')){if(active)stop(active);return;}
  if(active&&!active.manual&&!enabled())stop(active);
  if(active&&(!active.visible||!visible(active)))stop(active);
  if(active)return;
  const next=items.find(item=>item.visible&&!item.done&&visible(item)&&(item.manual||enabled()));if(!next)return;
  active=next;
  if(!next.video.getAttribute('src'))next.video.src=next.src;
  next.video.play().catch(()=>{stop(next,true);pump();});
 }
 for(const project of data.projects||[]){
  const src=source(project);if(!src)continue;
  const card=document.getElementById('project-'+project.id),preview=card?.querySelector('.project-preview'),image=preview?.querySelector('img');if(!image)continue;
  const frame=document.createElement('span');frame.className='live-preview-frame';image.before(frame);frame.append(image);
  const video=document.createElement('video');video.className='live-preview-video';video.muted=true;video.defaultMuted=true;video.playsInline=true;video.preload='none';video.tabIndex=-1;video.setAttribute('muted','');video.setAttribute('playsinline','');video.setAttribute('aria-hidden','true');video.disablePictureInPicture=true;video.poster=image.currentSrc||image.src;
  const label=document.createElement('span');label.className='live-preview-label';label.textContent=en?'App in action':'Aplikacja w ruchu';label.setAttribute('aria-hidden','true');frame.append(video,label);
  const item={projectId:project.id,frame,video,label,src,manual:false,done:false,visible:false};items.push(item);
  video.addEventListener('playing',()=>{if(active!==item||(!item.manual&&!enabled())||!visible(item)){stop(item);return;}frame.classList.add('is-playing');});
  video.addEventListener('ended',()=>{if(item.manual){item.done=true;item.video.pause();if(active===item)active=null;}else stop(item,true);pump();});video.addEventListener('error',()=>{stop(item,true);pump();});
  // Touching a gallery or changing its screenshot always restores the actual image.
  preview.addEventListener('pointerdown',()=>{stop(item,true);pump();},{passive:true});
  if('MutationObserver'in window)new MutationObserver(()=>{stop(item,true);pump();}).observe(image,{attributes:true,attributeFilter:['src']});
 }
 addEventListener('portal-card-media',({detail})=>{const item=items.find(x=>x.projectId===detail.projectId);if(!item)return;stop(item,true);item.manual=detail.video;item.frame.classList.toggle('is-video-selected',detail.video);item.label.textContent=detail.video?(en?'Video · open':'Film · otwórz'):(en?'App in action':'Aplikacja w ruchu');if(detail.video){item.done=false;item.video.currentTime=0;}pump();});
 if(!('IntersectionObserver'in window))return; // Screenshot fallback in older browsers.
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){const item=items.find(item=>item.frame===entry.target);if(item)item.visible=entry.isIntersecting&&entry.intersectionRatio>=.5;}pump();},{threshold:[0,.5,1]});items.forEach(item=>observer.observe(item.frame));
 // Tabs, dialogs and user preferences may change visibility without scrolling.
 document.addEventListener('visibilitychange',pump);addEventListener('portalsettingschange',pump);reduced.addEventListener('change',pump);navigator.connection?.addEventListener?.('change',pump);
 document.addEventListener('click',()=>requestAnimationFrame(pump));document.addEventListener('close',pump,true);
});
})();
