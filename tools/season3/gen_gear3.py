#!/usr/bin/env python3
"""시즌 3 '독뿌리 수호' 방어구 겉모습: 게임에 이미 있는 LPC 장비 그림(game/g)을 겹치고
옥빛·금빛 두 가지 색 띠로 다시 칠해서 새 그림판을 만들어요 (새로 내려받는 그림 없음 → 출처는 기존 그대로).
 결과: game/g/<이름>.png + js/i_gear3.js (겹치는 순서 z)
 그림판 형식: 층마다 17줄(걷기4·베기4·찌르기4·쏘기4·쓰러짐1) × 64, 그 아래 층마다 구르기 4줄."""
import json, os
from PIL import Image
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(H, '..', '..', 'game', 'g')
s = open(os.path.join(H, 'base', 'index.html'), encoding='utf8').read()
GEAR, _ = json.JSONDecoder().raw_decode(s[s.index('const GEAR=') + 11:])
def ramp(stops):
    xs = [p for p, _ in stops]; cs = np.array([[int(c[i:i + 2], 16) for i in (1, 3, 5)] for _, c in stops], float)
    t = np.linspace(0, 1, 256); return np.stack([np.interp(t, xs, cs[:, i]) for i in range(3)], 1)
JADE = ramp([(0, '#06181a'), (.3, '#125046'), (.55, '#2f9a6a'), (.78, '#8ee0a0'), (.9, '#e8ffd0'), (1, '#fff3b0')])
GOLD = ramp([(0, '#2a1a08'), (.35, '#7a5418'), (.6, '#d0a038'), (.85, '#ffe488'), (1, '#fffbe0')])
MOSS = ramp([(0, '#081408'), (.4, '#1c4a26'), (.7, '#3f8a44'), (1, '#b8e890')])
RAMP = {'jade': JADE, 'gold': GOLD, 'moss': MOSS}
def paint(im, rp):
    a = np.array(im.convert('RGBA')); m = a[..., 3] > 0
    if not m.any(): return im
    L = (a[..., :3].max(2).astype(float) + a[..., :3].min(2)) / 2
    lo, hi = np.percentile(L[m], 2), np.percentile(L[m], 98)
    t = np.clip((L - lo) / max(1, hi - lo), 0, 1); a[..., :3][m] = RAMP[rp][(t[m] * 255).astype(int)].astype(np.uint8)
    return Image.fromarray(a)
# 새 이름: [(원본, 색), …]  (이름은 hat_helmet… 으로 시작해야 머리카락이 가려져요)
SET = {'hat_helmet_s3': [('hat_helmet_maximus', 'jade')],
       'torso_armour_s3': [('torso_armour_legion', 'jade'), ('tabG', 'moss')],
       'legs_armour_s3': [('legs_armour', 'jade')],
       'feet_armour_s3': [('feet_armour', 'gold')],
       'arms_armour_s3': [('arms_armour', 'gold')]}
# 투구·갑옷·하의는 옥빛, 장갑·장화는 금빛 (두 가지 색이 보이게)
out = {}
for name, parts in SET.items():
    lay = []
    for src, rp in parts:
        im = paint(Image.open(os.path.join(G, src + '.png')), rp); nl = len(GEAR[src]['z'])
        for j in range(nl):
            lay.append((im.crop((0, j * 1088, 832, j * 1088 + 1088)), im.crop((0, nl * 1088 + j * 256, 832, nl * 1088 + j * 256 + 256)), GEAR[src]['z'][j]))
    n = len(lay); sh = Image.new('RGBA', (832, n * 1344))
    for j, (a, b, z) in enumerate(lay): sh.paste(a, (0, j * 1088)); sh.paste(b, (0, n * 1088 + j * 256))
    sh.save(os.path.join(G, name + '.png')); out[name] = [z for _, _, z in lay]; print(name, sh.size, out[name])
open(os.path.join(H, 'js', 'i_gear3.js'), 'w', encoding='utf8').write('// gen_gear3.py 가 만든 파일 (손으로 고치지 않기)\nconst S3GZ=' + json.dumps(out) + ';\n')
