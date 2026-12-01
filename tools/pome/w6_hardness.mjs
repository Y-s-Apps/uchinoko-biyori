// ぼうけん：W6 の「氷の 端で 止まって まつ」しかけ ごとの かたさ（2026-12-01。診断 W-4 で 足した ためし）。
// node tools/pome/w6_hardness.mjs [コースID ...]
// しかけの 手前に 16とおりの タイミングで 走りこませて、
//   「おしっぱなし」＝右を おしたまま（ジャンプは 自由）で こえられる 回数 → 16回中 5回（3わり）以下（6-1 は 練習なので 半分まで）
//   「止まれば」＝右・はなす・左と ジャンプで、失敗（ごつん・もどる）なしに こえられる 回数 → 16回 ぜんぶ
// を 数える。物理は ゲームの physics.js を そのまま つかう（さがし方は ice_design.mjs の solve と 同じ 考え）。
import {pathToFileURL} from 'node:url';
import {courses,tuning} from '../../games/pome/courses.js';
import {advance,newRun} from '../../games/pome/physics.js';
import {floorHeight,movingPose} from '../../games/pome/terrain.js';
import {solve} from './ice_design.mjs';
// しかけ：edge＝氷の 端（こちらの 岸の おわり）・far＝向こう岸の はじまり・start＝走りこむ 場所（こちらの 岸の 上）
export const SPOTS=[
  {id:'6-1',n:1,start:640,edge:850,far:1040,max:8},   // 練習の 面（キットの まま）：半分まで
  {id:'6-2',n:1,start:1170,edge:1404,far:1594},
  {id:'6-2',n:2,start:2050,edge:2410,far:2610},
  {id:'6-3',n:1,start:1415,edge:1571,far:1771},
  {id:'6-3',n:2,start:2255,edge:2323,far:2623,max:8},   // 天井なし・高い 枝へ とびのる しかけ：半分まで
  {id:'6-4',n:1,start:460,edge:664,far:844},
  {id:'6-4',n:2,start:1450,edge:1623,far:1813},
  {id:'6-4',n:3,start:2575,edge:2653,far:2853},
];
const TIMES=16, RUN_MAX=5;
function startAt(course,spot,time){
  const p=newRun(course),i=course.surfaces.findIndex(s=>s.kind==='ground'&&!s.motion&&spot.start>=s.x&&spot.start<s.end);
  if(i<0)throw new Error(`${spot.id} の ${spot.n}つめ：start ${spot.start} は 岸の 上では ありません`);
  p.time=time;p.surfaces=course.surfaces.map(s=>s.motion?movingPose(s,time):s);
  p.x=spot.start;p.y=floorHeight(course.surfaces[i],spot.start);p.support=i;p.vx=tuning.runSpeed;p.grounded=true;
  p.checkpoint={x:p.x,y:p.y,support:i};
  return p;
}
// start から、dirs の 入力で、limit 秒の うちに 向こう岸に 立てるか（さがし方は ice_design.mjs の solve）
function cross(course,spot,time,dirs,tries,limit=9){
  const done=p=>p.grounded&&p.x>=spot.far+13&&course.surfaces[p.support]?.kind==='ground'&&!course.surfaces[p.support].motion;
  for(const [width,frames] of tries){
    const r=solve(course,width,frames,dirs,{start:startAt(course,spot,time),done,limit});
    if(!r.fail)return {seconds:+(r.seconds-time).toFixed(2)};
  }
  return null;
}
export function measure(spot){
  const course=courses.find(c=>c.id===spot.id);
  // その しかけの 荷台・枝（穴の 上を うごく もの）の 周期で 16とおり
  const carrier=course.surfaces.find(s=>s.motion&&s.motion.dx&&s.x-Math.abs(s.motion.dx)<spot.far&&s.end+Math.abs(s.motion.dx)>spot.edge);
  if(!carrier)throw new Error(`${spot.id} の ${spot.n}つめ：穴の 上を うごく 荷台が ありません`);
  let run=0,stop=0,slow=0,fast=Infinity;
  for(let k=0;k<TIMES;k++){
    const t=12+carrier.motion.period*k/TIMES;
    if(cross(course,spot,t,{run:[1],duel:[1]},[[64,6]]))run++;
    const ok=cross(course,spot,t,{run:[1,0,-1],duel:[1,0,-1]},[[22,18],[64,12],[300,6],[300,12]]);
    if(ok){stop++;slow=Math.max(slow,ok.seconds);fast=Math.min(fast,ok.seconds)}
  }
  return {run,stop,fast,slow,pass:stop===TIMES&&run<=(spot.max??RUN_MAX)};
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
  const ids=process.argv.slice(2);let bad=0;
  for(const spot of SPOTS){
    if(ids.length&&!ids.includes(spot.id))continue;
    const r=measure(spot);
    console.log(`${r.pass?'PASS':'FAIL'} ${spot.id} の ${spot.n}つめ（x ${spot.edge}〜${spot.far}）：おしっぱなし ${r.run}/${TIMES}（${Math.round(r.run/TIMES*100)}%）・止まれば ${r.stop}/${TIMES}・${r.fast}〜${r.slow}秒`);
    if(!r.pass)bad++;
  }
  process.exitCode=bad?1:0;
}
