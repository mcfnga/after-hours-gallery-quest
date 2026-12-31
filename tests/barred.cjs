// Barred rooms: the door says why, Start then A leaves, and a save made at the moment of defeat wakes up safe with life.
const {chromium,devices}=require('playwright');const path=require('path'),FILE=process.argv[2]||path.join(__dirname,'../index.html');
(async()=>{const b=await chromium.launch(),c=await b.newContext({...devices['iPhone 13']}),p=await c.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});
const boot=`const s=__side,G=__game,T=(q,n)=>{s.tap[q]=1;s.step(n)},text=()=>G.dialog?G.dialog.pages.flat().join(' '):'',ok=(n,v,x)=>out.push((v?'ok   ':'BAD  ')+n+(x?' ('+x+')':'')),out=[];s.manual();s.tt=1100;s.step(3);T('start',30);`;
const show=r=>r.forEach(l=>{console.log(l);if(l.startsWith('BAD'))process.exitCode=1});
await p.goto('file://'+FILE);await p.waitForTimeout(300);
show(await p.evaluate(`(()=>{${boot}G.clearDialog();Object.assign(G.S,{it:{flashlight:1,rope:1},sel:'rope',hp:2,maxHp:8,ck:['wb1','3,1',7,7]});G.S.f.gin=1;for(const f in G.S.f)if(f.startsWith('tip'))delete G.S.f[f];
 G.enterRoom('wb1','4,0',120,138);const t=text();ok('entering explains the bars and the shades',/barred until/.test(t)&&/Swap/.test(t)&&/Flashlight/.test(t),t);G.clearDialog();G.enterRoom('wb1','4,0',120,138);ok('only once',!G.dialog);
 G.room.ents.forEach(e=>{e.stun=9999});s.keys.down=1;s.step(30);s.keys.down=0;ok('pushing the barred door explains',/To leave now/.test(text()));G.clearDialog();s.step(3);
 T('start',4);T('a',60);ok('Start then A leaves',G.room.key==='3,1'&&!G.fade,G.room.mapId+' '+G.room.key);
 G.S.sel='flashlight';G.enterRoom('wb1','4,0',120,138);G.clearDialog();let f=0;for(;f<9000&&G.mode==='play';f++)s.step(1);ok('standing still ends in defeat',G.mode==='dead');return out})()`));
await p.reload();await p.waitForTimeout(300);
show(await p.evaluate(`(()=>{const raw=JSON.parse(localStorage[Object.keys(localStorage).find(k=>/\\.v1$/.test(k))]);${boot}ok('the save was made with no life, in the barred room',raw.hp===0&&raw.room==='4,0');ok('continuing wakes up at the entrance with life',G.S.hp>=6&&G.room.key==='3,1'&&G.mode==='play','life '+G.S.hp+' room '+G.room.key);
 G.clearDialog();const x=G.P.x;s.keys.left=1;s.step(20);s.keys.left=0;ok('controls work',G.P.x!==x);
 G.enterRoom('wb1','4,0',120,138);G.clearDialog();let n=0;for(;n<6000&&G.room.ents.length;n++){const e=G.room.ents[0];G.S.hp=8;G.P.inv=30;if(e.x<40)e.side=1;if(e.x>200)e.side=0;const L=e.side;G.P.x=e.x+(L?15:-15);G.P.y=e.y-2;G.P.dir=L?'l':'r';if(n%4===0)s.tap[e.stun?'b':'a']=1;s.step(1);if(G.dialog)G.clearDialog()}s.step(5);ok('light and baton clear the room and lift the bars',!G.room.ents.length&&!G.room.shut);return out})()`));
await b.close()})()
