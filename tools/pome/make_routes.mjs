// ぼうけん：同梱の 入力の 記録（routes.json）を つくりなおす・たしかめる（2026-12-01。うちのこ日和で 足した ためし）。
// node tools/pome/make_routes.mjs            … tools/pome/routes.json の 32面を Node で 再生して、ごつん・もどる なしに ゴールするか たしかめる
// node tools/pome/make_routes.mjs 6-1 6-2    … その コースだけ さがしなおして（ice_design.mjs の「ふつうに」）書きかえる。もとは キットの _ref/pome-kit/routes.json
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {courses,tuning} from '../../games/pome/courses.js';
import {advance,newRun} from '../../games/pome/physics.js';
import {solve,NORMAL} from './ice_design.mjs';
const here=new URL('.',import.meta.url).pathname, file=here+'routes.json';
const routes=JSON.parse(fs.readFileSync(fs.existsSync(file)?file:here+'../../_ref/pome-kit/routes.json','utf8'));
for(const id of process.argv.slice(2)){
  const c=courses.find(c=>c.id===id);assert.ok(c,id);
  let r=null;
  for(const [w,f] of [[22,18],[64,12],[300,6],[300,12]]){r=solve(c,w,f,NORMAL);if(!r.fail)break}
  assert.ok(!r.fail,id+' が さがせません');
  routes[id]=r;console.log('NEW',id,r.seconds+'s','frames',r.frames);
}
let bad=0;
for(const c of courses){
  const r=routes[c.id];
  if(!r){console.log('NONE',c.id);bad++;continue}
  const p=newRun(c);let prev=false,why='';
  outer:for(const [d,j] of r.actions){for(let i=0;i<r.frames;i++){const ev=advance(p,{direction:d,jump:!!j,pressed:!!j&&!prev&&i===0},tuning.step);prev=!!j;
    if(ev.includes('bump')||ev.includes('return')){why=ev.join(',');break outer}if(p.finished)break outer}}
  if(!p.finished||why){console.log('FAIL',c.id,c.title,why||'ゴールに とどかない');bad++}
}
assert.equal(Object.keys(routes).length,32);
// 書くのは コースを さがしなおした ときだけ（確かめる だけの ときは ファイルに さわらない。2026-12-01 診断 P-9）
if(!bad){if(process.argv.length>2)fs.writeFileSync(file,JSON.stringify(routes));console.log('PASS 32面の 入力を 再生して ぜんぶ ゴール（'+file.replace(/.*tools/,'tools')+'）')}
process.exitCode=bad?1:0;
