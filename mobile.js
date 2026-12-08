'use strict';
addEventListener('portalready', ({detail:api}) => {
  const {data}=api, en=document.documentElement.lang==='en', body=document.body;
  const text=(pl,eng)=>en?eng:pl, $=s=>document.querySelector(s);
  const motion=()=>window.portalSettings.allowMotion();
  const node=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value)n.textContent=value;return n;};
  const button=(label,fn,cls='soft-button')=>{const b=node('button',cls,label);b.type='button';b.onclick=fn;return b;};
  const mobile=matchMedia('(max-width:760px)');
  const toast=node('div','portal-toast');toast.role='status';body.append(toast);let toastTimer;
  function tell(message){toast.textContent=message;toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),2600);}
  const entries=[...data.projects.map(p=>({key:'project:'+p.id,item:p,card:document.getElementById('project-'+p.id),type:'project'})),...(data.posts||[]).map(p=>({key:'video:'+p.videoId,item:p,card:document.getElementById('video-'+p.videoId),type:'video'}))].filter(x=>x.card);
  async function share(entry){if(window.portalSharing){window.portalSharing.open(entry.item,entry.type==='project'?'project':'video');return;}const url=new URL(location.href);url.hash=entry.card.id;try{if(navigator.share){await navigator.share({title:entry.item.title,url:url.href});}else if(navigator.clipboard&&isSecureContext){await navigator.clipboard.writeText(url.href);tell(text('Link skopiowany','Link copied'));}else{window.prompt(text('Skopiuj link:','Copy link:'),url.href);}}catch(error){if(error.name!=='AbortError')tell(text('Nie udało się udostępnić. Spróbuj ponownie.','Sharing failed. Please try again.'));}}
  entries.forEach(entry=>{if(entry.type==='project')return;const tools=node('div','item-tools');tools.append(button('↗ '+text('Udostępnij','Share'),()=>share(entry)));entry.card.append(tools);});

  // Touch tabs preserve the desktop's two-column layout.
  const columns=$('.homepage-columns'),stage=node('div','mobile-stage'),tabs=node('div','content-tabs');tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label',text('Treści','Content'));columns.before(tabs,stage);stage.append(columns);
  const sections=[$('#materialy'),$('#projekty')], tabButtons=[];let selected=0;
  // The wrapped mobile header changes height with width, text size and compact mode.
  // Keep the sticky tabs below its real lower edge instead of a fixed 69px offset.
  const stickyHeader=document.querySelector('body > header');
  function syncStickyLayout(){if(!stickyHeader)return;const top=parseFloat(getComputedStyle(stickyHeader).top)||0;document.documentElement.style.setProperty('--portal-header-height',Math.ceil(stickyHeader.getBoundingClientRect().height+Math.max(0,top))+'px');document.documentElement.style.setProperty('--portal-tabs-height',Math.ceil(tabs.getBoundingClientRect().height)+'px');}
  syncStickyLayout();
  if('ResizeObserver'in window){const stickyObserver=new ResizeObserver(syncStickyLayout);stickyObserver.observe(stickyHeader);stickyObserver.observe(tabs);}
  else{new MutationObserver(syncStickyLayout).observe(body,{attributes:true,attributeFilter:['class']});}
  addEventListener('resize',syncStickyLayout,{passive:true});addEventListener('portalsettingschange',syncStickyLayout);document.fonts?.ready?.then(syncStickyLayout);
  const bottom=node('nav','bottom-nav');bottom.setAttribute('aria-label',text('Nawigacja aplikacji','App navigation'));
  const indicator=node('span','bottom-indicator');indicator.setAttribute('aria-hidden','true');bottom.append(indicator);
  const icons=['▷','〈/〉','✉','⚙'],labels=[text('Filmy','Videos'),text('Projekty','Projects'),text('Kontakt','Contact'),text('Ustawienia','Settings')];
  const navButtons=labels.map((label,i)=>{const b=button('',()=>{if(i===3){$('#settings-open').click();return;}if(i===2){location.href=en?'contact-en.html':'contact.html';return;}selectTab(i,true);},'bottom-item');b.append(node('span','nav-icon nav-icon-'+i,icons[i]),node('span','',label));bottom.append(b);return b;});body.append(bottom);
  function markBottom(i){bottom.style.setProperty('--active',i);navButtons.forEach((b,j)=>{b.classList.toggle('selected',i===j);if(i===j)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});}
  function fit(){if(mobile.matches){stage.style.height=sections[selected].offsetHeight+'px';}else stage.style.removeProperty('height');}
  function selectTab(i,scroll=false){if(scroll&&window.portalNav&&!window.portalNav.applying){window.portalNav.section(i);return;}const settings=portalSettings.get();if((i===0&&!settings.showFilms)||(i===1&&!settings.showProjects)){tell(text('Ta sekcja jest wyłączona w ustawieniach.','This section is hidden in settings.'));return;}
    stage.hidden=false;tabs.hidden=false;selected=i;
    const visual=window.portalAdvanced?.get().columnOrder?.indexOf(i===0?'films':'projects')??i;columns.style.setProperty('--tab',visual);columns.classList.remove('tab-dragging');columns.style.removeProperty('--drag');
    tabButtons.forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;});tabs.style.setProperty('--tab',i);markBottom(i);
    sections.forEach((s,j)=>{s.inert=mobile.matches&&j!==i;});fit();
    if(scroll){(mobile.matches?tabs:sections[i]).scrollIntoView({behavior:motion()?'smooth':'instant',block:'start'});}
    if(motion()){tabs.classList.remove('tab-light');void tabs.offsetWidth;tabs.classList.add('tab-light');}
  }
  sections.forEach((section,i)=>{section.setAttribute('role','tabpanel');const b=button(labels[i],()=>selectTab(i),'content-tab');b.id='content-tab-'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls',section.id);section.setAttribute('aria-labelledby',b.id);tabs.append(b);tabButtons.push(b);});
  tabs.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?1:1-selected;selectTab(next,true);tabButtons[next].focus();}});
  function dragTabs(){
    let start=null,dx=0,locked=false,candidate=selected,suppressCardClick=false;
    const visualIndex=i=>window.portalAdvanced?.get().columnOrder?.indexOf(i===0?'films':'projects')??i;
    function target(){const order=window.portalAdvanced?.get().columnOrder||['films','projects'],position=visualIndex(selected)+(dx<0?1:-1);return position<0||position>1?selected:order[position]==='films'?0:1;}
    function cleanup(){columns.classList.remove('tab-dragging');stage.classList.remove('tab-dragging');columns.style.removeProperty('--drag');start=null;locked=false;}
    stage.addEventListener('pointerdown',e=>{const control=e.target.closest('button,a,input,select,textarea,video,.card-slides');if(!mobile.matches||e.pointerType==='mouse'||(control&&!control.classList.contains('project-card-link')))return;start={x:e.clientX,y:e.clientY,t:performance.now()};dx=0;locked=false;});
    stage.addEventListener('pointermove',e=>{if(!start)return;dx=e.clientX-start.x;const dy=e.clientY-start.y;if(!locked&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){start=null;return;}if(!locked&&Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.15){locked=true;stage.setPointerCapture?.(e.pointerId);}if(!locked)return;
      candidate=target();const settings=portalSettings.get();if((candidate===0&&!settings.showFilms)||(candidate===1&&!settings.showProjects))candidate=selected;
      const width=stage.clientWidth||innerWidth,amount=candidate===selected?dx*.16:Math.sign(dx)*Math.min(Math.abs(dx),width),fraction=Math.min(1,Math.abs(amount)/width);
      columns.classList.add('tab-dragging');stage.classList.add('tab-dragging');columns.style.setProperty('--drag',amount+'px');stage.style.height=(sections[selected].offsetHeight+(sections[candidate].offsetHeight-sections[selected].offsetHeight)*fraction)+'px';
    });
    stage.addEventListener('pointerup',()=>{if(!start)return;const velocity=Math.abs(dx)/Math.max(1,performance.now()-start.t),commit=locked&&candidate!==selected&&(Math.abs(dx)>Math.min(90,stage.clientWidth*.22)||(velocity>.45&&Math.abs(dx)>24)),next=candidate;if(locked){suppressCardClick=true;setTimeout(()=>suppressCardClick=false,350);}cleanup();if(commit)selectTab(next,true);else fit();});
    stage.addEventListener('click',e=>{if(suppressCardClick){e.preventDefault();e.stopPropagation();suppressCardClick=false;}},{capture:true});
    stage.addEventListener('pointercancel',()=>{cleanup();fit();});
  }dragTabs();
  if('ResizeObserver'in window){const observer=new ResizeObserver(fit);sections.forEach(s=>observer.observe(s));}
  mobile.addEventListener('change',()=>{sections.forEach((s,i)=>s.inert=mobile.matches&&i!==selected);fit();});
  addEventListener('portalsettingschange',()=>{const s=portalSettings.get();tabButtons[0].disabled=!s.showFilms;tabButtons[1].disabled=!s.showProjects;if((selected===0&&!s.showFilms)||(selected===1&&!s.showProjects)){if(s.showFilms||s.showProjects)selectTab(s.showFilms?0:1);}stage.hidden=tabs.hidden=!s.showFilms&&!s.showProjects;fit();});
  document.querySelectorAll('a[href="#materialy"],a[href="#projekty"]').forEach(a=>a.addEventListener('click',()=>selectTab(a.hash==='#materialy'?0:1)));
  const initial=portalSettings.get(),startView=initial.startView;tabButtons[0].disabled=!initial.showFilms;tabButtons[1].disabled=!initial.showProjects;if(!initial.showFilms&&!initial.showProjects){stage.hidden=tabs.hidden=true;}else selectTab(startView==='projects'&&initial.showProjects?1:initial.showFilms?0:1);
  const hashEntry=entries.find(e=>'#'+e.card.id===location.hash);if(hashEntry){selectTab(hashEntry.type==='project'?1:0);setTimeout(()=>hashEntry.card.scrollIntoView({block:'start'}),100);}

  // In-card galleries request subsequent images only when swiped into view.
  data.projects.forEach(project=>{const card=document.getElementById('project-'+project.id),preview=card.querySelector('.project-preview'),image=preview.querySelector('img'),pictures=window.portalLivePreviews?.pictures(project)||(project.gallery||[{image:project.image}]);let page=0;
    const controls=node('div','card-slide-controls'),label=node('span','',`1 / ${pictures.length}`);const move=direction=>{page=(page+direction+pictures.length)%pictures.length;preview.dataset.galleryIndex=String(page);preview.href=window.portalProjectUrl(project)+(page?'#media='+page:'');const picture=pictures[page];if(!picture.video){image.removeAttribute('srcset');image.removeAttribute('sizes');image.src=picture.image;image.alt=(picture.caption||project.title);}dispatchEvent(new CustomEvent('portal-card-media',{detail:{projectId:project.id,video:!!picture.video}}));label.textContent=`${page+1} / ${pictures.length}`;if(motion()&&!picture.video)image.animate([{opacity:.4,transform:`translateX(${direction*14}px)`},{opacity:1,transform:'translateX(0)'}],{duration:240});};
    if(pictures.length>1){controls.append(button('←',()=>move(-1)),label,button('→',()=>move(1)));controls.querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-label',i?text('Następny podgląd','Next preview'):text('Poprzedni podgląd','Previous preview'));window.portalPreviewArrow?.(b,!!i);});preview.after(controls);}
    preview.classList.add('card-slides');let point=null,suppress=false;preview.addEventListener('pointerdown',e=>{point={x:e.clientX,y:e.clientY};suppress=false;});preview.addEventListener('pointerup',e=>{if(!point)return;const dx=e.clientX-point.x,dy=e.clientY-point.y;point=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4&&pictures.length>1){suppress=true;move(dx<0?1:-1);setTimeout(()=>suppress=false,350);}});preview.addEventListener('pointercancel',()=>point=null);preview.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopImmediatePropagation();}},{capture:true});
  });
  entries.filter(x=>x.type==='video').forEach(({card})=>{const copy=card.querySelector('.post-copy'),paragraphs=[...copy.querySelectorAll('p')];if(!paragraphs.length)return;const wrapper=node('div','film-description');wrapper.id='description-'+card.id;paragraphs[0].before(wrapper);paragraphs.forEach(p=>wrapper.append(p));const toggle=button(text('Pokaż opis ↓','Show description ↓'),()=>{const expanded=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(expanded));wrapper.classList.toggle('expanded',expanded);toggle.textContent=expanded?text('Zwiń opis ↑','Less ↑'):text('Pokaż opis ↓','Show description ↓');fit();},'description-toggle');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls',wrapper.id);wrapper.after(toggle);});

  // Bottom sheets and shared image/title/action transitions.
  const detail=$('#detail');detail.classList.add('project-sheet');const handle=button('━',()=>{},'sheet-handle');handle.setAttribute('aria-label',text('Przeciągnij w dół, aby zamknąć','Drag down to close'));detail.prepend(handle);const detailImage=node('img','detail-hero');detailImage.alt='';$('#detail-category').before(detailImage);let currentProject=null,detailSource=null;
  function sharedTransition(from,to,reverse=false){if(!motion()||window.portalAdvanced?.get().transitions===false||!from||!to||!from.animate)return;const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();if(!a.width||!a.height||!b.width||!b.height)return;to.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width},${a.height/b.height})`,opacity:reverse?.3:.65},{transform:'none',opacity:1}],{duration:440,easing:'cubic-bezier(.2,.8,.2,1)'});}
  function openDetail(project){currentProject=project;detailSource=document.getElementById('project-'+project.id);detail.style.setProperty('--project-accent',project.accent);$('#detail-category').textContent=project.category;$('#detail-title').textContent=project.title;$('#detail-body').textContent=project.details;detailImage.src=project.image;const actions=$('#detail-link');actions.replaceChildren();const entry=entries.find(x=>x.key==='project:'+project.id);const a=node('a','project-open',text('Uruchom aplikację ↗','Open app ↗'));a.href=project.url;a.target='_blank';a.rel='noopener noreferrer';actions.append(a);detail.showModal();sharedTransition(detailSource.querySelector('img'),detailImage);sharedTransition(detailSource.querySelector('h3'),$('#detail-title'));sharedTransition(detailSource.querySelector('.project-open'),a);}
  function closeDetail(){const targets=[[detailImage,'img'],[$('#detail-title'),'h3'],[detail.querySelector('.project-open'),'.project-open']].map(([element,selector])=>({bounds:element?.getBoundingClientRect(),selector}));detail.close();detail.style.removeProperty('transform');if(detailSource){targets.forEach(({bounds,selector})=>{if(bounds)sharedTransition({getBoundingClientRect:()=>bounds},detailSource.querySelector(selector),true);});detailSource.querySelector('.project-details')?.focus({preventScroll:true});}}
  $('#close').onclick=closeDetail;detail.addEventListener('close',()=>{detail.style.removeProperty('transform');detail.classList.remove('sheet-dragging');});let sheetStart=null;
  handle.addEventListener('pointerdown',e=>{sheetStart=e.clientY;handle.setPointerCapture(e.pointerId);detail.classList.add('sheet-dragging');});handle.addEventListener('pointermove',e=>{if(sheetStart===null)return;detail.style.transform=`translateY(${Math.max(0,e.clientY-sheetStart)}px)`;});handle.addEventListener('pointerup',e=>{if(sheetStart===null)return;const distance=e.clientY-sheetStart;sheetStart=null;detail.classList.remove('sheet-dragging');if(distance>100)closeDetail();else detail.style.removeProperty('transform');});handle.addEventListener('pointercancel',()=>{sheetStart=null;detail.style.removeProperty('transform');detail.classList.remove('sheet-dragging');});
  window.mobilePortal={openDetail,selectTab,getView:()=>selected===0?'films':'projects'};

  const top=button('↑',()=>scrollTo({top:0,behavior:motion()?'smooth':'instant'}),'back-top');top.setAttribute('aria-label',text('Na początek strony','Back to top'));body.append(top);let scheduled=false;
  function scrollState(){const max=document.documentElement.scrollHeight-innerHeight;top.style.setProperty('--progress',`${max>0?scrollY/max*360:0}deg`);top.hidden=scrollY<300;body.classList.toggle('header-compact',scrollY>70);scheduled=false;}
  addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(scrollState);}},{passive:true});scrollState();
  $('.loading-skeletons')?.remove();body.classList.add('portal-ready');
});
