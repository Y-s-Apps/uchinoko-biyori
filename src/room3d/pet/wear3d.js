/* 3D の おへや：きせかえ（あたま・かお・くび）の 3D（docs/ROOM3D_DESIGN.md）
 *
 * 2D の 絵（src/js_wear.js の wearSvg）の 寸法を そのまま 3D に うつす：絵の 1px ＝ 1/150（頭の はば 60px ＝ 0.40）。
 * あたま・かお：頭の 入れものの 中（まんなか ＝ 2D の (120, 100)。+x は うちのこの 左＝こちらを むくと 見る 人の 右、+y が 上、+z が 顔）。
 * くび：くびの 入れものの 中（pet/uchinoko3d.js の くびの わ RING の 上）。マフラーだけは uchinoko3d.js が 作る（はしが ゆれる ので）。
 *
 * きまり：
 * - ぼうしは 耳の あいだに のせる。耳は かくさない（2D の 絵と 同じ。むぎわらぼうし だけ 耳を しまう）。
 * - カチューシャ・花かんむり などの アーチは、頭を z = 0.19 の 面で 切った 線（2D の 正面の 絵の アーチと 同じ 形に なる。耳の 前を とおる）。
 * - 部品の 番号（線を 引く さかいめ）：あたま 4・5、かお 7、くび 4・7（1〜3・6 は 頭・耳・からだ）。
 * - 作るのは 動かない 形だけ（まとめて 1つの メッシュに なる）。色は 2D の 絵と 同じ。
 *
 *   addWear3D(X, wear) … wear：{ head, face, neck }（WEAR_BY_ID の 1つ か null）。返す：{ pivots：入れもの, hideEars：耳を しまうか }
 *   WEAR3D_KINDS       … 作れる 種類（ためし用） */
import * as T from 'three';
import * as V2 from './pet3d_v2.js';
import { sdGrad } from './kit3.js';

const { SS, mixHex, ball, puffField, stroke } = V2.__v3;
const PX = 1 / 150, TAU = Math.PI * 2;
const V = (x, y, z) => new T.Vector3(x, y, z), UPV = V(0, 1, 0), FWD = V(0, 0, 1);
const INK2 = c => mixHex(c, '#2A1E2A', .42);
const _mx = new T.Matrix4(), g5 = [0, 0, 0, 0, 0];

/* ===== 道具 ===== */
// 入れもの・部品の +z を n へ（+y は できるだけ up へ）
function aim(obj, n, up = UPV){
  const z = n.clone().normalize(), x = new T.Vector3().crossVectors(up, z);
  if (x.lengthSq() < 1e-6) x.set(1, 0, 0);
  x.normalize();
  obj.quaternion.setFromRotationMatrix(_mx.makeBasis(x, new T.Vector3().crossVectors(z, x), z));
  return obj;
}
// 面の むきを そろえる：法線が まんなか (cx, cy, cz) から 外を むく ように（うらがえしなら 三角形の まわり方と 法線を ひっくりかえす）
function flip(geo){
  const ix = geo.index.array, n = geo.attributes.normal.array;
  for (let i = 0; i < ix.length; i += 3){ const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
  for (let i = 0; i < n.length; i++) n[i] = -n[i];
  return geo;
}
function outward(geo, cx = 0, cy = 0, cz = 0){
  const p = geo.attributes.position, n = geo.attributes.normal; let s = 0;
  for (let i = 0; i < p.count; i++) s += n.getX(i) * (p.getX(i) - cx) + n.getY(i) * (p.getY(i) - cy) + n.getZ(i) * (p.getZ(i) - cz);
  return s < 0 ? flip(geo) : geo;
}
// 太さ r の まるい ぼう（両はしは まるく とじる）
function rod(kit, parent, pts, r, mat, seg = 24){
  const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), seg, r, 8, false), mat);
  m.castShadow = true; m.receiveShadow = false; parent.add(m);
  for (const p of [pts[0], pts[pts.length - 1]]) kit.dot(parent, mat, p.x, p.y, p.z, r, r, r);
  return m;
}
// あつみの ある 板（形を おし出す。ふちは まるく）。D＝ぜんたいの あつみ
function plate(shape, D, bevel = .004){
  const depth = Math.max(.001, D - 2 * bevel);
  const g = new T.ExtrudeGeometry(shape, { depth, steps: 1, curveSegments: 10, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3 });
  g.translate(0, 0, -depth / 2);
  return g;
}
function heartShape(w, h){
  const s = new T.Shape(), x = w / 2, y = h / 2;
  s.moveTo(0, -y);
  s.bezierCurveTo(-x * .45, -y * .55, -x, -y * .15, -x, y * .35);
  s.bezierCurveTo(-x, y * .9, -x * .18, y * 1.15, 0, y * .52);
  s.bezierCurveTo(x * .18, y * 1.15, x, y * .9, x, y * .35);
  s.bezierCurveTo(x, -y * .15, x * .45, -y * .55, 0, -y);
  return s;
}
function starShape(R, inner = .42){
  const s = new T.Shape();
  for (let i = 0; i < 10; i++){ const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * inner : R; s[i ? 'lineTo' : 'moveTo'](r * Math.cos(a), r * Math.sin(a)); }
  s.closePath();
  return s;
}
function roundRect(w, h, r){
  const s = new T.Shape(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
}
function polyShape(pts){
  const s = new T.Shape();
  pts.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y));
  s.closePath();
  return s;
}
// 2D の 絵の ぼうしの 山（ニット帽・かぶと・むぎわらぼうし）：t＝ふち（0）〜 てっぺん（1）→ [はばの わりあい, 高さの わりあい]
const boxy = t => { const u = t / 2; return [1 - 6 * u * u + 4 * u * u * u, 4 * u * (1 - u)]; };
const TL12 = [0, .11, .22, .33, .4, .476, .57, .66, .75, .84, .92, 1];

/* 頭の 上の 場所（a・b・c＝頭の 半径） */
function headCtx(X, g){
  const [a, b, c] = X.HR, kit = X.kit;
  const nrm = (p, out = new T.Vector3()) => out.set(p.x / (a * a), p.y / (b * b), p.z / (c * c)).normalize();
  const lift = (p, l) => { const n = nrm(p); return { p: p.addScaledVector(n, l), n }; };
  return { kit, g, a, b, c, Q: kit.seg, sheet: X.sheet, eyes: X.eyes, nrm,
    // むき (u, v, w) の 頭の 面
    toward: (u, v, w, l = 0) => { const d = V(u, v, w).normalize(); return lift(V(d.x * a, d.y * b, d.z * c), l); },
    // 前から 見た アーチ（z = z0 で 切った 頭の 線）。th＝まんなかからの 角（+ が うちのこの 左）
    arcAt: (th, z0, l = 0) => { const k = Math.sqrt(1 - (z0 / c) ** 2); return lift(V(a * k * Math.sin(th), b * k * Math.cos(th), z0), l); },
    // 高さ y の 頭の まわりの 半径 [よこ, おく]
    girth: y => { const k = Math.sqrt(Math.max(.02, 1 - (y / b) ** 2)); return [a * k, c * k]; } };
}
const arcPts = (H, th0, th1, z0, l, n) => Array.from({ length: n }, (_, i) => H.arcAt(th0 + (th1 - th0) * i / (n - 1), z0, l).p);

/* ぼうしの 山：ふち（t = 0）から てっぺん（t = 1）へ。prof(t, th) → [はばの わりあい, 高さ]。まわりは だ円（rx, rz）。
 * colorAt(t, th, out)。hard＝ます ごとに 1色（colorAt の t は 行の 番号） */
function dome(H, TL, cols, rx, rz, prof, colorAt, opt = {}){
  const R = TL.length - 1;
  const geo = H.sheet(R, cols, (v, k) => {
    const th = k * TAU, [w, y] = prof(TL[Math.round(v * R)], th);
    return V(rx * w * Math.sin(th), y, rz * w * Math.cos(th));
  }, (v, k, out) => colorAt(opt.hard ? Math.floor(v * R + 1e-6) : TL[Math.round(v * R)], k * TAU, out), true, { hard: !!opt.hard });
  return outward(geo, 0, opt.cy ?? prof(.3, 0)[1], 0);
}
/* ぼうしの ふち（頭を ひとまわり する ふくらんだ おび）：高さ yc ± hh。頭の まわり ＋ e0（上下の はし）〜 e0 + e1（まんなか）。
 * 切り口は 外がわ 7行の ふくらみ ＋ 上と 下の はしを 頭の 中まで のばした ひらたい ふち（内がわの 面は 作らない＝頭と ぼうしの 山に かくれる。
 * わに とじると、頭の てっぺん近くでは 内と 外の 面が ほぼ せなか合わせに なって、なめらかな 法線が うらがえる＝かげと ふちどりが みだれる）。
 * colorAt(vv, th, out, col)。bump(th, vv) で もこもこ */
function cuff(H, yc, hh, e0, e1, colorAt, cols = 72, opt = {}){
  const VV = [-1, -1, -.72, -.38, 0, .38, .72, 1, 1], R = VV.length - 1;
  const geo = H.sheet(R, cols, (v, k) => {
    const i = Math.round(v * R), vv = VV[i], inner = i === 0 || i === R, th = k * TAU, y = yc + vv * hh, [gx, gz] = H.girth(y);
    const e = inner ? -.012 : e0 + e1 * Math.sqrt(1 - vv * vv) + (opt.bump ? opt.bump(th, vv) : 0);
    return V((gx + e) * Math.sin(th), y, (gz + e) * Math.cos(th));
  }, (v, k, out) => colorAt(VV[Math.min(R, Math.round(v * R))], k * TAU, out, Math.floor(k * cols + 1e-6)), true, { hard: !!opt.hard });
  return outward(geo, 0, yc, 0);
}
/* 中心線 cen(t) に そった、太さの かわる つつ（つの・じく・サンタの ぼうしの 山）。rad(t) → [よこ, おく]。TL＝行の 場所。hard＝行ごとに 1色 */
function taper(H, cen, rad, TL, cols, colorAt, opt = {}){
  const R = TL.length - 1, P = [], S = [], D = [], e = 1e-3, mid = V(0, 0, 0);
  for (const t of TL){
    const p = cen(t), tg = cen(Math.min(1, t + e)).sub(cen(Math.max(0, t - e))).normalize();
    const side = new T.Vector3().crossVectors(tg, opt.depth || FWD).normalize(), dep = new T.Vector3().crossVectors(side, tg).normalize();
    P.push(p); S.push(side); D.push(dep); mid.addScaledVector(p, 1 / TL.length);
  }
  const geo = H.sheet(R, cols, (v, k) => {
    const i = Math.round(v * R), [ra, rb] = rad(TL[i]), ph = k * TAU;
    return P[i].clone().addScaledVector(S[i], ra * Math.sin(ph)).addScaledVector(D[i], rb * Math.cos(ph));
  }, (v, k, out) => colorAt(opt.hard ? Math.floor(v * R + 1e-6) : TL[Math.round(v * R)], k * TAU, out), true, { hard: !!opt.hard });
  return outward(geo, mid.x, mid.y, mid.z);
}
const bez3 = P => t => { const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return V(a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1], a * P[0][2] + b * P[1][2] + c * P[2][2] + d * P[3][2]); };

/* 花（+z を むく）：はなびら n まい ＋ まんなか */
function flower(C, parent, r, petal, center, opt = {}){
  const kit = C.kit, n = opt.n || 5, pm = kit.std(petal), long = opt.long || 1, dist = r * (opt.dist || 1.1);
  for (let i = 0; i < n; i++){
    const a = Math.PI / 2 + i / n * TAU;
    const m = kit.dot(parent, pm, Math.cos(a) * dist, Math.sin(a) * dist, 0, r, r * long, r * .45);
    if (long !== 1) m.rotation.z = a - Math.PI / 2;
  }
  kit.dot(parent, kit.plain(center), 0, 0, r * .3, r * (opt.core || .72), r * (opt.core || .72), r * .4);
}
/* リボン（+z を むく。はねは ±x）：len＝はねの 長さ、h＝はねの 高さの はんぶん。stripes＝下・まんなか・上の 3色（ひしもちリボン） */
function bow(C, parent, o){
  const kit = C.kit, M = 6, N = 12, col = new T.Color(o.c), st = o.stripes ? o.stripes.map(h => new T.Color(h)) : null, fat = o.fat || 1;
  const hw = v => v <= .87 ? .014 + (o.h - .014) * (v / .87) : o.h * Math.sqrt(Math.max(0, 1 - ((v - .87) / .13) ** 2));
  const th = v => (.011 + .021 * Math.sin(Math.PI * Math.min(1, v / .92) ** .8)) * fat;
  const ys = (q, h) => { if (!st) return -Math.cos(q * Math.PI); const b = Math.min(.027 / h, .8); return [-1, -(1 + b) / 2, -b, 0, b, (1 + b) / 2, 1][Math.round(q * M)]; };
  const geo = C.sheet(N, 2 * M, (v, k) => {
    const j = Math.round(k * 2 * M) % (2 * M), back = j > M, y = ys((back ? 2 * M - j : j) / M, hw(v));
    return V(v * o.len, y * hw(v), (back ? -1 : 1) * th(v) * Math.sqrt(Math.max(0, 1 - y * y)));
  }, (v, k, out) => {
    if (!st) return out.copy(col);
    const j = Math.floor(k * 2 * M + 1e-6) % (2 * M);
    return out.copy(st[Math.floor((j >= M ? 2 * M - 1 - j : j) / 2)]);
  }, true, { hard: !!st });
  outward(geo, o.len * .5, 0, 0);
  for (const s of [1, -1]){ const m = kit.add(parent, geo, st ? kit.paint : kit.std(o.c)); if (s < 0) m.rotation.y = Math.PI; }
  kit.oval(parent, kit.std(o.knotC), 0, 0, .012 * fat, o.knot, o.knot, o.knot * .8);
  if (o.knotDot) kit.dot(parent, kit.plain(o.knotDot), 0, 0, .012 * fat + o.knot * .78, o.knot * .4, o.knot * .4, .005);
  if (o.dots) for (const s of [1, -1]) for (const [x, y, r] of [[.08, .02, .0133], [.093, -.033, .012]]){
    const v = x / o.len, h = hw(v), z = th(v) * Math.sqrt(Math.max(0, 1 - (y / h) ** 2));
    kit.dot(parent, kit.plain(o.dots), s * x, y, z + .001, r, r, .004);
  }
}
// 頭の リボン・ヘアピン：左の 耳の ねもとの 前
function earSpot(H, l){
  const at = H.toward(.47, .78, .41, l), g = H.kit.group(H.g, at.p.x, at.p.y, at.p.z);
  aim(g, at.n.clone().multiplyScalar(.55).add(V(0, .1, .75)));
  return g;
}
// カチューシャ：おび（まるい ぼう）＋ 2つの かざり（ハート・ほし）
function kachusha(H, band, orn){
  const { kit } = H, z0 = .19;
  rod(kit, H.g, arcPts(H, -1.15, 1.15, z0, .008, 30), .0145, kit.std(band), 40);
  for (const s of [-1, 1]){
    const at = H.arcAt(s * .494, z0, .01), g = kit.group(H.g, at.p.x, at.p.y + .094, at.p.z - .012);
    g.rotation.set(-.14, 0, -s * .1); g.userData.pid = 5;
    if (orn === 'heart') kit.add(g, plate(heartShape(.19, .175), .05, .016), kit.std('#F0728E'));
    else kit.add(g, plate(starShape(.094), .042, .011), kit.std('#FFE08A'));
  }
}

/* ===== あたま ===== */
const HEADW = {
  ribbon(H, p){
    const g = earSpot(H, .03); g.rotateZ(-.24);
    bow(H, g, { len: .13, h: .067, c: p.c, dots: p.d, knot: .037, knotC: mixHex(p.c, '#FFFFFF', .25) });
  },
  hishi(H){
    const g = earSpot(H, .03); g.rotateZ(-.24);
    bow(H, g, { len: .137, h: .073, c: '#FFFFFF', stripes: ['#8CC26A', '#FFFFFF', '#F497B0'], knot: .037, knotC: '#FFFFFF', knotDot: '#F497B0' });
  },
  flowerpin(H){
    const g = earSpot(H, .022);
    flower(H, g, .04, '#F9C6D3', '#E8869E', { long: 1.42, dist: 1.33, core: .67 });
  },
  flower(H, p){
    const kit = H.kit, z0 = .19;
    const S = { mix: { petals: ['#F7A9C4', '#FFFFFF', '#C9B6F2', '#FFD27A'], center: '#F5C04A', r: .0293 }, sun: { petals: ['#F7C843'], center: '#8B5A2B', r: .032 },
      sakura: { petals: ['#F9C6D3', '#FBD9E2'], center: '#E8869E', r: .0293 } }[p.set] || { petals: ['#F7A9C4'], center: '#F5C04A', r: .0293 };
    rod(kit, H.g, arcPts(H, -1.36, 1.36, z0, .008, 28), .009, kit.plain('#6FB583'), 36);
    for (let i = -3; i <= 3; i++){
      const at = H.arcAt(i * .4, z0, .02), g = kit.group(H.g, at.p.x, at.p.y, at.p.z);
      aim(g, at.n.clone().add(V(0, 0, .35))); g.userData.pid = (i + 3) % 2 ? 5 : 4;
      flower(H, g, S.r * (Math.abs(i) === 3 ? .88 : 1), S.petals[(i + 3) % S.petals.length], S.center);
    }
    for (let i = -2.5; i <= 2.5; i++){   // はっぱ（花の あいだ・すこし うしろ）
      const at = H.arcAt(i * .4, z0 - .04, .012), m = kit.dot(H.g, kit.std('#7CC28F'), at.p.x, at.p.y, at.p.z, .034, .017, .012);
      aim(m, at.n); m.rotateZ(i > 0 ? -.5 : .5);
    }
  },
  heartband(H){ kachusha(H, '#F7A9C4', 'heart'); },
  starband(H){ kachusha(H, '#7EC4E8', 'star'); },
  oni(H){
    const kit = H.kit, z0 = .19, gold = new T.Color('#F5C843'), stripe = new T.Color('#C98A2A');
    rod(kit, H.g, arcPts(H, -1.15, 1.15, z0, .008, 30), .0165, kit.std('#E8505A'), 40);
    const TL = [0, .1, .21, .29, .39, .49, .57, .68, .8, .9, 1];
    for (const s of [-1, 1]){
      // つの：先は まんなかの がわへ すこし かたむく。しまは 2本
      const geo = taper(H, t => V(-s * .045 * t * t, .245 * t, 0), t => { const r = .058 * (1 - t) ** .8; return [r, r * .86]; }, TL, 14,
        (row, th, out) => out.copy(row === 2 || row === 5 ? stripe : gold), { hard: true });
      const at = H.arcAt(s * .45, z0, .004), g = kit.group(H.g, at.p.x, at.p.y - .012, at.p.z);
      g.rotation.x = -.1; g.userData.pid = 5;
      kit.add(g, geo, kit.paint);
    }
  },
  usagi(H){
    const kit = H.kit, z0 = .19, ear = ball(H.Q(28), H.Q(20));
    rod(kit, H.g, arcPts(H, -1.08, 1.08, z0, .008, 28), .0165, kit.std('#FFFFFF'), 36);
    for (const s of [-1, 1]){
      const at = H.arcAt(s * .28, z0, 0), g = kit.group(H.g, at.p.x, at.p.y - .01, at.p.z - .005);
      g.rotation.set(-.1, 0, -s * .21); g.userData.pid = 5;
      kit.add(g, ear, kit.std('#FFFFFF'), 0, .21, 0, .078, .213, .036);
      kit.oval(g, kit.plain('#F9C6D3'), 0, .22, .027, .04, .147, .014);
    }
  },
  tiara(H){
    const kit = H.kit, z0 = .17, silver = '#E4E8F2';
    rod(kit, H.g, arcPts(H, -.92, .92, z0, .008, 24), .0165, kit.std(silver), 32);
    const at = H.arcAt(0, z0, .006), g = kit.group(H.g, 0, at.p.y - .014, at.p.z + .004);
    g.rotation.x = -.12; g.userData.pid = 5;
    kit.add(g, plate(polyShape([[-.067, 0], [.067, 0], [.04, .094], [0, .03], [-.04, .094]]), .018, .004), kit.std(silver));
    const gem = kit.add(g, new T.OctahedronGeometry(1, 0), kit.std('#C9B6F2'), 0, .118, .004, .032, .046, .02);
    gem.userData.pid = 4;
    for (const s of [-1, 1]){ const q = H.arcAt(s * .39, z0, .016).p; kit.dot(H.g, kit.std('#F7A9C4'), q.x, q.y, q.z, .017, .017, .017).userData.pid = 5; }
  },
  hachimaki(H){
    // はちまき：頭を ひとまわり（前が 高く、うしろが ひくい）。むすび目は 左の よこで、はしが 外へ のびる
    const { kit, a, b, c } = H, y0 = .173, m = .2326, hb = .04, white = new T.Color('#FFFFFF'), edge = new T.Color('#E0969B');
    const ringP = ph => {
      const s = Math.sin(ph), co = Math.cos(ph), A = s * s / (a * a) + co * co / (c * c) + m * m * co * co / (b * b), B = 2 * y0 * m * co / (b * b), C = y0 * y0 / (b * b) - 1;
      const rho = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A);
      return V(rho * s, y0 + m * rho * co, rho * co);
    };
    const ROWS = [[1, 0], [.78, 0], [.4, 0], [0, 0], [-.4, 0], [-.78, 0], [-1, 0], [-1, 1], [1, 1]], R = ROWS.length, n = new T.Vector3(), u = new T.Vector3();
    const geo = H.sheet(R, 72, (v, k) => {
      const [vv, inner] = ROWS[Math.round(v * R) % R], p = ringP(k * TAU);
      H.nrm(p, n); u.copy(UPV).addScaledVector(n, -n.y).normalize();
      return p.addScaledVector(n, inner ? .004 : .02 + .006 * (1 - vv * vv)).addScaledVector(u, vv * hb);
    }, (v, k, out) => { const r = Math.floor(v * R + 1e-6); return out.copy(r === 0 || r === 5 ? edge : white); }, true, { loop: true, hard: true });
    kit.add(H.g, outward(geo, 0, y0, 0), kit.paint);
    const f = ringP(0), fn = H.nrm(f);
    aim(kit.dot(H.g, kit.plain('#E0474C'), f.x + fn.x * .0262, f.y + fn.y * .0262, f.z + fn.z * .0262, .037, .037, .004), fn);
    const kp = ringP(1.85), kn = H.nrm(kp), k0 = kp.clone().addScaledVector(kn, .032);
    kit.oval(H.g, kit.std('#FFFFFF'), k0.x, k0.y, k0.z, .03, .03, .026).userData.pid = 5;
    for (const [dy, dz, len] of [[.22, -.5, .125], [-.38, -.55, .11]]){
      const dir = kn.clone().multiplyScalar(.85).add(V(0, dy, dz)).normalize(), wv = new T.Vector3().crossVectors(FWD, dir).normalize(), fnv = new T.Vector3().crossVectors(dir, wv).normalize();
      const tail = H.sheet(6, 4, (v, k) => {
        const j = Math.round(k * 4) % 4, p = k0.clone().addScaledVector(dir, v * len); p.y -= .03 * v * v;
        return p.addScaledVector(wv, (j === 0 || j === 3 ? 1 : -1) * .02).addScaledVector(fnv, (j < 2 ? 1 : -1) * .0045);
      }, (v, k, out) => out.copy(white), true);
      kit.add(H.g, outward(tail, k0.x + dir.x * len * .5, k0.y + dir.y * len * .5, k0.z + dir.z * len * .5), kit.cloth).userData.pid = 5;
    }
  },
  crown(H, p){
    // 王冠：耳の あいだに ちょこんと のる（とがりは 5つ。前の 1つが すこし 高い）
    const kit = H.kit, g = kit.group(H.g, 0, .283, .05), R0 = .15, bandH = .05, valley = .1, tipH = .185, flare = .16, thick = .014, NP = 5, COLS = 60, heart = p.gem === 'heart';
    g.rotation.x = .1;
    const top = k => { const f = ((k * NP) % 1 + 1) % 1, kk = ((k % 1) + 1) % 1; return valley + ((kk < .1 || kk > .9 ? tipH * 1.14 : tipH) - valley) * Math.abs(1 - 2 * f); };
    const body = new T.Color('#F5C843'), band = new T.Color('#F7D774'), inside = new T.Color('#D9A92F');
    const wall = (ys, rs, colorAt) => { const R = ys.length - 1; return H.sheet(R, COLS, (v, k) => { const i = Math.round(v * R), y = ys[i](k), r = R0 + flare * Math.max(0, y) + rs[i], th = k * TAU; return V(r * Math.sin(th), y, r * Math.cos(th)); },
      (v, k, out) => colorAt(Math.floor(v * R + 1e-6), out), true, { hard: true }); };
    kit.add(g, outward(wall([() => -.03, () => bandH, top], [0, 0, 0], (r, out) => out.copy(r ? body : band)), 0, .05, 0), kit.paint);
    kit.add(g, flip(outward(wall([top, () => -.03], [-thick, -thick], (r, out) => out.copy(inside)), 0, .05, 0)), kit.paint);
    const rim = wall([top, top], [0, -thick], (r, out) => out.copy(body));
    if (rim.attributes.normal.getY(0) < 0) flip(rim);
    kit.add(g, rim, kit.paint);
    for (let i = 0; i < NP; i++){
      const k = i / NP, y = top(k), r = R0 + flare * y - thick / 2, th = k * TAU;
      kit.dot(g, kit.std(heart && !i ? '#F0728E' : '#FFFFFF'), r * Math.sin(th), y + .014, r * Math.cos(th), .021, .021, .021).userData.pid = 5;
    }
    const zf = y => R0 + flare * y;
    if (heart){ const m = kit.add(g, plate(heartShape(.086, .08), .022, .007), kit.std('#F0728E'), 0, .096, zf(.096) + .004); m.rotation.x = flare; m.userData.pid = 5; }
    else {
      kit.dot(g, kit.std(p.gem || '#E8505A'), 0, .096, zf(.096) + .002, .03, .03, .013).userData.pid = 5;
      for (const s of [-1, 1]){ const th = s * .68; kit.dot(g, kit.plain('#6FABE3'), zf(.025) * Math.sin(th), .025, zf(.025) * Math.cos(th), .0165, .0165, .007).rotation.y = th; }
    }
  },
  beret(H, p){
    // ベレー帽：ふくらんだ 円ばん。右（見る 人の 左）へ かたむけて のせる
    const kit = H.kit, g = kit.group(H.g, -.035, .33, .085);
    g.rotation.set(.14, 0, .21);
    kit.add(g, ball(H.Q(36), H.Q(20), (x, y) => y < 0 ? 1 - .3 * y * y : 1), kit.std(p.c), 0, 0, 0, .215, .07, .19);
    stroke(kit, g, [[0, .062, 0], [.006, .086, 0], [.022, .1, 0]], .009, kit.plain(INK2(p.c)));
  },
  beanie(H, p){
    // ニット帽：山（しまは 2本）・ふち（たての あみめ）・ぽんぽん。耳は 山の わきから 出る
    const kit = H.kit, col = new T.Color(p.c), st = p.s ? new T.Color(p.s) : null, y0 = .2, top = .4, [gx, gz] = H.girth(y0), pf = puffField(26, 1.7);
    kit.add(H.g, dome(H, TL12, 48, gx + .02, gz + .02, t => { const [w, h] = boxy(t); return [w, y0 + (top - y0) * h]; },
      (row, th, out) => out.copy(st && (row === 3 || row === 4 || row === 7 || row === 8) ? st : col), { hard: true }), kit.paint);
    const cc = new T.Color(mixHex(p.c, '#2A1E2A', .1)), rib = new T.Color(mixHex(mixHex(p.c, '#2A1E2A', .1), INK2(p.c), .35));
    kit.add(H.g, cuff(H, .197, .044, .02, .02, (vv, th, out, k) => out.copy(k % 6 === 0 ? rib : cc), 144, { hard: true }), kit.paint).userData.pid = 5;
    kit.add(H.g, ball(H.Q(24), H.Q(16), (x, y, z) => 1 + .16 * (pf(x, y, z) - .8)), kit.std(p.s || p.c), 0, top + .046, 0, .067).userData.pid = 5;
  },
  straw(H, p, out){
    // むぎわらぼうし：つばが 耳より 外まで ひろがる ので、耳は ぼうしの 中に しまう
    out.hideEars = true;
    const kit = H.kit, g = kit.group(H.g, 0, .272, .02), R0 = .2, R1 = .46, RZ = .93, F = [0, .3, .6, .85, 1], brimC = new T.Color('#F2D488');
    g.rotation.x = .09;
    const drop = r => r > .23 ? -.045 * ((r - .23) / .23) ** 1.6 : 0;
    const brim = H.sheet(10, 64, (v, k) => {
      const i = Math.round(v * 10) % 10, under = i >= 5, r = R0 + (R1 - R0) * F[under ? 9 - i : i], th = k * TAU;
      return V(r * Math.sin(th), drop(r) - (under ? .016 : 0), r * RZ * Math.cos(th));
    }, (v, k, o) => o.copy(brimC), true, { loop: true });
    if (brim.attributes.normal.getY(64) < 0) flip(brim);
    kit.add(g, brim, kit.paint);
    kit.add(g, dome(H, TL12, 44, .232, .216, t => { const [w, h] = boxy(t); return [w, .178 * h]; }, (t, th, o) => o.set('#EBC774')), kit.paint).userData.pid = 5;
    const red = new T.Color('#D9534F');
    kit.add(g, dome(H, [0, .5, 1], 44, .24, .224, t => t < .75 ? [1, .004 + .1 * t] : [.955, .056], (t, th, o) => o.copy(red), { cy: .03 }), kit.paint);
    // うしろの むすび目と はし
    kit.oval(g, kit.std('#D9534F'), 0, .03, -.232, .024, .022, .018);
    for (const s of [-1, 1]){ const m = kit.oval(g, kit.std('#D9534F'), s * .034, .004, -.3, .017, .006, .056); m.rotation.set(-.1, s * .5, 0); }
  },
  pumpkin(H){
    // かぼちゃ：耳の あいだに のる。顔は 前
    const kit = H.kit, rx = .17, ry = .115, rz = .16, g = kit.group(H.g, 0, .385, .045), face = kit.plain('#5A3A24'), base = new T.Color('#F0A04B'), groove = new T.Color('#C97A30');
    g.rotation.x = .08;
    const lobe = (x, z) => Math.cos(12 * Math.atan2(x, z));
    kit.add(g, ball(H.Q(48), H.Q(28), (x, y, z) => 1 + .035 * lobe(x, z) * Math.sqrt(Math.max(0, 1 - y * y)),
      (x, y, z, o) => o.copy(base).lerp(groove, .75 * SS(-lobe(x, z), .5, .95) * (1 - y * y * y * y))), kit.paint, 0, 0, 0, rx, ry, rz);
    const on = (x, y, l) => { const z = rz * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2 - (y / ry) ** 2)), n = V(x / (rx * rx), y / (ry * ry), z / (rz * rz)).normalize(); return { p: V(x, y, z).addScaledVector(n, l), n }; };
    for (const s of [-1, 1]){ const at = on(s * .047, .016, .006), m = kit.add(g, plate(polyShape([[-.034, -.016], [.034, -.016], [0, .026]]), .006, 0), face, at.p.x, at.p.y, at.p.z); aim(m, at.n); }
    stroke(kit, g, [-.067, -.036, 0, .036, .067].map(x => on(x, -.062 - .022 * (1 - (x / .067) ** 2), .007).p.toArray()), .009, face);
    kit.add(g, taper(H, bez3([[0, .1, 0], [0, .135, 0], [.012, .165, 0], [.052, .185, 0]]), t => { const r = .02 - .006 * t; return [r, r]; }, [0, .2, .4, .6, .8, 1], 8, (t, th, o) => o.set('#5C8A3A')), kit.std('#5C8A3A')).userData.pid = 5;
    const leaf = kit.dot(g, kit.std('#7CC26A'), .095, .176, 0, .046, .007, .024); leaf.rotation.z = -.2; leaf.userData.pid = 5;
  },
  santa(H){
    // サンタの ぼうし：白い もこもこの ふち・赤い 山（先は 左へ たれる）・白い ぽんぽん
    const kit = H.kit, yc = .267, pf = puffField(60, 4.1), pf2 = puffField(22, .6), white = new T.Color('#FFFFFF'), red = new T.Color('#E8505A');
    const [gx, gz] = H.girth(.29), cen = bez3([[0, .29, 0], [.02, .5, .005], [.2, .6, -.02], [.3, .465, -.03]]);
    kit.add(H.g, taper(H, cen, t => { const k = 1 - .87 * t ** .85; return [(gx + .012) * k, (gz + .012) * k]; }, [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1], 28, (t, th, o) => o.copy(red)), kit.paint);
    kit.add(H.g, cuff(H, yc, .053, .028, .03, (vv, th, o) => o.copy(white), 72, { bump: (th, vv) => { const cv = Math.sqrt(1 - .36 * vv * vv); return .022 * (pf(Math.sin(th) * cv, .6 * vv, Math.cos(th) * cv) - .8); } }), kit.paint).userData.pid = 5;
    const tip = cen(1);
    kit.add(H.g, ball(H.Q(24), H.Q(16), (x, y, z) => 1 + .15 * (pf2(x, y, z) - .8)), kit.std('#FFFFFF'), tip.x + .012, tip.y - .03, tip.z, .062).userData.pid = 5;
  },
  kabuto(H){
    // かぶと：あおい はち・下へ ひろがる ふち・金の くわがたと まるい かざり
    const kit = H.kit, y0 = .24, top = .41, [gx, gz] = H.girth(y0), rx = gx + .02, rz = gz + .02, blue = new T.Color('#3E5FA8'), light = new T.Color('#5B7FC9');
    kit.add(H.g, dome(H, TL12, 48, rx, rz, t => { const [w, h] = boxy(t); return [w, y0 + (top - y0) * h]; }, (t, th, o) => o.copy(blue)), kit.paint);
    // ふち：はちの 下から 外へ ひらく あつみの ある 板。切り口は 上（A）から 下（B）への 線を 両がわへ h ずつ ふとらせて、はしを まるく（6行の わ）
    const rm = (rx + rz) / 2, A = [.975 * rm, .045], Bq = [1.145 * rm, -.04], h = .0075;
    const dl = Math.hypot(Bq[0] - A[0], Bq[1] - A[1]), dx = (Bq[0] - A[0]) / dl, dy = (Bq[1] - A[1]) / dl, nx = -dy, ny = dx;   // d＝下むき・n＝外むき
    const B = [[A[0] + h * nx, A[1] + h * ny], [Bq[0] + h * nx, Bq[1] + h * ny], [Bq[0] + h * dx, Bq[1] + h * dy], [Bq[0] - h * nx, Bq[1] - h * ny], [A[0] - h * nx, A[1] - h * ny], [A[0] - h * dx, A[1] - h * dy]];
    const brim = H.sheet(6, 48, (v, k) => { const [r, y] = B[Math.round(v * 6) % 6], w = r / rm, th = k * TAU; return V(rx * w * Math.sin(th), y0 + y, rz * w * Math.cos(th)); }, (v, k, o) => o.copy(light), true, { loop: true });
    kit.add(H.g, outward(brim, 0, y0, 0), kit.paint).userData.pid = 5;
    for (const s of [-1, 1]){
      const sh = new T.Shape();
      sh.moveTo(s * 16 * PX, 18 * PX); sh.bezierCurveTo(s * 24 * PX, 44 * PX, s * 12 * PX, 52 * PX, s * 8 * PX, 52 * PX);
      sh.bezierCurveTo(s * 10 * PX, 40 * PX, s * 8 * PX, 28 * PX, s * 4 * PX, 20 * PX); sh.closePath();
      const m = kit.add(H.g, plate(sh, .014, .004), kit.std('#F5C843'), 0, .262, .125); m.rotation.x = -.1; m.userData.pid = 5;
    }
    const [w] = boxy(.33), zf = rz * w;
    aim(kit.dot(H.g, kit.std('#F5C843'), 0, .333, zf + .004, .04, .04, .012), V(0, .35, 1)).userData.pid = 5;
  },
  rainhat(H){
    // あまがさぼうし：8まいの かさ・ほね・てっぺんの ぼう。耳は かさの わきから 出る
    const kit = H.kit, RX = .335, RZ = .3, top = .457, RHO = [1, .93, .82, .68, .52, .35, .18, 0], blue = new T.Color('#7EC4E8'), line = kit.plain('#3E7FA8');
    const at = (rho, th) => V(RX * rho * Math.sin(th), top - .23 * rho ** 1.9 + .03 * Math.sin(4 * th) ** 2 * rho ** 4, RZ * rho * Math.cos(th));
    const geo = H.sheet(RHO.length - 1, 64, (v, k) => at(RHO[Math.round(v * (RHO.length - 1))], k * TAU), (v, k, o) => o.copy(blue), true);
    kit.add(H.g, outward(geo, 0, .28, 0), kit.cloth);
    for (let i = 0; i < 8; i++) stroke(kit, H.g, [.04, .25, .5, .75, 1].map(rho => { const p = at(rho, i * TAU / 8); p.y += .003; return p.toArray(); }), .0055, line);
    stroke(kit, H.g, [[0, top - .005, 0], [0, top + .05, 0]], .011, line);
    kit.dot(H.g, line, 0, top + .05, 0, .011, .011, .011);
  },
  acorn(H){
    // どんぐりぼうし：うろこの かさ・上に じく。すこし かたむける
    const kit = H.kit, g = kit.group(H.g, 0, 0, 0), y0 = .275, top = .48, [gx, gz] = H.girth(y0), pf = puffField(70, 3.3), brown = new T.Color('#9A6A43'), light = new T.Color('#C99466');
    g.rotation.set(.1, 0, .14);
    const prof = s => { const u = 1 - s; return [(120 - (82 * u * u * u + 240 * u * u * s + 294 * u * s * s + 120 * s * s * s)) / 38, (84 * u * u * s + 114 * u * s * s + 38 * s * s * s) / 38]; };
    const bump = (w, h, th) => { const l = Math.hypot(w, h * .9) || 1; return pf(w * Math.sin(th) / l, h * .9 / l, w * Math.cos(th) / l); };
    const TL = Array.from({ length: 19 }, (_, i) => i / 18);
    kit.add(g, dome(H, TL, 56, gx + .024, gz + .024, (t, th) => { const [w, h] = prof(t), k = 1 + .045 * (bump(w, h, th) - .8) * Math.min(1, t * 6); return [w * k, y0 + (top - y0) * h * k - .03 * Math.sin(4 * th) ** 2 * (1 - t) ** 4]; },
      (t, th, o) => { const [w, h] = prof(t); return o.copy(brown).lerp(light, .85 * (1 - SS(bump(w, h, th), .6, .78))); }), kit.paint);
    kit.add(g, taper(H, bez3([[0, top - .012, 0], [.002, top + .03, 0], [.012, top + .06, 0], [.04, top + .082, 0]]), t => { const r = .019 - .003 * t; return [r, r]; }, [0, .25, .5, .75, 1], 8, (t, th, o) => o.set('#8B5A3C')), kit.std('#8B5A3C')).userData.pid = 5;
    const end = kit.dot(g, kit.std('#8B5A3C'), .04, top + .082, 0, .016, .016, .016); end.userData.pid = 5;
  },
  mikanhat(H){
    // みかんの ぼうし：まるい みかん・ぶつぶつ・へたと はっぱ
    const kit = H.kit, y0 = .265, top = .445, [gx, gz] = H.girth(y0), rx = gx + .02, rz = gz + .02, orange = new T.Color('#F5A031');
    const prof = t => { const ps = t * Math.PI / 2, w = Math.cos(ps); return [w, y0 + (top - y0) * (Math.sin(ps) ** .85 - .07 * Math.exp(-((w / .16) ** 2)))]; };
    kit.add(H.g, dome(H, Array.from({ length: 13 }, (_, i) => i / 12), 48, rx, rz, prof, (t, th, o) => o.copy(orange)), kit.paint);
    for (let i = 0; i < 14; i++){
      const t = .12 + .7 * (i + .5) / 14, th = i * 2.39996, [w, y] = prof(t), p = V(rx * w * Math.sin(th), y, rz * w * Math.cos(th)), n = V(p.x / (rx * rx), (p.y - y0) / ((top - y0) ** 2), p.z / (rz * rz)).normalize();
      aim(kit.dot(H.g, kit.plain('#F7BE5E'), p.x + n.x * .002, p.y + n.y * .002, p.z + n.z * .002, .011, .011, .003), n);
    }
    const cy = prof(1)[1];
    kit.add(H.g, taper(H, bez3([[0, cy - .008, 0], [0, cy + .02, 0], [.008, cy + .04, 0], [.03, cy + .052, 0]]), t => [.014, .014], [0, .25, .5, .75, 1], 8, (t, th, o) => o.set('#5C7A2E')), kit.std('#5C7A2E')).userData.pid = 5;
    const leaf = kit.dot(H.g, kit.std('#6DB35A'), .1, cy + .06, 0, .07, .007, .033); leaf.rotation.z = .16; leaf.userData.pid = 5;
  },
};

/* ===== かお（めがね・サングラス）：目の 前に、目と 同じ むきで ===== */
function frames(H, p, lens){
  const kit = H.kit, mat = kit.std(p.c), R = lens === 'round' ? .087 : lens === 'heart' ? .088 : .1, inner = [], outer = [];
  H.eyes.forEach((e, i) => {
    const s = i ? 1 : -1, n = FWD.clone().applyQuaternion(e.quaternion), g = kit.group(H.g, 0, 0, 0);
    g.position.copy(e.position).addScaledVector(n, .05); g.quaternion.copy(e.quaternion);
    if (lens === 'round'){
      kit.add(g, new T.TorusGeometry(R, .0105, 8, 32), mat);
      kit.add(g, new T.CircleGeometry(R - .006, 24), kit.flat('#ffffff', .2));
    } else {
      kit.add(g, plate(lens === 'heart' ? heartShape(.185, .165) : roundRect(.2, .147, .062), .014, .004), mat);
      const glint = kit.dot(g, kit.flat('#ffffff', .7), -.037, .043, .009, .02, .006, .003); glint.rotation.z = .54;
    }
    const local = (x, y) => g.position.clone().add(V(x, y, 0).applyQuaternion(g.quaternion));
    inner.push(local(-s * R * .93, .03)); outer.push(local(s * R * .98, .02));
    // つる：ふちの 外がわから 頭の よこを とおって 耳の うしろへ
    rod(kit, H.g, [outer[i], H.toward(s * .9, .12, .42, .02).p, H.toward(s, .14, .1, .014).p, H.toward(s * .98, .16, -.22, .014).p], .0095, mat, 20);
  });
  const mid = inner[0].clone().add(inner[1]).multiplyScalar(.5); mid.y += .028; mid.z += .012;
  rod(kit, H.g, [inner[0], mid, inner[1]], .0095, mat, 12);
}
const FACEW = {
  glasses(H, p){ frames(H, p, 'round'); },
  shades(H, p){ frames(H, p, p.heart ? 'heart' : 'rect'); },
};

/* ===== くび（くびの わ RING の 上。マフラーは uchinoko3d.js） ===== */
function neckCtx(X, g){ return { kit: X.kit, g, Q: X.kit.seg, sheet: X.sheet, ringPt: X.ringPt, ringOut: X.ringOut, ringTan: X.ringTan, RU: X.RU, RING: X.RING, mane: X.maneSmooth, hang: !!X.hang }; }
// えりの 毛の 外へ 出す（毛の 面から margin だけ 外）
function pushOut(N, p, margin, iters = 6){
  for (let i = 0; i < iters; i++){
    const d = N.mane(p.x, p.y, p.z) - margin; if (d >= 0) break;
    sdGrad(N.mane, p.x, p.y, p.z, .008, g5); p.x -= g5[0] * d; p.y -= g5[1] * d; p.z -= g5[2] * d;
  }
  return p;
}
const maneN = (N, p) => { sdGrad(N.mane, p.x, p.y, p.z, .02, g5); return V(g5[0], g5[1], g5[2]); };
// くびわ（あつみの ある おび）：hb＝高さの はんぶん。colorAt(th, vv, inner, out)
function collar(N, hb, colorAt, opt = {}){
  const ROWS = [[1, 0], [.67, 0], [.33, 0], [0, 0], [-.33, 0], [-.67, 0], [-1, 0], [-1, 1], [0, 1], [1, 1]], R = ROWS.length, o = new T.Vector3(), p = new T.Vector3();
  const geo = N.sheet(R, opt.cols || 96, (v, k) => {
    const [vv, inner] = ROWS[Math.round(v * R) % R], th = k * TAU;
    const r = (inner ? -.014 : .011 + .005 * (1 - vv * vv)) - .1 * vv * hb;
    return N.ringPt(th, p).addScaledVector(N.ringOut(th, o), r).addScaledVector(N.RU, vv * hb).clone();
  }, (v, k, out) => { const [vv, inner] = ROWS[Math.round(v * R) % R]; return colorAt(k * TAU, vv, inner, out); }, true, { loop: true });
  return N.kit.add(N.g, geo, N.kit.cloth);
}
const NECKW = {
  bandana(N, p, res){
    // バンダナ：ほそい おび ＋ むねの 毛の 上に たれる 三角
    const kit = N.kit, base = new T.Color(p.c), W = .78, LEN = .27, M = 16, R = 10;
    collar(N, .022, (th, vv, inner, out) => out.copy(base).multiplyScalar(Math.abs(vv) > .9 ? .88 : 1));
    // むねに のる 子（毛の ない 子＝N.hang）は、三角を「わの 前を よこに 通る 軸」の 入れものに 入れる＝すわって むねが おきても 三角は 下へ たれる（uchinoko3d.js の posePet が まわす）
    const hp = N.hang ? N.ringPt(.47) : null, tg = hp ? kit.group(N.g, 0, hp.y, hp.z, 'wear-hang') : N.g, oy = hp ? hp.y : 0, oz = hp ? hp.z : 0;
    if (hp){ res.pivots.push(tg); res.hang.push(tg); }
    // わの 上の 点から、毛の 上を つたって 下へ（その 先は まっすぐ たれる）
    const drape = (th, len) => {
      const o = N.ringOut(th), pos = N.ringPt(th).addScaledVector(o, .02).addScaledVector(N.RU, -.012), dir = V(0, -1, 0).addScaledVector(o, .35).normalize(), pts = [];
      for (let i = 0; i <= R; i++){
        if (i){ pos.addScaledVector(dir, len / R); dir.lerp(V(0, -1, 0), .25).normalize(); }
        pushOut(N, pos, .024);
        pts.push({ p: pos.clone(), n: maneN(N, pos) });
      }
      return pts;
    };
    const grid = Array.from({ length: M + 1 }, (_, j) => { const s = j / M * 2 - 1; return drape(s * W, Math.max(.004, LEN * (1 - Math.abs(s) ** 1.15))); });
    const geo = N.sheet(R, 2 * M, (v, k) => {
      const j = Math.round(k * 2 * M) % (2 * M), back = j > M, q = grid[back ? 2 * M - j : j][Math.round(v * R)];
      const o = q.p.clone().addScaledVector(q.n, back ? -.007 : .007);
      if (hp){ o.y -= oy; o.z -= oz; }
      return o;
    }, (v, k, out) => out.copy(base).multiplyScalar(v > .93 ? .88 : 1), true);
    // おもての まんなかの 法線が 毛の 外を むく ように
    const iv = (R >> 1) * 2 * M + M / 2, q0 = grid[M / 2][R >> 1].n, gn = geo.attributes.normal;
    if (gn.getX(iv) * q0.x + gn.getY(iv) * q0.y + gn.getZ(iv) * q0.z < 0) flip(geo);
    kit.add(tg, geo, kit.cloth);
    if (p.d) for (const [s, d] of [[-.47, .035], [0, .06], [.47, .035], [0, .153]]){
      const col = drape(s * W, d), q = col[R];
      aim(kit.dot(tg, kit.plain(p.d), q.p.x + q.n.x * .0085, q.p.y + q.n.y * .0085 - oy, q.p.z + q.n.z * .0085 - oz, .016, .016, .003), q.n);
    }
  },
  bell(N, p){
    // すずの 首輪：おび（にじいろは 左から 右へ 5色）＋ 前に すず
    const kit = N.kit, rainbow = p.c === 'rainbow', base = new T.Color(rainbow ? '#FFFFFF' : p.c), RB = ['#F27B7B', '#F5C562', '#8CC26A', '#6FABE3', '#B8A6EC'].map(h => new T.Color(h));
    collar(N, .027, (th, vv, inner, out) => {
      if (rainbow){ const f = (Math.sin(th) + 1) / 2 * (RB.length - 1), i = Math.min(RB.length - 2, Math.floor(f)); out.copy(RB[i]).lerp(RB[i + 1], f - i); } else out.copy(base);
      if (Math.abs(vv) > .9 || inner) out.multiplyScalar(.84);
    });
    for (let i = 0; i < 8; i++){   // 白い ぬいめ
      const th = (i + .5) / 8 * TAU, o = N.ringOut(th), q = N.ringPt(th).addScaledVector(o, .0175), m = kit.dot(N.g, kit.flat('#ffffff', .7), q.x, q.y, q.z, .012, .0035, .002);
      aim(m, o, N.RU);
    }
    const o = N.ringOut(0), pos = pushOut(N, N.ringPt(0).addScaledVector(o, .045).addScaledVector(N.RU, -.064), .03), g = kit.group(N.g, pos.x, pos.y, pos.z), dark = kit.plain(INK2(p.b));
    aim(g, o.clone().add(V(0, .2, 0))); g.userData.pid = 7;
    kit.oval(g, kit.std(p.b), 0, 0, 0, .056, .056, .056);
    kit.oval(g, dark, 0, -.012, .05, .032, .0045, .012);
    kit.oval(g, dark, 0, -.03, .044, .0065, .014, .009);
    kit.dot(g, kit.flat('#ffffff', .75), -.02, .022, .047, .012, .012, .005);
  },
  bowtie(N, p){
    const kit = N.kit, base = new T.Color(mixHex(p.c, '#2A1E2A', .12)), o = N.ringOut(0), pos = pushOut(N, N.ringPt(0).addScaledVector(o, .04), .02), g = kit.group(N.g, pos.x, pos.y, pos.z);
    collar(N, .018, (th, vv, inner, out) => out.copy(base));
    aim(g, o.clone().add(V(0, .25, 0))); g.userData.pid = 7;
    bow(N, g, { len: .14, h: .067, c: p.c, knot: .04, knotC: mixHex(p.c, '#FFFFFF', .18), fat: 1.1 });
  },
  pearls(N){
    // パール：くびを ひとまわり（前は すこし 下がる）＋ 前に ピンクの つぶ
    const kit = N.kit, n = 30, mat = kit.std('#FBF7F2');
    for (let i = 0; i < n; i++){
      const th = (i + .5) / n * TAU, f = Math.max(0, Math.cos(th)), q = N.ringPt(th).addScaledVector(N.ringOut(th), .028).addScaledVector(N.RU, -.03 * f * f);
      kit.oval(N.g, mat, q.x, q.y, q.z, .029, .029, .029);
    }
    const q = pushOut(N, N.ringPt(0).addScaledVector(N.ringOut(0), .04).addScaledVector(N.RU, -.082), .022);
    kit.oval(N.g, kit.std('#F7C9D6'), q.x, q.y, q.z, .035, .035, .035).userData.pid = 7;
  },
  lei(N){
    const kit = N.kit, cols = ['#F7A9C4', '#FFD27A', '#FFFFFF', '#C9B6F2', '#F28C8C'], n = 15;
    for (let i = 0; i < n; i++){
      const th = i / n * TAU, o = N.ringOut(th), q = N.ringPt(th).addScaledVector(o, .04).addScaledVector(N.RU, -.012), g = kit.group(N.g, q.x, q.y, q.z);
      aim(g, o.clone().addScaledVector(N.RU, .45)); g.userData.pid = i % 2 ? 7 : 4;
      flower(N, g, .028, cols[i % cols.length], '#F5C04A');
    }
  },
  ukiwa(N){
    // うきわ：くびの わの 外を ひとまわり する ふとい わ（白と 赤の 6つ。前の まんなかは 白）
    const kit = N.kit, r = .068, COLS = 96, RW = 12, red = new T.Color('#F27B7B'), white = new T.Color('#FFFFFF'), cen = [], outs = [];
    for (let k = 0; k < COLS; k++){ const th = k / COLS * TAU, o = N.ringOut(th); cen.push(pushOut(N, N.ringPt(th).addScaledVector(o, .05).addScaledVector(N.RU, -.012), .034)); outs.push(o); }
    const geo = N.sheet(RW, COLS, (v, k) => {
      const i = Math.round(k * COLS) % COLS, ph = v * TAU;
      return cen[i].clone().addScaledVector(outs[i], r * Math.cos(ph)).addScaledVector(N.RU, r * Math.sin(ph));
    }, (v, k, out) => out.copy(Math.floor((k * TAU + Math.PI / 6) / (Math.PI / 3)) % 2 ? red : white), true, { loop: true, hard: true });
    kit.add(N.g, outward(geo, N.RING.c[0], N.RING.c[1], N.RING.c[2]), kit.paint);
  },
};

export const WEAR3D_KINDS = { head: Object.keys(HEADW), face: Object.keys(FACEW), neck: Object.keys(NECKW) };

/* きせかえを 足す。X：{ kit, head, neckG, HR, eyes, sheet, ringPt, ringOut, ringTan, RU, RING, maneSmooth, hang }（pet/uchinoko3d.js から。hang＝くびの きせかえが むねに のる 子）。
 * もどす もの：pivots（まとめない 入れもの）・hang（たれる ところの 入れもの＝posePet が まわす）・hideEars */
export function addWear3D(X, wear){
  const out = { pivots: [], hang: [], hideEars: false };
  if (!wear) return out;
  // 1つの きせかえが 作れなくても うちのこは 出す（作りかけの 部品は すてる。ふつうは おこらない＝データは WEAR の もの）
  const put = (table, w, parent, name, pid, ctx) => {
    if (!w || typeof w.kind !== 'string' || !Object.prototype.hasOwnProperty.call(table, w.kind)) return;
    const g = X.kit.group(parent, 0, 0, 0, name), ears = out.hideEars, nP = out.pivots.length, nH = out.hang.length;
    g.userData.pid = pid;
    try { table[w.kind](ctx(X, g), w.p && typeof w.p === 'object' ? w.p : {}, out); out.pivots.push(g); }
    catch (e){
      out.hideEars = ears; out.pivots.length = nP; out.hang.length = nH;
      g.traverse(o => { if (o.geometry) o.geometry.dispose(); });
      parent.remove(g);
    }
  };
  put(HEADW, wear.head, X.head, 'wear-head', 4, headCtx);
  put(FACEW, wear.face, X.head, 'wear-face', 7, headCtx);
  put(NECKW, wear.neck, X.neckG, 'wear-neck', 4, neckCtx);
  return out;
}
