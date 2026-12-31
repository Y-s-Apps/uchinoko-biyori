/* 3D の おへや：うちのこの うごかし方（docs/ROOM3D_DESIGN.md 5章）。
 * アプリの ようす（行き先の マスと 長さ・体勢・表情・しぐさ・げい・とぶ・かしげる…）を うけとって、うちのこの ほね（pet/uchinoko3d.js の posePet）の 数に する。
 * きめるのは 見た目だけ：いつ・どこへ・なにを するかは アプリ（Pet・ひまな ときの 行動・おせわ）が きめた まま。 */
import * as T from 'three';
import * as D3 from './pet/uchinoko3d.js';
import { PET_H } from './camera.js';
import { TOD } from './room.js';
import { clamp, clamp01, lerp, angDiff, ease, smooth } from './util.js';

/* 3D の 絵が ある 子か（だんかい 3 から：どの 見た目でも＝41種と 写真から 作った 子。みための 形は pet/shape3d.js が 耳・毛・口もと・しっぽ・足・もようから 作る） */
export const supports = pet => !!pet && typeof pet === 'object';

const BACK = { bsit:1, bup:1, bdown:1 }, FRONT = { sit:1, down:1, sleep:1, side:1, beg:1, cheer:1, lean:1 };
const MOUTH0 = [0, -.14, .42];   // 口の 場所（頭の 入れものの 中。みじかい 口もとの 犬）
const BODY_R = .5;          // うちのこの からだの 半径（家具を よける）
const WALL_PAD = .62;       // かべから あける
const BALL_R = .19;         // ボールの 半径（道すじを きめる src/js_ball.js の R と 同じ）
const TURN_UP = .6;          // その場で これより 大きく むきを かえる ときは 立ちあがる（ラジアン）
/* しぐさ・げいの 長さ（秒。アプリの GESTURE・CSS の 長さと 同じ くらい。おわりは アプリの クラスが きえた とき） */
const TRICK_MS = { sit:1.1, paw:1.6, down:1.5, spin:1, bigjump:.9, high:1.6, roll:1.3, bow:1.4, dance:1.8, bang:2.2, stretch:1.6, punch:1.5 };
/* ごろん（おなかを 見せる）：あおむけより 少し 手前まで ころがる（うちのこの 左へ）。ばたんきゅー：よこむきより 少し 先まで たおれる */
const SIDE_ROLL = -(Math.PI - .28), BANG_ROLL = -1.66;

export function makeDirector(scene, room, cam){
  const P = { g:new T.Scene(), m:null, S:1, u:2.5, v:2.5, yaw:0, want:0, move:null, pose:null, sit:1, lie:0, sleep:0, beg:0, bow:0, drop:0, sad:0,
    jump:-1, jumpDur:.62, jumpH:1, land:0, spin:0, spinning:false, lookAt:0, pitch:0, roll:0, ear:0, earAt:5, bedY:0, mv:[0, 0, 0], tilt:-1, lean:0, leanTo:0, req:null, air:0,
    gest:null, gestT:0, trick:null, trickT:0, eatT:0, ball:null, shake:0, faceCam:0, first:true, tint:null, wasBusy:false, wasHappy:false,
    rollA:0, free:0, curl:0, pawUp:0, pawHigh:0, scr:0, tailUp:0, tailBack:0, side:0, groom:0, wipe:0, ro:{ x:0, y:0, head:[0, 0, 0] } };
  scene.add(P.g);
  const v3 = new T.Vector3(), v3b = new T.Vector3();

  /* うちのこを 作る（きせかえ・みためが かわった とき）。look は normalizeLook を とおした もの、wear は きせかえ { head, face, neck }（それぞれ WEAR_BY_ID の 1つ か null。前の 形＝くびの 1つ だけ でも よい） */
  P.mount = (look, wear) => {
    if (P.m){ D3.disposePet3D(P.m); P.g.remove(P.m); P.m = null; }
    P.g.overrideMaterial = D3.petIdMaterial();   // うちのこだけを 描く とき（部品の 番号の 絵）に 効く
    const m = P.m = D3.makePet3D(look, wear);
    const s = m.userData.size;
    P.S = PET_H / (s.fit || s.headY + s.HR[1] + .1);
    m.scale.setScalar(P.S);
    P.g.add(m);
    P.light();
  };
  /* ひるの 光で 明るい 面が 2D の 絵と 同じ 色に なる ように 合わせ、その 場の あかるさで 線の 色を かえる */
  P.light = () => {
    if (!P.m) return;
    const d = TOD.day;
    D3.setPetGain(P.m, D3.petGain(new T.Color(d.hemi[0]), new T.Color(d.hemi[1]), d.hemi[2], new T.Color(d.sun[0]), d.sun[1], d.fill));
    D3.setPetTint(P.m, room.tint());
  };

  /* 家具に めりこまない 場所へ（行き先に つかう）。家具の まんなかに 近い ときは おへやの まんなかの がわへ 出す */
  function resolve(u, v){
    const n = room.n;
    for (let pass = 0; pass < 2; pass++){
      for (const o of room.obstacles){
        const R = o.r + BODY_R; let dx = u - o.u, dz = v - o.v, d = Math.hypot(dx, dz);
        if (d >= R) continue;
        if (d < .35){
          // まんなかに 近い：うつわは カメラから 見て うしろ がわへ（うつわを はさんで こちらを むく＝顔が 見える）、ほかは おへやの まんなかの がわへ
          const bowl = o.id === 'bowl', cx = bowl ? o.u - cam.cam.position.x : n / 2 - o.u, cz = bowl ? o.v - cam.cam.position.z : n / 2 - o.v;
          const l = Math.hypot(cx, cz) || 1, w = bowl ? 1 : 1 - d / .35;
          dx = lerp(dx / (d || 1), cx / l, w); dz = lerp(dz / (d || 1), cz / l, w); d = Math.hypot(dx, dz) || 1;
        }
        u = o.u + dx / d * R; v = o.v + dz / d * R;
      }
      u = clamp(u, WALL_PAD, n - WALL_PAD); v = clamp(v, WALL_PAD, n - WALL_PAD);
    }
    return [u, v];
  }
  /* とちゅうの 点を 家具の 外へ おす（まわりを すべる ように よける） */
  function pushOut(u, v){
    for (const o of room.obstacles){
      const R = o.r + BODY_R, dx = u - o.u, dz = v - o.v, d = Math.hypot(dx, dz);
      if (d < R && d > 1e-3){ u = o.u + dx / d * R; v = o.v + dz / d * R; }
    }
    return [u, v];
  }
  /* アプリから：行き先の マスと かかる 長さ（ms）。0 なら その場に（はじめ・おへやが かわった とき） */
  P.moveTo = (u, v, ms) => {
    // 同じ 行き先が 長さ 0 で もう いちど 来た（きせかえ・おへやの ならべなおしで アプリが 場所を 入れなおす）：いまの まま（あるいて いれば あるきつづける。
    // 家具を よけた 場所は カメラの むきで かわるので、たのまれた マスで くらべる）
    const same = P.req && Math.hypot(u - P.req[0], v - P.req[1]) < .05;
    P.req = [u, v];
    if (same && !P.first && !(ms > 0)) return;
    const [tu, tv] = resolve(u, v), d = Math.hypot(tu - P.u, tv - P.v);
    if (P.first || !(ms > 0)){
      P.first = false; P.move = null;
      if (d > .02){ P.u = tu; P.v = tv; if (P.m && P.m.userData.rig3) P.m.userData.rig3.st = null; }
      return;
    }
    if (d < .02){ P.move = null; return; }
    const dur = ms / 1000, turn = Math.abs(angDiff(Math.atan2(tu - P.u, tv - P.v), P.yaw));
    // はじめに むきを かえる・立ちあがる ぶん（長さの 35% まで）。ちいさな うごき（.3 より 近い）は むきを かえない
    const small = d < .3, wait = small ? 0 : Math.min(dur * .35, turn / 7 + (P.sit > .5 || P.lie > .5 ? .18 : 0));
    P.move = { fu:P.u, fv:P.v, tu, tv, t:0, dur, wait, small, turn };
  };
  P.event = (name, arg) => {
    if (name === 'jump'){ startJump(.62, 1); if (!P.move && !BACK[P.pose]) P.faceCam = 1; }
    else if (name === 'tilt'){ P.tilt = 0; if (!P.move && !BACK[P.pose]) P.faceCam = 1; }
    else if (name === 'pounce') startJump(.42, .45);
    else if (name === 'spin'){ startJump(1, .7); P.spinning = true; }
    else if (name === 'trick'){ P.trick = arg; P.trickT = 0; if (arg === 'bigjump') startJump(.9, 1.9); else if (arg === 'spin'){ startJump(1, .7); P.spinning = true; } else if (arg === 'high') startJump(.5, .5, .25); P.faceCam = 1; }
    else if (name === 'trickEnd'){ if (P.trick === arg) P.trick = null; }
    else if (name === 'face'){ if (P.lie < .5) P.faceCam = 1; }   // ひとこと：こちらを むいて 話す（ねそべって いる ときは そのまま）
  };
  function startJump(dur, h, delay){ P.jump = -(delay || 0) / dur - 1e-6; if (!delay) P.jump = 0; P.jumpDur = dur; P.jumpH = h; P.jumpWait = delay || 0; }
  /* なでている あいだ：指の ほう（−1〜1。null で もどす） */
  P.setLean = k => { P.leanTo = k == null ? 0 : clamp(k, -1, 1); };

  /* ----- ボール（あそぶ） ----- */
  function makeBall(cat){
    const geo = new T.IcosahedronGeometry(BALL_R, 3), pos = geo.attributes.position, col = new Float32Array(pos.count * 3), c = new T.Color();
    const ico = new T.IcosahedronGeometry(1, 0), spots = ico.attributes.position, a = cat ? '#F497B0' : '#FFFFFF', b = cat ? '#B5577A' : '#2E2A33';
    for (let i = 0; i < pos.count; i++){
      v3.fromBufferAttribute(pos, i).normalize(); let near = 0;
      for (let k = 0; k < spots.count; k++){ const d = v3.dot(v3b.fromBufferAttribute(spots, k).normalize()); if (d > near) near = d; }
      c.set(cat ? (Math.sin(v3.y * 16 + v3.x * 5) > .55 ? b : a) : (near > .935 ? b : a)); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    ico.dispose();
    geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const m = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors:true, roughness:.6 })); m.castShadow = true; m.receiveShadow = false;
    return m;
  }
  /* アプリから：'add'（(u, v) の マスに 上から おちてくる）・'roll'（道すじ path＝マスの 点を はずんで いく。ms の 長さ。はねかえった ところで まがる）・'remove'。
     道すじは アプリの src/js_ball.js が きめる（家具に かさならない・かべで はねかえる・うちのこの むいて いる ほうへ。2027-01-01） */
  P.toy = (op, a, b, c) => {
    const n = room.n, pad = x => clamp(+x || 0, BALL_R, n - BALL_R);
    if (op === 'add'){
      if (P.ball) P.toy('remove', true);
      const m = makeBall(!!c), x = pad(a), z = pad(b);
      scene.add(m); m.position.set(x, 2.4, z);
      P.ball = { m, at:[[x, z], [x, z]], len:[0, 0], i:1, fy:2.4, t:0, dur:.55, out:-1 };
    } else if (op === 'roll' && P.ball && Array.isArray(a) && a.length > 1){
      const B = P.ball, p = B.m.position, at = [[p.x, p.z]].concat(a.slice(1).map(q => [pad(q[0]), pad(q[1])])), len = [0];
      for (let i = 1; i < at.length; i++) len.push(len[i - 1] + Math.hypot(at[i][0] - at[i - 1][0], at[i][1] - at[i - 1][1]));
      B.at = at; B.len = len; B.i = 1; B.fy = p.y; B.t = 0; B.dur = clamp((+b || 800) / 1000, .1, 5);
    } else if (op === 'remove' && P.ball){ if (a) dropBall(); else if (P.ball.out < 0) P.ball.out = 0; }   // a＝すぐ けす（なければ 小さく なって きえる）
  };
  function dropBall(){ const B = P.ball; if (!B) return; scene.remove(B.m); B.m.geometry.dispose(); B.m.material.dispose(); P.ball = null; }
  function updateBall(dt){
    const B = P.ball; if (!B) return false;
    if (B.out >= 0){
      B.out += dt / .3; B.m.scale.setScalar(Math.max(.001, 1 - B.out));
      if (B.out >= 1) dropBall();
      return true;
    }
    if (B.t >= B.dur) return false;
    B.t = Math.min(B.dur, B.t + dt);
    const k = B.t / B.dur, L = B.len, all = L[L.length - 1], s = all * (1 - Math.pow(1 - k, 2.4)), p = B.m.position;
    const hop = Math.abs(Math.sin(k * Math.PI * 2.5)) * .75 * (1 - k) * (1 - k);
    // 道すじの s マス めへ。まがりかどを こえる こまは、かどまで → その先 と わけて ころがす
    for (;;){
      const i = B.i, l = L[i] - L[i - 1], q = l > 0 ? clamp01((s - L[i - 1]) / l) : 1;
      rollTo(B.m, lerp(B.at[i - 1][0], B.at[i][0], q), lerp(B.at[i - 1][1], B.at[i][1], q));
      if (q < 1 || i === L.length - 1) break;
      B.i++;
    }
    p.y = BALL_R + lerp(Math.max(0, B.fy - BALL_R), 0, Math.min(1, k * 3)) + hop;
    return true;
  }
  // ころがる：すすむ むきに 直角な 軸で、すすんだ きょりの ぶん まわす
  function rollTo(m, x, z){
    const dx = x - m.position.x, dz = z - m.position.z, d = Math.hypot(dx, dz);
    if (d > 1e-4) m.rotateOnWorldAxis(v3.set(dz / d, 0, -dx / d), d / BALL_R);
    m.position.x = x; m.position.z = z;
  }

  /* こまごと。inp：{ pose, expr, sleeping, gest, wag }。うごいて いたら true（こまを へらさない） */
  P.update = (dt, now, inp, calm) => {
    const m = P.m; if (!m) return false;
    const S = P.S, n = room.n, pose = inp.pose || 'sit';
    let active = false, walking = false;
    const u0 = P.u, v0 = P.v, yaw0 = P.yaw;

    /* --- 体勢が かわった とき：むきを きめる --- */
    let poseEdge = false;
    if (pose !== P.pose){
      const prev = P.pose; P.pose = pose; poseEdge = true;
      if (BACK[pose]) P.want = -Math.PI / 2;                       // まどの かべ（u=0）の ほうを むく
      else if (FRONT[pose] && (!prev || !FRONT[prev])) P.faceCam = pose === 'sleep' ? 2 : 1;
    }
    if (P.gest !== (inp.gest || null)){ P.gest = inp.gest || null; P.gestT = 0; if (P.gest === 'ear') P.ear = .001; }
    if (P.gest) P.gestT += dt;
    if (P.trick){ P.trickT += dt; if (P.trickT > (TRICK_MS[P.trick] || 1.5) + .4) P.trick = null; }

    /* --- 場所：行き先へ、きまった 長さで --- */
    const mv = P.move;
    if (mv){
      mv.t += dt;
      const k = clamp01((mv.t - mv.wait) / Math.max(.05, mv.dur - mv.wait)), s = lerp(k, smooth(k), .65);
      const q = pushOut(lerp(mv.fu, mv.tu, s), lerp(mv.fv, mv.tv, s));
      P.u = q[0]; P.v = q[1];
      const du = mv.tu - P.u, dv = mv.tv - P.v;
      if (!mv.small && Math.hypot(du, dv) > .1) P.want = Math.atan2(du, dv);
      if (mv.t >= mv.dur){ P.u = mv.tu; P.v = mv.tv; P.move = null; }
      walking = !mv.small; active = true;
    }
    /* --- むき --- */
    const bowl = room.obstacles[0], atBowl = inp.expr === 'eat' && bowl && Math.hypot(P.u - bowl.u, P.v - bowl.v) < 1.4;
    const camYaw = cam.yawFrom(P.u, P.v), isHappy = inp.expr === 'happy';
    // なでられて うれしく なった とき（おせわの とちゅうで ない とき）も こちらを むく
    if (isHappy && !P.wasHappy && !inp.busy) P.faceCam = P.faceCam || 1;
    if (!P.move){
      if (atBowl) P.want = Math.atan2(bowl.u - P.u, bowl.v - P.v);
      else if (P.ball && (pose === 'bow' || pose === 'stand') && inp.busy) P.want = Math.atan2(P.ball.m.position.x - P.u, P.ball.m.position.z - P.v);
      else if (!BACK[pose] && (P.sleep < .5 || P.faceCam === 2)){
        // おせわの あいだ（ごはん・おやつ・あそぶ・げい・きせかえ）は こちらを むく（2D は いつも 正面）：はじまった とき・着いた とき・体勢が かわった とき・
        // カメラが 大きく まわりこんだ とき（少しの ときは 頭だけで おう＝からだは くるくる まわさない）
        if (inp.busy && !P.faceCam && (!P.wasBusy || mv || poseEdge || Math.abs(angDiff(camYaw, P.want)) > .9)) P.faceCam = 1;
        if (P.faceCam) P.want = camYaw + (P.faceCam === 2 ? (Math.sin(now * 7.3) > 0 ? .5 : -.5) : 0);
      }
      P.faceCam = 0;   // あるいて いる あいだの たのみは 着いてから きく（アプリの 体勢は 3D の うちのこが 着く 1こま 前に かわる ことが ある）
    }
    P.wasBusy = !!inp.busy; P.wasHappy = isHappy;
    const turn = angDiff(P.want, P.yaw), still = !mv || mv.small;
    // その場で 大きく むきを かえる ときは、立ちあがってから まわる（すわった まま・ねそべった まま くるっと すべらない）
    const bigTurn = still && Math.abs(turn) > TURN_UP;
    const rate = !still ? Math.max(4.2, mv.turn / Math.max(.12, mv.wait) * 1.25) : 3.8 * (bigTurn ? 1 - .85 * Math.max(P.sit, P.lie) : 1);
    P.yaw += calm ? turn : clamp(turn * 8, -rate, rate) * dt;
    if (Math.abs(turn) > .01) active = true;
    // この こまで すすんだ きょりと まわった 角（うちのこの 中の むき。足が つかう）
    { const du = P.u - u0, dv = P.v - v0, c = Math.cos(P.yaw), sn = Math.sin(P.yaw); P.mv[0] = (du * c - dv * sn) / S; P.mv[1] = (du * sn + dv * c) / S; P.mv[2] = P.yaw - yaw0; }

    /* --- 体勢 → からだの 数 --- */
    let sitT = 0, lieT = 0, begT = 0, bowT = 0, dropT = 0, pitchT = null, pawT = 0, happy = inp.expr === 'happy' ? 1 : 0, wag = inp.wag ? 1 : 0;
    let chew = inp.expr === 'eat' ? 1 : 0, sadT = inp.expr === 'sad' ? 1 : 0, mouth = 0, eyes = null, pant = 0, rollAdd = 0, yawAdd = 0, sleepT = 0, look = true;
    // からだを ころがす 角（rollT＝そこへ なめらかに・rollNow＝その 角に すぐ）・足を ゆかから はなす・前あしを 上げる・かく・しっぽ・よこへ ずれる・ゆれる・はねる・べろ
    let rollT = 0, rollNow = null, freeT = 0, curlT = 0, pawUpT = 0, pawHighT = 0, scrT = 0, tailUpT = 0, tailBackT = 0, sideT = 0, sway = 0, hop = 0, lick = 0, tongue = 0, pitchAdd = 0;
    let groomT = 0, wipeT = 0, nib = 0, tailSway = 0;   // ねこの けづくろい（前足を 口へ・顔を なでる・なめる ゆれ）・しっぽを ゆったり ふる
    switch (pose){
      case 'sit': case 'lean': sitT = 1; break;                         // lean（前のめり）・cheer（ばんざい）は パズルの ページ（2D）だけの 体勢＝おへやでは 出ない
      case 'down': lieT = 1; break;
      case 'bdown': lieT = 1; look = false; break;
      case 'sleep': lieT = 1; sleepT = 1; break;
      // ごろん：あおむけに なって おなかを 見せる（2D は 正面の 絵を さかさに＝顔は さかさで こちらを 見る・前あしを ぱたぱた）
      case 'side': lieT = 1; rollT = SIDE_ROLL; freeT = 1; curlT = 1; pawT = 1; tailBackT = 1; happy = 1; wag = 1; pitchT = .4; look = false; break;
      case 'beg': sitT = 1; begT = 1; pawT = 1; break;
      case 'cheer': sitT = 1; begT = 1; pawT = 2; happy = 1; break;
      case 'bow': bowT = 1; wag = 1; break;
      case 'bsit': sitT = 1; look = false; break;
      case 'bup': sitT = 1; look = false; pitchT = -.4; break;
    }
    if (inp.sleeping || inp.expr === 'sleep') sleepT = lieT ? 1 : sleepT;
    // うつわの 前では 立って たべる：頭を 下げて ぱくぱく → 顔を 上げて もぐもぐ を くりかえす（1.8秒で ひとまわり。はじめは 頭を 下げる）
    if (atBowl){ P.eatT += dt; sitT = 0; begT = 0; dropT = (P.eatT % 1.8) < .95 ? 1 : 0; active = true; } else P.eatT = 0;
    // しぐさ
    const g = P.gest, gt = P.gestT, env = d => Math.sin(Math.PI * clamp01(gt / d));
    if (g === 'look'){ yawAdd = Math.sin(gt / 1.8 * Math.PI * 2) * .6; look = false; }
    else if (g === 'yawn'){ const e = env(1.6); mouth = e > .35 ? 1 : 0; eyes = e > .5 ? 'closed' : null; pitchT = -.3 * e; }
    else if (g === 'shake'){ P.shake = env(.8); eyes = P.shake > .3 ? 'closed' : null; }
    // かく：左の うしろ足を くびの よこまで 上げて こまかく ふる。頭は その 足の ほうへ かしげて 下げ、目は にこにこ（2D と 同じ）
    else if (g === 'scratch'){ const e = env(1.7); scrT = e > .1 ? 1 : 0; rollAdd = -.32 * e; pitchAdd = .12 * e; yawAdd = .1 * e + .02 * Math.sin(gt * 30) * e; eyes = e > .3 ? 'smile' : null; sway = .06 * e; look = false; }
    else if (g === 'tailup'){ tailUpT = 1; }
    else if (g === 'pant'){ pant = 1; wag = 1; }
    else if (g === 'lick'){ lick = clamp01(gt / .9); }
    else if (g === 'stretch'){ const e = env(1.9); bowT = e > .25 ? 1 : 0; eyes = e > .45 ? 'closed' : null; }
    else if (g === 'sniff'){ dropT = env(1.6) > .2 ? .9 : 0; yawAdd = .1 * Math.sin(gt * 8); look = false; }
    else if (g === 'lookup'){ pitchT = -.45 * env(1.3); look = false; }
    else if (g === 'groom'){
      // けづくろい（ねこ。2D の gGroomPaw・gGroomLick・gGroomHead と 同じ ながれ・2.4秒）：左の 前足を 口へ（〜12%）→ 3回 なめる（17〜47%。足と べろが いっしょに 上下）→
      // その 足で 顔を 2回 なで上げる（56%・76%）→ 足を おろす（88%〜）。目は とじて、頭は 足の ほうへ 少し かしげる
      const p = gt / 2.4, sg = (a, b) => smooth(clamp01((p - a) / (b - a)));
      groomT = sg(0, .12) * (1 - sg(.88, 1));
      if (p > .17 && p < .47){ nib = .5 - .5 * Math.cos((p - .17) / .1 * Math.PI * 2); tongue = 1; }
      wipeT = p < .5 ? 0 : p < .56 ? sg(.5, .56) : p < .66 ? 1 - .85 * sg(.56, .66) : p < .76 ? .15 + .93 * sg(.66, .76) : 1.08 * (1 - sg(.76, .88));
      rollAdd = -(.09 * sg(0, .12) * (1 - sg(.5, .6)) + .16 * sg(.5, .6) * (1 - sg(.8, 1)));
      eyes = P.groom > .3 ? 'closed' : null; look = false;
    }
    else if (g === 'sway'){ tailSway = env(2.4); }   // しっぽ ゆらり（ねこ）：ゆったり 大きく ひとふり（ねて いても）
    if (g !== 'shake') P.shake = 0;
    // げい（2D の うごき〈head.html の tr-*〉と 同じ 長さ・同じ ながれ。tt＝はじまってからの 秒）
    const tk = P.trick, tt = P.trickT;
    if (tk){
      const rise = (a, b) => smooth(clamp01((tt - a) / (b - a))), held = (a, b, c, d) => rise(a, b) * (1 - rise(c, d));
      happy = 1; rollT = 0; freeT = 0; tailBackT = 0;
      if (tk === 'sit'){ sitT = 1; lieT = 0; if (tt >= .3 && tt - dt < .3) P.land = 1; }                      // おすわり：ぽすん
      else if (tk === 'paw'){ sitT = 1; lieT = 0; pawUpT = held(.05, .32, 1.2, 1.5); }                         // お手：左の 前あしを 前へ さし出す
      else if (tk === 'punch'){ sitT = 1; lieT = 0; pawUpT = tt < 1.4 ? Math.abs(Math.sin(tt / .35 * Math.PI / 2)) : 0; pawHighT = .4; }   // ねこパンチ：4回
      else if (tk === 'down'){ lieT = 1; sitT = 0; }
      else if (tk === 'high'){ sitT = 1; lieT = 0; pawUpT = held(.05, .38, 1.12, 1.45); pawHighT = 1; }       // ハイタッチ：高く 上げて ぴょん
      else if (tk === 'roll'){
        // ごろん：ねそべって、うちのこの 左へ ひとまわり（よこへ 少し ずれて もどる）
        const k = rise(.14, 1.16), mid = Math.sin(Math.PI * k);
        lieT = 1; sitT = 0; rollNow = -2 * Math.PI * k; freeT = curlT = mid > .2 ? 1 : 0; sideT = .3 * mid; pawT = 1; wag = 1;
      }
      else if (tk === 'bow'){ bowT = 1; sitT = 0; lieT = 0; dropT = .5 * held(.3, .5, .9, 1.1); }             // ごあいさつ：前を ひくく して ぺこり
      else if (tk === 'stretch'){ bowT = 1; sitT = 0; lieT = 0; eyes = 'closed'; }
      else if (tk === 'dance'){
        // ダンス：うしろ足で 立って、左右に ゆれながら 前あしを ふる（2D：±10° を 2おうふく・ゆれる たびに 小さく はねる）
        const e = rise(0, .18) * (1 - rise(1.44, 1.62)), w = Math.sin(tt / .72 * Math.PI * 2);
        sitT = 1; lieT = 0; begT = 1; pawT = 2.6; sway = -.175 * w * e; hop = .05 * Math.abs(w) * e; rollAdd = .09 * w * e; yawAdd = -.2 * w * e;
      }
      else if (tk === 'bang'){
        // ばたんきゅー：少し のけぞってから、よこへ ばたん。目を とじて べろを 出し、しばらく して おき上がる（2D：.33秒で のけぞる・.77秒で たおれる・1.65秒から おきる）
        const fall = Math.pow(clamp01((tt - .33) / .42), 2.4) * (1 - rise(1.62, 2.08));
        sway = .14 * Math.sin(Math.PI * clamp01(tt / .4)) * (1 - clamp01((tt - .3) / .12));
        rollNow = BANG_ROLL * fall; lieT = fall > .1 ? 1 : 0; sitT = lieT ? 0 : 1; freeT = fall > .25 ? 1 : 0; curlT = 0;
        if (fall > .5){ sleepT = 1; happy = 0; eyes = 'closed'; tongue = 1; }
        if (tt >= .75 && tt - dt < .75) P.land = 1;
      }
      else if (tk === 'bigjump' || tk === 'spin'){ sitT = 0; lieT = 0; }
      active = true;
    }
    // あるく あいだ・大きく むきを かえる あいだは 立つ（むきおわってから すわる）
    const jumping = P.jump >= 0 || P.jumpWait > 0;
    if (walking || jumping && !tk){ sitT = 0; lieT = 0; begT = 0; bowT = jumping ? 0 : bowT; }
    const turning = Math.abs(turn) > .3;
    // （ころがる げいの あいだは 立ちあがらない＝ねそべった まま その場で むきを かえる。アプリは げいの 前に こちらを むかせて いるので、ふつうは おこらない）
    if (turning && !walking && tk !== 'roll' && tk !== 'bang'){ if (P.sit < .5 || bigTurn) sitT = 0; if (P.lie < .5 || bigTurn) lieT = 0; begT = 0; }
    // ころがるのは ねそべってから（立った まま・むきを かえて いる とちゅうでは ころがらない）
    if (rollNow == null && rollT !== 0 && !(lieT === 1 && P.lie > .55)){ rollT = 0; freeT = 0; curlT = 0; tailBackT = 0; }
    // ころがった まま おき上がらない・あるかない・とばない：もとの むきに もどってから
    const rolled = rollNow == null && rollT === 0 && Math.abs(P.rollA) > .35;
    if (rolled){ lieT = 1; sitT = 0; begT = 0; bowT = 0; }
    const k5 = calm ? 1 : ease(dt, 5), k7 = calm ? 1 : ease(dt, 7);
    const was = P.sit + P.lie + P.beg + P.bow + P.drop;
    P.sit = lerp(P.sit, sitT, k5); P.lie = lerp(P.lie, lieT, k7); P.sleep = lerp(P.sleep, sleepT, k7);
    P.beg = lerp(P.beg, begT, k7); P.bow = lerp(P.bow, bowT, k7); P.drop = lerp(P.drop, dropT, k7); P.sad = lerp(P.sad, sadT, k5);
    if (Math.abs(P.sit + P.lie + P.beg + P.bow + P.drop - was) > 2e-4) active = true;
    {
      const k12 = calm ? 1 : ease(dt, 12), was2 = P.rollA + P.free + P.curl + P.pawUp + P.pawHigh + P.scr + P.tailUp + P.tailBack + P.side;
      if (rollNow != null) P.rollA = rollNow;
      else {
        if (Math.abs(P.rollA) > Math.PI) P.rollA -= Math.sign(P.rollA) * Math.PI * 2;   // ひとまわり した あと（−2π）は 0 と 同じ
        P.rollA = lerp(P.rollA, rollT, calm ? 1 : ease(dt, rollT ? 5 : 8)); if (Math.abs(P.rollA - rollT) < .002) P.rollA = rollT;
      }
      P.free = lerp(P.free, freeT, k7); P.curl = lerp(P.curl, curlT, k7); P.pawUp = lerp(P.pawUp, pawUpT, k12); P.pawHigh = lerp(P.pawHigh, pawHighT, k12);
      P.scr = lerp(P.scr, scrT, k12); P.tailUp = lerp(P.tailUp, tailUpT, k7); P.tailBack = lerp(P.tailBack, tailBackT, k7); P.side = lerp(P.side, sideT, k12);
      const was3 = P.groom + P.wipe; P.groom = lerp(P.groom, groomT, k12); P.wipe = lerp(P.wipe, wipeT, calm ? 1 : ease(dt, 20));
      if (Math.abs(P.rollA + P.free + P.curl + P.pawUp + P.pawHigh + P.scr + P.tailUp + P.tailBack + P.side - was2) > 2e-4 || scrT || sway || hop || lick > 0 && lick < 1
        || Math.abs(P.groom + P.wipe - was3) > 2e-4 || groomT || tailSway) active = true;
    }

    /* --- ベッドの 上・とぶ --- */
    const bed = room.bed, onBed = Math.hypot(P.u - bed.u, P.v - bed.v) < .7;
    const by0 = P.bedY; P.bedY = lerp(P.bedY, onBed ? .17 : 0, k7); if (Math.abs(P.bedY - by0) > 1e-4) active = true;
    let air = 0, crouch = 0, spinYaw = 0;
    if (P.jumpWait > 0){ P.jumpWait -= dt; if (P.jumpWait <= 0){ P.jumpWait = 0; P.jump = 0; } active = true; }
    else if (P.jump >= 0){
      P.jump += dt / P.jumpDur;
      const j = P.jump;
      if (j >= 1){ P.jump = -1; P.land = 1; P.spinning = false; }
      else {
        air = (j < .2 ? 0 : 2 * ((j - .2) / .8) * (1 - (j - .2) / .8)) * P.jumpH;
        crouch = calm ? 0 : j < .2 ? Math.sin(j / .2 * Math.PI / 2) : Math.max(0, 1 - (j - .2) * 7);
        if (P.spinning) spinYaw = Math.PI * 2 * smooth(clamp01((j - .15) / .75));
      }
      active = true;
    }
    if (P.land > 0){ P.land = Math.max(0, P.land - dt / .3); active = true; }
    if (rolled){ air = 0; crouch = 0; }
    /* --- 頭：カメラを 少し おう・かしげる・指の ほうへ --- */
    const toCam = angDiff(cam.yawFrom(P.u, P.v), P.yaw), resting = !walking && P.lie < .5 && look && P.drop < .3, kk = calm ? 1 : ease(dt, 5);
    P.lookAt = lerp(P.lookAt, resting && Math.abs(toCam) < 2 ? clamp(toCam, -.7, .7) : 0, kk);
    const elev = cam.elevFrom(P.u, PET_H * .8 + P.bedY, P.v);
    P.pitch = lerp(P.pitch, (pitchT != null ? pitchT : resting && Math.abs(toCam) < 1.6 ? -clamp(elev * .6, -.1, .34) : 0) + pitchAdd, kk);
    if (P.tilt >= 0){ P.tilt += dt; if (P.tilt >= 1) P.tilt = -1; else { rollAdd += .3 * Math.sin(Math.PI * P.tilt) * (Math.sin(now * 3.1) >= 0 ? 1 : 1); active = true; } }
    P.lean = lerp(P.lean, P.leanTo, kk);
    if (now > P.earAt && !calm && !g){ P.ear = .001; P.earAt = now + 4 + Math.random() * 6; }
    if (P.ear > 0){ P.ear += dt / .7; if (P.ear >= 1) P.ear = 0; active = true; }

    /* --- 置く・ほねを うごかす --- */
    const shake = P.shake ? Math.sin(now * 46) * .06 * P.shake : 0;
    if (P.shake) active = true;
    // ころがす：からだの 軸が よこに ずれず、よこむき・あおむけで からだと 頭が ゆかに のる ように 入れものを ずらす（pet/uchinoko3d.js の rollOffset）
    const ro = D3.rollOffset(m, P.rollA, P.lie, P.ro);
    P.g.position.set(P.u, 0, P.v); P.g.rotation.y = P.yaw + spinYaw + shake;
    m.position.set((ro.x + P.side) * S, P.bedY + (ro.y + hop) * S, 0); m.rotation.set(0, 0, P.rollA + sway + shake * .8); m.scale.setScalar(S);
    D3.posePet(m, now, dt, { sit:P.sit, lie:P.lie, sleep:P.sleep, happy, yaw:P.lookAt + yawAdd + .32 * P.lean, pitch:P.pitch, roll:rollAdd + .1 * P.lean, ear:P.ear, calm,
      dx:P.mv[0], dz:P.mv[1], dth:P.mv[2], air:air / S, crouch, land:calm ? 0 : P.land, beg:P.beg, paw:pawT, bow:P.bow, headDrop:P.drop, chew, mouth, eyes, wag, sad:P.sad, pant,
      free:P.free, curl:P.curl, pawUp:P.pawUp, pawHigh:P.pawHigh, scratch:P.scr, tailUp:P.tailUp, tailBack:P.tailBack, lick, tongue, headOff:ro.head,
      rolled:Math.abs(Math.sin(P.rollA / 2)), groom:P.groom, wipe:P.wipe, nib, tailSway });
    if (updateBall(dt)) active = true;
    if (happy || wag || chew || pawT && P.beg > .3) active = true;
    P.air = air;   // とんで いる 高さ（うちのこだけを 描く ときの 奥ゆきの はんいに つかう）
    return active;
  };

  /* うちのこの 点（3D）：足もと・頭の まんなか・口・頭の てっぺん */
  const hq = new T.Quaternion();
  P.points = out => {
    out.feet.set(P.u, P.bedY, P.v);
    if (out.mid) out.mid.set(P.u, PET_H * .5 + P.bedY, P.v);   // からだの まんなか（ゆかに 立った とき。とんでも 上げない＝アプリの わく・おやつ・ハートの 板を ゆらさない）
    const R = P.m && P.m.userData.rig3;
    if (!R){ out.head.set(P.u, PET_H * .7, P.v); out.mouth.copy(out.head); out.top.set(P.u, PET_H, P.v); return out; }
    R.head.updateWorldMatrix(true, false);
    R.head.getWorldPosition(out.head); R.head.getWorldQuaternion(hq);
    { const q = P.m.userData.size.mouth || MOUTH0; out.mouth.set(q[0], q[1], q[2]).multiplyScalar(P.S).applyQuaternion(hq).add(out.head); }
    out.top.copy(out.head); out.top.y += (P.m.userData.size.topY || .36) * P.S;
    return out;
  };
  P.petScene = P.g;
  P.dispose = () => {
    if (P.m){ D3.disposePet3D(P.m); P.g.remove(P.m); P.m = null; }
    dropBall();
    scene.remove(P.g);
  };
  return P;
}
export const PET = D3;
