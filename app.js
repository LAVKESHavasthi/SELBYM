(()=>{
const C=window.CFG,$=(s,r=document)=>r.querySelector(s),page=document.body.dataset.page;
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const L=[["index.html","Home","home","Links and my story"],["gallery.html","Gallery","gallery","Photos from the channel"],["store.html","Store","store","Gaming gear on Flipkart"],["challenge.html","Challenge","challenge","Apply to play with me"],["spin.html","Lucky spin","spin","Add names and spin"]];
/* header, footer, ads */
document.body.prepend(el(`<header class="top"><a class="logo" href="index.html"><img src="iskilee.png" alt="">ISKILEE</a><nav aria-label="Main">${L.map(l=>`<a href="${l[0]}"${l[2]===page?' class="on" aria-current="page"':''}>${l[1]}</a>`).join('')}</nav></header>`));
$('.top').after(el('<div class="ad" style="max-width:970px;margin:14px auto"></div>'));
document.querySelectorAll('.rail').forEach(r=>r.innerHTML='<div class="ad"></div><div class="ad"></div>');
document.body.append(el(`<footer><div class="ad" style="max-width:970px;margin:0 auto 20px"></div><div class="links">${C.social.map(s=>`<a href="${s.u}" target="_blank" rel="noopener">${s.n}</a>`).join('')}</div><div>© ${new Date().getFullYear()} ISKILEE. Some store links are affiliate links.</div></footer>`));
document.body.append(el('<div class="anchor"><button aria-label="Close ad">Close</button><div class="ad"></div></div>'));
$('.anchor button').onclick=()=>$('.anchor')?.remove();
const okSlot=/^\d{6,}$/.test(C.adSlot)&&!/^0+$/.test(C.adSlot);
if(!okSlot)$('.anchor').remove();
document.querySelectorAll('.ad').forEach(a=>{if(!okSlot){a.remove();return}if(!a.offsetParent)return;a.insertAdjacentHTML('beforeend',`<ins class="adsbygoogle" style="display:block" data-ad-client="${C.adClient}" data-ad-slot="${C.adSlot}" data-ad-format="auto" data-full-width-responsive="true"></ins>`);try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}});
/* home */
if(page==='home'){
 $('#social').innerHTML=C.social.map(s=>`<a class="card" href="${s.u}" target="_blank" rel="noopener"><span class="em">${s.e}</span><b>${s.n}</b><span>${s.d}</span></a>`).join('');
 $('#journey').innerHTML=C.journey.map(j=>`<li><b>${esc(j.t)}</b><span>${esc(j.d)}</span></li>`).join('');
 $('#pages').innerHTML=L.slice(1).map(l=>`<a class="card" href="${l[0]}"><b>${l[1]}</b><span>${l[3]}</span></a>`).join('');
}
/* gallery */
if(page==='gallery'){
 const g=$('#gal'),d=$('#lb');
 g.innerHTML=C.gallery.map((p,i)=>`<button data-i="${i}" aria-label="Open ${esc(p.cap)}"><img src="${p.src}" alt="${esc(p.cap)}" loading="lazy"></button>`).join('');
 g.onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=C.gallery[b.dataset.i];$('img',d).src=p.src;$('p',d).textContent=p.cap;d.showModal()};
 d.onclick=e=>{if(e.target===d||e.target.tagName==='BUTTON')d.close()};
}
/* store */
if(page==='store'){
 $('#prods').innerHTML=C.products.map(p=>`<article class="card prod">${p.img?`<img class="pic" src="${p.img}" alt="${esc(p.t)}" loading="lazy">`:`<div class="pic" aria-hidden="true">${p.e||'🛒'}</div>`}<div class="in"><b>${esc(p.t)}</b><div class="pr">${esc(p.p)}</div><a class="btn" href="${p.u}" target="_blank" rel="sponsored noopener">Buy on Flipkart</a></div></article>`).join('');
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
 function draw(){x.clearRect(0,0,cv.width,cv.height);const n=list.length;
  if(n<2){x.fillStyle='#171a31';x.beginPath();x.arc(R,R,R-8,0,7);x.fill();x.lineWidth=5;x.stroke();x.fillStyle='#fff2dc';x.font='700 30px Rubik';x.textAlign='center';x.fillText('Add 2 to 9 names',R,R+10);return}
  const a=TAU/n;x.lineWidth=5;x.strokeStyle='#000';
  list.forEach((nm,i)=>{const s=rot+i*a;x.beginPath();x.moveTo(R,R);x.arc(R,R,R-8,s,s+a);x.closePath();x.fillStyle=cols[i];x.fill();x.stroke();
   x.save();x.translate(R,R);x.rotate(s+a/2);x.textAlign='right';x.fillStyle='#000';x.font=`700 ${n>6?24:30}px Rubik`;x.fillText(nm.length>12?nm.slice(0,11)+'…':nm,R-34,10);x.restore()});
  x.beginPath();x.arc(R,R,30,0,7);x.fillStyle='#fff2dc';x.fill();x.stroke()}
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
   if(p<1)requestAnimationFrame(step);else{busy=false;ui();$('#wn').textContent=list[w];dlg.showModal()}})(t0)};
 dlg.onclick=e=>{if(e.target===dlg||e.target.tagName==='BUTTON')dlg.close()};
 ui();
}
})();
