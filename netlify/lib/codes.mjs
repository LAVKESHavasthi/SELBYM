/* ISKILEE daily codes (shared by daycode.mjs and dailycodes.mjs).
   Nothing is stored anywhere. Each day's codes are made from a secret + the IST date with HMAC-SHA256,
   so they look random, nobody can guess them without the secret, and every server run gets the same answer.
   The date flips at 00:00 India time (IST = UTC+5:30), so the codes change at midnight by themselves. */
import { createHmac, createHash, timingSafeEqual } from 'node:crypto';

export const istDate = (ms = Date.now()) => new Date(ms + 330 * 60000).toISOString().slice(0, 10);

/* Secret: set CODE_SECRET in Netlify (any long random text). If you do not, a secret is derived from your two bot tokens,
   which are already secret. Changing the secret changes every future code. */
export function getSecret(env) {
  const s = String(env.CODE_SECRET || '').trim();
  if (s) return s;
  const t = String(env.TG_BOT_TOKEN || '').trim() + '|' + String(env.ORDER_BOT || '').trim();
  if (t.length < 20) return '';
  return createHash('sha256').update('iskilee-codes|' + t).digest('hex');
}

const mac = (secret, label, date) => createHmac('sha256', secret).update(label + '|' + date).digest();

/* 5-digit Today Key, 10000 to 99999 */
export const dailyKey = (secret, date) => String((mac(secret, 'key', date).readUIntBE(0, 6) % 90000) + 10000);

/* 7th day gift code, like ISK-7KQ4-M9XD (letters and numbers that cannot be mixed up) */
export function giftCode(secret, date) {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; /* 32 characters, no 0 O 1 I */
  const b = mac(secret, 'gift', date);
  let s = '';
  for (let i = 0; i < 8; i++) s += A[b[i] % 32];
  return 'ISK-' + s.slice(0, 4) + '-' + s.slice(4);
}

export function safeEqual(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
}

export const dayDiff = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);

/* The Telegram message you receive at 00:00 IST. It goes to the FIRST bot (TG_BOT_TOKEN + TG_CHAT_ID), the same one as the challenge entries. */
export function dailyMessage(secret, date) {
  return [
    '🔐 <b>ISKILEE codes for ' + date + '</b> (valid from 00:00 to 23:59 IST)',
    '🔑 <b>Today Key (stream mission):</b> <code>' + dailyKey(secret, date) + '</code>',
    '🎁 <b>7th day gift code:</b> <code>' + giftCode(secret, date) + '</code>',
    'ℹ️ Say the Today Key on the 9-11:30 PM live stream. The gift code is shown to a player on the day they reach day 7 and stays valid for their gift form for 3 days. New codes arrive here at 00:00 IST.'
  ].join('\n\n');
}

export async function sendToFirstBot(env, text) {
  const token = String(env.TG_BOT_TOKEN || '').trim(), chat = String(env.TG_CHAT_ID || '').trim();
  if (!token || !chat) throw new Error('TG_BOT_TOKEN / TG_CHAT_ID missing in Netlify');
  const r = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML' })
  });
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error('Telegram said: ' + (j.description || r.status)); }
}
