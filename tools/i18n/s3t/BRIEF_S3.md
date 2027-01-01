# Translation job: Season 3 (chapters 16–20) text of "Seal Knights: Demon Gate War" (봉인 기사단), a top-down pixel RPG for phones

You translate the NEW Season 3 game text into ONE target language (given in your task). The rest of the game is already translated into that language; your text must read as part of the same game.

All paths are under /home/user/pixel-adventure/tools/i18n/ . Touch only the output files listed below. Do not run git. Do not edit any other file.

## Files
- Source chunks: `src/c15.json`, `src/c16.json`, `src/c17.json` (JSON lists of {"id","ko","en"}) and `s3t/src.json` (regex templates, ids T3xx).
  - "ko" is the original Korean (the real source). "en" is the existing English version: use it as the guide for meaning, names and tone.
  - For ids starting with "T", "ko" is a REGEX over Korean. Translate only the "en" output and keep `$1`, `$2`… exactly (you may move them where the grammar needs). The captured parts are translated by the game separately (they are names, places, item names), so write the sentence so it works with any noun in that slot.
- Glossary of terms that ALREADY have a translation in your language: `s3t/gloss/<LANG>.tsv` (korean, english, existing translation). READ IT FIRST and reuse these exact words for the same term (NPC names like Ria, Kairen, Lumia, Neria; Seal, Demon Gate, Seal Stone, Antidote, Gold, EXP, Side Quest, Castle, stat names, gear slot names, grades, Season 2/3, etc.). If you need more context for a term, search the existing translation files `out/<LANG>/c01.json`…`c14.json` together with `src/c01.json`…`c14.json` (same ids).
- Write output: `out/<LANG>/c15.json`, `out/<LANG>/c16.json`, `out/<LANG>/c17.json` and `s3t/out/<LANG>.json`. Each is ONE JSON object {"<id>": "<translation>", …} with EVERY id from the matching source file.
- Check: `python3 /home/user/pixel-adventure/tools/i18n/s3t/check_s3.py <LANG>` — fix everything it reports as MISSING / PLACEHOLDER / KOREAN LEFT / NEWLINES / EDGE SPACE / UNKNOWN ID / BAD JSON, look at each NUMBERS? warning, and shorten as many LONG ones as you reasonably can.
- Write the output files with small Python scripts (json.dump with ensure_ascii=False) so the JSON is always valid. Keep your scripts outside the repository (for example in /tmp/s3tr_<LANG>/).

## Rules
1. Keep exactly: `$1` `$2`…, HTML tags like `<br>`, emoji and symbols (· → ▶ ✔ ⚡ ✨ ★ — … etc.), numbers written as digits, "Lv", "Lv.56~60", "+7%", "AUTO", "LPC", "Universal LPC", "CC-BY-SA 3.0", "ChatGPT", file paths such as CREDITS/CREDITS_season3.md, and artist names like "Lanea Zimmerman(Sharm)".
2. Leading and trailing spaces matter. Entries such as "Southern Scout Captain Maren: " are prefixes that get joined with a line of dialogue: keep the trailing space (for ja / zh use the punctuation the rest of the game uses there, still as a prefix).
3. SPACE IS TIGHT. Place names, quest names, buttons, labels and item names sit in small boxes on a phone: keep them about as short as the English. Dialogue and descriptions can be natural length.
4. Be CONSISTENT. Decide each new proper noun or term once and reuse it everywhere: the new people (Maren, Elia, Harin, Urban, Karven), bosses (Krag, Micella, Beldrak, Vargon, Morga, Zarkan), places (Blackwater Marsh, Toadstool Forest, Sunken Purification Sanctum, Sealed Royal Laboratory, Poison Root Heart, Plague Altar…), monsters, materials (Purifying Leaf, Bog Iron, Purifying Crystal, Black Crystal Residue, Toadstool Spore…), gear. Many short entries are names that appear again inside longer sentences, in quest goals and inside the templates' `$1` slots: the same thing must have the same name every time. A good way: translate the short name entries first, keep a term table, then translate the sentences using it.
5. Natural, friendly game tone like a well localized mobile RPG, matching the tone of the existing translation in your language (look at a few dialogue lines in out/<LANG>/c12.json–c14.json). Keep each character's voice: Maren is a blunt scout captain, Elia a gentle priestess, Harin a cheerful young herbalist, Urban an old guilt-ridden researcher, Kairen a stern knight commander, Morga a cold fanatic. Not literal word-by-word.
6. Lines in (parentheses) are narrator hints that tell the player what to do: keep them clear and short.
7. If "en" is only emoji, symbols or numbers, copy it unchanged.
8. Do not translate ids. Do not add explanations to values. No Korean characters may remain in any value.

## When you finish
Run the check once more and reply with: the final line of the check output, how many LONG entries remain, and a short list (up to 25 rows) of the main new terms you chose (Korean → your translation), so the project owner can review them. Do not paste the whole translation.
