// ================= shaped rooms: the round Rotunda and the octagonal gallery =================
// floors and walls follow the true shape, pixel by pixel; tiles marked z are ones the shape makes impassable
const COLS=[];for(const a of[30,57])for(const sx of[-1,1])for(const sy of[-1,1])COLS.push([Math.round(128+sx*60*Math.cos(a*Math.PI/180)),Math.round(89+sy*58*Math.sin(a*Math.PI/180))]);
COLS.sort((a,b)=>a[1]-b[1]);
function inShape(x,y,D=room.D){if(x<0||y<0||x>255||y>175)return true;for(const d in D.doors)for(const[a,b]of DOORPOS[d])if(x>=a*16&&x<a*16+16&&y>=b*16&&y<b*16+16)return true;if(x<16||x>=240||y<16||y>=160)return false;
 if(D.shape==='round'){if((x+.5-128)**2+(y+.5-88)**2<=71*71)return true;return y>=77&&y<100||x>=112&&x<144&&y>88}
 const c=48;return x>=32&&x<224&&(x-32)+(y-16)>=c&&(223-x)+(y-16)>=c&&(x-32)+(159-y)>=c&&(223-x)+(159-y)>=c}
function shut(x,y,D=room.D){if(!D.shape)return false;if(!inShape(x,y,D))return true;if(D.shape!=='round')return false;return(x+.5-128)**2+(y+.5-88)**2<=21*21||COLS.some(([a,b])=>x>=a-6&&x<a+6&&y>=b-7&&y<b+4)}
function shapeTiles(rows,D){if(!D.shape)return;for(let ty=1;ty<10;ty++)for(let tx=1;tx<15;tx++)if(rows[ty][tx]==='.'){let s=0;for(const X of[2,8,13])for(const Y of[3,8,14])if(shut(tx*16+X,ty*16+Y,D))s=1;if(s)rows[ty][tx]='z'}}
function drawShape(g){const D=room.D,S1=west();if(!D.shape||!S1)return;const F0=[];for(let y=0;y<176;y++){F0.push([]);for(let x=0;x<256;x++)F0[y].push(inShape(x,y,D))}
 const I=(x,y)=>y>=0&&y<176&&x>=0&&x<256&&F0[y][x],q=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1)},W0=S1.w||'#cbbd9f',door=(x,y)=>'DLHM'.includes(tile(x>>4,y>>4));
 for(let x=0;x<256;x++)for(let y=0;y<176;y++){if(door(x,y))continue;
  if(!I(x,y)){let d=0;for(let i=1;i<=16;i++)if(I(x,y+i)){d=i;break}
   if(d){const h=16-d;q(x,y,h===0?'#e9e1cd':h===1?'#a3967a':h===15?S1.r:!S1.w&&(h===8||(x+(h<8?0:8))%16===0)?'#b9aa8b':W0)}
   else{let n=9;for(let r=1;r<=4&&n===9;r++)if(I(x-r,y)||I(x+r,y)||I(x,y-r)||I(x-r+1,y-r+1)||I(x+r-1,y-r+1))n=r;q(x,y,n===1?'#6f6a5c':n<4?S1.r:n===4?'#6e634f':'#978a71')}}
  else{let d=0;for(let i=1;i<=9;i++)if(!I(x,y-i)){d=i;break}
   if(d)q(x,y,d===1?'#efe7d3':d<6?(d===3&&x%16>2&&x%16<14?'#b3a88c':S1.r):d<8?'#6f6a5c':'#2f4f41');
   else if(!I(x-3,y)||!I(x+3,y)||!I(x,y+3)||!I(x-2,y+2)||!I(x+2,y+2))q(x,y,'#a9b0a4')}}
 g.fillStyle='#e4dac2';if(D.doors.n){g.fillRect(109,0,3,16);g.fillRect(144,0,3,16)}
 if(D.shape==='oct')return;
 // a ring of lighter marble set into the floor
 for(let y=20;y<158;y++)for(let x=57;x<200;x++){const r=Math.hypot(x+.5-128,y+.5-88);if(I(x,y)&&(r>=34&&r<36||r>=30&&r<31))q(x,y,'#86ab99')}
 // dark green marble columns
 for(const[x,y]of COLS){const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};R(-7,1,14,4,'#00000040');R(-7,-1,14,4,'#1b1b2f');R(-6,-1,12,3,'#d8ccb2');R(-5,-20,10,20,'#14231c');R(-4,-20,8,20,'#27463a');R(-3,-20,2,20,'#4d7a66');R(2,-20,2,20,'#1b3229');R(-2,-14,1,3,'#7fa893');R(0,-8,1,3,'#5d8a76');R(-7,-24,14,5,'#1b1b2f');R(-6,-23,12,3,'#efe7d3');R(-5,-21,10,1,'#b3a88c')}
 // the round fountain
 const E=(r,c,dy=0)=>{g.fillStyle=c;for(let y=-r;y<r;y++)for(let x=-r;x<r;x++)if((x+.5)**2+(y+.5)**2<=r*r)g.fillRect(128+x,88+dy+y,1,1)};
 E(21,'#00000040',2);E(21,'#5a5548');E(20,'#efe7d3');E(18,'#b3a88c');E(16,'#24508f');E(15,'#2f5ea8');E(7,'#1f467f',1);E(6,'#b3a88c');E(5,'#efe7d3');E(3,'#4d86c8')}
function animShape(){if(room.D.shape!=='round')return;const t=frame/14;for(let i=0;i<8;i++){const a=i*Math.PI/4,k=(t+i*.37)%1.6/1.6,r=4+k*8,x=128+Math.cos(a)*r,y=88+Math.sin(a)*r-Math.sin(k*Math.PI)*5;ctx.fillStyle=k>.8?'#7fb0e6':'#d8ecff';ctx.fillRect(x-.5|0,y|0,1,2)}
 const r=8+(frame>>3)%7;ctx.fillStyle='#5f94d6';for(let i=0;i<16;i++){const a=i*Math.PI/8+.2;ctx.fillRect(128+Math.cos(a)*r|0,88+Math.sin(a)*r|0,1,1)}}
// Little Dancer Aged Fourteen on her pedestal
const DANCER=shape(12,18,p=>{const o='#2a1c14',b='#8a5f42',l='#b5855f';p.rect(4,0,4,4,o);p.rect(4,1,3,3,b);p.rect(4,1,1,2,l);p.rect(7,2,1,3,'#e4b8b0');p.rect(5,4,2,1,b);p.rect(3,5,6,5,o);p.rect(4,5,4,4,'#b89a58');p.px(2,6,b);p.px(2,7,b);p.px(9,6,b);p.px(9,7,b);p.poly([[3,9],[9,9],[11,13],[1,13]],'#d9cbb0');p.rect(1,12,10,1,'#b5a585');p.rect(4,13,2,4,b);p.rect(7,13,2,4,b);p.rect(3,16,3,1,'#e4b8b0');p.rect(7,16,3,1,'#e4b8b0')});
function drawDancer(g){room.tiles.forEach((r,ty)=>r.forEach((c,tx)=>{if(c!=='Y')return;const x=tx*16,y=ty*16;g.fillStyle='#1b1b2f';g.fillRect(x+1,y+6,14,10);g.fillStyle='#f4efe2';g.fillRect(x+2,y+7,12,8);g.fillStyle='#cfc4a8';g.fillRect(x+2,y+12,12,3);g.fillStyle='#e3c066';g.fillRect(x+5,y+12,6,2);g.drawImage(DANCER,x+2,y-9)}))}
