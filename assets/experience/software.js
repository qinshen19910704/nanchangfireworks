// Rendering path for browsers with WebGL disabled. Project the same mesh, including
// the label UVs, with a small depth buffer. Keep image transfers local to the canvas.
import {rotation} from './air.js';
import {sculpt} from './sculpt.js';
import {directions,palettes} from './bloom.js';
const {sin,cos,abs,sqrt,min,max,floor,ceil,exp}=Math;
const sat=x=>min(1,max(0,x));
const rgb=(r,g,b,a)=>'rgba('+[floor(r*255),floor(g*255),floor(b*255),a].join(',')+')';
function flare(ctx,x,y,rad,col,alpha){
 const g=ctx.createRadialGradient(x,y,0,x,y,rad);
 g.addColorStop(0,rgb(...col,alpha));
 g.addColorStop(.33,rgb(...col,alpha*.39));
 g.addColorStop(1,rgb(...col,0));
 ctx.fillStyle=g;ctx.fillRect(x-rad,y-rad,rad*2,rad*2);
}
let geometry;
export function aircraft(canvas,{studio=false,refresh=()=>{},ink=null}={}){
 const ctx=canvas.getContext('2d');
 if(!ctx)throw Error('2D rendering unavailable');
 geometry??=sculpt();
 const {points:v,triangles:indices}=geometry;
 const n=v.length/15,stride=8,projected=new Float32Array(n*stride);
 const map=ink||new Image();
 let label=null,rgba,depth;
 const stamp=()=>{
   const c=document.createElement('canvas');
   c.width=716;c.height=138;
   const g=c.getContext('2d');
   g.drawImage(map,0,0,716,138);
   label=g.getImageData(0,0,716,138).data;
   refresh();
 };
 if(ink)stamp();
 else {map.onload=stamp;map.src=new URL('../brands/nmd.svg',import.meta.url).href}
 function draw({yaw,pitch,roll,spin,zoom,led,time}){
   const W=canvas.width,H=canvas.height;
   if(!rgba||rgba.width!==W||rgba.height!==H){
     rgba=ctx.createImageData(W,H);depth=new Float32Array(W*H);
   }
   const pixels=rgba.data;
   depth.fill(-100);pixels.fill(0);
   const m=rotation(yaw,pitch,roll),vtx=projected;
   const scale=.5*min(.721*W,1.045*H/(.84+.46*abs(sin(pitch))+.17*abs(sin(roll))))*zoom;
   const cs=cos(spin),ss=sin(spin);
   for(let k=0,j=0;k<v.length;k+=15,j+=stride){
     let x=v[k],y=v[k+1]+.13,z=v[k+2],u=v[k+3],t=v[k+4],w=v[k+5];
     const tag=v[k+9],turn=v[k+12];
     if(turn){
       const ox=x-v[k+10],oz=z-v[k+11],temp=u;
       x=v[k+10]+cs*ox-ss*turn*oz;z=v[k+11]+cs*oz+ss*turn*ox;
       u=cs*temp-ss*turn*w;w=cs*w+ss*turn*temp;
     }
     const px=x*m[0]+y*m[3]+z*m[6],py=x*m[1]+y*m[4]+z*m[7],pz=x*m[2]+y*m[5]+z*m[8];
     const d=1-.175*pz;
     vtx[j]=W*.5+px*scale/d;vtx[j+1]=H*.5-py*scale/d;vtx[j+2]=pz/d;
     const facing=u*m[2]+t*m[5]+w*m[8];
     const flip=facing<0?-1:1;
     const nx=(u*m[0]+t*m[3]+w*m[6])*flip,ny=(u*m[1]+t*m[4]+w*m[7])*flip,nz=abs(facing);
     const key=sat((-.47*nx+.77*ny+.44*nz+.13)/1.13);
     const rim=(1-nz)**3;
     const shiny=tag===2;
     const bounce=max(0,-.35*nx+.28*ny+.88*nz)**22;
     const edge=max(0,.88*nx+.45*ny+.12*nz)**11;
     const l=(.34+.20*ny+.45*key+(studio?.15:0))*(shiny?.6:1);
     const spec=(.295+.56*shiny)*bounce+.39*edge+rim*(studio?.18:.42);
     const glow=y<.13?(1-sat((y+.07)*5))*.013/(.03+x*x+z*z+(y+.198)**2):0;
     let r=v[k+6]*l+spec+led[0]*glow;
     let g=v[k+7]*(l+.057)+1.11*spec+led[1]*glow;
     let b=v[k+8]*(l+(studio?.108:.246))+1.38*spec+led[2]*glow;
     if(tag===3){r=.36;g=1;b=.95}
     if(tag===4){
       const mist=.88*nz*nz;
       r=mist+(1-mist)*led[0];g=mist+(1-mist)*led[1];b=mist+(1-mist)*led[2];
     }
     vtx[j+3]=sat(r)*255;vtx[j+4]=sat(g)*255;vtx[j+5]=sat(b)*255;
     vtx[j+6]=v[k+13]*715;vtx[j+7]=v[k+14]*137;
   }
   for(let i=0;i<indices.length;i+=3){
     const a=indices[i]*stride,b=indices[i+1]*stride,c=indices[i+2]*stride;
     const ax=vtx[a],ay=vtx[a+1],bx=vtx[b],by=vtx[b+1],cx=vtx[c],cy=vtx[c+1];
     const x0=max(0,ceil(min(ax,bx,cx))),x1=min(W-1,floor(max(ax,bx,cx)));
     const y0=max(0,ceil(min(ay,by,cy))),y1=min(H-1,floor(max(ay,by,cy)));
     if(x0>x1||y0>y1)continue;
     const area=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
     if(abs(area)<.0001)continue;
     const isLabel=v[indices[i]*15+9]===5;
     if(isLabel&&!label)continue;
     const du=(cy-ay)/area,dv=(ay-by)/area,uy=(ax-cx)/area,vy=(bx-ax)/area;
     for(let y=y0;y<=y1;y++){
       let u=du*(x0-ax)+uy*(y-ay),v0=dv*(x0-ax)+vy*(y-ay);
       for(let x=x0;x<=x1;x++,u+=du,v0+=dv){
         const f=1-u-v0;
         if(f<0||u<0||v0<0)continue;
         const z=f*vtx[a+2]+u*vtx[b+2]+v0*vtx[c+2],p=y*W+x;
         if(depth[p]>=z)continue;
         let at=p*4;
         if(isLabel){
           const mx=floor(f*vtx[a+6]+u*vtx[b+6]+v0*vtx[c+6]);
           const my=floor(f*vtx[a+7]+u*vtx[b+7]+v0*vtx[c+7]);
           const src=(my*716+mx)*4;
           if(label[src+3]<90)continue;
           pixels[at]=label[src];pixels[at+1]=label[src+1];pixels[at+2]=label[src+2];
         }else {
           pixels[at]=f*vtx[a+3]+u*vtx[b+3]+v0*vtx[c+3];
           pixels[at+1]=f*vtx[a+4]+u*vtx[b+4]+v0*vtx[c+4];
           pixels[at+2]=f*vtx[a+5]+u*vtx[b+5]+v0*vtx[c+5];
         }
         pixels[at+3]=255;depth[p]=z;
       }
     }
   }
   ctx.putImageData(rgba,0,0);
   ctx.globalCompositeOperation='lighter';
   if(pitch<.85){
     const s=.197*scale/(1+.175*.197*m[5]);
     flare(ctx,.5*W-s*m[3],.5*H+s*m[4],s*2.6,led,studio?.35:.63);
   }
   if(!studio){
     ctx.globalCompositeOperation='destination-over';
     for(let i=0;i<90;i++)for(let j=0;j<16;j++){
       const a=i/89,d=j/16,ty=a*8+d*3+time*.26;
       const x=a*W,y=H*((j>7?.76:.13)+.079*sin(ty)+.06*(d-.5));
       const r=max(.6,(.0021+.0018*cos(a*13+d))*min(W,H));
       ctx.fillStyle=rgb(.3,.6,1,.11+.11*sin(d*13+ty));
       ctx.beginPath();ctx.arc(x,y,r,0,6.2832);ctx.fill();
     }
   }
   ctx.globalCompositeOperation='source-over';
 }
 return {draw,dispose(){if(!ink)map.onload=null;rgba=depth=label=null}};
}

export function bloom(canvas){
 const ctx=canvas.getContext('2d');
 if(!ctx)throw Error('2D rendering unavailable');
 const points=directions(408);
 function draw({yaw,pitch,progress,time,scene,zoom}){
   const w=canvas.width,h=canvas.height,m=rotation(yaw,pitch,0);
   const unit=min(w,h)*.5,f=unit*zoom,ox=w/2,oy=h/2-.065*progress*f;
   ctx.clearRect(0,0,w,h);
   const pal=palettes[scene],tone=i=>pal.slice(i*3,i*3+3),warm=tone(0);
   ctx.globalCompositeOperation='lighter';
   const intensity=sat((.94-progress)*2);
   flare(ctx,ox,oy,unit,warm,intensity*.55);
   flare(ctx,ox,oy,unit*.13,[1,.9,.75],intensity);
   ctx.lineCap='round';
   for(let i=0;i<points.length;i+=8){
     let a=points[i],b=points[i+1],c=points[i+2];
     const o=points[i+3],q=points[i+4],z=points[i+5],j=points[i+6];
     const phase=progress*(scene===2?1:.85+.29*j);
     const light=sat((.76+.26*q-phase)*2.4)*sat(progress*24);
     if(light<.01)continue;
     let bias=.84+.23*q,fall;
     const band=floor(o*3);
     if(scene===0){bias*=o>.677?.42+points[i+7]*.3:1;b=.77*b+.18;a*=1.03;c*=1.03;fall=1.6+.38*j}
     else if(scene===1){bias*=o>.677?.51:.95;b=b*.95+.044;fall=.64}
     else{
       const ang=6.2831853*(o*3-band),k=band*2.094+phase*.49;
       const vx=cos(ang),vy=.56*sin(ang);
       a=cos(k)*vx-sin(k)*vy;b=sin(k)*vx+cos(k)*vy;c=.83*sin(ang);bias=1-.125*band;fall=.32;
     }
     const start=max(0,phase-(scene===0?.585:scene===1?.39:.115)*(.88+.23*z));
     const shade=scene===2?tone(band):tone(o>.67?2:q<.43?1:0);
     let px,py;
     ctx.strokeStyle=rgb(...shade,(scene===2?.22:.6)*light);
     ctx.lineWidth=max(.6,unit*.0045*(.45+j));ctx.beginPath();
     for(let k=0;k<=17;k++){
       const t=start+(phase-start)*k/17;
       const spread=bias*(1-exp(-6.17*t));
       const x=a*spread+.2*(z-.5)*t,y=b*spread-fall*t*t*(.83+.34*q),d=c*spread;
       const scale=f/(1-.241*(m[2]*x+m[5]*y+m[8]*d));
       px=ox+scale*(x*m[0]+y*m[3]+d*m[6]);
       py=oy-scale*(x*m[1]+y*m[4]+d*m[7]);
       ctx.lineTo(px,py);
     }
     ctx.stroke();
     const glow=light*(.69+.31*sin(time*7.6+31*z));
     flare(ctx,px,py,max(4,unit*.047),shade,.47*glow);
     ctx.fillStyle=rgb(1,.94,.86,glow);ctx.fillRect(px-.85,py-.85,1.7,1.7);
   }
   ctx.globalCompositeOperation='source-over';
 }
 return {draw,dispose(){}};
}
