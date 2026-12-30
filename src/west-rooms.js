// ================= West Building room styles, after the owner's gallery photos =================
// main floor picture galleries: long oak planks, painted wainscoting, colored walls
// ground floor, Rotunda, sculpture halls and garden courts: green marble floors, stone walls (some with colored panels)
const WOODR={'2,0':['#a9a59c','#c4c0b6'],'2,2':['#b5674f','#d6c9b4'],'1,2':['#87786a','#a69a8c'],'4,0':['#4a4560','#8d8a92'],'4,2':['#c4c1bb','#dedbd4'],'5,2':['#2c5a48','#c9c2b0']},
 STONER={'1,1':'#1f4a3a','2,0':'#8f2a26','2,1':'#2350a0','2,2':'#1f4a3a'};
function west(){if(room.mapId!=='wb0'&&room.mapId!=='wb1')return null;const w=room.mapId==='wb1'&&WOODR[room.key];return w?{wood:1,w:w[0],r:w[1]}:{w:room.mapId==='wb0'&&STONER[room.key]||'',r:'#d8ccb2'}}
const PLANK=['#a87443','#b5804c','#9a673a','#bd8a56','#a26d3e','#8f5f35'];
function westFloor(g,x,y,tx,ty,S1){
 if(S1.wood)for(let j=0;j<2;j++){const row=ty*2+j,off=(hash(row,room.hx)*96)|0;let px=x;while(px<x+16){const seg=Math.floor((px+off)/88),end=Math.min(x+16,(seg+1)*88-off),h=hash(seg+3,row*5+room.hy);g.fillStyle=PLANK[(h*6)|0];g.fillRect(px,y+j*8,end-px,8);
   g.fillStyle='#00000014';g.fillRect(px,y+j*8+2+((h*37)|0)%3,end-px,1);g.fillStyle='#7a4e2a';if(end===(seg+1)*88-off)g.fillRect(end-1,y+j*8,1,8);px=end}g.fillStyle='#855630';g.fillRect(x,y+j*8+7,16,1);g.fillStyle='#ffffff16';g.fillRect(x,y+j*8,16,1)}
 else{g.fillStyle=((tx+ty)&1)?'#47705d':'#4e7966';g.fillRect(x,y,16,16);g.fillStyle='#3b5f4e';g.fillRect(x,y,16,1);g.fillRect(x,y,1,16);
  const h=hash(tx*3+room.hx,ty*7+room.hy);g.fillStyle='#6d9784';let vx=2+((h*9)|0),vy=2+((h*61)%5|0);for(let i=0;i<7;i++){g.fillRect(x+vx,y+vy,2,1);vx+=(i+((h*10)|0))%3?1:-1;vy+=1;if(vx>13||vx<1)break}if(h>.6){g.fillStyle='#86ab99';g.fillRect(x+3+((h*83)%9|0),y+11,3,1)}
  g.fillStyle='#a9b0a4';if(tx===1)g.fillRect(x,y,3,16);if(tx===14)g.fillRect(x+13,y,3,16);if(ty===9)g.fillRect(x,y+13,16,3)}
 const t=(a,b)=>tile(a,b)==='#';
 // the wall comes down onto the first row of floor: rail, paneled wainscot, stone baseboard
 if(ty===1&&t(tx,0)){g.fillStyle=S1.r;g.fillRect(x,y,16,5);g.fillStyle='#00000030';g.fillRect(x+1,y+1,14,3);g.fillStyle=S1.r;g.fillRect(x+2,y+2,12,2);g.fillStyle='#ffffff50';g.fillRect(x,y,16,1);g.fillStyle='#6f6a5c';g.fillRect(x,y+5,16,2);g.fillStyle='#00000038';g.fillRect(x,y+7,16,2)}}
function westWall(g,x,y,tx,ty,S1,h){const W0=S1.w||'#cbbd9f',door=c=>'DLMHX'.includes(c);
 if(ty===0&&tx>0&&tx<15){ // the wall you can see
  g.fillStyle=W0;g.fillRect(x,y,16,16);
  if(!S1.w){g.fillStyle='#b9aa8b';g.fillRect(x,y+8,16,1);g.fillRect(x+(tx%2?5:12),y+2,1,6);g.fillRect(x+(tx%2?12:5),y+9,1,6)}
  else if(!S1.wood){g.fillStyle='#cbbd9f';if(tx===1||tx===14)g.fillRect(x+(tx===1?0:12),y,4,16)}
  else{g.fillStyle='#ffffff18';if(tx%3===1)g.fillRect(x,y+3,1,12);g.fillStyle='#00000022';if(tx%3===1)g.fillRect(x+1,y+3,1,12)}
  g.fillStyle='#e9e1cd';g.fillRect(x,y,16,1);g.fillStyle='#a3967a';g.fillRect(x,y+1,16,1);g.fillStyle=S1.r;g.fillRect(x,y+15,16,1);
  const J=S1.wood?S1.r:'#e4dac2';for(const[d,o]of[[1,13],[-1,0]])if(door(tile(tx+d,0))){g.fillStyle='#8c8068';g.fillRect(x+(d>0?12:3),y,1,16);g.fillStyle=J;g.fillRect(x+o,y,3,16)}
  return}
 g.fillStyle='#877b64';g.fillRect(x,y,16,16);g.fillStyle='#978a71';g.fillRect(x,y,16,16);
 const corner=ty===0||ty===10&&(tx===0||tx===15);
 if((tx===0||tx===15)&&!corner){const L=tx===0,i=(o,w)=>L?x+16-o-w:x+o; // side walls, seen from above
  g.fillStyle='#6e634f';g.fillRect(i(9,1),y,1,16);g.fillStyle=W0;g.fillRect(i(3,6),y,6,16);g.fillStyle=S1.r;g.fillRect(i(1,3),y,3,16);g.fillStyle='#6f6a5c';g.fillRect(i(0,1),y,1,16);}
 if(ty===10&&!corner){g.fillStyle=S1.r;g.fillRect(x,y,16,2);g.fillStyle='#6e634f';g.fillRect(x,y+2,16,1)}}
