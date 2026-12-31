/* ===== ボールの 道すじ（あそぶ → ボール・毛糸玉。2027-01-01） =====
 * オーナーの 声：「お椀に重なったり、クッションに埋もれて隠れる」「蹴ったボールが向いてる方向からしてあり得ない方に飛んでいく。壁に反射させるなど」。
 * 前は 行き先を おへやの でたらめな 点に して いたので、家具の 上・うしろに とまる ことも、うちのこの うしろへ とぶ ことも あった。
 *
 * ここは 計算だけ（画面・セーブ・乱数に さわらない。乱数は a・b で うけとる）。2D と 3D の どちらも 同じ 道すじを つかう（js_app.js の Ball が わたす）。
 * 場所は ぜんぶ ゆかの マス [u, v]。きまり：
 *   - ける むきは、うちのこ → ボール の むき（＝うちのこが むいて いる ほう）から TURN 度まで。かべに あたれば はねかえる
 *   - とまる ところは、家具・お皿・おきもの・ほかの 子に かさならない・その うしろに かくれない（eye＝見て いる むき で はかる）
 *   - うちのこは ボールの GAP 手前に 立って ボールを むく。ボールを からだで かくさない ほうを えらぶ
 * things＝よける もの：{ u, v, r, h, hr, y0, body, bed }
 *   r＝ゆかの 上の 半径（0＝あたらない）・h＝高さ・hr＝かくす 半径（なければ r）・y0＝かくす ところの 下の はし・body＝うちのこが よける 半径・bed＝うちのこが のれる
 * eye＝ゆかの 上の「見て いる 人の ほう」{ u, v }（長さ 1）と t＝見おろす 角の tan。場所で かわる とき（3D の カメラは 近い）は at(u, v, pet)＝うちのこが pet に いる とき、その マスから 見た { u, v, t } も
 * かえたら：node tools/ball_test.mjs */
const BallPath = {
  R:.19,        /* ボールの 半径（3D の 玉と 同じ。2D の 絵は これより 少し 小さい） */
  AIR:.05,      /* かべ・ものから あける すき間 */
  GAP:.66,      /* うちのこの まんなか から ボールまで */
  BODY:.5, PAD:.62,   /* うちのこが 家具・かべから はなれる きょり（src/room3d/director.js の BODY_R・WALL_PAD と 同じ） */
  WIDE:30,      /* ける むきの ばらつき（度。左右に） */
  TURN:52,      /* よける ときに まげて よい 角（度。左右に） */
  NEAR:.36, FAR:.66,  /* ころがる きょり（おへやの はばの 何倍か） */
  RUN:.42,            /* うちのこが おいかけて 走る きょりの めやす（おなじく）。前の「でたらめな 行き先」の ころと 同じ くらい */
  LOSE:.8,      /* はねかえる たびに のこりの きょりが 何倍に なるか */

  /* (u, v) から (du, dv)〈長さ 1〉へ len マス ころがす。{ at:[[u, v]…]（はじめ・はねかえった ところ・とまった ところ）, wall・hit＝かべ・ものに あたった 数 } */
  trace(n, things, u, v, du, dv, len){
    const lo = this.R + this.AIR, hi = n - lo, at = [[u, v]];
    let wall = 0, hit = 0;
    for (let i = 0; i < 9 && len > 1e-3; i++){
      let t = len, side = 0, th = null;
      const tu = du > 1e-9 ? (hi - u) / du : du < -1e-9 ? (lo - u) / du : Infinity, tv = dv > 1e-9 ? (hi - v) / dv : dv < -1e-9 ? (lo - v) / dv : Infinity;
      if (tu < t){ t = Math.max(0, tu); side = 1; }
      if (tv < t){ t = Math.max(0, tv); side = 2; }
      for (const o of things){
        if (!(o.r > 0)) continue;
        const R = o.r + this.R + this.AIR, x = u - o.u, y = v - o.v, b = x * du + y * dv, c = x * x + y * y - R * R;
        if (b >= 0 || c < -1e-6) continue;   /* はなれて いく・はじめから 中（ほかの 子が 上に 来た とき）：そのまま 出す */
        const q = b * b - c;
        if (q <= 0) continue;
        const s = Math.max(0, -b - Math.sqrt(q));
        if (s < t){ t = s; th = o; }
      }
      u += du * t; v += dv * t; len -= t;
      at.push([u, v]);
      if (th){
        const x = u - th.u, y = v - th.v, l = Math.hypot(x, y) || 1, k = 2 * (du * x + dv * y) / (l * l);
        du -= k * x; dv -= k * y;
        const m = Math.hypot(du, dv) || 1; du /= m; dv /= m;
        hit++;
      } else if (side){ if (side === 1) du = -du; else dv = -dv; wall++; }
      else break;
      len *= this.LOSE;
    }
    return { at, wall, hit };
  },
  /* そこに ボールを おけるか（かべの 中・ものに かさならない） */
  open(n, things, u, v){
    const lo = this.R + this.AIR - 1e-6;
    return u >= lo && v >= lo && u <= n - lo && v <= n - lo && things.every(o => !(o.r > 0) || Math.hypot(u - o.u, v - o.v) >= o.r + this.R + this.AIR - 1e-6);
  },
  /* ものの うしろに かくれて 見えないか：ボールから 見て いる 人の ほうへ のばした 線が、ものの 高さより 下を とおる */
  hidden(things, eye, u, v, pet){
    const e = eye.at ? eye.at(u, v, pet || { u, v }) : eye;
    return things.some(o => {
      const r = o.hr || o.r, x = o.u - u, y = o.v - v, s = x * e.u + y * e.v, p = Math.abs(x * e.v - y * e.u);
      if (p >= r + this.R * .5 || s + r <= 0) return false;
      return this.R + Math.max(0, s - r) * e.t < o.h && this.R + (s + r) * e.t > (o.y0 || 0);
    });
  },
  /* ボール (u, v) を おいかけて 立つ ところ：まわりを 15° ずつ 見て、来た むきの まま・ボールを かくさない・よこから 見える・つぎに ける 先が あいて いる ところ。{ u, v, cost } か null */
  stand(n, things, eye, from, u, v){
    let best = null;
    const l = Math.hypot(u - from.u, v - from.v) || 1, au = (u - from.u) / l, av = (v - from.v) / l;
    for (let i = 0; i < 24; i++){
      const w = i * Math.PI / 12, fu = Math.sin(w), fv = Math.cos(w), pu = u - fu * this.GAP, pv = v - fv * this.GAP;   /* f＝うちのこ → ボール */
      if (pu < this.PAD || pv < this.PAD || pu > n - this.PAD || pv > n - this.PAD) continue;
      if (things.some(o => o.body > 0 && Math.hypot(pu - o.u, pv - o.v) < o.body + this.BODY)) continue;
      let cost = this.see(eye, fu, fv) + 2.4 * (1 - (fu * au + fv * av)) + (things.some(o => o.bed && Math.hypot(pu - o.u, pv - o.v) < o.r + .3) ? 1.5 : 0);
      if (best && cost >= best.cost) continue;
      cost += this.tight(n, things, u, v, fu, fv);
      if (!best || cost < best.cost) best = { u:pu, v:pv, cost };
    }
    return best;
  },
  /* (u, v) から f の ほうへ けった ときの せまさ：なにかに あたるまで 2.2マス より 短い ぶん。すぐ（.8マスまでで）あたる ところは とくに 大きく＝けった とたんに うしろへ もどって くる */
  tight(n, things, u, v, fu, fv){ const p = this.trace(n, things, u, v, fu, fv, 2.2).at, d = Math.hypot(p[1][0] - u, p[1][1] - v); return Math.max(0, 2.2 - d) * 2.6 + Math.max(0, .8 - d) * 12; },
  /* うちのこが f を むいて ボールの 手前に いる ときの 見え方：からだが ボールを かくす（うしろむき）ほど 大きく、まよこ・こちらむきは 小さく */
  see(eye, fu, fv){
    const to = fu * eye.u + fv * eye.v, side = Math.abs(fu * eye.v - fv * eye.u);
    return Math.max(0, -.15 - to) * 14 + Math.max(0, .55 - side) * 3;
  },
  /* はじめの ボールを おく ところ（うちのこの 近く・見える ところ）。a・b＝1つめの ける むき と 強さの 乱数（左右も a で きめる） */
  drop(n, things, eye, pet, a, b){
    const list = [], hu = eye.v, hv = -eye.u, want = a < .5 ? -1 : 1;
    for (const d of [1, .82, 1.2, 1.5, 1.9]) for (let i = 0; i < 24; i++){
      const w = i * Math.PI / 12, fu = Math.sin(w), fv = Math.cos(w), u = pet.u + fu * d, v = pet.v + fv * d;
      if (!this.open(n, things, u, v)) continue;
      list.push({ u, v, cost:this.see(eye, fu, fv) + Math.abs(d - 1) * 3 + ((fu * hu + fv * hv) * want < 0 ? 1 : 0) + (this.hidden(things, eye, u, v, pet) ? 20 : 0) + this.tight(n, things, u, v, fu, fv) });
    }
    list.sort((p, q) => p.cost - q.cost);
    let best = null;
    for (const p of list.slice(0, 8)){ const c = p.cost + .5 * this.kick(n, things, eye, pet, p, a, b).cost; if (!best || c < best.cost) best = { u:p.u, v:p.v, cost:c }; }
    if (best) return best;
    /* まわりが ものだらけ：ゆかの あいて いる ところの うち いちばん ちかい マス */
    for (let i = 0; i <= n * 4; i++) for (let j = 0; j <= n * 4; j++){
      const u = i / 4, v = j / 4, c = Math.abs(Math.hypot(u - pet.u, v - pet.v) - 1);
      if (this.open(n, things, u, v) && (!best || c < best.cost)) best = { u, v, cost:c };
    }
    return best || { u:clamp(pet.u, this.R, n - this.R), v:clamp(pet.v, this.R, n - this.R), cost:99 };
  },
  /* ける：pet＝うちのこ・ball＝ボールの マス、a・b＝乱数（0〜1。むき・強さ）。
     { at＝道すじの 点, to＝とまる マス, stand＝うちのこが つぎに 立つ マス, turn＝むいて いる ほうから 何度 か, wall, hit, cost } */
  kick(n, things, eye, pet, ball, a, b){
    let fu = ball.u - pet.u, fv = ball.v - pet.v;
    const l = Math.hypot(fu, fv);
    if (l > 1e-6){ fu /= l; fv /= l; } else { fu = eye.v; fv = -eye.u; }
    const hu = eye.v, hv = -eye.u, side = fu * hu + fv * hv, RAD = Math.PI / 180;
    const base = (a * 2 - 1) * this.WIDE, len = n * (this.NEAR + b * (this.FAR - this.NEAR)), run = n * this.RUN;
    let best = null;
    for (let i = 0; i < 27; i++){
      const turn = base + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 8;
      if (Math.abs(turn) > this.TURN) continue;
      const s = Math.sin(turn * RAD), c = Math.cos(turn * RAD), du = fu * c - fv * s, dv = fu * s + fv * c;
      for (const k of [1, .8, 1.25, .62, 1.55]){
        const p = this.trace(n, things, ball.u, ball.v, du, dv, len * k), e = p.at[p.at.length - 1];
        let cost = Math.abs(turn - base) / 16 + Math.abs(k - 1) * 1.5 + p.hit * 8 + (p.wall ? .8 + (p.wall - 1) * 2 : 0);
        if (p.at.length > 2){   /* けった とたんに はねかえらない・そのまま うしろへ もどらない（まえへ とんだ ように 見えない） */
          const d = Math.hypot(p.at[1][0] - ball.u, p.at[1][1] - ball.v);
          cost += Math.max(0, 1 - d) * 7 + (d < .05 ? 40 : 0) + (d < .5 && (e[0] - ball.u) * fu + (e[1] - ball.v) * fv < 0 ? 20 : 0);
        }
        if (!this.open(n, things, e[0], e[1])) cost += 60;
        if (this.hidden(things, eye, e[0], e[1])) cost += 25;
        for (const x of [e[0], n - e[0], e[1], n - e[1]]) cost += Math.max(0, 1.1 - x) * 3.5;   /* かべぎわ・すみに とまらない（つぎに ける 先が なくなる） */
        if (side * (du * hu + dv * hv) < 0) cost += 3;   /* 2D の よこむきの 絵で、顔と ぎゃくの ほうへ とばない */
        for (let j = 2; j < p.at.length; j++) if (segDist(pet.u, pet.v, p.at[j - 1], p.at[j]) < this.BODY + this.R) cost += 12;   /* はねかえって うちのこを とおりぬけない */
        if (best && cost >= best.cost) continue;   /* 立つ ところを さがす 前に（こまかい 計算を へらす） */
        const st = this.stand(n, things, eye, pet, e[0], e[1]);
        if (st && eye.at && this.hidden(things, eye, e[0], e[1], st)) cost += 25;   /* うちのこが 着いて カメラが おちついた ときにも 見える */
        cost += st ? st.cost + Math.max(0, run - Math.hypot(st.u - pet.u, st.v - pet.v)) * 4 : 40;   /* おいかけっこに なる だけ はなれる */
        if (!best || cost < best.cost) best = { at:p.at, to:{ u:e[0], v:e[1] }, stand:st, turn, wall:p.wall, hit:p.hit, cost };
      }
    }
    if (!best.stand) best.stand = this.stand(n, [], eye, pet, best.to.u, best.to.v) || { u:pet.u, v:pet.v, cost:0 };   /* 立つ ところが ない（ものだらけ）：かべだけ 見て えらぶ */
    return best;
  },
};
/* 点 (x, y) と 線分 p–q の きょり */
function segDist(x, y, p, q){
  const dx = q[0] - p[0], dy = q[1] - p[1], l = dx * dx + dy * dy, t = l > 0 ? clamp(((x - p[0]) * dx + (y - p[1]) * dy) / l, 0, 1) : 0;
  return Math.hypot(x - p[0] - dx * t, y - p[1] - dy * t);
}
