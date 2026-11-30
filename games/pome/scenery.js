import {isIceAt,floorHeight,trapPose} from './terrain.js';
const styles={
 meadow:['#655137','#96784d','#b49462','#658840','#b8cc59'],
 valley:['#6b5845','#947951','#ad9160','#729342','#d1cc6b'],
 woodland:['#574734','#866348','#a88453','#557837','#b5bf5e'],
 highland:['#795343','#ac7853','#d9a974','#ba884b','#efd18d'],
 snow:['#44576b','#63798a','#8ba1af','#a7d7e1','#f2f2d9'],
 gust:['#5e5241','#88765b','#ae9467','#758548','#c2bf72'],
 dusk:['#674d46','#946b53','#bd9061','#8b8c47','#dfba67'],
 village:['#424557','#646679','#85848c','#827366','#d8be80'],
 roof:['#3b414f','#57647b','#758da2','#57778a','#b4c1b4'],
 timber:['#503c36','#856247','#a48356','#8c7548','#d6b777'],
 clock:['#3b454b','#5c655f','#85877a','#837a58','#d7b97d'],
 mill:['#434e50','#63746e','#92a299','#8f8861','#dfc788'],
 home:['#4e474b','#706863','#9a8c75','#ac956a','#f3d28b']
};
const textures=new Map();
function material(c){
 const key=c.theme,colors=c.art==='cavern'
   ?(key==='snow'?['#344c58','#496470','#75919a','#8ebac1','#d4e7df']:['#3b403b','#565c50','#757866','#87906a','#bdbe8d'])
   :styles[key]||styles.meadow;
 const masonry=c.art==='fortress'||c.art==='cavern'||key==='roof'||key==='village';
 const id=key+c.art;
 if(!textures.has(id)){
   const tile=document.createElement('canvas');tile.width=64;tile.height=40;
   const g=tile.getContext('2d');g.fillStyle=colors[0];g.fillRect(0,0,64,40);
   if(c.art==='cavern'){
     g.fillStyle=colors[1];g.fillRect(0,0,64,40);
     for(let row=0;row<4;row++)for(let j=-1;j<4;j++){
       const x=j*23+(row%2)*9,y=row*11;
       g.fillStyle=colors[0];g.fillRect(x,y,17,1);g.fillRect(x+16,y+1,4,1);g.fillRect(x+19,y+2,2,4);
       g.fillStyle=colors[2];g.fillRect(x+3,y+2,10,1);g.fillRect(x+2,y+3,4,1);
     }
   }else if(masonry){
     for(let row=0;row<4;row++)for(let i=-1;i<3;i++){
       const x=i*32+(row%2)*16,y=row*10;
       g.fillStyle=colors[1];g.fillRect(x+1,y+1,30,8);
       g.fillStyle=colors[2];g.fillRect(x+2,y+1,24,1);g.fillRect(x+2,y+2,1,4);
     }
   }else{
     g.fillStyle=colors[1];g.fillRect(0,0,64,40);
     for(let i=0;i<85;i++){
       const x=(i*17+i*i*7)%64,y=(i*31+Math.floor(i/4)*7)%40;
       g.fillStyle=colors[i%3];g.fillRect(x,y,i%5+2,i%2+1);
     }
   }
   textures.set(id,{tile,colors});
 }
 return textures.get(id);
}
export function bank(g,c,s,lo,hi,h){
 const a=Math.max(lo,s.x),b=Math.min(hi,s.end);if(a>=b)return;
 const l=Math.round(floorHeight(s,a)),r=Math.round(floorHeight(s,b));
 const {tile,colors}=material(c);
 g.fillStyle=g.createPattern(tile,'repeat');
 g.beginPath();g.moveTo(a,l);g.lineTo(b,r);g.lineTo(b,h);g.lineTo(a,h);g.closePath();g.fill();
 for(let x=Math.floor(a/4)*4;x<b;x+=4){
   const y=Math.round(floorHeight(s,x)),left=Math.max(a,x),w=Math.min(b,x+4)-left;
   g.fillStyle=colors[3];g.fillRect(left,y,w,6+(x%3===0?2:0));
   g.fillStyle=colors[4];g.fillRect(left,y,w,2);
 }
 // Clip each blue glaze to the same strip limits used by ground traction.
 for(const [start,end] of c.ice||[]){
   const from=Math.max(a,start),to=Math.min(b,end);
   for(let left=from;left<to;){
     const column=Math.floor(left/4),right=Math.min(to,(column+1)*4);
     const y=Math.round(floorHeight(s,left)),w=right-left;
     g.fillStyle='#37729c';g.fillRect(left,y,w,12);
     g.fillStyle='#65c7df';g.fillRect(left,y,w,9);
     g.fillStyle='#d9ffff';g.fillRect(left,y,w,2);
     const facet=column%8;
     if(facet<4){g.fillStyle='#b0edf5';g.fillRect(left,y+7-facet,w,2)}
     left=right;
   }
 }
 if(c.art==='fortress'||c.art==='cavern'||c.art==='village'||c.art==='dusk'){
   for(let x=Math.ceil((a+12)/185)*185;x<b-8;x+=185){
     const y=Math.round(floorHeight(s,x));
     g.fillStyle='#433e37';g.fillRect(x,y-22,3,22);g.fillRect(x-3,y-28,9,9);
     g.fillStyle='#b38455';g.fillRect(x-4,y-29,11,2);
     g.fillStyle='#f4cf87';g.fillRect(x-1,y-26,5,6);g.fillStyle='#fff0af';g.fillRect(x,y-25,2,4);
   }
 }else{
   for(let x=Math.ceil(a/18)*18;x<b-4;x+=18){
     if(isIceAt(c,s,x))continue;
     const y=Math.round(floorHeight(s,x));
     g.fillStyle=colors[3];g.fillRect(x,y-4,2,4);g.fillRect(x+2,y-6,2,3);
     if(c.world===2||c.world===4){g.fillStyle=x%4?'#f8d889':'#fff0bb';g.fillRect(x+1,y-7,4,2)}
   }
 }
}
export function deck(g,s){
 const x=Math.round(s.x),y=Math.round(s.y),w=Math.round(s.end-s.x);
 const rect=(color,a,b,c,d)=>{g.fillStyle=color;g.fillRect(x+a,y+b,c,d)};
 if(s.kind==='spring'){
   const mid=Math.floor(w/2);
   rect('#49643f',mid-3,5,6,9);
   for(const side of [-1,1]){
     for(let i=0;i<4;i++)rect(i%2?'#9fbc67':'#729253',mid+side*(7+i*3)-2,9-i,5,3);
   }
   rect('#75526b',2,0,w-4,7);rect('#c28191',5,1,w-10,5);
   for(let i=0;i<w-3;i+=8){rect('#f4b6aa',i,0,6,4);rect('#fbe0b3',i+1,-1,4,2)}
   rect('#f1bd57',mid-6,0,12,3);rect('#fff1ad',mid-3,-2,6,3);
 }else if(s.kind==='ferry'||s.kind==='lantern'){
   rect('#493d38',0,0,w,7);rect('#e8bd79',1,0,w-2,2);
   rect('#896446',4,4,w-8,5);rect('#725039',9,8,w-18,3);
   for(let i=4;i<w-4;i+=11)rect('#ae8156',i,2,7,2);
   for(const tip of [3,w-6]){
     rect('#765a41',tip,-9,3,10);
     if(s.kind==='lantern'){
       rect('#50483d',tip-2,-18,7,9);rect('#f6cb74',tip-1,-17,5,6);rect('#fff1ab',tip,-16,2,4);
     }
   }
 }else if(s.kind==='bridge'){
   rect('#514238',0,1,w,6);
   for(let i=0;i<w;i+=7){rect(i%3?'#ac895b':'#c8a371',i,0,Math.min(6,w-i),3)}
   for(const i of [2,w-5])rect('#73583e',i,-13,3,21);
   for(let i=0;i<w;i+=4){const sag=Math.sin(Math.PI*i/w)*5|0;rect('#cfb27a',i,-12+sag,4,2)}
 }else if(s.kind==='lift'){
   rect('#433b36',0,0,w,9);rect('#d9b66d',1,0,w-2,3);rect('#84684c',3,4,w-6,4);
   for(const i of [6,w-9]){rect('#827453',i,-230,1,230);rect('#d0ba83',i,3,2,2)}
   rect('#564a39',w/2-7,8,14,4);
 }else if(s.kind==='roof'){
   rect('#3e4b59',0,0,w,9);rect('#aac5bc',0,0,w,2);
   for(let i=0;i<w-3;i+=9)rect('#7295a1',i+1,2,7,5);
   rect('#8b7361',5,9,w-10,3);
 }else if(s.kind==='bough'||s.kind==='snowbough'){
   rect('#574735',0,1,w,7);rect('#94724c',4,3,w-9,5);rect('#6f563a',12,8,w-32,3);
   rect(s.kind==='snowbough'?'#f3f4da':'#b5ba63',0,0,w,3);
   for(let i=8;i<w-8;i+=18)rect(s.kind==='snowbough'?'#bfdbde':'#819546',i,2,6,3);
 }else if(s.kind==='stone'){
   rect('#414b45',3,2,w-6,8);rect('#5e685c',1,1,w-2,6);rect('#a9ae92',0,0,w,2);
   for(let i=3;i<w-4;i+=11){rect('#87917c',i,2,7,2);rect('#4e584d',i+5,5,2,3)}
   rect('#717a65',6,7,w-15,3);rect('#51594d',13,10,w-31,2);
 }else{
   rect('#554c41',0,0,w,10);rect(s.kind==='stone'?'#b7b9ad':'#d0aa71',0,0,w,3);
   rect(s.kind==='stone'?'#82867d':'#95744d',3,4,w-6,5);
 }
}
// The lip is part of the ceiling. The falling body and ground cue use the same
// pose as the collision check so the clear window starts precisely on impact.
function fallingDebris(g,h,q){
 const ice=h.kind==='icicle',r=h.radius,x=h.x;
 const rect=(color,px,py,w,height)=>{g.fillStyle=color;g.fillRect(Math.round(px),Math.round(py),w,height)};
 const dark=ice?'#557d8a':'#534f43',mid=ice?'#96cbd3':'#928774',light=ice?'#ecffff':'#c4b396';
 // An irregular notch shows where the next piece breaks free.
 rect(dark,x-r-9,0,2*r+18,8);rect(mid,x-r-5,6,2*r+10,5);
 rect(dark,x-r-4,10,7,6);rect(dark,x+r-4,8,7,7);
 rect(ice?'#7fa8ae':'#736c5c',x-r+2,10,r*2-4,4);
 rect(light,x-r-5,7,8,2);rect(light,x+r-3,6,7,2);
 if(q.stage==='rest')return;
 if(q.stage==='impact'){
   const t=q.progress;
   for(let i=0;i<7;i++){
     const side=i%2?1:-1,travel=(10+i*3)*t;
     const rise=(9+(i%3)*4)*4*t*(1-t);
     rect(i%3===0?light:i%3===1?mid:dark,x+side*travel,h.impactY-rise-2,Math.max(1,4-Math.floor(3*t)),ice?3:2);
   }
   return;
 }
 const warning=q.stage==='warning',strength=warning?q.progress:1;
 if(h.impactY!==null){
   const w=Math.round(r*(.55+.67*strength));
   g.save();g.globalAlpha=.35+.5*strength;
   rect('#3e3934',x-w,h.impactY-2,w*2,2);rect('#594d43',x-w+4,h.impactY-3,w*2-8,1);
   rect(ice?'#c3ebf0':'#e5bf88',x-w-3,h.impactY-2,2,1);
   rect(ice?'#c3ebf0':'#e5bf88',x+w+1,h.impactY-2,2,1);g.restore();
 }
 const shake=warning?Math.round(Math.sin(q.progress*34)*strength*2):0;
 const cx=x+shake,top=Math.round(q.y)-r;
 const size=warning?Math.min(1,.25+q.progress*3.5):1;
 if(ice){
   for(let row=0;row<r*2;row+=2){
     const width=Math.max(1,r-row/2);
     rect(mid,cx-width,top+row*size,width*2,2);
     rect(dark,cx+width-2,top+row*size,2,2);rect(light,cx-width+1,top+row*size,Math.min(width,3),2);
   }
 }else{
   const cy=top+r*size;
   for(let row=-r;row<r;row+=2){
     const width=Math.max(2,Math.round(Math.sqrt(Math.max(0,r*r-(row+1)**2))));
     rect(dark,cx-width,cy+row*size,2*width,2);
     if(width>3)rect(mid,cx-width+2,cy+row*size,2*width-5,2);
   }
   rect(light,cx-r+4,cy-3,5,2);rect(light,cx-r+7,cy-5,4,2);
   rect(dark,cx+1,cy,4,2);rect(dark,cx+4,cy+2,2,3);
 }
 if(warning){
   for(let i=0;i<3;i++){
     const drift=(q.progress*1.6+i/3)%1;
     rect(i===0?light:mid,x+(i-1)*(r+2),top+r*2+drift*drift*24,2,2);
   }
 }
}
export function machine(g,h,time){
 const q=trapPose(h,time),x=Math.round(q.x),y=Math.round(q.y),r=h.radius;
 if(q.stage){fallingDebris(g,h,q);return}
 g.fillStyle='#534b41';g.fillRect(h.x-4,0,8,5);
 if(h.kind==='pendulum'){
   g.strokeStyle='#c1a974';g.lineWidth=2;g.beginPath();g.moveTo(h.x,h.y-h.travel);g.lineTo(x,y);g.stroke();
 }else{g.fillStyle='#776d5c';g.fillRect(x-1,0,2,Math.max(0,y-r))}
 g.save();g.translate(x,y);
 if(h.kind==='gear'||h.kind==='fan'){
   g.rotate(time*(h.kind==='fan'?2.4:1.15));const n=h.kind==='fan'?4:8;
   for(let i=0;i<n;i++){g.fillStyle=h.kind==='fan'?'#cbab77':'#a79974';g.fillRect(-3,-r-2,6,r);g.fillStyle='#e4c68a';g.fillRect(-2,-r-2,3,r-4);g.rotate(Math.PI*2/n)}
   g.fillStyle='#584d40';g.fillRect(-4,-4,8,8);g.fillStyle='#f0d29a';g.fillRect(-2,-2,4,4);
 }else{
   g.fillStyle='#50463c';g.fillRect(-r,-r+3,2*r,2*r-6);g.fillRect(-r+3,-r,2*r-6,2*r);
   g.fillStyle=h.kind==='log'?'#a37a49':'#9f9884';g.fillRect(-r+2,-r+3,2*r-4,2*r-7);
   g.fillStyle=h.kind==='log'?'#d3ab6c':'#c4bca3';g.fillRect(-r+3,-r+4,r,3);g.fillRect(-r+4,-4,2,7);
 }
 g.restore();
}
export function blowingLeaves(g,a,b,speed,t){
 for(let i=0;i<(b-a)/19;i++){
   const length=b-a,progress=((i*93.4+t*speed*1.7)%length+length)%length;
   const x=Math.round(a+progress),y=Math.round(52+(i*43)%128+Math.sin(t*2+i)*8);
   g.fillStyle=i%2?'#ecbc73':'#bf8750';g.fillRect(x,y,5,2);g.fillRect(x+3,y-1,3,1);
 }
}
export function house(g,x,y){
 const r=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 r('#5e4737',-38,-49,76,49);r('#e0bb8a',-35,-49,70,47);
 r('#7f513c',18,-77,9,22);
 for(let i=0;i<13;i++){r('#304d65',-46+i*3,-50-i*2.5,92-i*6,4);r(i%2?'#5288a3':'#6593aa',-45+i*3,-51-i*2.5,90-i*6,2)}
 r('#77573e',-9,-35,21,35);r('#f8cf88',-6,-31,15,30);
 for(const a of [-29,18]){r('#6f5b49',a,-33,13,16);r('#ffde92',a+2,-31,9,12);r('#907456',a+6,-31,1,12)}
 r('#b69f83',-12,-2,28,3);
}

// These rear supports are scenery. Only the lit top of each platform is walkable.
export function stageSupport(g,s,surfaces,h){
 if(['lift','bridge','ferry','lantern'].includes(s.kind))return;
 const mid=Math.round((s.x+s.end)/2),y=Math.round(s.y),ground=surfaces.find(b=>b.kind==='ground'&&mid>=b.x&&mid<b.end);
 if(s.kind==='spring'){
   const bank=ground||surfaces.find(b=>b.kind==='ground'&&b.end<=mid&&mid-b.end<100);
   if(!bank)return;
   const root=Math.min(mid,bank.end-3),base=Math.round(floorHeight(bank,root))+1;
   for(let i=0;i<=16;i++){
     const t=i/16,x=Math.round(root+(mid-root)*t),yy=Math.round(base+(y+5-base)*t-7*Math.sin(t*Math.PI));
     g.fillStyle='#496743';g.fillRect(x-2,yy,6,5);g.fillStyle='#86a35e';g.fillRect(x-2,yy,4,2);
     if(i===5||i===10){g.fillStyle='#799d59';g.fillRect(x-8,yy-3,8,4)}
   }
   return;
 }
 if(!ground){
   if(s.kind!=='crumble')return;
   const left=surfaces.find(b=>b.kind==='ground'&&b.end<=s.x&&b.end>=s.x-145);
   const right=surfaces.find(b=>b.kind==='ground'&&b.x>=s.end&&b.x<=s.end+145);
   for(const [b,edge,tip] of [[left,left?.end,s.x+3],[right,right?.x,s.end-3]]){
     if(!b)continue;
     const anchor=floorHeight(b,edge)-5;
     g.strokeStyle='#786546';g.lineWidth=2;g.beginPath();g.moveTo(edge,anchor);
     g.quadraticCurveTo((edge+tip)/2,Math.max(y,anchor)+9,tip,y+4);g.stroke();
     g.fillStyle='#695443';g.fillRect(tip-2,y+2,4,4);
   }
   return;
 }
 const base=Math.min(h,Math.ceil(floorHeight(ground,mid))),length=base-y;
 if(length<9)return;
 if(s.kind==='flower'){
   g.fillStyle='#426c49';g.fillRect(mid-3,y+3,6,length);
   g.fillStyle='#8bac69';g.fillRect(mid-2,y+4,2,length-3);
   for(const side of [-1,1]){
     const root=y+length*(side<0?.66:.82);
     for(let i=0;i<12;i++){
       g.fillStyle=side<0?'#518353':'#72975a';
       g.fillRect(mid+side*i*2,Math.round(root-i),3,Math.max(1,7-Math.abs(i-5)));
     }
   }
 }else if(s.kind==='stone'||s.kind==='ledge'||s.kind==='bough'||s.kind==='snowbough'){
   const stone=s.kind==='stone',half=(s.end-s.x)/2;
   for(let z=3;z<=length+3;z+=3){
     const neck=Math.max(4,Math.round(half*.55*Math.max(0,1-z/14)+5));
     const lean=Math.round(Math.sin(z*.09)*2),width=neck*2+(z>length-7?5:0);
     g.fillStyle=stone?'#51594e':'#63513c';g.fillRect(mid-neck+lean,y+z,width,3);
     g.fillStyle=stone?'#828a76':'#89714f';g.fillRect(mid-neck+lean+2,y+z,Math.max(2,neck-1),3);
     if(z%4===0){g.fillStyle=stone?'#a0a68c':'#a28a61';g.fillRect(mid-neck+lean+2,y+z,4,1)}
   }
 }else{
   const spread=Math.min(23,Math.floor((s.end-s.x)/4));
   const color='#695b48',light='#9b8462';
   for(const dx of [-spread,spread]){
     const x=mid+dx;
     g.fillStyle=color;g.fillRect(x-2,y+5,5,length+3);
     g.fillStyle=light;g.fillRect(x-1,y+7,1,length);
     for(let i=0;i<8&&i<length-5;i++){g.fillStyle=color;g.fillRect(x+Math.sign(dx)*i,y+13-i,3,3)}
   }
 }
}
export function crumblingPlanks(g,s,deadline,time){
 const fallen=deadline?time-deadline:-1;
 if(fallen>.30)return;
 const age=Math.max(0,fallen);
 const shake=deadline&&fallen<0?Math.round(Math.sin(time*44)*(fallen>-.28?2:1)):0;
 const w=s.end-s.x;
 for(let i=0;i<w;i+=8){
   const width=Math.min(w-i,7),x=Math.round(s.x+i);
   const y=Math.round(s.y+shake+(age?age*age*450+age*(i%5)*12:0));
   g.fillStyle='#513e37';g.fillRect(x,y+1,width,7);
   g.fillStyle=i%3?'#b67954':'#c88c5c';g.fillRect(x,y,width,4);
   g.fillStyle='#f1c382';g.fillRect(x+1,y,Math.max(1,width-2),1);
   if(i%3===0){g.fillStyle='#67473a';g.fillRect(x+2,y+2,2,2);g.fillRect(x+3,y+4,2,2)}
 }
}
