/* 3D の きせかえ（src/room3d/pet/wear3d.js と uchinoko3d.js の マフラー）を ぜんぶ 作って 確かめる（docs/ROOM3D_DESIGN.md）。
 *   node tools/room3d/wear_test.mjs [id か kind …] [-v] [--breeds] [--breed 種類の id,…]     （はじめに cd tools/run && npm install）
 * - きせかえ ぜんぶを 1つずつ つけて 見本の 子（クリームの ポメラニアン。オーナーの 子 だいず 本人の みためでは ない）を 作る：作れる・きせかえの 入れもの（wear-head・wear-face・wear-neck）が ある
 * - --breeds：ほかの 体でも（2026-12-04 だんかい 3。耳 7しゅるい・くびの 毛 3しゅるい・犬ねこ・みじかい 足を ひととおり＝BREEDS10 の 10種）。--breed a,b：えらんだ 種類で（all＝41種）
 * - 位置に NaN が ない・法線の 長さが 1 ちかく・おもてだけ 描く 面が うらがえって いない
 *   （面の むきと 頂点の 法線が ぎゃく＝ふちどりの 線が 面の 上に 出て 黒く 見える。なめらかな 法線は 90° より きつい 折り目を またがない）
 * - 3つ いっしょ（あたま・かお・くび）の 三角形の 数と 描く 回数（重さの めやす）
 * - WEAR に ある 形（kind）で 3D の 絵が ない ものが ないか（あたらしい きせかえを 足した ときに ここで 気づく）
 * 絵そのもの（形・色・2D と にているか）は tools/room3d/view.py で 見る。 */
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

/* アプリの データと normalizeLook（ふつうの スクリプトなので vm で） */
const ctx = vm.createContext({ console });
const app = ['js_data.js', 'js_data2.js', 'js_data3.js', 'js_pet.js', 'js_wear.js'].map(f => fs.readFileSync(path.join(root, 'src', f), 'utf8')).join('\n');
vm.runInContext(app + '\n;globalThis.__app = { WEAR, WEAR_BY_ID, normalizeLook, BREEDS, BREED_BY_ID };', ctx);
const { WEAR, WEAR_BY_ID, normalizeLook, BREEDS, BREED_BY_ID } = ctx.__app;

/* うちのこの 3D ＋ three を まとめて 読む（本番の まとめ方と 同じ 道） */
const built = await esbuild.build({
  stdin:{ contents:"export * as D3 from './pet/uchinoko3d.js'; export * as W3 from './pet/wear3d.js'; export * as T from 'three';", resolveDir:path.join(root, 'src', 'room3d'), loader:'js' },
  bundle:true, format:'esm', write:false, target:['safari14.1'], nodePaths:[mod], logLevel:'warning',
});
const tmp = path.join(os.tmpdir(), 'uchinoko-wear3d-test.mjs');
fs.writeFileSync(tmp, built.outputFiles[0].text);
const { D3, W3, T } = await import(pathToFileURL(tmp).href);

/* ほかの 体：耳（big・pointy・long・floppy・semi・fold・small）・くびの 毛（なし・中・大）・犬ねこ・みじかい 足が ひととおり 出る 10種 */
const BREEDS10 = ['chihuahua', 'shiba', 'toy_poodle', 'golden', 'schnauzer', 'corgi', 'scottish', 'persian', 'maine_coon', 'munchkin'];
const argv = process.argv.slice(2), verbose = argv.includes('-v'), only = [], breedIds = [];
for (let i = 0; i < argv.length; i++){
  const x = argv[i];
  if (x === '-v') continue;
  if (x === '--breeds') breedIds.push(...BREEDS10);
  else if (x === '--breed'){ const v = argv[++i] || ''; breedIds.push(...(v === 'all' ? BREEDS.map(b => b.id) : v.split(',').filter(Boolean))); }
  else if (x.startsWith('--')){ console.error('しらない 指定：' + x); process.exit(2); }
  else only.push(x);
}
{ const bad = breedIds.filter(id => !BREED_BY_ID[id]); if (bad.length){ console.error('しらない 種類：' + bad.join('・')); process.exit(2); } }
const look = normalizeLook({ species:'dog', breedId:'pomeranian', ear:'small', coat:'fluffy', muzzle:'short', tail:'plume', face:'lower', colors:{ main:'#F3DDB3', face:'#FBF1DD', chest:'#FBF1DD' } });
const breedLook = id => normalizeLook(Object.assign({ species:BREED_BY_ID[id].sp, breedId:id }, BREED_BY_ID[id].look));
let fails = 0;
const fail = (...a) => { fails++; console.log('  FAIL', ...a); };
const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), n = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3(), fn = new T.Vector3();
const t00 = Date.now();

/* 3D の 絵が ない 形 */
const missing = WEAR.filter(w => w.kind !== 'scarf' && !(W3.WEAR3D_KINDS[w.slot] || []).includes(w.kind)).map(w => w.id);
if (missing.length) fail('3D の 絵が ない きせかえ：', missing.join('・'));

const count = pet => { let tris = 0, draws = 0; pet.traverse(o => { if (o.isMesh){ draws++; const g = o.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3; } }); return { tris, draws }; };
D3.disposePet3D(D3.makePet3D(look, null));   // 1回目は 準備も 入るので 数えない
/* きせかえを 1つずつ（look の 子に。quiet＝ほかの 体：だめな ものだけ 出す） */
function each(look, quiet){
const tb = Date.now(), base = D3.makePet3D(look, null), base0 = count(base), baseMs = Date.now() - tb; D3.disposePet3D(base);
if (!quiet) console.log(`きせかえ なし：三角形 ${base0.tris}・描く 回数 ${base0.draws}・作る 時間 ${baseMs}ms（きせかえを かえる たびに 作りなおす）`);

const seen = new Set();
let made = 0, worst = { tris:0 };
for (const w of WEAR){
  if (only.length && !only.includes(w.id) && !only.includes(w.kind) && !only.includes(w.slot)) continue;
  let pet; const t0 = Date.now();
  try { pet = D3.makePet3D(look, { [w.slot]:w }); } catch (e){ fail(w.id, e.stack.split('\n').slice(0, 4).join(' | ')); continue; }
  const ms = Date.now() - t0, rows = [];
  let found = false, bad1 = false;
  made++;
  pet.traverse(o => {
    if (!o.isGroup || !/^wear-/.test(o.name)) return;
    found = true;
    o.traverse(m => {
      if (!m.isMesh || m.name === 'line') return;
      const g = m.geometry, P = g.attributes.position, N = g.attributes.normal, ix = g.index ? g.index.array : null, cnt = ix ? ix.length : P.count;
      let nan = 0, zeroN = 0, good = 0, bad = 0, degen = 0;
      for (let i = 0; i < P.count; i++){
        if (!Number.isFinite(P.getX(i) + P.getY(i) + P.getZ(i))) nan++;
        const l = Math.hypot(N.getX(i), N.getY(i), N.getZ(i)); if (!(l > .5 && l < 1.5)) zeroN++;
      }
      for (let i = 0; i < cnt; i += 3){
        const i0 = ix ? ix[i] : i, i1 = ix ? ix[i + 1] : i + 1, i2 = ix ? ix[i + 2] : i + 2;
        a.fromBufferAttribute(P, i0); b.fromBufferAttribute(P, i1); c.fromBufferAttribute(P, i2);
        fn.crossVectors(e1.subVectors(b, a), e2.subVectors(c, a));
        if (fn.length() < 1e-10){ degen++; continue; }
        n.fromBufferAttribute(N, i0).add(e1.fromBufferAttribute(N, i1)).add(e2.fromBufferAttribute(N, i2));
        if (fn.dot(n) > 0) good++; else bad++;
      }
      g.computeBoundingBox();
      const bb = g.boundingBox, side = m.material.side === T.DoubleSide ? 'D' : 'F', pid = g.attributes.pid ? [...new Set(g.attributes.pid.array)].join('/') : '-';
      const col = m.material.vertexColors ? 'vc' : '#' + m.material.color.getHexString() + (m.material.transparent ? 'α' : '');
      const wrong = nan || zeroN || (side === 'F' && bad > 0 && !m.material.transparent);
      rows.push(`    ${o.name} ${col} ${side} pid ${pid} 三角形 ${cnt / 3} おもて ${good} うら ${bad} つぶれ ${degen} NaN ${nan} 法線 ${zeroN} x[${bb.min.x.toFixed(3)},${bb.max.x.toFixed(3)}] y[${bb.min.y.toFixed(3)},${bb.max.y.toFixed(3)}] z[${bb.min.z.toFixed(3)},${bb.max.z.toFixed(3)}]${wrong ? '   <<<< FAIL' : ''}`);
      if (wrong){ fails++; bad1 = true; }
    });
  });
  // マフラーは うちのこの 体と いっしょに 作る（uchinoko3d.js。くびと 胸の ほねに ついて うごく）＝きせかえの 入れものは ない
  if (!found && w.kind !== 'scarf'){ fail(w.id, 'きせかえの 入れものが ない'); bad1 = true; }
  const k = count(pet); if (k.tris > worst.tris) worst = { id:w.id, ...k };
  const key = w.kind + JSON.stringify(Object.keys(w.p || {}));
  if (bad1 || (!quiet && (verbose || only.length))){ console.log(`${w.id}（${w.kind}） ${ms}ms 三角形 +${k.tris - base0.tris}`); if (rows.length && (bad1 || only.length || !seen.has(key))) console.log(rows.join('\n')); }
  seen.add(key);
  D3.disposePet3D(pet);
}
return { made, worst };
}
{ const r = each(look, false); console.log(`1つずつ：${r.made}こ 作った。いちばん 重い：${r.worst.id}（三角形 ${r.worst.tris}・描く 回数 ${r.worst.draws}）`); }
/* ほかの 体でも（--breeds・--breed） */
for (const id of breedIds){
  const f0 = fails, t0 = Date.now(), r = each(breedLook(id), true);
  console.log(`${id}：${r.made}こ ${fails === f0 ? 'ok' : 'FAIL ' + (fails - f0)}（いちばん 重い ${r.worst.id} 三角形 ${r.worst.tris}・${((Date.now() - t0) / 1000).toFixed(1)}秒）`);
}

/* 3つ いっしょ */
if (!only.length) for (const combo of [['beanie_stripe', 'glasses_red', 'bell_rainbow'], ['straw', 'shades_heart', 'lei'], ['crown_heart', 'glasses_brown', 'scarf_tri'], ['ev_kabuto', 'shades_black', 'ev_ukiwa']]){
  try {
    const p = D3.makePet3D(look, { head:WEAR_BY_ID[combo[0]], face:WEAR_BY_ID[combo[1]], neck:WEAR_BY_ID[combo[2]] }), k = count(p);
    console.log(`${combo.join('＋')}：三角形 ${k.tris}・描く 回数 ${k.draws}`);
    if (k.tris > 200000) fail(combo.join('＋'), '三角形が 20万を こえた（重い）', k.tris);
    D3.disposePet3D(p);
  } catch (e){ fail(combo.join('＋'), e.stack.split('\n').slice(0, 4).join(' | ')); }
}
/* 前の 形（くびの 1つ だけを じかに わたす）・しらない 形・こわれた 値でも 作れる */
if (!only.length){
  const warn = console.warn; console.warn = () => {};   // 色の ない 部品の 注意（わざと こわした 値）は 出さない
  for (const [label, wear] of [['前の 形（くびだけ）', WEAR_BY_ID.scarf_red], ['しらない 形', { head:{ id:'x', slot:'head', kind:'zzz', p:{} } }], ['p が ない', { head:{ id:'x', slot:'head', kind:'beanie' }, face:{ id:'y', slot:'face', kind:'glasses' }, neck:{ id:'z', slot:'neck', kind:'bell' } }], ['から', {}], ['null の なか', { head:null, face:null, neck:null }]]){
    try { D3.disposePet3D(D3.makePet3D(look, wear)); } catch (e){ fail(label, e.stack.split('\n').slice(0, 4).join(' | ')); }
  }
  console.warn = warn;
}
try { fs.unlinkSync(tmp); } catch (e){}
console.log(fails ? `FAIL ${fails}` : 'all ok', ((Date.now() - t00) / 1000).toFixed(1) + '秒');
process.exit(fails ? 1 : 0);
