// 플레이 통계 (사용자 2026-12-17, 다이스 서바이버 운영 화면처럼)
// 게임(tools/stat145/stat145.js)이 중요한 순간을 숫자로만 폰에 모아 두었다가 묶어서 /ev 로 보내요.
// 이름·닉네임·위치 같은 개인정보는 없어요. 기기 번호(투기장과 같은 무작위 번호)만 써요. 180일 지나면 지워요.
//
// 순간(k)과 숫자(a,b,c):
//  op  앱 켬            a=1 이 기기에서 처음 켬(저장 없음)  b=레벨
//  ses 앱 내림          a=켜 있던 초  b=그동안 쓰러진 수  c=그동안 오른 레벨 수
//  st  이야기 끝        a=1 끝까지 봄 / 0 건너뜀
//  nc  기사 만듦        a=직업(0 전사 1 도적 2 마법사)
//  tsk 튜토리얼 건너뛰기 a=단계 번호      toff 튜토리얼 끄기 a=단계 번호
//  k1  첫 몬스터 처치
//  lv  레벨 오름        a=새 레벨
//  q   메인 퀘스트 끝   a=끝낸 퀘스트 수
//  ch  장 끝            a=장
//  bs  보스 싸움 시작   a=장
//  be  보스 싸움 끝     a=장  b=1 처치 / 2 쓰러짐 / 3 나감  c=걸린 초
//  bk  보스 처치        a=장
//  bq  보스 싸움 도중 앱 내림  a=장
//  die 쓰러짐           a=레벨  b=장  c=1 보스 싸움 중
//  rv  일어남           a=1 광고 / 2 부활권 / 3 마을·쉼터
//  ad  광고 끝까지 봄   a=자리(AD_PLACE)  b=1 보상형 / 2 전면
export const EV_K = ['op', 'ses', 'st', 'nc', 'tsk', 'toff', 'k1', 'lv', 'q', 'ch', 'bs', 'be', 'bk', 'bq', 'die', 'rv', 'ad'];
export const AD_PLACE = { 1: '다이아 받기', 2: '부활', 3: '강화주문서(상점)', 4: '스킬 되돌리기', 5: '다이아 상점 광고 탭', 6: '투기장 도전', 7: '장 넘어갈 때(전면)', 8: '전면 광고 하루 끄기', 9: '기타' };
// 무료 요금제 보호: 하루(UTC) 저장하는 순간 수 한도. 넘으면 그날은 받기만 하고 버려요(게임은 그대로).
// 한 줄 저장 = D1 쓰기 약 3줄(표+찾기용 2개). 이 계정 D1 쓰기 무료 한도는 하루 10만 줄이고 다른 게임과 같이 써요.
export const EV_CAP = 10000;
const EV_MAX = 150, KEEP_DAYS = 180;

const kst = t => new Date((t || Date.now()) + 9 * 3600000);
const dayK = t => kst(t).toISOString().slice(0, 10);
const addDay = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const int = (v, lo, hi) => (typeof v === 'number' && isFinite(v)) ? Math.max(lo, Math.min(hi, Math.round(v))) : 0;

let made = false;   // 표는 처음 쓸 때 저절로 만들어요 (schema.sql 을 다시 돌리지 않아도 돼요)
export async function ensureEv(env) {
  if (made) return;
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS ev(dev TEXT, t INTEGER, day TEXT, k TEXT, a INTEGER, b INTEGER, c INTEGER)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS ev_day ON ev(day,k)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS ev_dev ON ev(dev,k)')]);
  made = true;
}

// 게임이 보낸 묶음 저장. body = { e:[[k,t,a,b,c],...] }
export async function postEv(env, dev, body) {
  await ensureEv(env);
  const list = Array.isArray(body.e) ? body.e.slice(0, EV_MAX) : [];
  const now = Date.now(), rows = [];
  for (const x of list) {
    if (!Array.isArray(x) || !EV_K.includes(x[0])) continue;
    let t = int(x[1], 0, now + 600000); if (t < now - 8 * 86400000) continue;   // 8일 넘게 못 보낸 건 버려요
    rows.push([x[0], t, int(x[2], -1, 999999), int(x[3], -1, 999999), int(x[4], -1, 999999)]);
  }
  if (!rows.length) return 0;
  const k = 'e:' + new Date().toISOString().slice(0, 10);
  const r = await env.DB.prepare('INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=CAST(v AS INTEGER)+excluded.v RETURNING v').bind(k, rows.length).first();
  if (r && (+r.v) > EV_CAP) return -1;
  const st = env.DB.prepare('INSERT INTO ev(dev,t,day,k,a,b,c) VALUES(?,?,?,?,?,?,?)');
  const B = rows.map(([k, t, a, b, c]) => st.bind(dev, t, dayK(t), k, a, b, c));
  for (let i = 0; i < B.length; i += 50) await env.DB.batch(B.slice(i, i + 50));
  return rows.length;
}

export async function cleanEv(env) {
  await ensureEv(env);
  await env.DB.prepare('DELETE FROM ev WHERE t<?').bind(Date.now() - KEEP_DAYS * 86400000).run();
  await env.DB.prepare("DELETE FROM meta WHERE k LIKE 'e:%' AND k<?").bind('e:' + new Date(Date.now() - 3 * 86400000).toISOString().slice(0, 10)).run();
}

// 운영 화면 표 (몇 번의 묶음 질의로 만들어요)
export async function statsAdmin(env) {
  await ensureEv(env);
  const DB = env.DB, t = Date.now(), today = dayK(t), from14 = addDay(today, -13), from7 = addDay(today, -6);
  const all = async (q, ...a) => (await DB.prepare(q).bind(...a).all()).results;

  // 1. 플레이 현황 (날짜별)
  const plays = await all(`SELECT day, COUNT(DISTINCT dev) dv, SUM(k='ses') ses, SUM(CASE WHEN k='ses' THEN a ELSE 0 END) secs,
     SUM(k='die') die, SUM(k='bs') bs, SUM(k='be' AND b=1) bk, SUM(k='be') be, SUM(k='bq') bq, SUM(k='ad') ad, COUNT(DISTINCT CASE WHEN k='ad' THEN dev END) addv
     FROM ev WHERE day>=? GROUP BY day ORDER BY day DESC`, from14);

  // 2. 한 번 켜면 몇 분 노나 (최근 14일)
  const sesLen = await all(`SELECT CASE WHEN a<60 THEN 0 WHEN a<180 THEN 1 WHEN a<300 THEN 2 WHEN a<600 THEN 3 WHEN a<1200 THEN 4 WHEN a<2400 THEN 5 ELSE 6 END g,
     COUNT(*) n, SUM(b>0) died, SUM(c>0) up FROM ev WHERE k='ses' AND day>=? GROUP BY g ORDER BY g`, from14);

  // 새로 깐 기기(이 기능이 들어간 버전으로 처음 켠 기기)만 처음부터 끝까지 기록이 있어요
  const NEW = `SELECT DISTINCT dev FROM ev WHERE k='op' AND a=1`;
  // 3. 그만둔 사람: 3일 넘게 안 온 새 기기
  const gone = await all(`SELECT n.dev, d.lv, d.ch, (SELECT COUNT(*) FROM ev e WHERE e.dev=n.dev AND e.k='ses') s
     FROM (${NEW}) n JOIN devices d ON d.dev=n.dev WHERE d.last_seen<?`, t - 3 * 86400000);
  const goneS = [0, 0, 0, 0, 0], goneL = [0, 0, 0, 0, 0, 0], goneC = {};
  for (const g of gone) {
    const s = g.s | 0; goneS[s <= 1 ? 0 : s === 2 ? 1 : s <= 5 ? 2 : s <= 10 ? 3 : 4]++;
    const l = g.lv | 0; goneL[l <= 1 ? 0 : l <= 4 ? 1 : l <= 9 ? 2 : l <= 14 ? 3 : l <= 19 ? 4 : 5]++;
    const c = g.ch | 0; goneC[c] = (goneC[c] || 0) + 1;
  }

  // 4. 처음 해 보는 길 (새 기기 중 남은 비율)
  const X = (w) => `SUM(EXISTS(SELECT 1 FROM ev e WHERE e.dev=n.dev AND ${w}))`;
  const fr = (await all(`SELECT COUNT(*) n0, ${X("e.k='st'")} st, ${X("e.k='st' AND e.a=0")} stskip, ${X("e.k='nc'")} nc,
     ${X("e.k='tsk'")} tsk, ${X("e.k='toff'")} toff, ${X("e.k='k1'")} k1, ${X("e.k='q' AND e.a>=1")} q1, ${X("e.k='lv' AND e.a>=5")} lv5,
     ${X("e.k='bk'")} bk, ${X("e.k='ch' AND e.a>=1")} ch1, ${X("e.k='lv' AND e.a>=10")} lv10, ${X("e.k='ch' AND e.a>=3")} ch3,
     ${X("e.k='lv' AND e.a>=15")} lv15, SUM(EXISTS(SELECT 1 FROM fights f WHERE f.a=n.dev)) ar,
     SUM((SELECT COUNT(*) FROM ev e WHERE e.dev=n.dev AND e.k='ses')>=3) s3
     FROM (${NEW}) n`))[0] || {};

  // 5. 유지율 (처음 온 날부터 1·7·14·30일째에 다시 온 비율) — 접속 기록(active)으로 계산
  const R = (n) => `SUM(EXISTS(SELECT 1 FROM active a WHERE a.dev=v.dev AND a.day=date(v.first_day,'+${n} day')))`;
  const ret = await all(`SELECT v.first_day d, COUNT(*) n, ${R(1)} r1, ${R(7)} r7, ${R(14)} r14, ${R(30)} r30
     FROM devices v WHERE v.first_day>=? GROUP BY v.first_day ORDER BY v.first_day DESC`, addDay(today, -90));

  // 6. 광고 몇 번 보나
  const adDay = await all(`SELECT day, a p, COUNT(*) n FROM ev WHERE k='ad' AND day>=? GROUP BY day, a`, from14);
  const adPer = await all(`SELECT CASE WHEN n=0 THEN 0 WHEN n<=2 THEN 1 WHEN n<=5 THEN 2 WHEN n<=10 THEN 3 ELSE 4 END g, COUNT(*) m
     FROM (SELECT day, dev, SUM(k='ad') n FROM ev WHERE day>=? GROUP BY day, dev) GROUP BY g ORDER BY g`, from7);

  const evToday = await DB.prepare('SELECT v FROM meta WHERE k=?').bind('e:' + new Date().toISOString().slice(0, 10)).first();
  const since = await DB.prepare('SELECT MIN(day) d FROM ev').first();
  return { plays, sesLen, gone: { n: gone.length, s: goneS, l: goneL, c: goneC }, fr, ret, adDay, adPer, adPlace: AD_PLACE,
    evToday: evToday ? +evToday.v : 0, evCap: EV_CAP, since: since && since.d, today };
}
