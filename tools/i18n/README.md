# 봉인 기사단 17개 언어

게임 코드·수치·저장(pxclassic2)은 그대로 두고, 화면 글자만 바꾸는 층입니다.

- 언어: ko, en, ja, zh-TW(대만), zh-HK(홍콩), es, pt, de, fr, it, ru, tr, id, th, vi, pl, nl
- 고른 언어는 localStorage `pxclassic2_lang`. 없으면 폰 언어, 목록에 없는 언어면 영어. 다른 중국어는 zh-TW.
- 주소에 `?lang=de` 처럼 써도 됨. 메뉴·첫 화면의 🌐 버튼 → 언어 목록 창.
- 한국어·영어는 game/index.html 안에 있고, 나머지는 `game/i18n/<언어>.js` 를 그 언어일 때만 불러옴.
- 사전에 없는 문장은 아는 조각으로 바꾸고, 그래도 안 되면 영어로 보여 줌.

## 파일
- `patch_multi.py` — 한/영 게임을 17개 언어 구조로 바꾼 1회용 패치 (이미 적용됨)
- `src/cNN.json` — 번역할 문장 목록 {id, ko, en} (c00 = 스토어 문구·스크린샷 문구)
- `out/<언어>/cNN.json` — 번역 {id: 번역}
- `extra.json` — 나중에 더한 문장 {한국어: {언어: 번역}}
- `make_lang_js.py` — src + out + extra → game/i18n/<언어>.js
    for l in ja zh-TW zh-HK es pt de fr it ru tr id th vi pl nl; do python3 tools/i18n/make_lang_js.py tools/i18n/src tools/i18n/out/$l $l game/i18n; done
- `check.py`, `BRIEF.md` — 번역 점검·번역 규칙 (작업 폴더 기준 경로)
- `dump.js`, `extract.py`, `mk_chunks.py` — 게임에서 문장 모으기
- `qa/qa.js` — 언어별로 화면을 열어 글자 넘침·남은 한국어 찾기 (`node qa.js de port`)
- `qa/cap.js`, `qa/compose.js`, `qa/rec.js` — 스토어 스크린샷·동영상 만들기

## 새 판에서 문장이 늘면
1. 그 언어로 게임을 열고 개발자 도구에서 `[...I18N_MISS].filter(x=>x[1]>0)` → 빠진 한국어 문장
2. `extra.json` 에 {한국어: {언어: 번역}} 더하고 make_lang_js.py 다시
