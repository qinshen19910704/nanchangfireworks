// Opening spreads. The original photos stay in the gallery; commissioned illustrations carry their own labels.
import {icon} from './icons.mjs';
import {pyro,wings} from './experience.mjs';
import {caption,panorama} from './views.mjs';

export function plate({root,page},key,low=false) {
 const src=root+'assets/edition/'+key;
 const [width,height]={dragon:[1860,846],migration:[1859,846],crossing:[1881,836],foil:[1280,712]}[key];
 return `<picture class="plate plate-${key}" aria-hidden="true">
  <source type="image/avif" media="(max-width:800px)" srcset="${src}-small.avif">
  <source type="image/avif" srcset="${src}${low&&page==='fireworks'?'-small':''}.avif">
  <img width="${width}" height="${height}" alt="" src="${src}.webp" ${low?'loading="lazy"':'fetchpriority="high"'}>
 </picture>`;
}

// Sunburst etched into the stationery, and used in print-sized illustrations.
export function star(lines=28) {
 const ribs=Array.from({length:lines},(_,i)=>`<path transform="rotate(${(i*360/lines).toFixed(2)})" d="M0 -9V-${i%2?43:56}m0 -4v-3"/>`).join('');
 return `<svg class="star" viewBox="-64 -64 128 128" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">${ribs}</svg>`;
}

export function folio(ctx,crumb,tag,alternative='') {
 return `<div class="folio">${crumb()}<span lang="en">${alternative||tag}</span></div>`;
}

function scenery(ctx,scenes,photograph) {
 return `<div class="scene-art">${scenes.map(([key],i)=>{
   let img;
   if(key==='dragon'||key==='migration')img=plate(ctx,key);
   else if(['manta','liuyang'].includes(key))img=panorama(ctx,key,true);
   else if(key==='finale')img=`<picture class="plate"><img width="1774" height="887" alt="" loading="lazy" src="${ctx.root}assets/img/finale.webp"></picture>`;
   else img=photograph(key,'',!i);
   // Additional scenes don't request a byte until selected.
   return i?`<template data-slide="${i}">${img.replace('loading="lazy"','loading="eager"')}</template>`:`<div class="playing" data-slide="0">${img}</div>`;
 }).join('')}</div>`;
}

function strip(ctx,items) {
 const {w,root,page}=ctx;
 return `<div class="takes js-only" role="group" aria-label="${w.nav[page]}">
   <div class="take-name" aria-live="polite" aria-atomic="true"><b>01</b><span>${items[0][1]}</span></div>
   <div class="take-film">${items.map(([key,title],i)=>`<button type="button" data-take="${i}" aria-pressed="${i===0}" aria-label="${title}"><img width="96" height="56" alt="" src="${root}assets/edition/take-${key}.webp"></button>`).join('')}</div>
 </div>`;
}
export function fireworksCover(ctx,ui,{title,intro,launch}) {
 const {t,w,i}=ctx, {button,link,bread}=ui;
 const scenes=[
  ['dragon',t('Golden dragon','金龙腾焰','Dragón dorado','Dragon d’or')],
  ['liuyang',t('Golden willows','满江金柳','Sauces dorados','Saules dorés')],
  ['finale',t('Crimson finale','绯红终章','Final carmesí','Final carmin')]];
 const headline=i===1
   ? `<span class="brush">${title.slice(0,2)}</span><span>${title.slice(2)}</span>`
   : title;
 return `<section class="scene plant-hero pyro-hero" data-reel>
   ${scenery(ctx,scenes)}
   <div class="shell scene-shell">
    ${folio(ctx,bread,'AFTER DARK PYRO &nbsp; / &nbsp; LIUYANG, CHINA')}
    <div class="scene-copy">
     <div class="edition-label"><i aria-hidden="true"></i>${pyro}<span> / </span>${t('Liuyang, China','湖南 · 浏阳','Liuyang, China','Liuyang, Chine')}</div>
     <h1>${headline}</h1><p>${intro}</p>
     <div class="btn-row">${button('catalog',w.catalog,'white')+link('contact?topic=export',w.quote)}</div>
    </div>
    <div class="plant-image"><div class="space-view space-bloom" data-stage="fireworks"></div>${launch(ctx)}</div>
    <div class="scene-end"><div class="paper-links"><a class="down-cue" href="#ranges">${icon('down')}${w.categories}</a>${link('oem',w.nav.oem)}${link('export',w.nav.export)}</div>
    <div class="reel-end">${caption(ctx)}${strip(ctx,scenes)}</div></div>
   </div>
 </section>`;
}

export function airFrame(ctx) {
 const {t}=ctx;
 return `<div class="aero-label"><span>01</span>
  <b>560<small>g</small></b>${t('Aircraft weight','单机重量','Peso del dron','Poids du drone')}</div>
  <div class="aero-label"><span>02</span><b>25<small>min</small></b>${t('Max. flight time','最长续航','Tiempo máx. de vuelo','Autonomie max.')}</div>`;
}
export function rotor(ctx) {
 return `<div class="type-eco" aria-hidden="true">ECO</div>
   <div class="orbit-floor" aria-hidden="true"><i></i><i></i><i></i></div>
   <div class="product-brand">${wings(ctx.root)}</div>`;
}
export function labelDeck(ctx,low=false) {
 return `<div class="label-deck" aria-hidden="true">
    <div class="sheets"><div class="sheet ink-sheet">${star()}</div><div class="sheet red-sheet">${star()}</div>
    <div class="sheet top-sheet">${plate(ctx,'foil',low)}</div></div>
    <div class="swatch"><i></i><i></i><i></i><i></i><i></i></div>
 </div>`;
}

function showCover(ctx,u,o) {
 const scenes=[
   ['migration',ctx.t('Sky whale','鲸游星海','Ballena celeste','Baleine céleste')],
   ['manta',ctx.t('Manta ray','星空蝠鲼','Mantarraya','Raie manta')]
 ];
 return `<section class="scene aqua" data-reel>${scenery(ctx,scenes)}
   <div class="shell scene-shell">${folio(ctx,u.bread,'NANJING MODERN DRONE')}
    <div class="scene-copy">
     <div class="edition-label"><i></i>${o.tag}</div>
     <h1>${o.title}</h1><p>${o.description}</p>
     <div class="btn-row">${o.actions}</div>
    </div>
    <div class="scene-end"><div class="footage">${caption(ctx)}${u.link('gallery',ctx.w.viewGallery)}</div>${strip(ctx,scenes)}</div>
   </div></section>`;
}

function cameraCover(ctx,u,o) {
 const {photo,t}=ctx;
 const scenes=[3,1,2,12].map(n=>[photo.photos[n].key,photo.photos[n].title]);
 return `<section class="scene lens" data-reel>${scenery(ctx,scenes,(key,cls,priority)=>u.photograph(key,cls,priority))}
   <div class="shell scene-shell">${folio(ctx,u.bread,'NANCHANG FIREWORKS &nbsp; / &nbsp; PHOTO ARCHIVE')}
   <div class="scene-copy">
     <div class="edition-label">${icon('camera')}${o.tag}</div>
     <h1>${o.title}</h1><p>${o.description}</p>
     <div class="btn-row">${u.button('#photos',t('All photos','浏览全部照片','Todas las fotos','Toutes les photos'),'white','down')}${u.link('#singapore',photo.featureTitle)}</div>
   </div>
   <div class="scene-end">${strip(ctx,scenes)}</div>
  </div></section>`;
}

function catalogCover(ctx,u,o) {
 return `<section class="scene collection"><div class="shell scene-shell">
  ${folio(ctx,u.bread,'AFTER DARK PYRO &nbsp; / &nbsp; COLLECTION')}
  <div class="scene-copy"><div class="edition-label"><i></i>${o.tag}</div>
   <h1>${o.title}</h1><p>${o.description}</p></div>
  <div class="count-print" aria-hidden="true">${star(40)}<b>19</b>
   <span>${ctx.t('Product categories','烟花品类','Categorías de productos','Catégories de produits')}</span></div>
   ${caption(ctx)}
 </div></section>`;
}

function studioCover(ctx,u,o) {
 return `<section class="scene letterpress"><div class="shell scene-shell">
    ${folio(ctx,u.bread,'AFTER DARK PYRO &nbsp; / &nbsp; PRIVATE LABEL')}
    <div class="scene-copy">
     <div class="edition-label"><i></i>After Dark Pyro</div>
     <h1>${o.title}</h1><p>${o.description}</p>
     <div class="btn-row">${o.actions}</div>
    </div>
    <div class="mockup">${labelDeck(ctx)}${caption(ctx)}</div>
   </div>
  </section>`;
}

function seaCover(ctx,u,o) {
 return `<section class="scene sea">
   <div class="scene-art">${plate(ctx,'crossing')}</div>
   <div class="shell scene-shell">
    ${folio(ctx,u.bread,'AFTER DARK PYRO &nbsp; / &nbsp; EXPORT')}
    <div class="scene-copy">
     <div class="edition-label">${icon('globe')}${o.tag}</div>
     <h1>${o.title}</h1>
    </div>
    <div class="sea-footer">
     <p>${o.description}</p><div class="btn-row">${o.actions}</div>
    </div>
    ${caption(ctx)}
   </div>
  </section>`;
}

function heritageCover(ctx,u,o) {
 return `<section class="scene history"><div class="shell scene-shell">
   ${folio(ctx,u.bread,'NANCHANG FIREWORKS &nbsp; / &nbsp; OUR STORY')}
   <div class="vintage" aria-hidden="true"><b>1990</b><span>${star(24)}<em>EST.</em></span></div>
   <div class="scene-copy">
     <div><div class="edition-label"><i></i>${o.tag}</div><h1>${o.title}</h1></div>
     <p>${o.description}</p>
   </div>
  </div></section>`;
}

export function coverPage(ctx,u,o) {
 const render={drones:showCover,gallery:cameraCover,catalog:catalogCover,export:seaCover,oem:studioCover,about:heritageCover}[ctx.page];
 if(!render)throw Error('No cover for '+ctx.page);
 return render(ctx,u,o);
}

// Inside the wrapping studio, the same graphic appears on stock, a proof and folded sleeves.
export function pressProof(ctx,n) {
 const art=`<span class="folio-print">${n===0?star(24):plate(ctx,'foil',true)}</span>`;
 return `<div class="press-proof proof-${n}" aria-hidden="true">
   ${n===0?`${art}${art}${art}`:n===1?`${art}<i></i>`:`${art}${art}${art}`}
  </div>`;
}
export function motif(ctx,index) {
 if(ctx.page==='oem')return pressProof(ctx,index);
 if(ctx.page!=='drones')return '';
 return `<div class="constellation"><img src="${ctx.root}assets/edition/constellation-${['city','music','form'][index]}.webp" alt="" width="936" height="510" loading="lazy"></div>`;
}
export function closePrint() {
 return `<svg aria-hidden="true" class="coda-sun" viewBox="-300 -300 600 600" fill="none" stroke="currentColor">
    ${Array.from({length:52},(_,n)=>`<path d="M0 26Q${n%3*13+24} ${n%4*9+80} 0 ${n%3*26+247}" transform="rotate(${(360/52*n).toFixed(3)})" stroke-dasharray="${n%2?'3 6':'1000'}"/>`).join('')}
   </svg>`;
}
export function companyAlbum(ctx,ui) {
 const {photo}=ctx;
 return `<div class="album">
   ${[12,10,4].map(k=>`<figure>${k===4?ui.photograph(k):ui.plantPhoto(photo.photos[k].key)}
    <figcaption>${photo.photos[k].title}</figcaption></figure>`).join('')}
  </div>`;
}
