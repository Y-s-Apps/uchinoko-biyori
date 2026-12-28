# LINE版の画面とサーバーの注意

**いつ読むか：** `src/line_head.html`・`js_line.js`・`src/legal/`・`supabase/`・`tools/build_server.py`・`tools/line_e2e.py`、サーバーでも使う関数（`js_rules.js`・`js_data*.js`・`ensureState` など）をさわる前。仕様は `docs/PROJECT.md` 10章、`tools/line_e2e.py` の行は `check.md`。

毎回守る決まりは `CLAUDE.md`、仕様と数値は `docs/PROJECT.md` が正です。ここには、ファイルごとの注意と、直すときに引っかかりやすいところだけを書きます。2026-12-28 に `CLAUDE.md` と `docs/HANDOFF.md` から文をそのまま移しました（「◯回目」は、その注意が生まれた作業の番号）。


## ファイルごとの注意

| 場所 | 中身 |
| --- | --- |
| `src/line_head.html` | LINE版だけの `<head>`（LIFF SDK、CSP〈うちのこランの ファイルの URL は `build.sh` が `__RUN_CSP__` に〉、Android版LINEの下のすき間〈うちのこランの 下の ゲージ・メニューも〉、ぼうけんの `frame-src`〈`__POME_CSP__`〉と ゲームの iframe の 下の すき間・よこむきの セーフエリアの かわりの 値〈2026-12-01〉） |
| `src/js_line.js` | LINE版だけのJS（LIFF の準備、サーバーでの本人確認とセーブ、AIの読みとり `LineAI`、やめる `LineLeave`、写真立ての イラスト `LineFrame`、うちのこカード `CardArt`・`LineCard`〈絵を PNG に → `POST /card` → `liff.shareTargetPicker()`〉、おしらせ `LineNotice`〈ポリシー・規約の 大事な変更などを 1回だけ。`LineNotice.list` に書く〉、よるの おしらせ `LineNotify`〈プロフィールの スイッチ・1回だけの さそい・`liff.requestFriendship()`。おくるのは サーバー〉。うちのこランの LINE版だけの こと `LineRun`〈`RunUI` を 包む：走りだしで `/act runStart`・ゴールに 番号 `rid`・つながっていない ときは 数えず「もういちど おくる」・ほうびなしの ことば・一覧の はしの 引っぱり・`RunUI.drop` で `.run-over` を 見るのを やめる〉（2026-11-22 P6）。名前・みための へんこう `LineSync.pushEdit`〈`/act` より 先に `/save`。2026-11-27〉と とどかないまま とじた ときの しるし `line-edit`〈`markEdit`・`editUnsent`。2026-11-28 診断 C2-1〉。`LINE_CFG.liffIds`（内部チャネルごと。ひらいた場所 `/`・`/review/`・`/dev/` で えらぶ）・`LINE_CFG.api`） |
| `src/legal/` | LINE版のプライバシーポリシー・利用規約（`build.sh` が お問い合わせ先 `CONTACT`＝Googleフォームの URL を入れて `out/line/` に出す。空なら出さない） |
| `supabase/migrations/` | LINE版のサーバー（Supabase「uchinoko-biyori」）の表。`app` スキーマ（Data API に出さない）。サーバーが つなぐ役 `uchinoko_api`（`app` の表だけ）も。よるの おしらせの cron（`*_notify_cron.sql`、pg_cron と pg_net。ためしでは 読まない）も |
| `supabase/functions/api/index.ts` | LINE版のサーバーの関数（本人確認・おせわの判定 `/act`・名前とみための `/save`・引っこしコードの取りこみ・AIの読みとり `/read`・やめる `/leave`・うちのこカードの画像 `/card`〈Storage のバケット `cards`〉・よるの おしらせ `/notify`・`/notify/run`〈cron の 1回きりの 合いことば → LINE の プッシュ〉・うちのこランの `/act runStart`〈`srv.run`＝サーバーの 時刻〉と `run`〈`min` より 2秒〈`RUN_SLACK_MS`〉以上 はやい・走りだしなしは ほうびなし。ゴールの 答えは `srv.rg` にも。2026-11-22 P6・レビューの 直し〉）。`/act place`（家具の 場所。うけとるのは `id` と `at`＝数の 配列。2026-12-03 だんかい 2） |
| `supabase/functions/api/game.js` | サーバーで使う `ensureState`・`Rules`・AIの `buildPrompt`/`parseAI` など（`tools/build_server.py` が src/ から作る。手で直さない。`js_pet.js` は 絵の 関数の 前まで） |
| `supabase/functions/api/deno.json` | `uchinoko-game` が、push したコミットの `game.js` を指す（`--pin` で書きかえる） |
| `tools/build_server.py` | `game.js` を作る・確かめる（`--check`）・コミットに固定する（`--pin <SHA>`）。`js_pet.js` は `CUT` の 行（「ここから 下は 絵」）の 前まで（2026-11-26） |
| `.github/workflows/keepalive.yml` | GitHub Actions「サーバーを起こす」：3日ごとに LINE版のサーバーの `/health` と、DB を1回読む呼び出し（でたらめのセッションで 401）をして、Supabase の無料プランが止まらないようにする。`/health` の この3日の エラーの数が 10以上のときと、この3日に よるの おしらせが 止まった日（`notifyDays`）が あるとき、この月の よるの おしらせが 無料の 枠に ちかい（`notifyMonth` が `near`・`limit`。2026-11-28 診断 C7-1）ときも 失敗にする（`docs/PROJECT.md` の10章） |

## サーバーを変えて出すとき

- **サーバー（`supabase/`）や、サーバーでも使う関数（`ensureState`・`carryExtras`・引っこしコードの読みとり、`js_rules.js`、データのファイル。`js_pet.js` は 絵の 行より 上だけ＝`renderPet` を かえても サーバーは かわらない）を変えたとき：** `python3 tools/build_server.py` → `python3 tools/line_e2e.py` → 作業ブランチに push → `python3 tools/build_server.py --pin <そのコミットのSHA>` → `CLAUDE.md`「作業の流れ」4の見直しと品質チェックを済ませ、［要判断］が0件なのを確かめる → Supabase の MCP で `api` に `index.ts` と `deno.json` をデプロイ（`verify_jwt: false`、`import_map_path: deno.json`）→ `--check` → `execute_sql` から pg_net（`net.http_get` / `net.http_post`）で `/health` などを確かめる → deno.json を含めて `main` に入れる（画面も変わるときは、**サーバーが先・画面があと**。2026-12-15 の多頭飼いと同じ順）。表を変えるときは、先に中身をオーナーに伝えて OK をもらってから（`docs/guardrails.md` の1章）、`supabase/migrations/` に足して `apply_migration` し、`get_advisors` で確かめます（`docs/PROJECT.md` の10章）。

- **サーバーの デプロイ：** （数は 44回目の とき。出す たびに はかりなおす）`index.ts` は 88,404 バイト・71,165 文字。ダブルクォートは 4こ（52行と 400行）・バックスラッシュは 28こ。44回目は ファイルを 4回に わけて 読み、非ASCII の 文字を `\\uXXXX` で 書いて 1回で 通った（`get_edge_function` の 結果は 大きいので ファイルに 落ちる＝python で くらべる）。
- **Supabase の `apply_migration` と `deploy_edge_function` は、作業環境の確認で止められることがある**。止められたら、オーナーに理由と中身を伝えて「もう一度ためしてよいか」を聞く。
- Edge Function のデプロイは `index.ts` を丸ごと送る（39回目で 約7万文字・87,211 バイト。JSON の 文字列なので 改行は `\n`、バックスラッシュ 28こは `\\`〈コメントの `\u0000` も＝そのままだと NUL に なる〉、ダブルクォートは `\"`。数は 出す たびに はかりなおす＝2026-12-28 の `index.ts` は 92,077 バイト・ダブルクォート 6こ・バックスラッシュ 28こ）。`project_id` `ftakgswltcavwixqxpzi`、`name` `api`、`verify_jwt: false`、`import_map_path: deno.json`、files は `deno.json` と `index.ts`。送ったあと `get_edge_function` の 結果（ファイルに 保存される）を python で 手元と くらべる。
- ルールの時刻・日付・偶然は `Clock` だけ。ルールや `buildPrompt`/`parseAI`・`cleanText`・`ensureState`・`hasId` を変えたらサーバーも作り直す（`build_server.py` → push → `--pin` → デプロイ）。`game.js` が変わらないときは、`deno.json` の固定はそのままでよい（`--check`）。
- `js_pet.js` の 絵（`renderPet`・`renderPetSide`・`renderPetBack`）を かえても `game.js` は かわらない＝デプロイ いらない（`build_server.py --check` で 確かめる）。**イベント・きせかえ・おやつの データ（`js_data2.js`・`js_data3.js`）や `ensureState` を かえたら `game.js` が かわる＝デプロイ**

## サーバーの決まり（くわしい書き方）

- **LINE版のサーバー。** おせわの数字や記録は画面から受けとりません（判定は `/act`、`/save` は名前・みためだけ、はじめての子は `adopt` か取りこみ）。表は `app` スキーマに置き、Data API に出しません（`public` に置かない。anon・authenticated に権限をあたえない）。読み書きは Edge Function `api` からだけ。セッションのトークンは画面のメモリだけに置き（localStorage に保存しない）、DB にはハッシュだけ。ログにトークン・IDトークン・セーブの中身を出しません。チャネルシークレットや APIの鍵が要るときは、チャットに貼ってもらわず、Supabase の画面で入れてもらいます（`create_edge_function_secret`）。よるの おしらせの Messaging API の チャネルアクセストークンは Secrets の `LINE_MESSAGING_TOKEN` だけ。おくり先は `app.line_accounts.sub`（公式アカウントは ミニアプリと 同じプロバイダー）で、ログに ユーザーIDを 出さず、メッセージには 子の名前・のこりの数・れんぞくの日数だけを入れます。友だちかどうかは 見ません（profile の スコープを 足さない）。LINE版の端末のキー `uchinoko-biyori:line-owner`・`uchinoko-biyori:line-guest`・`uchinoko-biyori:line-left` も消す処理は書きません（やめた人の端末の子は、`line-left` で ゲストにする。`line-guest` は 5ひきまで ためる形。`line-unsent`・`line-edit`（とどいていない 名前・みため。2026-11-28）は おくっている とちゅうの しるしなので 空にしてよい。`line-notice` は 見た おしらせの id）。サーバーは DB に `app` の表だけ さわれる役 `uchinoko_api` で つなぎます（Secrets の `APP_DB_PASSWORD`。ないときは 持ち主）。おせわ・取りこみには 画面が 番号 `rid` をつけ、サーバーは 同じ番号を 2回 数えません。1人1日の回数（AI・カード）は 会員ではなく その日だけの しるしで数えます（`docs/PROJECT.md` の10章「かたまり C」）。やめる人のデータはサーバーから すぐに消し、LINE の deauthorize で許可も取り消します（チャネルシークレットは内部チャネルごとに Secrets の `LINE_CHANNEL_SECRET_<チャネルID>`。開発用は `LINE_CHANNEL_SECRET` でもよい）。LIFF ID と チャネルID は 開発用・審査用・本番用で べつ（`docs/PROJECT.md` の10章「内部チャネル」）。サーバーの URL を変えるときは `LINE_CFG.api` と `line_head.html` の CSP（`connect-src`）をそろえます。

- LINE版のサーバーは、おせわの数字を画面から受けとらない。写真・AIの返事・トークン・カードの画像の中身・LINE の ユーザーIDは ログに出さない（`oops()` の detail にも 入れない）。
- 端末のキー `line-owner`・`line-guest`・`line-left` は消さない。
- 本物の DB に ためしの会員やセッションを `execute_sql` で書きこまない。実機の確認はオーナーにお願いする。
- Supabase の無料プランは、DB の動きが1週間ほど少ないと止まる（「サーバーを起こす」で3日ごと。毎日 21時の cron も DB を 動かす）。止まっていたら `restore_project`。Storage の無料の枠は 1GB。Edge Function は 月50万回。
- **だいずは 本物の 会員なので、ためしで セーブを さわらない**（`execute_sql` で 書きこまない。読むときも 名前・数だけ）。みための値を読むのは、オーナーにきいてからです（`pet.md`）。
- **`/health` の `notifyMonth`（C7-1）：** `ok`・`near`・`limit`。`near` に なったら「サーバーを起こす」が 赤く なる（その月の あいだ 3日ごと）。プランを かえたら Secrets の `NOTIFY_MONTH_LIMIT` を その 通数に。
- **サーバーの ログ（C1-3）：** よそう していない 例外は `server: <name> <SQLSTATE>` だけ。こまったら SQLSTATE で しらべる（文は 出ない）。
- **`/health` の `notifyDays`：** この3日（きのうから）の 回の `kicked`・`ran`・`done`・`note`。はじめた日 `NOTIFY_SINCE`（2026-11-14）より 前は 出さない。「サーバーを起こす」は `jq` で 見る。止まった日は 3日 のこるので、その あいだに 手で 動かすと また 失敗に なる。
- **サーバーの 回数の制限は ためしでは ゆるめている**（`api_test.ts` は `LOGIN_PER_MIN=1000`・`ACT_PER_WINDOW=100000`・`NOTIFY_HOUR=0`）。`api_test.ts` は `import('uchinoko-game')` で サーバーと 同じ `Rules` を さわれる（例外の まね）。サーバーの 時計の まねは `Date.now` を いっとき 置きかえる（かならず もどす）。
- **ためしの DB（PGlite）は、同時の問い合わせが まざる・トランザクションの あいだに べつの つなぎで 書くと 止まる。** サーバーでは DB の問い合わせは 1つずつ順に。日付の 引き算に パラメータを つかうときは `${n}::int`。

## LINE版の画面

- **LINE版の 下の すき間：** おへやの 画面は `html .app`、シート・ポップアップ・はじめての画面・パズルは それぞれ（`line_head.html`）。`:root` には あけない（P6-1）。新しい 画面いっぱいの 入れものを 足したら、そこにも 書く。
- **LINE版の `line-edit`（C2-1）：** 名前・みための へんこうを おくる 前に しるし、とどいたら 空。`attach` の 同じ子の ところで つかう。`line_e2e.py` 24b。
- **新しい子・取りこみの 番号（F3-2）：** `LineSync.freshRid`（新しい子を むかえると 空。はじめて おくるときに 作り、とどくまで 同じ）・`pendingCode.rid`・`line-unsent` の `r`。サーバーは 同じ番号の `adopt` を 作りなおさない。とどいたかは サーバーの セーブの `srv.rq.id` で 見る（`LineSync.arrivedRid`）。
- **LINE版の `LineSync.apply`：** サーバーの セーブを 入れたら `decay()` してから 出す（へらす前の 数字を 出さない。`line_e2e.py` 7c）。`decay()` は `S.last` を いまに する（端末の 写しだけ。サーバーへは おくらない）。
- `js_line.js` は `js_onboard.js` の boot の**あと**に読まれる。`renderHeader`・`allDoneModal` などを包むときは、包んだあとに いまの画面にも1回あてる（必要なら）。
- **`line-guest` は `{ v:2, kids:[…] }`（5ひき）。** キーごと 消す処理は 書かない。`line-unsent` は `markUnsent()` で 書く・空にする。
- **おせわ・取りこみを サーバーへ おくるのは `LineSync.send`**（`rid` を つけ、とどかなければ 900ms あとに 同じ `rid` で 1回）。`LineServer.call` を じかに よぶもの（カード・AI・やめる・通知の オン・オフ）には `rid` は つかない。
- **うちのこカードのメッセージは LINE の「カスタムシェアメッセージ」の決まり**（標準タイプ）。よるの おしらせの Flex は シェアでは ないので この決まりの 外。
- カードの絵の中では ページの CSS が効かない。サーバーの画像は 画面に出していない（CSP の `img-src` に supabase.co は ない）。
- 補足資料の文（PROJECT.md 10章）に出てくる 画面の文言を変えたら、補足資料も直す。
- **（あとで）認証審査を申請したら、審査中は LINE版の画面とサーバーを変えない**。
- LINE版の画面は3か所（`/`・`/review/`・`/dev/`）とも同じファイル。Cloudflare の ヘッダーは `build.sh` が 出す `_headers`。
- Scope は `openid` だけ。`shareTargetPicker`・`requestFriendship` は Scope が いらない。
- 認証されたあとに 本番用の エンドポイントURL・ポリシーと規約の URL・アイコン・チャネル名・説明・多言語対応・Scope・友だち追加オプション・リンクされたLINE公式アカウント・シェアターゲットピッカーを変えると再審査。
- ポリシーに書いたこと（取る情報・送り先・保存期間・外部サービス・回数の上限）を変えたら、`src/legal/` も同じコミットで直す。
- LIFF SDK は v2.20.0〜v2.31.0 に脆弱性があり、2026-11-24ごろ利用制限の予定。エッジパスのまま使う（`requestFriendship` は 2.28.0 から）。
- **カードの ボタンと 通知の ボタンは `#2A7F6D`**（LINE が 白い字で かく）。
- いま育てている子は「だいず」（クリームのポメラニアン。**2026-11-16 から LINE版の 本番用が 正本**、ホーム画面版は 控え）。セーブをこわす変更はしない。LINE版だけの変更では、ビルドの前後でホーム画面版の `index.html`・`sw.js` が同じか確かめる（`md5sum`。いまの 値は `docs/HANDOFF.md` の「いま出ている版」）。
- **わかった こと：LINE（iPhone）は ページが 出て 2コマ ほど あとに ページの 高さを 下の セーフエリアの ぶん のばす**＝ひらいた すぐ あとに 見せる ものを 画面の まんなか合わせ・`vh` だけで 置くと 1コマ ずれる（タイトルは `Title.show` が px で とめる）。

## よるのおしらせと、アプリの中のおしらせ

- **よるの おしらせ（`LineNotify`・`/notify`・`/notify/run`）：** スイッチは つながっていて サーバーに トークンが あるときだけ（`LineServer.notify.ready`）。友だちかどうかは 見ない。メッセージに 入れるのは 名前・のこりの数・れんぞくだけ。送る回は `app.notify_runs`（だれかは 入れない）。cron を 変えるときは `supabase/migrations/` に 名前に `cron` の ある ファイルを 足して `apply_migration`（ためしの PGlite は 読まない）。合いことばの しくみ（10分・1回・ハッシュ）を くずさない。月200通（無料）を こえた月は とまる（`notify_limit`）。1人の 例外は `notify_one`、回数の 制限の 429 は `notify_push`（おくりなおさない）。回を 見る：`select day, made_at, used_at, done_at, sent, skipped, failed, note from app.notify_runs order by day desc limit 3;`
- **「とどかない」という声があったら：** 公式アカウント（`@370iymyw`）を友だちにしているか、ブロックしていないか、その日にきょうのおねがいが残っていたか（ぜんぶかなえた日と、14日ひらいていない人には送らない）を先に見ます。
- **21:05 の やりなおし（2026-11-19）：** `app.notify_kick()` は `used_at` が 空、または `done_at` が 空で `used_at` から 3分 たった回だけ 合いことばを 作りなおす。関数を かえるときは 名前に `cron` の ある マイグレーションで（ためしの PGlite は 読まない）、手元の `tools/server/node_modules/.bin/pglite-server` と `psql` で upsert の 場面を 確かめてから。
- **同じ日の 送りなおし：** もう一度 その日に 送りたいときは（21時から 0時）：`update app.notify_runs set used_at = null, done_at = null where day = (now() at time zone 'Asia/Tokyo')::date;`、送った人にも もう一度なら `update app.members set notified_on = null where notify;`、そのあと `select app.notify_kick();`。**ただし、その日に もう とどいた人には とどかない**（リトライキーが 会員と 日付で 決まり、LINE は 同じ キーを 24時間 うけつけない＝409。`sent` には 数える。F2-4）。
- **おしらせ（`LineNotice`）：** ポリシー・規約の 大事な変更や 本サービスを終えるとき（30日以上前）は、同じコミットで `js_line.js` の `LineNotice.list` に `{ id, from, until, title, when, text, link }` を1つ足す（id は つかいまわさない。`2026-11-notify` は もう つかった）。足したら `linebreak.py --line --only notice` で 改行を確かめ、PROJECT.md 10章に「出した おしらせ」を書き、`line_e2e.py` の `NOTICE_IDS` にも 足す。
- **`line_e2e.py` の `notice_seen`：** ふつうの 場面では アプリの中の おしらせ（`NOTICE_IDS`。いまは 空）を もう見たことにしている。`LineNotice.list` に 足したら `NOTICE_IDS` にも 足す。`linebreak.py --line` は `LineNotice.list` から id を 読んで「見た」に する。

## 設定の一覧（URL・ID・サーバーの中身）

- 本番用 https://uchinoko-biyori.pages.dev/ 、審査用 https://uchinoko-biyori.pages.dev/review/ 、開発用 https://uchinoko-biyori.pages.dev/dev/ （同じページ。ひらいた場所で LIFF ID をえらぶ）
- ヘッダー（`_headers`）：ぜんぶ（`/*`）に `Referrer-Policy: no-referrer`・`X-Content-Type-Options: nosniff`・`Content-Security-Policy: frame-ancestors 'none'`・`X-Frame-Options: DENY`。**`/games/pome/*` だけ `frame-ancestors 'self'`・`X-Frame-Options: SAMEORIGIN`・`Cache-Control: no-cache`（45回目。同じ オリジンの 枠＝うちのこ日和の ページの iframe に 入れる ため）**
- LIFF URL：開発用 https://miniapp.line.me/2012410263-cuCI7vQS ／審査用 https://miniapp.line.me/2012410264-JD4WhzAb （審査担当者だけ）／本番用 https://miniapp.line.me/2012410265-PutgsCLS （未認証なので URL を知っている人は開ける）
- チャネルID：開発用 `2012410263`・審査用 `2012410264`・本番用 `2012410265`
- プライバシーポリシー https://uchinoko-biyori.pages.dev/privacy.html ・利用規約 https://uchinoko-biyori.pages.dev/terms.html （どちらも さいごの 改定は 2026-12-03〈引っこしを ファイルだけに〉。その 前の 2026-12-02 に ぼうけんの クリアの 記録は 端末だけ という 1行）、お問い合わせフォーム https://forms.gle/aywxktpPZettxFSS7
- **cron の 関数 `app.notify_kick()`：2026-11-19 に `notify_cron_retry` で 置きかえた**（21:05 は とちゅうで 止まった回も。`pg_get_functiondef` の md5 `4fd92ef1…`）
- 表：`app` スキーマに members・line_accounts・sessions・saves・cards・save_backups・day_quota・error_counts・chores・notify_runs
- **cron：** pg_cron 1.6.4、ジョブ `uchinoko-notify`（**`0,5 12 * * *`＝日本時間 21:00 と 21:05**。`select app.notify_kick()`。21:05 は 21:00 の回が とどかなかった・ことわられた日だけ 動く）。**2026-11-15 21:00 に はじめて 予定どおり 自分で 動いて 1通 とどいた**（`made 12:00:00 UTC`・`done 12:00:21`・`sent 1`・`failed 0`。21:05 は 送らない。オーナーが LINE で 見た）
- 役：`uchinoko_api`（`app` の表だけ。サーバーは この役で つないでいる）
- Storage：バケット `cards`（公開・PNG だけ・1MB まで、ポリシーなし）。カードは 全員で 1500まい まで
- サーバーを起こす：GitHub Actions（`.github/workflows/keepalive.yml`、cron `23 18 */3 * *`＝日本時間 3:23 ごろ、数時間 おくれることがある）。`/health` の `errors`（10以上で 失敗）と `notifyDays`（止まった日が あれば 失敗）を 見る。11-17 の回は 失敗（11-16 の 回を 見つけた）→ **11-20 の回（9:43）は 成功に もどった**（24回目に `gh api …/actions/workflows/keepalive.yml/runs` で 見た）
- Secrets：`ANTHROPIC_API_KEY`・`LINE_CHANNEL_SECRET`（開発用）・`LINE_CHANNEL_SECRET_2012410264`・`LINE_CHANNEL_SECRET_2012410265`・`APP_DB_PASSWORD`・`LINE_MESSAGING_TOKEN`
- LINE公式アカウント「うちのこ日和」（ベーシックID `@370iymyw`、Messaging API の プロバイダー「Y's Apps」、応答メッセージ・Webhook オフ）。ミニアプリの 友だち追加オプション・デフォルトの公式アカウントも 設定ずみ
- LINE Developers：Scope は `openid` だけ。「シェアターゲットピッカー」は 有効。認証審査は まだ申請しない（未認証でリリース → 個人事業主 → 申請）
- 診断レポート（約束①）：https://claude.ai/artifact/8kuQtwwyAD9RJ42PPy7GU6 （42こ・さいごのチェックの 17こ ぜんぶ 片づいた。「認証審査の 前の 包括的な 診断（2026-11-27・Opus 5.5）」の さいごに 39回目の「直し（2026-11-28）」。**いちばん うしろの 章が「完成の 前の 包括的な 診断（2026-12-01・Fable 5.2）」＝段階0〜11。一覧と 直す 順番は 段階11・W6 の 案と 数字は 段階2・Claude版と LINE版への 入れ方は 段階9**。**その うしろに「直し（2026-12-01）」＝44回目に 直した もの・そのままの もの・実機で 見る こと**）
- LINE版の計画書：https://claude.ai/artifact/AgKkCkHCsWAywKGV6VFxwK
- ブラウザ：LINE Developers・Supabase・LINE Official Account Manager の設定を変えるのは オーナーの許可をもらってから。**シークレットや チャネルアクセストークンが出るページは本文ごと読まない・画面全体を写さない**。

Supabase のプロジェクトは「uchinoko-biyori」（`ftakgswltcavwixqxpzi`、東京、無料プラン）。いま出ているサーバーの版は `docs/HANDOFF.md` にあります。
