// 실시간 결투(같이하기) 서버 — Durable Object 하나(이름 'hub')가 모든 연결을 받아요. (사용자 2026-12-10)
// 게임 쪽: tools/arena142/arena142.js 의 '실시간 결투' 부분 (DUEL)
//
// 하는 일
//  - 방 만들기 → 접속해 있는 다른 기사(레벨 15 이상)에게 "○○님이 결투 상대를 찾아요 [참가]" 알림을 보내요.
//  - [참가] → 먼저 누른 한 사람만 그 방으로 들어가요. 늦게 누른 사람에게는 'full'(이미 다른 기사가 참가) 을 보내요.
//  - 방 안의 두 사람 사이에서 싸움 정보(위치·공격·맞음)와 '정해진 말·이모지'(번호만) 를 그대로 전해 줘요.
//    글자를 직접 쓰는 채팅은 없어요 → 욕설 걱정 없음, 받는 쪽이 자기 언어로 보여 줘요.
//
// 무료 요금제 보호 (이 계정의 무료 한도는 다이스 서바이버 등 다른 워커와 함께 써요)
//  - Durable Objects 무료: 하루 요청 10만(웹소켓 '받은 메시지'는 20개 = 요청 1개, 보내는 건 공짜), 시간 13,000 GB-s.
//    이 서버는 객체가 하나뿐이라 하루 종일 깨어 있어도 24시간×128MB = 11,059 GB-s 로 시간 한도를 못 넘어요.
//  - 아래 한도를 넘으면 새 연결·새 방·메시지를 거절해요(게임은 '붐벼요' 안내, 투기장·사냥은 그대로).
//  - 잠자기(hibernation) 웹소켓을 써서, 아무도 말하지 않을 때는 시간 요금이 안 들어요.
const LIM = {
  SOCK: 300,          // 동시에 연결된 기기 수
  CONN_DAY: 12000,    // 하루 새 연결 수 (연결 1번 = 요청 1개)
  MSG_DAY: 600000,    // 하루 받은 메시지 수 (= 요청 3만 개쯤)
  ROOM_DAY: 600,      // 하루 새 방 수
  RATE: 25,           // 한 기기가 1초에 보낼 수 있는 메시지 (넘으면 버림)
  KICK: 80,           // 1초에 이만큼 넘게 보내면 연결을 끊어요
  OPEN_SEC: 90,       // 아무도 안 들어오면 방이 닫히는 시간
  MAKE_GAP: 20,       // 한 기기가 방을 다시 만들 수 있는 간격(초)
  FIGHT_SEC: 75,      // 결투 시작 뒤 이 시간이 지나면 싸움 메시지를 더 안 전해요
  OPEN_LV: 15
};
const RELAY = new Set(['snap', 'st', 'act', 'hit', 'dead', 'end']);
const dayU = () => new Date().toISOString().slice(0, 10);
const rid = () => Math.random().toString(36).slice(2, 8);
const clsOk = c => ['warrior', 'rogue', 'mage'].includes(c);

export class DuelHub {
  constructor(ctx, env) { this.ctx = ctx; this.env = env; this.cnt = null; this.dirty = 0; this.rate = new Map(); }

  async counts() {
    if (!this.cnt) this.cnt = (await this.ctx.storage.get('cnt')) || {};
    if (this.cnt.d !== dayU()) this.cnt = { d: dayU(), conn: 0, msg: 0, room: 0, fight: 0, peak: 0 };
    return this.cnt;
  }
  async bump(k, n = 1, force) {
    const c = await this.counts(); c[k] = (c[k] || 0) + n; this.dirty += n;
    // 저장은 가끔만 (저장 1번 = 쓰기 1줄, 무료 하루 10만 줄)
    if (force || this.dirty >= (k === 'msg' ? 3000 : 10)) { this.dirty = 0; await this.ctx.storage.put('cnt', c); }
    return c;
  }
  info(ws) { try { return ws.deserializeAttachment() || {}; } catch (e) { return {}; } }
  save(ws, a) { try { ws.serializeAttachment(a); } catch (e) { } }
  send(ws, o) { try { ws.send(JSON.stringify(o)); } catch (e) { } }
  all() { return this.ctx.getWebSockets(); }
  partner(ws, a) { if (!a.room) return null; for (const w of this.all()) { if (w === ws) continue; const b = this.info(w); if (b.room === a.room) return w; } return null; }
  openRooms(exceptDev) {
    const out = [];
    for (const w of this.all()) { const a = this.info(w); if (a.room && a.role === 'h' && a.open && a.dev !== exceptDev) out.push({ id: a.room, nick: a.nick, lv: a.lv, cls: a.cls, cp: a.cp, t: a.ot }); }
    return out.sort((x, y) => y.t - x.t).slice(0, 20);
  }
  broadcast(o, skip) { const s = JSON.stringify(o); for (const w of this.all()) { if (w === skip) continue; const a = this.info(w); if (!a.hi || a.room || (a.lv | 0) < LIM.OPEN_LV) continue; try { w.send(s); } catch (e) { } } }

  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname.endsWith('/stats')) { const c = await this.counts(); return Response.json({ ...c, now: this.all().length, rooms: this.openRooms().length, lim: LIM }); }
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('ws only', { status: 426 });
    const c = await this.counts();
    const dev = url.searchParams.get('dev') || '';
    const n = this.all().length;
    const pair = new WebSocketPair(); const [cli, srv] = Object.values(pair);
    this.ctx.acceptWebSocket(srv);
    if (n >= LIM.SOCK || c.conn >= LIM.CONN_DAY || c.msg >= LIM.MSG_DAY) { this.send(srv, { t: 'busy' }); srv.close(4001, 'busy'); return new Response(null, { status: 101, webSocket: cli }); }
    // 같은 기기의 옛 연결은 닫아요
    for (const w of this.all()) { if (w !== srv && this.info(w).dev === dev) { try { w.close(4002, 'dup'); } catch (e) { } await this.leave(w); } }
    this.save(srv, { dev, t0: Date.now() });
    await this.bump('conn'); if (n + 1 > (c.peak | 0)) c.peak = n + 1;
    return new Response(null, { status: 101, webSocket: cli });
  }

  async webSocketMessage(ws, raw) {
    const c = await this.bump('msg');
    if (c.msg > LIM.MSG_DAY) { this.send(ws, { t: 'busy' }); try { ws.close(4001, 'busy'); } catch (e) { } return; }
    // 기기마다 1초 한도
    const a = this.info(ws), sec = Math.floor(Date.now() / 1000), r = this.rate.get(ws) || { s: 0, n: 0 };
    if (r.s !== sec) { r.s = sec; r.n = 0; } r.n++; this.rate.set(ws, r);
    if (r.n > LIM.KICK) { try { ws.close(4003, 'rate'); } catch (e) { } await this.leave(ws); return; }
    if (r.n > LIM.RATE) return;
    if (typeof raw !== 'string' || raw.length > 12000) return;
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m.t !== 'string') return;
    if (raw.length > 1500 && m.t !== 'snap') return;

    if (m.t === 'hi') {
      Object.assign(a, { hi: 1, nick: String(m.nick || '').slice(0, 10), lv: Math.max(1, Math.min(99, m.lv | 0)), cls: clsOk(m.cls) ? m.cls : 'warrior', cp: Math.max(0, Math.min(1e7, m.cp | 0)), lang: String(m.lang || '').slice(0, 6) });
      this.save(ws, a); this.send(ws, { t: 'rooms', list: this.openRooms(a.dev) }); return;
    }
    if (!a.hi) return;
    if (m.t === 'list') { this.send(ws, { t: 'rooms', list: this.openRooms(a.dev) }); return; }
    if (m.t === 'open') {
      if (a.room || !a.nick) return;
      if ((a.lv | 0) < LIM.OPEN_LV) return;
      const now = Date.now();
      if (a.mk && now - a.mk < LIM.MAKE_GAP * 1000) { this.send(ws, { t: 'wait', s: Math.ceil((LIM.MAKE_GAP * 1000 - (now - a.mk)) / 1000) }); return; }
      const cc = await this.counts(); if (cc.room >= LIM.ROOM_DAY) { this.send(ws, { t: 'busy' }); return; }
      await this.bump('room', 1, true);
      Object.assign(a, { room: rid(), role: 'h', open: 1, ot: now, mk: now, rdy: 0, go: 0 }); this.save(ws, a);
      this.send(ws, { t: 'opened', id: a.room });
      this.broadcast({ t: 'room+', id: a.room, nick: a.nick, lv: a.lv, cls: a.cls, cp: a.cp }, ws);
      const al = await this.ctx.storage.getAlarm(); if (!al) await this.ctx.storage.setAlarm(now + 15000);
      return;
    }
    if (m.t === 'join') {
      if (a.room || !a.nick) return;
      let host = null;
      for (const w of this.all()) { const b = this.info(w); if (b.room === m.id && b.role === 'h' && b.open && w !== ws) { host = w; break; } }
      if (!host) { this.send(ws, { t: 'full', id: String(m.id || '').slice(0, 8) }); return; }  // 이미 다른 기사가 참가(또는 방이 닫힘)
      const h = this.info(host); h.open = 0; h.rdy = 0; this.save(host, h);
      Object.assign(a, { room: h.room, role: 'g', open: 0, rdy: 0, go: 0 }); this.save(ws, a);
      const pub = x => ({ nick: x.nick, lv: x.lv, cls: x.cls, cp: x.cp, lang: x.lang });
      this.send(host, { t: 'joined', id: h.room, role: 'h', opp: pub(a) });
      this.send(ws, { t: 'joined', id: h.room, role: 'g', opp: pub(h) });
      this.broadcast({ t: 'room-', id: h.room });
      return;
    }
    if (m.t === 'leave') { await this.leave(ws); return; }
    if (!a.room) return;
    const p = this.partner(ws, a);
    if (m.t === 'chat') { const id = m.p | 0; if (id < 0 || id > 63) return; if (p) this.send(p, { t: 'chat', p: id }); this.send(ws, { t: 'chat', p: id, me: 1 }); return; }
    if (m.t === 'rdy') {
      if (!p) return; a.rdy = m.v ? 1 : 0; this.save(ws, a); const b = this.info(p);
      this.send(p, { t: 'rdy', v: a.rdy });
      if (a.rdy && b.rdy) {
        const go = Date.now(); a.rdy = b.rdy = 0; a.go = b.go = go; this.save(ws, a); this.save(p, b);
        await this.bump('fight', 1, true);
        this.send(ws, { t: 'go' }); this.send(p, { t: 'go' });
      }
      return;
    }
    if (RELAY.has(m.t)) {
      if (!p) return;
      if (m.t !== 'snap' && (!a.go || Date.now() - a.go > LIM.FIGHT_SEC * 1000)) return;
      try { p.send(raw); } catch (e) { }
    }
  }

  async leave(ws) {
    const a = this.info(ws); if (!a.room) return;
    const p = this.partner(ws, a);
    if (a.role === 'h' && a.open) this.broadcast({ t: 'room-', id: a.room }, ws);
    if (p) {
      const b = this.info(p); this.send(p, { t: 'gone' });
      // 남은 사람은 방에서 나와요 (다시 방을 만들 수 있게)
      Object.assign(b, { room: null, role: null, open: 0, rdy: 0, go: 0 }); this.save(p, b);
    }
    Object.assign(a, { room: null, role: null, open: 0, rdy: 0, go: 0 }); this.save(ws, a);
    this.rate.delete(ws);
  }
  async webSocketClose(ws) { await this.leave(ws); }
  async webSocketError(ws) { await this.leave(ws); }

  // 아무도 안 들어온 방 닫기 (방이 있을 때만 15초마다 깨어나요)
  async alarm() {
    const now = Date.now(); let any = 0;
    for (const w of this.all()) {
      const a = this.info(w);
      if (a.room && a.role === 'h' && a.open) {
        if (now - a.ot > LIM.OPEN_SEC * 1000) { this.broadcast({ t: 'room-', id: a.room }, w); this.send(w, { t: 'expired' }); Object.assign(a, { room: null, role: null, open: 0 }); this.save(w, a); }
        else any = 1;
      }
    }
    if (this.dirty) { this.dirty = 0; if (this.cnt) await this.ctx.storage.put('cnt', this.cnt); }
    if (any) await this.ctx.storage.setAlarm(now + 15000);
  }
}
