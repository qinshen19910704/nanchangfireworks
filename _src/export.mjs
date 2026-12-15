import {panorama} from './views.mjs';
import {escape as h} from './components.mjs';

export function exportPage(ctx,ui) {
  const {w,t,plans}=ctx;
  const {pageHero,link,button,kicker,comparison,faq,steps,booking,heading}=ui;
  const title=t('Factory export orders','烟花工厂出口','Pedidos de exportación','Commandes à l’export');
  ctx.serviceTitle=title;
  const description=t(
    'Nanchang Fireworks supplies importers and distributors in the Americas, Europe and Asia. Our Liuyang range covers 19 categories of consumer and professional fireworks.',
    '南昌烟花实业从湖南浏阳向美洲、欧洲和亚洲的进口商与经销商供应烟花。产品涵盖消费类和专业燃放类，共 19 个品类。',
    'Nanchang Fireworks abastece a importadores y distribuidores de América, Europa y Asia. Nuestra gama de Liuyang abarca 19 categorías de pirotecnia de consumo y profesional.',
    'Nanchang Fireworks fournit des importateurs et distributeurs en Amérique, en Europe et en Asie. Notre gamme de Liuyang couvre 19 catégories de feux grand public et professionnels.'
  );
  const optionsTitle = t('Choose a range or build your brand','选择现有系列或打造自有品牌','Elige una gama o crea tu marca','Choisissez une gamme ou créez votre marque');
  const optionsDesc = t(
    'Start with the destination country. We match the product list, packaging and documents to the market you supply.',
    '告诉我们目的地国家或地区。团队会根据当地市场整理可选产品、包装方式与对应资料。',
    'Empieza por el país de destino. Seleccionamos productos, envases y documentos en función del mercado al que abasteces.',
    'Indiquez le pays de destination. Nous adaptons la liste des références, les emballages et les documents au marché concerné.'
  );
  const stepsText = t([
    ['Choose your range','Send the market, categories and expected volume. We put together a shortlist with packing information.'],
    ['Confirm the order','Review the item list, price, artwork if needed, and available documents before confirming production.'],
    ['Arrange dispatch','We coordinate inspection and packing and confirm the shipment schedule and documents with your team.']
  ],[
    ['确认选品','提供目标市场、感兴趣的品类和预计采购量。我们按需求整理可选清单和装箱信息。'],
    ['核对订单','生产前核对货号、价格、可提供的文件。如需定制包装，一并确认图稿。'],
    ['安排发运','协调验货与装箱，和你的团队核对出运日期与随货文件。']
  ],[
    ['Selecciona la gama','Indica mercado, categorías y volumen previsto. Preparamos una selección con los datos de embalaje.'],
    ['Confirma el pedido','Antes de producir, revisa las referencias, el precio, los diseños y la documentación disponible.'],
    ['Prepara el envío','Coordinamos la inspección y el embalaje y confirmamos con tu equipo el calendario y los documentos del envío.']
  ],[
    ['Choisir les références','Indiquez le marché, les catégories et le volume souhaité. Nous préparons une sélection avec les données de conditionnement.'],
    ['Valider la commande','Vérifiez les références, les prix, les visuels éventuels et les documents disponibles avant la production.'],
    ['Préparer l’expédition','Nous coordonnons le contrôle et l’emballage, puis confirmons les dates et les documents avec votre équipe.']
  ]);
  const docs = t([
    ['Product sheets','Ask for item references, dimensions, packing configurations and the classification for each selected product.'],
    ['Market documents','If your buyer needs CE documentation for F2, F3 or F4 items, or AFSL records, tell us which references and destination to check.'],
    ['Transport information','Ask us to confirm the transport classification and packing information for the specific order. These details vary by product.']
  ],[
    ['产品规格书','按货号索取产品尺寸、包装规格、装箱方式及相应的产品分类信息。'],
    ['目标市场文件','如需核对 F2、F3 或 F4 产品的 CE 资料，或查询 AFSL 相关文件，请提供产品清单和目的地市场。'],
    ['运输信息','针对具体订单确认运输分类和包装资料。不同产品所对应的文件可能不同。']
  ],[
    ['Fichas de producto','Pide las referencias, dimensiones, formatos de embalaje y clasificación de los artículos elegidos.'],
    ['Documentos por mercado','Si necesitas documentación CE para F2, F3 o F4 o registros AFSL, indica qué referencias y destino debemos comprobar.'],
    ['Datos de transporte','Pide la clasificación de transporte y los datos de embalaje del pedido concreto. Varían según el producto.']
  ],[
    ['Fiches produits','Demandez les références, les dimensions, le conditionnement et la classification de chaque article retenu.'],
    ['Documents par marché','Pour les documents CE des articles F2, F3 ou F4 ou les dossiers AFSL, indiquez les références et la destination à vérifier.'],
    ['Données de transport','Demandez la classification de transport et le conditionnement de la commande précise. Ces données varient selon les articles.']
  ]);
  const questions = t([
    ['What is the minimum export order?','The standard minimum is one container for both our catalog range and private label orders. Send your planned mix so the team can review packing and quantities.'],
    ['Can I order under my own brand?','Yes. You can add your product names and artwork to selected lines. For an OEM quote, share your market, the items you are considering and your target delivery date.'],
    ['How long should I allow for my first order?','Allow roughly 4–6 weeks for catalog orders and 6–8 weeks for private label orders, plus shipping. Your final schedule depends on the selection and artwork approval.']
  ],[
    ['烟花出口的起订量是多少？','常规目录产品与 OEM 贴牌订单均为一个集装箱起订。可先发来意向品类与数量，由团队核对配货和装箱信息。'],
    ['可以使用自己的品牌吗？','可以。部分系列支持自有品名和包装图案。询价时请提供目标市场、意向产品与预计交货日期。'],
    ['首次订货要预留多久？','目录产品一般需要 4 至 6 周，贴牌订单一般需要 6 至 8 周，另计运输时间。最终交期与选品、图稿确认进度有关。']
  ],[
    ['¿Cuál es el pedido mínimo de exportación?','El mínimo habitual es un contenedor, tanto para artículos de catálogo como de marca propia. Envíanos tu selección para revisar cantidades y embalajes.'],
    ['¿Puedo utilizar mi marca?','Sí. Algunas líneas admiten tus nombres y diseños. Para preparar el presupuesto OEM necesitamos el mercado, las referencias y la fecha prevista.'],
    ['¿Cuánto tiempo necesito para el primer pedido?','Calcula entre 4 y 6 semanas para el catálogo y entre 6 y 8 para marca propia, más el transporte. Confirmamos el plazo según la selección y la aprobación del diseño.']
  ],[
    ['Quel est le minimum de commande à l’export ?','Le minimum habituel est d’un conteneur, sur catalogue comme en marque propre. Envoyez votre sélection pour vérifier les quantités et le conditionnement.'],
    ['Puis-je utiliser ma propre marque ?','Oui. Certaines gammes acceptent vos noms de produits et visuels. Pour le devis OEM, indiquez le marché, les références et la date de livraison visée.'],
    ['Quel délai prévoir pour une première commande ?','Comptez environ 4 à 6 semaines sur catalogue ou 6 à 8 semaines en marque propre, hors transport. Le délai dépend des articles retenus et de la validation graphique.']
  ]);
  return `${pageHero({title,description,tag:'After Dark Pyro',actions:button('catalog',w.catalog)+button('contact?topic=export',w.quote,'ghost','northeast')})}
    ${comparison(optionsTitle,optionsDesc,plans.slice(0,2))}
    ${steps(t('Your export order','烟花出口流程','Tu pedido de exportación','Votre commande à l’export'),stepsText)}
    <section class="section docs" id="compliance"><div class="port">${panorama(ctx,'passage',true)}<span>${t('Shipping illustration','海运场景示意','Ilustración del transporte','Illustration du transport')}</span></div>
     <div class="shell divided">
      <div>${kicker(t('Documentation','出口资料','Documentación','Documentation'))}
       <h2>${h(t('Documents for your market','按市场核对产品文件','Documentos para tu mercado','Documents pour votre marché'))}</h2>
       <p>${h(t('We check availability by item and destination. Include any document requirements with your inquiry.','我们会逐项核对目的地和产品可提供的材料。请在询盘中注明你需要的文件。','Comprobamos la disponibilidad por artículo y destino. Indica los documentos que necesitas en tu consulta.','Nous vérifions la disponibilité par référence et par destination. Précisez les documents souhaités dans votre demande.'))}</p>
       ${link('contact?topic=export',w.getInTouch)}
      </div>
      <div class="info-list">${docs.map(([title,body])=>`<article><h3>${h(title)}</h3><p>${h(body)}</p></article>`).join('')}</div>
     </div>
    </section>
    ${faq(questions)}
    ${booking('contact?topic=export',w.quote,t('What market do you supply?','你面向哪个市场？','¿A qué mercado te diriges?','Quel est votre marché ?'),t('Tell us your destination, preferred categories and target arrival date.','请告诉我们目的地、感兴趣的品类和希望到货的日期。','Indica el destino, las categorías y la fecha de llegada prevista.','Indiquez la destination, les catégories et la date d’arrivée souhaitée.'))}`;
}

export function oemPage(ctx,ui) {
  const {t,w}=ctx;
  const {pageHero,steps,link,kicker,artwork,button,faq,booking}=ui;
  const title=t('Private label fireworks','烟花 OEM 贴牌','Pirotecnia de marca propia','Feux d’artifice en marque propre');
  ctx.serviceTitle=title;
  const description=t(
    'Select an existing fireworks line and give it your brand name, artwork and packaging. Our Liuyang team works with importers, distributors and retail brands.',
    '从已有烟花系列中选品，定制品牌名称、图案与包装。浏阳团队为进口商、经销商和零售品牌提供选品及包装对接服务。',
    'Elige una línea existente y personaliza el nombre, el diseño y el envase. Nuestro equipo de Liuyang trabaja con importadores, distribuidores y marcas minoristas.',
    'Choisissez une gamme existante et personnalisez le nom, le visuel et l’emballage. Notre équipe de Liuyang accompagne importateurs, distributeurs et enseignes.'
  );
  const fields=t([
    ['Market','Destination country and packaging language'],
    ['Range','Product categories or catalog references'],
    ['Design','Brand files, colors, names and any label text'],
    ['Schedule','Order volume and target arrival date']
  ],[
    ['销售市场','目的地国家或地区与包装语言'],
    ['产品范围','意向品类或目录货号'],
    ['品牌设计','品牌标志、配色、品名及包装文字'],
    ['交付安排','预计订购量与期望到货日期']
  ],[
    ['Mercado','País de destino e idioma del envase'],
    ['Gama','Categorías o referencias del catálogo'],
    ['Diseño','Logotipo, colores, nombres y textos de etiqueta'],
    ['Calendario','Volumen previsto y fecha de llegada']
  ],[
    ['Marché','Pays de destination et langue de l’emballage'],
    ['Gamme','Catégories ou références du catalogue'],
    ['Identité','Logo, couleurs, noms et textes des étiquettes'],
    ['Calendrier','Volume prévu et date d’arrivée souhaitée']
  ]);
  const timeline=t([
    ['Select the line','We review the available range, quantities and packaging options for your destination.'],
    ['Approve the artwork','Your team checks the product name, graphics, language and packing details before the print run.'],
    ['Confirm production','After artwork approval, we confirm the production, inspection and dispatch schedule with you.']
  ],[
    ['确定产品系列','根据目标市场，与你核对可选品类、数量和包装方案。'],
    ['确认印前图稿','交付印刷前，由你的团队最终确认品名、图案、语言和包装信息。'],
    ['对接生产排期','图稿确认后，我们与你核对生产、验货和发运安排。']
  ],[
    ['Seleccionar la gama','Revisamos las líneas disponibles, las cantidades y los envases para tu destino.'],
    ['Aprobar el diseño','Tu equipo comprueba nombres, gráficos, idioma y datos de embalaje antes de imprimir.'],
    ['Confirmar la producción','Tras tu aprobación, coordinamos las fechas de producción, inspección y envío.']
  ],[
    ['Choisir la gamme','Nous examinons les lignes disponibles, les volumes et les emballages pour votre destination.'],
    ['Valider les visuels','Votre équipe vérifie les noms, le graphisme, la langue et le conditionnement avant impression.'],
    ['Confirmer la production','Une fois les visuels approuvés, nous confirmons les dates de production, de contrôle et d’expédition.']
  ]);
  const questions=t([
    ['What is the usual OEM lead time?','Plan for approximately 6–8 weeks, excluding shipping. Artwork changes and product selection can affect the schedule. The standard starting quantity is one container.'],
    ['Do I need finished artwork to ask for a price?','You can start with your brand idea, target market and preferred categories. Tell us which design files you already have so we can confirm what is still needed.'],
    ['Can I use the After Dark Pyro brand instead?','Yes. If you prefer the existing export brand, ask for our After Dark Pyro catalog for your market.']
  ],[
    ['贴牌的起订量和周期是多少？','常规一个集装箱起订，准备周期约 6 至 8 周，另计运输时间。图稿调整或选品变化可能影响排期。'],
    ['还没有完整图稿，可以先询价吗？','可以。请先提供品牌想法、目标市场和意向品类，并说明已有的设计文件，方便团队核对需要补充的内容。'],
    ['可以直接沿用 After Dark Pyro 品牌吗？','可以。如希望使用现有出口品牌，请索取对应市场的 After Dark Pyro 产品目录。']
  ],[
    ['¿Cuál es el plazo habitual para OEM?','Calcula de 6 a 8 semanas, sin transporte. Los cambios de diseño y la selección pueden afectar al calendario. El mínimo habitual es un contenedor.'],
    ['¿Necesito el diseño definitivo para pedir precio?','Puedes empezar con la idea de marca, el mercado y las categorías. Indica qué archivos tienes para comprobar qué falta.'],
    ['¿Puedo utilizar la marca After Dark Pyro?','Sí. Si prefieres nuestra marca de exportación, pide el catálogo After Dark Pyro para tu mercado.']
  ],[
    ['Quel est le délai habituel pour une commande OEM ?','Prévoyez 6 à 8 semaines hors transport. Le choix des articles et les modifications graphiques influent sur les dates. Le minimum habituel est d’un conteneur.'],
    ['Faut-il des visuels définitifs pour un devis ?','Présentez votre idée, votre marché et les catégories envisagées. Indiquez les fichiers disponibles pour que nous puissions préciser les éléments à compléter.'],
    ['Puis-je choisir la marque After Dark Pyro ?','Oui. Si vous préférez notre marque export, demandez le catalogue After Dark Pyro pour votre marché.']
  ]);
  return `${pageHero({title,description,tag:'OEM',actions:button('contact?topic=oem',w.quote)+button('catalog',w.catalog,'ghost','')})}
    <section class="section order-brief"><div class="shell divided"><div>
       ${kicker(t('Before you inquire','询价准备','Antes de consultar','Avant la demande'))}
       <h2>${t('What to include','准备哪些信息？','Qué incluir','Les éléments à fournir')}</h2>
       <p>${h(t('A short brief is enough for a first conversation. We can review artwork files separately by email.','初次联系只需简单描述需求。图稿文件可在后续邮件中另行核对。','Para empezar, basta con un breve resumen. Podemos revisar los diseños por correo.','Un court descriptif suffit pour commencer. Nous pourrons étudier les fichiers graphiques par e-mail.'))}</p>
       ${link('export#compliance',t('Market documentation','了解目标市场文件','Documentación por mercado','Documents par marché'))}
      </div><dl class="spec-list">${fields.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></section>
    ${steps(t('From selection to print','从选品到印刷','De la selección a la impresión','Du choix à l’impression'),timeline)}
    ${faq(questions)}
    ${booking('contact?topic=oem',w.quote)}`;
}
