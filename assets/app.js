const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const S={get:k=>{try{return JSON.parse(localStorage.getItem('mg_'+k))}catch{return null}},set:(k,v)=>localStorage.setItem('mg_'+k,JSON.stringify(v)),clear:()=>Object.keys(localStorage).filter(k=>k.startsWith('mg_')).forEach(k=>localStorage.removeItem(k))};
const esc=t=>{const d=document.createElement('div');d.textContent=t??'';return d.innerHTML};
const MCP='https://mcp.mindguard.app/mcp';
function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.append(t)}t.textContent=m;t.classList.add('s');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('s'),3000)}
function modal(html,ok,label='Confirmer'){const o=document.createElement('div');o.className='ov';o.innerHTML='<div class="card">'+html+'<div class="row"><button class="btn g" data-x>Annuler</button><button class="btn r" data-ok>'+label+'</button></div></div>';o.onclick=e=>{if(e.target===o||e.target.dataset.x!==undefined)o.remove();if(e.target.dataset.ok!==undefined){o.remove();ok()}};document.body.append(o)}
function copy(t){navigator.clipboard.writeText(t).then(()=>toast('Copié ✓'),()=>toast('Copie impossible'))}
const P=[['index','Mon profil'],['connect','Connecter'],['pricing','Tarifs'],['dashboard','Mon espace']],cur=document.body.dataset.p;
const logo='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0F766E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><circle cx="12" cy="11" r="2.5"/></svg>';
const links=c=>P.map(([p,n])=>`<a href="${p}.html"${p==cur?' class="on"':''}>${n}</a>`).join('')+'<a href="https://mindguard.chariowbusiness900.workers.dev/status" target="_blank">Statut</a>';
document.body.insertAdjacentHTML('afterbegin',`<header class="top"><div class="w"><a class="logo" href="index.html">${logo}MindGuard</a><nav class="d">${links()}<a class="btn" style="color:#fff;padding:8px 16px" href="index.html">Commencer</a></nav></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<nav class="m">${links()}</nav><footer><div class="w">MindGuard © 2026 · Ta mémoire, tes règles. · <a href="pricing.html">Tarifs</a></div></footer>`);
document.querySelector('head').insertAdjacentHTML('afterbegin','<link rel="icon" type="image/svg+xml" href="https://mindguard.chariowbusiness900.workers.dev/favicon.svg">');
