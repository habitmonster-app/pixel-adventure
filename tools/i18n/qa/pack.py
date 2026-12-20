# 언어별 스토어 자료 묶기 → /home/user/i18n_work/final/NN_<lang>/
import json, os, shutil, glob
W = '/home/user/i18n_work'
LANGS = ['ko', 'en', 'ja', 'zh-TW', 'zh-HK', 'es', 'pt', 'de', 'fr', 'it', 'ru', 'tr', 'id', 'th', 'vi', 'pl', 'nl']
NAME = {'ko': '한국어', 'en': '영어', 'ja': '일본어', 'zh-TW': '중국어 번체(대만)', 'zh-HK': '중국어 번체(홍콩)', 'es': '스페인어', 'pt': '포르투갈어', 'de': '독일어', 'fr': '프랑스어', 'it': '이탈리아어', 'ru': '러시아어', 'tr': '튀르키예어', 'id': '인도네시아어', 'th': '태국어', 'vi': '베트남어', 'pl': '폴란드어', 'nl': '네덜란드어'}
PLAY = {'ko': 'ko-KR', 'en': 'en-US', 'ja': 'ja-JP', 'zh-TW': 'zh-TW', 'zh-HK': 'zh-HK', 'es': 'es-419 (+ es-ES)', 'pt': 'pt-BR (+ pt-PT)', 'de': 'de-DE', 'fr': 'fr-FR', 'it': 'it-IT', 'ru': 'ru-RU', 'tr': 'tr-TR', 'id': 'id', 'th': 'th', 'vi': 'vi', 'pl': 'pl-PL', 'nl': 'nl-NL'}
APPLE = {'ko': 'Korean', 'en': 'English (U.S.)', 'ja': 'Japanese', 'zh-TW': 'Chinese (Traditional)', 'zh-HK': 'Chinese (Hong Kong)', 'es': 'Spanish (Mexico) + Spanish (Spain)', 'pt': 'Portuguese (Brazil)', 'de': 'German', 'fr': 'French', 'it': 'Italian', 'ru': 'Russian', 'tr': 'Turkish', 'id': 'Indonesian', 'th': 'Thai', 'vi': 'Vietnamese', 'pl': 'Polish', 'nl': 'Dutch'}
en = json.load(open(W + '/store_en.json'))
os.makedirs(W + '/final', exist_ok=True)
for i, L in enumerate(LANGS):
    d = W + '/final/%02d_%s' % (i + 1, L)
    os.makedirs(d, exist_ok=True)
    if L == 'en': t = en
    elif L == 'ko': t = None
    else: t = json.load(open(W + '/out/%s/c00.json' % L))
    for kind, sub in (('play', 'play_1920x1080'), ('ios', 'iphone_2796x1290'), ('ipad', 'ipad_2732x2048')):
        src = W + '/store_out/%s/%s' % (L, kind)
        if os.path.isdir(src):
            os.makedirs(d + '/' + sub, exist_ok=True)
            for f in sorted(glob.glob(src + '/*.png')): shutil.copy(f, d + '/' + sub + '/')
    fg = W + '/store_out/%s/feature-graphic-1024x500_%s.png' % (L, L)
    if os.path.exists(fg): shutil.copy(fg, d)
    v = W + '/vid_out/preview_%s.mp4' % L
    if os.path.exists(v): shutil.copy(v, d)
    if t is None:
        txt = ('# 한국어 (ko-KR)\n\n한국어 스토어 글은 지금 스토어에 있는 그대로 두면 돼요.\n바꿀 곳은 \'이 버전의 새로운 기능\'뿐이에요:\n\n'
               '- 이제 17개 언어로 즐길 수 있어요. 메뉴의 🌐 버튼으로 언제든 언어를 바꿔요\n- 작은 문제를 고쳤어요\n\n'
               '스크린샷 문구는 store_ko.json 과 같아요. 새 스크린샷으로 바꾸고 싶으면 폴더의 그림을 쓰세요.\n')
    else:
        def g(k): return t.get(k, '')
        txt = f"""# {NAME[L]} — 스토어에 붙여 넣을 글
구글 플레이 언어: {PLAY[L]}   |   앱스토어 언어: {APPLE[L]}

## 앱 이름 (30자까지)  [{len(g('S_name'))}자]
{g('S_name')}

## 앱스토어 부제 (30자까지)  [{len(g('S_subtitle'))}자]
{g('S_subtitle')}

## 구글 플레이 간단한 설명 (80자까지)  [{len(g('S_short'))}자]
{g('S_short')}

## 앱스토어 프로모션 텍스트 (170자까지)  [{len(g('S_promo'))}자]
{g('S_promo')}

## 앱스토어 키워드 (100자까지)  [{len(g('S_keywords'))}자]
{g('S_keywords')}

## 이 버전의 새로운 기능 (1.1.5)
{g('S_whatsnew')}

## 자세한 설명 (4000자까지)  [{len(g('S_full'))}자]
{g('S_full')}

## 스크린샷 문구 (그림에 이미 들어가 있어요, 참고용)
""" + ''.join(f"{n}. {g('C%da' % n)} — {g('C%db' % n)}\n" for n in range(1, 9))
    open(d + '/store_text_%s.txt' % L, 'w', encoding='utf8').write(txt)
    print(L, sorted(os.listdir(d)))
