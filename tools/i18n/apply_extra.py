# extra_t.json·extra.json 을 게임에 넣기 (영어는 game/index.html 26~27번째 줄, 나머지는 game/i18n/<언어>.js)
#   python3 tools/i18n/apply_extra.py
import json, os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(os.path.dirname(H))
p = os.path.join(R, 'game', 'index.html'); lines = open(p, encoding='utf8').read().split('\n')
t = json.load(open(os.path.join(H, 'extra_t.json'), encoding='utf8'))
e = json.load(open(os.path.join(H, 'extra.json'), encoding='utf8'))
dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
assert lines[25].startswith('window.I18N_EN_T=[')
lines[25] = 'window.I18N_EN_T=' + dump([[rx, v['en']] for rx, v in t if 'en' in v]) + '.concat(window.I18N_EN_T||[]);'
ln = '/*EXTRA_EN tools/i18n/extra.json 영어*/Object.assign(window.I18N_EN,' + dump({k: v['en'] for k, v in e.items() if 'en' in v}) + ');'
if lines[26].startswith('/*EXTRA_EN'): lines[26] = ln
else: lines.insert(26, ln)
open(p, 'w', encoding='utf8').write('\n'.join(lines))
for L in 'ja zh-TW zh-HK es pt de fr it ru tr id th vi pl nl'.split():
    subprocess.run([sys.executable, os.path.join(H, 'make_lang_js.py'), os.path.join(H, 'src'), os.path.join(H, 'out', L), L, os.path.join(R, 'game', 'i18n')], check=True)
