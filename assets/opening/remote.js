// Only one frame in flight. If the renderer falls behind, render the newest
// pose next and keep any pending input instead of queueing stale frames.
import {layout} from './bounds.js';
export function remote(canvas,river,onFirst,onError){
  const worker=new Worker(new URL('./thread.js?v=light1',import.meta.url),{type:'module'});
  let dead=false,first=true,fast=true,events=[],busy=false,settings=null,queued=null,cue=null,until=0;
  function stop(){
    dead=true;worker.terminate();
  }
  function fail(){
    if(dead)return;
    stop();onError();
  }
  function push(){
    if(!queued||dead||busy)return;
    busy=true;
    worker.postMessage({layout:settings,state:queued,events,audible:!!cue});
    queued=settings=null;events=[];
  }
  worker.onerror=e=>{e.preventDefault();fail()};
  worker.onmessage=({data})=>{
    if(dead)return;
    if(data.failed){fail();return}
    fast=data.fast;
    for(const note of data.cues)cue?.(...note);
    busy=false;
    if(first){first=false;onFirst()}
    push();
  };
  try{
    const view=canvas.transferControlToOffscreen();
    worker.postMessage({canvas:view},[view]);
  }catch(e){stop();throw e}
  return {
    stop,
    get fast(){return fast},
    get pending(){return busy},
    resize(w,h,ratio,solo){
      settings=[w,h,ratio,solo];
      return layout(w,h,solo,river);
    },
    paint(frame){
      ({cue,...queued}=frame);
      push();
      return {active:frame.clock<=until};
    },
    letter(data){events.push(['letter',data])},
    ignite(x,y,t){
      until=t+2.45;events.push(['ignite',x,y,t]);
    },
    trace(x,y,t){
      if(events.length<80)events.push(['trace',x,y,t]);
    }
  };
}
