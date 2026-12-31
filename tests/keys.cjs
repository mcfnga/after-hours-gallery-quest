// Dead ends: tries every order of opening locked doors on every floor, by the same rules as the game,
// and checks that all four side-view stages, all bosses and the ending can still be reached. Then checks old saves and the real doors.
const {chromium}=require('playwright');const path=require('path'),FILE=process.argv[2]||path.join(__dirname,'../index.html');
const search=(MAPS,rule)=>{const nb=(k,d)=>{const[x,y]=k.split(',').map(Number);return(x+(d==='e')-(d==='w'))+','+(y+(d==='s')-(d==='n'))},opp={n:'s',s:'n',e:'w',w:'e'};
 const ST={'wb0:6,1:e':[0,h=>h.has('boss:wb1')&&h.has('rope')],'wb1:4,1:e':[1,h=>h.has('rope')],'eb:2,0:e':[2,()=>1],'eb:1,2:e':[3,()=>1]};
 const has=(open,m,k,d)=>open.has(m+':'+k+':'+d);
 // everything reachable without spending another small key; also the locks in reach
 const grow=open=>{const h=new Set(['garden:0,1']);let locks,n=-1;
  while(n!==h.size){n=h.size;locks=[];for(const id of[...h]){if(!/^(garden|wb0|wb1|eb):/.test(id))continue;const i=id.indexOf(':'),m=id.slice(0,i),k=id.slice(i+1),M=MAPS[m],D=M.rooms[k],go=t=>h.add(t[0]+':'+t[1]);
    if(D.chest){const it=D.chest.item;h.add(it==='key'?'key:'+id:it==='bossKey'?'bk:'+m:it)}
    if(D.boss&&(D.boss!=='lions'||h.has('flashlight'))&&(D.boss!=='dragon'||h.has('rope')))h.add('boss:'+m);
    if(D.after&&h.has('boss:'+m))go(D.after.to);for(const w of D.warps||[])if(w.cond!=='mall'||Object.keys(MAPS.wb1.rooms).some(r=>h.has('wb1:'+r)))go(w.to);
    const doors=M.over?{n:'o',s:'o',e:'o',w:'o'}:D.doors||{};
    for(const d in doors){const t=doors[d],s=ST[id+':'+d];if(t==='k'&&!has(open,m,k,d)){locks.push([m,k,d]);continue}if(t==='b'&&!h.has('bk:'+m))continue;
     if(s&&!h.has('side'+s[0])){if(s[1](h)){h.add('side'+s[0]);if(s[0]===3)h.add('bk:eb');if(s[0]===2)h.add('boss:eb')}continue}
     if(m==='wb0'&&k==='6,1'&&d==='e'&&!h.has('rope'))continue;
     if(D.exits&&D.exits[d])go(D.exits[d]);else if(M.rooms[nb(k,d)])h.add(m+':'+nb(k,d))}}}
  return{h,locks}};
 const seen=new Set,dead=[],GOAL=['side0','side1','side2','side3','boss:wb0','boss:wb1','boss:eb'];let ends=0;
 const go=(open,order)=>{const id=[...open].sort().join();if(seen.has(id))return;seen.add(id);const{h,locks}=grow(open);let moved=0;
  for(const[m,k,d]of locks){const keys=[...h].filter(q=>q.startsWith('key:'+m)).length-[...open].filter(q=>q.startsWith(m+':')).length/2;if(keys<=0||rule&&m==='wb1'&&k==='2,1'&&!has(open,'wb1','4,1','e')&&keys<2)continue;
   moved=1;go(new Set([...open,m+':'+k+':'+d,m+':'+nb(k,d)+':'+opp[d]]),[...order,m+' '+k+' '+d])}
  if(!moved){ends++;const miss=GOAL.filter(g=>!h.has(g));if(miss.length||locks.length)dead.push([order.join(' > '),'cannot reach: '+miss.join(', '),'still locked: '+locks.map(l=>l.join(' '))])}};
 go(new Set,[]);return{states:seen.size,ends,dead}};
(async()=>{const b=await chromium.launch(),c=await b.newContext(),p=await c.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});await p.goto('file://'+FILE);await p.waitForTimeout(300);
const maps=await p.evaluate(()=>JSON.parse(JSON.stringify(__game.maps))),src=require('fs').readFileSync(FILE,'utf8'),r=search(maps,src.includes('SWANKEYS'));console.log('door orders:',r.states,'states,',r.ends,'endings,',r.dead.length,'dead ends');r.dead.forEach(d=>console.log('  ',d.join(' | ')));if(r.dead.length)process.exitCode=1;
const res=await p.evaluate(()=>{const s=__side,G=__game,SK='afterHoursNGA.quest.v1',out=[],T=(q,n)=>{s.tap[q]=1;s.step(n)};s.manual();s.tt=1100;s.step(3);T('start',30);G.clearDialog();
 const push=(r,x,y,d)=>{s.step(60);G.clearDialog();G.enterRoom('wb1',r,x,y);G.room.ents.length=0;s.keys[d]=1;s.step(25);s.keys[d]=0;const t=G.dialog?G.dialog.pages.flat().join(' '):'';G.clearDialog();s.step(3);return t};
 const W=()=>push('2,1',18,78,'left'),D=()=>push('2,1',120,136,'down'),E=()=>push('4,1',212,78,'right'),F=k=>!!G.S.f['door:wb1:'+k],clear=()=>{for(const k in G.S.f)if(/^(door|ch):wb1/.test(k))delete G.S.f[k];G.S.it.rope=1};
 const ok=(n,v)=>out.push((v?'ok   ':'BAD  ')+n);
 const t=(name,order,held,ch)=>{clear();G.S.keys.wb1=held;for(const c of ch)G.S.f['ch:wb1:'+c]=1;const said=order.map(f=>f());return said};
 let q=t('',[W,D],2,['4,0','2,0']);ok('two keys: west opens, Dutch door refuses the last key ('+q[1]+')',F('2,1:w')&&!F('2,1:s')&&G.S.keys.wb1===1&&/Save this key/.test(q[1]));
 E();ok('the saved key opens the swan door',F('4,1:e')&&G.S.keys.wb1===0);
 q=t('',[W],1,['4,0']);ok('one key, one still in its chest: may be spent',F('2,1:w')&&G.S.keys.wb1===0);
 G.S.keys.wb1=1;G.S.f['ch:wb1:2,0']=1;D();ok('the second key is then saved',!F('2,1:s'));
 q=t('',[E,W,D],2,['4,0','2,0']);ok('swan door first: other doors work as before',F('4,1:e')&&F('2,1:w')&&!F('2,1:s')&&G.S.keys.wb1===0);
 G.S.keys.wb1=1;D();ok('third key opens the last door',F('2,1:s'));
 return out});
res.forEach(l=>{console.log(l);if(l.startsWith('BAD'))process.exitCode=1});
const C={'ch:wb1:4,0':1,'ch:wb1:2,0':1},O={'door:wb1:2,1:w':1,'door:wb1:1,1:e':1,'door:wb1:2,1:s':1,'door:wb1:2,2:n':1};
for(const[name,f,keys,want]of[['stuck save is freed',{...C,...O},0,true],['stuck save after the lions is freed',{...C,...O,'boss:wb1':1},0,true],['save with a key left is untouched',{...C,'door:wb1:2,1:w':1},1,false],['save with a chest left is untouched',{'ch:wb1:4,0':1,'door:wb1:2,1:w':1},0,false],['new save is untouched',{},0,false]]){
 await p.goto('file://'+FILE);await p.waitForTimeout(150);const got=await p.evaluate(([f,keys])=>{const s=__side,G=__game,SK='afterHoursNGA.quest.v1',T=(q,n)=>{s.tap[q]=1;s.step(n)};s.manual();const d=JSON.parse(localStorage.getItem(SK));for(const k in d.f)if(/^(door|ch):wb1|side1|boss:wb1/.test(k))delete d.f[k];Object.assign(d.f,f);d.keys={wb1:keys};Object.assign(d,{map:'wb1',room:'4,1',px:200,py:78,inSide:null});localStorage.setItem(SK,JSON.stringify(d));
  s.tt=1100;s.step(3);T('start',30);G.clearDialog();const open=!!G.S.f['door:wb1:4,1:e'];G.S.it.rope=1;G.enterRoom('wb1','4,1',205,78);G.room.ents.length=0;s.keys.right=1;for(let i=0;i<150&&s.v.mode==='top'&&!G.dialog;i++)s.step(1);return{open,stage:s.v.mode==='play'}},[f,keys]);
 const good=got.open===want&&(got.stage===(want||keys>0));console.log((good?'ok   ':'BAD  ')+name,JSON.stringify(got));if(!good)process.exitCode=1}
await b.close()})()
