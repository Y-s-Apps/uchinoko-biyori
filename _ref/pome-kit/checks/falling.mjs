// Each authored drop must land on the drawn bank, with a non-damaging warning
// and time to cross after the impact. Test at the same fixed step used on phones.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {floorHeight,trapPose,trapTouches} from '../dist/terrain.js';
import {advance,newRun} from '../dist/physics.js';
const idle={direction:0,pressed:false,jump:false};
const counts={rock:0,icicle:0};
for(const c of courses){
 for(const h of c.hazards||[]){
   if(!(h.kind in counts))continue;
   const bank=c.surfaces.find(s=>s.kind==='ground'&&s.x<=h.x&&s.end>h.x);
   assert.ok(bank,c.id+' missing bank');
   assert.equal(h.impactY,floorHeight(bank,h.x));
   const origin=h.period*(1-h.phase/(2*Math.PI));
   const stages=[];let previous,velocity=0,contact,impact,clearTime=0;
   for(let tick=0;tick*tuning.step+.000001<h.period;tick++){
     const time=origin+tick*tuning.step+.000001;
     const q=trapPose(h,time);
     if(stages.at(-1)!==q.stage)stages.push(q.stage);
     if(q.stage==='fall'){
       if(previous?.stage==='fall'){
         const displacement=q.y-previous.y;
         assert.ok(displacement>velocity,'fall should accelerate');
         velocity=displacement;
       }
       assert.ok(q.y+h.radius<h.impactY);
       if(trapTouches(h,q,{x:h.x,y:h.impactY}))contact=time;
     }else{
       assert.ok(!trapTouches(h,q,{x:h.x,y:q.y+10}));
       if(q.stage==='impact'&&!impact)impact=time;
       if(q.stage==='rest')clearTime+=tuning.step;
     }
     previous=q;
   }
   assert.deepEqual(stages,['warning','fall','impact','rest'],c.id);
   assert.ok(contact&&impact&&clearTime>.42,c.id+' insufficient crossing window');
   const p=newRun(c);
   Object.assign(p,{x:h.x,y:h.impactY,support:c.surfaces.indexOf(bank),time:contact-tuning.step});
   assert.ok(advance(p,idle,tuning.step).includes('return'),c.id+' missed falling body');
   Object.assign(p,{x:h.x,y:h.impactY,support:c.surfaces.indexOf(bank),time:impact-tuning.step,recovery:0});
   assert.ok(!advance(p,idle,tuning.step).includes('return'),c.id+' harmful fragments');
   counts[h.kind]++;
 }
}
assert.ok(counts.rock&&counts.icicle);
console.log('PASS falling hazards',counts);
