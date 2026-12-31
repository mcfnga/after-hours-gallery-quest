// Side view: anywhere in a doorway, Up goes through the door and only one prompt can show. Every label, sign and person can still be reached.
const {chromium}=require('playwright'),path=require('path');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});await p.goto('file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html')));await p.waitForTimeout(200);
const r=await p.evaluate(()=>{const s=__side,o=[],bad=[];s.manual();const put=(x,y)=>{const{P}=s.raw();P.x=x;P.y=y;P.g=true;P.vx=P.vy=0};
 for(let i=0;i<12;i++){try{s.go(i,0)}catch(e){if(i>30)break;continue}const its=s.raw().E.filter(e=>['art','sign','docent','stranger'].includes(e.t)),w=s.v.w*16,ys=new Set([...its.map(e=>e.y+e.h-24)]);for(let y=32;y<470;y+=8)ys.add(y);
  // doorways
  let door=0,near=new Set,cx=0;for(const y of ys)for(let x=0;x<w;x+=2){put(x,y);const q=s.pick();if(q&&q.t==='door'){door++;cx=q.x;for(const e of its)if(Math.abs(e.x+e.w/2-x-8)<18&&Math.abs(e.y+e.h-y-24)<10)near.add((e.say&&e.say[0]||e.t).slice(0,20))}}
  // things to read
  for(const e of its){let n=0;for(let x=Math.max(0,e.x-24);x<Math.min(w,e.x+24);x++){put(x,e.y+e.h-24);if(s.pick()===e)n++}if(n<8)bad.push([i,(e.say&&e.say[0]||e.t).slice(0,30),'reachable from',n,'spots'])}
  o.push('stage '+i+': '+its.length+' to read or talk to'+(door?', door at '+cx+(near.size?', overlapped by '+[...near].join(', '):''):''));}
 return{o,bad}});r.o.forEach(q=>console.log(q));r.bad.forEach(q=>{console.log('BAD',q.join(' '));process.exitCode=1});
 // the reported spot: under Niagara, at the stairs
 const t=await p.evaluate(()=>{const s=__side,out=[];for(const dx of[-15,-8,0,8,15]){s.go(0,0);const{P,E}=s.raw();E.splice(0,E.length,...E.filter(e=>e.t==='art'));s.step(5);P.x=55*16+8+dx;P.y=s.raw().P.sy;s.step(10);s.tap.up=1;s.keys.up=1;s.step(2);s.keys.up=0;out.push([dx,s.v.fade,s.v.dlg])}return out});console.log('Niagara doorway [offset, door opens, label opens]',JSON.stringify(t));if(t.some(q=>!q[1]||q[2]))process.exitCode=1;
 const S=async(n,f,a)=>{await p.evaluate(f,a);await p.locator('#g').screenshot({path:'/tmp/d_'+n+'.png'}).catch(e=>console.log(e.message))};if(process.env.SHOTS){
 await S('door',()=>{const s=__side;s.go(0,0);const{P,E}=s.raw();E.splice(0,E.length,...E.filter(e=>e.t==='art'));P.x=55*16+4;s.step(200)});await S('doc1',()=>{const s=__side;s.go(0,0);s.raw().P.x=5*16-22;s.step(160)});
 await S('doc3',()=>{const s=__side;s.go(3,0);s.step(160)});await S('doc5',()=>{const s=__side;s.go(5,0);s.step(160)})}
 await b.close()})()
