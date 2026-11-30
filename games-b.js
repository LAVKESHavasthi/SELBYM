/* ISKILEE Games pack B: Pong Rush, Stack Tower, Loot Slicer, Lane Racer, Gravity Flip, Pattern Master, Sky Jumper, Arena Survivor + the original Iskilee Dash and Headshot Rush */
(()=>{if(!window.IG)return;const {W,H,TAU,x,R,RI,clamp,pick,keys,ptr,rr,T,E,bg,face,burst,hud,stars,beep}=IG;
const lerp=(a,b,t)=>a+(b-a)*t;
const pops=[];const addPop=(s,px,py)=>pops.push({s,x:px,y:py,l:.8});
const stepPops=dt=>{for(let i=pops.length-1;i>=0;i--){pops[i].l-=dt;pops[i].y-=40*dt;if(pops[i].l<=0)pops.splice(i,1)}};
const drawPops=()=>pops.forEach(p=>{x.globalAlpha=Math.min(1,p.l*2.5);T(p.s,p.x,p.y,26,'#ffd23f','center');x.globalAlpha=1});

/* ---------- Pong Rush ---------- */
const pong=()=>{const g={s:0,over:false};let py=H/2,ay=H/2,b=null,lives=3,rally=0,err=0,wait=.8,t=0;ptr.y=H/2;
 const serve=d=>{b={x:W/2,y:H/2,vx:d*400,vy:R(-220,220),tr:[]};wait=.8;rally=0};serve(1);
 g.u=dt=>{t+=dt;if(keys.has('ArrowUp')||keys.has('KeyW'))ptr.y-=700*dt;if(keys.has('ArrowDown')||keys.has('KeyS'))ptr.y+=700*dt;ptr.y=clamp(ptr.y,60,H-60);py+=(ptr.y-py)*Math.min(1,dt*26);
  const tgt=b.vx>0?b.y+err:H/2;ay+=clamp(tgt-ay,-1,1)*Math.min(Math.abs(tgt-ay)*8,Math.min(470,280+rally*9))*dt;ay=clamp(ay,60,H-60);
  if(wait>0){wait-=dt;return}
  const sp=Math.hypot(b.vx,b.vy),n=Math.ceil(sp*dt/6);for(let i=0;i<n;i++){const d=dt/n;b.x+=b.vx*d;b.y+=b.vy*d;if(b.y<12){b.y=12;b.vy=Math.abs(b.vy)}if(b.y>H-12){b.y=H-12;b.vy=-Math.abs(b.vy)}
   if(b.vx<0&&b.x-10<=56&&b.x>24&&Math.abs(b.y-py)<=68){const o=clamp((b.y-py)/68,-1,1),s=Math.min(980,Math.hypot(b.vx,b.vy)*1.05+10),a=o*.85;b.vx=Math.cos(a)*s;b.vy=Math.sin(a)*s;b.x=57;rally++;g.s+=1;err=R(-55,55);beep(420,.05,'square');burst(56,b.y,'#35b0ff',6)}
   if(b.vx>0&&b.x+10>=W-56&&b.x<W-24&&Math.abs(b.y-ay)<=68){const o=clamp((b.y-ay)/68,-1,1),s=Math.min(980,Math.hypot(b.vx,b.vy)*1.03),a=o*.85;b.vx=-Math.cos(a)*s;b.vy=Math.sin(a)*s;b.x=W-57;beep(330,.05,'square')}}
  b.tr.push({x:b.x,y:b.y});if(b.tr.length>12)b.tr.shift();
  if(b.x<-20){lives--;beep(110,.3,'sawtooth');IG.shake=10;if(lives<=0)g.over=true;else serve(1)}
  if(b.x>W+20){g.s+=25;addPop('+25 GOAL',W-160,H/2);beep(900,.15);burst(W-30,b.y,'#ffd23f',20);serve(-1)}stepPops(dt)};
 g.d=()=>{IG.bg('#06122b','#0e2b52');x.strokeStyle='#ffffff22';x.lineWidth=4;x.setLineDash([16,16]);x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,H);x.stroke();x.setLineDash([]);
  b.tr.forEach((p,i)=>{x.globalAlpha=i/b.tr.length*.45;x.fillStyle='#fff';x.beginPath();x.arc(p.x,p.y,i*.8,0,TAU);x.fill()});x.globalAlpha=1;
  x.shadowColor='#35b0ff';x.shadowBlur=18;x.fillStyle='#35b0ff';rr(32,py-60,16,120,8);x.fill();x.shadowColor='#ff4d6d';x.fillStyle='#ff4d6d';rr(W-48,ay-60,16,120,8);x.fill();x.shadowBlur=0;
  x.fillStyle='#fff';x.beginPath();x.arc(b.x,b.y,10,0,TAU);x.fill();drawPops();hud('Score '+g.s,'♥'.repeat(Math.max(0,lives)),'Rally '+rally+' · beat the bot to the right wall')};return g};

/* ---------- Stack Tower ---------- */
const stack=()=>{const g={s:0,over:false};const BH=34,FL=H-50;let bl=[{x:W/2-130,w:260}],cur=null,cam=0,fall=[],combo=0,sp=250,dir=1,t=0;
 const nextCur=()=>{const top=bl[bl.length-1];cur={x:dir>0?60:W-60-top.w,w:top.w,v:dir*sp};dir=-dir};nextCur();
 const yOf=i=>FL-(i+1)*BH;
 const drop=()=>{if(g.over)return;const top=bl[bl.length-1],ov=Math.min(cur.x+cur.w,top.x+top.w)-Math.max(cur.x,top.x);
  if(ov<=0){fall.push({x:cur.x,w:cur.w,y:yOf(bl.length),vy:0});g.over=true;IG.shake=10;beep(110,.4,'sawtooth');return}
  if(Math.abs(cur.x-top.x)<7){bl.push({x:top.x,w:top.w});combo++;g.s+=1+Math.min(combo,5);burst(top.x+top.w/2,yOf(bl.length-1)+BH/2-cam,'#fff',14);beep(600+combo*60,.08,'triangle');addPop('PERFECT',W/2,yOf(bl.length-1)-cam)}
  else{const nx=Math.max(cur.x,top.x);if(cur.x<top.x)fall.push({x:cur.x,w:top.x-cur.x,y:yOf(bl.length),vy:0});else fall.push({x:top.x+top.w,w:cur.x+cur.w-(top.x+top.w),y:yOf(bl.length),vy:0});bl.push({x:nx,w:ov});combo=0;g.s+=1;beep(300,.06,'square')}
  sp=Math.min(560,250+bl.length*7);nextCur()};
 g.p=ty=>{if(ty==='down')drop()};g.k=c=>{if(c==='Space'||c==='ArrowDown')drop()};
 g.u=dt=>{t+=dt;if(!g.over){cur.x+=cur.v*dt;if(cur.x<20){cur.x=20;cur.v=Math.abs(cur.v)}if(cur.x+cur.w>W-20){cur.x=W-20-cur.w;cur.v=-Math.abs(cur.v)}}
  const want=Math.max(0,(bl.length-7)*BH);cam+=(want-cam)*Math.min(1,dt*5);fall.forEach(f=>{f.vy+=1500*dt;f.y+=f.vy*dt});fall=fall.filter(f=>f.y-cam<H+80);stepPops(dt)};
 const blk=(px,py,w,i)=>{const h=(i*14)%360;x.fillStyle=`hsl(${h},80%,58%)`;x.fillRect(px,py,w,BH);x.fillStyle='#ffffff40';x.fillRect(px,py,w,6);x.fillStyle='#00000030';x.fillRect(px,py+BH-6,w,6);x.strokeStyle='#000';x.lineWidth=3;x.strokeRect(px,py,w,BH)};
 g.d=()=>{const h=(bl.length*6)%360;const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,`hsl(${h+220},60%,12%)`);gr.addColorStop(1,`hsl(${h+260},60%,28%)`);x.fillStyle=gr;x.fillRect(0,0,W,H);stars(t*2+cam*.05,40);
  x.fillStyle='#161a33';x.fillRect(0,FL+cam,W,H);x.fillRect(0,FL,W,H);bl.forEach((b,i)=>blk(b.x,yOf(i)+cam,b.w,i));fall.forEach(f=>blk(f.x,f.y+cam,f.w,bl.length));if(!g.over)blk(cur.x,yOf(bl.length)+cam,cur.w,bl.length);
  drawPops();T(String(g.s),W/2,100,86,'#fff2dc','center','Bungee');T('Tap / Space to drop the block',W/2,H-14,20,'#a9aecd','center')};return g};

/* ---------- Loot Slicer ---------- */
const slicer=()=>{const g={s:0,over:false};let ob=[],hv=[],tr=[],sp=.5,t=0,lives=3,sw=0,wave=0;const KIND={c:['📦',10],d:['💎',25],g:['🪙',15],b:['💣',0]};
 const toss=()=>{const k=Math.random()<.2+Math.min(.12,t*.002)?'b':pick(['c','c','d','g']);ob.push({k,x:R(140,W-140),y:H+40,vx:0,vy:-R(930,1090),r:36,rot:0,rv:R(-4,4)});const o=ob[ob.length-1];o.vx=(W/2-o.x)*R(.1,.35)};
 g.p=(ty,px,py)=>{if(ty==='down'){tr=[{x:px,y:py,l:.25}];sw=0}else if(ty==='move'&&ptr.down){const a=tr[tr.length-1]||{x:px,y:py};tr.push({x:px,y:py,l:.25});cut(a.x,a.y,px,py)}};
 const cut=(x1,y1,x2,y2)=>{for(const o of ob.slice()){const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1,tt=clamp(((o.x-x1)*dx+(o.y-y1)*dy)/l2,0,1),d=Math.hypot(o.x-(x1+dx*tt),o.y-(y1+dy*tt));if(d<o.r+6){ob.splice(ob.indexOf(o),1);hv.push({k:o.k,x:o.x,y:o.y,vx:-120,vy:o.vy*.3,rot:o.rot,s:-1,l:1},{k:o.k,x:o.x,y:o.y,vx:120,vy:o.vy*.3,rot:o.rot,s:1,l:1});
   if(o.k==='b'){g.over=true;IG.shake=20;burst(o.x,o.y,'#ff7a1a',44,520);beep(90,.5,'sawtooth');return}sw++;const p=KIND[o.k][1]+(sw>=3?10:0);g.s+=p;burst(o.x,o.y,o.k==='d'?'#35b0ff':'#ffd23f',12);beep(500+sw*90,.07,'triangle');addPop('+'+p,o.x,o.y-30)}}};
 g.u=dt=>{t+=dt;sp-=dt;if(sp<=0){sp=Math.max(.45,1.15-t*.012);const n=Math.random()<.3+Math.min(.3,t*.004)?RI(2,3):1;for(let i=0;i<n;i++)toss()}
  ob.forEach(o=>{o.vy+=1250*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.rot+=o.rv*dt});ob=ob.filter(o=>{if(o.y>H+60&&o.vy>0){if(o.k!=='b'){lives--;beep(130,.2,'sawtooth');IG.shake=6;if(lives<=0)g.over=true}return false}return true});
  hv.forEach(h=>{h.vy+=1250*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.rot+=h.s*4*dt;h.l-=dt});hv=hv.filter(h=>h.l>0&&h.y<H+60);tr.forEach(p=>p.l-=dt);tr=tr.filter(p=>p.l>0);stepPops(dt)};
 g.d=()=>{IG.bg('#2a1a10','#5a2d12');x.fillStyle='#00000026';for(let i=0;i<14;i++)x.fillRect(0,i*40+((t*20)%40),W,2);
  ob.forEach(o=>{x.save();x.translate(o.x,o.y);x.rotate(o.rot);if(o.k==='b'){x.shadowColor='#ff4d6d';x.shadowBlur=18}E(KIND[o.k][0],0,0,72);x.restore()});
  hv.forEach(h=>{x.save();x.translate(h.x,h.y);x.rotate(h.rot);x.beginPath();x.rect(h.s<0?-50:0,-50,50,100);x.clip();x.translate(-h.s*8,0);E(KIND[h.k][0],0,0,72);x.restore()});
  if(tr.length>1){x.lineCap='round';for(let i=1;i<tr.length;i++){x.globalAlpha=tr[i].l/.25;x.strokeStyle='#fff';x.lineWidth=10*tr[i].l/.25+2;x.beginPath();x.moveTo(tr[i-1].x,tr[i-1].y);x.lineTo(tr[i].x,tr[i].y);x.stroke()}x.globalAlpha=1}
  drawPops();hud('Score '+g.s,'♥'.repeat(Math.max(0,lives)),'Swipe loot · never slice 💣')};return g};

/* ---------- Lane Racer ---------- */
const racer=()=>{const g={s:0,over:false};const RX=220,RW=520,LW=130;let px=W/2,sp=330,cars=[],coins=[],off=0,t=0,spawn=.5,tree=0;ptr.x=W/2;const lane=i=>RX+LW*(i+.5);
 g.u=dt=>{t+=dt;sp=Math.min(760,330+t*7);if(keys.has('ArrowLeft')||keys.has('KeyA'))ptr.x-=520*dt;if(keys.has('ArrowRight')||keys.has('KeyD'))ptr.x+=520*dt;ptr.x=clamp(ptr.x,RX+30,RX+RW-30);px+=(ptr.x-px)*Math.min(1,dt*12);off=(off+sp*dt)%80;tree=(tree+sp*dt)%200;g.s+=sp*dt/60;
  spawn-=dt;if(spawn<=0){spawn=Math.max(.38,1.0-t*.008)*(330/sp)*1.4;const free=RI(0,3);for(let i=0;i<4;i++){if(i!==free&&Math.random()<.45)cars.push({x:lane(i),y:-80,v:R(.35,.6)*sp,c:pick(['#ff4d6d','#35b0ff','#4dff9a','#c06bff','#fff2dc'])})}if(Math.random()<.5)coins.push({x:lane(free),y:-120})}
  cars.forEach(c=>c.y+=(sp-c.v)*dt);cars=cars.filter(c=>c.y<H+100);coins.forEach(c=>c.y+=sp*dt);coins=coins.filter(c=>{if(Math.abs(c.x-px)<30&&Math.abs(c.y-440)<40){g.s+=10;beep(950,.06,'triangle');burst(c.x,c.y,'#ffd23f',8);addPop('+10',c.x,c.y);return false}return c.y<H+40});
  if(cars.some(c=>Math.abs(c.x-px)<38&&Math.abs(c.y-440)<76)){g.over=true;IG.shake=18;burst(px,440,'#ff7a1a',40,460);beep(90,.5,'sawtooth')}stepPops(dt)};
 const car=(cx,cy,c)=>{x.fillStyle='#00000055';rr(cx-26,cy-38,56,86,12);x.fill();x.fillStyle=c;rr(cx-24,cy-42,48,84,12);x.fill();x.strokeStyle='#000';x.lineWidth=3;x.stroke();x.fillStyle='#0b0e1e';rr(cx-16,cy-24,32,20,6);x.fill();rr(cx-16,cy+12,32,14,6);x.fill();x.fillStyle='#ffffff88';rr(cx-20,cy-40,10,5,2);x.fill();rr(cx+10,cy-40,10,5,2);x.fill()};
 g.d=()=>{x.fillStyle='#1c6b3a';x.fillRect(0,0,W,H);for(let i=-1;i<4;i++){const y=i*200+tree;[90,W-90].forEach((tx,j)=>{x.font='54px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.fillText(j?'🌲':'🌴',tx,y)})}
  x.fillStyle='#2a2e45';x.fillRect(RX,0,RW,H);x.fillStyle='#ff7a1a';x.fillRect(RX-8,0,8,H);x.fillRect(RX+RW,0,8,H);x.fillStyle='#ffffff77';for(let l=1;l<4;l++)for(let y=-80;y<H;y+=80)x.fillRect(RX+l*LW-3,y+off,6,40);
  coins.forEach(c=>E('🪙',c.x,c.y,38));cars.forEach(c=>car(c.x,c.y,c.c));if(!g.over)car(px,440,'#ffd23f');drawPops();hud('Score '+Math.floor(g.s),Math.round(sp/3)+' km/h','Steer with mouse / finger / arrows')};return g};

/* ---------- Gravity Flip ---------- */
const gflip=()=>{const g={s:0,over:false};const FY=H-60,CY=60;let y=FY-20,vy=0,dir=1,on=true,obs=[],gap=380,d=0,sp=350,t=0,co=[],rot=0;
 const flip=()=>{if(on&&!g.over){dir=-dir;on=false;beep(500,.05,'square')}};g.p=ty=>{if(ty==='down')flip()};g.k=c=>{if(c==='Space'||c==='ArrowUp'||c==='ArrowDown'||c==='KeyW'||c==='KeyS')flip()};
 g.u=dt=>{t+=dt;sp=Math.min(560,350+t*4);const dx=sp*dt;d+=dx;vy+=2700*dir*dt;y+=vy*dt;
  if(dir>0&&y>=FY-20){y=FY-20;vy=0;on=true}if(dir<0&&y<=CY+20){y=CY+20;vy=0;on=true}
  gap-=dx;if(gap<=0){gap=R(390,540);const top=Math.random()<.5,k=Math.random()<.5?'s':'b';obs.push({x:W+40,top,k,w:k==='s'?46:54,h:k==='s'?46:R(60,110)});if(Math.random()<.6)co.push({x:W+40+R(120,260),y:R(CY+60,FY-60)})}
  obs.forEach(o=>o.x-=dx);obs=obs.filter(o=>o.x>-100);co.forEach(c=>c.x-=dx);co=co.filter(c=>{if(Math.hypot(c.x-150,c.y-y)<34){g.bonus=(g.bonus||0)+1;beep(950,.06,'triangle');burst(c.x,c.y,'#ffd23f',8);addPop('+5',c.x,c.y);return false}return c.x>-40});
  for(const o of obs){const sh=o.k==='s'?.7:1,ox=o.x+(o.w*(1-sh))/2,ow=o.w*sh,oy=o.top?CY:FY-o.h,oh=o.h*(o.k==='s'?.8:1),oy2=o.top?CY:FY-oh;if(150+16>ox&&150-16<ox+ow&&y+16>oy2&&y-16<oy2+oh){g.over=true;IG.shake=14;burst(150,y,'#ff4d6d',30,420);beep(90,.4,'sawtooth');break}}
  g.s=Math.floor(d/10)+(g.bonus||0)*5;stepPops(dt)};
 g.d=()=>{IG.bg('#12062b','#2a0f5c');stars(d*.02,60);x.fillStyle='#ffffff10';for(let i=0;i<8;i++){const gx=((i*170-d*.4)%1360+1360)%1360-200;x.fillRect(gx,CY,4,FY-CY)}
  x.fillStyle='#ff7a1a';x.fillRect(0,FY,W,6);x.fillRect(0,CY-6,W,6);x.fillStyle='#161a33';x.fillRect(0,FY+6,W,H);x.fillRect(0,0,W,CY-6);
  obs.forEach(o=>{if(o.k==='s'){x.fillStyle='#ff4d6d';x.strokeStyle='#000';x.lineWidth=3;x.beginPath();if(o.top){x.moveTo(o.x,CY);x.lineTo(o.x+o.w,CY);x.lineTo(o.x+o.w/2,CY+o.h)}else{x.moveTo(o.x,FY);x.lineTo(o.x+o.w,FY);x.lineTo(o.x+o.w/2,FY-o.h)}x.closePath();x.fill();x.stroke()}else{const oy=o.top?CY:FY-o.h;const gr=x.createLinearGradient(0,oy,0,oy+o.h);gr.addColorStop(0,'#c06bff');gr.addColorStop(1,'#6a2fd0');x.fillStyle=gr;x.fillRect(o.x,oy,o.w,o.h);x.strokeStyle='#000';x.lineWidth=3;x.strokeRect(o.x,oy,o.w,o.h)}});
  co.forEach(c=>E('🪙',c.x,c.y,34));x.shadowColor='#35b0ff';x.shadowBlur=14;face(150,y,20);x.shadowBlur=0;drawPops();hud('Score '+g.s,'Speed '+Math.round(sp/3.5)+'%','Tap / Space to flip gravity')};return g};

/* ---------- Pattern Master ---------- */
const simon=()=>{const g={s:0,over:false};const COL=['#ff4d6d','#35b0ff','#4dff9a','#ffd23f'],FQ=[262,330,392,523],PX=(W-560)/2,PY=95;let seq=[],st='wait',idx=0,tm=.8,lit=-1,lt=0,rnd=0,t=0;
 const pad=i=>({x:PX+(i%2)*290,y:PY+Math.floor(i/2)*210,w:270,h:190});const nextRound=()=>{rnd++;seq.push(RI(0,3));st='show';idx=0;tm=.7;lit=-1};
 const flash=i=>{lit=i;lt=.28;beep(FQ[i],.25,'sine',.07)};
 g.p=(ty,px,py)=>{if(ty!=='down'||st!=='input')return;for(let i=0;i<4;i++){const p=pad(i);if(px>=p.x&&px<=p.x+p.w&&py>=p.y&&py<=p.y+p.h){flash(i);if(i!==seq[idx]){g.over=true;IG.shake=10;beep(100,.5,'sawtooth');return}idx++;if(idx>=seq.length){g.s+=rnd*10;st='wait';tm=.9;burst(W/2,H/2,'#ffd23f',24)}return}}};
 g.u=dt=>{t+=dt;if(lt>0){lt-=dt;if(lt<=0)lit=-1}
  if(st==='wait'){tm-=dt;if(tm<=0)nextRound()}else if(st==='show'){tm-=dt;if(tm<=0){if(idx<seq.length){flash(seq[idx]);idx++;tm=Math.max(.3,.62-rnd*.02)}else{st='input';idx=0}}}};
 g.d=()=>{IG.bg('#0b0e1e','#1d1245');stars(t*3,30);for(let i=0;i<4;i++){const p=pad(i),on=lit===i;x.save();if(on){x.shadowColor=COL[i];x.shadowBlur=40}x.fillStyle=COL[i];x.globalAlpha=on?1:.42;rr(p.x,p.y,p.w,p.h,26);x.fill();x.globalAlpha=1;x.strokeStyle='#000';x.lineWidth=4;x.stroke();x.restore()}
  hud('Score '+g.s,'Round '+Math.max(1,rnd));T(st==='show'?'Watch the pattern...':st==='input'?'Your turn! Repeat it':'Get ready',W/2,H-14,24,'#fff2dc','center')};return g};

/* ---------- Sky Jumper ---------- */
const jumper=()=>{const g={s:0,over:false};let X=W/2,Y=400,vy=-760,cam=0,pl=[],top=0,t=0,best=0,face_=1;ptr.x=W/2;
 pl.push({x:W/2-50,y:480,w:100,k:0,o:0});top=480;const gen=()=>{while(top>cam-100){const h=Math.max(0,-(top-480))/10;top-=R(70,Math.min(150,95+h*.03));const k=Math.random();const kind=k<.1+Math.min(.2,h/6000)?2:k<.25+Math.min(.3,h/5000)?1:0;pl.push({x:R(20,W-120),y:top,w:100,k:kind,o:R(0,6),bx:0,gone:false,sp:kind===1?R(70,140):0});pl[pl.length-1].bx=pl[pl.length-1].x;if(Math.random()<.06&&kind===0)pl[pl.length-1].spring=true}};gen();
 g.u=dt=>{t+=dt;const kk=(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0);if(kk){X+=kk*560*dt;if(X<-20)X=W+20;if(X>W+20)X=-20;ptr.x=clamp(X,0,W)}else X+=(ptr.x-X)*Math.min(1,dt*14);
  const py=Y;vy+=1500*dt;Y+=vy*dt;
  pl.forEach(p=>{if(p.k===1){p.x=p.bx+Math.sin(t*1.4+p.o)*p.sp*.8}});
  if(vy>0){for(const p of pl){if(p.gone)continue;if(py+24<=p.y+2&&Y+24>=p.y&&X>p.x-12&&X<p.x+p.w+12){if(p.k===2){p.gone=true;burst(p.x+50,p.y,'#a0642a',14);beep(150,.1,'sawtooth',.04);continue}vy=p.spring?-1150:-770;Y=p.y-24;beep(p.spring?900:420,.06,'triangle',.04);if(p.spring){burst(X,Y+24,'#ffd23f',10);p.sq=.2}break}}}
  if(Y<cam+H*.4)cam=Y-H*.4;best=Math.max(best,-(Y-400)/10);g.s=Math.floor(best);gen();pl=pl.filter(p=>p.y<cam+H+80&&!p.gone);if(Y>cam+H+60){g.over=true;IG.shake=8;beep(110,.4,'sawtooth')}};
 g.d=()=>{IG.bg('#6ac8ff','#d6f1ff');x.fillStyle='#ffffff88';for(let i=0;i<6;i++){const cy=((i*130-cam*.2)%H+H)%H;x.beginPath();x.ellipse((i*191)%W,cy,70,22,0,0,TAU);x.fill()}
  pl.forEach(p=>{const y=p.y-cam;const c=p.k===0?['#3ddc84','#1f8f52']:p.k===1?['#35b0ff','#1c6bb0']:['#c88a4a','#7a4a1e'];x.fillStyle=c[0];rr(p.x,y,p.w,16,8);x.fill();x.fillStyle=c[1];rr(p.x,y+9,p.w,7,4);x.fill();x.strokeStyle='#000';x.lineWidth=3;rr(p.x,y,p.w,16,8);x.stroke();if(p.spring){x.fillStyle='#ffd23f';rr(p.x+p.w/2-12,y-(p.sq?4:14),24,p.sq?4:14,4);x.fill();x.stroke()}});
  [-W,0,W].forEach(o=>{const dx=X+o;if(dx>-40&&dx<W+40){x.save();x.translate(dx,Y-cam);face(0,0,24);x.restore()}});T('Score '+g.s,18,38,28);T('Steer with mouse / finger / arrows',W-18,38,18,'#0b0e1e','right')};return g};

/* ---------- Arena Survivor ---------- */
const survivor=()=>{const g={s:0,over:false};let px=W/2,py=H/2,hp=100,inv=0,en=[],bl=[],gm=[],t=0,sp=.6,fr=0,kills=0,xp=0,lv=1,fire=.5,hit=0;
 g.u=dt=>{t+=dt;let mx=0,my=0;if(keys.has('ArrowLeft')||keys.has('KeyA'))mx--;if(keys.has('ArrowRight')||keys.has('KeyD'))mx++;if(keys.has('ArrowUp')||keys.has('KeyW'))my--;if(keys.has('ArrowDown')||keys.has('KeyS'))my++;
  if(ptr.down){const dx=ptr.x-px,dy=ptr.y-py,d=Math.hypot(dx,dy);if(d>10){mx+=dx/d;my+=dy/d}}const m=Math.hypot(mx,my)||1;px=clamp(px+mx/Math.max(1,m)*270*dt,20,W-20);py=clamp(py+my/Math.max(1,m)*270*dt,60,H-20);inv-=dt;
  sp-=dt;if(sp<=0){sp=Math.max(.16,.85-t*.01);const s=RI(0,3),ex=s===0?-30:s===1?W+30:R(0,W),ey=s===2?-30:s===3?H+30:R(0,H);const k=Math.random(),ty=t>60&&k<.15?2:t>25&&k<.4?1:0;en.push({x:ex,y:ey,t:ty,hp:ty===2?9:ty===1?1:2,v:ty===1?150+t*.5:ty===2?55:70+Math.min(60,t*.6),r:ty===2?28:18,f:0})}
  fr-=dt;if(fr<=0&&en.length){let n=null,nd=420;en.forEach(e=>{const d=Math.hypot(e.x-px,e.y-py);if(d<nd){nd=d;n=e}});if(n){fr=fire;const a=Math.atan2(n.y-py,n.x-px),c=Math.min(4,1+Math.floor((lv-1)/3));for(let i=0;i<c;i++){const o=(i-(c-1)/2)*.16;bl.push({x:px,y:py,vx:Math.cos(a+o)*640,vy:Math.sin(a+o)*640,l:.9})}beep(800,.03,'square',.012)}}
  bl.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt});bl=bl.filter(b=>b.l>0);
  en.forEach(e=>{const a=Math.atan2(py-e.y,px-e.x);e.x+=Math.cos(a)*e.v*dt;e.y+=Math.sin(a)*e.v*dt;e.f=Math.max(0,e.f-dt*6)});
  bl.forEach(b=>{for(const e of en){if(e.hp>0&&Math.hypot(b.x-e.x,b.y-e.y)<e.r+6){e.hp--;e.f=1;b.l=0;if(e.hp<=0){kills++;g.s+=e.t===2?50:e.t===1?15:10;burst(e.x,e.y,'#7be495',10);gm.push({x:e.x,y:e.y});beep(200,.05,'sawtooth',.02)}break}}});en=en.filter(e=>e.hp>0);
  gm=gm.filter(m=>{const d=Math.hypot(m.x-px,m.y-py);if(d<110){m.x+=(px-m.x)*Math.min(1,dt*8);m.y+=(py-m.y)*Math.min(1,dt*8)}if(d<22){xp++;g.s+=1;if(xp>=4+lv*3){xp=0;lv++;fire=Math.max(.14,fire*.86);hp=Math.min(100,hp+25);burst(px,py,'#ffd23f',30,420);beep(1000,.25,'triangle');addPop('LEVEL '+lv,px,py-40)}return false}return true});
  const he=inv<=0?en.find(e=>Math.hypot(e.x-px,e.y-py)<e.r+14):null;if(he){hp-=he.t===2?25:14;inv=.7;hit=.25;IG.shake=8;beep(130,.15,'sawtooth');if(hp<=0){g.over=true;burst(px,py,'#ff4d6d',40,420)}}g.s+=dt*1.5;stepPops(dt)};
 g.d=()=>{IG.bg('#16200f','#243318');x.strokeStyle='#ffffff0c';x.lineWidth=1;for(let i=0;i<=W;i+=60){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let i=0;i<=H;i+=60){x.beginPath();x.moveTo(0,i);x.lineTo(W,i);x.stroke()}
  gm.forEach(m=>{x.shadowColor='#4dff9a';x.shadowBlur=10;x.fillStyle='#4dff9a';x.beginPath();x.moveTo(m.x,m.y-8);x.lineTo(m.x+6,m.y);x.lineTo(m.x,m.y+8);x.lineTo(m.x-6,m.y);x.fill();x.shadowBlur=0});
  en.forEach(z=>{x.globalAlpha=1;E(z.t===2?'👹':z.t===1?'🏃':'🧟',z.x,z.y,z.t===2?64:40);if(z.f>0){x.fillStyle=`rgba(255,255,255,${z.f*.5})`;x.beginPath();x.arc(z.x,z.y,z.r,0,TAU);x.fill()}});
  bl.forEach(b=>{x.fillStyle='#ffd23f';x.beginPath();x.arc(b.x,b.y,5,0,TAU);x.fill()});
  if(!g.over&&(inv<=0||Math.floor(inv*14)%2)){face(px,py,20)}
  x.fillStyle='#00000088';x.fillRect(px-28,py-36,56,7);x.fillStyle=hp>40?'#4dff9a':'#ff4d6d';x.fillRect(px-28,py-36,56*Math.max(0,hp)/100,7);
  drawPops();hud('Score '+Math.floor(g.s),'Level '+lv,'Kills '+kills+' · WASD / hold & drag to move · auto aim');x.fillStyle='#00000066';x.fillRect(0,H-8,W,8);x.fillStyle='#4dff9a';x.fillRect(0,H-8,W*xp/(4+lv*3),8)};return g};

/* ---------- Original games: Iskilee Dash and Headshot Rush (320x180 logic scaled up) ---------- */
const WW=640,HH=360,K=1.5;
const bg6=t=>{const gr=x.createLinearGradient(0,0,0,HH);gr.addColorStop(0,'#0b0e1e');gr.addColorStop(1,'#34205f');x.fillStyle=gr;x.fillRect(0,0,WW,HH);x.fillStyle='#fff9';for(let i=0;i<30;i++)x.fillRect(((i*137-t*.15)%WW+WW)%WW,(i*61)%200,2,2)};
const coin6=(px,py,r,t)=>{x.beginPath();x.ellipse(px,py,Math.abs(Math.cos(t/10))*r+2,r,0,0,TAU);x.fillStyle='#ffd23f';x.fill();x.lineWidth=2;x.strokeStyle='#000';x.stroke()};
const b6=(px,py,c,n)=>burst(px*K,py*K,c,n||12,300);
const wrap6=(inner,rushMode)=>{const w={s:0,over:false};w.u=dt=>{inner.step(dt*60);w.s=inner.score();if(inner.over)w.over=true};w.d=()=>{x.save();x.scale(K,K);inner.draw();x.restore()};
 w.p=(ty,px,py)=>{if(ty==='down')inner.tap(px/K,py/K)};w.k=c=>{if(!rushMode&&(c==='Space'||c==='ArrowUp'||c==='KeyW'))inner.tap()};return w};
const dash=()=>{const g={d:0,c:0,y:300,vy:0,j:0,ob:[],co:[],t:0,gap:300,over:false,sp:5,
 tap(){if(g.j<2){g.vy=-12.5;g.j++;b6(90,g.y,'#fff',6)}},
 step(k){g.t+=k;g.sp=Math.min(11,5+g.d/1000);const dx=g.sp*k;g.d+=dx;g.vy+=.65*k;g.y+=g.vy*k;if(g.y>=300){g.y=300;g.vy=0;g.j=0}
  g.gap-=dx;if(g.gap<=0){g.gap=R(240,380)+g.sp*14;g.ob.push({x:WW+30,w:R(30,46),h:R(30,62)});const cy=Math.random()<.5?R(200,235):R(250,275),n=1+Math.floor(Math.random()*3);for(let i=0;i<n;i++)g.co.push({x:WW+30+i*34,y:cy})}
  g.ob.forEach(o=>o.x-=dx);g.co.forEach(o=>o.x-=dx);g.ob=g.ob.filter(o=>o.x>-80);
  const px=90,py=g.y-22;g.co=g.co.filter(o=>{if(Math.hypot(o.x-px,o.y-py)<30){g.c++;b6(o.x,o.y,'#ffd23f',10);beep(900,.05,'triangle',.03);return false}return o.x>-20});
  for(const o of g.ob){const cx=Math.max(o.x,Math.min(px,o.x+o.w)),cy=Math.max(300-o.h,Math.min(py,300));if(Math.hypot(px-cx,py-cy)<19){g.over=true;IG.shake=20;b6(px,py,'#ff4d6d',30);beep(100,.3,'sawtooth');break}}},
 score:()=>Math.floor(g.d/10)+g.c*5,
 draw(){bg6(g.d);x.fillStyle='#1d1745';for(let i=0;i<6;i++){const hx=((i*200-g.d*.3)%1200+1200)%1200-100;x.beginPath();x.moveTo(hx,300);x.lineTo(hx+100,200);x.lineTo(hx+200,300);x.fill()}
  x.fillStyle='#161a33';x.fillRect(0,300,WW,60);x.fillStyle='#ff7a1a';x.fillRect(0,300,WW,4);x.fillStyle='#ffffff22';for(let i=0;i<12;i++)x.fillRect(((i*60-g.d)%720+720)%720-40,325,30,4);
  g.ob.forEach(o=>{x.fillStyle='#ff7a1a';x.fillRect(o.x,300-o.h,o.w,o.h);x.lineWidth=3;x.strokeStyle='#000';x.strokeRect(o.x,300-o.h,o.w,o.h);x.beginPath();x.moveTo(o.x,300-o.h);x.lineTo(o.x+o.w,300);x.moveTo(o.x+o.w,300-o.h);x.lineTo(o.x,300);x.stroke()});
  g.co.forEach(o=>coin6(o.x,o.y,10,g.t+o.x));face(90,g.y-22,22);
  T('Score '+g.score(),14,32,24);T('🪙 '+g.c,WW-14,32,24,'#ffd23f','right');T('Best '+(IG.best('dash')),14,58,16,'#a9aecd')}};return wrap6(g,false)};
const rush=()=>{const g={t:30,s:0,c:0,cb:0,tg:[],fx:[],sp:0,over:false,
 tap(px,py){for(let i=g.tg.length-1;i>=0;i--){const o=g.tg[i],d=Math.hypot(px-o.x,py-o.y);if(d<=o.cr){const hs=d<=o.cr*.33,m=1+Math.min(3,Math.floor(g.cb/5)),p=(o.g?5:hs?3:1)*m;g.s+=p;g.cb++;if(o.g)g.c++;b6(o.x,o.y,o.g?'#ffd23f':'#ff4d6d',16);beep(hs?900:600,.05,'square',.03);g.fx.push({x:o.x,y:o.y,l:40,s:(hs?'HEADSHOT ':'')+'+'+p});g.tg.splice(i,1);return}}g.cb=0;IG.shake=6},
 step(k){g.t-=k/60;g.sp-=k/60;if(g.sp<=0&&g.tg.length<4){g.sp=.8-.35*(1-g.t/30);const r=R(34,52);g.tg.push({x:R(60,WW-60),y:R(90,HH-50),r,cr:r,l:1.6,m:1.6,g:Math.random()<.1})}
  g.tg=g.tg.filter(o=>{o.l-=k/60;o.cr=o.r*(.45+.55*o.l/o.m);if(o.l<=0){g.cb=0;return false}return true});g.fx.forEach(f=>{f.l-=k;f.y-=k});g.fx=g.fx.filter(f=>f.l>0);if(g.t<=0){g.t=0;g.over=true}},
 score:()=>g.s,
 draw(){bg6(0);x.strokeStyle='#ffffff10';x.lineWidth=1;for(let i=0;i<WW;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,HH);x.stroke()}for(let i=0;i<HH;i+=40){x.beginPath();x.moveTo(0,i);x.lineTo(WW,i);x.stroke()}
  g.tg.forEach(o=>{const c=o.g?'#ffd23f':'#ff4d6d';[1,.66,.33].forEach((m,i)=>{x.beginPath();x.arc(o.x,o.y,o.cr*m,0,TAU);x.fillStyle=[c,'#fff2dc',c][i];x.fill();x.lineWidth=3;x.strokeStyle='#000';x.stroke()})});
  g.fx.forEach(f=>{x.globalAlpha=Math.min(1,f.l/20);T(f.s,f.x,f.y,20,'#ffd23f','center');x.globalAlpha=1});
  x.fillStyle='#ffffff22';x.fillRect(0,0,WW,10);x.fillStyle='#ff7a1a';x.fillRect(0,0,WW*g.t/30,10);
  T('Score '+g.s,14,40,24);T('x'+(1+Math.min(3,Math.floor(g.cb/5)))+' combo '+g.cb,WW-14,40,20,'#35b0ff','right');T('Best '+(IG.best('rush')),14,64,16,'#a9aecd')}};return wrap6(g,true)};

IG.reg([
 {id:'dash',n:'Iskilee Dash',e:'🏃',help:'Tap, click or press Space to jump. Double jump works. Grab coins and dodge the crates.',rate:.12,cap:40,c1:'#0b0e1e',c2:'#ff7a1a',make:dash},
 {id:'rush',n:'Headshot Rush',e:'🎯',help:'30 seconds. Tap the targets: bullseye is a headshot (+3), outer ring +1, gold target +5. Keep hitting to build a combo.',rate:.25,cap:40,c1:'#34205f',c2:'#ff4d6d',make:rush},
 {id:'pong',n:'Pong Rush',e:'🏓',help:'Move the mouse, finger or W / S to move your paddle. Return the ball, score on the bot. 3 lives.',rate:.3,cap:40,c1:'#06122b',c2:'#35b0ff',make:pong},
 {id:'stack',n:'Stack Tower',e:'🏗️',help:'Tap, click or press Space to drop the sliding block. Line it up perfectly to keep the tower wide.',rate:1.2,cap:40,c1:'#2a0f5c',c2:'#ffd23f',make:stack},
 {id:'slicer',n:'Loot Slicer',e:'⚔️',help:'Swipe (hold and drag) across loot to slice it. Never slice a 💣. Missing 3 loot items ends the run.',rate:.1,cap:40,c1:'#5a2d12',c2:'#ff7a1a',make:slicer},
 {id:'racer',n:'Lane Racer',e:'🏎️',help:'Steer with mouse, finger or arrow keys. Dodge traffic, grab coins, and survive the speed.',rate:.1,cap:40,c1:'#1c6b3a',c2:'#2a2e45',make:racer},
 {id:'gflip',n:'Gravity Flip',e:'🌀',help:'Tap, click or press Space to flip gravity between floor and ceiling. Dodge spikes and blocks, grab coins.',rate:.15,cap:40,c1:'#12062b',c2:'#c06bff',make:gflip},
 {id:'simon',n:'Pattern Master',e:'🎵',help:'Watch the color and sound pattern, then repeat it by tapping the pads. Each round adds one more step.',rate:.35,cap:40,c1:'#0b0e1e',c2:'#4dff9a',make:simon},
 {id:'jumper',n:'Sky Jumper',e:'⬆️',help:'Steer left and right with the mouse, finger or arrows. You bounce on platforms by yourself. Avoid brown ones, grab springs.',rate:.1,cap:40,c1:'#6ac8ff',c2:'#3ddc84',make:jumper},
 {id:'survivor',n:'Arena Survivor',e:'🧟',help:'WASD or hold and drag to move. You auto-shoot the nearest zombie. Collect green gems to level up.',rate:.05,cap:40,c1:'#16200f',c2:'#7be495',make:survivor}
]);
})();
