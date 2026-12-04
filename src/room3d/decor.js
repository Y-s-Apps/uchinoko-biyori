/* 3D の おへや：季節の かざり（docs/ROOM3D_DESIGN.md 6章）。
 * - ガーランド：かべ 4まいの 上に、ひもと 10この かざり（2D の garland() と 同じ 形・色・ならび）。
 * - 置きもの：立体（2026-12-04 だんかい 2。2D の 絵〈js_features.js の SEASON_DECOR〉の 寸法と 色を そのまま 立体に＝絵の 1px が PX マス。
 *   いちばん 近い かべを せに して、かべと そろえて 置く）。立体の ない id は 2D の 絵（SVG）を 立てた 板（いつも カメラの ほうを むく）。
 * - つるす もの（ふうりん・てるてるぼうず）：まどの よこに 立体で つるして ゆらす。
 * - 立体は 色ごとの 形を 1つに まとめて 描く（頂点の 色。描く 回数を ふやさない）。ゆれる ものは 「うごいた」と 言わない
 *   （おへやは とまって いても 2こまに 1回は 描く＝ゆっくりの ゆれは それで 足りる。毎こま 描かせると でんちが へる）。
 * - 季節の かざりを 足したら：SOLID（置きもの）か HANG（つるす もの）に 形を 足す（足さないと 板で 出る だけ）。 */
import * as T from 'three';
import { svgImage, std, mesh, disposeTree } from './util.js';

/* <svg viewBox="0 0 W H">…</svg>（アプリの 絵）を、画像として 読める 形に（xmlns と 大きさを 足す）。[文字列, W, H] */
export function fixSvg(svg, scale = 6){
  const m = /viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)[\s,]+([-\d.]+)\s*"/.exec(svg || '');
  if (!m) return null;
  const w = parseFloat(m[3]), h = parseFloat(m[4]); if (!(w > 0 && h > 0)) return null;
  let s = svg.replace(/<svg\b/, m0 => m0 + ` width="${Math.round(w * scale)}" height="${Math.round(h * scale)}"`);
  if (s.indexOf('xmlns=') < 0) s = s.replace(/<svg\b/, m0 => m0 + ' xmlns="http://www.w3.org/2000/svg"');
  return [s, w, h];
}
/* SVG を はった 板（絵の ない ところは ぬかない）。読めるまでは 見えない。高さ 1 に たいする はば＝W/H */
function svgBoard(svg, height, aniso, onReady){
  const f = fixSvg(svg); if (!f) return null;
  const w = height * f[1] / f[2];
  const mat = new T.MeshStandardMaterial({ color:'#ffffff', roughness:1, alphaTest:.5, side:T.DoubleSide });
  const m = new T.Mesh(new T.PlaneGeometry(w, height), mat); m.visible = false; m.castShadow = false; m.receiveShadow = false;
  svgImage(f[0], img => {
    if (!m.parent) return;
    const c = document.createElement('canvas'); c.width = Math.round(f[1] * 6); c.height = Math.round(f[2] * 6);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso;
    mat.map = t; mat.needsUpdate = true; m.visible = true; onReady();
  });
  m.userData.w = w;
  return m;
}
const starShape = (r, k = .45) => { const s = new T.Shape(); for (let i = 0; i < 10; i++){ const a = i * Math.PI / 5 + Math.PI / 2, q = i % 2 ? r * k : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return s; };
const LEAF = [[0, -17], [3.2, -9.6], [9.6, -13], [7.8, -5.4], [15.4, -4.8], [10, .4], [14.6, 4.8], [6.6, 4.6], [5.8, 13], [0, 7.6], [-5.8, 13], [-6.6, 4.6], [-14.6, 4.8], [-10, .4], [-15.4, -4.8], [-7.8, -5.4], [-9.6, -13], [-3.2, -9.6]];
/* ガーランドの かざり 1こ（かべの 面に そった 平たい 形。上の まんなかが ひもの 点） */
function ornamentGeo(shape){
  if (shape === 'ball') return new T.SphereGeometry(.075, 14, 10).translate(0, -.085, 0);
  const s = new T.Shape();
  if (shape === 'flag'){ s.moveTo(-.1, 0); s.lineTo(.1, 0); s.lineTo(0, -.2); s.closePath(); }
  else if (shape === 'heart'){ s.moveTo(0, -.2); s.bezierCurveTo(-.15, -.11, -.16, -.03, -.12, .0); s.bezierCurveTo(-.08, .03, -.02, .02, 0, -.03); s.bezierCurveTo(.02, .02, .08, .03, .12, 0); s.bezierCurveTo(.16, -.03, .15, -.11, 0, -.2); }
  else if (shape === 'star') return new T.ShapeGeometry(starShape(.1)).translate(0, -.1, 0);
  else if (shape === 'flower') return new T.CircleGeometry(.085, 20).translate(0, -.09, 0);
  else if (shape === 'leaf'){ LEAF.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x * .0075, -y * .0075 - .13)); s.closePath(); }
  else return null;
  return new T.ShapeGeometry(s);
}

/* ===== 立体の 置きもの ===== */
/* 2D の 置きものの 絵（viewBox の はば 80）の 1px の 長さ（マス）。板で 出して いた ときと 同じ 大きさ（はば 80px＝1.134マス） */
const PX = 1.134 / 80;
/* つるす ものの 絵の 1px（板の はば .42マス）：てるてるぼうず（はば 80）・ふうりん（はば 40） */
const HANG_PX = { tsuyu:.42 / 80, summer:.42 / 40 };

/* 形を 1つに まとめる 道具：色ごとの 形を 足して いき、さいごに 1つの メッシュに する（頂点の 色）。
 * 長さは 絵の px・y は ゆかから 上・z は 手前。rot は [x, y, z]（ラジアン。まわす じゅんは z → x → y）か Quaternion */
function makeKit(){
  const P = [], N = [], C = [], col = new T.Color(), m = new T.Matrix4(), g4 = new T.Matrix4(), nm = new T.Matrix3(), v = new T.Vector3(),
    q = new T.Quaternion(), e = new T.Euler(0, 0, 0, 'YXZ'), sc = new T.Vector3(), p = new T.Vector3(), base = new T.Matrix4(), stack = [];
  const setQ = rot => { if (rot && rot.isQuaternion) q.copy(rot); else { e.set(rot ? rot[0] : 0, rot ? rot[1] : 0, rot ? rot[2] : 0); q.setFromEuler(e); } };
  const setS = s => { if (Array.isArray(s)) sc.set(s[0], s[1], s[2]); else sc.setScalar(s == null ? 1 : s); };
  const K = {
    /* geo を 足す（足した あと geo は 片づける）。color：色 か (v, out) => …（頂点ごと。v は 形の 中の 場所・out に 色を 入れる）。s：倍率（数 か [x, y, z]） */
    add(geo, color, x = 0, y = 0, z = 0, rot, s){
      const g = geo.index ? geo.toNonIndexed() : geo;
      setQ(rot); setS(s);
      m.compose(p.set(x, y, z), q, sc).premultiply(base); nm.getNormalMatrix(m);
      const a = g.attributes.position, b = g.attributes.normal, fn = typeof color === 'function';
      if (!fn) col.set(color);
      for (let i = 0; i < a.count; i++){
        v.fromBufferAttribute(a, i);
        if (fn) color(v, col);
        v.applyMatrix4(m); P.push(v.x, v.y, v.z);
        v.fromBufferAttribute(b, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z);
        C.push(col.r, col.g, col.b);
      }
      if (g !== geo) g.dispose();
      geo.dispose();
      return K;
    },
    /* fn の 中で 足す 形を まとめて うごかす（場所・まわし・倍率） */
    group(x, y, z, rot, s, fn){
      stack.push(base.clone());
      setQ(rot); setS(s);
      base.multiply(g4.compose(p.set(x, y, z), q, sc));
      fn();
      base.copy(stack.pop());
      return K;
    },
    count: () => P.length / 9,
    /* まとめた メッシュ（1回で 描く）。extra は ぬりの 追加（side・transparent など） */
    mesh(rough = .85, extra, cast = true){
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
      const me = new T.Mesh(g, std('#ffffff', rough, Object.assign({ vertexColors:true }, extra)));
      me.castShadow = cast; me.receiveShadow = true;
      return me;
    }
  };
  return K;
}
const sph = (r = 1, w = 14, h = 10) => new T.SphereGeometry(r, w, h);
const cyl = (rt, rb, h, n = 16, open = false) => new T.CylinderGeometry(rt, rb, h, n, 1, open);
const boxg = (w, h, d) => new T.BoxGeometry(w, h, d);
const v3 = a => new T.Vector3(a[0], a[1], a[2] || 0);
const tube = (pts, r, seg = 14, rad = 6) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v3)), seg, r, rad, false);
/* ほそい ぼう（まがった 線）：くだ ＋ 両はしの まる */
function rod(k, pts, r, color, seg, rad){
  k.add(tube(pts, r, seg, rad), color);
  const a = pts[0], b = pts[pts.length - 1];
  k.add(sph(r, 8, 6), color, a[0], a[1], a[2] || 0); k.add(sph(r, 8, 6), color, b[0], b[1], b[2] || 0);
}
/* 台形の はこ（上と 下で 大きさが ちがう。面は たいら）：上 wt × dt・下 wb × db・高さ h。下の 面が y = 0 */
function frustumGeo(wt, dt, wb, db, h){
  const t = [[-wt / 2, h, -dt / 2], [wt / 2, h, -dt / 2], [wt / 2, h, dt / 2], [-wt / 2, h, dt / 2]], b = [[-wb / 2, 0, -db / 2], [wb / 2, 0, -db / 2], [wb / 2, 0, db / 2], [-wb / 2, 0, db / 2]];
  const quads = [[t[3], t[2], t[1], t[0]], [b[0], b[1], b[2], b[3]], [b[3], b[2], t[2], t[3]], [b[1], b[0], t[0], t[1]], [b[2], b[1], t[1], t[2]], [b[0], b[3], t[3], t[0]]], pos = [];
  for (const [a, c, d, f] of quads) pos.push(...a, ...c, ...d, ...a, ...d, ...f);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  return g;
}
/* 平たい 形（[x, y] の ならび）に うすい あつみ（z の まんなかが 0） */
function plate(pts, depth){
  const s = new T.Shape(); pts.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y)); s.closePath();
  return new T.ExtrudeGeometry(s, { depth, bevelEnabled:false, curveSegments:6 }).translate(0, 0, -depth / 2);
}
/* だ円体（半径 a・b・c。まんなかが 0）の 面の 点と、そこで 面の 外を むく まわし（[rx, ry]）。back は うしろがわ（z が マイナス）。lift は 面から うかす 長さ */
function onEll(a, b, c, x, y, lift = 0, back = false){
  let z = c * Math.sqrt(Math.max(0, 1 - (x / a) ** 2 - (y / b) ** 2)); if (back) z = -z;
  const nx = x / (a * a), ny = y / (b * b), nz = z / (c * c), l = Math.hypot(nx, ny, nz) || 1;
  return { x:x + nx / l * lift, y:y + ny / l * lift, z:z + nz / l * lift, rx:-Math.asin(ny / l), ry:Math.atan2(nx, nz) };
}
/* だ円体の 面に そった 線（[x, y] の ならび → くだ） */
function lineOn(k, a, b, c, pts, r, color, lift = 0, at = [0, 0, 0]){
  const p3 = pts.map(([x, y]) => { const o = onEll(a, b, c, x, y, lift); return [o.x + at[0], o.y + at[1], o.z + at[2]]; });
  rod(k, p3, r, color, Math.max(8, pts.length * 3), 5);
}
/* 2次ベジェ（p0・ctrl・p1）を n+1 点に */
const quad = (p0, c, p1, n = 8) => Array.from({ length:n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]; });
/* +y を むいた 形を a → b の むきに ねかせる まわし */
const UP = new T.Vector3(0, 1, 0), XA = new T.Vector3(1, 0, 0);
const aim = (a, b, from = UP) => new T.Quaternion().setFromUnitVectors(from, v3(b).sub(v3(a)).normalize());
const mixC = (out, a, b, t) => out.set(a).lerp(_c.set(b), t), _c = new T.Color();
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/* もみじの はっぱ（上が 先）。s は 倍率 */
const leafGeo = (s, depth = .7) => plate(LEAF.map(([x, y]) => [x * s, -y * s]), depth);

/* 置きもの：id → { g（入れもの か メッシュ。長さは px＝あとで PX 倍）, r（うちのこが めりこまない まる。マス）, tick(now)（ゆらす。なくても よい） } */
const SOLID = {
  /* ハロウィン：かぼちゃの ランタンと あめ 2つ */
  halloween(){
    const k = makeKit(), A = 22, B = 16, C = 20, cy = 16, lobe = (th, w) => 1 + .06 * Math.cos(th * 8) * w;
    const g = new T.SphereGeometry(1, 32, 16, -Math.PI / 2);   // つなぎめは うしろ
    { const a = g.attributes.position;
      for (let i = 0; i < a.count; i++){ const x = a.getX(i), y = a.getY(i), z = a.getZ(i), w = Math.sqrt(Math.max(0, 1 - y * y)), f = lobe(Math.atan2(z, x), w); a.setXYZ(i, x * f, y * (.9 + .1 * w), z * f); }
      g.computeVertexNormals(); }
    k.add(g, (v, o) => { const w = Math.sqrt(Math.max(0, 1 - v.y * v.y)); mixC(o, '#F0A04B', '#C97A30', smooth(.55, 1, (1 - Math.cos(Math.atan2(v.z, v.x) * 8)) / 2) * w * .9); }, 0, cy, 0, null, [A, B, C]);
    /* かぼちゃの 手前の 面の 点（うねの ふくらみも 入れる） */
    const on = (x, y, lift = 0) => { const o = onEll(A, B, C, x, y, lift), ux = x / A, uy = y / B, uz = Math.sqrt(Math.max(0, 1 - ux * ux - uy * uy)), f = lobe(Math.atan2(uz, ux), Math.sqrt(Math.max(0, 1 - uy * uy))); o.x *= f; o.z *= f; o.y += cy; return o; };
    for (const s of [-1, 1]){   // 目（三角）
      const o = on(s * 8.33, 1, .2);
      k.add(plate([[s * 1.67, 3], [-s * 3.33, -1], [s * 1.67, -2]], 1.4), '#5A3A24', o.x, o.y, o.z, [o.rx, o.ry, 0]);
    }
    { const pts = quad([-9, -7], [0, -13], [9, -7], 10).map(([x, y]) => { const o = on(x, y, .3); return [o.x, o.y, o.z]; }); rod(k, pts, 1.2, '#5A3A24', 24, 5); }   // 口
    rod(k, [[0, cy + 14.6, 0], [.6, cy + 19, 0], [3, cy + 22.5, 0], [7, cy + 24.5, 0]], 1.7, '#5C8A3A', 12, 7);   // へた
    k.add(sph(7, 16, 12), '#9F8BD6', 26, 7, 8); k.add(sph(6, 16, 12), '#F7A9C4', -26, 6, 6);   // あめ
    return { g:k.mesh(.8), r:.42 };
  },
  /* おしょうがつ：かがみもち（だい・おもち 2だん・だいだい） */
  newyear(){
    const k = makeKit();
    k.add(frustumGeo(48, 46, 60, 56, 12), '#C9A97A');
    k.add(sph(1, 24, 14), '#FFFFFF', 0, 21, 0, null, [26, 10, 22]);
    k.add(sph(1, 24, 14), '#FFFFFF', 0, 37, 0, null, [19, 8, 16]);
    k.add(sph(8, 18, 12), '#F5A43A', 0, 51.5, 0, null, [1, .92, 1]);
    k.add(cyl(.9, .9, 2.6, 8), '#5C8A3A', 0, 59.4, 0);
    k.add(sph(1, 10, 8), '#5C8A3A', 4.6, 60.2, 0, [0, 0, .45], [5, 1.1, 2.6]);
    return { g:k.mesh(.85), r:.46 };
  },
  /* バレンタイン：リボンの ついた はこ */
  valentine(){
    const k = makeKit(), W = '#FFFFFF';
    k.add(boxg(48, 32, 42), '#F497B0', 0, 16, 0);
    k.add(boxg(56, 12, 50), '#F7A9C4', 0, 36, 0);
    k.add(boxg(5, 30.6, 43), W, 0, 15.3, 0); k.add(boxg(48.8, 30.6, 5), W, 0, 15.3, 0);           // はこの リボン（十文字）
    k.add(boxg(5.4, 12.8, 50.8), W, 0, 36, 0); k.add(boxg(56.8, 12.8, 5.4), W, 0, 36, 0);         // ふたの リボン
    for (const s of [-1, 1]) k.add(sph(1, 14, 10), W, s * 7.8, 47.4, 0, [0, 0, s * .42], [7.6, 4.6, 4]);   // ちょうむすび
    k.add(sph(2.9, 12, 8), W, 0, 44.8, 0);
    return { g:k.mesh(.8), r:.44 };
  },
  /* おはなみ：かびんに いけた さくらの えだ */
  sakura(){
    const k = makeKit(), BR = '#8B5A3C';
    k.add(cyl(10, 7, 28, 20), '#7EC4E8', 0, 14, 0);
    k.add(new T.TorusGeometry(10, 1.1, 8, 20), '#7EC4E8', 0, 28, 0, [Math.PI / 2, 0, 0]);
    const tips = [[-26, 70, 6], [28, 68, -4], [2, 74, -2], [-8, 62, 20], [10, 60, -20]], mids = [[-12, 48, 3], [12, 46, -2], [2, 50, -1], [-5, 46, 9], [6, 45, -9]];
    tips.forEach((t, i) => rod(k, [[0, 24, 0], mids[i], t], 1.3, BR, 12, 6));
    const flowers = [[-26, 70, 6], [-16, 62, 5], [28, 68, -4], [16, 58, -3], [2, 74, -2], [-6, 52, 2], [10, 46, 0], [-8, 62, 20], [-4, 50, 12], [10, 60, -20], [6, 49, -11], [-20, 52, -6], [20, 50, 8]];
    flowers.forEach(([x, y, z], i) => {
      const rad = Math.hypot(x, z), ry = rad < 5 ? i * 1.9 : Math.atan2(x, z), rx = rad < 5 ? -1.2 : -.45;
      k.group(x, y, z, [rx, ry, i * .7], 1, () => {
        for (let j = 0; j < 5; j++){ const a = j * Math.PI * 2 / 5 + Math.PI / 2; k.add(sph(3.3, 8, 6), '#F9C6D3', Math.cos(a) * 3.5, Math.sin(a) * 3.5, 0, null, [1, 1, .5]); }
        k.add(sph(1.9, 8, 6), '#E8869E', 0, 0, .9, null, [1, 1, .8]);
      });
    });
    return { g:k.mesh(.85), r:.34 };
  },
  /* こどもの日：こいのぼり（さお・金の 玉・3びき）。こいは 風で ゆれる */
  kodomo(){
    const g = new T.Group(), k = makeKit(), PX0 = -30;
    k.add(cyl(1.7, 1.9, 92, 10), '#8B5A3C', PX0, 46, 0);
    k.add(sph(4, 14, 10), '#F5C843', PX0, 93, 0);
    k.add(cyl(5, 6.6, 3, 14), '#8B5A3C', PX0, 1.5, 0);
    g.add(k.mesh(.85));
    const fish = [[76, 50, '#2E2A33'], [52, 44, '#E8505A'], [28, 36, '#5B8FD9']].map(([y, len, c]) => {
      const f = makeKit();
      const pts = [[5.4, 0], [7.4, 2.5], [8, len * .32], [6.8, len * .7], [4.4, len], [6.9, len + 8]].map(([r, x]) => new T.Vector2(r, x));
      f.group(0, 0, 0, null, [1, 1, .62], () => {
        f.add(new T.LatheGeometry(pts, 18), c, 0, 0, 0, [0, 0, -Math.PI / 2]);                    // からだ（x の むきに のびる ふきながし）
        f.add(new T.TorusGeometry(5.4, .9, 6, 18), '#FFFFFF', 0, 0, 0, [0, Math.PI / 2, 0]);        // 口の わ
      });
      for (const s of [-1, 1]){ f.add(sph(2.7, 10, 8), '#FFFFFF', 8, 1.6, s * 4.9, null, [1, 1, .35]); f.add(sph(1.3, 8, 6), '#2E2A33', 8.3, 1.6, s * 5.6, null, [1, 1, .4]); }   // 目
      const m = f.mesh(.85, { side:T.DoubleSide }); m.position.set(PX0 + 2, y, 0); g.add(m);
      return m;
    });
    return { g, r:.45, tick(now){ fish.forEach((m, i) => { m.rotation.y = Math.sin(now * 1.5 + i * 1.3) * .15; m.rotation.z = Math.sin(now * 1.1 + i * .9) * .05 - .05; }); } };
  },
  /* たなばた：ささと たんざく。ぜんたいが ゆっくり ゆれる */
  tanabata(){
    const k = makeKit(), G = '#7CC26A';
    const sx = y => -6 * (y / 92) ** 1.6;   // くきの x（上へ いくほど 左へ しなる）
    rod(k, [1.7, 30, 62, 92].map(y => [sx(y), y, 0]), 1.7, '#5C8A3A', 16, 7);   // 下の はしの まるが ゆかに のる（0 からだと ゆかの 下に 出る）
    const leaf = (a, b) => { const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], len = v3(b).sub(v3(a)).length(); k.add(sph(1, 10, 6), G, mid[0], mid[1], mid[2], aim(a, b, XA), [len / 2, 2.1, 2.1]); };
    const cols = ['#F0728E', '#F5C843', '#7EC4E8', '#B8A6EC', '#7CC26A', '#F0A04B'];
    [[22, 26, 6], [52, 22, -5], [18, 48, -7], [58, 46, 7], [26, 70, 3], [56, 70, -4]].forEach(([x, y, z], i) => {
      const X = x - 40, Y = 98 - y, s = X < 0 ? -1 : 1;
      leaf([sx(Y - 2), Y - 2, 0], [X, Y, z]);
      k.add(boxg(6, 14, .7), cols[i], X - s * 1, Y - 9.5, z, [0, i * .9 - 1.6, 0]);   // たんざく
      k.add(cyl(.3, .3, 3, 5), '#B9A79A', X - s * 1, Y - 1.5, z);
    });
    [[5, 84, 12], [-9, 60, -14], [7, 40, 13], [-5, 30, -12], [-11, 87, -7], [3, 91, 3]].forEach(([x, y, z]) => leaf([sx(y - 3), y - 3, 0], [x + sx(y), y, z]));
    const m = k.mesh(.85);
    return { g:m, r:.3, tick(now){ m.rotation.z = Math.sin(now * .9) * .02; m.rotation.x = Math.sin(now * .7 + 1) * .012; } };
  },
  /* なつやすみ：すいか（くし形。かわを 下に、赤い 面が 手前と うしろ） */
  summer(){
    const k = makeKit(), R = 32, h = .5;
    // かわ：球の くし形（軸は x・下むき）。たての しま
    k.add(new T.SphereGeometry(R, 22, 22, -h, h * 2, 0, Math.PI), (v, o) => mixC(o, '#3E8A45', '#2C6A36', smooth(.2, .8, Math.abs(Math.sin(Math.atan2(v.z, -v.x) * 9 + Math.sin(v.y * .55) * .5)))), 0, R, 0, [0, 0, Math.PI / 2]);
    // 赤い 面（手前・うしろ）：かわの 緑 → うすい 色 → 赤、たね
    const ring = (ro, ri) => { const s = new T.Shape(); s.moveTo(-ro, 0); s.absarc(0, 0, ro, Math.PI, Math.PI * 2, false); if (ri > 0){ s.lineTo(ri, 0); s.absarc(0, 0, ri, Math.PI * 2, Math.PI, true); } s.closePath(); return new T.ShapeGeometry(s, 18); };
    for (const s of [1, -1]){
      const za = new T.Vector3(0, Math.sin(h), s * Math.cos(h)), ya = new T.Vector3(0, Math.cos(h), -s * Math.sin(h)), xa = new T.Vector3().crossVectors(ya, za);
      const qf = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(xa, ya, za));
      k.group(0, R, 0, qf, 1, () => {
        k.add(ring(R, R - 1.4), '#3E8A45'); k.add(ring(R - 1.4, R - 3.2), '#F2EFC9'); k.add(ring(R - 3.2, 0), '#E8505A');
        [[-14, 8], [0, 12], [14, 8]].forEach(([x, t]) => k.add(sph(1, 8, 6), '#2E2A33', x, -t, .2, null, [1.6, 2.6, .8]));
      });
    }
    return { g:k.mesh(.75), r:.4 };
  },
  /* おつきみ：すすきと おだんご */
  tsukimi(){
    const k = makeKit(), ST = '#B9A06A', PL = '#E7D9B0', vx = -13;
    k.add(cyl(5.2, 6.4, 14, 16), '#C9A97A', vx, 7, 0);
    const stalks = [[[vx, 12, 0], [vx - 1.5, 30, 0], [vx - 3, 48, 0]], [[vx, 12, 0], [vx - 5, 45, 3], [vx - 17, 66, 5]], [[vx + 1, 12, 0], [vx + 7, 45, -3], [vx + 25, 62, -4]], [[vx, 12, 1], [vx + 1, 44, 8], [vx + 5, 60, 18]], [[vx, 12, -1], [vx - 3, 42, -8], [vx - 3, 58, -16]]];
    const plumes = [[[vx - 3, 48, 0], [vx + 1, 64, 0]], [[vx - 17, 66, 5], [vx - 15, 52, 6]], [[vx + 25, 62, -4], [vx + 37, 61, -5]], [[vx + 5, 60, 18], [vx + 8, 47, 23]], [[vx - 3, 58, -16], [vx - 2, 45, -21]]];
    stalks.forEach(p => rod(k, p, 1.1, ST, 12, 5));
    plumes.forEach(([a, b]) => { const len = v3(b).sub(v3(a)).length(); k.add(sph(1, 10, 8), PL, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, aim(a, b), [2.9, len / 2 + 1.5, 2.9]); });
    const dx = 19;
    k.add(frustumGeo(22, 22, 30, 30, 8), '#C9A97A', dx, 0, 0);
    [[-6.4, 3.7], [6.4, 3.7], [0, -7.4]].forEach(([x, z]) => k.add(sph(6, 14, 10), '#FFFFFF', dx + x, 13.6, z));
    k.add(sph(6, 14, 10), '#FFFFFF', dx, 23, 0);
    return { g:k.mesh(.85), r:.44 };
  },
  /* もみじがり：おちばの 山と やきいも（ゆげ） */
  momiji(){
    const g = new T.Group(), k = makeKit(), A = 32, B = 22, C = 26;
    k.add(new T.SphereGeometry(1, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), '#E7A05A', 0, 0, 0, null, [A, B, C]);
    const leaves = [[20, 56, '#E8505A', -20], [34, 50, '#F5C843', 10], [48, 52, '#D9772E', -8], [60, 58, '#E8505A', 24], [28, 62, '#F0A04B', 0], [52, 63, '#F5C843', -30]];
    const edge = x => C * Math.sqrt(Math.max(0, 1 - (x / A) ** 2));   // 山の すその z（x の ところで）
    const FLAT = -Math.PI / 2 + .16, GY = 2.4;                        // ゆかの はっぱ：ほぼ ねかせて 山の ほうを 少し 上げる。高さは ラグ（.014マス）の 上
    /* はっぱ 1まい：山の 面に はる（x・y は 山の まんなかの 下から）。すその ものは ゆかに ねかせる
     * （山の 面に 立てると ゆかの 下へ はみ出す。2D の 絵でも すその 2まいは 山から 手前へ はみ出して いる） */
    const leafAt = (x, y, c, deg, back) => {
      const r = deg * Math.PI / 180;
      if (y < 7){ k.add(leafGeo(.42), c, x, GY, back ? -edge(x) - 1.5 : edge(x) + 3, [FLAT, back ? Math.PI : 0, back ? r : -r]); return; }
      const o = onEll(A, B, C, x, y, .5, back); k.add(leafGeo(.42), c, o.x, o.y, o.z, [o.rx, o.ry, back ? r : -r]);
    };
    leaves.forEach(([x, y, c, r], i) => {
      leafAt(x - 40, 66 - y, c, r, false);
      leafAt(40 - x + (i % 2 ? 3 : -3), 66 - y + (i % 3) * 2 - 1, leaves[(i + 2) % 6][2], r, true);   // うしろがわにも
    });
    { const o = onEll(A, B, C, -2, 21.4, .5); k.add(leafGeo(.4), '#F5C843', o.x, o.y, o.z, [o.rx, o.ry, 2.2]); }   // てっぺん
    k.add(leafGeo(.4), '#F0A04B', -A - 2.5, GY, 5, [FLAT, -Math.PI / 2, .5]); k.add(leafGeo(.4), '#D9772E', A + 3, GY, -4, [FLAT, Math.PI / 2, -.4]);   // 山の わきの ゆかに 1まいずつ
    k.group(6, 27.5, 3, [0, .25, .24], 1, () => {   // やきいも
      k.add(sph(1, 18, 12), '#9B5C9E', 0, 0, 0, null, [15.5, 6.8, 6.8]);
      k.add(sph(1, 14, 10), '#F7D774', 12.6, .2, 0, null, [3.4, 5, 5]);   // 切り口（先を つつむ）
    });
    g.add(k.mesh(.85));
    const st = makeKit();   // ゆげ（うすく すける）
    rod(st, [[4, 40, 3], [1.5, 45.5, 3], [4, 51, 3]], 1, '#BDB5C8', 10, 5); rod(st, [[12, 42, 3], [9.5, 47.5, 3], [12, 53, 3]], 1, '#BDB5C8', 10, 5);
    g.add(st.mesh(1, { transparent:true, opacity:.7, depthWrite:false }, false));
    return { g, r:.46 };
  },
  /* としこし：こたつと みかん */
  toshikoshi(){
    const k = makeKit(), hw = y => 34 - 6 * y / 26, hd = y => 28 - 5 * y / 26;
    k.add(frustumGeo(56, 46, 68, 56, 26), '#E8505A');
    for (const y of [6, 16]){   // ふとんの ぬいめ（点線）
      for (let x = -hw(y) + 5; x < hw(y) - 3; x += 8) for (const s of [-1, 1]) k.add(boxg(4, 1.3, .7), '#F7C1C6', x + 2, y, s * (hd(y) + .12));
      for (let z = -hd(y) + 5; z < hd(y) - 3; z += 8) for (const s of [-1, 1]) k.add(boxg(.7, 1.3, 4), '#F7C1C6', s * (hw(y) + .12), y, z + 2);
    }
    k.add(boxg(72, 7, 60), '#C9A97A', 0, 28.5, 0);                       // 天板
    k.add(cyl(11.5, 14, 7, 20), '#E6D2AE', 0, 35.5, 0);                // かご（下が ひろい）
    [[-7, 42.4, 2.5], [7, 42.4, 2.5], [0, 42.4, -8.5], [0, 50.6, -1]].forEach(([x, y, z]) => {
      k.add(sph(6, 16, 12), '#F5A031', x, y, z, null, [1, .9, 1]);
      k.add(cyl(.9, 1.1, 1.3, 6), '#3E7A30', x + .4, y + 5.6, z);
    });
    return { g:k.mesh(.85), r:.5 };
  },
  /* せつぶん：ますに 入った 豆と おにの おめん */
  setsubun(){
    const k = makeKit(), mx = -14, W = '#D9B886', RIM = '#8B6A3E', BE = '#EED19A';
    k.add(frustumGeo(40, 36, 34, 30, 26), W, mx, 0, 0);
    for (const s of [-1, 1]){ k.add(boxg(41.4, 2, 2), RIM, mx, 25.6, s * 17.6); k.add(boxg(2, 2, 37.2), RIM, mx + s * 19.7, 25.6, 0); }
    const jit = i => Math.sin(i * 12.9898) * 43758.5453 % 1;   // ばらつき（いつも 同じ）
    let n = 0;
    [[4, 27.4, 8.2], [3, 31.8, 8], [2, 35.8, 7.4]].forEach(([c, y, sp]) => {
      for (let i = 0; i < c; i++) for (let j = 0; j < c; j++){ n++; k.add(sph(3.6, 9, 7), BE, mx + (i - (c - 1) / 2) * sp + jit(n) * 1.2, y + jit(n + 50) * .8, (j - (c - 1) / 2) * sp + jit(n + 99) * 1.2, null, [1, .86, 1]); }
    });
    k.group(23, 18.2, 7, [-.22, -.18, -.17], 1, () => {   // おめん（すこし うしろへ たおして 立てかける）
      const A = 16, B = 18, C = 5.5;
      k.add(sph(1, 26, 16), '#E8505A', 0, 0, 0, null, [A, B, C]);
      for (const s of [-1, 1]){
        k.add(new T.ConeGeometry(3.5, 11.5, 12), '#F5C843', s * 9, 19, 0, [0, 0, -s * .3]);                                   // つの
        lineOn(k, A, B, C, quad([s * 10, 4], [s * 6, 8], [s * 2, 4], 6), 1.15, '#2E2A33', .5);                                // 目（にっこり）
        rod(k, [[s * 14, 12, -1], [s * 16.6, 19.5, -1.5], [s * 12.4, 26, -1]], 1.5, '#5A3A24', 10, 6);                         // かみ
        { const o = onEll(A, B, C, s * 3.6, -9.2, .9); k.add(new T.ConeGeometry(1.3, 3.2, 8), '#FFFFFF', o.x, o.y - 1.2, o.z, [Math.PI, 0, 0]); }   // きば
      }
      lineOn(k, A, B, C, quad([-7, -7], [0, -12], [7, -7], 8), 1.1, '#2E2A33', .5);                                           // 口
    });
    return { g:k.mesh(.85), r:.46 };
  },
  /* ひなまつり：だいの 上の おだいりさまと おひなさま */
  hina(){
    const k = makeKit(), INK = '#2E2A33', SKIN = '#FBF3EA', GOLD = '#F5C843';
    k.add(frustumGeo(68, 38, 76, 44, 14), '#E8505A');
    k.add(boxg(69.8, 1.6, 39.8), GOLD, 0, 12.2, 0);
    const doll = (x, robe, fold, girl) => {
      const rr = y => 14 - 6 * (y - 14) / 26;   // きものの 半径（高さ y で）
      k.add(cyl(8, 14, 26, 20), robe, x, 27, 0);
      k.add(sph(1, 16, 8), robe, x, 40, 0, null, [8, 2.4, 8]);
      for (const s of [-1, 1]){   // えり（V の 字）
        const pts = [[s * 6, 39.6], [s * 3, 27], [0, 14.6]].map(([dx, y]) => { const r = rr(y) + .3; return [x + dx, y, Math.sqrt(Math.max(0, r * r - dx * dx))]; });
        rod(k, pts, .8, fold, 10, 5);
      }
      if (girl) k.add(cyl(11.3, 12, 3, 20, true), GOLD, x, 26, 0);   // おび
      const hy = 49;
      k.add(sph(9, 20, 14), SKIN, x, hy, 0);
      k.add(new T.SphereGeometry(9.5, 20, 10, 0, Math.PI * 2, 0, girl ? 1.72 : 1.5), INK, x, hy, 0, [-.55, 0, 0]);   // かみ（うしろへ かたむけた ぼうし形）
      if (girl){ k.add(sph(1, 12, 10), INK, x, hy - 8, -7.4, null, [6.6, 11, 2.8]); k.add(new T.ConeGeometry(4.6, 6.4, 6), GOLD, x, hy + 11.2, -.6); }
      else k.add(cyl(2.5, 3, 9, 10), INK, x, hy + 12.4, -1.4);
      { const pts = quad([-2.9, -3.3], [0, -5.6], [2.9, -3.3], 6).map(([dx, dy]) => { const o = onEll(9, 9, 9, dx, dy, .25); return [x + o.x, hy + o.y, o.z]; }); rod(k, pts, .55, '#3A2A33', 10, 5); }   // 口
      for (const s of [-1, 1]){
        const o = onEll(9, 9, 9, s * 4.4, -2.6, .05); k.add(sph(1, 8, 6), '#FF9DB2', x + o.x, hy + o.y, o.z, [o.rx, o.ry, 0], [2, 2, .5]);       // ほっぺ
        const e2 = onEll(9, 9, 9, s * 3.1, .2, .1); k.add(sph(1, 8, 6), '#3A2A33', x + e2.x, hy + e2.y, e2.z, [e2.rx, e2.ry, 0], [.9, .9, .45]);  // 目
      }
    };
    doll(-16, '#2E3A6E', '#5B6FB0', false); doll(16, '#E8505A', '#F7C1C6', true);
    return { g:k.mesh(.85), r:.5 };
  }
};

/* つるす もの：id → { g（上の はしが つるす 点。長さは px）, tick(now) } */
const HANG = {
  /* つゆ：てるてるぼうず */
  tsuyu(){
    const k = makeKit(), hy = -24;
    k.add(cyl(.5, .5, 14, 5), '#9AA3B5', 0, -7, 0);
    k.add(sph(11, 20, 14), '#FFFFFF', 0, hy, 0);
    const pts = [[0, -52], [15.5, -52.6], [15.2, -51], [12.4, -44], [9, -37], [6.4, -32.5], [4.5, -31]].map(([r, y]) => new T.Vector2(r, y));
    k.add(new T.LatheGeometry(pts, 20), '#FFFFFF');
    k.add(new T.TorusGeometry(7.6, 1.3, 8, 18), '#F0728E', 0, -34.2, 0, [Math.PI / 2, 0, 0]);
    for (const s of [-1, 1]){ const o = onEll(11, 11, 11, s * 4, 1, .1); k.add(sph(1, 8, 6), '#3A3147', o.x, hy + o.y, o.z, [o.rx, o.ry, 0], [1.4, 1.4, .6]); }
    { const p = quad([-3, -3], [0, -5.4], [3, -3], 6).map(([x, y]) => { const o = onEll(11, 11, 11, x, y, .3); return [o.x, hy + o.y, o.z]; }); rod(k, p, .7, '#3A3147', 10, 5); }
    const m = k.mesh(.9, { side:T.DoubleSide }, false);
    return { g:m, tick(now){ m.rotation.z = Math.sin(now * 1.7) * .09; m.rotation.x = Math.sin(now * 1.1 + .8) * .04; } };
  },
  /* なつやすみ：ふうりん（ガラス・ひも・たんざく） */
  summer(){
    const g = new T.Group(), k = makeKit(), gl = makeKit(), tz = makeKit();
    k.add(cyl(.45, .45, 14, 5), '#9AA3B5', 0, -7, 0);
    k.add(new T.TorusGeometry(12, .7, 6, 24), '#6FA8C2', 0, -26, 0, [Math.PI / 2, 0, 0]);
    k.add(cyl(.3, .3, 12, 5), '#9AA3B5', 0, -27, 0);
    k.add(sph(1.6, 10, 8), '#C9A44C', 0, -29, 0);                                   // ぜつ（玉）
    [-.9, 0, .9].forEach((a, i) => { const o = onEll(12, 12, 12, Math.sin(a) * 8, 4.5 + (i === 1 ? 1.4 : 0), .15); k.add(sph(1, 8, 6), '#F0728E', o.x, -26 + o.y, o.z, [o.rx, o.ry, 0], [2, 1.5, .5]); });   // ガラスの もよう
    g.add(k.mesh(.8, null, false));
    gl.add(new T.SphereGeometry(12, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), '#CDEEF7', 0, -26, 0);
    g.add(gl.mesh(.25, { transparent:true, opacity:.72, side:T.DoubleSide, depthWrite:false }, false));
    tz.add(cyl(.3, .3, 4, 5), '#9AA3B5', 0, -2, 0);
    tz.add(boxg(10, 20, .5), '#FFF3C9', 0, -14, 0); tz.add(boxg(10.6, 1, .6), '#C9A44C', 0, -4.2, 0); tz.add(boxg(10.6, 1, .6), '#C9A44C', 0, -23.8, 0);
    const strip = tz.mesh(.9, { side:T.DoubleSide }, false); strip.position.y = -32; g.add(strip);
    return { g, tick(now){ g.rotation.z = Math.sin(now * 2.1) * .07; strip.rotation.z = Math.sin(now * 2.1 - .9) * .22; strip.rotation.y = Math.sin(now * .8) * .5; } };
  }
};
export const DECOR3D = { item:Object.keys(SOLID).concat('christmas'), hang:Object.keys(HANG) };   // ためし用：立体の ある id

export function makeSeason(scene, aniso, onDirty){
  const S = { solid:0, item:null, board:null, hang:null, strings:[], u:0, v:0, n:6, key:'', tick:null, hangTick:null, kind:'' };
  const root = new T.Group(); scene.add(root);
  function clear(){
    for (const g of S.strings) disposeTree(g);
    S.strings = [];
    disposeTree(S.item); S.item = null; S.board = null;
    disposeTree(S.hang); S.hang = null;
    S.solid = 0; S.tick = null; S.hangTick = null; S.kind = '';
  }
  /* クリスマスツリー（立体）。みきと 葉・かざりの 玉・星の 3つに まとめて 描く（長さは マス） */
  function tree(){
    const g = new T.Group(), k = makeKit(), balls = makeKit();
    k.add(new T.CylinderGeometry(.08, .1, .24, 12), '#8B5A3C', 0, .12, 0);
    [[.5, .62, .2], [.4, .56, .56], [.29, .5, .9]].forEach(([r, h, y], i) => k.add(new T.ConeGeometry(r, h, 24), i % 2 ? '#347A3C' : '#3E8A45', 0, y + h / 2, 0));
    g.add(k.mesh(.9));
    const star = mesh(g, new T.ExtrudeGeometry(starShape(.12), { depth:.03, bevelEnabled:false }), std('#F5C843', .5, { emissive:'#F5C843', emissiveIntensity:.25 }), 0, 1.47, -.015, false);
    star.name = 'star';
    const cols = ['#E8505A', '#F5C843', '#7EC4E8', '#FFFFFF'];
    [[.3, .42, .5], [-.34, .5, 2.2], [.1, .5, 3.9], [.27, .8, 1.3], [-.24, .82, 3.2], [.02, .86, 5.2], [.16, 1.12, 2.6], [-.15, 1.14, .4]].forEach(([r0, y, a], i) => {
      const r = Math.abs(r0) + .02; balls.add(new T.SphereGeometry(.052, 12, 8), cols[i % 4], Math.cos(a) * r, y, Math.sin(a) * r);
    });
    g.add(balls.mesh(.45, null, false));
    return g;
  }
  /* 置きものの むき：いちばん 近い かべを せに して、かべと そろえる（2D の 置き場所は かべぎわ＝js_app.js の Room.decoSpot。板は カメラの ほう＝update） */
  function face(){
    if (!S.item || S.board) return;
    const d = [S.v, S.u, S.n - S.v, S.n - S.u];
    S.item.rotation.y = [0, Math.PI / 2, Math.PI, -Math.PI / 2][d.indexOf(Math.min(d[0], d[1], d[2], d[3]))];
  }
  /* season：{ id, garland:[形, 色…]|null, item:SVG|null, hang:SVG|null }。walls は room.js の かべ（入れものの x＝かべに そって） */
  S.set = (season, walls, n, WALL) => {
    clear();
    S.n = n;
    if (!season) return;
    if (season.garland && season.garland[0]){
      const [shape, cols] = season.garland, geo = ornamentGeo(shape);
      if (geo) walls.forEach(w => {
        const g = new T.Group(); g.position.z = .02; w.g.add(g); S.strings.push(g);
        const x0 = n * .05, x1 = n * .95, top = WALL - .1, sag = .1 + n * .03;
        const curve = new T.QuadraticBezierCurve3(new T.Vector3(x0, top, .02), new T.Vector3((x0 + x1) / 2, top - sag * 2, .02), new T.Vector3(x1, top, .02));
        const str = mesh(g, new T.TubeGeometry(curve, 24, .008, 5), std('#B9A79A', .9), 0, 0, 0, false); str.receiveShadow = false;
        const mats = cols.map(c => std(c, .8, { side:T.DoubleSide }));
        for (let i = 1; i < 11; i++){
          const p = curve.getPoint(i / 11), m = mesh(g, geo, mats[i % mats.length], p.x, p.y, shape === 'ball' ? .06 : .03, false); m.receiveShadow = false;
          if (shape === 'flower'){ const c = mesh(g, new T.CircleGeometry(.032, 12), std('#F5C04A', .8), p.x, p.y - .09, .034, false); c.receiveShadow = false; }
        }
        g.traverse(o => { o.castShadow = false; });
      });
    }
    if (season.item){
      const g = S.item = new T.Group(); root.add(g);
      let made = null;
      if (season.id === 'christmas'){ g.add(tree()); S.solid = .5; S.kind = 'solid'; }
      else {
        if (Object.prototype.hasOwnProperty.call(SOLID, season.id)){ try { made = SOLID[season.id](); } catch (e){ made = null; } }
        if (made){
          const h = new T.Group(); h.scale.setScalar(PX); h.add(made.g); g.add(h);
          S.solid = made.r || .42; S.tick = made.tick || null; S.kind = 'solid';
        } else {
          // 立体の ない かざり：2D の 絵を 立てた 板（はば 1.05 くらい＝2D の .74cw）。下の よはくは 少し うめる
          const f = fixSvg(season.item), h = f ? 1.05 * f[2] / f[1] * 1.08 : 1.2;
          const b = S.board = svgBoard(season.item, h, aniso, onDirty);
          if (b){ b.position.y = h / 2 - h * .04; g.add(b); }
          const sh = mesh(g, new T.CircleGeometry(.42, 24), new T.MeshBasicMaterial({ color:'#3A283C', transparent:true, opacity:.16, depthWrite:false }), 0, .012, 0, false);
          sh.rotation.x = -Math.PI / 2; sh.receiveShadow = false;
          S.solid = .42; S.kind = 'board';
        }
      }
      g.position.set(S.u, 0, S.v); face();
    }
    if (season.hang && walls[0]){
      // まどの よこ（奥の かどの ほうへ 1.2マス）。上の はしを 軸に ゆれる
      const g = S.hang = new T.Group(); walls[0].g.add(g);
      let made = null;
      if (Object.prototype.hasOwnProperty.call(HANG, season.id)){ try { made = HANG[season.id](); } catch (e){ made = null; } }
      if (made){
        const out = .2;   // かべから はなす（ふうりんの ガラスが かべに めりこまない）
        g.position.set(walls[0].at(n / 2 - 1.25), WALL - .46 - (S.strings.length ? .16 : 0), out);   // ガーランドが ある ときは その かざりの 下から
        const h = new T.Group(); h.scale.setScalar(HANG_PX[season.id] || .42 / 80); h.add(made.g); g.add(h);
        const peg = mesh(g, new T.CylinderGeometry(.012, .012, out, 6), std('#B9A79A', .9), 0, 0, -out / 2, false); peg.rotation.x = Math.PI / 2; peg.receiveShadow = false; peg.name = 'peg';
        S.hangTick = made.tick || null;
      } else {
        const f = fixSvg(season.hang), h = f ? .42 * f[2] / f[1] : .63, b = svgBoard(season.hang, h, aniso, onDirty);
        g.position.set(walls[0].at(n / 2 - 1.25), WALL - .46, .06);
        if (b){ b.position.y = -h / 2; g.add(b); S.hangTick = now => { g.rotation.z = Math.sin(now * 2.1) * .1; }; }
      }
    }
    onDirty();
  };
  S.place = (u, v) => { S.u = u; S.v = v; if (S.item){ S.item.position.set(u, 0, v); face(); } };
  /* こまごと：板は カメラの ほうを むく・ゆれる ものは ゆらす。ゆれは「うごいた」に 入れない（とまって いても 2こまに 1回は 描く） */
  S.update = (dt, now, cam, calm) => {
    if (S.board && S.item){
      const a = Math.atan2(cam.position.x - S.item.position.x, cam.position.z - S.item.position.z);
      if (Math.abs(a - S.item.rotation.y) > .002){ S.item.rotation.y = a; }
    }
    if (!calm){ if (S.tick) S.tick(now); if (S.hangTick) S.hangTick(now); }
    return false;
  };
  S.dispose = () => { clear(); scene.remove(root); };
  return S;
}
