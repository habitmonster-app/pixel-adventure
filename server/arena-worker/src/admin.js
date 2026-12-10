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
async function load(){let d;try{d=await call({q:Q});}catch(e){$('login').style.display='flex';$('app').style.display='none';$('err').textContent='비밀번호가 맞지 않아요';return;}
 $('login').style.display='none';$('app').style.display='block';const t=d.top;
 const ago=ms=>{const m=Math.round((d.now-ms)/60000);return m<60?m+'분 전':m<1440?Math.round(m/60)+'시간 전':Math.round(m/1440)+'일 전';};
 let h='<h1>봉인 기사단 운영</h1><div class="nums">'+[[t.dev,'기기'],[t.nick,'닉네임'],[t.a24,'24시간 접속'],[t.a7,'7일 접속'],[t.newToday,'오늘 새 기기'],[t.hidden,'숨김'],[t.banned,'차단']].map(x=>'<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('')+'</div>';
 h+='<div class="note">게임 언어별 기기 (최근 30일 접속): '+(d.langs.map(x=>E(LN[x.lang]||x.lang)+' '+x.n).join(' · ')||'아직 없음')+'</div>';
 h+='<h2>이용 현황 (한국 시간, 최근 14일)</h2><div class="note">접속 = 그날 게임을 켠 기기(인터넷 연결된 때만). 새 기기 = 처음 켠 날. 다음 날 다시 옴 = 그날 새 기기 중 다음 날에도 켠 수. 장 깸 = 그날 새로 장을 끝낸 기기. 투기장 = 그날 도전 판수(도전한 사람 수).</div>';
 h+='<table><tr><th>날짜</th><th>접속</th><th>새 기기</th><th>다음 날 다시 옴</th><th>닉네임 정함</th><th>장 깸</th><th>투기장</th></tr>'+d.days.map(x=>'<tr><td>'+x.d.slice(5)+'</td><td>'+x.act+'</td><td>'+x.neu+'</td><td>'+(x.back==null?'내일 알 수 있어요':x.back)+'</td><td>'+x.nick+'</td><td>'+x.ch+'</td><td>'+x.fights+(x.fights?' ('+x.fighters+'명)':'')+'</td></tr>').join('')+'</table>';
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
