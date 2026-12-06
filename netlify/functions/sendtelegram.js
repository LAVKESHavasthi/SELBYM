/* ISKILEE Telegram sender (v11). Uses the SAME Netlify environment variables as before:
     TG_BOT_TOKEN + TG_CHAT_ID  -> FIRST bot  ("activity", the challenge bot)
     ORDER_BOT    + ORDER_ID    -> SECOND bot ("order", your own Telegram)
   Each form type goes to exactly ONE bot. Nothing else is accepted:
     SECOND bot (yours) : contact  (Contact details, with an optional image/PDF file)
                          gift     (7th day streak completed: gift application)
     FIRST bot          : challenge (Challenge entry)
                          play      (Apply for play with me)
                          hall      (Hall of Fame submission)
                          + the daily Today Key and 7th day gift code at 00:00 IST (sent by dailycodes.mjs)
   Change the table below to move a form to the other bot. */
const ROUTES = { challenge: 'activity', play: 'activity', hall: 'activity', contact: 'order', gift: 'order' };
const MAX_FILE = 5 * 1024 * 1024; /* the file must be LESS than 5 MB */

/* tiny multipart/form-data parser (no packages needed) */
function parseMultipart(buf, ct) {
  const m = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(ct || '');
  if (!m) throw new Error('No multipart boundary');
  const b = Buffer.from('--' + (m[1] || m[2]).trim());
  const out = { fields: {}, file: null };
  let pos = buf.indexOf(b);
  while (pos !== -1) {
    const start = pos + b.length;
    if (buf.slice(start, start + 2).toString() === '--') break;
    const hEnd = buf.indexOf('\r\n\r\n', start);
    if (hEnd === -1) break;
    const next = buf.indexOf(b, hEnd + 4);
    if (next === -1) break;
    const head = buf.slice(start, hEnd).toString('utf8');
    const body = buf.slice(hEnd + 4, next - 2); /* drop the CRLF before the next boundary */
    const name = (/name="([^"]*)"/i.exec(head) || [])[1];
    const fn = (/filename="([^"]*)"/i.exec(head) || [])[1];
    if (name) { if (fn !== undefined) { if (body.length) out.file = { name: fn, data: body }; } else out.fields[name] = body.toString('utf8'); }
    pos = next;
  }
  return out;
}
/* what the file REALLY is (the name and the browser's type are not trusted) */
function sniff(b) {
  if (b.length < 12) return null;
  if (b.slice(0, 4).toString('latin1') === '%PDF') return { mime: 'application/pdf', ext: 'pdf' };
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { mime: 'image/jpeg', ext: 'jpg' };
  if (b.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { mime: 'image/png', ext: 'png' };
  if (b.slice(0, 4).toString('latin1') === 'RIFF' && b.slice(8, 12).toString('latin1') === 'WEBP') return { mime: 'image/webp', ext: 'webp' };
  if (b.slice(0, 3).toString('latin1') === 'GIF') return { mime: 'image/gif', ext: 'gif' };
  return null;
}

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
      first_bot_ready: !!(bots.activity.token && bots.activity.chat),
      second_bot_ready: !!(bots.order.token && bots.order.chat),
      routes: ROUTES, max_file_bytes: MAX_FILE, node: process.version }) };
  }
  if (e.httpMethod !== 'POST') return { statusCode: 405, body: 'POST only' };
  try {
    const org = (e.headers && (e.headers.origin || e.headers.referer)) || '';
    const allow = v(E.ALLOWED_ORIGIN); /* optional: set ALLOWED_ORIGIN = your domain, e.g. selbyme.netlify.app */
    if (allow && org && !org.includes(allow)) return { statusCode: 403, body: 'Forbidden' };

    const ct = (e.headers && (e.headers['content-type'] || e.headers['Content-Type'])) || '';
    let text = '', type = '', file = null;
    if (/multipart\/form-data/i.test(ct)) {
      const raw = Buffer.from(e.body || '', e.isBase64Encoded ? 'base64' : 'binary');
      const p = parseMultipart(raw, ct);
      text = p.fields.text || ''; type = p.fields.type || ''; file = p.file;
    } else {
      const j = JSON.parse(e.body || '{}'); text = j.text || ''; type = j.type || '';
    }
    const key = ROUTES[type];
    if (!key) return { statusCode: 400, body: 'Unknown form type' };
    if (file && type !== 'contact') file = null; /* only the contact form may carry a file */
    let info = null;
    if (file) {
      if (file.data.length >= MAX_FILE) return { statusCode: 413, body: 'File must be less than 5 MB' };
      info = sniff(file.data);
      if (!info) return { statusCode: 415, body: 'Only images (JPG, PNG, WEBP, GIF) and PDF files are allowed' };
    }
    text = String(text).replace(/<(?!\/?(b|i|u|code)>)/g, '&lt;'); /* only simple bold/italic tags allowed */
    const b = bots[key];
    if (!b.token || !b.chat) return { statusCode: 500, body: 'Missing Netlify env vars for ' + key + ' bot: ' + b.vars };
    const ip = (e.headers && e.headers['x-nf-client-connection-ip']) || '';
    const msg = String(text).slice(0, 3800) + (ip ? '\n\n📍 <b>IP:</b> ' + ip : '') + (info ? '\n\n📎 <b>Attachment:</b> ' + info.ext.toUpperCase() + ' file (' + Math.round(file.data.length / 1024) + ' KB), sent next' : '');
    const api = (m) => 'https://api.telegram.org/bot' + b.token + '/' + m;
    const send = (body) => fetch(api('sendMessage'), { method: 'POST', headers: H, body: JSON.stringify(body) });
    let r = await send({ chat_id: b.chat, text: msg, parse_mode: 'HTML' });
    if (r.status === 400) r = await send({ chat_id: b.chat, text: msg.replace(/<[^>]+>/g, '') });
    if (!r.ok) { const j = await r.json().catch(() => ({})); return { statusCode: 502, body: key + ' bot: Telegram said "' + (j.description || r.status) + '"' }; }
    if (file) {
      const fd = new FormData();
      fd.append('chat_id', b.chat);
      fd.append('caption', '📎 Attachment from the website contact form');
      fd.append('document', new Blob([file.data], { type: info.mime }), 'attachment-' + Date.now() + '.' + info.ext);
      const d = await fetch(api('sendDocument'), { method: 'POST', body: fd });
      if (!d.ok) { const j = await d.json().catch(() => ({})); return { statusCode: 502, body: 'Message sent but the file failed: ' + (j.description || d.status) }; }
    }
    return { statusCode: 200, body: 'ok' };
  } catch (err) { return { statusCode: 500, body: 'Function error: ' + err.message }; }
};
