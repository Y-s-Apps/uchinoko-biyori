/* ===== ポメと風の帰り道（2026-12-01 ホーム画面版・2026-12-01 LINE版にも） =====
 * build.sh の POME_HOME=1・POME_LINE=1 の とき js_features.js（と js_run.js）の すぐあとに 入る（スイッチの ない 版には 入らない）。
 * 版ごとの ちがいは build.sh が 入れる 定数 2つ：POME_DIR（ゲームの 場所。ホーム画面版は 'games/pome/'、LINE版は いちばん上の '/games/pome/'
 * ＝審査用 /review/・開発用 /dev/ も 同じ もの）と POME_ADD（「ホーム画面に 追加」の ボタンと カードを 出すか。ホーム画面版だけ true）。
 * ゲームは 移植キット（オーナーが AI で 作った もの。仕様書・ためし・SHA256SUMS は _ref/pome-kit/）の dist/ が もとの ルートの games/pome/
 * （2026-12-01 から うちのこ日和で 直している＝直した ぶんは tools/pome/CHANGES.md。たしかめは python3 tools/pome_check.py）。
 * ログインなしで ひらける 独立した ページで、ホーム画面にも 追加できる（ゲームの manifest）。
 * - 「あそぶ」の シートに 4つめ「ぼうけん」（openPlay を 包む）。クリアした コースの 数は、ゲームが 端末に 書く 記録
 *   （pome.courses・pome.clear.<id>）を 読むだけ（書かない・消さない）。
 * - ひらくと ページごと うつる #pomePage（パズル・ランと 同じ 重なり 45。うしろの #app は inert）。中は 独立した iframe 1つ
 *   （games/pome/。同じ オリジン。仕様書 8節 手順B）。親と ゲームで CSS・DOM・タイマーを 分けあわない。
 *   たてむき：上に「×」・題・「ホーム画面に 追加」、下は iframe（ゲームが「スマホを横向きにしてね」と 出して とまる）。
 *   よこむき：iframe だけ（セーフエリアの 内がわ）。ゲームの タイトル画面・エンディングの ときだけ 左上に「×」（ゲームの 形が わからない ときは いつも）。
 * - iPhone で iframe の 中の タップが ずれない ように（2026-12-01 オーナーの 実機で 下に ずれた）：ひらいている あいだ うしろの ページを
 *   いちばん上で 固定（html.pome-open の body を fixed）・回転の あとに スクロールを 0 に もどして iframe を はかりなおさせる・
 *   iframe の 親に transform を つけない（入ってくる アニメは うすさだけ）。
 * - うちのこ日和の セーブ S には なにも 書かない・ほうびも ない。とじると iframe ごと 取りはずす（とちゅうの コースは おわる。クリアは のこる）。
 *   子が 入れかわったら（Game.start）とじる。よるの ひとこと（Nudge）は ゲームの あいだ まつ。
 * - 2026-12-01 診断：電波が ない ときは ひらかずに ひとこと・ひらいても ゲームが 出ない ときは 画面に 文（P-3）。カードが 画面より 高い ときは
 *   指で スクロール できる（P-2）。ひらいている あいだ うしろの おへやの うごきは とまる（P-4。js_app.js・head.html）。 */
const POME_IDS = Array.from({ length:32 }, (_, i) => `${(i >> 2) + 1}-${(i & 3) + 1}`);   /* 1-1 〜 8-4（ゲームの コースID） */
const POME_ICON = '<path d="M2.5 21h19" stroke="#7CC28F" stroke-width="2" stroke-linecap="round"/><path d="M5.5 11.5L12 6l6.5 5.5V20h-13z" fill="#F6E3BE"/><path d="M2.6 11.6L12 3.6l9.4 8-1.5 1.7L12 6.6l-7.9 6.7z" fill="#3E7CC9"/><rect x="10.1" y="14.4" width="3.8" height="5.6" rx="1.2" fill="#B97A3C"/><path d="M19.6 2.2c2.2.1 2.6 2.4 1.2 4.2-1.2 1.4-3.2 1.5-4 .5.3-2.2 1-4.8 2.8-4.7z" fill="#F0A04B"/>';
const PomeUI = {
  page:null, back:null, onKey:null, onSize:null, obs:null, before:0, y:0, sizeT:null, offT:null, upOff:null,
  /* クリアした コースの 数（ゲームの 読み方と 同じ：一覧の 配列と 面ごとの しるしを あわせる。知らない ID・こわれた 値は 数えない） */
  clears(){
    const read = k => { try { return JSON.parse(localStorage.getItem('pome.' + k)); } catch(e){ return null; } };
    const list = read('courses'), arr = Array.isArray(list) ? list : [];
    return POME_IDS.filter(id => arr.includes(id) || read('clear.' + id) === true).length;
  },
  /* 「なにで あそぶ？」の シートに ぼうけん を 足す（openPlay の あとに よぶ。タイルが 4つなら 2れつ） */
  addTile(){
    const sh = $('#sheet'), tiles = $('#sheetWrap').classList.contains('open') && sh ? sh.querySelector('.playpick') : null;
    if (!tiles || tiles.querySelector('[data-play="pome"]')) return;
    const n = this.clears();
    tiles.insertAdjacentHTML('beforeend', `<button class="tile" type="button" data-play="pome"><svg viewBox="0 0 24 24" aria-hidden="true">${POME_ICON}</svg><span class="tname">ぼうけん<small>ポメと風の帰り道</small></span><span class="gain">${n ? `クリア ${n} / ${POME_IDS.length}` : 'よこむきで<br>あそぶよ'}</span></button>`);
    const k = tiles.querySelectorAll('.tile').length;
    tiles.classList.toggle('run3', k === 3);
    tiles.classList.toggle('play4', k === 4);
    const html = `<p class="note">ぼうけんは、ポメが 丘の上の おうちへ かえる よこスクロールの ゲーム（${POME_IDS.length}コース）。スマホを よこむきに して あそぶよ。</p>`;
    const note = sh.querySelectorAll('.note');
    if (note.length) note[note.length - 1].insertAdjacentHTML('afterend', html);
    else tiles.insertAdjacentHTML('afterend', html);
    tiles.querySelector('[data-play="pome"]').addEventListener('click', () => this.open());
  },
  open(){
    if (!S || Pet.busy || this.page || PuzzleUI.page || (typeof RunUI !== 'undefined' && RunUI.page)) return;
    closeSheet();
    /* 電波が ない ときは ひらかない（ゲームは とっておかない＝まっくらに なる。2026-12-01 診断 P-3） */
    if (navigator.onLine === false){ toast('ぼうけんは ネットに つないで あそんでね'); return; }
    this.unflat();
    this.back = document.activeElement;
    this.before = this.clears();
    /* うしろの ページを いちばん上で とめる（iPhone で 親の ページが ずれていると、iframe の 中の タップの 位置が ずれる。2026-12-01 オーナーの 実機。
       とじたら もとの 場所へ） */
    this.y = window.scrollY || 0;
    this.still0();
    const page = document.createElement('div');
    page.className = 'pome-page at-title'; page.id = 'pomePage'; page.tabIndex = -1;
    page.setAttribute('role', 'dialog'); page.setAttribute('aria-modal', 'true'); page.setAttribute('aria-label', 'ポメと風の帰り道');
    page.innerHTML = `<div class="pome-bar">
        <button class="closebtn pome-btn" type="button" data-p="x" aria-label="おへやに もどる">${ICON_X}</button>
        <h2 class="pome-title">ポメと風の帰り道</h2>
        ${POME_ADD ? '<button class="pome-add" type="button" data-p="add">ホーム画面に<br>追加</button>' : '<span class="pome-gap" aria-hidden="true"></span>'}</div>
      <div class="pome-stage"><iframe class="pome-frame" title="ポメと風の帰り道" src="${POME_DIR}" allow="fullscreen" allowfullscreen></iframe></div>
      <button class="closebtn pome-btn pome-x2" type="button" data-p="x" aria-label="おへやに もどる">${ICON_X}</button>`;
    document.body.appendChild(page);
    this.page = page;
    document.documentElement.classList.add('pome-open');
    appInert(true, page);
    page.querySelectorAll('[data-p="x"]').forEach(b => b.addEventListener('click', () => this.close()));
    const addBtn = page.querySelector('[data-p="add"]');
    if (addBtn) addBtn.addEventListener('click', () => this.add());
    const frame = page.querySelector('iframe');
    frame.addEventListener('load', () => this.watch(frame));
    /* 10秒 たっても ゲームが 出ない ときも 文を 出す（とちゅうで 電波が きれた など） */
    this.offT = setTimeout(() => { if (this.page === page && !this.obs) this.off(true); }, 10000);
    /* ページを うごかさない（ゲームの 指は iframe の 中なので ここには こない。ボタン・リンク・URL の 欄と、あふれた カードの スクロールは そのまま） */
    const still = e => {
      if (!e.cancelable) return;
      const t = e.target;
      if (e.type === 'touchstart' && t.closest && t.closest('button,a,input')) return;
      /* 画面より 高い カード（よこむき）は 指で スクロール できる ように、はじめの touchstart も とめない（2026-12-01 診断 P-2） */
      const c = t.closest && t.closest('.pome-card');
      if (c && c.scrollHeight > c.clientHeight + 1) return;
      e.preventDefault();
    };
    page.addEventListener('touchstart', still, { passive:false });
    page.addEventListener('touchmove', still, { passive:false });
    /* Esc（ゲームの 外に フォーカスが ある とき）：ホーム画面の カードを とじる → ページを とじる */
    this.onKey = e => {
      if (e.key !== 'Escape' || !this.page || Modal.busy || $('#sheetWrap').classList.contains('open')) return;
      e.preventDefault();
      if (!this.addClose()) this.close();
    };
    document.addEventListener('keydown', this.onKey, true);
    /* 回転・画面の 大きさが かわったら：うしろを いちばん上に もどし、おちついてから iframe を 1度 はかりなおさせる（iPhone の タップの ずれの 予防） */
    this.onSize = () => {
      this.still0();
      clearTimeout(this.sizeT);
      this.sizeT = setTimeout(() => this.refit(), 350);
    };
    addEventListener('resize', this.onSize);
    addEventListener('orientationchange', this.onSize);
    if (window.visualViewport) visualViewport.addEventListener('resize', this.onSize);
    try { page.focus({ preventScroll:true }); } catch(e){}
  },
  /* うしろの ページ（と ゲームの ページ）の スクロールを 0 に */
  still0(){
    try { window.scrollTo(0, 0); } catch(e){}
    const se = document.scrollingElement || document.documentElement;
    if (se) se.scrollTop = 0;
    const f = this.page && this.page.querySelector('iframe');
    try { if (f && f.contentWindow && (f.contentWindow.scrollY || f.contentWindow.scrollX)) f.contentWindow.scrollTo(0, 0); } catch(e){}
  },
  /* iframe の 大きさを 1こま だけ かえて もどす（iPhone が 回転の 前の 位置で タップを 受けつづけない ように。ゲームは resize で 描きなおすだけ） */
  refit(){
    const f = this.page && this.page.querySelector('iframe');
    if (!f) return;
    this.still0();
    f.style.height = 'calc(100% - 1px)';
    requestAnimationFrame(() => requestAnimationFrame(() => { f.style.height = ''; this.still0(); }));
  },
  /* よこむきの「×」は ゲームの タイトル画面・エンディングの ときだけ（同じ オリジンなので 中の #home・#ending の hidden を 見るだけ。さわらない） */
  watch(frame){
    if (this.obs){ this.obs.disconnect(); this.obs = null; }
    const page = this.page;
    if (!page) return;
    let doc = null;
    try { doc = frame.contentDocument; } catch(e){}
    const home = doc && doc.getElementById('home'), end = doc && doc.getElementById('ending');
    if (!home || !end){ page.classList.add('at-title'); this.off(true); return; }
    this.off(false);
    const upd = () => page.classList.toggle('at-title', !home.hidden || !end.hidden);
    this.obs = new MutationObserver(upd);
    for (const el of [home, end]) this.obs.observe(el, { attributes:true, attributeFilter:['hidden'] });
    upd();
  },
  /* ゲームが 出ない とき（電波なし・とどかない）：まっくらの かわりに ひとこと（2026-12-01 診断 P-3）。出たら けす */
  off(on){
    const st = this.page && this.page.querySelector('.pome-stage');
    if (!st) return;
    const el = st.querySelector('.pome-off');
    if (!on){ if (el) el.remove(); return; }
    if (!el) st.insertAdjacentHTML('beforeend', '<p class="pome-off" role="status">ゲームを ひらけなかったよ。<br>ネットに つないで、<br>もういちど ひらいてね。</p>');
  },
  /* ホーム画面の アプリとして ひらいているか（iPhone の navigator.standalone・Android の display-mode）。アプリの 中では 新しい タブが ひらけず、
     「ひとりで ひらく」は 同じ 画面で ゲームに うつって もどれなく なる（2026-12-01 オーナーの 実機）ので 出さない。ためしで 上書きできる */
  inApp(){
    try { return navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches; } catch(e){ return false; }
  },
  /* ゲームだけを ホーム画面に：ゲームの 独立した URL を ひらく・コピーする（うちのこ日和の アプリの 中には 共有メニューが ない）。
     アプリの 中では URL を コピーして Safari に はりつける 手順だけ、ブラウザ（Safari の タブ）では「ひとりで ひらく」＝新しい タブも */
  add(){
    const page = this.page;
    if (!POME_ADD || !page || page.querySelector('.pome-over')) return;
    const url = new URL(POME_DIR, location.href).href, app = this.inApp();
    const steps = app
      ? '<li>下の「URLを コピー」を おす</li><li>Safari を ひらいて、上の アドレスの 欄に はりつけて ひらく</li><li>共有ボタン →「ホーム画面に追加」（Android は Chrome の ︙ →「ホーム画面に追加」）</li>'
      : '<li>「ひとりで ひらく」で ゲームの ページを ひらく</li><li>iPhone は Safari の 共有ボタン →「ホーム画面に追加」</li><li>Android は Chrome の ︙ →「ホーム画面に追加」</li>';
    page.insertAdjacentHTML('beforeend', `<div class="pome-over" role="dialog" aria-modal="true" aria-labelledby="pomeAddH"><div class="pome-card">
        <div class="pome-card-head"><img class="pome-icon" src="${POME_DIR}art/icons/pome-180.png" alt="" width="60" height="60"><h2 id="pomeAddH">ゲームだけを<br>ホーム画面に</h2></div>
        <p>夕焼けの ポメの アイコンから、ゲームを すぐ ひらけるよ。</p>
        <ol class="pome-steps">${steps}</ol>
        <input class="pome-url" type="text" readonly value="${esc(url)}" aria-label="ゲームの URL">
        <p class="pome-small">${app ? 'うちのこ日和の アプリの 中からは Safari を ひらけないので、コピーして はりつけてね。' : 'ひらけない ときは、URLを コピーして Safari に はりつけてね。'}</p>
        <p class="pome-small">ホーム画面に 追加した ゲームの クリアの きろくは、ここの ぼうけんとは べつに なるよ。</p>
        <div class="pome-btns">${app ? '' : `<a class="btn primary" href="${POME_DIR}" target="_blank" rel="noopener">ひとりで ひらく</a>`}
          <button class="btn${app ? ' primary' : ''}" type="button" data-a="copy">URLを コピー</button><button class="btn" type="button" data-a="ok">とじる</button></div>
      </div></div>`);
    const over = page.querySelector('.pome-over'), inp = over.querySelector('.pome-url'), cb = over.querySelector('[data-a="copy"]');
    inp.addEventListener('focus', () => inp.select());
    cb.addEventListener('click', async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(url); ok = true; } catch(e){}
      if (!ok){ try { inp.focus(); inp.select(); ok = document.execCommand('copy'); } catch(e){} }
      cb.textContent = ok ? 'コピーしたよ' : 'URLを えらんだよ';
    });
    over.querySelector('[data-a="ok"]').addEventListener('click', () => this.addClose());
    try { over.querySelector('.btn.primary').focus({ preventScroll:true }); } catch(e){}
  },
  addClose(){
    const o = this.page && this.page.querySelector('.pome-over');
    if (!o) return false;
    o.remove();
    const b = this.page.querySelector('[data-p="add"]');
    if (b) try { b.focus({ preventScroll:true }); } catch(e){}
    return true;
  },
  close(){
    const page = this.page;
    if (!page) return;
    this.page = null;
    if (this.obs){ this.obs.disconnect(); this.obs = null; }
    document.removeEventListener('keydown', this.onKey, true);
    clearTimeout(this.sizeT); clearTimeout(this.offT);
    removeEventListener('resize', this.onSize);
    removeEventListener('orientationchange', this.onSize);
    if (window.visualViewport) visualViewport.removeEventListener('resize', this.onSize);
    page.remove();   /* iframe ごと（ゲームは pagehide で とまる。クリアした コースは ゲームが もう 書いている） */
    document.documentElement.classList.remove('pome-open');
    try { window.scrollTo(0, this.y); } catch(e){}
    appInert(false);
    const back = this.back && this.back.isConnected ? this.back : $('#actPlay');
    if (back && back.focus) try { back.focus({ preventScroll:true }); } catch(e){}
    /* よこむきの まま とじると おへやが よこむきで 出る（スマホ。たてむき用の 画面）→ うちのこが ひとこと（2026-12-01 オーナー決定。おせわの とちゅう・ねている ときは
       おこさずに トースト）。たてに もどしたら、クリアが ふえていた ときの「おかえり！」を そこで */
    const won = this.clears() > this.before;
    const cheer = () => {
      if (!won || !S || Pet.busy) return;
      Pet.wake(); Pet.wag(1600); hearts(3);
      Pet.say(isCat() ? 'おかえり！ クリア おめでとうにゃ' : 'おかえり！ クリア おめでとう');
    };
    if (!this.flat()) return cheer();
    if (S && !Pet.busy && !Pet.sleeping) Pet.say('スマホを たてに もどしてね', 4000);
    else toast('スマホを たてに もどしてね');
    const mq = matchMedia('(orientation:portrait)');
    const up = () => { if (!mq.matches) return; this.unflat(); if (!this.page) setTimeout(cheer, 400); };
    this.unflat();
    this.upOff = () => { try { mq.removeEventListener('change', up); } catch(e){} };
    try { mq.addEventListener('change', up); } catch(e){}
  },
  /* スマホを よこむきに 持っているか（ひくい よこ長の 画面。パソコン・タブレットの よこ長は ふつうの 形なので 数えない） */
  flat(){
    try { return matchMedia('(orientation:landscape) and (max-height:500px)').matches; } catch(e){ return false; }
  },
  unflat(){ if (this.upOff){ this.upOff(); this.upOff = null; } },
};
{
  /* 「あそぶ」：いままでの シート（ボール・パズル・ラン）に ぼうけん を 足す */
  const base = openPlay;
  $('#actPlay').removeEventListener('click', openPlay);
  openPlay = function(){ base(); PomeUI.addTile(); };
  $('#actPlay').addEventListener('click', openPlay);
  const busy = Nudge.busy;
  Nudge.busy = function(){ return busy.call(this) || !!PomeUI.page; };
  const start = Game.start;
  Game.start = function(greet, away){ if (PomeUI.page) PomeUI.close(); return start.call(this, greet, away); };
}
