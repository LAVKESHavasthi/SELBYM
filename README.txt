ISKILEE website v6 - setup

DEPLOY: same as before (GitHub -> Netlify, or "netlify deploy --prod"). Plain drag-and-drop does not deploy the Telegram function.
TELEGRAM: unchanged. Uses your old Netlify variables TG_BOT_TOKEN, TG_CHAT_ID, ORDER_BOT, ORDER_ID.
  Challenge entries -> both bots. Contact, Hall of Fame -> activity bot (change in config.js: contactBots).
  Test: open /.netlify/functions/sendtelegram -> both should say true.

DAILY WORK (2 minutes) - edit config.js (and the Today Key in netlify/functions/secrets.js, see v11):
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
Today Key mission (Daily Zone): users enter a 5-digit key said on the 9-11:30 PM live stream (+10 points). (v11: the key moved to netlify/functions/secrets.js, see the v11 notes below.)
   Saved streaks, points and coins are untouched (the mission only adds a new daily item; it is required for the check-in like the other missions).
Gallery fix: pictures are now loaded through /.netlify/functions/download?i=1 (sends the right Referer), then directly, then a placeholder. Deploy with GitHub/Netlify CLI so the function goes live.

--- v10 CHANGES ---
SAFE: saved data is untouched. Streak, points, coins, scores and the profile still use the same browser key (isk_v7). New features use their own keys (isk_hub_v1 = Player Hub, isk_gdiff = game difficulty).

1. GAMES (all 19 tested with a bot for crashes, none found). Engine fixes: a quick tap after Game Over no longer restarts the game before you see your score; tap the screen to resume a paused game; fullscreen cleanup on exit (also Safari); pause only while a game is running. New: Difficulty (Easy / Normal / Hard) above the game screen. Easy is slower with fewer coins, Hard is faster with more coins. The daily coin limit still applies.
2. CONTACT: optional attachment (JPG, PNG, WEBP, GIF or PDF, smaller than 5 MB). The server checks the REAL file type, not just the name. A phone photo over 5 MB is shrunk in the browser automatically. The file reaches you in Telegram as a document after the message.
3. NEW "Player Hub" page (hub.html, in the menu): a new Free Fire training drill every day (+15 points when all 3 steps are done), a Match Journal (K/D, win rate, average placement, kills chart, weekly kills goal, backup and restore), and 13 Badges. Add your own drills in hub.js (list DR).
4. CHALLENGE page now has two forms: "Challenge entry" and "Apply for play with me" (name, YouTube handle, Free Fire UID, optional message). Link straight to it with challenge.html#play
5. GALLERY on phones: the real cause was the fade-in effect. The gallery block is so tall on a phone that the page never counted it as "seen" and kept it invisible. Fixed, plus a stronger image loader and a layout that works on older phone browsers.
6. TELEGRAM, two bots, strict routing (edit ROUTES at the top of netlify/functions/sendtelegram.js):
   FIRST bot  (TG_BOT_TOKEN + TG_CHAT_ID): Challenge entry, Apply for play with me
   SECOND bot (ORDER_BOT + ORDER_ID)     : 7th day streak gift code application, Contact details (+ file)
   The Hall of Fame streak card also goes to the SECOND bot (it was not on your list). To move it, change hall:'order' to hall:'activity' in ROUTES.
   Test: open /.netlify/functions/sendtelegram -> first_bot_ready and second_bot_ready should say true.
Deploy with GitHub/Netlify CLI so the function updates (drag and drop does not deploy functions). After editing config.js or posts.js run: node build.js

--- v11 CHANGES (bug fixes) ---
1. FIXED crash: after a 7-day streak the Daily Zone page stopped loading (quiz, codes, stream card, forms all dead). Now works.
2. 7-DAY CYCLE: streak runs 1 to 7 only. Day 7 = gift code. On day 8 the streak shows 0 and the next check-in is Day 1 again, automatically (even if the gift form was never sent). "Best" is kept. After you send the gift form, the gift box disappears the next day.
3. SECRET Today Key + gift code: they are no longer in the public config.js. Edit them in netlify/functions/secrets.js (key = exactly 5 digits) and deploy. The key is checked on the server (netlify/functions/daily.js). Optional: set Netlify env vars DAILY_KEY / GIFT_CODE instead (env wins).
   Test: open /.netlify/functions/daily -> key_ready and gift_ready should say true. The Today Key mission needs this function deployed (GitHub/Netlify CLI, not drag-and-drop).
   Wrong keys are slowed down: 15 wrong tries in 10 minutes = wait. netlify.toml now hides /netlify/* and README.txt from visitors.
4. UID: optional Free Fire UID in the first-visit profile popup (also editable from Daily Zone > Profile). It auto-fills every UID box. UID boxes now exist in: Challenge entry (optional), Apply for play with me (required, as before), 7-day gift form (optional), Hall of Fame form (optional). Digits only, 5 to 15.
5. Several tabs open: progress is synced between tabs, so one old tab can no longer overwrite missions or points done in another.
6. Wrong phone clock: the "newest date seen" is only saved after the server clock is confirmed, so a phone set to a wrong future date can no longer lock a player's streak.
7. A Daily Zone page left open past midnight (IST) reloads itself for the new day.
8. Today Key mission counts as the 6th mission (quiz, guide, stream, 5 visits, one game, Today Key). Keep it off with keyOn:false in config.js -> daily.
After editing config.js or posts.js run:  node build.js
