#!/usr/bin/env python3
# 시즌 3 공격 효과 그림 변환: art_src/fx<번호>.png (8칸 x 2줄, 분홍 또는 초록 배경) → game/m/s3fx_<이름>.png (8칸 한 줄) + js/i_fxdata.js
# 배경은 색을 빼서 반투명으로 지움(연기처럼 비치는 부분이 배경색으로 물들지 않게).
import os, json
import numpy as np
from PIL import Image
from scipy import ndimage
ROOT = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(ROOT, '..', '..', 'game', 'm')
# 원본 파일: [줄마다 효과 이름]
SRC = {'fx1': ['pool', 'spit'], 'fx2': ['roots', 'nova'], 'fx3': ['shield', 'brazier'], 'fx4': ['spore', 'shock']}
CW, CH = 192, 256

def key(a):
    r, g, b = [a[..., i].astype(float) for i in range(3)]
    grn = a[6, 6, 1] > a[6, 6, 0] * 1.5 and a[6, 6, 1] > a[6, 6, 2] * 1.5
    k = np.clip((g - np.maximum(r, b)) if grn else (np.minimum(r, b) - g), 0, 255) / 255.  # 배경색 기운
    al = np.clip(1 - k * 1.15, 0, 1); al[al < .12] = 0
    s = np.maximum(al, 1e-3); bgc = np.array([0, 255, 0] if grn else [255, 0, 255], float)
    f = (a[..., :3].astype(float) - (1 - al[..., None]) * bgc) / s[..., None]
    return np.dstack([np.clip(f, 0, 255), al * 255]).astype(np.uint8)

meta = {}
for src, names in SRC.items():
    p = os.path.join(ROOT, 'art_src', src + '.png')
    if not os.path.exists(p): continue
    a = np.array(Image.open(p).convert('RGB')); h, w = a.shape[:2]; rows = len(names)
    for ri, nm in enumerate(names):
        sheet = Image.new('RGBA', (CW * 8, CH)); box = None; mass = []
        for c in range(8):
            x0, x1, y0, y1 = round(w * c / 8) + 6, round(w * (c + 1) / 8) - 6, round(h * ri / rows) + 6, round(h * (ri + 1) / rows) - 7
            k = key(a[y0:y1, x0:x1])
            lab, n = ndimage.label(k[..., 3] > 0)  # 부스러기 지움
            if n:
                sz = ndimage.sum(k[..., 3] > 0, lab, range(1, n + 1)); k[..., 3] = np.where(np.isin(lab, [i + 1 for i, v in enumerate(sz) if v >= 12]), k[..., 3], 0)
            im = Image.fromarray(k).resize((CW, CH), Image.LANCZOS); sheet.paste(im, (c * CW, 0))
            al = np.array(im)[..., 3] > 60; mass.append(al.sum())
            if al.any():
                ys, xs = np.where(al); b = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
                box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
        # 기준점: 가장 큰 칸의 덩어리 가운데
        c = int(np.argmax(mass)); al = np.array(sheet.crop((c * CW, 0, c * CW + CW, CH)))[..., 3] > 120; ys, xs = np.where(al)
        meta[nm] = dict(CW=CW, CH=CH, ax=int(np.median(xs)), ay=int(np.median(ys)), bw=int(box[2] - box[0]), bh=int(box[3] - box[1]))
        sheet.save(os.path.join(OUT, 's3fx_%s.png' % nm)); print(nm, meta[nm])
open(os.path.join(ROOT, 'js', 'i_fxdata.js'), 'w').write('// gen_fx3.py가 만든 파일 (직접 고치지 않기)\nconst FXA3=' + json.dumps(meta) + ';\n')
