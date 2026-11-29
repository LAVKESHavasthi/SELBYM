ISKILEE static website - setup

1. Deploy: drag this whole folder to Netlify (Sites > Add new site > Deploy manually). Telegram needs Netlify Functions, so use Netlify (same as your old site).
2. Netlify > Site settings > Environment variables, add:
   TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID      (Telegram 1: /.netlify/functions/sendtelegram)
   TELEGRAM_BOT_TOKEN_2, TELEGRAM_CHAT_ID_2  (Telegram 2: /.netlify/functions/sendtelegram2)
   Then redeploy. Keep tokens out of the HTML; they live only in Netlify.
3. AdSense: create display ad units in AdSense and paste the slot ID in config.js (adSlot). Publisher ID, ads.txt and the script are already set.
4. Google Search Console: paste the verification meta tag in the marked comment inside each page head (or verify via DNS/HTML file).
5. Edit config.js for links, journey text, gallery photos and Flipkart products. Put photos in the main folder, next to index.html.
6. Layout: every site file is in the main folder. Only the two Telegram functions are inside netlify/functions/ (Netlify requires this).
7. Test Telegram: after deploy, open https://YOURSITE/.netlify/functions/sendtelegram (and sendtelegram2). You should see token_set:true and chat_id_set:true. If you get 404, functions were not deployed (use Git deploy or Netlify CLI: netlify deploy --prod).
8. Each bot must have received /start from you (or be added to the group/channel as admin) before it can message that chat ID.
