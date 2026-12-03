(()=>{
const C=window.CFG,ICON=window.ICON||{},KEY=window.KEY||{},$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],page=document.body.dataset.page,ROOT=document.body.dataset.root||'';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
C.social.forEach(s=>{const d=KEY[String(s.n).toLowerCase()];if(d){s.k=s.k||d[0];s.c=s.c||d[1]}});

/* ===== state: streak, points, missions (saved on this device only) ===== */
const SKEY='isk_v7',blank=()=>({streak:0,best:0,last:'',pts:0,days:{},quiz:{},coins:0,g:{},prof:null,skip:'',gift:null,seen:''});
const pad=n=>String(n).padStart(2,'0'),dk=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
let OFF=0,SYNCED=false;const istKey=()=>{const d=new Date(Date.now()+OFF+330*60000);return d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate())};
const dayDiff=(a,b)=>Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/864e5);
const H=s=>{let h=5381;for(const c of s+'iskx7')h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)},sig=s=>H([s.streak,s.best,s.last,s.pts,s.coins].join('|'));
let S;try{const r=JSON.parse(localStorage.getItem(SKEY)||'null');S=blank();if(r){const m=Object.assign(blank(),r);if(r.h===sig(m))S=m}}catch(_){S=blank()}
const norm=()=>{['streak','best','pts','coins'].forEach(k=>S[k]=Math.max(0,Math.min(1e7,+S[k]||0))|0);S.streak=Math.min(S.streak,7);if(typeof S.days!=='object'||!S.days)S.days={};if(!S.g||typeof S.g!=='object')S.g={}};norm();
/* several tabs open: always pick up the newest saved data so one tab never overwrites another */
const reloadState=()=>{try{const r=JSON.parse(localStorage.getItem(SKEY)||'null');if(!r)return false;const m=Object.assign(blank(),r);if(r.h!==sig(m))return false;Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,m);norm();return true}catch(_){return false}};
const syncTabs=()=>{if(reloadState()){chip();window.dispatchEvent(new Event('isk:update'))}};
window.addEventListener('storage',e=>{if(e.key===SKEY)syncTabs()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncTabs()});
const save=()=>{try{const t=today();if(SYNCED&&(!S.seen||t>S.seen))S.seen=t;Object.keys(S.days).forEach(k=>{if(dayDiff(k,t)>14)delete S.days[k]});S.h=sig(S);localStorage.setItem(SKEY,JSON.stringify(S))}catch(_){}};
const today=()=>{const t=istKey();return S.seen&&t<S.seen?S.seen:t};
const streakNow=()=>{if(!S.last)return 0;const g=dayDiff(S.last,today());if(g<=0)return S.streak;return(g===1&&S.streak<7)?S.streak:0}; /* after day 7 the cycle is over: day 8 shows 0 and the next check-in is day 1 */
const checked=()=>S.last===today();
const todayKey=()=>!!(C.daily&&C.daily.keyOn),DEP='/.netlify/functions/daily';
const MKEYS=['quiz','read','live','visits','game'].concat(todayKey()?['key']:[]);
const submitKey=async v=>{if(!todayKey())return'off';if(dayRec().key)return'done';v=String(v).replace(/\D/g,'');if(v.length!==5)return'bad';
 try{const x=await fetch(DEP,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({a:'key',k:v})});if(x.status===429)return'wait';if(x.status===400||x.status===401||x.status===403)return'bad';if(!x.ok)return'down';const j=await x.json();if(!j.ok)return'bad'}catch(_){return'down'}
 mission('key',10,'today key');return'ok'};
const missionsLeft=()=>{const r=dayRec();return MKEYS.filter(k=>!r[k])};
const missionsDone=()=>missionsLeft().length===0;
const dayRec=()=>S.days[today()]=S.days[today()]||{};
const RANKS=[['Rookie',0],['Bronze',100],['Silver',300],['Gold',700],['Platinum',1400],['Diamond',2500],['Heroic',4000],['Grandmaster',6500]];
const rank=p=>{let i=0;RANKS.forEach((r,j)=>{if(p>=r[1])i=j});const n=RANKS[i+1];return{name:RANKS[i][0],floor:RANKS[i][1],next:n?n[0]:null,need:n?n[1]:null}};
let toastT;const toast=t=>{const x=$('#toast');if(!x)return;x.textContent=t;x.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>x.classList.remove('show'),2600)};
function chip(){const n=streakNow(),c=$('#streakChip');if(!c)return;$('#chipN').textContent=n;c.classList.toggle('hot',checked());$('#chipDot').hidden=checked();c.title=checked()?'Streak safe for today':(missionsDone()?'Check in to keep your streak':'Finish all missions, then check in')}
function checkin(){if(checked()||!missionsDone())return null;const g=S.last?dayDiff(S.last,today()):9;S.streak=(g===1&&S.streak<7)?S.streak+1:1;S.best=Math.max(S.best,S.streak);S.last=today();let p=10,b=S.streak===7;if(b){p+=25;S.gift={d:today(),done:0}}S.pts+=p;dayRec().checkin=1;save();chip();return{streak:S.streak,pts:p,bonus:b}}
function mission(k,p,label){const r=dayRec();if(r[k])return false;r[k]=1;S.pts+=p;save();toast('+'+p+' points'+(label?' · '+label:''));window.dispatchEvent(new Event('isk:update'));return true}
function tgText(lines){return lines.filter(Boolean).join('\n\n')}
/* Each form type goes to ONE Telegram bot; the server decides which (see netlify/functions/sendtelegram.js):
   challenge + play -> first bot | gift + contact + hall -> second bot. Only "contact" may carry a file. */
async function tg(text,type,lock,file){
 const k='isk_last_'+lock;let L0=0;try{L0=+localStorage.getItem(k)||0}catch(_){}if(Date.now()-L0<30000)return{ok:false,err:'Wait 30 seconds before sending again.'};
 try{
  let o;if(file){const fd=new FormData();fd.append('type',type);fd.append('text',text);fd.append('file',file,file.name);o={method:'POST',body:fd}}
  else o={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,type})};
  const x=await fetch(C.endpoint,o);
  if(!x.ok){const t=(await x.text()).slice(0,160);throw new Error(x.status===413?'The file is too big for the server. Use a smaller file.':t)}
  try{localStorage.setItem(k,Date.now())}catch(_){}return{ok:true}
 }catch(err){return{ok:false,err:'Could not send. '+(err&&err.message||'network error')}}
}
const now=()=>new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'});
/* ===== optional profile popup (name + YouTube handle) ===== */
const uidNorm=v=>String(v||'').replace(/[\s-]/g,''),uidOk=v=>/^\d{5,15}$/.test(v);
const ytNorm=v=>{v=(v||'').trim();const m=v.match(/youtube\.com\/(@[\w.\-]+)/i);if(m)v=m[1];v=v.replace(/\s+/g,'');return v&&!v.startsWith('@')?'@'+v:v};
function fill(force){const p=S.prof;if(!p)return;$$('input[name=nm]').forEach(i=>{if(p.n&&(force||!i.value))i.value=p.n});$$('input[name=yt]').forEach(i=>{if(p.y&&(force||!i.value))i.value=p.y});$$('input[name=uid]').forEach(i=>{if(p.u&&(force||!i.value))i.value=p.u})}
function askProf(force){if($('#profD'))return;const d=document.createElement('dialog');d.id='profD';d.className='pdlg';
 d.innerHTML='<h3>Welcome to ISKILEE 👋</h3><p class="note">Optional. Add your name, YouTube handle and Free Fire UID once and every form fills itself. Saved only on this device. You can edit it anytime from the Daily Zone.</p><label>Your name<input name="pn" maxlength="40" autocomplete="off"></label><label>YouTube handle<input name="py" maxlength="60" placeholder="@yourchannel" autocomplete="off"></label><label>Free Fire UID (optional)<input name="pu" maxlength="20" inputmode="numeric" placeholder="e.g. 123456789" autocomplete="off"></label><div class="btns"><button class="btn" data-a="save" type="button">Save</button><button class="btn alt" data-a="skip" type="button">Skip</button></div>';
 document.body.append(d);const p=S.prof||{};$('[name=pn]',d).value=p.n||'';$('[name=py]',d).value=p.y||'';$('[name=pu]',d).value=p.u||'';$('[name=pu]',d).addEventListener('input',e=>{e.target.value=e.target.value.replace(/[^\d\s-]/g,'')});
 const skip=()=>{if(!S.prof){S.skip=today();save()}};
 d.onclick=e=>{let a=e.target.dataset&&e.target.dataset.a;if(!a)return;if(a==='save'){const n=$('[name=pn]',d).value.trim().slice(0,40),y=ytNorm($('[name=py]',d).value).slice(0,60),u=uidNorm($('[name=pu]',d).value);if(u&&!uidOk(u)){toast('UID must be 5 to 15 digits (numbers only)');return}if(n||y||u){S.prof={n,y,u};save();fill(true);toast('Profile saved')}else a='skip'}if(a==='skip')skip();d.close();d.remove()};
 d.addEventListener('cancel',()=>{skip();d.remove()});d.showModal()}
fill();$$('input[name=uid]').forEach(i=>i.addEventListener('input',()=>{i.value=i.value.replace(/[^\d\s-]/g,'')}));if(!S.prof&&!(S.skip&&dayDiff(S.skip,today())<3)&&page!=='404')setTimeout(()=>askProf(),1500);
window.ISK={submitKey,todayKey,missionsDone,missionsLeft,MKEYS,askProf,fill,ytNorm,uidNorm,uidOk,DEP,C,S,$,$$,esc,save,today,istKey,dayDiff,streakNow,checked,checkin,mission,rank,RANKS,toast,tg,tgText,now,dayRec,chip};

/* ===== ads: fill each box with your AdSense unit (Auto ads also run via the page script) ===== */
const okId=v=>/^\d{6,}$/.test(v||'')&&!/^0+$/.test(v);
const slotFor=k=>{const s=C.adSlots||{};const v=s[k==='footer'?'inline':k];return okId(v)?v:(okId(C.adSlot)?C.adSlot:'')};
$$('.ad').forEach(a=>{const k=a.dataset.k,slot=slotFor(k);
 if(!slot||(a.closest('.rail')&&innerWidth<1280)){a.remove();return}
 a.classList.add('live');a.insertAdjacentHTML('beforeend',`<ins class="adsbygoogle" style="display:block" data-ad-client="${C.adClient}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>`);
 try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(_){}});
const anc=$('#anchorAd');if(anc){if(!slotFor('anchor')||innerWidth>=800)anc.remove();else $('button',anc).onclick=()=>anc.remove()}
if(!$('#anchorAd'))document.body.style.paddingBottom='0';

/* ===== live bar, announcement ===== */
(function(){
 const L=C.live,bar=$('#livebar'),A=C.announcement;
 if(A&&A.text){const a=$('#annc');a.hidden=false;a.innerHTML=esc(A.text)+(A.link?` <a href="${esc(A.link)}" target="_blank" rel="noopener">${esc(A.linkText||'Open')}</a>`:'')}
 if(!L||!bar)return;$('#lbBtn').href=L.url||'https://youtube.com/@iskilee';
 const f=ms=>{const s=Math.max(0,Math.floor(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return pad(h)+':'+pad(m)+':'+pad(s%60)};
 window.ISK.liveInfo=()=>{const[sh,sm]=L.start.split(':').map(Number),[eh,em]=L.end.split(':').map(Number),off=330*60000,i=new Date(Date.now()+off),y=i.getUTCFullYear(),m=i.getUTCMonth(),d=i.getUTCDate(),t=Date.now(),a=Date.UTC(y,m,d,sh,sm)-off,b=Date.UTC(y,m,d,eh,em)-off;
  if(t>=a&&t<b)return{live:true};return{live:false,ms:t<a?a-t:a+864e5-t}};
 const tick=()=>{const i=window.ISK.liveInfo(),c=$('#lbCount');bar.classList.toggle('on',i.live);
  if(i.live){$('#lbTxt').textContent='LIVE NOW: '+(L.title||'Free Fire live');c.textContent='';$('#lbBtn').textContent='Join the stream'}
  else{$('#lbTxt').textContent='Next live in';c.textContent=f(i.ms);$('#lbBtn').textContent='Watch on YouTube'}
  window.dispatchEvent(new CustomEvent('isk:tick',{detail:i}))};
 tick();setInterval(tick,1000);
})();
chip();
/* ===== server clock (stops device-clock cheating) + daily visit tracker: 5 visits x 2 minutes ===== */
fetch(ROOT+'robots.txt',{method:'HEAD',cache:'no-store'}).then(r=>{const d=Date.parse(r.headers.get('date'));if(d){OFF=d-Date.now();SYNCED=true;chip();window.dispatchEvent(new Event('isk:update'))}}).catch(()=>{});
(function(){const N=5,T=120;let t=0,last=Date.now(),counted=false;const box=document.createElement('div');box.className='vis';box.innerHTML='<span></span><i><u></u></i>';document.body.append(box);
 const fmt=s=>Math.floor(s/60)+':'+pad(Math.ceil(s)%60);
 setInterval(()=>{const n=Date.now();if(!document.hidden&&n-last<2500)t+=(n-last)/1000;last=n;const r=dayRec(),v=r.vis||0;
  if(!counted&&t>=T){counted=true;if(v<N){r.vis=v+1;save();toast('Visit '+r.vis+'/'+N+' counted');if(r.vis===N)mission('visits',15,'5 visits done');window.dispatchEvent(new Event('isk:update'))}}
  const nv=r.vis||0;
  if(nv>=N){box.querySelector('span').textContent='✅ 5 visits done today';box.querySelector('u').style.width='100%';if(!box.dataset.d){box.dataset.d=1;setTimeout(()=>box.remove(),6000)}return}
  box.querySelector('span').textContent=counted?`✅ Visit ${nv}/${N} counted. Open again for the next`:`Visit ${nv+1}/${N} · ${fmt(Math.max(0,T-t))} left`;
  box.querySelector('u').style.width=Math.min(100,t/T*100)+'%'},1000)})();
document.addEventListener('click',e=>{
 const m=e.target.closest('[data-mission]');if(m&&m.dataset.mission==='live')mission('live',10,'stream opened');
 const c=e.target.closest('[data-copy]');if(c){navigator.clipboard&&navigator.clipboard.writeText(c.dataset.copy).then(()=>toast('Copied'),()=>toast('Copy failed'))}});
/* reading a guide for 15 seconds counts as the "read" mission */
if(page==='blog'&&document.body.dataset.slug)setTimeout(()=>{if(!document.hidden)mission('read',10,'guide read')},15000);

/* ===== home ===== */
if(page==='home'){
 $('#social').innerHTML=C.social.map(s=>`<a class="card" style="--c:${s.c}" href="${esc(s.u)}" target="_blank" rel="noopener"><span class="ico ${s.k}">${ICON[s.k]||''}</span><b>${esc(s.n)}</b><span>${esc(s.d)}</span></a>`).join('');
 $('#journey').innerHTML=C.journey.map(j=>`<li><b>${esc(j.t)}</b><span>${esc(j.d)}</span></li>`).join('');
 $('#pages').innerHTML=[['daily.html','Daily Zone','Streak, quiz and rewards','🔥'],['hub.html','Player Hub','Daily drill, match journal, badges','🧭'],['blog.html','Blog','Guides for Free Fire players','📝'],['tools.html','Tools','Name maker, sensitivity, stats','🛠️'],['challenge.html','Challenge','Enter, or ask to play with me','🏆'],['spin.html','Lucky spin','Add names and spin','🎡'],['games.html','Games','Play and win coins','🎮'],['gallery.html','Gallery','Photos from the channel','🖼️'],['store.html','Store','Gaming gear on Flipkart','🛒']].map(l=>`<a class="card" href="${l[0]}"><span class="em">${l[3]}</span><b>${l[1]}</b><span>${l[2]}</span></a>`).join('');
 const h=$('#hStreak'),n=streakNow();if(n>0)h.textContent=checked()?`🔥 ${n}-day streak. Come back tomorrow to keep it.`:`Your ${n}-day streak is waiting. Finish today's missions, then check in.`;
}
/* ===== gallery ===== */
if(page==='gallery'){
 const g=$('#gal'),d=$('#lb'),G=C.gallery||[];let cur=0;
 /* Image loading: the host blocks direct (hotlinked) loading, so try our own proxy first (it sends the right Referer), then direct, then a placeholder. */
 const px=u=>'/.netlify/functions/download?i=1&u='+encodeURIComponent(u);
 const chain=(...us)=>{const o=[];us.filter(Boolean).forEach(u=>{if(/^https?:/.test(u))o.push(px(u));o.push(u)});return[...new Set(o)]};
 const host=p=>p.by||(p.page?new URL(p.page).hostname:'');
 const PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34205f"/><stop offset="1" stop-color="#ff7a1a"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><text x="200" y="150" font-size="64" text-anchor="middle">🎮</text><text x="200" y="215" font-size="20" fill="#fff" text-anchor="middle" font-family="sans-serif">Tap to open</text><text x="200" y="245" font-size="16" fill="#fff" text-anchor="middle" font-family="sans-serif">or use Source page</text></svg>');
 /* Phone-safe loader: tries each address with a 9 second limit, then shows the placeholder. Works even when a browser never fires an error event. */
 function load(im,urls,done){let i=0;const next=()=>{if(i>=urls.length){im.classList.add('bad');im.src=PH;im.classList.add('ready');done&&done(false);return}
   const u=urls[i++],t=new Image(),to=setTimeout(()=>{t.onload=t.onerror=null;next()},9000);t.referrerPolicy='no-referrer';
   t.onload=()=>{clearTimeout(to);if(t.naturalWidth>8){im.classList.remove('bad');im.src=u;im.classList.add('ready');done&&done(true)}else next()};t.onerror=()=>{clearTimeout(to);next()};t.src=u};next()}
 g.innerHTML=G.map((p,i)=>`<figure class="gc"><div class="gimg" role="button" tabindex="0" data-i="${i}" aria-label="Open ${esc(p.cap)}"><img alt="${esc(p.cap)}" decoding="async" referrerpolicy="no-referrer"><span class="gbadge">HD</span></div><figcaption><b>${esc(p.cap)}</b>${p.page?`<span class="gby">Source: <a href="${esc(p.page)}" target="_blank" rel="noopener nofollow">${esc(host(p))}</a></span>`:'<span class="gby">Source: ISKILEE</span>'}<span class="gact"><button class="btn sm" type="button" data-dl="${i}">⬇ Download</button>${p.page?`<a class="btn alt sm" href="${esc(p.page)}" target="_blank" rel="noopener nofollow">Source page</a>`:''}</span></figcaption></figure>`).join('');
 const start=b=>{const im=$('img',b),p=G[+b.dataset.i];load(im,chain(p.th,p.src))};
 if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);start(e.target)}}),{rootMargin:'400px 0px'});$$('.gimg',g).forEach(b=>io.observe(b))}else $$('.gimg',g).forEach(start);
 const nm=p=>(p.cap||'free-fire').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 const save=(blob,name)=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);toast('Download started')};
 async function dl(p,btn){const name='iskilee-free-fire-'+nm(p),old=btn&&btn.textContent;if(btn){btn.disabled=true;btn.textContent='Downloading...'}
  try{
   if(p.local){const r=await fetch(p.src);save(await r.blob(),name+'.png');return}
   const tries=[()=>fetch('/.netlify/functions/download?n='+encodeURIComponent(name)+'&u='+encodeURIComponent(p.src)),()=>fetch(p.src,{mode:'cors',referrerPolicy:'no-referrer'})];
   for(const t of tries){try{const r=await t();if(r.ok&&/^image\//.test(r.headers.get('content-type')||'')){const b=await r.blob();save(b,name+(b.type.includes('png')?'.png':b.type.includes('webp')?'.webp':'.jpg'));return}}catch(_){}}
   window.open(p.src,'_blank','noopener');toast('Opened in a new tab. Long-press or right-click the image to save it.');
  }finally{if(btn){btn.disabled=false;btn.textContent=old}}}
 const show=i=>{cur=(i+G.length)%G.length;const p=G[cur],im=$('img',d),my=++lbTok;im.classList.remove('bad');im.removeAttribute('src');im.alt=p.cap;
  load(im,chain(p.th||p.src),ok=>{if(my!==lbTok||!ok)return;const big=new Image();big.referrerPolicy='no-referrer';const bu=chain(p.src);let k=0;const tryB=()=>{if(k>=bu.length||my!==lbTok)return;big.onload=()=>{if(my===lbTok&&big.naturalWidth>8)im.src=big.src;else tryB()};big.onerror=tryB;big.src=bu[k++]};tryB()});
  $('.lbcap',d).textContent=p.cap;
  $('.lbby',d).innerHTML=p.page?`Source: <a href="${esc(p.page)}" target="_blank" rel="noopener nofollow">${esc(host(p))}</a> · Free Fire © Garena`:'Source: ISKILEE';$('.lbsrc',d).hidden=!p.page;if(p.page)$('.lbsrc',d).href=p.page;$('.lbn',d).textContent=(cur+1)+' / '+G.length};
 let lbTok=0;
 g.onclick=e=>{const b=e.target.closest('[data-dl]');if(b){dl(G[+b.dataset.dl],b);return}const o=e.target.closest('.gimg');if(o){show(+o.dataset.i);d.showModal()}};g.onkeydown=e=>{const o=e.target.closest&&e.target.closest('.gimg');if(o&&(e.key==='Enter'||e.key===' ')){e.preventDefault();show(+o.dataset.i);d.showModal()}};
 $('.lbdl',d).onclick=e=>dl(G[cur],e.currentTarget);$('.lbprev',d).onclick=()=>show(cur-1);$('.lbnext',d).onclick=()=>show(cur+1);$('.lbx',d).onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
 }

/* ===== store ===== */
if(page==='store'){
 const live=C.products.filter(p=>!/^https?:\/\/(www\.)?flipkart\.com\/?$/i.test(p.u||''));
 const box=$('#prods');
 box.innerHTML=live.length?live.map((p,i)=>`<article class="card prod">${p.img?`<img class="pic" data-i="${i}" src="${esc(p.img)}" alt="${esc(p.t)}" loading="lazy">`:`<div class="pic" aria-hidden="true">${p.e||'🛒'}</div>`}<div class="in"><b>${esc(p.t)}</b><div class="pr">${esc(p.p)}</div><a class="btn fk" href="${esc(p.u)}" target="_blank" rel="sponsored noopener">Buy on Flipkart</a></div></article>`).join(''):'<p class="note">New gear is coming soon.</p>';
 $$('img.pic',box).forEach(im=>im.addEventListener('error',()=>{const d=document.createElement('div');d.className='pic';d.setAttribute('aria-hidden','true');d.textContent=live[im.dataset.i].e||'🛒';im.replaceWith(d)}));
}
/* ===== challenge + apply for play with me ===== */
if(page==='challenge'){
 const f=$('#cform'),m=$('#msg'),pf=$('#pform'),pm=$('#pMsg');
 const showTab=t=>{$$('#fTabs button').forEach(b=>b.classList.toggle('on',b.dataset.f===t));$('#pc-c').hidden=t!=='c';$('#pc-p').hidden=t!=='p';try{history.replaceState(null,'',t==='p'?'#play':'#challenge')}catch(_){}};
 $('#fTabs').onclick=e=>{const b=e.target.closest('button');if(b)showTab(b.dataset.f)};
 showTab(location.hash==='#play'?'p':'c');
 f.onsubmit=async e=>{e.preventDefault();if(f.website.value)return;
  const cu=uidNorm(f.uid.value);if(cu&&!uidOk(cu)){m.className='msg err';m.textContent='UID must be numbers only (5 to 15 digits), or leave it empty.';f.uid.focus();return}
  const b=$('button[type=submit]',f);b.disabled=true;m.className='msg';m.textContent='Sending...';
  let bat='';try{const x=await navigator.getBattery();bat=Math.round(x.level*100)+'%'+(x.charging?' (charging)':'')}catch(_){}
  const n=navigator,t=tgText(['🎮 <b>New ISKILEE challenge entry</b>',`👤 <b>Name:</b> ${esc(f.nm.value)}`,`▶️ <b>YouTube:</b> ${esc(f.yt.value)}`,cu?`🆔 <b>Free Fire UID:</b> <code>${esc(cu)}</code>`:'',f.note.value?`💬 <b>Note:</b> ${esc(f.note.value)}`:'',`🕒 <b>Time (IST):</b> ${now()}`,`🌐 <b>Page:</b> ${location.href}`,`🌍 <b>Timezone/Lang:</b> ${Intl.DateTimeFormat().resolvedOptions().timeZone} / ${n.language}`,`🖥️ <b>Device:</b> ${esc(n.platform)} | screen ${screen.width}×${screen.height} | window ${innerWidth}×${innerHeight}`,bat?`🔋 <b>Battery:</b> ${bat}`:'',`🔥 <b>Streak:</b> ${streakNow()} days, ${S.pts} points`,`🧭 <b>User-Agent:</b> ${esc(n.userAgent)}`]);
  const r=await tg(t,'challenge','challenge');
  if(r.ok){f.reset();fill();m.className='msg ok';m.textContent='Entry sent. Keep an eye on YouTube and Telegram for the result.'}else{m.className='msg err';m.textContent=r.err}
  b.disabled=false};
 pf.onsubmit=async e=>{e.preventDefault();if(pf.website.value)return;
  const uid=pf.uid.value.replace(/[\s-]/g,'');
  if(!/^\d{5,15}$/.test(uid)){pm.className='msg err';pm.textContent='Your Free Fire UID must be numbers only (5 to 15 digits). Open Free Fire, tap your profile and copy the ID.';pf.uid.focus();return}
  const b=$('button[type=submit]',pf);b.disabled=true;pm.className='msg';pm.textContent='Sending...';
  const t=tgText(['🤝 <b>Apply for play with me</b>',`👤 <b>Name:</b> ${esc(pf.nm.value)}`,`▶️ <b>YouTube:</b> ${esc(pf.yt.value)}`,`🆔 <b>Free Fire UID:</b> <code>${esc(uid)}</code>`,pf.note.value?`💬 <b>Message:</b> ${esc(pf.note.value)}`:'',`🔥 <b>Site streak:</b> ${streakNow()} days · ${esc(rank(S.pts).name)}`,`🕒 <b>Time (IST):</b> ${now()}`]);
  const r=await tg(t,'play','play');
  if(r.ok){pf.reset();fill();pm.className='msg ok';pm.textContent='Request sent. If I pick you, I will message you your UID on Telegram or YouTube. Watch the stream!'}else{pm.className='msg err';pm.textContent=r.err}
  b.disabled=false};
}
/* ===== contact (with optional image / PDF under 5 MB) ===== */
if(page==='contact'){
 const f=$('#kform'),m=$('#kMsg'),fi=$('#kFile'),info=$('#kFileInfo'),clr=$('#kFileClr');let file=null;
 const LIM=5*1024*1024,OK=['image/jpeg','image/png','image/webp','image/gif','application/pdf'];
 const kb=n=>n>=1048576?(n/1048576).toFixed(2)+' MB':Math.max(1,Math.round(n/1024))+' KB';
 const setInfo=(t,err)=>{info.textContent=t;info.className='fnote'+(err?' err':'')};
 const reset=()=>{file=null;fi.value='';clr.hidden=true;setInfo('Optional. JPG, PNG, WEBP, GIF or PDF, smaller than 5 MB.')};
 /* a phone photo is often over 5 MB: shrink it in the browser so the visitor does not have to */
 async function shrink(fl){try{const bm=await createImageBitmap(fl),k=Math.min(1,2200/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(bm,0,0,c.width,c.height);
  const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));if(bl&&bl.size<LIM)return new File([bl],(fl.name.replace(/\.[^.]+$/,'')||'photo')+'.jpg',{type:'image/jpeg'})}catch(_){}return null}
 fi.onchange=async()=>{const x=fi.files&&fi.files[0];if(!x){reset();return}
  const pdf=x.type==='application/pdf'||/\.pdf$/i.test(x.name),img=/^image\/(jpeg|png|webp|gif)$/.test(x.type);
  if(!pdf&&!img&&!OK.includes(x.type)){reset();setInfo('This file type is not allowed. Choose a JPG, PNG, WEBP, GIF or PDF.',1);return}
  if(x.size>=LIM){if(img&&x.type!=='image/gif'){setInfo('Making the picture smaller...');const y=await shrink(x);if(y){file=y;clr.hidden=false;setInfo('📎 '+y.name+' ('+kb(y.size)+', resized to fit)');return}}reset();setInfo('This file is '+kb(x.size)+'. It must be smaller than 5 MB.',1);return}
  file=x;clr.hidden=false;setInfo('📎 '+x.name+' ('+kb(x.size)+')')};
 clr.onclick=reset;reset();
 f.onsubmit=async e=>{e.preventDefault();if(f.website.value)return;const b=$('button[type=submit]',f);b.disabled=true;m.className='msg';m.textContent=file?'Sending message and file...':'Sending...';
  const t=tgText(['📩 <b>New website message</b>',`👤 <b>Name:</b> ${esc(f.nm.value)}`,`📬 <b>Reply to:</b> ${esc(f.re.value)}`,`🏷️ <b>Topic:</b> ${esc(f.tp.value)}`,`💬 <b>Message:</b> ${esc(f.msg.value)}`,file?`📎 <b>File:</b> ${esc(file.name)}`:'',`🕒 <b>Time (IST):</b> ${now()}`,`🌐 <b>Page:</b> ${location.href}`]);
  const r=await tg(t,'contact','contact',file);
  if(r.ok){f.reset();fill();reset();m.className='msg ok';m.textContent='Message sent. Thank you, I will reply soon.'}else{m.className='msg err';m.textContent=r.err}
  b.disabled=false};
}
/* ===== spin wheel ===== */
if(page==='spin'){
 const cv=$('#wheel'),x=cv.getContext('2d'),R=cv.width/2,players=[],cols=['#ff7a1a','#35b0ff','#ffd23f','#ff4d6d','#7be495','#b388ff','#ff9f1c','#2ec4b6','#f15bb5','#e9edc9','#9b5de5','#00bbf9'];
 let list=players,mode='players',title='The winner is';
 const inp=$('#nm'),add=$('#add'),go=$('#go'),chips=$('#chips'),info=$('#info'),dlg=$('#res'),TAU=Math.PI*2;
 let rot=0,busy=false;
 const rnd=n=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]/4294967296*n};
 const av=new Image();av.src=ROOT+'iskilee.png';av.onload=()=>draw();let tick=false;setInterval(()=>{if(!busy){tick=!tick;draw()}},650);
 function boom(){const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none';c.width=innerWidth;c.height=innerHeight;dlg.append(c);const g=c.getContext('2d'),P=Array.from({length:140},()=>({x:c.width/2,y:c.height/2,vx:(rnd(1)-.5)*16,vy:-rnd(1)*14-4,s:6+rnd(6),c:cols[Math.floor(rnd(9))],r:rnd(6)}));let f=0;(function t(){g.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.r+=.2;g.fillStyle=p.c;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);g.restore()});if(++f<150)requestAnimationFrame(t);else c.remove()})()}
 function draw(){x.clearRect(0,0,cv.width,cv.height);const n=list.length,W=R-40,on=busy?Math.floor(rot*6)%2===0:tick;
  x.lineWidth=6;x.strokeStyle='#000';x.beginPath();x.arc(R,R,R-4,0,TAU);x.fillStyle='#1a1d3a';x.fill();x.stroke();
  for(let i=0;i<24;i++){const q=i/24*TAU;x.beginPath();x.arc(R+Math.cos(q)*(R-22),R+Math.sin(q)*(R-22),7,0,TAU);x.fillStyle=(i%2===0)===on?'#ffd23f':'#ff7a1a55';x.fill()}
  if(n<2){x.beginPath();x.arc(R,R,W,0,TAU);x.fillStyle='#232750';x.fill();x.lineWidth=5;x.stroke();x.fillStyle='#fff2dc';x.font='700 30px Rubik';x.textAlign='center';x.fillText('Add 2 to 9 names',R,R+90)}
  else{const a=TAU/n;x.lineWidth=5;list.forEach((nm,i)=>{const s=rot+i*a,g=x.createRadialGradient(R,R,30,R,R,W);g.addColorStop(0,'#ffffff99');g.addColorStop(.4,cols[i]);g.addColorStop(1,cols[i]);x.beginPath();x.moveTo(R,R);x.arc(R,R,W,s,s+a);x.closePath();x.fillStyle=g;x.fill();x.stroke();
   x.save();x.translate(R,R);x.rotate(s+a/2);x.textAlign='right';x.fillStyle='#000';x.font=`700 ${n>6?24:30}px Rubik`;x.fillText(nm.length>12?nm.slice(0,11)+'…':nm,W-22,10);x.restore()})}
  x.save();x.beginPath();x.arc(R,R,46,0,TAU);x.fillStyle='#fff2dc';x.fill();x.clip();if(av.complete&&av.naturalWidth)x.drawImage(av,R-46,R-46,92,92);x.restore();x.beginPath();x.arc(R,R,46,0,TAU);x.lineWidth=6;x.stroke()}
 function ui(){const n=list.length;chips.innerHTML=list.map((s,i)=>`<span class="chip">${esc(s)}<button data-i="${i}" aria-label="Remove ${esc(s)}">×</button></span>`).join('');
  go.disabled=busy||n<2;const pm=mode==='players';[$('label[for=nm]'),$('.row'),chips,$('#clr')].forEach(el=>el.hidden=!pm);$('#sq').hidden=!(mode==='squad'||mode==='duo');$('#regen').hidden=$('#sq').hidden;add.disabled=busy||n>=9;inp.disabled=busy||n>=9;
  info.textContent=mode!=='players'?'Tap Spin. The result is picked with the secure random generator.':n>=9?'Maximum 9 names reached.':n<2?`Add ${2-n} more name${n===1?'':'s'} to start.`:`${n} names ready. You can add up to ${9-n} more.`;draw()}
 function addName(){const v=inp.value.trim();if(!v||list.length>=9||busy)return;list.push(v);inp.value='';ui();inp.focus()}
 add.onclick=addName;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addName()}};
 chips.onclick=e=>{const b=e.target.closest('button');if(b&&!busy){list.splice(b.dataset.i,1);ui()}};
 $('#clr').onclick=()=>{if(!busy){list.length=0;ui()}};
 go.onclick=()=>{const n=list.length;if(n<2||busy)return;busy=true;ui();
  const w=Math.floor(rnd(n)),a=TAU/n,target=-Math.PI/2-(w+.5+(rnd(1)-.5)*.7)*a;
  const start=rot,delta=((target-start)%TAU+TAU)%TAU+TAU*(5+Math.floor(rnd(3))),t0=performance.now(),D=5000;
  (function step(t){const p=Math.min((t-t0)/D,1);rot=start+delta*(1-Math.pow(1-p,3));draw();
   if(p<1)requestAnimationFrame(step);else{busy=false;ui();$('p',dlg).textContent=title;$('#wn').textContent=list[w];dlg.showModal();boom()}})(t0)};
 dlg.onclick=e=>{if(e.target===dlg||e.target.tagName==='BUTTON')dlg.close()};
 const MD={chance:['Spins you get',['1','2','3','4']],rupee:['You win',[...Array(10).keys()].map(i=>'₹'+i)],dia:['Diamonds won',[0,5,10,15,20].map(v=>v+' 💎')],squad:['Your squad',null],duo:['Your duo',null]};
 const combo=k=>{const N=Math.max(k+1,Math.min(12,+$('#sqN').value||8)),seen=new Set();let tr=0;while(seen.size<9&&tr++<300){const a=[];while(a.length<k){const v=1+Math.floor(rnd(N));if(!a.includes(v))a.push(v)}seen.add(a.sort((p,q)=>p-q).join(','))}return[...seen]};
 function setMode(m){if(busy)return;mode=m;$$('#sTabs button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));if(m==='players'){list=players;title='The winner is'}else{const d=MD[m];title=d[0];list=d[1]||combo(m==='squad'?4:2)}ui()}
 $('#sTabs').onclick=e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m)};$('#regen').onclick=()=>setMode(mode);$('#sqN').onchange=()=>setMode(mode);
 ui();
}
/* ===== install prompt + service worker + optional push (OneSignal) ===== */
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.ISK.installEv=e;window.dispatchEvent(new Event('isk:install'))});
if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))addEventListener('load',()=>navigator.serviceWorker.register(ROOT+'sw.js').catch(()=>{}));
if(C.oneSignalAppId){window.OneSignalDeferred=window.OneSignalDeferred||[];const s=document.createElement('script');s.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';s.defer=true;document.head.append(s);
 window.OneSignalDeferred.push(async O=>{try{await O.init({appId:C.oneSignalAppId,serviceWorkerPath:'sw.js',serviceWorkerParam:{scope:'/'},notifyButton:{enable:false}})}catch(_){}})}
/* ===== scroll reveal ===== */
const rv=$$('main section:not(.tool):not(.phead),main .card,.gal button,.journey li');
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -4% 0px'});rv.forEach((n,i)=>{n.classList.add('rv');n.style.setProperty('--d',(i%4)*.06+'s');io.observe(n)});
 /* safety net: a very tall block (the gallery on a phone) must never stay hidden */
 setTimeout(()=>rv.forEach(n=>n.classList.add('in')),3500)}
})();
