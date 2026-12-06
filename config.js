/* ===== ISKILEE settings: edit here, no need to touch the pages ===== */
window.CFG={
 adClient:"ca-pub-8838270852737476",
 /* AdSense ad-unit slot IDs (10 digits). Empty = only Google Auto ads show.
    Create ONE Display ad unit (responsive) and paste its ID in adSlot: it is used for every box.
    Optional: use different units per place by filling the others. */
 adSlot:"",
 adSlots:{top:"",inline:"",rail:"",anchor:""},

 social:[
  {n:"YouTube",u:"https://youtube.com/@iskilee",d:"Watch the latest videos",e:"▶️"},
  {n:"Instagram",u:"https://www.instagram.com/iskilee.official",d:"Reels and daily updates",e:"📸"},
  {n:"Discord",u:"https://discord.gg/kBBF78c32",d:"Play and chat with the squad",e:"💬"},
  {n:"Telegram",u:"https://t.me/iskilee",d:"Instant alerts and giveaways",e:"✈️"}],

 /* One Netlify function. WHICH Telegram bot gets WHICH form is set in netlify/functions/sendtelegram.js (ROUTES):
      FIRST bot  (TG_BOT_TOKEN + TG_CHAT_ID): Challenge entry, Apply for play with me, Hall of Fame submission, daily Today Key + 7th day gift code (00:00 IST)
      SECOND bot (ORDER_BOT + ORDER_ID)     : Contact details (+ optional file), 7th day streak gift application */
 endpoint:"/.netlify/functions/sendtelegram",
 daycodeEndpoint:"/.netlify/functions/daycode",

 /* ---- Daily live stream (India time, IST). Shown as a countdown bar on every page ---- */
 live:{start:"21:00",end:"23:30",title:"Free Fire live",url:"https://youtube.com/@iskilee"},

 /* ---- Banner on every page. Leave text empty to hide it. Example: "Giveaway tonight at 9 PM!" ---- */
 announcement:{text:"",link:"",linkText:""},

 /* ---- Daily Zone: update this file once a day (2 minutes) ---- */
 daily:{
  /* What a 7-day streak earns. You decide, then keep your promise on stream. */
  perk:"Daily check-in unlocks only after you finish all missions. Reach a 7-day streak to unlock a secret gift code and the Apply for gift form. The streak restarts on day 8.",
  /* "auto" = a new random code every day at 00:00 IST, sent to your FIRST Telegram bot (the challenge one). Or write your own fixed text here. */
  giftCode:"auto",
  /* Today's custom room. Date is YYYY-MM-DD. It only shows on that day, so you never need to delete it. */
  room:{date:"",id:"",pass:"",note:"Room opens about 10 minutes before the stream."},
  /* Redeem codes. Add only codes you have checked yourself. c = code, d = date added (YYYY-MM-DD), n = what it gives.
     Codes added in the last 3 days are shown. Example (remove the slashes to use):
     {c:"YOURCODEHERE",d:"2026-12-01",n:"Reward name"}, */
  codes:[],
  /* TODAY KEY (5 digits): say it on the 9-11:30 PM live stream.
     "auto" = a new random key every day at 00:00 IST, sent to your FIRST Telegram bot (the challenge one). Nothing to edit daily.
     "" = hide the Today Key mission. A 5-digit number = old manual mode (then you must change it by hand every day). */
  key:"auto"
 },

 /* ---- Hall of Fame: paste the best streak cards you receive on Telegram ---- */
 hall:[ /* {n:"Player name",y:"@handle",s:7} */ ],

 /* ---- Push notifications (optional, free): create an app at onesignal.com, paste its App ID here ---- */
 oneSignalAppId:"",

 /* What happens on the channel (edit freely) */
 journey:[
  {t:"Daily Free Fire live streams",d:"Live every day from 9:00 PM to 11:30 PM IST with rank pushes and clutch gameplay."},
  {t:"Custom rooms with viewers",d:"Join the squad, get picked from the challenge entries and play with me."},
  {t:"A community that talks",d:"Discord and Telegram for tips, giveaways and match alerts."},
  {t:"Guides, tools and daily rewards",d:"This website: blog guides, gaming tools and a Daily Zone with a streak."}],

 gallery:[ /* Each item: src = full image, th = small preview, page = where the image comes from, by = credit. Add more the same way. */
  {src:"iskilee.png",cap:"ISKILEE",local:true},
  {src:"https://wallpapers.com/images/hd/free-fire-hayato-alvaro-uky5volqz8vkvfei.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-hayato-alvaro-uky5volqz8vkvfei.jpg",cap:"Hayato and Alvaro in golden armor",page:"https://wallpapers.com/wallpapers/free-fire-hayato-alvaro-uky5volqz8vkvfei.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-4k-yellow-armor-2s5wry8xi45whsgw.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-4k-yellow-armor-2s5wry8xi45whsgw.jpg",cap:"Golden armor warrior",page:"https://wallpapers.com/wallpapers/free-fire-4k-yellow-armor-2s5wry8xi45whsgw.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-criminal-bundle-fo96hm9jrcmrz2be.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-criminal-bundle-fo96hm9jrcmrz2be.jpg",cap:"Criminal bundle squad",page:"https://wallpapers.com/wallpapers/garena-free-fire-criminal-bundle-fo96hm9jrcmrz2be.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-game-characters-pfkkqct2uu8p4kah.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-game-characters-pfkkqct2uu8p4kah.jpg",cap:"Free Fire squad at sunset",page:"https://wallpapers.com/wallpapers/garena-free-fire-game-characters-pfkkqct2uu8p4kah.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-hayato-chrono-795kl7ut63kp24xq.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-hayato-chrono-795kl7ut63kp24xq.jpg",cap:"Chrono by a neon car",page:"https://wallpapers.com/wallpapers/free-fire-hayato-chrono-795kl7ut63kp24xq.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-4k-cowgirl-l95iplvo6cur1zuz.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-4k-cowgirl-l95iplvo6cur1zuz.jpg",cap:"Desert sunset cowgirl",page:"https://wallpapers.com/wallpapers/free-fire-4k-cowgirl-l95iplvo6cur1zuz.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-specter-squad-8vu4slrmuwom8dy8.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-specter-squad-8vu4slrmuwom8dy8.jpg",cap:"Specter Squad in the graveyard",page:"https://wallpapers.com/wallpapers/garena-free-fire-specter-squad-8vu4slrmuwom8dy8.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-motorcycle-e7rx98o7jx1mbq2r.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-motorcycle-e7rx98o7jx1mbq2r.jpg",cap:"Desert motorcycle ride",page:"https://wallpapers.com/wallpapers/garena-free-fire-motorcycle-e7rx98o7jx1mbq2r.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-4k-notora-with-gun-8h2i5hx0w1gjwtqt.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-4k-notora-with-gun-8h2i5hx0w1gjwtqt.jpg",cap:"Notora cyberpunk shotgun",page:"https://wallpapers.com/wallpapers/free-fire-4k-notora-with-gun-8h2i5hx0w1gjwtqt.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-kelly-fuji-blqngj5aes096yq3.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-kelly-fuji-blqngj5aes096yq3.jpg",cap:"Kelly Fuji versus the dragon",page:"https://wallpapers.com/wallpapers/garena-free-fire-kelly-fuji-blqngj5aes096yq3.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-famine-felon-lhnncbx22d47husg.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-famine-felon-lhnncbx22d47husg.jpg",cap:"Famine Felon green magic",page:"https://wallpapers.com/wallpapers/garena-free-fire-famine-felon-lhnncbx22d47husg.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-game-hayato-cyborg-pruuedmzuai11hi5.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-game-hayato-cyborg-pruuedmzuai11hi5.jpg",cap:"Hayato Cyborg",page:"https://wallpapers.com/wallpapers/free-fire-game-hayato-cyborg-pruuedmzuai11hi5.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-game-scene-p6auqwweto68o0d7.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-game-scene-p6auqwweto68o0d7.jpg",cap:"Parachute drop at sunset",page:"https://wallpapers.com/wallpapers/garena-free-fire-game-scene-p6auqwweto68o0d7.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-deep-sea-warrior-74vta51j2nksejyj.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-deep-sea-warrior-74vta51j2nksejyj.jpg",cap:"Deep Sea Warrior",page:"https://wallpapers.com/wallpapers/garena-free-fire-deep-sea-warrior-74vta51j2nksejyj.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-hayato-with-a-samurai-rbgjhgj7xscvvv4r.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-hayato-with-a-samurai-rbgjhgj7xscvvv4r.jpg",cap:"Samurai under the full moon",page:"https://wallpapers.com/wallpapers/free-fire-hayato-with-a-samurai-rbgjhgj7xscvvv4r.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-4k-characters-with-led-glasses-ut4to9nge2uqx6rl.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-4k-characters-with-led-glasses-ut4to9nge2uqx6rl.jpg",cap:"Squad with LED glasses in the rain",page:"https://wallpapers.com/wallpapers/free-fire-4k-characters-with-led-glasses-ut4to9nge2uqx6rl.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-cyborgs-unite-wlem2vp2b44xkas3.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-cyborgs-unite-wlem2vp2b44xkas3.jpg",cap:"Cyborgs Unite",page:"https://wallpapers.com/wallpapers/garena-free-fire-cyborgs-unite-wlem2vp2b44xkas3.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-operation-chrono-r4avdu4dlq2852ej.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-operation-chrono-r4avdu4dlq2852ej.jpg",cap:"Operation Chrono riders",page:"https://wallpapers.com/wallpapers/garena-free-fire-operation-chrono-r4avdu4dlq2852ej.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-4k-characters-obod7src8jkhnoo6.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-4k-characters-obod7src8jkhnoo6.jpg",cap:"Squad on a cosmic background",page:"https://wallpapers.com/wallpapers/free-fire-4k-characters-obod7src8jkhnoo6.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-neon-criminals-nql5g6m7i0a4eqg9.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-neon-criminals-nql5g6m7i0a4eqg9.jpg",cap:"Neon Criminals",page:"https://wallpapers.com/wallpapers/garena-free-fire-neon-criminals-nql5g6m7i0a4eqg9.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-desktop-cherry-blossom-wolf-mask-9mtcwnfodfa8d75f.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-desktop-cherry-blossom-wolf-mask-9mtcwnfodfa8d75f.jpg",cap:"Fox masks on the cherry blossom bridge",page:"https://wallpapers.com/wallpapers/free-fire-desktop-cherry-blossom-wolf-mask-9mtcwnfodfa8d75f.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-4k-jota-jumping-nilo45q75geoqmbg.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-4k-jota-jumping-nilo45q75geoqmbg.jpg",cap:"Jota leaping through neon rain",page:"https://wallpapers.com/wallpapers/free-fire-4k-jota-jumping-nilo45q75geoqmbg.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-banner-elite-nczezh7u10l598x2.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-banner-elite-nczezh7u10l598x2.jpg",cap:"Elite banner warriors",page:"https://wallpapers.com/wallpapers/free-fire-banner-elite-nczezh7u10l598x2.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/garena-free-fire-skydiving-kcv24vathsz1rqqs.jpg",th:"https://wallpapers.com/images/thumbnail/garena-free-fire-skydiving-kcv24vathsz1rqqs.jpg",cap:"Skydiving over the city",page:"https://wallpapers.com/wallpapers/garena-free-fire-skydiving-kcv24vathsz1rqqs.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-4k-wukong-9t3apdwrblm0rjxr.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-4k-wukong-9t3apdwrblm0rjxr.jpg",cap:"Wukong above the clouds",page:"https://wallpapers.com/wallpapers/free-fire-4k-wukong-9t3apdwrblm0rjxr.html",by:"wallpapers.com"},
  {src:"https://wallpapers.com/images/hd/free-fire-4k-futuristic-motorcycle-race-lcxvqe05jlzhba25.jpg",th:"https://wallpapers.com/images/thumbnail/free-fire-4k-futuristic-motorcycle-race-lcxvqe05jlzhba25.jpg",cap:"Neon motorcycle race",page:"https://wallpapers.com/wallpapers/free-fire-4k-futuristic-motorcycle-race-lcxvqe05jlzhba25.html",by:"wallpapers.com"}
 ],

 /* Paste your Flipkart product links (affiliate links work too). img is optional.
    Items whose link is only the Flipkart home page are treated as unfinished and stay hidden. */
 products:[
  {t:"Face Light",p:"₹330",u:"https://fktr.in/yaZ52Ze",img:"face_light.jpeg",e:"💡"},
  {t:"Gaming headset",p:"₹1,499",u:"https://www.flipkart.com/",img:"",e:"🎧"},
  {t:"Mobile gamepad",p:"₹799",u:"https://www.flipkart.com/",img:"",e:"🎮"},
  {t:"Mechanical keyboard",p:"₹2,199",u:"https://www.flipkart.com/",img:"",e:"⌨️"}]
};
