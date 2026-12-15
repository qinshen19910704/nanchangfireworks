// CPU compositor for browsers that would otherwise rasterise WebGL in
// software. Draw all the lights in local memory and submit two surfaces,
// regardless of the number of drones or trails in the frame.
const {min,max,abs,ceil}=Math;
const N=512;
const weights=[0,1,2,3].map(kind=>Float32Array.from({length:N+1},(_,i)=>{
  const rr=i/N;
  if(kind===0)return 1.32*2**(-94*rr)+.43*2**(-22*rr)+.105*2**(-4.8*rr);
  if(kind===1)return max(0,2**(-6.3*rr)-.013);
  if(kind===2)return 1-rr*rr*(3-2*rr);
  return (1-rr)**3+.63*2**(-18*rr);
}));
function layer(canvas){
  const ctx=canvas.getContext('2d',{alpha:true,willReadFrequently:true});
  let im,d,w,h;
  function reset(width,height){
    if(w!==width||h!==height){
      w=width;h=height;
      if(canvas.width!==w)canvas.width=w;
      if(canvas.height!==h)canvas.height=h;
      im=ctx.createImageData(w,h);d=im.data;
    }else d.fill(0);
  }
  function flush(){
    // Convert additive light to a translucent overlay in one linear pass.
    for(let i=0;i<d.length;i+=4){
      const r=d[i],g=d[i+1],b=d[i+2],a=max(r,g,b);
      if(a===0)continue;
      const k=255/a;
      d[i]=k*r;d[i+1]=k*g;d[i+2]=k*b;d[i+3]=a;
    }
    ctx.putImageData(im,0,0);
  }
  function stamp(x,y,rx,ry,red,green,blue,type,co,si){
    const trail=type===2;
    const rad=type===0?.817:1;
    const ax=(trail?abs(co)*rx+abs(si)*ry:rx)*rad;
    const ay=(trail?abs(si)*rx+abs(co)*ry:ry)*rad;
    const x0=max(0,ceil(x-ax)),x1=min(w,ceil(x+ax)),y0=max(0,ceil(y-ay)),y1=min(h,ceil(y+ay));
    const lut=weights[type];
    if(x1<=x0||y1<=y0)return;
    const R=255*red,G=255*green,B=255*blue;
    if(trail){
      const u=co/rx,v=si/rx,m=-si/ry,n=co/ry;
      for(let row=y0;row<y1;row++){
        let a=(x0-x)*u+(row-y)*v,b=(x0-x)*m+(row-y)*n;
        for(let col=x0,j=(row*w+x0)*4;col<x1;col++,a+=u,b+=m,j+=4){
          const s=(a*a+b*b)*N;
          if(s>=N)continue;
          const power=lut[s|0]*(.86+.54*a);
          d[j]+=power*R;d[j+1]+=power*G;d[j+2]+=power*B;
        }
      }
    }else{
      const u=N/(rx*rx),v=N/(ry*ry);
      for(let row=y0;row<y1;row++){
        const sample=(row-y)*(row-y)*v;
        for(let col=x0,j=(row*w+x0)*4;col<x1;col++,j+=4){
          const t=(col-x)*(col-x)*u+sample;
          if(t>=N)continue;
          const power=lut[t|0];
          d[j]+=power*R;d[j+1]+=power*G;d[j+2]+=power*B;
        }
      }
    }
  }
  return {ctx,reset,flush,stamp};
}
export function pixels(canvas,data){
  const haze=typeof document==='object'?document.createElement('canvas'):new OffscreenCanvas(1,1);
  const points=layer(canvas),soft=layer(haze);
  return (count,w,h)=>{
    const width=canvas.width,height=canvas.height;
    const sx=width/w,sy=height/h;
    const smallW=ceil(width/5),smallH=ceil(height/5);
    const gx=smallW/w,gy=smallH/h;
    points.reset(width,height);soft.reset(smallW,smallH);
    for(let i=0;i<count;i+=10){
      const type=data[i+7],r=data[i+4],g=data[i+5],b=data[i+6];
      if(max(r,g,b)<.012)continue;
      if(type===1&&data[i+2]*sx>7){
        soft.stamp(data[i]*gx-.5,data[i+1]*gy-.5,data[i+2]*gx,data[i+3]*gy,r,g,b,1,1,0);
      }else{
        const size=type===2?.78:.9;
        points.stamp(data[i]*sx-.5,data[i+1]*sy-.5,max(size,data[i+2]*sx),max(size,data[i+3]*sy),r,g,b,type,data[i+8],data[i+9]);
      }
    }
    points.flush();
    if(count){
      soft.flush();
      points.ctx.globalCompositeOperation='lighter';
      points.ctx.drawImage(haze,0,0,width,height);
    }
  };
}
