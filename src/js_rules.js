/* ===== rules: what happens to the save, without the screen =====
   The same file runs on the LINE server (tools/build_server.py puts it into game.js), so nothing here may touch the page.
   - Every function takes the save (`st`) it changes, and returns what happened as a list of events (`ev`)
     that the screen turns into popups, toasts and words (js_app.js / js_features.js: playEvents).
   - Time, the calendar day and chance all come from Clock. The home-screen and Claude versions use this device's clock;
     the LINE server uses its own clock (Japan time) and random numbers, and the LINE screen follows the server's clock. */
const Clock = {
  now(){ return Date.now(); },
  /* the calendar day of a time, YYYY-MM-DD (here: this device's local date) */
  dayKey(t){
    const d = t == null ? new Date(this.now()) : (t instanceof Date ? t : new Date(t));
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  },
  rand(){ return Math.random(); },
};
const now = () => Clock.now();
function dayKey(t){ return Clock.dayKey(t); }
/* a Date at local midnight of a YYYY-MM-DD day: its getMonth()/getDate() are that day's, in any time zone */
function dateOfDay(key){ const [Y, M, D] = String(key).split('-').map(Number); return new Date(Y, M - 1, D); }
/* "today" on the rules' clock, as a Date for month/day checks (seasons, events) */
const clockDate = () => dateOfDay(dayKey());
/* shift a YYYY-MM-DD key by whole calendar days (pure date arithmetic, no time zone) */
function keyShift(key, k){
  const [Y, M, D] = key.split('-').map(Number), d = new Date(Date.UTC(Y, M - 1, D + k));
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
}
const keyDiff = (a, b) => { const p = k => { const [Y, M, D] = k.split('-').map(Number); return Date.UTC(Y, M - 1, D); }; return Math.round((p(b) - p(a)) / 864e5); };
const daysBetween = (a, b) => Math.floor((new Date(dayKey(b)) - new Date(dayKey(a))) / 864e5);
const isDayKey = k => typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k);
const mdOfKey = k => { const [, M, D] = k.split('-').map(Number); return `${M}/${D}`; };
function hashStr(s){ let h = 2166136261; for (let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed){
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function levelInfo(love){
  let lv = 1, acc = 0, need = 20;
  while (lv < MAX_LV && love >= acc + need){ acc += need; lv++; need = 20 + (lv - 1) * 5; }
  const max = lv >= MAX_LV;
  return { lv, into:max ? need : love - acc, need, max };
}
function newState(pet, t = now()){
  return { v:1, pet, stats:{ full:72, mood:78, love:0 }, counts:{ meals:0, treats:0, pets:0, plays:0 }, recentTreats:[], last:t, created:t, updated:t };
}
function breedLabel(p){
  const b = BREED_BY_ID[p.breedId];
  const bn = b ? b.ja : '';
  if (!p.colorName) return bn;
  return p.colorName.includes(bn) ? p.colorName : p.colorName + 'の' + bn;
}
function eventTreat(e){ return Object.assign({ line:e.hello, ev:e.id, evJa:e.ja }, EVENT_TREAT_STATS, e.treat); }

/* ----- 多頭飼い（2026-12-14。docs/TATOU_DESIGN.md）-----
   セーブの いちばん上（pet・stats・counts・tricks…）は 1ぴきめ（はじめに むかえた 子。番号 no は 1）の まま。2ひきめ・3びきめは st.kids に
   { no, pet, stats, counts, recentTreats, tricks, trickDay, last, since, milestones }（KID_KEYS。since は うちに きた 時刻）。
   1ぴきだけの セーブは kids を 持たない＝前と 同じ 形・同じ ルール。
   おせわは who（その子の no）で えらぶ：Rules.act が その子の「見かた」（kidView：KID_KEYS だけ その子の もの・ほかは おうちの もの）を
   作って いつもの ルールに わたし、おわったら もどす（kidBack）。
   なかよしLv・メーター・げい・おやつは その子ごと。きせかえ・もようがえ・おへやの ひろさ・2ひきめ／3びきめは おうちで いちばん なかよしの 子の Lv（homeLv）
   （2026-12-14 オーナー決定「1ぴきずつ」）。おねがい・スタンプ・れんぞく・アルバム・おみやげ・季節・パズル・ランの 回数は おうちで 1つ */
const KID_LV = [20, 50];   /* 2ひきめ・3びきめを むかえられる なかよしLv（なかよしコンビ・かぞく） */
const KID_MAX = 3;         /* いっしょに くらせる 数（いちばん上の 子も 入れて） */
const KID_KEYS = ['pet','stats','counts','recentTreats','tricks','trickDay','last','since','milestones'];
const KID_STATS = { full:72, mood:78 };   /* 新しく きた 子の おなか・ごきげん（newState と 同じ） */
const rootOf = st => (st && st._root) || st;
const kidsOf = st => { const r = rootOf(st); return r && Array.isArray(r.kids) ? r.kids : []; };
/* その子の 見かた。who が 1（なし）なら セーブ そのもの。いない 子なら null */
function kidView(st, who){
  const r = rootOf(st);
  if (who == null || who === 1) return r;
  const k = kidsOf(r).find(x => x.no === who);
  if (!k) return null;
  const v = {};
  for (const key of Object.keys(r)) if (key !== 'kids' && KID_KEYS.indexOf(key) < 0) v[key] = r[key];
  for (const key of KID_KEYS) if (key in k) v[key] = k[key];
  Object.defineProperty(v, '_root', { value:r });
  Object.defineProperty(v, '_kid', { value:k });
  return v;
}
/* 見かたで かわった ものを もどす（その子の ものは その子へ、ほかは おうちへ。ルールが 入れかえた 配列〈アルバム・おねがい〉も） */
function kidBack(v){
  if (!v || !v._kid) return;
  for (const key of Object.keys(v)) (KID_KEYS.indexOf(key) >= 0 ? v._kid : v._root)[key] = v[key];
}
/* うちに きた 時刻（いちばん上の 子は created） */
const arrivedAt = st => (st && st._kid ? st.since : st && st.created) || 0;
/* おうちで いちばん なかよしの 子の Lv（1ぴきだけなら その子の Lv） */
function homeLv(st){
  const r = rootOf(st);
  let lv = levelInfo(r.stats.love).lv;
  for (const k of kidsOf(r)) lv = Math.max(lv, levelInfo(k.stats.love).lv);
  return lv;
}
/* おうちの おへやの ひろさ（N×N の N）：いちばん なかよしの 子の Lv と、いっしょに くらす 子の 数から（js_data3.js の roomSize） */
const roomOf = st => roomSize(homeLv(st), 1 + kidsOf(st).length);
/* いっしょに くらせる 数（homeLv から） */
const kidSlots = lv => Math.min(KID_MAX, 1 + KID_LV.filter(l => lv >= l).length);
/* みんな（いちばん上の 子が さき・あとは 番号の じゅん）：{ no, pet, stats, … } の 見かた */
function petsOf(st){ const r = rootOf(st); return [r].concat(kidsOf(r).map(k => kidView(r, k.no))); }
const noOf = st => st && st._kid ? st._kid.no : 1;

const RESCUE_EVERY = 7;
const TRICK_LOVE_A_DAY = 10;
const STROKE_MAX = 12;       /* なでなでのなかよし：たまる上限（回分）と、1回分がたまる分数 */
const STROKE_MINUTES = 3;

/* ----- パズル「おやつならべ」（「あそぶ」の中の 小さな ミニゲーム。2026-11-15 オーナー決定） -----
   6×6・おやつ5しゅるい・12手。同じ おやつを たて・よこに 3つ以上 そろえて けし、GOAL こ けしたら クリア。
   盤と 落ちてくる おやつは たね（seed）だけで決まるので、サーバーは 画面から「たね・手順」だけを うけとって 再生し、
   クリアしたか と 点数を ここで決める（画面から 点数や 回数を うけとらない）。ライフ・時間切れは ない。
   ほうびは クリアしたか だけで決め（点数では かえない）、1日 PER_DAY 回まで（そのあとも あそべる） */
const PUZZLE = { w:6, kinds:5, moves:12, goal:54, perDay:3, love:2, mood:5, leftBonus:30, bestMax:1e6 };
const Puzzle = {
  /* つぎの 1回の たね：子と、これまでに あそんだ回数から（あそぶたびに かわる。サーバーの セーブと 画面の 写しで 同じ） */
  seed(st){ const z = st && st.puzzle; return hashStr('pz:' + ((st && st.created) || 0) + ':' + ((z && z.games) || 0)); },
  start(seed){
    const g = { seed:seed >>> 0, r:rng(seed >>> 0), b:[], left:PUZZLE.moves, got:0, score:0, end:false, clear:false };
    this.fill(g);
    return g;
  },
  /* そろっている ところが なく、うごかせる手が ある 盤（はじめと、手が なくなったとき） */
  fill(g){
    const W = PUZZLE.w;
    for (let guard = 0; guard < 50; guard++){
      const b = [];
      for (let i = 0; i < W * W; i++){
        let k, tries = 0;
        do { k = Math.floor(g.r() * PUZZLE.kinds); tries++; }
        while (tries < 20 && ((i % W >= 2 && b[i - 1] === k && b[i - 2] === k) || (i >= 2 * W && b[i - W] === k && b[i - 2 * W] === k)));
        b.push(k);
      }
      g.b = b;
      if (this.hasMove(b)) return;
    }
  },
  /* そろっている マス（小さい じゅん） */
  lines(b){
    const W = PUZZLE.w, hit = new Set();
    for (let a = 0; a < W; a++){
      for (const vert of [false, true]){
        let run = 1;
        for (let k = 1; k <= W; k++){
          const i = vert ? k * W + a : a * W + k, j = vert ? (k - 1) * W + a : a * W + k - 1;
          if (k < W && b[i] >= 0 && b[i] === b[j]) run++;
          else {
            if (run >= 3) for (let m = k - run; m < k; m++) hit.add(vert ? m * W + a : a * W + m);
            run = 1;
          }
        }
      }
    }
    return [...hit].sort((x, y) => x - y);
  },
  /* 手の 番号：マス a と その右（a×2）・その下（a×2＋1） */
  pair(code){
    const W = PUZZLE.w;
    if (!Number.isInteger(code) || code < 0 || code >= 2 * W * W) return null;
    const a = code >> 1;
    if (code & 1) return a + W < W * W ? [a, a + W] : null;
    return a % W < W - 1 ? [a, a + 1] : null;
  },
  code(i, j){
    const W = PUZZLE.w, a = Math.min(i, j), d = Math.abs(i - j);
    if (d === 1 && a % W < W - 1) return a * 2;
    if (d === W) return a * 2 + 1;
    return -1;
  },
  swapped(b, i, j){ const c = b.slice(); const t = c[i]; c[i] = c[j]; c[j] = t; return c; },
  hasMove(b){
    for (let c = 0; c < 2 * PUZZLE.w * PUZZLE.w; c++){
      const p = this.pair(c);
      if (p && this.lines(this.swapped(b, p[0], p[1])).length) return true;
    }
    return false;
  },
  /* 1手。そろわない手は null（なにも かわらず、手も へらない）。そろえば 画面が うごかすための だんかいを返す */
  move(g, code){
    const W = PUZZLE.w;
    const p = g.end ? null : this.pair(code);
    if (!p) return null;
    const b = this.swapped(g.b, p[0], p[1]);
    if (!this.lines(b).length) return null;
    const steps = [];
    g.left--;
    for (let chain = 1; ; chain++){
      const hit = this.lines(b);
      if (!hit.length) break;
      const pts = hit.length * 10 * chain;
      g.got += hit.length; g.score += pts;
      for (const i of hit) b[i] = -1;
      const fall = [], add = [];
      for (let x = 0; x < W; x++){
        let to = W - 1;
        for (let y = W - 1; y >= 0; y--){
          const i = y * W + x;
          if (b[i] < 0) continue;
          const t = to * W + x;
          if (t !== i){ b[t] = b[i]; b[i] = -1; fall.push([i, t]); }
          to--;
        }
        for (let y = to; y >= 0; y--){ const k = Math.floor(g.r() * PUZZLE.kinds); b[y * W + x] = k; add.push([y * W + x, k, to + 1]); }
      }
      steps.push({ hit, pts, chain, fall, add });
    }
    g.b = b;
    if (g.got >= PUZZLE.goal){ g.end = true; g.clear = true; g.score += g.left * PUZZLE.leftBonus; }
    else if (g.left <= 0) g.end = true;
    else if (!this.hasMove(b)){ this.fill(g); steps.push({ shuffle:true }); }
    return steps;
  },
  /* たねと 手順を 頭から 再生する（サーバーも 端末も ここだけで クリアと 点数を 決める）。そろわない手や 多すぎる手が あれば null */
  replay(seed, moves){
    if (!Array.isArray(moves) || moves.length > PUZZLE.moves) return null;
    const g = this.start(seed);
    for (const c of moves) if (g.end || !this.move(g, c)) return null;
    return { end:g.end, clear:g.clear, score:g.score, got:g.got, used:PUZZLE.moves - g.left };
  },
};

/* ----- うちのこラン（3D の レース。2026-11-22 P3。docs/RUN_DESIGN.md 6章） -----
   ゲームは 画面の 中（src/run/）で 自動で 前に すすみ、さいごまで 走れば かならず ゴールする。ここに くるのは ゴールした ときだけ
   （コース・タイム〈ミリ秒〉・ミスの 数・順位）。ほうびは ゴールしたか だけで（順位・タイムでは かえない）、1日 perDay 回まで・パズルとは べつ。
   min は そのコースの いちばん はやい タイム（レースは ずっと ダッシュ、アジリティは ミスなしで いちばん はやい 走りの シミュレーション＝tools/run/run_min.mjs が 確かめる）。
   これより はやい タイムは ありえないので、さいこう記録は min に 切る（ランキングは 作らない。自分の 記録だけ）。
   アジリティ（2026-11-22 P4）の タイムは 合計（走った タイム＋ミス×5秒）。わざと ミスして はやく 走っても 合計は min より おそい（run_min.mjs）。 */
const RUN = {
  perDay:3, love:2, mood:5, maxMs:3600e3,
  courses:{
    park:{ mode:'race', ja:'こうえん', min:29620 },
    beach:{ mode:'race', ja:'うみべ', min:29130 },
    forest:{ mode:'race', ja:'もり', min:31480 },
    'first-field':{ mode:'agility', ja:'はじめての ひろば', min:21580 },
    zigzag:{ mode:'agility', ja:'ジグザグ', min:23280 },
    balance:{ mode:'agility', ja:'バランス', min:26300 },
    'hill-field':{ mode:'agility', ja:'おかの ひろば', min:17420 },
  },
};
const runSec = ms => (Math.round(ms / 10) / 100).toFixed(2) + '秒';

const Rules = {
  /* おなか・ごきげんは、前に計算した時刻（last）からの時間で減る */
  decay(st, t = now()){
    if (!st) return;
    const hrs = Math.max(0, (t - (st.last || t)) / 3.6e6);
    const s = st.stats;
    s.full = clamp(s.full - hrs * 8, 0, 100);
    s.mood = clamp(s.mood - hrs * 5 - (s.full < 25 ? hrs * 4 : 0), 0, 100);
    st.last = t;
  },
  lv(st){ return levelInfo(st.stats.love).lv; },
  isCat(st){ return !!st && st.pet.species === 'cat'; },
  wear(st){
    if (!st.pet.wear){ st.pet.wear = wearFrom(st.pet); delete st.pet.acc; }
    for (const k of ['head','face','neck']){
      const v = st.pet.wear[k];
      if (hasId(WEAR_RENAMED, v)) st.pet.wear[k] = WEAR_RENAMED[v];
      else if (!hasId(WEAR_BY_ID, v)) st.pet.wear[k] = null;
    }
    return st.pet.wear;
  },
  /* きせかえ・もようがえ は おうちで いちばん なかよしの 子の Lv で ひらく（多頭飼い。1ぴきだけなら その子の Lv） */
  homeLv(st){ return homeLv(st); },
  wearOwned(st, w, lv = homeLv(st)){ return w.ev ? st.events.got.includes(w.id) : lv >= w.lv; },
  /* the treats that can be given today: this pet's, plus the season's own treat during an event */
  treatList(st){
    const base = TREATS[st.pet.species] || TREATS.dog;
    const ev = activeEvent();
    return ev ? [eventTreat(ev)].concat(base) : base;
  },

  /* ----- album ----- */
  addAlbum(st, k, ti, su, ic, t){
    st.album.unshift({ t:t || now(), k, ti, su:su || '', ic:ic || k });
    st.album.sort((a, b) => b.t - a.t);
    if (st.album.length > 300) st.album.length = 300;
  },
  first(st, key, ti, su, ic){
    if (st.firsts[key]) return false;
    st.firsts[key] = true;
    this.addAlbum(st, 'first', ti, su, ic);
    return true;
  },
  gainLove(st, n, ev){
    const before = levelInfo(st.stats.love).lv;
    st.stats.love = Math.round((st.stats.love + n) * 10) / 10;
    const after = levelInfo(st.stats.love).lv;
    if (after > before){
      for (let lv = before + 1; lv <= after; lv++){
        const t = TITLES.find(([l]) => l === lv);
        if (lv <= 5 || lv % 5 === 0 || t) this.addAlbum(st, 'lv', `なかよしLv ${lv}`, t ? `あたらしい関係「${t[1]}」` : `${st.pet.name}と さらになかよくなった`, 'lv');
      }
      ev.push({ k:'lv', lv:after, before });
      this.kidOpen(st, ev);
    }
  },
  /* 2ひきめ・3びきめを むかえられるように なった（おうちで いちばん なかよしの 子が Lv20・Lv50）ことを 1回だけ 知らせる。
     しるしは firsts.k2・k3（おうちで 1つ）。もう その 数 いれば 知らせずに しるしだけ */
  kidOpen(st, ev){
    const r = rootOf(st);
    if (!r.firsts || typeof r.firsts !== 'object') return;
    const n = kidSlots(homeLv(r)), have = 1 + kidsOf(r).length;
    for (let k = 2; k <= n; k++){
      if (r.firsts['k' + k]) continue;
      r.firsts['k' + k] = true;
      if (have < k) ev.push({ k:'kidOpen', n:k });
    }
  },
  /* 2ひきめ・3びきめを むかえる（p.pet：名前・みため。サーバーは cleanPet を とおした もの）。新しい 子は おなか・ごきげん 72・78、なかよし 0。
     番号は いままでで いちばん 大きい 番号の つぎ。アルバムに「うちのこになった日」 */
  kid(st, p, ev){
    const r = rootOf(st), ks = kidsOf(r);
    if (1 + ks.length >= kidSlots(homeLv(r))) return { ok:false, why:'locked' };
    const pet = p.pet && typeof p.pet === 'object' && !Array.isArray(p.pet) ? JSON.parse(JSON.stringify(p.pet)) : null;
    if (!pet) return { ok:false, why:'bad' };
    const t = now(), no = ks.reduce((m, k) => Math.max(m, k.no), 1) + 1;
    const k = fixKid({ no, pet:Object.assign(pet, { wear:pet.wear || { head:null, face:null, neck:null } }), stats:{ full:KID_STATS.full, mood:KID_STATS.mood, love:0 },
      counts:{}, recentTreats:[], tricks:{}, trickDay:{ day:null, love:0 }, last:t, since:t, milestones:{} });
    if (!k) return { ok:false, why:'bad' };
    r.kids = ks.concat([k]);
    this.addAlbum(r, 'home', `${k.pet.name}が うちのこになった日`, breedLabel(k.pet), 'home', t);
    ev.push({ k:'kid', no, who:no });
    return { ok:true, no };
  },

  /* ----- きょうのおねがい ----- */
  genDaily(st, day){
    /* おねがいは おうちで 1つ（だれの おせわでも かなう）。おやつは いちばん上の 子の 種類と Lv、きせかえ・もようがえは おうちの Lv（1ぴきだけなら 前と 同じ） */
    st = rootOf(st);
    const r = rng(hashStr(day + ':' + (st.created || 0)));
    const lv = this.lv(st), hl = homeLv(st);
    const unlocked = (TREATS[st.pet.species] || []).filter(t => t.lv <= lv);
    const pool = [
      () => ({ type:'meal', n:2 }),
      () => r() < .5 ? { type:'treat', n:1 + (r() < .4 ? 1 : 0) } : { type:'treatId', n:1, id:unlocked[Math.floor(r() * unlocked.length)].id },
      () => ({ type:'play', n:2 + (r() < .4 ? 1 : 0) }),
      () => ({ type:'pet', n:[10, 12, 15, 20][Math.floor(r() * 4)] }),
      () => ({ type:'trick', n:2 + (r() < .3 ? 1 : 0) }),
    ];
    if (hl >= 2) pool.push(() => ({ type:'dress', n:1 }));
    if (hl >= 4) pool.push(() => ({ type:'room', n:1 }));
    const list = [], used = new Set();
    let guard = 0;
    while (list.length < 3 && guard++ < 50){
      const i = Math.floor(r() * pool.length);
      if (used.has(i)) continue;
      used.add(i);
      list.push(Object.assign({ got:0, done:false }, pool[i]()));
    }
    return { day, list, all:false };
  },
  /* おたすけのおねがい: exactly one missed calendar day can be bridged, once every RESCUE_EVERY days */
  lastRescueDay(st){ const m = st.rescued.slice().sort().pop(); return m ? keyShift(m, 1) : null; },
  rescueReady(st, d = dayKey()){ const l = this.lastRescueDay(st); return !l || keyDiff(l, d) >= RESCUE_EVERY; },
  nextRescueDay(st){ const l = this.lastRescueDay(st); return l ? keyShift(l, RESCUE_EVERY) : null; },
  gapOfOne(st, d = dayKey()){ return st.streak.n > 0 && st.streak.last === keyShift(d, -2); },
  rescueOpen(st, d = dayKey()){
    if (st.streak.saved && st.streak.saved.day === d) return true;
    return this.gapOfOne(st, d) && this.rescueReady(st, d);
  },
  genRescue(st, d){
    const r = rng(hashStr('rescue:' + d + ':' + (st.created || 0)));
    const used = new Set(st.daily.list.map(x => x.type === 'treatId' ? 'treat' : x.type));
    const pool = [{ type:'pet', n:25 }, { type:'play', n:3 }, { type:'trick', n:3 }, { type:'meal', n:2 }, { type:'treat', n:2 }].filter(x => !used.has(x.type));
    const c = pool.length ? pool[Math.floor(r() * pool.length)] : { type:'pet', n:30 };
    return Object.assign({ got:0, done:false, rescue:true }, c);
  },
  streakInfo(st){
    const t = dayKey(), L = st.streak.last;
    if (st.streak.saved && st.streak.saved.day === t && !(st.daily && st.daily.rescue && st.daily.rescue.done)) return { n:st.streak.saved.n, pinch:true };
    if (L === t || L === keyShift(t, -1)) return { n:st.streak.n, pinch:false };
    if (isDayKey(L) && L > t) return { n:st.streak.n, pinch:false };   /* 時計が もどった日（下の reqComplete） */
    if (this.rescueOpen(st, t)) return { n:st.streak.n, pinch:true };
    return { n:0, pinch:false };
  },
  ensureDaily(st){
    const d = dayKey();
    if (!st.daily || st.daily.day !== d) st.daily = this.genDaily(st, d);
    if (!st.daily.rescue && this.rescueOpen(st, d)) st.daily.rescue = this.genRescue(st, d);
    return st.daily;
  },
  reqLeft(st){
    this.ensureDaily(st);
    const open = st.daily.list.filter(r => !r.done).length;
    return open + (st.daily.rescue && !st.daily.rescue.done && this.streakInfo(st).pinch ? 1 : 0);
  },
  bridgeStreak(st, prevN, d){
    const y = keyShift(d, -1);
    st.streak.n = prevN + 1;
    st.streak.last = d;
    st.streak.best = Math.max(st.streak.best || 0, st.streak.n);
    delete st.streak.saved;
    if (!st.rescued.includes(y)) st.rescued.push(y);
    this.addAlbum(st, 'stamp', `れんぞく記録を つないだ！（${st.streak.n}日）`, 'おたすけのおねがいで、おやすみの日を つないだよ', 'rescue');
  },
  rescueComplete(st, r, ev){
    st.stats.mood = clamp(st.stats.mood + 5, 0, 100);
    this.gainLove(st, 5, ev);
    const d = st.daily.day;
    if (st.daily.all && st.streak.saved && st.streak.saved.day === d){
      this.bridgeStreak(st, st.streak.saved.n, d);
      ev.push({ k:'rescue', bridged:true });
    } else ev.push({ k:'rescue', bridged:false });
  },
  reqComplete(st, r, ev){
    st.stats.mood = clamp(st.stats.mood + 5, 0, 100);
    this.gainLove(st, 4, ev);
    ev.push({ k:'req' });
    if (st.daily.list.every(x => x.done) && !st.daily.all){
      st.daily.all = true;
      const d = st.daily.day;
      if (!st.stamps.includes(d)) st.stamps.push(d);
      const y = keyShift(d, -1), prevN = st.streak.n, last = st.streak.last;
      /* 端末の日付が 前の日に もどった（西への旅行・時計を手で変えた）：れんぞくは そのまま。1〜2日 先なら last も そのまま
         （時計が もどったときに 同じ日を 2回 数えない）、もっと先なら 前の時計が まちがっていたので きょうから つづける（診断 3-4） */
      const ahead = isDayKey(last) ? keyDiff(d, last) : 0;
      const saved = st.streak.saved && st.streak.saved.day === d ? st.streak.saved : null;
      let bridged = false, waiting = false;
      if (last === y) st.streak.n = prevN + 1;
      else if (last === d){
        st.streak.n = prevN;
        /* まっている れんぞく（引っこしコードで 運んだ ピンチの日など）：おたすけが 済んでいれば つなぐ */
        if (saved && st.daily.rescue){
          if (st.daily.rescue.done){ this.bridgeStreak(st, saved.n, d); bridged = true; }
          else waiting = true;
        }
      }
      else if (ahead > 0) st.streak.n = prevN;
      else if (last === keyShift(d, -2) && prevN > 0 && this.rescueReady(st, d)){
        if (st.daily.rescue && st.daily.rescue.done){ this.bridgeStreak(st, prevN, d); bridged = true; }
        else { st.streak.saved = { n:prevN, day:d }; st.streak.n = 1; waiting = true; }
      } else st.streak.n = 1;
      st.streak.last = ahead > 0 && ahead <= 2 ? last : d;
      st.streak.best = Math.max(st.streak.best || 0, st.streak.n);
      this.gainLove(st, 10, ev);
      if (!this.first(st, 'daily', 'はじめて おねがいを ぜんぶかなえた', 'スタンプカードに 1こめのスタンプ', 'stamp')){
        const total = st.stamps.length;
        if (st.streak.n !== prevN && [3, 7, 14, 30, 50, 100, 200, 365].includes(st.streak.n)) this.addAlbum(st, 'stamp', `おねがい${st.streak.n}日れんぞく！`, 'まいにち ありがとう', 'stamp');
        else if (total % 10 === 0) this.addAlbum(st, 'stamp', `スタンプが${total}こに！`, 'たくさん かなえてくれたね', 'stamp');
      }
      ev.push({ k:'all', bridged, waiting });
    }
  },
  /* a care action counts toward today's requests and the album's firsts */
  track(st, type, data, ev){
    data = data || {};
    this.ensureDaily(st);
    const reqs = st.daily.list.concat(st.daily.rescue ? [st.daily.rescue] : []);
    for (const r of reqs){
      if (r.done) continue;
      const hit = r.type === 'treatId' ? (type === 'treat' && data.id === r.id) : r.type === type;
      if (!hit) continue;
      r.got = Math.min(r.n, r.got + 1);
      if (r.got >= r.n){ r.done = true; if (r.rescue) this.rescueComplete(st, r, ev); else this.reqComplete(st, r, ev); }
    }
    if (type === 'meal') this.first(st, 'meal', 'はじめてのごはん', 'おいしそうに たべたね', 'meal');
    if (type === 'treat') this.first(st, 'treat', 'はじめてのおやつ', `「${data.ja}」をあげた`, 'treat:' + data.id);
    if (type === 'play') this.first(st, 'play', 'はじめてのあそび', this.isCat(st) ? '毛糸玉で じゃれたね' : 'ボールを おいかけたね', 'play');
    if (type === 'pet') this.first(st, 'pet', 'はじめてのなでなで', 'うれしそうだったね', 'pet');
    if (type === 'dress' && data.id && !st.firsts.wear[data.id]){
      st.firsts.wear[data.id] = true;
      const w = hasId(WEAR_BY_ID, data.id) ? WEAR_BY_ID[data.id] : null;
      if (w) this.addAlbum(st, 'wear', `はじめての${w.ja.replace(/（.*?）/, '')}`, `${w.ja}、にあってるね`, 'dress');
    }
    if (type === 'room') this.first(st, 'room', 'はじめてのもようがえ', data.su || (data.ja ? `${data.ja}にしたよ` : ''), 'room');
  },

  /* ----- opening the app: milestones, the season's event, a souvenir, the streak notices ----- */
  checkMilestones(st, ev){
    const at = arrivedAt(st);
    if (!at) return;
    /* 2ひき いじょう いる ときは、アルバムの 見出しに 名前を つける（1ぴきだけなら 前と 同じ） */
    const who = kidsOf(st).length ? st.pet.name + 'が ' : '';
    const days = daysBetween(at, now());
    for (const n of [7, 30, 100, 200, 300, 500, 1000]){
      const k = 'days' + n;
      if (days >= n && !st.milestones[k]){
        st.milestones[k] = true;
        this.addAlbum(st, 'days', `${who}うちにきて${n}日`, n >= 100 ? 'これからも ずっといっしょだよ' : 'まいにち ありがとう', 'days', at + n * 864e5);
        if (days - n < 3) ev.push({ k:'days', n });
      }
    }
    const c = dateOfDay(dayKey(at)), d = clockDate();
    const years = d.getFullYear() - c.getFullYear();
    /* 2月29日に むかえた子は、うるう年でない年は 2月28日を 記念日にする（診断 3-5） */
    const Y = d.getFullYear(), leap = (Y % 4 === 0 && Y % 100 !== 0) || Y % 400 === 0;
    const cDate = c.getMonth() === 1 && c.getDate() === 29 && !leap ? 28 : c.getDate();
    if (years >= 1 && d.getMonth() === c.getMonth() && d.getDate() === cDate && !st.milestones['anniv' + years]){
      st.milestones['anniv' + years] = true;
      this.addAlbum(st, 'days', kidsOf(st).length ? `${st.pet.name}の 記念日（${years}年）` : `うちのこ記念日（${years}年）`, `${st.pet.name}がうちにきて ${years}年！`, 'days');
      ev.push({ k:'anniv', years });
    }
  },
  checkEvent(st, ev){
    const e = activeEvent();
    if (!e) return;
    const key = e.id + ':' + clockDate().getFullYear();
    if (st.events.seen[key]) return;
    st.events.seen[key] = now();
    const had = st.events.got.includes(e.gift);
    if (!had) st.events.got.push(e.gift);
    const w = WEAR_BY_ID[e.gift];
    this.addAlbum(st, 'event', `${e.ja}`, had ? 'ことしも いっしょに すごせたね' : `プレゼント「${w.ja}」をもらった`, 'gift');
    ev.push({ k:'event', id:e.id, had });
  },
  /* おるすばんのおみやげ: 3 hours away, up to 3 a day; the love is given now and shown when the popup closes */
  souvenir(st, away, ev){
    if (!(away >= 3 * 3600e3)) return;
    const day = dayKey();
    if (st.souv.day !== day){ st.souv.day = day; st.souv.n = 0; }
    if (st.souv.n >= 3) return;
    st.souv.n++;
    const season = seasonOf();
    const pool = SOUVENIRS.filter(s => s.seasons === 'all' || s.seasons.split(' ').includes(season));
    const wt = s => ({ 1:10, 2:5, 3:2.2, 4:1, 5:.45 }[s.rare] || 1) * (st.souv.have[s.id] ? 1 : 1.6);
    let x = Clock.rand() * pool.reduce((a, s) => a + wt(s), 0), pickS = pool[0];
    for (const s of pool){ x -= wt(s); if (x <= 0){ pickS = s; break; } }
    const isNew = !st.souv.have[pickS.id];
    st.souv.have[pickS.id] = (st.souv.have[pickS.id] || 0) + 1;
    const bonus = away >= 12 * 3600e3 ? 4 : 2;
    if (isNew) this.addAlbum(st, 'souv', `おみやげ「${pickS.ja}」`, pickS.line, 'souv:' + pickS.id);
    /* 2ひき いじょう いる ときは、みつけてきた 子を くじで（なかよしは その子に）。1ぴきだけなら くじを ひかない＝前と 同じ */
    const ks = kidsOf(st), all = [1].concat(ks.map(k => k.no));
    const who = ks.length ? all[Math.floor(Clock.rand() * all.length)] : 1, by = kidView(st, who) || st;
    const after = [];
    this.gainLove(by, bonus, after);
    kidBack(by);
    const e = { k:'souv', id:pickS.id, isNew, bonus, after };
    if (who > 1){ e.who = who; after.forEach(x => { if (x.who == null) x.who = who; }); }
    ev.push(e);
  },
  rescueNotice(st, ev){
    if (!st.daily || st.daily.rescueNoticed) return;
    if (!st.daily.rescue && this.gapOfOne(st, st.daily.day) && !this.rescueReady(st, st.daily.day) && !st.daily.all){
      st.daily.rescueNoticed = true;
      ev.push({ k:'broke', next:this.nextRescueDay(st) });
      return;
    }
    if (!st.daily.rescue || st.daily.rescue.done) return;
    const si = this.streakInfo(st);
    if (!si.pinch) return;
    st.daily.rescueNoticed = true;
    ev.push({ k:'pinch', n:si.n });
  },
  /* opening (or coming back to) the app. `away` is how long nobody looked, measured before the stats decay */
  open(st, away, ev){
    this.decay(st);
    if (!st.album.length) this.addAlbum(st, 'home', `${st.pet.name}が うちのこになった日`, breedLabel(st.pet), 'home', st.created || now());
    this.ensureDaily(st);
    this.checkMilestones(st, ev);
    /* 2ひきめ・3びきめ：おなか・ごきげんを いままで へらして、うちに きて ◯日・記念日 */
    for (const k of kidsOf(st)){
      const v = kidView(st, k.no), kev = [];
      this.decay(v);
      this.checkMilestones(v, kev);
      kidBack(v);
      kev.forEach(e => { e.who = k.no; ev.push(e); });
    }
    this.checkEvent(st, ev);
    this.souvenir(st, away, ev);
    this.rescueNotice(st, ev);
    this.kidOpen(st, ev);
    return { ok:true };
  },
  /* 2ひき いじょう いる ときの おせわの 前：みんなの おなか・ごきげんを いままで へらす（どの 子の last も いまに なる＝
     ひらいた ときの「るすの あいだ」は おうちの だれかを さいごに 見た ときから） */
  decayAll(st){
    const r = rootOf(st);
    this.decay(r);
    for (const k of kidsOf(r)) this.decay(k);
  },

  /* ----- care ----- */
  feed(st, p, ev){
    this.decay(st);
    if (st.stats.full >= 92) return { ok:false, why:'full' };
    st.stats.full = clamp(st.stats.full + 45, 0, 100);
    st.stats.mood = clamp(st.stats.mood + 6, 0, 100);
    st.counts.meals++;
    this.gainLove(st, 3, ev);
    this.track(st, 'meal', {}, ev);
    return { ok:true };
  },
  treatCheck(st, id){
    st.recentTreats = (st.recentTreats || []).filter(ts => now() - ts < 30 * 60e3);
    if (st.recentTreats.length >= 5) return 'limit';
    this.decay(st);
    if (st.stats.full >= 99) return 'full';
    const t = this.treatList(st).find(x => x.id === id);
    if (!t || this.lv(st) < t.lv) return 'locked';
    return null;
  },
  treat(st, p, ev){
    const why = this.treatCheck(st, p.id);
    if (why) return { ok:false, why };
    const t = this.treatList(st).find(x => x.id === p.id);
    st.stats.full = clamp(st.stats.full + t.full, 0, 100);
    st.stats.mood = clamp(st.stats.mood + t.mood, 0, 100);
    st.recentTreats.push(now());
    st.counts.treats++;
    this.gainLove(st, t.love, ev);
    this.track(st, 'treat', t, ev);
    return { ok:true, id:t.id };
  },
  play(st, p, ev){
    this.decay(st);
    if (st.stats.full < 12) return { ok:false, why:'hungry' };
    st.stats.mood = clamp(st.stats.mood + 12, 0, 100);
    st.stats.full = clamp(st.stats.full - 4, 0, 100);
    st.counts.plays++;
    this.gainLove(st, 3, ev);
    this.track(st, 'play', {}, ev);
    return { ok:true };
  },
  /* なでなで: one stroke. `budget` ({left, t}) refills one stroke's love every 3 minutes, up to 12 */
  stroke(st, budget, ev){
    this.decay(st);
    st.stats.mood = clamp(st.stats.mood + 1.5, 0, 100);
    const mins = (now() - budget.t) / 60000;
    budget.left = Math.min(STROKE_MAX, budget.left + mins / STROKE_MINUTES);
    budget.t = now();
    if (budget.left >= 1){ budget.left -= 1; this.gainLove(st, .6, ev); }
    this.track(st, 'pet', {}, ev);
  },
  /* the end of a stroking session counts once */
  strokeEnd(st){ st.counts.pets++; },
  trickCheck(st, id){
    const tk = (TRICKS[st.pet.species] || TRICKS.dog).find(t => t.id === id);
    if (!tk || this.lv(st) < tk.lv) return 'locked';
    this.decay(st);
    if (st.stats.full < 10) return 'hungry';
    return null;
  },
  trick(st, p, ev){
    const why = this.trickCheck(st, p.id);
    if (why) return { ok:false, why };
    const tk = (TRICKS[st.pet.species] || TRICKS.dog).find(t => t.id === p.id);
    const ts = st.tricks[tk.id] || (st.tricks[tk.id] = { p:0, ok:false });
    const pOk = Math.min(.93, .55 + ts.p * .07 + (st.stats.mood >= 60 ? .1 : 0));
    const known = ts.ok;
    const success = known || Clock.rand() < pOk;
    const day = dayKey();
    if (st.trickDay.day !== day){ st.trickDay.day = day; st.trickDay.love = 0; }
    let learned = false;
    if (success){
      st.stats.mood = clamp(st.stats.mood + 3, 0, 100);
      if (st.trickDay.love < TRICK_LOVE_A_DAY){ st.trickDay.love += 1; this.gainLove(st, 1, ev); }
      if (!ts.ok){
        ts.p++;
        if (ts.p >= tk.need){
          ts.ok = true;
          learned = true;
          this.addAlbum(st, 'trick', `げい「${tk.ja}」をおぼえた！`, `${tk.need}回のれんしゅうで できるようになったね`, 'trick');
          this.gainLove(st, 5, ev);
        }
      }
    }
    const tev = [];
    this.track(st, 'trick', { id:tk.id }, tev);
    return { ok:true, id:tk.id, success, known, learned, p:ts.p, need:tk.need, after:tev };
  },
  dress(st, p, ev){
    const slot = SLOTS.some(([k]) => k === p.slot) ? p.slot : null;
    const w = p.id == null ? null : hasId(WEAR_BY_ID, p.id) ? WEAR_BY_ID[p.id] : undefined;
    if (!slot || (p.id != null && (!w || w.slot !== slot || !this.wearOwned(st, w)))) return { ok:false, why:'locked' };
    const W = Object.assign({}, this.wear(st));
    W[slot] = w ? w.id : null;
    st.pet.wear = W;
    if (w) this.track(st, 'dress', { slot, id:w.id }, ev);
    return { ok:true };
  },
  room(st, p, ev){
    if (p.cat === 'bowl') return this.bowl(st, p, ev);
    const cat = DECOR_CATS.some(([k]) => k === p.cat) ? p.cat : null;
    const d = cat && DECOR[cat].find(x => x.id === p.id);
    if (!d || homeLv(st) < d.lv) return { ok:false, why:'locked' };
    if (st.room[cat] === d.id) return { ok:false, why:'same' };
    st.room[cat] = d.id;
    this.track(st, 'room', { ja:d.ja }, ev);
    return { ok:true };
  },
  /* ごはん皿（2026-12-15 多頭飼い。js_data3.js の BOWLS）：その子（p.who）の 皿の いろ・もよう。おうちの Lv で ひらく・はじめの 皿は いつでも。
     はじめの 皿に もどしたら セーブから けす（だれも かえて いなければ room.bowls ごと ない＝前と 同じ 形）。もようがえ（おねがい・はじめて の 記録） */
  bowls(st){ const b = rootOf(st).room.bowls; return b && typeof b === 'object' && !Array.isArray(b) ? b : {}; },
  bowlOf(st, no){ const b = this.bowls(st), id = hasId(b, String(no)) ? b[no] : null; return hasId(BOWL_BY_ID, id) ? id : bowlDef(no); },
  bowl(st, p, ev){
    const b = hasId(BOWL_BY_ID, p.id) ? BOWL_BY_ID[p.id] : null, no = noOf(st);
    if (!b || homeLv(st) < b.lv) return { ok:false, why:'locked' };
    if (this.bowlOf(st, no) === b.id) return { ok:false, why:'same' };
    const m = Object.assign({}, this.bowls(st));
    if (b.id === bowlDef(no)) delete m[no]; else m[no] = b.id;
    if (Object.keys(m).length) st.room.bowls = m; else delete st.room.bowls;
    this.track(st, 'room', { ja:b.ja }, ev);
    return { ok:true };
  },
  season(st, p){ st.room.season = !!p.on; return { ok:true }; },
  /* 家具を マスに おく（2026-12-03 ななめの おへや だんかい 2）。p.id＝家具か 出して いる おきもの（2026-12-14）、p.at＝[u, v]（まんなかの マス。0.5 きざみ）。
     p.id が 'reset' なら はじめの 置き方に もどす（おきものは かべぎわの はじめの 場所へ）。おへやの ひろさは なかよしLv と 子の 数から（roomOf。画面からは うけとらない）。
     はじめて うごかす ときに 5つ ぜんぶの 場所を セーブに 書く＝おへやが ひろく なっても うごかない。家具・おきもの どうしは かさならない。ほうび・記録は なし */
  roomN(st){ return roomOf(st); },
  furn(st){ const n = this.roomN(st); return furnPlace(st.room.place, n) || furnDefault(n); },
  /* おきもの（2026-12-14 多頭飼い だんかい 4）：出して いる もの（形は ensureState が そろえる）と、家具と あわせた 場所（id → [u, v]。写し） */
  okis(st){ return Array.isArray(st.room.oki) ? st.room.oki : []; },
  where(st){ const W = this.furn(st); for (const o of this.okis(st)) W[o.id] = o.at.slice(); return W; },
  /* おきもの o を おく マス：はじめの 候補（o.at）→ かべに ちかい じゅん（奥から）。はんいの 中・W（id → [u, v]）の どれとも かさならない・
     まんなか（うちのこが すわる ところ）は あける。なければ null。サーバーも 同じ じゅんで さがす（画面から 場所は うけとらない） */
  okiSpot(o, W, n){
    const ok = q => q[0] >= o.m && q[0] <= n - o.m && q[1] >= o.m && q[1] <= n - o.m && Math.hypot(q[0] - n / 2, q[1] - n / 2) >= 1.5
      && Object.keys(W).every(k => !furnClash(o, q, roomItem(k), W[k]));
    const first = o.at.map(x => x < 0 ? n + x : x);
    if (ok(first)) return first;
    const wall = q => Math.min(q[0], q[1], n - q[0], n - q[1]), list = [];
    for (let u = o.m; u <= n - o.m; u += .5) for (let v = o.m; v <= n - o.m; v += .5) list.push([u, v]);
    list.sort((a, b) => wall(a) - wall(b) || (a[0] + a[1]) - (b[0] + b[1]) || a[0] - b[0]);
    return list.find(ok) || null;
  },
  /* もとの ばしょ：家具は はじめの 置き方、出して いる おきものは じゅんに okiSpot（おけない ものは のこらない） */
  layout0(st){
    const n = this.roomN(st), W = furnDefault(n), oki = [];
    for (const x of this.okis(st)){ const o = OKI_BY_ID[x.id], at = this.okiSpot(o, W, n); if (at){ W[o.id] = at; oki.push({ id:o.id, at }); } }
    return { W, oki };
  },
  /* 「もとの ばしょに」で かわる ことが あるか（おきものが なければ 前と 同じ＝家具を うごかした ことが あるか） */
  canReset(st){ return this.okis(st).length ? JSON.stringify(this.layout0(st).W) !== JSON.stringify(this.where(st)) : !!st.room.place; },
  place(st, p){
    if (p.id === 'reset'){
      if (!this.canReset(st)) return { ok:false, why:'same' };
      if (!this.okis(st).length){ delete st.room.place; return { ok:true }; }
      const L = this.layout0(st);
      st.room.place = furnDefault(this.roomN(st));
      if (L.oki.length) st.room.oki = L.oki; else delete st.room.oki;
      return { ok:true };
    }
    /* 家具か、出して いる おきもの（出して いない おきものは うごかせない） */
    const n = this.roomN(st), f = roomItem(p.id), oki = !!f && hasId(OKI_BY_ID, p.id);
    if (!f || (oki && !this.okis(st).some(x => x.id === f.id))) return { ok:false, why:'spot' };
    const at = furnSpot(f, p.at, n);
    if (!at) return { ok:false, why:'spot' };
    const W = this.where(st);
    if (W[f.id][0] === at[0] && W[f.id][1] === at[1]) return { ok:false, why:'same' };
    for (const k of Object.keys(W)) if (k !== f.id && furnClash(f, at, roomItem(k), W[k])) return { ok:false, why:'clash', hit:k };
    if (oki){
      st.room.place = this.furn(st);
      st.room.oki = this.okis(st).map(x => x.id === f.id ? { id:x.id, at } : x);
    } else {
      const cur = this.furn(st);
      cur[f.id] = at;
      st.room.place = cur;
    }
    return { ok:true };
  },
  /* おきものを 出す（p.on＝true）・しまう（false）。出す ときは おうちの Lv で ひらいて いる もの・場所は okiSpot（おく ところが なければ space）。
     出す ときに 家具の 置き方も セーブに 書く（おへやが ひろがっても 家具が おきものに かさならない）。出すのは もようがえ（おねがい・はじめて の 記録） */
  oki(st, p, ev){
    const o = hasId(OKI_BY_ID, p.id) ? OKI_BY_ID[p.id] : null;
    if (!o) return { ok:false, why:'bad' };
    const list = this.okis(st), out = list.some(x => x.id === o.id);
    if (!p.on){
      if (!out) return { ok:false, why:'same' };
      const rest = list.filter(x => x.id !== o.id);
      if (rest.length) st.room.oki = rest; else delete st.room.oki;
      return { ok:true };
    }
    if (out) return { ok:false, why:'same' };
    if (homeLv(st) < o.lv) return { ok:false, why:'locked' };
    const at = this.okiSpot(o, this.where(st), this.roomN(st));
    if (!at) return { ok:false, why:'space' };
    st.room.place = this.furn(st);
    st.room.oki = list.concat([{ id:o.id, at }]);
    this.track(st, 'room', { su:`${o.ja}を おいたよ` }, ev);
    return { ok:true, at };
  },
  /* パズル：うけとるのは たね（seed）と 手順（moves）だけ。ここで 再生して クリアと 点数を決める。
     ほうび（ごきげん・なかよし）は クリアしたか だけで、1日 PUZZLE.perDay 回まで。さいこう点は アルバムに（1日1つ） */
  puzzleLeft(st){ const z = st.puzzle; return !z || z.day !== dayKey() ? PUZZLE.perDay : Math.max(0, PUZZLE.perDay - z.n); },
  puzzle(st, p, ev){
    const z = st.puzzle || (st.puzzle = { games:0, clears:0, best:0, n:0, day:null });
    const seed = Puzzle.seed(st);
    if (numOf(p.seed) !== seed) return { ok:false, why:'stale' };
    const g = Puzzle.replay(seed, p.moves);
    if (!g || !g.end) return { ok:false, why:'bad' };
    this.decay(st);
    const day = dayKey();
    if (z.day !== day){ z.day = day; z.n = 0; }
    z.games++;
    let reward = false;
    if (g.clear){
      z.clears++;
      if (z.n < PUZZLE.perDay){
        z.n++;
        reward = true;
        st.stats.mood = clamp(st.stats.mood + PUZZLE.mood, 0, 100);
        this.gainLove(st, PUZZLE.love, ev);
      }
    }
    const best = g.score > z.best;
    if (best){
      z.best = Math.min(PUZZLE.bestMax, g.score);
      st.album = st.album.filter(a => !(a.k === 'puzzle' && dayKey(a.t) === day));
      this.addAlbum(st, 'puzzle', `パズルで さいこう ${z.best}点！`, `おやつならべで ${g.got}こ けしたね`, 'puzzle');
    }
    this.first(st, 'puzzle', 'はじめての パズル', `${st.pet.name}と おやつならべで あそんだね`, 'puzzle');
    return { ok:true, clear:g.clear, score:g.score, got:g.got, best, reward, left:PUZZLE.perDay - z.n };
  },
  /* うちのこラン：ゴールした ときだけ くる（とちゅうで やめたら なにも 書かない）。うけとるのは コース・タイム（ms）・ミスの 数・順位だけ
     （アジリティは タイムが 合計〈走った タイム＋ミス×5秒〉、順位は ない）。
     ほうび（ごきげん・なかよし）は ゴールしたか だけで、1日 RUN.perDay 回まで（パズルとは べつに 数える）。
     タイムは そのコースの いちばん はやい タイム（RUN.courses[c].min）より はやければ そこに 切る。コースごとの さいこう記録は アルバムに（コースごとに 1つ＝いちばん 新しい ベスト） */
  runLeft(st){ const z = st.run; return !z || z.day !== dayKey() ? RUN.perDay : Math.max(0, RUN.perDay - z.n); },
  run(st, p, ev){
    const c = typeof p.course === 'string' && hasId(RUN.courses, p.course) ? p.course : null;
    if (!c) return { ok:false, why:'course' };
    const C = RUN.courses[c];
    let ms = numOf(p.ms);
    if (!Number.isFinite(ms) || ms <= 0) return { ok:false, why:'bad' };
    ms = Math.round(clamp(ms, C.min, RUN.maxMs));
    const misses = Math.floor(clamp(numOf(p.misses) || 0, 0, 999));
    const rank = Math.floor(numOf(p.rank));
    const z = st.run || (st.run = { games:0, clears:0, n:0, day:null, best:{} });
    if (!z.best || typeof z.best !== 'object' || Array.isArray(z.best)) z.best = {};
    this.decay(st);
    const day = dayKey();
    if (z.day !== day){ z.day = day; z.n = 0; }
    z.games = (Number(z.games) || 0) + 1;   /* ensureState を とおらない セーブでも NaN に しない（レビュー R1-3） */
    if (!misses) z.clears = (Number(z.clears) || 0) + 1;
    let reward = false;
    if (z.n < RUN.perDay){
      z.n++;
      reward = true;
      st.stats.mood = clamp(st.stats.mood + RUN.mood, 0, 100);
      this.gainLove(st, RUN.love, ev);
    }
    const prev = hasId(z.best, c) && Number.isFinite(z.best[c]) ? z.best[c] : null;
    const best = prev === null || ms < prev;
    if (best){
      z.best[c] = ms;
      /* アルバムには コースごとに いちばん 新しい ベストだけ（7コースで 7つまで）。日ごとに のこすと 1日 7つ ふえて、
         300件の 上限で「うちのこに なった日」など いちばん 古い 思い出から きえるのが はやく なる（レビュー R1-1） */
      st.album = st.album.filter(a => a.k !== 'run:' + c);
      this.addAlbum(st, 'run:' + c, `${C.ja}で さいこう きろく ${runSec(ms)}！`,
        C.mode === 'agility' ? (misses ? `アジリティで ミス ${misses}回、さいごまで はしったね` : 'アジリティを ノーミスで ゴールしたね')
          : rank >= 1 && rank <= 5 ? (rank === 1 ? 'ランで いちばんに ゴールしたね' : `ランで ${rank}位で ゴールしたね`) : 'ランで さいごまで はしったね', 'run');
    }
    this.first(st, 'run', 'はじめての ラン', `${st.pet.name}と ${C.ja}を はしったね`, 'run');
    return { ok:true, course:c, ms, prev, best, reward, left:RUN.perDay - z.n };
  },

  /* one entry for every action, here and on the server. `ctx.budget` is the stroke budget, `ctx.away` the time away */
  act(st, type, p, ctx){
    p = p || {}; ctx = ctx || {};
    const ev = [];
    let r;
    /* 多頭飼い：だれの おせわか（p.who＝その子の no。なし・1 は いちばん上の 子）。むかえる（kid）は おうち ぜんたい */
    const root = rootOf(st);
    if (type === 'kid'){
      if (kidsOf(root).length) this.decayAll(root);
      r = this.kid(root, p, ev);
      r.ev = ev;
      return r;
    }
    const w = numOf(p.who), who = type !== 'open' && Number.isInteger(w) && w > 1 ? w : 1;   /* ひらいた ときは おうち ぜんたい */
    st = kidView(root, who);
    if (!st) return { ok:false, why:'who', ev };
    if (type !== 'open' && kidsOf(root).length) this.decayAll(root);
    switch (type){
      case 'open': r = this.open(st, ctx.away || 0, ev); break;
      case 'feed': r = this.feed(st, p, ev); break;
      case 'treat': r = this.treat(st, p, ev); break;
      case 'play': r = this.play(st, p, ev); break;
      case 'pet': {
        const n = Math.max(0, Math.min(60, Math.floor(numOf(p.n) || 0)));
        for (let i = 0; i < n; i++) this.stroke(st, ctx.budget, ev);
        if (p.end !== false && n) this.strokeEnd(st);
        r = { ok:true, n };
        break;
      }
      case 'trick': r = this.trick(st, p, ev); break;
      case 'dress': r = this.dress(st, p, ev); break;
      case 'room': r = this.room(st, p, ev); break;
      case 'season': r = this.season(st, p, ev); break;
      case 'place': r = this.place(st, p, ev); break;
      case 'oki': r = this.oki(st, p, ev); break;
      case 'puzzle': r = this.puzzle(st, p, ev); break;
      case 'run': r = this.run(st, p, ev); break;
      default: r = { ok:false, why:'unknown' };
    }
    kidBack(st);
    /* 2ひきめ・3びきめの おせわで おきた こと（Lv・おねがい・おぼえた げい…）には その子の 番号を つける（いちばん上の 子は つけない＝前と 同じ） */
    if (who > 1){ for (const e of ev.concat(Array.isArray(r.after) ? r.after : [])) if (e.who == null) e.who = who; r.who = who; }
    r.ev = ev;
    return r;
  },
};
