// Optional high routes are skippable in a full clear. Exercise their takeoffs separately.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {advance,newRun} from '../dist/physics.js';
import {keeperAttack,keeperStep} from '../dist/guardians.js';
const springRoutes=courses.filter(c=>c.surfaces.some(s=>s.kind==='spring'));
assert.equal(springRoutes.length,4);
for(const course of springRoutes){
 const index=course.surfaces.findIndex(s=>s.kind==='spring'),bud=course.surfaces[index];
 const target=index+1;
 let landed=false;
 for(const start of [.25,.5,.8]){
   for(const speed of [0,100,160]){
     const p=newRun(course);
     Object.assign(p,{x:bud.x+(bud.end-bud.x)*start,y:bud.y,grounded:true,support:index,vx:speed});
     advance(p,{direction:1,jump:true,pressed:true},tuning.step);
     assert.ok(-p.vy>tuning.jumpSpeed,course.id+' takeoff');
     for(let i=0;i<160&&!p.grounded;i++)advance(p,{direction:1,jump:true,pressed:false},tuning.step);
     if(p.support===target)landed=true;
   }
 }
 assert.ok(landed,course.id+' high route');
}
const arena=world=>courses.find(c=>c.id===world+'-4').arena;
const sample=(world,hp,fraction,index=0)=>{const a=arena(world);return keeperAttack(a,{time:a.period*fraction,hp},index)};
assert.ok(sample(5,3,.25).warning);
assert.ok(!sample(5,3,.46).warning&&sample(5,3,.46).y>sample(5,3,.39).y);
assert.ok(sample(7,4,.52).y+5<arena(7).floor-34,'feather must clear a running dog');
assert.equal(sample(8,4,.64,1),null);
assert.equal(sample(8,2,.64,1).kind,'wave');
// A player can win a whole round by baiting all three falling rocks, without stomping.
const shellCourse=courses.find(c=>c.id==='5-4'),p=newRun(shellCourse),a=shellCourse.arena;
p.y=a.floor;
for(let hp=a.hits;hp>0;hp--){
 const k=p.keeper,home=a.entry+134+(a.hits-hp)*94;
 while(k.retreat>0){p.x=a.entry;keeperStep(p,p.y,[],tuning.step)}
 p.x=home-34;
 for(let i=0;i<240&&k.rockX===null;i++)assert.ok(!keeperStep(p,p.y,[],tuning.step));
 assert.equal(k.rockX,p.x);
 p.x=a.entry;
 for(let i=0;i<240&&k.hp===hp;i++)assert.ok(!keeperStep(p,p.y,[],tuning.step));
 assert.equal(k.hp,hp-1);
}
console.log('PASS four spring-to-high-route landings, warning before rockfall, run under feather, final double wave');
