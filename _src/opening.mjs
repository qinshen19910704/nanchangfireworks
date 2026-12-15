import {icon} from './icons.mjs';
import {photoDialog} from './portrait.mjs';
function composer(t){
 const close=t('Close','关闭','Cerrar','Fermer');
 return `<dialog id="sky-composer" aria-labelledby="letter-heading">
   <form method="dialog" autocomplete="off">
     <button type="button" class="letter-close" aria-label="${close}">${icon('close')}</button>
     <div class="letter-icon">${symbol('sparkle')}</div>
     <h2 id="letter-heading">${t('Your name in the sky','让无人机点亮你的名字','Tu nombre en el cielo','Votre nom dans le ciel')}</h2>
     <label for="sky-letters">${t('Name or short message','名字或一句祝福','Nombre o mensaje breve','Nom ou message court')}</label>
     <input id="sky-letters" type="text" dir="auto" autocomplete="off" spellcheck="false" maxlength="12" required placeholder="${t('Nanchang','南昌烟花','Nanchang','Nanchang')}" aria-describedby="letter-limit" enterkeyhint="go">
     <p id="letter-limit">${t('Up to 12 characters. Created on this device.','最多 12 个字符，文字仅在本机生成。','Hasta 12 caracteres. Se crea en tu dispositivo.','12 caractères maximum. Création sur cet appareil.')}</p>
     <button type="submit" class="light-up">${t('Light up the sky','点亮夜空','Iluminar el cielo','Illuminer le ciel')}${icon('northeast')}</button>
   </form>
 </dialog>`;
}
const glyph={
  sparkle:'<path d="M12 1v6m0 10v6M1 12h6m10 0h6M4 4l4 4m8 8 4 4M4 20l4-4m8-8 4-4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  speaker:'<path d="M3 9v6h4l5 4V5L7 9H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  mute:'<path d="M3 9v6h4l5 4V5L7 9H3Zm13 1 5 5m0-5-5 5"/>',
  shrink:'<path d="M3 8h5V3m8 0v5h5m0 8h-5v5M8 21v-5H3"/>',
  spark:'<path d="M9 2v3m7 4h-3M2 9h3m4 4v3M4 4l2 2m8-2-2 2m-6 6-2 2m6-4 11 4.4-4 1.7 3.5 3.5-1.9 1.9-3.5-3.5-1.5 3.5L10 10Z"/>'
};
function symbol(key){
 return glyph[key]?`<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${glyph[key]}</svg>`:icon(key);
}
export function opening(ctx,ui){
 const {t,i,root}=ctx;
 const scenes=t(['Phoenix','Blue whale','Saturn'],['凤凰','蓝鲸','星环'],['Fénix','Ballena','Saturno'],['Phénix','Baleine','Saturne']);
 const strike=t('Tap the sky for fireworks','点击夜空放烟花','Toca el cielo para ver fuegos','Touchez le ciel pour créer un feu');
 const move=t('Drag to rotate','拖动旋转','Arrastra para girar','Glissez pour pivoter');
 const tap=t('Tap for fireworks','点击夜空放烟花','Toca el cielo','Touchez le ciel');
 const compose=t('Your name in lights','点亮我的名字','Tu nombre en luces','Votre nom en lumière');
 const portrait=t('Your photo in lights','点亮我的照片','Tu foto en luces','Votre photo en lumière');
 const shortName=t('My name','点亮我的名字','Mi nombre','Mon nom');
 const shortPhoto=t('My photo','点亮我的照片','Mi foto','Ma photo');
 const back=t('Back to website','返回官网','Volver al sitio','Retour au site');
 const accessible=t('Press Enter for fireworks. Use the arrow keys to turn the formation.','按回车放烟花，用方向键旋转编队。','Pulsa Intro para ver fuegos. Usa las flechas para girar.','Entrée pour les feux, flèches pour faire tourner la formation.');
 const description=t('Interactive illustration of fireworks and formations of light show drones above a river.','江畔夜空中的烟花与无人机编队互动动画。','Simulación interactiva de fuegos y drones sobre el río.','Simulation interactive de feux d’artifice et de drones au-dessus du fleuve.');
 const factories=t(['Fireworks factory','Show drone factory'],['烟花工厂','表演无人机工厂'],['Pirotecnia','Drones de luz'],['Feux d’artifice','Drones lumineux']);
 const studio=t('3D showrooms','3D 展厅','Salas 3D','Visite 3D');
 const tag=t('Manufacturing since 1990','Nanchang Fireworks','Fabricantes desde 1990','Fabricant depuis 1990');
 const sub=t('Fireworks &amp; show drone manufacturer','浏阳烟花制造 · 南京表演无人机制造','Fabricamos pirotecnia y drones para espectáculos','Fabricant de feux d’artifice et de drones de spectacle');
 const control=(key,labels,off,on)=>`<button type="button" class="sky-tool" data-tool="${key}" data-on="${labels[1]}" data-off="${labels[0]}" aria-label="${labels[0]}" title="${labels[0]}">${symbol(off)}${symbol(on)}</button>`;
 return `<section class="spectacle" id="opening" aria-labelledby="nameplate">
   <div class="sky-art">
     <picture class="sky-poster">
       <source type="image/avif" media="(max-aspect-ratio: 63/100)" srcset="${root}assets/opening/tall.avif">
       <source type="image/avif" media="(max-aspect-ratio: 1045/1000), (max-width:700px) and (max-aspect-ratio: 112/100)" srcset="${root}assets/opening/tablet.avif">
       <source type="image/avif" srcset="${root}assets/opening/wide.avif">
       <source media="(max-aspect-ratio: 1045/1000), (max-width:700px) and (max-aspect-ratio: 112/100)" srcset="${root}assets/opening/tall.webp">
       <img src="${root}assets/opening/wide.webp" fetchpriority="high" width="1728" height="1008" alt="${description}" draggable="false">
     </picture>
     <div class="sky-live" aria-hidden="true">
       <picture><source type="image/avif" srcset="${root}assets/opening/river.avif">
         <img class="riverside" fetchpriority="high" src="${root}assets/opening/river.webp" width="1672" height="941" alt="" draggable="false">
       </picture>
       <canvas class="lights"></canvas>
     </div>
   </div>
   <button class="sky-target" type="button" hidden aria-label="${accessible}">
     <span class="sky-cursor" aria-hidden="true">${symbol('sparkle')}</span>
   </button>
   <div class="sky-return wide">
     <span lang="en">Nanchang Fireworks</span>
     <button class="save-sky" type="button" data-working="${t('Creating…','生成中…','Creando…','Création…')}" data-failed="${t('Try again','请重试','Reintentar','Réessayer')}">${icon('down')}<span>${t('Save poster','保存海报','Guardar cartel','Enregistrer')}</span></button>
     <button class="leave-sky" type="button">${icon('close')}${back}</button>
   </div>
   <div class="sky-copy">
     <div class="sky-est" lang="${i===1?'en':ctx.lang.html}"><i></i>${tag}</div>
     <h1 id="nameplate">${i===1?'南昌烟花实业':'<span lang="en">Nanchang</span> <span lang="en">Fireworks</span>'}</h1>
     <p>${sub}</p>
     <div class="sky-links">${factories.map((s,j)=>`<a href="${ui.url(j?'aircraft':'fireworks')}">${s}${icon('northeast')}</a>`).join('')}</div>
   </div>
   <div class="sky-console wide">
    <div class="sky-deck" hidden>
     ${control('play',t(['Play animation','Pause animation'],['播放动画','暂停动画'],['Reproducir','Pausar'],['Lancer l’animation','Mettre en pause']),'play','pause')}
     <div class="sky-scenes" role="group" aria-label="${t('Drone formations','切换无人机编队','Formaciones de drones','Formations de drones')}">
       ${scenes.map((name,n)=>`<button type="button" data-flight="${n}" aria-pressed="${n===0}"><span aria-hidden="true">0${n+1}</span>${name}<i aria-hidden="true"></i></button>`).join('')}
     </div>
    </div>
    <a class="sky-down" href="#factories" aria-label="${studio}">${icon('down')}<span>${studio}</span></a>
    <div class="sky-tools" hidden>
       <div class="sky-invite">
         <button class="sky-hint" type="button" title="${strike} · ${move}">${symbol('spark')}<span>${strike}</span><b>${tap}</b><small>${move}</small></button>
         <button class="sky-write" type="button" aria-haspopup="dialog" aria-controls="sky-composer" title="${compose}">${symbol('sparkle')}<span>${compose}</span><b>${shortName}</b></button>
         <button class="sky-photo" type="button" aria-haspopup="dialog" aria-controls="sky-photo" title="${portrait}">${icon('image')}<span>${portrait}</span><b>${shortPhoto}</b></button>
       </div>
       ${control('sound',t(['Sound on','Sound off'],['开启音效','关闭音效'],['Activar sonido','Silenciar'],['Activer le son','Couper le son']),'mute','speaker')}
       ${control('focus',t(['Immersive view','Exit immersive view'],['沉浸观赏','退出沉浸模式'],['Vista inmersiva','Cerrar vista inmersiva'],['Vue immersive','Quitter la vue immersive']),'expand','shrink')}
    </div>
   </div>
   ${composer(t)}
   ${photoDialog(t)}
 </section>`;
}
