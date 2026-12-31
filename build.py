"""Build index.html, the combined game, from the two source games and the West Building additions.

Run: python3 build.py
Each r(old, new) must match exactly once, so the build stops if a source file changes underneath it.
"""
import os
HERE=os.path.dirname(os.path.abspath(__file__))
src=lambda n:open(os.path.join(HERE,'src',n),encoding='utf-8')
import re
H=src('side-view.html').read();O=src('top-down.html').read()
def mk(s):
    def rep(a,b,n=1):
        assert s[0].count(a)==n,(s[0].count(a),a[:90]);s[0]=s[0].replace(a,b)
    return rep
g=[O[O.index("<script>\n{")+len("<script>\n{"):O.rindex("}\n</script>")]]
r=mk(g)
# --- top-down game: own offscreen picture, own save, input and loop handed over
r("const cv=document.getElementById('g');const ctx=cv.getContext('2d');","const cv=document.createElement('canvas');cv.width=256;cv.height=200;const ctx=cv.getContext('2d');")
r("afterHoursNGA.save.v1","afterHoursNGA.quest.v1")
# PLAYER UNIFORM: gray top, black hat and trousers, gray edge on the black parts
r("const SPR={guard:guardSet(null),","const suit=(top,mid,leg)=>[...top.map((q,i)=>i&&i<5?q.replace(/n/g,'H').replace(/k/g,'K'):q),...mid,...leg.map(q=>q.replace(/k/g,'K'))],SUIT={n:'#868992',N:'#b2b5bc',H:'#17171c',K:'#5c5e6a',g:'#1c1c22'};\nconst suits=(t,m,l)=>l.map(q=>mk(suit(t,m,q),SUIT)),SPR={guard:{d:suits(G_TOP,G_DOWN_MID,[LEGS0,LEGS1]),u:suits(G_UP_TOP,G_UP_MID,[LEGS0,LEGS1]),r:suits(G_SIDE,[],[SIDE_L0,SIDE_L1]),l:[SIDE_L0,SIDE_L1].map(q=>mk(suit(G_SIDE,[],q),SUIT,true))},")
a=g[0].index("const KEYMAP=");b=g[0].index("// ================= game state")
g[0]=g[0][:a]+"const isTouch=('ontouchstart' in window)||navigator.maxTouchPoints>0,pressed=k=>held[k]&&!prev[k];\n\n"+g[0][b:]
r("held[k]=keyHeld[k]||touchHeld[k]||padHeld[k]||tap[k]?1:0;tap[k]=0}","held[k]=GAME.key(k)}")
r(",touchHeld={...held},padHeld={...held};",";")
a=g[0].index("// ================= loop =");g[0]=g[0][:a]
r("try{localStorage.setItem(SK,JSON.stringify(S));saveExists=true}catch(e){}}","if(S.demo)return;try{localStorage.setItem(SK,JSON.stringify(S));saveExists=true}catch(e){}}")
r("deaths:0,time:0}}","deaths:0,time:0,side:{lv:1,atk:1,lif:1,exp:0,run:{}}}}")
r("mode='title';titleSel=0;music('title')}return}","GAME.title()}return}")
# ---- main floor keys: the swan's door always gets one. Two keys can be reached before it, and there are two other locks. ----
r("if(c==='L'){if((S.keys[m]||0)>0)","if(c==='L'){if((S.keys[m]||0)>0&&m==='wb1'&&room.key==='2,1'&&!F(SWAN)&&S.keys[m]+SWANKEYS.filter(k=>!F(k)).length<2){say('Save this key! The locked door in the East Sculpture Hall needs it first.');room.msgCd=60}\n  else if((S.keys[m]||0)>0)")
r("function loadSave(){try{const s=localStorage.getItem(SK);if(s){const d=JSON.parse(s);if(d&&d.v===1)return d}}catch(e){}return null}","""const SWAN='door:wb1:4,1:e',SWANKEYS=['ch:wb1:4,0','ch:wb1:2,0'];
// Older saves may have spent both keys elsewhere, which shut the swan's hall for good. Open its door for them.
// A save made at the moment of defeat has no life left. Wake up at the last entrance with life restored, as after any defeat.
function revive(d){if(d.inSide==null&&!(d.hp>0)){d.hp=Math.min(d.maxHp,d.docent?d.maxHp:6);if(d.ck){d.map=d.ck[0];d.room=d.ck[1];d.px=d.ck[2]*16;d.py=d.ck[3]*16-2}}return d}
function freeSwan(d){if(d.f&&!d.f[SWAN]&&!((d.keys||{}).wb1>0)&&SWANKEYS.every(k=>d.f[k]))d.f[SWAN]=d.f['door:wb1:5,1:w']=1;return d}
function loadSave(){try{const s=localStorage.getItem(SK);if(s){const d=JSON.parse(s);if(d&&d.v===1)return revive(freeSwan(d))}}catch(e){}return null}""")
# ---- barred rooms say why the door is shut, and shades explain themselves once ----
r(" if(c==='H'&&room.mapId==='garden'){"," if(c==='H'&&room.shut){say(['The door is barred until every creature in here is beaten.',...(room.ents.some(e=>e.t==='shade')?[SHADETIP()]:[]),'To leave now, press Start and then A. That takes you back to the entrance.']);room.msgCd=60}\n if(c==='H'&&room.mapId==='garden'){")
r("function bump(fx,fy){","const SHADETIP=()=>'Your baton passes through shades. '+(S.sel==='flashlight'?'':'Press '+(isTouch?'Swap':'C')+' to pick the Flashlight. ')+'Shine the Flashlight on one with A, then strike it with B.';\nfunction bump(fx,fy){")
r(" renderBg();save()}\nfunction setShut"," if(room.shut){toast={t:220,s:'The door is barred!'};if(S.it.flashlight&&!F('tip:shade')&&room.ents.some(e=>e.t==='shade')){S.f['tip:shade']=1;say(['The door is barred until every creature in here is beaten.',SHADETIP()])}}\n renderBg();save()}\nfunction setShut")
# ---- the rope only pulls the guard to a spot where they can stand ----
r("function ropeTarget(){","""// The spot beside post (tx,ty) where a pull in this direction ends: firm floor, not water, wall or gap.
function ropeSafe(tx,ty,dx,dy){const x=dx?(tx-dx)*16:tx*16,y=dy?(ty-dy)*16-4:ty*16-3;return !blocked(x+PBOX[0],y+PBOX[1],PBOX[2],PBOX[3],'player',P)&&tile(Math.floor((x+8)/16),Math.floor((y+12)/16))!=='P'}
let trapT=0;
// Safety net: a guard who somehow stands inside water or a wall goes back to the doorway.
function freeGuard(){if(!blocked(P.x+PBOX[0],P.y+PBOX[1],PBOX[2],PBOX[3],'player',P)){trapT=0;return}if(++trapT<45)return;trapT=0;P.x=room.entry.x;P.y=room.entry.y;P.inv=60;toast={t:120,s:'Back to the doorway'}}
function ropeTarget(){""")
r("if(al<10||al>124||pe>15)continue;","if(al<10||al>124||pe>15||!ropeSafe(tx,ty,dx,dy))continue;")
r("if(c==='O'){r.st='pull';","if(c==='O'&&!ropeSafe(Math.floor(qx/16),Math.floor(qy/16),r.dx,r.dy)){r.st='back';sfx('clink');return}\n    if(c==='O'){r.st='pull';")
r(" if(P.rope){updRope();return}"," if(P.rope){updRope();return}freeGuard();")
# ---- a crate that can no longer reach its gold plate slides back to where it started ----
r("function updCrates(){for(const c of room.crates){","""// Can the guard, from here, still push crate c onto the plate? Tries every push.
function crateOK(c){let sx=-1,sy=0;room.tiles.forEach((r,y)=>r.forEach((q,x)=>{if(q==='S'){sx=x;sy=y}}));if(sx<0)return true;
 const free=(x,y)=>x>0&&y>0&&x<15&&y<10&&!SOLID.has(tile(x,y))&&tile(x,y)!=='P',N=[[1,0],[-1,0],[0,1],[0,-1]],id=(x,y)=>y*16+x,seen=new Set,
  walk=(gx,gy,cx,cy)=>{const s=new Set([id(gx,gy)]),q=[[gx,gy]];while(q.length){const[x,y]=q.pop();for(const[a,b]of N)if(free(x+a,y+b)&&!(x+a===cx&&y+b===cy)&&!s.has(id(x+a,y+b))){s.add(id(x+a,y+b));q.push([x+a,y+b])}}return s};
 const todo=[[c.x/16,c.y/16,clamp(Math.floor((P.x+8)/16),1,14),clamp(Math.floor((P.y+11)/16),1,9)]];
 while(todo.length){const[cx,cy,gx,gy]=todo.pop();if(cx===sx&&cy===sy)return true;const w=walk(gx,gy,cx,cy),k=id(cx,cy)+'|'+Math.min(...w);if(seen.has(k))continue;seen.add(k);
  for(const[a,b]of N)if(w.has(id(cx-a,cy-b))&&free(cx+a,cy+b))todo.push([cx+a,cy+b,cx,cy])}
 return false}
function crateBack(c){if(--c.bk>0)return;const at=[c.x0,c.y0,16,16];if(ov(pbox(),at)||room.ents.some(e=>ov(boxOf(e),at))){c.bk=1;return}
 const puff=()=>{for(let i=0;i<10;i++)room.parts.push({x:c.x+8,y:c.y+8,vx:rnd(-1.6,1.6),vy:rnd(-1.6,1),l:24,c:['#c09060','#fff'][ri(2)]})};puff();c.x=c.x0;c.y=c.y0;c.bk=0;puff();sfx('secret')}
function updCrates(){for(const c of room.crates){if(c.bk){crateBack(c);continue}""")
r("if(tile(tx,ty)==='P'){room.crates.splice(room.crates.indexOf(c),1);sfx('fall');return}","if(tile(tx,ty)==='P'){room.crates.splice(room.crates.indexOf(c),1);sfx('fall');return}\n  if(!c.lock&&!F('sw:'+room.mapId+':'+room.key)&&!crateOK(c)){c.bk=50;toast={t:170,s:'Stuck! The crate goes back'}}")
r("room.crates.push({x:x*16,y:y*16,","room.crates.push({x0:x*16,y0:y*16,x:x*16,y:y*16,")
r("if(c.mt||c.lock)continue;if(!ov(probe","if(c.mt||c.lock||c.bk)continue;if(!ov(probe")
r("for(const c of room.crates){ctx.fillStyle='#1b1b2f';","for(const c of room.crates){if(c.bk&&(frame>>2)%2)continue;ctx.fillStyle='#1b1b2f';")
# doorway into the side view
r("const D=room.D;if(D.exits&&D.exits[d]){if(!fade)","const D=room.D,l=sideDoor(d);if(l>=0){if(!fade){const no=SIDE[l].need();if(no){P.x=clamp(P.x,4,W-20);say(no)}else{fade={t:0,side:l};sfx('door')}}return}if(D.exits&&D.exits[d]){if(!fade)")
r("if(!room.M.rooms[nk]){","if(!room.M.rooms[nk]){if(room.mapId==='eb'&&room.key==='1,2'&&d==='e'&&!room.msgCd){P.x=W-20;say('The Library is quiet now. Every word is back on its page.');room.msgCd=60}")
r("if(fade){fade.t++;","if(fade){fade.t++;if(fade.side!==undefined){if(fade.t>=14){const l=fade.side;fade=null;goSide(l)}return}")
r("function checkEdge(){","""// Places entered in side view: overworld doorway -> stage, and what beating its boss opens
const SIDE=[
 {map:'wb0',room:'6,1',d:'e',item:'pass',sign:'Stairs to the walkway',need:()=>F('boss:wb1')?'':'A gate blocks the stairs. A note reads: CLOSED UNTIL THE LIONS ARE BACK IN GALLERY 45.'},
 {map:'wb1',room:'4,1',d:'e',item:'court',sign:'East: the long hall',need:()=>S.it.rope?'':'There are gaps and high ledges ahead. You need something to swing on. Look for a rope in the Spanish and British galleries, to the south.'},
 {map:'eb',room:'2,0',d:'e',item:'roof',sign:'East: up to the roof',need:()=>''},
 {map:'eb',room:'1,2',d:'e',item:'bossKey',sign:'East: the Library',need:()=>''}];
function sideDoor(d){return SIDE.findIndex((q,i)=>q.map===room.mapId&&q.room===room.key&&q.d===d&&!F('side'+i))}
function goSide(l){S.inSide=l;const q=SIDE[l];room.entry={x:13*16,y:5*16-2};save();cur=null;GAME.side(l,S)}
function backFrom(l,won){const q=SIDE[l];S.inSide=null;P=P||mkPlayer(0,0);mode='play';toast=null;dialog=fade=scroll=null;for(const k in held)held[k]=1;if(won){S.f['side'+l]=1;delete S.side.run[l];if(l===2)S.f['boss:eb']=1}cur=null;bannerTxt='';enterRoom(q.map,q.room,13*16,5*16-2);P.dir=won?'r':'l';fade={t:14};if(won)give(q.item);save()}
function checkEdge(){""")
r("if(item==='heart'){S.maxHp+=2;S.hp=S.maxHp}\n","if(item==='heart'){S.maxHp+=2;S.hp=S.maxHp}if(['pass','court','roof'].includes(item))S.it[item]=1;\n")
r("heart:['Heart Container!'","pass:['You got the Concourse Pass!','The walkway is quiet, and the way to the East Building is open. Take the stairs again to walk straight through.'],court:['The swan is back on its fountain!','The doors to the East Garden Court are open. Go east to walk straight in.'],roof:['The dragon is home!','The Roof Terrace is open. Step out and see the city at night.'],heart:['Heart Container!'")
r("damage(e,1);\n","damage(e,1+.35*(S.side.atk-1));\n")
r("DOCENT: That Velvet Rope can reach the brass post across the gap. Line up with it and press B!']","DOCENT: That Velvet Rope can reach the brass post across the gap. Line up with it and press B!',F('side0')?'The walkway is quiet now. Thank you!':'Past the gap, stairs lead down to the walkway. Something in armor is stomping around down there!']")
r("if(!F('boss:wb1'))return'Lions hate","if(!F('side1'))return'A stone swan is loose past the East Sculpture Hall. Unlock its east door and go through.';if(!F('boss:wb1'))return'Lions hate")
r("return'The dragon roosts on the Roof Terrace. Rope it down while it flies, then strike.'","if(!F('side3'))return'The Master Key is lost in the Library. Clear the Concourse Exhibitions room, then take its east door.';if(!F('side2'))return'The dragon is on the roof. Cross the Mezzanine and Bridge 416 to the ornate door.';return'The dragon is home. Step out onto the Roof Terrace.'")
r("'You’ll need the Master Key from the Upper Level, and a way across the Mezzanine’s open atrium.'","F('side3')?'You have the Master Key! Go up through the Mezzanine and over the bridge.':'You’ll need the Master Key. It was in the Library when the ink got loose. That’s east of the Concourse Exhibitions room.'")
r("'1,2':{name:'Concourse Exhibitions',doors:{w:'o',n:'o'}","'1,2':{name:'Concourse Exhibitions',doors:{w:'o',n:'o',e:'o'}")
r("chest:{x:1,y:7,item:'bossKey'}","chest:{x:1,y:7,item:'heart'}")
r("if(D.name&&D.name!==bannerTxt)","{const q=SIDE.find((q,i)=>q.map===mapId&&q.room===key&&!F('side'+i));if(q)toast={t:200,s:q.sign}}if(D.name&&D.name!==bannerTxt)")
r("rope across to the Concourse.'","rope across. '+(F('side0')?'The stairs lead to the East Building.':'The stairs at the east door go down to the walkway.')")
r("case 'D':floorT(g,x,y,tx,ty);","case 'D':floorT(g,x,y,tx,ty);if(tx===15&&SIDE.some((q,i)=>q.map===room.mapId&&q.room===room.key&&(q.item==='pass'||!F('side'+i)))){g.fillStyle='#2a2430';g.fillRect(x,y,16,16);for(let i=0;i<4;i++){g.fillStyle=['#8a7f98','#655b74','#4a4256','#352e40'][i];g.fillRect(x+i*4,y+1,3,14)}break}")
r("[['baton',1],['flashlight',S.it.flashlight],['rope',S.it.rope]]","[['baton',1],['flashlight',S.it.flashlight],['rope',S.it.rope],['pass',S.it.pass]]")
r("IC.baton=shape(","IC.pass=shape(16,16,g=>{g.rect(1,3,14,10,'#1b1b2f');g.rect(2,4,12,8,'#efe9da');g.rect(2,4,12,3,'#3a62b8');g.rect(3,8,4,3,'#8a6a22');g.rect(8,8,5,1,'#55596a');g.rect(8,10,4,1,'#55596a')});\nIC.baton=shape(")
r("if(deadT>90&&(pressed('a')||pressed('start')))","if(deadT>90&&(pressed('a')||pressed('b')||pressed('start')))")
# BATON ON B in both views: B baton/talk/open, A item
r("if(pressed('a')&&!P.atk){if(!interact()","if(pressed('b')&&!P.atk){if(!interact()")
r("if(pressed('b')&&!P.atk)useItem();","if(pressed('a')&&!P.atk&&!dialog&&mode==='play')useItem();")
r("Face someone and press A.","Face someone and press B.")
r("Use your baton with A.","Use your baton with B.")
r("Press B to shine it.","Press A to shine it.");r("Press B to throw it.","Press A to throw it.")
r("Line up with it and press B!","Line up with it and press A!")
r("s:'B: '+ITEMNAME","s:'A: '+ITEMNAME");r("No item for B yet","No item for A yet")
r("(isTouch?'A':'Z')+': close'","(isTouch?'B':'X')+': close'");r("(isTouch?'A':'Z')+': View artwork'","(isTouch?'B':'X')+': View artwork'")
r("if(S.sel)ctx.drawImage(IC[S.sel],bx+1,4);","ctx.drawImage(IC.baton,bx+1,4);")
r("ctx.strokeRect(bx-1,2,20,20)}","ctx.strokeRect(bx+31,2,20,20)}")
r("ctx.drawImage(IC.baton,bx+33,4);","if(S.sel)ctx.drawImage(IC[S.sel],bx+33,4);")
# ---- West Building look, more artworks, easier cat ----
r("const ARTPLACE={'wb1:2,0':[[4,'ginevra'],[11,'stgeorge']],'wb1:2,2':[[4,'rembrandt'],[11,'vermeer']]",src('west-art.js').read()+"const ARTPLACE={'wb1:2,0':[[4,'ginevra'],[7,'farnese'],[11,'stgeorge']],'wb1:2,2':[[2,'leyster'],[4,'rembrandt'],[11,'vermeer'],[13,'balance']]")
r("[12,'vangogh']],'wb1:4,2':[[12,'wivenhoe']],'wb1:5,2':[[4,'watson'],[11,'skater']]","[8,'boulevard'],[10,'roses'],[12,'vangogh'],[14,'watering']],'wb1:4,2':[[2,'reading'],[10,'keelmen'],[12,'wivenhoe']],'wb1:5,2':[[1,'copley'],[3,'breezing'],[5,'watson'],[10,'whitegirl'],[12,'skater'],[14,'niagara']]")
r("// ================= tile rendering =================",src('west-rooms.js').read()+"// ================= tile rendering =================")
r("function floorT(g,x,y,tx,ty){const th=room.M.theme;","function floorT(g,x,y,tx,ty){const th=room.M.theme,S1=west();if(S1){westFloor(g,x,y,tx,ty,S1);return}")
r(" case '#':{g.fillStyle=TH.w"," case '#':{const S1=west();if(S1){westWall(g,x,y,tx,ty,S1,h);break}g.fillStyle=TH.w")
r("cat:{hp:10,w:32,h:24,box:[3,4,26,18],dmg:2","cat:{hp:6,w:32,h:24,box:[3,4,26,18],dmg:1")
r("const sp=e.hp<=4?1.25:1;","const sp=e.hp<=2?1.1:.9;")
r("e.st='crouch';e.tm=32;","e.st='crouch';e.tm=46;")
r("e.vx=Math.cos(toP)*3.1*sp;e.vy=Math.sin(toP)*3.1*sp","e.vx=Math.cos(toP)*2.6*sp;e.vy=Math.sin(toP)*2.6*sp")
r("e.tm=S.docent?60:40}","e.tm=S.docent?100:80}")
r("e.fire=S.docent?170:110+ri(60);shoot(ecx,ecy,pcx,pcy,1.5,","e.fire=S.docent?260:200+ri(60);shoot(ecx,ecy,pcx,pcy,1.15,")
# ---- round Rotunda, octagonal gallery, Little Dancer ----
r("// ================= tile rendering =================",src('west-shapes.js').read()+"// ================= tile rendering =================")
r("npcs:[{x:8,y:6,k:'cons'}],t:[\"..............\",\"...T......T...\",\".T..........T.\",\"......WW......\",\"......WW......\",\".T..........T.\",\"...T......T...\",\"..............\",\"..............\"]","shape:'round',npcs:[{x:9,y:3,k:'cons'}],t:Array(9).fill('..............')")
r("item:'flashlight',hidden:'clear'},t:[\"..............\",\"..............\",\"..TT......TT..\",\"..............\",\"..............\",\"..............\",\"..TT......TT..\"","item:'flashlight',hidden:'clear'},shape:'oct',t:[\"..............\",\"..............\",\"...T......T...\",\"..............\",\"..............\",\"..............\",\"...T......T...\"")
r("e:[['knight',3,3],['knight',10,3],['blob',4,6],['blob',9,6]],chest:{x:6,y:4,item:'flashlight'","e:[['knight',3,3],['knight',10,3],['blob',5,6],['blob',8,6]],chest:{x:6,y:4,item:'flashlight'")
r("item:'map'},t:[\"..............\",\"..T..T..T..T..\",\"..............\",\"..............\",\"..............\"","item:'map'},t:[\"..............\",\"..T..T..T..T..\",\"..............\",\"..............\",\"....Y.........\"")
r("rows[6][10]='H';","rows[6][10]='H';shapeTiles(rows,D);")
r("const SOLID=new Set('#f","const SOLID=new Set('Y#f")
r("const c=tile(Math.floor(xx/16),Math.floor(yy/16));\n","const c=tile(Math.floor(xx/16),Math.floor(yy/16));if(room.D.shape&&shut(Math.floor(xx),Math.floor(yy)))return true;\n")
r("if(SOLID.has(c)&&!'WwTO'.includes(c)||p.x<0","if(room.D.shape&&shut(p.x|0,p.y|0)||SOLID.has(c)&&!'WwTO'.includes(c)||p.x<0")
r("if(room.art)drawWallArt(g);room=prevRoom}","drawShape(g);drawDancer(g);if(room.art)drawWallArt(g);room=prevRoom}")
r("for(let k=1;k<=7;k++)for(const s of[1,-1])","for(let k=1;k<=(room.D.shape?16:7);k++)for(const s of[1,-1])")
# a chest that appears under the player's feet used to trap them: step them clear of it
r("function placeAfter(){","""function unstick(){const f=(x,y)=>!blocked(x+PBOX[0],y+PBOX[1],PBOX[2],PBOX[3],'player',P);if(f(P.x,P.y))return;for(let d=1;d<40;d++)for(const[a,b]of[[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])if(f(P.x+a*d,P.y+b*d)){P.x+=a*d;P.y+=b*d;return}}
function placeAfter(){""")
r("{placeChest();renderBg();sfx('secret')}save()}","{placeChest();unstick();renderBg();sfx('secret')}save()}")
r("sfx('secret');placeChest();renderBg();save()}","sfx('secret');placeChest();unstick();renderBg();save()}")
# ---- the guard never appears inside something solid or over a pit; older saves are moved to the nearest free spot ----
r("function placeAfter(){","function clearSpot(){const f=(x,y)=>x>=0&&y>=-4&&x<=240&&y<=160&&!blocked(x+PBOX[0],y+PBOX[1],PBOX[2],PBOX[3],'player',P)&&tile(Math.floor((x+8)/16),Math.floor((y+12)/16))!=='P';if(!f(P.x,P.y))for(let d=1,go=1;go&&d<80;d++)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])if(f(P.x+a*d,P.y+b*d)){P.x+=a*d;P.y+=b*d;go=0;break}room.entry={x:P.x,y:P.y}}\nfunction placeAfter(){")
r("P.warpLock=true;\n const vk=","P.warpLock=true;clearSpot();\n const vk=")
r("oldPx:old.px,oldPy:old.py,px1:nx,py1:ny}","oldPx:old.px,oldPy:old.py,px1:P.x,py1:P.y}")
r("e:[['putto',7,7]],chest:{x:2,y:7,item:'key',hidden:'switch'}","e:[['putto',7,4]],chest:{x:2,y:7,item:'key',hidden:'switch'}")
# ---- sound: play through the page's one audio context ----
r("function initAudio(){if(AC){if(AC.state==='suspended')AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)();master","function initAudio(c){if(!c||c===AC)return;try{AC=c;master")
# ---- only real works hang in the West Building ----
r("y=side?(H-h)/2:10;ctx.fillStyle='#0b0f22f6'","y=side?(H-h)/2:A.wide?8:10;ctx.fillStyle='#0b0f22f6'")
r("const tx=side?x+w+16:10,cw=side?Math.floor((W-tx-6)/8):30;","const tx=side?x+w+16:A.wide?4:10,cw=side?Math.floor((W-tx-6)/8):A.wide?31:30;")
r("const ARTN=Object.keys(ART).length;",src('west-art-2.js').read()+"const ARTN=Object.keys(ART).length;")
r("function drawWallArt(g){for(const[c,k]of room.art){","function drawWallArt(g){for(const[c,k]of room.art){if(ART[k].wide){const w=ART[k].wide*16,x=c*16;g.fillStyle='#8c8068';g.fillRect(x,0,w,16);g.fillStyle='#efe7d3';g.fillRect(x+1,0,w-2,15);g.drawImage(ART[k].img,x+3,1,w-6,13);g.fillStyle='#efe9da';g.fillRect(x+w/2-3,16,6,2);continue}if(ART[k].img.height>ART[k].img.width){const x=c*16,A=ART[k].img;g.fillStyle='#3a2a08';g.fillRect(x+1,0,14,15);g.fillStyle='#e3c066';g.fillRect(x+2,1,12,13);g.drawImage(A,x+3,2,10,11);g.fillStyle='#efe9da';g.fillRect(x+5,15,6,2);continue}")
r("room.art.find(([c])=>c===tx)","room.art.find(([c,k])=>tx>=c&&tx<c+(ART[k].wide||1))")
r("function drawAnim(){","function drawAnim(){animShape();")
r("function artFacing(){if(P.dir!=='u')return null;const[fx,fy]=facingPoint(12),tx=Math.floor(fx/16),ty=Math.floor(fy/16);","function artFacing(){const[fx,fy]=facingPoint(12),tx=Math.floor(fx/16),ty=Math.floor(fy/16);if(tile(tx,ty)==='Y')return'dancer';if(P.dir!=='u')return null;")
r("const ARTPLACE={","""ART.dancer={t:'Little Dancer Aged Fourteen',a:'Edgar Degas',d:'1878-1881',m:'Wax, hair, fabric',g:'West Building Ground Floor, Gallery 3',n:'Degas dressed her in real fabric: a bodice, a skirt and linen slippers. Her wig is real human hair, tied with a ribbon.',img:shape(36,52,()=>{})};
const ARTPLACE={""")
g[0]+="""saveExists=!!loadSave();
if(document.fonts&&document.fonts.load)document.fonts.load('8px "Press Start 2P"').catch(()=>{});
// what the side-view half may ask of this half
TOP={art:ART,update,initAudio,setMute(m){muted=m;if(master)master.gain.value=m?0:.45},back:backFrom,save,
 draw(c){draw();c.fillStyle='#000';c.fillRect(0,0,256,224);c.drawImage(cv,0,12)},
 has:()=>!!(saveExists=!!loadSave()),stop(){cur=null},
 start(kind,easy){for(const k in held)held[k]=1;
  if(kind==='cont'){S=loadSave();if(!S)return false;if(S.inSide!=null){P=mkPlayer(0,0);room={mapId:S.map,key:S.room,entry:{x:S.px,y:S.py}};GAME.side(S.inSide,S);return true}startGame(false);return true}
  S=newSave(easy);
  if(kind.startsWith('demo')){const l=+kind[4],D=[{map:'wb0',room:'6,1',px:64,lv:3},{map:'wb1',room:'4,1',px:192,lv:1},{map:'eb',room:'2,0',px:200,lv:5},{map:'eb',room:'1,2',px:200,lv:4}][l],hp=(easy?12:8)+(l===1?0:l?4:2);
   Object.assign(S,{demo:1,map:D.map,room:D.room,px:D.px,py:78,maxHp:hp,hp,sel:'rope',it:{flashlight:1,rope:1},ck:[D.map,D.room,D.px/16,5],side:{lv:D.lv,atk:[1,1,2,2,3,4][D.lv],lif:1+(D.lv>2),exp:[0,0,300,800,1500,3500][D.lv],run:{},seen:l===1?0:1}});S.bk={wb0:1,wb1:1,eb:1};
   for(const k of['boss:wb0','hc:wb0','boss:wb1','hc:wb1','mall','clr:eb:1,2','door:wb1:4,1:e','door:wb1:5,1:w','door:eb:2,0:e','door:eb:3,0:w'])S.f[k]=1;
   startGame(false);P.dir='r';say(l===0?['BONUS START: You already have the Velvet Rope. Face the brass post and press A to cross the gap.','Then go around the post and out the east door. This run is not saved.']:['BONUS START: Go out the east door to begin. This run is not saved.']);return true}
  startGame(true);return true}};
window.__game={get S(){return S},get room(){return room},get P(){return P},get mode(){return mode},get fade(){return fade},held,give,enterRoom,get dialog(){return dialog},clearDialog(){dialog=null},get scroll(){return scroll},maps:MAPS,sideDoor2:(m,k,d)=>SIDE.findIndex((q,i)=>q.map===m&&q.room===k&&q.d!==undefined&&q.d===d&&!F('side'+i))};
"""
# --- side-view half hosts the page
h=[H];r=mk(h)
r("<title>After Hours: The Walkway</title>",'<title>After Hours: The Combined Quest</title>\n<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">')
h[0]=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="claude:search" content="A playable retro museum adventure in two views. Explore a gallery after closing from above, room by room, then walk through a doorway into a side-scrolling action stage and come back with a prize. Pixel art in a gilt frame on a midnight wall, with keyboard, touch and gamepad controls and automatic saving.">',h[0])
r("After Hours side-scrolling test level","After Hours game screen")
r("<script>\n{\n","<script>\nlet TOP=null;const GAME={};\n{\n")
r("#bA{right:0;top:4px}#bB{left:0;top:44px}","#bA{right:0;top:4px}#bB{left:0;top:44px}\n#bX{position:absolute;left:0;bottom:0;height:40px;padding:0 14px;border-radius:20px;background:#ffffff1c;border:1px solid #ffffff33;font:600 13px/38px system-ui,sans-serif;touch-action:none;visibility:hidden}\nbody.top #bX{visibility:visible}")
r('<div id="bS">Start</div>','<div id="bS">Start</div><div id="bX">Swap</div>')
r("['bS','start']]){","['bS','start'],['bX','swap']]){")
r("a:0,b:0,start:0}),held","a:0,b:0,start:0,swap:0}),held")
r("Enter:'start',KeyP","KeyC:'swap',KeyQ:'swap',ShiftLeft:'swap',ShiftRight:'swap',Enter:'start',KeyP")
r("if(B(9))padH.start=1}","if(B(9))padH.start=1;if(B(8)||B(3)||B(4)||B(5))padH.swap=1}")
i=re.search(r"const SK='([^']+)'",h[0]);assert i,'SK'
h[0]=h[0].replace(i.group(0),"const SK='afterHoursNGA.quest.v1'")
r("function audio(){","function audio(){if(TOP)TOP.initAudio();")
r("function setMute(m){muted=m;","function setMute(m){muted=m;TOP.setMute(m);")
r("if(document.hidden){if(mode==='play')mode='pause';","if(document.hidden){if(Q)keep();if(mode==='play')mode='pause';")
# menu
r("if(q)","if(q)",h[0].count("if(q)")) if "if(q)" in h[0] else None
r("sel%=4;if(hit('up')||hit('down')){sel=(sel+(hit('up')?3:1))%4;sfx('menu')}if(hit('a')||hit('start')||hit('b')){sfx('level');begin(sel)}return}",
  "{const M=menuT(),n=M.length;sel%=n;if(hit('up')||hit('down')){sel=(sel+(hit('up')?n-1:1))%n;sure=0;sfx('menu')}if(hit('a')||hit('start')||hit('b')){const k=M[sel][0];if(bon&&hit('b')){bon=0;sel=0;sfx('menu')}else if(k==='more'){bon=1;sel=0;sfx('menu')}else if(k==='doc'){easy=!easy;sfx('menu')}else if(k==='new'&&TOP.has()&&!sure){sure=1;sfx('menu')}else{sfx('level');sure=0;bon=0;track=null;mode='top';if(!TOP.start(k,easy))mode='title';else if(mode==='top')skin(1)}}}return}")
r("sel=clamp((y-154)/13|0,0,3);tap.start=1","const n=(y-154)/13|0,M=menuT();if(y>208&&bon)tap.b=1;else if(n<M.length){if(sel!==n)sure=0;sel=n;tap.start=1}")
r("['THE WALKWAY','THE ROTUNDA','THE ATRIUM','THE LIBRARY'].forEach((l,i)=>{const y=157+i*13;txt((i+1)+' '+l,130,y","menuT().map(m=>m[1]).forEach((l,i)=>{const y=157+i*13;txt(l,130,y")
r("isTouch?'TAP A STAGE':'UP/DOWN + SPACE'","bon?(isTouch?'  TAP: BACK':'     X: BACK'):isTouch?'TAP TO CHOOSE':'UP/DOWN + SPACE'")
r("y>152&&y<210","y>152")
r("isTouch?134:118,211","isTouch?126:118,211")
r("function begin(l){","""// ===== the overworld and the side view share one officer and one save =====
let Q=null,QL=0,easy=false,sure=0;// Q: the shared save while a stage is being played
const menuT=()=>bon?BON:[...(TOP.has()?[['cont','CONTINUE']]:[]),['new',sure?'SURE? GO AGAIN':'NEW GAME'],['doc','DOCENT: '+(easy?'ON':'OFF')],['more','BONUS STAGES']];
const BON=[['demo1','ROTUNDA'],['demo0','WALKWAY'],['demo3','LIBRARY'],['demo2','ATRIUM']];let bon=0;
const LEGT=$('legend').innerHTML;
function skin(top){document.body.classList.toggle('top',!!top);$('bA').innerHTML='A<small>'+(top?'item':'jump')+'</small>';$('bB').innerHTML='B<small>'+'baton'+'</small>';
 $('legend').innerHTML=top?'<b>Move</b> arrows / WASD &nbsp;·&nbsp; <b>Baton, talk, open</b> X &nbsp;·&nbsp; <b>Use item</b> Z or Space &nbsp;·&nbsp; <b>Swap item</b> C &nbsp;·&nbsp; <b>Pause and floor plan</b> Enter &nbsp;·&nbsp; <b>Mute</b> M':LEGT}
GAME.key=k=>keyH[k]||touH[k]||padH[k]||tap[k]?1:0;
GAME.title=()=>{bon=0;TOP.stop();skin(0);mode='title';sel=0;sure=0;track=null;tt=END;idle=0;for(const k in held)held[k]=1};
GAME.side=(l,s)=>{Q=s;QL=l;const a=s.side,r=a.run[l]||{};st=Object.assign(fresh(),r,{lv:a.lv,atk:a.atk,lif:a.lif,exp:a.exp,max:s.maxHp,hp:Math.max(1,Math.min(s.hp,s.maxHp))});st.done={...r.done};skin(0);for(const k in held)held[k]=1;dlg=null;finish=0;clearT=0;mode='play';fade={t:12};load(r.si||l*3,st.ck);if(!a.seen){a.seen=1;const J=isTouch?'A':'Z',B=isTouch?'B':'X';say('NOW YOU SEE THE BUILDING FROM THE SIDE! '+J+' JUMPS AND '+B+' SWINGS THE BATON.','SUITS OF ARMOR GUARD HIGH OR LOW. STAND TO STRIKE HIGH, CROUCH TO STRIKE LOW. STRIKE WHERE THE SHIELD IS NOT.','HOLD DOWN IN THE AIR TO STRIKE BELOW. PRESS UP TO TALK, READ, OR GO THROUGH A DOOR.')}};
// one officer grows stronger across four stages, so each stage keeps the punch it was tuned for
const punch=()=>Q?[1.3,2,2,2.2][QL]*(.85+.15*st.atk):st.atk;
// write progress back; doors opened, checkpoints and creatures cleared all stay done
function keep(){const a=Q.side;a.lv=st.lv;a.atk=st.atk;a.lif=st.lif;a.exp=st.exp;Q.maxHp=st.max;if(st.hp>0)Q.hp=st.hp;a.run[QL]={si,ck:st.ck,key:st.key,t:st.t,falls:st.falls,inkH:st.inkH,done:{...st.done}};TOP.save()}
function leave(won){keep();const s=Q,l=QL;Q=null;if(won)s.hp=s.maxHp;s.deaths+=won?st.falls:0;track=null;mode='top';skin(1);TOP.back(l,won)}
function begin(l){""")
r("function hang(R,g,k,cx,y)","""{const c=TOP.art.dancer.img.getContext('2d');rc(c,0,0,36,52,0);rc(c,0,40,36,12,16);c.drawImage(ART.dancer.img,4,4)}
// six more West Building works, shared with the top-down galleries and matched to the NES palette
for(const k of['breezing','copley','roses','boulevard','niagara','watering']){const a=TOP.art[k],w=a.img.width,h=a.img.height,[c,g]=mkc(w,h),src=a.img.getContext('2d').getImageData(0,0,w,h).data,pal=NES.map(q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)));
 for(let i=0;i<w*h;i++){let b=0,bd=1e9;const v=[0,1,2].map(j=>src[i*4+j]),m=(v[0]+v[1]+v[2])/3,u=v.map(x=>m+(x-m)*1.7);pal.forEach((q,n)=>{const d=(q[0]-u[0])**2+(q[1]-u[1])**2+(q[2]-u[2])**2;if(d<bd){bd=d;b=n}});rc(g,i%w,i/w|0,1,1,b)}
 ART[k]={w,h,img:c,say:[(a.t+'. '+a.a+', '+a.d+'. '+a.m+'.').toUpperCase(),a.n.toUpperCase(),'SOURCE: NATIONAL GALLERY OF ART OPEN DATA.']}}
function hang(R,g,k,cx,y)""")
r("if(x%5===3&&![8,18,33,48].includes(x))paint(g,X,48,(x/5|0))}","}")
r("hang(R,g,'oranges',800,44);","hang(R,g,'oranges',800,44);hang(R,g,'breezing',380,46);hang(R,g,'copley',456,46);hang(R,g,'roses',624,46);hang(R,g,'boulevard',704,46);hang(R,g,'niagara',912,46);hang(R,g,'watering',56,44);")
r("['bust',47],['blob',51]]","['bust',47],['blob',51],['art',23.25,0,'breezing'],['art',28,0,'copley'],['art',38.5,0,'roses'],['art',43.5,0,'boulevard'],['art',56.5,0,'niagara'],['art',3,0,'watering']]")
r("ban=150;music(sc.music)}","ban=150;music(sc.music);if(Q)keep()}")
r("if(ck){st.ck=ck;","if(ck){st.ck=ck;if(Q)keep();")
r("st.hp=st.max;mode='play';sfx('level')}","st.hp=st.max;mode='play';sfx('level');if(Q)keep()}")
r("if(P.inv||mode!=='play')return;st.hp-=d;","if(P.inv||mode!=='play')return;if(Q&&Q.docent)d=1;st.hp-=d;")
r("if(sel===2){mode='title';sel=0;track=null;tt=END;id","if(sel===2&&Q){leave(false);return}if(sel===2){mode='title';sel=0;track=null;tt=END;id")
r("'QUIT TO TITLE'],sel)","Q?'LEAVE FOR NOW':'QUIT TO TITLE'],sel)")
r("(hit('a')||hit('start')||hit('b'))){if(sc.lv<3){","(hit('a')||hit('start')||hit('b'))){if(Q){leave(true);return}if(sc.lv<3){")
r("['NEXT: THE ROTUNDA','NEXT: THE ATRIUM','NEXT: THE LIBRARY','END OF TEST STAGES'][sc.lv]","'BACK TO THE GALLERIES'")
h[0]=h[0].replace("damage(e,st.atk)","damage(e,punch())")
r("&&st.lv<4){lvPend=0;","&&st.lv<NEED.length-1){lvPend=0;")
r("NEED=[0,300,800,1500,9999]","NEED=[0,300,800,1500,3500,6000,9999]")
r("rc(ctx,52,4,154,14,15)","rc(ctx,48,4,164,14,15)");r("txt(bossE.nm,56,7,32)","txt(bossE.nm,52,7,32)");r("rc(ctx,102+i*5,7,4,8","rc(ctx,107+i*5,7,4,8")
# long life bars shrink to fit
r("rc(ctx,8,16,st.max*8+2,10,16);rc(ctx,9,17,st.max*8,8,15);for(let i=0;i<st.hp;i++)rc(ctx,10+i*8,18,6,6,22);","const pw=Math.min(8,120/st.max|0);rc(ctx,8,16,st.max*pw+2,10,16);rc(ctx,9,17,st.max*pw,8,15);for(let i=0;i<st.hp;i++)rc(ctx,10+i*pw,18,pw-2,6,22);")
r("function draw(){ctx.imageSmoothingEnabled=false;","function draw(){ctx.imageSmoothingEnabled=false;if(mode==='top')return TOP.draw(ctx);")
r("function tick(){update();","function tick(){if(mode==='top'){frame++;TOP.update();for(const k in tap)tap[k]=0;return}update();")
# ---- safe respawns in the side view: checkpoints on firm, still ground, and a moment of grace ----
r("arena:62,checks:[31,55]","arena:62,checks:[33,55]")
r("exit:[56,'Up the grand stair',5],checks:[30]","exit:[56,'Up the grand stair',5],checks:[27]")
r("r(113,10,6,1,'>');","r(113,10,6,1,'>');r(114,10,3,1,'#');")
r("function load(i,ck){si=i;sc=SC[i];st.ck=ck||0;","function load(i,ck){si=i;sc=SC[i];if(ck&&!(sc.checks||[]).includes(ck))ck=(sc.checks||[]).slice().sort((a,b)=>Math.abs(a-ck)-Math.abs(b-ck))[0]||0;st.ck=ck||0;")
# checkpoint 115 used to be read as column 15, near the start; only the balconies pack a row number into the hundreds
r("checks:[43,73,115]","checks:[43,73,114]")
r("if(ck&&!(sc.checks||[]).includes(ck))","if(i===1&&ck===115)ck=0;if(ck&&!(sc.checks||[]).includes(ck))")
r("function load(i,ck){","const ckX=c=>sc.ckY?c%100:c;\nfunction load(i,ck){")
r("const sx=ck%100||sc.start[0]","const sx=ckX(ck||0)||sc.start[0]")
r("P.x>c%100*16-(sc.step?32:0)&&P.x<c%100*16+40","P.x>ckX(c)*16-(sc.step?32:0)&&P.x<ckX(c)*16+40")
r("sy:sc.start[1]*16+8,vx:0,vy:0,f:1,g:false,atk:0,inv:0","sy:((sc.ckY||{})[ck]||sc.start[1])*16+8,vx:0,vy:0,f:1,g:false,atk:0,inv:ck?90:0")
r("if(c!=='-'&&sol(P.x-14,P.y+26)","if(c!=='-'&&(c!=='>'&&c!=='<'||sol(P.x+8+(c==='>'?70:-70),P.y+26))&&sol(P.x-14,P.y+26)")
# ---- touch controls drawn as solid pictures, so dark-mode browser add-ons cannot fade them away ----
r('<meta name="viewport"','<meta name="darkreader-lock">\n<meta name="color-scheme" content="dark">\n<meta name="viewport"')
r("border-radius:50%;background:#ffffff10;border:2px solid #ffffff22;touch-action:none}","touch-action:none}\n@media (max-width:349px) and (orientation:portrait){#dpad{width:130px;height:130px}}\n.pad canvas{position:absolute;inset:0;width:100%;height:100%;background:none;image-rendering:auto;pointer-events:none}")
h[0]=re.sub(r"#dpad i\{.*?\n#dpad i:nth.*?\n#dpad i:nth.*?\n#knob\{.*?\n","",h[0],count=1)
h[0]=re.sub(r"#bX\{position:absolute;.*?\}","#bX,#bS{position:absolute;bottom:0;width:76px;height:42px;touch-action:none}#bX{left:0;visibility:hidden}",h[0],count=1)
h[0]=re.sub(r"#bS\{position:absolute;right.*?\}","#bS{right:4px}",h[0],count=1)
r('<div id="dpad"><i></i><i></i><div id="knob"></div></div>','<div id="dpad" role="img" aria-label="Directional pad"></div>')
r('<div class="b" id="bB">B<small>baton</small></div><div class="b" id="bA">A<small>jump</small></div><div id="bS">Start</div><div id="bX">Swap</div>','<div class="b" id="bB" role="button" aria-label="B"></div><div class="b" id="bA" role="button" aria-label="A"></div><div id="bS" role="button" aria-label="Start"></div><div id="bX" role="button" aria-label="Swap item"></div>')
h[0]=re.sub(r"(\.b\{position:absolute;width:76px;height:76px;).*?\}\n\.b small\{.*?\}",r"\1touch-action:none}",h[0],count=1)
r("const dp=$('dpad'),knob=$('knob');let dpId=null;","""const dp=$('dpad');let dpId=null;
// The pad and buttons are pictures on small canvases. draw(g) works in the element's own CSS pixels, at 3x for sharp screens.
const face=(id,w,h)=>{const c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);g.textAlign='center';g.textBaseline='middle';$(id).append(c);return g};
const gPad=face('dpad',156,156),gBtn={bA:face('bA',76,76),bB:face('bB',76,76),bS:face('bS',76,42),bX:face('bX',76,42)},LBL={bA:['A','jump'],bB:['B','baton'],bS:['Start'],bX:['Swap']};
const path=(g,p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
function drawPad(){const g=gPad,cross=(o,c)=>path(g,[[54-o,14-o],[102+o,14-o],[102+o,54-o],[142+o,54-o],[142+o,102+o],[102+o,102+o],[102+o,142+o],[54-o,142+o],[54-o,102+o],[14-o,102+o],[14-o,54-o],[54-o,54-o]],c);
 g.clearRect(0,0,156,156);g.fillStyle='#8d96c4';g.beginPath();g.arc(78,78,77,0,7);g.fill();g.fillStyle='#2c3462';g.beginPath();g.arc(78,78,74,0,7);g.fill();cross(3,'#0d1024');cross(0,'#d5d9ec');
 g.save();g.translate(78,78);for(const d of['up','right','down','left']){const on=touH[d];if(on){g.fillStyle='#e3b04a';g.fillRect(-24,-64,48,40)}path(g,[[0,-56],[15,-36],[-15,-36]],on?'#0d1024':'#3a4478');g.rotate(Math.PI/2)}g.restore();g.fillStyle='#a9b0d0';g.beginPath();g.arc(78,78,11,0,7);g.fill()}
function drawBtn(id){const g=gBtn[id],on=$(id).classList.contains('down'),[a,b]=LBL[id];if(b){g.clearRect(0,0,76,76);for(const[r,c]of[[37.5,'#f0c0b8'],[35,on?'#e8606a':'#b8323a']]){g.fillStyle=c;g.beginPath();g.arc(38,38,r,0,7);g.fill()}g.fillStyle='#fff';g.font='700 23px ui-monospace,monospace';g.fillText(a,38,30);g.font='600 12px system-ui,sans-serif';g.fillText(b,38,51)}
 else{g.clearRect(0,0,76,42);const pill=(o,c)=>{g.fillStyle=c;g.beginPath();g.arc(21,21,20-o,Math.PI/2,Math.PI*1.5);g.arc(55,21,20-o,-Math.PI/2,Math.PI/2);g.fill()};pill(0,'#8d96c4');pill(2,on?'#6a75b0':'#2c3462');g.fillStyle='#fff';g.font='600 14px system-ui,sans-serif';g.fillText(a,38,21.5)}}""")
r("const m=Math.min(d,40)/(d||1);knob.style.transform=`translate(${x*m}px,${y*m}px)`}","drawPad()}")
r("touH.up=touH.down=touH.left=touH.right=0;knob.style.transform=''})","touH.up=touH.down=touH.left=touH.right=0;drawPad()})")
r("el.classList.add('down');e.preventDefault()","el.classList.add('down');drawBtn(id);e.preventDefault()")
r("touH[k]=0;el.classList.remove('down')})}","touH[k]=0;el.classList.remove('down');drawBtn(id)});drawBtn(id)}drawPad();")
h[0]=re.sub(r"\$\('bA'\)\.innerHTML=.*?;\$\('bB'\)\.innerHTML=.*?;","LBL.bA[1]=top?'item':'jump';drawBtn('bA');",h[0],count=1)
# ---- sound on iPhones: one audio context, started by a finished tap, that plays with the ring switch on silent ----
h[0]=re.sub(r"function audio\(\)\{if\(TOP\).*?mast\.connect\(AC\.destination\);",lambda m:"""let stuck=0,hum=null;
// iOS treats web audio like a ringtone, silenced by the ring switch, unless the page asks for media playback (Safari 17 and later).
// Older versions need a silent looping media element instead. While muted, neither is used, so the player's own music keeps going.
function route(){const on=!muted&&!document.hidden,q=navigator.audioSession;if(q){try{q.type=on?'playback':'auto'}catch(e){}return}
 if(!/iP(hone|ad|od)/.test(navigator.userAgent)&&!(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))return;
 if(!hum){const n=4410,b=new Uint8Array(44+n),v=new DataView(b.buffer),t=(o,x)=>{for(let i=0;i<x.length;i++)b[o+i]=x.charCodeAt(i)};t(0,'RIFF');v.setUint32(4,36+n,true);t(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,44100,true);v.setUint32(28,44100,true);v.setUint16(32,1,true);v.setUint16(34,8,true);t(36,'data');v.setUint32(40,n,true);b.fill(128,44);
  hum=document.createElement('audio');hum.loop=true;hum.setAttribute('playsinline','');hum.setAttribute('x-webkit-airplay','deny');let z='';for(const c of b)z+=String.fromCharCode(c);hum.src='data:audio/wav;base64,'+btoa(z)}
 if(on){const p=hum.play();if(p)p.catch(()=>{})}else hum.pause()}
function audio(){if(document.hidden)return;route();
 if(AC){if(AC.state==='running'){stuck=0;return}const now=performance.now();if(!stuck)stuck=now;if(now-stuck<1500){const p=AC.resume();if(p)p.catch(()=>{});return}
  try{AC.close()}catch(e){}AC=null;stuck=0} // still silent after a while: start over with a new context
 try{AC=new(window.AudioContext||window.webkitAudioContext)();AC.onstatechange=()=>{if(AC&&AC.state==='running')stuck=0;drawSnd()};if(AC.state!=='running'){const p=AC.resume();if(p)p.catch(()=>{})}const s0=AC.createBufferSource();s0.buffer=AC.createBuffer(1,1,22050);s0.connect(AC.destination);s0.start(0);TOP.initAudio(AC);mast=AC.createGain();mast.gain.value=muted?0:.5;mast.connect(AC.destination);""",h[0],count=1,flags=re.S)
r("muted=m;TOP.setMute(m);if(mast)","muted=m;route();if($('snd'))drawSnd();TOP.setMute(m);if(mast)")
r("if(AC)AC.suspend()}else if(AC)AC.resume()});","route();if(AC)AC.suspend()}else{route();if(AC){const p=AC.resume();if(p)p.catch(()=>{})}}});\n// Only a finished tap, click or key counts as permission to play sound; a finger going down or sliding does not.\nfor(const t of['touchend','pointerup','click'])addEventListener(t,audio,true);")
r("dp.addEventListener('pointerdown',e=>{audio();","dp.addEventListener('pointerdown',e=>{")
r("el.addEventListener('pointerdown',e=>{audio();","el.addEventListener('pointerdown',e=>{")
r("addEventListener('touchend',audio);cv.addEventListener('pointerdown',e=>{audio();","""const gSnd=face('snd',44,44);
function drawSnd(){const g=gSnd;g.clearRect(0,0,44,44);for(const[q,c]of[[21,'#8d96c4'],[19,'#2c3462']]){g.fillStyle=c;g.beginPath();g.arc(22,22,q,0,7);g.fill()}path(g,[[11,18],[16,18],[22,12],[22,32],[16,26],[11,26]],'#fff');g.strokeStyle=muted?'#ff8a80':'#fff';g.lineWidth=2.5;g.lineCap='round';g.beginPath();if(muted){g.moveTo(27,18);g.lineTo(34,26);g.moveTo(34,18);g.lineTo(27,26)}else if(AC&&AC.state==='running'){g.arc(22,22,6,-.8,.8);g.moveTo(22+11*Math.cos(.8),22-11*Math.sin(.8));g.arc(22,22,11,-.8,.8)}g.stroke();$('snd').setAttribute('aria-label',muted?'Sound is off':AC&&AC.state==='running'?'Sound is on':'Start sound');$('snd').setAttribute('aria-pressed',!muted)}
drawSnd();// Pressed before sound has started, the button starts it instead of muting.
let live=false;$('snd').addEventListener('pointerdown',()=>{live=!!AC&&AC.state==='running'});$('snd').addEventListener('click',()=>{setMute(live&&!muted);if(!muted)setTimeout(()=>{drawSnd();sfx('get')},120)});
// iPhones send a click only to elements that listen for one, and a click is the surest permission to play sound.
for(const id of['dpad','bA','bB','bS','bX','g'])$(id).addEventListener('click',()=>{});

cv.addEventListener('pointerdown',e=>{""")
r("body.touch .pad{display:block}","body.touch .pad{display:block}\n#snd{display:none;position:fixed;top:calc(6px + env(safe-area-inset-top));right:calc(6px + env(safe-area-inset-right));width:44px;height:44px;touch-action:manipulation;z-index:2}\n#snd canvas{width:100%;height:100%;background:none;image-rendering:auto;pointer-events:none}\nbody.touch #snd{display:block}")
r('<div id="app">','<div id="snd" role="button"></div>\n<div id="app">')
r("function boot(d){if(d&&d.st){st=d.st;load(d.si,st.ck);mode='pause'}","function boot(){")
h[0]=re.sub(r"if\(hot&&hot\.snapshot\).*?:\{\}\);","",h[0],count=1)
i=h[0].index("<script>\nlet TOP=null;const GAME={};\n")+len("<script>\nlet TOP=null;const GAME={};\n")
h[0]=h[0][:i]+"// ########## the top-down game ##########\n{"+g[0]+"}\n// ########## the side view, which also runs the page ##########\n"+h[0][i:]
import sys;sys.path.insert(0,HERE);import fights;h[0]=fights.apply(h[0])
# One thing answers Up at a time: a doorway first, then whatever is nearest. The prompt and the button both ask upAt().
r("function act(){for(const e of E)if(Math.abs(e.x+e.w/2-P.x-8)<18&&Math.abs(e.y+e.h-P.y-24)<10){","""function upAt(){if(!P||!P.g)return null;if(sc.exit&&Math.abs(P.x-sc.exit[0]*16-8)<16&&(!sc.exit[2]||Math.abs(P.y+24-sc.exit[2]*16)<4))return{t:'door',x:sc.exit[0]*16+16};
 let b=null,d=18;for(const e of E)if((e.t==='sign'||e.t==='art'||e.t==='docent'||e.t==='stranger')&&Math.abs(e.y+e.h-P.y-24)<10){const q=Math.abs(e.x+e.w/2-P.x-8);if(q<d){d=q;b=e}}return b}
function act(){const e=upAt();if(!e)return false;{if(e.t==='door'){fade={t:0,to:si+1};sfx('door');return true}""")
r("\n if(sc.exit&&Math.abs(P.x-sc.exit[0]*16-8)<16&&(!sc.exit[2]||Math.abs(P.y+24-sc.exit[2]*16)<4)){fade={t:0,to:si+1};sfx('door');return true}return false}","return false}")
i=h[0].index(" if(sc.exit&&P.g&&Math.abs(P.x-sc.exit[0]*16-8)<16");j=h[0].index("txt(s,x+4,y+2-camy,40)}",i)+len("txt(s,x+4,y+2-camy,40)}")
h[0]=h[0][:i]+""" {const e=!dlg&&!fade&&upAt();if(e&&e.t==='door'){const x=clamp(e.x-cam-40,2,W-82)|0;rc(ctx,x,P.y-camy-38,80,14,15);txt('UP:ENTER',x+8,P.y-camy-35,40)}
 else if(e){const s=e.t==='sign'?'UP:READ':e.t==='art'?'UP:LOOK':'UP:TALK',x=clamp(e.x-cam-24,2,W-66);y=e.t==='art'?e.y+30:e.y-18;rc(ctx,x|0,y-camy,64,12,15);txt(s,x+4,y+2-camy,40)}}""".replace("W-66);y=","W-66),y=")+h[0][j:]
r("window.__side={","window.__side={pick:()=>upAt(),")
# Docents: bare head and a royal blue cloak with gold trim, in both views.
r("DOC=guard({k:11,n:43,s:55,H:43,K:11,B:11,P:43,Q:11,R:11});","""DOC={stand:edge(spr(['................','.....hhhhh......','....hhhhhhh.....','....hhhhhhhh....','....hhhsssss....','....hhssssss....','....hhsskssk....','....hsssssss....','.....ssssss.....','.....yyyyy......','....nnnynnnn....','...nnnnynnnnn...','...nNnnnynnNn...','..nnNnnnynnNnn..','..nnNnnnynnNnn..','..nnNnnnynnNnn..','..nNnnnnynnnNn..','..nNnnnnynnnNn..','.nnNnnnnynnnNnn.','.nnNnnnnynnnNnn.','.nnNnnnnynnnNnn.','.nyyyyyyyyyyyyn.','....kk...kk.....','....kkk..kkk....'],{h:7,s:55,k:15,n:18,N:34,y:40}),0)};""")
r(" docent:guardSet({n:'#1f6f6a',N:'#3aa39a',y:'#efe9da',g:'#3b3b46'}),","""
 docent:(()=>{const hd=['................','.....kkkkkk.....','....khhhhhhk....','....khhhhhhk....'],pal={n:'#2a52e0',N:'#6d8dff',y:'#ffd54a',h:'#5a3a22'},ft=['....kbbkkbbk....'],
  body=['...kkyyyyyykk...','..knnnnyynnnnk..','.knnNnnyynnNnnk.','.knnNnnyynnNnnk.','.knNnnnyynnnNnk.','.kyyyyyyyyyyyyk.','..kkkkkkkkkkkk..'],
  back=['...kknnnnnnkk...','..knnnnnnnnnnk..','.knnNnnnnnnNnnk.','.knnNnnnnnnNnnk.','.knNnnNnnNnnNnk.','.kyyyyyyyyyyyyk.','..kkkkkkkkkkkk..'],
  f=[...hd,'....khsssshk....','....kssssssk....','....kskssksk....','....kssssssk....',...body,...ft],u=[...hd,'....khhhhhhk....','....khhhhhhk....','....khhhhhhk....','....kshhhhsk....',...back,...ft],
  s=[...hd,'....khhsssssk...','....khssskssk...','....khsssssk....','.....kssssk.....','....kkyyyykk....','...knnnnnyynk...','...knnNnnnyyk...','..knnnNnnnyyk...','..knnNnnnnyyk...','..kyyyyyyyyyk...','...kkkkkkkkk....','.....kbbkbbk....'],
  p=[0,1];return{d:p.map(()=>mk(f,pal)),u:p.map(()=>mk(u,pal)),r:p.map(()=>mk(s,pal)),l:p.map(()=>mk(s,pal,true))}})(),""")
# --- top-down: creatures never start or stay inside something solid
r("{name:'Concourse Exhibitions',doors:{w:'o',n:'o',e:'o'},shutter:true,e:[['knight',3,2],['knight',10,6],['blob',4,6],['blob',9,2]]","{name:'Concourse Exhibitions',doors:{w:'o',n:'o',e:'o'},shutter:true,e:[['knight',5,1],['knight',8,7],['blob',5,7],['blob',8,1]]")
r("function spawnBoss(b){","""// Floor the guard can walk to from here, and a way out for any walker that is inside a pedestal, wall, water, pit or crate.
function reach(){const s=new Set,q=[[Math.floor((P.x+8)/16),Math.floor((P.y+11)/16)]];while(q.length){const[x,y]=q.pop(),k=x+','+y;if(s.has(k)||x<1||y<1||x>14||y>9)continue;const c=tile(x,y);if(s.size&&(SOLID.has(c)||c==='P'||room.crates.some(b=>Math.abs(b.x-x*16)<12&&Math.abs(b.y-y*16)<12)))continue;s.add(k);q.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}return s}
const walker=e=>!EN[e.t].fly&&e.t!=='dragon',inside=e=>blocked(e.x+e.box[0],e.y+e.box[1],e.box[2],e.box[3],'walk',e);
function settle(e){if(!walker(e)||!inside(e))return;const R=reach(),x0=e.x,y0=e.y,b=e.box;let best=null;
 for(const far of[56,24,0]){for(let y=16;y<=160-e.h;y+=8)for(let x=16;x<=240-e.w;x+=8){if(blocked(x+b[0],y+b[1],b[2],b[3],'walk',e)||!R.has(Math.floor((x+e.w/2)/16)+','+Math.floor((y+b[1]+b[3]/2)/16)))continue;
   if(Math.hypot(x+e.w/2-P.x-8,y+e.h/2-P.y-8)<far||room.ents.some(o=>o!==e&&ov([x+b[0],y+b[1],b[2],b[3]],boxOf(o))))continue;const d=Math.hypot(x-x0,y-y0);if(!best||d<best[0])best=[d,x,y]}if(best)break}
 if(best){e.x=best[1];e.y=best[2];e.kbt=0;e.sk=0}}
function spawnBoss(b){""")
r("P.warpLock=true;clearSpot();","P.warpLock=true;clearSpot();room.ents.forEach(settle);")
r("function updEnemy(e){const d=EN[e.t];","function updEnemy(e){const d=EN[e.t];if(walker(e)){if(!inside(e))e.sk=0;else if((e.sk=(e.sk||0)+1)>40)settle(e)}")
# --- side view: after a fall, a defeat or a checkpoint, everything waits for the first press; safe spots are still ground away from pits
r("r(9,10,16,1,'>');pit(25,26);","r(9,10,11,1,'>');pit(25,26);")
r("r(105,10,8,1,'<');r(113,10,6,1,'>');r(114,10,3,1,'#');pit(119,120);","r(107,10,6,1,'<');pit(119,120);")
r("checks:[43,73,114]","checks:[41,72,114]")
r("['knight',41]","['knight',38]")
r("['spark',109],['spark',116],['knight',122],","['spark',110],['knight',127],")
r("checks:[33,55]","checks:[36,55]")
r("['leaf',38,8],['knight',35],['knight',52],","['leaf',38,8],['knight',41],['knight',53],")
r("c!=='-'&&(c!=='>'&&c!=='<'||sol(P.x+8+(c==='>'?70:-70),P.y+26))&&sol(P.x-14,P.y+26)&&sol(P.x+30,P.y+26)&&frame%10===0&&!P.on&&!E.some(e=>HP[e.t]&&Math.abs(e.x-P.x)<40)","c==='#'&&!P.on&&!P.hold&&stillAt(P.x+8,P.y+26)&&!E.some(e=>(HP[e.t]||e.t==='spark')&&Math.abs(e.x-P.x)<40)")
r("function act(){","""// Still ground: no belt underfoot and 2.75 squares from any pit, or the middle of a small island.
function stillAt(x,y){for(const d of[-14,0,14])if(tl(x+d,y)!=='#')return false;const gap=s=>{for(let d=0;d<=44;d+=2)if(!sol(x+s*d,y))return d;return 99},l=gap(-1),r=gap(1);return l>44&&r>44||l>22&&r>22&&Math.abs(l-r)<9}
// Waiting after a return: creatures, shots, belts and platforms hold still until a new press, or until a held button has lasted a second.
function rest(){P.hold=1;shots=[];for(const e of E){if(e.t==='knight'){e.st='';e.tm=70;if(Math.abs(e.x-P.x)<56&&e.x0!==undefined&&Math.abs(e.x0-P.x)>=56)e.x=e.x0}}}
function resting(){if(!P.hold)return false;P.hold++;const K=['up','down','left','right','a','b'];if(P.hold>20&&K.some(k=>hit(k))||P.hold>60&&K.some(k=>held[k])){P.hold=0;P.inv=Math.max(P.inv,90);return false}
 const k={...held};for(const q in held)held[q]=0;const i=P.inv,x=P.x;player();P.x=x;P.inv=i;Object.assign(held,k);
 const tc=clamp(P.x-112,0,sc.w*16-W);cam+=clamp(tc-cam,-8,8);camy+=clamp(clamp(P.y-100,0,sc.h*16-H)-camy,-8,8);return true}
function act(){""")
r(" player();if(mode!=='play')return;for(const e of E.slice())if("," if(resting())return;player();if(P.over=!P.g&&!P.rope&&tl(P.x+8,sc.h*16-4)==='.')P.calm=70;else if(P.g&&P.calm)P.calm--;if(mode!=='play')return;for(const e of E.slice())if(!(P.calm&&e.t==='knight'&&!e.inv&&e.st!=='thrust'&&(e.st='',e.tm=Math.max(e.tm,30),e.mv=0,1))&&(")
r("(Math.abs(e.x-cam-120)<200&&Math.abs(e.y-P.y)<130))enemy(e);","(Math.abs(e.x-cam-120)<200&&Math.abs(e.y-P.y)<130)))enemy(e);")
r("P.x=P.safe;P.y=P.sy;P.vx=P.vy=0;P.inv=90;P.kb=0;P.g=true}","P.x=P.safe;P.y=P.sy;P.vx=P.vy=0;P.inv=90;P.kb=0;P.atk=0;P.g=true;P.calm=0;rest();return}")
r("ban=150;music(sc.music);if(Q)keep()}","ban=150;for(const e of E)e.x0=e.x;if(ck||mode==='play'&&st.falls)rest();music(sc.music);if(Q)keep()}")
r(" {const e=!dlg&&!fade&&upAt();"," if(P.hold&&!dlg&&mode==='play'){const x=clamp(P.x+8-cam-28,2,W-58)|0;rc(ctx,x,P.y-camy-20,56,12,15);txt('READY?',x+4,P.y-camy-18,40)}\n {const e=!P.hold&&!dlg&&!fade&&upAt();")
r("window.__side={","window.__side={checks:i=>[0,...(SC[i].checks||[])],")
# The version number is always on screen. On the website, the page also looks for a newer version.txt and offers it, or takes it by itself on the title screen.
VER=open(os.path.join(HERE,'version.txt')).read().strip()
r('<div id="snd" role="button"></div>','<div id="snd" role="button"></div>\n<div id="ver" role="button"></div>')
r("#snd{display:none;","#ver{position:fixed;top:calc(6px + env(safe-area-inset-top));left:calc(10px + env(safe-area-inset-left));font:600 11px/20px system-ui,sans-serif;color:#7f89b8;z-index:2;touch-action:manipulation}\n#ver.new{font-size:14px;line-height:36px;padding:0 14px;border-radius:18px;background:#e3b04a;color:#0d1024;cursor:pointer}\n#snd{display:none;")
r("\nfunction boot(){","""
const VER='"""+VER+"""',vEl=$('ver');vEl.textContent='Version '+VER;let newer='';
function takeNew(){if(!newer)return;try{if(Q)keep();else if(mode==='top')TOP.save()}catch(e){}location.replace(location.pathname+'?v='+encodeURIComponent(newer))}
async function lookNew(){if(!/\\\\.github\\\\.io$/.test(location.hostname)||newer)return;try{const q=await fetch('version.txt?t='+Date.now(),{cache:'no-store'});if(!q.ok)return;const n=(await q.text()).trim();if(!/^\\\\d+$/.test(n)||+n<=+VER)return;
 newer=n;vEl.textContent='New version: tap to update';vEl.classList.add('new');if(mode==='title'&&!location.search.includes('v='+n))takeNew()}catch(e){}}
vEl.addEventListener('click',takeNew);lookNew();setInterval(()=>{if(!document.hidden)lookNew()},120000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)lookNew()});addEventListener('pageshow',e=>{if(e.persisted)lookNew()});
function boot(){""".replace('\\\\','\\'))
# --- no accidental zoom. Safari ignores user-scalable=no, so every element refuses the gestures and the page cancels what still gets through.
h[0]=h[0].replace("touch-action:manipulation","touch-action:none")
r("*{box-sizing:border-box;min-width:0}","*{box-sizing:border-box;min-width:0;touch-action:none}\nhtml.zoomed,html.zoomed body,html.zoomed #app,html.zoomed #row,html.zoomed #frame,html.zoomed #g{touch-action:pan-x pan-y pinch-zoom}\n#unzoom{display:none;position:fixed;left:0;top:0;z-index:9;transform-origin:0 0;padding:14px 20px;border-radius:26px;background:#e3b04a;color:#0d1024;font:700 17px/22px system-ui,sans-serif;white-space:nowrap;box-shadow:0 0 0 3px #0d1024}\nhtml.zoomed.stay #unzoom{display:block}")
r('<div id="ver" role="button"></div>','<div id="ver" role="button"></div>\n<div id="unzoom" role="button">Zoomed in: tap to fix</div>')
r("\nfunction boot(){","""
// ===== zoom =====
const root=document.documentElement,VV=window.visualViewport,big=()=>!!VV&&VV.scale>1.04,own=t=>t&&t.closest&&t.closest('.pad,#snd,#ver,#unzoom');
for(const t of['gesturestart','gesturechange','gestureend'])document.addEventListener(t,e=>{if(isTouch&&(!big()||own(e.target)))e.preventDefault()},{passive:false});
document.addEventListener('touchmove',e=>{if(e.cancelable&&(!big()||own(e.target)))e.preventDefault()},{passive:false});
// The second of two quick taps near each other would zoom. The buttons act on the finger going down, so nothing is lost by cancelling it.
let tapT=0,tapX=0,tapY=0;document.addEventListener('touchend',e=>{const q=e.changedTouches[0],n=performance.now(),two=n-tapT<400&&Math.hypot(q.clientX-tapX,q.clientY-tapY)<60;tapT=n;tapX=q.clientX;tapY=q.clientY;if(two&&e.cancelable&&!(e.target.closest&&e.target.closest('#snd,#ver,#unzoom')))e.preventDefault()},{passive:false});
document.addEventListener('dblclick',e=>e.preventDefault());
// If the page is zoomed anyway: put it back quietly, and if that does not work, show a button where it can be seen.
const vMeta=document.querySelector('meta[name=viewport]'),vNorm=vMeta.content;let zT=0;
function unzoom(){vMeta.content='width=device-width,initial-scale=1.0001,minimum-scale=1,maximum-scale=1,user-scalable=no';setTimeout(()=>{vMeta.content=vNorm},60)}
function zoomed(){const z=isTouch&&big();root.classList.toggle('zoomed',z);if(!z){clearTimeout(zT);zT=0;root.classList.remove('stay');return}
 const u=$('unzoom');u.style.transform='translate('+(VV.offsetLeft+12/VV.scale)+'px,'+(VV.offsetTop+12/VV.scale)+'px) scale('+1/VV.scale+')';
 if(!zT)zT=setTimeout(()=>{unzoom();zT=setTimeout(()=>{if(big())root.classList.add('stay');else zT=0},500)},300)}
if(VV){VV.addEventListener('resize',zoomed);VV.addEventListener('scroll',zoomed);zoomed()}
// Last resort: save and open the page afresh, which starts at normal size.
$('unzoom').addEventListener('click',()=>{unzoom();setTimeout(()=>{if(!big())return;try{if(Q)keep();else if(mode==='top')TOP.save()}catch(e){}location.replace(location.pathname+'?z='+Date.now()%1e6)},350)});
function boot(){""")
out=h[0].replace('@@FONT@@',src('font.txt').read());open(os.path.join(HERE,'index.html'),'w',encoding='utf-8').write(out)
print('Wrote index.html,',len(out.encode()),'bytes')
