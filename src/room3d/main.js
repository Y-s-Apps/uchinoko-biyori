/* 3D の おへや：まとめる ファイルの 入口（tools/room3d/build_room3d.mjs が ここから src/room3d_bundle.js を 作る。docs/ROOM3D_DESIGN.md）。
 * esbuild の iife で 1つに まとめ、名前は ぜんぶ 中に とじる。外に 出すのは window.UchinokoRoom3D だけ（アプリの js_room3d.js が つかう）。
 * ここは 描く だけ：いつ・どこで・なにを するかは アプリ（Pet・Room・おせわ）が きめて、こまごとに frame() で わたす。
 * セーブ・通信・DOM（わたされた canvas の ほか）には さわらない。 */
import * as T from 'three';
import { makeRoom } from './room.js';
import { makeCamera, FOV, PET_H } from './camera.js';
import { makeDirector, supports, PET } from './director.js';
import { RAD, clamp } from './util.js';

export const VERSION = 'r9';   // r9＝ボールの 道すじ（toy の 'roll'。2027-01-01。うちのこの 形は r8 の まま）・r8＝多頭飼い：おせわして いない うちのこ（2ひきめ・3びきめ。setMate・mateTo・swapMate。おせわして いる 子の 形と うごきは r7 の まま）と おきもの 8こ（oki.js）・r2＝きせかえ（あたま・かお・くび）・r3＝げい・しぐさ・ごろん・しょんぼりの うごき・r4＝季節の かざりを 立体に・r5＝41種（ねこも）の うちのこ・r6＝ポメラニアンは みための 値に かかわらず r4 の 形（r5 で 立ち耳の ポメラニアン〈だいず〉の 形が かわって いたのを もどした）・r7＝くびに なにも つけて いない ときの えりの 毛を 頭の 下まで もり上げた（2026-12-11。きせかえを つけた ときの 形は r6 の まま）
export { supports };

/* opts：{ canvas, onLost() }。WebGL 2 が つかえなければ 例外を 出す（アプリは 2D の まま）。
 * canvas は 1回きり（やめる ときに 絵の 入れものを 手ばなすので、つぎは あたらしい canvas で） */
export function create(opts){
  const canvas = opts.canvas;
  const renderer = new T.WebGLRenderer({ canvas, antialias:true, alpha:true, powerPreference:'high-performance' });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.NeutralToneMapping; renderer.toneMappingExposure = 1;
  renderer.setClearColor(0x000000, 0);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new T.Scene();
  const R = makeRoom(scene, aniso), C = makeCamera(R);
  let P = makeDirector(scene, R, C);   // えらんで いる 子（カメラが おう・おせわ・ふきだし）。ほかの 子と 入れかえる ことが ある（swapMate）
  // 多頭飼い（2026-12-14）：ほかの 子（2ひきめ・3びきめ）。1ぴきずつ 同じ うごかし方（director.js）を もつ。線の 絵（部品の 番号）も 1ぴきずつ
  const mates = [];
  // うちのこの 線：うちのこだけを 部品の 番号で べつの 絵に 描いておき、おへやを 描く ときに 番号の さかいめを インクで ぬる。
  // MSAA は つかわない（三角形の さかいめで 1画素だけ 奥ゆきが とんで、点の ような しみが 出た＝見本で たしかめた）
  const idRT = new T.WebGLRenderTarget(4, 4, { samples:0, minFilter:T.LinearFilter, magFilter:T.LinearFilter, generateMipmaps:false });
  const bufSize = new T.Vector2(), v3 = new T.Vector3(), tan = Math.tan(FOV * RAD / 2);
  const pts = { feet:new T.Vector3(), mid:new T.Vector3(), head:new T.Vector3(), mouth:new T.Vector3(), top:new T.Vector3() };
  const pt = () => ({ x:0, y:0, z:0 });
  const out = { feet:pt(), mid:pt(), head:pt(), mouth:pt(), top:pt(), ppu:1, active:false };
  const at = { u:0, v:0, y:0 };
  let now = 0, fresh = true, dead = false, drawn = false, dpr = 1, scale = 1, shadows = true;

  const api = { version:VERSION, lost:false };
  const onLost = e => { e.preventDefault(); api.lost = true; if (opts.onLost) opts.onLost(); };
  canvas.addEventListener('webglcontextlost', onLost);

  function drawPetIds(){
    renderer.getDrawingBufferSize(bufSize);
    drawIds(P, idRT);
    for (const q of mates) if (q && q.P.m) drawIds(q.P, q.rt);
  }
  function drawIds(P, idRT){
    if (!P.m) return;
    const cam = C.cam;
    if (idRT.width !== bufSize.x || idRT.height !== bufSize.y) idRT.setSize(bufSize.x, bufSize.y);
    // 奥ゆきの はんい：うちのこを つつむ 前後 1.3（カメラの 前の むきで はかる）
    v3.set(P.u, PET_H * .5 + P.bedY + (P.air || 0), P.v);
    const dist = cam.position.distanceTo(v3), zc = -v3.applyMatrix4(cam.matrixWorldInverse).z;
    PET.setPetView(P.m, idRT.texture, bufSize.x, bufSize.y, bufSize.y / (2 * tan * dist), .9, zc - 1.3, zc + 1.3);
    cam.layers.set(PET.PET_ID_LAYER); renderer.setRenderTarget(idRT);
    renderer.setClearColor(0x000000, 1);   // なにも ない ところ：番号 0・いちばん おく
    renderer.render(P.petScene, cam);
    renderer.setClearColor(0x000000, 0);
    renderer.setRenderTarget(null); cam.layers.set(0);
  }
  function applySize(){
    renderer.setPixelRatio(clamp(Math.min(dpr, 2) * scale, .5, 2));
    renderer.setSize(C.W, C.H, false);
  }
  /* 同じ ようすを もう いちど 描く。絵の 大きさを かえると 入れものが 空に なる（つぎの こままで なにも うつらない）ので、かえた すぐあとに よぶ */
  function redraw(){
    if (dead || !drawn || api.lost) return;
    drawPetIds(); renderer.render(scene, C.cam);
  }

  /* わくの 大きさ（CSS の px）と 端末の 画素の こまかさ。よんだら 同じ 処理の 中で frame() を よぶ（絵の 入れものが 空に なるので） */
  api.resize = (W, H, ratio) => { C.resize(Math.round(W), Math.round(H)); dpr = ratio > 0 ? ratio : 1; applySize(); };
  /* かるく する：きめ（0.5〜1）と かげ。おそい 端末で アプリが さげる。かえた すぐあとに 描きなおす（1こま まっ白に ならない ように） */
  api.setQuality = (k, shadow) => {
    scale = clamp(k || 1, .5, 1); applySize();
    if (shadow != null && !!shadow !== shadows){ shadows = !!shadow; R.lights.sun.castShadow = shadows; renderer.shadowMap.needsUpdate = true; R.dirty = true; }
    redraw();
  };
  /* おへやの ようす（room.js の R.set の 形）。ひろさが かわったら カメラは すぐ 合わせる */
  api.setRoom = room => { const n0 = R.n, first = !R.room; R.set(room); P.light(); for (const q of mates) if (q) q.P.light(); if (first || R.n !== n0) fresh = true; };
  api.setTod = tod => { R.setTod(tod); P.light(); for (const q of mates) if (q) q.P.light(); };
  api.setBowl = (on, no) => R.setBowl(on, no);   /* no＝子の 番号（多頭飼い。なし＝ぜんぶの 皿） */
  api.setPhoto = src => R.setPhoto(src);
  api.setPet = (look, wear) => { P.mount(look, wear); R.dirty = true; };
  api.moveTo = (u, v, ms) => P.moveTo(u, v, ms);
  api.event = (name, arg) => P.event(name, arg);
  api.toy = (op, a, b, cat) => P.toy(op, a, b, cat);   // 'add', u, v, cat ／ 'roll', 道すじ, ms ／ 'remove'
  api.setLean = k => P.setLean(k);
  api.orbit = (dAz, dEl) => C.orbit(dAz, dEl);
  api.turn = d => C.turn(d);
  api.setZoom = z => { C.z = clamp(+z || 0, 0, 1); };
  api.setView = (az, el) => C.setView(az, el);
  api.setQuarter = r => C.setQuarter(r);   // 2D の おへやの 向き（Room.r）と 同じ 向きに
  api.camAt = (u, v) => C.camAt(u, v);   // うちのこが そこに いる ときの カメラの 場所 { u, v, h }
  api.view = () => ({ az:C.az, el:C.el, z:C.z, quarter:C.quarter(), turned:C.turned() });
  api.snap = () => { fresh = true; };
  api.pet = () => ({ u:P.u, v:P.v, yaw:P.yaw, moving:!!P.move });
  /* 多頭飼い：ほかの 子（i＝0・1）。作る・けす・行き先・うごきの 合図・えらんで いる 子と 入れかえる（えらぶ 子を かえた とき。作りなおさない＝その場の 体勢・むきの まま） */
  const mate = i => {
    if (!mates[i]) mates[i] = { P:makeDirector(scene, R, C), rt:new T.WebGLRenderTarget(4, 4, { samples:0, minFilter:T.LinearFilter, magFilter:T.LinearFilter, generateMipmaps:false }) };
    return mates[i];
  };
  api.setMate = (i, look, wear) => { const q = mate(i); q.P.mount(look, wear); R.dirty = true; };
  api.dropMate = i => {
    const q = mates[i]; if (!q) return;
    q.P.dispose(); q.rt.dispose(); mates[i] = null;
    while (mates.length && !mates[mates.length - 1]) mates.pop();
    R.dirty = true;
  };
  api.mateTo = (i, u, v, ms) => { const q = mates[i]; if (q) q.P.moveTo(u, v, ms); };
  api.mateEvent = (i, name, arg) => { const q = mates[i]; if (q) q.P.event(name, arg); };
  api.swapMate = i => {
    const q = mates[i]; if (!q || !q.P.m) return false;
    const t = q.P; q.P = P; P = t;
    P.setLean(null); q.P.setLean(null);
    if (P.ball || q.P.ball){ const b = q.P.ball; q.P.ball = P.ball; P.ball = b; }   // ボールは えらんで いる 子の もの
    return true;
  };
  api.mates = () => mates.map(q => q && q.P.m ? { u:q.P.u, v:q.P.v, yaw:q.P.yaw, moving:!!q.P.move } : null);
  /* 画面の 点（わくの 左上から の px）に いる ほかの 子の 番号（いなければ −1）。からだの まんなかから うちのこ 1ぴき ぶんの 半径の 中で いちばん ちかい 子 */
  const tp = pt();
  api.mateAt = (x, y) => {
    let best = -1, bd = Infinity;
    mates.forEach((q, i) => {
      if (!q || !q.P.m) return;
      C.project(q.P.u, PET_H * .5 + q.P.bedY, q.P.v, tp);
      const r = C.ppu(tp.z) * PET_H * .62, d = Math.hypot(x - tp.x, y - tp.y);
      if (d < r && d < bd){ bd = d; best = i; }
    });
    return best;
  };

  /* 1こま：dt（秒）だけ すすめて 描く。inp：{ pose, expr, sleeping, busy, gest, wag, calm }。
   * 返す もの：うちのこの 足もと・からだの まんなか・頭・口・頭の 上の 画面の 点（わくの 左上から の px。z は 奥ゆき）、うちのこの ところの 1マスの px、まだ うごいて いるか */
  api.frame = (dt, inp, draw) => {
    if (dead) return out;
    inp = inp || {};
    const calm = !!inp.calm;
    dt = clamp(+dt || 0, 0, .1); now += dt;
    let active = false;
    if (fresh){
      // はじめ・おへやが かわった とき：カメラを 先に 置く（うちのこが カメラの ほうを むける ように）。手前の かべを しずめてから、入る きょりを はかりなおす
      at.u = P.u; at.v = P.v; at.y = P.bedY;
      C.snap(); C.update(0, at, true); R.update(0, now, C.cam, true, true); C.snap(); C.update(0, at, true); fresh = false; active = true;
    }
    if (P.update(dt, now, inp, calm)) active = true;
    for (let i = 0; i < mates.length; i++){
      const q = mates[i]; if (!q || !q.P.m) continue;
      const mi = (inp.mates && inp.mates[i]) || {};
      if (q.P.update(dt, now, { pose:mi.pose, expr:mi.expr, sleeping:mi.sleeping, busy:false, gest:mi.gest, wag:mi.wag, calm }, calm)) active = true;
    }
    at.u = P.u; at.v = P.v; at.y = P.bedY;
    if (C.update(dt, at, calm)) active = true;
    if (R.update(dt, now, C.cam, calm, false)) active = true;
    P.points(pts);
    C.project(pts.feet.x, pts.feet.y, pts.feet.z, out.feet); C.project(pts.head.x, pts.head.y, pts.head.z, out.head);
    C.project(pts.mouth.x, pts.mouth.y, pts.mouth.z, out.mouth); C.project(pts.top.x, pts.top.y, pts.top.z, out.top);
    C.project(pts.mid.x, pts.mid.y, pts.mid.z, out.mid);
    out.ppu = C.ppu(out.mid.z);
    if (draw !== false){ drawPetIds(); renderer.render(scene, C.cam); drawn = true; }
    out.active = active;
    return out;
  };
  /* やめる：作った ものを 片づけて、絵の 入れもの（WebGL）も 手ばなす */
  api.dispose = () => {
    if (dead) return;
    dead = true;
    canvas.removeEventListener('webglcontextlost', onLost);
    try { for (const q of mates) if (q){ q.P.dispose(); q.rt.dispose(); } P.dispose(); R.dispose(); idRT.dispose(); renderer.dispose(); if (!renderer.getContext().isContextLost()) renderer.forceContextLoss(); } catch (e){}
  };
  api._ = { renderer, scene, R, C, get P(){ return P; }, mates };   // ためし用
  return api;
}
