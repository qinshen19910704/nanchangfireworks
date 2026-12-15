// Rasterise the visitor's text here, with the fonts on their device.
// Only the point coordinates go to the local renderer.
export function lettering(value){
  const label=value.trim().normalize('NFC').replace(/\s+/gu,' ');
  if(!label)return null;
  const canvas=document.createElement('canvas');
  const w=1952,h=816;
  canvas.width=w;canvas.height=h;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  const font='660 400px Space, "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
  c.font=font;
  c.letterSpacing='16px';
  c.textBaseline='alphabetic';
  c.fillStyle='white';
  const chars=Array.from(label);
  let lines=[label];
  if(c.measureText(label).width>2380&&chars.length>5){
    let best=Infinity;
    for(let k=1;k<chars.length;k++){
      const a=chars.slice(0,k).join('').trim(),b=chars.slice(k).join('').trim();
      const cost=Math.abs(c.measureText(a).width-c.measureText(b).width)+(chars[k]===' '||chars[k-1]===' '?0:790);
      if(cost<best){best=cost;lines=[a,b]}
    }
    if(lines.some(x=>!x)||(!label.includes(' ')&&/^[\p{Script=Latin}\d._-]+$/u.test(label)))lines=[label];
  }
  const measures=lines.map(s=>c.measureText(s));
  const heights=measures.map(m=>m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
  const width=Math.max(...measures.map(m=>m.actualBoundingBoxLeft+m.actualBoundingBoxRight));
  const height=heights.reduce((a,b)=>a+b,0)+(lines.length-1)*65;
  if(!width||height<=0)return null;
  const scale=Math.min((w-160)/width,(h-74)/height);
  c.translate(w/2,h/2);
  c.scale(scale,scale);
  let y=-height/2;
  for(let j=0;j<lines.length;j++){
    const m=measures[j];
    c.fillText(lines[j],(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,y+m.actualBoundingBoxAscent);
    y+=heights[j]+65;
  }
  const pixels=c.getImageData(0,0,w,h).data;
  let area=0;
  for(let i=3;i<pixels.length;i+=16)area+=pixels[i];
  const spacing=Math.min(23,Math.max(3.4,Math.sqrt(area*4/(255*2830))));
  const a=[];
  const rows=Math.ceil(h/spacing),cols=Math.ceil(w/spacing);
  for(let j=0;j<=rows;j++){
    const yy=Math.round(h*.5+(j-rows/2)*spacing);
    for(let i=0;i<=cols;i++){
      const xx=Math.round(w*.5+(i-cols/2)*spacing);
      if(xx<0||xx>=w||yy<0||yy>=h||pixels[(yy*w+xx)*4+3]<102)continue;
      a.push((xx-w/2)/2,(yy-h/2)/2);
    }
  }
  if(a.length<16)return null;
  return {points:new Float32Array(a),spacing:spacing/2,height:scale*height/2};
}
