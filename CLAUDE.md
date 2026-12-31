# うちのこ日和：開発メモ（Claude向け）

スマホ向けのペット育成Webアプリです。写真の犬・猫をそっくりなイラストのペットにして、ごはん・おやつ・なでなでで、のんびり育てます。年齢、寿命、死はありません。

- **主体は LINE版（LINEミニアプリ）です。** https://uchinoko-biyori.pages.dev/ （LINE でひらくURL：https://miniapp.line.me/2012410265-PutgsCLS ）。セーブはサーバー（Supabase）にあり、オーナーは毎日ここで だいずを育てています。
- ホーム画面版：https://y-s-apps.github.io/uchinoko-biyori/ （引き続き動く状態を保つ。だいずの控えがある）。Claude版は予備です（URL は「守ること」の「Claude版」）。
- リポジトリ：GitHub の `Y-s-Apps/uchinoko-biyori`（組織 Y-s-Apps。公開リポジトリ）。
- `main` に入れると、両方がそのまま公開されます：LINE版は Cloudflare Pages が `src/build.sh` で組み立てた `src/out/line/`、ホーム画面版は GitHub Pages が `main` のルート。

このファイルには、毎回守る決まりと作業の流れだけを書きます。ファイルごとの細かい注意は `docs/notes/` にあり、さわるところの分だけ読みます。

## はじめに読むもの

作業の前にかならず読みます。サブエージェントに作業をたのむときも、3つの基準書と、さわるところの注意書きのパスを渡して読ませます。

1. 3つの基準書：`docs/product.md`（目的・体験・成功基準）、`docs/design.md`（見た目・操作・ことば）、`docs/guardrails.md`（越えない線・オーナーの OK が先にいること・品質チェック）
2. `docs/PROJECT.md`（仕様・数値・決めたこと・更新履歴）のうち、さわるところの章
3. `docs/HANDOFF.md`（いまの状況。出ている版、のこり、オーナーが決めること）。短いので全部読みます
4. **さわるところの注意書き `docs/notes/`**：下の表で、さわる場所の行が指すものを、**直す前に**読みます。2つの行にまたがるなら両方です

プロジェクトのナレッジや古い会話と食い違うときは、GitHub の `main` が正です。依頼が明確なら自律的に進め、決めないと前に進めないときだけ1つ質問します。

## ファイル構成

| さわる場所 | 中身 | 先に読む注意書き |
| --- | --- | --- |
| `src/head.html`・`body.html`・`home_head.html` | 画面の HTML と、すべての CSS。ホーム画面版だけの `<head>` | `docs/notes/pages.md` |
| `src/js_data.js`・`js_data2.js`・`js_data3.js` | 種類、おやつ、きせかえ、げい、季節イベント、家具、おきもののデータ（サーバーでも使う） | `pages.md`、`line.md`。きせかえ、おきもの、季節、げいを足すときは `room3d.md` も（3D の形も要る） |
| `src/js_rules.js` | おせわのルール `Rules` と時計 `Clock`（サーバーでも使う） | `pages.md`、`line.md` |
| `src/js_ball.js` | ボールの道すじ `BallPath`（計算だけ。2D と 3D で同じ） | `pages.md`。3D の玉は `room3d.md` も |
| `src/js_app.js`・`js_features.js`・`js_onboard.js`・`js_home.js` | おへや、保存、おせわの画面、シート、パズル、迎える流れ。セーブの移行 `ensureState` | `pages.md`。**サーバーでも使う関数**（`ensureState`・`carryExtras`・`cleanText`・`fixPet`・`fixKid`・`buildPrompt`・`parseAI`・`safePhoto`・引っこしコードの読みとり。正しい一覧は `tools/build_server.py` の `PICK`）は `line.md` も。`Title`・`Room`・`Pet`・プロフィールのシート・おきものと季節の絵は `room3d.md` も（3D が外から包み、同じ形を持っている） |
| `src/build.sh`・`sw.js`・`src/icons/`・`manifest.webmanifest`、ルートの公開ファイル | 組み立てと公開。**ルートの `index.html`・`sw.js`・`run-*.js` はビルド結果なので手で直さない** | `pages.md` |
| `src/js_pet.js`・`js_wear.js`、うちのこの動きと体勢（`js_app.js` の `Pet`、`head.html` の CSS） | うちのこの絵（2D） | `pet.md`。きせかえの形、みための値（`ENUMS`）、げいとしぐさの長さは `room3d.md` も |
| `src/js_room3d.js`・`room3d.css`・`src/room3d/`・`tools/room3d/` | 3D のおへや（LINE版だけ） | `room3d.md`、`pet.md` |
| `src/js_run.js`・`src/run/`・`tools/run/`、`_ref/wanrun-v33/` | うちのこラン | `run.md`。`src/run/pet3d.js` は `pet.md` も |
| `games/pome/`・`src/js_pome.js`・`js_pome_claude.js`・`pome.css`・`tools/pome/`・`tools/pome_check.py`、`_ref/pome-kit/` | ぼうけん（ポメと風の帰り道） | `pome.md` |
| `src/line_head.html`・`js_line.js`・`src/legal/`・`supabase/`・`tools/build_server.py`・`.github/workflows/` | LINE版の画面とサーバー、規約とポリシー | `line.md` |
| `src/claude_head.html`、Claude版を出しなおすとき | 予備の Claude版 | `claude-artifact.md` |
| `tools/smoke.py`・`linebreak.py`・`line_e2e.py`・`rules_test.mjs`・`ball_test.mjs`・`compare_home.py`・`room_try.py`・`tatou_try.py`・`tools/server/` など | 確かめの道具、見本、ためし版 | `check.md`。`line_e2e.py`・`tools/server/` は `line.md` も、`poses.py`・`looks_same.mjs` は `pet.md` |
| `docs/`・`_archive/` | 書類。3つの基準書は方針と線だけを書き、仕様と数値は `PROJECT.md`、いまの状況は `HANDOFF.md`。作業中の設計書とレビューのプロンプト（`docs/REVIEW_PROMPT.md`）は `docs/` に作り、終わったら `_archive/` へ移す。コードのコメントにある `docs/RUN_DESIGN.md` などは `_archive/` の同じ名前のファイル | `_archive/README.md` |

- まとめたファイル `src/run_bundle.js`・`src/room3d_bundle.js` と、サーバーの `supabase/functions/api/game.js` も生成物です。手で直さず、もとを直して作りなおします。
- `grep -lF 'js_app.js' docs/notes/*.md` で、そのファイルの名前が出てくる注意書きをさがせます。さがすための手がかりで、直すファイルの行が指す注意書きは全部読みます。1行が長く、`cat` では途中で切れることがあるので、Read で読みます。

## 作業の流れ

確かめの範囲：下の道具は、**変えたところとその影響が届くところに当たるものだけ**を、原則1回通します。不具合を直したときは、直したところと影響範囲だけをもう一度確かめます。関係のない古い課題は直さず、報告の「確認・改善リスト」に書きます。セキュリティ、セーブと引っこし、大きなUIの変更は厚く確かめます（`docs/guardrails.md` の7章・8章）。書類だけの変更では、アプリの道具は通さず、`git diff` で `src/`・`supabase/`・ルートの公開ファイルが変わっていないことを見ます。

1. `src/` だけを編集します。ルートの `index.html` は手で直しません。
2. `sh src/build.sh` で組み立て、ビルド結果を `node --check` に通します。`src/run/` を変えたときは先に `node tools/run/build_run.mjs`、`src/room3d/` を変えたときは先に `node tools/room3d/build_room3d.mjs` です（どちらも push の前に `--check`）。**`src/room3d/`・`js_room3d.js`・`room3d.css` を変えて `main` に入れると、LINE版のみんなに出ます。先にためし版でオーナーに見せて OK をもらいます（`docs/notes/room3d.md`）。**
3. 変えたものに当たる確かめを通します。スクリーンショットは目でも見ます。くわしい使い方は `docs/notes/check.md` です。

   | 変えたもの | 通すもの |
   | --- | --- |
   | 画面、JS、CSS（どれでも） | `python3 tools/smoke.py`（スマホ幅 390×844。ページエラー0件） |
   | 色、CSS | ＋ `smoke.py --dark` |
   | 文言、CSS | ＋ `python3 tools/linebreak.py`（LINE版は `--line` も。ことばのまんなかの改行0件） |
   | Claude版の保存、はじめての画面、うちのこラン | ＋ `smoke.py --claude` |
   | LINE版にかかわるもの | ＋ `smoke.py --line --android-inset 48` と `python3 tools/line_e2e.py` |
   | おせわのルールや画面を、動きを変えないつもりで直した | ＋ `python3 tools/compare_home.py`（前の版と同じ） |
   | うちのこの絵にかかわるもの（`js_pet.js`・`js_wear.js`・`js_data*.js`・`src/room3d/`） | ＋ `node tools/looks_same.mjs --ref origin/main`（2D）と `python3 tools/room3d/same.py --ref origin/main --breeds --looks`（3D）。**ちがいが出たら push しない**（下の「守ること」） |
   | うちのこの動きと体勢の CSS | ＋ `python3 tools/poses.py`（見本の41種だけを見る）と、手でのくらべ |
   | 3D の形 | ＋ `tools/room3d/` の、うちのこは `breed_test.mjs` と `wear_test.mjs --breeds`、きせかえは `wear_test.mjs`、季節のかざりは `decor_test.mjs`、おきものは `oki_test.mjs`。ためし版を出す前に `try_check.py`（`room3d.md`） |
   | ボール（`js_ball.js`、`js_app.js` の `Ball`・`play`）、家具・おきものの大きさ | ＋ `node tools/ball_test.mjs` |
   | ぼうけん | ＋ `python3 tools/pome_check.py`（`pome.md`） |
   | LINE版だけ、Claude版だけの直し | ＋ ビルドの前後で、ほかの版の出力（`index.html`・`sw.js`・`src/out/`）が同じか |
   | サーバー、またはサーバーでも使う関数とデータ | 下の「サーバーを変えるとき」 |
   | 書類だけ | アプリの道具は通さず、`git diff` で `src/`・`supabase/`・ルートの公開ファイルが変わっていないことを見る |

   **サーバーを変えるとき**（`supabase/`、`js_rules.js`、データのファイル、`build_server.py` の `PICK` にある関数＝`ensureState`・`carryExtras`・`cleanText`・`buildPrompt`・`parseAI`・引っこしコードの読みとりなど、`js_pet.js` の「ここから 下は 絵」の行より上）：`python3 tools/build_server.py` → `python3 tools/line_e2e.py` → 作業ブランチに push → `build_server.py --pin <そのコミットのSHA>` → 4 の見直しと品質チェック（［要判断］0件）→ Supabase に `api` をデプロイ → `--check` → `/health` などを確かめる → `deno.json` を含めて `main` に入れる。**サーバーが先、画面があと**です。表を変えるときは、先に中身をオーナーに伝えて OK をもらってからです。手順の全文は `docs/notes/line.md` です。
4. 作業ブランチに日本語のコミットメッセージで commit し、初めて見る人の厳しい目で差分を見直して、わざと壊すテストをします。`docs/guardrails.md` 8章の品質チェック3つが通り、その変更にかかわる直せていない不具合と［要判断］が0件なら、**指示を待たずに `main` に入れます**（マージコミットか fast-forward で。squash と rebase でのマージはしない＝コミットの SHA が変わると、`deno.json` が指すコミットが `main` に残らない）。1つでも残れば、サーバーも `main` も出さずに保留して、判断の材料と一緒に伝えます。同じ書類の1章「先にオーナーの OK がいること」は、いつも［要判断］です。`main` に入れたら、GitHub Pages（Actions の「pages build and deployment」）と Cloudflare Pages（コミットのチェック）の成功まで見ます。1〜2分で反映されます。
5. 仕様や決めたことが変わったら、`docs/PROJECT.md` の該当箇所と「更新履歴」も同じコミットで更新します。`docs/PROJECT.md` の先頭の「最終更新」の日付も、push のたびに更新します。更新履歴（8章）が ながく なったら（めやす 15,000字）、古い ほうを `_archive/HISTORY.md` へ うつします。おわった 設計書・使いおわった プロンプトも `_archive/` へ うつし、まだ 守る 決まりだけ `docs/PROJECT.md` に 短く のこします（`_archive/README.md`）。
   方針、見た目と操作の基準、越えない線が変わったときは、3つの基準書も同じコミットで直します。
6. ナレッジの「Sync now」（同期）は、もうお願いしません（2026-12-03 から）。GitHub の `main` が正です。大きい生成物や資料は `_archive/`・`tools/` に置きます。
7. ひとまとまりの作業が終わったら、`docs/HANDOFF.md` をいまの状況に合わせて書き直し、オーナーに報告します。報告には次の4つを毎回書きます。途中経過は、きかれたときだけ伝えます。
   1. 変更の要約（依頼の分と、検証で見つけて直した分を分ける。コードを読まなくても分かるように）と、実機での確かめ方（例：LINE でうちのこ日和をひらきなおす）
   2. 品質チェック3つの判定（対症療法／副作用・デグレ／検証の妥当性：OK・修正済・要確認）
   3. 実行した確かめと結果。できなかったものは「未実行（実機確認依頼）」
   4. 確認・改善リスト（`［要判断］`か`［改善提案］`、放っておいたときの影響、おすすめ。番号は閉じるまで変えない）と、「問題なし・マージ完了」か「マージ保留（理由）」

   新しいチャットに貼るプロンプトは、オーナーが新しいチャットへ移るときか、たのまれたときに作ります。

### 書類の長さのめやす

また長くならないように、作業のおわりに `python3 -c "import glob;[print(len(open(f,encoding='utf-8').read()),f) for f in ['CLAUDE.md','docs/HANDOFF.md']+sorted(glob.glob('docs/notes/*.md'))]"` で字数を見ます。こえていたら、同じコミットで移します。

| 書類 | めやす | こえたら |
| --- | --- | --- |
| `CLAUDE.md` | 15,000字 | 毎回は要らない細かい注意を `docs/notes/` へ |
| `docs/HANDOFF.md` | 8,000字 | 終わった話を `_archive/` へ。**足すのではなく、いまの状況に書きなおす** |
| `docs/notes/` の1つ | 22,000字（Read 1回で読みきれる大きさ） | 終わった記録を `_archive/` へ。それでもこえるなら分ける |
| `docs/PROJECT.md` の8章（更新履歴） | 15,000字 | 古いほうを `_archive/HISTORY.md` へ |

- 新しく分かったファイルごとの注意は、`CLAUDE.md` ではなく `docs/notes/` の当てはまるところに書きます。`CLAUDE.md` に足すのは、どの作業でも毎回守ることだけです。
- 決まりを消すのは、オーナーが決めたときか、もう当てはまらないと確かめたときだけです。長さを理由に消さず、移します。

## オーナーとの約束

いまはありません。2026-11-13 の2つ（リリース前の診断、リリース後の別プロジェクトのプロンプト）は済みました（記録は `_archive/OWNER_PROMISES.md`）。新しい約束ができたら `docs/HANDOFF.md` のいちばん上に書き、その時が来たら、作業の前にソーイから伝えます。

## 守ること

越えない線と、先にオーナーの OK がいることは `docs/guardrails.md` です。ここには、作業中の具体的な書き方をまとめます。

- **セーブをこわさない。** 保存データ `S` にフィールドを足すときは、`ensureState()` に既定値と移行を書きます。引っこしコードで運ぶものは `carryExtras()` にも足します。保存キー `uchinoko-biyori:v1` と引っこしコードの形式 `UCHINOKO2:<長さ>:<base64>` は変えません（`UCHINOKO1` も読めるまま残します）。**引っこしは ファイルだけ**です（2026-12-03 オーナー決定。ファイル `uchinoko-hikkoshi.txt` の 中身が 引っこしコード）：コードを 画面に 出して コピー・貼りつけで 運ぶ 道は もどしません（長くて とちゅうで 切れ、いつも しっぱいしていた）。保存できたと わからない ときに「保存しました」と 言いません（`docs/PROJECT.md` 5章「引っこし・バックアップ」）。端末の中には、毎日のひかえ `uchinoko-biyori:backup`（と `:backup-day`）と、読めなかったセーブの `uchinoko-biyori:broken` もあります。これらを消す処理は書きません。配列に上限をつけるときは、毎日たまるもの（スタンプなど）が何年使っても切れない大きさにします。
- **すでに いる 子の 見た目を ことわりなく かえない（2026-12-04 オーナーから）。** 2D でも 3D でも、いまいる子の絵が変わる変更は、**前と後の絵をオーナーに見せて OK をもらってから**出します。**種類の見本（41種）だけで確かめません**（写真から作った子やみためを変えた子は、見本とちがう組み合わせです。だいずもそうです）。**「変わっていない」と言えるのは、じっさいにくらべたものだけ**です。なにを、どの版と、どうくらべたかをいっしょに伝え、くらべていないものは「くらべていない」と言います。見本の子をオーナーの子の名前で呼びません。ためし版は、オーナーの子本人のみため（`tools/room3d/looks.json` の1こめ）で出します。サーバーのセーブを読むのはオーナーにきいてから、みための値だけで、書きかえません。`tools/smoke.py` の見はり（`look_gates`）が届かないところ（2D の動きと体勢の CSS、Three.js や esbuild の版を変えたときの3D、うちのこランの3D）は、手でくらべます。決まりの全文と失敗の記録は `docs/notes/pet.md` です。
- **ドメインは共有。** `*.github.io` は、同じアカウント（組織）のほかの Pages サイトと localStorage と Service Worker のキャッシュを共有します。保存キーとキャッシュ名はアプリ名ではじめ、`localStorage.clear()` や、ほかのアプリのキャッシュを消す処理は書きません。ぼうけん（`games/pome/`）の 端末の キー `pome.courses`・`pome.clear.<id>` は ゲームの もの（キットの まま。ゲームを 直す ときも かえない）＝うちのこ日和は 読むだけで 書かない・消さない。
- **CSP。** `onclick="…"` や `javascript:` は使わず、`addEventListener` で書きます。外から読みこむものを足すときは、`src/home_head.html` の CSP と `src/sw.js`（LINE版は `src/line_head.html` の CSP）もそろえ、`tools/smoke.py` で CSP の違反が0件か確かめます。ハッシュと URL は `build.sh` が入れるので、`index.html` を手で直すと動かなくなります。全文は `docs/notes/pages.md` です。
- **IDは消さない。** きせかえなどを入れ替えるときは、`WEAR_RENAMED` で古いIDを新しいIDへつなぎます。
- **スマホ優先。** 390px幅で横スクロールが出ないこと。おへやの 中の ものは `--cw`（1マスの px）の 何倍かで 大きさを 書き、場所は ゆかの マスで（`Room.pt`）。ふきだしの ように 画面の 大きさの まま 見せる ものは `--ik` で もどす（2026-12-03）。タップしやすい大きさにします。iPhoneのSafariで うごきの あいだ 家具が 消えたので、`#world` に `transform`・`opacity` の transition・animation を 書きません（`Room.glide`・`Room.fade`。2026-12-03）。iPhoneのSafariで残像が出るので、体ごと大きく動くアニメは `#petArt` に付けます（SVG内のグループで枠の外まで動かさない）。
- **文言。** やさしいひらがな多めにし、メインメニューの言葉にそろえます（例：「げい」「◯日」）。
- **改行と見た目。** 日本語の文が ことばの まんなかで 切れないようにします（「カ／ード」のように切れない）。CSS は 画面ぜんたいに `word-break:keep-all; overflow-wrap:anywhere`（`head.html` の `body`）なので、新しい文にも 文節の あいだに スペースを入れます（スペースが ないと 長い文は どこでも切れる）。見出しや のこり回数など、切れ目を決めたいところは `<br>` で 行を分けます。タイルなど せまいところの名前は `softName()`（`js_app.js`）で出し、カタカナの長い名前を足したら `SOFT_WORDS` に つなぎめを足します。新しい機能や直しでは、`tools/linebreak.py` と スマホ幅のスクリーンショットで 改行・配置・色を 目で確かめてから push します（2026-11-13 オーナーから。画面ぜんたいに入れたのも 2026-11-13）。
- **色。** `head.html` の `:root` トークンを使い、ライトとダークの両方で読めるようにします。文字と地の色の差は ふつうの文字 4.5・大きい文字 3 より大きく（`tools/smoke.py`・`--dark` が数える）。小さい ピンクの文字は `--berry-ink`、ミントの ボタンの文字は `--on-mint`、バッジの地は `--badge`（2026-11-14 オーナー決定。`docs/PROJECT.md` 7章）。文字は 11px 以上。
- **デザイン。** 実在のチームやブランドのデザイン（ユニフォームなど）は再現しません。トリコロールの色づかいはOKです。
- **Claude版。** 同じ URL（https://claude.ai/artifact/AwQ68i8D2TL3L2vfC9Bnqs ）のまま出しなおします。出す前に、前の版が記録どおりかを確かめます。権限の宣言（`capabilities`）は、はぶいて引きつぎます。ぼうけんのファイルを出すときは、そのチャットで出すファイルをぜんぶ読んでからです。手順の全文は `docs/notes/claude-artifact.md` です。
- **LINE版。** LINE版だけの変更は `src/line_head.html` と `src/js_line.js` に書き、ホーム画面版の `index.html`・`sw.js` を変えないようにします（変わると、だいずのアプリが更新されます。ビルドの前後で比べる）。LIFF SDK はエッジパスのまま使い、古い版に固定しません。LINE のユーザーIDやプロフィールの値を本人確認に使わず、IDトークンをサーバーで検証します。写真の控え（160px）はサーバーに送りません。AIの読みとりで写真を送るときは、端末で小さくしてからサーバー経由で送り、保存もログもしません。AIの鍵は Supabase の Secrets の `ANTHROPIC_API_KEY` だけに置き、回数の上限はサーバーで数えます（`docs/PROJECT.md` の10章）。
- **外から 来た 値は 型を 見てから。** セーブ・サーバーへの 入力・ルールの 入力を 数に する ときは `numOf(v)`（`js_pet.js`。数・文字・真偽・null だけ）、文字に する ときは `cleanText()` か `typeof v === 'string'` を 見てから。`Number(v)`・`String(v)`・正規表現の `test(v)` を じかに つかうと `{"toString":1}` の ような 値で 例外に なる（サーバーは 500・アプリは はじまらなかった。2026-12-01 診断 D-5・D-6）。サーバーの `/act` は ルールに わたす 値を `plainValue()` で しぼり、ルールの 型の 例外は 400 `badtype`。端末の セーブは `Persist.readSave` が `ensureState` を 写しで ためし、だめなら「読めなかった セーブ」（`broken` に のこして ひかえから）。
- **ルールは1か所。** おせわの数字・上限・日付・偶然は `src/js_rules.js` に書き、時刻は `now()`/`dayKey()`（`Clock`）、偶然は `Clock.rand()` を使います（`Date.now()`・`new Date()`・`Math.random()` を ルールの中で直接使わない。見た目だけの処理は そのままでよい）。例外：おたすけの間隔は、ホーム画面版だけ `build.sh` の `HOME_RESCUE_EVERY`（2＝1日おき）で `RESCUE_EVERY` を置きかえます（`js_rules.js` の `const RESCUE_EVERY = 7;` の行の形を変えると、ビルドが止まります）。画面の処理（`$`・`Pet`・`Modal` など）はルールに入れません（サーバーで動かないため）。
- **LINE版のサーバー。** おせわの数字や記録は画面から受けとりません（判定は `/act`、`/save` は名前とみためだけ）。表は `app` スキーマに置き、Data API に出しません。読み書きは Edge Function `api` からだけです。トークン、IDトークン、ユーザーID、セーブの中身をログに出しません。セッションのトークンは画面のメモリだけに置きます。チャネルシークレットや API の鍵はチャットに貼ってもらわず、Supabase の画面で入れてもらいます。端末のキー `line-owner`・`line-guest`・`line-left` を消す処理は書きません。全文は `docs/notes/line.md` です。
- **ポップアップ。** 画面全体を暗くして中央に出します（`Modal.show`）。同時に複数あるときは順番に出ます。
- **ポリシーと規約。** 取る情報・送り先・保存期間・使う外部サービス・回数の上限などを変えたら、`src/legal/privacy.html`（と `terms.html`）も同じコミットで直し、制定日の下に改定日を足します。大事な変更（利用者に かかわる変更）や 本サービスを終えるとき（30日以上前）は、同じコミットで `js_line.js` の `LineNotice.list` に おしらせを1つ足して、アプリの中でも知らせます（`docs/PROJECT.md` の10章「かたまり D」）。認証されたあとに ポリシー・規約の URL やアイコンを変えると再審査になります（`docs/PROJECT.md` の10章）。
