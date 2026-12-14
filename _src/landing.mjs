import { icon } from './icons.mjs';
import { escape as h } from './components.mjs';
import { homeCopy } from './home.mjs';

export function homePage(ctx,ui) {
 const {w,i,t,root}=ctx;
 const c=homeCopy(t);
 const {url,artwork,button,link,kicker,heading,stats,steps,comparison,packaging,booking,galleryPreview}=ui;
 const slides=['golden-sky','dragon','finale'];
 const scenes=slides.map((name,n)=>`<button type="button" class="scene" data-slide="${n}" aria-label="${h(c.scenes[n])}" aria-pressed="${n===0}">
   <img src="${root}assets/img/${name}-thumb.webp" width="92" height="56" alt="" fetchpriority="low"></button>`).join('');
 const cards=c.services.map(([tag,name,desc],n)=>{
   let target=n?'drones':'export', action=n?w.moreShow:w.more;
   return `<article class="service" id="${n?'drone':'fireworks'}">
      <a class="service-img" href="${url(target)}" aria-label="${h(action)}">
        ${n?ui.photograph(2):artwork('finale','','',false,true)}
        <span class="circle">${icon('northeast')}</span>
      </a>
      <div class="service-desc">
         <span class="mini">0${n+1} <span>/</span> ${h(tag)}</span>
         <h3>${h(name)}</h3><p>${h(desc)}</p>
         <div class="actions">${link(target,action)}${n?'':link('catalog',w.catalog,'subtle')}</div>
      </div>
    </article>`;
 }).join('');
 return `<section class="hero" aria-labelledby="welcome">
    <div class="backdrops" aria-hidden="true" data-base="${root}assets/img/">
     ${artwork(slides[0],'','active',true)}
     ${slides.slice(1).map(s=>`<div class="art" data-src="${s}"></div>`).join('')}
    </div>
    <div class="shell hero-inner">
      <div class="intro">
         ${kicker(c.eyebrow)}
         <h1 id="welcome"><span>${h(c.title[0])} <em>&amp;</em></span> <span>${h(c.title[1])}</span></h1>
         <p>${h(c.intro)}</p>
         <div class="btn-row">
           ${button('catalog',w.catalog)}
           <a class="btn ghost" href="${url('gallery')}">${icon('grid')}${h(w.viewGallery)}</a>
         </div>
      </div>
      <div class="hero-tools" role="group" aria-label="${w.views}">
        <div class="pager">
          <button type="button" class="circle" data-move="-1" aria-label="${w.prev}">${icon('arrow','flip')}</button>
          <button type="button" class="circle" data-move="1" aria-label="${w.next}">${icon('arrow')}</button>
          <span class="position" aria-hidden="true"><b>01</b><i></i>03</span>
          <span class="sr" data-scene-title aria-live="polite">${h(c.scenes[0])}</span>
        </div>
        <div class="scenes">${scenes}</div>
      </div>
      <a class="scroll-link" href="#group">${w.jump} ${icon('down')}</a>
    </div>
   </section>
   ${stats(c.facts)}
   <section class="section business" id="problem">
     <div class="shell">
       ${heading(c.kicker,c.heading,c.overview,link('about',w.moreAbout))}
       <div class="service-grid" id="catalog">${cards}</div>
     </div>
   </section>
   ${packaging(c.oemTitle,c.oemIntro,link('oem',w.moreOem))}
   ${galleryPreview(c.galleryTitle,c.galleryText)}
   ${comparison(c.compareTitle,c.compareIntro,ctx.plans,`<div id="compliance" class="doc-link">${link('export#compliance',t('Product documentation by market','查看各市场的产品文件说明','Documentación por mercado','Documents par marché'))}</div>`)}
   ${steps(c.processTitle,c.steps)}
   ${booking()}`;
}
export function galleryPage(ctx,ui) {
 const {photo,w}=ctx;
 return `${ui.pageHero({title:photo.title,description:photo.text,tag:w.galleryLabel})}
    <section class="archive section" aria-label="${w.nav.gallery}">
     <div class="shell">
       <div class="filters" role="group" aria-label="${photo.filter}">
        ${Object.entries(photo.groups).map(([id,label])=>`<button type="button" data-filter="${id}" aria-pressed="${id==='all'}">${h(label)}</button>`).join('')}
        <output aria-live="polite">${photo.photos.length} / ${photo.photos.length}</output>
       </div>
       <div class="photo-grid">${photo.photos.map((p,n)=>ui.figure(p.key,n<3)).join('')}</div>
     </div>
    </section>
    <section id="singapore" class="section field-story"><div class="shell split">
       <div>${ui.kicker(photo.feature)}<h2>${h(photo.featureTitle)}</h2><p>${h(photo.featureText)}</p>${ui.link('drones#combined',w.moreShow)}</div>
       <figure>${ui.photograph('drone_team_singapore')}<figcaption>${h(photo.photos[7].title)}</figcaption></figure>
    </div></section>
    ${ui.booking('contact?topic=drones',w.planShow)}`;
}
