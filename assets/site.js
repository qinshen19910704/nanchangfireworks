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
  window.matchMedia('(max-width: 1020px)').addEventListener?.('change', () => dismiss());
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

function panorama() {
  const area=select('.hero');
  if (!area) return;
  const stage = select('.backdrops',area);
  const controls = selectAll('[data-slide]',area);
  const layers = selectAll('.art',stage);
  const buttons = selectAll('[data-move]',area);
  const position = select('.position',area);
  let active=0, requested=0;
  async function show(index) {
    const n=(index+controls.length)%controls.length;
    requested=n;
    if (n===active) return;
    const target=layers[n];
    if (!target.firstElementChild) {
      const img=new Image();
      img.alt='';
      const file=stage.dataset.base+target.dataset.src;
      img.srcset=file+'-sm.webp 840w, '+file+'.webp '+(n===1?'1881w':'1774w');
      img.sizes='(max-width:700px) 840px, 100vw';
      img.src=file+'.webp';
      target.append(img);
    }
    const img=select('img',target);
    try { await img.decode(); }
    catch {
      if(!img.naturalWidth) {
        if (n!==0) img.remove();
        if(requested===n) requested=active;
        return;
      }
    }
    if (requested!==n) return;
    controls[active].setAttribute('aria-pressed','false');
    layers[active].classList.remove('active');
    active=n;
    target.classList.add('active');
    controls[active].setAttribute('aria-pressed','true');
    select('b',position).textContent=String(n+1).padStart(2,'0');
    position.style.setProperty('--at',n*100+'%');
    select('[data-scene-title]',area).textContent=controls[active].getAttribute('aria-label');
  }
  controls.forEach((button,n)=> button.addEventListener('click',()=>show(n)));
  buttons.forEach(button=>button.addEventListener('click',()=>show(requested+Number(button.dataset.move))));
  select('.hero-tools',area).addEventListener('keydown', e=>{
    if (e.key!=='ArrowRight' && e.key!=='ArrowLeft') return;
    e.preventDefault();
    show(requested+(e.key==='ArrowRight'?1:-1));
    if (e.target.closest('[data-slide]')) controls[requested].focus();
  });
  swipe(area,step=>show(requested+step));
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
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    figures.forEach(item=>item.hidden=group!=='all' && item.dataset.group!==group);
    select('.filters output').textContent=visible().length+' / '+buttons.length;
  }));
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
function setLanguageOptions(topic,ranges) {
  selectAll('.langs-list a').forEach(link=>{
    const url=new URL(link.href);
    url.search='';
    if (topic) url.searchParams.set('topic',topic);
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
      topic.value==='other' ? message.dataset.general : message.dataset.order;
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
panorama();
gallery();
catalog();
inquiry();
doc.documentElement.classList.add('interactive');
