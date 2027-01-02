// 먹먹한 음악 들어 보기: 마을 곡 12초(앞 6초 창 닫힘, 뒤 6초 창 열림) wav + 화면 2장
const {chromium}=require('playwright');const fs=require('fs');
const html=fs.readFileSync('/home/user/pixel-adventure/game/index.html','utf8');
const town=html.match(/town:\{n:'샘빛 마을'[^\n]*\n[^\n]*\n/)[0];
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
 const b64=await pg.evaluate(async(src)=>{const SONG=eval('({'+src+'})');const s=SONG.town;const sr=44100,dur=12,ac=new OfflineAudioContext(1,sr*dur,sr);
  const bgmG=ac.createGain(),F=ac.createBiquadFilter();F.type='lowpass';F.frequency.value=20000;F.Q.value=.7;bgmG.gain.value=35/100*.22*2.2;bgmG.connect(F);F.connect(ac.destination);
  F.frequency.setValueAtTime(20000,5.99);F.frequency.setTargetAtTime(600,6,.08);bgmG.gain.setValueAtTime(bgmG.gain.value,5.99);bgmG.gain.setTargetAtTime(bgmG.gain.value*.75,6,.12);
  const hz=m=>440*Math.pow(2,(m-69)/12);
  function tone(f,d,type,v,t0){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+.008);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);o.connect(g);g.connect(bgmG);o.start(t0);o.stop(t0+d+.02);}
  const nb=ac.createBuffer(1,sr*.5,sr);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
  function drum(ch,t){if(ch==='k'){tone(120,.16,'sine',.9,t);return;}const x=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();x.buffer=nb;f.type='highpass';f.frequency.value=ch==='s'?1500:6500;const v=ch==='s'?.45:.18,d=ch==='s'?.11:.04;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);x.connect(f);f.connect(g);g.connect(bgmG);x.start(t);x.stop(t+d+.02);}
  const e=60/s.bpm/2;let t=.05,step=0;while(t<dur-.3){const i=step%s.lead.length,m=s.lead[i],bi=(i/4|0)%s.bass.length;if(m)tone(hz(m),e*.9,s.lt,s.lv||.5,t);if(i%4===0)tone(hz(s.bass[bi]),e*3.6,s.bt||'triangle',.7,t);const d=s.dr&&s.dr[i%s.dr.length];if(d&&d!=='.')drum(d,t);step++;t+=e;}
  const buf=await ac.startRendering(),d=buf.getChannelData(0),n=d.length,ab=new ArrayBuffer(44+n*2),dv=new DataView(ab);
  const w=(o,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(o+i,s.charCodeAt(i));};w(0,'RIFF');dv.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,sr,true);dv.setUint32(28,sr*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);w(36,'data');dv.setUint32(40,n*2,true);
  for(let i=0;i<n;i++)dv.setInt16(44+i*2,Math.max(-1,Math.min(1,d[i]))*32767,true);let q='';const u=new Uint8Array(ab);for(let i=0;i<u.length;i+=8192)q+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(q);},town);
 fs.writeFileSync('/tmp/vid/muf.wav',Buffer.from(b64,'base64'));await b.close();
 // 화면 2장
 await new Promise(r=>require('./h.js')(async(pg)=>{await pg.evaluate(()=>{hero.x=(MAP.cx)*TS+16;hero.y=(MAP.cy)*TS+110;try{setZoom(3);}catch(e){}});await pg.waitForTimeout(3000);
  await pg.evaluate(()=>{try{closeAll();}catch(e){}document.querySelectorAll('.m143').forEach(m=>m.remove());});await pg.waitForTimeout(400);await pg.screenshot({path:'/tmp/vid/muf1.png'});
  await pg.evaluate(()=>{try{openInv();}catch(e){}});await pg.waitForTimeout(800);await pg.screenshot({path:'/tmp/vid/muf2.png'});
  console.log('muf',await pg.evaluate(()=>MOOD153.muf));r();},{save:'/home/user/pixel-adventure/tools/season3/test/save_s3done.json',w:900,h:420}));
})();
