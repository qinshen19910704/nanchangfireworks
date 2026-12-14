export const base = 'https://www.nanchangfireworks.com/';
export const brand = 'Nanchang Fireworks';
export const legal = 'Nanchang Fireworks Industries Co., Ltd';
export const email = 'qinshen@nanchangfireworks.com';
export const telephone = '+8613407910219';
export const phone = '+86\u00a0134\u00a00791\u00a00219';
export const languages = [
  { id:'en', html:'en', code:'EN', name:'English', og:'en_US' },
  { id:'zh', html:'zh-Hans', code:'中文', name:'简体中文', og:'zh_CN' },
  { id:'es', html:'es', code:'ES', name:'Español', og:'es_ES' },
  { id:'fr', html:'fr', code:'FR', name:'Français', og:'fr_FR' }
];
export const routes = {
  home:     ['index.html','zh.html','es.html','fr.html'],
  export:   ['fireworks-export.html','zh/fireworks-export.html','es/exportacion-pirotecnia.html','fr/export-feux-artifice.html'],
  catalog:  ['fireworks-catalog.html','zh/fireworks-catalog.html','es/catalogo-pirotecnia.html','fr/catalogue-feux-artifice.html'],
  oem:      ['private-label-fireworks.html','zh/private-label-fireworks.html','es/pirotecnia-marca-propia.html','fr/feux-artifice-marque-propre.html'],
  drones:   ['drone-light-shows.html','zh/drone-light-shows.html','es/espectaculos-de-drones.html','fr/spectacles-de-drones.html'],
  gallery:  ['gallery.html','zh/gallery.html','es/galeria.html','fr/galerie.html'],
  about:    ['about.html','zh/about.html','es/empresa.html','fr/entreprise.html'],
  contact:  ['contact.html','zh/contact.html','es/contacto.html','fr/contact.html']
};
export const canonical = (page,i) => base + (routes[page][i] === 'index.html' ? '' : routes[page][i]);

// Order for all localized copy is English, Simplified Chinese, Spanish, French.
export function words(t) {
  return {
    nav: {
      home: t('Home','首页','Inicio','Accueil'),
      export: t('Fireworks','烟花出口','Pirotecnia','Feux d’artifice'),
      catalog: t('Product catalog','产品目录','Catálogo','Catalogue'),
      oem: t('Private label','OEM 贴牌','Marca propia','Marque propre'),
      drones: t('Drone Shows','无人机表演','Drones','Drones'),
      gallery: t('Gallery','实景图库','Galería','Galerie'),
      about: t('About Us','关于我们','Empresa','Entreprise'),
      contact: t('Contact','联系团队','Contacto','Contact')
    },
    identity: t('Nanchang Fireworks','南昌烟花实业','Nanchang Fireworks','Nanchang Fireworks'),
    location: t('Liuyang, China','中国 · 浏阳','Liuyang, China','Liuyang, Chine'),
    address: t('No. 1 Jiangjun Road, Liuyang, Hunan 410300, China','中国湖南省浏阳市将军路 1 号，邮编 410300','N.º 1, Jiangjun Road, Liuyang, Hunan 410300, China','1, Jiangjun Road, Liuyang, Hunan 410300, Chine'),
    skip:t('Skip to content','跳至正文','Ir al contenido','Aller au contenu'),
    mainNav:t('Main navigation','主导航','Navegación principal','Navigation principale'),
    lang:t('Language','语言','Idioma','Langue'),
    menu:t('Menu','菜单','Menú','Menu'),
    quote:t('Get a quote','获取报价','Pedir presupuesto','Demander un devis'),
    quoteShort:t('Get a quote','获取报价','Presupuesto','Devis'),
    catalog:t('View catalog','浏览产品目录','Ver catálogo','Voir le catalogue'),
    request:t('Request full catalog','索取完整目录','Pedir catálogo completo','Recevoir le catalogue complet'),
    more:t('Explore fireworks','了解烟花出口','Ver pirotecnia','Découvrir les feux'),
    planShow:t('Plan a show','洽谈演出','Planificar un espectáculo','Organiser un spectacle'),
    moreShow:t('Explore drone shows','了解无人机表演','Ver espectáculos de drones','Découvrir les spectacles de drones'),
    moreOem:t('Explore private label','了解贴牌服务','Ver marca propia','Découvrir la marque propre'),
    moreAbout:t('About the company','了解公司','Conocer la empresa','Découvrir l’entreprise'),
    viewGallery:t('View gallery','查看实景图库','Ver galería','Voir la galerie'),
    showPhotos:t('Show gallery','演出实拍','Fotos de eventos','Photos des spectacles'),
    next:t('Next image','下一张','Imagen siguiente','Image suivante'),
    prev:t('Previous image','上一张','Imagen anterior','Image précédente'),
    close:t('Close','关闭','Cerrar','Fermer'),
    enlarge:t('Enlarge photo','查看大图','Ampliar foto','Agrandir la photo'),
    views:t('Featured scenes','精选主题','Escenas destacadas','Scènes à la une'),
    bread:t('Breadcrumb','页面路径','Ruta de navegación','Fil d’Ariane'),
    top:t('Back to top','回到顶部','Volver arriba','Haut de page'),
    jump:t('Scroll to explore','探索更多','Descubrir más','Découvrir la suite'),
    questions:t('Common questions','常见问题','Preguntas frecuentes','Questions fréquentes'),
    process:t('How it works','合作流程','Cómo trabajamos','Notre méthode'),
    getInTouch:t('Get in touch','联系我们','Contacto','Nous contacter'),
    services:t('Services','业务范围','Servicios','Services'),
    company:t('Company','公司信息','Empresa','Entreprise'),
    cta:t('Tell us about your project.','聊聊你的项目','Cuéntanos tu proyecto.','Parlons de votre projet.'),
    ctaText:t('Share your destination market or event location and the date you have in mind.','告诉我们出口目的地或演出场地，以及期望的交付或演出日期。','Indica el mercado de destino o el lugar del evento y la fecha prevista.','Précisez le marché de destination ou le lieu de l’événement et la date souhaitée.'),
    dateNotice:t('These are typical planning windows. We confirm your schedule after reviewing the brief. Shipping time is separate.','以上为通常的准备周期。实际排期需根据需求确认，不含运输时间。','Los plazos son orientativos. Confirmamos el calendario al revisar tu solicitud. El transporte se calcula aparte.','Ces délais sont indicatifs et hors transport. Nous confirmons les dates après étude de votre demande.'),
    unit:t('weeks','周','semanas','semaines'),
    labels:t(['Email','Phone','Office','Business name'],['邮箱','电话','办公地址','公司名称'],['Correo','Teléfono','Oficina','Razón social'],['E-mail','Téléphone','Bureau','Raison sociale']),
    categories:t('19 categories','19 个品类','19 categorías','19 catégories'),
    minOrder:t('One container','一个集装箱','Un contenedor','Un conteneur'),
    packageAlt:t('After Dark Pyro packaging design concept in navy and gold','After Dark Pyro 蓝金色包装设计概念图','Concepto de envase azul y dorado de After Dark Pyro','Maquette d’emballage bleu et or pour After Dark Pyro'),
    packageCaption:t('After Dark Pyro  /  Packaging concept','After Dark Pyro  /  包装设计示意','After Dark Pyro  /  Concepto de envase','After Dark Pyro  /  Maquette d’emballage'),
    galleryLabel:t('Field photography','现场实拍','Fotos de campo','Sur le terrain'),
    notes:t('The homepage scenes and packaging mockup are concept artwork. Gallery photographs are from our team.','首页主题画面及包装样稿为创意示意图，实景图库均为团队现场照片。','Las escenas de portada y la maqueta de envase son ilustrativas. La galería contiene fotos de nuestro equipo.','Les visuels d’accueil et la maquette d’emballage sont des illustrations. Les photos de la galerie proviennent de notre équipe.'),
    footerText:t('Founded in 1990 in China. Fireworks manufacturing, export and drone light shows.','南昌烟花实业成立于 1990 年，现主营烟花制造、出口与无人机灯光秀。','Empresa fundada en 1990, especializada en pirotecnia, exportación y espectáculos de drones.','Entreprise fondée en 1990, spécialisée dans la pyrotechnie, l’exportation et les spectacles de drones.'),
    photoCredit:t('Nanchang Fireworks photo archive','南昌烟花实业实拍资料','Archivo fotográfico de Nanchang Fireworks','Archives photo de Nanchang Fireworks'),
    timeframe:t('Typical lead time','参考周期','Plazo habitual','Délai indicatif')
  };
}

export function meta(t) {
  return {
    home: [
      t('Nanchang Fireworks | China Fireworks Manufacturer & Drone Shows','南昌烟花实业官网｜浏阳烟花生产出口与无人机灯光秀','Nanchang Fireworks | Pirotecnia y espectáculos de drones','Nanchang Fireworks | Feux d’artifice et spectacles de drones'),
      t('Nanchang Fireworks Industries manufactures and exports fireworks from Liuyang, China. Explore After Dark Pyro, private label products and custom drone light shows.','南昌烟花实业有限公司（Nanchang Fireworks）成立于 1990 年，主营湖南浏阳烟花制造与出口、After Dark Pyro 品牌及 OEM 贴牌服务，并承接无人机编队灯光秀和烟花联动演出。','Nanchang Fireworks fabrica y exporta pirotecnia desde Liuyang, China. Descubre After Dark Pyro, la fabricación con marca propia y los espectáculos de drones.','Nanchang Fireworks fabrique et exporte des feux d’artifice depuis Liuyang en Chine. Découvrez After Dark Pyro, la marque propre et les spectacles de drones.')
    ],
    export: [
      t('Liuyang Fireworks Manufacturer & Exporter | Nanchang Fireworks','浏阳烟花制造与出口｜南昌烟花实业 After Dark Pyro','Fabricante y exportador de pirotecnia china | Nanchang Fireworks','Fabricant et exportateur de feux d’artifice | Nanchang Fireworks'),
      t('Source consumer and professional fireworks from Liuyang. Compare export orders and OEM packaging, review typical lead times and request product documents.','面向海外烟花进口商、批发商和经销商，了解南昌烟花实业的浏阳烟花出口、整柜订购、贴牌包装、参考交期及产品文件。','Pirotecnia de consumo y profesional de Liuyang para importadores y distribuidores. Compara los pedidos por contenedor, la marca propia y los plazos.','Feux d’artifice de Liuyang pour importateurs et distributeurs. Comparez commandes par conteneur et marque propre, délais et documents disponibles.')
    ],
    catalog: [
      t('After Dark Pyro Fireworks Catalog | Nanchang Fireworks','After Dark Pyro 烟花产品目录｜南昌烟花实业','Catálogo de pirotecnia After Dark Pyro | Nanchang Fireworks','Catalogue de feux After Dark Pyro | Nanchang Fireworks'),
      t('Browse selected fireworks from the After Dark Pyro export range, from cakes and fountains to professional display effects. Request the catalog for your market.','浏览 After Dark Pyro 出口烟花产品系列，涵盖组合烟花、喷泉、旋转类和专业演出烟花等，按目的地市场索取产品目录、包装和分类资料。','Explora una selección de baterías, fuentes y efectos profesionales de After Dark Pyro. Solicita el catálogo y las fichas para tu mercado.','Découvrez les batteries, fontaines et effets professionnels de la gamme After Dark Pyro. Demandez le catalogue et les fiches adaptés à votre marché.')
    ],
    oem: [
      t('Private Label Fireworks & OEM Packaging | Nanchang Fireworks','烟花 OEM 贴牌与定制包装｜南昌烟花实业','Pirotecnia de marca propia y envases OEM | Nanchang Fireworks','Feux d’artifice en marque propre et OEM | Nanchang Fireworks'),
      t('Build a private label fireworks range with Nanchang Fireworks in Liuyang. Check artwork requirements, packing details, minimum order and OEM planning times.','为进口商和零售品牌提供烟花 OEM 贴牌服务。了解南昌烟花实业的包装图稿、品名确认、起订量和印刷排期，咨询适合目标市场的产品。','Prepara tu gama de pirotecnia con marca propia en Liuyang. Consulta los requisitos de diseño, formatos de envase, pedido mínimo y plazos de producción.','Créez votre gamme de feux d’artifice à Liuyang. Consultez les éléments graphiques à fournir, le conditionnement, le minimum de commande et les délais.')
    ],
    drones: [
      t('Drone Light Shows & Fireworks Finales | Nanchang Fireworks','无人机编队灯光秀与烟花联动演出｜南昌烟花实业','Espectáculos de drones y fuegos artificiales | Nanchang Fireworks','Spectacles de drones et feux d’artifice | Nanchang Fireworks'),
      t('Plan a custom drone light show for a festival, city celebration or brand launch with Nanjing Modern Drone. Explore choreography, crew photos and combined shows.','南京摩登航空与南昌烟花实业为城市庆典、文旅节庆与品牌活动提供无人机编队灯光表演及烟花联动服务。查看演出实拍、图案编排与项目准备周期。','Organiza con Nanjing Modern Drone un espectáculo de luces para festivales y eventos de marca. Consulta las coreografías, las fotos y las opciones con pirotecnia.','Préparez un spectacle de drones avec Nanjing Modern Drone pour un festival ou une inauguration. Découvrez les chorégraphies et les finales pyrotechniques.')
    ],
    gallery: [
      t('Drone Show Gallery: Singapore & Beyond | Nanchang Fireworks','新加坡滨海湾无人机灯光秀与团队实拍｜南昌烟花实业','Galería de drones en Singapur y otros escenarios | Nanchang Fireworks','Photos de spectacles de drones à Singapour | Nanchang Fireworks'),
      t('See original photos of the Marina Bay drone and fireworks show in Singapore, aerial formations, rehearsals and the Nanjing Modern Drone team at work.','查看南昌烟花实业团队实拍的新加坡滨海湾无人机与烟花联动、夜空编队图案、场地排练及南京无人机装配现场。','Fotos de nuestro equipo en Marina Bay, Singapur, con drones y fuegos artificiales, figuras luminosas, ensayos y montaje de drones en Nankín.','Photos de notre équipe à Marina Bay, Singapour. Retrouvez les figures lumineuses, les répétitions et l’assemblage des drones à Nankin.')
    ],
    about: [
      t('Nanchang Fireworks Industries Co., Ltd | About Us','关于南昌烟花实业有限公司｜Nanchang Fireworks Industries','Nanchang Fireworks Industries Co., Ltd | Empresa y marcas','Nanchang Fireworks Industries Co., Ltd | Entreprise et marques'),
      t('Founded in 1990, Nanchang Fireworks Industries is based in Liuyang, Hunan. Meet After Dark Pyro, Xiangxing, Yinhe, Fengxin and Nanjing Modern Drone.','南昌烟花实业有限公司（Nanchang Fireworks Industries Co., Ltd）始创于 1990 年，位于湖南浏阳。了解 After Dark Pyro、湘星、银河、丰鑫与南京摩登航空的业务。','Conoce Nanchang Fireworks Industries, fundada en 1990 y con sede en Liuyang, Hunan, y sus equipos de exportación, pirotecnia y espectáculos de drones.','Fondée en 1990 et basée à Liuyang, Hunan, Nanchang Fireworks Industries réunit After Dark Pyro, Xiangxing, Yinhe, Fengxin et Nanjing Modern Drone.')
    ],
    contact: [
      t('Contact Nanchang Fireworks | Catalogs & Show Quotes','联系南昌烟花实业｜烟花出口询价与无人机演出咨询','Contacto y presupuestos | Nanchang Fireworks','Contact et demande de devis | Nanchang Fireworks'),
      t('Contact Nanchang Fireworks Industries in Liuyang, China for the After Dark Pyro catalog, a private label quote or a drone show proposal. Call +86 134 0791 0219.','联系湖南浏阳南昌烟花实业有限公司，索取 After Dark Pyro 烟花产品目录、咨询贴牌出口或预约无人机表演方案。电话 +86 134 0791 0219，邮箱 qinshen@nanchangfireworks.com。','Contacta con Nanchang Fireworks en Liuyang para pedir el catálogo After Dark Pyro o un presupuesto de marca propia o de drones. Tel. +86 134 0791 0219.','Contactez Nanchang Fireworks à Liuyang pour obtenir le catalogue After Dark Pyro ou un devis de marque propre ou de spectacle. Tél. +86 134 0791 0219.')
    ]
  };
}
