// One-shot, on-device person matte. The only model this worker reads is the
// bundled 256² MediaPipe Selfie Segmentation graph (see mediapipe-license.txt).
// No user-supplied files are evaluated. RGB in, one byte of opacity per pixel out.
function graph(bytes){
  const d=new DataView(bytes);
  if(d.byteLength!==249505||d.getUint32(4,false)!==0x54464c33)throw Error('Unknown graph');
  const int=p=>d.getInt32(p,true),short=p=>d.getUint16(p,true),byte=p=>d.getUint8(p);
  function slot(p,i){
    if(!p)return 0;
    const v=p-int(p),off=4+2*i;
    const o=off<short(v)?short(v+off):0;
    return o?p+o:0;
  }
  const ref=p=>p?p+int(p):0;
  const get=(p,i,f=int,def=0)=>slot(p,i)?f(slot(p,i)):def;
  function vec(p,i,f=int){
    const a=ref(slot(p,i));
    return a?Array.from({length:int(a)},(_,k)=>f(a+4+4*k)):[];
  }
  const model=int(0),g=vec(model,2,ref)[0];
  const codes=vec(model,1,ref).map(op=>get(op,3,int,get(op,0,byte)));
  const buffers=vec(model,4,ref).map(t=>ref(slot(t,0)));
  const tensors=vec(g,0,ref).map(t=>{
    const shape=vec(t,0);
    return {shape,n:shape.reduce((a,b)=>a*b,1),data:buffers[get(t,2)],last:0};
  });
  const ops=vec(g,3,ref).map((o,j)=>{
    const inputs=vec(o,1).map(i=>tensors[i]);
    for(const a of inputs)a.last=j;
    return {kind:codes[get(o,0)],inputs,out:tensors[vec(o,2)[0]],stride:get(ref(slot(o,4)),1,byte,1)};
  });
  // The graph stores all trained weights as FP16. Decode only those constants.
  for(const {kind,inputs:[a],out} of ops){
    if(kind!==6)continue;
    if(!a.data||int(a.data)!==2*out.n)throw Error('Bad constant');
    const dst=out.values=new Float32Array(out.n);
    for(let i=0;i<dst.length;i++){
      const h=short(a.data+4+2*i),e=(h>>10)&31,m=h&1023;
      dst[i]=(h&32768?-1:1)*(e?(1+m/1024)*2**(e-15):m/16777216);
    }
  }
  return {ops,input:tensors[vec(g,1)[0]],output:tensors[vec(g,2)[0]]};
}

// All hidden layers are NHWC. The encoder uses one 3×3 stem, 1×1 projections,
// and 3×3 / 5×5 depthwise kernels with SAME padding.
function project(src,weights,bias,dst,c,n){
  for(let i=0,j=0;i<src.length;i+=c){
    for(let k=0,w=0;k<n;k++){
      let t=bias[k];
      for(let l=i;l<i+c;l+=4,w+=4)
        t+=src[l]*weights[w]+src[l+1]*weights[w+1]+src[l+2]*weights[w+2]+src[l+3]*weights[w+3];
      dst[j++]=t;
    }
  }
}
function spatial(src,weights,bias,dst,w,c,n,size,stride,depthwise){
  const width=w/stride,pad=(size-stride)>>1;
  for(let y=0,j=0;y<width;y++)for(let x=0;x<width;x++,j+=n){
    const top=y*stride-pad,left=x*stride-pad;
    dst.set(bias,j);
    for(let v=Math.max(0,-top);v<Math.min(size,w-top);v++){
      for(let u=Math.max(0,-left);u<Math.min(size,w-left);u++){
        const i=((v+top)*w+u+left)*c,z=(v*size+u)*c;
        if(depthwise){
          for(let k=0;k<c;k++)dst[j+k]+=src[i+k]*weights[z+k];
        }else{
          const r=src[i],g=src[i+1],b=src[i+2];
          for(let k=0,h=z;k<n;k++,h+=27)dst[j+k]+=r*weights[h]+g*weights[h+1]+b*weights[h+2];
        }
      }
    }
  }
}
function enlarge(src,dst,w,c){
  const step=w*c;
  for(let y=0,j=0;y<2*w;y++)for(let x=0;x<2*w;x++){
    const a=(y>>1)*step+(x>>1)*c;
    const b=a+((x&1)?c:-c)*(x>0&&x<2*w-1);
    const v=((y&1)?step:-step)*(y>0&&y<2*w-1);
    for(let k=0;k<c;k++)dst[j++]=(9*src[a+k]+3*(src[b+k]+src[a+v+k])+src[b+v+k])/16;
  }
}
function finalLayer(src,w,bias,dst){
  for(let y=0,i=0;y<128;y++)for(let x=0;x<128;x++,i+=16){
    const j=512*y+2*x;
    for(let q=0;q<4;q++){
      let total=bias[0];
      for(let k=0;k<16;k++)total+=src[i+k]*w[q*16+k];
      dst[j+((q>>1)*256)+(q&1)]=total;
    }
  }
}
export function infer(bytes,rgba){
  const {ops,input,output}=graph(bytes),pool=new Map();
  if(rgba.length!==4*256*256)throw Error('Expected 256px input');
  input.values=new Float32Array(input.n);
  for(let i=0,j=0;i<rgba.length;i+=4){
    input.values[j++]=rgba[i]/255;
    input.values[j++]=rgba[i+1]/255;
    input.values[j++]=rgba[i+2]/255;
  }
  for(let j=0;j<ops.length;j++){
    const {kind,inputs,out,stride}=ops[j];
    if(kind===6)continue;
    const [a,b,d]=inputs,src=a.values,w=b?.values,bias=d?.values;
    const [,,width,c]=a.shape,n=out.shape[3];
    const dst=out.values=pool.get(out.n)?.pop()||new Float32Array(out.n);
    switch(kind){
      case 3:
        if(b.shape[1]===1)project(src,w,bias,dst,c,n);
        else spatial(src,w,bias,dst,width,c,n,3,stride,false);
        break;
      case 4:spatial(src,w,bias,dst,width,c,n,b.shape[1],stride,true);break;
      case 32:finalLayer(src,w,bias,dst);break;
      case 23:enlarge(src,dst,width,c);break;
      case 1:
        dst.fill(0);
        for(let i=0;i<src.length;i+=c)for(let k=0;k<c;k++)dst[k]+=src[i+k];
        for(let k=0;k<c;k++)dst[k]/=width*width;
        break;
      case 117:for(let i=0;i<dst.length;i++)dst[i]=src[i]*Math.min(1,Math.max(0,src[i]/6+.5));break;
      case 19:for(let i=0;i<dst.length;i++)dst[i]=Math.max(0,src[i]);break;
      case 14:for(let i=0;i<dst.length;i++)dst[i]=1/(1+Math.exp(-src[i]));break;
      case 18:for(let i=0;i<dst.length;i++)dst[i]=src[i]*w[i%c];break;
      case 0:for(let i=0;i<dst.length;i++)dst[i]=src[i]+w[i];break;
      default:throw Error('Unexpected layer');
    }
    for(const x of inputs)if(x.last===j&&x.values){
      if(!pool.has(x.n))pool.set(x.n,[]);
      pool.get(x.n).push(x.values);x.values=null;
    }
  }
  return Uint8ClampedArray.from(output.values,x=>255*x);
}
if(typeof self!=='undefined'&&typeof document==='undefined'){
  self.onmessage=async({data})=>{
    try{
      const model=await fetch(new URL('./selfie.tflite',import.meta.url));
      if(!model.ok)throw Error('Model unavailable');
      const mask=infer(await model.arrayBuffer(),data);
      self.postMessage(mask,[mask.buffer]);
    }catch{self.postMessage(null)}
  };
}
