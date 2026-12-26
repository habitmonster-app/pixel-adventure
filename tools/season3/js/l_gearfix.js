// ===== 2026-12-26 장비 점검: 드롭 목록 · 장비 상자 · 세트 판정 · 전설 제작 =====
// 1) 시즌 3 세트 판정: 기존 세트 판정(이름 앞글자)에 s3_ 가 없어서 일반 장비 계산으로 넘어가, 낀 뒤 수치가 목록과 달랐어요.
//    (예: 정화대검 영웅 97×1.1=107 이어야 하는데 94) 맹세 세트(o30)와 같은 방식으로 더해요. 저장에는 원래 장비 id·등급만 있어서 이미 가진 장비도 바로 맞아요.
SETLV81.s3=60;
{const _so=setOf81;setOf81=function(b){return /^s3_/.test(b||'')?'s3':_so.apply(this,arguments);};}
// 빙월·빙철(s2_)도 같은 문제예요. 출시판 쪽 수정(장비 정리 스레드, SETLV81.s2=55)이 들어오기 전까지 개발판에서도 같은 줄을 써요. 들어온 뒤에는 건너뛰어요.
if(!SETLV81.s2){SETLV81.s2=55;const _so=setOf81;setOf81=function(b){return /^s2_/.test(b||'')?'s2':_so.apply(this,arguments);};}
for(const k in VIEW81)delete VIEW81[k];

// 2) 드롭·상자 목록: 일반 장비는 50레벨 단계가 마지막이라 59레벨부터 목록이 비었어요(장비가 안 떨어지고, 상자는 전체 장비에서 뽑혀 낮은 레벨이 나옴).
//    목록이 비면 한 레벨씩 내려가며 가장 가까운 목록을 써요. 58레벨까지는 그대로예요.
{const _p=pool107;pool107=function(lv,T){let r=_p.apply(this,arguments);for(let l=lv-1;!r.length&&l>=28;l--)r=_p.call(this,l,T);return r;};}

// 3) 전설 제작: 제작법 찾기 목록에 11~15장(빙월)·16~20장(독뿌리) 제작이 없어서 전설 제작이 7~10장 세트에서 멈췄어요.
try{if(!CHREC81.some(x=>x[0]==='frostRec'))CHREC81.push(['frostRec','빙월 장비']);if(!CHREC81.some(x=>x[0]==='plagueRec'))CHREC81.push(['plagueRec','정화 작업대']);}catch(e){}
