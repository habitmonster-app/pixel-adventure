// ev.json(임팩트 시각) → 게임과 같은 소리로 wav 만들기 (node sound.js ev.json out.wav 길이초)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const ev=JSON.parse(fs.readFileSync(process.argv[2]));const dur=+process.argv[4]||30;
 const b=await chromium.launch();const pg=await b.newPage();
 const b64=await pg.evaluate(async([ev,dur])=>{const sr=44100,ac=new OfflineAudioContext(1,sr*dur,sr),out=ac.createGain();out.gain.value=.5;out.connect(ac.destination);
  function tone(f,d,type,v,t0,f2){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t0+d);g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+.008);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);o.connect(g);g.connect(out);o.start(t0);o.stop(t0+d+.02);}
  const nb=ac.createBuffer(1,sr*.5,sr);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
  function noise(d,v,t0,hp,lp){const s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();s.buffer=nb;f.type=hp?'highpass':'lowpass';f.frequency.value=hp||lp||1200;g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);s.connect(f);f.connect(g);g.connect(out);s.start(t0);s.stop(t0+d+.02);}
  const FX={boom153:(t,v)=>{tone(72,.5,'sine',.95*v,t,28);tone(150,.14,'square',.14*v,t,55);noise(.42,.55*v,t,0,520);noise(.08,.3*v,t,2600);},thud153:(t,v)=>{tone(115,.24,'sine',.7*v,t,42);noise(.16,.32*v,t,0,760);}};
  for(const [ms,k,v] of ev){const t=ms/1000;if(t>0&&t<dur-1)FX[k](t,v);}
  const buf=await ac.startRendering(),d=buf.getChannelData(0),n=d.length,ab=new ArrayBuffer(44+n*2),dv=new DataView(ab);
  const w=(o,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(o+i,s.charCodeAt(i));};w(0,'RIFF');dv.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,sr,true);dv.setUint32(28,sr*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);w(36,'data');dv.setUint32(40,n*2,true);
  for(let i=0;i<n;i++)dv.setInt16(44+i*2,Math.max(-1,Math.min(1,d[i]))*32767,true);let s='';const u=new Uint8Array(ab);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s);},[ev,dur]);
 fs.writeFileSync(process.argv[3],Buffer.from(b64,'base64'));await b.close();})();
