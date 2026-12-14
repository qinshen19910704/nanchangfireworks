// The short introductory pass must leave the main thread free for navigation.
let renderer,screen;
self.onmessage=async({data})=>{
 try{
   if(data.init){
     const lib=data.air?await import('./air.js'):await import('./bloom.js');
     screen=new OffscreenCanvas(1,1);
     screen.addEventListener('webglcontextlost',()=>self.postMessage({failed:true}));
     renderer=data.air?lib.aircraft(screen,{ink:data.ink}):lib.bloom(screen);
     data.ink?.close();
     self.postMessage({ready:true});
     return;
   }
   if(screen.width!==data.width)screen.width=data.width;
   if(screen.height!==data.height)screen.height=data.height;
   renderer.draw(data.frame);
   const bitmap=screen.transferToImageBitmap();
   self.postMessage({bitmap},[bitmap]);
 }catch{self.postMessage({failed:true})}
};
