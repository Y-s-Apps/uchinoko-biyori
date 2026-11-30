#!/usr/bin/env python3
"""ポメと風の帰り道（2026-12-01）：ゲームの ファイルと、うちのこ日和の 中で 動くかの 確かめ。

ゲームは よそで 作られた キットの dist/ を もとに した games/pome/（2026-12-01 から うちのこ日和で 直している：直した ファイルと 中身は
tools/pome/CHANGES.md、いまの 中身の ハッシュは tools/pome/SHA256SUMS）。キットの 原本の 仕様書・ためし・SHA256SUMS・入力の 記録は _ref/pome-kit/。

  python3 tools/pome_check.py           # 1) games/pome/ を tools/pome/SHA256SUMS と 照合（ファイルの 数も）。キットと ちがう ファイルが CHANGES.md の ものだけか
                                        # 2) キットの Node の ためし（ice・terrain・recovery・falling・guardians・variety）を games/pome/ で、
                                        #    tools/pome/ice_design.mjs（W6 は 走りっぱなしでは とおれず、氷で 止まれば とおれる）・make_routes.mjs（32面の 入力の 再生）
  python3 tools/pome_check.py --touch   # 3) キットの touch_campaign.py（tools/pome/routes.json で 32面を 2本の 指で 再生。数分）も games/pome/ で
  python3 tools/pome_check.py --app     # 4) うちのこ日和の 中で（ホーム画面版。ビルド済みの index.html を 手元で 出す）：
                                        #    「あそぶ」→「ぼうけん」・たてむきの 帯・よこむきの iframe・匿名で はじめから・移動中の 連続ジャンプ・
                                        #    6-1 の 氷（指を 離した 停止・逆入力の 反転・通常床に もどると すぐ 減速）・2-2 の 風の 再上昇・
                                        #    回転と 離席で 一時停止 → つづける・1-1 クリアの 記録・ホーム画面に 追加の カードと 独立した URL
                                        #    （manifest・アイコン 3つ・apple-touch-icon）・親へ もどる・CSP の 違反と ページの エラーが 0
  python3 tools/pome_check.py --app --url https://y-s-apps.github.io/uchinoko-biyori/
                                        #    4) を 公開 URL で（配信の MIME と リダイレクトも 見る）。--shots DIR で スクリーンショット
  python3 tools/pome_check.py --app --url https://y-s-apps.github.io/uchinoko-biyori/ --mirror
                                        #    公開 URL に とどかない 作業環境 用：公開 URL の オリジン・パス・CSP の まま、手元の ファイル（公開中と
                                        #    md5 が 同じか 先に 確かめる）を ブラウザの 中で 配る（Service Worker は とめる。配信の MIME は 見ない）

4) は タッチの エミュレーション（Chromium・CDP の 2本の 指）。ゲームの 時計は キットの ためしと 同じ しかけで 1/120秒 刻みを すすめ、
ゲームの 中の 値を 読むために game.js の うしろに 読みとり用の 1行（window.state）を この ためしの 中だけで 足す（配信する ファイルは かえない）。
実機（iPhone・Android）の 回転・音・ホーム画面への 追加そのものは ここでは 確かめられない。
"""
import argparse, asyncio, hashlib, json, os, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAME = os.path.join(ROOT, 'games', 'pome')
KIT = os.path.join(ROOT, '_ref', 'pome-kit')
OURS = os.path.join(ROOT, 'tools', 'pome')   # うちのこ日和で 直した ぶんの 記録・ハッシュ・入力・ためし
# キットと ちがって よい ファイル（くわしくは tools/pome/CHANGES.md）
CHANGED = {'campaign.js': 'W6 の 氷の しかけ（2026-12-01）', 'render.js': 'W6 の 低い 天井の 絵（2026-12-01）', 'style.css': '左右・ジャンプの ボタンを 大きく（2026-12-01）'}
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

NODE_CHECKS = ['ice', 'terrain', 'recovery', 'falling', 'guardians', 'variety']
# キットの touch_campaign.py と 同じ 読みとり用の 1行（ゲームの モジュールの 中の 値を ためしから 読む）
STATE_LINE = (b'\nwindow.state=()=>({mode,id:run?.course.id,x:run?.x,vx:run?.vx,skidding:run?.skidding,y:run?.y,t:run?.time,returns:run?.returns,'
              b'recovery:run?.recovery,picked:run?.picked.size,hp:run?.keeper?.hp,duel:run?.keeper?.active,direction:input.direction,jump:input.jump,'
              b'wind:run?.wind,grounded:run?.grounded,vy:run?.vy,foot:run?.surfaces[run.support]?.kind});')
# キットの ためしと 同じ 時計（loop・walk の requestAnimationFrame だけを ためしが すすめる）。うちのこ日和の 中の iframe だけ
CLOCK_JS = r'''(() => { if (window.top === window || !location.pathname.includes('/games/pome/')) return;
  const raf = window.requestAnimationFrame.bind(window), caf = window.cancelAnimationFrame.bind(window);
  let cb = null, id = 0, clock = 1000;
  window.requestAnimationFrame = f => { if (f.name !== 'loop' && f.name !== 'walk') return raf(f); cb = f; return --id; };
  window.cancelAnimationFrame = n => { if (n === id) cb = null; else if (n > 0) caf(n); };
  window.elapse = ticks => { for (let i = 0; i < ticks; i += 6){ const f = cb; cb = null; clock += 50.00000003; if (f) f(clock); } };
})()'''


def _hashes(path, strip=''):
    out = {}
    for line in open(path, encoding='utf-8'):
        h, name = line.strip().split(None, 1)
        name = name.lstrip('*')
        if name.startswith(strip):
            out[name[len(strip):]] = h
    return out


def sums(write=False):
    """1) games/pome/ が tools/pome/SHA256SUMS と 1バイトも ちがわないか（ファイルの 数も）。キットの dist/ と ちがう ファイルは CHANGED の ものだけか"""
    have = {}
    for d, _, fs in os.walk(GAME):
        for f in fs:
            p = os.path.join(d, f)
            have[os.path.relpath(p, GAME).replace(os.sep, '/')] = hashlib.sha256(open(p, 'rb').read()).hexdigest()
    if write:
        with open(os.path.join(OURS, 'SHA256SUMS'), 'w', encoding='utf-8') as f:
            for n in sorted(have):
                f.write('%s  %s\n' % (have[n], n))
        print('tools/pome/SHA256SUMS を 書いた（%d ファイル）' % len(have))
    want = _hashes(os.path.join(OURS, 'SHA256SUMS'))
    kit = _hashes(os.path.join(KIT, 'SHA256SUMS'), 'dist/')
    bad = sorted(n for n in want if have.get(n) != want[n])
    extra = sorted(set(have) - set(want))
    fork = sorted(n for n in kit if have.get(n) != kit[n])
    print('SHA256SUMS：games/pome/ %d ファイル（tools/pome/SHA256SUMS は %d・キットの dist/ は %d）' % (len(have), len(want), len(kit)))
    good = True
    if bad or extra:
        print('  ちがう・ない：', bad, ' 記録に ない：', extra, '（直したら python3 tools/pome_check.py --write-sums）')
        good = False
    if set(fork) - set(CHANGED) or set(kit) != set(have):
        print('  キットと ちがうのに CHANGED に ない：', sorted(set(fork) - set(CHANGED)), ' ファイルの 顔ぶれ：', sorted(set(kit) ^ set(have)))
        good = False
    if good:
        print('  PASS ぜんぶ 記録どおり。キットと ちがうのは %s' % '・'.join('%s（%s）' % (n, CHANGED[n]) for n in fork))
    return good


def kit_copy():
    """キットの checks/ と routes.json と games/pome/（dist として）を 一時フォルダに。キットの ためしは ../dist/ を 読む"""
    tmp = tempfile.mkdtemp(prefix='pome-check-')
    shutil.copytree(os.path.join(KIT, 'checks'), os.path.join(tmp, 'checks'))
    shutil.copytree(GAME, os.path.join(tmp, 'dist'))
    shutil.copy(os.path.join(OURS, 'routes.json'), tmp)   # W6 を 直した あとの 入力（make_routes.mjs）
    return tmp


def node_checks(tmp):
    ok = True
    runs = [('checks/%s.mjs' % n, [os.path.join(tmp, 'checks', n + '.mjs')], tmp) for n in NODE_CHECKS]
    runs += [('tools/pome/ice_design.mjs', [os.path.join(OURS, 'ice_design.mjs')], ROOT), ('tools/pome/make_routes.mjs', [os.path.join(OURS, 'make_routes.mjs')], ROOT)]
    for label, cmd, cwd in runs:
        r = subprocess.run(['node'] + cmd, cwd=cwd, capture_output=True, text=True, timeout=1800)
        lines = r.stdout.strip().splitlines() or ['']
        print('node %s：%s %s' % (label, 'PASS' if r.returncode == 0 else 'FAIL', lines[-1][:160]))
        if label.endswith('ice_design.mjs'):
            for l in lines[:-1]:
                print('    ' + l)
        if r.returncode:
            print(r.stdout[-2000:], r.stderr[-2000:])
            ok = False
    return ok


def touch_campaign(tmp):
    r = subprocess.run([sys.executable, os.path.join(tmp, 'checks', 'touch_campaign.py'), os.path.join(tmp, 'routes.json')], cwd=tmp, timeout=3600)
    print('touch_campaign.py routes.json：', 'PASS' if r.returncode == 0 else 'FAIL')
    return r.returncode == 0


async def app_checks(args):
    from playwright.async_api import async_playwright
    from smoke import sample_state, serve, CHROMIUM_ARGS, poll
    if args.url:
        base = args.url if args.url.endswith('/') else args.url + '/'
        if args.mirror:
            print('（--mirror：%s を 手元の ファイルで 配る）' % base)
    else:
        httpd, port = serve(ROOT)
        base = 'http://127.0.0.1:%d/' % port
    routes = json.load(open(os.path.join(OURS, 'routes.json'), encoding='utf-8'))
    results, errors, other_hosts, served = [], [], set(), {}
    if args.shots:
        os.makedirs(args.shots, exist_ok=True)

    def ok(cond, label, info=None):
        results.append((bool(cond), label))
        print(('PASS ' if cond else 'FAIL ') + label + ('' if cond or info is None else '  ' + str(info)), flush=True)

    async def shot(page, name):
        if args.shots:
            await page.screenshot(path=os.path.join(args.shots, name + '.png'))

    async with async_playwright() as p:
        browser = await p.chromium.launch(args=CHROMIUM_ARGS)

        def watch(page, who):
            page.on('pageerror', lambda e: errors.append('%s: %s' % (who, e)))
            page.on('console', lambda m: errors.append('%s CSP: %s' % (who, m.text))
                    if m.type == 'error' and 'Content Security Policy' in m.text else None)

        mtype = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp',
                 '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.json': 'application/json'}

        async def mirror(route):
            path = route.request.url[len(base):].split('?')[0].split('#')[0]
            if path == '' or path.endswith('/'):
                path += 'index.html'
            f = os.path.normpath(os.path.join(ROOT, path))
            if not f.startswith(ROOT + os.sep) or not os.path.isfile(f) or '/_' in '/' + path or path.startswith('.'):
                return await route.fulfill(status=404, body=b'not found')
            await route.fulfill(body=open(f, 'rb').read(), content_type=mtype.get(os.path.splitext(f)[1], 'application/octet-stream'))

        async def new_ctx(**kw):
            c = await browser.new_context(service_workers='block' if args.mirror else 'allow', device_scale_factor=2, is_mobile=True, has_touch=True,
                                          locale='ja-JP', timezone_id='Asia/Tokyo', **kw)
            if args.mirror:
                await c.route(base + '**', mirror)
            return c

        async def add_state(route):
            if args.url and not args.mirror:
                res = await route.fetch()
                body = await res.body()
            else:
                body = open(os.path.join(GAME, 'game.js'), 'rb').read()
            await route.fulfill(body=body + STATE_LINE, content_type='text/javascript; charset=utf-8')

        def note(res):
            u = res.url
            if not u.startswith(base) and not u.startswith('data:') and 'fonts.g' not in u:
                other_hosts.add(u.split('/')[2] if '//' in u else u)
            if '/games/pome/' in u:
                served[u.split('/games/pome/', 1)[1].split('?')[0] or '(index)'] = (res.status, res.headers.get('content-type', ''))

        # ---- A. 独立した URL を 匿名で（Cookie・保存なしの 新しい コンテキスト・よこむき）：タイトル → はじめから → 1-1 ----
        ctx = await new_ctx(viewport={'width': 844, 'height': 390})
        await ctx.route('**/games/pome/game.js', add_state)
        page = await ctx.new_page(); watch(page, 'ひとりで')
        page.on('response', note)
        resp = await page.goto(base + 'games/pome/')
        ok(resp and resp.status == 200 and not resp.request.redirected_from, 'ひとりで：%sgames/pome/ が ログインなしで 200' % base, resp and resp.status)
        await poll(page, "typeof state === 'function'", 15000)
        head = await page.evaluate('''() => { const m = document.querySelector('link[rel=manifest]'), t = document.querySelector('link[rel=apple-touch-icon]');
            return { begin: document.querySelector('#begin').textContent.trim(), cleared: Object.keys(localStorage).filter(k => k.startsWith('pome.')).length,
                     manifestUrl: m.href, touch: t.href, touchSizes: t.getAttribute('sizes') }; }''')
        # manifest と アイコンは ためしの 側から 読む（ゲームの CSP は connect-src 'none' なので ページの 中からは fetch しない）
        async def get(u):   # [状態, MIME, 中身]（--mirror は 手元の ファイル。page.request は ルートを とおらない）
            if args.mirror:
                f = os.path.join(ROOT, u[len(base):].split('?')[0])
                return [200 if os.path.isfile(f) else 404, mtype.get(os.path.splitext(f)[1], ''), open(f, 'rb').read() if os.path.isfile(f) else b'']
            r = await page.request.get(u)
            return [r.status, (r.headers.get('content-type') or '').split(';')[0], await r.body()]
        mj = json.loads((await get(head['manifestUrl']))[2])
        head['manifest'] = {'id': mj.get('id'), 'start': mj.get('start_url'), 'scope': mj.get('scope'), 'display': mj.get('display'),
                            'orientation': mj.get('orientation'), 'name': mj.get('name')}
        head['icons'] = []
        from urllib.parse import urljoin
        for u in [head['touch']] + [urljoin(head['manifestUrl'], i['src']) for i in mj.get('icons', [])]:
            st_, ct, b = await get(u)
            w = int.from_bytes(b[16:20], 'big') if b[:8] == b'\x89PNG\r\n\x1a\n' else 0
            head['icons'].append([st_, ct if args.url else 'image/png', w])
        ok(head['begin'] == 'はじめから' and head['cleared'] == 0, 'ひとりで：保存なしで「はじめから」', head['begin'])
        ok(head['manifest'] == {'id': './', 'start': './', 'scope': './', 'display': 'standalone', 'orientation': 'landscape', 'name': 'ポメと風の帰り道'},
           'ひとりで：ゲームの manifest（id・start_url・scope は ./）', head['manifest'])
        ok(head['touchSizes'] == '180x180' and [i[2] for i in head['icons']] == [180, 192, 512, 512] and all(i[0] == 200 and i[1] == 'image/png' for i in head['icons']),
           'ひとりで：apple-touch-icon 180・アイコン 192・512（maskable も）', head['icons'])
        await page.locator('#begin').tap()
        await poll(page, "state().mode === 'play' && state().id === '1-1'", 8000)
        st = await page.evaluate('state()')
        ok(st['mode'] == 'play' and st['id'] == '1-1', 'ひとりで：はじめから → 1-1 が はじまる', st)
        await shot(page, 'a_standalone_play')
        await ctx.close()

        # ---- B. うちのこ日和の 中で（ホーム画面版・サンプルの 子） ----
        ctx = await new_ctx(viewport={'width': 390, 'height': 844})
        # サンプルの 子（smoke.py と 同じ）。新しい タブの はじめの about:blank では sessionStorage を 読めないので try で つつむ
        await ctx.add_init_script("try{if(!sessionStorage.getItem('smoke')){localStorage.setItem('uchinoko-biyori:v1', %s);sessionStorage.setItem('smoke','1')}}catch(e){}"
                                  % json.dumps(json.dumps(sample_state())))
        await ctx.add_init_script(CLOCK_JS)
        await ctx.route('**/games/pome/game.js', add_state)
        page = await ctx.new_page(); watch(page, 'アプリ')
        page.on('response', note)
        await page.goto(base)
        await poll(page, "typeof S !== 'undefined' && !!S && typeof PomeUI !== 'undefined'", 15000)
        await page.evaluate("() => { clearTimeout(idleT); window.idleTick = () => {}; Modal.q = []; }")
        if not args.url:
            # 手元（http）では ページが Service Worker を 入れないので 手で（smoke.py と 同じ）。games/ を とっておかないかを さいごに 見る
            await page.evaluate("async () => { await navigator.serviceWorker.register('sw.js'); for (let i = 0; i < 80 && !navigator.serviceWorker.controller; i++) await new Promise(r => setTimeout(r, 100)); }")
        await page.wait_for_timeout(1500)
        for _ in range(6):   # はじまりの ポップアップ（イベント・レベルなど）を とじる
            b = await page.query_selector('.levelup .btn.primary')
            if not b:
                break
            await b.click(); await page.wait_for_timeout(500)
        await page.click('#actPlay'); await page.wait_for_timeout(500)
        tile = await page.evaluate('''() => { const t = document.querySelector('#sheet .playpick'), b = t && t.querySelector('[data-play="pome"]');
            return { n: t ? t.querySelectorAll('.tile').length : 0, cls: t ? t.className : '', text: b ? b.textContent.replace(/\\s+/g, ' ').trim() : '' }; }''')
        ok('ぼうけん' in tile['text'] and 'よこむきで' in tile['text'], '入口：「あそぶ」の シートに「ぼうけん」（まだ クリアなし）', tile)
        await shot(page, 'b_play_sheet')
        await page.click('[data-play="pome"]')
        frame_ok = await poll(page, '''() => { const f = document.querySelector('#pomePage iframe'); try { const d = f.contentDocument;
            return d.readyState === 'complete' && typeof f.contentWindow.state === 'function'; } catch(e){ return false; } }''', 15000)
        ok(frame_ok, '入口：ページごと うつって ゲームの iframe（games/pome/）が ひらく')
        game = next(f for f in page.frames if '/games/pome/' in f.url)
        por = await page.evaluate('''() => { const pg = document.querySelector('#pomePage'), f = pg.querySelector('iframe'), d = f.contentDocument, r = f.getBoundingClientRect();
            return { inert: !!document.querySelector('#app').inert, bar: getComputedStyle(pg.querySelector('.pome-bar')).display, rotate: getComputedStyle(d.querySelector('#rotate')).display,
                     x2: getComputedStyle(pg.querySelector('.pome-x2')).display, frameTop: Math.round(r.top), src: f.getAttribute('src'), sandbox: f.hasAttribute('sandbox'), allow: f.getAttribute('allow') }; }''')
        ok(por['inert'] and por['bar'] == 'flex' and por['rotate'] != 'none' and por['x2'] == 'none' and por['frameTop'] >= 64 and por['allow'] == 'fullscreen',
           'たてむき：上に 帯（×・題・ホーム画面に 追加）、ゲームは「スマホを横向きにしてね」', por)
        await shot(page, 'c_portrait')

        # ---- ホーム画面に 追加（たてむきの 帯）：カード・独立した URL（新しい タブ）----
        await page.click('#pomePage [data-p="add"]'); await page.wait_for_timeout(300)
        card = await page.evaluate('''() => { const o = document.querySelector('.pome-over'), a = o.querySelector('a.btn.primary'), i = o.querySelector('.pome-icon');
            return { href: a.href, target: a.target, rel: a.rel, url: o.querySelector('.pome-url').value, icon: i.complete && i.naturalWidth }; }''')
        want = base + 'games/pome/'
        ok(card['href'] == want and card['url'] == want and card['target'] == '_blank' and card['icon'] == 180, 'ホーム画面に 追加：カードに ゲームの URL・夕焼けの ポメの アイコン', card)
        await shot(page, 'd_add_card')
        async with ctx.expect_page() as pop_info:
            await page.click('.pome-over a.btn.primary')
        pop = await pop_info.value
        watch(pop, 'あたらしい タブ')
        await pop.wait_for_load_state()
        ok(pop.url == want and await pop.evaluate("document.querySelector('link[rel=manifest]').getAttribute('href') === 'manifest.webmanifest'"),
           'ホーム画面に 追加：「ひとりで ひらく」で ゲームだけの ページ（ゲームの manifest）', pop.url)
        await pop.close()
        await page.click('.pome-over [data-a="ok"]'); await page.wait_for_timeout(200)

        # ---- よこむき：帯が きえて iframe だけ。タイトルの ときだけ 左上に × ----
        await page.set_viewport_size({'width': 844, 'height': 390}); await page.wait_for_timeout(500)
        land = await page.evaluate('''() => { const pg = document.querySelector('#pomePage'), r = pg.querySelector('iframe').getBoundingClientRect(), d = pg.querySelector('iframe').contentDocument;
            return { bar: getComputedStyle(pg.querySelector('.pome-bar')).display, x2: getComputedStyle(pg.querySelector('.pome-x2')).display, rect: [r.left, r.top, r.width, r.height],
                     lock: [getComputedStyle(document.body).position, scrollY, getComputedStyle(pg).transform, getComputedStyle(pg.querySelector('.pome-stage')).transform],
                     rotate: getComputedStyle(d.querySelector('#rotate')).display, home: !d.querySelector('#home').hidden, begin: d.querySelector('#begin').textContent.trim() }; }''')
        ok(land['bar'] == 'none' and land['x2'] == 'grid' and land['rect'] == [0, 0, 844, 390] and land['rotate'] == 'none' and land['home'] and land['begin'] == 'はじめから',
           'よこむき：iframe だけ（画面いっぱい）・タイトルと「はじめから」・左上に ×', land)
        ok(land['lock'] == ['fixed', 0, 'none', 'none'], 'よこむき：うしろの ページは いちばん上で 固定・iframe の 親に transform なし（iPhone の タップの ずれ 予防）', land['lock'])
        await shot(page, 'e_landscape_title')

        cdp = await ctx.new_cdp_session(page)
        held = {}

        async def touch(pid, sel):
            if sel:
                box = await game.locator(sel).bounding_box()
                assert box, sel
                held[pid] = {'x': box['x'] + box['width'] / 2, 'y': box['y'] + box['height'] / 2, 'id': pid}
                await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': list(held.values())})
            else:
                finger = held.pop(pid)
                await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': [finger]})

        async def release():
            for pid in list(held):
                await touch(pid, None)

        async def tap(sel):
            await touch(3, sel); await touch(3, None)

        async def elapse(n):
            await game.evaluate('n => elapse(n)', n)

        async def state():
            return await game.evaluate('state()')

        async def open_course(cid):
            w = int(cid.split('-')[0])
            await game.evaluate("id => localStorage.setItem('pome.courses', JSON.stringify([id]))", cid)
            await game.evaluate('location.reload()')
            await poll(page, '''() => { try { const w = document.querySelector('#pomePage iframe').contentWindow; return w.document.readyState === 'complete' && typeof w.state === 'function'; } catch(e){ return false; } }''', 15000)
            await tap('#choose')
            if w > 4:
                await game.get_by_role('button', name='ワールド 5〜8 へ').tap()
            await tap('[data-world="%d"]' % w)
            await tap('[data-course="%s"]' % cid)
            await elapse(6)

        # ---- C. 匿名で はじめから → 1-1。移動を おしたまま 何度も ジャンプ ----
        await tap('#begin'); await elapse(6)
        st = await state()
        x2 = await page.evaluate("getComputedStyle(document.querySelector('#pomePage .pome-x2')).display")
        ok(st['mode'] == 'play' and st['id'] == '1-1' and x2 == 'none', 'よこむき：はじめから → 1-1（プレイ中は × を 出さない）', [st['mode'], st['id'], x2])
        await touch(1, '#right'); await elapse(48)
        jumps, x0 = [], (await state())['x']
        for _ in range(4):
            await touch(2, '#jump')
            up = []
            for _ in range(4):
                await elapse(6); up.append(await state())
            await touch(2, None)
            land = None
            for _ in range(30):
                await elapse(6)
                s = await state()
                if s['grounded']:
                    land = s; break
            await elapse(12)
            jumps.append({'air': any((not a['grounded']) and a['vy'] < 0 for a in up), 'right': all(a['direction'] == 1 for a in up) and bool(land) and land['direction'] == 1,
                          'land': bool(land), 'x': round(up[0]['x'])})
        st = await state()
        ok(all(j['air'] and j['right'] and j['land'] for j in jumps) and st['x'] > x0 + 150 and st['returns'] == 0, '2本の 指：右を おしたまま ジャンプ 4回（毎回 とんで 着地・右は そのまま）', [jumps, round(x0), round(st['x']), st['returns']])
        await shot(page, 'f_run_and_jump')
        await release(); await elapse(60)

        # ---- D. 6-1「雪原の足あと」：通常床と 氷で 指を 離した 停止・氷で 逆入力の 反転・氷から 通常床へ ----
        dist = {}
        for label, ticks, lo, hi in [('通常床', 84, 12, 14), ('氷', 174, 80, 83)]:
            await open_course('6-1')
            await touch(1, '#right'); await elapse(ticks)
            a = await state()
            await touch(1, None); await elapse(6)
            skid = (await state())['skidding']
            await elapse(120)
            b = await state()
            dist[label] = round(b['x'] - a['x'], 1)
            ok(a['vx'] == 177 and b['vx'] == 0 and lo < b['x'] - a['x'] < hi and skid == (label == '氷') and (label != '氷' or 214 <= a['x'] < 416),
               '6-1：%s を 全速（177）で 走って 指を 離す → %.1f ゲームpx で とまる%s' % (label, b['x'] - a['x'], '（ふんばる）' if skid else ''), [a, b])
            if label == '氷':
                await shot(page, 'g_ice_skid')
        await open_course('6-1')
        await touch(1, '#right'); await elapse(174)
        a = await state()
        await touch(1, None); await touch(1, '#left')
        t = 0
        while (await state())['vx'] > 0 and t < 240:
            await elapse(6); t += 6
        b = await state()
        await release()
        dist['氷で 逆'] = round(b['x'] - a['x'], 1)
        ok(a['vx'] == 177 and 214 <= a['x'] < 416 and 34 < b['x'] - a['x'] < 42 and b['direction'] == -1, '6-1：氷の 上で 逆を おす → %.1f ゲームpx で 反転' % (b['x'] - a['x']), [a, b])
        await open_course('6-1')
        await touch(1, '#right')
        while (await state())['x'] < 372:
            await elapse(6)
        a = await state()
        await touch(1, None)
        seen = []
        for _ in range(40):
            await elapse(6)
            s = await state()
            seen.append((round(s['x']), s['skidding']))
            if s['vx'] == 0:
                break
        b = await state()
        on_snow = [k for x, k in seen if x >= 417]
        ok(a['vx'] == 177 and b['vx'] == 0 and 416 < b['x'] < 416 + 13 and b['x'] - a['x'] < dist['氷'] and not any(on_snow),
           '6-1：氷の はし（x %d）で 指を 離す → 通常床に もどると すぐ 減速（x %.1f で とまる・ふんばりが きえる）' % (a['x'], b['x']), seen)

        # ---- D2. 6-1 の 荷台（2026-12-01 に 足した 氷の しかけ）：氷の 端で 逆を おして 止まる → 荷台が 来たら 乗る → 向こう岸へ ----
        await open_course('6-1')
        await touch(1, '#right')
        while (await state())['x'] < 790:
            await elapse(6)
        await touch(1, None); await touch(1, '#left')
        while (await state())['vx'] > 0:
            await elapse(6)
        await touch(1, None); await elapse(6)
        stop = await state()
        import math
        left_end = lambda t: 915 + 64 * math.sin(2 * math.pi * t / 3.6)
        moving_right = lambda t: math.cos(2 * math.pi * t / 3.6) > 0
        for _ in range(200):
            s_ = await state()
            if left_end(s_['t']) < 856 and moving_right(s_['t']):
                break
            await elapse(6)
        await touch(1, '#right')
        for _ in range(40):
            await elapse(6)
            s_ = await state()
            if s_['foot'] == 'lift' and s_['x'] > left_end(s_['t']) + 20:
                break
        await touch(1, None)
        rode = await state()
        for _ in range(200):
            s_ = await state()
            if left_end(s_['t']) + 60 > 1032:
                break
            await elapse(6)
        await touch(1, '#right')
        for _ in range(40):
            await elapse(6)
            if (await state())['x'] > 1060:
                break
        await touch(1, None)
        across = await state()
        await shot(page, 'g2_lift_6-1')
        ok(830 < stop['x'] < 864 and stop['grounded'] and stop['returns'] == 0 and rode['foot'] == 'lift' and across['x'] > 1060 and across['returns'] == 0,
           '6-1：荷台の 前の 氷の 端で 逆を おして 止まる（x %.0f）→ 荷台に 乗って 向こう岸へ（もどる 0回）' % stop['x'], [stop, rode, across])

        # ---- E. 2-2：綿毛の 風の 中で ジャンプを 離して また おすと 上がる ----
        await open_course('2-2')
        await touch(1, '#right'); await elapse(174)
        wind = (await state())['wind']
        await touch(1, None)
        await touch(2, '#jump'); await elapse(120)
        high = (await state())['y']
        await touch(2, None); await elapse(144)
        low = (await state())['y']
        await touch(2, '#jump'); await elapse(48)
        risen = (await state())['y']
        await release()
        ok(wind and low > high and risen < low, '2-2：風の 中で 離すと さがり、また おすと 上がる（y %.0f → %.0f → %.0f）' % (high, low, risen), [wind, high, low, risen])
        await shot(page, 'h_wind')

        # ---- F. 回転（たてむき）と 離席で 一時停止 → よこむきで「つづける」 ----
        await open_course('2-2')
        await touch(1, '#right'); await touch(2, '#jump'); await elapse(60)
        before = await state()
        await page.set_viewport_size({'width': 390, 'height': 844}); await page.wait_for_timeout(400)
        mid = await state()
        bar = await page.evaluate("getComputedStyle(document.querySelector('#pomePage .pome-bar')).display")
        await release()
        await shot(page, 'i_rotated_portrait')
        await page.set_viewport_size({'width': 844, 'height': 390}); await page.wait_for_timeout(400)
        dlg = await game.evaluate("({ open: document.querySelector('#dialog').open, title: document.querySelector('#dialogtitle').textContent })")
        await shot(page, 'j_paused')
        await game.get_by_role('button', name='つづける').tap(); await elapse(6)
        after = await state()
        ok(mid['mode'] == 'pause' and mid['direction'] == 0 and not mid['jump'] and bar == 'flex' and dlg['open'] and dlg['title'] == '一時停止中'
           and after['mode'] == 'play' and after['id'] == '2-2' and abs(after['x'] - mid['x']) < 1e-6,
           'たてむきに すると 一時停止（指も はなす・親の 帯が 出る）→ よこむきで「一時停止中」→ つづける で 同じ 場所から', [before['x'], mid, dlg, after['x']])
        await touch(1, '#right'); await touch(2, '#jump'); await elapse(12)
        await game.evaluate("dispatchEvent(new Event('pagehide')); dispatchEvent(new Event('blur'))")
        hid = await state()
        await release()
        await game.get_by_role('button', name='つづける').tap(); await elapse(6)
        back = await state()
        ok(hid['mode'] == 'pause' and hid['direction'] == 0 and not hid['jump'] and back['mode'] == 'play', '離席（pagehide・blur の まね）で 一時停止 → つづける', [hid['mode'], back['mode']])
        await release()

        # ---- G. 1-1 を 同梱の 入力で クリア → 記録（pome.clear.1-1・pome.courses）→ 親へ もどる → 入口に「クリア 1 / 32」----
        await game.evaluate("localStorage.removeItem('pome.courses')")
        await game.evaluate('location.reload()')
        await poll(page, '''() => { try { const w = document.querySelector('#pomePage iframe').contentWindow; return w.document.readyState === 'complete' && typeof w.state === 'function'; } catch(e){ return false; } }''', 15000)
        await tap('#begin'); await elapse(6)
        last = (0, 0)
        for d, j in routes['1-1']['actions']:
            if d != last[0]:
                if last[0]:
                    await touch(1, None)
                if d:
                    await touch(1, '#right' if d > 0 else '#left')
            if j != last[1]:
                await touch(2, '#jump' if j else None)
            last = (d, j)
            await elapse(routes['1-1']['frames'])
        await release()
        st = await state()
        saved = await game.evaluate("[localStorage.getItem('pome.clear.1-1'), localStorage.getItem('pome.courses'), document.querySelector('#dialogtitle').textContent]")
        ok(st['mode'] == 'clear' and saved[0] == 'true' and json.loads(saved[1] or '[]') == ['1-1'] and saved[2] == 'コースクリア！',
           '1-1 クリア → 記録（pome.clear.1-1 = true・pome.courses = ["1-1"]）', [st['mode'], saved])
        await shot(page, 'k_clear')
        await game.get_by_role('button', name='コース選択へ').tap()
        await game.get_by_role('button', name='タイトルへ').tap(); await page.wait_for_timeout(200)
        t2 = await page.evaluate("[getComputedStyle(document.querySelector('#pomePage .pome-x2')).display, document.querySelector('#pomePage iframe').contentDocument.querySelector('#begin').textContent.trim()]")
        ok(t2 == ['grid', 'つづきから'], 'タイトルに もどると「つづきから」・左上に ×', t2)
        await page.click('#pomePage .pome-x2'); await page.wait_for_timeout(500)
        par = await page.evaluate('''() => ({ page: !!document.querySelector('#pomePage'), inert: !!document.querySelector('#app').inert, open: document.documentElement.classList.contains('pome-open'),
            focus: document.activeElement && document.activeElement.id, say: document.querySelector('#bubble').textContent })''')
        par['body'] = await page.evaluate("getComputedStyle(document.body).position")
        ok(not par['page'] and not par['inert'] and not par['open'] and par['focus'] == 'actPlay' and 'おかえり' in par['say'] and par['body'] != 'fixed',
           '親へ もどる：よこむきの × で おへやへ（うちのこが「おかえり！」）', par)
        await page.set_viewport_size({'width': 390, 'height': 844}); await page.wait_for_timeout(300)
        await shot(page, 'l_back_home')
        await page.click('#actPlay'); await page.wait_for_timeout(500)
        txt = await page.evaluate("document.querySelector('#sheet [data-play=\"pome\"]').textContent.replace(/\\s+/g, ' ')")
        ok('クリア 1 / 32' in txt, '入口：クリアした 数が 出る（%s）' % txt.strip())
        await page.click('[data-play="pome"]')
        await poll(page, "() => { try { return document.querySelector('#pomePage iframe').contentDocument.readyState === 'complete'; } catch(e){ return false; } }", 15000)
        await page.wait_for_timeout(300)
        await page.click('#pomePage .pome-bar [data-p="x"]'); await page.wait_for_timeout(300)
        ok(not await page.evaluate("!!document.querySelector('#pomePage')"), '親へ もどる：たてむきの 帯の × でも とじる')
        if not args.mirror:
            cached = await page.evaluate('''async () => { const out = [], ctl = !!navigator.serviceWorker.controller;
                for (const k of (await caches.keys()).filter(k => k.startsWith('uchinoko-'))){ const c = await caches.open(k); for (const r of await c.keys()) out.push(r.url); }
                return { ctl, urls: out }; }''')
            ok(cached['ctl'] and cached['urls'] and not any('/games/' in u for u in cached['urls']),
               'Service Worker：うちのこ日和は とっておくが、ゲームの ファイル（games/）は とっておかない', [cached['ctl'], len(cached['urls']), [u for u in cached['urls'] if '/games/' in u][:5]])
        await ctx.close()
        await browser.close()

    ok(not errors, 'ページの エラー・CSP の 違反 0（親・iframe・あたらしい タブ）', errors)
    ok(not other_hosts, 'ほかの サイトへの 読みこみ なし（Google Fonts いがい）', sorted(other_hosts))
    if args.url and not args.mirror:
        mime = {'.js': 'javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '(index)': 'text/html'}
        bad = {k: v for k, v in served.items() if v[0] not in (200, 304) or not any((k.endswith(e) or k == e) and m in v[1] for e, m in mime.items())}
        ok(served and not bad, '配信：ゲームの ファイル %d こ が 200 と 正しい MIME' % len(served), bad or served)
    n = sum(1 for r in results if not r[0])
    print('\n%d / %d PASS' % (len(results) - n, len(results)))
    return n == 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--touch', action='store_true', help='キットの touch_campaign.py（32面の 再生）も')
    ap.add_argument('--write-sums', action='store_true', help='games/pome/ を 直した あと tools/pome/SHA256SUMS を 書きなおす')
    ap.add_argument('--app', action='store_true', help='うちのこ日和の 中での ためし（タッチの エミュレーション）')
    ap.add_argument('--url', help='--app を この 公開 URL で（例：https://y-s-apps.github.io/uchinoko-biyori/）')
    ap.add_argument('--mirror', action='store_true', help='--url の オリジン・パスの まま 手元の ファイルを 配る（公開 URL に とどかない 環境）')
    ap.add_argument('--shots', help='--app の スクリーンショットの 保存先')
    args = ap.parse_args()
    good = sums(args.write_sums)
    if not args.url:
        tmp = kit_copy()
        try:
            good = node_checks(tmp) and good
            if args.touch:
                good = touch_campaign(tmp) and good
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
    if args.app or args.url:
        good = asyncio.run(app_checks(args)) and good
    print('\n' + ('ぜんぶ PASS' if good else 'FAIL が あります'))
    sys.exit(0 if good else 1)


if __name__ == '__main__':
    main()
