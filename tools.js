(()=>{
const I=window.ISK,$=I.$,$$=I.$$,esc=I.esc;
/* ---- tabs ---- */
const tabs=$$('.tabs button');
function open(t){if(!$('#t-'+t))t='name';tabs.forEach(b=>b.classList.toggle('on',b.dataset.t===t));$$('.tool').forEach(s=>s.hidden=s.id!=='t-'+t);if(location.hash!=='#'+t)history.replaceState(null,'','#'+t)}
tabs.forEach(b=>b.onclick=()=>open(b.dataset.t));open(location.hash.slice(1)||'name');addEventListener('hashchange',()=>open(location.hash.slice(1)));
const copy=t=>navigator.clipboard?navigator.clipboard.writeText(t).then(()=>I.toast('Copied: '+t),()=>I.toast('Copy failed')):I.toast('Copy not supported');

/* ---- stylish name maker ---- */
const U='ABCDEFGHIJKLMNOPQRSTUVWXYZ',L='abcdefghijklmnopqrstuvwxyz',D='0123456789';
const block=(up,lo,dg,ex)=>s=>[...s].map(c=>{let i=U.indexOf(c);if(i>=0&&up!=null)return(ex&&ex[c])||String.fromCodePoint(up+i);i=L.indexOf(c);if(i>=0&&lo!=null)return String.fromCodePoint(lo+i);i=D.indexOf(c);if(i>=0&&dg!=null)return String.fromCodePoint(dg+i);return c}).join('');
const bold=block(0x1D400,0x1D41A,0x1D7CE),sans=block(0x1D5D4,0x1D5EE,0x1D7EC),script=block(0x1D4D0,0x1D4EA),fraktur=block(0x1D56C,0x1D586),mono=block(0x1D670,0x1D68A,0x1D7F6),
 dbl=block(0x1D538,0x1D552,0x1D7D8,{C:'ℂ',H:'ℍ',N:'ℕ',P:'ℙ',Q:'ℚ',R:'ℝ',Z:'ℤ'});
const circ=s=>[...s].map(c=>{let i=U.indexOf(c);if(i>=0)return String.fromCodePoint(0x24B6+i);i=L.indexOf(c);if(i>=0)return String.fromCodePoint(0x24D0+i);i=D.indexOf(c);if(i>=0)return i===0?'⓪':String.fromCodePoint(0x2460+i-1);return c}).join('');
const SC={a:'ᴀ',b:'ʙ',c:'ᴄ',d:'ᴅ',e:'ᴇ',f:'ꜰ',g:'ɢ',h:'ʜ',i:'ɪ',j:'ᴊ',k:'ᴋ',l:'ʟ',m:'ᴍ',n:'ɴ',o:'ᴏ',p:'ᴘ',q:'ǫ',r:'ʀ',s:'ꜱ',t:'ᴛ',u:'ᴜ',v:'ᴠ',w:'ᴡ',x:'x',y:'ʏ',z:'ᴢ'};
const small=s=>[...s.toLowerCase()].map(c=>SC[c]||c).join('');
const STYLES=[['Bold',bold],['Sans bold',sans],['Script bold',script],['Gothic bold',fraktur],['Double line',dbl],['Typewriter',mono],['Circled',circ],['Small caps',small],
 ['Royal',s=>'꧁'+bold(s)+'꧂'],['Fancy',s=>'༺'+script(s)+'༻'],['Boxed',s=>'【'+sans(s)+'】'],['Star',s=>'★彡'+bold(s)+'彡★'],['Tsu',s=>'ツ '+bold(s)],['Dots',s=>'•°'+script(s)+'°•'],['Brackets',s=>'『'+bold(s)+'』'],['Bolt',s=>'⚡'+bold(s)+'⚡'],['Sparkle',s=>'✧'+fraktur(s)+'✧'],['Corner',s=>'「'+small(s)+'」'],['Plain tag',s=>s.toUpperCase()+' ツ']];
const fw=block(0xFF21,0xFF41,0xFF10),nc=s=>block(0x1F150,null,null)(s.toUpperCase()),sq=s=>block(0x1F130,null,null)(s.toUpperCase()),ns=s=>block(0x1F170,null,null)(s.toUpperCase()),cmb=ch=>s=>[...s].map(c=>c===' '?c:c+ch).join('');
STYLES.push(['Wide',fw],['Dark circles',nc],['Squares',sq],['Dark squares',ns],['Strike',cmb('\u0336')],['Underline',cmb('\u0332')],['Slash',cmb('\u0338')]);
const FN=[bold,sans,script,fraktur,dbl,mono,small,fw,nc,sq],DEC=[['꧁','꧂'],['༺','༻'],['【','】'],['★彡','彡★'],['ツ ',''],['•°','°•'],['『','』'],['⚡','⚡'],['✧','✧'],['「','」'],['🔥 ',' 🔥'],['👑 ',' 👑'],['☠ ',' ☠'],['♛ ',' ♛'],['✦ ',' ✦'],['☆ ',' ☆'],['♡ ',' ♡'],['⟦','⟧'],['《','》'],['✿ ',' ✿'],['❖ ',' ❖'],['⚔ ',' ⚔'],['🎯 ',' 🎯'],['💀 ',' 💀'],['▄︻デ',' ══━一'],['〄 ',' 〄'],['★ ',' ★'],['❥ ',''],['✪ ',' ✪'],['⫷','⫸'],['░▒▓','▓▒░'],['◥█▛ ',' ▜█◤']];
DEC.forEach((d,i)=>STYLES.push(['Design '+(i+1),s=>d[0]+FN[i%FN.length](s)+d[1]]));
const nmIn=$('#nmIn'),nmOut=$('#nmOut');
function names(){const v=nmIn.value.trim()||'ISKILEE';nmOut.innerHTML=STYLES.map((s,i)=>{const t=s[1](v);return`<button type="button" data-i="${i}">${esc(t)}<small>${s[0]} · tap to copy</small></button>`}).join('')}
nmIn.oninput=names;names();
nmOut.onclick=e=>{const b=e.target.closest('button');if(!b)return;copy(STYLES[b.dataset.i][1](nmIn.value.trim()||'ISKILEE'))};

/* ---- sensitivity starter (a starting point, not a guarantee) ---- */
const BASE={rush:[85,82,78,72,52],bal:[75,72,68,62,45],snip:[66,62,58,54,38]},NAME=['General','Red Dot','2x Scope','4x Scope','Sniper / AWM scope'],HINT=['Camera turn speed without a scope','Close-range aim with the basic sight','Mid-range scope','Long-range scope','Slowest, for precise shots'];
const clamp=v=>Math.max(5,Math.min(100,Math.round(v)));
function sens(){const b=BASE[$('#sStyle').value],dev={low:4,mid:0,high:-4}[$('#sDev').value],fing={2:4,3:0,4:-3}[$('#sFing').value];
 $('#sOut').innerHTML=b.map((v,i)=>`<div class="stat"><b>${clamp(v+dev+fing)}</b><span>${NAME[i]}<br>${HINT[i]}</span></div>`).join('')+'<div class="stat" style="grid-column:1/-1"><span>Test these on a dummy in Training Ground. If you overshoot targets, lower the number by 3 to 5. If you cannot turn fast enough, raise it by 3 to 5. Change one slider at a time.</span></div>'}
['sDev','sFing','sStyle'].forEach(id=>$('#'+id).onchange=sens);sens();

/* ---- K/D, win rate, headshot rate ---- */
function stats(){const M=+$('#kM').value,W=+$('#kW').value,K=+$('#kK').value,H=+$('#kH').value,T=+$('#kT').value/100,o=$('#kOut');
 if(!(M>0)||W<0||K<0||H<0){o.innerHTML='<div class="stat"><span>Enter your matches, wins and kills.</span></div>';return}
 if(W>M||H>K){o.innerHTML='<div class="stat"><span>Wins cannot be more than matches, and headshots cannot be more than kills.</span></div>';return}
 const wr=W/M,deaths=M-W,kd=deaths>0?K/deaths:null,hs=K>0?H/K:0;
 let need;if(T>=1||T<=0)need='—';else if(wr>=T)need='Already there';else need=Math.ceil((T*M-W)/(1-T))+' wins in a row';
 const box=(v,l)=>`<div class="stat"><b>${v}</b><span>${l}</span></div>`;
 o.innerHTML=box((wr*100).toFixed(1)+'%','Win rate')+box(kd===null?'—':kd.toFixed(2),'K/D ratio')+box((hs*100).toFixed(1)+'%','Headshot rate')+box((K/M).toFixed(2),'Kills per match')+box(need,'To reach '+(T*100||0)+'% win rate')}
['kM','kW','kK','kH','kT'].forEach(id=>$('#'+id).oninput=stats);stats();
})();
