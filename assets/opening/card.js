// Render a separate, fixed-resolution composition so a phone can save a
// crisp poster. The rasterised text, picture and download stay in this tab.
import {night} from './night.js?v=light1';
export async function card(letters){
  const width=1200,height=1600;
  const poster=document.createElement('canvas'),layer=document.createElement('canvas');
  poster.width=width;poster.height=height;
  const c=poster.getContext('2d',{alpha:false});
  const river=document.querySelector('.riverside'),heritage=document.querySelector('.masthead .heritage');
  const brand=new Image();
  brand.src=new URL('../brands/nmd-night.svg',import.meta.url).href;
  await Promise.all([river.decode(),heritage.decode(),brand.decode(),document.fonts.ready]);
  const renderer=night(layer);
  const plan=renderer.resize(width,height,1,true);
  renderer.letter(letters);
  // Freeze a readable pose between two coordinated bursts.
  renderer.paint({t:.065,scene:letters.kind==='photo'?4:3,angle:.029,pitch:-.045});
  const tint=c.createLinearGradient(0,0,0,height);
  tint.addColorStop(0,'#020414');tint.addColorStop(.52,'#09132f');tint.addColorStop(1,'#01030e');
  c.fillStyle=tint;c.fillRect(0,0,width,height);
  c.drawImage(river,plan.riverX,plan.riverY,plan.riverW,plan.riverH);
  const mist=c.createLinearGradient(0,plan.riverY,0,plan.riverY+plan.riverH*.42);
  mist.addColorStop(0,'#060c22');mist.addColorStop(1,'#060c2200');
  c.fillStyle=mist;c.fillRect(0,plan.riverY-2,width,plan.riverH*.43);
  c.globalCompositeOperation='screen';c.drawImage(layer,0,0);
  c.globalCompositeOperation='source-over';
  const frame=c.createLinearGradient(0,0,0,height);
  frame.addColorStop(0,'#02040ffa');frame.addColorStop(.12,'#02061311');
  frame.addColorStop(.84,'#03071600');frame.addColorStop(.95,'#030717cf');frame.addColorStop(1,'#010511');
  c.fillStyle=frame;c.fillRect(0,0,width,height);
  c.fillStyle='#fff';c.fillRect(59,53,65,78);
  c.drawImage(heritage,62,56,59,72);
  c.font='700 34px Space, sans-serif';c.textBaseline='middle';c.fillText('Nanchang Fireworks',145,94);
  c.drawImage(brand,838,65,303,303*138/716);
  c.font='600 28px Space, sans-serif';c.fillText('www.nanchangfireworks.com',59,1524);
  c.font='540 21px Space, sans-serif';c.textAlign='right';c.fillStyle='#ccd5e9';
  c.fillText('DRONE LIGHT SHOW  /  SIMULATION',1141,1524);
  const result=await new Promise(resolve=>poster.toBlob(resolve,'image/jpeg',.945));
  if(!result)throw Error('Image unavailable');
  return result;
}
