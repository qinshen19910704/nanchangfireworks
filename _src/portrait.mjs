import {icon} from './icons.mjs';
const glyphs={
 eye:'<path d="M2 12s3.5-6.7 10-6.7S22 12 22 12s-3.5 6.7-10 6.7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.1"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2.2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
 turn:'<path d="M19 9a8 8 0 1 0 .6 5M19 3v6h-6"/>',
 move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',
 photo:'<rect x="2" y="4" width="20" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m5 20 7-7 3 3 3-3 4 4"/>'
};
const glyph=id=>`<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${glyphs[id]}</svg>`;

export function photoDialog(t){
 const label=t('Your photo in lights','点亮我的照片','Tu foto en luces','Votre photo en lumière');
 const close=t('Close','关闭','Cerrar','Fermer');
 const view=t('Image mode','图片模式','Modo de imagen','Mode d’image');
 const mode=t(['Portrait','Full image'],['人像抠图','完整图片'],['Retrato','Imagen completa'],['Portrait','Image entière']);
 const palette=t('Light colours','灯光色彩','Color de luces','Couleurs');
 const styles=t(['Natural','Gold','Aurora'],['原色','金辉','极光'],['Natural','Oro','Aurora'],['Naturel','Or','Aurore']);
 const drag=t('Drag to frame','拖动调整位置','Arrastra para encuadrar','Glissez pour cadrer');
 const help=t('Use the arrow keys to move the picture.','方向键移动图片。','Usa las flechas para mover la imagen.','Flèches pour déplacer l’image.');
 const zoom=t('Zoom','缩放','Zoom','Zoom');
 const turn=t('Rotate 90°','旋转 90 度','Girar 90°','Tourner de 90°');
 const choose=t('Choose a photo','选择照片','Elegir una foto','Choisir une photo');
 const title=t('Drone preview','无人机编队预览','Vista de drones','Aperçu des drones');
 const sample=t('AI sample','AI 示例','Ejemplo de IA','Exemple IA');
 const original=t('Original','看原图','Original','Original');
 const lights=t('Lights','看灯阵','Luces','Lumières');
 const remove=t('Use sample','换回示例','Ver ejemplo','Voir l’exemple');
 const privacy=t('Your photo stays on this device.','照片仅在本机处理，不会上传。','Tu foto se queda en este dispositivo.','La photo reste sur cet appareil.');
 const status={
   busy:t('Arranging lights…','正在生成灯阵…','Creando luces…','Création des lumières…'),
   invalid:t('Can’t open this photo. Try a JPG, PNG or WebP.','无法打开这张图片，请尝试 JPG、PNG 或 WebP。','Usa otra imagen en JPG, PNG o WebP.','Essayez une autre image JPG, PNG ou WebP.'),
   none:t('No clear outline found. Using the full image.','未能分离人物，已保留完整图片。','Sin silueta clara. Se usa la imagen completa.','Silhouette imprécise. L’image entière est utilisée.'),
   empty:t('Move the picture into view or choose another.','请将图片移入画面，或换一张照片。','Centra la imagen o elige otra.','Centrez l’image ou choisissez-en une autre.'),
   loading:t('Loading the preview…','正在加载预览…','Cargando vista…','Chargement…'),
   unavailable:t('Preview unavailable. Close and try again.','预览暂不可用，请关闭后重试。','Cierra y vuelve a intentarlo.','Fermez puis réessayez.')
 };
 const button=(cls,txt,content)=>`<button class="${cls}" type="button" title="${txt}" aria-label="${txt}">${content}</button>`;
 const toggle=(attr,group,options)=>`<div class="photo-${attr}" role="group" aria-label="${group}">${options.map((o,j)=>`<button type="button" data-${attr}="${j}" aria-pressed="${!j}">${attr==='palette'?'<i aria-hidden="true"></i>':''}${o}</button>`).join('')}</div>`;
 return `<dialog id="sky-photo" aria-labelledby="portrait-heading" ${Object.entries(status).map(([k,v])=>`data-${k}="${v}"`).join(' ')}>
   <div class="photo-inner">
    <div class="photo-head">
      <h2 id="portrait-heading">${label}</h2>
      ${button('photo-close',close,icon('close'))}
    </div>
    <div class="photo-grid">
      <div class="photo-preview">
        <div class="photo-stage" id="portrait-preview">
         <canvas class="photo-glow" width="760" height="760" tabindex="0" role="img" aria-label="${title}. ${help}"></canvas>
         <canvas class="photo-original" width="760" height="760" aria-hidden="true" hidden></canvas>
         <span class="photo-sample">${sample}</span>
         <button type="button" class="photo-compare" aria-controls="portrait-preview" data-original="${original}" data-glow="${lights}" hidden>${glyph('eye')}<span>${original}</span></button>
         <span class="photo-busy" aria-hidden="true"></span>
        </div>
        <div class="photo-info">
          <span>${glyph('move')}${drag}</span>
          <span class="photo-count" data-lights="${t('lights','灯点','luces','points')}"></span>
        </div>
      </div>
      <div class="photo-controls">
        <input type="file" id="portrait-file" accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif,image/gif,image/bmp,.jpg,.jpeg,.png,.webp,.avif,.heic,.heif,.gif,.bmp" hidden aria-label="${choose}">
        <div class="photo-import">
          <button type="button" class="photo-pick" autofocus>${glyph('photo')}<span>${choose}</span></button>
          <button type="button" class="photo-clear" hidden>${remove}</button>
        </div>
        <p class="photo-privacy">${glyph('lock')}${privacy}</p>
        ${toggle('mode',view,mode)}
        <div class="photo-framing">
          ${button('photo-less',t('Zoom out','缩小','Alejar','Réduire'),icon('minus'))}
          <input type="range" id="portrait-zoom" min="55" max="360" value="100" aria-label="${zoom}">
          ${button('photo-more',t('Zoom in','放大','Acercar','Agrandir'),icon('plus'))}
          ${button('photo-turn',turn,glyph('turn'))}
          <button class="photo-reset" type="button">${t('Reset','复位','Reiniciar','Recentrer')}</button>
        </div>
        ${toggle('palette',palette,styles)}
        <p class="photo-notice" role="status" aria-live="polite">${status.loading}</p>
        <button type="button" class="photo-go" disabled>${t('Light up the sky','点亮夜空','Iluminar el cielo','Illuminer le ciel')}${icon('northeast')}</button>
      </div>
    </div>
   </div>
 </dialog>`;
}
