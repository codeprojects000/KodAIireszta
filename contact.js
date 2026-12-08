'use strict';
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory;else factory(root).mount();})(typeof window==='object'?window:globalThis,function(env){
 const recipient='kontakt@kodaiireszta.pl';
 function compose(value,en=false){
  const email=String(value.email||'').trim(),subject=String(value.subject||'').trim(),message=String(value.message||'').trim();
  if(email.length>254||!/^[^\s@\r\n]+@[^\s@\r\n]+\.[^\s@\r\n]+$/.test(email))throw Error(en?'Enter a valid email address.':'Podaj poprawny adres e-mail.');
  if(!subject||subject.length>120||/[\r\n]/.test(subject))throw Error(en?'Enter a subject of up to 120 characters.':'Podaj temat do 120 znaków.');
  if(message.length<5||message.length>2000)throw Error(en?'The message must be between 5 and 2000 characters.':'Wiadomość powinna mieć od 5 do 2000 znaków.');
  const title='[kodaiireszta.pl] '+subject,body=(en?'Reply address: ':'Adres do odpowiedzi: ')+email+'\n\n'+message;
  return{uri:'mailto:'+recipient+'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(body),text:(en?'To: ':'Do: ')+recipient+'\n'+(en?'Subject: ':'Temat: ')+title+'\n\n'+body};
 }
 function mount(){const doc=env.document,form=doc.getElementById('contact-form');if(!form)return;const en=doc.documentElement.lang==='en',t=(pl,eng)=>en?eng:pl,status=doc.getElementById('contact-status'),copy=doc.getElementById('contact-copy'),preview=doc.getElementById('contact-preview');
  // Preferences use the same consent gate as the home page; form values never enter storage.
  try{const settings=JSON.parse(env.portalPrivacy.local.getItem('portal-site-settings-v1'));if(settings){doc.body.dataset.theme=['dark','graphite','light'].includes(settings.theme)?settings.theme:'dark';const colours={turquoise:'#39decf',purple:'#b99af5',blue:'#72c4f5',amber:'#e7be72',green:'#92d5a0'};if(colours[settings.accent])doc.body.style.setProperty('--accent',colours[settings.accent]);}}catch{}
  const fields=()=>({email:form.elements.email.value,subject:form.elements.subject.value,message:form.elements.message.value});
  const submit=form.querySelector('button[type="submit"]');if(submit)submit.disabled=false;copy.disabled=false;
  const get=()=>{if(!form.reportValidity())return null;try{return compose(fields(),en);}catch(error){status.textContent=error.message;return null;}};
  form.addEventListener('submit',event=>{event.preventDefault();const mail=get();if(!mail)return;try{env.location.href=mail.uri;status.textContent=t('Otwieramy Twoją pocztę z przygotowaną wiadomością. Aby ją dostarczyć, kliknij „Wyślij” w programie pocztowym. Jeśli nic się nie otworzyło, skopiuj wiadomość poniżej.','Opening your email app with a prepared message. Click Send in that app to deliver it. If nothing opens, copy the message below.');}catch{status.textContent=t('Nie udało się otworzyć poczty. Skopiuj wiadomość i wyślij ją na podany adres.','Could not open your email app. Copy the message and email it to the address shown.');}});
  copy.addEventListener('click',async()=>{const mail=get();if(!mail)return;try{if(!env.navigator.clipboard||!env.isSecureContext)throw Error();await env.navigator.clipboard.writeText(mail.text);status.textContent=t('Wiadomość skopiowana. Wklej ją do swojej poczty i wyślij.','Message copied. Paste it into your email app and send it.');}catch{preview.hidden=false;preview.value=mail.text;preview.focus();preview.select();status.textContent=t('Zaznaczyliśmy tekst poniżej. Skopiuj go ręcznie i wklej do poczty.','Select and copy the text below, then paste it into your email app.');}});
  form.addEventListener('reset',()=>{preview.hidden=true;preview.value='';status.textContent='';});
 }
 return{compose,mount};
});
