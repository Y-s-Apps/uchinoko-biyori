/* 3D の おへや：小さな 道具（docs/ROOM3D_DESIGN.md） */
import * as T from 'three';

export const RAD = Math.PI / 180;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const clamp01 = v => Math.min(1, Math.max(0, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = k => k * k * (3 - 2 * k);
/* a − b を −π〜π に */
export const angDiff = (a, b) => { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
/* こまの 長さに よらない 近づき方（rate が 大きい ほど はやい） */
export const ease = (dt, rate) => 1 - Math.exp(-dt * rate);

/* 絵の もと：キャンバスに かいて はる。wu・hu は 絵の 1まいぶんの 大きさ（マス）。px は 1マスの 画素 */
export function canvasTex(wu, hu, draw, aniso = 1, px = 128){
  const c = document.createElement('canvas'); c.width = Math.max(2, Math.round(wu * px)); c.height = Math.max(2, Math.round(hu * px));
  const g = c.getContext('2d'); g.scale(px, px); draw(g, wu, hu);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = aniso;
  t.userData.size = [wu, hu];
  return t;
}
/* SVG の 文字列 → 画像（読めたら cb(img)。読めなければ なにも しない）。SVG は 外の ものを 読まない 絵だけ */
export function svgImage(svg, cb){
  if (!svg) return null;
  const img = new Image();
  img.onload = () => { try { cb(img); } catch (e){} };
  img.onerror = () => {};
  img.decoding = 'async';
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  return img;
}
/* viewBox つきの <svg …> に する（中身だけ・viewBox だけの 文字列でも） */
export function svgDoc(inner, vb, w, h){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${inner}</svg>`;
}
export const std = (color, rough = .9, extra) => new T.MeshStandardMaterial(Object.assign({ color, roughness:rough }, extra));
export function mesh(parent, geo, mat, x = 0, y = 0, z = 0, cast = true){
  const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m;
}
export const box = (parent, mat, w, h, d, x, y, z, cast) => mesh(parent, new T.BoxGeometry(w, h, d), mat, x, y, z, cast);
/* 入れもの ごと 片づける（keep に 入っている 絵は のこす） */
export function disposeTree(o, keep){
  if (!o) return;
  o.traverse(m => {
    if (m.geometry) m.geometry.dispose();
    for (const k of Array.isArray(m.material) ? m.material : m.material ? [m.material] : []){
      if (k.map && !(keep && keep.has(k.map))) k.map.dispose();
      k.dispose();
    }
  });
  o.removeFromParent();
}
/* 色（#RRGGBB・rgba(…)）を キャンバスの 色の 文字列の まま つかう。まぜる ときは T.Color で */
export function mixHex(a, b, t){ const c = new T.Color(a).lerp(new T.Color(b), t); return '#' + c.getHexString(); }
