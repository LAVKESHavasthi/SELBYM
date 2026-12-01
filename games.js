/* ISKILEE Games engine. Games register themselves from games-a.js and games-b.js.
   - 960x540 logical screen, drawn sharp on any size (hi-DPI), 120 Hz fixed physics step, smooth on 60/120/144 Hz screens
   - mouse, touch and keyboard, fullscreen, pause, sound, coins, best scores */
(()=>{const I=window.ISK,$=I.$,S=I.S,W=960,H=540,TAU=Math.PI*2;
const cv=$('#gc'),x=cv.getContext('2d'),wrap=$('#gWrap');
const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[RI(0,a.length-1)];
const av=new Image();av.src=(document.body.dataset.root||'')+'iskilee.png';
const IG=window.IG={W,H,TAU,x,R,RI,clamp,pick,av,list:[],keys:new Set(),ptr:{x:W/2,y:H/2,down:false},P:[],shake:0,
 reg(a){IG.list.push(...a)}};
S.g=S.g||{};IG.best=id=>S.g[id]||0;

/* ---------- drawing helpers ---------- */
IG.rr=(px,py,w,h,r)=>{r=Math.min(r,w/2,h/2);x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath()};
IG.T=(s,px,py,sz,c='#fff2dc',al='left',f='Rubik')=>{x.font=`700 ${sz}px ${f},sans-serif`;x.textAlign=al;x.textBaseline='alphabetic';x.lineJoin='round';x.lineWidth=Math.max(3,sz/6);x.strokeStyle='#000';x.strokeText(s,px,py);x.fillStyle=c;x.fillText(s,px,py)};
IG.E=(s,px,py,sz)=>{x.font=`${sz}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(s,px,py);x.textBaseline='alphabetic'};
IG.bg=(c1,c2)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,W,H)};
IG.face=(px,py,r)=>{x.save();x.beginPath();x.arc(px,py,r,0,TAU);x.fillStyle='#fff2dc';x.fill();x.clip();if(av.complete&&av.naturalWidth)x.drawImage(av,px-r,py-r,r*2,r*2);x.restore();x.beginPath();x.arc(px,py,r,0,TAU);x.lineWidth=3;x.strokeStyle='#000';x.stroke()};
IG.burst=(px,py,c,n=14,sp=260)=>{for(let i=0;i<n;i++){const a=R(0,TAU),v=R(.3,1)*sp;IG.P.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.25,l:R(.35,.7),m:.7,c,s:R(3,6)})}};
IG.hud=(l,r,sub)=>{IG.T(l,18,38,28);if(r)IG.T(r,W-18,38,28,'#ffd23f','right');if(sub)IG.T(sub,18,62,16,'#a9aecd')};
/* stars / grid backdrop that moves with t */
IG.stars=(t,n=40,c='#ffffff99')=>{x.fillStyle=c;for(let i=0;i<n;i++)x.fillRect(((i*137.5-t*(8+i%5*5))%W+W)%W,(i*61.7)%H,1+i%3,1+i%3)};
/* sound */
let AC=null,snd=true;try{snd=localStorage.getItem('isk_snd')!=='0'}catch(_){}
IG.beep=(f=440,d=.08,type='sine',v=.05)=>{if(!snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(_){}};

/* ---------- engine ---------- */
const STEP=1/120;
let G=null,meta=null,acc=0,lt=0,raf=0,paused=false,elapsed=0,overT=0,sc=1,lastEnd=0;
/* difficulty: game speed and coin bonus. Saved under its own key (isk_gdiff), your scores and coins are not touched */
const DF={easy:{n:'Easy',v:.8,c:.7},normal:{n:'Normal',v:1,c:1},hard:{n:'Hard',v:1.2,c:1.3}};
let diff='normal',curDiff='normal';try{const d=localStorage.getItem('isk_gdiff');if(DF[d])diff=d}catch(_){}
const sel=id=>IG.list.find(g=>g.id===id);
function fit(){const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1),w=Math.round(r.width*d);if(w>50&&cv.width!==w){cv.width=w;cv.height=Math.round(w*H/W)}sc=cv.width/W;if(!G)idle()}
function idle(done){x.setTransform(sc,0,0,sc,0,0);if(!meta)return;IG.bg(meta.c1||'#0b0e1e',meta.c2||'#34205f');IG.stars(performance.now()/1000,50);
 x.save();x.globalAlpha=.18;IG.E(meta.e,W*.8,H*.45,300);x.restore();if(done){x.fillStyle='#0008';x.fillRect(0,0,W,H);return}IG.face(W/2,170,70);IG.T(meta.n,W/2,300,54,'#ffd23f','center','Bungee');IG.T('Press Play',W/2,352,28,'#fff2dc','center')}
function frame(t){if(!G)return;raf=requestAnimationFrame(frame);let d=(t-lt)/1000;lt=t;if(paused)return;d=Math.min(.1,Math.max(0,d));acc+=d;let n=0;
 while(acc>=STEP&&n++<14){acc-=STEP;if(!G.over){G.u(STEP*DF[curDiff].v);elapsed+=STEP}else overT+=STEP;
  IG.P=IG.P.filter(p=>{p.x+=p.vx*STEP;p.y+=p.vy*STEP;p.vy+=700*STEP;p.l-=STEP;return p.l>0});IG.shake*=Math.pow(.02,STEP*3)}
 x.setTransform(sc,0,0,sc,0,0);x.save();if(IG.shake>.4)x.translate(R(-IG.shake,IG.shake),R(-IG.shake,IG.shake));G.d();
 IG.P.forEach(p=>{x.globalAlpha=Math.max(0,p.l/p.m);x.fillStyle=p.c;x.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)});x.globalAlpha=1;x.restore();
 if(G.over&&overT>.9){const g=G;stop();finish(g)}}
function stop(){cancelAnimationFrame(raf);G=null;paused=false;pbtn()}
function start(){if(G||!meta)return;if(performance.now()-lastEnd<700)return;curDiff=diff;fit();$('#gOv').hidden=true;$('#gShare').hidden=true;IG.P=[];IG.shake=0;IG.keys.clear();IG.ptr.x=W/2;IG.ptr.y=H/2;IG.ptr.down=false;
 G=meta.make();G.s=G.s||0;G.over=false;elapsed=0;overT=0;acc=0;paused=false;pbtn();lt=performance.now();raf=requestAnimationFrame(frame);$('#gPlay').textContent='Restart';
 if(!isFs())wrap.scrollIntoView({block:'nearest',behavior:'smooth'})}
function restart(){if(G){stop()}start()}
function finish(g){lastEnd=performance.now();const sc0=Math.max(0,Math.floor(g.s)),id=meta.id;
 const dr=I.dayRec();dr.gc=dr.gc||0;const want=Math.max(0,Math.min(Math.round((meta.cap||40)*DF[curDiff].c),Math.floor(sc0*(meta.rate||.2)*DF[curDiff].c))),e=Math.max(0,Math.min(want,300-dr.gc));dr.gc+=e;S.coins+=e;
 const best=S.g[id]||0,nb=sc0>best&&sc0>0;if(nb)S.g[id]=sc0;I.save();if(elapsed>=8)I.mission('game',10,'game played');ui();
 const o=$('#gOv');o.hidden=false;o.innerHTML=`<b style="font:400 1.8rem Bungee,sans-serif">${nb?'🏆 New high score!':(g.won?'🎉 You won!':'Game over')}</b><div class="big">${sc0}</div><p>Best: ${Math.max(best,sc0)} · ${DF[curDiff].n} · +${e} Iskilee coins${e<want?' (daily coin limit reached)':''}</p><p class="note">${elapsed<8?'Play at least 8 seconds for the daily mission. ':''}Press Play again to go again.</p>`;
 const u=location.origin+'/games.html',tx=`I scored ${sc0} in ${meta.n} on ISKILEE and won ${e} coins! 🎮🔥 Can you beat me?`;
 $('#gWa').href='https://wa.me/?text='+encodeURIComponent(tx+' '+u);$('#gTg').href='https://t.me/share/url?url='+encodeURIComponent(u)+'&text='+encodeURIComponent(tx);$('#gCp').dataset.copy=tx+' '+u;$('#gShare').hidden=false;$('#gPlay').textContent='Play again';idle(true)}

/* ---------- UI ---------- */
function ui(){$('#gCoins').textContent=S.coins;if(meta){$('#gBest').textContent=S.g[meta.id]||0;$('#gBestL').textContent=meta.n+' best'}
 I.$$('#gGrid .gcard').forEach(b=>{const m=sel(b.dataset.id);b.querySelector('small').textContent='Best '+(S.g[m.id]||0)})}
function choose(id,scroll){if(G)stop();meta=sel(id);I.$$('#gGrid .gcard').forEach(b=>b.classList.toggle('on',b.dataset.id===id));
 $('#gTitle').textContent=meta.e+' '+meta.n;$('#gHelp').textContent=meta.help;$('#gOv').hidden=true;$('#gShare').hidden=true;$('#gPlay').textContent='Play';ui();idle();try{history.replaceState(null,'','#'+id)}catch(_){}
 if(scroll)$('#gStage').scrollIntoView({behavior:'smooth',block:'start'})}
function pbtn(){const b=$('#gPause');b.textContent=paused?'▶':'⏸';b.title=paused?'Resume':'Pause';b.setAttribute('aria-label',b.title)}
function pause(v){if(!G)return;paused=v===undefined?!paused:v;pbtn();if(paused){x.setTransform(sc,0,0,sc,0,0);x.fillStyle='#000a';x.fillRect(0,0,W,H);IG.T('Paused',W/2,H/2,64,'#ffd23f','center','Bungee');IG.T('Press ▶ or P to continue',W/2,H/2+46,24,'#fff2dc','center')}else lt=performance.now()}
const isFs=()=>document.fullscreenElement===wrap||document.webkitFullscreenElement===wrap||wrap.classList.contains('fake');
const fake=on=>{wrap.classList.toggle('fake',on);document.body.classList.toggle('gfs',on);setTimeout(fit,50)};
function fs(){if(isFs()){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(document.webkitFullscreenElement&&document.webkitExitFullscreen)document.webkitExitFullscreen();fake(false);return}
 const q=wrap.requestFullscreen||wrap.webkitRequestFullscreen;if(!q){fake(true);return}if(!wrap.requestFullscreen){try{q.call(wrap)}catch(_){fake(true)}return}
 try{const p=q.call(wrap);if(p&&p.then)p.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(_){}}).catch(()=>fake(true))}catch(_){fake(true)}}
const fsch=()=>{if(!document.fullscreenElement&&!document.webkitFullscreenElement){wrap.classList.remove('fake');document.body.classList.remove('gfs');try{screen.orientation.unlock()}catch(_){}}setTimeout(fit,60)};
document.addEventListener('fullscreenchange',fsch);document.addEventListener('webkitfullscreenchange',fsch);

/* ---------- input ---------- */
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
cv.addEventListener('pointerdown',e=>{e.preventDefault();IG.beep(1,.001,'sine',.0001);if(!G){start();return}if(paused){pause(false);return}const[px,py]=pos(e);IG.ptr.x=px;IG.ptr.y=py;IG.ptr.down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}G.p&&G.p('down',px,py)});
cv.addEventListener('pointermove',e=>{const[px,py]=pos(e);IG.ptr.x=px;IG.ptr.y=py;if(G&&!paused&&G.p){G.p('move',px,py)}});
const up=e=>{const[px,py]=pos(e);IG.ptr.down=false;if(G&&!paused&&G.p)G.p('up',px,py)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',e=>e.preventDefault());
const GK=new Set(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD']);
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||'')))return;
 if(e.code==='Escape'&&wrap.classList.contains('fake')){fake(false);return}
 if(e.code==='KeyP'&&G){pause();return}
 if(e.code==='KeyF'&&meta&&!e.ctrlKey&&!e.metaKey){fs();return}
 if(G&&!paused&&GK.has(e.code)){e.preventDefault();IG.keys.add(e.code);G.k&&G.k(e.code)}
 else if(!G&&meta&&(e.code==='Enter'||(e.code==='Space'&&isFs()))&&performance.now()-lastEnd>=700){e.preventDefault();start()}});
addEventListener('keyup',e=>IG.keys.delete(e.code));addEventListener('blur',()=>{IG.keys.clear();if(G&&!G.over)pause(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});

/* ---------- boot ---------- */
let booted=false;
function boot(){if(booted)return;booted=true;
 const list=IG.list;if(!list.length)return;
 $('#gGrid').innerHTML=list.map(g=>`<button type="button" class="gcard" data-id="${g.id}" style="--a:${g.c1};--b:${g.c2}"><span class="ge">${g.e}</span><b>${g.n}</b><small>Best 0</small></button>`).join('');
 $('#gCount').textContent=list.length;
 $('#gGrid').onclick=e=>{const b=e.target.closest('.gcard');if(b)choose(b.dataset.id,true)};
 $('#gPlay').onclick=()=>{if(G)restart();else start()};
 $('#gPause').onclick=()=>pause();$('#gFs').onclick=fs;
 const ds=$('#gDiff');if(ds){ds.value=diff;ds.onchange=()=>{diff=DF[ds.value]?ds.value:'normal';try{localStorage.setItem('isk_gdiff',diff)}catch(_){}I.toast(DF[diff].n+(G?' from the next game':' mode'))}}
 const sb=$('#gSnd');const sbt=()=>{sb.textContent=snd?'🔊':'🔇';sb.title=snd?'Sound on':'Sound off'};sbt();sb.onclick=()=>{snd=!snd;try{localStorage.setItem('isk_snd',snd?'1':'0')}catch(_){}sbt();IG.beep(660,.1)};
 if(window.ResizeObserver)new ResizeObserver(fit).observe(cv);addEventListener('resize',fit);
 const h=(location.hash||'').slice(1);meta=sel(h)||list[0];choose(meta.id,false);fit();av.onload=()=>{if(!G)idle()};pbtn()}
document.addEventListener('DOMContentLoaded',boot);if(document.readyState!=='loading')setTimeout(boot,0);
})();
