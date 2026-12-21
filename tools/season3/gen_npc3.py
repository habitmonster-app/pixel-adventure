#!/usr/bin/env python3
# 시즌 3 새 인물 4명(마렌·엘리아·하린·우르반)을 Universal LPC 조각으로 조합한다.
# 쓰는 법: python3 gen_npc3.py <캐시폴더>   (캐시폴더/dl 에 조각을 내려받고, 캐시폴더/pal/*.json 팔레트를 읽음)
# 결과: game/m/s3n_<이름>.png (576x320: 걷기 4줄(위·왼·아래·오른) + 쓰러짐 1줄), 쓴 조각 목록 npc3_parts.json
import sys, os, json, subprocess
from PIL import Image
CACHE = sys.argv[1]
ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, '..', '..', 'game', 'm')
B = 'https://raw.githubusercontent.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator/master/spritesheets/'
PAL = {p: json.load(open(os.path.join(CACHE, 'pal', p + '.json'))) for p in ['body', 'hair', 'cloth', 'metal']}
BASE = {'body': 'light', 'hair': 'orange', 'cloth': 'white', 'metal': None}
used = {}

def get(rel):
    out = os.path.join(CACHE, 'dl', rel)
    if not os.path.exists(out):
        os.makedirs(os.path.dirname(out), exist_ok=True)
        r = subprocess.run(['curl', '-sf', '--retry', '3', '--max-time', '60', '-o', out, B + rel])
        if r.returncode:
            if os.path.exists(out): os.remove(out)
            raise SystemExit('없음: ' + rel)
    return Image.open(out).convert('RGBA')

def hx(s): s = s.lstrip('#'); return tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))

def recolor(im, kind, dst, src=None):
    P = PAL[kind]; s = [hx(c) for c in P[src or BASE[kind]]]; d = [hx(c) for c in (P[dst] if isinstance(dst, str) else dst)]
    m = dict(zip(s, d)); px = im.load(); hit = tot = 0
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if not a: continue
            tot += 1
            if (r, g, b) in m: hit += 1; px[x, y] = m[(r, g, b)] + (a,)
            elif kind == 'hair':  # 팔레트에 없는 중간색은 가장 가까운 색으로
                k = min(s, key=lambda c: (c[0] - r) ** 2 + (c[1] - g) ** 2 + (c[2] - b) ** 2)
                px[x, y] = m[k] + (a,)
    return im, hit, tot

def layer(who, spec):
    # spec: (경로, 팔레트종류 또는 None, 색, [원본색]) / 경로에 {a} = walk|hurt
    path, kind, col = spec[0], spec[1] if len(spec) > 1 else None, spec[2] if len(spec) > 2 else None
    src = spec[3] if len(spec) > 3 else None
    res = []
    for a in ('walk', 'hurt'):
        rel = path.replace('{a}', a)
        im = get(rel)
        if kind:
            im, hit, tot = recolor(im, kind, col, src)
            if tot and hit < tot * .5: print('  ! 색 바꿈 적음', who, rel, hit, tot)
        used.setdefault(who, []).append(rel)
        res.append(im)
    return res

def build(who, specs):
    W = Image.new('RGBA', (576, 256)); H = Image.new('RGBA', (384, 64))
    for sp in specs:
        w, h = layer(who, sp)
        W.alpha_composite(w.crop((0, 0, 576, 256))); H.alpha_composite(h.crop((0, 0, 384, 64)))
    S = Image.new('RGBA', (576, 320)); S.paste(W, (0, 0)); S.paste(H, (0, 256))
    # 원본 조각에 섞인 외톨이 점(1~2픽셀) 지움
    import numpy as np
    from scipy import ndimage
    A = np.array(S); lab, n = ndimage.label(A[..., 3] > 0, structure=np.ones((3, 3)))
    sz = ndimage.sum(A[..., 3] > 0, lab, range(1, n + 1))
    for i, v in enumerate(sz):
        if v <= 2: A[lab == i + 1] = 0
    return Image.fromarray(A)

def P(d, a='{a}'): return d + '/' + a + '.png'
def V(d, v): return d + '/{a}/' + v + '.png'

MINT = ['#1f3a2c', '#3f7a55', '#69a878', '#94cf9c', '#bfe8bd', '#e4f8dc']
CH = {
 # 마렌: 남부 정찰대장. 짧은 검은 머리, 짙은 녹색 망토, 가죽 경갑, 짧은 창
 'maren': [
  (P('cape/solid/bg'), 'cloth', 'forest'),
  (V('weapon/polearm/spear/background', 'spear'),),
  (P('body/bodies/male'), 'body', 'amber'),
  (P('feet/boots/revised/male'), 'cloth', 'walnut'),
  (P('legs/pants/male'), 'cloth', 'charcoal'),
  (P('torso/clothes/longsleeve/longsleeve/male'), 'cloth', 'forest'),
  (P('torso/armour/leather/male'), 'cloth', 'leather'),
  (V('torso/waist/belt_leather/male', 'walnut'),),
  (P('arms/hands/gloves/male'), 'cloth', 'walnut'),
  (P('cape/solid/fg'), 'cloth', 'forest'),
  (V('neck/capeclip/male', 'forest'),),
  (P('head/heads/human/male'), 'body', 'amber'),
  (P('hair/messy1/adult'), 'hair', 'black'),
  (V('weapon/polearm/spear/foreground', 'spear'),),
 ],
 # 엘리아: 정화사제. 은빛 긴 머리, 흰색·연녹색 사제복, 정화 수정 지팡이
 'elia': [
  (V('weapon/magic/crystal/universal/background', 'green'),),
  (P('body/bodies/female'), 'body', 'light'),
  (P('feet/shoes/basic/thin'), 'cloth', 'white'),
  (V('torso/clothes/robe/female', 'white'),),
  (P('legs/skirts/straight/thin'), 'cloth', 'white'),
  (V('torso/waist/sash/female', 'green'),),
  (P('shoulders/mantal/thin'), 'cloth', MINT),
  (V('neck/gem/pear/female', 'green'),),
  (P('head/heads/human/female'), 'body', 'light'),
  (P('hair/long_straight/adult'), 'hair', 'white'),
  (V('hat/formal/tiara/adult', 'silver'),),
  (V('weapon/magic/crystal/universal/foreground', 'green'),),
 ],
 # 하린: 약초꾼. 갈색 단발, 초록 두건, 방수 가죽옷, 약초 바구니
 'harin': [
  (V('backpack/basket/bg', 'round'),),
  (P('body/bodies/female'), 'body', 'light'),
  (P('feet/boots/fold/thin'), 'cloth', 'walnut'),
  (P('legs/pants/thin'), 'cloth', 'brown'),
  (V('torso/clothes/blouse_longsleeve/female', 'leather'),),
  (V('torso/waist/belt_leather/female', 'walnut'),),
  (V('neck/scarf', 'white'),),
  (V('backpack/basket/fg', 'round'),),
  (P('head/heads/human/female'), 'body', 'light'),
  (P('hair/bob/adult'), 'hair', 'light_brown'),
  (P('hat/cloth/bandana/adult'), 'cloth', 'green'),
 ],
 # 우르반: 옛 연구원. 희끗한 머리, 낡은 회색 연구복, 단안경
 'urban': [
  (P('body/bodies/male'), 'body', 'light'),
  (P('feet/shoes/basic/male'), 'cloth', 'charcoal'),
  (P('legs/pants/male'), 'cloth', 'slate'),
  (P('torso/clothes/longsleeve/longsleeve2_buttoned/male'), 'cloth', 'gray'),
  (V('torso/waist/belt_leather/male', 'charcoal'),),
  (V('torso/jacket/trench/male', 'gray'),),
  (P('head/heads/human/male_elderly'), 'body', 'light'),
  (P('beards/beard/trimmed'), 'hair', 'gray'),
  (P('hair/parted/adult'), 'hair', 'gray'),
  (V('facial/monocle/right/adult', 'gold'),),
 ],
}
if __name__ == '__main__':
    for who, specs in CH.items():
        S = build(who, specs); S.save(os.path.join(OUT, 's3n_%s.png' % who)); print(who, 'ok')
    json.dump(used, open(os.path.join(ROOT, 'npc3_parts.json'), 'w'), ensure_ascii=False, indent=1)
