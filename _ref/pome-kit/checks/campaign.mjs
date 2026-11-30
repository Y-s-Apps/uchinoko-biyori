// Replayable physics check. Each decision uses the same 2-thumb inputs as the game.
// Usage: node checks/campaign.mjs /absolute/path/routes.json [course ids ...]
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {courses,worlds,tuning} from '../dist/courses.js';
import {advance,newRun} from '../dist/physics.js';
const [out,...ids]=process.argv.slice(2);
const routes=out&&fs.existsSync(out)?JSON.parse(fs.readFileSync(out,'utf8')):{};
assert.equal(courses.length,32);
for(const w of worlds)assert.deepEqual(courses.filter(c=>c.world===w.id).map(c=>c.id),[1,2,3,4].map(n=>w.id+'-'+n));
function clone(p){return {...p,keeper:p.keeper?{...p.keeper}:null,collapseAt:p.collapseAt.slice(),picked:new Set(p.picked),surfaces:p.surfaces.slice(),enemies:p.enemies.map(e=>({...e}))}}
function solve(course,width,frames){
 let layer=[{p:newRun(course),parent:null,j:false,changes:0}];
 for(let depth=0;depth<380;depth++){
   const buckets=new Map();
   for(const prev of layer){
     for(const d of (prev.p.keeper?.active&&prev.p.keeper.hp?[1,0,-1]:[1,0]))for(const j of [false,true]){
       const p=clone(prev.p);let safe=true;
       for(let i=0;i<frames;i++){
         const ev=advance(p,{direction:d,jump:j,pressed:j&&!prev.j&&i===0},tuning.step);
         if(ev.includes('bump')||ev.includes('return')){safe=false;break}
         if(p.finished)break;
       }
       if(!safe)continue;
       const node={p,parent:prev,d,j,changes:prev.changes+(j!==prev.j?1:0)+(d!==prev.d?.3:0)};
       if(p.finished){
         const actions=[];let cur=node;
         while(cur.parent){actions.push([cur.d,+cur.j]);cur=cur.parent}
         return {frames,actions:actions.reverse(),seconds:+p.time.toFixed(2)};
       }
       const duel=p.keeper,arena=course.arena;
       let progress=p.x;
       if(duel?.active){
         progress=arena.entry+(arena.hits-duel.hp)*280;
         progress+=duel.hp?140-Math.abs(p.x-duel.x):p.x-arena.entry;
       }
       node.score=progress-node.changes*.18+(p.grounded?1:0);
       const key=[p.keeper?.hp,Math.round((p.keeper?.retreat||0)*5),Math.round(p.x/7),Math.round(p.y/6),Math.round(p.vy/42),Math.round(p.vx/36),+j,p.grounded?1:0,Math.round(p.hold*4)].join('/');
       const old=buckets.get(key);
       if(!old||old.score<node.score)buckets.set(key,node);
     }
   }
   layer=[...buckets.values()].sort((a,b)=>b.score-a.score).slice(0,width);
   if(!layer.length)break;
 }
}
let failures=[];
for(const c of courses.filter(c=>!ids.length||ids.includes(c.id))){
 const route=solve(c,22,18)||solve(c,64,12);
 if(!route){console.log('FAIL',c.id,c.title);failures.push(c.id);continue}
 routes[c.id]=route;console.log('PASS',c.id,c.title,route.seconds+'s');
 if(out)fs.writeFileSync(out,JSON.stringify(routes));
}
if(failures.length)process.exitCode=1;
