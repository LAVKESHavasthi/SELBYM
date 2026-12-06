/* ISKILEE daily code checker. Codes are never stored in the website files.
     POST {a:"key", code:"12345"}   -> {ok:true|false}   checks today's Today Key (IST date)
     GET  ?a=gift&d=YYYY-MM-DD      -> {code, d}         7th day gift code for the day the player reached day 7
                                                         (today or up to 2 days back; anything else gets today's code)
     GET  ?admin=PASSWORD[&send=1]  -> today's codes (needs the ADMIN_PASS variable). send=1 also re-sends them to your first Telegram bot.
   Env: CODE_SECRET (optional), ADMIN_PASS (optional), ALLOWED_ORIGIN (optional). */
import { istDate, getSecret, dailyKey, giftCode, safeEqual, dayDiff, dailyMessage, sendToFirstBot } from '../lib/codes.mjs';

const H = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: H });
const tries = new Map(); /* best-effort limit per server instance: wrong keys per IP */
const MAX_WRONG = 12, WINDOW = 10 * 60 * 1000;

export default async (req) => {
  const E = process.env;
  const url = new URL(req.url);
  const secret = getSecret(E);
  if (!secret) return J({ error: 'Server not set up: add CODE_SECRET in Netlify.' }, 500);

  const allow = String(E.ALLOWED_ORIGIN || '').trim();
  const org = req.headers.get('origin') || req.headers.get('referer') || '';
  if (allow && org && !org.includes(allow)) return J({ error: 'Forbidden' }, 403);

  const today = istDate();

  if (req.method === 'GET') {
    const admin = url.searchParams.get('admin');
    if (admin !== null) {
      const pass = String(E.ADMIN_PASS || '').trim();
      if (!pass || !safeEqual(admin, pass)) return J({ error: 'Not allowed' }, 403);
      const out = { date: today, key: dailyKey(secret, today), gift: giftCode(secret, today) };
      if (url.searchParams.get('send') === '1') {
        try { await sendToFirstBot(E, dailyMessage(secret, today)); out.sent = true; } catch (err) { out.sent = false; out.error = err.message; }
      }
      return J(out);
    }
    if (url.searchParams.get('a') === 'gift') {
      let d = url.searchParams.get('d') || '';
      const age = /^\d{4}-\d{2}-\d{2}$/.test(d) ? dayDiff(d, today) : -1;
      if (age < 0 || age > 2) d = today;
      return J({ code: giftCode(secret, d), d });
    }
    return J({ ok: true, date: today });
  }

  if (req.method === 'POST') {
    let b = {};
    try { b = await req.json(); } catch (_) { return J({ error: 'Bad request' }, 400); }
    if (b.a !== 'key') return J({ error: 'Bad request' }, 400);
    const ip = req.headers.get('x-nf-client-connection-ip') || 'x';
    const now = Date.now();
    let t = tries.get(ip);
    if (!t || now - t.t > WINDOW) t = { n: 0, t: now };
    if (t.n >= MAX_WRONG) return J({ ok: false, wait: true, error: 'Too many wrong tries. Wait 10 minutes.' }, 429);
    const code = String(b.code || '').replace(/\D/g, '').slice(0, 5);
    const ok = code.length === 5 && safeEqual(code, dailyKey(secret, today));
    if (!ok) { t.n++; tries.set(ip, t); if (tries.size > 5000) tries.clear(); } else tries.delete(ip);
    return J({ ok });
  }
  return J({ error: 'Method not allowed' }, 405);
};
