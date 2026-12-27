// After production build: pnpm test:visual [--update]. Set NODE_PATH to a Playwright + pngjs installation.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const resolvePackage=name=>require(require.resolve(name,{paths:[process.cwd(),path.dirname(process.execPath)]}));
const { chromium,firefox,webkit }=resolvePackage('playwright');
const { PNG }=resolvePackage('pngjs');
const engine=process.env.BROWSER || 'msedge';
const browser=await ({firefox,webkit}[engine]||chromium).launch(
  ['chrome','msedge'].includes(engine)?{channel:engine}:{});
const out='tmp/visual';
fs.mkdirSync(out,{recursive:true});
const errors=[];
const updated=process.argv.includes('--update');
const baseline='scripts/visual-baseline.json';
const before=updated?{}:JSON.parse(fs.readFileSync(baseline,'utf8'));
const samples={};
const base='http://localhost'+new URL(fs.readFileSync('dist/index.html','utf8').match(/rel="canonical" href="([^"]+)"/)[1]).pathname;
try {
  const p=await browser.newPage({reducedMotion:'reduce',colorScheme:'light'});
  p.setDefaultTimeout(6000);
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(!url.href.startsWith(base))return route.abort();
    const f=path.resolve('dist',decodeURIComponent(url.pathname.slice(new URL(base).pathname.length))+(url.pathname.endsWith('/')?'index.html':''));
    if(!f.startsWith(path.resolve('dist')+path.sep)||!fs.existsSync(f)){
      errors.push('Missing '+url.pathname);return route.abort();
    }
    return route.fulfill({path:f});
  });
  const go=async relative=>{await p.goto(base+relative);await p.evaluate(()=>document.fonts.ready)};
  const snap=async(name,selector)=>{
    const opts={animations:'disabled',path:out+'/'+name+'.png'};
    const img=PNG.sync.read(await (selector?p.locator(selector):p).screenshot(opts));
    // Compare mean RGB in a 16 × 10 grid to allow small antialiasing differences.
    const colors=[];
    for(let y=0;y<10;y++)for(let x=0;x<16;x++){
      const sums=[0,0,0];let count=0;
      for(let i=Math.floor(y*img.height/10);i<(y+1)*img.height/10;i+=3)
        for(let j=Math.floor(x*img.width/16);j<(x+1)*img.width/16;j+=3){
          for(let c=0;c<3;c++)sums[c]+=img.data[4*(i*img.width+j)+c];
          count++;
        }
      colors.push(...sums.map(v=>Math.round(v/count)));
    }
    samples[name]=[img.width,img.height,...colors];
    if(!updated){
      const ref=before[name];
      if(!ref||Math.abs(ref[1]-img.height)>12||ref[0]!==img.width||colors.filter((v,i)=>Math.abs(ref[i+2]-v)>16).length>10)errors.push('Visual change: '+name);
    }
  };
  const routes=fs.readdirSync('dist',{recursive:true}).filter(s=>s.endsWith('index.html')||s==='404.html');
  for(const file of routes){
    const route=file.replaceAll('\\','/').replace('index.html','');
    await go(route);
    const defects=await p.evaluate(()=>{
      const ids=[...document.querySelectorAll('[id]')].map(el=>el.id);
      return [
        ...ids.filter((id,i)=>ids.indexOf(id)!==i).map(id=>'duplicate #'+id),
        ...[...document.querySelectorAll('img:not([alt])')].map(img=>'alt '+img.src),
        ...[...document.querySelectorAll('button')].filter(el=>!el.textContent.trim()&&!el.getAttribute('aria-label')).map(el=>'button '+el.className),
        ...[...document.querySelectorAll('input:not([hidden]),select,textarea')].filter(el=>!el.labels?.length&&!el.getAttribute('aria-label')&&!el.getAttribute('aria-labelledby')).map(el=>'label '+el.id),
      ];
    });
    errors.push(...defects.map(x=>route+' '+x));
    for(const width of [320,360,390,430,768,961,1024,1440,1920]){
      await p.setViewportSize({width,height:900});
      const bad=await p.evaluate(async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return document.documentElement.scrollWidth>innerWidth+1});
      if(bad)errors.push(route+' @ '+width);
    }
  }
  await p.setViewportSize({width:1440,height:900});
  await go('');
  await snap('home');
  await snap('voices','.recommendations-section');
  await p.click('[data-voice="1"]');
  assert.equal(await p.locator('.recommendation-card:visible').count(),1);
  await p.click('[data-voices]');
  assert.equal(await p.locator('.recommendation-card:visible').count(),4);
  await go('en/');await snap('home-en');
  await go('');
  await p.click('.theme-button');await snap('night');
  await p.click('[data-mode=graph]');await snap('graph','.atlas');
  for(const ext of ['svg','png']){
    const [download]=await Promise.all([p.waitForEvent('download'),p.click('[data-export='+ext+']')]);
    await download.saveAs(out+'/atlas.'+ext);
    const bytes=fs.readFileSync(out+'/atlas.'+ext);
    if(ext==='png')assert.equal(PNG.sync.read(bytes).width,2400);
    else {
      assert.match(bytes.toString(),/book-chapter-30/);
      assert.doesNotMatch(bytes.toString(),/var\(--/);
      assert.match(bytes.toString(),/rgb\(117, 167, 255\)/);
    }
  }
  await p.click('[data-family="4"]');
  await p.waitForSelector('[data-branch="4"].selected');
  await p.click('[data-mode=tree]');
  assert.equal(await p.locator('[data-tree]').count(),30);
  await p.click('#present');await p.waitForSelector('.presenting');await p.click('#present');
  await p.click('.theme-button');
  await go('frontier/agentic-patterns-as-a-living-language/');
  assert.equal(await p.getAttribute('html','data-theme'),'paper');
  await snap('essay');
  await p.click('[data-bookmark]');
  await p.click('.reader-tools summary');await p.fill('textarea','<test> & 笔记');
  await p.selectOption('[data-state]','2');
  await go('reading/');await snap('room');
  await p.click('[data-filter="3"]');
  assert.equal(await p.locator('.row:visible').count(),1);
  const [json]=await Promise.all([p.waitForEvent('download'),p.click('#backup')]);
  const backup=await json.path();
  p.on('dialog',dialog=>dialog.accept());
  await p.click('#clear');await p.click('[data-filter="3"]');
  assert.equal(await p.locator('.row:visible').count(),0);
  await p.setInputFiles('#file',backup);
  await p.waitForSelector('.row:visible');
  assert.equal(await p.locator('.row:visible p').textContent(),'<test> & 笔记');
  await go('book/#book-chapter-26');
  await p.selectOption('#book-chapter-26 select','2');
  await go('reading/');
  assert.equal(await p.locator('progress').getAttribute('value'),'1');
  await go('search/?q=weitiao');await p.waitForSelector('.search-result-card');
  await go('studio/');await p.click('[data-product="1"]');await p.click('#shell button');
  assert.match(await p.locator('#log').innerText(),/RAG/);
  await snap('studio','.workbench');
  await p.click('.theme-button');
  await p.setViewportSize({width:390,height:844});
  await go('');await snap('mobile');
  await go('en/');await snap('mobile-en');
  await p.click('.menu-button');
  await p.click('.room-mobile');
  await p.waitForURL('**/en/reading/');
  assert.deepEqual(errors,[]);
  if(updated)fs.writeFileSync(baseline,JSON.stringify(samples,null,0)+'\n');
  console.log(engine,routes.length,'pages × 9 widths,',Object.keys(samples).length,'visual samples, interaction checks passed');
} finally {await browser.close()}
