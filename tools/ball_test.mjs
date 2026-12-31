/* ボールの 道すじ（src/js_ball.js）を 数で 確かめる（2027-01-01）。
 *   node tools/ball_test.mjs [回数] [-v]     （回数を 書かなければ 600＝20秒ほど）
 * おへやの ひろさ 5〜9 × 家具の 置き方（はじめの まま・でたらめ）× おきもの 0〜8こ × 季節の 置きもの × ほかの 子 0〜2ひき × 見て いる むき（2D の 4つ・3D の でたらめな 角）で
 * 1かいの あそび（はじめの ボール → 3回 けって おいかける）を たくさん つくって 見る：
 *   ぜったい（1回でも あれば NG）：家具・お皿・おきもの・ほかの 子に かさなって とまる／道すじが それを とおりぬける／ゆかの 外／うちのこの むきから 52度より 大きく それる／数で ない 値
 *   わりあい（ふつうの おへやで 上限を こえたら NG）：見えない ところに とまる・けって すぐ はねかえって うしろへ もどる・はねかえって うちのこを とおりぬける
 * **ものさしは、直す ところ（js_ball.js の 数・js_app.js の Ball.SHAPE）から とらない**：大きさは 3D の 形（tools/room3d/oki_test.mjs -v）と 2D の 絵から とった べつの 数（REAL）・
 * 角の 上限も ここに 書く。だから 数を ゆるめたら ここで 落ちる。前の きめ方（2026-12-31 まで）も 同じ ものさしで 数えて ならべる */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const here = path.dirname(new URL(import.meta.url).pathname), src = f => fs.readFileSync(path.join(here, '..', 'src', f), 'utf8');
const cx = vm.createContext({ Math, Infinity, isFinite, Number, Object, Array, String });
const pre = s => s.split('/* ----- ここから 下は 絵')[0];
vm.runInContext([src('js_data.js'), src('js_data2.js'), src('js_data3.js'), pre(src('js_pet.js')), src('js_ball.js')].join('\n')
  + '\n;globalThis.G = { BallPath, segDist, FURN, FURN_BY_ID, furnDefault, furnClash, OKI, OKI_BY_ID, roomItem };', cx);
const { BallPath:B, segDist, FURN, furnDefault, furnClash, OKI, roomItem } = cx.G;
/* 道すじに わたす 数は アプリ（js_app.js の Ball.SHAPE）の まま 読む */
const app = src('js_app.js'), m = app.match(/\n {2}SHAPE:\{[\s\S]*?\n {2}\},\n/);
if (!m) throw new Error('js_app.js に Ball.SHAPE が ない');
vm.runInContext('globalThis.SHAPE = ({' + m[0] + '}).SHAPE;', cx);
const SHAPE = cx.SHAPE;

/* じっさいの 大きさ（まんなか からの きょり）：r＝ゆかの 上（3D の 形の よこ はばの 半分。まるめで 少し 小さく） */
const REAL = { bed:.85, bowl:.37, plant:.2, lamp:.2, deco:.36, mate:.4, bear:.25, toybox:.4, table:.41, shelf:.5, tower:.48, sofa:.89, house:.54, bigplant:.36 };
/* 2D の 絵：[はば（--cw の 倍）, 絵の たて÷よこ, 見えて いる わりあい（左右の よはくを のぞく）, 足もとが 絵の 下から 何割か]（head.html の .plant など・js_features.js の OKI_ART） */
const oa = src('js_features.js').match(/const OKI_ART = \{[\s\S]*?\n\};/)[0], PIC = { plant:[.46, 100 / 60, .7, .05], lamp:[.38, 120 / 50, .5, .055] };
for (const o of OKI){ const vb = oa.match(new RegExp("\\n  " + o.id + ":\\['0 0 (\\d+) (\\d+)'")); PIC[o.id] = [o.w, vb[2] / vb[1], .85, .04]; }
const TALL = id => PIC[id][1];
const MAX_TURN = 52;   /* オーナーの 声「向いてる方向からしてあり得ない方」：むいて いる ほうから これより それない */

const N = +(process.argv.slice(2).find(a => /^\d+$/.test(a)) || 600), verbose = process.argv.includes('-v');
let seed = 20270101;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const half = n => Math.floor(rnd() * (n * 2 + 1)) / 2;
function layout(n, wild, okis){
  let F = furnDefault(n);
  if (wild) for (let t = 0; t < 400; t++){
    const G = {}; let good = true;
    for (const f of FURN){ let p; let k = 0; do { p = [half(n), half(n)]; } while ((p[0] < f.m || p[1] < f.m || p[0] > n - f.m || p[1] > n - f.m || Object.keys(G).some(q => furnClash(f, p, roomItem(q), G[q]))) && ++k < 60); if (k >= 60){ good = false; break; } G[f.id] = p; }
    if (good){ F = G; break; }
  }
  const W = Object.assign({}, F), out = [];
  for (const o of OKI.slice().sort(() => rnd() - .5).slice(0, okis)) for (let k = 0; k < 60; k++){
    const p = [half(n), half(n)];
    if (p[0] < o.m || p[1] < o.m || p[0] > n - o.m || p[1] > n - o.m || Object.keys(W).some(q => furnClash(o, p, roomItem(q), W[q]))) continue;
    W[o.id] = p; out.push([o, p]); break;
  }
  return { F, okis:out };
}
function things(n, L, deco, mates){
  const T = [], X = [], put = (list, u, v, id) => { list.forEach(o => T.push(Object.assign({ u, v }, o))); X.push({ id, u, v, r:REAL[id] }); };
  put(SHAPE.bed, ...L.F.bed, 'bed'); put(SHAPE.plant, ...L.F.plant, 'plant'); put(SHAPE.lamp, ...L.F.lamp, 'lamp');
  { /* お皿は 子の 数だけ ならぶ（js_app.js の Bowls.cells） */
    const c = L.F.bowl, ax = Math.min(c[0], n - c[0]) <= Math.min(c[1], n - c[1]) ? 1 : 0, h = mates / 2 * .66, mid = mates ? Math.max(.4 + h, Math.min(Math.max(.4 + h, n - .4 - h), c[ax])) : c[ax];
    for (let i = 0; i <= mates; i++){ const p = c.slice(); p[ax] = mid + (i - mates / 2) * .66; put(SHAPE.bowl, ...p, 'bowl'); } }
  for (const [o, p] of L.okis) put(SHAPE.oki(o, TALL(o.id)), ...p, o.id);
  if (deco){ const c = [[n * .4, .55], [n * .62, .55], [.55, n * .3], [.55, n * .72], [n * .22, .55], [n * .8, .55]].find(q => T.every(o => Math.hypot(q[0] - o.u, q[1] - o.v) > .9)); if (c) put(SHAPE.deco, ...c, 'deco'); }
  for (let i = 0; i < mates; i++) put(SHAPE.mate, .7 + rnd() * (n - 1.4), .7 + rnd() * (n - 1.4), 'mate');
  return { T, X };
}
/* 2D の 絵で、ボールの まんなかが 手前の ものの 絵の うしろに なるか（ななめの おへや：よこ＝左右の 差 × .5・たて＝手前へ × .25〈--cw の 倍〉。e＝見て いる 人の ほう） */
function covered(X, e, u, v){
  const S2 = Math.SQRT1_2, at = (a, b) => [(a * e.v - b * e.u) * S2, (a * e.u + b * e.v) * S2 / 2], [bx, by] = at(u, v);
  return X.some(o => { const p = PIC[o.id]; if (!p) return false; const [x, y] = at(o.u, o.v), h = p[0] * p[1]; return y > by + .01 && Math.abs(bx - x) < p[0] * p[2] / 2 && by - .135 > y - h * (.92 - p[3]) && by - .135 < y; });
}
const RB = .185;   /* ボールの 半径（3D の 玉 .19。まるめで 少し 小さく） */
const inside = (o, u, v, r) => o.r > 0 && Math.hypot(u - o.u, v - o.v) < o.r + r - 1e-6;
const deg = (a, b) => Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / ((Math.hypot(...a) * Math.hypot(...b)) || 1)))) * 180 / Math.PI;
const SIG = 1 / Math.SQRT2, D2 = [[SIG, SIG], [SIG, -SIG], [-SIG, -SIG], [-SIG, SIG]];

/* 前の きめ方（js_app.js の aim ＋ 3D の「カメラの がわへ .66」） */
function before(n, eye, from){
  const Y0 = 46, len = o => o * 1.35 * 100 / (46 * n), hw = (y, m) => Math.max(0, 50 - Math.abs(y - (Y0 + 25)) * 2 - m), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const px = 50 + 50 * (from.u - from.v) / n, a = rnd(), ty = Y0 + 25 + (rnd() - .45) * 26, w = hw(ty, len(9));
  let tx = 50 + (a * 2 - 1) * w; if (Math.abs(tx - px) < len(18)) tx = px > 50 ? tx - len(28) : tx + len(28); tx = clamp(tx, 50 - w, 50 + w);
  const s = (ty - Y0) * n / 25, d = (tx - 50) * n / 50, u = (s + d) / 2, v = (s - d) / 2;
  return { to:{ u:clamp(u + eye.u * .66, .3, n - .3), v:clamp(v + eye.v * .66, .3, n - .3) }, stand:{ u, v } };
}

const zero = () => ({ kicks:0, over:0, cross:0, out:0, turn:0, nan:0, hid:0, pic:0, pics:0, thru:0, soon:0, back:0, stuck:0, body:0, wall:0, hit:0, len:[], run:[] });
const rows = {}, bad = [];
let most = 0;
for (const mode of ['まえ', 'いま']) for (const kind of ['はじめの 置き方', 'でたらめな 置き方', 'ものだらけ']){
  const R = rows[mode + '：' + kind] = zero();
  for (let t = 0; t < N; t++){
    const n = 5 + t % 5, wild = kind !== 'はじめの 置き方', full = kind === 'ものだらけ', L = layout(n, wild, full ? 8 : wild ? Math.floor(rnd() * 4) : 0);
    const { T, X } = things(n, L, full || (wild && rnd() < .5), full ? 2 : wild ? Math.floor(rnd() * 3) : 0);
    const flat = rnd() < .5, e = flat ? D2[Math.floor(rnd() * 4)] : (() => { const w = rnd() * Math.PI * 2; return [Math.sin(w), Math.cos(w)]; })();   /* flat＝2D */
    const eye = { u:e[0], v:e[1], t:Math.tan((flat ? 30 : 10 + rnd() * 65) * Math.PI / 180) };
    if (!flat){ /* 3D：近い カメラ（マスごとに 見る むきが ちがう） */ const h = 28 * Math.cos(Math.atan(eye.t)); eye.at = (u, v) => { const x = n / 2 + e[0] * h - u, y = n / 2 + e[1] * h - v, l = Math.hypot(x, y); return { u:x / l, v:y / l, t:(1 + h * eye.t) / l }; }; }
    let pet = { u:.35 + rnd() * (n - .7), v:.35 + rnd() * (n - .7) }, a = rnd(), b = rnd(), ball, prev = null;
    if (mode === 'いま'){ const t0 = performance.now(); ball = B.drop(n, T, eye, pet, a, b); most = Math.max(most, performance.now() - t0);
      if (X.some(o => inside(o, ball.u, ball.v, RB)) || !(ball.u >= B.R && ball.v >= B.R && ball.u <= n - B.R && ball.v <= n - B.R)){ R.over++; bad.push(['はじめの ボール', n, ball]); } }
    for (let i = 0; i < 3; i++){
      if (i){ a = rnd(); b = rnd(); }
      const k = mode === 'いま' ? B.kick(n, T, eye, pet, ball, a, b) : before(n, eye, pet), to = k.to, from = ball;
      R.kicks++;
      if (![to.u, to.v, k.stand.u, k.stand.v].every(Number.isFinite)) R.nan++;
      if (X.some(o => inside(o, to.u, to.v, RB))) { R.over++; if (mode === 'いま') bad.push(['かさなる', n, to]); }
      if (to.u < B.R || to.v < B.R || to.u > n - B.R || to.v > n - B.R) R.out++;
      if (B.hidden(T, eye, to.u, to.v)) R.hid++;
      if (flat){ R.pics++; if (covered(X, eye, to.u, to.v)) R.pic++; }
      { const f = [to.u - k.stand.u, to.v - k.stand.v], l = Math.hypot(...f) || 1; if ((f[0] * eye.u + f[1] * eye.v) / l < -.45) R.body++; }
      const at = k.at || (from ? [[from.u, from.v], [to.u, to.v]] : null);
      if (at && from){
        if (X.some(o => !inside(o, from.u, from.v, RB) && at.some((q, j) => j && segDist(o.u, o.v, at[j - 1], q) < o.r + RB - 1e-6))){ R.cross++; if (mode === 'いま') bad.push(['とおりぬける', n, at]); }
        const f = [from.u - pet.u, from.v - pet.v], first = Math.hypot(at[1][0] - from.u, at[1][1] - from.v), ang = deg(f, [at[1][0] - at[0][0], at[1][1] - at[0][1]]);
        if (at.length > 2 && first < .02) R.stuck++;   /* ものに ぴったり ついた ところから その ものへ けった＝その場で はねかえる（むきは はかれない） */
        else if (ang > MAX_TURN + .5){ R.turn++; if (mode === 'いま') bad.push(['むき', n, ang]); }
        if (mode === 'いま' && at.some((q, j) => j > 1 && segDist(pet.u, pet.v, at[j - 1], q) < .5)) R.thru++;
        if (at.length > 2 && first < .5){ R.soon++; if ((to.u - from.u) * f[0] + (to.v - from.v) * f[1] < 0) R.back++; }
        R.wall += k.wall > 0 ? 1 : 0; R.hit += k.hit > 0 ? 1 : 0;
        R.len.push(at.reduce((s, q, j) => s + (j ? Math.hypot(q[0] - at[j - 1][0], q[1] - at[j - 1][1]) : 0), 0));
      }
      R.run.push(Math.hypot(k.stand.u - pet.u, k.stand.v - pet.v));
      pet = k.stand; ball = to;
    }
  }
}
const pc = (x, k) => (x / k * 100).toFixed(2) + '%', mid = a => { a.sort((x, y) => x - y); return a.length ? [.1, .5, .9].map(q => a[Math.floor(a.length * q)].toFixed(1)).join('/') : '-'; };
for (const [k, r] of Object.entries(rows))
  console.log(`${k}（${r.kicks}回）\n    かさなって とまる ${pc(r.over, r.kicks)}・道すじが とおりぬける ${pc(r.cross, r.kicks)}・むきから ${MAX_TURN}°より それる ${pc(r.turn, r.kicks)}・ゆかの 外 ${r.out}・数で ない ${r.nan}`
    + `\n    2D の 絵の うしろ ${pc(r.pic, r.pics)}・ものの うしろに かくれる（大きめに 見て） ${pc(r.hid, r.kicks)}・うちのこの かげ ${pc(r.body, r.kicks)}・はねかえって うちのこを とおる ${pc(r.thru, r.kicks)}・けって すぐ（.5マス まで）はねかえる ${pc(r.soon, r.kicks)}・そのまま うしろへ もどる ${pc(r.back, r.kicks)}・その場で はねかえる ${r.stuck}・かべで はねる ${pc(r.wall, r.kicks)}・もので はねる ${pc(r.hit, r.kicks)}・ころがる ${mid(r.len)}・うちのこが はしる ${mid(r.run)} マス`);
/* 同じ 乱数なら 同じ（2D と 3D・くらべる 道具の ため）・へんな 入力でも とまらない */
{ const { T } = things(6, layout(6, false, 0), false, 0), eye = { u:SIG, v:SIG, t:.577 }, p = { u:3, v:3 }, q = { u:3.6, v:3 };
  if (JSON.stringify(B.kick(6, T, eye, p, q, .3, .7)) !== JSON.stringify(B.kick(6, T, eye, p, q, .3, .7))) bad.push(['同じ 乱数で ちがう']);
  for (const [a, b] of [[0, 0], [1, 1], [0, .9999999], [.9999999, 0]]) for (const bp of [p, q, { u:.24, v:.24 }, { u:5.76, v:5.76 }, { u:0, v:6 }]){
    const k = B.kick(6, T, eye, p, bp, a, b); if (![k.to.u, k.to.v, k.stand.u, k.stand.v].every(Number.isFinite)) bad.push(['はしの 値', a, b, bp]); } }
const now = Object.entries(rows).filter(([k]) => k.startsWith('いま')).map(([, r]) => r);
const NG = now.some(r => r.over || r.cross || r.turn || r.out || r.nan) || bad.length;
/* わりあいの 上限（ふつうの おへや＝はじめの 置き方・でたらめな 置き方。ものだらけ は 上限を ゆるく）。回数が 少ない ときの ぶれは ゆるす（めやすの 3つぶん） */
const more = (c, k, lim) => c > lim * k + 3 * Math.sqrt(lim * k) + 1, LOOSE = [];
now.forEach((r, i) => {
  const name = ['はじめの 置き方', 'でたらめな 置き方', 'ものだらけ'][i], full = i === 2;
  for (const [what, c, k, lim] of [['2D の 絵の うしろに とまる', r.pic, r.pics, full ? .09 : i ? .008 : .002], ['ものの うしろに とまる', r.hid, r.kicks, full ? .1 : .006], ['うちのこの かげに とまる', r.body, r.kicks, full ? .05 : .005],
    ['けって すぐ うしろへ もどる', r.back, r.kicks, full ? .06 : i ? .01 : .002], ['その場で はねかえる', r.stuck, r.kicks, full ? .01 : .0005], ['はねかえって うちのこの いた ところを とおる', r.thru, r.kicks, full ? .1 : .03]])
    if (more(c, k, lim)) LOOSE.push(`${name}：${what} ${pc(c, k)}（${pc(lim, 1)} まで）`);
});
for (const l of LOOSE) console.log('NG：わりあいが 大きい：' + l);
if (NG) console.log('NG', bad.length, JSON.stringify(bad.slice(0, verbose ? 40 : 6)));
console.log('はじめの ボールを きめる 時間（いちばん 長い）', most.toFixed(1) + 'ms');
console.log(NG || LOOSE.length ? 'FAILED' : 'all ok');
process.exit(NG || LOOSE.length ? 1 : 0);
