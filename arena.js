// The five terraces of the bell city
(() => {
const palettes=[
  ['102932','497779','ffc269','fff3b3','d86139','75252a','13313a','344f50','07151c'],
  ['17192c','5a6478','e08e93','ffedd2','ff6743','631d37','212437','424455','0e1221'],
  ['0a2232','477f85','a0e5ca','ffffcf','f7b54a','383764','102e39','294e58','09121f'],
  ['2b1727','875254','ed8742','ffe18d','fe431f','701420','361f29','553539','190f19'],
  ['1f0e1c','873333','ff472a','ffdb65','f83615','41101d','251521','4a272f','100b13']
].map(row=>row.map(c=>'#'+c));
let c,room,cache,seed,sky,air,light,sun,fire,cloth,wall,tile,ink;
const W=1540, TAU=Math.PI*2, {sin,cos,abs,floor,pow}=Math;
const r=(n=1)=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)*n;
function poly(f,...pts){
 c.beginPath(); c.moveTo(pts[0],pts[1]); for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fillStyle=f;c.fill();
}
function line(f,w,...pts){
 c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]); c.strokeStyle=f;c.lineWidth=w;c.stroke();
}
function box(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(f,x,y,a,b=a){c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fillStyle=f;c.fill()}
function stops(g,cols){cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s));return g}
const grad=(y,t,...cols)=>stops(c.createLinearGradient(0,y,0,t),cols);
function glow(x,y,s,...cols){let g=stops(c.createRadialGradient(x,y,0,x,y,s),cols);box(g,x-s,y-s,2*s,2*s)}
function chain(x,y,X,Y,h,t){
 const pos=u=>[x+(X-x)*u,y+(Y-y)*u+4*h*u*(1-u)];
 const n=Math.ceil(Math.hypot(X-x,Y-y,h*1.3)/(t*2.5));
 for(let i=0;i<n;i++){
  let [a,b]=pos(i/n),[d,e]=pos((i+1)/n);
  c.save();c.translate((a+d)/2,(b+e)/2);c.rotate(Math.atan2(e-b,d-a));
  let rad=Math.hypot(d-a,e-b)/2+t*.44;
  c.beginPath(); c.roundRect(-rad,-t*.78,2*rad,1.56*t,t*.75);c.lineWidth=t*(i%2?.88:.58);c.strokeStyle=ink;c.stroke();
  line(tile,t*.18,-rad*.68,-t,rad*.56,-t);c.restore();
 }
}
function skyLayer(){
 box(grad(0,365,sky,air,light),-130,0,W,450);
 const x=640,y=168,sz=[91,78,104,96,120][room-1];
 glow(x,y,512,light,light+'99',light+'00');
 for(let i=0;i<120;i++){
  c.save();c.translate(x,y);c.rotate(i*TAU/120);
  poly(i%5===0?sun+'52':sun+'20',sz,-r(5),sz+50+r(i%5===0?310:130),0,sz,r(5));c.restore()
 }
 for(let i=0;i<65;i++){
  const a=r(1440)-60,b=r(190),s=r(1.1);
  oval(sun+'cb',a,b,s);if(s>.92){box(sun+'7d',a-4,b,8,1);box(sun+'88',a,b-5,1,10)}
 }
 glow(x,y,sz*1.85,sun,sun,light+'00');
 for(let i=0;i<420;i++){
  c.save();c.translate(x,y);c.rotate(r(TAU));poly(sun+'99',sz-2,-r(4),sz+r(13),0,sz-2,r(4));c.restore()
 }
 oval(sun,x,y,sz+3);
 oval(grad(y-sz,y+sz,ink,sky,cloth),x+1,y-3,sz-4);
 // Corona and thin astrolabe
 c.strokeStyle=sun+'91';c.lineWidth=1;for(let k of [1.13,1.17,1.48]){c.beginPath();c.arc(x,y,sz*k,0,TAU);c.stroke()}
 for(let i=0;i<24;i++){c.save();c.translate(x,y);c.rotate(i*TAU/24);
 poly(sun+'b0',sz*1.07,0,sz*1.15,-2,sz*1.23,0,sz*1.15,2);c.restore()}
 glow(x+51,y+sz*.81,63,sun,sun+'3e',sun+'00');
 poly(sun,x-58,y+sz*.81,x+50,y+sz*.81-2,x+175,y+sz*.81,x+55,y+sz*.81+3);
 for(let i=0;i<17;i++){
  let a=r(1450)-70,b=42+r(236),wide=88+r(300),size=10+r(53);
  if(abs(a-640)<125)b+=125;
  for(let j=0;j<9;j++){
   let px=a+(r()-.5)*wide*.65,py=b+r(size),w=wide*(.18+r(.57)),h=r(6)+2;
   poly(j===8?sun+'6e':sky+'22',px-w*.73,py,px-w*.23,py-h*.25,px+1,py-h,px+w*.15,py-h*.6,px+w*.25,py,px+w*.56,py+2,px-w*.29,py+h*.35);
  }
 }
 for(let j=0;j<3;j++){
  let path=[-130,441];
  for(let a=-130;a<1450;a+=8){
   let b=281+j*43-abs(a-640)*.24+sin(a/42+j*2)*32+sin(a/17+j)*8+r(12);
   path.push(a,b)
  }poly([air+'78',air+'a0',wall+'58'][j],...path,1450,441)
 }
 for(let i=0;i<156;i++){
  let a=r(1450)-80,b=322+r(62)-abs(a-640)*.16-r(50),w=4+r(15),h=r(48);
  let f=r()<.5?wall+'46':sky+'69';poly(f,a,423,a,b,a+w*.3,b-3,a+w*.55,b-h,a+w*.85,b-2,a+w,b,a+w,423);
 }
 box(grad(237,395,light+'00',light+'9c'),-130,231,W,205)
}
function spire(x,y,w,h,f){
 poly(f,x-w*.63,y,x-w*.33,y-h*.19,x-2,y-h*.75,x,y-h-11,x+2,y-h*.72,x+w*.27,y-h*.23,x+w*.63,y);
 poly(air+'8d',x+1,y-h*.71,x+w*.24,y-h*.21,x+w*.45,y-1,x+1,y);
 box(f,x-1,y-h-15,2,h*.39);box(f,x-4,y-h-3,8,2);oval(f,x,y-h,2.6)
}
function lancet(f,x,y,w,h){poly(f,x-w,y+h,x-w,y+w*1.7,x-w*.64,y+w*.72,x,y,x+w*.8,y+w*.88,x+w,y+w*1.84,x+w,y+h)}
function tower(x,y,w,f,bell){
 box(f,x-w*.5,y,w,442-y);
 poly(ink+'45',x-w*.5,y,x-w*.2,y,x-w*.25,402,x-w*.5,402);
 box(air+'5a',x+w*.37,y,w*.13,402-y);
 spire(x,y,w,w*(bell?1.26:r(1.9)+.3),f);
 if(bell){
  lancet(light,x,y+9,w*.27,w*.78);
  box(f,x-2,y+9,4,w*.36);
  poly(f,x-w*.23,y+w*.75,x-w*.15,y+w*.66,x-w*.12,y+w*.44,x,y+w*.36,x+w*.12,y+w*.44,x+w*.15,y+w*.66,x+w*.23,y+w*.75);
  oval(f,x,y+w*.75,3);
  for(let i of [-1,1]){
   let a=x+i*w*.47;box(f,a-5,y-19,10,391-y);
   spire(a,y-19,13,34,f);
   box(air+'78',a+2,y-19,2,386-y)
  }
 }
 for(let b=y+(bell?w*.9:8);b<391;b+=w*.94+10){
  box(f,x-w*.6,b,w*1.2,4);box(air+'7d',x-w*.6,b-1,w*1.2,1.5);
  for(let i=-1;i<=1;i++)lancet(r()>.75?light+'dc':ink+'7f',x+i*w*.22,b+9,w*.053,w*.6)
 }
 box(f,x-w*.61,y-3,w*1.22,5);box(air+'b0',x-w*.61,y-4,w*1.22,1.5);
}
// Landmarks of the upper terraces
function landmark(){
 if(room===1)return;
 c.save();c.translate(640,0);
 if(room===2){
  for(let d of [-1,1]){
   c.save();c.scale(d,1);
   for(let i=0;i<3;i++){
    let x=110+i*148,y=275-i*52;
    poly(wall,x-26,416,x-16,y+15,x-34,y,x-7,y+8,x+16,y-12,x+27,y-7,x+24,416);
    box(ink+'b4',x+9,y+17,12,387-y);box(air,x-15,y+19,4,380-y);
    box(wall,x-33,y+11,64,9);box(light+'9e',x-33,y+11,64,2);
    for(let j=0;j<3;j++)box(ink,x-12+j*9,y+25,2,354-y);
    if(i)chain(x-148,y+70,x,y+18,73,4)
   }
   c.restore()
  }
 }else if(room===3){
  for(let i=-5;i<=5;i++){
   const x=i*91,h=157-Math.abs(i)*22;
   poly(ink,x-22,-1,x+22,-1,x+7,h-85,x+7,h-55,x+19,h-42,x,h,x-19,h-42,x-6,h-58,x-6,h-85);
   poly(tile,x,h-50,x+14,h-41,x,h-6);
   diamondStud(x,h-56,5)
  }
  for(let d of [-1,1]){
   c.save();c.scale(d,1);
   chain(45,-34,389,99,135,5);
   for(let i=0;i<4;i++){
    let x=171+i*85,y=291-i*30;
    spire(wall,x,y,40,99);box(wall,x-18,y,36,421-y);
    lancet(light,x,y+7,5,55);
    box(ink,x-26,y-4,52,6);box(air,x-26,y-4,52,1)
   }c.restore()
  }
 }else if(room===4){
  for(let d of [-1,1]){
   c.save();c.scale(d,1);
   for(let i=0;i<4;i++){
    let x=150+i*102,y=178-i*39;
    box(wall,x-48,y-30,103,422-y+30);
    spire(wall,x,y-30,91,70);
    lancet(ink,x,y-19,39,256);
    lancet(grad(y,414,fire,light,cloth),x,y,30,235);
    for(let j of [-1,1])box(wall,x+j*10-2,y+48,4,390-y);
    for(let j=1;j<6;j++)box(wall,x-31,y+60+j*40,62,4);
    oval(wall,x,y+54,24);oval(sun,x,y+54,20);
    for(let j=0;j<8;j++)line(wall,4,x,y+54,x+cos(j*TAU/8)*22,y+54+sin(j*TAU/8)*22);
    oval(wall,x,y+54,7);oval(light,x,y+54,4);
    box(ink,x-54,y-29,8,420-y);box(air,x-54,y-29,2,420-y)
   }c.restore()
  }
 }else{
  for(let d of [-1,1]){
   c.save();c.scale(d,1);
   chain(22,74,420,-40,74,8);chain(68,134,530,-8,154,5);
   for(let j=0;j<8;j++){
    let x=150+55*j,y=310-j*14;
    poly(ink,x-21,418,x-16,y,x+8,y-66,x+3,y+12,x+17,y+12,x+26,418);
    poly(fire,x-15,y,x+6,y-56,x-11,y+17)
   }
   c.restore()
  }
  let bell=grad(73,255,ink,wall,ink);
  box(ink,-9,-8,18,110);oval(ink,0,95,21,27);oval(fire,0,98,12,16);
  oval(ink,0,248,19,24);oval(cloth,0,253,13,14);
  c.fillStyle=bell;c.fill(new Path2D('M-102 237 L-82 217 Q-64 191 -60 154 Q-55 112 0 103 Q55 112 60 154 Q64 191 82 217 L102 237Z'));
  oval(ink,0,236,105,12);oval(cloth,0,239,98,5);
  for(let i=0;i<2;i++){
   box(fire,-78,208+i*6,156,2);box(fire,-60,141+i*7,120,2)
  }
  poly(fire,-44,178,0,158,44,178,0,198);
  oval(ink,0,178,16);oval(sun,0,178,7);
  poly(ink,33,223,14,197,23,195,3,174,30,195,22,201,49,227);
 }
 box(grad(260,415,air+'00',light+'94'),-555,257,1110,158);
 c.restore()
}
function diamondStud(x,y,s){poly(light,x-s,y,x,y-s,x+s,y,x,y+s)}

function city(){
 for(let dir of [-1,1]){
  c.save();c.translate(640,0);c.scale(dir,1);
  let f=wall;
  for(let j=0;j<17;j++){
   let x=120+j*29+r(11);
   let y=330-x*.28+sin(j*.74)*44-r(76);
   tower(x,y,15+r(20),f,false);
  }
  tower(222,dir===-1?144:170,53,f,true);
  tower(178,243,32,f,false);tower(269,206,47,f,false);
  for(let x=66;x<540;x+=59){
   box(f,x,322,15,90);
   poly(f,x,342,x,312,x+60,312,x+60,350,x+54,336,x+36,322,x+20,337,x+14,365);
   box(air,x,311,60,2);
   for(let i=0;i<6;i++)box(f,x+i*10,305,6,7)
  }
  c.restore()
 }
 box(grad(160,413,air+'00',air+'94',light+'ce'),-130,154,W,270);
 glow(638,365,200,light+'9c',light+'00')
 for(let d of [-1,1]){
  c.save();c.translate(640,0);c.scale(d,1);
  for(let i=0;i<14;i++){
   let a=142+32*i,b=378-i*9-r(25);
   poly(wall+'d5',a-70,432,a,b,a+18,b-10,a+60,b-3,a+89,432)
  }
  for(let x=290;x<640;x+=56)tower(x,285+r(51)-.28*(x-290),28+r(35),wall,false);
  c.restore();
  c.save(); c.translate(d<0?0:1280,0); c.scale(-d,1);
  chain(-110,13,418,d<0?201:226,112,3.5);
  c.restore()
 }
}
function stone(x,y,w,h){
 poly(ink,x-2,y+1,x+w,y-1,x+w+2,y+h,x+1,y+h+1);
 poly(wall,x+1,y+1,x+w-2,y,x+w-3,y+h-3,x+3,y+h-2);
 poly(tile,x+1,y,x+w,y,x+w-5,y+3,x+7,y+4,x,y+8);
 poly(ink+'64',x+1,y+2,x+10,y+3,x+w*.4,y+h*.68,x+w*.79,y+h-3,x+2,y+h);
 for(let j=0;j<6;j++)box(air+'56',x+4+r(w-15),y+3+r(h-6),r(10),1);
}
function sides(){
 for(let dir of [-1,1]){
  c.save();c.translate(dir<0?1280:0,0);c.scale(dir,1);

  chain(86,20,276,-12,111,5);
  box(ink,-130,0,149,425);
  // flying buttress
  poly(wall,16,0,334,0,238,28,179,62,142,114,116,224,88,334,17,377);
  poly(ink,47,0,322,0,232,23,168,59,132,108,111,184,59,242);
  line(tile,6,102,226,134,120,178,58,235,25,328,-2);
  box(ink,-16,0,114,413);
  for(let i=0;i<10;i++)stone(-10,42*i,99,42);
  for(let i=0;i<3;i++){
   let x=1+i*28;
   box(ink,x,0,25,374);box(wall,x+5,0,17,374);box(tile,x+15,0,5,374);box(air+'77',x+19,0,2,374)
  }
  for(let y of [72,289,365]){
   stone(-9,y,116,22);stone(0,y+22,96,12)
  }
  box(ink,49,119,177,6);oval(ink,228,121,7);poly(ink,233,117,264,120,233,125);
  line(tile,1.5,61,120,227,120);
  chain(94,223,212,122,24,3);
  for(let i=0;i<4;i++)stone(-19,367+i*14,119+i*24,14)
  c.restore()
 }
 // Crenellated parapet
 box(ink,-130,393,W,39);
 for(let x=-130;x<1410;x+=75){
  if(abs(x-608)>220&&r()>.28)stone(x+7,372+r(5),49,25);
  stone(x,392,75,18);
 }
 for(let i=0;i<160;i++){
  let a=r(W)-130,b=405+r(13),w=r(21)+2;
  poly(ink,a-w,b,a-w*.4,b-w*r(),a+w*.44,b-w*.67,a+w,b);
  poly(tile,a-w,b,a-w*.4,b-w*.82,a+w*.44,b-w*.67,a,b-w*.52);
 }
}
function floorLayer(){
 box(grad(408,721,wall,tile,wall,ink),-130,408,W,340);
 let y=409,step=11;
 while(y<735){
  let Y=y+step;
  for(let x=-360-r(198);x<1600;){
   let w=step*2+52+r(112),dx=(x-640)*step*.0011;
   let dX=dx+w*step*.0011;
   poly(ink+'89',x,y,x+w,y,x+w+dX,Y,x+dx,Y);
   poly(r()<.49?tile:wall,x+5,y+1,x+w-2,y+1,x+w+dX-5,Y-2,x+dx+10,Y-2,x+dx+2,Y-5);
   poly(air+'8c',x+3,y+1,x+w-2,y+1,x+w-9,y+2,x+w*.14,y+3);
   for(let i=0;i<11;i++){
    let a=x+r(w),b=y+r(step);
    poly(r()>.6?air+'2a':ink+'40',a,b,a+r(12),b-r(2),a+r(w*.45),b,a+7,b+r(2))
   }
   if(r()<.42)line(ink+'99',1.4,x+w*.65,y,x+w*.55,y+step*.35,x+w*.61,y+step*.49,x+w*.36,Y)
   x+=w;
  }y=Y;step*=1.43;
 }
 box(grad(406,721,ink+'0f',tile+'5f',wall+'96',ink+'b0'),-130,408,W,320);
 c.save();c.translate(640,412);c.scale(1.9,1);
 glow(0,0,308,light+'72',light+'1a',light+'00');c.restore()
 for(let i=0;i<363;i++){
  let y=411+pow(r(),2)*211,x=640+(r()-r())*(120+(y-400)*1.32),w=5+r(57);
  poly(sun+(y<462?'32':'11'),x-w,y,x-w*.18,y-r(2),x+w,y,x+w*.15,y+1)
 }
 c.save();c.translate(640,553);c.scale(1,.312);
 c.strokeStyle=light+'42';
 for(let sz of [206,214,268,275,298]){c.beginPath();c.arc(0,0,sz,0,TAU);c.lineWidth=sz===275?6:2;c.stroke()}
 for(let i=0;i<36;i++){
  c.rotate(TAU/36);
  poly(light+'2d',198,0,238,-9,272,0,238,9);
  if(i%3===0)poly(light+'26',136,0,209,-10,243,0,306,-4,376,0,306,4,243,0,209,10)
 }c.restore();
 for(let d of [-1,1]){
  c.save();c.translate(d<0?1280:0,0);c.scale(d,1);
  for(let i=0;i<69;i++){
   let a=r(405),b=412+r(287),w=r(15)+1;
   if(b<631&&a>114)continue;
   oval(ink+'87',a,b,w*1.8,w*.29);poly(wall,a-w,b,a-w*.5,b-w*.74,a+w*.71,b-w*.53,a+w,b);
   line(tile,1.6,a-w*.5,b-w*.74,a+w*.71,b-w*.53)
  }
  for(let i=0;i<65;i++){
   let x=169+(r()-r())*71,y=417+r(101);
   box(fire+'43',x,y,r(36),1.3)
  }
  stone(130,398,90,14);stone(141,385,67,14);stone(151,355,47,30);
  poly(ink,123,330,227,330,206,361,149,361);
  box(tile,121,329,108,5);
  for(let i=-2;i<3;i++)poly(fire,170+i*17,335,178+i*17,335,175+i*14,352)
  for(let i=0;i<6;i++)poly(ink,124+20*i,330,120+21*i,311+r(13),133+19*i,333)
  c.restore()
 }
}
function front(){
 for(let d of [-1,1]){
  c.save();c.translate(d<0?1280:0,0);c.scale(d,1);
  poly(ink,-130,550,12,610,75,654,156,685,362,721,-130,732);
  for(let i=0;i<28;i++){
   let x=r(380)-60,y=628+Math.sqrt(abs(x))*5+r(30),s=6+r(31);
   poly(ink,x-s,y,x-s*.6,y-s,x+s*.52,y-s*.51,x+s,y,x,y+23);
   poly(wall,x-s,y,x-s*.6,y-s,x+s*.52,y-s*.51,x,y-s*.49);
  }
  chain(-57,517,312,748,71,12);
  c.restore()
 }
}
function flag(t){
 c.save(); c.translate(149,122); c.scale(1,.79);
 const bend=y=>sin(y*.044-t*2)*y*.057+y*(.086+sin(t*2)*.045);
 const p=(x,y)=>[x+bend(y),y];
 let a=[];
 for(let y=0;y<162;y+=10)a.push(...p(0,y));
 for(let i=0;i<7;i++)a.push(...p(i*8,165-i*7),...p(i*8+3,111+sin(i*15)*22));
 for(let y=124;y>0;y-=8)a.push(...p(55,y));
 poly('#360f1a',...a);
 for(let i=0;i<7;i++){
  let path=[];
  let h=156-7*i+sin(i*15)*7;
  for(let y=0;y<h;y+=8)path.push(...p(i*8,y));
  path.push(...p(i*8+4,h+8),...p(i*8+6,h-28));
  for(let y=h-10;y>0;y-=8)path.push(...p(i*8+8,y));
  poly([cloth,'#ac2830','#8a1f27','#b63432','#922029','#751222','#b02a2c'][i],...path);
 }
 for(let x of [5,50]){
  let path=[];
  for(let y=7;y<147-x*.53;y+=8)path.push(...p(x,y));
  line(light+'ae',1.5,...path);
 }
 poly(light,...p(28,16),...p(32,40),...p(44,52),...p(31,64),...p(28,105),...p(24,64),...p(11,52),...p(24,40));
 oval(cloth,...p(28,52),9);oval(light,...p(28,52),4);
 c.restore()
}
function flames(t){
 c.save();c.translate(175,330);
 glow(0,-19,130,fire+'c0',fire+'40',fire+'00');
 for(let i=-4;i<=4;i++){
  let x=i*8,k=t*7+i*12,y=-69+abs(i)*11+sin(k)*13;
  let f=sin(k*.73)*9;
  poly(fire,x-10,0,x-12+f,y*.6,x-2+f,y*.53,x+f*2,y,x+6,y*.6,x+12+f,y*.5,x+10,0);
  poly(light,x-9,0,x+f,y*.68,x+8,0);
  poly(sun,x-6,0,x+f*.65,y*.46,x+6,0)
 }
 for(let i=0;i<24;i++){
  let a=(i*.137+t*.64)%1;
  oval(sun,(sin(i*77)+sin(6*a+i)*a)*45,-a*117,1.9*(1-a),3*(1-a))
 }
 c.restore()
}
let grain;
function patina(){
 if(!grain){
  grain=document.createElement('canvas');grain.width=grain.height=256;
  let g=grain.getContext('2d'),pixels=g.createImageData(256,256);
  for(let i=0;i<pixels.data.length;i+=4){
   let tone=r()>.59?238:0;
   pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=tone;pixels.data[i+3]=r(14);
  }
  g.putImageData(pixels,0,0);
 }
 box(c.createPattern(grain,'repeat'),-130,0,W,720)
}
function bake(fn){
 const canvas=document.createElement('canvas');
 canvas.width=W;canvas.height=720;
 c=canvas.getContext('2d');c.translate(130,0);fn();return canvas
}
window.drawArena=(ctx,n,t=0,pan=0)=>{
 n=Math.max(1,Math.min(5,n|0));
 if(room!==n){
  room=n;seed=n*113;
  [sky,air,light,sun,fire,cloth,wall,tile,ink]=palettes[n-1];
  cache=[bake(skyLayer),bake(()=>{city();landmark()}),bake(()=>{sides();floorLayer()}),bake(()=>{front();patina()})];
 }
 c=ctx;c.save();
 c.drawImage(cache[0],-130-pan*.07,0);
 for(let i=0;i<14;i++){
  let x=(t*17+sin(i*2)*97+i*22)%1710-280,y=148+sin(1.3*i)*44+sin(t+i)*5,s=2+i%5;
  let b=sin(t*6+i*5)*s*.57;
  poly(ink,x-s,y-b,x-s*.48,y-1,x,y,x+s*.38,y-1,x+s,y-b,x+s*.41,y+1,x,y+2,x-s*.42,y+1)
 }
 c.drawImage(cache[1],-130-pan*.26,0);
 c.drawImage(cache[2],-130-pan*.65,0);
 for(let d of [-1,1]){
  c.save();c.translate((d<0?1280:0)-pan*.65,0);c.scale(d,1);
  flag(t+d);flames(t+d+7);c.restore()
 }
 c.drawImage(cache[3],-130-pan*1.1,0);
 for(let i=0;i<57;i++){
  let x=(i*197+t*24)%1470-80+sin(t*.58+i)*21,y=709-((i*347+t*(i%11+18))%630);
  let a=.65+.54*sin(t*2+i*3);
  if(a>0)oval(i%2?light+'cd':fire+'db',x,y,a,a*1.7);
 }
 c.restore()
}
})();
