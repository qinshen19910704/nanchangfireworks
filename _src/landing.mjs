import { icon } from './icons.mjs';
import { opening } from './opening.mjs';
import { escape as h } from './components.mjs';
import { ranges } from './catalog.mjs';
import {cover,launch,wings,nmd,pyro} from './experience.mjs';

export function homePage(ctx,ui) {
 const {w,i,t,root}=ctx;
 const {url,button,link,kicker,playButton,plantPhoto,booking}=ui;
 const product=ranges(t);
 const factories=[
   ['fireworks','bloom',t('Liuyang, China','湖南 · 浏阳','Liuyang, China','Liuyang, Chine'),
      t('Fireworks Factory','烟花工厂','Fábrica de pirotecnia','Usine de feux d’artifice')],
   ['aircraft','eco',t('Nanjing, China','江苏 · 南京','Nankín, China','Nankin, Chine'),
      t('Show Drone Factory','表演无人机工厂','Fábrica de drones','Usine de drones')]
 ];
 const explore=t('Explore factory','走进工厂','Ver fábrica','Découvrir l’usine');
 const portal=factories.map(([key,art,place,title],n)=>`<div class="gate gate-${key}" id="${n?'drone':'fireworks'}">
    ${cover(ctx,art)}
    <div class="gate-top"><span class="place">${icon('pin')}${place}</span>${launch(ctx,!!n)}</div>
    <a href="${url(key)}" class="gate-copy" draggable="false">
      <span class="maker" lang="en">${n?wings(root,true,true,'')+nmd:'<i aria-hidden="true"></i>'+pyro}</span>
      <strong>${title}</strong>
      <span class="gate-actions"><span class="go">${explore} ${icon('arrow')}</span><span class="move-hint js-only" aria-hidden="true">${icon('orbit')}${t('Drag to rotate','拖动画面旋转','Arrastra para girar','Glissez pour tourner')}</span></span>
    </a>
 </div>`).join('');
 const highlights=t([['1990','Year established'],['02','Factories in China'],['19','Fireworks categories'],['1,000+','Drones in formation']],
    [['1990','创立年份'],['02','自有工厂'],['19','烟花品类'],['1,000+','表演机群规模（架）']],
    [['1990','Año de fundación'],['02','Fábricas en China'],['19','Categorías de pirotecnia'],['1.000+','Drones en formación']],
    [['1990','Création'],['02','Usines en Chine'],['19','Catégories de feux'],['1 000+','Drones en formation']]);
 const homeTitle=t('We manufacture fireworks and show drones.','我们在浏阳造烟花，在南京造表演无人机。','Fabricamos pirotecnia y drones para espectáculos.','Nous fabriquons des feux d’artifice et des drones de spectacle.');
 const intro=t('Nanchang Fireworks began in 1990. Our Liuyang factory makes consumer and professional fireworks. In Nanjing, we build and test the ECO light show drones that fly in our own performances.','南昌烟花实业创立于 1990 年。浏阳工厂生产消费类烟花和专业演出烟花，南京工厂生产、装配并测试 ECO 系列表演无人机。我们的演出团队也使用这些设备完成空中编队。','Nanchang Fireworks nació en 1990. Producimos pirotecnia de consumo y profesional en Liuyang. En Nankín fabricamos y probamos los drones ECO que vuelan en nuestros espectáculos.','Créée en 1990, Nanchang Fireworks produit des feux pour les particuliers et les professionnels à Liuyang. À Nankin, nous fabriquons et testons les drones ECO utilisés dans nos spectacles.');
 const show=t('From the factory to the sky','从工厂到演出现场','De la fábrica al cielo','De l’usine au ciel');
 const selector=t('What we make','工厂产品','Nuestros productos','Nos produits');
 const selected=t(['Fireworks','Show drones'],['烟花系列','表演无人机'],['Pirotecnia','Drones'],['Feux d’artifice','Drones']);
 return `${opening(ctx,ui)}
 <div class="stage" id="factories">
   <div class="duet">
    ${portal}
    <div class="divider js-only"><div class="drag" role="slider" tabindex="0" aria-valuenow="50" aria-valuemin="36" aria-valuemax="64" aria-label="${t('Adjust the factory split','调整两座工厂的画面占比','Ajustar vista de las fábricas','Ajuster la vue des usines')}">${icon('shift')}</div></div>
   </div>
   <div class="deck wide">
     <div class="signature"><span aria-hidden="true"></span>${t('<div><span class="long-since">Manufacturing </span>since 1990</div>','南昌烟花实业 · 始于 1990 年','<div><span class="long-since">Fabricantes </span>desde 1990</div>','<div><span class="long-since">Fabricant </span>depuis 1990</div>')}</div>
     <a class="scroll" href="#group" aria-label="${w.jump}">${icon('down')}</a>
     ${playButton()}
   </div>
 </div>
 <section class="identity shell section" id="group">
   <div class="identity-row" id="problem">
    <div>${kicker(w.identity)}<h2>${i===1?homeTitle.replace('，','，<br>'):homeTitle}</h2></div>
    <div class="lead-block"><p>${intro}</p>${link('about',w.moreAbout)}</div>
   </div>
   <dl class="figures" id="compare">${highlights.map(([num,unit])=>`<div><dt>${unit}</dt><dd>${num}</dd></div>`).join('')}</dl>
 </section>
 <section class="lineup section" id="catalog"><div class="shell">
   <div class="lineup-head"><h2>${selector}</h2>
    <div class="switch js-only" role="group" aria-label="${selector}">${selected.map((s,n)=>`<button type="button" aria-pressed="${n===0}" data-switch="${n}" aria-controls="line-${n}">${s}</button>`).join('')}</div>
   </div>
   <div class="line-panel" id="line-0">
    <div class="effect-grid">${[0,1,5].map((n,m)=>`<a class="effect" href="${url('catalog#'+product[n][0])}">
       <div class="effect-shot"><span class="tile-effects fx-${n}"></span></div>
       <small>0${m+1} / After Dark Pyro</small><strong>${h(product[n][1])}${icon('northeast')}</strong></a>`).join('')}</div>
    <div class="line-menu" id="compliance">${button('catalog',w.catalog,'ink')}${link('oem',w.moreOem)}${link('export',w.nav.export)}</div>
   </div>
   <div class="line-panel" id="line-1"><div class="model-card">
     <div class="line-art product-stage"><div class="product-brand">${wings(root)}</div>${cover(ctx,'studio')}${launch(ctx,true)}</div>
     <div class="line-copy">${kicker(nmd)}<h3>${t('ECO show drone','ECO 系列表演无人机','Dron de espectáculo ECO','Drone de spectacle ECO')}</h3>
     <p>${t('Our Nanjing team manufactures and tests the aircraft for illuminated formations, from city festivals to international shows.','南京工厂生产并测试灯光编队用表演无人机。城市节庆与海外演出中，都能看到 ECO 系列的身影。','En Nankín fabricamos y probamos los drones que protagonizan las formaciones de luz de festivales y eventos internacionales.','Notre équipe de Nankin fabrique et teste les appareils destinés aux spectacles lumineux des festivals et événements internationaux.')}</p>
     ${button('aircraft',w.nav.aircraft,'ink')}</div>
   </div></div>
 </div></section>
 <section class="bridge section" id="process"><div class="shell">
   <div class="bridge-text">${kicker(w.nav.drones)}<h2>${show}</h2>
     <p>${t('Our aerial team choreographs each formation. Our fireworks designers compose the finale to the same score.','我们的无人机团队将图案编排成队形，焰火设计团队为同一段音乐编写焰火终章。','El equipo de drones diseña las formaciones y nuestros especialistas en pirotecnia crean un final al ritmo de la misma música.','Notre équipe de drones compose les figures. Les concepteurs de feux préparent le final sur la même partition.')}</p>
     ${link('drones',w.moreShow)}</div>
   <div class="scene-photo" id="gallery"><a href="${url('gallery')}">${plantPhoto('drone_westin')}
      <span>${w.viewGallery}${icon('northeast')}</span></a></div>
 </div></section>
 ${booking()}`;
}

export function galleryPage(ctx,ui) {
 const {photo,w}=ctx;
 return `${ui.pageHero({title:photo.title,description:photo.text,tag:w.galleryLabel})}
    <section id="photos" class="archive section" aria-label="${w.nav.gallery}">
     <div class="shell">
       <div class="film-head"><h2>${ctx.t('Photo archive','现场影像档案','Archivo fotográfico','Archives photos')}</h2>
        <span aria-hidden="true">${photo.photos.length} PRINTS</span></div>
       <div class="filters" role="group" aria-label="${photo.filter}">
        ${Object.entries(photo.groups).map(([id,label])=>`<button type="button" data-filter="${id}" aria-pressed="${id==='all'}">${h(label)}</button>`).join('')}
        <output aria-live="polite">${photo.photos.length} / ${photo.photos.length}</output>
       </div>
       <div class="photo-grid">${photo.photos.map((p,n)=>ui.figure(p.key,n<3)).join('')}</div>
     </div>
    </section>
    <section id="singapore" class="section field-story"><div class="shell place-name" aria-hidden="true" lang="en"><span>MARINA BAY</span><small>SINGAPORE</small></div><div class="shell split">
       <div>${ui.kicker(photo.feature)}<h2>${h(photo.featureTitle)}</h2><p>${h(photo.featureText)}</p>${ui.link('drones#combined',w.moreShow)}</div>
       <figure>${ui.photograph('drone_team_singapore')}<figcaption>${h(photo.photos[7].title)}</figcaption></figure>
    </div></section>
    ${ui.booking('contact?topic=drones',w.planShow)}`;
}
