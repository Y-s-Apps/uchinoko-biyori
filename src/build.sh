#!/bin/sh
# うちのこ日和: src/ から公開用ファイルを組み立てる
#   ../index.html, ../sw.js        … ホーム画面版（GitHub Pages）
#   out/uchinoko-claude.html       … Claude アーティファクト版
#   out/line/                      … LINE版（LINEミニアプリ。Cloudflare Pages がこのフォルダを公開する。本番用＝いちばん上、審査用＝review/、開発用＝dev/。
#                                    Cloudflare の ヘッダー _headers も。RUN_LINE=1 なら うちのこランの ゲーム run-<ハッシュ>.js も いちばん上に 1つ、
#                                    POME_LINE=1 なら ぼうけんの ゲーム games/pome/（ルートの games/pome/ の 写し）も いちばん上に 1つ、
#                                    ROOM3D_LINE=dev・1 なら 3D の おへやの 絵の ファイル room3d-<ハッシュ>.js も いちばん上に 1つ）
#   out/claude/                    … Claude版を そのまま 出せる 形（index.html＝claude_head.html＋uchinoko-claude.html＋</body></html>、
#                                    RUN_CLAUDE=1 なら うちのこランの ゲーム run-<ハッシュ>.js も、POME_CLAUDE=1 なら ぼうけんの ゲーム games/pome/
#                                    〈ルートの games/pome/ の 写し。41こ〉も。publish_files で この フォルダの 中を 出す）
#   ../run-<ハッシュ>.js            … うちのこランの ゲーム（RUN_HOME=1 のとき。中身は run_bundle.js）
#   （../games/pome/ は 作らない：ポメと風の帰り道の キットの dist/ が もと。2026-12-01 から うちのこ日和で 直している＝tools/pome/CHANGES.md。POME_HOME=1 なら ホーム画面版に、
#    POME_LINE=1 なら LINE版に、POME_CLAUDE=1 なら Claude版に その 入口。LINE版は out/line/games/pome/ に、Claude版は out/claude/games/pome/ に 写す）
set -e
cd "$(dirname "$0")"
JS="js_data.js js_data2.js js_data3.js js_pet.js js_wear.js js_rules.js js_ball.js js_app.js js_features.js js_onboard.js"
# スクリプトの SHA-256（base64）。openssl がない環境（Cloudflare のビルドなど）では python3 で同じ値を出す
sha256b64(){
  if command -v openssl >/dev/null 2>&1; then openssl dgst -sha256 -binary "$1" | base64 | tr -d '\n'
  else python3 -c 'import base64,hashlib,sys;print(base64.b64encode(hashlib.sha256(open(sys.argv[1],"rb").read()).digest()).decode(),end="")' "$1"; fi
}
sha256hex(){
  if command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | cut -c1-64
  else python3 -c 'import hashlib,sys;print(hashlib.sha256(open(sys.argv[1],"rb").read()).hexdigest(),end="")' "$1"; fi
}
mkdir -p out

# うちのこランの ビルドの スイッチ（docs/RUN_DESIGN.md 9章）：出して よい 版だけに ランの 入口と ファイルを 入れる。
# ホーム画面版（P2〜P4）・Claude版（P5）・LINE版（P6。2026-11-22）。
# ためしに ランなしの 版を 作るときは RUN_HOME=0・RUN_CLAUDE=0・RUN_LINE=0 sh src/build.sh
RUN_HOME="${RUN_HOME-1}"; RUN_LINE="${RUN_LINE-1}"; RUN_CLAUDE="${RUN_CLAUDE-1}"
HOME_ORIGIN='https://y-s-apps.github.io/uchinoko-biyori/'   # ホーム画面版の 公開 URL（CSP に ファイルの URL を パスまで 書く）
LINE_ORIGIN='https://uchinoko-biyori.pages.dev/'             # LINE版の 公開 URL（同じく。審査用 /review/・開発用 /dev/ も いちばん上の 1つを 読む）
rm -f ../run-*.js
rm -rf out/claude; mkdir -p out/claude
# ゲームの ファイル（run_bundle.js。tools/run/build_run.mjs が 作る）の 名前と integrity（ホーム画面版・Claude版・LINE版で 同じ）
RUN_FILE=''; RUN_SRI=''
if [ "$RUN_HOME" = 1 ] || [ "$RUN_CLAUDE" = 1 ] || [ "$RUN_LINE" = 1 ]; then
  [ -s run_bundle.js ] || { echo 'run_bundle.js が ありません（node tools/run/build_run.mjs）' >&2; exit 1; }
  RUN_FILE="run-$(sha256hex run_bundle.js | cut -c1-12).js"
  RUN_SRI="sha256-$(sha256b64 run_bundle.js)"
fi

# Claude版（アーティファクト。HOME = false＝Service Worker なし・クラウドの 保存）。
# うちのこラン（RUN_CLAUDE=1。P5）：ゲームの ファイルは アーティファクトの 2つめの ファイル run-<ハッシュ>.js（index.html と 同じ 場所。
# ページから 相対の パスで 読む＝アーティファクトの CSP は 自分の ファイルを 通す。integrity も つける）。ランの 画面（js_run.js。js_features.js の すぐあと）・
# CSS（run/run.css。head.html の すぐあと）・RUN_SRC・RUN_SRI は ホーム画面版と 同じ もの。
# out/claude/index.html は いまの アーティファクトと 同じ 1行目（claude_head.html）と うしろの 行で 包んだ もの（publish_files で そのまま 出せる）
CLAUDE_JS="$JS"; CLAUDE_DEFS=''; CLAUDE_CSS=''
if [ "$RUN_CLAUDE" = 1 ]; then
  CLAUDE_JS=$(echo "$JS" | sed 's/js_features\.js/js_features.js js_run.js/')
  CLAUDE_DEFS="const RUN_SRC = '$RUN_FILE', RUN_SRI = '$RUN_SRI';"
  CLAUDE_CSS=run/run.css
  cp run_bundle.js "out/claude/$RUN_FILE"
fi
# ぼうけん（POME_CLAUDE=1。2026-12-02）：ゲームは アーティファクトの 自分の ファイル（out/claude/games/pome/＝ルートの games/pome/ の 写し。41こ そろっているかを
# tools/pome/SHA256SUMS の 行の 数と くらべる。publish_files で index.html と いっしょに 出す）。ページは 'games/pome/index.html'（相対の パス・ファイルの 名前まで）を
# iframe で ひらく＝アーティファクトの CSP は 自分の ファイルの 枠を 通す（ためしの アーティファクト tools/pome/claude_probe/ で 確かめた）。
# 入口（js_pome.js）・CSS（pome.css）は ホーム画面版・LINE版と 同じ もの。「ホーム画面に 追加」の カードは 出さない（POME_ADD=false）。
# Claude版だけの こと（記録は この 端末だけ の 1行・パソコンの 1行）は js_pome_claude.js（js_pome.js の すぐあと）。
# ぼうけんなしの Claude版を 作るときは POME_CLAUDE=0 sh src/build.sh（games/pome/ も 写さない）
POME_CLAUDE="${POME_CLAUDE-1}"
CLAUDE_POME_DEFS=''; CLAUDE_POME_CSS=''
if [ "$POME_CLAUDE" = 1 ]; then
  [ -s ../games/pome/index.html ] && [ -s ../games/pome/game.js ] || { echo 'games/pome/ に ゲームが ありません' >&2; exit 1; }
  if [ "$RUN_CLAUDE" = 1 ]; then CLAUDE_JS=$(echo "$CLAUDE_JS" | sed 's/js_run\.js/js_run.js js_pome.js js_pome_claude.js/')
  else CLAUDE_JS=$(echo "$CLAUDE_JS" | sed 's/js_features\.js/js_features.js js_pome.js js_pome_claude.js/'); fi
  CLAUDE_POME_DEFS="const POME_DIR = 'games/pome/index.html', POME_ADD = false;"
  CLAUDE_POME_CSS=pome.css
  mkdir -p out/claude/games; cp -R ../games/pome out/claude/games/pome
  CPOME_N=$(find out/claude/games/pome -type f | wc -l | tr -d ' '); CPOME_WANT=$(grep -c . ../tools/pome/SHA256SUMS)
  [ "$CPOME_N" = "$CPOME_WANT" ] || { echo "Claude版の games/pome/ の ファイルが $CPOME_N こ（$CPOME_WANT こ の はず）" >&2; exit 1; }
fi
{ cat head.html; if [ -n "$CLAUDE_CSS" ]; then echo '<style>'; cat "$CLAUDE_CSS"; echo '</style>'; fi
  if [ -n "$CLAUDE_POME_CSS" ]; then echo '<style>'; cat "$CLAUDE_POME_CSS"; echo '</style>'; fi; cat body.html;
  echo '<script>'; echo 'const HOME = false;'; if [ -n "$CLAUDE_DEFS" ]; then echo "$CLAUDE_DEFS"; fi; if [ -n "$CLAUDE_POME_DEFS" ]; then echo "$CLAUDE_POME_DEFS"; fi; cat $CLAUDE_JS; echo '</script>'; } > out/uchinoko-claude.html
if [ "$RUN_CLAUDE" = 1 ]; then grep -q '^const RunUI = ' out/uchinoko-claude.html || { echo 'Claude版に js_run.js が 入っていません' >&2; exit 1; }; fi
if [ "$POME_CLAUDE" = 1 ]; then
  grep -q '^const PomeUI = ' out/uchinoko-claude.html && grep -q '^  PomeUI.pc = ' out/uchinoko-claude.html || { echo 'Claude版に js_pome.js・js_pome_claude.js が 入っていません' >&2; exit 1; }
else ! grep -q -e '^const PomeUI = ' -e 'POME_DIR = ' out/uchinoko-claude.html || { echo 'POME_CLAUDE=0 なのに Claude版に ぼうけんが あります' >&2; exit 1; }; fi
{ cat claude_head.html; cat out/uchinoko-claude.html; echo '</body></html>'; } > out/claude/index.html

# ホーム画面版の <script> の中身。CSP はこの中身のハッシュだけを実行してよいものにする
# おたすけのおねがいの間隔（日）は、ホーム画面版だけ js_rules.js の 7 を HOME_RESCUE_EVERY に置きかえる
# （2 ＝ 1日おき。2026-11-12 オーナー決定）。Claude版・LINE版とサーバー（game.js）は js_rules.js の 7 のまま
HOME_RESCUE_EVERY=2
# ホーム画面版だけのJS（js_home.js）は js_rules.js のすぐあとに入れる
HOME_JS=$(echo "$JS" | sed 's/js_rules\.js/js_rules.js js_home.js/')
# うちのこラン（仮）：ゲームの ファイル（run_bundle.js。tools/run/build_run.mjs が 作る）を run-<ハッシュ>.js として ルートに 置き、
# ランの 画面（js_run.js。js_features.js の すぐあと）・CSS（run/run.css）・ファイルの 名前と integrity（RUN_SRC・RUN_SRI）を ホーム画面版に 入れる。
# CSP の script-src には その ファイルの URL だけを 足す（'self' に しない＝組織の ほかの Pages の スクリプトを 通さない）。sw.js も とっておく
RUN_CSP=''; RUN_CORE=''; RUN_DEFS=''; RUN_CSS=''
if [ "$RUN_HOME" = 1 ]; then
  cp run_bundle.js "../$RUN_FILE"
  RUN_CSP=" $HOME_ORIGIN$RUN_FILE"
  RUN_CORE=", '$RUN_FILE'"
  RUN_DEFS="const RUN_SRC = '$RUN_FILE', RUN_SRI = '$RUN_SRI';"
  RUN_CSS=run/run.css
  HOME_JS=$(echo "$HOME_JS" | sed 's/js_features\.js/js_features.js js_run.js/')
fi
# ポメと風の帰り道（2026-12-01。ホーム画面版だけ）：ゲームは ルートの games/pome/（オーナーが AI で 作った 移植キットの dist/ が もと。build.sh は 作らない・
# さわらない。2026-12-01 から うちのこ日和で 直している＝直したら tools/pome/CHANGES.md と python3 tools/pome_check.py --write-sums。
# キットの 仕様書・ためし・SHA256SUMS は _ref/pome-kit/。たしかめは python3 tools/pome_check.py）。
# 入口（js_pome.js。js_features.js〈と js_run.js〉の すぐあと）・CSS（pome.css）を ホーム画面版に 入れ、CSP の frame-src に ゲームの フォルダの URL だけを 足す
# （'self' に しない。CSP が ないと iframe は default-src 'none' で 止まる）。ゲームなしの 版を 作るときは POME_HOME=0 sh src/build.sh
# LINE版にも（2026-12-01。POME_LINE=1）：下の「LINE版」の ところ。版ごとの ちがいは 定数 2つ（POME_DIR＝ゲームの 場所・POME_ADD＝「ホーム画面に 追加」の カードを 出すか）
# Claude版にも（2026-12-02。POME_CLAUDE=1）：上の「Claude版」の ところ
POME_HOME="${POME_HOME-1}"; POME_LINE="${POME_LINE-1}"
POME_CSP=''; POME_CSS=''; POME_DEFS=''
if [ "$POME_HOME" = 1 ] || [ "$POME_LINE" = 1 ]; then
  [ -s ../games/pome/index.html ] && [ -s ../games/pome/game.js ] || { echo 'games/pome/ に ゲームが ありません' >&2; exit 1; }
fi
if [ "$POME_HOME" = 1 ]; then
  POME_CSP="; frame-src ${HOME_ORIGIN}games/pome/"
  POME_CSS=pome.css
  POME_DEFS="const POME_DIR = 'games/pome/', POME_ADD = true;"
  if [ "$RUN_HOME" = 1 ]; then HOME_JS=$(echo "$HOME_JS" | sed 's/js_run\.js/js_run.js js_pome.js/')
  else HOME_JS=$(echo "$HOME_JS" | sed 's/js_features\.js/js_features.js js_pome.js/'); fi
fi
{ echo; echo 'const HOME = true;'; [ -n "$RUN_DEFS" ] && echo "$RUN_DEFS"; [ -n "$POME_DEFS" ] && echo "$POME_DEFS"; cat $HOME_JS | sed "s/^const RESCUE_EVERY = 7;\$/const RESCUE_EVERY = $HOME_RESCUE_EVERY;/";
  echo "if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));"; } > out/home-script.js
grep -q "^const RESCUE_EVERY = $HOME_RESCUE_EVERY;\$" out/home-script.js && grep -q '^const HomeRescue = ' out/home-script.js || { echo 'ホーム画面版の RESCUE_EVERY の置きかえか js_home.js が入っていません（js_rules.js の行の形を確かめて）' >&2; exit 1; }
if [ "$RUN_HOME" = 1 ]; then grep -q '^const RunUI = ' out/home-script.js || { echo 'js_run.js が 入っていません' >&2; exit 1; }; fi
if [ "$POME_HOME" = 1 ]; then grep -q '^const PomeUI = ' out/home-script.js || { echo 'js_pome.js が 入っていません' >&2; exit 1; }; fi
HASH="sha256-$(sha256b64 out/home-script.js)"
# キャッシュ名の版番号（sw.js の __VER__）は、ホーム画面版に入る中身から作る（LINE版だけの変更では変わらない。ランの ファイルは RUN_SRC の ハッシュで 入る。
# games/pome/ の 中身は Service Worker が さわらないので 入れない）
VER=$(cat out/home-script.js head.html body.html home_head.html $RUN_CSS $POME_CSS sw.js manifest.webmanifest | sha1sum | cut -c1-10)
{ sed -e "s|__SCRIPT_HASH__|$HASH|" -e "s|__RUN_CSP__|$RUN_CSP|" -e "s|__POME_CSP__|$POME_CSP|" home_head.html; cat head.html;
  if [ -n "$RUN_CSS" ]; then echo '<style>'; cat "$RUN_CSS"; echo '</style>'; fi
  if [ -n "$POME_CSS" ]; then echo '<style>'; cat "$POME_CSS"; echo '</style>'; fi
  echo '</head>'; echo '<body>'; cat body.html;
  printf '<script>'; cat out/home-script.js; echo '</script>'; echo '</body>'; echo '</html>'; } > ../index.html
grep -q "'$HASH'" ../index.html
if [ "$RUN_HOME" = 1 ]; then grep -q "script-src '$HASH' $HOME_ORIGIN$RUN_FILE;" ../index.html || { echo 'CSP に ランの ファイルが 入っていません' >&2; exit 1; }; fi
if [ "$POME_HOME" = 1 ]; then grep -q "worker-src 'self'; frame-src ${HOME_ORIGIN}games/pome/; base-uri" ../index.html || { echo 'CSP に ゲームの フォルダが 入っていません' >&2; exit 1; }
else ! grep -q 'frame-src' ../index.html || { echo 'POME_HOME=0 なのに frame-src が あります' >&2; exit 1; }; fi

sed -e "s/__VER__/$VER/" -e "s|__RUN__|$RUN_CORE|" sw.js > ../sw.js
cp manifest.webmanifest ../

# LINE版：ホーム画面版と同じJS（端末保存・写真は端末の中だけ）に js_line.js を足す。
# Service Worker・manifest・apple-touch-icon は使わない。CSP は LIFF SDK（static.line-scdn.net）も読みこめる
# プライバシーポリシーと利用規約（LINEの審査で URL を出す：…/privacy.html と …/terms.html。もとは legal/）。
# お問い合わせ先（Googleフォームの URL：https://forms.gle/… か https://docs.google.com/forms/d/e/…/viewform）は ここ1か所。
# 空のあいだは ページを出さず、アプリにもリンクを出さない（ためしでは CONTACT=… sh src/build.sh で入れられる）
CONTACT="${CONTACT-https://forms.gle/aywxktpPZettxFSS7}"
CONTACT="${CONTACT%%\?*}"   # ?usp=… などは はずす
if [ -n "$CONTACT" ] && ! printf '%s' "$CONTACT" | grep -Eq '^https://(forms\.gle/[A-Za-z0-9]+|docs\.google\.com/forms/d/e/[A-Za-z0-9_-]+/viewform)$'; then
  echo "CONTACT は Googleフォームの URL にしてください" >&2; exit 1
fi
if [ -n "$CONTACT" ]; then DOCS=true; else DOCS=false; fi
# うちのこラン（RUN_LINE=1。P6）：ゲームの ファイルは いちばん上に 1つ（out/line/run-<ハッシュ>.js）。ページは それを '/run-….js'（いちばん上からの パス）で
# integrity つきで 読むので、審査用 /review/・開発用 /dev/ の ページも 同じ ファイル。CSP の script-src には その URL だけ（パスまで。'self' に しない）。
# ランの 画面（js_run.js）・CSS（run/run.css）は ホーム画面版と 同じ もの。LINE版だけの こと（走りだし runStart・ゴールの 番号・下の すき間・下スワイプ）は
# js_line.js と line_head.html
rm -rf out/line; mkdir -p out/line
LINE_JS="$JS"; LINE_DEFS=''; LINE_CSS=''; LINE_RUN_CSP=''
if [ "$RUN_LINE" = 1 ]; then
  LINE_JS=$(echo "$JS" | sed 's/js_features\.js/js_features.js js_run.js/')
  LINE_DEFS="const RUN_SRC = '/$RUN_FILE', RUN_SRI = '$RUN_SRI';"
  LINE_CSS=run/run.css
  LINE_RUN_CSP=" $LINE_ORIGIN$RUN_FILE"
  cp run_bundle.js "out/line/$RUN_FILE"
fi
# ぼうけん（POME_LINE=1。2026-12-01）：ゲームは いちばん上に 1つ（out/line/games/pome/＝ルートの games/pome/ の 写し。41こ そろっているかを tools/pome/SHA256SUMS の
# 行の 数と くらべる＝Cloudflare は ない パスに アプリの HTML を 200 で かえすので、ぬけても 気づけない。診断 D-3）。ページは '/games/pome/'（いちばん上からの パス）を
# iframe で ひらくので、審査用 /review/・開発用 /dev/ の ページも 同じ もの。CSP の frame-src には その フォルダの URL だけ（'self' に しない）。
# 入口（js_pome.js）・CSS（pome.css）は ホーム画面版と 同じ もの。「ホーム画面に 追加」の カードは 出さない（POME_ADD=false。LIFF ブラウザは ホーム画面への 追加に
# 対応していない・外へ さそわない）。下の すき間・よこむきの セーフエリアは line_head.html。_headers は 下
LINE_POME_CSP=''; LINE_POME_CSS=''; LINE_POME_DEFS=''
if [ "$POME_LINE" = 1 ]; then
  LINE_POME_CSP=" ${LINE_ORIGIN}games/pome/"
  LINE_POME_CSS=pome.css
  LINE_POME_DEFS="const POME_DIR = '/games/pome/', POME_ADD = false;"
  if [ "$RUN_LINE" = 1 ]; then LINE_JS=$(echo "$LINE_JS" | sed 's/js_run\.js/js_run.js js_pome.js/')
  else LINE_JS=$(echo "$LINE_JS" | sed 's/js_features\.js/js_features.js js_pome.js/'); fi
  mkdir -p out/line/games; cp -R ../games/pome out/line/games/pome
  POME_N=$(find out/line/games/pome -type f | wc -l | tr -d ' '); POME_WANT=$(grep -c . ../tools/pome/SHA256SUMS)
  [ "$POME_N" = "$POME_WANT" ] || { echo "LINE版の games/pome/ の ファイルが $POME_N こ（$POME_WANT こ の はず）" >&2; exit 1; }
fi
# 3D の おへや（ROOM3D_LINE。2026-12-03 だんかい 1。docs/ROOM3D_DESIGN.md）：LINE版だけ（ホーム画面版・Claude版には 入れない＝2026-12-03 オーナー）。
#   0＝入れない（LINE版は 前と 1バイトも ちがわない）／dev＝開発用の ページ /dev/ だけ（本番用 /・審査用 /review/ は 入れない ときと 同じ）／1＝3つの ページ とも
# 入れる ページには、アプリの 側（js_room3d.js。js_features.js〈と js_run.js・js_pome.js〉の すぐあと＝js_onboard.js の さいごの boot より 前）・CSS（room3d.css）・
# ファイルの 名前と integrity（ROOM3D_SRC・ROOM3D_SRI）。3D の 絵の ファイル（room3d_bundle.js。tools/room3d/build_room3d.mjs が 作る）は いちばん上に 1つ
# （out/line/room3d-<ハッシュ>.js。ページは '/room3d-….js' を integrity つきで、3D に した ときだけ 読む）。CSP の script-src には その URL だけ（パスまで）。
# いまの 既定は 1（2026-12-05 オーナー決定・2026-12-10 から：LINE版の みんなに 出す＝3つの ページ とも。Cloudflare Pages は main を そのまま ビルドする＝3D の ファイルを かえて main に 入れると みんなに 出る）。
# その 前の 既定は dev（2026-12-04 から 2026-12-10 まで：開発用の ページ /dev/ だけ）。開発用の ページだけに 入れる 形は ROOM3D_LINE=dev、入れない 形は ROOM3D_LINE=0 sh src/build.sh
ROOM3D_LINE="${ROOM3D_LINE-1}"
case "$ROOM3D_LINE" in 0|dev|1) ;; *) echo 'ROOM3D_LINE は 0・dev・1 の どれかに' >&2; exit 1;; esac
R3D_FILE=''; R3D_SRI=''; R3D_AFTER='js_features'
if [ "$ROOM3D_LINE" != 0 ]; then
  [ -s room3d_bundle.js ] || { echo 'room3d_bundle.js が ありません（node tools/room3d/build_room3d.mjs）' >&2; exit 1; }
  R3D_FILE="room3d-$(sha256hex room3d_bundle.js | cut -c1-12).js"
  R3D_SRI="sha256-$(sha256b64 room3d_bundle.js)"
  cp room3d_bundle.js "out/line/$R3D_FILE"
  if [ "$POME_LINE" = 1 ]; then R3D_AFTER='js_pome'; elif [ "$RUN_LINE" = 1 ]; then R3D_AFTER='js_run'; fi
fi
# LINE版の ページを 1まい 作る：line_page <3D の おへやを 入れるか 0|1> <スクリプトの 出力> <ページの 出力>。スクリプトの ハッシュは LP_HASH に
line_page(){
  LP_JS="$LINE_JS"; LP_CSP="$LINE_RUN_CSP"
  if [ "$1" = 1 ]; then
    LP_JS=$(echo "$LINE_JS" | sed "s/$R3D_AFTER\\.js/$R3D_AFTER.js js_room3d.js/")
    LP_CSP="$LINE_RUN_CSP $LINE_ORIGIN$R3D_FILE"
  fi
  { echo; echo 'const HOME = true;'; echo "const LINE_DOCS = $DOCS;"; echo "const LINE_CONTACT = '$CONTACT';"; if [ -n "$LINE_DEFS" ]; then echo "$LINE_DEFS"; fi; if [ -n "$LINE_POME_DEFS" ]; then echo "$LINE_POME_DEFS"; fi
    if [ "$1" = 1 ]; then echo "const ROOM3D_SRC = '/$R3D_FILE', ROOM3D_SRI = '$R3D_SRI';"; fi; cat $LP_JS js_line.js; } > "$2"
  LP_HASH="sha256-$(sha256b64 "$2")"
  { sed -e "s|__SCRIPT_HASH__|$LP_HASH|" -e "s|__RUN_CSP__|$LP_CSP|" -e "s|__POME_CSP__|$LINE_POME_CSP|" line_head.html; cat head.html;
    if [ -n "$LINE_CSS" ]; then echo '<style>'; cat "$LINE_CSS"; echo '</style>'; fi
    if [ -n "$LINE_POME_CSS" ]; then echo '<style>'; cat "$LINE_POME_CSS"; echo '</style>'; fi
    if [ "$1" = 1 ]; then echo '<style>'; cat room3d.css; echo '</style>'; fi
    echo '</head>'; echo '<body>'; cat body.html;
    printf '<script>'; cat "$2"; echo '</script>'; echo '</body>'; echo '</html>'; } > "$3"
  grep -q "'$LP_HASH'" "$3"
}
if [ "$ROOM3D_LINE" = 1 ]; then line_page 1 out/line-script.js out/line/index.html; else line_page 0 out/line-script.js out/line/index.html; fi
LHASH="$LP_HASH"
if [ "$RUN_LINE" = 1 ]; then
  grep -q '^const RunUI = ' out/line-script.js || { echo 'LINE版に js_run.js が 入っていません' >&2; exit 1; }
  R3D_MAIN_CSP=''; if [ "$ROOM3D_LINE" = 1 ]; then R3D_MAIN_CSP=" $LINE_ORIGIN$R3D_FILE"; fi   # 3D を 3ページ とも 入れた ときは、ランの ファイルの すぐあとに 3D の ファイル
  grep -q "script-src '$LHASH' $LINE_ORIGIN$RUN_FILE$R3D_MAIN_CSP https://static.line-scdn.net;" out/line/index.html || { echo 'LINE版の CSP に ランの ファイルが 入っていません' >&2; exit 1; }
fi
if [ "$POME_LINE" = 1 ]; then
  grep -q '^const PomeUI = ' out/line-script.js || { echo 'LINE版に js_pome.js が 入っていません' >&2; exit 1; }
  grep -q "frame-src https://\*.line.me ${LINE_ORIGIN}games/pome/; base-uri" out/line/index.html || { echo 'LINE版の CSP に ゲームの フォルダが 入っていません' >&2; exit 1; }
else ! grep -q -e "${LINE_ORIGIN}games/pome/" -e '^const PomeUI = ' out/line/index.html || { echo 'POME_LINE=0 なのに LINE版に ぼうけんが あります' >&2; exit 1; }; fi
cp ../favicon-32.png ../favicon-64.png out/line/
# うちのこカード（トークに送る メッセージ）の 下の行に出す LINEミニアプリの アイコン（https://uchinoko-biyori.pages.dev/line-icon.png）
cp icons/line-icon-130.png out/line/line-icon.png
# 審査用・開発用の内部チャネルの画面（LINE Developers の エンドポイントURL：…/review/・…/dev/。本番用は いちばん上の …/）。
# 中身は同じで、js_line.js が ひらいた場所で LIFF ID をえらぶ。ポリシー・規約・favicon は いちばん上のものを使う
for d in review dev; do mkdir -p out/line/$d; cp out/line/index.html out/line/$d/index.html; done
# 3D の おへや：dev は 開発用の ページだけ 作りなおす（スクリプトは out/line-script-dev.js）。入れた ページに 入口と CSP が あるか・入れない ページに ないか
rm -f out/line-script-dev.js
if [ "$ROOM3D_LINE" = dev ]; then line_page 1 out/line-script-dev.js out/line/dev/index.html; fi
if [ "$ROOM3D_LINE" != 0 ]; then
  if [ "$ROOM3D_LINE" = dev ]; then R3D_PAGE=out/line/dev/index.html; else R3D_PAGE=out/line/index.html; fi
  grep -q '^const Room3D = ' "$R3D_PAGE" && grep -q "^const ROOM3D_SRC = '/$R3D_FILE', ROOM3D_SRI = '$R3D_SRI';\$" "$R3D_PAGE" || { echo 'LINE版に js_room3d.js が 入っていません' >&2; exit 1; }
  grep -q " $LINE_ORIGIN$R3D_FILE https://static.line-scdn.net;" "$R3D_PAGE" || { echo 'LINE版の CSP に 3D の ファイルが 入っていません' >&2; exit 1; }
fi
if [ "$ROOM3D_LINE" != 1 ]; then
  ! grep -q -e 'room3d-' -e '^const Room3D = ' out/line/index.html out/line/review/index.html || { echo '本番用・審査用の ページに 3D の おへやが 入っています' >&2; exit 1; }
fi
if [ "$ROOM3D_LINE" = 0 ]; then ! grep -q -e 'room3d-' -e '^const Room3D = ' out/line/dev/index.html || { echo 'ROOM3D_LINE=0 なのに 開発用の ページに 3D の おへやが あります' >&2; exit 1; }; fi
# Cloudflare Pages の HTTP ヘッダー（診断 2-2）。nosniff は Cloudflare も はじめから つける。リファラーは ページの meta と そろえて 送らない。
# ほかのサイトの枠（iframe）に 入れさせない（meta の CSP では 書けない）。2026-11-14 に 開発用だけで 入れて、iPhone の LINE で ひらけるのを
# オーナーが 確かめてから ぜんぶに 広げた（LINE は ミニアプリを 枠に 入れない）
cat > out/line/_headers <<'HEADERS'
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Content-Security-Policy: frame-ancestors 'none'
  X-Frame-Options: DENY
HEADERS
# うちのこランの ゲームの ファイルは 名前に 中身の ハッシュが あるので ずっと とっておいてよい（ひらく たびに たしかめの やりとりを しない。レビュー R6-2）
if [ "$RUN_LINE" = 1 ]; then printf '/%s\n  Cache-Control: public, max-age=31536000, immutable\n' "$RUN_FILE" >> out/line/_headers; fi
# 3D の おへやの 絵の ファイルも 同じ（名前に 中身の ハッシュ）
if [ "$ROOM3D_LINE" != 0 ]; then printf '/%s\n  Cache-Control: public, max-age=31536000, immutable\n' "$R3D_FILE" >> out/line/_headers; fi
# ぼうけんの ゲームの フォルダだけ、同じ オリジンの 枠（うちのこ日和の ページの iframe）に 入れて よい（上の /* の 2つを はずして 入れなおす。Cloudflare Pages の
# _headers は 上から 順に あてて「! 名前」で 前の 行の ヘッダーを はずせる＝はずしてから 同じ 名前を 入れなおす 書き方。2026-12-01 に 資料で 確かめた）。
# ファイルの 名前に ハッシュが ないので、ひらく たびに 新しいかを たしかめる（no-cache。出した すぐあとに 古い モジュールと まざらない。診断 P-6）
if [ "$POME_LINE" = 1 ]; then cat >> out/line/_headers <<'HEADERS'
/games/pome/*
  ! Content-Security-Policy
  ! X-Frame-Options
  Content-Security-Policy: frame-ancestors 'self'
  X-Frame-Options: SAMEORIGIN
  Cache-Control: no-cache
HEADERS
fi
if [ "$DOCS" = true ]; then
  for f in privacy terms; do sed "s|__CONTACT__|$CONTACT|g" legal/$f.html > out/line/$f.html; done
  if grep -q '__CONTACT__' out/line/privacy.html out/line/terms.html; then echo 'お問い合わせ先が入っていません' >&2; exit 1; fi
fi
echo "built ($VER)${RUN_FILE:+ $RUN_FILE}$( [ "$POME_HOME" = 1 ] && echo ' ＋ポメの 入口' )$( [ "$POME_LINE" = 1 ] && echo ' ＋LINE版にも ポメ' )$( [ "$POME_CLAUDE" = 1 ] && echo ' ＋Claude版にも ポメ' )$( [ "$RUN_CLAUDE" = 1 ] && echo ' ＋Claude版にも' )$( [ "$RUN_LINE" = 1 ] && echo ' ＋LINE版にも' )$( [ "$ROOM3D_LINE" != 0 ] && echo " ＋LINE版に 3D の おへや（$ROOM3D_LINE）$R3D_FILE" )"
