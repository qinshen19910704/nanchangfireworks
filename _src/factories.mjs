import {panorama,caption,dial} from './views.mjs';
import { icon } from './icons.mjs';
import { escape as h } from './components.mjs';
import { ranges } from './catalog.mjs';
import {cover,launch,wings,nmd,pyro} from './experience.mjs';

export function fireworksPage(ctx,ui) {
 const {w,t,root}=ctx;
 const {link,button,heading,kicker,url,bread,booking,artwork}=ui;
 const title=t('Fireworks factory','浏阳烟花工厂','Fábrica de pirotecnia','Usine de feux d’artifice');
 const intro=t('In Liuyang, Hunan, we manufacture consumer and professional fireworks. Our factory produces both our After Dark Pyro range and private label collections.','在湖南浏阳，我们生产消费类烟花与专业演出烟花。工厂设有 After Dark Pyro 出口产品系列，也为客户提供自有品牌贴牌生产。','En Liuyang, Hunan, fabricamos pirotecnia de consumo y profesional. Nuestra fábrica produce tanto la gama After Dark Pyro como colecciones con la marca del cliente.','À Liuyang, dans le Hunan, nous fabriquons des feux grand public et professionnels. Notre usine produit la gamme After Dark Pyro ainsi que des collections sous la marque de nos clients.');
 const product=ranges(t);
 const sub=t('Our factory makes 19 categories of fireworks. Select one of the six featured groups to see the options in the catalog.','工厂产品覆盖 19 个品类。点击下方六个代表系列，查看对应的产品和定制选项。','Fabricamos 19 categorías de pirotecnia. Elige uno de estos seis grupos para ver sus opciones en el catálogo.','Notre usine fabrique 19 catégories de feux. Choisissez l’une de ces six familles pour découvrir les possibilités au catalogue.');
 const title2=t('Fireworks we make','我们生产的烟花','Nuestra producción','Nos gammes de feux');
 const craft=t('Production in Liuyang','浏阳制造','Producción en Liuyang','Fabriqué à Liuyang');
 const history=t('A view of Liuyang’s fireworks industry in 2010. Regional archive photograph.','浏阳烟花产业影像档案，摄于 2010 年。图为当地传统工坊，非本公司现厂区。','Taller tradicional de Liuyang en 2010. Fotografía de archivo regional.','Atelier traditionnel de Liuyang en 2010. Photographie des archives régionales.');
 const roles=t([
   ['After Dark Pyro','Our export brand brings consumer and professional ranges together. Choose a collection or ask about manufacturing with your own label.'],
   ['Xiangxing & Yinhe','Xiangxing focuses on stage effects. Yinhe makes professional display fireworks for large-scale performances.'],
   ['Fengxin','Our display designers compose fireworks sequences to music and work with our Nanjing crew on combined drone shows.']
 ],[
   ['After Dark Pyro 出口品牌','从现有烟花系列中选品，或与工厂团队沟通自有品牌的产品系列、包装语言与图稿。'],
   ['湘星与银河','湘星专注舞台特效产品，银河生产面向大型焰火表演的专业烟花。'],
   ['丰鑫音乐焰火','我们的焰火设计团队以音乐为线索编排演出，与南京团队共同完成烟花和无人机的联动。']
 ],[
   ['After Dark Pyro','Nuestra marca de exportación reúne productos de consumo y profesionales. Podemos fabricar también con tu propia marca.'],
   ['Xiangxing y Yinhe','Xiangxing se especializa en efectos escénicos. Yinhe fabrica fuegos artificiales profesionales para grandes eventos.'],
   ['Fengxin','Nuestros diseñadores crean secuencias musicales de pirotecnia con el equipo de Nankín para espectáculos combinados.']
 ],[
   ['After Dark Pyro','Notre marque export réunit des gammes grand public et professionnelles. Nous fabriquons aussi sous votre marque.'],
   ['Xiangxing et Yinhe','Xiangxing se spécialise dans les effets scéniques. Yinhe fabrique des feux professionnels pour les grands spectacles.'],
   ['Fengxin','Notre équipe crée des chorégraphies pyromusicales et coopère avec nos équipes de Nankin pour les spectacles combinés.']
 ]);
 const credit=t('Resized for the web','已压缩适配网页','Tamaño adaptado para la web','Image redimensionnée pour le web');
 const heritage=t('Our story began in 1990. In Liuyang, our teams work across fireworks manufacturing, packaging and the design of live displays.','南昌烟花实业创立于 1990 年。扎根浏阳的团队覆盖烟花制造、品牌包装和大型焰火演出设计。','Nuestra historia comenzó en 1990. En Liuyang reunimos la fabricación de pirotecnia, el diseño de envases y la creación de espectáculos.','Notre histoire commence en 1990. À Liuyang, nos équipes assurent la fabrication des feux, la création des emballages et la conception de spectacles.');
 return `<section class="plant-hero pyro-hero scene"><div class="scene-art">${panorama(ctx,'liuyang')}</div><div class="shell scene-shell">
  <div class="scene-copy">${bread()}${kicker(pyro+' · '+t('Liuyang, Hunan','中国 · 湖南浏阳','Liuyang, Hunan','Liuyang, Hunan'))}
   <h1>${title}</h1><p>${intro}</p>
   <div class="btn-row">${button('catalog',w.catalog,'white')+link('contact?topic=export',w.quote)}</div>
  </div><div class="plant-image"><div class="space-view space-bloom" data-stage="fireworks"></div>${launch(ctx)}</div>${caption(ctx)}</div></section>
  <section class="section manufacture shell" id="ranges">
   ${heading(w.categories,title2,sub)}
   <div class="effect-grid">${product.map(([key,name],n)=>`<a class="effect" href="${url('catalog#'+key)}">
       <div class="effect-shot"><span class="tile-effects fx-${n}"></span></div>
       <strong>${h(name)}${icon('northeast')}</strong></a>`).join('')}</div>
   <div class="line-menu">${button('catalog',w.catalog,'ink')}${link('contact?topic=catalog',w.request)}</div>
  </section>
  <section class="section production"><div class="shell split">
    <figure>${artwork('after-dark',w.packageAlt,'',false,true)}<figcaption>${w.packageCaption}</figcaption></figure>
    <div>${kicker('After Dark Pyro')}<h2>${t('Made under your label','你的品牌，工厂生产','Fabricación con tu marca','Fabriqué sous votre marque')}</h2>
    <p>${t('We manufacture your chosen range and adapt the names, packaging and graphics for your market. Our team confirms documents and production dates before the order goes ahead.','选定系列后，我们按目标市场定制品名、包装和图案。工厂团队在订单确认前核对文件与排期。','Fabricamos la gama elegida y adaptamos nombres, envases y gráficos a tu mercado. Confirmamos la documentación y las fechas antes de iniciar el pedido.','Nous fabriquons la gamme choisie et adaptons les noms, le conditionnement et les visuels à votre marché. Notre équipe confirme les documents et les délais avant la commande.')}</p>
    <div class="actions">${link('oem',w.moreOem)}${link('export',w.nav.export)}</div></div>
  </div></section>
  <section class="section shell divided local"><div>
    ${kicker(t('Industry heritage','产业沿革','Historia industrial','Histoire industrielle'))}<h2>${craft}</h2><p>${heritage}</p>
    <details class="archive-note">
     <summary>${t('Regional photo archive · 2010','浏阳产业影像档案 · 2010','Archivo regional · 2010','Archives régionales · 2010')}${icon('plus')}</summary>
     <figure><img src="${root}assets/factory/liuyang-commons-990.webp" width="990" height="613" alt="${history}" loading="lazy">
     <figcaption>${history}<br><a href="https://commons.wikimedia.org/wiki/File:Liuyang-Firework_production-China_-_panoramio.jpg" rel="noopener" target="_blank">Liuyang-Firework production-China</a> © HALUK COMERTEL · <a href="https://creativecommons.org/licenses/by/3.0/" rel="license noopener" target="_blank">CC BY 3.0</a> · ${credit}</figcaption></figure>
    </details>
   </div><div class="team-list">${roles.map(([name,copy],n)=>`<a href="${url(['export','catalog','drones#combined'][n])}"><small>0${n+1}</small><div><h3>${h(name)}</h3><p>${h(copy)}</p></div>${icon('northeast')}</a>`).join('')}</div>
  </section>
  ${booking('contact?topic=export',w.quote,t('Contact our fireworks factory','联系浏阳烟花工厂','Contacta con la fábrica de pirotecnia','Contactez notre usine de feux'),t('Tell us the destination, preferred range and delivery window.','告诉我们目标市场、意向系列和期望交期。','Indica el destino, la gama y la fecha de entrega.','Indiquez votre marché, la gamme et les délais souhaités.'))}`;
}

export function aircraftPage(ctx,ui) {
 const {w,t,photo,root}=ctx;
 const {link,button,kicker,heading,bread,plantPhoto,booking}=ui;
 const title=t('Show drone factory','表演无人机工厂','Fábrica de drones para espectáculos','Usine de drones de spectacle');
 const intro=t('At Nanjing Modern Drone Manufacture, we build the ECO series for synchronized light shows. Our factory team assembles and tests each drone in Nanjing, China.','南京摩登航空（Nanjing Modern Drone Manufacture）是南昌烟花实业旗下的表演无人机工厂。ECO 系列从整机装配到出厂测试，都由我们在南京完成。','Fabricamos la serie ECO en Nankín, China. Nuestro equipo de Nanjing Modern Drone Manufacture monta y prueba cada dron para espectáculos de luces sincronizados.','Nous fabriquons la série ECO à Nankin, en Chine. Notre équipe de Nanjing Modern Drone Manufacture assemble et teste chaque appareil pour les spectacles lumineux synchronisés.');
 const talk=t('Ask about ECO drones','咨询整机采购','Consultar sobre drones ECO','Demander un devis ECO');
 const tour=t('See the workshop','查看装配车间','Ver el taller','Voir l’atelier');
 const labels=t(['3D illustration','Workshop photo','Show fleet'],['3D 外观示意','车间实拍','演出机群'],['Modelo 3D','Taller','Flota'],['Modèle 3D','Atelier','Flotte']);
 const stages=t([
    ['Assembly in Nanjing','Our factory team assembles the ECO aircraft in-house. The same production line prepares units for the fleets used by our own show team.'],
    ['From testing to rehearsal','Each aircraft is tested before leaving the workshop. The performance team then rehearses the choreography with the fleet on site.']
 ],[
    ['南京工厂装配','从机体到整机，我们的南京团队负责 ECO 系列的装配。机群中每一架飞机都来自自有生产线。'],
    ['从测试到排练','整机在车间完成测试后交付。用于自有演出项目的机群，还会跟随表演团队在现场完成编队联排。']
 ],[
    ['Montaje en Nankín','Nuestro equipo monta los drones ECO en nuestra fábrica. Esta misma línea prepara los equipos que vuelan en nuestros espectáculos.'],
    ['De las pruebas al ensayo','Probamos cada dron antes de salir del taller. Para nuestros eventos, el equipo de vuelo ensaya la coreografía con la flota en el recinto.']
 ],[
    ['Assemblage à Nankin','Nous assemblons les drones ECO dans notre propre atelier, sur la ligne qui équipe notre flotte de spectacle.'],
    ['Des essais aux répétitions','Chaque appareil est testé avant de quitter l’atelier. Notre équipe de spectacle répète ensuite la chorégraphie avec la flotte sur le site.']
 ]);
 const specs=t([
   ['Manufacturer','Nanjing Modern Drone'],['Factory','Nanjing, Jiangsu, China'],['Aircraft weight','560 g'],['Flight time','Up to 25 minutes'],['Positioning','GPS, GLONASS, Galileo and BeiDou'],['Show formations','Hundreds to 1,000+ drones']
 ],[
   ['制造团队','南京摩登航空'],['生产基地','中国 · 江苏南京'],['单机重量','560 克'],['续航时间','最长 25 分钟'],['定位系统','GPS、GLONASS、伽利略、北斗'],['演出规模','数百架至 1,000 架以上']
 ],[
   ['Fabricante','Nanjing Modern Drone'],['Fábrica','Nankín, Jiangsu, China'],['Peso del dron','560 g'],['Autonomía','Hasta 25 minutos'],['Posicionamiento','GPS, GLONASS, Galileo y BeiDou'],['Formaciones','De cientos a más de 1.000 drones']
 ],[
   ['Fabricant','Nanjing Modern Drone'],['Usine','Nankin, Jiangsu, Chine'],['Poids du drone','560 g'],['Autonomie','Jusqu’à 25 minutes'],['Positionnement','GPS, GLONASS, Galileo et BeiDou'],['Formations','Des centaines à plus de 1 000 drones']
 ]);
 return `<section class="plant-hero air-hero scene"><div class="shell scene-shell">
   <div class="scene-copy">${bread()}${kicker(t('Nanjing, Jiangsu','中国 · 江苏南京','Nankín, Jiangsu','Nankin, Jiangsu'))}
   <h1>${title}</h1><p>${intro}</p>
   <div class="btn-row">${button('contact?topic=hardware',talk)+link('#workshop',tour)}</div></div>
   <div class="factory-model"><div class="machine-views">
    <div id="model-0" class="line-art product-stage"><div class="product-brand">${wings(root,true)}</div>${dial()}${cover(ctx,'eco')}${launch(ctx,true)}</div>
    <div id="model-1">${plantPhoto('factory_assembly2')}</div>
    <div id="model-2">${plantPhoto('drone_daylight_array')}</div>
   </div><div class="switch js-only" role="group" aria-label="ECO">
      ${labels.map((s,n)=>`<button type="button" aria-pressed="${n===0}" data-switch="${n}" aria-controls="model-${n}">${s}</button>`).join('')}
   </div></div>
  </div></section>
  <section class="section shell split eco" id="eco"><figure>${ui.photograph('drone_takeoff')}<figcaption>${photo.photos[2].title} · ECO</figcaption></figure>
   <div>${kicker(nmd)}<h2>${t('ECO series','ECO 系列','Serie ECO','Série ECO')}</h2>
    <dl class="spec-list">${specs.map(([name,value])=>`<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>
    ${link('contact?topic=hardware',t('Request product information','索取机型资料','Pedir la ficha del modelo','Demander la fiche produit'))}
   </div>
  </section>
  <section class="section workshop" id="workshop"><div class="shell">
   ${heading(t('Factory photography','工厂实拍','Fotos de fábrica','Photos d’usine'),t('Inside our Nanjing factory','走进南京生产车间','Dentro de nuestra fábrica de Nankín','Dans notre usine de Nankin'),'',link('gallery?view=team',w.viewGallery))}
   <div class="process-images">${stages.map(([name,body],n)=>`<article>${plantPhoto(n?'factory_assembly2':'factory_assembly1')}<h3>${name}</h3><p>${body}</p></article>`).join('')}</div>
  </div></section>
  <section class="section shell split fleet">
    <div>${kicker(w.nav.drones)}<h2>${t('Our drones in flight','我们的机群在现场','Nuestros drones en vuelo','Nos drones en vol')}</h2>
      <p>${t('Our own show team flies the aircraft we manufacture. Explore stand-alone formations and our joint performances with the Liuyang fireworks team.','演出团队使用自家工厂制造的无人机，可独立完成空中编队，也能与浏阳的焰火设计团队合作演出。','Nuestro equipo utiliza drones de fabricación propia tanto en espectáculos de luces como en producciones con el equipo de pirotecnia de Liuyang.','Notre équipe utilise nos propres drones pour les spectacles lumineux et les productions avec l’équipe pyrotechnique de Liuyang.')}</p>
      ${link('drones',w.moreShow)}
    </div><figure>${plantPhoto('drone_stadium_rows1')}<figcaption>${photo.photos[13].title}</figcaption></figure>
  </section>
  ${booking('contact?topic=hardware',talk,t('Equip your show team','直接向工厂咨询设备','Equipa a tu equipo','Équipez votre troupe'),t('Tell us how many aircraft you are considering, the destination and the delivery window.','请告诉我们所需机队数量、交付地点和期望交期。','Indica la cantidad de drones, el destino y el plazo de entrega.','Précisez le nombre de drones, la destination et les délais souhaités.'))}`;
}
