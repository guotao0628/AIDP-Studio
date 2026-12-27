// Check computed HTML text colours on solid surfaces in the static build.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require(require.resolve('playwright',{paths:[process.cwd(),path.dirname(process.execPath)]}));
const browser=await chromium.launch({channel:process.env.BROWSER||'msedge'});
const base='http://localhost'+new URL(fs.readFileSync('dist/index.html','utf8').match(/rel="canonical" href="([^"]+)"/)[1]).pathname;
const p=await browser.newPage({reducedMotion:'reduce'});
const errors=new Set();
let checked=0;
try {
  await p.route('**/*',r=>{
    const url=r.request().url();
    if(!url.startsWith(base))return r.abort();
    const file=path.resolve('dist',decodeURIComponent(url.slice(base.length))+(url.endsWith('/')?'index.html':''));
    return file.startsWith(path.resolve('dist')+path.sep)&&fs.existsSync(file)?r.fulfill({path:file}):r.abort();
  });
  for(const file of fs.readdirSync('dist',{recursive:true}).filter(s=>s.endsWith('index.html')||s==='404.html')){
    await p.goto(base+file.replaceAll('\\','/').replace('index.html',''));
    for(const theme of ['light','dark','paper']){
      const result=await p.evaluate(async theme=>{
        document.documentElement.dataset.theme=theme;
        const noMotion=document.createElement('style');
        noMotion.textContent='*{transition:none!important;animation:none!important}';
        document.head.append(noMotion);
        const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
        const mix=(a,b)=>a.slice(0,3).map((v,i)=>v*a[3]+b[i]*(1-a[3]));
        const cache=new Map();
        function rgb(color){
          if(!cache.has(color)){
            ctx.clearRect(0,0,1,1);ctx.fillStyle=color;ctx.fillRect(0,0,1,1);
            const data=Array.from(ctx.getImageData(0,0,1,1).data);data[3]/=255;cache.set(color,data);
          }
          return cache.get(color);
        }
        const luminance=arr=>arr.reduce((sum,n,i)=>{
          const c=n/255;
          return sum+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
        },.05);
        const backgrounds=new Map();
        function surface(el){
          if(!el)return [255,255,255];
          if(!backgrounds.has(el))backgrounds.set(el,mix(rgb(getComputedStyle(el).backgroundColor),surface(el.parentElement)));
          return backgrounds.get(el);
        }
        let count=0;
        const fails=[];
        for(const el of document.body.querySelectorAll('*')){
          if(!(el instanceof HTMLElement)||!el.getClientRects().length||el.getBoundingClientRect().width<1)continue;
          if(![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())||el.closest('[aria-hidden=true]'))continue;
          const css=getComputedStyle(el);
          if(css.visibility!=='visible'||!Number(css.opacity))continue;
          const bg=surface(el),fg=rgb(css.color);
          const ratio=luminance(mix([...fg.slice(0,3),fg[3]*Number(css.opacity)],bg))/luminance(bg);
          const large=parseFloat(css.fontSize)>=(Number(css.fontWeight)>=700?18.67:24);
          const score=Math.max(ratio,1/ratio);
          count++;
          if(score<(large?3:4.5))fails.push([theme,el.className||el.parentElement.className,css.color,bg.map(Math.round).join(','),score.toFixed(2)].join(' '));
        }
        return {count,fails};
      },theme);
      checked+=result.count;
      for(const message of result.fails)errors.add(message);
    }
  }
}finally{await browser.close()}
console.log(checked,'HTML text checks;',errors.size,'unique issues');
if(errors.size){console.log([...errors].slice(0,30).join('\n'));process.exitCode=1}
