// A hand-sculpted display mesh for the ECO illustration. Stylized, unitless surfaces.
const {sin,cos,PI,hypot,pow,abs,sign,max,min}=Math;
const turn=PI*2;
const unit=([x,y,z])=>{const n=hypot(x,y,z)||1;return [x/n,y/n,z/n]};
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const diff=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const mix=(x,y,t)=>x*(1-t)+y*t;
const sp=(x,p)=>sign(x)*pow(abs(x),p);
const still=[0,0,0];
export function sculpt(){
 const vertices=[],indices=[];
 const ivory=[.902,.932,.995,0],porcelain=[.973,.984,1,0],pearl=[.75,.795,.86,0],
   satin=[.57,.65,.75,0],silver=[.64,.72,.89,2],alloy=[.22,.267,.37,2],
   graphite=[.059,.079,.125,1],black=[.015,.025,.055,1],rubber=[.089,.105,.134,1],
   seam=[.175,.225,.3,1],blue=[.08,.25,.94,0],emitter=[.13,1,.78,3],opal=[1,1,1,4],
   decal=[.95,.965,.99,5],prop=[.795,.85,.954,6],darkMetal=[.145,.17,.23,2];
 let rotor=still;
 function sheet(w,h,fn,material,loop=false) {
  const start=vertices.length/15;
  const strip=w+1;
  const grid=Array.from({length:h+1},(_,j)=>Array.from({length:strip},(_,i)=>fn(i/w,j/h,j,i)));
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
    const p=grid[j][i];
    const a=grid[j][loop&&i===0?w-1:max(0,i-1)];
    const b=grid[j][loop&&i===w?1:min(w,i+1)];
    const c=grid[max(0,j-1)][i],d=grid[min(h,j+1)][i];
    let norm=unit(cross(diff(b,a),diff(d,c)));
    if(!norm[0]&&!norm[1]&&!norm[2])norm=[0,1,0];
    vertices.push(...p,...norm,...material,...rotor,i/w,j/h);
    if(i&&j) {
      const k=start+j*strip+i;
      indices.push(k-strip-1,k-strip,k-1,k-1,k-strip,k);
    }
  }
 }
 function loft(profile,material,p=.52,at=still,fn=t=>t,segments=48){
  sheet(segments,profile.length-1,(u,v,j)=>{
    const [y,w,d=w,sz=0]=profile[j],a=u*turn;
    const q=[w*sp(cos(a),p),y,d*sp(sin(a),p)+sz];
    return add(at,fn(q,u,j));
  },material,true);
 }
 function lathe(x,z,data,color,n=32){loft(data,color,1,[x,0,z],p=>p,n)}
 function disk(x,z,center,r,h,mat,b=.003,k=32){
   const y0=center-h*.5,y1=center+h*.5;
   b=min(r*.38,h*.4,b);
   lathe(x,z,[[y0,.0001],[y0,r-b],[y0+.32*b,r-.21*b],[y0+b,r],[y1-b,r],[y1-.24*b,r-.25*b],[y1,r-b],[y1,.0001]],mat,k);
 }
 function plate(at,s,mat,round=.17,transform=t=>t,k=32) {
   const [x,y,z]=s.map(v=>v/2),b=min(x,z,y)*.5;
   loft([[-y,.00001,.00001],[-y,x-b,z-b],[-y+b*.29,x-b*.26,z-b*.26],[-y+b,x,z],[y-b,x,z],[y-b*.2,x-b*.28,z-b*.28],[y,x-b,z-b],[y,.00001,.00001]],mat,round,at,transform,k);
 }
 function tube(nodes,r,mat,sides=12,basis=[0,0,1]){
   const frames=nodes.map((_,i)=>{
     const v=unit(diff(nodes[min(nodes.length-1,i+1)],nodes[max(0,i-1)]));
     const x=unit(cross(v,basis)),z=unit(cross(x,v));
     return [x,z];
   });
   sheet(sides,nodes.length-1,(u,v,j)=>{
     const [x,z]=frames[j],size=Array.isArray(r)?r[j]:r,a=u*turn;
     return add(nodes[j],add(mul(x,size*cos(a)),mul(z,size*sin(a))));
   },mat,true);
 }
 // Upper carapace and the continuous shadow line beneath the cover.
 loft([[-.025,.08,.14],[-.024,.291,.333],[-.016,.314,.353],[-.009,.323,.365],[.002,.326,.367],[.041,.324,.366],[.068,.318,.361],[.085,.305,.348],[.099,.285,.328],[.113,.235,.28],[.125,.163,.218],[.13,.07,.1],[.13,.001,.001]],ivory,.58);
 loft([[-.033,.300,.345],[-.028,.317,.359],[-.022,.322,.361],[-.016,.318,.358]],seam,.57);
 loft([[-.164,.001,.002],[-.164,.194,.245],[-.158,.238,.275],[-.143,.26,.289],[-.075,.305,.34],[-.042,.316,.355],[-.029,.32,.36],[-.024,.317,.359]],pearl,.48);
 // Pearl front panel, inset light window and four small illuminated status bars.
 plate([0,-.072,.341],[.348,.134,.054],ivory,.24,([x,y,z])=>[x,y,z+y*.16]);
 plate([0,-.066,.369],[.216,.074,.009],satin,.37,([x,y,z])=>[x,y,z+y*.16]);
 plate([0,-.064,.374],[.199,.058,.009],graphite,.36,([x,y,z])=>[x,y,z+y*.16]);
 for(let n=0;n<4;n++){
   const x=(n-1.5)*.044;
   plate([x,-.065,.38],[.018,.034,.007],emitter,.48,([x,y,z])=>[x,y,z+.15*y],16);
 }
 plate([0,-.078,-.328],[.337,.105,.049],graphite,.28);
 for(let i=-3;i<=3;i++)plate([i*.037,-.074,-.351],[.014,.069,.012],seam,.28,p=>p,12);
 // Branded inlay across the crown follows the body curvature.
 sheet(18,7,(u,v)=>{
   const x=(u-.5)*.32,z=v*.088+.037;
   return [x,.134-.245*x*x-.092*z*z,z];
 },decal);
 for(const s of [-1,1]){
   for(const f of [-1,1]){
     const x=s*.195,z=f*.21;
     const y=.114;
     const tilt=([a,b,c])=>[a,b-s*.135*a-f*.092*c,c];
     plate([x,y,z],[.094,.011,.075],satin,.32,tilt,20);
     plate([x,y+.005,z],[.084,.009,.065],graphite,.31,tilt,20);
   }
   plate([s*.309,-.061,0],[.022,.049,.173],satin,.27,p=>p,24);
   for(let j=-3;j<=3;j++)plate([s*.32,-.06,.021*j],[.004,.031,.009],graphite,.29,p=>p,12);
 }
 // Light dome with a scalloped metal collar and a frosted diffuser.
 disk(0,0,-.165,.19,.036,satin);
 disk(0,0,-.188,.174,.031,alloy);
 disk(0,0,-.206,.17,.025,porcelain);
 disk(0,0,-.222,.168,.023,silver);
 lathe(0,0,[[-.263,.167],[-.256,.175],[-.25,.179],[-.23,.179],[-.225,.175]],pearlescent(),48);
 function pearlescent(){return [.8,.875,1,0]}
 const dome=Array.from({length:19},(_,n)=>{const a=n/18*PI*.51;return [-.246-.162*cos(a),.0001+.164*sin(a)]});
 lathe(0,0,dome,opal,48);
 // Tapered rear fin.
 disk(0,-.169,.128,.088,.022,alloy);
 disk(0,-.169,.142,.082,.018,pearl);
 lathe(0,-.169,[[.148,.067],[.154,.069],[.19,.068],[.362,.055],[.372,.054],[.379,.048],[.382,.04],[.382,.001]],graphite,36);
 disk(0,-.169,.16,.069,.012,darkMetal,.0018);
 disk(0,-.169,.368,.055,.009,alloy,.0015);
 disk(0,-.169,.382,.04,.005,black,.001,28);
 // Four sculpted arm fillets.
 for(const sx of [-1,1])for(const sz of [-1,1]){
  const x=.668*sx,z=.57*sz;
  const profile=[
    [.21,.169,.115,.008],[.258,.156,.103,.003],[.321,.129,.084,-.001],[.42,.102,.070,-.004],
    [.58,.081,.061,-.008],[.72,.077,.058,-.006],[.813,.089,.06,.001],[.876,.097,.056,.006],[.907,.064,.047,.008]
  ];
  const ux=x/.878,uz=z/.878;
  sheet(24,profile.length-1,(u,v,j)=>{
    const a=u*turn,[d,w,h,y]=profile[j];
    const c=sp(cos(a),.42)*w;
    return [d*ux-c*uz,y+sp(sin(a),.53)*h,d*uz+c*ux];
  },ivory,true);
  // Inlaid marks on arms with subtle edge accents.
  const orient=([a,b,c])=>[a*ux-c*uz,b-.036*a,a*uz+c*ux];
  for(let j=0;j<2;j++){
    let d=.58+j*.028;
    plate([ux*d,.054-d*.002,uz*d],[.013,.003,.133],j?blue:satin,.36,orient,16);
  }
  lathe(x,z,[[-.073,.001],[-.073,.083],[-.068,.103],[-.055,.112],[-.04,.114],[.029,.114],[.051,.106],[.058,.097],[.059,.001]],ivory,44);
  disk(x,z,-.072,.078,.012,satin);
  disk(x,z,-.079,.052,.011,graphite);
  disk(x,z,.06,.103,.012,alloy);
  disk(x,z,.071,.098,.016,silver);
  disk(x,z,.093,.091,.04,darkMetal);
  for(let i=0;i<3;i++) disk(x,z,.08+i*.011,.092,.004,silver,.001,24);
  disk(x,z,.121,.087,.021,alloy);
  disk(x,z,.136,.064,.015,silver);
  for(let j=0;j<6;j++){
    const a=j/6*turn;
    disk(x+cos(a)*.071,z+sin(a)*.071,.134,.009,.007,black,.001,8);
  }
  disk(x,z,.149,.039,.024,graphite);
  rotor=[x,z,sx*sz];
  const orientation=.15+(sz===1?.3:-.35)*sx+(sx<0?.56:0)+(sz<0?.62:0);
  for(let k=0;k<2;k++){
    const angle=orientation+k*PI,hand=sx*sz;
    const foil=[[.014,.016,.004],[.065,.027,-.001],[.128,.038,-.007],[.20,.042,-.006],[.284,.04,.003],[.354,.034,.015],[.404,.028,.026],[.428,.019,.034],[.443,.009,.043],[.449,.001,.049]];
    sheet(12,foil.length-1,(u,v,j)=>{
      const [d,w,b]=foil[j],a=u*turn;
      const local=cos(a)*w,side=(b+local)*hand;
      return [x+cos(angle)*d-sin(angle)*side,.158+sin(a)*.0037+local*(.43-.25*v)+.0065*sin(v*PI),z+sin(angle)*d+cos(angle)*side];
    },prop,true);
  }
  disk(x,z,.164,.044,.019,silver);
  disk(x,z,.178,.034,.016,graphite);
  disk(x,z,.19,.026,.014,alloy,.003,6);
  disk(x,z,.196,.009,.004,black,.001,8);
  rotor=still;
 }
 // Smooth landing hoops and non-reflective feet.
 for(const side of [-1,1]){
   const nodes=[[.245,-.112,.22],[.297,-.132,.23],[.328,-.160,.238],[.355,-.208,.244],[.391,-.371,.265],[.415,-.548,.281],[.421,-.603,.285],[.422,-.634,.28],[.423,-.65,.265],[.424,-.656,.241],[.424,-.656,.178],[.424,-.656,-.178],[.424,-.656,-.241],[.423,-.65,-.265],[.422,-.634,-.28],[.421,-.603,-.285],[.415,-.548,-.281],[.391,-.371,-.265],[.355,-.208,-.244],[.328,-.16,-.238],[.297,-.132,-.23],[.245,-.112,-.22]];
   tube(nodes.map(([x,y,z])=>[x*side,y,z]),[.037,.033,.03,.028,.023,.02,.02,.021,.0215,.022,.022,.022,.022,.0215,.021,.02,.02,.023,.028,.03,.033,.037],porcelain,15,[1,0,0]);
   for(const f of [-1,1]){
    plate([.424*side,-.661,f*.197],[.056,.049,.095],rubber,.56,t=>t,20);
    tube([[.388*side,-.351,.263*f],[.394*side,-.39,.267*f]],.0245,graphite,16,[1,0,0]);
    tube([[.394*side,-.39,.267*f],[.395*side,-.398,.268*f]],.0242,silver,16,[1,0,0]);
    plate([.302*side,-.141,.227*f],[.084,.061,.073],pearl,.45,t=>t,24);
   }
 }
 return {points:new Float32Array(vertices),triangles:new Uint32Array(indices)};
}
