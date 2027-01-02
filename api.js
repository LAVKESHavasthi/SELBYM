// Shared API bindings
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const tok={key:'isk_token',get(){return localStorage.getItem(this.key)},set(t){t?localStorage.setItem(this.key,t):localStorage.removeItem(this.key)}};
async function api(route,body,params={}){
 const u=new URL(CFG.API);u.search=new URLSearchParams({r:route,...params});
 const h={};if(tok.get())h.Authorization='Bearer '+tok.get();if(body)h['Content-Type']='application/json';
 document.body.classList.add('busy');
 const res=await fetch(u,{method:body?'POST':'GET',headers:h,body:body&&JSON.stringify(body)}).finally(()=>document.body.classList.remove('busy'));
 const j=await res.json().catch(()=>({error:'Server not reachable'}));
 if(!res.ok){if(res.status===401&&tok.get()&&route!=='login')tok.set(null);throw Error(j.error||'Request failed')}
 return j}
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(t.t);t.t=setTimeout(()=>t.hidden=true,4000)}
const table=(rows,cols)=>rows.length?`<div class="scroll"><table><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr>${rows.map(r=>`<tr>${cols.map(c=>`<td>${esc(r[c])}</td>`).join('')}</tr>`).join('')}</table></div>`:'<p class="mu">Nothing here yet.</p>';
