import {glow} from './glow.js?v=light1';
import {cloud} from './cloud.js';
import {paper,subject,print,drawPicture} from './print.js';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const demo=new URL('./portrait.webp',import.meta.url).href;
async function readPicture(file){
  // Only local raster files and the fixed, same-origin demo are accepted.
  if(file&&!( /^(image\/(jpeg|pjpeg|png|webp|gif|avif|heic|heif|bmp|x-ms-bmp|jpg))$/i.test(file.type)||
     (!file.type&&/\.(jpe?g|png|webp|gif|avif|heic|heif|bmp)$/i.test(file.name))))throw Error('Bad file type');
  const image=new Image(),url=file?URL.createObjectURL(file):demo;
  try{
    image.src=url;
    await image.decode();
    const w=image.naturalWidth,h=image.naturalHeight;
    if(!w||!h)throw Error('No image');
    const scale=Math.min(1,1536/Math.max(w,h)),c=paper(Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)));
    c.imageSmoothingQuality='high';
    c.drawImage(image,0,0,c.canvas.width,c.canvas.height);
    return c.canvas;
  }finally{
    image.removeAttribute('src');
    if(file)URL.revokeObjectURL(url);
  }
}
function separate(source){
  // A single disposable worker receives just a 256px thumbnail. No pixels,
  // filenames, gestures or other inputs are ever sent to a server.
  let cancel=()=>{};
  const mask=new Promise(resolve=>{
    let worker,timer,done=false;
    function finish(value=null){
      if(done)return;
      done=true;clearTimeout(timer);
      worker?.terminate();
      resolve(value);
    }
    cancel=()=>finish();
    try{
      const c=paper(256);
      c.drawImage(source,0,0,256,256);
      const pixels=c.getImageData(0,0,256,256).data;
      worker=new Worker(new URL('./matte.js',import.meta.url),{type:'module'});
      worker.onmessage=({data})=>finish(data);
      worker.onerror=e=>{e.preventDefault();finish()};
      worker.onmessageerror=()=>finish();
      timer=setTimeout(cancel,8000);
      worker.postMessage(pixels,[pixels.buffer]);
    }catch{finish()}
  });
  return {mask,cancel};
}
export function studio(dialog,launch){
  const one=s=>dialog.querySelector(s),all=s=>Array.from(dialog.querySelectorAll(s));
  const pick=one('.photo-pick'),file=one('#portrait-file'),remove=one('.photo-clear');
  const canvas=one('.photo-glow'),screen=one('.photo-stage'),preview=glow(canvas);
  const zoom=one('#portrait-zoom'),note=one('.photo-notice'),count=one('.photo-count');
  const go=one('.photo-go'),sample=one('.photo-sample');
  const compare=one('.photo-compare'),original=one('.photo-original'),photo=original.getContext('2d');
  const previewName=canvas.getAttribute('aria-label');
  let comparing=false;
  const modes=all('[data-mode]'),styles=all('[data-palette]');
  const pointers=new Map();
  const size=canvas.width;
  preview.resize(size,size,1);
  let job=0,frame=0,processing=false,maskTask=null,gesture=null;
  let current=null,accepted=null,formation=null;
  const initial=()=>({zoom:1,x:0,y:0,rotation:0});
  function stop(){
    job++;
    maskTask?.cancel();maskTask=null;
    if(frame)cancelAnimationFrame(frame);
    pointers.clear();frame=0;gesture=null;
    screen.classList.remove('holding');
  }
  function busy(value){
    processing=value;
    dialog.classList.toggle('photo-working',value);
    screen.setAttribute('aria-busy',String(value));
    go.disabled=value||!formation;
    compare.disabled=value;
    note.textContent=value?dialog.dataset.busy:'';
  }
  function comparison(value){
    comparing=!!(value&&current);
    original.hidden=!comparing;
    canvas.style.opacity=comparing?'0':'';
    compare.querySelector('span').textContent=comparing?compare.dataset.glow:compare.dataset.original;
    canvas.setAttribute('aria-label',comparing?compare.dataset.original:previewName);
    if(comparing)drawPicture(photo,current.source,current.mode?null:current.person,current);
    else photo.clearRect(0,0,size,size);
  }
  function render(){
    if(frame)cancelAnimationFrame(frame);
    frame=0;
    if(!current||!dialog.open)return;
    const {source,person,mode,palette,local,zoom:ratio}=current;
    zoom.value=String(Math.round(ratio*100));
    zoom.setAttribute('aria-valuetext',zoom.value+'%');
    remove.hidden=!local;
    sample.hidden=local;
    compare.hidden=false;
    if(comparing)comparison(true);
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(mode===i)));
    styles.forEach((b,i)=>b.setAttribute('aria-pressed',String(palette===i)));
    formation=print(source,mode===0?person:null,current);
    if(formation)cloud(preview,formation,size*.98,size/2,size/2,0,0,0,1,true);
    preview.flush();
    count.textContent=formation?Math.round(formation.points.length/8).toLocaleString(document.documentElement.lang)+' '+count.dataset.lights:'';
    go.disabled=processing||!formation;
    if(!processing)note.textContent=formation?'':dialog.dataset.empty;
  }
  function schedule(){
    if(!frame)frame=requestAnimationFrame(render);
  }
  function update(values){
    if(!current||processing)return;
    if('palette' in values||'mode' in values)comparison(false);
    Object.assign(current,values);
    current.zoom=clamp(current.zoom,.55,3.6);
    const limit=.14+.47*current.zoom;
    current.x=clamp(current.x,-limit,limit);
    current.y=clamp(current.y,-limit,limit);
    schedule();
  }
  async function load(photo){
    stop();
    comparison(false);
    const token=job;
    busy(true);
    try{
      const source=await readPicture(photo);
      if(job!==token||!dialog.open)return;
      maskTask=separate(source);
      const mask=await maskTask.mask;
      if(job!==token||!dialog.open)return;
      maskTask=null;
      const person=subject(mask);
      current={source,person,mode:person?0:1,palette:current?.palette||0,local:!!photo,...initial()};
      busy(false);render();
      if(!person&&formation)note.textContent=dialog.dataset.none;
    }catch{
      if(job!==token||!dialog.open)return;
      busy(false);note.textContent=dialog.dataset.invalid;
    }
  }
  function clear(){
    stop();current=accepted=formation=null;
    comparison(false);compare.hidden=true;
    file.value='';count.textContent='';
    preview.flush();busy(false);
    remove.hidden=true;sample.hidden=true;
  }
  function open(){
    if(file.files[0]){
      const chosen=file.files[0];file.value='';load(chosen);
    }else if(accepted){
      current={...accepted};render();
    }else load(null);
  }
  function dismiss(){
    if(dialog.open)return;
    stop();file.value='';
    comparison(false);
    if(!accepted)clear();
    else {current=null;formation=null;preview.flush();busy(false)}
    dialog.classList.remove('photo-drop');
  }
  dialog.addEventListener('close',dismiss);
  go.addEventListener('click',()=>{
    if(!current||processing)return;
    render();
    if(!formation)return;
    accepted={...current};
    const show=formation;
    dialog.close();
    launch(show);
  });
  pick.addEventListener('click',()=>file.click());
  compare.addEventListener('click',()=>comparison(!comparing));
  file.addEventListener('change',()=>{
    const chosen=file.files[0];file.value='';
    if(chosen)load(chosen);
  });
  remove.addEventListener('click',()=>load(null));
  document.addEventListener('paste',e=>{
    if(!dialog.open)return;
    const photo=Array.from(e.clipboardData?.files||[]).find(f=>f.type.startsWith('image/'));
    if(photo){e.preventDefault();load(photo)}
  });
  document.addEventListener('dragover',e=>{
    if(!dialog.open||!e.dataTransfer?.types.includes('Files'))return;
    e.preventDefault();dialog.classList.add('photo-drop');
  });
  document.addEventListener('dragleave',e=>{
    if(!e.relatedTarget)dialog.classList.remove('photo-drop');
  });
  document.addEventListener('drop',e=>{
    if(!dialog.open)return;
    dialog.classList.remove('photo-drop');
    if(!e.dataTransfer?.files.length)return;
    e.preventDefault();load(e.dataTransfer.files[0]);
  });
  styles.forEach((b,palette)=>b.addEventListener('click',()=>update({palette})));
  modes.forEach((b,mode)=>b.addEventListener('click',()=>{
    if(!current||processing)return;
    if(!mode&&!current.person){note.textContent=dialog.dataset.none;return}
    if(mode!==current.mode)update({...initial(),mode,rotation:current.rotation});
  }));
  one('.photo-reset').addEventListener('click',()=>update(initial()));
  one('.photo-turn').addEventListener('click',()=>{
    if(current)update({rotation:(current.rotation+1)%4,x:-current.y,y:current.x});
  });
  function magnify(factor,x=0,y=0){
    if(!current)return;
    const z=clamp(current.zoom*factor,.55,3.6),ratio=z/current.zoom;
    update({zoom:z,x:x+(current.x-x)*ratio,y:y+(current.y-y)*ratio});
  }
  one('.photo-less').addEventListener('click',()=>magnify(1/1.15));
  one('.photo-more').addEventListener('click',()=>magnify(1.15));
  zoom.addEventListener('input',()=>{if(current)magnify(Number(zoom.value)*.01/current.zoom)});
  function position(e){
    const r=canvas.getBoundingClientRect();
    return {x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5};
  }
  function measure(){
    const [a,b]=[...pointers.values()];
    if(!a)return null;
    if(!b)return {...a,d:0};
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)};
  }
  canvas.addEventListener('pointerdown',e=>{
    if(!current||processing||e.button!==0||pointers.size>=2)return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,position(e));
    gesture=measure();
    screen.classList.add('holding');
  });
  canvas.addEventListener('pointermove',e=>{
    if(!gesture||!pointers.has(e.pointerId)||!current)return;
    pointers.set(e.pointerId,position(e));
    const point=measure();
    const z=clamp(current.zoom*(point.d&&gesture.d?point.d/gesture.d:1),.55,3.6);
    const factor=z/current.zoom;
    update({zoom:z,x:point.x+(current.x-gesture.x)*factor,y:point.y+(current.y-gesture.y)*factor});
    gesture=point;
  });
  function end(e){
    pointers.delete(e.pointerId);gesture=measure();
    if(!gesture)screen.classList.remove('holding');
  }
  for(const k of ['pointercancel','pointerup','lostpointercapture'])canvas.addEventListener(k,end);
  canvas.addEventListener('wheel',e=>{
    if(!current||processing||e.ctrlKey)return;
    e.preventDefault();
    const p=position(e);
    magnify(Math.exp(-clamp(e.deltaY*.0016,-.25,.25)),p.x,p.y);
  },{passive:false});
  canvas.addEventListener('keydown',e=>{
    if(!current)return;
    const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
    if(dir){
      e.preventDefault();
      const step=e.shiftKey?.075:.018;
      update({x:current.x+step*dir[0],y:current.y+step*dir[1]});
    }else if(e.key==='Home'){e.preventDefault();update(initial())}
    else if(e.key==='+'||e.key==='='){e.preventDefault();magnify(1.15)}
    else if(e.key==='-'){e.preventDefault();magnify(1/1.15)}
  });
  return {open,clear};
}
