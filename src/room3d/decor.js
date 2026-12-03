/* 3D の おへや：季節の かざり（docs/ROOM3D_DESIGN.md 6章）。
 * - ガーランド：かべ 4まいの 上に、ひもと 10この かざり（2D の garland() と 同じ 形・色・ならび）。
 * - 置きもの：だんかい 1 は 2D の 絵（SVG）を 立てた 板に はる（いつも カメラの ほうを むく）。クリスマスツリーだけ 立体。
 * - つるす もの（ふうりん・てるてるぼうず）：まどの よこに 板で つるして ゆらす。 */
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

export function makeSeason(scene, aniso, onDirty){
  const S = { solid:0, item:null, board:null, hang:null, strings:[], u:0, v:0, key:'' };
  const root = new T.Group(); scene.add(root);
  function clear(){
    for (const g of S.strings) disposeTree(g);
    S.strings = [];
    disposeTree(S.item); S.item = null; S.board = null;
    disposeTree(S.hang); S.hang = null;
    S.solid = 0;
  }
  /* クリスマスツリー（いまの 季節の 置きもの＝立体） */
  function tree(){
    const g = new T.Group(), green = std('#3E8A45', .9), dark = std('#347A3C', .9);
    mesh(g, new T.CylinderGeometry(.08, .1, .24, 12), std('#8B5A3C', .9), 0, .12, 0);
    [[.5, .62, .2], [.4, .56, .56], [.29, .5, .9]].forEach(([r, h, y], i) => mesh(g, new T.ConeGeometry(r, h, 24), i % 2 ? dark : green, 0, y + h / 2, 0));
    const star = mesh(g, new T.ExtrudeGeometry(starShape(.12), { depth:.03, bevelEnabled:false }), std('#F5C843', .5, { emissive:'#F5C843', emissiveIntensity:.25 }), 0, 1.47, -.015, false);
    star.name = 'star';
    const cols = ['#E8505A', '#F5C843', '#7EC4E8', '#FFFFFF'];
    [[.3, .42, .5], [-.34, .5, 2.2], [.1, .5, 3.9], [.27, .8, 1.3], [-.24, .82, 3.2], [.02, .86, 5.2], [.16, 1.12, 2.6], [-.15, 1.14, .4]].forEach(([r0, y, a], i) => {
      const r = Math.abs(r0) + .02; mesh(g, new T.SphereGeometry(.052, 12, 8), std(cols[i % 4], .45), Math.cos(a) * r, y, Math.sin(a) * r, false);
    });
    return g;
  }
  /* season：{ id, garland:[形, 色…]|null, item:SVG|null, hang:SVG|null }。walls は room.js の かべ（入れものの x＝かべに そって） */
  S.set = (season, walls, n, WALL) => {
    clear();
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
      if (season.id === 'christmas'){ g.add(tree()); S.solid = .5; }
      else {
        // 2D の 絵を 立てた 板（はば 1.05 くらい＝2D の .74cw）。下の よはくは 少し うめる
        const f = fixSvg(season.item), h = f ? 1.05 * f[2] / f[1] * 1.08 : 1.2;
        const b = S.board = svgBoard(season.item, h, aniso, onDirty);
        if (b){ b.position.y = h / 2 - h * .04; g.add(b); }
        const sh = mesh(g, new T.CircleGeometry(.42, 24), new T.MeshBasicMaterial({ color:'#3A283C', transparent:true, opacity:.16, depthWrite:false }), 0, .012, 0, false);
        sh.rotation.x = -Math.PI / 2; sh.receiveShadow = false;
        S.solid = .42;
      }
      g.position.set(S.u, 0, S.v);
    }
    if (season.hang && walls[0]){
      // まどの よこ（奥の かどの ほうへ 1.2マス）。上の はしを 軸に ゆれる
      const f = fixSvg(season.hang), h = f ? .42 * f[2] / f[1] : .63, b = svgBoard(season.hang, h, aniso, onDirty);
      if (b){
        const g = S.hang = new T.Group(); g.position.set(walls[0].at(n / 2 - 1.25), WALL - .46, .06); walls[0].g.add(g);
        b.position.y = -h / 2; g.add(b);
      }
    }
    onDirty();
  };
  S.place = (u, v) => { S.u = u; S.v = v; if (S.item) S.item.position.set(u, 0, v); };
  /* こまごと：板は カメラの ほうを むく・つるした ものは ゆれる。うごいたら true */
  S.update = (dt, now, cam, calm) => {
    let moving = false;
    if (S.board && S.item){
      const a = Math.atan2(cam.position.x - S.item.position.x, cam.position.z - S.item.position.z);
      if (Math.abs(a - S.item.rotation.y) > .002){ S.item.rotation.y = a; }
    }
    if (S.hang && !calm){ S.hang.rotation.z = Math.sin(now * 2.1) * .1; moving = true; }
    return moving;
  };
  S.dispose = () => { clear(); scene.remove(root); };
  return S;
}
