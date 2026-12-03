/* ISKILEE secrets (server only). This file is NEVER served to visitors (netlify.toml blocks /netlify/*).
   Change the Today Key here every day, then deploy again.
   Optional: instead of this file you can set Netlify environment variables DAILY_KEY and GIFT_CODE (they win over this file). */
module.exports = {
  key: "53548",                         /* TODAY KEY: exactly 5 digits. Say it on the 9-11:30 PM live stream. */
  giftCode: "LOVE_U_ISKILEE_BHAI_🥰🤣"  /* secret code shown after a 7-day streak */
};
