/* 3D の おへや：うちのこの しっぽ（2D の 6しゅるい）。docs/ROOM3D_DESIGN.md 7章
 *
 * 作りは 2とおり：
 * - かたまり（plume＝ふさふさの 毛玉・curl＝まいた しっぽ・stub＝みじかい しっぽ）：形は かえずに、つけねの 入れもの（tailG。こしに つく）を まわして ふる。
 * - チューブ（straight＝犬の ふつうの しっぽ・long＝ねこの 長い しっぽ・fluffy＝ねこの ふさふさ）：中心線の 点を 毎こま 計算して、頂点を 置きなおす（ほねは つかわない）。
 *   体勢ごとの 形（立つ・すわる〈ゆかを よこへ まわる〉・ねる〈ゆかに そわせる〉・ぴん〈まっすぐ 上〉・うしろへ ねかせる）を まぜてから、つけねから 先へ 少しずつ
 *   まげて ふる（先ほど おくれる＝しなる）。すわる・ねるの 形は うちのこの 入れもの（root）の 中の 場所、ほかは こし（pelvisG）に ついて うごく。
 *
 *   buildTail(X)      … X：{ kit, root, pelvisG, L, Z, col, M, sdfMesh }。bake の 前に よぶ（かたまりの 形は まとめられる）。返す：T（下の 2つに わたす）
 *   finishTail(T, sitPivot) … bake の あとに よぶ（チューブの メッシュを 足す。sitPivot＝すわった ときの しっぽの つけねの 場所〈root の 中〉）
 *   poseTail(T, p)    … こまごと。p：{ thP〈こしの かたむき〉, sit, lie, wAir, bounce, sad, bow, tailUp, tailBack, roll〈からだを ころがして いる 0〜1〉,
 *                          wave〈かたまりを ふる −1〜1〉, amp・phase〈チューブを ふる 大きさと 時計〉, calm, tt } */
import * as T3 from 'three';
import * as V2 from './pet3d_v2.js';
import { CELL, PID } from './shape3d.js';

const { SS, clamp, ball, puffField, fleeceField, tube, pidAttr } = V2.__v3;
const AXX = new T3.Vector3(1, 0, 0), AYY = new T3.Vector3(0, 1, 0);
const lerp = (a, b, t) => a + (b - a) * t;

/* 中心線の 点（[x, y, z] の ならび）を、なめらかな 線（Catmull-Rom）の 上の n こに とりなおす（長さで ひとしく） */
function resample(pts, n){
  const c = new T3.CatmullRomCurve3(pts.map(p => new T3.Vector3(p[0], p[1], p[2])));
  return c.getSpacedPoints(n - 1);
}

export function buildTail(X){
  const { kit, root, pelvisG, L, Z, col, M, sdfMesh } = X, Q = kit.seg, cHex = L.colors, coat = L.coat, cat = Z.cat;
  const tailG = kit.group(pelvisG, ...Z.TAIL_PIVOT, 'tail'); tailG.userData.pid = PID.tail; tailG.rotation.order = 'YXZ';
  const tipCol = cHex.tailTip ? new T3.Color(cHex.tailTip) : null;
  const tt = L.tail, furry = coat === 'fluffy' || coat === 'long';
  const Tl = { tailG, kind: tt, dyn: null, kit, root, pelvisG, Z, cat, hz: tt === 'plume' ? 1 : tt === 'curl' ? 1.1 : tt === 'stub' ? 1.4 : tt === 'straight' ? 1 : .5,
    amp: tt === 'straight' ? .5 : .28 };   // hz＝ふる はやさの ばいりつ・amp＝チューブを ふる 大きさ（ラジアン）
  const stripeRing = u => M.stripes ? 1 - SS(Math.abs(((u / .15) % 1) - .5), .16, .24) : 0;
  const paintTail = (tipFrom, stripes) => (u, a, out) => {
    out.copy(col.tail);
    if (stripes && M.stripes) out.lerp(M.stripes, stripeRing(u) * (1 - SS(u, .86, .9)) * SS(u, .08, .12));
    if (tipCol) out.lerp(tipCol, SS(u, tipFrom, tipFrom + .08));
  };
  if (tt === 'plume'){
    if (coat === 'curly'){
      // 巻き毛（トイプードル）：みじかい じくの 先に 毛玉
      kit.add(tailG, tube([[0, -.03, .03], [0, .08, -.03], [0, .17, -.05]], 10, 8, () => .036, paintTail(2, false)), kit.paint);
      const pf = fleeceField(false), c0 = tipCol || col.tail;
      kit.add(tailG, ball(Q(32), Q(24), (x, y, z) => pf(x, y, z).r, (x, y, z, o) => o.copy(c0).multiplyScalar(pf(x, y, z).v)), kit.paint, 0, .25, -.05, .118, .118, .118);
      Tl.pom = true;
    } else {
      // ふさふさの 毛玉（おしりの 上から せなかへ かぶさる）。形は shape3d.js（ふつうの 足の 高さで 書いて ある＝作ってから つけねを 原点に）
      const geo = sdfMesh(Z.tailPuff, Z.tailSmooth, [-.26, .38 + Z.UP0, -.64], [.26, .92 + Z.UP0, -.1], CELL.tail,
        tipCol ? (x, y, z, nx, ny, nz, c) => c.copy(col.tail).lerp(tipCol, SS(y - Z.UP0, .66, .76)) : (x, y, z, nx, ny, nz, c) => c.copy(col.tail));
      geo.translate(-Z.TAIL_PIVOT0[0], -Z.TAIL_PIVOT0[1], -Z.TAIL_PIVOT0[2]);
      kit.add(tailG, geo, kit.paint).name = 'plume';
    }
  } else if (tt === 'curl'){
    // まいた しっぽ（柴犬・秋田犬・パグ）：せなかの 上で くるんと ひとまき（2D の 正面の 絵と 同じ むき＝うちのこの 左へ まく）
    const pts = [[0, -.04, .05], [0, 0, 0], [-.08, .12, -.1], [-.065, .27, -.14], [.044, .35, -.13], [.17, .32, -.11], [.21, .22, -.11], [.16, .17, -.14], [.12, .19, -.156]];
    const k = coat === 'fluffy' ? 1.3 : coat === 'long' ? 1.2 : 1;
    kit.add(tailG, tube(pts, Q(46), Q(14), u => k * (.062 + .05 * Math.pow(Math.sin(Math.PI * u), .55) - .06 * SS(u, .79, 1)), paintTail(.8, false)), kit.paint).name = 'curl';
  } else if (tt === 'stub'){
    const st = furry ? puffField(12, 4.4) : null;
    kit.add(tailG, ball(Q(20), Q(16), st ? (x, y, z) => 1 + .2 * (st(x, y, z) - .8) : null, (x, y, z, o) => o.copy(tipCol || col.tail)), kit.paint, 0, .03, -.02, .075, .07, .075).name = 'stub';
  } else {
    // チューブ：体勢ごとの 中心線（つけねを 原点に。立つ S・ぴん U・うしろ K は こしの 入れものの むき、すわる T・ねる Lz は root の むきで 高さ y は ゆかからの 高さ）
    const dog = tt === 'straight', fat = tt === 'fluffy', N = dog ? 6 : 8;
    const S = dog ? [[0, 0, 0], [0, .08, -.12], [0, .2, -.2], [0, .33, -.24]] : [[0, 0, 0], [0, .02, -.15], [0, .12, -.27], [0, .3, -.31], [0, .45, -.25], [0, .5, -.17]];
    const U = dog ? [[0, 0, 0], [0, .13, -.05], [0, .27, -.07], [0, .4, -.06]] : [[0, 0, 0], [0, .15, -.07], [0, .32, -.09], [0, .48, -.09], [0, .62, -.06], [0, .68, .01]];
    const K = dog ? [[0, 0, 0], [0, 0, -.13], [0, -.01, -.27], [0, -.02, -.4]] : [[0, 0, 0], [0, 0, -.17], [0, -.01, -.34], [0, -.02, -.5], [0, -.02, -.66]];
    const Ts = dog ? [[0, 0, 0], [.1, .08, -.07], [.24, .055, -.05], [.36, .085, .05]] : [[0, 0, 0], [.14, .075, -.1], [.31, .06, 0], [.4, .06, .17], [.41, .1, .33], [.37, .26, .4]];
    const Ls = dog ? [[0, 0, 0], [.05, .12, -.1], [.15, .055, -.19], [.28, .055, -.2]] : [[0, 0, 0], [.09, .11, -.12], [.25, .055, -.15], [.39, .055, -.02], [.43, .055, .17], [.39, .07, .33]];
    const r0 = dog ? (furry ? .068 : .052) : fat ? .085 : .044;
    const radius = dog ? u => r0 * (1 - .55 * SS(u, .3, 1)) * (u > .94 ? Math.sqrt(Math.max(.04, 1 - ((u - .94) / .06) ** 2)) : 1)
      : u => r0 * (fat ? 1 + .25 * Math.sin(Math.PI * u) : 1) * (u > .9 ? Math.sqrt(Math.max(.03, 1 - ((u - .9) / .1) ** 2)) : 1);
    Tl.dyn = { N, dog, fat, rows: Q(dog ? 22 : 40), radial: Q(dog ? 12 : 14), radius, paint: paintTail(dog ? .78 : .82, !dog),
      S: resample(S, N), U: resample(U, N), K: resample(K, N), Ts, Ls };
  }
  return Tl;
}

/* チューブの メッシュを 作る（bake の あと。頂点は 毎こま poseTail が 置く） */
export function finishTail(Tl, sitPivot, liePivot){
  const D = Tl.dyn; if (!D) return;
  const { rows, radial, N } = D, nv = (rows + 1) * radial, pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), colr = new Float32Array(nv * 3), idx = [], c = new T3.Color();
  D.rad = new Float32Array(rows + 1);
  for (let i = 0; i <= rows; i++){
    const u = i / rows; D.rad[i] = D.radius(u);
    for (let j = 0; j < radial; j++){
      D.paint(u, j / radial, c); c.toArray(colr, (i * radial + j) * 3);
      if (i){ const a0 = (i - 1) * radial + j, a1 = (i - 1) * radial + (j + 1) % radial, b0 = a0 + radial, b1 = a1 + radial; idx.push(a0, a1, b0, b0, a1, b1); }
    }
  }
  D.rad[rows] = .001;   // 先は 1点に とじる
  const geo = new T3.BufferGeometry();
  geo.setAttribute('position', new T3.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T3.BufferAttribute(nor, 3)); geo.setAttribute('color', new T3.BufferAttribute(colr, 3));
  geo.setIndex(idx); pidAttr(geo, PID.tail);
  const m = Tl.kit.add(Tl.root, geo, Tl.kit.paint); m.name = 'tail-tube'; m.frustumCulled = false; m.userData.pid = PID.tail;
  D.mesh = m; D.geo = geo;
  // すわる・ねるの 形：つけねの 場所（root の 中）から。x・z は つけねから、y は ゆかからの 高さ（はじめの 点は つけね）
  const floorShape = (pts, pv) => resample(pts.map((p, i) => i ? [pv.x + p[0], p[1], pv.z + p[2]] : [pv.x, pv.y, pv.z]), N);
  D.T = floorShape(D.Ts, sitPivot); D.Lz = floorShape(D.Ls, liePivot);
  D.B = Array.from({ length: N }, () => new T3.Vector3()); D.C = Array.from({ length: N }, () => new T3.Vector3());
  D.P = Array.from({ length: rows + 1 }, () => new T3.Vector3());
}

const _p = new T3.Vector3(), _q = new T3.Vector3(), _d = new T3.Vector3(), _ax = new T3.Vector3(), _t = new T3.Vector3(), _n = new T3.Vector3(), _b = new T3.Vector3();
const _Q = new T3.Quaternion(), _q1 = new T3.Quaternion(), _q2 = new T3.Quaternion(), _piv = new T3.Vector3();
// なめらかな 線（Catmull-Rom。ひとしい きざみ）の 上の 点
function crPoint(C, t, out){
  const n = C.length, i = Math.min(n - 2, Math.floor(t)), f = t - i, p0 = C[Math.max(0, i - 1)], p1 = C[i], p2 = C[i + 1], p3 = C[Math.min(n - 1, i + 2)];
  const f2 = f * f, f3 = f2 * f, a = -.5 * f3 + f2 - .5 * f, b = 1.5 * f3 - 2.5 * f2 + 1, c = -1.5 * f3 + 2 * f2 + .5 * f, d = .5 * f3 - .5 * f2;
  return out.set(a * p0.x + b * p1.x + c * p2.x + d * p3.x, a * p0.y + b * p1.y + c * p2.y + d * p3.y, a * p0.z + b * p1.z + c * p2.z + d * p3.z);
}

export function poseTail(Tl, p){
  const g = Tl.tailG, kind = Tl.kind, { thP, sit, lie, wAir, bounce, sad, bow, tailUp, tailBack, wave, calm, tt } = p, tu = tailUp * (1 - sit);
  const quiver = calm ? 0 : .06 * tailUp * Math.sin(tt * 40);
  if (kind === 'plume'){
    // ふさふさの 毛玉：こしが たおれても 立てたまま。すわると 左へ たおして 前から 見える ように。tailUp：ぴんと 立てる（ふらずに のばして、こきざみに ふるえる）。
    // tailBack：うしろへ ねかせる（ごろん＝せなかの 下に しかない）
    g.rotation.set(thP * .8 + .25 * lie - .2 * wAir + bounce * 1.2 - .35 * sad - .12 * bow - .32 * tu - 1.25 * tailBack,
      (wave * .3 * (1 - tailUp) + .5 * sit) * (1 - .6 * tu), (wave * .3 * (1 - tailUp) - (.95 - .22 * tailUp) * sit - .3 * lie) * (1 - .6 * tu) * (1 - .5 * tailBack) + quiver);
    g.scale.setScalar(1 + .22 * tailUp);
    return;
  }
  if (kind === 'curl'){
    // まいた しっぽ：かたちの まま つけねから ふる。すわると 左へ たおして 前から 見える ように
    g.rotation.set(thP * .85 + .2 * lie - .15 * wAir + bounce * .9 - .4 * sad - .1 * bow - .15 * tu - 1.1 * tailBack,
      (wave * .22 * (1 - tailUp) + .45 * sit) * (1 - .5 * tu), (wave * .34 * (1 - tailUp) - .55 * sit - .25 * lie) * (1 - .5 * tailBack) + quiver);
    g.scale.setScalar(1 + .1 * tailUp);
    return;
  }
  if (kind === 'stub'){
    g.rotation.set(thP * .6 + bounce * .8 - .25 * sad - .3 * tu, wave * .55 * (1 - tailUp), wave * .25 * (1 - tailUp) + quiver);
    g.scale.setScalar(1 + .15 * tailUp);
    return;
  }
  /* チューブ */
  const D = Tl.dyn; if (!D || !D.mesh) return;
  const back = Math.max(tailBack, p.roll || 0), N = D.N, PG = Tl.pelvisG, wT = sit, wL = lie * (1 - back), wK = back * (1 - sit), wU = tu * (1 - wL) * (1 - wK), wS = Math.max(0, 1 - wT - wL - wK), floor = clamp(wT + wL, 0, 1);
  _piv.set(Tl.Z.TAIL_PIVOT[0], Tl.Z.TAIL_PIVOT[1], Tl.Z.TAIL_PIVOT[2]);
  // 体勢ごとの 形を まぜる（こしに つく 形は root の 中の 場所に なおしてから）
  for (let k = 0; k < N; k++){
    _p.copy(D.S[k]).lerp(D.U[k], wU);
    _q.copy(_p).multiplyScalar(wS).addScaledVector(D.K[k], wK).multiplyScalar(1 / Math.max(1e-6, wS + wK));   // こしの 中（つけねが 原点）
    _q.add(_piv).applyQuaternion(PG.quaternion).add(PG.position);
    D.B[k].copy(_q).multiplyScalar(wS + wK).addScaledVector(D.T[k], wT).addScaledVector(D.Lz[k], wL).multiplyScalar(1 / Math.max(1e-6, wS + wK + wT + wL));
  }
  // つけねは いつも こしの 上（すわる・ねるの 形の はじめの 点は、その 体勢の つけねの 場所＝とちゅうでは ずれるので 合わせる）
  _q.copy(_piv).applyQuaternion(PG.quaternion).add(PG.position).sub(D.B[0]);
  for (let k = 0; k < N; k++) D.B[k].addScaledVector(_q, 1 - k / (N - 1) * floor);
  // つけねから 先へ：ふる（よこへ まげる）・はずむ／しょんぼり（たてに まげる）。先ほど おくれる
  const amp = p.amp, lag = D.dog ? .55 : .85, up = 1 - floor;
  D.C[0].copy(D.B[0]); _Q.identity();
  for (let k = 0; k < N - 1; k++){
    _d.subVectors(D.B[k + 1], D.B[k]);
    // よこへ まげる 軸：その ふしの むきと よこ（x）に 直角。ゆかの 上の 形は たての 軸（ゆかを はく）
    _ax.crossVectors(_d, AXX); const l = _ax.length(); if (l > 1e-5) _ax.multiplyScalar(1 / l); else _ax.set(0, 0, 0);
    _ax.multiplyScalar(up).addScaledVector(AYY, floor).normalize();
    const w = D.dog ? (k === 0 ? 1 : .32) : .42, tipW = k / (N - 2);
    const a = amp * w * lerp(1, .25 + .9 * tipW, floor) * Math.sin(p.phase - k * lag) + (k === 0 ? quiver * 2 : 0);
    _q1.setFromAxisAngle(_ax, a);
    if (k === 0) _q1.premultiply(_q2.setFromAxisAngle(AXX, up * (bounce * 1.2 - .5 * sad - .25 * wAir - .12 * bow)));
    else if (k < 3) _q1.premultiply(_q2.setFromAxisAngle(AXX, up * (-.12 * sad + bounce * .3)));
    _Q.multiply(_q1);
    D.C[k + 1].copy(_d).applyQuaternion(_Q).add(D.C[k]);
  }
  // ゆかより 下へは 行かない
  for (let k = 1; k < N; k++){ const r = D.rad[Math.round(k / (N - 1) * D.rows)] + .004; if (D.C[k].y < r) D.C[k].y = r; }
  // 中心線 → 頂点
  const rows = D.rows, radial = D.radial, P = D.P, pos = D.geo.attributes.position.array, nor = D.geo.attributes.normal.array;
  for (let i = 0; i <= rows; i++) crPoint(D.C, i / rows * (N - 1), P[i]);
  for (let i = 0; i <= rows; i++){
    _t.subVectors(P[Math.min(rows, i + 1)], P[Math.max(0, i - 1)]).normalize();
    if (i === 0){ _n.copy(AXX).addScaledVector(_t, -_t.x); if (_n.lengthSq() < 1e-4) _n.set(0, 1, 0).addScaledVector(_t, -_t.y); _n.normalize(); }
    else _n.addScaledVector(_t, -_n.dot(_t)).normalize();
    _b.crossVectors(_t, _n);
    const r = D.rad[i], o = i * radial * 3;
    for (let j = 0; j < radial; j++){
      const a = j / radial * Math.PI * 2, cs = Math.cos(a), sn = Math.sin(a), nx = _n.x * cs + _b.x * sn, ny = _n.y * cs + _b.y * sn, nz = _n.z * cs + _b.z * sn;
      pos[o + j * 3] = P[i].x + nx * r; pos[o + j * 3 + 1] = P[i].y + ny * r; pos[o + j * 3 + 2] = P[i].z + nz * r;
      nor[o + j * 3] = nx; nor[o + j * 3 + 1] = ny; nor[o + j * 3 + 2] = nz;
    }
  }
  D.geo.attributes.position.needsUpdate = true; D.geo.attributes.normal.needsUpdate = true;
}
