/* ===== shared helpers (dates, chance and the rules are in js_rules.js) ===== */
const fmtMD = t => { const d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate(); };
const findDecor = (cat, id) => DECOR[cat].find(d => d.id === id) || DECOR[cat][0];
/* えらんで いる 子（多頭飼い。js_app.js の me()）の Lv と 種類 */
const lvNow = () => levelInfo(me().stats.love).lv;
const isCat = () => !!S && me().pet.species === 'cat';

/* 名前などの みじかい文字：文字（コードポイント）で max まで。制御文字と、かたわれの絵文字（サロゲートの片方）は取りのぞく。
   slice(0, n) だと 絵文字の まんなかで切れて かたわれが のこり、サーバーの DB（jsonb）が ことわるため（\u0000 も ことわる）。
   正規表現の うしろ読みは 古い iPhone で 動かないので、1文字ずつ見る */
function cleanText(v, max){
  const out = [];
  /* 文字（と 数・真偽）だけ 読む。オブジェクトや 配列は 空（String(v) は {"toString":1} で 例外を 出す。2026-12-01 診断 D-6） */
  for (const ch of (typeof v === 'string' ? v : typeof v === 'number' || typeof v === 'boolean' ? String(v) : '')){
    const c = ch.codePointAt(0);
    if (c < 0x20 || (c >= 0x7f && c < 0xa0) || c === 0x2028 || c === 0x2029 || (c >= 0xd800 && c <= 0xdfff)) continue;
    if (out.push(ch) >= max) break;
  }
  return out.join('');
}

/* ===== state upgrade (old saves gain the new fields) ===== */
/* うちのこ 1ぴき ぶんの ペット（名前・種類・みため・きせかえ・写真）を そろえる。いちばん上の 子（st.pet）も、
   2ひきめ・3びきめ（st.kids の pet。多頭飼い 2026-12-14）も 同じ 決まり。photoMax：写真の控えの 文字数の 上限（なければ safePhoto の 既定） */
function fixPet(p, photoMax){
  const obj = v => v && typeof v === 'object' && !Array.isArray(v);
  /* 種類（dog・cat）・品種・みため・きせかえも そろえる。端末の セーブが こわれて 種類が 犬・猫で なくなると、
     ルールが 止まって アプリが ひらけなかったため（JSON としては 読めるので ひかえからも もどらない。診断 2-1） */
  const lk = obj(p.look) ? p.look : p;
  const sp = p.species === 'dog' || p.species === 'cat' ? p.species
    : lk.species === 'dog' || lk.species === 'cat' ? lk.species
    : hasId(BREED_BY_ID, p.breedId) ? BREED_BY_ID[p.breedId].sp : 'dog';
  /* みための ほかの値は 絵を かくとき（renderPet）に かならず normalizeLook を 通るので、こわれているときだけ 作りなおす */
  if (!obj(p.look) || p.look.species !== sp) p.look = normalizeLook(Object.assign({}, lk, { species:sp }));
  p.species = sp;
  if (!hasId(BREED_BY_ID, p.breedId)) p.breedId = p.look.breedId;
  const w = wearFrom(p);
  delete p.acc;
  for (const k of ['head','face','neck']){
    const v = hasId(WEAR_RENAMED, w[k]) ? WEAR_RENAMED[w[k]] : w[k];
    w[k] = hasId(WEAR_BY_ID, v) && WEAR_BY_ID[v].slot === k ? v : null;
  }
  p.wear = w;
  p.name = cleanText(p.name || 'うちのこ', 10) || 'うちのこ';
  p.colorName = typeof p.colorName === 'string' ? cleanText(p.colorName, 14) : '';
  p.photo = safePhoto(p.photo, photoMax);
  return p;
}
/* 2ひきめ・3びきめ（st.kids の 1つ。多頭飼い 2026-12-14）を そろえる。知っている 項目だけの 新しい オブジェクトを 返す（だめなら null）。
   数は いちばん上の 子と 同じ 決まり（ensureState）。no は その子の 番号（2〜。1 は いちばん上の 子） */
function fixKid(k){
  const obj = v => v && typeof v === 'object' && !Array.isArray(v);
  if (!obj(k) || !obj(k.pet)) return null;
  const no = numOf(k.no);
  if (!Number.isInteger(no) || no < 2 || no > 99) return null;
  const num = (v, d, lo, hi) => { v = numOf(v); return Number.isFinite(v) ? clamp(v, lo, hi) : d; };
  const s = obj(k.stats) ? k.stats : {}, c = obj(k.counts) ? k.counts : {};
  const tricks = obj(k.tricks) ? k.tricks : {};
  for (const [id, v] of Object.entries(tricks)){
    if (obj(v)){ v.p = num(v.p, 0, 0, 99); v.ok = !!v.ok; } else delete tricks[id];
  }
  const td = obj(k.trickDay) ? k.trickDay : { day:null, love:0 };
  td.love = num(td.love, 0, 0, 10);
  const t = now();
  return {
    no, pet:fixPet(k.pet),
    stats:{ full:num(s.full, 70, 0, 100), mood:num(s.mood, 70, 0, 100), love:num(s.love, 0, 0, 1e7) },
    counts:{ meals:num(c.meals, 0, 0, 1e9), treats:num(c.treats, 0, 0, 1e9), pets:num(c.pets, 0, 0, 1e9), plays:num(c.plays, 0, 0, 1e9) },
    recentTreats:Array.isArray(k.recentTreats) ? k.recentTreats.filter(Number.isFinite).slice(-20) : [],
    tricks, trickDay:td,
    last:num(k.last, t, 0, 8.64e15), since:num(k.since, t, 0, 8.64e15),
    milestones:obj(k.milestones) ? k.milestones : {},
  };
}
function ensureState(st){
  if (!st) return st;
  const obj = v => v && typeof v === 'object' && !Array.isArray(v);
  /* numbers and text that reach the screen are coerced here, whatever the source (this browser, the cloud copy, a move code) */
  const num = (v, d, lo, hi) => { v = numOf(v); return Number.isFinite(v) ? clamp(v, lo, hi) : d; };
  if (obj(st.pet)) fixPet(st.pet);
  st.stats = obj(st.stats) ? st.stats : {};
  st.stats.full = num(st.stats.full, 70, 0, 100);
  st.stats.mood = num(st.stats.mood, 70, 0, 100);
  st.stats.love = num(st.stats.love, 0, 0, 1e7);
  st.counts = obj(st.counts) ? st.counts : {};
  for (const k of ['meals','treats','pets','plays']) st.counts[k] = num(st.counts[k], 0, 0, 1e9);
  st.recentTreats = Array.isArray(st.recentTreats) ? st.recentTreats.filter(Number.isFinite).slice(-20) : [];
  for (const k of ['last','created','updated']) st[k] = num(st[k], now(), 0, 8.64e15);
  st.room = Object.assign({}, ROOM_DEFAULT, obj(st.room) ? st.room : {});
  for (const [cat] of DECOR_CATS) if (!DECOR[cat].some(d => d.id === st.room[cat])) st.room[cat] = ROOM_DEFAULT[cat];
  st.room.season = st.room.season !== false;
  /* 2ひきめ・3びきめ（多頭飼い 2026-12-14）：ない セーブ（1ぴきだけ）は ない まま＝前と 同じ 形。こわれた 子・同じ 番号は 捨てる。
     いちばん上の 子と あわせて KID_MAX ひきまで。おへやの ひろさ（すぐ 下）が みんなの なかよしLv を 見るので、その 前に そろえる */
  if (Array.isArray(st.kids)){
    const seen = new Set([1]);
    st.kids = st.kids.map(fixKid).filter(k => k && !seen.has(k.no) && seen.add(k.no)).sort((a, b) => a.no - b.no).slice(0, KID_MAX - 1);
    if (!st.kids.length) delete st.kids;
  } else if ('kids' in st) delete st.kids;
  /* ごはん皿（2026-12-15 多頭飼い）：ない セーブは ない まま（＝みんな はじめの 皿）。いる 子の 番号・知っている 皿・はじめの 皿と ちがう ものだけ のこす */
  { const b = obj(st.room.bowls) ? st.room.bowls : null, out = {};
    if (b) for (const no of [1].concat((st.kids || []).map(k => k.no))){
      const id = hasId(b, String(no)) ? b[no] : null;
      if (typeof id === 'string' && hasId(BOWL_BY_ID, id) && id !== bowlDef(no)) out[no] = id;
    }
    if (Object.keys(out).length) st.room.bowls = out; else delete st.room.bowls; }
  /* 家具の 置き方（2026-12-03 だんかい 2）：ない 古い セーブは ない まま（＝はじめの 置き方）。そろっていない・はんいの 外・かさなる ものは 捨てる。
     おへやの ひろさは おうちで いちばん なかよしの 子の Lv と 子の 数（roomOf。1ぴきだけなら その子の Lv だけ） */
  /* おきもの（2026-12-14 多頭飼い だんかい 4）：ない セーブは ない まま。だめな 1こは はずす（okiPlace）。出して いる ものが あれば 家具の 置き方も
     セーブに 書く（おへやが ひろがっても 家具が うごいて おきものに かさならない ように＝Rules.oki と 同じ） */
  { const n = roomOf(st), pl = furnPlace(st.room.place, n), ok = okiPlace(st.room.oki, pl || furnDefault(n), n);
    if (pl) st.room.place = pl; else delete st.room.place;
    if (ok){ st.room.oki = ok; if (!st.room.place) st.room.place = furnDefault(n); } else delete st.room.oki; }
  st.tricks = obj(st.tricks) ? st.tricks : {};
  for (const [k, v] of Object.entries(st.tricks)){
    if (obj(v)){ v.p = num(v.p, 0, 0, 99); v.ok = !!v.ok; } else delete st.tricks[k];
  }
  st.daily = obj(st.daily) && Array.isArray(st.daily.list) ? st.daily : null;
  if (st.daily){
    const req = r => { r.n = num(r.n, 1, 1, 999); r.got = num(r.got, 0, 0, 1e6); r.done = !!r.done; return r; };
    st.daily.list = st.daily.list.filter(obj).map(req);
    if (st.daily.rescue != null) st.daily.rescue = obj(st.daily.rescue) ? req(st.daily.rescue) : null;
  }
  /* one stamp a day: keep about 100 years, so the "ぜんぶ" count never stops growing */
  st.stamps = Array.isArray(st.stamps) ? st.stamps.filter(x => typeof x === 'string').slice(-40000) : [];
  st.streak = obj(st.streak) ? st.streak : { last:null, n:0, best:0 };
  st.streak.n = num(st.streak.n, 0, 0, 1e5);
  st.streak.best = num(st.streak.best, 0, 0, 1e5);
  if (st.streak.saved && !(obj(st.streak.saved) && st.streak.saved.day === dayKey())) delete st.streak.saved;
  if (st.streak.saved) st.streak.saved.n = num(st.streak.saved.n, 0, 0, 1e5);
  st.rescued = Array.isArray(st.rescued) ? st.rescued.filter(x => typeof x === 'string').slice(-6000) : [];
  st.souv = obj(st.souv) ? st.souv : {};
  st.souv.have = obj(st.souv.have) ? st.souv.have : {};
  for (const k of Object.keys(st.souv.have)) st.souv.have[k] = num(st.souv.have[k], 0, 0, 1e6);
  st.souv.n = num(st.souv.n, 0, 0, 99);
  st.events = obj(st.events) ? st.events : {};
  st.events.got = Array.isArray(st.events.got) ? st.events.got.filter(id => hasId(WEAR_BY_ID, id)) : [];
  st.events.seen = obj(st.events.seen) ? st.events.seen : {};
  st.album = Array.isArray(st.album) ? st.album.filter(a => a && Number.isFinite(a.t) && typeof a.ti === 'string').slice(0, 300) : [];
  st.album.forEach(a => { if (a.k === 'trick' || /^芸/.test(a.ti)) a.ti = a.ti.replace(/芸/g, 'げい'); });
  st.milestones = obj(st.milestones) ? st.milestones : {};
  st.trickDay = obj(st.trickDay) ? st.trickDay : { day:null, love:0 };
  st.trickDay.love = num(st.trickDay.love, 0, 0, 10);
  if (!obj(st.firsts) || !st.firsts._init){
    const c = st.counts || {};
    st.firsts = { _init:true, meal:c.meals > 0, treat:c.treats > 0, play:c.plays > 0, pet:c.pets > 0, room:false, wear:{} };
    const w = st.pet && st.pet.wear;
    if (w) for (const k of ['head','face','neck']) if (w[k]) st.firsts.wear[w[k]] = true;
  }
  st.firsts.wear = obj(st.firsts.wear) ? st.firsts.wear : {};
  /* ほんとうに ある 日だけ（2026-13-99 の ような 形だけ あう 日は すてる。きょうと ちがうので 前も 害は なかった＝レビュー R1-2。2026-11-28） */
  const realDayKey = k => isDayKey(k) && keyShift(k, 0) === k;
  /* パズル（2026-11-15）：あそんだ回数（つぎの たね）・クリアの回数・さいこう点・きょうの ほうびの回数 */
  const z = st.puzzle = obj(st.puzzle) ? st.puzzle : {};
  for (const k of ['games','clears']) z[k] = Math.floor(num(z[k], 0, 0, 1e9));
  z.best = Math.floor(num(z.best, 0, 0, PUZZLE.bestMax));
  z.n = Math.floor(num(z.n, 0, 0, PUZZLE.perDay));
  z.day = realDayKey(z.day) ? z.day : null;
  /* うちのこラン（2026-11-22 P3）：ゴールした回数・ノーミスで ゴールした回数・きょうの ほうびの回数と その日・コースごとの さいこう記録（ミリ秒）。
     知らない コースの 記録は すてる。記録は そのコースの いちばん はやい タイム（RUN.courses[c].min）から RUN.maxMs まで */
  const rn = st.run = obj(st.run) ? st.run : {};
  for (const k of ['games','clears']) rn[k] = Math.floor(num(rn[k], 0, 0, 1e9));
  rn.n = Math.floor(num(rn.n, 0, 0, RUN.perDay));
  rn.day = realDayKey(rn.day) ? rn.day : null;
  const rb = obj(rn.best) ? rn.best : {};
  rn.best = {};
  for (const c of Object.keys(RUN.courses)){
    const v = hasId(rb, c) ? Number(rb[c]) : NaN;
    if (Number.isFinite(v) && v > 0) rn.best[c] = Math.round(clamp(v, RUN.courses[c].min, RUN.maxMs));
  }
  return st;
}
/* the subset of a move code that is safe to carry over */
function carryExtras(o, st){
  const src = ensureState(JSON.parse(JSON.stringify({
    room:o.room, tricks:o.tricks, daily:null, stamps:o.stamps, streak:o.streak, souv:o.souv, events:o.events, rescued:o.rescued,
    album:o.album, milestones:o.milestones, firsts:o.firsts, counts:st.counts, pet:st.pet, puzzle:o.puzzle, run:o.run,
    stats:st.stats,   /* 家具の 置き方の はんい（おへやの ひろさ＝なかよしLv）を 見る ため。うつすのは room だけ */
    kids:o.kids,      /* 2ひきめ・3びきめ（多頭飼い 2026-12-14）。おへやの ひろさにも かかわる */
  })));
  const trickIds = new Set(Object.values(TRICKS).flat().map(t => t.id));
  const knownTricks = from => {
    const out = {};
    for (const [k, v] of Object.entries(from)) if (trickIds.has(k) && v && typeof v === 'object') out[k] = { p:clamp(Number(v.p) || 0, 0, 99), ok:!!v.ok };
    return out;
  };
  const tricks = knownTricks(src.tricks);
  const knownMarks = m => Object.fromEntries(Object.entries(m).filter(([k]) => /^[a-z0-9:_-]{1,30}$/.test(k)).map(([k, v]) => [k, !!v]));
  const firsts = { _init:true, wear:{} };
  for (const k of ['meal','treat','play','pet','room','daily','puzzle','run']) firsts[k] = !!src.firsts[k];
  for (const k of ['k2','k3']) if (src.firsts[k]) firsts[k] = true;   /* 2ひきめ・3びきめを むかえられると 知らせた しるし（多頭飼い） */
  for (const k of Object.keys(src.firsts.wear)) if (hasId(WEAR_BY_ID, k) || hasId(WEAR_RENAMED, k)) firsts.wear[k] = true;
  const have = {};
  for (const [k, v] of Object.entries(src.souv.have)) if (hasId(SOUV_BY_ID, k)) have[k] = clamp(Number(v) || 0, 0, 1e6);
  st.room = src.room;
  st.tricks = tricks;
  st.stamps = src.stamps.filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x));
  st.rescued = src.rescued.filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x));
  st.streak = { last:/^\d{4}-\d{2}-\d{2}$/.test(src.streak.last) ? src.streak.last : null, n:clamp(Number(src.streak.n) || 0, 0, 1e5), best:clamp(Number(src.streak.best) || 0, 0, 1e5) };
  /* ピンチ（おたすけ まち）の日の まっている れんぞくも 運ぶ（ensureState が きょうの分だけ のこす。診断 3-6） */
  if (src.streak.saved && /^\d{4}-\d{2}-\d{2}$/.test(src.streak.saved.day)) st.streak.saved = { n:src.streak.saved.n, day:src.streak.saved.day };
  st.souv = { have, day:null, n:0 };
  st.events = { got:src.events.got, seen:Object.fromEntries(Object.entries(src.events.seen).filter(([k]) => /^[a-z]+:\d{4}$/.test(k)).map(([k, v]) => [k, Number(v) || 1])) };
  st.album = src.album.map(a => ({ t:a.t, k:cleanText(a.k || '', 20), ti:cleanText(a.ti, 40), su:cleanText(a.su || '', 80), ic:cleanText(a.ic || '', 40) }));
  st.milestones = knownMarks(src.milestones);
  st.firsts = firsts;
  /* 2ひきめ・3びきめ：いちばん上の 子と 同じ ように うつす（知っている げい・しるしだけ。写真の控えは 400k まで。
     おやつの 時刻・げいの 1日の なかよし は うつさない＝いちばん上の 子と 同じ。数は いまから へる） */
  const t0 = now();
  const kids = (src.kids || []).map(k => ({
    no:k.no, pet:Object.assign(k.pet, { photo:safePhoto(k.pet.photo, 400000) }),
    stats:{ full:k.stats.full, mood:k.stats.mood, love:k.stats.love },
    counts:{ meals:k.counts.meals, treats:k.counts.treats, pets:k.counts.pets, plays:k.counts.plays },
    recentTreats:[], tricks:knownTricks(k.tricks), trickDay:{ day:null, love:0 },
    last:t0, since:Math.min(k.since, t0), milestones:knownMarks(k.milestones),
  }));
  if (kids.length) st.kids = kids; else delete st.kids;
  /* パズル：さいこう点・回数と、きょうの ほうびの回数（日が ちがえば ルールが 0から 数えなおす） */
  st.puzzle = { games:src.puzzle.games, clears:src.puzzle.clears, best:src.puzzle.best, n:src.puzzle.n, day:src.puzzle.day };
  /* うちのこラン：回数・コースごとの さいこう記録と、きょうの ほうびの回数（2026-11-22 P3） */
  st.run = { games:src.run.games, clears:src.run.clears, n:src.run.n, day:src.run.day, best:Object.assign({}, src.run.best) };
  return ensureState(st);
}

/* ===== popups, one at a time ===== */
const Modal = {
  q:[], busy:false,
  show(spec){ return new Promise(res => { this.q.push({ spec, res }); this.next(); }); },
  next(){
    if (this.busy || !this.q.length || Title.on) return;   /* タイトル画面の あいだは またせる（Title.hide が next を よぶ） */
    const { spec, res } = this.q.shift();
    this.busy = true;
    const back = document.activeElement;
    const box = document.createElement('div');
    box.className = 'levelup';
    box.innerHTML = `<div class="card ${spec.cls || ''}" role="dialog" aria-modal="true" aria-label="${esc(spec.label || 'おしらせ')}">${typeof spec.html === 'function' ? spec.html() : spec.html}</div>`;
    document.body.appendChild(box);
    let done = false;
    const onKey = e => { if (e.key === 'Escape'){ e.stopPropagation(); close(null); } };
    const close = val => {
      if (done) return; done = true;
      document.removeEventListener('keydown', onKey, true);
      box.classList.add('closing');
      setTimeout(() => { box.remove(); this.busy = false; res(val); this.next(); }, 200);
      if (back && back.focus) try { back.focus(); } catch(e){}
    };
    box.addEventListener('click', e => { if (e.target === box) close(null); });
    document.addEventListener('keydown', onKey, true);
    box.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close(b.dataset.close || true)));
    if (spec.ready) spec.ready(box, close);
    if (spec.confetti) confettiIn(box);
    const f = box.querySelector('.btn.primary') || box.querySelector('button');
    if (f) f.focus();
  },
};
function confettiIn(box){
  const cols = ['#F0728E','#F5C562','#6FABE3','#7CC28F','#B8A6EC'];
  const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  for (let i = 0; i < 30; i++){
    const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 140;
    const el = document.createElement('div');
    el.className = 'fx spark';
    el.style.left = cx + 'px'; el.style.top = cy + 'px'; el.style.background = cols[i % cols.length];
    el.style.setProperty('--dx', (Math.cos(a) * d).toFixed(0) + 'px');
    el.style.setProperty('--dy', (Math.sin(a) * d).toFixed(0) + 'px');
    box.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }
}
/* ポップアップの うちのこ（だんかい 3：できごとに あわせた 体勢。head.html の .mpet・m-*）：
   よろこび＝ばんざい＋はねる、おみやげ＝しっぽ ぴん → ぶんぶん、イベント・記念日＝かしげて はねる、ピンチ・とぎれた＝ふせて 見あげる */
const MPET = { joy:'pose-cheer ex-happy wag-fast m-hop', souv:'ex-happy m-tail', hello:'ex-happy wag-fast m-tilt m-hop', pinch:'pose-down ex-sad look-up' };
function petCard(wear, cls = 'ex-happy wag-fast', v = me()){
  return `<div class="mpet ${cls}">${renderPet(v.pet.look, { wear:wear || Rules.wear(v) })}</div>`;
}

/* ===== small category icons (24 viewBox) ===== */
const MINI = {
  meal:'<path d="M3 12h18l-2 6a3 3 0 0 1-3 2H8a3 3 0 0 1-3-2z" fill="#EFB443"/><circle cx="9" cy="10" r="2.2" fill="#B97A3C"/><circle cx="13" cy="9" r="2.4" fill="#C98A48"/><circle cx="16.5" cy="10.5" r="2" fill="#B97A3C"/>',
  treat:'<path d="M12 20s-7-4.3-8.6-8.3C2.2 8.6 4 5.5 7 5.5c2 0 3.4 1 5 2.6 1.6-1.6 3-2.6 5-2.6 3 0 4.8 3.1 3.6 6.2C19 15.7 12 20 12 20z" fill="#E9B872"/><circle cx="9" cy="10" r="1.3" fill="#EC6C8A"/><circle cx="14.5" cy="9.5" r="1.3" fill="#EC6C8A"/><circle cx="12" cy="14" r="1.3" fill="#EC6C8A"/>',
  puzzle:'<rect x="3" y="3" width="8" height="8" rx="2.5" fill="#F6D27A"/><rect x="13" y="3" width="8" height="8" rx="2.5" fill="#E9606A"/><rect x="3" y="13" width="8" height="8" rx="2.5" fill="#8E7CC3"/><rect x="13" y="13" width="8" height="8" rx="2.5" fill="#F6D27A"/>',
  play:'<circle cx="12" cy="12" r="8.5" fill="#6FABE3"/><path d="M4.5 9.5c5 2.5 10 2.5 15 0M4.5 14.5c5-2.5 10-2.5 15 0" stroke="#FFFFFF" stroke-width="1.8" fill="none"/>',
  pet:'<path d="M12 20s-7.5-4.6-9.6-9.2C.9 7.4 3 3.6 6.6 3.6c2.2 0 3.6 1.2 4.4 2.5.8-1.3 2.2-2.5 4.4-2.5 3.6 0 5.7 3.8 4.2 7.2C19.5 15.4 12 20 12 20z" fill="#F0728E"/>',
  trick:'<path d="M12 2.5l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20l1.4-6.4L2.7 9.2l6.5-.7z" fill="#F5C843"/>',
  dress:'<path d="M12 12L4 7q-2 5 0 10zM12 12l8-5q2 5 0 10z" fill="#9F8BD6"/><circle cx="12" cy="12" r="2.6" fill="#FFFFFF" stroke="#9F8BD6" stroke-width="1.4"/>',
  room:'<path d="M3 11L12 4l9 7v9H3z" fill="#4FAE9A"/><rect x="9.5" y="14" width="5" height="6" rx="1" fill="#FFFFFF"/>',
  lv:'<path d="M4 18h16l-1.5-9-4.5 4-2-6-2 6-4.5-4z" fill="#F5C843"/><circle cx="12" cy="6" r="1.6" fill="#F5C843"/>',
  stamp:'<ellipse cx="12" cy="15" rx="5" ry="4.2" fill="#EC6C8A"/><circle cx="6" cy="9.5" r="2.2" fill="#EC6C8A"/><circle cx="10" cy="6" r="2.2" fill="#EC6C8A"/><circle cx="14" cy="6" r="2.2" fill="#EC6C8A"/><circle cx="18" cy="9.5" r="2.2" fill="#EC6C8A"/>',
  gift:'<rect x="4" y="9" width="16" height="11" rx="1.5" fill="#F27B7B"/><rect x="3" y="7" width="18" height="4" rx="1" fill="#F497B0"/><path d="M12 7v13" stroke="#FFFFFF" stroke-width="2"/><path d="M12 7c-2-4-6-3-5 0zM12 7c2-4 6-3 5 0z" fill="#F5C843"/>',
  home:'<path d="M3 11L12 4l9 7v9H3z" fill="#F0A04B"/><path d="M12 18s-3.5-2-4.3-4c-.5-1.4.3-2.8 1.8-2.8 1 0 1.8.5 2.5 1.3.7-.8 1.5-1.3 2.5-1.3 1.5 0 2.3 1.4 1.8 2.8-.8 2-4.3 4-4.3 4z" fill="#FFFFFF"/>',
  days:'<rect x="3.5" y="5" width="17" height="15" rx="2.5" fill="#FFFFFF" stroke="#6FABE3" stroke-width="1.8"/><path d="M3.5 9.5h17" stroke="#6FABE3" stroke-width="1.8"/><path d="M8 3.5v3M16 3.5v3" stroke="#6FABE3" stroke-width="1.8" stroke-linecap="round"/><path d="M12 17.5s-3-1.7-3.6-3.3c-.4-1.1.3-2.2 1.4-2.2.9 0 1.6.5 2.2 1.1.6-.6 1.3-1.1 2.2-1.1 1.1 0 1.8 1.1 1.4 2.2-.6 1.6-3.6 3.3-3.6 3.3z" fill="#F0728E"/>',
  rescue:'<ellipse cx="12" cy="15" rx="5" ry="4.2" fill="#4FAE9A"/><circle cx="6" cy="9.5" r="2.2" fill="#4FAE9A"/><circle cx="10" cy="6" r="2.2" fill="#4FAE9A"/><circle cx="14" cy="6" r="2.2" fill="#4FAE9A"/><circle cx="18" cy="9.5" r="2.2" fill="#4FAE9A"/><path d="M12 18s-2.4-1.4-2.8-2.6c-.3-.9.2-1.7 1.1-1.7.7 0 1.2.4 1.7.9.5-.5 1-.9 1.7-.9.9 0 1.4.8 1.1 1.7-.4 1.2-2.8 2.6-2.8 2.6z" fill="#FFFFFF"/>',
  run:'<path d="M2.5 8.5h5M1.5 12.5h5M3 16.5h4" stroke="#6FABE3" stroke-width="2" stroke-linecap="round"/><ellipse cx="15.6" cy="15.6" rx="4.7" ry="3.9" fill="#F0A04B"/><circle cx="10.4" cy="10.6" r="1.9" fill="#F0A04B"/><circle cx="13.6" cy="7.4" r="1.9" fill="#F0A04B"/><circle cx="17.7" cy="7.4" r="1.9" fill="#F0A04B"/><circle cx="20.8" cy="10.6" r="1.9" fill="#F0A04B"/>',
  souv:'<path d="M4 10h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#C9A97A"/><path d="M3 7h18v4H3z" fill="#B9824F"/><path d="M10 13h4" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>',
};
const mini = (k, cls = '') => `<svg class="mini ${cls}" viewBox="0 0 24 24" aria-hidden="true">${MINI[k] || MINI.pet}</svg>`;
function iconFor(ic){
  const [type, id] = String(ic || '').split(':');
  if (type === 'treat'){
    const t = allTreats().find(x => x.id === id);
    if (t) return `<svg class="mini" viewBox="0 0 48 48" aria-hidden="true">${treatIcon(t)}</svg>`;
  }
  if (type === 'souv') return `<svg class="mini" viewBox="0 0 48 48" aria-hidden="true">${souvenirIcon(SOUV_BY_ID[id] ? SOUV_BY_ID[id].icon : 'stone')}</svg>`;
  return mini(MINI[type] ? type : 'pet');
}
function allTreats(){
  /* アルバムの おやつの 絵：おうちに いる 子の 種類 ぜんぶ（多頭飼いで 犬と ねこが いる ときも） */
  const list = [];
  new Set(petsOf(S).map(v => v.pet.species)).forEach(sp => (TREATS[sp] || []).forEach(t => list.push(t)));
  EVENTS.forEach(e => list.push(eventTreat(e)));
  return list;
}

/* ===== きょうのおねがい ===== */
function reqText(r){
  switch (r.type){
    case 'meal': return `ごはんを ${r.n}回 たべたい`;
    case 'treat': return r.n > 1 ? `おやつを ${r.n}こ ほしい` : 'おやつが ほしい';
    case 'treatId': { const t = allTreats().find(x => x.id === r.id); return `「${t ? t.ja : 'おやつ'}」が たべたい`; }
    case 'play': return isCat() ? `毛糸玉で ${r.n}回 あそびたい` : `ボールで ${r.n}回 あそびたい`;
    case 'pet': return `${r.n}回 なでなで してほしい`;
    case 'trick': return `げいを ${r.n}回 見せたい`;
    case 'dress': return 'きせかえ してほしい';
    case 'room': return 'もようがえ してみたい';
  }
  return '';
}
const REQ_ICON = { meal:'meal', treat:'treat', treatId:'treat', play:'play', pet:'pet', trick:'trick', dress:'dress', room:'room' };
/* the screen's view of today's requests (the rules decide; on the LINE screen this is a copy of the server's) */
const ensureDaily = () => Rules.ensureDaily(S);
const reqLeft = () => Rules.reqLeft(S);
const streakInfo = () => Rules.streakInfo(S);
const rescueReady = () => Rules.rescueReady(S);
const nextRescueDay = () => Rules.nextRescueDay(S);
function rescueModal(){
  setTimeout(() => Modal.show({
    label:'れんぞく記録をつないだ', confetti:true,
    html:() => `${petCard('', MPET.joy)}<h3>れんぞく記録が<br>つながった！</h3>
      <div class="stampbig rescue">${mini('rescue')}</div>
      <p>おやすみの日を おたすけスタンプで つないだよ<br>れんぞく <b>${S.streak.n}日</b>！</p>
      <button class="btn primary" type="button" data-close>やったね</button>`,
  }), 1200);
}
function brokeModal(e){
  Modal.show({
    label:'れんぞく記録',
    html:() => `${petCard('', MPET.pinch)}<h3>れんぞく記録が<br>とぎれちゃった…</h3>
      <p>きのうは おやすみだったね。<br>おたすけの おねがいは ${RESCUE_EVERY}日に 1回までなので、こんかいは つなげません。<br>つぎに つかえるのは <b>${mdOfKey(e.next)}</b>から。</p>
      <p class="quote">「また きょうから がんばろうね」</p>
      <button class="btn primary" type="button" data-close>うん</button>`,
  });
}
function pinchModal(e){
  Modal.show({
    label:'れんぞく記録のピンチ',
    html:() => `${petCard('', MPET.pinch)}<h3>れんぞく記録が ピンチ！</h3>
      <p>きのうは おやすみだったね。<br>きょうの うちに いつもの おねがい3つと、この おたすけの おねがいを かなえると、れんぞく <b>${e.n}日</b>の 記録が つづくよ。</p>
      <p class="rescueline">${mini('rescue')}<span><small>おたすけのおねがい</small>${esc(reqText(S.daily.rescue))}</span></p>
      <p class="note" style="margin:0 0 12px">おたすけは ${RESCUE_EVERY}日に 1回まで。2日いじょう あいたときは つなげません。</p>
      <div class="btnrow"><button class="btn" type="button" data-close="later">あとで</button><button class="btn primary" type="button" data-close="open">おねがいを見る</button></div>`,
  }).then(v => { if (v === 'open') openRequests(); });
}
function renderReqBadge(){
  const b = $('#reqBadge'), btn = $('#reqBtn');
  if (!b || !S) return;
  const n = reqLeft();
  b.textContent = n ? String(n) : '✓';
  b.classList.toggle('done', !n);
  btn.setAttribute('aria-label', n ? `きょうのおねがい（のこり${n}こ）` : 'きょうのおねがい（ぜんぶかなえた）');
}
function allDoneModal(e){
  setTimeout(() => Modal.show({
    label:'きょうのおねがい コンプリート', confetti:true,
    html:() => `${petCard('', MPET.joy)}<h3>きょうのおねがい<br>ぜんぶかなえた！</h3>
      <div class="stampbig">${mini('stamp')}</div>
      <p>ごほうび ♥+10<br>${e.bridged ? `おたすけスタンプで つながって<br>れんぞく <b>${S.streak.n}日</b>！` : e.waiting ? `あとは おたすけの おねがい<br>「${esc(reqText(S.daily.rescue))}」で<br>れんぞく <b>${(S.streak.saved ? S.streak.saved.n : 0) + 1}日</b>に つながるよ！` : S.streak.n > 1 ? `れんぞく <b>${S.streak.n}日</b>！` : 'スタンプカードに スタンプを おしたよ'}</p>
      <button class="btn primary" type="button" data-close>やったね</button>`,
  }), 1200);
}
function openRequests(){
  if (!S) return;
  ensureDaily();
  const D = S.daily;
  const si = streakInfo();
  const R = D.rescue && (si.pinch || D.rescue.done) ? D.rescue : null;
  const rescueCard = R ? `<div class="rescuebox">
      <p><b>れんぞく記録が ピンチ！</b>きのうは おやすみだったね。きょうの うちに いつもの 3つと、この おたすけの おねがいを ぜんぶ かなえると、れんぞく ${si.n}日の 記録が つづくよ。（おたすけは ${RESCUE_EVERY}日に 1回まで）</p>
      <div class="req rescue ${R.done ? 'done' : ''}"><div class="req-ic">${mini('rescue')}</div>
        <div class="req-body"><span class="evpill">おたすけ</span><b>${esc(reqText(R))}</b><div class="bar"><i style="width:${Math.round(R.got / R.n * 100)}%"></i></div></div>
        <div class="req-st">${R.done ? '<span class="okpill">かなえた</span>' : `<span class="cnt">${R.got}/${R.n}</span><small>♥+5</small>`}</div></div>
    </div>` : '';
  const cards = D.list.map(r => `<div class="req ${r.done ? 'done' : ''}">
      <div class="req-ic">${mini(REQ_ICON[r.type])}</div>
      <div class="req-body"><b>${esc(reqText(r))}</b>
        <div class="bar"><i style="width:${Math.round(r.got / r.n * 100)}%"></i></div></div>
      <div class="req-st">${r.done ? '<span class="okpill">かなえた</span>' : `<span class="cnt">${r.got}/${r.n}</span><small>♥+4</small>`}</div>
    </div>`).join('');
  const html = `<p class="sheet-sub">${esc(homeName())}からの、きょうの おねがいです。毎日 0時に 新しく なります。</p>
    ${rescueCard}<div class="reqs" style="--c:var(--berry)">${cards}</div>
    <div class="reqfoot"><span>${D.all ? '<b>きょうは ぜんぶ かなえました！</b>' : 'ぜんぶ かなえると <b>♥+10</b> と スタンプ'}</span><span>れんぞく ${si.n}日${si.pinch ? ' <span class="pinchpill">ピンチ</span>' : ''}</span></div>
    <button class="btn" type="button" id="toStamps">スタンプカードを見る</button>`;
  openSheet('きょうのおねがい', html, sh => {
    sh.querySelector('#toStamps').addEventListener('click', () => openAlbum('stamp'));
  });
}

/* ===== おるすばんのおみやげ（the rules pick it; the love is shown when the popup closes） ===== */
function souvenirModal(e){
  const pickS = SOUV_BY_ID[e.id];
  if (!pickS) return;
  Modal.show({
    label:'おるすばんのおみやげ',
    html:() => `<div class="souvwrap">${petCard('', MPET.souv, petOf(e.who))}<div class="souvitem"><svg viewBox="0 0 48 48" aria-hidden="true">${souvenirIcon(pickS.icon)}</svg>${e.isNew ? '<span class="newpill">NEW</span>' : ''}</div></div>
      <h3>おるすばん ありがとう！</h3>
      <p>${esc(petOf(e.who).pet.name)}が ${petOf(e.who).pet.species === 'cat' ? 'ねこの パトロール' : 'おさんぽ'}で<br><b>「${esc(pickS.ja)}」</b>を 見つけてきたよ</p>
      <p class="quote">「${esc(pickS.line)}」</p>
      <p class="gainline">♥+${e.bonus}</p>
      <button class="btn primary" type="button" data-close>ありがとう</button>`,
  }).then(() => { playEvents(e.after); commit(); });
}

/* ===== seasonal events ===== */
function eventModal(e){
  const ev = EVENTS.find(x => x.id === e.id);
  if (!ev) return;
  const w = WEAR_BY_ID[ev.gift];
  const trial = Object.assign({}, petWear(), { [w.slot]:w.id });
  Modal.show({
    label:ev.ja, confetti:true,
    html:`${petCard(trial, MPET.hello)}<h3>${esc(ev.ja)}が はじまったよ！</h3>
      <p class="quote">「${esc(ev.hello)}」</p>
      <p>期間中は おへやが かざりつけされて、限定の おやつ <b>「${esc(ev.treat.ja)}」</b>が あげられます。</p>
      ${e.had ? '' : `<p class="giftline"><span>${mini('gift')} プレゼント <b>「${esc(w.ja)}」</b></span></p>`}
      <div class="btnrow"><button class="btn" type="button" data-close="later">あとで</button><button class="btn primary" type="button" data-close="wear">つけてみる</button></div>`,
  }).then(async v => {
    if (v !== 'wear' || Act.waiting()) return;
    const r = await Act.run('dress', { slot:w.slot, id:w.id });
    if (!r.ok) return;
    playEvents(r.ev);
    Pet.mount(); commit();
    showOutfit(true);
  });
}
function annivModal(e){
  Modal.show({ label:'うちのこ記念日', confetti:true,
    html:`${petCard('', MPET.hello, petOf(e.who))}<h3>うちのこ記念日！</h3><p>${esc(petOf(e.who).pet.name)}が うちにきて、きょうで <b>${e.years}年</b>。<br>いつも ありがとう。</p><button class="btn primary" type="button" data-close>おめでとう</button>` });
}

/* ===== 多頭飼い：2ひきめ・3びきめを むかえられるように なった（2026-12-14。ns：ひらいた 数。2 と 3 が いっしょの ことも）=====
   1ぴきで 育てたい 人の ために「いまは いい」（あとからは プロフィールの「いっしょに くらす 子を むかえる」） */
function kidOpenModal(ns){
  if (!S || !ns.length) return;
  const have = 1 + kidsOf(S).length, open = ns.filter(k => k > have && k <= kidSlots(homeLv(S)));
  if (!open.length) return;   /* もう その 数 いる */
  const n = Math.max.apply(null, open), which = open.sort().map(k => k + 'ひきめ').join('・');
  Modal.show({ label:'いっしょに くらす 子', confetti:true,
    html:() => `${petCard('', MPET.hello)}<h3>いっしょに くらす 子を<br>むかえられるよ！</h3>
      <p>なかよしLv ${KID_LV[n - 2]} に とどいたので、${which}の 子を むかえられるように なりました。${have === 1 ? 'むかえると おへやも ひろく なります。' : ''}</p>
      <p class="note">1ぴきで のんびり 育てても だいじょうぶ。あとからでも、メニューの「いっしょに くらす 子を むかえる」から むかえられます。</p>
      <div class="btnrow"><button class="btn" type="button" data-close>いまは いい</button><button class="btn primary" type="button" data-close="kid">むかえる</button></div>`,
  }).then(v => { if (v === 'kid' && !Act.waiting()) Onboard.openKid(); });
}

/* ===== room: decoration, window view, seasonal decor ===== */
/* url('…') の 一重引用符：見本は style="…" の 中に 入るので、" だと とちゅうで とじる（2026-11-28 診断 C6-1。encodeURIComponent は ' を のこすが、SVG の 中に ' は 書かない） */
const svgUrl = s => `url('data:image/svg+xml,${encodeURIComponent(s)}')`;
function wallBg(W){
  const pc = W.pc, b = W.base;
  switch (W.pat){
    case 'dots': return `radial-gradient(${pc} 2px,transparent 2.6px) 0 0/22px 22px,${b}`;
    case 'stripe': return `repeating-linear-gradient(90deg,${pc} 0 14px,transparent 14px 34px),${b}`;
    case 'check': return `linear-gradient(90deg,${pc} 50%,transparent 0) 0 0/30px 30px,linear-gradient(${pc} 50%,transparent 0) 0 0/30px 30px,${b}`;
    case 'heart': return `${svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34"><path d="M10 15c-5-3-6-6-4.4-7.8 1.2-1.2 3.2-.9 4.4.6 1.2-1.5 3.2-1.8 4.4-.6C16 9 15 12 10 15z" fill="${pc}"/><path d="M27 32c-5-3-6-6-4.4-7.8 1.2-1.2 3.2-.9 4.4.6 1.2-1.5 3.2-1.8 4.4-.6C33 26 32 29 27 32z" fill="${pc}"/></svg>`)} 0 0/34px 34px,${b}`;
    case 'wood': return `repeating-linear-gradient(90deg,${pc} 0 2px,transparent 2px 46px),${b}`;
    case 'star': return `${svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="46" height="46"><path d="M12 6l1.6 3.6 3.9.4-2.9 2.6.8 3.8L12 14.5l-3.4 1.9.8-3.8-2.9-2.6 3.9-.4z" fill="${pc}"/><circle cx="34" cy="30" r="1.6" fill="${pc}"/><circle cx="26" cy="12" r="1" fill="${pc}"/><circle cx="8" cy="36" r="1.2" fill="${pc}"/></svg>`)} 0 0/46px 46px,${b}`;
  }
  return b;
}
function floorBg(F){
  switch (F.pat){
    case 'boards': return `repeating-linear-gradient(90deg,rgba(120,80,40,.10) 0 2px,transparent 2px 64px),linear-gradient(${F.c1},${F.c2})`;
    case 'tatami': return `repeating-linear-gradient(90deg,rgba(90,90,30,.22) 0 3px,transparent 3px 96px),repeating-linear-gradient(0deg,rgba(90,90,30,.08) 0 1px,transparent 1px 5px),linear-gradient(${F.c1},${F.c2})`;
    case 'tile': return `conic-gradient(${F.c2} 25%,${F.c1} 0 50%,${F.c2} 0 75%,${F.c1} 0) 0 0/40px 40px`;
  }
  return `radial-gradient(rgba(255,255,255,.28) 1px,transparent 1.6px) 0 0/7px 7px,linear-gradient(${F.c1},${F.c2})`;
}
function rugBg(G){
  if (G.none) return 'none';
  if (G.stripe) return `repeating-linear-gradient(90deg,${G.stripe[0]} 0 18px,${G.stripe[1]} 18px 30px)`;
  if (G.id === 'tricolore') return `radial-gradient(ellipse closest-side,#1F4FA3 0 68%,#FFFFFF 68% 76%,#D9272E 76% 86%,#1F4FA3 86% 100%)`;
  const [a, b, c] = G.rings;
  return `radial-gradient(ellipse closest-side,${a} 0 58%,${b} 58% 63%,${c} 63% 100%)`;
}
function viewSvg(id){
  switch (id){
    case 'town': return '<g fill="var(--vw1)"><rect x="2" y="78" width="16" height="50"/><rect x="20" y="66" width="14" height="62"/><rect x="36" y="84" width="18" height="44"/><rect x="56" y="70" width="12" height="58"/><rect x="70" y="80" width="14" height="48"/><rect x="86" y="62" width="14" height="66"/></g>' +
      '<g fill="var(--vwin)"><rect x="6" y="84" width="3" height="4"/><rect x="11" y="92" width="3" height="4"/><rect x="24" y="72" width="3" height="4"/><rect x="28" y="82" width="3" height="4"/><rect x="41" y="90" width="3" height="4"/><rect x="47" y="98" width="3" height="4"/><rect x="60" y="76" width="3" height="4"/><rect x="74" y="88" width="3" height="4"/><rect x="90" y="70" width="3" height="4"/><rect x="94" y="80" width="3" height="4"/></g>';
    case 'mountain': return '<path d="M-5 128L30 66l22 30 18-24 36 56z" fill="var(--vw1)"/><path d="M30 66l-8 14 5-2 3 5 4-6 4 3z" fill="#FFFFFF" opacity=".9"/><path d="M-5 128c20-14 50-18 110-8v8z" fill="var(--vw2)"/>';
    case 'sea': return '<rect x="0" y="86" width="100" height="42" fill="var(--vsea)"/><path d="M0 92q6-3 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0M0 102q6-3 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".6"/><path d="M0 116c30-6 60-6 100 0v12H0z" fill="#F3DFB4"/>';
    case 'forest': return '<g fill="var(--vw2)"><circle cx="8" cy="96" r="16"/><circle cx="32" cy="88" r="18"/><circle cx="58" cy="94" r="16"/><circle cx="84" cy="86" r="19"/></g><g fill="var(--vw1)"><circle cx="18" cy="110" r="16"/><circle cx="46" cy="106" r="17"/><circle cx="74" cy="110" r="16"/><circle cx="98" cy="104" r="14"/></g><rect x="0" y="116" width="100" height="12" fill="var(--vw1)"/>';
  }
  return '';
}
function garland(shape, cols){
  const W = 100, pts = 11;
  let s = `<path d="M0 3Q50 14 100 3" stroke="#B9A79A" stroke-width=".6" fill="none"/>`;
  for (let i = 1; i < pts; i++){
    const x = i * W / pts, t = x / W, y = 3 + 11 * 4 * t * (1 - t) * .5 + 1;
    const c = cols[i % cols.length];
    if (shape === 'flag') s += `<path d="M${(x - 3).toFixed(1)} ${y.toFixed(1)}h6l-3 6z" fill="${c}"/>`;
    else if (shape === 'heart') s += `<path d="M${x.toFixed(1)} ${(y + 6).toFixed(1)}c-4-2.4-4.6-4.6-3.4-5.8.9-.9 2.6-.6 3.4.5.8-1.1 2.5-1.4 3.4-.5 1.2 1.2.6 3.4-3.4 5.8z" fill="${c}"/>`;
    else if (shape === 'star') s += `<path d="M${x.toFixed(1)} ${(y).toFixed(1)}l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="${c}"/>`;
    else if (shape === 'ball') s += `<circle cx="${x.toFixed(1)}" cy="${(y + 2.5).toFixed(1)}" r="2.4" fill="${c}"/>`;
    else if (shape === 'flower') s += `<circle cx="${x.toFixed(1)}" cy="${(y + 2.5).toFixed(1)}" r="2.6" fill="${c}"/><circle cx="${x.toFixed(1)}" cy="${(y + 2.5).toFixed(1)}" r="1" fill="#F5C04A"/>`;
    /* もみじの はっぱ（もみじがり。2026-11-27） */
    else if (shape === 'leaf') s += `<path transform="translate(${x.toFixed(1)} ${(y + 3).toFixed(1)}) scale(.16)" d="M0-17l3.2 7.4 6.4-3.4-1.8 7.6 7.6.6-5.4 5.2 4.6 4.4-8-.2-.8 8.4L0 7.6-5.8 13-6.6 4.6l-8 .2 4.6-4.4-5.4-5.2 7.6-.6-1.8-7.6 6.4 3.4z" fill="${c}"/>`;
  }
  return `<svg class="garland" viewBox="0 0 100 18" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
}
const SEASON_DECOR = {
  halloween:{ g:['flag', ['#F0A04B','#7D5BA6','#2E2A33']], item:'<svg viewBox="0 0 80 70"><path d="M40 30c-14 0-22 7-22 17s10 15 22 15 22-5 22-15-8-17-22-17z" fill="#F0A04B" stroke="#A8642A" stroke-width="2.4"/><path d="M40 31c-6 4-6 26 0 30M40 31c6 4 6 26 0 30" fill="none" stroke="#C97A30" stroke-width="2"/><path d="M30 42l5 4-5 1zM50 42l-5 4 5 1z" fill="#5A3A24"/><path d="M31 53q9 6 18 0" stroke="#5A3A24" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M40 30c0-6 3-9 7-9" stroke="#5C8A3A" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="66" cy="58" r="7" fill="#9F8BD6" stroke="#6E5AA8" stroke-width="2"/><circle cx="14" cy="60" r="6" fill="#F7A9C4" stroke="#B5577A" stroke-width="2"/></svg>' },
  christmas:{ g:['ball', ['#E8505A','#F5C843','#3E8A45','#FFFFFF']], item:'<svg viewBox="0 0 80 90"><path d="M40 6L16 40h10L10 62h14L6 82h68L56 62h14L54 40h10z" fill="#3E8A45" stroke="#24602C" stroke-width="2.4" stroke-linejoin="round"/><rect x="34" y="80" width="12" height="9" fill="#8B5A3C"/><path d="M40 0l2.2 4.6 5 .5-3.8 3.4 1.1 5L40 11l-4.5 2.5 1.1-5L32.8 5l5-.5z" fill="#F5C843"/><circle cx="30" cy="36" r="3" fill="#E8505A"/><circle cx="48" cy="52" r="3" fill="#F5C843"/><circle cx="26" cy="68" r="3" fill="#7EC4E8"/><circle cx="54" cy="72" r="3" fill="#E8505A"/></svg>' },
  newyear:{ g:['flag', ['#E8505A','#FFFFFF','#F5C843']], item:'<svg viewBox="0 0 80 70"><path d="M10 66h60l-6-12H16z" fill="#C9A97A" stroke="#8B6A3E" stroke-width="2"/><ellipse cx="40" cy="48" rx="26" ry="10" fill="#FFFFFF" stroke="#B9B4C2" stroke-width="2.4"/><ellipse cx="40" cy="36" rx="19" ry="8" fill="#FFFFFF" stroke="#B9B4C2" stroke-width="2.4"/><circle cx="40" cy="24" r="8" fill="#F5A43A" stroke="#C47A1E" stroke-width="2"/><path d="M40 16c2-4 6-5 9-3-3 3-6 4-9 3z" fill="#5C8A3A"/></svg>' },
  valentine:{ g:['heart', ['#F0728E','#F7A9C4','#E8505A']], item:'<svg viewBox="0 0 80 70"><rect x="16" y="30" width="48" height="36" rx="4" fill="#F497B0" stroke="#B5577A" stroke-width="2.4"/><rect x="12" y="24" width="56" height="12" rx="3" fill="#F7A9C4" stroke="#B5577A" stroke-width="2.4"/><path d="M40 24v42" stroke="#FFFFFF" stroke-width="5"/><path d="M40 24c-6-12-18-9-14-2 3 4 9 3 14 2zM40 24c6-12 18-9 14-2-3 4-9 3-14 2z" fill="#FFFFFF" stroke="#B5577A" stroke-width="2"/></svg>' },
  sakura:{ g:['flower', ['#F9C6D3','#FBD9E2','#F4B4C6']], item:'<svg viewBox="0 0 80 90"><path d="M30 60h20l-3 28H33z" fill="#7EC4E8" stroke="#3E7FA8" stroke-width="2.2"/><path d="M40 62C38 40 26 26 14 18M40 62c2-22 14-36 28-42M40 62c0-20 4-34 2-48" stroke="#8B5A3C" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + [[14,18],[24,26],[68,20],[56,30],[42,14],[34,36],[50,42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#F9C6D3" stroke="#D98AA0" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="1.8" fill="#E8869E"/>`).join('') + '</svg>' },
  kodomo:{ g:['flag', ['#5B8FD9','#E8505A','#F5C843','#7CC26A']], item:'<svg viewBox="0 0 80 100"><path d="M10 98V6" stroke="#8B5A3C" stroke-width="3.4" stroke-linecap="round"/><circle cx="10" cy="6" r="4" fill="#F5C843"/><path d="M12 14h50l8 8-8 8H12z" fill="#2E2A33"/><path d="M12 38h44l8 8-8 8H12z" fill="#E8505A"/><path d="M12 62h36l8 8-8 8H12z" fill="#5B8FD9"/><circle cx="20" cy="22" r="3" fill="#FFFFFF"/><circle cx="20" cy="46" r="3" fill="#FFFFFF"/><circle cx="20" cy="70" r="3" fill="#FFFFFF"/></svg>' },
  tsuyu:{ g:['ball', ['#9FB4EA','#B9A6E6','#8FC7EA']], item:'<svg viewBox="0 0 80 90"><path d="M40 4v14" stroke="#9AA3B5" stroke-width="1.6"/><circle cx="40" cy="28" r="11" fill="#FFFFFF" stroke="#9AA3B5" stroke-width="2.2"/><path d="M29 34c-6 14-4 22 11 22s17-8 11-22" fill="#FFFFFF" stroke="#9AA3B5" stroke-width="2.2"/><circle cx="36" cy="27" r="1.4" fill="#3A3147"/><circle cx="44" cy="27" r="1.4" fill="#3A3147"/><path d="M37 31q3 2 6 0" stroke="#3A3147" stroke-width="1.4" fill="none"/><path d="M33 38h14" stroke="#F0728E" stroke-width="2.6" stroke-linecap="round"/></svg>' },
  tanabata:{ g:['star', ['#F5C843','#FFFFFF','#9FB4EA']], item:'<svg viewBox="0 0 80 100"><path d="M40 98C40 70 38 40 34 6" stroke="#5C8A3A" stroke-width="3.4" fill="none" stroke-linecap="round"/>' + [[22,26],[52,22],[18,48],[58,46],[26,70],[56,70]].map(([x, y], i) => `<path d="M${x} ${y}c${x < 40 ? 10 : -10} -4 ${x < 40 ? 14 : -14} -2 ${x < 40 ? 16 : -16} 2" stroke="#7CC26A" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="${x - 3}" y="${y + 2}" width="6" height="14" rx="1" fill="${['#F0728E','#F5C843','#7EC4E8','#B8A6EC','#7CC26A','#F0A04B'][i]}"/>`).join('') + '</svg>' },
  summer:{ g:null, item:'<svg viewBox="0 0 80 70"><path d="M8 50h64a32 32 0 0 1-64 0z" transform="translate(0 -14)" fill="#E8505A" stroke="#3E8A45" stroke-width="4"/><g fill="#2E2A33"><ellipse cx="26" cy="44" rx="1.6" ry="2.6"/><ellipse cx="40" cy="48" rx="1.6" ry="2.6"/><ellipse cx="54" cy="44" rx="1.6" ry="2.6"/></g></svg>', hang:'<svg viewBox="0 0 40 60"><path d="M20 0v12" stroke="#9AA3B5" stroke-width="1.4"/><path d="M8 26a12 12 0 0 1 24 0z" fill="#CDEEF7" stroke="#6FA8C2" stroke-width="1.8"/><path d="M12 22q4-4 8 0" stroke="#F0728E" stroke-width="2" fill="none"/><path d="M20 26v10" stroke="#9AA3B5" stroke-width="1"/><rect x="15" y="36" width="10" height="20" rx="1" fill="#FFF3C9" stroke="#C9A44C" stroke-width="1.2"/></svg>' },
  tsukimi:{ g:null, item:'<svg viewBox="0 0 80 90"><path d="M24 88V40M28 88C28 60 22 36 10 22M30 88c0-30 8-50 22-62" stroke="#B9A06A" stroke-width="2.4" fill="none"/><path d="M10 22c-4 6-2 12 2 14M52 26c4-4 10-4 12 0M24 40c-4-6-2-14 4-16" stroke="#E7D9B0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M44 88h30l-4-8H48z" fill="#C9A97A"/><circle cx="52" cy="74" r="6" fill="#FFFFFF" stroke="#C9B9B0" stroke-width="1.6"/><circle cx="66" cy="74" r="6" fill="#FFFFFF" stroke="#C9B9B0" stroke-width="1.6"/><circle cx="59" cy="64" r="6" fill="#FFFFFF" stroke="#C9B9B0" stroke-width="1.6"/></svg>' },
  /* 2026-11-27：もみじがり（もみじの ガーランド・おちばと やきいも）・としこし（こたつと みかん）・せつぶん（旗・ますと おにの おめん）・ひなまつり（ももの 花・おひなさま） */
  momiji:{ g:['leaf', ['#E8505A','#F0A04B','#F5C843','#D9772E']],
    item:'<svg viewBox="0 0 80 70"><path d="M8 66c4-14 18-22 32-22s28 8 32 22z" fill="#E7A05A" stroke="#A8642A" stroke-width="2.2"/>' +
      [[20,56,'#E8505A',-20],[34,50,'#F5C843',10],[48,52,'#D9772E',-8],[60,58,'#E8505A',24],[28,62,'#F0A04B',0],[52,63,'#F5C843',-30]].map(([x, y, c, r]) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(.42)" d="M0-17l3.2 7.4 6.4-3.4-1.8 7.6 7.6.6-5.4 5.2 4.6 4.4-8-.2-.8 8.4L0 7.6-5.8 13-6.6 4.6l-8 .2 4.6-4.4-5.4-5.2 7.6-.6-1.8-7.6 6.4 3.4z" fill="${c}" stroke="${mix(c, '#2A1E2A', .35)}" stroke-width="2.4" stroke-linejoin="round"/>`).join('') +
      '<g transform="rotate(-14 50 40)"><path d="M30 40c2-8 14-12 26-9 6 2 6 9 0 12-10 5-27 6-26-3z" fill="#9B5C9E" stroke="#6E3E73" stroke-width="2.2"/><ellipse cx="58" cy="35" rx="3.6" ry="5.4" fill="#F7D774" stroke="#6E3E73" stroke-width="2"/></g>' +
      '<path d="M44 26q-3-6 0-12M52 24q-3-6 0-12" stroke="#BDB5C8" stroke-width="2" fill="none" stroke-linecap="round"/></svg>' },
  toshikoshi:{ g:null,
    item:'<svg viewBox="0 0 80 70"><path d="M6 66l6-26h56l6 26z" fill="#E8505A" stroke="#9A2E36" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M14 50h52M10 60h60" stroke="#F7C1C6" stroke-width="2" stroke-dasharray="4 4"/>' +
      '<rect x="4" y="34" width="72" height="8" rx="2" fill="#C9A97A" stroke="#8B6A3E" stroke-width="2.2"/>' +
      '<path d="M26 34c0-6 6-8 14-8s14 2 14 8z" fill="#E6D2AE" stroke="#8B6A3E" stroke-width="2"/>' +
      [[32,24],[44,22],[38,16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#F5A031" stroke="#B8691C" stroke-width="1.8"/><path d="M${x} ${y - 6}l1-2" stroke="#3E7A30" stroke-width="2" stroke-linecap="round"/>`).join('') + '</svg>' },
  setsubun:{ g:['flag', ['#E8505A','#5B8FD9','#F5C843']],
    item:'<svg viewBox="0 0 80 70"><path d="M6 40h40l-3 26H9z" fill="#D9B886" stroke="#8B6A3E" stroke-width="2.2" stroke-linejoin="round"/><path d="M6 40h40" stroke="#8B6A3E" stroke-width="3"/>' +
      [[14,38],[21,36],[28,38],[35,36],[18,32],[30,32],[25,30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#EED19A" stroke="#B08A4E" stroke-width="1.4"/>`).join('') +
      '<g transform="rotate(10 60 40)"><ellipse cx="60" cy="42" rx="16" ry="18" fill="#E8505A" stroke="#9A2E36" stroke-width="2.2"/><path d="M50 26l-3-12 7 9zM70 26l3-12-7 9z" fill="#F5C843" stroke="#A8822A" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M50 38q4-4 8 0M62 38q4-4 8 0" stroke="#2E2A33" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M53 49q7 5 14 0" stroke="#2E2A33" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M55 50l1.4 3 1.4-3M62 50l1.4 3 1.4-3" fill="#FFFFFF"/>' +
      '<path d="M46 30q-4-8 2-14M74 30q4-8-2-14" stroke="#5A3A24" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>' },
  hina:{ g:['flower', ['#F7A8C0','#FFFFFF','#FBC9D8']],
    item:'<svg viewBox="0 0 80 80"><path d="M2 78h76l-4-14H6z" fill="#E8505A" stroke="#9A2E36" stroke-width="2.2" stroke-linejoin="round"/><path d="M8 64h64" stroke="#F5C843" stroke-width="2"/>' +
      '<path d="M10 62l6-26h16l6 26z" fill="#2E3A6E" stroke="#1C2448" stroke-width="2" stroke-linejoin="round"/><path d="M18 36l6 26M30 36l-6 26" stroke="#5B6FB0" stroke-width="2"/><circle cx="24" cy="28" r="9" fill="#FBF3EA" stroke="#C9B9B0" stroke-width="2"/><path d="M15 25q9-10 18 0" fill="#2E2A33"/><rect x="21" y="13" width="6" height="9" rx="2" fill="#2E2A33"/><path d="M21 31q3 2 6 0" stroke="#3A2A33" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M42 62l6-26h16l6 26z" fill="#E8505A" stroke="#9A2E36" stroke-width="2" stroke-linejoin="round"/><path d="M50 36l6 26M62 36l-6 26" stroke="#F7C1C6" stroke-width="2"/><path d="M44 52h24" stroke="#F5C843" stroke-width="3"/><circle cx="56" cy="28" r="9" fill="#FBF3EA" stroke="#C9B9B0" stroke-width="2"/><path d="M47 27q9-12 18 0" fill="#2E2A33"/><path d="M50 18l6-6 6 6" fill="#F5C843" stroke="#A8822A" stroke-width="1.4" stroke-linejoin="round"/><path d="M53 31q3 2 6 0" stroke="#3A2A33" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="20" cy="31" r="2" fill="#FF9DB2" opacity=".7"/><circle cx="28" cy="31" r="2" fill="#FF9DB2" opacity=".7"/><circle cx="52" cy="31" r="2" fill="#FF9DB2" opacity=".7"/><circle cx="60" cy="31" r="2" fill="#FF9DB2" opacity=".7"/></svg>' }
};
function applyRoom(){
  if (!S) return;
  const R = S.room;
  const W = findDecor('wall', R.wall), F = findDecor('floor', R.floor), G = findDecor('rug', R.rug), B = findDecor('bed', R.bed), V = findDecor('view', R.view);
  world.querySelectorAll('.wall').forEach(el => { el.style.background = wallBg(W); });
  $('#floor').style.background = floorBg(F);
  stage.style.setProperty('--slab', mix(F.c2, '#6A4A34', .28));   /* ゆかの あつみの 色（ゆかより 少し こく） */
  const rug = $('.rug');
  rug.hidden = !!G.none;
  rug.style.background = rugBg(G);
  stage.style.setProperty('--bed', B.c); stage.style.setProperty('--bedI', B.i); stage.style.setProperty('--bedL', B.l);
  $('#viewArt').innerHTML = viewSvg(V.id);
  stage.dataset.walldark = W.id === 'starry' ? '1' : '';
  if (Room.cw) Room.place();   /* 家具の 置き方（S.room.place）も */
  renderSeason();
}
/* 季節の 置きものを ゆかに おく（2026-12-01、N-3）：絵の 下の よはく（viewBox の 下から 絵の いちばん 下まで。線の はば 半分も）を はかって、
   その ぶん 下げる（--gap。.evitem の 高さに たいする %）。かげ（::before）も 絵の 下に。はかれない ときは 0 */
function floorItem(it){
  const svg = it && it.querySelector('svg');
  if (!svg) return;
  try {
    const vb = svg.viewBox && svg.viewBox.baseVal, bb = svg.getBBox();
    if (vb && vb.height && bb && bb.height){
      const gap = (vb.height - (bb.y + bb.height) - 1.1) / vb.height * 100;
      it.style.setProperty('--gap', Math.max(-3, Math.min(12, gap)).toFixed(2) + '%');
    }
  } catch(e){}
}
function renderSeason(){
  const box = $('#evDeco'), hang = $('#evHang'), weather = $('#weather');
  const ev = S && S.room.season ? activeEvent() : null;
  const sd = ev ? SEASON_DECOR[ev.decor] : null;
  /* ガーランドは かべ 2まいに 1本ずつ、置きものは ゆかの 上（場所は Room.place） */
  { const g = sd && sd.g ? garland(sd.g[0], sd.g[1]) : ''; world.querySelectorAll('.wall .gl').forEach(el => { el.innerHTML = g; }); }
  box.innerHTML = sd ? `<div class="evitem">${sd.item}</div>` : '';
  hang.innerHTML = sd && sd.hang ? sd.hang : (ev && ev.decor === 'tsuyu' ? SEASON_DECOR.tsuyu.item : '');
  if (ev && ev.decor === 'tsuyu'){ box.querySelector('.evitem') && box.querySelector('.evitem').remove(); }
  floorItem(box.querySelector('.evitem'));
  const w = S && S.room.season ? weatherOf() : null;
  weather.className = 'weather' + (w ? ' w-' + w : '');
  stage.dataset.event = ev ? ev.id : '';
}

/* ===== おきもの（2026-12-14 多頭飼い だんかい 4。docs/TATOU_DESIGN.md 8章）=====
   正面の 絵（家具と 同じ 見え方。見本 7 の 絵＝tools/oki_sample.py）。データ・ルールは js_data3.js の OKI と Rules.oki・Rules.place（場所は ゆかの マス）、
   3D の 形は src/room3d/oki.js。[viewBox, 絵] */
const OKI_ART = {
  bear:['0 0 64 66', '<ellipse cx="32" cy="63" rx="22" ry="3" fill="rgba(58,40,60,.16)"/><ellipse cx="32" cy="46" rx="17" ry="15" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.4"/><ellipse cx="32" cy="49" rx="9" ry="8" fill="#F0D2B0"/><ellipse cx="20" cy="58" rx="7" ry="5" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.2"/><ellipse cx="44" cy="58" rx="7" ry="5" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.2"/><circle cx="18" cy="12" r="6.5" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.2"/><circle cx="46" cy="12" r="6.5" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.2"/><circle cx="32" cy="22" r="14" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.4"/><ellipse cx="32" cy="27" rx="6.5" ry="5" fill="#F0D2B0"/><circle cx="26.5" cy="20" r="1.9" fill="#3A2F3A"/><circle cx="37.5" cy="20" r="1.9" fill="#3A2F3A"/><ellipse cx="32" cy="25.5" rx="2.2" ry="1.6" fill="#3A2F3A"/><path d="M24 35l8 3 8-3-2 6-6-2-6 2z" fill="#F0728E" stroke="#B5577A" stroke-width="1.6" stroke-linejoin="round"/>'],
  toybox:['0 0 100 86', '<ellipse cx="50" cy="82" rx="42" ry="4" fill="rgba(58,40,60,.16)"/><circle cx="32" cy="30" r="11" fill="#6FABE3" stroke="#3F74A8" stroke-width="2.2"/><path d="M27 22c3 4 3 12 0 16M37 22c-3 4-3 12 0 16" stroke="#FFFFFF" stroke-width="2" fill="none"/><path d="M54 36L72 22" stroke="#C9A97A" stroke-width="10" stroke-linecap="round"/><circle cx="56.1" cy="38.8" r="5" fill="#C9A97A"/><circle cx="51.9" cy="33.2" r="5" fill="#C9A97A"/><circle cx="74.1" cy="24.8" r="5" fill="#C9A97A"/><circle cx="69.9" cy="19.2" r="5" fill="#C9A97A"/><path d="M54 36L72 22" stroke="#FFF6E6" stroke-width="6" stroke-linecap="round"/><circle cx="56.1" cy="38.8" r="3.4" fill="#FFF6E6"/><circle cx="51.9" cy="33.2" r="3.4" fill="#FFF6E6"/><circle cx="74.1" cy="24.8" r="3.4" fill="#FFF6E6"/><circle cx="69.9" cy="19.2" r="3.4" fill="#FFF6E6"/><rect x="8" y="34" width="84" height="46" rx="6" fill="#F5C562" stroke="#B98A2E" stroke-width="2.6"/><rect x="8" y="34" width="84" height="10" rx="4" fill="#F8D584" stroke="#B98A2E" stroke-width="2.4"/><g fill="#E0A63C"><ellipse cx="50" cy="65" rx="7" ry="6"/><circle cx="41" cy="56" r="3"/><circle cx="47" cy="53" r="3"/><circle cx="53" cy="53" r="3"/><circle cx="59" cy="56" r="3"/></g>'],
  table:['0 0 84 84', '<ellipse cx="42" cy="80" rx="24" ry="3.5" fill="rgba(58,40,60,.16)"/><path d="M42 38v38M30 78h24" stroke="#8A5A3B" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="42" cy="37" rx="38" ry="11" fill="#E0B07A" stroke="#8A5A3B" stroke-width="2.6"/><ellipse cx="42" cy="34" rx="38" ry="11" fill="#F0C997" stroke="#8A5A3B" stroke-width="2.6"/><path d="M24 20h14l-2 11h-10z" fill="#FFFFFF" stroke="#C9B8A6" stroke-width="2" stroke-linejoin="round"/><path d="M38 23c4 0 4 6 0 6" stroke="#C9B8A6" stroke-width="2" fill="none"/><path d="M52 18h10l-1 13h-8z" fill="#A6E0D2" stroke="#3C8C7A" stroke-width="2" stroke-linejoin="round"/><path d="M57 18V9" stroke="#3F8A57" stroke-width="2"/><circle cx="57" cy="7" r="4.5" fill="#F0728E" stroke="#B5577A" stroke-width="1.6"/>'],
  shelf:['0 0 110 116', '<ellipse cx="55" cy="112" rx="50" ry="4" fill="rgba(58,40,60,.16)"/><rect x="8" y="10" width="94" height="100" rx="5" fill="#E0B07A" stroke="#8A5A3B" stroke-width="2.6"/><rect x="15" y="17" width="80" height="38" rx="2" fill="#B98552"/><rect x="15" y="62" width="80" height="40" rx="2" fill="#B98552"/><rect x="19" y="24" width="9" height="31" fill="#F0728E" stroke="#A64A63" stroke-width="1.6"/><rect x="29" y="20" width="8" height="35" fill="#6FABE3" stroke="#3F74A8" stroke-width="1.6"/><rect x="38" y="27" width="10" height="28" fill="#7CC28F" stroke="#3F8A57" stroke-width="1.6"/><rect x="49" y="22" width="7" height="33" fill="#F5C562" stroke="#B98A2E" stroke-width="1.6"/><path d="M58 55l10-30 8 3-10 30z" fill="#B8A6EC" stroke="#7D68B8" stroke-width="1.6" stroke-linejoin="round"/><path d="M82 45h10l-2 10h-6z" fill="#F1A889" stroke="#B46B50" stroke-width="1.6" stroke-linejoin="round"/><path d="M87 45c-4-6-6-10-4-14 4 2 5 8 4 14zM87 45c2-6 5-9 8-10 0 5-3 8-8 10z" fill="#7CC28F" stroke="#3F8A57" stroke-width="1.4" stroke-linejoin="round"/><rect x="20" y="78" width="34" height="24" rx="4" fill="#F3D9A4" stroke="#B08A55" stroke-width="1.8"/><path d="M20 86h34M20 94h34" stroke="#B08A55" stroke-width="1.2"/><circle cx="74" cy="92" r="10" fill="#F0728E" stroke="#B5577A" stroke-width="1.8"/><path d="M66 88c6 3 10 3 16 0" stroke="#FFFFFF" stroke-width="1.6" fill="none"/>'],
  tower:['0 0 90 160', '<ellipse cx="45" cy="156" rx="38" ry="4" fill="rgba(58,40,60,.16)"/><rect x="20" y="58" width="12" height="84" fill="#E9CFA0" stroke="#B08A55" stroke-width="2.2"/><rect x="58" y="96" width="12" height="46" fill="#E9CFA0" stroke="#B08A55" stroke-width="2.2"/><path d="M20 70h12M20 80h12M20 90h12M20 100h12M20 110h12M20 120h12M20 130h12M58 106h12M58 116h12M58 126h12" stroke="#B08A55" stroke-width="1.6"/><rect x="8" y="140" width="74" height="14" rx="5" fill="#C9B3E8" stroke="#8C74B8" stroke-width="2.4"/><rect x="44" y="70" width="40" height="28" rx="6" fill="#C9B3E8" stroke="#8C74B8" stroke-width="2.4"/><circle cx="64" cy="86" r="8" fill="#6E5A92"/><rect x="6" y="48" width="44" height="12" rx="5" fill="#C9B3E8" stroke="#8C74B8" stroke-width="2.4"/><path d="M14 60v18" stroke="#8C7A86" stroke-width="1.6"/><circle cx="14" cy="82" r="5" fill="#F0728E" stroke="#B5577A" stroke-width="1.8"/>'],
  sofa:['0 0 160 104', '<ellipse cx="80" cy="100" rx="72" ry="4.5" fill="rgba(58,40,60,.16)"/><path d="M26 88v10M134 88v10" stroke="#8A5A3B" stroke-width="5" stroke-linecap="round"/><rect x="18" y="20" width="124" height="48" rx="18" fill="#F2A7A0" stroke="#B9665F" stroke-width="2.6"/><rect x="14" y="58" width="132" height="32" rx="12" fill="#F6BDB6" stroke="#B9665F" stroke-width="2.6"/><path d="M80 61v27" stroke="#B9665F" stroke-width="2.2" stroke-linecap="round"/><rect x="4" y="44" width="26" height="46" rx="12" fill="#F2A7A0" stroke="#B9665F" stroke-width="2.6"/><rect x="130" y="44" width="26" height="46" rx="12" fill="#F2A7A0" stroke="#B9665F" stroke-width="2.6"/><rect x="36" y="33" width="30" height="24" rx="9" fill="#FFF3D6" stroke="#C9A97A" stroke-width="2.2" transform="rotate(-8 51 45)"/>'],
  house:['0 0 120 104', '<ellipse cx="60" cy="100" rx="54" ry="4.5" fill="rgba(58,40,60,.16)"/><path d="M10 92C10 40 32 14 60 14s50 26 50 78z" fill="#B8D9F2" stroke="#4F86B8" stroke-width="2.6" stroke-linejoin="round"/><path d="M34 90C34 50 44 24 60 14M86 90C86 50 76 24 60 14" stroke="#4F86B8" stroke-width="2" fill="none"/><path d="M40 92c0-26 9-40 20-40s20 14 20 40z" fill="#3F5C80"/><ellipse cx="60" cy="88" rx="17" ry="5" fill="#F3B9C6"/><rect x="4" y="88" width="112" height="10" rx="5" fill="#9CC5E8" stroke="#4F86B8" stroke-width="2.4"/><circle cx="60" cy="12" r="4.5" fill="#F5C562" stroke="#B98A2E" stroke-width="1.6"/>'],
  bigplant:['0 0 90 150', '<ellipse cx="45" cy="146" rx="26" ry="3.6" fill="rgba(58,40,60,.16)"/><g fill="#5DAE74" stroke="#2F7446" stroke-width="2.4" stroke-linejoin="round"><path d="M45 100C30 92 10 80 8 56c16 0 30 14 37 44z"/><path d="M45 100c6-26 20-44 38-46-2 22-18 38-38 46z"/><path d="M45 100C36 76 34 50 44 18c12 22 12 52 1 82z"/></g><g fill="#3F8A57"><ellipse cx="24" cy="70" rx="3" ry="2"/><ellipse cx="66" cy="70" rx="3" ry="2"/><ellipse cx="44" cy="48" rx="2" ry="3"/></g><path d="M24 100h42l-5 42a5 5 0 0 1-5 4H34a5 5 0 0 1-5-4z" fill="#EDE3D6" stroke="#9C8B7A" stroke-width="2.4" stroke-linejoin="round"/><path d="M22 100h46" stroke="#9C8B7A" stroke-width="5" stroke-linecap="round"/>'],
};
/* おへやに 出す（Room.place から）：出して いる ものだけ 絵を 作る（しまった ものは けす）。はばは --cw の 倍（.oki の --ow）・足もとが その マス・奥ゆきの かさなりは 家具と 同じ */
function renderOki(){
  const have = {};
  for (const x of S ? Rules.okis(S) : []){
    const o = OKI_BY_ID[x.id], q = `.oki[data-oki="${o.id}"]`;
    have[o.id] = true;
    if (!world.querySelector(q)) world.insertAdjacentHTML('beforeend', `<svg class="oki" data-oki="${o.id}" viewBox="${OKI_ART[o.id][0]}" aria-hidden="true" style="--ow:${o.w}">${OKI_ART[o.id][1]}</svg>`);
    const el = world.querySelector(q), p = Room.pt(x.at[0], x.at[1]);
    el.style.left = p.x.toFixed(3) + '%'; el.style.top = p.y.toFixed(3) + '%'; el.style.zIndex = String(Room.zi(p.y));
  }
  world.querySelectorAll('.oki').forEach(el => { if (!have[el.dataset.oki]) el.remove(); });
}
/* もようがえの タイルの 絵 */
function okiSvg(id){ const a = OKI_ART[id]; return `<svg viewBox="${a[0]}" aria-hidden="true">${a[1]}</svg>`; }

/* ===== room tab inside きせかえ ===== */
let roomCat = 'wall';
function roomSwatch(cat, d){
  if (cat === 'wall') return `<span class="rsw" style="background:${wallBg(d)}"></span>`;
  if (cat === 'floor') return `<span class="rsw" style="background:${floorBg(d)}"></span>`;
  if (cat === 'rug') return `<span class="rsw rsw-floor"><i class="rsw-rug" style="background:${d.none ? 'transparent' : rugBg(d)};${d.none ? 'box-shadow:inset 0 0 0 2px rgba(0,0,0,.15);' : ''}"></i></span>`;
  if (cat === 'bed') return `<span class="rsw rsw-floor"><svg viewBox="0 0 200 90" class="rsw-bed"><ellipse cx="100" cy="52" rx="95" ry="34" style="fill:${d.c};stroke:${d.l}" stroke-width="5"/><ellipse cx="100" cy="47" rx="70" ry="22" style="fill:${d.i}"/></svg></span>`;
  return `<span class="rsw rsw-win"><svg viewBox="0 0 100 128" preserveAspectRatio="xMidYMax slice">${viewSvg(d.id)}</svg></span>`;
}
function roomTabHtml(){
  const lv = homeLv(S);   /* もようがえは おうちで いちばん なかよしの 子の Lv（多頭飼い） */
  const chips = DECOR_CATS.concat([['bowl', 'おさら'], ['oki', 'おきもの']]).map(([k, ja]) => `<button class="chip" type="button" data-rc="${k}" aria-pressed="${k === roomCat}">${ja}</button>`).join('');
  /* おきもの（多頭飼い だんかい 4）：タップで 出す／しまう（出して いる ものは えらんだ しるし）。場所は ルールが さがす・うごかすのは「家具を うごかす」 */
  const out = Rules.okis(S).map(x => x.id);
  /* ごはん皿（多頭飼い 2026-12-15）：えらんで いる 子の 皿（ほかの 子は おへやで タップして えらんでから） */
  const myBowl = Rules.bowlOf(S, Kids.sel);
  const tiles = roomCat === 'bowl' ? BOWLS.map(b => {
    const locked = lv < b.lv;
    return `<button class="tile rtile" type="button" data-rb="${b.id}" aria-pressed="${myBowl === b.id}" ${locked ? 'aria-disabled="true"' : ''}><span class="rsw rsw-oki rsw-bowl"><svg viewBox="0 0 100 62" aria-hidden="true">${bowlArt(b, false)}</svg></span><span class="tname">${softName(b.ja)}</span>${locked ? `<span class="lockpill">Lv${b.lv}で解放</span>` : ''}</button>`;
  }).join('') : roomCat === 'oki' ? OKI.map(o => {
    const locked = lv < o.lv;
    return `<button class="tile rtile" type="button" data-ro="${o.id}" aria-pressed="${out.indexOf(o.id) >= 0}" ${locked ? 'aria-disabled="true"' : ''}><span class="rsw rsw-oki">${okiSvg(o.id)}</span><span class="tname">${softName(o.ja)}</span>${locked ? `<span class="lockpill">Lv${o.lv}で解放</span>` : ''}</button>`;
  }).join('') : DECOR[roomCat].map(d => {
    const locked = lv < d.lv;
    return `<button class="tile rtile" type="button" data-rd="${d.id}" aria-pressed="${S.room[roomCat] === d.id}" ${locked ? 'aria-disabled="true"' : ''}>${roomSwatch(roomCat, d)}<span class="tname">${softName(d.ja)}</span>${locked ? `<span class="lockpill">Lv${d.lv}で解放</span>` : ''}</button>`;
  }).join('');
  const ev = activeEvent();
  const sub = roomCat === 'oki' ? 'タップで おへやに 出したり しまったり できます。ばしょは「家具を うごかす」で かえられます。'
    : roomCat === 'bowl' ? `${esc(me().pet.name)}の おさらを えらべます。${petsOf(S).length > 1 ? 'ほかの 子の おさらは、おへやで その子を タップしてから えらんでね。' : ''}` : '';
  return `<div class="chips rchips">${chips}</div>${sub ? `<p class="sheet-sub">${sub}</p>` : ''}<div class="tiles">${tiles}</div>
    <div class="seasonrow"><span>家具の ばしょ</span><button class="chip" type="button" id="furnGo">家具を うごかす</button></div>
    <div class="seasonrow"><span>${ev ? `いまは<b>${esc(ev.ja)}</b>。` : ''}季節のかざりつけ</span><div class="seg mini-seg"><button type="button" data-season="1" aria-pressed="${S.room.season}">あり</button><button type="button" data-season="0" aria-pressed="${!S.room.season}">なし</button></div></div>`;
}
function wireRoomTab(root, rerender){
  root.querySelectorAll('[data-rc]').forEach(b => b.addEventListener('click', () => { roomCat = b.dataset.rc; rerender(); }));
  root.querySelectorAll('[data-rd]').forEach(b => b.addEventListener('click', async () => {
    if (b.getAttribute('aria-disabled') === 'true') return;
    const d = findDecor(roomCat, b.dataset.rd);
    if (S.room[roomCat] === d.id || Act.waiting()) return;
    const r = await Act.run('room', { cat:roomCat, id:d.id });
    if (!r.ok){ careRefused(r); return; }
    applyRoom();
    playEvents(r.ev);
    if (!Pet.busy && !Pet.sleeping){ Pet.flash('happy', 1400); Pet.say(pick(['すてき！','いいかんじ！','わくわくする！'])); }
    commit();
    rerender();
  }));
  /* ごはん皿：えらんで いる 子の 皿の いろ・もよう（Rules.bowl。Act.run が その子の 番号を つける） */
  root.querySelectorAll('[data-rb]').forEach(b => b.addEventListener('click', async () => {
    if (b.getAttribute('aria-disabled') === 'true' || Act.waiting() || !hasId(BOWL_BY_ID, b.dataset.rb)) return;
    const d = BOWL_BY_ID[b.dataset.rb];
    if (Rules.bowlOf(S, Kids.sel) === d.id) return;
    const r = await Act.run('room', { cat:'bowl', id:d.id });
    if (!r.ok){ if (r.why !== 'same') careRefused(r); rerender(); return; }
    applyRoom();
    playEvents(r.ev);
    if (!Pet.busy && !Pet.sleeping){ Pet.flash('happy', 1400); Pet.say(pick(['あたらしい おさら！','すてき！','ごはんが たのしみ！'])); }
    commit();
    rerender();
  }));
  /* おきもの：出す／しまう（Rules.oki。LINE版は サーバーが 場所を きめる） */
  root.querySelectorAll('[data-ro]').forEach(b => b.addEventListener('click', async () => {
    if (b.getAttribute('aria-disabled') === 'true' || Act.waiting() || !hasId(OKI_BY_ID, b.dataset.ro)) return;
    const o = OKI_BY_ID[b.dataset.ro], on = !Rules.okis(S).some(x => x.id === o.id);
    const r = await Act.run('oki', { id:o.id, on });
    if (!r.ok){
      if (r.why === 'space') toast('おく ところが ないよ。家具を うごかしてみてね');
      else if (r.why !== 'same') careRefused(r);
      rerender(); return;
    }
    applyRoom();
    playEvents(r.ev);
    if (on && !Pet.busy && !Pet.sleeping){ Pet.flash('happy', 1400); Pet.say(pick(['すてき！','いいかんじ！','わくわくする！'])); }
    commit();
    rerender();
  }));
  const go = root.querySelector('#furnGo');
  if (go) go.addEventListener('click', () => { if (Act.waiting()) return; closeSheet(); RoomEdit.openSoon(); });
  root.querySelectorAll('[data-season]').forEach(b => b.addEventListener('click', async () => {
    if (Act.waiting()) return;
    const r = await Act.run('season', { on:b.dataset.season === '1' });
    if (!r.ok) return;
    applyRoom(); commit(); rerender();
  }));
}

/* ===== 家具を うごかす（2026-12-03 ななめの おへや だんかい 2。docs/PROJECT.md 5章） =====
   きせかえの「おへや」タブの「家具を うごかす」から。ひらいている あいだ：おへや ぜんたいが 見える ズームに して マス目を 出す・おせわの ボタンは おせない。
   うごかし方：おへやの 下の メニュー（メーターと 下の ボタンの 場所に 出る）で 家具を えらぶ（おへやの 家具を タップしても）→ おきたい マスを タップ。家具を 指で ひっぱっても うごく。
   1回 うごかす たびに Act.run('place')（ルール・LINE版は サーバーが 場所を 確かめる）。おける ところかは 画面でも 同じ 関数で 先に 見る（しるしの 色） */
const RoomEdit = {
  on:false, sel:null, drag:null, z0:0, mid0:true, busy:false,
  EL:{ rug:'.rug', bed:'.cushion', bowl:'.bowl', plant:'.plant', lamp:'.lamp' },
  /* 家具か 出して いる おきもの（多頭飼い だんかい 4）の 絵 */
  el(id){ return hasId(this.EL, id) ? world.querySelector(this.EL[id]) : hasId(OKI_BY_ID, id) ? world.querySelector(`.oki[data-oki="${id}"]`) : null; },
  /* その 家具の 絵 ぜんぶ（ごはん皿は 子の 数だけ ならぶ＝いっしょに えらぶ・うごかす。多頭飼い 2026-12-15） */
  els(id){ if (id === 'bowl') return Bowls.all(); const e = this.el(id); return e ? [e] : []; },
  /* うごかせる もの（家具＝「ラグなし」の ときは ラグを 出さない・出して いる おきもの）の [id, なまえ] */
  items(){ return FURN.filter(f => f.id !== 'rug' || !$('.rug').hidden).map(f => [f.id, f.ja]).concat(Rules.okis(S).map(x => [x.id, OKI_BY_ID[x.id].ja])); },
  /* シートを とじた すぐ あと（きせかえを 見せる「にあう？」の とちゅう など）は おせわが あくまで まつ（4秒まで） */
  openSoon(n = 0){
    clearTimeout(this.soonT);
    this.soonT = setTimeout(() => { if (!this.open() && n < 12 && !$('#sheetWrap').classList.contains('open')) this.openSoon(n + 1); }, n ? 320 : 260);
  },
  open(){
    if (this.on) return true;
    if (!S || !Room.cw || !begin()) return false;
    this.on = true; this.sel = null; this.drag = null; this.busy = false;
    Room.hintOff();
    this.z0 = Room.z; this.mid0 = Room.mid;
    stage.classList.add('editing');
    $('#fgrid').style.setProperty('--n', String(Room.n)); $('#fgrid').hidden = false;
    /* 「ラグなし」の ときは ラグを 出さない（見えない ものを うごかさない）。おきものが ある ときは よこに ながい 1れつ（指で よこに すべらせる） */
    const its = this.items();
    $('#reItems').classList.toggle('many', its.length > FURN.length);
    $('#reItems').innerHTML = its.map(([id, ja]) => `<button class="re-item" type="button" data-f="${id}" aria-pressed="false">${esc(ja)}</button>`).join('');
    /* メニューは メーターと 下の ボタンの 場所に（オーナーの 声：おへやの 中に 置くと おへやが 小さく なる）。高さを かくす 2つと 同じに
       ＝おへやの わくの 大きさは かわらない（メニューの 中身が それより 高い ときだけ わくが ちぢむ→ ResizeObserver が ならべなおす） */
    const bar = $('#roomEdit'), top = $('.stats').getBoundingClientRect().top, bot = $('.dock').getBoundingClientRect().bottom;
    bar.style.minHeight = bot > top ? (bot - top).toFixed(2) + 'px' : '';
    $('#app').classList.add('editing'); bar.hidden = false;
    Room.setZoom(0);
    this.say();
    $('#roomEdit').focus({ preventScroll:true });   /* キーボード・読みあげは 帯から（Tab で 家具の ボタンへ） */
    return true;
  },
  close(){
    if (!this.on) return;
    this.on = false; this.pick(null); this.drag = null;
    stage.classList.remove('editing');
    $('#fgrid').hidden = true; $('#roomEdit').hidden = true; $('#app').classList.remove('editing');
    Room.setZoom(this.z0, null, this.mid0);   /* ひらく 前の ズーム（「中」なら 中）へ */
    finish();
    const b = $('#actDress'); if (b) b.focus({ preventScroll:true });
    if (!Pet.sleeping){ Pet.flash('happy', 1400); Pet.say(pick(['すてき！','いいかんじ！','おへや、いいね！'])); }
  },
  say(text){
    const f = this.sel && roomItem(this.sel);
    $('#reHint').textContent = text || (f ? `${f.ja}を おきたい マスを タップしてね` : '家具を えらぶか、指で ひっぱってね');
    $('#reReset').disabled = !Rules.canReset(S);
  },
  pick(id){
    const W = Room.where();
    this.sel = roomItem(id) && hasId(W, id) ? id : null;
    for (const k of Object.keys(W)) this.els(k).forEach(e => e.classList.toggle('furn-sel', k === this.sel));
    $('#reItems').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === this.sel)));
    this.reveal();
    this.mark(null);
    if (this.on) this.say();
  },
  /* よこに ながい れつ（おきものが ある とき）：えらんだ ボタンが 見える ところまで れつを うごかす（おへやで タップ・ひっぱった ときも） */
  reveal(){
    const row = $('#reItems'), b = row.querySelector('[aria-pressed="true"]');
    if (!b || !row.classList.contains('many')) return;
    const R = row.getBoundingClientRect(), B = b.getBoundingClientRect(), pad = 12;
    const d = B.left < R.left + pad ? B.left - R.left - pad : B.right > R.right - pad ? B.right - R.right + pad : 0;
    if (d) row.scrollBy({ left:d, behavior: calmMotion() ? 'auto' : 'smooth' });
  },
  /* 画面の 点 → マス */
  cellAt(cx, cy){ const p = stageXY(cx, cy), D = Room.n * Room.cw; return Room.cell(p.x / D * 100, p.y / D * 100); },
  /* 絵に さわったか（うえき・ライトは 絵が 上に のびている＝ゆかの マスだけでは あたらない）。手前に ある ものが 先 */
  hitEl(cx, cy){
    let best = null, bz = -1;
    for (const k of Object.keys(Room.where())){
      const f = roomItem(k);
      if (f.flat) continue;
      for (const e of this.els(k)){
        const r = e.getBoundingClientRect(), z = Number(e.style.zIndex) || 0;
        if (cx >= r.left - 4 && cx <= r.right + 4 && cy >= r.top - 4 && cy <= r.bottom + 4 && z > bz){ best = k; bz = z; }
      }
    }
    return best;
  },
  /* その 点の 下の 家具・おきもの（ラグは さいご＝上に のっている ものが 先） */
  hit(c){
    const W = Room.where(); let best = null, bd = 1e9;
    for (const k of Object.keys(W)){
      const f = roomItem(k), d = Math.hypot(c.u - W[k][0], c.v - W[k][1]);
      if (d <= Math.max(.55, f.d / 2) && !f.flat && d < bd){ best = k; bd = d; }
    }
    if (best) return best;
    const r = FURN_BY_ID.rug;
    return !$('.rug').hidden && Math.hypot(c.u - W.rug[0], c.v - W.rug[1]) <= r.d / 2 ? 'rug' : null;
  },
  /* いちばん 近い おける 形の マス（0.5 きざみ・はんいの 中）と、ほかの 家具・おきものと かさなるか */
  snap(id, c){
    const f = roomItem(id), n = Room.n, r = x => clamp(Math.round(x * 2) / 2, f.m, n - f.m);
    const at = [r(c.u), r(c.v)], W = Room.where();
    return { at, bad:Object.keys(W).some(k => k !== id && furnClash(f, at, roomItem(k), W[k])) };
  },
  mark(id, s){
    const m = $('#fmark');
    if (!id || !s){ m.hidden = true; return; }
    const f = roomItem(id), n = Room.n;
    m.style.left = (s.at[0] / n * 100) + '%'; m.style.top = (s.at[1] / n * 100) + '%';
    m.style.width = m.style.height = (Math.max(f.d, .9) / n * 100) + '%';
    m.classList.toggle('bad', s.bad); m.hidden = false;
  },
  no(id){ this.els(id).forEach(e => { e.classList.remove('furn-no'); void e.offsetWidth; e.classList.add('furn-no'); }); },
  async put(id, s){
    if (this.busy) return;
    const F = Room.where();
    if (!F[id]){ Room.place(); return; }
    if (F[id][0] === s.at[0] && F[id][1] === s.at[1]){ Room.place(); return; }
    if (s.bad){ Room.place(); this.no(id); this.say('そこは ほかの 家具と かさなるよ'); return; }
    if (Act.waiting()){ Room.place(); return; }
    this.busy = true;
    const r = await Act.run('place', { id, at:s.at });
    this.busy = false;
    if (!this.on) return;
    if (!r.ok){
      Room.place(); this.no(id);
      if (r.why === 'offline') Act.waiting();
      this.say(r.why === 'clash' ? 'そこは ほかの 家具と かさなるよ' : r.why === 'same' ? '' : 'いまは うごかせなかったよ。すこし まってね');
      return;
    }
    applyRoom(); commit(); this.say();
  },
  async reset(){
    if (this.busy || !Rules.canReset(S) || Act.waiting()) return;
    this.busy = true;
    const r = await Act.run('place', { id:'reset' });
    this.busy = false;
    if (!this.on) return;
    if (r.ok){ applyRoom(); commit(); }
    this.pick(null);
    this.say(r.ok ? 'もとの ばしょに もどしたよ' : r.why === 'same' ? '' : 'いまは もどせなかったよ。すこし まってね');
  },
  down(e){
    if (!this.on || this.busy || e.target.closest('#roomEdit') || (e.pointerType === 'mouse' && e.button !== 0) || Room.pinching) return;
    const c = this.cellAt(e.clientX, e.clientY), id = this.hitEl(e.clientX, e.clientY) || this.hit(c), F = Room.where();
    /* du・dv：つかんだ ところと 家具の まんなかの ずれ（ひっぱる あいだ たもつ＝ライトの かさを つかんでも 足もとが とばない） */
    this.drag = { id, x:e.clientX, y:e.clientY, moved:false, pid:e.pointerId, s:null, du:id ? F[id][0] - c.u : 0, dv:id ? F[id][1] - c.v : 0 };
    try { stage.setPointerCapture(e.pointerId); } catch(err){}
  },
  move(e){
    const d = this.drag;
    if (!this.on || !d || d.pid !== e.pointerId || !d.id) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return;
    if (!d.moved){ d.moved = true; this.pick(d.id); this.els(d.id).forEach(el => el.classList.add('furn-drag')); }
    const c = this.cellAt(e.clientX, e.clientY);
    const s = d.s = this.snap(d.id, { u:c.u + d.du, v:c.v + d.dv }), p = Room.pt(s.at[0], s.at[1]), el = this.el(d.id);
    if (d.id === 'bowl') Bowls.render(s.at);   /* ならんだ 皿は いっしょに */
    else { el.style.left = p.x.toFixed(3) + '%'; el.style.top = p.y.toFixed(3) + '%'; }
    this.mark(d.id, s);
  },
  up(e){
    const d = this.drag;
    if (!this.on || !d || d.pid !== e.pointerId) return;
    this.drag = null;
    if (d.id) this.els(d.id).forEach(el => el.classList.remove('furn-drag'));
    if (d.moved){ this.mark(null); if (d.s) this.put(d.id, d.s); return; }
    /* タップ：家具の 上なら えらぶ（えらんでいた 家具なら やめる）。えらんで あれば、その マスへ うごかす */
    const c = this.cellAt(e.clientX, e.clientY);
    if (d.id && (d.id !== 'rug' || !this.sel)){ this.pick(this.sel === d.id ? null : d.id); return; }
    if (this.sel && c.u > -.5 && c.v > -.5 && c.u < Room.n + .5 && c.v < Room.n + .5) this.put(this.sel, this.snap(this.sel, c));
  },
  cancel(e){ const d = this.drag; if (d && d.pid === e.pointerId){ this.drag = null; if (d.id) this.els(d.id).forEach(el => el.classList.remove('furn-drag')); this.mark(null); Room.place(); } },
  /* キーボード：家具を えらんで やじるしで 半マスずつ（上＝画面の 奥。おへやを まわして いても 見た目の むき＝Room.dir） */
  key(e){
    if (!this.on) return;
    if (e.key === 'Escape'){ e.preventDefault(); this.close(); return; }
    const step = { ArrowUp:[-.5, -.5], ArrowDown:[.5, .5], ArrowLeft:[-.5, .5], ArrowRight:[.5, -.5] }[e.key];
    if (!step || !this.sel) return;
    e.preventDefault();
    const F = Room.where(), d = Room.dir(step[0], step[1]);
    if (!F[this.sel]) return;
    this.put(this.sel, this.snap(this.sel, { u:F[this.sel][0] + d[0], v:F[this.sel][1] + d[1] }));
  },
};
stage.addEventListener('pointerdown', e => RoomEdit.down(e));
stage.addEventListener('pointermove', e => RoomEdit.move(e));
stage.addEventListener('pointerup', e => RoomEdit.up(e));
stage.addEventListener('pointercancel', e => RoomEdit.cancel(e));
document.addEventListener('keydown', e => RoomEdit.key(e));
$('#reItems').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b && !RoomEdit.busy) RoomEdit.pick(RoomEdit.sel === b.dataset.f ? null : b.dataset.f); });
$('#reReset').addEventListener('click', () => RoomEdit.reset());
$('#reDone').addEventListener('click', () => RoomEdit.close());

/* ===== tricks ===== */
const TRICK_MS = { sit:1100, paw:1600, down:1500, spin:1000, bigjump:900, high:1600, roll:1300, bow:1400, dance:1800, bang:2200, stretch:1600, punch:1500 };
/* げいの 前に まんなかで まつ 体勢（だんかい 3。ない げいは すわる）：「おすわり」は たって まって すわる、「のびー」は よこむきで のび */
const TRICK_WAIT = { sit:'stand', stretch:'stand' };
function trickState(id){ const t = me().tricks; return t[id] || (t[id] = { p:0, ok:false }); }
function openTricks(){
  if (Pet.busy || !S) return;
  const d = me(), lv = lvNow(), list = TRICKS[d.pet.species] || TRICKS.dog;
  const learned = list.filter(t => d.tricks[t.id] && d.tricks[t.id].ok).length;
  const tiles = list.map(t => {
    const st = d.tricks[t.id] || { p:0, ok:false }, locked = lv < t.lv;
    const dots = Array.from({ length:t.need }, (_, i) => `<i class="${i < st.p ? 'on' : ''}"></i>`).join('');
    return `<button class="tile trick ${st.ok ? 'learned' : ''}" type="button" data-tk="${t.id}" ${locked ? 'aria-disabled="true"' : ''}>
      <span class="tk-star">${mini('trick', st.ok ? '' : 'dim')}</span><span class="tname">${softName(t.ja)}</span>
      ${locked ? `<span class="lockpill">Lv${t.lv}で解放</span>` : st.ok ? '<span class="okpill">できる！</span>' : `<span class="tk-dots" aria-label="れんしゅう ${st.p}/${t.need}">${dots}</span>`}</button>`;
  }).join('');
  openSheet('げい', `<p class="sheet-sub">おぼえた げい ${learned} / ${list.length}　れんしゅうして、できるように なったら いつでも 見せてくれます。</p><div class="tiles">${tiles}</div><p class="note">ごきげんが いいと、れんしゅうが うまく いきやすいよ。</p>`, sh => {
    sh.querySelectorAll('[data-tk]').forEach(b => b.addEventListener('click', () => {
      if (b.getAttribute('aria-disabled') === 'true') return;
      doTrick(list.find(t => t.id === b.dataset.tk));
    }));
  });
}
async function doTrick(tk){
  closeSheet();
  if (Pet.busy || !S || Act.waiting()) return;
  const why = onPet(v => Rules.trickCheck(v, tk.id));
  if (why){ careRefused({ why }); return; }
  begin();
  const job = Act.run('trick', { id:tk.id });   /* the rules decide whether it works (on the LINE server: the server) */
  await Pet.moveTo(OUTFIT_SPOT.x, OUTFIT_SPOT.y, 1.2, TRICK_WAIT[tk.anim]);
  Pet.say(tk.cue, 1100);
  await sleep(800);
  const r = await job;
  if (!r.ok){ careRefused(r); await sleep(600); Pet.setExpr(null); if (Pet.pose !== 'sit') Pet.setPose('sit', true); finish(); return; }
  if (r.success){
    const cls = 'tr-' + tk.anim;
    if (tk.anim === 'bang') Pet.setExpr('sleep'); else Pet.setExpr('happy');
    /* だんかい 3：「おすわり」は たって いた ところから くるっと すわる（ぽすん）、「くるっとターン」は よこむきの 絵で ほんとうに まわる、
       「のびー」は よこむきの まま のび（head.html の .view-side.tr-stretch）してから すわる */
    if (tk.anim === 'sit') Pet.setPose('sit', true);
    if (tk.anim === 'spin') Pet.spin(); else Pet.el.classList.add(cls);
    await sleep(TRICK_MS[tk.anim] || 1200);
    Pet.el.classList.remove(cls);
    if (tk.anim === 'down') Pet.leave('down');   /* 前に のばした 前あしを ふわっと けす */
    if (Pet.pose !== 'sit') Pet.setPose('sit', true);
    Pet.setExpr('happy'); Pet.wag(1500); hearts(3);
    playEvents(r.ev);
    if (r.learned){
      Pet.say('できるように なったよ！');
      Modal.show({ label:'げいをおぼえた', confetti:true,
        html:`${petCard('', MPET.joy)}<h3>げい「${esc(tk.ja)}」を<br>おぼえた！</h3><p>これからは いつでも 見せてくれます。<br>♥+5</p><button class="btn primary" type="button" data-close>すごいね！</button>` });
    } else if (!r.known) Pet.say(`できた！（${r.p}/${r.need}）`);
    else Pet.say(pick(['どう？','じょうずでしょ！','えへへ','もっと見る？']));
  } else {
    Pet.tilt(); Pet.say(pick(['？？？','えっと…','むずかしいな…']), 1400);
    await sleep(1200);
    if (Pet.pose !== 'sit') Pet.setPose('sit', true);
    Pet.say('もういっかい やってみる！', 1600);
  }
  playEvents(r.after);
  await sleep(1000);
  Pet.setExpr(null);
  finish();
}

/* ===== album sheet ===== */
let albumTab = 'diary', stampMonth = null;
const SEASON_JA = { spring:'はる', summer:'なつ', autumn:'あき', winter:'ふゆ', all:'いつでも' };
function albumHtml(){
  const tabs = [['diary','にっき'],['souv','おみやげ'],['stamp','スタンプ']].map(([k, ja]) => `<button type="button" data-at="${k}" aria-pressed="${k === albumTab}">${ja}</button>`).join('');
  let body = '';
  if (albumTab === 'diary'){
    body = S.album.length ? `<ol class="diary">${S.album.map(a => `<li><span class="d-date">${fmtMD(a.t)}<small>${new Date(a.t).getFullYear()}</small></span><span class="d-ic">${iconFor(a.ic)}</span><span class="d-txt"><b>${esc(a.ti)}</b>${a.su ? `<small>${esc(a.su)}</small>` : ''}</span></li>`).join('')}</ol>`
      : '<p class="empty">まだ 記録が ありません。いっしょに すごすと、ここに 思い出が たまっていきます。</p>';
  } else if (albumTab === 'souv'){
    const got = SOUVENIRS.filter(s => S.souv.have[s.id]).length;
    body = `<p class="sheet-sub">あつめた おみやげ ${got} / ${SOUVENIRS.length}　しばらく あけてから ひらくと、おみやげを もってきてくれます。</p><div class="tiles svtiles">${SOUVENIRS.slice().sort((a, b) => (S.souv.have[b.id] ? 1 : 0) - (S.souv.have[a.id] ? 1 : 0)).map(s => {
      const n = S.souv.have[s.id];
      return n ? `<div class="tile sv"><svg viewBox="0 0 48 48" aria-hidden="true">${souvenirIcon(s.icon)}</svg><span class="tname">${softName(s.ja)}</span><small>×${n}</small></div>`
        : `<div class="tile sv unknown"><svg viewBox="0 0 48 48" aria-hidden="true">${souvenirIcon(s.icon)}</svg><span class="tname">？？？</span><small>${s.seasons.split(' ').map(x => SEASON_JA[x]).join('・')}</small></div>`;
    }).join('')}</div>`;
  } else {
    const base = stampMonth || clockDate();
    const y = base.getFullYear(), m = base.getMonth();
    const firstDow = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate(), today = dayKey();
    const set = new Set(S.stamps), saved = new Set(S.rescued);
    let cells = '';
    for (let i = 0; i < firstDow; i++) cells += '<span></span>';
    for (let d = 1; d <= days; d++){
      const k = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const cls = set.has(k) ? 'st' : saved.has(k) ? 'st rs' : '';
      cells += `<span class="${cls} ${k === today ? 'today' : ''}">${set.has(k) ? mini('stamp') : saved.has(k) ? mini('rescue') : ''}<i>${d}</i></span>`;
    }
    const si = streakInfo(), cur = si.n;
    body = `<div class="cal-head"><button class="closebtn" type="button" data-mon="-1" aria-label="前の月">‹</button><b>${y}年${m + 1}月</b><button class="closebtn" type="button" data-mon="1" aria-label="次の月">›</button></div>
      <div class="cal"><b>日</b><b>月</b><b>火</b><b>水</b><b>木</b><b>金</b><b>土</b>${cells}</div>
      <div class="counts cal-stats"><div><b>${cur}</b>れんぞく${si.pinch ? '<span class="pinchpill">ピンチ</span>' : ''}</div><div><b>${S.streak.best || 0}</b>さいこう</div><div><b>${S.stamps.length}</b>ぜんぶ</div><div><b>${S.stamps.filter(k => k.startsWith(`${y}-${String(m + 1).padStart(2, '0')}`)).length}</b>${m + 1}月</div></div>
      <p class="note">きょうの おねがいを ぜんぶ かなえた日に、スタンプが つきます。1日だけ おやすみした日は、つぎの日に おたすけの おねがいを かなえると <span class="rs-legend">${mini('rescue')}</span>おたすけスタンプで つながります（${RESCUE_EVERY}日に 1回まで。2日いじょう あくと つなげません）。${!rescueReady() ? `つぎに おたすけが つかえるのは <b>${mdOfKey(nextRescueDay())}</b>から。` : ''}</p>`;
  }
  return `<div class="seg" role="tablist">${tabs}</div>${body}`;
}
function openAlbum(tab){
  if (!S) return;
  if (tab) albumTab = tab;
  stampMonth = null;
  openSheet('おもいでアルバム', `<div id="albumBox">${albumHtml()}</div>`, sh => {
    const box = sh.querySelector('#albumBox');
    const wire = () => {
      box.querySelectorAll('[data-at]').forEach(b => b.addEventListener('click', () => { albumTab = b.dataset.at; box.innerHTML = albumHtml(); wire(); }));
      box.querySelectorAll('[data-mon]').forEach(b => b.addEventListener('click', () => {
        const base = stampMonth || clockDate();
        stampMonth = new Date(base.getFullYear(), base.getMonth() + Number(b.dataset.mon), 1);
        box.innerHTML = albumHtml(); wire();
      }));
    };
    wire();
  });
}

/* ===== よるの ひとこと（通知の「画面の中の お知らせ」。3つの版。2026-11-14 オーナー決定 案A） =====
   NUDGE_HOUR（21時）から 0時までに ひらいているとき・ひらいたとき・もどってきたとき、きょうの おねがいが のこっていたら、
   うちのこが ふきだしで「もうすぐ きょうが おわるよ」→「おねがい、あと◯つ！」（ピンチの日は「れんぞく ◯日が ピンチ！」も）と言い、
   おねがいの バッジが はねる。1日1回（見せた日は 端末の NUDGE_KEY。書けない端末では ひらいている あいだ 1回）。
   ポップアップ・シート・はじめての画面・おせわの とちゅうは まつ。時刻は ルールの時計（LINE版で つながっているときは サーバーの 日本時間）。
   セーブ（S）は かえない。
   LINE版で サーバーを まつ あいだは、知らせを 出さない Act.blocked() で 見る（Act.waiting() は ポップアップや トーストも 出す。
   よるに つながれないと「サーバーに つながっていません」が かってに くりかえし 出ていた。さいごのチェック F3-1）。
   つないでいる とちゅうは 4秒ごと、つながれない（offline・LINEの外）あいだは 30秒ごとの 時計に まかせる */
const NUDGE_HOUR = 21;
const NUDGE_KEY = 'uchinoko-biyori:nudge-day';
const Nudge = {
  shown:'', t:null,
  hour(){ return typeof Clock.hour === 'function' ? Clock.hour() : new Date(now()).getHours(); },
  later(ms = 3500){ clearTimeout(this.t); this.t = setTimeout(() => this.check(), ms); },
  busy(){
    const ob = document.getElementById('onboard');
    return Pet.busy || dragging || Onboard.busy || Modal.busy || Modal.q.length > 0 || (ob && !ob.hidden)
      || $('#sheetWrap').classList.contains('open') || !!PuzzleUI.page;
  },
  check(){
    clearTimeout(this.t);
    if (!S || !Game.started || document.hidden || this.hour() < NUDGE_HOUR) return;
    const day = dayKey();
    if (this.shown === day) return;
    let seen = '';
    try { seen = localStorage.getItem(NUDGE_KEY) || ''; } catch(e){}
    if (seen === day){ this.shown = day; return; }
    const why = Act.blocked();
    if (why){ if (why === 'connecting') this.later(4000); return; }
    if (this.busy()){ this.later(4000); return; }
    const n = reqLeft();
    if (!n) return;
    this.shown = day;
    try { localStorage.setItem(NUDGE_KEY, day); } catch(e){}
    const si = streakInfo();
    const lines = ['もうすぐ きょうが おわるよ', `おねがい、あと${n}つ！`];
    if (si.pinch && si.n > 0) lines.push(`れんぞく ${si.n}日が ピンチ！`);
    Pet.wake(); Pet.setExpr(null);
    lastChat = now();   /* ふだんの ひとりごとで うわがき しない */
    lines.forEach((l, i) => setTimeout(() => { if (!Modal.busy && !Pet.busy){ Pet.say(l, 3000); lastChat = now(); } }, 400 + i * 3100));
    const b = $('#reqBadge');
    if (b){ b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); setTimeout(() => b.classList.remove('nudge'), 3600); }
  },
};

/* ===== lifecycle hooks ===== */
const Features = {
  /* the album's first page, milestones, the season's event, a souvenir and the streak notices come from the rules (Act.open) */
  start(away){
    ensureState(S);
    ensureDaily();
    applyRoom();
    renderReqBadge();
    Persist.schedule();
    Act.open(away);
    Nudge.later();
  },
  resume(away){
    ensureDaily();
    renderReqBadge();
    renderSeason();
    Act.open(away);
    Nudge.later();
  },
  hint(){
    if (!S || !S.daily || Math.random() > .35) return null;
    const open = S.daily.list.filter(r => !r.done);
    if (!open.length) return null;
    const r = pick(open);
    return reqText(r).replace(/ほしい$/, 'ほしいな').replace(/たい$/, 'たいな');
  },
};

/* ===== パズル「おやつならべ」の画面（2026-11-15。ルールと 盤は js_rules.js の Puzzle） =====
   「あそぶ」の シートで えらぶと、ページごと パズルの 画面に うつる（2026-11-16 に 作りなおした。前は シートの中）。
   - 上の まんなかに うちのこ（応援の ふきだし）、その下に のこりの手・けした数・点数、下に 盤。あそびかたは「？」と えらぶ シートに。
   - 盤の 大きさは 画面の 高さから 決めて（fit）、スクロールなしで ぜんぶ 見える。画面は うごかさない（LINE は ページを 下に
     引っぱると ミニアプリを 小さくする ので、touchmove を とめる）。おわりの 知らせは 盤の 上に かさねる（高さが かわらない）。
   - おわったら たね（seed）と 手順（moves）だけを Act.run('puzzle') に わたし、クリアしたか・点数・ほうびは ルール（LINE版は サーバー）が
     再生して 決める。LINE に ほぞんしている子は、サーバーに つながっていない あいだは きろく しない（端末だけで 数えない）。
     とちゅうで やめたら なにも おくらない */
/* ページごと うつる 画面（パズル・ラン）の うしろの #app を さわれなく する。inert を しらない 古い Safari（iOS 15.4 より 前）では、
   キーボードの フォーカスが #app に 入ったら ページの さいしょの ボタンへ もどす（診断 C2-4。2026-11-28） */
function appInert(on, page){
  const app = $('#app');
  if (!app) return;
  if (on){ app.setAttribute('aria-hidden', 'true'); app.inert = true; }
  else { app.removeAttribute('aria-hidden'); app.inert = false; }
  if ('inert' in HTMLElement.prototype) return;
  document.removeEventListener('focusin', appInert.trap, true);
  appInert.page = on ? page : null;
  if (on) document.addEventListener('focusin', appInert.trap, true);
}
appInert.page = null;
appInert.trap = e => {
  const app = $('#app'), pg = appInert.page;
  if (!pg || !pg.isConnected || !app || !app.contains(e.target)) return;
  const f = pg.querySelector('button:not([disabled]),[href],[tabindex]:not([tabindex="-1"])') || pg;
  try { f.focus({ preventScroll:true }); } catch(err){ if (e.target.blur) e.target.blur(); }
};
const PZ_TREATS = { dog:['bolo','apple','blueberry','milkgum','jerky'], cat:['kibble','paste','niboshi','maguro','catmilk'] };
const PZ_MIN = 264;   /* 盤の いちばん 小さい 一辺（1マス 44px） */
const PuzzleUI = {
  g:null, seed:0, rid:null, els:[], moves:[], sel:-1, busy:false, page:null, box:null, cleared:false, tok:0, tapAt:0, back:null, onFit:null, onKey:null, shown:null, cheerT:null, viaKey:false,
  idleT:null, idleN:0, hurrayT:null,
  kinds(){ const sp = isCat() ? 'cat' : 'dog'; return PZ_TREATS[sp].map(id => TREATS[sp].find(t => t.id === id)); },
  q(sel){ return this.page ? this.page.querySelector(sel) : null; },
  open(){
    if (!S || Pet.busy || this.page || Act.waiting()) return;
    closeSheet();
    this.back = document.activeElement;
    const page = document.createElement('div');
    page.className = 'pz-page'; page.id = 'pzPage'; page.tabIndex = -1;
    page.setAttribute('role', 'dialog'); page.setAttribute('aria-modal', 'true'); page.setAttribute('aria-label', 'おやつならべ');
    const wall = $('.wall'), floor = $('.floor');
    page.innerHTML = `<div class="pz-col">
        <div class="pz-bar">
          <button class="closebtn" type="button" id="pzQuit" aria-label="パズルを やめる">${ICON_X}</button>
          <h2>おやつならべ</h2>
          <button class="closebtn pz-q" type="button" id="pzHelp" aria-label="あそびかた">？</button>
        </div>
        <div class="pz-hero">
          <div class="pz-wall" aria-hidden="true"></div><div class="pz-floor" aria-hidden="true"></div>
          <p class="pz-say" id="pzSay" role="status"></p>
          <div class="pz-pet" id="pzPet"><div class="pet-floor" aria-hidden="true"><i></i></div><div class="pz-art" id="pzArt">${renderPet(me().pet.look, { wear:petWear() })}</div></div>
        </div>
        <div class="pz-nums">
          <div class="pz-n"><small>のこり</small><span><b id="pzLeft">${PUZZLE.moves}</b>手</span></div>
          <div class="pz-goal"><div class="pz-gt"><small>けした かず</small><span><b id="pzGot">0</b>/${PUZZLE.goal}こ</span></div><div class="bar"><i id="pzBar"></i></div></div>
          <div class="pz-n"><small>てんすう</small><span><b id="pzScore">0</b>点</span></div>
        </div>
        <div class="pz-wrap">
          <div class="pz-board" id="pzBoard" role="group" aria-label="おやつの ばん"></div>
          <div class="pz-end" id="pzEnd" hidden></div>
        </div>
      </div>`;
    /* うしろの かべと ゆかは、いまの おへやの もようがえ と 同じ */
    if (wall) page.querySelector('.pz-wall').style.background = wall.style.background;
    if (floor) page.querySelector('.pz-floor').style.background = floor.style.background;
    document.body.appendChild(page);
    this.page = page; this.box = page.querySelector('#pzBoard');
    document.documentElement.classList.add('pz-open');
    appInert(true, page);
    this.bind();
    this.fit();
    this.start();
    this.refocus(page);
  },
  /* 盤の 一辺を 画面の 高さと はばから 決める（うちのこの ところは のこり ぜんぶ。入りきらない ほど ひくい 画面だけ スクロール） */
  fit(){
    const p = this.page;
    if (!p) return;
    p.style.height = '';
    const vv = window.visualViewport;
    /* 見えている 高さ（visualViewport）が ページより ひくい ときは そちらに あわせる（ひろげて 見ている〈scale が 1 で ない〉ときは さわらない） */
    if (vv && Math.abs((vv.scale || 1) - 1) < .01 && vv.height > 200 && vv.height < p.clientHeight - 1) p.style.height = Math.floor(vv.height) + 'px';
    const cs = getComputedStyle(p), col = p.firstElementChild;
    const H = p.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom), W = col.clientWidth;
    const gap = parseFloat(getComputedStyle(col).rowGap) || 0;
    const rest = this.q('.pz-bar').offsetHeight + this.q('.pz-nums').offsetHeight + gap * 3;
    const heroMin = 92;
    const side = Math.floor(Math.min(W, 440, H - rest - heroMin));
    const tight = side < PZ_MIN;
    p.classList.toggle('tight', tight);
    p.style.setProperty('--pz-s', Math.max(PZ_MIN, Math.min(side, W)) + 'px');
    /* うちのこの 大きさ（--pz-pet）。うちのこの ところが ひくい ときは、ふきだしを うちのこの 右に */
    const hero = this.q('.pz-hero'), hh = hero.clientHeight, low = hh < 150;
    hero.classList.toggle('low', low);
    hero.style.setProperty('--pz-pet', Math.round(low ? hh * .9 : Math.min(hh - 66, 200)) + 'px');
  },
  start(){
    this.g = Puzzle.start(Puzzle.seed(S));
    this.seed = this.g.seed; this.rid = typeof lineRid === 'function' ? lineRid() : null;
    this.moves = []; this.sel = -1; this.busy = false; this.cleared = false; this.shown = null; this.tok++;
    this.box.innerHTML = '';
    this.els = this.g.b.map((k, i) => this.tile(i, k));
    this.card(null);
    this.q('#pzPet').className = 'pz-pet';
    clearTimeout(this.hurrayT); this.hurrayT = null;
    this.nums();
    this.say(!S.firsts.puzzle ? 'となりと 入れかえて、3つ そろえてね' : isCat() ? 'いっしょに がんばるにゃ！' : 'いっしょに がんばろ！');
    this.idleArm();
  },
  tile(i, k, fromRow){
    const t = this.kinds()[k];
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'pz-t';
    el.setAttribute('aria-label', t.ja);
    el.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${treatIcon(t)}</svg>`;
    this.place(el, i, fromRow);
    this.box.appendChild(el);
    return el;
  },
  place(el, i, row){
    const W = PUZZLE.w;
    el.dataset.i = i;
    el.style.left = (i % W) * 100 / W + '%';
    el.style.top = (row == null ? Math.floor(i / W) : row) * 100 / W + '%';
  },
  say(text){ const b = this.q('#pzSay'); if (b) b.textContent = text; },
  /* うちのこが はねる（joy は 3回）。体ごと うごかすのは 絵の 外がわの わく（#pzArt）に つける */
  cheer(kind){
    const p = this.q('#pzPet');
    if (!p) return;
    p.classList.remove('hop', 'joy'); void p.offsetWidth;
    p.classList.add(kind || 'hop', 'ex-happy', 'wag-fast');
    clearTimeout(this.cheerT);
    if (kind !== 'joy') this.cheerT = setTimeout(() => { const x = this.q('#pzPet'); if (x) x.classList.remove('ex-happy', 'wag-fast'); }, 1400);
  },
  /* うちのこの 体勢（だんかい 3。head.html の pose-cheer・pose-lean）：sit・cheer（ばんざい）・lean（前のめり）。ばんざい から かわる ときは
     前あしを ふわっと けす（leave-cheer） */
  pose(p){
    const el = this.q('#pzPet');
    if (!el) return;
    const was = el.classList.contains('pose-cheer');
    el.classList.toggle('pose-cheer', p === 'cheer');
    el.classList.toggle('pose-lean', p === 'lean');
    if (was && p !== 'cheer') this.flash('leave-cheer', 360);
  },
  /* ふだんの 体勢：のこり 3手から 前のめり（盤を じっと 見る） */
  basePose(){ return this.g && !this.g.end && this.g.left > 0 && this.g.left <= 3 ? 'lean' : 'sit'; },
  /* れんさ：ばんざい（ms あとに ふだんの 体勢へ） */
  hurray(ms){
    this.pose('cheer');
    clearTimeout(this.hurrayT);
    this.hurrayT = setTimeout(() => { this.hurrayT = null; if (this.page && !this.g.end) this.pose(this.basePose()); }, ms);
  },
  /* クラスを ms だけ（しぐさ・かしげる など） */
  flash(c, ms){
    const p = this.q('#pzPet');
    if (!p) return;
    p.classList.remove(c); void p.offsetWidth; p.classList.add(c);
    const k = 'flashT_' + c;
    clearTimeout(this[k]); this[k] = setTimeout(() => { const x = this.q('#pzPet'); if (x) x.classList.remove(c); }, ms);
  },
  /* まつ あいだ（7秒 さわらない）：きょろきょろ・耳ぴく・しっぽ（ねこは ゆらり、いぬは ぴん）を じゅんばんに。乱数は つかわない。
     うごきを へらす 設定では しない */
  idleArm(){
    clearTimeout(this.idleT);
    if (!this.page || calmMotion()) return;
    this.idleT = setTimeout(() => {
      if (!this.page) return;
      if (this.ready()){
        const list = isCat() ? [['look', 1800], ['ear', 750], ['sway', 2400]] : [['look', 1800], ['ear', 750], ['tailup', 1400]];
        const [g, ms] = list[this.idleN++ % list.length];
        this.flash('g-' + g, ms);
      }
      this.idleArm();
    }, 7000);
  },
  /* 数字：のこりの手・けした数（と バー）・点数。got・score を わたすと その数で（れんさの だんかいごとに ふやす とき） */
  nums(got = this.g.got, score = this.g.score){
    if (!this.page) return;
    got = Math.min(got, PUZZLE.goal);
    this.shown = { got, score };
    this.q('#pzGot').textContent = got;
    this.q('#pzLeft').textContent = this.g.left;
    this.q('#pzScore').textContent = score;
    this.q('#pzBar').style.width = Math.round(got / PUZZLE.goal * 100) + '%';
  },
  /* いま 盤を さわれるか（うごいている あいだ・おわったあと・知らせが 出ている あいだは さわれない） */
  ready(){ return !!this.page && !this.busy && !this.g.end && this.q('#pzEnd').hidden; },
  bind(){
    const page = this.page, box = this.box;
    let down = null;
    const tileAt = t => { const el = t && t.closest ? t.closest('.pz-t') : null; return el && this.ready() ? +el.dataset.i : -1; };
    const begin = (i, x, y) => { down = i >= 0 ? { i, x, y } : null; this.viaKey = false; };
    const move = (x, y) => {
      if (!down) return;
      const dx = x - down.x, dy = y - down.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 14) return;
      const W = PUZZLE.w, i = down.i, cx = i % W, cy = Math.floor(i / W);
      down = null; this.tapAt = Date.now();
      const j = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? (cx < W - 1 ? i + 1 : -1) : (cx > 0 ? i - 1 : -1))
        : (dy > 0 ? (cy < W - 1 ? i + W : -1) : (cy > 0 ? i - W : -1));
      this.pick(-1);
      if (j >= 0) this.tryMove(i, j);
    };
    const end = () => { if (!down) return; const i = down.i; down = null; this.tapAt = Date.now(); this.tap(i); };
    /* ページを うごかさない：LINE は ページを 下に 引っぱると ミニアプリを 小さくする（最小化）ので、指の うごきを ブラウザに わたさない
       （ボタンの ほかは さわった ときから、ボタンの 上は うごかした ときだけ＝タップは そのまま）。ひくい 画面（tight）は 盤だけ */
    const still = e => { if (e.cancelable && (!page.classList.contains('tight') || e.target.closest('.pz-wrap'))) e.preventDefault(); };
    page.addEventListener('touchstart', e => { if (!e.target.closest('button') || e.target.closest('.pz-t')) still(e); }, { passive:false });
    page.addEventListener('touchmove', still, { passive:false });
    /* 指：タッチの イベントで（さわった ときに とめるので click は 来ない）。1本めの 指だけ */
    box.addEventListener('touchstart', e => { const t = e.changedTouches[0]; if (e.touches.length === 1) begin(tileAt(e.target), t.clientX, t.clientY); else down = null; }, { passive:true });
    box.addEventListener('touchmove', e => { const t = e.changedTouches[0]; move(t.clientX, t.clientY); }, { passive:true });
    box.addEventListener('touchend', end);
    box.addEventListener('touchcancel', () => { down = null; });
    /* マウス・ペン：ポインターの イベントで（指の ぶんは 上で すんでいる） */
    box.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') return;
      begin(tileAt(e.target), e.clientX, e.clientY);
      if (down) try { box.setPointerCapture(e.pointerId); } catch(_){}
    });
    box.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') move(e.clientX, e.clientY); });
    box.addEventListener('pointerup', e => { if (e.pointerType !== 'touch') end(); });
    box.addEventListener('pointercancel', e => { if (e.pointerType !== 'touch') down = null; });
    /* キーボード（Enter・スペース）と、上の どちらも ない ブラウザ：click。さっき 指や マウスで さわった ぶんは 数えない */
    box.addEventListener('click', e => {
      if (Date.now() - this.tapAt < 700) return;
      const el = e.target.closest('.pz-t');
      if (el){ this.viaKey = true; this.tap(+el.dataset.i); }
    });
    /* やじるしキーで となりの おやつへ */
    box.addEventListener('keydown', e => {
      const d = { ArrowLeft:-1, ArrowRight:1, ArrowUp:-PUZZLE.w, ArrowDown:PUZZLE.w }[e.key];
      const el = e.target.closest('.pz-t');
      if (!d || !el) return;
      const W = PUZZLE.w, i = +el.dataset.i, j = i + d;
      e.preventDefault();
      if (j < 0 || j >= W * W || (Math.abs(d) === 1 && Math.floor(j / W) !== Math.floor(i / W)) || !this.els[j]) return;
      this.els[j].focus();
    });
    page.querySelector('#pzQuit').addEventListener('click', () => this.quit());
    page.querySelector('#pzHelp').addEventListener('click', () => this.help());
    /* Esc：とじる（フォーカスが 画面の 外に 出ていても きくように document で。ポップアップが 出ている あいだは ポップアップが 先に うけとり、
       上に シートが 出ている あいだは シートだけ とじる） */
    this.onKey = e => { if (e.key === 'Escape' && this.page && !Modal.busy && !$('#sheetWrap').classList.contains('open')) this.quit(); };
    document.addEventListener('keydown', this.onKey, true);   /* capture：シートを とじる 処理（js_app.js）より 先に 見る */
    this.onFit = () => this.fit();
    addEventListener('resize', this.onFit);
    if (window.visualViewport) visualViewport.addEventListener('resize', this.onFit);
  },
  refocus(el){ el = el || this.page; if (el) try { el.focus({ preventScroll:true }); } catch(e){ try { el.focus(); } catch(_){} } },
  /* タップ：1つ えらんで、となりを えらぶと 入れかえ */
  tap(i){
    if (!this.ready() || !this.els[i]) return;
    if (this.sel < 0 || this.sel === i) this.pick(this.sel === i ? -1 : i);
    else if (Puzzle.code(this.sel, i) >= 0){ const a = this.sel; this.pick(-1); this.tryMove(a, i); }
    else this.pick(i);
  },
  pick(i){
    if (this.sel >= 0 && this.els[this.sel]){ this.els[this.sel].classList.remove('sel'); this.els[this.sel].removeAttribute('aria-pressed'); }
    this.sel = i;
    if (i >= 0 && this.els[i]){ this.els[i].classList.add('sel'); this.els[i].setAttribute('aria-pressed', 'true'); }
  },
  async tryMove(i, j){
    const code = Puzzle.code(i, j), tok = this.tok;
    if (code < 0 || !this.page || this.busy || this.g.end) return;
    const live = () => this.page && this.tok === tok;   /* とちゅうで とじた・はじめなおした あとは つづけない */
    this.busy = true;
    this.idleArm();
    const a = this.els[i], b = this.els[j];
    this.place(a, j); this.place(b, i);
    await sleep(190);
    if (!live()) return;
    const steps = Puzzle.move(this.g, code);
    if (!steps){
      this.place(a, i); this.place(b, j);
      await sleep(190);
      if (!live()) return;
      this.say(pick(['そろわないみたい', 'ほかの ところは どうかな？']));
      this.busy = false;
      return;
    }
    this.els[i] = b; this.els[j] = a;
    this.moves.push(code);
    const from = this.shown || { got:0, score:0 };
    this.nums(from.got, from.score);
    for (const st of steps){ await this.animate(st); if (!live()) return; }
    this.nums();
    if (!this.g.end && !this.hurrayT) this.pose(this.basePose());
    this.busy = false;
    /* キーボードで うごかした おやつが きえると フォーカスが 画面の 外へ 出るので、うごかした 先の マスに もどす（指・マウスの ときは さわらない） */
    if (this.viaKey && !this.page.contains(document.activeElement)) this.refocus(this.els[j]);
    if (this.g.end) this.finish();
  },
  async animate(st){
    const tok = this.tok, live = () => this.page && this.tok === tok;
    if (st.shuffle){
      this.say('うごかせないから、ならべなおすね');
      this.els.forEach(el => el && el.classList.add('pop'));
      await sleep(260);
      if (!live()) return;
      this.box.innerHTML = '';
      this.els = this.g.b.map((k, i) => this.tile(i, k));
      return;
    }
    for (const i of st.hit) this.els[i].classList.add('pop');
    this.nums(this.shown.got + st.hit.length, this.shown.score + st.pts);
    if (st.chain >= 2){ this.say(st.chain >= 3 ? 'すごい すごい！' : 'れんさだ！'); this.cheer(); this.hurray(1300); }
    else if (st.hit.length >= 4){ this.say(pick(['たくさん けせたね！', 'じょうず！'])); this.cheer(); }
    else if (Math.random() < .35) this.say(pick(isCat() ? ['いいかんじにゃ', 'その ちょうし！', 'おいしそう…'] : ['いいね！', 'その ちょうし！', 'おいしそう…']));
    await sleep(240);
    if (!live()) return;
    for (const i of st.hit){ this.els[i].remove(); this.els[i] = null; }
    for (const [from, to] of st.fall){ const el = this.els[from]; this.els[from] = null; this.els[to] = el; this.place(el, to); }
    const W = PUZZLE.w, born = st.add.map(([i, k, n]) => { const el = this.tile(i, k, Math.floor(i / W) - n); this.els[i] = el; return [el, i]; });
    void this.box.offsetWidth;
    born.forEach(([el, i]) => this.place(el, i));
    await sleep(260);
  },
  /* LINE に ほぞんしている子が サーバーに つながっていない あいだは true。つないでいる とちゅうは ふきだしで 知らせる
     （Act.waiting() の トーストは おへやの 中に 出るので、この 画面の 下に かくれる）。つながらない ときは いつもの ポップアップ */
  held(){
    const why = Act.blocked();
    if (!why) return false;
    if (why === 'connecting') this.say('LINEに つないでいるよ。すこし まってね'); else Act.waiting();
    return true;
  },
  /* 盤の 上に かさねる 知らせ（おわり・とちゅうで やめる）。html が null なら けす */
  card(html){
    const end = this.q('#pzEnd');
    if (!end) return null;
    end.hidden = html == null;
    end.innerHTML = html == null ? '' : `<div class="pz-card">${html}</div>`;
    return end;
  },
  finish(){
    const g = this.g;
    this.cleared = g.clear;
    this.pick(-1);
    clearTimeout(this.idleT); clearTimeout(this.hurrayT); this.hurrayT = null;
    /* クリア：ばんざい＋はねる 3回。おしかった：かなしまずに かしげて しっぽ（ねこは ゆらり、いぬは ぴん。だんかい 3） */
    if (g.clear){ this.cheer('joy'); this.pose('cheer'); }
    else { this.pose('sit'); this.flash('tilt', 1000); this.flash(isCat() ? 'g-sway' : 'g-tailup', isCat() ? 2400 : 1400); }
    this.say(g.clear ? (isCat() ? 'クリア！ やったにゃ！' : 'クリア！ やったね！') : 'おしかったね！ また あそぼ');
    return this.send();
  },
  /* きろく：LINE に ほぞんしている子は サーバーに つながっていないと きろく できない（Act.run は つながっていないと この端末の ルールで
     数えてしまうので、先に Act.blocked() を 見る）。同じ回は 同じ番号（rid）で おくるので、とどいていたら 前の答えが かえる */
  async send(){
    const tok = this.tok;
    this.card('<p class="pz-res" role="status">きろく しているよ…</p>');
    const r = Act.blocked() ? { ok:false, why:'offline' } : await Act.run('puzzle', Object.assign({ seed:this.seed, moves:this.moves.slice() }, this.rid ? { rid:this.rid } : {}));
    if (r && r.ok){ playEvents(r.ev); commit(); }
    if (!this.page || this.tok !== tok) return r;   /* とじた あとに とどいた 返事：きろくは 上で すんでいる */
    this.result(r);
    return r;
  },
  result(r){
    const n = v => Math.max(0, Math.floor(Number(v) || 0));   /* サーバーの 返事の 数字は 数に してから 出す */
    let head, sub, again = true;
    if (r && r.ok){
      const left = n(r.left);
      head = r.clear ? `クリア！ ${n(r.score)}点` : `${n(r.got)}こ けしたよ・${n(r.score)}点`;
      sub = (r.best ? '<b class="pz-best">さいこう点！</b><br>' : '')
        + (r.reward ? `ごきげん+${PUZZLE.mood}・♥+${PUZZLE.love}<br>${left ? `きょうの ほうび あと${left}回` : 'きょうの ほうびは ここまで'}`
          : r.clear ? 'きょうの ほうびは おわり。<br>あしたまた もらえるよ' : 'クリアまで あと すこし！');
    } else if (r && (r.why === 'offline' || r.why === 'busy')){
      /* とどかなかった・サーバーが いそがしい（busy）：あそんだ 手順は そのまま、もういちど おくれる */
      again = false;
      head = 'きろく できなかったよ';
      sub = r.why === 'busy' ? 'すこし まってから、<br>「もういちど おくる」を おしてね' : 'サーバーに つながらなかったみたい。<br>「もういちど おくる」で ためしてね';
    } else {
      head = 'これは きろく されなかったよ';
      sub = r && r.why === 'stale' ? 'ほかの 端末で あそんだか、<br>もう きろく されていたみたい' : 'もういちど あそんでね';
    }
    const end = this.card(`<p class="pz-res">${head}</p><p class="pz-sub">${sub}</p>
      <div class="btnrow">${again ? '<button class="btn" type="button" data-pz="again">もういちど</button>' : '<button class="btn" type="button" data-pz="resend">もういちど おくる</button>'}<button class="btn primary" type="button" data-pz="close">おわる</button></div>`);
    end.querySelector('[data-pz="close"]').addEventListener('click', () => this.close());
    const b = end.querySelector('[data-pz="again"]');
    if (b) b.addEventListener('click', () => { if (!this.held()) this.start(); });
    const s = end.querySelector('[data-pz="resend"]');
    if (s) s.addEventListener('click', () => { if (!this.held()) this.send(); });
    end.querySelector('[data-pz="close"]').focus();
  },
  /* とじる（×・Esc）：あそんでいる とちゅうなら 1回 たしかめる（とじたら その回は きろく されない） */
  quit(){
    if (!this.page) return;
    if (!this.g || this.g.end || !this.moves.length){ this.close(); return; }
    if (!this.q('#pzEnd').hidden) return;
    const end = this.card(`<p class="pz-res">とちゅうで やめる？</p><p class="pz-sub">いまの 回は きろく されないよ。<br>つぎも 同じ ならびから あそべるよ</p>
      <div class="btnrow"><button class="btn" type="button" data-pz="quit">やめる</button><button class="btn primary" type="button" data-pz="stay">つづける</button></div>`);
    end.querySelector('[data-pz="quit"]').addEventListener('click', () => this.close());
    end.querySelector('[data-pz="stay"]').addEventListener('click', () => { if (this.g.end) return; this.card(null); this.refocus(); });
    end.querySelector('[data-pz="stay"]').focus();
  },
  help(){
    Modal.show({
      label:'あそびかた',
      html:() => `<div class="pz-how" aria-hidden="true">${this.kinds().slice(0, 3).map(t => `<svg viewBox="0 0 48 48">${treatIcon(t)}</svg>`).join('')}</div>
        <h3>あそびかた</h3>
        <p>となりの おやつと 入れかえて、<br>たて・よこに 3つ いじょう そろえよう。<br>タップで えらんでも、<br>スワイプで うごかしても いいよ。</p>
        <p><b class="quote">${PUZZLE.moves}手で ${PUZZLE.goal}こ けしたら クリア！</b><br>クリアの ほうび（ごきげん+${PUZZLE.mood}・♥+${PUZZLE.love}）は<br>1日${PUZZLE.perDay}回まで。あそぶのは 何回でも。</p>
        <button class="btn primary" type="button" data-close>わかった</button>`,
    });
  },
  close(){
    const page = this.page;
    if (!page) return;
    this.page = null; this.box = null; this.els = []; this.tok++; this.busy = false;
    clearTimeout(this.cheerT); clearTimeout(this.idleT); clearTimeout(this.hurrayT); this.hurrayT = null;
    removeEventListener('resize', this.onFit);
    if (window.visualViewport) visualViewport.removeEventListener('resize', this.onFit);
    document.removeEventListener('keydown', this.onKey, true);
    page.remove();
    document.documentElement.classList.remove('pz-open');
    appInert(false);
    const back = this.back && this.back.isConnected ? this.back : $('#actPlay');
    if (back && back.focus) try { back.focus({ preventScroll:true }); } catch(e){}
    if (this.cleared && S && !Pet.busy){
      Pet.wake(); Pet.wag(1600); hearts(3);
      Pet.say(isCat() ? 'パズル たのしかったにゃ！' : 'パズル たのしかった！');
    }
    this.cleared = false;
  },
};
