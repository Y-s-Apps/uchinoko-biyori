# 完成の 前の 包括的な 診断（Claude Fable 5.2）：あたらしい チャットに貼るプロンプト

2026-12-01 に ソーイが 作った（前の 版〈認証審査の 前の 包括的な 診断・2026-11-27〉は `_archive/REVIEW_PROMPT.md`、その 前の 版は git の 履歴）。モデルを **Claude Fable 5.2** に した **あたらしい チャット**（プロジェクト「uchinoko-biyori」の 中。作った チャットとは べつ＝作った 目で 見ない ため）に、下の「ここから」〜「ここまで」を そのまま 貼ります。

- **オーナー決定（2026-12-01）：** ぼうけん（ポメと風の帰り道）と その あとの 直しを「完成」に する 前に、いつもの 包括的な レビュー・診断を する。モデルは **Fable 5.2**（約束①の 診断・さいごのチェックと 同じ。11-27 の 診断は Opus 5.5）。「完成」の あとに ぼうけんを Claude版・LINE版にも 入れる（`docs/HANDOFF.md` 保留 9）。
- **オーナーの 実機（2026-12-01 4時）：** ぼうけんの W6 の しかけ・大きく した ボタン・アプリの 中の「ホーム画面に 追加」・音は ぜんぶ OK。W6 への 声（6-4 に 向かって 回数を ふやす・揺れる 枝の 高さを かえる・何も ない 頭上に 突然 天井が 現れる）は、診断で 案を 出して もらい、直しの チャットで 入れる。N-3 と クリスマスの 雪も OK。
- 診断は 読んで しらべるだけ（コードは かえない）。直すのと 出すのは そのあとの チャットで。
- 範囲が ひろいので、エフォートは **高** 以上が めやす。段階ごとに レポートへ 書きたして、止まっても つづきから できる ように する。
- 使いおわったら この ファイルは `_archive/REVIEW_PROMPT.md` へ（前の を 上書き。前の 版は git の 履歴に）。

---ここから---

うちのこ日和の **包括的な 診断**を お願いします。ぼうけん（ポメと風の帰り道）と その あとの 直しを「完成」に する 前の、セキュリティも ふくめた 診断です。**コードは かえずに**、見つけた ことを レポートに まとめて ください（直すのは あとで べつの チャットで）。わたし（オーナー）は iPhone の LINE版（本番用。だいずの 正本）と ホーム画面版（控え。ぼうけんは こちらだけ）を 毎日 つかっています。UI と セキュリティを 徹底的に 見て ください。これは 自分の アプリを まもる ための 診断なので、こうげきの まねは 手元の ためしの 環境だけで して、本物の サーバー・DB・公開中の ページには 書きこまないで ください。

**わたしが iPhone で 確かめた こと（2026-12-01 4時）：**
- ぼうけん：W6 の 新しい しかけ（氷の 端で 止まって 荷台を まつ）・大きく した ボタン・アプリの 中の「ホーム画面に 追加」（URL を コピー → Safari → 共有）・音は ぜんぶ OK。
- **ぼうけんへの 声（直しの 案を 出して ほしい）：**「氷の しかけは いい 感じだけど、-4 に 向かうに つれて 回数を ふやしたり、揺れる 枝の 高さを 変えたり すると いいかも。あと、何も ない 頭上に 突然 天井が 現れるから、天井の 見せ方を 調整した ほうが いいかも」
- ゆかの 小物（N-3：植木ばち・ランプ・クリスマスの ツリー）は ゆかに のって 見える。クリスマスの 雪は カクッと しないで なめらか。
- 父の よるの おしらせ（11/29・11/30 の 21時に サーバーは おくった）は まだ 父に きいていない。

## はじめに
1. GitHub の `Y-s-Apps/uchinoko-biyori` を **push できる 形で** つないで（push するのは さいごの `docs/HANDOFF.md` だけ）`main` を ひらき、`CLAUDE.md`・`docs/HANDOFF.md`・`docs/PROJECT.md`（大きいので 章ごとに。とくに 2章・3章・5章〈ぼうけん・季節のイベント・うちのこラン・うちのこの しぐさと 体勢〉・6章〈セーブと「安全のための決まり」〉・7章・8章・10章 ぜんぶ〈LINE版の しくみ・決めたこと・補足資料の 文・広告の メモ〉）を 読んで ください。ぼうけんは `_ref/pome-kit/`（キットの 仕様書 `handoff/01〜05`・`CLAUDE-PROMPT.md`・`README.md`）と `tools/pome/CHANGES.md` も。ナレッジと GitHub が ちがう ときは GitHub を 優先します（ナレッジには `games/`・`_ref/`・`_archive/`・`tools/` は 入っていない）。
2. 診断レポート（https://claude.ai/artifact/8kuQtwwyAD9RJ42PPy7GU6 、Claude Docs）の **いちばん うしろに「完成の 前の 包括的な 診断（2026-12-xx・Fable 5.2）」の 章を 作り**、段階ごとに 書きたして ください（前の 章は かえない）。前の 章（約束①の 42こ・さいごのチェックの 17こ・パズルの レビュー・うちのこランの レビュー 29こ・認証審査の 前の 診断 25こ と その「直し（2026-11-28）」）も 読んで、直した ものが もどっていないか（こわれていないか）も 見る。
3. 範囲（`git fetch --depth=200 origin main` で 履歴を とる）：
   - 前の 診断（2026-11-27・Opus 5.5）が 見たのは `0282c5c` まで。**まだ だれも 見ていない：`0282c5c` の つぎから main の いちばん 新しい コミット まで ぜんぶ**＝診断の 直し `4cb61a4`（N-1・N-2・C2-1・C2-3・C2-4・C5-1〜3・C6-1〜3・R1-2・R3-2・R3-4・R5-4・サーバーの C1-3・C7-1・`keepalive.yml`）・`d6c0543`（`deno.json` の 固定）・ナレッジの 整理（`eb282ca`・`a3de855`。書類を `_archive/` へ）・広告の メモ（`eb1b8fc`）・**ぼうけん**（`00c7274`・`9f0de86`・`cafa67b`・`942d8ff`：`games/pome/` 41ファイル・`src/js_pome.js`・`src/pome.css`・`src/build.sh` の `POME_HOME`・`src/home_head.html`・`src/sw.js`・`tools/pome_check.py`・`tools/pome/`・`smoke.py`・`linebreak.py`）・**N-3**（`942d8ff` の `head.html`・`body.html`・`js_features.js` の `floorItem`）。この あとに コミットが あれば それも。ここは **1行も のこさず** 見る（`git diff 0282c5c..origin/main`。生成物は のぞく：`src/run_bundle.js`・`supabase/functions/api/game.js`・ルートの `index.html`・`sw.js`・`run-*.js`。`games/pome/art/` の 画像は 目で 見るだけ）。**`games/pome/` は キットの まま の ファイルも ぜんぶ 読む**（JS・CSS・HTML で 約 2,100行。うちのこ日和と 同じ オリジンで うごく よその コード。もとは ChatGPT の サイトで 作られた ゲーム〈`handoff/01-spec.md` の 公開先〉）。
   - そのほかの ところも ぬき取りで すませず、下の 段階の ファイルは さいごまで 読む（いちど 見た ところも、あとの 変更と くみあわせて こわれていないか）。
   - 生成物は 読まずに 同じか だけ：`node tools/run/build_run.mjs --check`（はじめに `cd tools/run && npm install`）・`python3 tools/build_server.py --check`・`sh src/build.sh` の あとで ルートの `index.html`・`sw.js`・`run-*.js` が かわらないか（`git status`。かわったら そのまま 書く）・`python3 tools/pome_check.py`（`games/pome/` と `tools/pome/SHA256SUMS`・キットと ちがうのが `CHANGED` だけか）。
4. 本番の 状態（読むだけ）：
   - Supabase（`ftakgswltcavwixqxpzi`）：`get_project` で 止まっていないか、`get_edge_function` の `api`（version 32・`deno.json` の 固定先 `4cb61a4` の はず。結果を 手元の `index.ts`・`deno.json` と 1文字ずつ くらべる）、`get_advisors`（security・performance）、`list_tables`（`app` スキーマ）。
   - 本番の 画面は `execute_sql` の pg_net（`net.http_get`。`Accept-Encoding` は つけない）で 読んで 手元の ビルドと md5 を くらべる（作業環境から github.io・pages.dev には とどかない。`docs/HANDOFF.md` の「気をつけること」）。いまの 値は HANDOFF の 上の ほう（ホーム画面版 `index.html` `b320b5e9…`・`sw.js` `924caabe…`、`games/pome/` の `campaign.js` `b332df18…`・`style.css` `8b5f282c…`・`render.js` `60270436…`、LINE版 3か所 `ae3dfb5a…`）。
   - Claude版（https://claude.ai/artifact/AwQ68i8D2TL3L2vfC9Bnqs 、バージョン42。ぼうけんは まだ 入っていない）は `list_files` で 2つの ファイルの sha256 を 見るだけ（出しなおさない）。
   - 「サーバーを起こす」の さいきんの 結果（`gh run list --repo Y-s-Apps/uchinoko-biyori --workflow keepalive.yml`）と `/health`（pg_net。`errors`・`notifyDays`・`notifyMonth`）。よるの おしらせの 回は `select day, made_at, used_at, done_at, sent, skipped, failed, note from app.notify_runs order by day desc limit 5;`（だれかは 出ない）。

## 徹底的に（オーナーから）
- 見つけた ものは コードで 確かめ、できれば ためしの 場面（`tools/rules_test.mjs`・`tools/server/api_test.ts`・`tools/line_e2e.py`・`tools/pome_check.py`・ブラウザ）で 起きるか 再現する（ためしの ファイルに 足して 手元で 動かすのは よいが、コミット・push は しない）。推測だけの ものは「推測」と 書く。
- 道具は ぜんぶ 動かす（下の 段階 10）。スクリーンショットは 1まいずつ 目で 見る（390×844・375×667・ダーク・LINE版・`--android-inset 48`・Claude版・ぼうけんの よこむき〈`smoke-out/pome-w6/` など〉）。
- 1段階 終わるたびに **レポートに 書きたしてから** わたしに 一言（見つけた 数と つぎの 段階）。時間の かかる 道具（`line_e2e.py` 10〜20分・`linebreak.py` 1回 10〜15分・`poses.py` 3分・`run_shots.py` 10分・`pome_check.py --touch --app` 数分）は うしろで 動かして、まつ あいだに 読む。ためしを うしろで 動かして いる あいだは `sh src/build.sh` を しない。

## 段階と、見てほしいこと
0. **準備**：上の「はじめに」。
1. **ぼうけんの セキュリティと 組みこみ（いちばん 大事）**：`games/pome/` ぜんぶ・`src/js_pome.js`・`src/pome.css`・`src/build.sh`（`POME_HOME`・`__POME_CSP__`・ビルドの 確かめ）・`src/home_head.html`・`src/sw.js`・`tools/pome_check.py`
   - **よその コードを 同じ オリジン（`y-s-apps.github.io`）・sandbox なしの iframe で うごかしている。** ゲームの JS が `localStorage`（`uchinoko-biyori:v1`・`:backup`・`:broken`・LINE版の キー）や 親の `window`（`parent`・`top`・`opener`）に さわらないか、`pome.*` いがいの キーを 書かないか、外への 通信（`fetch`・`XMLHttpRequest`・`WebSocket`・`sendBeacon`・外の 画像や リンクの URL。キットの もとの 公開先 `chatgpt.site` など）・`eval`・`new Function`・`innerHTML` に 入れる もの が のこっていないか。sandbox・`allow`・`referrerpolicy` を どう する のが よいか（親が 中の `#home`・`#ending` を 見ている こと・`pome.*` を 読む ことと の かねあい）。
   - **CSP と オリジン：** 親の `frame-src`（`games/pome/` だけ）・ゲームの `index.html` の meta の CSP（`script-src 'self'` は 組織 Y-s-Apps の ほかの Pages サイトと 同じ オリジン＝CLAUDE.md「ドメインは共有」）・ひとりで ひらいた とき（ホーム画面に 追加した ゲーム）の manifest の `id`・`scope`・`start_url` が うちのこ日和の manifest と ぶつからないか・ゲームの ページが ほかの サイトに iframe で 入れられた とき（GitHub Pages は ヘッダーを 出せない）。
   - **更新と キャッシュ：** うちのこ日和の `sw.js` が `games/` を さわらない こと・ゲームに Service Worker が ない こと。ゲームは ES モジュール（`game.js` が `./campaign.js` などを バージョンなしで import）・`style.css` も バージョンなし＝ゲームを 直して push した あと、GitHub Pages の キャッシュ（max-age）や iPhone の ホーム画面の アプリで 古い ファイルと 新しい ファイルが まざらないか。まざる なら どう ふせぐか（ファイルの 名前・`?v=`・`index.html` の 書き方）。
   - **親の 入口 `PomeUI`：** ひらく・とじる（iframe ごと はずす）・`appInert`・`Nudge.busy`・`Game.start` を 包む・回転・`html.pome-open` の 固定と スクロールの もどし・`#home`・`#ending` の 見はり（MutationObserver・タイマー・リスナーの 片づけ）・Esc・`inApp()`・URL を コピー・ひとりで ひらく。なんども ひらいて とじる・ひらいた まま 子を かえる・パズル／ラン／シート／ポップアップと ぶつかる・アプリを はなれる・iframe が 読めない（オフライン＝SW が とっておかない）。`S` に なにも 書かない こと・`pome.*` を 読むだけ（こわれた 値・とても 大きい 配列・`__proto__`・32 より 多い）。
   - iPhone の タップの ずれの 直し（`cafa67b`）の 考え方が ただしいか。ほかの 端末（Android の Chrome・ホーム画面に 入れた Android・iPad）で 新しい ずれや 動かない ことを 生まないか。
2. **ぼうけんの 遊びごこちと オーナーの 声（W6）**：`games/pome/campaign.js`・`render.js`・`style.css`・`physics.js`・`input.js`・`orientation.js`・`sound.js`・`tools/pome/`（`CHANGES.md`・`ice_design.mjs`・`make_routes.mjs`・`routes.json`・`w6_shots.py`）
   - うちのこ日和で 直した 3つ（`tools/pome/CHANGES.md`：W6 の しかけ・天井の 絵・ボタンの 大きさ）が、キットの ほかの 面・番人・エンディング・保存・6-1 の はじめの 練習区間と キットの 氷の ためしを こわしていないか（`python3 tools/pome_check.py --touch --app`・`_ref/pome-kit/checks/`）。
   - **オーナーの 声への 案（面ごとに 具体的に）：** ① 6-1 → 6-4 に 向かって「氷の 端で 止まって まつ」回数を ふやす（いまは どの 面も 1か所）② 揺れる 枝・荷台の 高さを 面ごと・回ごとに かえる（タイミングの 読み方が かわる ように）③ **何も ない 頭上に 突然 天井が 現れる**＝天井の 見せ方（いまは 低い 天井 `branch()` が 空中に うかぶ。ささえ〈雪の 木の 幹・岩の 柱・洞窟の かべ・砦の 柱〉を かく・画面の 上の はしから つづける・近づく 前から 見える ように する など）。`python3 tools/pome/w6_shots.py` の スクリーンショットと `node tools/pome/ice_design.mjs` で いまの 形を 見て、面ごとに「どこに いくつ・高さ・荷台／枝の 速さと 位相・天井の 絵」と、たしかめ方（`ice_design.mjs` の「右を おしっぱなしでは とおれない・止まれば 失敗なしに とおれる」を その 面の どの しかけでも・`make_routes.mjs`・`touch_campaign.py`）を 出す。むずかしすぎに しない（6-1 は 練習、6-4 は 番人の 前。iPhone の 2本指で）。
   - 大きく した ボタン（よこむき 667×375 〜 932×430・ノッチ・ホームバー・セーフエリア）・2本指・音（消音スイッチ・さいしょの タップ）・一時停止と もどり。
3. **セキュリティ（サーバーと DB）**：`supabase/functions/api/index.ts` ぜんぶ と `supabase/migrations/`・`.github/workflows/`
   - `4cb61a4` で かわった ところ（C1-3 ログは `server: <name> <SQLSTATE>` だけ・C7-1 `/health` の `notifyMonth` と `NOTIFY_MONTH_LIMIT`・`keepalive.yml` の `near`・`limit`）が ただしいか、ほかを こわしていないか。
   - そのうえで ぜんぶ もう一度：本人確認（IDトークンの 検証・チャネルごとの `aud`・セッションの 作りかた・ハッシュ・期限・やめる人〈`/leave`・deauthorize〉）、`/act`（`rid`・回数の 制限・`CARE`・`runStart`・`run`・`srvOf`）、`/save`（名前・みためだけ）、取りこみ（`/import`・1回だけ）、AIの 読みとり（`/read`・写真の 大きさ・回数・保存も ログも しない）、うちのこカード（`/card`・Storage の 公開バケット `cards`・PNG の 確かめ・上限・消しかた）、よるの おしらせ（`/notify`・`/notify/run`・1回きりの 合いことば・cron の 関数・月の 上限）、`/health`（出す ものに ひみつが ないか）。
   - DB：`app` スキーマ・役 `uchinoko_api` の 権限・anon・authenticated に 権限が ないこと・RLS・関数の `security definer`・`search_path`。Secrets の あつかい（コードと ログに 出ない）。ログに トークン・IDトークン・セーブの 中身・LINE の ユーザーIDが 出ないか。
   - ずる と いたずら（**手元の ためしの サーバーだけで**。`tools/server/` の Deno と PGlite）：画面を つかわずに API を じかに よぶ（ほうび・回数・カード・AI・取りこみ）、大きすぎる 本文、こわれた JSON、`__proto__`・`constructor`、同時に たくさん。
   - LIFF SDK（エッジパス）の いまの 版と、11-24 ごろの 古い 版の 利用制限が どう なったか（LINE の 公式の 資料で 確かめ、確かめた 日を 書く）。
4. **セキュリティ（画面）と セーブ**：3つの 版の `src/`
   - `innerHTML` に 入れる ものと `esc()`・`safePhoto()`・`cleanText()`・`hasId()`、引っこしコード（`UCHINOKO2`・`UCHINOKO1`・大きさの 上限・`carryExtras`）、`ensureState`（どんな こわれた セーブでも ひらけるか。`realDayKey`〈R1-2〉・季節イベント・`run`・`puzzle`）、CSP（ホーム画面版 `home_head.html`〈`frame-src` が 足された〉・LINE版 `line_head.html`・Cloudflare の `_headers`）、Service Worker（自分の キャッシュだけ・組織の ほかの Pages との 共有）、LINE版の 端末の キー（`line-owner`・`line-guest`・`line-left`・`line-unsent`・`line-edit`〈C2-1〉・`line-notice`）、セッションの トークンを 保存しない こと、LIFF の つかいかた（Scope `openid` だけ）。
   - **だいずの セーブが こわれない こと**（LINE版の 本番と ホーム画面版の 控え。`python3 tools/compare_home.py`・`compare_home.py 0282c5c` も）。
5. **ルール**：`src/js_rules.js` ぜんぶ（おせわ・おねがい・おたすけ〈ホーム画面版は 1日おき〉・おみやげ・季節イベント〈14こ・期間が かさならない・12/26 からの としこし〉・記念日・パズル・ラン）。前の 診断から かわっていない ことを 確かめ、時刻・日付・偶然が `Clock` だけか、サーバーと 画面で 同じ 結果に なるか、日本時間の 0時。
6. **画面と 使いやすさ（3つの 版）**：`src/body.html`・`src/head.html`・`src/js_*.js`・`src/pome.css`
   - **N-3**（`floorItem`・`--gap`・接地の かげ・夜の ランプの あかり）：季節の 置きもの 13こ（つゆは つりさげ）× ゆか 5しゅるい × ライト・ダーク・夜 × 375px・LINE版 で うかないか・まどの 下の 立ち位置（`WIN`）・ラグ・ベッド・ごはん皿・うちのこと かさならないか・うちのこより 奥に 見えるか。12/26 からの としこし（こたつ）も 先に 見る（時計を うごかして）。
   - **ぼうけんの 入口**：「あそぶ」の 4つの タイル（ホーム画面版だけ 2れつ `.play4`。Claude版・LINE版は 3つ の まま）・帯・カードの 文言（やさしい ひらがな・文節の スペース）・色（ライト・ダーク・文字と 地の 差 4.5／3・11px 以上）・さわれる 大きさ（44px）・`aria`・フォーカス・キーボード・改行（`linebreak.py`）・ひくい 画面（375×603）。
   - `4cb61a4` の 画面の 直し（C6-1 かべの 見本・C6-2・C5-1・C5-2・C2-3 `Pet.draw`・C2-4 `appInert`・N-1 天気の `@keyframes`・N-2 ポップアップの 耳）と、パズル・ラン・ぼうけん・ポップアップ・シート・はじめての 画面の 重なり。
7. **ビルド・公開・運用**：`src/build.sh`・`src/sw.js`・`src/claude_head.html`・`tools/build_server.py`・`.github/workflows/keepalive.yml`・`supabase/functions/api/deno.json`
   - 3つの 版が 同じ `src/` から 正しく 作れるか（スイッチ `RUN_*`・`POME_HOME`〈`POME_HOME=0` でも 作れるか〉・`HOME_RESCUE_EVERY`）、本番（GitHub Pages〈`games/pome/` も〉・Cloudflare Pages 3か所・Claude版）が いまの main と 同じか、「サーバーを起こす」と よるの おしらせが 止まっていないか、Supabase の 無料の 枠。Dependabot の あつかい（`tools/run/`。PR が あれば）。
   - ナレッジの 整理（`_archive/`）の あとで、`CLAUDE.md`・`docs/PROJECT.md`・`docs/HANDOFF.md`・`_archive/README.md` の パスと 説明が コードと あっているか。
8. **書類と 外の 決まり**
   - `src/legal/privacy.html`・`terms.html` が いまの アプリと あっているか（ぼうけんは ホーム画面版だけ・端末だけの 記録＝LINE版の ポリシーは いまは かわらない はず）。`docs/PROJECT.md` 10章の **補足資料の 文** が いまの LINE版の 画面と あっているか。
   - **広告の メモ（`docs/HANDOFF.md` 保留 7・`docs/PROJECT.md` 10章「メモ（2026-11-28、広告）」）を 見なおす**：LINE Developers の 広告の ページが かわっていないか（公式の 資料で 確かめ、確かめた 日を 書く）・ぼうけんや あたらしい 実装が メモの「そのまま 守る こと」「置き場所の 案」と ぶつからないか。
   - ぼうけんの キットの 出どころ（ChatGPT の サイトで 作られた ゲーム・絵・音）：ライセンスや 第三者の 素材・フォントの 表示が いるか、実在の キャラクターや ブランドに にていないか（CLAUDE.md「デザイン」）。法律の 判断が いる ところは「専門家に 確かめる」と 書く。
9. **ぼうけんを「完成」に して Claude版・LINE版にも 入れるまで（`docs/HANDOFF.md` 保留 9）**
   - 完成までの のこり（オーナーの 声の 直し・この 診断で 見つけた もの・実機で 見る こと）。
   - **Claude版：** アーティファクトに 41ファイルを 出す（`publish_files` の 上限・パス・画像）・iframe と アーティファクトの CSP・アーティファクトの オリジンでの `localStorage`（使えない・throw する ことが ある）・claude.ai の アプリの 中で よこむきに なるか・ホーム画面に 追加の カードを どう するか。
   - **LINE版：** Cloudflare Pages の どこに 置くか（`/`・`/review/`・`/dev/` で 1つ）・`line_head.html` の CSP（`frame-src`）・**`_headers` の `/*` の `X-Frame-Options: DENY`／`frame-ancestors 'none'`（同じ オリジンの iframe も とまる＝ゲームの フォルダだけ かえる 必要）**・LINE の 中で よこむきに なるか（iPhone・Android の LINE）・下の すき間・LINEミニアプリの ポリシー／審査ガイドライン（ゲームの あつかい・全画面・外の リンク。公式の 資料で 確かめ、確かめた 日を 書く）・認証審査の 前の 変更として 問題ないか・ポリシーと 規約・`LineNotice` が いるか。
   - おすすめの 入れ方（3つの 版で 同じ `js_pome.js` に する か・版ごとの スイッチ）と、それぞれの 版で とおす ためし。
10. **動かして 確かめる**（はじめに `cd tools/server && npm install`・`cd tools/fonts && npm install`・`cd tools/run && npm install`）
    - `sh src/build.sh` → `node tools/rules_test.mjs` → `node tools/run/run_min.mjs` → `node tools/run/pet3d_test.mjs` → `python3 tools/line_e2e.py`、`python3 tools/smoke.py`（`--dark`・`--size 375x667`・`--fresh` も）・`--claude`・`--line --android-inset 48`（`--size 375x667` も）、`python3 tools/linebreak.py`（`--line`・`--claude`・`--height 603` も。`--only` なし）、`python3 tools/poses.py --no-ref`（`--dark` も）、`python3 tools/run/run_shots.py`（`--line --android-inset 48`・`--claude` も）、`python3 tools/compare_home.py`。
    - ぼうけん：`python3 tools/pome_check.py --touch --app`・`python3 tools/pome_check.py --app --url https://y-s-apps.github.io/uchinoko-biyori/ --mirror`・`node tools/pome/ice_design.mjs`・`node tools/pome/make_routes.mjs`・`python3 tools/pome/w6_shots.py`・キットの `_ref/pome-kit/checks/`（`fortress_wall.py`・`rotation.py`・`transition.py`・`release.py`。手元の 配信で）。
    - ためしで 見つからない ことも 考える（iPhone の LINE・Android の LINE・古い iPhone・ホーム画面に 入れた ゲームの 実機で しか わからない ことは「実機で 確かめる」として 一覧に）。
11. **まとめ**：レポートの 章に 一覧と、直す 順番の 案（**完成の 前に 必ず・できれば・あとで**）、W6 の 案、「ぼうけんを 完成に して Claude版・LINE版に 入れるまでの のこり」、実機で 確かめる こと。

## 一覧の 形
- 分けて 書く：セキュリティ／不具合・データ／UI・使いやすさ・遊びごこち／速さ・運用／決まり・書類／保守。
- 1つずつ：番号（ぼうけんは P-1、ほかは D-1 など）／重さ（高・中・低・情報）／どの 版か（ホーム画面版・Claude版・LINE版・サーバー・ぼうけん）／場所（ファイルと 行）／なにが 起きうるか／直し方の 案／完成の 前に 直すか（必ず・できれば・あとで）。
- よい ところ（守れて いる こと）も 短く。

## まもること
- **コードは かえない・push しない**（ためしの 場面を 手元で 足して 動かすのは よい。例外は さいごの `docs/HANDOFF.md` だけ）。Claude版も 出しなおさない。`games/pome/` も かえない。
- 本物の DB・サーバーには 書きこまない（`execute_sql` は 読むだけ。ためしの 会員・セッションを 作らない。Edge Function を デプロイしない・`apply_migration` しない）。シークレットが 見える ページや 値は 読まない・写さない。だいずと 父の セーブの 中身は 読まない（数と 名前の 長さ くらいまで）。
- こうげきの まね（API を じかに よぶ・大きすぎる 本文・`__proto__` など）は 手元の ためしの サーバーと 手元の ページだけで。本番の サーバー・公開中の ページには 送らない。

## おわったら
- 一覧を 見せて、**どれを 直してから「完成」に するか**と、**W6 の 案の どれを 入れるか**を わたしに 聞いて ください。
- `docs/HANDOFF.md` の 保留 8・9 に 診断の 結果（レポートの 章の 場所・見つけた 数）と「つぎの チャットに 貼る プロンプト」を 書いて push する（この ファイルだけ）。
- つぎの チャット（直して 出す チャット）に 貼る 短い プロンプトを ください：レポートの 章の 場所・直す もの・入れる W6 の 案・「`CLAUDE.md` の 作業の流れで 直して main に push、サーバーや データを かえたら 作業の流れ 3 で デプロイ、Claude版も 出しなおす、`games/pome/` を 直したら `tools/pome/CHANGES.md` と `python3 tools/pome_check.py --write-sums`（W6 は `ice_design.mjs`・`make_routes.mjs`・`w6_shots.py` も）、使いおわった `docs/REVIEW_PROMPT.md` は `_archive/` へ」・直して オーナーが 実機で「完成」と いったら 保留 9（Claude版・LINE版にも 入れる）。

---ここまで---
