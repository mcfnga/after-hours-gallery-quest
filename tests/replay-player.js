const s=__side,k=s.keys,log=[],shots=[],g=document.getElementById('g'),cx=g.getContext('2d'),pal=new Set(s.NES),bad=new Set;let maxc=0,RUN=9;s.manual();
const bot1=()=>{const t0=()=>{for(const q in k)k[q]=0};const isB=e=>e.t==='boss'||e.t==='swan';let lastSi=-1,seen={},stuck=0,lx=0;const S=['#','>','<','B','L'];
 for(let f=0;f<60*60*8;f++){t0();const v=s.v;if(v.mode==='clear')return 'clear';if(v.mode==='top')return 'top';
  if(v.mode==='dead'||v.mode==='level'||v.dlg){if(v.mode==='level'&&!seen['l'+v.st.lv]){seen['l'+v.st.lv]=1;shots.push(g.toDataURL())}if(v.mode==='dead'&&!seen['d'+v.st.falls+f]&&f%70===0)log.push('died sc'+v.si+' x='+(v.x/16|0));if(f%6===0)s.tap.b=1;s.step(1);continue}
  if(v.fade){s.step(1);continue}
  if(v.si!==lastSi){lastSi=v.si;log.push('scene '+v.si+' at '+(v.st.t/60|0)+'s hp'+v.st.hp)}
  const tl=(x,y)=>(v.tiles[Math.floor(y/16)]||[])[Math.floor(x/16)]||'.',foe=v.E.filter(e=>e.hp>0&&Math.abs(e.y-v.y)<36).map(e=>({...e,d:(e.t==='swan'?(e.f>0?e.x+44:e.x-6):e.x+(e.t==='boss'?8:0))-v.x})).sort((a,b)=>Math.abs(a.d)-Math.abs(b.d))[0];
  let dir=1;const gy=v.si===4?362:170,rt=v.si===4;if(rt&&v.y<200){if(!v.st.key&&!v.st.done.gate4)dir=-1}
  if(rt&&!v.st.key&&!v.st.done.gate4&&(v.lift&&v.x>v.lift.x+2&&v.x<v.lift.x+22)){if(v.on&&v.y>160){k.up=1;s.step(1);continue}if(!v.on&&v.y>200){s.step(1);continue}}
  const key=v.E.find(e=>e.t==='key');if(v.si===1&&key&&v.x>87*16&&v.x<100*16){// key route
    if(v.y>70&&v.g){const tx=89.3*16;if(v.x>tx+(v.f<0?-20:14)||v.x<tx-12)dir=v.x>tx?-1:1;else{k.up=1;if(v.f<0){k.right=1;k.up=0}else if(f%5===0)s.tap.b=1;dir=0}}}
  const gap=v.g&&!S.includes(tl(v.x+8+dir*9,v.y+34))&&tl(v.x+8+dir*9,v.y+26)!=='-'&&dir;
  const wall=dir&&S.includes(tl(v.x+8+dir*12,v.y+20)),wallT=tl(v.x+8+dir*12,v.y+20);
  if(v.ring&&v.g&&(v.si===1&&v.x<77*16||v.si===4&&dir<0||v.si===5)&&tl(v.x+8+dir*12,v.y+34)==='.'){if(v.f!==dir)k[dir>0?'right':'left']=1;else{k.up=1;if(f%4===0)s.tap.b=1}}
  else if(v.g&&v.shots.find(q=>!q.wv&&Math.abs(q.x-v.x-8)<34)){const q=v.shots.find(q=>!q.wv&&Math.abs(q.x-v.x-8)<34);if(q.y>v.y+13)k.down=1;if(Math.abs(q.x-v.x-8)<24)s.tap.b=1}
  else if(foe&&Math.abs(foe.d)<(foe.t==='boss'?46:foe.t==='swan'?60:34)&&v.g&&(foe.t!=='bust'||true)){const want=Math.sign(foe.d)||1;
    const thr=(foe.st==='wind'||foe.st==='thrust'||foe.st==='aim'||foe.st==='lunge');
    if(foe.f===v.f*1&&0);if(v.f!==want){k[want>0?'right':'left']=1}
    else if(foe.t==='swan'){if(['crouch','rise','hang','drop'].includes(foe.st)){k[f%160<80?'left':'right']=1}else if(foe.st==='peck'||(foe.st==='aim'&&foe.tm<8)){k[want>0?'left':'right']=1}else if(Math.abs(foe.d)>24)k[want>0?'right':'left']=1;else{if(foe.hd>.5)k.down=1;if(f%3===0)s.tap.b=1}}
    else if(foe.st==='leap'||foe.st==='crouch'){k[want>0?'left':'right']=1}
    else if(thr){if(foe.al==='hi')k.down=1;else if(foe.st!=='wind'&&foe.st!=='aim'&&v.g)s.tap.a=k.a=1;if(foe.t==='knight'&&foe.st==='wind'&&f%3===0)s.tap.b=1}
    else{const low=foe.t==='blob'||(foe.t!=='bust'&&foe.sh==='hi');if(low)k.down=1;if(Math.abs(foe.d)>26&&foe.t!=='blob'&&!low)k[want>0?'right':'left']=1;else if(low&&Math.abs(foe.d)>24&&foe.t!=='blob'){k.down=0;k[want>0?'right':'left']=1}else if(f%3===0)s.tap.b=1}}
  else{if(dir)k[dir>0?'right':'left']=1;if(wallT==='B'&&wall&&f%10===0)s.tap.b=1;else if((gap||(wall&&wallT!=='L'))&&v.g){s.tap.a=1;k.a=1}if(!v.g&&v.y<(s.py||999)-.01)k.a=1;s.py=v.y;
   const sh=v.shots.find(q=>Math.abs(q.x-v.x-8)<26&&!q.wv);if(sh&&v.g&&f%3===0&&!gap)s.tap.b=1;const wv=v.shots.find(q=>q.wv&&Math.abs(q.x-v.x-8)<24);if(wv&&v.g){s.tap.a=1;k.a=1}
   const sp=v.E.find(e=>e.t==='spark'&&e.x-v.x>4&&e.x-v.x<22);if(sp&&v.g){s.tap.a=1;k.a=1}
   const ex=[55,131,0,48,62][v.si];if(ex&&v.x>ex*16-4&&v.g&&(!rt||v.y>200)){t0();if(f%4===0)s.tap.up=1}}
  if(v.E.find(isB)&&!seen.boss&&f%40===0&&['aim','lunge'].includes(v.E[0].st)){seen.boss=1;shots.push(g.toDataURL())}
  if(v.rope&&!seen.rope){seen.rope=1;s.step(8);shots.push(g.toDataURL())}
  s.step(1);if(f%97===0){const d=cx.getImageData(0,0,256,224).data,set=new Set;for(let i=0;i<d.length;i+=4)set.add('#'+((1<<24)+(d[i]<<16)+(d[i+1]<<8)+d[i+2]).toString(16).slice(1).toUpperCase());for(const c of set)if(!pal.has(c))bad.add(c);maxc=Math.max(maxc,set.size)}
  if(Math.abs(v.x-lx)>40){lx=v.x;stuck=0}else if(++stuck===1800){log.push('STUCK sc'+v.si+' x='+(v.x/16)+' y='+v.y+' foe='+JSON.stringify(foe));{const A=s.v;t0();s.step(120);const I=s.v;k.right=1;s.step(45);const B=s.v;t0();s.step(30);k.left=1;s.step(60);const C=s.v;log.push('ESCAPE from '+(A.x|0)+','+A.y+' idle120hp '+A.st.hp+'>'+I.st.hp+' eagle '+JSON.stringify(I.E.filter(e=>e.t==='eagle').map(e=>[e.x|0,e.y|0,e.st,e.tm]))+' | right45 -> '+(B.x|0)+','+(B.y|0)+' hp'+B.st.hp+' | left60 -> '+(C.x|0)+','+(C.y|0)+' hp'+C.st.hp)}break}}
return 'timeout'};
const bot3=()=>{const z=()=>{for(const q in k)k[q]=0};s.mt=0;let wi=0,last=0,si=-1,lw=0,jt=0;const A=[[36,14.5],[34,9.6],[32,5.6],[30,9.4],[28,13],['m',0],['m',1],['m',2],[20,3.4],[18,8],[18,12.8],[16,16],[13,7.6],[11,11.4],[9,15.4],[7,10],[7,3.8]];
for(let f=0;f<60*400;f++){z();const v=s.v;if(v.mode==='clear')return 'clear';if(v.mode==='top')return 'top';
 if(v.mode!=='play'||v.dlg){if(v.mode==='dead'&&!last){last=1;log.push('DIED sc'+v.si+' at '+(v.x/16|0)+','+(v.y/16|0));wi=0}if(f%6===0)s.tap.b=1;s.step(1);continue}last=0;if(v.fade){s.step(1);continue}
 if(v.st.ck!==s.ck){s.ck=v.st.ck;log.push('ck'+s.ck)}if(v.si!==si){si=v.si;wi=0;lw=f;log.push('sc'+si+' t'+(v.st.t/60|0)+' hp'+v.st.hp)}
 if(f%97===0){const d=cx.getImageData(0,0,256,224).data;for(let i=0;i<d.length;i+=4){const c='#'+((1<<24)+(d[i]<<16)+(d[i+1]<<8)+d[i+2]).toString(16).slice(1).toUpperCase();if(!pal.has(c))bad.add(c)}}
 const px=v.x+8,go=x=>{if(x>px+3)k.right=1;else if(x<px-3)k.left=1};
 const D=v.E.find(e=>e.t==='drag');
 if(D){if(D.st==='down'){const c=D.x+26;if(Math.abs(c-px)>24)go(c);else if((c>px?1:-1)!==v.f)go(c>px?px+9:px-9);else if(f%4===0)s.tap.b=1}
  else{const sh=v.shots.find(q=>Math.abs(q.x-px)<30&&q.y>v.y-24);if(D.st==='swoop'||D.st==='warn')k[D.x+26>px?'left':'right']=1;else if(D.st==='fly'&&v.ring&&v.g){k.up=1;if(f%3===0)s.tap.b=1}else if(sh&&f%3===0)s.tap.b=1;else go(D.x+26)}
  if(f%600===0)shots.push(g.toDataURL());s.step(1);continue}
 if(v.si===7&&f%600===0)log.push('at '+(v.x/16).toFixed(1)+','+((v.y+24)/16).toFixed(1)+' g'+v.g+' hp'+v.st.hp+' wp'+wi);if(0&&v.st.hp<(s.hh||99)){log.push('hit'+v.st.hp+'@'+(v.x/16).toFixed(1)+' '+v.y);}s.hh=v.st.hp;const H={knight:24,bust:16,blob:16,putto:14,tri:16};const foe=v.E.filter(e=>e.hp>0&&(e.t==='tri'||v.si!==7||Math.abs(e.y+H[e.t]-v.y-24)<5)&&Math.abs(e.y-v.y)<22).map(e=>({...e,d:e.x-v.x})).sort((a,b)=>Math.abs(a.d)-Math.abs(b.d))[0];
 if(foe&&Math.abs(foe.d)<32&&v.g&&!(v.si===7&&A[wi]&&A[wi][0]==='m')){const w=Math.sign(foe.d)||1;const thr=['wind','thrust'].includes(foe.st);if(v.f!==w)k[w>0?'right':'left']=1;else if(foe.t==='tri'&&foe.st){k.down=1;if(f%3===0)s.tap.b=1}else{if(foe.t==='blob'||(thr?foe.al==='hi':foe.sh==='hi'&&foe.t!=='bust'))k.down=1;else if(Math.abs(foe.d)>26)k[w>0?'right':'left']=1;if(f%3===0)s.tap.b=1}s.step(1);continue}
 if(v.si!==7){k.right=1;const T=(x,y)=>(v.tiles[Math.floor(y/16)]||[])[Math.floor(x/16)]||'.';if(v.g&&T(px+12,v.y+20)==='#'&&T(px+12,v.y+4)==='#')s.tap.a=1;if(v.si===6&&v.x>56*16-2){z();if(f%4===0)s.tap.up=1}s.step(1);continue}
 // climb
 const feet=(v.y+24)/16;let best=-1;for(let i=0;i<A.length;i++)if(A[i][0]!=='m'&&v.g&&Math.abs(feet-A[i][0])<.1)best=i;if(v.g&&v.on&&v.mov)for(let i=0;i<3;i++)if(Math.abs(v.mov[i].y-v.y-24)<2)best=5+i;if(v.g){const nw=best<0?0:best;if(nw!==wi){wi=nw;lw=f}if(best===9&&px>11.8*16)wi=10}
 if(f-lw>1500){log.push('STUCK wp'+wi+' '+(v.x/16).toFixed(1)+','+feet.toFixed(1)+' '+JSON.stringify(foe));return log[log.length-1]}
 if(v.g&&feet>36.1&&best<0){k.right=1;s.step(1);continue}
 if(wi===16||wi===15){go(3.9*16);if(Math.abs(px-4*16)<8&&f%4===0){z();s.tap.up=1}s.step(1);continue}
 if(wi===9&&v.g){go(12.9*16);s.step(1);continue}
 if(wi===11&&v.g){if(px>15.5*16)k.left=1;else if(v.f>0)k.left=1;else{k.up=1;if(f%6===0)s.tap.b=1}s.step(1);continue}if(wi===11){if(v.rope){s.step(1);continue}k.left=1;s.step(1);continue}const n=A[wi+1],tx=n[0]==='m'?v.mov[n[1]].x+v.mov[n[1]].w/2:n[1]*16,cur=A[wi],near=Math.abs(tx-px);
 if(v.g){const lim=n[0]==='m'||cur[0]==='m'?62:200;jt++;if(jt<8&&cur[0]!=='m'){s.step(1);continue}if(near<lim&&cur[0]!=='m'&&n[0]!=='m'&&(P=>{const a=(tx-px);return Math.abs(a)>54})()){go(tx);const T=(x,y)=>(v.tiles[Math.floor(y/16)]||[])[Math.floor(x/16)]||'.';if(T(px+Math.sign(tx-px)*8,v.y+26)!=='.'){s.step(1);continue}}if(near<lim&&(cur[0]!=='m'||++s.mt>10)){s.mt=0;k.a=1;s.tap.a=1;jt=0;go(tx)}else if(cur[0]!=='m'){const mid=n[0]==='m'?n[1]===0?11.4*16:tx:tx;go(mid)}}else{k.a=1;go(tx)}
 s.step(1)}return 'timeout'};
const bot4=()=>{const z=()=>{for(const q in k)k[q]=0};let si=-1,lx=0,ly=0,lt=0,last=0,hp=99,dd=0,forms=0,ps='';
for(let f=0;f<60*400;f++){z();const v=s.v;if(v.mode==='clear')return 'clear';if(v.mode==='top')return 'top';
 if(v.mode!=='play'||v.dlg){if(v.mode==='dead'&&!last){last=1;log.push('DIED sc'+v.si+' at '+(v.x/16|0)+','+(v.y/16|0))}if(f%6===0)s.tap.b=1;s.step(1);continue}last=0;if(v.fade){s.step(1);continue}
 if(v.si!==si){si=v.si;log.push('  sc'+si+' t'+(v.st.t/60|0)+' hp'+v.st.hp)}
 hp=v.st.hp;
 if(v.si===10&&false&&v.st.ck===[102,217,302][RUN]&&!dd){dd=1;s.raw().P.inv=0;v.st.hp=1;s.raw().E.push({t:'blob',x:v.x,y:v.y+8,w:16,h:16,hp:9,vx:0,vy:0,c:0,ph:0,tm:0,f:1,inv:0,st:''})}
 if(f%97===0){const d=cx.getImageData(0,0,256,224).data;for(let i=0;i<d.length;i+=4){const c='#'+((1<<24)+(d[i]<<16)+(d[i+1]<<8)+d[i+2]).toString(16).slice(1).toUpperCase();if(!pal.has(c))bad.add(c)}}
 if(Math.abs(v.x-lx)>30||Math.abs(v.y-ly)>30){lx=v.x;ly=v.y;lt=f}else if(f-lt>(v.si===11?6000:1500)){log.push('STUCK '+(v.x/16).toFixed(1)+','+((v.y+24)/16)+JSON.stringify(v.E.filter(e=>Math.abs(e.x-v.x)<60&&Math.abs(e.y-v.y)<40).map(e=>[e.t,e.x|0,e.y|0,e.st])));return log[log.length-1]}
 const px=v.x+8,feet=(v.y+24)/16,T=(x,y)=>(v.tiles[Math.floor(y/16)]||[])[Math.floor(x/16)]||'.',face=w=>k[w>0?'right':'left']=1,E=s.raw().E;
 const B=v.E.find(e=>e.t==='shade');
 const sh=v.shots.find(q=>Math.abs(q.x-px)<30);
 if(B){const c=B.x+16,d=c-px;if(B.st!==ps){ps=B.st;if(ps==='form')forms++}
  if(B.st==='form'||B.st==='rise'){if(sh&&Math.abs(d)>30){if(sh.y<v.y+15)k.down=1;else if(v.g&&Math.abs(sh.x-px)<26){s.tap.a=1;k.a=1}}else if(Math.sign(d)!==v.f)face(d);else if(Math.abs(d)>27)face(d);else if(f%4===0)s.tap.b=1}
  else if(B.st==='tell'||B.st==='spike')face(-d);
  else{const L=E.filter(e=>e.t==='lamp').sort((a,b)=>Math.abs(a.x+8-px)-Math.abs(b.x+8-px))[0],t=L.x+8;if(L.cd||L.on){face(Math.abs(d)<40?-d:0.1)}else if(Math.abs(t-px)>18)face(t-px);else if(Math.abs(t-c)<50){if(Math.sign(t-px||1)!==v.f)face(t-px);else if(f%4===0)s.tap.b=1}}
  if(f%500===0)shots.push(g.toDataURL());s.step(1);continue}
 const H={knight:24,bust:16,worm:20,page:12,blob:16};
 const foe=v.E.filter(e=>H[e.t]&&(e.t==='page'?Math.abs(e.y-v.y)<24:Math.abs(e.y+H[e.t]-v.y-24)<6)).map(e=>({...e,d:e.x-v.x})).sort((a,b)=>Math.abs(a.d)-Math.abs(b.d))[0];
 if(v.lad){k.up=1;s.step(1);continue}
 if(foe&&Math.abs(foe.d)<34&&v.g){const w=Math.sign(foe.d)||1,thr=['wind','thrust'].includes(foe.st);if(v.f!==w)face(w);else{if(foe.t==='worm'?!foe.st:thr?foe.al==='hi':foe.sh==='hi'&&foe.t==='knight')k.down=1;else if(Math.abs(foe.d)>26)face(w);if(f%3===0)s.tap.b=1}s.step(1);continue}
 const lamp=E.find(e=>e.t==='lamp'&&!e.on&&Math.abs(e.y+24-v.y-24)<4&&Math.abs(e.x-v.x)<20);if(lamp&&v.g){if((Math.sign(lamp.x-v.x)||1)!==v.f)face(lamp.x-v.x);else if(f%4===0)s.tap.b=1;s.step(1);continue}
 let dir=1;if(v.si===10){const fl=Math.round(feet);if(v.g&&[34,29,24,19,14].includes(fl)){const i=(34-fl)/5,tx=(i%2?2:17)*16+8;dir=tx>px?1:-1;if(Math.abs(tx-px)<3){k.up=1;s.step(1);continue}}else if(v.g&&fl===9){dir=-1;if(px<4*16+8){z();if(f%4===0)s.tap.up=1;s.step(1);continue}}else dir=s.ld||1;
   if(v.g&&Math.abs(feet-19)<.1&&v.on){const q=v.mov[0];if(q.x>6.3*16)dir=0}else if(v.g&&fl===19&&px>13*16&&px<13.7*16&&v.mov[0].x+v.mov[0].w<12.4*16)dir=0;s.ld=dir}
 if(v.si===9&&v.x>60*16-3){z();if(f%4===0)s.tap.up=1;s.step(1);continue}
 if(dir){face(dir);const ink=v.E.find(e=>e.t==='ink'&&Math.abs(e.y+7-v.y-24)<6&&(e.x-v.x)*dir>0&&Math.abs(e.x-v.x)<30);const w=T(px+dir*12,v.y+20);if(v.g&&(ink||'#B'.includes(w)&&'#B'.includes(T(px+dir*12,v.y+4))||T(px+dir*12,v.y+4)==='B')){if(f%2)s.tap.a=1}}
 if(!v.g)k.a=1;const bk=E&&['v'].length&&(T(px+dir*18,v.y+11)==='B'||T(px+dir*18,v.y+20)==='B');if(bk&&f%5===0)s.tap.b=1;s.step(1)}
return 'timeout'};
const G=__game,SOL=new Set('zY#ftwWqbkmuTCcOLMHF'.split('')),DD={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]},KN={u:'up',d:'down',l:'left',r:'right'};
let frames=0,topDeaths=0,LIM=60*60*40;const zero=()=>{for(const q in k)k[q]=0};
const RP={};class Re extends Error{}
function st1(n=1){while(n--){s.step(1);frames++;if(frames>LIM)throw new Error('time limit')}}
const tile=(x,y)=>x<0||y<0||x>15||y>10?'.':G.room.tiles[y][x];
const here=()=>[Math.floor((G.P.x+8)/16),Math.floor((G.P.y+11)/16)];
let seenMode='';
function idle(){// let dialogs, fades, scrolls finish
 for(let i=0;i<900;i++){zero();if(s.v.mode!=='top')return;if(G.mode==='dead'){if(seenMode!=='dead'){topDeaths++;if(topDeaths<12)log.push('  died in '+G.room.mapId+' '+G.room.key);seenMode='dead'}s.tap.a=i%8===0?1:0;st1();if(G.mode!=='dead'){seenMode='';throw new Re('died')}continue}
  if(G.dialog){if(i%5===0)s.tap.a=1;st1();continue}if(G.fade||G.scroll){st1();continue}return}throw new Error('idle hang '+G.mode)}
const foes=()=>G.room.ents.filter(e=>!(e.t==='dragon'));
const bx=e=>[e.x+e.box[0]+e.box[2]/2,e.y+e.box[1]+e.box[3]/2,e.box[2]/2,e.box[3]/2];
function useSel(w){if(G.S.sel!==w&&G.S.it[w]){s.tap.swap=1;st1(2)}return G.S.sel===w}
function face(d){if(G.P.dir!==d){k[KN[d]]=1;st1();zero()}}
function reflex(){// strike whatever is close; returns true if it used the frame
 if(G.P.atk||G.P.rope||G.P.kbt)return false;const cx=G.P.x+8,cy=G.P.y+11;let best=null;
 for(const e of G.room.ents){const b=bx(e),dx=b[0]-cx,dy=b[1]-cy,ax=Math.abs(dx)-b[2],ay=Math.abs(dy)-b[3];if(e.inv||e.dying)continue;const d=Math.max(ax,ay);if(d>13)continue;const h=Math.abs(dx)/(b[2]+5)>Math.abs(dy)/(b[3]+5);const dir=h?(dx>0?'r':'l'):(dy>0?'d':'u');const perp=h?ay:ax;if(perp>3)continue;if(!best||d<best.d)best={d,dir,e}}
 if(!best)return false;const arm=(best.e.t==='shade'||best.e.t==='lion');if(arm&&!best.e.stun){if(!G.S.it.flashlight)return false;useSel('flashlight');face(best.dir);s.tap.a=1;st1(6);return true}
 face(best.dir);s.tap.b=1;st1(2);return true}
function bfs(goal,rope){// tiles, with rope pulls as extra edges
 const stl=new Set(G.room.ents.filter(e=>e.t==='bust').map(e=>Math.floor((e.x+8)/16)+','+Math.floor((e.y+8)/16))),cr=new Set([...G.room.crates.map(c=>Math.round(c.x/16)+','+Math.round(c.y/16)),...G.room.npcs.map(n=>Math.floor((n.x+8)/16)+','+Math.floor((n.y+11)/16))]);
 const ok=(x,y)=>x>=0&&y>=0&&x<16&&y<11&&!SOL.has(tile(x,y))&&tile(x,y)!=='P'&&!cr.has(x+','+y)&&!stl.has(x+','+y);
 const S0=here(),from={},q=[S0];from[S0]=null;while(q.length){const c=q.shift();if(goal(c[0],c[1])){const path=[];let u=c;while(from[u]){path.unshift([u,from[u][1]]);u=from[u][0]}return path}
  for(const d in DD){const n=[c[0]+DD[d][0],c[1]+DD[d][1]];if(ok(...n)&&!(n in from)){from[n]=[c,d];q.push(n)}
   if(rope&&G.S.it.rope)for(let i=1;i<8;i++){const t=[c[0]+DD[d][0]*i,c[1]+DD[d][1]*i],ch=tile(...t);if(ch==='O'){const l=[t[0]-DD[d][0],t[1]-DD[d][1]];if(i>1&&!(l in from)&&(ok(...l))){from[l]=[c,'R'+d];q.push(l)}break}if(SOL.has(ch)&&ch!=='W'&&ch!=='w')break}}}return null}
function room0(){return G.room.mapId+':'+G.room.key}
function stepTo(t,lim=90){const r=room0();for(let i=0;i<lim;i++){idle();if(room0()!==r||s.v.mode!=='top')return true;if(reflex())continue;const dx=t[0]*16-G.P.x,dy=t[1]*16-3-G.P.y;if(Math.abs(dx)<1.4&&Math.abs(dy)<1.4)return true;zero();if(Math.abs(dx)>=1.4&&(Math.abs(dy)<1.4||Math.abs(dx)<=Math.abs(dy)))k[dx>0?'right':'left']=1;else k[dy>0?'down':'up']=1;st1();zero()}return false}
function goTile(goal,lim=60){const r=room0();for(let n=0;n<lim;n++){idle();if(room0()!==r)throw new Re('left room');const p=bfs(goal,true);if(!p)return false;if(!p.length){stepTo(here());return true}const[t,d]=p[0];if(d[0]==='R'){stepTo(here());idle();useSel('rope');face(d[1]);s.tap.a=1;st1(2);for(let i=0;i<70&&(G.P.rope||G.P.pull);i++)st1();st1(3)}else stepTo(t)}return false}
const DP={n:[7,0],s:[7,10],w:[0,5],e:[15,5]},OUT={n:'u',s:'d',w:'l',e:'r'},IN={n:[7,1],s:[7,9],w:[1,5],e:[14,5]};
function leave(d){const r=room0(),over=G.room.mapId==='garden';idle();// walk to the doorway, bump it open, walk out
 if(over){const edge={n:(x,y)=>y===0,s:(x,y)=>y===10,w:(x,y)=>x===0,e:(x,y)=>x===15}[d];if(!goTile(edge))throw new Error('no way '+d+' in '+r)}
 else if(!goTile((x,y)=>x===IN[d][0]&&y===IN[d][1]))throw new Error('cannot reach door '+d+' in '+r+' at '+here());
 for(let i=0;i<260;i++){idle();if(room0()!==r||s.v.mode!=='top')return;if(reflex())continue;zero();if(!over){const off=(d==='n'||d==='s')?DP[d][0]*16+4-G.P.x:DP[d][1]*16-3-G.P.y;if(Math.abs(off)>4){k[(d==='n'||d==='s')?(off>0?'right':'left'):(off>0?'down':'up')]=1;st1();zero();continue}}k[KN[OUT[d]]]=1;st1();zero()}throw new Error('door stuck '+d+' in '+r)}
const NB={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]},M=G.maps;
function edges(m,key){const R=M[m].rooms[key],o=[],[x,y]=key.split(',').map(Number),F=f=>G.S.f[f];
 for(const d in NB){const nk=(x+NB[d][0])+','+(y+NB[d][1]);if(m==='garden'){if(M[m].rooms[nk])o.push([m,nk,()=>leave(d)]);continue}const t=R.doors&&R.doors[d];if(!t)continue;const open=F('door:'+m+':'+key+':'+d);if(t==='k'&&!open&&!(G.S.keys[m]>0))continue;if(t==='b'&&!open&&!G.S.bk[m])continue;if(G.sideDoor2(m,key,d)>=0)continue;
  if(R.exits&&R.exits[d]){o.push([R.exits[d][0],R.exits[d][1],()=>leave(d)]);continue}if(M[m].rooms[nk])o.push([m,nk,()=>leave(d)])}
 for(const w of R.warps||[])if(!w.cond||F(w.cond))o.push([w.to[0],w.to[1],()=>warp((a,b)=>a===w.x&&b===w.y)]);if(R.after&&F('hc:'+m))o.push([R.after.to[0],R.after.to[1],()=>warp((a,b)=>tile(a,b)==='X')]);return o}
function warp(f){const r=room0();for(let n=0;n<4;n++){goTile((x,y)=>f(x,y));for(let i=0;i<40;i++){idle();if(room0()!==r)return}goTile((x,y)=>tile(x,y)==='.')}throw new Error('warp stuck '+r)}
function goRoom(m,key){for(let hop=0;hop<60;hop++){idle();if(room0()===m+':'+key)return;const q=[[G.room.mapId,G.room.key]],from={[room0()]:null};let hit=null;while(q.length&&!hit){const c=q.shift();for(const e of edges(...c)){const id=e[0]+':'+e[1];if(id in from)continue;from[id]=[c.join(':'),e];if(id===m+':'+key){hit=id;break}q.push([e[0],e[1]])}}
  if(!hit)throw new Error('no route '+room0()+' -> '+m+':'+key+' keys '+JSON.stringify(G.S.keys));let u=hit;while(from[u]&&from[u][0]!==room0())u=from[u][0];if(G.room.shut)clearRoom();from[u][1][2]()}}
function clearRoom(){const r=room0();for(let n=0;n<60*150;n++){idle();if(room0()!==r)throw new Re('left');if(!G.room.ents.length)return;const CT=G.room.ents.find(e=>e.t==='cat'||e.t==='lion'&&e.st==='charge');if(CT&&!DOC){const b=bx(CT),dx=b[0]-G.P.x-8,dy=b[1]-G.P.y-11,D=Math.hypot(dx,dy);const run=()=>{zero();let best=null;for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const x=G.P.x+a*20,y=G.P.y+c*20;if(x<18||x>222||y<14||y>140||SOL.has(tile(Math.floor((x+8)/16),Math.floor((y+11)/16))))continue;let sc=Math.hypot(b[0]-x-8,b[1]-y-11);for(const o of[...G.room.ents.filter(e=>e!==CT).map(e=>[e.x+8,e.y+8]),...G.room.proj.map(q=>[q.x+q.vx*12,q.y+q.vy*12])])sc-=Math.max(0,34-Math.hypot(o[0]-x-8,o[1]-y-11));if(CT.st==='pounce'||CT.st==='charge'){const L=Math.hypot(CT.vx,CT.vy)||1;sc+=1.6*Math.abs((x+8-b[0])*CT.vy/L-(y+11-b[1])*CT.vx/L)}sc-=Math.hypot(x-120,y-80)*.35;if(!best||sc>best[0])best=[sc,a,c]}if(best){if(best[1])k[best[1]>0?'right':'left']=1;if(best[2])k[best[2]>0?'down':'up']=1}st1();zero()};
   if(CT.t==='lion'||CT.st==='crouch'||CT.st==='pounce'||CT.st==='prowl'&&(CT.inv>4||D<30&&G.P.inv)){run();continue}if(CT.st==='prowl'&&D>34&&D<60&&CT.tm<30){run();continue}}
  if(reflex())continue;const h=here();
  const T=G.room.ents.slice().sort((a,b)=>Math.hypot(bx(a)[0]-G.P.x-8,bx(a)[1]-G.P.y-11)-Math.hypot(bx(b)[0]-G.P.x-8,bx(b)[1]-G.P.y-11))[0],b=bx(T),dx=b[0]-G.P.x-8,dy=b[1]-G.P.y-11;
  if((T.t==='shade'||T.t==='lion')&&!T.stun&&Math.min(Math.abs(dx),Math.abs(dy))<14&&Math.hypot(dx,dy)<70&&G.S.it.flashlight){useSel('flashlight');face(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'));s.tap.a=1;st1(4);continue}
  if(T.t==='lion'&&T.st==='charge'||T.t==='cat'&&(T.st==='pounce'||T.st==='crouch')){zero();const v=Math.abs(dx)>Math.abs(dy);const away=v?(G.P.y>85?'up':'down'):(G.P.x>120?'left':'right');k[away]=1;st1();zero();continue}
  zero();const tx=Math.floor(b[0]/16),ty=Math.floor(b[1]/16);const p=bfs((x,y)=>Math.abs(x-tx)+Math.abs(y-ty)<=1);if(p&&p.length){const t=p[0][0],ex=t[0]*16-G.P.x,ey=t[1]*16-3-G.P.y;if(Math.abs(ex)>1.4&&(Math.abs(ey)<1.4||Math.abs(ex)<=Math.abs(ey)))k[ex>0?'right':'left']=1;else k[ey>0?'down':'up']=1}else{if(Math.abs(dx)>Math.abs(dy)?Math.abs(dy)>5:Math.abs(dx)<=5)k[dy>0?'down':'up']=1;else k[dx>0?'right':'left']=1}st1();zero()}throw new Error('could not clear '+r+' '+JSON.stringify(G.room.ents.map(e=>[e.t,e.x|0,e.y|0,e.hp])))}
function adj(tx,ty,act){if(!goTile((x,y)=>Math.abs(x-tx)+Math.abs(y-ty)===1))throw new Error('cannot reach '+tx+','+ty+' in '+room0()+' from '+here());const h=here(),d=Object.keys(DD).find(q=>h[0]+DD[q][0]===tx&&h[1]+DD[q][1]===ty);stepTo(h);face(d);act(d)}
function chest(){const c=G.room.D.chest,x=c.x+1,y=c.y+1;for(let n=0;n<8;n++){if(tile(x,y)==='c')return;if(tile(x,y)!=='C')throw new Error('no chest yet '+room0());adj(x,y,()=>{s.tap.b=1;st1(3)});idle()}throw new Error('chest fail')}
function push(steps){if(G.S.f['sw:'+G.room.mapId+':'+G.room.key])return;for(const[d,n]of steps)for(let i=0;i<n;i++){const c=G.room.crates[0],cx=Math.round(c.x/16),cy=Math.round(c.y/16),bt=[cx-DD[d][0],cy-DD[d][1]];for(let z=0;z<12;z++){if(!goTile((x,y)=>x===bt[0]&&y===bt[1]))throw new Error('cannot get behind crate');stepTo(bt);for(let j=0;j<40&&!c.mt;j++){if(reflex())break;k[KN[d]]=1;st1();zero()}if(c.mt){while(c.mt)st1();break}}}if(!G.S.f['sw:'+G.room.mapId+':'+G.room.key]){log.push('  crate missed, retry');const nb={'eb:0,1':['eb','1,1'],'wb0:2,0':['wb0','2,1'],'wb1:4,2':['wb1','4,1']}[room0()];if(nb)goRoom(...nb);throw new Re('crate')}}
function heart(){for(let n=0;n<10;n++){idle();const p=G.room.pick.find(p=>p.big);if(!p)return;goTile((x,y)=>x===Math.floor((p.x+8)/16)&&y===Math.floor((p.y+8)/16));st1(5)}}
const F=f=>!!G.S.f[f],snap=()=>shots.push(g.toDataURL());
function side(l,m,key,bot){// walk in through the doorway, play the stage, come back out
 if(s.v.mode==='top'){goRoom(m,key);if(G.room.shut)clearRoom();leave('e')}if(s.v.mode==='top')throw new Error('doorway did not switch: '+(G.dialog?JSON.stringify(G.dialog.pages[0]):''));const t0=frames,f0=s.v.st;log.push('  into stage '+l+' hp '+f0.hp+'/'+f0.max+' lv '+f0.lv+' atk '+f0.atk);snap();
 for(let n=0;n<6&&s.v.mode!=='clear'&&s.v.mode!=='top';n++){const r=bot();if(r!=='clear')log.push('  bot: '+r+' '+s.v.mode+' sc'+s.v.si+' x'+(s.v.x/16|0))}zero();if(s.v.mode!=='clear')throw new Error('stage '+l+' not finished');const V=s.v.st;log.push('  stage '+l+' clear: '+(V.t/60|0)+'s, retries '+V.falls+', lv '+V.lv+' atk '+V.atk+' exp '+V.exp);s.step(200);snap();s.tap.a=1;s.step(3);if(s.v.mode!=='top')throw new Error('no return');idle();log.push('  back at '+room0()+' '+here())}
const ck=(m,key)=>'ch:'+m+':'+key;
const C=(n,m,key,pre)=>[n,()=>F(ck(m,key)),()=>{goRoom(m,key);if(pre)pre();chest()}];
const goals=[
 C('key, Medieval Galleries','wb0','1,0'),C('key, Decorative Arts crate','wb0','2,0',()=>push([['r',5]])),C('flashlight','wb0','2,2',()=>clearRoom()),C('Master Key, 6th Street','wb0','4,0'),
 ['cat boss',()=>F('hc:wb0'),()=>{goRoom('wb0','5,1');window.__c0??=G.S.deaths;if(!F('boss:wb0'))clearRoom();window.__c1??=G.S.deaths;idle();heart();idle()}],
 C('rope, Spanish galleries','wb1','4,2',()=>push([['r',2],['d',3]])),C('key, French paintings','wb1','4,0',()=>clearRoom()),
 ['STAGE Rotunda',()=>F('side1'),()=>side(1,'wb1','4,1',bot1)],
 C('key, East Garden Court','wb1','5,1'),C('key, Italian Renaissance','wb1','2,0'),C('Master Key, West Garden Court','wb1','1,1'),
 ['lions boss',()=>F('hc:wb1'),()=>{goRoom('wb1','1,2');if(!F('boss:wb1'))clearRoom();idle();heart();idle()}],
 ['STAGE Walkway',()=>F('side0'),()=>side(0,'wb0','6,1',bot1)],
 ['clear Concourse',()=>F('clr:eb:1,2'),()=>{goRoom('eb','1,2');clearRoom()}],
 ['STAGE Library',()=>F('side3'),()=>side(3,'eb','1,2',bot4)],
 C('key, Gallery 103 crate','eb','0,1',()=>push([['r',6]])),C('key, Gallery 106','eb','2,1'),C('heart, Upper Level','eb','0,0'),
 ['STAGE Atrium',()=>F('side2'),()=>side(2,'eb','2,0',bot3)],
 ['ending',()=>F('won')&&G.mode==='ending',()=>{goRoom('eb','3,0');heart();idle();const t=performance.now();while(performance.now()-t<900);}]];
s.tt=930;s.step(5);if(DOC){s.tap.down=1;s.step(3);s.tap.start=1;s.step(3);s.tap.up=1;s.step(3)}s.tap.start=1;s.step(5);
try{idle();log.push('new game in '+room0()+' hp '+G.S.hp+(G.S.docent?' docent':''));for(const[n,done,go]of goals){let t=0;while(!done()){if(++t>40)throw new Error('gave up on '+n);try{go();if(n==='ending')break}catch(e){if(!(e instanceof Re))throw new Error(n+': '+e.message)}}log.push('['+(frames/3600).toFixed(1)+' min overworld] '+n+'  hp '+G.S.hp+'/'+G.S.maxHp+' at '+room0());if(/flash|cat|lions|clear C/.test(n))snap()}}catch(e){log.push('STOP '+e.message+' | '+e.stack.split('\n')[1]);snap()}
log.push('overworld deaths '+topDeaths+' cat '+(window.__c1-window.__c0)+' won '+F('won'));window.FULL=1;return{log,shots}
