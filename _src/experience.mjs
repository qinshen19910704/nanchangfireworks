import {icon} from './icons.mjs';

export const pyro = 'After Dark Pyro';
export const nmd = 'Nanjing Modern Drone Manufacture';
export const immersive = page => ['home','aircraft','fireworks'].includes(page);
export const logo = (root,alt='',cls='') => `<img class="${cls}" src="${root}images/logo.png" srcset="${root}assets/brands/after-dark-90.png 90w, ${root}assets/brands/after-dark-180.png 180w, ${root}images/logo.png 630w" sizes="(max-width: 740px) 40px, 60px" width="630" height="770" fetchpriority="low" alt="${alt}">`;
export const wings = (root,night=false,symbol=false,alt='Nanjing Modern Drone') => `<img src="${root}assets/brands/nmd${symbol?'-mark':''}${night?'-night':''}.svg" width="${symbol?205:716}" height="138" alt="${alt}">`;
export function cover(ctx,art) {
 const {t,root}=ctx, base=root+'assets/experience/'+art;
 const air=art!=='bloom', studio=art==='studio';
 const alt=air?t('ECO show drone, 3D illustration','ECO 表演无人机三维外观示意','Ilustración 3D del dron de espectáculo ECO','Illustration 3D du drone de spectacle ECO'):
   t('Golden willow, 3D fireworks illustration','金柳烟花三维效果示意','Ilustración 3D del efecto sauce dorado','Illustration 3D du feu en saule doré');
 return `<div class="space-view space-${art}" data-stage="${air?'drone':'fireworks'}"${studio?' data-studio':''}>
    <picture class="render-back">${ctx.page==='home'&&!studio?`
      <source type="image/avif" data-preview-cover media="(scripting: enabled)" srcset="${base}-preview.avif">`:''}
      <source type="image/avif" media="(max-width: 760px)" srcset="${base}-small.avif">
      <source type="image/avif" srcset="${base}-cover.avif">
      <source media="(max-width: 760px)" srcset="${base}-small.webp">
      <img src="${base}-cover.webp" width="${air?1290:1120}" height="${air?860:896}" ${ctx.page==='home'?'loading="lazy"':'fetchpriority="high"'} alt="${alt}" draggable="false">
    </picture>
  </div>`;
}
export function launch(ctx,air=false) {
 const {t,w}=ctx;
 const label=t('View in 3D','3D 展厅','Ver en 3D','Vue 3D');
 return `<button type="button" class="enter-3d" data-enter="${air?'drone':'fireworks'}" aria-haspopup="dialog" aria-controls="showroom" aria-label="${label} · ${air?w.nav.aircraft:w.nav.fireworks}" hidden>${icon('cube')}<span>${label}</span></button>`;
}

export function room(ctx,ui) {
 const {root,t,w}=ctx;
 const {url}=ui;
 const effects=t(['Golden willow','Peony','Orbit'],['金柳','牡丹','星环'],['Sauce dorado','Peonía','Órbitas'],['Saule doré','Pivoine','Orbites']);
 const colors=t(['Blue','Mint','Rose','Amber'],['冰蓝','薄荷绿','玫红','琥珀金'],['Azul','Menta','Rosa','Ámbar'],['Bleu','Menthe','Rose','Ambre']);
 const views=t(['Angle','Front','Top','Base'],['斜视','正面','俯视','底部'],['Ángulo','Frente','Arriba','Base'],['Oblique','Face','Dessus','Dessous']);
 const modes=t(['Fireworks','Show drone'],['烟花','表演无人机'],['Pirotecnia','Dron'],['Feux d’artifice','Drone']);
 const close=t('Close','关闭','Cerrar','Fermer'),play=t('Play','播放','Reproducir','Lire'),pause=t('Pause','暂停','Pausa','Pause');
 const rotate=t('Auto rotate','自动旋转','Giro automático','Rotation auto');
 const title=t('3D showroom','3D 展厅','Sala 3D','Galerie 3D');
 const capture=t('Save image','保存画面','Guardar imagen','Enregistrer');
 const scan=t('Scan to explore in 3D','扫码进入 3D 展厅','Escanea para ver en 3D','Scannez pour voir en 3D');
 const saved=t('Image ready','图片已生成','Imagen lista','Image prête');
 const failed=t('Unable to save this image','图片生成失败，请重试','No se pudo guardar la imagen','Enregistrement impossible');
 const eco=t('ECO show drone','ECO 表演无人机','Dron ECO','Drone ECO');
 const zoomIn=t('Zoom in','放大','Acercar','Agrandir'),zoomOut=t('Zoom out','缩小','Alejar','Réduire');
 const center=t('Reset view','还原视角','Restablecer vista','Réinitialiser la vue');
 const hint=t('Drag to rotate','拖动旋转','Arrastra para girar','Glissez pour tourner');
 const alt=t('Rendered preview','效果预览','Vista previa','Aperçu');
 const simulated=t('3D illustration','三维示意','Ilustración 3D','Illustration 3D');
 const preset=t('Firework effect','烟花效果','Efecto pirotécnico','Effet pyrotechnique');
 const light=t('LED color','灯光颜色','Color LED','Couleur LED');
 const orientation=t('View angle','观察视角','Ángulo de visión','Angle de vue');
 const speed=t('Slow motion','慢放','Cámara lenta','Ralenti');
 const timeline=t('Animation timeline','烟花绽放进度','Posición de la animación','Progression de l’animation');
 const controls=t('View controls','视角控制','Controles de vista','Commandes d’affichage');
 const control=(action,label,glyph,cls='')=>`<button type="button" data-act="${action}" class="disc ${cls}" aria-label="${label}" title="${label}">${icon(glyph)}</button>`;
 const modesList=['fireworks','drone'];
 return `<dialog class="room" id="showroom" aria-label="${title}" data-mode="drone" data-scene="0">
  <div class="room-interior">
   <div class="room-head">
    <div class="room-label">${icon('cube')} ${title}</div>
    <div class="segment mode-picker" role="group" aria-label="${title}">
      ${modesList.map((k,j)=>`<button type="button" data-mode-to="${k}" aria-pressed="${j===1}">${modes[j]}</button>`).join('')}
    </div>
    <div class="room-actions">
      <button type="button" class="capture" data-act="save" aria-label="${capture}" title="${capture}" data-scan="${scan}" data-saved="${saved}" data-error="${failed}">${icon('camera')}<span>${capture}</span></button>
      ${control('close',close,'close','dismiss')}
    </div>
    <div class="save-status" role="status"></div>
   </div>
   <div class="room-space">
    <div class="scene-name" aria-live="polite" aria-atomic="true">
      <div data-for="fireworks"><div class="room-sig" lang="en">${pyro}</div><h2 data-effect-title>${effects[0]}</h2></div>
      <div data-for="drone"><div class="room-sig" lang="en">${wings(root,true,true,'')}${nmd}</div><h2>${eco}</h2></div>
    </div>
    <div class="orbit-area" tabindex="0" role="group" aria-label="${hint}" aria-describedby="room-keys">
     <span class="sr" id="room-keys">${t('Use arrow keys to rotate. Plus and minus zoom. Home resets the view.','使用方向键旋转，加减键缩放，Home 键还原视角。','Gira con las flechas y usa + o − para acercar o alejar. Inicio restablece la vista.','Utilisez les flèches pour tourner, + et − pour zoomer et Début pour réinitialiser.')}</span>
     <div class="render-fallback" hidden></div>
    </div>
    <div class="view-tools" role="group" aria-label="${controls}">
     ${control('plus',zoomIn,'plus')+control('minus',zoomOut,'minus')+control('reset',center,'restart')}
    </div>
    <div class="room-hint">${icon('orbit')}<span data-hint="${hint}" data-static="${alt}">${hint}</span></div>
   </div>
   <div class="room-tray">
    <div data-for="drone" class="product-controls">
     <div class="segment viewpoints" role="group" aria-label="${orientation}">
     ${views.map((label,n)=>`<button type="button" data-angle="${n}" aria-pressed="${!n}">${label}</button>`).join('')}
     </div>
     <button type="button" class="spin-toggle" data-act="spin" aria-pressed="false">${icon('orbit')}${rotate}</button>
     <div class="dyes" role="group" aria-label="${light}">
      <span>${light}</span>
      ${colors.map((label,n)=>`<button type="button" data-color="${n}" title="${label}" aria-label="${label}" aria-pressed="${!n}"><i></i></button>`).join('')}
     </div>
    </div>
    <div data-for="fireworks" class="bloom-controls">
     <div class="segment effects" role="group" aria-label="${preset}">
       ${effects.map((label,n)=>`<button type="button" data-effect="${n}" aria-pressed="${!n}">${label}</button>`).join('')}
     </div>
     <div class="motion-controls">
      <button type="button" class="disc run" data-act="run" aria-label="${play}" data-play="${play}" data-pause="${pause}">${icon('play','go-play')+icon('pause','go-pause')}</button>
      <input type="range" min="0" max="1000" value="345" aria-label="${timeline}">
      <button type="button" class="speed" data-act="slow" aria-label="${speed} · 0.25×" title="${speed}" aria-pressed="false">0.25×</button>
     </div>
    </div>
    <div class="room-foot"><span>${simulated}</span>
      <a data-for="fireworks" href="${url('fireworks')}">${w.nav.fireworks}${icon('northeast')}</a>
      <a data-for="drone" href="${url('aircraft')}">${w.nav.aircraft}${icon('northeast')}</a>
    </div>
   </div>
  </div>
 </dialog>`;
}
