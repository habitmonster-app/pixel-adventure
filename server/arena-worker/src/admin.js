// 운영 화면 (다이스 서바이버 운영 화면과 같은 모양)
export default `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>봉인 기사단 운영</title><style>
body{margin:0;background:#15151c;color:#e8e8ee;font:14px/1.5 -apple-system,"Malgun Gothic","Apple SD Gothic Neo",sans-serif;padding:18px}
h1{font-size:26px;margin:0 0 14px}h2{font-size:20px;margin:26px 0 6px}
.nums{display:flex;flex-wrap:wrap;gap:6px 22px}.nums div{display:flex;flex-direction:column}.nums b{font-size:22px}.nums span{font-size:13px;color:#cfd0da}
.note{font-size:12px;color:#a0a3b4;margin:8px 0}
table{border-collapse:collapse;width:100%;font-size:13px}th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #2c2d38}th{font-weight:700;color:#cfd0da}
tr.h td{opacity:.5}tr.b td{opacity:.35;text-decoration:line-through}tr.b td.act{text-decoration:none;opacity:1}
button{background:#2a2c3a;color:#e8e8ee;border:1px solid #444760;border-radius:6px;padding:3px 8px;font-size:12px;cursor:pointer;margin-right:4px}button.red{border-color:#a04040;color:#ffb0a8}
input{background:#1d1e28;color:#fff;border:1px solid #444760;border-radius:6px;padding:6px 8px;font-size:14px}
#login{max-width:320px;margin:60px auto;display:flex;flex-direction:column;gap:10px}#err{color:#ff8a7a;font-size:12px}
.sus{color:#ffb84a;font-weight:700}.tag{font-size:11px;padding:0 6px;border-radius:6px;background:#333648}
</style></head><body>
<div id="login"><h1>봉인 기사단 운영</h1><input id="pw" type="password" placeholder="비밀번호"><button id="go">들어가기</button><div id="err"></div></div>
<div id="app" style="display:none"></div>
<script>
const $=id=>document.getElementById(id);const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LN={ko:'한국어',en:'영어',ja:'일본어','zh-TW':'중국어(대만)','zh-HK':'중국어(홍콩)',es:'스페인어',pt:'포르투갈어',de:'독일어',fr:'프랑스어',it:'이탈리아어',ru:'러시아어',tr:'튀르키예어',id:'인도네시아어',th:'태국어',vi:'베트남어',pl:'폴란드어',nl:'네덜란드어','?':'아직 모름'};
const CN={warrior:'전사',rogue:'도적',mage:'마법사'};let PW=sessionStorage.getItem('apw')||'',Q='';
async function call(b){const r=await fetch('/admin/api',{method:'POST',headers:{'content-type':'application/json','x-admin':PW},body:JSON.stringify(b||{})});if(r.status===401)throw new Error('pw');return r.json();}
// ----- 플레이 통계 표 (서버 src/stats.js) -----
const pc=(a,b)=>b?Math.round(100*a/b)+'%':'-';const f1=x=>(Math.round(x*10)/10).toString();
const TB=(head,rows)=>'<table><tr>'+head.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table>';
function statsHTML(s){let h='';
 h+='<h2>플레이 통계 <span class="tag">'+(s.since?E(s.since)+'부터 쌓임':'아직 없음')+'</span></h2><div class="note">앱이 중요한 순간을 숫자로만 모아 묶어 보낸 기록이에요(1.1.11부터, 인터넷 연결된 때만). 기기 번호만 쓰고 180일 뒤 지워요. 오늘 받은 순간 '+s.evToday+' / 하루 한도 '+s.evCap+'.</div>';
 h+='<h2>1. 플레이 현황 (한국 시간, 최근 14일)</h2><div class="note">한 판 = 앱을 켜서 내릴 때까지. 기기 = 그날 기록을 보낸 기기. 보스 처치율 = 끝난 보스 싸움 중 이긴 비율. 도중 닫음 = 보스 싸움 중에 앱을 내린 수.</div>';
 h+=TB(['날짜','기기','판','기기당 판','기기당 판 시간','기기당 켠 시간','기기당 쓰러짐','보스 도전','보스 처치율','도중 닫음','광고 (기기당)'],s.plays.map(x=>{const v=x.dv||1,m=x.secs/60;return [x.day.slice(5),x.dv,x.ses,f1(x.ses/v),x.ses?f1(m/x.ses)+'분':'-',f1(m/v)+'분',f1(x.die/v),x.bs,pc(x.bk,x.be),x.bq,x.ad+' ('+f1(x.ad/v)+')'];}));
 const G=['1분 안','1~3분','3~5분','5~10분','10~20분','20~40분','40분 넘게'],L={};s.sesLen.forEach(x=>L[x.g]=x);const NS=s.sesLen.reduce((a,x)=>a+x.n,0);
 h+='<h2>2. 한 판이 몇 분에 끝나나 (최근 14일, '+NS+'판)</h2><div class="note">쓰러진 비율 = 그 판에서 한 번이라도 쓰러진 판. 레벨 오른 비율 = 그 판에서 레벨이 한 번이라도 오른 판.</div>';
 h+=TB(['켜 있던 시간','판 수','전체 중','쓰러진 비율','레벨 오른 비율'],G.map((g,i)=>{const x=L[i]||{n:0,died:0,up:0};return [g,x.n,pc(x.n,NS),pc(x.died,x.n),pc(x.up,x.n)];}));
 const gn=s.gone;
 h+='<h2>3. 그만둔 사람 ('+gn.n+'대)</h2><div class="note">이 기능이 들어간 버전으로 처음 깔고, 3일 넘게 안 온 기기예요. 떠나기 전까지 몇 판 했는지와 어디서 멈췄는지.</div>';
 h+='<div style="display:flex;gap:22px;flex-wrap:wrap"><div style="flex:1;min-width:260px">'+TB(['떠나기 전 판 수','기기','비율'],['1판','2판','3~5판','6~10판','11판 넘게'].map((g,i)=>[g,gn.s[i],pc(gn.s[i],gn.n)]))+'</div>';
 h+='<div style="flex:1;min-width:260px">'+TB(['멈춘 레벨','기기','비율'],['Lv.1','Lv.2~4','Lv.5~9','Lv.10~14','Lv.15~19','Lv.20 이상'].map((g,i)=>[g,gn.l[i],pc(gn.l[i],gn.n)]))+'</div>';
 h+='<div style="flex:1;min-width:260px">'+TB(['끝낸 장','기기','비율'],Object.keys(gn.c).sort((a,b)=>a-b).map(c=>[c==0?'아직 1장 중':c+'장까지',gn.c[c],pc(gn.c[c],gn.n)]))+'</div></div>';
 const F=s.fr,n0=F.n0||0,ST=[['처음 켬',n0],['이야기 끝 (보거나 건너뜀)',F.st],['기사 만듦 (직업 고름)',F.nc],['첫 몬스터 처치',F.k1],['첫 퀘스트 끝',F.q1],['Lv.5',F.lv5],['첫 보스 처치',F.bk],['1장 끝',F.ch1],['Lv.10',F.lv10],['3장 끝',F.ch3],['Lv.15 (투기장 열림)',F.lv15],['투기장 1판',F.ar]];
 h+='<h2>4. 처음 해 보는 길 (새로 깐 기기 '+n0+'대)</h2><div class="note">이 기능이 들어간 버전으로 처음 깐 기기 중 그 단계까지 온 비율. 이야기 건너뜀 '+pc(F.stskip,F.st)+' · 튜토리얼 한 단계라도 건너뜀 '+pc(F.tsk,n0)+' · 튜토리얼 끔 '+pc(F.toff,n0)+' · 3판 이상 함 '+pc(F.s3,n0)+'</div>';
 h+=TB(['단계','기기','처음 켠 기기 중','바로 앞 단계 중'],ST.map((x,i)=>[E(x[0]),x[1]|0,pc(x[1],n0),i?pc(x[1],ST[i-1][1]):'-']));
 // 유지율: 주별로 묶기 (그 날짜가 아직 안 온 묶음은 빼고 계산)
 const W={};s.ret.forEach(x=>{const dt=new Date(x.d+'T00:00:00Z'),wd=(dt.getUTCDay()+6)%7;dt.setUTCDate(dt.getUTCDate()-wd);const k=dt.toISOString().slice(0,10);
  const w=W[k]=W[k]||{n:0,c:{1:[0,0],7:[0,0],14:[0,0],30:[0,0]}};w.n+=x.n;for(const N of [1,7,14,30]){const due=new Date(x.d+'T00:00:00Z');due.setUTCDate(due.getUTCDate()+N);if(due.toISOString().slice(0,10)<s.today){w.c[N][0]+=x['r'+N];w.c[N][1]+=x.n;}}});
 const RT=N=>c=>c[N][1]?pc(c[N][0],c[N][1])+' <span style="color:#a0a3b4">('+c[N][0]+'/'+c[N][1]+')</span>':'아직';
 h+='<h2>5. 유지율 (처음 온 주별, 최근 90일)</h2><div class="note">처음 켠 날부터 딱 1·7·14·30일째에 다시 켠 비율이에요(인터넷 연결된 때만). 그날이 아직 안 온 기기는 빼고 계산해요. 이 표는 지금까지 쌓인 접속 기록으로 바로 보여요.</div>';
 h+=TB(['처음 온 주','새 기기','1일째','7일째','14일째','30일째'],Object.keys(W).sort().reverse().slice(0,13).map(k=>{const w=W[k];return [k.slice(5)+' 주',w.n,RT(1)(w.c),RT(7)(w.c),RT(14)(w.c),RT(30)(w.c)];}));
 const P=s.adPlace,PK=Object.keys(P),AD={};s.adDay.forEach(x=>{(AD[x.day]=AD[x.day]||{})[x.p]=x.n;});
 h+='<h2>6. 광고 몇 번 보나 (최근 14일)</h2><div class="note">광고를 끝까지 봐서 보상을 받은 수(장 넘어갈 때 전면 광고는 끝까지 뜬 수). 본 기기 = 그날 광고를 1번 이상 본 기기.</div>';
 h+=TB(['날짜','광고','본 기기','기기당'].concat(PK.map(k=>E(P[k]))),s.plays.map(x=>[x.day.slice(5),x.ad,x.addv,f1(x.ad/(x.dv||1))].concat(PK.map(k=>(AD[x.day]||{})[k]||0))));
 const AP={};s.adPer.forEach(x=>AP[x.g]=x.m);const AN=s.adPer.reduce((a,x)=>a+x.m,0);
 h+='<div class="note" style="margin-top:12px">하루에 광고를 몇 번 봤나 (최근 7일, 기기·하루 '+AN+'개 기준)</div>';
 h+=TB(['하루 광고','기기·하루','비율'],['0번','1~2번','3~5번','6~10번','10번 넘게'].map((g,i)=>[g,AP[i]|0,pc(AP[i]|0,AN)]));
 return h;}
async function load(){let d;try{d=await call({q:Q});}catch(e){$('login').style.display='flex';$('app').style.display='none';$('err').textContent='비밀번호가 맞지 않아요';return;}
 $('login').style.display='none';$('app').style.display='block';const t=d.top;
 const ago=ms=>{const m=Math.round((d.now-ms)/60000);return m<60?m+'분 전':m<1440?Math.round(m/60)+'시간 전':Math.round(m/1440)+'일 전';};
 let h='<h1>봉인 기사단 운영</h1><div class="nums">'+[[t.dev,'기기'],[t.nick,'닉네임'],[t.a24,'24시간 접속'],[t.a7,'7일 접속'],[t.newToday,'오늘 새 기기'],[t.hidden,'숨김'],[t.banned,'차단']].map(x=>'<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('')+'</div>';
 h+='<div class="note">게임 언어별 기기 (최근 30일 접속): '+(d.langs.map(x=>E(LN[x.lang]||x.lang)+' '+x.n).join(' · ')||'아직 없음')+'</div>';
 h+='<h2>이용 현황 (한국 시간, 최근 14일)</h2><div class="note">접속 = 그날 게임을 켠 기기(인터넷 연결된 때만). 새 기기 = 처음 켠 날. 다음 날 다시 옴 = 그날 새 기기 중 다음 날에도 켠 수. 장 깸 = 그날 새로 장을 끝낸 기기. 투기장 = 그날 도전 판수(도전한 사람 수).</div>';
 h+='<table><tr><th>날짜</th><th>접속</th><th>새 기기</th><th>다음 날 다시 옴</th><th>닉네임 정함</th><th>장 깸</th><th>투기장</th></tr>'+d.days.map(x=>'<tr><td>'+x.d.slice(5)+'</td><td>'+x.act+'</td><td>'+x.neu+'</td><td>'+(x.back==null?'내일 알 수 있어요':x.back)+'</td><td>'+x.nick+'</td><td>'+x.ch+'</td><td>'+x.fights+(x.fights?' ('+x.fighters+'명)':'')+'</td></tr>').join('')+'</table>';
 if(d.st&&d.st.err)h+='<div class="note">플레이 통계를 못 불러왔어요: '+E(d.st.err)+'</div>';
 if(d.st&&!d.st.err)h+=statsHTML(d.st);
 if(d.duel){const u=d.duel,L=u.lim||{};h+='<h2>실시간 결투 (오늘, UTC 기준)</h2><div class="nums">'+[[u.now,'지금 연결'],[u.peak|0,'오늘 최대 동시'],[u.rooms,'열린 방'],[u.room|0,'만든 방 / '+L.ROOM_DAY],[u.fight|0,'결투 시작'],[u.conn|0,'연결 / '+L.CONN_DAY],[u.msg|0,'메시지 / '+L.MSG_DAY]].map(x=>'<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('')+'</div><div class="note">한도를 넘으면 그날은 새 결투를 받지 않아요(무료 요금제 보호). 메시지 20개 = 요청 1개.</div>';}
 h+='<h2>어디까지 왔나 (전체 기기 '+t.dev+')</h2><table><tr><th>단계</th><th>기기 수</th><th>전체 중</th></tr>'+d.funnel.map(x=>'<tr><td>'+E(x[0])+'</td><td>'+x[1]+'</td><td>'+(t.dev?Math.round(100*x[1]/t.dev):0)+'%</td></tr>').join('')+'</table>';
 h+='<h2>투기장 직업별 승률 (최근 7일, 도전한 쪽 기준)</h2><div class="note">'+(d.cls.map(x=>E(CN[x.cls]||x.cls)+' '+Math.round(100*x.w/x.n)+'% ('+x.w+'/'+x.n+')').join(' · ')||'아직 없음')+'</div>';
 h+='<h2>투기장 순위 상위 30 <span class="tag">이번 주 '+E(d.wk)+'부터</span></h2><div class="note"><input id="q" placeholder="닉네임 찾기" value="'+E(Q)+'"> <button id="qs">찾기</button> ⚠ = 레벨에 비해 전투력이 너무 높음(조작 의심)</div>';
 h+='<table><tr><th>#</th><th>닉네임</th><th>직업</th><th>Lv</th><th>전투력</th><th>점수</th><th>승/패</th><th>마지막 접속</th><th></th></tr>'+d.rank.map((r,i)=>'<tr class="'+(r.banned?'b':r.hidden?'h':'')+'"><td>'+(i+1)+'</td><td>'+(r.nick?E(r.nick):'<i>(지움: '+E(r.nick_block||'')+')</i>')+'</td><td>'+E(CN[r.cls]||r.cls)+'</td><td>'+r.lv+'</td><td>'+r.cp+(r.sus?' <span class="sus">⚠</span>':'')+'</td><td>'+r.score+'</td><td>'+r.w+'/'+r.l+'</td><td>'+ago(r.last_seen)+'</td><td class="act">'
  +'<button data-a="'+(r.hidden?'unhide':'hide')+'" data-d="'+E(r.dev)+'">'+(r.hidden?'숨김 풀기':'숨기기')+'</button>'+(r.nick?'<button data-a="clearnick" data-d="'+E(r.dev)+'">닉네임 지우기</button>':'')
  +'<button class="red" data-a="'+(r.banned?'unban':'ban')+'" data-d="'+E(r.dev)+'">'+(r.banned?'차단 풀기':'차단')+'</button></td></tr>').join('')+'</table>';
 h+='<div class="note">숨기기 = 순위표와 상대 목록에서 빠짐. 닉네임 지우기 = 다음에 투기장 들어올 때 새 닉네임을 정해야 함. 차단 = 그 기기는 투기장을 못 씀(게임은 그대로).</div>';
 $('app').innerHTML=h;
 document.querySelectorAll('button[data-a]').forEach(b=>b.onclick=async()=>{const n={hide:'숨길까요',ban:'차단할까요',clearnick:'닉네임을 지울까요'}[b.dataset.a];if(n&&!confirm(n+'?'))return;await call({act:b.dataset.a,dev:b.dataset.d});load();});
 $('qs').onclick=()=>{Q=$('q').value.trim();load();};$('q').onkeydown=e=>{if(e.key==='Enter'){Q=$('q').value.trim();load();}};}
$('go').onclick=()=>{PW=$('pw').value;sessionStorage.setItem('apw',PW);load();};$('pw').onkeydown=e=>{if(e.key==='Enter')$('go').click();};
if(PW)load();
</script></body></html>`;
