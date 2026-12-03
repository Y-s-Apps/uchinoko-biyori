# 引き継ぎメモ（いまの状況）

このファイルは、チャットのいちばん最後に毎回まるごと書き直します。次のチャットは、ここを読めば続きから始められます。オーナーは、更新のたびにプロジェクトナレッジのGitHubを「同期」し、作業ごとに新しいチャットへ移ります（`CLAUDE.md` の作業の流れ 7）。

- 最終更新：2026-12-03 22時ごろ（**タイトル画面の 直し 2＝出した ときの 場所で 中身を とめる〈オーナーの 動画：LINE で 一瞬 上下に うごく〉＝main `491f39c`・Claude版 バージョン51 を 本番に 出した**。オーナーには 伝えた＝LINE で もう いちど 見て もらう。**だんかい 2〈家具を マスに おく〉の ためし版も 出しなおして〈バージョン3〉 オーナーに 見て もらっている**＝ブランチ `claude/project-thread-qg0sl2`〈`509a1bc`。main `491f39c` まで 合わせて ある。ためしは ぜんぶ 通った〉。よければ 本番へ＝サーバーの デプロイも）。その 前：2026-12-03 21時すぎ（**タイトル画面の 直し＝はじめの 1コマから 画面を おおう〈オーナーの 動画：タイトルの 前に おへやが 一瞬 映る〉＝main `e8b5af7`・Claude版 バージョン50 を 本番に 出した**。オーナーには 伝えた＝iPhone で もう いちど 見て もらう）。その 前：2026-12-03 20時半ごろ（**ななめの おへやの スレッド：ズームの「中」と 回転ボタン＝main `862528e`・Claude版 バージョン47〈13時ごろ〉、タイトル画面＝main `9e395f3`・Claude版 バージョン49〈20時すぎ〉を 本番に 出した**。だんかい 2〈家具を マスに おく〉は ブランチ `claude/project-thread-qg0sl2` で つづき）。その 前：2026-12-03 18時半ごろ（**並行の スレッド「引っこしをファイルだけにする」：引っこしを ファイルだけに して 本番に 出した＝main `a0bcec4`・Claude版 バージョン48**＝下の「並行の スレッド」）。その 前：2026-12-03 12時ごろ（**48回目：ななめの おへや だんかい 1 を 本番に 出した＝main `4906f2b`・Claude版 バージョン46。だんかい 2〈家具を マスに おく〉は 作業ブランチ `claude/project-thread-qg0sl2` に 下書き＝まだ 本番に 出していない。下の「直近のチャットでやったこと」**）。その 前：2026-12-02 19時半ごろ（**19時に オーナーから「することは 他に ない？ 次で いい ものは 新しい チャットの はじめに 聞く ように 記録して」→ いま する 作業は なし。下の「つぎの チャットの はじめに オーナーに きく こと」に まとめた**。**47回目：ぼうけんは 3つの 版で「完成」**〈オーナーの iPhone の Claude アプリ：よこむきに なって あそべた・クリアの きろくも のこった＝直す ところ なし。ゲームの 中の 文（P-12）は そのまま＝オーナー決定〉**＋小さな のこり 2つ：ヨークシャーテリアの 2D の 絵を「せなかだけ ブルー」に・ダークの ブルーベリー。** **3つの 版が かわった**（絵と CSS だけ。おせわの ルール・セーブ・サーバーは かわらない＝デプロイ なし）。46回目は ぼうけんを Claude版に、45回目は LINE版に
- リポジトリ：`Y-s-Apps/uchinoko-biyori`（組織 Y-s-Apps）。ホーム画面版：https://y-s-apps.github.io/uchinoko-biyori/
- **ホーム画面版の公開中の版（2026-12-03 22時ごろ・タイトル画面の 直し 2）：`sw.js` のキャッシュ名 `uchinoko-6296423e59`**（main `491f39c`。`index.html`・`sw.js` の md5 は `c94b0e6c…`・`a204093b…`。**本番の ページを pg_net で 読んで 手元と 同じ**。LINE版 `/`・`/review/` も `238bc85f…` で 同じ＝Cloudflare Pages も 出た。サーバーは かわらない＝`build_server.py --check` 同じ）。ためし：smoke（ふつう・`--line --android-inset 48`・`--claude`・`--dark`・`--size 375x667`・`--fresh`）0・`compare_home.py` おなじ・`pome_check.py --app` 32/32 PASS・`line_e2e.py` all passed・タイトルの ためし（ホーム・LINE・Claude・375x667・ダーク。**画面の 高さを ＋34・−60 に かえても 中身が うごかないか** を 足した）。`linebreak.py` は 回していない（文は かわらない）。**わかった こと：LINE（iPhone）は ページが 出て 2コマ ほど あとに ページの 高さを 下の セーフエリアの ぶん のばす**＝ひらいた すぐ あとに 見せる ものを 画面の まんなか合わせ・`vh` だけで 置くと 1コマ ずれる（タイトルは `Title.show` が px で とめる）。オーナーの 動画は ffmpeg で コマに して 見た（色は HDR で うすく 出る＝`ImageOps.autocontrast` で 見やすく）。
- **Claude版（2026-12-03 22時ごろ・タイトル画面の 直し 2）：バージョン51**（version `1796302834-3390`。出す 前に バージョン50 の `index.html`〈sha256 `d218f7e2…`・575,250 バイト〉が 前に 出した 中身と 同じ・あたらしい 中身との ちがいは タイトルの 18行だけ なのを 確かめた。ほかの 42ファイルと 権限・contract 0.2.73 は そのまま）。
- **ためし版（だんかい 2・家具を マスに おく）：https://claude.ai/artifact/JWhxs5FYjFz8FjSWpHDiiP は バージョン3**（version `1796302923-3b25`。ブランチ `509a1bc` の ビルドから `tools/room_try.py`。権限なし＝引っこしの ファイル保存は ここでは うごかない）。
- **ホーム画面版の公開中の版（2026-12-03 21時すぎ・タイトル画面の 直し）：`sw.js` のキャッシュ名 `uchinoko-fa52b054ee`**（main `e8b5af7`。`index.html`・`sw.js` の md5 は `7d5606bd…`・`ad7190e3…`。**本番の ページを pg_net で 読んで 手元と 同じ**。LINE版 `/`・`/review/` も `c143db47…` で 同じ＝Cloudflare Pages も 出た。サーバーは かわらない＝`build_server.py --check` 同じ）。ためし：smoke（ふつう・`--claude`・`--fresh`・`--dark`・`--line --android-inset 48`）0・`compare_home.py` おなじ・`pome_check.py --app` PASS・`line_e2e.py` all passed・タイトルの ためし（ホーム・LINE・Claude・375x667・ダーク。JavaScript なしの ページでも 5秒で おおいが きえるか も）。`linebreak.py` は この 直しでは 回していない（文は かわらない。タイトル画面を 入れた ときに 3つの 版で 0）。**気をつけること：よる（21時すぎ）に `smoke.py --line` を 回すと、ぼうけんの「よこむきの まま とじた ひとこと」の 確かめが うちのこの ひとりごと（「そろそろ寝よっか」）と かさなって 1回 おちる ことが ある**（もう いちど 回すと 通る。タイトルとは かかわりない。ためしの 側で ひとりごとを 止めるのが よい＝まだ 直していない）。
- **Claude版（2026-12-03 21時すぎ・タイトル画面の 直し）：バージョン50**（version `1796299649-5c34`。前の バージョン49 は 自分が 出した 版＝そのまま 通った。ほかの 42ファイルと 権限・contract 0.2.73 は そのまま）。
- **ホーム画面版の公開中の版（2026-12-03 20時すぎ・タイトル画面）：`sw.js` のキャッシュ名 `uchinoko-d63e0443e6`**（main `9e395f3`。`index.html`・`sw.js` の md5 は `87d07378…`・`71798162…`。**本番の ページを pg_net で 読んで 手元と 同じ**。LINE版 `/`・`/review/` も `e1fc0604…` で 同じ＝Cloudflare Pages も 出た。サーバーは かわらない）。その 前の `862528e`（ズーム・回転）は `uchinoko-0236fb025e`・`5d7fe61b…`・`839ca5ba…`・LINE版 `ddf00eb2…`（これも 本番と 同じなのを 確かめた）。
- **Claude版（2026-12-03 20時すぎ・タイトル画面）：バージョン49**（version `1796296459-9f59`。出す 前に バージョン48〈`5f92bfd1…`〉の 中身が main `6234ae8` の ビルドと 同じ・ちがいは タイトル画面の 行だけ なのを 確かめた。ほかの 42ファイルと 権限・contract 0.2.73 は そのまま）。
- **ホーム画面版の公開中の版（2026-12-03 18時半・引っこし）：`sw.js` のキャッシュ名 `uchinoko-c1a26c6eb5`**（main `a0bcec4`。`index.html`・`sw.js` の md5 は `19d28eb1…`・`f02e2ec1…`。**本番の ページを pg_net で 読んで 手元と 同じ**。LINE版 `/` も `59d09f06…`・規約 `16872c04…`・ポリシー `56599fcd…` で 同じ＝Cloudflare Pages も 出た）。下の 行は 48回目の 記録（その あとの `862528e`〈ズームの「中」・回転ボタン〉の 記録は まだ）
- **Claude版（2026-12-03 18時半・引っこし）：バージョン48**（version `1796290387-f882`。`index.html` 565,481 バイト・sha256 `5f92bfd1…`・ほかの 42ファイルと 権限〈db の ルール・user・sample・downloads〉・contract 0.2.73 は そのまま。前の バージョン47〈version `1796270564-040a`＝`862528e`〉の 中身が `862528e` の ビルドと 同じなのを 確かめてから、48回目の 出し方で 出した）
- **ホーム画面版の公開中の版（48回目・2026-12-03）：`sw.js` のキャッシュ名 `uchinoko-b1e456e523`**（main `4906f2b`＝ななめの おへや だんかい 1。`index.html`・`sw.js` の md5 は `ad7eb6e2…`・`60318a67…`。**本番の ページを pg_net で 読んで 手元と 同じ**〈`execute_sql` の `net.http_get` → `net._http_response` の `md5(content)`。48回目は 止められずに 通った〉。GitHub の deployments は `github-pages` が `4906f2b`・「pages build and deployment」成功）。下の 行は 47回目の 記録
- ホーム画面版の公開中の版：`sw.js` のキャッシュ名 **`uchinoko-7e52ea48ec`**（47回目 `ce5d559`。手元の `index.html`・`sw.js` の md5 は `aa75e8d1…`・`978a5c68…`。GitHub の deployments は `github-pages` が `ce5d559`・「pages build and deployment」成功。**本番の md5 は 読めていない**＝下の「気をつけること」47回目）。**ぼうけんの ゲームは `games/pome/`**（https://y-s-apps.github.io/uchinoko-biyori/games/pome/ 。41ファイル。**47回目は かえていない**。キットと ちがうのは `campaign.js`・`render.js`・`style.css`・`input.js`・`game.js`＝`tools/pome/CHANGES.md`・`SHA256SUMS`）。おせわの 結果は 前と 同じ（`compare_home.py` おなじ）
- **Claude版（48回目・2026-12-03）：https://claude.ai/artifact/AwQ68i8D2TL3L2vfC9Bnqs は バージョン46**（ななめの おへや だんかい 1。version `1796265849-8a19`・ファイル 43こ＝`index.html` sha256 `ab51acbf…`〈553,825 バイト〉・ほかの 42ファイルは 前と 同じ・権限〈db の ルール・user・sample・downloads〉と contract 0.2.73 は そのまま）。**48回目から 出す 道具が かわった＝`Artifact` の publish（`url` に この URL・`file_path` に 中身 `src/out/uchinoko-claude.html` の 写し。`capabilities`・`contract`・`files` は はぶく＝ほかの ファイルと 権限は のこる）。道具が `src/claude_head.html` と 同じ 1行目で 包む＝のった `index.html` は `src/out/claude/index.html` と 中身が 同じで、さいごの 改行の 場所だけ ちがう（`…</script>\n\n</body></html>`。だから sha256 は 手元の `3b46bc7d…` と ちがう。くらべる ときは 1行目 531バイトの あとの 中身を `uchinoko-claude.html` と）。** 出す 前に：`list`（`scope: files`）で 前の 版が 記録どおりか → `read`（`path: index.html`）で 手元の 前の ビルドと 同じか → publish（はじめは「見ていない」と ことわられて ちがいが 出る → ちがいが ぜんぶ 自分の 直しなのを 確かめて もう 1回）。下の 行は 47回目の 記録（前の 道具 `publish_files` の 出し方）
- Claude版：https://claude.ai/artifact/AwQ68i8D2TL3L2vfC9Bnqs は**バージョン45**（47回目＝ヨークシャーテリア・ダークの ブルーベリー。version `1796159919-d2b1`・seq 45・ファイル 43こ＝`index.html` sha256 `c5947d10…`〈534,309 バイト〉・`run-d92dc9775d54.js` は そのまま〈`d92dc977…`〉・ぼうけんの `games/pome/…` 41ファイルも そのまま〈`list_files` の sha256 が 前と 同じ〉。権限〈db の ルール・user・sample・downloads〉は そのまま。出す 前に `list_files` で バージョン44 が 記録どおり〈`c571808c…`・531,937 バイト〉で、HEAD から 作りなおした `index.html` と 同じ sha256 なのを 確かめ、あたらしい `index.html` との ちがい〈38行＝ぜんぶ 47回目の 直し〉を 読んだ）。**出し方：** `sh src/build.sh` が `src/out/claude/` に そのまま 出せる 形（`index.html`＝いまの 版と 同じ 1行目 `src/claude_head.html`＋中身＋`</body></html>`、`run-<ハッシュ>.js`、`games/pome/`〈ルートの 写し〉）を 作る → `publish_files`（slug は UUID `507aa3eb-87ee-4ddc-80e3-61638a697f56`。短い id は ことわられる。`base_version` は `get_artifact` の version。**files は かわった ものだけ**〈patch。ふだんは `index.html` だけ・`games/pome/` を 直した ときは その ファイルも＝`as` は `games/pome/…`〉、`capabilities`・`contract`・`title` は はぶく。ランの ゲームが かわって 名前が かわったら 前の `run-*.js` を `remove`）。出す 前に `list_files` の sha256 が 記録と 同じか 確かめる。**ゲームの ファイルを 出す ときは、その チャットで 出す ファイルを ぜんぶ 読んでから**
- **ためしの アーティファクト「うちのこ日和 ぼうけん ためし」（45回目）：https://claude.ai/artifact/RMWrQSJJPTHnp6LjXLEBj6** （slug `c538999d-a3fb-47a0-bee3-430159244ee9`・version `1796136571-cfd2`・自分だけ）。**役目は おわった**（46回目：オーナーの iPhone の Claude アプリで 6つ とも ○ → Claude版に 入れた）。記録として のこしている（`delete_artifact` は オーナーが たのんだ ときだけ）。もとは `tools/pome/claude_probe/`
- ためしの アーティファクト「うちのこ日和 P5 ためし」：https://claude.ai/artifact/G6JjwCoMcYMZ96pctVrYQF （slug `7a36bb48-06ef-452f-8c27-c7e849d00828`。ほんものとは べつ。セーブの キーは `uchinoko-p5test:`、ためしの 子「ためし」、db だけ 宣言）。**2026-11-27 オーナー決定：のこす**（`delete_artifact` は オーナーが たのんだ ときだけ）
- **LINE版の画面（48回目・2026-12-03）：main `4906f2b` で Cloudflare Pages 成功。本番の `/`・`/review/`・`/index.html` を pg_net で 読んで md5 `9321c8e8…`＝手元の `src/out/line/index.html` と 同じ**（ランの ファイル・ぼうけん・`_headers`〈`0ed24259…`〉・ポリシーは そのまま。サーバーは かわらない＝api は version 33 の まま）。下の 行は 47回目の 記録
- LINE版の画面：Cloudflare Pages（main の push で自動ビルド。**47回目 `ce5d559`：手元の ビルドの md5 は 本番用・審査用・開発用 `dc120c87…`**〈Cloudflare の チェックは「Deployed successfully」。本番の md5 は 読めていない〉、ランの ファイル `/run-d92dc9775d54.js` は そのまま、ぼうけんの ゲームは `/games/pome/`〈41ファイル＝ルートの `games/pome/` の 写し。そのまま〉、`_headers` も そのまま〈`0ed24259…`〉。配信は brotli。`LINE_CFG.oaId` に `@370iymyw`）
  - 本番用 https://uchinoko-biyori.pages.dev/ 、審査用 https://uchinoko-biyori.pages.dev/review/ 、開発用 https://uchinoko-biyori.pages.dev/dev/ （同じページ。ひらいた場所で LIFF ID をえらぶ）
  - ヘッダー（`_headers`）：ぜんぶ（`/*`）に `Referrer-Policy: no-referrer`・`X-Content-Type-Options: nosniff`・`Content-Security-Policy: frame-ancestors 'none'`・`X-Frame-Options: DENY`。**`/games/pome/*` だけ `frame-ancestors 'self'`・`X-Frame-Options: SAMEORIGIN`・`Cache-Control: no-cache`（45回目。同じ オリジンの 枠＝うちのこ日和の ページの iframe に 入れる ため）**
  - LIFF URL：開発用 https://miniapp.line.me/2012410263-cuCI7vQS ／審査用 https://miniapp.line.me/2012410264-JD4WhzAb （審査担当者だけ）／本番用 https://miniapp.line.me/2012410265-PutgsCLS （未認証なので URL を知っている人は開ける）
  - チャネルID：開発用 `2012410263`・審査用 `2012410264`・本番用 `2012410265`
  - プライバシーポリシー https://uchinoko-biyori.pages.dev/privacy.html ・利用規約 https://uchinoko-biyori.pages.dev/terms.html （ポリシーは **2026-12-02 改定〈ぼうけんの クリアの 記録は 端末だけ〉**＝本番の ページで 改定日と ぼうけんの 1行を 確かめた）、お問い合わせフォーム https://forms.gle/aywxktpPZettxFSS7
- LINE版のサーバー：Supabase のプロジェクト「uchinoko-biyori」（`ftakgswltcavwixqxpzi`、東京、組織 `Yuthy's` の無料プラン）。Edge Function `api` は **MCP の version 33**（2026-12-01 44回目＝診断 D-5。**45回目・46回目・47回目は かわらない**＝`build_server.py --check` 同じ・デプロイ なし。`index.ts` は sha256 `f9149651…`〈88,404 バイト・71,165 文字〉、`deno.json` は `game.js` を `b3420de` に 固定〈`numOf`・`cleanText`〉。`get_edge_function` の 結果を python で 手元と くらべて 2つとも 同じ・`/health` は 200・errors 0・`notifyMonth` ok・セッションなしの `/save`・`/act`〈`{"type":{"toString":1}}`〉は 401 `nosession`。デプロイは 1回で とおった）。`js_pet.js` の 絵（`renderPet`・`renderPetSide`・`renderPetBack`）を かえても `game.js` は かわらない＝デプロイ いらない（`build_server.py --check` で 確かめる）。**イベント・きせかえ・おやつの データ（`js_data2.js`・`js_data3.js`）や `ensureState` を かえたら `game.js` が かわる＝デプロイ**
- **cron の 関数 `app.notify_kick()`：2026-11-19 に `notify_cron_retry` で 置きかえた**（21:05 は とちゅうで 止まった回も。`pg_get_functiondef` の md5 `4fd92ef1…`）
- 表：`app` スキーマに members・line_accounts・sessions・saves・cards・save_backups・day_quota・error_counts・chores・notify_runs
- **cron：** pg_cron 1.6.4、ジョブ `uchinoko-notify`（**`0,5 12 * * *`＝日本時間 21:00 と 21:05**。`select app.notify_kick()`。21:05 は 21:00 の回が とどかなかった・ことわられた日だけ 動く）。**2026-11-15 21:00 に はじめて 予定どおり 自分で 動いて 1通 とどいた**（`made 12:00:00 UTC`・`done 12:00:21`・`sent 1`・`failed 0`。21:05 は 送らない。オーナーが LINE で 見た）
- 役：`uchinoko_api`（`app` の表だけ。サーバーは この役で つないでいる）
- Storage：バケット `cards`（公開・PNG だけ・1MB まで、ポリシーなし）。カードは 全員で 1500まい まで
- サーバーを起こす：GitHub Actions（`.github/workflows/keepalive.yml`、cron `23 18 */3 * *`＝日本時間 3:23 ごろ、数時間 おくれることがある）。`/health` の `errors`（10以上で 失敗）と `notifyDays`（止まった日が あれば 失敗）を 見る。11-17 の回は 失敗（11-16 の 回を 見つけた）→ **11-20 の回（9:43）は 成功に もどった**（24回目に `gh api …/actions/workflows/keepalive.yml/runs` で 見た）。つぎの 予定は 11-23 3:23 ごろ
- Secrets：`ANTHROPIC_API_KEY`・`LINE_CHANNEL_SECRET`（開発用）・`LINE_CHANNEL_SECRET_2012410264`・`LINE_CHANNEL_SECRET_2012410265`・`APP_DB_PASSWORD`・`LINE_MESSAGING_TOKEN`
- 本物の DB（2026-11-28 9時半・デプロイの あと）：`/health` の errors 0・よるの おしらせ 11-25〜27 は 3日とも おわった・`notifyMonth` ok。
- 本物の DB（2026-11-16 5時半）：**会員 1人＝だいず（本番用。11-16 5:10 に 取りこみ。よるの おしらせ オン・れんぞく 36日・スタンプ 36）**。カード・ひかえ・Storage の `cards` は 0件。`app` の 表に anon・authenticated の 権限は 0。エラーの 数 0。**だいずは 本物の 会員なので、ためしで セーブを さわらない**（`execute_sql` で 書きこまない。読むときも 名前・数だけ）
- LINE公式アカウント「うちのこ日和」（ベーシックID `@370iymyw`、Messaging API の プロバイダー「Y's Apps」、応答メッセージ・Webhook オフ）。ミニアプリの 友だち追加オプション・デフォルトの公式アカウントも 設定ずみ
- LINE Developers：Scope は `openid` だけ。「シェアターゲットピッカー」は 有効。認証審査は まだ申請しない（未認証でリリース → 個人事業主 → 申請）
- 診断レポート（約束①）：https://claude.ai/artifact/8kuQtwwyAD9RJ42PPy7GU6 （42こ・さいごのチェックの 17こ ぜんぶ 片づいた。「認証審査の 前の 包括的な 診断（2026-11-27・Opus 5.5）」の さいごに 39回目の「直し（2026-11-28）」。**いちばん うしろの 章が「完成の 前の 包括的な 診断（2026-12-01・Fable 5.2）」＝段階0〜11。一覧と 直す 順番は 段階11・W6 の 案と 数字は 段階2・Claude版と LINE版への 入れ方は 段階9**。**その うしろに「直し（2026-12-01）」＝44回目に 直した もの・そのままの もの・実機で 見る こと**）
- LINE版の計画書：https://claude.ai/artifact/AgKkCkHCsWAywKGV6VFxwK
- オーナーの事情（約束②で使う）：claude.ai の このプロジェクトの資料 `claude/owner-notes.md`（非公開）


## 並行の スレッド「3Dのおへやをアプリに入れる」（2026-12-03 夜〜04 未明。Fable 5.2。**作業用の ブランチ `claude/project-thread-2eojbl` だけ＝main と 本番は かわっていない**）

- **オーナー決定（順に）：** 見本（だいずの 3D と おへや。https://claude.ai/artifact/1PND2uhME5qKAm9Saoav32 ）に「めちゃくちゃいい！！！」→ カード「実装するなら、どこまで 入れる？」→ **「ぜんぶ 入れる 計画で 進める」**（41種・きせかえ・げい まで）／量を へらす 手は「完成度が 変わらないなら あり」／「（2D に もどせる 切りかえ つき）これは 実装しよう」／**「今回は LINE版に 反映できれば 👌」**（ソーイの 読み：めあては LINE版だけ＝ホーム画面版・Claude版の ビルドは 1バイトも かえない。オーナーに そう 伝えた）／カード「3D に するのは うちのこだけ？ おへやも まるごと？」→ **「おへやも まるごと 3D に する」**。**main に 出す 前に オーナーに きく**（ソーイの 約束。main に push すると Cloudflare Pages が LINE版を ビルドしなおす）。
- **だんかい 1（土台と だいず）＝ブランチに できた。** 中身は `docs/PROJECT.md` 5章「3D の おへや」・設計は `docs/ROOM3D_DESIGN.md`・ファイルは `CLAUDE.md` の 表（`src/js_room3d.js`・`src/room3d.css`・`src/room3d/`・`src/room3d_bundle.js`・`tools/room3d/`）。**セーブ `S`・ルール・サーバーは かえていない**（`build_server.py --check` 同じ）。`js_app.js`・`js_features.js`・`head.html`・`body.html` も かえていない。
- **ブランチの コミット：** `138ea77`（設計）→ `cf4c5f3`（3D の 部品と まとめる 道具）→ `10993b7`（アプリに つなぐ・`ROOM3D_LINE`・`try.py`）→ `23e4fc0`（きめを さげた しゅんかんの まっ白を 直す・じどうの ためし）→ `2aebec8`（書類）→ `e72a1a1`（**main `d37ba78`＝タイトル画面の 直し 2 を とりこんだ**。かさなったのは `docs/PROJECT.md` の 更新履歴の 先頭だけ）→ この 記録の コミット（**3ページ とも 入れた 形で 見つけた 直し**＝`build.sh` の CSP の たしかめ・WebGL 2 の 下見を アプリが はじまった あとに まわす〈端末の キー `room3d-gl`〉・**家具を うごかす との そなえ**・`smoke.py` の ためしを 足した・この 引き継ぎ）。
- **スイッチ `ROOM3D_LINE`（`src/build.sh`）：** `0`（**既定**）・`dev`（LINE版の `/dev/` だけ）・`1`（LINE版の 3ページ とも）。**既定の ビルドは main の ビルドと 1バイトも ちがわない**（べつの 作業ツリーで main `d37ba78` を ビルドして `index.html`・`sw.js`・`src/out/` の 97ファイルを まるごと くらべた）。`dev` の ときは `/`・`/review/` の ページに `room3d` の 文字が 1つも 入らない（`smoke.py` が 見る）。
- **ためし版（オーナーの iPhone 用）：https://claude.ai/artifact/KkudokETcodNPNMCegzyxx** （「うちのこ日和 3D ためし」。2026-12-04 2時半ごろ バージョン1。`python3 tools/room3d/try.py` → `smoke-out/room3d-try/index.html` と `room3d-f3000dbf7c91.js` を `Artifact` の publish で〈`file_path` に `index.html`・`files` に js・権限なし〉。Claude版の 中身＋見本の 子「ためしのこ」＋3D＋「おへやの ひろさ」の ボタン。その ページの 中だけの セーブ＝クラウド・LINE・だいずには つながない。出しなおす ときは 同じ `file_path` で publish〈べつの チャットからは `url` に この URL〉）。
- **ためしの けっか（この 記録の コミットの 木で。2026-12-04 3時半〜4時。ぜんぶ 終了コード 0）：** ① **開発用だけ（`ROOM3D_LINE=dev`）：** 本番用・審査用の ページ・ホーム画面版・Claude版は main `d37ba78` の ビルドと 同じ／`smoke.py --line --android-inset 48` ページエラー 0（3D：ボタン・ひとこと・絵が 出る・きめを さげても きえない・ごはん・虫めがね・回転・指で まわす・なでる・ランの あいだ・子が かわる・2D に もどす・ひらきなおす・こわれた ファイル・WebGL が つかえなく なった・WebGL なし・下見は 1回だけ）／`--line --dark` 0／`linebreak.py --line --only room3d` 0／`line_e2e.py` all passed。② **3ページ とも（`ROOM3D_LINE=1`）：** ビルド ○（はじめは CSP の たしかめで 止まった → 直した）／`smoke.py --line --android-inset 48` 0（タイトル画面は じどうで 2.1秒。直す 前は 8.5秒）／`linebreak.py --line`（room3d・toast・room）0。③ **既定（`0`）：** `index.html`・`sw.js`・`src/out/` が main の ビルドと 1バイトも ちがわない／`smoke.py`（ホーム画面版）0／`smoke.py --line` 0／`compare_home.py` おなじ・`build_room3d.mjs --check` ok（1つ 前の 通し＝`e72a1a1`。その あと 入力は かわっていない）。**まだ：** `ROOM3D_LINE=1` での `line_e2e.py`（みんなに 出す とき）・家具の ブランチと 合わせた 形の 通し。
- **だんかい 1 で まだの もの（オーナーに 伝えた）：** ①「3D」ボタンが 出るのは ポメラニアンだけ。② きせかえは くびの マフラー 3つ（`scarf_tri`・`scarf_red`・`scarf_brown`）だけ 3D に 出る＝ほかは えらべるが 3D には 出ない（2D に もどすと 見える）。③ げい・しぐさの いくつかは 近い うごきで 代わり。④ 季節の 置きものは クリスマスツリーだけ 立体（ほかは 2D の 絵の 板）。⑤ **iPhone での 見え方・かるさ・でんちは 作業環境では 見られない**（3D は SwiftShader）。
- **オーナーに 見て もらう こと（ためし版）：** おへやの 右下の「3D」→ 3D に なるか／指 1本で なぞると ぐるっと まわるか・2本で ズーム／ごはん・おやつ・なでなで・きせかえ（マフラー）が 3D の まま できるか／うごきが かくかく しないか・スマホが あつく ならないか／もう いちど「3D」で 2D に もどるか。
- **つぎ：** ① オーナーの 声（ためし版）を 直す。② **カード「3D を LINE の 開発用の ページに 入れる？」の 答え**（下の「LINE版への 入れ方」）。③ だんかい 2＝だいずを さいごまで（のこりの きせかえ 49〈くび・あたま・かお〉・体勢・しぐさ 13・げい 10・イベントの かざり 14）→ だんかい 3＝41種（ねこも）・さいごの 診断・LINE版で みんなに（`ROOM3D_LINE` の 既定を `1`）。
- **LINE版への 入れ方（オーナーが OK した とき）：** `src/build.sh` の `ROOM3D_LINE` の 既定を `dev` に（1行）→ main を とりこむ → `node tools/room3d/build_room3d.mjs --check` → `ROOM3D_LINE` なしで `sh src/build.sh`（＝`dev`）→ **`index.html`・`sw.js`・`src/out/claude/`・`src/out/line/index.html`・`src/out/line/review/index.html` が main の ビルドと 同じ**（ふえるのは `src/out/line/dev/index.html` の 中身・`src/out/line/room3d-<ハッシュ>.js`・`_headers` の 1行）→ `smoke.py --line --android-inset 48`・`--line --dark`・`linebreak.py --line`・`line_e2e.py`・ふつうの `smoke.py` → main に push → Cloudflare Pages の 成功 → 本番の `/`・`/review/` の md5 が 前と 同じ・`/dev/` と `/room3d-<ハッシュ>.js` が 手元と 同じ（pg_net）→ オーナーに 開発用の LIFF URL https://miniapp.line.me/2012410263-cuCI7vQS を 伝える。**開発用の ページでも 会員は 同じ＝だいずが 出て、おせわは 本物**（サーバーと DB は 3つの チャネルで 同じ。3D は 見え方だけで セーブ・ルール・サーバーに さわらない）。`src/room3d_bundle.js`（約 600KB）は ナレッジに 入れない（オーナーへの「Sync now」の おねがいは もう しない＝上の 48回目の 記録）。
- **気を つける こと：**
  - **家具を マスに おく スレッド（ブランチ `claude/project-thread-qg0sl2`。オーナーが ためし版を 見ている）と かさなる。** 2026-12-04 に `c970eb6` と ためしに 合わせた：かさなり（conflict）は 0。**先に main に 出た ほうへ、あとの ほうが 合わせて ためしを 通しなおす**（むこうの スレッドに 1回 伝えた）。**3D の がわの そなえは もう 入れた**（`src/js_room3d.js`・`src/room3d.css` だけ。その しくみが ない 版では なにも おこらない）：(1) 3D に 入る とき（`Room3D.start`）に 2D の カメラの とちゅうの うごき `Room.camR`・`Room.fadeR` を とめる。(2) 家具を うごかす あいだ（`.stage.editing`）は 2D に もどして「3D」ボタンと ひとことを かくし、おわったら 3D に もどす（`held()`・`stage` の クラスを 見る `MutationObserver`）。(3) 虫めがねの `Room.wholeStep` は 3D では つかわない。家具の 場所は 2D の 家具の `left`・`top` を `Room.cell` で 読むので、うごかした 家具は そのまま 3D に 出る（`smoke.py` の `room3d_checks` 6b が `RoomEdit` の ある 版だけ 見る）。**合わせた 形での 通しは これから**（この コミットの あと）。
  - **3D の ためしは SwiftShader**（1こま 100〜200ms）：`smoke.py` の `room3d_checks` は「うちのこが とまるまで まつ」「同じ 処理の 中で 絵の 点を 読む」形に してある。重い 3D の ためしを 2つ 同時に 走らせない（時間で 落ちる）。
  - **3D の 絵を かえたら** `node tools/room3d/build_room3d.mjs`（`src/room3d_bundle.js` と ファイル名の ハッシュが かわる）→ ためし版も `try.py` で 作りなおして 出しなおす（`files` の 名前が かわる＝前の `room3d-*.js` は `files` で `null` に）。
  - **雪・雨・花びらの 日**（季節の かざりが オンで 天気が ある）は 3D が 毎こま ちかく 描きつづける＝でんちが へりやすい。だんかい 2 で 見なおす。
  - LINE版の CSP の まま 3D が うごく（違反 0）：写真立ての イラスト・まどの けしきは `data:` の SVG を 絵に する（`img-src` に `data:` が ある）。3D の ファイルは URL を パスまで・`integrity` つき。

## 並行の スレッド「引っこしをファイルだけにする」（2026-12-03 夕方。Fable 5.2）

- **オーナー決定：** 点検の スレッドの カードで「ファイルだけにする」（「引っ越しコードは いつも 失敗してて ファイルは 成功するから ファイルのみに 絞っても いいかも」）＋ソーイの カード「メモに とっておいた 前の コードを 貼りつける 受け取り口は のこす？」→「なくす（ファイルだけ）」。**コードの コピー・貼りつけは もどさない**（`CLAUDE.md` 守ること・`docs/PROJECT.md` 5章「引っこし・バックアップ」）。
- **かわった こと（3つの 版）：** 引っこしの シートは［ファイルで保存］と［ファイルからえらぶ］だけ・はじめての画面は「引っこしファイルで受け取る」・「この端末に ほぞんできませんでした」は その場で 保存・LINE版の「データを けす」の 前と「この端末に とっておいた子」も ファイル。保存できたと わかる ときだけ「保存しました」（ダウンロードは「はじめました…たしかめてね」）。**LINEの 中で 共有の メニューが ない 端末（Android の LINE など）は ボタンを 出さずに「この 端末の LINEでは、ファイルを 保存できません。」**＝オーナーは その 端末からは 持ちだせなくて よいと 決めた（本サービスを 終える ときは べつの 道を 用意する＝規約 第8条。`docs/PROJECT.md` 10章）。LINE版の 取りこみ（`/import`）に 写真の控えを おくらない（点検 2）。同じ ファイルの えらびなおし（点検 8）。規約・ポリシーは 改定日 2026-12-03（おしらせは 出さない）。
- **かえていない もの：** 中身の 形（`UCHINOKO2`・`UCHINOKO1` も 読める）・セーブ `S`・ルール・サーバー（`build_server.py --check` 同じ＝デプロイ なし）。
- **出した もの：** main `a0bcec4`（ためしを ぜんぶ 通した あと：`smoke.py` ふつう〈1回目は よこむきの まま とじた ひとことが うちのこの ひとりごとと かさなって 落ちた＝前から ある 競争。やりなおしで 0〉・`--dark`・`--fresh`・`--line --android-inset 48`・`--claude` ページエラー 0、`linebreak.py` ホーム・`--line`・`--claude` 0、`line_e2e.py` all passed、`build_server.py --check` 同じ）→ GitHub Pages「pages build and deployment」成功 → 本番の ページを pg_net で 読んで 手元と 同じ（上の 行）→ Claude版 バージョン48（`index.html` だけ。はじめは「見ていない」と ことわられて ちがい 10こ＝ぜんぶ この 直し → もう 1回）。サーバーは かわらない（デプロイ なし）。
- **オーナーに 見て もらった こと：** iPhone の LINE と ホーム画面の アプリで［ファイルで保存］→ 共有の メニュー →「ファイルに保存」→ ほかの 版で［ファイルからえらぶ］。→ **2026-12-03 20時 オーナーから「大丈夫そう」＝この スレッドは 完了**（Android の「保存できません」の 1行は 確かめて いない）。
- **ためしの 道具：** `tools/smoke.py` の `move_checks`（ホーム画面版・LINE版の ゲスト）と `--claude` の H、`tools/linebreak.py` の `move_*`・`ob_import_err`・`failnotice_*`・`move_line_*`、`tools/line_e2e.py` の 5・6（`/import` に 写真の控えが 入らない）・11・12b・17。共有の メニューの まねは `smoke.py` の `MOVE_SHARE_JS`（ヘッドレスの Chromium には `navigator.share` が ない＝LINE版の e2e は ふだん「保存できません」の 形になる）。

## 直近のチャットでやったこと（2026-12-03、48回目：ななめの おへや。プロジェクトの スレッド「ななめの おへや」。Fable 5.2）

- **オーナーから：**「いまの おへやも いいけど、ななめ上から 見下ろした イマドキの ゲームみたいに」（参考の 画像 2まい＝構図だけ。絵・キャラクター・UI は まねない）→ 見本 6（`tools/room_sample/`）→ **案 B（見た目を ななめに ＋ 家具を マスに おける）** → 見本への 声（角が 切れる → 拡大縮小・うちのこが 大きい → 小さめ／Lv で ひろく・フレンド機能は 記録＝`docs/PROJECT.md` 9章）。**オーナーの 大事に している こと：UI・セキュリティが 特に。でも ぜんぶの 項目が 大事（わすれない）。**
- **だんかい 1（見た目・ズーム・Lv で ひろがる）＝本番に 出した。** 中身は `docs/PROJECT.md` 5章「ななめの おへや」。セーブ `S`・ルール・サーバーは かえていない。ためし版 https://claude.ai/artifact/JWhxs5FYjFz8FjSWpHDiiP （`tools/room_try.py`）を 見て もらってから、カード「出す。家具も つづける」で 出した（はじめの 返事「BではなくAで」は 2とおりに 読めたので、出す 前に カードで もう 1回 きいた）。
- **出した もの：** main `4906f2b` → GitHub Pages・Cloudflare 成功 → 本番の ページの md5 が 手元と 同じ（上の 行）→ Claude版 バージョン46 → この 記録の コミット。出す 前に `4906f2b` を べつの 作業ツリーで ビルドしなおして 同じ・`smoke.py` 4とおり エラー 0。
- **だんかい 2（家具を マスに おく）＝作業ブランチ `claude/project-thread-qg0sl2` に 下書き（main には まだ）。** できている もの：データ `FURN`・`furnDefault`・`furnSpot`・`furnPlace`・`furnClash`・`ROOM_SIZES`・`roomSize`（`js_data3.js`）、ルール `Rules.place`（`js_rules.js`。`/act` の `type:'place'`・`id`・`at:[u,v]`／`id:'reset'`。おへやの ひろさは なかよしLv から＝画面からは うけとらない）、`ensureState` が おかしな `S.room.place` を 消す・`carryExtras` に `stats`、画面 `RoomEdit`（きせかえ → おへや →「家具を うごかす」。タップ・ひっぱる・やじるしキー・「もとの ばしょに」・「おわる」）、サーバー `index.ts` の `/act` が `at` を とおす、ためし（`rules_test.mjs`・`smoke.py` の `room_checks`・`tools/server/api_test.ts`）。**のこり：** ためしを ぜんぶ 通す・指の ひっぱりを 確かめる・書類（PROJECT.md 5章・6章・CLAUDE.md）・ためし版の 更新 → オーナーに 見て もらう → main に 出す（**サーバーの デプロイが 要る**＝`game.js` が かわる。CLAUDE.md の 順で）。
- **オーナーが LINE版で 見た 声（2026-12-03 11:55）→ 直して 出した：**「いい感じだけど」① ズームの「中」を もう少し 引きに して はじめの 見え方に（起動時が さみしい）→ 虫めがねは ぜんたい → 中 → ちかく、「中」は .36・高さが おさまる ところまで（`Room.midZ`）、はじめと 前の 形の おぼえは「中」から。② 回転ボタン（左右に 90° ずつ）→ 左下に `#rotL`・`#rotR`、かべを 4まいに（ドア `#wallC`・たな `#wallD` を 足した）、`Room.turn`・`Room.view`・`Room.cell`・`Room.walls`。向きは 端末に おぼえる（`uchinoko-biyori:room-rot`）。セーブ・ルール・サーバーは かえていない。`tools/smoke.py` の `view_checks`。③ **タイトル画面**（オーナーから。カードで「じどうで すすむ」＝ひらくと ロゴと うちのこが 1〜2秒 出て じどうで おへやへ・タップで とばせる）→ **作って 出した（main `9e395f3`・Claude版 バージョン49）**：`Title`（`js_app.js`）・`#title`・sessionStorage の しるし `uchinoko-biyori:title`（1つの セッションに 1回）・うちのこが いる ときだけ・ポップアップと あいさつは またせる。`tools/smoke.py` の `title_checks`、ほかの ためしの 道具は 見た しるしを 先に 入れる（`docs/PROJECT.md` 5章「タイトル画面」）。**iPhone での 見え方は オーナーに 見て もらう**（まだ 声は ない）。
- **オーナーへの 報告に「Sync now」の おねがいは もう 入れない**（2026-12-03 コーディネーターから：オーナーに「この プロジェクトでは もう 押さなくて よい」と 案内ずみ）。
- **まだ 見られて いない：** iPhone の Safari での だんかい 1 の 見え方（ななめの かべの にじみ・ズームの なめらかさ・2本指）＝オーナーに 見て もらう。

## その前（2026-12-02 5時〜7時、47回目：ぼうけん「完成」＋小さな のこり。Fable 5.2）

- **オーナーの 実機の 結果（はじめの メッセージ）：** Claude版の ぼうけん（スマホの Claude アプリ）＝**よこむきに なった・あそべた**、クリアの きろく（とじて ひらきなおした あと）＝**のこった**、パソコン＝見ていない。つぎに して ほしい こと＝**「完成まで」**。
- **オーナーに 1回 きいた（2つ）：** ①「完成まで」は どこまで → **小さな のこりも 片づける**（ぼうけんの しあげに くわえて、2D の ヨークシャーテリアを「せなかだけ ブルー」に・ダークの ブルーベリー）。② ゲームの 中の 文（漢字が 多い。P-12）→ **そのまま**。
- **ぼうけん：3つの 版で「完成」。** Claude版は 直す ところ なし（Claude版だけの すき間・ひとことの 書きかえは いらなかった）。パソコンの 1行は そのまま のこした（パソコンは 見ていない。手元の ブラウザでは キーボードで うごく）。`docs/PROJECT.md` 2章・5章「3つの 版で 完成」・7章。ゲーム（`games/pome/`）・入口（`js_pome.js`・`js_pome_claude.js`・`pome.css`）は かえていない。
- **ヨークシャーテリアの 2D の 絵（`src/js_pet.js`）：** `backOnly(c)`＝`c.body !== c.main && c.chest !== c.body && c.paws !== c.body` の 子（41種では ヨークシャーテリアだけ）は、からだの 色を せなか・わき・おしりだけに して、おなか・あしは 頭の 色（`lc`）。正面（おなかの だ円・前あし・ふせる／おねだり／かく／けづくろいの あし）・よこむき（おなかの だ円・あし。てまえの うしろあしの つけねは からだの 色）・うしろ（立つ・あるく ときの あし）。はじめは「むね・足先が 頭の 色」で えらんだが、みための へんこうで「口もと・おなか」の 色を かえると あしが ブルーに もどって しまうので、「むね・足先が からだの 色で ない」に した。**ほかの 40種は 1文字も かわらない**（41種 × きせかえ 53 × 3つの むき＝6,519とおりの SVG を 前の 版と 文字で くらべて、ちがうのは ヨークシャーテリアの 159とおりだけ）。絵の 行より 下＝`game.js` は かわらない（`build_server.py --check` 同じ）。見本の 画像（まえ／あたらしい）を チャットに 出した。
- **ダークの ブルーベリー（P5-4。`src/head.html`）：** ダークの ときだけ 実 `#6C82D8`・ふち `#8FA2EA`（ライトは そのまま）。絵の データ（`js_data2.js` の `treatIcon`）は サーバーとも 共通なので かえず、色の 属性 `g[fill="#5A6FC2"][stroke="#33427E"]` で えらぶ。おへやに 出る おやつ（`.treatpop`）は そのまま。`tools/smoke.py` が おやつの シートで ブルーベリーの 色を 見る（ライト・`--dark`）。
- **書類：** `docs/PROJECT.md`（2章・5章「おやつ」「ぼうけん」「写真から迎える・みため」・7章・8章）・`CLAUDE.md`（`head.html`・`js_pet.js` の 行）。8章は 13,500字ほど（15,000字の めやすの 内）。
- **ためし（さいごの ビルドで。ぜんぶ 順に 1つずつ）：** `build_run.mjs --check` 同じ・`smoke.py`（ホーム画面版）・`--dark`・`--line --android-inset 48`・`--claude` page errors 0・`compare_home.py` おなじ・`pome_check.py`（照合・語の 検査・Node の ためし）ぜんぶ PASS・`--app` 32こ・`--app --line --size 852x349` 30こ・`--app --claude` 30こ PASS・`line_e2e.py` all passed・`build_server.py --check` 同じ・ビルド結果の `node --check`（3つの 版）・`poses.py`（下の「気をつけること」）・`linebreak.py`（ホーム画面版 342場面・`--line` 397場面・`--claude` 342場面 × 375・390px）ぜんぶ 0。スクリーンショットも 目で 見た（ダークの おやつの シート・パズルの 盤・おへや・ヨークシャーテリアの 体勢 17場面）。**していない：** `--fresh`・`--size`・`poses.py --dark`・`pome_check.py --touch`・`--hard`・`run_shots.py`（どれも かえていない ところ）。
- **出したもの：** main `ce5d559`（GitHub Pages「pages build and deployment」成功・deployments の `github-pages` は `ce5d559`、Cloudflare Pages「Deployed successfully」）→ Claude版 **バージョン45**（version `1796159919-d2b1`。`list_files`：43ファイル・`index.html` の sha256 と 大きさが 手元と 同じ・ほかの 42ファイルは 前と 同じ）→ この 記録の コミット。**本番の ページの md5 は 読めていない**（pg_net の `execute_sql` が 作業環境の 確認で 止められ、`WebFetch` は 承認まちで とどかなかった）。

## その 前の 前（2026-12-02 2時半〜3時、46回目：ぼうけんを Claude版に。Fable 5.2）

- オーナーの iPhone で LINE版の ぼうけん・よこむきの まま とじた ひとこと・カードの 1行は「よい」、ためしの アーティファクトは 6つ とも ○ → **Claude版に ぼうけんを 入れた（main `7016882` → Claude版 バージョン44）**：`build.sh` の `POME_CLAUDE=1`（入口 `js_pome.js`・`js_pome_claude.js`・`pome.css`、`POME_DIR = 'games/pome/index.html'`・`POME_ADD = false`、`games/pome/` を `src/out/claude/games/pome/` に 写す）、新しい `src/js_pome_claude.js`（「クリアの きろくは、この 端末だけに のこるよ。」・パソコンの 1行）、アーティファクトに ゲームの 41ファイル（出す 前に ぜんぶ 読んだ）。ホーム画面版・LINE版・サーバーは 1バイトも かわらなかった。道具：`smoke.py --claude` の G・`pome_check.py --app --claude`・`linebreak.py --claude`。くわしくは `docs/PROJECT.md` 8章「2026-12-02（つづき 7）」・5章「Claude版に 入れた」と この ファイルの git の 履歴（`b991db0`）。

## それより 前（45回目まで）

- 45回目（ぼうけん「完成」→ LINE版。main `97b1e09`。`POME_LINE=1`・`_headers`・`line_head.html`・ポリシーに 1行〈改定日 2026-12-02〉・よこむきの まま とじた ひとこと・キーボード〈P-11〉・D-4・ためしの アーティファクト）・44回目（診断の 直し。W6 を 1 → 2 → 2 → 3・天井の 見せ方・P-1〜P-4・D-5・D-6。main `b3420de`・api version 33・Claude版 バージョン43）・43回目（完成の 前の 包括的な 診断。21こ＝高0・中2・低9・情報10）・42回目（実機の 結果・診断の プロンプト）・41回目（ぼうけんを ホーム画面版に・N-3）・40回目より 前は、`docs/PROJECT.md` 8章・`_archive/HISTORY.md` と この ファイルの git の 履歴に。診断レポートは 上の 箇条書き（一覧は 段階11・LINE版と Claude版への 入れ方は 段階9 と 追記）。

## つぎの チャットの はじめに オーナーに きく こと（2026-12-02 19時 オーナーから）

**ソーイは、作業の 前に 下を 1回で きく**（オーナーが プロンプトに 書いて いなくても。きく ときは 1つずつ「見た／まだ／気に なる」で 答えられる 形に。日付が まだ 来ていない もの・もう 答えが 出た ものは とばす）。47回目の おわりの 時点で **ソーイが いま できる 作業は ない**＝どれも「オーナーが 見る」か「その 日が 来てから」。

1. **47回目に 出した もの（見た？）：** だいずは いままで どおりか（LINE版・ホーム画面版）／ダークモードで おやつの シート・パズルの ブルーベリーが 見わけやすいか／ヨークシャーテリアの「せなかだけ ブルー」（見本の 画像の ほかに アプリで 見たか・気に なる ところ）。**本番の ページの 中身が 手元と 同じかは ソーイが 読めていない**（下の「気をつけること」47回目。19時に `WebFetch` を もう 1回 ためしたが 承認が とどかなかった。デプロイは GitHub Pages・Cloudflare とも 成功）＝オーナーが アプリを ひらきなおして ダークの ブルーベリーが かわっていれば 反映されている。
2. **お父さんの よるの おしらせ（保留 0）：** サーバーは 11-29・11-30 に お父さんへ おくっている。お父さんの LINE に とどいたか、オーナーは お父さんに きけたか（12/5 23時の リマインドは 39回目の チャットに とどく＝新しい チャットでも ソーイから きく）。あわせて 12/1 からの クリスマスの 雪（保留 0 の リマインド）も 見たか。
3. **Claude版の パソコンの ぼうけん（保留 9）：** 見たか（ひとことの 1行・よこながで タイトル・キーボード）。見ない ままで よければ そのまま。
4. **お父さんの LINE の ぼうけん（保留 9）：** スマホを よこに して はじまったか（いそがない）。
5. **12/26 からの としこし（保留 1）：** 12/26 より あとの チャットなら、はじまったか・気に なる ところ。
6. **オーナーの 手で（いそがない）：** GitHub の Code scanning の 14こ を とじたか（2026-12-03 0時半 オーナーが 見て 14こ。下の「次にやること」）／個人事業主の 申請（べつの プロジェクト）→ 認証審査の 申請の 時期／LINEヤフー広告の 申しこみ（保留 7）。うごきが あれば 教えて もらう。
7. **つぎに して ほしい こと。** きまっている 作業は ない。「あとで・そのまま」に してある もの（P5-3・P5-5・P5-6、ぼうけんの P-6・P-7・P-8）は オーナーが 言った ときだけ。


## 保留・オーナーの判断待ち（つぎのチャットのはじめに）

0. **お父さんの よるの おしらせ（のこり 1つ）。** お父さんは 11-27 21:01 に オンに した。21時に きょうの おねがいが のこっている 日だけ とどく（ぜんぶ かなえた 日・14日 ひらいていない 日は とどかない）。とどかない ときは：お父さんが 公式アカウント（`@370iymyw`）を 友だちに しているか・ブロックしていないか・その日 おねがいが のこっていたか。サーバーは `select day, made_at, used_at, done_at, sent, skipped, failed, note from app.notify_runs order by day desc limit 3;`（だれかは 出ない。`sent` の 数だけ）。
   - **11-28 23時の 確かめ（39回目の チャットの 予約）：** その日 21時の 回は ふつうに おわったが `sent` 0・`skipped` 2＝お父さんも オーナーも その日の おねがいを ぜんぶ かなえていたので だれにも おくらなかった（決まり どおり）。お父さんの `notified_on` は まだ null（一度も おくっていない）。お父さんの 子の 名前も だいず。ためすには お父さんに おねがいを 1つ のこして 21時を まってもらう。
   - **リマインド（39回目の チャットに 予約。そのチャットに とどく）：** 12/1 8時（クリスマスの 雪）・**12/5 23時（お父さんに よるの おしらせが とどいたか。オーナーの たのみで 1週間後）**・12/26 8時（としこし）。新しい チャットに うつっていても、オーナーから この 3つの 結果を きく。
   - **11-29・11-30：** サーバーは 21時に お父さんへ おくった（`notify_runs` の `sent` 1・お父さんの `notified_on` 11-30）。**12-01 4時：オーナーは まだ お父さんに きいていない**（12/5 23時の リマインドで きく）。
1. **12/26 から としこし（オーナーは「その時に 見る」）。** みかんのぼうし・みかんゼリー・こたつと みかん（こたつも N-3 の `floorItem`）。おかしければ `1567b54`（季節イベント。**サーバーも かわっている**ので もどすなら `deno.json` も 前に して デプロイ）を `git revert`。**12/1 からの クリスマスの 雪は なめらか（2026-12-01 オーナー＝N-1 の 実機 OK）・ツリーも ゆかに のって 見える。**
2. **うちのこラン：完了（2026-11-28）。** 「そのまま」の 一覧と これから さわる ときの 決まり（ランキングを 足すなら R1-4・R2-3 を 見なおす・Dependabot の PR は 手で マージしない）は `docs/PROJECT.md` 5章「うちのこラン」の おわり（記録は `_archive/RUN_DESIGN.md` 18章）。
3. **お父さんの 確かめ（2026-11-28 9時の 返事）：** ① 公式アカウントの「あそぶ」から ひらく → OK（トーク画面から いけた）② 名前や 毛の色を かえても もどらない → OK ③ ランを 1本 → おもくない ④ おへやの うごき → OK ⑤ よるの おしらせ → これから ⑥ Android なら 下の すき間 → OK（または 関係ない）。
4. ためしの アーティファクト「うちのこ日和 P5 ためし」（slug `7a36bb48-06ef-452f-8c27-c7e849d00828`）は **のこす（2026-11-27 オーナー決定）**。見本 5（slug `81f73f8f-…`）・見本 4（slug `11962d6f-…`）・見本 3（slug `fc7cec86-…`）・見本 2 も 記録として のこしている。
5. **済み（47回目）：** 2D の 絵の ヨークシャーテリアを「せなかだけ ブルー」に した（`src/js_pet.js` の `backOnly`。`docs/PROJECT.md` 5章「写真から迎える・みため」）。**オーナーは 見本の 画像を 見た だけ**＝アプリの 中で 見て 気に なる ところが あれば つぎの チャットで（もどすなら `backOnly` を `() => false` に する だけ）。AI が 読んだ 子（LINE版・Claude版）で「からだの 色が 頭と ちがう・むねと 足先は からだの 色で ない」子も 同じ 見え方に なる（3D は 前から そう）。
6. **（あとで・情報）** P5-3 シートを いちばん上で 下に 引くと LINE の 最小化、**P5-4 ダークで ブルーベリーが 見わけにくい → 済み（47回目）**、P5-5 高さ 500px より ひくい 画面は パズルが たてに スクロール、P5-6 `smoke.py --claude` は パズルを とおらない。包括的な 診断で「直さない」に した もの（C1-1・C1-2・C1-5・C2-2・ランの「そのまま」）は 下の 表。C8-4（個人事業主に なった あとの ポリシーの 提供者の 書き方）は 個人事業主に なったら 専門家に（約束②の 別プロジェクト）。
7. **（オーナーが 決める・いそがない）LINE版の 広告。** 2026-11-28 オーナーから「収益化の ひとつとして 広告も 考えている。申しこみが まだ なので 記録だけ」。しらべた ことと 入れる ときに かえる もの（ポリシー・規約・`LineNotice`・CSP、5章の「広告の 入口は ありません」）は `docs/PROJECT.md` 10章「メモ（2026-11-28、広告）」。はじめるのは オーナーが LINEヤフー広告の ネットワークパートナーに 申しこんで サイト審査に 通ってから（未認証でも 出せる）。**つぎに 何かを 実装・チェック する ときに、この メモも あわせて 見なおす**（2026-11-28 オーナー。LINE の 広告の ページが かわっていないか・あたらしい 実装が メモの「そのまま 守る こと」「置き場所の 案」と ぶつからないか）。
8. **ぼうけん（ポメと風の帰り道）：3つの 版で「完成」（ホーム画面版 2026-12-01 → LINE版 → Claude版 2026-12-02＝47回目に オーナーの iPhone の Claude アプリで あそべた・きろくも のこった）。** P-12（ゲームの 中の 文は 漢字が 多い）は **そのまま（47回目 オーナー決定）**。のこりの「そのまま」は P-6・P-7・P-8（`docs/PROJECT.md` 5章「3つの 版で 完成」）。
9. **ぼうけんの 実機の のこり（どれも いそがない）：**
   - **Claude版の パソコン：** オーナーは 見ていない。「あそぶ」→「ぼうけん」の ひとことに パソコンの 1行・ウィンドウを よこながに すると タイトル・← → と スペースで うごくか（はじめに ゲームを 1回 クリック）。おかしければ `src/js_pome_claude.js` の 1行だけ はずす（ホーム画面版・LINE版は かわらない）。
   - **LINE版：** オーナーの iPhone は「よい」（46回目）。のこりは お父さんの 端末（よこむきに なるか。Android なら 帯の 高さと 下の すき間が ちがう）。
   - 広告・課金と いっしょに つかう 前に、キットを 作った AI サービスの 利用規約と 専門家（`docs/PROJECT.md` 5章「出どころ」・10章の 広告の メモ）。
- おたすけ：ホーム画面版は1日おき。LINE版は「前回から7日」。
- ホーム画面版の だいずは 控えとして のこっている（正本は LINE版）。

## 次にやること

- **48回目（2026-12-03）の つづき：** ① オーナーが 本番の ななめの おへやを iPhone で 見る（ホーム画面の アプリは ひらきなおすと 更新。LINE版・Claude版も ひらきなおす。見る こと：かべの ななめの 線が にじまないか・虫めがねと 2本指の ズームが なめらかか・だいずは いままで どおりか〈Lv で おへやの ひろさが かわる〉）。② だんかい 2（家具を マスに おく）を 作業ブランチで しあげる → ためし版で 見て もらう → オーナーの OK → main ＋ サーバーの デプロイ ＋ Claude版。③ その あと フレンド機能の 設計（`docs/PROJECT.md` 9章。安全を 先に）。

- **オーナーが 見る（47回目に 出した あと）：** 3つの 版とも かわった（絵と 色だけ）。ホーム画面の アプリ（だいずの 控え）は ひらきなおすと 更新される。LINE版は ひらきなおす。Claude版 https://claude.ai/artifact/AwQ68i8D2TL3L2vfC9Bnqs も ひらきなおす。

  | 見る こと | めやす |
  | --- | --- |
  | だいず（LINE版・ホーム画面版） | **いままでと 同じ**（ポメラニアンの 絵は 1文字も かわっていない。おせわ・セーブも そのまま） |
  | ヨークシャーテリア（見たい とき） | チャットに 出した 見本の 画像の とおり：おなかと あしが 頭の 色・せなか・わき・おしりが ブルー。アプリで 見るなら Claude版や ホーム画面版の 控えで プロフィールの みための へんこう → 種類で えらぶと 上の 小さな おへやに 出る（見たら「これでOK」を おさずに **「もどる」**＝だいずは かわらない） |
  | ダークモード（スマホの 設定が ダークの とき） | おやつの シート・パズルの 盤の ブルーベリーが 見わけやすいか（ライトは 前と 同じ） |
  | Claude版の パソコン（できれば・いそがない） | 保留 9 |
  | 前からの のこり | 12/26 からの としこし（保留 1）・お父さんの よるの おしらせ（保留 0。12/5 23時）・お父さんの LINE の ぼうけん |

- **つぎの チャット：** はじめに 上の「つぎの チャットの はじめに オーナーに きく こと」を 1回で きく → オーナーの つぎの たのみ（ぼうけんは 完成。いま きまっている 作業は ない）。気に なる ところが あれば その 直し。
- **（オーナーの 手で・いそがない）** GitHub の Code scanning の **14こ** を とじる（誤検知。そのままでも 害は ない）。**2026-12-03 0時半 オーナーの 画面で 14こ＝ソーイが コードを 見なおした：** ①「Insecure randomness」12こ（#76〜#87）＝`src/run_bundle.js` と その 写し `run-d92dc9775d54.js`（同じ ファイル）の 中の Three.js の `Math.random()`（3D の 部品の 番号・ランダムな 向き。合いことばや 本人確認には つかっていない）。②「Incomplete URL substring sanitization」#2＝`tools/server/api_test.ts:1226`（ためしが メッセージに ミニアプリの URL が 入っているかを 見る 行）。③ 同じく **#88（あたらしい。45回目の `tools/pome_check.py:272`）**＝ためしの 道具が「ページが どの ホストと 通信したか」を 記録する 行。②③は アプリにも サーバーにも 入らない。とじ方：一覧の いちばん 上の チェック → Dismiss →「False positive」（②③は「Used in tests」でも）。ランの ゲームを 作りなおして ファイル名が かわると ①は また 出る。**ソーイからは とじられない**（作業環境の GitHub の 権限で Code scanning の API は 403）。
- 認証審査の 申請は **時期 未定**（個人事業主に なってから。申請の 日に 補足資料の 文を 画面と もういちど くらべる＝4 に ぼうけんを 足した）。認証審査を申請したら：審査は1〜2週間、「審査中」は 画面とサーバーを 変えない。

### つぎの チャットに 貼る プロンプト

新しい チャット（プロジェクト「uchinoko-biyori」の 中）に、下を 貼る（【　】は 書ける ときだけ。空でも ソーイが はじめに きく）。

```
うちのこ日和の つづきです。前の チャット（47回目）で ぼうけんが 3つの 版で「完成」に なり、ヨークシャーテリアを せなかだけ ブルーに・ダークの ブルーベリーを 直して もらいました。
GitHub の Y-s-Apps/uchinoko-biyori を push できる 形で つないで、CLAUDE.md・docs/PROJECT.md・docs/HANDOFF.md を 読んでから はじめてください。

・はじめに、HANDOFF の「つぎの チャットの はじめに オーナーに きく こと」を 1回で きいてください。
・つぎに して ほしい こと（あれば）：【…】
・進め方：CLAUDE.md の 作業の流れ。LINE版だけ・Claude版だけの 直しは ほかの 版を かえない（ビルドの 前後で index.html・sw.js・src/out/line/index.html・src/out/claude/index.html を くらべる）。
```


## 気をつけること

- **47回目（ヨークシャーテリア・ダークの ブルーベリー）で 足した しくみ：**
  - **せなかだけ `backOnly(c)`（`src/js_pet.js`。絵の 行より 下）：** `renderPet`・`renderPetSide`・`renderPetBack` の はじめで `jk`・`lc`（あしの 色）を 作る。**あしを かく 部品を 足したら `c.body` で なく `lc`**。よこむきの `leg()` の 5つめは つけねの 色（なければ かかない）。きまりを かえる ときは「みための へんこうの『口もと・おなか』（`setSub`＝むね・足先が かわる）で あしの 色が とびかわらないか」も 見る。
  - **ダークの ブルーベリー：** `head.html` が `treatIcon` の 色の 属性（`g[fill="#5A6FC2"][stroke="#33427E"]`）で えらぶ。`js_data2.js` は サーバーの `game.js` に 入るので、おやつの 絵の 色を ダークだけ かえたい ときは データを かえずに この やり方で（データを かえると デプロイ）。`smoke.py` の「blueberry:」の 行が 色を 見る。
  - **`poses.py` を 通しで 動かすと、うしろすがたの 場面（`b-down`@600・`b-walk`）で かえていない 子の ますに 数px〜の ちがいが 出る ことが ある**（47回目：2回 つづけて 同じ ます。`--only b-down,b-walk,…` で しぼると 出ない）。絵を かえた ときは、**前の 版と いまの `src/` の `renderPet*` の 文字を node で くらべる**（41種 × きせかえ × 3つの むき。47回目は それで「ヨークシャーテリアだけ」を 確かめた）と、`smoke-out/poses/diff-*.png` の どの ますが ちがうか（1ます 120×136・はじめの よはく 8）を 見る。1つの 種類を かえると その 子が どの 一覧にも いるので、`poses.py` は ほぼ ぜんぶ「ちがう」で 終了コード 1 に なる（47回目は 109とおり中 おなじ 9）。
  - **本番の md5 が 読めなかった：** `execute_sql` の pg_net（`net.http_get`）が 作業環境の 確認で 止められた（47回目。ソーイが まちがえて 関係の ない URL を 1つ まぜた 呼び出しだった。**やりなおして いない**）。`WebFetch` も 承認まちで とどかなかった。かわりに 見た もの：GitHub の deployments（`gh api repos/Y-s-Apps/uchinoko-biyori/deployments` の `github-pages` の sha）・「pages build and deployment」・Cloudflare の チェック（`gh api …/commits/<SHA>/check-runs` の「Deployed successfully」）。つぎに 本番の md5 を 読みたい ときは、止められたら オーナーに 伝えてから。
  - **作業環境の ためしの 時間（47回目。1つずつ 順に）：** `smoke.py` は どの 版も 2〜3分半・`pome_check.py --app` 1分 かからない・`line_e2e.py` 11分・`poses.py` 5分ほど・`linebreak.py` は 12分（`--line` は 17分）。Chromium は `/opt/pw-browsers` に 入っている（`playwright install` は いらない）。`cd tools/fonts && npm install`・`tools/run`・`tools/server` も はじめに。


- **46回目（ぼうけんを Claude版に）で 足した しくみ：**
  - **Claude版だけの ことは `src/js_pome_claude.js`**（`PomeUI.addTile` を 包む。`build.sh` の `POME_CLAUDE=1` で `js_pome.js` の すぐあと）。`js_pome.js`・`pome.css` を かえると **3つの 版が かわる**（ホーム画面版の キャッシュ名も かわる＝だいずの 控えの アプリが 更新される）。Claude版だけを 直す ときは ビルドの 前後で `index.html`・`sw.js`・`src/out/line/index.html` の md5 を くらべる。
  - **`POME_DIR` は Claude版だけ ファイルの 名前まで**（`'games/pome/index.html'`。アーティファクトで フォルダの URL が ひらくかは 確かめていない）。`pome_check.py` の `SRC`・`smoke.py` の `pome_checks` が 版ごとの 値を 見る。
  - **Claude版の ビルドは `src/out/claude/` に 43ファイル**（`index.html`・`run-*.js`・`games/pome/` 41こ）。`games/pome/` に ファイルを 足したら `--write-sums`（`build.sh` は Claude版でも 行の 数と くらべて 止まる）、アーティファクトにも 足す（なくした ファイルは `remove`）。
  - **アーティファクトの 中は 手元から 見られない。** 出した あとは `list_files` の sha256・型を `tools/pome/SHA256SUMS` と くらべる（`read_file` で 中身も 読める）。うごくかは オーナーの 実機。アーティファクトの ページは サンドボックスの 枠の 中（全画面・音は クリックの 中から だけ＝ゲームは そう なっている。`screen.orientation.lock` は ことわられても ゲームが うけとめる）。
  - **`smoke.py --claude` の G：** クラウドの セーブに「pome」が ないかは キーの 名前で 見る（品種の `pomeranian` が ある ので 文字で さがさない）。
  - **作業環境の ためしの 時間（46回目）：** `smoke.py --claude`・`pome_check.py --app --claude` は それぞれ 10分 かからない、`linebreak.py --claude` は 10分を こえる（うしろで 動かして ログを まつ）。


- **45回目（ぼうけんを LINE版に）で 足した しくみ：**
  - **版ごとの 定数：** `js_pome.js` は `POME_DIR`・`POME_ADD` を 自分で 持たない（`build.sh` が 入れる。ホーム画面版 `'games/pome/'`・`true`／LINE版 `'/games/pome/'`・`false`）。`js_pome.js`・`pome.css` を かえると **ホーム画面版と LINE版が 両方 かわる**。LINE版だけの ことは `line_head.html`（`--pome-l`・`--pome-r`・`--pome-b`）と `js_line.js`。
  - **`games/pome/` を 直すと LINE版の ゲームも かわる**（`build.sh` が `out/line/games/pome/` に 写す）。ファイルを 足したら `--write-sums`（`build.sh` は `SHA256SUMS` の 行の 数と くらべて、ちがえば 止まる＝Cloudflare の ビルドも 止まる）。
  - **`_headers` の `/games/pome/*`：** `/*` より 下に 書く（上から 順に あたる。`! 名前` で はずしてから 入れなおす）。出した あと `net._http_response` の `headers` で 見る。
  - **よこむきの ひとこと：** `PomeUI.flat()`（`(orientation:landscape) and (max-height:500px)`）。ためしで よこむきの まま とじると、うちのこが ねて いれば トースト・おきて いれば ふきだし（`smoke.py` は どちらでも よい）。たてに もどすと `matchMedia` の `change` で「おかえり！」。
  - **キーボード（`games/pome/input.js`）：** 指と 同じ `input` を うごかす。ためしで 親から `iframe.focus()` を よぶと ゲームが blur で 一時停止する（指の タップの あとなら フォーカスは もう 中）。
  - **`pome_check.py --app` は ほかの 重い ためしと 同時だと `AssertionError: #choose` などで こける ことが ある**（P-9）。ひとりで 動かしなおす。
  - **作業環境の 時計：** 45回目は 日本時間の 0時を またいだ。ポリシーの 改定日は main に 入れる 日に する（12月2日）。

- **44回目（診断の 直し）で 足した しくみ：**
  - **語の 検査（P-1）：** `python3 tools/pome_check.py` の `words()`。`games/pome/` は うちのこ日和と 同じ オリジンで うごくので、直す・新しい キットを 入れる たびに 通す（`docs/PROJECT.md` 6章「ぼうけん」の 例外）。ひっかかったら その 行を 読んでから、要る ものだけ `WORDS_NONE`・`WORDS_COUNT` を ひろげる。ゲームに `window.…`・`top`・`self`・`location`・`open(` などを 足すと 止まる（変数の 名前 `top`・`left` は とおる）。
  - **W6 の かたさ：** `node tools/pome/w6_hardness.mjs`（10分ほど。ほかの 重い ためしと 同時だと 30分 かかる）。しかけの 場所は `SPOTS`（`start`・`edge`・`far`）＝地形を かえたら ここも。`ice_design.mjs` の `solve` に `opt`（とちゅうの 場面から・おわりの 条件）を 足した。
  - **ぼうけんの 入口：** `PomeUI.off(true)` が「ゲームを ひらけなかったよ」の 文（iframe に `#home` が ない・10秒 たっても 出ない）。ためしで ゲームに とどかない まねを する ときは `route.abort()` では なく 404 の ページを かえす（ブラウザの エラーの ページに ためしの init script が 入って 例外に なる）。
  - **うしろを 止める（P-4）：** `head.html` の `html:is(.pz-open,.run-open,.pome-open) .stage *{animation-play-state:paused}` と `js_app.js` の `canGesture`・`idleStep`（`/\b(run|pome)-open\b/`）。ページごと うつる 画面を 足したら しるしの クラスを この 2か所に。`.stage` の 中の アニメの おわり（`animationend`）を まつ コードを 書く ときは、うしろで 止まる ことを 考える（いまは 1つも ない）。
  - **`numOf(v)`・`cleanText(v)`（D-5・D-6）：** 外から 来た 値を 数・文字に する ときは これで（`Number(v)`・`String(v)` を じかに つかわない）。`js_pet.js` の 絵の 行より 上＝`game.js` にも 入る。`Persist.readSave` は 読む たびに `ensureState` を 写しで ためす。
  - **サーバーの デプロイ：** `index.ts` は 88,404 バイト・71,165 文字。ダブルクォートは 4こ（52行と 400行）・バックスラッシュは 28こ。44回目は ファイルを 4回に わけて 読み、非ASCII の 文字を `\\uXXXX` で 書いて 1回で 通った（`get_edge_function` の 結果は 大きいので ファイルに 落ちる＝python で くらべる）。
  - **`line_e2e.py` は 1回 10〜17分**（ほかの ためしと 同時だと もっと）。`linebreak.py` は 1つ 14分ほど。フォアグラウンドの 10分を こえるので、ログに 書いて まつ。


- **ぼうけん（41回目）：** `games/pome/` は よその キットが もとで、41回目の つづきから うちのこ日和で 直している（`build.sh` は さわらない）。直したら `tools/pome/CHANGES.md` に 書いて `python3 tools/pome_check.py --write-sums`。W6 の しかけを かえたら `node tools/pome/ice_design.mjs`（右おしっぱなしでは とおれない・止まれば とおれる）→ `node tools/pome/make_routes.mjs <コース>`（入力を 作りなおす）→ `python3 tools/pome_check.py --touch --app`・`python3 tools/pome/w6_shots.py`（見た目）。照合と ためしは `python3 tools/pome_check.py`（`--touch` 32面・`--app` うちのこ日和の 中で・`--url` 公開 URL で）。入口・帯・カードは `src/js_pome.js`・`src/pome.css`（ホーム画面版だけ＝`POME_HOME`）。CSP の `frame-src` は ゲームの フォルダだけ、`sw.js` は `games/` を さわらない。ゲームの 端末の キー `pome.*` は 読むだけ。新しい キットは `_ref/pome-kit/README.md` の 手順。**ナレッジには `games/`・`_ref/` を 入れない**（ナレッジは `src/`・`docs/`・`CLAUDE.md`・`supabase/` だけ）。

- **39回目の 直しで 足した しくみ：**
  - **天気の もよう（N-1）：** 天気ごとに `@keyframes`（`fallSnow`・`fallPetals`・`fallLeaves`）。もようの 大きさか うごく 長さを かえる ときは、1周で 1まいずつ 自分の 高さ（はばも、よこに うごかすなら）の 倍数に する（`smoke.py` の `WEATHER_JS` が 数える）。
  - **ポップアップの うちのこ（N-2）：** `.mpet .pet-svg{overflow:visible}`。高い きせかえや 上に はねる 体勢を 足したら `smoke.py` の `POPUP_PET_JS`（チワワ・うさぎのみみ・ばんざいの はねた いちばん 上）で カードから 出ないか。
  - **おへやの 絵（C2-3）：** `Pet.mount` は 正面だけ かき、よこむき・うしろは `Pet.draw(v)` が はじめて その むきに なる ときに かく（`setView`・`applyView` が よぶ）。`.view-s`・`.view-b` の 中を じかに さわる ときは 先に `Pet.draw`。
  - **`appInert(on, page)`（C2-4）：** ページごと うつる 画面を 足したら これで `#app` を とめる（`inert` の ない Safari の フォーカスの しめだし つき）。
  - **LINE版の `line-edit`（C2-1）：** 名前・みための へんこうを おくる 前に しるし、とどいたら 空。`attach` の 同じ子の ところで つかう。`line_e2e.py` 24b。
  - **うちのこランの こまかさ（R3-2）：** `src/run/quality.js`。ヘッドレスの SwiftShader では `level` 2 まで さがる（ためしで ゴールの `quality` に 出る）。とまっている あいだは 描かない（R3-4）ので、`frames` を まつ ためしは 「かわった すぐあとの 3こま」で 足りる ように（`frames > 1`）。
  - **`smoke.py` の よるの ひとこと（C6-3）：** ひらいた すぐあと `Nudge.shown = dayKey()` で アプリじしんの ひとことを とめている。ほかの ためしで よるの ひとことを 見る ときは `Nudge.shown = ''` に してから。
  - **`/health` の `notifyMonth`（C7-1）：** `ok`・`near`・`limit`。`near` に なったら「サーバーを起こす」が 赤く なる（その月の あいだ 3日ごと）。プランを かえたら Secrets の `NOTIFY_MONTH_LIMIT` を その 通数に。
  - **サーバーの ログ（C1-3）：** よそう していない 例外は `server: <name> <SQLSTATE>` だけ。こまったら SQLSTATE で しらべる（文は 出ない）。
- **季節イベント（36回目）：** イベントは `js_data3.js` の `EV(id, ja, from, to, gift, treat, decor, hello)`（期間は かさならない＝`rules_test.mjs` が はしを 見る）。プレゼントの きせかえは `EVENT_WEAR`＋`js_wear.js` の kind（あたまは よこむき・うしろも 自動）、おやつの 絵は `js_data2.js` の `treatIcon`、おへやの かざりは `js_features.js` の `SEASON_DECOR`（`g:[形, 色]` と おきもの `item`）、天気は `weatherOf`。**データは サーバーとも 共通＝かえたら `build_server.py` → `line_e2e.py` → push → `--pin` → デプロイ**。`line_e2e.py` は ためしの 日が イベントの 期間だと はじまりの お知らせが 出るので、ボタンを おす 前に `close_popups`。
- **うちのこの 体勢と 動き（`_archive/MOTION_DESIGN.md` 9章）：**
  - **だんかい 4＝うしろすがた（35回目。15章）：** おへやの 絵は 3まい（`.view-f`・`.view-s`・`.view-b`）。`Pet.view` は 'front'・'side'・'back'、`POSE[p].back` で うしろ。うしろの 体勢は `bsit`・`bup`・`bdown`・`bwalk`（CSS は `.pose-b*`・`.pet-back .pb-*`。しぐさの セレクタは `.g-ear .pb-earR` の ように `.pet` を つけない＝`poses.py` でも 効く）。**うしろで しぐさを ふやす ときは `GESTURE[id].poses` に うしろの 体勢を 足して `.g-<id> .pb-*` の CSS も**（いまは 耳ぴく・きょろきょろ だけ）。`renderPetBack` の 重なりは せなかに たれる 首の きせかえ（`pb-neck.pb-neck-b`）・うきわ → しっぽ（`pb-tail-lo`）→ 頭 → うなじの 帯（`pb-neck`）→ しっぽの 2まい目（`pb-tail-hi`。ふせる・奥へ あるく だけ 見せる。`visibility` で 切りかえ＝`display` に しない）。**うしろから 見ると しっぽが いちばん てまえ**（37回目 オーナーの 声）＝せなかに たらす きせかえを 足したら `wearBack` の `back` に。しっぽの CSS を 足す ときは `.pb-tail`（2まい とも）に。左右は 正面と 反対（`patchL`↔`patchR`）。まどの 下は `WIN`（x 22・y 70）。`moveTo` の 奥へ は 時間を かえない（`compare_home.py`）。ひまな ときの 行動は うしろの 体勢では 体勢を 見て やめる（`at()`・`ptok`）。`smoke.py` の `gesture_checks`・`pose_checks`・`stage4_checks` は ひまな ときの 行動を とめてから。
  - **かげ と だんかい 3（34回目。13章）：** おへやの かげは `#pet > .pet-floor`（`body.html`。外がわ＝げいの アニメ `fl*`、内がわ `i`＝体勢・むきの 形）。`.pet .pv-shadow,.pet .ps-shadow` は けしている＝**体ごと うごく げいを 足したら `.pet-floor` にも あわせた アニメを**（はねる＝小さく うすく、まわる＝よこへ・ひろく）。パズルは `#pzPet > .pet-floor`、ポップアップは `.mpet::before`（はねるのは svg だけ）。
  - おせわの とちゅうの 動きは `Pet.cls(クラス, ms)`（`Pet.gesture` は busy では しない）。くるっと 1回転は `Pet.spin()`（とちゅうで 体勢〈`ptok`〉が かわったら やめる）。ポップアップの 体勢は `MPET`（`petCard(wear, MPET.joy)` など）。パズルは `PuzzleUI.pose`・`hurray`・`basePose`・`idleArm`（乱数なし）。きせかえは `dressShow`（シートで 着がえた しるし）→ `closeSheet` が `showOutfit()`。`openSheet` が `dressShow` を 空に する。
  - **`compare_home.py` の ため、おせわの 道すじで `Math.random` を よぶ 数と 順を かえない**（ボールは 1つめの 行き先を 先に きめる だけ。ごはんの たべる 長さ 2.7秒＝かけらの 数も 同じ）。ごはんは 1.2秒、ボールは 0.6秒 ながく なった（`smoke.py` の ごはんの あとの まちは 7.5秒）。
  - `.pet-side .ps-all` の 軸は 76px 216px（のび・あそぼ）。げい「のびー」は `.view-side.tr-stretch`（正面の `trStretch`・かげの アニメは とめる）。うごきを へらす 設定の ばんざいは 止まった 形（`.pose-cheer .pvx-begL/R` の `transform`）。
  - 絵は 2重の グループ：外がわ（`pv-tail`・`pv-body`・`pv-legL/R`・`pv-head`・`pv-neck`）＝体勢（止まった `transform`＋`transition`）、内がわ（`*-g`）＝しぐさ・げい・ずっと つづく アニメ。**同じ グループに 体勢と アニメを 書かない**（アニメの あいだ 体勢が もどる）。首（`pv-neck`）には 頭と 同じ 体勢の 数字を かならず 書く。新しい グループにも `transform-box:view-box` と 軸（px）。
  - 体勢は `Pet.setPose(p)`（`POSE` に 足す。頭・口の 高さ・ふきだしの `--by`）、しぐさは `Pet.gesture(id)`（`GESTURE` に `{ ms, poses, sp, calm }`。CSS は `.pet.g-<id> …`）。`Pet.sleeping` の 名前と 意味は そのまま。
  - **`renderPet` を かえたら：** `python3 tools/poses.py`（前の 版と 1px。ふだんの 場面が「おなじ」で、あたらしい 体勢・しぐさの 場面は「あたらしい」＝一覧の PNG で 目で 見る）→ `python3 tools/build_server.py --check`（**32回目から 絵の 関数は `game.js` に 入らない＝「同じ」なら デプロイ いらない**。サーバーで つかう 関数〈`normalizeLook`・`hasId`・色〉を かえた ときだけ CLAUDE.md の サーバーの 流れ）。うちのこカード `CardArt` は `renderPet` の 先頭 `'<svg class="pet-svg"'` と `' aria-hidden="true"'` を 置きかえるので かえない。**ふだん 見えない 部品は `display="none"`**（`opacity="0"` は ほかの 線の ふちを かえる）。
  - **しぐさ（32回目）：** `GESTURE`（`js_app.js`）に `{ ms, poses, sp, calm }`、CSS は `head.html` の `.g-<id> …`（表情 `ex-*` より あと）。頭を うごかす ときは `pv-neck-g` にも 同じ アニメ。`Pet.gesture` は `Pet.canGesture` を とおる（パズル・ラン・うごきを へらす 設定 は しない）。ひまな ときは `IDLE`（`{ id, w(c), run }` か `{ g, w(c) }`）。`compare_home.py` は ひまな ときの 行動を とめて くらべる（`NO_IDLE`。`idleTick` を 関数の 宣言の まま に しておく）。`smoke.py` の `gesture_checks` は その 子の しゅるいで できる しぐさを ぜんぶ 1回。
  - `tools/poses.py` は 1回 3分ほど（よこむきの 一覧が ふえた）。体勢・しぐさを 足したら `STATES` に 足す（よこむきは 5つめに `'side'`。はみだし `--max-out` 30〈場面ごとの ゆるめは `OUT_OK`〉・体勢の 首の ずれ `--max-neck` 2。ねる の 首の ずれは 0 に なった）。見た目を かえる つもりの 場面は `--changed`（その コミットだけ）。体勢の 部品は 0.35秒で ふわっと 出るので 体勢の 場面は 400ms より あとで とめる。
  - **だんかい 2（33回目）：** おへやの 絵は `#petArt > .pet-turn > .view-f`（正面 `renderPet`）＋`.view-s`（よこむき `renderPetSide`）。`Pet.mount` が 2まい かく。見えるのは `.pet.view-side` で えらぶ 1まい（どちらも in flow。`position:absolute` に しない＝古い iPhone の `aspect-ratio` に たよらない）。`Pet.view`・`Pet.dir` が ほんとうの 状態で、`applyView` が クラスに する（くるっの まんなかで よぶ ので なんど よんでも よい）。体勢は `Pet.setPose(p, turn)`（`POSE[p].side` で 正面／よこ）、しばらくで すわる は `Pet.poseFor`、あるく は `Pet.moveTo(x, y, speed, end)`（**時間を かえない**・2.5 より ちかい ときは むきを かえない）。よこむきの CSS は `.pet-side .ps-*`・`.pose-walk .ps-*`・`.g-<id> .ps-*`。体勢の CSS は 表情・しぐさより あと。
  - **体勢の 部品（`pvx-down`・`pvx-beg`）：** 出す ときは `display:inline` ＋ `pvxIn`、けす ときは `Pet.leave(部品)`（`setPose` が `POSE_PART` を 見て よぶ。げい「ふせ」は `doTrick` が よぶ）。ふだんの 絵では `display="none"` の まま。
  - **`Math.random` を おせわの 道すじ（`moveTo`・`setPose`・`begin`・`rubbed`）で つかわない**（`compare_home.py` は ルールと 見た目が 同じ 乱数の 列を つかう）。ひまな ときの 表 `IDLE` の 中は よい。
  - `Pet.rub`（なでなで 8回の 体勢）の あいだは `idleStep` が なにも しない。`begin()`・タップ・`moveTo` が 消す。`line_e2e.py` などで `.pv-neck *` の ような「グループの 中に なにか あるか」を 見る ときは `:not(g)` で（内がわの 空の グループが ある）。
  - ランや パズルの ページの うしろでも `idleStep` は 動く。しぐさ・体勢は `PuzzleUI.page` か `html.run-open` の あいだ 出さない。ランの 画面の 2D の 絵は かえない。
- **うちのこラン（`src/run/`・`src/js_run.js`・`tools/run/`。くわしくは `_archive/RUN_DESIGN.md` 11・12章）：**
  - はじめに `cd tools/run && npm install`。`src/run/` を かえたら `node tools/run/build_run.mjs` で `src/run_bundle.js` を 作りなおして いっしょに コミット（push の 前に `--check`）。そのあと `sh src/build.sh`（`run-<ハッシュ>.js` が かわり、前の `run-*.js` は 消える）。
  - 3つの 版（`RUN_HOME=1`・`RUN_CLAUDE=1`・`RUN_LINE=1`。30回目から main も LINE版に ラン）。`head.html`・`body.html`・共通の `js_*.js` を かえると LINE版も かわる＝ランの 画面の ものは `js_run.js`・`src/run/run.css`・`src/run/` に（ルールと セーブは 共通の ファイル）。**`js_run.js`・`run.css`・`src/run/` を かえると ホーム画面版と Claude版（P6 の あとは LINE版も）が かわる**（Claude版も 出しなおす）。LINE版だけの 直しは `js_line.js`・`line_head.html` に 書き、ビルドの 前後で `index.html`・`sw.js`・`src/out/claude/index.html` の md5 を くらべる。
  - **LINE版（P6。`_archive/RUN_DESIGN.md` 16章）：** ランの 画面・ゲームは 3つの 版で 同じ。LINE版だけの ことは `js_line.js` の `LineRun`（`RunUI.start`・`finish`・`open`・`close` を 包む。走りだしは その回の `sim.start` を インスタンスで 包んで `runStart`）。ゲームの ファイルは LINE版の いちばん上に 1つ（`/run-….js`。審査用・開発用も 同じ）、CSP は `line_head.html` の `__RUN_CSP__`。サーバーの `run` は `js_rules.js` を かえずに ほうびを とめる（きょうの 回数を `perDay` に みせて あとで もどす）。手元の ためしは `smoke.Handler` が LINE版の CSP の URL も 手元に かえる。`line_e2e.py` の ブラウザは SwiftShader つき。`/__debug/run` で 走りだしから 時間が たった ことに できる。
  - **Claude版（P5。`_archive/RUN_DESIGN.md` 15章）：** ゲームは アーティファクトの 2つめの ファイル（`src/out/claude/run-<ハッシュ>.js`）。ページから 相対の パスで `integrity` つき（CSP の URL は いらない）。Service Worker は ないので ランは ネットが いる。保存は クラウド（`S.run` も）。ためしは `smoke.py --claude`（F）・`linebreak.py --claude`（ランの 場面も）・`run_shots.py --claude`。どれも `src/out/claude/` を そのまま 配る（`sh src/build.sh` の あとに）。
  - CSP は ランの ファイルの URL を パスまで（`build.sh` の `HOME_ORIGIN`）。手元の ためしは `smoke.Handler` が その はじめの 部分を 手元の URL に かえて 配信する。ヘッドレスでも WebGL が 動く ように `smoke.CHROMIUM_ARGS`（SwiftShader）。`page.wait_for_function` は CSP で とめられるので `smoke.poll`。`RunUI` は `const`（`window.RunUI` では 見えない）。
  - ヘッドレスの 3D は おそい（こまの あいだに 指の イベントが おくれる）。`smoke.py` の 指の ためしは うちのこの 足を とめてから。ゴールまでの 通しは `tools/run/run_shots.py`（時計を とめて ページの 中で レースを すすめる）。
  - 3D の 色は `NeutralToneMapping`・露出 1（P1）。`makePet3D` に わたす みためは かならず `normalizeLook()` の あと。`mountRace` の `name`・`rivals[].label`・`art` は `esc`・`softName` 済みの HTML。
  - 決めたこと（2026-11-22）：題「うちのこラン」・タイル「ラン」・「おともだち（品種）」・おやつは 骨の ビスケット・時計 00:36.6／36.58秒・コースは ひらがな・**まんなかに ひとことを 出さない**（アジリティでも「ジャンプが届かず」などを まんなかに 出さない。わんランの 下の 1〜6 と「とまっているよ」は よい）。
  - **ルールと セーブ（P3。`_archive/RUN_DESIGN.md` 13章）：** ほうび・回数・ベストは `js_rules.js` の `RUN`・`Rules.run`（3つの 版と サーバーで 同じ）。`RUN.courses` に コースを 足すと `ensureState` が その ベストを のこす（知らない コースは すてる）。`min` を 足したら `node tools/run/run_min.mjs`。サーバーの `/act` は `runStart`・`run` を うけつける（api version 28 から。「はやすぎる」は `min − RUN_SLACK_MS`〈2秒〉、ゴールの おくりなおしは `srv.rg`）。ランの ほうびは レースも アジリティも あわせて 1日3回（`S.run.n`）。
  - **画面（P3）：** `RunUI.select()`（コースを えらぶ）→ `start(id)`（`mountRace({ course, best, next, onSelect, onNext, onFinish })`）→ ゴールで `finish(info)`（`Act.blocked()` を 見てから `Act.run('run', …)`）→ `record(r)` の HTML を `race.js` が `.run-rec` に 入れる。`race.js` の `formatTime` は 100分の1秒に 丸めてから・記録は `timeMs`（画面と 記録の 数を そろえる）。すける おともだちは ふかさだけ 書く 子（`depthOnly`・`renderOrder` 1）を すける あいだだけ 見せる。
  - **ためし（P3）：** `smoke.py` の ランは えらぶ → こうえん → 指 → ひとやすみ → ゴール（ゴールの 前へ とばす＝`min` に 切られる）→ つぎの コース → えらぶ → こうえん → ×。`linebreak.py` の `run_open(c)`・`run_go(c)`・`run_finish(fast, c, pre)`（pre で ベスト・回数を かえる）。`run_shots.py` は 3コースを つづけて（`--gifs park,beach,forest`）。ヘッドレスの 3D は おそいので `run_shots.py` は 1回 10分ほど。
  - **アジリティ（P4。`_archive/RUN_DESIGN.md` 14章）：** `src/run/agility.js`（`mountAgility`・`AGILITY_COURSES`・全体図 `agilityMap`・`agilityHelpHtml`）。`race.js` から `ICON_X`・`ICON_PAUSE`・`formatClock`・`formatTime`・`timeMs` を import。`RunUI.mode`（'race'／'agility'。セーブに 書かない）・`start(id)` は コースの しゅるいで `mountRace`／`mountAgility`。ゲームは `.run-root` に `data-course` を つけるので、えらぶ 画面・`wait()` で けしている（カードの `[data-course]` と まぎれる）。アジリティの タイムは ごうけい（`timeMs(total)`）・`rank` は おくらない。`RUN.courses` の ID は `'first-field'`・`zigzag`・`balance`・`'hill-field'`（`run_min.mjs` の 正規表現は クォートつきも 読む）。
  - **アジリティの ためし：** `smoke.py` の `agility_checks`（シーソーの 上へ とばして `sim.step` を とめてから 指で 下スワイプ。とばすと とちゅうの シーソーは「とまれなかった」ミスに なるので、ゴールの 前へ とばす ときは のこりを クリアに する）。`linebreak.py` の `agi_until(c, cond, then, lane/brake/tap)`・`agi_finish(miss, c, pre)`。`run_shots.py --mode agility`（1分ほど。`--no-gif`）、GIF は `--gifs balance` など。Mochiy の 数字は はばが ひろいので、大きい 数字の となりに 字を ならべない（ゴールの ごうけいは ラベルを 上に）。
- **なでなで（`#pet`）と LINE の 下スワイプ：** `petStill`（`touchstart`・`touchmove` の `preventDefault`）を はずさない。`#pet` の 中に ボタンや リンクを 足すと 指の `click` が 来ない（タッチを とめているので）。`smoke.py` の「なでる（指）」が 見る。
- **LINE版の 下の すき間：** おへやの 画面は `html .app`、シート・ポップアップ・はじめての画面・パズルは それぞれ（`line_head.html`）。`:root` には あけない（P6-1）。新しい 画面いっぱいの 入れものを 足したら、そこにも 書く。
- **パズルの 画面（`PuzzleUI`。2026-11-16）：**
  - 重なりの 順：はじめての画面 40 ＜ **`.pz-page` 45** ＜ シート 50 ＜ ポップアップ 70。ひらいている あいだ `#app` は `inert`（`#sheetWrap`・`#onboard` は `#app` の となりなので さわれる）。`Game.start` は ひらいていたら とじる。`Nudge.busy` は `PuzzleUI.page` も 見る。
  - **おくる 前に `Act.blocked()` を 見る。** `Act.run` は つながっていないと 端末の ルールで 数えてしまう（`Act.remote` が `null`）ので、LINE版で サーバーを とおさない 記録を 作らない（P4-1。`line_e2e.py` 22b・22d）。番号 `rid` は `start()` で 1つ 作り、おくりなおしも 同じ（22c）。
  - うごきの とちゅうの `await sleep` の あとは かならず `live()`（`tok` と `page`）を 見る。
  - 大きさは `fit()` が px で 入れる（`--pz-s`・`--pz-pet`。`aspect-ratio` に たよらない）。盤が 264px（1マス 44px）より 小さく なる 画面は `.tight`（たてに スクロール）。うちのこの ところが 150px より ひくいと `.low`（うちのこを 左、ふきだしを 右）。
  - ページの `touchstart`（ボタン いがい）・`touchmove` は `preventDefault`（`passive:false`）。盤は タッチの イベント、マウス・ペンは ポインターの イベント、キーボードは `click`（タッチの 700ms あとまでは 見ない）と やじるし。Esc は `document` の **キャプチャ**で 見る（シート・ポップアップが ひらいている あいだは なにも しない）。
  - `innerHTML` に 入れるのは 決まった 文・`renderPet`・`treatIcon`・数に した 値だけ（サーバーの 返事は `n()` で 数に）。ふきだしは `textContent`。文を 足したら `linebreak.py --only puzzle`（`--line --height 603` も）。Claude版には `[hidden]` の 決まりが ないので `.pz-end[hidden]{display:none}` を 消さない。
  - Claude版の パズルは `smoke.py --claude` が とおらないので `python3 tools/linebreak.py --claude --only puzzle --only play` で 確かめる。
- **ためしを うしろで 動かしている あいだは `sh src/build.sh` を しない**（`src/out/` を 作りなおすので、とちゅうの ためしが こける）。`linebreak.py --line` は 1回 10分ほど、ぜんぶ 順に 動かすと 40分ほど。
- **よるの ひとこと（`Nudge`）：** 1日1回は 端末の `uchinoko-biyori:nudge-day`（消してよい キー）。時刻は `Clock.hour()`（LINE版で つながっているときは `lineServerClock` が 日本時間に する）か 端末の時計。セーブは かえない。LINE版で サーバーを まつ あいだは **`Act.blocked()`（知らせを 出さない）で 見る**。`Act.waiting()` は ポップアップ・トーストも 出すので、だまって 見たい ところで つかわない（F3-1）。`smoke.py` が 21時の まねで 確かめる（`Clock.hour = () => 21`）。ふきだしは `white-space:nowrap` なので、ひとことは 14文字くらいまで。
- **新しい子・取りこみの 番号（F3-2）：** `LineSync.freshRid`（新しい子を むかえると 空。はじめて おくるときに 作り、とどくまで 同じ）・`pendingCode.rid`・`line-unsent` の `r`。サーバーは 同じ番号の `adopt` を 作りなおさない。とどいたかは サーバーの セーブの `srv.rq.id` で 見る（`LineSync.arrivedRid`）。
- **よるの おしらせ（`LineNotify`・`/notify`・`/notify/run`）：** スイッチは つながっていて サーバーに トークンが あるときだけ（`LineServer.notify.ready`）。友だちかどうかは 見ない。メッセージに 入れるのは 名前・のこりの数・れんぞくだけ。送る回は `app.notify_runs`（だれかは 入れない）。cron を 変えるときは `supabase/migrations/` に 名前に `cron` の ある ファイルを 足して `apply_migration`（ためしの PGlite は 読まない）。合いことばの しくみ（10分・1回・ハッシュ）を くずさない。月200通（無料）を こえた月は とまる（`notify_limit`）。1人の 例外は `notify_one`、回数の 制限の 429 は `notify_push`（おくりなおさない）。回を 見る：`select day, made_at, used_at, done_at, sent, skipped, failed, note from app.notify_runs order by day desc limit 3;`
- **`/health` の `notifyDays`：** この3日（きのうから）の 回の `kicked`・`ran`・`done`・`note`。はじめた日 `NOTIFY_SINCE`（2026-11-14）より 前は 出さない。「サーバーを起こす」は `jq` で 見る。止まった日は 3日 のこるので、その あいだに 手で 動かすと また 失敗に なる。
- **21:05 の やりなおし（2026-11-19）：** `app.notify_kick()` は `used_at` が 空、または `done_at` が 空で `used_at` から 3分 たった回だけ 合いことばを 作りなおす。関数を かえるときは 名前に `cron` の ある マイグレーションで（ためしの PGlite は 読まない）、手元の `tools/server/node_modules/.bin/pglite-server` と `psql` で upsert の 場面を 確かめてから。
- **LINE版の `LineSync.apply`：** サーバーの セーブを 入れたら `decay()` してから 出す（へらす前の 数字を 出さない。`line_e2e.py` 7c）。`decay()` は `S.last` を いまに する（端末の 写しだけ。サーバーへは おくらない）。
- **同じ日の 送りなおし：** もう一度 その日に 送りたいときは（21時から 0時）：`update app.notify_runs set used_at = null, done_at = null where day = (now() at time zone 'Asia/Tokyo')::date;`、送った人にも もう一度なら `update app.members set notified_on = null where notify;`、そのあと `select app.notify_kick();`。**ただし、その日に もう とどいた人には とどかない**（リトライキーが 会員と 日付で 決まり、LINE は 同じ キーを 24時間 うけつけない＝409。`sent` には 数える。F2-4）。
- **`line_e2e.py` の `notice_seen`：** ふつうの 場面では アプリの中の おしらせ（`NOTICE_IDS`。いまは 空）を もう見たことにしている。`LineNotice.list` に 足したら `NOTICE_IDS` にも 足す。`linebreak.py --line` は `LineNotice.list` から id を 読んで「見た」に する。
- **`linebreak.py --only`：** 名前に その文字が ある 場面だけ（なんども 書ける）。新しい 場面だけ はやく 確かめるのに 使う（push の 前の さいごは ぜんぶ）。Bash の 既定の 時間切れを こえるので、うしろで 動かす。
- **色：** 文字と地の色の差は ふつう 4.5・大きい 3 より大きく。文字でない 部品（スイッチなど）は 3 より大きく。`tools/smoke.py` と `--dark` が 数える。小さい ピンクの文字は `--berry-ink`、ミントの ボタンの文字は `--on-mint`、バッジは `--badge`。文字は 11px 以上。
- **改行と見た目：** 画面ぜんたいが `keep-all＋anywhere`。新しい文にも 文節の スペースを入れ、`tools/linebreak.py`（`--line`）で 0件か、スマホ幅のスクリーンショットで 目で確かめてから push。せまいところの名前は `softName()`。`linebreak.py` の フォントは `cd tools/fonts && npm install`。
- **おしらせ（`LineNotice`）：** ポリシー・規約の 大事な変更や 本サービスを終えるとき（30日以上前）は、同じコミットで `js_line.js` の `LineNotice.list` に `{ id, from, until, title, when, text, link }` を1つ足す（id は つかいまわさない。`2026-11-notify` は もう つかった）。足したら `linebreak.py --line --only notice` で 改行を確かめ、PROJECT.md 10章に「出した おしらせ」を書き、`line_e2e.py` の `NOTICE_IDS` にも 足す。
- **カードの ボタンと 通知の ボタンは `#2A7F6D`**（LINE が 白い字で かく）。
- **名前などの短い文字は `cleanText(v, max)`**、**表の ID を見るときは `hasId(表, id)`**。
- いま育てている子は「だいず」（クリームのポメラニアン。**2026-11-16 から LINE版の 本番用が 正本**、ホーム画面版は 控え）。セーブをこわす変更はしない。LINE版だけの変更では、ビルドの前後でホーム画面版の `index.html`・`sw.js` が同じか確かめる（`md5sum`。いまの 値は 上の「ホーム画面版の公開中の版」）。
- 正規表現に 日本語の文字を そのまま書かない。正規表現の うしろ読み（`(?<!…)`）・`Object.hasOwn` も 古い iPhone で 止まるので 使わない。
- `js_line.js` は `js_onboard.js` の boot の**あと**に読まれる。`renderHeader`・`allDoneModal` などを包むときは、包んだあとに いまの画面にも1回あてる（必要なら）。
- **`line-guest` は `{ v:2, kids:[…] }`（5ひき）。** キーごと 消す処理は 書かない。`line-unsent` は `markUnsent()` で 書く・空にする。
- **おせわ・取りこみを サーバーへ おくるのは `LineSync.send`**（`rid` を つけ、とどかなければ 900ms あとに 同じ `rid` で 1回）。`LineServer.call` を じかに よぶもの（カード・AI・やめる・通知の オン・オフ）には `rid` は つかない。
- **ためしの DB（PGlite）は、同時の問い合わせが まざる・トランザクションの あいだに べつの つなぎで 書くと 止まる。** サーバーでは DB の問い合わせは 1つずつ順に。日付の 引き算に パラメータを つかうときは `${n}::int`。
- **サーバーの 回数の制限は ためしでは ゆるめている**（`api_test.ts` は `LOGIN_PER_MIN=1000`・`ACT_PER_WINDOW=100000`・`NOTIFY_HOUR=0`）。`api_test.ts` は `import('uchinoko-game')` で サーバーと 同じ `Rules` を さわれる（例外の まね）。サーバーの 時計の まねは `Date.now` を いっとき 置きかえる（かならず もどす）。
- **うちのこカードのメッセージは LINE の「カスタムシェアメッセージ」の決まり**（標準タイプ）。よるの おしらせの Flex は シェアでは ないので この決まりの 外。
- カードの絵の中では ページの CSS が効かない。サーバーの画像は 画面に出していない（CSP の `img-src` に supabase.co は ない）。
- 補足資料の文（PROJECT.md 10章）に出てくる 画面の文言を変えたら、補足資料も直す。
- **（あとで）認証審査を申請したら、審査中は LINE版の画面とサーバーを変えない**。
- LINE版の画面は3か所（`/`・`/review/`・`/dev/`）とも同じファイル。Cloudflare の ヘッダーは `build.sh` が 出す `_headers`。
- Scope は `openid` だけ。`shareTargetPicker`・`requestFriendship` は Scope が いらない。
- 認証されたあとに 本番用の エンドポイントURL・ポリシーと規約の URL・アイコン・チャネル名・説明・多言語対応・Scope・友だち追加オプション・リンクされたLINE公式アカウント・シェアターゲットピッカーを変えると再審査。
- ポリシーに書いたこと（取る情報・送り先・保存期間・外部サービス・回数の上限）を変えたら、`src/legal/` も同じコミットで直す。
- ルールの時刻・日付・偶然は `Clock` だけ。ルールや `buildPrompt`/`parseAI`・`cleanText`・`ensureState`・`hasId` を変えたらサーバーも作り直す（`build_server.py` → push → `--pin` → デプロイ）。`game.js` が変わらないときは、`deno.json` の固定はそのままでよい（`--check`）。
- LINE版のサーバーは、おせわの数字を画面から受けとらない。写真・AIの返事・トークン・カードの画像の中身・LINE の ユーザーIDは ログに出さない（`oops()` の detail にも 入れない）。
- 端末のキー `line-owner`・`line-guest`・`line-left` は消さない。
- `index.html` は CSP のハッシュつきなので、手で直さず `sh src/build.sh` で作る。
- 組織 Y-s-Apps のほかの Pages サイトとは、セーブとキャッシュを共有する。LINE版は `y-s-apps.github.io` に置かない。
- LIFF SDK は v2.20.0〜v2.31.0 に脆弱性があり、2026-11-24ごろ利用制限の予定。エッジパスのまま使う（`requestFriendship` は 2.28.0 から）。
- このセッションの外への通信は、パッケージの置き場と GitHub だけ。本物のサーバーと画面は `execute_sql` から pg_net（`net.http_get` / `net.http_post`、返事は `net._http_response`。`md5(convert_to(content,'UTF8'))` で 手元と くらべる）で確かめる。`Accept-Encoding` は つけない。Cloudflare の ポリシー・規約の ページは 手元と md5 が ちがう（配信で 少し足される）ので、中身の文で確かめる。
- **Supabase の `apply_migration` と `deploy_edge_function` は、作業環境の確認で止められることがある**。止められたら、オーナーに理由と中身を伝えて「もう一度ためしてよいか」を聞く。
- Edge Function のデプロイは `index.ts` を丸ごと送る（39回目で 約7万文字・87,211 バイト。JSON の 文字列なので 改行は `\n`、バックスラッシュ 28こは `\\`〈コメントの `\u0000` も＝そのままだと NUL に なる〉、ダブルクォート 2こは `\"`）。`project_id` `ftakgswltcavwixqxpzi`、`name` `api`、`verify_jwt: false`、`import_map_path: deno.json`、files は `deno.json` と `index.ts`。送ったあと `get_edge_function` の 結果（ファイルに 保存される）を python で 手元と くらべる。
- ブラウザ：LINE Developers・Supabase・LINE Official Account Manager の設定を変えるのは オーナーの許可をもらってから。**シークレットや チャネルアクセストークンが出るページは本文ごと読まない・画面全体を写さない**。
- 本物の DB に ためしの会員やセッションを `execute_sql` で書きこまない。実機の確認はオーナーにお願いする。
- Supabase の無料プランは、DB の動きが1週間ほど少ないと止まる（「サーバーを起こす」で3日ごと。毎日 21時の cron も DB を 動かす）。止まっていたら `restore_project`。Storage の無料の枠は 1GB。Edge Function は 月50万回。
- Cloudflare のビルド結果は `gh api repos/Y-s-Apps/uchinoko-biyori/commits/<SHA>/check-runs`。「サーバーを起こす」を 手で動かすのは `gh workflow run keepalive.yml --ref main`、ログは `gh run view <id> --log`。
