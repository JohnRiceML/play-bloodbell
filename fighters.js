(() => {
'use strict';
// Original cut-paper fighter rigs. Each pose describes the pelvis, spine,
// two hand targets, two ankle targets and the skull's tilt in local space.
const ink='#130f1a', cream='#ffe7ac', black='#1d1925';
const paths = new Map();
const sin=Math.sin, cos=Math.cos, pi=Math.PI;
const clamp=x=>Math.max(0,Math.min(1,x));
function mix(a,b,t){return a.map((v,i)=>v+(b[i]-v)*t)}
function cantorHead37(c, t, phase, broken) {
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const rage = phase === 2;
  const pulse = 0.5 + 0.5 * Math.sin(t * (rage ? 8.2 : 3.1));
  const sway = Math.sin(t * 2.2) * 1.15;
  const shimmer = 0.5 + 0.5 * Math.sin(t * 4.4 + 1.1);
  const ink = '#130d1a';

  function poly(pts, fill, lw, stroke) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke !== false) {
      c.lineWidth = lw == null ? 2.3 : lw;
      c.strokeStyle = stroke || ink;
      c.stroke();
    }
  }

  function pipe(x, y, w, h, tilt, lit, mid, dark, chipped) {
    const dx = tilt;
    const topY = chipped ? y - h * 0.72 : y - h;
    const pts = chipped
      ? [
          [x, y],
          [x + w, y - w * 0.25],
          [x + w + dx, topY + 4],
          [x + w * 0.55 + dx, topY - 2],
          [x + w * 0.25 + dx, topY + 5],
          [x + dx, topY]
        ]
      : [
          [x, y],
          [x + w, y - w * 0.25],
          [x + w + dx, topY + 4],
          [x + w * 0.5 + dx, topY - 4],
          [x + dx, topY + 2]
        ];
    poly(pts, mid);
    poly(
      [
        [x + w * 0.45, y - w * 0.12],
        [x + w, y - w * 0.25],
        [x + w + dx, topY + 4],
        [x + w * 0.5 + dx, topY - (chipped ? 2 : 4)]
      ],
      lit,
      1.1,
      false
    );
    poly(
      [
        [x, y],
        [x + w * 0.35, y - w * 0.08],
        [x + w * 0.35 + dx, topY + 3],
        [x + dx, topY + 2]
      ],
      dark,
      1.1,
      false
    );
    poly(
      [
        [x + w * 0.22 + dx * 0.25, y - h * 0.22],
        [x + w * 0.78 + dx * 0.25, y - h * 0.28],
        [x + w * 0.5 + dx * 0.35, y - h * 0.38]
      ],
      ink,
      1,
      false
    );
  }

  // Cathedral resonance aura
  const aura = c.createRadialGradient(2, -16, 4, 0, -14, rage ? 44 : 34);
  aura.addColorStop(0, rage ? `rgba(216,130,255,${0.34 + pulse * 0.22})` : `rgba(170,195,255,${0.14 + pulse * 0.1})`);
  aura.addColorStop(1, 'rgba(20,10,35,0)');
  c.fillStyle = aura;
  c.beginPath();
  c.arc(0, -14, rage ? 44 : 34, 0, Math.PI * 2);
  c.fill();

  // Rear crystal organ-pipe wings (left sweeping back, right sweeping forward-up)
  c.save();
  c.translate(0, sway * 0.6);
  pipe(-31, 4, 7.5, 31, -6, '#e7dcff', '#7b4ec4', '#391d66', broken);
  pipe(-24, 1, 8.2, 39, -4, '#f2ecff', '#8e62d9', '#442478', false);
  pipe(-16, -2, 8.8, 43, -1.5, '#ffffff', '#a47bf0', '#4f2b8a', false);

  pipe(15, -1, 7.6, 36, 4.5, '#ffffff', '#9468e0', '#48267f', broken);
  pipe(22, 3, 6.8, 28, 7.5, '#e8ddff', '#7a4ec2', '#381c63', false);
  c.restore();

  // High monastic crystal collar & neck base at (0, 15)
  poly([[-8, 12], [7, 12], [6, 18], [-6, 18]], '#4c6794');
  poly([[-16, 9], [-7, 15], [7, 15], [14, 10], [11, 19], [0, 20], [-13, 19]], '#3f226b');
  poly([[-7, 15], [7, 15], [14, 10], [11, 19], [0, 20]], '#6d44b0', 1.4, false);
  poly([[-3, 14], [3, 14], [5, 18], [0, 20], [-4, 18]], '#dff5ff', 1.8);

  // Violet cathedral cowl framing the glass skull
  poly(
    [
      [-18, -10],
      [-15, -23],
      [2, -26],
      [15, -17],
      [13, 5],
      [4, 15],
      [-11, 13],
      [-17, 4]
    ],
    '#4d2a85'
  );
  poly(
    [
      [-18, -10],
      [-15, -23],
      [-5, -24],
      [-10, -6],
      [-11, 13],
      [-17, 4]
    ],
    '#2d164f',
    1.2,
    false
  );

  // Pale blue faceted glass face (3/4 view facing right, x -16..15 y -17..15)
  const facePts = broken
    ? [
        [-11, -11],
        [4, -14],
        [13, -9],
        [12, -4],
        [15, 0],
        [12, 4],
        [12, 9],
        [7, 15],
        [-3, 14],
        [-12, 7],
        [-14, -3]
      ]
    : [
        [-11, -11],
        [4, -14],
        [13, -9],
        [13, -4],
        [15, 1],
        [12, 5],
        [12, 9],
        [7, 15],
        [-3, 14],
        [-12, 7],
        [-14, -3]
      ];
  poly(facePts, '#a7d6f2');

  // Shadow & highlight glass facets on face
  poly([[-11, -11], [-3, -12], [-5, 2], [-3, 14], [-12, 7], [-14, -3]], '#6a8fbe', 1, false);
  poly([[4, -14], [13, -9], [13, -4], [15, 1], [8, 2], [4, -5]], '#e6f9ff', 1, false);
  poly([[8, 2], [15, 1], [12, 5], [12, 9], [7, 15], [3, 9]], '#c8ecff', 1, false);
  poly([[-5, 2], [4, -5], [8, 2], [3, 9], [-3, 14]], '#8cbde0', 1, false);

  // Specular cut-paper glints on cheekbone & nose bridge
  poly([[5, -9], [11, -7], [9, -4], [4, -6]], `rgba(255,255,255,${0.65 + shimmer * 0.25})`, 1, false);
  poly([[11, -1], [14, 1], [10, 3]], '#ffffff', 1, false);

  // Dark eye sockets
  poly([[-2, -6], [7, -5], [6, -1], [-1, -2]], '#1d1130', 1.6);
  poly([[10, -5], [14, -5], [13, -1], [9, -1]], '#1d1130', 1.6);

  // Glowing eyes (amplified in phase === 2)
  c.save();
  c.shadowColor = rage ? '#ff5cff' : '#8ef6ff';
  c.shadowBlur = rage ? 14 + pulse * 8 : 6 + pulse * 3;
  const eyeFill = rage ? '#ffe8ff' : '#e0ffff';
  poly([[0, -4.5], [6, -3.8], [4.5, -1.6], [0.5, -2.2]], eyeFill, 1, false);
  poly([[10.5, -4.2], [13.5, -3.8], [12.8, -1.6], [10, -2]], eyeFill, 1, false);
  if (rage) {
    poly([[-9, -7 - pulse * 2], [1, -4.5], [0, -2], [-7, -3.5]], 'rgba(235,110,255,0.75)', 1, false);
  }
  c.restore();

  // Stern monastic mouth & chin bevel
  c.beginPath();
  c.moveTo(4, 8.5);
  c.lineTo(11, 8.2);
  c.moveTo(6, 11.5);
  c.lineTo(9.5, 11.2);
  c.lineWidth = 1.7;
  c.strokeStyle = ink;
  c.stroke();

  // Battle damage cracks on glass face when broken
  if (broken) {
    c.beginPath();
    c.moveTo(-6, -9);
    c.lineTo(-1, -4);
    c.lineTo(-4, 2);
    c.lineTo(2, 6);
    c.moveTo(-1, -4);
    c.lineTo(4, -7);
    c.moveTo(11, -9);
    c.lineTo(8, -5);
    c.lineWidth = 1.6;
    c.strokeStyle = ink;
    c.stroke();
  }

  // Central cathedral miter spire & brow crystal
  c.save();
  c.translate(0, sway * 0.35);
  const crownPts = broken
    ? [
        [-14, -10],
        [-12, -26],
        [-2, -44],
        [6, -33],
        [10, -35],
        [9, -24],
        [15, -17],
        [14, -9],
        [4, -14],
        [-7, -12]
      ]
    : [
        [-14, -10],
        [-12, -26],
        [0, -45],
        [12, -25],
        [15, -17],
        [14, -9],
        [4, -14],
        [-7, -12]
      ];
  poly(crownPts, '#6c3fb5');
  poly([[-14, -10], [-12, -26], [0, -45], [-1, -13], [-7, -12]], '#43207a', 1, false);
  poly([[0, -45], [12, -25], [15, -17], [14, -9], [4, -14], [1, -24]], '#9d72e8', 1, false);
  poly([[0, -41], [6, -26], [2, -20], [-2, -28]], '#efe8ff', 1, false);

  // Glowing rose-window brow gem
  c.save();
  c.shadowColor = rage ? '#ff6eff' : '#b8f4ff';
  c.shadowBlur = rage ? 10 + pulse * 6 : 4;
  poly([[4, -22], [8.5, -16.5], [4, -11.5], [-0.5, -16.5]], rage ? '#ffd6ff' : '#dffaff', 1.9);
  c.restore();
  c.restore();

  c.restore();
}
function cantorBack37(c,t,phase){
c.save();
const r=phase===2?1:0;
const w1=Math.sin(t*(r?5.4:2.5));
const w2=Math.cos(t*(r?7.2:3.3));
const pulse=0.5+0.5*Math.sin(t*(r?9:4));
const s=r?1.12:1;

const poly=(pts,fill,lw=2.3,stroke='#130d1a')=>{
c.beginPath();
for(let i=0;i<pts.length;i++){
if(i===0)c.moveTo(pts[i][0],pts[i][1]);
else c.lineTo(pts[i][0],pts[i][1]);
}
c.closePath();
if(fill){c.fillStyle=fill;c.fill();}
if(lw>0){c.lineWidth=lw;c.lineJoin='miter';c.strokeStyle=stroke;c.stroke();}
};

const g=c.createRadialGradient(-24,4,6,-20,6,r?74:58);
g.addColorStop(0,r?'rgba(216,240,255,0.52)':'rgba(176,154,255,0.32)');
g.addColorStop(0.55,r?'rgba(146,84,255,0.34)':'rgba(98,52,176,0.18)');
g.addColorStop(1,'rgba(19,13,26,0)');
c.fillStyle=g;
c.beginPath();
c.arc(-20,6,r?74:58,0,Math.PI*2);
c.fill();

const tailDx=w1*(r?6.5:3.5);
const tailDy=w2*(r?4:2);

poly([
[-16,-6],[-42,2],[-58,28+tailDy],[-64+tailDx,58+tailDy],
[-44+tailDx*0.7,72],[-24+tailDx*0.4,66],[-14,48]
],'#2a1644');

poly([
[-18,4],[-40,12],[-52,36+tailDy*0.8],[-55+tailDx*0.8,56+tailDy],
[-36+tailDx*0.5,64],[-20,52]
],'#472472',0);

poly([
[-22,12],[-38,18],[-46,42+tailDy*0.6],[-38+tailDx*0.5,58],
[-28+tailDx*0.3,46]
],'#8a66cc',0);

poly([
[-16,-10],[22,-10],[28,6],[-26,8]
],'#351c56');

const drawPipe=(x,y,w,h,tilt,col,hi,sh)=>{
const tx=tilt*h;
const topY=y-h*s;
const p0=[x,y];
const p1=[x+w,y+2];
const p2=[x+w+tx,topY+6];
const p3=[x+w*0.55+tx,topY];
const p4=[x+tx,topY+8];
poly([p0,p1,p2,p3,p4],col);
poly([p0,[x+w*0.45,y+1],[x+w*0.45+tx,topY+4],p4],sh,0);
poly([[x+w*0.52,y+1],p1,p2,p3,[x+w*0.52+tx,topY+4]],hi,0);
const my=y-h*s*0.32;
poly([
[x+w*0.25+tilt*(y-my),my],
[x+w*0.75+tilt*(y-my),my+1],
[x+w*0.65+tilt*(y-my-7),my-7],
[x+w*0.32+tilt*(y-my-7),my-6]
],r?'#e8fbff':'#c7dcff',1.4);
};

const lift=w1*(r?3.2:1.6);
drawPipe(-62,18+lift*0.7,10,36,-0.16,'#5b3394','#c8d6ff','#2c1548');
drawPipe(-50,12+lift,11,48,-0.12,'#6e41ad','#dce8ff','#331854');
drawPipe(-37,6+lift*0.8,12,44,-0.08,'#8558c9','#eef7ff','#3e1e66');
drawPipe(-24,4+lift*0.5,11,32,-0.04,'#63389e','#d2e2ff','#2e164c');

poly([
[-56,22+lift*0.6],[-38,14+lift*0.5],[-20,16],[-24,30],
[-46,34+lift*0.4],[-62,38+tailDy*0.5]
],'#4b277a');
poly([
[-54,24+lift*0.6],[-38,17+lift*0.5],[-24,18],[-34,26],[-50,30+lift*0.5]
],'#c9d8ff',0);

poly([
[18,4],[34,12],[39+tailDx*0.3,36-tailDy*0.6],[28+tailDx*0.2,44],[18,34]
],'#2c1747');
poly([
[20,8],[32,14],[35+tailDx*0.2,32-tailDy*0.4],[25,38],[20,28]
],'#6a42a6',0);

drawPipe(20,6-lift*0.5,9,28,0.08,'#6a3fa8','#dce8ff','#311752');
drawPipe(29,12-lift*0.7,8,24,0.14,'#8257c4','#eef7ff','#3d1d63');

poly([
[19,10],[35,15-lift*0.4],[38,23-lift*0.4],[21,21]
],'#4f2982');
poly([
[21,12],[33,16-lift*0.4],[28,19],[21,17]
],'#d7e6ff',0);

if(r){
c.save();
c.globalAlpha=0.65+0.35*pulse;
const fy=w2*5;
poly([[-66,-10+fy],[-60,-24+fy],[-56,-8+fy],[-61,-2+fy]],'#eef9ff',1.8);
poly([[-46,-36-fy*0.7],[-40,-44-fy*0.7],[-36,-32-fy*0.7]],'#d6e8ff',1.8);
poly([[36,-14+fy*0.8],[40,-24+fy*0.8],[42,-11+fy*0.8]],'#eef9ff',1.8);
c.restore();
}

c.restore();
}
function wardenHead37(c,t,phase,broken){
c.save();
const rage=phase===2?1:0;
const pulse=0.5+0.5*Math.sin(t*(rage?9:3.4));
const sway=Math.sin(t*2.7)*2.2;
const sway2=Math.cos(t*2.1)*1.8;
const bob=Math.sin(t*(rage?6:2.4))*(rage?0.9:0.45);
c.translate(0,bob);
c.lineJoin='round';
c.lineCap='round';

const poly=(pts,fill,stroke='#130d1a',lw=2.3)=>{
c.beginPath();
c.moveTo(pts[0][0],pts[0][1]);
for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);
c.closePath();
if(fill){c.fillStyle=fill;c.fill();}
if(stroke&&lw>0){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}
};

const chainLink=(x,y,ang,col)=>{
c.save();
c.translate(x,y);
c.rotate(ang);
poly([[-3,-5],[3,-5],[4,-2],[4,2],[3,5],[-3,5],[-4,2],[-4,-2]],col);
poly([[-1.3,-2.5],[1.3,-2.5],[1.3,2.5],[-1.3,2.5]],'#130d1a',null,0);
c.restore();
};

// Back prison gate pauldron (right/far shoulder)
poly([[8,8],[24,5],[33,10],[31,19],[13,20]],'#251c24');
poly([[12,7],[23,6],[29,10],[18,12]],'#3d2d36',null,0);
poly([[16,6],[19,6],[20,19],[17,19]],'#1a131c','#130d1a',1.6);
poly([[24,7],[27,8],[27,19],[24,19]],'#1a131c','#130d1a',1.6);
poly([[11,13],[32,12],[31,16],[12,16]],'#5c3029');

// Rear hanging broken chain
chainLink(-23+sway*0.4,10,0.2+sway*0.04,'#6e3b2c');
chainLink(-25+sway*0.8,17,-0.15+sway*0.07,'#8a4932');
chainLink(-22+sway*1.2,23,0.35+sway*0.09,'#542c24');

// Thick scarred neck & shackle collar
poly([[-10,12],[10,12],[12,19],[-11,19]],'#362228');
poly([[-14,10],[13,10],[15,16],[-15,16]],'#4a2a2a');
poly([[-12,11],[8,11],[10,13.5],[-11,13.5]],'#733b2e',null,0);
// Collar lock stud
poly([[4,10],[11,10],[11,16],[4,16]],'#8f4931');
poly([[6,12],[9,12],[9,14.5],[6,14.5]],'#130d1a',null,0);

// Front massive prison gate pauldron (left/near shoulder)
poly([[-37,7],[-20,3],[-8,9],[-11,20],[-34,20]],'#2e222b');
poly([[-35,8],[-21,5],[-11,10],[-20,12]],'#4b3742',null,0);
// Gate bars on front pauldron
poly([[-31,6],[-27,5],[-26,19],[-30,19]],'#1e1620','#130d1a',1.7);
poly([[-22,5],[-18,6],[-18,19],[-22,19]],'#1e1620','#130d1a',1.7);
// Rust cross-beam & spikes
poly([[-36,12],[-10,12],[-11,16],[-35,16]],'#783929');
poly([[-34,12.5],[-14,12.5],[-15,14],[-33,14]],'#a85232',null,0);
poly([[-33,7],[-30,-2],[-26,6]],'#463640');
poly([[-23,4],[-19,-5],[-15,5]],'#56414c');

// Heavy outer iron helm back-plate & crown spikes
poly([[-21,-13],[-16,-29],[-4,-35],[11,-32],[17,-20],[15,7],[8,14],[-13,14],[-22,4]],'#261d26');
// High comic highlight facet on helm crown
poly([[-15,-27],[-4,-33],[9,-30],[14,-21],[2,-23],[-12,-18]],'#493845',null,0);
// Top prison-gate crenellations / spire
poly([[-15,-28],[-18,-42],[-9,-39],[-7,-32]],'#3a2c37');
poly([[-4,-34],[-2,-46],[6,-44],[7,-32]],'#4a3744');
poly([[-2,-45],[4,-43],[4,-35],[-1,-36]],'#6d5361',null,0);
if(!broken){
poly([[8,-31],[16,-41],[22,-34],[14,-24]],'#3e2e39');
}else{
// Chipped broken right spire
poly([[8,-31],[13,-36],[15,-31],[12,-26]],'#3e2e39');
poly([[11,-34],[14,-32],[12,-29]],'#ff6a2b',null,0);
}

// Deep charred interior skull cavity behind cage
poly([[-12,-17],[13,-16],[15,8],[6,13],[-10,12],[-14,-4]],'#130b14');
poly([[-8,-13],[10,-12],[11,5],[3,9],[-7,8]],'#241019',null,0);

// Burned red cyclops eye & ember glow
const ex=3.5,ey=-4.5;
c.save();
const rad=rage?19+pulse*6:12+pulse*3.5;
const g=c.createRadialGradient(ex,ey,1.5,ex,ey,rad);
g.addColorStop(0,rage?'rgba(255,240,170,1)':'rgba(255,180,90,0.95)');
g.addColorStop(0.3,rage?'rgba(255,85,20,0.92)':'rgba(235,50,25,0.8)');
g.addColorStop(0.7,rage?'rgba(195,20,20,0.45)':'rgba(140,18,22,0.28)');
g.addColorStop(1,'rgba(19,11,20,0)');
c.fillStyle=g;
c.beginPath();
c.arc(ex,ey,rad,0,Math.PI*2);
c.fill();
c.restore();

// Angular burned eye socket & glowing iris
poly([[-4,-8],[4,-11],[12,-7],[11,-1],[3,1],[-4,-2]],'#4d0d16','#130d1a',1.8);
poly([[-1,-6.5],[4,-8.5],[9.5,-5.5],[8.5,-2],[3.5,-1],[-1,-3]],rage?'#ff5917':'#d9261c',null,0);
poly([[2,-6.5],[6.5,-6],[7,-3],[3,-2.5]],rage?'#fff2a6':'#ff9d3b',null,0);
// Rage flame flare
if(rage){
poly([[5,-8],[14,-15-pulse*4],[10,-5],[17,-8+pulse*2],[9,-2]],'rgba(255,120,30,0.85)',null,0);
poly([[6,-7],[12,-12-pulse*3],[9,-4]],'rgba(255,235,140,0.9)',null,0);
}

// Massive dark steel cage helm bars (vertical)
const barCol='#352834';
const barHi='#5c4857';
// Left bar
poly([[-13,-19],[-8,-19],[-9,12],[-14,11]],barCol);
poly([[-12,-18],[-10,-18],[-10.5,10],[-12.5,10]],barHi,null,0);
// Center-left bar
poly([[-4,-19],[0.5,-19],[0,13],[-4.5,12]],barCol);
poly([[-3,-18],[-1,-18],[-1.5,11],[-3.5,11]],barHi,null,0);
// Center-right bar (bent/chipped if broken)
if(!broken){
poly([[5.5,-18],[9.5,-18],[9,12],[5,12]],barCol);
poly([[6.5,-17],[8.2,-17],[8,10],[6.2,10]],barHi,null,0);
}else{
poly([[5.5,-18],[9.5,-18],[9.2,-9],[5.2,-7]],barCol);
poly([[5.8,-1],[9.4,1],[9,12],[5,12]],barCol);
poly([[5.4,-7.5],[9.2,-9],[8.5,-6.5]],'#ff7b2e',null,0);
}
// Far-right edge bar
poly([[12.5,-16],[16,-15],[15.5,8],[12,10]],'#261d26');

// Heavy riveted brow plate
poly([[-20,-18],[-4,-24],[15,-21],[19,-13],[4,-12],[-18,-10]],'#3f2e3a');
poly([[-17,-17],[-4,-22],[13,-19],[15,-16],[3,-16],[-15,-14]],'#664c5a',null,0);
// Rust band across brow
poly([[-18,-13],[17,-15],[18,-11],[-17,-9]],'#7a3828');
if(broken){
// Deep slash gouge across brow
poly([[-6,-22],[2,-12],[-1,-11],[-9,-20]],'#130d1a',null,0);
poly([[-5,-21],[1,-13],[-0.5,-12.5],[-6.5,-19.5]],'#ff6f28',null,0);
}

// Heavy iron jaw guard / prison grill chin
poly([[-16,4],[16,3],[14,13],[4,16],[-12,14]],'#33242e');
poly([[-13,5],[13,4],[12,8],[-12,8]],'#523a47',null,0);
// Rivets on brow and jaw
const rivets=[[-14,-14],[-5,-16],[6,-16],[14,-14],[-10,9],[0,10],[10,9]];
for(let i=0;i<rivets.length;i++){
const r=rivets[i];
c.fillStyle='#a85735';
c.beginPath();c.arc(r[0],r[1],1.7,0,Math.PI*2);c.fill();
c.strokeStyle='#130d1a';c.lineWidth=1.1;c.stroke();
}

// Side rust shackle ring & hanging broken chain (foreground left)
poly([[-22,-6],[-16,-8],[-15,1],[-21,2]],'#87402c');
chainLink(-20+sway2*0.4,5,0.12+sway2*0.05,'#994c31');
chainLink(-19+sway2*0.9,12,-0.2+sway2*0.08,'#753728');
chainLink(-21+sway2*1.3,19,0.28+sway2*0.1,'#a85634');

// Subtle rim ember highlight on right side of helm
poly([[14,-20],[17,-14],[16,6],[13,9],[14.5,-13]],rage?'rgba(255,130,40,0.8)':'rgba(210,75,35,0.45)',null,0);

c.restore();
}
function wardenBack37(c, t, phase) {
  c.save();
  const r = phase === 2 ? 1 : 0;
  const sw = Math.sin(t * (2.6 + r * 2.4));
  const sw2 = Math.cos(t * (3.3 + r * 2.6));
  const pulse = 0.55 + 0.45 * Math.sin(t * (4.2 + r * 5.5));
  const poly = (pts, fill, lw) => {
    c.beginPath();
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) c.moveTo(pts[i][0], pts[i][1]);
      else c.lineTo(pts[i][0], pts[i][1]);
    }
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    c.strokeStyle = '#130d1a';
    c.lineWidth = lw || 2.3;
    c.lineJoin = 'round';
    c.stroke();
  };

  // Back tattered charcoal-red prison mantle (left silhouette x -65..-14, y 0..72)
  const f1 = sw * (4 + r * 3.5);
  const f2 = sw2 * (5 + r * 4);
  poly([
    [-18, -6], [-48, -2], [-63 - r * 3, 24 + f1 * 0.5],
    [-58 + f1, 56], [-64 + f2, 71], [-46 + f1 * 0.7, 62],
    [-34 + f2 * 0.6, 72], [-18, 58]
  ], '#3a171c');
  // Mantle shadow & ember rim facets
  poly([
    [-22, 4], [-42, 8], [-55 + f1 * 0.8, 52], [-45 + f1 * 0.7, 58], [-22, 48]
  ], '#220e14', 1.6);
  poly([
    [-50, 2], [-61 - r * 2, 24 + f1 * 0.4], [-55 + f1, 44], [-49, 24]
  ], r ? '#ff6a1a' : '#8c2a1e', 1.4);

  // Ember furnace glow behind left iron gate pauldron
  c.save();
  c.shadowColor = r ? '#ff5500' : '#d9381e';
  c.shadowBlur = 12 + pulse * (10 + r * 14);
  poly([
    [-46, -24 - r * 5], [-20, -28 - r * 4], [-18, 2], [-44, 4]
  ], r ? '#ff7b1a' : '#c93318', 1.5);
  poly([
    [-40, -18 - r * 3], [-24, -21 - r * 2], [-23, -4], [-38, -2]
  ], r ? '#ffd24d' : '#ff6b1a', 1.2);
  c.restore();

  // Left massive prison-gate pauldron & spiked cage bars (x -64..-15, y -39..14)
  poly([
    [-56 - r * 4, -18], [-48 - r * 3, -34 - r * 6], [-18, -32 - r * 4],
    [-16, 10], [-52, 14], [-62 - r * 3, -2]
  ], '#2d2630');
  // Steel highlight bevel
  poly([
    [-52 - r * 2, -16], [-45 - r * 2, -30 - r * 5], [-22, -28 - r * 3], [-24, -18], [-46, -12]
  ], '#4c4352', 1.6);
  // Gate vertical steel bars
  for (let i = 0; i < 3; i++) {
    const bx = -48 + i * 11;
    const tip = -38 - r * (6 + i * 2);
    poly([
      [bx - 3, 12], [bx - 3, -28], [bx, tip], [bx + 3, -28], [bx + 3, 12]
    ], '#3b3340', 2.0);
  }
  // Crossbeam & rust iron plate
  poly([[-58 - r * 3, -8], [-17, -11], [-17, -1], [-56 - r * 2, 2]], '#5c2c22');
  poly([[-54, -6], [-20, -8], [-20, -4], [-53, -2]], '#8a3d27', 1.4);

  // Hanging broken chains & rust shackles on left (x -58..-34, y 12..66)
  const drawChain = (ox, oy, ang, links) => {
    let cx = ox, cy = oy;
    for (let i = 0; i < links; i++) {
      const a = ang * (1 + i * 0.25);
      const nx = cx + Math.sin(a) * 11;
      const ny = cy + Math.cos(a) * 11;
      const dx = (nx - cx) * 0.5, dy = (ny - cy) * 0.5;
      const px = -dy * 0.45, py = dx * 0.45;
      poly([
        [cx + px, cy + py], [nx + px, ny + py],
        [nx - px, ny - py], [cx - px, cy - py]
      ], i % 2 ? '#6e3223' : '#3a303d', 2.0);
      cx = nx;
      cy = ny;
    }
    // Heavy broken shackle cuff at end
    poly([
      [cx - 6, cy - 1], [cx + 6, cy - 1], [cx + 8, cy + 7],
      [cx + 3, cy + 10], [cx - 4, cy + 9], [cx - 8, cy + 5]
    ], '#7a3524');
  };
  drawChain(-50, 12, -0.22 + sw * (0.18 + r * 0.14), 4);
  drawChain(-36, 11, -0.08 + sw2 * (0.14 + r * 0.12), 3);

  // Right smaller silhouette: forward prison-gate shoulder guard (x 19..40, y -30..28)
  poly([
    [19, -24 - r * 5], [32 + r * 4, -29 - r * 6], [39 + r * 2, -10],
    [35, 12], [19, 14]
  ], '#2d2630');
  poly([
    [22, -21 - r * 4], [31 + r * 3, -25 - r * 5], [35 + r * 2, -10], [23, -10]
  ], '#4f4554', 1.6);
  // Right ember slit glow
  c.save();
  c.shadowColor = '#ff5a14';
  c.shadowBlur = 6 + pulse * (6 + r * 8);
  poly([[24, -6], [34 + r, -8], [32 + r, -2], [24, 0]], r ? '#ffaa2b' : '#e04819', 1.3);
  c.restore();
  // Short right shackle link
  drawChain(31, 11, 0.16 + sw * (0.15 + r * 0.12), 1);

  c.restore();
}
function houndHead37(c,t,phase,broken){
  c.save();
  c.lineJoin='round';
  c.lineCap='round';
  const rage=phase===2;
  const sw=Math.sin(t*3.1);
  const sw2=Math.cos(t*2.3);
  const pls=0.5+0.5*Math.sin(t*(rage?10:3.4));
  const jaw=rage?2.1+Math.sin(t*12)*0.9:0.4+Math.sin(t*2.6)*0.5;
  const out='#130d1a';

  function poly(pts,fill,stroke,lw){
    c.beginPath();
    c.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);
    c.closePath();
    if(fill){c.fillStyle=fill;c.fill();}
    if(stroke!==null){
      c.strokeStyle=stroke||out;
      c.lineWidth=lw!==undefined?lw:2.3;
      c.stroke();
    }
  }

  // Trailing thorn vines (back)
  poly([[-14,-10],[-28,-16+sw*2.2],[-38,-8+sw*3.4],[-26,-6+sw*1.8],[-35,6+sw2*2.8],[-22,5+sw2*1.5],[-12,2]],'#5c1024');
  poly([[-12,2],[-26,9+sw2*2.2],[-34,19+sw*3],[-20,16+sw*1.4],[-10,12]],'#3a0a18');
  poly([[-28,-14+sw*2],[-33,-22+sw*2.8],[-24,-15+sw*1.6]],'#a61c38',out,1.8);
  poly([[-24,13+sw2*1.8],[-30,18+sw*2.5],[-21,15+sw*1.2]],'#a61c38',out,1.8);

  // Back toxic lime sprouts
  poly([[-18,-18],[-28,-32+sw*2],[-19,-26+sw],[-22,-36+sw2*2],[-11,-22]],'#9dff2a');
  poly([[-18,-19],[-24,-29+sw*1.6],[-14,-23]],'#d9ff7a',null);

  // Far ear (right-rear)
  poly([[3,-15],[12,-35],[18,-28],[15,-14]],'#1c3b26');
  poly([[6,-16],[12,-31],[15,-25],[12,-15]],'#4a0e20',null);
  poly([[11,-32],[19,-37],[15,-27]],'#b8203c',out,1.9);

  // Wild back thorn mane
  poly([[-15,-14],[-26,-22+sw],[-19,-6],[-30,-2+sw2],[-18,6],[-25,15+sw],[-10,15],[0,15],[-2,-12]],'#22472d');
  poly([[-14,-12],[-23,-19+sw],[-17,-6],[-26,-1+sw2],[-15,6],[-8,12],[-6,-10]],'#36693f',null);

  // Neck base at (0,15)
  poly([[-10,11],[8,11],[6,18],[-8,18]],'#173020');
  poly([[-6,12],[4,12],[3,17],[-5,17]],'#2c5737',null);

  // Lower jaw & fangs
  poly([[2,6],[24,7+jaw],[21,12+jaw],[9,13+jaw],[-1,12]],'#1f422a');
  poly([[5,8],[22,8+jaw],[19,11+jaw],[8,11+jaw]],'#356640',null);
  poly([[15,7+jaw],[18,3+jaw],[20,7+jaw]],'#f2f7d4',out,1.6);
  poly([[9,7+jaw],[11,4+jaw],[13,7+jaw]],'#e0ebba',out,1.5);

  // Main wolf skull & long snout
  poly([[-15,-8],[-9,-17],[5,-16],[16,-9],[32,-3],[30,3],[23,6],[13,5],[5,10],[-8,11],[-16,2]],'#2d5e39');
  // Shadow facet under cheek/snout
  poly([[-15,2],[-8,11],[5,10],[13,5],[23,6],[29,2],[16,1],[4,4],[-8,4]],'#183823',null);
  // Highlight facet on bridge & brow
  poly([[-8,-15],[4,-14],[14,-8],[28,-3],[16,-4],[4,-10],[-7,-11]],'#4e8f52',null);

  // Upper fangs
  poly([[21,4],[23,9],[26,3]],'#f7fce0',out,1.6);
  poly([[14,4],[16,8],[18,4]],'#e5f0c0',out,1.5);

  // Wolf nose
  poly([[28,-4],[34,-2],[32,2],[27,1]],'#1a0d1c');
  poly([[29,-3],[32,-2],[30,-1]],'#7d4c75',null);

  // Crimson thorn crown & headdress
  if(broken){
    poly([[-10,-16],[-4,-38],[2,-26],[7,-31],[12,-15],[3,-16]],'#9e1934');
    poly([[-7,-16],[-3,-33],[1,-24],[4,-16]],'#d9324e',null);
    // Chipped gap glowing sap
    poly([[2,-26],[7,-31],[5,-21],[1,-22]],'#b5ff33',out,1.6);
  }else{
    poly([[-10,-16],[-5,-45],[3,-28],[12,-42],[14,-23],[10,-14],[0,-16]],'#9e1934');
    poly([[-7,-16],[-4,-39],[2,-26],[9,-37],[10,-22],[5,-15]],'#d9324e',null);
  }
  // Crown moss & lime sprout
  poly([[-4,-20],[2,-34+sw*1.2],[6,-22],[11,-29+sw2*1.4],[8,-17]],'#a6ff2e');
  poly([[-1,-21],[2,-30+sw],[5,-21]],'#e2ff8a',null);

  // Crimson armor brow & cheek markings
  if(broken){
    poly([[-4,-13],[9,-12],[14,-7],[10,-4],[2,-6],[-5,-8]],'#a81b36');
    poly([[12,-8],[19,-5],[16,-2],[10,-5]],'#781126',out,1.7);
    // Damage crack with lime glow
    poly([[7,-11],[10,-7],[8,-4],[11,-6],[12,-10]],'#b8ff38',null);
  }else{
    poly([[-5,-13],[10,-12],[20,-6],[16,-3],[4,-6],[-6,-8]],'#a81b36');
    poly([[-2,-12],[9,-11],[17,-6],[11,-5],[2,-8]],'#de3552',null);
  }
  // Crimson cheek war-markings
  poly([[-2,1],[8,-1],[13,2],[4,5],[-4,5]],'#b81d3a',out,1.8);
  poly([[16,-2],[24,-2],[22,1],[15,1]],'#c92442',null);

  // Near ear (left-front, tall & thorned)
  if(broken){
    poly([[-14,-11],[-21,-32],[-13,-28],[-10,-34],[-4,-15]],'#2a5735');
    poly([[-13,-13],[-18,-28],[-11,-24],[-7,-15]],'#5c1024',null);
  }else{
    poly([[-14,-11],[-22,-41],[-11,-31],[-3,-14]],'#2a5735');
    poly([[-13,-13],[-19,-35],[-11,-27],[-6,-14]],'#5c1024',null);
  }
  // Ear thorns
  poly([[-17,-24],[-26,-27],[-18,-19]],'#b51e3a',out,1.8);
  poly([[-15,-16],[-23,-17],[-15,-12]],'#b51e3a',out,1.8);

  // Foreground wild thorn mane & lime cheek sprout
  poly([[-15,-6],[-26,-2+sw],[-17,4],[-24,13+sw2],[-10,14],[-6,6]],'#8f1730');
  poly([[-14,-4],[-21,0+sw],[-15,5],[-19,11+sw2],[-10,11],[-8,5]],'#cc2d48',null);
  poly([[-11,5],[-20,9+sw*1.5],[-13,12],[-17,18+sw2*1.5],[-7,14]],'#9dff2a');

  // Glowing eye
  poly([[6,-7],[15,-6],[13,-1],[6,-2]],'#130d1a',out,1.8);
  c.save();
  const eyeCol=rage?'#ff2a4b':'#b8ff2e';
  const coreCol=rage?'#fff29c':'#f2ffad';
  c.shadowColor=eyeCol;
  c.shadowBlur=rage?14+pls*10:6+pls*4;
  poly([[7,-6],[14,-5.5],[12.5,-2],[7.5,-2.5]],eyeCol,null);
  poly([[9,-5.2],[12.5,-4.8],[11.5,-2.8],[9.2,-3]],coreCol,null);
  // Rage eye flare
  if(rage){
    poly([[10,-5],[21,-8-pls*2],[13,-3.5],[19,-1+pls],[10,-3]],'rgba(255,60,90,0.65)',null);
  }
  c.restore();

  // Sharp slit pupil
  poly([[10.5,-5.5],[11.6,-5.5],[11.2,-2.4],[10.3,-2.4]],'#130d1a',null);

  c.restore();
}
function houndBack37(c, t, phase) {
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const rage = phase === 2 ? 1 : 0;
  const amp = 1 + rage * 0.22;
  const sp = 2.7 + rage * 2.1;
  const w1 = Math.sin(t * sp);
  const w2 = Math.cos(t * sp * 1.25 + 0.9);
  const w3 = Math.sin(t * sp * 0.85 - 1.2);
  const pulse = 0.5 + 0.5 * Math.sin(t * (4 + rage * 4));

  function poly(pts, fill, lw, stroke) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (lw !== 0) {
      c.lineWidth = lw || 2.3;
      c.strokeStyle = stroke || '#130d1a';
      c.stroke();
    }
  }

  // Rage ambient glow behind mantle
  const g = c.createRadialGradient(-24, 6, 4, -28, 10, 56 * amp);
  g.addColorStop(0, rage ? 'rgba(224,38,76,0.38)' : 'rgba(154,255,46,0.16)');
  g.addColorStop(0.55, rage ? 'rgba(176,255,36,0.22)' : 'rgba(154,255,46,0.06)');
  g.addColorStop(1, 'rgba(19,13,26,0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(-26, 8, 56 * amp, 0, Math.PI * 2);
  c.fill();

  // Lower trailing thorn vines (left silhouette x -65..0, y 14..72)
  const v1x = -58 - w1 * 6 * amp;
  const v1y = 66 + w2 * 4 * amp;
  poly([
    [-12, 18], [-32, 34], [-46 + w2 * 3, 48], [v1x, v1y],
    [-40 + w1 * 2, 58], [-32, 62], [-26, 46], [-8, 34]
  ], '#183825');
  poly([
    [-14, 24], [-34, 42], [v1x + 4, v1y - 2], [-38 + w1 * 2, 54], [-22, 42]
  ], '#102418', 0);
  poly([
    [-28, 36], [-39 + w2 * 2, 46], [-45 + w2 * 2, 40], [-34, 34]
  ], '#c41d42', 1.8);

  const v2x = -63 - w2 * 3 * amp;
  const v2y = 44 + w1 * 5 * amp;
  poly([
    [-16, 8], [-38, 18], [-52, 28 + w1 * 3], [v2x, v2y],
    [-46, 38 + w3 * 3], [-30, 32], [-12, 22]
  ], '#234f33');
  poly([
    [-20, 12], [-42, 24], [v2x + 6, v2y - 3], [-44, 31 + w1 * 2]
  ], '#357348', 0);
  poly([
    [-42, 22], [-54, 18 + w1 * 2], [-48, 28 + w1 * 2]
  ], '#df264e', 2.0);

  // Wild crimson thorn spikes & forest moss mane (left upper x -64..-6, y -39..24)
  const m1x = -56 - rage * 7 + w3 * 3;
  const m1y = -34 - rage * 5 + w1 * 3;
  poly([
    [-10, -16], [-32, -28], [m1x, m1y], [-42, -12], [-58 - rage * 5, -2 + w2 * 3],
    [-40, 8], [-54 - rage * 4, 20 + w1 * 3], [-24, 16], [-8, 4]
  ], '#255235');
  poly([
    [-12, -14], [-34, -22], [m1x + 8, m1y + 5], [-38, -8], [-22, -2]
  ], '#3b7d4e', 0);
  poly([
    [-40, 4], [-52 - rage * 3, 18 + w1 * 3], [-24, 14], [-14, 4]
  ], '#142c1e', 0);

  // Sharp crimson briar spines piercing through the mane
  poly([
    [-14, -20], [-28, -36 - rage * 4 + w2 * 2], [-22, -16], [-38, -22],
    [-62 - rage * 3, -12 + w1 * 3], [-36, -6], [-12, -8]
  ], '#9e1938');
  poly([
    [-20, -24], [-28, -35 - rage * 4 + w2 * 2], [-24, -18]
  ], '#ff3b63', 0);
  poly([
    [-34, -12], [-60 - rage * 3, -12 + w1 * 3], [-38, -9]
  ], '#ff4a6e', 0);

  // Right-side forward shoulder bramble crest (x 20..40, y -28..24)
  const rx = 36 + rage * 4 + w2 * 2;
  const ry = -18 - rage * 4 + w1 * 2;
  poly([
    [16, -8], [26, -24 - rage * 3], [rx, ry], [32, -4],
    [39 + rage * 1, 8 + w3 * 2], [28, 16], [16, 12]
  ], '#234f33');
  poly([
    [18, -6], [28, -19 - rage * 2], [rx - 3, ry + 3], [26, -2]
  ], '#3c8050', 0);
  poly([
    [22, -2], [38 + rage * 2, -6 + w1 * 2], [28, 6]
  ], '#c91f45', 2.1);
  poly([
    [25, -1], [35 + rage * 2, -5 + w1 * 2], [28, 2]
  ], '#ff4d70', 0);

  // Contrasting toxic lime sprouts with glow
  c.save();
  c.shadowColor = '#a6ff24';
  c.shadowBlur = (rage ? 14 : 7) + pulse * 5;

  // Upper-left lime sprout
  poly([
    [-30, -14], [-42 - w1 * 2, -32 - rage * 3], [-34, -20],
    [-48 - w2 * 2, -20], [-30, -10]
  ], '#b8ff29', 2.1);
  poly([
    [-32, -16], [-40 - w1 * 2, -29 - rage * 3], [-34, -18]
  ], '#eaff99', 0);

  // Lower-left vine lime sprout
  poly([
    [-36, 36], [-52 - w2 * 2, 48 + w1 * 2], [-42, 44],
    [-46 - w1 * 2, 58 + w3 * 2], [-34, 44]
  ], '#b8ff29', 2.1);
  poly([
    [-38, 39], [-49 - w2 * 2, 47 + w1 * 2], [-40, 42]
  ], '#eaff99', 0);

  // Right shoulder lime sprout
  poly([
    [24, 4], [36 + w1 * 2, 16 + rage * 2], [29, 10],
    [34 + w2 * 2, 22 + rage * 2], [22, 12]
  ], '#b8ff29', 2.1);
  poly([
    [25, 6], [34 + w1 * 2, 15 + rage * 2], [27, 10]
  ], '#eaff99', 0);

  c.restore();
  c.restore();
}
function gildHead37(c,t,phase,broken){
  c.save();
  const sw=Math.sin(t*3.1),sw2=Math.cos(t*4.2+0.7),rage=phase===2;
  const poly=(pts,fill,stroke='#130d1a',lw=2.3,close=true)=>{
    c.beginPath();
    c.moveTo(pts[0][0],pts[0][1]);
    for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);
    if(close)c.closePath();
    if(fill){c.fillStyle=fill;c.fill();}
    if(stroke&&lw>0){c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke();}
  };
  const bell=(x,y,r,ang)=>{
    c.save();c.translate(x,y);c.rotate(ang);
    poly([[-r,-r*0.2],[0,-r*1.1],[r,-r*0.2],[r*0.75,r*0.85],[-r*0.75,r*0.85]],'#f4be3a');
    poly([[0,-r*1.0],[r*0.85,-r*0.15],[r*0.55,r*0.75],[0,r*0.3]],'#fff1a8',null,0);
    poly([[-r*0.7,r*0.15],[r*0.7,r*0.15]],null,'#130d1a',1.6,false);
    poly([[-r*0.25,r*0.7],[r*0.25,r*0.7],[0,r*1.15]],'#c98212','#130d1a',1.4);
    c.restore();
  };
  const coin=(x,y,r)=>{
    poly([[x-r,y],[x,y-r*1.1],[x+r,y],[x,y+r*1.1]],'#f7c948','#130d1a',1.7);
    poly([[x,y-r*0.7],[x+r*0.55,y],[x,y+r*0.7]],'#fff4ba',null,0);
  };

  // Peacock fan cape & magenta silk backdrop
  const fanPts=[
    [-8,16],[-26,15],[-36,5+sw*1.2],[-37,-10+sw*1.5],[-30,-23+sw*1.2],
    [-16,-30],[-2,-28],[12,-24],[24,-12-sw*0.8],[27,4-sw*0.8],[18,16]
  ];
  poly(fanPts,'#5e0c3f');
  poly([[-34,4+sw*1.2],[-34,-9+sw*1.5],[-27,-20+sw*1.2],[-14,-26],[-2,-14],[-10,12]],'#87165c',null,0);
  poly([[2,-24],[12,-21],[21,-10-sw*0.8],[24,3-sw*0.8],[14,13],[4,2]],'#3d0629',null,0);

  // Gleaming gold peacock fan spines & feather eyes
  const rays=[[-32,-4+sw*1.2],[-28,-17+sw*1.1],[-17,-25+sw*0.6],[-3,-26],[11,-21-sw*0.5],[21,-9-sw*0.8]];
  for(let i=0;i<rays.length;i++){
    const [rx,ry]=rays[i];
    poly([[-3,8],[rx*0.82-2,ry*0.82],[rx,ry],[rx*0.82+2.5,ry*0.82+2]],i%2?'#f4be3a':'#d9951c','#130d1a',1.7);
    poly([[rx*0.75,ry*0.75],[rx*0.92,ry*0.92],[rx*0.78+1.5,ry*0.78+1.5]],'#fff2b0',null,0);
    coin(rx*0.96,ry*0.96,2.8);
  }

  // Rear curved jester horn (sweeping back-left)
  const h1=[
    [-6,-12],[-16,-22],[-28,-29+sw*1.4],[-36,-39+sw*2.2],[-31,-44+sw*2.4],
    [-22,-39+sw*1.8],[-14,-30+sw*0.8],[-3,-18]
  ];
  poly(h1,'#7d1253');
  poly([[-16,-22],[-27,-29+sw*1.4],[-34,-39+sw*2.2],[-29,-42+sw*2.3],[-20,-34+sw*1.4],[-10,-23]],'#f2bc38',null,0);
  poly([[-25,-34+sw*1.6],[-31,-42+sw*2.3],[-27,-41+sw*2.2],[-20,-33+sw*1.4]],'#fff2ad',null,0);
  poly(h1,null,'#130d1a',2.3);
  bell(-35,-41+sw*2.3,3.8,-0.45+sw2*0.18);

  // Front sweeping jester horn (curving high right)
  const h2=[
    [-2,-15],[5,-28],[17,-38-sw*1.2],[30,-42-sw*2.0],[33,-34-sw*1.8],
    [24,-33-sw*1.4],[14,-25-sw*0.6],[9,-13]
  ];
  poly(h2,'#6b0f47');
  poly([[0,-16],[7,-28],[18,-37-sw*1.2],[29,-40-sw*2.0],[24,-34-sw*1.4],[12,-24-sw*0.6],[6,-14]],'#f5c242',null,0);
  poly([[8,-27],[19,-36-sw*1.2],[28,-39-sw*2.0],[22,-36-sw*1.5],[12,-28]],'#fff4ba',null,0);
  poly(h2,null,'#130d1a',2.3);
  bell(32,-34-sw*1.8,4.0,0.35-sw2*0.2);

  // Neck & jagged jester collar at (0,15)
  poly([[-6,10],[6,10],[5,19],[-5,19]],'#24132e');
  poly([[-16,13],[-8,11],[0,18],[9,11],[17,14],[11,20],[0,19],[-11,20]],'#851458');
  poly([[-8,11],[0,18],[9,11],[4,19],[-4,19]],'#f2be3c','#130d1a',1.8);
  coin(-13,17+sw2*0.6,2.5);
  coin(14,17-sw2*0.6,2.5);

  // Sinister porcelain-gold jester mask (x -16..15, y -17..15, facing right)
  const maskPts=broken?[
    [-13,-12],[-6,-16],[6,-16],[14,-9],[15,-1],[13,7],[7,14],[-2,15],[-11,11],[-15,2],[-15,-6],[-11,-7],[-14,-10]
  ]:[
    [-14,-11],[-6,-17],[6,-17],[14,-9],[15,-1],[13,7],[7,14],[-2,15],[-11,11],[-15,2],[-15,-6]
  ];
  poly(maskPts,'#f2c149');
  // Shadow facet (left/back)
  poly([[-14,-9],[-6,-16],[-4,-2],[-8,11],[-2,15],[-11,11],[-15,2]],'#bf7e18',null,0);
  // Bright porcelain-gold highlight facet (right brow & cheek)
  poly([[1,-15],[6,-16],[13,-9],[14,-1],[9,3],[5,-6]],'#fff3bc',null,0);
  poly([[8,2],[13,0],[12,6],[6,11],[4,8]],'#ffe894',null,0);
  // Re-stroke mask outline cleanly
  poly(maskPts,null,'#130d1a',2.3);

  // Broken chipped armor & dark fracture lines
  if(broken){
    poly([[-14,-11],[-9,-15],[-7,-10],[-11,-7]],'#1b1024','#130d1a',1.8);
    poly([[-9,-10],[-4,-6],[-6,-1],[-2,2]],null,'#130d1a',1.8,false);
    poly([[-4,-6],[1,-8]],null,'#130d1a',1.4,false);
    poly([[8,8],[11,5],[13,6]],null,'#130d1a',1.5,false);
  }

  // Deep magenta harlequin diamond markings
  poly([[-6,-9],[-2,-13],[1,-9],[-2,-5]],'#7d1152','#130d1a',1.4);
  poly([[7,-8],[10,-12],[13,-8],[10,-4]],'#7d1152','#130d1a',1.4);
  poly([[-4,1],[-1,-2],[1,2],[-2,5]],'#7d1152',null,0);

  // Angular brow & hooked jester nose (facing right)
  poly([[-10,-8],[2,-6],[13,-7],[12,-10],[1,-9],[-9,-11]],'#c98618','#130d1a',1.8);
  poly([[5,-5],[15,-2],[11,2],[6,1]],'#f7ca52','#130d1a',1.8);
  poly([[7,-4],[14,-2],[10,-1]],'#fff5c4',null,0);

  // Sinister carved smiling mouth
  poly([[-6,5],[2,7],[10,4],[13,2],[11,7],[3,11],[-5,9]],'#1a0b24','#130d1a',2.0);
  poly([[-3,6],[1,7.5],[5,6.5],[9,5],[8,7.5],[2,9],[-3,7.8]],'#fff4cf',null,0);
  poly([[1,7],[1,9.2]],null,'#130d1a',1.3,false);
  poly([[5,6.3],[5,8.6]],null,'#130d1a',1.3,false);

  // Glowing sinister eyes (amplified in phase===2)
  const pulse=0.82+0.18*Math.sin(t*(rage?11:5));
  c.save();
  c.shadowColor=rage?'#ff2e55':'#ffea75';
  c.shadowBlur=rage?14*pulse:6*pulse;
  const eyeCol=rage?'#ff3b62':'#fff28c';
  const eyeCore=rage?'#ffe6ec':'#ffffff';
  poly([[-8,-4],[-1,-5],[0,-2],[-6,-1]],eyeCol,'#130d1a',1.5);
  poly([[5,-5],[12,-4],[11,-1],[6,-2]],eyeCol,'#130d1a',1.5);
  poly([[-6,-3.5],[-2,-4],[-2,-2.2]],eyeCore,null,0);
  poly([[7,-4],[11,-3.2],[9.5,-1.8]],eyeCore,null,0);
  if(rage){
    c.globalAlpha=0.38*pulse;
    poly([[-11,-5],[2,-7],[1,-1],[-9,1]],'#ff2e55',null,0);
    poly([[3,-7],[15,-5],[13,1],[4,-1]],'#ff2e55',null,0);
  }
  c.restore();

  // Golden crown diadem & central magenta gem
  poly([[-9,-13],[-3,-20],[2,-15],[8,-19],[11,-12],[4,-13],[-3,-14]],'#f5c445','#130d1a',2.1);
  poly([[-3,-19],[0,-15],[7,-18],[5,-14],[-1,-14]],'#fff4bc',null,0);
  poly([[-1,-15],[2,-18],[5,-15],[2,-12]],rage?'#ff3366':'#a6196e','#130d1a',1.5);
  c.restore();
}
function gildBack37(c,t,phase){
c.save();
c.lineJoin='round';
c.lineCap='round';
const r=phase===2?1:0;
const amp=1+r*0.24;
const spd=r?5.4:3.1;
const s1=Math.sin(t*spd);
const s2=Math.cos(t*spd*0.85+0.7);
const s3=Math.sin(t*spd*1.35+1.6);
const poly=(p,f,st)=>{
c.beginPath();
c.moveTo(p[0][0],p[0][1]);
for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);
c.closePath();
if(f){c.fillStyle=f;c.fill();}
if(st!==false){c.strokeStyle='#130d1a';c.lineWidth=2.3;c.stroke();}
};
const grd=c.createRadialGradient(-28,4,6,-26,8,64*amp);
grd.addColorStop(0,r?'rgba(255,214,74,0.42)':'rgba(245,190,66,0.22)');
grd.addColorStop(0.6,r?'rgba(220,38,127,0.26)':'rgba(150,22,92,0.12)');
grd.addColorStop(1,'rgba(19,13,26,0)');
c.fillStyle=grd;
c.beginPath();
c.arc(-26,6,64*amp,0,Math.PI*2);
c.fill();

const rf=s2*3.5*amp;
poly([[16,-14],[31+r*4,-26+rf],[40+r*5,-16+rf*1.2],[34+r*3,-4+rf*0.6],[18,-2]],'#7d124c');
poly([[18,-12],[30+r*3,-22+rf],[36+r*4,-15+rf],[28,-9]],'#c92478',false);
poly([[18,-4],[35+r*4,-1+rf*0.8],[39+r*4,14+rf],[28+r*2,23+rf*0.5],[17,12]],'#520c36');
poly([[20,0],[34+r*3,2+rf*0.7],[35+r*3,11+rf*0.9],[23,9]],'#e3a82b');
const bx=39+r*5+s3*2.2,by=-15+rf*1.2;
poly([[bx-3,by-3],[bx+3,by-3],[bx+4,by+3],[bx,by+5],[bx-4,by+3]],'#ffd859');
poly([[bx-2,by-2],[bx+1,by-2],[bx,by+1]],'#fff7c2',false);

const f1=s1*5.5*amp,f2=s2*6.5*amp,f3=s3*5*amp;
poly([[-10,-16],[-44-r*6,-38-r*4+f1*0.6],[-62-r*6,-22+f1],[-54-r*4,10+f2*0.7],[-14,14]],'#4a0b31');
poly([[-14,-10],[-42-r*5,-32-r*3+f1*0.6],[-56-r*5,-19+f1],[-46-r*3,-2+f1*0.5]],'#9e1961',false);

poly([[-14,2],[-56-r*6,4+f2*0.6],[-66-r*5,36+f2],[-52-r*4,67+r*4+f3],[-26,72+r*3+f2*0.4],[-10,50]],'#6e1146');
poly([[-16,8],[-50-r*5,12+f2*0.6],[-59-r*4,37+f2],[-46-r*3,61+r*3+f3],[-28,63+r*2+f2*0.4],[-16,42]],'#a61c66',false);
poly([[-18,12],[-46-r*4,18+f2*0.6],[-52-r*3,38+f2],[-36,52+f3*0.7],[-22,36]],'#d93285',false);
poly([[-14,24],[-34,36+f2*0.5],[-42,63+r*3+f3],[-26,71+r*3+f2*0.4],[-12,50]],'#3a0826',false);

const feathers=[
[-58-r*6,-28-r*4+f1*0.8,-18,-14],
[-65-r*6,-6+f1*0.9,-18,-4],
[-63-r*5,19+f2*0.9,-17,8],
[-53-r*4,46+f3*0.9,-16,22]
];
for(let i=0;i<feathers.length;i++){
const [tx,ty,ox,oy]=feathers[i];
const mx=(tx+ox)*0.5,my=(ty+oy)*0.5-3;
poly([[ox,oy],[mx-2,my-4],[tx,ty],[mx+2,my+4]],'#e5a524');
poly([[ox,oy],[mx,my-2],[tx,ty]],'#fff0a3',false);
const ex=tx+2,ey=ty;
poly([[ex-7,ey-4],[ex,ey-8],[ex+7,ey-3],[ex+5,ey+5],[ex-2,ey+7],[ex-8,ey+2]],'#f7c942');
poly([[ex-4,ey-2],[ex,ey-5],[ex+4,ey-1],[ex+1,ey+4],[ex-4,ey+2]],r?'#ff3898':'#8c1456');
poly([[ex-2,ey-1],[ex+1,ey-2],[ex+2,ey+1],[ex-1,ey+2]],'#fff5bd',false);
}

const hx=-46-r*5+s2*2.5,hy=-36-r*3+f1*0.5;
poly([[-12,-14],[-26,-32-r*2+f1*0.3],[hx,hy],[-36-r*3,-16+f1*0.3],[-14,-6]],'#d9941c');
poly([[-14,-13],[-26,-28-r*2+f1*0.3],[hx+3,hy+2],[-32-r*2,-18+f1*0.3]],'#ffe478',false);
poly([[hx-4,hy-4],[hx+4,hy-4],[hx+5,hy+3],[hx,hy+6],[hx-5,hy+3]],'#ffd44d');
poly([[hx-2,hy-2],[hx+2,hy-2],[hx,hy+2]],'#fffbe0',false);

const coins=[
[-56-r*4,55+f3,4.2],
[-43-r*2,66+r*2+f3*0.8,4.6],
[-29,69+r*2+f2*0.5,4.2],
[-48-r*3,31+f2*0.7,3.8]
];
for(let i=0;i<coins.length;i++){
const [cx,cy,rad]=coins[i];
const sw=Math.sin(t*spd*1.5+i)*2;
poly([[cx-rad+sw,cy-1],[cx+sw,cy-rad],[cx+rad+sw,cy-1],[cx+rad*0.7+sw,cy+rad],[cx-rad*0.7+sw,cy+rad]],'#f5c038');
poly([[cx-rad*0.4+sw,cy-rad*0.5],[cx+rad*0.4+sw,cy-rad*0.4],[cx+sw,cy+rad*0.3]],'#fff6bd',false);
}

poly([[-18,-10],[-32,-2+f1*0.3],[-36,16+f2*0.4],[-22,20+f2*0.2],[-14,4]],'#f0b62e');
poly([[-18,-8],[-29,-1+f1*0.3],[-31,11+f2*0.3],[-20,9]],'#ffeb91',false);
if(r){
c.strokeStyle='#fff3a8';
c.lineWidth=1.8;
c.beginPath();
c.moveTo(-62,36+f2);
c.lineTo(-48,65+f3);
c.lineTo(-26,71+f2*0.4);
c.stroke();
}
c.restore();
}
const elite37={
 cantor:[cantorHead37,cantorBack37,1.2,'#c4a7ff'],
 warden:[wardenHead37,wardenBack37,1.39,'#ff7231'],
 hound:[houndHead37,houndBack37,1.21,'#9ef74e'],
 gild:[gildHead37,gildBack37,1.19,'#fff17e']
};
function crest35(c,code,t,phase,broken){
 if(elite37[code])return elite37[code][0](c,t,phase,broken);
c.save();
var ink='#0e0a18',p2=phase===2,s1=Math.sin(t*3.2),s2=Math.cos(t*4.5),pulse=0.65+0.35*Math.sin(t*6.5);
c.lineJoin='round';
c.lineCap='round';
function poly(pts,fill,lw){
c.beginPath();
c.moveTo(pts[0],pts[1]);
for(var i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
c.closePath();
if(fill){c.fillStyle=fill;c.fill();}
if(lw!==0){c.strokeStyle=ink;c.lineWidth=lw||2.2;c.stroke();}
}
function glowEye(x,y,rx,ry,col,core){
c.save();
c.shadowColor=col;
c.shadowBlur=p2?14:8;
c.fillStyle=col;
c.beginPath();
c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
c.fill();
c.fillStyle=core||'#ffffff';
c.beginPath();
c.ellipse(x+rx*0.18,y-ry*0.1,rx*0.45,ry*0.45,0,0,Math.PI*2);
c.fill();
c.restore();
}
function cracks(pts,hi){
if(!broken)return;
c.save();
c.strokeStyle=ink;
c.lineWidth=1.9;
c.beginPath();
for(var i=0;i<pts.length;i++){
var p=pts[i];
c.moveTo(p[0],p[1]);
for(var j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
}
c.stroke();
c.strokeStyle=hi||'rgba(255,255,255,0.45)';
c.lineWidth=0.9;
c.beginPath();
for(var k=0;k<pts.length;k++){
var q=pts[k];
c.moveTo(q[0]+0.8,q[1]+0.6);
for(var m=2;m<q.length;m+=2)c.lineTo(q[m]+0.8,q[m+1]+0.6);
}
c.stroke();
c.restore();
}
if(code==='tide'){
var sway=s1*2.4;
if(p2){
c.save();
c.globalAlpha=0.28*pulse;
c.fillStyle='#24f0d0';
c.beginPath();
c.arc(2,-22,38,0,Math.PI*2);
c.fill();
c.restore();
}
poly([-38,-14,-22,-32,-8,-24,10,-28,28,-30,40,-16,24,-8,-24,-8],'#123c4a',2.2);
poly([-34,-14,-18,-27,-4,-21,14,-24,33,-16,18,-10,-18,-10],'#1c5c6b',0);
poly([-28,-22,-36,-44+sway,-20,-34,-16,-56-sway*0.6,-6,-34,2,-58+sway*0.5,10,-34,22,-52-sway*0.5,20,-30,34,-42+sway,26,-20],'#d94b64',2.2);
poly([-16,-56-sway*0.6,-10,-38,2,-58+sway*0.5,7,-38,22,-52-sway*0.5,16,-32,-18,-32],'#ff7a8a',0);
poly([-16,-14,-14,8,-4,14,12,13,18,3,15,-12,4,-18,-10,-18],'#1b6e78',2.2);
poly([-13,-12,-11,6,-2,11,9,10,14,2,12,-10,2,-15,-8,-15],'#2d9aa0',0);
poly([-6,-14,10,-14,18,-4,15,8,4,13,-7,9,-10,-4],'#d8a436',2.2);
poly([-2,-12,9,-12,15,-3,12,6,3,10,-4,6,-6,-3],'#f4cf63',0);
poly([13,-2,21,-5,18,3,13,4],'#f4cf63',2.2);
c.strokeStyle=ink;
c.lineWidth=1.8;
c.beginPath();
c.moveTo(0,-8);c.lineTo(12,-6);
c.moveTo(-2,4);c.lineTo(11,5);
c.stroke();
glowEye(6,-3,4.2,2.6,p2?'#ff3b6b':'#3ef7dc','#ffffff');
if(p2){
c.strokeStyle='#3ef7dc';
c.lineWidth=1.6;
c.beginPath();
c.moveTo(2,-56+sway*0.5);c.lineTo(2,-36);
c.moveTo(-16,-52-sway*0.5);c.lineTo(-10,-34);
c.stroke();
}
poly([-32,-14,-40,-32,-18,-22,-7,-33,11,-34,25,-23,41,-30,32,-11,11,-15,-4,-17],'#0c263e',2.2);
poly([-33,-18,-36,-26,-21,-18,-3,-20,20,-19,36,-24,32,-17,10,-17,-8,-19],'#eeb447',0);
poly([-4,-18,2,-29,9,-20,5,-14],'#f1c058',2);
poly([4,3,20,0,16,11,9,16,-2,10],'#161826',1.8);
for(let i=0;i<4;i++)poly([2+i*4,4-i*.55,6+i*4,4-i*.55,4+i*4,9-i*.65],'#fff5b6',0);
poly([-11,1,-25,-11,-17,3,-26,3,-12,10,-3,9],'#d7963f',1.7);
glowEye(6,-4,4.6,2.5,p2?'#ff3b6b':'#3ef7dc','#ffffff');
cracks([[-4,-13,2,-4,-2,4,6,11],[10,-11,6,-2,13,5],[-14,-22,-8,-14,-12,-6]],'#8ff7e8');
}else if(code==='stag'){
var rime=s1*1.8;
for(const d of [-1,1]){
 c.save();c.scale(d,1);
 poly([1,-10,5,-29,12,-36,13,-28,19,-44,22,-34,37,-46,34,-37,46,-38,31,-28,20,-24,13,-11],'#6195c6',2.4);
 poly([3,-12,9,-27,23,-32,13,-23,10,-14],'#eaffff',0);
 c.restore()
}
if(p2){
c.save();
c.globalAlpha=0.3*pulse;
c.fillStyle='#72e8ff';
c.beginPath();
c.arc(0,-24,40,0,Math.PI*2);
c.fill();
c.restore();
}
poly([-10,-16,-24,-30,-38,-36+rime,-28,-42+rime,-36,-56,-22,-44,-18,-58,-12,-38,-22,-26,-6,-16],'#7fd8f5',2.2);
poly([-24,-30,-34,-37+rime,-26,-43+rime,-32,-53,-20,-42,-17,-54,-14,-37,-19,-26],'#d8f7ff',0);
poly([6,-16,20,-30,36,-36-rime,26,-42-rime,38,-56,22,-44,18,-58,10,-38,18,-26,4,-16],'#7fd8f5',2.2);
poly([18,-30,31,-37-rime,24,-43-rime,33,-53,20,-42,17,-54,12,-37,16,-26],'#d8f7ff',0);
poly([-16,-14,-14,4,-6,13,6,14,19,8,21,-1,14,-12,4,-18,-10,-18],'#dce8f2',2.2);
poly([-13,-13,-10,2,-3,9,6,10,16,5,17,-1,11,-10,2,-15,-8,-15],'#f7fbff',0);
poly([2,2,18,3,16,10,5,12,-2,8],'#b3c8db',2.2);
poly([6,-8,14,-6,13,1,4,0],'#0e0a18',0);
glowEye(9,-4,3.8,2.5,p2?'#ff4477':'#4de8ff','#ffffff');
c.strokeStyle=ink;
c.lineWidth=1.8;
c.beginPath();
c.moveTo(14,4);c.lineTo(14,10);
c.moveTo(10,5);c.lineTo(10,11);
c.moveTo(6,6);c.lineTo(6,11);
c.stroke();
if(p2){
poly([-6,-18,0,-34,6,-18],'#a6f3ff',2.2);
glowEye(0,-24,2.4,4.4,'#5ceeff','#ffffff');
}
poly([7,-2,14,-8,25,6,26,17,17,19,5,11],'#d9e5eb',2);
poly([14,-6,24,6,21,10,12,1],'#ffffff',0);
poly([21,10,26,8,25,16,21,15],'#171726',0);
poly([-13,-12,-20,-31,-8,-23,-2,-38,5,-23,15,-32,11,-14,1,-10],'#cf8835',2);
poly([-10,-16,-14,-24,-6,-19,-2,-31,2,-19,10,-24,7,-16,-1,-14],'#ffe787',0);
glowEye(0,-19,2.5,4,'#73dcfd','#ffffff');
glowEye(9,-4,4,2.6,p2?'#ff4477':'#4de8ff','#ffffff');
cracks([[-8,-16,-2,-7,-7,2,1,11],[12,-11,6,-4,14,2],[-20,-32,-14,-24]],'#a8f1ff');
}else if(code==='moth'){
var fl=s2*3.2;
poly([-8,-15,-22,-32+fl,-14,-36+fl,-4,-22],'#6b3594',2.2);
poly([-18,-31+fl,-13,-34+fl,-6,-23,-11,-21],'#b46be6',0);
poly([4,-16,18,-34-fl,24,-28-fl,10,-18],'#6b3594',2.2);
poly([15,-31-fl,21,-27-fl,11,-19,8,-22],'#b46be6',0);
poly([-16,-10,-15,8,-3,14,12,12,17,-2,13,-15,0,-18,-12,-16],'#d8c28a',2.2);
poly([-12,-10,-11,6,-2,11,9,9,13,-2,10,-12,0,-15,-9,-13],'#f4e5b5',0);
poly([-14,-2,-8,-12,-4,6,-11,10],'#8f48bd',2.2);
poly([2,-15,12,-11,15,-1,10,9,3,11,5,-2],'#e8d49c',0);
c.strokeStyle='#7a3da8';
c.lineWidth=2;
c.beginPath();
c.moveTo(-2,-14);c.lineTo(2,12);
c.stroke();
glowEye(8,-4,3.6,4.2,'#d45cff','#fff2ff');
glowEye(-3,-3,2.4,3.2,'#b845e8','#fff2ff');
cracks([[0,-16,5,-6,-1,2,6,11],[-9,-8,-3,-1,-8,7]],'#fff5d6');
}else if(code==='wolf'){
var sn=s1*1.1;
poly([-14,-12,-18,-28,-4,-18],'#8f1826',2.2);
poly([0,-15,6,-28,12,-15],'#8f1826',2.2);
poly([-15,-12,-16,6,-6,14,8,12,21,5+sn,22,-2+sn,13,-12,2,-17,-10,-16],'#b82234',2.2);
poly([-12,-10,-12,4,-4,10,7,9,18,3+sn,19,-1+sn,11,-10,2,-14,-8,-13],'#e03848',0);
poly([6,2,20,3+sn,17,9+sn,7,11,2,7],'#731220',2.2);
poly([18,-2+sn,22,-1+sn,20,3+sn],'#0e0a18',0);
poly([-12,-4,-4,-12,2,-6,-6,4],'#69101c',0);
glowEye(8,-5,4.2,2.2,'#ffae2b','#fff8cc');
c.strokeStyle='#f5e9dc';
c.lineWidth=1.8;
c.beginPath();
c.moveTo(10,7);c.lineTo(12,11);c.lineTo(14,7);
c.moveTo(15,6);c.lineTo(17,10);c.lineTo(19,6);
c.stroke();
cracks([[-6,-14,1,-6,-5,2,3,10],[10,-10,6,-2,15,2]],'#ff99a4');
}else if(code==='sexton'){
var sw=s1*0.9;
poly([-4,-18,-4,-25,4,-25,4,-18],'#8c6239',2.2);
poly([-16,12,-15,-6,-10,-17,0,-19,11,-17,16,-5,18,12,6,14,-6,14],'#78522d',2.2);
poly([-12,10,-11,-5,-7,-14,0,-16,8,-14,12,-4,14,10,4,12,-4,12],'#b3824c',0);
poly([-4,-15,4,-15,9,-4,10,9,2,10,-2,9,-4,-4],'#d9a968',0);
poly([2,-6,15,-5,15,2,2,2],'#0e0a18',2.2);
glowEye(9,-2,4.4,2.1,'#ff6a2b','#fff0b8');
c.strokeStyle=ink;
c.lineWidth=2.2;
c.beginPath();
c.moveTo(-16,6);c.lineTo(17,6);
c.moveTo(-13,-10);c.lineTo(14,-10);
c.stroke();
poly([-1+sw,10,3+sw,10,4+sw,15,-2+sw,15],'#593a1e',2.2);
cracks([[-8,-14,-2,-5,-9,4,-2,12],[8,-13,5,-5,12,4]],'#f2cf96');
}else{
var sh=s2*1.8;
poly([-14,-10,-22,-22+sh,-8,-16,-4,-28-sh,4,-16,14,-24+sh,12,-12,22,-4-sh,14,6,16,14,2,14,-10,13,-18,4],'#1f8fa8',2.2);
poly([-10,-10,-15,-18+sh,-6,-13,-3,-22-sh,3,-13,11,-19+sh,10,-10,18,-3-sh,11,5,12,11,1,11,-8,10,-13,3],'#4cd8f0',0);
poly([-2,-15,10,-10,16,-3-sh,8,5,-2,10,-8,2],'#a6f4ff',0);
c.strokeStyle=ink;
c.lineWidth=1.8;
c.beginPath();
c.moveTo(-8,-13);c.lineTo(2,10);
c.moveTo(10,-10);c.lineTo(-4,2);
c.moveTo(16,-3-sh);c.lineTo(2,-2);
c.stroke();
glowEye(7,-3,3.8,2.6,'#e0ffff','#ffffff');
glowEye(-3,-4,2.4,2,'#70f3ff','#ffffff');
cracks([[-6,-14,0,-3,-7,5,2,12],[11,-11,4,-2,12,6]],'#ffffff');
}
c.restore();
}

function mantle35(c, code, t, phase) {
 if(elite37[code])return elite37[code][1](c,t,phase);
  c.save();
  var tm = (t || 0) + (phase || 0) * 0.65;
  var ink = '#130f18';
  var s1 = Math.sin(tm * 2.6);
  var s2 = Math.sin(tm * 3.8 + 1.2);
  var c1 = Math.cos(tm * 2.1);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  function strokeFill(fill, lw) {
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    c.strokeStyle = ink;
    c.lineWidth = lw || 2.8;
    c.stroke();
  }

  if (code === 'tide') {
    var wave = s1 * 5;
    c.beginPath();
    c.moveTo(6, -6);
    c.bezierCurveTo(-18, -14 + wave * 0.3, -48, -2 + wave, -66, 22 + s2 * 5);
    c.bezierCurveTo(-56, 36 + wave * 0.6, -42, 46 - s2 * 4, -52, 56 + wave * 0.5);
    c.bezierCurveTo(-30, 52 + s2 * 3, -14, 42, 4, 24);
    c.closePath();
    strokeFill('#1e4f58', 3);

    c.beginPath();
    c.moveTo(4, -2);
    c.bezierCurveTo(-18, -8 + wave * 0.3, -40, 4 + wave * 0.8, -56, 22 + s2 * 4);
    c.bezierCurveTo(-40, 32, -22, 34, 2, 18);
    c.closePath();
    c.fillStyle = '#3d8f93';
    c.fill();

    for (var i = 0; i < 3; i++) {
      var off = i * 1.4;
      var ty = 8 + i * 14;
      var tx = -54 - i * 6 + Math.sin(tm * 3.1 + off) * 5;
      var curlY = ty + 14 + Math.cos(tm * 2.8 + off) * 6;
      c.beginPath();
      c.moveTo(-4, ty - 6);
      c.bezierCurveTo(-24, ty - 4 + Math.sin(tm * 2.5 + off) * 5, tx + 10, ty + 10, tx, curlY);
      c.bezierCurveTo(tx - 8, curlY + 6, tx + 4, curlY + 12, tx + 10, curlY + 4);
      c.bezierCurveTo(tx + 12, ty + 14, -20, ty + 8, -2, ty + 4);
      c.closePath();
      strokeFill(i === 1 ? '#64c9be' : '#2f7279', 2.4);
    }

    c.fillStyle = '#bff7ea';
    for (var j = 0; j < 4; j++) {
      var fx = -20 - j * 12 + Math.sin(tm * 2 + j) * 3;
      var fy = 6 + j * 11 + Math.cos(tm * 2.4 + j) * 3;
      c.beginPath();
      c.arc(fx, fy, 2.2 - j * 0.3, 0, Math.PI * 2);
      c.fill();
    }
  } else if (code === 'stag') {
    var sway = s1 * 4;
    c.beginPath();
    c.moveTo(10, -8);
    c.bezierCurveTo(-14, -18 + sway * 0.4, -46, -8 + sway, -68, 28 + s2 * 4);
    c.lineTo(-56, 34 + sway * 0.6);
    c.lineTo(-64, 48 + s2 * 3);
    c.lineTo(-42, 44 + sway * 0.4);
    c.lineTo(-44, 56 + sway * 0.3);
    c.bezierCurveTo(-24, 48, -8, 36, 6, 20);
    c.closePath();
    strokeFill('#4a5464', 3);

    c.beginPath();
    c.moveTo(8, -5);
    c.bezierCurveTo(-12, -13 + sway * 0.3, -38, -2 + sway * 0.8, -56, 24 + s2 * 3);
    c.bezierCurveTo(-36, 28, -16, 24, 4, 12);
    c.closePath();
    c.fillStyle = '#7e8ca1';
    c.fill();

    c.beginPath();
    c.moveTo(12, -6);
    c.lineTo(2, -16);
    c.lineTo(-10, -10);
    c.lineTo(-22, -17);
    c.lineTo(-30, -4);
    c.lineTo(-14, 6);
    c.lineTo(6, 4);
    c.closePath();
    strokeFill('#d8e6f2', 2.6);

    var spines = [
      [-16, -12, -26, -24],
      [-32, -4, -48, -18],
      [-46, 8, -66, -2],
      [-54, 22, -72, 16]
    ];
    for (var k = 0; k < spines.length; k++) {
      var sp = spines[k];
      var m = Math.sin(tm * 2.2 + k) * 2;
      c.beginPath();
      c.moveTo(sp[0] + 4, sp[1] + 5);
      c.lineTo(sp[2] + m, sp[3] + m * 0.5);
      c.lineTo(sp[0] - 5, sp[1] - 3);
      c.closePath();
      strokeFill('#9be7ff', 2.2);
    }
  } else if (code === 'moth') {
    var flap = Math.sin(tm * 3.4) * 5;
    c.beginPath();
    c.moveTo(2, -2);
    c.bezierCurveTo(-14, -24 + flap, -52, -24 + flap, -70, -6 + flap * 1.2);
    c.bezierCurveTo(-66, 12 + flap * 0.6, -44, 22 + flap * 0.4, -14, 16);
    c.closePath();
    strokeFill('#4a245e', 3);

    c.beginPath();
    c.moveTo(0, 6);
    c.bezierCurveTo(-24, 14 + flap * 0.3, -54, 20 - flap * 0.4, -56, 44 - flap * 0.7);
    c.bezierCurveTo(-40, 56 - flap * 0.5, -18, 46 - flap * 0.3, -2, 24);
    c.closePath();
    strokeFill('#6d3b82', 2.8);

    c.beginPath();
    c.moveTo(-6, -4);
    c.bezierCurveTo(-22, -16 + flap * 0.8, -46, -15 + flap * 0.9, -58, -4 + flap);
    c.bezierCurveTo(-46, 6 + flap * 0.5, -24, 8 + flap * 0.3, -6, 4);
    c.closePath();
    c.fillStyle = '#efe4d2';
    c.fill();

    c.beginPath();
    c.ellipse(-44, -4 + flap * 0.9, 9, 6.5, -0.25, 0, Math.PI * 2);
    strokeFill('#f2d18c', 2.2);
    c.beginPath();
    c.ellipse(-45, -4 + flap * 0.9, 4.5, 3.5, -0.25, 0, Math.PI * 2);
    c.fillStyle = '#1b1024';
    c.fill();
    c.beginPath();
    c.arc(-43, -6 + flap * 0.9, 1.5, 0, Math.PI * 2);
    c.fillStyle = '#fff8ee';
    c.fill();

    c.beginPath();
    c.ellipse(-36, 36 - flap * 0.5, 6.5, 4.5, 0.35, 0, Math.PI * 2);
    strokeFill('#efe4d2', 2);
    c.beginPath();
    c.arc(-36, 36 - flap * 0.5, 2.5, 0, Math.PI * 2);
    c.fillStyle = '#2d143b';
    c.fill();
  } else if (code === 'wolf') {
    var wag = s1 * 7;
    var wag2 = s2 * 5;
    c.beginPath();
    c.moveTo(-2, 24);
    c.bezierCurveTo(-18, 22 + wag * 0.3, -38, 10 + wag, -68, 20 + wag2);
    c.lineTo(-56, 30 + wag2 * 0.8);
    c.lineTo(-66, 40 + wag * 0.7);
    c.bezierCurveTo(-46, 46 + wag * 0.5, -22, 42 + wag * 0.2, 2, 32);
    c.closePath();
    strokeFill('#7d1424', 3);

    c.beginPath();
    c.moveTo(-6, 26);
    c.bezierCurveTo(-24, 24 + wag * 0.3, -42, 16 + wag * 0.8, -58, 24 + wag2 * 0.8);
    c.bezierCurveTo(-40, 34 + wag * 0.4, -22, 34, -4, 30);
    c.closePath();
    c.fillStyle = '#c92a38';
    c.fill();

    var thorns = [
      [-18, 20, -24, 8],
      [-34, 15, -42, 2],
      [-50, 16, -60, 4],
      [-42, 40, -52, 52],
      [-24, 39, -30, 50]
    ];
    for (var n = 0; n < thorns.length; n++) {
      var th = thorns[n];
      var tw = wag * (0.25 + n * 0.1);
      c.beginPath();
      c.moveTo(th[0] + 4, th[1] + tw * 0.4);
      c.lineTo(th[2], th[3] + tw * 0.6);
      c.lineTo(th[0] - 4, th[1] + tw * 0.4);
      c.closePath();
      strokeFill('#2a151b', 2);
    }
  } else if (code === 'sexton') {
    var chimes = [
      { ax: -6, ay: 0, bx: -24, by: 36, r: 8, ph: 0 },
      { ax: -2, ay: 4, bx: -44, by: 48, r: 10, ph: 1.1 },
      { ax: 4, ay: 2, bx: -60, by: 28, r: 7.5, ph: 2.2 }
    ];
    for (var p = 0; p < chimes.length; p++) {
      var ch = chimes[p];
      var sw = Math.sin(tm * 2.5 + ch.ph) * 6;
      var ex = ch.bx + sw;
      var ey = ch.by + Math.cos(tm * 2.5 + ch.ph) * 2.5;
      var mx = (ch.ax + ex) * 0.5 - 4;
      var my = (ch.ay + ey) * 0.5 + 8;

      c.strokeStyle = ink;
      c.lineWidth = 4.6;
      c.beginPath();
      c.moveTo(ch.ax, ch.ay);
      c.quadraticCurveTo(mx, my, ex, ey);
      c.stroke();

      c.strokeStyle = '#9c7838';
      c.lineWidth = 2.2;
      c.setLineDash([4, 3]);
      c.beginPath();
      c.moveTo(ch.ax, ch.ay);
      c.quadraticCurveTo(mx, my, ex, ey);
      c.stroke();
      c.setLineDash([]);

      c.save();
      c.translate(ex, ey);
      c.rotate(sw * 0.045);
      c.beginPath();
      c.moveTo(-ch.r * 0.45, -ch.r * 0.8);
      c.lineTo(ch.r * 0.45, -ch.r * 0.8);
      c.lineTo(ch.r * 0.85, ch.r * 0.8);
      c.lineTo(-ch.r * 0.85, ch.r * 0.8);
      c.closePath();
      strokeFill('#c99a3e', 2.6);

      c.beginPath();
      c.moveTo(-ch.r * 0.25, -ch.r * 0.65);
      c.lineTo(ch.r * 0.15, -ch.r * 0.65);
      c.lineTo(ch.r * 0.35, ch.r * 0.6);
      c.lineTo(-ch.r * 0.1, ch.r * 0.6);
      c.closePath();
      c.fillStyle = '#f5d982';
      c.fill();

      c.beginPath();
      c.arc(0, ch.r * 0.95, 2.8, 0, Math.PI * 2);
      strokeFill('#5e431a', 1.8);
      c.restore();
    }
  } else if (code === 'glass') {
    var shards = [
      { x: -24, y: -12, ang: -0.45, len: 24, w: 6, ph: 0 },
      { x: -46, y: -4, ang: -0.25, len: 30, w: 7, ph: 1.1 },
      { x: -58, y: 16, ang: 0.05, len: 28, w: 6.5, ph: 2.1 },
      { x: -42, y: 36, ang: 0.35, len: 24, w: 6, ph: 3.2 },
      { x: -22, y: 46, ang: 0.6, len: 20, w: 5.5, ph: 4.3 }
    ];
    for (var q = 0; q < shards.length; q++) {
      var sh = shards[q];
      var bx = sh.x + Math.cos(tm * 2.1 + sh.ph) * 2.5;
      var by = sh.y + Math.sin(tm * 2.7 + sh.ph) * 4;
      c.save();
      c.translate(bx, by);
      c.rotate(sh.ang + Math.sin(tm * 1.9 + sh.ph) * 0.08);
      c.beginPath();
      c.moveTo(-sh.len * 0.6, 0);
      c.lineTo(0, -sh.w);
      c.lineTo(sh.len * 0.55, 0);
      c.lineTo(0, sh.w);
      c.closePath();
      strokeFill('#2ac7e3', 2.6);

      c.beginPath();
      c.moveTo(-sh.len * 0.52, 0);
      c.lineTo(0, -sh.w * 0.85);
      c.lineTo(sh.len * 0.45, 0);
      c.closePath();
      c.fillStyle = '#c8fbff';
      c.fill();

      c.beginPath();
      c.moveTo(-sh.len * 0.4, 0);
      c.lineTo(sh.len * 0.35, 0);
      c.strokeStyle = '#ffffff';
      c.lineWidth = 1.4;
      c.stroke();
      c.restore();
    }
  } else {
    c.beginPath();
    c.moveTo(4, -6);
    c.bezierCurveTo(-18, -10 + s1 * 3, -44, 6 + c1 * 4, -56, 44 + s2 * 3);
    c.bezierCurveTo(-34, 46, -12, 34, 4, 18);
    c.closePath();
    strokeFill('#3b2d42', 2.8);
  }

  c.restore();
}

function rCrest39(P,t,worn){
  let s=Math.sin(t*3.2),tw=Math.pow(Math.max(0,Math.sin(t*1.9)),6)*2.4;
  let b1=s*1.2+tw,b2=Math.sin(t*4.8)*1.5-tw*0.8;
  if(worn){
    P('#151e34',[-1,-12,8,-12,10,-21,6,-26,3,-24,1,-27,-2,-19],2.2);
    P('#233354',[0,-13,6,-13,8,-20,5,-24,1,-23],0);
  }else{
    P('#151e34',[-1,-12,9,-12,11,-22,7,-33,4+b2*0.6,-35,0,-25],2.2);
    P('#233354',[0,-13,7,-13,9,-22,6,-31,2,-24],0);
    P('#1c212b',[6,-32,5+b2,-39,3+b2*0.8,-36,2+b2*0.5,-39,3,-32],2.2);
    P('#e6f764',[5,-28,7,-22,5,-17,4,-22],0);
  }
  P('#151e34',[-16,-11,-12,-16,6,-16,11,-11,9,-9.5,-14,-9.5],2.2);
  P('#233354',[-14,-11.5,-10,-15,5,-15,9,-11.5,5,-10.5,-11,-10.5],0);
  P('#3c5482',[-9,-14.5,4,-14.5,7,-12.5,-7,-12.5],0);
  if(worn){
    P('#1c212b',[-15,-12,-3,-12,-2,-23,-7,-32,-10,-29,-12,-33,-16,-24],2.2);
    P('#2e3545',[-14,-13,-6,-13,-6,-22,-9,-28,-13,-23],0);
    P('#151e34',[-11,-14,-4,-14,-4,-22,-8,-27,-10,-21],0);
    P('#b8c93a',[-8,-15,-6,-15,-6,-21,-8,-23],0);
  }else{
    P('#1c212b',[-15,-12,-2,-12,-1,-24,-7+b1*0.4,-35,-12+b1*0.5,-34,-16,-23],2.2);
    P('#2e3545',[-14,-13,-6,-13,-5,-23,-10+b1*0.3,-32,-14,-23],0);
    P('#4c576e',[-13,-14,-10,-14,-10,-25,-12+b1*0.2,-30,-14,-22],0);
    P('#151e34',[-10,-14,-3,-14,-3,-23,-8+b1*0.3,-30,-10,-22],0);
    P('#e6f764',[-7.5,-15,-5,-15,-5.5,-24,-7.5+b1*0.2,-28,-8,-22],0);
    P('#1c212b',[-9+b1*0.4,-34,-14+b1,-40,-12+b1*0.7,-36,-17+b1,-38,-12+b1*0.4,-32],2.2);
    P('#e6f764',[-11+b1*0.5,-34,-14+b1*0.9,-38,-12+b1*0.6,-35],0);
  }
  P('#e6f764',[-5,-11.2,7,-11.2,5,-12.6,-3,-12.6],0);
  P('#e8e4d5',[-13,-12.5,-10,-12.5,-9,-14.5,-12,-14.5],0);
}
function rBack39(P,t,worn){
  let w1=Math.sin(t*2.8),w2=Math.sin(t*2.8-1.1),b=w1*1.3;
  if(worn){
    P('#151e34',[-16,-6,-33,7,-46+w2*1.6,23+w1*1.5,-48+w2*1.8,34+w1*1.5,-39+w2*1.4,30+w1*1.2,-35+w2,36+w1,-20,23],2.2);
    P('#233354',[-18,-2,-32,9,-43+w2*1.4,23+w1*1.3,-37+w2*1.2,29+w1,-21,19],0);
    P('#b8c93a',[-41+w2*1.4,24+w1*1.3,-46+w2*1.6,29+w1*1.4,-43+w2*1.5,31+w1*1.4,-39+w2*1.3,26+w1*1.2],0);
    P('#e8e4d5',[-17,-15,-28,-28+b*0.5,-39,-34+b*0.8,-41,-29+b*0.7,-37,-27+b*0.6,-39,-24+b*0.6,-20,-10],2.2);
    P('#aba490',[-19,-11,-37,-24+b*0.6,-39,-28+b*0.7,-30,-22+b*0.5,-18,-13],0);
  }else{
    P('#151e34',[-16,-6,-34,6,-50,24+w1*2,-59+w2*2.2,41+w1*1.8,-46+w2*1.8,45+w1*1.5,-34+w2,33,-20,24],2.2);
    P('#233354',[-18,-2,-33,9,-47,26+w1*1.8,-54+w2*2,39+w1*1.6,-45+w2*1.6,41+w1*1.3,-33+w2,29,-21,20],0);
    P('#e6f764',[-44+w2*1.5,33+w1*1.4,-54+w2*2,40+w1*1.6,-50+w2*1.8,42+w1*1.5,-42+w2*1.4,36+w1*1.3],0);
    P('#e8e4d5',[-17,-15,-28,-28+b*0.5,-42,-37+b*0.8,-55,-40+b,-46,-31+b*0.8,-33,-21+b*0.5,-20,-10],2.2);
    P('#aba490',[-19,-11,-33,-21+b*0.5,-46,-31+b*0.8,-53,-38+b,-44,-33+b*0.8,-31,-23+b*0.5,-18,-13],0);
  }
  P('#e8e4d5',[-19,-5,-33,-15+b*0.4,-49,-21+b*0.8,-62,-22+b,-51,-14+b*0.8,-36,-7+b*0.4,-21,1],2.2);
  P('#aba490',[-20,0,-36,-7+b*0.4,-51,-14+b*0.8,-60,-20+b,-49,-16+b*0.8,-34,-10+b*0.4,-19,-3],0);
  if(!worn){
    P('#1c212b',[-18,8,-34,12,-52+w2*1.6,22+w1*1.5,-57+w2*1.8,31+w1*1.6,-44+w2*1.4,27+w1*1.3,-47+w2*1.5,33+w1*1.4,-32+w2,24,-18,20],2.2);
    P('#2e3545',[-20,10,-35,14,-49+w2*1.5,23+w1*1.4,-42+w2*1.3,24+w1*1.2,-31+w2,20,-20,17],0);
  }
  P('#1c212b',[-17,-4,-35,-1+b*0.4,-53+w1*1.4,8+w1*1.2,-46+w1*1.2,12+w1,-50+w1*1.3,18+w1*1.2,-33+w1*0.8,12,-18,10],2.2);
  P('#2e3545',[-19,-2,-35,1+b*0.4,-48+w1*1.2,9+w1,-34+w1*0.8,9,-19,7],0);
  P('#233354',[-19,5,-36,8+w1*0.6,-34,13+w1*0.6,-18,10],2.2);
  P('#e6f764',[-34,9+w1*0.6,-28,8+w1*0.4,-27,11+w1*0.4,-33,12+w1*0.6],0);
  P('#1c212b',[-14,-18,-29,-20+b*0.4,-44,-14+b*0.7,-38,-9+b*0.6,-45,-3+b*0.7,-30,-3+b*0.4,-16,-4],2.2);
  P('#2e3545',[-16,-16,-29,-17+b*0.4,-40,-12+b*0.6,-34,-8+b*0.5,-28,-6+b*0.4,-17,-7],0);
  if(!worn)P('#4c576e',[-20,-15,-29,-16+b*0.4,-37,-12+b*0.6,-29,-11+b*0.4],0);
  P('#233354',[-14,-17,-25,-17+b*0.3,-29,-6+b*0.3,-17,-5],2.2);
  P('#3c5482',[-16,-15,-23,-15+b*0.3,-26,-9+b*0.3,-18,-8],0);
  P('#e6f764',[-23,-14+b*0.3,-20,-14+b*0.3,-22,-8+b*0.3,-25,-8+b*0.3],0);
}
function sCrest39(P,t,worn){
var s=Math.sin(t*7),c=Math.cos(t*7),f=Math.sin(t*12);
var g='#6b0f1e',r='#b8182e',a='#ff535f',w='#fff2ec',gd='#ffd257',gs='#b87e1a';
P(r,worn?[-14,-12,-24,-19+s*1.5,-32,-17+c*1.5,-28,-14+s,-22,-15+s,-11,-12]:[-14,-12,-28,-22+s*2,-44,-18+c*2.5,-30,-14+s,-11,-12],2.2);
P(r,worn?[-12,-12,9,-12,6,-23,-10,-36+s,-26,-34+c*1.5,-20,-28+s,-25,-25+f,-15,-20,-14,-12]:[-12,-12,9,-12,6,-24,-14,-38.5+s*1.5,-38,-37+c*2.5,-22,-27+s*1.5,-34,-24+f*2,-16,-20,-14,-12],2.2);
P(g,[-13,-12,-15,-20,-26,-23+f,-18,-17,-6,-13]);
P(a,worn?[4,-21,-10,-34+s,-22,-32+c*1.5,-14,-25+s,-6,-19]:[4,-22,-12,-36+s*1.5,-33,-35+c*2,-18,-26+s,-8,-20]);
P(gd,worn?[7,-15,1,-24,-12,-31+s,-19,-29+c,-11,-26+s,-1,-20]:[7,-16,2,-25,-14,-33+s,-28,-32+c*1.5,-13,-28+s,0,-21]);
if(!worn){P(w,[3,-18,-4,-25,-12,-28+s*0.5,-3,-21]);}
P(gd,[-16,-11,-13,-16,6,-16,11,-11,8,-9.5,-14,-9.5],2.2);
P(gs,[-15,-11,10,-11,8,-9.5,-14,-9.5]);
P(a,worn?[-4,-15,1,-15,2,-12,-3,-11,-5,-12]:[-4,-15,2,-15,4,-12,-1,-10.5,-6,-12]);
}
function sBack39(P,t,worn){
var s1=Math.sin(t*6),c1=Math.cos(t*6),s2=Math.sin(t*6-1.4),c2=Math.cos(t*6-1.4),s3=Math.sin(t*9+0.8);
var g='#6b0f1e',r='#b8182e',a='#ff535f',w='#fff2ec',gd='#ffd257',gs='#b87e1a';
P(g,worn?[-12,-14,-28,-30+s1*2,-44,-37+s2*2,-40,-29+c2*2,-48,-26+c2*2,-34,-21+s2,-12,-4]:[-12,-14,-28,-32+s1*2,-44,-40+s2*2,-58,-34+c2*3,-42,-26+s2*2,-26,-16+s1,-12,-4],2.2);
P(a,worn?[-22,-23+s1,-41,-34+s2*2,-44,-28+c2*2,-32,-24+s2]:[-22,-24+s1,-42,-37+s2*2,-53,-33+c2*2.5,-39,-29+s2*2]);
if(!worn){
P(gd,[-26,-30+s1*2,-43,-39+s2*2,-49,-36+c2*2,-38,-35+s2*2]);
P(w,[-34,-28+s2*1.5,-40,-33+s2*2,-45,-31+s2*2,-39,-28+s2*1.5]);
}
P(g,worn?[-12,10,-26,27+c1*2,-41,40+c2*2,-48,32+s2*2,-36,24+c2*2,-24,18+c1,-12,18]:[-12,10,-26,28+c1*2,-44,45.5+c2*2.5,-56,36+s2*3,-42,26+c2*2,-26,18+c1,-12,18],2.2);
P(r,worn?[-18,16,-31,29+c1*2,-41,37+c2*2,-45,32+s2*2,-34,24+c2*2]:[-18,16,-32,30+c1*2,-44,42+c2*2.5,-51,35+s2*2.5,-36,24+c2*2]);
if(!worn){
P(a,[-28,28+c1*2,-43,41+c2*2.5,-48,36+s2*2,-36,31+c2*2]);
P(gd,[-34,35+c2*2,-44,43+c2*2.5,-49,39+s2*2,-40,37+c2*2]);
}
P(r,worn?[-10,-8,-28,-13+s1*2,-45,-14+s2*2.5,-54,-5+c2*2.5,-44,2+s2*2,-49,13+s3*2,-38,17+c2*2,-24,14+c1*2,-10,12]:[-10,-8,-28,-14+s1*2.5,-48,-16+s2*3,-64,-6+c2*3.5,-50,4+s2*2.5,-60,16+s3*2.5,-42,20+c2*2,-24,14+c1*2,-10,12],2.2);
P(g,[-12,4,-28,8+c1*2,-46,12+c2*2,-54,14+s3*2,-42,18+c2*2,-24,13+c1*2,-10,11]);
P(a,worn?[-16,-6,-32,-11+s1*2,-45,-12+s2*2.5,-51,-5+c2*2.5,-38,-2+s2*2,-24,-2+s1]:[-16,-6,-32,-12+s1*2.5,-49,-13+s2*3,-60,-5+c2*3,-45,-2+s2*2,-26,-2+s1*1.5]);
P(w,[-26,-4+s1*1.5,-33,-8+s1*2,-37,-4+s1*2,-33,3+s1*2,-26,7+s1*1.5,-31,1+s1*1.5]);
P(w,[-39,-6+s2*2.5,-46,-10+s2*2.5,-51,-5+s2*3,-46,2+s2*2.5,-39,6+s2*2.5,-44,0+s2*2.5]);
if(!worn){
P(w,[-51,-4+c2*3,-57,-7+c2*3,-60,-4+c2*3,-56,1+c2*3,-52,2+c2*3,-55,-2+c2*3]);
P(a,[-52,-18+s3*3,-61,-23+s3*3,-57,-14+s3*3],2.2);
P(w,[-54,-18+s3*3,-58,-21+s3*3,-56,-16+s3*3]);
P(a,[-48,25+c2*3,-58,30+c2*3,-53,21+c2*3],2.2);
}else{
P(r,[-52,-13+s3*2,-60,-16+s3*2,-56,-9+s3*2],2.2);
}
P(gd,[-14,-16,-26,-20,-30,-8,-26,8,-14,12,-12,-2],2.2);
P(gs,[-14,-2,-28,-4,-26,8,-14,12]);
P(a,[-18,-13,-25,-15,-27,-6,-24,3,-18,5]);
}
function bCrest39(P,t,worn){
var s=Math.sin(t*3)*1.2,g=Math.sin(t*5)>0.6?'#ffd08a':'#ffae55';
P('#3a2a24',[-16,-12,11,-12,9,-17,-14,-17],2.2);
P('#8a4a2a',[-14,-17,9,-17,6,-22,3,-19,0,-25,-3,-20,-6,-27,-9,-21,-12,-24],2.2);
P(worn?'#5a3020':'#b8662e',[-12,-18,6,-18,3,-20,0,-22,-3,-19,-6,-23,-10,-19],0);
P('#7c8794',[-4,-20,-8,-30,-14,-38+s,-10,-40+s,-5,-33,-1,-24],2.2);
P('#d6dde4',[-5,-23,-9,-31,-12,-37+s,-7,-31],0);
if(!worn){P('#7c8794',[2,-20,4,-29,0,-36-s,4,-37-s,8,-28,6,-19],2.2);
P('#d6dde4',[3,-22,5,-29,3,-34-s,6,-28],0);}
else P('#7c8794',[2,-20,4,-26,8,-24,6,-19],2.2);
P(g,[-2,-15,4,-15,3,-13,-1,-13],0);
}
function bBack39(P,t,worn){
var o=Math.sin(t*2)*2,e=0.5+0.5*Math.sin(t*6),v=e>0.5?'#ffae55':'#ff7a2a',k=worn?'#4a4c52':'#5c6068';
P('#2c2e33',[-24,-8,-46,-14,-50,10,-24,16],2.2);
P(k,[-44,-12,-60,-30,-52,-42+o,-30,-30,-26,-10],2.2);
P('#8a9099',[-46,-15,-56,-30,-51,-38+o,-36,-28],0);
P('#e8ecef',[-52,-30,-48,-38+o,-46,-28,-42,-36+o,-40,-26,-36,-32+o,-34,-24,-30,-28],2.2);
P(k,[-44,12,-62,30,-54,46-o,-30,36,-26,14],2.2);
P('#8a9099',[-46,15,-58,30,-53,42-o,-36,34],0);
if(!worn)P('#e8ecef',[-54,32,-50,42-o,-46,34,-42,40-o,-40,32,-36,38-o,-34,30,-30,34],2.2);
else P('#e8ecef',[-54,32,-50,42-o,-46,34,-42,36],2.2);
P('#3a3c42',[-50,-6,-64,-2,-64,6,-50,10],2.2);
P(v,[-60,0,-54,-1,-54,5,-60,4],0);
P(v,[-42,-4,-30,-4,-30,0,-42,0],0);P(v,[-42,4,-30,4,-30,8,-42,8],0);
P('#c87a3a',[-56,-2,-54,-4,-52,-2,-54,0],2.2);
P('#c87a3a',[-56,6,-54,4,-52,6,-54,8],2.2);
P('#c87a3a',[-48,-22,-46,-24,-44,-22,-46,-20],2.2);
P('#c87a3a',[-48,24,-46,22,-44,24,-46,26],2.2);
P('#e89c46',[-57,-30,-52,-39+o,-34,-30,-49,-33+o])
P('#ffefaf',[-55,-31,-51,-38+o,-42,-34+o,-50,-35+o])
P('#251627',[-52,-26,-42,-28,-37,-23,-43,-18,-43,-23,-49,-21],1.6)
P(v,[-50,-24,-43,-27,-43,-24])
P('#ffae55',[-58,31,-53,42-o,-34,35,-51,38-o])
if(!worn){
 P('#ffeeb8',[-54,-25,-49,-22,-55,-15],1.4)
 P('#ffeeb8',[-55,25,-49,21,-57,14],1.4)
 P('#ffeeb8',[-46,20,-41,17,-46,11],1.4)
}
}
function mCrest39(P,t,worn){
var s=Math.sin(t*3),g=Math.round(s*1.5);
P('#1a3d33',[-16,-12,11,-12,9,-17,-14,-17],2.2);
P('#c9a13b',[-15,-13,10,-13,8,-15,-13,-15],0);
P('#2fbf94',[-12,-17,-8,-30,-4,-17],2.2);
P('#47f8c9',[-4,-17,-1,-36+g,2,-17],2.2);
P('#9dffe6',[-2,-19,-1,-33+g,0,-19],0);
if(!worn){P('#2fbf94',[2,-17,6,-29,9,-17],2.2);P('#1f8a6c',[-15,-17,-16,-24,-11,-17],2.2);}
else P('#1f8a6c',[2,-17,5,-23,6,-20,8,-17],2.2);
P('#e8c44f',[-7,-34,-1,-40+g,5,-34,2,-36+g,-1,-37+g,-4,-36+g],2.2);
P('#0c1612',[-2,-24,0,-24,0,-21,-2,-21],0);
}
function mBack39(P,t,worn){
var cx=-44,cy=2,a=t*0.8,i,k,r,q,n=worn?5:8;
P('#0c1612',[cx-20,cy-20,cx,cy-28,cx+20,cy-20,cx+20,cy+20,cx,cy+28,cx-20,cy+20],2.2);
P('#1f8a6c',[cx-17,cy-17,cx,cy-24,cx+17,cy-17,cx+17,cy+17,cx,cy+24,cx-17,cy+17],2.2);
P('#47f8c9',[cx-11,cy-11,cx,cy-16,cx+11,cy-11,cx+11,cy+11,cx,cy+16,cx-11,cy+11],2.2);
P('#0c1612',[cx-5,cy,cx,cy-6,cx+5,cy,cx,cy+6],0);
P('#e8c44f',[cx-2,cy,cx,cy-3,cx+2,cy,cx,cy+3],0);
for(i=0;i<n;i++){q=a+i*0.785;r=worn&&i%2?3:4;
k=[cx+Math.cos(q)*26,cy+Math.sin(q)*26];
P(i%2?'#9dffe6':'#2fbf94',[k[0]-r,k[1],k[0],k[1]-r,k[0]+r,k[1],k[0],k[1]+r],2.2);}
for(i=-1;i<2;i+=2){q=Math.round(Math.sin(t*2+i)*2);
P('#c9a13b',[cx+i*8-1,cy+24,cx+i*8+1,cy+24,cx+i*8+1+q,cy+40,cx+i*8-1+q,cy+40],2.2);
P('#47f8c9',[cx+i*8+q-3,cy+40,cx+i*8+q+3,cy+40,cx+i*8+q,cy+45],2.2);}
P('#ffd76c',[cx-18,cy-16,cx,cy-26,cx+17,cy-17,cx+3,cy-21,cx-5,cy-19])
P('#fff9c1',[cx-17,cy-16,cx-5,cy-21,cx-12,cy-16])
P('#17423b',[cx-14,cy,cx-4,cy-7,cx+4,cy-7,cx+14,cy,cx+3,cy+7,cx-4,cy+7],1.6)
P('#fff1be',[cx-11,cy,cx-2,cy-5,cx+2,cy-5,cx+11,cy,cx,cy+5])
var iris=cx+2*Math.sin(t*2.1)
P('#070b25',[iris-3,cy,iris,cy-6,iris+3,cy,iris,cy+6])
P('#f9ffff',[iris+1,cy-3,iris+5,cy-3,iris+3,cy])
}
function glassCrest39(P,t,worn){
  var hover=Math.sin(t*3.2)*1.2,glint=Math.sin(t*2.4)*1.1;
  if(worn){
    P('#3ca4d9',[-14,-12,-16,-20,-11,-18,-7,-12],2.2);
    P('#3ca4d9',[2,-12,6,-19,10,-16,9,-11],2.2);
    P('#3ca4d9',[-8,-12,-10,-24,-5,-27,-2,-22,2,-25,4,-12],2.2);
    P('#1d5a8a',[-7,-12,-9,-23,-5,-26,-2,-21,-2,-12]);
    P('#6ad9ff',[-2,-12,-2,-21,1,-24,3,-12]);
  }else{
    P('#3ca4d9',[-14,-12,-18,-25,-12,-31,-7,-12],2.2);
    P('#6ad9ff',[-13,-13,-16,-24,-12,-29,-10,-13]);
    P('#3ca4d9',[2,-12,7,-25,11,-19,9,-11],2.2);
    P('#6ad9ff',[4,-13,7,-23,9,-18,7,-12]);
    P('#3ca4d9',[-8,-12,-10,-25,-2,-30,5,-24,4,-12],2.2);
    P('#1d5a8a',[-7,-12,-9,-24,-2,-29,-2,-12]);
    P('#6ad9ff',[-2,-12,-1,-29,4,-23,3,-12]);
    P('#ffffff',[-1+glint,-16,1+glint,-26,2.8+glint*0.6,-22,0.8+glint*0.6,-15]);
    P('#6ad9ff',[-7,-29+hover,-2,-39+hover,4,-28+hover,-2,-31.5+hover],2.2);
    P('#3ca4d9',[-6,-29+hover,-2,-38+hover,-2,-31.5+hover]);
    P('#ffffff',[-1.2,-37.5+hover,2,-29+hover,-1.2,-31.5+hover]);
  }
  P('#162b5c',[-16,-11,-11,-14,4,-14,11,-11,10,-9,-15,-9],2.2);
  P('#274a8c',[-13,-11,-10,-13,3,-13,9,-11,8,-10,-12,-10]);
  P('#6ad9ff',[-4,-11,-1,-14,2,-11,-1,-9],2.2);
  if(!worn){
    P('#ffffff',[-1,-13,1,-11,-1,-10]);
  }
}

function glassBack39(P,t,worn){
  P('#162b5c',[-18,-10,-34,-20,-42,-10,-43,12,-34,32,-26,38,-22,22,-18,12],2.2);
  P('#274a8c',[-20,-8,-33,-17,-39,-8,-40,10,-32,28,-26,32,-22,16]);
  if(!worn){
    P('#3e6ec2',[-32,-16,-38,-8,-39,9,-32,24,-30,18,-35,8,-34,-7]);
    P('#162b5c',[-28,28,-36,42,-31,45,-24,30],2.2);
  }
  var shards=[
    [-26,-14,-40,-34,-50,-40.5,-36,-18],
    [-28,-8,-48,-22,-62.5,-20,-46,-8],
    [-28,0,-48,-6,-60.5,6,-45,10],
    [-27,10,-45,14,-55,28,-40,26],
    [-24,20,-36,30,-38,46.5,-26,38]
  ];
  var count=worn?4:5;
  for(var i=0;i<count;i++){
    var s=shards[i];
    var sway=Math.sin(t*2.2+i*0.9)*1.3,lift=Math.cos(t*2.2+i*0.9)*1.3;
    var rx=s[0],ry=s[1],ux=s[2]+sway*0.6,uy=s[3]+lift*0.6;
    var tx=s[4]+sway,ty=s[5]+lift,lx=s[6]+sway*0.6,ly=s[7]+lift*0.6;
    if(worn&&(i===1||i===3)){
      tx=rx+(tx-rx)*0.65;
      ty=ry+(ty-ry)*0.65;
      P('#3ca4d9',[rx,ry,ux,uy,tx+2,ty-3,tx-2,ty+2,lx,ly],2.2);
      P('#1d5a8a',[rx,ry,tx-1,ty+1,lx,ly]);
      P('#6ad9ff',[rx,ry,ux,uy,tx+1,ty-2]);
    }else{
      P('#3ca4d9',[rx,ry,ux,uy,tx,ty,lx,ly],2.2);
      P('#1d5a8a',[rx,ry,tx,ty,lx,ly]);
      P('#6ad9ff',[rx,ry,ux,uy,tx,ty,(rx+tx)*0.5,(ry+ty)*0.5]);
      if(!worn||i===0||i===2){
        var k=0.28+0.42*(0.5+0.5*Math.sin(t*3.1+i*1.4));
        var gx1=rx+(ux-rx)*k,gy1=ry+(uy-ry)*k;
        var gx2=ux+(tx-ux)*k,gy2=uy+(ty-uy)*k;
        var cx1=rx+(tx-rx)*(k*0.65),cy1=ry+(ty-ry)*(k*0.65);
        var cx2=rx+(tx-rx)*(k*0.65+0.22),cy2=ry+(ty-ry)*(k*0.65+0.22);
        P('#ffffff',[gx1,gy1,gx2,gy2,cx2,cy2,cx1,cy1]);
      }
    }
  }
  P('#162b5c',[-22,-12,-32,-16,-35,-4,-34,12,-28,22,-22,16],2.2);
  P('#3e6ec2',[-26,-10,-31,-12,-33,-3,-32,10,-28,16,-25,10]);
  P('#6ad9ff',[-28,-3,-31,1,-28,5,-25,1],2.2);
}
function wolfCrest39(P,t,worn){
  const s=Math.sin(t*3.2),c=Math.cos(t*2.4),o=2.2;
  if(worn){
    P('#5c2818',[-14,-14,-19,-22,-16,-27,-12,-24,-10,-28,-8,-23,-9,-15],o);
    P('#8a3f24',[-13,-16,-17,-22,-15,-25,-12,-22,-10,-16]);
  }else{
    P('#5c2818',[-14,-14,-21,-24,-22+s*1.5,-36,-16+s,-32,-12+s,-38,-9+s*.6,-29,-13,-24,-9,-15],o);
    P('#8a3f24',[-13,-16,-19,-24,-20+s*1.4,-34,-15+s,-30,-12+s*.8,-34,-11,-24,-10,-16]);
    P('#8ded59',[-20+s,-28,-26+s*1.3,-30,-21+s,-25],o);
  }
  if(worn){
    P('#5c2818',[-5,-15,-6,-25,0,-31,5,-27,2,-22,8,-24,10,-19,4,-14],o);
    P('#8a3f24',[-3,-16,-4,-24,0,-29,3,-26,1,-20,6,-22,3,-15]);
  }else{
    P('#5c2818',[-5,-15,-7,-27,1+s*1.8,-40,5+s*1.4,-34,1+s,-28,13+c*1.4,-33,15+c*1.2,-27,7+c*.6,-23,11,-18,4,-14],o);
    P('#8a3f24',[-3,-17,-5,-26,1+s*1.6,-37,3+s,-31,0,-26,11+c*1.2,-31,12+c,-27,5,-22,3,-15]);
    P('#b85d35',[-1,-23,1+s*1.4,-35,3+s,-31,0,-25]);
    P('#8ded59',[3+s,-31,9+s*1.2,-36,5+s,-28],o);
  }
  P('#1b3d24',[-16,-11,-14,-17,-4,-18,6,-17,11,-12,8,-10,-2,-11,-13,-10],o);
  P('#2d6134',[-14,-12,-12,-16,-4,-17,5,-16,9,-12,5,-11,-4,-12,-12,-11]);
  P('#488a3e',[-10,-14,-4,-16,3,-15,6,-13,-2,-13,-9,-13]);
  P('#8ded59',[-14,-14,-20,-17,-13,-17],o);
  P('#8ded59',[7,-15,14+c*.6,-18,9,-12],o);
  P('#6e1423',[-5,-12,-7,-17,-2,-21,4,-20,7,-15,3,-11],o);
  P('#a82032',[-3,-13,-5,-17,-1,-19,3,-18,5,-15,2,-12]);
  if(!worn)P('#d93848',[-1,-15,0,-18,3,-17,2,-14]);
}
function wolfBack39(P,t,worn){
  const w1=Math.sin(t*3.6),w2=Math.sin(t*3.6-1.2),w3=Math.cos(t*2.7),o=2.2;
  P('#5c2818',[-14,-13,-28,-15,-34,-8,-27,-2,-14,-4],o);
  P('#8a3f24',[-16,-11,-27,-13,-31,-8,-26,-5,-16,-6]);
  if(worn){
    P('#1b3d24',[-34,-12,-44,-20,-47+w1,-28,-40+w1,-26,-39,-19,-30,-11],o);
    P('#488a3e',[-35,-13,-43,-20,-45+w1,-26,-41+w1,-24,-38,-18,-32,-12]);
  }else{
    P('#1b3d24',[-34,-12,-46,-21,-54+w1*2,-32,-58+w2*2.5,-41+w1,-48+w2*2,-35,-43+w1,-25,-30,-11],o);
    P('#2d6134',[-35,-13,-45,-21,-52+w1*1.8,-31,-55+w2*2.2,-38+w1,-48+w2*1.8,-33,-42+w1,-23,-32,-12]);
    P('#8a3f24',[-37,-15,-46,-23,-52+w1*1.6,-32,-49+w2*1.5,-32,-44+w1,-23]);
    P('#8ded59',[-47+w1,-25,-55+w1*1.5,-26,-49+w1,-21],o);
    P('#8ded59',[-52+w2*2,-34,-61+w2*2.4,-36,-54+w2*2,-30],o);
  }
  P('#1b3d24',[-36,-6,-48+w1*1.5,-3+w1*2,-56+w2*2,3+w1*3.5,-61+w2*2.4,11+w2*3.5,-53+w2*2,11+w1*3,-45+w1,4+w1*2,-32,-1],o);
  P('#2d6134',[-37,-5,-47+w1*1.4,-2+w1*2,-54+w2*1.8,4+w1*3,-59+w2*2.2,9+w2*3,-52+w2*1.8,9+w1*2.5,-44+w1,3+w1*1.8,-34,-2]);
  P('#488a3e',[-40,-4,-48+w1*1.3,0+w1*2,-54+w2*1.7,5+w1*3,-50+w2*1.5,6+w1*2.4,-45+w1,1+w1*1.5]);
  P('#8ded59',[-48+w1,-3+w1*2,-53+w1*1.5,-10+w1*2,-45+w1,-4+w1*2],o);
  if(!worn)P('#8ded59',[-55+w2*2,10+w1*3,-61+w2*2.4,17+w2*3,-51+w2*1.8,11+w1*2.5],o);
  if(worn){
    P('#5c2818',[-33,-2,-41,11,-46+w3*1.5,25,-39+w3*1.2,28,-36+w3,18,-28,2],o);
    P('#8a3f24',[-33,0,-39,12,-43+w3*1.4,24,-39+w3,24,-35+w3,14,-30,2]);
    P('#8ded59',[-41+w3,15,-49+w3*1.4,18,-42+w3,20],o);
  }else{
    P('#5c2818',[-33,-2,-43,12,-48+w3*2,28+w1,-55+w2*2.5,46+w2*2,-46+w2*2,39+w1*1.5,-41+w3*1.5,24+w1,-36,12,-28,2],o);
    P('#8a3f24',[-33,0,-41,13,-46+w3*1.8,28+w1,-52+w2*2.2,42+w2*1.8,-46+w2*1.8,36+w1*1.4,-40+w3*1.4,23+w1,-35,11,-30,2]);
    P('#2d6134',[-36,8,-44,16,-45+w3*1.5,24+w1,-39+w3,18]);
    P('#8ded59',[-44+w3,17,-53+w3*1.6,19,-46+w3,23],o);
    P('#8ded59',[-48+w2*2,32+w1,-57+w2*2.4,35+w2,-50+w2*2,37+w1],o);
  }
  P('#1b3d24',[-33,-19,-42,-15,-44,-6,-38,3,-28,2,-24,-7,-26,-16],o);
  P('#488a3e',[-33,-17,-40,-14,-41,-7,-37,0,-29,0,-26,-7,-28,-14]);
  P('#8ded59',[-41,-13,-48,-16,-42,-8],o);
  P('#8ded59',[-36,1,-40,8,-32,2],o);
  P('#6e1423',[-33,-16,-40,-12,-41,-5,-35,1,-27,-1,-25,-9,-28,-15],o);
  P('#a82032',[-33,-14,-38,-11,-39,-6,-34,-1,-28,-3,-27,-9,-29,-13]);
  P('#d93848',[-33,-12,-36,-9,-35,-5,-31,-5,-29,-9,-31,-11]);
  if(!worn)P('#6e1423',[-33,-10,-35,-8,-33,-6,-31,-8]);
}
function sextonCrest39(P,t,worn){
var s=Math.sin(t*3)*1.5,k='#1a1208',g='#ffcf56',o='#c98a2a',d='#7a4e14';
P(d,[-16,-12,11,-12,9,-16,-14,-16],2.2);
P(o,[-14,-16,9,-16,7,-22,-12,-22],2.2);
P(g,[-12,-22,7,-22,5,-30,-2.5,-36,-10,-30],2.2);
P(k,[-8,-22,-8,-27,-6,-29,-4,-27,-4,-22],0);
P(k,[-1,-22,-1,-27,1,-29,3,-27,3,-22],0);
P(g,[-4,-36,-1,-36,-1.5,-40,-3.5,-40],2.2);
P('#fff3c4',[-9,-29,-3,-34,-3,-32,-8,-28],0);
if(!worn){P(g,[-2.5+s,-27,-1+s,-23,-4+s,-23],2.2);}
else{P(k,[5,-16,9,-16,7,-20],0);P(o,[6,-26,9,-24,7,-21],2.2);}
}
function sextonBack39(P,t,worn){
var k='#14100a',m='#2a2218',g='#ffcf56',o='#c98a2a',d='#7a4e14',a=Math.sin(t*2.4)*5,h=[30,38,24,32,18],i,x,y;
P(d,[-24,-6,-62,-6,-62,2,-24,2],2.2);
for(i=0;i<5;i++){x=-28-i*7;y=-6-h[i]*(worn&&i==2?0.6:1);
P(k,[x,-6,x-6,-6,x-6,y,x,y],2.2);
P(m,[x-1,-6,x-2.5,-6,x-2.5,y+2,x-1,y+2],0);
P(g,[x+1,y,x-7,y,x-6,y+4,x,y+4],2.2);
P(o,[x-1,y+8,x-5,y+8,x-3,y+12],0);}
if(worn)P(k,[-42,-30,-46,-26,-41,-24],0);
P(o,[-40,2,-46,2,-43,10],2.2);
P(g,[-43,10,-43+a,26,-35+a*1.2,26,-37+a,40,-49+a,40,-51+a*1.2,26,-43+a,26],2.2);
P(d,[-49+a,40,-37+a,40,-38+a,36,-48+a,36],0);
P(k,[-45+a,40,-41+a,40,-42+a*1.1,46,-44+a*1.1,46],2.2);
P('#fff3c4',[-48+a,30,-46+a,28,-46+a,36],0);
P('#ffda6a',[-61,-12,-29,-12,-29,-8,-61,-8],1.3)
P('#ee9c31',[-60,-4,-52,1,-43,-5,-32,1,-30,-5])
P('#ffdc70',[-44,9,-42,9,-42+a,25,-44+a,25])
P('#fff7af',[-51+a,29,-48+a,27,-38+a,27,-41+a,29])
}
function mothCrest39(P,t,worn){
var s=Math.sin(t*3)*1.5,o=2.2;
P('#3a1450',[-16,-12,11,-12,7,-17,-12,-17],o);
P('#7a2a9a',[-13,-13,8,-13,5,-16,-10,-16],0);
P('#2a0c3a',[-6,-16,-9,-26,-14,-34+s,-20,-38+s,-17,-40+s,-10,-36,-5,-27,-2,-16],o);
P('#e59cff',[-8,-24,-12,-32+s,-15,-36+s,-13,-33,-7,-25],0);
if(!worn){
P('#2a0c3a',[0,-16,2,-26,6,-33-s,12,-36-s,13,-33-s,8,-31,5,-25,3,-16],o);
P('#c060e0',[2,-24,6,-31-s,10,-33-s,4,-25],0);
}else P('#2a0c3a',[0,-16,2,-23,5,-24,3,-16],o);
P('#5a1a20',[-5,-21,-1,-24,3,-21,-1,-17],o);
P('#ffb020',[-3,-21,-1,-23,1,-21,-1,-19],0);
P('#fff0a0',[-2,-21,-1,-22,0,-21],0);
}
function mothBack39(P,t,worn){
var f=Math.sin(t*2.4)*2,o=2.2,k='#1a0820';
P('#4a1468',[-20,-14,-40,-38+f,-60,-42+f,-64,-28+f,-56,-10,-34,2,-20,-2],o);
P('#a03cc8',[-24,-12,-40,-32+f,-56,-36+f,-58,-26+f,-50,-12,-30,-4],0);
P('#e59cff',[-38,-28+f,-52,-32+f,-54,-24+f,-44,-18],0);
P('#ffc030',[-48,-30+f,-54,-28+f,-52,-22+f,-46,-24+f],o);
P(k,[-50,-27+f,-52,-26+f,-50,-24+f],0);
P(k,[-22,-10,-56,-34+f,-55,-33+f,-23,-9],0);
P(k,[-22,-8,-60,-24+f,-60,-23+f,-23,-6],0);
P('#3a0e50',[-20,4,-36,6-f,-56,22-f,-62,40-f,-52,48-f,-34,36,-20,18],o);
P('#d03c9c',[-24,8,-38,10-f,-54,26-f,-56,40-f,-48,44-f,-30,30],0);
if(!worn){
P('#f070c8',[-34,16-f,-48,24-f,-50,36-f,-38,30],0);
P('#ffd040',[-40,26-f,-48,30-f,-46,38-f,-38,34-f],o);
P(k,[-42,30-f,-45,32-f,-42,34-f],0);
P(k,[-22,10,-52,42-f,-51,43-f,-23,12],0);
}else{
P('#1a0820',[-50,30-f,-56,40-f,-48,38-f,-52,34-f],0);
P('#1a0820',[-58,-30+f,-64,-28+f,-60,-22+f],0);
}
P('#ffd668',[-59,-38+f,-51,-35+f,-58,-34+f])
P('#f9b5dd',[-55,-17+f,-45,-13+f,-47,-10+f])
P('#ffcf90',[-58,39-f,-52,44-f,-53,40-f])
}
// Front-to-back cut paper layers. Headpieces, capes and shoulder marks
// answer to the same attachment and wear state as the rest of the armor.
const regalia39={
 r:[rCrest39,rBack39,['#47628d','#1a254d','#e6f764','#809639','#304823','#ffffbb']],
 s:[sCrest39,sBack39,['#ea3040','#6f1328','#ffdd7d','#b12c49','#491534','#ffada0']],
 b:[bCrest39,bBack39,['#914424','#401c21','#ffae55','#996644','#473549','#ffdb7a']],
 m:[mCrest39,mBack39,['#098d76','#173043','#47f8c9','#d19036','#65402e','#fffdbc']],
 glass:[glassCrest39,glassBack39,['#33439c','#21184a','#91ebff','#4ebfee','#293878','#ceffff']],
 wolf:[wolfCrest39,wolfBack39,['#3c7741','#152a2e','#8ded59','#a7443b','#422337','#fff982']],
 sexton:[sextonCrest39,sextonBack39,['#593239','#1f1526','#ffcf56','#d58639','#7f331a','#ffef9e']],
 moth:[mothCrest39,mothBack39,['#ab46ad','#301d58','#fca8ff','#aa61e4','#492780','#fff3bf']]
};

const uniforms35={
 cantor:['#6e4bb7','#232148','#f8ddff','#a0a9fb','#4c4287','#e1fdff'],
 warden:['#872f19','#34151c','#fd883f','#554645','#241b24','#fdb678'],
 hound:['#244c24','#161f23','#c5e957','#943138','#3f182b','#ff9490'],
 gild:['#bc2e6c','#431835','#f5d249','#ce9231','#653e0c','#fff5ac'],
 tide:['#198b86','#094048','#eeb352','#ba882f','#513221','#ffffbb'],
 stag:['#5899c6','#192e56','#c8f5ff','#a4ddea','#29446c','#f9ffff'],
 sexton:['#a44615','#36141a','#ffc748','#c88e39','#573228','#fff4ae'],
 wolf:['#c92139','#520d24','#ffba7e','#873134','#381433','#ffb36f'],
 moth:['#a973d8','#411e63','#ffeab2','#d6ae63','#59316a','#fff8c9'],
 glass:['#027b90','#142958','#93f7fa','#35c4cc','#1a3d67','#afffff']
};
function pose(keys,t){
  for(let i=1;i<keys.length;i++){
    let [ta,a]=keys[i-1], [tb,b]=keys[i];
    if(t<=tb){
      let f=clamp((t-ta)/(tb-ta));
      return mix(a,b,f*f*(3-2*f))
    }
  }
  return keys[keys.length-1][1]
}
// Index 0 is the telegraph, 1 the accelerated motion, 2 contact, 3 follow-through.
const foePoses={
 jab:[
  [-10,-33,-.18,-5,-64,33,-88,-30,-6,30,-6,-.08],
  [-4,-36,.06,-6,-57,41,-83,-29,-6,31,-6,.04],
  [11,-37,.43,11,-51,87,-76,-24,-8,31,-6,.17],
  [11,-36,.39,11,-50,73,-69,-24,-7,34,-6,.16]],
 cross:[
  [-12,-33,-.32,-62,-80,25,-57,-32,-6,27,-6,-.12],
  [-4,-36,.07,-28,-87,29,-44,-30,-6,34,-6,.09],
  [14,-36,.57,94,-65,20,-48,-25,-9,37,-6,.18],
  [17,-30,.73,82,-38,26,-46,-20,-12,40,-6,.4]],
 rush:[
  [-20,-24,.24,-58,-38,26,-45,-36,-6,18,-6,.18],
  [-2,-25,.77,-22,-53,46,-44,-44,-8,30,-6,.36],
  [16,-29,.94,99,-48,75,-65,-31,-14,39,-6,.36],
  [20,-28,1,88,-30,71,-54,-25,-16,44,-6,.47]],
 sweep:[
  [-9,-22,.12,-45,-17,19,-73,-38,-6,33,-6,.25],
  [-4,-21,.42,10,-10,29,-70,-31,-6,27,-6,.28],
  [11,-20,.95,101,-18,30,-55,-32,-7,44,-6,.52],
  [19,-21,1.12,83,-11,5,-55,-29,-8,48,-6,.58]],
 uppercut:[
  [-11,-25,.12,-27,-15,28,-55,-36,-6,25,-6,.26],
  [1,-24,.53,22,-18,38,-40,-30,-7,28,-6,.2],
  [11,-43,.51,81,-82,19,-51,-23,-10,33,-6,-.21],
  [16,-55,.16,50,-139,3,-61,-16,-19,32,-6,-.41]],
 smash:[
  [-5,-45,-.28,-46,-125,1,-138,-31,-6,24,-6,-.25],
  [4,-43,.31,35,-129,52,-119,-27,-6,35,-6,.04],
  [17,-28,1.07,98,-37,85,-43,-20,-10,41,-6,.64],
  [20,-21,1.17,90,-17,72,-16,-17,-8,44,-6,.85]],
 burst:[
  [0,-47,-.09,-67,-102,63,-99,-29,-6,29,-6,-.28],
  [0,-43,.09,-61,-72,60,-72,-31,-6,32,-6,-.04],
  [0,-22,.57,-24,-17,55,-17,-39,-6,36,-6,.54],
  [1,-19,.72,-18,-15,53,-16,-40,-6,39,-6,.73]],
 shoulder:[
  [-10,-29,.14,-4,-48,30,-66,-33,-6,26,-6,.21],
  [0,-29,.64,22,-50,44,-46,-39,-6,28,-6,.33],
  [17,-29,.91,68,-58,49,-34,-28,-11,41,-6,.42],
  [24,-28,1.07,76,-48,51,-33,-25,-17,49,-6,.58]],
 grab:[
  [-4,-35,.11,-28,-69,56,-72,-27,-6,26,-6,.11],
  [4,-37,.39,33,-85,69,-69,-26,-6,31,-6,.19],
  [12,-38,.67,85,-78,98,-53,-25,-8,39,-6,.28],
  [8,-37,.35,47,-51,60,-67,-24,-10,38,-6,.12]]
};
const tideKeys36={rush:[[-18,-44,-.52,-54,-58,-38,-96,-32,-8,6,-12,-.38],[8,-30,.72,-12,-14,68,-26,-26,-10,22,-14,.42],[28,-24,1.15,96,-14,82,-48,-16,-14,48,-6,.68],[16,-48,.22,52,-112,-24,-96,-12,-16,32,-8,-.12]],return:[[22,-36,.68,84,-52,72,-28,-8,-6,44,-10,.45],[4,-46,-.18,32,-78,18,-56,-18,-14,28,-12,-.1],[-18,-42,-.65,-62,-62,-28,-48,-36,-10,12,-16,-.42],[-6,-48,-.12,-38,-92,26,-84,-24,-12,16,-8,-.05]],grab:[[-14,-46,-.44,-66,-86,22,-104,-28,-12,14,-10,-.28],[12,-42,.48,74,-84,66,-44,-14,-14,34,-12,.26],[20,-34,.78,62,-42,48,-76,-10,-6,42,-8,.52],[6,-50,-.26,28,-112,-18,-82,-16,-18,22,-14,-.22]],uppercut:[[-10,-22,.85,-22,-18,28,-14,-34,-6,18,-6,.48],[8,-38,.28,54,-52,-16,-62,-18,-8,26,-12,.12],[16,-52,-.32,38,-142,-28,-84,-8,-16,28,-22,-.36],[10,-50,-.48,-36,-116,32,-124,-14,-14,24,-10,-.42]],lunge:[[-20,-26,.72,-44,-32,14,-22,-42,-6,10,-8,.38],[16,-32,.95,88,-42,32,-24,-22,-14,36,-10,.55],[30,-48,.18,76,-132,-4,-82,2,-16,42,-18,-.18],[24,-50,-.35,-24,-108,46,-126,-2,-12,38,-14,-.32]],burst:[[0,-44,.32,24,-66,8,-88,-16,-12,18,-12,.28],[0,-48,-.05,-34,-86,38,-88,-20,-14,22,-14,-.08],[0,-52,-.28,-72,-92,52,-96,-28,-16,30,-16,-.44],[0,-46,.08,-54,-68,58,-72,-22,-8,24,-8,.06]],smash:[[-12,-52,-.56,-44,-138,-18,-142,-24,-18,16,-14,-.48],[8,-44,.52,66,-116,58,-102,-22,-18,28,-12,.34],[22,-22,1.18,92,-16,84,-24,-18,-10,46,-6,.74],[14,-38,.42,74,-44,-16,-56,-20,-6,38,-8,.18]]};
function tideAura36(c,t,p,st,move,p2,hx,hy){
  c.save();
  const sin=Math.sin,cos=Math.cos,pi=Math.PI;
  const isW=st==='windup',isS=st==='strike',isWk=st==='walk';
  const w=isW?p:isS?Math.max(0,1-p/.39):0;
  const hit=isS?Math.exp(-Math.pow((p-0.44)/0.16,2)):0;
  const swp=isS?sin(Math.min(1,p/0.44)*pi*0.5)*(1-Math.max(0,(p-0.5)/0.5)):0;
  const amp=(isWk?1.35:1)+w*0.6+hit*0.8;
  const ph=p2?1.25:1,ox=hx-8,oy=Math.min(-44,hy+28);
  const bg=c.createRadialGradient(ox,oy,10,ox,oy,115*ph);
  bg.addColorStop(0,`rgba(${p2?18:10},${p2?72:46},${p2?88:72},${0.22+w*0.1+hit*0.14})`);
  bg.addColorStop(0.55,`rgba(6,20,38,${0.18+w*0.06})`);
  bg.addColorStop(1,'rgba(4,12,24,0)');
  c.fillStyle=bg;
  c.beginPath();c.arc(ox,oy,115*ph,0,pi*2);c.fill();
  const count=6,segs=9;
  for(let i=0;i<count;i++){
    const f=i/(count-1)-0.5;
    const baseA=pi+(f*2.25)-w*0.35*Math.sign(f||1);
    const sweepA=swp*(f<0?1.35:-1.15);
    const len=(78+((i%3)*16)+w*12+swp*26)*ph;
    const baseW=(7.5-(i%2)*1.5)*ph;
    const pts=[];
    let x=ox,y=oy,ang=baseA+sweepA*0.35;
    for(let k=0;k<=segs;k++){
      const u=k/segs;
      const wave=sin(t*2.1+1.35*w-u*4.2+i*1.45)*(0.22+u*0.36)*amp;
      const coil=(0.32+w*0.98)*u*(f<0?-1:1);
      const whip=swp*(1-u*0.4)*(f<0?0.48:-0.42);
      ang+=wave*0.32+coil*0.24+whip*0.22;
      if(k>0){const step=len/segs;x+=cos(ang)*step;y+=sin(ang)*step;}
      if(y>0)y*=.25;pts.push([x,y,ang,baseW*Math.pow(1-u,1.25)]);
    }
    c.beginPath();
    for(let k=0;k<=segs;k++){
      const [px,py,pa,pw]=pts[k];
      const nx=-sin(pa)*pw,ny=cos(pa)*pw;
      k?c.lineTo(px+nx,py+ny):c.moveTo(px+nx,py+ny);
    }
    for(let k=segs;k>=0;k--){
      const [px,py,pa,pw]=pts[k];
      const nx=-sin(pa)*pw,ny=cos(pa)*pw;
      c.lineTo(px-nx,py-ny);
    }
    c.closePath();
    const al=(i%2?0.68:0.79)+w*0.08+hit*0.1;
    c.fillStyle=i%2?`rgba(18,92,106,${al})`:`rgba(12,32,62,${al})`;
    c.fill();
    c.strokeStyle=`rgba(56,172,182,${0.42+w*0.14+hit*0.16})`;
    c.lineWidth=1;c.stroke();
    for(let k=2;k<segs;k+=2){
      const [px,py,,pw]=pts[k];
      const ga=0.46+w*0.18+hit*0.34+(p2?0.12:0);
      c.fillStyle=`rgba(238,192,92,${ga})`;
      c.beginPath();c.arc(px,py,Math.max(1.1,pw*0.42),0,pi*2);c.fill();
    }
  }
  c.lineCap='round';
  for(let r=0;r<2;r++){
    const rad=(36+r*18+w*10+hit*14)*ph;
    const a0=-1.1+sin(t*1.5+r)*0.25-swp*0.4;
    const a1=a0+1.5+w*0.4+hit*0.7;
    c.strokeStyle=r?`rgba(238,194,96,${0.14+w*0.18+hit*0.24})`:`rgba(62,196,204,${0.16+w*0.16+hit*0.22})`;
    c.lineWidth=1.5+hit*1.2;
    c.beginPath();c.arc(ox+swp*18,oy,rad,a0,a1);c.stroke();
  }
  c.restore();
}
function tideHit36(c,t,p,move,p2,hx,hy,nx,ny,fx,fy){
if(p<=0||p>=1)return;
const alpha=c.globalAlpha??1;c.save();
const a=p<.44?Math.pow(p/.44,.75):Math.pow((1-p)/.56,1.35);
const imp=Math.max(0,1-Math.abs(p-.44)*5.5);
const teal=p2?'#073b48':'#0b4d5c',foam=p2?'#63ffe4':'#4ce8cf',wht='#ebfffc',gold=p2?'#ffc233':'#f0b849';
const cr=(x,y,r1,r2,a0,a1,col,al,sx=1,sy=1)=>{
c.save();c.translate(x,y);c.scale(sx,sy);c.globalAlpha=alpha*a*al;c.fillStyle=col;
c.beginPath();c.arc(0,0,r1,a0,a1);c.arc(0,0,r2,a1,a0,true);c.closePath();c.fill();c.restore();
};
const sw=(x0,y0,cx,cy,x1,y1,w,col,al)=>{
c.globalAlpha=alpha*a*al;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';
c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);c.stroke();
};
const dots=(ox,oy,rx,ry,n,ang,spd)=>{
for(let i=0;i<n;i++){
const k=i*1.618+p*spd,u=ang+Math.sin(k*2.1)*.85,d=(.45+((i*37)%10)/14)*p;
const x=ox+Math.cos(u)*rx*d,y=oy+Math.sin(u)*ry*d,r=(i%3?2.4:1.6)*(1-p*.45);
c.globalAlpha=alpha*a*(i%3?.9:.85);c.fillStyle=i%3?wht:gold;
c.beginPath();c.arc(x,y,r,0,6.283);c.fill();
}
};
if(move==='rush'){
const x=28+p*71,y=-21+Math.sin(p*3.14)*6;
cr(x-16,y-10,56,38,-.35,.72,teal,.82,1.25,.55);
cr(x-10,y-10,54,44,-.28,.64,foam,.9,1.25,.55);
sw(nx,ny,x+8,y+12,x+28,y-6,2.8,gold,.92);
sw(fx,fy,x-4,y+4,x+20,y-14,1.8,wht,.75);
dots(x+14,y-4,36,18,7,-.15,4);
}else if(move==='undertow'){
const x=86-p*56,y=-42+Math.sin(p*6.28)*7;
cr(x+12,y,46,30,2.3,3.95,teal,.82,1.2,.75);
cr(x+8,y,44,36,2.45,3.85,foam,.9,1.2,.75);
sw(84,-34,x+18,y-22,nx,ny,3,gold,.9);
sw(76,-52,x+10,y+16,fx,fy,2,wht,.75);
dots(x+6,y,38,24,7,3.14,4.5);
}else if(move==='grab'){
const cx=72+Math.sin(p*3.14)*9,cy=-44,r=22+Math.sin(p*3.14)*14,rot=p*4.2+t*2;
cr(cx,cy,r+12,r-1,rot,rot+2.5,teal,.82,1.1,.85);
cr(cx,cy,r+10,r+3,rot+3.14,rot+5.4,foam,.9,1.1,.85);
cr(cx,cy,r-2,r-6,rot+1.1,rot+4.1,gold,.88,1,.8);
sw(nx,ny,cx-14,cy-22,cx+r,cy,2.2,wht,.72);
dots(cx,cy,36,30,6,rot,3.5);
}else if(move==='uppercut'){
const x=26+p*34,y=-18-p*68;
cr(x-8,y+24,62,42,-1.65,-.15,teal,.85,.85,1.25);
cr(x-4,y+22,60,49,-1.55,-.25,foam,.92,.85,1.25);
sw(nx,ny,x+36,y+18,x+14,y-36,3.2,gold,.95);
sw(fx,fy,x+24,y+26,x+4,y-26,1.8,wht,.8);
dots(x+18,y-10,26,48,8,-1.2,5);
}else if(move==='burst'){
const cy=hy+36,sp=22+p*62;
cr(hx+sp*.35,cy,44,28,-.85,.85,teal,.82,1.2,.78);
cr(hx+sp*.42,cy,42,34,-.75,.75,foam,.92,1.2,.78);
cr(hx-sp*.35,cy,44,28,2.29,3.99,teal,.82,1.2,.78);
cr(hx-sp*.42,cy,42,34,2.39,3.89,foam,.92,1.2,.78);
sw(hx+10,cy,hx+sp*.7,cy-16,hx+sp+14,cy+4,2.6,gold,.9);
sw(hx-10,cy,hx-sp*.7,cy-16,hx-sp-14,cy+4,2.6,gold,.9);
dots(hx+sp*.65,cy,30,26,5,0,4);dots(hx-sp*.65,cy,30,26,5,3.14,4);
}else{
const cx=56,sp=18+p*52;
sw(hx+14,hy+20,cx+8,-44,cx,-2,6*(1-p*.5),teal,.75);
sw(nx,ny,cx+12,-38,cx,0,2.8,gold,.92);
cr(cx,2,sp,sp*.62,3.25,6.17,teal,.84,1.25,.52);
cr(cx,2,sp*.96,sp*.76,3.35,6.07,foam,.94,1.25,.52);
cr(cx,0,sp*.75,sp*.64,0,6.28,gold,.75*imp,1.35,.22);
dots(cx,-8,54,34,8,-1.57,5);
}
if(imp>.05){
const ix=move==='burst'?hx:move==='smash'?56:move==='uppercut'?62:move==='grab'?80:93;
const iy=move==='smash'?-6:move==='uppercut'?-78:move==='rush'?-24:move==='grab'?-44:-48;
c.globalAlpha=alpha*imp*.85;c.strokeStyle=wht;c.lineWidth=2;
c.beginPath();c.arc(ix,iy,8+(1-imp)*22,0,6.283);c.stroke();
}
c.restore();
}
const stagKeys36={punch:[[-12,-38,-.22,-48,-52,18,-58,-34,-6,14,-6,-.35],[4,-34,.58,-18,-48,62,-54,-24,-8,28,-6,.45],[18,-30,1.02,12,-34,92,-44,-18,-12,40,-6,.82],[22,-26,1.18,4,-26,28,-22,-14,-14,44,-6,.95]],rush:[[-18,-28,.42,-42,-44,30,-48,-38,-14,10,-6,.55],[6,-30,.95,-8,-38,68,-36,-28,-18,32,-12,.78],[24,-28,1.22,10,-28,18,-36,-16,-16,46,-8,.92],[28,-32,.88,14,-42,82,-48,-8,-10,50,-6,.42]],return:[[16,-26,-.18,-24,-46,52,-52,-10,-6,44,-6,-.22],[4,-38,-.42,-44,-54,32,-68,-22,-6,26,-16,-.38],[-8,-46,-.52,-56,-56,20,-86,-30,-6,14,-24,-.45],[-4,-40,.08,-32,-58,40,-70,-24,-6,20,-6,.05]],uppercut:[[-10,-22,.98,-20,-26,54,-24,-32,-6,16,-6,.85],[4,-36,.22,-24,-54,56,-88,-22,-8,28,-10,-.15],[14,-50,-.36,-32,-68,44,-122,-14,-16,34,-22,-.72],[10,-44,-.24,-38,-66,48,-104,-18,-10,30,-12,-.48]],lunge:[[-16,-24,.86,-32,-34,48,-30,-38,-6,12,-6,.72],[8,-34,.46,-14,-50,74,-78,-24,-12,34,-8,.12],[22,-46,-.12,-22,-66,66,-114,-12,-18,44,-20,-.58],[24,-36,.32,-6,-56,76,-68,-8,-6,46,-6,.18]],grab:[[-12,-34,.28,-44,-54,46,-62,-34,-6,14,-6,-.28],[8,-32,.78,4,-46,86,-52,-20,-8,32,-6,.62],[18,-30,1.04,74,-34,94,-48,-16,-8,40,-6,.88],[6,-42,-.26,-38,-62,38,-96,-22,-6,26,-6,-.64]],burst:[[-6,-48,-.46,-64,-68,24,-96,-24,-6,18,-36,-.42],[2,-38,.24,-34,-62,56,-68,-22,-6,24,-22,.25],[6,-24,.62,-18,-38,76,-42,-24,-6,30,-6,.58],[4,-34,.16,-36,-56,54,-66,-22,-6,26,-6,-.12]],smash:[[-12,-46,-.48,-54,-126,-36,-132,-32,-6,14,-14,-.52],[4,-38,.44,42,-112,58,-116,-24,-8,28,-6,.22],[17,-28,1.07,89,-37,85,-43,-20,-10,41,-6,.64],[20,-22,1.24,48,-10,36,-14,-18,-12,42,-6,.86]]};
function stagAura36(c,t,p,st,move,p2,hx,hy){
  c.save();
  const x0=hx==null?5:hx,y0=hy==null?-94:hy;
  const isW=st==='windup',isS=st==='strike',isWk=st==='walk';
  const b=Math.sin(t*(isWk?5.4:2.2))*(isWk?4.5:2.2);
  const hit=isS?Math.max(0,1-Math.abs(p-.44)*4.5):0;
  const sh=isS?Math.max(0,(p-.38)/.62):0;
  const lum=Math.min(1,(isW?.32+p*.68:isS?.25+hit*.75:isWk?.28:.18)*(p2?1.25:1));
  const ax=x0-2+(isS?(p-.44)*14:isW?-p*5:0),ay=y0-20+b*.7+(isW?p*4:0);
  const c1=p2?'190,235,255':'165,222,248',c2=p2?'120,175,255':'110,190,232';
  const g=c.createRadialGradient(ax,ay+6,6,ax,ay+6,isW?62+p*16:58+hit*18);
  g.addColorStop(0,`rgba(${c1},${(.16*lum).toFixed(3)})`);
  g.addColorStop(.55,`rgba(${c2},${(.08*lum).toFixed(3)})`);
  g.addColorStop(1,`rgba(${c2},0)`);
  c.fillStyle=g;c.beginPath();c.arc(ax,ay+6,78,0,6.283);c.fill();
  const segs=6,rx=46-(isW?p*5:0)+sh*26,ry=27-(isW?p*3:0)+sh*14;
  for(let i=0;i<segs;i++){
    const a=i*1.0472+t*.35+(isW?p*.45:0)+(i%2?sh*.5:-sh*.6);
    const ca=Math.cos(a),sa=Math.sin(a);
    const sx=ax+ca*rx+(isS?sh*(ca*18+12):0),sy=ay+sa*ry+(isS?sh*(sa*10-8):0);
    const rot=a+1.57+(sh*(i%2?1.4:-1.2));
    const al=Math.max(0,(.22+lum*.42)*(1-sh*.82));
    if(al<.01)continue;
    c.save();c.translate(sx,sy);c.rotate(rot);
    const w=11+(i%2)*4-(sh*3),h=3.2+(lum*1.4);
    c.fillStyle=`rgba(${c1},${al.toFixed(3)})`;
    c.beginPath();c.moveTo(-w,0);c.lineTo(-w*.4,-h);c.lineTo(w*.55,-h*.7);
    c.lineTo(w,0);c.lineTo(w*.35,h*.85);c.lineTo(-w*.5,h*.55);c.closePath();c.fill();
    c.strokeStyle=`rgba(235,250,255,${(al*1.15).toFixed(3)})`;c.lineWidth=.9;
    c.beginPath();c.moveTo(-w*.55,0);c.lineTo(w*.55,0);c.moveTo(0,-h*.9);c.lineTo(0,h*.9);c.stroke();
    c.restore();
  }
  if(hit>.02){
    c.strokeStyle=`rgba(${c1},${(hit*.38).toFixed(3)})`;c.lineWidth=1.4;
    c.beginPath();
    for(let i=0;i<8;i++){
      const a=i*.7854+t*.3,r1=28+(1-hit)*32,r2=r1+9+hit*8;
      c.moveTo(ax+Math.cos(a)*r1,ay+Math.sin(a)*r1*.65);
      c.lineTo(ax+Math.cos(a)*r2,ay+Math.sin(a)*r2*.65);
    }
    c.stroke();
  }
  for(let i=0;i<4;i++){
    const a=i*1.57+t*.45+(isW?p*.9:0),gl=Math.pow(Math.max(0,Math.sin(t*3.2+i*2.1)),3);
    const al=(.12+gl*.45+hit*.35)*lum*(1-sh*.6);
    if(al<.03)continue;
    const gx=ax+Math.cos(a)*(rx*.95),gy=ay+Math.sin(a)*(ry*.95);
    const s=3.5+gl*4.5+hit*4;
    c.fillStyle=`rgba(240,252,255,${Math.min(.75,al).toFixed(3)})`;
    c.beginPath();c.moveTo(gx,gy-s);c.lineTo(gx+s*.25,gy-s*.25);c.lineTo(gx+s,gy);
    c.lineTo(gx+s*.25,gy+s*.25);c.lineTo(gx,gy+s);c.lineTo(gx-s*.25,gy+s*.25);
    c.lineTo(gx-s,gy);c.lineTo(gx-s*.25,gy-s*.25);c.closePath();c.fill();
  }
  const n=p2?14:10;
  for(let i=0;i<n;i++){
    const h1=Math.sin(i*12.9898)*43758.5453,f1=h1-Math.floor(h1);
    const h2=Math.sin(i*78.233)*43758.5453,f2=h2-Math.floor(h2);
    const cyc=(t*.28+f1)%1;
    let fx=(f2-.5)*126+Math.sin(t*2+i)*9+(isS?sh*(24+f1*34):0);
    let fy=-12-cyc*132+b*.5;
    if(isW){fx+=(ax-fx)*p*.32;fy+=(ay-fy)*p*.32;}
    const sz=1.6+(i%3)*1.1,al=Math.sin(cyc*3.1416)*(.16+lum*.28);
    c.save();c.translate(fx,fy);c.rotate(t*(i%2?1.8:-1.5)+i);
    c.fillStyle=`rgba(${c1},${al.toFixed(3)})`;
    c.beginPath();c.moveTo(0,-sz*1.6);c.lineTo(sz*.7,0);c.lineTo(0,sz*1.6);c.lineTo(-sz*.7,0);c.closePath();c.fill();
    c.restore();
  }
  c.restore();
}
function stagHit36(c,t,p,move,p2,hx,hy,nx,ny,fx,fy){
  if(p<=0||p>=1)return;
  const alpha=c.globalAlpha??1;c.save();
  const a=p<0.44?Math.min(1,p/0.32):Math.pow(1-(p-0.44)/0.56,1.45);
  const hit=p>=0.44?Math.exp(-(p-0.44)*8):0;
  const ext=p<0.44?p/0.44:1;
  const cy=p2?'#0a8fb0':'#0c6f8c',ice=p2?'#d8f9ff':'#b8ecff',gl='#f4feff';
  const sh=(x,y,ang,l,w,col,edge)=>{
    c.save();c.translate(x,y);c.rotate(ang);
    c.fillStyle=col;c.beginPath();c.moveTo(l,0);c.lineTo(0,w);c.lineTo(-l*0.35,0);c.lineTo(0,-w);c.closePath();c.fill();
    if(edge){c.strokeStyle=gl;c.lineWidth=1.4;c.beginPath();c.moveTo(-l*0.2,-w*0.2);c.lineTo(l,0);c.lineTo(0,w*0.6);c.stroke();}
    c.restore();
  };
  c.lineCap='butt';c.lineJoin='miter';
  if(move==='punch'){
    const sx=hx+21,sy=hy-4,reach=23*ext;
    c.globalAlpha=alpha*a*0.85;
    sh(sx+reach*0.55,sy,0,reach*0.62,10+hit*5,cy,0);
    sh(sx+reach*0.62,sy-2,-0.04,reach*0.5,5.5+hit*3,ice,1);
    for(let i=-1;i<=1;i+=2)sh(sx+reach*0.48,sy+i*14,i*0.18,26*ext,3.5,ice,1);
    if(hit>0.05){c.globalAlpha=alpha*hit;sh(sx+reach,sy,0,20,12,gl,0);}
  }else if(move==='rush'){
    const rx=hx+9+ext*43,ry=hy+8;
    c.globalAlpha=alpha*a*0.58;
    c.fillStyle=cy;c.beginPath();c.moveTo(rx+12,ry);c.quadraticCurveTo(rx-18,ry-48,rx-62,ry-30);
    c.lineTo(rx-36,ry);c.lineTo(rx-62,ry+30);c.quadraticCurveTo(rx-18,ry+48,rx+12,ry);c.fill();
    c.strokeStyle=gl;c.lineWidth=2.2;c.beginPath();c.moveTo(rx-44,ry-34);c.quadraticCurveTo(rx-8,ry-28,rx+12,ry);
    c.quadraticCurveTo(rx-8,ry+28,rx-44,ry+34);c.stroke();
    for(let i=0;i<3;i++)sh(rx-15-i*11,ry+(i-1)*20,0,22+i*4,3,ice,1);
  }else if(move==='uppercut'){
    const ox=hx+18,oy=hy+22,r=68,s0=0.55,s1=-1.28*ext+0.55*(1-ext);
    c.globalAlpha=alpha*a*0.88;
    c.fillStyle=cy;c.beginPath();c.arc(ox,oy,r,s0,s1,true);c.arc(ox-8,oy+6,r*0.74,s1,s0,false);c.closePath();c.fill();
    c.strokeStyle=ice;c.lineWidth=4;c.beginPath();c.arc(ox,oy,r-3,s0-0.1*ext,s1,true);c.stroke();
    c.strokeStyle=gl;c.lineWidth=1.8;c.beginPath();c.arc(ox,oy,r+1,s0-0.25*ext,s1,true);c.stroke();
    const tx=ox+Math.cos(s1)*r,ty=oy+Math.sin(s1)*r;
    sh(tx,ty,s1-1.35,28*(0.5+hit*0.6),6,ice,1);
    if(p2)sh(tx-10,ty+16,s1-1.2,18,3.5,gl,0);
  }else if(move==='grab'){
    const gx=hx+64,gy=hy-12,snap=p<0.44?(1-ext)*22:hit*6;
    c.globalAlpha=alpha*a*0.9;
    for(let i=0;i<4;i++){
      const ang=(i*Math.PI/2)+0.42+(p2?0.12:0),dist=10+snap;
      sh(gx+Math.cos(ang)*dist,gy+Math.sin(ang)*dist,ang+Math.PI,24+hit*10,5.5,i%2?ice:cy,1);
    }
    if(hit>0.05){
      c.globalAlpha=alpha*hit;c.strokeStyle=gl;c.lineWidth=2;
      c.beginPath();c.moveTo(gx-16,gy);c.lineTo(gx+16,gy);c.moveTo(gx,gy-16);c.lineTo(gx,gy+16);c.stroke();
    }
  }else if(move==='burst'){
    if(p<0.44){
      c.globalAlpha=alpha*a*0.7;
      sh(26,-62*(1-ext)-10,Math.PI/2,34*ext,6,ice,1);
    }else{
      const rise=Math.min(1,(p-0.44)/0.14);
      c.globalAlpha=alpha*a*0.92;
      c.fillStyle=cy;c.beginPath();c.ellipse(54,0,42*rise,5,0,0,Math.PI*2);c.fill();
      for(let i=0;i<5;i++){
        const bx=22+i*16,h=(32+(i%2)*22+(p2?8:0))*rise,ang=-Math.PI/2+(i-2)*0.16;
        sh(bx,-h*0.42,ang,h*0.68,6.5-(i%2)*1.5,i%2?ice:cy,1);
      }
      if(hit>0.08){c.globalAlpha=alpha*hit*0.85;sh(88,-8,-0.15,24,4,gl,0);}
    }
  }else{
    const cx=(nx+fx)*0.5-22,cy0=(ny+fy)*0.5-7,r=42;
    const a0=-1.35,a1=-1.35+2.15*ext;
    c.globalAlpha=alpha*a*0.86;
    for(let k=0;k<2;k++){
      const rr=r-k*14;
      c.fillStyle=k?ice:cy;c.beginPath();c.arc(cx,cy0,rr,a0,a1,false);c.arc(cx-6,cy0-4,rr*0.72,a1,a0,true);c.closePath();c.fill();
    }
    c.strokeStyle=gl;c.lineWidth=2;c.beginPath();c.arc(cx,cy0,r+1,a0+0.2*ext,a1,false);c.stroke();
    if(hit>0.05){
      const ix=cx+Math.cos(a1)*r,iy=cy0+Math.sin(a1)*r;
      c.globalAlpha=alpha*hit;sh(ix,iy,0.35,26,7,gl,0);sh(ix-10,iy+4,-0.45,18,4,ice,1);
    }
  }
  c.restore();
}
// These two guardians share the foot and hand IK chain, but all their body
// keys and momentum are independent. A contact key coincides with enemyTurn.
function gateRig36(a,p,st,t){
 const sea=a.role35==='tide', angry=a.phase===2;
 const sw=sin(t*2.9),rise=sin(t*3.4),pace=angry?1.18:1;
 const rest=sea?[2*sw,-46+3.5*rise,-.2+.08*sw,-30+5*sw,-50+6*rise,44+4*rise,-83+8*sw,-16,-6,15,-6,-.11*rise]:
  [-5,-34+2*rise,.42+.07*sw,-17,-38+3*sw,54,-57+3*rise,-31,-6,25,-6,.22+.13*rise];
 if(angry){rest[2]+=.14;rest[11]+=sea?-.13:.22;rest[4]-=11;rest[6]-=8}
 if(st==='idle')return rest;
 if(st==='walk'){
  const w=t*(sea?6.4:10)*pace,u=sin(w),v=cos(w),left=Math.max(v,0),right=Math.max(-v,0);
  // Widow drifts forward with trailing feet. The Stag bounds with both arms.
  if(sea)return [-4,-49+4*v,.14+.1*u,-44+5*u,-70+9*v,44+6*v,-60-8*u,-20+12*u,-11-8*left,5-19*u,-7-12*right,.05+.1*v];
  return [3,-32+5*(2*v*v-1),.6+.08*v,-9-28*u,-45+17*v,44+21*u,-55-16*v,-7+32*u,-6-23*left,6-32*u,-6-23*right,.28+.18*(1-v*v)]
 }
 if(st==='windup'||st==='strike'){
  const set=sea?tideKeys36:stagKeys36;
  const key=a.action?.label==='UNDERTOW PASS'?'return':a.action?.label==='RIME LUNGE'?'lunge':a.move;
  const [load,drive,hit,through]=set[key]||set.rush;
  if(st==='windup'){
   const q=pose([[0,rest],[.63,mix(rest,load,.9)],[1,load]],p);
   // Tension in the wrists and head pulses faster as the commitment locks.
   const twitch=sin(t*52)*(angry?2.5:1.4)*p*sin(pi*p);
   q[3]+=twitch;q[6]-=twitch;q[11]+=.023*twitch;
   return q
  }
  return pose([[0,load],[.19,drive],[.44,hit],[.61,through],[.76,mix(through,rest,.18)],[1,rest]],p)
 }
 if(st==='guard')return mix(rest,sea?[-9,-39,-.22,33,-75,39,-96,-25,-6,22,-6,-.11]:
  [-10,-26,.78,41,-48,49,-68,-36,-6,24,-6,.81],clamp(p*6));
 if(st==='recover'||st==='stagger'){
  const broken=st==='stagger';
  const gasp=sea?[-10,-43,-.65,-62,-61,19,-41,-17,-6,23,-6,-.52]:[-12,-37,-.36,-53,-46,28,-65,-31,-6,21,-6,-.51];
  const sink=sea?[6,-31,.51,-13,-18,37,-27,-30,-6,19,-6,.62]:[4,-21,.97,5,-16,56,-13,-39,-6,26,-6,.95];
  if(broken)return pose([[0,rest],[.16,gasp],[.46,sink],[.83,sink],[1,rest]],p);
  if(a.reveal36)return pose([[0,rest],[.2,sink],[.46,sea?[0,-56,-.18,-67,-121,51,-127,-16,-13,15,-18,-.45]:
   [-7,-49,-.3,-56,-91,34,-110,-19,-6,31,-44,-.68]],[.77,sea?rest:sink],[1,rest]],p);
  return pose([[0,rest],[.24,mix(rest,sink,.68)],[.68,mix(rest,sink,.42)],[1,rest]],p)
 }
}
function foeRig(a,p,st,t,b,idle){
 if(a.role35==='tide'||a.role35==='stag'){
  const q=gateRig36(a,p,st,t);
  if(q)return q
 }
 const abb=a.kind==='abbess', monk=a.kind==='monk', big=a.kind==='boss'||a.kind==='brute';
 const rush=a.rush,clock=t*(abb?9:monk?10:rush?17:big?8:12);
 if(a.role35==='cantor')idle=[-6,-47+2*b,-.14,15,-71+2*b,43,-96+2*b,-18,-6,22,-6,-.13];
 else if(a.role35==='gild')idle=[-7,-35+4*b,-.22,-42,-56-3*b,57,-79+6*b,-31,-6,30,-6,.22*b];
 else if(a.role35==='warden')idle=[0,-42+b,.08,-23,-30+b,40,-52+b,-23,-6,21,-6,.18];
 else if(a.role35==='hound')idle=[-11,-26+2*b,.83,12,-11+4*b,66,-15-2*b,-43,-6,18,-6,.61];
 else if(abb)idle=[0,-45+2*b,-.06,-19,-50+4*b,46,-82+3*b,-16,-6,18,-6,.03];
 else if(monk)idle=[-2,-41+1.6*b,.11,2,-62+2*b,56,-79+1.5*b,-26,-6,29,-6,.02];
 else if(rush)idle=[-4,-32+2*b,.64,-12,-31+3*b,49,-45+4*b,-33,-6,27,-6,.35];
 switch(st){
  case 'idle':return idle;
  case 'walk':{
   const u=sin(clock),v=cos(clock),wide=rush?33:big?21:25;
   let q=idle.slice();q[1]+=3*(v*v-u*u);q[2]+=abb?.14:monk?.04:.21;
   q[3]-=u*(abb||monk?6:17);q[5]+=u*(abb||monk?6:17);
   q[7]=-4+wide*u;q[8]=-6-15*Math.max(0,v);q[9]=4-wide*u;q[10]=-6-15*Math.max(0,-v);
   return q
  }
  case 'guard':
   return mix(idle,monk||abb?[-9,-36,.03,24,-79+1.2*b,49,-52-b,-32,-6,31,-6,.17]:
     [-6,-32,.25,24,-73,43,-62,-32,-6,30,-6,.23],clamp(p*6));
  case 'evade':
   return pose([[0,idle],[.19,[-9,-26,.54,-40,-22,40,-44,-36,-6,28,-6,.26]],
      [.5,[-8,-48,-.32,-46,-103,25,-64,-18,-29,37,-18,-.31]],
      [.8,[-8,-26,.12,-31,-29,32,-42,-29,-6,31,-6,.25]],[1,idle]],p);
  case 'stagger':
   return pose([[0,idle],[.18,[-9,-29,-.44,-33,-31,21,-53,-27,-6,30,-6,-.68]],
     [.43,[-6,-26,.56,-6,-14,44,-22,-27,-6,27,-6,.74]],
     [.85,[-6,-29+b,.48,-8,-17+b,42,-25,-27,-6,27,-6,.66]],[1,idle]],p);
  case 'recover':
   return pose([[0,idle],[.23,[-2,-33,.47,-13,-25,48,-39,-30,-6,30,-6,.47]],
    [.65,[-3,-34,.39,-14,-28+b,45,-46,-30,-6,30,-6,.34]],[1,idle]],p);
  case 'windup':
  case 'strike': {
   const [wind,start,hit,follow]=foePoses[a.move==='rush'&&a.kind==='boss'?'shoulder':a.move]||foePoses.cross;
   if(st==='windup')return pose([[0,idle],[.47,mix(idle,wind,.84)],[1,wind]],p);
   return pose([[0,wind],[.24,start],[.44,hit],[.59,follow],[.73,mix(follow,idle,.19)],[1,idle]],p)
  }
 }
}

// The three throws share contact frames with the carry path in throws.js.
// Ox braces both feet, the Exile steps through, and Viper tucks into a leap.
function grappleRig(a,p,idle){
  const ox=a.style==='ox',dart=a.style==='viper',lift=a.state==='toss',slam=a.state==='clinch';
  if(a.cast?.env){
    const edge=a.cast.env.kind==='ledge';
    const lift=[-5,-47,-.15,-39,-147,34,-147,-34,-6,29,-6,-.24];
    const reach=edge?[17,-39,.46,70,-110,78,-83,-45,-27,42,-8,-.07]:
      [11,-36,.56,62,-84,83,-98,-34,-22,42,-21,.37];
    const hit=edge?[18,-41,.72,68,-102,93,-85,-38,-19,44,-6,.19]:
      [15,-29,.89,73,-68,89,-73,-35,-6,42,-6,.41];
    return pose([[.445,lift],[.56,[-13,-42,-.43,-57,-139,2,-167,-25,-33,27,-15,-.55]],
      [.62,reach],[.69,hit],[.755,edge?hit:[23,-19,1.25,76,-23,91,-20,-21,-7,48,-6,.88]],
      [.83,[16,-25,.78,51,-35,77,-38,-27,-6,40,-8,.49]],[1,idle]],p)
  }
  if(a.cast?.carry){
    const u=a.cast.walk||0,step=a.cast.walking?1:0;
    const swing=cos(u)*step,push=sin(u)*step;
    const bob=2*Math.abs(swing),stance=ox?34:29;
    const L=-(stance*(1-step)+25*swing),R=-L;
    return [-4,(ox?-49:-45)+bob,-.14+(dart?.11:0),
      ox?-44:-35,-143,ox?41:35,-144,L,-6-14*Math.max(0,push),R,-6-14*Math.max(0,-push),-.21]
  }
  const load=lift?[-7,-20,.52,29,-32,49,-48,-35,-6,31,-6,.13]:
    [-4,ox?-50:-46,-.19,-39,-147,31,-146,-32,-6,29,-6,-.32];
  const release=slam?[16,-23,1.09,76,-32,92,-39,-27,-11,43,-6,.73]:
    lift?[12,-52,.28,54,-122,67,-111,-18,-17,34,-6,-.51]:
    [15,-41,.53,68,-80,85,-89,-25,-13,41,-6,.14];
  const follow=slam?[19,-21,1.2,77,-13,92,-19,-23,-9,41,-6,.83]:
    lift?[11,-57,-.12,31,-148,48,-133,-12,-22,30,-9,-.54]:
    [20,-37,.8,83,-57,89,-72,-17,-18,45,-6,.34];
  let q=pose([
    [0,idle],[.08,[0,-30,.61,34,-51,57,-71,-29,-6,32,-6,.24]],
    [.15,[8,-36,.45,49,-55,65,-79,-31,-8,34,-6,.23]],
    [.26,[-2,-27,.61,48,-53,59,-72,-28,-6,32,-6,.11]],
    [.45,load],[.52,load],[.61,lift?[3,-35,.47,57,-72,69,-82,-30,-10,34,-6,-.21]:
      [4,-43,.38,52,-115,66,-123,-34,-7,37,-6,.05]],
    [.69,release],[.78,follow],[.88,mix(follow,idle,.21)],[1,idle]
  ],p);
  const wind=sin(pi*p),swing=sin(pi*clamp((p-.21)/.68));
  if(ox){
    q[7]-=wind*5;q[9]+=wind*3;
    q[8]=q[10]=-6;
    for(let k=3;k<=6;k++)q[k]*=1-wind*.08;
    if(!lift){
      const brace=sin(pi*clamp((p-.23)/.42));
      q[3]-=18*brace;q[4]-=7*brace;
      q[5]+=12*brace;q[6]-=7*brace
    }
  }else if(dart){
    q[7]-=swing*12;q[8]-=swing*26;
    q[9]-=swing*15;q[10]-=swing*21;
    q[11]-=swing*.11
  }else{
    q[7]+=swing*15;q[8]-=swing*7;
    q[10]-=sin(pi*clamp((p-.22)/.32))*12
  }
  return q
}
// Paired attacks. The action director handles the travel of each actor.
// These keys keep the arc of the contact point in the hands, feet and torso.
// Times are fractions of the execution, with the final contact on .68.
const finishKeys={
 ox:{
  wall:[
   [.13,[8,-33,.47,44,-46,59,-71,-33,-6,34,-6,.28]],
   [.28,[-3,-31,.06,-34,-47,25,-87,-38,-6,30,-6,-.08]],
   [.49,[-8,-29,-.14,-51,-72,-4,-100,-42,-6,30,-7,.04]],
   [.56,[-6,-27,.08,-41,-69,8,-97,-40,-6,27,-9,.13]],
   [.68,[11,-33,.66,70,-50,74,-86,-27,-9,39,-6,.17]],
   [.77,[16,-29,.78,80,-43,83,-78,-20,-12,48,-6,.27]],
   [.86,[12,-28,.68,64,-33,73,-67,-22,-9,44,-6,.32]]
  ],
  air:[
   [.14,[5,-37,.38,45,-64,59,-83,-30,-14,34,-19,.19]],
   [.21,[3,-41,.16,24,-99,46,-117,-28,-28,31,-30,-.21]],
   [.32,[-5,-44,-.28,-35,-135,21,-139,-34,-23,23,-32,-.45]],
   [.46,[-9,-49,-.37,-41,-137,18,-143,-40,-27,34,-14,-.42]],
   [.54,[-4,-45,.1,-13,-128,43,-131,-38,-24,36,-18,-.11]],
   [.61,[3,-37,.69,34,-77,90,-89,-30,-19,37,-22,.39]],
   [.68,[10,-21,1.03,48,-21,93,-23,-27,-6,44,-6,.85]],
   [.79,[14,-19,1.24,56,-15,99,-16,-22,-6,49,-6,.98]],
   [.87,[6,-21,.94,40,-22,82,-29,-26,-6,44,-6,.65]]
  ],
  ground:[
   [.16,[7,-30,.69,39,-31,60,-41,-34,-6,36,-6,.56]],
   [.33,[-5,-48,-.08,-13,-132,22,-136,-34,-6,31,-6,-.21]],
   [.51,[-11,-46,-.43,-56,-124,-21,-139,-36,-6,31,-9,-.36]],
   [.56,[-7,-44,-.18,-31,-136,6,-144,-36,-6,31,-10,-.15]],
   [.62,[6,-40,.63,63,-98,82,-113,-36,-8,38,-6,.45]],
   [.68,[15,-24,1.22,63,-27,86,-31,-30,-9,45,-6,.92]],
   [.77,[14,-17,1.32,67,-14,88,-17,-22,-6,45,-6,1.06]],
   [.87,[11,-20,1.07,58,-21,80,-26,-25,-6,44,-6,.76]]
  ],
  strike:[
   [.15,[6,-31,.43,42,-35,61,-65,-34,-6,34,-6,.23]],
   [.34,[-7,-27,.55,-30,-32,25,-35,-39,-6,24,-7,.78]],
   [.52,[-13,-27,.4,-43,-42,13,-22,-42,-6,22,-7,.63]],
   [.6,[2,-25,.84,-34,-48,3,-28,-42,-7,32,-9,.96]],
   [.68,[17,-35,1.04,-9,-48,16,-81,-20,-14,44,-6,1.21]],
   [.77,[20,-39,.77,-13,-68,29,-92,-14,-21,46,-6,.53]],
   [.87,[13,-42,.33,-10,-71,49,-77,-16,-15,41,-6,-.08]]
  ]
 },
 exile:{
  wall:[
   [.12,[-7,-41,-.07,-17,-61,21,-67,-32,-6,25,-6,.09]],
   [.23,[11,-37,.48,10,-57,91,-84,-27,-9,36,-6,.13]],
   [.32,[-4,-28,.12,-27,-43,38,-60,-33,-6,33,-6,.25]],
   [.43,[13,-29,.68,91,-47,22,-58,-21,-11,41,-6,.42]],
   [.54,[-10,-33,-.13,-49,-75,24,-62,-36,-6,30,-6,-.13]],
   [.59,[-6,-31,.08,-44,-73,31,-58,-38,-6,31,-6,.1]],
   [.68,[16,-39,.6,89,-80,18,-51,-25,-13,46,-6,.17]],
   [.76,[20,-35,.72,104,-77,22,-57,-20,-18,51,-6,.11]],
   [.86,[15,-31,.65,73,-57,12,-52,-24,-9,50,-6,.22]]
  ],
  air:[
   [.14,[3,-46,.1,-18,-83,45,-73,-25,-21,22,-39,-.08]],
   [.32,[12,-46,-.22,-25,-86,51,-106,-30,-19,40,-76,-.19]],
   [.4,[10,-44,-.13,-34,-99,45,-93,-28,-17,33,-70,.02]],
   [.5,[3,-48,-.19,-42,-123,43,-56,-28,-21,26,-42,-.12]],
   [.56,[0,-46,.1,-29,-129,47,-50,-31,-22,24,-40,.1]],
   [.63,[13,-38,.83,54,-88,71,-41,-26,-32,37,-26,.58]],
   [.68,[21,-24,1.03,55,-49,74,-25,-20,-26,42,-6,.9]],
   [.77,[21,-18,1.22,49,-43,82,-20,-17,-12,49,-6,1.04]],
   [.86,[18,-24,.87,36,-47,70,-33,-22,-8,48,-6,.69]]
  ],
  ground:[
   [.14,[-8,-38,-.07,-29,-55,33,-72,-26,-6,24,-6,.32]],
   [.27,[0,-49,-.11,-23,-96,46,-63,-14,-6,36,-44,.33]],
   [.44,[10,-56,-.3,-31,-102,31,-70,-3,-6,34,-91,.4]],
   [.54,[12,-53,-.23,-36,-98,34,-72,-2,-6,39,-86,.48]],
   [.62,[22,-44,.23,-35,-71,43,-100,-11,-8,66,-55,.52]],
   [.68,[27,-29,.48,-13,-51,59,-87,-12,-6,76,-26,.65]],
   [.77,[34,-26,.69,11,-40,71,-71,-8,-10,81,-11,.82]],
   [.88,[24,-31,.58,12,-54,61,-73,-17,-8,61,-6,.48]]
  ],
  strike:[
   [.18,[3,-34,.36,22,-56,43,-82,-31,-6,34,-6,.05]],
   [.36,[-7,-26,-.05,-29,-47,39,-59,-34,-6,26,-6,.19]],
   [.53,[-10,-19,.19,-34,-23,33,-48,-36,-6,30,-6,.21]],
   [.59,[-3,-19,.52,4,-17,42,-48,-34,-6,34,-6,.16]],
   [.68,[12,-39,.53,75,-77,24,-57,-22,-15,38,-6,-.21]],
   [.76,[18,-56,.14,66,-132,7,-78,-16,-28,41,-12,-.51]],
   [.85,[12,-47,.01,36,-143,-14,-69,-21,-21,35,-6,-.61]]
  ]
 },
 viper:{
  wall:[
   [.17,[-9,-22,.85,-35,-58,54,-34,-44,-6,30,-6,.53]],
   [.32,[6,-66,.16,-47,-78,32,-123,-31,-52,22,-43,-.02]],
   [.5,[14,-99,-.46,-37,-120,6,-99,-3,-81,41,-90,-.35]],
   [.56,[14,-94,-.75,-52,-128,-21,-80,19,-74,48,-111,-.44]],
   [.68,[19,-75,-1.01,-47,-113,-32,-49,77,-64,79,-83,-.29]],
   [.75,[13,-72,-1.17,-59,-109,-40,-38,73,-62,76,-79,-.38]],
   [.85,[-14,-56,-.48,-49,-94,12,-51,1,-28,31,-57,-.04]],
   [.94,[-12,-21,.82,-29,-46,46,-29,-43,-6,22,-6,.48]]
  ],
  air:[
   [.14,[0,-46,.5,-27,-77,53,-82,-24,-25,32,-44,.29]],
   [.28,[2,-57,.23,18,-80,39,-101,-13,-42,29,-53,.14]],
   [.44,[0,-62,.24,24,-75,32,-91,-10,-46,29,-54,.08]],
   [.55,[10,-58,-.4,-42,-67,40,-109,-27,-32,50,-89,-.27]],
   [.62,[20,-45,-.31,-48,-78,39,-110,-15,-36,77,-66,.2]],
   [.68,[26,-32,.1,-32,-74,47,-108,-21,-11,78,-24,.63]],
   [.74,[30,-20,.62,-17,-80,77,-73,-14,-7,85,-9,.78]],
   [.86,[18,-20,1.06,24,-64,83,-36,-23,-6,57,-6,.86]]
  ],
  ground:[
   [.17,[-3,-19,.88,8,-25,54,-26,-42,-7,21,-6,.69]],
   [.36,[-12,-29,.45,-37,-85,19,-24,-45,-6,22,-6,.48]],
   [.51,[-15,-28,.57,-46,-100,5,-16,-48,-6,21,-6,.77]],
   [.58,[-3,-20,.86,-20,-91,14,-11,-47,-6,27,-6,.85]],
   [.68,[17,-20,1.17,68,-24,83,-29,-31,-8,48,-6,.91]],
   [.76,[23,-19,1.28,77,-8,94,-39,-28,-12,54,-6,1.05]],
   [.88,[18,-25,1.02,27,-21,85,-67,-31,-9,48,-6,.75]]
  ],
  strike:[
   [.17,[7,-37,.51,48,-85,37,-54,-34,-7,35,-6,.14]],
   [.34,[-6,-28,.37,-27,-89,29,-45,-40,-6,23,-6,.12]],
   [.5,[-12,-28,.27,-45,-109,-5,-30,-43,-6,17,-7,.13]],
   [.56,[-5,-27,.52,-32,-107,28,-23,-43,-6,25,-6,.24]],
   [.68,[14,-34,.69,72,-73,75,-64,-32,-14,45,-6,.23]],
   [.76,[17,-31,.78,62,-11,67,-117,-30,-19,46,-6,.31]],
   [.85,[11,-27,.64,35,-16,47,-113,-33,-11,44,-6,.32]]
  ]
 }
};
// Boss grapples. The first and second contact poses use the defender's
// actual shoulder, jaw and waist heights. The landing beat is at .78.
const bossThrows={
 stag:{
  ox:[[0.1,[-8,-40,0.28,-28,-58,42,-64,-34,0,28,0,0.18]],[0.22,[14,-36,0.48,68,-72,88,-76,-38,0,42,0,0.3]],[0.3,[4,-44,-0.12,18,-112,46,-116,-32,0,36,0,-0.18]],[0.38,[-10,-48,-0.45,-28,-128,8,-132,-26,-8,30,-4,-0.42]],[0.46,[-24,-28,-0.92,-76,-34,-54,-28,-18,0,40,0,-0.65]],[0.52,[-12,-34,-0.32,-48,-62,-22,-68,-26,0,38,0,-0.22]],[0.58,[16,-44,0.36,52,-110,78,-118,-34,-6,38,-12,0.26]],[0.65,[8,-52,0.72,-18,-88,48,-82,-42,-28,22,-34,0.44]],[0.72,[10,-46,1.35,-44,-48,54,-38,-62,-44,-48,-36,0.28]],[0.78,[12,-24,1.52,-52,-18,62,-14,-66,-18,-56,-12,0.12]],[0.85,[4,-36,0.54,-24,-46,34,-42,-36,-14,24,-10,0.2]],[0.91,[0,-44,0.08,-22,-54,32,-56,-28,0,30,0,0.04]]],
  exile:[[0.1,[0,-44,0.14,-22,-72,26,-78,-30,0,34,0,0.08]],[0.16,[-10,-38,0.22,-34,-66,-18,-62,-36,0,40,0,0.14]],[0.19,[16,-36,0.48,-28,-74,96,-62,-38,0,46,0,0.26]],[0.25,[12,-38,0.42,-24,-70,86,-66,-36,0,44,0,0.22]],[0.31,[-6,-30,0.34,-26,-54,18,-38,-34,0,42,0,0.12]],[0.36,[14,-50,-0.22,-24,-62,74,-136,-28,-8,34,-22,-0.26]],[0.44,[10,-52,-0.12,-18,-76,58,-128,-22,-18,28,-32,-0.18]],[0.51,[4,-50,-0.24,-22,-112,24,-132,-26,-16,32,-26,-0.14]],[0.57,[16,-44,0.38,-28,-96,86,-74,-30,-12,38,-22,0.24]],[0.65,[-4,-52,-0.18,-16,-128,12,-145,-24,-14,30,-20,-0.22]],[0.72,[18,-42,0.62,-32,-102,62,-18,-34,-28,22,-42,0.36]],[0.78,[22,-28,0.68,-34,-74,78,-4,-44,0,46,0,0.38]],[0.91,[6,-42,0.18,-20,-72,38,-68,-32,0,36,0,0.1]]],
  viper:[[0.1,[8,-34,0.48,-24,-48,46,-54,-38,0,34,0,0.28]],[0.17,[14,-56,-0.32,-34,-82,42,-92,-22,-18,74,-88,-0.26]],[0.24,[6,-62,0.22,-42,-78,36,-96,-34,-36,28,-22,0.14]],[0.31,[18,-58,0.62,-54,-66,58,-72,-48,-28,-12,-46,0.34]],[0.4,[-8,-54,-0.24,-26,-88,44,-74,-28,-20,32,-38,-0.18]],[0.49,[-14,-56,-0.58,-44,-76,32,-84,-76,-78,24,-18,-0.36]],[0.57,[4,-66,-0.12,-28,-108,34,-104,-24,-34,26,-30,-0.22]],[0.65,[0,-72,0.08,-46,-116,46,-116,-18,-42,18,-42,0.16]],[0.72,[10,-52,0.54,-42,-92,48,-88,-12,-6,16,-4,0.42]],[0.78,[12,-38,0.68,-52,-68,56,-64,-10,0,14,0,0.48]],[0.84,[6,-36,0.38,-36,-58,44,-62,-34,0,30,0,0.22]],[0.91,[2,-44,0.12,-22,-64,34,-68,-30,0,32,0,0.06]]],
 },
 tide:{
  ox:[[0.1,[-4,-44,0.12,-18,-56,28,-58,-34,0,34,0,0.08]],[0.19,[14,-38,0.44,48,-62,78,-58,-38,0,42,0,0.26]],[0.26,[-10,-46,-0.24,-8,-94,28,-96,-36,0,36,0,-0.18]],[0.33,[2,-48,-0.16,2,-130,36,-128,-30,0,34,0,-0.22]],[0.435,[18,-28,0.62,44,-22,76,-18,-42,0,44,0,0.34]],[0.5,[6,-34,0.22,12,-76,46,-82,-24,-14,28,-18,0.12]],[0.59,[4,-44,-0.14,8,-118,44,-122,-22,-24,32,-16,-0.16]],[0.66,[0,-46,-0.22,-4,-134,30,-136,-26,-28,28,-22,-0.24]],[0.72,[12,-40,0.38,34,-92,68,-88,-28,-18,36,-12,0.22]],[0.78,[20,-24,0.68,52,-14,82,-12,-44,0,46,0,0.38]],[0.85,[14,-32,0.42,36,-32,64,-30,-40,0,42,0,0.2]],[0.91,[0,-44,0.04,-16,-54,26,-56,-32,0,32,0,0.02]]],
  exile:[[0.1,[-6,-36,0.18,-26,-52,24,-50,-30,0,34,0,0.08]],[0.15,[-10,-32,0.34,-34,-44,18,-38,-34,0,38,0,0.22]],[0.18,[14,-54,-0.28,-22,-68,52,-132,-28,0,34,-14,-0.24]],[0.32,[12,-46,0.38,-24,-66,94,-84,-34,-18,28,-12,0.24]],[0.38,[4,-44,0.14,-32,-62,36,-68,-30,-22,32,-16,0.08]],[0.44,[14,-46,0.42,92,-88,-20,-64,-28,-14,34,-20,0.26]],[0.5,[4,-45,0.16,34,-66,-30,-62,-32,-20,30,-16,0.1]],[0.55,[15,-48,0.44,-22,-64,96,-94,-34,-18,28,-14,0.28]],[0.63,[-4,-52,-0.26,-8,-128,28,-132,-24,-28,26,-22,-0.22]],[0.7,[10,-46,0.46,42,-96,68,-92,-36,-24,22,-18,0.32]],[0.78,[18,-36,0.58,74,-28,88,-24,-34,-14,38,-8,0.4]],[0.91,[2,-42,0.12,-18,-62,28,-64,-30,0,36,0,0.06]]],
  viper:[[0.1,[-10,-36,0.48,-36,-54,48,-46,-42,0,34,0,0.28]],[0.17,[18,-44,0.62,-44,-62,74,-70,-38,-18,52,-22,0.34]],[0.21,[14,-48,-0.28,-52,-86,86,-78,-34,-12,92,-64,-0.22]],[0.28,[-6,-38,0.24,-48,-72,78,-58,-36,0,40,0,0.12]],[0.39,[16,-50,0.52,-42,-92,88,-84,-44,-24,96,-72,0.3]],[0.46,[4,-52,-0.18,-32,-112,68,-118,-28,-30,44,-48,-0.24]],[0.53,[20,-54,0.58,-54,-88,92,-96,-48,-28,98,-82,0.36]],[0.61,[0,-56,-0.36,-22,-128,46,-132,-24,-42,36,-86,-0.32]],[0.69,[12,-52,0.44,-46,-106,62,-92,-38,-56,74,-26,0.42]],[0.78,[16,-34,0.68,-52,-68,66,-54,-46,0,58,-4,0.52]],[0.84,[-14,-48,-0.42,-36,-96,42,-88,-28,-34,26,-44,-0.26]],[0.91,[-4,-42,0.14,-30,-68,46,-62,-32,0,34,0,0.08]]],
 },
 abbess:{
  // Shoulder scoop, hammer down, then catch the bounce for the powerbomb.
  ox:[
   [.12,[-8,-26,.48,-33,-38,38,-62,-41,-7,25,-7,.38]],
   [.19,[0,-19,.91,20,-36,53,-36,-46,-6,32,-6,.73]],
   [.24,[13,-33,.90,42,-56,67,-73,-24,-11,40,-7,.58]],
   [.31,[3,-42,-.02,26,-109,60,-102,-35,-6,32,-7,-.28]],
   [.40,[-5,-49,-.24,-34,-137,22,-141,-34,-6,29,-6,-.58]],
   [.45,[-6,-45,-.36,-43,-132,19,-136,-38,-7,27,-7,-.28]],
   [.52,[17,-19,1.15,69,-18,78,-27,-22,-7,43,-6,1]],
   [.555,[17,-16,1.26,64,-13,73,-20,-29,-6,46,-6,1.15]],
   [.60,[10,-36,.50,17,-80,58,-94,-29,-15,32,-32,-.08]],
   [.66,[0,-55,-.22,-27,-146,36,-145,-17,-27,29,-42,-.27]],
   [.70,[-2,-48,-.39,-25,-134,26,-148,-16,-19,42,-52,-.53]],
   [.745,[7,-36,.42,25,-98,64,-85,-24,-13,44,-27,.49]],
   [.78,[17,-17,1.26,57,-16,72,-16,-19,-6,46,-7,.93]],
   [.83,[14,-15,1.3,55,-14,73,-15,-18,-6,44,-7,1.14]],
   [.925,[-11,-48,-.5,-58,-91,38,-108,-32,-6,34,-6,-.32]]
  ],
  // Rising fist, knee and falling elbow.
  exile:[
   [.12,[-10,-26,.14,-41,-38,34,-70,-31,-7,26,-6,.18]],
   [.185,[5,-22,.4,-16,-26,39,-80,-42,-6,24,-7,.32]],
   [.24,[11,-46,.32,73,-94,7,-66,-17,-20,39,-6,-.34]],
   [.30,[7,-51,-.19,53,-134,8,-78,-20,-11,36,-43,-.36]],
   [.40,[2,-44,.33,20,-95,61,-105,-17,-17,29,-47,-.32]],
   [.47,[-2,-37,-.26,-37,-86,49,-87,-31,-11,7,-28,.12]],
   [.52,[17,-50,-.18,-31,-97,55,-113,-21,-25,37,-48,.24]],
   [.57,[6,-45,.27,32,-82,62,-97,-27,-14,33,-40,.34]],
   [.65,[10,-34,.83,46,-43,65,-41,-38,-24,40,-26,.59]],
   [.70,[11,-31,.53,17,-109,67,-38,-42,-27,33,-42,.5]],
   [.78,[19,-21,1.22,41,-46,79,-23,-20,-8,43,-6,1.09]],
   [.84,[19,-14,1.29,33,-41,80,-15,-21,-6,46,-6,1.04]],
   [.93,[-6,-33,.47,-20,-74,49,-54,-33,-6,37,-6,.24]]
  ],
  // The ankle sweep gives her time to vault into the scissor hold.
  viper:[
   [.12,[-11,-25,.51,-47,-55,22,-81,-39,-7,24,-6,.36]],
   [.18,[5,-15,.24,-30,-19,24,-79,-41,-6,43,-25,.26]],
   [.24,[16,-14,-.54,-35,-10,53,-51,-26,-6,80,-10,.23]],
   [.31,[8,-24,.96,37,-29,62,-55,-34,-11,36,-19,.81]],
   [.4,[4,-40,.57,37,-72,63,-52,-21,-30,42,-21,.28]],
   [.46,[3,-46,-.49,-34,-98,41,-94,23,-37,58,-10,-.15]],
   [.52,[6,-29,-.95,-55,-61,-36,-95,51,-23,34,7,-.61]],
   [.575,[6,-28,-.66,-54,-52,18,-109,45,-50,53,-23,-.47]],
   [.65,[7,-39,.15,-14,-99,28,-102,-15,-35,36,-18,.02]],
   [.718,[13,-24,.65,46,-75,55,-64,-32,-30,39,-8,.46]],
   [.78,[12,-13,.37,-26,-10,41,-54,65,-8,58,-38,.75]],
   [.82,[21,-11,.66,-11,-8,54,-35,77,-8,63,-25,.89]],
   [.92,[-8,-24,.94,-32,-17,56,-38,-39,-7,33,-6,.78]]
  ]
 },
 boss:{
  // Big shoulder carry into a knee, then roll the King upside down.
  ox:[
   [.12,[-12,-36,.23,-35,-56,26,-91,-39,-7,24,-6,.2]],
   [.19,[-3,-23,.88,1,-47,39,-36,-46,-6,31,-6,.63]],
   [.24,[18,-22,1.1,49,-32,75,-40,-29,-7,44,-7,.78]],
   [.31,[9,-29,.42,-4,-82,60,-88,-32,-6,40,-6,.11]],
   [.4,[-3,-42,-.13,-50,-92,50,-104,-40,-7,39,-7,-.11]],
   [.45,[-5,-44,-.26,-36,-116,51,-113,-34,-6,38,-29,-.31]],
   [.52,[4,-34,.34,39,-59,75,-68,-29,-6,41,-20,.68]],
   [.552,[6,-30,.42,32,-61,69,-57,-30,-6,42,-21,.55]],
   [.60,[4,-37,.16,26,-81,62,-80,-32,-7,40,-7,.15]],
   [.67,[5,-54,-.1,29,-102,60,-121,-29,-31,34,-47,-.13]],
   [.72,[7,-44,-.29,22,-94,66,-112,-22,-27,42,-35,-.12]],
   [.78,[0,-17,-.35,23,-34,52,-40,55,-11,64,-23,.4]],
   [.84,[-3,-14,-.56,21,-16,61,-30,59,-6,67,-8,.23]],
   [.91,[1,-21,.65,44,-52,25,-64,-28,-7,48,-7,.65]]
  ],
  // Fold the King into a clinch. Whip him headfirst onto the stone.
  exile:[
   [.12,[-10,-36,-.26,-45,-68,26,-81,-34,-7,33,-6,-.05]],
   [.186,[0,-31,.05,-29,-72,43,-84,-44,-7,34,-6,.12]],
   [.24,[17,-31,.66,95,-66,39,-83,-37,-6,44,-7,.47]],
   [.30,[7,-31,.47,52,-84,67,-102,-37,-7,37,-7,.07]],
   [.4,[3,-38,.42,42,-103,72,-91,-32,-6,34,-6,.18]],
   [.46,[-8,-32,.22,46,-95,60,-90,-29,-6,18,-13,.31]],
   [.52,[12,-51,-.29,35,-93,49,-103,-16,-7,32,-58,.23]],
   [.565,[6,-44,-.06,41,-73,57,-89,-28,-8,27,-38,.42]],
   [.65,[0,-44,.33,36,-58,42,-92,-29,-22,24,-23,.59]],
   [.709,[-3,-32,-.21,20,-52,49,-67,-27,-29,32,-19,-.14]],
   [.78,[0,-18,-.90,28,-33,38,-40,41,-11,58,-10,-.54]],
   [.84,[-9,-16,-1.25,23,-28,40,-34,43,-6,55,-7,-.94]],
   [.916,[0,-20,.24,-43,-21,35,-59,-29,-7,38,-6,.24]]
  ],
  // Climb, kick the crown loose and plant both heels on the way down.
  viper:[
   [.12,[-9,-19,.81,-37,-49,42,-43,-36,-6,24,-6,.52]],
   [.18,[6,-25,.72,-36,-45,57,-71,-34,-12,18,-21,.16]],
   [.24,[16,-39,.79,68,-73,83,-85,-24,-23,55,-45,.56]],
   [.32,[8,-33,.55,37,-51,68,-73,9,-24,51,-34,.47]],
   [.40,[-3,-44,-.13,-37,-92,52,-75,-13,-27,45,-30,.18]],
   [.47,[-8,-39,.38,-53,-49,40,-61,28,-28,27,-60,.43]],
   [.52,[19,-47,-.85,-37,-95,-36,-38,3,-28,84,-48,-.62]],
   [.575,[5,-43,-.44,-48,-84,18,-99,-18,-37,47,-25,-.36]],
   [.65,[0,-36,.56,42,-45,47,-53,11,-42,31,-56,.68]],
   [.72,[12,-47,-.35,-33,-102,34,-114,23,-18,42,-26,-.06]],
   [.78,[23,-34,.08,-29,-86,57,-103,51,2,66,-4,.53]],
   [.81,[24,-21,.71,-21,-64,66,-73,49,1,67,-4,.78]],
   [.86,[0,-49,.17,-43,-69,49,-71,-17,-38,32,-29,.28]],
   [.94,[-12,-17,1.03,29,-16,52,-48,-46,-6,22,-6,.83]]
  ]
 }
};
// Victims are turned about their belt. Positive rotation brings their
// head toward the hero. Second coordinate is the belt's height.
const bossFalls={
 stag:{
  ox:[[0,[0,47]],[0.22,[0.15,46]],[0.3,[1.2,55]],[0.38,[2.85,65]],[0.46,[3.14,72]],[0.58,[0.9,60]],[0.65,[-1.15,36]],[0.72,[-1.52,22]],[0.78,[-1.57,20]]],
  exile:[[0,[0,47]],[0.19,[0.55,39]],[0.25,[0.72,36]],[0.36,[-0.65,48]],[0.44,[-1.65,56]],[0.51,[-2.45,62]],[0.57,[-2.95,65]],[0.65,[-3.12,65]],[0.72,[-3.14,64]],[0.78,[-1.57,20]]],
  viper:[[0,[0,47]],[0.17,[-0.38,50]],[0.24,[-0.65,54]],[0.31,[-0.45,52]],[0.49,[1.85,60]],[0.57,[3.14,65]],[0.65,[4.71,58]],[0.72,[5.65,42]],[0.78,[7.85,20]]],
 },
 tide:{
  ox:[[0,[0,47]],[0.19,[0.18,45]],[0.26,[0.95,34]],[0.33,[1.57,22]],[0.435,[1.57,20]],[0.5,[1.15,28]],[0.59,[2.05,46]],[0.66,[3.14,65]],[0.72,[3.14,65]],[0.78,[3.14,65]]],
  exile:[[0,[0,47]],[0.18,[-0.55,54]],[0.32,[-1.15,60]],[0.44,[-1.85,64]],[0.55,[-2.45,65]],[0.63,[-2.95,65]],[0.7,[-5.430000000000001,48]],[0.78,[-4.71,20]]],
  viper:[[0,[0,47]],[0.21,[0.48,44]],[0.28,[-0.36,45]],[0.39,[0.86,52]],[0.53,[-1.42,60]],[0.61,[2.74,65]],[0.69,[2.18,46]],[0.78,[1.57,20]]],
 },
 abbess:{
  ox:[[0,[0,47]],[.19,[.05,45]],[.24,[-.27,44]],[.4,[-1.58,42]],[.45,[-1.72,26]],[.52,[-1.53,20]],[.57,[-1.25,24]],[.66,[-1.56,36]],[.71,[-1.73,24]],[.78,[-1.57,20]]],
  exile:[[0,[0,47]],[.21,[.19,43]],[.24,[-.17,49]],[.36,[-.85,42]],[.45,[-.41,43]],[.52,[-.24,48]],[.56,[.19,49]],[.65,[1.1,42]],[.72,[1.48,37]],[.78,[1.57,21]]],
  viper:[[0,[0,47]],[.24,[.08,46]],[.31,[-.27,40]],[.4,[.12,42]],[.52,[.14,47]],[.60,[.66,43]],[.65,[1.39,42]],[.72,[3.33,50]],[.78,[4.73,21]]]
 },
 boss:{
  ox:[[0,[0,47]],[.24,[-.17,44]],[.32,[-.51,48]],[.40,[-1.53,49]],[.45,[-1.62,48]],[.52,[-1.51,24]],[.57,[-1.7,36]],[.67,[-3.08,47]],[.72,[-3.19,49]],[.78,[-3.1,62]]],
  exile:[[0,[0,47]],[.24,[.01,46]],[.32,[.04,43]],[.40,[-.06,48]],[.52,[-.09,43]],[.57,[.22,45]],[.65,[.77,46]],[.71,[1.38,47]],[.78,[2.48,58]]],
  viper:[[0,[0,47]],[.24,[.13,42]],[.32,[.24,38]],[.4,[.07,46]],[.52,[-.08,44]],[.58,[-.95,45]],[.65,[-1.49,37]],[.71,[-1.73,24]],[.78,[-1.57,20]]]
 }
};
function bossVictimRig(a,p,idle){
 const flinch=[-2,-39,-.23,-43,-69,26,-48,-31,-13,29,-7,-.49];
 const fold=[-12,-35,.43,18,-41,47,-22,-26,-8,19,-21,.63];
 const sprawl=[0,-43,-.07,39,-123,-25,-94,-29,-27,26,-12,-.18];
 const flail=[0,-39,.17,-22,-88,44,-107,5,-12,29,-22,.42];
 const arch=[-1,-39,-.38,-25,-107,32,-110,-13,-17,29,-6,-.27];
 const pressed=[0,-41,.08,17,-57,22,-97,-12,-29,30,-28,.34];
 if(a.bossFinish==='stag'||a.bossFinish==='tide'){
  const frames=a.bossFinish==='stag'?
   {ox:[[.22,fold],[.38,arch],[.46,pressed],[.58,flail],[.68,sprawl]],
    exile:[[.19,fold],[.36,arch],[.51,sprawl],[.57,flinch],[.66,flail]],
    viper:[[.17,flinch],[.31,flail],[.49,fold],[.57,arch],[.65,sprawl]]}:
   {ox:[[.19,flinch],[.33,sprawl],[.435,pressed],[.50,fold],[.59,flail],[.66,arch]],
    exile:[[.18,arch],[.32,fold],[.44,flinch],[.55,flail],[.63,sprawl]],
    viper:[[.21,arch],[.39,fold],[.53,sprawl],[.61,flail],[.69,fold]]};
  return pose([[0,idle],...frames[a.killerStyle],[.78,pressed]],p)
 }
 const king=a.kind==='boss',ox=a.killerStyle==='ox',viper=a.killerStyle==='viper';
 return pose([[0,idle],[.14,[-4,-37,.16,24,-76,40,-86,-29,-6,21,-8,.24]],
  [.24,king&&!viper?fold:flinch],[.29,ox?flail:viper?flinch:king?fold:sprawl],
  [.40,ox?sprawl:king&&!viper?fold:flail],[.47,ox?flail:king&&!viper?fold:idle],
  [.52,ox?arch:viper?flinch:fold],[.56,ox?pressed:viper?arch:king?fold:flinch],
  [.65,king&&!viper?pressed:sprawl],[.73,flail],[.78,pressed]],p)
}
function bossTurn(c,a,x,y,p){
 if(a.state==='victim'){
   const [angle,height]=pose(bossFalls[a.bossFinish][a.killerStyle],p);
   c.translate(0,-height);c.rotate(angle);c.translate(0,47);
   return Math.abs(sin(angle))
 }
 if(a.style==='viper'){
   // Hip-led rotation. The initial contact happens before the flip.
   const u=a.bossFinish==='stag'?clamp((p-.50)/.232):a.bossFinish==='tide'?clamp((p-.54)/.198):clamp((p-.535)/.213);
   const angle=(a.bossFinish==='boss'?1:-1)*pi*2*u*u*(3-2*u);
   c.translate(x,y);c.rotate(angle);c.translate(-x,-y)
 }
 return 0
}

function executionRig(a,p,idle){
 if(a.art37)return pose([[0,idle],...a.art37,[1,idle]],p);
 if(a.bossFinish)return pose([[0,idle],...bossThrows[a.bossFinish][a.style],[1,idle]],p);
 const keys=finishKeys[a.style][a.route];
 return pose([[0,idle],...keys,[1,idle]],p)
}
function victimRig(a,p,idle){
 if(a.art37)return pose(a.art37,p);
 if(a.bossFinish)return bossVictimRig(a,p,idle);
 const ex=a.killerStyle==='exile',snake=a.killerStyle==='viper';
 const caught=[0,-37,.15,31,-55,44,-73,-23,-6,25,-6,.06];
 const flinch=[-2,-39,-.36,-32,-60,24,-45,-30,-11,15,-8,-.53];
 const fold=[-3,-27,.79,17,-31,42,-45,-29,-8,23,-8,.68];
 const shock=[-5,-39,-.52,-43,-85,42,-53,-31,-12,33,-23,-.76];
 if(a.route==='ground'||a.route==='air'){
  const floor=[2,-42,.08,-13,-18,21,-76,-17,-9,8,-8,-.02];
  const flail=[1,-39,.14,14,-102,40,-78,8,-7,34,-24,-.15];
  const arc=[0,-43,-.18,23,-91,26,-32,10,-18,31,-8,-.18];
  const crushed=[0,-37,.22,31,-94,18,-45,26,-8,32,-21,.15];
  return a.route==='ground'?pose([[0,floor],[.26,arc],[.51,flail],[.61,arc],[.68,crushed],[.79,floor]],p):
   pose([[0,flinch],[.15,arc],[.32,ex?crushed:flail],[.51,arc],[.61,flail],[.68,crushed],[.8,floor]],p)
 }
 if(a.route==='wall')return ex?
  pose([[0,caught],[.22,caught],[.26,flinch],[.38,caught],[.46,fold],[.59,caught],[.68,shock]],p):
  pose([[0,flinch],[.24,caught],[.49,snake?fold:caught],[.61,caught],[.68,shock]],p);
 return pose([[0,idle],[.18,fold],[.47,caught],[.6,ex?fold:caught],[.68,ex?shock:flinch]],p)
}

function rig(a,time) {
  let p=clamp(a.progress||0), st=a.state, t=time+(a.seed||0)*0.74;
  let h=a.kind==='hero', r=a.kind==='raider', b=sin(t*(r?4:3.5)), u=sin(12*t), v=cos(12*t);
  const ox=h&&a.style==='ox', viper=h&&a.style==='viper';
  if(ox){u=sin(9*t);v=cos(9*t);b=sin(t*2.8)}
  if(viper){u=sin(15*t);v=cos(15*t);b=sin(t*4.5)}
  let idle = ox?[-1,-42+b*1.2,.17+.024*b, -5,-43+b*2,50,-61+b*2,-32,-6,30,-6,.13]:
    viper?[-6,-36+2*b,.45+.04*b, 3,-54+b*2,51,-65+b*3,-34,-6,31,-6,.15]:
    h?[0,-43+b*1.5,.18+.03*b, 7,-63+b*2,42,-75+b*3,-27,-6,27,-6,.05]:
    r?[-3,-38+b*2,.36+.05*b, 4,-45+b*4,44,-60+b*3,-24,-6,23,-6,.16-b*.05]:
    [0,-42+2*b,.14, -12,-48+b*2,39,-54+b*2,-25,-6,23,-6,.09];
  if(st==='execute')return executionRig(a,p,idle);
  if(st==='victim')return victimRig(a,p,idle);
  if(h&&a.style==='exile'&&st==='sunfist'){
    // Throw from a compact guard. Lead with the hips, snap through the
    // shoulder, then let the back leg catch the weight during recovery.
    const q=clamp(a.heatCharge||0),shiver=sin(time*74)*q*q*1.45;
    const loaded=[-14,-29,-.33,-69+shiver,-54+q*7,31,-82,-42,-6,34,-6,.17];
    const contact=[24,-39,.78,114,-70,21,-48,-24,-13,49,-6,.24];
    const v=pose([[0,idle],[.17,[-9,-37,.06,-25,-71,43,-74,-36,-6,30,-6,.07]],
      [.34,loaded],[.385,[-1,-29,.05,-59,-44,42,-78,-40,-6,46,-6,.17]],
      [.448,[16,-35,.48,38,-61,26,-56,-32,-10,48,-6,.15]],
      [.49,contact],[.57,[27,-36,.87,117,-66,17,-44,-18,-18,49,-6,.36]],
      [.68,[23,-34,.84,106,-66,15,-47,-22,-9,48,-6,.35]],
      [.84,[10,-32,.45,23,-54,49,-65,-28,-6,39,-6,.17]],[1,idle]],p);
    if(a.z>0){
      const air=pose([[0,[-21,-25,25,-32]],[.34,[-38,-25,21,-37]],
        [.53,[-28,-33,49,-19]],[1,[-24,-21,29,-28]]],p);
      v.splice(7,4,...mix(v.slice(7,11),air,clamp(a.z/30)))
    }
    return v
  }
  if(h&&(a.lightLoad||a.lightPeak)){
    // Coil from the hips. Ox balances on his rear leg, Viper draws the
    // cutting arm back and Exile slips under the opposing guard.
    const q=clamp(a.charge||0),tension=q===1?sin(time*61)*1.4:0;
    const crouch=ox?[-7,-27,.49,-18,-44,46,-61,-38,-6,29,-10,.32]:
      viper?[-12,-21,.62,-18,-56,48,-38,-41,-6,33,-6,.44]:
      [-8,-22,.52,-10,-41,44,-66,-33,-6,37,-6,.27];
    const loaded=ox?[-18,-44,.04,-46,-86+tension,38,-81,-36,-6,40,-43,.03]:
      viper?[-22,-18,.81,-59,-61+tension,52,-29,-52,-6,33,-6,.52]:
      [-14,-24,.04,-45,-41+tension,36,-80,-39,-6,32,-6,.11];
    if(a.lightLoad)return pose([[0,idle],[.31,crouch],[.95,loaded],[1,loaded]],q);
    const contact=ox?[12,-25,.63,61,-39,36,-67,-35,-6,55,-6,.37]:
      viper?[17,-25,.67,102,-79,15,-38,-41,-9,49,-6,.4]:
      [14,-31,.51,91,-55,16,-75,-31,-9,41,-6,.32];
    const follow=ox?[17,-21,.86,77,-35,41,-56,-33,-8,56,-6,.56]:
      viper?[24,-24,.84,98,-94,6,-33,-42,-12,51,-6,.69]:
      [17,-36,.62,89,-71,25,-68,-29,-11,42,-6,.39];
    return pose([[.46,contact],[.62,follow],[.79,crouch],[1,idle]],p)
  }
  if(h&&st==='slam'&&a.charge>0){
    // Each rear fist loads on a different line. The weight sinks into
    // the trailing foot before the hips lead the fist through release.
    const q=clamp(a.charge||a.chargePeak),quake=clamp((q-.73)/.27);
    const shiver=sin(time*82)*quake*1.85,heat=sin(time*67)*quake*2.2;
    const pull=ox?[-13,-27,-.15,-64+shiver,-91+heat,37,-62,-44,-6,28,-6,.25]:
      viper?[-13,-17,.89,-65+shiver,-76+heat,56,-24,-51,-6,24,-6,.69]:
      [-12,-31,-.28,-58+shiver,-47+heat,38,-86,-34,-6,37,-6,.25];
    const wind=mix([12,-37,.8,91,-68,84,-73,-22,-7,36,-6,.4],pull,1-(1-q)**4);
    wind[4]-=sin(pi*clamp(q/.47))*32;
    return wind
  }
  if(h&&st==='slam'&&a.chargePeak>0){
    const contact=a.chargeLow?[11,-21,1.21,32,-12,45,-13,-28,-7,46,-6,1]:
      ox?[20,-34,.63,101,-62,76,-76,-23,-8,41,-6,.48]:
      viper?[29,-23,.94,107,-63,84,-83,-26,-19,50,-6,.52]:
      [17,-38,.68,108,-72,27,-56,-28,-10,40,-6,.28];
    const complete=contact.slice();
    complete[0]+=4;complete[2]+=.07;complete[3]+=6;
    return pose([[.48,contact],[.56,complete],[.69,mix(complete,idle,.17)],[1,idle]],p)
  }
  if(!h){
    const alt=foeRig(a,p,st,t,b,idle);
    if(alt)return alt
  }
  let low=[-9,-32,-.21,-35,-55,23,-66,-29,-6,28,-6,.16],
    lunge=[12,-36,.56,23,-57,56,-62,-26,-7,38,-6,.24];
  switch(st){
    case 'clinch':
    case 'toss':
    case 'hurl':return grappleRig(a,p,idle);
    case 'walk': return [0,-42+3*(v*v-u*u),viper?.65:.32,ox?-7-18*u:7-23*u,ox?-45+5*v:-59+4*v,ox?46+8*u:31+14*u,ox?-54-6*v:-67-6*v,-4+26*u,-6-15*Math.max(0,v),3-26*u,-6-15*Math.max(0,-v),.12];
    case 'jump': return pose([[0,idle],[.18,[0,-46,.23,-22,-58,42,-93,-24,-13,27,-32,-.1]],[.54,[3,-44,.36,-24,-61,46,-78,-30,-32,29,-23,.21]],[.86,[1,-42,.24,-17,-74,49,-61,-29,-18,28,-7,.26]],[1,idle]],p);
    case 'dash': return pose([[0,idle],[.16,[5,-25,.97,-44,-35,52,-33,-42,-7,26,-7,.42]],[.72,[8,-30,.88,-37,-43,57,-44,-42,-15,36,-6,.41]],[1,idle]],p);
    case 'punch':return pose([[0,idle],[.23,[-6,-40,-.02,2,-64,24,-72,-29,-6,27,-6,0]],[.43,[9,-42,.42,0,-59,88,-78,-27,-7,32,-6,.1]],[.55,[10,-39,.45,4,-60,85,-76,-26,-8,32,-6,.14]],[.73,[4,-40,.28,9,-63,52,-71,-27,-6,31,-6,.13]],[1,idle]],p);
    case 'cross':return pose([[0,idle],[.26,low],[.43,[14,-38,.52,99,-71,22,-57,-25,-9,39,-6,.19]],[.56,[17,-37,.63,101,-67,25,-53,-22,-11,39,-6,.24]],[.75,[8,-33,.45,46,-58,29,-53,-24,-7,35,-6,.24]],[1,idle]],p);
    case 'hook':return pose([
      [0,idle],[.19,[-10,-31,-.13,-42,-52,30,-58,-29,-6,29,-6,.13]],
      [.28,[-8,-29,.04,-45,-66,27,-52,-29,-6,31,-6,.11]],
      [.43,[15,-36,.56,86,-53,28,-66,-21,-16,40,-6,.11]],
      [.53,[18,-33,.65,94,-50,21,-62,-20,-15,42,-6,.21]],
      [.68,[14,-31,.53,60,-50,25,-57,-24,-9,41,-6,.32]],
      [.84,[5,-35,.34,26,-53,30,-54,-26,-6,35,-6,.20]],[1,idle]],p);
    case 'driver':return pose([
      [0,idle],[.18,[9,-29,.81,78,-53,80,-69,-32,-8,37,-6,.41]],
      [.31,[-4,-30,.36,56,-77,72,-94,-34,-7,35,-6,-.18]],
      [.49,[-11,-50,-.28,-29,-148,6,-142,-36,-6,32,-6,-.31]],
      [.59,[-9,-47,-.17,1,-137,24,-144,-34,-7,36,-7,-.12]],
      [.70,[14,-21,1.16,89,-24,96,-21,-29,-11,42,-6,.78]],
      [.81,[18,-23,1.04,83,-13,81,-15,-28,-10,40,-6,.7]],[1,idle]],p);
    case 'brace':return pose([[0,idle],[.18,[-4,-36,.24,34,-94,31,-58,-38,-6,34,-6,.15]],
      [.83,[-6,-34,.29,38,-93,38,-60,-38,-6,32,-6,.19]],[1,idle]],p);
    case 'riposte':return pose([[0,idle],[.24,[-12,-24,-.12,-25,-26,32,-65,-39,-7,30,-6,.18]],
      [.44,[19,-45,.47,88,-83,26,-56,-21,-15,46,-6,-.17]],
      [.59,[21,-58,.08,53,-152,-3,-64,-12,-29,36,-9,-.47]],[.79,[11,-48,.06,50,-122,19,-68,-31,-11,32,-6,-.18]],[1,idle]],p);
    case 'surge':return pose([[0,idle],[.19,[-6,-23,.91,-44,-73,45,-34,-44,-8,13,-10,.54]],
      [.43,[15,-29,.96,107,-56,-34,-57,-49,-13,26,-14,.33]],
      [.74,[16,-24,1.09,101,-39,-43,-74,-47,-13,26,-7,.49]],[1,idle]],p);
    case 'quake':return pose([[0,idle],[.21,[1,-45,-.28,-16,-147,26,-145,-24,-23,32,-28,-.46]],
      [.35,[-8,-45,-.19,-2,-149,24,-145,-26,-19,31,-24,-.34]],
      [.46,[11,-22,1.24,68,-11,72,-11,-36,-6,30,-6,.76]],
      [.79,[13,-23,1.14,66,-12,68,-12,-37,-6,30,-6,.68]],[1,idle]],p);
    case 'lift':return pose([
      [0,idle],[.17,[-8,-26,-.09,-29,-29,35,-60,-28,-6,26,-6,.19]],
      [.30,[0,-21,.31,9,-19,38,-47,-28,-6,33,-6,.07]],
      [.43,[13,-42,.51,76,-83,22,-52,-24,-10,37,-6,-.18]],
      [.55,[16,-55,.18,58,-133,4,-65,-19,-21,33,-6,-.39]],
      [.66,[13,-54,.04,35,-146,0,-62,-20,-22,28,-8,-.47]],
      [.79,[9,-46,.08,42,-101,14,-64,-24,-9,30,-6,-.27]],[1,idle]],p);
    case 'flurry':return a.flurryIndex%2?pose([
      [0,[0,-43,.27,2,-63,37,-74,-26,-22,29,-24,.03]],
      [.21,[-4,-45,.06,10,-66,20,-86,-16,-26,27,-24,.02]],
      [.43,[10,-46,.34,-19,-52,91,-87,-21,-41,39,-24,-.13]],
      [.55,[13,-43,.42,-24,-50,94,-83,-21,-39,43,-21,-.02]],
      [.77,[4,-42,.35,-4,-59,55,-78,-23,-30,35,-24,.05]],
      [1,[0,-43,.27,2,-63,37,-74,-26,-22,29,-24,.03]]],p):pose([
      [0,[0,-43,.27,2,-63,37,-74,-26,-22,29,-24,.03]],
      [.23,[-6,-43,-.16,-29,-82,34,-65,-30,-19,32,-33,-.08]],
      [.43,[11,-41,.60,93,-69,11,-51,-36,-27,29,-32,.15]],
      [.56,[13,-41,.67,96,-64,6,-51,-39,-23,28,-30,.22]],
      [.78,[4,-39,.29,32,-61,41,-64,-32,-21,26,-32,.13]],
      [1,[0,-43,.27,2,-63,37,-74,-26,-22,29,-24,.03]]],p);
    case 'spike':return pose([
      [0,[1,-42,.24,-16,-76,39,-70,-27,-20,27,-31,.09]],
      [.20,[-7,-45,-.45,-57,-124,-34,-127,-23,-17,32,-20,-.31]],
      [.28,[-4,-48,-.19,-9,-141,13,-139,-34,-16,29,-26,-.06]],
      [.37,[7,-43,.57,87,-102,76,-102,-36,-24,30,-20,.29]],
      [.445,[17,-32,1.04,103,-33,89,-37,-35,-24,36,-16,.58]],
      [.56,[17,-24,1.18,80,-12,67,-16,-29,-15,38,-6,.83]],
      [.73,[15,-24,1.08,75,-16,62,-21,-26,-8,39,-6,.83]],
      [1,idle]],p);
    case 'uppercut':return pose([[0,idle],[.21,[-4,-22,.12,-15,-26,41,-48,-27,-6,26,-6,.22]],[.33,[7,-25,.42,33,-31,31,-45,-24,-6,33,-6,.11]],[.45,[14,-42,.38,72,-85,22,-63,-23,-9,33,-6,-.16]],[.59,[15,-51,.12,50,-131,11,-72,-20,-13,32,-6,-.34]],[.76,[10,-49,.09,44,-123,13,-63,-20,-10,32,-6,-.28]],[1,idle]],p);
    case 'slam':return pose([[0,idle],[.21,[-7,-46,-.21,-22,-134,3,-132,-24,-6,26,-6,-.26]],[.29,[-3,-48,-.08,9,-137,30,-128,-24,-6,29,-6,-.23]],[.42,[16,-34,.94,109,-58,94,-62,-20,-8,41,-6,.45]],[.54,[21,-23,1.12,93,-14,79,-18,-20,-8,43,-6,.92]],[.72,[18,-24,1.1,89,-15,76,-17,-20,-8,43,-6,.87]],[1,idle]],p);
    case 'hurt':return pose([[0,idle],[.12,[-5,-40,-.6,-36,-41,15,-49,-32,-6,21,-16,-.64]],[.52,[-5,-36,-.4,-37,-45,8,-47,-32,-6,23,-9,-.48]],[1,idle]],p);
    case 'dead':return pose([
      [0,   idle],
      [.14, [-5,-42,-.42,-38,-74, 28,-72,-22,-14, 24,-18,-.46]],
      [.36, [-2,-40, .04,-34,-56, 26,-42,-16, -9, 14,-12,-.18]],
      [.50, [ 0,-40, .12,-24,-44, 18,-32,-10, -7,  8, -8, .08]],
      [.64, [-1,-40, .05,-30,-52, 22,-38,-12, -8, 11, -9,-.06]],
      [.80, [ 0,-40, .10,-28,-47, 20,-35,-10, -7,  9, -8, .04]],
      [1,   [ 0,-40, .11,-29,-46, 20,-34,-10, -7,  9, -8, .06]]
    ],p);
    case 'tumble':
     if(a.held&&a.gripMove)return pose([
      [.15,[-4,-38,-.47,-28,-58,41,-46,-18,-11,33,-7,-.5]],
      [.34,[2,-39,.26,-18,-75,32,-66,-29,-22,27,-33,.4]],
      [.5,[3,-42,-.3,-38,-89,23,-61,-23,-12,45,-27,-.32]],
      [.69,[0,-39,.2,-34,-82,44,-83,-36,-16,16,-9,.12]]],p);
     return pose([
      [0,[-3,-40,-.24,-25,-44,22,-46,-24,-6,22,-10,-.36]],
      [.31,[2,-42,-.23,-35,-68,18,-28,-14,-15,34,-26,-.33]],
      [.67,[0,-39,.2,-20,-76,31,-48,-26,-30,24,-19,.06]],
      [1,[0,-40,.06,-16,-57,17,-38,-12,-6,13,-10,-.14]]],p);
    case 'down':return pose([
      [0,[0,-40,.06,-16,-57,17,-38,-12,-6,13,-10,-.14]],
      [.2,[0,-40,.02,-13,-34,19,-50,-11,-6,6,-8,-.06]],
      [.58,[0,-40,.02,-13,-34,19,-50,-11,-6,6,-8,-.06]],
      [.85,[-2,-23,.57,-19,-15,38,-27,-21,-6,28,-6,.41]],[1,idle]],p);
    default:return idle
  }
}
window.foeArmorPose=(a,t)=>a.wallPose||rig(a,t);
window.drawFighter=function(c,a,time=0,betweenArms=null){
  const hero=a.kind==='hero', raider=a.kind==='raider', boss=a.kind==='boss', big=boss||a.kind==='brute';
  const abb=a.kind==='abbess', monk=a.kind==='monk', rush=raider&&a.rush, enraged=boss&&a.phase>=2;
  const ox=hero&&a.style==='ox',viper=hero&&a.style==='viper';
  let [x,y,spine,nx,ny,fx,fy,lx,ly,rx,ry,tilt]=a.wallPose||rig(a,time);
  const p=clamp(a.progress||0), t=time+(a.seed||0), action=a.state;
  const charging=action==='windup', raising=action==='lift'||action==='uppercut'||(action==='strike'&&a.move==='uppercut');
  const grapple=action==='clinch'||action==='hurl'||action==='toss';
  const finishing=action==='execute',prone=action==='victim'&&(a.route==='ground'||a.route==='air');
  const hammer=finishing||grapple||['driver','brace','riposte','surge','quake'].includes(action)||action==='slam'||action==='spike'||(action==='strike'&&['burst','smash','grab','rush'].includes(a.move)), attacking=action==='sunfist'||action==='strike'||action==='cross'||hammer||raising||action==='hook'||action==='flurry';
  const size=elite37[a.role35]?.[2]|| (a.role35==='stag'?1.39:a.role35==='tide'?1.26:monk?1.07:abb?1.1:ox?1.105:viper?.995:hero?1:raider?.99:boss?1.29:1.22);
  const [skin,light,deep]=a.role35==='gild'?['#d8993a','#ffe28c','#723f21']:
   a.role35==='hound'?['#346047','#8aba45','#193433']:
   a.role35==='warden'?['#793c2e','#c36c49','#361d2b']:
   a.role35==='cantor'?['#708cbd','#ccefff','#374173']:a.role35==='stag'?['#34506d','#98d7ff','#132239']:a.role35==='tide'?['#1b5d61','#8fd9b6','#0c323a']:monk?['#246269','#64beab','#13313f']:abb?['#724690','#c185d6','#342044']:rush?['#954447','#f48a57','#4c2440']:ox?['#9e4939','#ee9351','#58232e']:viper?['#765172','#bc8ab0','#3b254d']:hero?['#c77146','#ffbe73','#73353a']:boss?['#895863','#d98578','#52354c']:raider?['#6f9284','#b1d3a9','#384c59']:['#538488','#9cbca6','#2c4957'];
  const uniform=uniforms35[a.role35];
  const rank39=regalia39[a.elite39], costume39=rank39?rank39[2]:uniform;
  const [steel,shade,glint]=costume39?costume39.slice(3):monk?['#2aa48f','#15666b','#afffe3']:abb?['#dc933b','#763846','#fff5af']:rush?['#bd6041','#622537','#f8b765']:ox?['#525067','#282034','#a39998']:viper?['#5cb2a1','#245267','#edffcb']:hero?['#d68c30','#81402c','#ffe990']:boss?['#bf7845','#693a43','#ffdb82']:['#648193','#304052','#c8e6cf'];
  const [cloth,fold,trim]=costume39|| (monk?['#177578','#123346','#ffd17c']:abb?['#8a3bbc','#421855','#f3b9ff']:enraged?['#c7222d','#57121c','#ff9753']:ox?['#d65c21','#7e3026','#ffc361']:viper?['#18b39e','#115468','#9affcd']:hero?['#ce2034','#771630','#ff6647']:boss?['#723455','#401f3c','#dc6270']:a.rush?['#b92e34','#5a172d','#ff9446']:a.variant%2===1?['#315274','#202943','#6c9ba9']:['#18625f','#193341','#53b39a']);
  const eye=charging?'#ff5d28':rank39?trim:elite37[a.role35]?elite37[a.role35][3]:a.role35==='tide'?'#48ffdf':a.role35==='stag'?'#96eaff':abb?'#fb99ff':monk?'#76ffdc':ox?'#ffb839':viper?'#61ffc0':hero?'#ff6a2a':boss||charging||a.rush?'#ff4428':'#bfff73';
  const drive=finishing&&a.bossFinish?Math.max(...[.24,.52,.78].map(t=>clamp(1-Math.abs(p-t)*9))):finishing?clamp(1-Math.abs(p-.69)*4.3):hero&&(attacking||action==='punch')?Math.max(0,1-Math.abs(p-.45)*3.3):0;
  // Each style plants a different base and carries the strike through the shoulders.
  const winding=hero&&(a.lightLoad||a.lightPeak||action==='slam'&&(a.charge>0||a.chargePeak>0));
  if(ox&&!finishing&&!winding&&action!=='lastStand'){
    nx-=7*(1-drive);ny+=7*(1-drive); fx+=7*(1-drive); fy+=4*(1-drive);
    ny=Math.min(-27,ny);fy=Math.min(-25,fy);
    ly=Math.min(-6,ly);lx-=4;rx+=3;spine+=.045*drive;
  }else if(viper&&!finishing&&!winding){
    lx-=5;rx+=4;spine+=.10*drive;nx+=6*drive;ny-=4*drive;fx+=6*drive;
  }
  function path(color,s,w=0,line=ink){
    let d=paths.get(s);
    if(!d){ d=new Path2D(s); paths.set(s,d) }
    c.fillStyle=color;c.fill(d);
    if(w){c.strokeStyle=line;c.lineWidth=w;c.stroke(d)}
  }
  function poly(col,arr,w=0,line=ink) {
    c.beginPath();c.moveTo(arr[0],arr[1]);
    for(let i=2;i<arr.length;i+=2)c.lineTo(arr[i],arr[i+1]);
    c.closePath();c.fillStyle=col;c.fill();
    if(w){c.lineWidth=w;c.strokeStyle=line;c.stroke()}
  }
  function begin(x,y,angle=0,sx=1,sy=sx){
    c.save();c.translate(x,y);if(angle)c.rotate(angle);if(sx!==1||sy!==1)c.scale(sx,sy)
  }
  function end(){c.restore()}
  function segment(x,y,X,Y,width,draw){
    begin(x,y,Math.atan2(Y-y,X-x)-pi/2,width,Math.hypot(X-x,Y-y)/30);
    draw();end()
  }
  function joint(x,y,X,Y,len,side) {
    let dx=X-x,dy=Y-y,l=Math.max(.1,Math.hypot(dx,dy));
    let bend=Math.sqrt(Math.max(4,len*len-.25*l*l))*side/l;
    return [(x+X)*.5-dy*bend,(y+Y)*.5+dx*bend]
  }
  function leg(X,Y,back){
    const wear=hero?0:a.wear?.leg||0;
    let root=x+(back?7:-7), A=y+1, width=a.role35==='stag'?1.11:abb?.74:monk?.87:ox?1.29:viper?.78:big?1.16:raider?.81:1;
    let [k,j]=joint(root,A,X,Y,25,back?-1:1);
    if(finishing&&a.bossFinish&&back&&!viper){
      const knee=sin(pi*clamp((p-.442)/.156));
      k+=(ox?14:24)*knee;j-=(ox?11:16)*knee
    }else if(finishing&&a.route==='air'&&!viper&&!ox&&back){
      const knee=sin(pi*clamp((p-.14)/.33));
      k+=28*knee;j-=13*knee
    }
    if(!back&&!a.cast?.carry) {k=root+(X-root)*.42+7;j=A+(Y-A)*.49}
    segment(root,A,k,j,width,()=>{
      path(back?'#24202d':'#342c3c','M-11 -4L1 -9L12 -3L14 8L11 14L14 21L9 31L-8 34L-13 21L-10 20L-14 10Z',2.7);
      path(ink,'M-9 1L-1 6L5 19L-6 14L3 24L10 25L5 31L-7 30L-12 22L-7 23L-12 11Z');
      path('#63505a','M-7 -3L8 0L11 8L7 7L8 11L-1 4L-8 3ZM3 14L10 17L12 22Z');
      if(wear>1){
        path(deep,'M-9 7L3 11L10 9L5 18L10 22L-4 26L-8 20L-2 21L-8 15L-4 13Z',1.7);
        path('#b72935','M-6 11L6 14L-2 17L4 25L-5 21L-4 15Z');
        path('#ff6752','M-6 10L6 14L-3 13ZM-4 17L0 22L-4 20Z')
      }
      if(wear<3)path(back?shade:steel,'M-10 25L9 26L8 30L-9 30Z',1.4)
    });
    segment(k,j,X,Y,width,()=>{
      path('#483139','M-8 -3L8 -3L10 8L6 22L8 31L-7 32L-6 21L-10 9Z',2.8);
      path(ink,'M-7 3L-3 5L-1 20L6 22L-4 24L-6 30Z');
      if(wear===3){
        path(deep,'M-7 -4L7 -1L9 6L5 19L-5 21L-9 8Z',1.7);
        path(skin,'M-6 -3L4 2L0 14L-6 9Z');
        path('#5a1024','M-8 4L0 -2L7 3L2 6L4 19L-1 15L-3 8Z');
        path('#f13837','M-7 4L0 0L5 4L-1 4L1 14L-4 6Z');
        path(back?shade:steel,'M-7 13L2 18L6 11L7 20L-6 22Z',1.5);
        return
      }
      path(back?shade:steel,'M-9 1L7 -4L10 2L5 13L-2 16L-8 10Z',1.9);
      path(glint,'M-6 1L7 -3L9 1L4 0L-5 3Z');
      path(shade,'M-7 4L4 2L-2 14L-6 10Z');
      path('#9f7058','M-6 18L7 15L6 18L-6 20ZM-6 22L6 24L6 26L-6 25Z');
      if(wear){
        path(ink,'M-8 7L7 1L0 7L-6 11ZM0 10L6 7L2 12Z');
        path(cream,'M-6 11L3 5L1 9Z');
        if(wear===2){
          path('#771431','M-8 9L0 5L-3 12L2 10L-1 24L-4 14L-10 11Z',1.2);
          path('#ff534b','M-8 9L-2 7L-5 11L-3 16Z')
        }
      }
    });
    const heel=finishing&&!a.bossFinish&&((a.route==='ground'&&!ox&&!viper&&back)||(a.route==='air'&&viper&&back));
    const boot=heel?-.45*sin(pi*clamp((p-.36)/.49)):Math.min(.62,(-6-Y)*.032);
    begin(X,Y,boot,width,1);
    path(black,'M-7 -5L5 -6L9 -2L17 0L19 4L15 6L-8 6Z',2.3);
    path('#805046','M-5 -3L4 -5L9 0L2 1L-4 0Z');
    if(wear<3)path(back?shade:steel,'M8 -1L16 0L18 3L7 3Z');
    if(wear>1)path('#ba2034','M-7 -4L4 -5L1 1L13 4L-3 3Z');
    end()
  }
  function tails(X,Y){
    const wear=hero?0:a.wear?.body||0;
    const run=action==='walk'||action==='dash'||action==='jump', f=sin(t*6),g=sin(t*6+1.7);
    const wind=action==='lastStand'?(a.clothWind||0):0;
    let d=(run?3:18)-drive*17-wind*19, w=(run?96:hero?77:60)+drive*14+wind*20;
    let amp=6+5*wind, A=d+amp*f,B=d-6+amp*g,C=d+7-amp*f;
    begin(X,Y,spine*.14+fall*1.56);
    if(abb||monk||boss||rush){
      const fly=run||action==='strike'||action==='evade'||fall>.16;
      if(abb||boss){
        // Inner lining, heavy lower hem and two independent folds.
        const hem=Math.max(27,Math.min(73,-Y-9)),lift=(fly?21:3)+5*f,blade=(boss?69:60)+(fly?31:5)+4*g;
        if(wear===3){
          // The missing weighted hem lets the two remaining tails fly independently.
          const edge=hem-lift-9;
          poly(fold,[4,-7,-28,-5,-blade+9,edge-8,-blade+28,edge-9,-blade+13,edge+6,-31,edge-5,-26,edge+10,-16,21,-7,hem-9,7,21],2.3);
          poly(cloth,[-2,-2,-23,-3,-blade+14,edge-10,-29,edge-16,-34,edge-8,-18,16,-10,23]);
          poly('#7e1229',[-38,edge-14,-blade+18,edge+2,-30,edge-7,-27,edge+4,-21,edge-21]);
          poly(trim,[-26,6,-21,4,-39,edge-13,-30,edge-13,-blade+20,edge-7]);
        }else{
        poly(fold,[3,-5,-26,-5,-38,9,-blade,hem-lift-8,-blade+16,hem-lift-7,-blade+13,hem-lift+4,-35,hem-lift+5,-19,hem,-12,hem-9,6,hem,13,31],2.6);
        poly(cloth,[-2,-5,-26,-3,-blade+9,hem-lift-14,-blade+25,hem-lift-18,-18,16,-39,hem-lift,-22,hem-9,-12,35,-8,hem-9,4,hem-5,2,29]);
        poly(steel,[-blade+6,hem-lift-11,-blade+29,hem-lift-12,-45,hem-lift-7,-blade+20,hem-lift-9,-blade+19,hem-lift,-35,hem-lift+1,-24,hem-6,-37,hem-lift+5,-blade+15,hem-lift+4,-blade+17,hem-lift-7]);
        poly(trim,[-6,-3,-24,-1,-43,19,-25,2,-12,2]);
        if(wear){
          poly('#9b1b32',[-28,10,-blade+11,hem-lift,-blade+24,hem-lift+2,-blade+29,hem-lift-5,-blade+34,hem-lift]);
          if(wear===2)poly(ink,[-blade+22,hem-lift+4,-33,21,-40,hem-lift-9,-33,hem-lift-6,-40,hem-lift+4])
        }
        }
      }
      if(abb||monk||rush){
        for(let j=0;j<(wear===3?1:2);j++){
          const len=((abb?96:monk?66:57)+(fly?17:0)-j*14)*(wear===3?.68:wear===2&&j?.65:1);
          const wav=sin(5*t+2*j), tail=abb?12+29*j:monk?30+22*j:-9+24*j;
          const h=(fly?-14:tail)+wav*10+8*j;
          const knot=h*.58+9*g-8;
          poly(j?fold:cloth,[3,-6,-17,-9,-len*.52,knot-6,-len,h-8,-len+12,h-2,-len+3,h+6,-len*.57,knot+8,-15,7,3,4],2.2);
          poly(j?cloth:trim,[-7,-7,-18,-7,-len*.52,knot-5,-len+6,h-6,-len*.52,knot-1,-15,-4]);
          if(wear>1){
            poly('#6f1427',[-len,h-8,-len+17,h-5,-len+10,h+8,-len+7,h+3,-len+3,h+6,-len+4,h-2],1);
            poly('#ea2e33',[-len,h-8,-len+6,h-6,-len+8,h,-len+4,h-3])
          }else if(!rush)poly(steel,[-len+11,h-5,-len+17,h-7-(h-knot)*.21,-len+15,h+2-(h-knot)*.24,-len+11,h+2,-len+14,h-(h-knot)*.24,-len+14,h-4-(h-knot)*.16]);
        }
      }
      end();return
    }
    if(ox){
      if(wind>0)c.rotate(-.18*wind+.045*sin(t*7)*(.3+wind));
      // Heavy cut leather mantle with a copper clasp.
      path(fold,'M5 -4L-18 -9L-32 -5L-54 18L-45 17L-64 46L-43 37L-48 45L-17 32L7 25Z',2.5);
      path(cloth,'M-4 -5L-27 -5L-49 14L-37 11L-57 39L-39 25L-23 6Z');
      path(trim,'M-3 -5L-23 -5L-38 6L-22 -1Z');
      end();return
    }
    if(viper){
      w+=10;
      poly(fold,[-2,5,-20,11,-43,A+13,-w+3,C+7,-w+27,C+17,-w+11,C+19,-43,A+22,-26,23,1,11],2);
      poly(trim,[-45,A+15,-w+12,C+9,-w+28,C+15]);
      c.scale(1,.64)
    }
    poly(fold,[0,0,-26,12,-45,A+8,-w+9,C+12,-w+14,C+3,-w+3,C,-45,A-1,-18,-4],1.9);
    poly(cloth,[1,1,-20,-7,-38,B-7,-w+19,A-12,-w-5,C-13,-w+10,C-10,-w+4,C-4,-w+27,A,-39,B+6,-12,10],2.2);
    poly(trim,[-9,-3,-21,-5,-39,B-6,-w+20,A-11,-w,C-14,-w+18,A-8,-38,B-1]);
    poly(fold,[-3,2,-24,0,-38,B+2,-w+27,A-7,-38,B+5,-14,8]);
    end()
  }
  function chest(){
    const wear=hero?0:a.wear?.body||0;
    begin(x,y,spine,abb?.72:monk?.88:ox?1.46:viper?.77:big?1.22:raider?.78:1,1);
    if(!hero){
      c.save();c.scale(1,clamp((-y-16*Math.abs(spine))/34)*.72+.28);
      path(fold,'M-14 -41L13 -42L12 -16L27 25L14 21L12 29L2 22L-12 28L-23 21L-35 31L-25 -13Z',3);
      path(cloth,'M-19 -19L-13 -17L-27 22L-23 11L-31 22ZM6 -16L14 -11L24 21L14 17Z');c.restore()
    }
    path(skin,'M-16 -43L-6 -48L7 -48L19 -43Q29 -40 23 -27L14 -14L13 1L-14 0L-20 -19L-27 -32Z',3.4);
    path(deep,'M-19 -42L-8 -30L-3 -23L11 -25L19 -33L22 -25L12 -14L12 -3L-12 -4L-18 -22Z');
    if(wear===3){
      // Leave the anatomy, broken straps and a remnant of the original crest.
      // Each faction exposes a different lining when the front gives way.
      if(abb||monk){
        path(fold,'M-22 -37L11 -42L24 -35L16 -16L8 -7L14 10L2 25L0 10L-15 23L-12 -9Z',2);
        path(steel,abb?'M-24 -39L-16 -42L-10 -32L-15 -28L-9 -24L-18 -23ZM6 -18L21 -37L18 -24L11 -19L7 -9Z':'M-19 -39L-12 -41L-9 -33L-16 -32ZM12 -32L19 -38L16 -26L8 -24Z',1.6);
        path(cloth,'M-11 -11L-5 -7L-8 11L-14 18ZM4 -7L13 9L4 16Z');
        if(monk)path(trim,'M-18 -36L-14 -40L-9 -36L-13 -31ZM-14 -27L-11 -32L-7 -27L-10 -22Z',1.5);
      }else if(big){
        path('#382332','M-18 -39L-13 -44L9 -38L24 -36L19 -19L10 -15L13 -10L-10 -7L-19 -19Z',2.4);
        path('#86515b','M-17 -31L-7 -28L15 -34L18 -27L-6 -21ZM-10 -15L14 -20L9 -14L-8 -10Z');
        path(shade,boss?'M-19 -38L-11 -41L-14 -30L-8 -23L-20 -26ZM12 -39L21 -40L24 -31L14 -27L15 -32L8 -29Z':'M-19 -36L-6 -32L-14 -29L-8 -21L-20 -24Z',2);
        if(boss)path(glint,'M13 -38L21 -38L14 -34ZM-19 -34L-15 -38L-17 -30Z')
      }else{
        path(light,'M-13 -37L0 -34L9 -27L-2 -29ZM9 -34L21 -38L17 -29L12 -30Z');
        path(cloth,rush?'M-19 -40L15 -46L9 -32L7 -39L-10 -30L-9 -23L-16 -27Z':'M-19 -36L-8 -42L-12 -27L-18 -23Z',1.8)
      }
      path(deep,'M-10 -25L-3 -35L7 -30L18 -34L11 -25L13 -17L-4 -11L-3 -20Z',1.9);
      path('#60112b','M-14 -13L3 -30L18 -31L6 -22L12 -22L4 -17L1 -6L-3 -14Z');
      path('#d72033','M-11 -14L-1 -26L17 -32L4 -23L7 -21L1 -17L0 -10L-4 -19Z');
      path('#ff6952','M-8 -18L-1 -26L12 -30L1 -25ZM2 -19L6 -21L3 -18Z')
    }else if(monk||abb){
      path(fold,'M-25 -40L14 -43L23 -36L17 -21L12 -9L25 20L9 31L6 16L-2 27L-23 23L-11 -5L-23 -24Z',2.6);
      path(cloth,'M-20 -36L-5 -39L17 -30L11 -16L4 -7L-12 -13ZM-10 -6L2 -3L-6 16L-18 21ZM4 -6L12 -7L21 19L10 27L9 7Z');
      path(steel,'M-24 -39L-11 -44L4 -26L20 -43L24 -34L5 -16L-7 -23L-16 -29ZM-14 -20L7 -10L16 -16L11 -6L3 -4L-14 -14Z',1.7);
      path(glint,'M-20 -39L-11 -42L-4 -34L-10 -37L-9 -32ZM5 -24L21 -40L19 -33Z');
      path(trim,'M-18 17L-10 21L2 17L-5 24L-18 21ZM10 19L20 14L21 18L13 24Z');
      if(monk){
        for(let i=0;i<6;i++){
          let dx=-15+i*6,dy=-39+Math.sin(i*.59)*12;
          poly(i===3?glint:trim,[dx-4,dy-1,dx,dy-4,dx+4,dy-1,dx+1,dy+4,dx-3,dy+3],1.4)
        }
      }else path(trim,'M-5 -28L4 -36L11 -27L5 -16Z',2)
    }else if(viper){
      path('#281d39','M-22 -39L22 -41L18 -23L12 -16L13 -4L-13 -4L-18 -23Z',2.4);
      path('#654470','M-16 -35L6 -29L20 -38L15 -25L3 -20ZM-9 -21L6 -17L15 -23L10 -14L-2 -12Z');
      path(steel,'M-20 -38L6 -27L20 -37L13 -24L6 -21L-11 -29Z');
      path(trim,'M6 -35L11 -29L6 -21L2 -29Z',1.5);
      path(cloth,'M-18 -25L13 -12L16 -8L-11 -14Z',1.4);
    }else if(hero||raider){
      path(skin,'M-7 -25L7 -22L8 -15L5 -6L-5 -8L-3 -14Z');
      path(light,'M-9 -38L4 -40L13 -35L10 -29L2 -28L-9 -34ZM14 -35L20 -40L24 -37L22 -30L16 -28ZM-5 -21L4 -21L6 -18L1 -17ZM-2 -15L6 -15L4 -12L0 -12Z');
      path('#461f2b','M-11 -26L6 -24L13 -28L12 -34L15 -28L20 -29L10 -22L1 -22Z');
      path('#432735','M-18 -43L-12 -46L11 -9L4 -7Z',1.6);
      path(steel,'M-10 -34L-4 -38L2 -30L-4 -26Z',1.1);
      path(ink,'M-7 -33L-5 -35L-1 -31L-4 -29Z');
      if(raider)path(cloth,'M-16 -42L24 -44L17 -32L9 -20L9 -28L-5 -18L-3 -25L-16 -19Z',2)
      if(ox){
        path(shade,'M-19 -45L-12 -44L4 -29L17 -43L22 -40L6 -21L-5 -24Z',1.8);
        path(trim,'M-15 -42L3 -27L16 -40L4 -24Z');
        path(cloth,'M0 -28L6 -34L12 -29L5 -22Z',1.5)
      }
    }else{
      path(shade,'M-21 -40L18 -42L24 -29L16 -11L3 -6L-17 -13L-23 -25Z',3);
      path(steel,'M-17 -39L14 -39L21 -32L12 -22L-7 -26Z');
      path(glint,'M-14 -36L4 -30L19 -37L9 -29L4 -25Z');
      path(black,'M-17 -25L4 -19L19 -25L16 -20L4 -15L-14 -20ZM-15 -18L5 -13L17 -18L15 -14L4 -10Z');
      path(eye,'M1 -28L5 -33L9 -27L5 -21Z',1.5)
    }
    path(cloth,'M-18 -10L1 -6L17 -10L18 0L5 4L-17 2L-22 8Z',2.5);
    path(trim,'M-18 -9L-4 -6L-14 -5L-18 -2ZM7 -5L17 -9L13 -4Z');
    path('#462832','M-19 -4L4 0L16 -4L17 1L5 6L-17 4Z',1.6);
    if(wear<3){
    path(steel,'M-2 -4L7 -5L11 2L5 8L-3 5Z',1.9);
    path(glint,'M-2 -2L6 -4L9 0L5 -1L3 4Z');
    }else{
      path(fold,'M-16 -7L1 -5L-4 5L-9 10L-8 4L-16 7Z',1.5);
      path('#a91427','M-6 -6L4 -8L1 -1L11 4L0 2L-5 12Z')
    }
    if(wear<3){
    path(cloth,'M-21 -48L-8 -54L12 -53L20 -45L13 -37L-4 -39L-15 -36Z',2.7);
    path(fold,'M-16 -47L4 -46L17 -49L17 -44L11 -39L-1 -42L-12 -40Z');
    path(trim,'M-19 -45L-10 -51L7 -50L-7 -48L-12 -44Z');
    }else path(fold,'M-17 -45L-5 -51L14 -48L20 -41L10 -42L1 -35L-3 -40L-16 -35Z',2);
    if(wear===1||wear===2){
      path(ink,'M-12 -16L7 -33L4 -27L18 -33L-3 -18L0 -23ZM5 -13L15 -23L12 -15Z');
      path(big?glint:'#ff875b','M-11 -15L2 -24L0 -21ZM5 -23L15 -31L10 -25Z');
      path('#aa1730','M-7 -16L0 -23L-3 -13L1 -10L-6 -11L-8 -3Z');
      if(wear===2){
        path(ink,'M-6 -39L5 -32L12 -37L10 -30L19 -33L13 -24L17 -17L10 -19L5 -9L2 -16L-4 -19L1 -27Z');
        path(deep,'M2 -31L10 -34L6 -26L14 -29L9 -21L12 -19L4 -16L0 -22L5 -27Z');
        path('#c21a32','M-2 -28L12 -33L3 -23L7 -18L5 -8L9 -6L3 -1L2 -14L-2 -19Z');
        path('#ff684d','M0 -26L7 -30L2 -24L4 -21Z');
        path(big?glint:trim,'M-11 -39L0 -32L-1 -27L-4 -34ZM11 -17L5 -12L9 -14L6 -7Z')
      }
    }
    end()
  }
  function skull(X,Y){
    begin(X,Y,tilt,ox?1.11:big?1.16:1);
    const dent=hero?0:a.wear?.head||0;
    if(dent>=2){
      // The exposed portrait is underpainted before the last shard of
      // headgear. The same jaw, eyes and hair survive the final break.
      const hair=abb?'#e6d7ff':monk?'#173133':rush?'#ffe3ac':boss?'#8d2335':raider?'#345441':'#21354a';
      const edge=abb?'#fff6dd':monk?'#529c92':rush?'#fff4ce':boss?'#f36840':raider?'#a5cf62':'#90b9c1';
      if(abb){
        // Moon-white hair escapes the veil in two long ribbons.
        path('#8062af','M-15 -10L0 -19L16 -8L14 13L21 27L9 20L10 29L-7 14L-28 29L-22 8L-44 15L-30 -3L-36 -6Z',2.5);
        path(hair,'M-7 -11L-18 7L-30 9L-18 -3L-25 -4ZM-11 1L-17 18L-21 21L-19 10ZM9 -4L18 23L8 15Z')
      }else if(monk){
        // High topknot, sideburns and an unbound plait.
        path(hair,'M-9 -13L-24 -9L-36 -1L-30 -13L-36 -13L-21 -21L-16 -29L-6 -31L-1 -24L-4 -16Z',2.2);
        path(edge,'M-31 -11L-18 -19L-14 -26L-9 -28L-15 -18ZM-13 -17L-5 -25L-5 -20Z');
        path(trim,'M-14 -19L-4 -23L-3 -18L-12 -14Z',1.4)
      }else if(boss){
        path('#552236','M-11 -13L-22 -16L-18 -4L-31 -7L-21 5L-23 14L-15 11L-12 19L-5 14L6 23L15 12L18 3L5 -12Z',2.6);
        path(hair,'M-18 -10L-11 -6L-13 9L-22 -2L-15 1ZM-7 -9L-1 13L-10 9Z')
      }
      const face=monk?'#d9a465':skin,lit=monk?'#ffe7a4':light;
      path(face,big?'M-16 -7L-8 -16L6 -17L15 -11L16 -3L20 0L17 4L19 11L12 16L0 14L-11 5L-16 4Z':'M-13 -8L-6 -16L5 -17L14 -12L16 -4L19 0L15 4L15 10L9 15L-5 10L-12 2Z',2.6);
      path(lit,'M-10 -9L-5 -14L5 -15L13 -10L9 -7L5 -9L0 -7L-5 -11ZM8 -3L11 -4L17 0L10 2ZM-3 0L6 2L1 5ZM6 10L14 8L11 13Z');
      path(monk?'#924a32':deep,'M-10 -6L-4 -5L-7 1L2 6L-2 10L-10 4ZM9 0L14 3L7 3Z');
      if(raider){
        path(face,'M-10 -5L-26 -12L-20 -2L-16 -1L-17 3L-10 5Z',2);
        path(deep,'M-20 -7L-10 -3L-12 1Z')
      }
      if(abb){
        path(hair,'M-16 9L-23 13L-19 0L-26 0L-19 -14L-9 -21L3 -22L14 -17L19 -9L20 4L12 -9L7 -15L-5 -6L-9 11L-13 17L-13 5Z',2);
        path('#a38cc8','M-19 -3L-11 -15L2 -20L-10 -11L-13 5L-14 -6ZM11 -15L15 -12L16 -7Z');
        path(edge,'M-20 -6L-16 -13L-6 -18L-12 -12ZM-11 -4L4 -19L-8 -10Z');
        path(eye,'M4 -10L7 -14L10 -10L7 -6Z',1.3);
        path(steel,'M-10 3L-6 4L-6 10L-9 14L-12 10Z',1.4)
      }else if(monk){
        path('#904731','M0 -13L2 -14L2 -11L0 -11ZM5 -14L7 -14L7 -11L5 -11ZM10 -12L12 -11L11 -9L9 -10Z');
        path(hair,'M-13 -9L-6 -12L-9 -5L-6 2L-11 5L-16 1Z',1.7);
        path(cream,'M-4 6L3 10L13 10L16 6L15 15L11 20L10 16L5 25L3 16L-1 17Z',1.7);
        path('#ac745a','M-1 10L6 13L5 20L3 14ZM11 12L14 10L11 17Z')
      }else if(boss){
        // Broken monarch's fire mane and heavy angular beard.
        path(hair,'M-10 0L-17 -8L-29 -18L-17 -17L-24 -28L-9 -22L-9 -31L2 -25L13 -22L18 -11L6 -16L-5 -11Z',2.5);
        path(enraged?'#ffa535':edge,'M-22 -16L-13 -14L-17 -22L-6 -19L-5 -26L10 -20L14 -15L2 -19L-9 -13L-10 -8Z');
        path(hair,'M-12 -2L-2 5L3 11L15 9L20 5L16 18L12 14L7 24L-2 17L-9 21Z',2.1);
        path(edge,'M-8 4L1 12L6 14L7 20L-2 13L-5 15ZM12 13L17 9L15 14Z')
      }else if(rush){
        path(hair,'M-15 -1L-19 -9L-29 -13L-16 -15L-24 -23L-7 -19L-9 -26L8 -20L18 -12L7 -14L-5 -9L-6 -13Z',2.3);
        path('#c46643','M-20 -19L-7 -16L2 -18L-10 -12ZM-14 -9L-5 -13L-12 -6Z')
      }else if(raider){
        path(hair,'M-14 -9L-17 -19L-8 -15L-10 -24L-1 -19L4 -24L10 -19L14 -11L5 -15L-7 -12Z',2);
        path(edge,'M-14 -16L-10 -13L-4 -15L-7 -20L0 -16L5 -21L10 -16L5 -17L-5 -12Z')
      }else{
        // A bare, scarred blue scalp and one pierced ear.
        path(glint,'M-10 -12L-5 -15L5 -15L8 -12L-3 -13L-7 -10Z');
        path(deep,'M-8 -14L-3 -10L-6 -8L-1 -4L-2 -8L1 -10Z');
        path(steel,'M-16 -3L-12 -4L-10 4L-15 9L-20 6L-20 2L-16 5L-14 3Z',1.8)
      }
      path(ink,'M-6 -8L6 -4L8 -1L3 1L-4 -2ZM11 -3L16 -7L16 -2L13 0ZM2 5L9 5L16 3L14 8L4 9Z');
      path(eye,'M-3 -5L6 -2L2 -1ZM12 -2L15 -4L14 -2Z');
      if(big||raider){
        path(cream,big?'M1 8L-1 0L6 8L12 7L18 1L17 9L9 11Z':'M1 4L6 6L4 11ZM10 5L14 4L13 9Z',1.25)
      }else path('#ffc2a4','M5 6L15 4L11 6Z');
      // A dark root and vermilion highlight keep the wound legible at card scale.
      path('#760e28','M-6 -12L1 -8L-1 -6L5 -1L1 2L4 9L0 6L-1 13L-4 4L-1 -1L-7 -5Z',1.3);
      path('#ff3c32','M-5 -10L-1 -8L-3 -6L3 -1L-2 1L0 7L-3 4L-2 -2L-6 -5Z');
      path('#be132d','M8 6L14 8L12 16L10 11L8 17L7 10Z',1);
      path('#ff5441','M9 8L12 9L9 12Z');
      if(dent>=3){end();return}
      // Bite out an irregular section rather than painting black over the
      // silhouette. Gaps reveal the face and the actual scenery behind it.
      c.save();c.beginPath();
      const rim=abb?[-66,-10,-17,-18,-12,-12,-3,-15,-6,-9,4,-5,-7,1,-4,9,-9,8,-6,24]:
       monk?[-65,-44,-7,-34,-10,-18,1,-17,-5,-9,6,-10,-2,-4,0,23]:
       boss?[-66,-19,-15,-20,-9,-14,-4,-18,-6,-9,5,-7,-4,-3,-1,14]:
       rush?[-64,-26,-15,-20,-11,-10,-6,-15,5,-9,-4,-7,-1,1,-8,2,-4,12]:
       raider?[-55,-26,-8,-22,-9,-13,-1,-12,-6,-7,1,-5,-6,0,-4,13]:
       [-62,1,-19,-4,-11,-8,-8,-14,0,-14,-3,-9,4,-6,-5,-2,-1,12];
      for(let j=0;j<rim.length;j+=2)c.lineTo(rim[j],rim[j+1]);
      c.lineTo(-66,50);c.closePath();c.clip()
    }
    if(abb){
      // Broken aureole, an amethyst mitre and a gilded full veil.
      begin(-3,-4,0,1,1);
      if(a.phase>=2){
        // In the second phase her halo detaches from the mitre.
        begin(0,0,t*.79);
        c.strokeStyle='#ffaeef';c.lineWidth=1.5;c.beginPath();c.arc(0,0,33+1.4*sin(5*t),0,pi*2);c.stroke();
        for(let j=0;j<10;j++){
          c.rotate(pi*.2);
          path(eye,'M-3 -32L0 -42L3 -32L0 -28Z',1.5);
          path(glint,'M-1 -32L0 -37L1 -32Z')
        }
        end()
      }
      c.strokeStyle=ink;c.lineWidth=7;c.beginPath();c.arc(0,0,23,.42,pi*2-.08);c.stroke();
      c.strokeStyle=steel;c.lineWidth=3.5;c.stroke();
      for(let j=0;j<=6;j++){
        begin(0,0,j*.52-pi);
        path(steel,'M-3 -23L0 -31L3 -23L0 -19Z',1.4);
        end()
      }
      end();
      path(fold,'M-17 -4L-13 -22L-16 -39L-1 -28L5 -45L9 -30L20 -36L14 -8L18 4L9 27L5 21L3 26L-6 14L-19 18L-16 7L-29 11Z',2.8);
      path(cloth,'M-11 -30L-1 -22L4 -39L6 -10L-9 -3L-13 11ZM-11 2L-16 13L-19 7L-10 -6Z');
      path(steel,'M-22 -28L-3 -15L4 -43L10 -16L22 -32L16 -5L11 7L9 17L-2 10L-8 -4Z',2.2);
      path(glint,'M-19 -24L-5 -11L-2 -5L-11 -12ZM3 -34L5 -22L1 -14L-1 -18ZM14 -10L20 -26L17 -11Z');
      path(black,'M-8 -10L8 -4L17 -10L15 0L10 9L-1 2Z',1.5);
      path(eye,'M-5 -7L7 -3L4 0L-1 -2ZM11 -3L16 -7L14 -2Z');
      path(steel,'M-5 0L9 4L15 1L10 18L5 8L3 12Z',1.5);
      path(glint,'M1 3L10 5L10 14L8 7Z');
      path(cloth,'M0 -17L5 -25L11 -15L6 -7Z',1.7);
      path(trim,'M3 -17L5 -22L8 -16L6 -11Z');
      path(steel,'M-12 -11L-7 -6L-10 2L-7 14L-13 10L-14 21L-18 17L-15 -2Z',1.5);
      path(trim,'M-15 -6L-10 -3L-12 2Z')
    }else if(monk){
      // Wide jade pilgrim's hat. Bright top edge reads against stone.
      path(fold,'M-20 -5L-9 -14L8 -13L16 -5L15 6L8 16L-7 10L-14 16L-21 8L-14 7Z',2.4);
      path(cream,'M-7 -4L16 -8L19 2L14 10L9 16L5 10L-3 8L-7 1Z',2);
      path('#c17c54','M-6 -2L1 -5L0 3L3 7L-2 6ZM5 5L11 7L9 14Z');
      path(ink,'M-6 -4L17 -8L18 -3L11 2L3 3L-3 0Z');
      path(eye,'M-2 -1L7 -3L5 1ZM11 -3L16 -5L14 -2Z');
      path(steel,'M-33 0L-12 -18L-6 -22L5 -24L30 -10L25 -7L-8 -1Z',2.6);
      path(fold,'M-28 -2L-7 -19L-10 -8L-5 -11L-6 -6L17 -10Z');
      path(trim,'M-29 -2L26 -11L24 -8L-20 -1Z');
      path(glint,'M-15 -14L-6 -21L4 -22L13 -16L6 -16L2 -12L2 -18L-4 -14L-2 -18L-6 -17Z');
      path(trim,'M-9 -20L-4 -28L1 -23L-2 -19Z',1.4);
      path(trim,'M-22 1L-18 0L-18 6L-22 8L-24 4Z',1.3);
      path(steel,'M-21 7L-16 13L-25 21L-23 16L-28 17Z',1.4);
      path('#704328','M5 5L10 4L15 3L11 6L8 8Z')
    }else if(ox){
      // Bull helm, swept horns and a brass nose ring.
      path('#c48140','M9 -15Q26 -11 29 -29Q36 -8 14 -4Z',2.7);
      path(cream,'M12 -13Q27 -11 29 -25Q30 -13 17 -9Z');
      path(black,'M-15 -12L-24 -5L-20 -3L-23 6L-18 4L-18 12L-12 9L-8 14L9 10L19 -1L14 -12L2 -18Z',2.8);
      path(steel,'M-18 -8L-12 -16L0 -20L14 -14L18 -4L16 4L3 8L-14 3Z',2.4);
      path(shade,'M-14 -10L-6 -12L-6 -7L8 -2L12 6L-10 4Z');
      path(glint,'M-15 -13L-1 -18L13 -13L16 -9L2 -14L-9 -11Z');
      path(cloth,'M-2 -18L7 -16L11 -5L6 -2Z',1.4);
      path(trim,'M1 -16L5 -15L8 -7Z');
      path(ink,'M-10 -7L7 -3L4 3L-5 1ZM12 -4L18 -10L19 -3L15 1Z');
      path(eye,'M-6 -5L6 -2L2 0ZM14 -4L17 -6L16 -3Z');
      path(steel,'M-4 3L10 -1L19 1L22 8L18 14L5 13L-2 9Z',2.4);
      path(glint,'M1 4L11 0L18 2L20 5L12 3Z');
      path(ink,'M6 5L11 6L10 10L6 8ZM16 5L19 5L18 8L15 9Z');
      path(trim,'M8 7L12 8L10 14L14 16L18 13L17 8L20 7L22 14L17 19L11 19L6 15Z',1.4);
      path('#db9345','M-11 -3Q-36 0 -37 -27Q-29 -13 -11 -15L-6 -11Z',2.8);
      path('#ffefb9','M-36 -24Q-29 -11 -12 -14L-9 -10Q-27 -6 -36 -24Z');
      path(fold,'M-26 -11L-17 -6L-14 -10L-16 -5L-21 -6ZM-13 -12L-10 -9L-12 -5L-8 -10Z')
    }else if(viper){
      path('#382344','M-13 4L-26 8L-18 -3L-34 -12L-27 -14L-37 -27L-6 -16L8 -16L15 -7L15 7L6 12L-7 11Z',2.4);
      path('#a47bb2','M-33 -24L-8 -14L-15 -11L-23 -14ZM-27 -11L-10 -8L-14 -5Z');
      path(steel,'M-9 -7L-17 -15L-29 -29L-3 -17L4 -16L14 -12L20 -5L17 6L10 16L7 9L0 14L-2 6L-12 3Z',2.5);
      path(shade,'M-10 -8L-22 -22L-5 -14L4 -9L1 1L-1 10L-5 3L-10 2Z');
      path(glint,'M-25 -26L-3 -16L7 -14L17 -7L6 -9L0 -12L-5 -11ZM12 0L17 -2L17 6L10 15L12 6L3 4L1 10L-1 4Z');
      path(black,'M-15 -14L7 -4L11 -2L7 3L-2 0ZM12 -4L18 -9L19 -3L13 1Z');
      path(eye,'M-6 -7L9 -2L5 0ZM14 -4L17 -6L15 -2Z');
      path(cloth,'M-16 4L-25 3L-13 -1L-14 -8L-6 -4L-2 2L-5 8Z',1.7);
      path(trim,'M-15 -6L-7 -3L-4 2L-10 -2Z')
    }else if(hero){
      path('#c6a063','M5 -6Q18 -8 20 -21Q25 -12 16 -4L10 -1Z',2.5);
      path(black,'M-15 -3L-21 -6L-17 -10L-22 -9L-12 -16L0 -13L4 6L-10 11L-19 6L-15 3L-22 2Z',2);
      path('#fbe0a7','M-11 -9L-5 -15L7 -14L15 -9L15 -1L18 1L14 5L15 12L12 10L10 14L7 11L4 14L1 9L-7 7L-8 2L-13 1Z',2.6);
      path('#b77b52','M-12 -8L-5 -13L-3 -7L4 -3L0 3L7 5L4 11L1 7L-6 6L-10 -2ZM10 -9L13 -8L12 -5Z');
      path('#fff5cf','M-5 -13L7 -13L13 -9L5 -10L7 -7L0 -8ZM3 4L8 3L7 6L4 6Z');
      path(ink,'M-6 -5L8 -2L6 3L1 4L-4 0ZM13 -2L16 -5L15 1L12 2ZM10 1L13 6L8 6ZM3 -14L2 -10L6 -8L3 -11Z');
      path(eye,'M-2 -2L7 -1L4 2L1 1ZM14 -1L15 -2L14 1Z');
      path('#fff7a3','M1 -1L6 0L4 1Z');
      path('#e8c07d','M-7 -2Q-24 -6 -24 -23Q-18 -11 -8 -12L-4 -8Z',2.8);
      path('#fff5ca','M-23 -20Q-15 -9 -8 -11L-6 -8L-13 -9L-12 -8Z');
      path('#895138','M-16 -10L-9 -6L-10 -9L-7 -6L-8 -4Z');
    }else{
      path(black,'M-16 -4L-6 -13L9 -12L15 -5L13 3L18 9L14 15L1 13L-10 9Z',2.8);
      path(skin,'M-5 0L13 -3L17 1L14 4L9 5L6 8L-1 5Z');
      path(light,'M3 3L6 4L5 10ZM10 5L13 4L12 10ZM5 10L16 8L14 13L7 13Z');
      path(ink,'M8 0L12 4L8 4ZM8 10L10 9L10 12Z');
      if(rush){
        path(fold,'M-21 12L-27 1L-20 -7L-30 -19L-9 -16L-15 -30L4 -20L16 -9L18 -4L-3 -2L-10 7Z',2.6);
        path(cloth,'M-26 -16L-4 -13L-10 -26L3 -18L13 -9L-1 -10L-11 -4L-21 1L-14 -7Z');
        path(trim,'M-9 -25L8 -14L11 -9L-1 -16L2 -13L-6 -17ZM-22 -15L-9 -13L-14 -11Z');
        path(cream,'M-14 2L-25 -9L-15 -5L-2 1L8 6L17 1L23 -8L20 8L12 16L1 13Z',2.1);
        path(ink,'M-7 2L6 9L18 6L13 11L10 10L7 13L5 10L0 11Z');
        path(cream,'M-12 -6L4 -13L16 -11L21 -6L5 -5L-3 -2Z',1.9);
        path(shade,'M-9 -6L4 -10L1 -7Z');
      }else if(raider){
        path(cloth,'M-22 11L-17 1L-21 3L-17 -6L-24 -10L-11 -11L-4 -16L8 -14Q15 -10 17 -4L5 -6L-3 4L1 13L-12 9L-18 15Z',2.7);
        path(trim,'M-15 -8L-4 -14L7 -13L14 -7L4 -10L-7 -5L-4 -9Z');
        path(fold,'M-13 -6L0 -9L-9 0L-5 9L-13 5L-18 9Z')
      }else{
        path(steel,'M-14 6L-17 -6L-9 -14L7 -15L16 -6L5 -4L-2 1L-1 11Z',2.7);
        path(shade,'M-14 -4L-4 -2L-4 7L-12 4Z');
        path(glint,'M-13 -7L-7 -13L5 -14L13 -7L4 -10Z');
        if(boss){
          if(enraged){
            for(let n=-2;n<3;n++){
              const x=n*7-2,y=-32-7*cos(.75*n)-5*sin(t*10+n),z=sin(t*7.6+n)*6;
              poly('#bf1e2a',[x-7,-15,x-5,y+11,x+z,y,x+2,y+12,x+7,y+6,x+6,-12],1.5);
              poly('#ff9931',[x-4,-19,x+z*.8,y+4,x+4,-15])
            }
          }
          path('#d08437','M-14 -7L-22 -22L-7 -14L-3 -27L5 -15L16 -23L12 -8L4 -4Z',2.6);
          path('#fff29c','M-18 -18L-7 -13L-3 -23L-3 -11L10 -15L4 -9Z');
          path(eye,'M-2 -11L2 -17L6 -11L3 -6Z',1.5)
        }else path(glint,'M-8 -7L-19 -9L-26 -18L-21 -6L-10 -2Z',2);
        path(cream,'M1 9L-1 1L6 10L13 9L18 3L17 11L8 14Z',1.4)
      }
      path(ink,'M-3 -7L15 -5L15 -1L6 2L-2 1Z');
      path(eye,'M-1 -4L9 -2L6 1L2 0ZM12 -2L15 -4L14 -1Z')
    }
    if(dent===2){
      c.restore();
      path(ink,'M-11 -11L-7 -7L-4 -8L-1 -4L-7 -5L-5 -1L-9 2L-8 -5Z');
      path(glint,'M-12 -9L-8 -7L-10 -6ZM-9 -1L-6 -4L-7 -1Z');
      path('#db172b','M-14 -5L-9 -4L-9 4L-11 2L-13 9Z',1)
    }else if(dent===1){
      path(ink,'M-8 -14L0 -10L-3 -7L5 -5L2 -3L-8 -6L-4 -9ZM-6 -7L-11 -4L-12 2L-10 -3L-3 -6Z');
      path(glint,'M-6 -13L-2 -10L-4 -10ZM-4 -7L4 -5L-2 -5ZM-13 -7L-10 -9L-10 -7Z');
      path('#ad172f','M-9 -6L-5 -5L-7 1L-9 4Z',.9);
      if(boss||abb||monk){
        path(ink,'M-6 -22L2 -18L-1 -15L6 -13L4 -10L-5 -15L-2 -18Z');
        path(cream,'M-3 -16L6 -13L2 -13Z')
      }
    }
    end()
  }
  // A kiln under each gauntlet. The inlay spreads from knuckles to elbow.
  // Fixed path strings share the rig's cache; sparks depend on pose time only.
  const ember=hero&&a.style==='exile'&&!a.part&&action!=='dead';
  const fire=ember?clamp(a.heatFlash||0):0,load=ember?clamp(a.heatCharge||0):0;
  const forge=ember&&(a.form||a.cast?.ult||a.cast?.solar);
  const heat=ember?Math.max(forge?1:0,clamp((a.heat||0)/100),load,fire):0;
  const titan=ox&&!!(a.form||a.cast?.ult)&&!a.part;
  const molten=heat>=1,hot=heat>=.4;
  const vein=molten?'#ffffcf':hot?'#ffda57':'#ff742e',iron=molten?'#ffa32f':hot?'#ff601d':'#b82832';
  function corona(X,Y,far){
    const q=far?(forge?.87:.24):1,burst=q*Math.max(fire,load,forge?.46:0),pulse=.92+.08*sin(16*t);
    begin(X,Y);
    c.globalAlpha*=clamp(.18+heat*.63+burst*.36)*pulse;
    const r=19+heat*18+21*burst;
    const glow=c.createRadialGradient(0,0,4,0,0,r);
    glow.addColorStop(0,'#ffce4e');glow.addColorStop(.42,'#ff7024c5');
    glow.addColorStop(.75,'#ff40184a');glow.addColorStop(1,'#ff381500');
    c.fillStyle=glow;c.fillRect(-r,-r,r*2,r*2);
    // Small tongues curl from the sides, keeping the central fist readable.
    if(hot||burst){
      for(const d of [-1,1]){
        const x=d*12,y=-5+sin(t*19+2*d)*2,h=(11+16*burst+5*sin(t*23+d))*heat;
        poly('#ff471c',[x-d*11,0,x-d*5,-11,x-5,y-h,x+2,y-h*.45,x+d*7,y-h*.8,x+d*4,y+4]);
        poly(vein,[x-d*7,0,x-3,y-h*.53,x+d*2,y-h*.17,x+d*3,y+3]);
      }
    }
    if(heat>.19)for(let i=0;i<2+heat*3+burst*3;i++){
      const u=(t*(1.25+.14*i)+.618*i+(far?.3:0))%1;
      const x=sin(i*2.32+t*3)*(16+u*15),y=-7-u*(21+24*heat+burst*18);
      const k=(.85+heat+burst)*sin(pi*u);
      poly(i%2?vein:'#ff9328',[x-k,y,x+k*.4,y-k*3,x+k,y,x,y+k*1.4])
    }
    if(!far&&action==='sunfist'){
      // Four rotating arcs close in on the back fist during the wind-up.
      if(load>.025&&p<.45)for(let i=0;i<4;i++){
        const radius=49-24*load+3*sin(t*14);
        begin(0,0,t*(4+load*2)+i*pi*.5,radius/30);c.globalAlpha*=clamp(load*3);
        path(i%2?'#ff6625':vein,'M29 -13Q34 3 22 20Q30 6 27 1Z');
        path('#fff1a0','M29 -15L32 -10L29 -6L28 -10Z');
        end()
      }
      if(p>.405&&p<.74){
        const k=clamp((p-.405)*15)*clamp((.74-p)*6);
        begin(0,0,-.125,.7*k,k);
        path('#ff3717aa','M14 -9L-24 -15L-14 -10L-93 -16L-47 -3L-79 -2L-38 6L-64 10L-8 11L10 8Z');
        path('#ffc63c','M12 -7L-59 -11L-26 -6L-50 -6L-19 0L-43 5L11 9Z');
        path('#fff8ba','M8 -6L-37 -8L-21 -4L-57 -4L-7 4Z');
        end()
      }
    }
    end()
  }
  function hand(X,Y,angle,far){
    const wear=hero?0:a.wear?.arm||0;
    const thrust=!far&&action==='sunfist'?clamp(1-Math.abs(p-.535)*6):0;
    const flare=forge?(.3+.21*Math.max(load,fire)+.08*drive):0;
    begin(X,Y,angle,(far?.91:1)*(ox?(titan?1.91:1.61):viper?.87:1)*(1+.11*heat+.18*thrust+flare));
    if(forge){
      // Three streams originate at the glove vents, in wrist space.
      for(let j=-1;j<=1;j++){
        const h=15+8*sin(33*t+4*j)+(fire+load)*14;
        begin(-10,j*8,.13*j);
        poly('#ff520d',[-1,-4,-h*.67,-5,-h*.55,-2,-h-7,2,-h*.47,2,-h*.6,5,0,3]);
        poly('#ffef69',[0,-2,-h*.6,-3,-h*.49,-1,-h*.85,2,1,1]);
        end()
      }
    }
    if(finishing&&!a.bossFinish&&viper&&(a.route==='ground'||a.route==='strike')){
      begin(4,0,0,clamp((p-.18)*6)*clamp((.95-p)*7),1);
      path('#116d6a','M4 -8L14 -14L44 -17L19 -7L50 -5L16 1L42 10L14 8L1 4Z',2);
      path('#a5ffe6','M8 -8L15 -13L41 -16L20 -11ZM16 -6L45 -5L13 -2ZM13 1L38 9L12 5Z');
      end()
    }
    if(wear<3&&grapple&&((p>.04&&p<.18)||(p>.63&&p<.89))){
      path(steel,'M0 -9L10 -16L21 -16L21 -11L14 -11L9 -5L18 -5L25 -9L27 -4L18 1L26 1L26 6L16 9L7 8Z',2);
      path(glint,'M2 -8L10 -15L20 -15L16 -13L11 -13L6 -7ZM17 -4L24 -8L25 -6Z');
    }
    if(wear===3){
      const open=monk||abb||raider||a.move==='grab'||grapple;
      path(deep,open?'M-12 -6L-4 -12L9 -15L13 -11L4 -7L18 -8L21 -4L10 -1L17 2L16 5L6 5L12 10L6 11L-5 8L-13 4Z':'M-13 -9L-4 -11L4 -14L13 -11L16 5L8 11L-10 9L-15 3Z',2.5);
      path(skin,'M-11 -6L2 -10L13 -6L9 3L3 0L-3 6L-9 3Z');
      path(light,'M-10 -6L1 -10L9 -7L-3 -6L-7 -1Z');
      path(cloth,'M-13 -8L-8 -9L-6 5L-11 7Z',1.4);
      path('#b71629','M-5 -7L8 -10L15 -5L6 -5L11 5L4 2L2 6L-2 -3L-8 -2Z');
      path('#ff7255','M0 -7L10 -9L6 -6ZM3 -3L8 1L4 0Z');
      end();return
    }
    if(abb||monk){
      if(action==='guard'||charging||action==='strike'&&p>.35&&p<.56){
        const m=sin(10*t)*2;
        poly(eye+'65',[-17,1,0,-16-m,16,-9,22+m,2,10,15+m,-8,14]);
        poly(eye+'aa',[-16,4,-3,-16,15,-6,19,2,6,12])
      }
      if(abb){
        path(black,'M-12 -7L-4 -7L1 -11L8 -12L6 -7L12 -8L19 -5L10 -3L20 1L12 1L18 6L4 8L-8 6Z',2.1);
        path(steel,'M-8 -7L0 -5L12 -6L7 0L14 4L-4 6L-2 0Z',1.3);
        path(glint,'M-7 -6L-1 -5L1 1ZM1 -3L11 -5L6 -2Z');
        path(trim,'M-4 -2L0 -6L5 -1L1 4Z',1.5)
      }else{
        path(black,'M-13 -6L-3 -10L6 -13L11 -10L11 -19L16 -14L16 5L9 10L3 9L-10 7Z',2.4);
        path(steel,'M-9 -6L5 -11L9 -8L6 1L12 5L3 8L-7 6Z');
        path(glint,'M-9 -4L5 -10L5 -6L-1 -5L2 0ZM12 -15L15 -12L15 2L11 5L10 0Z');
        path(fold,'M-3 -3L1 -7L7 -4L5 5L-1 4Z');
        path(eye,'M-1 -2L2 -5L5 -3L3 3Z');
        path(trim,'M-14 -10L-10 -11L-5 8L-10 10Z',1.5)
      }
    }else if(boss&&a.move==='grab'&&['windup','strike'].includes(action)){
      path(shade,'M-15 -9L-6 -14L6 -17L14 -17L20 -11L7 -12L0 -6L12 -9L23 -5L15 -3L20 3L7 2L3 4L12 10L18 8L14 15L5 15L-7 9L-15 8Z',2.6);
      path(steel,'M-12 -8L-5 -13L11 -16L5 -12L-1 -7L12 -8L17 -6L4 -4L-3 0L-1 6L6 12L-9 7Z');
      path(glint,'M-12 -7L-6 -13L8 -15L-5 -9L-7 -3ZM2 -7L11 -8L14 -6L4 -5Z');
      path(eye,'M-10 -2L-6 -6L0 -2L-6 4Z',1.4)
    }else if(ox){
      path(black,'M-18 -12L-8 -13L-4 -17L13 -16L19 -10L18 10L12 15L-5 14L-17 10Z',2.5);
      path(steel,'M-15 -11L-6 -11L-2 -15L12 -14L17 -9L16 6L5 10L-9 8Z');
      path(glint,'M-10 -11L-3 -14L11 -14L15 -10L5 -11L2 -8L-2 -11L-8 -9Z');
      path(shade,'M-8 -8L0 -5L3 4L11 9L3 11L-10 7Z');
      path(cloth,'M-18 -12L-12 -14L-7 10L-15 12Z',1.7);
      path(trim,'M-17 -11L-13 -13L-9 -1L-14 -6Z');
      path(black,'M6 -11L17 -9L17 9L6 10L3 0Z',1);
      path(cloth,'M4 -5L18 -4L18 -2L5 -3ZM6 2L17 2L17 4L6 4Z');
      path(glint,'M7 -10L15 -9L10 -7L8 -7ZM8 -2L16 -1L8 0ZM8 5L14 5L9 8Z');
      path(ink,'M-10 -6L-4 -10L2 -5L4 3L-3 7L-9 3Z');
      path(cloth,'M-8 -5L-4 -8L1 -4L2 2L-2 5L-7 1Z');
      path(trim,'M-6 -4L-4 -6L0 -3L-1 2L-4 0Z');
      if(titan){
        path('#ffa328','M-17 -10L-10 -12L-5 -15L12 -15L18 -10L5 -11L-3 -9L-11 -7ZM4 -6L17 -5L17 -2L5 -3ZM6 2L17 1L17 5L7 5ZM-9 -6L-4 -10L2 -6L4 3L-3 7L-9 3Z');
        path('#fff8ab','M-8 -5L-4 -8L0 -4L-4 -5L-7 1ZM6 -5L15 -5L12 -3ZM8 2L17 2L15 4Z')
      }
    }else if(viper){
      path('#42284e','M-15 -9L-5 -10L4 -13L13 -9L17 -2L13 7L5 11L-12 9Z',2.6);
      path('#a47bb2','M-13 -8L0 -10L-4 -6L-11 -5ZM-8 -3L-1 -5L-4 7Z');
      path(steel,'M-3 -9L5 -12L14 -9L16 -4L8 -2L17 1L13 7L3 7L-2 2Z',1.6);
      path(glint,'M-5 -10L6 -11L13 -8L7 -8L1 -6ZM7 -3L14 -6L13 -2ZM9 1L15 1L10 4Z');
      path(trim,'M-11 -8L-8 -10L-6 9L-10 9Z',1.4)
    }else if(raider){
      path(skin,'M-10 -7L2 -10L11 -8L16 -3L7 -5L13 -1L16 5L5 2L10 6L11 11L3 6L-5 7L-11 3Z',2.4);
      path(light,'M-8 -5L1 -9L9 -7L0 -6L-3 -2Z');
      path(cream,'M11 -8L18 -6L20 0L15 -4ZM12 -1L19 3L19 8L14 4ZM7 5L14 9L13 14L9 10Z',1.3)
    }else{
      path(shade,'M-16 -11L-7 -11L0 -15L11 -14L16 -7L16 7L8 13L-11 11L-17 6Z',2.8);
      path(steel,'M-13 -10L-7 -10L-2 -14L11 -13L14 -7L12 5L6 9L-8 7Z');
      path(glint,'M-6 -10L-1 -14L11 -13L14 -8L6 -11L0 -10L3 -6L-4 -7Z');
      path(shade,'M-6 -7L1 -6L3 4L8 7L-8 7Z');
      path(black,'M4 -8L14 -8L13 -6L7 -6L8 -2L16 -3L16 0L8 0L8 3L15 3L15 5L6 6Z');
      path(steel,'M-13 -11L-7 -12L-3 10L-10 12Z',1.6);
      path(glint,'M-12 -9L-9 -11L-6 2L-9 -2Z');
      path(glint,'M10 -5L14 -5L14 -3L11 -3ZM10 1L15 1L15 3L11 3Z');
      if(heat){
        begin(0,0);c.globalAlpha*=clamp(.36+heat);
        path('#842034','M-5 -9L1 -14L11 -13L15 -8L15 5L8 11L-3 10Z');
        path(iron,'M-6 -8L0 -14L11 -12L15 -8L7 -6L4 -8L-2 -6ZM7 -5L15 -6L15 -2L9 0ZM8 1L15 0L15 5L9 6ZM-4 6L2 3L4 7L13 7L7 11L-3 9Z');
        path(vein,'M-5 -9L0 -14L11 -12L14 -9L4 -11ZM6 -6L14 -6L15 -4L9 -3ZM8 1L15 0L15 2L10 4Z');
        if(hot){
          path('#ff691b','M-8 -7L-2 -5L1 -10L7 -2L4 6L-1 9L-6 5Z',1.2,'#751d24');
          path(vein,'M-6 -5L-1 -2L1 -8L5 0L0 6L-4 2L-1 2ZM-13 -9L-7 -12L-5 0L-8 -3L-11 6Z')
        }
        if(forge){
          path('#fff952','M-14 -10L-7 -11L-4 -8L-1 -14L11 -13L15 -8L16 5L8 10L2 7L-5 9L-9 11Z');
          path('#f86912','M-9 -7L-5 -5L0 -10L5 -8L7 -4L16 -4L16 -2L8 0L15 1L16 3L7 3L5 7L-5 6Z');
          path('#fffee3','M-9 -9L-4 -6L0 -11L10 -10L4 -8L1 -4L5 -1L1 3L0 8L-3 3L-7 1L-4 -3Z')
        }
        if(molten)path('#fffbe0','M-2 -6L1 -1L6 0L1 1L0 7L-2 1L-6 0L-2 -1Z');
        end()
      }
      if(big)path(cream,'M5 -12L12 -19L11 -11L21 -14L15 -6L23 -3L15 0L20 7L13 6Z',1.8)
    }
    if(wear){
      path('#71152b','M-7 3L5 -6L2 -2L14 -6L8 -1L10 5L3 2L0 6L-1 2Z',1.1);
      path('#ff5548','M-5 2L4 -4L-1 1L10 -4L4 1L6 4Z');
      if(wear===2)path(ink,'M-10 -9L-3 -4L-6 -1L-3 6L-7 4L-11 8L-10 -3Z')
    }
    end()
  }
  function arm(S,T,X,Y,far){
    const wear=hero?0:a.wear?.arm||0;
    const alternate=action==='flurry'&&a.flurryIndex%2;
    const jab=action==='strike'&&a.move==='jab';
    const reach=far?action==='punch'||hammer||alternate||jab:attacking&&!alternate&&!jab;
    let [u,v]=joint(S,T,X,Y,27,1);
    if(!far&&X<S+5){u=Math.min(u,S-18);v=Math.max(v,T+14)}
    if(Y<T-30){u=S+(X-S)*.42+(far?13:-13);v=(T+Y)*.5}
    if(raising&&!far&&Y<T-12){u=S+(X-S)*.75;v=(T+Y)*.5+18}
    if(finishing&&!ox&&!viper&&a.route==='air'&&!far){
      const elbow=sin(pi*clamp((p-.55)/.29));
      u+=(64-u)*elbow;v+=(-20-v)*elbow
    }
    if(ember&&action==='sunfist'&&!far){
      // Drop the elbow low to expose the hot bracer as the hand draws back.
      const cock=clamp((p-.16)/.15)*clamp((.44-p)/.07);
      u+=(S-7-u)*cock;v+=(T+26-v)*cock
    }
    if(charging&&!far&&Y>T-30){u=S-23;v=T+8}
    let w=(abb?.73:monk?.84:ox?1.4:viper?.75:big?1.19:raider?.72:1)*(far?.91:1);
    segment(S,T,u,v,w,()=>{
      path(skin,'M-11 -1L-7 -9L5 -10L12 -4L12 9L8 15L10 22L7 31L-8 33L-11 22L-10 13L-13 6Z',2.8);
      path(deep,'M4 -8L12 -3L11 9L6 14L9 21L6 30L-3 31L-2 22L-7 18L4 19L7 8L-2 13L4 5Z');
      path(light,'M-11 4L-7 -6L1 -8L6 -4L-2 -2L-8 6L-7 12ZM-8 14L-1 11L-6 18L-5 22L-9 20Z');
      if(wear>=2){
        path(deep,'M-10 -4L0 -9L9 -4L7 5L3 7L6 11L-2 20L-10 13L-6 6Z',1.6);
        path('#c32335','M-11 4L3 -6L-1 1L7 -1L2 7L6 10L-4 16L-3 8L-8 11Z');
        path('#ff7051','M-9 4L0 -2L-3 4ZM-2 9L3 6L-1 11Z')
      }
      if(hot){
        begin(0,0);c.globalAlpha*=clamp((heat-.32)*1.7);
        path('#912437','M-9 17L-2 14L-4 6L4 10L7 0L7 11L4 18L9 22L7 31L-7 31L-10 24L-1 19Z');
        path(iron,'M-10 22L-2 22L1 16L6 11L3 18L4 22L9 23L4 27L1 25L-4 31L-9 27Z');
        path(vein,'M-9 22L-1 24L1 20L4 22L7 17L6 24L2 23L-4 29L-3 26L-8 25Z');
        end()
      }
      if(wear<3)path(far?shade:cloth,'M-10 10L0 13L11 8L10 13L1 17L-10 14Z',1.4)
    });
    segment(u,v,X,Y,w,()=>{
      if(wear===3){
        path(deep,'M-10 -1L-3 -6L9 -3L11 7L7 28L-7 31L-10 13Z',2.4);
        path(skin,'M-9 1L6 -2L2 16L5 24L-7 26Z');
        path(light,'M-8 1L0 -1L-5 9L-6 17Z');
        path('#5e1126','M-9 12L7 2L4 8L10 7L4 18L0 24L-3 19L-6 20L-4 14Z');
        path('#d52635','M-7 12L4 5L2 10L7 9L0 18L-3 17L-1 12Z');
        path('#ff845d','M-7 11L3 6L0 10ZM0 14L5 10L2 14Z');
        path(big?steel:cloth,'M-9 21L-4 24L10 20L8 28L-7 30Z',1.6);
        return
      }
      if(monk||abb){
        path(shade,'M-10 -4L8 -3L13 13L8 29L-9 28L-12 9Z',2.2);
        path(steel,'M-8 -2L0 4L8 -1L9 8L-1 16L-8 9ZM-10 12L0 18L10 11L7 27L-7 25Z');
        path(glint,'M-8 -1L1 5L8 -1L8 4L0 10ZM-7 15L0 20L8 15L0 23Z');
        path(trim,'M-10 22L7 24L11 28L-8 29Z',1.4);
        if(wear)scoreBracer(wear);return
      }
      if(viper){
        path('#261931','M-9 -3L10 -1L12 12L8 30L-8 29L-12 10Z',2.4);
        path('#986aaaa','M-9 0L9 4L10 8L-10 3ZM-10 7L11 10L11 14L-10 10ZM-10 13L9 17L8 21L-9 17Z');
        path(trim,'M-9 18L9 22L8 26L-8 20Z');return
      }
      path('#56333a','M-9 -3L9 -1L11 17L8 29L-8 29L-11 13Z',2.5);
      path(cream,'M-8 4L8 0L9 5L-8 8ZM-10 8L10 10L10 13L-10 11Z');
      path(steel,'M-12 10L11 8L10 25L-9 25Z',2);
      path(shade,'M0 11L10 10L8 24L-4 23Z');
      path(glint,'M-10 11L8 9L-3 13L-6 20Z');
      if(heat){
        begin(0,0);c.globalAlpha*=clamp(.22+heat);
        path('#95212b','M-12 10L11 8L10 24L-9 25Z');
        path(iron,'M-11 10L10 9L8 13L-4 14L-9 21ZM-10 18L0 20L9 15L8 25L-8 24Z');
        path(vein,'M-10 10L6 9L-7 13L-3 16L-8 23ZM-9 18L1 19L9 15L7 19L3 20L5 24L0 21L-9 21Z');
        if(hot)path(iron,'M-9 0L5 2L-1 4L10 4L10 9L0 7L-7 10L-5 5Z');
        if(molten)path(vein,'M-9 1L-1 6L7 0L6 5L10 6L2 9L-3 8ZM-10 10L11 8L9 12L2 12L-2 16Z');
        end()
      }
      if(wear)scoreBracer(wear);
    });
    if(wear===3){
      begin(S,T,spine*.45,w);
      path(fold,'M-13 -7L-5 -13L8 -10L9 -4L3 -6L0 -1L-6 -5L-11 4L-16 0Z',1.8);
      path('#9d1126','M-12 -5L-6 -10L4 -6L-1 -4L-4 3L-7 -3L-14 3Z');
      path('#ff6651','M-11 -6L-5 -9L1 -7L-6 -6L-9 -1Z');
      if(boss)path(steel,'M-16 -7L-15 -15L-10 -12L-6 -17L1 -9L-8 -7L-12 -3Z',1.8);
      end()
    }else if(wear===2&&(!raider||!far)){
      // The missing front quadrant and broken crown expose the shoulder.
      begin(S,T,spine*.45,w);
      path(shade,'M-16 8L-19 -3L-12 -12L-1 -16L7 -10L4 -5L-5 -7L-1 -1L-10 2L-4 9Z',2.3);
      path(steel,'M-16 -2L-8 -12L-1 -14L3 -9L-8 -10L-12 -1L-10 6Z');
      path(glint,'M-13 -7L-3 -13L-1 -10L-8 -10Z');
      if(big)path(cream,'M-18 -7L-25 -14L-12 -11L-13 -18L-6 -11Z',1.8);
      path('#c82734','M-7 -5L1 -4L7 -8L2 -2L8 3L-1 2L-7 12L-5 0L-12 0Z',1.1);
      path('#ff7652','M-9 -1L-5 -4L3 -4L-3 -1L-6 6Z');
      end()
    }else if(boss){
      begin(S,T,spine*.45,far?.94:1.18);
      path(shade,'M-24 9L-20 -4L-27 -15L-11 -10L-4 -16L8 -11L17 2L4 15L-12 15Z',2.8);
      path(steel,'M-20 3L-13 -9L-4 -14L6 -10L13 0L-3 7L-12 8Z');
      path(glint,'M-17 0L-12 -8L-5 -13L7 -9L-3 -9L-7 -5Z');
      path(cream,'M-13 -5L-25 -16L-12 -11L-16 -23L-5 -12Z',2.1);
      path(black,'M-12 2L-4 -8L7 -1L0 10L-9 9Z',1.5);
      path(eye,'M-8 2L-4 -5L4 -1L-1 7Z');
      path(glint,'M-6 2L-4 -3L0 0L-4 4Z');
      path(steel,'M-23 7L-10 12L3 11L-13 17Z',1.2);
      end()
    }else if(ox){
      begin(S,T,spine*.53,far?.83:1);
      path(shade,'M-23 -1L-14 -13L-2 -18L10 -14L19 -1L11 12L-11 17L-21 9Z',2.9);
      path(steel,'M-21 -1L-13 -12L-2 -15L10 -12L15 -4L-3 4L-17 4Z');
      path(glint,'M-20 -1L-12 -11L-1 -14L10 -10L-2 -11L-13 -7Z');
      path(cloth,'M-21 1L-7 5L15 -4L17 0L-5 10L-20 6Z',1.6);
      path(trim,'M-20 2L-7 6L3 3L-6 8ZM6 2L15 -3L15 -1Z');
      path(ink,'M-14 -4L-8 -10L-1 -6L-4 1L-12 1Z');
      path(trim,'M-11 -4L-8 -7L-5 -5L-6 -2L-10 -2Z');
      end()
    }else if(abb||monk){
      begin(S,T,spine*.45,far?.7:.94);
      path(shade,'M-21 -13L-11 -10L-3 -14L9 -6L10 4L-9 13L-23 8L-15 3Z',2.7);
      path(steel,'M-18 -10L-12 -8L-3 -12L7 -5L-9 4L-19 6L-11 0Z');
      path(glint,'M-15 -8L-11 -7L-3 -11L5 -5L-4 -6L-7 0Z');
      path(eye,'M-13 3L-6 -4L0 1L-7 7Z',1.6);
      end()
    }else if(big||raider&&!far){
      begin(S,T,spine*.45,raider?.76:1.1);
      path(shade,'M-19 2L-12 -11L-2 -15L12 -9L16 4L3 11L-12 12Z',2.7);
      path(steel,'M-17 2L-11 -9L-1 -14L10 -8L12 0L-6 6Z');
      path(glint,'M-15 1L-10 -9L-1 -13L9 -7L-3 -9Z');
      path(black,'M-8 0L0 -7L6 0L-3 7Z',1.5);
      path(eye,'M-5 0L-1 -4L3 0L-2 4Z');
      if(big)path(cream,'M-17 -2L-25 -12L-11 -8L-15 -21L-4 -12Z',2);
      end()
    }
    if(rank39&&!far&&wear<2){
      // Double-chevron enamel badge on the near pauldron.
      begin(S,T,spine*.45,raider?.88:1);
      path(shade,'M-19 -6L-8 -10L1 -6L-1 7L-10 14L-18 8Z',2);
      path(trim,'M-17 -5L-9 -2L-1 -6L-2 -2L-9 3L-16 0ZM-16 2L-9 6L-3 2L-4 6L-10 11L-15 7Z');
      path(glint,'M-17 -5L-9 -2L-9 0L-16 -3ZM-16 2L-9 6L-10 8L-16 4Z');
      end()
    }
    if(wear===1){
      begin(S,T,spine*.45,w);
      path(ink,'M-17 3L-1 -10L-7 -2L8 -8L1 1L-2 0L-6 6Z');
      path(glint,'M-16 3L-7 -1L-11 3ZM-5 1L5 -5L0 0Z');
      path('#bd2236','M-15 3L-3 -3L-8 4L1 3L-9 10L-8 7Z');
      end()
    }
    let angle=abb?-.65:monk?-.2:raider?.7:big?.26:-.44;
    if(reach){
      const extension=clamp(p/.30)*clamp((1-p)/.25);
      let target=raising&&!far?-1.1:Math.atan2(Y-T,Math.max(8,X-S))*.78;
      if(action==='hook')target=-.25;
      angle+=(target-angle)*extension;
    }
    if(heat)corona(X,Y,far);
    hand(X,Y,angle,far)
  }
  function scoreBracer(wear){
    path(ink,'M-11 19L6 9L2 15L10 12L0 21L1 17Z');
    path(cream,'M-7 19L2 14L-1 18ZM0 21L7 16L4 20Z');
    if(wear===2){
      path(deep,'M-7 3L-1 6L-3 12L6 10L-1 18L4 21L-1 26L-6 18L-4 16L-10 14L-4 10Z',1.5);
      path('#d82235','M-8 14L3 10L-3 17L1 23L-4 20L-5 15Z');
      path('#ff7253','M-8 14L0 12L-4 15Z')
    }
  }
  c.save();c.scale(size,size);c.lineJoin='round';c.lineCap='round';
  let fall=0;
  if(a.part){
    if(a.part==='head'){
      path('#9a0a26','M-11 6L12 6L9 22L4 17L0 28L-4 18L-11 21Z',1.8);
      if(uniform)crest35(c,a.role35,time,a.phase,true);
      else skull(0,0)
    }else if(a.part==='hand'){
      path('#860c20','M-1 -7L-25 -8L-20 -3L-31 0L-19 4L-23 8L0 9Z',2);
      path('#ffe5ab','M-12 -3L-27 -1L-23 2L-12 2Z');hand(0,0,-.23,false)
    }else{
      path('#8e0a21','M-7 -4L-10 -22L-6 -19L-2 -29L2 -21L8 -25L6 0Z',1.8);
      path(deep,'M-9 -13L9 -12L7 -1L16 6L15 11L-11 9Z',2.5);
      path(steel,'M-10 -13L9 -12L10 -6L-10 -7ZM3 2L14 4L15 8L-2 8Z',1.6)
    }
    c.restore();return
  }
  if(a.art37&&action==='victim'){
    c.translate(0,-46+18*Math.abs(Math.sin(a.spin37)));c.rotate(a.spin37);c.translate(0,46);
    fall=Math.abs(Math.sin(a.spin37))
  }else if(a.art37&&finishing){
    fall=0
  }else if(a.bossFinish&&(finishing||action==='victim')){
    fall=bossTurn(c,a,x,y,p)
  }else if(prone){
    const air=a.route==='air',lift=sin(pi*clamp(p/.68));
    const roll=air?sin(p/.68*pi*2)*.16:.03*sin(4*pi*p);
    const center=22+(air?11:2)*lift+6*sin(pi*clamp((p-.5)/.18));
    fall=1;c.translate(0,-center);c.rotate(-pi/2+roll);c.translate(0,47)
  }else if(finishing&&viper&&a.route==='air'){
    // The flip tightens around the hips before the heel unfolds.
    const u=clamp((p-.16)/.455),angle=pi*2*u*u*(3-2*u);
    c.translate(x,y);c.rotate(angle);c.translate(-x,-y)
  }else if(action==='tumble'&&a.held&&a.gripMove){
    // Feet clear the floor as the grappler rolls the opponent across the shoulders.
    const rise=clamp((p-.15)/.30),snap=clamp((p-.45)/.24);
    const k=rise*rise*(3-2*rise),l=snap*snap,slow=a.gripMove==='toss';
    const stop=a.gripMove==='clinch'?-1.56:a.gripMove==='hurl'?-1.12:0;
    const angle=(slow?.48:-1.54)*k*(1-l)+stop*l;
    const center=slow?45:47+(a.gripMove==='hurl'?-3:-24)*l;
    fall=Math.abs(sin(angle));
    c.translate(0,-center);c.rotate(angle);c.translate(0,47)
  }else if(action==='tumble'&&a.thrown){
    // One forward roll between the handoff and impact.
    c.translate(0,-44+21*p*p);c.rotate(-1.12-(2*pi+.44)*p);c.translate(0,47);
    fall=1
  }else if(action==='tumble'){
    const k=1-Math.pow(1-p,2), a=-k*1.56-.32*sin(p*pi);
    fall=k;
    c.translate(0,-47+24*k);c.rotate(a);c.translate(0,47)
  }else if(action==='dead'){
    const drop=clamp(p/.38);
    const fallCurve=drop*drop*(2-drop*drop);
    const post=Math.max(0,p-.38);
    const bounce=post>0?Math.exp(-post*9.5)*Math.abs(sin(post*13.5))*.19:0;
    const roll=Math.min(1,fallCurve)-bounce*.42;
    const lift=sin(drop*pi)*5+bounce*28;
    const rock=post>0&&post<.28?sin(post*24)*Math.exp(-post*11)*.09:0;
    fall=clamp(roll,0,1);
    c.translate(fall*36+post*8,-22*fall-lift);
    c.rotate(-1.56*roll+rock);
  }else if(action==='down'){
    let k=clamp((1-p)/.38);k=k*k*(3-2*k);
    fall=k;
    c.translate(k*47,-23*k-3*sin(k*pi));c.rotate(-1.56*k);
  }
  const sx=x+sin(spine)*38, sy=y-cos(spine)*38, headX=sx+(ox?7:5)+sin(spine)*15, headY=sy-cos(spine)*(ox?19:15);
  const gate36=(a.role35==='tide'||a.role35==='stag')&&!a.wallPose&&
   ['idle','walk','windup','strike','guard','recover','stagger'].includes(action);
  if(gate36){
    const aura=a.role35==='tide'?tideAura36:stagAura36;
    aura(c,t,p,action,a.move,a.phase===2,headX,headY);
  }
  const span=abb?9:monk?11:ox?20:viper?10:13;
  if(rank39&&!(a.cut40&&a.wear?.body>=3)){
    const worn=a.wear?.body||0;
    const foldIn=1-.31*fall-(a.held ? .16 : 0)-(worn>=3 ? .15 : 0);
    begin(sx,sy,spine*.72+(action==='walk'?.06*sin(t*8):0),foldIn,1-.35*fall);
    // Straps keep even the floating insignia tethered to the shoulder.
    poly(shade,[-4,-4,-28,-10,-43,0,-26,9,-5,5],2.1);
    poly(trim,[-16,-2,-30,-6,-37,0,-28,-2,-24,4]);
    rank39[1](poly,t,worn>=2);
    end()
  }else if(uniform){
    begin(sx,sy,spine*.6);mantle35(c,a.role35,time,a.phase);end()
  }else if(hero||boss||abb||monk||rush)tails(sx-9,sy-5);
  leg(rx,ry,true);
  arm(sx+span-1,sy+1,fx,fy,true);
  leg(lx,ly,false);
  chest();
  if(uniform){
    begin(headX,headY,tilt,abb?1.13:1,abb?1.13:1);
    crest35(c,a.role35,time,a.phase,(a.wear?.head||0)>0||a.hp<a.max*.35);end()
  }else skull(headX,headY);
  if(rank39&&(a.wear?.head||0)<3){
    begin(headX,headY,tilt,big&&!uniform?1.16:1);
    rank39[0](poly,t,(a.wear?.head||0)>0);
    end()
  }
  if(a.cut40&&action==='victim'){
    begin(sx,sy,spine);
    path('#4a0916','M-16 -1L-9 -10L7 -5L17 -10L11 -1L18 5L4 4L-13 17L-9 5Z',1.4);
    path('#e23828','M-12 9L-3 -1L13 -7L3 1L9 2L-5 6L-17 20Z');
    if(a.cut40>1){
      path('#870d21','M-10 -8L7 -5L11 10L15 28L7 16L4 8L-1 22L-4 11L-7 24Z',1.2);
      path('#ff6742','M-4 -6L9 0L4 3L-7 -2Z')
    }
    end()
  }
  if((a.cut40||a.bossFinish)&&action==='victim'&&p>=.24){
    // A split through the enamel spreads on the second impact.
    begin(headX,headY,tilt,boss?1.16:1);
    path('#5e0717','M-11 -16L-5 -8L-8 -7L-4 -1L-13 -8L-9 -10Z',.8);
    if(p>=.52){
      path('#c71628','M-4 -3L4 -6L1 -2L9 4L-2 0L0 -3L-4 0Z',.87);
      path('#8f0e1f','M-8 4L5 7L11 3L7 11L4 9L5 21L1 15L-3 10L-4 17Z',.9)
    }
    end()
  }
  if(betweenArms)betweenArms();
  arm(sx-span,sy+1,nx,ny,false);
  if(gate36&&action==='strike'){
    const hit=a.role35==='tide'?tideHit36:stagHit36;
    hit(c,t,p,a.action?.label==='UNDERTOW PASS'?'undertow':a.move,a.phase===2,headX,headY,nx,ny,fx,fy)
  }
  c.restore()
}
})();
