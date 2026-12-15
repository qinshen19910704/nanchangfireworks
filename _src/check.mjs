import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import { base, routes, languages, canonical, email, telephone } from './site.mjs';
import { immersive, pyro, nmd } from './experience.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=name=>readFileSync(path.join(root,name),'utf8').replaceAll('\r\n','\n');
// The original customer-supplied logo must stay byte-for-byte intact.
const heritage=readFileSync(path.join(root,'images/logo.png'));
assert.equal(createHash('sha256').update(heritage).digest('hex'),'74ffe44b9d4c5892c420085fc5968da6cb4775eea9a3a59a02eaff3083504ba3');
assert(read('404.html').includes('src="/images/logo.png"'));
// The compact inference reader supports this model's exact graph and weights.
const portraitModel=readFileSync(path.join(root,'assets/opening/selfie.tflite'));
assert.equal(createHash('sha256').update(portraitModel).digest('hex'),'9ee168ec7c8f2a16c56fe8e1cfbc514974cbbb7e434051b455635f1bd1462f5c');
assert(read('assets/opening/mediapipe-license.txt').includes('Apache License'));
const renderers={
  experience:['room','stage','air','bloom','sculpt','software','worker','offload','capture','codes'],
  opening:['show','letters','remote','thread','night','bounds','flock','fire','glow','sound','card','cloud','studio','print','matte','pixels']
};
for(const [directory,modules] of Object.entries(renderers))for(const module of modules){
 const code=read('assets/'+directory+'/'+module+'.js');
 for(const [,dependency] of code.matchAll(/(?:import\(|from |new URL\()'(\.{1,2}\/[^']+)'/g)) {
   assert(existsSync(path.resolve(root,'assets',directory,dependency.split('?')[0])),'Missing renderer dependency '+dependency);
 }
}
const map=read('sitemap.xml');
const pages=new Set([...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
const count=languages.length*Object.keys(routes).length;
assert.equal(pages.size,count,'Unexpected number of sitemap entries');
assert.equal([...map.matchAll(/<loc>/g)].length,count,'Duplicate sitemap records');
const imageMap=new Map([...map.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)]
  .map(([,url,fields])=>[url,[...fields.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(m=>m[1])]));
assert.equal(read('CNAME').trim(),new URL(base).hostname);
assert.equal(read('robots.txt').trim(),'User-agent: *\nAllow: /\n\nSitemap: '+base+'sitemap.xml');
const titles=new Set(), descriptions=new Set();
let links=0;
const expected=new Map();
const site = new URL(base);
const imageCredits=new Set([
  'https://commons.wikimedia.org/wiki/File:Liuyang-Firework_production-China_-_panoramio.jpg',
  'https://creativecommons.org/licenses/by/3.0/'
]);
for (const [page,files] of Object.entries(routes)) {
  for (const [i,file] of files.entries()) {
    const html=read(file), url=canonical(page,i), lang=languages[i].html;
    const has=snippet=>assert.ok(html.includes(snippet),file+' missing '+snippet);
    assert.ok(pages.has(url),'Not in sitemap '+url);
    has('<html lang="'+lang+'"');
    has('rel="canonical" href="'+url+'"');
    has('property="og:url" content="'+url+'"');
    const social=html.match(/property="og:image" content="([^"]+)"/)?.[1];
    assert(social?.startsWith(base)&&existsSync(path.join(root,social.slice(base.length))),file+' preview unavailable');
    has('name="twitter:image" content="'+social+'"');
    if(page!=='home'){
      assert.equal(social,base+'assets/edition/share/'+page+'-'+languages[i].id+'.jpg',file+' localized social card');
      has('assets/edition/posters.css?v=');
      if(['fireworks','gallery','drones'].includes(page)){
        has('data-reel');
        has('assets/edition/reel.js?v=');
        assert.equal((html.match(/data-take="/g)||[]).length,({fireworks:3,gallery:4,drones:2})[page]);
      }
      if(page==='catalog')has('data-layout="list"');
    }
    has('href="mailto:'+email+'"');
    has('href="tel:'+telephone+'"');
    has('images/logo.png" type="image/png"');
    has('class="heritage"');
    for(const size of [90,180])has('assets/brands/after-dark-'+size+'.png '+size+'w');
    has('images/logo.png 630w');
    has(pyro);
    has(nmd);
    assert(!/factory\/(?:app\.svg|mark\.svg|icon-\d+\.png)/.test(html),file+' unexpected identity');
    if(page==='home'){
      assert(!html.includes('assets/views/'),file+' should not load interior artwork');
      for (const art of ['bloom','eco']) has('assets/experience/'+art+'-preview.avif');
    }else{
      has('assets/views/inside.css?v=');
      assert(!html.includes('assets/opening/show.js'),file+' should not load the opening animation');
      if(['fireworks','drones','catalog','oem','export'].includes(page))has('class="scene-note"');
    }
    if(immersive(page)){
      has('id="showroom"');
      has('assets/experience/room.js?v=');
      has('assets/experience/room.css?v=');
      if(page!=='aircraft')has('data-enter="fireworks"');
      if(page!=='fireworks')has('data-enter="drone"');
    }
    assert.equal(html.match(/<h1\b/g)?.length,1,'Expected one h1 in '+file);
    assert.equal(html.match(/rel="canonical"/g)?.length,1);
    assert.ok(!/noindex|undefined|NaN|localhost|127\.0\.0\.1|PLACEHOLDER/.test(html),file);
    has('name="robots" content="index, follow, max-image-preview:large"');
    assert.equal(html.match(/rel="alternate"/g)?.length,5);
    for (const [j,other] of languages.entries()) {
      has('rel="alternate" hreflang="'+other.html+'" href="'+canonical(page,j)+'"');
    }
    has('rel="alternate" hreflang="x-default" href="'+canonical(page,0)+'"');
    const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
    const desc=html.match(/name="description" content="([^"]+)"/)?.[1];
    assert(title&&desc,file);
    titles.add(title); descriptions.add(desc);
    const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];
    const item=graph.find(e=>e['@id']===url+'#page' && e.url===url && e.inLanguage===lang);
    assert(item,file);
    if (['home','aircraft','fireworks','about','contact'].includes(page)) {
      const org=graph.find(e=>e['@type']==='Organization');
      assert(org?.name==='Nanchang Fireworks'&&org?.alternateName.includes('南昌烟花实业'),file+' company name');
      assert.equal(org.logo.url,base+'images/logo.png',file+' company logo');
      assert.deepEqual(org.brand.map(b=>b.name),[pyro,'Nanjing Modern Drone'],file+' product brands');
      assert.equal(org.brand[1].alternateName,nmd);
      assert.equal(org.brand[1].logo,base+'assets/brands/nmd.svg');
      assert.deepEqual(org.location.map(plant=>plant.address.addressLocality),['Liuyang','Nanjing'],file+' factory cities');
      assert.deepEqual(org.location.map(plant=>plant.url),['fireworks','aircraft'].map(k=>canonical(k,i)),file+' factory URLs');
      if (page==='aircraft'||page==='fireworks') assert(org.location.some(plant=>plant.url===url&&plant['@id']===item.mentions['@id']));
    }
    if (page==='aircraft') has('topic=hardware');
    if (['home','drones'].includes(page)) has('assets/factory/sky.js?v=');
    if (page==='gallery') {
      assert(item.image.length>0);
      assert.deepEqual(imageMap.get(url),item.image.map(v=>v.contentUrl),file+' image map');
      for (const photo of item.image) has('href="'+(file.includes('/')?'../':'')+photo.contentUrl.slice(base.length)+'"');
    }
    if (['export','oem','drones'].includes(page)) assert(item.mainEntity?.name,file+' service name');
    for (const m of html.matchAll(/data-src="([\w-]+)"/g)) {
      for (const suffix of ['.webp','-sm.webp']) assert(existsSync(path.join(root,'assets/img',m[1]+suffix)),file+' missing scene');
    }
    if(page==='home'){
      has('id="opening"');has('id="factories"');has('id="sky-composer"');has('id="sky-photo"');has('aria-controls="sky-photo"');
      has('assets/opening/show.js?v=');has('assets/opening/tall.avif');
      has('assets/brands/sky-'+languages[i].id+'.jpg');
      assert.equal(html.match(/\bdata-flight="/g)?.length,3,'Missing opening scene');
      assert(graph.find(e=>e['@type']==='WebSite'));
      assert(graph.find(e=>e['@type']==='Organization' && e.email===email));
      for(const id of ['top','problem','group','drone','fireworks','catalog','compliance','process','compare','gallery','contact'])has('id="'+id+'"');
    }else assert(graph.find(e=>e['@type']==='BreadcrumbList'));
    const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size,ids.length,'Duplicate ids '+file);
    const reached=new Set();
    if(page==='fireworks') for(const credit of imageCredits) has('href="'+credit+'"');
    for (const m of html.matchAll(/\s(href|src|srcset|action|data-module)="([^"]+)"/g)) {
     const candidates=m[1]==='srcset'?m[2].split(',').map(x=>x.trim().split(/\s+/)[0]):[m[2]];
     for(const target of candidates) {
      if(/^(mailto|tel):/.test(target))continue;
      if (page==='fireworks' && m[1]==='href' && imageCredits.has(target)) continue;
      const u=new URL(target.replaceAll('&amp;','&'),url);
      assert.equal(u.origin,site.origin,'Unexpected remote resource or destination in '+file);
      const dest=u.pathname.slice(1)||'index.html';
      const local=path.resolve(root,dest);
      assert(local.startsWith(root) && existsSync(local),file+' broken link to '+dest);
      if (u.hash) assert(read(dest).includes('id="'+u.hash.slice(1)+'"'),file+' missing target '+dest+u.hash);
      links++;
      if (dest.endsWith('.html') && !m[0].includes('https://'))reached.add(dest);
     }
    }
    expected.set(file,reached);
    for(const im of html.matchAll(/<img\b[^>]*>/g)) {
      assert(im[0].includes('alt=')&&im[0].includes('width=')&&im[0].includes('height='),'Missing image attributes in '+file);
    }
  }
}
assert.equal(titles.size,count,'Duplicate page titles');
assert.equal(descriptions.size,count,'Duplicate page descriptions');
const found=new Set(['index.html']);
for(const page of found) {
 for(const file of expected.get(page))found.add(file);
}
assert.equal(found.size,count,'Orphan pages');
assert(read('404.html').includes('noindex'));
for(const sheet of ['style.css','views/inside.css','edition/posters.css','opening/opening.css','experience/room.css'])
for(const m of read('assets/'+sheet).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) {
  const local=path.resolve(root,'assets',path.dirname(sheet),m[1]);
  assert(local.startsWith(root)&&existsSync(local),'Stylesheet references a missing resource '+m[1]);
}
console.log(`Passed: ${found.size} reachable pages, ${titles.size} titles, ${descriptions.size} descriptions, ${links} URL references. All language alternates, canonicals, JSON-LD, contacts, legacy anchors and sitemap entries checked.`);
