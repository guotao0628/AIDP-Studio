import {visit,attachReader,item,persist} from './client/library';
export function setupShelf(chapters: HTMLDetailsElement[], filter: HTMLInputElement, reset: () => void) {
  const en = document.documentElement.lang === 'en';
  const saved = document.getElementById('saved')!;
  const resume = document.querySelector<HTMLAnchorElement>('#resume')!;
  const store = (key: string, value?: string) => {
    try {
      if (value !== undefined) localStorage.setItem('aidp.'+key,value);
      return localStorage.getItem('aidp.'+key) || '';
    } catch {
      document.getElementById('local-note')!.textContent = en?'Storage unavailable':'当前浏览器无法保存';
      return '';
    }
  };
  const ids = new Set(store('saved').split(',').filter(Boolean));
  function render() {
    saved.replaceChildren();
    chapters.forEach(ch=>{
      const active = ids.has(ch.id);
      const button = ch.querySelector('button')!;
      button.setAttribute('aria-pressed',String(active));
      button.textContent = en?(active?'Unsave':'Save'):(active?'取消收藏':'收藏');
      if(active){
        const link = document.createElement('a');
        link.href = '#'+ch.id;
        link.textContent = '★ '+ch.querySelector('summary strong')!.textContent;
        saved.append(link);
      }
    });
  }
  function remember(id:string) {
    const chapter = chapters.find(ch=>ch.id===id);
    if(!chapter) return;
    resume.hidden=false;
    resume.href='#'+id;
    resume.textContent=(en?'Continue · ':'继续阅读 · ')+chapter.querySelector('summary strong')!.textContent;
    store('last',id);
    visit(id);
    attachReader(chapter,id);
  }
  const last=store('last');
  const previous=chapters.find(c=>c.id===last);
  if(previous){resume.hidden=false;resume.href='#'+last;resume.textContent=(en?'Continue · ':'继续阅读 · ')+previous.querySelector('summary strong')!.textContent;}
  render();
  chapters.forEach(ch=>{
    attachReader(ch,ch.id);
    ch.querySelector('summary')!.onclick=()=>remember(ch.id);
    ch.querySelector<HTMLButtonElement>('[data-save]')!.onclick=()=>{
      if(ids.has(ch.id)) ids.delete(ch.id); else ids.add(ch.id);
      item(ch.id).saved=ids.has(ch.id);persist();
      render();
    };
    const copy=ch.querySelector<HTMLButtonElement>('[data-copy]')!;
    copy.onclick=async()=>{
      const url=new URL('#'+ch.id,location.href).href;
      try {
        await navigator.clipboard.writeText(url);
        copy.textContent=en?'Copied':'已复制';
        setTimeout(()=>copy.textContent=en?'Copy link':'复制链接',1600);
      } catch { window.prompt(en?'Copy link':'复制链接',url); }
    };
  });
  function reveal(hash:string) {
    if(!/^#book-(chapter|part)-/.test(hash)) return;
    if(filter.value){filter.value='';reset();}
    const ch=chapters.find(c=>'#'+c.id===hash);
    if(ch){ch.open=true;remember(ch.id);}
  }
  document.addEventListener('click',e=>{
    const link=e.target instanceof Element && e.target.closest('a');
    if(link instanceof HTMLAnchorElement && link.pathname===location.pathname) reveal(link.hash);
  });
  addEventListener('hashchange',()=>reveal(location.hash));
  reveal(location.hash);
  document.querySelector<HTMLButtonElement>('[data-expand]')!.onclick=()=>chapters.forEach(ch=>ch.open=true);
  document.querySelector<HTMLButtonElement>('[data-collapse]')!.onclick=()=>chapters.forEach(ch=>ch.open=false);
  const links=document.querySelectorAll<HTMLAnchorElement>('.shelf a[href^="#book-part"]');
  const parts=Array.from(document.querySelectorAll<HTMLElement>('[data-book-part]'));
  let beforePrint: boolean[] = [];
  addEventListener('beforeprint',()=>{
    beforePrint=chapters.map(ch=>ch.open);
    chapters.forEach(ch=>ch.open=true);
  });
  addEventListener('afterprint',()=>chapters.forEach((ch,i)=>ch.open=beforePrint[i]));
  function sync() {
    const current=parts.filter(p=>!p.hidden && p.getBoundingClientRect().top<180).pop();
    links.forEach(a=>a.classList.toggle('current',a.hash==='#'+current?.id));
  }
  addEventListener('scroll',sync,{passive:true});
  sync();
}
