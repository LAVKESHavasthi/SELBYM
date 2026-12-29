tok.key='isk_admin';
const tabs=['support','users','roster','tryouts','practice','tournaments','registrations','results','streaks','codes','rewards','messages'];
let timer;
const run=f=>f().catch(e=>{toast(e.message);if(!tok.get())login()});
function login(){clearInterval(timer);$('nav').innerHTML='';$('#view').innerHTML='<h1>Admin login</h1><form id="a" class="box"><label>Admin email<input name="email" type="email" required></label><button type="button" id="send">Send code</button><label>Code<input name="code" required maxlength="6" inputmode="numeric"></label><button>Log in</button></form>';
 $('#send').onclick=()=>run(async()=>{await api('otp',{email:$('#a').email.value,purpose:'admin'});toast('If this is the admin email, a code was sent')});
 $('#a').onsubmit=e=>{e.preventDefault();run(async()=>{tok.set((await api('admin-login',{email:e.target.email.value,code:e.target.code.value})).token);start()})}}
function start(){$('nav').innerHTML=tabs.map(t=>`<a href="#${t}">${t}</a>`).join('')+'<a href="#out">log out</a>';route()}
async function route(){clearInterval(timer);const t=location.hash.slice(1)||'support',v=$('#view');
 if(!tok.get())return login();
 if(t==='out'){await api('logout',{}).catch(()=>{});tok.set(null);location.hash='';return login()}
 run(()=>t==='support'?support(v):crud(v,t))}
async function crud(v,t){const d=await api('admin/'+t),all=[...new Set([d.pk,...(t==='users'?['email']:[]),...d.columns])];
 v.innerHTML=`<h1>${esc(t)}</h1><form id="ef" class="box"><b id="et">Add new</b>${d.columns.map(c=>`<label>${c}<input name="${c}"></label>`).join('')}<button>Save</button></form><input id="fq" placeholder="Search"><div class="scroll"><table><tr><th>Actions</th>${all.map(c=>`<th>${c}</th>`).join('')}</tr>${d.rows.map((r,i)=>`<tr><td><button data-e="${i}">Edit</button> <button class="alt" data-d="${i}">Delete</button>${t==='tryouts'&&r.status!=='promoted'?` <button data-p="${i}">Promote</button>`:''}</td>${all.map(c=>`<td>${esc(r[c])}</td>`).join('')}</tr>`).join('')}</table></div>`;
 let id=0,old={};const f=$('#ef');
 if(t==='users'||t==='messages')f.hidden=true;
 $('#fq').oninput=e=>v.querySelectorAll('tr').forEach((r,i)=>i&&(r.hidden=!r.textContent.toLowerCase().includes(e.target.value.toLowerCase())));
 v.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{old=d.rows[b.dataset.e];id=old[d.pk];f.hidden=false;$('#et').textContent='Editing '+id;d.columns.forEach(c=>f.elements[c].value=old[c]??'');f.scrollIntoView()});
 v.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(b.textContent!=='Confirm'){b.textContent='Confirm';return}run(async()=>{await api('admin/'+t,{_delete:d.rows[b.dataset.d][d.pk]});crud(v,t)})});
 v.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{b.outerHTML=['A','B','C'].map(x=>`<button data-team="${x}" data-id="${d.rows[b.dataset.p].id}">Team ${x}</button>`).join(' ');v.querySelectorAll('[data-team]').forEach(y=>y.onclick=()=>run(async()=>{await api('admin/promote',{id:y.dataset.id,team:y.dataset.team});crud(v,t)}))});
 f.onsubmit=e=>{e.preventDefault();run(async()=>{const x=Object.fromEntries(new FormData(f));if(id)for(const k in x)if(x[k]===String(old[k]??''))delete x[k];await api('admin/'+t,{...x,_id:id});toast('Saved');crud(v,t)})}}
async function support(v){const th=await api('admin/threads');v.innerHTML=`<h1>Support chat</h1><div class="grid">${th.map(x=>`<button class="box" data-u="${+x.user_id}"><b>${esc(x.ign)}</b><span>${x.from_admin?'Replied':'Needs reply'}: ${esc(x.body)}</span></button>`).join('')||'<p>No messages yet.</p>'}</div><div id="th"></div>`;
 v.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const u=b.dataset.u;$('#th').innerHTML='<div id="log" class="box"></div><form id="rf" class="bar"><input name="body" required maxlength="500" placeholder="Reply"><button>Send</button></form>';
  const draw=m=>$('#log').innerHTML=m.map(x=>`<p><b>${x.from_admin?'Team':'Player'}</b> ${esc(x.body)}</p>`).join('');
  const load=()=>run(async()=>draw(await api('admin/thread',null,{user_id:u})));load();clearInterval(timer);timer=setInterval(load,5000);
  $('#rf').onsubmit=e=>{e.preventDefault();run(async()=>{draw(await api('admin/thread',{user_id:u,body:e.target.body.value}));e.target.reset()})}})}
addEventListener('hashchange',route);tok.get()?start():login();
