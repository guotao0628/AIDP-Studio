import {notify,tr,library} from './library';
const atlas=document.querySelector<HTMLElement>('.atlas')!;
const grid=atlas.querySelector<HTMLElement>('.nodes')!;
const nodes=[...grid.querySelectorAll<HTMLElement>('.node')];
const graph=document.getElementById('graph')!;
const tree=document.getElementById('tree')!;
const panel=document.getElementById('graph-panel')!;
const input=document.querySelector<HTMLInputElement>('#node-search')!;
const modes=atlas.querySelectorAll<HTMLButtonElement>('[data-mode]');
const branches=graph.querySelectorAll<SVGGElement>('[data-branch]');
let mode='flow',active=0;
const read=Object.entries(library.items).filter(([id,v])=>id.startsWith('book-')&&v.status===2);
for(const [id] of read){
  atlas.querySelectorAll('a[href$="#'+id+'"]').forEach(a=>a.classList.add('completed'));
}
function draw(){
  const q=input.value.trim().toLowerCase();
  const visible=q&&mode!=='tree'?'list':mode;
  modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===visible)));
  graph.hidden=visible!=='graph';
  tree.hidden=visible!=='tree';
  grid.hidden=!['flow','list'].includes(visible);
  grid.classList.toggle('stacked',visible==='list');
  nodes.forEach((node,i)=>{
    const expanded=i===active||visible==='list';
    node.hidden=!node.textContent?.toLowerCase().includes(q);
    node.querySelector('button')!.setAttribute('aria-expanded',String(expanded));
    node.querySelector<HTMLElement>('.node-info')!.hidden=!expanded;
  });
  if(!graph.hidden){
    branches.forEach((el,i)=>el.classList.toggle('selected',i===active));
    const detail=nodes[active].querySelector<HTMLElement>('.node-info')!.cloneNode(true) as HTMLElement;
    detail.removeAttribute('id');detail.hidden=false;
    panel.replaceChildren(detail);
  }
  if(!tree.hidden){
    tree.querySelectorAll<HTMLDetailsElement>('[data-tree]').forEach(el=>{
      el.hidden=!el.textContent?.toLowerCase().includes(q);
      if(q)el.open=!el.hidden;
    });
    tree.querySelectorAll<HTMLDetailsElement>(':scope>details').forEach(el=>{
      el.hidden=!el.querySelector('details:not([hidden])');
      if(q)el.open=!el.hidden;
    });
  }
  document.getElementById('no-node')!.hidden=!q||(!tree.hidden?!!tree.querySelector('[data-tree]:not([hidden])'):nodes.some(n=>!n.hidden));
}
function show(view:string,i=active){
  input.value='';mode=view;active=i;draw();
}
nodes.forEach((node,i)=>node.querySelector('button')!.onclick=()=>show('flow',i));
modes.forEach(b=>b.onclick=()=>show(b.dataset.mode!));
input.oninput=draw;
graph.querySelectorAll<SVGAElement>('[data-family]').forEach((link,i)=>link.addEventListener('click',e=>{
  e.preventDefault();show('graph',i);
}));
const present=document.getElementById('present')!;
function presentation(on:boolean){
  atlas.classList.toggle('presenting',on);
  document.body.classList.toggle('presenting-atlas',on);
  present.textContent=on?tr('退出演示','Exit'):tr('全屏演示','Present');
  if(on)atlas.scrollTop=0;
}
present.onclick=async()=>{
  if(document.fullscreenElement){await document.exitFullscreen();return}
  if(atlas.classList.contains('presenting')){presentation(false);return}
  presentation(true);
  try{await atlas.requestFullscreen()}catch{present.focus()}
};
document.addEventListener('fullscreenchange',()=>presentation(!!document.fullscreenElement));
document.addEventListener('keydown',e=>{
  if(!atlas.classList.contains('presenting'))return;
  if(e.key==='Escape')presentation(false);
  if(e.target!==input&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();show(mode==='graph'?'graph':'flow',(active+(e.key==='ArrowLeft'?5:1))%6);
  }
});
function download(blob:Blob,ext:string){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='AIDP-Atlas.'+ext;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
atlas.querySelectorAll<HTMLButtonElement>('[data-export]').forEach(b=>b.onclick=async()=>{
  const source=document.getElementById('network')!;
  const svg=source.cloneNode(true) as SVGSVGElement;
  // Standalone SVG and PNG need the computed theme and branch highlight.
  const originals=source.querySelectorAll('path,line,circle,rect,text');
  svg.querySelectorAll('path,line,circle,rect,text').forEach((el,i)=>{
    const style=getComputedStyle(originals[i]);
    el.setAttribute('fill',style.fill);
    el.setAttribute('stroke',style.stroke);
    el.setAttribute('stroke-width',style.strokeWidth);
  });
  svg.querySelectorAll('a').forEach(a=>a.setAttribute('href',new URL(a.getAttribute('href')!,location.href).href));
  const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml;charset=utf-8'});
  if(b.dataset.export==='svg')return download(blob,'svg');
  const img=new Image();img.src=URL.createObjectURL(blob);
  try{
    await img.decode();
    const canvas=document.createElement('canvas');canvas.width=2400;canvas.height=1960;
    canvas.getContext('2d')!.drawImage(img,0,0,2400,1960);
    canvas.toBlob(data=>data?download(data,'png'):notify(tr('导出失败','Export failed')));
  }catch{notify(tr('无法生成 PNG，请使用 SVG','PNG unavailable, try SVG'))}
  finally{URL.revokeObjectURL(img.src)}
});
draw();
