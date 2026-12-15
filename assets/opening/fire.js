// Original particle choreography for the illustrated skyline.
const {min,max,cos,sin,exp,sqrt,PI,pow}=Math;
const circle=2*PI;
const saturate=x=>x<0?0:x>1?1:x;
const amber=[1,.48,.104],honey=[1,.74,.33],peach=[1,.32,.19],red=[1,.044,.063],
   white=[1,.88,.66],coral=[1,.081,.25],pink=[1,.09,.54],lilac=[.65,.25,1],aqua=[.018,.81,1];
const palettes=[[amber,honey,white,peach],[red,peach,amber,white],[honey,amber,red,white],[pink,lilac,coral,white],[aqua,lilac,white,honey]];
function random(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}
function rays(id){
  const rand=random(39+id*2431),dots=[];
  for(let i=0;i<260;i++){
    const u=rand(),v=rand(),a=i*2.39996323+rand()*.05;
    const core=i%5===0;
    const d=(core?.21+v*.28:.83+.18*v)*sqrt(1-(2*u-1)**2);
    const alpha=.42+.65*rand();
    dots.push([d*cos(a),d*sin(a),.63+.51*rand(),rand(),rand(),alpha,.33+.69*rand(),u,rand()]);
  }
  return dots;
}
const blooms=Array.from({length:11},(_,i)=>rays(i));
// A repeatable score expressed in relative stage coordinates. The lights
// on the river, their reflections and the spark trails share this clock.
const score=[
  [-1.12,.405,.57,.184,0,1],
  [-.79,.963,.47,.205,2,1],
  [-.52,.63,.097,.17,0,.74],
  [-.17,.342,.685,.081,1,.87],
  [.24,.83,.622,.146,1,.90],
  [.89,.468,.301,.152,2,.94],
  [1.21,.72,.148,.103,3,.84],
  [1.24,.77,.164,.088,0,.74],
  [1.75,.998,.501,.218,0,1],
  [2.21,.392,.508,.131,1,.99],
  [2.77,.564,.653,.118,2,1],
  [3.18,.858,.307,.164,0,.84],
  [3.81,.542,.142,.203,3,.84],
  [4.26,.945,.623,.115,1,.92],
  [4.39,.369,.633,.104,1,.8],
  [4.91,.664,.187,.149,0,.93],
  [5.38,.424,.404,.20,0,.91],
  [5.86,.915,.358,.184,2,.92],
  [6.06,.837,.542,.118,3,.81],
  [6.57,.498,.653,.124,1,.91],
  [6.88,.682,.074,.163,1,.89],
  [7.46,.972,.46,.168,0,.97],
  [7.91,.37,.317,.16,0,.82],
  [8.56,.743,.678,.09,0,.85],
  [8.82,.9,.63,.112,1,.85],
  [8.87,.45,.617,.11,1,.79],
  [9.1,.804,.171,.153,2,.83],
  [9.47,.514,.138,.165,1,.77],
];
function glint(screen,x,y,size,color,level){
  const [r,g,b]=color;
  screen.dot(x,y,size,r,g,b,.26*level,1,size*.63);
  screen.dot(x,y,size*.26,r,g,b,level,1);
  screen.dot(x,y,size*.64,r,g,b,.4*level,3,1.4);
  screen.dot(x,y,size*.102,1,.93,.75,level,3);
}
function acrossWater(output,x,water,color,radius,level,time,seed,depth,simple){
  const [r,g,b]=color;
  const {dot}=output;
  dot(x,water+depth*.22,radius,r,g,b,level*.095,1,depth*1.34);
  const count=simple?26:67;
  const waves=blooms[seed%11];
  for(let j=0;j<count;j++){
    const h=j/count,p=waves[j];
    const cx=x+(p[3]-.5)*radius*(.95+.47*h)+4*sin(2*time+p[5]*47);
    const cz=water+depth*(h+.01*sin(time*3+p[6]*20));
    const flicker=.59+.4*cos(time*2.3+p[3]*57);
    dot(cx,cz,(.026+.103*p[4])*radius,r,g,b,level*(1-.81*h)*flicker,3,.96+.68*h);
  }
}
function burst(output,x,y,span,age,id,palette,gain,small,simple){
  const {dot,line}=output;
  const pattern=blooms[id%blooms.length],colors=palettes[palette];
  const scale=max(.67,span/132),color=colors[0];
  const flash=saturate(1-age*2.78);
  const halo=gain*(.81*flash+.46*exp(-1.78*age));
  const advance=1-exp(-2.18*age);
  dot(x,y,span*(1.41+.75*advance),color[0],color[1],color[2],halo,1);
  dot(x,y,span*(.43+.94*advance),color[0],color[1],color[2],gain*.13*(1-saturate(age*.56)),1);
  if(flash>0)glint(output,x,y,span*(.48+flash*.68),colors[1],gain*flash);
  const count=simple?(small?56:104):small?117:213;
  const segments=simple?4:small?6:9;
  for(let i=0;i<count;i++){
    const q=pattern[i];
    const last=1.24+q[3]*1.1;
    const fade=saturate((last-age)*2.25);
    if(!fade)continue;
    const vx=q[0]*span,vy=q[1]*span;
    const c=q[4]<.68?colors[0]:q[4]<.90?colors[1]:colors[2];
    const r=c[0],g=c[1],b=c[2];
    const arc=q[2]*.115*span,spin=(q[4]-.5)*span*.07;
    const shimmer=cos(27*age+q[6]*73);
    const intensity=gain*q[5]*fade*(.69+.31*saturate(1-age*.69));
    const travel=2.18*(.92+q[4]*.16);
    const extension=1-exp(-age*travel);
    const curl=sin(extension*4.2)*extension*spin;
    const topX=x+extension*vx+curl,topY=y+extension*vy+arc*age*age;
    const glimmer=(.72+.42*shimmer+.48*flash)*intensity;
    const size=scale*(.48+.52*q[6]);
    dot(topX,topY,6.4*sqrt(size),r+.24,g+.16,b+.13,glimmer*.86);
    if(i%4===0)dot(topX,topY,23*sqrt(size),r,g,b,intensity*.26,1);
    const memory=min(age,.20+.61*q[8]);
    const step=memory/segments;
    let endX=topX,endY=topY;
    const hot=intensity*(.54+.82*q[6]);
    const stroke=max(.73,min(2.24,size*1.18));
    for(let j=1;j<=segments;j++){
      const f=1-j/(segments+1),s=age-j*step;
      const e=1-exp(-travel*s);
      const x0=x+e*vx+sin(e*4.2)*e*spin,y0=y+e*vy+arc*s*s;
      const dr=(q[3]<.69?.98:.63+.4*sin(41*s+q[7]*71));
      line(x0,y0,endX-x0,endY-y0,stroke*(.7+.45*f),r,g*(.51+.5*f),b*(.35+.72*f),hot*dr*f);
      if(!simple&&(j+i)%3===0){
        const ash=pattern[(j*17+i*7)%260],dust=f*f+.23;
        dot(x0+(ash[4]-.5)*scale*7,y0+(ash[3]-.28)*scale*12,3.92*sqrt(size),r,g,b,dust*hot*(.75+.72*cos(37*age+ash[6]*31)));
      }
      endX=x0;endY=y0;
    }
  }
}
function stream(output,x,y,radius,age,side,seed,tint,gain,simple){
  const {dot,line}=output;
  const [r,g,b]=tint;
  const d=radius*side,solar=max(0,1-.51*side*side);
  const v=min(1,age*1.25);
  const span=min(1,(1.44-age)*1.8);
  const size=max(.8,radius/126);
  const steps=simple?12:24;
  let x0=x,y0=y;
  for(let i=1;i<=steps;i++){
    const a=i/steps,dist=a*v;
    const xx=x+d*dist,yy=y-radius*solar*dist*(1.57-.57*dist);
    const q=blooms[seed%11][i];
    const f=gain*span*(.37+q[4])*(1-.56*a);
    line(x0,y0,xx-x0,yy-y0,max(1.05,size*(1.82-a*.72)),r,g,b,f);
    if(!simple)dot(xx+(q[3]-.5)*dist*19,yy+(q[4]-.5)*dist*21,5*size,r,g,b,f*(.7+.71*sin(q[4]*41+age*26)));
    dot(xx,yy,11*size,r,g,b,f*.247,1);
    x0=xx;y0=yy;
  }
  if(age<=.93)dot(x0,y0,7*size,1,.9,.6,(1-age)*gain);
}
export function fire(output){
  const {dot}=output;
  const rand=random(13085);
  const stars=Array.from({length:580},()=>[rand(),rand(),rand(),rand(),rand()]);
  const touches=[],embers=[];
  let previous=null;
  function trace(x,y,at){
    if(previous&&at-previous.at<.094){
      const dx=x-previous.x,dy=y-previous.y,d=Math.hypot(dx,dy);
      if(d<5)return;
      const n=min(10,Math.ceil(d/8));
      for(let j=0;j<n;j++){
        const a=j/n;
        embers.push([x-dx*a,y-dy*a,at,rand(),rand()]);
      }
      if(embers.length>94)embers.splice(0,embers.length-94);
    }
    previous={x,y,at};
  }
  let choice=0;
  function ignite(x,y,at){
    if(touches.length>=6)touches.shift();
    const n=choice++;
    touches.push([x,y,at-.047,n,[0,3,1,4,2][n%5]]);
  }
  function draw(t,plan,simple,cue,lettering,photo=0){
    const {w,h,cx,cy,scale,water,portrait,solo}=plan;
    const base=scale*1000,depth=h-water;
    const vertical=portrait&&solo;
    const dim=vertical?1.08:portrait?.83:1;
    dot(cx,cy,base*.898,.055,.30,1,.146,1,base*.73);
    dot(cx,cy+base*.04,base*.54,.048,.42,1,.116,1,base*.39);
    dot(cx,water-.09*h,base*1.04,.17,.25,1,.129,1,base*.28);
    // A fine layer of sparks low over the skyline and moving stars high above.
    for(let j=0;j<(simple?225:stars.length);j++){
      const [a,b,c,d,e]=stars[j];
      const level=.38+.39*cos(3*t*d+37*a);
      const x=(a+.008*sin(.46*t+b*3))*w;
      if(j<383){
        const y=b*water;
        dot(x,y,1.76+2.2*c,.44+.51*d,.64+.34*e,1,level*(.24+.59*c));
      }else{
        const v=(b+t*(.027+.09*c))%1;
        const y=water-(.041+.39*v)*h;
        dot(x+22*sin(2*v+e*19),y,1.74+3.56*d,1,.54,.22,level*(1-v));
      }
    }
    const rise=vertical?max(base*1.08,h*.959):base*(portrait?.99:1.06);
    for(let i=0;i<score.length;i++){
      const [start,px,py,radius,kind,intensity]=score[i];
      const age=((t-start+12.44)%11.74)-.70;
      if(age>2.36)continue;
      let x=cx+(px-.69)*base*(portrait?1.54:1.77);
      let y=cy+(py-.442)*rise;
      if(solo)x=cx+(x-cx)*(portrait?.81:.93);
      let reach=base*radius*(vertical?1.96:portrait?1.40:1.74);
      if(lettering){
        // Keep the entire word clear, including long names near the edges.
        const horizontal=w>1.5*h,edge=horizontal&&Math.abs(px-.69)>.148;
        const X=edge?(px<.69?.082:.918)*w:cx+(px-.69)*min(w*1.22,base*1.44);
        const Y=edge?cy+(py-.442)*h:(py>.442?.716:.153)*h;
        x+=(X-x)*lettering;y+=(Y-y)*lettering;
        reach+=(min(base*1.49,h*(edge?1.4:.97))*radius-reach)*lettering;
      }
      if(photo){
        // Keep the scheduled display on the sides. Visitor-triggered fireworks
        // still bloom at their exact touch point, in front of the lights.
        const horizontal=w>1.13*h;
        const side=px<.69?-1:1;
        const X=cx+side*w*(horizontal?.26+Math.abs(px-.69)*.39:.31+Math.abs(px-.69)*.46);
        const Y=horizontal?h*(.21+py*.54):h*(py<.447?.117+(py-.19)*.17:.67+(py-.47)*.23);
        x+=(X-x)*photo;y+=(Y-y)*photo;
        reach+=(Math.min(w*.96,h*1.24)*radius-reach)*photo;
      }
      const power=intensity*dim*(1-photo*.12);
      if(y>water-.072*h)y=water-.072*h;
      if(age<0){
        const v=saturate((age+.7)/.70);
        const length=(water-.028*h-y);
        const xx=x+max(14,base*.038)*(1-v)*(i%2?1:-1);
        const yy=y+length*pow(1-v,1.35);
        if(v>.22){
          output.line(xx,yy+length*(1.1-v)*.2,0,-length*(1.1-v)*.2,1.15,1,.57,.18,v*.87);
          dot(xx,yy,9,1,.73,.29,.81);
          dot(xx,yy,37,1,.48,.12,.15,1);
        }
        continue;
      }
      burst(output,x,y,reach,age,i,kind,power,radius<.139,simple);
      if(age<1.7)acrossWater(output,x,water,palettes[kind][0],reach,power*(1.55-age*.9),t,i,depth,simple);
      if(age<.14&&cue)cue(i,age,radius,kind);
    }
    // Symmetrical fans, separated from the foreground lights in depth.
    const pairs=portrait?3:4;
    const span=portrait?min(w,base*1.14):min(w,base*1.28);
    for(let i=0;i<pairs;i++){
      const f=i/(pairs-1);
      const x=cx+span*(f-.5)*.94;
      const age=(t+.64+Math.abs(f-.5)*.82)%2.62;
      if(age>=1.44)continue;
      const tint=i%3===1?peach:honey;
      const r=(.095+.022*sin(t))*(vertical?w*1.73:portrait?w:base);
      for(let j=-4;j<=4;j++)stream(output,x,water-4,r*(j%2===0?1:.77),age,j*.136,i+j+6,tint,1.27,simple);
      glint(output,x,water-3,r*.66,amber,.81*saturate(1.44-age));
      acrossWater(output,x,water,amber,r,1.27*(1.4-age),t,i,depth,simple);
    }
  }
  function personal(clock,plan,simple){
    const {w,h,water,scale}=plan;
    for(let i=touches.length-1;i>=0;i--){
      const [u,v,at,id,kind]=touches[i];
      const age=clock-at;
      if(age>2.42){touches.splice(i,1);continue}
      const span=min(min(h,w)*.40,scale*365);
      const x=w*u,y=v*h;
      burst(output,x,y,span,age,id+3,kind,1.42,false,simple);
      acrossWater(output,x,water,palettes[kind][1],span,1.54-age*.81,clock,id,h-water,simple);
    }
    for(let i=embers.length-1;i>=0;i--){
      const [x,y,at,noise,u]=embers[i];
      const life=(clock-at)/(.39+noise*.21);
      if(life>=1){embers.splice(i,1);continue}
      const r=1-life;
      const xx=x+(u-.5)*life*33,yy=y+(noise-.69)*life*44+34*life*life;
      dot(xx,yy,6.1+4.3*u,1,.44+.39*u,.13+.36*noise,r*r*1.42);
      if(i%3===0)dot(xx,yy,18,1,.34,.055,r*.16,1);
    }
    return touches.length+embers.length;
  }
  return {draw,ignite,personal,trace};
}
