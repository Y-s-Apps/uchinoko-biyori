/* 3D の 季節の かざり（src/room3d/decor.js）を ぜんぶ 作って 確かめる（docs/ROOM3D_DESIGN.md 6章）。
 *   node tools/room3d/decor_test.mjs [id …] [-v]     （はじめに cd tools/run && npm install）
 * - アプリの 季節の かざり（src/js_features.js の SEASON_DECOR）を 1つずつ、アプリと 同じ 形（置きもの・つるす もの・ガーランド）で 作る
 * - 置きもの・つるす ものに 立体の 形が あるか（ない ものは 2D の 絵を 立てた 板に なる＝あたらしい 季節を 足した ときに ここで 気づく）
 * - 位置に NaN が ない・法線の 長さが 1 ちかく・三角形の 数（重さの めやす）・描く 回数
 * - 置き場所（js_app.js の Room.decoSpot の 候補 6つ）× おへやの ひろさ 5〜8 で、かべに めりこまない・おへやから はみ出さない・かべより 高く ならない
 * - うちのこが よける まる（r）が 小さすぎない／ゆれは 「うごいた」と 言わない（毎こま 描かせない）・うごきを へらす 設定では ゆれない
 * 絵そのもの（形・色・2D と にているか）は tools/room3d/view.py NAME --decor all で 見る。 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';

const here = path.dirname(new URL(import.meta.url).pathname), root = path.join(here, '..', '..'), mod = path.join(root, 'tools', 'run', 'node_modules');
if (!fs.existsSync(path.join(mod, 'esbuild')) || !fs.existsSync(path.join(mod, 'three'))){
  console.error('esbuild・three が ありません：cd tools/run && npm install');
  process.exit(2);
}
const esbuild = await import(pathToFileURL(path.join(mod, 'esbuild', 'lib', 'main.js')).href).then(m => m.default || m);

/* アプリの 季節の かざり（2D の 絵）。色を まぜる mix() が 要るので js_pet.js の 絵より 上も 読む */
const feat = fs.readFileSync(path.join(root, 'src', 'js_features.js'), 'utf8');
const m = /^const SEASON_DECOR = (\{.*?^\});$/ms.exec(feat);
if (!m){ console.error('js_features.js に SEASON_DECOR が 見つかりません'); process.exit(2); }
const ctx = vm.createContext({ console });
const pet = fs.readFileSync(path.join(root, 'src', 'js_pet.js'), 'utf8');
vm.runInContext(pet + '\n;globalThis.__decor = (' + m[1] + ');', ctx);
const SEASON_DECOR = ctx.__decor;

/* decor.js ＋ three を まとめて 読む（本番の まとめ方と 同じ 道） */
const built = await esbuild.build({
  stdin:{ contents:"export * as DEC from './decor.js'; export { WALL } from './room.js'; export * as T from 'three';", resolveDir:path.join(root, 'src', 'room3d'), loader:'js' },
  bundle:true, format:'esm', write:false, target:['safari14.1'], nodePaths:[mod], logLevel:'warning',
});
const tmp = path.join(os.tmpdir(), 'uchinoko-decor3d-test.mjs');
fs.writeFileSync(tmp, built.outputFiles[0].text);
const { DEC, T, WALL } = await import(pathToFileURL(tmp).href);

const args = process.argv.slice(2), verbose = args.includes('-v'), only = args.filter(a => a !== '-v');
let fails = 0;
const fail = (...a) => { fails++; console.log('  FAIL', ...a); };
const t00 = Date.now(), v = new T.Vector3(), box = new T.Box3();
const cam = new T.PerspectiveCamera(); cam.position.set(9, 7, 9);

/* メッシュを ひとつずつ：NaN・法線。返す：三角形・描く 回数 */
function scan(id, what, obj){
  let tris = 0, draws = 0;
  obj.updateWorldMatrix(true, true);
  obj.traverse(o => {
    if (!o.isMesh) return;
    draws++;
    const g = o.geometry, p = g.attributes.position, nm = g.attributes.normal;
    tris += (g.index ? g.index.count : p.count) / 3;
    for (let i = 0; i < p.count; i++){
      if (!(isFinite(p.getX(i)) && isFinite(p.getY(i)) && isFinite(p.getZ(i)))){ fail(id, what, '位置に NaN'); return; }
      if (nm){ const l = Math.hypot(nm.getX(i), nm.getY(i), nm.getZ(i)); if (!(l > .9 && l < 1.1)){ fail(id, what, '法線の 長さ', l.toFixed(3)); return; } }
    }
    if (!o.material) fail(id, what, 'ぬりが ない');
  });
  return { tris, draws };
}
const fakeWalls = n => [0, 1, 2, 3].map(() => ({ g:new T.Group(), at:x => x }));
/* ゆれの とちゅうも 見る 時刻（null＝うごきを へらす 設定＝ゆれない） */
const TIMES = [null, .4, 1.3, 2.7, 9.1];
/* obj の 中の メッシュを つつむ はこ（skip に 入る 名前の ものは はぶく）。時刻ごとの はこを ぜんぶ 合わせる */
const tmpBox = new T.Box3();
function boxOver(S, obj, skip){
  box.makeEmpty();
  for (const t of TIMES){
    S.update(.016, t == null ? 0 : t, cam, t == null);
    obj.updateWorldMatrix(true, true);
    obj.traverse(o => { if (o.isMesh && o.name !== skip){ if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); box.union(tmpBox.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)); } });
  }
  return box;
}
/* アプリの roomState() と 同じ 形 */
const seasonOf = id => { const sd = SEASON_DECOR[id], tsuyu = id === 'tsuyu'; return { id, garland:sd.g || null, item:tsuyu ? null : sd.item, hang:sd.hang || (tsuyu ? sd.item : null), weather:null }; };
/* js_app.js の Room.decoSpot の 候補 */
const spots = n => [[n * .4, .55], [n * .62, .55], [.55, n * .3], [.55, n * .72], [n * .22, .55], [n * .8, .55]];

let made = 0, worst = { tris:0 };
for (const id of Object.keys(SEASON_DECOR)){
  if (only.length && !only.includes(id)) continue;
  const season = seasonOf(id), rows = [];
  if (season.item && !DEC.DECOR3D.item.includes(id)){ fail(id, '置きものに 立体の 形が ない（src/room3d/decor.js の SOLID に 足す）'); continue; }
  if (season.hang && !DEC.DECOR3D.hang.includes(id)){ fail(id, 'つるす ものに 立体の 形が ない（src/room3d/decor.js の HANG に 足す）'); continue; }
  const scene = new T.Scene();
  let dirty = 0, S;
  try {
    S = DEC.makeSeason(scene, 1, () => { dirty++; });
    S.set(season, fakeWalls(6), 6, WALL); S.place(2.4, .55);
  } catch (e){ fail(id, e.stack.split('\n').slice(0, 4).join(' | ')); continue; }
  made++;
  if (season.item){
    if (S.kind !== 'solid' || !S.item){ fail(id, '置きものが 立体で 出ない（kind =', S.kind + '）'); }
    else {
      const c = scan(id, '置きもの', S.item); rows.push(`置きもの 三角形 ${c.tris}・描く ${c.draws}`);
      if (!(c.tris > 20)) fail(id, '置きものの 三角形が 少なすぎる', c.tris);
      if (c.tris > 20000) fail(id, '置きものの 三角形が 多すぎる', c.tris);
      if (c.draws > 4) fail(id, '置きものの 描く 回数が 多い', c.draws);
      if (c.tris > worst.tris) worst = { id, tris:c.tris, draws:c.draws };
      if (!(S.solid >= .25 && S.solid <= .6)) fail(id, 'うちのこが よける まるが おかしい', S.solid);
      // 置き場所 × ひろさ：かべに めりこまない・おへやから 出ない・かべより 高く ならない
      let near = 9;
      for (const n of [5, 6, 7, 8]){
        S.set(season, fakeWalls(n), n, WALL);
        for (const [u, w] of spots(n)){
          S.place(u, w); boxOver(S, S.item);
          const lo = Math.min(box.min.x, box.min.z), hi = Math.max(box.max.x, box.max.z);
          near = Math.min(near, lo, n - hi);
          if (lo < .02) fail(id, `かべに めりこむ（ひろさ ${n}・場所 ${u.toFixed(2)},${w.toFixed(2)}）：かべから ${lo.toFixed(3)}`);
          if (hi > n - .02) fail(id, `おへやから 出る（ひろさ ${n}・場所 ${u.toFixed(2)},${w.toFixed(2)}）：${hi.toFixed(3)}`);
          if (box.max.y > WALL - .3) fail(id, 'かべより 高い', box.max.y.toFixed(2));
          if (box.min.y < -.01) fail(id, 'ゆかの 下に 出る', box.min.y.toFixed(3));
          // 足もとの 大きさと よける まる
          const half = Math.max(box.max.x - box.min.x, box.max.z - box.min.z) / 2;
          if (n === 6 && u === 2.4 && half > S.solid + .32) fail(id, `よける まる（${S.solid}）より 足もとが ずっと 大きい（${half.toFixed(2)}）`);
        }
      }
      S.set(season, fakeWalls(6), 6, WALL); S.place(2.4, .55);
      { boxOver(S, S.item); rows.push(`大きさ ${(box.max.x - box.min.x).toFixed(2)}×${(box.max.z - box.min.z).toFixed(2)}・高さ ${box.max.y.toFixed(2)}・よける まる ${S.solid}・かべから ${near.toFixed(2)}`); }
    }
  }
  if (season.hang){
    if (!S.hang || !S.hangTick){ fail(id, 'つるす ものが 出ない'); }
    else {
      const c = scan(id, 'つるす もの', S.hang); rows.push(`つるす もの 三角形 ${c.tris}・描く ${c.draws}`);
      if (!(c.tris > 20)) fail(id, 'つるす ものの 三角形が 少なすぎる', c.tris);
      if (c.tris > 12000) fail(id, 'つるす ものの 三角形が 多すぎる', c.tris);
      if (c.draws > 5) fail(id, 'つるす ものの 描く 回数が 多い', c.draws);
      boxOver(S, S.hang, 'peg');   // かべに さす くぎは はぶく（かべから 生えて いる）。ゆれの とちゅうも
      if (box.min.z < .02) fail(id, 'つるす ものが かべに ちかすぎる（ゆれて めりこむ）', box.min.z.toFixed(3));   // かべの 入れものの 中では z が かべから はなれる むき
      if (box.max.y > WALL - .2 || box.min.y < WALL - 1.6) fail(id, 'つるす ものの 高さが おかしい', box.min.y.toFixed(2), box.max.y.toFixed(2));
      rows.push(`かべから ${box.min.z.toFixed(2)}`);
    }
  }
  // ゆれ：うごいたと 言わない・NaN に ならない・うごきを へらす 設定では ゆれない
  {
    const rot = () => { const a = []; scene.traverse(o => a.push(o.rotation.x, o.rotation.y, o.rotation.z)); for (const w of S.strings || []) w.traverse(o => a.push(o.rotation.x, o.rotation.y, o.rotation.z)); if (S.hang) S.hang.traverse(o => a.push(o.rotation.x, o.rotation.y, o.rotation.z)); return a; };
    const r0 = rot().join(',');
    if (S.update(.016, 1.234, cam, true) !== false) fail(id, 'update が false で ない（うごきを へらす）');
    if (rot().join(',') !== r0) fail(id, 'うごきを へらす 設定なのに ゆれる');
    let moved = false;
    for (const t of [0, .4, 1.3, 2.7, 9.1]){
      if (S.update(.016, t, cam, false) !== false) fail(id, 'update が false で ない（ゆれは「うごいた」に 入れない）');
      const r = rot(); if (r.some(x => !isFinite(x))) fail(id, 'ゆれで NaN');
      if (r.join(',') !== r0) moved = true;
    }
    if ((S.tick || S.hangTick) && !moved) fail(id, 'ゆれる はずが ゆれない');
    rows.push(S.tick || S.hangTick ? 'ゆれる' : 'ゆれない');
  }
  if (season.garland && !(S.strings && S.strings.length === 4)) fail(id, 'ガーランドが 4まいの かべに ない');
  try { S.dispose(); } catch (e){ fail(id, '片づけで 例外', String(e)); }
  if (scene.children.length) fail(id, '片づけた あとに のこって いる', scene.children.length);
  if (verbose) console.log(id.padEnd(11), rows.join(' ／ '));
}
if (!only.length){
  // 立体の 形が あるのに アプリに ない id（消し忘れ）
  const extra = DEC.DECOR3D.item.concat(DEC.DECOR3D.hang).filter(id => !Object.prototype.hasOwnProperty.call(SEASON_DECOR, id));
  if (extra.length) fail('アプリに ない 季節の 形：', extra.join('・'));
}
console.log(`季節の かざり：${made}こ 作った。いちばん 重い 置きもの：${worst.id || '-'}（三角形 ${worst.tris}・描く 回数 ${worst.draws || 0}）`);
console.log(fails ? `FAIL ${fails}` : 'all ok', ((Date.now() - t00) / 1000).toFixed(1) + '秒');
process.exit(fails ? 1 : 0);
