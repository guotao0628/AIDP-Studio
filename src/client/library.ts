export type RecordItem = { status: number; note: string; visited: number; saved: boolean };
export type Library = { items: Record<string, RecordItem>; goal: number };
const key='aidp.library.v1';
export const en=document.documentElement.lang==='en';
export const tr=(zh:string,english:string)=>en?english:zh;
export const labels=[tr('待读','To read'),tr('在读','Reading'),tr('已读','Read')];
export function notify(text:string) {
  const toast=document.getElementById('notice')!;
  toast.textContent=text;
  toast.hidden=false;
  clearTimeout(timer);
  timer=window.setTimeout(()=>toast.hidden=true,3000);
}
let timer=0;
export function validate(data:unknown):Library {
  const d=data as Library;
  if (!d || typeof d.items!=='object'||!d.items||Array.isArray(d.items)||!Number.isInteger(d.goal)||d.goal<1||d.goal>30) throw Error();
  const clean:Library={items:{},goal:d.goal};
  for(const [id,v] of Object.entries(d.items)){
    if(!/^(book-chapter-([1-9]|[12]\d|30)|article-[a-z0-9-]{1,120}|foreword)$/.test(id)||
      !v || ![0,1,2].includes(v.status)||typeof v.saved!=='boolean'||typeof v.note!=='string'||v.note.length>10000||
      !Number.isSafeInteger(v.visited)||v.visited<0||v.visited>8640000000000000) throw Error();
    clean.items[id]={saved:v.saved,visited:v.visited,status:v.status,note:v.note};
  }
  return clean;
}
function load():Library {
  try {
    const raw=localStorage.getItem(key);
    if(raw) return validate(JSON.parse(raw));
  } catch { notify(tr('无法读取本地记录','Local data unavailable')); }
  return {items:{},goal:30};
}
export let library=load();
let outdated=false;
addEventListener('storage',event=>{
  if(event.key===key||event.key===null){
    outdated=true;
    notify(tr('其他标签页已修改阅读数据，请刷新','Reading data changed in another tab. Reload this page.'));
  }
});
export function item(id:string){
  return library.items[id]??={status:0,note:'',visited:0,saved:false};
}
try {
  for(const id of (localStorage.getItem('aidp.saved')||'').split(',')){
    if(/^book-chapter-([1-9]|[12]\d|30)$/.test(id)) item(id).saved=true;
  }
} catch {}
export function persist(next=library){
  if(outdated){notify(tr('请刷新后再保存，避免覆盖其他标签页的修改','Reload to avoid overwriting changes from another tab.'));return false}
  try {
    localStorage.setItem(key,JSON.stringify(next));
    localStorage.setItem('aidp.saved',Object.keys(next.items).filter(id=>id.startsWith('book-')&&next.items[id].saved).join(','));
    library=next;
    return true;
  } catch { notify(tr('浏览器未能保存，请导出备份','Storage unavailable. Export a backup.')); return false; }
}
export function visit(id:string){
  const v=item(id);
  v.visited=Date.now();
  if(!v.status)v.status=1;
  persist();
}
export function attachReader(el:HTMLElement,id:string){
  const state=el.querySelector<HTMLSelectElement>('[data-state]')!;
  const note=el.querySelector<HTMLTextAreaElement>('textarea')!;
  const save=el.querySelector<HTMLButtonElement>('[data-bookmark]');
  state.value=String(item(id).status);
  note.value=item(id).note;
  state.onchange=()=>{item(id).status=Number(state.value);persist()};
  note.oninput=()=>{item(id).note=note.value;persist()};
  if(save){
    const draw=()=>{
      save.setAttribute('aria-pressed',String(item(id).saved));
      save.textContent=item(id).saved?tr('★ 已收藏','★ Saved'):tr('☆ 收藏','☆ Save');
    };
    save.onclick=()=>{item(id).saved=!item(id).saved;persist();draw()};
    draw();
  }
}
addEventListener('pageshow',e=>{if(e.persisted) location.reload()});
