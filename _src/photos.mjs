export function photography(t) {
  const groups = {
    all:t('All photos','全部照片','Todas las fotos','Toutes les photos'),
    shows:t('Performances','空中表演','Espectáculos','Spectacles'),
    field:t('On site','演出现场','Preparativos','Sur place'),
    team:t('Team & workshop','团队与工厂','Equipo y taller','Équipe et atelier')
  };
  const photos = [
    ['drone_hero','shows',929,491,t('Marina Bay, Singapore','新加坡 · 滨海湾','Marina Bay, Singapur','Marina Bay, Singapour'),t('A ray of turquoise lights above Marina Bay Sands alongside fireworks','新加坡滨海湾金沙上空，青色鳐鱼无人机图案与焰火同框','Una mantarraya de luces turquesa y fuegos artificiales sobre Marina Bay Sands','Une raie de lumières turquoise et des feux d’artifice au-dessus de Marina Bay Sands')],
    ['drone_campus_dragon','shows',801,541,t('Dragon in the sky','空中游龙','Dragón en el cielo','Dragon dans le ciel'),t('Blue and violet drones trace a dragon above the city','蓝紫色无人机在城市上空组成游龙','Drones azules y violetas dibujan un dragón sobre la ciudad','Des drones bleus et violets dessinent un dragon au-dessus de la ville')],
    ['drone_takeoff','field',802,479,t('Before takeoff','起飞前夕','Antes del despegue','Avant le décollage'),t('An illuminated show drone in front of the fleet at dusk','暮色下亮灯待飞的表演无人机','Un dron iluminado delante de la flota al anochecer','Un drone illuminé devant la flotte au crépuscule')],
    ['drone_campus_hands','shows',844,541,t('A world in our hands','掌上的地球','El mundo en las manos','La Terre entre les mains'),t('Drones form a blue globe between two bright hands','无人机组成双手与蓝色地球','Drones en forma de globo terráqueo entre dos manos luminosas','Un globe bleu entre deux mains lumineuses formées par des drones')],
    ['drone_team_seasia','team',1606,1205,t('Southeast Asia crew','东南亚项目团队','Equipo en el Sudeste Asiático','Équipe en Asie du Sud-Est'),t('The event crew stands behind rows of blue lights at night','现场团队在蓝色无人机阵列后合影','Equipo de producción detrás de las filas de luces azules','Équipe de production derrière des rangées de lumières bleues')],
    ['drone_westin','shows',1262,749,t('A festive night at the Westin','威斯汀酒店节庆夜','Noche de fiesta en el Westin','Soirée festive au Westin'),t('Two golden bells and a red bow over the illuminated hotel','金色铃铛与红色蝴蝶结悬在酒店上空','Campanas doradas con un lazo rojo sobre el hotel iluminado','Cloches dorées et nœud rouge au-dessus de l’hôtel illuminé')],
    ['drone_deploy_gold','field',737,980,t('Macau at dusk','澳门日暮','Atardecer en Macao','Crépuscule à Macao'),t('Golden rows of show drones against the Macau skyline','澳门天际线前呈金色排列的表演无人机','Filas doradas de drones ante el perfil urbano de Macao','Rangées dorées de drones devant les immeubles de Macao')],
    ['drone_team_singapore','team',902,1205,t('Singapore crew','新加坡演出团队','Equipo de Singapur','Équipe à Singapour'),t('The flight team at Marina Bay with the blue-lit fleet','滨海湾的飞行团队与亮着蓝光的机群','El equipo de vuelo con la flota iluminada en Marina Bay','L’équipe de vol à Marina Bay devant la flotte éclairée en bleu')],
    ['drone_campus_stars','shows',833,541,t('Stars and comets','星与流光','Estrellas y cometas','Étoiles et comètes'),t('A multicolored constellation made of drone lights','彩色无人机组成的星空图案','Constelación de luces de drones de varios colores','Constellation multicolore dessinée par des drones')],
    ['drone_control_station','team',1507,978,t('Show crew','现场执行','Equipo de vuelo','Équipe de vol'),t('Crew members at the outdoor control desk','团队在户外工作台前','Técnicos en la mesa de control al aire libre','Membres de l’équipe au poste de contrôle en plein air')],
    ['drone_daylight_array','field',1298,950,t('Daylight rehearsal','白天排练','Ensayo de día','Répétition en journée'),t('A large drone array on a sports field before the show','演出前布置在运动场上的无人机阵列','Drones en el campo deportivo antes de la función','Drones alignés sur un terrain de sport avant le spectacle')],
    ['drone_swarm_fly','shows',802,482,t('Looking up','仰望编队','Vista al cielo','Vue du sol'),t('Show drones overhead with bright white lights','从地面仰望白光无人机编队','Drones de luz blanca vistos desde el suelo','Drones à lumière blanche vus du sol')],
    ['factory_assembly1','team',1325,994,t('Nanjing workshop','南京装配车间','Taller de Nankín','Atelier de Nankin'),t('Technicians assemble performance drones in Nanjing','南京工厂技术人员正在组装表演无人机','Técnicos montan drones de espectáculo en Nankín','Techniciens assemblant des drones de spectacle à Nankin')],
    ['drone_stadium_rows1','field',1245,972,t('Stadium deployment','体育场现场','Montaje en el estadio','Préparation au stade'),t('Rows of white lights cover the stadium field','体育场内整齐排列的白色灯光','Filas de luces blancas en el estadio','Rangées de lumières blanches sur le stade')],
    ['factory_assembly2','team',1342,1006,t('ECO assembly','ECO 装配现场','Montaje de la serie ECO','Assemblage de la série ECO'),t('The Nanjing team at the drone assembly line','南京无人机生产线上的团队','El equipo de Nankín en la línea de montaje de drones','L’équipe de Nankin sur la ligne d’assemblage des drones')]
  ].map(([key,group,w,h,title,alt])=>({key,group,w,h,title,alt,path:'images/'+key+'.jpg'}));
  return {
    groups,photos,
    title:t('Show gallery','演出实景图库','Galería de eventos','Galerie des spectacles'),
    text:t('Original photos from our team, from a drone and fireworks performance at Marina Bay in Singapore to rehearsals and our Nanjing workshop.','团队相机里的新加坡滨海湾烟花与无人机联动、空中图案、演出排练与南京装配车间。','Fotografías de nuestro equipo en Marina Bay, Singapur, durante un espectáculo de drones y pirotecnia, en los ensayos y en el taller de Nankín.','Photos prises par nos équipes lors du spectacle de drones et de feux d’artifice à Marina Bay, à Singapour, aux répétitions et dans l’atelier de Nankin.'),
    filter:t('Filter gallery','筛选照片','Filtrar fotos','Filtrer les photos'),
    feature:t('Singapore','新加坡','Singapur','Singapour'),
    featureTitle:t('A ray over Marina Bay','滨海湾上空的光之鳐鱼','Una mantarraya sobre Marina Bay','Une raie au-dessus de Marina Bay'),
    featureText:t('Against the outline of Marina Bay Sands, a turquoise ray takes shape overhead. In the same frame, fireworks bloom alongside the drone formation. Our crew photos show the other side of that view, on the waterfront with the fleet.','以滨海湾金沙为背景，青色光点汇聚成一只鳐鱼，焰火在一旁绽放。镜头转回岸边，还能看到本次项目的团队与机群。','Frente a la silueta de Marina Bay Sands, los drones dibujan una mantarraya turquesa junto a los fuegos artificiales. Desde la orilla, otra foto muestra al equipo de Singapur con la flota.','Devant la silhouette du Marina Bay Sands, les drones dessinent une raie turquoise à côté des feux d’artifice. Une autre vue présente l’équipe de Singapour et la flotte sur la rive.')
  };
}
