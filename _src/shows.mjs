import { escape as h } from './components.mjs';

export function dronePage(ctx,ui) {
 const {t,w,plans}=ctx;
 const {pageHero,link,button,kicker,comparison,galleryPreview,steps,booking,faq,photograph}=ui;
 const title=t('Drone light shows','无人机编队灯光秀','Espectáculos de drones','Spectacles de drones');
 ctx.serviceTitle=title;
 const description=t(
   'From a skyline drawn in light to a brand reveal above a festival crowd, Nanjing Modern Drone creates custom formations and brings the flight crew to your event.',
   '从空中的城市剪影到节庆现场的品牌亮相，南京摩登航空为活动定制无人机编队图案，并派出团队到场执行。',
   'Desde el perfil de una ciudad dibujado con luces hasta la presentación de una marca, Nanjing Modern Drone diseña las figuras y desplaza al equipo de vuelo a tu evento.',
   'De la silhouette d’une ville à la révélation d’une marque, Nanjing Modern Drone crée les figures lumineuses et mobilise son équipe de vol sur le lieu de votre événement.'
 );
 const choreography=t([
   ['City celebrations','Recreate the outline of a famous bridge, a local symbol or a city anniversary in lights.'],
   ['Festivals & openings','Build a sequence around a musical theme, with the option of a coordinated fireworks finale.'],
   ['Brands & launches','Bring a logo, product silhouette or campaign motif into the sky at a chosen moment in the event.']
 ],[
   ['城市庆典','将地标建筑、城市符号或纪念年份，转化为清晰可辨的夜空画面。'],
   ['文旅节庆与开幕式','围绕活动音乐编排连续图案，可配合烟花联动，形成演出终章。'],
   ['品牌活动与发布会','让品牌标志、产品轮廓或活动主题图案在指定环节出现在夜空中。']
 ],[
   ['Fiestas de ciudad','Dibuja un puente emblemático, un símbolo local o el aniversario de la ciudad con puntos de luz.'],
   ['Festivales e inauguraciones','Crea una secuencia con un tema musical y la opción de un cierre con fuegos artificiales.'],
   ['Marcas y lanzamientos','Presenta el logotipo, la silueta de un producto o el motivo de una campaña en un momento concreto del evento.']
 ],[
   ['Fêtes de ville','Représentez un pont emblématique, un symbole local ou la date anniversaire de la ville en points lumineux.'],
   ['Festivals et inaugurations','Composez une séquence sur un thème musical et ajoutez, si vous le souhaitez, un bouquet final pyrotechnique.'],
   ['Marques et lancements','Faites apparaître un logo, la silhouette d’un produit ou le motif d’une campagne à un moment précis de la soirée.']
 ]);
 const fields=t([
   ['Fleet size','Hundreds to 1,000+ drones, depending on the design and venue'],
   ['Platform','ECO show drone, assembled and tested in Nanjing'],
   ['Positioning','GPS, GLONASS, Galileo and BeiDou'],
   ['Flight time','Up to 25 minutes for the aircraft. Performance duration is agreed separately.']
 ],[
   ['编队规模','数百架至 1,000 架以上，根据图案与场地确定'],
   ['表演平台','ECO 系列无人机，在南京装配与测试'],
   ['定位系统','GPS、GLONASS、伽利略与北斗'],
   ['续航时间','设备续航可达 25 分钟，实际表演时长按方案确认。']
 ],[
   ['Flota','De cientos de drones a más de 1.000 según el diseño y el lugar'],
   ['Plataforma','Drones ECO montados y probados en Nankín'],
   ['Posicionamiento','GPS, GLONASS, Galileo y BeiDou'],
   ['Autonomía','Hasta 25 minutos de vuelo por aeronave. La duración del espectáculo se acuerda por separado.']
 ],[
   ['Taille de la flotte','De quelques centaines à plus de 1 000 drones selon le dessin et le site'],
   ['Plateforme','Drones de spectacle ECO assemblés et testés à Nankin'],
   ['Positionnement','GPS, GLONASS, Galileo et BeiDou'],
   ['Autonomie','Jusqu’à 25 minutes par appareil. La durée du spectacle est définie séparément.']
 ]);
 const questions=t([
   ['How do I request a drone show proposal?','Send the city, venue, event date and the images or message you want the audience to remember. A rough audience size, budget range and a photo of the site also help.'],
   ['How many drones will we need?','A simple outline needs fewer points of light than a detailed moving figure. We review the imagery and audience viewpoint before suggesting a fleet size.'],
   ['Can fireworks and drones be in the same show?','Yes. Our team can plan a drone sequence with a musical fireworks finale. We review the site, local requirements and schedule before confirming the combined format.'],
   ['How early should we contact the team?','Our typical planning window is 2–4 weeks for a drone show and 4–6 weeks for a combined show. International travel, venue arrangements and local approvals can take longer.']
 ],[
   ['怎样获取无人机表演方案？','请先提供活动城市、场地、日期和希望观众记住的图案或信息。如已有预计观众人数、预算范围或场地照片，也可以一并提供。'],
   ['一场表演需要多少架无人机？','简洁轮廓与复杂动态画面需要的光点数量不同。团队会结合图案细节和观众视角推荐编队规模。'],
   ['可以安排无人机与烟花同场演出吗？','可以。团队可将无人机编队与音乐焰火终章结合。具体形式需结合场地、当地要求及档期确认。'],
   ['需要提前多久联系？','纯无人机表演通常准备 2 至 4 周，烟花联动通常准备 4 至 6 周。跨境出行、场地协调及当地审批可能需要更多时间。']
 ],[
   ['¿Qué datos hacen falta para una propuesta?','Indica ciudad, recinto, fecha y las imágenes o el mensaje que quieres transmitir. También ayudan una previsión de público, un presupuesto orientativo y una foto del lugar.'],
   ['¿Cuántos drones necesitamos?','Una silueta sencilla requiere menos puntos de luz que una figura animada detallada. Revisamos las imágenes y el punto de vista del público antes de recomendar una flota.'],
   ['¿Se pueden combinar drones y fuegos artificiales?','Sí. Podemos preparar una secuencia con un final de pirotecnia musical. Antes de confirmar el formato revisamos el espacio, los requisitos locales y las fechas.'],
   ['¿Con cuánta antelación conviene contactar?','El plazo de preparación habitual es de 2 a 4 semanas para drones y de 4 a 6 para una función combinada. Los viajes, la coordinación del recinto y los permisos pueden requerir más tiempo.']
 ],[
   ['Que faut-il pour obtenir une proposition ?','Précisez la ville, le lieu, la date et les images ou le message à transmettre. Une estimation du public, du budget et une photo du site nous aident également.'],
   ['Combien de drones prévoir ?','Une silhouette simple demande moins de points lumineux qu’une figure animée détaillée. Nous étudions les visuels et le point de vue du public avant de proposer un effectif.'],
   ['Peut-on associer drones et feux d’artifice ?','Oui. Nous pouvons associer une séquence de drones à un final pyromusical. Nous étudions le site, les exigences locales et le calendrier avant de confirmer cette formule.'],
   ['Quand contacter votre équipe ?','Prévoyez en général 2 à 4 semaines pour des drones seuls et 4 à 6 semaines pour un spectacle combiné. Les déplacements, la réservation du site et les autorisations peuvent demander plus de temps.']
 ]);
 return `${pageHero({title,description,tag:t('Nanjing Modern Drone','南京摩登航空','Nanjing Modern Drone','Nanjing Modern Drone'),actions:button('contact?topic=drones',w.planShow)+ui.playButton('dark')})}
   <section class="section" id="combined"><div class="shell place-name" aria-hidden="true" lang="en"><span>MARINA BAY</span><small>SINGAPORE</small></div><div class="shell split">
    <figure>${photograph('drone_hero')}<figcaption>${ctx.photo.photos[0].title}</figcaption></figure>
    <div>${kicker(t('Combined shows','联合演出','Espectáculos combinados','Spectacles combinés'))}
     <h2>${t('Drones and a fireworks finale','无人机与音乐焰火联动','Drones y final pirotécnico','Drones et final pyrotechnique')}</h2>
     <p>${h(t('A formation can hold an image while the fireworks mark the final beat of the music. Our drone and pyromusical teams develop the sequence together. See a real example from Marina Bay in Singapore.','无人机将图案定格在夜空，焰火配合音乐收尾。无人机团队和音乐焰火设计团队共同编排演出节奏。查看新加坡滨海湾的实拍画面。','Una figura permanece en el cielo mientras los fuegos marcan el último compás. Nuestros equipos de drones y piromusicales diseñan la secuencia juntos. Descubre el ejemplo de Marina Bay en Singapur.','Une figure reste en lumière tandis que les feux soulignent les dernières notes de musique. Nos équipes conçoivent ensemble la séquence. Découvrez un exemple à Marina Bay, à Singapour.'))}</p>
     <div class="actions">${link('gallery#singapore',ctx.photo.featureTitle)}${link('contact?topic=combined',w.quote)}</div>
    </div>
   </div></section>
   ${steps(t('What will your audience see?','让观众在夜空中看见什么？','¿Qué verá tu público?','Que verra votre public ?'),choreography,t('Custom choreography','图案定制','Coreografías a medida','Chorégraphie sur mesure'))}
   <section class="section platform"><div class="shell divided"><div>
     ${kicker(t('Flight team','飞行团队','Equipo de vuelo','Équipe de vol'))}
     <h2>${t('The ECO fleet','ECO 表演机群','La flota ECO','La flotte ECO')}</h2>
     <p>${h(t('From assembly in Nanjing to the final rehearsal, our team prepares the aircraft, animations and on-site performance.','从南京装配到现场联排，团队负责设备准备、图案动画与演出执行。','Desde el montaje en Nankín hasta el ensayo final, nuestro equipo prepara la flota, las animaciones y el espectáculo.','De l’assemblage à Nankin à la répétition générale, notre équipe prépare les appareils, les animations et la représentation.'))}</p></div>
     <dl class="spec-list">${fields.map(([k,v])=>`<div><dt>${k}</dt><dd>${h(v)}</dd></div>`).join('')}</dl>
   </div></section>
   ${galleryPreview(t('From workshop to show night','从车间到演出之夜','Del taller a la función','De l’atelier au spectacle'),'', [12,10,3])}
   ${comparison(t('Plan your date','安排演出日期','Elige la fecha','Préparez votre calendrier'),t('Choose a standalone drone performance or a coordinated finale.','选择独立无人机表演或烟花联动演出。','Elige una función de drones o un final combinado.','Choisissez entre une création de drones seuls et un final combiné.'),plans.slice(2))}
   ${faq(questions)}
   ${booking('contact?topic=drones',w.planShow,t('Where is your next event?','下一场演出在哪里？','¿Dónde será tu próximo evento?','Où aura lieu votre événement ?'),t('Send the venue, date and your idea for the sky.','告诉我们场地、日期和你心中的空中画面。','Indica el lugar, la fecha y tu idea para el espectáculo.','Indiquez le site, la date et la scène que vous imaginez.'))}`;
}
