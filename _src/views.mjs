// Key art is separate from the documentary photographs in the archive.
export function panorama(ctx, key, lazy=false) {
 const src=ctx.root+'assets/views/'+key;
 const height={liuyang:662,passage:662,manta:650,silk:663}[key];
 return `<picture class="panorama" aria-hidden="true">
  <source media="(max-width:760px)" type="image/avif" srcset="${src}-small.avif">
  <source type="image/avif" srcset="${src}.avif">
  <img src="${src}.webp" width="1590" height="${height}" ${lazy?'loading="lazy"':'fetchpriority="high"'} alt="">
 </picture>`;
}

export function caption({t,page}) {
 const copy={
   fireworks:t('Display illustration','焰火效果示意','Ilustración del espectáculo','Illustration du spectacle'),
   drones:t('Formation concept','编队效果示意','Concepto de formación','Concept de formation'),
   export:t('Shipping illustration','海运场景示意','Ilustración del transporte','Illustration du transport'),
   catalog:t('Effect illustration','焰火效果示意','Ilustración del efecto','Illustration de l’effet'),
   oem:t('Packaging concept','包装设计示意','Concepto de envase','Concept d’emballage')
 }[page];
 return copy?`<span class="scene-note">${copy}</span>`:'';
}
