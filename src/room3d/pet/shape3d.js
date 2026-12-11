/* 3D の おへや：うちのこの からだの 形（docs/ROOM3D_DESIGN.md 7章）
 *
 * normalizeLook を とおした look から、大きさ・ほねの 場所・きょりの 関数（SDF）・ポーズの 数を 組み立てる。
 * 種類ごとの if では なく、look の 値で きめる：
 *   犬・ねこ（からだの 太さ・頭の 大きさ・足の 太さ）／足の 長さ（legs）／毛の 形（coat＝からだの りんかく）／
 *   くびまわりの 毛（ruff：'big'＝小さい 耳で ふわふわ・長い毛〈ポメラニアン・ペルシャ〉、'mid'＝そのほかの ふわふわ・長い毛・巻き毛、'none'＝なめらかな 毛）。
 * ポメラニアン（犬・ふつうの 足・ふわふわ・小さい 耳）の 数は だんかい 2 まで（r4）と 同じ（見た目を かえない＝tools/room3d/same.py で くらべる）。
 * ポメラニアンは、みための 値が 見本と ちがう 子も この 形で 作る（下の look3D。2026-12-04）。
 *
 * くびに なにも つけて いない ときの えりの 毛（maneSmoothBare・manePuffBare）は、頭の 下まで もり上げる（2026-12-11。下の BARE。オーナーの 声「マフラーを外した時の首が気になるね」から。ポメラニアンも＝「r4 の 形」の きまりの、ここだけの れいがい）。
 *
 *   makeShape(look) → Z：{ cat, short, coat, ruff, UP, HR, HEAD, BC, BR, S0, MID, LEGS, RING, …（形）, coreD・torsoPuff・maneSmooth …（SDF）, lieDrop・STRIDE …（ポーズ） }
 * 座標：y が 上、あたまは +z、足の うらが y = 0、+x は うちのこの 左。 */
import * as T from 'three';
import * as V2 from './pet3d_v2.js';
import { smin, sdEll, sdCone } from './kit3.js';

const { SS, clamp, puffField, fleeceField } = V2.__v3;

export const ANK = .056, CELL = { torso: .016, mane: .0215, tail: .02 };
export const PID = { head: 1, earL: 2, earR: 3, band: 4, mane: 5, torso: 6, tail: 7, knot: 2, endA: 3, endB: 7 };
const UP0 = .07;   // ふつうの 足の 高さ（しっぽの 毛玉の 形は この 高さで 書いて ある）

/* 3D に する みため：ポメラニアン（犬）は、耳・毛・しっぽ・足の 値に かかわらず、だんかい 2 まで（r4）の 形で 作る（2026-12-04）。
 * ＝小さい 耳・ふわふわの 毛・ふさふさの しっぽ・ふつうの 足。からだと 足の ぬり方も r4 と 同じ（からだの 色と むねの 明るい 色だけ＝足先の 色・せなかだけは ぬらない。
 * uchinoko3d.js の plain）。口もとの 長さ・色は その 子の もの（r4 も そう だった）。
 * r4 が かいて いなかった もの（顔の もよう〈顔の 下 lower いがい〉・まゆ・ぶち・マスク・しっぽの 先の 色・からだの もよう〈くら・ぶち・しま・はんてん〉）は、
 * r4 では だれにも 見せて いないので、その 子の みための とおりに かく（からだに もようの ある 子は、足先の 色・せなかだけも ぬる）。
 * わけ：r4 は ポメラニアンを この 形 1つで 作って いて、オーナーに 見て もらって「これで よい」と 決まったのは この 形。だんかい 3（r5）で みためから 形を 作る ように した とき、
 * 写真の 読みとりで 耳が 立ち耳（pointy）に なって いた 子（だいず）の 3D が、ことわりなく 大きな 立ち耳に かわって しまった。
 * **すでに 見せた 子の 形を かえない**＝かえたい ときは、前と 後の 絵を 見せて オーナーに きいてから（docs/PROJECT.md 5章「3D の おへや」・docs/ROOM3D_DESIGN.md 5章）。
 * うちのこを 作る 入口（uchinoko3d.js の makePet3D）で 1回だけ とおす＝頭・しっぽ・きせかえも この みためで 作る。2D の 絵・セーブは さわらない */
export const isPome = L => !!L && L.species === 'dog' && L.breedId === 'pomeranian';
export const look3D = L => (isPome(L) && (L.ear !== 'small' || L.coat !== 'fluffy' || L.tail !== 'plume' || L.legs !== 'normal'))
  ? Object.assign({}, L, { ear: 'small', coat: 'fluffy', tail: 'plume', legs: 'normal' }) : L;

const V3 = a => new T.Vector3(a[0], a[1], a[2]);
const _a = new T.Vector3(), _b = new T.Vector3();
// 2本の ほねの IK：つけね j・足首の まと tgt・長さ a, b・まげる むき pole → まんなかの 関節 mid（tgt は とどく はんいに 直す）
export function ik2(j, tgt, a, b, pole, mid){
  _a.subVectors(tgt, j); const d = _a.length() || 1e-6; _a.multiplyScalar(1 / d);
  const dc = clamp(d, Math.abs(a - b) + .012, (a + b) * .992);
  const ca = clamp((a * a + dc * dc - b * b) / (2 * a * dc), -1, 1), sa = Math.sqrt(1 - ca * ca);
  _b.copy(pole).addScaledVector(_a, -pole.dot(_a)); if (_b.lengthSq() < 1e-8) _b.set(0, 0, 1).addScaledVector(_a, -_a.z); _b.normalize();
  mid.copy(j).addScaledVector(_a, a * ca).addScaledVector(_b, a * sa);
  tgt.copy(j).addScaledVector(_a, dc);
  return mid;
}
// 足先の まと p を、つけね j から とどく ところ（長さ len）まで よせる（高さは そのまま・よこの きょりを ちぢめる）
function reach(j, p, len){
  const dx = p[0] - j[0], dy = p[1] - j[1], dz = p[2] - j[2], h = Math.hypot(dx, dz), hm = Math.sqrt(Math.max(0, len * len - dy * dy));
  if (h <= hm) return p;
  const k = hm / (h || 1);
  return [j[0] + dx * k, p[1], j[2] + dz * k];
}

export function makeShape(L){
  const cat = L.species === 'cat', short = L.legs === 'short', coat = L.coat;
  const ruff = coat === 'smooth' ? 'none' : L.ear === 'small' && coat !== 'curly' ? 'big' : 'mid';

  /* ===== 大きさと ほねの 場所（立った ポーズ） ===== */
  const UP = short ? -.03 : UP0;                              // 足の 長さの ぶん（2D の よこむきの 絵と 同じ くらい、おなかの 下に 足が 見える 高さ）
  const HR = cat ? [.41, .335, .35] : [.40, .34, .355], HEAD = [0, .835 + UP, .31];
  // ねこは からだが ほそく・すこし みじかい。みじかい 足の 子は からだが 長い（うしろへ のびる＝むねの 場所は かえない）
  const kx = cat ? .92 : 1, ky = cat ? .92 : 1, kz = (cat ? .95 : 1) * (short ? 1.1 : 1), kl = cat ? .9 : 1, kp = cat ? .92 : 1;
  const BR = [.285 * kx, .245 * ky, .385 * kz], back = BR[2] - .385, zb = -2 * back;   // back＝からだの まんなかの ずれ・zb＝おしりの がわ（うしろ足・しっぽ）の ずれ
  const BC = [0, .385 + UP, -.05 - back];                     // からだの まんなかと 半径（BR）
  const S0 = new T.Vector3(0, .33 + UP, .19), MID = new T.Vector3(0, .40 + UP, -.03 - back);   // むねの 軸（かたの あいだ）・こしの 軸（せなかの まんなか）
  const HN_R = [.115 * kx, .15, .145];                        // おしりの ふくらみ（ふともも）
  // かたの ふくらみ（えりの 毛の 下で からだが ほそく 見えない ように。毛の ない 子は むねの まるみ だけ）
  const SH = [0, .405 + UP, .09], SH_R = [ruff === 'big' ? .4 * kx : BR[0] + (ruff === 'mid' ? .05 : .012), .24 * ky, .25];
  const LA = short ? [.135, .113, .142, .12] : [.19, .16, .2, .17], kleg = short ? .71 : 1;   // 足の ほねの 長さ（前の 上・下、うしろの 上・下）と、ふつうの 足との くらべ
  const LEGS = [0, 1, 2, 3].map(i => {
    const s = i % 2 ? -1 : 1, hind = i >= 2;
    const Lg = hind ? { j0: [s * .15 * kx, .33 + UP, -.24 + zb], foot: [s * .14 * kx, ANK, -.25 + zb], a: LA[2], b: LA[3], r: [.1 * kl, .072 * kl, .054 * kl], pole: [0, 0, -1], pawR: [.074 * kp, .047 * kp, .086 * kp] }
      : { j0: [s * .125 * kx, .33 + UP, .19], foot: [s * .12 * kx, ANK, .205], a: LA[0], b: LA[1], r: [.088 * kl, .068 * kl, .054 * kl], pole: [0, 0, 1], pawR: [.078 * kp, .048 * kp, .09 * kp] };
    const mid = new T.Vector3(), foot = V3(Lg.foot);
    ik2(V3(Lg.j0), foot, Lg.a, Lg.b, V3(Lg.pole), mid);
    Lg.j1 = mid.toArray(); Lg.j2 = foot.toArray();
    Lg.paw = [Lg.j2[0], Lg.pawR[1], Lg.j2[2] + .03];
    Lg.s = s; Lg.hind = hind; Lg.hn = hind ? [s * .18 * kx, .30 + UP, -.215 + zb] : null;
    return Lg;
  });

  /* ===== からだと 足の 形（SDF） ===== */
  const coreD = (x, y, z) => {
    let d = sdEll(x - BC[0], y - BC[1], z - BC[2], BR[0], BR[1], BR[2]);
    if (z > -.2) d = smin(d, sdEll(x - SH[0], y - SH[1], z - SH[2], SH_R[0], SH_R[1], SH_R[2]), .07);
    if (z < .05) for (const Lg of LEGS) if (Lg.hn) d = smin(d, sdEll(x - Lg.hn[0], y - Lg.hn[1], z - Lg.hn[2], HN_R[0], HN_R[1], HN_R[2]), .06);
    return d;
  };
  const legParts = (Lg, x, y, z, out) => {
    out[0] = sdCone(x, y, z, Lg.j0, Lg.j1, Lg.r[0], Lg.r[1]); out[1] = sdCone(x, y, z, Lg.j1, Lg.j2, Lg.r[1], Lg.r[2]);
    out[2] = sdEll(x - Lg.paw[0], y - Lg.paw[1], z - Lg.paw[2], Lg.pawR[0], Lg.pawR[1], Lg.pawR[2]);
    return out;
  };
  const _lp = [0, 0, 0], yLeg = .52 + UP;
  const legD = (Lg, x, y, z) => {
    if (y > yLeg || ((x > 0) !== (Lg.s > 0) && Math.abs(x) > .12) || Math.abs(z - Lg.j0[2]) > .34) return 1;   // とおい ところは 計算しない
    legParts(Lg, x, y, z, _lp); return smin(smin(_lp[0], _lp[1], .02), _lp[2], .03);
  };
  const torsoSmooth = (x, y, z) => { let d = coreD(x, y, z); for (const Lg of LEGS) d = smin(d, legD(Lg, x, y, z), .05); return d; };
  // 毛の りんかく：ふわふわ＝まるい こぶ、長い毛＝大きく ゆるい こぶ、巻き毛＝こまかい 毛玉、なめらか＝なし
  const bodyPuff = coat === 'fluffy' ? puffField(44, .4) : coat === 'long' ? puffField(30, 1.1) : null, puffAmp = coat === 'fluffy' ? .062 : .046;
  const bodyFleece = coat === 'curly' ? fleeceField(false) : null;
  const torsoPuff = (x, y, z) => {
    const dc = coreD(x, y, z); let dl = 1, d = dc;
    for (const Lg of LEGS){ const q = legD(Lg, x, y, z); if (q < dl) dl = q; d = smin(d, q, .05); }
    if (!bodyPuff && !bodyFleece) return d;
    if (d > .09 || d < -.09) return d;
    // もこもこは からだだけ（足は なめらか）。おなかは ひかえめ
    const wB = SS(dl - dc, -.01, .05);
    if (wB <= 0) return d;
    const ux = (x - BC[0]) / BR[0], uy = (y - BC[1]) / BR[1], uz = (z - BC[2]) / BR[2], l = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1;
    if (bodyFleece) return d - .3 * wB * (bodyFleece(ux / l, uy / l, uz / l).r - 1);
    const amp = puffAmp * wB * (1 - .55 * SS(-uy / l, .3, .8));
    return d - amp * (bodyPuff(ux / l, uy / l, uz / l) - .8);
  };
  // 巻き毛の 明るさ（毛玉の 谷は すこし 暗い）。ほかの 毛は 1
  const coatV = bodyFleece ? (x, y, z) => {
    const ux = (x - BC[0]) / BR[0], uy = (y - BC[1]) / BR[1], uz = (z - BC[2]) / BR[2], l = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1;
    return bodyFleece(ux / l, uy / l, uz / l).v;
  } : null;

  /* ===== くびの わ（マフラー・くびわ）と えりの 毛 =====
   * わ：まんなか c、前が ひくく うしろが 高い かたむき tau。わの 上の 点 ＝ c + a sinθ X + b cosθ F（θ＝0 が 前、+x〈うちのこの 左〉へ まわる）。
   * 毛の ない 子（none）の わは、頭と からだの さかいめを かこむ（頭の すぐ 下） */
  const RG = ruff === 'big' ? { c: [0, .56 + UP, .24], a: .325, b: .285, tau: .27 } : ruff === 'mid' ? { c: [0, .56 + UP, .24], a: .279, b: .25, tau: .27 }
    : { c: [0, .635 + UP, .175], a: .24, b: .2, tau: .478 };
  const ringOf = G => {
    const RING = { c: G.c, a: G.a, b: G.b, hb: .048, U: [0, Math.cos(G.tau), Math.sin(G.tau)], F: [0, -Math.sin(G.tau), Math.cos(G.tau)] };
    return { RING, RU: new T.Vector3(...RING.U),
      ringPt: (th, out = new T.Vector3()) => { const f = RING.b * Math.cos(th); return out.set(RING.a * Math.sin(th), RING.c[1] + f * RING.F[1], RING.c[2] + f * RING.F[2]); },
      // わの 面の 中で 外へ むかう むき
      ringOut: (th, out = new T.Vector3()) => { const nx = RING.b * Math.sin(th), nf = RING.a * Math.cos(th), l = Math.hypot(nx, nf); return out.set(nx / l, nf / l * RING.F[1], nf / l * RING.F[2]); },
      ringTan: (th, out = new T.Vector3()) => { const tx = RING.a * Math.cos(th), tf = -RING.b * Math.sin(th), l = Math.hypot(tx, tf); return out.set(tx / l, tf / l * RING.F[1], tf / l * RING.F[2]); } };
  };
  const NK = ringOf(RG), { RING, ringPt, ringOut, ringTan, RU } = NK;
  // きせかえの わ（くびわ・バンダナ・マフラーが のる ところ）：えりの 毛の ある 子は 上の わ（毛の 上）。毛の ない 子は、上の わだと 頭の 中に かくれるので、
  // むねの 上の ほう（あごの すぐ 下）から うなじへ 上がる 大きな わ（2D の 絵の くびわの 場所。むね・くびの 面から 1.7cm 外・頭に さわらない）
  const WEAR = ruff !== 'none' ? NK : ringOf(cat ? { c: [0, .54 + UP, .15], a: .24, b: .24, tau: .45 } : { c: [0, .55 + UP, .16], a: .25, b: .24, tau: .5 });
  // えり：くびを かこむ 太い わ（前は むねの 前に ひくく、うしろは かたの 上に 高く）。rx・rz＝わの 半径、cy・cz＝まんなか、dy・d2＝前後の 高さ、bk＝うしろの さがり、
  // tr・t2＝太さ、st・sb＝下への のび（うしろは 長い）、amp＝もこもこの 高さ
  const COL = ruff === 'big' ? { rx: .318, rz: .295, cz: .155, cy: .435, dy: .115, d2: .035, bk: .03, tr: .097, t2: .004, st: 1.3, sb: .65, amp: .085 }
    : ruff === 'mid' ? { rx: .272, rz: .262, cz: .16, cy: .45, dy: .1, d2: .03, bk: .03, tr: .08, t2: .003, st: 1.3, sb: .5, amp: .065 } : null;
  /* くびに なにも つけて いない ときの えりの 毛（2026-12-11 オーナーから「マフラーを外した時の首が気になるね」）。
   * くびの きせかえが のる わの 下には、くびの つつ（下の plugD）が ある。きせかえを つけて いる あいだは かくれるが、なにも つけて いないと、頭と えりの 毛の あいだに
   * まっすぐな つつが 見えて いた（タートルネックの ような くび。前からも うしろからも）。2D の 絵は、頭の すぐ 下から えりの 毛。
   * なにも つけて いない ときだけ、えりの 毛の 上がわを のばして 頭の 下まで もり上げる：k＝上への のび（前 kf・よこ ks・うしろ kb）、l＝のびた ぶんを くびの ほうへ かたむける（lf・ls・lb）。
   * のばした えりの てっぺんは、頭の だ円の 中に 入れる（inq＝頭の まんなかからの きょりの わりあいの 2乗。1 が 頭の 表面）：外に のこる ところ（うしろ がわ）は、
   * くびの つつの 上の ほうへ よせる。頭の うしろで てっぺんが 外に のこると、うしろから 見た えりあしに、たいらな でっぱりが 見える。
   * thin＝えりの 中の くびの つつを 細く する ぶん（つつの 上の ふちが 頭の うしろから のぞかない）。
   * もこもこも わの まわりで けさない（きせかえを のせる なめらかな おびが いらない）。**きせかえを つけて いる ときの 形は かえない**（collarD の bare なし・plugD の thin なし・maneSmooth・manePuff は そのまま） */
  const BARE = { kf: 1.8, ks: 2.4, kb: 1.9, lf: .26, ls: .26, lb: .65, inq: .92, thin: .06 };
  const headQ = (x, y, z) => ((x - HEAD[0]) / HR[0]) ** 2 + ((y - HEAD[1]) / HR[1]) ** 2 + ((z - HEAD[2]) / HR[2]) ** 2;   // 頭の だ円の 中なら 1 より 小さい
  const NQ = [0, RING.c[1] + RING.U[1] * .07, RING.c[2] + RING.U[2] * .07];   // くびの つつの 上の まんなか（頭の 中）
  const COLLAR = [];
  if (COL) for (let i = 0, N = 32; i < N; i++){
    const th = i / N * Math.PI * 2, bk = SS(-Math.cos(th), .15, .95);   // うしろ がわ（0〜1）
    // なにも つけて いない とき（BARE）：前（cf）・よこ（cs）・うしろ（cb）の わりあいで、上への のび [5] と、くびの ほうへの かたむき [6]・[7]（外むきの 向き × l）
    const cf = Math.max(0, Math.cos(th)) ** 2, cb = Math.max(0, -Math.cos(th)) ** 2, cs = Math.sin(th) ** 2, ln = BARE.lf * cf + BARE.ls * cs + BARE.lb * cb, rl = Math.hypot(COL.rx * Math.sin(th), COL.rz * Math.cos(th));
    // うしろは すこし ひくく、下へ 長く たらす（うしろから 見て、えりの すそが かたの 高さで そろう＝りょうわきだけ うでの ように たれて 見えない）
    const x0 = COL.rx * Math.sin(th), y0 = COL.cy + UP - COL.dy * Math.cos(th) + COL.d2 * Math.cos(2 * th) - COL.bk * bk, z0 = COL.cz + COL.rz * Math.cos(th), r0 = COL.tr - COL.t2 * Math.cos(2 * th);
    let k = 1 + (BARE.kf - 1) * cf + (BARE.ks - 1) * cs + (BARE.kb - 1) * cb, lx = ln * COL.rx * Math.sin(th) / rl, lz = ln * COL.rz * Math.cos(th) / rl;
    // えりの てっぺん（tx・ty・tz）が 頭の 中に 入って いなければ、くびの つつの 上（NQ）へ むかって、入る ところまで よせる（のび k と かたむき lx・lz を そこから きめなおす）
    let ey = r0 * k, hh = ey * ey / (ey + .06), tx = x0 - lx * hh, ty = y0 + ey, tz = z0 - lz * hh;
    if (headQ(tx, ty, tz) > BARE.inq){
      let lo = 0, hi = 1;
      for (let n = 0; n < 24; n++){ const m = (lo + hi) / 2; if (headQ(tx + (NQ[0] - tx) * m, ty + (NQ[1] - ty) * m, tz + (NQ[2] - tz) * m) > BARE.inq) lo = m; else hi = m; }
      const ux = tx + (NQ[0] - tx) * hi, uy = ty + (NQ[1] - ty) * hi, uz = tz + (NQ[2] - tz) * hi;
      if (uy - y0 > r0 * .8){ ey = uy - y0; k = ey / r0; hh = ey * ey / (ey + .06); lx = (x0 - ux) / hh; lz = (z0 - uz) / hh; }
    }
    COLLAR.push([x0, y0, z0, r0, COL.st + COL.sb * bk, k, lx, lz]);
  }
  function collarD(x, y, z, bare){
    // まわりの 角から 近い 区間（前後 3つずつ）だけ 見る
    const N = COLLAR.length, i0 = Math.round(Math.atan2(x / COL.rx, (z - COL.cz) / COL.rz) / (Math.PI * 2) * N);
    let best = 1e9;
    for (let q = i0 - 3; q < i0 + 3; q++){
      const A = COLLAR[(q % N + N) % N], B = COLLAR[((q + 1) % N + N) % N];
      const bx = B[0] - A[0], by = B[1] - A[1], bz = B[2] - A[2], ax = x - A[0], ay = y - A[1], az = z - A[2];
      const t = clamp((ax * bx + ay * by + az * bz) / (bx * bx + by * by + bz * bz), 0, 1);
      let ey = ay - by * t; if (ey < 0) ey /= A[4] + (B[4] - A[4]) * t;   // 下へは 1.3ばい（うしろは 2ばい ちかく）長い（毛が かたに かぶさる）
      let ex = ax - bx * t, ez = az - bz * t;
      // なにも つけて いない とき：上がわを のばして（ey を わる）、くびの ほうへ かたむける（高い ほど 外へ ずらして はかる。はじまりは なめらかに＝えりの いちばん 太い 線に かどが 出ない）
      if (bare && ey > 0){ const h = ey * ey / (ey + .06); ex += (A[6] + (B[6] - A[6]) * t) * h; ez += (A[7] + (B[7] - A[7]) * t) * h; ey /= A[5] + (B[5] - A[5]) * t; }
      const d = Math.sqrt(ex * ex + ey * ey + ez * ez) - (A[3] + (B[3] - A[3]) * t);
      if (d < best) best = d;
    }
    return best;
  }
  // わの 下の くび（わの 内がわの つつ。上は 頭の 中、下は えりの 毛・からだの 中）
  const plugOff = .03, plugLen = .1;
  function plugD(x, y, z, thin){
    const dy = y - RING.c[1], dz = z - RING.c[2], u = dy * RING.U[1] + dz * RING.U[2], f = dy * RING.F[1] + dz * RING.F[2];
    const ra = RING.a - .037 - (thin || 0), rb = RING.b - .037 - (thin || 0), ax = x / ra, af = f / rb, k0 = Math.sqrt(ax * ax + af * af), k1 = Math.sqrt(ax * ax / (ra * ra) + af * af / (rb * rb)) || 1e-6;
    const dr = k0 * (k0 - 1) / k1, du = Math.abs(u + plugOff) - plugLen, ox = Math.max(dr, 0), ou = Math.max(du, 0);
    return Math.min(Math.max(dr, du), 0) + Math.sqrt(ox * ox + ou * ou) - .02;
  }
  const maneSmooth = COL ? (x, y, z) => smin(collarD(x, y, z), plugD(x, y, z), .05) : plugD;
  const manePuffF = COL ? puffField(coat === 'long' ? 34 : 46, .9) : null, maneFleece = COL && coat === 'curly' ? fleeceField(false) : null;
  const ringDist = (x, y, z) => {   // わの 線までの きょり（おおよそ）
    const dy = y - RING.c[1], dz = z - RING.c[2], u = dy * RING.U[1] + dz * RING.U[2], f = dy * RING.F[1] + dz * RING.F[2];
    const th = Math.atan2(x / RING.a, f / RING.b);
    const ex = x - RING.a * Math.sin(th), ef = f - RING.b * Math.cos(th);
    return Math.sqrt(ex * ex + u * u + ef * ef);
  };
  const maneDir = (x, y, z, out) => {
    const ux = x / .45, uy = (y - .45 - UP) / .3, uz = (z - .15) / .4, l = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1;
    out[0] = ux / l; out[1] = uy / l; out[2] = uz / l; return out;
  };
  const _md = [0, 0, 0];
  const manePuff = !COL ? plugD : (x, y, z) => {
    const d = maneSmooth(x, y, z);
    if (d > .09 || d < -.09) return d;
    const fade = SS(ringDist(x, y, z), .06, .125);
    if (fade <= 0) return d;
    maneDir(x, y, z, _md);
    if (maneFleece) return d - .3 * fade * (maneFleece(_md[0], _md[1], _md[2]).r - 1);
    return d - COL.amp * fade * (manePuffF(_md[0], _md[1], _md[2]) - .8);
  };
  // なにも つけて いない ときの えりの 毛（上の BARE）：頭の 下まで もり上がった えり＋細い くびの つつ（えりの 中に かくれる。頭が かたむいた ときの すき間を うめる）。もこもこは えりの ぜんたいに（わの まわりで けさない）
  const maneSmoothBare = COL ? (x, y, z) => smin(collarD(x, y, z, true), plugD(x, y, z, BARE.thin), .05) : null;
  const manePuffBare = !COL ? null : (x, y, z) => {
    let d = collarD(x, y, z, true);
    if (d < .09 && d > -.09){   // もこもこは えりの 毛だけ（くびの つつは なめらかな まま）
      maneDir(x, y, z, _md);
      d -= maneFleece ? .3 * (maneFleece(_md[0], _md[1], _md[2]).r - 1) : COL.amp * (manePuffF(_md[0], _md[1], _md[2]) - .8);
    }
    return smin(d, plugD(x, y, z, BARE.thin), .05);
  };
  const maneV = maneFleece ? (x, y, z) => { maneDir(x, y, z, _md); return maneFleece(_md[0], _md[1], _md[2]).v; } : null;
  // きせかえの 布が のる 面：えりの 毛（毛の ない 子は くびと むね）
  const drapeD = COL ? maneSmooth : (x, y, z) => smin(plugD(x, y, z), coreD(x, y, z), .03);

  /* ===== しっぽ（ふさふさの 毛玉。おしりの 上から せなかへ かぶさる）=====
   * 形は ふつうの 足の 高さ（UP0）・ふつうの 長さの からだで 書いて ある。作ってから つけね（TAIL_PIVOT0）を 原点に して、その子の つけね（TAIL_PIVOT）に つける */
  const TAIL_PIVOT0 = [0, .47 + UP0, -.40], TAIL_PIVOT = [0, .47 + UP, -.40 + zb];
  const tailSmooth = (x, y, z) => { y -= UP0; return smin(smin(sdEll(x, y - .52, z + .42, .085, .1, .085), sdEll(x, y - .64, z + .40, .165, .16, .16), .08), sdEll(x, y - .72, z + .30, .15, .13, .15), .08); };
  const tailPuffF = puffField(24, 5.2);
  const tailPuff = (x, y, z) => {
    const d = tailSmooth(x, y, z);
    if (d > .08 || d < -.08) return d;
    const ux = x / .2, uy = (y - UP0 - .64) / .22, uz = (z + .37) / .22, l = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1;
    return d - .07 * SS(y - UP0, .5, .58) * (tailPuffF(ux / l, uy / l, uz / l) - .8);
  };

  /* ===== ポーズの 数（足の 長さ・からだの 大きさで かわる もの） ===== */
  const lieDrop = .13 + UP + (.245 - BR[1]);                               // ねそべる：おなかが ゆかに つく まで 下げる
  const sc = (ref, v) => ref + (v - ref) * kleg;                            // つけね ref から 見た 場所 v を、足の 長さに 合わせる
  const lenF = (LA[0] + LA[1]) * .992, lenH = (LA[2] + LA[3]) * .992;
  // ねる：前あしは 前へ のばす・うしろ足は おなかの よこから 前へ
  const LIE_FOOT = LEGS.map(Lg => {
    const j = [Lg.j0[0], Lg.j0[1] - lieDrop, Lg.j0[2]];
    return Lg.hind ? reach(j, [Lg.s * (.15 * kx + .11 * kleg), .045, sc(-.24, .07) + zb], lenH) : reach(j, [Lg.s * .12 * kx, .045, sc(.19, .5)], lenF);
  });
  const Z = {
    cat, short, coat, ruff, UP, HR, HEAD, BC, BR, back, zb, kx, kleg, S0, MID, HN_R, SH, SH_R, LEGS, RING, RU, WEAR, COL, TAIL_PIVOT, TAIL_PIVOT0, UP0,
    coreD, legParts, legD, torsoSmooth, torsoPuff, coatV, ringPt, ringOut, ringTan, collarD, plugD, maneSmooth, manePuff, maneSmoothBare, manePuffBare, maneV, drapeD, tailSmooth, tailPuff,
    lieDrop, LIE_FOOT, lenF, lenH, reach,
    fit: HEAD[1] - UP + .34 + .1,                                          // 大きさの もと（頭の てっぺんまでの 高さから 足の 長さを のぞいた もの＝1.275）＝どの子も 頭と からだは 同じ 大きさ・足の ぶんだけ 高さが ちがう
    // おねだり：前足の 先（むねに ついて うごく 点）と ひじの むき。大きな えりの 毛の 子は 毛の 下・おなかの 前（線が 出る ところ）。ほかの 子は、ひじを 前へ 出して 足先を むねの 前に たらす（2D の 絵の おねだり）
    BEG_PAW: ruff === 'big' ? [.105 * kx, sc(.33, .22), sc(.19, .47)] : [.1 * kx, sc(.33, .13), sc(.19, .29)], BEG_POLE: ruff === 'big' ? [.55, -.5, .65] : [.3, .25, 1],
    STRIDE: .33 * kleg, FAR: .14 * kleg, LEAD: .11 * kleg, FMAX: short ? 4.4 : 3.6, LIFT: short ? .8 : 1,   // あるく：1まわりで すすむ きょり・足を ふみなおす ずれ・ふみ出しの 先どり・歩みの はやさの 上・足を 上げる 高さ
    bowDrop: Math.min(.17, BC[1] - BR[1] - .04 + 1e-9),                    // あそぼ・のび：前を 下げる 高さ（むねが ゆかに つかない）
    scrBig: short ? .7 : .5,                                               // かく：その あいだ 足を 大きく する わりあい
    scrAt: [RING.a + .175, RING.c[1] - .13, RING.c[2] - .16],         // かく：うしろ足の 先が 行く ところ（くびの よこ・えりの 毛の 外がわ）
    groomNod: short ? .55 : .3, groomDip: short ? .08 : .03,                // けづくろい：頭を 下げる 角と 高さ（みじかい 足の 子は 深く おじぎ する＝前足が とどく）
    RC: new T.Vector3(...RING.c), HEAD_RC: new T.Vector3(HEAD[0] - RING.c[0], HEAD[1] - RING.c[1], HEAD[2] - RING.c[2]),
  };
  return Z;
}
