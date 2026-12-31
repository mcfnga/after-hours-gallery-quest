// Crates: in every crate room, push the real crate around at random and check it is never left somewhere it cannot be solved from.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),FILE=process.argv[2]||path.join(__dirname,'../index.html');
const FN=`crates(){const out=[];const DN={r:'right',l:'left',u:'up',d:'down'};
 for(const m in MAPS)for(const k in MAPS[m].rooms){const D=MAPS[m].rooms[k];if(!D.t.join('').includes('B'))continue;S.f={gin:1,'tip:shade':1};S.it={flashlight:1,rope:1};S.hp=S.maxHp=99;
  const door=Object.keys(D.doors)[0],at={n:[120,14],s:[120,136],w:[18,78],e:[220,78]}[door];let ms=0,backs=0,solved=0,pushes=0,bad=[];const spots=new Set;
  const st=n=>{for(let i=0;i<n;i++){dialog=null;P.inv=9;room.ents.length=0;S.hp=99;update()}},H=window.__side.keys;
  const reach=(gx,gy,c)=>{const s=new Set([gy*16+gx]),q=[[gx,gy]];while(q.length){const[x,y]=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,i=Y*16+X;if(X>0&&Y>0&&X<15&&Y<10&&!SOLID.has(tile(X,Y))&&!(X===c.x/16&&Y===c.y/16)&&!s.has(i)){s.add(i);q.push([X,Y])}}}return s};
  for(let run=0;run<40;run++){delete S.f['sw:'+m+':'+k];enterRoom(m,k,...at);const c=room.crates[0];
   for(let n=0;n<40;n++){if(c.bk){backs++;for(let i=0;i<300&&c.bk;i++){if(i===150)[P.x,P.y]=at;st(1)}if(c.bk||c.x!==c.x0||c.y!==c.y0){bad.push('did not go back');break}}
    const t0=performance.now(),okay=crateOK(c);ms=Math.max(ms,performance.now()-t0);if(!okay){bad.push('stuck at '+c.x/16+','+c.y/16+' guard '+(P.x|0)+','+(P.y|0));break}
    const w=reach(Math.min(14,Math.max(1,Math.floor((P.x+8)/16))),Math.min(9,Math.max(1,Math.floor((P.y+11)/16))),c),cx=c.x/16,cy=c.y/16,o=[['r',1,0],['l',-1,0],['d',0,1],['u',0,-1]].filter(([d,a,b])=>w.has((cy-b)*16+cx-a)&&!SOLID.has(tile(cx+a,cy+b))&&cx+a>0&&cx+a<15&&cy+b>0&&cy+b<10);if(!o.length){bad.push('no push at '+cx+','+cy);break}
    const[d,a,b]=o[Math.random()*o.length|0];P.x=(cx-a)*16;P.y=(cy-b)*16-3;P.dir=d;const x=c.x,y=c.y;H[DN[d]]=1;for(let i=0;i<60&&c.x===x&&c.y===y&&!c.mt;i++)st(1);H[DN[d]]=0;for(let i=0;i<20&&c.mt;i++)st(1);st(1);pushes++;spots.add(c.x+','+c.y);if(c.x===x&&c.y===y&&!c.bk){bad.push('push '+d+' failed at '+cx+','+cy);break}
    if(c.lock){solved++;break}}}
  out.push({room:D.name,pushes,squares:spots.size,'sent back':backs,solved,'slowest check ms':Math.round(ms),bad:[...new Set(bad)].slice(0,4).join('; ')})}
 return out},`;
(async()=>{const T=path.join(require('os').tmpdir(),'after-hours-crates.html');fs.writeFileSync(T,fs.readFileSync(FILE,'utf8').replace('window.__game={',()=>'window.__game={'+FN));const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});await p.goto('file://'+T);await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const s=__side;s.manual();s.tt=1100;s.step(3);s.tap.start=1;s.step(30);__game.clearDialog();return __game.crates()});console.table(r);if(!r.length||r.some(q=>q.bad||!q.solved||q.pushes<50))process.exitCode=1;await b.close()})()
