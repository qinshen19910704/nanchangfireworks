// A relief made of individual lights. Each light keeps its own flight path,
// colour and depth throughout the reveal and camera move.
const {cos,sin,min,max}=Math;
export function cloud(output,photo,span,cx,cy,t=0,yaw=0,pitch=0,amount=1,preview=false,ripple=null){
  if(!photo||amount<=0)return;
  const {points:d,size}=photo;
  const a=yaw+(preview?0:.085*sin(t*.68)),b=pitch+(preview?0:.04*sin(.86*t));
  const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
  const drift=preview?0:span*.008*sin(t*1.21);
  const pitchPx=span/size,radius=max(2.7,pitchPx*1.8);
  const pulse=(t*.226)%1*2.85-1.35;
  const fly=amount<1,turn=sin(amount*Math.PI);
  for(let j=0;j<d.length;j+=8){
    const seed=d[j+7];
    let x=d[j],y=d[j+1],z=d[j+2],fade=d[j+3];
    if(fly){
      const wave=max(0,1-amount*(1.48-seed*.46));
      const dist=wave*wave*(1.13+seed);
      const az=seed*128.53+x*4+turn*2;
      x+=cos(az)*dist;y+=sin(az)*dist+wave*.31;z+=sin(az*2)*dist*.39;
      fade*=min(1,amount*1.8)*(1-.65*wave);
    }
    const u=ca*x+sa*z,q=ca*z-sa*x;
    const v=cb*y-sb*q,depth=cb*q+sb*y;
    const scale=1/(1-.39*depth);
    const sweep=max(0,1-Math.abs(u*.6-v-pulse)*10);
    const power=fade*(preview?1:1+.056*sin(4.7*t+seed*71)+.16*sweep*sweep);
    const px=cx+span*u*scale,py=cy+span*v*scale+drift;
    let echo=0;
    if(ripple){
      const dx=px-ripple.x,dy=py-ripple.y;
      const gap=Math.abs(Math.sqrt(dx*dx+dy*dy)/span-ripple.radius);
      echo=max(0,1-gap*18)**2*ripple.strength;
    }
    output.dot(px,py,radius*scale*(1+.17*echo),d[j+4]+echo*.46,d[j+5]+echo*.31,d[j+6]+echo*.14,power);
    if(!preview&&seed>.986&&d[j+4]+d[j+6]>.47){
      const glint=max(0,sin(t*2.4+seed*9341)-.925)*13;
      if(glint>0)output.dot(px,py,radius*2.19,.87,.95,1,power*glint*.67);
    }
  }
}
