/* ===== 1.1.12 (일본 리뷰 '워프 안 됨·이동 귀찮음·조작성', 사용자 결정 A·B·D) =====
   A. 세계 지도: 열린 장의 입구로 모두 순간이동 (2~6·8·11~15장 · 비용은 거점과 같은 식, 최대 1000골드)
   B. 퀘스트 순간이동(⚡) 비용도 최대 1000골드
   D. 왼쪽 화면 어디를 눌러도 그 자리에 조이스틱이 생겨요 (원래 조이스틱 자리는 그대로 씀) */
(function(){
 // ---- A ----
 try{if(typeof TOWN79!=='undefined'&&typeof WORLD!=='undefined'){
  const open=ch=>{const r=WORLD.find(w=>w.ch===ch);return !!(r&&P&&rState(r)==='open');};
  const add=(ch,n,land)=>{if(!TOWN79.some(t=>t.ch===ch)&&land&&isFinite(land[0])&&isFinite(land[1]))TOWN79.push({ch,n,land,ok:()=>open(ch)});};
  add(2,'여명초원 입구',[MAP.dawn+2,MAP.ry]);
  add(3,'안개숲 입구',[MAP.camp[0],MAP.ry]);
  add(4,'가시왕숲 입구',[249,MAP.ry]);
  add(5,'버려진 전초기지',[356,MAP.ry]);
  add(6,'버려진 광산 · 폐광 입구',[732,30]);
  add(8,'왕성 지하 1층 · 준비 공간',[1700,27]);
  for(const w of WORLD)if(w.ch>=11&&w.s2){try{const A=R2(w.s2);if(A&&A.entry)add(w.ch,w.n,[A.entry[0],A.entry[1]]);}catch(e){}}
  // 시즌 2 보스·파도 싸움 중에도 막아요 (퀘스트 순간이동과 같은 조건)
  const _w=town79Why;town79Why=function(){const r=_w.apply(this,arguments);if(r)return r;
   if(typeof S2!=='undefined'&&S2&&(S2.end||S2.wave||(S2.bs&&S2.bs.on)))return '싸움이 끝난 뒤에 쓸 수 있어요';return '';};
 }}catch(e){}
 // ---- B ---- (다른 장의 조건 덧씌우기가 다 끝난 맨 뒤에서 감싸요)
 try{const _ti=tpInfo45;tpInfo45=function(){const i=_ti.apply(this,arguments);if(i)i.cost=Math.min(1000,i.cost);return i;};}catch(e){}
 // ---- D ----
 try{const C=$('c'),J=$('joy');if(!C||!J)return;
  const st=document.createElement('style');st.textContent=
   '#joyF{position:fixed;z-index:3;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.2);pointer-events:none;display:none}'+
   '#joyF i{position:absolute;left:33px;top:33px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.3)}';
  document.head.appendChild(st);
  const F=document.createElement('div');F.id='joyF';F.innerHTML='<i></i>';document.body.appendChild(F);const K=F.firstChild;
  let id=null,ox=0,oy=0;const downs=new Set();
  const end=()=>{if(id==null)return;id=null;F.style.display='none';K.style.transform='';joy={x:0,y:0};J.style.opacity='';};
  C.addEventListener('pointerdown',e=>{downs.add(e.pointerId);
   if(downs.size>1){end();return;}               // 두 손가락 = 확대/축소
   if(!P||!playing||talk||hero.st==='dead')return;
   if(e.clientX>innerWidth*.5)return;            // 왼쪽 화면만
   id=e.pointerId;ox=e.clientX;oy=e.clientY;F.style.left=ox+'px';F.style.top=oy+'px';F.style.display='block';J.style.opacity='.35';
   try{C.setPointerCapture(id);}catch(_){}});
  C.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;let dx=e.clientX-ox,dy=e.clientY-oy;const l=Math.hypot(dx,dy),R=40;if(l>R){dx*=R/l;dy*=R/l;}
   K.style.transform=`translate(${dx}px,${dy}px)`;joy={x:dx/R,y:dy/R};});
  const up=e=>{downs.delete(e.pointerId);if(e.pointerId===id)end();};
  C.addEventListener('pointerup',up);C.addEventListener('pointercancel',up);
  addEventListener('blur',()=>{downs.clear();end();});
 }catch(e){}
})();
