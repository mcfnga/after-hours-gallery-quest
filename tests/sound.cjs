// Sound on phones: silent until a finished tap, then music and effects on the title screen and in both views.
const {chromium,devices}=require('playwright');const path=require('path');
const TAPS=`(()=>{const c0=AudioNode.prototype.connect;window.__ctx=[];AudioNode.prototype.connect=function(d,...a){if(d instanceof AudioDestinationNode){const c=this.context;if(!c.__an){c.__an=c.createAnalyser();c.__an.fftSize=2048;__ctx.push(c)}c0.call(this,c.__an)}return c0.call(this,d,...a)};
window.__peak=async ms=>{let m=0;const t=performance.now();while(performance.now()-t<ms){for(const c of __ctx)if(c.state==='running'){const b=new Float32Array(2048);c.__an.getFloatTimeDomainData(b);for(const v of b)m=Math.max(m,Math.abs(v))}await new Promise(r=>setTimeout(r,20))}return+m.toFixed(3)};
window.__state=()=>__ctx.filter(c=>c.state!=='closed').map(c=>c.state)})()`;
(async()=>{const b=await chromium.launch();let bad=0;const ok=(n,v,t)=>{if(!t)bad=1;console.log(t?'ok  ':'FAIL',n,JSON.stringify(v))};
for(const session of[true,false]){const{defaultBrowserType,...o}=devices['iPhone 13'];const c=await b.newContext(o),p=await c.newPage();p.on('pageerror',e=>{bad=1;console.log('ERR',e.message)});
 await p.addInitScript(TAPS);await p.addInitScript(session?"Object.defineProperty(navigator,'audioSession',{value:{type:'auto'}})":"window.__hum=[];const pl=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){__hum.push(this);return pl.call(this)}");
 await p.goto('file://'+path.join(__dirname,'../index.html'));await p.waitForTimeout(500);const n=session?'media session: ':'silent track: ';
 const peak=ms=>p.evaluate(m=>__peak(m),ms),tap=async id=>{const r=await p.locator('#'+id).boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
 ok(n+'silent before a tap',await p.evaluate(()=>__state()),(await p.evaluate(()=>__state())).length===0);
 await p.touchscreen.tap(195,200);let v=await peak(900);ok(n+'title music',v,v>.01);const st=await p.evaluate(()=>__state());ok(n+'one running context',st,st.length===1&&st[0]==='running');
 if(session){const t=await p.evaluate(()=>navigator.audioSession.type);ok(n+'asks for playback',t,t==='playback')}else{const h=await p.evaluate(()=>__hum.length&&!__hum[0].paused&&__hum[0].loop);ok(n+'loop is playing',h,h===true)}
 await tap('snd');await p.waitForTimeout(150);v=await peak(500);ok(n+'button mutes',v,v===0);const saved=await p.evaluate(()=>localStorage.getItem('afterHoursNGA.quest.v1.mute'));ok(n+'choice is saved',saved,saved==='1');
 if(session){const t=await p.evaluate(()=>navigator.audioSession.type);ok(n+'mute releases playback',t,t==='auto')}else{const h=await p.evaluate(()=>__hum[0].paused);ok(n+'mute stops the loop',h,h)}
 await tap('snd');await p.waitForTimeout(150);v=await peak(700);ok(n+'button brings sound back',v,v>.01);
 await tap('bA');for(let i=0;i<16;i++){await tap('bA');await p.waitForTimeout(60)}v=await peak(900);const m=await p.evaluate(()=>[__side.v.mode,__game.mode]);ok(n+'top-down music',[v,m],v>.01&&m[0]==='top');
 await p.evaluate(()=>{const G=__game;G.clearDialog();for(const f of['boss:wb0','hc:wb0','boss:wb1','hc:wb1'])G.S.f[f]=1;G.S.it={flashlight:1,rope:1};G.enterRoom('wb0','6,1',205,78);__side.keys.right=1});await p.waitForTimeout(1500);await p.evaluate(()=>__side.keys.right=0);
 for(let i=0;i<8;i++){await tap('bA');await p.waitForTimeout(60)}v=await peak(900);const m2=await p.evaluate(()=>__side.v.mode);ok(n+'side-view music',[v,m2],v>.01&&m2==='play');
 await p.evaluate(()=>Promise.all(__ctx.filter(c=>c.state==='running').map(c=>c.suspend())));await tap('bB');v=await peak(600);ok(n+'comes back after an interruption',v,v>.01);
 // a context that never restarts is replaced
 await p.evaluate(()=>{const c=__ctx.find(c=>c.state==='running');c.resume=()=>new Promise(()=>{});return c.suspend()});await tap('bB');await p.waitForTimeout(1700);await tap('bB');v=await peak(700);ok(n+'replaces a stuck context',v,v>.01);
 await c.close()}
// effects alone: the music schedulers are the page's two 40 ms timers, so leave those out
{const{defaultBrowserType,...o}=devices['iPhone 13'];const c=await b.newContext(o),p=await c.newPage();p.on('pageerror',e=>{bad=1;console.log('ERR',e.message)});await p.addInitScript(TAPS);await p.addInitScript("const si=setInterval;window.setInterval=(f,t,...a)=>t===40?0:si(f,t,...a)");await p.goto('file://'+path.join(__dirname,'../index.html'));await p.waitForTimeout(500);
 const tap=async id=>{const r=await p.locator('#'+id).boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)},heard=async id=>{await p.waitForTimeout(900);const q=p.evaluate(()=>__peak(600));await tap(id);return q};
 await p.touchscreen.tap(195,200);await p.waitForTimeout(900);let v=await p.evaluate(()=>__peak(300));ok('effects: quiet without music',v,v===0);await tap('bA');for(let i=0;i<16;i++){await tap('bA');await p.waitForTimeout(60)}v=await heard('bB');ok('effects: top-down baton',v,v>.005);
 await p.evaluate(()=>{const G=__game;G.clearDialog();for(const f of['boss:wb0','hc:wb0','boss:wb1','hc:wb1'])G.S.f[f]=1;G.S.it={flashlight:1,rope:1};G.enterRoom('wb0','6,1',205,78);__side.keys.right=1});await p.waitForTimeout(1500);await p.evaluate(()=>__side.keys.right=0);for(let i=0;i<8;i++){await tap('bA');await p.waitForTimeout(60)}v=await heard('bB');ok('effects: side-view baton',[v,await p.evaluate(()=>__side.v.mode)],v>.005);await c.close()}
await b.close();process.exitCode=bad})()
