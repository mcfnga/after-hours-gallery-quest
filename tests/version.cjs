// Serves the page as if from github.io with a newer version.txt, and checks the title screen updates itself, a game in progress is offered the update, and its save is kept.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),cur=fs.readFileSync(path.join(__dirname,'../version.txt'),'utf8').trim();
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:393,height:700},hasTouch:true,isMobile:true}),p=await c.newPage();let served=cur,urls=[];p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});
 const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1};
 await c.route('**/*',r=>{const u=r.request().url();if(u.includes('version.txt'))return r.fulfill({body:served+'\n'});if(!u.includes('/g/'))return r.fulfill({status:404,body:''});urls.push(u);r.fulfill({contentType:'text/html',body:u.includes('?v=9999')?html.replace("const VER='"+cur+"'","const VER='9999'"):html})});
 const L=()=>p.textContent('#ver');
 await p.goto('https://x.github.io/g/');await p.waitForTimeout(500);ok('same version: no notice',(await L())==='Version '+cur&&urls.length===1);
 await p.evaluate(()=>{const s=__side,G=__game;s.manual();s.tt=1100;s.step(3);s.tap.start=1;s.step(30);G.clearDialog();G.S.it.rope=1;G.enterRoom('wb1','5,1',16,78)});
 served='9999';await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await p.waitForTimeout(400);ok('in a game: offered, not forced',/tap to update/.test(await L())&&urls.length===1);
 await p.screenshot({path:'/tmp/ver.png'});await p.tap('#ver');await p.waitForTimeout(800);ok('tapping it loads the new page',(await L())==='Version 9999'&&urls.length===2);
 ok('the save is kept',await p.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^afterHoursNGA\.\w+\.v1$/.test(k)),d=JSON.parse(localStorage.getItem(k));return d.room==='5,1'&&!!d.it.rope}));
 await p.goto('https://x.github.io/g/');await p.waitForTimeout(900);ok('title screen updates by itself',(await L())==='Version 9999');
 served='10000';await p.goto('https://x.github.io/g/?v=10000');await p.waitForTimeout(900);const n=urls.length;await p.waitForTimeout(600);ok('no reload loop if the host lags',urls.length===n);await b.close()})()
