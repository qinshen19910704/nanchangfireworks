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

// Scale marks behind the 3D model, drawn only once with no motion or filters.
export function dial() {
 return `<svg aria-hidden="true" class="dial" viewBox="0 0 640 640" fill="none" stroke="currentColor">
   <circle cx="320" cy="320" r="252" stroke-opacity=".36"/>
   <circle cx="320" cy="320" r="298" stroke-opacity=".2"/>
   <circle cx="320" cy="320" r="271" stroke-width="4" stroke-dasharray="1 8.46"/>
   <path d="M0 320h127m386 0h127M320 0v127m0 386v127" opacity=".65"/>
   <path d="M203 105a245 245 0 0 1 234 0m0 430a245 245 0 0 1-234 0" stroke-width="2"/>
   <g fill="currentColor"><circle cx="68" cy="320" r="3"/><circle cx="572" cy="320" r="3"/></g>
 </svg>`;
}

export function pageImage(ctx,artwork,photograph,plantPhoto) {
 const {page}=ctx;
 switch(page) {
   case 'export': return panorama(ctx,'passage');
   case 'drones': return panorama(ctx,'manta');
   case 'catalog': return artwork('finale','','panorama',true);
   case 'oem': return artwork('after-dark','','panorama',true);
   case 'about': return panorama(ctx,'silk')+
     `<div class="year-art" aria-hidden="true"><span>1990</span></div>`;
   case 'gallery':
     return `<div class="plates" aria-hidden="true">
      <div>${plantPhoto('drone_westin',true)}</div>
      <div>${photograph('drone_campus_dragon','',true)}</div>
      <div>${photograph('drone_takeoff','',true)}</div>
     </div>`;
   default: throw Error('Missing art for '+page);
 }
}

export function subjectSketch(index) {
 const paths=[
  'M4 78h13V48h15v30h8V31h9V21h6V9m0 12h6v10h9v47h8V55h17v23h8V42h13v36h17M45 40h20M45 48h20M45 56h20M45 64h20M22 55h5M22 62h5M83 62h7M83 69h7M12 86h113',
  'M6 82h128M15 82V46l54-30 54 30v36M23 82V51l46-25 46 25v31M36 81l9-22 9 22m30 0 9-22 9 22M45 59V46m48 13V46M63 80V51h12v29M36 32l-9-17m75 17 9-17M69 9V2',
  'M68 7l47 24v40L68 94 21 71V31L68 7Zm0 87V55L21 31m47 24 47-24M44 20l47 23v40M44 83V43l47-23M34 37l46-24m23 24L56 13M7 49h6m110 0h6M68 28v8m-4-4h8'
 ];
 return `<svg class="sketch" aria-hidden="true" viewBox="0 0 140 100" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[index]}" stroke-width=".75" stroke-opacity=".44"/><path d="${paths[index]}" stroke-width="2.1" stroke-dasharray=".25 3.7"/></svg>`;
}
