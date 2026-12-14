async function badge(){
 const img=new Image();
 img.src=new URL('../brands/nmd.svg',import.meta.url).href;
 await img.decode();
 const canvas=new OffscreenCanvas(716,138);
 canvas.getContext('2d').drawImage(img,0,0);
 return canvas.transferToImageBitmap();
}
export async function offload(canvas,air,painted,fail) {
 const display=canvas.getContext('bitmaprenderer');
 if(!display)throw Error('Bitmap display unavailable');
 const ink=air?await badge():null;
 const worker=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});
 let busy=true,queued=null,done=false;
 const dispose=()=>{
   done=true;queued=null;
   worker.terminate();
 };
 const failed=()=>{
   if(done)return;
   dispose();
   fail();
 };
 const submit=()=>{
   if(!queued||busy||done)return;
   busy=true;
   worker.postMessage(queued);queued=null;
 };
 worker.onmessage=({data})=>{
   if(done)return;
   if(data.failed){failed();return}
   if(data.bitmap){
     display.transferFromImageBitmap(data.bitmap);
     painted();
   }
   busy=false;submit();
 };
 worker.onerror=e=>{e.preventDefault();failed()};
 worker.postMessage({init:true,air,ink},ink?[ink]:[]);
 return {
   draw(frame){
     // At most one posted frame and the most recent camera state.
     queued={frame,width:canvas.width,height:canvas.height};
     submit();
   },
   dispose
 };
}
