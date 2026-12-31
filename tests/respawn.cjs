// Side view, all creatures and moving floors on: falls into every pit from every place, and loads every checkpoint, then leaves the controls alone for 5 seconds.
// The guard must not move, be hurt, or stand on a belt or within 2.5 squares of a pit (or at least in the middle of a small island).
const {chromium}=require('playwright'),path=require('path');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});await p.goto('file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html')));await p.waitForTimeout(200);
const r=await p.evaluate(()=>{const s=__side,out=[],seen={};let falls=0,cks=0;s.manual();const T=()=>s.v.tiles,K=s.keys,off=()=>{for(const k in K)K[k]=0};
 const pits=()=>{const t=T(),h=t.length,w=t[0].length,q=[];for(let x=0;x<w;x++)if(t[h-1][x]==='.')q.push(x);return q};
 const quiet=(why,i,want)=>{const{P,E}=s.raw(),x=P.x,hp=s.v.st.hp;s.step(300);const v=s.v,Q=s.raw().P,c=(Q.x+8)/16,row=Math.floor((Q.y+26)/16),t=T();let bad=[];
  if(v.mode!=='play')bad.push('mode '+v.mode);if(v.st.hp<hp)bad.push('lost '+(hp-v.st.hp)+' life');if(Math.abs(Q.x-x)>2)bad.push('moved '+(Q.x-x).toFixed(0)+'px');if('<>'.includes((t[row]||'')[Math.floor(c)]||'!'))bad.push('on a belt');
  const ps=pits(),L=Math.min(99,...ps.filter(q=>q+1<=c+.1).map(q=>c-q-1)),R=Math.min(99,...ps.filter(q=>q>=c-.1).map(q=>q-c));if(Math.min(L,R)<2.5&&!(L>=1.3&&R>=1.3&&Math.abs(L-R)<1))bad.push('pit '+Math.min(L,R).toFixed(1)+' squares away');
  // the first press starts things again, with time to react
  const hp2=v.st.hp;s.tap.down=1;s.step(1);s.step(45);if(s.v.st.hp<hp2)bad.push('hurt right after starting');
  if(bad.length){const id=i+why+bad.join();if(!seen[id]){seen[id]=1;out.push('stage '+i+' '+why+' at '+c.toFixed(1)+': '+bad.join(', '))}}};
 for(let i=0;i<12;i++){s.go(i,0);const n=T()[0].length,ps=pits();
  for(const c of s.checks(i)){s.go(i,c);cks++;quiet('checkpoint '+c,i)}
  if(!ps.length)continue;
  for(const a of ps.filter(q=>!ps.includes(q-1)))for(const d of[1,-1]){let e=a;while(ps.includes(e+1))e++;
   // walk up to this pit from 9 squares away and step in
   s.go(i,0);const{P,E}=s.raw();s.v.st.hp=99;const y=P.sy,x0=d>0?Math.max(0,a-9):e+9;P.x=x0*16;P.y=y;P.hold=0;P.inv=9999;let f=0;for(;f<900;f++){const Q=s.raw().P;Q.inv=9999;s.v.st.hp=99;off();K[d>0?'right':'left']=1;const hp=s.v.st.hp;s.step(1);if(s.v.dlg)s.tap.a=1;if(s.v.st.hp<hp&&s.v.st.hp===97){break}}off();
   if(f<900){falls++;s.raw().P.inv=0;quiet('fall at '+a+(d>0?' from the left':' from the right'),i)}}}
 return{out,falls,cks}});console.log(r.falls+' falls, '+r.cks+' checkpoints, '+r.out.length+' problems');r.out.forEach(q=>{console.log('  '+q);process.exitCode=1});await b.close()})()
