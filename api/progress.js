// Vercel serverless function: student logins, exam settings and live exam progress.
// Public:  GET ?settings=1&kid=k1  question count, time, and which logins exist
//          POST ?login=1           username and password -> token
//          POST ?report=1          a finished exam, kept for a year so the parent can open the full report
//          GET ?mine=list          a signed-in student's own past reports (?mine=<id> is one report)
//          POST                    an exam saves its progress (needs a token once that student has a login)
// Parent (header x-parent-code = PARENT_CODE):  GET  everything for the dashboard (?reports=1 adds the list of past
//          reports, ?report=<id>&kid=k1 is one report),  PUT  settings and logins,  PUT ?pause=1  pause, resume or end an exam
// Needs an Upstash Redis database connected to the project (it adds the URL and token variables itself).
const crypto = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const WEEK = 7 * 24 * 3600;
const KIDS = { k1: 'maths', k2: 'bio' };

async function redis(cmds) {
  const r = await fetch(URL_.replace(/\/$/, '') + '/pipeline', {
    method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('database ' + r.status);
  return (await r.json()).map(x => { if (x.error) throw new Error('database error'); return x.result; });
}
const sha = v => crypto.createHash('sha256').update(String(v)).digest();
const same = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));
const int = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
const text = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const parse = r => (typeof r === 'string' ? JSON.parse(r) : r);
const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 32).toString('hex');
// The token stops working as soon as the password changes.
const sign = (id, k) => id + '.' + crypto.createHmac('sha256', TOKEN).update(id + '.' + k.hash).digest('hex');

function settings(b) {
  return b && int(b.n, 50) && b.n >= 5 && int(b.sec, 600) && b.sec >= 30 ? { n: b.n, sec: b.sec, hard: int(b.hard, 2) ? b.hard : 0 } : null;
}
async function loadKids() {
  const [a, b, old] = await redis([['GET', 'kid:k1'], ['GET', 'kid:k2'], ['GET', 'settings']]);
  const k1 = parse(a) || {}, k2 = parse(b) || {};
  if (!settings(k1)) Object.assign(k1, settings(parse(old)) || {});
  return { k1, k2 };
}
const tokenKid = (t, kids) => {
  const id = String(t || '').split('.')[0];
  return KIDS[id] && Object.hasOwn(KIDS, id) && kids[id].hash && same(t, sign(id, kids[id])) ? id : null;
};

// Which student a progress update or report belongs to. An exam that has started keeps its student even if the password is
// changed meanwhile: its id is a long random secret that only that browser knows.
async function examKid(token, id) {
  const kids = await loadKids(), kid = tokenKid(token, kids);
  if (kid) return kid;
  if (!token && !kids.k1.hash) return 'k1';
  const old = parse((await redis([['GET', 'exam:' + id]]))[0]);
  return token && old && Object.hasOwn(KIDS, old.kid) ? old.kid : null;
}

// Keep only the fields we know, with size limits. Nothing in a POST is trusted.
function clean(b) {
  if (!b || typeof b !== 'object' || !/^[a-z0-9]{16,32}$/.test(b.id || '') || !Array.isArray(b.qs) || !b.qs.length || b.qs.length > 100) return null;
  if (!int(b.i, b.qs.length - 1) || !int(b.left, 600)) return null;
  const marks = ['ok', 'part', 'wrong', 'blank', ''];
  return { id: b.id, i: b.i, left: b.left, done: b.done ? 1 : 0, retest: b.retest ? 1 : 0, mk: b.mk ? 1 : 0, hd: int(b.hd, 2) ? b.hd : 0,
    evn: int(b.evn, 9999) ? b.evn : 0, sh: int(b.sh, 9999) ? b.sh : 0, nofs: b.nofs ? 1 : 0, pz: int(b.pz, 2) ? b.pz : 0,
    ev: (Array.isArray(b.ev) ? b.ev.slice(-30) : []).filter(e => e && ['hide', 'blur', 'fs', 'reload', 'shot'].includes(e.k) && int(e.q, 99) && int(e.ago, 864000) && (e.s === -1 || int(e.s, 864000)))
      .map(e => ({ k: e.k, q: e.q, s: e.s, at: Date.now() - e.ago * 1000 })),
    q: text(b.q, 600), chosen: text(b.chosen, 600),
    qs: b.qs.map(x => ({ s: int(x && x.s, 9) ? x.s : 0, m: marks.includes(x && x.m) ? x.m : '', ...(x && /^\d{1,2}[a-d]$/.test(x.p) ? { p: x.p } : {}) })) };  // p = part, such as 2b
}

async function saveReport(b, kid, res) {
  const num = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
  const ok = b && typeof b === 'object' && /^[a-z0-9]{16,32}$/.test(b.id || '') && Array.isArray(b.qs) && b.qs.length > 0 && b.qs.length <= 100
    && Array.isArray(b.a) && b.a.length === b.qs.length && num(b.sc, -100, 400) && num(b.max, 1, 400) && num(b.t, 1.7e12, Date.now() + 864e5);
  if (!ok) return res.status(400).json({ error: 'bad report' });
  const { id, t, evn, sh, mk, retest, qs, a, sc, max } = b, body = JSON.stringify({ id, t, evn, sh, mk, retest, end: b.end ? 1 : 0, sc, max, qs, a });
  if (body.length > 400000) return res.status(400).json({ error: 'too big' });
  // The dashboard cleans the text again before showing it. The first copy of a report is the one that is kept.
  const list = 'reports:' + kid, key = 'report:' + kid + ':' + id;
  const kept = parse((await redis([['SET', key, body, 'EX', 365 * 24 * 3600, 'NX'], ['GET', key]]))[1]);
  await redis([['ZADD', list, kept.t, [id, kept.t, kept.sc, kept.max, kept.retest ? 1 : 0].join('|')], ['ZREMRANGEBYRANK', list, 0, -51]]);
  return res.status(200).json({ ok: 1 });
}
const reportRow = m => { const [id, t, sc, max, retest] = String(m).split('|'); return { id, t: +t, sc: +sc, max: +max, retest: +retest }; };

async function saveKid(b, res) {
  if (!b || !Object.hasOwn(KIDS, String(b.kid))) return res.status(400).json({ error: 'bad student' });
  const s = settings(b);
  if (!s) return res.status(400).json({ error: 'bad settings' });
  const kids = await loadKids(), k = kids[b.kid], other = kids[b.kid === 'k1' ? 'k2' : 'k1'];
  Object.assign(k, s, { name: text(b.name, 30).trim() });
  const user = text(b.user, 40).trim().toLowerCase(), pw = typeof b.pw === 'string' ? b.pw : '';
  if (user || pw) {
    if (!/^[a-z0-9._-]{3,20}$/.test(user)) return res.status(400).json({ error: 'bad username' });
    if (user === other.user) return res.status(400).json({ error: 'username taken' });
    if ((pw || !k.hash) && (pw.length < 6 || pw.length > 64)) return res.status(400).json({ error: 'bad password' });
    k.user = user;
    // the same password again must not sign the student out
    if (pw && !(k.hash && same(hashPw(pw, k.salt), k.hash))) { k.salt = crypto.randomBytes(16).toString('hex'); k.hash = hashPw(pw, k.salt); }
  } else if (k.hash) return res.status(400).json({ error: 'bad username' });
  await redis([['SET', 'kid:' + b.kid, JSON.stringify(k)]]);
  return res.status(200).json({ ok: 1 });
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOKEN) return res.status(503).json({ error: 'setup', missing: 'database' });
  const ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim().slice(0, 60);
  const now = Date.now(), qs = new URLSearchParams(String(req.url || '').split('?')[1] || '');
  const tooMany = async k => Number((await redis([['GET', k]]))[0]) >= 10;
  const miss = k => redis([['INCR', k], ['EXPIRE', k, 900, 'NX']]);
  try {
    if (req.method === 'GET' && qs.get('settings')) {
      const kids = await loadKids(), id = qs.get('kid') === 'k2' ? 'k2' : 'k1';
      return res.status(200).json({ settings: settings(kids[id]), login: { k1: !!kids.k1.hash, k2: !!kids.k2.hash }, me: !!tokenKid(req.headers['x-kid-token'], kids),
        v: process.env.VERCEL_GIT_COMMIT_SHA || process.env.VERCEL_URL || '' });  // v = the version of the site, so an open page can tell that it is old
    }
    if (req.method === 'POST' && qs.get('login')) {
      const k = 'rate:login:' + ip;
      if (await tooMany(k)) return res.status(429).json({ error: 'too many' });
      const b = req.body || {}, user = text(b.user, 40).trim().toLowerCase(), pw = text(b.pw, 64), kids = await loadKids();
      const id = Object.keys(KIDS).find(i => kids[i].hash && kids[i].user === user);
      const got = hashPw(pw, id ? kids[id].salt : 'none');
      if (!id || !same(got, kids[id].hash)) { await miss(k); return res.status(401).json({ error: 'login' }); }
      return res.status(200).json({ kid: { id, name: kids[id].name || '', sub: KIDS[id], token: sign(id, kids[id]) } });
    }
    if (req.method === 'GET' && qs.get('mine')) {
      const id = qs.get('mine'), kid = tokenKid(req.headers['x-kid-token'], await loadKids());
      if (!kid) return res.status(401).json({ error: 'login' });
      if (id === 'list') return res.status(200).json({ reports: (await redis([['ZREVRANGE', 'reports:' + kid, 0, 49]]))[0].map(reportRow) });
      if (!/^[a-z0-9]{16,32}$/.test(id)) return res.status(400).json({ error: 'bad report' });
      const [rep] = await redis([['GET', 'report:' + kid + ':' + id]]);
      return rep ? res.status(200).json({ report: parse(rep) }) : res.status(404).json({ error: 'not stored' });
    }
    if (req.method === 'POST' && qs.get('report')) {
      const k = 'rate:report:' + ip, [n] = await redis([['INCR', k], ['EXPIRE', k, 600, 'NX']]);
      if (n > 60) return res.status(429).json({ error: 'too many' });
      const rid = String((req.body && req.body.id) || '');
      if (!/^[a-z0-9]{16,32}$/.test(rid)) return res.status(400).json({ error: 'bad report' });
      const kid = await examKid(req.headers['x-kid-token'], rid);
      if (!kid) return res.status(401).json({ error: 'login' });
      return await saveReport(req.body, kid, res);
    }
    if (req.method === 'POST') {
      const p = clean(req.body);
      if (!p) return res.status(400).json({ error: 'bad progress' });
      const k = 'rate:post:' + ip;
      const [n] = await redis([['INCR', k], ['EXPIRE', k, 600, 'NX']]);
      if (n > 800) return res.status(429).json({ error: 'too many' });
      const kid = await examKid(req.headers['x-kid-token'], p.id);
      if (!kid) return res.status(401).json({ error: 'login' });
      // the answer tells the exam page whether the parent has paused it
      const out = await redis([['GET', 'pause:' + p.id], ['SET', 'exam:' + p.id, JSON.stringify({ ...p, kid, t: now }), 'EX', WEEK], ['ZADD', 'exams', now, p.id], ['ZREMRANGEBYRANK', 'exams', 0, -41], ['EXPIRE', 'exams', WEEK]]);
      return res.status(200).json({ ok: 1, pause: String(out[0]) === '1', end: String(out[0]) === '2' });
    }
    if (req.method === 'GET' || req.method === 'PUT') {
      const want = process.env.PARENT_CODE || '';
      if (want.length < 8) return res.status(503).json({ error: 'setup', missing: 'code' });
      const k = 'rate:code:' + ip;
      if (await tooMany(k)) return res.status(429).json({ error: 'too many' });
      if (!same(String(req.headers['x-parent-code'] || ''), encodeURIComponent(want))) { await miss(k); return res.status(401).json({ error: 'code' }); }
      if (req.method === 'PUT' && qs.get('pause')) {
        const b = req.body || {}, id = String(b.id || '');
        if (!/^[a-z0-9]{16,32}$/.test(id)) return res.status(400).json({ error: 'bad exam' });
        // 0 = running, 1 = paused, 2 = ended by the parent. An ended exam stays ended.
        if (!b.end && String((await redis([['GET', 'pause:' + id]]))[0]) === '2') return res.status(200).json({ ok: 1, end: true });
        await redis([['SET', 'pause:' + id, b.end ? '2' : b.on ? '1' : '0', 'EX', WEEK]]);
        return res.status(200).json({ ok: 1 });
      }
      if (req.method === 'PUT') return await saveKid(req.body, res);
      if (qs.get('report')) {
        const id = qs.get('report'), kid = qs.get('kid') || '';
        if (!/^[a-z0-9]{16,32}$/.test(id) || !Object.hasOwn(KIDS, kid)) return res.status(400).json({ error: 'bad report' });
        const [rep] = await redis([['GET', 'report:' + kid + ':' + id]]);
        return rep ? res.status(200).json({ report: parse(rep) }) : res.status(404).json({ error: 'not stored' });
      }
      let reports;
      if (qs.get('reports')) {
        const l = await redis(Object.keys(KIDS).map(id => ['ZREVRANGE', 'reports:' + id, 0, 49]));
        reports = Object.fromEntries(Object.keys(KIDS).map((id, i) => [id, l[i].map(reportRow)]));
      }
      const kids = await loadKids(), [ids] = await redis([['ZREVRANGE', 'exams', 0, 19]]);
      const [rows, stop] = ids.length ? await redis([['MGET', ...ids.map(i => 'exam:' + i)], ['MGET', ...ids.map(i => 'pause:' + i)]]) : [[], []];
      return res.status(200).json({ now, reports, exams: rows.map((r, i) => r && { ...parse(r), pause: String(stop[i]) === '1', end: String(stop[i]) === '2' }).filter(Boolean),
        kids: Object.keys(KIDS).map(id => ({ id, sub: KIDS[id], name: kids[id].name || '', user: kids[id].user || '', has: !!kids[id].hash, settings: settings(kids[id]) })) });
    }
    return res.status(405).json({ error: 'GET, POST or PUT only' });
  } catch (e) { return res.status(502).json({ error: 'database' }); }
};
