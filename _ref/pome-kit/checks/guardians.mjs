// Probe the fortress lock, rematch and attack windows independently of successful routes.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {newRun,advance} from '../dist/physics.js';
import {keeperStep,keeperIntroVisible,drawKeeper} from '../dist/guardians.js';
const idle={direction:0,jump:false,pressed:false};
const forts=courses.filter(c=>c.arena);
assert.deepEqual(forts.map(c=>c.id),Array.from({length:8},(_,i)=>(i+1)+'-4'));
assert.equal(new Set(forts.map(c=>c.arena.name)).size,8);
for(const c of forts){
 const a=c.arena,p=newRun(c),ground=c.surfaces.findIndex(s=>s.kind==='ground'&&s.x<=a.entry&&s.end>a.gate);
 Object.assign(p,{x:a.gate+40,y:a.floor,support:ground});
 advance(p,idle,tuning.step);
 assert.ok(!p.finished&&p.x<a.gate&&p.keeper.active,c.id+' crossed a locked gate');
 const start=p.keeper.x;
 p.x=start;p.y=a.floor;
 assert.ok(advance(p,idle,tuning.step).includes('return'));
 assert.equal(p.x,a.entry);assert.equal(p.keeper.hp,a.hits);
 for(let i=0;i<720;i++){
   const events=advance(p,idle,tuning.step);
   assert.ok(!events.includes('return')&&p.grounded&&p.x===a.entry,c.id+' unsafe rematch');
 }
 if(a.opening){
   const k=p.keeper;k.time=0;k.y=a.floor;k.x=start;
   p.x=start;p.y=a.floor-35;
   const events=[];
   keeperStep(p,p.y-1,events,tuning.step);
   assert.ok(events.includes('armor')&&k.hp===a.hits,c.id+' closed armor');
 }
 // Walking away after hitting the boss must not release the gate or save the win.
 const k=p.keeper;k.hp=1;k.time=0;k.retreat=0;
 p.x=a.entry+134+(a.hits-1)*94;p.y=a.floor;p.grounded=true;p.vx=p.vy=0;
 assert.ok(advance(p,idle,tuning.step).includes('return'));
 assert.equal(p.keeper.hp,a.hits);assert.equal(p.x,a.entry);
}
console.log('PASS 8 distinct fortress keepers, gate locks, armor, full-health rematches and safe waiting');

// The introductory timer uses gameplay time, independent of the keeper attack cycle.
for(const c of forts){
 const p=newRun(c),a=c.arena,k=p.keeper;
 p.x=a.entry;p.y=a.floor;p.time=10;
 keeperStep(p,p.y,[],tuning.step);
 assert.equal(k.startedAt,10);
 const bars=[];
 const g={fillStyle:'',fillRect(x,y,w,h){
   if(this.fillStyle==='#26353a'||this.fillStyle==='#efb958')bars.push([x,y,w,h]);
 }};
 const paint=()=>{bars.length=0;drawKeeper(g,p);return bars.length};
 p.time=12.99;assert.ok(keeperIntroVisible(p));assert.equal(paint(),0);
 k.time=0;p.time=13;assert.ok(!keeperIntroVisible(p));assert.equal(paint(),1+k.hp);
 const [x,y]=bars[0];k.x+=37;k.y-=16;k.hp--;
 assert.equal(paint(),1+k.hp);assert.deepEqual(bars[0].slice(0,2),[x+37,y-16]);
 k.hp=0;assert.equal(paint(),0);
}
console.log('PASS introductions expire at 3s, gauges follow the eight keepers, lose segments and disappear on victory');
