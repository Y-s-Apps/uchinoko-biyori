// Regression probes for paths a successful start-to-goal run can skip.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {advance,newRun} from '../dist/physics.js';
import {floorHeight,movingPose} from '../dist/terrain.js';

const counts={courses:0, slopeWalks:0, joins:0, landings:0, platformExits:0,crumblingBoards:0};
const walk=(run,direction)=>advance(run,{direction,jump:false,pressed:false},tuning.step);
function place(course,index,x){
  const p=newRun(course);
  p.support=index;p.x=x;p.y=floorHeight(p.surfaces[index],x);
  return p;
}
function walkTo(p,end,dir,label){
  for(let i=0;i<1800&&(end-p.x)*dir>0;i++){
    walk(p,dir);
    assert.ok(p.grounded&&!p.returns,label+' lost support at '+p.x);
  }
  assert.ok((p.x-end)*dir>=0,label+' blocked at '+p.x);
}
for(const source of courses){
  // Probe geometry in isolation. The separate campaign replay includes every enemy and trap.
  const c={...source,goal:Infinity,enemies:[],hazards:[]};
  counts.courses++;
  const groundAt=x=>c.surfaces.find(g=>g.kind==='ground'&&x>=g.x&&x<=g.end);
  for(const [i,s] of c.surfaces.entries()){
    if(s.kind!=='ground'){
      const phases=s.motion?96:1;
      for(let phase=0;phase<phases;phase++){
        const pos=s.motion?movingPose(s,s.motion.period*phase/phases):s;
        for(const bank of c.surfaces.filter(b=>b.kind==='ground')){
          const left=Math.max(pos.x,bank.x),right=Math.min(pos.end,bank.end);
          if(left>=right)continue;
          const top=Math.min(floorHeight(bank,left),floorHeight(bank,right));
          assert.ok(pos.y+12<=top,c.id+' platform intersects bank at '+left);
        }
        for(const ceiling of c.branches){
          if(pos.x<ceiling.end&&pos.end>ceiling.x){
            assert.ok(pos.y-ceiling.bottom>=tuning.bodyHeight+2,c.id+' ceiling covers platform');
          }
        }
      }
      if(s.kind==='crumble'){
        const x=(s.x+s.end)/2,p=place(c,i,x);
        walk(p,0);
        assert.ok(p.collapseAt[i]>p.time);
        while(p.time+tuning.step<p.collapseAt[i]){walk(p,0);assert.equal(p.support,i)}
        walk(p,0);assert.notEqual(p.support,i);
        for(let tick=0;tick<300;tick++)walk(p,0);
        assert.equal(p.collapseAt[i],0,c.id+' board did not return');
        Object.assign(p,{x,y:s.y-8,support:-1,grounded:false,vy:45});
        for(let j=0;j<35&&!p.grounded;j++)walk(p,0);
        assert.equal(p.support,i,c.id+' restored board cannot be used');
        counts.crumblingBoards++;
      }
      for(const dir of [-1,1]){
        const p=newRun(c),start=p.surfaces[i];
        p.x=(start.x+start.end)/2;p.y=start.y;p.support=i;
        let passedVoid=false;
        for(let tick=0;tick<420;tick++){
          const oldX=p.x,oldY=p.y;
          walk(p,dir);
          if(!groundAt(oldX)||!groundAt(p.x))passedVoid=true;
          if(p.returns){assert.ok(passedVoid,c.id+' fell through ground leaving '+s.x);break}
          const before=groundAt(oldX),after=groundAt(p.x);
          if(before&&before===after&&oldY<=floorHeight(before,oldX)+.015){
            assert.ok(p.y<=floorHeight(after,p.x)+.015,c.id+' passed through a bank at '+p.x);
          }
          if(p.grounded&&p.support!==i&&Math.abs(p.x-(start.x+start.end)/2)>8)break;
        }
        counts.platformExits++;
      }
      continue;
    }
    const next=c.surfaces.findIndex(b=>b.kind==='ground'&&b.x===s.end&&b.y===(s.to??s.y));
    if(next>=0){
      for(const dir of [-1,1]){
        const p=place(c,dir===1?i:next,s.end-35*dir);
        walkTo(p,s.end+35*dir,dir,c.id+' join '+s.end);counts.joins++;
      }
    }
    if(s.to===undefined||s.to===s.y)continue;
    for(const dir of [-1,1]){
      const p=place(c,i,dir===1?s.x+2:s.end-2);
      walkTo(p,dir===1?s.end-2:s.x+2,dir,c.id+' slope '+s.x);counts.slopeWalks++;
      for(const speed of [55,120,tuning.runSpeed]){
        const x=(s.x+s.end)/2,air=place(c,i,x);
        air.support=-1;air.grounded=false;air.y-=12;air.vx=dir*speed;air.vy=65;
        for(let tick=0;tick<30&&!air.grounded;tick++)walk(air,dir);
        assert.equal(air.support,i,c.id+' missed landing at '+air.x);counts.landings++;
      }
    }
  }
}
const plaza=courses.find(c=>c.id==='1-1');
const step=newRun(plaza);
for(let i=0;i<500;i++)walk(step,1);
assert.equal(step.x,545-tuning.halfWidth,'the raised bank still needs a jump');
const hill=courses.find(c=>c.id==='2-1');
const hillRun=newRun(hill);
walkTo(hillRun,645,1,'2-1 from spawn');
const flower=hill.surfaces.findIndex(s=>s.kind==='flower');
const drop=place(hill,flower,835);
for(let i=0;i<160;i++)walk(drop,-1);
assert.ok(drop.x<645&&drop.grounded&&drop.returns===0,'first flower to uphill terrain');
const pit=place(hill,3,898);
pit.x=918;pit.y=191;pit.grounded=false;pit.support=-1;
for(let i=0;i<200&&!pit.returns;i++)walk(pit,0);
assert.equal(pit.returns,1,'the real gap must still trigger recovery');
console.log('PASS',counts,'2-1 hill and first flower, real bank wall and pit');
