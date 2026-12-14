import { email, telephone, phone, legal } from './site.mjs';
import { escape as h } from './components.mjs';
import { homeCopy } from './home.mjs';
import { icon } from './icons.mjs';

export function aboutPage(ctx,ui) {
 const {t,w}=ctx;
 const {pageHero,stats,link,button,kicker,booking,photograph,heading,url}=ui;
 const title=t('Nanchang Fireworks Industries','南昌烟花实业有限公司','Nanchang Fireworks Industries','Nanchang Fireworks Industries');
 const description=t(
   'Founded in 1990, Nanchang Fireworks Industries Co., Ltd is based in Liuyang, Hunan, China. We manufacture and export fireworks and produce drone light shows with our team in Nanjing.',
   '南昌烟花实业有限公司（Nanchang Fireworks Industries Co., Ltd）始创于 1990 年，位于湖南浏阳，主营烟花制造、国际贸易，并与南京团队共同承接无人机灯光秀。',
   'Fundada en 1990, Nanchang Fireworks Industries Co., Ltd tiene su sede en Liuyang, Hunan, China. Fabricamos y exportamos pirotecnia y producimos espectáculos con nuestro equipo de drones de Nankín.',
   'Fondée en 1990, Nanchang Fireworks Industries Co., Ltd est basée à Liuyang, dans le Hunan, en Chine. Nous fabriquons et exportons des feux d’artifice et produisons des spectacles avec notre équipe de drones à Nankin.'
 );
 const brands=[
   ['After Dark Pyro','catalog',t('Our international export brand for consumer and professional fireworks, serving the Americas, Asia and Europe.','面向美洲、亚洲及欧洲市场的烟花出口品牌，涵盖消费类与专业燃放类产品。','Marca de exportación de pirotecnia de consumo y profesional para América, Asia y Europa.','Notre marque export de feux grand public et professionnels pour l’Amérique, l’Asie et l’Europe.')],
   [t('Xiangxing','湘星 · Xiangxing','Xiangxing','Xiangxing'),'export',t('A Liuyang team specializing in cold pyrotechnic effects for stage productions.','专注于舞台冷焰火特效的浏阳团队。','Equipo de Liuyang especializado en efectos de pirotecnia fría para el escenario.','Équipe de Liuyang spécialisée dans les effets de pyrotechnie froide pour la scène.')],
   [t('Yinhe (Galaxy)','银河 · Yinhe','Yinhe (Galaxy)','Yinhe (Galaxy)'),'catalog',t('Professional display fireworks, including display shells and fountains.','专注专业演出烟花，涵盖礼花及喷泉类产品。','Pirotecnia profesional para espectáculos, con carcasas y fuentes.','Feux professionnels pour spectacles, notamment bombes et fontaines.')],
   [t('Fengxin','丰鑫 · Fengxin','Fengxin','Fengxin'),'drones#combined',t('Design for large pyromusical displays and fireworks sequences set to music.','负责大型音乐焰火设计与配乐编排。','Diseño de grandes espectáculos piromusicales y secuencias de fuegos al ritmo de la música.','Conception de grands spectacles pyromusicaux et de séquences de feux en musique.')],
   [t('Nanjing Modern Drone','南京摩登航空','Nanjing Modern Drone','Nanjing Modern Drone'),'drones',t('Assembly of the ECO performance fleet, custom drone choreography and on-site production.','负责 ECO 表演无人机装配、定制化编队设计与现场演出。','Montaje de la flota ECO, coreografías a medida y producción en el lugar del evento.','Assemblage de la flotte ECO, chorégraphie de drones sur mesure et production sur site.')]
 ];
 return `${pageHero({title,description,tag:t('About the company','关于我们','Nuestra empresa','Notre entreprise'),cls:'about-hero'})}
     ${stats(homeCopy(t).facts)}
     <section class="section paper teams"><div class="shell divided">
       <div>${kicker(t('The group','集团业务','El grupo','Le groupe'))}<h2>${t('Five specialist teams','五个专业团队','Cinco equipos especializados','Cinq équipes spécialisées')}</h2>
        <p>${h(t('Importers know us through After Dark Pyro. Event producers work with Fengxin and Nanjing Modern Drone. The same Liuyang office connects you with the right team.','进口商可通过 After Dark Pyro 了解出口产品，活动主办方可与丰鑫和南京摩登航空洽谈演出。浏阳办公室统一对接需求，联系相应团队。','Los importadores nos conocen por After Dark Pyro. Los organizadores trabajan con Fengxin y Nanjing Modern Drone. Nuestra oficina de Liuyang te pone en contacto con el equipo adecuado.','Les importateurs nous connaissent par After Dark Pyro. Les organisateurs travaillent avec Fengxin et Nanjing Modern Drone. Notre bureau à Liuyang vous oriente vers l’équipe adaptée.'))}</p>
       </div>
       <div class="team-list">${brands.map(([name,route,copy],n)=>`<a href="${url(route)}"${!n?' id="after-dark-pyro"':''}>
         <small aria-hidden="true">0${n+1}</small><div><h3>${h(name)}</h3><p>${h(copy)}</p></div>${icon('northeast')}
       </a>`).join('')}</div>
     </div></section>
     <section class="section contacts-block"><div class="shell split">
       <figure>${photograph('drone_team_seasia')}<figcaption>${ctx.photo.photos[4].title}</figcaption></figure>
       <div>${kicker(w.location)}<h2>${t('Our Liuyang office','浏阳办公室','Oficina de Liuyang','Bureau de Liuyang')}</h2>
        <p>${h(legal)}<br><span lang="zh-Hans">南昌烟花实业有限公司</span></p>
        <address>${w.address}</address>
        <a class="direct" href="mailto:${email}">${email}</a><br><a class="direct" href="tel:${telephone}">${phone}</a>
        <div>${link('contact',w.getInTouch)}</div>
       </div>
     </div></section>
     <div class="credits"><div class="shell">${h(w.notes)}</div></div>
     ${booking()}`;
}
