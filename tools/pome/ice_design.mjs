// ぼうけん（ポメと風の帰り道）：氷の コースの 確かめ（2026-12-01。うちのこ日和で 足した ためし）。
// node tools/pome/ice_design.mjs [コースID ...]   既定は 6-1〜6-4
// - 「走りっぱなし」：右を おしっぱなし（ジャンプは どんなに 工夫しても よい）で ゴールできるか → できない ことを 確かめる（氷で 速さを 調整しないと 進めない）
// - 「ふつうに」：右・はなす（ボスでは 左も）と ジャンプで、失敗（ごつん・もどる）なしに ゴールできるか → できる ことを 確かめる
// しらべ方は キットの checks/campaign.mjs の solve と 同じ（2本の 指と 同じ 入力・18こま ごと）。方向の 候補だけ かえられる。
import {pathToFileURL} from 'node:url';
import {courses,tuning} from '../../games/pome/courses.js';
import {advance,newRun} from '../../games/pome/physics.js';
function clone(p){return {...p,keeper:p.keeper?{...p.keeper}:null,collapseAt:p.collapseAt.slice(),picked:new Set(p.picked),surfaces:p.surfaces.slice(),enemies:p.enemies.map(e=>({...e}))}}
// opt（w6_hardness.mjs が つかう）：start＝とちゅうの 場面から・done(p)＝ゴールの かわりの おわり・limit＝秒
export function solve(course,width,frames,dirs,opt={}){
 const done=opt.done||(p=>p.finished);
 let layer=[{p:opt.start||newRun(course),parent:null,j:false,changes:0}],best=0;
 for(let depth=0,max=Math.ceil((opt.limit||60)/(frames*tuning.step));depth<max;depth++){
   const buckets=new Map();
   for(const prev of layer){
     for(const d of (prev.p.keeper?.active&&prev.p.keeper.hp?dirs.duel:dirs.run))for(const j of [false,true]){
       const p=clone(prev.p);let safe=true;
       for(let i=0;i<frames;i++){
         const ev=advance(p,{direction:d,jump:j,pressed:j&&!prev.j&&i===0},tuning.step);
         if(ev.includes('bump')||ev.includes('return')){safe=false;break}
         if(done(p))break;
       }
       if(!safe)continue;
       best=Math.max(best,p.x);
       const node={p,parent:prev,d,j,changes:prev.changes+(j!==prev.j?1:0)+(d!==prev.d?.3:0)};
       if(done(p)){
         const actions=[];let cur=node;
         while(cur.parent){actions.push([cur.d,+cur.j]);cur=cur.parent}
         return {frames,actions:actions.reverse(),seconds:+p.time.toFixed(2)};
       }
       const duel=p.keeper,arena=course.arena;
       let progress=p.x;
       if(duel?.active){progress=arena.entry+(arena.hits-duel.hp)*280;progress+=duel.hp?140-Math.abs(p.x-duel.x):p.x-arena.entry}
       node.score=progress-node.changes*.18+(p.grounded?1:0);
       const key=[p.keeper?.hp,Math.round((p.keeper?.retreat||0)*5),Math.round(p.x/7),Math.round(p.y/6),Math.round(p.vy/42),Math.round(p.vx/36),+j,p.grounded?1:0,Math.round(p.hold*4)].join('/');
       const old=buckets.get(key);
       if(!old||old.score<node.score)buckets.set(key,node);
     }
   }
   // 半分は すすんだ じゅん（キットと 同じ）、のこりは 場所と 速さの ちがう ものを 2つずつ（氷で 先に 止まる 手も のこす）
   const all=[...buckets.values()].sort((a,b)=>b.score-a.score),pick=new Set(all.slice(0,width>>1)),groups=new Map();
   for(const n of all){const g=[Math.round(n.p.x/16),Math.round(n.p.vx/45),n.p.grounded?1:0].join('/'),a=groups.get(g)||[];if(a.length<2){a.push(n);groups.set(g,a);if(!pick.has(n)&&pick.size<width)pick.add(n)}}
   layer=[...pick].sort((a,b)=>b.score-a.score);
   if(!layer.length)break;
 }
 return {fail:true,best:Math.round(best)};
}
export const RUN={run:[1],duel:[1]}, NORMAL={run:[1,0],duel:[1,0,-1]};
// 走りっぱなしの しっぱいは ボスの 間（arena.entry）より 前で（ボスは 下がらないと たおせないので 数えない）
export function check(c){
 const fast=solve(c,64,6,RUN);
 let ok=solve(c,22,18,NORMAL);if(ok.fail)ok=solve(c,64,12,NORMAL);if(ok.fail)ok=solve(c,300,6,NORMAL);if(ok.fail)ok=solve(c,300,12,NORMAL);
 const limit=c.arena?c.arena.entry:c.goal;
 const pass=!!fast.fail&&fast.best<limit&&!ok.fail;
 return {pass,fast,ok,limit};
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const ids=process.argv.slice(2).length?process.argv.slice(2):['6-1','6-2','6-3','6-4'];
 let bad=0;
 for(const id of ids){
   const c=courses.find(c=>c.id===id),{pass,fast,ok,limit}=check(c);
   console.log((pass?'PASS ':'FAIL ')+`${id} ${c.title}：走りっぱなし ${fast.fail?`とどかない（x ${fast.best} まで${c.arena?`／番人の 間 ${limit}`:`／ゴール ${limit}`}）`:`ゴールできる ${fast.seconds}s`}・ふつうに ${ok.fail?`とどかない（x ${ok.best}）`:`ゴール ${ok.seconds}s`}`);
   if(!pass)bad++;
 }
 process.exitCode=bad?1:0;
}
