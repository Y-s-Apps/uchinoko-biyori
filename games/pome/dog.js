// Each painted part is a pixel tile. Articulating the tiles keeps the outline crisp at every speed.
const ink = '#533d3b', dark = '#94613f', ochre = '#cb8f56', gold = '#e8af6f';
const tan = '#f4c88b', cream = '#ffe0aa', light = '#ffedc5', white = '#fff4d8';
const blueInk = '#233e78', blue = '#205dc3', sky = '#428ff5', ice = '#86c9ff';

function tile(layers) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 52;
  const brush = canvas.getContext('2d');
  for (const [color, shape] of layers) {
    brush.fillStyle = color;
    const points = shape.trim().split(/\s+/).map(pair => pair.split(',').map(Number));
    const top = Math.min(...points.map(p => p[1]));
    const bottom = Math.max(...points.map(p => p[1]));
    for (let y = top; y < bottom; y++) {
      const crossings = [];
      const mid = y + 0.5;
      for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
        const a = points[i], b = points[j];
        if ((a[1] > mid) !== (b[1] > mid)) {
          crossings.push(a[0] + (mid - a[1]) * (b[0] - a[0]) / (b[1] - a[1]));
        }
      }
      crossings.sort((a,b) => a-b);
      for (let i=1; i<crossings.length; i+=2) {
        const x = Math.ceil(crossings[i-1] - 0.5);
        brush.fillRect(x,y,Math.ceil(crossings[i] - 0.5)-x,1);
      }
    }
  }
  return canvas;
}

const tail = tile([
  [ink, '9,32 5,31 5,29 2,30 3,26 1,27 1,21 3,16 2,15 6,11 6,9 11,8 14,6 18,7 19,6 23,9 24,13 22,18 19,20 14,21 16,24 15,28 11,31'],
  [ochre,'9,31 2,26 3,19 6,14 8,10 14,8 18,8 22,11 23,14 20,18 14,20 13,22 15,25 12,29'],
  [tan, '3,25 3,20 7,14 7,11 13,9 18,8 22,11 22,15 19,18 14,18 10,21 9,26 7,24 7,28'],
  [light,'3,23 4,18 8,13 8,11 14,8 18,9 21,11 22,14 19,16 16,16 18,14 17,12 13,12 10,15 7,17 8,14'],
  [white,'8,12 13,8 17,8 20,10 16,10 12,11 9,14'],
  [cream,'5,20 8,17 12,14 16,13 17,14 13,16 10,19 9,23 7,25 8,20'],
  [gold,'11,27 9,24 11,20 14,17 17,17 13,21 13,24']
]);
const body = tile([
  [ink,'6,30 8,25 13,23 16,20 23,18 30,19 35,17 40,18 44,23 45,29 42,34 42,36 38,36 37,39 33,38 31,40 29,38 27,39 24,37 19,38 15,36 12,37 8,34 7,35'],
  [ochre,'7,30 10,26 16,22 23,20 32,20 37,18 41,20 43,25 43,30 40,35 37,35 34,37 31,37 30,38 26,36 25,37 20,36 16,36 14,34 11,35 9,32 8,33'],
  [tan,'8,29 14,23 20,21 25,19 32,21 37,19 42,23 43,29 41,33 38,33 35,36 33,35 30,36 27,35 26,36 23,33 21,35 17,33 13,34 13,32 9,32'],
  [cream,'10,27 15,23 21,20 26,20 29,21 34,21 39,20 41,24 37,29 34,29 32,31 31,29 28,31 26,29 22,31 20,29 16,31 17,28 13,29 14,26'],
  [light,'13,25 17,22 22,20 27,21 30,22 34,21 32,24 28,24 25,26 25,24 20,25 18,27 19,24'],
  [gold,'10,31 14,29 13,32 16,31 17,30 16,33 13,34 10,33'],
  [light,'27,33 29,31 32,31 35,28 34,32 31,34 31,33 28,35']
]);
const face = tile([
  [ink,'31,8 30,3 32,2 36,4 39,8 42,7 45,3 48,1 50,1 51,6 51,12 53,15 54,19 58,21 59,23 56,26 54,26 52,29 48,30 47,32 44,32 41,35 39,34 35,36 36,33 32,33 33,30 30,30 31,27 28,27 30,23 27,23 29,19 27,19 30,15 29,14 31,12'],
  [gold,'32,11 31,4 33,3 37,6 39,9 43,8 47,3 49,2 50,7 50,12 52,16 53,20 57,21 58,23 55,25 52,26 51,29 47,29 44,32 42,31 40,34 39,33 36,34 37,31 33,32 34,29 31,29 32,25 30,26 32,22 29,22 31,18 29,18 32,14'],
  [tan,'32,12 32,5 36,7 38,11 44,9 48,4 49,4 49,13 52,17 53,21 56,22 55,24 51,26 50,28 47,28 45,30 42,31 42,30 39,32 37,32 38,29 34,30 36,27 32,28 34,23 31,24 33,20 30,21 33,16 31,17'],
  ['#d99178','33,5 36,7 38,11 34,12 33,10'],
  [dark,'34,7 37,10 35,11 34,10'],
  ['#dd9980','45,10 47,6 49,4 49,12 47,13'],
  [dark,'47,10 49,7 49,11 48,12'],
  [cream,'31,17 36,12 40,10 43,11 46,9 47,11 49,12 51,15 52,19 51,21 48,22 47,26 43,29 43,27 39,31 40,28 36,29 37,26 34,26 37,22 33,23 35,19 32,21 34,17'],
  [light,'36,14 39,12 42,12 45,11 46,12 44,14 42,14 39,16 39,15 35,18'],
  [light,'35,21 38,19 40,18 39,21 37,24 37,22 34,24'],
  [light,'40,25 43,21 46,21 44,24 44,26 41,28 42,25'],
  [ochre,'44,17 45,15 48,14 50,16 49,18 46,19'],
  [light,'44,16 46,14 49,14 50,15 47,15 45,17'],
  ['#392e30','45,17 47,16 49,16 50,18 49,20 47,21 45,20'],
  ['#211e25','46,17 49,17 49,19 47,20 46,19'],
  ['#fff7de','46,17 48,17 48,18 46,18'],
  [cream,'47,22 49,20 52,19 55,20 57,22 55,24 52,24 50,26 47,26 45,24'],
  [white,'48,22 50,21 52,20 55,21 55,23 51,23 49,24 47,24'],
  [ink,'48,25 51,25 53,24 55,24 53,26 51,27 48,26'],
  ['#e39388','50,26 52,26 51,27 50,27'],
  ['#322e32','54,20 57,20 59,21 59,23 56,24 54,22'],
  ['#807473','55,20 57,20 57,21 55,21']
]);
const kerchief = tile([
  [blueInk,'30,23 33,24 36,27 41,29 47,29 44,33 42,38 39,36 36,32 32,30 29,27'],
  [blue,'30,24 33,25 36,28 41,30 45,30 43,33 42,36 40,35 37,31 33,29 30,27'],
  [sky,'31,24 35,27 39,29 44,30 42,31 38,30 34,29 31,27'],
  [ice,'32,25 34,26 37,28 34,27'],
  ['#204a9e','40,32 44,31 42,34 42,36']
]);
const scarves = [
  tile([[blueInk,'32,25 28,24 24,25 21,28 26,27 23,30 27,30 32,27'],[blue,'31,25 27,25 23,27 27,26 25,29 28,28 31,27'],[sky,'27,25 30,25 28,26 25,27']]),
  tile([[blueInk,'32,24 27,23 23,24 18,23 20,26 25,27 22,29 27,28 32,27'],[blue,'31,25 27,24 23,25 19,24 22,26 27,26 24,28 28,27 31,26'],[sky,'21,24 24,25 27,24 28,25 24,26']]),
  tile([[blueInk,'32,24 28,23 25,20 19,20 17,18 17,21 20,24 24,25 21,26 25,28 32,27'],[blue,'31,25 27,24 25,21 20,21 18,20 20,23 26,25 23,26 26,27 31,26'],[sky,'19,21 22,22 25,21 26,23 22,23']])
];

const tau = 2 * Math.PI;
const clamp = v => Math.min(1,Math.max(0,v));
const mix = (a,b,t) => a+(b-a)*t;
function smooth(t) {
  t=clamp(t);
  return t*t*(3-2*t);
}

// Phase is advanced by actual ground displacement divided by this distance.
export function strideLength(speed) {
  return 22+32*smooth((Math.abs(speed)-35)/142);
}

const legs = [
  {front:false, far:true,  root:17, rest:17, walk:.50, run:.10},
  {front:true,  far:true,  root:38, rest:40, walk:.75, run:.59},
  {front:false, far:false, root:13, rest:12, walk:.00, run:.00},
  {front:true,  far:false, root:35, rest:35, walk:.25, run:.48}
];

function pawPosition(leg, s) {
  const {front,far,rest} = leg;
  const ground=46-(far ? 1 : 0);
  if (!s.grounded) {
    if (s.wind) {
      const sway=Math.sin(s.time*3+(front?1.3:0)+(far?.8:0));
      return {x:rest+(front?2:-2)+sway, y:ground-2+sway, curl:.24};
    }
    const rise=clamp(-s.verticalVelocity/230), fall=clamp(s.verticalVelocity/175);
    const offset=front ? -2-3*rise+9*fall : 4-13*rise-4*fall;
    const lift=front ? 8+rise-7*fall : 7-4*rise-3*fall;
    return {x:rest+offset+(far?1:0),y:ground-lift+(far?1:0),curl:.68-.60*fall};
  }
  if (s.skidding) return {x:rest+(front?4:-3),y:ground,curl:.12};
  if (s.speed<2) return {x:rest,y:ground,curl:0};

  const g=s.gallop;
  const p=(1+s.phase-mix(leg.walk,leg.run,g))%1;
  const contact=mix(.64,.27,g);
  const span=s.stride*contact;
  // During support the sole travels exactly opposite the body over the ground.
  const bias=front ? 1+2*g : -1-1.5*g;
  if (p<contact) return {x:rest+bias+span/2-s.stride*p,y:ground,curl:0};
  // Match the rearward velocity at toe-off and at the next touch-down.
  const t=(p-contact)/(1-contact);
  const pass=Math.sin(Math.PI*t)**2;
  const travel=span*(smooth(t)-.5)-s.stride*(1-contact)*t*(1-t)*(1-2*t);
  return {x:rest+bias+travel,y:ground-pass*mix(front?4:5,front?8:9,g),curl:pass};
}

// Paint one tapered pixel silhouette around the bones. Combining the spans first
// avoids seams between joints and keeps the paws connected at every phase.
function paintChain(ctx,color,nodes) {
  const left=new Int8Array(56).fill(100), right=new Int8Array(56).fill(-100);
  let top=55,bottom=0;
  for (let i=1;i<nodes.length;i++) {
    const a=nodes[i-1],b=nodes[i];
    const steps=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));
    for(let j=0;j<=steps;j++){
      const f=j/steps, x=mix(a[0],b[0],f), y=mix(a[1],b[1],f), r=mix(a[2],b[2],f);
      const first=Math.max(0,Math.ceil(y-r-.5)), last=Math.min(55,Math.floor(y+r-.5));
      top=Math.min(top,first);bottom=Math.max(bottom,last);
      for(let row=first;row<=last;row++){
        const dy=row+.5-y, half=Math.sqrt(Math.max(0,r*r-dy*dy));
        left[row]=Math.min(left[row],Math.ceil(x-half-.5));
        right[row]=Math.max(right[row],Math.floor(x+half-.5));
      }
    }
  }
  ctx.fillStyle=color;
  for(let row=top;row<=bottom;row++) if(right[row]>=left[row]) ctx.fillRect(left[row],row,right[row]-left[row]+1,1);
}

function drawLeg(ctx,leg,paw,bodyY,crouch) {
  const {front,far,root}=leg;
  const sole=Math.round(paw.y), toes=paw.x;
  const rootY=(front?28:27)+bodyY+(front?crouch:0);
  // Forearms fold rearward at the elbow. The rear stifle folds forward while
  // the hock sits behind the paw; its short metatarsal points back to the toes.
  const jointX=toes-(front?1.4:3.3)-paw.curl*(front?-1:2.7);
  const jointY=sole-(front?3.3:6.0)-paw.curl*(front?1.5:0);
  const dx=jointX-root, dy=jointY-rootY, d=Math.max(1,Math.hypot(dx,dy));
  const length=front?8.4:8.0;
  const fold=Math.sqrt(Math.max(1,length*length-d*d/4))*(front?-1:1);
  const kneeX=root+dx/2+dy/d*fold, kneeY=rootY+dy/2-dx/d*fold;
  const joints=[
    [root,rootY,front?3.9:5],
    [kneeX,kneeY,front?2.6:3.4],
    [jointX,jointY,front?1.7:1.9],
    [toes-0.5,sole-2,2],
    [toes+2.5,sole-1.65,1.65]
  ];
  paintChain(ctx,far?dark:ink,joints);
  const inner=joints.map(([x,y,r])=>[x,y-.15,r-.75]);
  paintChain(ctx,far?ochre:gold,inner);
  paintChain(ctx,far?tan:cream,[[root-.5,rootY,2.5],[kneeX-.5,kneeY-.6,1.35]]);
  ctx.fillStyle=far?tan:light;
  ctx.fillRect(Math.round(toes),sole-3,3,1);
}

export function drawDog(ctx,x,y,{time=0,phase,velocity=0,verticalVelocity=0,grounded=true,wind=false,skidding=false,land=0,facing=1}={}) {
  const speed=Math.abs(velocity), gallop=smooth((speed-86)/68), stride=strideLength(speed);
  const cycle=phase ?? time*speed/stride;
  const p=cycle-Math.floor(cycle);
  const s={time,phase:p,speed,verticalVelocity,grounded,wind,skidding,gallop,stride};
  const moving=grounded && !skidding && speed>=2;
  const crouch=grounded ? Math.max(skidding?2:0,Math.round(3*clamp(land))) : 0;
  const walkBob=.7*Math.cos(2*tau*(p-.1));
  const runBob=2.1*Math.cos(2*tau*(p-.11))-.5*Math.cos(tau*(p-.42));
  const bodyY=Math.round(crouch*.55+(moving ? mix(walkBob,runBob,gallop) : 0));
  const extension=moving ? gallop*Math.cos(tau*(p-.42)) : 0;
  const headX=Math.round(1.6*extension);
  const headY=bodyY+crouch+(moving?Math.round(gallop*Math.cos(tau*(p-.55))):0);
  const tailY=bodyY+Math.round(moving ? Math.cos(tau*p)*(1+gallop) : Math.sin(time*3));
  ctx.save();
  ctx.translate(Math.round(x),Math.round(y));
  ctx.scale(facing<0?-1:1,1);
  ctx.translate(-29,-46);
  ctx.imageSmoothingEnabled=false;
  for (const leg of legs) drawLeg(ctx,leg,pawPosition(leg,s),bodyY,crouch);
  ctx.drawImage(tail,-Math.round(extension),tailY);
  ctx.drawImage(body,0,bodyY);
  ctx.drawImage(face,headX,headY);
  const scarf=wind?2:(speed>100 ? (Math.sin(tau*p)>.5 ? 2 : 1) : 0);
  ctx.drawImage(scarves[scarf],headX,headY);
  ctx.drawImage(kerchief,headX,headY);
  ctx.restore();
}
