/* 2D の うちのこの 絵が 前の 版と 同じかを、みための 組み合わせ ぜんぶで くらべる（2026-12-04）。
 *   node tools/looks_same.mjs [--ref コミット（既定 HEAD）] [--full] [-v]
 *   絵を かく ファイル（js_data.js・js_data2.js・js_data3.js・js_pet.js・js_wear.js）が 前の 版と 1バイトも ちがわなければ、くらべる までも なく 同じ 絵
 *   ＝すぐ おわる（--full なら それでも ぜんぶ くらべる）。**tools/smoke.py が 毎回 よぶ**（出て いる 版 origin/main と くらべる＝ちがえば ページエラーに 数える）。
 *
 * きまり「すでに いる 子の 見た目を ことわりなく かえない」を、種類の 見本だけで なく どの 子でも 確かめる 道具。
 * tools/poses.py は 41種の 見本を 絵（PNG）で くらべる。写真から 作った 子は、見本に ない 組み合わせ（耳だけ 立ち耳の ポメラニアン など）に なる。
 * ここは、renderPet・renderPetSide・renderPetBack が 返す SVG の 文字列を、前の 版（--ref）と いまの src/ で くらべる（同じ 文字列 ＝ 同じ 絵）：
 * - 犬ねこ × 耳 7 × 毛 4 × 口もと 3 × しっぽ 6 × 顔の もよう 5 × 足 2 ＝ 10,080 とおり × 色・もようの 組 5 × 3つの むき（normalizeLook を とおす）
 * - 41種の 見本 × きせかえ ぜんぶ × 3つの むき
 * - tools/room3d/looks.json の みため（オーナーの 子 など）× きせかえ なし・トリコロールの マフラー
 * ちがえば、ちがった 組み合わせを 出して 終了コード 1。**見た目を かえる つもりの ときも、前と 後の 絵を オーナーに 見せて きいてから。**
 * うごき・体勢（CSS）は 文字列に 出ない＝tools/poses.py で。3D は tools/room3d/same.py（--looks）。 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const here = path.dirname(new URL(import.meta.url).pathname), root = path.join(here, '..');
const args = process.argv.slice(2), verbose = args.includes('-v'), full = args.includes('--full'), ri = args.indexOf('--ref'), ref = ri >= 0 ? args[ri + 1] : 'HEAD';
const FILES = ['js_data.js', 'js_data2.js', 'js_data3.js', 'js_pet.js', 'js_wear.js'];
const hash = s => createHash('sha1').update(s).digest('base64');

/* その 版の データと 絵の 関数を 1つの 入れものに 読む。read(f)＝ファイルの 中身 */
function load(read, label){
  const ctx = vm.createContext({ console, __hash: hash });
  let src = '';
  for (const f of FILES){
    try { src += read(f) + '\n'; } catch (e){ console.log(`  （${label}に src/${f} が ない）`); }
  }
  vm.runInContext(src + `
;globalThis.__app = {
  ENUMS, BREEDS, WEAR: typeof WEAR === 'undefined' ? [] : WEAR,
  shot(raw, wear){
    const L = normalizeLook(raw), o = wear ? { wear } : {}, out = [__hash(renderPet(L, o))];
    if (typeof renderPetSide === 'function') out.push(__hash(renderPetSide(L, o)));
    if (typeof renderPetBack === 'function') out.push(__hash(renderPetBack(L, o)));
    return out.join(' ');
  }
};`, ctx);
  return ctx.__app;
}
let sha;
try { sha = execFileSync('git', ['-C', root, 'rev-parse', '--verify', ref + '^{commit}'], { encoding:'utf8' }).trim(); }
catch (e){ console.error('しらない コミット：' + ref); process.exit(2); }
const readRef = f => execFileSync('git', ['-C', root, 'show', `${sha}:src/${f}`], { encoding:'utf8', maxBuffer:64 << 20, stdio:['ignore', 'pipe', 'ignore'] }),
  readNow = f => fs.readFileSync(path.join(root, 'src', f), 'utf8');
// 絵を かく ファイルが ぜんぶ 同じなら、同じ 入力に 同じ 文字列を 返す（時刻・乱数を つかわない）＝くらべる までも ない
if (!full){
  const changed = FILES.filter(f => { let a = null, b = null; try { a = readRef(f); } catch (e){} try { b = readNow(f); } catch (e){} return a !== b; });
  if (!changed.length){
    console.log(`all ok：絵を かく ファイル ${FILES.length}つは くらべる 版 ${ref}（${sha.slice(0, 12)}）と 1バイトも ちがわない＝2D の 絵は 同じ（ぜんぶ くらべるなら --full）`);
    process.exit(0);
  }
  console.log(`かわった ファイル：${changed.map(f => 'src/' + f).join('・')} → 2D の 絵を ぜんぶ くらべる`);
}
const A = load(readRef, 'くらべる 版'), B = load(readNow, 'いまの 版');

const t0 = Date.now();
let n = 0, diff = 0; const shown = [];
const same = (label, raw, wear) => {
  n++;
  let a, b;
  try { a = A.shot(raw, wear); } catch (e){ a = 'ERR ' + e.message; }
  try { b = B.shot(raw, wear); } catch (e){ b = 'ERR ' + e.message; }
  if (a === b) return;
  diff++;
  if (shown.length < 40){
    const pa = a.split(' '), pb = b.split(' '), v = ['正面', 'よこ', 'うしろ'].filter((_, i) => pa[i] !== pb[i]);
    shown.push(`  ちがう：${label}（${a.startsWith('ERR') || b.startsWith('ERR') ? (a.startsWith('ERR') ? 'くらべる 版 ' + a : 'いま ' + b) : v.join('・')}）`);
  }
};

/* 1. みための 組み合わせ ぜんぶ（いまの 版の 値。前の 版に ない 値は normalizeLook が その 種類の 見本に 直す＝ちがいに 出る） */
const E = B.ENUMS;
const SETS = [
  ['1色', { main:'#C9A27A' }, {}],
  ['せなかだけ・足先・しっぽの 先', { main:'#D3A064', body:'#5D6A80', tail:'#5D6A80', chest:'#F4E3C8', paws:'#FFFFFF', face:'#F4E3C8', tailTip:'#FFFFFF' }, { brows:'#F8EAD5' }],
  ['しま・はんてん・マスク', { main:'#8E8A85', face:'#FFFFFF', chest:'#FFFFFF', paws:'#FFFFFF', ear:'#4A3530' }, { stripes:'#3D4047', spots:'#6A4528', mask:'#4A3B33' }],
  ['ぶち・くら', { main:'#F7F3EE', eye:'#74AEE0', nose:'#F0A0AA' }, { patchL:'#E7964C', patchR:'#2E292B', bodyPatch:true, saddle:'#2F2A2B' }],
  // 頭と からだが ほとんど 同じ 色（写真から 読みとった 子に 多い。オーナーの 子 だいずも この 形）：色の「ちがう／同じ」で 分かれる 絵（せなかだけ など）が、ちかい 色でも かわらないか
  ['頭と からだが ちかい 色・むね・足先', { main:'#B9B4AE', body:'#C4C0BA', tail:'#C4C0BA', ear:'#A9A39C', chest:'#EDEAE6', paws:'#FFFFFF', face:'#EDEAE6' }, {}],
];
for (const species of ['dog', 'cat']) for (const ear of E.ear) for (const coat of E.coat) for (const muzzle of E.muzzle) for (const tail of E.tail) for (const face of E.face) for (const legs of E.legs)
  for (const [nm, colors, marks] of SETS)
    same(`${species}/${ear}/${coat}/${muzzle}/${tail}/${face}/${legs}・${nm}`, { species, breedId:species === 'cat' ? 'mix_cat' : 'mix_dog', ear, coat, muzzle, tail, face, legs, colors, marks }, null);
const n1 = n, d1 = diff;

/* 2. 41種の 見本 × きせかえ ぜんぶ（1つずつ）と きせかえ なし */
const wearOf = w => ({ head:null, face:null, neck:null, [w.slot]:w.id });
for (const b of B.BREEDS){
  const raw = Object.assign({ species:b.sp, breedId:b.id }, b.look);
  same(`${b.id}・きせかえ なし`, raw, null);
  for (const w of B.WEAR) same(`${b.id}・${w.id}`, raw, wearOf(w));
}
const n2 = n - n1, d2 = diff - d1;

/* 3. 種類の 見本に ない みため（オーナーの 子 など）。見本と 同じ 形の 種類の 名前でも、値が ちがえば べつの 絵 */
let n3 = 0, d3 = 0;
const lf = path.join(root, 'tools', 'room3d', 'looks.json');
if (fs.existsSync(lf)){
  const scarf = B.WEAR.find(w => w.id === 'scarf_tri'), before = [n, diff];
  for (const o of JSON.parse(fs.readFileSync(lf, 'utf8'))){
    same(`looks.json「${o.name}」`, o.look, null);
    if (scarf) same(`looks.json「${o.name}」・scarf_tri`, o.look, wearOf(scarf));
    for (const w of B.WEAR.filter(w => w.slot === 'head').slice(0, 6)) same(`looks.json「${o.name}」・${w.id}`, o.look, wearOf(w));
  }
  n3 = n - before[0]; d3 = diff - before[1];
}

if (shown.length) console.log(shown.join('\n') + (diff > shown.length ? `\n  …ほか ${diff - shown.length}` : ''));
console.log(`くらべる 版 ${ref}（${sha.slice(0, 12)}）：組み合わせ ${n1}（ちがう ${d1}）・41種 × きせかえ ${n2}（ちがう ${d2}）・looks.json ${n3}（ちがう ${d3}）　${((Date.now() - t0) / 1000).toFixed(1)}秒`);
console.log(diff ? `NG：2D の 絵が ${diff} こ ちがう（見た目を かえる つもりなら、前と 後の 絵を オーナーに 見せて きいてから）` : 'all ok：2D の 絵（SVG）は ぜんぶ 前の 版と 同じ');
process.exit(diff ? 1 : 0);
