import { languages, routes, phone, email, telephone, legal } from './site.mjs';
import { icon } from './icons.mjs';

export function escape(text) {
 if (text === undefined || text === null) throw new Error('Empty content field');
 return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
const h = escape;
const pad = n => String(n).padStart(2, '0');
export function components(ctx) {
 const {t, i, page, w, lang, photo, plans, root} = ctx;
 function url(target) {
   if (target.startsWith('#') || target.startsWith('tel:') || target.startsWith('mailto:')) return target;
   const [,key,suffix]=target.match(/^([^?#]+)(.*)$/);
   if(!routes[key]) throw new Error('Wrong target '+target);
   if(key===page && suffix.startsWith('#')) return suffix;
   if(key==='home' && i===0) return (root||'./') + suffix;
   return root+routes[key][i]+suffix;
 }
 const button = (target,label,cls='primary',glyph='arrow') =>
   `<a class="btn ${cls}" href="${h(url(target))}">${h(label)}${glyph ? icon(glyph) : ''}</a>`;
 const link = (target,label,cls='') =>
   `<a class="text-link ${cls}" href="${h(url(target))}">${h(label)}${icon('arrow')}</a>`;
 const kicker = label => `<div class="kicker">${h(label)}</div>`;
 const heading = (tag,title,desc='',cta='') => `<div class="section-head"><div>${tag?kicker(tag):''}<h2>${h(title)}</h2></div>${desc || cta ? `<div class="section-aside">${desc?`<p>${h(desc)}</p>`:''}${cta}</div>`:''}</div>`;
 const mark = `<img src="${root}assets/factory/mark.svg" width="59" height="48" alt="">`;
 const brand = () => `<a class="brand" href="${h(url('home'))}" aria-label="${i===1?'南昌烟花实业 · ':''}Nanchang Fireworks · ${h(w.nav.home)}">
   ${mark}<span class="logotype">${i===1?'<b>南昌烟花实业</b> <small lang="en">NANCHANG FIREWORKS</small>':'<b>Nanchang</b> <small>Fireworks</small>'}</span></a>`;
 const navLinks = (keys,active=true) => keys.map(k => `<a href="${url(k)}"${active && k===page?' aria-current="page"':''}${active && k==='fireworks' && ['catalog','oem','export'].includes(page)?' class="is-related"':''}>${h(w.nav[k])}</a>`).join('');
 function languageLinks() {
   return languages.map((l,j) => `<a href="${root + (page==='home'&&j===0?'./':routes[page][j])}" hreflang="${l.html}" lang="${l.html}"${i===j?' aria-current="page"':''}>${l.name}${i===j?icon('check'):''}</a>`).join('');
 }
 const enquiry={aircraft:'hardware',catalog:'catalog',fireworks:'export',export:'export',drones:'drones',oem:'oem'}[page];
 const contactPath=enquiry?'contact?topic='+enquiry:'contact';
 function header() {
   return `<a class="skip" href="#main">${w.skip}</a>
    <header class="masthead" id="masthead">
     <div class="mast-inner wide">
       ${brand()}
       <nav class="nav-main" aria-label="${w.mainNav}">${navLinks(['fireworks','aircraft','drones','gallery','about'])}</nav>
       <div class="head-actions">
         <details class="langs" data-pop>
           <summary aria-label="${lang.code} · ${w.lang} · ${lang.name}">${icon('globe')}<span>${lang.code}</span>${icon('chevron')}</summary>
           <div class="langs-list">${languageLinks()}</div>
         </details>
         ${button(contactPath,w.quote,'head-quote','northeast')}
         <details class="mob" data-pop>
           <summary aria-label="${w.menu}">${icon('menu')+icon('close')}</summary>
           <nav class="mobile-list" aria-label="${w.menu}">${navLinks(['home','fireworks','aircraft','catalog','oem','export','drones','gallery','about'])}
             ${button(contactPath,w.quote,'primary','northeast')}
           </nav>
         </details>
       </div>
     </div>
    </header>`;
 }
 function footer() {
   return `<footer class="footer"><div class="wide">
     <div class="footer-grid">
      <div class="foot-brand">${brand()}<p>${h(w.footerText)}</p></div>
      <div><h2>${t('Manufacturing','工厂与产品','Fabricación','Fabrication')}</h2>${navLinks(['fireworks','aircraft','catalog','oem','export'],false)}</div>
      <div><h2>${w.company}</h2>${navLinks(['about','drones','gallery','contact'],false)}</div>
      <div class="foot-contact"><h2>${w.getInTouch}</h2>
        <a href="mailto:${email}">${email}</a><a href="tel:${telephone}">${phone}</a>
        <address>${h(w.address)}</address>
      </div>
     </div>
     <div class="footer-base">
       <span>© <span data-year>2026</span> ${i===1?'南昌烟花实业有限公司 · ':''}${legal}</span>
       <a href="#top">${w.top}${icon('north')}</a>
     </div>
    </div></footer>`;
 }
 function bread() {
   return `<nav class="crumb" aria-label="${w.bread}"><a href="${url('home')}">${w.nav.home}</a>${icon('chevron')}${['oem','export','catalog'].includes(page)?`<a href="${url('fireworks')}">${w.nav.fireworks}</a>${icon('chevron')}`:''}<span aria-current="page">${h(w.nav[page])}</span></nav>`;
 }
 const artwork = (key,alt='',cls='',eager=false,small=false) => {
   const [width,height] = {'golden-sky':[1683,935],dragon:[1881,836],finale:[1774,887],'after-dark':[1536,1024]}[key];
   const file=root+'assets/img/'+key;
   return `<picture class="art ${cls}">${!small?`<source media="(max-width: 700px)" srcset="${file}-sm.webp">`:''}<img src="${file}${small?'-sm':''}.webp" width="${width}" height="${height}" alt="${h(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'}></picture>`;
 };
 const findPhoto = n=> typeof n==='number'?photo.photos[n]:photo.photos.find(img=>img.key===n);
 function photograph(key,cls='',eager=false) {
   const p = findPhoto(key);
   return `<img class="photo ${cls} ${p.key}" alt="${h(p.alt)}" width="${p.w}" height="${p.h}" src="${root}assets/previews/${p.key}.webp" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}>`;
 }
 function panelPicture(id,alt='',priority=true) {
   const src=root+'assets/factory/'+id+'-';
   const sizes='(max-width: 740px) 100vw, '+(page==='home'?'51vw':'57vw');
   return `<picture class="portal-art ${id}">
     <source type="image/avif" media="(max-width: 480px)" srcset="${src}736.avif">
     <source type="image/avif" srcset="${src}840.avif 840w, ${src}1254.avif 1254w" sizes="${sizes}">
     <img src="${src}840.webp" srcset="${src}580.webp 580w, ${src}840.webp 840w, ${src}1254.webp 1254w" sizes="${sizes}" alt="${h(alt)}" width="1254" height="1254" ${priority?'fetchpriority="high"':'loading="lazy"'}></picture>`;
 }
 function plantPhoto(key,priority=false) {
   const p=findPhoto(key);
   return `<picture class="plant-photo"><source media="(min-width: 700px)" srcset="${root}assets/factory/${p.key}.webp">${photograph(key,'',priority)}</picture>`;
 }
 function productArt(priority=false) {
   return `<picture class="model"><source media="(min-width: 720px)" srcset="${root}assets/factory/studio-1400.webp"><img src="${root}assets/factory/studio-720.webp" width="720" height="480" alt="${t('ECO light show drone illustration','ECO 表演无人机产品示意图','Ilustración de un dron ECO para espectáculos','Illustration du drone de spectacle ECO')}" ${priority?'fetchpriority="high"':'loading="lazy"'}></picture>`;
 }
 function pageHero({title,description,art,actions='',cls='',tag=''}) {
   const photoArt={about:'factory_assembly2',gallery:'drone_westin'}[page];
   const hasArt=art||photoArt;
   return `<section class="subhero ${hasArt?'with-art':'paperless'} ${cls}">
     <div class="shell interior">
       <div class="sub-copy">${bread()}
       ${tag?kicker(tag):''}<h1>${h(title)}</h1><p>${h(description)}</p>
       ${actions?`<div class="btn-row">${actions}</div>`:''}</div>
       ${hasArt?`<div class="sub-image">${art?artwork(art,'','sub-bg',true):plantPhoto(photoArt,true)}</div>`:''}
     </div></section>`;
 }
 function stats(facts) {
   return `<div class="facts"><dl class="shell" id="group">${['1990','19','5','1,000<span>+</span>'].map((v,n)=>`<div><dt>${h(facts[n])}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`;
 }
 function steps(title,items,tag=w.process) {
   return `<section class="section steps" id="process"><div class="shell">${heading(tag,title)}
    <ol class="steps-grid">${items.map(([name,desc],n)=>`<li><span aria-hidden="true">${pad(n+1)}</span><h3>${h(name)}</h3><p>${h(desc)}</p></li>`).join('')}</ol>
   </div></section>`;
 }
 function comparison(title,intro,list=plans,more='') {
   function destination(target) {
     if (page==='export' && target===page) return 'catalog';
     if (page==='drones') return target===page ? 'contact?topic=drones' : 'contact?topic=combined';
     return target;
   }
   return `<section class="section plan-section" id="compare"><div class="shell divided">
     <div>${kicker(w.timeframe)}<h2>${h(title)}</h2><p>${h(intro)}</p>${more}</div>
     <div class="plan-list">${list.map(([target,wait,name,desc])=>`<a class="plan" href="${url(destination(target))}">
       <div><h3>${h(name)}</h3><p>${h(desc)}</p></div>
       <strong>${wait} <small>${w.unit}</small></strong>${icon('northeast')}</a>`).join('')}
       <p class="note">${h(w.dateNotice)}</p>
     </div></div></section>`;
 }
 function faq(items,title=w.questions) {
   return `<section class="section faq" id="faq"><div class="shell divided">
      <div>${kicker('FAQ')}<h2>${h(title)}</h2></div>
      <div>${items.map(([q,a])=>`<details><summary>${h(q)}${icon('plus')}</summary><p>${h(a)}</p></details>`).join('')}</div>
     </div></section>`;
 }
 const booking = (to='contact',label=w.quote,title=w.cta,lead=w.ctaText) =>
   `<section class="cta" id="contact"><div class="shell">
      <div>${kicker('Nanchang Fireworks')}<h2>${h(title)}</h2><p>${h(lead)}</p></div>
      <div class="cta-actions">${button(to,label,'white','northeast')}<a class="direct" href="mailto:${email}">${email}</a></div>
   </div></section>`;
 function figure(key,eager=false) {
   const p=findPhoto(key);
   return `<figure class="gallery-item" data-group="${p.group}">
     <a href="${root+p.path}" class="zoom" data-heading="${h(p.title)}" aria-label="${h(w.enlarge+' · '+p.title)}"><picture>${photograph(p.key,'',eager)}</picture><span>${icon('zoom')}</span></a>
     <figcaption>${h(p.title)}</figcaption></figure>`;
 }
 function photoDialog() {
   return `<dialog class="viewer" aria-label="${w.nav.gallery}">
     <div class="viewer-inner">
       <button class="circle viewer-close" type="button" aria-label="${w.close}" autofocus>${icon('close')}</button>
       <div class="viewer-image"></div>
       <div class="viewer-bar">
        <button type="button" class="circle" data-step="-1" aria-label="${w.prev}">${icon('arrow','flip')}</button>
        <p aria-live="polite" aria-atomic="true"></p>
        <button type="button" class="circle" data-step="1" aria-label="${w.next}">${icon('arrow')}</button>
       </div>
     </div>
   </dialog>`;
 }
 const galleryPreview = (title,desc,images=[1,6,4]) =>
  `<section class="section gallery-preview" id="gallery"><div class="shell">
    ${heading(w.galleryLabel,title,desc,link('gallery',w.viewGallery))}
    <div class="photo-grid">${images.map(k=>figure(k)).join('')}</div>
   </div></section>`;
 const packaging = (title,desc,action) =>
   `<section class="section packaging" id="private-label"><div class="shell split">
     <figure>${artwork('after-dark',w.packageAlt,'',false,true)}<figcaption>${w.packageCaption}</figcaption></figure>
     <div>${kicker('After Dark Pyro  /  OEM')}<h2>${h(title)}</h2><p>${h(desc)}</p>${action}</div>
   </div></section>`;
 const previewTitle=t('Light show preview','灯光秀预演','Vista previa del show','Aperçu du spectacle');
 const playButton = (cls='') => `<button type="button" data-preview class="watch js-only ${cls}" aria-haspopup="dialog"><span>${icon('play')}</span><b>${previewTitle}</b><small lang="en">00:24</small></button>`;
 function showDialog() {
   const start=t('Play','播放','Reproducir','Lecture'), pause=t('Pause','暂停','Pausar','Pause');
   const chapters = t(['Drones','Fireworks','Combined show'],['无人机编队','焰火绽放','联合演出'],['Drones','Pirotecnia','Show combinado'],['Drones','Feux d’artifice','Spectacle combiné']);
   return `<dialog class="theatre" aria-label="${previewTitle}" data-module="${root}assets/factory/sky.js?v=${ctx.previewRevision}">
     <div class="theatre-tools"><div><strong>${previewTitle}</strong><span>${t('Digital simulation','数字模拟','Simulación digital','Simulation numérique')}</span></div>
      <button type="button" class="circle exit" aria-label="${w.close}">${icon('close')}</button></div>
     <div class="cinema"><canvas width="1280" height="720" role="img" aria-label="${h(chapters.join(' / '))}"></canvas>
       <p class="fallback" hidden>${t('The preview is unavailable. See real performances in the gallery.','预演暂时无法加载，请查看真实演出照片。','La vista previa no está disponible. Visita la galería.','Aperçu indisponible. Découvrez la galerie.')}</p></div>
     <div class="transport">
      <button type="button" class="circle toggle" data-play="${start}" data-pause="${pause}" data-restart="${t('Replay','重新播放','Volver a reproducir','Revoir')}" aria-label="${start}">${icon('play')+icon('pause')+icon('restart')}</button>
      <input type="range" min="0" max="24" step="0.1" value="0" aria-label="${t('Playback time','播放进度','Tiempo de reproducción','Durée de lecture')}">
      <time datetime="PT0S">00:00 / 00:24</time>
     </div>
     <div class="chapters">${chapters.map((c,n)=>`<button type="button" data-chapter="${n}">${c}</button>`).join('')}${link('gallery',w.showPhotos)}</div>
   </dialog>`;
 }
 return {playButton,showDialog,panelPicture,plantPhoto,productArt,url,button,link,heading,kicker,brand,header,footer,bread,artwork,photograph,pageHero,stats,steps,comparison,faq,booking,figure,photoDialog,galleryPreview,packaging};
}
