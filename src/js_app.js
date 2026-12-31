/* ===== app core ===== */
const $ = s => document.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pick = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));
/* a saved photo is only ever a base64 image data URL; anything else is dropped */
const PHOTO_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
const safePhoto = (v, max = 2e6) => typeof v === 'string' && v.length < max && PHOTO_RE.test(v) ? v : null;
const STORE_KEY = 'uchinoko-biyori:v1';
const BACKUP_KEY = 'uchinoko-biyori:backup';          /* the last good save from an earlier day */
const BACKUP_DAY_KEY = 'uchinoko-biyori:backup-day';  /* the day that backup was taken */
const BROKEN_KEY = 'uchinoko-biyori:broken';          /* an unreadable save, kept as it was found */
const BOWL = { x:30, y:79 }, BED = { x:74, y:69 };   /* ごはん皿・ベッドの 場所（#world の %）。Room.layout が おへやの ひろさに 合わせて 入れなおす */
let S = null;

const CL = window.claude && typeof window.claude.use === 'function' ? window.claude : null;
const useCap = name => CL ? CL.use(name).catch(() => null) : Promise.resolve(null);

/* ----- state (the rules themselves are in js_rules.js) ----- */
/* 多頭飼い（2026-12-14。docs/TATOU_DESIGN.md 6章）：いま えらんで いる 子の 番号（1＝1ぴきめ）。おへやの まんなかの うちのこ（Pet）・名前・メーター・
   おせわ・きせかえ・げい・おやつ・プロフィールは この子。端末の メモリだけ（セーブ・サーバーに 書かない）。1ぴきだけなら いつも 1 */
const Kids = { sel:1 };
/* その子の 見かた（js_rules.js の kidView。いない 番号・1 は セーブ そのもの）。見かたの プリミティブ（last など）を かえる ルールは onPet で */
function petOf(who){ return (S && who > 1 && kidView(S, who)) || S; }
function me(){
  if (S && Kids.sel > 1){ const v = kidView(S, Kids.sel); if (v) return v; Kids.sel = 1; }
  return S;
}
/* ルールを その子の 見かたで よび、かわった ものを もどす（treatCheck・trickCheck・strokeEnd など、Rules.act を とおらない もの） */
function onPet(fn, v = me()){ const r = fn(v); kidBack(v); return r; }
/* おうちの みんなの 名前（1ぴき「◯◯」・2ひき「◯◯と◯◯」・3びき「◯◯たち」。サーバーの よるの おしらせと 同じ） */
function homeName(){
  if (!S) return '';
  const ps = petsOf(S);
  return ps.length === 1 ? S.pet.name : ps.length === 2 ? ps[0].pet.name + 'と' + ps[1].pet.name : S.pet.name + 'たち';
}
function decay(t = now()){
  if (!S) return;
  Rules.decay(S, t);
  for (const k of kidsOf(S)) Rules.decay(k, t);   /* 2ひきめ・3びきめも（ルールの decayAll と 同じ） */
}
function petWear(){ return Rules.wear(me()); }
function nextupHtml(nx){
  return `<p class="nextup"><span class="nx-head">つぎのごほうび</span><span class="nx-body"><b>Lv.${nx.lv}</b> <span class="nx-item">${esc(nx.ja)}</span></span></p>`;
}
/* つぎの ごほうび：おやつ・げいは その子の Lv（lv）、きせかえ・もようがえ・おきもの・おへやの ひろさ・2ひきめ／3びきめは おうちの Lv（hl。1ぴきだけなら 同じ）。
   出す Lv は その子の Lv で かぞえた もの（おうちの ものは その子が その Lv に なると ひらく）＝おうちで もう ひらいて いる ものは 出さない */
function nextReward(lv, hl = lv, sp = me().pet.species, pets = S ? petsOf(S).length : 1){
  const items = [], h = Math.max(lv, hl);
  (TREATS[sp] || []).forEach(t => { if (t.lv > lv) items.push({ lv:t.lv, ja:'おやつ「' + t.ja + '」' }); });
  WEAR.forEach(w => { if (w.lv > h) items.push({ lv:w.lv, ja:'きせかえ「' + w.ja + '」' }); });
  DECOR_CATS.forEach(([k]) => DECOR[k].forEach(d => { if (d.lv > h) items.push({ lv:d.lv, ja:'もようがえ「' + d.ja + '」' }); }));
  BOWLS.forEach(b => { if (b.lv > h) items.push({ lv:b.lv, ja:'もようがえ「' + b.ja + '」' }); });   /* ごはん皿（多頭飼い 2026-12-15） */
  OKI.forEach(o => { if (o.lv > h) items.push({ lv:o.lv, ja:'おきもの「' + o.ja + '」' }); });
  (TRICKS[sp] || []).forEach(t => { if (t.lv > lv) items.push({ lv:t.lv, ja:'げい「' + t.ja + '」' }); });
  /* 同じ Lv なら 2ひきめ／3びきめを さきに（Lv20 は 7×7 と 2ひきめが いっしょ）。おへやの ひろさは いまの 子の 数で */
  KID_LV.forEach((l, i) => { if (l > h) items.push({ lv:l, ja:(i + 2) + 'ひきめの 子を むかえられる' }); });
  ROOM_SIZES.forEach(([l]) => { const n = roomSize(l, pets); if (l > h && n > roomSize(h, pets)) items.push({ lv:l, ja:'ひろい おへや（' + n + '×' + n + 'マス）' }); });
  items.sort((a, b) => a.lv - b.lv);
  return items[0] || null;
}

/* ----- saving: private per-person doc in db, mirrored to this browser ----- */
const Persist = {
  ref:null, mode:'local', timer:null, writing:false, again:false,
  restored:null, bkDay:null, failNoticed:false,
  checking:false,   /* Claude版：クラウドの セーブを たしかめている あいだ（はじめての画面に「たしかめています」。診断 3-7） */
  base:null,   /* `updated` of the save this device opened with: opening the app bumps S.updated, this does not */
  readSave(t){
    try {
      const v = t ? JSON.parse(t) : null;
      if (!(v && typeof v === 'object' && v.pet && typeof v.pet === 'object')) return null;
      /* セーブの 移行（ensureState）が 例外を 出す 形は「読めなかった セーブ」と 同じ あつかいに（もとの 文字は broken に のこり、ひかえから もどす。
         ためしは 写しで。2026-12-01 診断 D-6） */
      ensureState(JSON.parse(t));
      return v;
    }
    catch(e){ return null; }
  },
  /* the save on this device; if it cannot be read, it is kept aside and the backup is used instead */
  loadLocal(){
    let raw = null;
    try { raw = localStorage.getItem(STORE_KEY); } catch(e){ return null; }
    const v = this.readSave(raw);
    if (v){ this.base = numOf(v.updated) || 0; return v; }
    if (raw != null){ try { localStorage.setItem(BROKEN_KEY, raw); } catch(e){} }
    let b = null;
    try { b = this.readSave(localStorage.getItem(BACKUP_KEY)); } catch(e){}
    if (b) this.restored = this.base = numOf(b.updated) || 0;
    return b;
  },
  /* once a day, before the first save, the last good save is copied aside */
  backup(){
    const day = dayKey();
    if (this.bkDay === day) return;
    try {
      if (localStorage.getItem(BACKUP_DAY_KEY) !== day){
        const prev = localStorage.getItem(STORE_KEY);
        if (this.readSave(prev)){ localStorage.setItem(BACKUP_KEY, prev); localStorage.setItem(BACKUP_DAY_KEY, day); }
      }
      this.bkDay = day;
    } catch(e){}
  },
  saveLocal(){
    if (!S) return;
    this.backup();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); }
    catch(e){ if (HOME) this.failNotice(); }
  },
  /* 引っこしファイルを その場で 保存できる（2026-12-03：引っこしは ファイルだけ。保存できない 端末では そう 出す） */
  failNotice(){
    if (this.failNoticed || !S) return;
    this.failNoticed = true;
    Modal.show({
      label:'ほぞんできませんでした',
      html:() => `${petCard('', 'ex-sad')}<h3>この端末に<br>ほぞんできませんでした</h3>
        <p>端末の空きが すくないのかも しれません。${esc(homeName())}を なくさないように、引っこしファイルを 保存しておいてね。</p>
        ${moveSaveHtml('fn', 'ファイルが あれば、あとで「引っこし・バックアップ」から もどせます。')}
        <button class="btn" type="button" data-close>とじる</button>`,
      ready:box => moveSaveWire(box, 'fn', () => encodeMoveCode()),
    });
  },
  restoredNotice(){
    if (this.restored == null || !S) return;
    const when = this.restored ? fmtMD(this.restored) + 'の' : '';
    this.restored = null;
    Modal.show({
      label:'ひかえから もどしました',
      html:() => `${petCard()}<h3>ひかえから<br>もどしたよ</h3>
        <p>この端末の セーブが 読めなかったので、${when}ひかえから ${esc(homeName())}を もどしました。</p>
        <button class="btn primary" type="button" data-close>OK</button>`,
    });
  },
  /* a home-screen app asks the browser not to clear its storage when the device runs low on space */
  keep(){
    try {
      const st = navigator.storage;
      if (HOME && st && st.persist && st.persisted) st.persisted().then(p => p || st.persist()).catch(() => {});
    } catch(e){}
  },
  schedule(){
    if (!S) return;
    S.updated = now();
    this.saveLocal();
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush(), 1200);
  },
  async flush(){
    if (!this.ref || !S) return;
    if (this.writing){ this.again = true; return; }
    this.writing = true;
    try { await this.ref.set(JSON.parse(JSON.stringify(S))); this.mode = 'cloud'; }
    catch(e){
      const code = e && e.code;
      if (code === 'unavailable'){ setTimeout(() => this.flush(), 1500 + Math.random() * 1500); }
      else { this.ref = null; this.mode = 'local'; }
    }
    this.writing = false;
    if (this.again){ this.again = false; this.flush(); }
  },
  async connect(){
    if (!CL) return;
    this.checking = true;
    Onboard.checkLine();
    try { await this.connectCloud(); }
    finally { this.checking = false; Onboard.checkLine(); }
  },
  /* はじめての画面で「この子とくらす」「受け取る」を押したとき、クラウドを たしかめている あいだは 8秒まで まつ */
  async settle(ms = 8000){
    const t0 = Date.now();
    while (this.checking && Date.now() - t0 < ms) await new Promise(r => setTimeout(r, 200));
  },
  async connectCloud(){
    const [db, user] = await Promise.all([useCap('db'), useCap('user')]);
    if (!db || !user) return;
    let uid = null;
    try { uid = await user.id(); } catch(e){}
    if (!uid) return;
    try {
      const ref = db.doc('data/users/' + uid + '/pet');
      const snap = await ref.get();
      this.ref = ref; this.mode = 'cloud';
      /* the cloud copy goes through the same checks as a save on this device (ensureState runs in Game.start) */
      const raw = snap.exists ? snap.data() : null;
      const remote = raw && typeof raw === 'object' && raw.pet && typeof raw.pet === 'object' ? raw : null;
      /* compare with the save this device opened with, not with S.updated (already bumped by opening the app),
         so an older copy on this device never overwrites newer play from another device */
      const remoteT = remote ? Number(remote.updated) || 0 : 0;
      const localT = this.base != null ? this.base : (S ? Number(S.updated) || 0 : 0);
      /* この端末に セーブが なかった（はじめての端末）ときは、クラウドの子が 先。クラウドが 答える前に はじめての画面で
         新しい子を 作っても、クラウドの子を 上書きしない（診断 3-7） */
      const fresh = this.base == null;
      if (remote && (!S || fresh || remoteT > localT)){
        const met = fresh && (Onboard.busy || Game.started);
        S = JSON.parse(JSON.stringify(remote));
        this.base = remoteT;
        this.saveLocal();
        if (met){ Onboard.close(); Game.start('ただいま！'); toast(`クラウドに いた ${homeName()}と あえたよ`); }
        else Game.onStateReplaced();
      } else if (S && (!remote || (Number(S.updated) || 0) > remoteT)){
        this.flush();
      }
    } catch(e){ this.ref = null; this.mode = 'local'; }
  },
};

/* ----- ななめの おへや（2026-12-03。docs/PROJECT.md 5章「ななめの おへや」）-----
   ゆかは N×N マス（N は なかよしLv と 子の 数で ふえる＝js_data3.js の ROOM_SIZES・roomSize、js_rules.js の roomOf。セーブには 持たない）。ゆかの 上の 場所は マス (u, v)：奥の かどが (0,0)、
   u は 右の かべに そって 手前へ、v は 左の かべに そって 手前へ。画面では #world（ましかくの わく）の %：x = 50 + 50(u−v)/N、y = 46 + 25(u+v)/N。
   うちのこの 場所 Pet.x・Pet.y、家具の 場所は この %（よこ・たて とも わくの はばの %＝同じ 長さ）。
   カメラ：z＝0 は おへや ぜんたい、1 は ちかく（うちのこが 前と 同じ 大きさ）。ちかくでは うちのこを おいかける。見た目だけ（ルール・セーブに さわらない）。
   だんかいは 3つ：ぜんたい・中（おへやの 高さが わくに おさまる 大きさ＝はじめの 見え方。Room.midZ）・ちかく。
   回転（Room.r＝0〜3。左に 90° ずつ）：マス (u, v) は おへやの 場所の まま、見た目の マス (a, b) に なおして から % に（Room.view）。かべは 4まいの うち 奥の 2まい。
   ズームと 向きは 端末に おぼえる（ZOOM_KEY・ROT_KEY。うちのこ日和の キー。消す 処理は 書かない） */
const stage = $('#stage'), world = $('#world');
const ZOOM_KEY = 'uchinoko-biyori:room-zoom';   /* 'm'＝中／'z0.00'〜'z1.00'。数だけの 前の 形は 読まない（はじめの 見え方＝中 から） */
const ROT_KEY = 'uchinoko-biyori:room-rot';     /* おへやの 向き 0〜3 */
const ZOOM_STEP = 1.45;   /* 虫めがねの だんかいの あいだは これ以上の 倍率の 差（Room.wholeStep） */
/* カメラの うごきの かげん（cubic-bezier を 自分で とく＝CSS の transition を つかわない ので。Room.glide） */
const bezier = (x1, y1, x2, y2) => t => {
  if (t <= 0) return 0; if (t >= 1) return 1;
  const at = (s, p, q) => ((1 - 3 * q + 3 * p) * s + (3 * q - 6 * p)) * s * s + 3 * p * s;
  let lo = 0, hi = 1, s = t;
  for (let i = 0; i < 22; i++){ s = (lo + hi) / 2; if (at(s, x1, x2) < t) lo = s; else hi = s; }
  return at(s, y1, y2);
};
const CAM_EASE = bezier(.3, .8, .3, 1);
const ROOM_HINT_KEY = 'uchinoko-biyori:room-hint';   /* 虫めがねの ひとことを 見た しるし（端末に 1回だけ） */
const WIN = { x:34, y:60 }, OUTFIT_SPOT = { x:50, y:74 }, RUG = { x:50, y:71 };   /* まどの 下・まんなか・ラグの まんなか（Room.layout が 入れなおす） */
const Room = {
  n:5, cw:0, z:0, mid:true, r:0, k:1, tx:0, pinching:false, ro:null, turnT:null, cam:null, camR:0, fadeR:0,
  Y0:46,        /* 奥の かどの たての 場所（わくの %） */
  PET:1.35,     /* うちのこの わくの はば（マス） */
  WH:2.2,       /* かべの 高さ（マス）。head.html の --wh と 同じ */
  /* おへやの マス (u, v) → 見た目の マス (a, b)＝いまの 向きで 奥の かどから 右の かべぞい・左の かべぞい */
  view(u, v){ const n = this.n, r = this.r; return r === 1 ? [v, n - u] : r === 2 ? [n - u, n - v] : r === 3 ? [n - v, u] : [u, v]; },
  /* マス (u, v) → わくの % */
  pt(u, v){ const p = this.view(u, v); return { x:50 + 50 * (p[0] - p[1]) / this.n, y:this.Y0 + 25 * (p[0] + p[1]) / this.n }; },
  /* わくの % → マス（pt の ぎゃく） */
  cell(x, y){
    const n = this.n, r = this.r, s = (y - this.Y0) * n / 25, d = (x - 50) * n / 50, a = (s + d) / 2, b = (s - d) / 2;
    return r === 1 ? { u:n - b, v:a } : r === 2 ? { u:n - a, v:n - b } : r === 3 ? { u:b, v:n - a } : { u:a, v:b };
  },
  /* 見た目の むき (da, db)＝奥の かどから 右の かべぞい・左の かべぞい → おへやの マスの むき（家具を やじるしで うごかす とき） */
  dir(da, db){ const r = this.r; return r === 1 ? [-db, da] : r === 2 ? [-da, -db] : r === 3 ? [db, -da] : [da, db]; },
  /* まどの ある かべが 奥に 見えて いるか（まどの 外を 見る しぐさは その ときだけ） */
  winSeen(){ return this.r === 0 || this.r === 3; },
  /* 前の おへやの 長さ（うちのこの はば＝46 だった ころの 数）と いまの % を かえる。うごきの 速さ・近さの しきいを 前と 同じに する ため */
  len(old){ return old * this.PET * 100 / (46 * this.n); },
  old(d){ return d * 46 * this.n / (this.PET * 100); },
  /* 奥ゆきの かさなり：手前（y が 大きい）ほど 上。fx（400〜）より 下 */
  zi(y){ return 10 + Math.round(y * 4); },
  /* たての 場所 y で ゆかの 上に いられる よこの はば（まんなかから の %）。m は ふちから あける ぶん */
  half(y, m = 0){ return Math.max(0, 50 - Math.abs(y - (this.Y0 + 25)) * 2 - m); },
  /* ゆかの 上の でたらめな 場所。a・b は 0〜1 の 乱数（よこ・たての 順）、pad は かべ・ふちから あける マス */
  rand(a, b, pad = .7){ const s = this.n - pad * 2; return this.pt(pad + a * s, pad + b * s); },
  /* おへやの ひろさを n に（かわらなければ なにも しない）。setLevel は Lv と 子の 数から（ためしの 道具も つかう） */
  setLevel(lv, pets = 1){ return this.setN(roomSize(lv, pets)); },
  setN(n){
    if (n === this.n && this.cw) return false;
    this.n = n;
    return this.layout();
  },
  /* 大きさを 決めて、家具を おく。おへやの はばが まだ 0（かくれている）なら なにも しない（見えた ときに ResizeObserver から） */
  layout(){
    const W = stage.clientWidth;
    if (!this.ro && window.ResizeObserver){ this.ro = new ResizeObserver(() => this.layout()); this.ro.observe(stage); }
    if (!W) return false;
    const n = this.n;
    this.cw = Math.min(250, W * .46) / this.PET;
    const D = n * this.cw;
    world.style.width = world.style.height = D.toFixed(2) + 'px';
    world.style.setProperty('--cw', this.cw.toFixed(3) + 'px');
    this.walls();
    this.spots();
    this.place();
    this.camera(0);
    return true;
  },
  /* まどの 下（おへやの 向きで かわる）と まんなか OUTFIT_SPOT（見た目の まんなかの 少し 手前＝向きに よらない）。
     ごはん・ベッド・ラグの 場所は 家具の 置き方から（place） */
  spots(){
    const n = this.n;
    Object.assign(WIN, this.pt(.85, n / 2));
    OUTFIT_SPOT.x = 50; OUTFIT_SPOT.y = this.Y0 + 25 + 15 / n;
  },
  /* かべ 4まい（0＝まど u=0・1＝とけい v=0・2＝ドア u=N・3＝たな v=N）の うち、奥に 見える 2まいに wl（左）・wr（右）。ゆかの もようも まわす */
  walls(){
    ['#wallL', '#wallR', '#wallC', '#wallD'].forEach((sel, i) => {
      const el = $(sel), l = i === this.r, r = i === (this.r + 1) % 4;
      el.classList.toggle('wl', l); el.classList.toggle('wr', r); el.hidden = !l && !r;
    });
    world.style.setProperty('--rot', String(this.r));
    $('#rotL').hidden = $('#rotR').hidden = false;
  },
  /* おへやを 90° まわす（d＝+1：左へ・−1：右へ。見た目だけ）。おせわの とちゅう・なでている あいだは まわさない。
     おへやを いちど ふわっと けして（Room.fade）、見えない あいだに 入れかえる。うちのこは 同じ マスに いる */
  turn(d){
    if (!this.cw || this.turnT || Pet.busy || dragging) return false;
    const go = () => {
      this.turnT = null;
      if (Pet.busy) return;
      const c = this.cell(Pet.x, Pet.y), n = this.n, mc = Mates.cells();   /* ほかの 子も 同じ マスの まま（多頭飼い） */
      this.r = (this.r + (d > 0 ? 1 : 3)) % 4;
      try { localStorage.setItem(ROT_KEY, String(this.r)); } catch(e){}
      /* あるいている とちゅうなら その場で とまる（moveTo の つづきを やめる）。うしろすがた（まどの 外を 見る）も すわりなおす */
      Pet.tok++; Pet.el.style.transition = '';
      if (!Pet.sleeping && (Pet.pose === 'walk' || (POSE[Pet.pose] && POSE[Pet.pose].back))) Pet.setPose('sit', true);
      this.walls(); this.spots(); this.place();
      const p = this.pt(clamp(c.u, .35, n - .35), clamp(c.v, .35, n - .35));
      Pet.x = p.x; Pet.y = p.y; Pet.apply();
      Mates.turned(mc);
    };
    if (calmMotion()){ go(); return true; }
    this.fade(300);
    this.turnT = setTimeout(go, 140);
    return true;
  },
  /* 家具の 置き方（マス）。セーブに そろった 置き方が あれば それ、なければ はじめの 置き方（js_data3.js の furnDefault） */
  furn(){ return S ? Rules.furn(S) : furnDefault(this.n); },
  /* 家具と 出して いる おきもの（多頭飼い だんかい 4）の 場所（id → マス） */
  where(){ return S ? Rules.where(S) : furnDefault(this.n); },
  /* 季節の 置きものの 場所：かべぎわの 候補から、家具と かさならない はじめの ところ（見た目だけ。セーブに 持たない） */
  decoSpot(F){
    const n = this.n, deco = { d:.9 };
    const list = [[n * .4, .55], [n * .62, .55], [.55, n * .3], [.55, n * .72], [n * .22, .55], [n * .8, .55]];
    return list.find(c => Object.keys(F).every(k => !furnClash(deco, c, roomItem(k), F[k]))) || list[0];   /* おきものとも かさならない */
  },
  place(){
    const n = this.n, put = (sel, p, flat) => {
      const el = world.querySelector(sel); if (!el) return;
      el.style.left = p.x.toFixed(3) + '%'; el.style.top = p.y.toFixed(3) + '%';
      if (!flat) el.style.zIndex = String(this.zi(p.y));
    };
    const F = this.furn(), at = id => this.pt(F[id][0], F[id][1]), lamp = at('lamp'), deco = this.decoSpot(this.where());
    Object.assign(BOWL, at('bowl')); Object.assign(BED, at('bed')); Object.assign(RUG, at('rug'));
    put('.rug', RUG, true);
    put('.cushion', BED, true);
    Bowls.render();   /* ごはん皿：子の 数だけ ならべる（1ぴきなら BOWL に 1まい＝前と 同じ） */
    put('.plant', at('plant'));
    put('.lamp', lamp);
    put('#evDeco', this.pt(deco[0], deco[1]));   /* 季節の 置きもの：右の かべぎわ（まんなかに すわる うちのこの うしろに かさならない） */
    /* よるの ライトの あかり（かさの 高さに） */
    put('.lampglow', { x:lamp.x, y:lamp.y - 100 * .62 / n }, true);
    renderOki();   /* おきもの（js_features.js。多頭飼い だんかい 4） */
  },
  /* おへやの 絵が ある ところ（#world の px）。かべの 上の ふち・ゆかの あつみまで */
  bounds(){
    const D = this.n * this.cw, y0 = this.Y0 / 100 * D;
    return { x0:-2, x1:D + 2, y0:y0 - this.WH * this.cw - 4, y1:y0 + D / 2 + .13 * this.cw + 6 };
  },
  fitK(){
    const b = this.bounds();
    return Math.min(1, (stage.clientWidth - 16) / (b.x1 - b.x0), (stage.clientHeight - 20) / (b.y1 - b.y0));
  },
  /* 「中」の ズーム（0〜1）＝はじめの 見え方：ぜんたいから ちかくへ .36 だけ よった 大きさ（2026-12-03 オーナーの 声「中を もう少し 引きに」。前は .5）。
     おへやの 高さ（かべの 上から ゆかの 手前の かどまで）が わくから はみださない ように、高さが おさまる 大きさの 9わりまで。
     ぜんたいと ほとんど 同じに なる とき（ひくい わく）は null＝だんかいは 2つ（ぜんたい・ちかく） */
  midZ(){
    const b = this.bounds(), kf = this.fitK();
    if (kf > .94) return null;
    const kh = Math.min(1, (stage.clientHeight - 20) / (b.y1 - b.y0)) * .9;
    const z = Math.min(.36, (kh - kf) / (1 - kf));
    return z * (1 - kf) < .06 ? null : z;
  },
  /* いまの ズーム（0〜1）。mid＝「中」を えらんでいる あいだは、わくの 大きさ・おへやの ひろさが かわっても「中」の まま */
  zv(){ if (this.mid){ const m = this.midZ(); return m == null ? 0 : m; } return clamp(this.z, 0, 1); },
  /* #world を うごかす（ms が 0・うごきを へらす 設定なら すぐ）。**transform の transition・animation を #world に つかわない**
     （2026-12-03 オーナーの 動画：iPhone の Safari は その あいだ #world を べつの レイヤーに して、ラグ・ベッド・うつわ・はっぱを
     かかなかった＝ズームの たびに 家具が 消えた）。とまっている ときと 同じ かき方の まま、1コマずつ 数を 入れる。
     ease は 0〜1 → 0〜1 の 関数（なければ まっすぐ）。はじまりは つぎの コマ＝うちのこの left・top の transition と そろう */
  glide(tx, ty, k, ms, ease){
    cancelAnimationFrame(this.camR); this.camR = 0;
    const put = (x, y, s) => { world.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(4)})`; this.cam = [x, y, s]; };
    const a = this.cam;
    if (!(ms > 0) || !a || calmMotion() || (Math.abs(a[0] - tx) < .05 && Math.abs(a[1] - ty) < .05 && Math.abs(a[2] - k) < .00005)) return put(tx, ty, k);
    let t0 = 0;
    const step = now => {
      if (!t0) t0 = now;
      const p = Math.min(1, (now - t0) / ms), e = ease ? ease(p) : p;
      put(a[0] + (tx - a[0]) * e, a[1] + (ty - a[1]) * e, a[2] + (k - a[2]) * e);
      this.camR = p < 1 ? requestAnimationFrame(step) : 0;
    };
    this.camR = requestAnimationFrame(step);
  },
  /* おへやを ふわっと けして もどす（まわす とき）。これも #world に animation を つかわず、opacity を 1コマずつ（glide と 同じ わけ）。
     42%〜58% は 見えない＝その あいだに 入れかえる */
  fade(ms){
    cancelAnimationFrame(this.fadeR);
    let t0 = 0;
    const step = now => {
      if (!t0) t0 = now;
      const p = Math.min(1, (now - t0) / ms), o = p < .42 ? 1 - p / .42 : p > .58 ? (p - .58) / .42 : 0;
      world.style.opacity = p < 1 ? o.toFixed(3) : '';
      this.fadeR = p < 1 ? requestAnimationFrame(step) : 0;
    };
    this.fadeR = requestAnimationFrame(step);
  },
  /* カメラを いまの ズームと うちのこの 場所に 合わせる。ms：うごく 長さ（うちのこが あるく ときは 同じ 長さ・linear で いっしょに うごく） */
  camera(ms, ease){
    if (!this.cw) return;
    const W = stage.clientWidth, H = stage.clientHeight, b = this.bounds(), kf = this.fitK();
    const z = this.zv(), k = kf + (1 - kf) * z, D = this.n * this.cw, m = 8;
    const px = Pet.x / 100 * D, py = Pet.y / 100 * D - .5 * this.cw;
    const bw = (b.x1 - b.x0) * k, bh = (b.y1 - b.y0) * k;
    const tx = bw + m * 2 <= W ? (W - bw) / 2 - b.x0 * k : clamp(W / 2 - px * k, W - m - b.x1 * k, m - b.x0 * k);
    const ty = bh + m * 2 <= H ? (H - bh) / 2 - b.y0 * k : clamp(H * .56 - py * k, H - m - b.y1 * k, m - b.y0 * k);
    this.glide(tx, ty, k, ms, ease);
    this.k = k; this.tx = tx;
    stage.style.setProperty('--ik', (1 / k).toFixed(4));
    const btn = $('#zoomBtn'), st = this.stageOf();
    btn.hidden = kf > .98;
    btn.setAttribute('aria-pressed', String(st === 2));
    const w = this.wholeStep();
    btn.setAttribute('aria-label', st === 2 ? (w ? 'おへや ぜんたいを 見る' : 'ひいて 見る') : st === 1 && w ? 'もっと ちかくで 見る' : 'ちかくで 見る');
  },
  /* いまの だんかい：0＝ぜんたい・1＝中・2＝ちかく（指で ひろげた とちゅうの 大きさは いちばん 近い だんかい） */
  stageOf(){
    const z = this.zv(), m = this.midZ();
    if (m == null) return z > .5 ? 2 : 0;
    return z > (m + 1) / 2 ? 2 : z > m / 2 ? 1 : 0;
  },
  /* 「ぜんたい」を 虫めがねの だんかいに 入れるか（2026-12-03 オーナーの 声「遠と 中が あまり かわらない。違和感」）：
     「中」の 大きさが ぜんたいの ZOOM_STEP 倍に とどかない とき（LINE の ひくい わく・せまい おへや）は ぜんたいを とばす。
     「中」が ない ときは ぜんたいが ひいた 見え方。ぜんたいは 2本の 指で いつでも 見られる（家具を うごかす ときも ぜんたい） */
  wholeStep(){
    const m = this.midZ(); if (m == null) return true;
    const kf = this.fitK(); return (kf + (1 - kf) * m) / kf >= ZOOM_STEP;
  },
  /* 虫めがね：ぜんたい → 中 → ちかく → ぜんたい。ぜんたいを とばす ときは 中 ⇔ ちかく（「中」が ない ときは ぜんたい ⇔ ちかく） */
  stepZoom(){
    const st = this.stageOf(), m = this.midZ();
    if (st === 2){ const w = this.wholeStep(); this.setZoom(w ? 0 : m, null, !w); }
    else if (st === 0 && m != null) this.setZoom(m, null, true);
    else this.setZoom(1);
  },
  /* いま 画面に 出ている 倍率（カメラが うごいている とちゅうでも） */
  scale(){ const r = world.getBoundingClientRect(), D = this.n * this.cw; return D && r.width ? r.width / D : this.k || 1; },
  setZoom(z, ms, mid){
    this.z = clamp(z, 0, 1); this.mid = !!mid;
    this.camera(ms == null ? 360 : ms, CAM_EASE);
  },
  saveZoom(){ try { localStorage.setItem(ZOOM_KEY, this.mid ? 'm' : 'z' + this.z.toFixed(2)); } catch(e){} this.hintOff(); },
  /* 虫めがねの ひとこと：ななめの おへやに なって はじめて ひらいた ときに 1回だけ（ズームを つかったら もう 出さない） */
  hint(){
    let seen = true;
    try { seen = !!localStorage.getItem(ROOM_HINT_KEY) || localStorage.getItem(ZOOM_KEY) != null; } catch(e){}
    if (seen || $('#zoomBtn').hidden) return;
    /* ポップアップ・シート・あそびの 画面が 出ている あいだは まつ（かくれて 見えないまま きえない ように） */
    if (document.hidden || Nudge.busy()){ clearTimeout(this.hintT); this.hintT = setTimeout(() => this.hint(), 2500); return; }
    $('#zoomHint').hidden = false;
    try { localStorage.setItem(ROOM_HINT_KEY, '1'); } catch(e){}
    clearTimeout(this.hintT); this.hintT = setTimeout(() => this.hintOff(), 7000);
  },
  hintOff(){ clearTimeout(this.hintT); $('#zoomHint').hidden = true; },
  /* 端末に おぼえた ズームと 向き。ズームが ない・前の 形（数だけ）なら「中」から */
  loadZoom(){
    this.mid = true; this.z = 0;
    try {
      const v = localStorage.getItem(ZOOM_KEY), z = typeof v === 'string' && v.charAt(0) === 'z' ? parseFloat(v.slice(1)) : NaN;
      if (z >= 0 && z <= 1){ this.z = z; this.mid = false; }
      const r = localStorage.getItem(ROT_KEY);
      this.r = r === '1' ? 1 : r === '2' ? 2 : r === '3' ? 3 : 0;
    } catch(e){}
  },
};
/* ----- ごはん皿（2026-12-15 多頭飼い。オーナー「ご飯皿は並べてあげても可愛いね 色やデザインも変えられるようにしたらいいね」。docs/TATOU_DESIGN.md 8章）-----
   家具の「おさら」の 場所（BOWL＝ならびの まんなか）に、いっしょに くらす 子の 数だけ ならべる。1ぴきなら 前と 同じ 1まい・同じ 場所・同じ 絵。
   ならべる むきは いちばん ちかい かべに そって（かべぎわに ならぶ。マスで きめる＝おへやを まわしても 3D でも 同じ）。じゅんばんは 子の 番号の じゅん。
   1ぴきめの 皿は #bowl（body.html）、2ひきめから .bowl[data-no]（ここで 作る）。いろ・もようは その子ごと（Rules.bowlOf・js_data3.js の BOWLS）。
   場所は セーブに 持たない（家具の「おさら」の 場所と 子の 数から） */
const BOWL_FOOD = '<g class="food"><circle cx="33" cy="22" r="6.5" fill="#C98A48"/><circle cx="43" cy="18" r="7" fill="#B57638"/><circle cx="55" cy="18.5" r="6.5" fill="#C98A48"/><circle cx="66" cy="22" r="6.5" fill="#B57638"/><circle cx="49" cy="24" r="6.5" fill="#D39A5A"/></g>';
const bowlBone = (x, y) => `<rect x="${x - 4.5}" y="${y - 1.6}" width="9" height="3.2" rx="1"/><circle cx="${x - 4.5}" cy="${y - 1.6}" r="2"/><circle cx="${x - 4.5}" cy="${y + 1.6}" r="2"/><circle cx="${x + 4.5}" cy="${y - 1.6}" r="2"/><circle cx="${x + 4.5}" cy="${y + 1.6}" r="2"/>`;
const BOWL_MARK = {
  heart:d => `<path d="M44 42c-2-3 2-6 6-3 4-3 8 0 6 3l-6 5z" fill="${d.mc}" opacity=".85"/>`,
  paw:d => `<g fill="${d.mc}" opacity=".85"><ellipse cx="50" cy="45.4" rx="4.6" ry="3.8"/><circle cx="44.6" cy="40.6" r="1.9"/><circle cx="48.2" cy="38.3" r="1.9"/><circle cx="51.8" cy="38.3" r="1.9"/><circle cx="55.4" cy="40.6" r="1.9"/></g>`,
  bone:d => `<g fill="${d.mc}">${bowlBone(36, 41)}${bowlBone(64, 41)}${bowlBone(50, 46.5)}</g>`,
  fish:d => `<g fill="${d.mc}" opacity=".9"><path d="M40.5 43c4.2-5.6 11.3-5.6 15.5 0-4.2 5.6-11.3 5.6-15.5 0z"/><path d="M55 43l6.5-4.6v9.2z"/></g><circle cx="44.6" cy="42" r="1.1" fill="${d.c}"/>`,
  grain:d => `<path d="M17 37.5c9 2 18 2 27 0s18-2 27 0 8 1 12 0M20.5 45c8 2 16 2 24 0s16-2 24 0 7 1 11 0" stroke="${d.mc}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  star:d => `<g fill="${d.mc}"><path d="M50 36.3L51.53 40.4 55.9 40.58 52.47 43.3 53.64 47.52 50 45.1 46.36 47.52 47.53 43.3 44.1 40.58 48.47 40.4z"/><circle cx="35" cy="40" r="1.2"/><circle cx="64.5" cy="45" r="1.3"/><circle cx="40" cy="47.5" r=".9"/><circle cx="61" cy="38.5" r=".9"/></g>`,
  gem:d => `<path d="M50 36.5l5.5 5-5.5 7-5.5-7z" fill="${d.mc}" opacity=".92"/><path d="M44.5 41.5h11M50 36.5v12" stroke="${d.l}" stroke-width=".8" opacity=".45"/><path d="M61.5 36.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="#FFFFFF"/>`,
};
/* ごはん皿の 絵（viewBox 0 0 100 62。d＝BOWLS の 1つ。food＝ごはんの 入れもの〈.bowl.filled で 見える〉も 入れる。ミントは 前の #bowl と 同じ 絵） */
function bowlArt(d, food = true){
  const band = d.band ? `<path d="M11.83 35H88.17L86.33 40.5H13.67z" fill="${d.band[0]}"/><path d="M13.67 40.5H86.33L84.5 46H15.5z" fill="${d.band[1]}"/>` : '';
  return '<ellipse cx="50" cy="54.5" rx="40" ry="6" fill="rgba(58,40,60,.16)"/>'
    + `<path d="M6 22l9 27a8 8 0 0 0 8 6h54a8 8 0 0 0 8-6l9-27z" fill="${d.c}" stroke="${d.l}" stroke-width="3" stroke-linejoin="round"/>${band}`
    + `<ellipse cx="50" cy="22" rx="44" ry="12" fill="${d.r}" stroke="${d.l}" stroke-width="3"/><ellipse cx="50" cy="23.5" rx="35" ry="8" fill="${d.i}"/>`
    + (food ? BOWL_FOOD : '') + (hasId(BOWL_MARK, d.mk) ? BOWL_MARK[d.mk](d) : '');
}
const Bowls = {
  GAP:.66,   /* ならべた 皿の あいだ（マス。2ひき いじょうの ときの 皿の はばは head.html の .bowl.many） */
  nos(){ return S ? petsOf(S).map(noOf) : [1]; },
  /* 子の 番号 → ゆかの マス [u, v]。at＝ならびの まんなか（家具を ひっぱって いる あいだ。なければ 家具の「おさら」の 場所） */
  cells(at){
    const nos = this.nos(), n = Room.n, c = (at || Room.furn().bowl).slice(), k = nos.length, out = {};
    /* u の かべ（まど・ドア）が ちかければ v に そって、v の かべ（とけい・たな）が ちかければ u に そって ならべる。はしの 皿も ゆかの 上に */
    const ax = Math.min(c[0], n - c[0]) <= Math.min(c[1], n - c[1]) ? 1 : 0, half = (k - 1) / 2 * this.GAP;
    const mid = k > 1 ? clamp(c[ax], .4 + half, Math.max(.4 + half, n - .4 - half)) : c[ax];
    nos.forEach((no, i) => { const p = c.slice(); p[ax] = mid + (i - (k - 1) / 2) * this.GAP; out[no] = p; });
    return out;
  },
  /* その子の 皿の 場所（#world の %）・絵・いろ */
  pt(no){ const c = this.cells()[no] || Room.furn().bowl; return Room.pt(c[0], c[1]); },
  el(no){ return (no === 1 ? $('#bowl') : world.querySelector(`.bowl[data-no="${no}"]`)) || $('#bowl'); },
  all(){ return Array.from(world.querySelectorAll('.bowl')); },
  design(no){ return BOWL_BY_ID[S ? Rules.bowlOf(S, no) : bowlDef(no)]; },
  /* おへやに 出す（Room.place・家具を ひっぱる あいだ）。いない 子の 皿は けす。絵は いろ・もようが かわった ときだけ かきなおす（ごはんの .filled は のこる） */
  render(at){
    const first = $('#bowl'); if (!first) return;
    const nos = this.nos(), cells = this.cells(at), many = nos.length > 1;
    for (const no of nos){
      let el = no === 1 ? first : world.querySelector(`.bowl[data-no="${no}"]`);
      if (!el){
        this.all().pop().insertAdjacentHTML('afterend', `<svg class="bowl" data-no="${no}" viewBox="0 0 100 62" aria-hidden="true"></svg>`);
        el = world.querySelector(`.bowl[data-no="${no}"]`);
        if (stage.classList.contains('editing') && RoomEdit.sel === 'bowl') el.classList.add('furn-sel');
      }
      const d = this.design(no);
      if (el.dataset.bw !== d.id){ el.innerHTML = bowlArt(d); el.dataset.bw = d.id; }
      el.classList.toggle('many', many);
      const p = Room.pt(cells[no][0], cells[no][1]);
      el.style.left = p.x.toFixed(3) + '%'; el.style.top = p.y.toFixed(3) + '%'; el.style.zIndex = String(Room.zi(p.y));
    }
    this.all().forEach(el => { if (el !== first && nos.indexOf(Number(el.dataset.no)) < 0) el.remove(); });
  },
};
/* 画面の 点 → #world の 中の px（ズームで わった もの）。fx・おやつ・ハートは #world の 中に おく＝ズームと いっしょに 大きさが かわる */
function stageXY(clientX, clientY){
  const r = world.getBoundingClientRect(), k = Room.scale();
  return { x:(clientX - r.left) / k, y:(clientY - r.top) / k };
}
function fx(cls, x, y, html, style){
  const el = document.createElement('div');
  el.className = 'fx ' + cls;
  el.style.left = x + 'px'; el.style.top = y + 'px';
  if (style) for (const k in style) el.style.setProperty(k, style[k]);
  if (html) el.innerHTML = html;
  world.appendChild(el);
  setTimeout(() => el.remove(), 2600);
  return el;
}
const HEART = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.6 6.6 4.6c2.2 0 3.6 1.2 4.4 2.5.8-1.3 2.2-2.5 4.4-2.5 3.6 0 5.7 3.8 4.2 7.2C19.5 16.4 12 21 12 21z" fill="#F0728E" stroke="#FFFFFF" stroke-width="1.6"/></svg>';
function heartAt(x, y){ fx('heart', x, y, HEART, { '--dx': (Math.random() * 40 - 20).toFixed(0) + 'px' }); }
function hearts(n){
  const h = Pet.headPoint();
  for (let i = 0; i < n; i++) setTimeout(() => heartAt(h.x + (Math.random() * 60 - 30), h.y + (Math.random() * 20 - 10)), i * 140);
}
/* 名前（種類・おやつ・きせかえ など）を、タイルのような せまいところで ことばの まんなかで 切らないように：
   切ってよいところに <wbr>（ひらがなから カタカナへ かわるところ・「の」のあと・「ちいさな」などの あと・カタカナの ことばの つなぎめ）。HTML を返す */
const SOFT_WORDS = ['ダックスフンド','シュナウザー','テリア','ブルドッグ','レトリーバー','コーギー','ハスキー','ラッセル','フォールド',
  'ショートヘア','フォレスト','キャット','ケーキ','ささみ'];
function softName(s){
  /* 正規表現の中の文字は \u で書く（ひらがな ぁ-ゖ・カタカナ ァ-ヺ・漢字・の・な） */
  let t = esc(s).replace(/([\u3041-\u3096])([\u30A1-\u30FA])/g, '$1<wbr>$2').replace(/([^\s<>]{2})\u306E(?=[^\s<>]{2})/g, '$1\u306E<wbr>')
    .replace(/([\u3041-\u3096]{2}\u306A)(?=[\u4E00-\u9FFF])/g, '$1<wbr>');
  for (const w of SOFT_WORDS) t = t.split(w).join('<wbr>' + w);
  return t.replace(/(<wbr>)+/g, '<wbr>').replace(/^<wbr>/, '');
}
let toastT = null;
function toast(msg){
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ----- time of day ----- */
function tod(){
  const h = new Date().getHours();
  if (h >= 5 && h < 9) return 'morning';
  if (h >= 9 && h < 16) return 'day';
  if (h >= 16 && h < 19) return 'evening';
  return 'night';
}
function updateClock(){
  const d = new Date(), h = d.getHours() % 12, m = d.getMinutes();
  $('#clockH').style.transform = `rotate(${h * 30 + m * .5}deg)`;
  $('#clockM').style.transform = `rotate(${m * 6}deg)`;
  stage.dataset.tod = tod();
}

/* ----- the pet on stage ----- */
/* 体勢（docs/MOTION_DESIGN.md 4-3・10章・12章）：入れものの クラス pose-<id>（すわる は クラスなし）と、体勢ごとの 頭・口の 高さ（うちのこの わくの 上から の 割合）・
   ふきだしを 下げる px（--by）。side:true は よこむきの 絵（renderPetSide。たつ・あるく）で、hx は 頭の よこの 位置（右むきの とき。左むきは 1−hx）。
   2026-11-27 だんかい 2：たつ・あるく（よこ）・ふせる・ねる（あごを 前あしに）・ごろん（A おなか）・おねだり */
const POSE = {
  sit:   { head:.38, mouth:.52, bubble:0 },
  stand: { head:.37, mouth:.5, bubble:6, side:true, hx:.68 },
  walk:  { head:.37, mouth:.5, bubble:6, side:true, hx:.68 },
  down:  { head:.5, mouth:.64, bubble:20 },
  sleep: { head:.54, mouth:.68, bubble:26 },
  side:  { head:.56, mouth:.72, bubble:22 },
  beg:   { head:.32, mouth:.46, bubble:-10 },
  /* だんかい 3（2026-11-27）：よろこび（ばんざい）・前のめり（パズル）・あそぼ（プレイバウ。よこむき） */
  cheer: { head:.3, mouth:.44, bubble:-12 },
  lean:  { head:.42, mouth:.56, bubble:6 },
  bow:   { head:.5, mouth:.62, bubble:18, side:true, hx:.72 },
  /* だんかい 4（2026-11-27）：うしろすがた（renderPetBack。back:true）。まどの 下で すわる・見あげる・ふせる、奥へ あるく */
  bsit:  { head:.38, mouth:.52, bubble:0, back:true },
  bup:   { head:.36, mouth:.5, bubble:-2, back:true },
  bdown: { head:.5, mouth:.64, bubble:20, back:true },
  bwalk: { head:.33, mouth:.47, bubble:-6, back:true },
};
/* まどの 下（だんかい 4：うしろを むいて 外を 見る ところ）＝WIN（上の Room の ところ） */
/* しぐさ（4-4・10章。2026-11-26 だんかい 1）：{ ms, poses:[できる 体勢], sp:'dog'|'cat'|'both', calm:true＝ねていても よい }。
   クラス g-<id> を ms だけ つける（CSS は head.html）。のび（stretch）・くんくん（sniff）は よこむきの 絵で「たつ」の ときだけ（2026-11-27 だんかい 2） */
const GESTURE = {
  ear:     { ms:750,  poses:['sit','stand','down','sleep','beg','side','bsit','bup','bdown'], sp:'both', calm:true },   /* 耳ぴく（うしろでも。だんかい 4） */
  look:    { ms:1800, poses:['sit','down','bsit','bup','bdown'], sp:'both' },                  /* きょろきょろ（うしろでも） */
  yawn:    { ms:1600, poses:['sit','down'], sp:'both' },                                       /* あくび */
  shake:   { ms:800,  poses:['sit'], sp:'dog' },                                               /* ぶるぶる */
  scratch: { ms:1700, poses:['sit'], sp:'both' },                                              /* かく（うしろ足で 耳の うしろ） */
  groom:   { ms:2400, poses:['sit'], sp:'cat' },                                               /* けづくろい */
  sway:    { ms:2400, poses:['sit','stand','down','sleep','beg','side'], sp:'cat', calm:true }, /* しっぽ ゆらり */
  tailup:  { ms:1400, poses:['sit','stand'], sp:'both' },                                      /* しっぽ ぴん */
  pant:    { ms:1600, poses:['sit','stand'], sp:'dog' },                                       /* はぁはぁ（あそんだ あと） */
  lick:    { ms:1000, poses:['sit'], sp:'both' },                                              /* ぺろり（たべた あと） */
  stretch: { ms:1900, poses:['stand'], sp:'both' },                                            /* のび（よこむき） */
  sniff:   { ms:1600, poses:['stand'], sp:'both' },                                            /* くんくん（よこむき。鼻を 床へ） */
  lookup:  { ms:1300, poses:['sit'], sp:'both' },                                              /* 上を 見あげる（雪・花びらの 日。だんかい 3） */
};
/* 体勢ごとの 部品（ふせる・ねる＝前に のばした 前あし、おねだり＝胸の 前の 前あし）。ほかの 体勢へ うつる ときに ふわっと けす */
const POSE_PART = { down:'down', sleep:'down', beg:'beg', cheer:'cheer' };
const calmMotion = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const Pet = {
  el: $('#pet'), x:50, y:80, busy:false, sleeping:false, expr:null, tok:0, sayT:null, wakeUntil:0, pose:'sit', gest:null, gtok:0, ateAt:0, playedAt:0,
  view:'front', dir:'r', ttok:0, ptok:0, rub:null, stok:0,
  /* 多頭飼い（2026-12-14）：おせわして いない うちのこ（Mates）も 同じ うごきを つかう（PET_BASE）。art＝絵の 入れもの・bub＝ふきだし（ほかの 子は なし）・
     cam＝カメラが おいかける（えらんで いる 子だけ）・data()＝その子の 見かた（えらんで いる 子は me()） */
  art: $('#petArt'), bub: $('#bubble'), cam:true,
  data(){ return me(); },
  /* 場所（#world の %）と 奥ゆきの かさなり。ななめの おへやは 奥でも 大きさを かえない（--s は 1 の まま）。
     ms は あるく 長さ：カメラが 同じ 長さで いっしょに うごく（Room.camera） */
  apply(ms){
    this.el.style.left = this.x + '%';
    this.el.style.top = this.y + '%';
    this.el.style.zIndex = String(Room.zi(this.y) + 1);
    if (this.cam) Room.camera(ms || 0);
  },
  /* 絵は 3まい：正面（renderPet）・よこむき（renderPetSide）・うしろ（renderPetBack。だんかい 4）。見せるのは どれか 1つ（.pet の view-side・view-back。head.html） */
  mount(){
    const d = this.data(), wear = Rules.wear(d);
    this.art.innerHTML = `<div class="pet-turn"><div class="view-f">${renderPet(d.pet.look, { wear })}</div><div class="view-s"></div><div class="view-b"></div></div>`;
    this.apply();
    this.applyView();
    this.setExpr(this.expr);
  },
  /* よこむき・うしろの 絵は はじめて その むきに なる ときに かく（mount で 空に もどる＝きせかえ・名前の たびに 3まい かかない。
     古い 端末で おもく ならない ように。診断 C2-3・C5-3。2026-11-28）。見えていない 絵は display:none なので 大きさは かわらない */
  draw(v){
    if ((v !== 'side' && v !== 'back') || !S) return;
    const box = this.el.querySelector(v === 'side' ? '.view-s' : '.view-b');
    if (!box || box.firstChild) return;
    const d = this.data(), wear = Rules.wear(d);
    box.innerHTML = v === 'side' ? renderPetSide(d.pet.look, { wear }) : renderPetBack(d.pet.look, { wear });
  },
  poseAt(){ return hasId(POSE, this.pose) ? POSE[this.pose] : POSE.sit; },
  /* 頭の よこの 位置（わくの 左から の 割合）。よこむきは 頭が 前に ある */
  poseX(){ const P = this.poseAt(); return P.hx ? (this.dir === 'l' ? 1 - P.hx : P.hx) : .5; },
  /* 頭・口の 場所（#world の 中の px。fx・おやつを おく ところ） */
  headPoint(){
    const r = this.el.getBoundingClientRect();
    return stageXY(r.left + r.width * this.poseX(), r.top + r.height * this.poseAt().head);
  },
  mouthPoint(){
    const r = this.el.getBoundingClientRect();
    return stageXY(r.left + r.width * this.poseX(), r.top + r.height * this.poseAt().mouth);
  },
  /* 体勢を かえる（見た目だけ。セーブ・ルールに さわらない）。知らない 体勢は すわる。
     正面と よこむきが かわる ときは turn なら くるっと まわる（またない＝おせわの 長さは かわらない）。ほかの 体勢へは 0.5秒で なめらかに（CSS の transition） */
  setPose(p, turn){
    if (!hasId(POSE, p)) p = 'sit';
    this.ptok++;
    const was = POSE_PART[this.pose], part = POSE_PART[p];
    if (part) this.el.classList.remove('leave-' + part);
    if (was && was !== part) this.leave(was);
    for (const k in POSE) if (k !== 'sit') this.el.classList.toggle('pose-' + k, k === p);
    this.pose = p;
    const by = POSE[p].bubble;
    if (by) this.el.style.setProperty('--by', by + 'px'); else this.el.style.removeProperty('--by');
    this.setView(POSE[p].back ? 'back' : POSE[p].side ? 'side' : 'front', turn);
  },
  /* 体勢の 部品（pvx-down・pvx-beg）を ふわっと けす（display:none に すると いっしゅんで きえて、前あしが ない コマが 出る） */
  leave(part){
    const c = 'leave-' + part, k = 'leaveT_' + part;
    this.el.classList.remove(c); void this.el.offsetWidth; this.el.classList.add(c);
    clearTimeout(this[k]); this[k] = setTimeout(() => this.el.classList.remove(c), 360);
  },
  /* しばらく その 体勢で、ms たったら すわる（とちゅうで ほかの 体勢に なったら なにも しない） */
  poseFor(p, ms){
    this.setPose(p, true);
    const tok = this.ptok;
    return sleep(ms).then(() => { if (tok === this.ptok && !this.busy) this.setPose('sit', true); });
  },
  setView(v, turn){
    if (v === this.view) return;
    this.view = v;
    this.draw(v);   /* くるっの まんなかで 入れかえる 前に かいておく */
    if (turn) this.turn(); else this.snap();
  },
  /* 左右の むき（left で 左）。よこむきの ときは くるっと まわる */
  face(left, turn){
    const d = left ? 'l' : 'r';
    if (d === this.dir) return;
    this.dir = d;
    if (turn && this.view === 'side') this.turn(); else this.applyView();
  },
  applyView(){
    this.draw(this.view);
    this.el.classList.toggle('view-side', this.view === 'side');
    this.el.classList.toggle('view-back', this.view === 'back');
    this.el.classList.toggle('dir-l', this.dir === 'l');
  },
  snap(){ this.ttok++; this.el.classList.remove('turning'); this.applyView(); },
  /* くるっ：入れもの（.pet-turn）を 0.32秒で scaleX 1→0.08→1。まんなか（0.16秒）で 絵と むきを 入れかえる。うごきを へらす 設定では すぐ */
  turn(){
    if (calmMotion()) return this.snap();
    const tok = ++this.ttok;
    this.el.classList.remove('turning'); void this.el.offsetWidth; this.el.classList.add('turning');
    setTimeout(() => this.applyView(), 160);
    setTimeout(() => { if (tok === this.ttok) this.el.classList.remove('turning'); }, 330);
  },
  /* しぐさ（GESTURE の id）が いま できるか。おせわ・げいの とちゅう・ほかの しぐさの とちゅう・合わない 体勢や 種類・ねている（calm で ない もの）・
     パズルや ラン・ぼうけんの ページを ひらいている（うしろでは 見えない）・うごきを へらす 設定 の ときは できない */
  canGesture(id){
    const g = hasId(GESTURE, id) ? GESTURE[id] : null;
    if (!g || !S || this.busy || this.gest) return false;
    if (g.sp && g.sp !== 'both' && g.sp !== (this.data().pet.species === 'cat' ? 'cat' : 'dog')) return false;
    if (this.sleeping && !g.calm) return false;
    if (g.poses && g.poses.indexOf(this.pose) < 0) return false;
    if (PuzzleUI.page || /\b(run|pome)-open\b/.test(document.documentElement.className)) return false;
    if (calmMotion()) return false;
    return true;
  },
  /* しぐさを 1つ。おわったら true（しなかった・とちゅうで とめたら false）の Promise */
  gesture(id){
    if (!this.canGesture(id)) return Promise.resolve(false);
    const cls = 'g-' + id, tok = ++this.gtok;
    this.gest = id;
    void this.el.offsetWidth;   /* とめた すぐ あとに 同じ しぐさでも はじめから */
    this.el.classList.add(cls);
    return sleep(GESTURE[id].ms).then(() => {
      if (tok !== this.gtok) return false;
      this.el.classList.remove(cls); this.gest = null;
      return true;
    });
  },
  /* いまの しぐさを すぐ やめる（おせわ・げい・タップの 前） */
  stopGesture(){
    if (!this.gest) return;
    this.el.classList.remove('g-' + this.gest);
    this.gest = null; this.gtok++;
  },
  /* なでている あいだ、目（±4px）と 頭（±5px・±4°）を 指の ほうへ（x は 画面の x。null で もどす）。すわっていて、ねていない・おせわの とちゅうで ない とき */
  lean(x){
    let head = '', eye = '';
    if (x != null && !this.sleeping && !this.busy && this.pose === 'sit'){
      const r = this.el.getBoundingClientRect();
      const k = r.width ? clamp((x - (r.left + r.width / 2)) / (r.width * .5), -1, 1) : 0;
      head = `translate(${(k * 5).toFixed(1)}px,0) rotate(${(k * 4).toFixed(1)}deg)`;
      eye = `translateX(${(k * 4).toFixed(1)}px)`;
    }
    this.el.querySelectorAll('.pv-head-g,.pv-neck-g').forEach(n => { n.style.transform = head; });
    this.el.querySelectorAll('.pv-eye').forEach(n => { n.style.transform = eye; });
  },
  baseExpr(){
    if (this.sleeping) return 'sleep';
    const d = S && this.data();
    if (d && (d.stats.full < 25 || d.stats.mood < 28)) return 'sad';
    return null;
  },
  setExpr(e){
    this.expr = e;
    const cur = e || this.baseExpr();
    this.el.classList.remove('ex-happy', 'ex-eat', 'ex-sleep', 'ex-sad');
    if (cur) this.el.classList.add('ex-' + cur);
  },
  flash(e, ms){ this.setExpr(e); clearTimeout(this.flashT); this.flashT = setTimeout(() => this.setExpr(null), ms); },
  say(text, ms = 2400){
    const b = this.bub;
    if (!b) return;
    b.textContent = text; b.style.removeProperty('--bx'); b.style.removeProperty('--bt'); b.classList.add('show');
    /* ふきだしは 頭の 上（よこむきは 頭が 前に ある）。おへやの はしで 切れないように、ふきだしだけ 内がわへ ずらす
       （しっぽ〈--bt〉は 頭を さしたまま）。ふきだしは ズームしても 同じ 大きさ（--ik＝1/倍率 で もどす）：
       よこの ずれ --bx は #world の px（倍率で わる）、しっぽの --bt は ふきだしの 中の px（画面と 同じ） */
    try {
      /* 場所は いまの 見え方では なく 行き先（Pet.x と カメラの 行き先 Room.tx・Room.k）で はかる：
         あるいている とちゅうで しゃべっても、着いた ところで ふきだしが おへやの わくから はみださない（2026-12-03） */
      const k = Room.k || 1, sr = stage.getBoundingClientRect(), pw = Room.PET * Room.cw * k;
      const mid = sr.left + (Room.tx || 0) + this.x / 100 * Room.n * Room.cw * k;
      const half = b.offsetWidth / 2, cx = mid + (this.poseX() - .5) * pw, pad = 6;
      const dx = cx - half < sr.left + pad ? sr.left + pad - (cx - half) : cx + half > sr.right - pad ? sr.right - pad - (cx + half) : 0;
      const base = cx - mid;
      if (dx || base){ b.style.setProperty('--bx', ((base + dx) / k).toFixed(1) + 'px'); b.style.setProperty('--bt', dx.toFixed(1) + 'px'); }
    } catch(e){}
    clearTimeout(this.sayT); this.sayT = setTimeout(() => b.classList.remove('show'), ms);
  },
  /* あるく（2026-11-27 だんかい 2）：よこむきに なって 行く ほうを むき（くるっ）、4本足で あるく（奥へは うしろすがた＝だんかい 4）。着いたら end の 体勢
     （end なし：おせわの とちゅうは すわる＝正面で たべる・げい、ひまな ときは たつ）。かかる 時間は 前と 同じ（くるっは あるきながら）。
     ちいさな うごき（2.5 より 近い）は むきを かえない（end が あれば その 体勢に） */
  moveTo(x, y, speed = 1, end){
    /* 長さは 前の おへやの 数に なおして はかる（速さ・しきいは 前と 同じ）。たては ゆかの 上では 2倍の 道のり */
    /* ゆかの 外（かべの 中・ふちの 先）へは 行かない：家具を かべぎわ・すみに 置いても、その よこ・うしろの 行き先を ゆかの 中に もどす */
    { const c = Room.cell(x, y), lo = .35, hi = Room.n - .35;
      if (c.u < lo || c.u > hi || c.v < lo || c.v > hi){ const p = Room.pt(clamp(c.u, lo, hi), clamp(c.v, lo, hi)); x = p.x; y = p.y; } }
    if (this === Pet) Mates.yieldTo(x, y);   /* 多頭飼い：行く ところに ほかの 子が いたら よけて もらう */
    const d = Room.old(Math.hypot(x - this.x, (y - this.y) * 2));
    /* ひろい おへやでは 道のりが 長く なる：おせわの とちゅうは 1.7秒、ひまな ときは 5秒より 長く ならない ように はやあしに */
    let ms = Math.max(260, d * 36 / speed);
    const cap = this.busy ? 1700 : 5000;
    if (ms > cap){ speed *= ms / cap; ms = cap; }
    const tok = ++this.tok;
    const walk = d >= 2.5;
    this.el.style.transition = `left ${ms}ms linear, top ${ms}ms linear, transform ${ms}ms linear`;
    if (walk){
      this.stopGesture(); this.lean(null); this.rub = null;
      const step = clamp(.56 / Math.sqrt(speed), .3, .75);
      this.el.style.setProperty('--step', step.toFixed(2) + 's');
      this.el.style.setProperty('--half', (step / 2).toFixed(2) + 's');
      this.el.style.setProperty('--lag', (-step / 2).toFixed(2) + 's');
      /* 奥（かべの ほう）へ むかう ときは うしろすがたで あるく（上へ うごく ぶんが よこより 大きい とき。だんかい 4）。むきは おぼえる だけ */
      if ((this.y - y) * 1.6 > Math.abs(x - this.x)){ this.dir = x < this.x ? 'l' : 'r'; this.setPose('bwalk', true); }
      else { this.face(x < this.x, true); this.setPose('walk', true); }
    }
    this.x = x; this.y = y; this.apply(ms);
    return sleep(ms).then(() => {
      if (tok !== this.tok) return;
      if (end || walk) this.setPose(end || (this.busy ? 'sit' : 'stand'), true);
    });
  },
  jump(){ this.el.classList.remove('jump'); void this.el.offsetWidth; this.el.classList.add('jump'); setTimeout(() => this.el.classList.remove('jump'), 520); },
  /* クラスを ms だけ（おせわ・げいの とちゅうの 動き。Pet.gesture と ちがって busy でも する） */
  cls(c, ms){
    this.el.classList.remove(c); void this.el.offsetWidth; this.el.classList.add(c);
    const k = 'clsT_' + c;
    clearTimeout(this[k]); this[k] = setTimeout(() => this.el.classList.remove(c), ms);
  },
  /* くるっと 1回転（げい「くるっとターン」・きせかえを 見せる。だんかい 3）：正面 → よこ → 反対の よこ → 正面。からだは 小さく はねる（tr-spin2）。
     1秒。とちゅうで ほかの むき・体勢に なったら やめる */
  spin(){
    this.stopGesture(); this.lean(null); this.rub = null;
    if (this.pose !== 'sit') this.setPose('sit');
    this.cls('tr-spin2', 1000);
    if (calmMotion()) return sleep(1000);
    const tok = ++this.stok, pt = this.ptok, live = () => tok === this.stok && pt === this.ptok;
    this.dir = 'r'; this.setView('side', true);
    return sleep(330).then(() => { if (live()) this.face(true, true); return sleep(330); })
      .then(() => { if (live()) this.setView('front', true); return sleep(340); })
      .then(() => { if (live()){ this.dir = 'r'; this.applyView(); } });
  },
  tilt(){ this.el.classList.remove('tilt'); void this.el.offsetWidth; this.el.classList.add('tilt'); setTimeout(() => this.el.classList.remove('tilt'), 1000); },
  wag(ms = 1500){ this.el.classList.add('wag-fast'); clearTimeout(this.wagT); this.wagT = setTimeout(() => this.el.classList.remove('wag-fast'), ms); },
  zz:null,
  sleep(){
    this.sleeping = true; this.rub = null;
    this.setPose('sleep', true);
    this.setExpr(null);
    clearInterval(this.zz);
    this.zz = setInterval(() => { const h = this.headPoint(); fx('z', h.x + 20, h.y - 10, 'z'); }, 1700);
  },
  wake(stay = 25000){
    this.wakeUntil = now() + stay;
    if (!this.sleeping) return false;
    this.sleeping = false;
    clearInterval(this.zz);
    this.setPose('sit');
    this.setExpr(null);
    return true;
  },
};

/* ----- 多頭飼い：おせわして いない うちのこ（2026-12-14。docs/TATOU_DESIGN.md 6章）-----
   どの 子も「うちのこ」（なかま・おまけ では ない。2026-12-14 オーナー）。おせわは いつも 1ぴき＝Pet（#pet。ふきだし・カメラも）、
   ほかの 子（Mates。コードの 名前の まま）は おへやに いて、見た目と ひまな ときの うごき だけ。
   うごきは Pet と 同じ もの（PET_BASE＝ここで 写した もの。あとから js_room3d.js が Pet を 包んでも ほかの 子には かからない）。
   ほかの 子を タップすると その子が へんじを して、その子の おせわに なる（Kids.pick。えらぶ ための 丸などは 出さない＝2026-12-14 オーナー）。
   ひまな ときの うごきは 見た目だけ（Math.random で よい。ルール・セーブに さわらない） */
const PET_BASE = Object.assign({}, Pet);
const Mates = {
  list:[],
  make(no){
    const el = document.createElement('div');
    el.className = 'pet mate';
    el.setAttribute('role', 'button'); el.tabIndex = 0;
    el.innerHTML = '<div class="pet-floor" aria-hidden="true"><i></i></div><div class="mate-art"></div>';
    const m = Object.assign(Object.create(PET_BASE), { el, art:el.querySelector('.mate-art'), bub:null, cam:false, no,
      x:50, y:80, busy:false, sleeping:false, expr:null, tok:0, wakeUntil:0, pose:'sit', gest:null, gtok:0, ateAt:0, playedAt:0,
      view:'front', dir:'r', ttok:0, ptok:0, rub:null, stok:0, zz:null, idleT:null });
    m.data = function(){ return petOf(this.no); };
    /* タップは ポインターの イベントで うけとる（Pet と 同じ）。下で touchstart を とめて いるので、指では click が 来ない
       （iPhone で ほかの 子を さわっても へんじ しなかった。2026-12-15 オーナー）。m.no は タップした ときの 子（入れかわると かわる） */
    let tap = null;
    el.addEventListener('pointerdown', e => { tap = { x:e.clientX, y:e.clientY, ok:true }; try { el.setPointerCapture(e.pointerId); } catch(_){} });
    el.addEventListener('pointermove', e => { if (tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) >= 12) tap.ok = false; });
    el.addEventListener('pointerup', () => { const t = tap; tap = null; if (t && t.ok && !Room.pinching) Kids.pick(m.no); });
    el.addEventListener('pointercancel', () => { tap = null; });
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); Kids.pick(m.no); } });
    const still = e => { if (e.cancelable) e.preventDefault(); };   /* LINE の 中で ページごと 引っぱられない ように（Pet と 同じ） */
    el.addEventListener('touchstart', still, { passive:false });
    el.addEventListener('touchmove', still, { passive:false });
    world.insertBefore(el, Pet.el);
    return m;
  },
  drop(m){ clearTimeout(m.idleT); clearInterval(m.zz); m.tok++; m.gtok++; m.el.remove(); },
  label(m){ const d = m.data(); m.el.setAttribute('aria-label', d ? d.pet.name + 'の おせわを する' : 'おせわを する'); m.el.dataset.no = String(m.no); },
  /* おせわして いない 子 ぜんぶを 1ぴきずつ（いなく なった 子は けす）。fresh＝場所を はじめから（Game.start） */
  sync(fresh){
    const want = S ? petsOf(S).map(noOf).filter(no => no !== Kids.sel) : [];
    this.list = this.list.filter(m => { if (want.indexOf(m.no) >= 0) return true; this.drop(m); return false; });
    want.forEach((no, i) => {
      let m = this.list.find(x => x.no === no);
      const made = !m;
      if (made){ m = this.make(no); this.list.push(m); }
      if (made || fresh){
        const p = this.spot(i);
        m.tok++; m.el.style.transition = ''; m.sleeping = false; clearInterval(m.zz); m.stopGesture();
        m.x = p.x; m.y = p.y; m.pose = 'sit'; m.view = 'front'; m.dir = i ? 'l' : 'r';
        m.mount(); m.setPose('sit');
        this.tick(m, 3000 + i * 1500 + Math.random() * 3000);
      } else m.mount();
      this.label(m);
    });
    this.list.sort((a, b) => a.no - b.no);
    if (Room.cw) Bowls.render();   /* ごはん皿も 子の 数だけ（2026-12-15） */
  },
  /* はじめの 場所：まんなかの うちのこの うしろ 左・右（見た目の 場所。おへやの 向きに よらない） */
  spot(i){
    const dx = Room.len(46 * 1.15) * (i ? 1 : -1);
    return { x:OUTFIT_SPOT.x + dx, y:OUTFIT_SPOT.y - Room.len(10) };
  },
  /* 見た目が かわった（きせかえ・名前・みため・おへやの ひろさ）＝かきなおす */
  mountAll(){ this.list.forEach(m => { m.mount(); this.label(m); }); },
  /* おへやを まわす：同じ マスに いる まま（Room.turn） */
  cells(){ return this.list.map(m => Room.cell(m.x, m.y)); },
  turned(cs){
    const n = Room.n;
    this.list.forEach((m, i) => {
      const c = cs[i]; if (!c) return;
      m.tok++; m.el.style.transition = '';
      if (!m.sleeping && (m.pose === 'walk' || (POSE[m.pose] && POSE[m.pose].back))) m.setPose('sit', true);
      const p = Room.pt(clamp(c.u, .35, n - .35), clamp(c.v, .35, n - .35));
      m.x = p.x; m.y = p.y; m.apply();
    });
  },
  tick(m, delay){ clearTimeout(m.idleT); m.idleT = setTimeout(() => this.step(m), delay != null ? delay : 4000 + Math.random() * 7000); },
  /* ゆかの でたらめな 場所（おせわして いる 子・ほかの 子の すぐ よこ と、さける 点 avoid は さける） */
  free(avoid){
    const near = (p, q) => Room.old(Math.hypot(p.x - q.x, (p.y - q.y) * 2)) < 34;
    let p = null;
    for (let i = 0; i < 8; i++){
      p = Room.rand(Math.random(), Math.random());
      if (!near(p, Pet) && !(avoid && near(p, avoid)) && this.list.every(o => !near(p, o))) break;
    }
    return p;
  },
  /* おせわして いる 子が ごはん皿・ベッド などへ 行く とき、そこに いる 子は よこへ よける
     （2ひきが ぴったり かさなると、うしろの 子が 見えず タップも できない。2026-12-15） */
  yieldTo(x, y){
    const at = { x, y };
    this.list.forEach(m => {
      if (Room.old(Math.hypot(m.x - x, (m.y - y) * 2)) >= 28) return;
      clearTimeout(m.idleT); m.stopGesture();
      if (m.sleeping) m.wake();
      const p = this.free(at);
      m.moveTo(p.x, p.y, .9, 'sit').then(() => { if (this.list.indexOf(m) >= 0) this.tick(m); });
    });
  },
  async step(m){
    if (this.list.indexOf(m) < 0) return;
    if (!S || document.hidden || PuzzleUI.page || /\b(run|pome)-open\b/.test(document.documentElement.className) || Room.turnT) return this.tick(m);
    const night = stage.dataset.tod === 'night', d = m.data(), cat = d && d.pet.species === 'cat';
    if (m.sleeping){
      if (!night && Math.random() < .35){ m.wake(); m.setPose('sit', true); }
      else if (Math.random() < .3) m.gesture(cat && Math.random() < .5 ? 'sway' : 'ear');
      return this.tick(m);
    }
    if (night && Math.random() < .5){
      /* よるは ベッドの そばか ラグで ふせて ねる（ベッドは えらんで いる 子の ばしょ） */
      const at = Math.random() < .5 ? { x:BED.x + Room.len(30) * (m.x < BED.x ? -1 : 1), y:BED.y + Room.len(4) } : { x:RUG.x, y:RUG.y + Room.len(2) };
      await m.moveTo(at.x, at.y, .7, 'down');
      if (m.pose === 'down') await sleep(900);
      if (m.pose === 'down' && this.list.indexOf(m) >= 0) m.sleep();
      return this.tick(m, 20000);
    }
    const r = Math.random();
    if (r < .3){ const p = this.free(); await m.moveTo(p.x, p.y, .6 + Math.random() * .4, Math.random() < .6 ? 'sit' : 'stand'); }
    else if (r < .45){ if (m.pose !== 'sit') m.setPose('sit', true); else m.tilt(); }
    else if (r < .55){ if (m.pose === 'sit') m.setPose('down', true); }
    else if (r < .6 && cat){ await m.moveTo(RUG.x + Room.len(14) * (Math.random() < .5 ? -1 : 1), RUG.y + Room.len(2), .7, 'side'); }
    else {
      const gs = ['look', 'ear', 'yawn', 'scratch', 'tailup', 'sniff', 'stretch', 'groom', 'sway'].filter(g => m.canGesture(g));
      if (gs.length) await m.gesture(pick(gs));
    }
    this.tick(m);
  },
  /* パズル・ラン・ぼうけんの ページを とじた・子が 入れかわった：つぎの うごきを まちなおす */
  stopAll(){ this.list.forEach(m => { clearTimeout(m.idleT); m.tok++; m.gtok++; m.gest = null; }); },
};
/* おせわする 子を かえる（ほかの 子を タップ）。Pet（#pet）と タップした 子の 中身・場所・体勢を 入れかえる＝
   見た目は その場の まま、えらんだ 子が ぴょんと へんじ、カメラが その子へ。おせわ・なでている とちゅう・はじめての 画面では かえない */
Kids.pick = function(no){
  if (!S || no === this.sel || Pet.busy || dragging || Onboard.busy || !(no === 1 || kidView(S, no))) return false;
  const m = Mates.list.find(x => x.no === no);
  if (!m) return false;
  clearTimeout(idleT); clearTimeout(m.idleT);
  Pet.stopGesture(); Pet.lean(null); Pet.rub = null; m.stopGesture();
  Pet.tok++; Pet.el.style.transition = ''; m.tok++; m.el.style.transition = '';
  const was = { x:Pet.x, y:Pet.y, pose:Pet.pose === 'walk' ? 'stand' : Pet.pose === 'bwalk' ? 'bsit' : Pet.pose, dir:Pet.dir, sleeping:Pet.sleeping, ateAt:Pet.ateAt, playedAt:Pet.playedAt };
  if (Pet.sleeping){ Pet.sleeping = false; clearInterval(Pet.zz); }
  const mx = m.x, my = m.y, mAte = m.ateAt, mPlayed = m.playedAt;
  if (m.sleeping){ m.sleeping = false; clearInterval(m.zz); }
  m.no = this.sel; this.sel = no;
  /* タップした 子（Pet）：その子の いた ところで すわって へんじ */
  Pet.x = mx; Pet.y = my; Pet.ateAt = mAte; Pet.playedAt = mPlayed; Pet.expr = null;
  Pet.mount(); Pet.setPose('sit'); Pet.apply(360);
  /* 前の 子：Pet の いた ところで その 体勢の まま */
  m.x = was.x; m.y = was.y; m.ateAt = was.ateAt; m.playedAt = was.playedAt; m.expr = null; m.dir = was.dir;
  m.mount(); m.setPose(was.pose); m.applyView(); m.apply();
  if (was.sleeping) m.sleep();
  Mates.label(m);
  Pet.wakeUntil = now() + 25000;
  renderHeader(); setPlayIcon(); renderStats(); renderReqBadge();
  Game.drawn = Game.keys();
  const cat = me().pet.species === 'cat';
  Pet.jump(); Pet.flash('happy', 1200); Pet.wag(1400); Pet.say(pick(cat ? ['にゃ？','なあに？'] : ['ワン！','なあに？']), 1400);
  Mates.tick(m);
  idleTick(4000);
  return true;
};
/* ----- idle life ----- */
let idleT = null, lastChat = 0, dragging = false, idleLast = [];
function idleTick(delay){
  clearTimeout(idleT);
  idleT = setTimeout(idleStep, delay != null ? delay : 3200 + Math.random() * 5200);
}
/* ひまな ときの 行動（docs/MOTION_DESIGN.md 4-6・12章。2026-11-26 だんかい 1、2026-11-27 だんかい 2）：重みの 表。w(c) が 0 なら えらばない、さっきの 2つも えらばない。
   g は しぐさ（Pet.canGesture で できる ときだけ）。c：tod（morning・day・evening・night）・full・mood・ate／played（たべた・あそんだ あと 1分）・chat（ひとことを いえる）・
   pose（いまの 体勢）・cat。見た目だけ（Math.random で よい。ルール・セーブに さわらない）。
   うごく 多さは「おちつき」（2026-11-26 オーナー）：あるく（行き先も）・しぐさ は それぞれ 3回に 1回 くらい。体勢が かわるのは 15〜20秒に 1回 くらい。
   行き先：ベッドで ふせる、ごはん皿の 前で すわる、まどの 下で たつ、ラグの まんなかで ごろん（ねこは 多め）、ゆかの においを かぐ */
const SIT_POSES = ['sit','stand'];
function bowlSide(b = BOWL){ return b.x <= 50 ? 1 : -1; }
const IDLE = [
  { id:'walk',  w:() => 20, run:() => { const p = Room.rand(Math.random(), Math.random()); return Pet.moveTo(p.x, p.y, .7 + Math.random() * .4, Math.random() < .5 ? 'sit' : 'stand'); } },
  { id:'sit',   w:c => c.pose === 'stand' ? 24 : c.pose === 'sit' ? 0 : POSE[c.pose] && POSE[c.pose].back ? 14 : 30, run:() => Pet.setPose('sit', true) },
  { id:'tilt',  w:c => ['sit','stand','down','bsit','bup'].indexOf(c.pose) >= 0 ? 8 : 0, run:() => Pet.tilt() },
  { id:'hop',   w:c => c.mood > 60 && SIT_POSES.indexOf(c.pose) >= 0 ? 6 : 0, run:() => { Pet.jump(); Pet.flash('happy', 1000); Pet.wag(1200); } },
  { id:'chat',  w:c => c.chat ? 14 : 0, run:() => { lastChat = now(); Pet.say(ambientLine()); } },
  /* おなかが すいたら ごはん皿の 前へ 行って すわって まわりを 見る */
  /* お皿の よこ（おへやの まんなかの がわ＝まわした 向きで 左右が かわる。bowlSide）。多頭飼いでは その子の 皿（Bowls） */
  { id:'bowl',  w:c => { const b = Bowls.pt(Kids.sel); return c.full < 25 && Room.old(Math.hypot(Pet.x - b.x - bowlSide(b) * Room.len(12), Pet.y - b.y + Room.len(2))) > 6 ? 14 : 0; },
    run:async () => { const b = Bowls.pt(Kids.sel); await Pet.moveTo(b.x + bowlSide(b) * Room.len(12), b.y - Room.len(2), .8, 'sit'); if (!Pet.busy) await Pet.gesture('look'); } },
  /* ベッドで ふせる（夕方・夜・おなか いっぱいは 多め） */
  { id:'bed',   w:c => c.pose === 'down' ? 0 : (c.tod === 'evening' || c.tod === 'night' || c.full > 85) ? 8 : 4,
    run:() => Pet.moveTo(BED.x, BED.y - Room.len(.5), .8, 'down') },
  /* その場で ふせる・おねだり（すわっている とき） */
  { id:'lie',   w:c => c.pose === 'sit' ? 3 : 0, run:() => Pet.setPose('down', true) },
  { id:'beg',   w:c => c.pose === 'sit' ? 3 : 0, run:() => Pet.poseFor('beg', 2400) },
  /* まどの 下で 外を 見る（だんかい 4）：うしろを むいて すわり、見あげて 耳ぴく・きょろきょろ。ときどき ふりかえって「なあに？」 */
  { id:'win',   w:c => !Room.winSeen() ? 0 : c.tod === 'night' ? 2 : 5, run:async () => {
      const at = p => !Pet.busy && !Pet.sleeping && Pet.pose === p;
      await Pet.moveTo(WIN.x, WIN.y, .8, 'bsit');
      if (!at('bsit')) return; await sleep(600);
      if (!at('bsit')) return; Pet.setPose('bup');
      await sleep(500); if (!at('bup')) return; await Pet.gesture('ear');
      await sleep(400); if (!at('bup')) return; await Pet.gesture('look');
      if (at('bup') && Math.random() < .5) await lookBack('なあに？');
    } },
  /* ラグの まんなかで ごろん（おなかを 見せる） */
  { id:'rug',   w:c => c.pose === 'side' ? 0 : c.cat ? 5 : 2, run:() => Pet.moveTo(RUG.x, RUG.y + Room.len(2), .8, 'side') },
  /* ゆかの においを かぐ（よこむきで 鼻を 床へ） */
  { id:'sniffwalk', w:() => 5, run:async () => { const p = Room.rand(Math.random(), Math.random(), 1.2); await Pet.moveTo(p.x, p.y, .7, 'stand'); if (!Pet.busy) await Pet.gesture('sniff'); } },
  { g:'sniff',   w:() => 8 },
  { g:'stretch', w:() => 5 },
  { g:'ear',     w:() => 8 },
  { g:'look',    w:() => 7 },
  { g:'yawn',    w:c => c.tod === 'morning' || c.tod === 'night' ? 10 : 3 },
  { g:'scratch', w:() => 5 },
  { g:'shake',   w:() => 4 },
  { g:'groom',   w:() => 9 },
  { g:'sway',    w:() => 7 },
  { g:'tailup',  w:c => c.mood > 50 ? 4 : 2 },
  { g:'pant',    w:c => c.played ? 30 : 0 },
  { g:'lick',    w:c => c.ate ? 30 : 0 },
  /* 季節（だんかい 3。もようがえの 季節の かざりつけが「あり」の とき）：雪・花びらの 日は 上を 見あげて ぴょん（つかまえる）、
     つゆの 雨の 日は まどの 下で ふせて 外を 気に する */
  /* だんかい 4：雪・花びら・おちば（もみじがり）は まどの 下へ 行って うしろを むいて 見あげて ぴょん、雨は うしろを むいて ふせて ながめる（雪・雨は まどの 中に ふる） */
  { id:'catch', w:c => (c.weather === 'snow' || c.weather === 'petals' || c.weather === 'leaves') && !calmMotion() && Room.winSeen() ? 8 : 0,
    run:async () => {
      const at = p => !Pet.busy && !Pet.sleeping && Pet.pose === p;
      await Pet.moveTo(WIN.x, WIN.y, .9, 'bsit');
      if (!at('bsit')) return; await sleep(400);
      if (!at('bsit')) return; Pet.setPose('bup'); await sleep(900);
      if (!at('bup')) return;
      Pet.jump(); Pet.wag(1600);
      if (now() - lastChat > 30000){ lastChat = now(); const w = weatherOf(); Pet.say(w === 'petals' ? 'はなびらだ！' : w === 'leaves' ? 'はっぱだ！' : 'ゆきだ！', 1600); }
      await sleep(700); if (at('bup')) Pet.jump();
    } },
  { id:'rainwin', w:c => c.weather === 'rain' && c.pose !== 'bdown' && Room.winSeen() ? 7 : 0,
    run:async () => {
      const at = () => !Pet.busy && !Pet.sleeping && Pet.pose === 'bdown';
      await Pet.moveTo(WIN.x + Room.len(2), WIN.y + Room.len(1), .8, 'bdown');
      if (at()) await Pet.gesture('ear');
      if (at()) await Pet.gesture('look');
      if (at() && now() - lastChat > 30000){ lastChat = now(); Pet.say('あめ、やまないね', 1800); }
    } },
];
/* あるいて どこかへ 行く 行動。うごきを へらす 設定では 重みを 1/4 に（しぐさが とまる ぶん あるくのが 目立ち、
   transition も ほぼ 0秒なので ぱっと うつる。診断 C5-2） */
const IDLE_WALKS = ['walk','bowl','bed','win','rug','sniffwalk','rainwin'];
function idlePick(){
  const t = now();
  const c = { tod:stage.dataset.tod, full:me().stats.full, mood:me().stats.mood, chat:t - lastChat > 30000, ate:t - Pet.ateAt < 60000, played:t - Pet.playedAt < 60000,
              pose:Pet.pose, cat:me().pet.species === 'cat', weather:S.room && S.room.season ? weatherOf() : null };
  const list = IDLE.filter(a => idleLast.indexOf(a.g || a.id) < 0 && (!a.g || Pet.canGesture(a.g)));
  const calm = calmMotion();
  const ws = list.map(a => Math.max(0, a.w(c) || 0) * (calm && IDLE_WALKS.indexOf(a.id) >= 0 ? .25 : 1));
  let r = Math.random() * ws.reduce((x, y) => x + y, 0);
  for (let i = 0; i < list.length; i++){ if (ws[i] > 0 && (r -= ws[i]) < 0) return list[i]; }
  return null;
}
async function idleStep(){
  if (!S || Pet.busy || dragging || document.hidden || Pet.rub) return idleTick();
  /* パズル・ラン・ぼうけんの ページの うしろでは なにも しない（見えない。電池の ため。ぼうけんは 2026-12-01 診断 P-4） */
  if (PuzzleUI.page || /\b(run|pome)-open\b/.test(document.documentElement.className)) return idleTick();
  const night = stage.dataset.tod === 'night';
  if (Pet.sleeping){
    if (!night && Math.random() < .35){ Pet.wake(); Pet.say(pick(['ふぁ〜あ','よくねた〜'])); }
    else if (Math.random() < .3) Pet.gesture(me().pet.species === 'cat' && Math.random() < .5 ? 'sway' : 'ear');   /* ねたまま 耳ぴく・しっぽ ゆらり */
    return idleTick();
  }
  if (now() > Pet.wakeUntil && (night ? Math.random() < .55 : Math.random() < .05)){
    /* ベッドへ 行って ふせて から ねる（あごを 前あしに のせる） */
    await Pet.moveTo(BED.x, BED.y - Room.len(.5), .8, 'down');
    if (!Pet.busy && Pet.pose === 'down') await sleep(900);
    if (!Pet.busy && Pet.pose === 'down') Pet.sleep();
    return idleTick(night ? 20000 : 14000 + Math.random() * 10000);
  }
  const a = idlePick();
  if (a){
    idleLast = [a.g || a.id].concat(idleLast).slice(0, 2);
    await (a.g ? Pet.gesture(a.g) : a.run());
  }
  idleTick();
}
function ambientLine(){
  const s = me().stats, cat = me().pet.species === 'cat', t = stage.dataset.tod;
  if (s.full < 25) return pick(['おなかすいたな…','ごはん、まだかな','ぐぅ〜']);
  if (s.mood < 30) return pick(['かまってほしいな','なでてほしいな…','あそぼ？']);
  const h = Features.hint(); if (h) return h;
  if (t === 'morning') return pick(['おはよう！','いい朝だね', cat ? 'にゃ〜ん' : 'わん！']);
  if (t === 'night') return pick(['ねむねむ…','そろそろ寝よっか','おやすみの時間？']);
  if (t === 'evening') return pick(['ゆうやけ、きれいだね','おかえり！','おつかれさま']);
  return pick(cat ? ['にゃ〜','ゴロゴロ…','ひなたぼっこしたいな','♪'] : ['わん！','しっぽぶんぶん','おさんぽ行きたいな','♪']);
}

/* ----- stats ui ----- */
function renderStats(){
  if (!S) return;
  const s = me().stats;
  const full = Math.round(s.full), mood = Math.round(s.mood);
  $('#bFull').style.width = full + '%';
  $('#bMood').style.width = mood + '%';
  $('#sFull').textContent = full >= 80 ? 'まんぷく' : full >= 45 ? 'ちょうどいい' : full >= 20 ? 'こばら' : 'ぺこぺこ';
  $('#sMood').textContent = mood >= 80 ? 'るんるん' : mood >= 50 ? 'ごきげん' : mood >= 25 ? 'まあまあ' : 'さみしい';
  $('#mFull').classList.toggle('low', full < 20);
  $('#mMood').classList.toggle('low', mood < 25);
  const L = levelInfo(s.love);
  $('#lvNum').textContent = 'Lv' + L.lv;
  $('#bLove').style.width = Math.round(L.into / L.need * 100) + '%';
  $('#sLove').textContent = L.max ? 'なかよしMAX' : 'つぎのLvまで あと' + Math.ceil(L.need - L.into);
  Room.setN(roomOf(S));   /* なかよしLv が 上がって・子が ふえて おへやが ひろがる とき（かわらなければ なにも しない）。ひろさは おうちの Lv と 子の 数（多頭飼い） */
  if (!Pet.busy) Pet.setExpr(Pet.expr);
}
/* 写真立ての 写真：えらんで いる 子の 写真（なければ 写真の ある いちばん はじめの 子。1ぴきだけなら その子の 写真。多頭飼い） */
function framePhoto(){ return S ? [me()].concat(petsOf(S)).map(v => v.pet.photo).find(Boolean) || null : null; }
function renderHeader(){
  const d = me();
  $('#petName').textContent = d.pet.name;
  $('#petBreed').textContent = breedLabel(d.pet);
  /* むかえた日だけ、右上の ボタンに 名前を出す（はじめての 子を むかえた日。2ひきめ・3びきめの 日は 出さない＝もう なれて いる） */
  $('.top').classList.toggle('newday', !!S.created && dayKey(S.created) === dayKey());
  const f = $('#frame'), ph = framePhoto();
  if (ph){ $('#frameImg').src = ph; f.hidden = false; } else f.hidden = true;
}
function lockDock(on){ document.querySelectorAll('.act').forEach(b => b.setAttribute('aria-disabled', on ? 'true' : 'false')); }

/* ----- care actions -----
   Each action asks the rules (Act.run) as soon as it starts: here on this device, or on the LINE server.
   The pet's movements play meanwhile; what happened (level up, requests, …) is shown when the movement ends. */
function commit(){ Persist.schedule(); renderStats(); }
const Act = {
  remote:null,   /* js_line.js: (type, params) => Promise<result>, while this child lives on the LINE server */
  gate:null,     /* js_line.js: settles once it is known whether the LINE server is used */
  lock:null,     /* js_line.js: () => a reason, while this child can only change through the server and it is not reached */
  onWait:null,   /* js_line.js: shows that reason */
  budget:{ left:STROKE_MAX, t:now() },   /* なでなで on this device (the LINE server keeps its own) */
  kb:{},                                 /* 2ひきめ・3びきめの なでなでの たまり（その子の 番号ごと。多頭飼い） */
  budgetOf(who){ return who > 1 ? (this.kb[who] || (this.kb[who] = { left:STROKE_MAX, t:now() })) : this.budget; },
  opening:null,
  blocked(){ return this.lock ? this.lock() : null; },
  /* true (and a notice) when nothing can change right now */
  waiting(quiet){
    const why = this.blocked();
    if (!why) return false;
    if (this.onWait) this.onWait(why, quiet);
    return true;
  },
  /* おせわは えらんで いる 子（多頭飼い：2ひきめ・3びきめは who を つける。1ぴきめは つけない＝前と 同じ）。むかえる（kid）・ひらく（open）は おうち ぜんたい */
  run(type, p, ctx){
    if (Kids.sel > 1 && type !== 'open' && type !== 'kid' && !(p && p.who != null)) p = Object.assign({}, p, { who:Kids.sel });
    if (this.remote) return this.remote(type, p || {});
    return Promise.resolve(Rules.act(S, type, p, Object.assign({ budget:this.budgetOf(p && p.who) }, ctx)));
  },
  /* opening or coming back: milestones, the season's event, a souvenir, the streak notices */
  open(away){
    if (this.opening) return this.opening;
    const job = (async () => {
      await null;                       /* js_line.js comes later in the same script and may set the gate */
      if (this.gate) await this.gate;
      if (!S || this.blocked()) return;
      const r = await this.run('open', {}, { away });
      if (!r || !r.ok) return;
      playEvents(r.ev);
      commit();
    })();
    this.opening = job.finally(() => { this.opening = null; });
    return this.opening;
  },
};
/* the pet says why an action could not happen */
function careRefused(r){
  const cat = S && me().pet.species === 'cat';
  switch (r && r.why){
    case 'offline': Act.waiting(); break;
    case 'limit': toast('おやつは 少し 時間を あけてね'); break;
    case 'full': Pet.wake(); Pet.tilt(); Pet.say(cat ? 'おなかいっぱいにゃ…' : 'おなかいっぱい！'); break;
    case 'hungry': Pet.wake(); Pet.flash('sad', 2000); Pet.say('おなかがすいて できないよ…'); break;
    case 'locked': toast('まだ えらべないよ'); break;
    /* LINE版：前の おせわから 2.5秒 たたないうちに サーバーへ 届いた（動きだけ出て なにも ふえない。診断 3-9） */
    case 'busy': toast('いまのは かぞえられなかったよ。\nすこし まってね'); break;
  }
}
/* what the rules said happened, as popups and words (the same order and timing as always) */
function playEvents(ev){
  /* 2ひきめ・3びきめを むかえられるように なった（kidOpen）は 1つの ポップアップに まとめる（アップデートの あとに はじめて ひらいた 子は 2つ いっしょ） */
  const ko = (ev || []).filter(e => e.k === 'kidOpen');
  for (const e of ev || []){
    switch (e.k){
      case 'lv': setTimeout(() => celebrate(e.lv, e.before, e.who), 900); break;
      case 'kidOpen': if (e === ko[ko.length - 1]) setTimeout(() => kidOpenModal(ko.map(x => x.n)), 1000); break;
      case 'req':
        toast('おねがいを かなえた！ ♥+4');
        setTimeout(() => { if (!Pet.sleeping){ Pet.say('ありがとう！ うれしい！'); Pet.wag(1500); } hearts(3); }, 300);
        break;
      case 'all': allDoneModal(e); break;
      case 'rescue':
        if (e.bridged) rescueModal();
        else {
          toast('おたすけのおねがいを かなえた！ ♥+5');
          setTimeout(() => { if (!Pet.sleeping) Pet.say('あとは きょうのおねがいを ぜんぶ かなえよう！', 2600); }, 300);
        }
        break;
      case 'days': toast(`${petOf(e.who).pet.name}が うちにきて ${e.n}日！`); break;
      case 'anniv': annivModal(e); break;
      case 'event': eventModal(e); break;
      case 'souv': souvenirModal(e); break;
      case 'broke': brokeModal(e); break;
      case 'pinch': pinchModal(e); break;
    }
  }
  renderReqBadge();
}
function begin(){
  if (!S || Pet.busy) return false;
  decay();
  Pet.busy = true; lockDock(true); clearTimeout(idleT);
  Pet.stopGesture(); Pet.lean(null); Pet.rub = null;   /* しぐさは すぐ やめる（おせわの 長さは かえない） */
  if (Pet.wake()) Pet.say('ふぁ…？', 1200);
  else if (Pet.pose !== 'sit') Pet.setPose('sit', true);   /* おせわの 前に すわる（またない。2026-11-27 だんかい 2） */
  return true;
}
function finish(){
  Pet.busy = false; lockDock(false);
  commit();
  idleTick(4000);
}

async function feed(){
  if (Pet.busy || !S || Act.waiting()) return;
  decay();
  if (me().stats.full >= 92){
    Pet.wake(); Pet.tilt();
    Pet.say(me().pet.species === 'cat' ? 'もう入らないにゃ…' : 'おなかいっぱい！');
    return;
  }
  begin();
  const job = Act.run('feed');
  const bowl = Bowls.el(Kids.sel), at = Bowls.pt(Kids.sel);   /* その子の 皿（多頭飼い。1ぴきなら #bowl・BOWL＝前と 同じ） */
  bowl.classList.add('filled');
  await sleep(300);
  Pet.say(me().pet.species === 'cat' ? 'ごはんだ！' : 'ごはん！ごはん！', 1400);
  Pet.wag(4000);
  /* お皿の 前で おねだり（前あしを ふって まつ）してから すわって たべる（だんかい 3。おねだりは 1.2秒＝オーナー「もう少し 長く」。
     たべる 長さ・かけらの 数は 前と 同じ） */
  await Pet.moveTo(at.x, at.y - Room.len(2), 1.3, 'beg');
  await sleep(1200);
  Pet.setPose('sit', true);
  Pet.setExpr('eat');
  const crumbs = setInterval(() => { const m = Pet.mouthPoint(); fx('crumb', m.x + (Math.random() * 30 - 15), m.y + 26, '', { '--dx': (Math.random() * 30 - 15).toFixed(0) + 'px' }); }, 260);
  await sleep(2700);
  clearInterval(crumbs);
  bowl.classList.remove('filled');
  const r = await job;
  if (!r.ok){ Pet.setExpr(null); careRefused(r); finish(); return; }
  playEvents(r.ev);
  Pet.ateAt = now();   /* このあと しばらく ひまな ときに ぺろり */
  Pet.setExpr('happy'); Pet.say('ごちそうさま！'); hearts(3);
  await sleep(1500);
  Pet.setExpr(null);
  finish();
}

async function giveTreat(t){
  closeSheet();
  if (Pet.busy || !S || Act.waiting()) return;
  const why = onPet(v => Rules.treatCheck(v, t.id));
  if (why){ careRefused({ why }); return; }
  begin();
  const job = Act.run('treat', { id:t.id });
  await Pet.moveTo(OUTFIT_SPOT.x, OUTFIT_SPOT.y, 1.2);
  const h = Pet.headPoint();
  const pop = document.createElement('div');
  pop.className = 'treatpop';
  pop.innerHTML = `<svg viewBox="0 0 48 48">${treatIcon(t)}</svg>`;
  pop.style.left = h.x + 'px'; pop.style.top = (h.y - Room.cw * .95) + 'px';
  world.appendChild(pop);
  /* おやつを 見あげて おねだり → さいごに ぴょんと とる（だんかい 3。前は 2回 はねた。長さは 同じ） */
  Pet.setExpr('happy'); Pet.wag(4000);
  Pet.setPose('beg', true);
  await sleep(1150);
  Pet.setPose('sit', true); Pet.jump();
  await sleep(600);
  const m = Pet.mouthPoint();
  pop.style.top = m.y + 'px'; pop.style.left = m.x + 'px';
  await sleep(450);
  pop.style.opacity = '0';
  setTimeout(() => pop.remove(), 350);
  Pet.setExpr('eat');
  await sleep(1300);
  const r = await job;
  if (!r.ok){ Pet.setExpr(null); careRefused(r); finish(); return; }
  playEvents(r.ev);
  Pet.ateAt = now();
  Pet.setExpr('happy'); Pet.say(t.line); hearts(4);
  await sleep(1600);
  Pet.setExpr(null);
  finish();
}

const SOCCER = '<svg viewBox="0 0 40 40"><defs><clipPath id="sbToy"><circle cx="20" cy="20" r="17"/></clipPath></defs><circle cx="20" cy="20" r="17" fill="#FFFFFF"/><g clip-path="url(#sbToy)"><polygon points="27.9,9.2 26.2,4.0 30.6,0.8 35.0,4.0 33.3,9.2" fill="#2E2A33"/><polygon points="32.7,24.1 37.1,21.0 41.5,24.1 39.8,29.3 34.4,29.3" fill="#2E2A33"/><polygon points="20.0,33.4 24.4,36.6 22.7,41.7 17.3,41.7 15.6,36.6" fill="#2E2A33"/><polygon points="7.3,24.1 5.6,29.3 0.2,29.3 -1.5,24.1 2.9,21.0" fill="#2E2A33"/><polygon points="12.1,9.2 6.7,9.2 5.0,4.0 9.4,0.8 13.8,4.0" fill="#2E2A33"/></g><polygon points="20.0,14.0 25.7,18.1 23.5,24.9 16.5,24.9 14.3,18.1" fill="#2E2A33"/><path d="M20.0 14.0L20.0 9.0M25.7 18.1L30.5 16.6M23.5 24.9L26.5 28.9M16.5 24.9L13.5 28.9M14.3 18.1L9.5 16.6" stroke="#2E2A33" stroke-width="1.4" stroke-linecap="round"/><circle cx="20" cy="20" r="17" fill="none" stroke="#3A3147" stroke-width="2.2"/></svg>';
const YARN = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#F497B0" stroke="#B5577A" stroke-width="2.4"/><path d="M8 14c8 6 18 8 26 4M6 22c9 6 19 7 28 2M12 31c6-10 14-18 22-20" fill="none" stroke="#B5577A" stroke-width="1.8" stroke-linecap="round"/><path d="M34 26c4 2 5 6 2 9" fill="none" stroke="#F497B0" stroke-width="2.4" stroke-linecap="round"/></svg>';
const TOY = { dog:SOCCER, cat:YARN };
const YARN_ICON = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="25" r="14" fill="#F497B0" stroke="currentColor" stroke-width="2.2"/><path d="M13 20c7 5 15 6 22 3M11.5 27c8 5 17 6 25 1.5M17 36c5-9 12-15 19-17" fill="none" stroke="#B5577A" stroke-width="1.8" stroke-linecap="round"/><path d="M37 31c3 2 4 5 2 8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
let SOCCER_ICON = null;
function setPlayIcon(){
  const svg = document.querySelector('#actPlay svg');
  if (!svg || !S) return;
  if (!SOCCER_ICON) SOCCER_ICON = svg.outerHTML;
  const want = me().pet.species === 'cat' ? YARN_ICON : SOCCER_ICON;
  if (svg.outerHTML !== want) svg.outerHTML = want;
}
/* あそぶ：ボール（猫は 毛糸玉）か パズル「おやつならべ」を えらぶ（2026-11-15 オーナー決定）。パズルの あそびかたは ここと、パズルの 画面の「？」に */
function openPlay(){
  if (Pet.busy || !S) return;
  const cat = me().pet.species === 'cat', left = Rules.puzzleLeft(S), best = S.puzzle && S.puzzle.best;
  const toy = document.querySelector('#actPlay svg');
  const html = `<div class="tiles playpick">
      <button class="tile" type="button" data-play="ball">${toy ? toy.outerHTML : ''}<span class="tname">${cat ? '毛糸玉' : 'ボール'}</span><span class="gain"><b>♥+3</b> ごきげん+12</span></button>
      <button class="tile" type="button" data-play="puzzle"><svg viewBox="0 0 24 24" aria-hidden="true">${MINI.puzzle}</svg><span class="tname">パズル<small>おやつならべ</small></span><span class="gain">${left ? `ほうび あと${left}回` : 'ほうびは<br>また あした'}</span></button>
    </div>
    <p class="note">パズルは、となりの おやつと 入れかえて 3つ そろえる あそび。${PUZZLE.moves}手で ${PUZZLE.goal}こ けしたら クリア！${best ? `<br>いままでの さいこうは ${Math.floor(best)}点` : ''}</p>`;
  openSheet('なにで あそぶ？', html, sh => {
    sh.querySelector('[data-play="ball"]').addEventListener('click', () => { closeSheet(); play(); });
    sh.querySelector('[data-play="puzzle"]').addEventListener('click', () => PuzzleUI.open());
  });
}
/* ----- ボール（あそぶ）-----
   道すじ（けった むき・はねかえり・とまる ところ・うちのこが 立つ ところ）は src/js_ball.js の BallPath が ゆかの マスで きめる（2027-01-01 オーナーの 声：
   お椀に かさなる・クッションに うもれる・むいて いる ほうと ちがう ほうへ とぶ）。ここは おへやに ある もの・見て いる むきを わたして、2D の 絵を ころがす。
   3D の おへやは js_room3d.js が eye・mates・at・pet・roll を 包んで、同じ 道すじを 3D の 玉に つかう */
const Ball = {
  MS:800,   /* ころがる 長さ */
  /* よける ものの 形（マス。BallPath の things の r・h・hr・y0・body・bed。3D の 形〈src/room3d/room.js・oki.js・decor.js〉と 2D の 絵の 大きさに 合わせた 数） */
  SHAPE:{
    bed:[{ r:.87, h:.45, bed:true }],
    bowl:[{ r:.39, h:.3, body:.42 }],
    plant:[{ r:.23, h:1.5, hr:.42, body:.3 }],
    lamp:[{ r:.22, h:.1, body:.26 }, { r:0, h:1.65, hr:.25, y0:1.2 }],   /* 足もとと、かさ（かくす だけ） */
    deco:[{ r:.5, h:1.5, body:.5 }],                                       /* 季節の 置きもの */
    mate:[{ r:.45, h:1.6 }],                                               /* ほかの うちのこ（うちのこが 来ると よける） */
    /* おきもの（w＝2D の 絵の はば〈--cw の 倍〉・tall＝絵の たて÷よこ）。かくす 大きさは 2D の 絵で：画面の --cw は、ゆかの よこ 1.41マス・たての 高さ 1.63マス（よはくの ぶん 少し 小さく） */
    oki:(o, tall) => [{ r:Math.max(o.d / 2, o.w * .6), hr:o.w * .68, h:o.w * tall * 1.5, body:o.d / 2 * .85 }],
  },
  /* いま おへやに ある もの */
  things(){
    const T = [], F = Room.furn(), put = (list, p) => list.forEach(o => T.push(Object.assign({ u:p[0], v:p[1] }, o)));
    ['bed', 'plant', 'lamp'].forEach(k => put(this.SHAPE[k], F[k]));
    const bowls = Bowls.cells(); Object.keys(bowls).forEach(no => put(this.SHAPE.bowl, bowls[no]));
    for (const x of S ? Rules.okis(S) : []){ const vb = OKI_ART[x.id][0].split(' '); put(this.SHAPE.oki(OKI_BY_ID[x.id], vb[3] / vb[2]), x.at); }
    if ($('#evDeco').firstElementChild) put(this.SHAPE.deco, Room.decoSpot(Room.where()));
    this.mates().forEach(c => put(this.SHAPE.mate, [c.u, c.v]));
    return T;
  },
  mates(){ return Mates.cells(); },   /* ほかの 子の いる マス */
  /* 見て いる 人の ほう（ゆかの 上の むき）と 見おろす 角の tan。ななめの おへやは 手前の かどから 30°（よこ 2 に たて 1） */
  eye(){ const d = Room.dir(Math.SQRT1_2, Math.SQRT1_2); return { u:d[0], v:d[1], t:Math.tan(Math.PI / 6) }; },
  /* うちのこが いま いる マス。ひまな ときの さんぽの とちゅうなら その場で とまる（ボールは うちのこの すぐ 近くに 出すので） */
  at(){ const D = Room.n * Room.cw, x = Pet.el.offsetLeft / D * 100, y = Pet.el.offsetTop / D * 100; return Math.hypot(x - Pet.x, y - Pet.y) > .6 ? Room.cell(x, y) : null; },
  pet(){
    const c = this.at();
    if (!c) return Room.cell(Pet.x, Pet.y);
    const p = Room.pt(c.u, c.v);
    Pet.tok++; Pet.el.style.transition = ''; Pet.x = p.x; Pet.y = p.y; Pet.apply(200);
    return c;
  },
  drop(pet, a, b){ return BallPath.drop(Room.n, this.things(), this.eye(), pet, a, b); },
  kick(pet, ball, a, b){ return BallPath.kick(Room.n, this.things(), this.eye(), pet, ball, a, b); },
  put(el, u, v){ const p = Room.pt(u, v); el.style.left = p.x.toFixed(3) + '%'; el.style.top = p.y.toFixed(3) + '%'; el.style.zIndex = String(Room.zi(p.y) + 2); return p; },
  /* 道すじ at（マスの 点）に そって ころがす。さきに とまる ところへ 置いて、うごきは 上から かさねる（とちゅうで 切れても とまる ところに ある）。
     点の あいだは きょりの わりあい、ぜんたいは だんだん ゆっくり。うごきを へらす 設定では すぐ */
  roll(el, at){
    const D = [0]; for (let i = 1; i < at.length; i++) D.push(D[i - 1] + Math.hypot(at[i][0] - at[i - 1][0], at[i][1] - at[i - 1][1]));
    const all = D[D.length - 1], end = at[at.length - 1];
    this.put(el, end[0], end[1]);
    if (!(all > 0) || calmMotion() || !el.animate) return;
    el.animate(at.map((c, i) => { const p = Room.pt(c[0], c[1]); return { left:p.x.toFixed(3) + '%', top:p.y.toFixed(3) + '%', zIndex:Room.zi(p.y) + 2, offset:D[i] / all }; }),
      { duration:this.MS, easing:'cubic-bezier(.3,.7,.4,1)' });
  },
};
async function play(){
  if (Pet.busy || !S || Act.waiting()) return;
  decay();
  if (me().stats.full < 12){ Pet.wake(); Pet.flash('sad', 2200); Pet.say('おなかがすいて動けない…'); return; }
  begin();
  const job = Act.run('play');
  /* 乱数は 1かい けるごとに 2つ（むき・強さ）。はじめの ボールは うちのこの 近く（1つめの 乱数で 左右も）。数と 順は 前と 同じ */
  let a = Math.random(), b = Math.random(), from = Ball.pet(), ball = Ball.drop(from, a, b);
  const toy = document.createElement('div');
  toy.className = 'toy';
  toy.innerHTML = TOY[me().pet.species] || TOY.dog;
  Ball.put(toy, ball.u, ball.v);
  world.appendChild(toy);
  const faceBall = turn => Pet.face(Room.pt(ball.u, ball.v).x < Pet.x, turn);
  Pet.setExpr('happy'); Pet.wag(9000);
  /* はじめに「あそぼ！」の ポーズ（前足を のばして おしりを 上げる。ボールの ほうを むく）。けった ボールを おいかけて、着いたら よこむきの まま
     前足で とびつく（前は 着く たびに 正面で すわって はねた）。さいごに すわる（だんかい 3。0.6秒 ながく なる） */
  faceBall(false); Pet.setPose('bow', true);
  Pet.say('あそぼ！', 1100);
  await sleep(600);
  for (let i = 0; i < 3; i++){
    if (i){ a = Math.random(); b = Math.random(); }
    const k = Ball.kick(from, ball, a, b);
    await sleep(30);
    Ball.roll(toy, k.at);
    await sleep(220);
    const p = Room.pt(k.stand.u, k.stand.v);
    from = k.stand; ball = k.to;
    await Pet.moveTo(p.x, p.y, 2.2, 'stand');
    faceBall(true);
    Pet.cls('g-pounce', 420);
    hearts(1);
    await sleep(420);
  }
  Pet.setPose('sit', true);
  toy.style.transition = 'opacity .3s'; toy.style.opacity = '0';
  setTimeout(() => toy.remove(), 350);
  const r = await job;
  if (!r.ok){ Pet.setExpr(null); careRefused(r); finish(); return; }
  playEvents(r.ev);
  Pet.playedAt = now();   /* このあと しばらく ひまな ときに はぁはぁ（いぬ） */
  Pet.say(pick(me().pet.species === 'cat' ? ['たのしかった！','もっかい！','ふんふん♪'] : ['たのしかった！','もっとあそぼ！','わんわん♪']));
  await sleep(1400);
  Pet.setExpr(null);
  finish();
}

/* ----- stroking & tapping ----- */
let drag = null, strokeT = null, strokeN = 0, strokeWho = 1;   /* strokeWho：なでて いる 子（手が とまる 前に ほかの 子を えらんでも その子に 数える） */
function onStroke(e){
  if (!S) return;
  const p = stageXY(e.clientX, e.clientY);
  heartAt(p.x, p.y - 10);
  $('#hint').hidden = true;
  if (Act.waiting(true)) return;   /* hearts only: nothing changes until the LINE server is reached */
  if (Act.remote){
    /* the gauge moves now; the server counts the strokes when the hand stops */
    decay();
    if (!strokeN) strokeWho = Kids.sel;
    const v = petOf(strokeWho);
    v.stats.mood = clamp(v.stats.mood + 1.5, 0, 100);
    strokeN++;
  } else {
    decay();
    const who = strokeWho = Kids.sel;
    playEvents(Rules.act(S, 'pet', who > 1 ? { n:1, end:false, who } : { n:1, end:false }, { budget:Act.budgetOf(who) }).ev);
  }
  if (!Pet.sleeping && !Pet.busy){ Pet.setExpr('happy'); Pet.wag(1600); }
  rubbed();
  renderStats();
  clearTimeout(strokeT);
  strokeT = setTimeout(() => {
    if (!Pet.busy && !Pet.sleeping){
      Pet.setExpr(null);
      Pet.say(pick(me().pet.species === 'cat' ? ['ゴロゴロ…','きもちいい〜','もっとなでて'] : ['うれしい！','きもちいい〜','もっとなでて！']));
    }
    if (Act.remote){
      const n = strokeN; strokeN = 0;
      if (n) Act.run('pet', strokeWho > 1 ? { n, who:strokeWho } : Kids.sel > 1 ? { n, who:1 } : { n }).then(r => { if (r.ok) playEvents(r.ev); else careRefused(r); renderStats(); });
    } else onPet(v => Rules.strokeEnd(v), petOf(strokeWho));
    commit();
  }, 700);
}
/* たくさん なでたら（1回の なでなでで 8回）：ねこは ごろん（おなかを 見せる）、いぬは ふせて しっぽ ぶんぶん。なでている あいだは そのまま、
   手を とめて 3秒で すわる。回数は 見た目の ためだけ（セーブしない）。おせわ・タップ・あるく と ねている ときは しない（4-5。2026-11-27 だんかい 2） */
let rubN = 0, rubT = null, rubEndT = null;
function rubbed(){
  if (!S || Pet.busy || Pet.sleeping){ rubN = 0; return; }
  clearTimeout(rubT); rubT = setTimeout(() => { rubN = 0; }, 1500);
  if (!Pet.rub){
    if (++rubN < 8) return;
    rubN = 0;
    Pet.stopGesture(); Pet.lean(null);
    Pet.rub = me().pet.species === 'cat' ? 'side' : 'down';
    Pet.setPose(Pet.rub, true);
  }
  if (Pet.rub === 'down') Pet.wag(3600);
  clearTimeout(rubEndT);
  rubEndT = setTimeout(() => {
    const p = Pet.rub; Pet.rub = null;
    if (p && Pet.pose === p && !Pet.busy && !Pet.sleeping) Pet.setPose('sit', true);
    idleTick(4000);
  }, 3000);
}
/* うしろすがたの とき ふりかえる（だんかい 4）：くるっと 正面で すわって へんじ、すこし して もとの うしろの 体勢へ（とちゅうで ほかの 体勢に なったら もどらない） */
async function lookBack(text){
  const back = Pet.pose;
  Pet.setPose('sit', true);
  const pt = Pet.ptok;
  await sleep(170);
  if (pt !== Pet.ptok || Pet.busy) return;
  Pet.tilt(); Pet.wag(1200); Pet.say(text, 1500);
  await sleep(1700);
  if (pt === Pet.ptok && !Pet.busy && !Pet.sleeping && !Pet.rub) Pet.setPose(back, true);
}
function onTap(){
  if (!S) return;
  if (Pet.sleeping){
    Pet.wake(); Pet.say('ふぁ〜あ…おはよう'); Pet.tilt();
    idleTick(5000);
    return;
  }
  if (Pet.busy) return;
  /* へんじ（4-5。2026-11-26 だんかい 1、2026-11-27 だんかい 2）：はねて かしげる・はねて 耳ぴく・しっぽ ぴんで かしげる・おねだり を まぜる
     （同じ へんじは つづけない）。すわって いなければ まず すわる（くるっ）。おねだりは すわっていた ときだけ */
  Pet.stopGesture(); Pet.rub = null;
  const sat = Pet.pose === 'sit';
  /* うしろを むいて すわる・見あげる・ふせる ときは ふりかえって へんじ、すこし して また 外を 見る（だんかい 4） */
  const backWas = ['bsit','bup','bdown'].indexOf(Pet.pose) >= 0 ? Pet.pose : null;
  if (!sat) Pet.setPose('sit', true);
  const r = pick(TAP_REPLY.filter(x => x !== tapLast && (sat || x !== 'beg')));
  tapLast = r;
  if (r === 'ear'){ Pet.jump(); Pet.gesture('ear'); Pet.wag(1200); }
  else if (r === 'tailup'){ Pet.gesture('tailup'); Pet.tilt(); }
  else if (r === 'beg'){ Pet.poseFor('beg', 1700); Pet.wag(1600); }
  else { Pet.jump(); Pet.tilt(); Pet.wag(1200); }
  Pet.say(pick(me().pet.species === 'cat' ? ['にゃ？','にゃーん','なあに？'] : ['ワン！','わふっ','なあに？']), 1600);
  if (backWas){
    const pt = Pet.ptok;
    setTimeout(() => { if (pt === Pet.ptok && !Pet.busy && !Pet.sleeping && !Pet.rub) Pet.setPose(backWas, true); }, 2200);
  }
  idleTick(4000);
}
const TAP_REPLY = ['hop', 'ear', 'tailup', 'beg'];
let tapLast = '';
Pet.el.addEventListener('pointerdown', e => {
  if (!S) return;
  drag = { x:e.clientX, y:e.clientY, dist:0, acc:0 };
  dragging = true;
  try { Pet.el.setPointerCapture(e.pointerId); } catch(_){}
});
Pet.el.addEventListener('pointermove', e => {
  if (!drag || Room.pinching) return;
  const d = Math.hypot(e.clientX - drag.x, e.clientY - drag.y);
  drag.x = e.clientX; drag.y = e.clientY; drag.dist += d; drag.acc += d;
  if (drag.dist >= 12) Pet.lean(e.clientX);   /* なでている あいだ 目と 頭が 指の ほうへ */
  if (drag.acc > 55){ drag.acc = 0; onStroke(e); }
});
let leanT = null;
const endDrag = () => {
  if (!drag) return;
  const tap = drag.dist < 12;
  drag = null; dragging = false;
  clearTimeout(leanT); leanT = setTimeout(() => { if (!drag) Pet.lean(null); }, 500);   /* 手を とめたら もどす */
  if (tap) onTap();
};
/* LINE の 中で うちのこを 下に こすると、はじめの 1回だけ ページごと 引っぱられた（ミニアプリの 最小化）。
   パズルの 盤と 同じに、さわった ところで ブラウザの 動きを とめる（なでる・タップは ポインターの イベントで うけとるので そのまま。P5-1） */
const petStill = e => { if (e.cancelable) e.preventDefault(); };
Pet.el.addEventListener('touchstart', petStill, { passive:false });
Pet.el.addEventListener('touchmove', petStill, { passive:false });
Pet.el.addEventListener('pointerup', endDrag);
Pet.el.addEventListener('pointercancel', () => { drag = null; dragging = false; Pet.lean(null); });
/* ズーム：右下の ボタン（ぜんたい ⇔ ちかく）、2本の 指で ひろげる・つまむ、パソコンは Ctrl＋ホイール（トラックパッドの ピンチ）。
   2本目の 指が ついたら なでるのを やめる。ゆびを はなしたら 端末に おぼえる */
$('#zoomBtn').addEventListener('click', () => { Room.stepZoom(); Room.saveZoom(); });
$('#rotL').addEventListener('click', () => Room.turn(1));
$('#rotR').addEventListener('click', () => Room.turn(-1));
{
  let pinch = null;
  const gap = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const zoomTo = k => { const kf = Room.fitK(); Room.setZoom(kf < 1 ? (k - kf) / (1 - kf) : 0, 0); };
  stage.addEventListener('touchstart', e => {
    if (e.touches.length !== 2 || !Room.cw) return;
    pinch = { d:Math.max(1, gap(e.touches)), k:Room.scale() };
    Room.pinching = true; drag = null; dragging = false; Pet.lean(null);
  }, { passive:true });
  stage.addEventListener('touchmove', e => {
    if (!pinch || e.touches.length !== 2) return;
    if (e.cancelable) e.preventDefault();
    zoomTo(pinch.k * gap(e.touches) / pinch.d);
  }, { passive:false });
  const end = e => { if (pinch && e.touches.length < 2){ pinch = null; Room.pinching = false; Room.saveZoom(); } };
  stage.addEventListener('touchend', end); stage.addEventListener('touchcancel', end);
  /* iPhone の Safari：2本指で ページごと 大きく ならない ように（touch-action が きかない 版の ために） */
  ['gesturestart', 'gesturechange'].forEach(t => stage.addEventListener(t, e => { if (e.cancelable) e.preventDefault(); }, { passive:false }));
  let wheelT = null;
  stage.addEventListener('wheel', e => {
    if (!e.ctrlKey || !Room.cw) return;
    e.preventDefault();
    zoomTo(Room.scale() * Math.exp(-e.deltaY * .01));
    clearTimeout(wheelT); wheelT = setTimeout(() => Room.saveZoom(), 400);
  }, { passive:false });
}
Pet.el.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    const r = Pet.el.getBoundingClientRect();
    onStroke({ clientX:r.left + r.width / 2, clientY:r.top + r.height * .35 });
  }
});

/* ----- level up ----- */
/* Lv が from → to に 上がって ひらいた もの。おやつ・げいは その子（sp）の もの、きせかえ・もようがえ・おへやは おうちで はじめて ひらいた ものだけ
   （other＝ほかの 子の いちばん 高い Lv。1ぴきだけなら 0＝前と 同じ） */
function unlocksBetween(from, to, sp = me().pet.species, other = 0, pets = S ? petsOf(S).length : 1){
  const list = [], f = Math.max(from, other), t2 = Math.max(to, other);
  (TREATS[sp] || []).forEach(t => { if (t.lv > from && t.lv <= to) list.push('おやつ「' + t.ja + '」'); });
  WEAR.forEach(w => { if (w.lv > f && w.lv <= t2) list.push('きせかえ「' + w.ja + '」'); });
  DECOR_CATS.forEach(([k]) => DECOR[k].forEach(d => { if (d.lv > f && d.lv <= t2 && d.lv > 1) list.push('もようがえ「' + d.ja + '」'); }));
  BOWLS.forEach(b => { if (b.lv > f && b.lv <= t2 && b.lv > 1) list.push('もようがえ「' + b.ja + '」'); });
  OKI.forEach(o => { if (o.lv > f && o.lv <= t2) list.push('おきもの「' + o.ja + '」'); });
  (TRICKS[sp] || []).forEach(t => { if (t.lv > from && t.lv <= to && t.lv > 1) list.push('げい「' + t.ja + '」'); });
  ROOM_SIZES.forEach(([l]) => { const n = roomSize(l, pets); if (l > f && l <= t2 && l > 1) list.push('おへやが ひろく なった（' + n + '×' + n + 'マス）'); });
  return list;
}
/* なかよしレベルアップ（who：上がった 子。なし＝1ぴきめ） */
function celebrate(lv, before, who){
  const no = who > 1 ? who : 1, v = petOf(no);
  const other = petsOf(S).filter(x => noOf(x) !== no).reduce((m, x) => Math.max(m, levelInfo(x.stats.love).lv), 0);
  const items = unlocksBetween(before == null ? lv - 1 : before, lv, v.pet.species, other);
  const newTitle = TITLES.some(([l]) => l === lv || (before != null && l > before && l <= lv));
  const nx = lv < MAX_LV ? nextReward(lv, Math.max(lv, other), v.pet.species) : null;
  Modal.show({
    label:'なかよしレベルアップ', confetti:true,
    html:() => { const d = petOf(no);
      return `<div class="mpet ${MPET.joy}">${renderPet(d.pet.look, { wear:Rules.wear(d) })}</div>
    <h3>${lv >= MAX_LV ? 'なかよしMAX！' : 'なかよしLv ' + lv}</h3><p>${esc(d.pet.name)}と さらに なかよく なりました${newTitle ? `<br>あたらしい関係「${esc(titleFor(lv))}」` : ''}</p>
    ${items.length ? `<ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
    ${nx ? nextupHtml(nx) : ''}
    <button class="btn primary" type="button" data-close>やったね</button>`; },
  });
}

/* ----- sheets ----- */
const ICON_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
let sheetReturn = null;
/* きせかえを 見せる（だんかい 3）：きせかえの シートで 着がえて とじたら・イベントの「つけてみる」の あと、おへやで くるっと 1回転して
   「にあう？」（はずしたら「すっきり！」）と かしげる。dressShow は シートで 着がえた しるし（null＝着がえていない）。
   まんなか（OUTFIT_SPOT）から はなれて いたら、先に まんなかへ あるいて こっちを むいて すわってから まわる（2026-11-27 オーナーの 声） */
let dressShow = null;
async function showOutfit(wore){
  if (!S || Pet.busy || Pet.sleeping) return;
  clearTimeout(idleT);
  await sleep(250);   /* シート・ポップアップが しまる あいだ */
  if (Pet.busy || Pet.sleeping) return;
  if (Room.old(Math.hypot(OUTFIT_SPOT.x - Pet.x, (OUTFIT_SPOT.y - Pet.y) * 2)) >= 6){
    clearTimeout(idleT);
    const go = Pet.moveTo(OUTFIT_SPOT.x, OUTFIT_SPOT.y, 1.2, 'sit'), tok = Pet.tok;
    await go;
    if (tok !== Pet.tok || Pet.busy || Pet.sleeping) return;
    await sleep(550);   /* 正面に くるっと なって ひと息 */
    if (tok !== Pet.tok || Pet.busy || Pet.sleeping) return;
    clearTimeout(idleT);
  }
  Pet.setExpr('happy');
  await Pet.spin();
  if (Pet.busy || Pet.sleeping) return;
  Pet.say(wore ? 'にあう？' : 'すっきり！'); Pet.tilt(); Pet.wag(1400);
  setTimeout(() => { if (!Pet.busy && Pet.expr === 'happy') Pet.setExpr(null); }, 1400);
  idleTick(4000);
}
function openSheet(title, html, after){
  sheetReturn = document.activeElement;
  dressShow = null;
  const sh = $('#sheet');
  sh.innerHTML = `<div class="sheet-head"><h2 id="sheetTitle">${esc(title)}</h2><button class="closebtn" type="button" data-close aria-label="とじる">${ICON_X}</button></div>${html}`;
  $('#sheetWrap').classList.add('open');
  sh.querySelector('[data-close]').addEventListener('click', closeSheet);
  if (after) after(sh);
  setTimeout(() => { const f = sh.querySelector('[data-close]'); if (f) f.focus(); }, 50);
}
function closeSheet(){
  $('#sheetWrap').classList.remove('open');
  if (sheetReturn && sheetReturn.focus) sheetReturn.focus();
  if (dressShow != null){ const w = dressShow; dressShow = null; showOutfit(w); }
}
$('#sheetWrap').addEventListener('click', e => { if (e.target.id === 'sheetWrap') closeSheet(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

function openTreats(){
  if (Pet.busy || !S) return;
  const d = me(), lv = levelInfo(d.stats.love).lv;   /* おやつは その子の Lv（多頭飼い） */
  const base = TREATS[d.pet.species] || TREATS.dog;
  const ev = activeEvent();
  const list = ev ? [eventTreat(ev)].concat(base) : base;
  const open = base.filter(t => t.lv <= lv).length;
  const html = `<p class="sheet-sub">${open} / ${base.length} しゅるい　レベルの 高い おやつほど、なかよし度が 大きく 上がります</p>
    <div class="tiles">${list.map(t => {
    const locked = lv < t.lv;
    return `<button class="tile treat" type="button" data-t="${t.id}" ${locked ? 'aria-disabled="true"' : ''}>
      <svg viewBox="0 0 48 48" aria-hidden="true">${treatIcon(t)}</svg><span class="tname">${softName(t.ja)}</span>
      ${locked ? `<span class="lockpill">Lv${t.lv}で解放</span>` : `<span class="gain"><b>♥+${t.love}</b> ごきげん+${t.mood}</span>`}${t.ev ? `<span class="evpill">${esc(t.evJa)}限定</span>` : ''}</button>`;
  }).join('')}</div><p class="note">おやつは 30分に 5回まで。ごはんの 代わりには なりません。</p>`;
  openSheet('どのおやつをあげる？', html, sh => {
    sh.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => {
      if (b.getAttribute('aria-disabled') === 'true') return;
      giveTreat(list.find(t => t.id === b.dataset.t));
    }));
  });
}

let dressSlot = 'head';
function wearOwned(w, lv){ return Rules.wearOwned(S, w, lv); }
function openDress(){
  if (!S) return;
  const lv = homeLv(S);   /* きせかえは おうちで いちばん なかよしの 子の Lv（多頭飼い。1ぴきだけなら その子の Lv） */
  const tabs = () => `<div class="seg" role="tablist">${SLOTS.map(([k, ja]) => {
    const items = WEAR.filter(w => w.slot === k && (!w.ev || wearOwned(w, lv))), got = items.filter(w => wearOwned(w, lv)).length;
    return `<button type="button" role="tab" data-slot="${k}" aria-pressed="${k === dressSlot}">${ja}<small>${got}/${items.length}</small></button>`;
  }).join('')}<button type="button" role="tab" data-slot="room" aria-pressed="${dressSlot === 'room'}">おへや<small>もようがえ</small></button></div>`;
  const tiles = () => {
    if (dressSlot === 'room') return roomTabHtml();
    const items = [{ id:null, ja:'なし', lv:1 }].concat(WEAR.filter(w => w.slot === dressSlot && (!w.ev || wearOwned(w, lv))));
    const W = petWear();
    return `<div class="tiles">${items.map(it => {
      const locked = it.id && !wearOwned(it, lv);
      const trial = Object.assign({}, W, { [dressSlot]:it.id });
      return `<button class="tile" type="button" data-w="${it.id || ''}" aria-pressed="${(W[dressSlot] || null) === it.id}" ${locked ? 'aria-disabled="true"' : ''}>
        ${renderPet(me().pet.look, { wear:trial })}<span class="tname">${softName(it.ja)}</span>${locked ? `<span class="lockpill">Lv${it.lv}で解放</span>` : ''}${it.ev ? '<span class="evpill">季節の限定</span>' : ''}</button>`;
    }).join('')}</div><p class="note">あたま・かお・くびを 1つずつ 組み合わせられます。季節の イベントでは、限定の きせかえが もらえます。</p>`;
  };
  openSheet('きせかえ・もようがえ', `${tabs()}<div id="dressTiles">${tiles()}</div>`, sh => {
    const box = sh.querySelector('#dressTiles');
    const rerender = () => { box.innerHTML = tiles(); wire(); };
    const wire = () => {
      if (dressSlot === 'room') return wireRoomTab(box, rerender);
      box.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', async () => {
        if (b.getAttribute('aria-disabled') === 'true' || Act.waiting()) return;
        const r = await Act.run('dress', { slot:dressSlot, id:b.dataset.w || null });
        if (!r.ok){ careRefused(r); return; }
        playEvents(r.ev);
        rerender();
        Pet.mount();
        /* えらんだ タイルの 子が ぴょん。シートを とじたら おへやで くるっと 見せる（だんかい 3。前は シートの うしろで「にあう？」＝見えなかった） */
        const t = box.querySelector(`[data-w="${b.dataset.w || ''}"]`);
        if (t){ t.classList.add('hop'); setTimeout(() => t.classList.remove('hop'), 520); }
        dressShow = !!b.dataset.w;
        commit();
      }));
    };
    sh.querySelectorAll('[data-slot]').forEach(t => t.addEventListener('click', () => {
      dressSlot = t.dataset.slot;
      sh.querySelectorAll('[data-slot]').forEach(x => x.setAttribute('aria-pressed', String(x === t)));
      rerender();
    }));
    wire();
  });
}

function openMenu(){
  if (!S) return;
  /* プロフィールは えらんで いる 子（多頭飼い）。おみやげ・スタンプは おうちで 1つ。日は その子が うちに きてから */
  const d = me(), p = d.pet, c = d.counts, L = levelInfo(d.stats.love);
  const room = 1 + kidsOf(S).length < kidSlots(homeLv(S));   /* いっしょに くらす 子を むかえられる */
  const html = `<div class="profile">
      <div class="ph">${renderPet(p.look, { wear:petWear() })}${safePhoto(p.photo) ? `<img src="${esc(p.photo)}" alt="">` : ''}</div>
      <div style="min-width:0"><h3>${esc(p.name)}</h3><p>${esc(breedLabel(p))}</p><p>なかよしLv ${L.lv}${L.max ? '（MAX）' : ''}・${esc(titleFor(L.lv))}</p></div>
    </div>
    <div class="counts">
      <div><b>${c.meals}</b>ごはん</div><div><b>${c.treats}</b>おやつ</div><div><b>${c.pets}</b>なでなで</div><div><b>${c.plays}</b>あそび</div>
      <div><b>${(TRICKS[p.species] || []).filter(t => d.tricks[t.id] && d.tricks[t.id].ok).length}</b>げい</div><div><b>${SOUVENIRS.filter(x => S.souv.have[x.id]).length}</b>おみやげ</div><div><b>${S.stamps.length}</b>スタンプ</div><div><b>${Math.max(1, daysBetween(arrivedAt(d) || now(), now()) + 1)}</b>日</div>
    </div>
    ${(() => { const nx = nextReward(L.lv, homeLv(S)); return nx ? nextupHtml(nx) : '<p class="nextup">すべての ごほうびを 集めました</p>'; })()}
    <div class="btnstack" id="menuBtns">
      ${room ? `<button class="btn primary" type="button" id="mKid">いっしょに くらす 子を むかえる</button>` : ''}
      <button class="btn" type="button" id="mAlbum">おもいでアルバム</button>
      <button class="btn" type="button" id="mEdit">名前・みためを変える</button>
      <button class="btn" type="button" id="mMove">引っこし・バックアップ</button>
      <button class="btn warn" type="button" id="mNew">新しい子をむかえる</button>
    </div>
    <p class="note">${Persist.mode === 'cloud' ? 'あなたの アカウントに 保存しています。ほかの 端末で 開いても 同じ子に 会えます。' : HOME ? 'この端末に 保存しています。ときどき「引っこし・バックアップ」で ファイルに 保存しておくと、バックアップに なります。' : 'この ブラウザに 保存しています。'}</p>`;
  openSheet('プロフィール', html, sh => {
    sh.querySelector('#mEdit').addEventListener('click', () => { if (Act.waiting()) return; closeSheet(); Onboard.openEdit(); });
    sh.querySelector('#mMove').addEventListener('click', () => openMove());
    sh.querySelector('#mAlbum').addEventListener('click', () => openAlbum('diary'));
    const kid = sh.querySelector('#mKid');
    if (kid) kid.addEventListener('click', () => { if (Act.waiting()) return; closeSheet(); Onboard.openKid(); });
    sh.querySelector('#mNew').addEventListener('click', () => {
      if (Act.waiting()) return;
      const box = sh.querySelector('#menuBtns');
      box.innerHTML = `<div class="confirm"><p>新しい子を むかえると、${esc(homeName())}の なかよし度や 記録は 新しい子の ものに 置きかわります。</p>
        <div class="row"><button class="btn" type="button" id="mNo">やめる</button><button class="btn warn" type="button" id="mYes">むかえる</button></div></div>`;
      box.querySelector('#mNo').addEventListener('click', () => { closeSheet(); });
      box.querySelector('#mYes').addEventListener('click', () => { closeSheet(); Onboard.openNew(true); });
      box.querySelector('#mNo').focus();
    });
  });
}

/* ----- move code: carry a pet to another place -----
   引っこしは ファイルだけ（2026-12-03 オーナー決定）：コードを 画面に 出して コピーする・貼りつける 道は なくした（コードが とても 長く
   〈写真入りで 2万文字ほど〉、運ぶ とちゅうで 切れて いつも しっぱいしていた）。ファイルの 中身は いままでと 同じ 引っこしコード
   （UCHINOKO2:<長さ>:<base64>。前の UCHINOKO1 も 読める＝前に 保存した ファイルも 受け取れる） */
const MOVE_PREFIX = 'UCHINOKO2:';
const MOVE_MAX = 2e6; /* a real code is well under 1MB (the photo is capped at 400k) */
const MOVE_FILE = 'uchinoko-hikkoshi.txt';
function encodeMoveCode(){
  const bytes = new TextEncoder().encode(JSON.stringify(S));
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  const b64 = btoa(bin);
  return MOVE_PREFIX + b64.length + ':' + b64;
}
/* returns { st } on success, or { reason:'empty'|'noprefix'|'short'|'broken', got, need } */
function readMoveCode(text){
  const raw = String(text || '');
  if (raw.length > MOVE_MAX) return { reason:'big', got:raw.length };
  const t = raw.replace(/[\s​-‍﻿]+/g, '');
  if (!t) return { reason:'empty', got:0 };
  const m = t.match(/UCHINOKO([12]):(?:(\d+):)?([A-Za-z0-9+/=]*)/);
  if (!m) return { reason:'noprefix', got:t.length };
  let b64 = m[3];
  const need = m[2] ? Number(m[2]) : 0;
  if (need && b64.length < need) return { reason:'short', got:b64.length, need };
  if (need) b64 = b64.slice(0, need);
  const st = decodeMovePayload(b64);
  return st ? { st } : { reason:'broken', got:b64.length, need };
}
function decodeMoveCode(text){ return readMoveCode(text).st || null; }
/* 受け取れなかった わけ（えらんだ ファイルの 中身。read：ファイルを 読みこめなかった） */
function moveErrorText(r){
  const n = v => Number(v || 0).toLocaleString('ja-JP');
  const again = '前の 場所で もう一度「ファイルで保存」を してね。';
  if (r.reason === 'read') return 'ファイルを 読みこめませんでした。もう一度 えらんでね。';
  if (r.reason === 'empty') return 'ファイルが 空っぽでした。「ファイルで保存」で 保存した ファイルを えらんでね。';
  if (r.reason === 'noprefix') return `この ファイルは 引っこしファイルでは ないみたい（${n(r.got)}文字）。「ファイルで保存」で 保存した ファイルを えらんでね。`;
  if (r.reason === 'big') return 'ファイルが 大きすぎて 読めませんでした。うちのこ日和の 引っこしファイルか、たしかめてね。';
  if (r.reason === 'short') return `ファイルが 途中で 切れています（${n(r.need)}文字のうち ${n(r.got)}文字）。${again}`;
  return `ファイルを 読みとれませんでした（${n(r.got)}文字）。${again}`;
}
function decodeMovePayload(b64){
  try {
    const bin = atob(b64);
    const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
    const o = JSON.parse(new TextDecoder().decode(bytes));
    if (!o || typeof o !== 'object' || !o.pet || !o.stats) return null;
    const num = (v, d, lo, hi) => { v = Number(v); return Number.isFinite(v) ? clamp(v, lo, hi) : d; };
    const p = o.pet, look = normalizeLook(p.look || p);
    const photo = safePhoto(p.photo, 400000);
    const wear = wearFrom(p);
    for (const k of ['head','face','neck']){ const v = wear[k]; if (hasId(WEAR_RENAMED, v)) wear[k] = WEAR_RENAMED[v]; else if (!hasId(WEAR_BY_ID, v)) wear[k] = null; }
    const c = o.counts || {};
    const t0 = now();
    const st = {
      v:1,
      pet:{ name:cleanText(p.name || 'うちのこ', 10) || 'うちのこ', species:look.species, breedId:look.breedId, look, photo,
            colorName:typeof p.colorName === 'string' ? cleanText(p.colorName, 14) : '', wear },
      stats:{ full:num(o.stats.full, 70, 0, 100), mood:num(o.stats.mood, 70, 0, 100), love:num(o.stats.love, 0, 0, 1e7) },
      counts:{ meals:num(c.meals, 0, 0, 1e9), treats:num(c.treats, 0, 0, 1e9), pets:num(c.pets, 0, 0, 1e9), plays:num(c.plays, 0, 0, 1e9) },
      recentTreats:[], last:t0, created:num(o.created, t0, 0, t0), updated:t0,
    };
    return carryExtras(o, st);
  } catch(e){ return null; }
}
/* LINEの 中の ブラウザ（LIFF・トークの リンク）は ダウンロード（<a download>）を つかえない（LINE Developers「LIFFブラウザと外部ブラウザの違い」）。
   LINE版は js_line.js が LIFF の 判定（liff.isInClient）も 足す */
let moveInLine = () => / Line\//i.test(navigator.userAgent || '');
/* ファイルを 共有の メニュー（iPhone の「ファイルに保存」など）で わたせるか */
function moveCanShare(file){
  try { return !!(file && navigator.share && navigator.canShare && navigator.canShare({ files:[file] })); } catch(e){ return false; }
}
/* この 端末では ファイルを 保存できないと 先に わかる（ホーム画面版・LINE版：LINEの 中で、共有の メニューも ない） */
function moveSaveOff(){
  if (!HOME || !moveInLine()) return false;
  try { return !moveCanShare(new File(['x'], MOVE_FILE, { type:'text/plain' })); } catch(e){ return true; }
}
/* save the code as a small text file: Claude's download prompt, the share sheet, or a plain download.
   返す 値：saved（保存した・共有の メニューで わたした）・downloaded（ダウンロードに たのんだ＝できたかは わからない）・
   declined（とりやめた）・unavailable（この 端末では 保存できない）。保存できていないのに「保存しました」と 言わない（2026-12-03 点検 1） */
async function saveMoveFile(code, name = MOVE_FILE){
  if (!HOME){
    const dl = await useCap('downloads');
    if (!dl) return 'unavailable';
    try { await dl.save({ filename:name, data:code }); return 'saved'; }
    catch(e){ return e && e.code === 'declined' ? 'declined' : 'unavailable'; }
  }
  let file = null;
  try { file = new File([code], name, { type:'text/plain' }); } catch(e){}
  if (moveCanShare(file)){
    try { await navigator.share({ files:[file], title:'うちのこ日和 引っこしファイル' }); return 'saved'; }
    catch(e){ if (e && e.name === 'AbortError') return 'declined'; }
  }
  if (moveInLine()) return 'unavailable';
  try {
    const url = URL.createObjectURL(new Blob([code], { type:'text/plain' }));
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return 'downloaded';
  } catch(e){ return 'unavailable'; }
}
function moveSaveText(r){
  if (r === 'saved') return `「${MOVE_FILE}」を 保存しました。つれていく 先で「ファイルからえらぶ」で えらんでね。`;
  if (r === 'downloaded') return `ダウンロードを はじめました。「${MOVE_FILE}」が 保存されたか、ダウンロードの 一覧で たしかめてね。`;
  if (r === 'declined') return '保存を とりやめました。';
  if (r === 'off') return 'この 端末の LINEでは、ファイルを 保存できません。';
  return 'この 端末では、ファイルを 保存できませんでした。';
}
/* 「ファイルで保存」の ボタンと ひとこと（引っこしの シート・ほぞんできなかった ポップアップ・LINEの「データを けす」）。
   ボタンは `${id}Save`、ひとことは `${id}Msg`（hint は おす 前の ひとこと）。保存できない 端末では ボタンを 出さずに そう 書く */
function moveSaveHtml(id, hint = '', label = 'ファイルで保存', cls = 'primary'){
  if (moveSaveOff()) return `<p class="note movemsg" id="${id}Msg" role="status">${moveSaveText('off')}</p>`;
  return `<button class="btn ${cls}" type="button" id="${id}Save">${esc(label)}</button>
        <p class="note movemsg" id="${id}Msg" role="status"${hint ? '' : ' hidden'}>${esc(hint)}</p>`;
}
/* code：おしたときに 引っこしコードを 作る（共有の メニューは おした すぐあとに ひらく＝さきに await しない） */
function moveSaveWire(root, id, code){
  const btn = root.querySelector('#' + id + 'Save'), msg = root.querySelector('#' + id + 'Msg');
  if (!btn || !msg) return;
  btn.addEventListener('click', async () => {
    if (btn.disabled) return;
    btn.disabled = true;
    try { const r = await saveMoveFile(code()); msg.textContent = moveSaveText(r); msg.hidden = false; }
    finally { btn.disabled = false; }
  });
}
function readTextFile(file){
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result || '')); r.onerror = rej; r.readAsText(file); });
}
/* えらんだ 引っこしファイルを 読む（readMoveCode の 答え。大きすぎる・読みこめない ときも わけを 返す。えらばなかったら null）。
   読んだら 空に もどす（しっぱいの あと 同じ ファイルを もう一度 えらんでも 読む。2026-12-03 点検 8） */
async function readMoveFile(input){
  const f = input.files && input.files[0];
  if (!f) return null;
  try {
    if (f.size > MOVE_MAX) return { reason:'big', got:f.size };
    let text;
    try { text = await readTextFile(f); } catch(e){ return { reason:'read' }; }
    return readMoveCode(text);
  } finally { try { input.value = ''; } catch(e){} }
}
function openMove(){
  if (!S) return;
  const html = `<p class="sheet-sub">${esc(homeName())}を、ほかの 場所（ホーム画面の アプリや 別の 端末）へ つれていけます。</p>
    <div class="card movecard"><h3>この子をつれていく</h3>
      ${moveSaveHtml('mv', `引っこしファイル（${MOVE_FILE}）を 保存して、つれていく 先の「ファイルからえらぶ」で えらんでね。ときどき 保存しておくと、バックアップにも なります。`)}
    </div>
    <div class="card movecard" id="mvRecv"><h3>ファイルで受け取る</h3>
      <div id="mvInBox"><label class="btn filebtn">ファイルからえらぶ<input type="file" id="mvFile" accept=".txt,text/plain"></label></div>
    </div>`;
  openSheet('引っこし・バックアップ', html, sh => {
    moveSaveWire(sh, 'mv', () => encodeMoveCode());
    const take = r => {
      if (Act.waiting()) return;
      const box = sh.querySelector('#mvInBox');
      sh.querySelectorAll('.mverr').forEach(e => e.remove());
      if (!r.st){ box.insertAdjacentHTML('beforebegin', `<p class="oberr mverr" role="alert" style="margin:0">${esc(moveErrorText(r))}</p>`); return; }
      const st = r.st;
      box.innerHTML = `<div class="confirm"><p>いまの ${esc(homeName())}は、ファイルの ${esc(st.pet.name)}${kidsOf(st).length ? 'たち' : ''}（なかよしLv ${levelInfo(st.stats.love).lv}）に 置きかわります。</p>
        <div class="row"><button class="btn" type="button" id="mvNo">やめる</button><button class="btn warn" type="button" id="mvYes">受け取る</button></div></div>`;
      box.querySelector('#mvNo').addEventListener('click', () => closeSheet());
      box.querySelector('#mvYes').addEventListener('click', () => { S = st; Kids.sel = 1; closeSheet(); Persist.schedule(); Game.start('ただいま！'); });
    };
    sh.querySelector('#mvFile').addEventListener('change', async e => { const r = await readMoveFile(e.target); if (r) take(r); });
  });
}

/* ----- タイトル画面（2026-12-03。オーナー決定「じどうで すすむ」）-----
   ひらいた ときに うちのこが いたら（boot が arm → Game.start が open）、ロゴと うちのこを TITLE_MS だけ 出して じどうで おへやへ。
   タップ・キーで すぐ。はじめての 人は はじめての 画面（ロゴが ある）なので 出さない。
   1つの セッション（タブ・ホーム画面の アプリを ひらいている あいだ）に 1回＝読みなおし（Service Worker の 更新など）では 出さない。
   しるしは sessionStorage だけ（セーブ・サーバーには 書かない。読めない ときは 毎回 出す）。時刻は 見た目だけ（ルールでは ない）。
   #title は ページの いちばん 上に はじめから 出ている（地の 色だけ＝スクリプトが うごく 前に うしろの おへやが 一瞬 見えない ように。
   2026-12-03 オーナーの 声）。出す ときは .on で 中身を、出さない ときは boot の さいごの settle() が すぐ はずす。 */
const TITLE_KEY = 'uchinoko-biyori:title';
const TITLE_MS = 1600, TITLE_FADE = 320;
const Title = {
  on:false, want:false, t:null,
  arm(){ this.want = true; },
  /* Game.start から：出したら、かくれるまでの ms（あいさつ・ヒントを その ぶん またせる）。出さなければ 0 */
  open(){ const w = this.want; this.want = false; return w && this.show() ? TITLE_MS + TITLE_FADE : 0; },
  seen(){ try { return sessionStorage.getItem(TITLE_KEY) === '1'; } catch(e){ return false; } },
  show(){
    if (this.on || !S || this.seen()) return false;
    try { sessionStorage.setItem(TITLE_KEY, '1'); } catch(e){}
    const el = $('#title');
    /* 多頭飼い：みんな ならべる（1ぴきめが まんなか。head.html の .title-pet.n2・n3） */
    const ps = petsOf(S), tp = $('#titlePet'), order = ps.length === 3 ? [ps[1], ps[0], ps[2]] : ps;
    tp.innerHTML = order.map(v => renderPet(v.pet.look, { wear:Rules.wear(v) })).join('');
    tp.classList.toggle('n2', ps.length === 2); tp.classList.toggle('n3', ps.length === 3);
    $('#titleSub').textContent = `${homeName()}が まっているよ`;
    const box = el.querySelector('.title-in'), ring = el.querySelector('.title-ring');
    el.classList.remove('out', 'lock'); box.style.marginTop = ''; ring.style.width = '';
    el.classList.add('on'); el.hidden = false;
    /* 出した ときの 場所と 大きさで とめる（2026-12-03 オーナーの 動画「一瞬 上下に 動く」）：LINE では ひらいた すぐ あとに ページの 高さが
       下の セーフエリアの ぶん のびる＝まんなか合わせの ままだと 中身が 1コマで 下へ ずれる。上からの px と わの はば（36vh が きく 画面）を 決めて しまう */
    const rw = ring.offsetWidth, y0 = box.offsetTop;   /* まんなかに ある ときの 場所 */
    if (rw > 0 && box.offsetHeight > 0){
      ring.style.width = rw + 'px'; el.classList.add('lock');   /* .lock＝上づめ。まんなかの ときとの 差を margin に */
      box.style.marginTop = Math.max(0, y0 - box.offsetTop) + 'px';
    }
    this.on = true;
    this.t = setTimeout(() => this.hide(), TITLE_MS);
    return true;
  },
  /* boot の さいご：タイトルを 出さなかった とき（はじめての 人・読みなおし）は、かぶせて あった 地を すぐ はずす */
  settle(){ if (!this.on) $('#title').hidden = true; },
  hide(){
    if (!this.on) return;
    this.on = false; clearTimeout(this.t);
    const el = $('#title'), end = () => { if (this.on) return; el.hidden = true; $('#titlePet').innerHTML = ''; };
    if (calmMotion()) end(); else { el.classList.add('out'); setTimeout(end, TITLE_FADE); }
    Modal.next();   /* またせていた ポップアップ（おみやげ・イベントなど）を ここから */
  },
};
$('#title').addEventListener('click', () => Title.hide());
document.addEventListener('keydown', () => { if (Title.on) Title.hide(); });

/* ----- game lifecycle ----- */
const Game = {
  started:false,
  start(greet, away){
    Onboard.close();
    if (PuzzleUI.page) PuzzleUI.close();   /* 子が 入れかわった・読みなおした：パズルの 画面は とじる（たねが かわるため） */
    ensureState(S);
    const hold = Title.open();   /* タイトル画面（ひらいた ときだけ）。出ている あいだ、あいさつ・ヒント・しぐさを またせる */
    decay();
    renderHeader();
    setPlayIcon();
    Pet.sleeping = false; clearInterval(Pet.zz); Pet.stopGesture(); Pet.rub = null; Pet.setPose('sit');
    /* あるいている とちゅうでも まんなかへ すぐ（moveTo の ゆっくりした left・top の transition を けす。のこると すわった まま すべる＝診断 C5-1） */
    Pet.tok++; Pet.el.style.transition = '';
    Room.loadZoom();
    /* おへやの ひろさは なかよしLv から。ひろさが 同じでも、おぼえた 向き・ズームに 合わせて ならべなおす */
    if (!Room.setN(roomOf(S))) Room.layout();   /* ひろさは おうちで いちばん なかよしの 子の Lv と 子の 数（多頭飼い） */
    Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.mount();
    Mates.sync(true);   /* 2ひきめ・3びきめ：うしろの 左・右に（1ぴきだけなら なにも しない） */
    renderStats();
    updateClock();
    Persist.restoredNotice();   /* before the other popups, so it is read first */
    if (!this.started){
      this.started = true;
      setInterval(() => { updateClock(); if (S){ decay(); renderStats(); Nudge.check(); } }, 30000);
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && S){
          const away = now() - (S.last || now());
          decay(); renderStats(); updateClock();
          if (away > 30 * 60e3 && !Pet.busy){ Pet.wake(); Pet.jump(); Pet.say('おかえり！'); }
          Features.resume(away);
          idleTick();
        } else if (document.hidden && S){
          decay(); Persist.saveLocal(); Persist.flush();
        }
      });
    }
    Features.start(away || 0);
    this.drawn = this.keys();
    if (me().counts.pets === 0) $('#hint').hidden = false;
    else setTimeout(() => Room.hint(), 1600 + hold);
    if (greet){ setTimeout(() => { Pet.jump(); Pet.wag(2000); Pet.say(greet); }, 500 + hold); }
    idleTick(2500 + hold);
  },
  onStateReplaced(){
    if (Onboard.busy) return;
    Kids.sel = 1;   /* ちがう おうちの セーブ：1ぴきめから */
    this.start('ただいま！');
  },
  /* the same child, newer numbers (a reply from the LINE server): redraw only what changed */
  /* 多頭飼い：えらんで いる 子が さき（1ぴきだけなら 前と 同じ 中身）。2ひきめ・3びきめが いれば その子たちの ぶんも */
  keys(){
    const d = me(), ks = petsOf(S).filter(v => v !== d);
    const h = v => [v.pet.name, v.pet.colorName, v.pet.breedId, v.pet.species, v.pet.photo], w = v => [v.pet.look, Rules.wear(v)];
    return { hk:JSON.stringify(ks.length ? [h(d)].concat(ks.map(v => [noOf(v)].concat(h(v)))) : h(d)),
             wk:JSON.stringify(ks.length ? [w(d)].concat(ks.map(v => [noOf(v)].concat(w(v)))) : w(d)), rk:JSON.stringify(S.room) };
  },
  refresh(){
    if (!S || Onboard.busy || !this.started) return;
    ensureState(S);
    const k = this.keys(), o = this.drawn || {};
    if (k.hk !== o.hk){ renderHeader(); setPlayIcon(); }
    if (k.wk !== o.wk) Pet.mount();
    if (k.hk !== o.hk || k.wk !== o.wk) Mates.sync();   /* 2ひきめ・3びきめが きた・名前や きせかえが かわった */
    if (k.rk !== o.rk) applyRoom();
    this.drawn = k;
    renderStats();
    renderReqBadge();
  },
};

$('#actFeed').addEventListener('click', feed);
$('#actTreat').addEventListener('click', openTreats);
$('#actPlay').addEventListener('click', openPlay);
$('#actDress').addEventListener('click', openDress);
$('#actTrick').addEventListener('click', openTricks);
$('#reqBtn').addEventListener('click', openRequests);
$('#albumBtn').addEventListener('click', () => openAlbum());
$('#menuBtn').addEventListener('click', openMenu);
