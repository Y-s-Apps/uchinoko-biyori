/* ===== 3D の おへや：アプリの 側（2026-12-03 だんかい 1。docs/ROOM3D_DESIGN.md） =====
 * build.sh の ROOM3D_LINE=dev（LINE版の 開発用の ページ /dev/ だけ）・ROOM3D_LINE=1（LINE版の 3つの ページ）の とき、js_features.js（と js_run.js・js_pome.js）の
 * すぐあとに 入る。ホーム画面版・Claude版には 入れない（今回の めあては LINE版＝2026-12-03 オーナー）。ためし版（tools/room3d/try.py）は Claude版の 中身の うしろに 足す。
 * 3D の 絵（Three.js と src/room3d/）は 1つの ファイル ROOM3D_SRC（room3d-<ハッシュ>.js。中身は src/room3d_bundle.js）に まとめてあり、3D に した ときだけ 読みこむ
 * （integrity は ROOM3D_SRI、CSP は その ファイルの URL だけ＝build.sh が 入れる）。
 *
 * 考え方：3D は「同じ おへやの べつの 見え方」。いつ・どこで・なにを するか（Pet・Room・ひまな ときの 行動・おせわ・ルール・セーブ）は 2D の まま うごかし、
 * この ファイルは その ようす（うちのこの マス・体勢・表情・しぐさ・もようがえ・時刻…）を こまごとに 3D へ わたす だけ。セーブ・ルール・サーバーには さわらない。
 * - 切りかえ：右上の メニュー（プロフィールの シート）の スイッチ「3D の おへや」（#m3d。ここで 足す。「よるの おしらせ」の スイッチの すぐ 下＝2026-12-04 オーナーから。
 *   はじめは おへやの 右下に「3D」ボタンを 置いて いた）。おすと シートを とじて おへやを 見せる。えらんだ 見え方は 端末に おぼえる（R3D_KEY。うちのこ日和の キー・
 *   消す 処理は 書かない）。はじめは 2D。3D に できるのは WebGL 2 が ある 端末だけ＝ない ときは スイッチを 出さない（3D の 絵は だんかい 3 から どの 子にも ある）。
 * - 3D の あいだ：2D の 絵（かべ・ゆか・家具・うちのこの 絵・よるの くらさ）は かくし（room3d.css の .stage.r3d）、#world は「うちのこに はりついた 見えない 板」に する
 *   ＝こまごとに、うちのこの わく（#pet。2マス ぶんの ましかく）の まんなかを 3D の うちのこの まんなかへ 合わせる。だから なでる・タップ（#pet）・ふきだし・ハート・
 *   おやつ（stageXY・fx）は 2D の コードの まま うごく。
 * - 包む もの（3D で ない ときは もとの まま）：Room.camera・Room.turn・Room.midZ・Room.winSeen・Pet.apply・Pet.mount・Pet.say・Pet.headPoint・Pet.mouthPoint・Pet.lean・Game.start。
 * - うごきの 合図：#pet の クラス（jump・tilt・g-pounce・tr-*）と #world の .toy（ボール）・#bowl の filled を MutationObserver で 見て 3D へ。
 * - 指：おへや（canvas）を 1本で なぞると カメラが まわる・2本で ひろげる／つまむと ズーム（虫めがね・回転ボタンは 2D と 同じ ボタン）。うちのこの 上は なでる・タップ。
 * - かるさ：うごいている あいだは 毎こま、とまっている あいだは 2こまに 1回。画面が かくれている・あそびの ページや タイトルの うしろでは 描かない。
 *   うちのこランの あいだは 3D の 入れもの（WebGL）を 手ばなす（2つ 同時に 持たない）。おそい 端末では きめ → かげ の じゅんに さげる。
 * - だめな とき（読めない・WebGL が つくれない・とちゅうで 止まった）：2D に もどして ひとこと。データには なにも おこらない。 */
const R3D_KEY = 'uchinoko-biyori:room3d';             /* '1'＝3D・'0'＝2D（えらんだ 見え方。ない ときは 2D） */
const R3D_HINT_KEY = 'uchinoko-biyori:room3d-hint';   /* 見た ひとこと：'1'＝メニューの スイッチの ひとこと・'2'＝指で まわせる ひとことも（端末に 1回ずつ） */
const R3D_GL_KEY = 'uchinoko-biyori:room3d-gl';       /* '1'＝この 端末で WebGL 2 が うごいた（ひらく たびに ためさない）・'0'＝だめだった（つぎに また ためす） */
const R3D_WAIT_MS = 20000;   /* 3D の ファイル（約 600KB）を まつ ながさ。こえたら「よみこめませんでした」 */
const R3D_PROBE_MS = 2600;   /* WebGL 2 を ためす までの ま（タイトル画面が おわって ひと息 ついてから＝はじまりを またせない） */
const R3D_REPROBE_MS = 30000;   /* だめだった あと、また ためして よく なる までの ま（たまたま つくれなかった だけかも） */
const R3D_MID = .4;          /* 3D の「中」の ズーム（虫めがねの だんかいは いつも 3つ：ぜんたい・中・ちかく） */
const R3D_QUALITY = [[1, true], [.75, true], [.6, false]];   /* おそい 端末で さげる じゅん：[きめ, かげ] */
const Room3D = {
  on:false, busy:false, ok:false, note:'', api:null, cv:null, o:null, tok:0, raf:0, last:0, odd:false, hot:true, gl:null, glAt:0, probeT:0, shutT:0, loading:null, tickB:null, mq:null, tip:null,
  W:0, H:0, dpr:0, rkey:'', rkeyT:0, rn:0, pkey:'', tf:'', by:'', btext:null, bw:0, bh:0,
  drag:null, pinch:null, toy:null, toyAt:'', mos:[], moToy:null, q:0, qAcc:0, qN:0, qSkip:0, lostN:0, enterT:0, viewAt:null, hintT:null,
  inp:{ pose:'sit', expr:null, sleeping:false, busy:false, gest:null, wag:false, calm:false },

  /* WebGL 2（Three.js r170 が つかう）が あるか：true・false・null（まだ わからない）。
     ほんとうに 入れものを 作って みるのは 重い ことが ある（ひらいた すぐに すると はじまりの 画面が おくれる）ので、ここでは 作らない：
     しくみが ない → ない／この 端末で うごいた しるし（R3D_GL_KEY）が ある・3D を えらんで ある → ある（だめに なって いたら 3D に する ときに わかる）／
     どちらでも ない → まだ わからない＝check が ひと息 ついてから 1回 ためす（probe）。だめだった ときは しばらく その まま（R3D_REPROBE_MS） */
  hasGL(){
    if (this.gl === true) return true;
    if (typeof WebGL2RenderingContext === 'undefined') return false;
    if (this.gl === false) return performance.now() - this.glAt < R3D_REPROBE_MS ? false : null;
    let seen = false;
    try { seen = localStorage.getItem(R3D_GL_KEY) === '1'; } catch(e){}
    return seen || this.pref() ? (this.gl = true) : null;
  },
  /* ほんとうに 作って みて、けっかを 端末に おぼえる（ためしの 入れものは すぐ 手ばなす） */
  probe(){
    let ok = false;
    try {
      const g = document.createElement('canvas').getContext('webgl2');
      ok = !!g;
      const x = g && g.getExtension('WEBGL_lose_context');
      if (x) x.loseContext();
    } catch(e){}
    this.glMark(ok);
    return ok;
  },
  glMark(ok){
    this.gl = ok; this.glAt = performance.now();
    try { if (localStorage.getItem(R3D_GL_KEY) !== (ok ? '1' : '0')) localStorage.setItem(R3D_GL_KEY, ok ? '1' : '0'); } catch(e){}
  },
  /* まだ わからない とき：ひと息 ついてから 1回 ためして、スイッチを 出すかを 見なおす（見えて いない・あそびの ページ・タイトルの あいだは さらに まつ）。
     出せる ように なったら、スイッチの ひとことは その 少し あとに */
  probeSoon(){
    if (this.probeT) return;
    this.probeT = setTimeout(() => {
      this.probeT = 0;
      if (this.able() === null){
        if (this.unseen()) return this.probeSoon();
        this.probe();
      }
      this.check();
      if (this.ok && !this.on && this.tip.hidden){ clearTimeout(this.hintT); this.hintT = setTimeout(() => this.hint(), 1600); }
    }, R3D_PROBE_MS);
  },
  /* 3D の 絵が ある 子か（だんかい 3 から：どの 子でも＝41種・写真から 作った 子・ねこ。だんかい 1・2 は ポメラニアン だけ。くわしくは 読みこんだ あとに UchinokoRoom3D.supports） */
  fits(){ const L = S && S.pet && S.pet.look; return !!L && typeof L === 'object'; },
  /* 3D に できるか：true・false・null（WebGL 2 を まだ ためして いない） */
  able(){ return typeof ROOM3D_SRC === 'string' && !!ROOM3D_SRC && this.fits() ? this.hasGL() : false; },
  can(){ return this.able() === true; },
  pref(){ try { return localStorage.getItem(R3D_KEY) === '1'; } catch(e){ return false; } },
  setPref(v){ try { localStorage.setItem(R3D_KEY, v ? '1' : '0'); } catch(e){} },
  /* 3D を いったん やめて おく あいだ（えらんだ 見え方は そのまま）：うちのこランを ひらいている（3D の 入れものを 2つ 持たない）・家具を うごかして いる
     （.stage.editing＝ななめの おへや だんかい 2。マスを えらぶ 2D の ゆかが 要る。その しくみが ない 版では この クラスは つかない） */
  held(){ return /\brun-open\b/.test(document.documentElement.className) || stage.classList.contains('editing'); },
  /* 見えない あいだ（画面が かくれている・あそびの ページ・タイトル・はじめての 画面の うしろ）は 描かない */
  unseen(){ return document.hidden || !!PuzzleUI.page || /\b(run|pome)-open\b/.test(document.documentElement.className) || Title.on || Onboard.busy; },
  kick(){ this.hot = true; },
  safe(f){ if (!this.on || !this.api) return; try { f(this.api); } catch(e){ this.fail(); } },
  /* ----- 切りかえ：プロフィール（右上の メニュー）の スイッチ ----- */
  /* スイッチが 入って 見えるか：3D で 見ている・読みこんで いる・いったん 2D に して ある だけ（ラン・家具を うごかす あいだ。おわったら 3D に もどる） */
  shown(){ return this.on || this.busy || (this.held() && this.pref()); },
  rowOpen(){ return $('#sheetWrap').classList.contains('open') && !!$('#sheet').querySelector('#m3d'); },
  /* スイッチを 足す・いまの ようすに する（プロフィールの シートが 出て いる ときだけ。3D に できない 子・端末では 出さない＝あれば けす）。
     場所は ボタンの 上＝「よるの おしらせ」（LINE版。js_line.js が 同じ 場所に 足す）の すぐ 下。見た目も 同じ クラス（.nrow・.nsw＝line_head.html）。
     シートの 中身が かわる たびに よばれる ので、かえる ところが ない ときは DOM に さわらない（さわると また よばれる） */
  paint(){
    const sh = $('#sheet'), box = sh.querySelector('#menuBtns');
    let row = sh.querySelector('#m3d');
    if (!box || !this.ok){ if (row) row.remove(); return; }
    if (!row){
      row = document.createElement('div');
      row.id = 'm3d'; row.className = 'nrow';
      row.innerHTML = '<div class="nline"><span class="ntext"><b>3D の おへや</b><small></small></span>'
        + '<button type="button" class="nsw" role="switch" aria-label="3D の おへや"></button></div>';
      row.querySelector('.nsw').addEventListener('click', () => this.toggle());
      this.note = ''; this.hintOff();
    }
    if (row.nextElementSibling !== box) box.insertAdjacentElement('beforebegin', row);
    const sw = row.querySelector('.nsw'), on = String(this.shown());
    if (sw.getAttribute('aria-checked') !== on) sw.setAttribute('aria-checked', on);
    if (sw.disabled !== this.busy) sw.disabled = this.busy;
    const small = row.querySelector('small');
    const text = this.busy ? 'じゅんび しているよ…' : this.note === 'load' ? 'いまは よみこめませんでした' : this.note ? 'この 端末では 3D に できませんでした' : 'うちのこを いろんな むきから 見られるよ';
    if (small.textContent !== text) small.textContent = text;
  },
  mark(){ this.paint(); },
  /* スイッチを 出せるか・えらんで あった 見え方に するか（子が かわった・きせかえ・ランを とじた ときに） */
  check(){
    const a = this.able(), ok = this.ok = a === true;
    if (!ok){
      this.hintOff(); if (this.on || this.busy) this.leave(); this.mark();
      if (a === null) this.probeSoon();
      return;
    }
    this.mark();
    if (this.pref() && !this.on && !this.busy && !this.held()) this.enter(false);
  },
  toggle(){
    if (this.busy) return;
    this.hintSeen(1); this.hintOff(); this.note = '';
    if (this.shown()){ this.setPref(false); if (this.on) this.leave(); this.mark(); this.shut(); }
    else if (this.can()){ this.setPref(true); this.lostN = 0; this.enter(true).then(() => { if (this.shown()) this.shut(); }); }
  },
  /* スイッチを おした あと：プロフィールを とじて おへやを 見せる（スイッチが うごくのを 見せてから。もう ほかの シートに うつって いたら とじない） */
  shut(){
    clearTimeout(this.shutT);
    this.shutT = setTimeout(() => { if (this.rowOpen()) closeSheet(); }, 280);
  },
  /* 3D の ファイルを 読む（1回だけ。しっぱいしたら つぎに また ためす） */
  load(){
    if (window.UchinokoRoom3D) return Promise.resolve(window.UchinokoRoom3D);
    if (this.loading) return this.loading;
    this.loading = new Promise((ok, ng) => {
      const s = document.createElement('script');
      s.src = ROOM3D_SRC; s.integrity = ROOM3D_SRI;
      s.onload = () => window.UchinokoRoom3D ? ok(window.UchinokoRoom3D) : ng(new Error('room3d'));
      s.onerror = () => { s.remove(); ng(new Error('load')); };   /* integrity が あわない・とどかない */
      document.head.appendChild(s);
    }).catch(e => { this.loading = null; throw e; });
    return this.loading;
  },
  /* 3D に する。user：じぶんで スイッチを おした（だめな ときは えらんだ 見え方も 2D に もどす）。ひらいた ときの じどうは false */
  async enter(user){
    if (this.on || this.busy) return;
    const tok = ++this.tok;
    this.busy = true; this.mark();
    let lib = null, why = '';
    try {
      lib = await Promise.race([this.load(), new Promise((_, ng) => setTimeout(() => ng(new Error('slow')), R3D_WAIT_MS))]);
    } catch(e){ why = 'load'; }
    if (tok !== this.tok) return;   /* まっている あいだに やめた（子が かわった・ランを ひらいた） */
    this.busy = false;
    if (lib){
      if (!this.can() || !lib.supports(S.pet.look) || this.held()) why = 'skip';
      else try { this.start(lib); } catch(e){ why = 'make'; this.leave(); }
    }
    this.mark();
    if (this.on){ this.glMark(true); this.tipOnce(); return; }
    if (why === 'skip') return;
    if (user || why === 'make') this.setPref(false);
    /* 作れなかった：WebGL 2 が つかえなく なって いないか ためして、だめなら スイッチを しまう（しるしを 信じて 出して いた とき） */
    if (why === 'make'){ this.probe(); this.check(); }
    /* スイッチを おして だめだった ときは スイッチの 下の 文で（シートの うしろの トーストは 見えない）。シートが もう ない・じどうの ときは トースト */
    if (user && this.rowOpen()){ this.note = why; this.mark(); return; }
    if (user || !Title.on) toast(why === 'load' ? '3D の おへやを よみこめませんでした' : 'この 端末では 3D の おへやに できませんでした');
  },
  start(lib){
    /* canvas は 毎回 あたらしく（やめる ときに 絵の 入れものを 手ばなすので、同じ canvas は 2回 つかえない）。おへやの いちばん 下に 置く */
    const cv = this.cv = document.createElement('canvas');
    cv.className = 'r3d-canvas'; cv.setAttribute('aria-hidden', 'true');
    stage.insertBefore(cv, stage.firstChild);
    const api = this.api = lib.create({ canvas:cv, onLost:() => this.lost() });
    this.W = stage.clientWidth; this.H = stage.clientHeight; this.dpr = window.devicePixelRatio || 1;
    api.resize(this.W || 1, this.H || 1, this.dpr);
    this.q = 0; this.qAcc = this.qN = 0; this.qSkip = 40;
    this.on = true;   /* ここから Room.camera・Room.midZ などは 3D の もの */
    this.rkey = ''; this.rn = 0; this.pkey = '';
    this.pushRoom();
    api.setBowl($('#bowl').classList.contains('filled'));
    this.setPet();
    /* むき：2D の おへやの 向きから（さっきまで 3D で 見ていた むきが あって、2D の 向きが その ときの ままなら そこから） */
    const v = this.viewAt;
    if (v && v.r === Room.r) api.setView(v.az, v.el); else api.setQuarter(Room.r);
    api.setZoom(Room.zv());
    const c = Room.cell(Pet.x, Pet.y);
    api.moveTo(c.u, c.v, 0);
    this.bind(cv);
    this.watch();
    world.style.transition = 'none';
    /* 2D の カメラが 1こまずつ うごいて いる とちゅう（ななめの おへや だんかい 2 の Room.glide・Room.fade＝requestAnimationFrame で #world を 書く）なら とめる
       ＝ここからは この ファイルが #world を 書く。その しくみが ない 版では なにも しない */
    if (Room.camR){ cancelAnimationFrame(Room.camR); Room.camR = 0; }
    if (Room.fadeR){ cancelAnimationFrame(Room.fadeR); Room.fadeR = 0; world.style.opacity = ''; }
    this.o = null; this.tf = ''; this.by = ''; this.btext = null; this.hot = true;
    this.last = this.enterT = performance.now();
    this.step(0, this.last);   /* はじめの 1こま（ここで 絵が 出る）を 描いてから 2D の 絵を かくす */
    stage.classList.add('r3d');
    Room.camera(0);            /* 虫めがねの ようす */
    this.raf = requestAnimationFrame(this.tickB);
  },
  /* 2D に もどす（どの ときに よんでも よい）。えらんだ 見え方（R3D_KEY）は かえない */
  leave(){
    this.tok++; this.busy = false;
    const was = this.on;
    this.on = false;
    cancelAnimationFrame(this.raf); this.raf = 0;
    this.mos.forEach(m => m.disconnect()); this.mos = [];
    if (this.moToy){ this.moToy.disconnect(); this.moToy = null; }
    this.toy = null; this.drag = null;
    if (this.pinch){ this.pinch = null; Room.pinching = false; }
    if (this.api){
      if (was) try { const v = this.api.view(); this.viewAt = { r:Room.r, az:v.az, el:v.el }; } catch(e){}
      try { this.api.dispose(); } catch(e){}
    }
    if (this.cv) this.cv.remove();
    this.api = this.cv = this.o = null;
    stage.classList.remove('r3d');
    if (!was) return;
    /* 2D の 見え方を もとに：ふきだしの 場所・ゆかの 置きものの すき間（かくれている あいだは はかれない）・カメラ。うちのこは いまの 行き先に いる */
    const b = $('#bubble');
    b.style.removeProperty('--ik'); b.style.removeProperty('--bx'); b.style.removeProperty('--bt');
    const by = Pet.poseAt().bubble;
    if (by) Pet.el.style.setProperty('--by', by + 'px'); else Pet.el.style.removeProperty('--by');
    try { floorItem($('#evDeco .evitem')); } catch(e){}
    Pet.apply();
  },
  /* 3D の 入れものが なくなった（iPhone が しばらく うしろに いた あと など）：2回までは 作りなおす。つづく ときは 2D に */
  lost(){
    if (!this.on) return;
    if (performance.now() - this.enterT > 30000) this.lostN = 0;
    this.leave();
    if (this.lostN++ < 2 && this.pref()) setTimeout(() => this.check(), 1200);
    else { this.setPref(false); toast('3D の おへやが 止まったので、2D に もどしたよ'); }
    this.mark();
  },
  /* とちゅうで 止まった（例外）：2D に もどして、えらんだ 見え方も 2D に */
  fail(){
    if (!this.on && !this.busy) return;
    this.setPref(false); this.leave(); this.mark();
    toast('3D の おへやが 止まったので、2D に もどしたよ');
  },

  /* ----- こまごと ----- */
  tick(t){
    if (!this.on) return;
    this.raf = requestAnimationFrame(this.tickB);
    if (this.unseen()){ this.last = t; return; }
    if (!this.hot && (this.odd = !this.odd)) return;   /* とまっている あいだは 2こまに 1回 */
    const dt = Math.max(0, (t - this.last) / 1000);
    this.last = t;
    try { this.step(dt, t); } catch(e){ this.fail(); }
  },
  step(dt, t){
    const api = this.api, W = stage.clientWidth, H = stage.clientHeight, dpr = window.devicePixelRatio || 1;
    if (!W || !H || !Room.cw || !S) return;
    if (W !== this.W || H !== this.H || dpr !== this.dpr){ this.W = W; this.H = H; this.dpr = dpr; api.resize(W, H, dpr); }
    if (t - this.rkeyT > 400){ this.rkeyT = t; this.pushRoom(); }
    const i = this.inp;
    i.pose = Pet.pose; i.expr = Pet.expr || Pet.baseExpr(); i.sleeping = Pet.sleeping; i.busy = Pet.busy; i.gest = Pet.gest;
    i.wag = Pet.el.classList.contains('wag-fast'); i.calm = !!(this.mq && this.mq.matches);
    const was = this.hot, o = this.o = api.frame(dt, i);
    this.hot = !!o.active || !!this.drag || !!this.pinch;
    this.sync(o);
    if (was && this.hot) this.pace(dt);
  },
  /* #world を うちのこに はりつける：うちのこの わく（Room.PET マスの ましかく）が 3D の 2マス ぶんに なる 倍率で、わくの まんなかを うちのこの まんなかへ。
     Pet.x・Pet.y は 行き先（3D の うちのこは そこへ あるいている とちゅう かも しれない）。わくは left・top の % で 行き先に あるので、板ごと ずらす */
  sync(o){
    const cw = Room.cw, D = Room.n * cw, PW = Room.PET * cw;
    const k = clamp(2 * o.ppu / PW, .05, 20);
    const tx = o.mid.x - Pet.x / 100 * D * k, ty = o.mid.y + .43 * PW * k - Pet.y / 100 * D * k;
    const tf = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${k.toFixed(4)})`;
    if (tf !== this.tf){ this.tf = tf; world.style.transform = tf; }
    Room.k = k; Room.tx = tx;
    this.syncBubble();
  },
  /* ふきだし：しっぽの 先が 頭の てっぺんの すぐ 上（おへやの わくから はみださない ように ふきだしだけ 内がわへ）。大きさは 画面の まま（--ik） */
  syncBubble(){
    const o = this.o;
    if (!o) return;
    const b = $('#bubble'), k = Room.k || 1, PW = Room.PET * Room.cw;
    const ik = (1 / k).toFixed(4);
    if (b.style.getPropertyValue('--ik') !== ik) b.style.setProperty('--ik', ik);
    const show = b.classList.contains('show');
    if (show && b.textContent !== this.btext){ this.btext = b.textContent; this.bw = b.offsetWidth; this.bh = b.offsetHeight; }
    const yb = Math.max(o.top.y - 11, show ? this.bh + 4 : 0);   /* ふきだしの 下の ふち（わくの 中の px） */
    const by = ((yb - o.mid.y) / k + .42 * PW).toFixed(1) + 'px';
    if (by !== this.by){ this.by = by; Pet.el.style.setProperty('--by', by); }
    if (!show) return;
    const half = this.bw / 2, pad = 6, cx = o.head.x;
    const dx = cx - half < pad ? pad - (cx - half) : cx + half > this.W - pad ? this.W - pad - (cx + half) : 0;
    b.style.setProperty('--bx', ((cx + dx - o.mid.x) / k).toFixed(1) + 'px');
    b.style.setProperty('--bt', dx.toFixed(1) + 'px');
  },
  /* 3D の 点（わくの 中の px）→ #world の 中の px（fx・おやつを 置く ところ） */
  point(p){ const r = stage.getBoundingClientRect(); return stageXY(r.left + p.x, r.top + p.y); },
  /* おそい 端末：毎こま 描いている あいだの 1こまの 長さが 長い とき（25こま/秒 より おそい）、きめ → かげ の じゅんに さげる（その 回は もどさない） */
  pace(dt){
    if (this.q >= R3D_QUALITY.length - 1 || dt > .25) return;
    if (this.qSkip > 0){ this.qSkip--; return; }
    this.qAcc += dt;
    if (++this.qN < 90) return;
    const avg = this.qAcc / this.qN;
    this.qAcc = this.qN = 0;
    if (avg > .04){ const q = R3D_QUALITY[++this.q]; this.api.setQuality(q[0], q[1]); this.qSkip = 30; }
  },

  /* ----- おへやの ようす・うちのこ ----- */
  /* かわったかを 見る かぎ（もようがえ・ひろさ・時刻・季節・天気・写真・家具の 場所）。こまごとには 重いので 0.4秒に 1回 */
  roomKey(){
    const R = S.room, fr = $('#frame');
    const ph = typeof S.pet.photo === 'string' && S.pet.photo ? S.pet.photo.length + S.pet.photo.slice(-12) : fr && !fr.hidden && fr.classList.contains('art') ? JSON.stringify(S.pet.look) : '';
    const sp = ['.rug', '.cushion', '.bowl', '.plant', '.lamp', '#evDeco'].map(q => { const e = world.querySelector(q); return e ? e.style.left + e.style.top : ''; }).join('|');
    return [Room.n, Room.r, R.wall, R.floor, R.rug, R.bed, R.view, R.season ? 1 : 0, stage.dataset.tod, stage.dataset.event || '', $('#weather').className, ph, sp].join(',');
  },
  /* 3D に わたす おへや（src/room3d/room.js の R.set の 形）。もようがえは データの 行ごと、まどの けしきは 色を 入れた SVG、季節の かざりは 2D と 同じ 絵、
     家具の 場所は 2D の 家具の left・top（%）を マスに なおした もの（いまは きまった 場所。家具を うごかせる ように なっても 同じ 読み方） */
  roomState(){
    const R = S.room, cs = getComputedStyle($('#viewArt')), cv = (k, d) => (cs.getPropertyValue(k) || '').trim() || d;
    const vars = { '--vw1':cv('--vw1', '#8FA8C6'), '--vw2':cv('--vw2', '#A9C2DA'), '--vsea':cv('--vsea', '#5FA8D8'), '--vwin':cv('--vwin', '#FFF3C4') };
    const inner = viewSvg(findDecor('view', R.view).id);
    const view = inner ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 128" width="400" height="512">' + inner.replace(/var\((--[a-z0-9]+)\)/g, (m, k) => vars[k] || '#888888') + '</svg>' : '';
    const ev = R.season ? activeEvent() : null, sd = ev && hasId(SEASON_DECOR, ev.decor) ? SEASON_DECOR[ev.decor] : null, tsuyu = !!ev && ev.decor === 'tsuyu';
    const w = R.season ? weatherOf() : null;
    const season = sd ? { id:ev.decor, garland:sd.g || null, item:tsuyu ? null : sd.item, hang:sd.hang || (tsuyu ? sd.item : null), weather:w }
      : w ? { id:'', garland:null, item:null, hang:null, weather:w } : null;
    const at = q => { const e = world.querySelector(q), x = e ? parseFloat(e.style.left) : NaN, y = e ? parseFloat(e.style.top) : NaN; return isFinite(x) && isFinite(y) ? Room.cell(x, y) : null; };
    const photo = this.framePic();
    return { n:Room.n, wall:findDecor('wall', R.wall), floor:findDecor('floor', R.floor), rug:findDecor('rug', R.rug), bed:findDecor('bed', R.bed), view,
      tod:stage.dataset.tod || 'day', season, photo,
      spots:{ rug:at('.rug'), bed:at('.cushion'), bowl:at('.bowl'), plant:at('.plant'), lamp:at('.lamp'), deco:at('#evDeco') } };
  },
  /* 写真立て：端末に 写真が あれば 写真。LINE版で 写真の 控えが ない 子は 2D と 同じ イラスト（js_line.js の LineFrame が #frame に .art を つける）：
     うちのこの 絵（CSS なしの 形）を 128% で 少し 上に よせて、クリームの 地に（line_head.html の .frame-art と 同じ 見え方） */
  framePic(){
    const p = S.pet.photo;
    if (typeof p === 'string' && p.indexOf('data:image/') === 0) return p;
    const f = $('#frame');
    if (!f || f.hidden || !f.classList.contains('art')) return null;
    const pet = renderPet(S.pet.look).replace('<svg class="pet-svg"', '<svg x="-14" y="-2" width="128" height="128"');
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="256" height="256"><defs>'
      + '<linearGradient id="r3dFrameBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDF6EA"/><stop offset="1" stop-color="#F3E6D3"/></linearGradient></defs>'
      + '<rect width="100" height="100" fill="url(#r3dFrameBg)"/>' + pet + '</svg>');
  },
  pushRoom(){
    if (!S) return;
    const key = this.roomKey();
    if (key === this.rkey) return;
    const grew = this.rn && this.rn !== Room.n;
    this.rkey = key; this.rn = Room.n;
    this.api.setRoom(this.roomState());
    if (grew){ const c = Room.cell(Pet.x, Pet.y); this.api.moveTo(c.u, c.v, 0); }   /* おへやが ひろがった：うちのこの マスを 入れなおす */
    this.kick();
  },
  /* うちのこを 作る（みため・きせかえ〈あたま・かお・くび〉が かわった ときだけ＝作るのは 少し 重い）。きせかえは 2D と 同じ 52こ（2026-12-04 だんかい 2） */
  setPet(){
    const W = petWear() || {}, look = normalizeLook(S.pet.look), pick = id => hasId(WEAR_BY_ID, id) ? WEAR_BY_ID[id] : null;
    const wear = { head:pick(W.head), face:pick(W.face), neck:pick(W.neck) };
    const key = JSON.stringify([look, wear.head && wear.head.id, wear.face && wear.face.id, wear.neck && wear.neck.id]);
    if (key === this.pkey) return;
    this.pkey = key;
    this.api.setPet(look, wear);
    this.kick();
  },

  /* ----- うごきの 合図（2D の コードが つける クラス・ボール・お皿を 見る） ----- */
  watch(){
    const obs = (fn, el, opt) => { const m = new MutationObserver(fn); m.observe(el, opt); this.mos.push(m); };
    /* クラスは「はずして すぐ つけなおす」ことが ある（Pet.jump）ので、前の 値を 順に たどって ついた・きえたを 見る */
    obs(list => {
      const seq = list.map(r => r.oldValue || '');
      seq.push(Pet.el.className);
      for (let i = 1; i < seq.length; i++) this.classStep(seq[i - 1], seq[i]);
    }, Pet.el, { attributes:true, attributeFilter:['class'], attributeOldValue:true });
    obs(list => {
      for (const r of list){
        r.addedNodes.forEach(n => { if (n.nodeType === 1 && n.classList.contains('toy')) this.toyOn(n); });
        r.removedNodes.forEach(n => { if (n === this.toy) this.toyOff(); });
      }
    }, world, { childList:true });
    obs(() => this.safe(a => { a.setBowl($('#bowl').classList.contains('filled')); this.kick(); }), $('#bowl'), { attributes:true, attributeFilter:['class'] });
    const t = world.querySelector('.toy');
    if (t) this.toyOn(t);
  },
  classStep(a, b){
    if (a === b) return;
    const A = a.split(/\s+/), B = b.split(/\s+/);
    for (const c of B) if (c && A.indexOf(c) < 0) this.classOn(c);
    for (const c of A) if (c && B.indexOf(c) < 0 && c.indexOf('tr-') === 0) this.safe(api => api.event('trickEnd', c === 'tr-spin2' ? 'spin' : c.slice(3)));
  },
  classOn(c){
    this.safe(api => {
      if (c === 'jump') api.event('jump');
      else if (c === 'tilt') api.event('tilt');
      else if (c === 'g-pounce') api.event('pounce');
      else if (c.indexOf('tr-') === 0) api.event('trick', c === 'tr-spin2' ? 'spin' : c.slice(3));
      else return;
      this.kick();
    });
  },
  /* ボール（.toy）：ふえたら 3D にも 出す。left・top（%）が かわったら その マスへ ころがす。うすく なった・きえたら かたづける */
  toyOn(el){
    this.toyOff();
    this.toy = el; this.toyAt = el.style.left + '|' + el.style.top;
    this.safe(api => api.toy('add', 0, 0, !!S && S.pet.species === 'cat'));
    this.moToy = new MutationObserver(() => this.toyMoved());
    this.moToy.observe(el, { attributes:true, attributeFilter:['style'] });
    this.kick();
  },
  toyMoved(){
    const el = this.toy;
    if (!el || !this.on) return;
    if (el.style.opacity === '0'){ this.safe(api => api.toy('remove')); return; }
    const at = el.style.left + '|' + el.style.top;
    if (at === this.toyAt) return;
    this.toyAt = at;
    const x = parseFloat(el.style.left), y = parseFloat(el.style.top);
    if (isFinite(x) && isFinite(y)){ const c = Room.cell(x, y); this.safe(api => api.toy('to', c.u, c.v)); this.kick(); }
  },
  toyOff(){
    if (this.moToy){ this.moToy.disconnect(); this.moToy = null; }
    if (this.toy) this.safe(api => api.toy('remove'));
    this.toy = null;
  },

  /* ----- 指：おへやを なぞって カメラを まわす（うちのこの 上は #pet が うけとる＝なでる・タップ） ----- */
  bind(cv){
    cv.addEventListener('pointerdown', e => {
      if (this.drag || this.pinch || e.button > 0) return;
      this.drag = { id:e.pointerId, x:e.clientX, y:e.clientY };
      try { cv.setPointerCapture(e.pointerId); } catch(_){}
      this.kick();
    });
    cv.addEventListener('pointermove', e => {
      const d = this.drag;
      if (!d || d.id !== e.pointerId || this.pinch) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      d.x = e.clientX; d.y = e.clientY;
      /* 右へ なぞると おへやが 指に ついて 右へ まわる（カメラは 左へ まわりこむ）・下へ なぞると 上から 見る */
      this.safe(api => api.orbit(-dx * .0085, dy * .006));
      this.kick();
    });
    const up = e => { if (this.drag && this.drag.id === e.pointerId) this.drag = null; };
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    /* LINE の 中で 下に なぞると ページごと 引っぱられる（ミニアプリの 最小化）のを とめる（うちのこ・パズルの 盤と 同じ） */
    const still = e => { if (e.cancelable) e.preventDefault(); };
    cv.addEventListener('touchstart', still, { passive:false });
    cv.addEventListener('touchmove', still, { passive:false });
  },

  /* ----- ひとこと ----- */
  hintLv(){ try { return +localStorage.getItem(R3D_HINT_KEY) || 0; } catch(e){ return 2; } },
  hintSeen(n){ try { if (this.hintLv() < n) localStorage.setItem(R3D_HINT_KEY, String(n)); } catch(e){} },
  /* スイッチの ひとこと（おへやの 右上。しっぽは すぐ 上の メニューの ボタンを さす）：3D に できる 子に、端末に 1回だけ（3D を いちどでも えらんだ・
     スイッチを 見た あとは 出さない）。虫めがねの ひとこと・「なでなでしてみてね」・トースト・ポップアップ・シート・あそびの ページ・タイトル・家具を うごかす
     あいだは まつ（かさならない・かくれて きえない ように） */
  hint(){
    clearTimeout(this.hintT);
    let chose = true;
    try { chose = localStorage.getItem(R3D_KEY) != null; } catch(e){}
    if (!this.ok || this.on || chose || this.hintLv() >= 1) return;
    if (document.hidden || Title.on || Nudge.busy() || this.held() || !$('#zoomHint').hidden || !$('#hint').hidden || $('#toast').classList.contains('show')){ this.hintT = setTimeout(() => this.hint(), 2500); return; }
    const m = $('#menuBtn').getBoundingClientRect(), s = stage.getBoundingClientRect();
    this.tip.style.setProperty('--r3d-tail', Math.round(clamp(s.right - (m.left + m.width / 2) - 12, 8, 80)) + 'px');   /* ひとことの 右はし 6px ＋ しっぽの 半分 6px */
    this.tip.hidden = false;
    this.hintSeen(1);
    this.hintT = setTimeout(() => this.hintOff(), 7000);
  },
  hintOff(){ clearTimeout(this.hintT); this.tip.hidden = true; },
  /* はじめて 3D に なった ときに 1回だけ：指で まわせる こと */
  tipOnce(){
    if (this.hintLv() >= 2) return;
    this.hintSeen(2);
    toast('ゆびで なぞると、ぐるっと 見られるよ');
  },
};
{
  const R = Room3D;
  R.tickB = t => R.tick(t);
  try { R.mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null; } catch(e){}
  /* スイッチの ひとこと（出すのは 3D に できる 子だけ・端末に 1回） */
  const tip = R.tip = document.createElement('div');
  tip.className = 'zoomhint r3dhint'; tip.id = 'r3dHint'; tip.hidden = true;
  tip.textContent = 'メニューで 3D の おへやに できるよ';
  stage.insertBefore(tip, $('#zoomBtn'));
  /* プロフィールの シートの 中身が 入れかわる たびに スイッチを 足す（LINE版の よるの おしらせ・うちのこカードと 同じ やり方） */
  if (window.MutationObserver) new MutationObserver(() => R.paint()).observe($('#sheet'), { childList:true });

  /* おへやの カメラ・回転・ズームの だんかい・まどが 見えるか：3D の あいだは 3D の カメラに */
  const camera = Room.camera, turn = Room.turn, midZ = Room.midZ, winSeen = Room.winSeen;
  Room.camera = function(ms, ease){
    if (!R.on) return camera.call(this, ms, ease);
    if (!this.cw) return;
    R.safe(api => api.setZoom(this.zv()));
    world.style.transition = 'none';
    const zb = $('#zoomBtn'), st = this.stageOf();
    zb.hidden = false;
    zb.setAttribute('aria-pressed', String(st === 2));
    zb.setAttribute('aria-label', st === 2 ? 'おへや ぜんたいを 見る' : st === 1 ? 'もっと ちかくで 見る' : 'ちかくで 見る');
    R.kick();
  };
  /* 回転ボタン：2D の「左へ」は、3D では カメラが 左へ 90° まわりこむ（おせわの とちゅうでも まわせる。2D の 向き Room.r は かえない） */
  Room.turn = function(d){
    if (!R.on) return turn.call(this, d);
    R.safe(api => api.turn(d > 0 ? -1 : 1));
    R.kick();
    return true;
  };
  Room.midZ = function(){ return R.on ? R3D_MID : midZ.call(this); };
  Room.winSeen = function(){ return R.on ? true : winSeen.call(this); };
  /* 虫めがねの だんかい：3D は いつも 3つ（ぜんたい・中・ちかく）。2D の「ぜんたいを とばす」きまり（Room.wholeStep。ななめの おへや だんかい 2）は 3D では つかわない */
  if (typeof Room.wholeStep === 'function'){ const whole = Room.wholeStep; Room.wholeStep = function(){ return R.on ? true : whole.call(this); }; }

  /* うちのこ：場所（行き先の マスと あるく 長さ）・みため・ふきだし・頭と 口の 点・なでている 指の ほう */
  const apply = Pet.apply, mount = Pet.mount, say = Pet.say, headPoint = Pet.headPoint, mouthPoint = Pet.mouthPoint, lean = Pet.lean;
  Pet.apply = function(ms){
    apply.call(this, ms);
    if (R.on){ const c = Room.cell(this.x, this.y); R.safe(api => api.moveTo(c.u, c.v, ms || 0)); R.kick(); }
  };
  Pet.mount = function(){
    mount.call(this);
    if (R.on) try { R.setPet(); } catch(e){ R.fail(); }
    R.check();
  };
  Pet.say = function(text, ms){
    say.call(this, text, ms);
    /* 話す ときは こちらを むく（あるいて いる・ねそべって いる・まどの 外を 見て いる ときは 3D の 側で そのまま） */
    if (R.on){ R.safe(api => api.event('face')); R.syncBubble(); R.kick(); }
  };
  Pet.headPoint = function(){ return R.on && R.o ? R.point(R.o.head) : headPoint.call(this); };
  Pet.mouthPoint = function(){ return R.on && R.o ? R.point(R.o.mouth) : mouthPoint.call(this); };
  Pet.lean = function(x){
    lean.call(this, x);
    if (!R.on) return;
    let k = null;
    if (x != null && !this.sleeping && !this.busy && this.pose === 'sit'){
      const r = this.el.getBoundingClientRect();
      k = r.width ? clamp((x - (r.left + r.width / 2)) / (r.width * .5), -1, 1) : 0;
    }
    R.safe(api => api.setLean(k));
    R.kick();
  };

  /* 2本の 指（ひろげる・つまむ）と Ctrl＋ホイール：3D の あいだは 3D の ズームに（もとの しくみは 2D の 倍率で はかるので、先に うけとって わたさない） */
  const gap = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  stage.addEventListener('touchstart', e => {
    if (!R.on || e.touches.length !== 2) return;
    e.stopImmediatePropagation();
    if (e.cancelable) e.preventDefault();
    R.pinch = { d:Math.max(1, gap(e.touches)), z:Room.zv() };
    R.drag = null; Room.pinching = true; drag = null; dragging = false; Pet.lean(null);
  }, { capture:true, passive:false });
  stage.addEventListener('touchmove', e => {
    if (!R.on || !R.pinch) return;
    e.stopImmediatePropagation();
    if (e.cancelable) e.preventDefault();
    if (e.touches.length === 2) Room.setZoom(clamp(R.pinch.z + Math.log(Math.max(1, gap(e.touches)) / R.pinch.d) / 1.4, 0, 1), 0);
  }, { capture:true, passive:false });
  const pinchEnd = e => { if (R.pinch && e.touches.length < 2){ R.pinch = null; Room.pinching = false; Room.saveZoom(); } };
  stage.addEventListener('touchend', pinchEnd, true);
  stage.addEventListener('touchcancel', pinchEnd, true);
  let wheelT = null;
  stage.addEventListener('wheel', e => {
    if (!R.on || !e.ctrlKey) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    Room.setZoom(clamp(Room.zv() - e.deltaY * .007, 0, 1), 0);
    clearTimeout(wheelT); wheelT = setTimeout(() => Room.saveZoom(), 400);
  }, { capture:true, passive:false });

  /* うちのこランを ひらいたら 3D の 入れものを 手ばなし（えらんだ 見え方は そのまま）、とじたら もどす */
  new MutationObserver(() => {
    if (R.held()){ if (R.on || R.busy){ R.leave(); R.mark(); } }
    else if (!R.on && !R.busy && Game.started && S) R.check();
  }).observe(document.documentElement, { attributes:true, attributeFilter:['class'] });

  /* 家具を うごかす あいだ（.stage.editing）は 2D に（えらんだ 見え方は そのまま）、おわったら もどす。#stage の クラスは この ファイルも かえる（.r3d）ので、
     「家具を うごかして いるか」が かわった ときだけ うごく */
  let editing = stage.classList.contains('editing');
  new MutationObserver(() => {
    const e = stage.classList.contains('editing');
    if (e === editing) return;
    editing = e;
    if (e){ if (R.on || R.busy){ R.leave(); R.mark(); } }
    else if (!R.on && !R.busy && Game.started && S) R.check();
  }).observe(stage, { attributes:true, attributeFilter:['class'] });

  /* 子が きまった・入れかわった：スイッチと 見え方は Pet.mount（Game.start の 中）で。ひとことは 少し あとに */
  const start = Game.start;
  Game.start = function(greet, away){
    const r = start.call(this, greet, away);
    clearTimeout(R.hintT); R.hintT = setTimeout(() => R.hint(), 4200);
    return r;
  };
  /* ためし版：アプリが もう はじまって いる ところへ あとから 足される */
  if (Game.started && S){ R.check(); R.hintT = setTimeout(() => R.hint(), 3000); }
}
