(()=>{const I=window.ISK,$=I.$,S=I.S,cv=$('#gc'),x=cv.getContext('2d'),W=640,H=360,TAU=Math.PI*2;
const av=new Image();av.src=(document.body.dataset.root||'')+'iskilee.png';
const R=(a,b)=>a+Math.random()*(b-a);
const NAMES={dash:'Iskilee Dash',rush:'Headshot Rush'},HELP={dash:'Tap, click or press Space to jump. Double jump works. Grab coins and dodge the crates.',rush:'30 seconds. Tap the targets: bullseye is a headshot (+3), outer ring +1, gold target +5 and a coin. Keep hitting to build a combo.'};
let cur='dash',run=null,last=0,P=[],shake=0;S.g=S.g||{};
const burst=(px,py,c,n=14)=>{for(let i=0;i<n;i++)P.push({x:px,y:py,vx:R(-5,5),vy:R(-6,2),l:30,c})};
const ui=()=>{$('#gCoins').textContent=S.coins;$('#gB1').textContent=S.g.dash||0;$('#gB2').textContent=S.g.rush||0};
const bg=t=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b0e1e');g.addColorStop(1,'#34205f');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#fff9';for(let i=0;i<30;i++)x.fillRect(((i*137-t*.15)%W+W)%W,(i*61)%200,2,2)};
const T=(s,px,py,sz,c='#fff2dc',al='left')=>{x.font=`700 ${sz}px Rubik,sans-serif`;x.textAlign=al;x.lineWidth=4;x.strokeStyle='#000';x.strokeText(s,px,py);x.fillStyle=c;x.fillText(s,px,py)};
const face=(px,py,r)=>{x.save();x.beginPath();x.arc(px,py,r,0,TAU);x.fillStyle='#fff2dc';x.fill();x.clip();if(av.complete&&av.naturalWidth)x.drawImage(av,px-r,py-r,r*2,r*2);x.restore();x.beginPath();x.arc(px,py,r,0,TAU);x.lineWidth=3;x.strokeStyle='#000';x.stroke()};
const coin=(px,py,r,t)=>{x.beginPath();x.ellipse(px,py,Math.abs(Math.cos(t/10))*r+2,r,0,0,TAU);x.fillStyle='#ffd23f';x.fill();x.lineWidth=2;x.strokeStyle='#000';x.stroke()};

function dash(){const g={d:0,c:0,y:300,vy:0,j:0,ob:[],co:[],t:0,gap:300,over:false,sp:5,
 tap(){if(g.j<2){g.vy=-12.5;g.j++;burst(90,g.y,'#fff',6)}},
 step(k){g.t+=k;g.sp=Math.min(11,5+g.d/1000);const dx=g.sp*k;g.d+=dx;g.vy+=.65*k;g.y+=g.vy*k;if(g.y>=300){g.y=300;g.vy=0;g.j=0}
  g.gap-=dx;if(g.gap<=0){g.gap=R(240,380)+g.sp*14;g.ob.push({x:W+30,w:R(30,46),h:R(30,62)});const cy=Math.random()<.5?R(200,235):R(250,275),n=1+Math.floor(Math.random()*3);for(let i=0;i<n;i++)g.co.push({x:W+30+i*34,y:cy})}
  g.ob.forEach(o=>o.x-=dx);g.co.forEach(o=>o.x-=dx);g.ob=g.ob.filter(o=>o.x>-80);
  const px=90,py=g.y-22;g.co=g.co.filter(o=>{if(Math.hypot(o.x-px,o.y-py)<30){g.c++;burst(o.x,o.y,'#ffd23f',10);return false}return o.x>-20});
  for(const o of g.ob){const cx=Math.max(o.x,Math.min(px,o.x+o.w)),cy=Math.max(300-o.h,Math.min(py,300));if(Math.hypot(px-cx,py-cy)<19){g.over=true;shake=14;burst(px,py,'#ff4d6d',30);break}}},
 score:()=>Math.floor(g.d/10)+g.c*5,
 draw(){bg(g.d);x.fillStyle='#1d1745';for(let i=0;i<6;i++){const hx=((i*200-g.d*.3)%1200+1200)%1200-100;x.beginPath();x.moveTo(hx,300);x.lineTo(hx+100,200);x.lineTo(hx+200,300);x.fill()}
  x.fillStyle='#161a33';x.fillRect(0,300,W,60);x.fillStyle='#ff7a1a';x.fillRect(0,300,W,4);x.fillStyle='#ffffff22';for(let i=0;i<12;i++)x.fillRect(((i*60-g.d)%720+720)%720-40,325,30,4);
  g.ob.forEach(o=>{x.fillStyle='#ff7a1a';x.fillRect(o.x,300-o.h,o.w,o.h);x.lineWidth=3;x.strokeStyle='#000';x.strokeRect(o.x,300-o.h,o.w,o.h);x.beginPath();x.moveTo(o.x,300-o.h);x.lineTo(o.x+o.w,300);x.moveTo(o.x+o.w,300-o.h);x.lineTo(o.x,300);x.stroke()});
  g.co.forEach(o=>coin(o.x,o.y,10,g.t+o.x));face(90,g.y-22,22);
  T('Score '+g.score(),14,32,24);T('🪙 '+g.c,W-14,32,24,'#ffd23f','right');T('Best '+(S.g.dash||0),14,58,16,'#a9aecd')}};return g}

function rush(){const g={t:30,s:0,c:0,cb:0,tg:[],fx:[],sp:0,over:false,
 tap(px,py){for(let i=g.tg.length-1;i>=0;i--){const o=g.tg[i],d=Math.hypot(px-o.x,py-o.y);if(d<=o.cr){const hs=d<=o.cr*.33,m=1+Math.min(3,Math.floor(g.cb/5)),p=(o.g?5:hs?3:1)*m;g.s+=p;g.cb++;if(o.g)g.c++;burst(o.x,o.y,o.g?'#ffd23f':'#ff4d6d',16);g.fx.push({x:o.x,y:o.y,l:40,s:(hs?'HEADSHOT ':'')+'+'+p});g.tg.splice(i,1);return}}g.cb=0;shake=4},
 step(k){g.t-=k/60;g.sp-=k/60;if(g.sp<=0&&g.tg.length<4){g.sp=.8-.35*(1-g.t/30);const r=R(34,52);g.tg.push({x:R(60,W-60),y:R(90,H-50),r,cr:r,l:1.6,m:1.6,g:Math.random()<.1})}
  g.tg=g.tg.filter(o=>{o.l-=k/60;o.cr=o.r*(.45+.55*o.l/o.m);if(o.l<=0){g.cb=0;return false}return true});g.fx.forEach(f=>{f.l-=k;f.y-=k});g.fx=g.fx.filter(f=>f.l>0);if(g.t<=0){g.t=0;g.over=true}},
 score:()=>g.s,
 draw(){bg(0);x.strokeStyle='#ffffff10';x.lineWidth=1;for(let i=0;i<W;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let i=0;i<H;i+=40){x.beginPath();x.moveTo(0,i);x.lineTo(W,i);x.stroke()}
  g.tg.forEach(o=>{const c=o.g?'#ffd23f':'#ff4d6d';[1,.66,.33].forEach((m,i)=>{x.beginPath();x.arc(o.x,o.y,o.cr*m,0,TAU);x.fillStyle=[c,'#fff2dc',c][i];x.fill();x.lineWidth=3;x.strokeStyle='#000';x.stroke()})});
  g.fx.forEach(f=>{x.globalAlpha=Math.min(1,f.l/20);T(f.s,f.x,f.y,20,'#ffd23f','center');x.globalAlpha=1});
  x.fillStyle='#ffffff22';x.fillRect(0,0,W,10);x.fillStyle='#ff7a1a';x.fillRect(0,0,W*g.t/30,10);
  T('Score '+g.s,14,40,24);T('x'+(1+Math.min(3,Math.floor(g.cb/5)))+' combo '+g.cb,W-14,40,20,'#35b0ff','right');T('Best '+(S.g.rush||0),14,64,16,'#a9aecd')}};return g}

function finish(sc,earn){const dr=I.dayRec();dr.gc=dr.gc||0;const e=Math.max(0,Math.min(earn,300-dr.gc));dr.gc+=e;S.coins+=e;const best=S.g[cur]||0,nb=sc>best;if(nb)S.g[cur]=sc;I.save();I.mission('game',10,'game played');ui();
 const o=$('#gOv');o.hidden=false;o.innerHTML=`<b style="font:400 1.6rem Bungee,sans-serif">${nb?'🏆 New high score!':'Game over'}</b><div class="big">${sc}</div><p>Best: ${Math.max(best,sc)} · +${e} Iskilee coins${e<earn?' (daily coin limit reached)':''}</p><p class="note">Tap Play again to go again.</p>`;
 const u=location.origin+'/games.html',tx=`I scored ${sc} in ${NAMES[cur]} on ISKILEE and won ${e} coins! 🎮🔥 Can you beat me?`;
 $('#gWa').href='https://wa.me/?text='+encodeURIComponent(tx+' '+u);$('#gTg').href='https://t.me/share/url?url='+encodeURIComponent(u)+'&text='+encodeURIComponent(tx);$('#gCp').dataset.copy=tx+' '+u;$('#gShare').hidden=false;$('#gPlay').textContent='Play again'}
function loop(t){if(!run)return;const k=Math.min(2,(t-last)/16.67||1);last=t;run.step(k);x.save();if(shake>.5){x.translate(R(-shake,shake),R(-shake,shake));shake*=.85}else shake=0;run.draw();
 P=P.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.3;p.l--;x.globalAlpha=Math.max(0,p.l/30);x.fillStyle=p.c;x.fillRect(p.x,p.y,5,5);return p.l>0});x.globalAlpha=1;x.restore();
 if(run.over){const g=run;run=null;finish(g.score(),g.c+Math.floor(g.score()/(cur==='dash'?60:15)))}else requestAnimationFrame(loop)}
function start(){if(run)return;$('#gOv').hidden=true;$('#gShare').hidden=true;P=[];shake=0;run=cur==='dash'?dash():rush();last=performance.now();requestAnimationFrame(loop)}
function idle(){x.clearRect(0,0,W,H);bg(0);face(W/2,120,58);T(NAMES[cur],W/2,235,38,'#ffd23f','center');T('Press Play',W/2,275,22,'#fff2dc','center');$('#gHelp').textContent=HELP[cur]}
cv.addEventListener('pointerdown',e=>{if(!run)return;e.preventDefault();const r=cv.getBoundingClientRect();run.tap((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height)});
addEventListener('keydown',e=>{if((e.code==='Space'||e.code==='ArrowUp')&&run&&cur==='dash'){e.preventDefault();run.tap()}});
I.$$('#gTabs button').forEach(b=>b.onclick=()=>{if(run)return;cur=b.dataset.g;I.$$('#gTabs button').forEach(z=>z.classList.toggle('on',z===b));$('#gOv').hidden=true;$('#gShare').hidden=true;$('#gPlay').textContent='Play';idle()});
$('#gPlay').onclick=start;av.onload=()=>{if(!run)idle()};ui();idle();
})();
