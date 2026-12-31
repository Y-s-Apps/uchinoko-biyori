#!/usr/bin/env python3
"""うちのこ日和：スマホ幅での動作確認。

リポジトリのルート（ビルド済みの index.html）をローカルで配信し、iPhone 相当の画面（390x844）で
主要な画面を順に開いて、スクリーンショットとページエラーを集めます。

  python3 tools/smoke.py            # サンプルの子（ポメラニアン、Lv20前後）で確認
  python3 tools/smoke.py --fresh    # はじめて開いたとき（オンボーディング）を確認
  python3 tools/smoke.py --out DIR  # スクリーンショットの保存先（既定：smoke-out/）
  python3 tools/smoke.py --line     # LINE版（src/out/line/）を確認。LIFF SDK は読みこめない前提（ゲストで動くか）
  python3 tools/smoke.py --line --android-inset 48
                                    # Android版LINEの edge-to-edge（下のナビゲーションバー48px）をまねる。うちのこラン（P6）も ゲストで とおし、
                                    # コースの 一覧の はしで 引っぱっても ブラウザの 動きを とめているか（LINE の 最小化）も 見る
  python3 tools/smoke.py --dark     # ダークモードで（--line・--fresh と いっしょにも使える）
  python3 tools/smoke.py --claude   # Claude版（src/out/claude/＝アーティファクトに 出す 形）：クラウドの セーブの まねで、はじめての画面の
                                    # とちゅうに クラウドの子が 届いたとき（診断 3-7）と、うちのこラン（P5：レースの こうえん・アジリティの バランス →
                                    # ほうび・ベストが クラウドの セーブに 入る・ひらきなおしても・はじめての 端末でも のこる）、引っこし（Claude の ダウンロード・
                                    # ファイルで 受け取ると クラウドにも 入る。2026-12-03）
  python3 tools/smoke.py --size 375x667   # ちがう 大きさの 画面で（既定は 390x844。パズルの 画面が スクロールなしで 入るかも 見る）

見た目の確かめ（どの画面でも）：文字と地の色の差（ふつうの文字 4.5・大きい文字 3 より小さい）、11px より小さい文字、
シートの「とじる」の さわれる所（44px より小さい）を数える（診断 4-1・4-2・4-4）。ホーム画面版では、Service Worker が
自分のキャッシュだけを見るか（組織の ほかのアプリが 同じ URL を とっていても、オフラインで うちのこ日和が ひらく。診断 2-4）、
右上の ボタンの名前が むかえた日だけ 出るか（診断 4-5）も見る。引っこし・バックアップ（2026-12-03 から ファイルだけ）は
`move_checks`：「ファイルで保存」（ダウンロード・共有の メニューの まね・LINEの 中で 保存できない とき）と ファイルで 受け取る、
ほぞんできなかった ポップアップ。

うちのこの 見た目の 見はり（`look_gates`。2026-12-04。どの 画面の ためしでも さいごに）：すでに いる 子の 見た目を ことわりなく かえない ため、
出て いる 版（origin/main）と くらべる。**2D**＝`node tools/looks_same.mjs`（みための 組み合わせ ぜんぶ・41種 × きせかえ・tools/room3d/looks.json の
オーナーの 子の みため。絵を かく ファイルが 同じなら すぐ おわる）が ちがえば ページエラー。**3D**＝`src/room3d/` が 出て いる 版と ちがうのに
`python3 tools/room3d/same.py --ref origin/main --breeds --looks` の くらべた しるし（その 中身・その 版・その みための 表 looks.json）が なければ ページエラー、
`src/room3d_bundle.js` が `src/room3d/` と ちがっても ページエラー。
  python3 tools/smoke.py --look-changed   # 2D の 見た目を かえる つもりの とき だけ（前と 後の 絵を オーナーに 見せて OK を もらって から）。ちがいは 出すが エラーに 数えない

必要なもの：pip install playwright（Chromium はインストール済みのものを使います）
ページエラーか CSP の違反が1件でもあれば終了コード1で終わります。
"""
import argparse, asyncio, functools, http.server, json, os, socketserver, threading, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOME_ORIGIN = 'https://y-s-apps.github.io/uchinoko-biyori/'
LINE_ORIGIN = 'https://uchinoko-biyori.pages.dev/'   # LINE版の CSP の ランの ファイルの URL（P6）
# ブラウザを うしろで 動かす ときも 3D（WebGL 2）が 動く ように（うちのこラン。SwiftShader）
CHROMIUM_ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']


class Handler(http.server.SimpleHTTPRequestHandler):
    """ルートの ファイルを 出す。index.html（LINE版は 審査用 /review/・開発用 /dev/ も）だけ、CSP に 書いた うちのこランの ファイルの URL
    （ホーム画面版・LINE版の 公開 URL・パスまで）と ポメと風の帰り道の フォルダ（frame-src）の はじめの 部分を この 手元の URL に かえる
    （ファイルの 名前と integrity は そのまま。CSP の 形も 同じ）"""
    def log_message(self, *a):
        pass

    def do_GET(self):
        path = self.path.split('?')[0]
        sub = next((d for d in ('', 'review/', 'dev/') if path in ('/' + d, '/' + d + 'index.html')), None)
        idx = os.path.join(self.directory, sub or '', 'index.html') if sub is not None else ''
        if idx and os.path.isfile(idx):
            here = ('http://%s/run-' % self.headers.get('Host', '')).encode()
            games = ('http://%s/games/' % self.headers.get('Host', '')).encode()   # ポメと風の帰り道の iframe（CSP の frame-src。2026-12-01）
            body = open(idx, 'rb').read().replace((HOME_ORIGIN + 'run-').encode(), here).replace((LINE_ORIGIN + 'run-').encode(), here)
            body = body.replace((HOME_ORIGIN + 'games/').encode(), games).replace((LINE_ORIGIN + 'games/').encode(), games)   # LINE版の frame-src も（2026-12-01）
            body = body.replace((LINE_ORIGIN + 'room3d-').encode(), ('http://%s/room3d-' % self.headers.get('Host', '')).encode())   # 3D の おへやの ファイル（LINE版の CSP。2026-12-03）
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        return super().do_GET()


def serve(root=ROOT):
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Handler, directory=root))
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, httpd.server_address[1]


async def poll(page, js, timeout=60000, step=100):
    """page.wait_for_function は CSP（unsafe-eval なし）に とめられるので、evaluate で くりかえし 見る"""
    for _ in range(max(1, timeout // step)):
        if await page.evaluate(js):
            return True
        await page.wait_for_timeout(step)
    return False


# 文字と地の色の差：テキストの まわりの 背景色を 親へ たどって 重ね（opacity も）、WCAG の比を出す。背景が 画像・グラデーションの所（おへや）は 見ない
LOOKS_JS = r'''(() => {
  const parse = s => {
    let m = s.match(/rgba?\(([^)]+)\)/);
    if (m){ const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
    m = s.match(/color\(srgb ([^)]+)\)/);
    if (m){ const p = m[1].split(/[ \/]+/).filter(Boolean).map(Number); return [p[0] * 255, p[1] * 255, p[2] * 255, p.length > 3 ? p[3] : 1]; }
    return null;
  };
  const over = (c, b) => { const a = c[3]; return [c[0] * a + b[0] * (1 - a), c[1] * a + b[1] * (1 - a), c[2] * a + b[2] * (1 - a), 1]; };
  const blend = (o, c, b) => [c[0] * o + b[0] * (1 - o), c[1] * o + b[1] * (1 - o), c[2] * o + b[2] * (1 - o), 1];
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const out = [], seen = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())){
    if (!n.textContent.trim()) continue;
    const el = n.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    /* ロゴ（.brand）は 決まりの外（WCAG も ロゴの文字は のぞく）。えらべない ボタン・おへやの絵の上も 見ない */
    if (el.closest('[hidden],svg,script,style,textarea,.stage,.miniroom,.brand,[disabled],.act[aria-disabled="true"]')) continue;
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight || cs.visibility === 'hidden' || cs.display === 'none') continue;
    let top = el; for (let a = el; a; a = a.parentElement) if (Number(getComputedStyle(a).opacity) < 1) top = a;
    const path = [];
    let e = el, base = null, bad = false, passed = top === el;
    while (e){
      if (e === top) passed = true;
      const s = getComputedStyle(e);
      path.unshift(e);
      if (s.backgroundImage !== 'none'){ bad = true; break; }
      const bg = parse(s.backgroundColor);
      if (bg && bg[3] >= .999 && passed && e !== top){ base = bg; break; }
      e = e.parentElement;
    }
    if (bad) continue;
    base = base || [255, 255, 255, 1];
    let back = base;
    const rec = i => {
      const E = path[i], s = getComputedStyle(E), o = Number(s.opacity);
      const b1 = i === 0 ? base : over(parse(s.backgroundColor) || [0, 0, 0, 0], back);
      const save = back; back = b1;
      const [t, b] = i === path.length - 1 ? [over(parse(s.color), b1), b1] : rec(i + 1);
      back = save;
      return [blend(o, t, back), blend(o, b, back)];
    };
    const [tc, bc] = rec(0);
    const size = parseFloat(cs.fontSize), w = Number(cs.fontWeight);
    const need = size >= 24 || (size >= 18.66 && w >= 700) ? 3 : 4.5;
    const cr = Math.round(ratio(tc, bc) * 100) / 100;
    if (cr < need) out.push(`色の差 ${cr}（${need}より小さい）${size}px「${n.textContent.trim().slice(0, 16)}」`);
    if (size < 11) out.push(`${size}px の文字「${n.textContent.trim().slice(0, 16)}」`);
  }
  /* シートの「とじる」など：まわりを さわっても ボタンに とどく はば（見た目より 広くてよい） */
  for (const b of document.querySelectorAll('.closebtn')){
    const r = b.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const hit = (x, y) => { const e = document.elementFromPoint(x, y); return !!e && (e === b || b.contains(e)); };
    if (!hit(cx, cy)) continue;   /* ポップアップの 下に かくれている ボタン（パズルの 画面の 上に「あそびかた」など）は 見ない */
    if (!(hit(cx - 21.5, cy) && hit(cx + 21.5, cy) && hit(cx, cy - 21.5) && hit(cx, cy + 21.5)))
      out.push(`「${b.getAttribute('aria-label') || b.textContent.trim()}」の さわれる所が 44px より小さい`);
  }
  return [...new Set(out)];
})()'''


# ほかのアプリの キャッシュを 先に 作り、同じ URL（index.html）に ちがうページを 入れる（caches.match は 作った順に さがす）
SW_OTHER_JS = r'''async () => {
  const names = await caches.keys(), mine = names.find(n => n.startsWith('uchinoko-'));
  if (!mine) return null;
  const c = await caches.open(mine), kept = [];
  for (const r of await c.keys()) kept.push([r, await c.match(r)]);
  await caches.delete(mine);
  const o = await caches.open('other-app-v1');
  await o.put(new URL('index.html', location.href).href, new Response('<!doctype html><p id=otherApp>other app</p>', { headers:{ 'content-type':'text/html' } }));
  const c2 = await caches.open(mine);
  for (const [r, res] of kept) await c2.put(r, res);
  return mine;
}'''


def sample_state():
    t = int(time.time() * 1000)
    return {
        "v": 1,
        "pet": {"name": "テスト", "species": "dog", "breedId": "pomeranian", "colorName": "クリーム",
                "look": {"species": "dog", "breedId": "pomeranian"}, "photo": None,
                "wear": {"head": None, "face": None, "neck": "scarf_tri"}},
        "stats": {"full": 60, "mood": 80, "love": 1500},
        "counts": {"meals": 10, "treats": 5, "pets": 20, "plays": 4},
        "recentTreats": [], "last": t - 4 * 3600e3, "created": t - 10 * 864e5, "updated": t,
    }


def look_gates(args, errors):
    """うちのこの 見た目が、出て いる 版（origin/main）から ことわりなく かわって いないか（2026-12-04）。
    種類の 見本だけを くらべて「かわって いない」と 言って しまった（写真から 作った 子＝だいずの 3D と 2D が かわって いた）ので、
    だれが 作業しても かならず 通る ここで 見る。2D：tools/looks_same.mjs（ちがえば エラー。--look-changed なら 出すだけ）。
    3D：src/room3d/ が ちがうなら tools/room3d/same.py の くらべた しるし（同じ 中身・同じ 版・同じ みための 表 looks.json）が いる。まとめた ファイルが 古くても エラー"""
    import subprocess, sys
    git = lambda *a: subprocess.run(['git', '-C', ROOT, *a], capture_output=True, text=True)
    r = git('rev-parse', '--verify', 'origin/main^{commit}')
    ref, sha = 'origin/main', (r.stdout.strip() if r.returncode == 0 else '')
    if not sha:   # 出て いる 版が 読めない ときは とばさない（くらべずに 通さない。HEAD と くらべると、コミットした ぶんの ちがいを 見のがす）
        errors.append('うちのこの 見た目の 見はり：出て いる 版（origin/main）が 読めないので くらべられません（git fetch origin main を して から もう いちど）')
        return
    # 2D
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'looks_same.mjs'), '--ref', sha], capture_output=True, text=True)
    out = (r.stdout + r.stderr).strip().splitlines()
    print(f'うちのこの 2D の 絵（{ref} と）：', out[-1] if out else '(なにも 出ない)')
    if r.returncode:
        for l in out[:12]: print('  ' + l)
        if getattr(args, 'look_changed', False): print('  （--look-changed：見た目を かえる つもり＝前と 後の 絵を オーナーに 見せて OK を もらった もの だけ）')
        else: errors.append(f'うちのこの 2D の 絵が 出て いる 版（{ref}）と ちがいます（node tools/looks_same.mjs --ref {ref} で 見る）。'
                            '見た目を かえる つもりなら、前と 後の 絵を オーナーに 見せて OK を もらって から --look-changed')
    # 3D
    if not os.path.isdir(os.path.join(ROOT, 'src', 'room3d')): return
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'room3d', 'build_room3d.mjs'), '--check'], capture_output=True, text=True)
    if r.returncode: errors.append('3D の おへやの まとめた ファイル（src/room3d_bundle.js）が src/room3d/ と ちがいます：node tools/room3d/build_room3d.mjs → ' + (r.stdout + r.stderr).strip()[-200:])
    changed = git('diff', '--quiet', sha, '--', 'src/room3d').returncode != 0 or bool(git('ls-files', '--others', '--exclude-standard', '--', 'src/room3d').stdout.strip())
    if not changed:
        print(f'うちのこの 3D の 絵（{ref} と）：src/room3d/ は 1バイトも ちがわない'); return
    sys.path.insert(0, os.path.join(ROOT, 'tools', 'room3d'))
    import same
    try: st = json.load(open(same.STAMP, encoding='utf-8'))
    except (OSError, ValueError): st = {}
    if st.get('hash') == same.src_hash() and st.get('ref') == sha and st.get('looks') == same.looks_hash():   # 同じ 中身・同じ 版・同じ みための 表（looks.json）で くらべた しるし
        print(f'うちのこの 3D の 絵（{ref} と）：くらべて ある（{st.get("pictures")}まい・同じ {st.get("same")}' + (f'・かえる つもり {st.get("meant")}＝前と 後の 絵を オーナーに 見せて OK を もらった もの だけ' if st.get('meant') else '') + '）')
    else:
        errors.append(f'3D の うちのこの ファイル（src/room3d/）が 出て いる 版（{ref}）と ちがうのに、いまの 中身・いまの みための 表（tools/room3d/looks.json）で 絵を くらべて いません：'
                      f'python3 tools/room3d/same.py --ref {ref} --breeds --looks を 通して から（15分ほど。見本の 子・41種・見本に ない みため＝オーナーの 子も）')


async def main(args):
    from playwright.async_api import async_playwright
    os.makedirs(args.out, exist_ok=True)
    httpd, port = serve(os.path.join(ROOT, 'src', 'out', 'line') if args.line else ROOT)
    errors, shots = [], []
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=CHROMIUM_ARGS)
        vw, vh = (int(x) for x in args.size.lower().split('x'))
        ctx = await browser.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=2,
                                        is_mobile=True, has_touch=True, timezone_id='Asia/Tokyo', locale='ja-JP',
                                        color_scheme='dark' if args.dark else 'light')
        await ctx.add_init_script(NO_TITLE_JS)   # タイトル画面は title_checks（べつの コンテキスト）で 見る
        page = await ctx.new_page()
        page.on('pageerror', lambda e: errors.append(str(e)))
        # CSP にとめられたもの（ホーム画面版の Content-Security-Policy）もエラーとして数える
        page.on('console', lambda m: errors.append('CSP: ' + m.text)
                if m.type == 'error' and 'Content Security Policy' in m.text else None)
        if args.line:
            # LIFF SDK は外へ読みにいかず、読みこめなかったときと同じにする（ゲストで遊べることを確かめる）
            await page.route('https://static.line-scdn.net/**', lambda r: r.abort())
        if args.android_inset:
            # Android版LINEが入れる変数をまねる（どの要素に置かれても効くかを見るため body にも置く）
            await page.add_init_script(
                "document.addEventListener('DOMContentLoaded',()=>{for(const e of [document.documentElement,document.body])"
                "e.style.setProperty('--android-safe-area-inset-bottom','%dpx')})" % args.android_inset)
        if not args.fresh:
            await page.add_init_script(
                "if(!sessionStorage.getItem('smoke')){localStorage.setItem('uchinoko-biyori:v1', %s);sessionStorage.setItem('smoke','1')}"
                % json.dumps(json.dumps(sample_state())))

        async def snap(name):
            path = os.path.join(args.out, f'{len(shots) + 1:02d}_{name}.png')
            await page.screenshot(path=path)
            shots.append(path)
            for x in await page.evaluate(LOOKS_JS):
                errors.append(f'見た目（{name}）：{x}')

        clicked = []

        async def close_popups():
            for _ in range(6):
                await page.wait_for_timeout(600)
                btn = await page.query_selector('.levelup .btn.primary')
                if not btn:
                    return
                # 多頭飼い（2026-12-14）：2ひきめを むかえられる ポップアップは「いまは いい」（むかえると はじめての 画面に なる。むかえる ほうは kid_checks）
                if await page.query_selector('.levelup [data-close="kid"]'):
                    btn = await page.query_selector('.levelup [data-close]:not([data-close="kid"])')
                await snap('popup')
                clicked.append((await btn.text_content() or '').strip())
                await btn.click()

        async def close_sheet():
            await page.click('#sheet [data-close]')
            await page.wait_for_timeout(350)

        await page.goto(f'http://127.0.0.1:{port}/')
        await page.wait_for_timeout(1500)
        # アプリじしんの よるの ひとことを とめる（21時すぎに ためすと、ひらいた 3.5秒 あとに 自分で 出て、下の ためしの ひとこと・
        # バッジの しるしと かさなる。診断 C6-3）。下の ためしは Nudge.shown を 空に してから よぶ
        await page.evaluate("() => { if (typeof Nudge !== 'undefined'){ clearTimeout(Nudge.t); Nudge.shown = dayKey(); } }")
        if args.fresh:
            await snap('welcome')
            await page.click('#obManual'); await page.wait_for_timeout(300)
            await page.click('[data-g="shiba"]'); await page.fill('#edName', 'テスト')
            await snap('edit')
            if await page.query_selector('#edEar, #edTail'):   # 耳・しっぽの えらび方は「名前・みためを変える」だけ（2026-12-04）
                errors.append('はじめての 画面に 耳・しっぽの えらび方が 出て います（「名前・みためを変える」だけの はず）')
            await page.click('#edGo'); await page.wait_for_timeout(1200)
        await close_popups()
        await snap('room')
        await weather_popup_checks(page, errors)
        # 右上の ボタンの名前は むかえた日だけ（--fresh は きょう むかえた子、ふつうは 10日まえの子。診断 4-5）
        names = await page.evaluate("[...document.querySelectorAll('.top .iconname')].map(e => getComputedStyle(e).display !== 'none' ? e.textContent : '').join('/')")
        want = 'おねがい/アルバム/メニュー' if args.fresh else '//'
        print('右上の ボタンの名前：', names.strip('/') or '(なし)')
        if names != want:
            errors.append(f'右上の ボタンの名前が ちがいます：{names!r}（{want!r} のはず）')
        if not args.fresh:
            # よるの ひとこと（通知：画面の中の お知らせ）：21時を すぎて おねがいが のこっていたら、うちのこが ふきだしで 1日1回
            # うちのこが おへやの 右はし（ベッド）に いても、ふきだしは おへやの 中に おさまる
            # 季節の イベントの お知らせで「つけてみる」を おした あとは、きせかえの「にあう？」（まんなかへ あるいて くるりん）が おわるのを まつ
            # （まえは とちゅうで ふきだしが「にあう？」に かわって まちがえた。イベントの 期間に ひらいた 日だけ）
            if any('つけてみる' in t for t in clicked):
                await poll(page, "() => document.querySelector('#bubble').textContent === 'にあう？'", timeout=8000)
                await poll(page, "() => !document.querySelector('#bubble').classList.contains('show')", timeout=4000)
            await page.evaluate("() => { clearTimeout(idleT); Pet.el.style.transition = 'none'; Pet.x = BED.x; Pet.y = BED.y; Pet.apply(); }")
            await page.wait_for_timeout(300)
            await page.evaluate("() => { window.__hour = Clock.hour; Clock.hour = () => 21; localStorage.removeItem('uchinoko-biyori:nudge-day'); Nudge.shown = ''; Nudge.check(); }")
            await page.wait_for_timeout(900)
            first = await page.evaluate('''() => { const b = document.querySelector('#bubble').getBoundingClientRect(), s = document.querySelector('#stage').getBoundingClientRect();
                return { say: document.querySelector('#bubble').textContent, show: document.querySelector('#bubble').classList.contains('show'), badge: document.querySelector('#reqBadge').classList.contains('nudge'),
                  day: localStorage.getItem('uchinoko-biyori:nudge-day') === dayKey(), n: reqLeft(), inside: b.left >= s.left && b.right <= s.right }; }''')
            await snap('nudge')
            await page.wait_for_timeout(3200)
            second = await page.evaluate("() => document.querySelector('#bubble').textContent")
            await page.evaluate("() => { Nudge.check(); window.__again = document.querySelector('#bubble').textContent; }")
            again = await page.evaluate("() => { Clock.hour = window.__hour; if (!Clock.hour) delete Clock.hour; return window.__again; }")
            print('よるの ひとこと：', first['say'], '→', second)
            if not (first['say'] == 'もうすぐ きょうが おわるよ' and first['show'] and first['badge'] and first['day'] and first['inside'] and second == f"おねがい、あと{first['n']}つ！" and again == second):
                errors.append(f'よるの ひとこと が ちがいます：{first} {second!r} {again!r}')
        await gesture_checks(page, snap, errors)
        await pose_checks(page, snap, errors)
        await stage3_checks(page, snap, errors)
        await stage4_checks(page, snap, errors)
        await ball_checks(page, errors, '2D')
        await view_checks(page, snap, errors)
        await room_checks(page, snap, errors)
        await kid_checks(page, snap, errors, close_popups)   # 多頭飼い：タップした 子の おせわに なる・えらぶ 丸は 出さない（2026-12-14）
        await oki_checks(page, snap, errors)   # おきもの 8こ（多頭飼い だんかい 4。2026-12-14）
        if args.line:
            info = await page.evaluate('''() => ({
                sw: !!(navigator.serviceWorker && navigator.serviceWorker.controller),
                manifest: !!document.querySelector('link[rel=manifest]'),
                line: document.documentElement.dataset.line || null,
                dockGap: Math.round(document.scrollingElement.scrollHeight - document.querySelector('.dock').getBoundingClientRect().bottom - scrollY),
            })''')
            print('line:', info)
            if info['manifest'] or info['sw']:
                errors.append('LINE版に manifest か Service Worker が入っています')
            # LIFF SDK はとめてあるので、LIFF ID があれば failed（ゲスト）、なければ off になるはず（SDK の読みこみは js_line.js から）
            if info['line'] not in ('off', 'failed'):
                errors.append('LINE版の LIFF の状態が想定外です: %s' % info['line'])
            if args.android_inset and info['dockGap'] < args.android_inset:
                errors.append('下の5つのボタンがナビゲーションバーと重なります（すき間 %dpx）' % info['dockGap'])
        steps = [
            ('requests', '#reqBtn', []),
            ('tricks', '#actTrick', []),
            ('treats', '#actTreat', []),
            ('dress', '#actDress', []),
            ('room_tab', '#actDress', ['[data-slot="room"]']),
            ('album_diary', '#albumBtn', ['[data-at="diary"]']),
            ('album_souvenir', '#albumBtn', ['[data-at="souv"]']),
            ('album_stamp', '#albumBtn', ['[data-at="stamp"]']),
            ('profile', '#menuBtn', []),
            ('play_pick', '#actPlay', []),
        ]
        for name, opener, clicks in steps:
            await page.click(opener); await page.wait_for_timeout(450)
            for c in clicks:
                await page.click(c); await page.wait_for_timeout(300)
            await snap(name)
            if name == 'treats':
                # ダークの ブルーベリー（P5-4。2026-12-02）：head.html が おやつの 絵（treatIcon）の 色の 属性で えらんで、ダークの ときだけ 明るく する。
                # treatIcon の ブルーベリーの 色を かえると その 決まりが だまって 効かなく なるので ここで 見る（ライトは もとの 色の まま。猫の 子には ない）
                bb = await page.evaluate("""() => { const g = document.querySelector('#sheet [data-t="blueberry"] svg > g'); return g ? [getComputedStyle(g).fill, getComputedStyle(g).stroke] : null; }""")
                want = ['rgb(108, 130, 216)', 'rgb(143, 162, 234)'] if args.dark else ['rgb(90, 111, 194)', 'rgb(51, 66, 126)']
                if bb is not None and bb != want:
                    errors.append('ブルーベリーの 色が %s（%s の はず。head.html の ダークの 決まりと treatIcon の 色）' % (bb, want))
                print('blueberry:', bb)
            if args.line and name == 'profile':
                st = await page.evaluate("(document.querySelector('#sheet .line-status') || {}).textContent || ''")
                print('line status:', st or '(なし)')
            if args.android_inset and name == 'treats':
                # シートの中身の下に、ナビゲーションバーの分のすき間があるか
                pad = await page.evaluate("parseFloat(getComputedStyle(document.querySelector('#sheet')).paddingBottom)")
                print('sheet padding-bottom:', pad)
                if pad < 22 + args.android_inset:
                    errors.append('シートの下のすき間が足りません（%spx）' % pad)
            await close_sheet()
        await move_checks(page, snap, errors, args)   # 引っこし・バックアップ（2026-12-03：ファイルだけ）
        # パズル（2026-11-15。2026-11-16 から ページごと うつる 画面）：盤も おわりの 知らせも スクロールなしで 画面に 入るか。
        # タップで 1手（えらぶ → となり）、のこりは いちばん多く けせる手で さいごまで。おわりの 知らせと ほうび
        await page.click('#actPlay'); await page.wait_for_timeout(450)
        await page.click('[data-play="puzzle"]'); await page.wait_for_timeout(600)
        await snap('puzzle')
        fit_js = '''() => { const pg = document.querySelector('#pzPage'), r = s => { const e = pg.querySelector(s); return e && !e.hidden ? e.getBoundingClientRect() : null; };
            const b = r('#pzBoard'), t = r('.pz-t'), c = r('.pz-card'), h = r('.pz-hero'), pad = parseFloat(getComputedStyle(pg).paddingBottom);
            return { vh: innerHeight, vw: innerWidth, board: [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)], tile: Math.round(t.width * 10) / 10, hero: Math.round(h.height),
                     card: c ? [Math.round(c.top), Math.round(c.bottom)] : null, scroll: [pg.scrollHeight, pg.clientHeight, document.scrollingElement.scrollTop], tight: pg.classList.contains('tight'), pad: pad,
                     sheet: document.querySelector('#sheetWrap').classList.contains('open') }; }'''
        fit = await page.evaluate(fit_js)
        print('パズルの 画面：', fit)
        if not (not fit['sheet'] and not fit['tight'] and fit['scroll'][0] <= fit['scroll'][1] and fit['board'][0] >= 0 and fit['board'][2] <= fit['vw']
                and fit['board'][3] <= fit['vh'] - args.android_inset and fit['tile'] >= 44 and fit['hero'] >= 90):
            errors.append(f'パズルの 画面が 入りきっていません：{fit}')
        tap = await page.evaluate('''() => { for (let c = 0; c < 2 * PUZZLE.w * PUZZLE.w; c++){ const p = Puzzle.pair(c); if (p && Puzzle.lines(Puzzle.swapped(PuzzleUI.g.b, p[0], p[1])).length) return p; } return null; }''')
        love0 = await page.evaluate('S.stats.love')
        await page.click(f'.pz-t[data-i="{tap[0]}"]'); await page.wait_for_timeout(200)
        await snap('puzzle_select')
        await page.click(f'.pz-t[data-i="{tap[1]}"]'); await page.wait_for_timeout(1600)
        # とちゅうで ×：1回 たしかめる（つづける）
        await page.click('#pzQuit'); await page.wait_for_timeout(400)
        await snap('puzzle_quit')
        asked = await page.evaluate("document.querySelector('#pzEnd').textContent")
        await page.click('#pzPage [data-pz="stay"]'); await page.wait_for_timeout(300)
        # 「？」：あそびかた
        await page.click('#pzHelp'); await page.wait_for_timeout(500)
        await snap('puzzle_help')
        helped = await page.evaluate("(document.querySelector('.levelup') || {}).textContent || ''")
        await page.click('.levelup [data-close]'); await page.wait_for_timeout(400)
        if 'とちゅうで やめる？' not in asked or 'あそびかた' not in helped:
            errors.append(f'パズルの「×」の たしかめ か「？」が 出ません：{asked!r} {helped[:20]!r}')
        played = await page.evaluate('''async () => {
            const U = PuzzleUI, used = U.moves.length;
            for (let guard = 0; guard < 40 && !U.g.end; guard++){
              let best = -1, bn = 0;
              for (let c = 0; c < 2 * PUZZLE.w * PUZZLE.w; c++){ const p = Puzzle.pair(c); if (!p) continue; const n = Puzzle.lines(Puzzle.swapped(U.g.b, p[0], p[1])).length; if (n > bn){ bn = n; best = c; } }
              const p = Puzzle.pair(best); await U.tryMove(p[0], p[1]);
            }
            for (let i = 0; i < 60 && !document.querySelector('#pzEnd .btnrow'); i++) await new Promise(r => setTimeout(r, 100));
            return { tapped: used, end: U.g.end, clear: U.g.clear, score: U.g.score, text: document.querySelector('#pzEnd').textContent, best: S.puzzle.best, n: S.puzzle.n, games: S.puzzle.games, left: document.querySelectorAll('.pz-t').length,
                     shown: [+document.querySelector('#pzGot').textContent, +document.querySelector('#pzLeft').textContent, +document.querySelector('#pzScore').textContent], g: [Math.min(U.g.got, PUZZLE.goal), U.g.left, U.g.score] };
        }''')
        await page.wait_for_timeout(1500)
        await close_popups()
        await snap('puzzle_end')
        love1 = await page.evaluate('S.stats.love')
        fit = await page.evaluate(fit_js)
        print('パズル：', played, f'なかよし +{round(love1 - love0, 1)}', fit['card'])
        if not (played['tapped'] == 1 and played['end'] and played['games'] == 1 and played['left'] == 36 and played['best'] == played['score']
                and (played['n'] == 1) == played['clear'] and played['text'].strip().startswith('クリア！') == played['clear'] and played['shown'] == played['g']):
            errors.append(f'パズルの おわりが ちがいます：{played}')
        if not (fit['card'] and fit['card'][0] >= fit['board'][1] and fit['card'][1] <= fit['board'][3] and fit['scroll'][0] <= fit['scroll'][1]):
            errors.append(f'パズルの おわりの 知らせが 盤の 中に 入っていません：{fit}')
        await page.click('#pzPage [data-pz="close"]'); await page.wait_for_timeout(600)
        if await page.evaluate("!!document.querySelector('#pzPage') || document.documentElement.classList.contains('pz-open') || !!document.querySelector('#app').inert"):
            errors.append('パズルの 画面が とじません')
        await run_checks(page, ctx, snap, errors, args, port)   # うちのこラン（LINE版は P6 から。ここは ゲスト＝端末の ルール）
        await pome_checks(page, snap, errors, args)   # ポメと風の帰り道（ホーム画面版・LINE版。2026-12-01）
        if args.line:
            await line_run_edges(page, ctx, snap, errors, args)
        await page.click('#actFeed'); await page.wait_for_timeout(7500)   # だんかい 3 で お皿の 前の おねだり 1.2秒 ぶん ながく
        await close_popups()
        await snap('after_meal')
        # なでる（指の まね）：うちのこを 下に こすると なでた ことに なり、タップは へんじ。さわった ところで ブラウザの 動きを
        # とめている（LINE の 中で ページごと 引っぱられない ように。P5-1）
        cdp = await ctx.new_cdp_session(page)
        px, py = await page.evaluate('''() => { clearTimeout(idleT);
            window.__pt = { ev: 0, still: 0, stroke: 0, tap: 0, y0: scrollY };
            for (const t of ['touchstart', 'touchmove']) document.addEventListener(t, e => { __pt.ev++; if (e.defaultPrevented) __pt.still++; });
            const s = window.onStroke, t = window.onTap;
            window.onStroke = e => { __pt.stroke++; return s(e); };
            window.onTap = () => { __pt.tap++; return t(); };
            const r = Pet.el.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height * .3)]; }''')
        async def finger(kind, x, y):
            await cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [] if kind == 'touchEnd' else [{'x': x, 'y': y}]})
        await finger('touchStart', px, py)
        for i in range(1, 9):
            await finger('touchMove', px, py + i * 12); await page.wait_for_timeout(16)
        # なでている あいだ 目と 頭が 指の ほうへ（Pet.lean。2026-11-26 だんかい 1）
        leaned = await page.evaluate("() => [Pet.el.querySelector('.pv-eye').style.transform, Pet.el.querySelector('.pv-head-g').style.transform]")
        await finger('touchEnd', 0, 0); await page.wait_for_timeout(200)
        await finger('touchStart', px, py); await finger('touchEnd', 0, 0); await page.wait_for_timeout(300)
        pt = await page.evaluate('Object.assign(__pt, { y1: scrollY })')
        print('なでる（指）：', pt, '目と 頭：', leaned)
        if not (pt['stroke'] >= 1 and pt['tap'] == 1 and pt['ev'] >= 10 and pt['still'] == pt['ev'] and pt['y1'] == pt['y0']):
            errors.append(f'なでる（指）が ちがいます：{pt}')
        if not (leaned[0].startswith('translateX(') and leaned[1].startswith('translate(')):
            errors.append(f'なでている あいだ 目と 頭が 指の ほうへ むきません：{leaned}')
        await page.wait_for_timeout(700)
        back = await page.evaluate("() => [...Pet.el.querySelectorAll('.pv-eye,.pv-head-g,.pv-neck-g')].map(n => n.style.transform).join('')")
        if back:
            errors.append(f'なでおわっても 目と 頭が もどりません：{back}')
        await shape_checks(page, snap, errors)   # 「名前・みためを変える」の 耳・しっぽの えらび方（2026-12-04）
        if not args.line and not args.fresh:
            # 組織の ほかのアプリの キャッシュに 同じ URL（index.html）が あっても、オフラインで ひらくのは うちのこ日和（診断 2-4）
            # ページは https のときだけ Service Worker を入れるので、ここ（http://127.0.0.1）では 手で入れる
            await page.evaluate("async () => { await navigator.serviceWorker.register('sw.js'); for (let i = 0; i < 80 && !navigator.serviceWorker.controller; i++) await new Promise(r => setTimeout(r, 100)); }")
            mine = await page.evaluate(SW_OTHER_JS)
            await ctx.set_offline(True)
            await page.reload(); await page.wait_for_timeout(1500)
            other = await page.evaluate("!!document.getElementById('otherApp')")
            app = await page.evaluate("!!document.getElementById('stage')")
            print('オフライン：', 'うちのこ日和' if app else ('ほかのアプリ' if other else 'ひらけない'), f'（キャッシュ {mine}）')
            if not mine or other or not app:
                errors.append('オフラインで うちのこ日和が ひらけません（自分の キャッシュだけを 見ていない？）')
            # うちのこランの ファイル（RUN_SRC）も とっておく（オフラインでも あそべる）
            run_kept = await page.evaluate("async () => typeof RUN_SRC === 'undefined' ? 'なし' : !!(await (await caches.open(%s)).match(RUN_SRC))" % json.dumps(mine or ''))
            print('オフライン：ランの ファイル', run_kept)
            if run_kept is not True and run_kept != 'なし':
                errors.append('ランの ファイルが Service Worker に とっておかれていません')
            await ctx.set_offline(False)
        if args.line and not args.fresh:
            await room3d_checks(browser, port, args, errors, shots)   # 3D の おへや（ROOM3D_LINE。入っていなければ なにも しない）
            await title3d_checks(browser, port, args, errors, shots)   # ひらいた ときの タイトル画面と 3D（3D を えらんで ある 端末。2026-12-10）
        if not args.fresh:
            await title_checks(browser, port, args, errors, shots)
        await browser.close()
    httpd.shutdown()
    look_gates(args, errors)   # うちのこの 見た目が 出て いる 版から かわって いないか
    print('screenshots:')
    for s in shots:
        print('  ' + s)
    print(f'page errors: {len(errors)}')
    for e in errors:
        print('  ' + e)
    return 1 if errors else 0


SHAPE_READ_JS = r"""() => { const L = Onboard.draft.look;
  const t = k => [...document.querySelectorAll(k === 'ear' ? '#edEar .tile' : '#edTail .tile')].map(b => { const r = b.getBoundingClientRect(), s = b.querySelector('svg.pet-svg');
    return { v: b.dataset.v, on: b.getAttribute('aria-pressed') === 'true', name: b.querySelector('span').textContent.trim(), w: Math.round(r.width), h: Math.round(r.height), art: !!s && s.getBoundingClientRect().width > 30 }; });
  const rest = Object.assign({}, L); delete rest.ear; delete rest.tail;
  return { sp: L.species, breed: L.breedId, ear: L.ear, tail: L.tail, ears: t('ear'), tails: t('tail'), want: { ear: SHAPE_PICK.ear[L.species], tail: SHAPE_PICK.tail[L.species] },
    preset: { ear: BREED_BY_ID[L.breedId].look.ear, tail: BREED_BY_ID[L.breedId].look.tail },
    prev: document.querySelector('#edPrev').innerHTML.replace(/pt\d+/g, 'pt'), rest: JSON.stringify(rest) }; }"""


async def shape_checks(page, snap, errors, mid=None):
    """「名前・みためを変える」の 耳・しっぽの えらび方（2026-12-04。js_onboard.js の SHAPE_PICK・renderShape）：
    その 動物の 形の タイルが 出て いまの 形が おされて いる・タイルは さわれる 大きさで 絵と 名前が ある・えらぶと その 形だけ かわって 上の 絵も かわる・
    「これでOK」で セーブに 入る（名前・きせかえ・色・なかよし度は そのまま）・えらびなおすと 前と 同じ みために もどる・
    表に ない 形の 子（写真の 読みとり）も その 形の タイルが 出て、ほかを えらんだ あとも もどせる・種類を おすと 見本の 形に なる。さいごに 子を もとに もどす。
    mid(ear, tail)：1回めの「これでOK」の あとに よぶ（Claude版：クラウドの セーブに 入ったか）"""
    bad = []
    clear = "() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; }"
    # くらべる みためは normalizeLook を 2回 とおした 形（1回めは 目・鼻の 既定の 色が 大文字の まま〈#2B1E1A〉・2回めで 小文字に なる＝同じ 色。みための 画面は ひらく ときと かきなおす ときに とおす）
    keep = await page.evaluate("() => { const L = normalizeLook(normalizeLook(S.pet.look)); return { pet: JSON.stringify(S.pet), look: JSON.stringify(L), name: S.pet.name, wear: JSON.stringify(wearFrom(S.pet)), love: S.stats.love }; }")

    async def open_edit():
        await page.evaluate(clear)
        await page.evaluate("() => { closeSheet(); Onboard.openEdit(); }"); await page.wait_for_timeout(450)

    def tiles_ok(a, label, extra=None):
        for k, key in (('ear', 'ears'), ('tail', 'tails')):
            vals, want = [t['v'] for t in a[key]], list(a['want'][k]) + [v for v in (extra or {}).get(k, []) if v not in a['want'][k]]
            if vals != want:
                bad.append(f'{label}：{k} の タイルが {vals}（{want} の はず）')
            if [t['v'] for t in a[key] if t['on']] != [a[k]]:
                bad.append(f'{label}：{k} の おされて いる タイルが いまの 形（{a[k]}）と ちがう：{[t["v"] for t in a[key] if t["on"]]}')
            small = [t for t in a[key] if t['w'] < 44 or t['h'] < 44 or not t['art'] or not t['name']]
            if small:
                bad.append(f'{label}：{k} の タイルが 小さい か 絵・名前が ない：{small}')

    await open_edit()
    a = await page.evaluate(SHAPE_READ_JS)
    tiles_ok(a, 'ひらいた とき')
    e1 = next(v for v in a['want']['ear'] if v != a['ear']); t1 = next(v for v in a['want']['tail'] if v != a['tail'])
    await page.click(f'#edEar [data-v="{e1}"]'); await page.wait_for_timeout(200)
    b = await page.evaluate(SHAPE_READ_JS)
    if not (b['ear'] == e1 and b['tail'] == a['tail'] and b['rest'] == a['rest'] and b['prev'] != a['prev']):
        bad.append(f'耳を えらんでも 耳だけが かわりません：{[b["ear"], b["tail"], b["rest"] == a["rest"], b["prev"] != a["prev"]]}')
    tiles_ok(b, '耳を えらんだ あと')
    await page.click(f'#edTail [data-v="{t1}"]'); await page.wait_for_timeout(200)
    c = await page.evaluate(SHAPE_READ_JS)
    if not (c['ear'] == e1 and c['tail'] == t1 and c['rest'] == a['rest'] and c['prev'] != b['prev']):
        bad.append(f'しっぽを えらんでも しっぽだけが かわりません：{[c["ear"], c["tail"], c["rest"] == a["rest"], c["prev"] != b["prev"]]}')
    tiles_ok(c, 'しっぽを えらんだ あと')
    await page.evaluate("() => { document.querySelector('#edEar').closest('.card').scrollIntoView({ block: 'start' }); Onboard.el.scrollTop -= 12; }"); await page.wait_for_timeout(250)
    await snap('edit_shape')
    # 「これでOK」の 帯の 下（スクロールの 入れものの 下の すき間）に うしろの カードが のぞかない：帯の かげ（地の 色）が すき間を すき間なく おおう（2026-12-05）
    foot = await page.evaluate("""() => { const ob = Onboard.el, f = ob.querySelector('.sticky-cta'), r = f.getBoundingClientRect(), cs = getComputedStyle(f), sh = [];
        cs.boxShadow.replace(/(rgba?\\([^)]*\\))\\s+(-?[\\d.]+)px\\s+(-?[\\d.]+)px/g, (m, c, x, y) => { sh.push([c, +x, +y]); return m; });
        return { gap: Math.round(innerHeight - r.bottom), h: Math.round(r.height), ground: getComputedStyle(ob).backgroundColor, sh, more: ob.scrollTop < ob.scrollHeight - ob.clientHeight - 1 }; }""")
    ys = sorted(y for c, x, y in foot['sh'])
    if not (foot['more'] and foot['gap'] > 0 and ys and all(c == foot['ground'] and x == 0 for c, x, y in foot['sh'])
            and ys[0] <= foot['h'] and all(b - a <= foot['h'] for a, b in zip(ys, ys[1:])) and ys[-1] >= foot['gap']):
        bad.append(f'「これでOK」の 帯の 下に うしろの カードが のぞきます（帯の かげが すき間を おおって いない）：{foot}')
    await page.click('#edGo'); await page.wait_for_timeout(900)
    await page.evaluate(clear)
    d = await page.evaluate("""() => { const L = S.pet.look, rest = Object.assign({}, L); delete rest.ear; delete rest.tail; let saved = null;
        try { saved = JSON.parse(localStorage.getItem('uchinoko-biyori:v1')).pet.look; } catch(e){}
        return { open: !document.getElementById('onboard').hidden, ear: L.ear, tail: L.tail, rest: JSON.stringify(rest), name: S.pet.name, wear: JSON.stringify(wearFrom(S.pet)), love: S.stats.love,
          saved: saved && [saved.ear, saved.tail], drawn: Game.drawn.wk === JSON.stringify([S.pet.look, petWear()]) }; }""")
    if not (not d['open'] and d['ear'] == e1 and d['tail'] == t1 and d['rest'] == a['rest'] and d['name'] == keep['name'] and d['wear'] == keep['wear'] and d['love'] == keep['love'] and d['drawn']):
        bad.append(f'「これでOK」の あと：耳・しっぽだけが かわって いません：{d}')
    if mid:
        await mid(e1, t1)
    elif d['saved'] != [e1, t1]:
        bad.append(f'えらんだ 耳・しっぽが 端末の セーブに 入って いません：{d["saved"]}')
    # えらびなおして もどす：前と 同じ みために なる
    await open_edit()
    await page.click(f'#edEar [data-v="{a["ear"]}"]'); await page.click(f'#edTail [data-v="{a["tail"]}"]'); await page.wait_for_timeout(200)
    await page.click('#edGo'); await page.wait_for_timeout(900)
    await page.evaluate(clear)
    e = await page.evaluate("() => ({ look: JSON.stringify(S.pet.look), name: S.pet.name, wear: JSON.stringify(wearFrom(S.pet)), love: S.stats.love })")
    if not (e['look'] == keep['look'] and e['name'] == keep['name'] and e['wear'] == keep['wear'] and e['love'] == keep['love']):
        bad.append(f'えらびなおしても 前と 同じ みために もどりません：{e["look"]}（{keep["look"]} の はず）')
    # 表に ない 形の 子（写真の 読みとり）：その 形の タイルも 出る・ほかを えらんだ あとも のこる（もどせる）・種類を おすと 見本の 形
    odd = await page.evaluate("""() => { const L = normalizeLook(S.pet.look), k = L.species === 'dog' ? { ear: 'fold', tail: 'long' } : { ear: 'floppy', tail: 'curl' };
        S.pet.look = Object.assign({}, L, k); return k; }""")
    await open_edit()
    f = await page.evaluate(SHAPE_READ_JS)
    tiles_ok(f, '表に ない 形の 子', {'ear': [odd['ear']], 'tail': [odd['tail']]})
    await page.click(f'#edEar [data-v="{f["want"]["ear"][0]}"]'); await page.click(f'#edTail [data-v="{f["want"]["tail"][0]}"]'); await page.wait_for_timeout(200)
    g = await page.evaluate(SHAPE_READ_JS)
    tiles_ok(g, '表に ない 形の 子が ほかを えらんだ あと', {'ear': [odd['ear']], 'tail': [odd['tail']]})
    await page.click(f'#edEar [data-v="{odd["ear"]}"]'); await page.click(f'#edTail [data-v="{odd["tail"]}"]'); await page.wait_for_timeout(200)
    h = await page.evaluate(SHAPE_READ_JS)
    if not (h['ear'] == odd['ear'] and h['tail'] == odd['tail'] and h['rest'] == f['rest'] and h['prev'] == f['prev']):
        bad.append(f'表に ない 形に もどせません：{[h["ear"], h["tail"], h["rest"] == f["rest"], h["prev"] == f["prev"]]}')
    await page.click(f'#edGrid [data-g="{h["breed"]}"]'); await page.wait_for_timeout(250)
    i = await page.evaluate(SHAPE_READ_JS)
    if not (i['ear'] == i['preset']['ear'] and i['tail'] == i['preset']['tail']):
        bad.append(f'種類を おしても 耳・しっぽが 見本の 形に なりません：{[i["ear"], i["tail"], i["preset"]]}')
    tiles_ok(i, '種類を おした あと', {'ear': [odd['ear']], 'tail': [odd['tail']]})
    await page.click('#edBack'); await page.wait_for_timeout(300)
    end = await page.evaluate("""k => { const open = !document.getElementById('onboard').hidden, kept = S.pet.look.ear + '/' + S.pet.look.tail;
        S.pet = JSON.parse(k); Pet.mount(); Game.drawn = Game.keys(); return { open, kept }; }""", keep['pet'])
    if end['open'] or end['kept'] != odd['ear'] + '/' + odd['tail']:
        bad.append(f'「もどる」で とじない か、えらんだ ものが セーブに 入った：{end}')
    print('耳・しっぽの えらび方：', a['sp'], [t['name'] for t in a['ears']], [t['name'] for t in a['tails']], f'{a["ear"]}/{a["tail"]} → {e1}/{t1} → もどす', '・表に ない 形', odd, 'OK' if not bad else 'NG')
    errors.extend('耳・しっぽの えらび方：' + x for x in bad)


# 天気（雪・花びら・おちば・雨）：1周で うごく 長さが もようの 大きさの 倍数か（ちがうと 1周ごとに カクッと 飛ぶ。2026-11-28 N-1）
WEATHER_JS = r'''() => {
  const out = [], kf = {};
  for (const sh of document.styleSheets){ let rules; try { rules = sh.cssRules; } catch(e){ continue; }
    for (const r of rules) if (r.type === CSSRule.KEYFRAMES_RULE) kf[r.name] = r; }
  const host = document.querySelector('#stage') || document.body;
  for (const w of ['snow', 'petals', 'leaves', 'rain']){
    const el = document.createElement('div'); el.className = 'weather w-' + w; el.style.animation = 'none'; host.appendChild(el);
    const cs = getComputedStyle(el);
    const probe = document.createElement('div'); probe.className = 'weather w-' + w; host.appendChild(probe);
    const anim = getComputedStyle(probe).animationName; probe.remove();
    const px = s => s.split(',').map(p => p.trim().split(/\s+/).map(v => parseFloat(v)));
    const bs = cs.backgroundSize, size = px(bs), start = px(cs.backgroundPosition), rule = kf[anim];
    el.remove();
    if (!rule){ out.push(`${w}：@keyframes ${anim} が ない`); continue; }
    const last = [...rule.cssRules].find(k => k.keyText === '100%' || k.keyText === 'to');
    const end = px(last.style.backgroundPosition);
    if (end.length !== size.length){ out.push(`${w}：もようの 数 ${size.length} と うごきの 数 ${end.length} が ちがう`); continue; }
    size.forEach((sz, i) => {
      const h = isNaN(sz[1]) ? sz[0] : sz[1], wd = sz[0];
      const dx = end[i][0] - start[i][0], dy = end[i][1] - start[i][1];
      /* はばが % の もよう（雨）は よこに うごかない ことだけ 見る */
      const okx = bs.split(',')[i].includes('%') ? Math.abs(dx) < .01 : Math.abs(dx / wd - Math.round(dx / wd)) < .01;
      const oky = Math.abs(dy / h - Math.round(dy / h)) < .01;
      if (!okx || !oky) out.push(`${w} の ${i + 1}まいめ：1周で (${dx}, ${dy})px うごく が もようは ${wd}×${h}px`);
    });
  }
  return out;
}'''
# ポップアップの うちのこ：ばんざい（MPET.joy）で はねた いちばん 上でも 耳・きせかえが 絵の わくで 切れない・カードから 出ない（N-2）
POPUP_PET_JS = r'''() => {
  const out = [], keep = S.pet.look;
  const cases = [['chihuahua', null], ['chihuahua', 'ev_usagi'], [keep.breedId, 'ev_usagi']];
  for (const [bid, head] of cases){
    const b = BREEDS.find(x => x.id === bid); if (!b) continue;
    S.pet.look = normalizeLook({ species:b.species, breedId:bid });
    for (const k of ['joy', 'hello']){
      const box = document.createElement('div'); box.className = 'levelup';
      box.innerHTML = `<div class="card">${petCard({ head }, MPET[k])}<h3>ためし</h3></div>`;
      document.body.appendChild(box);
      for (const a of box.getAnimations({ subtree:true })){ a.pause(); if (a.animationName === 'mHop') a.currentTime = 350 + 220; }
      const svg = box.querySelector('.mpet .pet-svg'), card = box.querySelector('.card').getBoundingClientRect();
      let top = 1e9;
      for (const e of svg.querySelectorAll('*')){
        if (e.tagName === 'g' || e.closest('defs,clipPath,mask') || !e.getClientRects().length) continue;
        const r = e.getBoundingClientRect(); if (r.width || r.height) top = Math.min(top, r.top);
      }
      if (getComputedStyle(svg).overflow !== 'visible') out.push(`ポップアップの 絵の overflow が ${getComputedStyle(svg).overflow}（耳が 切れる）`);
      if (top < card.top) out.push(`ポップアップ（${k}・${bid}・${head || 'なし'}）で 耳か きせかえが カードの 上から ${Math.round((card.top - top) * 10) / 10}px 出る`);
      box.remove();
    }
  }
  S.pet.look = keep;
  return [...new Set(out)];
}'''


async def weather_popup_checks(page, errors):
    bad = await page.evaluate(WEATHER_JS) + await page.evaluate(POPUP_PET_JS)
    print('天気の もよう・ポップアップの 耳：', 'ok' if not bad else bad)
    errors.extend(bad)


RUN_FIT_JS = r'''() => { const pg = document.querySelector('#runPage'), r = s => { const e = pg.querySelector(s); return e && !e.hidden && e.getClientRects().length ? e.getBoundingClientRect() : null; };
  const c = r('.run-card'), x = r('[data-run="x"]'), b = r('.run-bottom');
  return { vh: innerHeight, vw: innerWidth, card: c ? [Math.round(c.left), Math.round(c.top), Math.round(c.right), Math.round(c.bottom)] : null,
           x: x ? [Math.round(x.top), Math.round(x.bottom)] : null, bottom: b ? Math.round(b.bottom) : null,
           xHit: !!x && !!document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2).closest('[data-run="x"]'),
           sheet: document.querySelector('#sheetWrap').classList.contains('open'), inert: !!document.querySelector('#app').inert,
           scroll: document.scrollingElement.scrollWidth > innerWidth + 1 }; }'''
RUN_SEL_JS = r'''() => { const pg = document.querySelector('#runPage'), b = pg.querySelector('.run-sel-body'), x = pg.querySelector('[data-s="x"]').getBoundingClientRect();
  const last = [...pg.querySelectorAll('.run-course')].pop().getBoundingClientRect();
  return { title: (pg.querySelector('.run-title') || {}).textContent, courses: [...pg.querySelectorAll('[data-course]')].map(e => e.dataset.course),
           maps: pg.querySelectorAll('.run-map svg').length, best: [...pg.querySelectorAll('.run-cb')].map(e => e.textContent.replace(/\s+/g, ' ').trim()),
           note: (pg.querySelector('.run-sel-note') || {}).textContent, fit: last.bottom <= innerHeight && last.left >= 0 && last.right <= innerWidth,
           scroll: document.scrollingElement.scrollWidth > innerWidth + 1 || b.scrollWidth > b.clientWidth + 1, inert: !!document.querySelector('#app').inert, ctl: !!RunUI.ctl,
           canvas: pg.querySelectorAll('canvas').length, xHit: !!document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2).closest('[data-s="x"]') }; }'''
RUN_TILE_JS = r'''() => { const b = document.querySelector('#sheet [data-play="run"]');
  return { off: b ? b.getAttribute('aria-disabled') : 'none', text: b ? b.textContent.replace(/\s+/g, ' ').trim() : '',
           note: [...document.querySelectorAll('#sheet .note')].map(n => n.textContent).join('|') }; }'''
RUN_SPY_JS = r'''() => { window.__rt = { ev: 0, still: 0, y0: scrollY, inputs: [] };
  for (const t of ['touchstart', 'touchmove']) document.addEventListener(t, e => { __rt.ev++; if (e.defaultPrevented) __rt.still++; });
  const sim = RunUI.ctl.sim, inp = sim.input.bind(sim); sim.input = a => { const r = inp(a); __rt.inputs.push(a + ':' + r); return r; }; }'''
# タップ（ポインターの イベントを じかに。ヘッドレスの 3D が おそいと 指の イベントが おくれて 350ms を こえるため）
RUN_TAP_JS = r'''() => { const c = document.querySelector('#runPage .run-canvas'), o = { pointerId: 77, isPrimary: true, pointerType: 'touch', clientX: 195, clientY: 520, bubbles: true };
  c.dispatchEvent(new PointerEvent('pointerdown', o)); c.dispatchEvent(new PointerEvent('pointerup', o)); }'''
NO_WEBGL_JS = "{ const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function(t, ...a){ return /webgl/i.test(t) ? null : g.call(this, t, ...a); }; }"


async def gesture_checks(page, snap, errors):
    """しぐさ（docs/MOTION_DESIGN.md 4-4。2026-11-26 だんかい 1）：その子の しゅるいで できる しぐさを 1回ずつ。
    ねている・パズルや ランの ページの あいだは しない（耳ぴく・しっぽ ゆらり だけは ねていても よい）。おわったら クラスが のこらない"""
    # ひまな ときの 行動を とめる（前の ためしの とちゅうから うごいている 行動〈まどの 下など〉も、体勢が かわれば やめる。2026-11-27 だんかい 4）
    info = await page.evaluate('''() => { clearTimeout(idleT); window.__idleG = window.idleTick; window.idleTick = () => {}; Pet.tok++; Pet.wake(); Pet.stopGesture(); Pet.setPose('sit');
        const cat = S.pet.species === 'cat', ids = Object.keys(GESTURE);
        const want = ids.filter(id => GESTURE[id].sp === 'both' || GESTURE[id].sp === (cat ? 'cat' : 'dog'));
        const html = document.documentElement;
        html.classList.add('run-open'); const run = Pet.canGesture('ear'); html.classList.remove('run-open');
        Pet.sleep(); const sleepLook = Pet.canGesture('look'), sleepEar = Pet.canGesture('ear'); Pet.wake();
        return { ids, want, run, sleepLook, sleepEar }; }''')
    done, bad = [], []
    for gid in info['want']:
        ms = await page.evaluate('id => GESTURE[id].ms', gid)
        # その しぐさが できる 体勢で（のび・くんくん は「たつ」＝よこむき。2026-11-27 だんかい 2）
        await page.evaluate('id => { const p = GESTURE[id].poses[0]; if (Pet.pose !== p) Pet.setPose(p); }', gid)
        started = await page.evaluate('id => { window.__g = Pet.gesture(id); return Pet.gest === id && Pet.el.classList.contains("g-" + id); }', gid)
        if not started:
            bad.append(gid); continue
        await page.wait_for_timeout(min(700, ms // 2))
        if gid in ('scratch', 'groom', 'pant', 'stretch', 'sniff'):
            await snap('gesture_' + gid)
        ok = await page.evaluate('async () => await window.__g')
        left = await page.evaluate('() => [...Pet.el.classList].filter(c => c.startsWith("g-")).join(" ") + (Pet.gest || "")')
        (done if ok and not left else bad).append(gid)
    await page.evaluate("() => { Pet.setPose('sit'); window.idleTick = window.__idleG; }")
    print('しぐさ：', '・'.join(done), '／ できない：', '・'.join(bad) or 'なし', f'（ラン {info["run"]}・ねていて きょろきょろ {info["sleepLook"]}・耳ぴく {info["sleepEar"]}）')
    if bad or info['run'] or info['sleepLook'] or not info['sleepEar']:
        errors.append(f'しぐさが ちがいます：できない {bad}・{info}')


POSE_STATE_JS = r'''() => { const s = document.querySelector('#stage').getBoundingClientRect(), h0 = Pet.headPoint();
  const wr = document.querySelector('#world').getBoundingClientRect(), k0 = Room.scale(), h = { x: wr.left - s.left + h0.x * k0, y: wr.top - s.top + h0.y * k0 };
  const vis = sel => { const e = Pet.el.querySelector(sel); return !!e && getComputedStyle(e).display !== 'none'; };
  return { pose: Pet.pose, view: Pet.view, side: Pet.el.classList.contains('view-side'), dirl: Pet.el.classList.contains('dir-l'),
           turning: Pet.el.classList.contains('turning'), front: vis('.view-f'), sideShown: vis('.view-s'),
           back: Pet.el.classList.contains('view-back'), backShown: vis('.view-b'),
           cls: [...Pet.el.classList].filter(c => c.startsWith('pose-')).join(' '), rub: Pet.rub,
           head: h.x >= 0 && h.x <= s.width && h.y >= 0 && h.y <= s.height }; }'''


async def pose_checks(page, snap, errors):
    """体勢と よこむきの 絵（docs/MOTION_DESIGN.md 12章。2026-11-27 だんかい 2）：体勢を ひとつずつ（正面／よこむきの どちらが 見えるか・クラス・頭が おへやの 中か）、
    あるく（よこむきで 行く ほうを むく → 着いたら たつ／すわる・くるっが おわる）、なでなで 8回（いぬは ふせる・ねこは ごろん → 手を とめて 3秒で すわる）、
    おせわの 前に すわる、タップの おねだり"""
    bad = []
    await page.evaluate("() => { clearTimeout(idleT); window.__idle = window.idleTick; window.idleTick = () => {}; Pet.wake(); Pet.stopGesture(); Pet.setPose('sit'); Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); }")
    want = {'sit': False, 'stand': True, 'walk': True, 'down': False, 'sleep': False, 'side': False, 'beg': False, 'cheer': False, 'lean': False, 'bow': True}
    for p, side in want.items():
        await page.evaluate('p => p === "sleep" ? Pet.sleep() : Pet.setPose(p, true)', p)
        await page.wait_for_timeout(700)
        st = await page.evaluate(POSE_STATE_JS)
        if st['side'] != side or st['sideShown'] != side or st['front'] == side or st['turning'] or st['cls'] != ('' if p == 'sit' else 'pose-' + p) or not st['head']:
            bad.append(f'{p}:{st}')
        if p in ('stand', 'down', 'sleep', 'side', 'beg', 'cheer', 'bow'):
            await snap('pose_' + p)
        if p == 'sleep':
            await page.evaluate('() => Pet.wake()')
    # あるく：右へ → よこむき・右むき → 着いたら たつ。左へ（すわって おわる）→ くるっと 左むき → 正面で すわる
    await page.evaluate("() => { Pet.setPose('sit'); window.__w = Pet.moveTo(OUTFIT_SPOT.x + Room.len(26), OUTFIT_SPOT.y + Room.len(3), 1, 'stand'); }")
    await page.wait_for_timeout(250)
    mid = await page.evaluate(POSE_STATE_JS)
    await snap('pose_walk')
    await page.evaluate('async () => await window.__w'); await page.wait_for_timeout(450)
    end1 = await page.evaluate(POSE_STATE_JS)
    await page.evaluate("() => { window.__w = Pet.moveTo(OUTFIT_SPOT.x - Room.len(22), OUTFIT_SPOT.y, 1.4, 'sit'); }")
    await page.wait_for_timeout(250)
    mid2 = await page.evaluate(POSE_STATE_JS)
    await page.evaluate('async () => await window.__w'); await page.wait_for_timeout(450)
    end2 = await page.evaluate(POSE_STATE_JS)
    print('あるく：', mid['pose'], mid['side'], 'L' if mid['dirl'] else 'R', '→', end1['pose'], '／', mid2['pose'], 'L' if mid2['dirl'] else 'R', '→', end2['pose'], end2['side'])
    if not (mid['pose'] == 'walk' and mid['side'] and not mid['dirl'] and end1['pose'] == 'stand' and end1['side'] and not end1['turning']
            and mid2['pose'] == 'walk' and mid2['dirl'] and end2['pose'] == 'sit' and not end2['side'] and not end2['turning']):
        bad.append(f'あるく：{mid} {end1} {mid2} {end2}')
    # なでなで 8回（キーボードの Enter は なでる 1回）
    await page.evaluate("() => { Pet.setPose('sit'); Pet.rub = null; }")
    await page.focus('#pet')
    for _ in range(8):
        await page.keyboard.press('Enter'); await page.wait_for_timeout(90)
    await page.wait_for_timeout(700)
    rub = await page.evaluate(POSE_STATE_JS)
    await snap('pose_rub')
    await page.wait_for_timeout(3200)
    after = await page.evaluate(POSE_STATE_JS)
    cat = await page.evaluate("S.pet.species === 'cat'")
    print('なでなで 8回：', rub['pose'], '→', after['pose'])
    if rub['pose'] != ('side' if cat else 'down') or rub['rub'] != rub['pose'] or after['pose'] != 'sit' or after['rub']:
        bad.append(f'なでなで 8回：{rub} {after}')
    # おせわの 前に すわる（begin は またない）・タップの おねだり（すわっている ときだけ。しばらくで すわる）
    pre = await page.evaluate("() => { Pet.setPose('stand'); const ok = begin(); const p = Pet.pose; Pet.busy = false; lockDock(false); return ok && p === 'sit'; }")
    tap = await page.evaluate("() => { Pet.setPose('sit'); tapLast = ''; const r = Math.random; Math.random = () => .99; onTap(); Math.random = r; return [tapLast, Pet.pose]; }")
    await page.wait_for_timeout(2000)
    tap2 = await page.evaluate('() => Pet.pose')
    print('おせわの 前に すわる：', pre, '／ タップ：', tap, '→', tap2)
    if not pre or tap != ['beg', 'beg'] or tap2 != 'sit':
        bad.append(f'おせわの 前・タップ：{pre} {tap} {tap2}')
    await page.evaluate("() => { Pet.setPose('sit'); Pet.face(false); window.idleTick = window.__idle; Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); }")
    if bad:
        errors.append('体勢が ちがいます：' + ' / '.join(bad))


# ボール（あそぶ。2027-01-01。道すじの きまりは src/js_ball.js・数の 確かめは tools/ball_test.mjs）：ここでは アプリに つないだ あとを 見る。
# (1) おへやに 出て いる 家具・おきもの・置きもの・ほかの 子の 絵の 場所（DOM の left・top）と くらべて、300かい けって 1かいも かさならない・ゆかの 中（2D は おへやの 4つの 向きで。半分は おきものを 3こ 出して）。
#     大きさは アプリの Ball.SHAPE から とらず ここに 書く。見て いる むき（Ball.eye）が 画面の 手前・3D の カメラの ほうを さして いるか も
# (2) ほんとうに 1かい あそんで、毎こま ボールと うちのこの 場所を とる：とまった ところが 家具に かさならない・けった むきが うちのこ → ボール の むきから 大きく それない・さいごに かたづく
BALL_JS = r'''async () => {
  const d3 = typeof Room3D !== 'undefined' && Room3D.on, keep = JSON.stringify(S), n = Room.n, bad = [];
  const spot = () => { const L = [], add = (q, r) => document.querySelectorAll('#world ' + q).forEach(e => { const c = Room.cell(parseFloat(e.style.left), parseFloat(e.style.top)); L.push([c.u, c.v, r, q]); });
    add('.cushion', .85); add('.bowl', .37); add('.plant', .2); add('.lamp', .2);
    for (const [id, q] of Object.entries({ bear:.25, toybox:.4, table:.41, shelf:.5, tower:.48, sofa:.89, house:.54, bigplant:.36 })) add(`.oki[data-oki="${id}"]`, q);
    if (document.querySelector('#evDeco').firstElementChild) add('#evDeco', .36);
    (d3 && Room3D.on ? Room3D.api.mates().filter(Boolean) : Mates.cells()).forEach(c => L.push([c.u, c.v, .4, 'ほかの 子'])); return L; };
  const okis = k => { for (const o of OKI.slice().sort(() => Math.random() - .5)){ if (Rules.okis(S).length >= k) break; const at = Rules.okiSpot(o, Rules.where(S), n); if (at) S.room.oki = Rules.okis(S).concat([{ id:o.id, at }]); } Room.place(); };
  const over = (u, v, r) => spot().filter(o => Math.hypot(u - o[0], v - o[1]) < o[2] + r).map(o => o[3]);
  const r0 = Room.r, px = Pet.x, py = Pet.y; let kicks = 0;
  for (const r of d3 ? [r0] : [0, 1, 2, 3]){
    Room.r = r; Room.place();
    if (!d3){ const e = Ball.eye(), a = Room.pt(2, 2), b = Room.pt(2 + e.u * .5, 2 + e.v * .5); if (!(Math.abs(a.x - b.x) < .01 && b.y > a.y + 1 && Math.abs(e.t - .577) < .01)) bad.push(['見て いる むき', r, e]); }
    for (let i = 0; i < (d3 ? 100 : 25); i++){
      if (i === (d3 ? 50 : 12)) okis(3);
      const pet = { u:.5 + Math.random() * (n - 1), v:.5 + Math.random() * (n - 1) };
      let from = pet, ball = Ball.drop(pet, Math.random(), Math.random());
      for (let j = 0; j < 3; j++){
        const k = Ball.kick(from, ball, Math.random(), Math.random()); kicks++;
        const o = over(k.to.u, k.to.v, .19); if (o.length) bad.push(['かさなる', r, o, k.to]);
        if (!(k.to.u > .19 && k.to.v > .19 && k.to.u < n - .19 && k.to.v < n - .19)) bad.push(['ゆかの 外', r, k.to]);
        from = k.stand; ball = k.to;
      }
    }
  }
  Room.r = r0; const okiN = document.querySelectorAll('#world .oki').length; S = JSON.parse(keep); Room.place();
  /* ほんとうに 1かい。けった しゅんかん（Ball.roll）ごとに くぎって、けった ときの うちのこ・ボールの 場所と、そのあと 見えて いる ボールの 動きを くらべる（こまが おちても はかれる） */
  clearTimeout(idleT); await poll0(() => !Pet.busy, 8000); S.stats.full = 60;
  const D = () => Room.n * Room.cw, at2 = e => { const c = Room.cell(e.offsetLeft / D() * 100, e.offsetTop / D() * 100); return [c.u, c.v]; };
  const seen = () => { const P = d3 && Room3D.on ? Room3D.api._.P : null, el = document.querySelector('#world .toy');
    return { b: P ? (P.ball && P.ball.out < 0 ? [P.ball.m.position.x, P.ball.m.position.z] : null) : el && el.style.opacity !== '0' ? at2(el) : null, p: P ? [P.u, P.v] : at2(Pet.el) }; };
  const turn = (p, b, q) => { const g = [b[0] - p[0], b[1] - p[1]], m = [q[0] - b[0], q[1] - b[1]];
    return Math.round(Math.acos(Math.max(-1, Math.min(1, (g[0] * m[0] + g[1] * m[1]) / (Math.hypot(...g) * Math.hypot(...m) || 1)))) * 180 / Math.PI); };
  const rolls = [], roll0 = Ball.roll; let live = true, frames = 0;
  Ball.roll = function(el, at){ const s = seen(); rolls.push({ p:s.p, b:s.b, at, f:[] }); return roll0.call(this, el, at); };
  const step = () => { if (!live) return; const s = seen(); frames++; if (rolls.length && s.b) rolls[rolls.length - 1].f.push(s.b); requestAnimationFrame(step); };
  const plays = S.counts.plays; play(); step();
  await poll0(() => !Pet.busy && !document.querySelector('#world .toy'), 40000); await sleep(400); live = false; Ball.roll = roll0;
  const path = [], look = [], rest = [];
  for (const k of rolls){
    const a = k.at[0], e = k.at[k.at.length - 1], end = k.f[k.f.length - 1], go = k.f.find(q => Math.hypot(q[0] - k.b[0], q[1] - k.b[1]) > .12);
    path.push(turn(k.p, k.b, k.at[1])); look.push(go ? turn(k.p, k.b, go) : null); rest.push(end ? end.map(x => +x.toFixed(2)) : null);
    if (Math.hypot(a[0] - k.b[0], a[1] - k.b[1]) > .1) bad.push(['見えて いる ボールと 道すじの はじめが ちがう', k.b, a]);
    if (!end || Math.hypot(end[0] - e[0], end[1] - e[1]) > .1) bad.push(['道すじの おわりに とまらない', end, e]);
    else { const o = over(end[0], end[1], .17); if (o.length) bad.push(['あそんだ とき かさなる', o, end]); }
  }
  if (d3 && Room3D.on){   /* 3D：うちのこの いる マスを 見て いる むきが、ほんとうの カメラの ほうか（4°まで） */
    const c = Room3D.api._.C.cam.position, P = Room3D.api._.P, e = Ball.eye(), q = e.at && e.at(P.u, P.v, { u:P.u, v:P.v }), x = c.x - P.u, y = c.z - P.v, l = Math.hypot(x, y);
    if (!q || (q.u * x + q.v * y) / l < .9975 || Math.abs(Math.atan(q.t) - Math.atan((c.y - .19) / l)) > .07) bad.push(['3D の 見て いる むき', q, [x / l, y / l, (c.y - .19) / l]]);
  }
  const left = document.querySelectorAll('#world .toy').length + (d3 && Room3D.on && Room3D.api._.P.ball ? 1 : 0), counted = S.counts.plays - plays;
  S = JSON.parse(keep); Pet.x = px; Pet.y = py; Pet.apply(); renderStats(); clearTimeout(idleT);
  return { d3, kicks, bad: bad.slice(0, 5), nbad: bad.length, rest, path, look, left, counted, frames, okis: okiN };
}'''.replace('async () => {', "async () => { const poll0 = async (f, ms) => { for (let t = 0; t < ms && !f(); t += 60) await sleep(60); };", 1)


async def ball_checks(page, errors, label):
    """ボール：家具・お皿に かさならない・うちのこの むいて いる ほうへ とぶ（2D・3D）"""
    b = await page.evaluate(BALL_JS)
    for _ in range(4):   # 「おねがい」などの ポップアップが 出たら とじる
        if not await page.evaluate("!!document.querySelector('.levelup')"): break
        await page.keyboard.press('Escape'); await page.wait_for_timeout(300)
    # けった むき：道すじ（path）は 3かい とも 52°まで（src/js_ball.js の TURN。うちのこの 絵の 場所の まるめで 4°まで ゆるす）。
    # 見えて いる 動き（look）は、1こまの あいだに かべで はねかえると 大きく 出る ことが あるので、3かいの うち 2かいが 60°まで なら よい
    near = [a for a in b['look'] if a is not None and a <= 60]
    ok = b['nbad'] == 0 and len(b['path']) == 3 and max(b['path']) <= 56 and len(near) >= 2 and b['left'] == 0 and b['counted'] == 1 and b['okis'] >= 2
    print(f"ボール（{label}）：{b['kicks']}かい けって（おきもの {b['okis']}こも）だめ {b['nbad']}・あそんだ とき とまった ところ {b['rest']}・けった むき {b['path']}°（見えて いる 動き {b['look']}°）")
    if not ok:
        errors.append(f'ボール（{label}）が ちがいます：{b}')


async def stage4_checks(page, snap, errors):
    """だんかい 4（docs/MOTION_DESIGN.md 15章。2026-11-27）：うしろすがた（view-back。正面・よこむきは かくれる・頭が おへやの 中）、
    奥へ あるく（うしろすがたで → 着いたら 正面で すわる）、まどの 下（IDLE の win：うしろで すわる → 見あげる）・雨（うしろで ふせる）・
    雪（まどの 下で 見あげて ぴょん）、うしろの ときに タップ（ふりかえって へんじ → 2.2秒で もどる）、おせわの 前は 正面で すわる"""
    bad = []
    await page.evaluate("() => { clearTimeout(idleT); window.__idle = window.idleTick; window.idleTick = () => {}; Pet.wake(); Pet.stopGesture(); Pet.setPose('sit'); Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); }")
    for p in ('bsit', 'bup', 'bdown', 'bwalk'):
        await page.evaluate('p => Pet.setPose(p, true)', p)
        await page.wait_for_timeout(700)
        st = await page.evaluate(POSE_STATE_JS)
        if not (st['back'] and st['backShown'] and not st['front'] and not st['sideShown'] and not st['turning'] and st['cls'] == 'pose-' + p and st['head']):
            bad.append(f'{p}:{st}')
        if p in ('bup', 'bdown'):
            await snap('pose_' + p)
    # 奥へ（上へ）あるく → うしろすがた → 着いたら 正面で すわる
    await page.evaluate("() => { Pet.setPose('sit'); Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x + Room.len(4); Pet.y = OUTFIT_SPOT.y + Room.len(10); Pet.apply(); }")
    await page.wait_for_timeout(100)
    await page.evaluate("() => { window.__w = Pet.moveTo(OUTFIT_SPOT.x - Room.len(4), OUTFIT_SPOT.y - Room.len(10), 1, 'sit'); }")
    await page.wait_for_timeout(350)
    w1 = await page.evaluate(POSE_STATE_JS)
    await snap('pose_bwalk')
    await page.evaluate('async () => await window.__w'); await page.wait_for_timeout(450)
    w2 = await page.evaluate(POSE_STATE_JS)
    if not (w1['pose'] == 'bwalk' and w1['back'] and w2['pose'] == 'sit' and w2['front'] and not w2['back'] and not w2['turning']):
        bad.append(f'奥へ あるく：{w1} {w2}')
    # まどの 下（IDLE の win）。ふりかえりは 乱数で きめるので しない ほうに（Math.random を .99）
    run_idle = """async id => { const a = IDLE.find(x => x.id === id); const r = Math.random; Math.random = () => .99;
        const done = a.run(); const seen = []; let fin = false; done.then(() => { fin = true; });
        for (let i = 0; i < 90 && !fin; i++){ await sleep(80); if (seen[seen.length - 1] !== Pet.pose) seen.push(Pet.pose); }
        await done; Math.random = r; return { seen, pose: Pet.pose, x: Pet.x, atWin: Pet.x === WIN.x && Pet.y === WIN.y, back: Pet.el.classList.contains('view-back') }; }"""
    win = await page.evaluate(run_idle, 'win')
    await snap('pose_win')
    if not ('bsit' in win['seen'] and win['pose'] == 'bup' and win['back'] and win['atWin']):
        bad.append(f'まどの 下：{win}')
    rain = await page.evaluate(run_idle, 'rainwin')
    if not (rain['pose'] == 'bdown' and rain['back']):
        bad.append(f'雨：{rain}')
    await page.evaluate("() => { Pet.setPose('sit'); Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x + Room.len(10); Pet.y = OUTFIT_SPOT.y + Room.len(4); Pet.apply(); }")
    snow = await page.evaluate(run_idle, 'catch')
    if not ('bsit' in snow['seen'] and snow['pose'] == 'bup' and snow['back']):
        bad.append(f'雪：{snow}')
    # うしろの ときに タップ → ふりかえって（正面で すわる）へんじ → 2.2秒で また うしろ
    tap = await page.evaluate("""async () => { Pet.setPose('bup'); await sleep(400); tapLast = ''; onTap(); const a = [Pet.pose, Pet.view]; await sleep(2600); return [a, Pet.pose, Pet.view]; }""")
    pre = await page.evaluate("() => { Pet.setPose('bdown'); const ok = begin(); const p = [Pet.pose, Pet.view]; Pet.busy = false; lockDock(false); return ok && p[0] === 'sit' && p[1] === 'front'; }")
    print('だんかい 4：うしろ', not [b for b in bad if ':' in b and b.split(':')[0] in ('bsit', 'bup', 'bdown', 'bwalk')], '／ 奥へ', w1['pose'], '→', w2['pose'],
          '／ まど', win['seen'], '／ 雨', rain['pose'], '／ 雪', snow['seen'], '／ タップ', tap, '／ おせわの 前', pre)
    if tap != [['sit', 'front'], 'bup', 'back']:
        bad.append(f'うしろで タップ：{tap}')
    if not pre:
        bad.append('おせわの 前に 正面で すわらない')
    await page.evaluate("() => { Pet.setPose('sit'); Pet.face(false); window.idleTick = window.__idle; Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); }")
    if bad:
        errors.append('うしろすがたが ちがいます：' + ' / '.join(bad))


# 多頭飼いの 子を 指で タップする 点（その子の 絵が いちばん 上に ある ところ）。ほかの 子の うごきは とめる
KID_TAP_JS = r"""no => { Mates.stopAll(); const m = Mates.list.find(x => x.no === no); if (!m) return null; m.el.style.transition = 'none'; m.apply();
  const r = m.art.getBoundingClientRect();
  for (const [fx, fy] of [[.5, .5], [.5, .38], [.5, .62], [.36, .5], [.64, .5], [.5, .25], [.5, .75]]){
    const x = r.left + r.width * fx, y = r.top + r.height * fy, at = document.elementFromPoint(x, y);
    if (at && m.el.contains(at)) return { x, y }; }
  return null; }"""


async def kid_checks(page, snap, errors, close_popups):
    """多頭飼い（2026-12-14。docs/TATOU_DESIGN.md）：3びき（見本の 子・こむぎ・みけ）で、えらぶ 丸は 出さない（2026-12-14 オーナー）・
    ほかの 子を 指で タップすると その子が へんじを して その子の おせわに なる（名前・ごはんは その子に 数える）・キーボードでも・
    おへやは 2ひき いじょうで +1マス（Lv40 いじょうで 9×9）。おわったら もとの セーブに もどす"""
    bad = []
    before = await page.evaluate("() => JSON.stringify(S)")
    await page.evaluate(KIDS3_JS)
    await close_popups()
    await page.evaluate("() => { clearTimeout(idleT); Pet.wake(); Pet.stopGesture(); Room.setZoom(0, 0); }")
    await page.wait_for_timeout(500)
    a = await page.evaluate("""() => { const s = document.querySelector('#stage').getBoundingClientRect(), f = document.querySelector('#floor').getBoundingClientRect();
      return { pick: !!document.querySelector('#kidPick, .kidpick, .kp'), n: Room.n, want: Rules.roomN(S), fit: f.left >= s.left - 1 && f.right <= s.right + 1 && f.bottom <= s.bottom + 1,
               mates: Mates.list.map(m => [m.no, m.el.getAttribute('aria-label'), m.el.dataset.no]), name: document.querySelector('#petName').textContent === S.pet.name }; }""")
    await snap('kids_room')
    if not (not a['pick'] and a['n'] == 9 and a['want'] == 9 and a['fit'] and a['name']
            and a['mates'] == [[2, 'こむぎの おせわを する', '2'], [3, 'みけの おせわを する', '3']]):
        bad.append(f'3びきの おへや：{a}')
    # こむぎを 指で タップ → こむぎの おせわ（へんじ・名前）。**指で**（touchscreen）＝touchstart を とめて いるので click は 来ない
    # （マウスの click だけで ためして いて、iPhone で さわっても へんじ しないのに 気づかなかった。2026-12-15 オーナー）
    pt = await page.evaluate(KID_TAP_JS, 2)
    if not pt:
        bad.append('こむぎを タップできる ところが ありません')
    else:
        await page.touchscreen.tap(pt['x'], pt['y'])
        ok = await poll(page, '() => Kids.sel === 2', timeout=3000)
        b = await page.evaluate("() => ({ sel: Kids.sel, name: document.querySelector('#petName').textContent, say: document.querySelector('#bubble').textContent, mates: Mates.list.map(m => m.no) })")
        await page.wait_for_timeout(300)
        await snap('kids_pick')
        if not (ok and b['name'] == 'こむぎ' and b['say'] in ('ワン！', 'なあに？') and b['mates'] == [1, 3]):
            bad.append(f'こむぎを タップ：{b}')
        # ごはんは タップした 子に 数える（ルールの たのみに who）
        c = await page.evaluate("""async () => { const m0 = S.counts.meals, k0 = S.kids[0].counts.meals; const r = await Act.run('feed');
          return { ok: !!(r && r.ok), why: r && r.why, root: S.counts.meals - m0, kid: S.kids[0].counts.meals - k0 }; }""")
        if not (c['ok'] and c['root'] == 0 and c['kid'] == 1):
            bad.append(f'こむぎの ごはん：{c}')
    # みけを キーボードで（Enter）
    await page.evaluate("() => { clearTimeout(idleT); const m = Mates.list.find(x => x.no === 3); m.el.focus(); }")
    await page.keyboard.press('Enter')
    ok = await poll(page, '() => Kids.sel === 3', timeout=3000)
    d = await page.evaluate("() => ({ sel: Kids.sel, name: document.querySelector('#petName').textContent })")
    if not (ok and d['name'] == 'みけ'):
        bad.append(f'みけを キーボードで：{d}')
    # パソコン（マウスの クリック）でも 1ぴきめに。1回の クリックで 1回だけ 入れかわる（もどって こない）
    pt = await page.evaluate(KID_TAP_JS, 1)
    if pt:
        await page.mouse.click(pt['x'], pt['y'])
    ok = await poll(page, '() => Kids.sel === 1', timeout=3000)
    await page.wait_for_timeout(500)
    if not (pt and ok and await page.evaluate("() => Kids.sel === 1 && Mates.list.map(m => m.no).sort().join() === '2,3'")):
        bad.append(f'マウスで 1ぴきめに：{pt} {await page.evaluate("() => [Kids.sel, Mates.list.map(m => m.no)]")}')
    # ごはん皿に ほかの 子が いる ときに おせわして いる 子が 行くと、その子は よこへ よける（ぴったり かさなって タップ できなく ならない）
    y = await page.evaluate("""async () => { const m = Mates.list.find(x => x.no === 2); Mates.stopAll(); m.el.style.transition = 'none'; m.x = BOWL.x; m.y = BOWL.y; m.apply();
      clearTimeout(idleT); Pet.busy = true;   /* とちゅうで ひまな ときの うごきが 入らない ように */
      try { await Pet.moveTo(BOWL.x, BOWL.y, 1.5); await sleep(2600); } finally { Pet.busy = false; }
      Mates.stopAll(); m.el.style.transition = 'none'; m.apply();
      return { gap: Room.old(Math.hypot(m.x - Pet.x, (m.y - Pet.y) * 2)), pet: Room.old(Math.hypot(Pet.x - BOWL.x, (Pet.y - BOWL.y) * 2)) }; }""")
    pt = await page.evaluate(KID_TAP_JS, 2)
    if not (y['gap'] >= 28 and y['pet'] < 3 and pt):
        bad.append(f'ごはん皿で かさなる：{y} {pt}')
    print('多頭飼い（タップで おせわする 子に）：', a['n'], '×', a['n'], a['mates'], '→', d)
    await bowl_checks(page, snap, bad)
    # もどす
    await page.evaluate("b => { S = JSON.parse(b); ensureState(S); Kids.sel = 1; Game.start(); Persist.saveLocal(); Room.setZoom(0, 0, true); }", before)
    await close_popups()
    e = await page.evaluate("""() => { const b = [...document.querySelectorAll('#world .bowl')], el = document.querySelector('#bowl');
      return { kids: !!S.kids, mates: Mates.list.length, n: Room.n, want: Rules.roomN(S), bowls: b.length, many: el.classList.contains('many'), bw: el.dataset.bw,
               at: Math.abs(parseFloat(el.style.left) - BOWL.x) < .01 && Math.abs(parseFloat(el.style.top) - BOWL.y) < .01 }; }""")
    if not (not e['kids'] and e['mates'] == 0 and e['n'] == e['want'] and e['bowls'] == 1 and not e['many'] and e['bw'] == 'mint' and e['at']):
        bad.append(f'もとに もどす：{e}')
    for x in bad:
        errors.append('多頭飼い：' + x)


async def bowl_checks(page, snap, bad):
    """ごはん皿（2026-12-15。docs/TATOU_DESIGN.md 8章）：3びきなら 3まい（はじめは ミント・ピンク・レモン）・かべに そって 1れつ・ゆかの 上・小さめ・
    きせかえ →「おへや」→「おさら」で えらんで いる 子の 皿だけ かわる（ひらいて いない 皿は えらべない）・ごはんは その子の 皿に 入る・
    「家具を うごかす」で 3まい いっしょに えらぶ・うごかす"""
    await page.evaluate("() => { clearTimeout(idleT); Mates.stopAll(); Room.setZoom(0, 0); }")
    a = await page.evaluate("""() => { const n = Room.n, cs = Bowls.cells(), nos = Object.keys(cs).map(Number), els = [...document.querySelectorAll('#world .bowl')];
      const same = i => nos.every(no => Math.abs(cs[no][i] - cs[nos[0]][i]) < 1e-9), ax = same(0) ? 1 : same(1) ? 0 : -1;
      const gaps = ax < 0 ? [] : nos.slice(1).map((no, i) => +(cs[no][ax] - cs[nos[i]][ax]).toFixed(3));
      const s = document.querySelector('#stage').getBoundingClientRect();
      return { nos, bw: els.map(e => [e.id || e.dataset.no, e.dataset.bw]), many: els.every(e => e.classList.contains('many')), ax, gaps,
               inside: nos.every(no => cs[no].every(x => x >= .3 && x <= n - .3)), drawn: els.every(e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.left >= s.left && r.right <= s.right; }),
               at: els.every((e, i) => { const p = Bowls.pt(i ? Number(e.dataset.no) : 1); return Math.abs(parseFloat(e.style.left) - p.x) < .01 && Math.abs(parseFloat(e.style.top) - p.y) < .01; }) }; }""")
    if not (a['nos'] == [1, 2, 3] and a['bw'] == [['bowl', 'mint'], ['2', 'pink'], ['3', 'lemon']] and a['many'] and a['ax'] >= 0 and a['gaps'] == [.66, .66]
            and a['inside'] and a['drawn'] and a['at']):
        bad.append(f'ごはん皿を ならべる：{a}')
    # みけ（3）の おさらを えらぶ
    await page.evaluate("() => Kids.pick(3)"); await page.wait_for_timeout(500)
    await page.click('#actDress'); await page.wait_for_timeout(450)
    await page.click('[data-slot="room"]'); await page.wait_for_timeout(300)
    await page.click('[data-rc="bowl"]'); await page.wait_for_timeout(300)
    t = await page.evaluate("""() => ({ tiles: document.querySelectorAll('[data-rb]').length, on: [...document.querySelectorAll('[data-rb][aria-pressed="true"]')].map(b => b.dataset.rb),
      sub: document.querySelector('#sheet .sheet-sub') ? document.querySelector('#sheet .sheet-sub').textContent : '', lv: homeLv(S),
      locked: [...document.querySelectorAll('[data-rb][aria-disabled="true"]')].map(b => b.dataset.rb) })""")
    await page.click('[data-rb="fish"]'); await page.wait_for_timeout(450)
    for lk in t['locked'][:1]:
        await page.click(f'[data-rb="{lk}"]'); await page.wait_for_timeout(300)
    f = await page.evaluate("""() => ({ save: S.room.bowls, on: [...document.querySelectorAll('[data-rb][aria-pressed="true"]')].map(b => b.dataset.rb),
      bw: [...document.querySelectorAll('#world .bowl')].map(e => e.dataset.bw) })""")
    await snap('kids_bowl_tab')
    await page.click('#sheet [data-close]'); await page.wait_for_timeout(450)
    want_locked = [b for b, lv in (('tricolore', 31), ('star', 40), ('gold', 52)) if t['lv'] < lv]
    if not (t['tiles'] == 11 and t['on'] == ['lemon'] and t['sub'].startswith('みけの おさらを えらべます。') and 'タップしてから' in t['sub'] and t['locked'] == want_locked
            and f['save'] == {'3': 'fish'} and f['on'] == ['fish'] and f['bw'] == ['mint', 'pink', 'fish']):
        bad.append(f'おさらを えらぶ：{t} {f}')
    # ごはん：みけの 皿だけに 入る
    await page.evaluate("() => { S.kids[1].stats.full = 30; Pet.busy = false; feed(); }")
    await page.wait_for_timeout(900)
    g = await page.evaluate("() => [...document.querySelectorAll('#world .bowl')].map(e => e.classList.contains('filled'))")
    await page.wait_for_timeout(2600)
    await snap('kids_bowl_feed')
    await poll(page, '() => !Pet.busy', timeout=12000)
    h = await page.evaluate("() => ({ meals: S.kids[1].counts.meals > 0, empty: [...document.querySelectorAll('#world .bowl')].every(e => !e.classList.contains('filled')) })")
    if not (g == [False, False, True] and h['meals'] and h['empty']):
        bad.append(f'ごはんは その子の 皿に：{g} {h}')
    # 家具を うごかす：3まい いっしょに えらんで、いっしょに うごく
    r = await page.evaluate("""async () => { if (!RoomEdit.open()) return { open: false };
      await sleep(400); RoomEdit.pick('bowl'); const sel = Bowls.all().filter(e => e.classList.contains('furn-sel')).length;
      const W = Room.where(), n = Room.n, f = FURN_BY_ID.bowl; let to = null;
      for (let u = n - 1.5; u > 1 && !to; u -= .5) for (let v = 1; v < n - 1 && !to; v += .5) if (Object.keys(W).every(k => k === 'bowl' || !furnClash(f, [u, v], roomItem(k), W[k])) && Math.hypot(u - W.bowl[0], v - W.bowl[1]) > 2) to = [u, v];
      await RoomEdit.put('bowl', RoomEdit.snap('bowl', { u: to[0], v: to[1] })); await sleep(300);
      const cs = Bowls.cells(), els = Bowls.all(), mid = cs[2];
      const ok = els.every((e, i) => { const p = Bowls.pt(i ? Number(e.dataset.no) : 1); return Math.abs(parseFloat(e.style.left) - p.x) < .01 && Math.abs(parseFloat(e.style.top) - p.y) < .01; });
      const res = { open: true, sel, to, mid, ok, save: S.room.place && S.room.place.bowl, near: Math.hypot(mid[0] - to[0], mid[1] - to[1]) < .1 };
      await RoomEdit.reset(); RoomEdit.close(); return res; }""")
    await page.wait_for_timeout(800)
    if not (r.get('open') and r['sel'] == 3 and r['ok'] and r['save'] == r['to'] and r['near']):
        bad.append(f'ごはん皿を うごかす：{r}')
    print('ごはん皿：', a['bw'], 'あいだ', a['gaps'], '→ みけ', f['save'], 'ごはん', g, 'うごかす', r.get('to'))
    # もどす のは kid_checks


async def oki_checks(page, snap, errors):
    """おきもの（2026-12-14 多頭飼い だんかい 4。docs/TATOU_DESIGN.md 8章）：きせかえ →「おへや」→「おきもの」で 出す（場所は ルールが きめる）・
    おへやに 絵（わくの 中）・「家具を うごかす」に よこに ながい 1れつ（画面は よこに はみ出さない）・指で ひっぱって うごかす・
    「もとの ばしょに」・しまう。おわったら もとの セーブに もどす"""
    bad = []
    before = await page.evaluate("() => JSON.stringify(S)")
    await page.evaluate("() => { clearTimeout(idleT); S.stats.love = Math.max(S.stats.love, 99999); renderStats(); }")
    await page.click('#actDress'); await page.wait_for_timeout(450)
    await page.click('[data-slot="room"]'); await page.wait_for_timeout(300)
    await page.click('[data-rc="oki"]'); await page.wait_for_timeout(300)
    for i in ['bear', 'sofa', 'tower', 'house']:
        await page.click(f'[data-ro="{i}"]'); await page.wait_for_timeout(350)
    a = await page.evaluate("""() => ({ oki: Rules.okis(S).map(x => x.id), els: [...document.querySelectorAll('#world .oki')].map(e => e.dataset.oki),
      on: [...document.querySelectorAll('[data-ro][aria-pressed="true"]')].map(b => b.dataset.ro), place: !!S.room.place, tiles: document.querySelectorAll('[data-ro]').length })""")
    await snap('oki_tab')
    if not (a['oki'] == ['bear', 'sofa', 'tower', 'house'] and a['els'] == a['oki'] and sorted(a['on']) == sorted(a['oki']) and a['place'] and a['tiles'] == 8):
        bad.append(f'出す：{a}')
    await page.click('#sheet [data-close]'); await page.wait_for_timeout(450)
    await page.evaluate("() => Room.setZoom(0, 0)"); await page.wait_for_timeout(450)
    inside = await page.evaluate("""() => { const s = document.querySelector('#stage').getBoundingClientRect();
      return [...document.querySelectorAll('#world .oki')].every(e => { const r = e.getBoundingClientRect(); return r.width > 8 && r.left >= s.left - 1 && r.right <= s.right + 1 && r.top >= s.top && r.bottom <= s.bottom; }); }""")
    await snap('oki_room')
    if not inside:
        bad.append('おきものの 絵が おへやの わくから はみ出す')
    await page.click('#actDress'); await page.wait_for_timeout(450)
    await page.click('[data-slot="room"]'); await page.wait_for_timeout(300)
    await page.click('#furnGo')
    await poll(page, '() => RoomEdit.on', timeout=6000)
    await page.wait_for_timeout(500)
    e = await page.evaluate("""() => { const b = document.querySelector('#reItems'); return { many: b.classList.contains('many'), items: [...b.querySelectorAll('button')].map(x => x.dataset.f),
      doc: document.documentElement.scrollWidth <= innerWidth, scroll: b.scrollWidth > b.clientWidth }; }""")
    # くまを 指で ひっぱる（あいて いる マスへ）
    pt = await page.evaluate("""() => { const el = document.querySelector('.oki[data-oki="bear"]'), r = el.getBoundingClientRect(), W = Room.where(), n = Room.n, f = OKI_BY_ID.bear;
      let to = null; for (let u = 1; u < n - .5 && !to; u += .5) for (let v = n - 1; v > 1 && !to; v -= .5) if (Object.keys(W).every(k => k === 'bear' || !furnClash(f, [u, v], roomItem(k), W[k])) && Math.hypot(u - W.bear[0], v - W.bear[1]) > 1.5) to = [u, v];
      const p = Room.pt(to[0], to[1]), w = document.querySelector('#world').getBoundingClientRect(), b0 = r.bottom - r.height * .04;
      return { x: r.left + r.width / 2, y: b0 - 2, tx: w.left + p.x / 100 * w.width, ty: w.top + p.y / 100 * w.height - 2, to, from: W.bear }; }""")
    await page.mouse.move(pt['x'], pt['y']); await page.mouse.down()
    for i in range(1, 13):
        await page.mouse.move(pt['x'] + (pt['tx'] - pt['x']) * i / 12, pt['y'] + (pt['ty'] - pt['y']) * i / 12)
        await page.wait_for_timeout(25)
    await page.mouse.up(); await page.wait_for_timeout(700)
    moved = await page.evaluate("() => ({ at: Rules.okis(S).find(x => x.id === 'bear').at, reset: !document.querySelector('#reReset').disabled })")
    await snap('oki_edit')
    await page.click('#reReset'); await page.wait_for_timeout(600)
    back = await page.evaluate("() => !Rules.canReset(S) && document.querySelector('#reReset').disabled")
    await page.click('#reDone'); await page.wait_for_timeout(700)
    print('おきもの：', a['oki'], '1れつ', e['many'], e['scroll'], 'くま', pt['from'], '→', moved['at'], 'もとに', back)
    if not (e['many'] and e['doc'] and e['scroll'] and e['items'][-4:] == ['bear', 'sofa', 'tower', 'house'] and moved['at'] != pt['from'] and moved['reset'] and back):
        bad.append(f'家具を うごかす：{e} {pt} {moved} {back}')
    # しまう
    await page.click('#actDress'); await page.wait_for_timeout(450)
    await page.click('[data-slot="room"]'); await page.wait_for_timeout(300)
    await page.click('[data-rc="oki"]'); await page.wait_for_timeout(300)
    await page.click('[data-ro="sofa"]'); await page.wait_for_timeout(350)
    off = await page.evaluate("() => [Rules.okis(S).map(x => x.id), [...document.querySelectorAll('#world .oki')].map(e => e.dataset.oki)]")
    await page.click('#sheet [data-close]'); await page.wait_for_timeout(450)
    if off != [['bear', 'tower', 'house'], ['bear', 'tower', 'house']]:
        bad.append(f'しまう：{off}')
    await page.evaluate("b => { S = JSON.parse(b); ensureState(S); Kids.sel = 1; Game.start(); Persist.saveLocal(); Room.setZoom(0, 0, true); }", before)
    await page.wait_for_timeout(600)
    if await page.evaluate("() => document.querySelectorAll('#world .oki').length !== Rules.okis(S).length"):
        bad.append('もとの セーブに もどした あとも おきものの 絵が のこる')
    for x in bad:
        errors.append('おきもの：' + x)


async def room_checks(page, snap, errors):
    """ななめの おへや（2026-12-03。docs/PROJECT.md 5章）：虫めがねで ズーム（ぜんたい → ちかく。端末に おぼえる・ふきだしは 画面の 大きさの まま・
    おへやは わくの 中）、Lv で ひろがる マスの 数、家具を うごかす（きせかえ →「おへや」→「家具を うごかす」：マス目と 帯・えらんで マスを タップ・
    かさなる ところは ことわる・マウス／指で ひっぱる・「もとの ばしょに」・「おわる」で おせわに もどる・セーブに 5つの 場所）"""
    bad = []
    await page.evaluate("() => { clearTimeout(idleT); window.__idle = window.idleTick; window.idleTick = () => {}; Pet.wake(); Pet.stopGesture(); Pet.setPose('sit'); Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); Room.hintOff(); }")
    geo = """() => { const s = document.querySelector('#stage').getBoundingClientRect(), w = document.querySelector('#world').getBoundingClientRect(), f = document.querySelector('#floor').getBoundingClientRect(),
        p = Pet.el.getBoundingClientRect(), b = document.querySelector('#zoomBtn');
        return { n: Room.n, want: Rules.roomN(S), z: Room.z, k: +Room.scale().toFixed(3), fit: f.left >= s.left - 1 && f.right <= s.right + 1 && f.bottom <= s.bottom + 1,
                 pet: +(p.width).toFixed(1), petIn: p.left >= s.left - 2 && p.right <= s.right + 2, btn: !b.hidden && b.getBoundingClientRect().width >= 44, label: b.getAttribute('aria-label'),
                 saved: localStorage.getItem('uchinoko-biyori:room-zoom'), ik: getComputedStyle(document.querySelector('#stage')).getPropertyValue('--ik').trim() }; }"""
    # 虫めがねの じゅん・おぼえる 値・回転は view_checks。ここは ふきだしの 大きさ（ズームで かわらない）と おへやが わくに 入るか
    await page.evaluate("() => { Room.setZoom(0, 0); }")
    a = await page.evaluate(geo)
    await page.evaluate("() => { Room.setZoom(1, 0); Pet.say('ズームの ためし', 1500); }")
    await page.wait_for_timeout(450)
    near = await page.evaluate(geo)
    bub = await page.evaluate("() => { const b = document.querySelector('#bubble').getBoundingClientRect(), s = document.querySelector('#stage').getBoundingClientRect(); return { h: +b.height.toFixed(1), inside: b.left >= s.left && b.right <= s.right }; }")
    await snap('room_near')
    await page.evaluate("() => { Room.setZoom(0, 0); Pet.say('ズームの ためし', 1500); }")
    await page.wait_for_timeout(450)
    bub0 = await page.evaluate("() => +document.querySelector('#bubble').getBoundingClientRect().height.toFixed(1)")
    await page.evaluate("() => { Room.setZoom(0, 0, true); }")   # はじめの 見え方（中）に もどす
    print('おへやの ズーム：', [(x['z'], x['k'], x['pet']) for x in (a, near)], 'ふきだしの 高さ', bub0, bub['h'])
    if not (a['n'] == a['want'] and a['fit'] and a['btn'] and a['petIn'] and near['z'] == 1 and near['k'] == 1 and near['petIn']
            and abs(bub0 - bub['h']) < 1.5 and bub['inside']):
        bad.append(f'ズーム：{a} {near} {bub} {bub0}')
    # Lv と 子の 数で ひろがる（セーブは かえずに 画面だけ ためす。2ひき いじょうで +1・さいだい 9×9＝多頭飼い 2026-12-14）
    sizes = await page.evaluate("() => { const w = () => Math.round(parseFloat(document.querySelector('#world').style.width) / Room.cw);"
                                " const out = ROOM_SIZES.map(([lv, n]) => { Room.setLevel(lv); return [n, Room.n, w()]; });"
                                " [[1, 2, 6], [40, 2, 9], [99, 3, 9]].forEach(([lv, k, n]) => { Room.setLevel(lv, k); out.push([n, Room.n, w()]); });"
                                " Room.setN(Rules.roomN(S)); return out; }")
    if len(sizes) != 7 or any(x[0] != x[1] or x[0] != x[2] for x in sizes):
        bad.append(f'Lv と 子の 数で ひろがる：{sizes}')
    # 家具を うごかす
    await page.evaluate("() => { window.idleTick = window.__idle; }")
    await page.click('#actDress'); await page.wait_for_timeout(450)
    await page.click('[data-slot="room"]'); await page.wait_for_timeout(300)
    await page.evaluate("() => document.querySelector('#furnGo').scrollIntoView({ block: 'center' })")
    await snap('room_tab_furn')
    pre = await page.evaluate("() => { const s = document.querySelector('#stage').getBoundingClientRect(); return { stage: [Math.round(s.width), Math.round(s.height)], raw: s.height, bottom: Math.round(document.querySelector('.dock').getBoundingClientRect().bottom) }; }")
    await page.click('#furnGo')
    # とじた シートの 中の スクロールを もどす（見た目の 確かめが、とじた シートの 上の ほうの 文字を 画面の 中と かぞえない ように）
    await page.evaluate("() => { const sh = document.querySelector('#sheetWrap .sheet'); if (sh) sh.scrollTop = 0; }")
    await poll(page, '() => RoomEdit.on', timeout=6000)
    await page.wait_for_timeout(500)
    ed = await page.evaluate("""() => { const s = document.querySelector('#stage').getBoundingClientRect(), bar = document.querySelector('#roomEdit').getBoundingClientRect(), f = document.querySelector('#floor').getBoundingClientRect(), wr = document.querySelector('#world').getBoundingClientRect(), bb = Room.bounds();
        return { on: RoomEdit.on, busy: Pet.busy, dock: document.querySelector('#actFeed').getAttribute('aria-disabled') === 'true', grid: !document.querySelector('#fgrid').hidden, z: Room.z,
                 bar: bar.top >= s.bottom && bar.left >= 0 && bar.right <= innerWidth && bar.height >= 120 && getComputedStyle(document.querySelector('.stats')).display === 'none' && getComputedStyle(document.querySelector('.dock')).display === 'none' && document.querySelector('#app').classList.contains('editing'),
                 clear: f.bottom <= s.bottom + 1 && wr.top + bb.y0 * Room.k >= s.top - 1, k1: Room.k > .999, stage: [Math.round(s.width), Math.round(s.height)], raw: s.height, barBottom: Math.round(bar.bottom), fill: Math.max((bb.x1 - bb.x0) * Room.k / s.width, (bb.y1 - bb.y0) * Room.k / s.height), zoomBtn: getComputedStyle(document.querySelector('#zoomBtn')).display, rotBtn: getComputedStyle(document.querySelector('#rotL')).display,
                 items: [...document.querySelectorAll('#reItems button')].map(b => b.textContent), hit: [...document.querySelectorAll('#reItems button, #roomEdit .re-btn')].every(b => b.getBoundingClientRect().height >= 40),
                 reset: document.querySelector('#reReset').disabled, hint: document.querySelector('#reHint').textContent, place: S.room.place || null }; }""")
    await snap('room_edit')
    # えらんで マスを タップ（画面の 点で）
    spot = "([u, v]) => { const p = Room.pt(u, v), r = document.querySelector('#world').getBoundingClientRect(); return [r.left + p.x / 100 * r.width, r.top + p.y / 100 * r.width]; }"
    await page.click('#reItems [data-f="bowl"]'); await page.wait_for_timeout(150)
    sel = await page.evaluate("() => [RoomEdit.sel, document.querySelector('#reHint').textContent, document.querySelector('.bowl').classList.contains('furn-sel')]")
    n = a['n']
    x, y = await page.evaluate(spot, [2.5, n - 1])
    await page.mouse.click(x, y); await page.wait_for_timeout(500)
    t1 = await page.evaluate("() => S.room.place && S.room.place.bowl")
    # かさなる ところ（ベッドの 上）は ことわる
    bx, by = await page.evaluate("() => Rules.furn(S).bed")
    x, y = await page.evaluate(spot, [bx, by])
    await page.evaluate("() => RoomEdit.put('bowl', RoomEdit.snap('bowl', { u: Rules.furn(S).bed[0], v: Rules.furn(S).bed[1] }))"); await page.wait_for_timeout(300)
    t2 = await page.evaluate("() => [S.room.place.bowl, document.querySelector('#reHint').textContent]")
    # ひっぱる：うえきを つかんで まんなかの 右へ
    px, py = await page.evaluate("() => { const r = document.querySelector('.plant').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * .8]; }")
    tx, ty = await page.evaluate(spot, [n - 1.5, n - 1])
    await page.mouse.move(px, py); await page.mouse.down(); await page.mouse.move((px + tx) / 2, (py + ty) / 2, steps=4); await page.mouse.move(tx, ty, steps=4)
    await page.wait_for_timeout(120)
    mid = await page.evaluate("() => ({ mark: !document.querySelector('#fmark').hidden, sel: RoomEdit.sel, drag: document.querySelector('.plant').classList.contains('furn-drag') })")
    await snap('room_edit_drag')
    await page.mouse.up(); await page.wait_for_timeout(500)
    t3 = await page.evaluate("() => ({ plant: S.room.place.plant, mark: document.querySelector('#fmark').hidden, keys: Object.keys(S.room.place).sort().join(), saved: JSON.parse(localStorage.getItem('uchinoko-biyori:v1') || '{}').room })")
    # キーボード：おさらを えらんで ↑（奥へ 半マス）
    await page.click('#reItems [data-f="bowl"]'); l0 = await page.evaluate("() => Rules.furn(S).bowl")
    await page.keyboard.press('ArrowUp'); await page.wait_for_timeout(400)
    l1 = await page.evaluate("() => Rules.furn(S).bowl")
    # もとの ばしょに → おわる
    await page.click('#reReset'); await page.wait_for_timeout(500)
    t4 = await page.evaluate("() => [S.room.place || null, document.querySelector('#reReset').disabled]")
    # ベッドを あいている マスへ（せまい おへや〈5×5〉では (1, 3) が おさらと かさなる ので、あいている ところを さがす）
    bedc = await page.evaluate("""() => { const n = Room.n, now = Rules.furn(S).bed;
        const c = [[1, 3], [1.5, 1.5], [2, 1], [n - 2, n - 1.5], [1, 1.5]].map(c => RoomEdit.snap('bed', { u: c[0], v: c[1] })).find(s => !s.bad && (s.at[0] !== now[0] || s.at[1] !== now[1]));
        if (c) RoomEdit.put('bed', c); return c ? c.at : null; }"""); await page.wait_for_timeout(500)
    await page.click('#reDone'); await page.wait_for_timeout(700)
    end = await page.evaluate("""() => ({ on: RoomEdit.on, busy: Pet.busy, dock: document.querySelector('#actFeed').getAttribute('aria-disabled') === 'true', grid: document.querySelector('#fgrid').hidden, bar: document.querySelector('#roomEdit').hidden && getComputedStyle(document.querySelector('.stats')).display !== 'none' && getComputedStyle(document.querySelector('.dock')).display !== 'none' && !document.querySelector('#app').classList.contains('editing'),
        cls: document.querySelector('#stage').classList.contains('editing'), mid: Room.mid, rotBtn: getComputedStyle(document.querySelector('#rotL')).display, bed: S.room.place && S.room.place.bed, BED: [BED.x, BED.y], want: S.room.place ? Room.pt(S.room.place.bed[0], S.room.place.bed[1]) : null,
        left: document.querySelector('.cushion').style.left, saved: (JSON.parse(localStorage.getItem('uchinoko-biyori:v1') || '{}').room || {}).place || null })""")
    await snap('room_edit_done')
    # 置いた ベッドへ ねに いく（行き先が 家具の 場所に ついて くる）→ もとの ばしょに もどして おく（つぎの ためしの ため）
    await page.evaluate("() => { clearTimeout(idleT); window.idleTick = () => {}; }")
    went = await page.evaluate("async () => { await IDLE.find(x => x.id === 'bed').run(); return [Pet.x === BED.x, Pet.pose]; }")
    await page.evaluate("async () => { await Act.run('place', { id: 'reset' }); applyRoom(); commit(); Pet.setPose('sit'); Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); window.idleTick = window.__idle; }")
    # おへやを まわして いても（向き 1）：タップした マスに おける・しるしは その マスの 上・やじるし ↑ は 見た目の 奥へ
    await page.evaluate("() => { Room.r = 1; Room.walls(); Room.spots(); Room.place(); Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); RoomEdit.open(); }")
    await poll(page, '() => RoomEdit.on', timeout=6000)
    await page.wait_for_timeout(500)
    cell = await page.evaluate("() => { const n = Room.n; return [[n - 1, 2.5], [2.5, n - 1], [2, 2], [n - 2, n - 2]].find(c => !RoomEdit.snap('plant', { u: c[0], v: c[1] }).bad); }")
    await page.click('#reItems [data-f="plant"]'); await page.wait_for_timeout(150)
    x, y = await page.evaluate(spot, cell)
    mk = await page.evaluate("c => { RoomEdit.mark('plant', { at: c, bad: false }); const r = document.querySelector('#fmark').getBoundingClientRect(); RoomEdit.mark(null); return [r.left + r.width / 2, r.top + r.height / 2]; }", cell)
    await page.mouse.click(x, y); await page.wait_for_timeout(500)
    r1 = await page.evaluate("() => S.room.place && S.room.place.plant")
    await snap('room_edit_rot')
    await page.click('#reItems [data-f="plant"]'); await page.wait_for_timeout(100)
    if await page.evaluate("() => RoomEdit.sel") != 'plant':
        await page.click('#reItems [data-f="plant"]')
    kk = await page.evaluate("""() => { const k0 = Rules.furn(S).plant, d = Room.dir(-.5, -.5), s = RoomEdit.snap('plant', { u: k0[0] + d[0], v: k0[1] + d[1] });
        return { k0, d, want: s.bad ? k0 : s.at, up: Room.pt(k0[0] + d[0], k0[1] + d[1]).y < Room.pt(k0[0], k0[1]).y }; }""")
    await page.keyboard.press('ArrowUp'); await page.wait_for_timeout(400)
    k1 = await page.evaluate("() => Rules.furn(S).plant")
    await page.click('#reDone'); await page.wait_for_timeout(600)
    await page.evaluate("async () => { clearTimeout(idleT); await Act.run('place', { id: 'reset' }); Room.r = 0; Room.walls(); Room.spots(); applyRoom(); commit(); Pet.setPose('sit'); Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); }")
    print('家具を うごかす（まわした おへや）：マス', cell, '→', r1, '／ しるしの ずれ', [round(mk[0] - x, 1), round(mk[1] - y, 1)], '／ ↑', kk['k0'], '→', k1)
    if not (r1 == cell and abs(mk[0] - x) < 3 and abs(mk[1] - y) < 3 and kk['d'] == [.5, -.5] and kk['up'] and k1 == kk['want']):
        bad.append(f'まわした おへやで 家具を うごかす：{cell} {r1} {mk} {[x, y]} {kk} {k1}')
    print('家具を うごかす：', ed['items'], '／ おさら', t1, '／ かさなる', t2, '／ ひっぱる', t3['plant'], '／ キー', l0, '→', l1, '／ もとに', t4, '／ おわり', end['bed'], went)
    line = await page.evaluate("() => !!(window.Act && Act.remote)")
    # メニューは メーターと 下の ボタンの 場所（2026-12-03 オーナーの 声）：おへやの わくの 大きさは かわらない・メニューの 下の はしは 前の ボタンの 下の はし・おへやは わく いっぱい
    if not (ed['stage'][0] == pre['stage'][0] and abs(ed['stage'][1] - pre['stage'][1]) <= 1 and abs(ed['barBottom'] - pre['bottom']) <= 1 and (ed['fill'] >= .9 or ed['k1'])):
        errors.append(f'家具を うごかす メニューの 場所が ちがいます：{pre} → {ed["stage"]} {ed["raw"]} {ed["barBottom"]} {ed["fill"]}')
    if not (ed['on'] and ed['busy'] and ed['dock'] and ed['grid'] and ed['z'] == 0 and ed['bar'] and ed['clear'] and ed['zoomBtn'] == 'none' and ed['rotBtn'] == 'none' and ed['items'] == ['ラグ', 'ベッド', 'おさら', 'うえき', 'ライト']
            and ed['hit'] and ed['reset'] and ed['place'] is None and sel[0] == 'bowl' and 'おさら' in sel[1] and sel[2]
            and t1 == [2.5, n - 1] and t2[0] == [2.5, n - 1] and 'かさなる' in t2[1]
            and mid['mark'] and mid['sel'] == 'plant' and mid['drag'] and t3['plant'] == [n - 1.5, n - 1] and t3['mark'] and t3['keys'] == 'bed,bowl,lamp,plant,rug'
            and (line or (t3['saved'] and t3['saved'].get('place', {}).get('plant') == [n - 1.5, n - 1]))
            and l1 == [l0[0] - .5, l0[1] - .5] and t4 == [None, True]
            and not end['on'] and not end['busy'] and not end['dock'] and end['grid'] and end['bar'] and not end['cls'] and end['mid'] and end['rotBtn'] != 'none' and bedc and end['bed'] == bedc and end['want']
            and abs(end['BED'][0] - end['want']['x']) < .01 and went == [True, 'down']):
        bad.append(f'家具を うごかす：{ed} {sel} {t1} {t2} {mid} {t3} {l0} {l1} {t4} {end} {went}')
    if bad:
        errors.append('ななめの おへやが ちがいます：' + ' / '.join(bad))


# 共有の メニューの まね（iPhone の「ファイルに保存」など。ヘッドレスの Chromium には ない）：わたした ファイルは window.__shared に、
# window.__abort で「とじた」
MOVE_SHARE_JS = '''() => { window.__shared = []; window.__abort = false;
  Object.defineProperty(navigator, 'canShare', { configurable:true, value:d => !!(d && d.files && d.files.length) });
  Object.defineProperty(navigator, 'share', { configurable:true, value:async d => {
    if (window.__abort){ const e = new Error('abort'); e.name = 'AbortError'; throw e; }
    const f = d.files[0]; window.__shared.push({ name:f.name, type:f.type, text:await f.text() }); } }); }'''
MOVE_UNSHARE_JS = "() => { delete navigator.canShare; delete navigator.share; }"
MOVE_SHEET_JS = '''() => { const s = document.getElementById('sheet'), m = s.querySelector('#mvMsg');
  return { text:s.innerText, ta:s.querySelectorAll('textarea').length, save:!!s.querySelector('#mvSave'), file:!!s.querySelector('#mvFile'),
           msg:m ? m.textContent : null, err:(s.querySelector('.mverr') || {}).textContent || '', confirm:(s.querySelector('.confirm') || {}).innerText || '' }; }'''


def move_code(st, v=2):
    """引っこしファイルの 中身（引っこしコード。UCHINOKO1 は 前の 形＝長さなし）"""
    import base64
    b = base64.b64encode(json.dumps(st, ensure_ascii=False).encode()).decode()
    return f'UCHINOKO2:{len(b)}:{b}' if v == 2 else f'UCHINOKO1:{b}'


def move_file(text, name='uchinoko-hikkoshi.txt'):
    return {'name': name, 'mimeType': 'text/plain', 'buffer': text.encode()}


async def move_checks(page, snap, errors, args):
    """引っこし・バックアップ（2026-12-03：ファイルだけ。コードを 出して コピーする・貼りつける 道は なくした＝オーナー決定）：
    シートに コードの 箱・コピー・貼りつけが ない・「ファイルで保存」（ダウンロード＝「保存しました」と 言いきらない〈点検 1〉／
    共有の メニュー＝「保存しました」／とじた＝「とりやめました」）・ダウンロードした ファイルを そのまま 読める・
    LINEの 中で 共有の メニューも ない ときは ボタンを 出さずに そう 書く・ファイルで 受け取る（ちがう ファイルの わけ・
    同じ ファイルを もう一度 えらんでも 読む〈点検 8〉・切れた ファイル・べつの 子の ファイルは たしかめてから）・前の 形（UCHINOKO1）も 読める・
    ほぞんできなかった ポップアップに「ファイルで保存」。ホーム画面版と LINE版（ゲスト）。子は かえない（たしかめで「やめる」）"""
    bad = []

    def want(cond, label, info=None):
        if not cond:
            bad.append(label + ('' if info is None else '  ' + json.dumps(info, ensure_ascii=False, default=str)[:300]))

    name0 = await page.evaluate('S.pet.name')
    await page.evaluate('openMove()'); await page.wait_for_timeout(450)
    await snap('move')
    g = await page.evaluate(MOVE_SHEET_JS)
    want(g['ta'] == 0 and g['save'] and g['file'] and 'コピー' not in g['text'] and '貼りつけ' not in g['text'],
         'シートに コードの 箱・コピー・貼りつけが なく「ファイルで保存」と「ファイルからえらぶ」が ある', g)
    # ダウンロード（共有の メニューが ない ブラウザ）：保存できたかは わからない
    async with page.expect_download() as dl:
        await page.click('#mvSave')
    d = await dl.value
    body = open(await d.path(), encoding='utf-8').read()
    await page.wait_for_timeout(200)
    g = await page.evaluate(MOVE_SHEET_JS)
    back = await page.evaluate("t => { const r = readMoveCode(t); return r.st ? [r.st.pet.name, r.st.created === S.created] : r.reason; }", body)
    want(d.suggested_filename == 'uchinoko-hikkoshi.txt' and body.startswith('UCHINOKO2:') and back == [name0, True],
         'ダウンロードした ファイル（uchinoko-hikkoshi.txt）を そのまま 読める', [d.suggested_filename, body[:24], back])
    want('ダウンロードを はじめました' in (g['msg'] or '') and '保存しました' not in (g['msg'] or ''), 'ダウンロードの ときは「保存しました」と 言いきらない', g['msg'])
    await snap('move_downloaded')
    # 受け取り：ちがう ファイル → わけ（同じ ファイルを もう一度 えらんでも）。切れた ファイル。べつの 子の ファイル → たしかめ（やめる）
    errs = []
    for f in ['これは ちがう ファイル', 'これは ちがう ファイル']:
        await page.evaluate("() => { const e = document.querySelector('#sheet .mverr'); if (e) e.remove(); }")
        await page.set_input_files('#mvFile', files=[move_file(f)]); await page.wait_for_timeout(400)
        errs.append((await page.evaluate(MOVE_SHEET_JS))['err'])
    want('引っこしファイルでは ないみたい' in errs[0] and errs[1] == errs[0], 'ちがう ファイルの わけ（同じ ファイルを もう一度 えらんでも 読む）', errs)
    await snap('move_err')
    other = sample_state()
    other['pet']['name'] = 'こむぎ'
    other['created'] -= 30 * 864e5
    await page.set_input_files('#mvFile', files=[move_file(move_code(other)[:-200], 'a.txt')]); await page.wait_for_timeout(400)
    g = await page.evaluate(MOVE_SHEET_JS)
    want('途中で 切れています' in g['err'], '切れた ファイルの わけ', g['err'])
    await page.set_input_files('#mvFile', files=[move_file(move_code(other))]); await page.wait_for_timeout(400)
    g = await page.evaluate(MOVE_SHEET_JS)
    want('こむぎ' in g['confirm'] and 'ファイルの' in g['confirm'] and not g['err'], 'べつの 子の ファイルは たしかめてから（ファイルの こむぎに 置きかわる）', g)
    await snap('move_confirm')
    await page.click('#mvNo'); await page.wait_for_timeout(400)
    r1 = await page.evaluate("t => { const r = readMoveCode(t); return r.st ? r.st.pet.name : r.reason; }", move_code(other, 1))
    want(await page.evaluate('S.pet.name') == name0 and r1 == 'こむぎ', '「やめる」で いまの子の まま・前の 形（UCHINOKO1）の ファイルも 読める', r1)
    # 共有の メニュー（iPhone の「ファイルに保存」など）
    await page.evaluate(MOVE_SHARE_JS)
    await page.evaluate('openMove()'); await page.wait_for_timeout(450)
    await page.click('#mvSave'); await page.wait_for_timeout(300)
    sh = await page.evaluate('window.__shared')
    g = await page.evaluate(MOVE_SHEET_JS)
    want(len(sh) == 1 and sh[0]['name'] == 'uchinoko-hikkoshi.txt' and sh[0]['type'] == 'text/plain' and sh[0]['text'].startswith('UCHINOKO2:') and '保存しました' in (g['msg'] or ''),
         '共有の メニューで わたすと「保存しました」', [[[x['name'], x['type'], x['text'][:20]] for x in sh], g['msg']])
    await snap('move_saved')
    await page.evaluate('window.__abort = true')
    await page.click('#mvSave'); await page.wait_for_timeout(300)
    g = await page.evaluate(MOVE_SHEET_JS)
    want('とりやめました' in (g['msg'] or ''), '共有の メニューを とじたら「とりやめました」', g['msg'])
    await page.evaluate('closeSheet()'); await page.wait_for_timeout(350)
    # LINEの 中（LIFF・トークの リンク）は ダウンロードが つかえない：共有の メニューも ないなら ボタンを 出さずに そう 書く（受け取りは できる）
    await page.evaluate(MOVE_UNSHARE_JS)
    await page.evaluate("() => { window.__mil = moveInLine; moveInLine = () => true; }")
    await page.evaluate('openMove()'); await page.wait_for_timeout(450)
    g = await page.evaluate(MOVE_SHEET_JS)
    r = await page.evaluate("saveMoveFile('UCHINOKO2:1:x')")
    want(not g['save'] and g['file'] and '保存できません' in (g['msg'] or ''), 'LINEの 中で 共有の メニューも ない ときは ボタンを 出さない', g)
    want(r == 'unavailable', 'LINEの 中では ダウンロードに たよらない', r)
    await snap('move_off')
    await page.evaluate('closeSheet()'); await page.wait_for_timeout(350)
    await page.evaluate(MOVE_SHARE_JS)
    await page.evaluate('openMove()'); await page.wait_for_timeout(450)
    g = await page.evaluate(MOVE_SHEET_JS)
    await page.evaluate('closeSheet()'); await page.wait_for_timeout(350)
    await page.evaluate(MOVE_UNSHARE_JS)
    await page.evaluate("() => { moveInLine = window.__mil; }")
    want(g['save'], 'LINEの 中でも 共有の メニューが あれば ボタンを 出す', g)
    # ほぞんできなかった ポップアップ：その場で「ファイルで保存」（前は「引っこし・バックアップ」へ あんない）
    await page.evaluate("() => { Persist.failNoticed = false; Persist.failNotice(); }"); await page.wait_for_timeout(600)
    await snap('failnotice')
    g = await page.evaluate("() => { const c = document.querySelector('.levelup .card'); return c ? { text:c.innerText, save:!!c.querySelector('#fnSave') } : null; }")
    want(g and g['save'] and 'コピー' not in g['text'], 'ほぞんできなかった ポップアップに「ファイルで保存」', g)
    if g:
        await page.click('.levelup [data-close]'); await page.wait_for_timeout(500)
    print('引っこし（ファイルだけ）：', 'ok' if not bad else bad)
    errors.extend('引っこし：' + b for b in bad)


async def view_checks(page, snap, errors):
    """おへやの 見え方（2026-12-03 オーナーの 声）：ズームは ぜんたい → 中 → ちかく の 3だんかいで「中」が はじめ（前の 形の おぼえは 読まない）、
    回転ボタン（左・右に 90° ずつ。かべは 奥の 2まい・うちのこと 家具は 同じ マス・4回で もとに もどる・おせわの とちゅうは まわさない・
    まどが 見えない 向きでは まどの 外を 見に 行かない）"""
    bad = []
    await page.evaluate("() => { clearTimeout(idleT); window.__idle = window.idleTick; window.idleTick = () => {}; Pet.wake(); Pet.stopGesture(); Pet.setPose('sit'); Pet.tok++; Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); }")
    keep = await page.evaluate("() => ({ z: localStorage.getItem('uchinoko-biyori:room-zoom'), r: Room.r, mid: Room.mid, zz: Room.z })")
    # 前の 形（数だけ）の おぼえ → 読まずに「中」から
    st = await page.evaluate("() => { localStorage.setItem('uchinoko-biyori:room-zoom', '0.00'); Room.loadZoom(); Room.camera(0); return { mid: Room.mid, m: Room.midZ(), w: Room.wholeStep(), st: Room.stageOf(), k: Room.k, kf: Room.fitK(), hid: document.querySelector('#zoomBtn').hidden, H: stage.clientHeight, top: world.getBoundingClientRect().top - stage.getBoundingClientRect().top + Room.bounds().y0 * Room.k, bot: world.getBoundingClientRect().top - stage.getBoundingClientRect().top + Room.bounds().y1 * Room.k }; }")
    has_mid = st['m'] is not None
    if not st['mid'] or st['st'] != (1 if has_mid else 0):
        bad.append(f'はじめが 中で ない：{st}')
    if has_mid and not (st['k'] > st['kf'] + .05 and st['k'] < .95 and st['top'] >= 0 and st['bot'] <= st['H']):
        bad.append(f'中の 大きさ：{st}')
    await snap('view_mid')
    # 虫めがねの だんかい（2026-12-03 オーナーの 声「遠と 中が あまり かわらない」）：「中」が ぜんたいの 1.45倍に とどかない ときは ぜんたいを とばして 中 ⇔ ちかく
    skip = has_mid and not st['w']
    seq = []
    for _ in range(3 if has_mid and not skip else 2):
        await page.click('#zoomBtn'); await page.wait_for_timeout(500)
        seq.append(await page.evaluate("() => [Room.stageOf(), localStorage.getItem('uchinoko-biyori:room-zoom'), document.querySelector('#zoomBtn').getAttribute('aria-label'), document.querySelector('#zoomBtn').getAttribute('aria-pressed')]"))
    want = ([[2, 'z1.00', 'ひいて 見る', 'true'], [1, 'm', 'ちかくで 見る', 'false']] if skip
            else [[2, 'z1.00', 'おへや ぜんたいを 見る', 'true'], [0, 'z0.00', 'ちかくで 見る', 'false'], [1, 'm', 'もっと ちかくで 見る', 'false']] if has_mid
            else [[2, 'z1.00', 'おへや ぜんたいを 見る', 'true'], [0, 'z0.00', 'ちかくで 見る', 'false']])
    if seq != want:
        bad.append(f'虫めがねの 順：{seq}（とばす {skip}）')
    # おへやの ひろさを かえて：だんかいの あいだの 倍率の 差は どれも 1.3 以上（「中」が ある とき）・とばす ときも 2本の 指の ぜんたい（z 0）から 虫めがねで「中」へ もどれる
    steps = await page.evaluate("""() => { const n0 = Room.n, out = [];
      for (const n of [5, 6, 7, 8]){ Room.n = n; Room.layout(); const kf = Room.fitK(), m = Room.midZ(), w = Room.wholeStep(); Room.setZoom(1, 0);
        const ks = [Room.k]; for (let i = 0; i < 3; i++){ Room.stepZoom(); Room.camera(0); ks.push(Room.k); }
        Room.setZoom(0, 0); Room.stepZoom(); Room.camera(0);
        out.push({ n, kf, m, w, ratio: m == null ? null : (kf + (1 - kf) * m) / kf, ks, back: [Room.mid, Room.stageOf()] }); }
      Room.n = n0; Room.layout(); Room.loadZoom(); Room.camera(0); return out; }""")
    for x in steps:
        ks = x['ks']; r = [max(ks[i], ks[i + 1]) / min(ks[i], ks[i + 1]) for i in range(3)]
        if x['m'] is None:
            ok = x['w'] and abs(ks[0] - 1) < 1e-3 and abs(ks[1] - x['kf']) < 1e-3 and abs(ks[2] - 1) < 1e-3
        else:
            ok = (x['w'] == (x['ratio'] >= 1.45) and min(r[:2 if x['w'] else 3]) >= 1.3 and x['back'] == [True, 1]
                  and (abs(ks[1] - x['kf']) < 1e-3 if x['w'] else ks[1] > x['kf'] * 1.05 and abs(ks[2] - 1) < 1e-3))
        if not ok:
            bad.append(f'虫めがねの だんかい（{x["n"]}×{x["n"]}）：{x} {r}')
    re = await page.evaluate("() => { Room.loadZoom(); return [Room.mid, Room.z]; }")
    if re != ([True, 0] if has_mid else [False, 0]):
        bad.append(f'おぼえた ズーム：{re}')
    # 回転
    info = """() => { const s = stage.getBoundingClientRect(), p = Pet.el.getBoundingClientRect(), c = Room.cell(Pet.x, Pet.y), n = Room.n, b = Room.pt(1, n - 1.5),
      bowl = world.querySelector('.bowl'), vis = ['wallL','wallR','wallC','wallD'].filter(id => !document.getElementById(id).hidden),
      cls = ['wallL','wallR','wallC','wallD'].map(id => { const e = document.getElementById(id); return e.classList.contains('wl') ? 'L' : e.classList.contains('wr') ? 'R' : '-'; }).join('');
      return { r: Room.r, vis, cls, u: +c.u.toFixed(2), v: +c.v.toFixed(2), x: +Pet.x.toFixed(2), y: +Pet.y.toFixed(2), saved: localStorage.getItem('uchinoko-biyori:room-rot'),
        inside: p.left >= s.left - 1 && p.right <= s.right + 1 && p.top >= s.top - 1 && p.bottom <= s.bottom + 1,
        bowl: Math.abs(parseFloat(bowl.style.left) - b.x) < .01 && Math.abs(parseFloat(bowl.style.top) - b.y) < .01 && Math.abs(BOWL.x - b.x) < .01,
        rot: getComputedStyle(world).getPropertyValue('--rot').trim(), win: IDLE.find(i => i.id === 'win').w({ tod:'day' }) }; }"""
    await page.evaluate("() => { Pet.x = Room.pt(1.5, 2.5).x; Pet.y = Room.pt(1.5, 2.5).y; Pet.apply(); }")
    a0 = await page.evaluate(info)
    CLS = ['LR--', '-LR-', '--LR', 'R--L']
    seen = [a0]
    for i in range(4):
        await page.click('#rotL'); await page.wait_for_timeout(450)
        a = await page.evaluate(info); seen.append(a)
        if i in (0, 1):
            await snap(f'view_rot{a["r"]}')
    for a in seen:
        r = a['r']
        if not (a['cls'] == CLS[r] and len(a['vis']) == 2 and a['u'] == 1.5 and a['v'] == 2.5 and a['inside'] and a['bowl'] and a['rot'] == str(r) and (a['win'] > 0) == (r in (0, 3))):
            bad.append(f'回転 {r}：{a}')
    if [a['r'] for a in seen] != [(a0['r'] + i) % 4 for i in range(5)] or seen[4]['x'] != a0['x'] or seen[4]['y'] != a0['y'] or seen[1]['saved'] != str(seen[1]['r']):
        bad.append(f'回転の 順：{[(a["r"], a["x"], a["y"], a["saved"]) for a in seen]}')
    await page.click('#rotR'); await page.wait_for_timeout(450)
    r1 = await page.evaluate('() => Room.r')
    await page.evaluate('() => { Pet.busy = true; }')
    await page.click('#rotL'); await page.wait_for_timeout(450)
    r2 = await page.evaluate('() => { Pet.busy = false; return Room.r; }')
    await page.click('#rotL'); await page.wait_for_timeout(450)
    r3 = await page.evaluate('() => Room.r')
    if not (r1 == (a0['r'] + 3) % 4 and r2 == r1 and r3 == a0['r']):
        bad.append(f'右まわり・おせわの とちゅう：{r1} {r2} {r3}')
    # あるいている とちゅうに まわす → その場で とまって すわる
    walk = await page.evaluate("async () => { Pet.el.style.transition = ''; const p = Room.pt(Room.n - 1, 1); Pet.moveTo(p.x, p.y, .6, 'stand'); await new Promise(r => setTimeout(r, 300)); Room.turn(1); await new Promise(r => setTimeout(r, 600)); const c = Room.cell(Pet.x, Pet.y); const o = { pose: Pet.pose, u: c.u, v: c.v, r: Room.r }; Room.turn(-1); await new Promise(r => setTimeout(r, 500)); return o; }")
    if not (walk['pose'] == 'sit' and abs(walk['u'] - (await page.evaluate('() => Room.n')) + 1) < .01 and abs(walk['v'] - 1) < .01):
        bad.append(f'あるいている とちゅうの 回転：{walk}')
    # ズーム・回転の あいだ #world に transition・animation を つかわない（2026-12-03 オーナーの 動画：iPhone の Safari で その あいだ 家具が 消えた）。
    # 1コマずつ うごいて（とちゅうの 大きさが ある・もどらない）、おわったら ねらいの 大きさ・opacity は もとどおり
    glide = await page.evaluate("""async () => {
      const fr = () => new Promise(r => requestAnimationFrame(r)), cs = () => getComputedStyle(world);
      const anim = () => world.getAnimations().length + (cs().transitionDuration.split(',').some(x => parseFloat(x) > 0) ? 1 : 0) + (cs().animationName !== 'none' ? 1 : 0) + (cs().willChange !== 'auto' ? 1 : 0);
      Room.setZoom(0, 0); const k0 = Room.scale();
      Room.setZoom(1); let n = anim(); const ks = [];
      for (let i = 0; i < 12; i++){ await fr(); n += anim(); ks.push(Room.scale()); }
      await new Promise(r => setTimeout(r, 420)); const k1 = Room.scale(), cam = Room.camR;
      Room.turn(1); let m = anim(); const os = [];
      for (let i = 0; i < 12; i++){ await fr(); m += anim(); os.push(+cs().opacity); }
      await new Promise(r => setTimeout(r, 400));
      const end = { op: world.style.opacity, o: +cs().opacity, cam, fade: Room.fadeR };
      Room.turn(-1); await new Promise(r => setTimeout(r, 450));
      return { k0, k1, k: Room.k, n, m, mid: ks.filter(k => k > k0 + .01 && k < k1 - .01).length, mono: ks.every((k, i) => !i || k >= ks[i - 1] - 1e-6), dim: Math.min(...os), end }; }""")
    if not (glide['n'] == 0 and glide['m'] == 0 and (glide['k1'] - glide['k0'] < .05 or (glide['mid'] >= 3 and glide['mono'])) and abs(glide['k1'] - glide['k']) < .002
            and glide['dim'] < .5 and glide['end'] == {'op': '', 'o': 1, 'cam': 0, 'fade': 0}):
        bad.append(f'ズーム・回転の うごき（#world に transition を つかわない）：{glide}')
    # ボタン：さわれる 大きさ・かさならない・おへやの 中
    btn = await page.evaluate("""() => { const s = stage.getBoundingClientRect(), q = id => document.getElementById(id).getBoundingClientRect(), a = q('rotL'), b = q('rotR'), z = q('zoomBtn');
      return { size: [a.width, a.height, b.width, b.height], gap: b.left - a.right, zgap: z.left - b.right, inside: a.left >= s.left && b.right <= s.right && a.bottom <= s.bottom && b.bottom <= s.bottom,
        labels: [document.getElementById('rotL').getAttribute('aria-label'), document.getElementById('rotR').getAttribute('aria-label')] }; }""")
    if not (min(btn['size']) >= 44 and btn['gap'] >= 4 and btn['zgap'] >= 8 and btn['inside'] and btn['labels'] == ['おへやを 左に まわす', 'おへやを 右に まわす']):
        bad.append(f'回転ボタン：{btn}')
    print('おへやの 見え方：中', st['m'] and round(st['m'], 3), 'k', round(st['k'], 3), '／ 虫めがね', [x[0] for x in seq], '／ 回転', [a['cls'] for a in seen], '／ ボタン', btn['size'])
    await page.evaluate("""k => { if (k.z == null) { Room.mid = true; Room.z = 0; } else { localStorage.setItem('uchinoko-biyori:room-zoom', k.z); Room.loadZoom(); }
      Room.mid = k.mid; Room.z = k.zz; Pet.setPose('sit'); Pet.tok++; Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); window.idleTick = window.__idle; }""", keep)
    if bad:
        errors.append('おへやの 見え方（ズーム・回転）が ちがいます：' + ' / '.join(bad))


NO_TITLE_JS = "try{sessionStorage.setItem('uchinoko-biyori:title','1')}catch(e){}"   # タイトル画面を 出さない（見た しるしを 先に）

TITLE_STATE_JS = r'''(() => {
  const el = document.getElementById('title'), box = el.querySelector('.title-in').getBoundingClientRect();
  const pet = document.querySelector('#titlePet .pet-svg'), pr = pet ? pet.getBoundingClientRect() : null;
  const cs = getComputedStyle(el);
  return { on: typeof Title !== 'undefined' && Title.on, hidden: el.hidden, shown: !el.hidden && cs.display !== 'none' && +cs.opacity > .9,
    logo: el.querySelector('.title-logo').textContent, sub: document.getElementById('titleSub').textContent, name: S && S.pet ? S.pet.name : null,
    box: [Math.round(box.left), Math.round(box.top), Math.round(box.right), Math.round(box.bottom)], vw: innerWidth, vh: innerHeight,
    pet: pr ? [Math.round(pr.width), Math.round(pr.height)] : null, cover: el.getBoundingClientRect().width >= innerWidth && el.getBoundingClientRect().height >= innerHeight,
    top: (() => { const t = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return !!(t && t.closest('#title')); })(),
    modal: !!document.querySelector('.levelup'), queued: typeof Modal !== 'undefined' ? Modal.q.length : -1,
    wide: document.documentElement.scrollWidth > innerWidth, flag: sessionStorage.getItem('uchinoko-biyori:title'),
    onboard: !document.getElementById('onboard').hidden, pets: S && S.counts ? S.counts.pets : null,
    sheet: document.getElementById('sheetWrap').classList.contains('show') }; })()'''


# タイトル画面の あいだ（と アプリが はじまる 前）に WebGL の 入れものを 作って いないか（作るのは 重い ことが ある＝はじまりが おくれる。
# 3D の おへやの 下見は タイトルが おわって ひと息 ついてから。2026-12-04）。ページの はじめに 入れる
TITLE_GL_JS = ("{ const g = HTMLCanvasElement.prototype.getContext; window.__titleGL = [];"
               " HTMLCanvasElement.prototype.getContext = function(t, ...a){ if (/webgl/i.test(String(t))){ let early = true; try { early = Title.on || !Game.started; } catch(e){}"
               " if (early) __titleGL.push(String(t) + '@' + Math.round(performance.now())); } return g.call(this, t, ...a); }; }")


async def title_checks(browser, port, args, errors, shots, init=None, label=''):
    """タイトル画面（2026-12-03。オーナー決定「じどうで すすむ」）：ひらくと ロゴと うちのこ → じどうで おへやへ・タップで すぐ・
    読みなおしでは 出ない・ポップアップは おわるまで またせる・はじめての 人には 出ない。ここだけ 見た しるしを 入れない コンテキストで"""
    vw, vh = (int(x) for x in args.size.lower().split('x'))
    ctx = await browser.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=2, is_mobile=True, has_touch=True,
                                    timezone_id='Asia/Tokyo', locale='ja-JP', color_scheme='dark' if args.dark else 'light',
                                    service_workers='block')
    if args.line:
        await ctx.route('https://static.line-scdn.net/**', lambda r: r.abort())
    seed = ("if(!sessionStorage.getItem('smoke')){localStorage.setItem('uchinoko-biyori:v1', %s);sessionStorage.setItem('smoke','1')}"
            % json.dumps(json.dumps(sample_state())))
    url = f'http://127.0.0.1:{port}/'

    async def new_page(seeded=True):
        pg = await ctx.new_page()
        pg.on('pageerror', lambda e: errors.append(f'タイトル画面{label}: {e}'))
        pg.on('console', lambda m: errors.append('CSP: ' + m.text) if m.type == 'error' and 'Content Security Policy' in m.text else None)
        if init:
            await pg.add_init_script(init)
        await pg.add_init_script(TITLE_GL_JS)
        if seeded:
            await pg.add_init_script(seed)
        return pg

    # 1. ひらくと タイトル画面（画面いっぱい・ロゴ・うちのこ・ひとこと）。ポップアップは またせる
    #    見た目を 見る あいだは じどうで おわる タイマーを とめる（おそい 環境でも きえる とちゅうを 見ない）
    page = await new_page()
    await page.goto(url)
    await page.evaluate("clearTimeout(Title.t)")
    await page.wait_for_timeout(1500)
    a = await page.evaluate(TITLE_STATE_JS)
    path = os.path.join(args.out, f'{len(shots) + 1:02d}_title{label}.png')
    await page.screenshot(path=path); shots.append(path)
    for x in await page.evaluate(LOOKS_JS):
        errors.append(f'見た目（title{label}）：{x}')
    fits = a['box'][0] >= 0 and a['box'][1] >= 0 and a['box'][2] <= a['vw'] and a['box'][3] <= a['vh']
    if not (a['on'] and a['shown'] and a['cover'] and a['top'] and a['logo'] == 'うちのこ日和' and a['sub'] == f"{a['name']}が まっているよ"
            and a['pet'] and a['pet'][0] >= 120 and fits and not a['wide'] and not a['modal'] and a['flag'] == '1'):
        errors.append(f'タイトル画面{label}が ちがいます：{a}')
    # 1b. 画面の 高さが あとから かわっても 中身は うごかない（2026-12-03 オーナーの 動画：LINE は ひらいた すぐ あとに 下の セーフエリアの ぶん のびて、
    #     まんなか合わせの 中身が 一瞬 下へ ずれた）。はじめは まんなか（±1px）・のびても ちぢんでも 場所と 大きさは そのまま・おおいは 画面いっぱいの まま
    mid = abs((a['box'][1] + a['box'][3]) / 2 - a['vh'] / 2) <= 1.5
    moved = []
    for dh in (34, -60):
        await page.set_viewport_size({'width': vw, 'height': vh + dh}); await page.wait_for_timeout(250)
        r = await page.evaluate(TITLE_STATE_JS)
        if r['box'] != a['box'] or r['pet'] != a['pet'] or not r['cover'] or r['vh'] != vh + dh:
            moved.append({'dh': dh, 'box': r['box'], 'pet': r['pet'], 'cover': r['cover'], 'vh': r['vh']})
    await page.set_viewport_size({'width': vw, 'height': vh}); await page.wait_for_timeout(250)
    if not mid or moved:
        errors.append(f'タイトル画面{label}の 中身が 画面の 高さで うごきます：まんなか {mid} {a["box"]} → {moved}')
    # 2. タップで すぐ おわり、下の おへやには とどかない。またせていた ポップアップは その あと
    await page.touchscreen.tap(vw / 2, vh * .45)
    await page.wait_for_timeout(700)
    d = await page.evaluate(TITLE_STATE_JS)
    if not (not d['on'] and d['hidden'] and d['pets'] == a['pets'] and not d['sheet'] and (a['queued'] == 0 or d['modal'])):
        errors.append(f'タイトル画面{label}が タップで おわりません：{d}（またせた 数 {a["queued"]}）')
    await page.close()
    # 3. あたらしく ひらく（べつの タブ）と また 出て、じどうで おへやへ（1.6秒＋きえる 0.32秒）
    p2 = await new_page()
    await p2.goto(url)
    b0 = await p2.evaluate("Title.on")
    gone = await poll(p2, "document.getElementById('title').hidden", timeout=6000, step=50)
    took = round(await p2.evaluate('performance.now()') / 1000, 2)   # ページを ひらいてから（ひらく ぶんの 時間も 入る）
    b = await p2.evaluate(TITLE_STATE_JS)
    if not (b0 and gone and 1.8 <= took <= 4.5 and not b['on']):
        errors.append(f'タイトル画面{label}が じどうで おわりません：{took}秒 {b}')
    early = await p2.evaluate('window.__titleGL || []')
    if early:
        errors.append(f'タイトル画面{label}の あいだに WebGL の 入れものを 作って います（はじまりが おくれる）：{early}')
    # 4. 読みなおし（同じ タブ）では 出ない
    await p2.reload(); await p2.wait_for_timeout(500)
    c = await p2.evaluate(TITLE_STATE_JS)
    if c['on'] or not c['hidden']:
        errors.append(f'読みなおしで タイトル画面{label}が また 出ました：{c}')
    await p2.close()
    # 5. はじめての 人（セーブなし）には 出ない（はじめての 画面に ロゴが ある）
    await ctx.close()
    ctx = await browser.new_context(viewport={'width': vw, 'height': vh}, is_mobile=True, has_touch=True, timezone_id='Asia/Tokyo', locale='ja-JP',
                                    service_workers='block')   # セーブの ない あたらしい 端末
    if args.line:
        await ctx.route('https://static.line-scdn.net/**', lambda r: r.abort())
    p3 = await new_page(seeded=False)
    await p3.goto(url); await p3.wait_for_timeout(600)
    e = await p3.evaluate("() => ({ hidden: document.getElementById('title').hidden, on: Title.on, flag: sessionStorage.getItem('uchinoko-biyori:title'), "
                          "onboard: !document.getElementById('onboard').hidden, pet: !!S })")
    if not init and (not e['hidden'] or e['on'] or e['flag'] or not e['onboard'] or e['pet']):
        errors.append(f'はじめての 人に タイトル画面{label}が 出ました：{e}')
    await p3.close()
    # 6. スクリプトが うごく 前（JavaScript なしで まねる）：ページの いちばん 上の #title が はじめから 画面を おおう（地の 色だけ・中身は 出さない）
    #    ＝うしろの おへやが 一瞬 見えない（2026-12-03 オーナーの 声）。スクリプトが うごかない ままなら 5秒で きえる（titleSafe）
    await ctx.close()
    ctx = await browser.new_context(viewport={'width': vw, 'height': vh}, is_mobile=True, has_touch=True, java_script_enabled=False, service_workers='block')
    p4 = await ctx.new_page()
    await p4.goto(url); await p4.wait_for_timeout(300)
    # first：画面の 中身（#app）より 前に ある
    cover = """() => { const el = document.getElementById('title'), r = el.getBoundingClientRect(), cs = getComputedStyle(el), t = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
        return { first: !!(el.compareDocumentPosition(document.getElementById('app')) & Node.DOCUMENT_POSITION_FOLLOWING), top: !!(t && t.closest('#title')), full: r.width >= innerWidth && r.height >= innerHeight, vis: cs.visibility, op: +cs.opacity,
                 inner: getComputedStyle(el.querySelector('.title-in')).visibility, on: el.classList.contains('on'), hidden: el.hidden }; }"""
    f0 = await p4.evaluate(cover)
    await p4.wait_for_timeout(5600)
    f1 = await p4.evaluate(cover)
    if not (f0['first'] and f0['top'] and f0['full'] and f0['vis'] == 'visible' and f0['op'] == 1 and f0['inner'] == 'hidden' and not f0['on'] and not f0['hidden']
            and f1['vis'] == 'hidden' and not f1['top']):
        errors.append(f'タイトル画面{label}が はじめの 1コマから おおって いません：{f0} → {f1}')
    await p4.close()
    print(f'タイトル画面{label}：', {'ロゴ': a['logo'], 'ひとこと': a['sub'], 'うちのこ': a['pet'], 'わく': a['box']}, f'／じどうで {took}秒 ／ 読みなおし',
          '出ない' if c['hidden'] else '出た', '／ タップ', 'おわる' if d['hidden'] else 'のこる', '／ はじめて', '出ない' if e['hidden'] else '出た', '／ スクリプトの 前', 'おおう' if f0['top'] and f0['inner'] == 'hidden' else 'おおわない', '→ 5秒で', 'きえる' if f1['vis'] == 'hidden' else 'のこる')
    await ctx.close()


# ひらいた ときの タイトル画面と 3D の おへや（title3d_checks）：できごとを 時刻と こまの 数つきで おぼえる（ページの はじめに 入れる）。
# title.on・title.r3dw・title.out（その ときに 3D か・あしあと 3つの こさ paws・あしあとの アニメの 名前と はじまる 時刻 anim）／
# script（3D の ファイルを 読みはじめた。fin＝タイトルの 中身〈ロゴ・わ・ひとこと・あしあと 3つ〉の アニメが ぜんぶ おわって いる・paws）／
# gl（WebGL の 入れもの＝画面を とめる じゅんびの はじまり。fin・paws）／stage.r3d（3D に なった）／toast・say（文つき）・jump
T3D_JS = r"""(() => {
  const T = window.__t3 = { ev: [], n: 0 };
  const mark = (name, x) => T.ev.push(Object.assign({ name, t: Math.round(performance.now()), n: T.n }, x || {}));
  const tick = () => { T.n++; requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  const title = () => document.getElementById('title'), stage = () => document.getElementById('stage');
  const on = () => { try { return Title.on; } catch(e){ return null; } };
  const pawEls = () => [...title().querySelectorAll('.title-paws svg')];
  const fin = () => { try { return [...['.title-logo', '.title-ring', '.title-sub'].map(q => title().querySelector(q)), ...pawEls()].every(el => { const a = el.getAnimations(); return a.length > 0 && a.every(x => x.playState === 'finished'); }) && pawEls().length === 3; } catch(e){ return null; } };
  const paws = () => { try { return pawEls().map(p => +(+getComputedStyle(p).opacity).toFixed(2)); } catch(e){ return null; } };
  const anim = () => { try { return pawEls().map(p => { const cs = getComputedStyle(p); return cs.animationName + ' ' + cs.animationDelay; }); } catch(e){ return null; } };
  const add = DOMTokenList.prototype.add;
  DOMTokenList.prototype.add = function(...a){
    try {
      const t = title(), s = stage(), is = id => { const e = document.getElementById(id); return !!e && e.classList === this; };
      for (const c of a){
        if (t && t.classList === this && (c === 'on' || c === 'out' || c === 'r3dw')) mark('title.' + c, c === 'out' ? { r3d: !!s && s.classList.contains('r3d'), paws: paws(), anim: anim() } : null);
        else if (s && s.classList === this && c === 'r3d') mark('stage.r3d', { title: on() });
        else if (c === 'show' && (is('toast') || is('bubble'))) mark(is('toast') ? 'toast' : 'say', { text: document.getElementById(is('toast') ? 'toast' : 'bubble').textContent });
        else if (c === 'jump' && is('pet')) mark('jump');
      }
    } catch(e){}
    return add.apply(this, a);
  };
  const ap = Node.prototype.appendChild;
  Node.prototype.appendChild = function(n){ try { if (n && n.tagName === 'SCRIPT' && /room3d-/.test(n.src || '')) mark('script', { fin: fin(), title: on(), paws: paws() }); } catch(e){} return ap.call(this, n); };
  const g = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function(k, ...a){ try { if (/webgl/i.test(String(k))) mark('gl', { title: on(), fin: fin(), paws: paws() }); } catch(e){} return g.call(this, k, ...a); };
})();"""


async def title3d_checks(browser, port, args, errors, shots):
    """ひらいた ときの タイトル画面と 3D の おへや（2026-12-10。LINE版で 3D が 入って いる ページ。オーナーの 写真：3D を えらんで ある 端末で、タイトルが
    「ロゴだけ・うちのこは うっすら」の まま とまって 見えた＝出はじめた すぐ あとに 3D の じゅんびが 画面を とめて いた）。3D を えらんで ある 端末の まねで：
    A. 3D の じゅんび（ファイルを 読む・WebGL の 入れもの）は タイトルの 中身（ロゴ・うちのこ・ひとこと・あしあと 3つ）が ぜんぶ 出おわって から
       （2026-12-11 オーナーの 写真「あしあとが 1つ だけ」：のこり 2つを すすみぐあいで 出して いたので、じゅんびの あいだ 1つの まま とまって 見えた＝
       あしあとは 3つ とも 時間で 出す。3D を えらんで ある 端末は つめて 1.0秒で 3つ・えらんで いない 端末は いつもの 1.5秒）。
       3D が できて から タイトルが きえる（2D の おへやを はさまない）・いつもの ながさ（1.6秒）より みじかく ならない・あいさつは きえて から。
    B. 中身が 出おわる 前の タップ：すぐ おわる。3D の じゅんびは きえおわって から。
    C. こわれた ファイル：タイトルは いつもの ように おわり、2D の おへや。ひとことは タイトルが きえて から。えらんだ 見え方は そのまま。
    D. おそい ファイル：まつのは きまった ながさ まで（2.6秒）。こえたら 2D の おへやを 見せて、できたら 3D。まって いる あいだ、あしあとは 3つ とも 出て いる。
    E. 3D を えらんで いない 端末：なにも かわらない（しるしの クラスが つかない・いつもの ながさ・あしあとは いつもの 時刻に）。
    F. よるの ひとこと（21時から。ひらいて 3.5秒 あと）：タイトルを のこして いる あいだ・またせた あいさつの 前には 言わない（あいさつ → ひとこと の じゅん）。
    A〜E は ひるの 時刻に して ためす（よるに 走らせても よるの ひとことが まじらない）。F は ポップアップの 列を 空に して ためす（季節の イベントの 日でも 同じ）。
    iPhone の Safari の うごき（まだ はじまって いない アニメを 画面が とまって いる あいだ はじめない）は ここ（Chromium）では おこせない＝じゅんばんと 時刻を 見る"""
    sub = room3d_sub()
    if sub is None:
        return
    vw, vh = (int(x) for x in args.size.lower().split('x'))
    url = f'http://127.0.0.1:{port}/{sub}'
    bad = []

    async def open_page(pref=True, file=None, tap=None, hour=12, nopop=False):
        """file：None＝そのまま・'broken'＝こわれた 中身・数＝その ms だけ おくらせる。tap：タイトルが 出て から その ms あとに タップ。
        hour：アプリの 時計の 時（よるの ひとことは 21時から）。nopop：まって いる ポップアップを すてる"""
        ctx = await browser.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=2, is_mobile=True, has_touch=True,
                                        timezone_id='Asia/Tokyo', locale='ja-JP', color_scheme='dark' if args.dark else 'light', service_workers='block')
        await ctx.route('https://static.line-scdn.net/**', lambda r: r.abort())
        if file is not None:
            async def late(route):
                if file == 'broken':
                    return await route.fulfill(status=200, content_type='text/javascript', body='window.nope = 1;')
                await asyncio.sleep(file / 1000)
                await route.continue_()
            await ctx.route('**/room3d-*.js', late)
        # 多頭飼い（2026-12-14）：見本の 子は Lv20 を こえて いるので、はじめて ひらくと「いっしょに くらす 子を むかえられるよ」の ポップアップが 出る
        # （その あいだ よるの ひとことは まつ）。ここで 見るのは タイトルと 3D の じゅんばん＝もう 見た ことに する
        st = sample_state()   # firsts は ensureState が はじめに 作る 形（_init が ないと 作りなおして k2・k3 が きえる）に k2・k3 を 足す
        st['firsts'] = {'_init': True, 'meal': True, 'treat': True, 'play': True, 'pet': True, 'room': False, 'wear': {'scarf_tri': True}, 'k2': True, 'k3': True}
        keys = {'uchinoko-biyori:v1': json.dumps(st), 'uchinoko-biyori:room3d-gl': '1', 'uchinoko-biyori:room3d-hint': '2'}
        if pref:
            keys['uchinoko-biyori:room3d'] = '1'
        seed = "if(!sessionStorage.getItem('smoke')){const k=%s;for(const n in k)localStorage.setItem(n,k[n]);sessionStorage.setItem('smoke','1')}" % json.dumps(keys)
        pg = await ctx.new_page()
        pg.on('pageerror', lambda e: errors.append(f'タイトル画面と 3D: {e}'))
        pg.on('console', lambda m: errors.append('CSP: ' + m.text) if m.type == 'error' and 'Content Security Policy' in m.text else None)
        await pg.add_init_script(T3D_JS)
        await pg.add_init_script(seed)
        # load は またない：3D の ファイルを ページに 足すのは ひらいて 1.0秒ほど あと。その ときに まだ load の 前（フォントが おそい とき）だと、
        # その ファイルが とどく まで goto が もどらず（D は 4.5秒）、この あとの「タイトルが 出て から ◯秒 あと」の たしかめが ぜんぶ おくれる（2026-12-10 ダークの 回で 1回 おきた）
        await pg.goto(url, wait_until='domcontentloaded')
        await poll(pg, "() => typeof Title !== 'undefined' && typeof Game !== 'undefined' && (Title.on || !!Game.started)", 10000, step=20)
        await pg.evaluate("([h, nopop]) => { Clock.hour = () => h; if (nopop) Modal.q.length = 0; }", [hour, nopop])
        if tap is not None:
            await poll(pg, "() => typeof Title !== 'undefined' && Title.on", 10000, step=20)
            await pg.wait_for_timeout(tap)
            await pg.touchscreen.tap(vw / 2, vh * .45)
        return ctx, pg

    async def events(pg):
        ev = await pg.evaluate('window.__t3.ev')
        first = {}
        for e in ev:
            first.setdefault(e['name'], e)
        t0 = first.get('title.on', {}).get('t')
        at = lambda name: first[name]['t'] - t0 if name in first and t0 is not None else None
        return ev, first, at

    gone = "() => document.getElementById('title').hidden"
    st_js = ("() => ({ on: Room3D.on, busy: Room3D.busy, title: Title.on, hidden: document.getElementById('title').hidden, r3d: document.getElementById('stage').classList.contains('r3d'),"
             " mark: document.getElementById('title').classList.contains('r3dw'), pref: localStorage.getItem('uchinoko-biyori:room3d'),"
             " hold: !!Room3D.hold, late: Room3D.late.length, wide: document.documentElement.scrollWidth > innerWidth })")

    # A. ふつう：タイトルの うしろで 3D に なって から きえる
    ctx, pg = await open_page()
    ok = await poll(pg, gone, 40000, step=50)
    await pg.wait_for_timeout(1800)   # あいさつ（きえて から 0.82秒）と、しるしの かたづけ
    ev, f, at = await events(pg)
    a = await pg.evaluate(st_js)
    px = await pg.evaluate(R3D_PIXELS_JS) if a['on'] else None
    path = os.path.join(args.out, f'{len(shots) + 1:02d}_title3d_room.png')
    await pg.screenshot(path=path); shots.append(path)
    order = ['title.on', 'title.r3dw', 'script', 'gl', 'stage.r3d', 'title.out']
    seq = [at(k) for k in order]
    inorder = all(x is not None for x in seq) and all(seq[i] <= seq[i + 1] for i in range(len(seq) - 1))
    greet = [at('jump'), at('say')]
    full = [.8, .8, .8]   # あしあと 3つ とも 出おわって いる
    anim_a = (f.get('title.out') or {}).get('anim')
    script_a = (f.get('script') or {}).get('paws')
    # ファイルを 読みはじめる・画面を とめはじめる（gl）とき：中身の アニメは ぜんぶ おわり、あしあとは 3つ とも 出て いる。0.9秒より 前には はじめない（3つめは 0.65〜1.0秒）
    if not (ok and inorder and f['script']['fin'] is True and f['script']['title'] is True and f['script']['paws'] == full and seq[2] >= 900
            and f['gl']['title'] is True and f['gl']['fin'] is True and f['gl']['paws'] == full
            and f['stage.r3d']['title'] is True and f['title.out']['r3d'] is True and f['title.out']['paws'] == full and seq[5] >= 1550 and seq[5] - seq[4] >= 150
            and anim_a == ['titlePaw 0.35s', 'r3dPaw2 0.5s', 'r3dPaw3 0.65s']
            and all(g is not None and g >= seq[5] + 600 for g in greet) and f.get('say', {}).get('text') == 'おかえり！' and 'toast' not in f
            and a['on'] and not a['title'] and a['hidden'] and a['r3d'] and not a['mark'] and not a['hold'] and a['late'] == 0 and a['pref'] == '1' and not a['wide']
            and px and px['n'] >= 4):
        bad.append(f'A ふつう：じゅんばん {dict(zip(order, seq))} あいさつ {greet} できごと {[(e["name"], e["t"] - (f.get("title.on") or e)["t"]) for e in ev]} {f.get("script")} {f.get("gl")} {f.get("title.out")} ようす {a} 画素 {px}')
    took_a = seq[5]
    await ctx.close()

    # B. 中身が 出おわる 前に タップ：すぐ おわる・3D の じゅんびは きえおわって から・できたら 3D
    ctx, pg = await open_page(tap=150)
    ok = await poll(pg, gone, 10000, step=50)
    on3d = await poll(pg, '() => Room3D.on', 40000)
    ev, f, at = await events(pg)
    b = await pg.evaluate(st_js)
    if not (ok and on3d and at('title.out') is not None and at('title.out') <= 1200 and at('script') is not None and at('script') >= at('title.out') + 300
            and at('gl') >= at('script') and f['gl']['title'] is False and b['on'] and b['r3d'] and b['hidden'] and 'toast' not in f):
        bad.append(f'B タップ：{[(e["name"], e["t"] - f["title.on"]["t"]) for e in ev] if "title.on" in f else ev} ようす {b}')
    await ctx.close()

    # C. こわれた ファイル：タイトルは いつもの ように おわる・2D の おへや・ひとことは きえて から・えらんだ 見え方は そのまま
    ctx, pg = await open_page(file='broken')
    ok = await poll(pg, gone, 15000, step=50)
    await pg.wait_for_timeout(900)
    ev, f, at = await events(pg)
    c = await pg.evaluate(st_js)
    path = os.path.join(args.out, f'{len(shots) + 1:02d}_title3d_broken.png')
    await pg.screenshot(path=path); shots.append(path)
    for x in await pg.evaluate(LOOKS_JS):
        errors.append(f'見た目（title3d_broken）：{x}')
    if not (ok and at('title.out') is not None and 1550 <= at('title.out') <= 3200 and 'stage.r3d' not in f and 'gl' not in f and f['title.out']['r3d'] is False
            and f.get('toast', {}).get('text') == '3D の おへやを よみこめませんでした' and at('toast') >= at('title.out') + 300
            and not c['on'] and not c['r3d'] and c['hidden'] and c['pref'] == '1' and not c['hold']):
        bad.append(f'C こわれた ファイル：{[(e["name"], e["t"] - f["title.on"]["t"], e.get("text")) for e in ev] if "title.on" in f else ev} ようす {c}')
    await ctx.close()

    # D. おそい ファイル（4.5秒）：まつのは 2.6秒まで → 2D の おへや → できたら 3D。まって いる あいだ タイトルは ぜんぶ 出て いる（あしあとも 3つ とも。
    #    2026-12-11 オーナーの 写真＝まって いる あいだ あしあとが 1つ だけ だった）
    ctx, pg = await open_page(file=4500)
    await poll(pg, "() => typeof Title !== 'undefined' && Title.on", 10000, step=20)
    await pg.wait_for_timeout(1500)
    w = await pg.evaluate("() => ({ on: Title.on, ops: ['.title-logo', '.title-ring', '.title-sub', '.title-paws svg:nth-child(1)', '.title-paws svg:nth-child(2)', '.title-paws svg:nth-child(3)']"
                          ".map(q => +(+getComputedStyle(document.querySelector('#title ' + q)).opacity).toFixed(2)) })")
    path = os.path.join(args.out, f'{len(shots) + 1:02d}_title3d_wait.png')
    await pg.screenshot(path=path); shots.append(path)
    ok = await poll(pg, gone, 15000, step=50)
    d0 = await pg.evaluate(st_js)
    on3d = await poll(pg, '() => Room3D.on', 40000)
    ev, f, at = await events(pg)
    d = await pg.evaluate(st_js)
    if not (w['on'] and w['ops'] == [1, 1, 1, .8, .8, .8] and ok and at('title.out') is not None and 2500 <= at('title.out') <= 4200 and f['title.out']['r3d'] is False and f['title.out']['paws'] == full
            and not d0['on'] and not d0['r3d'] and on3d and at('gl') > at('title.out') and d['on'] and d['r3d'] and 'toast' not in f):
        bad.append(f'D おそい ファイル：まって いる あいだ {w} {[(e["name"], e["t"] - f["title.on"]["t"]) for e in ev] if "title.on" in f else ev} きえた とき {d0} さいご {d}')
    await ctx.close()

    # E. 3D を えらんで いない 端末：しるしの クラスは つかない・いつもの ながさ・3D の ファイルを 読まない
    ctx, pg = await open_page(pref=False)
    ok = await poll(pg, gone, 15000, step=50)
    ev, f, at = await events(pg)
    e = await pg.evaluate(st_js)
    anim_e = (f.get('title.out') or {}).get('anim')
    if not (ok and 'title.r3dw' not in f and 'script' not in f and anim_e == ['titlePaw 0.35s', 'titlePaw 0.75s', 'titlePaw 1.15s'] and at('title.out') is not None and 1550 <= at('title.out') <= 3200
            and not e['on'] and not e['mark'] and e['pref'] is None):
        bad.append(f'E 2D の まま：{[(x["name"], x["t"] - f["title.on"]["t"]) for x in ev] if "title.on" in f else ev} あしあと {anim_e} ようす {e}')
    await ctx.close()

    # F. よるの ひとこと：タイトルを のこして いる あいだ（ファイルを 0.9秒 おくらせて、ひらいて 3.5秒 あとに まだ タイトルか きえた すぐ あとに なる ように。
    #    ファイルを 読みはじめるのは ひらいて 1.0秒ほど あと＝とどくのは 1.9秒ごろ・まつ 上限の 2.6秒より 前）は またせる。
    #    あいさつ（おかえり！）が 先・その あと ひと息 おいて「もうすぐ きょうが おわるよ」。どちらも タイトルが きえて から
    ctx, pg = await open_page(file=900, hour=21, nopop=True)
    ok = await poll(pg, gone, 40000, step=50)
    line = 'もうすぐ きょうが おわるよ'
    said = await poll(pg, "() => window.__t3.ev.some(e => e.name === 'say' && e.text === %s)" % json.dumps(line), 30000, step=100)
    ev, f, at = await events(pg)
    t0 = f['title.on']['t'] if 'title.on' in f else 0
    says = [(e.get('text'), e['t'] - t0) for e in ev if e['name'] == 'say']
    out = at('title.out')
    nudge = next((x for x in says if x[0] == line), None)
    if not (ok and said and out is not None and nudge and says[0][0] == 'おかえり！' and says[0][1] >= out + 600
            and nudge[1] >= says[0][1] + 1000 and at('jump') is not None and at('jump') >= out + 600):
        bad.append(f'F よるの ひとこと：タイトルが きえはじめる {out} ふきだし {says} ジャンプ {at("jump")} できごと {[(e["name"], e["t"] - t0) for e in ev]}')
    night = [out] + says[:1] + [nudge]
    await ctx.close()

    if bad:
        errors.append('ひらいた ときの タイトル画面と 3D の おへやが ちがいます：' + ' / '.join(bad))
    print('タイトル画面と 3D：', {'じゅんばん': dict(zip(order, seq)), 'ファイルを 読みはじめる ときの あしあと': script_a, 'あしあとの アニメ': anim_a, 'タイトルが きえはじめる': took_a, 'あいさつ': greet},
          '／ よるの ひとこと（タイトルが きえはじめる・あいさつ・ひとこと）', night, '／ タップ・こわれた ファイル・おそい ファイル・2D の まま・よるの ひとこと', 'NG' if bad else 'OK')


def room3d_sub():
    """3D の おへや（build.sh の ROOM3D_LINE）が 入っている LINE版の ページ：''＝3ページ とも（1）・'dev/'＝開発用だけ（dev）・None＝入っていない（0）"""
    def has(sub):
        f = os.path.join(ROOT, 'src', 'out', 'line', sub, 'index.html')
        return os.path.isfile(f) and b'\nconst Room3D = ' in open(f, 'rb').read()
    return '' if has('') else 'dev/' if has('dev/') else None


R3D_STATE_JS = r"""() => { const st = document.getElementById('stage'), s = st.getBoundingClientRect(), p = Pet.el.getBoundingClientRect(), o = Room3D.o, t = document.getElementById('toast'),
    tip = document.getElementById('r3dHint'), tr = tip.getBoundingClientRect(), mb = document.getElementById('menuBtn').getBoundingClientRect(), R = v => Math.round(v),
    row = document.querySelector('#sheet #m3d'), sw = row && row.querySelector('.nsw'), sr = sw && sw.getBoundingClientRect(), prev = row && row.previousElementSibling;
  return { on: Room3D.on, busy: Room3D.busy, ok: Room3D.ok, cls: st.classList.contains('r3d'), cv: st.querySelectorAll('.r3d-canvas').length, pref: localStorage.getItem('uchinoko-biyori:room3d'), hintLv: localStorage.getItem('uchinoko-biyori:room3d-hint'),
    gl: Room3D.gl, glKey: localStorage.getItem('uchinoko-biyori:room3d-gl'), glN: (window.__r3gl || []).length, glEarly: (window.__r3gl || []).filter(x => x.early).length,
    open: document.getElementById('sheetWrap').classList.contains('open'), oldBtn: !!document.querySelector('#r3dBtn, .r3dbtn'),
    sw: sw ? { checked: sw.getAttribute('aria-checked'), off: sw.disabled, role: sw.getAttribute('role'), label: sw.getAttribute('aria-label'), title: row.querySelector('b').textContent, small: row.querySelector('small').textContent,
               box: [R(sr.left), R(sr.top), R(sr.width), R(sr.height)], after: prev ? prev.id || prev.className : '', above: !!row.nextElementSibling && row.nextElementSibling.id === 'menuBtns',
               top: (e => !!e && !!e.closest('#m3d .nsw'))(document.elementFromPoint(sr.left + sr.width / 2, sr.top + sr.height / 2)) } : null,
    stage: [R(s.width), R(s.height)], menu: R(mb.left + mb.width / 2),
    tip: tip.hidden ? null : { text: tip.textContent, box: [R(tr.left - s.left), R(tr.top - s.top), R(tr.right - s.left), R(tr.bottom - s.top)], tail: R(tr.right - parseFloat(tip.style.getPropertyValue('--r3d-tail')) - 6) },
    toast: t.classList.contains('show') ? t.textContent : '', toasts: window.__toasts || [],
    pet: [R(p.left - s.left + p.width / 2), R(p.top - s.top + p.height / 2), R(p.width)], mid: o ? [R(o.mid.x), R(o.mid.y)] : null,
    art: getComputedStyle(document.getElementById('petArt')).display, wall: getComputedStyle(document.getElementById('wallL')).display, tf: document.getElementById('world').style.transform,
    ik: document.getElementById('bubble').style.getPropertyValue('--ik'),
    view: Room3D.api ? (v => ({ q: v.quarter, az: +v.az.toFixed(3), el: +v.el.toFixed(3), z: +v.z.toFixed(3) }))(Room3D.api.view()) : null,
    r: Room.r, zv: +Room.zv().toFixed(3), zst: Room.stageOf(), zlabel: document.getElementById('zoomBtn').getAttribute('aria-label'),
    wide: document.documentElement.scrollWidth > innerWidth, y: scrollY }; }"""
# 出た トーストを ぜんぶ おぼえる（すぐ きえるので。ページの はじめに 入れる）
R3D_TOASTS_JS = ("document.addEventListener('DOMContentLoaded', () => { window.__toasts = []; const t = document.getElementById('toast'); if (!t) return;"
                 " new MutationObserver(() => { if (t.classList.contains('show') && __toasts[__toasts.length - 1] !== t.textContent) __toasts.push(t.textContent); })"
                 ".observe(t, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['class'] }); });")
# WebGL の 入れものを 作った 回数（ページの はじめに 入れる）。early＝アプリが はじまる 前・タイトルの あいだ（はじまりを おくらせる）。
# __noGL を true に すると WebGL が ない 端末の まね（false に もどせる）
R3D_GL_JS = ("{ const g = HTMLCanvasElement.prototype.getContext; window.__r3gl = []; window.__noGL = false;"
             " HTMLCanvasElement.prototype.getContext = function(t, ...a){ if (!/webgl/i.test(String(t))) return g.call(this, t, ...a);"
             " let early = true; try { early = Title.on || !Game.started; } catch(e){} __r3gl.push({ early, t: Math.round(performance.now()) });"
             " return window.__noGL ? null : g.call(this, t, ...a); }; }")
# 3D の 絵が 出ているか：1こま 描いた すぐあと（同じ 処理の 中）に 画素を 読む（5つの 点の うち 色の ある 数）
# 多頭飼い（2026-12-14）：見本の 子に 2ひきめ「こむぎ」（しばいぬ）・3びきめ「みけ」（みけねこ）。1ぴきめを えらんだ ところから
KIDS3_JS = r"""() => { const t = Date.now(), kid = (no, name, sp, breed, love) => ({ no, pet:{ name, species:sp, breedId:breed, colorName:'', look:{ species:sp, breedId:breed }, photo:null,
    wear:{ head:null, face:null, neck:null } }, stats:{ full:50, mood:60, love }, counts:{ meals:1, treats:0, pets:0, plays:0 }, recentTreats:[], tricks:{}, trickDay:{ day:null, love:0 },
    last:t, since:t - 3 * 864e5, milestones:{} });
  S.stats.love = Math.max(S.stats.love, 9000); S.firsts = Object.assign(S.firsts || {}, { k2:true, k3:true });
  S.kids = [kid(2, 'こむぎ', 'dog', 'shiba', 40), kid(3, 'みけ', 'cat', 'mike', 5)]; ensureState(S); Kids.sel = 1; Game.start(); }"""
R3D_PIXELS_JS = r"""() => { Room3D.step(0, performance.now()); const gl = Room3D.api._.renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(4); let n = 0;
  for (const [fx, fy] of [[.5, .5], [.2, .35], [.8, .35], [.5, .25], [.3, .7]]){ gl.readPixels(Math.floor(w * fx), Math.floor(h * fy), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (px[3] > 0) n++; }
  return { n, w, h }; }"""
# 季節の かざり（2026-12-04 だんかい 2）：14の 季節を 1つずつ、アプリが わたす おへやの 形（Room3D.roomState()）の まま 3D に わたして 1こま 描く。
# 置きもの・つるす ものが 立体で 出るか（板＝2D の 絵を 立てた だけ に ならない）・ガーランドが かべ 4まいに あるか。きょうの 日付に よらない
# （イベントを 1つずつ さしかえる。1つの 処理の 中で すませて もとに もどす＝ほかの ためしに のこさない）。形そのものは tools/room3d/decor_test.mjs。
# 天気（雪・花びら・雨・おちば）：まどの 中の 絵が うごく・それだけでは「うごいた」と 言わない（言うと 天気の 日だけ 描く 回数が ふえる＝でんち）。
# 1つの 季節の けっか：形, 置きもの, 板, つるす もの, ゆれ, ガーランドの かべの 数, 天気, まどが うごく, うごいたと 言わない
R3D_SEASONS_JS = r"""() => {
  const real = window.activeEvent, A = Room3D.api._, R = A.R, got = {}, keep = S.room.season;
  let sky = null; A.scene.traverse(o => { const m = o.material; if (!sky && m && m.map && m.toneMapped === false && m.map.image && m.map.image.getContext) sky = m.map.image; });
  const stamp = () => { if (!sky) return 0; const d = sky.getContext('2d').getImageData(0, 0, sky.width, sky.height).data; let h = 0; for (let i = 0; i < d.length; i += 53) h = (h * 31 + d[i]) | 0; return h; };
  const key = () => { const s = R.season; return [s.kind || '-', s.item ? 1 : 0, s.board ? 1 : 0, s.hang ? 1 : 0, s.hangTick ? 1 : 0, s.strings.length, R.weather || '-'].join(','); };
  const before = key();
  try {
    S.room.season = true;
    for (const [n, e] of EVENTS.entries()){
      window.activeEvent = () => e;
      Room3D.api.setRoom(Room3D.roomState()); Room3D.step(0, performance.now());
      const d = SEASON_DECOR[e.decor], item = !!(d && d.item && e.decor !== 'tsuyu'), hang = !!(d && (d.hang || e.decor === 'tsuyu')), w = weatherOf() || '-';
      const h0 = stamp(); let still = 0;
      for (let k = 1; k <= 4; k++) if (R.update(.07, 5000 + n * 7 + k * .07, A.C.cam, false, false) === false) still++;   // 時刻は 季節ごとに ずらす（同じ 天気が つづいても 同じ 絵に ならない）
      got[e.id] = { want:[item ? 'solid' : '-', item ? 1 : 0, 0, hang ? 1 : 0, hang ? 1 : 0, d && d.g ? 4 : 0, w, w !== '-' ? 1 : 0, 1].join(','),
        have:[key(), stamp() !== h0 ? 1 : 0, still >= 3 ? 1 : 0].join(',') };
    }
  } finally { window.activeEvent = real; S.room.season = keep; Room3D.rkey = ''; Room3D.pushRoom(); Room3D.step(0, performance.now()); }
  return { got, all:EVENTS.length, back:key() === before, typ:typeof real, sky:!!sky };
}"""
# きめを さげた しゅんかん（絵の 大きさが かわる）も 絵が きえない：さげた すぐあと（描きなおして ある はず）の 画素を 読んで、もとの きめに もどす
R3D_QUALITY_JS = r"""() => { const a = Room3D.api, gl = a._.renderer.getContext(), px = new Uint8Array(4), w0 = gl.drawingBufferWidth; a.setQuality(.75, true);
  const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight; let n = 0;
  for (const [fx, fy] of [[.5, .5], [.2, .35], [.8, .35], [.5, .25], [.3, .7]]){ gl.readPixels(Math.floor(w * fx), Math.floor(h * fy), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (px[3] > 0) n++; }
  const q = R3D_QUALITY[Room3D.q]; a.setQuality(q[0], q[1]); return { n, w0, w }; }"""


# 子を かえて（しば・ねこ・みじかい 足の ねこ・みじかい 足の 犬）、3D の うちのこが その 子の 形で 作りなおされるかを 見る（同じ 処理の 中で。2026-12-04 だんかい 3）。
# 1つの けっか：3D の まま・スイッチを 出せる・作りなおした・ねこ・みじかい 足・くびの 毛・canvas の 数・色の ある 点の 数。ねこは「けづくろい」も：すわらせて
# 0.8秒 すすめ、うごきの 大きさ（P.groom）と 左の 前足が 上がった 高さ（右の 前足は ゆかの まま）。さいごに もとの 子へ
R3D_BREEDS_JS = r"""() => {
  const A = Room3D.api._, P = A.P, gl = A.renderer.getContext(), px = new Uint8Array(4), keep = JSON.stringify(S.pet), out = { list: [] };
  const drawn = () => { Room3D.step(0, performance.now()); const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight; let n = 0;
    for (const [fx, fy] of [[.5, .5], [.2, .35], [.8, .35], [.5, .25], [.3, .7]]){ gl.readPixels(Math.floor(w * fx), Math.floor(h * fy), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (px[3] > 0) n++; } return n; };
  const pawY = i => { P.m.updateMatrixWorld(true); return P.m.userData.rig3.legRig[i].paw.getWorldPosition(A.scene.position.clone()).y; };
  const run = (n, t0) => { for (let k = 0; k < n; k++) Room3D.step(1 / 30, t0 + k * 1000 / 30); };
  for (const [sp, id] of [['dog', 'shiba'], ['cat', 'american_sh'], ['cat', 'munchkin'], ['dog', 'dachshund']]){
    const m0 = P.m;
    S.pet.species = sp; S.pet.breedId = id; S.pet.look = normalizeLook({ species: sp, breedId: id }); Pet.mount();
    const Z = P.m.userData.rig3.Z, row = { id, on: Room3D.on, ok: Room3D.ok, rebuilt: P.m !== m0, cat: !!Z.cat, short: !!Z.short, ruff: Z.ruff, cv: document.querySelectorAll('.r3d-canvas').length, px: drawn() };
    if (sp === 'cat'){
      const pose = Pet.pose, t0 = performance.now();
      Pet.pose = 'sit'; run(36, t0);
      const y0 = pawY(0), r0 = pawY(1);
      Pet.gest = 'groom'; run(24, t0 + 1500);
      row.groom = +P.groom.toFixed(2); row.paw = +(pawY(0) - y0).toFixed(2); row.pawR = +(pawY(1) - r0).toFixed(2);
      Pet.gest = null; run(24, t0 + 3000);
      row.down = +(pawY(0) - y0).toFixed(2); Pet.pose = pose; run(12, t0 + 4500);
    }
    out.list.push(row);
  }
  const m9 = P.m;
  Object.assign(S.pet, JSON.parse(keep)); Pet.mount();
  const Z = P.m.userData.rig3.Z;
  out.back = { on: Room3D.on, rebuilt: P.m !== m9, cat: !!Z.cat, short: !!Z.short, ruff: Z.ruff, px: drawn(), same: JSON.stringify(S.pet) === keep };
  return out;
}"""
# きせかえを つけかえて、3D の うちのこの 中の きせかえの 入れもの（wear-head・wear-face・wear-neck）と 耳を 見る（同じ 処理の 中で）
R3D_WEAR_JS = """() => {
  const P = Room3D.api._.P, was = JSON.stringify(S.pet.wear);
  const groups = () => { const o = {}; P.m.traverse(g => { if (g.isGroup && /^wear-/.test(g.name)){ let n = 0; g.traverse(m => { if (m.isMesh && m.geometry.attributes.position.count > 0) n++; }); o[g.name] = n > 0; } }); return o; };
  const ears = () => P.m.userData.rig3.ears.map(e => e.g.visible);
  const put = w => { S.pet.wear = w; Pet.mount(); };
  const out = { was };
  const m0 = P.m;
  put({ head:'beret_red', face:'glasses_brown', neck:'bell_red' });
  out.on = groups(); out.rebuilt = P.m !== m0; out.ears = ears();
  const m1 = P.m; Pet.mount(); out.same = P.m === m1;
  put({ head:'straw', face:null, neck:null }); out.straw = groups(); out.strawEars = ears();
  put({ head:null, face:null, neck:null }); out.off = groups(); out.offEars = ears();
  put({ head:null, face:null, neck:'scarf_red' }); out.scarf = groups();   // マフラーは 体と いっしょに 作る（入れものは ない）
  put(JSON.parse(was));
  return out;
}"""


async def room3d_checks(browser, port, args, errors, shots):
    """3D の おへや（2026-12-03 だんかい 1。LINE版。docs/ROOM3D_DESIGN.md）：右上の メニュー（プロフィール）の スイッチ「3D の おへや」（2026-12-04。その 前は
    おへやの「3D」ボタン）→ シートが とじて 3D に なる（CSP の 違反 0・絵が 出る・うちのこの わくが 3D の うちのこに
    かさなる）→ 季節の かざり 14こが 立体で 出る（2026-12-04 だんかい 2）→ 3D の まま おせわ（ごはん）→ 虫めがね・回転ボタン・指で なぞる・なでる → ランを ひらくと 手ばなして、とじたら もどる → 2D に もどす →
    ひらきなおすと えらんだ 見え方 → こわれた ファイル・WebGL なし。子が かわっても 3D の まま その 子の 形に 作りなおす（2026-12-04 だんかい 3：41種・ねこ）。
    べつの コンテキストで（3D は SwiftShader）"""
    sub = room3d_sub()
    if sub is None:
        print('3D の おへや：この ビルドには ない（ROOM3D_LINE=0）')
        return
    if sub == 'dev/':
        for d in ('', 'review/'):   # 開発用の ページだけ：本番用・審査用の ページには 1文字も 入らない
            body = open(os.path.join(ROOT, 'src', 'out', 'line', d, 'index.html'), 'rb').read()
            if b'room3d' in body.lower() or b'Room3D' in body:
                errors.append(f'3D の おへやが 開発用で ない ページ（/{d}）にも 入っています')
    vw, vh = (int(x) for x in args.size.lower().split('x'))
    ctx = await browser.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=2, is_mobile=True, has_touch=True,
                                    timezone_id='Asia/Tokyo', locale='ja-JP', color_scheme='dark' if args.dark else 'light', service_workers='block')
    await ctx.add_init_script(NO_TITLE_JS)
    await ctx.route('https://static.line-scdn.net/**', lambda r: r.abort())
    seed = ("if(!sessionStorage.getItem('smoke')){localStorage.setItem('uchinoko-biyori:v1', %s);sessionStorage.setItem('smoke','1')}"
            % json.dumps(json.dumps(sample_state())))
    url = f'http://127.0.0.1:{port}/{sub}'
    bad = []

    async def new_page(init=None):
        pg = await ctx.new_page()
        pg.on('pageerror', lambda e: errors.append(f'3D の おへや: {e}'))
        pg.on('console', lambda m: errors.append('CSP: ' + m.text) if m.type == 'error' and 'Content Security Policy' in m.text else None)
        await pg.add_init_script(R3D_GL_JS)
        if init:
            await pg.add_init_script(init)
        await pg.add_init_script(seed)
        await pg.add_init_script(R3D_TOASTS_JS)
        await pg.goto(url)
        await poll(pg, "() => typeof Game !== 'undefined' && Game.started && !!S", 20000)
        await pg.evaluate("() => { if (typeof Nudge !== 'undefined'){ clearTimeout(Nudge.t); Nudge.shown = dayKey(); } }")
        for _ in range(6):   # はじめの ポップアップ（季節の イベント など）を とじる（「つけてみる」は おさない）
            await pg.wait_for_timeout(500)
            if not await pg.evaluate("!!document.querySelector('.levelup')"):
                break
            await pg.keyboard.press('Escape')
        return pg

    async def shot(pg, name):
        path = os.path.join(args.out, f'{len(shots) + 1:02d}_{name}.png')
        await pg.screenshot(path=path); shots.append(path)
        for x in await pg.evaluate(LOOKS_JS):
            errors.append(f'見た目（{name}）：{x}')

    state = lambda pg: pg.evaluate(R3D_STATE_JS)
    page = await new_page()
    # 1. 3D に できる 子・端末か（おへやに「3D」ボタンは もう ない）と、スイッチの ひとこと（おへやの 右上・しっぽは メニューの ボタンの まんなか・端末に 1回）。
    #    はじめての 端末：WebGL 2 を ためすのは アプリが はじまって ひと息 ついてから 1回だけ（はじまりを またせない。2026-12-04）＝スイッチは その あとから 出せて、
    #    けっかは 端末に おぼえる（つぎからは ためさずに すぐ 出す）
    shown = await poll(page, '() => Room3D.ok', 20000)
    a = await state(page)
    if not (shown and not a['on'] and not a['oldBtn'] and a['sw'] is None and a['pref'] is None and not a['wide']
            and a['gl'] is True and a['glKey'] == '1' and a['glN'] == 1 and a['glEarly'] == 0):
        bad.append(f'はじめ {a}')
    await page.evaluate("() => { document.getElementById('zoomHint').hidden = true; document.getElementById('hint').hidden = true; }")
    tipped = await poll(page, "() => !document.getElementById('r3dHint').hidden", 15000)
    h = await state(page)
    await shot(page, 'room3d_hint')
    tb = (h['tip'] or {}).get('box')
    if not (tipped and h['tip']['text'] == 'メニューで 3D の おへやに できるよ' and tb[0] >= 0 and tb[1] >= 6 and tb[2] <= h['stage'][0] and abs(h['tip']['tail'] - h['menu']) <= 2 and h['hintLv'] == '1'):
        bad.append(f'ひとこと {h}')
    # 2. メニュー（プロフィール）の スイッチ：ボタンの すぐ 上・44px より 大きく さわれる・オフ。ひらくと ひとことは きえる。
    #    おすと 3D：ファイルを 読んで（integrity・CSP）、シートが じぶんで とじて、絵が 出て、2D の 絵は かくれる。えらんだ 見え方を おぼえる・指で まわせる ひとこと（1回）
    async def menu(pg):
        await pg.click('#menuBtn')
        got = await poll(pg, "() => !!document.querySelector('#sheet #menuBtns')", 5000)
        await pg.wait_for_timeout(500)
        return got
    shut = lambda pg: poll(pg, "() => !document.getElementById('sheetWrap').classList.contains('open')", 5000)
    await menu(page)
    m = await state(page)
    await shot(page, 'room3d_menu')
    sw = m['sw'] or {}
    if not (m['open'] and sw and sw['checked'] == 'false' and not sw['off'] and sw['role'] == 'switch' and sw['label'] == '3D の おへや' and sw['title'] == '3D の おへや'
            and sw['small'] == 'うちのこを いろんな むきから 見られるよ' and sw['above'] and sw['top'] and sw['box'][2] + 12 >= 44 and sw['box'][3] + 12 >= 44 and m['tip'] is None and not m['wide']):
        bad.append(f'メニューの スイッチ {m}')
    if sw:
        await page.click('#m3d .nsw')
    entered = await poll(page, '() => Room3D.on', 60000)
    closed = await shut(page)
    await page.wait_for_timeout(400)
    b = await state(page)
    px = await page.evaluate(R3D_PIXELS_JS) if entered else None
    qd = await page.evaluate(R3D_QUALITY_JS) if entered else None
    await shot(page, 'room3d')
    near = lambda s: s['mid'] and abs(s['pet'][0] - s['mid'][0]) <= 3 and abs(s['pet'][1] - s['mid'][1]) <= 3
    if not (entered and closed and not b['open'] and b['cls'] and b['cv'] == 1 and b['pref'] == '1' and not b['busy'] and (b['sw'] or {}).get('checked') == 'true'
            and b['art'] == 'none' and b['wall'] == 'none' and near(b) and px['n'] >= 4 and b['tip'] is None and 'ゆびで なぞると、ぐるっと 見られるよ' in b['toasts']
            and b['hintLv'] == '2' and b['view']['q'] == b['r'] and abs(b['view']['z'] - b['zv']) < .01 and 0 < b['pet'][0] < b['stage'][0] and 0 < b['pet'][1] < b['stage'][1]):
        bad.append(f'3D に する {b} 画素 {px}')
    if entered and not (qd['n'] >= 4 and qd['w'] < qd['w0']):
        bad.append(f'きめを さげた しゅんかんに 絵が きえます：{qd}')
    if not entered:
        errors.append('3D の おへやが ちがいます：' + ' / '.join(bad))
        await ctx.close()
        return
    # 2b. 季節の かざり：14の 季節 ぜんぶ、置きもの・つるす ものが 立体で 出る・天気の 日は まどの 絵が うごく（それだけでは 毎こま 描かせない）（2026-12-04 だんかい 2）
    sd = await page.evaluate(R3D_SEASONS_JS)
    off = {k: v for k, v in sd['got'].items() if v['want'] != v['have']}
    if not (sd['typ'] == 'function' and sd['sky'] and sd['all'] >= 14 and len(sd['got']) == sd['all'] and not off and sd['back']):
        bad.append(f"季節の かざり（立体で 出ない・天気が うごかない・もとに もどらない）：{off or sd}")
    # 3. 3D の まま ごはん：2D と 同じ ルールで 数えて、3D の うちのこも お皿の 前に いる
    meals = await page.evaluate('S.counts.meals')
    await page.click('#actFeed')
    fed = await poll(page, f'() => !Pet.busy && S.counts.meals === {meals + 1}', 40000)
    await page.wait_for_timeout(600)
    # （3D の うちのこは うつわに めりこまない 場所に 立つので、たのまれた マスからは 少し ずれる＝うつわの そばに いるかで 見る）
    f = await page.evaluate("() => { const c = Room.cell(Pet.x, Pet.y), p = Room3D.api.pet(), e = document.getElementById('bowl'), w = Room.cell(parseFloat(e.style.left), parseFloat(e.style.top));"
                            " return { d: +Math.hypot(c.u - p.u, c.v - p.v).toFixed(2), bowl: +Math.hypot(w.u - p.u, w.v - p.v).toFixed(2), moving: p.moving, on: Room3D.on, busy: Pet.busy, meals: S.counts.meals }; }")
    await page.keyboard.press('Escape'); await page.wait_for_timeout(300)   # おねがいの ポップアップが 出た とき
    c = await state(page)
    if not (fed and f['on'] and f['bowl'] <= 1.4 and f['d'] <= 1.5 and not f['moving'] and near(c)):
        bad.append(f'ごはん {f} {c}')
    # 3b. 3D の まま ボール（2027-01-01）
    await ball_checks(page, errors, '3D')
    c = await state(page)
    # 4. 虫めがね（だんかいは 2D と 同じ 3つ）・回転ボタン（3D の カメラが 90°。2D の 向きは かえない）
    await page.click('#zoomBtn'); await page.wait_for_timeout(500)
    z1 = await state(page)
    await page.click('#rotL'); await page.wait_for_timeout(700)
    t1 = await state(page)
    if not (z1['zst'] != c['zst'] and abs(z1['view']['z'] - z1['zv']) < .01 and z1['zlabel'] != c['zlabel'] and z1['on']
            and t1['view']['q'] == (c['view']['q'] + 1) % 4 and t1['r'] == c['r'] and near(t1)):
        bad.append(f'虫めがね・回転 {c["zst"]}→{z1["zst"]} {z1["view"]} {z1["zlabel"]} / {c["view"]}→{t1["view"]} r {c["r"]}→{t1["r"]}')
    # 5. 指：おへやを なぞると まわる（ページは うごかない＝LINE の 最小化を とめる）・うちのこを こすると なでる
    cdp = await ctx.new_cdp_session(page)
    async def finger(kind, x=0, y=0):
        await cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [] if kind == 'touchEnd' else [{'x': x, 'y': y}]})
    box = await page.evaluate("() => { window.__r3 = { ev: 0, still: 0 }; for (const t of ['touchstart', 'touchmove']) document.addEventListener(t, e => { __r3.ev++; if (e.defaultPrevented) __r3.still++; });"
                              " const s = document.getElementById('stage').getBoundingClientRect(), p = Pet.el.getBoundingClientRect(); return { s: [s.left, s.top], p: [p.left, p.top, p.width, p.height], pets: S.counts.pets }; }")
    sx, sy = box['s'][0] + 28, box['s'][1] + 56
    await finger('touchStart', sx, sy)
    for i in range(1, 9):
        await finger('touchMove', sx + i * 14, sy); await page.wait_for_timeout(30)
    await finger('touchEnd'); await page.wait_for_timeout(500)
    d1 = await state(page)
    ev = await page.evaluate('__r3')
    daz = d1['view']['az'] - t1['view']['az']
    if not (abs(abs(daz) - 112 * .0085) < .2 and ev['ev'] >= 9 and ev['still'] == ev['ev'] and d1['y'] == t1['y'] and near(d1)):
        bad.append(f'指で まわす az {t1["view"]["az"]}→{d1["view"]["az"]} {ev} y {t1["y"]}→{d1["y"]}')
    # （うちのこが とまるのを まつ：3D の うちのこは まだ あるいて いる ことが ある＝わくも いっしょに うごく）
    await page.evaluate('() => clearTimeout(idleT)')
    await poll(page, '() => !Room3D.api.pet().moving && !Pet.busy', 15000)
    await page.wait_for_timeout(300)
    pb = await page.evaluate("() => { clearTimeout(idleT); const p = Pet.el.getBoundingClientRect(), e = document.elementFromPoint(p.left + p.width * .3, p.top + p.height * .45);"
                             " return [p.left, p.top, p.width, p.height, !!(e && e.closest('#pet')), e ? e.id || e.className : '']; }")
    if not pb[4]:
        bad.append(f'うちのこの わくに さわれません（上に {pb[5]!r}）')
    await finger('touchStart', pb[0] + pb[2] * .3, pb[1] + pb[3] * .45)
    for i in range(1, 25):
        await finger('touchMove', pb[0] + pb[2] * (.3 + .4 * ((i % 8) / 7)), pb[1] + pb[3] * (.45 + .04 * (i % 3))); await page.wait_for_timeout(40)
    await finger('touchEnd'); await page.wait_for_timeout(400)
    pets = await page.evaluate('S.counts.pets')
    d2 = await state(page)
    if not (pets > box['pets'] and abs(d2['view']['az'] - d1['view']['az']) < .01):
        bad.append(f'なでる {box["pets"]}→{pets} az {d1["view"]["az"]}→{d2["view"]["az"]}')
    await shot(page, 'room3d_turned')
    # 5b. きせかえ（あたま・かお・くび）が 3D に 出る（2026-12-04 だんかい 2）：つけると 3D の うちのこを 作りなおして、きせかえの 入れものが 3つ（中に 絵が ある）。
    #     同じ きせかえの ままなら 作りなおさない・むぎわらぼうしは 耳を しまう・はずすと 入れものも きえて 耳が もどる。さいごに もとの きせかえへ
    wr = await page.evaluate(R3D_WEAR_JS)
    await poll(page, '() => !Room3D.api.pet().moving', 15000)
    await page.evaluate("() => { S.pet.wear = { head:'beret_red', face:'glasses_brown', neck:'bell_red' }; Pet.mount(); }")
    await page.wait_for_timeout(600)
    await shot(page, 'room3d_wear')
    await page.evaluate("w => { S.pet.wear = JSON.parse(w); Pet.mount(); }", wr['was'])
    await page.wait_for_timeout(300)
    if not (wr['on'] == {'wear-head': True, 'wear-face': True, 'wear-neck': True} and wr['rebuilt'] and wr['same'] and wr['ears'] == [True, True]
            and wr['straw'] == {'wear-head': True} and wr['strawEars'] == [False, False] and wr['off'] == {} and wr['offEars'] == [True, True] and wr['scarf'] == {}):
        bad.append(f'きせかえ {wr}')
    # 6. うちのこランを ひらくと 3D の 入れものを 手ばなす（えらんだ 見え方は そのまま）・とじたら もどる
    if await page.evaluate("typeof RunUI !== 'undefined'"):
        await page.evaluate('() => RunUI.open()')
        gone = await poll(page, "() => !Room3D.on && !document.querySelector('.r3d-canvas') && !!document.querySelector('#runPage')", 20000)
        g = await state(page)
        await poll(page, "() => !!document.querySelector('#runPage .run-sel .run-course')", 90000)
        await page.evaluate('() => RunUI.close()')
        again = await poll(page, '() => Room3D.on', 60000)
        if not (gone and g['pref'] == '1' and again):
            bad.append(f'ランの あいだ {gone} {g["pref"]} もどる {again}')
    # 6b. 家具を うごかす（ななめの おへや だんかい 2 が 入って いる 版だけ）：ひらくと 2D の ゆかに もどる（えらんだ 見え方は そのまま＝スイッチは 入った まま）・
    #     うごかして おわると 3D に もどり、3D の 家具も その マスに いる
    furn = None
    if await page.evaluate("typeof RoomEdit !== 'undefined'"):
        await page.evaluate('() => clearTimeout(idleT)')
        await poll(page, "() => !Pet.busy && !Act.waiting() && !Room3D.api.pet().moving", 15000)
        opened = await page.evaluate('() => RoomEdit.open()')
        out = await poll(page, "() => !Room3D.on && !document.querySelector('.r3d-canvas')", 10000)
        await page.wait_for_timeout(500)
        e1 = await state(page)
        hid = await page.evaluate("() => ({ sw: Room3D.shown(), tip: getComputedStyle(Room3D.tip).display, grid: !document.getElementById('fgrid').hidden, held: Room3D.held(), anim: document.getElementById('world').getAnimations().length })")
        # うえきを あいている マスへ（かべぎわから 1マス 内がわを さがす）
        moved = await page.evaluate("""async () => { const f = FURN_BY_ID.plant, n = Room.n, F = Room.furn();
            for (let u = 1; u <= n - 1; u += .5) for (let v = n - 1.5; v >= 1; v -= .5){
              const at = [u, v]; if (at[0] === F.plant[0] && at[1] === F.plant[1]) continue;
              if (FURN.every(g => g.id === 'plant' || !furnClash(f, at, g, F[g.id]))){ await RoomEdit.put('plant', { at, bad: false }); return { at, now: Room.furn().plant }; } }
            return null; }""")
        await page.evaluate('() => RoomEdit.close()')
        again = await poll(page, '() => Room3D.on', 60000)
        await page.wait_for_timeout(600)
        e2 = await state(page)
        sp = await page.evaluate("() => { const s = Room3D.roomState().spots.plant; return s ? [+s.u.toFixed(2), +s.v.toFixed(2)] : null; }")
        furn = {'ひらく': bool(opened), '2D に': bool(out), 'スイッチ': hid['sw'], 'うえき': moved and moved['now'], '3D の うえき': sp, 'もどる': bool(again)}
        if not (opened and out and hid['held'] and hid['sw'] and hid['tip'] == 'none' and hid['grid'] and not e1['cls'] and e1['cv'] == 0 and e1['pref'] == '1' and e1['art'] != 'none' and e1['wall'] != 'none'
                and moved and moved['now'] == moved['at'] and again and e2['cls'] and e2['cv'] == 1 and near(e2)
                and sp and abs(sp[0] - moved['at'][0]) < .05 and abs(sp[1] - moved['at'][1]) < .05):
            bad.append(f'家具を うごかす あいだ {furn} {hid} {e1} → {e2}')
        await shot(page, 'room3d_furn')
    # 7. 子が かわっても 3D の まま（2026-12-04 だんかい 3：どの 子にも 3D の 絵が ある。その 前は ポメラニアン だけで、ほかの 子に なると 2D に もどして いた）：
    #    しば・ねこ（アメリカンショートヘア）・みじかい 足の ねこ（マンチカン）・みじかい 足の 犬（ダックスフンド）に かえる たびに、3D の うちのこを その 子の 形で
    #    作りなおす・スイッチは 出た まま・canvas は 1つ・絵が 出る。ねこは ねこだけの しぐさ「けづくろい」で 左の 前足が 口もとへ 上がる（右は ゆかの まま）。
    #    もとの 子（ポメラニアン）に もどすと もとの 形・うちのこの わくは 3D の うちのこに かさなった まま
    await page.evaluate('() => clearTimeout(idleT)')
    await poll(page, "() => !Pet.busy && !Act.waiting() && !Room3D.api.pet().moving", 15000)
    kd = await page.evaluate(R3D_BREEDS_JS)
    await page.wait_for_timeout(400)
    await menu(page)
    n1 = await state(page)
    await page.keyboard.press('Escape'); await page.wait_for_timeout(300)
    want = {'shiba': (False, False, 'none'), 'american_sh': (True, False, 'none'), 'munchkin': (True, True, 'none'), 'dachshund': (False, True, 'mid')}
    kinds_ok = len(kd['list']) == 4 and all(r['on'] and r['ok'] and r['rebuilt'] and r['cv'] == 1 and r['px'] >= 4 and (r['cat'], r['short'], r['ruff']) == want[r['id']]
                                          and (not r['cat'] or (r['groom'] > .8 and r['paw'] > .2 and abs(r['pawR']) < .03 and abs(r['down']) < .03)) for r in kd['list'])
    bk = kd['back']
    if not (kinds_ok and bk['on'] and bk['rebuilt'] and not bk['cat'] and not bk['short'] and bk['ruff'] == 'big' and bk['px'] >= 4 and bk['same']
            and n1['on'] and n1['ok'] and n1['open'] and (n1['sw'] or {}).get('checked') == 'true' and n1['cv'] == 1 and n1['cls'] and n1['art'] == 'none' and n1['pref'] == '1' and near(n1)):
        bad.append(f'子が かわる {kd} {n1}')
    # 7b. おへやの 中での 見え方を 絵に のこす（ねこ・みじかい 足の 犬。目で 見る：大きさ・カメラ・ふきだしの 場所）。うちのこの わくは その 子の 3D に かさなった まま
    for sp, bid in (('cat', 'american_sh'), ('dog', 'dachshund')):
        await page.evaluate("([sp, id]) => { window.__pet0 = window.__pet0 || JSON.stringify(S.pet); S.pet.species = sp; S.pet.breedId = id; S.pet.look = normalizeLook({ species: sp, breedId: id });"
                            " Pet.mount(); Pet.say('こんにちは'); }", [sp, bid])
        await page.wait_for_timeout(900)
        nb = await state(page)
        if not (nb['on'] and nb['cv'] == 1 and near(nb)):
            bad.append(f'子が かわる（{bid}）{nb}')
        await shot(page, f'room3d_{bid}')
    await page.evaluate("() => { Object.assign(S.pet, JSON.parse(window.__pet0)); Pet.mount(); }")
    await page.wait_for_timeout(500)
    # 8. 2D に もどす（メニューの スイッチは 入って いる。「よるの おしらせ」の スイッチが ある 人には その すぐ 下＝ここでは ある ことに して ならびを 見る）：
    #    おすと シートが とじて、canvas は 片づき、2D の 絵と カメラが もどる・えらんだ 見え方は 2D
    await page.evaluate("() => { window.__ln = [LineSync.state, LineServer.member, LineSync.created, LineServer.notify]; LineSync.state = 'on'; LineServer.member = { id:'x' }; LineSync.created = 1; LineServer.notify = { on:false, ready:true, hour:21 }; }")
    await menu(page)
    m2 = await state(page)
    await shot(page, 'room3d_menu_on')
    await page.evaluate("() => { [LineSync.state, LineServer.member, LineSync.created, LineServer.notify] = window.__ln; }")
    if m2['sw']:
        await page.click('#m3d .nsw')
    closed2 = await shut(page)
    await page.wait_for_timeout(500)
    e = await state(page)
    await shot(page, 'room3d_back2d')
    sw2 = m2['sw'] or {}
    if not (sw2 and sw2['checked'] == 'true' and sw2['after'] == 'mNotify' and sw2['above'] and sw2['top'] and not m2['wide']
            and closed2 and not e['open'] and not e['on'] and e['cv'] == 0 and not e['cls'] and e['pref'] == '0' and (e['sw'] or {}).get('checked') == 'false' and e['art'] != 'none' and e['wall'] != 'none'
            and 'scale(' in e['tf'] and e['ik'] == '' and not e['wide']):
        bad.append(f'2D に もどす {m2} → {e}')
    # 9. 3D を えらんで ひらきなおすと、はじめから 3D（ひとことは もう 出ない）
    await page.evaluate('() => Room3D.toggle()')
    await poll(page, '() => Room3D.on', 60000)
    await page.reload()
    await poll(page, "() => typeof Game !== 'undefined' && Game.started && !!S", 20000)
    auto = await poll(page, '() => Room3D.on', 60000)
    await page.wait_for_timeout(300)
    r = await state(page)
    # （しるしが あるので 下見は しない＝作る 入れものは 3D の 絵の 1つだけ）
    if not (auto and r['pref'] == '1' and r['cv'] == 1 and 'ゆびで なぞると、ぐるっと 見られるよ' not in r['toasts'] and r['tip'] is None and r['glN'] == 1):
        bad.append(f'ひらきなおす {auto} {r}')
    await page.close()
    # 9b. 多頭飼い（2026-12-14。js_room3d.js の setMates・src/room3d/main.js の r8）：ほかの 子（2ひきめ・3びきめ）も 3D の うちのこで 出る（2D の ほかの 子は かくれる）→
    #     3D の ほかの 子を タップすると その子を えらぶ（作りなおさずに 入れかえる＝3D の うごかし方ごと）→ ほかの 子が へると 3D からも きえる → 2D に もどすと 2D の ほかの 子が 見える
    pk = await new_page("localStorage.setItem('uchinoko-biyori:room3d', '1')")
    on = await poll(pk, '() => Room3D.on', 60000)
    await pk.evaluate(KIDS3_JS)
    got = await poll(pk, "() => Room3D.on && Room3D.api.mates().filter(Boolean).length === 2", 30000)
    await pk.wait_for_timeout(900)
    k0 = await pk.evaluate("() => ({ sel:Kids.sel, hid:Mates.list.map(m => getComputedStyle(m.el).display), n:Room3D.api.mates().filter(Boolean).length })")
    await shot(pk, 'room3d_kids')
    # タップする 前に ほかの 子の ひまな ときの うごきを とめて、3D の ほかの 子が 着くのを まつ（あるいて いる とちゅうの 点を はかって タップが ずれない ように）
    await pk.evaluate("() => { Mates.stopAll(); Mates.list.forEach(m => clearTimeout(m.idleT)); }")
    await poll(pk, "() => Room3D.api.mates().every(q => !q || !q.moving)", 10000)
    # 見えて いる ほかの 子を えらぶ（カメラは えらんで いる 子を おう＝ほかの 子が わくの 外の ことも ある。見えなければ ぜんたいに して から）
    pick_js = """() => { const A = Room3D.api._, r = Room3D.cv.getBoundingClientRect(), o = {x:0,y:0,z:0};
      for (let k = 0; k < Mates.list.length; k++){ const q = A.mates[k] && A.mates[k].P; if (!q) continue;
        A.C.project(q.u, .5 + q.bedY, q.v, o); const x = r.left + o.x, y = r.top + o.y, at = document.elementFromPoint(x, y);
        if (at === Room3D.cv && Room3D.api.mateAt(o.x, o.y) === k){ window.__p0 = A.P; window.__mk = q; return { x, y, no:Mates.list[k].no, canvas:true }; } }
      return { canvas:false }; }"""
    pt = await pk.evaluate(pick_js)
    if not pt['canvas']:
        await pk.evaluate('() => Room.setZoom(0, 0)')
        await pk.wait_for_timeout(1500)
        pt = await pk.evaluate(pick_js)
    if pt['canvas']:
        await pk.touchscreen.tap(pt['x'], pt['y'])
        await poll(pk, '() => Kids.sel === %d' % pt['no'], 5000)
    names = {2: 'こむぎ', 3: 'みけ'}
    k1 = await pk.evaluate("""() => { const A = Room3D.api._, k = Mates.list.findIndex(m => m.no === 1);
      return { sel:Kids.sel, name:document.querySelector('#petName').textContent, swapped:A.P === window.__mk && k >= 0 && A.mates[k].P === window.__p0, on:Room3D.on }; }""")
    await pk.wait_for_timeout(600)
    await shot(pk, 'room3d_kids_pick')
    # おきもの（2026-12-14 多頭飼い だんかい 4）：出すと 3D の 形が でき（src/room3d/oki.js）・うちのこが よける まるが ふえ・2D の 絵は かくれる。しまうと けえる
    await pk.evaluate("async () => { for (const id of ['sofa', 'tower', 'bear']) await Act.run('oki', { id, on:true }); applyRoom(); }")
    oki_on = await poll(pk, "() => { const R = Room3D.api._.R; return Object.keys(R.okiIt).join() === 'sofa,tower,bear' && R.obstacles.filter(o => o.id === 'oki').length === 3 }", 10000)
    oki_2d = await pk.evaluate("() => [...document.querySelectorAll('#world .oki')].map(e => getComputedStyle(e).display)")
    await pk.evaluate('() => Room.setZoom(0, 0)'); await pk.wait_for_timeout(1500)
    await shot(pk, 'room3d_oki')
    await pk.evaluate("async () => { for (const id of ['sofa', 'tower', 'bear']) await Act.run('oki', { id, on:false }); applyRoom(); }")
    oki_off = await poll(pk, "() => { const R = Room3D.api._.R; return !Object.keys(R.okiIt).length && !R.obstacles.some(o => o.id === 'oki') }", 10000)
    print('3D の おきもの：', oki_on, oki_2d, '→ しまう', oki_off)
    if not (oki_on and oki_2d == ['none', 'none', 'none'] and oki_off):
        bad.append(f'3D の おきもの：出す {oki_on} 2D {oki_2d} しまう {oki_off}')
    # ごはん皿（2026-12-15）：3D にも 子の 数だけ・その子の 色（3びきめを ほしぞらに）・えらんで いる 子の 皿が よける まるの 1つめ・ごはんは その子の 皿だけ・2D の 皿は かくれる
    await pk.evaluate("async () => { await Act.run('room', { cat:'bowl', id:'star', who:3 }); applyRoom(); }")
    bw_on = await poll(pk, """() => { const R = Room3D.api._.R, sel = Kids.sel, cs = Bowls.cells();
      return R.it.bowls && R.it.bowls.length === 3 && R.obstacles[0].id === 'bowl' && Math.abs(R.obstacles[0].u - cs[sel][0]) < 1e-6 && Math.abs(R.obstacles[0].v - cs[sel][1]) < 1e-6
        && R.it.bowls[2].children[0].material.color.getHexString() === '46508a' && R.it.bowls[0].children[0].material.color.getHexString() === '6fc3ae' && Math.abs(R.it.bowls[0].scale.x - .82) < 1e-6; }""", 10000)
    bw_2d = await pk.evaluate("() => [...document.querySelectorAll('#world .bowl')].map(e => getComputedStyle(e).display)")
    await pk.evaluate("() => { me().stats.full = 30; feed(); }")
    bw_fill = await poll(pk, "() => { const R = Room3D.api._.R, sel = Kids.sel; return Object.keys(R.foods).every(k => R.foods[k].visible === (Number(k) === sel)); }", 6000)
    await pk.wait_for_timeout(1200)
    await shot(pk, 'room3d_bowls')
    await poll(pk, '() => !Pet.busy', 12000)
    bw_off = await pk.evaluate("() => Object.values(Room3D.api._.R.foods).every(f => !f.visible)")
    print('3D の ごはん皿：', bw_on, bw_2d, 'ごはん', bw_fill, '→', bw_off)
    if not (bw_on and bw_2d == ['none', 'none', 'none'] and bw_fill and bw_off):
        bad.append(f'3D の ごはん皿：{bw_on} 2D {bw_2d} ごはん {bw_fill} {bw_off}')
    await pk.evaluate("() => { S.kids = S.kids.filter(k => k.no === 3); ensureState(S); Kids.sel = 1; Game.start(); }")   # ほかの 子が へる（2ひきめを けす）
    one = await poll(pk, "() => Room3D.on && Room3D.api.mates().filter(Boolean).length === 1 && Mates.list.length === 1", 10000)
    await pk.evaluate('() => Room3D.toggle()')
    back = await poll(pk, "() => !Room3D.on && Mates.list.length === 1 && getComputedStyle(Mates.list[0].el).display !== 'none'", 10000)
    await pk.evaluate("() => localStorage.setItem('uchinoko-biyori:room3d', '1')")   # えらんだ 見え方を もとに（つぎの ためしは 3D を えらんで ある 端末）
    if not (on and got and k0['sel'] == 1 and k0['hid'] == ['none', 'none'] and pt['canvas'] and k1['sel'] == pt.get('no') and k1['name'] == names.get(pt.get('no'))
            and k1['swapped'] and k1['on'] and one and back):
        bad.append(f'多頭飼い（3D の ほかの 子） on {on} 2ひき {got} {k0} タップ {pt} → {k1} へる {one} 2D {back}')
    print('3D の ほかの 子：', {'2ひき': got, 'はじめ': k0, 'タップの 点': pt, 'タップ': k1, 'へる': one, '2D': back})
    await pk.close()
    # 10. ファイルが こわれて いる（integrity が あわない）：2D の まま ひとこと。じぶんで スイッチを おした ときは えらんだ 見え方も 2D に・シートは とじずに
    #     スイッチの 下に 文（うしろの トーストは 見えないので 出さない）。なおれば 3D に できる
    async def broken(route):
        await route.fulfill(status=200, content_type='text/javascript; charset=utf-8', body='window.UchinokoRoom3D = {};')
    await ctx.route('**/room3d-*.js', broken)
    p2 = await new_page()
    miss = '3D の おへやを よみこめませんでした'
    await poll(p2, "() => !Room3D.busy && (window.__toasts || []).length > 0", 30000)
    k1 = await state(p2)
    await p2.evaluate("() => { document.getElementById('toast').classList.remove('show'); __toasts.length = 0; }")
    await menu(p2)
    k1m = await state(p2)
    await p2.click('#m3d .nsw')
    await poll(p2, "() => !Room3D.busy && localStorage.getItem('uchinoko-biyori:room3d') === '0'", 30000)
    await p2.wait_for_timeout(500)
    k2 = await state(p2)
    await shot(p2, 'room3d_menu_fail')
    await ctx.unroute('**/room3d-*.js', broken)
    await p2.click('#m3d .nsw')
    fixed = await poll(p2, '() => Room3D.on', 60000)
    shut2 = await shut(p2)
    if not (not k1['on'] and k1['toasts'] == [miss] and k1['pref'] == '1' and k1['art'] != 'none' and not k1['busy'] and (k1m['sw'] or {}).get('checked') == 'false'
            and not k2['on'] and k2['toasts'] == [] and k2['pref'] == '0' and k2['cv'] == 0 and k2['open'] and (k2['sw'] or {}).get('checked') == 'false'
            and (k2['sw'] or {}).get('small') == 'いまは よみこめませんでした' and not (k2['sw'] or {}).get('off') and fixed and shut2):
        bad.append(f'こわれた ファイル {k1} → {k2} なおる {fixed} とじる {shut2}')
    await p2.close()
    # 11. WebGL 2 が つかえなく なった 端末（まえは うごいた しるしと えらんだ 3D が のこって いる）：3D に しようと して 作れない → 2D の まま ひとこと・
    #     ためしなおして スイッチを しまう・えらんだ 見え方も しるしも もどす
    cant = 'この 端末では 3D の おへやに できませんでした'
    p3 = await new_page('window.__noGL = true;')
    await poll(p3, '() => !Room3D.busy && Room3D.gl === false', 30000)
    await p3.wait_for_timeout(300)
    await menu(p3)
    w = await state(p3)
    if not (not w['ok'] and w['open'] and w['sw'] is None and not w['on'] and w['cv'] == 0 and w['art'] != 'none' and w['toasts'] == [cant] and w['pref'] == '0' and w['glKey'] == '0' and w['gl'] is False):
        bad.append(f'WebGL が つかえなく なった {w}')
    await p3.close()
    # 12. はじめから WebGL 2 が ない 端末（しるし なし）：スイッチを いちども 出さない・ひとことも なし（2D の まま）。
    #     しばらく して（たまたま つくれなかった だけの とき）つかえる ように なって いたら、つぎの 見なおしで スイッチを 出せる
    p4 = await new_page("try { localStorage.removeItem('uchinoko-biyori:room3d-gl'); localStorage.removeItem('uchinoko-biyori:room3d'); } catch(e){} window.__noGL = true;")
    await p4.evaluate("() => { let v = Room3D.ok; window.__seen = v; Object.defineProperty(Room3D, 'ok', { get(){ return v; }, set(x){ v = x; if (x) window.__seen = true; }, configurable: true }); }")
    await poll(p4, '() => Room3D.gl === false', 30000)
    await p4.wait_for_timeout(300)
    n0 = await state(p4)
    seen0 = await p4.evaluate('window.__seen')
    await p4.evaluate("() => { window.__noGL = false; Room3D.glAt = -1e9; Room3D.check(); }")
    again_gl = await poll(p4, '() => Room3D.ok', 20000)
    n1b = await state(p4)
    if not (not n0['ok'] and not seen0 and not n0['tip'] and not n0['on'] and n0['toasts'] == [] and n0['pref'] is None and n0['glKey'] == '0' and n0['glEarly'] == 0 and n0['art'] != 'none'
            and again_gl and n1b['gl'] is True and n1b['glKey'] == '1'):
        bad.append(f'WebGL なし {n0}（ボタンが 出た：{seen0}）→ つかえる ように なった {again_gl} {n1b}')
    await p4.close()
    print('3D の おへや（/%s）：' % sub, {'スイッチ': [sw.get('box'), sw.get('after'), sw2.get('after')], 'ひとこと': [bool(tipped), (h['tip'] or {}).get('tail'), h['menu']], 'とじる': [closed, closed2], '絵': px, 'きめを さげても': qd, '季節の かざり（立体）': [len(sd['got']) - len(off), sd['all']], 'わくと うちのこ': [b['pet'][:2], b['mid']], 'ごはん': f, '回転': [c['view']['q'], t1['view']['q']],
          '指': round(daz, 2), 'なでる': [box['pets'], pets], 'きせかえ': [sorted(wr['on']), wr['same'], wr['strawEars'], sorted(wr['off'])], '家具': furn, '子が かわる': [[(r['id'], r['rebuilt'], r['px'], r.get('groom'), r.get('paw')) for r in kd['list']], bk['ruff']], '2D に': e['pref'], 'ひらきなおす': auto, 'こわれた': [k1['toasts'], k2['pref'], (k2['sw'] or {}).get('small'), fixed], 'WebGL が つかえなく なった': [not w['ok'], w['toasts'], w['glKey']], 'WebGL なし': [not n0['ok'], seen0, again_gl],
          '下見': [a['glN'], a['glEarly'], a['glKey']]})
    if bad:
        errors.append('3D の おへやが ちがいます：' + ' / '.join(bad))
    await ctx.close()


async def stage3_checks(page, snap, errors):
    """だんかい 3（docs/MOTION_DESIGN.md 13章。2026-11-27）：ゆかの かげ（おへや〈げいで まわらない〉・パズル・ポップアップ。絵の かげは けす）、
    くるっと 1回転（Pet.spin：よこ → 反対の よこ → 正面）、ばんざいの 前あし（すわると ふわっと けす）、きせかえを とじると くるっと「にあう？」、
    げい「おすわり」（たって まって → くるっと すわる）、パズルの ばんざい → ふだん・のこり 3手で 前のめり"""
    bad = []
    await page.evaluate("() => { clearTimeout(idleT); window.__idle = window.idleTick; window.idleTick = () => {}; Pet.wake(); Pet.stopGesture(); Pet.setPose('sit'); Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); }")
    sh = await page.evaluate('''() => { const f = Pet.el.querySelector('.pet-floor i'), s = Pet.el.querySelector('.pv-shadow');
        Pet.el.classList.add('tr-roll'); const fl = Pet.el.querySelector('.pet-floor');
        const anim = document.getAnimations().some(a => a.effect && a.effect.target === fl); Pet.el.classList.remove('tr-roll');
        return { floor: !!f && getComputedStyle(f).display !== 'none', svg: getComputedStyle(s).display, outside: !Pet.el.querySelector('#petArt .pet-floor'), anim }; }''')
    if not (sh['floor'] and sh['svg'] == 'none' and sh['outside'] and sh['anim']):
        bad.append(f'かげ：{sh}')
    await page.evaluate("() => { window.__sp = Pet.spin(); }")
    await page.wait_for_timeout(260); a = await page.evaluate(POSE_STATE_JS)
    await page.wait_for_timeout(340); b = await page.evaluate(POSE_STATE_JS)
    await page.evaluate('async () => await window.__sp'); await page.wait_for_timeout(120); c = await page.evaluate(POSE_STATE_JS)
    spin_ok = a['side'] and not a['dirl'] and b['side'] and b['dirl'] and not c['side'] and not c['dirl'] and c['pose'] == 'sit'
    ch = await page.evaluate('''async () => { Pet.setPose('cheer'); await sleep(450); const v = getComputedStyle(Pet.el.querySelector('.pvx-beg')).display;
        Pet.setPose('sit'); const leave = Pet.el.classList.contains('leave-cheer'); await sleep(500);
        return { v, leave, gone: getComputedStyle(Pet.el.querySelector('.pvx-beg')).display }; }''')
    await page.evaluate("() => { dressShow = true; closeSheet(); }")
    await page.wait_for_timeout(420); spun = await page.evaluate("Pet.el.classList.contains('tr-spin2')")
    await page.wait_for_timeout(1100); said = await page.evaluate("document.querySelector('#bubble').textContent")
    await page.wait_for_timeout(1500)
    # すみに いたら、まんなかへ あるいて こっちを むいて すわってから くるっ（2026-11-27 オーナーの 声）
    await page.evaluate("() => { clearTimeout(idleT); Pet.setPose('sit'); Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x - Room.len(24); Pet.y = OUTFIT_SPOT.y - Room.len(5); Pet.apply(); document.querySelector('#bubble').textContent = ''; }")
    await page.wait_for_timeout(100)
    await page.evaluate("() => { dressShow = true; closeSheet(); }")
    await page.wait_for_timeout(700); w1 = await page.evaluate("({ pose: Pet.pose, side: Pet.el.classList.contains('view-side'), spin: Pet.el.classList.contains('tr-spin2') })")
    await page.wait_for_timeout(1250); w2 = await page.evaluate("({ pose: Pet.pose, mid: Pet.x === OUTFIT_SPOT.x && Pet.y === OUTFIT_SPOT.y, spin: Pet.el.classList.contains('tr-spin2') })")
    await snap('stage3_outfit_center')
    await page.wait_for_timeout(1300); w3 = await page.evaluate("document.querySelector('#bubble').textContent")
    await page.wait_for_timeout(1500)
    await page.evaluate("() => { clearTimeout(idleT); Pet.setPose('sit'); Pet.el.style.transition = 'none'; Pet.x = OUTFIT_SPOT.x; Pet.y = OUTFIT_SPOT.y; Pet.apply(); }")
    walk_ok = (w1['pose'] == 'walk' and w1['side'] and not w1['spin'] and w2['mid']
               and w2['pose'] == 'sit' and w2['spin'] and w3 == 'にあう？')
    trick = await page.evaluate('''async () => { const t = (TRICKS[S.pet.species] || []).find(x => x.anim === 'sit'); if (!t) return 'none';
        const orig = Act.run; Act.run = function(type){ if (type === 'trick'){ Act.run = orig; return Promise.resolve({ ok:true, success:true, known:true, ev:[], after:[] }); } return orig.apply(this, arguments); };
        doTrick(t); await sleep(600); const w = Pet.pose; await sleep(1100); const s1 = Pet.pose, sq = Pet.el.classList.contains('tr-sit');
        for (let i = 0; i < 80 && Pet.busy; i++) await sleep(100);
        return [w, s1, sq, Pet.pose, Pet.busy]; }''')
    await page.evaluate("() => { clearTimeout(idleT); }")
    await snap('stage3_trick_sit')
    pz = await page.evaluate('''async () => { PuzzleUI.open(); await sleep(300); const el = document.querySelector('#pzPet');
        if (!el) return 'closed';
        const floor = !!el.querySelector(':scope > .pet-floor'), svg = getComputedStyle(el.querySelector('.pv-shadow')).display;
        PuzzleUI.hurray(300); const ch = el.classList.contains('pose-cheer'); await sleep(450); const back = !el.classList.contains('pose-cheer');
        PuzzleUI.g.left = 3; PuzzleUI.pose(PuzzleUI.basePose()); const lean = el.classList.contains('pose-lean');
        return { floor, svg, ch, back, lean }; }''')
    await snap('stage3_puzzle_lean')
    await page.evaluate("() => PuzzleUI.close()"); await page.wait_for_timeout(300)
    pop = await page.evaluate('''async () => { Modal.show({ label:'t', html:() => `${petCard('', MPET.joy)}<h3>ためし</h3><button class="btn primary" type="button" data-close>OK</button>` });
        await sleep(500); const m = document.querySelector('.levelup .mpet');
        return { cls: m ? m.className : '', svg: m ? getComputedStyle(m.querySelector('.pv-shadow')).display : '', floor: m ? getComputedStyle(m, '::before').content : '' }; }''')
    await snap('stage3_popup')
    await page.evaluate("() => { const b = document.querySelector('.levelup .btn.primary'); if (b) b.click(); }"); await page.wait_for_timeout(400)
    print('だんかい 3：かげ', sh, '／ くるっ', spin_ok, '／ ばんざい', ch, '／ きせかえ', spun, said, '／ まんなかへ', walk_ok, '／ おすわり', trick, '／ パズル', pz, '／ ポップアップ', pop['cls'])
    if not spin_ok:
        bad.append(f'くるっと 1回転：{a} {b} {c}')
    if not (ch['v'] == 'inline' and ch['leave'] and ch['gone'] == 'none'):
        bad.append(f'ばんざい：{ch}')
    if not (spun and said == 'にあう？'):
        bad.append(f'きせかえを 見せる：{spun} {said!r}')
    if not walk_ok:
        bad.append(f'きせかえを 見せる（まんなかへ）：{w1} {w2} {w3!r}')
    if trick != 'none' and trick != ['stand', 'sit', True, 'sit', False]:
        bad.append(f'げい「おすわり」：{trick}')
    if not (isinstance(pz, dict) and pz['floor'] and pz['svg'] == 'none' and pz['ch'] and pz['back'] and pz['lean']):
        bad.append(f'パズル：{pz}')
    if not ('pose-cheer' in pop['cls'] and 'm-hop' in pop['cls'] and pop['svg'] == 'none' and pop['floor'] not in ('', 'none')):
        bad.append(f'ポップアップ：{pop}')
    await page.evaluate("() => { Pet.setPose('sit'); window.idleTick = window.__idle; }")
    if bad:
        errors.append('だんかい 3 が ちがいます：' + ' / '.join(bad))


async def pome_checks(page, snap, errors, args):
    """ポメと風の帰り道（2026-12-01。ホーム画面版と LINE版。2026-12-02 から Claude版も）：「あそぶ」の 4つめ「ぼうけん」→ ページごと うつる #pomePage（たてむきの 帯＋ゲームの iframe）・
    「ホーム画面に 追加」の カード（ホーム画面版だけ。LINE版・Claude版は ボタンも カードも 出さない）・とじると もどる・よこむきの まま とじたら「たてに もどしてね」。
    LINE版は よこむき（LINE の 帯の 下＝852×349・667×331）で ゲームが セーフエリアの 内がわ（左右 44・下 21 と Android の すき間）に 入るかも。
    Claude版は ゲームが アーティファクトの 自分の ファイル（games/pome/index.html）・ひとことに「この 端末だけ」（パソコンには キーボードの 1行も）。
    くわしい ためし（よこむきの プレイ・氷・回転・クリアの 記録）は tools/pome_check.py --app（--line・--claude）"""
    await page.click('#actPlay'); await page.wait_for_timeout(450)
    tile = await page.evaluate("""() => { const t = document.querySelector('#sheet .playpick'), b = t && t.querySelector('[data-play="pome"]');
        return { has: !!b, n: t ? t.querySelectorAll('.tile').length : 0, cls: t ? t.className : '', text: b ? b.textContent.replace(/\\s+/g, ' ').trim() : '' }; }""")
    print('ぼうけんの タイル：', tile)
    if not (tile['has'] and tile['n'] == 4 and 'play4' in tile['cls'] and 'run3' not in tile['cls'] and tile['text'].startswith('ぼうけん')):
        errors.append(f'「あそぶ」に ぼうけんの タイルが ありません：{tile}')
        await page.evaluate('closeSheet()'); await page.wait_for_timeout(400)
        return
    # ひとこと：Claude版だけ「この 端末だけ」の 1行（タッチの ない 端末＝パソコンには キーボードの 1行も）。ホーム画面版・LINE版には 出ない
    NOTE = "() => [...document.querySelectorAll('#sheet .note')].map(e => e.textContent).filter(t => t.indexOf('ぼうけんは') === 0)"
    note = await page.evaluate(NOTE)
    here = len(note) == 1 and 'この 端末だけに のこるよ' in note[0]
    if args.claude:
        await snap('pome_pick')
        await page.evaluate("() => { closeSheet(); window.__pc = PomeUI.pc; PomeUI.pc = () => true; }"); await page.wait_for_timeout(400)
        await page.click('#actPlay'); await page.wait_for_timeout(450)
        pc = await page.evaluate(NOTE)
        await snap('pome_pick_pc')
        await page.evaluate("() => { closeSheet(); PomeUI.pc = window.__pc; }"); await page.wait_for_timeout(400)
        await page.click('#actPlay'); await page.wait_for_timeout(450)
        if not (here and 'キーボード' not in note[0] and len(pc) == 1 and 'この 端末だけに のこるよ' in pc[0] and 'キーボード' in pc[0] and pc[0].count('この 端末だけ') == 1):
            errors.append(f'Claude版の ぼうけんの ひとこと（この 端末だけ・パソコンの 1行）が ちがいます：{note} / {pc}')
    elif len(note) != 1 or here or 'キーボード' in note[0]:
        errors.append(f'ぼうけんの ひとことが ちがいます（「この 端末だけ」は Claude版だけ）：{note}')
    await page.click('[data-play="pome"]')
    ready = await poll(page, """() => { const f = document.querySelector('#pomePage iframe'); try { const d = f && f.contentDocument;
        return !!(d && d.readyState === 'complete' && d.querySelector('#rotate')); } catch(e){ return false; } }""", 15000)
    await page.wait_for_timeout(500)
    await snap('pome_portrait')
    info = await page.evaluate("""() => { const pg = document.querySelector('#pomePage'), f = pg && pg.querySelector('iframe');
        let rot = null; try { rot = getComputedStyle(f.contentDocument.querySelector('#rotate')).display; } catch(e){}
        const x = pg.querySelector('.pome-bar [data-p="x"]').getBoundingClientRect();
        const t = pg.querySelector('.pome-title').getBoundingClientRect();
        return { inert: !!document.querySelector('#app').inert, rot, top: Math.round(f.getBoundingClientRect().top), scroll: document.scrollingElement.scrollWidth > innerWidth + 1,
                 src: f.getAttribute('src'), add: !!pg.querySelector('[data-p="add"]'), mid: Math.round(t.left + t.width / 2 - innerWidth / 2), bottom: Math.round(innerHeight - f.getBoundingClientRect().bottom),
                 xHit: !!document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2).closest('[data-p="x"]'), x2: getComputedStyle(pg.querySelector('.pome-x2')).display }; }""")
    print('ぼうけんの ページ（たてむき）：', info)
    if not (ready and info['inert'] and info['rot'] not in (None, 'none') and info['top'] >= 64 and not info['scroll'] and info['xHit'] and info['x2'] == 'none'):
        errors.append(f'ぼうけんの ページが ちがいます：{info}')
    if args.line:
        # LINE版：ゲームは いちばん上の /games/pome/・「ホーム画面に 追加」は 出さない（題は まんなか）・Android版LINE の 下の すき間の ぶん iframe を 上げる
        add = await page.evaluate("() => { PomeUI.add(); return !!document.querySelector('.pome-over'); }")
        if not (info['src'] == '/games/pome/' and not info['add'] and not add and abs(info['mid']) <= 1 and info['bottom'] == (args.android_inset or 0)):
            errors.append(f'LINE版の ぼうけんの ページが ちがいます（場所・カードなし・題の 位置・下の すき間）：{info} add={add}')
        await page.click('#pomePage .pome-bar [data-p="x"]'); await page.wait_for_timeout(500)
    elif args.claude:
        # Claude版：ゲームは アーティファクトの 自分の ファイル（相対の パス・ファイルの 名前まで）・「ホーム画面に 追加」は 出さない（題は まんなか）・sandbox なし
        add = await page.evaluate("() => { PomeUI.add(); return !!document.querySelector('.pome-over'); }")
        box = await page.evaluate("() => { const f = document.querySelector('#pomePage iframe'); return { sandbox: f.hasAttribute('sandbox'), path: new URL(f.src).pathname, dir: typeof POME_DIR !== 'undefined' && POME_DIR }; }")
        if not (info['src'] == 'games/pome/index.html' and box == {'sandbox': False, 'path': '/games/pome/index.html', 'dir': 'games/pome/index.html'}
                and not info['add'] and not add and abs(info['mid']) <= 1 and info['bottom'] == 0):
            errors.append(f'Claude版の ぼうけんの ページが ちがいます（場所・カードなし・題の 位置）：{info} {box} add={add}')
        await page.click('#pomePage .pome-bar [data-p="x"]'); await page.wait_for_timeout(500)
    else:
        await pome_card_checks(page, snap, errors)
    gone = await page.evaluate("""() => ({ page: !!document.querySelector('#pomePage'), inert: !!document.querySelector('#app').inert,
        open: document.documentElement.classList.contains('pome-open'), focus: document.activeElement && document.activeElement.id })""")
    if gone['page'] or gone['inert'] or gone['open'] or gone['focus'] != 'actPlay':
        errors.append(f'ぼうけんの ページが とじません：{gone}')
    await pome_behind_checks(page, snap, errors, args)


async def pome_card_checks(page, snap, errors):
    """ホーム画面版だけ：「ホーム画面に 追加」の カード（ブラウザ・アプリの 中）。さいごに 帯の × で とじる"""
    await page.click('#pomePage [data-p="add"]'); await page.wait_for_timeout(300)
    await snap('pome_add')
    card = await page.evaluate("""() => { const o = document.querySelector('.pome-over'); if (!o) return null; const c = o.querySelector('.pome-card').getBoundingClientRect();
        return { href: o.querySelector('a.btn.primary').getAttribute('href'), url: o.querySelector('.pome-url').value, fit: c.top >= 0 && c.bottom <= innerHeight && c.left >= 0 && c.right <= innerWidth,
                 p5: o.textContent.includes('クリアの きろくは、ここの ぼうけんとは べつに なるよ') }; }""")
    if not (card and card['href'] == 'games/pome/' and card['url'].endswith('/games/pome/') and card['fit'] and card['p5']):
        errors.append(f'ぼうけんの「ホーム画面に 追加」の カードが ちがいます：{card}')
    await page.click('.pome-over [data-a="ok"]'); await page.wait_for_timeout(200)
    # ホーム画面の アプリとして ひらいている とき（iPhone の standalone）：「ひとりで ひらく」は 出さない（同じ 画面で ゲームに うつって もどれなく なる。2026-12-01 オーナーの 実機）
    app = await page.evaluate('''() => { const f = PomeUI.inApp; PomeUI.inApp = () => true; PomeUI.add(); PomeUI.inApp = f; const o = document.querySelector('.pome-over');
        const r = { link: !!o.querySelector('a.btn'), primary: (o.querySelector('.btn.primary') || {}).dataset ? o.querySelector('.btn.primary').dataset.a : null, text: o.textContent.replace(/\\s+/g, ' ') }; return r; }''')
    await page.wait_for_timeout(200)
    await snap('pome_add_app')
    if app['link'] or app['primary'] != 'copy' or 'Safari を ひらいて' not in app['text']:
        errors.append(f'ぼうけんの「ホーム画面に 追加」（アプリの 中）が ちがいます：{app}')
    await page.click('.pome-over [data-a="ok"]'); await page.wait_for_timeout(200)
    await page.click('#pomePage .pome-bar [data-p="x"]'); await page.wait_for_timeout(500)


async def pome_behind_checks(page, snap, errors, args):
    # ---- 2026-12-01 診断 P-4：ひらいている あいだ、うしろの おへやは とまる（しぐさ・ひまな ときの 行動・天気の もようの アニメ）。とじると うごく ----
    PLAY = """() => { const w = document.querySelector('#weather'), prev = w.className; w.className = 'weather w-snow';
        const st = getComputedStyle(w).animationPlayState; w.className = prev;
        return { weather: st, gesture: Object.keys(GESTURE).some(id => Pet.canGesture(id)) }; }"""
    await page.evaluate('PomeUI.open()'); await page.wait_for_timeout(400)
    behind = await page.evaluate(PLAY)
    await page.evaluate('PomeUI.close()'); await page.wait_for_timeout(300)
    after = await page.evaluate(PLAY)
    # パズルの うしろも 同じ（天気の アニメ。3つの 版）
    await page.evaluate('PuzzleUI.open()'); await page.wait_for_timeout(500)
    pz = await page.evaluate(PLAY)
    await page.evaluate('PuzzleUI.close()'); await page.wait_for_timeout(400)
    print('ぼうけんの うしろの おへや（P-4）：', {'ぼうけん': behind, 'とじた あと': after, 'パズル': pz})
    if behind['weather'] != 'paused' or behind['gesture'] or after['weather'] != 'running' or pz['weather'] != 'paused' or pz['gesture']:
        errors.append(f'ぼうけん・パズルの うしろで おへやが とまりません（P-4）：{behind} {after} {pz}')
    size = page.viewport_size
    ctx = page.context
    # ---- よこむき：ゲームが 画面に 入るか（LINE版は LINE の 帯の 下の 大きさ 852×349・667×331 で、セーフエリアの かわりの 値の 内がわ）。
    #      よこむきの まま とじたら「たてに もどしてね」（トーストと うちのこ。2026-12-01 オーナー決定）。たてに もどすと きえる ----
    for w, h in ([(852, 349), (667, 331)] if args.line else [(844, 390)]):
        await page.evaluate('PomeUI.open()')
        await poll(page, """() => { const f = document.querySelector('#pomePage iframe'); try { const d = f && f.contentDocument;
            return !!(d && d.readyState === 'complete' && d.querySelector('#home')); } catch(e){ return false; } }""", 15000)
        await page.set_viewport_size({'width': w, 'height': h}); await page.wait_for_timeout(900)
        land = await page.evaluate("""() => { const pg = document.querySelector('#pomePage'), f = pg.querySelector('iframe'), r = f.getBoundingClientRect(), d = f.contentDocument, W = f.contentWindow;
            const x = pg.querySelector('.pome-x2').getBoundingClientRect(), hit = document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2);
            const inside = sel => { const e = d.querySelector(sel); if (!e) return null; const b = e.getBoundingClientRect(); return b.width > 0 && b.left >= 0 && b.top >= 0 && b.right <= W.innerWidth && b.bottom <= W.innerHeight; };
            return { rect: [r.left, r.top, innerWidth - r.right, innerHeight - r.bottom].map(Math.round), bar: getComputedStyle(pg.querySelector('.pome-bar')).display,
                     rotate: getComputedStyle(d.querySelector('#rotate')).display, home: !d.querySelector('#home').hidden, begin: inside('#begin'), choose: inside('#choose'),
                     scroll: d.scrollingElement.scrollHeight > W.innerHeight + 1 || d.scrollingElement.scrollWidth > W.innerWidth + 1,
                     x2: [Math.round(x.left), Math.round(x.top)], x2Hit: !!(hit && hit.closest('.pome-x2')) }; }""")
        await snap(f'pome_landscape_{w}x{h}')
        want = [44, 0, 44, max(21, args.android_inset or 0)] if args.line else [0, 0, 0, 0]
        if not (land['rect'] == want and land['bar'] == 'none' and land['rotate'] == 'none' and land['home'] and land['begin'] and land['choose'] and not land['scroll']
                and land['x2Hit'] and land['x2'][0] >= want[0] + 10):
            errors.append(f'よこむき {w}×{h} の ぼうけんが ちがいます：{land}（iframe の まわりは {want} の はず）')
        await page.evaluate('() => { lastChat = now(); }')   # ひまな ときの おしゃべり（30秒に 1回まで）が この 0.5秒に かさなると ふきだしが 入れかわる（たまに しっぱいした）
        await page.click('#pomePage .pome-x2'); await page.wait_for_timeout(500)
        hint = await page.evaluate("() => ({ page: !!document.querySelector('#pomePage'), toast: document.querySelector('#toast').textContent, show: document.querySelector('#toast').classList.contains('show'), say: document.querySelector('#bubble').textContent })")
        await snap(f'pome_closed_landscape_{w}x{h}')
        print(f'ぼうけん（よこむき {w}×{h}）：', land, hint)
        if hint['page'] or not ('たてに もどしてね' in hint['say'] or (hint['show'] and 'たてに もどしてね' in hint['toast'])):   # ねている ときは トースト
            errors.append(f'よこむきの まま とじた ときの「たてに もどしてね」が ありません：{hint}')
        await page.set_viewport_size(size); await page.wait_for_timeout(3000)
    # たてむきで とじた ときは 出さない
    await page.evaluate('PomeUI.open()'); await page.wait_for_timeout(300)
    await page.evaluate('PomeUI.close()'); await page.wait_for_timeout(300)
    quiet = await page.evaluate("() => ({ show: document.querySelector('#bubble').classList.contains('show') || document.querySelector('#toast').classList.contains('show'), toast: document.querySelector('#bubble').textContent + document.querySelector('#toast').textContent })")
    if quiet['show'] and 'たてに' in quiet['toast']:
        errors.append(f'たてむきで とじたのに「たてに もどしてね」が 出ました：{quiet}')
    if not args.line and not args.claude:   # カードは ホーム画面版だけ
        await pome_card_landscape(page, snap, errors, size)
    await pome_offline_checks(page, snap, errors, ctx)


async def pome_card_landscape(page, snap, errors, size):
    # ---- 診断 P-2（ホーム画面版だけ）：カードを 出した まま よこむき（667×375）。カードが 画面より 高くても、指で スクロールして「とじる」に とどく ----
    ctx = page.context
    await page.evaluate('PomeUI.open()'); await page.wait_for_timeout(300)
    await page.evaluate('PomeUI.add()'); await page.wait_for_timeout(200)
    await page.set_viewport_size({'width': 667, 'height': 375}); await page.wait_for_timeout(600)
    CARD = """() => { const c = document.querySelector('.pome-card'), b = c.querySelector('[data-a="ok"]').getBoundingClientRect(), r = c.getBoundingClientRect();
        const hit = document.elementFromPoint(b.left + b.width / 2, Math.max(0, Math.min(innerHeight - 1, b.top + b.height / 2)));
        return { sh: c.scrollHeight, ch: c.clientHeight, top: Math.round(c.scrollTop), x: Math.round(r.left + r.width / 2), y: Math.round(r.top + 40),
                 okIn: b.top >= 0 && b.bottom <= innerHeight, okHit: !!(hit && hit.closest('[data-a="ok"]')) }; }"""
    c0 = await page.evaluate(CARD)
    cdp = await ctx.new_cdp_session(page)
    for _ in range(3):
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': c0['x'], 'y': c0['y'] + 200}]})
        for i in range(1, 9):
            await cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': c0['x'], 'y': c0['y'] + 200 - 25 * i}]}); await page.wait_for_timeout(16)
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); await page.wait_for_timeout(350)
    c1 = await page.evaluate(CARD)
    await snap('pome_add_landscape')
    print('ぼうけんの カード（よこむき 667×375。P-2）：', c0, '→', c1)
    if not (c0['sh'] > c0['ch'] and not c0['okIn'] and c1['top'] > 0 and c1['okIn'] and c1['okHit']):
        errors.append(f'よこむきで ぼうけんの カードの「とじる」に とどきません（P-2）：{c0} → {c1}')
    await page.evaluate('PomeUI.close()')
    await page.set_viewport_size(size); await page.wait_for_timeout(3000)


async def pome_offline_checks(page, snap, errors, ctx):
    # ---- 診断 P-3：電波が ない ときは ひらかずに ひとこと。ひらいても ゲームが 出ない ときは 画面に 文 ----
    await ctx.set_offline(True)
    await page.evaluate('PomeUI.open()'); await page.wait_for_timeout(300)
    off = await page.evaluate("() => ({ page: !!document.querySelector('#pomePage'), toast: document.querySelector('#toast').textContent, show: document.querySelector('#toast').classList.contains('show') })")
    await snap('pome_offline_toast')
    await ctx.set_offline(False)
    if off['page'] or not off['show'] or 'ネットに つないで' not in off['toast']:
        errors.append(f'電波が ない ときの ぼうけんが ちがいます（P-3）：{off}')
    await page.wait_for_timeout(2700)

    async def no_game(route):   # とどかない まね（abort だと ブラウザの エラーの ページに ためしの init script が 入って sessionStorage の 例外に なるので、404 の ページで）
        await route.fulfill(status=404, content_type='text/html', body='<!doctype html><title>404</title>not found')
    await page.route('**/games/pome/**', no_game)
    await page.evaluate('PomeUI.open()')
    shown = await poll(page, "!!document.querySelector('#pomePage .pome-off')", 13000)
    await page.wait_for_timeout(200)
    await snap('pome_off')
    msg = await page.evaluate("""() => { const e = document.querySelector('#pomePage .pome-off'), x = document.querySelector('#pomePage .pome-bar [data-p="x"]').getBoundingClientRect();
        return { text: e ? e.textContent : null, xHit: !!document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2).closest('[data-p="x"]') }; }""")
    await page.unroute('**/games/pome/**', no_game)
    print('ぼうけんが ひらけない とき（P-3）：', off, msg)
    if not (shown and msg['text'] and 'ネットに つないで' in msg['text'] and msg['xHit']):
        errors.append(f'ゲームが 出ない ときの 文が ありません（P-3）：{msg}')
    await page.evaluate('PomeUI.close()'); await page.wait_for_timeout(300)


async def run_checks(page, ctx, snap, errors, args, port):
    """うちのこラン（ホーム画面版だけ。2026-11-21 P2・2026-11-22 P3・P4）：「あそぶ」の「ラン」→ ページ #runPage の コースを えらぶ 画面（3コース・あそびかた）→
    こうえんの スタート → 指の スワイプ・タップ → アプリを はなれたら ひとやすみ → ゴール（ほうび・ベスト・アルバム。はやすぎる タイムは 切る）→
    つぎの コースへ（うみべ）→ コースを えらぶ（ベストが 出る）→ こうえん → × → とじたら ぜんぶ 片づく。WebGL が ない 端末・ファイルが よめない（integrity が あわない）とき。
    ゴールまでの 通しは tools/run/run_shots.py（時計を とめて とる）"""
    if not await page.evaluate("typeof RunUI !== 'undefined'"):
        print('ラン：この版には ない（RUN_HOME=0）')
        return
    await page.click('#actPlay'); await page.wait_for_timeout(450)
    tile = await page.evaluate(RUN_TILE_JS)
    if tile['off'] is not None:
        errors.append(f'「あそぶ」に ランが ありません：{tile}')
        await page.click('#sheet [data-close]'); await page.wait_for_timeout(350)
        return
    await page.click('[data-play="run"]')
    if not await poll(page, "() => !!document.querySelector('#runPage .run-sel .run-course')", 90000):
        errors.append('ランの コースを えらぶ 画面が 出ません：' + await page.evaluate("() => (document.querySelector('#runPage') || {}).textContent || ''"))
        await page.evaluate('() => RunUI.close()')
        return
    await page.wait_for_timeout(300)
    await snap('run_select')
    sel = await page.evaluate(RUN_SEL_JS)
    print('ランの コースを えらぶ 画面：', sel)
    if not (sel['title'] == 'うちのこラン' and sel['courses'] == ['park', 'beach', 'forest'] and sel['maps'] == 3 and sel['fit'] and not sel['scroll']
            and sel['inert'] and not sel['ctl'] and sel['xHit'] and 'まだ きろく なし' in sel['best'][0] and 'あと3回' in sel['note']):
        errors.append(f'ランの コースを えらぶ 画面が ちがいます：{sel}')
    await page.click('#runPage [data-s="help"]'); await page.wait_for_timeout(400)
    await snap('run_select_help')
    hp = await page.evaluate("() => { const c = document.querySelector('#runPage .run-over .run-card'), r = c && c.getBoundingClientRect(); return r ? [Math.round(r.top), Math.round(r.bottom), innerHeight] : null; }")
    if not (hp and hp[0] >= 0 and hp[1] <= hp[2]):
        errors.append(f'ランの あそびかた（コースを えらぶ 画面）が 入りきっていません：{hp}')
    await page.click('#runPage [data-s="ok"]'); await page.wait_for_timeout(300)
    await page.click('#runPage [data-course="park"]')
    if not await poll(page, '() => !!(RunUI.ctl && RunUI.ctl.frames > 1)', 90000):
        errors.append('ランが はじまりません：' + await page.evaluate("() => (document.querySelector('#runPage') || {}).textContent || ''"))
        await page.evaluate('() => RunUI.close()')
        return
    await page.wait_for_timeout(300)
    await snap('run_ready')
    fit = await page.evaluate(RUN_FIT_JS)
    fit['select'] = await page.evaluate("() => !!document.querySelector('#runPage [data-m=\"select\"]')")
    print('ランの 画面：', fit)
    if not (fit['card'] and fit['card'][0] >= 0 and fit['card'][2] <= fit['vw'] and fit['card'][3] <= fit['vh'] and fit['x'] and fit['x'][0] >= 0
            and fit['xHit'] and not fit['sheet'] and fit['inert'] and not fit['scroll'] and fit['bottom'] <= fit['vh'] - args.android_inset and fit['select']):
        errors.append(f'ランの 画面が 入りきっていません：{fit}')
    # スタートの 前（とまっている あいだ）は 3D を 描かない（かわった すぐあとの 0.6秒・3こま だけ。レビュー R3-4。2026-11-28）
    await page.wait_for_timeout(1200)
    f1 = await page.evaluate('() => RunUI.ctl.frames')
    await page.wait_for_timeout(1000)
    f2 = await page.evaluate('() => RunUI.ctl.frames')
    print('ランの スタート前の こま：', f1, '→', f2)
    if f2 != f1:
        errors.append(f'ランの スタート前も 3D を 描きつづけています（{f1} → {f2}）')
    await page.click('#runPage [data-run="help"]'); await page.wait_for_timeout(400)
    await snap('run_help')
    fit = await page.evaluate(RUN_FIT_JS)
    if not (fit['card'] and fit['card'][1] >= 0 and fit['card'][3] <= fit['vh']):
        errors.append(f'ランの あそびかたが 入りきっていません：{fit}')
    await page.click('#runPage [data-m="ok"]'); await page.wait_for_timeout(300)
    await page.click('#runPage [data-m="go"]')
    await page.wait_for_timeout(700)
    await snap('run_countdown')
    if not await poll(page, "() => RunUI.ctl.sim.status === 'running'", 90000, 30):
        errors.append('ランの 3・2・1 が おわりません')
    # 指（ヘッドレスの 3D は おそく、指の イベントは こまに あわせて とどくので、この あいだだけ うちのこの 足を とめて まがりかどの 前で ためす）：左へ スワイプで レーンを うつる・うえへ スワイプで ジャンプ・タップ（おやつが たまっていないので ダッシュしない）。ページは うごかない
    cdp = await ctx.new_cdp_session(page)

    async def finger(kind, x, y):
        await cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [] if kind == 'touchEnd' else [{'x': x, 'y': y}]})

    async def swipe(dx, dy):
        cx, cy = 195, 520
        await finger('touchStart', cx, cy)
        for i in range(1, 6):
            await finger('touchMove', cx + dx * i / 5, cy + dy * i / 5); await page.wait_for_timeout(12)
        await finger('touchEnd', 0, 0); await page.wait_for_timeout(60)
    await page.evaluate(RUN_SPY_JS)
    await page.evaluate('() => { RunUI.ctl.sim.player.speed = 0; }')
    lane0 = await page.evaluate('() => RunUI.ctl.sim.player.lane')
    await swipe(-70, 6)
    lane1 = await page.evaluate('() => RunUI.ctl.sim.player.lane')
    await page.wait_for_timeout(80)
    await swipe(4, -70)
    await page.wait_for_timeout(80)
    await page.evaluate(RUN_TAP_JS)                                      # おやつが たまっていない：ダッシュしない
    await page.evaluate('() => { RunUI.ctl.sim.gauge = 20; }')
    await page.evaluate(RUN_TAP_JS)                                      # 20こ：ダッシュ
    rt = await page.evaluate('() => Object.assign(__rt, { y1: scrollY, dash: RunUI.ctl.sim.dashCount, boost: RunUI.ctl.sim.player.boost > 0, s: RunUI.ctl.sim.player.s })')
    await page.evaluate('() => { RunUI.ctl.sim.player.speed = 9.6; }')
    print('ランの 指：', {'lane': [lane0, lane1], **rt})
    if not (rt['s'] < 58 and lane1 == max(-1, lane0 - 1) and rt['inputs'][:4] == ['left:true', 'jump:true', 'dash:false', 'dash:true'] and rt['dash'] == 1
            and rt['boost'] and rt['ev'] >= 10 and rt['still'] == rt['ev'] and rt['y1'] == rt['y0']):
        errors.append(f'ランの 指の 操作が ちがいます：lane {lane0}→{lane1} {rt}')
    await snap('run_running')
    # アプリを はなれた（visibilitychange）→ ひとやすみ。もどっても 時計は すすまない（「つづける」を おすまで）
    await page.evaluate("() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }")
    await page.wait_for_timeout(300)
    t0 = await page.evaluate('() => [RunUI.ctl.sim.status, RunUI.ctl.sim.time]')
    await page.evaluate("() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); }")
    await page.wait_for_timeout(900)
    t1 = await page.evaluate('() => [RunUI.ctl.sim.status, RunUI.ctl.sim.time]')
    await snap('run_pause')
    if not (t0[0] == 'paused' and t1[0] == 'paused' and t1[1] == t0[1]):
        errors.append(f'アプリを はなれても ランが とまりません：{t0} {t1}')
    await page.click('#runPage [data-m="resume"]'); await page.wait_for_timeout(500)
    # ゴール（ゴールの すこし 前へ とばす＝タイムが ありえないほど はやい → いちばん はやい タイムに 切る）：ほうび・ベスト・アルバム・ゴールの カード
    s0 = await page.evaluate('() => ({ love: S.stats.love, run: JSON.parse(JSON.stringify(S.run)), album: S.album.length, puzzle: Rules.puzzleLeft(S) })')
    await page.evaluate('() => { const sim = RunUI.ctl.sim; sim.player.s = sim.layout.length - 1.5; sim.waitingTurn = null; }')
    if not await poll(page, "() => RunUI.ctl.sim.status === 'finished' && !!document.querySelector('#runPage .run-rec .run-rec-h')", 60000, 30):
        errors.append('ランが ゴールしません：' + await page.evaluate("() => RunUI.ctl.sim.status"))
    await page.wait_for_timeout(300)
    await snap('run_result')
    fin = await page.evaluate('''() => ({ love: S.stats.love, run: JSON.parse(JSON.stringify(S.run)), min: RUN.courses.park.min, album: S.album.slice(0, 3).map(a => a.ti),
        rec: document.querySelector('#runPage .run-rec').textContent.replace(/\\s+/g, ' ').trim(), puzzle: Rules.puzzleLeft(S),
        next: (document.querySelector('#runPage [data-m="next"]') || {}).textContent || '', select: !!document.querySelector('#runPage [data-m="select"]'),
        saved: JSON.parse(localStorage.getItem('uchinoko-biyori:v1') || '{}').run, quality: RunUI.ctl.quality })''')
    print('ランの ゴール：', {k: v for k, v in fin.items() if k != 'saved'})
    if not (fin['run']['games'] == s0['run']['games'] + 1 and fin['run']['n'] == s0['run']['n'] + 1 and fin['run']['best'].get('park') == fin['min']
            and abs(fin['love'] - s0['love'] - 2) < 1e-6 and 'はじめての きろく' in fin['rec'] and 'ごきげん+5' in fin['rec'] and fin['puzzle'] == s0['puzzle']
            and 'はじめての ラン' in fin['album'] and any('こうえんで さいこう きろく' in a for a in fin['album']) and 'うみべ' in fin['next'] and fin['select']):
        errors.append(f'ランの ゴールの ほうび・きろくが ちがいます：{s0} → {fin}')
    # レベルアップの ポップアップが 出ていたら けす（ランの ページの 上に 出る）
    await page.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; }")
    # つぎの コースへ（うみべの スタート）→ コースを えらぶ（こうえんの ベストが 出る）→ こうえん
    await page.click('#runPage [data-m="next"]')
    if not await poll(page, "() => !!(RunUI.ctl && RunUI.ctl.course === 'beach' && RunUI.ctl.frames > 1)", 90000):
        errors.append('つぎの コース（うみべ）が はじまりません')
    await page.wait_for_timeout(300)
    await snap('run_ready_beach')
    await page.click('#runPage [data-m="select"]')
    if not await poll(page, "() => !!document.querySelector('#runPage .run-sel .run-course') && !RunUI.ctl", 30000):
        errors.append('「コースを えらぶ」で もどりません')
    sel2 = await page.evaluate(RUN_SEL_JS)
    if not (sel2['best'][0].startswith('ベスト') and 'まだ きろく なし' in sel2['best'][1] and sel2['canvas'] == 0 and 'あと2回' in sel2['note']):
        errors.append(f'コースを えらぶ 画面に ベストが 出ません・3D が のこっています：{sel2}')
    await page.click('#runPage [data-course="park"]')
    if not await poll(page, '() => !!(RunUI.ctl && RunUI.ctl.frames > 1)', 90000):
        errors.append('こうえんが もういちど はじまりません')
    await page.click('#runPage [data-m="go"]')
    if not await poll(page, "() => RunUI.ctl.sim.status === 'running'", 90000, 30):
        errors.append('ランの 3・2・1 が おわりません（2回め）')
    st = await page.evaluate('() => RunUI.ctl.sim.status')
    # ×：走っている ときは ひとやすみ、もう1回で とじる。とじたら 描く ループ・WebGL・ページ・リスナーが のこらない
    await page.click('#runPage [data-run="x"]'); await page.wait_for_timeout(300)
    st2 = await page.evaluate('() => RunUI.ctl.sim.status')
    await page.evaluate('() => { window.__gl = RunUI.ctl.renderer.getContext(); window.__ctl = RunUI.ctl; }')
    await page.click('#runPage [data-run="x"]'); await page.wait_for_timeout(500)
    f0 = await page.evaluate('() => window.__ctl.frames')
    await page.wait_for_timeout(600)
    left = await page.evaluate('''() => ({ page: !!document.querySelector('#runPage'), canvas: document.querySelectorAll('canvas').length,
        cls: document.documentElement.classList.contains('run-open'), inert: !!document.querySelector('#app').inert, ctl: !!RunUI.ctl,
        lost: window.__gl.isContextLost(), frames: window.__ctl.frames, focus: document.activeElement && document.activeElement.id })''')
    print('ランを とじた：', {'resume': st, 'x': st2, 'frames0': f0, **left})
    if not (st == 'running' and st2 == 'paused' and not left['page'] and left['canvas'] == 0 and not left['cls'] and not left['inert'] and not left['ctl']
            and left['lost'] and left['frames'] == f0 and left['focus'] == 'actPlay'):
        errors.append(f'ランを とじても のこっています：{st} {st2} {f0} {left}')
    # アジリティ（P4）：えらぶ（切りかえ）→ バランス → シーソーで とまる（指）→ まつ → タップ（指）→ ゴール（ほうび・ベスト）
    await agility_checks(page, ctx, snap, errors, args)
    # WebGL 2 が ない 端末：「この端末では あそべません」で ひらかない（ファイルも 読まない）
    p2 = await ctx.new_page()
    p2.on('pageerror', lambda e: errors.append('WebGLなし：' + str(e)))
    await p2.add_init_script(NO_WEBGL_JS)
    await p2.goto(f'http://127.0.0.1:{port}/'); await p2.wait_for_timeout(1500)
    await p2.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; }")
    await p2.click('#actPlay'); await p2.wait_for_timeout(500)
    nogl = await p2.evaluate(RUN_TILE_JS)
    await p2.screenshot(path=os.path.join(args.out, 'run_nogl.png'))
    await p2.click('[data-play="run"]', force=True); await p2.wait_for_timeout(600)   # aria-disabled（Playwright は おせないと みる）
    nogl['open'] = await p2.evaluate("() => !!document.querySelector('#runPage') || !!document.querySelector('script[src*=\"run-\"]')")
    print('ラン（WebGL なし）：', nogl)
    if not (nogl['off'] == 'true' and 'あそべません' in nogl['text'] and 'あそべません' in nogl['note'] and not nogl['open']):
        errors.append(f'WebGL が ない ときの ランの 出かたが ちがいます：{nogl}')
    await p2.close()
    # ファイルが こわれていた（integrity が あわない）：読まずに「よみこめませんでした」→ とじる
    p3 = await ctx.new_page()
    p3.on('pageerror', lambda e: errors.append('こわれた ファイル：' + str(e)))

    async def broken(route):
        r = await route.fetch()
        await route.fulfill(response=r, body=(await r.body()) + b'\n;window.__tampered = 1;\n')
    await p3.route('**/run-*.js', broken)
    await p3.goto(f'http://127.0.0.1:{port}/'); await p3.wait_for_timeout(1500)
    await p3.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; RunUI.open(); }")
    await poll(p3, "() => /よみこめません/.test((document.querySelector('#runPage') || {}).textContent || '')", 20000)
    bad = await p3.evaluate("() => ({ text: (document.querySelector('#runPage') || {}).textContent || '', run: typeof UchinokoRun !== 'undefined', tampered: !!window.__tampered })")
    await p3.screenshot(path=os.path.join(args.out, 'run_loadfail.png'))
    await p3.click('#runPage .btn.primary'); await p3.wait_for_timeout(400)
    bad['closed'] = not await p3.evaluate("() => !!document.querySelector('#runPage')")
    print('ラン（ファイルが こわれていた）：', {k: (v.strip()[:30] if isinstance(v, str) else v) for k, v in bad.items()})
    if not ('よみこめませんでした' in bad['text'] and not bad['run'] and not bad['tampered'] and bad['closed']):
        errors.append(f'こわれた ランの ファイルを 止められません：{bad}')
    await p3.close()


RUN_AGI_JS = r"""() => { const c = RunUI.ctl, sim = c && c.sim, b = sim && sim.activeSeesaw, cue = document.querySelector('#runPage .run-cue'), stop = document.querySelector('#runPage .run-stop');
  return c ? { mode: c.mode, course: c.course, status: sim.status, stopped: sim.stopped, phase: b ? b.state.phase : null, s: Math.round(sim.player.s * 100) / 100,
    cue: cue && !cue.hidden ? cue.textContent.replace(/\s+/g, ' ').trim() : '', stop: !!stop && !stop.hidden, steps: [...document.querySelectorAll('#runPage .run-step')].map(e => e.dataset.state),
    results: [...sim.results.entries()] } : null; }"""
RUN_AGI_HOLD_JS = r"""() => { const sim = RunUI.ctl.sim, o = sim.layout.obstacles[1], st = sim.seesaws.get(o.id), step = sim.step.bind(sim);
  window.__agiHold = true; sim.step = dt => { if (!window.__agiHold) step(dt); };
  sim.results.set(0, true); sim.cleared = 1;
  st.phase = 'approach'; Object.assign(sim.player, { s: o.s - .3, lane: o.lane, x: o.lane * 2 });
  /* 1こまだけ すすめて いたの 上の 高さ・かたむきを いれる */
  window.__agiHold = false; sim.step(.001); window.__agiHold = true; }"""
RUN_AGI_FIN_JS = r"""() => ({ love: S.stats.love, run: JSON.parse(JSON.stringify(S.run)), min: RUN.courses.balance.min, album: S.album.slice(0, 2).map(a => a.ti + '／' + a.su),
  card: document.querySelector('#runPage .run-card').textContent.replace(/\s+/g, ' ').trim(), puzzle: Rules.puzzleLeft(S), result: RunUI.ctl.sim.result,
  next: (document.querySelector('#runPage [data-m="next"]') || {}).textContent || '', saved: JSON.parse(localStorage.getItem('uchinoko-biyori:v1') || '{}').run })"""


async def agility_checks(page, ctx, snap, errors, args):
    """アジリティ（2026-11-22 P4。ホーム画面版だけ）：ひらく → 「アジリティ」に 切りかえ（4コース）→ バランスの スタート → はしる →
    シーソーの 手前で したに スワイプ（指）で とまる → いたが さがるまで まつ → タップ（指）で すすむ → シーソーは クリア → したで とまる（「とまっているよ」）→
    ゴール（合計は いちばん はやい タイムに 切る・ほうび・ノーミス・ベスト・アルバム）→ コースを えらぶ（アジリティの まま・ベスト）→ とじる"""
    await page.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; RunUI.open(); }")
    if not await poll(page, "() => !!document.querySelector('#runPage .run-sel .run-course')", 90000):
        errors.append('アジリティ：コースを えらぶ 画面が 出ません')
        await page.evaluate('() => RunUI.close()')
        return
    await page.click('#runPage [data-mode="agility"]'); await page.wait_for_timeout(400)
    await snap('agi_select')
    sel = await page.evaluate(RUN_SEL_JS)
    sel['pressed'] = await page.evaluate("() => [...document.querySelectorAll('#runPage [data-mode]')].map(b => b.dataset.mode + ':' + b.getAttribute('aria-pressed'))")
    print('アジリティの コースを えらぶ 画面：', sel)
    if not (sel['courses'] == ['first-field', 'zigzag', 'balance', 'hill-field'] and sel['maps'] == 4 and not sel['scroll'] and sel['xHit'] and not sel['ctl']
            and sel['pressed'] == ['race:false', 'agility:true'] and all('まだ きろく なし' in b for b in sel['best'])):
        errors.append(f'アジリティの コースを えらぶ 画面が ちがいます：{sel}')
    await page.click('#runPage [data-course="balance"]')
    if not await poll(page, "() => !!(RunUI.ctl && RunUI.ctl.mode === 'agility' && RunUI.ctl.course === 'balance' && RunUI.ctl.frames > 1)", 90000):
        errors.append('アジリティ（バランス）が はじまりません')
        await page.evaluate('() => RunUI.close()')
        return
    await page.wait_for_timeout(300)
    await snap('agi_ready')
    fit = await page.evaluate(RUN_FIT_JS)
    print('アジリティの 画面：', fit)
    if not (fit['card'] and fit['card'][0] >= 0 and fit['card'][2] <= fit['vw'] and fit['card'][3] <= fit['vh'] and fit['xHit'] and fit['inert'] and not fit['scroll']
            and fit['bottom'] <= fit['vh'] - args.android_inset):
        errors.append(f'アジリティの 画面が 入りきっていません：{fit}')
    await page.click('#runPage [data-m="go"]')
    if not await poll(page, "() => RunUI.ctl.sim.status === 'running'", 90000, 30):
        errors.append('アジリティの 3・2・1 が おわりません')
    # ヘッドレスの 3D は おそいので、はじめの 障害物（わっか）は クリアした ことにして、シーソーの いたの 上（まんなかの すこし 手前）へ。
    # 指の あいだは うちのこを とめておく（step を とめる。指の 入力は すぐ ルールに とどく）
    await page.evaluate(RUN_AGI_HOLD_JS)
    await page.wait_for_timeout(400)
    await snap('agi_seesaw_brake')
    a0 = await page.evaluate(RUN_AGI_JS)
    cdp = await ctx.new_cdp_session(page)

    async def finger(kind, x, y):
        await cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [] if kind == 'touchEnd' else [{'x': x, 'y': y}]})
    cx, cy = 195, 520
    await finger('touchStart', cx, cy)
    for i in range(1, 6):
        await finger('touchMove', cx + 2 * i / 5, cy + 70 * i / 5); await page.wait_for_timeout(12)
    await finger('touchEnd', 0, 0); await page.wait_for_timeout(300)
    a1 = await page.evaluate(RUN_AGI_JS)
    await snap('agi_seesaw_wait')                                       # とまった まま（いたが さがるまで まってね）
    await page.evaluate('() => { window.__agiHold = false; }')
    if not await poll(page, "() => { const b = RunUI.ctl.sim.activeSeesaw; return !!b && b.state.phase === 'ready'; }", 60000, 30):
        errors.append('シーソーの いたが さがりません')
    await page.wait_for_timeout(250)
    await snap('agi_seesaw_tap')
    a3 = await page.evaluate(RUN_AGI_JS)
    await page.evaluate(RUN_TAP_JS)                                      # タップ：また すすむ
    await page.wait_for_timeout(100)
    a4 = await page.evaluate(RUN_AGI_JS)
    if not await poll(page, '() => RunUI.ctl.sim.results.has(1)', 60000, 30):
        errors.append('シーソーを とおりぬけません')
    await page.wait_for_timeout(250)
    a5 = await page.evaluate(RUN_AGI_JS)
    print('アジリティの シーソー：', {'brake': a0, 'swipe': a1, 'ready': a3, 'tap': a4, 'after': a5})
    if not (a0['phase'] == 'approach' and 'したに スワイプ' in a0['cue'] and a1['stopped'] and a1['phase'] == 'hold' and not a1['stop'] and 'まってね' in a1['cue']
            and a3['phase'] == 'ready' and 'タップで すすむ' in a3['cue'] and not a3['stop']
            and not a4['stopped'] and a4['phase'] in ('exit', None) and [1, True] in a5['results'] and a5['steps'][:2] == ['clear', 'clear'] and a5['steps'][2] == 'next'):
        errors.append(f'シーソー（とまる・まつ・タップ）が ちがいます：{a0} {a1} {a3} {a4} {a5}')
    # したで とまる（シーソーの 外）→「とまっているよ タップで すすむ」→ タップで また すすむ（この あいだも うちのこの 足は とめておく。
    # ヘッドレスは おそく、そのあいだに つぎの 障害物〈トンネル〉を とおりすぎて ミスに なるため）
    await page.evaluate("() => { window.__agiHold = true; RunUI.ctl.sim.input('brake'); }")
    await page.wait_for_timeout(300)
    a6 = await page.evaluate(RUN_AGI_JS)
    await snap('agi_stopped')
    await page.evaluate(RUN_TAP_JS)
    await page.wait_for_timeout(150)
    a7 = await page.evaluate(RUN_AGI_JS)
    if not (a6['stopped'] and a6['stop'] and not a7['stopped'] and not a7['stop']):
        errors.append(f'「とまっているよ」が ちがいます：{a6} {a7}')
    # ゴール（ゴールの すこし 前へ とばす＝合計が ありえないほど はやい → バランスの いちばん はやい タイムに 切る）
    s0 = await page.evaluate('() => ({ love: S.stats.love, run: JSON.parse(JSON.stringify(S.run)), puzzle: Rules.puzzleLeft(S) })')
    # ゴールの すこし 前へ とばすので、とちゅうの 障害物は クリアした ことに する（とばした シーソーは「とまれなかった」ミスに なるため）
    await page.evaluate('() => { const sim = RunUI.ctl.sim; for (const o of sim.layout.obstacles) if (!sim.results.has(o.id)){ sim.results.set(o.id, true); sim.cleared++; } sim.player.s = sim.layout.length - 1.5; window.__agiHold = false; }')
    if not await poll(page, "() => RunUI.ctl.sim.status === 'finished' && !!document.querySelector('#runPage .run-rec .run-rec-h')", 60000, 30):
        errors.append('アジリティが ゴールしません：' + await page.evaluate("() => RunUI.ctl.sim.status"))
    await page.wait_for_timeout(300)
    await snap('agi_result')
    fin = await page.evaluate(RUN_AGI_FIN_JS)
    print('アジリティの ゴール：', {k: v for k, v in fin.items() if k not in ('saved', 'card')}, fin['card'][:90])
    ok_reward = (fin['run']['n'] == s0['run']['n'] + 1 and abs(fin['love'] - s0['love'] - 2) < 1e-6) if s0['run']['n'] < 3 else fin['run']['n'] == 3
    if not (fin['run']['games'] == s0['run']['games'] + 1 and fin['run']['clears'] == s0['run']['clears'] + 1 and fin['run']['best'].get('balance') == fin['min']
            and ok_reward and fin['puzzle'] == s0['puzzle'] and 'ノーミスで ゴール！' in fin['card'] and 'ごうけい' in fin['card'] and 'はじめての きろく' in fin['card']
            and any(a.startswith('バランスで さいこう きろく') and 'ノーミス' in a for a in fin['album']) and 'おかの ひろば' in fin['next']
            and fin['saved'] and fin['saved']['best'].get('balance') == fin['min']):
        errors.append(f'アジリティの ゴールの ほうび・きろくが ちがいます：{s0} → {fin}')
    await page.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; }")
    # コースを えらぶ（アジリティの まま・ベスト）→ とじる（ぜんぶ 片づく）
    await page.click('#runPage [data-m="select"]')
    if not await poll(page, "() => !!document.querySelector('#runPage .run-sel .run-course') && !RunUI.ctl", 30000):
        errors.append('アジリティ：「コースを えらぶ」で もどりません')
    sel2 = await page.evaluate(RUN_SEL_JS)
    if not (sel2['courses'] == ['first-field', 'zigzag', 'balance', 'hill-field'] and sel2['best'][2].startswith('ベスト') and sel2['canvas'] == 0):
        errors.append(f'アジリティの コースを えらぶ 画面に ベストが 出ません：{sel2}')
    await page.click('#runPage [data-s="x"]'); await page.wait_for_timeout(500)
    left = await page.evaluate("() => ({ page: !!document.querySelector('#runPage'), canvas: document.querySelectorAll('canvas').length, inert: !!document.querySelector('#app').inert, ctl: !!RunUI.ctl })")
    if left['page'] or left['canvas'] or left['inert'] or left['ctl']:
        errors.append(f'アジリティを とじても のこっています：{left}')


async def line_run_edges(page, ctx, snap, errors, args):
    """LINE版の うちのこラン（P6）：ページの 中で スクロールできる ところ（コースの 一覧）の はしで 引っぱっても、ブラウザの 動きを とめる
    （LINE が ミニアプリを 小さく しない ように）。まんなかでは ふつうに スクロールできる。ひくい 画面で アジリティの 4コースを"""
    vw, vh = (int(x) for x in args.size.lower().split('x'))
    await page.set_viewport_size({'width': vw, 'height': 520})
    await page.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; RunUI.mode = 'agility'; RunUI.open(); }")
    if not await poll(page, "() => !!document.querySelector('#runPage .run-sel .run-course')", 90000):
        errors.append('LINE版の ラン：コースを えらぶ 画面が 出ません')
        await page.set_viewport_size({'width': vw, 'height': vh})
        return
    await page.wait_for_timeout(300)
    cdp = await ctx.new_cdp_session(page)
    await page.evaluate("""() => { window.__edge = []; document.addEventListener('touchmove', e => __edge.push(e.defaultPrevented), false); }""")

    async def swipe(dy):
        x, y = 195, 300
        await page.evaluate('() => { __edge = []; }')
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
        for i in range(1, 6):
            await cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x, 'y': y + dy * i / 5}]}); await page.wait_for_timeout(16)
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); await page.wait_for_timeout(250)
        return await page.evaluate("() => { const b = document.querySelector('#runPage .run-sel-body'); return { top: Math.round(b.scrollTop), max: b.scrollHeight - b.clientHeight, prevented: __edge.filter(Boolean).length, moves: __edge.length }; }")
    down = await swipe(120)      # いちばん 上で 下へ：とめる（LINE の 最小化）
    up = await swipe(-120)       # 上へ：ふつうに スクロール
    await page.evaluate("() => { const b = document.querySelector('#runPage .run-sel-body'); b.scrollTop = b.scrollHeight; }")
    await page.wait_for_timeout(100)
    end = await swipe(-120)      # いちばん 下で 上へ：とめる
    await snap('line_run_select_low')
    print('LINE版の ランの はし：', {'down': down, 'up': up, 'end': end})
    if not (down['max'] > 0 and down['moves'] and down['prevented'] == down['moves'] and down['top'] == 0
            and up['top'] > 0 and up['prevented'] == 0 and end['moves'] and end['prevented'] == end['moves']):
        errors.append(f'LINE版の ランの 一覧の はしで ブラウザの 動きを とめていません：{down} {up} {end}')
    await page.evaluate('() => RunUI.close()')
    await page.set_viewport_size({'width': vw, 'height': vh})
    await page.wait_for_timeout(300)


# Claude版のクラウド（window.claude の db・user）の まね。__cloud.doc＝クラウドの セーブ、delay＝get の 返事まで（ミリ秒）、sets＝書いたもの
CLAUDE_MOCK = r'''(() => {
  const C = window.__cloud = JSON.parse(sessionStorage.getItem('cloud') || 'null') || { doc:null, delay:0, sets:[] };
  const keep = () => sessionStorage.setItem('cloud', JSON.stringify(C));
  window.claude = { use: async name => {
    if (name === 'db') return { doc: path => ({
      get: async () => { await new Promise(r => setTimeout(r, C.delay)); return { exists: !!C.doc, data: () => JSON.parse(JSON.stringify(C.doc)) }; },
      set: async v => { C.sets.push({ name: v.pet && v.pet.name, created: v.created }); C.doc = JSON.parse(JSON.stringify(v)); keep(); },
    }) };
    if (name === 'user') return { id: async () => 'u-smoke' };
    /* ダウンロード（引っこしファイル。2026-12-03）：わたした ものは window.__dl に、window.__dlNo で「ことわった」 */
    if (name === 'downloads') return { save: async o => {
      if (window.__dlNo) throw Object.assign(new Error('declined'), { code:'declined' });
      (window.__dl = window.__dl || []).push({ filename:o.filename, data:String(o.data) }); } };
    throw Object.assign(new Error('not in this test'), { code:'not_granted' });
  } };
})();'''


CLAUDE_ROOT = os.path.join(ROOT, 'src', 'out', 'claude')   # build.sh が 作る Claude版（アーティファクトに 出す 形：index.html と run-<ハッシュ>.js）


async def claude_cloud(args):
    """Claude版：はじめての端末で、クラウドの セーブが 届く前に はじめての画面を 進めても、クラウドの子を 上書きしない（診断 3-7）。
    うちのこラン（P5）：ホーム画面版と 同じ ためし（run_checks・agility_checks）と、ほうび・ベストが クラウドの セーブに 入るか。
    ぼうけん（2026-12-02）：入口と ページ（pome_checks）・クラウドの セーブに なにも 書かない"""
    from playwright.async_api import async_playwright
    if not os.path.isfile(os.path.join(CLAUDE_ROOT, 'index.html')):
        print('src/out/claude/index.html が ありません（sh src/build.sh）')
        return 1
    httpd, port = serve(CLAUDE_ROOT)
    errors, results = [], []
    os.makedirs(args.out, exist_ok=True)

    def ok(cond, label, info=None):
        results.append(cond)
        print(('  ok   ' if cond else '  FAIL ') + label + ('' if cond or info is None else '  ' + json.dumps(info, ensure_ascii=False)[:300]))

    cloud_pet = sample_state()
    cloud_pet['pet']['name'] = 'クラウド'
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=CHROMIUM_ARGS)

        async def open_page(doc, delay, name):
            ctx = await browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True,
                                            has_touch=True, timezone_id='Asia/Tokyo', locale='ja-JP', service_workers='block')
            await ctx.add_init_script(NO_TITLE_JS)
            page = await ctx.new_page()
            page.on('pageerror', lambda e: errors.append(f'{name}: {e}'))
            await page.add_init_script("if(!sessionStorage.getItem('cloud'))sessionStorage.setItem('cloud', %s);" %
                                       json.dumps(json.dumps({'doc': doc, 'delay': delay, 'sets': []})) + CLAUDE_MOCK)
            await page.goto(f'http://127.0.0.1:{port}/')
            await page.wait_for_timeout(400)
            return ctx, page

        async def state(page):
            return await page.evaluate('''() => ({ name: S && S.pet && S.pet.name, onboard: !document.getElementById('onboard').hidden,
                checking: Persist.checking, line: (() => { const e = document.getElementById('obCheck'); return e && !e.hidden ? e.textContent : ''; })(),
                go: (() => { const e = document.getElementById('edGo'); return e ? e.textContent : ''; })(),
                toast: document.getElementById('toast').classList.contains('show') ? document.getElementById('toast').textContent : '',
                sets: window.__cloud.sets.map(s => s.name), cloud: window.__cloud.doc && window.__cloud.doc.pet.name })''')

        async def new_child(page, go=True):
            await page.click('#obManual'); await page.wait_for_timeout(300)
            await page.click('[data-g="shiba"]'); await page.fill('#edName', 'あたらしい')
            if go:
                await page.click('#edGo'); await page.wait_for_timeout(300)

        print('A. クラウドが 答える前に「この子とくらす」を 押した（クラウドに 子が いる）')
        ctx, page = await open_page(cloud_pet, 3000, 'A')
        s = await state(page)
        ok(s['onboard'] and s['checking'] and 'たしかめています' in s['line'], 'はじめての画面に「たしかめています」の 1行', s)
        await new_child(page)
        s = await state(page)
        ok(s['onboard'] and 'たしかめています' in s['go'], '「この子とくらす」は まつ（ボタンに「たしかめています…」）', s)
        await page.screenshot(path=os.path.join(args.out, 'claude_A_wait.png'))
        await page.wait_for_timeout(3500)
        s = await state(page)
        ok(not s['onboard'] and s['name'] == 'クラウド' and 'あたらしい' not in s['sets'] and s['cloud'] == 'クラウド',
           'クラウドの子で はじまり、クラウドは 上書きしない', s)
        await page.screenshot(path=os.path.join(args.out, 'claude_A_cloud.png'))
        await ctx.close()

        print('B. はじめての画面の とちゅうで クラウドの子が 届いた')
        ctx, page = await open_page(cloud_pet, 2500, 'B')
        await new_child(page, go=False)
        await page.wait_for_timeout(2600)
        s = await state(page)
        ok(not s['onboard'] and s['name'] == 'クラウド' and 'クラウドに いた クラウドと あえたよ' in s['toast'], 'はじめての画面を とじて クラウドの子で はじめる（ひとこと）', s)
        await page.screenshot(path=os.path.join(args.out, 'claude_B_met.png'))
        await page.wait_for_timeout(1800)
        s = await state(page)
        ok('あたらしい' not in s['sets'] and s['cloud'] == 'クラウド', 'クラウドは 上書きしない', s)
        await ctx.close()

        print('C. クラウドに 子が いない')
        ctx, page = await open_page(None, 1500, 'C')
        await new_child(page)
        await page.wait_for_timeout(3500)
        s = await state(page)
        ok(not s['onboard'] and s['name'] == 'あたらしい' and s['cloud'] == 'あたらしい', '新しい子で はじめて クラウドにも 書く', s)
        await ctx.close()

        print('D. クラウドの 返事が とても おそい（8秒より あと）')
        # クラウドの 返事は 13秒（前は 10秒：おそい 作業環境では ボタンを おすまでに 1.5秒より かかり、8秒 まつ 前に 返事が 届いて まちがえた。2026-12-03）
        ctx, page = await open_page(cloud_pet, 13000, 'D')
        await new_child(page)
        await page.wait_for_timeout(8600)
        s = await state(page)
        ok(not s['onboard'] and s['name'] == 'あたらしい', '8秒 まって 新しい子で はじめる', s)
        await page.wait_for_timeout(5500)
        s = await state(page)
        ok(s['name'] == 'クラウド' and 'あたらしい' not in s['sets'] and s['cloud'] == 'クラウド', 'あとから 届いても クラウドの子が 先（クラウドは 上書きしない）', s)
        await ctx.close()

        print('E. この端末に セーブが ある（いままでどおり）')
        # クラウドの 返事は 1.5秒（前は 0.5秒：おそい 作業環境では 端末の セーブを 入れる 前に クラウドの子が 届き、ひらきなおす ときに その子で 上書きして まちがえた。2026-12-03）
        ctx, page = await open_page(cloud_pet, 1500, 'E')
        st = sample_state(); st['pet']['name'] = 'たんまつ'; st['updated'] = cloud_pet['updated'] + 3600e3
        await page.evaluate("v => { localStorage.setItem('uchinoko-biyori:v1', v); }", json.dumps(st))
        await page.reload(); await page.wait_for_timeout(3500)
        s = await state(page)
        ok(s['name'] == 'たんまつ' and s['cloud'] == 'たんまつ', 'この端末の 新しい セーブを クラウドに 書く', s)
        await ctx.close()

        print('F. うちのこラン（P5）：えらぶ → こうえん → ゴール、アジリティの バランス（シーソー）→ ゴール。ほうび・ベストが クラウドに 入る')
        ctx, page = await open_page(cloud_pet, 300, 'F')
        await page.wait_for_timeout(1500)
        await page.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; }")
        shots, n0 = [], len(errors)

        async def snap(name):
            path = os.path.join(args.out, f'claude_{len(shots) + 1:02d}_{name}.png')
            await page.screenshot(path=path)
            shots.append(path)
            for x in await page.evaluate(LOOKS_JS):
                errors.append(f'見た目（{name}）：{x}')
        mode = await page.evaluate("() => [Persist.mode, typeof RunUI, typeof RUN_SRC !== 'undefined' && RUN_SRC, !!(navigator.serviceWorker && navigator.serviceWorker.controller), typeof PomeUI]")
        ok(mode[0] == 'cloud' and mode[1] == 'object' and str(mode[2]).startswith('run-') and not mode[3] and mode[4] == 'object',
           'クラウドの 保存・ランと ぼうけんの 入口が ある・Service Worker なし', mode)
        await snap('room')
        await run_checks(page, ctx, snap, errors, args, port)
        await page.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; }")
        await page.wait_for_timeout(1600)   # クラウドへの 書きこみ（1.2秒 まとめて）
        ok(len(errors) == n0, 'ランの ためし（ホーム画面版と 同じ）', errors[n0:])
        c = await page.evaluate("() => ({ run: window.__cloud.doc && window.__cloud.doc.run, min: { park: RUN.courses.park.min, balance: RUN.courses.balance.min }, local: S.run, album: (window.__cloud.doc.album || []).slice(0, 4).map(a => a.ti) })")
        print('  クラウドの S.run：', json.dumps(c['run'], ensure_ascii=False))
        cr = c['run'] or {}
        ok(cr.get('best') == c['min'] and cr.get('games') == 2 and cr.get('n') == 2 and cr.get('clears') == 2 and cr == c['local']
           and any('こうえんで さいこう きろく' in a for a in c['album']) and any(a.startswith('バランスで さいこう きろく') for a in c['album']),
           'ほうびの 回数・ベスト・アルバムが クラウドの セーブに 入った', c)
        await page.reload(); await page.wait_for_timeout(2500)
        r = await page.evaluate("() => S.run")
        ok(r == cr, 'ひらきなおしても のこる', r)
        # ぼうけん（2026-12-02）：入口・ひとこと（この 端末だけ・パソコンの 1行）・ページ（たてむきの 帯・よこむき・とじた ひとこと・うしろの おへや・電波なし）。
        # クリアの 記録は ゲームが この ブラウザに 書く だけ＝クラウドの セーブ（S）には なにも 入らない
        print('G. ぼうけん（ポメと風の帰り道）：入口と ページ。クラウドの セーブには 書かない')
        await page.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; Nudge.shown = dayKey(); }")
        n1, sets1 = len(errors), await page.evaluate("() => window.__cloud.sets.length")
        await pome_checks(page, snap, errors, args)
        ok(len(errors) == n1, 'ぼうけんの 入口と ページ（ゲームは games/pome/index.html・カードなし・「この 端末だけ」の 1行）', errors[n1:])
        await page.evaluate("() => { localStorage.setItem('pome.courses', JSON.stringify(['1-1'])); localStorage.setItem('pome.clear.1-1', 'true'); }")
        await page.click('#actPlay'); await page.wait_for_timeout(450)
        tile = await page.evaluate("() => document.querySelector('#sheet [data-play=\"pome\"]').textContent.replace(/\\s+/g, ' ')")
        await snap('pome_pick_clear')
        await page.evaluate('closeSheet()'); await page.wait_for_timeout(1800)
        # （品種の 名前 pomeranian は ある。見るのは ゲームの キー pome.… と、S の いちばん上の 名前）
        doc = await page.evaluate("() => ({ doc: JSON.stringify(window.__cloud.doc), s: JSON.stringify(S), sets: window.__cloud.sets.length, keys: Object.keys(S).concat(Object.keys(window.__cloud.doc)).filter(k => k.indexOf('pome') === 0 || k === 'courses') })")
        await page.evaluate("() => { localStorage.removeItem('pome.courses'); localStorage.removeItem('pome.clear.1-1'); }")
        ok('クリア 1 / 32' in tile and 'pome.' not in doc['doc'] and 'pome.' not in doc['s'] and not doc['keys'],
           'クリアの 数は 端末の 記録から（クリア 1 / 32）・クラウドの セーブと S には なにも 書かない', [tile, doc['keys'], doc['sets'] - sets1])
        # 耳・しっぽの えらび方（2026-12-04）：ホーム画面版と 同じ ためし（shape_checks）と、えらんだ 形が クラウドの セーブに 入るか
        print('G2. 「名前・みためを変える」の 耳・しっぽ：えらんだ 形が クラウドの セーブに 入る')
        await page.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; Nudge.shown = dayKey(); }")
        n2, got = len(errors), {}

        async def shape_mid(ear, tail):
            await page.wait_for_timeout(1700)   # クラウドへの 書きこみ（1.2秒 まとめて）
            got.update(await page.evaluate("() => { const L = window.__cloud.doc.pet.look; return { ear: L.ear, tail: L.tail, name: window.__cloud.doc.pet.name }; }"), want=[ear, tail])
        await shape_checks(page, snap, errors, mid=shape_mid)
        ok(len(errors) == n2, '耳・しっぽの えらび方（ホーム画面版と 同じ）', errors[n2:])
        ok(got.get('want') == [got.get('ear'), got.get('tail')] and got.get('name') == 'クラウド', 'えらんだ 耳・しっぽが クラウドの セーブに 入った（名前は そのまま）', got)
        await ctx.close()
        # はじめての 端末（この端末に セーブが ない）：クラウドの子と いっしょに ベストも くる。コースを えらぶ 画面に ベスト
        ctx, page = await open_page(dict(cloud_pet, run=cr), 300, 'F2')
        await page.wait_for_timeout(2500)
        await page.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; RunUI.open(); }")
        await poll(page, "() => !!document.querySelector('#runPage .run-sel .run-course')", 60000)
        await page.wait_for_timeout(300)
        b = await page.evaluate("() => ({ run: S.run, park: 'ベスト ' + runSec(RUN.courses.park.min), best: [...document.querySelectorAll('#runPage .run-cb')].map(e => e.textContent.replace(/\\s+/g, ' ').trim()), note: document.querySelector('#runPage .run-sel-note').textContent })")
        await snap('select_cloud')
        ok(b['run'] == cr and b['best'][0] == b['park'] and 'あと1回' in b['note'], 'はじめての 端末でも クラウドの ベストと きょうの 回数', b)
        await page.evaluate("() => RunUI.close()")
        await ctx.close()
        # 引っこし（2026-12-03：ファイルだけ）：Claude版の「ファイルで保存」は Claude の ダウンロード（できたら「保存しました」・ことわったら「とりやめました」）。
        # ファイルで 受け取ると その子に なり、クラウドの セーブにも 入る
        print('H. 引っこし（ファイルだけ）：Claude の ダウンロードで 保存・ファイルで 受け取る')
        ctx, page = await open_page(cloud_pet, 300, 'H')
        await page.wait_for_timeout(2500)
        await page.evaluate("() => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false; Nudge.shown = dayKey(); openMove(); }")
        await page.wait_for_timeout(450)
        g = await page.evaluate(MOVE_SHEET_JS)
        await page.click('#mvSave'); await page.wait_for_timeout(400)
        dl = await page.evaluate('window.__dl || []')
        msg = (await page.evaluate(MOVE_SHEET_JS))['msg']
        back = await page.evaluate("t => { const r = readMoveCode(t); return r.st ? r.st.pet.name : r.reason; }", dl[0]['data'] if dl else '')
        await page.screenshot(path=os.path.join(args.out, 'claude_move_saved.png'))
        ok(g['ta'] == 0 and g['save'] and g['file'] and 'コピー' not in g['text'] and len(dl) == 1 and dl[0]['filename'] == 'uchinoko-hikkoshi.txt' and back == 'クラウド' and '保存しました' in (msg or ''),
           'Claude の ダウンロードで 保存（「保存しました」）・その ファイルを 読める', [g, [x['filename'] for x in dl], back, msg])
        await page.evaluate('window.__dlNo = true')
        await page.click('#mvSave'); await page.wait_for_timeout(400)
        msg = (await page.evaluate(MOVE_SHEET_JS))['msg']
        ok('とりやめました' in (msg or ''), 'ダウンロードを ことわったら「とりやめました」', msg)
        other = sample_state()
        other['pet']['name'] = 'こむぎ'
        other['created'] -= 30 * 864e5
        await page.set_input_files('#mvFile', files=[move_file(move_code(other))]); await page.wait_for_timeout(400)
        g = await page.evaluate(MOVE_SHEET_JS)
        await page.screenshot(path=os.path.join(args.out, 'claude_move_confirm.png'))
        if g['confirm']:
            await page.click('#mvYes'); await page.wait_for_timeout(2200)
        c = await page.evaluate("() => ({ name: S.pet.name, cloud: window.__cloud.doc && window.__cloud.doc.pet.name })")
        ok('こむぎ' in g['confirm'] and c == {'name': 'こむぎ', 'cloud': 'こむぎ'}, 'ファイルで 受け取ると その子に なり、クラウドの セーブにも 入る', [g['confirm'], c])
        await ctx.close()
        print('  スクリーンショット：' + ', '.join(os.path.basename(x) for x in shots))
        # タイトル画面（Claude版。クラウドに 子は いない・この 端末に セーブが ある）
        await title_checks(browser, port, args, errors, [], label='（Claude版）',
                           init="if(!sessionStorage.getItem('cloud'))sessionStorage.setItem('cloud', %s);" %
                           json.dumps(json.dumps({'doc': None, 'delay': 0, 'sets': []})) + CLAUDE_MOCK)
        await browser.close()
    httpd.shutdown()
    print(f'page errors: {len(errors)}')
    for e in errors:
        print('  ' + e)
    return 0 if all(results) and not errors else 1


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--fresh', action='store_true')
    ap.add_argument('--out', default=os.path.join(ROOT, 'smoke-out'))
    ap.add_argument('--line', action='store_true')
    ap.add_argument('--android-inset', type=int, default=0)
    ap.add_argument('--dark', action='store_true')
    ap.add_argument('--claude', action='store_true')
    ap.add_argument('--size', default='390x844', help='画面の 大きさ（はば x たかさ）。iPhone SE は 375x667、LINE の 中の SE は 375x603 くらい')
    ap.add_argument('--look-changed', action='store_true', help='2D の 見た目を かえる つもり（前と 後の 絵を オーナーに 見せて OK を もらった とき だけ）')
    a = ap.parse_args()
    raise SystemExit(asyncio.run(claude_cloud(a) if a.claude else main(a)))
