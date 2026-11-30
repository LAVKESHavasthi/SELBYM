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

 /* One Netlify function, called once per Telegram bot (same env vars as before) */
 endpoint:"/.netlify/functions/sendtelegram",
 bots:["activity","order"],       /* Challenge entries go to both bots */
 contactBots:["activity"],        /* Contact, feedback and Hall of Fame go to the activity bot */

 /* ---- Daily live stream (India time, IST). Shown as a countdown bar on every page ---- */
 live:{start:"21:00",end:"23:30",title:"Free Fire live",url:"https://youtube.com/@iskilee"},

 /* ---- Banner on every page. Leave text empty to hide it. Example: "Giveaway tonight at 9 PM!" ---- */
 announcement:{text:"",link:"",linkText:""},

 /* ---- Daily Zone: update this file once a day (2 minutes) ---- */
 daily:{
  /* What a 7-day streak earns. You decide, then keep your promise on stream. */
  perk:"Reach a 7-day streak to unlock a secret gift code and the Apply for gift form. The streak restarts on day 8.",
  giftCode:"LOVE_U_ISKILEE_BHAI_🥰🤣",
  /* Today's custom room. Date is YYYY-MM-DD. It only shows on that day, so you never need to delete it. */
  room:{date:"",id:"",pass:"",note:"Room opens about 10 minutes before the stream."},
  /* Redeem codes. Add only codes you have checked yourself. c = code, d = date added (YYYY-MM-DD), n = what it gives.
     Codes added in the last 3 days are shown. Example (remove the slashes to use):
     {c:"YOURCODEHERE",d:"2026-12-01",n:"Reward name"}, */
  codes:[]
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

 /* Add photos to the main folder and list them here */
 gallery:[{src:"iskilee.png",cap:"ISKILEE"}],

 /* Paste your Flipkart product links (affiliate links work too). img is optional.
    Items whose link is only the Flipkart home page are treated as unfinished and stay hidden. */
 products:[
  {t:"Face Light",p:"₹330",u:"https://fktr.in/yaZ52Ze",img:"face_light.jpeg",e:"💡"},
  {t:"Gaming headset",p:"₹1,499",u:"https://www.flipkart.com/",img:"",e:"🎧"},
  {t:"Mobile gamepad",p:"₹799",u:"https://www.flipkart.com/",img:"",e:"🎮"},
  {t:"Mechanical keyboard",p:"₹2,199",u:"https://www.flipkart.com/",img:"",e:"⌨️"}]
};
