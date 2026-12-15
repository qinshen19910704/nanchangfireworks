// The canvas stays on this worker. No frame-sized buffers cross the UI thread.
import {night} from './night.js?v=photo1';
let stage;
self.onmessage=({data})=>{
  try{
    const {canvas,layout,events,state,audible}=data;
    if(canvas){
      stage=night(canvas);
      canvas.addEventListener('webglcontextlost',()=>postMessage({failed:true}),{once:true});
      return;
    }
    if(layout)stage.resize(...layout);
    for(const [method,...args] of events)stage[method](...args);
    const cues=[];
    if(audible)state.cue=(...notes)=>cues.push(notes);
    stage.paint(state);
    postMessage({cues,fast:stage.fast});
  }catch{postMessage({failed:true})}
};
