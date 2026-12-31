// Rope: from every spot the guard can walk to, throw it in every direction with the game's own code. It must never end in water, a wall or a pit,
// nor anywhere without a way back to a door, and every door and chest must be reachable.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),FILE=process.argv[2]||path.join(__dirname,'../index.html');
const FN=`ropes(){const out=[];for(const m in MAPS)for(const k in MAPS[m].rooms){const D=MAPS[m].rooms[k];if(!D.t.join('').includes('O'))continue;
 S.f={gin:1,'tip:shade':1,gin0:1};S.it={flashlight:1,rope:1};S.sel='rope';S.hp=S.maxHp=99;for(const d in D.doors)S.f[doorFlag(m,k,d)]=1;S.f['boss:'+m]=S.f['hc:'+m]=1;enterRoom(m,k,120,80);room.ents.length=0;dialog=null;if(room.shut)setShut(false);
 const ok=(x,y)=>x>=-4&&y>=-7&&x<=244&&y<=164&&!blocked(x+3,y+6,10,9,'player',P)&&tile(Math.floor((x+8)/16),Math.floor((y+12)/16))!=='P',key=(x,y)=>x+','+y,reg=new Map,info=[],lands=[],bad=new Set;let throws=0;
 const flood=(x0,y0)=>{x0=Math.round(x0);y0=Math.round(y0);if(reg.has(key(x0,y0)))return reg.get(key(x0,y0));const id=info.length,I={doors:new Set,n:0,to:new Set,chest:0};info.push(I);const q=[[x0,y0]];reg.set(key(x0,y0),id);
  while(q.length){const[x,y]=q.pop();I.n++;if(x<=-3)I.doors.add('w');if(x>=243)I.doors.add('e');if(y<=-6)I.doors.add('n');if(y>=161)I.doors.add('s');
   if((x&1)===0&&(y&3)===0)for(const d of'udlr'){if(D.chest){P.x=x;P.y=y;P.dir=d;const[a,b]=facingPoint(12);if(Math.floor(a/16)===D.chest.x+1&&Math.floor(b/16)===D.chest.y+1)I.chest=1}lands.push([x,y,d,id])}
   for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const t=key(x+a,y+b);if(!reg.has(t)&&ok(x+a,y+b)){reg.set(t,id);q.push([x+a,y+b])}}}return id};
 const doorAt0={n:[120,12],s:[120,138],w:[16,78],e:[224,78]};const doors=Object.keys(D.doors||{});const starts=doors.map(d=>flood(...doorAt0[d]));
 for(let i=0;i<lands.length;i++){const[x,y,d,id]=lands[i];P.x=x;P.y=y;P.dir=d;P.rope=null;P.pull=false;P.fall=0;P.kbt=0;const T0=ropeTarget();useItem();let n=0;for(;n<200&&P.rope;n++)updRope();throws++;if(P.x===x&&P.y===y&&!P.fall)continue;
  if(P.fall){bad.add('falls in a pit at '+(P.x/16|0)+','+((P.y+11)/16|0));continue}
  if(!ok(Math.round(P.x),Math.round(P.y))){bad.add('lands on '+tile(Math.floor((P.x+8)/16),Math.floor((P.y+12)/16))+' at '+Math.floor((P.x+8)/16)+','+Math.floor((P.y+12)/16)+' facing '+d);continue}info[id].to.add(flood(P.x,P.y))}
 const reach=s=>{const v=new Set([s]),q=[s];while(q.length)for(const t of info[q.pop()].to)if(!v.has(t)){v.add(t);q.push(t)}return v},used=new Set;starts.forEach(s=>reach(s).forEach(t=>used.add(t)));
 for(const s of used)if(![...reach(s)].some(t=>info[t].doors.size))bad.add('no way out of an area of '+info[s].n+' spots');
 const cross=doors.map((d,i)=>{const r=[...reach(starts[i])];return d+'>'+doors.filter(q=>r.some(t=>info[t].doors.has(q))).join('')}).join(' ');
 const all=starts.length?[...reach(starts[0])]:[];out.push({room:D.name||k,throws,areas:info.length,'door to doors':cross,chest:D.chest?(starts.some(s=>[...reach(s)].some(t=>info[t].chest))?'yes':'NO'):'',bad:[...bad].slice(0,6).join('; ')})}
 return out},`;
(async()=>{const T=path.join(require('os').tmpdir(),'rope'+process.pid+'.html');fs.writeFileSync(T,fs.readFileSync(FILE,'utf8').replace('window.__game={',()=>'window.__game={'+FN));const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});await p.goto('file://'+T);await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const s=__side;s.manual();s.tt=1100;s.step(3);s.tap.start=1;s.step(30);__game.clearDialog();return __game.ropes()});r.forEach(q=>console.log(JSON.stringify(q)));if(!r.length||r.some(q=>q.bad||q.chest==='NO'))process.exitCode=1;await b.close()})()
