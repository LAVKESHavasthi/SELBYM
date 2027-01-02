tok.key='isk_admin';
const tabs=['dashboard','inbox','notify','guild','users','roster','tryouts','practice','tournaments','registrations','results','streaks','codes','rewards','messages','feedback'];
let timer;
const run=f=>f().catch(e=>{toast(e.message);if(!tok.get())login()});
function login(){clearInterval(timer);$('nav').innerHTML='';$('#view').innerHTML='<h1>Admin login</h1><form id="a" class="box"><label>Admin email<input name="email" type="email" required></label><button type="button" id="send">Send code</button><label>Code from email<input name="code" required maxlength="6" inputmode="numeric"></label><button>Log in</button></form>';
 $('#send').onclick=()=>run(async()=>{await api('otp',{email:$('#a').email.value,purpose:'admin'});toast('If this is the admin email, a code was sent')});
 $('#a').onsubmit=e=>{e.preventDefault();run(async()=>{tok.set((await api('admin-login',{email:e.target.email.value,code:e.target.code.value})).token);start()})}}
function start(){$('nav').innerHTML=tabs.map(t=>`<a href="#${t}">${t}</a>`).join('')+'<a href="#out">log out</a>';route()}
async function route(){clearInterval(timer);const t=location.hash.slice(1)||'dashboard',v=$('#view');
 if(!tok.get())return login();
 if(t==='out'){await api('logout',{}).catch(()=>{});tok.set(null);location.hash='';return login()}
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+t));v.innerHTML='';const p=document.createElement('div');p.className='page';v.append(p);
 run(()=>t==='guild'?guild(p):t==='notify'?notify(p):t==='dashboard'?dash(p):t==='inbox'?inbox(p):crud(p,t))}
async function dash(v){const d=await api('admin/stats');v.innerHTML='<h1>Dashboard</h1><div class="grid">'+Object.entries(d).map(([k,n])=>`<a class="box stat" href="#${k}"><b>${+n}</b>${k}</a>`).join('')+'</div>'}
async function inbox(v){const d=await api('admin/threads');v.innerHTML='<h1>Support inbox</h1>'+(d.map(m=>`<button class="box" data-u="${+m.user_id}"><b>${esc(m.email)}</b><span>${esc(m.body)}</span></button>`).join('')||'<p class="mu">No messages.</p>');
 v.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>run(async()=>{const u=b.dataset.u;const show=r=>{v.innerHTML='<h1>Reply</h1><div class="box">'+r.map(m=>`<div class="msg ${+m.from_admin?'me':''}">${esc(m.body)}</div>`).join('')+'</div><form class="bar"><input name="body" required maxlength="500"><button>Send</button></form>';v.querySelector('form').onsubmit=e=>{e.preventDefault();run(async()=>show(await api('admin/thread',{user_id:u,body:e.target.body.value})))}};show(await api('admin/thread',null,{user_id:u}))}))}
const OPT={type:['online','offline','practice','thirdparty'],team:['A','B','C'],category:['Sniper','Primary rusher','Secondary rusher','Nader','IGL'],role:['Sniper','Primary rusher','Secondary rusher','Nader','IGL'],banned:['0','1'],used:['0','1']};
const field=(t,c)=>{const o=t==='tournaments'&&c==='status'?['open','closed','pending']:OPT[c];return o&&!(t==='registrations')?`<select name="${c}">${['',...o].map(x=>`<option>${x}</option>`).join('')}</select>`:`<input name="${c}" ${['starts_at','deadline'].includes(c)?'type="datetime-local"':c==='result_at'?'type="date"':''}>`};
async function crud(v,t){const d=await api('admin/'+t),all=[...new Set([d.pk,...(t==='users'?['email']:[]),...d.columns])];
 v.innerHTML=`<h1>${esc(t)}</h1>${t==='messages'?'':'<button id="add">Add new</button>'}<form id="ef" class="box"><b id="et">Add new</b>${d.columns.map(c=>`<label>${c}${field(t,c)}</label>`).join('')}<button>Save</button></form><input id="fq" placeholder="Search"><div class="scroll"><table><tr><th>Actions</th>${all.map(c=>`<th>${c}</th>`).join('')}</tr>${d.rows.map((r,i)=>`<tr><td><button data-e="${i}">Edit</button> <button class="alt" data-d="${i}">Delete</button>${t==='tryouts'&&r.status!=='promoted'?` <button data-p="${i}">Promote</button>`:''}</td>${all.map(c=>`<td>${esc(r[c])}</td>`).join('')}</tr>`).join('')}</table></div>`;
 let id=0,old={};const f=$('#ef');f.hidden=true;if($('#add'))$('#add').onclick=()=>{id=0;f.reset();$('#et').textContent='Add new';f.hidden=!f.hidden};
 if(t==='messages')f.hidden=true;if(t==='users')f.insertAdjacentHTML('afterbegin','<label>password (new or reset)<input name="password"></label>');
 $('#fq').oninput=e=>v.querySelectorAll('tr').forEach((r,i)=>i&&(r.hidden=!r.textContent.toLowerCase().includes(e.target.value.toLowerCase())));
 v.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{old=d.rows[b.dataset.e];id=old[d.pk];f.hidden=false;$('#et').textContent='Editing '+id;d.columns.forEach(c=>{const el=f.elements[c],val=String(old[c]??'');if(el.tagName==='SELECT'&&![...el.options].some(o=>o.value===val))el.add(new Option(val));el.value=['starts_at','deadline'].includes(c)?val.replace(' ','T').slice(0,16):val});f.scrollIntoView()});
 v.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(b.textContent!=='Confirm'){b.textContent='Confirm';return}run(async()=>{await api('admin/'+t,{_delete:d.rows[b.dataset.d][d.pk]});crud(v,t)})});
 v.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{b.outerHTML=['A','B','C'].map(x=>`<button data-team="${x}" data-id="${d.rows[b.dataset.p].id}">Team ${x}</button>`).join(' ');v.querySelectorAll('[data-team]').forEach(y=>y.onclick=()=>run(async()=>{await api('admin/promote',{id:y.dataset.id,team:y.dataset.team});crud(v,t)}))});
 f.onsubmit=e=>{e.preventDefault();run(async()=>{const x=Object.fromEntries(new FormData(f));if(id)for(const k in x)if(x[k]===String(old[k]??''))delete x[k];await api('admin/'+t,{...x,_id:id});toast('Saved');crud(v,t)})}}
addEventListener('hashchange',route);tok.get()?start():login();

async function notify(v){v.innerHTML='<h1>Send notification</h1><form id="nf" class="box"><label>Username (leave empty to send to everyone)<input name="username"></label><label>Title<input name="title" required maxlength="80"></label><label>Message<input name="body" required maxlength="300"></label><button>Send</button></form>';
 $('#nf').onsubmit=e=>{e.preventDefault();const f=e.target;run(async()=>{await api('admin/notify',Object.fromEntries(new FormData(f)));f.reset();toast('Notification sent')})}}

async function guild(v){v.innerHTML='<h1>Add to guild</h1><form id="gf" class="box"><label>Username<input name="username" required></label><label>Team<select name="team"><option>A</option><option>B</option><option>C</option></select></label><button>Add</button></form>';
 $('#gf').onsubmit=e=>{e.preventDefault();const f=e.target;run(async()=>{await api('admin/guild-add',Object.fromEntries(new FormData(f)));f.reset();toast('Added to guild')})}}
