/* ISKILEE image download helper.
   The gallery "Download" button calls /.netlify/functions/download?u=<image url>&n=<file name>
   It fetches ONLY images from the allowed hosts below and returns them as a file download,
   so the browser saves the picture instead of opening it (works even when the image host blocks cross-site fetch). */
const ALLOW = [{ host: 'wallpapers.com', path: '/images/' }];
exports.handler = async (e) => {
  try {
    const q = e.queryStringParameters || {};
    const u = new URL(String(q.u || ''));
    const ok = u.protocol === 'https:' && !u.username && !u.password && ALLOW.some(a => u.hostname === a.host && u.pathname.startsWith(a.path));
    if (!ok) return { statusCode: 400, body: 'Image source not allowed' };
    const r = await fetch(u.href, { headers: { 'User-Agent': 'Mozilla/5.0 ISKILEE-gallery', Referer: 'https://' + u.hostname + '/' } });
    if (!r.ok) return { statusCode: 502, body: 'Image host answered ' + r.status };
    const type = r.headers.get('content-type') || 'image/jpeg';
    if (!/^image\//.test(type)) return { statusCode: 415, body: 'Not an image' };
    const buf = Buffer.from(await r.arrayBuffer());
    if (!q.inline && buf.length > 4.5 * 1024 * 1024) return { statusCode: 413, body: 'Image too large for the helper, use the source page' };
    const ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : 'jpg';
    const name = String(q.n || 'free-fire').replace(/[^a-z0-9-_]/gi, '-').slice(0, 80) || 'free-fire';
    return { statusCode: 200, isBase64Encoded: true, body: buf.toString('base64'),
      headers: { 'Content-Type': type, 'Content-Disposition': (q.inline ? 'inline' : 'attachment; filename="' + name + '.' + ext + '"'), 'Cache-Control': 'public, max-age=86400' } };
  } catch (err) { return { statusCode: 400, body: 'Bad request' }; }
};
