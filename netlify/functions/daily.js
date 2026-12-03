/* ISKILEE Daily Zone server (v11). Keeps the Today Key and the gift code OUT of the public website files.
     POST {a:"key", k:"12345"}  -> {ok:true|false}           (checks today's key)
     GET  ?g=1                  -> {code:"..."}              (gift code, shown only after a 7-day streak in the page)
     GET  (no params)           -> {key_ready, gift_ready}   (open it in a browser to test the setup)
   Secrets come from netlify/functions/secrets.js, or from Netlify env vars DAILY_KEY / GIFT_CODE (env wins). */
const SEC = require('./secrets.js');
const bad = new Map(); /* best-effort brake against guessing (resets when the function sleeps) */
exports.handler = async (e) => {
  const H = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  const E = process.env, v = (x) => String(x == null ? '' : x).trim();
  const key = v(E.DAILY_KEY || SEC.key), gift = String(E.GIFT_CODE || SEC.giftCode || '');
  const org = (e.headers && (e.headers.origin || e.headers.referer)) || '', allow = v(E.ALLOWED_ORIGIN);
  if (allow && org && !org.includes(allow)) return { statusCode: 403, headers: H, body: '{"ok":false}' };
  if (e.httpMethod === 'GET') {
    const q = e.queryStringParameters || {};
    if (q.g) return { statusCode: 200, headers: H, body: JSON.stringify({ code: gift }) };
    return { statusCode: 200, headers: H, body: JSON.stringify({ key_ready: /^\d{5}$/.test(key), gift_ready: !!gift }) };
  }
  if (e.httpMethod !== 'POST') return { statusCode: 405, headers: H, body: '{"ok":false}' };
  try {
    const ip = (e.headers && (e.headers['x-nf-client-connection-ip'] || e.headers['x-forwarded-for'])) || 'x', now = Date.now();
    const r = bad.get(ip) || { n: 0, t: now };
    if (now - r.t > 600000) { r.n = 0; r.t = now; }
    if (r.n >= 15) return { statusCode: 429, headers: H, body: '{"ok":false,"wait":true}' };
    const j = JSON.parse(e.body || '{}');
    if (j.a !== 'key') return { statusCode: 400, headers: H, body: '{"ok":false}' };
    if (!/^\d{5}$/.test(key)) return { statusCode: 500, headers: H, body: '{"ok":false,"setup":true}' };
    const ok = v(j.k) === key;
    if (!ok) { r.n++; bad.set(ip, r); }
    return { statusCode: 200, headers: H, body: JSON.stringify({ ok }) };
  } catch (err) { return { statusCode: 400, headers: H, body: '{"ok":false}' }; }
};
