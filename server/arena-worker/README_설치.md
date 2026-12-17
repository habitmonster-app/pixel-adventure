# 봉인 기사단 투기장 서버 + 운영 화면 (Cloudflare)

이 폴더 하나가 투기장 서버이자 운영 화면이에요. Cloudflare Workers(무료)와 D1 데이터베이스(무료)에 올려요.

- 무료 범위: 하루 요청 10만 번, 읽기 500만 줄, 쓰기 10만 줄, 저장 5GB. 넘으면 월 5달러 요금제부터예요.
- 운영 화면: `https://<서버 주소>/admin` (비밀번호로 들어가요)

## 한 번만 하는 준비 (Claude가 화면 보며 같이 해요)

1. https://dash.cloudflare.com/sign-up 에서 무료 가입 (카드 등록 필요 없음)
2. 이 폴더에서:
   ```
   npm i -D wrangler
   npx wrangler login                      # 브라우저가 열리면 '허용'
   npx wrangler d1 create bongin-arena     # 나오는 database_id 를 wrangler.toml 에 넣기
   npx wrangler d1 execute bongin-arena --remote --file=schema.sql
   npx wrangler secret put ADMIN_PW        # 운영 화면 비밀번호 정하기
   npx wrangler deploy                     # 끝나면 https://bongin-arena.<내이름>.workers.dev 주소가 나와요
   ```
3. 그 주소를 게임 쪽 `tools/arena142/arena142.js` 맨 위 `ARENA_URL` 에 넣고 `sh tools/arena142/apply.sh`

## 서버가 하는 일

| 주소 | 하는 일 |
|---|---|
| `/ping` | 게임을 켤 때 익명 신호(기기 번호, 언어, 버전, 레벨, 직업, 끝낸 장 수) → 운영 화면 통계 |
| `/ev` | 플레이 통계 묶음(숫자만, 기기 번호) → 운영 화면 '플레이 통계' 표 6개. 180일 뒤 지움. 하루 저장 한도 10,000개(src/stats.js EV_CAP). 표 `ev`는 처음 쓸 때 저절로 만들어요 |
| `/hello` | 투기장에 들어올 때 닉네임과 대표 캐릭터를 올림, 지난주 보상 알려 줌 |
| `/find` | 내 전투력 둘레의 실제 사람 (모자라면 게임이 '훈련병'으로 채움) |
| `/opp` | 복수하기 상대 불러오기 |
| `/result` | 싸움 결과 → 점수 계산은 서버가 해요 |
| `/rank`, `/log` | 순위 상위 30, 방어 기록 |
| `/claim` | 지난주 보상 받음 표시 |
| `/admin` | 운영 화면 (숨기기, 닉네임 지우기, 차단, 실시간 결투 숫자) |
| `/duel` | 실시간 결투(웹소켓). Durable Object `DuelHub` 하나가 방·알림·정해진 말을 전해 줘요 (`src/duel.js`) |

## 조작 막기

- 레벨 60 넘음, 말이 안 되는 능력치, 너무 큰 자료는 거절해요.
- 전투력은 서버가 다시 계산해요. 레벨에 비해 너무 높으면 운영 화면에 ⚠ 표시.
- 하루 도전은 서버도 4판(무료 2 + 광고 2)까지만 받아요. 5초 안에 끝난 승리는 점수 없이 기록만.
- 매주 월요일 0시(한국 시간)에 지난주 순위대로 보상을 남기고 모두 1,000점부터 다시 시작해요.

## 이 컴퓨터에서 시험할 때

```
npx wrangler d1 execute bongin-arena --local --file=schema.sql
echo ADMIN_PW=test1234 > .dev.vars
npx wrangler dev --local --port 8787
```

## 실시간 결투 (2026-12-10 추가)

- `src/duel.js` 의 Durable Object(`DuelHub`, 이름 'hub' 하나)를 써요. 무료 요금제는 SQLite 방식만 되므로 `wrangler.toml` 에 `new_sqlite_classes` 로 적어 두었어요.
- Durable Object 는 처음 만들 때 migration 설정이 필요해서 대시보드 붙여 넣기로는 어렵고, 이번 한 번은 `npx wrangler deploy` 로 올려야 해요
  (`wrangler.toml` 의 `database_id` 를 실제 값으로 바꾼 뒤. 값은 `npx wrangler d1 list` 에서 볼 수 있어요).
- 무료 한도 막기(`src/duel.js` 맨 위 LIM): 동시 연결 300, 하루 새 연결 12,000, 하루 받은 메시지 600,000(= 요청 3만), 하루 새 방 600,
  기기마다 1초 25개(80개 넘으면 끊음), 방은 90초 안에 아무도 안 오면 닫힘. 객체가 하나라 시간 한도(13,000 GB-s)는 하루 내내 켜져 있어도 못 넘어요.
- 웹소켓 연결도 `/duel` 을 거치므로 기존 하루 8,000 요청 한도(DAY_CAP)에 같이 세요.
