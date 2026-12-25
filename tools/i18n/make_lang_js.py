# 번역 결과 → 게임이 불러오는 사전 파일 game/i18n/<언어>.js
#   python3 tools/i18n/make_lang_js.py <src폴더> <번역폴더> <언어> <게임 i18n 폴더>
#   src폴더: cNN.json 목록 [{id,ko,en}], 번역폴더: cNN.json {id: 번역}
#   id 첫 글자: D=한국어 사전, E=(한국어,영어) 짝(영어로 찾음), T=정규식 틀, S/C/V=스토어용(게임에는 안 넣음)
import sys, json, glob, os, re
src, out, L, dst = sys.argv[1:5]
pseudo = L == 'xx'
D, E, T = {}, {}, []
for f in sorted(glob.glob(os.path.join(src, 'c*.json'))):
    items = json.load(open(f, encoding='utf8'))
    tr = {} if pseudo else json.load(open(os.path.join(out, os.path.basename(f)), encoding='utf8'))
    for x in items:
        i = x['id']; t = tr.get(i)
        if pseudo:  # 글자 넘침 시험용: 영어를 40% 길게
            t = re.sub(r'([A-Za-z]{3,})', lambda m: m.group(1) + m.group(1)[: max(1, len(m.group(1)) * 2 // 5)], x['en'])
        if not isinstance(t, str) or not t.strip():
            continue
        if i[0] == 'D': D[x['ko']] = t
        elif i[0] == 'E':
            E[x['en']] = t
            if '{' not in x['ko'] and x['ko'] not in D: D[x['ko']] = t
        elif i[0] == 'T': T.append([x['ko'], t])
# 나중에 더한 문장 (tools/i18n/extra.json: {한국어: {언어: 번역}})
EXTRA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'extra.json')
if os.path.exists(EXTRA):
    for k, v in json.load(open(EXTRA, encoding='utf8')).items():
        if L in v: D[k] = v[L]
# 나중에 더한 정규식 틀 (tools/i18n/extra_t.json: [[한국어 정규식, {언어: 번역}]]) — 기존 틀보다 먼저 봄
EXTRA_T = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'extra_t.json')
if os.path.exists(EXTRA_T):
    T = [[rx, v[L]] for rx, v in json.load(open(EXTRA_T, encoding='utf8')) if L in v] + T
# 조각 번역에 쓰는 단위 (장=챕터, 칸, 골드, 초, 분, 시간, 일)
UNITS = {
 'ja': dict(ch='$1章', slots='$1枠', gold='$1ゴールド', s='$1秒', min='$1分', h='$1時間', days='$1日'),
 'zh-TW': dict(ch='第$1章', slots='$1格', gold='$1金幣', s='$1秒', min='$1分', h='$1小時', days='$1天'),
 'zh-HK': dict(ch='第$1章', slots='$1格', gold='$1金幣', s='$1秒', min='$1分', h='$1小時', days='$1日'),
 'es': dict(ch='Cap.$1', slots='$1 casillas', gold='$1 oro', s='$1 s', min='$1 min', h='$1 h', days='$1 días'),
 'pt': dict(ch='Cap.$1', slots='$1 espaços', gold='$1 ouro', s='$1 s', min='$1 min', h='$1 h', days='$1 dias'),
 'de': dict(ch='Kap.$1', slots='$1 Plätze', gold='$1 Gold', s='$1 s', min='$1 Min.', h='$1 Std.', days='$1 Tage'),
 'fr': dict(ch='Ch.$1', slots='$1 places', gold='$1 or', s='$1 s', min='$1 min', h='$1 h', days='$1 jours'),
 'it': dict(ch='Cap.$1', slots='$1 slot', gold='$1 oro', s='$1 s', min='$1 min', h='$1 h', days='$1 giorni'),
 'ru': dict(ch='Гл.$1', slots='$1 ячеек', gold='$1 золота', s='$1 с', min='$1 мин', h='$1 ч', days='$1 дн.'),
 'tr': dict(ch='Böl.$1', slots='$1 yuva', gold='$1 altın', s='$1 sn', min='$1 dk', h='$1 sa', days='$1 gün'),
 'id': dict(ch='Bab $1', slots='$1 slot', gold='$1 emas', s='$1 dtk', min='$1 mnt', h='$1 jam', days='$1 hari'),
 'th': dict(ch='บทที่ $1', slots='$1 ช่อง', gold='$1 ทอง', s='$1 วิ', min='$1 นาที', h='$1 ชม.', days='$1 วัน'),
 'vi': dict(ch='Ch.$1', slots='$1 ô', gold='$1 vàng', s='$1 giây', min='$1 phút', h='$1 giờ', days='$1 ngày'),
 'pl': dict(ch='Rozdz.$1', slots='$1 miejsc', gold='$1 złota', s='$1 s', min='$1 min', h='$1 godz.', days='$1 dni'),
 'nl': dict(ch='H.$1', slots='$1 vakken', gold='$1 goud', s='$1 s', min='$1 min', h='$1 u', days='$1 dagen'),
}
os.makedirs(dst, exist_ok=True)
js = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
open(os.path.join(dst, L + '.js'), 'w', encoding='utf8').write(
    '/* 봉인 기사단 ' + L + ' 번역 사전 (tools/i18n/make_lang_js.py로 만듦) */\nwindow.I18N_X={lang:' + js(L) + ',D:' + js(D) + ',T:' + js(T) + ',E:' + js(E) + ',U:' + js(UNITS.get(L, {})) + '};\n')
print(L, len(D), len(T), len(E))
