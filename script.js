const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^https?:\/\//i.test(u||'')?u:'';

/* ===== DATA — edit these defaults, or use the Admin page (#admin) ===== */
const KEY='sanx-data-v1';
const DEF={
 links:{email:'[YOUR EMAIL ADDRESS]',instagram:'[YOUR INSTAGRAM URL]',youtube:'[YOUR YOUTUBE URL]'},
 projects:[{title:'TASDONEX',desc:'A task management and productivity project.',tech:'HTML, CSS, JavaScript',url:'https://tasdonex.vercel.app/'}]
};
let data=JSON.parse(JSON.stringify(DEF));
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.links&&Array.isArray(s.projects))data=s}catch(e){}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}};

const SK=[['Programming & Web Development',[['C','⚙️'],['C++','➕'],['Java','☕'],['Python','🐍'],['HTML','🌐'],['CSS','🎨'],['JavaScript','⚡']]],['Video Editing',[['CapCut','✂️'],['DaVinci Resolve','🎬'],['Alight Motion','🌀']]],['Photo Editing',[['PicsArt','🖼️'],['Snapseed','🍃'],['Adobe Lightroom','🌅']]]];
const LN=[['MERN Stack Development','🧩'],['Full Stack Development','🌐'],['AI Agents Development','🤖'],['Artificial Intelligence','🧠']];
const IC={
 email:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
 instagram:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg>',
 youtube:'<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/></svg>'
};

/* ===== RENDER ===== */
function renderStatic(){
 $('#sk').innerHTML=SK.map(([t,l])=>`<div class="card tilt rv"><h3>${esc(t)}</h3><div class="chips">${l.map(([n,i])=>`<span class="chip"><span>${i}</span>${esc(n)}</span>`).join('')}</div></div>`).join('');
 $('#ln').innerHTML=LN.map(([t,g],i)=>`<div class="card tilt rv"><div class="orb">${g}</div><p class="tag">0${i+1}</p><h3 style="font-size:1.4rem">${esc(t)}</h3></div>`).join('');
}
function renderDyn(){
 $('#pg').innerHTML=data.projects.map((p,i)=>{const u=safe(p.url);return `<article class="card pc tilt rv"><div class="pn">${String(i+1).padStart(2,'0')}</div><div class="mock"><i></i><i></i><i></i></div><h3 style="font-size:1.7rem">${esc(p.title)}</h3><p>${esc(p.desc)}</p><div class="tags">${String(p.tech||'').split(',').filter(x=>x.trim()).map(t=>`<span>${esc(t.trim())}</span>`).join('')}</div>${u?`<a class="btn pri mag" href="${esc(u)}" target="_blank" rel="noopener noreferrer">View Project ↗</a>`:'<span class="tag">LINK COMING SOON</span>'}</article>`}).join('');
 const L=data.links,ok=k=>k==='email'?/@/.test(L.email)&&!/\[/.test(L.email):!!safe(L[k]);
 $('#cg').innerHTML=['email','instagram','youtube'].map(k=>{
  const h=!ok(k)?'#admin':k==='email'?'mailto:'+esc(L.email):esc(L[k]);
  return `<a class="card cc tilt rv" href="${h}" ${k!=='email'&&ok(k)?'target="_blank" rel="noopener noreferrer"':''}>${IC[k]}<h3>${k}</h3><small>${esc(L[k])}</small></a>`}).join('');
 bind();
}

/* ===== ADMIN PAGE ===== */
function adm(){
 $('#ab').innerHTML=`<h3>Contact links</h3>${['email','instagram','youtube'].map(k=>`<label>${k}<input class="in" data-l="${k}" value="${esc(data.links[k])}"></label>`).join('')}
 <h3>Projects</h3>${data.projects.map((p,i)=>`<div class="ac"><input class="in" data-f="title" placeholder="Title" value="${esc(p.title)}"><input class="in" data-f="desc" placeholder="Short description" value="${esc(p.desc)}"><input class="in" data-f="tech" placeholder="Technology (comma separated)" value="${esc(p.tech)}"><input class="in" data-f="url" placeholder="https://project-link" value="${esc(p.url)}"><button class="btn sm glass" data-del="${i}" style="justify-self:start">Delete</button></div>`).join('')}
 <div class="row"><button class="btn glass" data-a="add">+ Add project</button><button class="btn pri" data-a="save">Save changes</button><button class="btn glass" data-a="reset">Reset to defaults</button></div><p id="msg" class="sub" style="margin-top:16px"></p>`;
}
function collect(){
 $$('[data-l]').forEach(i=>data.links[i.dataset.l]=i.value.trim());
 data.projects=$$('.ac').map(r=>Object.fromEntries($$('[data-f]',r).map(i=>[i.dataset.f,i.value.trim()])));
}
$('#ab').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.del!==undefined){collect();data.projects.splice(+b.dataset.del,1);adm()}
 else if(b.dataset.a==='add'){collect();data.projects.push({title:'',desc:'',tech:'',url:''});adm()}
 else if(b.dataset.a==='save'){collect();persist();renderDyn();$('#msg').textContent='Saved in this browser ✓'}
 else if(b.dataset.a==='reset'){try{localStorage.removeItem(KEY)}catch(x){}data=JSON.parse(JSON.stringify(DEF));adm();renderDyn();$('#msg').textContent='Reset to defaults.'}
});
function route(){
 const a=location.hash==='#admin';
 $('#site').style.display=a?'none':'';$('#admin').style.display=a?'':'none';
 if(a){adm();scrollTo(0,0)}
 else if(location.hash.length>1){const el=$(location.hash);el&&setTimeout(()=>el.scrollIntoView(),30)}