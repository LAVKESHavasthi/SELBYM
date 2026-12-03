/* ISKILEE static site builder. No packages needed, only Node.js.
   Run from the main folder:   node build.js
   It writes every .html page, sitemap.xml, robots.txt and manifest from the text in this folder.
   Social links come from config.js, so you edit those in one place. */
const fs=require('fs'),path=require('path');
const ROOT=__dirname;
const SITE={
 url:'https://selbyme.netlify.app',      /* change if you move to your own domain */
 name:'ISKILEE',
 adClient:'ca-pub-8838270852737476',
 gaId:'G-NWTHSXPJ6J',
 bing:'047A32DB3F581739008840E04322881C',
 googleVerify:'',                         /* paste only the content="..." value from Search Console */
 email:'dropgoody@gmail.com',
 updated:'3 December 2026',
 today:'2026-12-03'
};
const posts=require('./posts.js');
const load=f=>{const w={};new Function('window',fs.readFileSync(path.join(ROOT,f),'utf8'))(w);return w};
const CFG=load('config.js').CFG,ICON=load('icons.js').ICON,KEY=load('icons.js').KEY;
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const ad=k=>`<div class="ad" data-k="${k}"></div>`;
const NAV=[['index.html','Home','home'],['daily.html','Daily Zone','daily'],['hub.html','Hub','hub'],['blog.html','Blog','blog'],['tools.html','Tools','tools'],['challenge.html','Challenge','challenge'],['spin.html','Spin','spin'],['games.html','Games','games'],['gallery.html','Gallery','gallery'],['store.html','Store','store']];
const fmtDate=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});

function layout(o){
 const p=o.abs?'/':'',url=SITE.url+(o.file==='index.html'?'/':'/'+o.file),page=o.page;
 const og=o.og||'iskilee.png',ogUrl=SITE.url+'/'+og;
 const nav=NAV.map(n=>`<a href="${p}${n[0]}"${n[2]===page?' class="on" aria-current="page"':''}>${n[1]}</a>`).join('');
 const social=CFG.social.map(s=>{const k=KEY[String(s.n).toLowerCase()];return k?`<a class="fi" style="--c:${k[1]}" aria-label="${e(s.n)}" title="${e(s.n)}" href="${e(s.u)}" target="_blank" rel="noopener">${ICON[k[0]]}</a>`:''}).join('');
 const lnk=(f,t)=>`<a href="${p}${f}">${t}</a>`;
 const scripts=['icons.js','app.js'].concat(o.scripts||[]).map(s=>`<script src="${p}${s}"></script>`).join('\n');
 return `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(o.title)}</title>
<meta name="description" content="${e(o.desc)}">
<meta name="robots" content="${o.noindex?'noindex, follow':'index, follow, max-image-preview:large'}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${o.article?'article':'website'}"><meta property="og:site_name" content="${SITE.name}"><meta property="og:title" content="${e(o.title)}"><meta property="og:description" content="${e(o.desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${ogUrl}">
<meta name="twitter:card" content="summary"><meta name="twitter:title" content="${e(o.title)}"><meta name="twitter:description" content="${e(o.desc)}">
<meta name="google-adsense-account" content="${SITE.adClient}">
<meta name="theme-color" content="#0d1020">
<meta name="msvalidate.01" content="${SITE.bing}">
${SITE.googleVerify?`<meta name="google-site-verification" content="${SITE.googleVerify}">`:'<!-- Google Search Console: set googleVerify in build.js and run the build again -->'}
<link rel="icon" href="${p}iskilee.png"><link rel="apple-touch-icon" href="${p}icon-192.png">
<link rel="manifest" href="${p}manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bungee&family=Rubik:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${p}style.css">
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.gaId}');</script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adClient}" crossorigin="anonymous"></script>
<script src="${p}config.js"></script>
${o.schema?`<script type="application/ld+json">${JSON.stringify(o.schema)}</script>`:''}
</head>
<body data-page="${page}"${o.slug?` data-slug="${o.slug}"`:''} data-root="${p}">
<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="logo" href="${p}index.html"><img src="${p}iskilee.png" alt="" width="44" height="44">ISKILEE</a><nav aria-label="Main">${nav}</nav><a class="chip2" id="streakChip" href="${p}daily.html" title="Your daily streak"><span class="fire">🔥</span><b id="chipN">0</b><i id="chipDot" hidden></i></a></header>
<div class="livebar" id="livebar"><span class="dot"></span><span id="lbTxt">Daily Free Fire live at 9:00 PM IST</span><b id="lbCount"></b><a class="lbBtn" id="lbBtn" data-mission="live" href="https://youtube.com/@iskilee" target="_blank" rel="noopener">Watch on YouTube</a></div>
<div class="annc" id="annc" hidden></div>
${ad('top')}
<div class="shell"><aside class="rail">${ad('rail')}${ad('rail')}</aside><main id="main">
${o.body}
</main><aside class="rail">${ad('rail')}${ad('rail')}</aside></div>
<footer><div class="fgrid"><div><b class="flogo">ISKILEE</b><p>Free Fire gaming, daily live streams, guides and tools. Join the squad.</p><div class="links">${social}</div></div>
<div><h4>Explore</h4>${lnk('daily.html','Daily Zone')}${lnk('blog.html','Blog')}${lnk('hub.html','Player Hub')}${lnk('games.html','Games')}${lnk('tools.html','Gaming tools')}${lnk('challenge.html','Challenge')}${lnk('store.html','Store')}</div>
<div><h4>Company</h4>${lnk('about.html','About')}${lnk('contact.html','Contact')}${lnk('privacy.html','Privacy Policy')}${lnk('terms.html','Terms and Disclaimer')}</div></div>
<div class="legal">© ${SITE.today.slice(0,4)} ISKILEE. Independent fan website, not affiliated with Garena. Free Fire is a trademark of its owner. Some store links are affiliate links.</div></footer>
<div class="anchor" id="anchorAd"><button type="button" aria-label="Close ad">Close</button>${ad('anchor')}</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
${scripts}
</body></html>`;
}
const write=(f,c)=>{const fp=path.join(ROOT,f);fs.mkdirSync(path.dirname(fp),{recursive:true});fs.writeFileSync(fp,c)};
const head=(t,s)=>`<section class="phead"><h1>${t}</h1>${s?`<p class="lead">${s}</p>`:''}</section>`;
const pcard=(po,p)=>`<a class="card post" href="${p}blog-${po.slug}.html"><span class="pe">${po.emoji}</span><span class="pill">${po.tag}</span><b>${e(po.title)}</b><span class="pd">${e(po.desc)}</span><span class="pm">${po.mins} min read</span></a>`;
const pages=[];

/* ---------- HOME ---------- */
pages.push({file:'index.html',page:'home',title:'ISKILEE | Free Fire live streams, guides, tools and daily rewards',desc:'ISKILEE: daily Free Fire live streams, gaming guides, free tools, a daily streak with quiz and challenges to play with me.',
schema:{'@context':'https://schema.org','@type':'WebSite',name:'ISKILEE',url:SITE.url+'/'},
body:`<section class="hero"><div><h1>ISKILEE</h1><p class="lead">Free Fire live every day, guides that help you win more and a daily zone with a streak, quiz and rewards. Join the squad.</p><div class="btns"><a class="btn" href="daily.html">Open Daily Zone</a><a class="btn alt" href="challenge.html">Apply for the challenge</a><a class="btn yt" data-mission="live" href="https://youtube.com/@iskilee" target="_blank" rel="noopener">Watch on YouTube</a></div></div><div class="avatar"><img src="iskilee.png" alt="ISKILEE cartoon avatar with a hat and goggles" width="512" height="512"><span class="tag t1">Gaming</span><span class="tag t2">Challenges</span><span class="tag t3">Giveaways</span></div></section>
<div class="ticker" aria-hidden="true"><div class="tk"><span>🔴 Live daily 9 PM IST 🔥 Keep your streak 📝 New guides 🎁 Daily codes 🎡 Spin the wheel </span><span>🔴 Live daily 9 PM IST 🔥 Keep your streak 📝 New guides 🎁 Daily codes 🎡 Spin the wheel </span><span>🔴 Live daily 9 PM IST 🔥 Keep your streak 📝 New guides 🎁 Daily codes 🎡 Spin the wheel </span><span>🔴 Live daily 9 PM IST 🔥 Keep your streak 📝 New guides 🎁 Daily codes 🎡 Spin the wheel </span></div></div>
<section><h2>Today on ISKILEE</h2><div class="grid three">
<a class="card today" href="daily.html#checkin"><span class="em">🔥</span><b>Daily check-in</b><span id="hStreak">Check in every day to build a streak and earn points.</span></a>
<a class="card today" href="daily.html#quiz"><span class="em">🧠</span><b>Question of the day</b><span>One new Free Fire question every day. Answer it for bonus points.</span></a>
<a class="card today" href="daily.html#codes"><span class="em">🎁</span><b>Codes and room details</b><span>Today's checked codes and custom room info appear here before the stream.</span></a></div></section>
${ad('inline')}
<section><h2>Latest guides</h2><div class="grid three">${posts.slice(0,3).map(x=>pcard(x,'')).join('')}</div><p class="more"><a class="btn alt" href="blog.html">All guides</a></p></section>
<section><h2>Free gaming tools</h2><div class="grid three">
<a class="card" href="tools.html#name"><span class="em">✨</span><b>Stylish name maker</b><span>Turn your name into cool styles and copy it in one tap.</span></a>
<a class="card" href="tools.html#sens"><span class="em">⚙️</span><b>Sensitivity starter</b><span>Get a starting set of numbers for your phone and play style.</span></a>
<a class="card" href="tools.html#stats"><span class="em">📊</span><b>K/D and win rate</b><span>Check your stats and see how many wins you need for a target.</span></a></div></section>
${ad('inline')}
<section><h2>Find me everywhere</h2><div class="grid" id="social"></div></section>
<section><h2>What happens on the channel</h2><ol class="journey" id="journey"></ol></section>
<section><h2>Explore the site</h2><div class="grid" id="pages"></div></section>`});

/* ---------- DAILY ---------- */
pages.push({file:'daily.html',page:'daily',title:'Daily Zone | Streak, quiz, codes and live alerts | ISKILEE',desc:'Your daily ISKILEE zone: check in to build a streak, answer the question of the day, see checked codes and room details, and get live stream alerts.',scripts:['quiz-data.js','daily.js'],
body:`${head('Daily Zone','Come back every day: finish all the missions first, then check in to keep your streak and climb the ranks. Everything is saved on your own device.')}
<section class="two" id="checkin"><div class="panel"><div class="sline"><div><span class="lab">Current streak</span><div class="big"><span id="sNum">0</span><small> days</small></div></div><div><span class="lab">Best</span><div class="mid" id="bNum">0</div></div><div><span class="lab">Points</span><div class="mid" id="pNum">0</div></div></div>
<div class="rank"><b id="rName">Rookie</b><div class="bar"><i id="rBar"></i></div><span class="note" id="rNext"></span></div>
<div class="week" id="week" aria-label="Your 7 day streak"></div>
<div class="btns"><button class="btn" id="btnCheck" type="button">Check in for today</button><button class="btn alt" id="btnProf" type="button">👤 Profile</button></div><div class="msg" id="ciMsg" role="status"></div>
<div class="share"><span class="note">Share your streak:</span><a class="btn alt sm" id="shWa" target="_blank" rel="noopener">WhatsApp</a><a class="btn alt sm" id="shTg" target="_blank" rel="noopener">Telegram</a><button class="btn alt sm" id="shCp" type="button">Copy</button></div></div>
<aside class="panel"><h3>Today's missions</h3><ul class="missions" id="missions"></ul><p class="note" id="perk"></p></aside></section>
<section class="panel" id="gift" hidden><h2>🎁 7-day streak gift unlocked!</h2><p>Your secret gift code:</p><div class="codeitem"><div><code id="gCode"></code></div><button class="btn alt sm" id="gCopy" type="button">Copy</button></div><form id="gForm"><p>Apply for your gift: enter your YouTube handle (and your Free Fire UID if you want). Your details reach me on Telegram.</p><label>Your name (optional)<input name="nm" maxlength="40"></label><label>YouTube handle<input name="yt" required maxlength="60" placeholder="@yourchannel"></label><label>Free Fire UID (optional)<input name="uid" maxlength="20" inputmode="numeric" autocomplete="off" placeholder="e.g. 123456789"></label><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn" type="submit">Apply for gift</button></form><div class="msg" id="gMsg" role="status"></div><p class="note" id="gDone" hidden>✅ Application sent. Watch the stream and Telegram for your gift.</p></section>
${ad('inline')}
<section class="two"><div class="panel" id="live"><h3>Stream</h3><p id="lvTxt" class="lead2">Daily Free Fire live from 9:00 PM to 11:30 PM IST.</p><div class="big2" id="lvCount"></div><div id="roomBox" class="room"></div><div class="btns"><a class="btn yt" data-mission="live" href="https://youtube.com/@iskilee" target="_blank" rel="noopener">Watch on YouTube</a><a class="btn alt" href="challenge.html">Apply to play</a></div></div>
<div class="panel" id="codes"><h3>Today's codes</h3><div id="codeList"></div><p class="note">Only codes I checked myself are listed. Codes expire and some work only once per account or in one region. Redeem only on the official Free Fire rewards website and never share your password or OTP. <a href="blog-redeem-codes-safely.html">Read the safety guide</a>.</p></div></section>
<section class="panel" id="quiz"><h2>Question of the day</h2><p class="qtext" id="qText"></p><div class="opts" id="qOpts"></div><div class="msg" id="qRes" role="status"></div></section>
${ad('inline')}
<section class="two"><div class="panel"><h3>Get live alerts</h3><p>Do not miss the stream. Add this site to your home screen and turn on alerts, or join the Telegram channel.</p><div class="btns"><button class="btn" id="btnInstall" type="button" hidden>Add to home screen</button><button class="btn alt" id="btnPush" type="button" hidden>Turn on alerts</button><a class="btn tg" href="https://t.me/iskilee" target="_blank" rel="noopener">Join Telegram</a></div><p class="note" id="alertNote">On Android Chrome: menu, then Add to Home screen. On iPhone Safari: Share, then Add to Home Screen.</p></div>
<div class="panel"><h3>Hall of Fame</h3><ul class="hall" id="hall"></ul><form id="hform"><label>Your name<input name="nm" required maxlength="40"></label><label>YouTube handle<input name="yt" required maxlength="60" placeholder="@yourchannel"></label><label>Free Fire UID (optional)<input name="uid" maxlength="20" inputmode="numeric" autocomplete="off" placeholder="e.g. 123456789"></label><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn" type="submit">Send my streak card</button><div class="msg" id="hMsg" role="status"></div></form></div></section>
<section><h2>Keep going</h2><div class="grid three">${posts.slice(0,3).map(x=>pcard(x,'')).join('')}</div></section>`});

/* ---------- PLAYER HUB ---------- */
pages.push({file:'hub.html',page:'hub',title:'Player Hub | Free Fire daily drill, match journal and badges | ISKILEE',desc:'A free Free Fire player hub: a new training drill every day, a match journal with K/D and win stats, a weekly kills goal and badges to unlock. Saved on your device.',scripts:['hub.js'],
body:`${head('Player Hub','Your Free Fire home base: a new drill every day, a match journal that tracks your progress, and badges to unlock. Everything stays on your device.')}
<div class="tabs" id="hTabs" role="tablist"><button type="button" data-t="drill" class="on">🎯 Daily drill</button><button type="button" data-t="journal">📓 Match journal</button><button type="button" data-t="badges">🏅 Badges</button></div>
<section class="panel" id="h-drill"><div class="sline"><div><span class="lab">Drill streak</span><div class="big"><span id="dStreak">0</span><small> days</small></div></div><div><span class="lab">Best</span><div class="mid" id="dBest">0</div></div></div>
<div class="dots" id="dDots" aria-label="Last 14 days"></div>
<h2 id="dTitle">Today's drill</h2><div id="dMeta"></div><p id="dWhy"></p><ul class="dsteps" id="dSteps"></ul><p class="msg" id="dState" role="status"></p>
<p class="note" id="dGoal"></p><p class="note" id="dTip"></p><p class="note">Finish all 3 steps for +15 points in your Daily Zone (once a day). A new drill appears every day at midnight IST.</p></section>
<section id="h-journal" hidden><div class="panel"><h2>Match journal</h2><form id="jForm"><div class="fields"><label>Mode<select name="m"><option>BR Ranked</option><option>BR Casual</option><option>CS Ranked</option><option>CS Casual</option><option>Custom room</option><option>Lone Wolf</option></select></label>
<label>Placement (1 = Booyah)<input name="p" type="number" min="1" max="50" inputmode="numeric" required></label><label>Kills<input name="k" type="number" min="0" max="99" inputmode="numeric" value="0"></label><label>Damage (optional)<input name="dm" type="number" min="0" max="20000" inputmode="numeric"></label></div>
<label>Note (optional)<input name="n" maxlength="80" placeholder="What went well or wrong?"></label><button class="btn" type="submit">Add match</button><div class="msg" id="jMsg" role="status"></div></form></div>
<div class="panel"><h3>Your numbers</h3><div class="jstats" id="jStats"></div><div id="jSpark"></div></div>
<div class="panel"><h3>Weekly kills goal</h3><div class="bar"><i id="jGoalBar"></i></div><p class="note" id="jGoalTxt"></p><div class="row"><input id="jGoal" type="number" min="1" max="9999" inputmode="numeric" aria-label="Weekly kills goal"><button class="btn alt" type="button" id="jGoalSet">Set goal</button></div></div>
<div class="panel"><h3>Recent matches</h3><ul class="jlist" id="jList"></ul><div class="btns"><button class="btn alt sm" type="button" id="jExport">Download backup</button><label class="btn alt sm filebtn">Import backup<input type="file" id="jImport" accept="application/json,.json" hidden></label><button class="btn alt sm" type="button" id="jClear">Clear journal</button></div><p class="note">Saved only in this browser. Download a backup before clearing your browser data or changing phones.</p></div></section>
<section class="panel" id="h-badges" hidden><h2>Badges</h2><p class="note" id="bCount"></p><div class="bgrid" id="bGrid"></div></section>
${ad('inline')}
<section class="panel"><h2>Why use the hub?</h2><p>Players who improve fastest do three things: they practice one skill at a time, they track their results honestly and they review what went wrong. The daily drill gives you the first, the journal gives you the second and the numbers make the third easy. Pair it with the <a href="tools.html">sensitivity tool</a>, the <a href="blog.html">guides</a> and the <a href="daily.html">Daily Zone</a>.</p></section>`});

/* ---------- TOOLS ---------- */
pages.push({file:'tools.html',page:'tools',title:'Free Fire Tools | Stylish name maker, sensitivity starter, K/D calculator | ISKILEE',desc:'Free browser tools for Free Fire players: stylish name maker, sensitivity starter and a K/D, win rate and headshot calculator. No login needed.',scripts:['tools.js'],
body:`${head('Gaming tools','Free tools that run in your browser. No login, nothing is uploaded.')}
<div class="tabs" role="tablist"><button role="tab" data-t="name" class="on">✨ Name maker</button><button role="tab" data-t="sens">⚙️ Sensitivity</button><button role="tab" data-t="stats">📊 Stats</button></div>
<section class="panel tool" id="t-name"><h2>Stylish name maker</h2><label>Type your name<input id="nmIn" maxlength="14" value="ISKILEE" autocomplete="off"></label><p class="note">55+ unique styles. Pick one and tap to copy. The game may not accept every symbol, so test the name in the rename screen first.</p><div class="results" id="nmOut"></div></section>
<section class="panel tool" id="t-sens" hidden><h2>Sensitivity starter</h2><p class="note">These numbers are a starting point, not a magic setting. Test them in Training Ground with the steps in our <a href="blog-find-your-free-fire-sensitivity.html">sensitivity guide</a>.</p>
<div class="fields"><label>Phone power<select id="sDev"><option value="low">Budget (low RAM)</option><option value="mid" selected>Mid-range</option><option value="high">Flagship</option></select></label><label>Fingers<select id="sFing"><option value="2">2 fingers</option><option value="3" selected>3 fingers</option><option value="4">4 fingers</option></select></label><label>Play style<select id="sStyle"><option value="rush">Close-range rusher</option><option value="bal" selected>Balanced</option><option value="snip">Long-range / sniper</option></select></label></div>
<div class="results sens" id="sOut"></div></section>
<section class="panel tool" id="t-stats" hidden><h2>K/D, win rate and headshot rate</h2>
<div class="fields"><label>Matches played<input id="kM" type="number" min="0" inputmode="numeric" value="100"></label><label>Booyahs (wins)<input id="kW" type="number" min="0" inputmode="numeric" value="10"></label><label>Kills<input id="kK" type="number" min="0" inputmode="numeric" value="200"></label><label>Headshot kills<input id="kH" type="number" min="0" inputmode="numeric" value="60"></label><label>Target win rate (%)<input id="kT" type="number" min="1" max="99" inputmode="numeric" value="20"></label></div>
<div class="results stats" id="kOut"></div><p class="note">K/D here is kills divided by (matches minus wins), because a winner is not eliminated.</p></section>
${ad('inline')}
<section class="panel"><h2>How to use these tools well</h2><p>Tools only give you a starting point. Real improvement comes from short daily practice, honest review of lost fights and steady settings. Read the <a href="blog.html">guides</a> for drills and strategy, then use the Daily Zone to keep the habit.</p></section>`});

/* ---------- BLOG INDEX + POSTS ---------- */
pages.push({file:'blog.html',page:'blog',title:'Free Fire and Mobile Gaming Guides | ISKILEE Blog',desc:'Practical guides for Free Fire and mobile gaming: aim drills, sensitivity, rank push, lag fixes, streaming and healthy gaming habits.',
body:`${head('Blog and guides','Practical Free Fire and mobile gaming guides written for real players.')}<section><div class="grid three">${posts.map(x=>pcard(x,'')).join('')}</div></section>${ad('inline')}<section class="panel"><h2>Never miss a guide</h2><p>New guides, codes and stream alerts are announced on <a href="https://t.me/iskilee" target="_blank" rel="noopener">Telegram</a> and the <a href="daily.html">Daily Zone</a>.</p></section>`});
posts.forEach((po,i)=>{
 const parts=po.body.split('<h2>');let b=parts[0];
 parts.slice(1).forEach((s,j)=>{b+=((j===2||j===5)?ad('inline'):'')+'<h2>'+s});
 const more=[1,2,3].map(n=>posts[(i+n)%posts.length]);
 const u=SITE.url+'/blog-'+po.slug+'.html';
 pages.push({file:'blog-'+po.slug+'.html',page:'blog',slug:po.slug,article:true,title:po.title+' | ISKILEE',desc:po.desc,
 schema:{'@context':'https://schema.org','@type':'Article',headline:po.title,description:po.desc,datePublished:po.date,dateModified:po.date,mainEntityOfPage:u,image:SITE.url+'/iskilee.png',author:{'@type':'Person',name:'ISKILEE'},publisher:{'@type':'Organization',name:'ISKILEE',logo:{'@type':'ImageObject',url:SITE.url+'/icon-192.png'}}},
 body:`<article class="post"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> › <a href="blog.html">Blog</a></nav><span class="pill">${po.tag}</span><h1>${e(po.title)}</h1><div class="meta">By ISKILEE · ${fmtDate(po.date)} · ${po.mins} min read</div><div class="postbody">${b}</div>
<div class="share panel"><b>Share this guide</b><a class="btn alt sm" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(po.title+' '+u)}">WhatsApp</a><a class="btn alt sm" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(u)}&text=${encodeURIComponent(po.title)}">Telegram</a><button class="btn alt sm" type="button" data-copy="${u}">Copy link</button></div>
<div class="cta panel"><b>Make it a habit.</b> Check in at the <a href="daily.html">Daily Zone</a>, answer today's question and keep your streak going.</div></article>
${ad('inline')}<section><h2>Read next</h2><div class="grid three">${more.map(x=>pcard(x,'')).join('')}</div></section>`});
});

/* ---------- CHALLENGE / SPIN / GALLERY / STORE ---------- */
pages.push({file:'challenge.html',page:'challenge',title:'Challenge entry and Apply for play with me | ISKILEE',desc:'Apply for an ISKILEE gaming challenge or send a Play with me request with your name, YouTube handle and Free Fire UID.',
body:`${head('Challenge','Enter the challenge, or ask to play a match with me. Pick a form below.')}
<div class="tabs" id="fTabs" role="tablist"><button type="button" data-f="c" class="on">🏆 Challenge entry</button><button type="button" data-f="p">🤝 Apply for play with me</button></div>
<section class="two"><div>
<div class="panel" id="pc-c"><h2>Challenge entry</h2><form id="cform"><label>Your name<input name="nm" required maxlength="60" autocomplete="name"></label>
<label>YouTube handle<input name="yt" required maxlength="60" placeholder="@yourchannel"></label>
<label>Free Fire UID (optional)<input name="uid" maxlength="20" inputmode="numeric" autocomplete="off" placeholder="e.g. 123456789"></label>
<label>Anything else (optional)<textarea name="note" rows="3" maxlength="300"></textarea></label>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="btn" type="submit">Send my entry</button><div class="msg" id="msg" role="status"></div>
<p class="note">To check that entries come from real players, your browser, screen size, timezone, language, battery level (if your browser shares it) and IP address are sent with the entry. Details are in the <a href="privacy.html">Privacy Policy</a>.</p></form></div>
<div class="panel" id="pc-p" hidden><h2>Apply for play with me</h2><form id="pform"><label>Your name<input name="nm" required maxlength="60" autocomplete="name"></label>
<label>YouTube handle<input name="yt" required maxlength="60" placeholder="@yourchannel"></label>
<label>Your Free Fire UID<input name="uid" required maxlength="20" inputmode="numeric" autocomplete="off" placeholder="e.g. 123456789"></label>
<p class="note" style="margin:-6px 0 12px">Find it in Free Fire: tap your profile picture, then copy the ID under your name. Numbers only.</p>
<label>Message (optional)<textarea name="note" rows="3" maxlength="300" placeholder="Your rank, play time, or why you want to play"></textarea></label>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="btn" type="submit">Send play request</button><div class="msg" id="pMsg" role="status"></div>
<p class="note">Your name, YouTube handle, UID and message are sent to me on Telegram so I can find you in the game. See the <a href="privacy.html">Privacy Policy</a>.</p></form></div></div>
<aside class="panel steps"><h3>How it works</h3><ol><li>Send your name and YouTube handle (your UID is required for play with me and optional for the challenge entry).</li><li>I check the requests on Telegram.</li><li>Picked players get a message and join the match.</li></ol></aside></section>${ad('inline')}
<section class="panel"><h2>Tips to get picked</h2><ul class="tips"><li>Use your real YouTube handle and the correct UID so I can find you.</li><li>Be in the live chat on stream and say hello.</li><li>Keep your streak going in the <a href="daily.html">Daily Zone</a> and finish the drill in the <a href="hub.html">Player Hub</a>.</li><li>Play fair. Cheating or abusive behaviour means you will not be picked again.</li></ul></section>`});
pages.push({file:'spin.html',page:'spin',title:'Lucky spin wheel | ISKILEE',desc:'Add 2 to 9 names, spin the wheel and pick one random winner. Free random name picker for giveaways and squad picks.',
body:`${head('Lucky spin wheel','Pick a mode: players, spin chances, rupees, diamonds, squad or duo combinations.')}
<div class="tabs" id="sTabs"><button data-m="players" class="on">👥 Players</button><button data-m="chance">🎟️ Chances</button><button data-m="rupee">₹ Rupees</button><button data-m="dia">💎 Diamonds</button><button data-m="squad">🛡️ Squad</button><button data-m="duo">🤝 Duo</button></div>
<section class="spin"><div class="wrapw"><div class="ptr"></div><canvas id="wheel" width="600" height="600" aria-label="Spin wheel"></canvas></div>
<div><label for="nm">Add a name (2 to 9)</label><div class="row"><input id="nm" maxlength="30" autocomplete="off"><button class="btn alt" id="add" type="button">Add</button></div>
<div class="chips" id="chips"></div><div id="sq" hidden><label for="sqN">Players in the lobby (5 to 12)<input id="sqN" type="number" min="5" max="12" value="8"></label></div><p class="note" id="info" role="status"></p>
<div class="btns"><button class="btn" id="go" type="button">Spin</button><button class="btn alt" id="clr" type="button">Clear all</button><button class="btn alt" id="regen" type="button" hidden>New combos</button></div></div></section>
<dialog id="res"><p>The winner is</p><div class="win" id="wn"></div><button class="btn">Close</button></dialog>${ad('inline')}
<section class="panel"><h2>How the wheel picks fairly</h2><p>The winner is chosen with your browser's secure random number generator before the wheel starts to turn. The animation only shows the result, so every name has the same chance. Use it to choose who plays the next custom room, who answers a question on stream or who wins a small giveaway.</p></section>`});
pages.push({file:'games.html',page:'games',title:'19 free browser games: snake, 2048, racer, survivor and more | ISKILEE',desc:'Play 19 free full-screen browser games: Neon Snake, 2048 Squad, Arena Survivor, Lane Racer, Loot Slicer and more. Earn Iskilee coins, beat your high scores and share them.',scripts:['games.js','games-a.js','games-b.js'],
body:`${head('Games','Big-screen browser games with smooth play on phone, tablet and PC. Earn Iskilee coins, beat your high score and share it. Everything is saved on your device.')}
<section class="panel"><div class="sline"><div><span class="lab">Iskilee coins</span><div class="mid" id="gCoins">0</div></div><div><span class="lab" id="gBestL">Best</span><div class="mid" id="gBest">0</div></div><div><span class="lab">Games</span><div class="mid" id="gCount">0</div></div></div></section>
<section class="panel gstage" id="gStage"><h2 id="gTitle">Game</h2><p class="note" id="gHelp"></p><label class="gdiff">Difficulty <select id="gDiff"><option value="easy">Easy (slower, fewer coins)</option><option value="normal" selected>Normal</option><option value="hard">Hard (faster, more coins)</option></select></label>
<div class="gwrap" id="gWrap"><canvas id="gc" width="1920" height="1080" aria-label="Game screen"></canvas><div class="gtools"><button type="button" id="gPause" title="Pause" aria-label="Pause">⏸</button><button type="button" id="gSnd" title="Sound" aria-label="Sound">🔊</button><button type="button" id="gFs" title="Full screen (F)" aria-label="Full screen">⛶</button></div><div class="gov" id="gOv" hidden></div></div>
<div class="btns"><button class="btn" id="gPlay" type="button">Play</button></div>
<div class="share" id="gShare" hidden><span class="note">Share your score:</span><a class="btn alt sm" id="gWa" target="_blank" rel="noopener">WhatsApp</a><a class="btn alt sm" id="gTg" target="_blank" rel="noopener">Telegram</a><button class="btn alt sm" id="gCp" type="button">Copy</button></div>
<p class="note">Tip: press ⛶ (or F) for full screen. P pauses. Up to 300 coins can be earned per day. Coins and scores are stored only on your device. Finishing one run of any game also completes the daily "Play a game" mission.</p></section>${ad('inline')}
<section><h2>Choose your game</h2><div class="ggrid" id="gGrid"></div></section>`});

pages.push({file:'gallery.html',page:'gallery',title:'Free Fire HD wallpapers and image gallery | ISKILEE',desc:'25+ HD Free Fire character and scene images with source links and a one-tap download button.',
body:`${head('Gallery','Free Fire HD images with the source link for every picture. Tap a picture to see it bigger, or use the Download button.')}<section><div class="gal" id="gal"></div></section>${ad('inline')}
<dialog id="lb" class="lbd"><div class="lbtop"><span class="lbn"></span><button class="lbx" type="button" aria-label="Close">✕</button></div><img src="" alt="" referrerpolicy="no-referrer"><p class="lbcap"></p><p class="lbby note"></p>
<div class="btns"><button class="btn lbprev" type="button" aria-label="Previous">◀</button><button class="btn lbdl" type="button">⬇ Download image</button><a class="btn alt lbsrc" target="_blank" rel="noopener nofollow">Source page (more sizes)</a><button class="btn lbnext" type="button" aria-label="Next">▶</button></div></dialog>
<section class="panel"><h2>About these images</h2><p>Free Fire characters, art and logos belong to Garena (Free Fire is a trademark of its owner). The pictures here are hosted by the websites named under each image and are linked, not copied, so please follow each source's own terms and give credit if you reuse them. This is an independent fan website. For larger 4K versions, open the source page of the picture you like.</p></section>
<section class="panel"><h2>Share your moment</h2><p>Have a screenshot of a great match from my stream? Attach it on the <a href="contact.html">contact page</a> (images and PDF up to 5 MB) and it may be added here.</p></section>`});
pages.push({file:'store.html',page:'store',title:'Store | ISKILEE',desc:'Gaming gear picked by ISKILEE, available on Flipkart.',
body:`${head('Store','Gear I picked. Buying happens on Flipkart; I may earn a small commission at no extra cost to you.')}<section><div class="grid" id="prods"></div></section>${ad('inline')}
<section class="panel"><h2>How to choose gaming gear</h2><ul class="tips"><li><strong>Start with what limits you.</strong> If you lag, fix storage and heat before buying anything.</li><li><strong>Audio first.</strong> A clear headset or earphones help you hear footsteps and talk to your squad.</li><li><strong>Comfort matters.</strong> Finger sleeves, a phone stand or a small light make long sessions easier.</li><li><strong>Check reviews and seller ratings</strong> on Flipkart before you buy, and compare prices.</li></ul><p class="note">Prices change often. The price on Flipkart at the time you buy is the one that counts.</p></section>`});

/* ---------- ABOUT / CONTACT / PRIVACY / TERMS ---------- */
pages.push({file:'about.html',page:'about',title:'About ISKILEE | Free Fire creator',desc:'About ISKILEE: a Free Fire creator who streams daily and builds guides, tools and a daily zone for the community.',
schema:{'@context':'https://schema.org','@type':'AboutPage',name:'About ISKILEE',url:SITE.url+'/about.html'},
body:`${head('About ISKILEE')}<section class="panel prose"><p>I am ISKILEE (Iskilee Bhai), a Free Fire creator. I stream Free Fire on YouTube every day from <strong>9:00 PM to 11:30 PM IST</strong>, push ranks, play custom rooms with subscribers and share clutch moments as Shorts.</p>
<h2>Why this website exists</h2><p>The stream is the main show, but players also asked for things they can use on any day: simple guides, tools, a place to find stream timings and a way to join custom rooms. This website brings all of that together in one place.</p>
<h2>What you will find here</h2><ul><li><a href="blog.html">Guides</a> on aim, sensitivity, rank push, lag fixes, streaming and healthy gaming.</li><li><a href="tools.html">Free tools</a> such as a stylish name maker and a sensitivity starter.</li><li>The <a href="daily.html">Daily Zone</a> with a streak, quiz, checked codes and room details.</li><li>The <a href="challenge.html">challenge</a> to play a custom room with me.</li></ul>
<h2>Our promise</h2><ul><li>Guides are written to be practical and honest. No fake "unlimited diamonds" tricks.</li><li>Only codes I have checked are listed, with the date added.</li><li>I will never ask for your password or OTP.</li><li>Ads and affiliate links are clearly disclosed. They help keep the site free.</li></ul>
<h2>Equipment</h2><p>I play Free Fire on an Android phone. Phone and settings differ for every player, so use my advice as a starting point and test what works for you.</p>
<h2>Contact</h2><p>For feedback, collaborations or business, use the <a href="contact.html">contact page</a> or email <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
<p class="note">ISKILEE is an independent fan website. It is not affiliated with, endorsed by or sponsored by Garena. Free Fire and related names are trademarks of their owners.</p></section>${ad('inline')}`});
pages.push({file:'contact.html',page:'contact',title:'Contact ISKILEE',desc:'Contact ISKILEE for feedback, collaboration, business enquiries, bug reports or blog topic ideas.',
body:`${head('Contact','Feedback, collaboration, business or a blog topic you want to see. I read every message.')}
<section class="two"><div class="panel"><form id="kform"><label>Your name<input name="nm" required maxlength="60" autocomplete="name"></label>
<label>How can I reply? (email, Telegram or Instagram)<input name="re" required maxlength="100"></label>
<label>Topic<select name="tp"><option>Feedback</option><option>Collaboration</option><option>Business or sponsorship</option><option>Bug on the website</option><option>Blog topic idea</option><option>Other</option></select></label>
<label>Message<textarea name="msg" rows="5" required maxlength="900"></textarea></label>
<label>Attach a screenshot or PDF (optional)<input type="file" id="kFile" name="file" accept="image/jpeg,image/png,image/webp,image/gif,application/pdf,.pdf"></label>
<div class="fnote" id="kFileInfo" role="status"></div><button class="btn alt sm" type="button" id="kFileClr" hidden>Remove file</button>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="btn" type="submit">Send message</button><div class="msg" id="kMsg" role="status"></div><p class="note">Your message (and the file, if you add one) goes to me on Telegram. See the <a href="privacy.html">Privacy Policy</a>.</p></form></div>
<aside class="panel"><h3>Other ways</h3><ul class="tips"><li>Business email: <a href="mailto:${SITE.email}">${SITE.email}</a></li><li><a href="https://youtube.com/@iskilee" target="_blank" rel="noopener">YouTube</a>: comment on a video or in the live chat</li><li><a href="https://t.me/iskilee" target="_blank" rel="noopener">Telegram</a> and <a href="https://discord.gg/kBBF78c32" target="_blank" rel="noopener">Discord</a> for the community</li></ul></aside></section>${ad('inline')}`});
pages.push({file:'privacy.html',page:'privacy',title:'Privacy Policy | ISKILEE',desc:'How ISKILEE collects, uses and protects information: Google AdSense, Google Analytics, forms sent through Telegram, cookies and local storage.',
body:`${head('Privacy Policy','Last updated: '+SITE.updated)}<section class="panel prose">
<p>This policy explains what information the ISKILEE website (${SITE.url.replace('https://','')}) collects and how it is used. By using the site you agree to it.</p>
<h2>Information you send us</h2><ul><li><strong>Challenge form:</strong> your name, YouTube handle, optional Free Fire UID and optional note. To check that entries come from real players, your browser also sends technical details: browser and user agent, platform, screen and window size, timezone, language, battery level (only if your browser provides it) and your IP address.</li><li><strong>Apply for play with me:</strong> your name, YouTube handle, Free Fire UID and optional message.</li><li><strong>Contact form:</strong> your name, contact detail, topic, message and an optional image or PDF file (under 5 MB). The file is forwarded to the site owner on Telegram and is not stored on this website.</li><li><strong>Hall of Fame form and gift application:</strong> the name, contact detail and streak details you type.</li></ul>
<p>These details are delivered to the site owner as messages through the Telegram Bot API. They are used only to review entries, reply to you and keep the challenge fair. We do not sell this information.</p>
<h2>Information stored on your device</h2><p>The Daily Zone saves your streak, points, coins, game scores, mission progress, quiz answers and your optional name, YouTube handle and Free Fire UID (used only to auto-fill forms) in your browser's local storage, plus your Player Hub drill progress, match journal and badges. This stays on your device and is not sent to us. Clearing your browser data removes it.</p>
<h2>Cookies, analytics and advertising</h2><ul><li><strong>Google AdSense:</strong> we show ads served by Google. Google and its partners use cookies, including the DoubleClick cookie, to show ads based on your visits to this and other sites. You can manage personalised ads at <a href="https://adssettings.google.com" target="_blank" rel="noopener">adssettings.google.com</a> or learn more at <a href="https://www.aboutads.info" target="_blank" rel="noopener">aboutads.info</a>. See <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener">how Google uses data from sites that use its services</a>.</li><li><strong>Google Analytics:</strong> we use it to understand which pages are popular. It uses cookies and collects data such as pages viewed, device type and approximate location.</li><li><strong>Optional push alerts:</strong> if you choose to turn on alerts, a notification service (OneSignal) stores a device token so we can send you alerts.</li></ul>
<h2>Affiliate links</h2><p>Some links to Flipkart are affiliate links. If you buy through them we may earn a commission at no extra cost to you.</p>
<h2>Third-party services</h2><p>The site loads fonts from Google Fonts and links to YouTube, Instagram, Discord and Telegram. These services have their own privacy policies.</p>
<h2>Children</h2><p>The site is not directed at children under 13 and we do not knowingly collect information from them. If you believe a child has sent us information, contact us and we will delete it.</p>
<h2>Your choices</h2><ul><li>You can block or delete cookies in your browser settings.</li><li>You can ask us to delete anything you sent through our forms by emailing <a href="mailto:${SITE.email}">${SITE.email}</a>.</li><li>Do not send passwords, OTPs or payment details through any form on this site. We will never ask for them.</li></ul>
<h2>Changes</h2><p>We may update this policy and will change the date above when we do.</p>
<h2>Contact</h2><p>Questions about privacy: <a href="mailto:${SITE.email}">${SITE.email}</a></p></section>${ad('inline')}`});
pages.push({file:'terms.html',page:'terms',title:'Terms and Disclaimer | ISKILEE',desc:'Terms of use and disclaimer for the ISKILEE website: content, tools, codes, giveaways, affiliate links and trademarks.',
body:`${head('Terms and Disclaimer','Last updated: '+SITE.updated)}<section class="panel prose">
<h2>Use of this website</h2><p>You may use this website for personal, non-commercial purposes. Do not misuse it, attempt to break it, send spam through the forms or copy large parts of its content without permission.</p>
<h2>Information only</h2><p>Guides, tools and tips are for general information and entertainment. Results vary by player and device. The sensitivity tool gives starting values, not guaranteed settings. Health information is general and not medical advice.</p>
<h2>Redeem codes and rewards</h2><p>Codes are published as a courtesy after we check them, but they can expire or reach their limit at any time. We cannot guarantee that a code will work. Redeem only on the official Free Fire website and never share your password or OTP with anyone.</p>
<h2>Challenges and giveaways</h2><p>Players are picked at the owner's discretion. Sending an entry does not guarantee selection. Cheating, abuse or false information can lead to removal. Any giveaway rules announced on stream or on social media apply.</p>
<h2>Advertising and affiliate disclosure</h2><p>This site shows Google ads and contains affiliate links. We may earn money from them. Please do not click ads for any reason other than genuine interest.</p>
<h2>Trademarks</h2><p>ISKILEE is an independent fan website. It is not affiliated with, endorsed by or sponsored by Garena. Free Fire and related names, logos and characters are trademarks of their respective owners.</p>
<h2>External links</h2><p>We link to third-party sites and are not responsible for their content or practices.</p>
<h2>Limitation of liability</h2><p>The website is provided as is. To the extent allowed by law, we are not liable for any loss arising from using it.</p>
<h2>Changes and contact</h2><p>We may change these terms at any time. Questions: <a href="mailto:${SITE.email}">${SITE.email}</a>. See also the <a href="privacy.html">Privacy Policy</a>.</p></section>${ad('inline')}`});
pages.push({file:'404.html',page:'404',noindex:true,abs:true,title:'Page not found | ISKILEE',desc:'This page could not be found. Go back to the ISKILEE home page.',
body:`<section class="phead center"><h1>404</h1><p class="lead">This page went AFK. Try one of these instead.</p><div class="btns"><a class="btn" href="/index.html">Home</a><a class="btn alt" href="/daily.html">Daily Zone</a><a class="btn alt" href="/blog.html">Blog</a></div></section>${ad('inline')}`});

pages.forEach(p=>write(p.file,layout(p)));

/* ---------- sitemap, robots, manifest ---------- */
const urls=pages.filter(p=>!p.noindex).map(p=>({u:SITE.url+(p.file==='index.html'?'/':'/'+p.file),pr:p.file==='index.html'?'1.0':(p.page==='blog'&&p.slug)?'0.7':'0.8'}));
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(x=>`<url><loc>${x.u}</loc><lastmod>${SITE.today}</lastmod><priority>${x.pr}</priority></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt',`User-agent: *\nAllow: /\nDisallow: /build.js\nDisallow: /posts.js\nDisallow: /netlify/\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
write('manifest.webmanifest',JSON.stringify({name:'ISKILEE',short_name:'ISKILEE',description:'Free Fire live streams, guides, tools and daily rewards',start_url:'/daily.html',scope:'/',display:'standalone',background_color:'#0b0e1e',theme_color:'#0d1020',icons:[{src:'icon-192.png',sizes:'192x192',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png'}]},null,1));
console.log('Built',pages.length,'pages,',posts.length,'blog posts');
