// Manual scene selection. The first frame is real HTML. No timer, video or frame loop.
for(const stage of document.querySelectorAll('[data-reel]')) {
 const keys=Array.from(stage.querySelectorAll('[data-take]'));
 let current=0, next=0;
 const label=stage.querySelector('.take-name');
 const select=async i=>{
   next=i;
   if(i===current)return;
   let frame=stage.querySelector('[data-slide="'+i+'"]');
   if(frame instanceof HTMLTemplateElement) {
     const box=document.createElement('div');
     box.dataset.slide=i;
     box.append(frame.content.cloneNode(true));
     frame.replaceWith(box);
     frame=box;
   }
   const image=frame.querySelector('img');
   if(!image.complete)await image.decode().catch(()=>{});
   if(i!==next||!image.naturalWidth)return;
   keys[current].setAttribute('aria-pressed','false');
   keys[i].setAttribute('aria-pressed','true');
   stage.querySelector('.playing').classList.remove('playing');
   frame.classList.add('playing');
   stage.dataset.frame=i;
   current=i;
   label.firstElementChild.textContent=String(i+1).padStart(2,'0');
   label.lastElementChild.textContent=keys[i].getAttribute('aria-label');
 };
 keys.forEach((key,i)=>{
  key.addEventListener('click',()=>select(i));
  key.addEventListener('keydown',e=>{
   if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
   e.preventDefault();
   const target=e.key==='Home'?0:e.key==='End'?keys.length-1:(i+(e.key==='ArrowRight'?1:-1)+keys.length)%keys.length;
   keys[target].focus({preventScroll:true});
   select(target);
  });
 });
}

// Both layouts use the same checkboxes, including the user's existing selections.
const order=document.querySelector('.order-selection');
if(order) {
 const buttons=order.querySelectorAll('[data-layout]');
 for(const mode of buttons) mode.addEventListener('click',()=>{
   order.classList.toggle('short-list',mode.dataset.layout==='list');
   for(const b of buttons)b.setAttribute('aria-pressed',String(b===mode));
 });
}
