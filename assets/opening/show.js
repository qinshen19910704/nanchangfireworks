import {remote} from './remote.js?v=light1';
import {audio} from './sound.js';
import {lettering} from './letters.js';
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
const stage=document.querySelector('#opening');
if(stage)start(stage);

function start(stage){
  const one=s=>stage.querySelector(s);
  const target=one('.sky-target'),cursor=one('.sky-cursor'),river=one('.riverside');
  const scenes=Array.from(stage.querySelectorAll('[data-flight]'));
  const play=one('[data-tool=play]'),sound=one('[data-tool=sound]'),focus=one('[data-tool=focus]');
  const hint=one('.sky-hint'),compose=one('.sky-write'),panel=one('#sky-composer');
  const input=one('#sky-letters'),launch=one('.light-up');
  const photograph=one('.sky-photo'),album=one('#sky-photo');
  let inscription=null,editor=null,forget=false;
  function releasePhoto(){
    editor?.clear();
    if(inscription?.kind==='photo')inscription=null;
    forget=true;
  }
  const dialogs=Array.from(document.querySelectorAll('dialog'));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const audioBus=audio();
  const hold=8.65,travel=1.34;
  let canvas=one('canvas'),engine,plan,ready=false,visible=true,immersive=false,muted=true,paused=reduced.matches;
  let raf=0,prior=0,clock=0,elapsed=0,scene=0,destination=0,transition=0,progress=0,shots=0;
  let manual=null,tracked=null,suppressClick=false,yaw=0,pitch=0,hoverX=0,hoverY=0,angle=0,tilt=0;
  let restoreTimer=0,resizeTimer=0,scrollPosition=0,simple=false,frames=0,lag=0,cap=1;
  // Aim for even pacing across 60/90/120/144 Hz panels. Skip idle ticks
  // between deadlines and let a new touch wake the animation immediately.
  let timer=0,due=0,portion=1,lastBar=null,lastUnit=-1,pressure=0,behind=0;
  let lastPointer=null;
  const economical=navigator.connection?.saveData||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=2;
  const blocked=()=>!visible||document.hidden||dialogs.some(d=>d.open);
  function nextFrame(urgent=false){
    if(!ready||blocked())return;
    if(urgent){
      due=0;clearTimeout(timer);timer=0;
    }
    if(raf||timer)return;
    const wait=due-performance.now()-9;
    if(wait>3)timer=setTimeout(()=>{timer=0;if(!blocked())raf=requestAnimationFrame(update)},wait);
    else raf=requestAnimationFrame(update);
  }
  function rate(){
    if(!immersive&&portion<.7&&!tracked&&!shots)return 12;
    if(pressure===2)return 20;
    if(simple||economical||pressure)return tracked?30:24;
    if(tracked||manual)return 48;
    if(shots)return 36;
    return 30;
  }
  function budget(){
    if(pressure===2)return 480000;
    if(pressure||!engine.fast)return 745000;
    if(economical)return 1070000;
    return immersive?1880000:1550000;
  }
  const button=(b,on)=>{
    b.classList.toggle('enabled',on);
    b.setAttribute('aria-label',b.title=on?b.dataset.on:b.dataset.off);
  };
  function buttons(){
    button(play,!paused);button(sound,!muted);button(focus,immersive);
    scenes.forEach((b,n)=>b.setAttribute('aria-pressed',String(destination===n)));
    stage.classList.toggle('is-playing',!paused);
    stage.classList.toggle('writing',destination>=3);
    stage.classList.toggle('photographing',destination===4);
  }
  function adjust(){
    const w=stage.clientWidth,h=stage.clientHeight;
    if(w<1||h<1||!engine)return;
    const limit=budget();
    stage.classList.toggle('lean',!engine.fast||economical||pressure>0);
    cap=Math.min(Math.max(devicePixelRatio||1,1),2.5,Math.sqrt(limit/(w*h)));
    plan=engine.resize(w,h,cap,immersive);
    if(ready)paint();
    nextFrame();
  }
  function onResize(){
    if(resizeTimer)return;
    resizeTimer=requestAnimationFrame(()=>{resizeTimer=0;adjust()});
  }
  function resetAngle(){
    clearTimeout(restoreTimer);
    manual=null;tracked=null;yaw=pitch=0;
    if(paused||reduced.matches){angle=hoverX;tilt=hoverY}
    nextFrame();
  }
  function select(n,automatic=false){
    if(destination===4&&n!==4)releasePhoto();
    if(!automatic)resetAngle();
    progress=0;
    if(transition>.5)scene=destination;
    if(paused||reduced.matches)scene=n;
    destination=n;
    transition=0;
    if(!automatic){
      if(!muted)audioBus.chime(n%3);
      if(destination===scene&&!paused)celebrate();
    }
    buttons();
    nextFrame();
  }
  function paint(){
    if(!plan)return;
    if(forget&&scene!==4&&destination!==4){engine.letter(null);forget=false}
    const frame=engine.paint({t:elapsed,scene,next:destination,phase:transition,angle,pitch:tilt,clock,
      cue:muted||paused?null:audioBus.boom,simple});
    shots=frame.active;
    const bar=scenes[destination],unit=paused?100:Math.max(3,Math.min(100,Math.floor(progress/hold*50)*2));
    if(bar&&(bar!==lastBar||unit!==lastUnit)){
      bar.style.setProperty('--flight-progress',String(unit*.01));
      lastUnit=unit;lastBar=bar;
    }
  }
  function update(ms){
    raf=0;
    if(!ready||blocked())return;
    const period=1000/rate();
    if(ms+.9<due){nextFrame();return}
    const interval=prior?ms-prior:period;
    if(engine.pending&&prior&&interval<period*1.8&&!tracked&&!shots){
      due=ms+Math.min(12,period*.35);nextFrame();return;
    }
    due=due>0&&ms-due<period*.84?due+period:ms+period;
    prior=ms;
    if(lastPointer){
      const {x,y}=lastPointer;
      if(!paused&&!reduced.matches)engine.trace(x,y,clock);
      lastPointer=null;
    }
    const step=Math.min(.1,interval*.001);
    clock+=step;
    if(!paused){
      elapsed+=step;
      if(scene!==destination){
        transition+=step/travel;
        if(transition>=1){transition=0;scene=destination}
      }else if(!manual&&destination<3){
        progress+=step;
        if(progress>=hold)select((scene+1)%scenes.length,true);
      }
    }
    const response=reduced.matches?1:1-Math.exp(-(tracked?26:6.4)*step);
    const a=manual?yaw:hoverX,b=manual?pitch:hoverY;
    angle+=(a-angle)*response;tilt+=(b-tilt)*response;
    paint();
    // React to measured late frames, including slow integrated graphics.
    // Ignore occasional stalls, partial visibility and tab restores.
    if(!paused&&portion>.7&&interval<550){
      if(interval>period*1.5+5)lag++;
      if(++frames===18){
        if(lag>=6&&pressure<2){
          pressure++;simple=true;behind=0;adjust();
        }else if(!lag&&pressure&&++behind>=9){
          pressure--;simple=!engine.fast||pressure>0;behind=0;adjust();
        }else if(lag)behind=0;
        frames=lag=0;
      }
    }
    if(!paused||shots||Math.abs(a-angle)+Math.abs(b-tilt)>.00095)nextFrame();
  }
  function watch(){
    const inactive=blocked();
    stage.classList.toggle('resting',inactive);
    if(!muted)audioBus.enable(!inactive);
    if(raf)cancelAnimationFrame(raf);
    clearTimeout(timer);prior=raf=timer=due=0;
    if(!inactive)nextFrame();
  }
  function pause(value){
    paused=value;
    if(paused&&scene!==destination){
      scene=destination;transition=0;
    }
    if(paused)hoverX=hoverY=0;
    buttons();watch();
  }
  function expand(value){
    if(value===immersive)return;
    if(value)scrollPosition=window.scrollY;
    immersive=value;
    if(!value&&destination>=3){
      if(destination===4)releasePhoto();
      scene=destination=transition=progress=0;
    }
    document.documentElement.classList.toggle('sky-focus',value);
    document.querySelectorAll('body > :is(header,footer,.skip),main > :not(#opening)').forEach(el=>{el.inert=value});
    if(!value)window.scrollTo({top:scrollPosition,behavior:'instant'});
    hoverX=hoverY=0;
    if(value)one('.leave-sky').focus({preventScroll:true});
    else focus.focus({preventScroll:true});
    resetAngle();buttons();adjust();
  }
  function ignite(x,y){
    if(!ready)return;
    engine.ignite(clamp(x,.01,.99),clamp(y,.015,.98),clock);
    if(!muted)audioBus.boom(-1,0,.229);
    nextFrame(true);
  }
  function celebrate(){
    const direction=Math.random()>.5?-1:1;
    ignite((plan.cx+direction*plan.scale*(195+Math.random()*191))/plan.w,
           (plan.cy+plan.scale*(Math.random()*252-191))/plan.h);
  }
  function remember(){
    clearTimeout(restoreTimer);
    if(!paused)restoreTimer=setTimeout(resetAngle,1150);
  }
  function release(e){
    if(!tracked||tracked.id!==e.pointerId)return;
    target.classList.remove('turning');
    if(tracked.dragged)suppressClick=true;
    if(manual)remember();
    tracked=null;
  }
  function hover(e){
    const rect=target.getBoundingClientRect();
    const x=e.clientX-rect.left,y=e.clientY-rect.top;
    if(!paused&&!reduced.matches&&(e.pointerType==='mouse'||tracked))lastPointer={x,y};
    if(e.pointerType==='mouse'&&!tracked){
      cursor.style.transform=`translate3d(${x}px,${y}px,0)`;
      target.classList.add('tracking');
      if(!paused&&!reduced.matches){
        hoverX=clamp((x-plan.cx)/plan.w,-.5,.5)*.29;
        hoverY=clamp((y-plan.cy)/plan.h,-.5,.5)*.19;
      }
    }
    if(!tracked||e.pointerId!==tracked.id)return;
    const dx=e.clientX-tracked.x,dy=e.clientY-tracked.y;
    if(!tracked.dragged&&Math.hypot(dx,dy)<7)return;
    tracked.dragged=manual=true;
    target.classList.add('turning');
    const distance=Math.max(275,plan.scale*1000);
    yaw=tracked.angle+dx*3.7/distance;
    pitch=clamp(tracked.tilt-dy*2.2/distance,-.83,.83);
    nextFrame();
  }
  function controls(){
    play.addEventListener('click',()=>{resetAngle();pause(!paused)});
    focus.addEventListener('click',()=>expand(!immersive));
    sound.hidden=!audioBus.available;
    sound.addEventListener('click',()=>{
      muted=!audioBus.enable(muted);
      if(!muted)audioBus.chime(destination%3);
      buttons();
    });
    scenes.forEach((el,n)=>el.addEventListener('click',()=>select(n)));
    hint.addEventListener('click',celebrate);
    one('.leave-sky').addEventListener('click',()=>expand(false));
    const save=one('.save-sky'),label=save.querySelector('span'),original=label.textContent;
    save.addEventListener('click',async()=>{
      if(!inscription||save.disabled)return;
      save.disabled=true;
      label.textContent=save.dataset.working;
      try{
        const {card}=await import('./card.js?v=light1');
        const file=await card(inscription);
        const link=document.createElement('a');
        link.href=URL.createObjectURL(file);
        link.download='Nanchang-Fireworks.jpg';
        link.click();
        setTimeout(()=>URL.revokeObjectURL(link.href),45000);
        label.textContent=original;
      }catch{label.textContent=save.dataset.failed}
      finally{save.disabled=false}
    });
    photograph.hidden=compose.hidden=typeof panel.showModal!=='function';
    function present(data,n){
      inscription=data;
      engine.letter(data);
      if(!immersive)expand(true);
      select(n);
      if(!paused){ignite(.14,.28);ignite(.86,.28)}
      target.focus({preventScroll:true});
    }
    const pick=one('.photo-pick'),upload=one('#portrait-file');
    const earlyPick=()=>upload.click();
    pick.addEventListener('click',earlyPick);
    one('.photo-close').addEventListener('click',()=>album.close());
    album.addEventListener('click',e=>{if(e.target===album)album.close()});
    photograph.addEventListener('click',async()=>{
      album.showModal();
      album.scrollTop=0;
      try{
        if(!editor){
          const {studio}=await import('./studio.js?v=light1');
          if(!editor){
            editor=studio(album,data=>{forget=false;present(data,4)});
            pick.removeEventListener('click',earlyPick);
          }
        }
        if(album.open)editor.open();
      }catch{one('.photo-notice').textContent=album.dataset.unavailable}
    });
    compose.addEventListener('click',()=>{
      panel.showModal();input.focus({preventScroll:true});input.select();
      launch.disabled=!input.value.trim();
    });
    one('.letter-close').addEventListener('click',()=>panel.close());
    panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
    input.addEventListener('input',()=>{launch.disabled=!input.value.trim()});
    panel.querySelector('form').addEventListener('submit',e=>{
      e.preventDefault();
      const data=lettering(input.value);
      if(!data){input.focus();input.select();return}
      panel.close();
      present(data,3);
    });
    target.addEventListener('click',e=>{
      if(!e.detail){celebrate();return}
      if(suppressClick){suppressClick=false;return}
      const rect=target.getBoundingClientRect();
      ignite((e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height);
    });
    target.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      clearTimeout(restoreTimer);
      suppressClick=false;
      tracked={id:e.pointerId,x:e.clientX,y:e.clientY,angle,tilt};
      nextFrame(true);
      target.setPointerCapture(e.pointerId);
    });
    target.addEventListener('pointermove',hover);
    target.addEventListener('pointerleave',()=>{
      target.classList.remove('tracking');
      hoverX=hoverY=0;
    });
    ['pointerup','pointercancel','lostpointercapture'].forEach(k=>target.addEventListener(k,release));
    target.addEventListener('keydown',e=>{
      if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home'].includes(e.key))return;
      e.preventDefault();
      if(e.key==='Home'){hoverX=hoverY=angle=tilt=0;resetAngle();return}
      if(!manual){yaw=angle;pitch=tilt}
      manual=true;
      yaw+=e.key==='ArrowLeft'?-.29:e.key==='ArrowRight'?.29:0;
      pitch=clamp(pitch+(e.key==='ArrowUp'?.22:e.key==='ArrowDown'?-.22:0),-.83,.83);
      remember();nextFrame();
    });
    document.addEventListener('keydown',e=>{
      if(immersive&&!dialogs.some(d=>d.open)&&e.key==='Escape'){e.preventDefault();expand(false)}
    });
    reduced.addEventListener?.('change',()=>pause(reduced.matches));
    window.addEventListener('resize',onResize,{passive:true});
    if('ResizeObserver' in window)new ResizeObserver(onResize).observe(stage);
    if('IntersectionObserver' in window){
      new IntersectionObserver(([entry])=>{
        portion=entry.intersectionRatio;
        visible=entry.isIntersecting&&portion>.055;
        watch();
      },{threshold:[0,.06,.7,1]}).observe(stage);
    }
    const modalChange=new MutationObserver(watch);
    dialogs.forEach(el=>modalChange.observe(el,{attributes:true,attributeFilter:['open']}));
    document.addEventListener('visibilitychange',watch);
    window.addEventListener('pagehide',()=>{if(!muted)audioBus.enable(false)});
    window.addEventListener('pageshow',watch);
  }
  let bound=false;
  function reveal(){
    if(!bound){
      controls();
      buttons();
      bound=true;
      target.hidden=one('.sky-deck').hidden=one('.sky-tools').hidden=false;
    }
    ready=true;
    if(simple!==!engine.fast||plan.w!==stage.clientWidth||plan.h!==stage.clientHeight){
      simple=!engine.fast;
      adjust();
    }
    stage.classList.add('lit');
    nextFrame();
  }
  async function enter(mode){
    const threaded=mode==='worker';
    ready=false;
    stage.classList.remove('lit');
    if(engine){
      engine.stop?.();
      engine=null;
    }
    if(!threaded){
      const fresh=canvas.cloneNode(false);
      canvas.replaceWith(fresh);canvas=fresh;
    }
    try{
      if(threaded){
        engine=remote(canvas,river,reveal,()=>enter('direct'));
      }else{
        const {night}=await import('./night.js?v=light1');
        engine=night(canvas,river,mode==='cpu');
      }
      pressure=frames=lag=behind=0;
      simple=!engine.fast;
      if(inscription)engine.letter(inscription);
      adjust();
      paint();
      if(!threaded){
        reveal();
        if(engine.fast)canvas.addEventListener('webglcontextlost',e=>{
          e.preventDefault();
          enter('cpu');
        },{once:true});
      }
    }catch{
      if(mode!=='cpu'){enter(threaded?'direct':'cpu');return}
      if(immersive)expand(false);
      target.hidden=one('.sky-deck').hidden=one('.sky-tools').hidden=true;
    }
  }
  const supported=canvas.transferControlToOffscreen&&window.Worker&&location.protocol!=='file:';
  enter(supported?'worker':'direct');
}
