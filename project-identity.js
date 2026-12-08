'use strict';
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PortalProjectIdentity=api;})(typeof window==='object'?window:globalThis,function(){
 const profiles={
  'finanse-':{style:'finance',accent:'#39decf'},
  'muzyczne-klocki':{style:'music',accent:'#c3a0f4'},
  'angielski':{style:'study',accent:'#93c8a6'},
  'gra_skoczek':{style:'game',accent:'#e7be72'},
  'kalorie':{style:'fitness',accent:'#f1a184'},
  'systemos_web':{style:'horizon',accent:'#72c4f5'},
  'claudeos':{style:'desktop',accent:'#b99af5'},
  'pip-angielski':{style:'playful',accent:'#f1c96b'}
 };
 function get(project){let repo='';try{const u=new URL(project?.repositoryUrl),parts=u.pathname.split('/').filter(Boolean);if(u.hostname==='github.com'&&parts[0]?.toLowerCase()==='codeprojects000'&&parts.length===2)repo=parts[1].toLowerCase();}catch{}const profile=profiles[repo]||{style:'workshop',accent:'#39decf'};return {...profile,accent:/^#[a-f\d]{6}$/i.test(project?.accent||'')?project.accent:profile.accent};}
 return {get};
});
