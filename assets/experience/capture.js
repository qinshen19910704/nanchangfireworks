import { codes } from './codes.js';

function canvas(w,h){
  const el=document.createElement('canvas');el.width=w;el.height=h;
  return el;
}
async function picture(url){
  const img=new Image();img.src=url;
  await img.decode();
  return img;
}
function matrix(ctx,key,lang){
  const [n,encoded]=(codes[lang]||codes.en)[key];
  const cells=atob(encoded),side=(n+8)*4;
  ctx.fillStyle='#fff';
  ctx.fillRect(1500-side/2,900-side/2,side,side);
  ctx.fillStyle='#040a1f';
  for(let i=0;i<n*n;i++)if(cells.charCodeAt(i>>3)&(1<<(i%8))){
    ctx.fillRect(1500-side/2+16+(i%n)*4,900-side/2+16+Math.floor(i/n)*4,4,4);
  }
}
async function render(air,state,label){
  const screen=canvas(1680,834);
  let renderer;
  try{
    if(air)renderer=(await import('./air.js')).aircraft(screen,{ink:label});
    else renderer=(await import('./bloom.js')).bloom(screen);
  }catch{
    const soft=await import('./software.js');
    const fallback=canvas(1680,834);
    if(air)renderer=soft.aircraft(fallback,{ink:label});
    else renderer=soft.bloom(fallback);
    renderer.draw(state);renderer.dispose();
    return fallback;
  }
  renderer.draw(state);
  const image=canvas(1680,834);
  image.getContext('2d').drawImage(screen,0,0);
  renderer.dispose();
  screen.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
  return image;
}
export async function postcard({air,state,title,caption,scan,language}){
 const output=canvas(1680,1080),ctx=output.getContext('2d',{alpha:false});
 const [heritage,lock,ink]=await Promise.all([
    picture(new URL('../../images/logo.png',import.meta.url)),
    air?picture(new URL('../brands/nmd-night.svg',import.meta.url)):null,
    air?picture(new URL('../brands/nmd.svg',import.meta.url)):null,
    document.fonts.ready
 ]);
 const shot=await render(air,state,ink);
 const colors=air?['#1349f7','#021361','#030717']:
    state.scene===0?['#701606','#330108','#090309']:['#30114b','#11062e','#020411'];
 const gradient=ctx.createRadialGradient(840,428,0,840,428,890);
 gradient.addColorStop(0,colors[0]);gradient.addColorStop(.5,colors[1]);gradient.addColorStop(1,colors[2]);
 ctx.fillStyle=gradient;ctx.fillRect(0,0,1680,1080);
 ctx.drawImage(shot,0,0);
 const edge=ctx.createLinearGradient(0,0,0,1080);
 edge.addColorStop(0,'#040918d9');edge.addColorStop(.2,'#04091800');
 edge.addColorStop(.62,'#04091800');edge.addColorStop(.772,'#040918');edge.addColorStop(1,'#040918');
 ctx.fillStyle=edge;ctx.fillRect(0,0,1680,1080);
 const text=(value,x,y,size,weight=550,c='#fff',align='left',maxW=1000)=>{
   ctx.font=weight+' '+size+'px Space, Arial, "Microsoft YaHei", sans-serif';
   ctx.fillStyle=c;ctx.textAlign=align;ctx.fillText(value,x,y,maxW);
 };
 ctx.drawImage(heritage,66,46,72,88);
 text('NANCHANG FIREWORKS',162,101,32,700);
 if(air)ctx.drawImage(lock,1286,57,318,318*138/716);
 else text('After Dark Pyro',1610,103,39,680,'white','right');
 ctx.fillStyle='#ffffff3b';ctx.fillRect(66,788,1548,1);
 text(air?'Nanjing Modern Drone Manufacture':'After Dark Pyro',69,850,27,540,air?'#a0d7ff':'#ffb89a');
 text(title,66,933,76,650,'white','left',865);
 text(caption,69,998,24,510,'#bbc5da');
 text(scan,1366,889,25,580,'white','right',410);
 text('www.nanchangfireworks.com',1366,934,25,500,'#c2cce0','right');
 matrix(ctx,air?'drone':'fireworks',language);
 const blob=await new Promise(resolve=>output.toBlob(resolve,'image/jpeg',.959));
 if(!blob)throw Error('Export unavailable');
 const a=document.createElement('a');
 const href=URL.createObjectURL(blob);
 a.href=href;a.download=air?'Nanjing-Modern-Drone-ECO.jpg':'After-Dark-Pyro-'+['Willow','Peony','Orbit'][state.scene]+'.jpg';
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(href),60000);
}
