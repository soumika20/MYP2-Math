// Vercel serverless function: live exam progress.
// POST = the exam saves its progress. GET ?settings=1 = the exam reads the question count and time.
// GET = the parent dashboard reads progress, PUT = it saves settings. Both need the code in PARENT_CODE.
// Needs an Upstash Redis database connected to the project (it adds the URL and token variables itself).
const crypto = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const WEEK = 7 * 24 * 3600;

async function redis(cmds) {
  const r = await fetch(URL_.replace(/\/$/, '') + '/pipeline', {
    method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('database ' + r.status);
  return (await r.json()).map(x => { if (x.error) throw new Error('database error'); return x.result; });
}
const same = (a, b) => crypto.timingSafeEqual(crypto.createHash('sha256').update(a).digest(), crypto.createHash('sha256').update(b).digest());
const int = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
const text = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');

// Keep only the fields we know, with size limits. Anyone can call POST, so nothing in it is trusted.
function clean(b) {
  if (!b || typeof b !== 'object' || !/^[a-z0-9]{16,32}$/.test(b.id || '') || !Array.isArray(b.qs) || !b.qs.length || b.qs.length > 60) return null;
  if (!int(b.i, b.qs.length - 1) || !int(b.left, 600)) return null;
  const marks = ['ok', 'part', 'wrong', 'blank', ''];
  return { id: b.id, i: b.i, left: b.left, done: b.done ? 1 : 0, retest: b.retest ? 1 : 0,
    evn: int(b.evn, 9999) ? b.evn : 0, sh: int(b.sh, 9999) ? b.sh : 0, nofs: b.nofs ? 1 : 0,
    ev: (Array.isArray(b.ev) ? b.ev.slice(-30) : []).filter(e => e && ['hide', 'blur', 'fs', 'reload', 'shot'].includes(e.k) && int(e.q, 59) && int(e.ago, 864000) && (e.s === -1 || int(e.s, 864000)))
      .map(e => ({ k: e.k, q: e.q, s: e.s, at: Date.now() - e.ago * 1000 })),
    q: text(b.q, 400), chosen: text(b.chosen, 400),
    qs: b.qs.map(x => ({ s: int(x && x.s, 6) ? x.s : 0, m: marks.includes(x && x.m) ? x.m : '' })) };
}

const LIMITS = { n: [5, 50], sec: [30, 600] };
function settings(b) {
  const ok = k => b && Number.isInteger(b[k]) && b[k] >= LIMITS[k][0] && b[k] <= LIMITS[k][1];
  return ok('n') && ok('sec') ? { n: b.n, sec: b.sec } : null;
}
const parse = r => (typeof r === 'string' ? JSON.parse(r) : r);

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOKEN) return res.status(503).json({ error: 'setup', missing: 'database' });
  const ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim().slice(0, 60);
  const now = Date.now();
  try {
    if (req.method === 'POST') {
      const p = clean(req.body);
      if (!p) return res.status(400).json({ error: 'bad progress' });
      const k = 'rate:post:' + ip;
      const [n] = await redis([['INCR', k], ['EXPIRE', k, 600, 'NX']]);
      if (n > 400) return res.status(429).json({ error: 'too many' });
      await redis([['SET', 'exam:' + p.id, JSON.stringify({ ...p, t: now }), 'EX', WEEK], ['ZADD', 'exams', now, p.id], ['ZREMRANGEBYRANK', 'exams', 0, -21], ['EXPIRE', 'exams', WEEK]]);
      return res.status(200).json({ ok: 1 });
    }
    if (req.method === 'GET' && /[?&]settings=1/.test(req.url || '')) {
      return res.status(200).json({ settings: settings(parse((await redis([['GET', 'settings']]))[0])) });
    }
    if (req.method === 'GET' || req.method === 'PUT') {
      const want = process.env.PARENT_CODE || '';
      if (want.length < 8) return res.status(503).json({ error: 'setup', missing: 'code' });
      const k = 'rate:code:' + ip, [bad] = await redis([['GET', k]]);
      if (Number(bad) >= 10) return res.status(429).json({ error: 'too many' });
      if (!same(String(req.headers['x-parent-code'] || ''), encodeURIComponent(want))) {
        await redis([['INCR', k], ['EXPIRE', k, 900, 'NX']]);
        return res.status(401).json({ error: 'code' });
      }
      if (req.method === 'PUT') {
        const s = settings(req.body);
        if (!s) return res.status(400).json({ error: 'bad settings' });
        await redis([['SET', 'settings', JSON.stringify(s)]]);
        return res.status(200).json({ settings: s });
      }
      const [ids, set] = await redis([['ZREVRANGE', 'exams', 0, 9], ['GET', 'settings']]);
      const rows = ids.length ? (await redis([['MGET', ...ids.map(i => 'exam:' + i)]]))[0] : [];
      return res.status(200).json({ now, settings: settings(parse(set)), exams: rows.filter(Boolean).map(parse) });
    }
    return res.status(405).json({ error: 'GET, POST or PUT only' });
  } catch (e) { return res.status(502).json({ error: 'database' }); }
};
