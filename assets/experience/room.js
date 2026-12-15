import {select as $,all,reduce,clamp,views,ledColors,wrap,camera,snapshot,surface,gestures,covers} from './stage.js?v=light1';

const modal=$('#showroom');
if(modal?.showModal)setup(modal);
covers();

function setup(room){
 const area=$('.orbit-area',room),choose=(key)=>all('[data-'+key+']',room);
 const btn=key=>$('[data-act="'+key+'"]',room);
 const seek=$('input[type="range"]',room),run=btn('run'),hint=$('[data-hint]',room);
 const title=$('[data-effect-title]',room),back=$('.render-fallback',area);
 const capture=btn('save'),notice=$('.save-status',room);
 let clearNotice=0;
 const options=choose('effect'),angles=choose('angle'),dyes=choose('color'),tabs=choose('mode-to');
 const entries=all('[data-enter]');
 const pressed=(item,test)=>item.setAttribute('aria-pressed',String(test));
 const pick=(items,i)=>items.forEach((el,n)=>pressed(el,n===i));
 const initialKey=()=>/^#(fireworks|drone)-3d$/.exec(location.hash)?.[1];
 const hash=mode=>'#'+mode+'-3d';
 let air=true,fx=snapshot(false),eco=snapshot(true);
 let spin=false,playing=false,slow=false,frame=0,angle=0,color=0;
 let previous=0,tween=null,trigger=null,returning=false,dragging=false;
 const sessions=new Map();
 const state=()=>air?eco:fx;
 const mode=()=>air?'drone':'fireworks';
 const active=()=>sessions.get(mode());
 function request(){
   if(room.open&&!document.hidden&&!frame)frame=requestAnimationFrame(render);
 }
 function boot(key){
   const wrap=document.createElement('div');
   wrap.className='room-target';
   wrap.dataset.for=key;
   area.append(wrap);
   const item={wrap,failed:false};
   item.renderer=surface(wrap,{air:key==='drone',refresh:request,unavailable:()=>{
     item.failed=true;
     if(key===mode())paintFallback();
   }});
   sessions.set(key,item);
 }
 function paintFallback(){
   const failed=active()?.failed;
   room.classList.toggle('static-render',Boolean(failed));
   back.hidden=!failed;
   area.tabIndex=failed?-1:0;
   hint.textContent=failed?hint.dataset.static:hint.dataset.hint;
   if(!failed)return;
   const src=new URL(air?'./eco-cover.webp':'./bloom-cover.webp',import.meta.url);
   back.style.backgroundImage='url("'+src.href+'")';
 }
 function update(){
   pick(tabs,air?1:0);
   pick(angles,spin?-1:angle);
   pick(dyes,color);
   pick(options,fx.scene);
   title.textContent=options[fx.scene].textContent;
   room.dataset.scene=String(fx.scene);
   pressed(btn('spin'),spin);
   pressed(btn('slow'),slow);
   run.dataset.running=String(playing);
   run.setAttribute('aria-label',run.title=playing?run.dataset.pause:run.dataset.play);
   btn('plus').disabled=state().zoom>=2.599;
   btn('minus').disabled=state().zoom<=.621;
   request();
 }
 function render(now){
   frame=0;
   if(!room.open||document.hidden)return;
   const {renderer,failed}=active();
   if(failed)return;
   const elapsed=now-previous;
   if(elapsed<1000/renderer.fps-1){request();return}
   const dt=previous?clamp(elapsed,0,90)*.001:0;
   previous=now;
   const s=state();
   if(tween){
     const {when,from,to}=tween;
     const p=clamp((now-when)/640,0,1);
     const ease=p*p*(3-2*p);
     for(const field of Object.keys(to))s[field]=from[field]+(to[field]-from[field])*ease;
     if(p===1){tween=null;s.yaw=wrap(s.yaw);update()}
   }
   if(air&&spin&&!tween&&!dragging){
     eco.time+=dt;
     eco.yaw=wrap(eco.yaw+dt*.225);
     eco.spin=(eco.spin+dt*2.1)%(Math.PI*2);
   }
   if(!air){
     if(playing){
       const speed=dt*(slow?.25:1);
       fx.time+=speed;
       fx.progress=(fx.progress+speed/5.25)%1;
     }
     seek.value=String(Math.round(fx.progress*1000));
     seek.style.setProperty('--moment',seek.value/10+'%');
     seek.setAttribute('aria-valuetext',Math.round(fx.progress*100)+'%');
   }
   if(renderer.draw(s)&&(tween||(air?spin&&!dragging:playing)))request();
 }
 function orbit(x,y,zoom=1){
   tween=null;
   const s=state();
   if(x||y){
     angle=-1;spin=false;
     s.yaw=wrap(s.yaw+x);s.pitch=clamp(s.pitch+y,-1.53,1.53);
   }
   s.zoom=clamp(s.zoom*zoom,.62,2.6);
   update();
 }
 function goTo(to){
   const from={...state()};
   to.yaw=from.yaw+wrap(to.yaw-from.yaw);
   if(reduce.matches){Object.assign(state(),to);tween=null}
   else tween={when:performance.now(),from,to};
   update();
 }
 function reset(){
   angle=0;spin=false;goTo(camera(air));
 }
 function show(key,source){
   if(!room.open){
     if(!source&&$('dialog[open]'))return;
     trigger=source||entries.find(el=>el.dataset.enter===key&&el.offsetWidth)||entries[0];
     returning=false;
     eco=snapshot(true);fx=snapshot(false);color=angle=0;
     playing=spin=!reduce.matches;slow=false;
     room.dataset.mode=key;
     room.showModal();
     btn('close').focus({preventScroll:true});
   }
   air=key==='drone';
   room.dataset.mode=key;
   previous=0;tween=null;dragging=false;
   if(!sessions.has(key))boot(key);
   paintFallback();
   update();
 }
 function open(key,button){
   if(initialKey()!==key)history.pushState({...history.state,showroom:true},'',hash(key));
   show(key,button);
 }
 function sync(){
   const key=initialKey();
   if(key&&(!room.open||mode()!==key))show(key);
   else if(!key&&room.open){returning=true;room.close()}
 }
 function close(){
   if(room.open)room.close();
 }
 entries.forEach(entry=>{
   entry.hidden=false;
   entry.addEventListener('click',()=>open(entry.dataset.enter,entry));
 });
 tabs.forEach(tab=>tab.addEventListener('click',()=>{
   const key=tab.dataset.modeTo;
   if(mode()===key)return;
   history.replaceState(history.state,'',hash(key));show(key);
 }));
 options.forEach((option,i)=>option.addEventListener('click',()=>{
   fx.scene=i;fx.progress=playing?.13:.365;fx.time=0;update();
 }));
 angles.forEach((button,i)=>button.addEventListener('click',()=>{
   const [yaw,pitch,roll]=views[i];spin=false;angle=i;
   goTo({yaw,pitch,roll,zoom:1});
 }));
 dyes.forEach((button,i)=>button.addEventListener('click',()=>{
   color=i;eco.led=ledColors[i];update();
 }));
 btn('spin').addEventListener('click',()=>{
   tween=null;spin=!spin;angle=-1;update();
 });
 run.addEventListener('click',()=>{
   playing=!playing;
   if(playing&&fx.progress>.96)fx.progress=.01;
   previous=0;update();
 });
 btn('slow').addEventListener('click',()=>{
   slow=!slow;update();
 });
 seek.addEventListener('input',()=>{
   playing=false;
   fx.progress=+seek.value/1000;
   fx.time=fx.progress*5.25;
   update();
 });
 btn('reset').addEventListener('click',reset);
 capture.addEventListener('click',async()=>{
   if(capture.disabled)return;
   const details={
     air,state:{...state()},language:document.documentElement.lang.split('-')[0],
     title:$('.scene-name [data-for="'+mode()+'"] h2',room).textContent,
     caption:$('.room-foot span',room).textContent,scan:capture.dataset.scan
   };
   capture.disabled=true;capture.setAttribute('aria-busy','true');
   clearTimeout(clearNotice);notice.textContent='';
   try{
     const {postcard}=await import('./capture.js');
     await postcard(details);
     notice.textContent=capture.dataset.saved;
   }catch{notice.textContent=capture.dataset.error}
   finally{
     capture.disabled=false;capture.removeAttribute('aria-busy');
     clearNotice=setTimeout(()=>notice.textContent='',3000);
   }
 });
 btn('plus').addEventListener('click',()=>orbit(0,0,1.21));
 btn('minus').addEventListener('click',()=>orbit(0,0,1/1.21));
 btn('close').addEventListener('click',close);
 room.addEventListener('close',()=>{
   if(room.open)return;
   notice.textContent='';clearTimeout(clearNotice);
   cancelAnimationFrame(frame);frame=0;
   previous=0;tween=null;
   if(!returning&&initialKey()){
     if(history.state?.showroom)history.back();
     else history.replaceState(history.state,'',location.pathname+location.search);
   }
   if(trigger?.isConnected&&trigger.offsetWidth)trigger.focus({preventScroll:true});
   trigger=null;
 });
 all('.room-foot a',room).forEach(a=>a.addEventListener('click',e=>{
   if(a.pathname===location.pathname&&!e.metaKey&&!e.ctrlKey){
     e.preventDefault();close();
   }
 }));
 gestures(area,{start:()=>{dragging=true},end:()=>{dragging=false;request()},change:orbit});
 area.addEventListener('wheel',e=>{
   if(!room.open||e.ctrlKey||active().failed)return;
   e.preventDefault();orbit(0,0,Math.exp(-clamp(e.deltaY,-120,120)*.0017));
 },{passive:false});
 area.addEventListener('dblclick',reset);
 room.addEventListener('keydown',e=>{
   if(e.target===seek||e.metaKey||e.ctrlKey||e.altKey||active().failed)return;
   const step=e.shiftKey?.04:.18;
   const delta={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,step],ArrowDown:[0,-step],'+':[0,0,1.22],'=':[0,0,1.22],'-':[0,0,1/1.22]};
   if(Object.hasOwn(delta,e.key)){e.preventDefault();orbit(...delta[e.key])}
   else if(e.key==='Home'){e.preventDefault();reset()}
   else if(e.target===area&&e.key===' '){e.preventDefault();(air?btn('spin'):run).click()}
 });
 if(window.ResizeObserver)new ResizeObserver(request).observe(area);
 window.addEventListener('resize',request);
 window.addEventListener('popstate',sync);
 window.addEventListener('hashchange',sync);
 window.addEventListener('pageshow',()=>{sync();request()});
 document.addEventListener('visibilitychange',()=>{previous=0;request()});
 reduce.addEventListener?.('change',()=>{if(reduce.matches){spin=playing=false;tween=null;update()}});
 window.addEventListener('pagehide',e=>{if(!e.persisted)for(const {renderer} of sessions.values())renderer.dispose()});
 sync();
}
