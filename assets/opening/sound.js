// Small, locally synthesised sound bed. The AudioContext is only created in
// direct response to a visitor pressing the speaker control.
export function audio(){
  const Audio=window.AudioContext||window.webkitAudioContext;
  let context,noise,master,compressor;
  const last=new Map();
  function init(){
    if(context)return;
    context=new Audio({latencyHint:'interactive'});
    const rate=context.sampleRate;
    noise=context.createBuffer(1,rate*2,rate);
    const buffer=noise.getChannelData(0);
    for(let i=0;i<buffer.length;i++)buffer[i]=2*Math.random()-1;
    compressor=context.createDynamicsCompressor();
    compressor.threshold.value=-19;compressor.ratio.value=4;
    master=context.createGain();master.gain.value=.42;
    master.connect(compressor).connect(context.destination);
  }
  function enable(active){
    if(!Audio)return false;
    if(!active){
      if(context)context.suspend().catch(()=>{});
      return false;
    }
    try{
      init();
      context.resume().catch(()=>{});
      return true;
    }catch{return false}
  }
  function note(start,hz,end,duration,volume){
    const osc=context.createOscillator(),amp=context.createGain();
    osc.frequency.setValueAtTime(hz,start);
    osc.frequency.exponentialRampToValueAtTime(end,start+duration*.4);
    amp.gain.setValueAtTime(0,start);
    amp.gain.linearRampToValueAtTime(volume,start+.014);
    amp.gain.exponentialRampToValueAtTime(.0001,start+duration);
    osc.connect(amp).connect(master);osc.start(start);osc.stop(start+duration+.02);
  }
  function chime(n){
    if(!context)return;
    const root=[261.626,220,293.665][n];
    const start=context.currentTime+.016;
    [1,1.5,2,2.5].forEach((q,j)=>note(start+.067*j,root*q,root*q,1.93,.088/(1+.23*j)));
  }
  function air(at,frequency,seconds,level){
    const burst=context.createBufferSource(),filter=context.createBiquadFilter(),amp=context.createGain();
    burst.buffer=noise;
    filter.type='lowpass';
    filter.frequency.setValueAtTime(frequency,at);
    filter.frequency.exponentialRampToValueAtTime(frequency*.28,at+seconds);
    amp.gain.setValueAtTime(.0001,at);
    amp.gain.exponentialRampToValueAtTime(level,at+.008);
    amp.gain.exponentialRampToValueAtTime(.0001,at+seconds);
    burst.connect(filter).connect(amp).connect(master);
    burst.start(at,Math.random()*.24);burst.stop(at+seconds);
  }
  function boom(id,age,span){
    if(!context)return;
    const now=context.currentTime;
    if(id>=0&&now-(last.get(id)??-5)<.5)return;
    last.set(id,now);
    const at=now+(id<0?.004:.051);
    const strength=span*3.35;
    note(at,112,42,.67,.38*strength);
    air(at,310,1.23,1.04*strength);
    air(at+.005,1800,.19,.33*strength);
    air(at+.146,269,.91,.5*strength);
    for(let j=0;j<8;j++)air(at+.14+Math.random()*.68,3400+Math.random()*3200,.054,.066*strength);
  }
  return {enable,chime,boom,available:!!Audio};
}
