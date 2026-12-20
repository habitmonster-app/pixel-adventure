# 번역할 글자 모으기: 런타임 사전(한→영) + 코드 속 (한,영) 짝 + 정규식 틀
import re, json, sys
SP = sys.argv[1]  # scratchpad
s = open(sys.argv[2], encoding='utf8').read()
rt = json.load(open(SP + '/runtime_en.json', encoding='utf8'))
KO = re.compile('[가-힣]')

def match_paren(i):  # s[i]=='(' -> index of matching ')'
    d = 0; q = None; j = i
    while j < len(s):
        c = s[j]
        if q:
            if c == '\\': j += 2; continue
            if c == q: q = None
            elif q == '`' and s.startswith('${', j):
                k = j + 2; dd = 1
                while dd:
                    if s[k] == '{': dd += 1
                    elif s[k] == '}': dd -= 1
                    k += 1
                j = k; continue
        else:
            if c in '\'"`': q = c
            elif c in '([{': d += 1
            elif c in ')]}':
                d -= 1
                if d == 0: return j
        j += 1
    return -1

def split_top(a, sep):
    out = []; d = 0; q = None; cur = ''; j = 0
    while j < len(a):
        c = a[j]
        if q:
            cur += c
            if c == '\\': cur += a[j+1]; j += 2; continue
            if c == q: q = None
        else:
            if c in '\'"`': q = c; cur += c
            elif c in '([{': d += 1; cur += c
            elif c in ')]}': d -= 1; cur += c
            elif c == sep and d == 0: out.append(cur); cur = ''
            else: cur += c
        j += 1
    out.append(cur); return out

def unq(lit):
    lit = lit.strip()
    if len(lit) >= 2 and lit[0] in '\'"' and lit[-1] == lit[0]:
        return lit[1:-1].replace("\\'", "'").replace('\\"', '"').replace('\\n', '\n')
    return None

def to_tpl(arg):
    parts = split_top(arg, '+'); out = ''; n = 0; lits = 0
    for p in parts:
        p = p.strip()
        u = unq(p)
        if u is not None: out += u; lits += 1
        elif p.startswith('`') and p.endswith('`'):
            body = p[1:-1]
            def rep(m):
                nonlocal n
                r = '{%d}' % n; n += 1; return r
            out += re.sub(r'\$\{[^}]*\}', rep, body); lits += 1
        else: out += '{%d}' % n; n += 1
    return out if lits else None

pairs = {}
for m in re.finditer(r'\b(T133|TX|T5)\(', s):
    i = m.end() - 1; j = match_paren(i)
    args = split_top(s[i+1:j], ',')
    if len(args) != 2: continue
    k, e = to_tpl(args[0]), to_tpl(args[1])
    if e and KO.search(e) is None and k: pairs[e] = k
# 코드 속 ['한국어','English'] 짝
for m in re.finditer(r"\[\s*'((?:\\.|[^'\\])*)'\s*,\s*'((?:\\.|[^'\\])*)'\s*\]", s):
    k, e = m.group(1), m.group(2)
    if KO.search(k) and e and not KO.search(e):
        pairs.setdefault(e.replace("\\'", "'"), k.replace("\\'", "'"))
items = []
for k, v in rt['D'].items():
    if isinstance(v, str) and v.strip(): items.append({'id': 'D' + str(len(items)), 'ko': k, 'en': v})
D = {it['en'] for it in items}
for e, k in pairs.items():
    items.append({'id': 'E' + str(len(items)), 'ko': k, 'en': e})
for i, (rx, en) in enumerate(rt['T']):
    if isinstance(en, str): items.append({'id': 'T%d' % i, 'ko': rx, 'en': en, 'note': 'regex template: keep $1 $2 placeholders'})
json.dump(items, open(SP + '/items.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
print(len(items), len(pairs), sum(len(x['en']) for x in items))
