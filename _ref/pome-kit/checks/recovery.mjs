// Exercise the waiting and reversing paths which forward-only campaign clears miss.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {advance,newRun} from '../dist/physics.js';
import {floorHeight,movingPose,crosswind} from '../dist/terrain.js';

const idle={direction:0,jump:false,pressed:false};
const counts={patrols:0,checkpoints:0,platforms:0,landings:0};
function waitSafely(p,seconds,where){
  const x=p.x;
  for(let i=0;i<Math.ceil(seconds/tuning.step);i++){
    const events=advance(p,idle,tuning.step);
    assert.ok(!events.includes('bump')&&!events.includes('return'),where+' repeated penalty at '+p.time);
    assert.ok(p.grounded&&Math.abs(p.x-x)<.001,where+' unstable footing at '+p.x);
  }
}

for(const c of courses){
  for(let i=0;i<c.enemies.length;i++){
    const p=newRun(c),enemy=p.enemies[i];
    const bank=c.surfaces.findIndex(s=>s.kind==='ground'&&s.x<=enemy.x&&enemy.x<=s.end);
    Object.assign(p,{x:enemy.x,y:floorHeight(c.surfaces[bank],enemy.x),support:bank});
    assert.ok(advance(p,idle,tuning.step).includes('bump'),c.id+' contact');
    waitSafely(p,2*(enemy.right-enemy.left)/enemy.speed+1,c.id+' enemy '+i);
    counts.patrols++;
  }
  for(const [i,s] of c.surfaces.entries()){
    if(s.kind==='ground'){
      for(let x=Math.max(80,s.x+36);x<Math.min(c.goal-5,s.end-35);x+=41){
        const p=newRun(c);
        Object.assign(p,{x,y:floorHeight(s,x),support:i});
        advance(p,idle,tuning.step);
        if(x!==80&&p.checkpoint.x===80)continue;
        assert.equal(crosswind(c,p.checkpoint.x),0,c.id+' wind at checkpoint');
        // Drop below the map after the candidate was selected by the normal play loop.
        Object.assign(p,{y:300,vy:100,support:-1,grounded:false});
        assert.ok(advance(p,idle,tuning.step).includes('return'),c.id+' fall');
        waitSafely(p,12,c.id+' checkpoint '+x);
        counts.checkpoints++;
      }
    }
    if(!s.motion)continue;
    counts.platforms++;
    // Isolate the carrier's displacement from the deliberately applied crosswind.
    const carrierCourse={...c,gusts:[],enemies:[],hazards:[]};
    for(const fraction of [0,.25,.5,.75]){
      const p=newRun(carrierCourse);
      p.time=s.motion.period*fraction;
      p.surfaces=c.surfaces.map(v=>v.motion?movingPose(v,p.time):v);
      const pose=p.surfaces[i];
      Object.assign(p,{x:(pose.x+pose.end)/2,y:pose.y-8,vy:55,support:-1,grounded:false});
      for(let tick=0;tick<45&&!p.grounded;tick++)advance(p,idle,tuning.step);
      assert.equal(p.support,i,c.id+' failed to board platform '+i);
      const offset=p.x-p.surfaces[i].x;
      for(let tick=0;tick<Math.ceil(s.motion.period/tuning.step);tick++){
        advance(p,idle,tuning.step);
        assert.equal(p.support,i,c.id+' lost a stationary rider');
        assert.ok(Math.abs(p.x-p.surfaces[i].x-offset)<.001,c.id+' slipped');
      }
      for(const direction of [-1,1]){
        for(let tick=0;tick<15;tick++){
          advance(p,{...idle,direction},tuning.step);
          assert.equal(p.support,i,c.id+' lost footing on direction change');
        }
      }
      assert.ok(advance(p,{direction:0,pressed:true,jump:true},tuning.step).includes('jump'));
      assert.ok(!p.grounded&&p.support===-1,c.id+' failed to jump from a carrier');
      counts.landings++;
    }
  }
}
console.log('PASS',counts);
