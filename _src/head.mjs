import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { base, canonical, brand, legal, languages, email, telephone } from './site.mjs';
import { escape as h } from './components.mjs';
import { immersive, pyro, nmd } from './experience.mjs';
const version = file => createHash('sha256').update(readFileSync(new URL('../assets/'+file, import.meta.url))).digest('hex').slice(0,9);
export const previewRevision=version('factory/sky.js');
const inside=version('views/inside.css');
const css=version('style.css'), js=version('site.js');
const roomCss=version('experience/room.css'), roomScript=version('experience/room.js');
const openingCss=version('opening/opening.css'), show=version('opening/show.js');
function structured(ctx) {
  const {lang,page,w,i,m,photo}=ctx;
  const orgID = base+'#organization', siteID=base+'#website', website={'@id':siteID}, publisher={'@id':orgID};
  const url = canonical(page,i);
  const [title,description]=m;
  const graph = [];
  const plants=['fireworks','aircraft'].map((factory,j)=>({
    '@type':'Place','@id':canonical(factory,0)+'#factory',
    name:j?nmd:brand+' · '+w.nav.fireworks,
    url:canonical(factory,i),
    address:{'@type':'PostalAddress',addressLocality:j?'Nanjing':'Liuyang',addressRegion:j?'Jiangsu':'Hunan',addressCountry:'CN'}
  }));
  if (['home','about','contact','fireworks','aircraft'].includes(page)) {
    graph.push({
      '@type':'Organization','@id':orgID,name:brand,legalName:legal,location:plants,
      alternateName:['Nanchang Fireworks Industries','南昌烟花实业','南昌烟花实业有限公司'],
      url:base, logo:{'@type':'ImageObject',url:base+'images/logo.png',width:630,height:770},
      image:base+'assets/brands/factories.jpg',foundingDate:'1990',email,telephone,
      address:{'@type':'PostalAddress',streetAddress:'No. 1 Jiangjun Road',addressLocality:'Liuyang',addressRegion:'Hunan',postalCode:'410300',addressCountry:'CN'},
      brand:[
        {'@type':'Brand',name:pyro,url:canonical('fireworks',i),logo:base+'images/logo.png'},
        {'@type':'Brand',name:'Nanjing Modern Drone',alternateName:nmd,url:canonical('aircraft',i),logo:base+'assets/brands/nmd.svg'}
      ],
      contactPoint:{'@type':'ContactPoint',contactType:'sales',telephone,email,url:canonical('contact',i)}
    });
  }
  if(page==='home') {
    graph.push({'@type':'WebSite', ...website,url:base,name:brand,alternateName:['南昌烟花实业','Nanchang Fireworks Industries'],publisher,inLanguage:languages.map(l=>l.html)});
  }
  const item = {'@type':{about:'AboutPage',gallery:'ImageGallery',catalog:'CollectionPage',contact:'ContactPage'}[page] || 'WebPage',
    '@id':url+'#page',url,name:title,description,inLanguage:lang.html,isPartOf:website,publisher};
  if(['home','about','contact','fireworks','aircraft'].includes(page)) item.about=publisher;
  if(page!=='home') {
    const path=['home',...(['catalog','oem','export'].includes(page)?['fireworks']:[]),page];
    item.breadcrumb={'@id':url+'#breadcrumb'};
    graph.push({'@type':'BreadcrumbList',...item.breadcrumb,itemListElement:path.map((p,j)=>({
      '@type':'ListItem',position:j+1,name:w.nav[p],item:canonical(p,i)
    }))});
  }
  if(page==='gallery') {
    item.image=photo.photos.map(p=>({'@type':'ImageObject',contentUrl:base+p.path,caption:p.alt,name:p.title,width:p.w,height:p.h}));
  }
  if(['export','oem','drones'].includes(page)) {
    item.mainEntity={'@type':'Service',name:ctx.serviceTitle,description,provider:publisher,url};
  }
  if (['aircraft','fireworks'].includes(page)) {
    item.mentions={'@id':plants[page==='aircraft'?1:0]['@id']};
  }
  graph.push(item);
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c');
}
export function head(ctx) {
 const {lang,page,i,m,root} = ctx;
 const [title,desc]=m, url=canonical(page,i);
 const alternates = [...languages.map((l,j)=>[l.html,canonical(page,j)]),['x-default',canonical(page,0)]];
 const ogImages={gallery:'images/drone_campus_dragon.jpg',drones:'images/drone_campus_hands.jpg',about:'images/factory_assembly2.jpg',aircraft:'assets/brands/drone.jpg',home:'assets/brands/sky-'+ctx.lang.id+'.jpg',contact:'assets/brands/factories.jpg'};
 const social=ogImages[page]||'assets/brands/fireworks.jpg';
 const socialName=ctx.photo.photos.find(p=>p.path===social)?.alt||(
   page==='home'?ctx.t('Nanchang Fireworks · Fireworks and a phoenix drone light show illustration','南昌烟花实业 · 凤凰无人机编队与烟花联动模拟','Nanchang Fireworks · Simulación de un fénix con drones y pirotecnia','Nanchang Fireworks · Simulation de feux d’artifice et de drones formant un phénix'):
   social.endsWith('/factories.jpg')?brand+' · '+pyro+' / '+nmd:
   social.endsWith('/fireworks.jpg')?pyro+' · '+ctx.w.nav.fireworks:nmd+' · '+ctx.w.nav.aircraft);
 return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${h(title)}</title>
  <meta name="description" content="${h(desc)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#080b12">
  <link rel="canonical" href="${url}">
  ${alternates.map(([code,url])=>`<link rel="alternate" hreflang="${code}" href="${url}">`).join('\n  ')}
  <meta property="og:site_name" content="${brand}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${lang.og}">
  ${languages.filter(l=>l.id!==lang.id).map(l=>`<meta property="og:locale:alternate" content="${l.og}">`).join('\n  ')}
  <meta property="og:title" content="${h(title)}">
  <meta property="og:description" content="${h(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${base+social}">
  <meta property="og:image:alt" content="${h(socialName)}">
  ${social.startsWith('assets/brands/')?'<meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">':''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${h(title)}">
  <meta name="twitter:description" content="${h(desc)}">
  <meta name="twitter:image" content="${base+social}">
  <meta name="twitter:image:alt" content="${h(socialName)}">
  <link rel="icon" href="${root}images/logo.png" type="image/png" sizes="630x770">
  <link rel="icon" href="${root}assets/brands/after-dark-90.png" type="image/png">
  <link rel="apple-touch-icon" href="${root}images/logo.png">
  <link rel="preload" href="${root}assets/factory/Space.woff2" as="font" type="font/woff2" crossorigin>
  ${page==='home'?['bounds','remote','sound'].map(name=>`<link rel="modulepreload" href="${root}assets/opening/${name}.js${name==='remote'?'?v=light1':''}">`).join('\n  '):''}
  <link rel="stylesheet" href="${root}assets/style.css?v=${css}">
  ${immersive(page)?`<link rel="stylesheet" href="${root}assets/experience/room.css?v=${roomCss}">`:''}
  ${page!=='home'?`<link rel="stylesheet" href="${root}assets/views/inside.css?v=${inside}">`:''}
  ${page==='home'?`<link rel="stylesheet" href="${root}assets/opening/opening.css?v=${openingCss}">
  <script type="module" src="${root}assets/opening/show.js?v=${show}"></script>
  `:''}<script type="application/ld+json">${structured(ctx)}</script>
  <script src="${root}assets/site.js?v=${js}" defer></script>
  ${immersive(page)?`<script src="${root}assets/experience/room.js?v=${roomScript}" type="module"></script>`:''}
</head>`;
}
