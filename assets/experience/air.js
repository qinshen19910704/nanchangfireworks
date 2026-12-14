import { sculpt } from './sculpt.js';

const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 surface;
layout(location=3) in vec3 pivot;
layout(location=4) in vec2 coord;
uniform mat3 view;
uniform vec2 scale;
uniform float spin;
out vec3 pos;
out vec3 norm;
out vec4 finish;
out vec3 local;
out vec3 axis;
out vec2 uv;
void main() {
  vec3 p = position, n = normal;
  if (abs(pivot.z)>0.5) {
    float theta = spin*pivot.z;
    float s = sin(theta), c = cos(theta);
    mat2 q=mat2(c,s,-s,c);
    p.xz=pivot.xy+q*(p.xz-pivot.xy);
    n.xz=q*n.xz;
  }
  local=p;
  pos=view*(p+vec3(0,.13,0));
  norm=view*n;
  axis=n;
  uv=coord;
  finish=surface;
  gl_Position=vec4(pos.xy*scale,-.25*pos.z,1.-pos.z*.175);
}`;

const fragment=`#version 300 es
precision highp float;
in vec3 pos;
in vec3 norm;
in vec4 finish;
in vec3 local;
in vec3 axis;
in vec2 uv;
uniform vec3 led;
uniform float studio;
uniform sampler2D badge;
out vec4 frag;
float sat(float a){return clamp(a,0.,1.);}
float box(vec3 n, vec3 axis, float power){
  return pow(sat(dot(n,normalize(axis))),power);
}
void main() {
  vec3 v=normalize(vec3(0,0,5.715)-pos);
  vec3 n=normalize(norm);
  n=dot(n,v)<0.?-n:n;
  vec3 modelNormal=normalize(axis);
  vec3 refl=reflect(-v,n);
  float f=pow(max(0.,1.-dot(n,v)),3.1);
  int kind=int(finish.a+.5);
  vec3 base=finish.rgb;
  float metal=float(kind==2);
  float nylon=float(kind==1);
  float foil=float(kind==6);
  if(kind==5){
    vec4 ink=texture(badge,uv);
    if(ink.a<.12)discard;
    base=ink.rgb;
  }
  vec3 sky=mix(vec3(.395,.515,.94),vec3(.765,.825,.935),studio);
  vec3 l=normalize(vec3(-.52,.83,.47));
  float diffuse=sat((dot(n,l)+.13)/1.13);
  float key=pow(diffuse,1.4);
  vec3 right=normalize(vec3(.85,.58,.12));
  float fill=sat(dot(n,right));
  float amb=clamp(.38+.61*n.y+.13*n.z,.06,1.);
  vec3 light=.49*sky+vec3(.32,.34,.37)*amb+.44*vec3(1,.955,.92)*key;
  light+=fill*vec3(.14,.13,.13);
  light+=mix(vec3(.005,.014,.064),vec3(.031,.036,.07),studio);
  // Backlit surfaces, cool floor bounce and a narrow white softbox.
  vec3 reflected=vec3(.33,.42,.67)*box(refl,vec3(1,-.03,-.34),13.);
  reflected+=vec3(.35,.45,.82)*box(refl,vec3(-1,.22,-.46),26.);
  reflected+=vec3(.39,.48,.82)*smoothstep(.75,1.,-refl.y);
  reflected+=vec3(1.)*(.13+.82*metal)*box(refl,vec3(-.68,.56,.62),24.);
  reflected+=vec3(.88,.93,1.)*(.1+.76*metal)*box(refl,vec3(.32,.92,-.36),16.);
  reflected+=vec3(.75,.85,1.)*(.35+.66*metal)*exp(-abs(refl.y-.16)*63.)*smoothstep(.25,1.,abs(refl.x));
  reflected+=vec3(.84,.92,1.)*.36*exp(-abs(refl.y+.52)*51.)*smoothstep(.4,1.,-refl.z);
  vec3 paint=base*light;
  paint*=1.-.43*metal;
  paint+=reflected*(.28+.88*metal+.08*nylon);
  paint+=f*mix(vec3(.42,.59,.94),vec3(.35,.4,.54),studio)*(.78+.12*metal);
  paint+=.78*box(n,vec3(.87,.14,-.5),9.)*vec3(.48,.68,1.);
  paint+=.56*box(n,vec3(-.94,.19,-.3),16.)*vec3(.58,.79,1.);
  paint+=.16*box(refl,l,48.)+vec3(.33,.45,.67)*box(refl,right,63.);
  vec2 pivot=abs(local.xz)-vec2(.668,.57);
  float motorAO=smoothstep(.091,.167,length(pivot));
  float neckAO=smoothstep(.07,.135,length(local.xz-vec2(0.,-.169)));
  float hullAO=smoothstep(.293,.435,length(local.xz*vec2(1.,.87)));
  if(local.y<.061) paint*=mix(.62,1.,motorAO);
  if(local.y<.14) paint*=mix(.52,1.,neckAO);
  if(local.y<-.135)paint*=mix(.73,1.,hullAO);
  if(abs(local.y+.02)<.02)paint*=.87+.13*smoothstep(0.,.016,abs(local.y+.02));
  vec3 toLight=vec3(0,-.328,0)-local;
  float lamp=sat(dot(normalize(toLight),modelNormal))*.7+.3;
  float dist2=dot(toLight,toLight);
  float below=1.-smoothstep(-.18,.015,local.y);
  paint+=below*(.019/(.03+dist2))*(1.48-studio*.58)*lamp*(led+.14);
  vec3 over=max(paint-vec3(.71),vec3(0.));
  paint=min(paint,vec3(.71))+.29*(vec3(1.)-exp(-over*3.48));
  float status=exp(-26.*length((local-vec3(0,-.065,.38))*vec3(.34,1.,1.)));
  paint+=vec3(.08,.69,.52)*status*.61;
  if(kind==3)paint=vec3(.6,1.15,1.);
  if(kind==4)paint=mix(led*.94,vec3(1.08),.87*pow(sat(dot(n,v)),1.4));
  if(kind==6)paint=mix(paint,base*(.59+.42*key),.39);
  frag=vec4(min(paint,vec3(1.)),1.);
}`;
const ribbonVert=`#version 300 es
precision highp float;
uniform float phase;
uniform vec2 mouse;
uniform float width;
out float intensity;
out float blur;
out float white;
void main(){
 float col=float(gl_VertexID%96);
 float band=floor(float(gl_VertexID)/96.);
 float group=floor(band/9.);
 float v=mod(band,9.)/8.;
 float u=col/95.;
 float t=u*6.7-phase*.28;
 float x=u*1.28-.14;
 float y=.148+.083*cos(t*1.28+2.6*v-phase*.08)+.092*(v-.5)-.075*x;
 float z=.6+.32*cos(t*1.5+v);
 if(group>.5) {
   y=.73-.12*cos(6.*x+v*1.12+phase*.24)+.13*(v-.55)+.039*cos(8.*x+v*3.);
   z=.46+.49*sin(t-v*3.);
 }
 if(group>1.5){
   y=.85+.14*sin(t+v*1.3+.7*phase)+.07*v;
   z=.86+.14*cos(t*1.26+v*3.);
 }
 float spread=.82+.23*z;
 x=(x-.5)*spread+.5+.07*mouse.x*(.8-z);
 y+=.034*mouse.y*(1.-z);
 gl_Position=vec4(2.*x-1.,1.-2.*y,0.,1.);
 float peak=pow(.5+.5*cos(6.*t-phase*2.8-v+group*2.),12.);
 float base=.41+.28*cos(t*2.+v*3.1)+.34*peak;
 float bokeh=smoothstep(.64,1.,z);
 float edge=smoothstep(.265,.518,abs(x-.5));
 float near=group>1.5?1.:0.;
 float far=group<.5?1.:0.;
 float falloff=mix(.20,1.,edge);
 intensity=(base+.20-.26*near)*falloff*(.42+.58*pow(1.-v,2.))*(1.-.55*near);
 blur=bokeh*.8+.14;
 white=peak;
 float size=(.010+.012*base+.013*bokeh+.022*near+.003*z)*width;
 gl_PointSize=max(1.,size);
}`;
const ribbonFrag=`#version 300 es
precision highp float;
in float intensity;
in float blur;
in float white;
out vec4 frag;
void main(){
 float r=length(gl_PointCoord-.5)*2.;
 float ring=exp(-r*r*6.);
 float core=1.-smoothstep(.085,.21+blur*.09,r);
 float defocus=1.-smoothstep(.13,.44,r);
 vec3 blue=mix(vec3(.07,.29,1.),vec3(.04,.49,1.),white);
 vec3 col=blue*(.66*ring+defocus*.38)+vec3(.8,.94,1.)*core*(1.-blur*.85);
 frag=vec4(col*intensity,max(0.,col.b*intensity*.83));
}`;
const lightVertex=`#version 300 es
precision highp float;
out vec2 point;
uniform vec2 scale;
uniform vec3 center;
uniform float diameter;
void main(){
  vec2 quad=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
  point=quad;
  gl_Position=vec4((center.xy+quad*diameter)*scale,0.,1.-center.z*.175);
}`;
const lightPixel=`#version 300 es
precision highp float;
in vec2 point;
uniform vec3 tint;
uniform float intensity;
out vec4 frag;
void main(){
 float d=length(point);
 float power=max(0.,.46*exp(-d*3.65)+.64*exp(-d*d*12.)-.012);
 float stripe=exp(-abs(point.y)*144.)*max(0.,1.-abs(point.x));
 frag=vec4(tint,(power+.17*stripe)*intensity);
}`;
function program(gl,vs,fs) {
 const p=gl.createProgram();
 for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]) {
   const shader=gl.createShader(type);
   gl.shaderSource(shader,source);
   gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(p,shader);gl.deleteShader(shader);
 }
 gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
 return p;
}
const {sin,cos,min,max,abs}=Math;
export function rotation(yaw,elevation,roll) {
 const s=sin(yaw),c=cos(yaw),t=sin(elevation),u=cos(elevation),h=sin(roll),k=cos(roll);
 return [k*c-h*t*s,h*c+k*t*s,-u*s, -h*u,k*u,t,k*s+h*t*c,h*s-k*t*c,u*c];
}
function product(m,[x,y,z]) {
 return [x*m[0]+y*m[3]+z*m[6],x*m[1]+y*m[4]+z*m[7],x*m[2]+y*m[5]+z*m[8]];
}
let geometry;
export function aircraft(canvas,{studio=false,ribbons=!studio,refresh=()=>{},ink=null}={}) {
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,powerPreference:'low-power',preserveDrawingBuffer:true});
 if (!gl)throw Error('WebGL 2 unavailable');
 let active=true;
 const solid=program(gl,vertex,fragment),light=program(gl,lightVertex,lightPixel);
 const ribbon=ribbons?program(gl,ribbonVert,ribbonFrag):null;
 const uniforms=(p,str)=>Object.fromEntries(str.split(' ').map(k=>[k,gl.getUniformLocation(p,k)]));
 const s=uniforms(solid,'view scale spin led studio badge'),g=uniforms(light,'scale center tint diameter intensity');
 const wave=ribbon?uniforms(ribbon,'width phase mouse'):null;
 geometry??=sculpt();
 const {points,triangles}=geometry;
 const vao=gl.createVertexArray();
 const vbo=gl.createBuffer(),ibo=gl.createBuffer();
 gl.bindVertexArray(vao);
 gl.bindBuffer(gl.ARRAY_BUFFER,vbo);
 gl.bufferData(gl.ARRAY_BUFFER,points,gl.STATIC_DRAW);
 let offset=0;
 [3,3,4,3,2].forEach((size,k)=>{
   gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,size,gl.FLOAT,false,60,offset);
   offset+=size*4;
 });
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,triangles,gl.STATIC_DRAW);
 const brand=gl.createTexture();
 gl.bindTexture(gl.TEXTURE_2D,brand);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const mark=ink||new Image();
 const stamp=()=>{
   if(!active)return;
   gl.bindTexture(gl.TEXTURE_2D,brand);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mark);
   gl.generateMipmap(gl.TEXTURE_2D);refresh();
 };
 if(ink)stamp();
 else {
   mark.onload=stamp;
   mark.src=new URL('../brands/nmd.svg',import.meta.url).href;
 }
 function draw(state={}) {
   if(!active||gl.isContextLost())return;
   const {yaw=-.36,pitch=.324,roll=-.067,spin=0,zoom=1,led=[.16,.37,1],time=0}=state;
   const aspect=canvas.width/canvas.height;
   const view=rotation(yaw,pitch,roll);
   const fitY=.84+.46*abs(sin(pitch))+.17*abs(sin(roll));
   const extent=min(.721,1.045/(fitY*aspect))*zoom;
   const size=[extent,extent*aspect];
   gl.viewport(0,0,canvas.width,canvas.height);
   gl.clearColor(0,0,0,0);
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   if(ribbon&&!state.plain){
     gl.useProgram(ribbon);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);
     gl.blendFunc(gl.ONE,gl.ONE);
     gl.uniform1f(wave.width,Math.min(canvas.width,canvas.height*1.65));
     gl.uniform1f(wave.phase,time);gl.uniform2f(wave.mouse,sin(yaw),sin(pitch));
     gl.bindVertexArray(null);gl.drawArrays(gl.POINTS,0,96*27);
   }
   gl.enable(gl.DEPTH_TEST);
   gl.disable(gl.BLEND);
   gl.useProgram(solid);
   gl.bindVertexArray(vao);
   gl.uniformMatrix3fv(s.view,false,view);gl.uniform2fv(s.scale,size);
   gl.uniform1f(s.spin,spin);gl.uniform3fv(s.led,led);gl.uniform1f(s.studio,studio?1:0);
   gl.uniform1i(s.badge,0);
   gl.drawElements(gl.TRIANGLES,triangles.length,gl.UNSIGNED_INT,0);
   gl.bindVertexArray(null);
   gl.enable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
   gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
   gl.useProgram(light);gl.uniform2fv(g.scale,size);
   function glow(pos,c,r,a){
     if(a<.002)return;
     gl.uniform3fv(g.center,product(view,pos));gl.uniform3fv(g.tint,c);
     gl.uniform1f(g.diameter,r);gl.uniform1f(g.intensity,a);
     gl.drawArrays(gl.TRIANGLES,0,3);
   }
   const below=max(0,min(1,(.85-pitch)*2))*(studio?.36:.92);
   glow([0,-.197,0],led,.59,below*.67);
   glow([0,-.197,0],led,.32,below*.32);
   const front=Math.min(1,max(0,view[8]*2));
   for(let i=0;i<4;i++)glow([.044*(i-1.5),.065,.38],[.08,1,.93],.069,front*.46);
   gl.disable(gl.BLEND);
 }
 return {draw,dispose(){
   if(!active)return;
   active=false;if(!ink)mark.onload=null;
   gl.deleteTexture(brand);gl.deleteBuffer(vbo);gl.deleteBuffer(ibo);gl.deleteVertexArray(vao);
   gl.deleteProgram(solid);gl.deleteProgram(light);if(ribbon)gl.deleteProgram(ribbon);
 }};
}
