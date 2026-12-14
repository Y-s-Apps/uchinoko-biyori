/* 3D の おきもの（src/room3d/oki.js。2026-12-14 多頭飼い だんかい 4）を ぜんぶ 作って 確かめる。
 *   node tools/room3d/oki_test.mjs [-v]     （はじめに cd tools/run && npm install）
 * - アプリの おきもの（src/js_data3.js の OKI）の 1つずつに 3D の 形が ある（ない ものは 3D に 出ない＝おきものを 足した ときに ここで 気づく）
 * - 位置に NaN が ない・法線の 長さが 1 ちかく・ぬりが ある・三角形の 数と 描く 回数（重さの めやす）
 * - ゆかより 下に 出ない・かべより ひくい・よこの 大きさが ゆかの 大きさ（d）・絵の はば（w）から 大きく はみ出さない
 * - 知らない id は null
 * 絵そのもの（形・色・2D と にているか）は ためし版（tools/tatou_try.py）で 3D に して 見る。 */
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

/* アプリの おきもの（js_data3.js の OKI。hasId が 要るので js_pet.js の 絵より 上も 読む） */
const ctx = vm.createContext({ console });
const src = f => fs.readFileSync(path.join(root, 'src', f), 'utf8');
vm.runInContext(['js_data.js', 'js_data2.js', 'js_data3.js'].map(src).join('\n').replace(/^(const|let) /gm, 'var ') + '\n' + src('js_pet.js').split('/* ===== ここから 下は 絵')[0].replace(/^(const|let) /gm, 'var ') + '\n;globalThis.__oki = OKI;', ctx);
const OKI = ctx.__oki;

const built = await esbuild.build({
  stdin:{ contents:"export * from './oki.js'; export { WALL } from './room.js'; export * as T from 'three';", resolveDir:path.join(root, 'src', 'room3d'), loader:'js' },
  bundle:true, format:'esm', write:false, target:['safari14.1'], nodePaths:[mod], logLevel:'warning',
});
const tmp = path.join(os.tmpdir(), 'uchinoko-oki3d-test.mjs');
fs.writeFileSync(tmp, built.outputFiles[0].text);
const { makeOki, OKI_SHAPES, T, WALL } = await import(pathToFileURL(tmp).href);

const verbose = process.argv.includes('-v');
let fails = 0;
const fail = (...a) => { fails++; console.log('  FAIL', ...a); };
const box = new T.Box3();

console.log('おきもの', OKI.length, 'こ（3D の 形', OKI_SHAPES.length, 'こ）');
for (const o of OKI){
  const g = makeOki(o.id);
  if (!g){ fail(o.id, '3D の 形が ない'); continue; }
  let tris = 0, draws = 0, bad = false;
  g.updateWorldMatrix(true, true);
  g.traverse(m => {
    if (!m.isMesh || bad) return;
    draws++;
    const geo = m.geometry, p = geo.attributes.position, nm = geo.attributes.normal;
    tris += (geo.index ? geo.index.count : p.count) / 3;
    for (let i = 0; i < p.count; i++){
      if (!(isFinite(p.getX(i)) && isFinite(p.getY(i)) && isFinite(p.getZ(i)))){ fail(o.id, '位置に NaN'); bad = true; return; }
      if (nm){ const l = Math.hypot(nm.getX(i), nm.getY(i), nm.getZ(i)); if (!(l > .9 && l < 1.1)){ fail(o.id, '法線の 長さ', l.toFixed(3)); bad = true; return; } }
    }
    if (!m.material) fail(o.id, 'ぬりが ない');
  });
  box.setFromObject(g);
  const r = Math.max(Math.abs(box.min.x), Math.abs(box.max.x), Math.abs(box.min.z), Math.abs(box.max.z)), lim = Math.max(o.w, o.d) / 2 + .12;
  if (box.min.y < -.001) fail(o.id, 'ゆかより 下', box.min.y.toFixed(3));
  if (box.max.y > WALL - .4) fail(o.id, 'かべに ちかい 高さ', box.max.y.toFixed(2));
  if (box.max.y < .3) fail(o.id, 'ひくすぎる', box.max.y.toFixed(2));
  if (r > lim) fail(o.id, 'よこに はみ出す', r.toFixed(2), '>', lim.toFixed(2));
  if (tris > 8000) fail(o.id, '三角形が おおい', tris);
  if (draws > 40) fail(o.id, '描く 回数が おおい', draws);
  console.log(`  ${o.id.padEnd(9)} 高さ ${box.max.y.toFixed(2)}  はば ${(box.max.x - box.min.x).toFixed(2)}×${(box.max.z - box.min.z).toFixed(2)}  三角形 ${tris}  描く ${draws}` + (verbose ? `  ${o.ja}` : ''));
}
for (const id of ['nope', '__proto__', 'constructor', 'toString']) if (makeOki(id) !== null) fail(id, '知らない id で 形が できる');
const extra = OKI_SHAPES.filter(id => !OKI.some(o => o.id === id));
if (extra.length) fail('アプリに ない 形', extra.join(','));
console.log(fails ? `${fails} FAILED` : 'all passed');
process.exit(fails ? 1 : 0);
