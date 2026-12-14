'use strict';

const doc = document;
const select = (s, parent = doc) => parent.querySelector(s);
const selectAll = (s, parent = doc) => [...parent.querySelectorAll(s)];
const header = select('.masthead');
const popovers = selectAll('[data-pop]');

function navigation() {
  const refresh = () => header.classList.toggle('scrolled', window.scrollY > 22);
  window.addEventListener('scroll', refresh, { passive: true });
  window.addEventListener('pageshow', e => { if (e.persisted) refresh(); });
  function dismiss(other) {
    for (const panel of popovers) {
      if (panel !== other) panel.open = false;
    }
  }
  doc.addEventListener('click', e => {
    dismiss(e.target.closest('a') ? null : e.target.closest('[data-pop]'));
  });
  doc.addEventListener('focusin', e => dismiss(e.target.closest('[data-pop]')));
  doc.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const panel = popovers.find(el => el.open);
      if (panel) {
        panel.open = false;
        select('summary', panel).focus();
      }
    }
  });
  window.matchMedia('(max-width: 1080px)').addEventListener?.('change', () => dismiss());
  const year = select('[data-year]');
  const currentYear = String(new Date().getFullYear());
  if (year && year.textContent!==currentYear) year.textContent = currentYear;
}

// A horizontal swipe must leave normal vertical scrolling and browser zoom alone.
function swipe(node, onChange) {
  let start = null;
  node.addEventListener('touchstart', e => {
    start = e.touches.length === 1 && !e.target.closest('button, a') ? e.touches[0] : null;
  }, {passive:true});
  node.addEventListener('touchcancel', () => { start=null; }, {passive:true});
  node.addEventListener('touchend', e => {
    if (!start || e.touches.length || !e.changedTouches.length) return;
    const x=e.changedTouches[0].clientX - start.clientX, y=e.changedTouches[0].clientY - start.clientY;
    start=null;
    if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)*1.7) onChange(x<0 ? 1 : -1);
  }, {passive:true});
}

function splitStage() {
  const duo=select('.duet');
  if (!duo) return;
  const handle=select('.drag',duo);
  const small=matchMedia('(max-width: 740px)');
  const min=Number(handle.ariaValueMin||handle.getAttribute('aria-valuemin'));
  const max=Number(handle.ariaValueMax||handle.getAttribute('aria-valuemax'));
  let value=50,dragging=false,frame=0,grabOffset=0;
  function position(n) {
    cancelAnimationFrame(frame);
    value=Math.min(max,Math.max(min,Math.round(n)));
    duo.style.setProperty('--split',value+'%');
    handle.setAttribute('aria-valuenow',String(value));
  }
  const move=e=>{
    if(!dragging)return;
    const left=e.clientX-grabOffset;
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{const r=duo.getBoundingClientRect();position((left-r.left)/r.width*100);});
  };
  const stop=()=>{dragging=false;duo.classList.remove('dragging')};
  handle.addEventListener('pointerdown',e=>{
    if(e.button!==0||small.matches||!e.isPrimary)return;
    const rect=duo.getBoundingClientRect();
    grabOffset=e.clientX-rect.left-rect.width*value/100;
    handle.setPointerCapture(e.pointerId);
    dragging=true;
    duo.classList.add('dragging');
  });
  handle.addEventListener('pointermove',move);
  handle.addEventListener('pointerup',stop);
  handle.addEventListener('lostpointercapture',stop);
  handle.addEventListener('pointercancel',stop);
  handle.addEventListener('dblclick',e=>{e.preventDefault();position(50);});
  handle.addEventListener('keydown',e=>{
    const step=e.shiftKey?1:4;
    const next={ArrowRight:value+step,ArrowLeft:value-step,ArrowUp:value+step,ArrowDown:value-step,Home:min,End:max,Enter:50,Escape:50,' ':50};
    if (Object.hasOwn(next,e.key)) {e.preventDefault();position(next[e.key]);}
  });
  small.addEventListener?.('change',()=>{stop();position(50)});
}
function lineup() {
  selectAll('.switch').forEach(group=>{
    const buttons=selectAll('button[data-switch]',group);
    const pick=index=>buttons.forEach((el,n)=>{
      el.setAttribute('aria-pressed',String(n===index));
      doc.getElementById(el.getAttribute('aria-controls')).hidden=n!==index;
    });
    buttons.forEach((btn,i)=>{
      btn.addEventListener('click',()=>pick(i));
      btn.addEventListener('keydown',e=>{
        if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
        e.preventDefault();
        const n=(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
        buttons[n].focus();pick(n);
      });
    });
    pick(0);
  });
}
function renderPreview() {
  const modal=select('.theatre');
  if(!modal||!modal.showModal)return;
  let show;
  const close=()=>modal.close();
  selectAll('[data-preview]').forEach(button=>button.addEventListener('click',async()=>{
    modal.showModal();
    try {
      if(!show) {
        const {createShow}=await import(new URL(modal.dataset.module,document.baseURI).href);
        if (!show) show=createShow(modal);
      }
      if(modal.open)show.open();
    } catch {
      select('.fallback',modal).hidden=false;
      modal.classList.add('no-preview');
    }
  }));
  select('.exit',modal).addEventListener('click',close);
  modal.addEventListener('click',e=>{if(e.target===modal)close()});
  modal.addEventListener('close',()=>{if(!modal.open)show?.close()});
  doc.addEventListener('visibilitychange',()=>{if(doc.hidden&&modal.open)show?.pause()});
}
// A short light pass aligned with the two square cover images.
// Stop as soon as the layout changes or the visitor leaves the hero.
function highlights() {
  const stage=select('.duet');
  if(!stage||!Element.prototype.animate||navigator.connection?.saveData)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const hover=matchMedia('(hover:hover) and (pointer:fine)');
  const lights=[
    [[23,162],[395,14],[67,45],[31,103],[358,94],[188,28],[114,103],[306,125],[150,143],[264,165],[15,207],[125,184],[362,195],[89,209],[223,192],[322,212],[169,207],[52,246],[303,235],[118,257],[348,244],[95,279],[267,313],[239,325],[151,315],[191,308],[210,130]],
    [[48,57],[69,56],[85,50],[107,45],[132,41],[155,39],[176,41],[196,46],[212,52],[230,58],[245,60],[259,53],[273,47],[284,42],[296,39],[309,37],[322,36],[335,35],[348,34],[363,32],[378,30],[395,26],[413,23],[393,175],[369,184],[347,192],[314,204],[286,214],[212,184]]
  ];
  selectAll('.gate',stage).forEach((gate,i)=>{
    const art=select('.portal-art',gate),image=select('img',art);
    let pending=false;
    function run(){
      if(pending||reduce.matches||doc.hidden||stage.classList.contains('dragging')||stage.getBoundingClientRect().bottom<100)return;
      pending=true;
      const box=art.getBoundingClientRect(),img=image.getBoundingClientRect();
      const side=Math.max(img.width,img.height),x=img.left-box.left+(img.width-side)/2;
      const y=img.top-box.top+(img.height-side)*(i?.23:.38);
      const layer=doc.createElement('span');
      layer.className='shimmer';
      layer.ariaHidden='true';
      layer.style.cssText='width:'+side+'px;height:'+side+'px;left:'+x+'px;top:'+y+'px;';
      const frag=doc.createDocumentFragment();
      const glows=lights[i].map(([u,v],n)=>{
        const pin=doc.createElement('i');
        const main=n===lights[i].length-1;
        const d=main?23:i?5.3:4.7;
        pin.style.cssText='width:'+d+'%;left:'+u/4.2+'%;top:'+v/4.2+'%;';
        if(main)pin.className='pulse';
        frag.append(pin);
        return pin;
      });
      layer.append(frag);
      gate.append(layer);
      glows.forEach((pin,n)=>{
        const center=n===glows.length-1;
        const delay=center?(i?1890:30):i?490+n*84:n*101+(n*46%270);
        pin.animate([
          {opacity:0,transform:'scale(.36)'},
          {opacity:center?.66:.98,transform:'scale(1)',offset:.35},
          {opacity:0,transform:i||center?'scale(.88)':'translateY(4px) scale(.45)'}
        ],{duration:center?1380:i?620:880,delay,easing:'ease-out'});
      });
      const remove=()=>{layer.remove();pending=false;};
      if(typeof ResizeObserver!=='undefined') {
        const watcher=new ResizeObserver(()=>{
          if(stage.classList.contains('dragging')||Math.abs(box.width-gate.offsetWidth)>2) layer.hidden=true;
        });
        watcher.observe(gate);
        setTimeout(()=>watcher.disconnect(),4030);
      }
      setTimeout(remove,4040);
    }
    const start=()=>setTimeout(()=>requestAnimationFrame(run),410);
    if(image.complete&&image.naturalWidth)start();
    else image.addEventListener('load',start,{once:true});
    gate.addEventListener('pointerenter',()=>{if(hover.matches)run();});
  });
}
 function gallery() {
  const dialog=select('.viewer');
  if (!dialog) return;
  const figures=selectAll('.gallery-item'), filters=selectAll('[data-filter]');
  const buttons=selectAll('.zoom');
  const visible=()=>buttons.filter(a=>!a.closest('figure').hidden);
  let current=0;
  filters.forEach(button => button.addEventListener('click',()=>{
    const group=button.dataset.filter;
    setLanguageOptions(undefined,[],group);
    const page=new URL(location.href);
    if(group==='all') page.searchParams.delete('view');
    else page.searchParams.set('view',group);
    if(location.protocol!=='file:') history.replaceState(history.state,'',page);
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    figures.forEach(item=>item.hidden=group!=='all' && item.dataset.group!==group);
    select('.filters output').textContent=visible().length+' / '+buttons.length;
  }));
  const requested=new URLSearchParams(location.search).get('view');
  filters.find(b=>b.dataset.filter===requested)?.click();
  if (typeof dialog.showModal!=='function') return;
  const stage=select('.viewer-image',dialog), caption=select('.viewer-bar p',dialog);
  function showPhoto(index) {
    const list=visible();
    current=(index+list.length)%list.length;
    const item=list[current];
    const image=select('img', item).cloneNode();
    image.src=item.href;
    image.addEventListener('error',()=>{image.src=select('img',item).src;},{once:true});
    image.loading='eager';
    stage.replaceChildren(image);
    caption.textContent=(current+1)+' / '+list.length+'   ·   '+item.dataset.heading;
  }
  buttons.forEach(a=>a.addEventListener('click',e=>{
    if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    showPhoto(visible().indexOf(a));
    dialog.showModal();
  }));
  selectAll('[data-step]',dialog).forEach(b=>b.addEventListener('click',()=>showPhoto(current+Number(b.dataset.step))));
  dialog.addEventListener('keydown',e=>{
    if (e.key==='ArrowRight') showPhoto(current+1);
    if (e.key==='ArrowLeft') showPhoto(current-1);
  });
  select('.viewer-close',dialog).addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click', e=>{ if (e.target===dialog || e.target===stage) dialog.close(); });
  dialog.addEventListener('close',()=>{
    if (!dialog.open) stage.replaceChildren();
  });
  swipe(stage,step=>showPhoto(current+step));
}

function catalog() {
  const form=select('.order-selection');
  if (!form) return;
  const button=select('[data-request]',form);
  const inputs=selectAll('input[type=checkbox]',form);
  const previous=new URLSearchParams(location.search).getAll('range[]');
  if (previous.length) inputs.forEach(field=>field.checked=previous.includes(field.value));
  const update=()=>{
    const picked=inputs.filter(field=>field.checked).map(field=>field.value);
    select('[data-total]',form).textContent=picked.length;
    select('span',button).textContent=picked.length ? button.dataset.request : button.dataset.all;
    setLanguageOptions(undefined,picked);
  };
  form.addEventListener('change',update);
  window.addEventListener('pageshow',update);
  update();
}

// Carry only known public options between languages. Never put contact data in the URL.
function setLanguageOptions(topic,ranges,view) {
  selectAll('.langs-list a').forEach(link=>{
    const url=new URL(link.href);
    url.search='';
    if (topic) url.searchParams.set('topic',topic);
    if (view && view!=='all') url.searchParams.set('view',view);
    for (const id of ranges) url.searchParams.append('range[]',id);
    link.href=url.toString();
  });
}

function inquiry() {
  const form=select('form.enquiry');
  if(!form) return;
  const params=new URLSearchParams(location.search);
  const topic=select('#topic',form), message=select('#message',form);
  const ranges=select('[data-ranges]',form);
  const options=JSON.parse(ranges.dataset.ranges);
  const keys=Object.keys(options).filter(k=>params.getAll('range[]').includes(k));
  const requested=params.get('topic');
  if ([...topic.options].some(o=>o.value===requested)) topic.value=requested;
  const box=select('.draft',form);
  const status=select('[role=status]',box);
  const draft=select('#draft',box);
  const fields=selectAll('input,select,textarea:not([readonly])',form);
  function refresh() {
    const showList=topic.value==='catalog'&&keys.length>0;
    ranges.hidden=!showList;
    select('strong',ranges).textContent=showList ? keys.map(k=>options[k]).join(' / ') : '';
    setLanguageOptions(topic.value,showList?keys:[]);
    message.placeholder=['drones','combined'].includes(topic.value) ? message.dataset.event :
      topic.value==='hardware' ? message.dataset.hardware : topic.value==='other' ? message.dataset.general : message.dataset.order;
  }
  refresh();
  topic.addEventListener('change',refresh);
  window.addEventListener('pageshow',refresh);
  for (const f of fields) {
    f.addEventListener('input',()=>{
      box.hidden=true;
      f.setCustomValidity(f.required && f.value.length>0 && !f.value.trim() ? form.dataset.invalid : '');
    });
  }
  form.addEventListener('submit', async event=>{
    event.preventDefault();
    const subject='Nanchang Fireworks | '+topic.selectedOptions[0].textContent;
    const lines=[];
    for(const el of fields) {
      const label=select('label',el.closest('.field')).firstChild.textContent.trim();
      const value=el===topic?el.selectedOptions[0].textContent:el.value.trim();
      if(value) lines.push(label+(el===message?'\r\n':' — ')+value);
      if(el===topic && !ranges.hidden) {
         lines.push(select('span',ranges).textContent+' — '+select('strong',ranges).textContent);
      }
    }
    const body=lines.join('\r\n');
    const full=subject+'\r\n\r\n'+body;
    const mail='mailto:'+form.dataset.to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    const copying=event.submitter?.hasAttribute('data-copy');
    const useClient=!copying && mail.length<1850;
    let helper=useClient?form.dataset.ready:form.dataset.manual;
    if(copying) {
      try {
        await navigator.clipboard.writeText(full);
        helper=form.dataset.done;
      } catch {
        // Browsers can deny clipboard access. Keep the whole draft selectable.
      }
    }
    draft.value=full;
    box.hidden=false;
    select('span',status).textContent=helper;
    status.focus();
    if(useClient) location.href=mail;
    if(copying && helper===form.dataset.manual) draft.select();
  });
}

if (header) navigation();
splitStage();
lineup();
renderPreview();
highlights();
gallery();
catalog();
inquiry();
doc.documentElement.classList.add('interactive');
