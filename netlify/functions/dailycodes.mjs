/* Runs by itself every day at 00:00 India time (18:30 UTC the day before) and sends the new Today Key
   and 7th day gift code to your FIRST Telegram bot (the challenge one).
   Scheduled functions run only on the published (production) deploy. Nothing to click. */
import { istDate, getSecret, dailyMessage, sendToFirstBot } from '../lib/codes.mjs';

export default async () => {
  const secret = getSecret(process.env);
  if (!secret) { console.error('No secret: set CODE_SECRET (or the bot token variables) in Netlify.'); return; }
  const date = istDate();
  await sendToFirstBot(process.env, dailyMessage(secret, date));
  console.log('Daily codes sent for', date);
};

export const config = { schedule: '30 18 * * *' };
