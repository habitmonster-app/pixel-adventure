# Translation job: "Seal Knights: Demon Gate War" (봉인 기사단), a top-down pixel RPG for phones

You translate ALL game text into ONE target language (given in your task).

## Files
- Source chunks: /home/user/i18n_work/src/c00.json … c14.json. Each is a JSON list of {"id","ko","en", optional "note"}.
  - "ko" is the original Korean (the real source), "en" is the existing English version (use it as a guide for meaning, names and tone).
  - For ids starting with "T", "ko" is a REGEX over Korean; translate only the "en" output and keep `$1`, `$2`… exactly (you may move them where the grammar needs).
  - c00.json = store listing text + screenshot captions (follow each "note": character limits are hard limits).
- Write output: /home/user/i18n_work/out/<LANG>/cNN.json = one JSON object {"<id>": "<translation>", …} with EVERY id from the matching source chunk.
- Check: `cd /home/user/i18n_work && python3 check.py <LANG>` — fix everything it reports as MISSING / PLACEHOLDER / KOREAN LEFT / NEWLINES / BAD JSON. Shorten as many LONG ones as you reasonably can.
- Write chunk files with a small Python script (json.dump with ensure_ascii=False) so quoting is always valid JSON. Do the chunks in order c00, c01, … c14; don't stop until all 15 files exist and check.py is clean.

## Rules
1. Keep exactly: `{0}` `{1}`… placeholders, `$1` `$2`…, HTML tags like `<br>` `<b style=...>`, emoji, symbols (· → ▶ ✔ ① ★ etc.), `\n` line breaks (same count), numbers, "Lv.", "+10", "AUTO", "LPC", "CC-BY-SA", "GPL", URLs, and people's names in credits (artist names like "Lanea Zimmerman (Sharm)" stay unchanged).
2. SPACE IS TIGHT. Buttons, tabs, labels and item names sit in small boxes on a phone. Short source (under ~20 chars) ⇒ your text should be about as short as the English. Prefer short common words and abbreviations used in mobile games of that language. Dialogue and descriptions can be natural length.
3. Be CONSISTENT: decide each proper noun / game term once (place, monster, NPC, item, skill, class, stat names) and reuse it everywhere, including inside sentences and in c00 store text. Many short entries are names that later appear inside longer sentences and templates — keep them identical so substitution works.
4. Natural, friendly game tone like a good localized mobile RPG. Dialogue: keep each character's voice. Not literal word-by-word.
5. Some "en" values are fragments used to build sentences (e.g. "s:", "· Armor Shop") — translate the fragment keeping surrounding symbols/spaces at the start/end.
6. If "en" is only emoji/symbols/numbers, copy it unchanged.
7. Don't translate the ids. Don't add explanations into values.
