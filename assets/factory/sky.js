// An original, time-based night-sky animation. Canvas units are visual coordinates.
// The same instant renders the same frame on playback, pause and seeking.
const W=1280, H=720, horizon=563, TAU=2*Math.PI;
const {cos,sin,sqrt,exp,abs,min,max,pow}=Math;
const mix=(a,b,x)=>a+(b-a)*x;
const limit=(x,a=0,b=1)=>min(b,max(a,x));
function smooth(lo,hi,x) {
  const u=limit((x-lo)/(hi-lo));
  return u*u*(3-2*u);
}
function random(seed) {
  let n=seed|0;
  return ()=>{n=(Math.imul(n,1664525)+1013904223)|0;return (n>>>0)/4294967296;};
}
function surface(w,h) {
  const el=document.createElement('canvas');
  el.width=w;el.height=h;return el.getContext('2d');
}
const colors=['45,99,255','0,200,255','88,250,244','130,96,255','242,74,255','255,81,36','255,163,54','255,215,146','255,41,91','254,246,232','122,163,255'];
const rgb=(id,a)=>'rgba('+colors[id]+','+a+')';
function sprite(id,point) {
  const g=surface(64,64),grad=g.createRadialGradient(32,32,0,32,32,32);
  const stops=point?[[0,'#fff'],[.1,'#fff'],[.18,rgb(id,.98)],[.27,rgb(id,.53)],[.5,rgb(id,.13)],[1,rgb(id,0)]]:
    [[0,rgb(id,1)],[.19,rgb(id,.73)],[.44,rgb(id,.32)],[.72,rgb(id,.08)],[1,rgb(id,0)]];
  for(const [p,color] of stops)grad.addColorStop(p,color);
  g.fillStyle=grad;g.fillRect(0,0,64,64);
  return g.canvas;
}
function scene() {
  const bg=surface(W,H),front=surface(W,H),r=random(38127);
  const stars=colors.map((_,i)=>sprite(i,true)),halos=colors.map((_,i)=>sprite(i,false));
  const gradient=(a,start,end,stops)=>{
    const g=a.createLinearGradient(0,start,0,end);
    for(const [p,c] of stops)g.addColorStop(p,c);
    a.fillStyle=g;a.fillRect(0,start,W,end-start);
  };
  gradient(bg,0,H,[[0,'#010214'],[.29,'#060d2b'],[.58,'#0d2054'],[.72,'#253873'],[.79,'#905879'],[1,'#05071a']]);
  bg.globalCompositeOperation='lighter';
  const cloud=(x,y,w,h,c,a)=>{
    bg.globalAlpha=a;bg.drawImage(halos[c],x-w/2,y-h/2,w,h);
  };
  cloud(370,415,1160,610,3,.15);
  cloud(910,438,970,472,0,.17);
  for(let j=0;j<132;j++) {
    const x=r()*W, y=370+110*r()+sin(x*.009)*12;
    cloud(x,y,80+400*r(),15+55*r(),j%2?3:4,.008+r()*.019);
  }
  for(let n=0;n<1060;n++){
    const x=r()*W,y=r()*505,k=r();
    bg.globalAlpha=(.14+r()*.65)*(1-y/520);
    if (k>.955) bg.drawImage(stars[n%3?10:9],x-3,y-3,6,6);
    else {bg.fillStyle='#d3edff';bg.fillRect(x,y,k+.3,k+.3);}
  }
  // Several layers of hills, towers, rooftop lights and windows.
  for(let j=0;j<3;j++){
    front.fillStyle=['#2421438a','#191c40c7','#13152e'][j];
    front.beginPath();front.moveTo(0,horizon);
    for(let i=0;i<=W+5;i+=5) {
      front.lineTo(i,475+j*17+sin(i*.011+j*7)*12+sin(i*.03+j)*3+r()*4+57*sin(i/W*Math.PI));
    }
    front.lineTo(W,horizon);front.fill();
  }
  function tower(x,y,w,c,level,shape=0) {
    const h=horizon-y;
    front.fillStyle=c;
    front.fillRect(x,y,w,h);
    if(shape){
      front.fillRect(x+w*.18,y-6,w*.64,8);
      front.fillRect(x+w*.31,y-11,w*.38,12);
      front.fillRect(x+w/2-1,y-29,2,30);
      front.drawImage(stars[8],x+w/2-4,y-34,8,8);
      front.fillStyle=rgb(10,.61);
      front.fillRect(x+3,y+5,1,h-7);
      front.fillRect(x+w-4,y+5,1,h-7);
      front.fillRect(x+1,y+1,w-2,1);
    }
    const tint=[7,7,10,1,9][Math.floor(r()*5)];
    for(let k=y+5;k<horizon-5;k+=3+level){
      if(r()<.24)continue;
      for(let j=x+3;j<x+w-3;j+=3+level) {
        if(r()<.5)continue;
        front.fillStyle=rgb(r()<.8?tint:10,r()*.65+.1);
        front.fillRect(j,k,1+r()*1.85,1.2);
      }
    }
  }
  for(let l=0;l<3;l++){
    for(let x=-5;x<W;) {
      const w=Math.floor(7+r()*21), height=8+r()*(33+43*pow(abs(x-640)/640,1.2))*(1-.27*l);
      tower(Math.round(x),horizon-Math.round(height),w,['#151836','#0e1226','#070b17'][l],l);
      x+=w-1+Math.floor(5*r());
    }
    if(l===0)for(const [x,w,h] of [[87,28,85],[131,23,124],[159,18,76],[331,23,69],[858,24,61],[1055,35,92],[1096,24,116],[1163,26,87],[1197,18,75]])
      tower(x,horizon-h,w,'#0b1030',1,h>86);
  }
  front.fillStyle='#030611';front.fillRect(0,horizon-6,W,7);
  for(let j=0;j<168;j++){
    const x=j*7.8+3*r(),w=7+r()*16;
    front.drawImage(stars[j%4===1?10:7],x-w/2,horizon-4-w/2,w,w);
  }
  const water=surface(W,H-horizon),mirror=surface(W,horizon);
  gradient(water,0,H-horizon,[[0,'#121d44'],[.17,'#0b1740'],[1,'#010311']]);
  for(let j=0;j<3400;j++){
    water.fillStyle=rgb(j%3?10:1,.05*r());
    water.fillRect(r()*W,r()*(H-horizon),r()*32,1);
  }
  const bands=Array.from({length:H-horizon},(_,k)=>[.6+r(),r()*TAU,r()*24,r()*.46+ .16]);
  function reflect(ctx,t) {
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
    mirror.drawImage(ctx.canvas,0,0);
    ctx.drawImage(water.canvas,0,horizon);
    for(let i=0;i<bands.length;i++) {
      const [f,phi,d,a]=bands[i],u=i/bands.length;
      const dx=(3+29*u)*(sin(phi+t*f*2.1)+sin(i*.38-t*1.55)*.49);
      const y=horizon-4-474*pow(u,1.53)-d*(u+.25)+sin(t*2+phi)*6;
      ctx.globalAlpha=a*(1.02-.21*u);
      ctx.drawImage(mirror.canvas,0,limit(y,0,horizon-5),W,4,dx-54,i+horizon,W+108,1);
    }
    ctx.globalAlpha=1;
  }
  return {bg:bg.canvas,front:front.canvas,stars,halos,reflect};
}

function formations(ctx,palette) {
  const r=random(9824), {stars,halos}=palette;
  const points=Array.from({length:1152},(_,n)=>{
    const i=n%96,k=Math.floor(n/96);
    // Turn the ribbon into a Fibonacci sphere with three separate orbital rings.
    const q=(n*277)%1152;
    const h=(q+.5)/768*2-1;
    return {u:i/95,v:k/11,q,h,d:sqrt(max(0,1-h*h)),phi:q*2.39996323,k,seed:r(),phase:r()*TAU};
  });
  // Each point in the wing formation flies to a distinct place in the last scene.
  const wing=new Path2D('M7 75 40 18C50 0 74-2 87 13L126 60Q130 66 137 65L118 91 179 60 146 116C137 130 114 130 101 118L81 97 47 120C42 124 37 126 28 126H0L69 43Z M93 31C86 62 87 60 56 67 87 74 86 72 93 105 100 72 99 74 130 67 99 60 100 62 93 31Z');
  const tip=new Path2D('M103 32 141 7Q150 0 162 0H193L137 65Q130 68 124 61Z');
  const wings=[],candle=[];
  for(let k=0;k<41;k++)for(let j=0;j<63;j++){
    const x=(j+.35+(k%2)*.5)*193/63,y=(k+.5)*126/41;
    const cyan=ctx.isPointInPath(tip,x,y);
    if(cyan||ctx.isPointInPath(wing,x,y,'evenodd'))wings.push({x:(x-96.5)*1.78,y:(y-63)*1.78,cyan});
  }
  // A drone-light interpretation of the flame, three stars and open book on the
  // original After Dark Pyro emblem. The original file is used intact on the site.
  const flame=new Path2D('M0 60C-16 53 -7 35 0 17C3 35 16 50 0 60ZM-23 70Q0 64 23 70L15 113H-15Z');
  const star=(x,y,r)=>sqrt(abs(x)/r)+sqrt(abs(y)/r)<1.17;
  for(let iy=-20;iy<=20;iy++)for(let ix=-20;ix<=20;ix++){
    const x=ix*5.5,y=iy*5.5;
    if(x*x+y*y>110*110)continue;
    const white=ctx.isPointInPath(flame,x,y)||star(x+13,y+60,11)||star(x-19,y+25,14)||star(x+20,y+3,19);
    candle.push({x,y:y-20,white});
  }
  for(let side of [-1,1])for(let k=0;k<23;k++)for(let j=0;j<3;j++){
    const u=k/22;
    candle.push({x:side*u*117,y:105+25*u*u+j*5*(1-u)+10*exp(-10*u),white:false});
  }
  const dots=candle.map((end,j)=>{
    const i=Math.floor(j*wings.length/candle.length);
    return {start:wings[i],end,solo:j===0||Math.floor((j-1)*wings.length/candle.length)!==i,seed:r(),phase:r()*TAU};
  });
  const light=(x,y,size,id,a)=>{
    if(a<.01)return;
    ctx.globalAlpha=limit(a);
    ctx.drawImage(stars[id],x-size/2,y-size/2,size,size);
  };
  return function(t){
    if(t<8.66){
      const change=smooth(1.85,4.25,t), dissolve=smooth(7.05,8.66,t);
      const angle=t*.56-2.38, rotation=cos(angle),turn=sin(angle);
      const tilt=.33+.2*sin(t*.99);
      ctx.globalAlpha=.29*(1-dissolve);
      ctx.drawImage(halos[0],110+200*change,0,1060-400*change,565);
      for(const p of points) {
        const {v,u,q,h,d,phase,seed,phi}=p;
        // A flowing multi-layered cloth seen from a low perspective.
        const k=u*TAU*1.18-t*1.17;
        let x=(u-.5)*1024;
        let z=288*(v-.5)+60*cos(k*1.4-v*2.5);
        let y=(sin(k+v*2.7)*99+cos(2*k-v)*24+120*(v-.5));
        const s=smooth(.015*seed,.91+.09*seed,change);
        let id=v<.32?(p.k===0?2:1):v<.72?(p.k===6?10:0):(p.k===11?4:3);
        if(s>0) {
          let sx,sy,sz;
          if(q<768) {
            const a=144*d*cos(phi),b=144*d*sin(phi);
            sx=a*rotation+b*turn;
            sy=h*144;
            sz=b*rotation-a*turn;
            if(s>.35+seed*.38)id=h<-.65?2:h<-.15?1:h<.37?10:3;
          }else{
            const j=Math.floor((q-768)/128);
            const b=q*TAU/128+t*(j===1?-.46:.4);
            const len=221+j*27;
            sx=len*cos(b);
            sy=sin(b)*len*(.24+.058*sin(t+j))+(j-1)*3;
            sz=len*sin(b);
            if(s>.42)id=[2,1,4][j];
          }
          const proj=sz/820+1;
          const px=(sx*cos(tilt)+sy*sin(tilt));
          const py=sy*cos(tilt)-sx*sin(tilt);
          x=mix(x,px*proj,s);y=mix(y,py*proj,s);z=mix(z,sz,s);
          x+=sin(phase+t)*76*s*(1-s);
          y+=cos(phase*.8-t)*135*s*(1-s);
        }
        const f=1+z/975;
        const end=smooth(0,.66+.34*seed,dissolve);
        const size=(9.5+sin(t*2+phase)*.85)*f;
        const px=640+x*(1+end*2.8)+(v-.5)*56*(1-s);
        const py=254+y*(1+end*1.73)+15*sin(.82*t);
        const alpha=limit(.85+z*.00165)*(.91+.09*sin(phase+3*t))*(1-end);
        light(px,py,size*1.56,id,alpha*.23);
        light(px,py,size,id,alpha);
      }
    }
    if(t>14.76) {
      const phase=t-15,build=smooth(14.75,17.8,t),degrees=.18*sin(phase*1.05)*(1-smooth(20,23.45,t));
      const shimmer=1+.03*sin(2*phase);
      ctx.globalAlpha=.39*build;ctx.drawImage(halos[0],260,24,750,474);
      ctx.globalAlpha=.15*build;ctx.drawImage(halos[1],453,96,386,308);
      const transform=smooth(19.13,21.03,t);
      for(const p of dots) {
        const f=smooth(.42*p.seed,.75+.25*p.seed,build);
        const shift=smooth(.23*p.seed,.81+.19*p.seed,transform);
        const travel=sin(shift*Math.PI);
        if(!p.solo&&!shift)continue;
        const dx=mix(p.start.x,p.end.x,shift)+66*sin(p.phase)*travel;
        const dy=mix(p.start.y,p.end.y,shift)+55*cos(p.phase)*travel;
        const x=mix(402*sin(p.phase),dx*cos(degrees)*shimmer,f);
        const y=mix(272+p.seed*66,dy*shimmer,f);
        const px=640+x+f*(1-f)*135*sin(phase*2+p.phase),py=259+y+x*sin(degrees)*.18;
        const g=limit(.48+.52*cos(phase*2-dx*.017-dy*.012));
        const white=shift>.52?p.end.white:!p.start.cyan;
        const c=white?9:shift<.52?1:g>.93?10:0;
        const size=white&&shift>.53?15:shift>.53?9.45:11.35;
        light(px,py,size+g,c,f*(p.solo?1:shift)*(white?.98:.86));
        if(white&&shift>.53)light(px,py,24,9,f*.27);
      }
      for(let n=0;n<390;n++){
        const j=n%3;
        const a=TAU*Math.floor(n/3)/130+phase*.395+j*.25;
        const l=274+j*16+60*(1-build);
        const z=sin(a);
        const x=cos(a)*l;
        const y=z*l*(.5+.06*sin(.745*phase))+(j-1)*5;
        const tilt=.22*sin(phase*.76)+.21;
        const px=640+x*cos(tilt)+y*sin(tilt),py=259+y*cos(tilt)-x*sin(tilt)+226*(1-build);
        const behind=abs(px-640)<169&&abs(py-259)<125&&z<0;
        light(px,py,8.35+2*z,j===0?3:j===1?1:10,build*(behind?.06:.8+.2*z));
      }
    }
    ctx.globalAlpha=1;
  };
}

function fireworks(ctx,palette) {
  const r=random(5829);
  const {stars,halos}=palette;
  // Each cue describes a visual in the animation's coordinate system.
  const cues=[
    [7.49,308,247,169,6,8],[7.77,960,228,190,8,7],[8.27,636,193,221,7,5],
    [8.99,131,335,100,2,3],[9.27,1104,321,115,4,1],[9.69,466,238,185,3,2],
    [10.15,836,230,211,4,10],[10.82,296,183,143,1,2],[11.1,1000,235,131,2,3],
    [11.36,625,188,151,10,8],[11.48,620,196,240,8,6],
    [12.42,182,296,150,5,7],[12.5,1097,308,154,5,7],
    [12.81,395,238,173,7,6],[13.05,906,230,198,6,7],
    [13.46,571,162,165,8,5],[13.94,735,252,254,7,6],
    [14.79,223,211,154,4,8],[14.84,1050,208,176,8,4],
    [15.53,323,312,131,1,3],[15.56,962,313,138,3,1],
    [16.69,165,230,129,1,10],[16.79,1117,216,140,10,1],
    [17.43,277,164,171,3,2],[17.61,1015,158,152,4,1],
    [18.56,126,287,147,8,7],[18.7,1157,284,159,8,7],
    [19.41,254,169,176,6,5],[19.47,1026,169,176,6,5],
    [20.27,145,281,124,8,4],[20.35,1130,282,124,8,4],
    [20.78,350,259,128,5,6],[20.93,950,251,138,5,6],
    [21.34,264,166,173,7,8],[21.4,1028,180,178,7,8],
    [22.08,105,263,147,5,6],[22.12,1187,259,148,5,6],
    [22.5,240,202,217,6,7],[22.54,1043,206,224,6,7],
    [23.13,332,330,117,8,6],[23.16,940,331,117,8,6],
    [23.55,195,203,163,7,5],[23.57,1085,203,163,7,5]
  ];
  const events=cues.map(([at,x,y,size,shade,inner])=>{
    const gold=shade===6||shade===7;
    const life=gold?2.75:2.24;
    const groups=[shade,inner].map((col,index)=>{
      const n=Math.floor(size*(index?.39:.78));
      const paths=Array.from({length:n},(_,k)=>{
        const a=k*2.39996323+r()*.04;
        const z=2*(k+.5)/n-1;
        const span=size*(index?.48:1)*(.85+.24*r())*sqrt(1-z*z);
        const proj=1+z*.07;
        return {vx:cos(a)*span*proj,vy:sin(a)*span*proj,bend:r()*6-3,drop:(24+18*r())*(gold?1.24:.86),
          fl:r()*TAU,age:life*(.71+r()*.33),bright:.84+z*.25};
      });
      return {c:col,paths};
    });
    return {at,x,y,size,shade,gold,life,groups};
  });
  return function(t){
    for(const e of events) {
      const dt=t-e.at;
      if(dt<=0||dt>e.life*1.09)continue;
      const {x,y,size,shade,gold,groups}=e;
      const haze=size*(1.75+1.8*min(1,dt));
      ctx.globalAlpha=.41*exp(-dt*.94);
      ctx.drawImage(halos[shade],x-haze*.5,y-haze*.5,haze,haze);
      const flash=exp(-dt*7);
      if(flash>.01){
        ctx.globalAlpha=flash;
        ctx.drawImage(halos[7],x-99,y-99,198,198);
        ctx.drawImage(stars[9],x-78,y-78,156,156);
      }
      for(const {c,paths} of groups) {
        const len=min(dt,gold?.69:.47),steps=8;
        // A translucent trail is accumulated from short arcs of varying widths.
        for(let j=0;j<steps;j++) {
          const a=dt-len*(1-j/steps),b=a+len/steps;
          const p1=1-exp(-a*2.06),p2=1-exp(-b*2.06);
          const part=(j+1)/steps;
          ctx.globalAlpha=min(.98, (.081+part*.85)*(.72+.47*exp(-dt))* (1-smooth(.4,e.life,dt)));
          ctx.strokeStyle=rgb(j>5&&gold?7:c,1);
          ctx.lineWidth=.49+part*1.32;
          ctx.beginPath();
          for(const s of paths) {
            if(dt>s.age||dt<.025)continue;
            const u1=x+s.vx*p1+s.bend*a*a;
            const u2=x+s.vx*p2+s.bend*b*b;
            ctx.moveTo(u1,y+s.vy*p1+s.drop*a*a);
            ctx.lineTo(u2,y+s.vy*p2+s.drop*b*b);
          }
          ctx.stroke();
        }
        for(const s of paths) {
          if(dt>s.age)continue;
          const u=dt/s.age,dis=1-exp(-dt*2.06);
          const px=x+s.vx*dis+s.bend*dt*dt,py=y+s.vy*dis+s.drop*dt*dt;
          const flicker=sin(dt*13+s.fl);
          const strength=(1-smooth(.51,1,u))*s.bright;
          ctx.globalAlpha=limit(strength*(.9+flicker*.33));
          const d=(8.46+flicker*1.92+(gold?1:0))*s.bright;
          ctx.drawImage(stars[c],px-d*.5,py-d*.5,d,d);
          // Fine golden specks linger at different offsets along the falling arc.
          if(gold&&dt>.26){
            for(let k=1;k<=4;k++){
              const spark=sin(s.fl*473+k*314+dt*10);
              if(spark<-.29)continue;
              const age=max(0,dt-(.039+.080*k)*(.75+s.fl*.07));
              const offset=1-exp(-age*2.06);
              const xx=x+s.vx*offset+s.bend*age*age+2*cos(k*4.1+s.fl);
              const yy=y+s.vy*offset+s.drop*age*age+2*sin(k*8-s.fl);
              ctx.globalAlpha=limit(strength*(.52+spark*.34));
              ctx.drawImage(stars[7],xx-2.5,yy-2.5,5,5);
            }
          }
        }
      }
    }
    ctx.globalAlpha=1;
  };
}

export function createShow(modal) {
  const find=s=>modal.querySelector(s);
  const canvas=find('canvas'), ctx=canvas.getContext('2d',{alpha:false});
  const button=find('.toggle'), bar=find('input[type=range]'), time=find('time');
  const chapters=[...modal.querySelectorAll('[data-chapter]')];
  const duration=Number(bar.max), scenery=scene();
  const drawLights=formations(ctx,scenery),drawBloom=fireworks(ctx,scenery);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,offset=0,playing=false,epoch=0,lastTick=0,lastChapter=-1,lastSecond=-1;
  function paint(t) {
    offset=limit(t,0,duration);
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    ctx.drawImage(scenery.bg,0,0);
    ctx.globalCompositeOperation='lighter';
    drawBloom(offset);drawLights(offset);
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
    ctx.drawImage(scenery.front,0,0);
    scenery.reflect(ctx,offset);
    bar.value=String(offset);
    const sec=Math.floor(offset),chapter=min(2,Math.floor(offset/8));
    if(sec!==lastSecond) {
      const stamp='00:'+String(sec).padStart(2,'0')+' / 00:24';
      time.textContent=stamp;time.dateTime='PT'+sec+'S';
      bar.setAttribute('aria-valuetext',stamp);lastSecond=sec;
    }
    if(chapter!==lastChapter) {
      chapters.forEach((el,j)=>el.setAttribute('aria-pressed',String(j===chapter)));
      lastChapter=chapter;
    }
  }
  function refresh() {
    const state=playing?'pause':offset>=duration?'restart':'play';
    button.dataset.state=state;
    button.setAttribute('aria-label',button.dataset[state]||button.dataset.play);
  }
  function pause() {
    cancelAnimationFrame(frame);playing=false;refresh();
  }
  function animate(ms) {
    if(!playing||!modal.open)return;
    if(ms-lastTick>=1000/32) {
      paint((ms-epoch)/1000);
      lastTick=ms;
    }
    if(offset>=duration)pause();
    else frame=requestAnimationFrame(animate);
  }
  function play() {
    if(offset>=duration)paint(0);
    epoch=performance.now()-1000*offset;
    lastTick=0;
    playing=true;refresh();cancelAnimationFrame(frame);
    frame=requestAnimationFrame(animate);
  }
  function seek(n) {
    paint(n);
    epoch=performance.now()-1000*offset;
    if(offset>=duration)pause();
    else refresh();
  }
  function toggle(){if(playing)pause();else play();}
  canvas.addEventListener('click',toggle);
  button.addEventListener('click',toggle);
  bar.addEventListener('input',()=>seek(Number(bar.value)));
  for(const el of chapters)el.addEventListener('click',()=>seek(Number(el.dataset.chapter)*8));
  modal.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey)return;
    if(e.key===' ' && !e.target.closest('button,a')) {e.preventDefault();toggle();}
    if(e.target!==bar&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();seek(offset+(e.key==='ArrowRight'?1:-1));
    }
  });
  return {
    open(){
      pause();seek(0);
      if(!reduced.matches&&!document.hidden)play();
      button.focus({preventScroll:true});
    },
    close:pause,pause
  };
}
