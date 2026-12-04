/* 3D の うちのこ（src/room3d/pet/：shape3d・head3d・tail3d・uchinoko3d）を 41種 ぜんぶと、みための 組み合わせで 作って 確かめる（docs/ROOM3D_DESIGN.md 7章）。
 *   node tools/room3d/breed_test.mjs [種類の id …] [-v] [--quick]     （はじめに cd tools/run && npm install）
 * - 41種を 1ぴきずつ 作る：作れる・位置に NaN が ない・法線の 長さが 1 ちかく・おもてだけ 描く 面が うらがえって いない（ふちどりの 線が 面の 上に 出て 黒く 見える）
 * - 体勢と うごき（立つ・すわる・ねる・ねむる・おねだり・あそぼ・ごろん・お手・ハイタッチ・かく・けづくろい・あるく・とぶ）を ひととおり：ほねと 頂点に NaN が ない・
 *   足や からだが ゆかの 下に しずまない・足が まとに とどく（IK の ずれ）・チューブの しっぽが ゆかの 下に 行かない
 * - みための 組み合わせ（犬ねこ × 耳 7 × 毛 4 × 口もと 3 × しっぽ 6 × 顔の もよう 5 × 足 2）：どの 2つの 組も 1回は 出る ように えらんだ 見本と、もよう・色の 組み合わせ。
 *   アプリは 種類に ない 組み合わせも 作れる（写真からの 読みとり・みための へんこう）
 * - ポメラニアンは、みための 値（耳・毛・しっぽ・足）や 色の 組み合わせに かかわらず r4 の 形と ぬり方（2026-12-04。shape3d.js の look3D・uchinoko3d.js の plain）：
 *   値を かえた ポメラニアンの 形（頂点・色）が、見本の 値で 作った ものと 1つも ちがわない（オーナーの 子＝tools/room3d/looks.json の 1こめ も）
 * - tools/room3d/looks.json の みため（種類の 見本に ない 組み合わせ）も 作れる
 * - 三角形の 数・描く 回数・作る 時間（重さの めやす）
 * 絵そのもの（形・色・2D と にているか）は tools/room3d/view.py --breeds で 見る。 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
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
vm.runInContext(app + '\n;globalThis.__app = { BREEDS, BREED_BY_ID, ENUMS, WEAR_BY_ID, normalizeLook };', ctx);
const { BREEDS, BREED_BY_ID, ENUMS, WEAR_BY_ID, normalizeLook } = ctx.__app;

/* うちのこの 3D ＋ three を まとめて 読む（本番の まとめ方と 同じ 道） */
const built = await esbuild.build({
  stdin:{ contents:"export * as D3 from './pet/uchinoko3d.js'; export * as DIR from './director.js'; export * as T from 'three';", resolveDir:path.join(root, 'src', 'room3d'), loader:'js' },
  bundle:true, format:'esm', write:false, target:['safari14.1'], nodePaths:[mod], logLevel:'warning',
});
const tmp = path.join(os.tmpdir(), 'uchinoko-breed3d-test.mjs');
fs.writeFileSync(tmp, built.outputFiles[0].text);
const { D3, DIR, T } = await import(pathToFileURL(tmp).href);

const args = process.argv.slice(2), verbose = args.includes('-v'), quick = args.includes('--quick'), only = args.filter(a => !a.startsWith('-'));
let fails = 0;
const fail = (...a) => { fails++; console.log('  FAIL', ...a); };
const t00 = Date.now();
const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), n = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3(), fn = new T.Vector3();
const breedLook = id => normalizeLook(Object.assign({ species:BREED_BY_ID[id].sp, breedId:id }, BREED_BY_ID[id].look));

/* 作った うちのこの 面を しらべる（きせかえの 道具 wear_test.mjs と 同じ 見方） */
function checkMeshes(pet, label){
  let tris = 0, draws = 0; const rows = [];
  pet.updateMatrixWorld(true);
  pet.traverse(m => {
    if (!m.isMesh) return;
    const g = m.geometry, P = g.attributes.position, N = g.attributes.normal, ix = g.index ? g.index.array : null, cnt = ix ? ix.length : P.count;
    draws++; tris += cnt / 3;
    if (m.name === 'line' || !N) return;
    let nan = 0, zeroN = 0, good = 0, bad = 0;
    for (let i = 0; i < P.count; i++){
      if (!Number.isFinite(P.getX(i) + P.getY(i) + P.getZ(i))) nan++;
      const l = Math.hypot(N.getX(i), N.getY(i), N.getZ(i)); if (!(l > .5 && l < 1.5)) zeroN++;
    }
    for (let i = 0; i < cnt; i += 3){
      const i0 = ix ? ix[i] : i, i1 = ix ? ix[i + 1] : i + 1, i2 = ix ? ix[i + 2] : i + 2;
      a.fromBufferAttribute(P, i0); b.fromBufferAttribute(P, i1); c.fromBufferAttribute(P, i2);
      fn.crossVectors(e1.subVectors(b, a), e2.subVectors(c, a));
      if (fn.length() < 1e-12) continue;
      n.fromBufferAttribute(N, i0).add(e1.fromBufferAttribute(N, i1)).add(e2.fromBufferAttribute(N, i2));
      if (fn.dot(n) > 0) good++; else bad++;
    }
    const side = m.material.side === T.DoubleSide ? 'D' : 'F', big = cnt / 3 >= 3000, where = m.name || m.parent.name || '?';
    /* うらがえり：毛の 生えた 大きな 面（頭・くびの 毛・からだ・しっぽ。三角形 3000 から）だけ 見る。毛の たばの 谷では 面の むきが 法線（もとの 球の むき）と
       ぎゃくに なる ことが ある（見本の ポメラニアンで：頭 5.3%＝口もとの 下に かくれる ところ・くびの 毛 1.4%・しっぽ 1.2%・からだ 0.1%）＝それより はっきり 多ければ 形が おれて いる。
       小さい 部品（はな・口の 線・ほお）は うしろ半分を 頭の 中に しまって いるので 見ない。チューブの しっぽ（tail-tube）は こまごとに 置きなおす＝ここでは NaN だけ */
    const lim = where === 'head' ? .07 : .025;
    const flipped = big && side === 'F' && !m.material.transparent && m.name !== 'tail-tube' && bad > (good + bad) * lim;
    const wrong = nan || zeroN > (big ? 0 : 2) || flipped;
    if (wrong || verbose) rows.push(`    ${where} ${side} 三角形 ${cnt / 3} おもて ${good} うら ${bad}（${(100 * bad / Math.max(1, good + bad)).toFixed(1)}%） NaN ${nan} 法線 ${zeroN}${wrong ? '   <<<< FAIL' : ''}`);
    if (wrong) fails++;
  });
  if (rows.length) console.log(`  ${label}\n` + rows.join('\n'));
  return { tris, draws };
}

/* 体勢と うごきを ひととおり：それぞれ 落ちつくまで 進めて、ほね・頂点・足・しっぽを 見る */
const POSES = [
  ['立つ', { sit:0 }, { floor:true, ik:true }],
  ['すわる', { sit:1 }, { floor:true, ik:true }],
  ['ねる', { lie:1 }, { floor:true, ik:true }],
  ['ねむる', { lie:1, sleep:1 }, { floor:true }],
  ['おねだり', { sit:1, beg:1, paw:1 }, { floor:true }],
  ['あそぼ', { bow:1, wag:1 }, { floor:true }],
  ['ごろん', { lie:1, free:1, curl:1, paw:1, tailBack:1, rolled:1, happy:1 }, {}],
  ['お手', { sit:1, pawUp:1 }, { floor:true }],
  ['ハイタッチ', { sit:1, pawUp:1, pawHigh:1 }, { floor:true }],
  ['かく', { sit:1, scratch:1 }, { floor:true }],
  ['けづくろい', { sit:1, groom:1, nib:.5, tongue:1, eyes:'closed' }, { floor:true }],
  ['顔を なでる', { sit:1, groom:1, wipe:1, eyes:'closed' }, { floor:true }],
  ['しっぽ ぴん', { sit:0, tailUp:1 }, { floor:true }],
  ['しっぽ ゆらり', { lie:1, sleep:1, tailSway:1 }, { floor:true }],
  ['たべる', { headDrop:1, chew:1 }, { floor:true }],
  ['とぶ', { air:.5, crouch:.2 }, {}],
  ['あるく', { sit:0, dz:.02, walk:true }, { floor:true }],
  ['まわる', { sit:0, dth:.06, walk:true }, { floor:true }],
];
const v = new T.Vector3();
function checkPoses(pet, label){
  const R = pet.userData.rig3, skin = R.skin, P = skin.geometry.attributes.position, step = Math.max(1, Math.floor(P.count / 1500));
  for (const [name, s, want] of POSES){
    R.st = null; let t = 0, worstErr = 0;
    try {
      for (let i = 0; i < 60; i++){ t += 1 / 30; D3.posePet(pet, t, 1 / 30, s.walk ? s : Object.assign({}, s, { dx:0, dz:0, dth:0 })); if (want.ik && i > 40) for (const g of R.st.legs) worstErr = Math.max(worstErr, g.err || 0); }
    } catch (e){ fail(label, name, e.stack.split('\n').slice(0, 3).join(' | ')); continue; }
    pet.updateMatrixWorld(true); R.skeleton.update();
    let nan = 0, lo = 9;
    for (const bn of R.skeleton.bones) if (!bn.matrixWorld.elements.every(Number.isFinite)) nan++;
    for (let i = 0; i < P.count; i += step){ skin.getVertexPosition(i, v); if (!Number.isFinite(v.x + v.y + v.z)) nan++; else if (v.y < lo) lo = v.y; }
    const D = R.tail.dyn; let tailLo = 9;
    if (D && D.geo){ const tp = D.geo.attributes.position.array; for (let i = 0; i < tp.length; i += 3){ if (!Number.isFinite(tp[i] + tp[i + 1] + tp[i + 2])) nan++; else if (tp[i + 1] < tailLo) tailLo = tp[i + 1]; } }
    for (const o of [R.head, R.neckG, R.chestG, R.pelvisG, R.tailG, R.tongue]) if (o && !(Number.isFinite(o.position.x + o.position.y + o.position.z) && Number.isFinite(o.quaternion.x + o.quaternion.w))) nan++;
    const bad = [];
    if (nan) bad.push(`NaN ${nan}`);
    if (want.floor && lo < -.03) bad.push(`ゆかの 下 ${lo.toFixed(3)}`);
    if (want.floor && tailLo < -.005) bad.push(`しっぽが ゆかの 下 ${tailLo.toFixed(3)}`);
    if (want.ik && worstErr > .012) bad.push(`足が とどかない ${worstErr.toFixed(3)}`);
    if (bad.length) fail(label, name, bad.join('・'));
    else if (verbose) console.log(`    ${name}：いちばん 下 ${lo.toFixed(3)}${D ? '・しっぽ ' + tailLo.toFixed(3) : ''}${want.ik ? '・足の ずれ ' + worstErr.toFixed(4) : ''}`);
  }
  R.st = null;
}
const count = pet => { let tris = 0, draws = 0; pet.traverse(o => { if (o.isMesh){ draws++; const g = o.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3; } }); return { tris, draws }; };

/* ----- 1. 41種 ----- */
D3.disposePet3D(D3.makePet3D(breedLook('pomeranian'), null));   // 1回目は 準備も 入るので 数えない
let worst = { tris:0 }, slow = { ms:0 }, made = 0;
for (const B of BREEDS){
  if (only.length && !only.includes(B.id)) continue;
  let pet; const t0 = Date.now();
  try { pet = D3.makePet3D(breedLook(B.id), null); } catch (e){ fail(B.id, e.stack.split('\n').slice(0, 4).join(' | ')); continue; }
  const ms = Date.now() - t0; made++;
  if (!DIR.supports(breedLook(B.id))) fail(B.id, 'supports が false（アプリが 3D に しない）');
  const k = checkMeshes(pet, B.id);
  checkPoses(pet, B.id);
  const sz = pet.userData.size;
  if (!(sz && sz.fit > 1 && sz.mouth && sz.mouth.every(Number.isFinite) && sz.topY >= .36 && sz.topY < .9)) fail(B.id, 'userData.size', JSON.stringify(sz));
  if (k.tris > worst.tris) worst = { id:B.id, ...k };
  if (ms > slow.ms) slow = { id:B.id, ms };
  if (k.tris > 200000) fail(B.id, '三角形が 20万を こえた（重い）', k.tris);
  if (verbose) console.log(`${B.id}：${ms}ms・三角形 ${k.tris}・描く 回数 ${k.draws}`);
  D3.disposePet3D(pet);
}
console.log(`種類：${made}こ 作った。いちばん 重い：${worst.id}（三角形 ${worst.tris}・描く 回数 ${worst.draws}）・いちばん おそい：${slow.id}（${slow.ms}ms）`);

/* ----- 2. みための 組み合わせ（どの 2つの 値の 組も 1回は 出る） ----- */
if (!only.length){
  const F = { species:['dog', 'cat'], ear:ENUMS.ear, coat:ENUMS.coat, muzzle:ENUMS.muzzle, tail:ENUMS.tail, face:ENUMS.face, legs:ENUMS.legs }, keys = Object.keys(F);
  let seed = 12345; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const need = new Set();
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) for (const x of F[keys[i]]) for (const y of F[keys[j]]) need.add(`${keys[i]}=${x}|${keys[j]}=${y}`);
  const pairsOf = L => { const out = []; for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) out.push(`${keys[i]}=${L[keys[i]]}|${keys[j]}=${L[keys[j]]}`); return out; };
  const combos = [];
  while (need.size){
    let best = null, bestN = -1;
    for (let k = 0; k < 60; k++){ const L = {}; for (const key of keys) L[key] = F[key][Math.floor(rnd() * F[key].length)]; const got = pairsOf(L).filter(p => need.has(p)).length; if (got > bestN){ bestN = got; best = L; } }
    for (const p of pairsOf(best)) need.delete(p);
    combos.push(best);
  }
  // もよう・色：しま・はんてん・ぶち・まゆ・マスク・くら・からだの ぶち・せなかだけ・しっぽの 先・足先
  const MARKS = [{ stripes:'#3D4047' }, { spots:'#6A4528' }, { patchL:'#E7964C', patchR:'#2E292B', bodyPatch:true }, { brows:'#F8EAD5', mask:'#4A3B33' }, { saddle:'#2F2A2B' }, {}];
  const COLS = [{ main:'#C9A27A' }, { main:'#D3A064', body:'#5D6A80', tail:'#5D6A80', chest:'#D3A064', paws:'#D3A064' }, { main:'#2B2729', face:'#FFFFFF', chest:'#FFFFFF', paws:'#FFFFFF', tailTip:'#FFFFFF' },
    { main:'#F7F3EE' }, { main:'#E2994D', face:'#FFFFFF', chest:'#FFFFFF', paws:'#FFFFFF', ear:'#4A3530' }];
  const list = quick ? combos.slice(0, 12) : combos;
  let n = 0, ms = 0;
  list.forEach((L, i) => {
    const raw = Object.assign({ breedId:L.species === 'cat' ? 'mix_cat' : 'mix_dog', colors:COLS[i % COLS.length], marks:MARKS[i % MARKS.length] }, L), label = keys.map(k => L[k]).join('/') + ' #' + i;
    let pet; const t0 = Date.now();
    try { pet = D3.makePet3D(normalizeLook(raw), i % 3 === 0 ? { neck:WEAR_BY_ID.scarf_tri } : null); } catch (e){ fail(label, e.stack.split('\n').slice(0, 4).join(' | ')); return; }
    ms += Date.now() - t0; n++;
    checkMeshes(pet, label); checkPoses(pet, label);
    D3.disposePet3D(pet);
  });
  console.log(`組み合わせ：${n}こ 作った（2つの 値の 組は ぜんぶ 出た${quick ? '＝--quick は はじめの 12こ だけ' : ''}）・作る 時間の 平均 ${Math.round(ms / Math.max(1, n))}ms`);
  /* こわれた 値でも 作れる（normalizeLook を とおして いない look は わたさない きまりだが、色の ない・もようの ない 形で 落ちない こと） */
  for (const [label, raw] of [['から', {}], ['しらない 種類', { species:'cat', breedId:'zzz', ear:'zzz', tail:7 }], ['色だけ', { species:'dog', colors:{ main:'#123456' } }]]){
    try { const p = D3.makePet3D(normalizeLook(raw), null); checkPoses(p, label); D3.disposePet3D(p); } catch (e){ fail(label, e.stack.split('\n').slice(0, 4).join(' | ')); }
  }
}
/* ----- 3. ポメラニアンは r4 の 形の まま（みための 値に かかわらず）・looks.json の みため ----- */
if (!only.length || only.includes('pomeranian')){
  // 形の 指紋：メッシュごとの 頂点（位置・法線・色）と 三角形の ならび・入れものの 場所
  const finger = pet => {
    pet.updateMatrixWorld(true);
    const h = crypto.createHash('sha1');
    pet.traverse(o => {
      h.update(o.name + '|' + o.matrixWorld.elements.map(v => v.toFixed(5)).join(','));
      if (!o.isMesh) return;
      const g = o.geometry;
      for (const k of ['position', 'normal', 'color']) if (g.attributes[k]) h.update(Buffer.from(g.attributes[k].array.buffer, g.attributes[k].array.byteOffset, g.attributes[k].array.byteLength));
      if (g.index) h.update(Buffer.from(g.index.array.buffer, g.index.array.byteOffset, g.index.array.byteLength));
      const m = o.material; if (m && m.color) h.update(m.color.getHexString());
    });
    return h.digest('hex');
  };
  const made = raw => { const p = D3.makePet3D(normalizeLook(raw), null), f = finger(p); D3.disposePet3D(p); return f; };
  // からだ（と 足）の メッシュの 頂点の 色だけ
  const torsoPaint = raw => {
    const p = D3.makePet3D(normalizeLook(raw), null); let t = null;
    p.traverse(o => { if (o.isMesh && o.name === 'torso') t = o; });
    const a = t && t.geometry.attributes.color, f = a ? crypto.createHash('sha1').update(Buffer.from(a.array.buffer, a.array.byteOffset, a.array.byteLength)).digest('hex') : 'なし';
    D3.disposePet3D(p); return f;
  };
  const looks = JSON.parse(fs.readFileSync(path.join(here, 'looks.json'), 'utf8'));
  let np = 0;
  const pomeSame = (label, raw) => {
    np++;
    // 同じ 色・もよう・口もと・顔の もようで、耳・毛・しっぽ・足を 見本の 値に した もの（r4 が 作って いた 形）と くらべる
    const base = Object.assign({}, raw, { ear:'small', coat:'fluffy', tail:'plume', legs:'normal' });
    try { if (made(raw) !== made(base)) fail('ポメラニアン', label, '見本の 値で 作った 形と ちがう（look3D）'); }
    catch (e){ fail('ポメラニアン', label, e.stack.split('\n').slice(0, 3).join(' | ')); }
  };
  for (const o of looks) if (o.look.breedId === 'pomeranian' && o.look.species !== 'cat') pomeSame(o.name, o.look);
  if (!quick){
    const cols = looks[0].look.colors;
    for (const ear of ENUMS.ear) for (const tail of ENUMS.tail) pomeSame(`${ear}/${tail}`, { species:'dog', breedId:'pomeranian', ear, tail, coat:ear === 'pointy' ? 'long' : 'curly', legs:tail === 'stub' ? 'short' : 'normal', colors:cols });
  }
  // 足先・せなかだけの 色でも からだの ぬり方は かわらない（r4 は からだの 色と むねの 色だけ）：足先の 色・頭の 色を かえても、からだの メッシュの 色は 同じ
  // （ゆびの 線の 色は r4 でも 足先の 色から＝ここでは 見ない）。からだに もよう（しま・はんてん・くら・ぶち）の ある 子は もようを ぬる（r4 では だれにも 見せて いない）
  {
    const cols = { main:'#F2C99A', body:'#F5D5AE', chest:'#FBEBD8', paws:'#F5D5AE' }, base = torsoPaint({ species:'dog', breedId:'pomeranian', colors:cols });
    if (base === 'なし') fail('ポメラニアン', 'からだの メッシュ（torso）の 色が 見つからない');
    for (const [label, raw] of [['足先の 色', { colors:Object.assign({}, cols, { paws:'#FBF8F4' }) }], ['頭の 色（せなかだけ）', { colors:Object.assign({}, cols, { main:'#8A5A3C', paws:'#FBF8F4' }) }]])
      if (torsoPaint(Object.assign({ species:'dog', breedId:'pomeranian' }, raw)) !== base) fail('ポメラニアン', label + 'で からだの ぬり方が かわった（r4 は からだの 色と むねの 色だけ）');
    for (const [label, marks] of [['しま', { stripes:'#3D4047' }], ['はんてん', { spots:'#6A4528' }], ['くら', { saddle:'#2F2A2B' }], ['ぶち', { patchL:'#E7964C', patchR:'#2E292B', bodyPatch:true }]])
      if (torsoPaint({ species:'dog', breedId:'pomeranian', colors:cols, marks }) === base) fail('ポメラニアン', label + 'を からだに ぬって いない');
    // ポメラニアンで ない 子は 足先の 色を ぬる（この たしかめが きいて いる ことの たしかめ）
    if (torsoPaint({ species:'dog', breedId:'shiba', colors:cols }) === torsoPaint({ species:'dog', breedId:'shiba', colors:Object.assign({}, cols, { paws:'#FBF8F4' }) })) fail('しば', '足先の 色を かえても からだの 色が 同じ（たしかめが きいて いない）');
  }
  // ポメラニアンで ない 子は みための とおり（look3D は さわらない）
  if (made({ species:'dog', breedId:'shiba', ear:'floppy' }) === made({ species:'dog', breedId:'shiba' })) fail('しば', '耳を かえても 形が 同じ（みためから 作って いない）');
  let nl = 0;
  if (!only.length) for (const o of looks){
    let pet;
    try { pet = D3.makePet3D(normalizeLook(o.look), nl % 4 === 0 ? { neck:WEAR_BY_ID.scarf_tri } : null); } catch (e){ fail('looks.json', o.name, e.stack.split('\n').slice(0, 4).join(' | ')); continue; }
    nl++;
    if (!DIR.supports(normalizeLook(o.look))) fail('looks.json', o.name, 'supports が false');
    checkMeshes(pet, 'looks.json ' + o.name);
    if (!quick || nl <= 8) checkPoses(pet, 'looks.json ' + o.name);
    D3.disposePet3D(pet);
  }
  console.log(`ポメラニアン：${np}こ の みためが 見本の 値で 作った 形と 同じ（r4 の 形）` + (nl ? `・looks.json：${nl}こ 作った` : ''));
}
try { fs.unlinkSync(tmp); } catch (e){}
console.log(fails ? `FAIL ${fails}` : 'all ok', ((Date.now() - t00) / 1000).toFixed(1) + '秒');
process.exit(fails ? 1 : 0);
