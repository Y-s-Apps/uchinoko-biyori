/* 3D の おへや：だいず（ふわふわ・小さい 立ち耳・みじかい 口もと の 犬＝ポメラニアン）の 3D（見本 v3/daizu3d.js から うつした。docs/ROOM3D_DESIGN.md）
 *
 * のこした もの（ベース）：2D の 絵と 同じ 顔（目・はな・口・ほっぺの 場所と 色）、毛の 色、もこもこの りんかく、インクの ふちどり、トリコロールの マフラー。
 * 作りなおした もの：
 * - からだ・4本の 足・足先を、なめらかに つながった 1つの 形に した（SDF → メッシュ）。ほね（むね・こし・足ごとに 上・下・足先）で うごかすので、
 *   つけねと ひざが なめらかに まがる（べつの 部品を くっつけた 形では ない）。
 * - くびまわりの 毛は、くびを ぐるっと かこむ えり（かたの 上では もりあがり、むねでは 下へ ふくらむ）。マフラーは その 上を ひとまわり する わ。
 *   どこから 見ても とぎれない。むすび目と 2本の はしは 左前に たれる。
 * - 足は 地面に ついた 足が すべらない（からだが すすむ ぶん うしろへ のこり、はなれると 前へ ふみ出す）。足の むきは 2本の ほねの IK。
 *
 *   makePet3D(look, wear)       … Three.js の Group。userData.size・ink・flats は v2 と 同じ 形。wear：きせかえ { head, face, neck }（WEAR_BY_ID の 1つ か null）。
 *                                   マフラーは ここで 作り（はしが ゆれる）、ほかの きせかえは pet/wear3d.js（あたま・かおは 頭の、くびは くびの 入れものに つく）
 *   poseDaizu(pet, t, dt, s)    … s：{ sit・lie・sleep・happy（0〜1）, dx・dz（この こまで すすんだ きょり。うちのこの 中の むき・単位）, dth（まわった 角）,
 *                                      air（とんでいる 高さ）, crouch・land（0〜1）, yaw・pitch・roll（頭）, ear（耳ぴく）, calm,
 *                                      beg（おねだり：すわって 前あしを むねの 前に）・paw（前あしを ふる）・bow（あそぼ：前を ひくく）・headDrop（頭を 下げる＝たべる・くんくん）,
 *                                      chew（もぐもぐ）・mouth（口を あける）・eyes（'closed'・'happy'・'smile'）・wag（しっぽを はやく）・sad（しょんぼり）・pant（べろ）,
 *                                      free（足を ゆかに つけない＝ごろん・ばたん）・curl（その 足を まげる）・pawUp（前あしを 1本 上げる＝お手）・pawHigh（高く＝ハイタッチ）・
 *                                      pawSide（0＝左・1＝右）・scratch（うしろ足で くびを かく）・tailUp（しっぽ ぴん）・tailBack（しっぽを うしろへ ねかせる）・
 *                                      lick（ぺろりの 進み 0〜1）・headOff（頭を ずらす [x, y, z]）・tongue（べろを 出す） }
 *   rollOffset(a, lie, out)     … からだを 前後の 軸の まわりに a だけ ころがした ときの、入れものの ずれ [x, y] と 頭の ずれ（out.head）
 * 座標：y が 上、あたまは +z、足の うらが y = 0、+x は うちのこの 左（こちらを むくと 見る 人の 右）。 */
import * as T from 'three';
import * as V2 from './pet3d_v2.js';
import { addWear3D } from './wear3d.js';
import { makeKit3, addOutlines3, petIdMaterial, setPetView, PET_ID_LAYER, smin, sdEll, sdCone, sdGrad, meshSDF, snapToSurface, sdfGeometry } from './kit3.js';

const { SS, clamp, clamp01, rgb, mixHex, lumHex, lightenHex, INK, ball, puffField, ell, stroke, arc, faceNormals, bake, stampPids, pidAttr, flattenFace } = V2.__v3;
export { petIdMaterial, setPetView, PET_ID_LAYER };
export const setPetTint = V2.setPetTint, petGain = V2.petGain, setPetGain = V2.setPetGain;

/* ===== 大きさと ほねの 場所（立った ポーズ） ===== */
const UP = .07;                                             // 足の 長さの ぶん（2D の よこむきの 絵と 同じ くらい、おなかの 下に 足が 見える 高さ）
const HR = [.40, .34, .355], HEAD = [0, .835 + UP, .31];
const BC = [0, .385 + UP, -.05], BR = [.285, .245, .385];  // からだの まんなかと 半径
const ANK = .056, CELL = { torso: .016, mane: .0215, tail: .02 };
const S0 = new T.Vector3(0, .33 + UP, .19), MID = new T.Vector3(0, .40 + UP, -.03);   // むねの 軸（かたの あいだ）・こしの 軸（せなかの まんなか）
const HN_R = [.115, .15, .145];                             // おしりの ふくらみ（ふともも）
const SH = [0, .405 + UP, .09], SH_R = [.4, .24, .25];     // かたの ふくらみ（えりの 毛の 下で からだが ほそく 見えない ように）
const PID = { head: 1, earL: 2, earR: 3, band: 4, mane: 5, torso: 6, tail: 7, knot: 2, endA: 3, endB: 7 };

const V3 = (a) => new T.Vector3(a[0], a[1], a[2]);
const _a = new T.Vector3(), _b = new T.Vector3(), _c = new T.Vector3(), _d = new T.Vector3(), _q = new T.Quaternion(), _q2 = new T.Quaternion();
const AX = new T.Vector3(1, 0, 0), AY = new T.Vector3(0, 1, 0), AZ = new T.Vector3(0, 0, 1);
// 2本の ほねの IK：つけね j・足首の まと tgt・長さ a, b・まげる むき pole → まんなかの 関節 mid（tgt は とどく はんいに 直す）
function ik2(j, tgt, a, b, pole, mid){
  _a.subVectors(tgt, j); const d = _a.length() || 1e-6; _a.multiplyScalar(1 / d);
  const dc = clamp(d, Math.abs(a - b) + .012, (a + b) * .992);
  const ca = clamp((a * a + dc * dc - b * b) / (2 * a * dc), -1, 1), sa = Math.sqrt(1 - ca * ca);
  _b.copy(pole).addScaledVector(_a, -pole.dot(_a)); if (_b.lengthSq() < 1e-8) _b.set(0, 0, 1).addScaledVector(_a, -_a.z); _b.normalize();
  mid.copy(j).addScaledVector(_a, a * ca).addScaledVector(_b, a * sa);
  tgt.copy(j).addScaledVector(_a, dc);
  return mid;
}
const LEGS = [0, 1, 2, 3].map(i => {
  const s = i % 2 ? -1 : 1, hind = i >= 2;
  const L = hind ? { j0: [s * .15, .33 + UP, -.24], foot: [s * .14, ANK, -.25], a: .2, b: .17, r: [.1, .072, .054], pole: [0, 0, -1], pawR: [.074, .047, .086] }
    : { j0: [s * .125, .33 + UP, .19], foot: [s * .12, ANK, .205], a: .19, b: .16, r: [.088, .068, .054], pole: [0, 0, 1], pawR: [.078, .048, .09] };
  const mid = new T.Vector3(), foot = V3(L.foot);
  ik2(V3(L.j0), foot, L.a, L.b, V3(L.pole), mid);
  L.j1 = mid.toArray(); L.j2 = foot.toArray();
  L.paw = [L.j2[0], L.pawR[1], L.j2[2] + .03];
  L.s = s; L.hind = hind; L.hn = hind ? [s * .18, .30 + UP, -.215] : null;
  return L;
});

/* ===== からだと 足の 形（SDF） ===== */
const coreD = (x, y, z) => {
  let d = sdEll(x - BC[0], y - BC[1], z - BC[2], BR[0], BR[1], BR[2]);
  if (z > -.2) d = smin(d, sdEll(x - SH[0], y - SH[1], z - SH[2], SH_R[0], SH_R[1], SH_R[2]), .07);
  if (z < .05) for (const L of LEGS) if (L.hn) d = smin(d, sdEll(x - L.hn[0], y - L.hn[1], z - L.hn[2], HN_R[0], HN_R[1], HN_R[2]), .06);
  return d;
};
const legParts = (L, x, y, z, out) => {
  out[0] = sdCone(x, y, z, L.j0, L.j1, L.r[0], L.r[1]); out[1] = sdCone(x, y, z, L.j1, L.j2, L.r[1], L.r[2]);
  out[2] = sdEll(x - L.paw[0], y - L.paw[1], z - L.paw[2], L.pawR[0], L.pawR[1], L.pawR[2]);
  return out;
};
const _lp = [0, 0, 0];
const legD = (L, x, y, z) => {
  if (y > .52 + UP || ((x > 0) !== (L.s > 0) && Math.abs(x) > .12) || Math.abs(z - L.j0[2]) > .34) return 1;   // とおい ところは 計算しない
  legParts(L, x, y, z, _lp); return smin(smin(_lp[0], _lp[1], .02), _lp[2], .03);
};
const torsoSmooth = (x, y, z) => { let d = coreD(x, y, z); for (const L of LEGS) d = smin(d, legD(L, x, y, z), .05); return d; };
const bodyPuff = puffField(44, .4);
const torsoPuff = (x, y, z) => {
  const dc = coreD(x, y, z); let dl = 1, d = dc;
  for (const L of LEGS){ const q = legD(L, x, y, z); if (q < dl) dl = q; d = smin(d, q, .05); }
  if (d > .09 || d < -.09) return d;
  // もこもこは からだだけ（足は なめらか）。おなかは ひかえめ
  const wB = SS(dl - dc, -.01, .05);
  if (wB <= 0) return d;
  const ux = (x - BC[0]) / BR[0], uy = (y - BC[1]) / BR[1], uz = (z - BC[2]) / BR[2], l = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1;
  const amp = .062 * wB * (1 - .55 * SS(-uy / l, .3, .8));
  return d - amp * (bodyPuff(ux / l, uy / l, uz / l) - .8);
};

/* ===== くびの わ（マフラー）と えりの 毛 =====
 * わ：まんなか c、前が ひくく うしろが 高い かたむき tau。わの 上の 点 ＝ c + a sinθ X + b cosθ F（θ＝0 が 前、+x〈うちのこの 左〉へ まわる） */
const RING = (() => { const tau = .27; return { c: [0, .56 + UP, .24], a: .325, b: .285, hb: .048, U: [0, Math.cos(tau), Math.sin(tau)], F: [0, -Math.sin(tau), Math.cos(tau)] }; })();
const ringPt = (th, out = new T.Vector3()) => { const f = RING.b * Math.cos(th); return out.set(RING.a * Math.sin(th), RING.c[1] + f * RING.F[1], RING.c[2] + f * RING.F[2]); };
// わの 面の 中で 外へ むかう むき
const ringOut = (th, out = new T.Vector3()) => { const nx = RING.b * Math.sin(th), nf = RING.a * Math.cos(th), l = Math.hypot(nx, nf); return out.set(nx / l, nf / l * RING.F[1], nf / l * RING.F[2]); };
const ringTan = (th, out = new T.Vector3()) => { const tx = RING.a * Math.cos(th), tf = -RING.b * Math.sin(th), l = Math.hypot(tx, tf); return out.set(tx / l, tf / l * RING.F[1], tf / l * RING.F[2]); };
const RU = new T.Vector3(...RING.U);
// えり：くびを かこむ 太い わ（前は むねの 前に ひくく、うしろは かたの 上に 高く）
const COLLAR = (() => {
  const N = 32, P = [];
  for (let i = 0; i < N; i++){
    const th = i / N * Math.PI * 2, back = SS(-Math.cos(th), .15, .95);   // うしろ がわ（0〜1）
    // うしろは すこし ひくく、下へ 長く たらす（うしろから 見て、えりの すそが かたの 高さで そろう＝りょうわきだけ うでの ように たれて 見えない）
    P.push([.318 * Math.sin(th), .435 + UP - .115 * Math.cos(th) + .035 * Math.cos(2 * th) - .03 * back, .155 + .295 * Math.cos(th), .097 - .004 * Math.cos(2 * th), 1.3 + .65 * back]);
  }
  return P;
})();
function collarD(x, y, z){
  // まわりの 角から 近い 区間（前後 3つずつ）だけ 見る
  const N = COLLAR.length, i0 = Math.round(Math.atan2(x / .318, (z - .155) / .295) / (Math.PI * 2) * N);
  let best = 1e9;
  for (let q = i0 - 3; q < i0 + 3; q++){
    const A = COLLAR[(q % N + N) % N], B = COLLAR[((q + 1) % N + N) % N];
    const bx = B[0] - A[0], by = B[1] - A[1], bz = B[2] - A[2], ax = x - A[0], ay = y - A[1], az = z - A[2];
    const t = clamp((ax * bx + ay * by + az * bz) / (bx * bx + by * by + bz * bz), 0, 1);
    let ey = ay - by * t; if (ey < 0) ey /= A[4] + (B[4] - A[4]) * t;   // 下へは 1.3ばい（うしろは 2ばい ちかく）長い（毛が かたに かぶさる）
    const ex = ax - bx * t, ez = az - bz * t, d = Math.sqrt(ex * ex + ey * ey + ez * ez) - (A[3] + (B[3] - A[3]) * t);
    if (d < best) best = d;
  }
  return best;
}
// わの 下の くび（わの 内がわの つつ。上は 頭の 中、下は えりの 中）
function plugD(x, y, z){
  const dy = y - RING.c[1], dz = z - RING.c[2], u = dy * RING.U[1] + dz * RING.U[2], f = dy * RING.F[1] + dz * RING.F[2];
  const ra = RING.a - .037, rb = RING.b - .037, ax = x / ra, af = f / rb, k0 = Math.sqrt(ax * ax + af * af), k1 = Math.sqrt(ax * ax / (ra * ra) + af * af / (rb * rb)) || 1e-6;
  const dr = k0 * (k0 - 1) / k1, du = Math.abs(u + .03) - .1, ox = Math.max(dr, 0), ou = Math.max(du, 0);
  return Math.min(Math.max(dr, du), 0) + Math.sqrt(ox * ox + ou * ou) - .02;
}
const maneSmooth = (x, y, z) => smin(collarD(x, y, z), plugD(x, y, z), .05);
const manePuffF = puffField(46, .9);
const ringDist = (x, y, z) => {   // わの 線までの きょり（おおよそ）
  const dy = y - RING.c[1], dz = z - RING.c[2], u = dy * RING.U[1] + dz * RING.U[2], f = dy * RING.F[1] + dz * RING.F[2];
  const th = Math.atan2(x / RING.a, f / RING.b);
  const ex = x - RING.a * Math.sin(th), ef = f - RING.b * Math.cos(th);
  return Math.sqrt(ex * ex + u * u + ef * ef);
};
const manePuff = (x, y, z) => {
  const d = maneSmooth(x, y, z);
  if (d > .09 || d < -.09) return d;
  const fade = SS(ringDist(x, y, z), .06, .125);
  if (fade <= 0) return d;
  const ux = x / .45, uy = (y - .45 - UP) / .3, uz = (z - .15) / .4, l = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1;
  return d - .085 * fade * (manePuffF(ux / l, uy / l, uz / l) - .8);
};

/* ===== しっぽ（ふさふさ。おしりの 上から せなかへ かぶさる） ===== */
const TAIL_PIVOT = [0, .47 + UP, -.40];
const tailSmooth = (x, y, z) => { y -= UP; return smin(smin(sdEll(x, y - .52, z + .42, .085, .1, .085), sdEll(x, y - .64, z + .40, .165, .16, .16), .08), sdEll(x, y - .72, z + .30, .15, .13, .15), .08); };
const tailPuffF = puffField(24, 5.2);
const tailPuff = (x, y, z) => {
  const d = tailSmooth(x, y, z);
  if (d > .08 || d < -.08) return d;
  const ux = x / .2, uy = (y - UP - .64) / .22, uz = (z + .37) / .22, l = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1;
  return d - .07 * SS(y - UP, .5, .58) * (tailPuffF(ux / l, uy / l, uz / l) - .8);
};

// SDF から メッシュ（法線は なめらかな 形から）
function sdfMesh(puff, smooth, lo, hi, cell, paint, floor){
  const m = meshSDF(puff, lo, hi, cell);
  snapToSurface(m.pos, puff, cell * .3, 1);
  if (floor != null) for (let i = 1; i < m.pos.length; i += 3) if (m.pos[i] < floor) m.pos[i] = floor;   // 足の うらは 平らに
  return sdfGeometry(m, smooth, cell * .6, paint);
}
// 行 × まわり の 面（布）。closed＝まわりが ひとまわり、loop＝行も ひとまわり（あつみの ある わ）、hard＝ます ごとに 1色
function sheet(rows, cols, pointAt, colorAt, closed, opt = {}){
  const pos = [], quads = [], cl = [], c = new T.Color(), n = cols + (closed ? 0 : 1), R = opt.loop ? rows : rows + 1;
  for (let r = 0; r < R; r++) for (let k = 0; k < n; k++){ pointAt(r / rows, k / cols).toArray(pos, pos.length); colorAt(r / rows, k / cols, c); cl.push(c.r, c.g, c.b); }
  for (let r = 0; r < rows; r++) for (let k = 0; k < (closed ? n : n - 1); k++)
    quads.push([r * n + k, ((r + 1) % R) * n + k, r * n + (k + 1) % n, ((r + 1) % R) * n + (k + 1) % n, r, k]);
  let geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(cl, 3));
  geo.setIndex(quads.flatMap(([a0, a1, b0, b1]) => [a0, a1, b0, b0, a1, b1])); geo.computeVertexNormals();
  if (opt.hard){
    const N = geo.attributes.normal.array, p2 = [], n2 = [], c2 = [], i2 = [];
    quads.forEach(([a0, a1, b0, b1, r, k], q) => {
      colorAt((r + .5) / rows, (k + .5) / cols, c);
      for (const i of [a0, a1, b0, b1]){ p2.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); n2.push(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]); c2.push(c.r, c.g, c.b); }
      i2.push(q * 4, q * 4 + 1, q * 4 + 2, q * 4 + 2, q * 4 + 1, q * 4 + 3);
    });
    geo.dispose(); geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(p2, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(n2, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(c2, 3)); geo.setIndex(i2);
  }
  return geo;
}

/* ===== だいずを 作る ===== */
export function makePet3D(look, wear){
  // きせかえ：{ head, face, neck }（WEAR_BY_ID の 1つ か null）。前の 形（くびの 1つ だけ）も うけとる
  const W = wear && wear.kind ? { neck: wear } : (wear || {}), neckWear = W.neck || null;
  const L = look, cHex = L.colors, kit = makeKit3(1), C = h => new T.Color(h), Q = kit.seg;
  const root = new T.Group(); root.name = 'daizu3d';
  const chestHex = cHex.chest === cHex.body ? lightenHex(cHex.body, lumHex(cHex.body) > .7 ? 0 : .1) : cHex.chest;
  const muzzleHex = cHex.face === cHex.main ? lightenHex(cHex.main, lumHex(cHex.main) > .7 ? 0 : .16) : cHex.face;
  const ruffHex = cHex.chest !== cHex.body ? mixHex(cHex.body, cHex.chest, .5) : cHex.body;
  const innerHex = h => mixHex(h, '#F3C2C9', .55);
  const darkEyes = lumHex(cHex.main) < .12, mouthHex = lumHex(muzzleHex) < .12 ? '#F4E6EA' : '#3A2A33';
  const col = { main: C(cHex.main), body: C(cHex.body), face: C(cHex.face), chest: C(chestHex), paws: C(cHex.paws), muzzle: C(muzzleHex), ruff: C(ruffHex), tail: C(cHex.tail) };

  // うごく 入れもの：むね（えり・マフラー）・こし（しっぽ）・足先（ゆびの 線）は、ほねと 同じ うごきを 毎こま 写す
  const chestG = kit.group(root, 0, 0, 0, 'chest'), pelvisG = kit.group(root, 0, 0, 0, 'pelvis');
  const neckG = kit.group(root, 0, 0, 0, 'neck');   // くび（えりの 毛・マフラー）：むねの 上に のる。むねが おきても（すわる）かたむきは はんぶん＝頭の 下に いる
  const pawG = LEGS.map((_, i) => kit.group(root, 0, 0, 0, 'paw' + i));

  /* ----- 頭（v2 と 同じ：2D の 絵の 顔を 頭の 球に はる） ----- */
  const head = kit.group(root, HEAD[0], HEAD[1], HEAD[2], 'head'); head.userData.pid = PID.head;
  const mouthW = kit.group(head, 0, 0, 0, 'mouth-w'), mouthO = kit.group(head, 0, 0, 0, 'mouth-o'), blush = kit.group(head, 0, 0, 0, 'blush');
  mouthO.visible = blush.visible = false;
  const EXu = .383, EYv = .04, NY = { short: 112, medium: 116, long: 119 }[L.muzzle] || 112, blushV = (100 - (NY + 2)) / 51, blushU = .58;
  const headTufts = puffField(56, 2.1), faceFlat = (y, z) => SS(z, .2, .6) * (1 - SS(y, .4, .75));
  const headGeo = ball(Q(88), Q(64), (x, y, z) => 1 + .2 * (headTufts(x, y, z) - .8) * (1 - faceFlat(y, z)), (x, y, z, out) => {
    out.copy(col.main);
    if (L.face === 'lower') out.lerp(col.face, Math.max(ell(x, y, 0, -.59, .8, .59, .09), SS(-y, .78, .92)) * SS(z, -.3, .12));
  });
  kit.add(head, headGeo, kit.paint, 0, 0, 0, HR[0], HR[1], HR[2]).name = 'skull';
  const onHead = (u, v, w, inset = 0) => {
    const d = new T.Vector3(u, v, w ?? Math.sqrt(Math.max(0, 1 - u * u - v * v))).normalize();
    const p = new T.Vector3(d.x * HR[0], d.y * HR[1], d.z * HR[2]);
    const n = new T.Vector3(p.x / HR[0] ** 2, p.y / HR[1] ** 2, p.z / HR[2] ** 2).normalize();
    return { p: p.addScaledVector(n, -inset), n };
  };
  // 目
  const eyes = [], eyeR = [.06, .07, .03], lightIris = lumHex(cHex.eye) > .06, eyeLine = kit.plain(darkEyes ? '#FFF2EA' : '#2E2430');
  for (const s of [-1, 1]){
    const { p, n } = onHead(s * EXu, EYv, null, .012);
    const eye = kit.group(head, p.x, p.y, p.z);
    eye.quaternion.setFromUnitVectors(AZ, n.clone().add(new T.Vector3(0, 0, .7)).normalize());
    const open = kit.group(eye, 0, 0, 0, 'eye-open'), happy = kit.group(eye, 0, 0, .012, 'eye-happy'), closed = kit.group(eye, 0, 0, .012, 'eye-closed');
    if (darkEyes) kit.oval(open, kit.plain(mixHex(cHex.main, '#ffffff', .42)), 0, 0, -.004, eyeR[0] * 1.24, eyeR[1] * 1.22, eyeR[2] * .7);
    kit.oval(open, kit.plain(cHex.eye), 0, 0, 0, ...eyeR);
    if (lightIris) kit.oval(open, kit.plain('#1E1620'), 0, -.002, eyeR[2] * .72, .029, .04, .012);
    kit.dot(open, kit.flat('#ffffff'), .022, .028, eyeR[2] * .92, .021, .021, .01);
    kit.dot(open, kit.flat('#ffffff', .85), -.022, -.03, eyeR[2] * .85, .01, .01, .006);
    arc(kit, happy, [[-.06, -.013, 0], [-.032, .012, .006], [0, .021, .008], [.032, .012, .006], [.06, -.013, 0]], .0125, eyeLine);
    arc(kit, closed, [[-.06, .002, 0], [-.03, -.0175, .006], [0, -.0233, .008], [.03, -.0175, .006], [.06, .002, 0]], .0115, eyeLine);
    happy.visible = closed.visible = false;
    eye.userData.parts = { open, happy, closed };
    eyes.push(eye);
  }
  // 口もと・はな・口・べろ
  // 口もとは v2 より すこし 前へ（よこ顔で 口もとが 見える ように＝2D の よこむきの 絵と 同じ）。正面からの 見え方は ほぼ 同じ
  const mz0 = { short: .085, medium: .095, long: .145 }[L.muzzle] ?? .085;
  const mr = { short: [.17, .115, .135], medium: [.18, .125, .16], long: [.185, .13, .21] }[L.muzzle] || [.17, .115, .135];
  const my = -HR[1] * ({ short: .4, medium: .43, long: .46 }[L.muzzle] ?? .4), mz = Math.sqrt(1 - (my / HR[1]) ** 2) * HR[2] + mz0 - mr[2];
  faceNormals(kit.add(head, ball(Q(32), Q(24), null, (x, y, z, out) => out.copy(col.muzzle)), kit.paint, 0, my, mz, ...mr), HR, .85).name = 'muzzle';
  const surf = (xn, yn, lift) => [xn * mr[0], my + yn * mr[1], mz + Math.sqrt(Math.max(0, 1 - xn * xn - yn * yn)) * mr[2] + lift];
  const nose = surf(0, .5, -.01), ns = L.muzzle === 'short' ? .9 : 1;
  kit.add(head, ball(Q(24), Q(16), (x, y) => 1 + .13 * Math.sin(3 * Math.atan2(y, x)) * (x * x + y * y)), kit.plain(cHex.nose), nose[0], nose[1] + .003, nose[2], .0585 * ns, .0445 * ns, .042 * ns);
  kit.dot(head, kit.flat('#ffffff', .6), -.018 * ns, nose[1] + .017, nose[2] + .031, .014, .008, .005);
  const mm = kit.plain(mouthHex);
  stroke(kit, head, [surf(0, .18, .002), surf(0, -.08, .002)], .007, mm);
  for (const s of [-1, 1]) arc(kit, mouthW, [surf(0, -.08, .002), surf(s * .2, -.24, .002), surf(s * .42, -.06, .002)], .007, mm);
  {
    const pos = [], idx = [], Rr = 5, K = 12;
    for (let r = 0; r <= Rr; r++) for (let k = 0; k <= K; k++){
      const s = k / K * 2 - 1, top = -.06 - .116 * (1 - s * s), bot = -.06 - .52 * (1 - s * s);
      pos.push(...surf(.39 * s, top + (bot - top) * r / Rr, .005));
      if (r && k){ const b1 = r * (K + 1) + k, a1 = b1 - 1, b0 = b1 - (K + 1), a0 = b0 - 1; idx.push(a0, a1, b0, b0, a1, b1); }
    }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    kit.add(mouthO, geo, kit.plain('#7A2F43'));
    const tg = surf(0, -.6, 0);
    kit.oval(mouthO, kit.plain('#F38BA0'), tg[0], tg[1], tg[2], .037, .028, .014);
  }
  const tongue = kit.oval(head, kit.plain('#F38BA0'), 0, my - mr[1] * .72, mz + mr[2] * .62, .042, .022, .05);
  tongue.rotation.x = .45; tongue.visible = false;
  // ほっぺ
  for (const s of [-1, 1]){
    const b = onHead(s * blushU, blushV, null, -.003), q = new T.Quaternion().setFromUnitVectors(AZ, b.n);
    kit.dot(head, kit.flat('#FF9DB2', .45), b.p.x, b.p.y, b.p.z, .0567, .0333, .005).quaternion.copy(q);
    kit.dot(blush, kit.flat('#FF8FA8', .42), b.p.x + b.n.x * .002, b.p.y + b.n.y * .002, b.p.z + b.n.z * .002, .058, .036, .005).quaternion.copy(q);
  }
  // しょんぼりの まゆ（2D の pv-brow-sad と 同じ：目の 上に ハの字。内がわが 高い）
  const brow = kit.group(head, 0, 0, 0, 'brow-sad'); brow.visible = false;
  for (const s of [-1, 1]){
    const pts = [0, .5, 1].map(k => { const q = onHead(s * (.517 - .234 * k), .294 + .098 * k, null, -.004); return q.p.toArray(); });
    stroke(kit, brow, pts, .0095, eyeLine);
  }
  // 耳（小さい 立ち耳）
  const ears = [];
  {
    const prof0 = [[1, 0], [.94, .2], [.74, .45], [.46, .72], [.16, .94], [.01, 1]], w = .102, h = .19;
    const prof = [[.92, -.6], [1.02, -.28], ...prof0];
    for (const s of [-1, 1]){
      const base = onHead(s * .52, .79, .1, 0), g = kit.group(head, base.p.x, base.p.y, base.p.z), hexCol = cHex.ear;
      const m = kit.add(g, new T.LatheGeometry(prof.map(([r, y]) => new T.Vector2(r * w, y * h)), 22), kit.std(hexCol), 0, 0, 0); m.scale.z = .68;
      kit.oval(g, kit.plain(innerHex(hexCol)), 0, h * .4, w * .68 * .52, w * .5, h * .32, w * .1);
      const rz = -s * .3, ry = s * .28;
      g.rotation.set(0, ry, rz); g.userData.pid = s < 0 ? PID.earL : PID.earR;
      ears.push({ g, rx: 0, ry, rz, x: 0, vx: 0 });
    }
  }

  /* ----- えりの 毛（くびを かこむ。むねの 入れものに つく） ----- */
  const maneGeo = sdfMesh(manePuff, maneSmooth, [-.52, .2 + UP, -.32], [.52, .8 + UP, .62], CELL.mane, (x, y, z, nx, ny, nz, c) => { c.copy(col.body).lerp(col.ruff, SS(z, -.05, .25)); });
  // 番号は からだと 同じ：えりの 毛と からだの さかいめには、手前に かさなる ところ（奥ゆきが とぶ ところ）にだけ 線が 出る＝毛が からだに なじむ
  const mane = kit.add(neckG, maneGeo, kit.skin); mane.name = 'mane'; mane.userData.pid = PID.torso;

  /* ----- マフラー（トリコロールの わ・むすび目・2本の はし） ----- */
  const wearP = neckWear && neckWear.kind === 'scarf' ? (neckWear.p || {}) : null;
  const ends = [];
  if (wearP){
    const tri = (wearP.tri || [wearP.c, wearP.c, wearP.c]).map(h => new T.Color(h)), BLOCKS = 51;
    // わ：外がわ 7行＋内がわ 3行の、あつみの ある おび。上の ふちは すこし 内へ かたむく（頭に そう）
    const ROWS = [[1, 0], [.67, 0], [.33, 0], [0, 0], [-.33, 0], [-.67, 0], [-1, 0], [-1, 1], [0, 1], [1, 1]];
    const o = new T.Vector3(), p = new T.Vector3();
    const bandGeo = sheet(ROWS.length, BLOCKS * 3, (v, k) => {
      const [vv, inner] = ROWS[Math.round(v * ROWS.length) % ROWS.length], th = k * Math.PI * 2;
      const r = (inner ? -.014 : .011 + .006 * (1 - vv * vv)) - .1 * vv * RING.hb;
      return ringPt(th, p).addScaledVector(ringOut(th, o), r).addScaledVector(RU, vv * RING.hb).clone();
    }, (v, k, out) => out.copy(tri[Math.floor(k * BLOCKS + 1e-6) % 3]), true, { loop: true, hard: true });
    const band = kit.add(neckG, bandGeo, kit.cloth); band.name = 'band'; band.userData.pid = PID.band;
    // むすび目（左前）
    const KA = .52, kp = ringPt(KA).addScaledVector(ringOut(KA), .034).addScaledVector(RU, -.012), kt = ringTan(KA), kn = ringOut(KA);
    const knot = kit.add(neckG, kit.sphere, kit.std(wearP.c || '#ffffff'), kp.x, kp.y, kp.z, .052, .047, .04);
    knot.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(kt, RU, kn)); knot.userData.pid = PID.knot;
    // はし：むすび目から えりの 毛の 上を つたって、その 先は まっすぐ たれる。むすび目を 軸に ゆれる
    const g3 = [0, 0, 0, 0, 0];
    [[.25, .25, .085, PID.endA, .012], [-.32, .19, .078, PID.endB, 0]].forEach(([bias, len, width, pid, lift], j) => {
      const N = 14, pts = [], nrm = [], pos = kp.clone().addScaledVector(RU, -.02).addScaledVector(kn, .012), dir = new T.Vector3(0, -1, 0).addScaledVector(kn, .5).addScaledVector(kt, bias).normalize();
      for (let i = 0; i <= N; i++){
        if (i){ pos.addScaledVector(dir, len / N); dir.lerp(_a.set(0, -1, 0).addScaledVector(kt, bias * .35), .3).normalize(); }
        for (let it = 0; it < 4; it++){   // えりの 毛の 外へ
          const d = maneSmooth(pos.x, pos.y, pos.z) - (.03 + lift);
          sdGrad(maneSmooth, pos.x, pos.y, pos.z, .008, g3);
          if (d < 0) pos.addScaledVector(_a.set(g3[0], g3[1], g3[2]), -d);
        }
        sdGrad(maneSmooth, pos.x, pos.y, pos.z, .02, g3);
        pts.push(pos.clone()); nrm.push(new T.Vector3(g3[0], g3[1], g3[2]));
      }
      const pivot = kit.group(neckG, kp.x, kp.y, kp.z, 'scarf-end' + j);
      const tan = i => _b.subVectors(pts[Math.min(N, i + 1)], pts[Math.max(0, i - 1)]).normalize();
      const frame = i => { const t = tan(i).clone(), w = new T.Vector3().crossVectors(t, nrm[i]).normalize(), n = new T.Vector3().crossVectors(w, t).normalize(); return { t, w, n }; };
      const frames = pts.map((_, i) => frame(i));
      const wAt = v => width * (.6 + .4 * SS(v, 0, .3)) * .5;
      // おもて 4ます＋うら 4ます（あつみの ある 布）。しまは 長さの むきに 白・赤・青
      const geo = sheet(N, 8, (v, k) => {
        const i = Math.round(v * N), x = Math.round(k * 8) % 8, back = x >= 4, kk = back ? (7 - x) / 3 : x / 3, f = frames[i];
        return pts[i].clone().sub(kp).addScaledVector(f.w, (kk * 2 - 1) * wAt(v)).addScaledVector(f.n, (back ? -.006 : .006) + .008 * Math.sin(kk * Math.PI) * (back ? 0 : 1));
      }, (v, k, out) => out.copy(tri[[1, 2, 0][Math.floor(v * len / .04) % 3]]), true, { hard: true });
      const m = kit.add(pivot, geo, kit.cloth); m.userData.pid = pid;
      // ふさ（青い 3本）
      const fr = kit.plain(wearP.tri ? wearP.tri[0] : mixHex(wearP.c, '#2A1E2A', .3)), f = frames[N];
      for (const k of [-.6, 0, .6]){
        const a0 = pts[N].clone().sub(kp).addScaledVector(f.w, k * wAt(1)), a1 = a0.clone().addScaledVector(f.t, .034);
        stroke(kit, pivot, [a0.toArray(), a1.toArray()], .008, fr).userData.pid = pid;
      }
      pivot.userData.pid = pid;
      ends.push({ g: pivot, ax: 0, az: 0, vx: 0, vz: 0, len });
    });
  }

  /* ----- きせかえ（マフラーの ほか：あたま・かお・くび。pet/wear3d.js） ----- */
  const worn = addWear3D({ kit, head, neckG, HR, eyes, sheet, ringPt, ringOut, ringTan, RU, RING, maneSmooth },
    { head: W.head, face: W.face, neck: neckWear && neckWear.kind !== 'scarf' ? neckWear : null });
  if (worn.hideEars) for (const e of ears) e.g.visible = false;

  /* ----- しっぽ（こしの 入れものに つく） ----- */
  const tailG = kit.group(pelvisG, ...TAIL_PIVOT, 'tail'); tailG.userData.pid = PID.tail; tailG.rotation.order = 'YXZ';
  const tailGeo = sdfMesh(tailPuff, tailSmooth, [-.26, .38 + UP, -.64], [.26, .92 + UP, -.1], CELL.tail, (x, y, z, nx, ny, nz, c) => c.copy(col.tail));
  tailGeo.translate(-TAIL_PIVOT[0], -TAIL_PIVOT[1], -TAIL_PIVOT[2]);
  kit.add(tailG, tailGeo, kit.paint).name = 'plume';

  /* ----- 前あしの ゆびの 線（2D の 絵と 同じ 2本ずつ） ----- */
  const toeMat = kit.plain(mixHex(cHex.paws, INK, .36));
  LEGS.forEach((Lg, i) => {
    pawG[i].userData.pid = PID.torso;
    if (Lg.hind) return;
    for (const k of [-1, 1]){
      const pts = [.62, .3, -.02, -.3].map(yn => { const xn = k * .34, zn = Math.sqrt(Math.max(0, 1 - xn * xn - yn * yn)); return [Lg.paw[0] + xn * Lg.pawR[0], Lg.paw[1] + yn * Lg.pawR[1], Lg.paw[2] + zn * Lg.pawR[2] + .0015]; });
      stroke(kit, pawG[i], pts, .0048, toeMat);
    }
  });

  // 動かない 部品を 入れもの ごとに まとめる
  stampPids(root);
  bake(root, new Set([root, chestG, neckG, pelvisG, tailG, head, mouthW, mouthO, blush, brow, ...pawG, ...eyes, ...eyes.flatMap(e => Object.values(e.userData.parts)), ...ears.map(e => e.g), ...ends.map(e => e.g), ...worn.pivots]),
    new Set([tongue]));
  flattenFace(head, HR);

  /* ----- からだと 足：1つの 形＋ほね ----- */
  const tmp = new T.Color();
  const torsoGeo = sdfMesh(torsoPuff, torsoSmooth, [-.46, -.03, -.54], [.46, .72 + UP, .46], CELL.torso, (x, y, z, nx, ny, nz, c) => {
    // むね・おなかは 明るい 色（2D の むねの だ円）
    const mid = 1 - SS(Math.abs(x), .11, .2), yb = y - UP;
    const t = Math.max(SS(-ny, .45, .85) * SS(yb, .1, .17) * mid, SS(nz, .45, .85) * (1 - SS(yb, .36, .52)) * SS(yb, .16, .22) * mid);
    c.copy(col.body).lerp(col.chest, .9 * t);
  }, .0015);
  // ほねの 重み：からだ（むね・こし）と 足（上・下・足先）を、きょりの 差で なめらかに 分ける
  const nV = torsoGeo.attributes.position.count, P = torsoGeo.attributes.position.array;
  const skinI = new Uint16Array(nV * 4), skinW = new Float32Array(nV * 4), NB = 16, w = new Float32Array(NB), lp = [0, 0, 0], dLeg = [9, 9, 9, 9];
  for (let v = 0; v < nV; v++){
    const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2];
    w.fill(0);
    const dc = coreD(x, y, z); let legSum = 0;
    // その 足の ぶん（share）：左右の 足の あいだの 点は、近い ほうの 足だけに つける（両方に つけると、足の 内がわが 反対の 足に 引っぱられて ほそく なる）
    for (let i = 0; i < 4; i++) dLeg[i] = (x > 0) !== (LEGS[i].s > 0) && Math.abs(x) > .1 ? 9 : (legParts(LEGS[i], x, y, z, lp), smin(smin(lp[0], lp[1], .02), lp[2], .03));
    LEGS.forEach((Lg, i) => {
      if (dLeg[i] > 8) return;
      legParts(Lg, x, y, z, lp);
      const dl = dLeg[i]; let share = 1;
      for (let j = 0; j < 4; j++) if (j !== i) share *= SS(dLeg[j] - dl, -.02, .02);
      let tl = SS(dc - dl, -.035, .03) * share, hn = 0;
      if (Lg.hn) hn = 1 - SS(sdEll(x - Lg.hn[0], y - Lg.hn[1], z - Lg.hn[2], HN_R[0], HN_R[1], HN_R[2]), -.03, .05);   // ふとももの ふくらみは 上の ほねと いっしょに うごく
      const wLow = SS(lp[0] - lp[1], -.03, .03), wPaw = SS(lp[1] - lp[2], -.02, .025);
      const b = 2 + i * 3;
      w[b] = tl * (1 - wLow); w[b + 1] = tl * wLow * (1 - wPaw); w[b + 2] = tl * wLow * wPaw;
      legSum += w[b] + w[b + 1] + w[b + 2];
      if (Lg.hn){ w[12 + i] = hn * (1 - tl); legSum += w[12 + i]; }   // ふとももの ふくらみ：こしと 足の あいだの ほね（足の うごきの 3わりほどで ついていく）
    });
    if (legSum > 1){ for (let k = 2; k < NB; k++) w[k] /= legSum; legSum = 1; }
    const pel = 1 - SS(z, -.17, .06);
    w[0] = (1 - legSum) * (1 - pel); w[1] = (1 - legSum) * pel;
    // 大きい ほうから 4つ
    let tot = 0;
    for (let k = 0; k < 4; k++){
      let bi = 0; for (let q = 1; q < NB; q++) if (w[q] > w[bi]) bi = q;
      skinI[v * 4 + k] = bi; skinW[v * 4 + k] = w[bi]; tot += w[bi]; w[bi] = -1;
    }
    for (let k = 0; k < 4; k++) skinW[v * 4 + k] = Math.max(0, skinW[v * 4 + k]) / tot;
  }
  torsoGeo.setAttribute('skinIndex', new T.BufferAttribute(skinI, 4)); torsoGeo.setAttribute('skinWeight', new T.BufferAttribute(skinW, 4));
  pidAttr(torsoGeo, PID.torso);
  const bones = [], bone = name => { const b = new T.Bone(); b.name = name; root.add(b); bones.push(b); return b; };
  const bChest = bone('b-chest'), bPelvis = bone('b-pelvis');
  const legRig = LEGS.map((Lg, i) => ({ L: Lg, upper: bone('b-up' + i), lower: bone('b-low' + i), paw: bone('b-paw' + i),
    j0: V3(Lg.j0), j1: V3(Lg.j1), j2: V3(Lg.j2), dirU: V3(Lg.j1).sub(V3(Lg.j0)).normalize(), dirL: V3(Lg.j2).sub(V3(Lg.j1)).normalize(),
    pole: V3(Lg.pole), home: V3(Lg.j2) }));
  const hnBones = [bone('b-hn2'), bone('b-hn3')];
  root.updateMatrixWorld(true);
  const skeleton = new T.Skeleton(bones);
  const skin = new T.SkinnedMesh(torsoGeo, kit.skin); skin.name = 'torso'; skin.castShadow = true; skin.receiveShadow = false; skin.frustumCulled = false;
  root.add(skin); skin.bind(skeleton, new T.Matrix4());
  addOutlines3(root, kit.ink);

  // すわる 角度：かたを 軸に からだを おこして、おしりが 地面に つく ところ（こしは むねより SIT_BEND だけ 多く たおす＝せなかが すこし まるい）
  const rump = [];
  for (let v = 0; v < nV; v++){ const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2]; if (z < -.05 && coreD(x, y, z) < .015) rump.push(x, y, z); }   // からだ（ふとももの ふくらみも）の 表面だけ。足は 入れない
  const SIT_BEND = .1;
  const lowAt = th => {
    const qc = new T.Quaternion().setFromAxisAngle(AX, -th), qp = new T.Quaternion().setFromAxisAngle(AX, -(th + SIT_BEND));
    const m = MID.clone().sub(S0).applyQuaternion(qc).add(S0); let lo = 9;
    for (let i = 0; i < rump.length; i += 3){ _a.set(rump[i], rump[i + 1], rump[i + 2]).sub(MID).applyQuaternion(qp).add(m); if (_a.y < lo) lo = _a.y; }
    return lo;
  };
  let lo = 0, hi = 1.2;
  for (let i = 0; i < 22; i++){ const mid = (lo + hi) / 2; if (lowAt(mid) > .012) lo = mid; else hi = mid; }
  const SIT_C = lo;
  // おねだり：すわった まま、さらに からだを おこす（おしりは ゆかに ついた まま＝その ぶん 持ち上げる）
  const BEG_A = .4, BEG_LIFT = Math.max(0, .012 - lowAt(SIT_C + BEG_A));
  // すわった ときの 足の 場所：前あしは まんなかに そろえる（足先どうしが くっつかない はば）。うしろ足は、おりた こしの よこで たたむ
  const sitFoot = LEGS.map(Lg => {
    if (!Lg.hind) return [Lg.s * .09, ANK, Lg.foot[2] - .005];
    const qc = new T.Quaternion().setFromAxisAngle(AX, -SIT_C), qp = new T.Quaternion().setFromAxisAngle(AX, -(SIT_C + SIT_BEND));
    const m = MID.clone().sub(S0).applyQuaternion(qc).add(S0), hip = V3(Lg.j0).sub(MID).applyQuaternion(qp).add(m);
    return [Lg.s * (Math.abs(hip.x) + .155), ANK, hip.z + .17];   // うしろ足は たたむ（ひざが 上・外へ）。足先は 前あしより うしろ・外に 出す＝ななめ上から 見て 前あしと かさならず、2D の 正面の 絵と 同じ ように りょうわきに 見える
  });

  root.userData.height = .33 + UP;
  root.userData.ink = kit.ink; root.userData.flats = kit.flats;
  root.userData.size = { H: .33 + UP, BW: BR[0], BH: BR[1], BL: BR[2], HR, headY: HEAD[1], headZ: HEAD[2], top: HEAD[1] + HR[1] + .2, fit: HEAD[1] - UP + HR[1] + .1 };
  root.userData.rig3 = { head, eyes, ears, tongue, tongue0: tongue.position.clone(), mouthW, mouthO, blush, brow, chestG, pelvisG, neckG, pawG, tailG, ends, bChest, bPelvis, legRig, hnBones, skeleton, skin,
    sitC: SIT_C, sitP: SIT_BEND, sitFoot, begA: BEG_A, begLift: BEG_LIFT, lieDrop: .13 + UP, seed: (rgb(cHex.main)[0] % 17) / 10,
    st: null };
  poseDaizu(root, 0, 0, { sit: 0 });
  return root;
}

export function disposePet3D(pet){
  const R = pet.userData.rig3; if (R && R.skeleton) R.skeleton.dispose();
  V2.disposePet3D(pet);
}

/* ===== ポーズ =====
 * 足：ついている 足は 世界に のこす（うちのこが すすむ・まわる ぶん、うちのこの 中では うしろへ うごく）。歩みの 時計が その 足の ばんに なったら、
 * 持ち上げて「もとの 場所＋すすむ ぶんの はんぶん 前」へ ふみ出す。止まったら、ずれた 足を 1本ずつ もとの 場所へ もどす。
 * からだ：足が とどく 高さまで かたと こしが 下がる（1歩ごとの 小さな 上下）、こしは 歩みに 合わせて すこし ふる。
 * 足の ほねは、つけね → 足首を 2本の ほねの IK で むすぶ（前あしは 手首が 前へ、うしろあしは かかとが うしろへ まがる） */
const BEG_PAW = [.105, .22, .47];                                       // おねだり：前足の 先（むねの 毛の 下・おなかの 前＝線が 出る ところ）
const DUTY = .58, STRIDE = .33, PH = [0, .5, .56, .06];                 // ついている わりあい・1まわりで すすむ きょり・足ごとの ずれ（左前・右前・左うしろ・右うしろ）
const LIE_FOOT = [[.12, .045, .5], [-.12, .045, .5], [.26, .045, .07], [-.26, .045, .07]];   // ねる：前あしは 前へ のばす・うしろ足は おなかの よこから 前へ
const _J = new T.Vector3(), _A = new T.Vector3(), _M = new T.Vector3(), _P = new T.Vector3(), _S0 = new T.Vector3(), _Mp = new T.Vector3(), _e = new T.Vector3();
const _qc = new T.Quaternion(), _qp = new T.Quaternion(), _qy = new T.Quaternion(), _qn = new T.Quaternion(), _rc = new T.Vector3();
const RC = new T.Vector3(...RING.c), HEAD_RC = new T.Vector3(HEAD[0] - RING.c[0], HEAD[1] - RING.c[1], HEAD[2] - RING.c[2]), KN = .5;
const lerp = (a, b, t) => a + (b - a) * t;
function newState(R){
  return { phi: 0, v: 0, dropF: 0, dropH: 0, legs: R.legRig.map(g => ({ p: g.home.clone(), sw: null, cyc: -1, lift: 0, pitch: 0 })),
    bounce: 0, bounceV: 0, lastBy: 0, wagT: 0 };
}
// ばね（x を target へ。w＝はやさ、z＝おさえ）。こまが あらい ときは こまかく わけて すすめる
function spring(o, kx, kv, target, w, z, dt){
  const n = Math.max(1, Math.ceil(dt / .012)), h = dt / n;
  for (let i = 0; i < n; i++){ o[kv] += (-w * w * (o[kx] - target) - 2 * z * w * o[kv]) * h; o[kx] += o[kv] * h; }
}
export function poseDaizu(pet, t, dt, s = {}){
  const R = pet.userData.rig3; if (!R) return;
  const st = R.st || (R.st = newState(R));
  const calm = !!s.calm, tt = calm ? 0 : t; dt = clamp(dt || 0, 0, .1);
  const lie = clamp01(s.lie), sit = clamp01(s.sit) * (1 - lie), sleep = clamp01(s.sleep), happy = s.happy || 0;
  const airY = Math.max(0, s.air || 0), wAir = SS(airY, .03, .14), crouch = clamp01(s.crouch), land = clamp01(s.land);
  const up = (1 - sit) * (1 - lie);
  const beg = clamp01(s.beg) * sit, bow = clamp01(s.bow) * up * (1 - wAir), drop = clamp01(s.headDrop) * (1 - wAir), sad = clamp01(s.sad), wag = clamp01(s.wag);
  const free = clamp01(s.free), curl = clamp01(s.curl), pawUp = clamp01(s.pawUp), pawHigh = clamp01(s.pawHigh), pawLeg = s.pawSide ? 1 : 0;
  const scr = clamp01(s.scratch) * sit, tailUp = clamp01(s.tailUp), tailBack = clamp01(s.tailBack);

  /* --- 足の 場所 --- */
  const dx = s.dx || 0, dz = s.dz || 0, dth = s.dth || 0, cs = Math.cos(dth), sn = Math.sin(dth);
  const vx = dt > 0 ? dx / dt : 0, vz = dt > 0 ? dz / dt : 0, om = dt > 0 ? dth / dt : 0;
  const speed = Math.hypot(vx, vz), vEff = speed + Math.abs(om) * .2;
  st.v += (speed - st.v) * (1 - Math.exp(-dt * 10));
  const hold = up < .5 || wAir > .5 || free > .5;    // すわる・ねる・とぶ・ころがる：足は きまった 場所へ
  const moving = vEff > .05 && !hold;
  const f = clamp(vEff / STRIDE, 1.5, 3.6);
  if (moving) st.phi += f * dt;
  let swinging = 0; for (const g of st.legs) if (g.sw) swinging++;
  const mv = p => { const x = p.x - dx, z = p.z - dz; p.x = x * cs - z * sn; p.z = x * sn + z * cs; };
  st.legs.forEach((g, i) => {
    const home = R.legRig[i].home;
    if (g.sw) mv(g.sw.from); else mv(g.p);
    const u = st.phi + PH[i], cyc = Math.floor(u), uf = u - cyc;
    if (!g.sw){
      const far = Math.hypot(g.p.x - home.x, g.p.z - home.z);
      if (moving ? ((uf >= DUTY && g.cyc !== cyc) || far > .14) : (far > .02 && swinging === 0)){
        g.sw = { t: 0, dur: moving ? Math.max(.1, (1 - (uf >= DUTY ? uf : DUTY)) / f) : .15, from: g.p.clone(), lift: moving ? .034 + .04 * clamp01(st.v / .8) : .026 };
        g.cyc = cyc; swinging++;
      } else {
        // はなれる 直前：かかとが 先に うく
        g.pitch = moving ? .3 * SS(uf, DUTY - .1, DUTY) : 0; g.lift = 0;
      }
    }
    if (g.sw){
      const w = g.sw; w.t += dt / w.dur;
      const k = clamp01(w.t), e = k * k * (3 - 2 * k);
      let lx = 0, lz = 0;
      if (moving){ const lead = DUTY / (2 * f); lx = (vx + om * home.z) * lead; lz = (vz - om * home.x) * lead; const l = Math.hypot(lx, lz); if (l > .11){ lx *= .11 / l; lz *= .11 / l; } }
      g.p.x = w.from.x + (home.x + lx - w.from.x) * e; g.p.z = w.from.z + (home.z + lz - w.from.z) * e;
      g.lift = w.lift * Math.pow(Math.sin(Math.PI * Math.pow(k, .85)), .9);
      g.pitch = .55 * (1 - k) * Math.sin(Math.PI * Math.pow(k, .6)) + .3 * (1 - SS(k, 0, .25)) - .2 * SS(k, .5, .85) * (1 - SS(k, .88, 1));   // はなれる とき つま先 下 → おりる 前に つま先 上
      if (w.t >= 1){ g.sw = null; g.lift = 0; g.pitch = 0; }
    }
  });

  /* --- からだ（むね・こし） --- */
  const gaitAmt = SS(st.v, .04, .35) * up * (1 - wAir), ph2 = st.phi * Math.PI * 2;
  const breath = calm ? 0 : Math.sin(tt * (sleep > .5 ? 1.5 : 2.3));
  const thC = R.sitC * sit + R.begA * beg, thP = (R.sitC + R.sitP) * sit + R.begA * beg;
  const swing = Math.cos(ph2 - .44 * Math.PI * 2);                                  // 左の うしろ足が 前へ 出きった ところで 1
  const bob = gaitAmt * (.012 + .014 * (1 + Math.cos(2 * ph2 - 1.04 * Math.PI)));       // あるく ときの はずみ（ななめの 2本が ついた まんなかで ひくく、ふみかえる ところで 高い）
  const by = -R.lieDrop * lie + airY - .05 * crouch - .05 * Math.sin(Math.PI * land) + .003 * breath * (1 - wAir) - bob + R.begLift * beg - .17 * bow - .035 * drop * up;
  _qc.setFromAxisAngle(AX, -thC - .04 * crouch + .05 * wAir + .46 * bow + .1 * drop * up).premultiply(_qy.setFromAxisAngle(AY, .03 * gaitAmt * swing));
  _qp.setFromAxisAngle(AX, -thP + .06 * crouch - .08 * wAir + .12 * bow).premultiply(_qy.setFromAxisAngle(AY, -.075 * gaitAmt * swing));
  _S0.copy(S0); _S0.x += .006 * gaitAmt * Math.sin(ph2 - .3); _S0.y += by; _S0.z += -.012 * sit;
  _Mp.copy(MID).sub(S0).applyQuaternion(_qc).add(_S0);
  // 足が とどく 高さまで 下げる（ついている 足だけ）
  let needF = 0, needH = 0;
  if (!hold) R.legRig.forEach((rig, i) => {
    const g = st.legs[i]; if (g.sw) return;
    const front = !rig.L.hind, Lmax = (rig.L.a + rig.L.b) * .985;
    if (front) _J.copy(rig.j0).sub(S0).applyQuaternion(_qc).add(_S0); else _J.copy(rig.j0).sub(MID).applyQuaternion(_qp).add(_Mp);
    const dh2 = (_J.x - g.p.x) ** 2 + (_J.z - g.p.z) ** 2, need = _J.y - (ANK + Math.sqrt(Math.max(0, Lmax * Lmax - dh2)));
    if (front) needF = Math.max(needF, need); else needH = Math.max(needH, need);
  });
  const kd = 1 - Math.exp(-dt * 28);
  st.dropF += (Math.min(.06, needF) - st.dropF) * kd; st.dropH += (Math.min(.06, needH) - st.dropH) * kd;
  _S0.y -= st.dropF; _Mp.y -= st.dropH;
  R.bChest.quaternion.copy(_qc); R.bChest.position.copy(_S0).sub(_e.copy(S0).applyQuaternion(_qc));
  R.bPelvis.quaternion.copy(_qp); R.bPelvis.position.copy(_Mp).sub(_e.copy(MID).applyQuaternion(_qp));
  R.chestG.position.copy(R.bChest.position); R.chestG.quaternion.copy(_qc);
  R.pelvisG.position.copy(R.bPelvis.position); R.pelvisG.quaternion.copy(_qp);

  /* --- 足の ほね（IK） --- */
  R.legRig.forEach((rig, i) => {
    const g = st.legs[i], Lg = rig.L, front = !Lg.hind;
    if (front) _J.copy(rig.j0).sub(S0).applyQuaternion(_qc).add(_S0); else _J.copy(rig.j0).sub(MID).applyQuaternion(_qp).add(_Mp);
    let pitch = g.pitch;
    _A.set(g.p.x, ANK + g.lift + Math.max(0, .1 * Math.sin(g.pitch)), g.p.z); _P.copy(rig.pole);
    if (sit > 0){
      const q = R.sitFoot[i]; _A.x = lerp(_A.x, q[0], sit); _A.z = lerp(_A.z, q[2], sit); _A.y = lerp(_A.y, q[1], sit) + .03 * Math.sin(Math.PI * sit);
      if (!front) _P.lerp(_e.set(Lg.s * .6, .7, .2), sit);
    }
    if (lie > 0){
      const q = LIE_FOOT[i]; _A.x = lerp(_A.x, q[0], lie); _A.z = lerp(_A.z, q[2], lie); _A.y = lerp(_A.y, q[1], lie);
      if (!front) _P.lerp(_e.set(Lg.s * .9, .35, 0), lie); else _P.lerp(_e.set(Lg.s * .3, .9, .3), lie);
    }
    if (front && beg > 0){
      // おねだり：むねの 前で 足先を たらす（むねに ついて うごく 点）。paw で かわりばんこに ふる
      _e.set(Lg.s * BEG_PAW[0], BEG_PAW[1] + UP, BEG_PAW[2]).sub(S0).applyQuaternion(_qc).add(_S0);
      _e.y += .03 * Math.sin(tt * 9 + (Lg.s > 0 ? 0 : Math.PI)) * clamp(s.paw || 0, 0, 3);   // 1 より 大きい paw＝大きく ふる（ダンス）
      _A.lerp(_e, beg); pitch = lerp(pitch, 1.05, beg); _P.lerp(_e.set(Lg.s * .55, -.5, .65), beg);
    }
    if (front && bow > 0){ _A.z += .15 * bow; _A.x += Lg.s * .02 * bow; }
    if (free > 0){
      // ごろん・ばたん：足は ゆかに つけず、からだに ついて うごく（つけねから からだの 下の むきへ）。curl で まげる＝前あしは むねの 前、うしろ足は おなかの よこ。
      // paw で かわりばんこに ぱたぱた
      const wig = curl * clamp01(s.paw) * Math.sin(tt * 7 + (Lg.s > 0 ? 0 : Math.PI) + (front ? 0 : 1.3));
      if (front) _e.set(_J.x + Lg.s * .03 * curl, _J.y - lerp(.33, .2, curl) + .03 * wig, _J.z + lerp(.07, .14, curl) + .025 * wig);
      else _e.set(_J.x + Lg.s * .09 * curl, _J.y - lerp(.35, .21, curl) + .015 * wig, _J.z + lerp(-.06, .1, curl) + .01 * wig);
      _A.lerp(_e, free); pitch = lerp(pitch, lerp(.3, .95, curl), free);
      if (front) _P.lerp(_e.set(Lg.s * .2, -.2, 1), free); else _P.lerp(_e.set(Lg.s * .3, .1, -1), free);
    }
    let big = 1;
    if (!front && Lg.s > 0 && scr > 0){
      // かく：左の うしろ足を くびの よこ（えりの 毛の 外がわ）まで 上げて、こまかく ふる。みじかい 足では 毛の 中に かくれるので、その あいだだけ 足を 大きく する
      // （2D の 絵も、かく ときは 長い うしろ足を べつに 描いて いる＝pvx-hind）
      const kick = calm ? 0 : Math.sin(tt * 30);
      big = 1 + .5 * scr;
      _e.set(.5, .5 + .05 * kick, .08 + .03 * Math.cos(tt * 30));
      _A.lerp(_e, scr); pitch = lerp(pitch, -.5, scr); _P.lerp(_e.set(.6, -.3, -.6), scr);
    }
    if (wAir > 0){
      _e.copy(_J); _e.y -= front ? .25 : .24; _e.z += front ? .11 : -.12;
      _A.lerp(_e, wAir); pitch = lerp(pitch, front ? .5 : .65, wAir);
    }
    if (front && i === pawLeg && pawUp > 0){
      // 前あしを 1本 上げる：お手（前へ さし出す）〜 ハイタッチ（高く 上げて、足の うらを こちらへ）
      _e.set(_J.x + Lg.s * lerp(.07, .2, pawHigh), _J.y + lerp(-.02, .25, pawHigh), _J.z + lerp(.33, .14, pawHigh));
      _A.lerp(_e, pawUp); pitch = lerp(pitch, lerp(.15, -1.1, pawHigh), pawUp); _P.lerp(_e.set(Lg.s * .5, -.8, .3), pawUp);
    }
    _e.copy(_A); ik2(_J, _A, Lg.a * big, Lg.b * big, _P, _M); g.err = _e.distanceTo(_A);   // とどかなかった ぶん（ためし用）
    rig.upper.scale.setScalar(big); rig.lower.scale.setScalar(big); rig.paw.scale.setScalar(big);
    rig.upper.quaternion.setFromUnitVectors(rig.dirU, _e.subVectors(_M, _J).normalize()); rig.upper.position.copy(_J).sub(_e.copy(rig.j0).multiplyScalar(big).applyQuaternion(rig.upper.quaternion));
    if (!front){
      // ふとももの ふくらみ：すわると 大きく まるく なって よこへ はり出す（2D の 正面の 絵の、からだの りょうわきの まるみ）
      const hb = R.hnBones[i - 2], hs = 1 + .36 * sit; hb.quaternion.copy(_qp).slerp(rig.upper.quaternion, .35); hb.scale.setScalar(hs);
      hb.position.copy(_J).sub(_e.copy(rig.j0).multiplyScalar(hs).applyQuaternion(hb.quaternion)); hb.position.x += Lg.s * .07 * sit;
    }
    rig.lower.quaternion.setFromUnitVectors(rig.dirL, _e.subVectors(_A, _M).normalize()); rig.lower.position.copy(_M).sub(_e.copy(rig.j1).multiplyScalar(big).applyQuaternion(rig.lower.quaternion));
    rig.paw.quaternion.setFromAxisAngle(AX, pitch); if (!front && sit > 0) rig.paw.quaternion.premultiply(_qy.setFromAxisAngle(AY, Lg.s * .32 * sit));
    rig.paw.position.copy(_A).sub(_e.copy(rig.j2).multiplyScalar(big).applyQuaternion(rig.paw.quaternion));
    R.pawG[i].position.copy(rig.paw.position); R.pawG[i].quaternion.copy(rig.paw.quaternion); R.pawG[i].scale.setScalar(big);
  });

  /* --- 頭・くび・しっぽ・耳・マフラーの はし --- */
  // はずみ（からだの 上下の うごきに おくれて ついてくる もの：耳・マフラーの はし・しっぽ）
  const byNow = by - st.dropF, acc = dt > 0 ? clamp((byNow - st.lastBy) / dt, -3, 3) : 0; st.lastBy = byNow;
  spring(st, 'bounce', 'bounceV', calm ? 0 : -acc * .05, 16, .32, dt);
  const head = R.head, sleepDrop = .13 * sleep;
  // くび：わの まんなかは むねに ついて うごく。かたむきは むねの はんぶん（すわっても マフラーが 口に かからない）。頭は その 上に、水平の まま
  _qn.setFromAxisAngle(AX, -KN * thC - .04 * crouch + .05 * wAir + .2 * bow + .3 * drop).premultiply(_qy.setFromAxisAngle(AY, .03 * gaitAmt * swing));
  _rc.copy(RC).sub(S0).applyQuaternion(_qc).add(_S0); _rc.y -= .07 * sleep + .07 * drop; _rc.z += .02 * sleep + .03 * drop;
  R.neckG.quaternion.copy(_qn); R.neckG.position.copy(_rc).sub(_e.copy(RC).applyQuaternion(_qn));
  _e.copy(HEAD_RC).applyQuaternion(_qn).add(_rc);
  const chewT = clamp01(s.chew), chewPh = Math.sin(tt * 19);
  head.position.set(_e.x * .5, _e.y - (sleepDrop - .07 * sleep) + .004 * breath - .15 * drop + .008 * chewT * chewPh, _e.z + .03 * sleep + .07 * drop);
  if (s.headOff){ head.position.x += s.headOff[0]; head.position.y += s.headOff[1]; head.position.z += s.headOff[2]; }
  head.rotation.set((s.pitch || 0) + .028 * gaitAmt * Math.sin(ph2 * 2 + .6) + .1 * sleep + .05 * crouch - .06 * wAir + .62 * drop + .1 * sad + .03 * chewT * chewPh + (gaitAmt > .1 ? 0 : .012 * Math.sin(tt * 1.65)),
    s.yaw || 0, (s.roll || 0) + (gaitAmt > .1 || sleep > .1 ? 0 : .03 * Math.sin(tt * 1.34)));
  // しっぽ：こしが たおれても 立てたまま。すわると 左へ たおして 前から 見える ように。うれしい とき・あるく ときは はやく ふる
  const fast = happy > .3 || wag > .3, wagHz = (fast ? 7.4 : gaitAmt > .5 ? 6 : 3.4);
  st.wagT += dt * wagHz * (calm ? 0 : 1);
  const wave = Math.sin(st.wagT) * (fast ? 1 : .55) * (1 - .9 * sleep) * (1 - .7 * sad);
  // tailUp：ぴんと 立てる（ふらずに のばして、こきざみに ふるえる。すわって いる ときは よこへ たおした まま＝前から 見える）。
  // tailBack：うしろへ ねかせる（ごろん＝せなかの 下に しかない）
  const tu = tailUp * (1 - sit);
  R.tailG.rotation.set(thP * .8 + .25 * lie - .2 * wAir + st.bounce * 1.2 - .35 * sad - .12 * bow - .32 * tu - 1.25 * tailBack,
    (wave * .3 * (1 - tailUp) + .5 * sit) * (1 - .6 * tu), (wave * .3 * (1 - tailUp) - (.95 - .22 * tailUp) * sit - .3 * lie) * (1 - .6 * tu) * (1 - .5 * tailBack) + (calm ? 0 : .06 * tailUp * Math.sin(tt * 40)));
  R.tailG.scale.setScalar(1 + .22 * tailUp);
  // 耳：はずみ と 耳ぴく
  R.ears.forEach((e, i) => {
    const sg = i ? 1 : -1, tw = s.ear ? Math.sin(s.ear * Math.PI * 5) * .24 * (1 - s.ear) : 0;
    e.g.rotation.set(e.rx - st.bounce * 2.2 - .22 * sad, e.ry, e.rz + (i === 0 ? tw : 0) - sg * (happy > .5 ? .07 : 0) - sg * .3 * sad + sg * .02 * Math.sin(tt * 1.1 + i));
  });
  // マフラーの はし：外へ ふれる だけ（からだの 中へは 入らない）
  R.ends.forEach((e, j) => {
    const a = clamp(st.bounce * 3.2 + gaitAmt * .05 * Math.sin(ph2 * 2 + j) + .5 * wAir, -.03, .9);
    e.g.rotation.set(-a * .8, 0, a * .5 + gaitAmt * .04 * Math.sin(ph2 + j * 1.3));
  });
  // 目・口・ほっぺ
  const blink = calm ? 0 : Math.max(0, 1 - Math.abs((tt + R.seed) % 4.3 - 3.6) / .11);
  // eyes：'closed'（とじる）・'happy'（にこにこ＝口も あける）・'smile'（にこにこの 目だけ＝口は とじた まま。かく とき）
  const mode = sleep > .5 || s.eyes === 'closed' ? 'closed' : happy > .5 || s.eyes === 'happy' || s.eyes === 'smile' ? 'happy' : 'open';
  const openM = sleep > .5 ? false : chewT > .5 ? chewPh > .1 : (s.mouth || 0) > .5 || (mode === 'happy' && (happy > .5 || s.eyes === 'happy'));
  for (const e of R.eyes){
    const p = e.userData.parts;
    p.open.visible = mode === 'open'; p.happy.visible = mode === 'happy'; p.closed.visible = mode === 'closed';
    p.open.scale.y = 1 - .92 * blink;
  }
  R.mouthW.visible = !openM; R.mouthO.visible = openM; R.blush.visible = mode === 'happy';
  if (R.brow) R.brow.visible = sad > .5 && mode === 'open';
  if (R.tongue){
    // べろ：はぁはぁ（pant）・出した まま（tongue）・ぺろり（lick＝進み 0〜1：出して、上の くちびるを 左から 右へ なめて、しまう）
    const lick = clamp01(s.lick), tg = R.tongue, T0 = R.tongue0;
    tg.visible = lick > 0 && lick < 1 ? true : (!!s.pant && mode !== 'closed' || !!s.tongue) && !openM;
    if (lick > 0 && lick < 1){
      const e = Math.pow(Math.sin(Math.PI * lick), .6), sw = Math.sin((lick - .5) * Math.PI * 1.15);
      tg.position.set(T0.x + .055 * sw * e, T0.y + .042 * e, T0.z + .03 * e); tg.rotation.set(.45 - .85 * e, 0, -.7 * sw * e);
    } else { tg.position.copy(T0); tg.rotation.set(.45, 0, 0); }
  }
}

/* からだを 前後の 軸（むねと こしの まんなかを とおる 線）の まわりに a だけ ころがす ときの、入れものの ずれ（ごろん・ばたんきゅー・げいの「ごろん」）。
 * a：角度（+ で うちのこの 右へ たおれる。入れものの rotation.z に 入れる）、lie：ねそべり（0〜1）。
 * out.x・out.y：入れものの 場所の ずれ（うちのこの 単位。軸が よこに ずれず、よこむき・あおむけで からだが ゆかに のる 高さに なる）。
 * out.head：頭の ずれ [x, y, z]（poseDaizu の headOff に。よこむき・あおむけで 頭が ゆかに のる） */
export function rollOffset(a, lie, out){
  const h0 = BC[1] - (.13 + UP) * lie, sn = Math.sin(a), c = Math.cos(a), u = (1 - c) / 2;
  const hT = h0 + (.06 * sn * sn + .075 * u * u) * lie;
  out.x = h0 * sn; out.y = hT - h0 * c;
  out.head[0] = .06 * sn * lie; out.head[1] = -.5 * u * lie; out.head[2] = .2 * u * lie;
  return out;
}

/* ためし用（tools の 計測） */
export const __dbg = { torsoPuff, torsoSmooth, manePuff, maneSmooth, tailPuff, tailSmooth, sdfMesh, collarD, plugD, coreD, LEGS, RING, CELL };
