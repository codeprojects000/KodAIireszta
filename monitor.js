'use strict';
(function(){
 const banner=document.querySelector('.brand-banner'),svg=banner?.querySelector('.monitor-code'),lines=Array.from({length:7},(_,i)=>document.getElementById('monitor-line-'+i)),cursor=document.getElementById('monitor-cursor');if(!banner||!svg||lines.some(x=>!x)||!cursor)return;
 const en=document.documentElement.lang==='en',t=(pl,eng)=>en?eng:pl,ns='http://www.w3.org/2000/svg',code=['const game = createGame();','game.add("platforms");','game.add("player");','game.run();','','// idea -> working app',''];
 const editor=cursor.parentNode;editor.classList.add('monitor-editor-code');
 function shape(tag,attrs,parent){const n=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));parent.append(n);return n;}
 const result=shape('g',{class:'monitor-result',transform:editor.getAttribute('transform')},editor.parentNode);
 shape('rect',{x:-8,y:-15,width:205,height:154,fill:'#091b25'},result);const label=shape('text',{x:2,y:0,fill:'#72f0d7','font-size':8,'font-family':'Consolas,monospace'},result);label.textContent='RUN · mini_game';
 for(const [x,y]of [[15,18],[63,12],[113,21],[172,13]])shape('circle',{cx:x,cy:y,r:1,fill:'#a6e9e9'},result);
 for(const [x,y,w]of [[4,106,52],[68,90,48],[132,74,46]]){shape('rect',{x,y,width:w,height:5,rx:2,fill:'#39decf'},result);shape('rect',{x,y:y+5,width:w,height:15,rx:2,fill:'#174b4d'},result);}
 const player=shape('g',{},result);shape('rect',{x:-7,y:-7,width:14,height:13,rx:4,fill:'#a5e87a'},player);for(const x of [-4,3]){shape('circle',{cx:x,cy:-7,r:3,fill:'#e5ffdb'},player);shape('circle',{cx:x+.5,cy:-7,r:1,fill:'#081718'},player);}shape('path',{d:'M-3 1 Q0 4 3 1',stroke:'#163e31',fill:'none','stroke-width':1},player);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let visible=true,elapsed=0,previous=0,frame=null,finished=false;
 const allowed=()=>!reduced.matches&&(window.portalSettings?.allowMotion()??true);
 function staticCode(){svg.classList.remove('is-result');svg.dataset.phase='static';lines.forEach((line,i)=>line.textContent=code[i]);cursor.style.display='none';}
 function tick(now){frame=null;if(!allowed()||!visible||document.hidden)return;elapsed+=previous?Math.min(50,now-previous):0;previous=now;
  if(elapsed<1900){svg.dataset.phase='code';const characters=Math.floor(elapsed/15);let remaining=characters,current=0;lines.forEach((line,i)=>{const count=Math.max(0,Math.min(code[i].length,remaining));line.textContent=code[i].slice(0,count);if(remaining>=0)current=i;remaining-=code[i].length+4;});const count=lines[current].textContent.length;cursor.style.display='';cursor.setAttribute('x',String(count*5.1));cursor.setAttribute('y',String(current*16-7));}
  else{svg.classList.add('is-result');svg.dataset.phase='result';cursor.style.display='none';const seconds=(elapsed-1900)/1000,x=16+Math.min(148,seconds*43),floor=x<60?99:x<125?83:67,y=floor-Math.abs(Math.sin(seconds*Math.PI*1.35))*23;player.setAttribute('transform',`translate(${x},${y})`);}
  if(elapsed>=5400){finished=true;svg.dataset.phase='finished';return;}frame=requestAnimationFrame(tick);
 }
 function reconcile(){if(frame!==null)cancelAnimationFrame(frame);frame=null;previous=0;if(!allowed()){staticCode();return;}if(finished){svg.classList.add('is-result');svg.dataset.phase='finished';return;}if(visible&&!document.hidden)frame=requestAnimationFrame(tick);}
 if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;reconcile();},{threshold:.1}).observe(banner);
 document.addEventListener('visibilitychange',reconcile);addEventListener('portalsettingschange',reconcile);reduced.addEventListener('change',reconcile);reconcile();
})();
