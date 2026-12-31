# 画面・おせわのルール・組み立ての注意

**いつ読むか：** `src/head.html`・`body.html`・`home_head.html`・`js_data*.js`・`js_rules.js`・`js_ball.js`・`js_app.js`・`js_features.js`・`js_onboard.js`・`js_home.js`・`sw.js`・`build.sh`・アイコンをさわる前。LINE版だけのファイルは `line.md`、うちのこの絵は `pet.md`。

毎回守る決まりは `CLAUDE.md`、仕様と数値は `docs/PROJECT.md` が正です。ここには、ファイルごとの注意と、直すときに引っかかりやすいところだけを書きます。2026-12-28 に `CLAUDE.md` と `docs/HANDOFF.md` から文をそのまま移しました（「◯回目」は、その注意が生まれた作業の番号）。


## ファイルごとの注意

| 場所 | 中身 |
| --- | --- |
| `src/head.html` | `<title>`、フォント、すべてのCSS（色はトークン＋ダークモード。ダークの ブルーベリーだけ おやつの 絵の 色の 属性 `g[fill="#5A6FC2"][stroke="#33427E"]` で えらんで 明るく する＝`js_data2.js` の `treatIcon` の ブルーベリーの 色を かえたら ここも。2026-12-02。**タイトル画面の 中身の クラスと アニメ〈`.title-logo`・`.title-ring`・`.title-sub`・`.title-paws svg`・`titlePaw`・`.out`〉を かえたら `room3d.css` の あしあとと `js_room3d.js` の `titleIn` も**＝LINE版で 3D を えらんで ある 端末の タイトル。2026-12-10） |
| `src/body.html` | 画面のHTML（ヘッダー、おへや、メーター、下の5ボタン、シート、オンボーディング）。**タイトル画面 `#title`（2026-12-03。ページの いちばん 上・`hidden` なし＝はじめの 1コマから 画面を おおう〈うしろの おへやを 一瞬も 見せない〉。下へ うごかさない・`aria-hidden`）。** **おへやは ななめの 箱庭（2026-12-03）：`.stage` の 中の `#world` に かべ 4まい `#wallL`〈まど〉・`#wallR`〈とけい・写真立て〉・`#wallC`〈ドア〉・`#wallD`〈たな〉（見えるのは 奥の 2まい＝`Room.walls` が `wl`・`wr` を つける。かざりは かべの 中）・ゆか `#floor`・家具・うちのこ・よるの `.shade`。`.stage` に じかに 置くのは トースト・ヒント・虫めがね `#zoomBtn`・`#zoomHint`・回転ボタン `#rotL`・`#rotR` だけ** |
| `src/home_head.html` | ホーム画面版だけの `<head>`（manifest、apple-touch-icon、safe-area） |
| `src/js_data.js` | 犬種・猫種（41種）、毛色スウォッチ、名前候補 |
| `src/js_data2.js` | Lv上限・関係の呼び名、おやつ（犬猫各18）とアイコン、きせかえ（38＋イベント14） |
| `src/js_data3.js` | げい、季節イベント（14。2026-11-27 に もみじがり・としこし・せつぶん・ひなまつり を 足した。期間は かさならない。**足すなら はじまる 前に 出す**＝サーバーの デプロイも。2026-11-28 診断 C3-1。置きものを 足したら 3D の おへやの 形 `src/room3d/decor.js` も）、おみやげ（22）、もようがえ（5カテゴリ）。**おへやの ひろさ `ROOM_SIZES`・`roomSize(lv, pets)` と 家具の データ `FURN`・`furnDefault`・`furnSpot`・`furnClash`・`furnPlace`（2026-12-03 だんかい 2。サーバーの `game.js` にも 入る＝かえたら サーバーの デプロイ）**。**ごはん皿の しゅるい `BOWLS`・`BOWL_BY_ID`・はじめの 皿 `bowlDef`（2026-12-15 多頭飼い。サーバーにも 入る。id は けさない。絵は `js_app.js` の `bowlArt`・3D は `src/room3d/room.js`）** |
| `src/js_rules.js` | おせわのルール `Rules`（画面にさわらない。セーブ `st` を変えて、できごと `ev` を返す）と時計 `Clock`（`now()`・`dayKey()`・乱数）、パズル「おやつならべ」の盤 `Puzzle`（たねと 手順から 再生して クリアと 点数を 決める。2026-11-15）、うちのこランの ほうびと ベスト `RUN`・`Rules.run`（2026-11-22 P3。LINE版の サーバーは P6 から `runStart`・`run`）。LINE版のサーバーでも同じものを使う。**家具を マスに おく `Rules.place`（`/act` の `place`。おへやの ひろさは なかよしLv と 子の 数から〈`roomOf`〉＝画面から うけとらない。2026-12-03 だんかい 2）** |
| `src/js_ball.js` | ボール（あそぶ）の 道すじ `BallPath`（2027-01-01）：ゆかの マスの 上で「円（家具）と かべで はねかえる 折れ線」を いくつも ためして、点（cost）の いちばん 小さい ものを えらぶ。計算だけ＝**DOM・セーブ・乱数に さわらない**（乱数は a・b で うけとる。`tools/ball_test.mjs` が 画面なしで 動かす）。`js_app.js` の `Ball` が、いま ある もの（`Ball.things`）・見て いる むき（`Ball.eye`）を わたして 2D の 絵を ころがす。**家具・おきもの・置きものを 足したり 大きさを かえたら `Ball.SHAPE`（と `tools/ball_test.mjs` の `REAL`）も 見る**（ベッド・皿・うえき・ライトは じかの 数、おきものは `OKI` の `d`・`w` と 絵の たてよこから、季節の 置きものは 1つの 数）→ `node tools/ball_test.mjs`。`play()` の `Math.random` は **1かい けるごとに 2つ・`Act.run('play')` の あと**の まま（`compare_home.py`）。ボールの うごきは `el.animate`（`#world` には 書かない）。とまる ところへ 先に 置いてから うごきを かさねる＝とちゅうで 切れても とまる ところに ある |
| `src/js_app.js` | **タイトル画面 `Title`（2026-12-03。`docs/PROJECT.md` 5章「タイトル画面」：ひらいた ときだけ `boot` が `arm` → `Game.start` が `open`・1.6秒で じどうで おわる・出さない ときは `boot` の さいごの `Title.settle()` が おおいを はずす・出した ときの 場所で 中身を とめる〈`.lock`＝LINE は ひらいた あとに 画面の 高さが かわる。まんなか合わせだけ・`vh` だけで 置かない〉・sessionStorage の しるし `uchinoko-biyori:title`・`Title.on` の あいだ `Modal.next` は またせる。ためしの 道具は 見た しるしを 先に 入れる＝`smoke.py` の `NO_TITLE_JS`。**`Title.t`・`Title.hide`・`TITLE_MS`・`TITLE_FADE`・タイトルの 中身の クラスと アニメ〈`head.html`〉・ひらいた あとの あいさつ〈`Game.start`〉・`idleTick` を かえたら `js_room3d.js` の `open`〜`defer` も 見なおす＝LINE版で 3D を えらんで ある 端末は タイトルを 3D が できる まで のこす。2026-12-10**）。** **ななめの おへや `Room`（2026-12-03。`docs/PROJECT.md` 5章「ななめの おへや」）：ゆかの マス `(u,v)` → `#world` の % `Room.pt`・Lv で ひろがる `ROOM_SIZES`・家具の 場所 `Room.place`・ズームと カメラ `Room.camera`〈`transform` の `scale`。**うごきは `Room.glide`・`Room.fade` が 1コマずつ 数を 入れる＝`#world` に transition・animation を 書かない**（iPhone の Safari が その あいだ 家具を かかなかった。2026-12-03）。だんかいは ぜんたい・中〈はじめ。`Room.midZ`〉・ちかく。中が ぜんたいの 1.45倍に とどかない ときは ぜんたいを とばす＝`Room.wholeStep`〉・回転 `Room.turn`〈向き `Room.r`。マスは おへやの 場所の まま＝`Room.view` が 見た目に なおす・ぎゃくは `Room.cell`。見た目だけ〉・前の おへやの 数との 行き来 `Room.len`・`Room.old`。`Pet.x`・`Pet.y` は `#world` の %＝場所は `BOWL`・`BED`・`WIN`・`OUTFIT_SPOT`・`Room.pt()` で 書く（じかの 数を 書かない＝おへやの 広さで かわる）。ハート・おやつ などを 画面の 点に 置く ときは `stageXY()`**、**ごはん皿 `Bowls`・`bowlArt`（2026-12-15 多頭飼い：家具の「おさら」の 場所に 子の 数だけ かべに そって ならべる・1ぴきめは `#bowl`・2ひきめから `.bowl[data-no]`・ごはんは えらんで いる 子の 皿＝`Bowls.el`・`Bowls.pt`。1ぴきなら 前と 同じ）**、状態 `S`、保存、ペットの動き、おせわの画面（`Act.run` で判定をたのみ、`playEvents` で出す）、シート、引っこし（ファイルだけ＝`saveMoveFile`・`moveSaveHtml`・`moveSaveWire`・`readMoveFile`。中身は 引っこしコード）、`Game.start` |
| `src/js_features.js` | `ensureState`（セーブの移行）、おねがい・おたすけ・おみやげ・イベント・記念日のポップアップ、もようがえ、げい、アルバム、よるの ひとこと `Nudge`（21時から おねがいが のこっていると うちのこが ふきだしで。1日1回）、パズルの画面 `PuzzleUI`（「あそぶ」の `openPlay` から、ページごと うつる `#pzPage`。盤の 大きさは `fit()` が 画面の 高さから。2026-11-16 に 作りなおした）。**家具を うごかす 画面 `RoomEdit`（きせかえ → おへや →「家具を うごかす」。タップ・ひっぱる・やじるしキー。メニュー `#roomEdit` は おへやの わくの 下＝メーターと 下の ボタンの 場所〈ひらいている あいだ `#app.editing` で その 2つを かくす。おへやの 中に 置かない＝おへやが 小さく なる〉。`Act.run('place')`。`ensureState` は `S.room.place` を `furnPlace` で 確かめて だめなら 消す。2026-12-03 だんかい 2）** |
| `src/js_onboard.js` | 写真から迎える流れ、種類・色・名前の編集、起動処理（boot）。**耳・しっぽの えらび方 `SHAPE_PICK`・`Onboard.renderShape`（2026-12-05。「名前・みためを変える」だけ＝はじめての 画面には 出さない。絵の タイル：耳は 正面・しっぽは よこむきの 絵。出すのは その 動物の 見本に ある 形と、その子が 画面を ひらいた ときに もって いた 形・いまの 形。値は `ENUMS` の 中だけ＝セーブの 形・サーバーは かわらない。`ENUMS` の 耳・しっぽに 値を 足したら `SHAPE_PICK` にも。`docs/PROJECT.md` 5章「写真から迎える・みため」）** |
| `src/js_home.js` | ホーム画面版だけのJS（`build.sh` が `js_rules.js` のすぐあとに入れる）。いまは `HomeRescue`：前の きびしいルールで きょう れんぞくが1にもどった子に、おたすけを出しなおす |
| `src/sw.js` | オフライン用のService Worker（`__VER__` はビルド時に置きかわる。`games/` は さわらない＝ぼうけんは とっておかない） |
| `src/build.sh` | 組み立て。`../index.html` と `../sw.js`（ホーム画面版。うちのこランの `../run-<ハッシュ>.js` も）、`out/uchinoko-claude.html`（Claude版の 中身）と `out/claude/`（Claude版を そのまま 出せる 形：`index.html`＝`claude_head.html`＋中身＋`</body></html>`、うちのこランの `run-<ハッシュ>.js`、ぼうけんの `games/pome/`〈41ファイル〉）、`out/line/`（LINE版。本番用＝いちばん上、審査用＝`review/`、開発用＝`dev/` に同じページ。うちのこカードの メッセージに出す `line-icon.png` と、Cloudflare Pages の ヘッダー `_headers` も）を出力。うちのこランの ビルドの スイッチ `RUN_HOME=1`・`RUN_CLAUDE=1`（P5）・`RUN_LINE=1`（P6。LINE版は `out/line/run-<ハッシュ>.js` を いちばん上に 1つ・`RUN_SRC='/run-….js'`・CSP は `line_head.html` の `__RUN_CSP__`）（`_archive/RUN_DESIGN.md` 9章・12章・15章・16章）。ぼうけんの スイッチ `POME_HOME=1`（ホーム画面版に `js_pome.js`・`pome.css`・CSP の `frame-src`。`games/pome/` は 作らない）・`POME_LINE=1`（2026-12-01。LINE版にも 同じ 入口・`games/pome/` を `out/line/games/pome/` に 写す〈41こ そろっているかを `tools/pome/SHA256SUMS` と くらべる〉・CSP の `frame-src`・`_headers` の `/games/pome/*`〈同じ オリジンの 枠だけ・`no-cache`〉）・`POME_CLAUDE=1`（2026-12-02。Claude版にも 同じ 入口と `js_pome_claude.js`・`pome.css`・`games/pome/` を `out/claude/games/pome/` に 写す〈41こ そろっているか〉・`POME_DIR = 'games/pome/index.html'`・`POME_ADD = false`。`POME_CLAUDE=0` なら 前の Claude版と 1バイトも ちがわない）。3D の おへやの スイッチ `ROOM3D_LINE`（2026-12-04。**既定 `1`〈2026-12-05 オーナー決定・2026-12-10 に LINE版の みんなに 出した〉＝LINE版の 3ページ とも**に `js_room3d.js`・`room3d.css`・`ROOM3D_SRC`／`ROOM3D_SRI`・CSP に `room3d-<ハッシュ>.js` の URL（**ホーム画面版・Claude版は 入れない ときと 1バイトも ちがわない**＝かえた あとは くらべる）・`dev`＝開発用の ページ `out/line/dev/index.html` だけ〈2026-12-04 から 2026-12-10 までの 既定。本番用 `/`・審査用 `/review/` の ページは 入れない ときと 同じ〉・`0`＝入れない。`out/line/room3d-<ハッシュ>.js` と `_headers` の 長い キャッシュも。**Cloudflare Pages は main を 既定の 値で ビルドする**＝`js_room3d.js`・`room3d.css`・`src/room3d/` を かえて main に 入れると **LINE版の みんなに 出る**〈出す 前に ためし版で オーナーに 見て もらう〉） |
| `src/icons/` | アイコンの元データ（1024px）と描画スクリプト。LINE用（130px）は `line_icon.js`・`render_line.py` → `line-icon-130.png`。LINE公式アカウントの リッチメニューの 画像（2500×843）は `render_richmenu.py` → `richmenu-2500x843.png`（2026-11-27。リンクは 本番用の LIFF URL） |
| ルートの `index.html` `sw.js` `manifest.webmanifest` `*.png` `run-*.js` | 公開ファイル（ビルド結果なので手で直さない）。`games/pome/` も 公開（キットが もと。直した ぶんは `tools/pome/CHANGES.md`） |

JSは1つの `<script>` に `build.sh` の順でつなげられます。`const HOME = true/false` で、ホーム画面版とClaude版の差を切り替えます。LINE版は `HOME = true` に `js_line.js` を足したものです（`docs/PROJECT.md` の10章）。

## CSP（くわしい書き方）

- **CSP。** ホーム画面版は CSP で、`index.html` の中のスクリプト1つと、うちのこランの ゲームの ファイル（`run-<ハッシュ>.js`。URL を パスまで・`integrity` つき）と Google Fonts だけを読みこめます（ハッシュと URL は `build.sh` が入れるので、`index.html` を手で直すと動かなくなります。ヘッドレスの ためしでは `page.wait_for_function` が とめられるので `smoke.poll` を つかう）。`onclick="…"` や `javascript:` は使わず `addEventListener` で書きます。外から読みこむものを足すときは `src/home_head.html` の CSP と `src/sw.js` もそろえ、`tools/smoke.py` で CSP の違反が0件か確かめます。iframe は ぼうけんの フォルダ（`frame-src` は `HOME_ORIGIN` の `games/pome/` だけ。`build.sh` が `__POME_CSP__` に 入れる。LINE版は `LINE_ORIGIN` の `games/pome/` と、Cloudflare の `_headers` で その フォルダだけ 同じ オリジンの 枠に 入れて よい）。

## 外から来た値・正規表現

- **`numOf(v)`・`cleanText(v)`（D-5・D-6）：** 外から 来た 値を 数・文字に する ときは これで（`Number(v)`・`String(v)` を じかに つかわない）。`js_pet.js` の 絵の 行より 上＝`game.js` にも 入る。`Persist.readSave` は 読む たびに `ensureState` を 写しで ためす。
- **名前などの短い文字は `cleanText(v, max)`**、**表の ID を見るときは `hasId(表, id)`**。
- 正規表現に 日本語の文字を そのまま書かない。正規表現の うしろ読み（`(?<!…)`）・`Object.hasOwn` も 古い iPhone で 止まるので 使わない。

## 画面と見た目

- **色：** 文字と地の色の差は ふつう 4.5・大きい 3 より大きく。文字でない 部品（スイッチなど）は 3 より大きく。`tools/smoke.py` と `--dark` が 数える。小さい ピンクの文字は `--berry-ink`、ミントの ボタンの文字は `--on-mint`、バッジは `--badge`。文字は 11px 以上。
- **改行と見た目：** 画面ぜんたいが `keep-all＋anywhere`。新しい文にも 文節の スペースを入れ、`tools/linebreak.py`（`--line`）で 0件か、スマホ幅のスクリーンショットで 目で確かめてから push。せまいところの名前は `softName()`。`linebreak.py` の フォントは `cd tools/fonts && npm install`。
- **天気の もよう（N-1）：** 天気ごとに `@keyframes`（`fallSnow`・`fallPetals`・`fallLeaves`）。もようの 大きさか うごく 長さを かえる ときは、1周で 1まいずつ 自分の 高さ（はばも、よこに うごかすなら）の 倍数に する（`smoke.py` の `WEATHER_JS` が 数える）。
- **ポップアップの うちのこ（N-2）：** `.mpet .pet-svg{overflow:visible}`。高い きせかえや 上に はねる 体勢を 足したら `smoke.py` の `POPUP_PET_JS`（チワワ・うさぎのみみ・ばんざいの はねた いちばん 上）で カードから 出ないか。
- **`appInert(on, page)`（C2-4）：** ページごと うつる 画面を 足したら これで `#app` を とめる（`inert` の ない Safari の フォーカスの しめだし つき）。
- **うしろを 止める（P-4）：** `head.html` の `html:is(.pz-open,.run-open,.pome-open) .stage *{animation-play-state:paused}` と `js_app.js` の `canGesture`・`idleStep`（`/\b(run|pome)-open\b/`）。ページごと うつる 画面を 足したら しるしの クラスを この 2か所に。`.stage` の 中の アニメの おわり（`animationend`）を まつ コードを 書く ときは、うしろで 止まる ことを 考える（いまは 1つも ない）。
- **なでなで（`#pet`）と LINE の 下スワイプ：** `petStill`（`touchstart`・`touchmove` の `preventDefault`）を はずさない。`#pet` の 中に ボタンや リンクを 足すと 指の `click` が 来ない（タッチを とめているので）。`smoke.py` の「なでる（指）」が 見る。
- `index.html` は CSP のハッシュつきなので、手で直さず `sh src/build.sh` で作る。
- 組織 Y-s-Apps のほかの Pages サイトとは、セーブとキャッシュを共有する。LINE版は `y-s-apps.github.io` に置かない。

## パズルの画面と、よるのひとこと

- **パズルの 画面（`PuzzleUI`。2026-11-16）：**
  - 重なりの 順：はじめての画面 40 ＜ **`.pz-page` 45** ＜ シート 50 ＜ ポップアップ 70。ひらいている あいだ `#app` は `inert`（`#sheetWrap`・`#onboard` は `#app` の となりなので さわれる）。`Game.start` は ひらいていたら とじる。`Nudge.busy` は `PuzzleUI.page` も 見る。
  - **おくる 前に `Act.blocked()` を 見る。** `Act.run` は つながっていないと 端末の ルールで 数えてしまう（`Act.remote` が `null`）ので、LINE版で サーバーを とおさない 記録を 作らない（P4-1。`line_e2e.py` 22b・22d）。番号 `rid` は `start()` で 1つ 作り、おくりなおしも 同じ（22c）。
  - うごきの とちゅうの `await sleep` の あとは かならず `live()`（`tok` と `page`）を 見る。
  - 大きさは `fit()` が px で 入れる（`--pz-s`・`--pz-pet`。`aspect-ratio` に たよらない）。盤が 264px（1マス 44px）より 小さく なる 画面は `.tight`（たてに スクロール）。うちのこの ところが 150px より ひくいと `.low`（うちのこを 左、ふきだしを 右）。
  - ページの `touchstart`（ボタン いがい）・`touchmove` は `preventDefault`（`passive:false`）。盤は タッチの イベント、マウス・ペンは ポインターの イベント、キーボードは `click`（タッチの 700ms あとまでは 見ない）と やじるし。Esc は `document` の **キャプチャ**で 見る（シート・ポップアップが ひらいている あいだは なにも しない）。
  - `innerHTML` に 入れるのは 決まった 文・`renderPet`・`treatIcon`・数に した 値だけ（サーバーの 返事は `n()` で 数に）。ふきだしは `textContent`。文を 足したら `linebreak.py --only puzzle`（`--line --height 603` も）。Claude版には `[hidden]` の 決まりが ないので `.pz-end[hidden]{display:none}` を 消さない。
  - Claude版の パズルは `smoke.py --claude` が とおらないので `python3 tools/linebreak.py --claude --only puzzle --only play` で 確かめる。
- **よるの ひとこと（`Nudge`）：** 1日1回は 端末の `uchinoko-biyori:nudge-day`（消してよい キー）。時刻は `Clock.hour()`（LINE版で つながっているときは `lineServerClock` が 日本時間に する）か 端末の時計。セーブは かえない。LINE版で サーバーを まつ あいだは **`Act.blocked()`（知らせを 出さない）で 見る**。`Act.waiting()` は ポップアップ・トーストも 出すので、だまって 見たい ところで つかわない（F3-1）。`smoke.py` が 21時の まねで 確かめる（`Clock.hour = () => 21`）。ふきだしは `white-space:nowrap` なので、ひとことは 14文字くらいまで。

## 季節イベントを足す・かえる

- **季節イベント（36回目）：** イベントは `js_data3.js` の `EV(id, ja, from, to, gift, treat, decor, hello)`（期間は かさならない＝`rules_test.mjs` が はしを 見る）。プレゼントの きせかえは `EVENT_WEAR`＋`js_wear.js` の kind（あたまは よこむき・うしろも 自動）、おやつの 絵は `js_data2.js` の `treatIcon`、おへやの かざりは `js_features.js` の `SEASON_DECOR`（`g:[形, 色]` と おきもの `item`）、天気は `weatherOf`。**データは サーバーとも 共通＝かえたら `build_server.py` → `line_e2e.py` → push → `--pin` → デプロイ**。`line_e2e.py` は ためしの 日が イベントの 期間だと はじまりの お知らせが 出るので、ボタンを おす 前に `close_popups`。
