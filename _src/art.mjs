// The catalog uses original line motifs rather than photographs of unverified items.
export function collectionArt() {
  const colors=['#ffbd54','#88d8ee','#f58a65','#b29bff','#f26776','#fdd89a'];
  const ids=['cakes','fountains','rockets','spinners','firecrackers','display'];
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  const twist=(angle,x,y,d)=>`<g transform="rotate(${angle} ${x} ${y})">${d}</g>`;
  const arc=(d,w=1.25,dash='',o=1)=>`<path d="${d}" stroke-width="${w}"${dash?' stroke-dasharray="'+dash+'"':''} opacity="${o}"/>`;
  const flash=(x,y,r,n)=>`<g transform="translate(${x} ${y}) scale(${r/50})">${repeat(n,i=>{
    const len=i%2?41:31;
    return twist(i*360/n,0,0,arc('M0 5V'+len,1.8,'',i%2?1:.76)+arc('M0 '+(len+5)+'v10',2,'0.6 5'));
  })}</g>`;
  const rays=repeat(5,j=>twist(26*(j-2),140,138,arc('M140 138V75',1.4,'1 4')+flash(140,52,j%2?21.5:28,16)));
  const fountain=repeat(15,j=>twist(5.3*(j-7),140,140,arc('M140 139Q135 64 139 '+(j%2?48:28),j%2?1.1:1.8,j%2?'1 5':'48 5 2 4 1 6 1 7')+arc('M140 20v1',2.8)));
  const shooting=repeat(3,j=>`<g transform="translate(${j*48-48} ${j%2?-14:9})">${arc('M108 132Q125 76 165 61',1.6,'1 4')+arc('M122 125Q138 78 164 67',1)+flash(167,55,j%2?32:20,14)}</g>`);
  const spin=repeat(13,j=>twist(j*360/13,140,82,arc('M145 85Q211 95 176 32',2,'55 4 2 5 1 6 1 8')+arc('M145 86Q174 116 195 56',1,'1 6',.66)));
  const red=flash(99,71,33,21)+flash(175,98,55,29)+flash(172,26,13,13)+flash(106,124,12,9);
  const clouds=repeat(24,j=>twist(j*15,140,75,arc('M140 68q-2 -28 12 -39',1.5,'26 3 2 4 1 5')+arc('M140 16v-1',2.7)))+repeat(5,j=>twist((j-2)*22,140,147,arc('M140 147q0 -27 -9 -40',1.4,'1 4')));
  const designs=[rays,fountain,shooting,spin,red,clouds];
  return Object.fromEntries(ids.map((name,i)=>[name,`<svg xmlns="http://www.w3.org/2000/svg" width="280" height="165" viewBox="0 0 280 165" fill="none" stroke="${colors[i]}" stroke-linecap="round">${designs[i]}</svg>`]));
}
