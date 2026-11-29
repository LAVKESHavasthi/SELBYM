ISKILEE static website - setup

1. Deploy: drag this whole folder to Netlify (Sites > Add new site > Deploy manually). Telegram needs Netlify Functions, so use Netlify (same as your old site).
2. Netlify > Site settings > Environment variables, add:
   TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID      (Telegram 1: /.netlify/functions/sendtelegram)
   TELEGRAM_BOT_TOKEN_2, TELEGRAM_CHAT_ID_2  (Telegram 2: /.netlify/functions/sendtelegram2)
   Then redeploy. Keep tokens out of the HTML; they live only in Netlify.
3. AdSense: create display ad units in AdSense and paste the slot ID in js/config.js (adSlot). Publisher ID, ads.txt and the script are already set.
4. Google Search Console: paste the verification meta tag in the marked comment inside each page head (or verify via DNS/HTML file).
5. Edit js/config.js for links, journey text, gallery photos and Flipkart products. Put photos in assets/.
