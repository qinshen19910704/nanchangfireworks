import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { base, canonical, brand, legal, languages, email, telephone } from './site.mjs';
import { escape as h } from './components.mjs';
import { immersive, pyro, nmd } from './experience.mjs';
const version = file => createHash('sha256').update(readFileSync(new URL('../assets/'+file, import.meta.url))).digest('hex').slice(0,9);
export const previewRevision=version('factory/sky.js');
const inside=version('views/inside.css');
const edition=version('edition/posters.css'),reel=version('edition/reel.js');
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
 const social=page==='home'?'assets/brands/sky-'+lang.id+'.jpg':'assets/edition/share/'+page+'-'+lang.id+'.jpg';
 const subject={
    home:ctx.t('Fireworks and a phoenix drone light show illustration','凤凰无人机编队与烟花联动模拟','Simulación de un fénix con drones y pirotecnia','Simulation de feux d’artifice et de drones formant un phénix'),
    fireworks:pyro+' · '+ctx.t('Liuyang fireworks factory, golden dragon illustration','浏阳烟花工厂，金龙焰火效果示意','Fábrica de Liuyang, ilustración de un dragón dorado','Usine de Liuyang, illustration d’un dragon doré'),
    aircraft:nmd+' · '+ctx.t('ECO show drone illustration','ECO 表演无人机外观示意','Ilustración del dron de espectáculo ECO','Illustration du drone de spectacle ECO'),
    drones:ctx.t('Whale formation concept','无人机鲸鱼编队效果示意','Concepto de una ballena formada por drones','Concept de baleine en drones'),
    gallery:ctx.photo.photos[3].alt,
    catalog:pyro+' · '+ctx.t('Fireworks collections, effect illustrations','烟花产品目录，焰火效果示意','Catálogo, ilustraciones de efectos','Catalogue, illustrations des effets'),
    oem:ctx.t('Private label, illustrated packaging sample','烟花贴牌，锦鲤包装图样示意','Marca propia, ejemplo de embalaje ilustrado','Marque propre, exemple d’emballage illustré'),
    export:ctx.t('Export orders, shipping illustration','工厂出口，海运场景示意','Exportación, ilustración del transporte','Export, illustration du transport'),
    about:ctx.t('Our company since 1990','公司创立于 1990 年','Nuestra empresa desde 1990','Notre société depuis 1990'),
    contact:ctx.t('Contact our Liuyang and Nanjing factories','联系浏阳烟花工厂和南京表演无人机工厂','Contacta con nuestras fábricas de Liuyang y Nankín','Contactez nos usines de Liuyang et Nankin')
 };
 const socialName=(i===1?'南昌烟花实业':brand)+' · '+subject[page];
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
  ${social.endsWith('.jpg')?'<meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">':''}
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
  ${page!=='home'?`<link rel="stylesheet" href="${root}assets/views/inside.css?v=${inside}">
  <link rel="stylesheet" href="${root}assets/edition/posters.css?v=${edition}">${['drones','fireworks','gallery','catalog'].includes(page)?`
  <script src="${root}assets/edition/reel.js?v=${reel}" defer></script>`:''}`:''}
  ${page==='home'?`<link rel="stylesheet" href="${root}assets/opening/opening.css?v=${openingCss}">
  <script type="module" src="${root}assets/opening/show.js?v=${show}"></script>
  `:''}<script type="application/ld+json">${structured(ctx)}</script>
  <script src="${root}assets/site.js?v=${js}" defer></script>
  ${immersive(page)?`<script src="${root}assets/experience/room.js?v=${roomScript}" type="module"></script>`:''}
</head>`;
}
