'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const config = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const base = new URL(config.publicUrl);
if (base.protocol !== 'https:' || base.username || base.password || base.search || base.hash || base.pathname !== '/') throw Error('publicUrl must be an HTTPS origin ending in /.');
if (path.dirname(out) !== root || path.basename(out) !== 'dist') throw Error('Invalid build directory');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const files = ['transition-guard.js','kolekcja.html','collection.html','collection.js','collection.css','channel-actions.css','project-spotlight-data.js','project-spotlights.js','spotlights.css','project-story-extras.js','project-story-extras.css','project-story-history.json','project-story.js','project-story-data.js','project-story.css','project-story-media.json','project-story-sources.json','project-identity.js','project-personalities.css','project-transitions.js','project-transitions.css','project-pages.js','project-page.css','project.html','project-en.html','refinements.css','live-previews.js','live-previews.css','portal-tools-core.js','portal-tools.js','portal-tools.css','qrcodegen.js','health.json','contact.html','contact-en.html','contact.js','contact.css','privacy.js','privacy-ui.js','privacy.css','privacy.html','privacy-en.html','index.html','en.html','style.css','app.js','effects.js','settings.js','monitor.js','brand-intro.js','content.json','content.js','favicon.svg','mobile.css','mobile.js','presentation.js','advanced-effects.js','pwa.js','manifest.webmanifest','sw.js','preview-settings.js','effects-preview.html','effects-preview-en.html','layout-polish.css','layout-polish.js','advanced-model.js','advanced-runtime.js','advanced-settings.js','advanced-settings.css','cinema-gl.js'];
for (const file of files) fs.copyFileSync(path.join(root, file), path.join(out, file));
const publicData=JSON.parse(fs.readFileSync(path.join(root,'content.json'),'utf8'));publicData.projects=(publicData.projects||[]).filter(p=>p.portalHidden!==true);if(publicData.en?.projects)publicData.en.projects=publicData.en.projects.filter(p=>p.portalHidden!==true);fs.writeFileSync(path.join(out,'content.json'),JSON.stringify(publicData,null,2));fs.writeFileSync(path.join(out,'content.js'),'window.PORTAL_CONTENT = '+JSON.stringify(publicData)+';\n');
for (const dir of ['project-stories','live-previews','branding','thumbnails','public-projects','github-projects','responsive','icons']) {
 const src = path.join(root, 'assets', dir);
 if (fs.existsSync(src)) fs.cpSync(src, path.join(out, 'assets', dir), { recursive: true });
}
for (const [file, lang] of [['index.html','pl'],['en.html','en']]) {
 const target = path.join(out, file);
 let html = fs.readFileSync(target, 'utf8');html=html.replace('<html ','<html data-project-pages="static" ');
 const image = new URL('assets/branding/kod-ai-i-reszta.png', base).href;
 html = html.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]+("\s*\/?>)/g, '$1'+image+'$2');
 html = html.replace(/(<link rel="alternate" hreflang="pl" href=")[^"]+("\s*\/?>)/g, '$1'+base.href+'$2');
 html = html.replace(/(<link rel="alternate" hreflang="en" href=")[^"]+("\s*\/?>)/g, '$1'+new URL('en.html',base).href+'$2');
 html = html.replace(/<link rel="canonical"[^>]*>/g, '');
 html = html.replace('</head>', '<link rel="canonical" href="'+new URL(lang==='pl'?'':'en.html',base).href+'"></head>');
 fs.writeFileSync(target, html);
}
const projectPageUrls=require('./build-project-pages.cjs').generate(root,out,base);
projectPageUrls.push(...require('./build-collection.cjs').generate(root,out,base));
fs.writeFileSync(path.join(out, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: '+new URL('sitemap.xml',base).href+'\n');
fs.writeFileSync(path.join(out, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+base.href+'</loc></url><url><loc>'+new URL('en.html',base).href+'</loc></url>'+projectPageUrls.map(url=>'<url><loc>'+url+'</loc></url>').join('')+'</urlset>\n');
fs.writeFileSync(path.join(out, '_headers'), '/content.json\n  Cache-Control: public, max-age=0, must-revalidate\n/content.js\n  Cache-Control: public, max-age=0, must-revalidate\n');
console.log('Built static site: dist ('+base.href+')');

// Content-derived worker version also changes after automated content refreshes.
const crypto=require('node:crypto');const hash=crypto.createHash('sha256');
for(const file of files.filter(x=>x!=='sw.js'))hash.update(fs.readFileSync(path.join(out,file)));
const worker=fs.readFileSync(path.join(out,'sw.js'),'utf8').replace('__BUILD_ID__',hash.digest('hex').slice(0,16));
fs.writeFileSync(path.join(out,'sw.js'),worker);
