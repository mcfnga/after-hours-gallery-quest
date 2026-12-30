// Checks every place the guard can appear, in both views: water, pits, walls, and nearby creatures.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const TOP=`spots(){
 const out=[],D0=['n','s','w','e'],stand=(x,y)=>!blocked(x+3,y+6,10,9,'player',P)&&tile(Math.floor((x+8)/16),Math.floor((y+12)/16))!=='P';
 const flags=[{},{all:1}],seen=new Set;let n=0;
 const setup=(m,all)=>{S.f={};S.it={flashlight:1,rope:1};S.maxHp=S.hp=20;if(all)for(const a in MAPS)for(const k in MAPS[a].rooms){for(const p of['clr:','ch:','sw:'])S.f[p+a+':'+k]=1;S.f['boss:'+a]=S.f['hc:'+a]=1;for(const d of D0)S.f['door:'+a+':'+k+':'+d]=1}else for(const a in MAPS)for(const k in MAPS[a].rooms)for(const d of D0)S.f['door:'+a+':'+k+':'+d]=1};
 const test=(why,m,k,x,y)=>{n++;enterRoom(m,k,x,y);dialog=null;const ok=stand(P.x,P.y),moved=Math.hypot(P.x-x,P.y-y),near=room.ents.filter(e=>{const b=boxOf(e);return ov([P.x+3-6,P.y,22,21],b)}).map(e=>e.t),bad=[];
  if(!ok)bad.push('blocked or pit: '+tile(Math.floor((P.x+8)/16),Math.floor((P.y+12)/16)));if(moved>(why.startsWith('walk')?20:1))bad.push('moved '+moved.toFixed(0)+'px');if(near.length)bad.push('touching '+near);if(bad.length){const id=[why,m,k,bad].join('|');if(!seen.has(id)){seen.add(id);out.push([why,m,k,x|0,y|0,...bad])}}};
 for(const all of[0,1]){
  for(const m in MAPS)for(const k in MAPS[m].rooms){const D=MAPS[m].rooms[k];
   for(const d in D.exits||{}){setup(m,all);const[a,b,x,y]=D.exits[d];test('exit from '+k+' '+d,a,b,x*16,y*16-2)}
   for(const w of D.warps||[]){setup(m,all);const[a,b,x,y]=w.to;test('stairs from '+k,a,b,x*16,y*16-2)}
   if(D.after){setup(m,all);S.f['boss:wb0']=1;const[a,b,x,y]=D.after.to;test('after boss '+k,a,b,x*16,y*16-2)}
   for(const d of D0){const nk=nbr(k,d);if(!MAPS[m].rooms[nk]||SIDE.some(q=>q.map===m&&q.room===k&&q.d===d)||(D.exits&&D.exits[d]))continue;
    for(let i=0;i<(d==='n'||d==='s'?240:160);i+=4){const x=d==='w'?-3:d==='e'?243:i,y=d==='n'?-6:d==='s'?161:i;setup(m,all);enterRoom(m,k,120,80);room.ents.length=0;room.shut=false;
     const inx=Math.min(Math.max(x,2),238),iny=Math.min(Math.max(y,-4),158);if(blocked(inx+3,iny+6,10,9,'player',{}))continue;
     test('walk '+d+' from '+k,m,nk,d==='w'?224:d==='e'?16:inx,d==='n'?138:d==='s'?12:iny)}}}
  setup('',all);test('new game','garden','0,1',128,78);for(const q of SIDE)test('back from side stage',q.map,q.room,208,78)}
 return{n,bad:out}},`;
const SIDE=`stages(){const out=[];let n=0;for(let i=0;i<SC.length;i++)for(const c of[0,...(SC[i].checks||[]),...({1:[115],5:[31],6:[30]}[i]||[])])for(const gate of[0,1]){n++;
 st=fresh();if(gate)st.done['gate'+i]=1;mode='play';fade=null;load(i,c);dlg=null;const ck=st.ck,x=P.x,want=ck?(sc.ckY?ck%100:ck):sc.start[0],y=P.y,bad=[];if(Math.abs(x-want*16)>8)bad.push('wrong column '+x/16);
 const inWall=()=>[5,12].some(a=>[4,12,20,23].some(b=>sol(P.x+a,P.y+b)));if(inWall())bad.push('inside a wall');if(ck!==c&&![31,30,115].includes(c))bad.push('moved to '+ck);
 const near=E.filter(e=>HP[e.t]&&Math.abs(e.x-x)<28&&Math.abs(e.y-y)<30).map(e=>e.t);if(near.length)bad.push('next to '+near);
 const hp=st.hp;E=[];for(const k in held)held[k]=0;let t=0;for(;t<150;t++){fade=null;dlg=null;tick()}
 if(st.hp<hp)bad.push('fell');if(Math.abs(P.x-x)>3||P.y-y>17)bad.push('ended at '+((P.x-x)|0)+','+((P.y-y)|0));
 // the spot used after a fall before any other safe ground is found
 load(i,c);P.x=P.safe;P.y=P.sy;if(inWall()||Math.abs(P.sy-y)>17)bad.push('fall spot '+((P.sy-y)|0)+'px off');
 if(bad.length)out.push([SC[i].name,c,gate?'gate open':'',...bad])}
 return{n,bad:out}},`;
(async()=>{let h=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
h=h.replace('window.__game={',()=>'window.__game={'+TOP).replace('window.__side={',()=>'window.__side={'+SIDE);
const T=path.join(require('os').tmpdir(),'after-hours-spawns.html');fs.writeFileSync(T,h);
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});await p.goto('file://'+T);await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const s=__side,G=__game,T=(q,n)=>{s.tap[q]=1;s.step(n)};s.manual();s.step(3);T('start',5);T('start',60);G.clearDialog();const top=G.spots();return{top,side:s.stages()}});
for(const v of['top','side']){console.log(v==='top'?'Top-down':'Side view',r[v].n,'spots,',r[v].bad.length,'unsafe');r[v].bad.forEach(q=>console.log('  ',q.join(' | ')));if(r[v].bad.length)process.exitCode=1}
await b.close()})()
