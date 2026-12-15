// All formations share one set of light identities. Coordinates are in
// world space. A joint, a phase along the joint and a colour travel with each LED.
const {sin,cos,PI,hypot,abs,min,max,sqrt,pow}=Math;
const TAU=2*PI;
const sat=x=>x<0?0:x>1?1:x;
const blend=(a,b,t)=>a+t*(b-a);
const mix=(a,b,t)=>[blend(a[0],b[0],t),blend(a[1],b[1],t),blend(a[2],b[2],t)];
const ramp=(colors,u)=>{
  const f=sat(u)*(colors.length-1),i=Math.min(Math.floor(f),colors.length-2);
  return mix(colors[i],colors[i+1],f-i);
};
const glacial=[.28,.94,1],ivory=[1,.93,.71],flame=[1,.22,.055],gold=[1,.62,.13],sun=[1,.83,.27],
  turquoise=[.014,.97,.9],azure=[.025,.42,1],violet=[.38,.16,1],iris=[.73,.18,1],rose=[1,.07,.37],
  snow=[.69,.94,1],blue=[.04,.14,1],mint=[.20,1,.66];
function random(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}
function bez(p,t){
  const a=1-t,b=a*a*a,c=3*a*a*t,d=3*a*t*t,e=t*t*t;
  return [b*p[0]+c*p[2]+d*p[4]+e*p[6],b*p[1]+c*p[3]+d*p[5]+e*p[7]];
}
// Arc-length sampling keeps the rows legible along the tips of the feathers.
function ribbon(p,step,point,skip=0){
  let d=[0],prev=[p[0],p[1]];
  for(let j=1;j<=44;j++){
    const q=bez(p,j/44);
    d.push(d[j-1]+hypot(q[0]-prev[0],q[1]-prev[1]));prev=q;
  }
  const length=d[44],n=max(2,Math.round(length/step));
  let j=1;
  for(let k=skip;k<=n;k++){
    const pos=length*k/n;
    while(j<44&&d[j]<pos)j++;
    const t=(j-1+(pos-d[j-1])/(d[j]-d[j-1]||1))/44;
    const [x,y]=bez(p,t),q=bez(p,t+.004);
    const a=Math.atan2(q[1]-y,q[0]-x);
    point(x,y,k/n,-sin(a),cos(a));
  }
}
function phoenix(){
  const pts=[];
  function dot(x,y,z,c,size=1,joint=0,t=0){
    pts.push([x-500,y-289,z,...c,size,joint,t]);
  }
  // Ribbon train. Each plume has an independent torsion wave in depth.
  const train=[
    [467,366,375,396,268,336,131,426, 8,[azure,turquoise,glacial]],
    [496,366,371,496,171,307,53,534, 15,[violet,rose,flame,sun]],
    [493,375,388,502,202,403,141,572, 18,[azure,turquoise,azure,glacial]],
    [500,386,465,483,267,462,254,617, 12,[iris,rose,gold,ivory]],
    [509,369,529,499,387,502,411,634, 11,[flame,gold,sun,ivory]],
    [498,369,532,478,610,453,619,580, 13,[violet,rose,gold]],
    [515,363,610,452,706,378,800,499, 9,[azure,turquoise,snow]],
    [484,367,422,597,192,461,100,636, 8,[iris,azure,turquoise]],
    [511,351,617,428,760,317,891,429, 5,[iris,rose,gold]]
  ];
  train.forEach((p,n)=>{
    const width=p[8],colors=p[9];
    ribbon(p,7.1,(x,y,t,nx,ny)=>{
      let z=-53-145*t+39*sin(t*4+n*2);
      let w=width*(.12+.47*sin(t*PI)+.89*pow(max(0,sin((t-.73)*PI/.27)),2));
      let c=ramp(colors,t);
      dot(x+nx*w,y+ny*w,z,c,1,3,t);
      if(n!==8&&t<.984)dot(x-nx*w,y-ny*w,z+7,mix(c,colors[0],.2),.81,3,t);
      if(t>.80&&t<.944&&n!==8)dot(x,y,z+9,mix(c,ivory,.31),1.2,3,t);
    });
  });
  // The two wings have independently articulated shoulders and primaries.
  for(const side of [-1,1]){
    function wing(x,y,z,c,size=1){
      const span=sat((500-x-38)/437);
      dot(500+side*(500-x),y+side*span*(15+span*9),z+side*span*61,c,size,side,span);
    }
    // Primary vanes. The ends curl back from the common leading edge.
    const flights=[
     [318,165,203,91,126,137,11,22, 13],
     [315,181,192,117,122,156,19,79, 15],
     [318,197,197,137,126,198,38,132, 18],
     [320,211,206,160,129,243,57,184, 18],
     [329,222,221,183,166,276,79,232, 17],
     [340,231,241,208,210,315,103,277, 17],
     [353,239,274,228,246,337,141,313, 15],
     [364,252,300,244,267,368,186,340, 14],
     [380,267,330,258,299,381,231,356, 13],
     [395,277,359,278,336,382,281,367, 11],
     [412,298,390,304,371,389,334,368, 10],
     [428,307,414,324,406,375,384,364, 8]
    ];
    flights.forEach((p,i)=>{
      const v=i/(flights.length-1);
      ribbon(p,6.15,(x,y,t,nx,ny)=>{
        const z=32-80*t-89*v*t-24*sin(PI*t);
        const width=p[8]*pow(max(0,sin(PI*t)),.81)*(.42+.90*t);
        const c=ramp([blue,azure,turquoise,glacial],t*.96-.25*v+.03);
        wing(x+nx*width,y+ny*width,z,c,1.02);
        if(t>.054&&t<.94)wing(x-nx*width,y-ny*width,z-4,mix(c,violet,.25+.38*v),.88);
        if(t>.22&&t<.88&&width>9)wing(x,y,z+5,mix(azure,c,.37),.68);
        if(t>.968)wing(x,y,z,mix(c,snow,.43),1.15);
      });
    });
    // Raised shoulder ridges and shorter coverts.
    for(let i=0;i<9;i++){
      const v=i/8;
      const a=bez([248,133,333,135,403,236,470,297],v);
      const b=bez([150,102,312,151,321,312,393,349],v);
      const c=ramp([gold,flame,rose,iris,violet],v);
      ribbon([a[0],a[1],a[0]-32+v*12,a[1]-17,b[0]+47-v*27,b[1]-16*v,b[0],b[1]],6.8,(x,y,t,nx,ny)=>{
        const w=9*sin(PI*t);
        wing(x+nx*w,y+ny*w,55-40*t,mix(c,sun,.48*t),1);
        if(t>.15&&t<.94)wing(x-nx*w,y-ny*w,54-40*t,mix(c,violet,.39),.77);
      });
    }
    for(let j=0;j<3;j++){
      const p=[[467,284,303,66,236,162,65,30],[452,298,329,114,255,137,185,111],[455,316,363,222,387,255,320,202]][j];
      ribbon(p,6.1,(x,y,t)=>wing(x,y,81-j*8,ramp(j===1?[flame,sun,ivory]:[gold,flame,gold,ivory],t),j===0?1.16:.96));
    }
    ribbon([482,340,443,331,440,377,367,391],7,(x,y,t)=>wing(x,y,40-t*18,mix(rose,sun,t),.85));
  }
  // Breast, neck, cheek, beak and swept-back crest.
  function strand(p,colors,step=5.5,size=1,z=106,joint=2){
    ribbon(p,step,(x,y,t)=>dot(x,y,z+15*sin(t*PI),ramp(colors,t),size,joint,t));
  }
  for(let n=0;n<8;n++){
    const u=n/7;
    strand([469+u*60,265+u*9,425+u*130,339,487+u*48,387-u*8,471+u*27,405-u*9],
      n===0||n===7?[ivory,gold,flame]:[gold,flame,rose,iris],7.2,n%2?.76:1.07,54+38*sin(PI*u),0);
  }
  strand([452,313,461,245,511,254,516,201],[gold,ivory,gold],5.6,1.2);
  strand([535,202,569,242,537,282,539,318],[sun,ivory,gold,flame],5.3,1.2);
  for(let n=0;n<4;n++){
    strand([523+n*6,214,538+n*7,257,464+n*26,254,467+n*20,305+n*6],
      [flame,gold,flame,rose],6.4,.94,115+n);
  }
  strand([509,213,504,175,540,168,565,194],[gold,ivory,sun],4.5,1.16,120);
  strand([516,196,537,177,547,194,562,195],[gold,flame,gold],5.3,1,119);
  strand([512,211,529,225,549,215,561,201],[flame,gold,ivory],5.1,1,120);
  strand([561,193,577,194,581,202,579,211],[ivory,gold,flame],4,.94,121);
  strand([558,204,563,200,571,201,575,205],[gold,sun],4,.85,120);
  dot(543,198,118,glacial,1.65,2);
  dot(540,198,118,snow,.98,2);
  [[534,179,511,170,471,210,425,116],[518,186,477,169,425,199,394,143],
   [520,182,513,148,473,162,460,116],[509,195,454,191,437,215,397,180],
   [517,208,473,210,468,248,418,228],[513,204,467,199,462,227,398,194]].forEach((p,n)=>{
    strand(p,[ivory,gold,flame,n%2?rose:gold],6,.97,75+n*2);
  });
  return pts;
}

// A two-stage downstroke followed by a slower, folding recovery.
function birdFlight(t){
  const beat=t*1.99-.11,down=sin(beat),after=sin(beat-.83);
  const heave=18*sin(beat-.95)-13*sin(t*.73);
  const sail=sin(t*1.08),nod=cos(beat);
  return (p,o)=>{
    let [x,y,z,r,g,b,size,joint,u]=p;
    let luma=0;
    if(joint===1||joint===-1){
      const s=joint,a=abs(x)-38,fore=u*after;
      const swing=.155*down+.105*fore+.115+.042*s*sail;
      const flex=.412*nod+.273*fore+.071*s;
      const cs=cos(swing),sn=sin(swing);
      const span=a*cos(flex)+z*sin(flex);
      z=z*cos(flex)-a*sin(flex);
      x=s*(38+span*cs-y*sn);
      y=span*sn+y*cs+18*fore-31*u*max(0,down);
      luma=max(0,cos(beat*2-9*u-1.2))**6;
    }else if(joint===3){
      const f=u*.78+sat((y-80)/300)*.47;
      x+=f*(43*sin(1.67*t-3*u)+15*down);
      y+=f*(27*sin(beat-2.9*u)+11*sail+37*max(0,down));
      z+=f*111*cos(1.6*t-4*u);
      luma=max(0,cos(t*3.9-8*u))**6;
    }else if(joint===2){
      const f=sat((28-y)/110);
      x+=f*(6*nod-6*sail-11*u*sin(beat-.5));
      y+=f*(10*sin(beat+.6)+6*sail+8*u*nod);
      z+=f*23*sail;
    }
    o[0]=x;o[1]=y+heave;o[2]=z;
    o[3]=r+.43*luma;o[4]=g+.36*luma;o[5]=b+.38*luma;o[6]=size*(1+.22*luma);
  };
}
function arrange(pts,count){
  // Stratified resampling and local ordering keep neighbouring lights
  // on similar trajectories even when the silhouette changes completely.
  pts.sort((a,b)=>a[0]-b[0]);
  const a=[];
  for(let j=0;j<count;j+=74){
    const part=[];
    for(let i=j;i<min(count,j+74);i++)part.push(pts[Math.floor(i*pts.length/count)]);
    a.push(...part.sort((p,q)=>p[1]-q[1]));
  }
  return a;
}
export function flock(){
  const bird=phoenix(),whale=blueWhale();
  const count=min(bird.length,whale.length);
  const all=[arrange(bird,count),arrange(whale,count),arrange(saturn(count),count)];
  const randomize=random(108);
  const noise=Float32Array.from({length:count*4},randomize);
  const a=new Float32Array(7),b=new Float32Array(7);
  function draw(screen,t,cx,cy,scale,angle=0,pitch=0,scene=0,next=0,morph=0){
    const {dot,line}=screen;
    const poses=[birdFlight(t),swim(t),orbit(t),write(t)];
    const pose=poses[scene],other=poses[next];
    const yaw=angle+.119*sin(.84*t)-.036;
    const tilt=pitch+.045*cos(t*.78);
    const sy=sin(yaw),cyaw=cos(yaw),st=sin(tilt),ct=cos(tilt);
    const roll=.042*sin(.98*t-.56),cr=cos(roll),sr=sin(roll);
    const typeMix=blend(scene===3?1:0,next===3?1:0,morph);
    const radius=max(2.48,8.0*scale**.87*(1-.176*typeMix));
    for(let i=0;i<count;i++){
      const k=i*4,h=noise[k],v=noise[k+1],wave=noise[k+2],j=noise[k+3];
      const p=all[scene][i];
      pose(p,a);
      let tail=0;
      if(scene!==next&&morph>0){
        const u=sat(morph*1.32-.32*h);
        const s=u*u*(3-2*u),arc=sin(s*PI);
        other(all[next][i],b);
        for(let q=0;q<7;q++)a[q]+=(b[q]-a[q])*s;
        a[0]+=arc*(105*cos(TAU*v)+85*(wave-.5));
        a[1]+=arc*(89*sin(TAU*v)-45);
        a[2]+=arc*(310*(j-.5));
        tail=arc;
      }
      const x=a[0],y=a[1],z=a[2];
      const xx=x*cyaw+z*sy,zz=z*cyaw-x*sy,yy=y*ct-zz*st,depth=zz*ct+y*st;
      const distance=1690/(1690-depth);
      const size=scale*distance;
      const x2=cx+(xx*cr-yy*sr)*size;
      const y2=cy+(yy*cr+xx*sr)*size;
      const twinkle=max(0,sin(v*TAU+t*(3.2+3.5*j)))**12;
      const light=(.87+.24*h+.62*twinkle)*a[6]*distance;
      const r=a[3]+.27*twinkle,g=a[4]+.23*twinkle,bl=a[5]+.25*twinkle;
      const rad=radius*distance*(.85+.19*a[6]);
      dot(x2,y2,rad,r,g,bl,light);
      if(i%4===0)dot(x2,y2,rad*4.2,r,g,bl,light*(.094-.033*typeMix),1);
      if(tail>.02)line(x2-tail*6*size,y2+tail*18*size,tail*6*size,-tail*18*size,max(.95,1.4*scale),r,g,bl,.58*tail);
    }
  }
  return {count,draw,letter(data){all[3]=inscription(data,count)}};
}

function blueWhale(){
  const pts=[],rand=random(661);
  function dot(x,y,z,c,size=1,fin=0,u=0){
    pts.push([x-506,y-304,z,...c,size,fin,u]);
  }
  // Loft a rounded back between the dorsal and ventral profiles.
  const ridge=[66,175,181,78,355,100,522,210, 634,280,752,388,834,347];
  const belly=[66,175,72,300,287,394,522,367, 639,379,766,430,834,364];
  function loft(u,a,size=1){
    const top=bez(u<.5?ridge:ridge.slice(6),u<.5?2*u:2*u-1);
    const bottom=bez(u<.5?belly:belly.slice(6),u<.5?2*u:2*u-1);
    const k=(1-cos(a))*.5;
    const x=blend(top[0],bottom[0],k),y=blend(top[1],bottom[1],k);
    const z=sin(a)*(bottom[1]-top[1])*.53;
    const depth=.5+.5*sin(20*u+3.6*a+3.1*sin(6*u-.73*a));
    const c=ramp([glacial,turquoise,azure,blue,azure,violet,glacial],k+.045*depth);
    dot(x,y,z,c,size*(.9-.23*sin(a)),0,u);
  }
  for(let j=0;j<=24;j++){
    const a=PI*j/24;
    for(let i=1;i<134;i++){
      const u=(i+(j%2)*.53)/134;
      if((u<.048||u>.83)&&j%4)continue;
      if(u>.63&&j%2)continue;
      if(u<.59&&j>11&&j<24)continue;
      loft(u,a,j===0||j===24?1.34:1);
    }
  }
  // Rorqual throat pleats, line of the lower jaw and the eye.
  for(let k=0;k<12;k++){
    const u=k/11;
    const q=[69+36*u,176+78*u,127+122*u,268+118*u,345-22*u,197+151*u,503+42*u,332+33*u];
    ribbon(q,6.85,(x,y,t)=>{
      const col=ramp([snow,glacial,turquoise,azure],u*.42+t*.59);
      dot(x,y,(100+45*cos(u*PI))*sin(t*PI*.96),col,k===0?1.36:1,0,t*.53);
    });
  }
  ribbon([65,173,153,211,320,192,379,233],6,(x,y,t)=>dot(x,y,126*sin(t*PI*.63),mix(snow,turquoise,t),1));
  for(let i=0;i<11;i++)dot(323+12*cos(TAU*i/11),231+8*sin(TAU*i/11),151,mix(azure,glacial,i/11),.84);
  dot(323,231,153,ivory,1.78);
  for(let k=0;k<6;k++){
    ribbon([553,230,625,259,618,254-k*5,652+4*k,254-4*k],7,(x,y,t)=>dot(x,y,-24,mix(azure,turquoise,t),1,0,.6));
  }
  // Each flipper turns about its own mounting point.
  for(let side of [-1,1]){
    for(let j=0;j<=11;j++){
      const u=j/11;
      ribbon([344+u*79,258+u*15,407+u*114,384-u*114,469+u*74,549-u*69,642,543],7.15,(x,y,t)=>{
        const z=79+42*sin(u*PI)+183*t;
        const col=ramp([glacial,azure,blue,azure,turquoise,snow],u);
        dot(x,y,side*z,col,side<0?.41:(j===0||j===11?1.3:.84),side,t);
      });
    }
  }
  // Horizontal tail flukes, viewed at a bank.
  for(let s of [-1,1]){
    for(let j=0;j<=12;j++){
      const u=j/12;
      ribbon([814+32*u,369-8*u,828+s*29+u*70,282+73*u,847+s*128+26*u,311+19*u,834+s*162,218+30*s],6.5,(x,y,t)=>{
        const c=ramp([glacial,turquoise,azure,blue,azure,glacial],u);
        dot(x,y,s*142*t,c,j===0||j===12?1.25:.86,2,t);
      });
    }
  }
  for(let k=0;k<16;k++){
    const radius=3+rand()*12,x=47+rand()*296,y=19+rand()*80;
    for(let i=0;i<8;i++)dot(x+radius*cos(i*PI/4),y+radius*sin(i*PI/4),-32,mix(mint,azure,rand()),rand()*.8+.4,3,rand());
  }
  return pts;
}
function swim(t){
  const wave=t*1.52,breath=sin(t*.86);
  const roll=.165*cos(wave),c=cos(roll),s=sin(roll);
  return (p,o)=>{
    let [x,y,z,r,g,b,size,joint,u]=p;
    const v=sat((x+165)/460);
    if(joint===1||joint===-1){
      const a=.46*sin(wave-.45)+.13,cs=cos(a),sn=sin(a)*joint;
      const yy=y+42,zz=z-91*joint;
      y=-42+yy*cs-zz*sn;z=91*joint+yy*sn+zz*cs;
      x+=u*(27*cos(wave)-37*joint);
    }else if(joint===3){
      y+=20*cos(t*.82+u*6)+21*sin(wave+x);
      z+=47*cos(t+x);
      size*=.75+.23*sin(2*wave+x);
    }
    const w=sin(wave-2.8*v);
    y+=v*(49*w+23*sin(wave*1.2))+24*breath;
    z+=63*v*cos(wave-2.8*v);
    if(joint===2){y-=35*u*sin(wave-1.77);z+=77*u*cos(wave-.77)}
    const pulse=pow(max(0,cos(3*t-x*.011-.004*y)),7);
    o[0]=(x*c-y*s)*.975-16*cos(t*.97);o[1]=x*s+y*c;o[2]=z;
    o[3]=r+.32*pulse;o[4]=g+.23*pulse;o[5]=b+.43*pulse;o[6]=size*(1+.34*pulse);
  };
}
function saturn(count){
  const pts=[],rand=random(897);
  const middle=Math.floor(count*.52);
  // Equal-area paths on a sphere. Varying azimuth makes the cloud bands drift.
  for(let i=0;i<middle;i++){
    const v=2*(i+.5)/middle-1,a=2.399963229728653*i;
    const r=227*sqrt(1-v*v);
    const x=r*cos(a),z=r*sin(a),y=v*227;
    const k=sin(v*13.8+1.7*sin(v*8.4)+.26*sin(7*a+12*v));
    const c=ramp([violet,iris,rose,flame,gold,ivory],(.54+.36*k-.18*v));
    pts.push([x,y,z,...c,.87+.22*rand(),0,a]);
  }
  for(let i=middle;i<count;i++){
    const band=(i-middle)%11;
    const a=i*2.399963229728653,rand2=rand();
    const r=[275,285,292,308,316,330,351,364,406,417,458][band]+rand2*3;
    const c=ramp([ivory,gold,rose,violet,azure,turquoise,snow],band/10);
    pts.push([r*cos(a),rand()*8-4,r*sin(a),...c,.78+.42*rand(),1,a]);
  }
  return pts;
}
function orbit(t){
  const tilt=-.315+.13*sin(t*.77),view=.29+.133*sin(t*.92);
  const cs=cos(tilt),sn=sin(tilt),cv=cos(view),sv=sin(view);
  return (p,o)=>{
    const [x,y,z,r,g,b,size,joint,u]=p;
    const a=joint===0?-.38*t:(.92-.001*hypot(x,z))*t,c=cos(a),s=sin(a);
    const xx=x*c+z*s,zz=z*c-x*s;
    const yy=y*cv-zz*sv,depth=y*sv+zz*cv;
    const occult=depth<0&&xx*xx+yy*yy<215*215;
    const wave=joint?max(0,cos(5*u-3*t))**8:max(0,cos(5*y+u+2*t))**16;
    o[0]=xx*cs-yy*sn;o[1]=xx*sn+yy*cs+23*sin(t);o[2]=depth;
    o[3]=r+.57*wave;o[4]=g+.53*wave;o[5]=b+.72*wave;o[6]=size*(occult?.08:1)*(.92+.54*wave);
  };
}

function inscription({points,spacing,height},count){
  const rand=random(173);
  const pts=[],length=points.length/2;
  const n=min(length,count-955);
  for(let i=0;i<n;i++){
    const k=2*Math.floor(i*length/n),x=points[k],y=points[k+1];
    const depth=34-82*(x/466)**2+rand()*6;
    const tone=.46+.42*y/max(height,10)+.18*x/466;
    const c=ramp([gold,ivory,snow,glacial,turquoise,azure],tone);
    pts.push([x,y,depth,...c,min(1.22,.61+.112*spacing),0,rand()]);
  }
  const extra=count-n;
  for(let i=0;i<extra;i++){
    const side=i%2?-1:1;
    const angle=i*2.39996322973;
    const k=i/extra;
    const c=ramp([flame,gold,ivory,rose],.5+.46*cos(angle*.98));
    const rx=501+(k>.59?rand()*33:0),ry=min(height*.39+148,280)+(k>.59?rand()*42:0);
    const x=rx*cos(angle),y=ry*sin(angle);
    const z=side*84*sin(angle);
    const size=(k<.5?1.01:.53)*(.78+.49*rand());
    pts.push([x,y,z,...c,size,1,angle]);
  }
  return arrange(pts,count);
}
function write(t){
  return (p,o)=>{
    const [x,y,z,r,g,b,size,band,u]=p;
    const sparkle=pow(max(0,cos(t*2.78-x*.008-y*.004)),9);
    const w=sin(t*1.14+x*.006);
    o[0]=x;
    o[1]=y+6*w;o[2]=z+14*w;
    o[3]=r+.53*sparkle;o[4]=g+.28*sparkle;o[5]=b+.2*sparkle;
    o[6]=size*(1+.3*sparkle);
    if(band){
      const a=t*.56+u,star=pow(max(0,cos(4*a)),7);
      o[1]+=44*cos(u)*sin(t*.52+Math.sign(z||1)*.76);
      o[2]+=57*cos(a);
      o[6]*=(.53+.84*star);
    }
  };
}
