const root=document.getElementById('work'),detail=document.getElementById('detail');
let opener=null;
function openProject(p,btn){
 opener=btn;detail.dataset.project=p.id;detail.dataset.presentation=p.presentation||'image';document.getElementById('detail-title').textContent=p.title;
 const gallery=document.getElementById('detail-images');gallery.replaceChildren();
 p.images.forEach(i=>{const img=new Image();img.src=i.src;img.alt=i.alt||p.title;gallery.append(img)});
 detail.showModal();document.body.style.overflow='hidden';detail.scrollTop=0;
}
document.getElementById('close-detail').onclick=()=>detail.close();
detail.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus()});
for(const p of projects){
 const row=document.createElement('article');row.className='project';row.id=p.id;row.dataset.presentation=p.presentation||'image';
 const info=document.createElement('div');info.className='project-info';
 const title=document.createElement('h2');title.textContent=p.title;info.append(title);
 const dl=document.createElement('dl');
 p.metadata.forEach(([k,v])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd)});
 if(p.metadata.length)info.append(dl);
 const media=document.createElement('div');media.className='project-media';
 p.images.forEach(i=>{const btn=document.createElement('button');btn.type='button';btn.className='artwork-btn';btn.setAttribute('aria-label',p.title+' 크게 보기');const img=new Image();img.src=i.src;img.alt=i.alt||p.title;img.loading='lazy';btn.append(img);btn.onclick=()=>openProject(p,btn);media.append(btn)});
 if(!p.images.length&&p.pendingImages){const pending=document.createElement('div');pending.className='pending';pending.style.setProperty('--aspect',p.aspect||'4/3');pending.textContent='이미지 연결 대기 · '+p.pendingImages+'개';media.append(pending)}
 row.append(info,media);root.append(row);
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{root.classList.toggle('index-view',b.dataset.view==='index');document.querySelectorAll('[data-view]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});window.scrollTo({top:0,behavior:'auto'})});
