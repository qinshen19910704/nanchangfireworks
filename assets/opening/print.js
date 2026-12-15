// The bitmap never leaves this page. The show only needs this compact list
// of emitter positions, depths and LED colors, not the image or its metadata.
const {min,max,sqrt,pow,abs,round}=Math;
const clamp=v=>min(1,max(0,v));
const smooth=x=>x*x*(3-2*x);
export function paper(w,h=w){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  return c.getContext('2d',{willReadFrequently:true});
}
export function subject(mask){
  if(!mask||mask.length!==65536)return null;
  const xs=new Uint16Array(256),ys=new Uint16Array(256);
  let n=0;
  for(let i=0;i<mask.length;i++){
    if(mask[i]>164){xs[i%256]++;ys[i>>8]++;n++}
  }
  if(n<2100||n>64900)return null;
  function limit(a,dir){
    let i=dir===1?0:255,m=n*.003;
    while(m>a[i]){m-=a[i];i+=dir}
    return (i+(dir===1?0:1))/256;
  }
  const left=limit(xs,1),right=limit(xs,-1),top=limit(ys,1),bottom=limit(ys,-1);
  if(bottom-top<.27||((right-left)>1.63*(bottom-top)&&bottom<.87))return null;
  const matte=paper(256),alpha=matte.createImageData(256,256);
  for(let i=0;i<mask.length;i++)alpha.data[i*4+3]=255*smooth(clamp((mask[i]-52)/153));
  matte.putImageData(alpha,0,0);
  return {matte:matte.canvas,left,right,top,bottom};
}
export function framing(source,person){
  const {width:w,height:h}=source;
  let size=max(w,h)/.96,x=0,y=0;
  if(person){
    const {left,right,top,bottom}=person;
    // Bias the opening crop towards the upper part of a tall portrait.
    const width=(right-left)*w,height=(bottom-top)*h;
    size=max(width,min(height,width*1.39))/.936;
    x=(1-left-right)*w*.5/size;
    y=(h*.5-top*h-min(height*.5,size*.462))/size;
  }
  return {x,y,w:w/size,h:h/size};
}
function summed(a,n){
  const table=new Float32Array((n+1)*(n+1)),s=n+1;
  for(let j=0;j<n;j++){
    let row=0;
    for(let i=0;i<n;i++){
      row+=a[j*n+i];
      table[(j+1)*s+i+1]=row+table[j*s+i+1];
    }
  }
  return (x,y,r)=>{
    const x0=max(x-r,0),x1=min(x+r+1,n);
    const top=max(y-r,0)*s,bottom=min(y+r+1,n)*s;
    return table[bottom+x1]-table[bottom+x0]-table[top+x1]+table[top+x0];
  };
}
function quantile(hist,threshold){
  let i=0;
  while(i<255&&threshold>hist[i])threshold-=hist[i++];
  return i/255;
}
function led(style,r,g,b,raw,l,edge){
  // Keep shadow detail visible without turning the background into a grid.
  const power=.013+.94*pow(l,1.36),rim=edge*max(0,1-l);
  if(style===1)return [power+.62*rim,power*(.39+.48*l)+.32*rim,power*(.12+.53*l)+.07*rim];
  if(style===2){
    const rose=clamp(2.12*l-.72),frost=clamp(3.1*l-2.09);
    return [power*(.18+.82*rose)+rim*.14,power*(.61-.16*rose+.51*frost)+rim*.55,power*(1.2-.61*rose+.34*frost)+rim];
  }
  const norm=1/max(.14,raw),shade=(1-l)**3*.101;
  return [power*clamp(1.49*r*norm-.41)+rim*.15+shade*.16,
          power*clamp(1.49*g*norm-.49)+rim*.51+shade*.46,
          power*clamp(1.49*b*norm-.51)+rim*.94+shade];
}
export function drawPicture(c,source,focus,{zoom,x,y,rotation},cutout=false){
  const size=c.canvas.width,view=framing(source,focus);
  const w=view.w*zoom*size,h=view.h*zoom*size;
  c.clearRect(0,0,size,size);
  c.save();
  c.translate(size*(x+.5),size*(y+.5));
  c.rotate(rotation*Math.PI/2);
  const left=view.x*zoom*size-w/2,top=view.y*zoom*size-h/2;
  c.imageSmoothingQuality='high';
  c.drawImage(source,left,top,w,h);
  if(focus&&cutout){
    c.globalCompositeOperation='destination-in';
    c.drawImage(focus.matte,left,top,w,h);
  }
  c.restore();
}
export function print(source,focus,settings,size=132){
  const c=paper(size),{palette}=settings;
  drawPicture(c,source,focus,settings,true);
  const data=c.getImageData(0,0,size,size).data;
  const len=size*size,lum=new Float32Array(len),alpha=new Float32Array(len),hist=new Uint32Array(256);
  let count=0;
  for(let i=0,j=0;i<len;i++,j+=4){
    const a=data[j+3]/255;
    if(a<.095)continue;
    const light=.262*data[j]+.616*data[j+1]+.122*data[j+2];
    alpha[i]=a;lum[i]=a*light/255;
    if(a>.25){hist[round(light)]++;count++}
  }
  if(count<28)return null;
  const lo=quantile(hist,count*.025),hi=quantile(hist,count*.981);
  const black=min(lo*.79,.28),range=max(.27,hi-black);
  const total=summed(lum,size),area=summed(alpha,size);
  const points=new Float32Array(len*8);
  let k=0;
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
    const p=j*size+i,z=p*4,a=alpha[p];
    if(a<.095)continue;
    const u=(i+.5+(j%2-.5)*.44)/size-.5,v=(j+.5)/size-.5;
    const feather=focus?smooth(clamp((.485-v)*9.6))*clamp((.49-max(abs(u),abs(v)))*32):clamp((.51-max(abs(u),abs(v)))*54);
    const raw=lum[p]/a;
    const near=total(i,j,2)/max(.01,area(i,j,2));
    const far=total(i,j,7)/max(.01,area(i,j,7));
    const detail=(raw-near)*.77+(raw-far)*.38;
    const l=clamp((raw+detail-black)/range);
    const outline=focus?clamp((.938-area(i,j,1)/9)*2)*.73*smooth(clamp((.44-v)*9)):0;
    const [r,g,b]=led(palette,data[z]/255,data[z+1]/255,data[z+2]/255,raw,l,outline);
    // The matte acts as a rounded volume. Low frequencies shape the relief,
    // high frequencies (eyes, lips and small edges) modulate intensity only.
    const mass=sqrt(clamp(area(i,j,11)/529));
    const dome=sqrt(clamp(1-u*u*3.59-v*v*2.56));
    const depth=(focus?.17:.087)*(dome*mass-.64)+.085*(clamp((far-black)/range)-.44);
    const seed=(p*16807%65521)/65521;
    points[k++]=u;points[k++]=v;points[k++]=depth;points[k++]=a*feather;
    points[k++]=r;points[k++]=g;points[k++]=b;points[k++]=seed;
  }
  return {kind:'photo',points:points.slice(0,k),size};
}
