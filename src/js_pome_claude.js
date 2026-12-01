/* ===== ぼうけん（ポメと風の帰り道）：Claude版だけ（2026-12-02） =====
 * build.sh の POME_CLAUDE=1 の とき js_pome.js の すぐあとに 入る（ホーム画面版・LINE版には 入らない＝この ファイルを かえても その 2つは かわらない）。
 * 入口・ページ・CSS は js_pome.js・pome.css の まま。build.sh が 入れる 定数は POME_DIR = 'games/pome/index.html'（アーティファクトの 自分の ファイル。
 * フォルダの URL〈games/pome/〉が ひらくかは 確かめられて いないので、ファイルの 名前まで 書く）・POME_ADD = false（「ホーム画面に 追加」は 出さない）。
 * ゲームの 41ファイルは アーティファクトの games/pome/…（build.sh が out/claude/games/pome/ に 写す。publish_files で 出す）。
 * 先に ためしの アーティファクト「うちのこ日和 ぼうけん ためし」（tools/pome/claude_probe/）で、自分の ファイルの iframe・ゲームと 同じ CSP・ES モジュール・
 * .webp・CSS・localStorage・親から 中が 見える ことを オーナーの iPhone の Claude アプリで 確かめた（2026-12-02。6つ とも ○）。
 * Claude版だけの こと：
 * - 「なにで あそぶ？」の ぼうけんの ひとことに 1行：クリアの 記録は この 端末だけ（うちのこ日和の セーブは クラウドに 入るが、ゲームの 記録
 *   pome.courses・pome.clear.<id> は ゲームが この ブラウザに 書く だけ＝ほかの 端末には うつらない。S にも クラウドにも 書かない。2026-12-01 オーナー決定）。
 * - タッチの ない 端末（パソコン）には もう 1行：画面を よこながに・キーボードでも あそべる（ゲームは たてながの わくでは「スマホを横向きにしてね」で とまる。
 *   キーボードは games/pome/input.js＝2026-12-01 診断 P-11）。 */
{
  const add = PomeUI.addTile;
  /* タッチの ない 端末か（パソコン）。ためしで 上書きできる */
  PomeUI.pc = function(){ return !(navigator.maxTouchPoints > 0); };
  PomeUI.addTile = function(){
    add.call(this);
    const sh = $('#sheet');
    if (!sh || !sh.querySelector('[data-play="pome"]')) return;
    const notes = sh.querySelectorAll('.note'), p = notes[notes.length - 1];
    if (!p || p.dataset.pomeHere || p.textContent.indexOf('ぼうけんは') !== 0) return;
    p.dataset.pomeHere = '1';
    p.insertAdjacentHTML('beforeend', '<br>クリアの きろくは、この 端末だけに のこるよ。'
      + (this.pc() ? '<br>パソコンは 画面を よこながに して、キーボード（← → と スペース）でも あそべるよ。' : ''));
  };
}
