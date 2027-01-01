/* ===================== 몬스터 무리 싸움 · 손맛 (feel152) =====================
   칼데리온에서 먼저 해 본 것 중 봉인 기사단에 맞는 것만 골라 넣어요. 숫자는 여기 한 곳.
   ① 무리 싸움(꺼 둠, 2027-01-01 사용자 결정 — 몰이 사냥이 2배 느려짐): 가까이 덤비는 일반 몬스터가 3마리 이상이면, 한 번에 2마리만 때리고 나머지는 둘러싸고 차례를 기다려요.
      (보스·정예·멀리서 쏘는 몬스터·허수아비는 빼요. 9장 결계 방어 중에는 꺼요)
   ② 멈칫: 예전엔 화면 전체가 잠깐 멈췄는데, 이제 맞은 몬스터와 주인공 그림만 멈추고 나머지는 계속 움직여요.
      보통 0.05초 · 치명타 0.12초 · 처치 0.15초 · 보스/정예 마지막 한 방 0.22초
   ③ 벽 튕김: 치명타로 날아간 몬스터가 벽이나 다른 몬스터에 부딪히면 피해 20% 더 · 0.7초 넘어짐 (보스·정예 제외)
   ④ 기술 기억: 기본 공격 중에 누른 기술을 0.4초 기억했다가 공격이 끝나면 바로 써요
   저장(pxclassic2)은 건드리지 않아요. 끄려면 손맛152의 값을 0으로. */
const 손맛152={무리:0,멈칫:1,벽:1,기억:1,
 동시공격:2,기다림거리:4,간격:14,무리거리:170,
 멈칫보통:.05,멈칫치명:.12,멈칫처치:.15,멈칫마지막:.22,
 벽피해:.2,벽넘어짐:.7,기억초:.4};
(function(){try{
 const H=손맛152,ST={hits:0,heroHits:0,slams:0,buf:0};window.FEEL152=ST;
 const plain=m=>m&&m.m&&m.st!=='dead'&&!m.m.boss&&!m.m.elite&&!m.m.dummy&&!m.m.range&&!m.cl10&&!m.dec2&&!m.b2&&(m.m.sp|0)>0;
 const big=m=>m&&m.m&&(m.m.boss||m.m.elite);
 const defOn=()=>{try{return typeof S9!=='undefined'&&S9&&S9.def;}catch(e){return 0;}};

 // ---- ② 멈칫 · ③ 벽 튕김 준비 (hurt 바깥에 감싸요) ----
 const _h=hurt;hurt=function(m,dmg){
  const alive=m&&m.m&&m.st!=='dead'&&m.hp>0,cr=CRIT,hs0=HS;
  const r=_h.apply(this,arguments);
  if(!alive||!m.m||m.m.dummy)return r;
  if(H.멈칫){HS=hs0;   // 화면 전체 멈춤 대신
   const dead=m.st==='dead'||m.hp<=0;
   const t=dead?(big(m)?H.멈칫마지막:H.멈칫처치):(cr?H.멈칫치명:H.멈칫보통);
   m.hs152=Math.max(m.hs152||0,t);hero.hs152=Math.max(hero.hs152||0,t);hero.hf152=hero.f;
   if(dead){shake=Math.max(shake,big(m)?5:1.6);}}
  if(H.벽&&cr&&!big(m)&&m.st!=='dead'&&m.kbv>40){m.kb152=.5;m.kd152=dmg;}   // 0.5초 안에 부딪히면 벽 튕김
  return r;};

 // 그림만 멈추기: 몬스터는 동작을 멈추고(계산·이동은 그대로), 주인공은 그림만 그 자리에
 const _an=anim;anim=function(e,dt){if(H.멈칫&&e&&e!==hero&&e.hs152>0&&dt>0){e.hs152-=dt;return;}return _an.apply(this,arguments);};
 const _dh=drawHero;drawHero=function(e){if(H.멈칫&&e&&e.hs152>0&&e.st==='atk'&&e.hf152!=null){const f=e.f;e.f=e.hf152;try{return _dh.apply(this,arguments);}finally{e.f=f;}}return _dh.apply(this,arguments);};

 // ---- ① 무리 싸움 ----
 const wait=new Set();
 function herdPre(dt){wait.clear();if(!H.무리||!P||hero.st==='dead'||defOn())return;
  const L=[];for(const m of mobs){if(!plain(m)||!m.angry)continue;if(Math.hypot(m.x-hero.x,m.y-hero.y)<H.무리거리)L.push(m);}
  for(const m of L){if(m.tk152>0){m.tk152-=dt;if(m.st==='atk')m.ta152=1;else if(m.ta152||m.tk152<=0){m.tk152=0;m.ta152=0;m.rs152=.5;}}
   if(m.rs152>0)m.rs152-=dt;}
  if(L.length<3){for(const m of L){m.w152=0;}return;}
  let n=L.filter(m=>m.tk152>0||m.st==='atk').length;
  const free=L.filter(m=>!(m.tk152>0)&&m.st!=='atk').sort((a,b)=>((a.rs152>0)-(b.rs152>0))||((b.w152||0)-(a.w152||0))||(Math.hypot(a.x-hero.x,a.y-hero.y)-Math.hypot(b.x-hero.x,b.y-hero.y)));
  for(const m of free){if(n<H.동시공격&&!(m.rs152>0)){m.tk152=3;m.ta152=0;m.w152=0;n++;continue;}
   m.w152=(m.w152||0)+dt;wait.add(m);if(!(m.hold>0)){m.hold=1e-4;m.hm152=1;}}}
 function herdPost(dt){if(!wait.size)return;const L=[...wait];
  for(const m of L){if(m.hm152){m.hm152=0;if(m.hold<=0)m.hold=0;}
   if(m.st==='dead'||m.st==='atk'||m.frz>0||m.kbv>5)continue;
   const R=(m.m.range||24)+H.기다림거리;let dx=m.x-hero.x,dy=m.y-hero.y;const l=Math.hypot(dx,dy)||1;
   // 둘러싸기: 원 위의 제자리 + 서로 밀어내기
   let tx=hero.x+dx/l*R,ty=hero.y+dy/l*R;
   for(const o of mobs){if(o===m||o.st==='dead')continue;const ox=m.x-o.x,oy=m.y-o.y,ol=Math.hypot(ox,oy);if(ol>0&&ol<H.간격){tx+=ox/ol*(H.간격-ol);ty+=oy/ol*(H.간격-ol);}}
   // 뒤로 물러나지는 않아요: 원보다 멀면 다가오고, 원 안이면 그 자리에 서서 기다려요
   if(l<R+6){m.st='idle';m.d=dirTo(m,hero);continue;}let mx=tx-m.x,my=ty-m.y;
   if(Math.hypot(mx,my)>4)moveEnt(m,mx,my,m.m.sp*1.4*(m.slow>0?.45:1),dt);else m.st='idle';
   m.d=dirTo(m,hero);}}

 // ---- ③ 벽 튕김 ----
 function slamPre(dt){if(!H.벽)return;for(const m of mobs){if(!(m.kb152>0))continue;m.kb152-=dt;if(m.st==='dead'||!(m.kbv>40)){if(!(m.kbv>40))m.kb152=0;continue;}
   const nx=m.x+m.kbx*m.kbv*dt*1.5,ny=m.y+m.kby*m.kbv*dt*1.5;let hitO=null;
   const wall=blocked(m,nx,m.y)&&blocked(m,m.x,ny);
   if(!wall)for(const o of mobs){if(o===m||o.st==='dead'||o.m.dummy)continue;if(Math.hypot(nx-o.x,ny-o.y)<20){hitO=o;break;}}
   if(!wall&&!hitO)continue;
   m.kb152=0;m.kbv=0;const d=Math.max(1,Math.round((m.kd152||0)*H.벽피해));
   m.frz=Math.max(m.frz||0,H.벽넘어짐);shake=Math.max(shake,3);ST.slams++;
   try{const o=CUR;CUR=DEFX;burst(m.x,m.y-20,'#ffe08a',10,120,2);CUR=o;}catch(e){}
   pop(m.x,m.y-70,'쾅!','#ffe08a');hurt(m,d);if(hitO&&!big(hitO)&&hitO.st!=='dead'){hitO.frz=Math.max(hitO.frz||0,H.벽넘어짐*.6);hurt(hitO,Math.round(d*.5));}}}

 // ---- ④ 기술 기억 ----
 let BUF=null;const _cs=castSkill;castSkill=function(id,silent){
  if(H.기억&&!silent&&P&&hero.st==='atk'&&!talk&&hero.st!=='dead'&&SKBY[id]&&skLv(id)&&cdLeft(id)<=0){BUF={id,t:H.기억초};ST.buf++;return false;}
  return _cs.apply(this,arguments);};
 function bufTick(dt){if(!BUF)return;BUF.t-=dt;if(BUF.t<0||!P||hero.st==='dead'||talk){BUF=null;return;}if(hero.st==='atk')return;const b=BUF;BUF=null;_cs(b.id);}

 // 맞은 횟수 세기 (시험용)
 const _hd=heroDamage;heroDamage=function(){ST.heroHits++;return _hd.apply(this,arguments);};

 const _u=update;update=function(dt){
  if(dt>0){try{slamPre(dt);herdPre(dt);}catch(e){wait.clear();}}
  const r=_u.apply(this,arguments);
  if(dt>0){try{herdPost(dt);bufTick(dt);if(hero.hs152>0)hero.hs152-=dt;}catch(e){}}
  return r;};
}catch(e){}})();
