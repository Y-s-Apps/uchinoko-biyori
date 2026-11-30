import {floorHeight} from './terrain.js';
// Patrols are specified per course. Each run owns its enemies and their defeat state.
export function spawnEnemies(course){
 return course.enemies.map(spec=>({...spec,x:spec.right,floorY:spec.y,facing:-1,defeated:false}));
}
const radius=9,height=14;
export function encounter(p,oldY,dt,events){
 for(const e of p.enemies){
   if(e.defeated)continue;
   const previousTop=e.y-height;
   e.x+=e.facing*e.speed*dt;
   if(e.x<=e.left){e.x=e.left;e.facing=1}
   if(e.x>=e.right){e.x=e.right;e.facing=-1}
   if(e.kind==='nut'){
     const ground=p.surfaces.find(s=>s.kind==='ground'&&s.x<=e.x&&s.end>=e.x);
     if(ground)e.y=floorHeight(ground,e.x);
   }
   if(e.kind==='hopper'){
     const air=Math.max(0,(p.time%2.1-1.38)/.72);
     e.y=e.floorY-96*air*(1-air);
   }
   const top=e.y-height;
   if(p.recovery>0||Math.abs(p.x-e.x)>=radius+10||p.y<top||p.y-30>=e.y)continue;
   if(oldY<=previousTop+1&&p.y>=oldY){
     e.defeated=true;p.y=top;p.vy=-198;p.grounded=false;p.support=-1;p.coyote=0;p.hold=0;
     events.push('stomp');
   }else{
     p.x=e.retryX;
     const bank=p.surfaces.find(s=>s.kind==='ground'&&s.x<=e.retryX&&s.end>=e.retryX);
     p.y=bank?floorHeight(bank,e.retryX):e.y;p.support=p.surfaces.indexOf(bank);p.vx=0;p.vy=0;p.land=1;p.grounded=true;
     p.buffer=0;p.coyote=0;p.recovery=.55;p.wind=false;
     events.push('bump');
   }
 }
}
const sprite=[
 '          ll        ',
 '       llggl        ',
 '      lgggl         ',
 '        ss          ',
 '     ssssssss       ',
 '   ssooaaaoooss     ',
 '  sooaaoooaaooos    ',
 ' sooooaaooaaaooos   ',
 ' sssbbbbbbbbbbsss   ',
 '  sbbrhrrrrrbbss    ',
 '  sbrhhrrrrrsbbs    ',
 '  sbrrhrrrrrwsss    ',
 '   sbrrrrrrrssss    ',
 '    sbbrrrbbss      ',
 '     ssssssss       '
];
const palette={l:'#3a613f',g:'#a6bd53',s:'#513a35',o:'#995b3a',a:'#d1a060',b:'#985438',r:'#c97945',h:'#efad6b',w:'#fff2c7'};
let tile;
function beetleTile(){
 if(tile)return tile;
 tile=document.createElement('canvas');tile.width=20;tile.height=sprite.length;
 const brush=tile.getContext('2d');
 sprite.forEach((row,y)=>[...row].forEach((c,x)=>{if(palette[c]){brush.fillStyle=palette[c];brush.fillRect(x,y,1,1)}}));
 return tile;
}
export function drawEnemy(g,e,t){
 if(e.defeated)return;
 if(e.kind==='hopper'){
   const phase=t%2.1,crouch=phase>1.15&&phase<1.38?2:0;
   g.fillStyle='#51473960';g.fillRect(Math.round(e.x)-8,e.floorY-1,16,2);
   g.save();g.translate(Math.round(e.x),Math.round(e.y));g.scale(e.facing,1);
   const r=(color,x,y,w,h)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
   r('#55483a',-9,-12+crouch,18,9-crouch);r('#cb9361',-7,-13+crouch,14,9-crouch);
   r('#847a43',-4,-18+crouch,3,6);r('#b1b44f',-8,-18+crouch,5,3);
   r('#f4cf83',2,-10+crouch,5,4);r('#302e29',5,-10+crouch,2,2);
   r('#66503d',-8,-4,5,4);r('#66503d',3,-4,5,4);g.restore();return;
 }
 if(e.kind==='nut'){
   g.save();g.translate(Math.round(e.x),Math.round(e.y-8));g.rotate(t*e.facing*e.speed/8);
   g.fillStyle='#583d35';g.fillRect(-7,-6,14,12);g.fillRect(-5,-8,10,16);
   g.fillStyle='#cf9455';g.fillRect(-5,-6,10,12);g.fillStyle='#f6c67e';g.fillRect(-2,-5,2,8);
   g.fillStyle='#87603c';g.fillRect(-7,-5,14,4);g.restore();return;
 }
 const step=Math.sin(t*9+e.left)>0?1:-1;
 g.save();g.translate(Math.round(e.x),e.y);g.scale(e.facing,1);
 g.fillStyle='#413d3b66';g.fillRect(-9,0,18,2);
 g.fillStyle='#543e32';g.fillRect(-6+step,-3,3,3);g.fillRect(2-step,-3,3,3);
 g.drawImage(beetleTile(),-10,-17+(step>0?1:0));g.restore();
}
