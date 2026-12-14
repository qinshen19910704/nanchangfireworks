// A shared camera for the factory covers and the full-size viewer.
export const select=(s,p=document)=>p.querySelector(s);
export const all=(s,p=document)=>[...p.querySelectorAll(s)];
export const reduce=matchMedia('(prefers-reduced-motion: reduce)');
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const views=[[-.398,.348,-.078],[0,.09,0],[0,1.492,0],[.038,-1.35,0]];
export const ledColors=[[.16,.37,1],[.015,1,.48],[1,.024,.28],[1,.52,.023]];
export const camera=air=>air?{yaw:views[0][0],pitch:views[0][1],roll:views[0][2],zoom:1}:
  {yaw:.12,pitch:0,roll:0,zoom:1};
export const snapshot=air=>({...camera(air),spin:.055,led:ledColors[0],progress:.345,scene:0,time:0});
export const wrap=yaw=>Math.atan2(Math.sin(yaw),Math.cos(yaw));

export function surface(holder,{air,studio=false,cover=false,refresh,unavailable}){
 let dead=false,canvas,engine,slow=false,attempt=0,ready=false,offscreen=false;
 let threaded=Boolean(cover&&!studio&&window.Worker&&window.OffscreenCanvas&&location.protocol!=='file:');
 function clear(){
   ready=false;
   if(canvas){
     canvas.removeEventListener('webglcontextlost',fallback);
     canvas.remove();
     canvas=null;
   }
   engine?.dispose();engine=null;
 }
 function fallback(){
   holder.classList.remove('live');
   clear();
   if(threaded&&!dead){threaded=false;offscreen=false;start(false);return}
   if(!slow&&!dead)start(true);
   else if(!dead)unavailable?.();
 }
 async function start(software){
   slow=software;
   const id=++attempt;
   try{
     const lib=threaded?await import('./offload.js'):software?await import('./software.js'):air?await import('./air.js'):await import('./bloom.js');
     if(dead||attempt!==id)return;
     canvas=document.createElement('canvas');
     canvas.ariaHidden='true';canvas.className='volume';
     canvas.dataset.kind=air?'drone':'fireworks';
     canvas.dataset.render=threaded?'worker':software?'cpu':'gpu';
     canvas.addEventListener('webglcontextlost',fallback);
     const opts={studio,refresh};
     if(threaded) {
       const temp=await lib.offload(canvas,air,()=>{if(!dead)holder.classList.add('live')},fallback);
       if(dead||id!==attempt){temp.dispose();return}
       engine=temp;offscreen=true;
     }else engine=air?lib.aircraft(canvas,opts):lib.bloom(canvas,opts);
     holder.append(canvas);
     ready=true;refresh();
   }catch{if(id===attempt)fallback()}
 }
 start(false);
 function draw(state){
   if(!ready||dead)return false;
   const w=holder.clientWidth,h=holder.clientHeight;
   if(!w||!h)return false;
   const pixels=slow?(air?455000:575000):cover?1150000:2040000;
   const factor=Math.min(Math.sqrt(pixels/(w*h)),2450/Math.max(w,h),Math.max(1,devicePixelRatio||1)*(slow?1:1.42),cover?1.88:2);
   const width=Math.round(factor*w),height=Math.round(factor*h);
   if(!(width&&height))return false;
   if(canvas.width!==width)canvas.width=width;
   if(canvas.height!==height)canvas.height=height;
   let zoom=state.zoom;
   if(cover){
     if(!air)zoom*=1.51*Math.max(w/1.25,h)/Math.min(w,h);
     else zoom*=studio?1.015:1.045;
   }else if(!air)zoom*=1.045;
   try{
     engine.draw({...state,zoom});
     if(!offscreen&&!holder.classList.contains('live'))holder.classList.add('live');
     return true;
   }catch{fallback();return false}
 }
 return {draw,get fps(){return slow?22:cover?30:56},dispose(){dead=true;clear()}};
}

// Do not capture a tap on a factory link. Only begin direct manipulation after movement.
export function gestures(node,{change,start,end,hover,leave,inline=false}){
 const touches=new Map();
 let moved=false,blocked=false;
 const distance=()=>{
   const [a,b]=touches.values();return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));
 };
 node.addEventListener('pointerdown',e=>{
   if(e.button!==0||inline&&(!e.isPrimary||e.target.closest('button,.go,strong')))return;
   if(!touches.size){moved=false;blocked=false}
   touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(!inline){
     node.focus({preventScroll:true});
     node.setPointerCapture(e.pointerId);
   }
 });
 node.addEventListener('pointermove',e=>{
   const a=touches.get(e.pointerId);
   if(!a){
     if(!touches.size&&e.pointerType==='mouse'&&!e.buttons)hover?.(e);
     return;
   }
   const dx=e.clientX-a.x,dy=e.clientY-a.y;
   if(!moved&&Math.abs(dx)+Math.abs(dy)<(inline?7:2))return;
   if(!moved){
     node.setPointerCapture(e.pointerId);
     node.classList.add('is-moving');
     moved=true;blocked=true;start?.();
   }
   const pinch=touches.size===2;
   const old=pinch?distance():1;
   a.x=e.clientX;a.y=e.clientY;
   const unit=4.5/Math.max(250,Math.min(node.clientWidth,850));
   if(pinch)change(0,0,distance()/old);
   else if(touches.size===1)change(dx*unit,dy*unit,1);
 });
 function stop(e){
   if(!touches.delete(e.pointerId)||touches.size)return;
   if(moved){
     moved=false;node.classList.remove('is-moving');end?.();
   }
 }
 node.addEventListener('pointerup',stop);
 node.addEventListener('pointercancel',stop);
 node.addEventListener('lostpointercapture',e=>{if(e.target===node)stop(e)});
 node.addEventListener('pointerleave',e=>{
   if(!node.hasPointerCapture(e.pointerId))stop(e);
   if(!moved)leave?.();
 });
 if(inline)node.addEventListener('click',e=>{
   if(e.detail&&blocked&&!e.target.closest('button')){e.preventDefault();e.stopPropagation()}
   blocked=false;
 },true);
}

// A short introduction, then redraw only on interaction or a real viewport change.
export function covers(){
 const save=navigator.connection?.saveData;
 const stages=all('[data-stage]');
 const modals=all('dialog');
 for(const item of stages) {
   const gate=item.closest('.gate'),node=gate||item;
   const air=item.dataset.stage==='drone',studio=item.hasAttribute('data-studio');
   const state=snapshot(air);
   let renderer=null,visible=false,timer=0,frame=0,previous=0,intro=0,manual=false,rendered;
   let targetX=0,targetY=0,ax=0,ay=0;
   const canPaint=()=>visible&&!document.hidden&&!modals.some(d=>d.open);
   function request(){
     if(renderer&&!frame&&canPaint())frame=requestAnimationFrame(render);
   }
   function awake(){
     if(renderer)return;
     renderer=surface(item,{air,studio,cover:true,refresh:request});
   }
   function render(now){
     frame=0;
     if(!canPaint())return;
     let dt=now-previous;
     if(dt<1000/renderer.fps-1){request();return}
     previous=now;dt=clamp(dt,0,64)*.001;
     const run=!manual&&!studio&&!reduce.matches&&intro<3.9;
     const blend=1-Math.exp(-dt*7.2);
     ax+=(targetX-ax)*blend;ay+=(targetY-ay)*blend;
     const drifting=Math.abs(targetX-ax)+Math.abs(targetY-ay)>.001;
     if(run)intro=Math.min(3.9,intro+dt);
     const t=intro/3.9,arc=run?Math.sin(t*Math.PI)**2:0;
     const fly={...state,time:intro};
     if(!manual){
       fly.yaw+=ax+(air?.345:.29)*arc;
       fly.pitch+=ay+(air?.072:-.095)*arc;
       if(!air)fly.progress+=.055*arc;
       else fly.spin+=Math.PI*2*(t-Math.sin(2*Math.PI*t)/(2*Math.PI));
     }
     if(renderer.draw(fly)){rendered=fly;if(run||drifting)request()}
   }
   gestures(node,{
     inline:true,
     start(){
       awake();
       if(!manual&&rendered)Object.assign(state,rendered);
       ax=ay=targetX=targetY=0;manual=true;
     },
     change(x,y){
       state.yaw=wrap(state.yaw+x);
       state.pitch=clamp(state.pitch+y,-1.45,1.48);request();
     },
     hover(e){
       if(manual||reduce.matches||e.target.closest('button')||!canPaint())return;
       awake();
       const r=node.getBoundingClientRect();
       targetX=((e.clientX-r.left)/r.width-.5)*.60;
       targetY=((e.clientY-r.top)/r.height-.5)*.28;
       request();
     },
     leave(){
       targetX=targetY=0;request();
     }
   });
   function watch(){
     if(!canPaint()){cancelAnimationFrame(frame);frame=0;return}
     if(renderer)request();
     else if(!save&&!reduce.matches&&!studio&&!timer){
       timer=setTimeout(()=>{
         timer=0;
         if(!canPaint()||reduce.matches)return;
         if(window.requestIdleCallback)requestIdleCallback(()=>{if(canPaint())awake()},{timeout:2600});
         else awake();
       },air?1120:850);
     }
   }
   if('IntersectionObserver' in window){
     new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;watch()}).observe(item);
   }else{visible=true;watch()}
   if('ResizeObserver' in window)new ResizeObserver(request).observe(item);
   else window.addEventListener('resize',request);
   document.addEventListener('visibilitychange',watch);
   reduce.addEventListener?.('change',watch);
   modals.forEach(dialog=>dialog.addEventListener('close',watch));
   window.addEventListener('pageshow',watch);
   window.addEventListener('pagehide',e=>{if(!e.persisted)renderer?.dispose()});
 }
}
