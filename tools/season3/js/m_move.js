// ===== 2027-01-01: 1.1.12 '세계 지도에서 열린 장 입구로 순간이동'을 16~20장에도 =====
// 1.1.12는 2~6·8·11~15장 입구를 더했어요. 16~20장은 같은 방식(같은 비용 식, 최대 1000골드)으로 그 장의 야영지(귀환석 옆)에 내려요.
try{S3ID.forEach((id,i)=>{const ch=16+i,n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3===id);if(!n||TOWN79.some(t=>t.ch===ch))return;
  TOWN79.push({ch,n:RN3[id].split(' · ')[0]+' 야영지',land:[Math.floor(n.x/TS)-2,Math.floor(n.y/TS)+1],ok:()=>{const r=WORLD.find(w=>w.ch===ch);return !!(r&&P&&rState(r)==='open');}});});
 // 시즌 3 보스전·방어전·마무리 연출 중에는 막아요 (퀘스트 순간이동과 같은 조건)
 const _w=town79Why;town79Why=function(){const r=_w.apply(this,arguments);if(r)return r;if(G3.end||S2.wave||(G3.bs&&G3.bs.on))return '싸움이 끝난 뒤에 쓸 수 있어요';return '';};
}catch(e){}
