/* 3D の おへや：うちのこ（作りなおした 3D）の 道具（見本 v3/kit3.js から うつした。docs/ROOM3D_DESIGN.md）
 *
 * - ぬり：v2 と 同じ（明るい 面と かげの 2だん・光の 合わせ）。
 * - 部品の 番号の 絵：R・G・B＝番号（1〜7）の 3つの ビット、A＝カメラからの 奥ゆき（0〜1）。
 *   からだと 足は ひとつづきの 形なので、つけねに 線は 出ない。足が からだの 手前に かさなる ところ（奥ゆきが とぶ ところ）にだけ 線を 出す。
 * - ふちどり：うらがえしの 外がわ（ほねで うごく 形にも 対応）。
 * - 形：きょりの 関数（SDF）を ますめで くぎって 面に する（surface nets）。からだ・足・足先を なめらかに つないだ 1つの 形に できる。 */
import * as T from 'three';
import { __v3 as V, PET_ID_LAYER } from './pet3d_v2.js';

const { TOON_PARS, SOFT_MAIN, INK_MAIN, INK_GLSL, INK, LINE_W, mixHex } = V;
export { PET_ID_LAYER };

/* ===== 線（部品の さかいめ＋奥ゆきの とび） =====
 * 4つの むき × 2つの 半径（外・内）で、むかいあう 2点を くらべる。
 * 番号：ちがえば インク（v2 と 同じ）。
 * 奥ゆき（PET_DEPTH_INK の ある ぬりだけ＝からだと 足）：1本の 線の 上の 4点（外・内・内・外）の あいだの 3つの 段差の うち、いちばん 小さい 段差
 * （＝面の かたむき）では 説明できない ほど 大きい 段差が ある ところ（＝手前の 足と おくの 足の さかいめ）。なだらかな 面では 0。
 * uZk より 大きい ところを インクに する。まんなかの 点は つかわない（ふちの 1画素は 手前と おくが まざる ので）。
 * 番号の 絵の なにも ない ところは、いちばん おく（A＝1）に しておく（main.js の drawPetIds）。
 * 奥ゆきは centroid で 出す：ふつうの 出し方だと、三角形が 画素の まんなかを おおっていない とき、面の 外へ のばした 値に なって 1画素だけ とび、
 * そこに 点の ような しみが 出る（きゅうな かたむきの 三角形ほど 大きく とぶ） */
const INK_PARS3 = `
uniform sampler2D tId;
uniform vec2 uInv;
uniform float uR;
uniform vec3 uTint;
uniform float uZk;
float petInk(){
	if ( uR <= 0. ) return 0.;
	vec2 uv = gl_FragCoord.xy * uInv;
	float n = 0., m = 0.;
	for ( int i = 0; i < 4; i ++ ){
		float a = float( i ) * .7853982 + .3927;
		vec2 d = vec2( cos( a ), sin( a ) ) * uInv * uR;
		vec4 p1 = texture2D( tId, uv + d ), p2 = texture2D( tId, uv - d );
		vec4 q1 = texture2D( tId, uv + d * .5 ), q2 = texture2D( tId, uv - d * .5 );
		vec3 p = abs( p1.rgb - p2.rgb ), q = abs( q1.rgb - q2.rgb );
		n += max( p.r, max( p.g, p.b ) ) + .5 * max( q.r, max( q.g, q.b ) );
		#ifdef PET_DEPTH_INK
		float s1 = abs( q2.a - p2.a ), s2 = abs( q1.a - q2.a ), s3 = abs( p1.a - q1.a ), sb = 1.2 * min( min( s1, s3 ), s2 * .5 );
		m = max( m, max( max( s1, s3 ) - sb, s2 - 2. * sb ) );
		#endif
	}
	float k = smoothstep( .8, 2.8, n );
	#ifdef PET_DEPTH_INK
	k = max( k, smoothstep( uZk, uZk * 2., m ) );
	#endif
	return k;
}
`;
function toonMat3(params, ink, line, depth){
  const m = new T.MeshToonMaterial(Object.assign({ toneMapped: false }, params));
  m.userData.line = !!line;
  if (depth) m.defines = Object.assign(m.defines || {}, { PET_DEPTH_INK: '' });
  m.onBeforeCompile = sh => {
    sh.uniforms.uGain = ink.uGain;
    sh.fragmentShader = sh.fragmentShader.replace('#include <lights_toon_pars_fragment>', TOON_PARS)
      .replace('#include <opaque_fragment>', SOFT_MAIN + (line ? INK_MAIN : '') + '#include <opaque_fragment>');
    if (line){
      Object.assign(sh.uniforms, { tId: ink.tId, uInv: ink.uInv, uR: ink.uR, uTint: ink.uTint, uZk: ink.uZk });
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>' + INK_PARS3);
    }
  };
  m.customProgramCacheKey = () => 'uchinoko3-toon' + (line ? '-ink' : '') + (depth ? '-z' : '');
  return m;
}

/* 部品の 番号と 奥ゆきを 描く マテリアル（見本の 側が、うちのこだけを べつの 絵に 描く ときに つかう。ほねで うごく 形も 同じ マテリアルで） */
let ID_MAT = null;
export function petIdMaterial(){
  return ID_MAT || (ID_MAT = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { uZ: { value: new T.Vector2(0, 1) } },
    vertexShader: `attribute float pid;
varying float vPid;
centroid varying float vZ;
#include <common>
#include <skinning_pars_vertex>
void main(){
	vPid = pid;
	#include <skinbase_vertex>
	#include <begin_vertex>
	#include <skinning_vertex>
	vec4 mv = modelViewMatrix * vec4( transformed, 1.0 );
	vZ = - mv.z;
	gl_Position = projectionMatrix * mv;
}`,
    fragmentShader: `uniform vec2 uZ;
varying float vPid;
centroid varying float vZ;
void main(){ gl_FragColor = vec4( mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ), clamp( ( vZ - uZ.x ) * uZ.y, 0., 1. ) ); }` }));
}

/* 部品と マテリアル（1ぴきごと） */
export function makeKit3(detail = 1){
  const ink = { tId: { value: null }, uInv: { value: new T.Vector2(1, 1) }, uR: { value: 0 }, uTint: { value: new T.Color(1, 1, 1) }, uThick: { value: LINE_W },
    uGain: { value: new T.Color(1, 1, 1) }, uZk: { value: .02 } };
  const flats = [], mats = new Map(), sphere = new T.SphereGeometry(1, 16, 12), tiny = new T.SphereGeometry(1, 10, 8);
  const kit = {
    ink, flats, sphere, tiny,
    seg: n => Math.max(8, Math.round(n * detail / 2) * 2),
    std(color, rough = .9, metal = 0, line = true){
      const k = color + '|' + line;
      if (!mats.has(k)) mats.set(k, toonMat3({ color }, ink, line));
      return mats.get(k);
    },
    plain(color){ return kit.std(color, .9, 0, false); },
    flat(color, opacity = 1){
      const k = 'flat|' + color + '|' + opacity;
      if (!mats.has(k)){ const m = new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity >= 1, toneMapped: false }); mats.set(k, m); flats.push({ mat: m, base: m.color.clone() }); }
      return mats.get(k);
    },
    paint: toonMat3({ vertexColors: true }, ink, true),
    cloth: toonMat3({ vertexColors: true, side: T.DoubleSide }, ink, true),
    skin: toonMat3({ vertexColors: true }, ink, true, true),      // からだと 足（奥ゆきの とびにも 線）
    add(parent, geo, mat, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx){
      const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz);
      m.castShadow = true; m.receiveShadow = false; parent.add(m); return m;
    },
    oval(parent, mat, x, y, z, rx, ry, rz){ return kit.add(parent, sphere, mat, x, y, z, rx, ry, rz); },
    dot(parent, mat, x, y, z, rx, ry, rz){ return kit.add(parent, tiny, mat, x, y, z, rx, ry, rz); },
    group(parent, x = 0, y = 0, z = 0, name){ const g = new T.Group(); g.position.set(x, y, z); if (name) g.name = name; parent.add(g); return g; },
  };
  return kit;
}

/* 外がわの ふちどり（うらがえしの 外がわ）。ほねで うごく 形（SkinnedMesh）は、ほねで うごいた あとの 法線で ふくらませる */
export function addOutlines3(root, ink){
  const mats = new Map();
  const patch = (m, n0) => {
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, { uThick: ink.uThick, uTint: ink.uTint, tId: ink.tId, uInv: ink.uInv, uR: ink.uR });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uThick;\nattribute float pid;\nvarying float vPid;' + (n0 ? '\nattribute vec3 normal0;' : ''))
        .replace('#include <project_vertex>', `vPid = pid;
vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );
#ifdef USE_SKINNING
	vec3 hullN = normalize( transformedNormal );
	#ifdef FLIP_SIDED
		hullN = - hullN;
	#endif
#else
	vec3 hullN = normalize( normalMatrix * ${n0 ? 'normal0' : 'normal'} );
#endif
mvPosition.xyz += hullN * uThick;
gl_Position = projectionMatrix * mvPosition;`);
      // 自分の 部品が いちばん 手前に ある ところには 描かない（番号は R・G・B だけで くらべる。A は 奥ゆき）
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uTint;\nuniform sampler2D tId;\nuniform vec2 uInv;\nuniform float uR;\nvarying float vPid;').replace('#include <color_fragment>',
        `if ( uR > 0. ){ vec3 dd = abs( texture2D( tId, gl_FragCoord.xy * uInv ).rgb - mod( floor( ( vPid + .5 ) / vec3( 1., 2., 4. ) ), 2. ) ); if ( max( dd.r, max( dd.g, dd.b ) ) < .3 ) discard; }
#if defined( USE_COLOR )\n{ vec3 c = pow( max( vColor.rgb, vec3( 0. ) ), vec3( 1. / 2.2 ) ); diffuseColor.rgb *= pow( mix( c, ${INK_GLSL}, .5 ), vec3( 2.2 ) ); }\n#endif\ndiffuseColor.rgb *= uTint;`);
    };
    m.customProgramCacheKey = () => n0 ? 'uchinoko3-hull-n0' : 'uchinoko3-hull';
    return m;
  };
  const matFor = (src, n0) => {
    const key = (src.vertexColors ? 'paint' : src.color.getHexString()) + (n0 ? '|n0' : '');
    if (!mats.has(key)) mats.set(key, patch(src.vertexColors
      ? new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide, toneMapped: false })
      : new T.MeshBasicMaterial({ color: mixHex('#' + src.color.getHexString(), INK, .5), side: T.BackSide, toneMapped: false }), n0));
    return mats.get(key);
  };
  const targets = [];
  root.traverse(o => {
    if (!o.isMesh || !o.material.isMeshToonMaterial) return;
    o.layers.enable(PET_ID_LAYER);
    if (o.material.userData.line) targets.push(o);
  });
  for (const o of targets){
    const mat = matFor(o.material, !!o.geometry.attributes.normal0);
    let h;
    if (o.isSkinnedMesh){ h = new T.SkinnedMesh(o.geometry, mat); h.bind(o.skeleton, o.bindMatrix); h.frustumCulled = false; }
    else h = new T.Mesh(o.geometry, mat);
    h.name = 'line'; h.castShadow = h.receiveShadow = false; h.raycast = () => {};
    o.add(h);
  }
}

/* 見え方に あわせて 線の 太さと 奥ゆきの はんいを 決める：tex＝番号の 絵、bufW・bufH＝その 大きさ（px）、pxPerUnit＝うちのこの 場所での 1 あたりの px、
 * zNear・zFar＝うちのこを つつむ 奥ゆき（カメラからの きょり）。zStep＝線に する 奥ゆきの とび（うちのこの 単位） */
export function setPetView(pet, tex, bufW, bufH, pxPerUnit, minPx = .9, zNear = 0, zFar = 1, zStep = .034){
  const k = pet.userData.ink; if (!k) return;
  const half = Math.max(LINE_W * pet.scale.x, minPx / Math.max(1e-6, pxPerUnit));
  k.uThick.value = half; k.uR.value = tex ? 1.25 * half * pxPerUnit : 0;
  k.tId.value = tex; k.uInv.value.set(1 / Math.max(1, bufW), 1 / Math.max(1, bufH));
  const range = Math.max(1e-3, zFar - zNear);
  petIdMaterial().uniforms.uZ.value.set(zNear, 1 / range);
  k.uZk.value = Math.max(3.6 / 255, zStep * pet.scale.x / range);   // 8ビットの きざみ（1/255）の 3.6こ より 小さくは しない（きざみの むらを 線に しない）
}

/* ===== 形：きょりの 関数（SDF） ===== */
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
// だ円体（きょりの 近似）
export function sdEll(x, y, z, rx, ry, rz){
  const ax = x / rx, ay = y / ry, az = z / rz, k0 = Math.sqrt(ax * ax + ay * ay + az * az);
  if (k0 < 1e-5) return -Math.min(rx, ry, rz);
  const bx = ax / rx, by = ay / ry, bz = az / rz;
  return k0 * (k0 - 1) / Math.sqrt(bx * bx + by * by + bz * bz);
}
// 両はしの 半径が ちがう まるい ぼう（a → b、半径 r1 → r2）
export function sdCone(px, py, pz, a, b, r1, r2){
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], l2 = bx * bx + by * by + bz * bz, rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1 / l2;
  const ax = px - a[0], ay = py - a[1], az = pz - a[2], y = ax * bx + ay * by + az * bz, z = y - l2;
  const qx = ax * l2 - bx * y, qy = ay * l2 - by * y, qz = az * l2 - bz * y, x2 = qx * qx + qy * qy + qz * qz, y2 = y * y * l2, z2 = z * z * l2;
  const k = Math.sign(rr) * rr * rr * x2;
  if (Math.sign(z) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2;
  if (Math.sign(y) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1;
  return (Math.sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}
// かたむき と 値（4つの 点。out＝[むき x, y, z, かたむきの 大きさ, まんなかの 値（4点の 平均）]）
export function sdGrad(f, x, y, z, h, out){
  const a = f(x + h, y - h, z - h), b = f(x - h, y - h, z + h), c = f(x - h, y + h, z - h), d = f(x + h, y + h, z + h);
  const gx = a - b - c + d, gy = -a - b + c + d, gz = -a + b - c + d, l = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1;
  out[0] = gx / l; out[1] = gy / l; out[2] = gz / l; out[3] = l / (4 * h); out[4] = (a + b + c + d) * .25;
  return out;
}

/* SDF → メッシュ（surface nets）。f(x, y, z) < 0 が 中。lo・hi＝はんい、cell＝ますの 大きさ。
 * あらい 点（B ますごと）で 面を さがし、見つけた ますから となりへ 面を たどる（面の ある ところだけ 計算する）。
 * 返す：{ pos: Float32Array, idx: Uint32Array, holes }（面は 外むき） */
export function meshSDF(f, lo, hi, cell, B = 4){
  const n = [0, 1, 2].map(a => Math.max(B, Math.ceil((hi[a] - lo[a]) / cell / B) * B));
  const px = n[0] + 1, py = n[1] + 1, sxy = px * py, pz = n[2] + 1;
  const val = new Float32Array(sxy * pz).fill(NaN);
  const at = (i, j, k) => { const q = i + j * px + k * sxy; let v = val[q]; if (v !== v) v = val[q] = f(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell); return v; };
  const cx = n[0], cy = n[1], cz = n[2], cxy = cx * cy, cellV = new Int32Array(cxy * cz).fill(-1);   // -1＝まだ、-2＝面なし、0〜＝点の 番号
  const stack = [], push = (i, j, k) => { if (i >= 0 && j >= 0 && k >= 0 && i < cx && j < cy && k < cz && cellV[i + j * cx + k * cxy] === -1) stack.push(i, j, k); };
  // たね：あらい 点の あいだで 符号が かわる 辺を こまかく たどって、面の ある ますを 見つける
  for (let k = 0; k <= cz; k += B) for (let j = 0; j <= cy; j += B) for (let i = 0; i <= cx; i += B){
    const v0 = at(i, j, k) < 0;
    if (i < cx && (at(i + B, j, k) < 0) !== v0) for (let q = i; q < i + B; q++) if ((at(q + 1, j, k) < 0) !== v0){ push(q, Math.min(j, cy - 1), Math.min(k, cz - 1)); break; }
    if (j < cy && (at(i, j + B, k) < 0) !== v0) for (let q = j; q < j + B; q++) if ((at(i, q + 1, k) < 0) !== v0){ push(Math.min(i, cx - 1), q, Math.min(k, cz - 1)); break; }
    if (k < cz && (at(i, j, k + B) < 0) !== v0) for (let q = k; q < k + B; q++) if ((at(i, j, q + 1) < 0) !== v0){ push(Math.min(i, cx - 1), Math.min(j, cy - 1), q); break; }
  }
  const pos = [], c = new Float64Array(8);
  const EDGE = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const FACE = [[0x55, -1, 0, 0], [0xAA, 1, 0, 0], [0x33, 0, -1, 0], [0xCC, 0, 1, 0], [0x0F, 0, 0, -1], [0xF0, 0, 0, 1]];   // 面ごとの かどの しるし・となりの むき
  while (stack.length){
    const k = stack.pop(), j = stack.pop(), i = stack.pop(), ci = i + j * cx + k * cxy;
    if (cellV[ci] !== -1) continue;
    let mask = 0;
    for (let q = 0; q < 8; q++){ const v = c[q] = at(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2)); if (v < 0) mask |= 1 << q; }
    if (mask === 0 || mask === 255){ cellV[ci] = -2; continue; }
    let sx = 0, sy = 0, sz = 0, cnt = 0;
    for (const [a, b] of EDGE){
      if ((mask >> a & 1) === (mask >> b & 1)) continue;
      const t = c[a] / (c[a] - c[b]);
      sx += (a & 1) + ((b & 1) - (a & 1)) * t; sy += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; cnt++;
    }
    cellV[ci] = pos.length / 3;
    pos.push(lo[0] + (i + sx / cnt) * cell, lo[1] + (j + sy / cnt) * cell, lo[2] + (k + sz / cnt) * cell);
    for (const [m, dx, dy, dz] of FACE){ const q = mask & m; if (q !== 0 && q !== m) push(i + dx, j + dy, k + dz); }
  }
  // 面：符号の かわる 辺ごとに、その 辺を かこむ 4つの ますの 点を つなぐ
  const idx = []; let holes = 0;
  const P = new Float32Array(pos);
  const quad = (a, b, c2, d, flip) => {
    if (a < 0 || b < 0 || c2 < 0 || d < 0){ holes++; return; }
    if (flip){ const t = b; b = d; d = t; }
    // みじかい ほうの 対角で 2つに わける
    const d1 = (P[a * 3] - P[c2 * 3]) ** 2 + (P[a * 3 + 1] - P[c2 * 3 + 1]) ** 2 + (P[a * 3 + 2] - P[c2 * 3 + 2]) ** 2;
    const d2 = (P[b * 3] - P[d * 3]) ** 2 + (P[b * 3 + 1] - P[d * 3 + 1]) ** 2 + (P[b * 3 + 2] - P[d * 3 + 2]) ** 2;
    if (d1 <= d2) idx.push(a, b, c2, a, c2, d); else idx.push(a, b, d, b, c2, d);
  };
  const V_ = (i, j, k) => (i < 0 || j < 0 || k < 0 || i >= cx || j >= cy || k >= cz) ? -1 : cellV[i + j * cx + k * cxy];
  for (let k = 0; k < cz; k++) for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++){
    if (cellV[i + j * cx + k * cxy] < 0) continue;
    const v0 = val[i + j * px + k * sxy];
    const vx = val[i + 1 + j * px + k * sxy], vy = val[i + (j + 1) * px + k * sxy], vz = val[i + j * px + (k + 1) * sxy];
    if ((v0 < 0) !== (vx < 0)) quad(V_(i, j - 1, k - 1), V_(i, j, k - 1), V_(i, j, k), V_(i, j - 1, k), !(v0 < 0));
    if ((v0 < 0) !== (vy < 0)) quad(V_(i - 1, j, k - 1), V_(i - 1, j, k), V_(i, j, k), V_(i, j, k - 1), !(v0 < 0));
    if ((v0 < 0) !== (vz < 0)) quad(V_(i - 1, j - 1, k), V_(i, j - 1, k), V_(i, j, k), V_(i - 1, j, k), !(v0 < 0));
  }
  if (holes) console.warn('meshSDF: あなが あります', holes);
  return { pos: P, idx: new Uint32Array(idx), holes };
}
// 点を 面の 上へ よせる（ニュートン法）
export function snapToSurface(pos, f, h, iters = 1){
  const g = [0, 0, 0, 0, 0];
  for (let it = 0; it < iters; it++) for (let i = 0; i < pos.length; i += 3){
    const x = pos[i], y = pos[i + 1], z = pos[i + 2];
    sdGrad(f, x, y, z, h, g);
    const s = Math.max(-h * 2, Math.min(h * 2, g[4] / Math.max(.35, g[3])));
    pos[i] = x - g[0] * s; pos[i + 1] = y - g[1] * s; pos[i + 2] = z - g[2] * s;
  }
}
/* メッシュを BufferGeometry に：法線は なめらかな 形（smooth）の かたむき＝ぬりは なめらか、りんかくだけ もこもこ。paint(x, y, z, nx, ny, nz, color) で 頂点の 色 */
export function sdfGeometry(mesh, smooth, h, paint){
  const { pos, idx } = mesh, n = pos.length / 3, nor = new Float32Array(pos.length), col = paint ? new Float32Array(pos.length) : null, g = [0, 0, 0, 0, 0], c = new T.Color();
  for (let i = 0; i < n; i++){
    const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
    sdGrad(smooth, x, y, z, h, g); nor[i * 3] = g[0]; nor[i * 3 + 1] = g[1]; nor[i * 3 + 2] = g[2];
    if (paint){ paint(x, y, z, g[0], g[1], g[2], c); c.toArray(col, i * 3); }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
  if (col) geo.setAttribute('color', new T.BufferAttribute(col, 3));
  geo.setIndex(new T.BufferAttribute(idx, 1));
  return geo;
}
