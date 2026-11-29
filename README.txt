ISKILEE static website - setup

Layout: all site files are in the main folder. Only netlify/functions/sendtelegram.js is in a subfolder (Netlify needs that).

1. Deploy with Git (GitHub -> Netlify) or Netlify CLI (netlify deploy --prod). Plain drag-and-drop of a folder does not deploy functions.
2. Telegram uses your OLD Netlify environment variables, nothing new to add:
   TG_BOT_TOKEN, TG_CHAT_ID   (activity bot)
   ORDER_BOT,   ORDER_ID      (order bot)
   The challenge form sends every entry to both bots. If you deploy to the same Netlify site, they are already set.
3. Test: open https://YOURSITE/.netlify/functions/sendtelegram -> should show activity_bot_ready:true and order_bot_ready:true.
4. AdSense: ads.txt, publisher meta and script are set. Auto ads work after you turn them on for the site in AdSense (Ads > By site). For ad boxes inside the pages, create a Display ad unit and paste its slot ID in config.js (adSlot). While adSlot is empty, the manual ad boxes stay hidden.
5. Google Search Console: paste the verification meta tag in the marked comment in each page head.
6. Edit config.js for links, journey text, gallery photos and Flipkart products.
