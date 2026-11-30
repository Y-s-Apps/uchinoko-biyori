// Compare the same two-thumb inputs on a level surface at the fixed game tick.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {advance,newRun} from '../dist/physics.js';
import {isIceAt} from '../dist/terrain.js';

const flat={x:0,end:1800,y:194,kind:'ground'};
const deck={x:500,end:900,y:145,kind:'snowbough'};
const course={...courses.find(c=>c.id==='6-1'),surfaces:[flat,deck],ice:[[400,1100]],
  enemies:[],hazards:[],biscuits:[],end:1800,goal:1650};
const tick=(p,d,j=false,pressed=false)=>advance(p,{direction:d,jump:j,pressed},tuning.step);
const at=(x,vx,support=0)=>Object.assign(newRun(course),{x,vx,support,y:course.surfaces[support].y});
function coast(x,dir,support=0){
  const p=at(x,tuning.runSpeed,support);
  let ticks=0;
  do{tick(p,dir);ticks++;assert.ok(ticks<180)}while(p.vx>0);
  return {distance:p.x-x,ticks};
}
const normal=coast(100,0),ice=coast(650,0),counter=coast(650,-1);
assert.ok(normal.distance<15&&ice.distance>78&&ice.distance<85);
assert.ok(counter.distance>35&&counter.distance<ice.distance*.55);
const wooden=coast(650,0,1);
assert.equal(wooden.ticks,normal.ticks);
assert.ok(Math.abs(wooden.distance-normal.distance)<1e-7);
const reverse=at(650,-tuning.runSpeed);
for(let i=0;i<ice.ticks;i++)tick(reverse,0);
assert.ok(Math.abs((650-reverse.x)-ice.distance)<1e-7);
assert.equal(reverse.vx,0);
const snowStart=at(100,0),iceStart=at(650,0);
for(let i=0;i<36;i++){tick(snowStart,1);tick(iceStart,1)}
assert.ok(iceStart.vx>0&&iceStart.vx<.65*snowStart.vx);
const boundary=at(1099,177);
tick(boundary,0);
assert.ok(boundary.x>=1100&&!boundary.skidding);
const before=boundary.vx;
tick(boundary,0);
assert.ok(Math.abs(before-boundary.vx-tuning.brake*tuning.step)<1e-9);
assert.equal(isIceAt(course,flat,400),true);
assert.equal(isIceAt(course,flat,1100),false);
assert.equal(isIceAt(course,deck,680),false);
assert.equal(isIceAt({ice:[[0,1800]]},flat,1804),true);
const jumper=at(650,177);
tick(jumper,0);
assert.equal(jumper.skidding,true);
tick(jumper,1,true,true);
assert.ok(!jumper.grounded&&!jumper.skidding&&jumper.vy<0);
const inAir=jumper.vx;
tick(jumper,0,true);
assert.ok(Math.abs(inAir-jumper.vx-tuning.brake*tuning.step)<1e-9);
const landing=at(650,177);
Object.assign(landing,{y:135,vy:190,grounded:false,support:-1});
for(let i=0;i<30&&!landing.grounded;i++)tick(landing,1);
assert.equal(landing.support,1);
tick(landing,0);
assert.ok(!landing.skidding);
const fallen=at(650,125);
Object.assign(fallen,{grounded:false,support:-1,y:290,vy:210,skidding:true});
assert.ok(tick(fallen,0).includes('return'));
assert.equal(fallen.vx,0);
assert.equal(fallen.skidding,false);
console.log('PASS stopping distance (game px): ordinary',normal.distance.toFixed(1),'ice',ice.distance.toFixed(1),'ice countersteer',counter.distance.toFixed(1));
