# 한 번만 실행: game/index.html(한/영)을 17개 언어 구조로 바꿈.
#   python3 tools/i18n/patch_multi.py game/index.html
# - 언어 고르기·사전 불러오기(i18n/<언어>.js) 스크립트를 맨 앞에 넣음
# - 글자 바꾸기 장치가 영어 말고 다른 언어 사전도 쓰게 함 (없는 문장은 영어로)
# - (한국어,영어) 짝으로 쓰던 곳(T133/TX/T5/LT)이 다른 언어도 고르게 함
# - 🌐 버튼을 언어 목록 창으로 바꿈
# 게임 코드·수치·저장(pxclassic2)은 그대로.
import sys, re
P = sys.argv[1]
s = open(P, encoding='utf8').read()
assert 'I18N_LANGS' not in s, 'already patched'

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:80])
    s = s.replace(old, new)

LOADER = r'''<script>/* 17개 언어: 고른 언어(또는 폰 언어)를 정하고, 한/영이 아니면 그 언어 사전(i18n/<언어>.js)을 불러옴 */
(function(){
var LANGS=[['ko','한국어'],['en','English'],['ja','日本語'],['zh-TW','繁體中文'],['zh-CN','简体中文'],['es','Español'],['pt','Português'],['de','Deutsch'],['fr','Français'],['it','Italiano'],['ru','Русский'],['tr','Türkçe'],['id','Bahasa Indonesia'],['th','ไทย'],['vi','Tiếng Việt'],['pl','Polski'],['nl','Nederlands']];
window.I18N_LANGS=LANGS;var low={};LANGS.forEach(function(x){low[x[0].toLowerCase()]=x[0];});
function norm(v){v=String(v||'').toLowerCase().replace(/_/g,'-');if(!v)return null;if(low[v])return low[v];
 if(v.indexOf('zh')===0)return /hant|-tw|-hk|-mo/.test(v)?'zh-TW':'zh-CN';
 var b=v.split('-')[0];if(b==='in')b='id';if(b==='nb'||b==='no')return null;return low[b]||null;}
window.I18N_NORM=norm;
var LS='pxclassic2_lang',L=null;try{L=localStorage.getItem(LS);}catch(e){}
try{var q=(location.search.match(/[?&]lang=([A-Za-z_-]+)/)||[])[1];if(q&&norm(q)){L=norm(q);try{localStorage.setItem(LS,L);}catch(e){}}}catch(e){}
L=norm(L);
if(!L){var a=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||'ko'];for(var i=0;i<a.length&&!L;i++)L=norm(a[i]);if(!L)L='en';}
window.LANG=L;
window.LANGNAME=function(){for(var i=0;i<LANGS.length;i++)if(LANGS[i][0]===window.LANG)return LANGS[i][1];return window.LANG;};
if(L!=='ko'&&L!=='en')document.write('<script src="i18n/'+L+'.js"><\/script>');
})();
</script>
'''
# 1) 맨 앞 불러오기
rep('<meta charset="utf-8">\n<script>window.I18N_EN=', '<meta charset="utf-8">\n' + LOADER + '<script>window.I18N_EN=')

# 2) 글자 바꾸기 장치
rep('''var LS='pxclassic2_lang',L=null;
try{L=localStorage.getItem(LS);}catch(e){}
try{var q=(location.search.match(/[?&]lang=(ko|en)/)||[])[1];if(q){L=q;try{localStorage.setItem(LS,q);}catch(e){}}}catch(e){}
if(L!=='ko'&&L!=='en'){var nl=((navigator.languages&&navigator.languages[0])||navigator.language||'ko').toLowerCase();L=nl.indexOf('ko')===0?'ko':'en';}
window.LANG=L;
window.setLang=function(l){try{localStorage.setItem(LS,l);}catch(e){}try{if(typeof save==='function')save();}catch(e){}location.reload();};
if(L!=='en')return;
document.documentElement.lang='en';
var D=window.I18N_EN||{},''',
'''var LS='pxclassic2_lang',L=window.LANG||'ko';
window.setLang=function(l){try{localStorage.setItem(LS,l);}catch(e){}try{if(typeof save==='function')save();}catch(e){}location.reload();};
window.L10N=function(k,e){return L==='en'?e:k;};
if(L==='ko')return;
document.documentElement.lang=L;
// 다른 언어: XL={lang,D:{한국어:번역},T:[[정규식,번역]],E:{영어:번역}} — 없는 문장은 영어로
var XL=(L!=='en'&&window.I18N_X&&window.I18N_X.lang===L)?window.I18N_X:null,DX=XL?XL.D:null,EX=XL?(XL.E||{}):null;
var D=window.I18N_EN||{},''')

rep('''var NUM=/\\d+(?:\\.\\d+)?/g;
for(var k in D){''', '''var NUM=/\\d+(?:\\.\\d+)?/g;
var NTX={};if(DX){for(var kx in DX){var vx=DX[kx];if(typeof vx!=='string')continue;if(!rev.has(vx))rev.set(vx,kx);
 if(/\\d/.test(kx)){var knx=kx.match(NUM),vnx=vx.match(NUM)||[];if(knx.slice().sort().join(',')===vnx.slice().sort().join(',')&&knx.join(',')===vnx.join(','))NTX[kx.replace(NUM,'#')]=vx.replace(NUM,'#');}}}
for(var k in D){''')

rep('''var TP=[];for(var i=0;i<T.length;i++){try{TP.push([new RegExp('^'+T[i][0]+'$'),T[i][1]]);}catch(e){}}''',
'''var TP=[];for(var i=0;i<T.length;i++){try{TP.push([new RegExp('^'+T[i][0]+'$'),T[i][1]]);}catch(e){}}
var TPX=[];if(XL&&XL.T){for(var i2=0;i2<XL.T.length;i2++){try{TPX.push([new RegExp('^'+XL.T[i2][0]+'$'),XL.T[i2][1]]);}catch(e){}}}''')

rep('''function core(s){
 if(D.hasOwnProperty(s))return D[s];''', '''function coreX(s){
 if(DX.hasOwnProperty(s))return DX[s];
 if(/\\d/.test(s)){var nums=s.match(NUM),k=s.replace(NUM,'#');if(NTX.hasOwnProperty(k)){var j=0;return NTX[k].replace(/#/g,function(){return nums[j++];});}}
 for(var i=0;i<TPX.length;i++){var m=s.match(TPX[i][0]);if(m){return TPX[i][1].replace(/\\$(\\d)/g,function(_,n){return tr(m[+n]||'');});}}
 return null;}
function core(s){
 if(DX){var rx=coreX(s);if(rx!=null)return rx;}
 if(D.hasOwnProperty(s))return D[s];''')

rep('''r=r.replace(FR,function(x){var y=D[x];return''', '''r=r.replace(FR,function(x){var y=(DX&&DX.hasOwnProperty(x))?DX[x]:D[x];return''')
rep('''function buildFR(){var ks=Object.keys(D).filter(''', '''function buildFR(){var ks=Object.keys(D).concat(DX?Object.keys(DX).filter(function(k){return !D.hasOwnProperty(k);}):[]).filter(''')

rep('''window.trEN=tr;''', '''window.trEN=tr;
// (한국어,영어) 짝 글자: 다른 언어면 영어 문장으로 그 언어 찾기 → 없으면 한국어로 찾기 → 없으면 영어
var ETP=[];if(EX){for(var ek in EX){if(ek.indexOf('{')<0)continue;var src=ek.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&').replace(/\\\\\\{(\\d)\\\\\\}/g,'(.+?)');try{ETP.push([new RegExp('^'+src+'$'),EX[ek],(ek.match(/\\{\\d\\}/g)||[]).map(function(x){return +x[1];})]);}catch(e){}}}
function trE(e){if(e==null)return e;e=String(e);if(EX.hasOwnProperty(e))return EX[e];
 for(var i=0;i<ETP.length;i++){var m=e.match(ETP[i][0]);if(m){var ord=ETP[i][2];return ETP[i][1].replace(/\\{(\\d)\\}/g,function(_,n){var p=ord.indexOf(+n);var v=p<0?'':m[p+1];return EX.hasOwnProperty(v)?EX[v]:v;});}}
 return null;}
window.L10N=function(k,e){if(!XL)return e;var r=trE(e);if(r!=null)return r;if(k!=null){var t=tr(String(k));if(!KO.test(t))return t;}return e;};''')

rep('''nTC.set.call(st,'html[lang=en] *{word-break:normal!important;overflow-wrap:break-word}');''',
    '''nTC.set.call(st,'html:not([lang=ko]) *{word-break:normal!important;overflow-wrap:break-word}');''')

# 3) (한국어,영어) 짝 함수들
rep("const T133=(k,e)=>window.LANG==='en'?e:k;", "const T133=(k,e)=>window.L10N?window.L10N(k,e):(window.LANG==='en'?e:k);")
rep("const EN=()=>window.LANG==='en',TX=(k,e)=>EN()?e:k;", "const EN=()=>window.LANG==='en',TX=(k,e)=>window.L10N?window.L10N(k,e):(EN()?e:k);")
rep(" const T5=(k,e)=>window.LANG==='en'?e:k;", " const T5=(k,e)=>window.L10N?window.L10N(k,e):(window.LANG==='en'?e:k);")
rep(" const LT=o=>o==null?'':typeof o==='string'?o:(window.LANG==='en'?(o.en||o.ko):(o.ko||o.en))||'';",
    " const LT=o=>{if(o==null)return '';if(typeof o==='string')return o;const l=window.LANG;if(l==='ko')return o.ko||o.en||'';if(o[l])return o[l];if(l==='en')return o.en||o.ko||'';return (window.L10N&&o.en?window.L10N(o.ko,o.en):(o.en||o.ko))||'';};")

# 4) 🌐 버튼 → 언어 목록 창
rep('''/* 언어 바꾸기 버튼: 메뉴(설정 칸) + 첫 화면 위쪽 */
(function(){
 var en=window.LANG==='en',lab=en?'한국어':'English';''', '''/* 언어 바꾸기 버튼: 메뉴(설정 칸) + 첫 화면 위쪽 → 누르면 17개 언어 목록 */
window.openLangPicker=function(){
 if(document.getElementById('langPick'))return;
 var o=document.createElement('div');o.id='langPick';o.setAttribute('data-noi18n','1');
 o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:max(12px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));box-sizing:border-box';
 var h='<div style="background:#14101a;border:2px solid #b08a4a;border-radius:12px;padding:12px;width:min(520px,100%);max-height:100%;overflow:auto;box-sizing:border-box;font-family:system-ui,sans-serif">'
  +'<div style="display:flex;align-items:center;justify-content:space-between;margin:0 2px 10px;color:#e0b866;font-weight:700;font-size:15px"><span>🌐 Language</span><button data-x="1" style="background:none;border:0;color:#e0b866;font-size:20px;line-height:20px;padding:2px 6px">✕</button></div>'
  +'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:6px">';
 (window.I18N_LANGS||[]).forEach(function(x){var on=x[0]===window.LANG;h+='<button data-lg="'+x[0]+'" style="padding:9px 6px;border-radius:8px;font-size:14px;border:1px solid '+(on?'#ffd34a':'#5a4a30')+';background:'+(on?'#3a2a10':'#201a26')+';color:'+(on?'#ffd34a':'#eadfc8')+'">'+x[1]+'</button>';});
 h+='</div></div>';
 if(window.rawHTML)rawHTML(o,h);else o.innerHTML=h;
 o.onclick=function(ev){var b=ev.target.closest&&ev.target.closest('button');ev.stopPropagation();
  if(ev.target===o||(b&&b.getAttribute('data-x'))){o.remove();return;}
  if(b&&b.getAttribute('data-lg')){var l=b.getAttribute('data-lg');if(l===window.LANG){o.remove();return;}window.setLang(l);}};
 document.body.appendChild(o);};
(function(){
 var lab=window.LANGNAME?window.LANGNAME():(window.LANG==='en'?'English':'한국어');''')
rep('''b.onclick=function(){window.setLang(en?'ko':'en');};g.appendChild(b);}''', '''b.onclick=function(){window.openLangPicker();};g.appendChild(b);}''')
rep('''  c.onclick=function(){window.setLang(en?'ko':'en');};document.getElementById('sel').appendChild(c);}}''', '''  c.onclick=function(){window.openLangPicker();};document.getElementById('sel').appendChild(c);}}''')
rep('''<button class="tt-sm tt-lang" data-l="1">🌐 ${EN()?'한국어':'English'}</button>`);''', '''<button class="tt-sm tt-lang" data-l="1" data-noi18n="1">🌐 ${window.LANGNAME?window.LANGNAME():(EN()?'English':'한국어')}</button>`);''')
rep('''e.querySelector('[data-l]').onclick=ev=>{ev.stopPropagation();if(window.setLang)window.setLang(EN()?'ko':'en');};''', '''e.querySelector('[data-l]').onclick=ev=>{ev.stopPropagation();if(window.openLangPicker)window.openLangPicker();};''')
open(P, 'w', encoding='utf8').write(s)
print('patched', len(s))
