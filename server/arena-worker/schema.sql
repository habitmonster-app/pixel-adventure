-- 봉인 기사단 서버 표 (처음 한 번: npx wrangler d1 execute bongin-arena --remote --file=schema.sql)
CREATE TABLE IF NOT EXISTS devices(
  dev TEXT PRIMARY KEY,          -- 앱이 처음 만든 무작위 번호 (이름·전화번호 아님)
  first_day TEXT, last_day TEXT, last_seen INTEGER,
  lang TEXT, ver TEXT, lv INTEGER, cls TEXT, ch INTEGER DEFAULT 0,
  nick TEXT, nick_day TEXT, nick_block TEXT,
  hidden INTEGER DEFAULT 0, banned INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS active(day TEXT, dev TEXT, PRIMARY KEY(day,dev));
CREATE TABLE IF NOT EXISTS chdone(dev TEXT, ch INTEGER, day TEXT, PRIMARY KEY(dev,ch));
CREATE TABLE IF NOT EXISTS fighters(
  dev TEXT PRIMARY KEY, pid TEXT UNIQUE, nick TEXT, snap TEXT, cp INTEGER, cls TEXT, lv INTEGER,
  score INTEGER DEFAULT 1000, w INTEGER DEFAULT 0, l INTEGER DEFAULT 0, fw INTEGER DEFAULT 0, sus INTEGER DEFAULT 0, updated INTEGER);
CREATE TABLE IF NOT EXISTS fights(
  id INTEGER PRIMARY KEY AUTOINCREMENT, t INTEGER, day TEXT, a TEXT, b TEXT, npc INTEGER, win INTEGER, dur REAL,
  delta INTEGER, rev INTEGER DEFAULT 0, rvd INTEGER DEFAULT 0, ok INTEGER DEFAULT 1, acls TEXT, bcls TEXT, anick TEXT, bnick TEXT);
CREATE INDEX IF NOT EXISTS fights_b ON fights(b,t);
CREATE INDEX IF NOT EXISTS fights_a ON fights(a,day);
CREATE INDEX IF NOT EXISTS fights_day ON fights(day);
CREATE TABLE IF NOT EXISTS rewards(wk TEXT, dev TEXT, rank INTEGER, dia INTEGER, got INTEGER DEFAULT 0, PRIMARY KEY(wk,dev));
CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY, v TEXT);
-- 플레이 통계 (2026-12-17, src/stats.js) — 서버가 처음 쓸 때 저절로 만들어요. 숫자만, 180일 뒤 지움
CREATE TABLE IF NOT EXISTS ev(dev TEXT, t INTEGER, day TEXT, k TEXT, a INTEGER, b INTEGER, c INTEGER);
CREATE INDEX IF NOT EXISTS ev_day ON ev(day,k);
CREATE INDEX IF NOT EXISTS ev_dev ON ev(dev,k);
