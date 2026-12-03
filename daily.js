(()=>{
const I=window.ISK,C=I.C,$=I.$,esc=I.esc,S=I.S;
const MISSIONS=[['quiz','Answer the question of the day','+5 to +20','#quiz'],['read','Read a guide for 15 seconds','+10','blog.html'],['live','Open the stream','+10','https://youtube.com/@iskilee'],['visits','Open the website 5 times, 2 minutes each','+15',''],['game','Play a game and finish a run','+10','games.html'],['key','Today Key: check today 9-11:30 PM live streaming and get your key','+10','KEY'],['checkin','Check in for today (unlocks after all missions)','+10','']];
const shareText=()=>{const n=I.streakNow();return(n?`I'm on a ${n}-day streak on ISKILEE! 🔥 Can you beat it?`:'Join me on ISKILEE for daily Free Fire rewards, guides and live streams!')+' '+location.origin+'/daily.html'};

let keyDraft='',G='',gTried=false,gFail=false;
function render(){
 const ae=document.activeElement,hadFocus=ae&&ae.id==='keyIn';
 const n=I.streakNow(),p=S.pts,r=I.rank(p),dr=I.dayRec();MISSIONS[3][1]='Open the website 5 times, 2 minutes each ('+(dr.vis||0)+'/5)';gift();
 $('#sNum').textContent=n;$('#bNum').textContent=Math.max(S.best,n);$('#pNum').textContent=p;$('#rName').textContent=r.name;
 $('#rBar').style.width=(r.next?Math.round((p-r.floor)/(r.need-r.floor)*100):100)+'%';
 $('#rNext').textContent=r.next?`${r.need-p} points to ${r.next}`:'Top rank reached';
 const done=n===0?0:((n-1)%7)+1;
 $('#week').innerHTML=Array.from({length:7},(_,i)=>{const d=i+1,c=d<=done?'done':(d===done+1&&!I.checked()?'today':'');return`<div class="${c}" title="Day ${d}">${d===7?'🎁':d<=done?'✓':'D'+d}</div>`}).join('');
 const b=$('#btnCheck'),left=I.missionsLeft().length;b.disabled=I.checked()||left>0;b.textContent=I.checked()?'Checked in today ✓':(left?`🔒 Finish ${left} more mission${left>1?'s':''} to check in`:'Check in for today');
 if(!I.checked()){const m=$('#ciMsg');m.className='msg';m.textContent=left?`Missions done: ${I.MKEYS.length-left}/${I.MKEYS.length}. Complete all of them to unlock your daily check-in.`:'All missions done! Check in now to keep your streak.'}
 $('#shWa').href='https://wa.me/?text='+encodeURIComponent(shareText());
 $('#shTg').href='https://t.me/share/url?url='+encodeURIComponent(location.origin+'/daily.html')+'&text='+encodeURIComponent(shareText().replace(location.origin+'/daily.html','').trim());
 $('#missions').innerHTML=MISSIONS.filter(m=>m[0]!=='key'||I.todayKey()).map(m=>{const ok=dr[m[0]];
  if(m[0]==='key'&&!ok)return`<li><span class="ck"></span><span>${m[1]} <a href="https://youtube.com/@iskilee" data-mission="live" target="_blank" rel="noopener">(open stream)</a><form class="keyf" id="keyF" autocomplete="off"><input id="keyIn" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="5" placeholder="5-digit key" aria-label="Today key" value="${esc(keyDraft)}"><button class="btn sm" type="submit">Submit</button></form><small class="keym" id="keyM" role="status"></small></span><em>${m[2]}</em></li>`;
  const t=m[3]&&m[3]!=='KEY'&&!ok?`<a href="${m[3]}"${m[3].startsWith('http')?' data-mission="live" target="_blank" rel="noopener"':''}>${m[1]}</a>`:m[1];return`<li class="${ok?'done':''}"><span class="ck">${ok?'✓':''}</span><span>${t}</span><em>${m[2]}</em></li>`}).join('');
 const kf=$('#keyF');if(kf){const ki=$('#keyIn');ki.oninput=()=>{ki.value=ki.value.replace(/\D/g,'').slice(0,5);keyDraft=ki.value};if(hadFocus)ki.focus();
  kf.onsubmit=async e=>{e.preventDefault();const sb=$('button',kf);sb.disabled=true;const r=await I.submitKey(ki.value);const m=$('#keyM'),k2=$('#keyIn'),b2=$('#keyF button');if(b2)b2.disabled=false;if(!m)return;
   if(r==='bad'){m.textContent='Wrong key. Watch the live stream (9-11:30 PM IST) and try again.';m.className='keym bad';if(k2)k2.select()}else if(r==='wait'){m.textContent='Too many wrong tries. Please wait 10 minutes and try again.';m.className='keym bad'}else if(r==='down'){m.textContent='Could not check the key right now. Check your internet and try again.';m.className='keym bad'}else if(r==='ok')keyDraft=''}}
 $('#perk').textContent=(C.daily&&C.daily.perk)||'';
}
$('#btnCheck').onclick=()=>{const r=I.checkin();if(!r){render();return}const m=$('#ciMsg');m.className='msg ok';m.textContent=`Day ${r.streak}! +${r.pts} points${r.bonus?' (includes a 7-day bonus). 🎁 Gift unlocked, see below!':'. Come back tomorrow to keep the streak.'}`;I.toast('🔥 Day '+r.streak);render();if(r.bonus)$('#gift').scrollIntoView({behavior:'smooth',block:'center'})};
$('#shCp').onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(shareText()).then(()=>I.toast('Copied'),()=>I.toast('Copy failed'));
window.addEventListener('isk:update',render);render();
const D0=I.today();setInterval(()=>{if(I.today()!==D0)location.reload()},20000);

/* stream card */
function room(){const r=(C.daily&&C.daily.room)||{};
 $('#roomBox').innerHTML=r.date===I.istKey()&&r.id?`<b>Today's custom room</b><br>Room ID: <b>${esc(r.id)}</b>${r.pass?` · Password: <b>${esc(r.pass)}</b>`:''}<br><span class="note">${esc(r.note||'')}</span>`:'Room ID and password for the custom room appear here shortly before the stream. Check back soon.'}
room();
window.addEventListener('isk:tick',e=>{const i=e.detail,L=C.live;$('#lvTxt').textContent=i.live?'🔴 Live now! Join the stream.':`Daily Free Fire live from ${L.start} to ${L.end} IST.`;
 const t=Math.floor((i.ms||0)/1000);$('#lvCount').textContent=i.live?'LIVE':'Starts in '+[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(x=>String(x).padStart(2,'0')).join(':')});

/* codes: shown for 3 days after the date you add */
(function(){const list=((C.daily&&C.daily.codes)||[]).filter(c=>{const g=I.dayDiff(c.d,I.istKey());return g>=0&&g<=3});
 $('#codeList').innerHTML=list.length?list.map(c=>`<div class="codeitem"><div><code>${esc(c.c)}</code><small>${esc(c.n||'Reward')} · added ${esc(c.d)}</small></div><button class="btn alt sm" type="button" data-copy="${esc(c.c)}">Copy</button></div>`).join(''):'<p class="note">No new checked codes today. Check back after the stream or follow Telegram for alerts.</p>'})();

/* question of the day */
(function(){const Q=window.QUIZ||[];if(!Q.length)return;
 const day=Math.floor(Date.parse(I.today()+'T00:00:00Z')/864e5),q=Q[day%Q.length],opts=$('#qOpts'),res=$('#qRes');
 $('#qText').textContent=q[0];
 opts.innerHTML=q[1].map((o,i)=>`<button type="button" data-i="${i}">${esc(o)}</button>`).join('');
 const show=(pick)=>{[...opts.children].forEach((b,i)=>{b.disabled=true;if(i===q[2])b.classList.add('right');else if(i===pick)b.classList.add('wrong')});
  res.className='msg '+(pick===q[2]?'ok':'err');res.textContent=(pick===q[2]?'Correct! ':'Not this time. ')+q[3]+' A new question arrives tomorrow.'};
 if(S.quiz&&S.quiz.d===I.today())show(S.quiz.pick);
 opts.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const pick=+b.dataset.i,right=pick===q[2];S.quiz={d:I.today(),pick};I.save();show(pick);I.mission('quiz',right?20:5,right?'correct answer':'answered')};
})();

/* hall of fame */
$('#hall').innerHTML=((C.hall)||[]).map(h=>`<li><span>${esc(h.n)} <small>${esc(h.y||'')}</small></span><em>🔥 ${esc(h.s)}</em></li>`).join('');
const hf=$('#hform'),hm=$('#hMsg');
hf.onsubmit=async e=>{e.preventDefault();if(hf.website.value)return;const hu=I.uidNorm(hf.uid.value);if(hu&&!I.uidOk(hu)){hm.className='msg err';hm.textContent='UID must be 5 to 15 digits, or leave it empty.';return}const b=$('button',hf);b.disabled=true;hm.className='msg';hm.textContent='Sending...';
 const n=I.streakNow(),t=I.tgText(['🏆 <b>Hall of Fame submission</b>',`👤 <b>Name:</b> ${esc(hf.nm.value)}`,`▶️ <b>YouTube:</b> ${esc(hf.yt.value)}`,hu?`🆔 <b>Free Fire UID:</b> <code>${esc(hu)}</code>`:'',`🔥 <b>Streak:</b> ${n} days (best ${Math.max(S.best,n)})`,`⭐ <b>Points:</b> ${S.pts} (${I.rank(S.pts).name})`,'ℹ️ Self-reported from the browser, please verify on stream.',`🕒 <b>Time (IST):</b> ${I.now()}`]);
 const r=await I.tg(t,'hall','hall');
 if(r.ok){hf.reset();I.fill();hm.className='msg ok';hm.textContent='Sent! Watch the stream for your shout-out.'}else{hm.className='msg err';hm.textContent=r.err}
 b.disabled=false};

/* alerts: install + push */
const bi=$('#btnInstall'),bp=$('#btnPush');
const inst=()=>{if(I.installEv)bi.hidden=false};inst();window.addEventListener('isk:install',inst);
bi.onclick=async()=>{const e=I.installEv;if(!e)return;e.prompt();try{await e.userChoice}catch(_){}I.installEv=null;bi.hidden=true};
if(C.oneSignalAppId){bp.hidden=false;bp.onclick=()=>{window.OneSignalDeferred=window.OneSignalDeferred||[];window.OneSignalDeferred.push(async O=>{try{await O.Notifications.requestPermission()}catch(_){}})}}

/* 7-day gift + profile */
function gift(){const b=$('#gift'),g=S.gift,show=!!g&&(!g.done||g.d===I.today());if(!b)return;b.hidden=!show;if(!show)return;
 if(!G&&!gTried){gTried=true;fetch(I.DEP+'?g=1',{cache:'no-store'}).then(r=>r.ok?r.json():{}).then(j=>{G=(j&&j.code)||'';gFail=!G;gift()}).catch(()=>{gFail=true;gift()})}
 $('#gCode').textContent=G||(gFail?'Could not load the code. Refresh the page.':'Loading...');$('#gForm').hidden=!!g.done;$('#gDone').hidden=!g.done}
$('#gCopy').onclick=()=>{if(!G){I.toast('Code not loaded yet');return}navigator.clipboard&&navigator.clipboard.writeText(G).then(()=>I.toast('Code copied'),()=>I.toast('Copy failed'))};
$('#btnProf').onclick=()=>I.askProf(true);
const gf=$('#gForm'),gm=$('#gMsg');I.fill();gift();
gf.onsubmit=async e=>{e.preventDefault();if(gf.website.value||!S.gift||S.gift.done)return;const y=I.ytNorm(gf.yt.value);if(y.length<3){gm.className='msg err';gm.textContent='Enter your YouTube handle.';return}
 const gu=I.uidNorm(gf.uid.value);if(gu&&!I.uidOk(gu)){gm.className='msg err';gm.textContent='UID must be 5 to 15 digits, or leave it empty.';return}
 const b=$('button',gf);b.disabled=true;gm.className='msg';gm.textContent='Sending...';
 const t=I.tgText(['🎁 <b>7-day streak GIFT application</b>',`👤 <b>Name:</b> ${esc(gf.nm.value||'-')}`,`▶️ <b>YouTube:</b> ${esc(y)}`,gu?`🆔 <b>Free Fire UID:</b> <code>${esc(gu)}</code>`:'',`🔥 <b>Streak:</b> 7 days completed on ${esc(S.gift.d)} (best ${S.best})`,`⭐ <b>Points:</b> ${S.pts} · 🪙 ${S.coins} coins`,`🎟️ <b>Code shown:</b> ${esc(G)}`,'ℹ️ Self-reported from the browser, please verify on stream.',`🕒 <b>Time (IST):</b> ${I.now()}`]);
 const r=await I.tg(t,'gift','gift');
 if(r.ok){S.gift.done=1;I.save();gm.textContent='';gift()}else{gm.className='msg err';gm.textContent=r.err}b.disabled=false};
})();
