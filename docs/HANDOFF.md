# 引き継ぎメモ（いまの状況）

このファイルは、チャットのいちばん最後に毎回まるごと書き直します。次のチャットは、ここを読めば続きから始められます。オーナーは、更新のたびにプロジェクトナレッジのGitHubを「同期」し、作業ごとに新しいチャットへ移ります（`CLAUDE.md` の作業の流れ 7）。

- 最終更新：2026-12-01 17時台（**44回目：完成の 前の 包括的な 診断〈Fable 5.2〉の 直しを 出した。** オーナー決定＝おすすめ ぜんぶ・W6 は A案〈1 → 2 → 2 → 3〉＋W-2＋W-3 a・c〈雪原は b・d も〉。ホーム画面版・LINE版・Claude版・サーバー ぜんぶ 出した。**つぎは オーナーが iPhone で 見て「完成」と 言うか どうか → 保留 9**）。43回目は 診断（読むだけ。21こ＝高0・中2・低9・情報10）
- リポジトリ：`Y-s-Apps/uchinoko-biyori`（組織 Y-s-Apps）。ホーム画面版：https://y-s-apps.github.io/uchinoko-biyori/
- ホーム画面版の公開中の版：`sw.js` のキャッシュ名 **`uchinoko-a7d9fe15a5`**（44回目＝診断の 直し。main `b3420de`。`index.html`・`sw.js` の md5 は `21336a4a…`・`2b7a141b…`＝本番を pg_net で 読んで 同じ）。**ぼうけんの ゲームは `games/pome/`**（https://y-s-apps.github.io/uchinoko-biyori/games/pome/ 。41ファイル。キットと ちがうのは `campaign.js` `0283759c…`・`render.js` `0163a1b9…`・`style.css`）。おせわの 結果は 前と 同じ（`compare_home.py`：おなじ）
- Claude版：https://claude.ai/artifact/AwQ68i8D2TL3L2vfC9Bnqs は**バージョン43**（44回目＝診断の 直し〈P-4 の CSS・D-6 の `numOf`〉。version `1796112282-7154`、`index.html` sha256 `b591ba4c…`〈503,949 バイト〉、`run-d92dc9775d54.js` は そのまま。出す 前に `list_files` で バージョン42 が 記録どおり〈`dbdc6a9d…`〉なのを 確かめた。ぼうけんは まだ 入っていない）。**出し方：** `sh src/build.sh` が `src/out/claude/` に そのまま 出せる 形（`index.html`＝いまの 版と 同じ 1行目 `src/claude_head.html`＋中身＋`</body></html>`、`run-<ハッシュ>.js`）を 作る → `publish_files`（slug は UUID `507aa3eb-87ee-4ddc-80e3-61638a697f56`。短い id は ことわられる。`base_version` は `get_artifact` の version。files は かわった ものだけで よい〈patch〉、`capabilities`・`contract`・`title` は はぶく。ゲームが かわって 名前が かわったら 前の `run-*.js` を `remove`）。出す 前に `list_files` の sha256 が 記録と 同じか 確かめる
- ためしの アーティファクト「うちのこ日和 P5 ためし」：https://claude.ai/artifact/G6JjwCoMcYMZ96pctVrYQF （slug `7a36bb48-06ef-452f-8c27-c7e849d00828`。ほんものとは べつ。セーブの キーは `uchinoko-p5test:`、ためしの 子「ためし」、db だけ 宣言）。**2026-11-27 オーナー決定：のこす**（`delete_artifact` は オーナーが たのんだ ときだけ）
- LINE版の画面：Cloudflare Pages（main の push で自動ビルド。**44回目（`b3420de`）の あとの md5 は 本番用・審査用・開発用 `fcc46c1a…`（3か所とも pg_net で 読んで 同じ）、ゲームの ファイル `/run-d92dc9775d54.js` は そのまま**。配信は brotli〈`Content-Encoding: br`〉。`LINE_CFG.oaId` に `@370iymyw`）
  - 本番用 https://uchinoko-biyori.pages.dev/ 、審査用 https://uchinoko-biyori.pages.dev/review/ 、開発用 https://uchinoko-biyori.pages.dev/dev/ （同じページ。ひらいた場所で LIFF ID をえらぶ）
  - ヘッダー（`_headers`）：ぜんぶ（`/*`）に `Referrer-Policy: no-referrer`・`X-Content-Type-Options: nosniff`・`Content-Security-Policy: frame-ancestors 'none'`・`X-Frame-Options: DENY`
  - LIFF URL：開発用 https://miniapp.line.me/2012410263-cuCI7vQS ／審査用 https://miniapp.line.me/2012410264-JD4WhzAb （審査担当者だけ）／本番用 https://miniapp.line.me/2012410265-PutgsCLS （未認証なので URL を知っている人は開ける）
  - チャネルID：開発用 `2012410263`・審査用 `2012410264`・本番用 `2012410265`
  - プライバシーポリシー https://uchinoko-biyori.pages.dev/privacy.html ・利用規約 https://uchinoko-biyori.pages.dev/terms.html （ポリシーは **2026-11-22 改定〈うちのこランの 記録〉**＝本番の ページで 改定日と「うちのこラン」の 文を 確かめた）、お問い合わせフォーム https://forms.gle/aywxktpPZettxFSS7
- LINE版のサーバー：Supabase のプロジェクト「uchinoko-biyori」（`ftakgswltcavwixqxpzi`、東京、組織 `Yuthy's` の無料プラン）。Edge Function `api` は **MCP の version 33**（2026-12-01 44回目＝診断 D-5。`index.ts` は sha256 `f9149651…`〈88,404 バイト・71,165 文字〉、`deno.json` は `game.js` を `b3420de` に 固定〈`numOf`・`cleanText`〉。`get_edge_function` の 結果を python で 手元と くらべて 2つとも 同じ・`/health` は 200・errors 0・`notifyMonth` ok・セッションなしの `/save`・`/act`〈`{"type":{"toString":1}}`〉は 401 `nosession`。デプロイは 1回で とおった）。`js_pet.js` の 絵（`renderPet`・`renderPetSide`・`renderPetBack`）を かえても `game.js` は かわらない＝デプロイ いらない（`build_server.py --check` で 確かめる）。**イベント・きせかえ・おやつの データ（`js_data2.js`・`js_data3.js`）や `ensureState` を かえたら `game.js` が かわる＝デプロイ**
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


## 直近のチャットでやったこと（2026-12-01 15〜17時、44回目：診断の 直し。Fable 5.2）

- **はじめに D-1（必ず）：** `tools/server/api_test.ts` の「もらっていない イベントの きせかえ」を その日に 期間でない もの（5月の 前後は サンタ・ほかは かぶと）で。`line_e2e.py` all passed → `06dd511`。
- **オーナーに 1回 きいた（15時）：** ① 直す もの＝**おすすめ ぜんぶ** ② W6 の 回数＝**A案 1 → 2 → 2 → 3** ③ 天井＝**a＋c、雪原は b・d も** ④ キットの 出どころ＝**わたしが AI で 作った**。
- **直した もの（main `b3420de`）：**
  - **W6（`games/pome/campaign.js`・`render.js`）：** しかけを 6-2 に 1つ・6-3 に 1つ・6-4 に 2つ 足した（ななめに 上がる 荷台・高い 枝へ とびのる）。天井の 両はしに ささえ（もみの 木の 幹・石の 柱・洞窟は 階段）・下に かげ・雪原は もみの 木の 形と ふぞろいの 雪・ヒントは 天井の 前に（P-10）。6-4 の 1つめの 荷台の 位相は 2.75（診断の 写しの 0 だと 走りっぱなしで こえた）。数字と 理由は `tools/pome/CHANGES.md`。
  - **新しい 道具 `tools/pome/w6_hardness.mjs`（`pome_check.py --hard`）：** しかけ ごとに 16とおりの タイミングで。おしっぱなしで こえられるのは 6-1 6・6-2 4と1・6-3 3と7（とびのる）・6-4 4と4と2（どれも 16回中）、止まれば ぜんぶ 16／16。
  - **入口（`src/js_pome.js`・`pome.css`）：** P-2 よこむきで カードを 指で スクロール・P-3 電波なしは ひらかずに ひとこと／ゲームが 出ない ときは 画面に 文・D-8 古い コメント。
  - **P-4（3つの 版。`head.html`・`js_app.js`）：** パズル・ラン・ぼうけんの うしろで おへやの アニメを とめる。ぼうけんの あいだは しぐさ・ひまな ときの 行動も しない。
  - **P-1：** `pome_check.py` に 語の 検査 `words()`（わざと 15とおり まぎれこませて ぜんぶ 見つかる ことを 確かめた）・`docs/PROJECT.md` 6章に 例外と 条件・`_ref/pome-kit/README.md` の 手順に 1行。
  - **D-5・D-6：** `numOf()`（`js_pet.js`）・`cleanText()`・`Persist.readSave`（`ensureState` を 写しで ためす）・サーバーの `type`／名前／`plainValue()`／`TypeError` → 400。`rules_test.mjs`（セーブの 150か所 あまり × 3）・`api_test.ts`（150とおり ほど 送って 500 が 0・errors が ふえない）。
  - **D-9：** キットは オーナーが AI で 作った もの（`docs/PROJECT.md` 5章・`_ref/pome-kit/README.md`）。P-9（`pome_check.py --app` は 時計の しかけが できるまで まつ・`make_routes.mjs` は コースを 指定した ときだけ 書く）。
  - 使いおわった `docs/REVIEW_PROMPT.md` は `_archive/` へ。
- **ためし（ぜんぶ とおった）：** `rules_test.mjs`・`line_e2e.py`（ルール・サーバー・画面の 通し）・`compare_home.py` おなじ・`smoke.py` 6とおり（ふつう・`--dark`・`--size 375x667`・`--fresh`・`--line --android-inset 48`・`--claude`）エラー 0・`linebreak.py`（ホーム画面版 340場面・`--line`・`--claude`）0・`pome_check.py`（照合・語の 検査・キットの Node 6つ・`ice_design`・`make_routes`）・`--touch --app`（32面の 再生・番人 8・帰宅・うちのこ日和の 中で 36こ PASS）・`w6_hardness.mjs` 8つ PASS・`w6_shots.py` 32まい（目で 見た）・`build_run.mjs --check`。`linebreak.py --height 603` も 0（375・390px）。`poses.py` は 回していない（`renderPet` は かえていない）。
- **出したもの：** main `b3420de`（GitHub Pages「pages build and deployment」・Cloudflare Pages とも 成功）→ `deno.json` を `b3420de` に 固定して **api version 33** を デプロイ → `60e06ba` → **Claude版 バージョン43** → この 記録の コミット。本番は pg_net で 手元と md5 同じ（ホーム画面版 `index.html` `21336a4a…`・`sw.js` `2b7a141b…`・`games/pome/` の `campaign.js` `0283759c…`・`render.js` `0163a1b9…`、LINE版 3か所 `fcc46c1a…`）。
- **そのまま・あとで：** P-5（実機の あと）・P-6・P-7・P-8・P-11（Claude版に 入れる 前）・P-12・D-2・D-3・D-7。D-4 は オーナーが GitHub の「Security」タブを 1度 見る。レポートの 追記に あった「よこむきの まま とじたら『たてに もどしてね』の ひとこと」は オーナーが 決める（まだ きいていない）。

## その前（2026-12-01 4〜6時、43回目：完成の 前の 包括的な 診断。Fable 5.2）

- **した こと：** `docs/REVIEW_PROMPT.md` の とおり、`0282c5c` の つぎから main `4055f54` まで（`games/pome/` は キットの まま の ファイルも ぜんぶ）と アプリ ぜんたいの セキュリティ・UI を 読むだけで 診断。**コード・サーバー・DB・Claude版・`games/pome/` は かえていない**（push したのは この ファイルだけ）。レポートは 診断レポートの いちばん うしろの 章「完成の 前の 包括的な 診断（2026-12-01・Fable 5.2）」（段階0〜11）。
- **結果：セキュリティで「完成の 前に 必ず」は 0。** 見つけた こと **21こ（高0・中2・低9・情報10）**＝ぼうけん P-1〜P-12・ほか D-1〜D-9。本番（3つの 版・`api` version 32・DB の 権限と RLS・cron・Storage）は ぜんぶ 手元の main と 同じ。
  - **必ず（1こ）：D-1**（中・道具）`tools/server/api_test.ts` 341行が `ev_santa` で「もらっていない きせかえ」を ためす → **12/1〜12/25 は `line_e2e.py` が かならず FAILED**（274 ok・1 FAIL。サーバーは 正しい）。直しの チャットの さいしょに。
  - **できれば：** P-1（中。ゲームは 同じ オリジン＝`pome_check.py` に 語の 検査・6章に 例外と 手順）・P-2（カードを 出した まま よこむきで 下の ボタンに とどかない）・P-3（電波なしで まっくら）・P-4（ぼうけん・パズル・ランの うしろで おへやが うごきつづける）・P-5（ホーム画面に 追加した ゲームは 記録が べつ＝実機の あと）・P-10（W6 の 天井の 見た目＝W-3）・D-4（オーナーが GitHub の「Security」タブを 1度 見る）・D-5（`{"toString":1}` で `/act`・`/save` が 500）・D-6（同じ 形の セーブで `ensureState` が 例外。D-5 と いっしょに。`game.js` が かわる＝デプロイ）・D-9（キットの 出どころの 記録。商用は 専門家に）。
  - **あとで・そのまま：** P-6・P-7・P-8・P-9・P-11（ゲームに キーボードが ない＝Claude版に 入れる 前）・P-12（ゲームの 中の 文は 漢字が 多い）・D-2・D-3・D-7・D-8。
- **W6 の 案（手元の 写しで 作って キットの ためしと `ice_design.mjs` が とおる ことまで 確かめた。`campaign.js` の かえる ところは レポート 段階2 の 表に そのまま）：** W-1 **A案 1→2→2→3**（おすすめ）／B案 1→1→2→2、W-2 ななめに 上がる 荷台（6-2・6-4）と 高い 枝へ とびのる（6-3）、W-3 a ささえ・b 木の 形・c かげ・d ヒントの 帯（おすすめ a＋c、6-1・6-3 は b・d も）。いまの かたさ（おしっぱなしで こえられる わりあい）：6-1 31%・6-2 25%・6-3 13%・6-4 19%。
- **道具（ぜんぶ 動かした）：** `rules_test.mjs`・`run_min.mjs`・`pet3d_test.mjs`・`build_run.mjs --check`・`build_server.py --check`・`smoke.py` 7とおり・`compare_home.py`（HEAD と `0282c5c`）・`linebreak.py`（3つの 版・`--height 603`）・`poses.py --no-ref`（`--dark` も）・`run_shots.py`（3つの 版）・`pome_check.py`（`--touch --app`・`--mirror`）・`w6_shots.py`・キットの `fortress_wall`・`rotation`・`transition`・`release`＝とおった。**`line_e2e.py` だけ FAILED（D-1）。** `pome_check.py --app` は ほかの 重い ためしと 同時だと 止まる ことが ある（P-9。ひとりで 30/30）。
- **オーナーの 返事（2026-12-01 14時）：** ① 直す もの・② 入れる W6 の 案は **まだ きまっていない → 直しの チャットの はじめに 1回 きく**（下の プロンプトは その 形）。おすすめは レポート 段階11（D-1 → W6 と P-10 → P-2・P-3・P-4 → P-1 → D-5・D-6 → D-9 の 記録・D-8・P-9／W-1 A案＋W-2＋W-3 a・c、6-1・6-3 は b・d も）。
- **実機の 結果（2026-12-01 14時・オーナーの iPhone の LINE）：いまの LINE版は よこむきに なった＝ぼうけんは LINE版に 入れられる（iPhone）。** LINE の 帯（題・⋮・×。44pt）は 上に のこる → ページは 約 852×349pt。手元で ゲームを 852×349・734×349・667×331・844×346 で ひらいて、ボタン ぜんぶ 画面の 中・スクロールなし・エラー 0。よこむきの おへやは まんなかに はば 約 448pt、ポップアップは 中で スクロールして ボタンに とどく（前からの 動き）。レポートの いちばん うしろ「追記（2026-12-01 14時）」。
- **外の 決まり（2026-12-01 に 確かめた）：** LINE の 広告の ページは メモと 同じ・LINEミニアプリポリシー（さいごの 改定 2026-10-14）に ゲームだけの 決まりは なし・LIFF は エッジパスで v2.32.0。ポリシー・規約・補足資料は いまの LINE版と 合っている。

## その前（2026-12-01 4時、42回目：実機の 結果・診断の プロンプト。Opus 5.5）

- **はじめに オーナーに きいた（4時）：**
  - **ぼうけん：** W6 の 新しい しかけ・大きく した ボタン・アプリの 中の「ホーム画面に 追加」・音は **ぜんぶ OK**（保留 8 の のこりは 済み）。**声：**「氷の しかけは いい 感じだけど、-4 に 向かうに つれて 回数を ふやしたり、揺れる 枝の 高さを 変えたり すると いいかも。あと、何も ない 頭上に 突然 天井が 現れるから、天井の UI を 調整した ほうが いいかも」→ 診断で 面ごとの 案を 出して もらい、直しの チャットで 入れる（オーナーが 先に 入れたいと いえば この 順を かえる）。
  - **N-3（ゆかの 小物・クリスマスの ツリー）：** ゆかに のって 見える＝OK。
  - **クリスマスの 雪：** なめらか＝OK（N-1 の 実機。保留 1 の クリスマスは 済み）。
  - **お父さんの よるの おしらせ：** まだ きいていない（保留 0。12/5 23時の リマインドの とき）。
- **オーナー決定：** 「完成」と する 前に いつもの 包括的な レビュー・診断を する。今回は **Claude Fable 5.2**。→ プロンプトを `docs/REVIEW_PROMPT.md` に 作った（範囲：前の 診断が 見た `0282c5c` の つぎから main の さいごまで＝診断の 直し `4cb61a4`・ぼうけん `00c7274`〜`942d8ff`〈`games/pome/` は キットの まま の ファイルも ぜんぶ〉・N-3、そのうえで アプリ ぜんたいの セキュリティ。ぼうけんを 同じ オリジン・sandbox なしの iframe で うごかしている こと・ゲームの ES モジュールの キャッシュ・LINE版の `_headers` の `X-Frame-Options: DENY`〈ほかの 版に 入れる とき〉・W6 の 案・保留 7 の 広告の メモ・キットの 出どころ も 見て もらう）。前の プロンプトは `_archive/REVIEW_PROMPT.md` の まま（使いおわったら 上書き）。
- アプリ・サーバー・Claude版は かわらない（書類だけの コミット）。

## その前（2026-12-01 3〜4時、41回目の つづき：ぼうけんの 直し・N-3。Opus 5.5）

- **オーナーの 声（6-1 まで あそんで）：** ①「氷が 滑るのを もっと 生かしたい。いまは そのまま 走って いれば ゴールできて しまう」②「左右の 矢印ボタンを もう少し 大きく」③「ホーム画面に 追加 → ひとりで ひらく を おすと、共有ボタンも × も 出ず 全画面に なるだけ。開きなおせば うちのこ日和に もどる」④「直しや 調整が 完成したら 他の 版にも 入れる」⑤「この 実装 いがいにも 直す ところ・確かめる ところが あるはずだから まとめて やろう」。
- **した こと：**
  - ①：`games/pome/campaign.js` の W6 の 4面に「氷の 端で 止まって 待つ」しかけ（低い 天井＋左右に 動く 荷台・枝）。`render.js` の 天井の 絵（雪の もみの 枝・石の はり）。`node tools/pome/ice_design.mjs`：右を おしっぱなしでは 4面とも とどかない・止まれば ゴール。くわしくは `tools/pome/CHANGES.md`。**`games/pome/` は これから うちのこ日和で 直す**（`tools/pome/SHA256SUMS`・`routes.json`・`pome_check.py --write-sums`）。
  - ②：`games/pome/style.css`（左右 約 88×71・ジャンプも 高さを そろえた）。
  - ③：アプリとして ひらいている ときは「ひとりで ひらく」を 出さず、URL を コピー → Safari に はりつけ → 共有 →「ホーム画面に追加」（`PomeUI.inApp()`）。
  - ⑤：**N-3**（植木ばち・ランプ・季節の 置きものを ゆかの 上に・接地の かげ・`floorItem`。3つの 版。Claude版も 出しなおし）。**確認：** お父さんの よるの おしらせは 11-29・11-30 の 21時に とどけた（`notify_runs` の `sent` 1・お父さんの `notified_on` 11-30。お父さんが 見たかは きく）。クリスマスの 雪は ヘッドレスで カクッと しない（`smoke.py` の 天気の ためし）＝実機は オーナー。
  - ④：他の 版は オーナーが iPhone で「完成」と いってから（下の 保留 9）。
- **出したもの：** main `942d8ff`（GitHub Pages・Cloudflare とも 成功）→ Claude版 バージョン42。本番は pg_net で 手元と md5 同じ（ホーム画面版 `index.html` `b320b5e9…`・`sw.js` `924caabe…`・`games/pome/` の `campaign.js` `b332df18…`・`style.css` `8b5f282c…`・`render.js` `60270436…`、LINE版 `ae3dfb5a…`）。公開 URL の オリジンで `pome_check.py --app --url … --mirror` 29こ PASS。
- **ためし：** `ice_design.mjs` 4面 PASS・`make_routes.mjs` 32面・キットの Node の ためし 6つ・`touch_campaign.py`（`tools/pome/routes.json`。32面・番人 8・帰宅）・キットの `fortress_wall`・`rotation`・`transition`・`release`・`pome_check.py --app` 30こ（6-1 の 荷台を タッチで わたる も）・`w6_shots.py`（W6 の しかけの スクリーンショット）・`smoke.py`（ふつう・`--dark`・`--size 375x667`・`--fresh`・`--line --android-inset 48`・`--claude`）・`linebreak.py`（ホーム画面版 338・LINE版 391 場面 0）・`compare_home.py` おなじ・`build_server.py --check` 同じ（サーバーの デプロイ なし）。`line_e2e.py` は 回していない（N-3 は おへやの 見た目だけ）。

## その前（2026-12-01 0時〜、41回目：ぼうけん〈ポメと風の帰り道〉。Opus 5.5）

- **きっかけ（オーナー）：** 添付の 移植キット `pome-integration.zip`（よそで 作られた スマホ横持ちの 2D 横スクロール「ポメと風の帰り道」。全32面・8体の 番人・帰宅の エンディング）を 新しい 機能に。キットの 移植の 依頼文（`_ref/pome-kit/CLAUDE-PROMPT.md`）どおり：構成を 先に 見る・`/games/pome/` に 相対パスの まま・日本語の 入口・ログインなしの URL・iframe は 仕様書 8節・ホーム画面に 追加できる 独立した URL・親の 認証／CSS／manifest／データは そのまま・氷の 手触りの 確かめ・実機と エミュレーションを わけて 報告。
- **した こと（main に push。コミットは 下）：**
  - ZIP の 85ファイルを `SHA256SUMS` で 照合（ぜんぶ 同じ）。`dist/` を ルートの `games/pome/` に そのまま（41ファイル。手で 直さない）、仕様書・ためし・`routes.json`・`SHA256SUMS`・依頼文を `_ref/pome-kit/`（README に 新しい キットの 入れ方。`handoff/assets/`＝画像の Base64 は 入れていない）。
  - 入口：`src/js_pome.js`（`PomeUI`）・`src/pome.css`・`build.sh` の `POME_HOME=1`（ホーム画面版だけ。CSP に `frame-src https://y-s-apps.github.io/uchinoko-biyori/games/pome/`）。「あそぶ」の 4つめ「ぼうけん」（2れつ）→ `#pomePage`（たてむき：帯〈×・題・ホーム画面に 追加〉＋ iframe、よこむき：iframe だけ・タイトルと エンディングの ときだけ 左上に ×）→ ホーム画面に 追加の カード（ひとりで ひらく・URLを コピー）。とじると iframe ごと はずす。`S`・ルール・サーバーは かわらない。
  - `sw.js` は `games/` を さわらない（ゲームの 更新で 古い モジュールと まざらない ように）。
  - ためし：`tools/pome_check.py`（新しい）・`smoke.py` の `pome_checks`・`linebreak.py` の ぼうけんの 3場面。`smoke.py` の 手元の サーバーは CSP の `games/` の URL も 手元に かえる。
  - 書類：`docs/PROJECT.md` 5章「ぼうけん」・6章「安全のための決まり」・8章、`CLAUDE.md` の 表と 守ること。
- **確かめた こと（ぜんぶ ヘッドレスの Chromium。実機では まだ）：** キットの Node の ためし 6つ（氷：通常 12.8・氷 81.7・氷で 逆 38.4 ゲームpx）・`touch_campaign.py routes.json`（32面 ぜんぶ・番人 8・帰宅・32件の 保存・W8 の 再プレイ・6-1 の 氷・2-2 の 風・回転・pagehide）＝キットの まま と `games/pome/` の 両方。`pome_check.py --app` 28こ（うちのこ日和の 中の iframe で 匿名で はじめから・右を おしたまま ジャンプ 4回・6-1 の 通常床／氷／逆入力／氷から 通常床・2-2 の 風の 再上昇・たてむきと 離席で 一時停止 → つづける・1-1 クリアの 記録・「つづきから」・ホーム画面に 追加の カードと 新しい タブ・manifest と アイコン 3つ＋apple-touch-icon・親へ もどる〈おかえり！〉・Service Worker が `games/` を とっておかない・CSP の 違反 0）。キットの `fortress_wall.py`・`rotation.py`・`transition.py`・`release.py`（手元の 配信と 埋めこみ）も PASS。`smoke.py` ふつう・`--dark`・`--size 375x667`・`--fresh`・`--line --android-inset 48` エラー 0、`linebreak.py` 0、`compare_home.py` おなじ、`build_server.py --check` 同じ。**Claude版・LINE版の 出力は md5 が 前と 同じ**（Claude版の 出しなおし・サーバーの デプロイ なし）。
- **出したもの：** main `00c7274`（GitHub Pages「pages build and deployment」成功）＋ この 記録の コミット。**作業環境から github.io には とどかない**ので、本番は pg_net（`net.http_get`）で 見た：`index.html` `7c3ba72c…`・`sw.js` `14fd35ff…`・`games/pome/` の `index.html`（`games/pome/` でも）・`game.js`・`physics.js`・`style.css`・`courses.js`・`campaign.js`・`manifest.webmanifest` が 手元と md5 同じ、`title.webp`・アイコン 180／192／512・カードは 200 で `content-length` が 同じ（192 は 1回目だけ CDN の 503 → すぐ 200）、MIME は js・css・webp・png・svg・`application/manifest+json` で 正しい・リダイレクトなし（ログインなしで 200）。LINE版の 本番は `8c8c88a7…` の まま。そのうえで 公開 URL の オリジン・CSP の まま 手元の 同じ ファイルを 配る `pome_check.py --app --url https://y-s-apps.github.io/uchinoko-biyori/ --mirror` が 27こ PASS（Service Worker は とめる）。**iPhone の 実機・ほんとうの 回転・音・ホーム画面への 追加そのものは まだ**（保留 8）。
- **広告の メモ（保留 7）も 見なおした：** LINE Developers の「LINEミニアプリに広告を掲載する」は 11-28 の 記録と 同じ。ぼうけんは ホーム画面版だけで 広告・課金の 入口も ない＝ぶつからない。

## それより 前（40回目まで）

- 40回目（ナレッジの 整理）・39回目（11-27 の 診断の 直し・N-1・N-2）・38回目より 前は、`docs/PROJECT.md` 8章・`_archive/HISTORY.md` と この ファイルの git の 履歴（`3138557` より 前）に。39回目で 足した しくみは 下の「気をつけること」に のこして ある。

## 保留・オーナーの判断待ち（つぎのチャットのはじめに）

0. **お父さんの よるの おしらせ（のこり 1つ）。** お父さんは 11-27 21:01 に オンに した。21時に きょうの おねがいが のこっている 日だけ とどく（ぜんぶ かなえた 日・14日 ひらいていない 日は とどかない）。とどかない ときは：お父さんが 公式アカウント（`@370iymyw`）を 友だちに しているか・ブロックしていないか・その日 おねがいが のこっていたか。サーバーは `select day, made_at, used_at, done_at, sent, skipped, failed, note from app.notify_runs order by day desc limit 3;`（だれかは 出ない。`sent` の 数だけ）。
   - **11-28 23時の 確かめ（39回目の チャットの 予約）：** その日 21時の 回は ふつうに おわったが `sent` 0・`skipped` 2＝お父さんも オーナーも その日の おねがいを ぜんぶ かなえていたので だれにも おくらなかった（決まり どおり）。お父さんの `notified_on` は まだ null（一度も おくっていない）。お父さんの 子の 名前も だいず。ためすには お父さんに おねがいを 1つ のこして 21時を まってもらう。
   - **リマインド（39回目の チャットに 予約。そのチャットに とどく）：** 12/1 8時（クリスマスの 雪）・**12/5 23時（お父さんに よるの おしらせが とどいたか。オーナーの たのみで 1週間後）**・12/26 8時（としこし）。新しい チャットに うつっていても、オーナーから この 3つの 結果を きく。
   - **11-29・11-30：** サーバーは 21時に お父さんへ おくった（`notify_runs` の `sent` 1・お父さんの `notified_on` 11-30）。**12-01 4時：オーナーは まだ お父さんに きいていない**（12/5 23時の リマインドで きく）。
1. **12/26 から としこし（オーナーは「その時に 見る」）。** みかんのぼうし・みかんゼリー・こたつと みかん（こたつも N-3 の `floorItem`）。おかしければ `1567b54`（季節イベント。**サーバーも かわっている**ので もどすなら `deno.json` も 前に して デプロイ）を `git revert`。**12/1 からの クリスマスの 雪は なめらか（2026-12-01 オーナー＝N-1 の 実機 OK）・ツリーも ゆかに のって 見える。**
2. **うちのこラン：完了（2026-11-28）。** 「そのまま」の 一覧と これから さわる ときの 決まり（ランキングを 足すなら R1-4・R2-3 を 見なおす・Dependabot の PR は 手で マージしない）は `docs/PROJECT.md` 5章「うちのこラン」の おわり（記録は `_archive/RUN_DESIGN.md` 18章）。
3. **お父さんの 確かめ（2026-11-28 9時の 返事）：** ① 公式アカウントの「あそぶ」から ひらく → OK（トーク画面から いけた）② 名前や 毛の色を かえても もどらない → OK ③ ランを 1本 → おもくない ④ おへやの うごき → OK ⑤ よるの おしらせ → これから ⑥ Android なら 下の すき間 → OK（または 関係ない）。
4. ためしの アーティファクト「うちのこ日和 P5 ためし」（slug `7a36bb48-06ef-452f-8c27-c7e849d00828`）は **のこす（2026-11-27 オーナー決定）**。見本 5（slug `81f73f8f-…`）・見本 4（slug `11962d6f-…`）・見本 3（slug `fc7cec86-…`）・見本 2 も 記録として のこしている。
5. **（オーナーが 決める・いそがない）** 2D の 絵の ヨークシャーテリアも「せなかだけ ブルー」に するか（`renderPet`。3つの 版。**いまは サーバーの デプロイ いらない**）。
6. **（あとで・情報）** P5-3 シートを いちばん上で 下に 引くと LINE の 最小化、P5-4 ダークで ブルーベリーが 見わけにくい、P5-5 高さ 500px より ひくい 画面は パズルが たてに スクロール、P5-6 `smoke.py --claude` は パズルを とおらない。包括的な 診断で「直さない」に した もの（C1-1・C1-2・C1-5・C2-2・ランの「そのまま」）は 下の 表。C8-4（個人事業主に なった あとの ポリシーの 提供者の 書き方）は 個人事業主に なったら 専門家に（約束②の 別プロジェクト）。
7. **（オーナーが 決める・いそがない）LINE版の 広告。** 2026-11-28 オーナーから「収益化の ひとつとして 広告も 考えている。申しこみが まだ なので 記録だけ」。しらべた ことと 入れる ときに かえる もの（ポリシー・規約・`LineNotice`・CSP、5章の「広告の 入口は ありません」）は `docs/PROJECT.md` 10章「メモ（2026-11-28、広告）」。はじめるのは オーナーが LINEヤフー広告の ネットワークパートナーに 申しこんで サイト審査に 通ってから（未認証でも 出せる）。**つぎに 何かを 実装・チェック する ときに、この メモも あわせて 見なおす**（2026-11-28 オーナー。LINE の 広告の ページが かわっていないか・あたらしい 実装が メモの「そのまま 守る こと」「置き場所の 案」と ぶつからないか）。
8. **（41回目）ぼうけん（ポメと風の帰り道）の 実機。** **→ 2026-12-01 17時（44回目）：診断の 直しを 出した（W6 は 1 → 2 → 2 → 3・天井の 見せ方・入口の P-2〜P-4）。オーナーが iPhone で 見る ことは 下の「次にやること」の 表。「完成」と 言ったら 保留 9。6-4 が 長すぎる なら まんなかの しかけを 1つ はずす（`tools/pome/CHANGES.md`）。P-5（ホーム画面に 追加した ゲームの 記録が べつか）の 結果も きく＝べつなら カードに 1行。** **→ 2026-12-01 6時（43回目）：診断 済み。W6 の 声 3つには 案 W-1〜W-3（レポート 段階2・段階11）。オーナーが えらんで 直しの チャットで 入れる（おすすめ：W-1 A案＋W-2＋W-3 a・c、6-1・6-3 は b・d も）。直した あと オーナーが iPhone で 見る ことは レポート 段階11「実機で 確かめる こと」（W6 の かたさと 6-4 の 長さ・ホーム画面に 追加した ゲームの 記録が べつか〈P-5〉・カードを 出した まま よこむき〈P-2〉・機内モード〈P-3〉）。** **→ 2026-12-01 4時（42回目）：W6 の 新しい しかけ・大きく した ボタン・アプリの 中の「ホーム画面に 追加」・音 は ぜんぶ OK（オーナー）。のこりは オーナーの 声（6-4 に 向かって「止まって まつ」回数を ふやす・揺れる 枝の 高さを かえる・何も ない 頭上に 突然 天井が 現れる）＝完成の 前の 包括的な 診断（Fable 5.2。`docs/REVIEW_PROMPT.md`）で 案を 出して もらい、直しの チャットで 入れる。** 下は それまでの 記録。**41回目の つづきで：タップの ずれは 直った（6-1 まで あそべた）。のこり：W6 の 新しい しかけ（6-1〜6-4。氷の 端で 止まって 荷台を まつ）が むずかしすぎ・やさしすぎ ないか、大きく した ボタン、アプリの 中の「ホーム画面に 追加」（URL を コピー → Safari）、音。** **さいしょに：よこむきで ボタンを おすと 反応せず 少し 下で 反応した（2026-12-01 2時、入れなおした ホーム画面版）→ うしろの ページの 固定・回転の あとの はかりなおし・transform なしで 直した つもり。まだ ずれる なら、iframe を やめて ゲームを トップで ひらく 形（もどる 道を どう するか）か、ゲームだけを ホーム画面に 追加する 形を すすめる。ずれの 大きさ（ボタン 半分くらい／1こ ぶん）と、たてむきに もどして また よこにすると かわるかを きく。** iPhone の ホーム画面の うちのこ日和を ひらきなおして「あそぶ」→「ぼうけん」：① よこむきで あそべるか（ノッチ・ホームバーに ボタンが かからないか）② 音が 出るか（さいしょの タップの あと。消音スイッチ）③ 6-1 の 氷の 手触り（指を 離すと すべる・逆を おすと 止まって もどる・ふつうの 雪に もどると すぐ 止まる）④ たてむきに すると とまって 帯の × で もどれるか ⑤ 「ホーム画面に 追加」→「ひとりで ひらく」→ Safari の 共有 →「ホーム画面に追加」で 夕焼けの ポメの アイコンが できて、そこから ひらけるか。どれも ヘッドレスの Chromium の エミュレーションでは とおっている。
9. **ぼうけんを Claude版・LINE版にも 入れる（2026-12-01 オーナー決定：直しや 調整が 完成したら）。** **→ 2026-12-01 17時（44回目）：P-1 の 検査（`pome_check.py` の 語の 検査）と D-9 の 記録（キットは オーナーが AI で 作った もの）は 済み＝LINE版に 入れる 前の 2つは 片づいた。のこりは オーナーの「完成」→ レポート 段階9 の 入れ方（LINE版が 先・`POME_LINE`・`_headers`・CSP・すき間・補足資料と ポリシーに 1行ずつ／Claude版は ためしの アーティファクトで iframe・キーボード P-11）。広告・課金と いっしょに つかう 前に AI サービスの 利用規約と 専門家（`docs/PROJECT.md` 5章「出どころ」）。** **→ 2026-12-01 6時（43回目）：入れ方と のこりは レポート 段階9。おすすめ＝3つの 版で 同じ `js_pome.js`・版ごとの スイッチ（`POME_LINE`・`POME_CLAUDE`。ランと 同じ 形）。LINE版が 先：① さきに 実機で「いまの LINE版を ひらいて スマホを よこに すると 画面が よこむきに なるか」（**→ 2026-12-01 14時：オーナーの iPhone は なった〈LINE の 帯 44pt が 上に のこる・ページは 約 852×349pt・ゲームは その 大きさに 入る〉。のこりは お父さんの 端末。** 入れる ときは LINE の × が ミニアプリ ぜんたいを とじる こと・ゲームの「×」が 帯の 下で セーフエリアを よけるか・`pome_check.py --app` と `smoke.py --line` に 852×349・667×331 を 足す）② P-1 の 検査 ③ `games/pome/` を `out/line/games/pome/` に・`_headers` の `/games/pome/*` だけ `X-Frame-Options`・`frame-ancestors` を `SAMEORIGIN`・`'self'` に して `Cache-Control: no-cache`・`line_head.html` の `frame-src`・Android の すき間・「ホーム画面に 追加」の カードは 出さない・補足資料の 4 に 1文・ポリシーの「端末に 保存する もの」に 1行。Claude版：① さきに「うちのこ日和 P5 ためし」で 自分の ファイルの iframe が ひらくか ② キーボード（P-11）③ `publish_files` に 41ファイル（2.7MB）・記録は まず 端末だけ・カードは 出さない。キットの 出どころの 記録（D-9）は LINE版に 入れる 前に。** **順番（2026-12-01 4時 オーナー決定）：完成の 前の 包括的な 診断（Fable 5.2）→ 直し（W6 の 声も）→ オーナーが 実機で「完成」→ ここ。** 診断で 入れ方と のこりも 出して もらう（LINE版は `_headers` の `/*` に `X-Frame-Options: DENY`・`frame-ancestors 'none'` が あって 同じ オリジンの iframe も とまる＝ゲームの フォルダだけ かえる 必要）。オーナーが 実機で「完成」と いったら 入れる。 41回目は ホーム画面版だけ（Claude版・LINE版の 出力は かわらない）。おすすめ：まず ホーム画面版で あそんで みてから。LINE版は ミニアプリの ポリシー・LINE の 中で よこむきに なるか・認証審査の 前の 変更、Claude版は アーティファクトに 41ファイル＋iframe と CSP の 確かめが いる。Android で うちのこ日和を アプリとして 入れていると（manifest が たて）iframe では よこに ならない かも＝ゲームだけを ホーム画面に 追加する ほうを すすめる。
- おたすけ：ホーム画面版は1日おき。LINE版は「前回から7日」。
- ホーム画面版の だいずは 控えとして のこっている（正本は LINE版）。

## 次にやること

- **オーナーが iPhone で 見る（44回目の 直しの あと）：** ホーム画面の うちのこ日和を ひらきなおす（出して 10分は ゲームの 古い ファイルと まざりうる＝P-6。10分 たってから）。

  | 見る こと | めやす |
  | --- | --- |
  | 「あそぶ」→「ぼうけん」→ ワールド 6（6-1〜6-4） | 6-2・6-3・6-4 の 新しい しかけが むずかしすぎ・やさしすぎ ないか。6-4 は 長すぎないか（約 31秒。長ければ まんなかを 1つ はずす）。天井が「屋根・木の 下」に 見えるか |
  | ホーム画面に 追加した ゲーム（夕焼けの アイコン）と アプリの 中の ゲーム | クリアの 記録が 同じか べつか（P-5。べつなら カードに 1行 足す） |
  | たてむきで「ホーム画面に 追加」の カードを 出した まま よこむきに | カードを 指で スクロールして「とじる」に とどくか（P-2） |
  | 機内モードで「ぼうけん」 | 「ぼうけんは ネットに つないで あそんでね」と 出て ひらかない（P-3） |
  | ぼうけん・ラン・パズルを 長めに | 熱く なりにくいか・とじた あと おへやが ふつうに うごくか（P-4） |
  | 前からの のこり | 12/26 からの としこし（保留 1）・お父さんの よるの おしらせ（保留 0。12/5 23時） |

- **オーナーが「完成」と 言ったら → 保留 9（ぼうけんを LINE版・Claude版に）。** 入れ方は 診断レポート 段階9 と 追記（LINE版が 先。iPhone の LINE は よこむきに なる＝確かめずみ）。P-1 の 検査と D-9 の 記録は 済み。
- **直して ほしい と 言われたら：** W6 の しかけは `games/pome/campaign.js` → `ice_design.mjs` → `w6_hardness.mjs` → `make_routes.mjs <コース>` → `pome_check.py --touch --app` → `w6_shots.py` → `CHANGES.md` と `--write-sums`。
- **オーナーの 手で（いそがない）：** GitHub の リポジトリの「Security」タブを 1度 見る（D-4。Dependabot などの 警告。作業環境からは 読めない）。
- 認証審査の 申請は **時期 未定**（個人事業主に なってから。申請の 日に 補足資料の 文を 画面と もういちど くらべる）。認証審査を申請したら：審査は1〜2週間、「審査中」は 画面とサーバーを 変えない。

### つぎに 直す もの（2026-11-28 オーナーが 見つけた）

| 番号 | 中身 | 原因と 直し方の 案 |
| --- | --- | --- |
| N-3（**2026-12-01 済み**：下の はし 64.5%・接地の かげ・`floorItem`。オーナーの 実機で OK） | **ゆかの 小物が ゆかに 置かれて いなくて うかんで 見える**：植木鉢・ランプ・季節の 置きもの（いまは もみじがりの おちばと やきいも）（11-28 23時、オーナーの iPhone・LINE版・夜の だいず。スクリーンショットは チャットだけ＝リポジトリには 入れない） | **原因：** 3つとも 下を かべと ゆかの さかいめ（60%＝`.floor` の 上の 白い はばき 9px）に そろえていて、ゆかの 上に のっていない・かげも ない。`.plant` は `top:60%`・`translateY(-92%)`＝はちの 底が はばきの 上、`.lamp` は `translateY(-94%)`＝台が さかいめより 少し 上（かべに うく）、`.evdeco .evitem` は `top:61.5%`・`translateY(-100%)`＝絵の 下の よはく（viewBox の 下 2〜4）の ぶん うく。季節の 置きもの 13こ（つゆは つりさげ＝のぞく）が みな 同じ 場所。**案（おすすめ）：** 下を ゆかの 中（はばきより 下）へ おろし、`.pet-floor` と 同じ 色の 接地の かげ（だ円）を 足す。置きもの ごとに 絵の 下の よはくを そろえる（13こ ぜんぶ 見る）。ランプを うごかすなら 夜の あかり（`.shade` の `92% 46%`）も。**確かめ：** まどの 下の 立ち位置（`WIN` x22・y70）・ラグ・ベッド・ごはん皿と かさならないか、うちのこ（y 66〜90）より 奥に 見えるか、ゆか 5しゅるい × ライト・ダーク・夜・375px・LINE版。見た目だけ（`head.html`・`body.html`・`js_features.js` の `SEASON_DECOR`＝サーバーの `game.js` には 入らない＝デプロイ いらない）。ホーム画面版の `index.html` も かわる＝だいずの アプリも 更新・Claude版も 出しなおす |

### 診断の 直し：だれが なにを したか（2026-11-28 済み）

| 番号 | 中身 | どう した |
| --- | --- | --- |
| N-1 | おちば（雪・花びらも）が 1周ごとに カクッ | 天気ごとの `@keyframes`（`4cb61a4`） |
| N-2 | ポップアップで 耳の 先が 切れる | `overflow:visible`・上に 8px（`4cb61a4`） |
| C6-1・C6-2・C5-1・C5-2・C2-1・C2-3・C5-3・C2-4・C6-3 | 画面・LINE版・ためし | 直した（`4cb61a4`） |
| R3-4・R3-2・R1-2・R5-4 | ラン | 直した（`4cb61a4`。R3-2 の 実機も お父さんで OK＝ラン 完了） |
| C1-3・C7-1 | サーバーの ログ・月の 通数 | 直した → api version 32 |
| C8-3 | Lighthouse | 圧縮なし 73点・gzip 96点（本番は brotli）＝直さない |
| C8-2・C8-5・C4-1・C4-2・C7-2・C3-1 | 書類 | 直した |
| C8-1 | 公式アカウントの 入口 | オーナーが 設定（11-28）→ お父さんも ひらけた（済み） |
| C1-4 | Data API の 自動公開 | オーナーが オフ（11-28 済み） |
| C8-4 | 個人事業主に なった あとの ポリシーの 提供者 | 個人事業主に なったら 専門家に |
| C1-1・C1-2・C1-5・C2-2・R1-4・R2-3・R2-4・R2-5・R3-3・R5-3・R6-4 | ― | 直さない（理由は 診断レポートと `docs/PROJECT.md` 5章「うちのこラン」） |

### つぎの チャットに 貼る プロンプト

**つぎは オーナーの 実機の 結果しだい。** 新しい チャット（プロジェクト「uchinoko-biyori」の 中。モデルは Opus 5.5 で よい）に、下を 貼って、【　】を うめる。

```
うちのこ日和の つづきです。前の チャット（44回目）で「完成の 前の 包括的な 診断」の 直し（W6 を 1→2→2→3・天井の 見せ方・ぼうけんの 入口・うしろの おへやを 止める・語の 検査・サーバーの かたさ）を ぜんぶ 出しました。
GitHub の Y-s-Apps/uchinoko-biyori を push できる 形で つないで、CLAUDE.md・docs/PROJECT.md・docs/HANDOFF.md を 読んでから はじめてください。

・わたしが iPhone で 見た 結果（HANDOFF「次にやること」の 表）：
  - W6（6-2・6-3・6-4 の かたさ・6-4 の 長さ・天井の 見た目）：【よい／ここを 直して：…】
  - ホーム画面に 追加した ゲームの クリアの 記録（P-5）：【アプリの 中と 同じ／べつ／まだ 見ていない】
  - カードを 出した まま よこむき（P-2）・機内モード（P-3）・熱さ（P-4）：【よい／気に なる：…】
・ぼうけんは【完成です → 保留 9（LINE版・Claude版に 入れる）へ／まだ 直したい】。
・保留 9 に すすむ ときは、診断レポート https://claude.ai/artifact/8kuQtwwyAD9RJ42PPy7GU6 の「完成の 前の 包括的な 診断」段階9 と 追記（LINE版が 先。iPhone の LINE は よこむきに なる ことを 確かめずみ）の 入れ方で。決めないと すすめない ことだけ はじめに 1回 きいてください。
・進め方：CLAUDE.md の 作業の流れ。games/pome/ を 直したら tools/pome/CHANGES.md・python3 tools/pome_check.py --write-sums（語の 検査も 通る こと）。3つの 版が かわったら Claude版も、サーバーや game.js が かわったら デプロイも。
```

## 気をつけること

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
