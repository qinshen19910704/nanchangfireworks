import { glow } from './glow.js?v=light1';
import { flock } from './flock.js?v=light1';
import { fire } from './fire.js?v=light1';
import { layout } from './bounds.js';
import { cloud } from './cloud.js';

export function night(canvas,river,fallback=false){
  const output=glow(canvas,fallback),lights=flock(),sparks=fire(output);
  let plan,photo=null,touch=null;
  function ignite(u,v,clock){
    if(photo)touch={u,v,clock};
    sparks.ignite(u,v,clock);
  }
  function resize(w,h,pixelRatio,solo=false){
    plan=layout(w,h,solo,river);
    output.resize(w,h,pixelRatio);
    return plan;
  }
  function letter(data){
    if(data?.kind==='photo')photo=data;
    else if(data)lights.letter(data);
    else photo=touch=null;
  }
  function paint({t=0,scene=0,next=scene,phase=0,angle=0,pitch=0,clock=t,cue=null,simple=!output.fast}={}){
    const {cx,cy,scale,w,h}=plan;
    const clearance=[0,.31,.14,1,0];
    const lettering=clearance[scene]*(1-phase)+clearance[next]*phase;
    const amount=(scene===4?1-phase:0)+(next===4?phase:0);
    sparks.draw(t,plan,simple||!output.fast,cue,lettering,amount);
    if(scene!==4&&next!==4){
      lights.draw(output,t,cx,cy,scale,angle,pitch,scene,next,phase);
    }else{
      const from=scene===4?next:scene;
      if(from!==4&&amount<.52){
        const gain=1-amount/.52;
        const fading={dot:(x,y,s,r,g,b,v,k)=>output.dot(x,y,s,r,g,b,v*gain,k)};
        lights.draw(fading,t,cx,cy,scale*(1+amount*.65),angle+amount*.6,pitch,from);
      }
      // A touch sends a small wave of warm light through the formation.
      const age=touch?clock-touch.clock:2;
      const ripple=age>=0&&age<1.2?{x:w*touch.u,y:h*touch.v,radius:age*1.24,strength:1-age/1.2}:null;
      cloud(output,photo,Math.min(w*.978,h*.685),cx,h*(plan.portrait?.426:.442),t,angle,pitch,amount,false,ripple);
    }
    const active=sparks.personal(clock,plan,simple||!output.fast);
    return {primitives:output.flush(),active};
  }
  return {resize,paint,letter,ignite,trace:sparks.trace,fast:output.fast};
}
