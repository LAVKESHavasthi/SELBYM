ISKILEE website v6 - setup

DEPLOY: same as before (GitHub -> Netlify, or "netlify deploy --prod"). Plain drag-and-drop does not deploy the Telegram function.
TELEGRAM: unchanged. Uses your old Netlify variables TG_BOT_TOKEN, TG_CHAT_ID, ORDER_BOT, ORDER_ID.
  Challenge entries -> both bots. Contact, Hall of Fame -> activity bot (change in config.js: contactBots).
  Test: open /.netlify/functions/sendtelegram -> both should say true.

DAILY WORK (2 minutes) - edit config.js:
  daily.room  -> today's custom room (date YYYY-MM-DD, id, pass). Shows only on that date.
  daily.codes -> add ONLY codes you checked. Shown for 3 days after the date you add.
  announcement.text -> banner on every page (giveaway, special stream).
  hall -> paste best streak cards from Telegram.
  live.start / live.end -> stream time (IST). Countdown shows on every page.

ADS: AdSense script + publisher meta are in the <head> of EVERY page (including 404).
  For boxes inside pages, create one responsive Display ad unit and paste its 10 digit ID in config.js (adSlot).
  Until then only Google Auto ads show (turn them on in AdSense > Ads > By site).
  EEA/UK visitors: enable Privacy & messaging (consent) in AdSense.

BLOG: add a post in posts.js (copy a block), then run:  node build.js
  This rewrites all pages, sitemap.xml and robots.txt. (Needs Node.js on your computer.)
  Change your domain or Search Console code at the top of build.js, then run the build again.

OPTIONAL PUSH ALERTS: make a free app at onesignal.com (Web, custom site), paste App ID in config.js (oneSignalAppId).
  Then send "Live now!" from the OneSignal dashboard. It uses sw.js. Not tested here: needs your App ID.

STORE: products whose link is only flipkart.com are hidden. Put real affiliate links in config.js.
  face_light.jpeg was not in the zip; an emoji shows until you add the file.

After deploy: submit /sitemap.xml in Google Search Console.
