export function layout(w,h,solo=false,river=null){
  const {min,max}=Math;
  const portrait=(w<=700&&h>w*.894)||w/h<=1.045;
  const wide=w/h>2.07;
  const water=h*(portrait&&!solo?.804:.858);
  const riverW=max(w,min(h*1.07,w*1.73)),riverH=min(riverW*.5628,h*.932);
  const riverX=(w-riverW)*.643,riverY=water-riverH*.882;
  const cx=w*(portrait||solo?.50:wide?.673:.689);
  let cy=h*(portrait?.338:.436);
  let scale=portrait?min(w*.939,h*.55):min(.542*w,h*.897);
  if(solo){
    cy=h*(portrait?.424:.455);
    scale=min(w*.931,h*.98);
  }
  if(river){
    const css=river.style;
    css.width=riverW+'px';css.height=riverH+'px';
    css.left=riverX+'px';css.top=riverY+'px';
  }
  return {w,h,cx,cy,scale:scale/1000,water,riverW,riverH,riverX,riverY,portrait,wide,solo};
}
