/* 3D の おへや：うちのこの 3D（からだ・足・えりの 毛・しっぽ・マフラーを 組み立てて、ほねで うごかす。docs/ROOM3D_DESIGN.md 7章）
 *
 * だんかい 2 までは だいず（ポメラニアン）だけの 形（daizu3d.js）。だんかい 3（2026-12-04）で、look（犬・ねこ・毛・耳・口もと・しっぽ・顔と からだの もよう・足の 長さ）から
 * 組み立てる 形に した：形の 数と きょりの 関数は pet/shape3d.js（makeShape）、頭（顔・耳）は pet/head3d.js（buildHead）、しっぽは pet/tail3d.js、きせかえは pet/wear3d.js。
 * ポメラニアンの 見た目は だんかい 2（r4）と 同じ（tools/room3d/same.py で 絵を 1px で くらべる）。みための 値が 種類の 見本と ちがう ポメラニアン（耳が 立ち耳と 読みとられた 子＝だいず）も
 * r4 の 形で 作る（shape3d.js の look3D。2026-12-04：r5 で ことわりなく 形が かわって しまった のを もどした）。
 *
 * 作り：
 * - からだ・4本の 足・足先は、なめらかに つながった 1つの 形（SDF → メッシュ）。ほね（むね・こし・足ごとに 上・下・足先）で うごかすので、
 *   つけねと ひざが なめらかに まがる（べつの 部品を くっつけた 形では ない）。
 * - くびまわりの 毛は、くびを ぐるっと かこむ えり（かたの 上では もりあがり、むねでは 下へ ふくらむ）。マフラー・くびの きせかえは その 上を ひとまわり する わ。
 *   どこから 見ても とぎれない。なめらかな 毛の 子は えりが なく、わは 頭の すぐ 下の くびを かこむ。
 *   くびに なにも つけて いない ときは、えりの 毛が 頭の 下まで もり上がる（2026-12-11。わの 下の くびの つつが 見えない＝2D の 絵と 同じ、頭の すぐ 下から えりの 毛）。
 * - 足は 地面に ついた 足が すべらない（からだが すすむ ぶん うしろへ のこり、はなれると 前へ ふみ出す）。足の むきは 2本の ほねの IK。
 * - ぬり：2D の 絵（src/js_pet.js）と 同じ 色の 決め方（むね・おなか・足先・せなかだけ〈backOnly〉・くら〈saddle〉・ぶち・しま・はんてん）を 頂点の 色で。
 *
 *   makePet3D(look, wear)       … Three.js の Group。userData.size・ink・flats は v2 と 同じ 形。look：normalizeLook を とおした もの。wear：きせかえ { head, face, neck }（WEAR_BY_ID の 1つ か null）。
 *                                   マフラーは ここで 作り（はしが ゆれる）、ほかの きせかえは pet/wear3d.js（あたま・かおは 頭の、くびは くびの 入れものに つく）
 *   posePet(pet, t, dt, s)      … s：{ sit・lie・sleep・happy（0〜1）, dx・dz（この こまで すすんだ きょり。うちのこの 中の むき・単位）, dth（まわった 角）,
 *                                      air（とんでいる 高さ）, crouch・land（0〜1）, yaw・pitch・roll（頭）, ear（耳ぴく）, calm,
 *                                      beg（おねだり：すわって 前あしを むねの 前に）・paw（前あしを ふる）・bow（あそぼ：前を ひくく）・headDrop（頭を 下げる＝たべる・くんくん）,
 *                                      chew（もぐもぐ）・mouth（口を あける）・eyes（'closed'・'happy'・'smile'）・wag（しっぽを はやく）・sad（しょんぼり）・pant（べろ）,
 *                                      free（足を ゆかに つけない＝ごろん・ばたん）・curl（その 足を まげる）・pawUp（前あしを 1本 上げる＝お手）・pawHigh（高く＝ハイタッチ）・
 *                                      pawSide（0＝左・1＝右）・scratch（うしろ足で くびを かく）・tailUp（しっぽ ぴん）・tailBack（しっぽを うしろへ ねかせる）・
 *                                      lick（ぺろりの 進み 0〜1）・headOff（頭を ずらす [x, y, z]）・tongue（べろを 出す）・rolled（からだを ころがして いる 0〜1＝チューブの しっぽを うしろへ のばす）・
 *                                      groom（けづくろい：すわって 左の 前足を 口もとへ 0〜1）・nib（その 足を なめる ゆれ 0〜1）・wipe（その 足で 顔を なで上げる 0〜1）・tailSway（しっぽを ゆったり 大きく ふる 0〜1） }
 *   rollOffset(pet, a, lie, out) … からだを 前後の 軸の まわりに a だけ ころがした ときの、入れものの ずれ [x, y] と 頭の ずれ（out.head）
 * 座標：y が 上、あたまは +z、足の うらが y = 0、+x は うちのこの 左（こちらを むくと 見る 人の 右）。 */
import * as T from 'three';
import * as V2 from './pet3d_v2.js';
import { addWear3D } from './wear3d.js';
import { makeKit3, addOutlines3, petIdMaterial, setPetView, PET_ID_LAYER, smin, sdEll, sdGrad, meshSDF, snapToSurface, sdfGeometry } from './kit3.js';
import { makeShape, look3D, isPome, ik2, ANK, CELL, PID } from './shape3d.js';
import { buildHead } from './head3d.js';
import { buildTail, finishTail, poseTail } from './tail3d.js';

const { SS, clamp, clamp01, rgb, mixHex, lumHex, lightenHex, INK, sphereDots, stroke, bake, stampPids, pidAttr, flattenFace } = V2.__v3;
export { petIdMaterial, setPetView, PET_ID_LAYER };
export const setPetTint = V2.setPetTint, petGain = V2.petGain, setPetGain = V2.setPetGain;

const V3 = (a) => new T.Vector3(a[0], a[1], a[2]);
const _a = new T.Vector3(), _b = new T.Vector3(), _q = new T.Quaternion();
const AX = new T.Vector3(1, 0, 0), AY = new T.Vector3(0, 1, 0);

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

/* ===== うちのこを 作る ===== */
export function makePet3D(look, wear){
  // きせかえ：{ head, face, neck }（WEAR_BY_ID の 1つ か null）。前の 形（くびの 1つ だけ）も うけとる
  const W = wear && wear.kind ? { neck: wear } : (wear || {}), neckWear = W.neck || null;
  const L = look3D(look), cHex = L.colors, mk = L.marks || {}, kit = makeKit3(1), C = h => new T.Color(h);   // look3D：ポメラニアンは r4 の 形で（shape3d.js）
  const pome = isPome(L);
  const Z = makeShape(L), { UP, HR, HEAD, BC, BR, S0, MID, HN_R, LEGS } = Z, { RING, RU, ringPt, ringOut, ringTan } = Z.WEAR, drape = Z.drapeD;   // RING…＝きせかえの わ
  const root = new T.Group(); root.name = 'uchinoko3d';
  /* 色（2D の renderPet と 同じ 決め方） */
  const chestHex = cHex.chest === cHex.body ? lightenHex(cHex.body, lumHex(cHex.body) > .7 ? 0 : .1) : cHex.chest;
  const muzzleHex = cHex.face === cHex.main ? lightenHex(cHex.main, lumHex(cHex.main) > .7 ? 0 : .16) : cHex.face;
  const ruffHex = cHex.chest !== cHex.body ? mixHex(cHex.body, cHex.chest, .5) : cHex.body;
  // せなかだけ（2D の backOnly）：からだの 色は せなか・わき・おしりだけ。おなか・あしは 頭の 色
  const jk = cHex.body !== cHex.main && cHex.chest !== cHex.body && cHex.paws !== cHex.body, legHex = jk ? cHex.main : cHex.body;
  const col = { main: C(cHex.main), body: C(cHex.body), face: C(cHex.face), chest: C(chestHex), paws: C(cHex.paws), muzzle: C(muzzleHex), ruff: C(ruffHex), tail: C(cHex.tail) };
  const M = {};
  for (const k of ['stripes', 'spots', 'patchL', 'patchR', 'brows', 'mask', 'saddle']) if (mk[k]) M[k] = C(mk[k]);

  // うごく 入れもの：むね（えり・マフラー）・こし（しっぽ）・足先（ゆびの 線）は、ほねと 同じ うごきを 毎こま 写す
  const chestG = kit.group(root, 0, 0, 0, 'chest'), pelvisG = kit.group(root, 0, 0, 0, 'pelvis');
  const neckG = kit.group(root, 0, 0, 0, 'neck');   // くび（えりの 毛・マフラー）：むねの 上に のる。むねが おきても（すわる）かたむきは はんぶん＝頭の 下に いる
  const pawG = LEGS.map((_, i) => kit.group(root, 0, 0, 0, 'paw' + i));
  // くびの きせかえが のる 入れもの：えりの 毛の ある 子は くび（毛と いっしょ）。毛の ない 子は むね（あごの 下の むねに のる＝むねと いっしょに うごく）
  const wearG = Z.ruff === 'none' ? chestG : neckG;

  /* ----- 頭（2D の 絵の 顔を 頭の 球に はる。pet/head3d.js） ----- */
  const Hd = buildHead({ kit, root, L, Z, col, hex: { chest: chestHex, muzzle: muzzleHex }, M });
  const { head, eyes, ears, tongue, mouthW, mouthO, blush, brow } = Hd;

  /* ----- えりの 毛（くびを かこむ。くびの 入れものに つく）。毛の ない 子は わの 中の くび だけ ----- */
  // くびに なにも つけて いない ときは、えりの 毛を 頭の 下まで もり上げた 形（shape3d.js の BARE。2026-12-11）＝きせかえの わの 下の くびの つつが 見えない。つけて いる ときは いままでの 形
  const bare = !neckWear && !!Z.COL;
  const maneGeo = sdfMesh(bare ? Z.manePuffBare : Z.manePuff, bare ? Z.maneSmoothBare : Z.maneSmooth, [-.52, .2 + UP, -.32], [.52, .8 + UP, .62], CELL.mane, Z.COL
    // うしろは からだの 色へ。ふつうの えり（mid）は 2D の うしろすがたと 同じ（からだの 色に むねの 色を すこし＝頭と からだの さかいが 見える）
    ? (x, y, z, nx, ny, nz, c) => { c.copy(col.body).lerp(col.ruff, (Z.ruff === 'big' ? 0 : .7) + (Z.ruff === 'big' ? 1 : .3) * SS(z, -.05, .25)); if (Z.maneV) c.multiplyScalar(Z.maneV(x, y, z)); }
    : (x, y, z, nx, ny, nz, c) => { c.copy(jk ? col.main : col.body).lerp(col.chest, .9 * SS(nz, .45, .85) * (1 - SS(Math.abs(x), .11, .2))); });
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
    const band = kit.add(wearG, bandGeo, kit.cloth); band.name = 'band'; band.userData.pid = PID.band;
    // むすび目（左前）
    const KA = .52, kp = ringPt(KA).addScaledVector(ringOut(KA), .034).addScaledVector(RU, -.012), kt = ringTan(KA), kn = ringOut(KA);
    const knot = kit.add(wearG, kit.sphere, kit.std(wearP.c || '#ffffff'), kp.x, kp.y, kp.z, .052, .047, .04);
    knot.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(kt, RU, kn)); knot.userData.pid = PID.knot;
    // はし：むすび目から えりの 毛の 上を つたって、その 先は まっすぐ たれる。むすび目を 軸に ゆれる
    const g3 = [0, 0, 0, 0, 0];
    [[.25, .25, .085, PID.endA, .012], [-.32, .19, .078, PID.endB, 0]].forEach(([bias, len, width, pid, lift], j) => {
      const N = 14, pts = [], nrm = [], pos = kp.clone().addScaledVector(RU, -.02).addScaledVector(kn, .012), dir = new T.Vector3(0, -1, 0).addScaledVector(kn, .5).addScaledVector(kt, bias).normalize();
      for (let i = 0; i <= N; i++){
        if (i){ pos.addScaledVector(dir, len / N); dir.lerp(_a.set(0, -1, 0).addScaledVector(kt, bias * .35), .3).normalize(); }
        for (let it = 0; it < 4; it++){   // えりの 毛の 外へ
          const d = drape(pos.x, pos.y, pos.z) - (.03 + lift);
          sdGrad(drape, pos.x, pos.y, pos.z, .008, g3);
          if (d < 0) pos.addScaledVector(_a.set(g3[0], g3[1], g3[2]), -d);
        }
        sdGrad(drape, pos.x, pos.y, pos.z, .02, g3);
        pts.push(pos.clone()); nrm.push(new T.Vector3(g3[0], g3[1], g3[2]));
      }
      const pivot = kit.group(wearG, kp.x, kp.y, kp.z, 'scarf-end' + j);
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
  const worn = addWear3D({ kit, head, neckG: wearG, HR, eyes, sheet, ringPt, ringOut, ringTan, RU, RING, maneSmooth: drape, hang: wearG === chestG },
    { head: W.head, face: W.face, neck: neckWear && neckWear.kind !== 'scarf' ? neckWear : null });
  // むぎわらぼうし：小さい 耳・おれた 耳は ぼうしの 中に しまう。大きい 立ち耳（pointy・big）は つばの 上に 出す（2D の 絵と 同じ＝耳が その子らしさ）。たれた 耳は 外に 出た まま
  if (worn.hideEars && L.ear !== 'pointy' && L.ear !== 'big') for (const e of ears) if (!e.floppy) e.g.visible = false;

  /* ----- しっぽ（こしの 入れものに つく） ----- */
  const Tl = buildTail({ kit, root, pelvisG, L, Z, col, M, sdfMesh }), tailG = Tl.tailG;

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
  /* ぬり（2D の 絵の からだと 同じ 決め方）。dx・dy・dz＝からだの まんなかから 見た むき（上が +y・前が +z）。wLeg＝足の ぶぶん（0〜1） */
  const chTop = Z.ruff === 'none' ? [.5, .62] : [.36, .52];          // むねの 明るい 色の 上の はし（えりの 毛の ない 子は くびの 下まで）
  const spotDots = M.spots ? sphereDots(34, 1.7).filter(d => d[1] > -.4) : [];
  // plain＝もようの ない 子（むねの 色だけ）は はやい ぬり方。大きな えりの 毛の 子（big＝かたが 毛に かくれる）いがいで、むねの 色が からだと ちがう 子は 下の ぬり方（前あしの つけねを 足の 色に）
  // ポメラニアンで からだに もよう（くら・ぶち・しま・はんてん）の ない 子は いつも この ぬり方（r4 と 同じ＝からだの 色と むねの 明るい 色だけ。足先の 色・せなかだけは ぬらない。
  // shape3d.js の look3D と 同じ わけ。2026-12-04）。もようの ある ポメラニアンは r4 で だれにも 見せて いない＝もようを ぬる（下の ぬり方）
  const marked = !!(M.saddle || mk.bodyPatch || M.stripes || M.spots);
  const plain = pome && !marked || !jk && !marked && cHex.paws === legHex && !Z.coatV && (Z.ruff === 'big' || chestHex === cHex.body);
  const lpP = [0, 0, 0];
  // 前あしの つけねを むねと いっしょに うごかす 重み（足の ほねに そって、つけねで 0 → まんなかで 1）。大きな えりの 毛の 子は だんかい 2 までと 同じ（1）
  const along = (Lg, x, y, z) => ((x - Lg.j0[0]) * (Lg.j1[0] - Lg.j0[0]) + (y - Lg.j0[1]) * (Lg.j1[1] - Lg.j0[1]) + (z - Lg.j0[2]) * (Lg.j1[2] - Lg.j0[2])) / (Lg.a * Lg.a);
  const shoulderW = (Lg, x, y, z) => Lg.hind || Z.ruff === 'big' ? 1 : SS(along(Lg, x, y, z), .1, .6);
  const shoulderZone = (Lg, x, y, z) => SS(along(Lg, x, y, z), -.08, .1);   // 重みが 0 でない 高さ（と その 少し 上）
  const paintTorso = (x, y, z, nx, ny, nz, c) => {
    // むね・おなかは 明るい 色（2D の むねの だ円）
    const mid = 1 - SS(Math.abs(x), .11, .2), yb = y - UP;
    const t = Math.max(SS(-ny, .45, .85) * SS(yb, .1, .17) * mid, SS(nz, .45, .85) * (1 - SS(yb, chTop[0], chTop[1])) * SS(yb, .16, .22) * mid);
    if (plain){ c.copy(col.body).lerp(col.chest, .9 * t); return; }
    const dc = Z.coreD(x, y, z); let dl = 1, li = 0;
    for (let i = 0; i < 4; i++){ const q = Z.legD(LEGS[i], x, y, z); if (q < dl){ dl = q; li = i; } }
    // wLeg＝足の ぶぶん。fz＝前あしと いっしょに うごく ところ（足を 上げると のびる）：からだの もよう（むねの 明るい 色・くら・ぶち・しま）は ぬらずに、足の 色に する
    // ＝足を 高く 上げても もようが のびて 見えない。2D の 正面の 絵も、前あしは つけねまで 足の 色で、むねの 明るい 色は その 上と あいだ
    // （足の ほねの 重みが 0 でない ところ ぜんぶと、その まわりの 少し。さかいめは うごかない からだの 上に ある＝のびた ところに 色の さかいめが 入らない）
    const wLeg = SS(dc - dl, -.035, .03), fz = li < 2 && Z.ruff !== 'big' ? (1 - SS(dl - dc, .035, .08)) * shoulderZone(LEGS[li], x, y, z) : 0, wBody = (1 - wLeg) * (1 - fz);
    const ux = (x - BC[0]) / BR[0], uy = (y - BC[1]) / BR[1], uz = (z - BC[2]) / BR[2], l = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1, dx = ux / l, dy = uy / l, dz = uz / l;
    c.copy(col.body);
    // おしりの ふくらみ（hn）と うしろ足の 上がわ（thigh）：2D の 絵の おしり（haunch）
    let hn = 0, thigh = 0;
    if (jk || M.saddle){
      for (const Lg of LEGS) if (Lg.hn) hn = Math.max(hn, 1 - SS(sdEll(x - Lg.hn[0], y - Lg.hn[1], z - Lg.hn[2], HN_R[0], HN_R[1], HN_R[2]), .02, .09));   // 毛の こぶの 先まで
      if (wLeg > 0 && LEGS[li].hind){ Z.legParts(LEGS[li], x, y, z, lpP); thigh = wLeg * (1 - SS(lpP[0] - lpP[1], -.03, .03)); }
    }
    // せなかだけ：からだの 色は せなか・わき・おしり（2D の よこむきの 絵の さかいめ：まんなかは 上 はんぶん・うしろは おしりの 下まで）。
    // 正面の まんなかの 列（むね・おなか）と 足は 頭の 色、おしりは からだの 色（2D の 正面・うしろすがたと 同じ）
    if (jk){
      const db = dz - .15, yb0 = .07 - (db < 0 ? .58 : .46) * db * db;
      const wJ = SS(dy - yb0, -.1, .1) * (1 - SS(dz, .45, .75) * (1 - SS(Math.abs(dx), .3, .55))) * wBody;
      c.lerp(col.main, 1 - Math.max(wJ, hn, thigh));
    }
    // くら（せなかの 色）：せなかから わきの まんなかまで・かたの 上まで。おしりも（2D の 正面・うしろすがたの おしり）
    if (M.saddle){
      const dr = Math.max(0, -dz - .2), yb0 = .25 - .8 * dr * dr;   // うしろは おしりの 下の ほうまで（2D の うしろすがた）
      c.lerp(M.saddle, Math.max(SS(dy - yb0, -.13, .13) * (1 - SS(dz, .62, .9)) * wBody, hn, thigh));
    }
    // からだの ぶち（三毛など）。2D の 絵の 場所：patchR＝左の わき（正面で 見る 人の 右・うしろすがたで 左上）と 右うしろの せなか（よこむきの 絵の 大きい ぶち）、
    // patchL＝右の わきばらの うしろ（うしろすがたで 右下）と 右の 前の 下（よこむきの 絵の 小さい ぶち）
    if (mk.bodyPatch){
      const blob = (cx, cy, cz, deg) => { const a = Math.cos(deg * Math.PI / 180); return SS((dx * cx + dy * cy + dz * cz) / Math.hypot(cx, cy, cz), a - .05, a + .05) * wBody; };
      if (M.patchR){ c.lerp(M.patchR, blob(.8, .3, .1, 36)); c.lerp(M.patchR, blob(-.45, .65, -.6, 22)); }
      if (M.patchL){ c.lerp(M.patchL, blob(-.8, -.12, -.5, 27)); c.lerp(M.patchL, blob(-.75, -.3, .45, 18)); }
    }
    c.lerp(col.chest, .9 * t * (1 - fz));
    // しま：からだの わきの おび（うしろへ ながれる）と せなかの すじ・足の わ 2本
    if (M.stripes){
      const side = SS(dy, -.3, -.05) * (1 - SS(dz, .42, .62)) * (1 - SS(-dz, .72, .9) * (1 - SS(dy, .35, .6)));
      const ph = dz * 3.1 - .28 * (1 - dy) * (1 - dy), band = 1 - SS(Math.abs(((ph % 1) + 1) % 1 - .5), .16, .24);
      const spine = (1 - SS(Math.abs(dx), .07, .12)) * SS(dy, .8, .88) * (1 - SS(dz, .5, .7));
      c.lerp(M.stripes, Math.max(band * side, spine) * wBody);
      if (!Z.short && wLeg > 0){
        const Lg = LEGS[li], ty = (Lg.j0[1] - y) / (Lg.j0[1] - ANK);
        // 足の わ 2本：からだの 下に 出て いる ところ（足だけで うごく ところ）に。からだとの さかいめに ぬると、足を 高く 上げた ときに しまが のびて 見える
        c.lerp(M.stripes, Math.max(1 - SS(Math.abs(ty - .6), .035, .06), 1 - SS(Math.abs(ty - .76), .035, .06)) * wLeg);
      }
    }
    if (M.spots){
      let s = 0;
      for (const d of spotDots){ const dd = 1 - (dx * d[0] + dy * d[1] + dz * d[2]); s = Math.max(s, 1 - SS(dd, .008, .016)); }
      c.lerp(M.spots, s * (1 - SS(dz, .5, .7)) * wBody);
    }
    // 足先（くつした）
    if (cHex.paws !== legHex && wLeg > 0){ Z.legParts(LEGS[li], x, y, z, lpP); c.lerp(col.paws, wLeg * SS(lpP[1] - lpP[2], -.02, .025)); }
    if (Z.coatV) c.multiplyScalar(1 - (1 - Z.coatV(x, y, z)) * wBody);
  };
  const torsoGeo = sdfMesh(Z.torsoPuff, Z.torsoSmooth, [-.46, -.03, -.54 + Math.min(0, Z.zb)], [.46, .72 + UP, .46], CELL.torso, paintTorso, .0015);
  // ほねの 重み：からだ（むね・こし）と 足（上・下・足先）を、きょりの 差で なめらかに 分ける
  const nV = torsoGeo.attributes.position.count, P = torsoGeo.attributes.position.array;
  const skinI = new Uint16Array(nV * 4), skinW = new Float32Array(nV * 4), NB = 16, w = new Float32Array(NB), lp = [0, 0, 0], dLeg = [9, 9, 9, 9];
  for (let v = 0; v < nV; v++){
    const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2];
    w.fill(0);
    const dc = Z.coreD(x, y, z); let legSum = 0;
    // その 足の ぶん（share）：左右の 足の あいだの 点は、近い ほうの 足だけに つける（両方に つけると、足の 内がわが 反対の 足に 引っぱられて ほそく なる）
    for (let i = 0; i < 4; i++) dLeg[i] = (x > 0) !== (LEGS[i].s > 0) && Math.abs(x) > .1 ? 9 : (Z.legParts(LEGS[i], x, y, z, lp), smin(smin(lp[0], lp[1], .02), lp[2], .03));
    LEGS.forEach((Lg, i) => {
      if (dLeg[i] > 8) return;
      Z.legParts(Lg, x, y, z, lp);
      const dl = dLeg[i]; let share = 1;
      for (let j = 0; j < 4; j++) if (j !== i) share *= SS(dLeg[j] - dl, -.02, .02);
      let tl = SS(dc - dl, -.035, .03) * share, hn = 0;
      // 前あしの つけね（かたの まわり）は むねと いっしょに うごく：足を 高く 上げても（お手・ハイタッチ・けづくろい）むねの 毛が 足に 引っぱられて のびない。
      // 大きな えりの 毛の 子（big）は かたが 毛に かくれるので、だんかい 2 までと 同じ 重み（だいずの 見た目を かえない）
      tl *= shoulderW(Lg, x, y, z);
      if (Lg.hn) hn = 1 - SS(sdEll(x - Lg.hn[0], y - Lg.hn[1], z - Lg.hn[2], HN_R[0], HN_R[1], HN_R[2]), -.03, .05);   // ふとももの ふくらみは 上の ほねと いっしょに うごく
      const wLow = SS(lp[0] - lp[1], -.03, .03), wPaw = SS(lp[1] - lp[2], -.02, .025);
      const b = 2 + i * 3;
      w[b] = tl * (1 - wLow); w[b + 1] = tl * wLow * (1 - wPaw); w[b + 2] = tl * wLow * wPaw;
      legSum += w[b] + w[b + 1] + w[b + 2];
      if (Lg.hn){ w[12 + i] = hn * (1 - tl); legSum += w[12 + i]; }   // ふとももの ふくらみ：こしと 足の あいだの ほね（足の うごきの 3わりほどで ついていく）
    });
    if (legSum > 1){ for (let k = 2; k < NB; k++) w[k] /= legSum; legSum = 1; }
    const pel = 1 - SS(z + Z.back, -.17, .06);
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

  // すわる 角度：かたを 軸に からだを おこして、おしりが 地面に つく ところ（こしは むねより SIT_BEND だけ 多く たおす＝せなかが すこし まるい）
  const rump = [];
  for (let v = 0; v < nV; v++){ const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2]; if (z < BC[2] && Z.coreD(x, y, z) < .015) rump.push(x, y, z); }   // からだ（ふとももの ふくらみも）の 表面だけ。足は 入れない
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
    if (!Lg.hind) return [Lg.s * .09 * Z.kx, ANK, Lg.foot[2] - .005];
    const qc = new T.Quaternion().setFromAxisAngle(AX, -SIT_C), qp = new T.Quaternion().setFromAxisAngle(AX, -(SIT_C + SIT_BEND));
    const m = MID.clone().sub(S0).applyQuaternion(qc).add(S0), hip = V3(Lg.j0).sub(MID).applyQuaternion(qp).add(m);
    // うしろ足は たたむ（ひざが 上・外へ）。足先は 前あしより うしろ・外に 出す＝ななめ上から 見て 前あしと かさならず、2D の 正面の 絵と 同じ ように りょうわきに 見える
    return Z.reach(hip.toArray(), [Lg.s * (Math.abs(hip.x) + .155 * Z.kleg), ANK, hip.z + .17 * Z.kleg], Z.lenH);
  });

  // チューブの しっぽ：すわった とき・ねた ときの つけねの 場所（root の 中）から、ゆかの 上の 形を きめる
  {
    const qc = new T.Quaternion().setFromAxisAngle(AX, -SIT_C), qp = new T.Quaternion().setFromAxisAngle(AX, -(SIT_C + SIT_BEND)), m = MID.clone().sub(S0).applyQuaternion(qc).add(S0);
    finishTail(Tl, V3(Z.TAIL_PIVOT).sub(MID).applyQuaternion(qp).add(m), new T.Vector3(Z.TAIL_PIVOT[0], Z.TAIL_PIVOT[1] - Z.lieDrop, Z.TAIL_PIVOT[2]));
  }
  addOutlines3(root, kit.ink);

  root.userData.height = .33 + UP;
  root.userData.ink = kit.ink; root.userData.flats = kit.flats;
  root.userData.size = { H: .33 + UP, BW: BR[0], BH: BR[1], BL: BR[2], HR, headY: HEAD[1], headZ: HEAD[2], top: HEAD[1] + HR[1] + .2, fit: Z.fit, mouth: Hd.mouthAt,
    topY: Math.max(.36, Hd.earTop - .11) };   // topY＝ふきだしを 置く 高さ（頭の まんなかから。大きい 耳の 子は 耳の 先の すこし 下）
  root.userData.rig3 = { Z, head, eyes, ears, tongue, tongue0: tongue.position.clone(), lickK: Hd.lickK, mouthAt: Hd.mouthAt, mouthW, mouthO, blush, brow, chestG, pelvisG, neckG, pawG, tailG, tail: Tl, ends, hang: worn.hang, hangK: wearG === chestG ? HANG_K : 0, bChest, bPelvis, legRig, hnBones, skeleton, skin,
    sitC: SIT_C, sitP: SIT_BEND, sitFoot, begA: BEG_A, begLift: BEG_LIFT, lieDrop: Z.lieDrop, seed: (rgb(cHex.main)[0] % 17) / 10,
    st: null };
  posePet(root, 0, 0, { sit: 0 });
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
const DUTY = .58, PH = [0, .5, .56, .06];                               // ついている わりあい・足ごとの ずれ（左前・右前・左うしろ・右うしろ）。足の 長さで かわる 数（1まわりで すすむ きょり など）は shape3d.js の Z
const _J = new T.Vector3(), _A = new T.Vector3(), _M = new T.Vector3(), _P = new T.Vector3(), _S0 = new T.Vector3(), _Mp = new T.Vector3(), _e = new T.Vector3();
const _qc = new T.Quaternion(), _qp = new T.Quaternion(), _qy = new T.Quaternion(), _qn = new T.Quaternion(), _rc = new T.Vector3();
const _dU = new T.Vector3(), _dL = new T.Vector3();
const KN = .5;
const HANG_K = .5;   // むねに のる きせかえ（毛の ない 子）の たれる ところ（バンダナの 三角・マフラーの はし）：むねが おきた 角の はんぶんを もどす＝すわると、おきた むねの 上に ねて、先は 下へ たれる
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
export function posePet(pet, t, dt, s = {}){
  const R = pet.userData.rig3; if (!R) return;
  const Z = R.Z, S0 = Z.S0, MID = Z.MID, kl = Z.kleg;
  const st = R.st || (R.st = newState(R));
  const calm = !!s.calm, tt = calm ? 0 : t; dt = clamp(dt || 0, 0, .1);
  const lie = clamp01(s.lie), sit = clamp01(s.sit) * (1 - lie), sleep = clamp01(s.sleep), happy = s.happy || 0;
  const airY = Math.max(0, s.air || 0), wAir = SS(airY, .03, .14), crouch = clamp01(s.crouch), land = clamp01(s.land);
  const up = (1 - sit) * (1 - lie);
  const beg = clamp01(s.beg) * sit, bow = clamp01(s.bow) * up * (1 - wAir), drop = clamp01(s.headDrop) * (1 - wAir), sad = clamp01(s.sad), wag = clamp01(s.wag);
  const free = clamp01(s.free), curl = clamp01(s.curl), pawUp = clamp01(s.pawUp), pawHigh = clamp01(s.pawHigh), pawLeg = s.pawSide ? 1 : 0;
  const scr = clamp01(s.scratch) * sit, tailUp = clamp01(s.tailUp), tailBack = clamp01(s.tailBack);
  const groom = clamp01(s.groom) * sit, wipe = clamp(s.wipe || 0, 0, 1.2), nib = clamp01(s.nib);

  /* --- 足の 場所 --- */
  const dx = s.dx || 0, dz = s.dz || 0, dth = s.dth || 0, cs = Math.cos(dth), sn = Math.sin(dth);
  const vx = dt > 0 ? dx / dt : 0, vz = dt > 0 ? dz / dt : 0, om = dt > 0 ? dth / dt : 0;
  const speed = Math.hypot(vx, vz), vEff = speed + Math.abs(om) * .2;
  st.v += (speed - st.v) * (1 - Math.exp(-dt * 10));
  const hold = up < .5 || wAir > .5 || free > .5;    // すわる・ねる・とぶ・ころがる：足は きまった 場所へ
  const moving = vEff > .05 && !hold;
  const f = clamp(vEff / Z.STRIDE, 1.5, Z.FMAX);
  if (moving) st.phi += f * dt;
  let swinging = 0; for (const g of st.legs) if (g.sw) swinging++;
  const mv = p => { const x = p.x - dx, z = p.z - dz; p.x = x * cs - z * sn; p.z = x * sn + z * cs; };
  st.legs.forEach((g, i) => {
    const home = R.legRig[i].home;
    if (g.sw) mv(g.sw.from); else mv(g.p);
    const u = st.phi + PH[i], cyc = Math.floor(u), uf = u - cyc;
    if (!g.sw){
      const far = Math.hypot(g.p.x - home.x, g.p.z - home.z);
      if (moving ? ((uf >= DUTY && g.cyc !== cyc) || far > Z.FAR) : (far > .02 && swinging === 0)){
        g.sw = { t: 0, dur: moving ? Math.max(.1, (1 - (uf >= DUTY ? uf : DUTY)) / f) : .15, from: g.p.clone(), lift: (moving ? .034 + .04 * clamp01(st.v / .8) : .026) * Z.LIFT };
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
      if (moving){ const lead = DUTY / (2 * f); lx = (vx + om * home.z) * lead; lz = (vz - om * home.x) * lead; const l = Math.hypot(lx, lz); if (l > Z.LEAD){ lx *= Z.LEAD / l; lz *= Z.LEAD / l; } }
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
  const bob = gaitAmt * (.012 + .014 * (1 + Math.cos(2 * ph2 - 1.04 * Math.PI))) * kl;       // あるく ときの はずみ（ななめの 2本が ついた まんなかで ひくく、ふみかえる ところで 高い）
  const by = -R.lieDrop * lie + airY - .05 * crouch - .05 * Math.sin(Math.PI * land) + .003 * breath * (1 - wAir) - bob + R.begLift * beg - Z.bowDrop * bow - .035 * drop * up;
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

  /* --- 頭・くび（足より 先に：けづくろいの 前足は 口の 場所へ 行く） --- */
  const head = R.head, sleepDrop = .13 * sleep;
  // くび：わの まんなかは むねに ついて うごく。かたむきは むねの はんぶん（すわっても マフラーが 口に かからない）。頭は その 上に、水平の まま
  _qn.setFromAxisAngle(AX, -KN * thC - .04 * crouch + .05 * wAir + .2 * bow + .3 * drop).premultiply(_qy.setFromAxisAngle(AY, .03 * gaitAmt * swing));
  _rc.copy(Z.RC).sub(S0).applyQuaternion(_qc).add(_S0); _rc.y -= .07 * sleep + .07 * drop; _rc.z += .02 * sleep + .03 * drop;
  R.neckG.quaternion.copy(_qn); R.neckG.position.copy(_rc).sub(_e.copy(Z.RC).applyQuaternion(_qn));
  _e.copy(Z.HEAD_RC).applyQuaternion(_qn).add(_rc);
  const chewT = clamp01(s.chew), chewPh = Math.sin(tt * 19);
  head.position.set(_e.x * .5, _e.y - (sleepDrop - .07 * sleep) + .004 * breath - .15 * drop + .008 * chewT * chewPh, _e.z + .03 * sleep + .07 * drop);
  if (s.headOff){ head.position.x += s.headOff[0]; head.position.y += s.headOff[1]; head.position.z += s.headOff[2]; }
  head.rotation.set((s.pitch || 0) + .028 * gaitAmt * Math.sin(ph2 * 2 + .6) + .1 * sleep + .05 * crouch - .06 * wAir + .62 * drop + .1 * sad + .03 * chewT * chewPh + (gaitAmt > .1 ? 0 : .012 * Math.sin(tt * 1.65)),
    s.yaw || 0, (s.roll || 0) + (gaitAmt > .1 || sleep > .1 ? 0 : .03 * Math.sin(tt * 1.34)));
  if (groom > 0){ head.position.y -= Z.groomDip * groom; head.rotation.x += Z.groomNod * groom; }   // けづくろい：頭を 下げて 足を むかえる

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
      const q = Z.LIE_FOOT[i]; _A.x = lerp(_A.x, q[0], lie); _A.z = lerp(_A.z, q[2], lie); _A.y = lerp(_A.y, q[1], lie);
      if (!front) _P.lerp(_e.set(Lg.s * .9, .35, 0), lie); else _P.lerp(_e.set(Lg.s * .3, .9, .3), lie);
    }
    if (front && beg > 0){
      // おねだり：むねの 前で 足先を たらす（むねに ついて うごく 点）。paw で かわりばんこに ふる
      _e.set(Lg.s * Z.BEG_PAW[0], Z.BEG_PAW[1] + Z.UP, Z.BEG_PAW[2]).sub(S0).applyQuaternion(_qc).add(_S0);
      _e.y += .03 * Math.sin(tt * 9 + (Lg.s > 0 ? 0 : Math.PI)) * clamp(s.paw || 0, 0, 3);   // 1 より 大きい paw＝大きく ふる（ダンス）
      _A.lerp(_e, beg); pitch = lerp(pitch, 1.05, beg); _P.lerp(_e.set(Lg.s * Z.BEG_POLE[0], Z.BEG_POLE[1], Z.BEG_POLE[2]), beg);
    }
    if (front && bow > 0){ _A.z += .15 * kl * bow; _A.x += Lg.s * .02 * bow; }
    if (free > 0){
      // ごろん・ばたん：足は ゆかに つけず、からだに ついて うごく（つけねから からだの 下の むきへ）。curl で まげる＝前あしは むねの 前、うしろ足は おなかの よこ。
      // paw で かわりばんこに ぱたぱた
      const wig = curl * clamp01(s.paw) * Math.sin(tt * 7 + (Lg.s > 0 ? 0 : Math.PI) + (front ? 0 : 1.3));
      if (front) _e.set(_J.x + Lg.s * .03 * curl, _J.y - lerp(.33, .2, curl) * kl + .03 * wig, _J.z + lerp(.07, .14, curl) * kl + .025 * wig);
      else _e.set(_J.x + Lg.s * .09 * curl, _J.y - lerp(.35, .21, curl) * kl + .015 * wig, _J.z + lerp(-.06, .1, curl) * kl + .01 * wig);
      _A.lerp(_e, free); pitch = lerp(pitch, lerp(.3, .95, curl), free);
      if (front) _P.lerp(_e.set(Lg.s * .2, -.2, 1), free); else _P.lerp(_e.set(Lg.s * .3, .1, -1), free);
    }
    let big = 1;
    if (!front && Lg.s > 0 && scr > 0){
      // かく：左の うしろ足を くびの よこ（えりの 毛の 外がわ）まで 上げて、こまかく ふる。みじかい 足では 毛の 中に かくれるので、その あいだだけ 足を 大きく する
      // （2D の 絵も、かく ときは 長い うしろ足を べつに 描いて いる＝pvx-hind）
      const kick = calm ? 0 : Math.sin(tt * 30);
      big = 1 + Z.scrBig * scr;
      _e.set(Z.scrAt[0], Z.scrAt[1] + .05 * kick, Z.scrAt[2] + .03 * Math.cos(tt * 30));
      _A.lerp(_e, scr); pitch = lerp(pitch, -.5, scr); _P.lerp(_e.set(.6, -.3, -.6), scr);
    }
    if (wAir > 0){
      _e.copy(_J); _e.y -= (front ? .25 : .24) * kl; _e.z += (front ? .11 : -.12) * kl;
      _A.lerp(_e, wAir); pitch = lerp(pitch, front ? .5 : .65, wAir);
    }
    if (front && i === pawLeg && pawUp > 0){
      // 前あしを 1本 上げる：お手（前へ さし出す）〜 ハイタッチ（高く 上げて、足の うらを こちらへ）
      _e.set(_J.x + Lg.s * lerp(.07, .2, pawHigh) * kl, _J.y + lerp(-.02, .25, pawHigh) * kl, _J.z + lerp(.33, .14, pawHigh) * kl);
      _A.lerp(_e, pawUp); pitch = lerp(pitch, lerp(.15, -1.1, pawHigh), pawUp); _P.lerp(_e.set(Lg.s * .5, -.8, .3), pawUp);
    }
    let len = 1, dU = rig.dirU, dL = rig.dirL, kU = 1, kL = 1;
    if (front && i === 0 && groom > 0){
      // けづくろい（ねこ）：左の 前足を 口もとへ 上げる（足先は 上むき＝足の こうを なめる。2D の 絵の pvx-pawup と 同じ ところ）。nib＝なめる たびに 小さく 上下、
      // wipe＝その 足で ほおから 目の よこへ なで上げる。頭の 大きい 体なので、とどかない ぶんは その あいだだけ 足を 長く する（太さは そのまま。2D の 絵も 長い 前足を べつに 描いて いる）
      const HR = Z.HR, mo = R.mouthAt, w = Math.min(1, wipe), hx = lerp(.03, .11, w) + .02 * Math.max(0, wipe - 1), hy = lerp(mo[1] - .035, -.01, w) + .05 * Math.max(0, wipe - 1);
      const zs = HR[2] * Math.sqrt(Math.max(.05, 1 - (hx / HR[0]) ** 2 - (hy / HR[1]) ** 2));
      _e.set(hx, hy + .02 * nib, lerp(mo[2] + .03, zs + .045, w) + .03 * Math.sin(Math.PI * w)).applyQuaternion(head.quaternion).add(head.position);
      _A.lerp(_e, groom); pitch = lerp(pitch, -1.4 + head.rotation.x, groom); _P.lerp(_e.set(.7, -.6, .25), groom);
      len = clamp(_J.distanceTo(_A) / ((Lg.a + Lg.b) * .94), 1, 2.2);
      if (len > 1){
        dU = _dU.set(rig.dirU.x, rig.dirU.y * len, rig.dirU.z); kU = dU.length(); dU.multiplyScalar(1 / kU);
        dL = _dL.set(rig.dirL.x, rig.dirL.y * len, rig.dirL.z); kL = dL.length(); dL.multiplyScalar(1 / kL);
      }
    }
    _e.copy(_A); ik2(_J, _A, Lg.a * big * kU, Lg.b * big * kL, _P, _M); g.err = _e.distanceTo(_A);   // とどかなかった ぶん（ためし用）
    rig.upper.scale.set(big, big * len, big); rig.lower.scale.set(big, big * len, big); rig.paw.scale.setScalar(big);
    rig.upper.quaternion.setFromUnitVectors(dU, _e.subVectors(_M, _J).normalize()); _e.copy(rig.j0).multiplyScalar(big); _e.y *= len; rig.upper.position.copy(_J).sub(_e.applyQuaternion(rig.upper.quaternion));
    if (!front){
      // ふとももの ふくらみ：すわると 大きく まるく なって よこへ はり出す（2D の 正面の 絵の、からだの りょうわきの まるみ）
      const hb = R.hnBones[i - 2], hs = 1 + .36 * sit; hb.quaternion.copy(_qp).slerp(rig.upper.quaternion, .35); hb.scale.setScalar(hs);
      hb.position.copy(_J).sub(_e.copy(rig.j0).multiplyScalar(hs).applyQuaternion(hb.quaternion)); hb.position.x += Lg.s * .07 * Z.kx * sit;
    }
    rig.lower.quaternion.setFromUnitVectors(dL, _e.subVectors(_A, _M).normalize()); _e.copy(rig.j1).multiplyScalar(big); _e.y *= len; rig.lower.position.copy(_M).sub(_e.applyQuaternion(rig.lower.quaternion));
    rig.paw.quaternion.setFromAxisAngle(AX, pitch); if (!front && sit > 0) rig.paw.quaternion.premultiply(_qy.setFromAxisAngle(AY, Lg.s * .32 * sit));
    rig.paw.position.copy(_A).sub(_e.copy(rig.j2).multiplyScalar(big).applyQuaternion(rig.paw.quaternion));
    R.pawG[i].position.copy(rig.paw.position); R.pawG[i].quaternion.copy(rig.paw.quaternion); R.pawG[i].scale.setScalar(big);
  });

  /* --- しっぽ・耳・マフラーの はし --- */
  // はずみ（からだの 上下の うごきに おくれて ついてくる もの：耳・マフラーの はし・しっぽ）
  const byNow = by - st.dropF, acc = dt > 0 ? clamp((byNow - st.lastBy) / dt, -3, 3) : 0; st.lastBy = byNow;
  spring(st, 'bounce', 'bounceV', calm ? 0 : -acc * .05, 16, .32, dt);
  // しっぽ：こしが たおれても 立てたまま。すわると 左へ たおして 前から 見える ように。うれしい とき・あるく ときは はやく ふる
  const TL = R.tail, fast = happy > .3 || wag > .3, sway = clamp01(s.tailSway), wagHz = (fast ? 7.4 : gaitAmt > .5 ? 6 : 3.4) * TL.hz;
  st.wagT += dt * (sway > 0 ? lerp(wagHz, Math.max(wagHz, 2.6), sway) : wagHz) * (calm ? 0 : 1);   // sway：2.4秒で ひとふり
  // しっぽの 形ごとの うごき（pet/tail3d.js）。sway＝ねこが ゆったり 大きく ふる（ねて いても ふる）
  const quiet = (1 - .9 * sleep) * (1 - .7 * sad);
  const wave = sway > 0 ? Math.sin(st.wagT) * Math.max((fast ? 1 : .55) * quiet, sway) : Math.sin(st.wagT) * (fast ? 1 : .55) * (1 - .9 * sleep) * (1 - .7 * sad);
  poseTail(TL, { thP, sit, lie, wAir, bounce: st.bounce, sad, bow, tailUp, tailBack, roll: clamp01(s.rolled), wave, calm, tt, phase: st.wagT,
    amp: Math.max(TL.amp * (fast ? 1 : .55) * quiet, .5 * sway) * (1 - tailUp) });
  // 耳：はずみ と 耳ぴく
  R.ears.forEach((e, i) => {
    const sg = i ? 1 : -1, tw = s.ear ? Math.sin(s.ear * Math.PI * 5) * .24 * (1 - s.ear) : 0;
    if (e.floppy){
      // たれ耳：つけねを 軸に、はずみ・あるく ゆれ・とぶ とき 外へ ひらいて もどる（頭の 中へは 入らない）
      const flap = clamp(st.bounce * 2.6 + gaitAmt * .05 * (1 + Math.sin(ph2 * 2 + i * 1.3)) + .3 * wAir, -.02, .7);
      e.g.rotation.set(e.rx + gaitAmt * .07 * Math.sin(ph2 * 2 + .5 + i) - .05 * sad, e.ry, e.rz + sg * flap + (i === 0 ? tw * .5 : 0) + sg * .012 * (1 + Math.sin(tt * 1.1 + i)));
    } else e.g.rotation.set(e.rx - st.bounce * 2.2 - .22 * sad, e.ry, e.rz + (i === 0 ? tw : 0) - sg * (happy > .5 ? .07 : 0) - sg * .3 * sad + sg * .02 * Math.sin(tt * 1.1 + i));
  });
  // マフラーの はし：外へ ふれる だけ（からだの 中へは 入らない）
  const hang = R.hangK * thC;
  R.ends.forEach((e, j) => {
    const a = clamp(st.bounce * 3.2 + gaitAmt * .05 * Math.sin(ph2 * 2 + j) + .5 * wAir, -.03, .9);
    e.g.rotation.set(-a * .8 + hang, 0, a * .5 + gaitAmt * .04 * Math.sin(ph2 + j * 1.3));
  });
  for (const g of R.hang) g.rotation.x = hang;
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
    const lick = clamp01(s.lick), tg = R.tongue, T0 = R.tongue0, lk = R.lickK || 1;
    tg.visible = lick > 0 && lick < 1 ? true : (!!s.pant && mode !== 'closed' || !!s.tongue) && !openM;
    if (lick > 0 && lick < 1){
      const e = Math.pow(Math.sin(Math.PI * lick), .6), sw = Math.sin((lick - .5) * Math.PI * 1.15);
      tg.position.set(T0.x + .055 * sw * e * lk, T0.y + .042 * e * lk, T0.z + .03 * e * lk); tg.rotation.set(.45 - .85 * e, 0, -.7 * sw * e);
    } else if (groom > 0 && s.tongue){
      // けづくろい：前足を なめる（足の ほうへ 出して、足と いっしょに 上下）
      tg.position.set(T0.x + .012, T0.y - .006 - .016 * (1 - nib), T0.z + .014); tg.rotation.set(.8, 0, 0);
    } else { tg.position.copy(T0); tg.rotation.set(.45, 0, 0); }
  }
}

/* からだを 前後の 軸（むねと こしの まんなかを とおる 線）の まわりに a だけ ころがす ときの、入れものの ずれ（ごろん・ばたんきゅー・げいの「ごろん」）。
 * a：角度（+ で うちのこの 右へ たおれる。入れものの rotation.z に 入れる）、lie：ねそべり（0〜1）。
 * out.x・out.y：入れものの 場所の ずれ（うちのこの 単位。軸が よこに ずれず、よこむき・あおむけで からだが ゆかに のる 高さに なる）。
 * out.head：頭の ずれ [x, y, z]（posePet の headOff に。よこむき・あおむけで 頭が ゆかに のる） */
export function rollOffset(pet, a, lie, out){
  const Z = pet.userData.rig3.Z, h0 = Z.BC[1] - Z.lieDrop * lie, sn = Math.sin(a), c = Math.cos(a), u = (1 - c) / 2;
  const hT = h0 + (.06 * sn * sn + .075 * u * u) * lie;
  out.x = h0 * sn; out.y = hT - h0 * c;
  out.head[0] = .06 * sn * lie; out.head[1] = -.5 * u * lie; out.head[2] = .2 * u * lie;
  return out;
}

/* ためし用（tools の 計測） */
export const __dbg = { makeShape, sdfMesh, CELL };
