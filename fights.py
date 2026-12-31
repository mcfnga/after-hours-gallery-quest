"""Easier suits of armor and swan. apply(html) returns the changed page; called at the end of build.py."""
def apply(s):
    def r(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
    # --- health: side-view knight, armor boss, swan
    r("knight:4,boss:18,swan:20,drag:18}","knight:2.5,boss:9,swan:14,drag:18}")
    # --- knight: shields move slowly and do not copy the player, long warning, then a long rest with the shield down
    r("if(e.st==='wind'){if(e.tm<=0){e.st='thrust';e.tm=12;sfx('swing')}return}","if(e.st==='tired'){e.sh=null;e.mv=0;if(e.tm<=0){e.st='';e.sh=Math.random()<.5?'hi':'lo';e.tm=70+ri(40)}return}\n if(e.st==='wind'){if(e.tm<=0){e.st='thrust';e.tm=12;sfx('swing')}return}")
    r("if(ov(pbox(),s))hurt(2,e.x+8);if(e.tm<=0){e.st='';e.tm=45+ri(30)}return}","if(ov(pbox(),s))hurt(1,e.x+8);if(e.tm<=0){e.st='tired';e.tm=80}return}")
    r("%46===0)e.sh=Math.random()<.55?(P.cr?'lo':'hi'):(e.sh==='hi'?'lo':'hi');","%110===0)e.sh=e.sh==='hi'?'lo':'hi';")
    r("{e.st='wind';e.tm=22;","{e.st='wind';e.tm=48;")
    # --- armor boss
    r("function boss(e,dx,ad){const rage=e.hp<=5,","function boss(e,dx,ad){const rage=e.hp<=2.5,")
    r("if(frame%44===0)e.sh=Math.random()<.6?(P.cr?'lo':'hi'):(e.sh==='hi'?'lo':'hi');e.mv=ad>34?e.f*(rage?.75:.5):0","if(frame%110===0)e.sh=e.sh==='hi'?'lo':'hi';e.mv=ad>34?e.f*(rage?.55:.45):0")
    r("if(Math.random()<.35){e.st='crouch';e.tm=24}else{e.st='aim';e.tm=rage?26:36;","if(Math.random()<.25){e.st='crouch';e.tm=46}else{e.st='aim';e.tm=rage?48:58;")
    r("e.x+=e.f*(rage?3.2:2.7);wall()","e.x+=e.f*(rage?2.5:2.2);wall()")
    r("if(ov(pbox(),s))hurt(2,e.x+16);if(e.tm<=0){e.st='rest';e.tm=rage?44:60;e.sh=null}","if(ov(pbox(),s))hurt(1,e.x+16);if(e.tm<=0){e.st='rest';e.tm=rage?105:120;e.sh=null}")
    r("e.st='rest';e.sh=null;e.tm=rage?34:46;sfx('thud')","e.st='rest';e.sh=null;e.tm=rage?95:110;sfx('thud')")
    r("return e.st==='rest'?1:2}","return e.st==='rest'?0:1}")
    # --- swan
    r("const rage=e.hp<=8,a0=sc.arena*16,to=e.al==='hi'?0:1;","const rage=e.hp<=4,a0=sc.arena*16,to=e.st==='rest'?.5:e.al==='hi'?0:1;")
    r("if(frame%58===0)e.al=","if(frame%120===0)e.al=")
    r("e.f*(rage?.7:.45):ad<42","e.f*(rage?.55:.45):ad<42")
    r("if(Math.random()<.4){e.st='crouch';e.tm=26;sfx('roar')}else{e.st='aim';e.tm=rage?22:32;","if(Math.random()<.25){e.st='crouch';e.tm=46;sfx('roar')}else{e.st='aim';e.tm=rage?48:58;")
    r("e.st='rest';e.tm=rage?30:46}return 2;","e.st='rest';e.tm=rage?105:120}return 1;")
    r("case'rest':if(e.tm<=0){e.st='walk';e.tm=70+ri(50)}return 1;","case'rest':if(e.tm<=0){e.st='walk';e.tm=80+ri(50)}return 0;")
    r("if(e.tm%16===0)shots.push({x:clamp(P.x+8+(e.tm%32?26:-26)","if(e.tm%25===24)shots.push({x:clamp(P.x+8+(e.tm%50>25?30:-30)")
    r("e.st='rest';e.tm=rage?44:60;e.al=","e.st='rest';e.tm=rage?105:120;e.al=")
    # --- a heart drops when either boss is half beaten
    r("function damage(e,n){e.hp-=n;","function damage(e,n){if((e.t==='boss'||e.t==='swan')&&e.hp>HP[e.t]/2&&e.hp-n<=HP[e.t]/2)E.push({t:'heart',x:clamp(P.x-P.f*30,sc.arena*16+8,sc.arena*16+236),y:149,w:8,h:8,vx:0,vy:0});e.hp-=n;")
    # --- words over the fighter: how to dodge, how to strike, and when
    r(" for(const e of E)drawE(e);if(rt&&rt.dr",""" {const e=bossE&&(bossE.t==='boss'||bossE.t==='swan')?bossE:E.filter(q=>q.t==='knight'&&Math.abs(q.x-P.x)<76&&Math.abs(q.y-P.y)<30).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];
  if(e&&!dlg&&mode==='play'){const sw=e.t==='swan',h=sw?head(e):null,X=clamp(sw?h[0]+6:e.x+e.w/2,cam+44,cam+212),Y=Math.max(camy+34,sw?h[1]-14:e.y-8);
   if(e.st==='wind'||e.st==='aim')sign(X,Y,e.al==='hi'?'DUCK!':'JUMP!',38);else if(e.st==='crouch'||e.st==='rise'||e.st==='hang')sign(X,Y,'MOVE AWAY!',38);
   else if(e.st==='tired'||e.st==='rest')sign(X,Y,sw?'HIT THE HEAD!':'HIT NOW!',56);
   else if(sw&&e.st==='walk'||e.sh&&(e.st==='walk'||!e.st))sign(X,Y,(sw?e.al==='lo':e.sh==='hi')?'DUCK + HIT':'STAND + HIT',40)}}
 for(const e of E)drawE(e);if(rt&&rt.dr""")
    r("if(e.st==='rest')txt('Z',h[0]-cam,h[1]-12,32);break}","break}")
    r("   if(e.st==='rest')txt('Z',x-cam+14+((frame>>4)%2)*2,y-10,32);break}}}","   break}}}")
    r("}else{const sx=f?x+12:x-1,sy=y+(hi?6:15);","}else if(e.sh){const sx=f?x+12:x-1,sy=y+(hi?6:15);")
    # --- top-down knights
    r("knight:{hp:3,box:[3,2,10,13],dmg:2}" if "knight:{hp:3,box:[3,2,10,13],dmg:2}" in s else "knight:{hp:3,box:[3,2,10,13],dmg:1}","knight:{hp:2,box:[3,2,10,13],dmg:1}")
    r("if(moveE(e,dx*.55,dy*.55,'walk',e.box))","if(moveE(e,dx*.4,dy*.4,'walk',e.box))")
    r("e.kbt=e.t==='forge'?16:8}" if "e.kbt=e.t==='forge'?16:8}" in s else "e.kby=dy*2.6;e.kbt=8}",("e.kbt=e.t==='forge'?16:8" if "e.kbt=e.t==='forge'?16:8}" in s else "e.kby=dy*2.6;e.kbt=8")+";if(e.t==='knight')e.stun=45}")
    return s
