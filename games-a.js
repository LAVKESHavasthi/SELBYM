/* ISKILEE Games pack A: Neon Snake, Bunker Breaker, Sky Defender, Parachute Flap, 2048 Squad, Memory Loot, Whack the Noob, Zone Dodge, Block Drop */
(()=>{if(!window.IG)return;const {W,H,TAU,x,R,RI,clamp,pick,keys,ptr,rr,T,E,bg,face,burst,hud,stars,beep}=IG;
const KM={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
const pops=[];const addPop=(s,px,py,c='#ffd23f')=>pops.push({s,x:px,y:py,l:.8});
const stepPops=dt=>{for(let i=pops.length-1;i>=0;i--){pops[i].l-=dt;pops[i].y-=40*dt;if(pops[i].l<=0)pops.splice(i,1)}};
const drawPops=()=>pops.forEach(p=>{x.globalAlpha=Math.min(1,p.l*2.5);T(p.s,p.x,p.y,26,'#ffd23f','center');x.globalAlpha=1});
const lerp=(a,b,t)=>a+(b-a)*t;

/* ---------- 1. Neon Snake ---------- */
const snake=()=>{const C=30,cols=32,rows=18;let sn=[{x:16,y:9},{x:15,y:9},{x:14,y:9}],tail={x:13,y:9},dir={x:1,y:0},q=[],t=0,sx=null,sy=null,tm=0;const g={s:0,over:false};
 const nf=()=>{let p;do p={x:RI(0,cols-1),y:RI(0,rows-1),g:Math.random()<.12};while(sn.some(s=>s.x===p.x&&s.y===p.y));return p};let f=nf();
 const turn=(dx,dy)=>{const l=q.length?q[q.length-1]:dir;if((dx===-l.x&&dy===-l.y)||(dx===l.x&&dy===l.y))return;if(q.length<3)q.push({x:dx,y:dy})};
 g.k=c=>KM[c]&&turn(...KM[c]);
 g.p=(ty,px,py)=>{if(ty==='down'){sx=px;sy=py}else if(ty==='move'&&sx!==null&&ptr.down){const dx=px-sx,dy=py-sy;if(Math.max(Math.abs(dx),Math.abs(dy))>26){Math.abs(dx)>Math.abs(dy)?turn(Math.sign(dx),0):turn(0,Math.sign(dy));sx=px;sy=py}}else if(ty==='up')sx=null};
 g.u=dt=>{tm+=dt;f.t=(f.t||0)+dt;t+=dt;const st=Math.max(.065,.125-g.s/2600);
  while(t>=st&&!g.over){t-=st;if(q.length)dir=q.shift();const h={x:sn[0].x+dir.x,y:sn[0].y+dir.y};
   if(h.x<0||h.y<0||h.x>=cols||h.y>=rows||sn.slice(0,-1).some(s=>s.x===h.x&&s.y===h.y)){g.over=true;IG.shake=14;sn.forEach(s=>burst(s.x*C+15,s.y*C+15,'#4dff9a',2,300));beep(110,.3,'sawtooth');break}
   sn.unshift(h);if(h.x===f.x&&h.y===f.y){g.s+=f.g?30:10;burst(f.x*C+15,f.y*C+15,f.g?'#ffd23f':'#ff4d6d',18);beep(f.g?880:520,.09,'square');tail={...sn[sn.length-1]};f=nf()}else tail=sn.pop()}};
 g.d=()=>{IG.bg('#04140f','#0a2a22');x.strokeStyle='#ffffff0d';x.lineWidth=1;for(let i=0;i<=cols;i++){x.beginPath();x.moveTo(i*C,0);x.lineTo(i*C,H);x.stroke()}for(let i=0;i<=rows;i++){x.beginPath();x.moveTo(0,i*C);x.lineTo(W,i*C);x.stroke()}
  const pulse=1+Math.sin(tm*8)*.12;x.shadowColor=f.g?'#ffd23f':'#ff4d6d';x.shadowBlur=18;x.fillStyle=f.g?'#ffd23f':'#ff4d6d';x.beginPath();x.arc(f.x*C+15,f.y*C+15,(f.g?11:9)*pulse,0,TAU);x.fill();x.shadowBlur=0;
  const a=Math.min(1,t/Math.max(.065,.125-g.s/2600)),pts=sn.map((s,i)=>{const o=i<sn.length-1?sn[i+1]:tail;return[lerp(o.x,s.x,a)*C+15,lerp(o.y,s.y,a)*C+15]});
  x.lineCap='round';x.lineJoin='round';x.shadowColor='#4dff9a';x.shadowBlur=14;x.strokeStyle='#1fbf73';x.lineWidth=24;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.shadowBlur=0;x.strokeStyle='#4dff9a';x.lineWidth=14;x.stroke();
  const h=pts[0];x.fillStyle='#fff';for(const s of[-1,1]){x.beginPath();x.arc(h[0]+dir.x*5-dir.y*s*6,h[1]+dir.y*5+dir.x*s*6,4,0,TAU);x.fill()}x.fillStyle='#000';for(const s of[-1,1]){x.beginPath();x.arc(h[0]+dir.x*7-dir.y*s*6,h[1]+dir.y*7+dir.x*s*6,2,0,TAU);x.fill()}
  hud('Score '+g.s,'Length '+sn.length)};return g};

/* ---------- 2. Bunker Breaker ---------- */
const breaker=()=>{const g={s:0,over:false,lv:1,lives:3};let px=W/2,b={x:W/2,y:480,vx:0,vy:0,on:false},br=[],wait=.9,tr=[];
 const mk=()=>{br=[];const rows=5+Math.min(3,g.lv);for(let r=0;r<rows;r++)for(let c=0;c<12;c++)br.push({x:12+c*78,y:70+r*30,w:72,h:24,hp:(r<2&&g.lv>1)?2:1,r})};mk();
 const launch=()=>{const a=-Math.PI/2+R(-.4,.4),sp=400+g.lv*30;b.vx=Math.cos(a)*sp;b.vy=Math.sin(a)*sp;b.on=true};
 g.p=(ty)=>{if(ty==='down'&&!b.on)launch()};g.k=c=>{if(c==='Space'&&!b.on)launch()};
 g.u=dt=>{if(keys.has('ArrowLeft')||keys.has('KeyA'))ptr.x-=720*dt;if(keys.has('ArrowRight')||keys.has('KeyD'))ptr.x+=720*dt;ptr.x=clamp(ptr.x,75,W-75);px+=(ptr.x-px)*Math.min(1,dt*22);
  if(!b.on){b.x=px;b.y=482;wait-=dt;if(wait<=0)launch();return}
  const sp=Math.hypot(b.vx,b.vy),n=Math.ceil(sp*dt/5);for(let i=0;i<n;i++){const d=dt/n;b.x+=b.vx*d;b.y+=b.vy*d;
   if(b.x<9){b.x=9;b.vx=Math.abs(b.vx)}if(b.x>W-9){b.x=W-9;b.vx=-Math.abs(b.vx)}if(b.y<9){b.y=9;b.vy=Math.abs(b.vy)}
   if(b.vy>0&&b.y+9>=492&&b.y<=506&&Math.abs(b.x-px)<=82){const o=clamp((b.x-px)/82,-.95,.95),s=Math.min(760,Math.hypot(b.vx,b.vy)*1.01),a=o*1.15;b.vx=Math.sin(a)*s;b.vy=-Math.cos(a)*s;b.y=483;beep(300,.05,'square')}
   for(const k of br){const cx=clamp(b.x,k.x,k.x+k.w),cy=clamp(b.y,k.y,k.y+k.h),dx=b.x-cx,dy=b.y-cy;if(dx*dx+dy*dy<81){if(Math.abs(dx)>Math.abs(dy))b.vx=Math.abs(b.vx)*Math.sign(dx||1);else b.vy=Math.abs(b.vy)*Math.sign(dy||1);k.hp--;if(k.hp<=0){br.splice(br.indexOf(k),1);g.s+=10*g.lv;burst(k.x+36,k.y+12,`hsl(${k.r*40},90%,60%)`,10);beep(500+k.r*60,.05,'triangle')}else beep(260,.04,'square');break}}}
  tr.push({x:b.x,y:b.y});if(tr.length>10)tr.shift();
  if(b.y>H+20){g.lives--;beep(120,.25,'sawtooth');IG.shake=8;if(g.lives<=0)g.over=true;else{b.on=false;wait=.9;tr=[]}}
  if(!br.length){g.lv++;g.s+=100;mk();b.on=false;wait=1;tr=[];beep(880,.2)}};
 g.d=()=>{IG.bg('#0b0f26','#1d1245');stars(performance.now()/1000,40);br.forEach(k=>{const h=k.r*40;x.fillStyle=`hsl(${h},85%,${k.hp>1?42:58}%)`;rr(k.x,k.y,k.w,k.h,6);x.fill();x.strokeStyle='#000';x.lineWidth=2.5;x.stroke();x.fillStyle='#ffffff40';rr(k.x+4,k.y+3,k.w-8,6,3);x.fill()});
  tr.forEach((p,i)=>{x.globalAlpha=i/tr.length*.5;x.fillStyle='#ffd23f';x.beginPath();x.arc(p.x,p.y,i*.8,0,TAU);x.fill()});x.globalAlpha=1;
  x.shadowColor='#35b0ff';x.shadowBlur=16;x.fillStyle='#35b0ff';rr(px-70,492,140,14,7);x.fill();x.shadowBlur=0;x.strokeStyle='#000';x.lineWidth=3;x.stroke();
  x.fillStyle='#fff';x.beginPath();x.arc(b.x,b.y,9,0,TAU);x.fill();x.stroke();
  hud('Score '+g.s,'♥'.repeat(Math.max(0,g.lives)),'Level '+g.lv);if(!b.on)T('Move to aim · tap to launch',W/2,H/2+80,24,'#fff2dc','center')};return g};

/* ---------- 3. Sky Defender ---------- */
const shooter=()=>{const g={s:0,over:false};let px=W/2,py=450,bl=[],en=[],eb=[],pu=[],lives=3,inv=0,shot=0,tri=0,sp=.6,t=0;ptr.y=450;
 g.u=dt=>{t+=dt;if(keys.has('ArrowLeft')||keys.has('KeyA'))ptr.x-=520*dt;if(keys.has('ArrowRight')||keys.has('KeyD'))ptr.x+=520*dt;if(keys.has('ArrowUp')||keys.has('KeyW'))ptr.y-=520*dt;if(keys.has('ArrowDown')||keys.has('KeyS'))ptr.y+=520*dt;
  ptr.x=clamp(ptr.x,30,W-30);ptr.y=clamp(ptr.y,90,H-20);px+=(ptr.x-px)*Math.min(1,dt*16);py+=((ptr.y-(ptr.down?55:0))-py)*Math.min(1,dt*16);py=clamp(py,70,H-30);inv-=dt;tri-=dt;
  shot-=dt;if(shot<=0){shot=.15;bl.push({x:px,y:py-24,vx:0});if(tri>0){bl.push({x:px-14,y:py-14,vx:-90});bl.push({x:px+14,y:py-14,vx:90})}beep(700,.03,'square',.015)}
  sp-=dt;if(sp<=0){sp=Math.max(.3,1-t/80);const k=Math.random(),ty=k<.6?0:k<.85?1:2;en.push({x:R(50,W-50),y:-30,t:ty,hp:ty===2?5:1,ph:R(0,6),bx:0,sh:R(.5,1.8)});en[en.length-1].bx=en[en.length-1].x}
  bl.forEach(b=>{b.y-=760*dt;b.x+=b.vx*dt});bl=bl.filter(b=>b.y>-20);
  en.forEach(e=>{e.y+=(e.t===2?55:110+Math.min(90,t))*dt;if(e.t===1)e.x=e.bx+Math.sin(e.y/50+e.ph)*90;if(e.t===2){e.sh-=dt;if(e.sh<=0){e.sh=1.6;const a=Math.atan2(py-e.y,px-e.x);eb.push({x:e.x,y:e.y,vx:Math.cos(a)*230,vy:Math.sin(a)*230})}}});
  bl.forEach(b=>en.forEach(e=>{if(e.hp>0&&Math.abs(b.x-e.x)<26&&Math.abs(b.y-e.y)<26){e.hp--;b.y=-99;if(e.hp<=0){g.s+=e.t===2?50:e.t===1?20:10;burst(e.x,e.y,'#ffb066',16);beep(180,.08,'sawtooth',.03);if(Math.random()<.12)pu.push({x:e.x,y:e.y})}else burst(e.x,e.y,'#fff',4)}}));
  en=en.filter(e=>e.hp>0&&e.y<H+40);eb.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt});eb=eb.filter(b=>b.y<H+20&&b.y>-20&&b.x>-20&&b.x<W+20);pu.forEach(p=>p.y+=90*dt);pu=pu.filter(p=>{if(Math.hypot(p.x-px,p.y-py)<34){tri=8;g.s+=25;beep(900,.12);addPop('Triple shot!',px,py-30);return false}return p.y<H+30});
  if(inv<=0){const hit=en.some(e=>Math.hypot(e.x-px,e.y-py)<30)||eb.some(b=>Math.hypot(b.x-px,b.y-py)<16);if(hit){lives--;inv=1.6;IG.shake=12;burst(px,py,'#ff4d6d',24);beep(100,.3,'sawtooth');en=en.filter(e=>Math.hypot(e.x-px,e.y-py)>=30);eb=[];if(lives<=0)g.over=true}}stepPops(dt)};
 g.d=()=>{IG.bg('#050818','#1a0f3d');stars(t*6,70);bl.forEach(b=>{x.fillStyle='#ffd23f';rr(b.x-3,b.y-10,6,16,3);x.fill()});eb.forEach(b=>{x.fillStyle='#ff4d6d';x.beginPath();x.arc(b.x,b.y,6,0,TAU);x.fill()});
  en.forEach(e=>E(e.t===2?'🛸':e.t===1?'👾':'🚀',e.x,e.y,e.t===2?58:42));pu.forEach(p=>E('⭐',p.x,p.y,34));
  if(!g.over&&(inv<=0||Math.floor(inv*12)%2)){x.save();x.translate(px,py);const fl=14+Math.random()*10;x.fillStyle='#ff7a1a';x.beginPath();x.moveTo(-9,18);x.lineTo(0,18+fl);x.lineTo(9,18);x.fill();x.fillStyle='#fff2dc';x.strokeStyle='#000';x.lineWidth=3;x.beginPath();x.moveTo(0,-28);x.lineTo(22,20);x.lineTo(0,10);x.lineTo(-22,20);x.closePath();x.fill();x.stroke();x.fillStyle='#35b0ff';x.beginPath();x.arc(0,-2,6,0,TAU);x.fill();x.restore()}
  drawPops();hud('Score '+g.s,'♥'.repeat(Math.max(0,lives)),tri>0?'Triple shot '+Math.ceil(tri)+'s':'Drag to fly · auto fire')};return g};

/* ---------- 4. Parachute Flap ---------- */
const flap=()=>{const g={s:0,over:false};let y=H/2,vy=0,pipes=[],gap=0,on=false,t=0,sp=230;const fl=()=>{if(!on)on=true;vy=-470;beep(620,.05,'triangle')};
 g.p=ty=>{if(ty==='down')fl()};g.k=c=>{if(c==='Space'||c==='ArrowUp'||c==='KeyW')fl()};
 g.u=dt=>{t+=dt;if(!on){y=H/2+Math.sin(t*4)*10;return}sp=Math.min(340,230+g.s*5);vy+=1450*dt;y+=vy*dt;gap-=sp*dt;if(gap<=0){gap=330;pipes.push({x:W+60,gy:R(150,H-150),p:false})}pipes.forEach(p=>p.x-=sp*dt);pipes=pipes.filter(p=>p.x>-100);
  pipes.forEach(p=>{if(!p.p&&p.x+45<150){p.p=true;g.s++;beep(880,.07,'square')}const gh=100;if(150+20>p.x-45&&150-20<p.x+45&&(y-20<p.gy-gh||y+20>p.gy+gh)){g.over=true}});if(y>H-30||y<-60){g.over=true}if(g.over){IG.shake=12;burst(150,y,'#ff4d6d',26);beep(110,.3,'sawtooth')}};
 g.d=()=>{IG.bg('#2b6cff','#ffb066');x.fillStyle='#ffffff55';for(let i=0;i<5;i++){const cx=((i*260-t*30)%1300+1300)%1300-150;x.beginPath();x.ellipse(cx,90+i*34%120,80,26,0,0,TAU);x.fill()}
  pipes.forEach(p=>{const gh=100;[[0,p.gy-gh],[p.gy+gh,H]].forEach(([a,b],i)=>{const gr=x.createLinearGradient(p.x-45,0,p.x+45,0);gr.addColorStop(0,'#1f3d2b');gr.addColorStop(.5,'#3ddc84');gr.addColorStop(1,'#1f3d2b');x.fillStyle=gr;x.fillRect(p.x-38,a,76,b-a);x.strokeStyle='#000';x.lineWidth=3;x.strokeRect(p.x-38,a,76,b-a);const cy=i?a:b-26;x.fillStyle=gr;x.fillRect(p.x-45,cy,90,26);x.strokeRect(p.x-45,cy,90,26)})});
  x.fillStyle='#2a1a3a';x.fillRect(0,H-14,W,14);x.save();x.translate(150,y);x.rotate(clamp(vy/900,-.5,.9));x.translate(-150,-y);x.fillStyle='#ffffff';x.beginPath();x.arc(150,y-34,34,Math.PI,0);x.fill();x.strokeStyle='#000';x.lineWidth=3;x.stroke();x.beginPath();x.moveTo(120,y-34);x.lineTo(150,y-6);x.moveTo(180,y-34);x.lineTo(150,y-6);x.stroke();face(150,y,22);x.restore();
  T(String(g.s),W/2,90,80,'#fff2dc','center','Bungee');if(!on)T('Tap / Space to flap',W/2,H-80,30,'#fff2dc','center')};return g};

/* ---------- 5. 2048 Squad ---------- */
const g2048=()=>{const g={s:0,over:false};let tiles=[],lock=0,sx=null,sy=null,dead=false;const BX=(W-498)/2,BY=21,CS=112,GP=10;
 const at=(a,b)=>tiles.find(t=>!t.dead&&t.cx===a&&t.cy===b);
 const add=()=>{const e=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(!at(a,b))e.push([a,b]);if(!e.length)return;const[a,b]=pick(e);tiles.push({v:Math.random()<.9?2:4,cx:a,cy:b,rx:a,ry:b,pop:1,dead:false})};add();add();
 const can=()=>{for(let a=0;a<4;a++)for(let b=0;b<4;b++){const t=at(a,b);if(!t)return true;for(const[da,db]of[[1,0],[0,1]]){const n=at(a+da,b+db);if(n&&n.v===t.v)return true}}return false};
 const move=(dx,dy)=>{if(lock>0||g.over)return;let moved=false;const ord=[0,1,2,3];if(dx>0||dy>0)ord.reverse();
  for(let l=0;l<4;l++){const arr=ord.map(i=>dx?at(i,l):at(l,i)).filter(Boolean),out=[];
   for(const t of arr){const top=out[out.length-1];if(top&&top.v===t.v&&!top.m){t.dead=true;top.m=true;top.v*=2;top.pop=1;top.from=t;g.s+=top.v;moved=true;beep(300+top.v,.08,'triangle')}else out.push(t)}
   out.forEach((t,k)=>{const p=(dx>0||dy>0)?3-k:k,nx=dx?p:l,ny=dx?l:p;if(t.cx!==nx||t.cy!==ny)moved=true;t.cx=nx;t.cy=ny});out.forEach(t=>{if(t.from){t.from.cx=t.cx;t.from.cy=t.cy;t.from=null}t.m=false})}
  if(moved){lock=.15;add()}};
 g.k=c=>KM[c]&&move(...KM[c]);g.p=(ty,px,py)=>{if(ty==='down'){sx=px;sy=py}else if(ty==='up'&&sx!==null){const dx=px-sx,dy=py-sy;if(Math.max(Math.abs(dx),Math.abs(dy))>30){Math.abs(dx)>Math.abs(dy)?move(Math.sign(dx),0):move(0,Math.sign(dy))}sx=null}};
 g.u=dt=>{lock-=dt;tiles.forEach(t=>{t.rx+=(t.cx-t.rx)*Math.min(1,dt*30);t.ry+=(t.cy-t.ry)*Math.min(1,dt*30);t.pop=Math.max(0,t.pop-dt*6)});if(lock<=0&&tiles.some(t=>t.dead))tiles=tiles.filter(t=>!t.dead);if(lock<=0&&!can()&&!dead){dead=true;g.over=true;IG.shake=8;beep(120,.4,'sawtooth')}};
 const COL={2:['#eee4da','#776e65'],4:['#ede0c8','#776e65'],8:['#f2b179','#fff'],16:['#f59563','#fff'],32:['#f67c5f','#fff'],64:['#f65e3b','#fff'],128:['#edcf72','#fff'],256:['#edcc61','#fff'],512:['#edc850','#fff'],1024:['#edc53f','#fff'],2048:['#edc22e','#fff']};
 g.d=()=>{IG.bg('#1a1330','#2b1f52');x.fillStyle='#3a2d66';rr(BX-6,BY-6,510,510,20);x.fill();x.fillStyle='#4a3b82';for(let a=0;a<4;a++)for(let b=0;b<4;b++){rr(BX+GP+a*(CS+GP)-GP/2+GP/2-5+5,BY+GP+b*(CS+GP)-GP/2+GP/2-5+5,CS,CS,12);x.fill()}
  [...tiles].sort((a,b)=>a.dead-b.dead).forEach(t=>{const px=BX+GP+t.rx*(CS+GP),py=BY+GP+t.ry*(CS+GP),c=COL[t.v]||['#3c3a32','#fff'],s=1+t.pop*.12;x.save();x.translate(px+CS/2,py+CS/2);x.scale(s,s);x.fillStyle=c[0];rr(-CS/2,-CS/2,CS,CS,12);x.fill();x.strokeStyle='#000';x.lineWidth=3;x.stroke();T(String(t.v),0,t.v>=1024?14:18,t.v>=128?(t.v>=1024?40:48):58,c[1],'center');x.restore()});
  T('Score',24,60,22,'#a9aecd');T(String(g.s),24,108,48,'#ffd23f','left','Bungee');T('Swipe or arrows',W-24,60,20,'#a9aecd','right');T('Merge to 2048',W-24,90,20,'#a9aecd','right')};return g};

/* ---------- 6. Memory Loot ---------- */
const memory=()=>{const g={s:0,over:false,won:false};const E6=['🔫','💎','🪂','🔥','🏆','🎯','💣','🚁','🥷','🪙','🎮','🛡️'];let cards=[],fl=[],busy=0,t=0,mv=0,hit=null;const cw=120,ch=100,gp=14,x0=(W-(6*cw+5*gp))/2,y0=84;
 [...E6,...E6].sort(()=>Math.random()-.5).forEach((e,i)=>cards.push({e,up:false,done:false,f:0,x:x0+(i%6)*(cw+gp),y:y0+Math.floor(i/6)*(ch+gp),sh:0}));
 g.p=(ty,px,py)=>{if(ty!=='down'||busy>0)return;const c=cards.find(c=>!c.up&&!c.done&&px>=c.x&&px<=c.x+cw&&py>=c.y&&py<=c.y+ch);if(!c)return;c.up=true;fl.push(c);beep(500,.05,'triangle');
  if(fl.length===2){mv++;if(fl[0].e===fl[1].e){const[a,b]=fl;busy=.35;a.ok=b.ok=1;g.s+=0;fl=[]}else busy=.8}};
 g.u=dt=>{t+=dt;cards.forEach(c=>{c.f+=((c.up?1:0)-c.f)*Math.min(1,dt*18);if(c.ok&&c.f>.97&&!c.done){c.done=true;burst(c.x+cw/2,c.y+ch/2,'#ffd23f',12);beep(880,.1)}});
  if(busy>0){busy-=dt;if(busy<=0&&fl.length===2){fl.forEach(c=>c.up=false);fl=[]}}
  if(cards.every(c=>c.done)&&!g.over){g.s=Math.max(50,1500-Math.floor(t)*10-mv*15);g.won=true;g.over=true;burst(W/2,H/2,'#ffd23f',60,500);beep(1000,.3)}};
 g.d=()=>{IG.bg('#12082b','#2a1060');stars(t*3,30);cards.forEach(c=>{const sx=Math.abs(Math.cos(c.f*Math.PI)),face=c.f>.5;x.save();x.translate(c.x+cw/2,c.y+ch/2);x.scale(Math.max(.02,sx),1);x.fillStyle=face?(c.done?'#3b2a14':'#fff2dc'):'#ff7a1a';rr(-cw/2,-ch/2,cw,ch,14);x.fill();x.strokeStyle='#000';x.lineWidth=4;x.stroke();if(face)E(c.e,0,4,56);else{x.fillStyle='#ffffff33';x.font='700 44px Bungee,sans-serif';x.textAlign='center';x.fillText('?',0,16)}x.restore()});
  hud('Moves '+mv,'⏱ '+Math.floor(t)+'s','Find all 12 pairs')};return g};

/* ---------- 7. Whack the Noob ---------- */
const whack=()=>{const g={s:0,over:false};let hs=[],t=0,tl=40,sp=.4,cb=0;const cx=[240,480,720],cy=[215,335,455];for(let r=0;r<3;r++)for(let c=0;c<3;c++)hs.push({x:cx[c],y:cy[r],a:0,k:null,l:0,hit:0});
 g.p=(ty,px,py)=>{if(ty!=='down')return;for(const h of hs){if(h.k&&h.hit<=0&&h.a>.3&&Math.abs(px-h.x)<62&&py>h.y-110&&py<h.y+24){h.hit=.25;if(h.k==='b'){g.s=Math.max(0,g.s-25);cb=0;IG.shake=12;burst(h.x,h.y-40,'#ff4d6d',26);beep(100,.3,'sawtooth');addPop('-25',h.x,h.y-90)}else{cb++;const m=1+Math.min(2,Math.floor(cb/6)),p=(h.k==='g'?30:10)*m;g.s+=p;burst(h.x,h.y-50,h.k==='g'?'#ffd23f':'#7be495',16);beep(h.k==='g'?900:600,.07,'square');addPop('+'+p,h.x,h.y-90)}return}}cb=0};
 g.u=dt=>{t+=dt;tl-=dt;if(tl<=0){tl=0;g.over=true}sp-=dt;if(sp<=0){sp=Math.max(.25,.75-t*.012);const f=hs.filter(h=>!h.k);if(f.length){const h=pick(f),r=Math.random();h.k=r<.12?'g':r<.3?'b':'m';h.l=Math.max(.6,1.2-t*.014);h.hit=0}}
  hs.forEach(h=>{if(h.k){h.l-=dt;if(h.hit>0){h.hit-=dt;h.a=Math.max(0,h.a-dt*9);if(h.hit<=0&&h.a<=0)h.k=null}else if(h.l>0)h.a=Math.min(1,h.a+dt*9);else{h.a=Math.max(0,h.a-dt*7);if(h.a<=0)h.k=null}}});stepPops(dt)};
 g.d=()=>{IG.bg('#2d8a4a','#145a2a');x.fillStyle='#ffffff10';for(let i=0;i<30;i++)x.fillRect((i*97)%W,(i*53)%H,40,3);
  hs.forEach(h=>{x.fillStyle='#3b2412';x.beginPath();x.ellipse(h.x,h.y,74,24,0,0,TAU);x.fill();if(h.k){x.save();x.beginPath();x.rect(h.x-90,h.y-150,180,150);x.clip();const py=h.y+30-h.a*76;if(h.k==='b'){IG.E('💣',h.x,py-10,78)}else{x.shadowColor=h.k==='g'?'#ffd23f':'transparent';x.shadowBlur=h.k==='g'?24:0;face(h.x,py-8,44);if(h.k==='g'){x.lineWidth=6;x.strokeStyle='#ffd23f';x.beginPath();x.arc(h.x,py-8,46,0,TAU);x.stroke()}x.shadowBlur=0}x.restore()}
   x.fillStyle='#5a3a1c';x.beginPath();x.ellipse(h.x,h.y+8,78,22,0,0,Math.PI);x.fill()});
  drawPops();x.fillStyle='#00000055';x.fillRect(0,0,W,6);x.fillStyle='#ff7a1a';x.fillRect(0,0,W*tl/40,6);hud('Score '+g.s,'⏱ '+Math.ceil(tl)+'s',cb>=6?'Combo x'+(1+Math.min(2,Math.floor(cb/6))):'Hit faces · avoid 💣')};return g};

/* ---------- 8. Zone Dodge ---------- */
const dodge=()=>{const g={s:0,over:false};let px=W/2,py=H-120,bs=[],gm=[],ms=[],t=0,sp=.5,gs=1.5,ms_=8;ptr.y=py;
 g.u=dt=>{t+=dt;if(keys.has('ArrowLeft')||keys.has('KeyA'))ptr.x-=600*dt;if(keys.has('ArrowRight')||keys.has('KeyD'))ptr.x+=600*dt;if(keys.has('ArrowUp')||keys.has('KeyW'))ptr.y-=600*dt;if(keys.has('ArrowDown')||keys.has('KeyS'))ptr.y+=600*dt;ptr.x=clamp(ptr.x,24,W-24);ptr.y=clamp(ptr.y,60,H-24);
  px+=(ptr.x-px)*Math.min(1,dt*14);py+=(ptr.y-py)*Math.min(1,dt*14);g.s+=dt*4;
  sp-=dt;if(sp<=0){sp=Math.max(.14,.55-t*.008);bs.push({x:R(20,W-20),y:-20,v:R(190,300)+t*4,r:R(11,18)})}gs-=dt;if(gs<=0){gs=R(1.2,2.4);gm.push({x:R(40,W-40),y:-20,v:140})}
  ms_-=dt;if(t>12&&ms_<=0){ms_=Math.max(2.5,6-t/20);const l=Math.random()<.5;ms.push({y:R(80,H-60),w:1,l,x:l?-40:W+40})}
  bs.forEach(b=>b.y+=b.v*dt);bs=bs.filter(b=>b.y<H+30);gm.forEach(m=>m.y+=m.v*dt);gm=gm.filter(m=>{if(Math.hypot(m.x-px,m.y-py)<34){g.s+=15;burst(m.x,m.y,'#35b0ff',14);beep(900,.08,'triangle');addPop('+15',m.x,m.y);return false}return m.y<H+30});
  ms.forEach(m=>{m.w-=dt;if(m.w<=0)m.x+=(m.l?1:-1)*620*dt});ms=ms.filter(m=>m.x>-80&&m.x<W+80);
  if(bs.some(b=>Math.hypot(b.x-px,b.y-py)<b.r+14)||ms.some(m=>m.w<=0&&Math.abs(m.x-px)<30&&Math.abs(m.y-py)<22)){g.over=true;IG.shake=16;burst(px,py,'#ff4d6d',36,360);beep(100,.4,'sawtooth')}stepPops(dt)};
 g.d=()=>{IG.bg('#1a0a0a','#3b1020');x.strokeStyle='#ff4d6d14';x.lineWidth=2;for(let i=0;i<20;i++){x.beginPath();x.moveTo(0,(i*60+t*40)%H);x.lineTo(W,(i*60+t*40)%H);x.stroke()}
  ms.forEach(m=>{if(m.w>0){x.fillStyle=`rgba(255,77,109,${.15+Math.abs(Math.sin(t*14))*.3})`;x.fillRect(0,m.y-14,W,28);T('⚠',m.l?30:W-30,m.y+10,28,'#ffd23f','center')}else{E('🚀',m.x,m.y,48)}});
  bs.forEach(b=>{x.shadowColor='#ff4d6d';x.shadowBlur=14;x.fillStyle='#222';x.beginPath();x.arc(b.x,b.y,b.r,0,TAU);x.fill();x.strokeStyle='#ff4d6d';x.lineWidth=3;x.stroke();x.shadowBlur=0;x.fillStyle='#ffd23f';x.fillRect(b.x-2,b.y-b.r-6,4,6)});
  gm.forEach(m=>E('💎',m.x,m.y,36));if(!g.over)face(px,py,19);drawPops();hud('Score '+Math.floor(g.s),'Survive '+Math.floor(t)+'s','Drag to dodge · grab 💎')};return g};

/* ---------- 9. Block Drop ---------- */
const blocks=()=>{const g={s:0,over:false};const CW=26,COLS=10,ROWS=20,BX=(W-COLS*CW)/2,BY=10;let grid=Array.from({length:ROWS},()=>Array(COLS).fill(0)),lines=0,lv=1,cur=null,nx=null,dt_=0,t0=0,sx=null,sy=null,ts=0,bag=[];
 const SH=[[[0,1],[1,1],[2,1],[3,1]],[[0,0],[0,1],[1,1],[2,1]],[[2,0],[0,1],[1,1],[2,1]],[[1,0],[2,0],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]],[[1,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]]],COL=['#35e0ff','#4d6dff','#ff9a3d','#ffd23f','#4dff9a','#c06bff','#ff4d6d'];
 const piece=()=>{if(!bag.length)bag=[0,1,2,3,4,5,6].sort(()=>Math.random()-.5);const i=bag.pop();return{i,c:SH[i].map(a=>[...a]),x:3,y:0}};
 const ok=(c,ox,oy)=>c.every(([a,b])=>{const X=ox+a,Y=oy+b;return X>=0&&X<COLS&&Y<ROWS&&(Y<0||!grid[Y][X])});
 const rot=p=>{if(p.i===3)return;const m=p.i===0?[1.5,1.5]:[1,1];const n=p.c.map(([a,b])=>{const dx=a-m[0],dy=b-m[1];return[Math.round(m[0]-dy),Math.round(m[1]+dx)]});for(const k of[0,-1,1,-2,2])if(ok(n,p.x+k,p.y)){p.c=n;p.x+=k;beep(400,.03,'square',.03);return}};
 const spawn=()=>{cur=nx||piece();cur.x=3;cur.y=0;nx=piece();if(!ok(cur.c,cur.x,cur.y)){g.over=true;IG.shake=10;beep(110,.4,'sawtooth')}};spawn();
 const lock=()=>{cur.c.forEach(([a,b])=>{const Y=cur.y+b;if(Y>=0)grid[Y][cur.x+a]=cur.i+1});let n=0;for(let r=ROWS-1;r>=0;r--){if(grid[r].every(v=>v)){grid.splice(r,1);grid.unshift(Array(COLS).fill(0));n++;r++;for(let k=0;k<COLS;k+=2)burst(BX+k*CW+13,BY+r*CW+13,'#fff',2,300)}}
  if(n){lines+=n;g.s+=[0,100,300,500,800][n]*lv;lv=1+Math.floor(lines/10);beep(500+n*150,.15,'triangle')}else beep(200,.05,'square',.03);spawn()};
 const mv=dx=>{if(ok(cur.c,cur.x+dx,cur.y)){cur.x+=dx;beep(300,.02,'square',.015)}};const down=()=>{if(ok(cur.c,cur.x,cur.y+1)){cur.y++;return true}lock();return false};
 const hard=()=>{let n=0;while(ok(cur.c,cur.x,cur.y+1)){cur.y++;n++}g.s+=n*2;IG.shake=3;lock()};
 g.k=c=>{if(g.over)return;if(c==='ArrowLeft'||c==='KeyA')mv(-1);else if(c==='ArrowRight'||c==='KeyD')mv(1);else if(c==='ArrowUp'||c==='KeyW')rot(cur);else if(c==='ArrowDown'||c==='KeyS'){if(down())g.s+=1;dt_=0}else if(c==='Space')hard()};
 g.p=(ty,px,py)=>{if(ty==='down'){sx=px;sy=py;ts=performance.now()}else if(ty==='move'&&sx!==null&&ptr.down){while(px-sx>38){mv(1);sx+=38}while(sx-px>38){mv(-1);sx-=38}while(py-sy>34){down();sy+=34}}else if(ty==='up'&&sx!==null){const fast=performance.now()-ts<260;if(Math.abs(px-sx)<14&&Math.abs(py-sy)<14&&performance.now()-ts<400)rot(cur);else if(fast&&py-sy>70)hard();sx=null}};
 g.u=dt=>{dt_+=dt;const iv=Math.max(.05,.8*Math.pow(.84,lv-1));if(dt_>=iv){dt_=0;down()}};
 const cell=(px,py,i,a=1)=>{x.globalAlpha=a;x.fillStyle=COL[i];rr(px+1,py+1,CW-2,CW-2,5);x.fill();x.fillStyle='#ffffff55';rr(px+4,py+3,CW-8,5,2);x.fill();x.globalAlpha=1};
 g.d=()=>{IG.bg('#0a0a1e','#1d1245');x.fillStyle='#00000066';rr(BX-8,BY-8,COLS*CW+16,ROWS*CW+16,12);x.fill();x.strokeStyle='#ffffff10';for(let a=0;a<=COLS;a++){x.beginPath();x.moveTo(BX+a*CW,BY);x.lineTo(BX+a*CW,BY+ROWS*CW);x.stroke()}for(let b=0;b<=ROWS;b++){x.beginPath();x.moveTo(BX,BY+b*CW);x.lineTo(BX+COLS*CW,BY+b*CW);x.stroke()}
  grid.forEach((r,j)=>r.forEach((v,i)=>{if(v)cell(BX+i*CW,BY+j*CW,v-1)}));
  if(!g.over){let gy=cur.y;while(ok(cur.c,cur.x,gy+1))gy++;cur.c.forEach(([a,b])=>cell(BX+(cur.x+a)*CW,BY+(gy+b)*CW,cur.i,.22));cur.c.forEach(([a,b])=>cell(BX+(cur.x+a)*CW,BY+(cur.y+b)*CW,cur.i))}
  T('Score',24,60,22,'#a9aecd');T(String(g.s),24,108,46,'#ffd23f','left','Bungee');T('Lines '+lines,24,150,24);T('Level '+lv,24,184,24);T('Next',W-190,60,22,'#a9aecd');nx.c.forEach(([a,b])=>cell(W-190+a*CW,80+b*CW,nx.i));
  T('Drag: move · tap: rotate',W-24,H-60,18,'#a9aecd','right');T('Flick down: drop',W-24,H-34,18,'#a9aecd','right')};return g};

IG.reg([
 {id:'snake',n:'Neon Snake',e:'🐍',help:'Arrow keys / WASD, or swipe on the screen. Eat apples, gold ones give +30. Do not hit walls or yourself.',rate:.4,cap:40,c1:'#0a2a22',c2:'#1fbf73',make:snake},
 {id:'breaker',n:'Bunker Breaker',e:'🧱',help:'Move the mouse or finger to steer the paddle (or A / D). Break every brick. Do not drop the ball.',rate:.08,cap:40,c1:'#1d1245',c2:'#35b0ff',make:breaker},
 {id:'shooter',n:'Sky Defender',e:'🚀',help:'Drag your finger or mouse to fly. Your ship fires automatically. Grab ⭐ for triple shot. Avoid enemies and bullets.',rate:.15,cap:40,c1:'#050818',c2:'#4d3dff',make:shooter},
 {id:'flap',n:'Parachute Flap',e:'🪂',help:'Tap, click or press Space to flap. Glide through the gaps between the towers.',rate:4,cap:40,c1:'#2b6cff',c2:'#ffb066',make:flap},
 {id:'g2048',n:'2048 Squad',e:'🔢',help:'Swipe or use arrow keys. Equal tiles merge when they touch. Reach the highest tile you can.',rate:.03,cap:40,c1:'#2b1f52',c2:'#f67c5f',make:g2048},
 {id:'memory',n:'Memory Loot',e:'🧠',help:'Tap two cards to flip them. Find all 12 matching Free Fire loot pairs as fast as you can with fewest moves.',rate:.03,cap:40,c1:'#2a1060',c2:'#ff7a1a',make:memory},
 {id:'whack',n:'Whack the Noob',e:'🔨',help:'40 seconds. Tap the faces when they pop up. Gold faces give +30. Do not tap the 💣. Hit streaks build a combo.',rate:.12,cap:40,c1:'#145a2a',c2:'#7be495',make:whack},
 {id:'dodge',n:'Zone Dodge',e:'💥',help:'Drag to move (or arrow keys). Dodge bombs and missiles, grab 💎 for bonus points. How long can you live?',rate:.15,cap:40,c1:'#3b1020',c2:'#ff4d6d',make:dodge},
 {id:'blocks',n:'Block Drop',e:'🧩',help:'Arrow keys: move, rotate (up), soft drop (down), Space = hard drop. Touch: drag to move, tap to rotate, flick down to drop.',rate:.05,cap:40,c1:'#1d1245',c2:'#c06bff',make:blocks}
]);
})();
