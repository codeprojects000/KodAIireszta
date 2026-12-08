'use strict';
(function(){
 if(new URLSearchParams(location.search).has('appearance-preview'))return;
 const api=window.portalPrivacy,en=document.documentElement.lang==='en',panel=document.getElementById('settings-form');if(!panel||!api)return;
 const t=(pl,eng)=>en?eng:pl,install=document.createElement('button'),offline=document.createElement('button'),help=document.createElement('p');
 for(const b of [install,offline]){b.type='button';b.className='install-app';}install.textContent=t('＋ Zainstaluj aplikację','＋ Install app');offline.textContent=t('Działanie offline — ustawienia','Offline mode — settings');help.className='setting-help';panel.append(install,offline,help);let pending=null;
 offline.onclick=()=>api.open();
 const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 install.hidden=standalone();
 addEventListener('beforeinstallprompt',event=>{event.preventDefault();pending=event;install.hidden=standalone();});
 addEventListener('appinstalled',()=>{pending=null;install.hidden=true;help.textContent=t('Aplikacja zainstalowana. Tryb offline wymaga osobnego włączenia.','App installed. Offline mode requires a separate choice.');});
 install.onclick=async()=>{if(!isSecureContext){help.textContent=t('Instalacja wymaga HTTPS.','Installation requires HTTPS.');return;}if(pending){const prompt=pending;pending=null;await prompt.prompt();const result=await prompt.userChoice;if(result.outcome==='accepted')install.hidden=true;return;}help.textContent=/iPad|iPhone|iPod/.test(navigator.userAgent)?t('W Safari: Udostępnij → Do ekranu początkowego.','In Safari: Share → Add to Home Screen.'):t('W menu przeglądarki wybierz Zainstaluj aplikację lub Dodaj do ekranu głównego.','Choose Install app or Add to Home screen in your browser menu.');};
 async function start(){if(!('serviceWorker'in navigator)||!isSecureContext||location.protocol==='file:')return;
  if(!api.offline()){
   const detached=await api.clearOffline();help.textContent=t('Offline wyłączone. Pliki nie są zapisywane przez aplikację do pracy bez internetu.','Offline disabled. The app does not cache files for offline use.');
   if(detached&&navigator.serviceWorker.controller)location.reload();return;
  }
  const expires=api.get().at+180*86400000;
  const registration=await navigator.serviceWorker.register('sw.js?offline=1&expires='+expires);
  if(!api.offline()){await api.clearOffline();return;}
  const update=document.createElement('button');update.type='button';update.className='soft-button';update.hidden=true;update.textContent=t('Nowa wersja — odśwież','New version — refresh');panel.append(update);
  const check=()=>{update.hidden=!registration.waiting;};check();registration.addEventListener('updatefound',()=>registration.installing?.addEventListener('statechange',check));let requested=false;
  update.onclick=()=>{requested=true;registration.waiting?.postMessage('SKIP_WAITING');};navigator.serviceWorker.addEventListener('controllerchange',()=>{if(requested)location.reload();});registration.update().catch(()=>{});
  help.textContent=t('Offline włączone: zapisujemy pliki strony na tym urządzeniu. Możesz to wyłączyć w prywatności.','Offline enabled: site files are stored on this device. Disable this in privacy settings.');
 }
 addEventListener('load',()=>start().catch(()=>{help.textContent=t('Nie udało się zmienić pamięci offline. Sprawdź ustawienia przeglądarki.','Could not update offline storage. Check your browser settings.');}),{once:true});
})();
