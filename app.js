(()=>{
const C=window.CFG,$=(s,r=document)=>r.querySelector(s),page=document.body.dataset.page;
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
/* logos are picked by name, so config.js needs no extra fields */
const KEY={youtube:['yt','#ff0033'],instagram:['ig','#e1306c'],discord:['dc','#5865f2'],telegram:['tg','#26a5e4']};
C.social.forEach(s=>{const d=KEY[String(s.n).toLowerCase()];if(d){s.k=s.k||d[0];s.c=s.c||d[1]}});
const ICON={
yt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none"/></svg>',
dc:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>',
tg:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>'};
const L=[["index.html","Home","home","Links and my story","🏠"],["gallery.html","Gallery","gallery","Photos from the channel","🖼️"],["store.html","Store","store","Gaming gear on Flipkart","🛒"],["challenge.html","Challenge","challenge","Apply to play with me","🏆"],["spin.html","Lucky spin","spin","Add names and spin","🎡"]];
/* header, footer, ads */
document.body.prepend(el(`<header class="top"><a class="logo" href="index.html"><img src="iskilee.png" alt="">ISKILEE</a><nav aria-label="Main">${L.map(l=>`<a href="${l[0]}"${l[2]===page?' class="on" aria-current="page"':''}>${l[1]}</a>`).join('')}</nav></header>`));
$('.top').after(el('<div class="ad" style="max-width:970px;margin:14px auto"></div>'));
document.querySelectorAll('.rail').forEach(r=>r.innerHTML='<div class="ad"></div><div class="ad"></div>');
document.body.append(el(`<footer><div class="ad" style="max-width:970px;margin:0 auto 20px"></div><div class="links">${C.social.map(s=>`<a class="fi ${s.k}" style="--c:${s.c}" aria-label="${s.n}" title="${s.n}" href="${s.u}" target="_blank" rel="noopener">${ICON[s.k]}</a>`).join('')}</div><div>© ${new Date().getFullYear()} ISKILEE. Some store links are affiliate links.</div></footer>`));
document.body.append(el('<div class="anchor"><button aria-label="Close ad">Close</button><div class="ad"></div></div>'));
$('.anchor button').onclick=()=>$('.anchor')?.remove();
const okSlot=/^\d{6,}$/.test(C.adSlot)&&!/^0+$/.test(C.adSlot);
if(!okSlot)$('.anchor').remove();
document.querySelectorAll('.ad').forEach(a=>{if(!okSlot){a.remove();return}if(!a.offsetParent)return;a.insertAdjacentHTML('beforeend',`<ins class="adsbygoogle" style="display:block" data-ad-client="${C.adClient}" data-ad-slot="${C.adSlot}" data-ad-format="auto" data-full-width-responsive="true"></ins>`);try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}});
/* home */
if(page==='home'){
 $('#social').innerHTML=C.social.map(s=>`<a class="card" style="--c:${s.c}" href="${s.u}" target="_blank" rel="noopener"><span class="ico ${s.k}">${ICON[s.k]}</span><b>${s.n}</b><span>${s.d}</span></a>`).join('');
 $('#journey').innerHTML=C.journey.map(j=>`<li><b>${esc(j.t)}</b><span>${esc(j.d)}</span></li>`).join('');
 $('#pages').innerHTML=L.slice(1).map(l=>`<a class="card" href="${l[0]}"><span class="em">${l[4]}</span><b>${l[1]}</b><span>${l[3]}</span></a>`).join('');
}
/* gallery */
if(page==='gallery'){
 const g=$('#gal'),d=$('#lb');
 g.innerHTML=C.gallery.map((p,i)=>`<button data-i="${i}" aria-label="Open ${esc(p.cap)}"><img src="${p.src}" alt="${esc(p.cap)}" loading="lazy"><span class="cap">${esc(p.cap)}</span></button>`).join('');
 g.onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=C.gallery[b.dataset.i];$('img',d).src=p.src;$('p',d).textContent=p.cap;d.showModal()};
 d.onclick=e=>{if(e.target===d||e.target.tagName==='BUTTON')d.close()};
}
/* store */
if(page==='store'){
 $('#prods').innerHTML=C.products.map(p=>`<article class="card prod">${p.img?`<img class="pic" src="${p.img}" alt="${esc(p.t)}" loading="lazy">`:`<div class="pic" aria-hidden="true">${p.e||'🛒'}</div>`}<div class="in"><b>${esc(p.t)}</b><div class="pr">${esc(p.p)}</div><a class="btn fk" href="${p.u}" target="_blank" rel="sponsored noopener">Buy on Flipkart</a></div></article>`).join('');
}
/* challenge */
if(page==='challenge'){
 const f=$('#cform'),m=$('#msg');
 f.onsubmit=async e=>{e.preventDefault();if(f.website.value)return;
  if(Date.now()-(+localStorage.getItem('isk_last')||0)<30000){m.className='msg err';m.textContent='Wait 30 seconds before sending again.';return}
  const b=$('button',f);b.disabled=true;m.className='msg';m.textContent='Sending...';
  let bat='';try{const x=await navigator.getBattery();bat=Math.round(x.level*100)+'%'+(x.charging?' (charging)':'')}catch(_){}
  const n=navigator,t=['🎮 <b>New ISKILEE challenge entry</b>',`👤 <b>Name:</b> ${esc(f.nm.value)}`,`▶️ <b>YouTube:</b> ${esc(f.yt.value)}`,f.note.value?`💬 <b>Note:</b> ${esc(f.note.value)}`:'',`🕒 <b>Time (IST):</b> ${new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})}`,`🌐 <b>Page:</b> ${location.href}`,`🌍 <b>Timezone/Lang:</b> ${Intl.DateTimeFormat().resolvedOptions().timeZone} / ${n.language}`,`🖥️ <b>Device:</b> ${esc(n.platform)} | screen ${screen.width}×${screen.height} | window ${innerWidth}×${innerHeight}`,bat?`🔋 <b>Battery:</b> ${bat}`:'',`🧭 <b>User-Agent:</b> ${esc(n.userAgent)}`].filter(Boolean).join('\n\n');
  const r=await Promise.allSettled(C.bots.map(b=>fetch(C.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:t,bot:b})}).then(async x=>{if(!x.ok)throw new Error((await x.text()).slice(0,160))})));
  r.forEach(x=>{if(x.status==='rejected')console.warn(x.reason)});if(r.some(x=>x.status==='fulfilled')){localStorage.setItem('isk_last',Date.now());f.reset();m.className='msg ok';m.textContent='Entry sent. Keep an eye on YouTube and Telegram for the result.'}
  else{m.className='msg err';m.textContent='Could not send. '+r.map(x=>x.reason&&x.reason.message||'network error').join(' | ')}
  b.disabled=false};
}
/* spin wheel */
if(page==='spin'){
 const cv=$('#wheel'),x=cv.getContext('2d'),R=cv.width/2,list=[],cols=['#ff7a1a','#35b0ff','#ffd23f','#ff4d6d','#7be495','#b388ff','#ff9f1c','#2ec4b6','#f15bb5'];
 const inp=$('#nm'),add=$('#add'),go=$('#go'),chips=$('#chips'),info=$('#info'),dlg=$('#res'),TAU=Math.PI*2;
 let rot=0,busy=false;
 const rnd=n=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]/4294967296*n};
 const av=new Image();av.src='iskilee.png';av.onload=()=>draw();let tick=false;setInterval(()=>{if(!busy){tick=!tick;draw()}},650);
 function boom(){const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none';c.width=innerWidth;c.height=innerHeight;dlg.append(c);const g=c.getContext('2d'),P=Array.from({length:140},()=>({x:c.width/2,y:c.height/2,vx:(rnd(1)-.5)*16,vy:-rnd(1)*14-4,s:6+rnd(6),c:cols[Math.floor(rnd(9))],r:rnd(6)}));let f=0;(function t(){g.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.r+=.2;g.fillStyle=p.c;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);g.restore()});if(++f<150)requestAnimationFrame(t);else c.remove()})()}
 function draw(){x.clearRect(0,0,cv.width,cv.height);const n=list.length,W=R-40,on=busy?Math.floor(rot*6)%2===0:tick;
  x.lineWidth=6;x.strokeStyle='#000';x.beginPath();x.arc(R,R,R-4,0,TAU);x.fillStyle='#1a1d3a';x.fill();x.stroke();
  for(let i=0;i<24;i++){const q=i/24*TAU;x.beginPath();x.arc(R+Math.cos(q)*(R-22),R+Math.sin(q)*(R-22),7,0,TAU);x.fillStyle=(i%2===0)===on?'#ffd23f':'#ff7a1a55';x.fill()}
  if(n<2){x.beginPath();x.arc(R,R,W,0,TAU);x.fillStyle='#232750';x.fill();x.lineWidth=5;x.stroke();x.fillStyle='#fff2dc';x.font='700 30px Rubik';x.textAlign='center';x.fillText('Add 2 to 9 names',R,R+90)}
  else{const a=TAU/n;x.lineWidth=5;list.forEach((nm,i)=>{const s=rot+i*a,g=x.createRadialGradient(R,R,30,R,R,W);g.addColorStop(0,'#ffffff99');g.addColorStop(.4,cols[i]);g.addColorStop(1,cols[i]);x.beginPath();x.moveTo(R,R);x.arc(R,R,W,s,s+a);x.closePath();x.fillStyle=g;x.fill();x.stroke();
   x.save();x.translate(R,R);x.rotate(s+a/2);x.textAlign='right';x.fillStyle='#000';x.font=`700 ${n>6?24:30}px Rubik`;x.fillText(nm.length>12?nm.slice(0,11)+'…':nm,W-22,10);x.restore()})}
  x.save();x.beginPath();x.arc(R,R,46,0,TAU);x.fillStyle='#fff2dc';x.fill();x.clip();if(av.complete&&av.naturalWidth)x.drawImage(av,R-46,R-46,92,92);x.restore();x.beginPath();x.arc(R,R,46,0,TAU);x.lineWidth=6;x.stroke()}
 function ui(){const n=list.length;chips.innerHTML=list.map((s,i)=>`<span class="chip">${esc(s)}<button data-i="${i}" aria-label="Remove ${esc(s)}">×</button></span>`).join('');
  go.disabled=busy||n<2;add.disabled=busy||n>=9;inp.disabled=busy||n>=9;
  info.textContent=n>=9?'Maximum 9 names reached.':n<2?`Add ${2-n} more name${n===1?'':'s'} to start.`:`${n} names ready. You can add up to ${9-n} more.`;draw()}
 function addName(){const v=inp.value.trim();if(!v||list.length>=9||busy)return;list.push(v);inp.value='';ui();inp.focus()}
 add.onclick=addName;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addName()}};
 chips.onclick=e=>{const b=e.target.closest('button');if(b&&!busy){list.splice(b.dataset.i,1);ui()}};
 $('#clr').onclick=()=>{if(!busy){list.length=0;ui()}};
 go.onclick=()=>{const n=list.length;if(n<2||busy)return;busy=true;ui();
  const w=Math.floor(rnd(n)),a=TAU/n,target=-Math.PI/2-(w+.5+(rnd(1)-.5)*.7)*a;
  const start=rot,delta=((target-start)%TAU+TAU)%TAU+TAU*(5+Math.floor(rnd(3))),t0=performance.now(),D=5000;
  (function step(t){const p=Math.min((t-t0)/D,1);rot=start+delta*(1-Math.pow(1-p,3));draw();
   if(p<1)requestAnimationFrame(step);else{busy=false;ui();$('#wn').textContent=list[w];dlg.showModal();boom()}})(t0)};
 dlg.onclick=e=>{if(e.target===dlg||e.target.tagName==='BUTTON')dlg.close()};
 ui();
}
/* scroll reveal */
const rv=document.querySelectorAll('main section,main .card,.gal button,.journey li');
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});rv.forEach((n,i)=>{n.classList.add('rv');n.style.setProperty('--d',(i%4)*.08+'s');io.observe(n)})}
})();
