/* ISKILEE Player Hub: Daily Drill + Match Journal + Badges.
   Saved on the visitor's device under its OWN key (isk_hub_v1). The streak, points, coins and game scores
   (key isk_v7) are never rewritten here. Points are only added through the normal mission() function. */
(()=>{const I=window.ISK,$=I.$,$$=I.$$,esc=I.esc,S=I.S;
if(!document.body||document.body.dataset.page!=='hub')return;
const HK='isk_hub_v1',blank=()=>({v:1,drill:{},best:0,log:[],goal:50,badges:{}});
let H;try{const r=JSON.parse(localStorage.getItem(HK)||'null');H=Object.assign(blank(),r&&typeof r==='object'?r:{})}catch(_){H=blank()}
if(!H.drill||typeof H.drill!=='object')H.drill={};if(!Array.isArray(H.log))H.log=[];if(!H.badges||typeof H.badges!=='object')H.badges={};
H.log=H.log.filter(x=>x&&typeof x==='object').slice(-300);H.goal=Math.max(1,Math.min(9999,+H.goal||50))|0;
const save=()=>{try{const t=I.today();Object.keys(H.drill).forEach(k=>{if(I.dayDiff(k,t)>60)delete H.drill[k]});localStorage.setItem(HK,JSON.stringify(H))}catch(_){}};
const TODAY=()=>I.today(),dayN=k=>Math.floor(Date.parse(k+'T00:00:00Z')/864e5);
const addDays=(k,n)=>new Date((dayN(k)+n)*864e5).toISOString().slice(0,10);

/* ---------- DAILY DRILL ---------- */
const DR=[
{e:'🎯',t:'Headshot ladder',tag:'Aim',m:10,why:'Smooth crosshair placement wins more duels than raw speed.',s:['Open Training Ground and stand 20 m from a dummy.','Keep the crosshair at head height and tap 10 single bursts. Count headshots.','Repeat at 30 m, then try to beat your first count.'],g:'Match goal: look for 3 duels where your crosshair is already at head height before the fight starts.'},
{e:'🏃',t:'Move while you shoot',tag:'Movement',m:10,why:'A moving target is harder to hit. Strafe with a plan, not at random.',s:['In Training Ground, shoot a dummy while strafing left and right.','Add one crouch or jump after every second burst.','Finish with 3 clean fights against the bot, no standing still.'],g:'Match goal: win one fight using only strafes and one reset behind cover.'},
{e:'🔫',t:'Spray control',tag:'Aim',m:10,why:'Learning how your favourite gun climbs is the fastest way to more kills.',s:['Pick the gun you use most and fire a full magazine at a wall.','Pull down slowly while firing and try to keep the bullets in a tight patch.','Repeat with a second gun you carry often.'],g:'Match goal: take every mid-range fight in short bursts and stop when you need to reload.'},
{e:'🗺️',t:'Landing plan',tag:'Strategy',m:8,why:'Good games start with the first 60 seconds: where you land and what you do next.',s:['Choose 2 landing spots for today: one busy, one quiet.','Write down the nearest loot house and the safest way out of each spot.','Land at each spot once and note how many enemies came.'],g:'Match goal: land at a spot you planned and get a full kit before the first circle.'},
{e:'🛡️',t:'Cover and peek',tag:'Defence',m:8,why:'Peeking from the same place twice is how you get sniped.',s:['In a custom or normal match, take a fight from behind a wall.','Peek from a different side each time (left, right, top).','After each fight, move to new cover before you heal.'],g:'Match goal: heal only when you are fully behind cover. Count how many times you did that.'},
{e:'🎧',t:'Callout practice',tag:'Team',m:8,why:'A clear callout is worth more than a fancy kill.',s:['Use the 4 callout words today: enemy, direction, distance, number (e.g. "Two, north, 60 m").','Say each one out loud in a match, even in solo.','Ask a friend in squad to repeat it back.'],g:'Match goal: give 5 clear callouts in one squad match.'},
{e:'💊',t:'Heal discipline',tag:'Survival',m:8,why:'Healing at the wrong moment loses more fights than bad aim.',s:['Only use medkits and gloo walls after you have broken line of sight.','Practice a gloo wall in Training Ground until it is instant.','Check your health after every fight before you loot.'],g:'Match goal: never start a fight below half health unless you had no choice.'},
{e:'🌀',t:'Zone awareness',tag:'Strategy',m:8,why:'Being early to the safe zone gives you the better position.',s:['At the start of each circle, look at the map and pick a side to move.','Move before the zone is close, not after.','Take a high or covered position near the edge.'],g:'Match goal: reach the final 10 without taking zone damage.'},
{e:'🔁',t:'Quick swap drill',tag:'Aim',m:8,why:'Swapping weapons fast turns a bad fight around.',s:['Equip a shotgun and a rifle in Training Ground.','Shoot 5 bursts with the rifle, swap, then 2 shots with the shotgun.','Do it 5 times without looking at your inventory.'],g:'Match goal: use a weapon swap in a close fight at least once.'},
{e:'👀',t:'Listen first',tag:'Awareness',m:6,why:'Footsteps and shots tell you where the enemy is before you see them.',s:['Play one match with headphones and no music.','When you hear footsteps, stop and look in that direction first.','Count how many fights you saw coming.'],g:'Match goal: avoid at least one fight by hearing it first.'},
{e:'📈',t:'Review one loss',tag:'Review',m:10,why:'One honest review beats ten blind matches.',s:['Watch your last lost fight from a replay or recording.','Find the exact moment the fight went wrong (position, heal, or aim).','Write one rule for tomorrow in the Match Journal note.'],g:'Match goal: apply your one rule in the next 3 matches.'},
{e:'🚗',t:'Vehicle safety',tag:'Strategy',m:6,why:'Cars are fast but loud and easy to hit.',s:['Use a vehicle only to cross open ground or beat the zone.','Stop behind cover, never in the open, and get out before you are hit.','Check the map before you start driving.'],g:'Match goal: use a vehicle once and get out with full health.'},
{e:'🤝',t:'Trade kills',tag:'Team',m:8,why:'If your teammate is hit, a quick trade kill keeps the squad alive.',s:['Stay within 20 m of your squad when you rotate.','When a teammate takes a fight, push the same enemy at once.','Revive after the area is clear, not before.'],g:'Match goal: get one trade kill or one safe revive.'},
{e:'🧠',t:'Pre-fight checklist',tag:'Awareness',m:6,why:'The same 3 questions before every fight keep you calm.',s:['Ask: Where is my cover? Where is my teammate? What is my escape?','Say them silently before each fight today.','After the match, note how many fights you took without answering them.'],g:'Match goal: take fewer coin-flip fights and more planned fights.'},
{e:'🔭',t:'Scope and sniper',tag:'Aim',m:10,why:'Long range rewards patience and a steady hand.',s:['Practice tracking a moving dummy with a scope for 2 minutes.','Fire only when the crosshair is steady on the target.','Hold your breath equivalent: stop moving your thumb before you shoot.'],g:'Match goal: take only long shots when you have cover behind you.'},
{e:'🔋',t:'Settings check',tag:'Setup',m:8,why:'Comfortable controls help every match. Test one change at a time.',s:['Open the Sensitivity tool on this site and set the starting numbers.','Test them in Training Ground for 5 minutes.','Change only one value, test again, and keep the better one.'],g:'Match goal: play one match without changing any settings mid-game.'},
{e:'🏁',t:'Final circle plan',tag:'Strategy',m:8,why:'Most wins are decided in the last three circles.',s:['Decide before the final 10 where you want to hold.','Keep your throwables for the last circle.','Do not chase kills outside your position.'],g:'Match goal: reach top 3 and tell your plan to your squad.'},
{e:'🕹️',t:'Crouch peek',tag:'Movement',m:8,why:'Small movements make you a smaller target.',s:['Peek around cover while crouched, then stand and fire.','Do 10 peeks against a bot.','Look for the shortest exposure possible.'],g:'Match goal: use at least 3 crouch peeks in real fights.'},
{e:'🧹',t:'Loot speed',tag:'Efficiency',m:6,why:'Fast looting means fewer open-ground seconds.',s:['Loot a house and time yourself (aim under 25 seconds).','Prefer armor, heal, then a second weapon.','Leave extra items you will not use.'],g:'Match goal: loot, heal and move in under a minute after landing.'},
{e:'🙏',t:'Calm streak',tag:'Mindset',m:6,why:'Good players lose fights too. The next fight is what matters.',s:['After a lost fight, take one slow breath before you queue again.','Write one thing you did well.','Take a 5 minute break after 3 matches in a row.'],g:'Match goal: no rage quit today. Finish every match you start.'}];
const TIPS=['Water and a short break every hour keep your reaction time sharp.','Use the Training Ground before ranked, not instead of it.','One new habit a week beats ten new settings in a day.','Call out the enemy count first, then the direction.','Do not peek the same corner twice in a row.','Keep one grenade for the final circle.','If your ping spikes, switch from mobile data to Wi-Fi (or the reverse) before the match.','Close background apps for a steadier frame rate.','Take a screenshot of a great fight and share it with me on Discord.','Ask a friend to watch one match and tell you one thing to fix.'];

const dayIdx=()=>dayN(TODAY()),drill=()=>DR[dayIdx()%DR.length],tip=()=>TIPS[(dayIdx()*3)%TIPS.length];
const dstate=()=>{const a=H.drill[TODAY()];return Array.isArray(a)&&a.length===3?a:[0,0,0]};
const dDone=k=>{const a=H.drill[k];return Array.isArray(a)&&a.length===3&&a.every(Boolean)};
function dStreak(){let k=TODAY(),n=0;if(!dDone(k))k=addDays(k,-1);while(dDone(k)){n++;k=addDays(k,-1)}return n}
function renderDrill(){const d=drill(),st=dstate(),done=st.every(Boolean),n=dStreak();
 $('#dTitle').textContent=d.e+' '+d.t;$('#dMeta').innerHTML=`<span class="pill">${esc(d.tag)}</span> <span class="note">${d.m} minutes</span>`;$('#dWhy').textContent=d.why;
 $('#dSteps').innerHTML=d.s.map((x,i)=>`<li><label class="chk"><input type="checkbox" data-i="${i}"${st[i]?' checked':''}><span>${esc(x)}</span></label></li>`).join('');
 $('#dGoal').textContent=d.g;$('#dTip').textContent='💡 '+tip();
 $('#dStreak').textContent=n;$('#dBest').textContent=Math.max(H.best,n);
 let row='';for(let i=13;i>=0;i--){const k=addDays(TODAY(),-i);row+=`<i class="${dDone(k)?'on':''}${i===0?' now':''}" title="${k}"></i>`}$('#dDots').innerHTML=row;
 $('#dState').textContent=done?'✅ Drill complete. A new one unlocks tomorrow at midnight IST.':`${st.filter(Boolean).length}/3 steps done`;
}
$('#dSteps').addEventListener('change',e=>{const c=e.target.closest('input[type=checkbox]');if(!c)return;const a=dstate().slice();a[+c.dataset.i]=c.checked?1:0;const was=dDone(TODAY());H.drill[TODAY()]=a;
 if(!was&&a.every(Boolean)){H.best=Math.max(H.best,dStreak());I.mission('drill',15,'daily drill done');I.toast('Drill complete! +15 points')}save();renderDrill();badges(true)});

/* ---------- MATCH JOURNAL ---------- */
const MODES=['BR Ranked','BR Casual','CS Ranked','CS Casual','Custom room','Lone Wolf'];
const sum=(a,f)=>a.reduce((t,x)=>t+f(x),0);
function stats(L){const n=L.length,w=L.filter(x=>x.p===1).length,k=sum(L,x=>x.k),dm=L.filter(x=>x.dm>0);
 return{n,w,k,kd:n-w>0?k/(n-w):k,avgK:n?k/n:0,avgP:n?sum(L,x=>x.p)/n:0,top10:n?L.filter(x=>x.p<=10).length/n*100:0,best:n?Math.max(...L.map(x=>x.k)):0,avgD:dm.length?Math.round(sum(dm,x=>x.dm)/dm.length):0}}
const weekStart=()=>{const t=TODAY(),dow=(new Date(dayN(t)*864e5).getUTCDay()+6)%7;return addDays(t,-dow)};
function spark(L){const a=L.slice(-15).map(x=>x.k);if(a.length<2)return'<p class="note">Log 2 or more matches to see your kills chart.</p>';
 const W=300,Hh=80,mx=Math.max(3,...a),bw=W/a.length;
 return`<svg viewBox="0 0 ${W} ${Hh+14}" role="img" aria-label="Kills in your last ${a.length} matches" style="width:100%;height:auto">${a.map((v,i)=>{const h=Math.max(2,v/mx*Hh);return`<rect x="${i*bw+2}" y="${Hh-h}" width="${bw-4}" height="${h}" rx="3" fill="${L.slice(-15)[i].p===1?'#ffd23f':'#35b0ff'}"/><text x="${i*bw+bw/2}" y="${Hh+11}" font-size="9" text-anchor="middle" fill="#a9aecd">${v}</text>`}).join('')}</svg>`}
function renderJ(){const L=H.log,s=stats(L),ws=weekStart(),wk=sum(L.filter(x=>x.d>=ws),x=>x.k),pc=Math.min(100,wk/H.goal*100);
 $('#jStats').innerHTML=[['Matches',s.n],['Booyahs',s.w],['K/D',s.kd.toFixed(2)],['Avg kills',s.avgK.toFixed(1)],['Avg place','#'+(s.n?s.avgP.toFixed(1):'-')],['Top 10 rate',s.top10.toFixed(0)+'%'],['Best kills',s.best],['Avg damage',s.avgD||'-']].map(x=>`<div class="stat"><span class="lab">${x[0]}</span><b>${x[1]}</b></div>`).join('');
 $('#jSpark').innerHTML=spark(L);
 $('#jGoalBar').style.width=pc+'%';$('#jGoalTxt').textContent=`${wk} / ${H.goal} kills this week (Mon to Sun)`+(pc>=100?' 🎉 Goal reached!':'');
 const rec=L.slice(-15).reverse();
 $('#jList').innerHTML=rec.length?rec.map(x=>`<li><span class="jp ${x.p===1?'win':''}">${x.p===1?'👑':'#'+x.p}</span><span class="jm"><b>${esc(x.m)}</b> · ${x.k} kills${x.dm?' · '+x.dm+' dmg':''}<small>${esc(x.d)}${x.n?' · '+esc(x.n):''}</small></span><button type="button" class="jx" data-id="${x.id}" aria-label="Delete this match">✕</button></li>`).join(''):'<li class="note">No matches yet. Add your first one above. It stays on this device.</li>'}
$('#jForm').onsubmit=e=>{e.preventDefault();const f=e.target,k=Math.max(0,Math.min(99,Math.floor(+f.k.value)||0)),p=Math.max(1,Math.min(50,Math.floor(+f.p.value)||0)),dm=Math.max(0,Math.min(20000,Math.floor(+f.dm.value)||0));
 if(!f.p.value||!p){$('#jMsg').className='msg err';$('#jMsg').textContent='Enter your placement (1 to 50). 1 is a Booyah.';return}
 H.log.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),d:TODAY(),m:MODES.includes(f.m.value)?f.m.value:MODES[0],k,p,dm,n:f.n.value.trim().slice(0,80)});if(H.log.length>300)H.log.shift();save();
 const first=I.mission('journal',5,'match logged');f.k.value='';f.p.value='';f.dm.value='';f.n.value='';$('#jMsg').className='msg ok';$('#jMsg').textContent=p===1?'👑 BOOYAH saved!':'Saved'+(first?' (+5 points)':'');renderJ();badges(true)};
$('#jList').onclick=e=>{const b=e.target.closest('.jx');if(!b)return;H.log=H.log.filter(x=>x.id!==b.dataset.id);save();renderJ();badges()};
$('#jGoalSet').onclick=()=>{const v=Math.floor(+$('#jGoal').value);if(v>=1&&v<=9999){H.goal=v;save();renderJ();I.toast('Weekly goal set to '+v+' kills')}else I.toast('Enter a goal from 1 to 9999')};$('#jGoal').value=H.goal;
$('#jExport').onclick=()=>{try{const b=new Blob([JSON.stringify({site:'iskilee',hub:H},null,1)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='iskilee-hub-backup.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);I.toast('Backup downloaded')}catch(_){I.toast('Could not create the backup')}};
$('#jImport').onchange=async e=>{const x=e.target.files&&e.target.files[0];e.target.value='';if(!x||x.size>2e6)return I.toast('Choose a backup file under 2 MB');try{const j=JSON.parse(await x.text()),h=j&&j.hub;if(!h||!Array.isArray(h.log))throw 0;
 const ids=new Set(H.log.map(l=>l.id));h.log.forEach(l=>{if(l&&typeof l.id==='string'&&!ids.has(l.id)&&Number.isFinite(+l.k)&&Number.isFinite(+l.p)){H.log.push({id:l.id.slice(0,20),d:/^\d{4}-\d\d-\d\d$/.test(l.d)?l.d:TODAY(),m:MODES.includes(l.m)?l.m:MODES[0],k:Math.max(0,Math.min(99,+l.k|0)),p:Math.max(1,Math.min(50,+l.p|0)),dm:Math.max(0,Math.min(20000,+l.dm|0||0)),n:String(l.n||'').slice(0,80)})}});
 H.log.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);H.log=H.log.slice(-300);save();renderJ();badges(true);I.toast('Backup merged')}catch(_){I.toast('That file is not an ISKILEE backup')}};
$('#jClear').onclick=()=>{if(confirm('Delete your whole match journal on this device?')){H.log=[];save();renderJ();badges()}};

/* ---------- BADGES ---------- */
const GM=()=>Object.keys(S.g||{}).filter(k=>S.g[k]>0).length;
const BD=[
['first','📓','First match logged','Add one match to your journal.',()=>H.log.length>=1],
['ten','🔟','10 matches logged','Log 10 matches.',()=>H.log.length>=10],
['fifty','📚','50 matches logged','Log 50 matches.',()=>H.log.length>=50],
['booyah','👑','First Booyah','Log a match with placement 1.',()=>H.log.some(x=>x.p===1)],
['top10','🏅','Top 10 x5','Finish top 10 in five logged matches.',()=>H.log.filter(x=>x.p<=10).length>=5],
['c100','💥','100 kills','Log 100 kills in total.',()=>sum(H.log,x=>x.k)>=100],
['k10','🔥','10 kill game','Log one match with 10 or more kills.',()=>H.log.some(x=>x.k>=10)],
['d3','🎯','3 day drill streak','Finish the daily drill 3 days in a row.',()=>Math.max(H.best,dStreak())>=3],
['d7','🧗','7 day drill streak','Finish the daily drill 7 days in a row.',()=>Math.max(H.best,dStreak())>=7],
['site7','⚡','7 day site streak','Reach a 7 day streak in the Daily Zone.',()=>S.best>=7],
['games5','🎮','5 games tried','Score in 5 different games.',()=>GM()>=5],
['coins','🪙','100 coins','Earn 100 Iskilee coins.',()=>S.coins>=100],
['gold','🥇','Gold rank','Reach Gold rank (700 points).',()=>S.pts>=700]];
function badges(announce){let nu=0;BD.forEach(b=>{let ok=false;try{ok=!!b[4]()}catch(_){}if(ok&&!H.badges[b[0]]){H.badges[b[0]]=I.today();nu++;if(announce)I.toast('🏅 Badge unlocked: '+b[2])}});if(nu)save();
 const got=BD.filter(b=>H.badges[b[0]]).length;$('#bCount').textContent=got+' / '+BD.length+' unlocked';
 $('#bGrid').innerHTML=BD.map(b=>{const on=!!H.badges[b[0]];return`<div class="badge ${on?'on':''}"><span class="be">${on?b[1]:'🔒'}</span><b>${esc(b[2])}</b><small>${esc(b[3])}</small></div>`}).join('')}

/* ---------- tabs + boot ---------- */
const tabs=t=>{$$('#hTabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));['drill','journal','badges'].forEach(x=>$('#h-'+x).hidden=x!==t);try{history.replaceState(null,'','#'+t)}catch(_){}};
$('#hTabs').onclick=e=>{const b=e.target.closest('button');if(b)tabs(b.dataset.t)};
const h0=(location.hash||'').slice(1);
renderDrill();renderJ();badges(false);tabs(['drill','journal','badges'].includes(h0)?h0:'drill');
window.addEventListener('isk:update',()=>badges(true));
})();
