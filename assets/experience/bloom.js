// Luminous ribbons are drawn in 3D and viewed from a moveable perspective camera.
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec4 direction;
layout(location=1) in vec4 noise;
uniform mat3 view;
uniform vec2 scale;
uniform float elapsed;
uniform float tick;
uniform float size;
uniform int scene;
uniform int mode;
uniform vec3 palette[3];
out vec3 hue;
out float energy;
out float edge;
out float fraction;
flat out int kind;
float sat(float v){return clamp(v,0.,1.);}
const float TAU=6.2831853;
vec3 shape(float t){
  vec3 dir=direction.xyz;
  float inner=step(.677,direction.w);
  float a=noise.w*TAU;
  float w=.84+.23*noise.x;
  float fall=.93;
  if(scene==0){
    w*=mix(1.,.42+.30*noise.w,inner);
    dir.y=dir.y*.77+.18;
    dir.xz*=1.03;
    fall=1.6+.38*noise.z;
  }else if(scene==1) {
    w*=mix(.95,.51,inner);
    dir.y*=.95;
    dir.y+=.044;
    fall=.64;
  }else{
    float band=floor(direction.w*3.);
    float b=TAU*fract(direction.w*3.);
    float r=1.-.125*band;
    dir=vec3(cos(b),.56*sin(b),.83*sin(b))*r;
    float roll=band*2.094+t*.49;
    dir.xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*dir.xy;
    w=1.+.025*(noise.y-.5);
    fall=.32;
  }
  float arc=(1.-exp(-6.17*t));
  vec3 p=w*dir*arc;
  p.y-=t*t*fall*(.83+.34*noise.x);
  float twist=(noise.y-.5)*.24*t+sin(a+sin(23.*t)*.04)*.016*t;
  if(scene==0){
    twist+=sin(t*25.+a)*.046*t;
    p.z+=cos(t*18.+noise.y*14.)*.066*t;
    p.x+=cos(t*71.+a)*.011*t;
  }
  p.x+=twist;
  p.z+=.74*twist;
  p+=.007*arc*sin(29.*t*noise.z+a*9.)*vec3(sin(a),cos(a),.4);
  return p;
}
vec3 cam(float phase){
  vec3 p=view*shape(phase);
  p.y+=.065*elapsed;
  float k=1.-.241*p.z;
  return vec3(p.xy*scale/k,1./k);
}
void main(){
 float i=float(gl_VertexID);
 kind=mode;
 float u=mode==0?floor(i*.5)/44.:mode==1?fract((i+noise.y)*.612244898):1.;
 float t=elapsed*(scene==2?1.:(.85+noise.z*.29));
 float head=t;
 float lengthT=scene==0?.585:scene==1?.386:.118;
 float start=max(0.,head-lengthT*(.88+.23*noise.y));
 float s=mix(start,head,pow(u,1.16));
 float w=max(.6,size/800.);
 float fadeIn=smoothstep(.0,.042,elapsed);
 float fade=1.-smoothstep(.37+.18*noise.y,.78+.28*noise.x,t);
 vec3 pos=cam(s);
 float thickness=1.1+1.8*noise.w;
 float chirp=sin(noise.y*98.+tick*7.+u*58.);
 float flicker=.76+.24*chirp;
 float incore=smoothstep(.59,.78,direction.w);
 float depth=sat((pos.z-.76)*1.9);
 float bias=min(.96,.10+pow(1.-u,2.1)*.72+noise.y*.48);
 hue=mix(palette[0],palette[1],bias);
 if(noise.w<.19)hue=palette[1];
 if(incore>.5)hue=mix(hue,palette[2],.58);
 if(scene==2)hue=palette[int(floor(direction.w*3.))];
 float bright=(.54+.65*noise.z)*(.58+.85*depth);
 energy=bright*fade*fadeIn;
 fraction=u;edge=0.;
 if(mode==0) {
    vec2 d=normalize(cam(s+.002).xy-pos.xy+vec2(1e-7));
    vec2 tangent=vec2(-d.y,d.x);
    edge=mod(i,2.)*2.-1.;
    float width=mix(1.,2.2,u)*thickness*pos.z;
    pos.xy+=edge*tangent*width/size*scale/scale.x;
    energy*=1.18*(.23+u*.84)*(.81+.19*chirp);
    if(scene==1)energy*=.82;
    if(scene==2)energy*=.22;
    energy*=1.-smoothstep(.52,1.,t)*(1.-u);
 }else if(mode==1){
    float key=fract(sin((i+7.5)*noise.y*712.)*78413.85);
    float disperse=(.001+.018*(1.-u))*(scene==2?.32:1.);
    pos.xy+=disperse*(vec2(key,fract(key*244.589))-.5)*scale;
    pos.y-=.022*(1.-u)*fract(key*43.56);
    gl_PointSize=max(2.,(2.+4.6*key)*w*pos.z);
    float glint=sin(tick*8.+i*133.+noise.z*938.3);
    energy*=1.05*pow(u,.49)*(.4+key)*(.54+.44*glint);
    if(scene==2)energy*=.24;
    hue=mix(hue,palette[2],.47);
 }else{
    gl_PointSize=max(5.,(19.+24.*noise.w)*w*pos.z);
    energy*=(.79+.58*flicker);
    if(scene==2)energy*=.8;
    if(scene==0&&noise.y<.31)hue=vec3(1.,.012,.028);
 }
 gl_Position=vec4(pos.xy,0.,1.);
}`;
const fragment=`#version 300 es
precision highp float;
in vec3 hue;
in float energy;
in float edge;
in float fraction;
flat in int kind;
out vec4 frag;
void main() {
 vec3 light;
 if(kind==0) {
   float q=abs(edge);
   float hot=exp(-q*q*14.);
   float diffuse=exp(-q*q*3.)*.4;
   light=(hot+diffuse)*hue+.13*hot*vec3(1.,.83,.48);
 }else {
   vec2 coord=2.*(gl_PointCoord-.5);
   float d=length(coord);
   if(d>1.)discard;
   if(kind==1){
     light=exp(-d*d*5.)*hue+vec3(.48,.43,.24)*exp(-d*d*22.);
   }else{
     float core=exp(-d*d*222.);
     float broad=exp(-d*d*5.4);
     float mid=exp(-d*5.5);
     float fleck=exp(-abs(coord.x*coord.y)*310.)*max(0.,.35-d);
     light=hue*(.127*broad+.68*mid+core)+vec3(1.,.91,.71)*(.76*core+.22*fleck);
   }
 }
 light*=energy;
 frag=vec4(light,max(light.r,max(light.g,light.b)));
}`;
const glowVert=`#version 300 es
precision highp float;
uniform vec2 scale;
uniform float elapsed;
out vec2 q;
void main(){
 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
 gl_Position=vec4(q*scale+vec2(0.,.065*elapsed*scale.y),0.,1.);
}`;
const glowFrag=`#version 300 es
precision highp float;
uniform vec3 tint;
uniform float elapsed;
in vec2 q;
out vec4 frag;
float hash21(vec2 p){
 vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1531,.13787));
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float vapor(vec2 p){
 vec2 id=floor(p),s=fract(p);s=s*s*(3.-2.*s);
 return mix(mix(hash21(id),hash21(id+vec2(1.,0.)),s.x),
            mix(hash21(id+vec2(0.,1.)),hash21(id+vec2(1.)),s.x),s.y);
}
void main(){
 float d=length(q);
 float fade=1.-smoothstep(.36,.78,elapsed);
 float central=exp(-d*15.)*.68+exp(-d*7.)*.27+exp(-d*d*756.);
 vec2 p=vec2(q.x+.19,q.y-.03)*5.7/(.44+elapsed*1.62);
 p+=vec2(1.2,1.6)*vapor(p-vec2(elapsed,.14));
 float smoke=vapor(p)*.49+vapor(p*2.07)*.29+vapor(p*4.55)*.14+vapor(p*9.18)*.08;
 float haze=exp(-d*d*1.8)*(.105+1.07*smoke*smoke*smoke)*smoothstep(.0,.2,elapsed);
 vec3 intensity=fade*(tint*haze+central*mix(tint,vec3(1.),.245))+.86*fade*exp(-d*d*1870.);
 intensity*=1.-smoothstep(.68,1.,d);
 frag=vec4(intensity,max(intensity.r,max(intensity.g,intensity.b)));
}`;
export const palettes=[
 [1,.022,.026,1,.394,.06,1,.707,.38],
 [.17,.34,1,1,.074,.35,.77,.87,1],
 [.64,.18,1,.065,.78,1,1,.075,.44]
];
function randomize(seed){
 let s=seed;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
}
export function directions(n) {
 const r=randomize(720134);
 const points=[];
 for(let i=0;i<n;i++){
  const a=(i*2.399963229)+.09*r(),v=r()*2-1,s=Math.sqrt(1-v*v);
  points.push(s*Math.cos(a),v,s*Math.sin(a),i/n,r(),r(),r(),r());
 }
 return new Float32Array(points);
}
function make(gl,vert,frag) {
 const p=gl.createProgram();
 for(const [k,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
  const sh=gl.createShader(k);
  gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
  gl.attachShader(p,sh);gl.deleteShader(sh);
 }
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 return p;
}
function rotation(yaw,pitch){
 const s=Math.sin(yaw), c=Math.cos(yaw), t=Math.sin(pitch),u=Math.cos(pitch);
 return [c,t*s,-u*s,0,u,t,s,-t*c,u*c];
}
export function bloom(canvas,{count=610}={}){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'low-power',preserveDrawingBuffer:true});
 if(!gl)throw Error('WebGL 2 unavailable');
 const vao=gl.createVertexArray(),buffer=gl.createBuffer(),flow=make(gl,vertex,fragment),glow=make(gl,glowVert,glowFrag);
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 gl.bufferData(gl.ARRAY_BUFFER,directions(count),gl.STATIC_DRAW);
 for(let i=0;i<2;i++){
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,i*16);gl.vertexAttribDivisor(i,1);
 }
 const params=(p,n)=>Object.fromEntries(n.split(' ').map(k=>[k,gl.getUniformLocation(p,k)]));
 const v=params(flow,'scale elapsed tick palette view mode size scene'),f=params(glow,'scale elapsed tint');
 function draw({yaw=0,pitch=0,zoom=1,progress=.385,time=0,scene=0}={}){
   const width=canvas.width,height=canvas.height;
   const palette=palettes[scene]||palettes[0];
   const size=Math.min(width,height);
   const factor=zoom*size;
   const scale=[factor/width,factor/height];
   gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
   gl.viewport(0,0,width,height);
   gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
   gl.useProgram(glow);
   gl.uniform2fv(f.scale,scale);gl.uniform1f(f.elapsed,progress);
   gl.uniform3fv(f.tint,palette.slice(0,3));
   gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);
   gl.useProgram(flow);gl.bindVertexArray(vao);
   gl.uniform2fv(v.scale,scale);gl.uniform1f(v.elapsed,progress);gl.uniform1f(v.tick,time);
   gl.uniformMatrix3fv(v.view,false,rotation(yaw,pitch));
   gl.uniform3fv(v.palette,palette);gl.uniform1i(v.scene,scene);gl.uniform1f(v.size,size);
   gl.uniform1i(v.mode,0);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,90,count);
   gl.uniform1i(v.mode,1);gl.drawArraysInstanced(gl.POINTS,0,19,count);
   gl.uniform1i(v.mode,2);gl.drawArraysInstanced(gl.POINTS,0,1,count);
   gl.bindVertexArray(null);
 }
 return {draw,dispose(){gl.deleteVertexArray(vao);gl.deleteBuffer(buffer);gl.deleteProgram(flow);gl.deleteProgram(glow)}};
}
