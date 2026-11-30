/* ISKILEE Telegram sender. Uses the SAME Netlify environment variables as your old site:
   TG_BOT_TOKEN + TG_CHAT_ID  -> "activity" bot
   ORDER_BOT   + ORDER_ID     -> "order" bot
   The site sends {text, bot:"activity"|"order"}. Without "bot", the old rule applies:
   text containing "Activity Notification" -> activity bot, anything else -> order bot. */
exports.handler = async (e) => {
  const H = { 'Content-Type': 'application/json' };
  const v = (x) => (x || '').trim();
  const E = process.env;
  const bots = {
    activity: { token: v(E.TG_BOT_TOKEN), chat: v(E.TG_CHAT_ID), vars: 'TG_BOT_TOKEN / TG_CHAT_ID' },
    order: { token: v(E.ORDER_BOT), chat: v(E.ORDER_ID), vars: 'ORDER_BOT / ORDER_ID' }
  };
  /* Open /.netlify/functions/sendtelegram in a browser to check setup (secrets are never shown) */
  if (e.httpMethod === 'GET') {
    return { statusCode: 200, headers: H, body: JSON.stringify({
      activity_bot_ready: !!(bots.activity.token && bots.activity.chat),
      order_bot_ready: !!(bots.order.token && bots.order.chat),
      node: process.version }) };
  }
  if (e.httpMethod !== 'POST') return { statusCode: 405, body: 'POST only' };
  try {
    const org = (e.headers && (e.headers.origin || e.headers.referer)) || '';
    const allow = v(E.ALLOWED_ORIGIN); /* optional: set ALLOWED_ORIGIN = your domain, e.g. selbyme.netlify.app */
    if (allow && org && !org.includes(allow)) return { statusCode: 403, body: 'Forbidden' };
    let { text = '', bot } = JSON.parse(e.body || '{}');
    text = String(text).replace(/<(?!\/?(b|i|u|code)>)/g, '&lt;'); /* only simple bold/italic tags allowed */
    const key = bots[bot] ? bot : (String(text).includes('Activity Notification') ? 'activity' : 'order');
    const b = bots[key];
    if (!b.token || !b.chat) return { statusCode: 500, body: 'Missing Netlify env vars for ' + key + ' bot: ' + b.vars };
    const ip = (e.headers && e.headers['x-nf-client-connection-ip']) || '';
    const msg = String(text).slice(0, 3800) + (ip ? '\n\n📍 <b>IP:</b> ' + ip : '');
    const send = (body) => fetch('https://api.telegram.org/bot' + b.token + '/sendMessage', { method: 'POST', headers: H, body: JSON.stringify(body) });
    let r = await send({ chat_id: b.chat, text: msg, parse_mode: 'HTML' });
    if (r.status === 400) r = await send({ chat_id: b.chat, text: msg.replace(/<[^>]+>/g, '') });
    if (!r.ok) { const j = await r.json().catch(() => ({})); return { statusCode: 502, body: key + ' bot: Telegram said "' + (j.description || r.status) + '"' }; }
    return { statusCode: 200, body: 'ok' };
  } catch (err) { return { statusCode: 500, body: 'Function error: ' + err.message }; }
};
