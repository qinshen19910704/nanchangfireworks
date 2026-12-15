import {icon} from './icons.mjs';
import {escape as h} from './components.mjs';

// These are representative groups from the existing website, not a stock feed.
export function ranges(t) {
 return [
  ['cakes',t('Fireworks cakes','组合烟花','Baterías de fuegos artificiales','Batteries de feux d’artifice'),
    t('Assorted effects in a single retail line. Ask for the current selection, sizes and packaging options.','面向零售系列的组合烟花，可按市场索取可选效果、包装规格与系列资料。','Combinaciones de efectos para una misma línea comercial. Consulta los formatos y envases disponibles.','Des effets variés dans une même gamme. Demandez la sélection, les formats et les emballages disponibles.')],
  ['fountains',t('Fountains','喷泉类烟花','Fuentes','Fontaines'),
    t('Explore fountain ranges for retail assortments and professional displays. Ask for options by market.','涵盖零售与专业演出系列。请注明销售或演出市场，便于团队整理相应产品。','Gamas para surtidos minoristas y espectáculos profesionales. Consulta las opciones para tu mercado.','Gammes destinées à la vente au détail et aux spectacles professionnels. Consultez les options par marché.')],
  ['rockets',t('Rockets & missile cakes','升空类与火箭组合','Cohetes y baterías de silbadores','Fusées et batteries sifflantes'),
    t('Compare individual product lines and assortment packs, including private label availability.','可按单品或系列套装对比，了解可选规格与自有品牌包装。','Compara las referencias individuales, los surtidos y las opciones de marca propia.','Comparez les références à l’unité, les assortiments et les possibilités de marque propre.')],
  ['spinners',t('Spinners & wheels','旋转类与转轮','Girasoles y ruedas','Soleils et roues'),
    t('Rotating ground effects for seasonal ranges. Request a list of available styles and pack formats.','适合节庆系列的旋转类烟花，可索取现有款式和包装组合信息。','Efectos giratorios para colecciones de temporada. Solicita los modelos y formatos de envase.','Effets tournants pour collections saisonnières. Demandez les modèles et les formats de conditionnement.')],
  ['firecrackers',t('Firecrackers & bangers','爆竹与鞭炮','Petardos y tracas','Pétards et chapelets'),
    t('Ask which traditional ranges and pack designs are available for your destination country.','按目的地市场了解可供选择的传统节庆系列、包装形式及产品资料。','Consulta las líneas tradicionales y los diseños de envase disponibles para el país de destino.','Renseignez-vous sur les gammes traditionnelles et les emballages disponibles pour votre pays.')],
  ['display',t('Display shells & stage effects','专业演出与舞台特效','Carcasas y efectos de escenario','Bombes de spectacle et effets de scène'),
    t('For professional display and stage teams. Explore Yinhe display fireworks and Xiangxing stage effects.','面向专业演出与舞台团队，了解银河的专业礼花系列和湘星的舞台特效产品。','Para profesionales de espectáculos. Descubre la pirotecnia de Yinhe y los efectos escénicos de Xiangxing.','Pour les professionnels du spectacle. Découvrez les feux de Yinhe et les effets de scène de Xiangxing.')]
 ];
}

export function catalogPage(ctx,ui) {
 const {t,w,root}=ctx;
 const {pageHero,heading,link,url,kicker,booking,packaging}=ui;
 const title=t('Fireworks catalog','烟花产品目录','Catálogo de pirotecnia','Catalogue de feux d’artifice');
 const description=t(
    'Explore a selection from our 19 product categories. Choose the ranges that interest you and request the After Dark Pyro catalog for your market.',
    '浏阳工厂的 19 个品类中，以下为代表系列。勾选感兴趣的产品，向南昌烟花实业索取适合目的地市场的 After Dark Pyro 产品目录。',
    'Explora una selección de nuestras 19 categorías. Marca las gamas que te interesan y pide el catálogo After Dark Pyro para tu mercado.',
    'Découvrez une sélection parmi nos 19 catégories. Choisissez les gammes qui vous intéressent et demandez le catalogue After Dark Pyro adapté à votre marché.'
 );
 const label=t('Select product ranges','选择产品系列','Selecciona las gamas','Sélectionnez les gammes');
 const selected=t('Selected','已选','Selección','Sélection');
 const all=t('No selection needed for the full catalog.','如需完整目录，无需勾选。','Para el catálogo completo, no hace falta seleccionar.','Pour le catalogue complet, aucune sélection n’est nécessaire.');
 const collection = ranges(t);
 const printTitle=t('Need your own packaging?','需要定制包装？','¿Necesitas tu propio envase?','Besoin d’un emballage personnalisé ?');
 const printIntro=t(
    'For your own brand, ask about product naming, artwork review and packaging options. We’ll identify which of your chosen ranges support private labels.',
    '我们可以与你核对哪些产品系列支持贴牌，并一起确认自有品名、品牌图案与包装方案。',
    'Consulta los nombres, el diseño y los formatos de envase. Confirmamos cuáles de las gamas elegidas admiten tu marca.',
    'Discutez du nom des produits, du graphisme et des emballages. Nous vérifions quelles gammes acceptent votre marque.'
 );
 return `${pageHero({title,description,tag:'After Dark Pyro'})}
    <form class="order-selection shell" method="get" action="${url('contact')}">
     <input type="hidden" name="topic" value="catalog">
     <fieldset><legend class="sr">${label}</legend>
      <div class="selection-head"><h2>${t("Choose by effect","按效果选择系列","Elige por efecto","Choisissez par effet")}</h2><div class="view-modes js-only" role="group" aria-label="${t("Catalog layout","目录排版","Vista del catálogo","Affichage du catalogue")}">
        <button type="button" data-layout="cards" aria-pressed="true">${icon('grid')}${t("Grid","大图","Cuadrícula","Grille")}</button>
        <button type="button" data-layout="list" aria-pressed="false">${icon('menu')}${t("List","列表","Lista","Liste")}</button></div></div>
      <div class="range-grid">${collection.map(([id,name,text],n)=>`<label id="${id}" class="range range-${id}">
        <input name="range[]" type="checkbox" value="${id}" aria-label="${h(name)}">
        <span class="tick">${icon('check')}${icon('plus')}</span>
        <span class="range-graphic" aria-hidden="true"><span>0${n+1}</span>
         <span class="tile-effects fx-${n}"></span>
        </span>
        <span class="range-body"><strong>${h(name)}</strong><span>${h(text)}</span></span></label>`).join('')}</div>
     </fieldset>
     <div class="selection-actions">
       <div><span class="js-only">${selected} <output data-total aria-live="polite">0</output> / ${collection.length}</span><p>${h(all)}</p></div>
       <button type="submit" class="btn primary" data-request="${t('Request selected ranges','索取已选系列资料','Pedir selección','Demander la sélection')}" data-all="${w.request}"><span>${w.request}</span>${icon('arrow')}</button>
     </div>
     <noscript><p>${t('List your preferred ranges in your email.','请在邮件中注明所需系列。','Indica las gamas en tu correo.','Précisez les gammes dans votre e-mail.')}</p></noscript>
    </form>
    <section class="section paper"><div class="shell divided">
       <div>${kicker(t('For buyers','采购资料','Para compradores','Pour les acheteurs'))}<h2>${t('What comes with the catalog?','还可以索取哪些资料？','¿Qué incluye el catálogo?','Que contient le catalogue ?')}</h2></div>
       <div class="catalog-notes"><p>${h(t('Along with the product list, you can request the item sheets, pack sizes and available classification records for your destination. Tell us if your business needs a specific document before placing an order.','除产品清单外，还可按需求索取产品规格书、包装规格及目标市场对应的分类文件。如有指定文件要求，请提前注明。','Puedes pedir fichas de producto, formatos de envase y documentos de clasificación para tu destino. Indica si necesitas algún documento concreto antes del pedido.','Vous pouvez demander les fiches, les formats de conditionnement et les documents de classification pour votre marché. Signalez tout besoin de document particulier avant la commande.'))}</p>
       ${link('export#compliance',t('View export documentation','了解出口资料','Ver documentación de exportación','Consulter les documents export'))}</div>
    </div></section>
    ${packaging(printTitle,printIntro,link('oem',w.moreOem))}`;
}
