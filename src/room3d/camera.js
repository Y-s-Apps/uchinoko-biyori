/* 3D の おへや：カメラ（docs/ROOM3D_DESIGN.md 7章）。
 * 指で まわす（az：ぐるっと 1しゅう・el：6°〜80°）、ズーム z（0＝おへや ぜんたいが 入る 〜 1＝うちのこの アップ。アプリの Room.z と 同じ 数）。
 * ちかく ほど うちのこを おいかける。うごきは なめらかに 近づける（うごきを へらす 設定では すぐ）。 */
import * as T from 'three';
import { RAD, clamp, lerp, angDiff, ease } from './util.js';

export const FOV = 24, AZ0 = 45 * RAD, EL0 = 30 * RAD, EL_MIN = 6 * RAD, EL_MAX = 80 * RAD;
export const PET_H = 1.6;   // うちのこの 高さ（マス）
const LOOK_H = .7;          // ちかくで カメラが 見る 高さ（うちのこの 高さの 何わり）

export function makeCamera(room){
  const cam = new T.PerspectiveCamera(FOV, 1, 1, 160), tmp = new T.PerspectiveCamera(FOV, 1, 1, 400);
  const v3 = new T.Vector3(), right = new T.Vector3(), up = new T.Vector3(), dirV = new T.Vector3(), tan = Math.tan(FOV * RAD / 2);
  const C = { cam, az:AZ0, el:EL0, z:0, W:1, H:1, cur:{ az:AZ0, el:EL0, d:30, t:new T.Vector3(2.5, 1.2, 2.5), ready:false }, fit:{ c:new T.Vector3(), d:30 },
    pad:{ x:12, top:16, bottom:22 } };
  const dirOf = (az, el, out) => out.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  C.resize = (W, H) => { C.W = Math.max(1, W); C.H = Math.max(1, H); cam.aspect = C.W / C.H; cam.updateProjectionMatrix(); };
  C.orbit = (dAz, dEl) => { C.az += dAz; C.el = clamp(C.el + dEl, EL_MIN, EL_MAX); };
  /* 90° ずつ（d＝+1：カメラが 右へ まわりこむ＝おへやが 右へ まわって 見える。2D の Room.turn(+1)「左へ」は d＝−1）。いまの ななめに いちばん 近い 向きから */
  C.turn = d => { const q = Math.round((C.az - AZ0) / (Math.PI / 2)); C.az = AZ0 + (q + (d > 0 ? 1 : -1)) * Math.PI / 2; };
  C.setView = (az, el) => { if (az != null) C.az = az; if (el != null) C.el = clamp(el, EL_MIN, EL_MAX); };
  C.snap = () => { C.cur.ready = false; };
  /* 2D の おへやの 向き（Room.r＝0〜3。左に 90° ずつ）と 同じ 数え方：az = 45° − 90°×r。いまの 向きに いちばん 近い r／r の 向きに する（高さは はじめの 30°） */
  C.quarter = () => ((Math.round((AZ0 - C.az) / (Math.PI / 2)) % 4) + 4) % 4;
  C.setQuarter = r => { C.az += angDiff(AZ0 - (((Math.round(+r || 0) % 4) + 4) % 4) * Math.PI / 2, C.az); C.el = EL0; };   // いまの 角から 近い ほうへ まわる

  /* おへや ぜんたいが 入る きょりと まんなか（見えている かべの 上の ふちまで） */
  function fitView(az, el){
    const pts = room.framePts(), n = room.n, c = C.fit.c.set(n / 2, 3.35 * .3, n / 2);
    const mx = 1 - 2 * C.pad.x / C.W, myT = 1 - 2 * C.pad.top / C.H, myB = 1 - 2 * C.pad.bottom / C.H;
    tmp.aspect = C.W / C.H; tmp.updateProjectionMatrix(); dirOf(az, el, dirV);
    let d = 30;
    for (let pass = 0; pass < 3; pass++){
      let lo = 2, hi = 300, bx0 = 0, bx1 = 0, by0 = 0, by1 = 0;
      const bounds = dd => {
        tmp.position.copy(c).addScaledVector(dirV, dd); tmp.lookAt(c); tmp.updateMatrixWorld();
        bx0 = by0 = 9; bx1 = by1 = -9;
        for (const p of pts){ v3.copy(p).project(tmp); bx0 = Math.min(bx0, v3.x); bx1 = Math.max(bx1, v3.x); by0 = Math.min(by0, v3.y); by1 = Math.max(by1, v3.y); }
        return bx0 >= -mx && bx1 <= mx && by0 >= -myB && by1 <= myT;
      };
      for (let i = 0; i < 18; i++){ const mid = (lo + hi) / 2; if (bounds(mid)) hi = mid; else lo = mid; }
      d = hi; bounds(d);
      right.setFromMatrixColumn(tmp.matrixWorld, 0); up.setFromMatrixColumn(tmp.matrixWorld, 1);
      c.addScaledVector(right, (bx0 + bx1) / 2 * d * tan * tmp.aspect).addScaledVector(up, ((by0 + by1) / 2 - (myT - myB) / 2) * d * tan);
    }
    C.fit.d = d;
    return C.fit;
  }
  const wantC = new T.Vector3();
  /* ちかく：うちのこの 高さが 画面の はばの 54% くらい（顔の つくりまで 見える 近さ）。z の ときの きょり */
  const distAt = z => Math.exp(lerp(Math.log(C.fit.d), Math.log(Math.min(C.fit.d, PET_H * 1.05 / (2 * tan * (C.W / C.H) * .54))), z));
  /* うちのこが (u, v) に いる ときに おちつく カメラの 場所（ボールが 家具に かくれないかを アプリが 計算する。src/js_ball.js） */
  C.camAt = (u, v) => {
    const z = clamp(C.z, 0, 1), c = C.fit.c, d = distAt(z), h = Math.cos(C.el) * d;
    return { u:lerp(c.x, u, z) + Math.sin(C.az) * h, v:lerp(c.z, v, z) + Math.cos(C.az) * h, h:lerp(c.y, PET_H * LOOK_H, z) + Math.sin(C.el) * d };
  };
  /* こまごと：pet＝{ u, v, y }（うちのこの 足もと。y は ベッドの 上の ぶん）。うごいたら true */
  C.update = (dt, pet, calm) => {
    const fit = fitView(C.az, C.el);
    const z = clamp(C.z, 0, 1), cur = C.cur, wd = distAt(z);
    // ちかくでは うちのこの 少し 上（高さの 7わり）を 見る＝頭の 上に ふきだし・おやつが 入る すき間を あける
    wantC.copy(fit.c).lerp(v3.set(pet.u, PET_H * LOOK_H + (pet.y || 0), pet.v), z);
    const k = cur.ready && !calm ? ease(dt, 9) : 1;
    const before = cur.az + cur.el * 3 + cur.d + cur.t.x + cur.t.y + cur.t.z;
    cur.az = lerp(cur.az, C.az, k); cur.el = lerp(cur.el, C.el, k); cur.d = lerp(cur.d, wd, k); cur.t.lerp(wantC, k); cur.ready = true;
    dirOf(cur.az, cur.el, dirV);
    cam.position.copy(cur.t).addScaledVector(dirV, cur.d); cam.lookAt(cur.t); cam.updateMatrixWorld();
    const after = cur.az + cur.el * 3 + cur.d + cur.t.x + cur.t.y + cur.t.z;
    return Math.abs(after - before) > 1e-4 || Math.abs(C.az - cur.az) > 1e-3 || Math.abs(wd - cur.d) > 1e-3;
  };
  /* うちのこから 見た カメラの むき（ゆかの 上の 角。0＝+z） */
  C.yawFrom = (u, v) => Math.atan2(cam.position.x - u, cam.position.z - v);
  C.elevFrom = (u, y, v) => Math.atan2(cam.position.y - y, Math.hypot(cam.position.x - u, cam.position.z - v));
  /* 3D の 点 → 画面（わくの 左上から の px）。out：{ x, y, z }（z＝カメラの 前の きょり。うしろなら 負） */
  C.project = (x, y, z, out) => {
    v3.set(x, y, z).applyMatrix4(cam.matrixWorldInverse); const depth = -v3.z;
    v3.applyMatrix4(cam.projectionMatrix);
    out.x = (v3.x + 1) / 2 * C.W; out.y = (1 - v3.y) / 2 * C.H; out.z = depth;
    return out;
  };
  /* その 奥ゆきでの 1マスの 画素（画面の px） */
  C.ppu = depth => C.H / (2 * tan * Math.max(.5, depth));
  C.depthOf = (x, y, z) => -v3.set(x, y, z).applyMatrix4(cam.matrixWorldInverse).z;
  C.turned = () => Math.abs(angDiff(C.az, AZ0)) > .05 || Math.abs(C.el - EL0) > .05;
  return C;
}
