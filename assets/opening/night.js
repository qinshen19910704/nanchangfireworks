import { glow } from './glow.js';
import { flock } from './flock.js';
import { fire } from './fire.js';
import { layout } from './bounds.js';

export function night(canvas,river,fallback=false){
  const output=glow(canvas,fallback),lights=flock(),sparks=fire(output);
  let plan;
  function resize(w,h,pixelRatio,solo=false){
    plan=layout(w,h,solo,river);
    output.resize(w,h,pixelRatio);
    return plan;
  }
  function paint({t=0,scene=0,next=scene,phase=0,angle=0,pitch=0,clock=t,cue=null,simple=!output.fast}={}){
    const {cx,cy,scale}=plan;
    const clearance=[0,.31,.14,1];
    const lettering=clearance[scene]*(1-phase)+clearance[next]*phase;
    sparks.draw(t,plan,simple||!output.fast,cue,lettering);
    lights.draw(output,t,cx,cy,scale,angle,pitch,scene,next,phase);
    const active=sparks.personal(clock,plan,simple||!output.fast);
    return {primitives:output.flush(),active};
  }
  return {resize,paint,letter:lights.letter,ignite:sparks.ignite,trace:sparks.trace,fast:output.fast};
}
