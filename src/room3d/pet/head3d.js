/* 3D の おへや：うちのこの 頭（顔・耳）。docs/ROOM3D_DESIGN.md 7章
 *
 * 2D の 絵（src/js_pet.js の renderPet）の 顔を 頭の 球に はる：2D の (x, y) → u = (x − 120) / 60、v = (100 − y) / 51 が 球の 正面の (x, y)。
 * 色の 決め方も renderPet と 同じ。もようは 頂点の 色で ぬる。look の 値から 組み立てる（種類ごとの if では ない）：
 *   毛の 形（coat）＝頭の りんかく、顔の もよう（face・marks）、口もと（犬＝muzzle の 長さ、ねこ＝ほおの ふくらみ・ひげ）、耳 7しゅるい（ear）。
 *
 *   buildHead(X) … X：{ kit, root, L（look）, Z（shape3d.js の 形）, col（色）, hex（chest・muzzle の 16進）, M（もようの 色） }
 *     返す：{ head, eyes, ears〈{ g, rx, ry, rz, floppy }〉, tongue, mouthW, mouthO, blush, brow, mouthAt〈口の 場所。頭の 入れものの 中〉, lickK〈ぺろりの 大きさ〉, earTop〈立ち耳の 先の 高さ〉 } */
import * as T from 'three';
import * as V2 from './pet3d_v2.js';
import { PID } from './shape3d.js';

const { SS, mixHex, lumHex, ball, puffField, fleeceField, ell, seg, stroke, arc, faceNormals } = V2.__v3;
const AZ = new T.Vector3(0, 0, 1);

/* 中心線 pts に そった ひらたい 形（たれ耳）。out＝外の むき（あつみの むき。中心線に 直角に 直す）、wAt(u)＝はばの はんぶん、tAt(u)＝あつみの はんぶん、
 * bump(u, a)＝ふくらみの ばいりつ（毛の こぶ）、paint(u, a, color)。まわり a：0＝前の ふち、π/2＝外がわの 面 */
function flapGeo(pts, rows, radial, out, wAt, tAt, bump, paint){
  const curve = new T.CatmullRomCurve3(pts), pos = [], col = [], idx = [], c = new T.Color();
  const t = new T.Vector3(), n = new T.Vector3(), b = new T.Vector3(), p = new T.Vector3();
  for (let i = 0; i <= rows; i++){
    const u = i / rows; curve.getPointAt(u, p); curve.getTangentAt(u, t);
    n.copy(out).addScaledVector(t, -out.dot(t)).normalize(); b.crossVectors(t, n).normalize();
    const w = wAt(u), th = tAt(u);
    for (let j = 0; j < radial; j++){
      const a = j / radial * Math.PI * 2, k = bump ? bump(u, a) : 1, cw = Math.cos(a) * w * k, sn = Math.sin(a) * th * k;
      pos.push(p.x + b.x * cw + n.x * sn, p.y + b.y * cw + n.y * sn, p.z + b.z * cw + n.z * sn);
      paint(u, a, c); col.push(c.r, c.g, c.b);
      if (i){ const a0 = (i - 1) * radial + j, a1 = (i - 1) * radial + (j + 1) % radial, b0 = a0 + radial, b1 = a1 + radial; idx.push(a0, a1, b0, b0, a1, b1); }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  geo.setIndex(idx); geo.computeVertexNormals();
  // 面が うらがえしなら（中心線から 外を むいて いない）、まわり方と 法線を ひっくりかえす
  const P = geo.attributes.position, N = geo.attributes.normal, mid = Math.floor(rows / 2) * radial + Math.floor(radial / 4);
  curve.getPointAt(.5, p);
  if ((P.getX(mid) - p.x) * N.getX(mid) + (P.getY(mid) - p.y) * N.getY(mid) + (P.getZ(mid) - p.z) * N.getZ(mid) < 0){
    const ix = geo.index.array; for (let i = 0; i < ix.length; i += 3){ const q = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = q; }
    const na = N.array; for (let i = 0; i < na.length; i++) na[i] = -na[i];
  }
  return geo;
}

export function buildHead(X){
  const { kit, root, L, Z, col, hex, M } = X, cHex = L.colors, mk = L.marks || {}, cat = Z.cat, HR = Z.HR, Q = kit.seg;
  const coat = L.coat, fluffy = coat === 'fluffy', longCoat = coat === 'long', curly = coat === 'curly', furry = coat !== 'smooth';
  const earLHex = (mk.patchL && cHex.ear === cHex.main) ? mk.patchL : cHex.ear, earRHex = (mk.patchR && cHex.ear === cHex.main) ? mk.patchR : cHex.ear;
  const innerHex = h => cat ? mixHex(h, '#F4AEBB', .7) : mixHex(h, '#F3C2C9', .55);
  const eyeArea = L.face === 'mask' ? cHex.face : (mk.patchL || cHex.main), darkEyes = lumHex(eyeArea) < .12;
  const mouthHex = lumHex(mk.mask || hex.muzzle) < .12 ? '#F4E6EA' : '#3A2A33';

  const head = kit.group(root, Z.HEAD[0], Z.HEAD[1], Z.HEAD[2], 'head'); head.userData.pid = PID.head;
  const mouthW = kit.group(head, 0, 0, 0, 'mouth-w'), mouthO = kit.group(head, 0, 0, 0, 'mouth-o'), blush = kit.group(head, 0, 0, 0, 'blush');
  mouthO.visible = blush.visible = false;
  const EXu = cat ? .4 : .383, EYv = cat ? .06 : .04;
  const NY = (cat ? { short: 109, medium: 111, long: 113 } : { short: 112, medium: 116, long: 119 })[L.muzzle] || (cat ? 111 : 112);
  const blushV = (100 - (NY + 2)) / 51, blushU = cat ? .6 : .58;

  /* ----- 頭の 球：毛の りんかくと 顔の もよう ----- */
  const headSpots = M.spots ? [[100, 64, 4], [140, 60, 5], [124, 72, 3.5], [70, 94, 4], [170, 90, 4.5]].map(([x, y, r]) => [(x - 120) / 60, (100 - y) / 51, r / 55]) : [];
  const maskV = cat ? (100 - (NY - 4)) / 51 : (100 - (NY + 2)) / 51, maskR = cat ? [.63, .63] : [.52, .51];
  const headPaint = (x, y, z, out) => {
    const u = x, v = y, front = SS(z, -.3, .12);
    out.copy(col.main);
    // ぶち（左右）：2D の (90, 86)・(150, 86) の だ円。うしろにも つづく
    if (M.patchL) out.lerp(M.patchL, ell(u, v, -.5, .27, .64, .74, .22));
    if (M.patchR) out.lerp(M.patchR, ell(u, v, .5, .27, .64, .74, .22));
    // 顔の もよう（正面だけ）
    let f = 0;
    if (L.face === 'lower') f = Math.max(ell(u, v, 0, -.59, cat ? .83 : .8, .59, .09), SS(-v, .78, .92));
    else if (L.face === 'mask'){
      f = Math.max(ell(u, v, 0, -.39, .97, .67), ell(u, v, -.38, .04, .27, .25), ell(u, v, .38, .04, .27, .25), SS(-v, .75, .9));
      const w = .133 - .07 * (1.06 - v) / .9;
      if (v > .12) f *= SS(Math.abs(u), w - .03, w + .03);
    } else if (L.face === 'hachiware'){
      const vb = Math.max(-.25, .71 - 2.6 * Math.abs(u));
      f = 1 - SS(v - vb, -.05, .05);
    } else if (L.face === 'blaze'){
      const w = v > .39 ? .085 : .085 + (.39 - v) * .62;
      f = (1 - SS(Math.abs(u) - w, -.03, .03)) * (1 - SS(v, 1.0, 1.1));
      f = Math.max(f, SS(-v, .8, .95));
    }
    if (f > 0) out.lerp(col.face, f * front);
    // しま（2D の 正面と うしろすがたの 絵と 同じ ところ）：ひたいの 3本は 頭の てっぺんを こえて うしろあたままで つづく・ほおの 2本ずつは よこから 前と うしろへ・うなじに 弧が 1本
    if (M.stripes){
      let s = 0;
      for (const [c0, vEnd] of [[-.133, .63], [0, .67], [.133, .63]]){
        const cu = c0 * (.75 + .25 * SS(v, .63, .86));
        s = Math.max(s, 1 - SS(v >= vEnd ? Math.abs(u - cu) : Math.hypot(u - c0 * .75, v - vEnd), .03, .05));
      }
      for (const l of [[-1, -.04, -.77, -.1], [-.97, -.24, -.77, -.24], [1, -.04, .77, -.1], [.97, -.24, .77, -.24]]) s = Math.max(s, 1 - SS(seg(u, v, ...l), .03, .05));
      if (z < 0 && Math.abs(u) < .42) s = Math.max(s, (1 - SS(Math.abs(v + .667 + .088 * (1 - (u / .367) ** 2)), .03, .05)) * (1 - SS(Math.abs(u), .34, .4)) * (1 - SS(z, -.4, -.05)));
      out.lerp(M.stripes, s);
    }
    // はんてん（うしろあたまにも 同じ ところに）
    if (M.spots){ let s = 0; for (const [cu, cv, r] of headSpots) s = Math.max(s, ell(u, v, cu, cv, r, r * 1.15, .3)); out.lerp(M.spots, s); }
    if (M.brows) out.lerp(M.brows, Math.max(ell(u, v, -EXu, .35, .092, .078, .3), ell(u, v, EXu, .35, .092, .078, .3)) * front);
    if (M.mask) out.lerp(M.mask, .92 * (1 - SS(((u / maskR[0]) ** 2 + ((v - maskV) / maskR[1]) ** 2), .25, 1.05)) * front);
  };
  const headTufts = (fluffy || longCoat) ? puffField(56, 2.1) : null, headFleece = curly ? fleeceField(false) : null;
  const faceFlat = (y, z) => SS(z, .2, .6) * (1 - SS(y, .4, .75));   // 顔の まんなかは なめらかに（目・はなが のる）
  const headShape = headFleece ? (x, y, z) => 1 + (headFleece(x, y, z).r - 1) * (1 - faceFlat(y, z)) * 1.1
    : headTufts ? (x, y, z) => 1 + .2 * (headTufts(x, y, z) - .8) * (1 - faceFlat(y, z)) : null;
  const headGeo = ball(Q(88), Q(64), headShape, (x, y, z, out) => {
    headPaint(x, y, z, out);
    if (headFleece) out.multiplyScalar(1 - (1 - headFleece(x, y, z).v) * (1 - faceFlat(y, z)));
  });
  kit.add(head, headGeo, kit.paint, 0, 0, 0, HR[0], HR[1], HR[2]).name = 'skull';
  // 頭の だ円の 上の 点と 法線（u, v は 正面の 座標。w を 入れると 正面いがいも）
  const onHead = (u, v, w, inset = 0) => {
    const d = new T.Vector3(u, v, w ?? Math.sqrt(Math.max(0, 1 - u * u - v * v))).normalize();
    const p = new T.Vector3(d.x * HR[0], d.y * HR[1], d.z * HR[2]);
    const n = new T.Vector3(p.x / HR[0] ** 2, p.y / HR[1] ** 2, p.z / HR[2] ** 2).normalize();
    return { p: p.addScaledVector(n, -inset), n };
  };

  /* ----- 目（2D と 同じ 位置・大きさ・色。ハイライトは 光に たよらず いつも 白） ----- */
  const eyes = [], eyeR = cat ? [.068, .076, .03] : [.06, .07, .03], lightIris = lumHex(cHex.eye) > .06, eyeLine = kit.plain(darkEyes ? '#FFF2EA' : '#2E2430');
  for (const s of [-1, 1]){
    const { p, n } = onHead(s * EXu, EYv, null, .012);
    const eye = kit.group(head, p.x, p.y, p.z);
    eye.quaternion.setFromUnitVectors(AZ, n.clone().add(new T.Vector3(0, 0, .7)).normalize());
    const open = kit.group(eye, 0, 0, 0, 'eye-open'), happy = kit.group(eye, 0, 0, .012, 'eye-happy'), closed = kit.group(eye, 0, 0, .012, 'eye-closed');
    if (darkEyes) kit.oval(open, kit.plain(mixHex(eyeArea, '#ffffff', .42)), 0, 0, -.004, eyeR[0] * 1.24, eyeR[1] * 1.22, eyeR[2] * .7);
    kit.oval(open, kit.plain(cHex.eye), 0, 0, 0, ...eyeR);
    if (lightIris) kit.oval(open, kit.plain('#1E1620'), 0, -.002, eyeR[2] * .72, cat ? .024 : .029, cat ? .056 : .04, .012);
    kit.dot(open, kit.flat('#ffffff'), .022, .028, eyeR[2] * .92, .021, .021, .01);
    kit.dot(open, kit.flat('#ffffff', .85), -.022, -.03, eyeR[2] * .85, .01, .01, .006);
    // 2D の 絵と 同じ 弧（にこにこ ∩・とじた ∪）
    arc(kit, happy, [[-.06, -.013, 0], [-.032, .012, .006], [0, .021, .008], [.032, .012, .006], [.06, -.013, 0]], .0125, eyeLine);
    arc(kit, closed, [[-.06, .002, 0], [-.03, -.0175, .006], [0, -.0233, .008], [.03, -.0175, .006], [.06, .002, 0]], .0115, eyeLine);
    happy.visible = closed.visible = false;
    eye.userData.parts = { open, happy, closed };
    eyes.push(eye);
  }

  /* ----- 口もと・はな・口・べろ ----- */
  let tongue, mouthAt, lickK = 1;
  if (!cat){
    // 犬：口もとは 前へ 出る だ円（よこ顔で 口もとが 見える＝2D の よこむきの 絵と 同じ）。長さは muzzle
    const mz0 = { short: .085, medium: .095, long: .145 }[L.muzzle] ?? .085;
    const mr = { short: [.17, .115, .135], medium: [.18, .125, .16], long: [.185, .13, .21] }[L.muzzle] || [.17, .115, .135];
    const my = -HR[1] * ({ short: .4, medium: .43, long: .46 }[L.muzzle] ?? .4), mz = Math.sqrt(1 - (my / HR[1]) ** 2) * HR[2] + mz0 - mr[2];
    const muzzleGeo = ball(Q(32), Q(24), null, (x, y, z, out) => { out.copy(col.muzzle); if (M.mask) out.lerp(M.mask, .9 * SS(z, -.4, .35)); });
    faceNormals(kit.add(head, muzzleGeo, kit.paint, 0, my, mz, ...mr), HR, .85).name = 'muzzle';
    const surf = (xn, yn, lift) => [xn * mr[0], my + yn * mr[1], mz + Math.sqrt(Math.max(0, 1 - xn * xn - yn * yn)) * mr[2] + lift];
    const nose = surf(0, .5, -.01), ns = L.muzzle === 'short' ? .9 : 1;
    // はな：2D の 絵と 同じ「かどの まるい さかさの 三角」（上が ひろく 下が すぼまる。3つの 山を 30°・150°・270° に）
    kit.add(head, ball(Q(24), Q(16), (x, y) => 1 + .13 * Math.sin(3 * Math.atan2(y, x)) * (x * x + y * y)), kit.plain(cHex.nose), nose[0], nose[1] + .003, nose[2], .0585 * ns, .0445 * ns, .042 * ns);
    kit.dot(head, kit.flat('#ffffff', .6), -.018 * ns, nose[1] + .017, nose[2] + .031, .014, .008, .005);
    const mm = kit.plain(mouthHex);
    stroke(kit, head, [surf(0, .18, .002), surf(0, -.08, .002)], .007, mm);
    for (const s of [-1, 1]) arc(kit, mouthW, [surf(0, -.08, .002), surf(s * .2, -.24, .002), surf(s * .42, -.06, .002)], .007, mm);
    { // あけた 口（にこにこ）：2D の 絵の 形（上は ゆるい 弧・下は 深い 弧）を 口もとの 面に はる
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
    tongue = kit.oval(head, kit.plain('#F38BA0'), 0, my - mr[1] * .72, mz + mr[2] * .62, .042, .022, .05);
    mouthAt = L.muzzle === 'short' || !L.muzzle ? [0, -.14, .42] : [0, my - .08 * mr[1] + .005, mz + mr[2] + .01];
  } else {
    // ねこ：ほおの ふくらみ 2つと あご・小さい 三角の はな・ひげ
    const py = -HR[1] * (NY - 100 + 6) / 51, pz = Math.sqrt(1 - (py / HR[1]) ** 2) * HR[2] - .035;
    for (const s of [-1, 1]) faceNormals(kit.oval(head, kit.std(hex.muzzle), s * .052, py, pz, .068, .055, .06), HR, .85);
    faceNormals(kit.oval(head, kit.std(hex.muzzle), 0, py - .04, pz - .01, .05, .035, .045), HR, .85);
    const ny = -HR[1] * (NY - 100) / 51, nz = Math.sqrt(1 - (ny / HR[1]) ** 2) * HR[2] + .022;
    const nose = kit.add(head, new T.ConeGeometry(.034, .036, 3), kit.plain(cHex.nose), 0, ny + .004, nz);
    nose.rotation.set(-Math.PI / 2 + .25, 0, Math.PI); nose.scale.set(1, 1, .55);
    const mm = kit.plain(mouthHex);
    stroke(kit, head, [[0, ny - .014, nz - .002], [0, ny - .03, nz + .004]], .006, mm);
    for (const s of [-1, 1]) arc(kit, mouthW, [[0, ny - .03, nz + .004], [s * .02, ny - .045, nz + .006], [s * .045, ny - .033, nz + .002]], .006, mm);
    kit.oval(mouthO, kit.plain('#7A2F43'), 0, ny - .05, nz - .012, .044, .026, .02);
    kit.oval(mouthO, kit.plain('#F38BA0'), 0, ny - .064, nz - .004, .024, .017, .014);
    const wc = lumHex(cHex.main) < .2 ? kit.flat('#ffffff', .65) : kit.flat('#3C2837', .45);
    for (const s of [-1, 1]) for (const k of [-1, 0, 1]) stroke(kit, head, [[s * .07, py + k * .012, pz + .04], [s * .2, py + k * .03 + .006, pz + .005], [s * .3, py + k * .05, pz - .05]], .0035, wc);
    tongue = kit.oval(head, kit.plain('#F38BA0'), 0, py - .055, pz + .03, .026, .014, .03);
    mouthAt = [0, ny - .04, nz + .01]; lickK = .6;
  }
  tongue.rotation.x = .45; tongue.visible = false;

  // ほっぺ：2D の 絵と 同じ だ円（8.5×5）を 顔に はる。ふだんは 45%、にこにこの ときは もう 1まい かさねて こく（2D は 45% → 80%）
  for (const s of [-1, 1]){
    const b = onHead(s * blushU, blushV, null, -.003), q = new T.Quaternion().setFromUnitVectors(AZ, b.n);
    kit.dot(head, kit.flat('#FF9DB2', .45), b.p.x, b.p.y, b.p.z, .0567, .0333, .005).quaternion.copy(q);
    kit.dot(blush, kit.flat('#FF8FA8', .42), b.p.x + b.n.x * .002, b.p.y + b.n.y * .002, b.p.z + b.n.z * .002, .058, .036, .005).quaternion.copy(q);
  }
  // しょんぼりの まゆ（2D の pv-brow-sad と 同じ：目の 上に ハの字。内がわが 高い）
  const brow = kit.group(head, 0, 0, 0, 'brow-sad'); brow.visible = false;
  for (const s of [-1, 1]){
    const pts = [0, .5, 1].map(k => { const q = onHead(s * (EXu + .134 - .234 * k), EYv + .254 + .098 * k, null, -.004); return q.p.toArray(); });
    stroke(kit, brow, pts, .0095, eyeLine);
  }

  /* ----- 耳（2D の 7しゅるい） ----- */
  const ears = []; let earTop = 0;   // earTop＝立ち耳の 先の 高さ（頭の まんなかから）
  const earFleece = curly ? fleeceField(true) : null, earTufts = (fluffy || longCoat) ? puffField(16, 3.3) : null;
  const triProfile = [[1, 0], [.94, .2], [.74, .45], [.46, .72], [.16, .94], [.01, 1]];
  const upProfile = (cat || L.ear === 'small') ? triProfile : [[.67, 0], [.97, .17], [1, .32], [.85, .52], [.54, .78], [.15, .96], [.005, 1]];
  // 立ち耳：つけねを 頭の 中まで のばして（root）、かたむけても 耳と 頭の あいだに すきまが できない ように
  // 耳の 内がわ（2D の 絵の 内がわの 三角）：耳の 前の 面に そった うすい 面。下から 16%〜80% の 高さ・はばは 耳の 2/3 から 先へ すぼまる
  const profAt = yy => { for (let i = 1; i < upProfile.length; i++) if (yy <= upProfile[i][1]){ const a = upProfile[i - 1], b = upProfile[i]; return a[0] + (b[0] - a[0]) * (yy - a[1]) / (b[1] - a[1]); } return 0; };
  const innerGeo = (w, h, flatZ) => {
    const R = 10, K = 8, pos = [], idx = [];
    for (let r = 0; r <= R; r++){
      const tau = r / R, yy = .16 + .64 * tau, rad = profAt(yy) * w, half = .66 * (1 - Math.pow(tau, 2.2)) * rad;
      for (let k = 0; k <= K; k++){
        const x = (k / K * 2 - 1) * half;
        pos.push(x, yy * h, Math.sqrt(Math.max(0, rad * rad - x * x)) * flatZ + .004);
        if (r && k){ const b1 = r * (K + 1) + k, b0 = b1 - 1, a1 = b1 - (K + 1), a0 = a1 - 1; idx.push(a0, a1, b0, b0, a1, b1); }
      }
    }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    return geo;
  };
  // 立ち耳：つけねを 頭の 中まで のばして（root）、かたむけても 耳と 頭の あいだに すきまが できない ように。
  // inner：'patch'＝内がわの 面（2D の 絵と 同じ 三角）・'oval'＝小さい 耳の 犬（ポメラニアン。だんかい 2 までと 同じ 見た目）・null＝なし（半分 おれた 耳）
  const upright = (g, w, h, hexCol, flatZ = .55, inner = 'patch') => {
    const r0 = upProfile[0][0], prof = [[r0 * .92, -.6], [r0 * 1.02, -.28], ...upProfile];
    const m = kit.add(g, new T.LatheGeometry(prof.map(([r, y]) => new T.Vector2(r * w, y * h)), 22), kit.std(hexCol), 0, 0, 0); m.scale.z = flatZ;
    if (inner === 'oval') kit.oval(g, kit.plain(innerHex(hexCol)), 0, h * .4, w * flatZ * .52, w * .5, h * .32, w * .1);
    else if (inner === 'patch') kit.add(g, innerGeo(w, h, flatZ), kit.plain(innerHex(hexCol)));
  };
  const t = L.ear;
  for (const s of [-1, 1]){
    const earHex = s < 0 ? earLHex : earRHex;
    let base, g, rx = 0, ry = 0, rz = 0, floppy = false;
    if (t === 'pointy' || t === 'big' || t === 'small'){
      // [はばの はんぶん, 高さ, つけねの u, v, w（前後）, 外への かたむき]。高さと かたむきは、正面から 見た 耳の 先が 2D の 絵（EARS）の 先に かさなる ように
      const spec = cat
        ? { pointy: [.16, .37, .58, .72, .1, .28], big: [.185, .46, .6, .7, .06, .38], small: [.12, furry ? .19 : .23, .55, .76, .12, .27] }[t]
        : { pointy: [.155, .36, .56, .74, .06, .33], big: [.19, .455, .6, .7, .02, .41], small: [.102, .19, .52, .79, .1, .3] }[t];
      base = onHead(s * spec[2], spec[3], spec[4], t === 'small' && furry ? 0 : .045);
      g = kit.group(head, base.p.x, base.p.y, base.p.z); rz = -s * spec[5]; ry = s * .28;
      upright(g, spec[0], spec[1], earHex, t === 'small' && !cat ? .68 : .55, t === 'small' && !cat ? 'oval' : 'patch');
      earTop = Math.max(earTop, base.p.y + spec[1] * Math.cos(spec[5]));
    } else if (t === 'semi'){
      // 半分 おれた 耳：小さい 立ち耳の 先が 前へ おれる
      base = onHead(s * .6, .72, .04, .04);
      g = kit.group(head, base.p.x, base.p.y, base.p.z); rz = -s * .3; ry = s * .2;
      upright(g, .13, .16, earHex, .55, null);
      const tip = kit.group(g, 0, .13, .01);
      tip.rotation.x = 2.05;
      kit.oval(tip, kit.std(earHex), 0, .06, .012, .105, .075, .028);
    } else if (t === 'fold'){
      // おれ耳（スコティッシュフォールド）：頭の 上に ぺたんと ねた 小さい 耳
      base = onHead(s * .45, .84, .25, .01);
      g = kit.group(head, base.p.x, base.p.y, base.p.z); rx = 1.2; rz = -s * .25;
      kit.oval(g, kit.std(earHex), 0, .035, 0, .1, .065, .035);
    } else {
      // たれ耳（floppy）・長い たれ耳（long）：頭の 上の よこから 頭に そって 下へ たれる（2D の 絵と 同じ：つけねは 頭の 上、先は ほおの 下〈長い 耳は あごの 下〉まで）
      const long = t === 'long', puffy = long && furry;
      const hinge = onHead(s * .8, .58, -.03, -.012).p, P = [onHead(s * .5, .86, -.05, .012).p, hinge.clone(), onHead(s, .12, 0, -.03).p,
        new T.Vector3(s * (HR[0] + .042), long ? -.2 : -.13, .002), new T.Vector3(s * (HR[0] + (long ? .036 : .022)), long ? -.4 : -.255, .008)];
      if (long) P.push(new T.Vector3(s * (HR[0] + .016), -.475, .014));
      g = kit.group(head, hinge.x, hinge.y, hinge.z); floppy = true;
      for (const q of P) q.sub(hinge);
      const W = long ? (puffy ? .15 : .125) : .118, TH = long ? (puffy ? .058 : .04) : .034;
      const env = u => Math.pow(SS(u, 0, .34), .7) * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, (u - .7) / .3), 2.2)));
      const dirOf = (u, a) => [Math.cos(a) * .8, 1 - 2 * u, Math.sin(a) * .8];
      const bump = earFleece ? (u, a) => { const d = dirOf(u, a), l = Math.hypot(d[0], d[1], d[2]); return 1 + 1.6 * (earFleece(d[0] / l, d[1] / l, d[2] / l).r - 1) * SS(u, .1, .3); }
        : earTufts && long ? (u, a) => { const d = dirOf(u, a), l = Math.hypot(d[0], d[1], d[2]); return 1 + .5 * (earTufts(d[0] / l, d[1] / l, d[2] / l) - .8) * SS(u, .1, .3); } : null;
      const base0 = new T.Color(earHex);
      const geo = flapGeo(P, Q(30), Q(16), new T.Vector3(s, .12, 0).normalize(), u => .012 + W * env(u), u => .01 + TH * env(u), bump,
        earFleece ? (u, a, c) => { const d = dirOf(u, a), l = Math.hypot(d[0], d[1], d[2]); c.copy(base0).multiplyScalar(earFleece(d[0] / l, d[1] / l, d[2] / l).v); } : (u, a, c) => c.copy(base0));
      kit.add(g, geo, kit.paint);
    }
    g.rotation.set(rx, ry, rz);
    g.userData.pid = s < 0 ? PID.earL : PID.earR;
    ears.push({ g, rx, ry, rz, floppy });
  }

  return { head, eyes, ears, tongue, mouthW, mouthO, blush, brow, mouthAt, lickK, onHead, earTop };
}
