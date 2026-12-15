import { legal, email, telephone, phone } from './site.mjs';
import { ranges } from './catalog.mjs';
import { escape as h } from './components.mjs';
import { icon } from './icons.mjs';

export function contactPage(ctx, ui) {
 const {t,w,i}=ctx;
 const {bread,kicker}=ui;
 const title=t('Contact our factories','联系工厂','Habla con las fábricas','Contactez nos usines');
 const intro=t('Contact our teams in Liuyang and Nanjing about fireworks, ECO show drones or a live performance.','联系浏阳烟花工厂或南京表演无人机工厂。选择咨询方向后，邮件草稿会带上你的需求。','Habla con nuestros equipos en Liuyang y Nankín sobre pirotecnia, drones ECO o espectáculos.','Contactez nos équipes à Liuyang et à Nankin pour les feux d’artifice, les drones ECO ou un spectacle.');
 const topics={
   hardware:t('ECO show drones','ECO 表演无人机采购','Drones de espectáculo ECO','Drones de spectacle ECO'),
   catalog:t('Fireworks catalog','索取烟花目录','Catálogo de pirotecnia','Catalogue de feux'),
   export:t('Fireworks manufacturing','烟花生产与出口','Fabricación de pirotecnia','Fabrication de feux'),
   oem:t('OEM & private label','OEM 贴牌','OEM y marca propia','OEM et marque propre'),
   drones:t('Drone light show','无人机灯光秀','Espectáculo de drones','Spectacle de drones'),
   combined:t('Drones & fireworks','无人机与烟花联动','Drones y pirotecnia','Drones et pyrotechnie'),
   other:t('General inquiry','综合咨询','Consulta general','Demande générale')
 };
 const labels=t(
    ['Name','Company','Email','Country or market','Interested in','Project details','Optional'],
    ['姓名','公司','联系邮箱','国家或目标市场','咨询内容','需求说明','选填'],
    ['Nombre','Empresa','Correo electrónico','País o mercado','Tipo de consulta','Detalles del proyecto','Opcional'],
    ['Nom','Entreprise','E-mail','Pays ou marché','Objet de la demande','Détails du projet','Facultatif']
 );
 const orderHint=t('Product categories, destination, approximate volume and target date…','请填写意向品类、目的地、预计数量和期望交付日期等。','Categorías, destino, volumen estimado y fecha prevista…','Catégories, destination, volume approximatif et date souhaitée…');
 const eventHint=t('Venue, event date, audience size and ideas for the performance…','请填写场地、演出日期、观众规模与期望的演出内容等。','Recinto, fecha, número de asistentes e ideas para el espectáculo…','Lieu, date, taille du public et idées pour le spectacle…');
 const generalHint=t('How can we help?','请介绍你的需求。','¿En qué podemos ayudarte?','Comment pouvons-nous vous aider ?');
 const guidance=t('This form prepares a draft on your device. Send it in your email app, or copy it into webmail.','此表单在你的设备上生成邮件草稿。请在邮件应用中完成发送，也可复制到网页邮箱。','El formulario prepara un borrador en tu dispositivo. Envíalo desde tu aplicación de correo o cópialo en tu correo web.','Ce formulaire prépare un brouillon sur votre appareil. Envoyez-le depuis votre messagerie ou copiez-le dans votre webmail.');
 const open=t('Open email app','打开邮件应用','Abrir correo','Ouvrir la messagerie');
 const copy=t('Copy inquiry','复制询盘','Copiar consulta','Copier la demande');
 const ready=t('Finish sending in your email app. If it didn’t open, copy this draft and email it to the address below.','请在邮件应用内完成发送。如未打开，请复制草稿，发送到下方邮箱。','Completa el envío en tu aplicación de correo. Si no se ha abierto, copia el borrador y envíalo al correo indicado.','Terminez l’envoi dans votre messagerie. Si elle ne s’ouvre pas, copiez le brouillon et envoyez-le à l’adresse ci-dessous.');
 const done=t('Draft copied. Paste it into an email and send it to','草稿已复制，请粘贴至邮件并发送给','Borrador copiado. Pégalo en un correo y envíalo a','Brouillon copié. Collez-le dans un e-mail et envoyez-le à');
 const manual=t('Copy this draft and send it by email to','请复制以下草稿并通过邮件发送给','Copia el borrador y envíalo por correo a','Copiez ce brouillon et envoyez-le par e-mail à');
 const draft=t('Your email draft','邮件草稿','Borrador del correo','Votre brouillon');
 const invalid=t('Please enter a value.','请输入有效内容。','Introduce un valor.','Saisissez une valeur.');
 const selected=t('Selected ranges','意向系列','Gamas elegidas','Gammes choisies');
 const contactItems=[
   [w.labels[0],icon('mail'),`<a href="mailto:${email}">${email}</a>`],
   [w.labels[1],icon('phone'),`<a href="tel:${telephone}">${phone}</a>`],
   [w.labels[2],icon('pin'),`<address>${h(w.address)}</address>`]
 ];
 const field=(n,name,autocomplete,required=true,type='text')=>`<div class="field"><label for="${name}">${labels[n]}${required?'':` <small>(${labels[6]})</small>`}</label>
      <input type="${type}" id="${name}" name="${name}" autocomplete="${autocomplete}" maxlength="${type==='email'?160:96}"${required?' required':''}></div>`;
 return `<section class="contact-section">${postalSky()}
   <div class="shell">
    ${bread()}
    <div class="contact-layout">
      <div class="contact-heading">${kicker(w.getInTouch)}
       <h1>${h(title)}</h1><p>${h(intro)}</p>
       <dl class="contact-lines">${contactItems.map(([key,glyph,v])=>`<div><dt>${glyph}${key}</dt><dd>${v}</dd></div>`).join('')}</dl>
       <p class="legal">${i===1?'南昌烟花实业有限公司<br>':''}${legal}</p>
      </div>
      <form class="enquiry js-only" action="mailto:${email}" method="post" enctype="text/plain"
        data-to="${email}" data-ready="${h(ready)}" data-done="${h(done)}" data-manual="${h(manual)}" data-invalid="${h(invalid)}">
       <div class="mail-print" aria-hidden="true"><span>NANCHANG FIREWORKS<br>LIUYANG &nbsp; · &nbsp; CHINA</span><svg viewBox="0 0 131 52" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="104" cy="26" r="24.5"/><circle cx="104" cy="26" r="20"/><path d="M0 11q12-6 25 0t25 0t25 0M0 19q12-6 25 0t25 0t25 0M0 27q12-6 25 0t25 0t25 0M0 35q12-6 25 0t25 0t25 0M0 43q12-6 25 0t25 0t25 0M91 25l28-11-9 25-5-10-14-4zm14 4 13-14m-13 14-6 6 2-7"/></svg></div>
       <div class="field"><label for="topic">${labels[4]}</label><select id="topic" name="topic">
          ${Object.entries(topics).map(([key,name])=>`<option value="${key}"${key==='other'?' selected':''}>${h(name)}</option>`).join('')}
       </select></div>
       <div class="contact-ranges" hidden data-ranges="${h(JSON.stringify(Object.fromEntries(ranges(t).map(([id,name])=>[id,name]))))}">
         <span>${h(selected)}</span><strong></strong>
       </div>
       <div class="form-two">${field(0,'name','name')}${field(1,'company','organization',false)}</div>
       <div class="form-two">${field(2,'email','email',true,'email')}${field(3,'market','country-name')}</div>
       <div class="field"><label for="message">${labels[5]} <small>(${labels[6]})</small></label>
        <textarea id="message" name="message" rows="4" maxlength="2500" placeholder="${orderHint}" data-hardware="${h(t('Fleet size, destination and preferred delivery date','机队规模、交付地点和期望交期','Tamaño de la flota, destino y fecha de entrega','Taille de la flotte, destination et date de livraison'))}" data-order="${orderHint}" data-event="${eventHint}" data-general="${generalHint}"></textarea>
       </div>
       <p class="guidance">${h(guidance)}</p>
       <div class="btn-row"><button type="submit" class="btn primary">${open}${icon('northeast')}</button>
        <button type="submit" class="copy-btn" data-copy>${icon('copy')}${copy}</button></div>
       <div class="draft" hidden>
        <p role="status" tabindex="-1"><span></span> <a href="mailto:${email}">${email}</a></p>
        <div class="field"><label for="draft">${draft}</label><textarea id="draft" rows="6" readonly></textarea></div>
       </div>
      </form>
      <noscript><p><a class="btn primary" href="mailto:${email}">${open}${icon('mail')}</a></p></noscript>
    </div>
   </div></section>`;
}

function postalSky(){
 const arcs=Array.from({length:19},(_,n)=>`<ellipse cx="370" cy="373" rx="${30+n*17}" ry="347"/>`).join('');
 const latitudes=Array.from({length:17},(_,n)=>{
  const h=(n-8)*38, w=Math.sqrt(347**2-h*h);
  return `<path d="M${370-w} ${373+h}q${w} ${115*(w/347)**2} ${w*2} 0"/>`;
 }).join('');
 return `<svg aria-hidden="true" class="post-sky" viewBox="0 0 740 740" fill="none" stroke="currentColor">
  <g transform="rotate(-25 370 370)" stroke-width="1.4" stroke-dasharray="1 4"><circle cx="370" cy="373" r="347"/>${arcs}${latitudes}</g>
  <ellipse cx="365" cy="375" rx="380" ry="100" transform="rotate(-33 365 375)" stroke-width="2"/>
  <circle cx="635" cy="159" r="8" fill="currentColor"/>
 </svg>`;
}
