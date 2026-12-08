'use strict';
(function(){
 const api=window.portalPrivacy,en=document.documentElement.lang==='en',t=(pl,eng)=>en?eng:pl;
 if(!api||new URLSearchParams(location.search).has('appearance-preview'))return;
 const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
 const button=(label,fn)=>{const b=node('button',label);b.type='button';b.onclick=fn;return b;};
 const policyUrl=en?'privacy-en.html':'privacy.html';
 const panel=node('dialog',null,'privacy-dialog');panel.id='privacy-options';panel.setAttribute('aria-labelledby','privacy-title');
 const title=node('h2',t('Prywatność po Twojemu','Your privacy choices'));title.id='privacy-title';
 const intro=node('p',t('Możesz korzystać ze strony bez opcjonalnego zapisywania danych. Nie dodajemy reklam ani analityki śledzącej.','You can use the site without optional storage. We do not add advertising or tracking analytics.'));
 const personalize=node('input');personalize.type='checkbox';const offline=node('input');offline.type='checkbox';
 function field(input,label,help){const wrap=node('label',null,'privacy-option');wrap.append(input,node('strong',label),node('span',help));return wrap;}
 const note=node('p',t('Niezbędny zapis: Twój wybór prywatności przez 180 dni. Pliki mogą też trafić do zwykłej pamięci podręcznej przeglądarki.','Essential storage: your privacy choice for 180 days. Files may also use the browser’s ordinary HTTP cache.'),'privacy-note');
 const status=node('p',null,'privacy-status');status.role='status';
 async function save(value){try{const stored=await api.choose(value);if(!stored){if(!panel.open)panel.showModal();status.textContent=t('Wybór działa teraz, ale przeglądarka blokuje jego zapamiętanie.','Your choice applies now, but this browser blocks saving it.');return;}location.reload();}catch{if(!panel.open)panel.showModal();status.textContent=t('Nie udało się dokończyć zmiany. Spróbuj ponownie.','Could not finish changing your choice. Please retry.');}}
 const actions=node('div',null,'privacy-actions');actions.append(button(t('Tylko niezbędne','Essential only'),()=>save({})),button(t('Zapisz mój wybór','Save my choices'),()=>save({personalization:personalize.checked,offline:offline.checked})),button(t('Zamknij','Close'),()=>panel.close()));
 const policy=node('a',t('Polityka prywatności i pamięci urządzenia','Privacy and device storage policy'));policy.href=policyUrl;
 panel.append(title,intro,field(personalize,t('Zapamiętuj personalizację','Remember personalization'),t('Ustawienia wyglądu, ulubione, własne tła i informacje o pokazanych animacjach. Bez zgody działają tylko do przeładowania strony.','Appearance, favourites, custom backgrounds and animation flags. Without consent, changes last until the page reloads.')),field(offline,t('Włącz działanie offline','Enable offline mode'),t('Zapisze pliki strony i podglądy na tym urządzeniu, aby otwierać je bez internetu. Osobny wybór, niezależny od personalizacji.','Stores site files and previews on this device for offline access. Separate from personalization.')),note,policy,status,actions);document.body.append(panel);
 function open(){const value=api.get();personalize.checked=value?.personalization===true;offline.checked=value?.offline===true;status.textContent='';if(!panel.open)panel.showModal();}
 api.open=open;
 const banner=node('aside',null,'privacy-banner');banner.setAttribute('aria-label',t('Wybór prywatności','Privacy choices'));
 const copy=node('div');copy.append(node('strong',t('Twoja przeglądarka, Twój wybór','Your browser, your choice')),node('p',t('Zapamiętywanie ustawień i ulubionych jest opcjonalne. Bez zgody strona nadal działa.','Remembering settings and favourites is optional. The site works without consent.')));
 const controls=node('div',null,'privacy-actions');controls.append(button(t('Tylko niezbędne','Essential only'),()=>save({})),button(t('Zezwól na personalizację','Allow personalization'),()=>save({personalization:true})),button(t('Ustawienia','Settings'),open));banner.append(copy,controls);banner.hidden=!!api.get();document.body.append(banner);
 document.querySelectorAll('[data-privacy-open]').forEach(b=>b.onclick=open);
 document.querySelectorAll('[data-privacy-erase]').forEach(b=>b.onclick=async()=>{if(!confirm(t('Usunąć ustawienia, ulubione, własne tła, wybór prywatności i pliki offline tej strony?','Delete this site’s preferences, favourites, custom backgrounds, privacy choice and offline files?')))return;try{await api.erase();location.reload();}catch{alert(t('Nie udało się usunąć wszystkich danych. Użyj także ustawień przeglądarki.','Some data could not be removed. Please also use your browser settings.'));}});
 const settings=document.getElementById('settings-form');if(settings){const group=node('fieldset'),legend=node('legend',t('Prywatność i dane','Privacy and data'));group.append(legend,button(t('Zmień wybór prywatności','Change privacy choices'),open));const link=node('a',t('Prywatność i dane ↗','Privacy and data ↗'));link.href=policyUrl;group.append(link);settings.append(group);}
})();
