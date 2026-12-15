import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {routes, languages, canonical, base, meta, words} from './site.mjs';
import {plans} from './home.mjs';
import {photography} from './photos.mjs';
import {components} from './components.mjs';
import {homePage, galleryPage} from './landing.mjs';
import {head,previewRevision} from './head.mjs';
import {fireworksPage,aircraftPage} from './factories.mjs';
import {catalogPage} from './catalog.mjs';
import {exportPage, oemPage} from './export.mjs';
import {contactPage} from './contact.mjs';
import {dronePage} from './shows.mjs';
import {aboutPage} from './about.mjs';
import {immersive,room} from './experience.mjs';

const target=fileURLToPath(new URL('../',import.meta.url));
const save=(file,data)=>{
 const out=path.join(target,file);
 fs.mkdirSync(path.dirname(out),{recursive:true});
 fs.writeFileSync(out,data.trim().replace(/[ \t]+$/gm,'')+'\n');
};

const templates={home:homePage,fireworks:fireworksPage,aircraft:aircraftPage,export:exportPage,catalog:catalogPage,oem:oemPage,drones:dronePage,gallery:galleryPage,about:aboutPage,contact:contactPage};
const urls=[];
for(const [i,lang] of languages.entries()) {
 const t=(...values)=>{
  if (values.length!==4 || !values[i]) throw new Error('Check translations for '+values[0]);
  return values[i];
 };
 const common={i,lang,t,previewRevision,w:words(t),photo:photography(t),plans:plans(t)};
 for (const [page,render] of Object.entries(templates)) {
    const file=routes[page][i];
    const ctx={...common,page,m:meta(t)[page],root:file.includes('/')?'../':''};
    const ui=components(ctx);
    const content=render(ctx,ui);
    const withDialog=content.includes('class="zoom"');
    const doc=`<!DOCTYPE html>
<html lang="${lang.html}" id="top">
${head(ctx)}
<body class="page-${page}">
  ${ui.header()}
  <main id="main">
   ${content}
  </main>
  ${ui.footer()}
  ${withDialog?ui.photoDialog():''}
  ${['home','drones'].includes(page)?ui.showDialog():''}
  ${immersive(page)?room(ctx,ui):''}
</body>
</html>`;
    if (doc.includes('undefined') || doc.includes('NaN')) throw new Error(file);
    save(file,doc);
    // Represent the original photographs in search, not the preview thumbnails.
    const images=page==='gallery' ? common.photo.photos.map(p=>base+p.path) : [];
    urls.push({url:canonical(page,i),images});
 }
}
save('robots.txt',`User-agent: *
Allow: /

Sitemap: ${base}sitemap.xml`);
save('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map(({url,images})=>images.length ? `  <url>
    <loc>${url}</loc>
${images.map(image=>`    <image:image><image:loc>${image}</image:loc></image:image>`).join('\n')}
  </url>` : `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>`);
save('404.html',`<!DOCTYPE html>
<html lang="en">
<head>
 <meta charset="utf-8">
 <meta name="viewport" content="width=device-width, initial-scale=1">
 <meta name="robots" content="noindex">
 <title>Page not found | Nanchang Fireworks</title>
 <link rel="icon" href="/assets/brands/after-dark-90.png" type="image/png">
 <link rel="stylesheet" href="/assets/style.css">
 <link rel="stylesheet" href="/assets/views/inside.css">
</head>
<body class="not-found">
 <main><img alt="After Dark Pyro" src="/images/logo.png" srcset="/assets/brands/after-dark-90.png 90w, /assets/brands/after-dark-180.png 180w, /images/logo.png 630w" sizes="70px" width="70" height="86"><p class="mini">Nanchang Fireworks · 404</p><h1>Page not found</h1>
 <div class="btn-row"><a href="/" class="btn primary">Home</a><a href="/zh.html" class="btn ghost" lang="zh-Hans">中文首页</a><a href="/es.html" class="btn ghost" lang="es">Inicio</a><a href="/fr.html" class="btn ghost" lang="fr">Accueil</a></div></main>
</body>
</html>`);
console.log('Built '+urls.length+' pages plus 404, robots.txt and sitemap.xml.');
