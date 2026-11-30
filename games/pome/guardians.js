// Each keeper defends a stretch of its own fortress. Distances are in game pixels.
// Each keyframe gives cycle fraction, horizontal displacement and height above the floor.
// The final resting interval is a readable opportunity to land on the keeper.
const keepers=[
 {name:'年輪イノシシ',shape:'boar',color:'#ad7849',trim:'#e7c384',hits:2,period:3.1,hint:'突進を越えて背中へ',
  path:[[0,0,0],[.22,7,0],[.39,-53,0],[.53,-53,0],[.82,0,0]]},
 {name:'風車ガ',shape:'moth',color:'#78a385',trim:'#f2da8a',hits:2,period:3.4,hint:'舞い降りたら背中へ',
  path:[[0,0,0],[.25,0,35],[.37,-13,40],[.55,-33,8],[.62,-36,0],[.81,0,0]]},
 {name:'振り子フクロウ',shape:'owl',color:'#817498',trim:'#efbd65',hits:3,period:3.2,hint:'振り子の折り返しを狙おう',
  path:[[0,0,0],[.22,0,0],[.37,13,28],[.52,-15,4],[.66,-43,22],[.79,-33,4],[.94,0,0]]},
 {name:'ゼンマイ大カブト',shape:'beetle',color:'#637d70',trim:'#ebbc69',hits:3,period:2.9,opening:.54,pulses:1,hint:'衝撃波を跳んで金色の背へ',
  path:[[0,0,0],[.24,0,0],[.36,-15,26],[.43,-20,0],[.69,-20,0],[.88,0,0]]},
 {name:'岩甲アルマジロ',shape:'shell',color:'#94816b',trim:'#e9ae76',hits:3,period:3.4,opening:.57,hint:'落石を甲羅に誘って離れよう',
  path:[[0,0,0],[.19,6,0],[.38,-61,0],[.53,-4,0],[.63,0,0]]},
 {name:'氷晶ノウサギ',shape:'hare',color:'#83aec2',trim:'#dff2e9',hits:3,period:3,opening:.61,hint:'二度着地したら金色の背へ',
  path:[[0,0,0],[.15,0,0],[.26,-16,21],[.36,-29,0],[.51,-44,49],[.64,-56,0],[.78,-56,0],[.95,0,0]]},
 {name:'木枯らしトビ',shape:'kite',color:'#a08062',trim:'#e4bc78',hits:4,period:3.3,opening:.58,hint:'羽の下を走り、金色の背へ',
  path:[[0,0,0],[.23,9,55],[.4,0,51],[.56,-64,5],[.72,-56,0],[.94,0,0]]},
 {name:'夕星の大ジカ',shape:'stag',color:'#9a675a',trim:'#ffcf76',hits:4,period:3.1,opening:.59,pulses:2,hint:'角が光ったら波を跳んで背中へ',
  path:[[0,0,0],[.23,9,0],[.36,-20,26],[.43,-44,0],[.66,-44,0],[.91,0,0]],
  finalPath:[[0,0,0],[.17,4,0],[.29,-35,19],[.36,-53,0],[.47,-28,34],[.58,0,0],[.87,0,0]]}
];
export function arena(world,entry,floor){
 const spec=keepers[world-1];
 return {opening:0,...spec,entry,floor,gate:entry+225+(spec.hits-1)*94};
}
export function newKeeper(a){
 return a?{active:false,startedAt:0,hp:a.hits,time:0,x:a.entry+134,y:a.floor,retreat:0,origin:0,defeatedAt:0,rockCycle:-1,rockX:null}:null;
}
export function keeperIntroVisible(p){
 const k=p.keeper;
 return !!k&&k.active&&k.hp>0&&p.time-k.startedAt<3;
}
function anchor(a,hp){return a.entry+134+(a.hits-hp)*94}
function placeKeeper(a,k,phase,home){
 const path=k.hp<=2&&a.finalPath?a.finalPath:a.path;
 let prev=path[0];
 for(let i=1;i<path.length;i++){
   const next=path[i];
   if(phase<=next[0]){
     const t=(phase-prev[0])/(next[0]-prev[0]),ease=t*t*(3-2*t);
     k.x=home+prev[1]+(next[1]-prev[1])*ease;
     k.y=a.floor-prev[2]-(next[2]-prev[2])*ease;
     return;
   }
   prev=next;
 }
 k.x=home+prev[1];k.y=a.floor-prev[2];
}
// Collision and painting sample the same attack, including its harmless warning.
export function keeperAttack(a,k,index=0){
 const t=k.time%a.period,home=anchor(a,k.hp);
 if(a.shape==='shell'){
   const age=t-a.period*.38,x=k.rockX??home-77;
   if(age<-.65||age>.48)return null;
   return {kind:'rock',x,y:a.floor-108+Math.max(0,age)**2*450,r:8,warning:age<0};
 }
 if(a.shape==='kite'){
   const age=t-a.period*.34;
   if(age<0||age>1.05)return null;
   return {kind:'feather',x:home-12-age*136,y:a.floor-49+3*Math.sin(age*5),r:5};
 }
 if(!a.pulses||index>=a.pulses||(index===1&&k.hp>2))return null;
 const late=a.finalPath&&k.hp<=2;
 const emission=late?(index===1?.58:.36):.43;
 const age=t-a.period*emission;
 if(age<0||age>1.1)return null;
 return {kind:'wave',x:home-(late?(index?0:53):a.shape==='beetle'?20:44)-age*112,y:a.floor-4,r:5};
}
function hitKeeper(p,events){
 const k=p.keeper;
 k.hp--;k.origin=k.x;k.retreat=.58;k.time=0;k.rockCycle=-1;k.rockX=null;
 if(!k.hp)k.defeatedAt=p.time;
 events.push(k.hp?'keeperHit':'keeperClear');
}
export function keeperStep(p,oldY,events,dt){
 const a=p.course.arena,k=p.keeper;
 if(!k||!k.hp||p.x<a.entry-2)return false;
 if(!k.active){
   k.active=true;k.startedAt=p.time;
   p.checkpoint={x:a.entry,y:a.floor,support:p.course.surfaces.findIndex(s=>s.kind==='ground'&&s.x<=a.entry&&s.end>a.entry)};
 }
 p.x=Math.min(p.x,a.gate-15);
 const previousY=k.y,home=anchor(a,k.hp);
 if(k.retreat>0){
   k.retreat=Math.max(0,k.retreat-dt);
   const t=1-k.retreat/.58;
   k.x=k.origin+(home-k.origin)*t;k.y=a.floor-17*Math.sin(t*Math.PI);
   return false;
 }
 k.time+=dt;
 const phase=(k.time%a.period)/a.period;
 placeKeeper(a,k,phase,home);
 if(a.shape==='shell'){
   const cycle=Math.floor(k.time/a.period);
   if(k.rockCycle!==cycle&&phase>=.38-.65/a.period){
     k.rockCycle=cycle;
     k.rockX=p.x>a.entry+36?Math.min(p.x,a.gate-20):home-77;
   }
   const stone=keeperAttack(a,k);
   if(stone&&!stone.warning&&Math.abs(stone.x-k.x)<26&&stone.y+stone.r>=k.y-32){
     hitKeeper(p,events);return false;
   }
 }
 if(p.recovery>0)return false;
 const top=k.y-35;
 if(Math.abs(p.x-k.x)<31&&p.y>=top&&p.y-28<k.y){
   if(oldY<=previousY-35+1&&p.y>=oldY){
     if(phase<a.opening){
       p.y=top;p.vy=-184;p.vx=p.x<k.x?-95:95;p.grounded=false;p.support=-1;p.coyote=0;p.hold=0;
       events.push('armor');return false;
     }
     hitKeeper(p,events);
     p.y=top;p.vy=-221;p.grounded=false;p.support=-1;p.coyote=0;p.hold=0;
     return false;
   }
   return true;
 }
 for(let i=0;i<(a.pulses||1);i++){
   const shot=keeperAttack(a,k,i);
   if(!shot||shot.warning||shot.x<a.entry+24||p.x<a.entry+32)continue;
   if(Math.abs(p.x-shot.x)<shot.r+7&&p.y>=shot.y-shot.r&&p.y-29<=shot.y+shot.r)return true;
 }
 return false;
}

// Pixel silhouettes, two sprite rows per band from the crown to the feet.
const bodyRows={
 boar:[11,15,18,20,21,22,22,21,20,17,14,9],
 moth:[4,6,6,8,8,7,7,6,5,4,3,2],
 owl:[11,15,15,14,13,13,14,13,12,10,8,5],
 beetle:[8,13,17,20,22,23,23,22,19,16,11,8],
 shell:[8,13,17,20,22,23,23,21,19,15,11,8],
 hare:[5,8,10,11,13,15,17,18,18,16,14,10],
 kite:[6,8,10,11,12,13,12,11,9,7,5,3],
 stag:[8,13,16,17,18,18,17,15,9,6,4,3]
};
export function drawKeeper(g,p){
 const a=p.course.arena,k=p.keeper;
 if(!k)return;
 // Raise the barred arch after the last hit. The blue-roofed sign stands beyond it.
 const y=a.floor,x=a.gate;
 const opened=k.hp?0:Math.min(1,(p.time-k.defeatedAt)/.48);
 g.fillStyle='#504337';g.fillRect(x-14,y-69,7,69);g.fillRect(x+22,y-69,7,69);
 g.fillStyle='#b68c58';g.fillRect(x-13,y-67,2,66);g.fillRect(x+23,y-67,2,66);
 g.fillStyle='#513f34';g.fillRect(x-18,y-74,50,9);
 g.fillStyle='#dfb977';g.fillRect(x-17,y-73,48,3);
 const bars=Math.round(62*(1-opened))+3;
 for(let i=0;i<5;i++){
   g.fillStyle='#635c50';g.fillRect(x-7+i*6,y-65,4,bars);
   g.fillStyle='#b1a181';g.fillRect(x-7+i*6,y-65,1,bars);
 }
 g.fillStyle='#92714a';g.fillRect(x-8,y-68+bars,33,3);
 if(!k.hp){
   const t=p.time-k.defeatedAt;
   if(t<.7)for(let i=0;i<9;i++){
     const angle=i*2.4;
     g.fillStyle=i%2?'#edbc60':'#fff2b8';
     g.fillRect(Math.round(k.x+Math.cos(angle)*(6+t*43)),Math.round(k.y-19+Math.sin(angle)*(6+t*39)-t*19),3,3);
   }
   return;
 }
 const phase=k.time%a.period/a.period,warn=k.active&&!k.retreat&&phase<.29;
 const cx=Math.round(k.x),base=Math.round(k.y);
 g.fillStyle='#383b385c';g.fillRect(cx-21,a.floor-2,43,3);
 // Offset the meter from the stomp target and draw the dog over it on a crossing.
 if(k.active&&!keeperIntroVisible(p)){
   const left=cx+13,top=base-59;
   g.fillStyle='#26353a';g.fillRect(left,top,8*a.hits+2,6);
   for(let i=0;i<a.hits;i++){
     g.fillStyle=i<k.hp?'#efb958':'#65625c';g.fillRect(left+2+8*i,top+1,6,4);
     if(i<k.hp){g.fillStyle='#ffebaa';g.fillRect(left+2+8*i,top+1,6,1)}
   }
 }
 const r=(color,x,y,w,h)=>{g.fillStyle=color;g.fillRect(cx+Math.round(x*1.2),base+Math.round(y*1.2),Math.ceil(w*1.2),Math.ceil(h*1.2))};
 const ink='#393940',light=a.trim,coat=a.color;
 // Broken-up silhouettes distinguish ears, antlers, wings, shell and clockwork horn.
 const leg=Math.round(Math.sin(k.time*13)*2);
 const winged=['moth','kite','owl'].includes(a.shape);
 const stance=winged?5:a.shape==='hare'?11:15;
 r(ink,-stance,-8,5,6+leg);r(ink,stance-4,-8,5,6-leg);
 r('#c8ac88',-stance-2,-3+leg,6,2);r('#c8ac88',stance-5,-3-leg,6,2);
 const rows=bodyRows[a.shape];
 for(let i=0;i<rows.length;i++){
   const w=rows[i],y=-28+2*i;
   r(ink,-w,y,w*2,2);r(coat,-w+2,y,w*2-5,2);
   if(i<6)r(light,-w+4,y,Math.max(2,11-i),1);
   if(i>6&&w>=7)r('#574e46',w-8,y,5,2);
 }
 r(ink,-22,-18,winged?20:13,12);r(coat,-22,-17,winged?19:12,9);
 r(light,-20,-10,10,2);r(ink,-24,-16,4,3);
 switch(a.shape){
   case 'boar':
     r('#967044',4,-24,3,14);r('#84613e',10,-23,2,10);r(coat,-24,-17,11,10);r('#eadbb4',-24,-18,3,6);r(ink,13,-26,4,7);r(light,17,-27,4,3);break;
   case 'kite':
     for(let i=0;i<6;i++){
       const flap=Math.round(Math.sin(k.time*6)*i);
       r(i%2?light:coat,3+i*5,-23-i*2+flap,9,5);r(coat,-7-i*4,-22-i+flap,7,4);
     }
     r('#e4b165',-27,-19,7,4);r('#fff0c6',-21,-24,7,3);break;
   case 'moth':
     for(const dir of [-1,1])for(let i=0;i<4;i++){const wingY=-20-i*2+Math.round(Math.sin(k.time*8)*3);r(i%2?light:coat,dir*(7+5*i)-4,wingY,10,15-i*2)}
     r(light,-23,-17,6,4);r(ink,3,-19,5,6);r(light,4,-18,2,2);break;
   case 'owl':
     r(coat,-18,-30,5,9);r(coat,10,-30,5,9);r(light,-18,-22,11,9);r(light,-4,-22,10,8);r('#a56c3e',-9,-16,6,5);break;
   case 'beetle':
     r(ink,-25,-28,5,16);r('#bd9c65',-24,-28,3,12);r(ink,-30,-31,5,8);r(light,-29,-31,2,6);r(light,-24,-17,8,3);
     r('#42605b',-1,-25,15,4);r('#91a89b',3,-24,9,2);
     r('#7d694a',-1,-17,6,9);r(light,-1,-17,2,6);
     r('#c39155',7,-21,10,13);r(light,5,-18,14,7);r(light,10,-22,4,15);r(ink,9,-17,6,5);r('#ae956c',11,-16,2,2);break;
   case 'shell':
     for(let i=0;i<3;i++){r(ink,-1+5*i,-24,2,15);r(light,1+5*i,-23,2,11)}
     r(coat,18,-14,8,5);r(light,24,-12,5,3);r(ink,-16,-11,3,2);break;
   case 'hare':
     r(coat,1,-42,5,18);r(coat,10,-39,6,14);r(light,2,-39,2,10);r(light,19,-19,7,6);break;
   case 'stag':
     r(coat,-21,-26,7,17);r(coat,-14,-8,4,9);r(coat,11,-9,4,10);
     for(const dir of [-1,1]){r(light,dir*8,-39,3,15);r(light,dir*13,-40,3,9);r(light,Math.min(dir*8,dir*13),-33,7,3)}
     break;
 }
 r('#4b4145',-18,-22,9,6);r('#fff1d2',-17,-21,5,3);r(ink,-17,-21,2,3);
 const exposed=phase>=a.opening&&!k.retreat;
 r(exposed?'#f5bc46':'#74818a',-12,-29,24,4);r(exposed?'#fff4a9':'#b5c2c5',-7,-30,14,2);
 if(exposed&&a.opening){r('#ffe59c',-9,-36,2,3);r('#fff5bd',6,-35,2,3)}
 if(a.shape==='shell'&&phase>.19&&phase<.54&&!k.retreat){
   for(let i=0;i<5;i++){
     const angle=k.time*13+i*Math.PI*.4;
     r(light,Math.round(12*Math.cos(angle)),-15+Math.round(10*Math.sin(angle)),4,3);
   }
 }
 if(a.shape==='stag'&&k.hp<=2){
   r('#ffe398',-16,-41,4,3);r('#ffe398',11,-41,4,3);
 }
 if(warn){
   r('#f2c487',-2,-48,3,8);r('#ffdfa3',-2,-38,3,3);
 }
 if(k.active&&!k.retreat)for(let i=0;i<(a.pulses||1);i++){
   const shot=keeperAttack(a,k,i);
   if(!shot||shot.x<a.entry+24)continue;
   const sx=Math.round(shot.x),sy=Math.round(shot.y);
   if(shot.kind==='rock'){
     g.fillStyle='#684c3c';g.fillRect(sx-11,y-2,22,2);
     g.fillStyle='#f4ce99';g.fillRect(sx-8,y-3,3,2);g.fillRect(sx+6,y-3,3,2);
     const shake=shot.warning?Math.round(Math.sin(k.time*44)*2):0;
     g.fillStyle='#544941';g.fillRect(sx-7+shake,sy-6,14,12);g.fillRect(sx-4+shake,sy-9,9,17);
     g.fillStyle='#aa8a6b';g.fillRect(sx-5+shake,sy-6,9,5);
     if(shot.warning){g.fillRect(sx+2,sy+13,2,2);g.fillRect(sx-4,sy+18,2,2)}
   }else if(shot.kind==='feather'){
     for(let j=0;j<5;j++){
       g.fillStyle=j%2?'#e4bd79':'#ffebaa';g.fillRect(sx-8+j*3,sy+2-j,5,j===4?2:4);
     }
   }else{
     g.fillStyle='#eab475';g.fillRect(sx-6,sy+1,12,3);g.fillRect(sx-3,sy-3,5,4);
     g.fillStyle='#fff1c4';g.fillRect(sx-2,sy-4,2,4);
   }
 }
}
