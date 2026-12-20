// 봉인 기사단 투기장 + 운영 화면 서버 (Cloudflare Workers + D1)
// 게임 쪽: tools/arena142/arena142.js (ARENA_URL 에 이 서버 주소를 넣으면 가짜 서버 대신 여기로 와요)
// 운영 화면: <서버 주소>/admin  (비밀번호 = wrangler secret ADMIN_PW)
import ADMIN_HTML from './admin.js';
import { DuelHub } from './duel.js';
import { postEv, cleanEv, statsAdmin } from './stats.js';
export { DuelHub };

const FREE = 2, ADMAX = 2, DAYMAX = FREE + ADMAX;       // 하루 도전 (서버도 같은 한도로 막아요)
const START = 1000, MIN_WIN_DUR = 5;
// 무료 요금제 보호: 이 계정의 무료 한도(하루 요청 10만·D1 쓰기 10만)는 다이스 서바이버 등 다른 워커와 함께 써요.
// 그래서 투기장 서버는 하루(UTC) 이 횟수까지만 받고, 넘으면 '잠시 쉬어요'로 답해요(게임은 훈련병만으로 계속 돼요).
const DAY_CAP = 8000;                     // 매주 시작 점수, 이보다 짧은 승리는 무효
const WKREW = [[1, 100], [3, 70], [10, 40], [30, 20]], JOIN_DIA = 5;
const CLS = ['warrior', 'rogue', 'mage'];
const NICK_RE = /^[\p{L}\p{M}\p{N}]{2,10}$/u;
const BAD = ['시발', '씨발', '병신', '개새', '좆', 'fuck', 'shit', 'admin', '운영자', '관리자', '훈련병'];

const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type,x-dev,x-admin', 'access-control-allow-methods': 'GET,POST,OPTIONS' };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', ...CORS } });
const kst = t => new Date((t || Date.now()) + 9 * 3600000);
const dayK = t => kst(t).toISOString().slice(0, 10);
const addDay = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
function wkKey(t) { const k = kst(t); const d = (k.getUTCDay() + 6) % 7; k.setUTCDate(k.getUTCDate() - d); return k.toISOString().slice(0, 10); }
const gainOf = (my, opp, rev) => { let d = Math.max(10, Math.min(30, Math.round(20 + ((opp | 0) - (my | 0)) / 20))); if (rev) d = Math.round(d * 1.5); return d; };
const wkDia = rank => { for (const [r, d] of WKREW) if (rank <= r) return d; return JOIN_DIA; };
const num = (v, lo, hi) => typeof v === 'number' && isFinite(v) && v >= lo && v <= hi;
// 게임과 같은 전투력 공식 (combatPower)
const cpOf = s => Math.round(s.atk * 3 * (1 + (s.crit || 0) * .008) + s.def * 2 + s.hp * .25 + ((s.dodge || 0) + (s.dr || 0)) * 5 + ((s.ls || 0) + (s.cdr || 0)) * 4);
const rid = () => [...crypto.getRandomValues(new Uint8Array(9))].map(b => b.toString(36).padStart(2, '0')).join('').slice(0, 12);

// 대표 캐릭터 사본 검사: 말이 안 되는 값이면 거절, 너무 센 값이면 '의심' 표시
function checkSnap(s) {
  if (!s || typeof s !== 'object') return 'snap';
  if (!CLS.includes(s.cls) || !num(s.lv, 1, 60)) return 'cls/lv';
  const st = s.st || {};
  const L = { atk: 20000, def: 20000, hp: 200000, sp: 300, crit: 100, ls: 50, dr: 60, dodge: 60, cdr: 40 };
  for (const k in L) if (!num(st[k] || 0, 0, L[k])) return 'st.' + k;
  if (!Array.isArray(s.qs) || s.qs.length > 12) return 'qs';
  for (const k in (s.enh || {})) if (!num(s.enh[k], 0, 10)) return 'enh';
  if (JSON.stringify(s).length > 8000) return 'size';
  return null;
}
const susOf = (cp, lv) => cp > 250 * lv + 1500 ? 1 : 0;

async function meta(env, k, v) { if (v === undefined) { const r = await env.DB.prepare('SELECT v FROM meta WHERE k=?').bind(k).first(); return r ? r.v : null; } await env.DB.prepare('INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(k, v).run(); }
// 새 주가 되면: 지난주 순위로 보상 남기고 모두 1000점부터
async function rollWeek(env) {
  const wk = wkKey(), cur = await meta(env, 'wk');
  if (cur === wk) return;
  await meta(env, 'wk', wk);
  if (cur) {
    const { results } = await env.DB.prepare(`SELECT f.dev FROM fighters f JOIN devices d ON d.dev=f.dev WHERE f.fw=1 AND d.hidden=0 AND d.banned=0 ORDER BY f.score DESC, f.updated ASC`).all();
    const st = env.DB.prepare('INSERT OR IGNORE INTO rewards(wk,dev,rank,dia) VALUES(?,?,?,?)');
    const B = results.map((r, i) => st.bind(cur, r.dev, i + 1, wkDia(i + 1)));
    for (let i = 0; i < B.length; i += 50) await env.DB.batch(B.slice(i, i + 50));
  }
  await env.DB.prepare('UPDATE fighters SET score=?, w=0, l=0, fw=0').bind(START).run();
}
async function seen(env, dev, o = {}) {
  const t = Date.now(), d = dayK(t);
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO devices(dev,first_day,last_day,last_seen,lang,ver,lv,cls,ch) VALUES(?,?,?,?,?,?,?,?,?)
      ON CONFLICT(dev) DO UPDATE SET last_day=excluded.last_day,last_seen=excluded.last_seen,lang=COALESCE(excluded.lang,lang),ver=COALESCE(excluded.ver,ver),
      lv=COALESCE(excluded.lv,lv),cls=COALESCE(excluded.cls,cls),ch=MAX(ch,COALESCE(excluded.ch,0))`)
      .bind(dev, d, d, t, o.lang || null, o.ver || null, o.lv ?? null, o.cls || null, o.ch ?? 0),
    env.DB.prepare('INSERT OR IGNORE INTO active(day,dev) VALUES(?,?)').bind(d, dev)]);
}
async function me(env, dev) {
  const f = await env.DB.prepare('SELECT f.pid id,f.nick,f.score,f.w,f.l,d.nick_block FROM fighters f JOIN devices d ON d.dev=f.dev WHERE f.dev=?').bind(dev).first();
  if (!f) return null;
  const r = await env.DB.prepare(`SELECT COUNT(*) n FROM fighters f JOIN devices d ON d.dev=f.dev WHERE d.hidden=0 AND d.banned=0 AND f.score>?`).bind(f.score).first();
  return { id: f.id, nick: f.nick || '', score: f.score, w: f.w, l: f.l, rank: (r ? r.n : 0) + 1 };
}
const pub = r => ({ id: r.pid, nick: r.nick, snap: JSON.parse(r.snap), score: r.score, w: r.w, l: r.l });

async function overCap(env) {
  const k = 'n:' + new Date().toISOString().slice(0, 10);
  const r = await env.DB.prepare('INSERT INTO meta(k,v) VALUES(?,1) ON CONFLICT(k) DO UPDATE SET v=CAST(v AS INTEGER)+1 RETURNING v').bind(k).first();
  return r && (+r.v) > DAY_CAP;
}
async function api(req, env, path, dev) {
  if (await overCap(env)) return J({ err: 'busy' }, 503);
  const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
  if (path === '/ping') { const D0 = await env.DB.prepare('SELECT ch FROM devices WHERE dev=?').bind(dev).first(); await seen(env, dev, { lang: String(body.lang || '').slice(0, 8), ver: String(body.ver || '').slice(0, 12), lv: num(body.lv, 1, 99) ? body.lv : null, cls: CLS.includes(body.cls) ? body.cls : null, ch: num(body.ch, 0, 99) ? body.ch : 0 });
    if (num(body.ch, 1, 99)) { const d = dayK(), st = env.DB.prepare('INSERT OR IGNORE INTO chdone(dev,ch,day) VALUES(?,?,?)'); const old = (D0 && D0.ch) | 0; if (body.ch > old) await env.DB.batch(Array.from({ length: body.ch - old }, (_, i) => st.bind(dev, old + i + 1, d))); }
    return J({ ok: 1 }); }
  // 플레이 통계 묶음 (src/stats.js). 같이 접속 기록도 남겨요(유지율용)
  if (path === '/ev') {
    await seen(env, dev, { lang: String(body.lang || '').slice(0, 8), ver: String(body.ver || '').slice(0, 12), lv: num(body.lv, 1, 99) ? body.lv : null, cls: CLS.includes(body.cls) ? body.cls : null, ch: num(body.ch, 0, 99) ? body.ch : 0 });
    return J({ ok: 1, n: await postEv(env, dev, body) });
  }
  await rollWeek(env);
  const D = await env.DB.prepare('SELECT banned,hidden,nick_block FROM devices WHERE dev=?').bind(dev).first();
  if (D && D.banned) return J({ err: 'banned' }, 403);

  if (path === '/hello') {
    const nick = String(body.nick || '').trim();
    if (!NICK_RE.test(nick) || BAD.some(b => nick.toLowerCase().includes(b))) return J({ err: 'nick' }, 400);
    const bad = checkSnap(body.snap); if (bad) return J({ err: 'snap', why: bad }, 400);
    await seen(env, dev, { lang: String(body.lang || '').slice(0, 8), ver: String(body.ver || '').slice(0, 12), lv: body.snap.lv, cls: body.snap.cls });
    if (D && D.nick_block && D.nick_block === nick) return J({ me: { nick: '', score: START, w: 0, l: 0 } });   // 운영자가 지운 닉네임
    const cp = cpOf(body.snap.st), snap = JSON.stringify({ ...body.snap, cp }), t = Date.now();
    await env.DB.batch([
      env.DB.prepare(`INSERT INTO fighters(dev,pid,nick,snap,cp,cls,lv,score,updated,sus) VALUES(?,?,?,?,?,?,?,?,?,?)
        ON CONFLICT(dev) DO UPDATE SET nick=excluded.nick,snap=excluded.snap,cp=excluded.cp,cls=excluded.cls,lv=excluded.lv,updated=excluded.updated,sus=excluded.sus`)
        .bind(dev, rid(), nick, snap, cp, body.snap.cls, body.snap.lv, START, t, susOf(cp, body.snap.lv)),
      env.DB.prepare(`UPDATE devices SET nick=?, nick_day=COALESCE(nick_day,?) WHERE dev=?`).bind(nick, dayK(t), dev)]);
    const rw = await env.DB.prepare('SELECT wk,rank,dia FROM rewards WHERE dev=? AND got=0 ORDER BY wk DESC LIMIT 1').bind(dev).first();
    return J({ me: await me(env, dev), reward: rw || null, wk: wkKey() });
  }
  if (path === '/claim') { await env.DB.prepare('UPDATE rewards SET got=1 WHERE dev=? AND wk=?').bind(dev, String(body.wk || '')).run(); return J({ ok: 1 }); }
  const mine = await env.DB.prepare('SELECT * FROM fighters WHERE dev=?').bind(dev).first();
  if (!mine) return J({ err: 'hello first' }, 400);
  if (path === '/find') {   // 내 전투력 둘레의 실제 사람 (숨김·차단 빼고), 훈련병은 게임이 채워요
    const { results } = await env.DB.prepare(`SELECT f.* FROM fighters f JOIN devices d ON d.dev=f.dev WHERE f.dev<>? AND d.hidden=0 AND d.banned=0 AND f.nick<>''
      AND f.cp BETWEEN ? AND ? ORDER BY RANDOM() LIMIT 30`).bind(dev, Math.floor(mine.cp * .6), Math.ceil(mine.cp * 1.6)).all();
    return J({ list: results.map(pub) });
  }
  if (path === '/opp') {     // 복수하기: 나를 이긴 사람
    const r = await env.DB.prepare(`SELECT f.* FROM fighters f JOIN devices d ON d.dev=f.dev WHERE f.pid=? AND d.banned=0`).bind(String(body.id || '')).first();
    return J(r ? pub(r) : null);
  }
  if (path === '/result') {
    const d = dayK(), n = await env.DB.prepare('SELECT COUNT(*) n FROM fights WHERE a=? AND day=?').bind(dev, d).first();
    if (n && n.n >= DAYMAX) return J({ err: 'tries' }, 429);
    const win = body.win ? 1 : 0, dur = num(body.dur, 0, 120) ? body.dur : 0;
    let opp = null, oppScore = START, bcls = null, bnick = null, rev = 0;
    if (body.npc) { const ns = num(body.npc.score, 0, 99999) ? body.npc.score : START; oppScore = Math.max(mine.score - 300, Math.min(mine.score + 300, ns)); bcls = CLS.includes(body.npc.cls) ? body.npc.cls : null; bnick = '훈련병'; }
    else { opp = await env.DB.prepare('SELECT * FROM fighters WHERE pid=?').bind(String(body.opp || '')).first(); if (!opp || opp.dev === dev) return J({ err: 'opp' }, 400); oppScore = opp.score; bcls = opp.cls; bnick = opp.nick; }
    if (body.rev && opp) { const f = await env.DB.prepare('SELECT id FROM fights WHERE id=? AND b=? AND a=? AND win=1 AND rvd=0').bind(body.rev | 0, dev, opp.dev).first(); if (f) rev = f.id; }
    const ok = !(win && dur < MIN_WIN_DUR);   // 너무 빨리 끝난 승리는 점수 없이 기록만
    const delta = !ok ? 0 : win ? gainOf(mine.score, oppScore, rev) : -Math.min(mine.score, 10);
    const B = [env.DB.prepare(`INSERT INTO fights(t,day,a,b,npc,win,dur,delta,rev,ok,acls,bcls,anick,bnick) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(Date.now(), d, dev, opp ? opp.dev : 'npc', opp ? 0 : 1, win, dur, delta, rev, ok ? 1 : 0, mine.cls, bcls, mine.nick, bnick),
      env.DB.prepare('UPDATE fighters SET score=MAX(0,score+?), w=w+?, l=l+?, fw=1 WHERE dev=?').bind(delta, ok && win ? 1 : 0, ok && !win ? 1 : 0, dev)];
    if (opp && ok) B.push(env.DB.prepare('UPDATE fighters SET score=MAX(0,score+?), w=w+?, l=l+? WHERE dev=?').bind(win ? -5 : 5, win ? 0 : 1, win ? 1 : 0, opp.dev));
    if (rev) B.push(env.DB.prepare('UPDATE fights SET rvd=1 WHERE id=?').bind(rev));
    await env.DB.batch(B);
    return J({ delta, me: await me(env, dev), ok });
  }
  if (path === '/rank') {
    const { results } = await env.DB.prepare(`SELECT f.* FROM fighters f JOIN devices d ON d.dev=f.dev WHERE d.hidden=0 AND d.banned=0 AND f.nick<>'' ORDER BY f.score DESC, f.updated ASC LIMIT 30`).all();
    return J({ list: results.map((r, i) => ({ rank: i + 1, nick: r.nick, cls: r.cls, lv: r.lv, cp: r.cp, score: r.score, w: r.w, l: r.l, me: r.dev === dev, snap: JSON.parse(r.snap) })) });
  }
  if (path === '/log') {     // 다른 사람이 나에게 도전한 기록 (win = 내가 막아냈는지)
    const { results } = await env.DB.prepare(`SELECT x.id,x.t,x.win,x.rvd,x.ok,x.anick,x.acls,f.pid FROM fights x LEFT JOIN fighters f ON f.dev=x.a WHERE x.b=? AND x.npc=0 ORDER BY x.t DESC LIMIT 30`).bind(dev).all();
    return J({ list: results.map(r => ({ id: r.pid, f: r.id, nick: r.anick, cls: r.acls, win: !r.win, t: r.t, d: !r.ok ? 0 : r.win ? -5 : 5, rv: r.win ? r.rvd : 0 })) });
  }
  return J({ err: 'no' }, 404);
}

// ---------------- 운영 화면 ----------------
async function admin(req, env) {
  if ((req.headers.get('x-admin') || '') !== (env.ADMIN_PW || '\u0000no')) return J({ err: 'pw' }, 401);
  const b = await req.json().catch(() => ({}));
  if (b.act) {
    const dev = String(b.dev || '');
    const Q = { hide: 'UPDATE devices SET hidden=1 WHERE dev=?', unhide: 'UPDATE devices SET hidden=0 WHERE dev=?', ban: 'UPDATE devices SET banned=1 WHERE dev=?', unban: 'UPDATE devices SET banned=0 WHERE dev=?' }[b.act];
    if (Q) await env.DB.prepare(Q).bind(dev).run();
    else if (b.act === 'clearnick') await env.DB.batch([env.DB.prepare(`UPDATE devices SET nick_block=nick, nick=NULL WHERE dev=?`).bind(dev), env.DB.prepare(`UPDATE fighters SET nick='' WHERE dev=?`).bind(dev)]);
    else return J({ err: 'act' }, 400);
    return J({ ok: 1 });
  }
  await rollWeek(env);
  const t = Date.now(), today = dayK(t), DB = env.DB;
  const one = async (q, ...a) => { const r = await DB.prepare(q).bind(...a).first(); return r ? Object.values(r)[0] : 0; };
  const top = {
    dev: await one('SELECT COUNT(*) FROM devices'),
    nick: await one(`SELECT COUNT(*) FROM devices WHERE nick IS NOT NULL AND nick<>''`),
    a24: await one('SELECT COUNT(*) FROM devices WHERE last_seen>?', t - 86400000),
    a7: await one('SELECT COUNT(*) FROM devices WHERE last_seen>?', t - 7 * 86400000),
    newToday: await one('SELECT COUNT(*) FROM devices WHERE first_day=?', today),
    hidden: await one('SELECT COUNT(*) FROM devices WHERE hidden=1'),
    banned: await one('SELECT COUNT(*) FROM devices WHERE banned=1')};
  const langs = (await DB.prepare(`SELECT COALESCE(lang,'?') lang, COUNT(*) n FROM devices WHERE last_seen>? GROUP BY lang ORDER BY n DESC`).bind(t - 30 * 86400000).all()).results;
  const days = [];
  for (let i = 0; i < 14; i++) {
    const d = addDay(today, -i), nx = addDay(d, 1);
    days.push({ d,
      act: await one('SELECT COUNT(*) FROM active WHERE day=?', d),
      neu: await one('SELECT COUNT(*) FROM devices WHERE first_day=?', d),
      back: i === 0 ? null : await one('SELECT COUNT(*) FROM devices v JOIN active a ON a.dev=v.dev AND a.day=? WHERE v.first_day=?', nx, d),
      nick: await one('SELECT COUNT(*) FROM devices WHERE nick_day=?', d),
      ch: await one('SELECT COUNT(DISTINCT dev) FROM chdone WHERE day=?', d),
      fights: await one('SELECT COUNT(*) FROM fights WHERE day=?', d),
      fighters: await one('SELECT COUNT(DISTINCT a) FROM fights WHERE day=?', d) });
  }
  const funnel = [['닉네임 정함', await one(`SELECT COUNT(*) FROM devices WHERE nick_day IS NOT NULL`)]];
  for (const c of [1, 2, 3, 5, 7, 10, 15]) funnel.push([c + '장 끝냄', await one('SELECT COUNT(*) FROM devices WHERE ch>=?', c)]);
  funnel.push(['투기장 1판 이상', await one('SELECT COUNT(DISTINCT a) FROM fights')]);
  const cls = (await DB.prepare(`SELECT acls cls, COUNT(*) n, SUM(win) w FROM fights WHERE t>? AND ok=1 GROUP BY acls`).bind(t - 7 * 86400000).all()).results;
  const q = String(b.q || '').trim();
  const rank = (await DB.prepare(`SELECT f.dev,f.nick,f.cls,f.lv,f.cp,f.score,f.w,f.l,f.sus,d.last_seen,d.hidden,d.banned,d.nick_block FROM fighters f JOIN devices d ON d.dev=f.dev
     ${q ? 'WHERE f.nick LIKE ? OR d.nick_block LIKE ?' : ''} ORDER BY d.banned ASC, d.hidden ASC, f.score DESC LIMIT 30`).bind(...(q ? ['%' + q + '%', '%' + q + '%'] : [])).all()).results;
  let duel = null;
  try { if (env.DUEL) duel = await (await env.DUEL.get(env.DUEL.idFromName('hub')).fetch('https://hub/stats')).json(); } catch (e) { }
  let st = null;
  try { st = await statsAdmin(env); } catch (e) { st = { err: String(e && e.message || e) }; }
  return J({ top, langs, days, funnel, cls, rank, duel, st, wk: wkKey(), now: t });
}

// 매일 새벽 3시(한국 시간) 청소: 플레이 통계 180일(stats.js), 대전 기록 90일, 오래된 접속 기록, 1년 넘게 안 온 기기 지우기 (개인정보처리방침과 같은 기간)
async function clean(env) {
  const t = Date.now(), y = t - 365 * 86400000;
  await env.DB.batch([
    env.DB.prepare('DELETE FROM fights WHERE t<?').bind(t - 90 * 86400000),
    env.DB.prepare('DELETE FROM active WHERE day<?').bind(dayK(t - 400 * 86400000)),
    env.DB.prepare("DELETE FROM meta WHERE k LIKE 'n:%' AND k<?").bind('n:' + new Date(t - 3 * 86400000).toISOString().slice(0, 10)),
    env.DB.prepare('DELETE FROM fighters WHERE dev IN (SELECT dev FROM devices WHERE last_seen<? AND banned=0)').bind(y),
    env.DB.prepare('DELETE FROM chdone WHERE dev IN (SELECT dev FROM devices WHERE last_seen<? AND banned=0)').bind(y),
    env.DB.prepare('DELETE FROM rewards WHERE dev IN (SELECT dev FROM devices WHERE last_seen<? AND banned=0)').bind(y),
    env.DB.prepare('DELETE FROM devices WHERE last_seen<? AND banned=0').bind(y)]);
}

export default {
  async scheduled(ev, env, ctx) { ctx.waitUntil(clean(env).then(() => cleanEv(env))); },
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(req.url), path = url.pathname.replace(/\/+$/, '') || '/';
    try {
      if (path === '/admin') return new Response(ADMIN_HTML, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
      if (path === '/admin/api') return await admin(req, env);
      // 실시간 결투(웹소켓) → Durable Object 'hub' 하나가 받아요 (src/duel.js)
      if (path === '/duel') {
        if (!env.DUEL) return J({ err: 'off' }, 404);
        if (req.headers.get('Upgrade') !== 'websocket') return J({ err: 'ws' }, 426);
        const d = url.searchParams.get('dev') || '';
        if (!/^d[0-9a-z]{8,24}$/.test(d)) return J({ err: 'dev' }, 400);
        if (await overCap(env)) return J({ err: 'busy' }, 503);
        const D = await env.DB.prepare('SELECT banned FROM devices WHERE dev=?').bind(d).first();
        if (D && D.banned) return J({ err: 'banned' }, 403);
        return env.DUEL.get(env.DUEL.idFromName('hub')).fetch(req);
      }
      const dev = req.headers.get('x-dev') || '';
      if (!/^d[0-9a-z]{8,24}$/.test(dev)) return J({ err: 'dev' }, 400);
      return await api(req, env, path, dev);
    } catch (e) { return J({ err: 'server', msg: String(e && e.message || e) }, 500); }
  }
};
