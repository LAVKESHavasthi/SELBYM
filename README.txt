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

--- v7 CHANGES ---
Profile pop-up (name + YouTube, optional, auto-fills forms) | streak 1-7 then resets on day 8 | day 7 = gift code + Apply for gift (Telegram)
Daily mission: open site 5 times x 2 minutes (progress bar bottom-left) | Spin: Players, Chances, Rupees, Diamonds, Squad, Duo
Tools: 58 name designs | New Games page (Iskilee Dash, Headshot Rush) with coins, high score, share
Gift code is in config.js (daily.giftCode). Optional: set Netlify env ALLOWED_ORIGIN to your domain to block outside spam to the Telegram function.
After editing config.js or posts.js run:  node build.js

--- v8 CHANGES ---
Daily Zone: the daily check-in (streak) unlocks only after ALL 5 missions are done (quiz, guide, stream, 5 visits, one game). Enforced in app.js checkin(), not only on the button.
Games: 19 big-screen 16:9 games (hi-DPI canvas, 120 Hz physics step, mouse/touch/keyboard, fullscreen (F), pause (P), sound toggle). Files: games.js (engine), games-a.js, games-b.js.
Gallery: 26 Free Fire HD images with source link on every picture, lightbox with prev/next, Download button.
  Images are linked from wallpapers.com (not copied). Add more in config.js -> gallery.
  netlify/functions/download.js makes the Download button save the file (allow-listed to wallpapers.com/images/ only). Deploy with GitHub/Netlify CLI like the Telegram function.
  4K versions: open each picture's Source page. wallpapers.com offers larger sizes there (higher sizes may need their Premium).
After editing config.js or posts.js run: node build.js

--- v9 CHANGES ---
Today Key mission (Daily Zone): users enter a 5-digit key said on the 9-11:30 PM live stream (+10 points). Change it every day in config.js -> daily.key (leave "" to hide the mission). Today's key: 64924.
   Saved streaks, points and coins are untouched (the mission only adds a new daily item; it is required for the check-in like the other missions).
Gallery fix: pictures are now loaded through /.netlify/functions/download?i=1 (sends the right Referer), then directly, then a placeholder. Deploy with GitHub/Netlify CLI so the function goes live.
