// Instanced, additive light sources. Positions and radii are in CSS pixels.
// The same light list can also be rendered with a software sprite atlas.
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec4 geom;
layout(location=1) in vec4 light;
layout(location=2) in vec2 direction;
uniform vec2 clip;
out vec2 p;
out vec3 rgb;
flat out int kind;
void main(){
  p=vec2((gl_VertexID & 1)*2-1,(gl_VertexID & 2)-1);
  vec2 q=p*geom.zw;
  vec2 d=vec2(q.x*direction.x-q.y*direction.y,q.y*direction.x+q.x*direction.y);
  gl_Position=vec4((geom.xy+d)*clip+vec2(-1.,1.),0.,1.);
  rgb=light.rgb;
  kind=int(light.w);
}`;
const fragment=`#version 300 es
precision highp float;
in vec2 p;
in vec3 rgb;
flat in int kind;
out vec4 result;
void main(){
  float r2=dot(p,p);
  if(r2>1.) discard;
  float w;
  if(kind==0){
    // Pin-point core, coloured envelope and a soft outer glow.
    w=1.32*exp2(-94.*r2)+.43*exp2(-22.*r2)+.105*exp2(-4.8*r2);
  }else if(kind==1){
    w=max(0.,exp2(-6.3*r2)-.013);
  }else if(kind==2){
    w=(1.-smoothstep(.0,1.,r2))*(.86+.54*p.x);
  }else{
    w=pow(1.-r2,3.)+.63*exp2(-18.*r2);
  }
  result=vec4(rgb*w,1.);
}`;
function hardware(gl,data){
  function shader(type,code){
    const s=gl.createShader(type);
    gl.shaderSource(s,code);
    gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    return s;
  }
  const p=gl.createProgram();
  gl.attachShader(p,shader(gl.VERTEX_SHADER,vertex));
  gl.attachShader(p,shader(gl.FRAGMENT_SHADER,fragment));
  gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  gl.useProgram(p);
  const clip=gl.getUniformLocation(p,'clip');
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE);
  gl.clearColor(0,0,0,1);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);
  for(let i=0;i<3;i++){
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,i===2?2:4,gl.FLOAT,false,40,i*16);
    gl.vertexAttribDivisor(i,1);
  }
  return (count,w,h)=>{
    gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(clip,2/w,-2/h);
    gl.bufferSubData(gl.ARRAY_BUFFER,0,data,0,count);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,count/10);
  };
}
function software(canvas,data){
  const c=canvas.getContext('2d',{alpha:false}),cache=new Map();
  function sprite(r,g,b,type){
    const key=r+g*8+b*64+type*512;
    let im=cache.get(key);
    if(im)return im;
    const size=type===1?112:type===2?20:44;
    im=typeof document==='object'?document.createElement('canvas'):new OffscreenCanvas(size,size);
    im.width=im.height=size;
    const a=im.getContext('2d'),f=a.createImageData(size,size);
    for(let j=0;j<size;j++)for(let i=0;i<size;i++){
      const x=(2*i+1)/size-1,y=(2*j+1)/size-1,u=x*x+y*y,z=(j*size+i)*4;
      if(u>=1)continue;
      let v;
      if(type===0)v=1.32*2**(-94*u)+.43*2**(-22*u)+.105*2**(-4.8*u);
      else if(type===1)v=Math.max(0,2**(-6.3*u)-.013);
      else if(type===2)v=(1-u*u*(3-2*u))*(.86+.54*x);
      else v=(1-u)**3+.63*2**(-18*u);
      f.data[z]=r*36.4*v;f.data[z+1]=g*36.4*v;f.data[z+2]=b*36.4*v;f.data[z+3]=255;
    }
    a.putImageData(f,0,0);cache.set(key,im);return im;
  }
  return (count,w,h)=>{
    const sx=canvas.width/w,sy=canvas.height/h;
    c.setTransform(sx,0,0,sy,0,0);c.globalAlpha=1;
    c.globalCompositeOperation='source-over';c.fillStyle='#000';c.fillRect(0,0,w,h);
    c.globalCompositeOperation='lighter';
    for(let i=0;i<count;i+=10){
      const x=data[i],y=data[i+1],a=data[i+2],b=data[i+3],t=data[i+7];
      const r=data[i+4],g=data[i+5],bl=data[i+6],m=Math.max(r,g,bl);
      if(m<.014||x< -a||y< -a||x>w+a||y>h+a)continue;
      const co=data[i+8],si=data[i+9],k=7/m;
      const im=sprite(Math.round(r*k),Math.round(g*k),Math.round(bl*k),t);
      c.globalAlpha=Math.min(1,m);
      if(si===0)c.drawImage(im,x-a,y-b,2*a,2*b);
      else{
        c.setTransform(co*sx,si*sy,-si*sx,co*sy,x*sx,y*sy);
        c.drawImage(im,-a,-b,2*a,2*b);
        c.setTransform(sx,0,0,sy,0,0);
      }
    }
  };
}
export function glow(canvas,forceCanvas=false){
  const data=new Float32Array(48000*10);
  const gl=!forceCanvas&&canvas.getContext('webgl2',{alpha:false,depth:false,stencil:false,antialias:false,powerPreference:'low-power'});
  const draw=gl?hardware(gl,data):software(canvas,data);
  let cursor=0,width,height;
  function dot(x,y,a,r,g,b,v=1,type=0,h=a,co=1,si=0){
    if(v<.004||cursor>=data.length||x< -a||x>width+a||y< -Math.max(h,a)||y>height+Math.max(h,a))return;
    const l=cursor;
    data[l]=x;data[l+1]=y;data[l+2]=a;data[l+3]=h;
    data[l+4]=r*v;data[l+5]=g*v;data[l+6]=b*v;
    data[l+7]=type;data[l+8]=co;data[l+9]=si;
    cursor+=10;
  }
  function line(x,y,dx,dy,w,r,g,b,v){
    const len=Math.sqrt(dx*dx+dy*dy)||.01;
    dot(x+dx*.5,y+dy*.5,len*.65+w*.5,r,g,b,v,2,w,dx/len,dy/len);
  }
  return {
    fast:!!gl, dot,line,
    resize(w,h,dpr){
      width=w;height=h;
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    },

    flush(){
      const count=cursor;cursor=0;
      draw(count,width,height);
      return count/10;
    }
  };
}
