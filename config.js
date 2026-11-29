/* ===== ISKILEE settings: edit here, no need to touch the pages ===== */
window.CFG={
 adClient:"ca-pub-8838270852737476",
 adSlot:"", /* <- paste your AdSense ad-unit slot ID (10 digits) here. Empty = only Google Auto ads show */
 social:[
  {n:"YouTube",u:"https://youtube.com/@iskilee",d:"Watch the latest videos",e:"▶️"},
  {n:"Instagram",u:"https://www.instagram.com/iskilee.official",d:"Reels and daily updates",e:"📸"},
  {n:"Discord",u:"https://discord.gg/kBBF78c32",d:"Play and chat with the squad",e:"💬"},
  {n:"Telegram",u:"https://t.me/iskilee",d:"Instant alerts and giveaways",e:"✈️"}],
 /* One Netlify function, called once per Telegram bot */
 endpoint:"/.netlify/functions/sendtelegram",
 bots:["activity","order"],
 journey:[
  {t:"Started playing",d:"Edit this text: how your gaming story began."},
  {t:"Went live on YouTube",d:"Edit this text: your first videos and streams."},
  {t:"Built the community",d:"Edit this text: Discord, Telegram and the people who joined."},
  {t:"Challenges and giveaways",d:"Edit this text: what viewers can win today."}],
 /* Add photos to /assets and list them here */
 gallery:[{src:"iskilee.png",cap:"ISKILEE"}],
 /* Paste your Flipkart product links (affiliate links work too). img is optional. */
 products:[
  {t:"Face Light",p:"₹330",u:"https://fktr.in/yaZ52Ze",img:"face_light.jpeg",e:""},
  {t:"Gaming headset",p:"₹1,499",u:"https://www.flipkart.com/",img:"",e:"🎧"},
  {t:"Mobile gamepad",p:"₹799",u:"https://www.flipkart.com/",img:"",e:"🎮"},
  {t:"Mechanical keyboard",p:"₹2,199",u:"https://www.flipkart.com/",img:"",e:"⌨️"}]
};
