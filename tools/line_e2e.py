#!/usr/bin/env python3
"""LINE版の本人確認とセーブの通し確認（サーバー＋画面）。

  cd tools/server && npm install && cd ../..   # はじめの1回（Deno と PGlite）
  sh src/build.sh && python3 tools/line_e2e.py

0. おせわのルール（src/js_rules.js）を、時計を動かして確かめる（tools/rules_test.mjs）。
1. サーバーの関数（supabase/functions/api/index.ts）を Deno で動かし、tools/server/api_test.ts で
   本人確認・おせわ（/act）・名前とみためのセーブ・新しい子・取りこみ・セッションを確かめる（DB は PGlite、LINE の検証はまね）。
2. LINE版の画面（src/out/line/）をスマホ幅のブラウザで開き、LIFF をまねて、同じサーバーにつないで
   ・はじめての子（サーバーが まっさらの子を作る） ・LINEにまだ子がいないときの この端末の子（つれてくる＝1回）
   ・ほかの端末の新しいセーブ ・この端末にいた子をつれてくる（1回だけ） ・引っこしファイル（1回だけ。サーバーへ おくる コードに 写真の控えを 入れない）
   ・おせわはサーバーで（ほかの端末の変化も返事でとどく） ・端末の時計をずらしても得をしない
   ・サーバーに届かないとき（ゲストの子は遊べる／LINEの子は まってもらう） ・外部ブラウザ
   ・AIの読みとり（送る前に きく、小さくした JPEG、サーバーでの回数、AIを使わない えらび方、読みとれないとき）
   ・やめる（2回 たしかめる、さきに 引っこしファイルを 保存〈LINEの 中で 共有の メニューが ない ときは「保存できません」〉、サーバーの データを すぐに消す、
     LINE の許可の取り消し、この端末の子は ゲストに、また ひらくと つれてくる）
   ・LINEに子がいるときの「新しい子をむかえる」と 引っこしシートでの受け取り（前の子に もどらない）
   ・内部チャネルごとの画面（/・/review/・/dev/ で それぞれの LIFF ID、同じ会員の子、ポリシーと favicon は いちばん上）
   ・写真立て（写真の控えがない子は イラスト）
   ・うちのこカード（見本 → POST /card〈Storage のまね〉→ シェアターゲットピッカーのまね、同じ絵は数えない、1日3まい、けすと消える）
   ・この端末に とっておいた子（引っこし・バックアップから ファイルで 保存・つれてくる。5ひきまで）・とどかないまま とじた 新しい子（もどる／おくる）
   ・返事だけ なくした おせわは 1回と 数える（おせわの番号）
   ・うちのこラン（P6：はしりだしの runStart・ゴールの run と 番号・はやすぎる ゴールは ほうびなし・つながっていない ときは 数えず「もういちど おくる」・ゲスト）を確かめる。
   ページのエラーと CSP の違反が0件であることも見る。スクリーンショットは smoke-out/line-e2e/。

サーバーの URL（LINE_CFG.api）への通信は、ブラウザの中でこのローカルのサーバーへつなぎかえる。本物の Supabase にはさわらない。
"""
import base64, functools, http.server, json, os, socket, socketserver, subprocess, sys, threading, time, asyncio, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, 'tools', 'server')
BIN = os.path.join(TOOLS, 'node_modules', '.bin')
FN = os.path.join(ROOT, 'supabase', 'functions', 'api', 'index.ts')
CFG = os.path.join(ROOT, 'supabase', 'functions', 'api', 'deno.local.json')
MIGDIR = os.path.join(ROOT, 'supabase', 'migrations')
# 表のマイグレーション（pg_net は本物の Supabase の確認用、cron は pg_cron・pg_net を使うので、PGlite には入れない）。カンマでつないで渡す
MIG = ','.join(os.path.join(MIGDIR, f) for f in sorted(os.listdir(MIGDIR)) if f.endswith('.sql') and 'pg_net' not in f and 'cron' not in f)
API = 'https://ftakgswltcavwixqxpzi.supabase.co/functions/v1/api'
PAGE_PORT = 8765
OUT = os.path.join(ROOT, 'smoke-out', 'line-e2e')


# 3-9：サーバーが busy で ことわったときの ひとこと（js_app.js の careRefused と そろえる）
BUSY_WORDS = 'いまのは かぞえられなかったよ。'
# アプリの中の おしらせ（js_line.js の LineNotice.list の id）。ふつうの場面では もう見たことにする
NOTICE_IDS = []   # 2026-11-15：`2026-11-notify` は リリースの前に はずした（さいごのチェック F3-3）。20 は ためしの おしらせで 見る


def free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); p = s.getsockname()[1]; s.close(); return p


def env(db_port):
    e = dict(os.environ)
    e['SUPABASE_DB_URL'] = f'postgres://postgres:postgres@127.0.0.1:{db_port}/postgres'
    e['ALLOWED_ORIGINS'] = f'https://uchinoko-biyori.pages.dev,http://127.0.0.1:{PAGE_PORT}'
    e['LOGIN_PER_MIN'] = '1000'   # 画面の通し確認は 同じ人が 何度も ひらく（1-5 の 制限は api_test で 確かめる)
    if os.path.exists('/root/.ccr/ca-bundle.crt'):
        e.setdefault('DENO_CERT', '/root/.ccr/ca-bundle.crt')
    return e


def start_db():
    port = free_port()
    p = subprocess.Popen([os.path.join(BIN, 'pglite-server'), '-p', str(port), '-m', '4'], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    for line in p.stdout:
        if 'listening' in line:
            return p, port
    raise SystemExit('PGlite が起動しませんでした')


def deno(*args, **kw):
    return [os.path.join(BIN, 'deno'), 'run', '-A', '--no-lock', '--config', CFG, *args]


def run_api_test():
    db, port = start_db()
    try:
        r = subprocess.run(deno(os.path.join(TOOLS, 'api_test.ts'), FN, MIG), env=env(port), capture_output=True, text=True, timeout=300)
        print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr[-2000:])
        if r.returncode:
            print(r.stdout[-4000:], r.stderr[-2000:])
        return r.returncode == 0
    finally:
        db.terminate()


def token(sub, sig='test'):
    """ためしの IDトークン（sig：test＝とおる・expired＝切れている・ほか＝たしかめられない）"""
    b = lambda o: base64.urlsafe_b64encode(json.dumps(o).encode()).decode().rstrip('=')
    return b({'alg': 'none'}) + '.' + b({'aud': '2012410263', 'sub': sub}) + '.' + sig


def sample(name, created_days=10, photo=False, updated_ms=None):
    t = int(time.time() * 1000)
    return {
        'v': 1,
        'pet': {'name': name, 'species': 'dog', 'breedId': 'pomeranian', 'colorName': 'クリーム',
                'look': {'species': 'dog', 'breedId': 'pomeranian'},
                'photo': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==' if photo else None,
                'wear': {'head': None, 'face': None, 'neck': 'scarf_tri'}},
        'stats': {'full': 60, 'mood': 80, 'love': 300},
        'counts': {'meals': 10, 'treats': 5, 'pets': 20, 'plays': 4},
        'recentTreats': [], 'last': t - 3600e3, 'created': t - created_days * 864e5 - (hash(name) % 1000), 'updated': updated_ms or t - 60e3,
    }


def photo_jpeg(w=1600, h=1200):
    """ためしの写真（クリームいろの まるい子）"""
    import io
    from PIL import Image, ImageDraw
    im = Image.new('RGB', (w, h), (150, 190, 220))
    ImageDraw.Draw(im).ellipse((w * .3, h * .2, w * .7, h * .85), fill=(240, 220, 180))
    b = io.BytesIO(); im.save(b, 'JPEG', quality=90)
    return {'name': 'pom.jpg', 'mimeType': 'image/jpeg', 'buffer': b.getvalue()}


def code_of(st):
    b = base64.b64encode(json.dumps(st, ensure_ascii=False).encode()).decode()
    return f'UCHINOKO2:{len(b)}:{b}'


async def browser_tests(srv_port):
    from playwright.async_api import async_playwright
    os.makedirs(OUT, exist_ok=True)
    # 画面は smoke.py と 同じ 配り方（CSP の うちのこランの ファイルの URL だけ 手元に かえる。P6）
    sys.path.insert(0, os.path.join(ROOT, 'tools'))
    from smoke import Handler as Quiet, CHROMIUM_ARGS, MOVE_SHARE_JS, move_file
    handler = functools.partial(Quiet, directory=os.path.join(ROOT, 'src', 'out', 'line'))
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(('127.0.0.1', PAGE_PORT), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{srv_port}'
    dbg = lambda path, body=None: json.loads(urllib.request.urlopen(urllib.request.Request(
        base + path, data=None if body is None else json.dumps(body).encode(), method='GET' if body is None else 'POST',
        headers={'content-type': 'application/json'}), timeout=10).read())
    state = lambda sub: next((r for r in dbg('/__debug/state') if r['sub'] == sub), None)
    fails, n = [], [0]
    posted = []   # /import に おくった 中身（写真の控えを 入れないか。2026-12-03 点検 2）

    def ok(cond, label, info=None):
        print(('  ok   ' if cond else '  FAIL ') + label + ('' if cond or info is None else '  ' + json.dumps(info, ensure_ascii=False, default=str)[:300]))
        if not cond:
            fails.append(label)

    async with async_playwright() as p:
        browser = await p.chromium.launch(args=CHROMIUM_ARGS)   # うちのこランの 3D（WebGL 2）も 動く ように

        async def open_page(sub, local=None, external=False, server_down=False, owner=None, skew_ms=0, keys=None, path='/', id_token=None, fail=None, lose=None, notice_seen=True, extra_init=None):
            """id_token：getIDToken() が返す JS の式（既定は sub の とおるトークン）。
            extra_init：ページの スクリプトより 前に 入れる JS（ようすを 見る しかけ など）。
            notice_seen：アプリの中の おしらせ（LineNotice.list）を もう見たことにする（ふつうの場面で ポップアップが じゃまを しないように。20 は False で 見る）。
            fail：{'/import': 2} のように、その口への通信を はじめの N 回 とどかなくする（あとから 0 に できる）。
            lose：{'/act': 1} のように、サーバーには とどけて 返事だけ はじめの N 回 なくす（3-3）"""
            ctx = await browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True,
                                            has_touch=True, timezone_id='Asia/Tokyo', locale='ja-JP')
            await ctx.add_init_script("try{sessionStorage.setItem('uchinoko-biyori:title','1')}catch(e){}")   # タイトル画面（ひらいて 1.6秒）は 出さない＝見た しるしを 先に（たしかめるのは smoke.py の title_checks）
            page = await ctx.new_page()
            errs, calls = [], []
            page.on('pageerror', lambda e: errs.append(str(e)))
            page.on('console', lambda m: errs.append('CSP: ' + m.text) if m.type == 'error' and 'Content Security Policy' in m.text else None)
            # シェアターゲットピッカーのまね：送ったメッセージは window.__shared に。__noStp で「使えない」、__stpCancel で「えらばずに とじた」
            # liff.logout のまね：けした回数を localStorage の e2e-logout に
            liff = ("window.liff={init:o=>{window.__liffId=o&&o.liffId;return Promise.resolve()},isInClient:()=>%s,getOS:()=>'ios',getIDToken:()=>(%s),getAccessToken:()=>'e2e-access-token',"
                    "logout:()=>{localStorage.setItem('e2e-logout',String(1+Number(localStorage.getItem('e2e-logout')||0)))},"
                    "isApiAvailable:n=>n==='shareTargetPicker'&&!window.__noStp,"
                    "shareTargetPicker:(m,o)=>{(window.__shared=window.__shared||[]).push({m:m,o:o});return Promise.resolve(window.__stpCancel?undefined:{status:'success'})},"
                    "requestFriendship:()=>{window.__friend=(window.__friend||0)+1;return Promise.resolve()}};"
                    % ('false' if external else 'true', id_token or json.dumps(token(sub))))
            await page.route('https://static.line-scdn.net/**', lambda r: r.fulfill(status=200, content_type='application/javascript', body=liff))

            async def reopen(route):
                # LIFF URL から ひらきなおす：LINE が 新しいトークンを わたして エンドポイントに もどすまね（?fresh=1）
                calls.append('REOPEN ' + route.request.url)
                await route.fulfill(status=200, content_type='text/html',
                                    body="<script>location.replace('http://127.0.0.1:%d%s?fresh=1')</script>" % (PAGE_PORT, path))
            await page.route('https://miniapp.line.me/**', reopen)

            async def api(route):
                where = route.request.url.replace(API, '')
                calls.append(route.request.method + ' ' + where)
                if server_down:
                    return await route.abort()
                if fail and fail.get(where, 0) > 0:
                    fail[where] -= 1
                    return await route.abort()
                if lose and lose.get(where, 0) > 0:
                    lose[where] -= 1
                    calls.append('LOST ' + where)
                    await route.fetch(url=route.request.url.replace(API, base + '/api'))
                    return await route.abort()
                if where == '/import':
                    posted.append(route.request.post_data)
                resp = await route.fetch(url=route.request.url.replace(API, base + '/api'))
                await route.fulfill(response=resp)
            await page.route(API + '/**', api)
            init = []
            if skew_ms:   # 端末の時計をずらす（サーバーの時計は そのまま）
                init_skew = "(()=>{const N=Date.now.bind(Date),k=%d;Date.now=()=>N()+k;})();" % skew_ms
                await page.add_init_script(init_skew)
            if local is not None:
                init.append("localStorage.setItem('uchinoko-biyori:v1', %s);" % json.dumps(json.dumps(local, ensure_ascii=False)))
            if owner:
                init.append("localStorage.setItem('uchinoko-biyori:line-owner', %s);" % json.dumps(owner))
            if notice_seen and 'uchinoko-biyori:line-notice' not in (keys or {}):
                init.append("localStorage.setItem('uchinoko-biyori:line-notice', JSON.stringify(%s));" % json.dumps(NOTICE_IDS))
            for k, v in (keys or {}).items():
                if v is not None:
                    init.append("localStorage.setItem(%s, %s);" % (json.dumps(k), json.dumps(v)))
            if init:
                await page.add_init_script("if(!sessionStorage.getItem('e2e')){%s sessionStorage.setItem('e2e','1')}" % ''.join(init))
            if extra_init:
                await page.add_init_script(extra_init)
            await page.goto(f'http://127.0.0.1:{PAGE_PORT}{path}')
            await page.wait_for_timeout(2200)
            return ctx, page, errs, calls

        async def snap(page, name):
            n[0] += 1
            await page.screenshot(path=os.path.join(OUT, f'{n[0]:02d}_{name}.png'))

        async def info(page):
            return await page.evaluate('''() => ({ name: S && S.pet && S.pet.name, photo: !!(S && S.pet && S.pet.photo),
                meals: S && S.counts && S.counts.meals, love: S && S.stats && S.stats.love, day: S && S.daily && S.daily.day,
                souv: S && S.souv && S.souv.n,
                server: document.documentElement.dataset.lineServer || null, mode: Persist.mode,
                owner: localStorage.getItem('uchinoko-biyori:line-owner'), guest: !!localStorage.getItem('uchinoko-biyori:line-guest'),
                left: localStorage.getItem('uchinoko-biyori:line-left'),
                onboard: !document.getElementById('onboard').hidden })''')

        async def close_popups(page):
            for _ in range(6):
                await page.wait_for_timeout(500)
                btn = await page.query_selector('.levelup .btn.primary')
                if not btn:
                    return
                # 2ひきめを むかえられる ポップアップは「いまは いい」（多頭飼い。むかえる ほうは 25）
                if await page.query_selector('.levelup [data-close="kid"]'):
                    btn = await page.query_selector('.levelup [data-close]:not([data-close="kid"])')
                await btn.click()

        async def find_modal(page, sel):
            """ほかのお知らせが先に出ていたら、とじてから"""
            for _ in range(10):
                m = await page.query_selector(sel)
                if m:
                    return m
                btn = await page.query_selector('.levelup .btn.primary')
                if btn and await page.query_selector('.levelup [data-close="kid"]'):
                    btn = await page.query_selector('.levelup [data-close]:not([data-close="kid"])')
                if btn:
                    await btn.click()
                await page.wait_for_timeout(500)
            return None

        all_errs = []

        print('1. はじめての子（サーバーは空）')
        ctx, page, errs, calls = await open_page('Uone')
        i = await info(page)
        ok(i['onboard'] and i['server'] == 'on', 'はじめての画面のまま、サーバーにつながる', i)
        await page.click('#obManual'); await page.wait_for_timeout(300)
        await page.click('[data-g="shiba"]'); await page.fill('#edName', 'いちばん')
        await page.click('#edGo'); await page.wait_for_timeout(2600)
        await close_popups(page)
        s = state('Uone')
        ok(s and s['name'] == 'いちばん' and s['rev'] >= 1 and s['photo'] is None and s['love'] == 0, 'むかえた子をサーバーが作る（まっさら・写真なし）', s)
        ok(any('/act' in c for c in calls) and not any(c == 'POST /save' for c in calls), '新しい子は adopt で（セーブ丸ごとは送らない）', calls)
        i = await info(page)
        ok(i['owner'] == s['id'] and i['mode'] == 'cloud', 'この端末のセーブの持ち主が記録される', i)
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        st = await page.evaluate("(document.querySelector('#sheet .line-status')||{}).textContent||''")
        ok(st == 'LINEと つながっています', 'プロフィールの1行', st)
        await snap(page, 'profile_on')
        all_errs += errs; await ctx.close()

        print('2. LINEにまだ子がいない：この端末で遊んだ子は「つれてくる」で（取りこみの1回）')
        ctx, page, errs, calls = await open_page('Utwo', local=sample('ゲスト', photo=True))
        m = await find_modal(page, '.levelup [data-close="take"]')
        ok(m is not None and not any('/act' in c and 'adopt' in c for c in calls), 'つれてくるかを聞く（だまって入れない）', calls)
        if m:
            await snap(page, 'offer_local')
            await m.click(); await page.wait_for_timeout(1800)
        s = state('Utwo')
        ok(s and s['name'] == 'ゲスト' and s['photo'] is None and s['imported'], 'この端末の子が取りこみ口から入る（写真は送らない）', s)
        i = await info(page)
        ok(i['photo'] and i['name'] == 'ゲスト', 'この端末には写真がのこる', i)
        all_errs += errs; await ctx.close()

        print('2b. やめておくと、あたらしい子をむかえる（この端末の子は とっておく）')
        ctx, page, errs, calls = await open_page('Utwob', local=sample('のこす子'))
        m = await find_modal(page, '.levelup [data-close="no"]')
        if m:
            await m.click(); await page.wait_for_timeout(800)
        i = await info(page)
        ok(i['onboard'] and i['guest'] and state('Utwob')['rev'] is None, 'はじめての画面になり、サーバーには まだ子がいない', {'info': i, 'state': state('Utwob')})
        all_errs += errs; await ctx.close()

        print('2c. 「つれてくる」が 通信で しっぱいしても、新しい子を むりに むかえさせない（3-2）')
        ctx, page, errs, calls = await open_page('Utwoc', local=sample('つれてく'), fail={'/import': 2})
        m = await find_modal(page, '.levelup [data-close="take"]')
        if m:
            await m.click(); await page.wait_for_timeout(3500)
        txt = await page.evaluate("(document.querySelector('.levelup .card')||{}).innerText||''")
        i = await info(page)
        ok('つれてこられませんでした' in txt and not i['onboard'] and i['name'] == 'つれてく' and state('Utwoc')['rev'] is None,
           '「あとで／もういちど ためす」が出る（はじめての画面に しない・まだ 入っていない）', {'txt': txt, 'info': i})
        await snap(page, 'bring_failed')
        again = await page.query_selector('.levelup [data-close="take"]')
        if again:
            await again.click(); await page.wait_for_timeout(2200)
        s = state('Utwoc')
        ok(s and s['name'] == 'つれてく' and s['imported'], '「もういちど ためす」で つれてこられる', s)
        all_errs += errs; await ctx.close()

        print('2d. 「あとで」：この回は この端末で あそべて、つぎに ひらくと また きく（3-2）')
        flaky = {'/import': 99}
        ctx, page, errs, calls = await open_page('Utwod', local=sample('あとでの子'), fail=flaky)
        m = await find_modal(page, '.levelup [data-close="take"]')
        if m:
            await m.click(); await page.wait_for_timeout(3500)
        later = await page.query_selector('.levelup [data-close="later"]')
        if later:
            await later.click(); await page.wait_for_timeout(600)
        i = await info(page)
        ok(later is not None and i['server'] == 'failed' and i['mode'] == 'local' and not i['onboard'] and i['name'] == 'あとでの子', 'あとで → この端末の子のまま、この端末に 保存', i)
        await page.click('#actFeed'); await page.wait_for_timeout(7000)
        await close_popups(page)
        i2 = await info(page)
        ok(i2['meals'] == i['meals'] + 1 and state('Utwod')['rev'] is None, 'この端末で おせわできる（LINEには まだ 入れない）', i2)
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        st = await page.evaluate("(document.querySelector('#sheet .line-status')||{}).textContent||''")
        ok('つぎに ひらいたとき' in st and 'later' not in st, 'プロフィールの1行（つぎに ひらいたとき また きく）', st)
        flaky['/import'] = 0
        await page.reload(); await page.wait_for_timeout(2400)
        m = await find_modal(page, '.levelup [data-close="take"]')
        ok(m is not None, 'つぎに ひらくと また きく', calls[-4:])
        if m:
            await m.click(); await page.wait_for_timeout(2200)
        s = state('Utwod')
        ok(s and s['name'] == 'あとでの子' and s['imported'], 'そのときは つれてこられる', s)
        all_errs += errs; await ctx.close()

        print('3. ほかの端末の新しいセーブ（同じ子）')
        dbg('/__debug/bump', {'sub': 'Utwo', 'name': 'ゲストあたらしい'})
        two = state('Utwo')
        local = sample('ゲスト', photo=True); local['created'] = two['created']
        ctx, page, errs, calls = await open_page('Utwo', local=local, owner=two['id'])
        i = await info(page)
        ok(i['name'] == 'ゲストあたらしい' and i['photo'], 'サーバーの子に会える（写真の控えはのこる）', i)
        all_errs += errs; await ctx.close()

        print('4. この端末にいた子（ちがう子）とLINEの子')
        ctx, page, errs, calls = await open_page('Uone', local=sample('この端末の子', created_days=3, photo=True))
        i = await info(page)
        ok(i['name'] == 'いちばん' and i['guest'], 'LINEの子に会い、この端末の子はとっておく', i)
        modal = await find_modal(page, '.levelup [data-close="take"]')
        ok(modal is not None, 'つれてくるかを聞く')
        if modal:
            await snap(page, 'offer_guest')
            await modal.click(); await page.wait_for_timeout(1800)
        s = state('Uone')
        ok(s['name'] == 'この端末の子' and s['imported'], 'つれてきた子がサーバーに入る（取りこみ済み）', s)
        i = await info(page)
        ok(i['name'] == 'この端末の子' and i['photo'], '画面もその子になる（写真の控えものこる）', i)

        print('5. 引っこしファイルは1回だけ（LINEの 中で 共有の メニューが ない ときは「保存できません」）')
        await close_popups(page)
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        await page.click('#mMove'); await page.wait_for_timeout(400)
        note = await page.evaluate("(document.querySelector('#sheet .line-move')||{}).textContent||''")
        ok('受け取りずみ' in note, '受け取りずみの1行', note)
        off = await page.evaluate("({ save: !!document.querySelector('#mvSave'), msg: (document.querySelector('#mvMsg')||{}).textContent||'', file: !!document.querySelector('#mvFile') })")
        ok(not off['save'] and '保存できません' in off['msg'] and off['file'], 'LINEの 中で 共有の メニューが ない：保存の ボタンは 出さずに そう 書く（受け取りは できる）', off)
        await page.set_input_files('#mvFile', files=[move_file(code_of(sample('コードの子', created_days=50)))]); await page.wait_for_timeout(400)
        err = await page.evaluate("(document.querySelector('#sheet .mverr')||{}).textContent||''")
        ok('1回だけ' in err, '2回目は受け取らない', err)
        await snap(page, 'code_once')
        all_errs += errs; await ctx.close()

        print('6. 引っこしファイルで受け取る（はじめて。サーバーには 写真の控えを おくらない）')
        ctx, page, errs, calls = await open_page('Uthree', local=sample('さんばん'))
        m = await find_modal(page, '.levelup [data-close="no"]')
        if m:
            await m.click(); await page.wait_for_timeout(600)
        await page.click('#obImport'); await page.wait_for_timeout(400)
        note = await page.evaluate("(document.querySelector('#ob .line-move')||{}).textContent||''")
        ok('1回だけ' in note, '1回だけの1行', note)
        n_posted = len(posted)
        await page.set_input_files('#imFile', files=[move_file(code_of(sample('コードの子', created_days=50, photo=True)))]); await page.wait_for_timeout(2600)
        s = state('Uthree')
        ok(s['name'] == 'コードの子' and s['imported'] and s['photo'] is None, 'ファイルの子が取りこみ口から入る（サーバーに 写真は ない）', s)
        ok(any('/import' in c for c in calls), '/import を使う', calls)
        sent = [json.loads(b) for b in posted[n_posted:]]
        body = json.loads(base64.b64decode(sent[-1]['code'].split(':', 2)[2]).decode()) if sent else {}
        ok(len(sent) == 1 and body.get('pet', {}).get('name') == 'コードの子' and body['pet'].get('photo') is None and 'srv' not in body and sent[0].get('rid'),
           '/import に おくる コードに 写真の控えを 入れない（ファイルの 文字の まま おくらない。点検 2）', [{k: (v[:40] if isinstance(v, str) else v) for k, v in x.items()} for x in sent])
        i = await info(page)
        ok(i['name'] == 'コードの子' and i['photo'], 'この端末には 写真の控えが のこる', i)

        print('7. おせわはサーバーで（ほかの端末の変化も返事でとどく）')
        await close_popups(page)
        dbg('/__debug/bump', {'sub': 'Uthree', 'name': 'ほかの端末'})
        dbg('/__debug/patch', {'sub': 'Uthree', 'full': 40})
        before = state('Uthree')
        bar = "document.getElementById('bFull').style.width"
        w0 = await page.evaluate(bar)
        await page.click('#actFeed'); await page.wait_for_timeout(1500)
        w1, mid = await page.evaluate(bar), await info(page)
        await page.wait_for_timeout(7000)   # ごはんの 動きは 6.5秒ほど（だんかい 3 で 1.2秒 ながく なった。5.5 では ぎりぎりで ときどき まにあわない）
        w2 = await page.evaluate(bar)
        ok(mid['meals'] == before['meals'] + 1 and w1 == w0 and w2 != w0,
           'メーターは ごはんの動きが おわってから動く（返事は先に とどいても）', {'w0': w0, 'w1': w1, 'w2': w2, 'meals': mid['meals']})
        await close_popups(page)
        s = state('Uthree')
        i = await info(page)
        ok(s['meals'] == before['meals'] + 1 and i['meals'] == s['meals'], 'ごはんはサーバーが数える（画面も同じ数）', {'before': before, 'after': s, 'info': i})
        ok(i['name'] == 'ほかの端末', 'ほかの端末の名前も返事でとどく', i)
        ok(any(c == 'POST /act' for c in calls[-4:]) and not any(c == 'POST /save' for c in calls[-4:]), '/act だけ（数字は送らない）', calls[-6:])
        await page.focus('#pet')
        for _ in range(6):
            await page.keyboard.press('Enter'); await page.wait_for_timeout(80)
        await page.wait_for_timeout(2500)
        s2 = state('Uthree')
        ok(s2['pets'] == s['pets'] + 1, 'なでなでも手がとまったら サーバーで数える', {'before': s['pets'], 'after': s2['pets']})
        # つづけて おせわして サーバーが ことわった（busy）：動きだけで なにも ふえないので、ひとこと（3-9）
        await close_popups(page)
        dbg('/__debug/patch', {'sub': 'Uthree', 'full': 40, 'busy': True})
        await page.click('#actFeed')
        toast = ''
        for _ in range(40):
            await page.wait_for_timeout(200)
            toast = await page.evaluate("(() => { const t = document.getElementById('toast'); return t.classList.contains('show') ? t.textContent : '' })()")
            if toast:
                break
        s3 = state('Uthree')
        ok(BUSY_WORDS in toast and s3['meals'] == s2['meals'], 'サーバーが ことわったら（busy）ひとこと、ごはんは ふえない', {'toast': toast, 'meals': [s2['meals'], s3['meals']]})
        await snap(page, 'busy')
        dbg('/__debug/patch', {'sub': 'Uthree', 'full': 40})
        await page.wait_for_timeout(5000)
        all_errs += errs; await ctx.close()

        print('7b. 端末の時計をずらしても得をしない')
        three = state('Uthree')
        ctx, page, errs, calls = await open_page('Uthree', owner=three['id'], skew_ms=int(3 * 864e5))
        await close_popups(page)
        i = await info(page)
        today = time.strftime('%Y-%m-%d', time.gmtime(time.time() + 9 * 3600))
        ok(i['day'] == today, 'きょうのおねがいは サーバーの日付（日本時間）', {'day': i['day'], 'today': today})
        ok(i['souv'] == 0, 'おみやげは出ない（あけた時間はサーバーの時計で）', i)
        all_errs += errs; await ctx.close()

        print('7c. ひらいたとき、サーバーの セーブの おなかを いまの時刻まで へらしてから 出す（2026-11-19）')
        # まんぷく（97）で 6時間 たった：サーバーは 49（ちょうどいい）に へらして おみやげを 出す。
        # 前は ログインの 返事（へらす前の 97）を いちど そのまま 出して、おみやげと いっしょに もどって見えた
        dbg('/__debug/patch', {'sub': 'Uthree', 'full': 97})
        dbg('/__debug/age', {'sub': 'Uthree', 'hours': 6})
        three = state('Uthree')
        mirror = sample('ほかの端末'); mirror['created'] = three['created']   # この端末にも 同じ子（ログインの 返事を apply する）
        watch = ("document.addEventListener('DOMContentLoaded', () => { window.__fulls = [];"
                 "new MutationObserver(() => window.__fulls.push(document.getElementById('sFull').textContent))"
                 ".observe(document.getElementById('sFull'), { childList:true, characterData:true, subtree:true }); });")
        ctx, page, errs, calls = await open_page('Uthree', local=mirror, owner=three['id'], extra_init=watch)
        await page.wait_for_timeout(1500)
        fulls = await page.evaluate('window.__fulls')
        full = await page.evaluate('Math.round(S.stats.full)')
        ok(any(c == 'POST /act' for c in calls) and 'まんぷく' not in fulls and fulls and fulls[-1] == 'ちょうどいい' and 45 <= full <= 52,
           'メーターは ずっと いまの おなか（へらす前の「まんぷく」を 出さない）', {'fulls': fulls, 'full': full, 'calls': calls})
        await snap(page, 'open_after_hours')
        await close_popups(page)
        all_errs += errs; await ctx.close()

        print('8. サーバーに届かないとき（ゲストの子）')
        ctx, page, errs, calls = await open_page('Ufour', local=sample('とどかない'), server_down=True)
        i = await info(page)
        ok(i['server'] == 'failed' and i['mode'] == 'local' and i['name'] == 'とどかない', 'この端末に保存して遊べる', i)
        await close_popups(page)   # 季節の イベントの お知らせ（ためしの 日が イベントの 期間の とき。2026-11-27 もみじがり）
        i = await info(page)
        await page.click('#actFeed'); await page.wait_for_timeout(7000)
        i2 = await info(page)
        ok(i2['meals'] == i['meals'] + 1, 'ゲストの子は おせわできる', i2)
        await close_popups(page)
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        st = await page.evaluate("(document.querySelector('#sheet .line-status')||{}).textContent||''")
        ok('この端末に ほぞん' in st, 'プロフィールの1行', st)
        await snap(page, 'server_down')
        all_errs += errs; await ctx.close()

        print('8b. サーバーに届かないとき（LINEの子は まってもらう）')
        three = state('Uthree')
        mirror = sample('ほかの端末'); mirror['created'] = three['created']
        ctx, page, errs, calls = await open_page('Uthree', local=mirror, owner=three['id'], server_down=True)
        i = await info(page)
        await page.click('#actFeed'); await page.wait_for_timeout(900)
        wait = await page.query_selector('.levelup [data-close="retry"]')
        ok(wait is not None, '「つながっていません」と もういちど つなぐ', i)
        await snap(page, 'wait_offline')
        if wait:
            await page.click('.levelup [data-close]'); await page.wait_for_timeout(400)
        await page.wait_for_timeout(5000)
        i2 = await info(page)
        ok(i2['meals'] == i['meals'], 'ごはんは あげられない（数字はかわらない）', i2)
        await page.focus('#pet'); await page.keyboard.press('Enter'); await page.wait_for_timeout(1500)
        i3 = await info(page)
        ok(i3['love'] == i['love'], 'なでても なかよしはかわらない', i3)
        all_errs += errs; await ctx.close()

        print('8c. よるに サーバーに つながれなくても、よるの ひとことで「つながっていません」が かってに 出ない（さいごのチェック F3-1）')
        ctx, page, errs, calls = await open_page('Uthree', local=mirror, owner=three['id'], server_down=True)
        await close_popups(page)
        g = await page.evaluate('''() => { window.__later = 0; const l = Nudge.later.bind(Nudge); Nudge.later = ms => { window.__later++; l(ms); };
            Clock.hour = () => 21; localStorage.removeItem('uchinoko-biyori:nudge-day'); Nudge.shown = '';
            document.querySelector('#toast').textContent = ''; Nudge.check();
            return { why: Act.blocked(), left: reqLeft(), later: window.__later }; }''')
        await page.wait_for_timeout(9000)   # 前は 4秒ごとに また ポップアップが 出ていた
        g2 = await page.evaluate('''() => ({ wait: !!document.querySelector('.levelup .card[aria-label="つながるまで まってね"]'), modal: !!document.querySelector('.levelup .card'),
            toast: document.querySelector('#toast').textContent, later: window.__later, day: localStorage.getItem('uchinoko-biyori:nudge-day') })''')
        ok(g['why'] == 'offline' and g['left'] > 0 and not g2['wait'] and not g2['modal'] and not g2['toast'] and g2['later'] == 0 and g2['day'] is None,
           'つながれない あいだは 知らせを 出さず、4秒ごとにも ためさない（30秒ごとの 時計に まかせる）', {**g, **g2})
        await snap(page, 'nudge_offline')
        g = await page.evaluate('''() => { LineSync.state = 'connecting'; window.__later = 0; Nudge.check();
            return { why: Act.blocked(), later: window.__later }; }''')
        await page.wait_for_timeout(1200)
        g2 = await page.evaluate("() => ({ toast: document.querySelector('#toast').textContent, modal: !!document.querySelector('.levelup .card') })")
        ok(g['why'] == 'connecting' and g['later'] == 1 and not g2['toast'] and not g2['modal'], 'つないでいる とちゅうは だまって 4秒あとに また 見る（トーストも 出さない）', {**g, **g2})
        g = await page.evaluate('''() => { clearTimeout(Nudge.t); LineSync.state = 'failed'; const lock = Act.lock; Act.lock = () => null; Nudge.check(); Act.lock = lock;
            return { day: localStorage.getItem('uchinoko-biyori:nudge-day') === dayKey() }; }''')
        await page.wait_for_timeout(900)
        say = await page.evaluate("() => document.querySelector('#bubble').textContent")
        ok(g['day'] and 'きょうが おわる' in say, 'つながれたら いつもの ひとことが 出る', {**g, 'say': say})
        all_errs += errs; await ctx.close()

        print('9. 外部ブラウザ')
        ctx, page, errs, calls = await open_page('Ufive', local=sample('そと'), external=True)
        ok(not calls, 'サーバーには何も送らない', calls)
        all_errs += errs; await ctx.close()
        ctx, page, errs, calls = await open_page('Ufive', local=sample('そと'), external=True, owner='someone')
        await close_popups(page)
        await page.click('#actFeed'); await page.wait_for_timeout(900)
        ok(await page.query_selector('.levelup .card[aria-label="つながるまで まってね"]') is not None and not calls, 'LINEの子は「LINEの中で ひらいてね」', calls)
        all_errs += errs; await ctx.close()

        print('10. AIの読みとり（LINEの中で、サーバーに つながっているとき）')
        ctx, page, errs, calls = await open_page('Usix')
        note = await page.evaluate("(document.querySelector('#ob .ob-step > p.note:last-child')||{}).textContent||''")
        ok('AIで 読みとるか' in note, 'はじめての画面の ことわりが AI用になる', note)
        await page.set_input_files('#obFile', files=[photo_jpeg()]); await page.wait_for_timeout(1500)
        left = await page.evaluate("(document.querySelector('#aiLeft')||{}).textContent||''")
        ok(await page.query_selector('.aiask #aiGo') is not None and 'あと3回' in left and dbg('/__debug/ai')['calls'] == 0, '送る前に「AIで 読みとる？」と きく（のこり3回）', left)
        await snap(page, 'ai_ask')
        await page.click('#aiGo'); await page.wait_for_timeout(3000)
        a = dbg('/__debug/ai')
        ok(a['calls'] == 1 and a['media'] == 'image/jpeg' and max(a['w'], a['h']) == 768 and a['bytes'] < 300000 and a['used'] == 1,
           '写真は この端末で 768px の JPEG にして送る（サーバーが1回と数える）', a)
        say = await page.evaluate("(document.querySelector('#ob .say p')||{}).textContent||''")
        ok('ポメラニアン' in say and await page.query_selector('#edCands [data-b="pomeranian"]') is not None, '読みとった種類が 候補に出る', say)
        await snap(page, 'ai_result')
        await page.fill('#edName', 'えーあい'); await page.click('#edGo'); await page.wait_for_timeout(2600)
        await close_popups(page)
        s = state('Usix')
        ok(s and s['name'] == 'えーあい' and s['photo'] is None, 'むかえた子は サーバーに（写真は送らない）', s)
        ok(any(c == 'POST /read' for c in calls), '/read を使う', calls)
        all_errs += errs; await ctx.close()

        print('10b. AIを使わない えらび方・読みとれないとき')
        ctx, page, errs, calls = await open_page('Useven')
        await page.set_input_files('#obFile', files=[photo_jpeg(900, 1400)]); await page.wait_for_timeout(1500)
        await page.click('#aiSelf'); await page.wait_for_timeout(600)
        sub = await page.evaluate("(document.querySelector('#ob .say small')||{}).textContent||''")
        ok('毛の色を ひろいました' in sub and dbg('/__debug/ai')['calls'] == 1, 'AIを使わずに えらぶ（AIには送らない）', sub)
        await page.click('#edBack'); await page.wait_for_timeout(400)
        dbg('/__debug/ai', {'mode': 'down'})
        await page.set_input_files('#obFile', files=[photo_jpeg()]); await page.wait_for_timeout(1500)
        await page.click('#aiGo'); await page.wait_for_timeout(3000)
        sub = await page.evaluate("(document.querySelector('#ob .say small')||{}).textContent||''")
        a = dbg('/__debug/ai')
        ok('うまく 読みとれませんでした' in sub and a['used'] == 1, 'AIに届かないときは 色ひろいへ（回数は もどす）', {'sub': sub, 'ai': a})
        await snap(page, 'ai_fallback')
        dbg('/__debug/ai', {'mode': 'other'})
        await page.click('#edBack'); await page.wait_for_timeout(400)
        await page.set_input_files('#obFile', files=[photo_jpeg()]); await page.wait_for_timeout(1500)
        await page.click('#aiGo'); await page.wait_for_timeout(3000)
        err = await page.evaluate("(document.querySelector('#ob .oberr')||{}).textContent||''")
        ok('犬か猫' in err, '犬や猫が写っていないとき', err)
        dbg('/__debug/ai', {'mode': 'ok'})
        all_errs += errs; await ctx.close()

        print('10c. LINEの外では いままでどおり（AIには送らない）')
        ctx, page, errs, calls = await open_page('Ueight', external=True)
        await page.set_input_files('#obFile', files=[photo_jpeg()]); await page.wait_for_timeout(1500)
        ok(await page.query_selector('.aiask') is None and not calls, 'きかずに 色ひろいへ', calls)
        all_errs += errs; await ctx.close()

        print('11. やめる（LINEの データを けす）')
        ctx, page, errs, calls = await open_page('Unine')
        await page.click('#obManual'); await page.wait_for_timeout(300)
        await page.click('[data-g="shiba"]'); await page.fill('#edName', 'やめるこ')
        await page.click('#edGo'); await page.wait_for_timeout(2600)
        await close_popups(page)
        await page.click('#actFeed'); await page.wait_for_timeout(7000)
        await close_popups(page)
        nine = state('Unine')
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        lb = await page.query_selector('#sheet .line-leave')
        ok(lb is not None, 'プロフィールの いちばん下に「LINEの データを けす」')
        await snap(page, 'leave_link')
        if lb:
            await lb.click(); await page.wait_for_timeout(600)
        first = await page.query_selector('.levelup [data-close="next"]')
        ok(first is not None and state('Unine') is not None, '1回目の たしかめ（まだ消さない）')
        off = await page.evaluate("({ save: !!document.querySelector('#lvSave'), msg: (document.querySelector('#lvMsg')||{}).textContent||'' })")
        ok(not off['save'] and '保存できません' in off['msg'], 'LINEの 中で 共有の メニューが ない：保存の ボタンは 出さずに そう 書く', off)
        await snap(page, 'leave_confirm_off')
        # 共有の メニューが ある 端末（iPhone の LINE など）：「さきに ファイルで 保存」で 引っこしファイルを わたせる
        await page.click('.levelup [data-close=""]'); await page.wait_for_timeout(500)
        await page.evaluate(MOVE_SHARE_JS)
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        await page.click('#sheet .line-leave'); await page.wait_for_timeout(600)
        first = await page.query_selector('.levelup [data-close="next"]')
        await page.click('#lvSave'); await page.wait_for_timeout(400)
        msg = await page.evaluate("(document.querySelector('#lvMsg')||{}).textContent||''")
        shared = await page.evaluate('window.__shared')
        body = json.loads(base64.b64decode(shared[0]['text'].split(':', 2)[2]).decode()) if shared and shared[0]['text'].startswith('UCHINOKO2:') else {}
        ok(first is not None and '保存しました' in msg and len(shared) == 1 and shared[0]['name'] == 'uchinoko-hikkoshi.txt' and body.get('pet', {}).get('name') == 'やめるこ',
           'さきに 引っこしファイルを 保存できる（共有の メニュー）', {'msg': msg, 'shared': [x['name'] for x in shared]})
        await snap(page, 'leave_confirm')
        if first:
            await first.click(); await page.wait_for_timeout(600)
        second = await page.query_selector('.levelup [data-close="yes"]')
        ok(second is not None and state('Unine') is not None, '2回目の たしかめ（まだ消さない）')
        await snap(page, 'leave_confirm2')
        if second:
            await second.click(); await page.wait_for_timeout(2500)
        L = dbg('/__debug/line')
        ok(state('Unine') is None and L['deauth'] == 1 and L['token'] == 'e2e-access-token', 'サーバーの データが すぐに消え、LINE の許可も取り消す', L)
        i = await info(page)
        ok(i['server'] == 'left' and i['mode'] == 'local' and i['name'] == 'やめるこ' and i['owner'] == nine['id'] and i['left'] == nine['id'],
           'この端末の子は のこり、ゲストに（line-owner は消さない）', i)
        done = await page.query_selector('.levelup .card[aria-label="けしました"]')
        ok(done is not None, '「けしました」のお知らせ')
        await snap(page, 'leave_done')
        if done:
            await page.click('.levelup [data-close]'); await page.wait_for_timeout(500)
        n_calls = len(calls)
        await page.evaluate("S.stats.full = 40")   # さっき ごはんを あげたので、おなかを すかせておく
        await close_popups(page)
        await page.click('#actFeed'); await page.wait_for_timeout(7000)
        await close_popups(page)
        i2 = await info(page)
        ok(i2['meals'] == i['meals'] + 1 and len(calls) == n_calls, 'やめたあとは ゲストとして おせわできる（サーバーには送らない）', {'calls': calls[n_calls:], 'meals': [i['meals'], i2['meals']]})
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        st = await page.evaluate("(document.querySelector('#sheet .line-status')||{}).textContent||''")
        ok('けしました' in st and await page.query_selector('#sheet .line-leave') is None, 'プロフィールの1行（けすボタンは もう出ない）', st)
        await snap(page, 'leave_profile')
        keep = await page.evaluate("() => { const o = {}; for (const k of ['uchinoko-biyori:v1','uchinoko-biyori:line-owner','uchinoko-biyori:line-left']) o[k] = localStorage.getItem(k); return o; }")
        all_errs += errs; await ctx.close()

        print('11b. また LINEで ひらくと、この端末の子を つれてくるか きく')
        ctx, page, errs, calls = await open_page('Unine', keys=keep)
        m = await find_modal(page, '.levelup [data-close="take"]')
        again = state('Unine')
        ok(m is not None and again is not None and again['id'] != nine['id'] and again['rev'] is None, 'あたらしい会員になり「つれてくる？」をきく', again)
        if m:
            await m.click(); await page.wait_for_timeout(1800)
        s = state('Unine')
        ok(s and s['name'] == 'やめるこ' and s['imported'], 'つれてくると、またLINEの子になる', s)
        i = await info(page)
        ok(i['owner'] == s['id'] and i['server'] == 'on', 'この端末のセーブは あたらしい会員のものに', i)
        all_errs += errs; await ctx.close()

        print('12. LINEに子がいるとき「新しい子をむかえる」')
        ctx, page, errs, calls = await open_page('Uten')
        await page.click('#obManual'); await page.wait_for_timeout(300)
        await page.click('[data-g="shiba"]'); await page.fill('#edName', 'もとのこ')
        await page.click('#edGo'); await page.wait_for_timeout(2600)
        await close_popups(page)
        await page.click('#actFeed'); await page.wait_for_timeout(7000)
        await close_popups(page)
        old = state('Uten')
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        await page.click('#mNew'); await page.wait_for_timeout(300)
        await page.click('#mYes'); await page.wait_for_timeout(600)
        await page.click('#obManual'); await page.wait_for_timeout(300)
        await page.click('[data-g="pomeranian"]'); await page.fill('#edName', 'あたらしいこ')
        await page.click('#edGo'); await page.wait_for_timeout(3500)
        await close_popups(page)
        s, i = state('Uten'), await info(page)
        ok(old['meals'] == 1 and s['name'] == 'あたらしいこ' and s['meals'] == 0 and s['love'] == 0 and s['created'] > old['created'],
           'サーバーも まっさらの 新しい子になる（前の子の なかよしは のこらない）', {'old': old, 'new': s})
        ok(i['name'] == 'あたらしいこ' and i['meals'] == 0 and i['love'] == 0, '画面も 新しい子のまま（前の子に もどらない）', i)
        await page.reload(); await page.wait_for_timeout(2500)
        await close_popups(page)
        i = await info(page)
        ok(i['name'] == 'あたらしいこ' and i['meals'] == 0, 'ひらきなおしても 新しい子', i)

        print('12b. LINEに子がいるとき、引っこしシートで ファイルを受け取る（はじめての取りこみ）')
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        await page.click('#mMove'); await page.wait_for_timeout(400)
        await page.set_input_files('#mvFile', files=[move_file(code_of(sample('コードの子', created_days=40)))]); await page.wait_for_timeout(400)
        yes = await page.query_selector('#mvYes')
        if yes:
            await yes.click(); await page.wait_for_timeout(3500)
        await close_popups(page)
        s, i = state('Uten'), await info(page)
        ok(yes is not None and s['name'] == 'コードの子' and s['imported'] and i['name'] == 'コードの子', 'ファイルの子が サーバーに入り、画面も その子のまま', {'state': s, 'info': i})
        all_errs += errs; await ctx.close()

        print('13. 内部チャネルごとの画面（本番用＝/、審査用＝/review/、開発用＝/dev/）')
        want = {'/': ('prod', '2012410265-PutgsCLS'), '/review/': ('review', '2012410264-JD4WhzAb'), '/dev/': ('dev', '2012410263-cuCI7vQS')}
        for path, (ch, lid) in want.items():
            ctx, page, errs, calls = await open_page('Uten', path=path)
            await page.click('#menuBtn'); await page.wait_for_timeout(500)
            g = await page.evaluate('''() => ({ liff: window.__liffId, ch: document.documentElement.dataset.lineCh, server: document.documentElement.dataset.lineServer,
                status: (document.querySelector('#sheet .line-status') || {}).textContent || '', docs: LineDocs.url('privacy'),
                icon: document.querySelector('link[rel=icon]').href, name: S && S.pet && S.pet.name })''')
            label = (g['status'] or '').startswith('［開発用］') if ch == 'dev' else not (g['status'] or '').startswith('［')
            ok(g['liff'] == lid and g['ch'] == ch and g['server'] == 'on' and g['name'] == 'コードの子' and label
               and g['docs'] == f'http://127.0.0.1:{PAGE_PORT}/privacy.html' and g['icon'] == f'http://127.0.0.1:{PAGE_PORT}/favicon-32.png',
               f'{path} は {ch} の LIFF ID で ひらき、同じ会員の子・ポリシーは いちばん上', g)
            await snap(page, 'channel_' + ch)
            all_errs += errs; await ctx.close()

        print('14. 写真立て（写真の控えがない子は イラスト）')
        frame_js = '''() => { const f = document.getElementById('frame'), a = f.querySelector('.frame-art');
            return { shown: !f.hidden && getComputedStyle(f).display !== 'none', art: !!a && !a.hidden && f.classList.contains('art'),
                     img: getComputedStyle(document.getElementById('frameImg')).display !== 'none', svg: !!(a && a.querySelector('svg.pet-svg')),
                     wear: !!(a && a.querySelector('.pv-neck :not(g)')), k: a ? a.dataset.k : null }; }'''
        ctx, page, errs, calls = await open_page('Uten')   # この端末に写真の控えがない LINEの子
        f = await page.evaluate(frame_js)
        ok(f['shown'] and f['art'] and f['svg'] and not f['img'] and not f['wear'], 'LINEの子（写真の控えなし）は 写真立てに イラスト（きせかえなし）', f)
        await snap(page, 'frame_art')
        all_errs += errs; await ctx.close()
        ctx, page, errs, calls = await open_page('Uframe', local=sample('しゃしんの子', photo=True), external=True)
        f = await page.evaluate(frame_js)
        ok(f['shown'] and f['img'] and not f['art'], '写真の控えがある子は いままでどおり写真', f)
        all_errs += errs; await ctx.close()
        ctx, page, errs, calls = await open_page('Uframe', local=sample('しゃしんなし'), external=True)
        f = await page.evaluate(frame_js)
        await page.evaluate("() => { S.pet.look = { species:'dog', breedId:'shiba' }; Game.refresh(); }")
        g = await page.evaluate(frame_js)
        ok(f['shown'] and f['art'] and g['art'] and g['k'] != f['k'] and 'shiba' in (g['k'] or ''), 'ゲストの写真なしの子も イラスト。みためが かわると かきなおす', {'before': f, 'after': g})
        all_errs += errs; await ctx.close()

        print('15. うちのこカード（プロフィールから おくる）')
        cards = lambda body=None: dbg('/__debug/cards', body)
        ctx, page, errs, calls = await open_page('Ucard')
        await page.click('#obManual'); await page.wait_for_timeout(300)
        await page.click('[data-g="pomeranian"]'); await page.fill('#edName', 'カードのこ')
        await page.click('#edGo'); await page.wait_for_timeout(2600)
        await close_popups(page)
        me = state('Ucard')
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        pos = await page.evaluate("() => { const c = document.getElementById('mCard'); return c ? { next: c.nextElementSibling && c.nextElementSibling.id, text: c.textContent } : null; }")
        ok(pos is not None and pos['next'] == 'mMove' and pos['text'] == 'うちのこカードを おくる', 'プロフィールの「引っこし・バックアップ」の上に「うちのこカードを おくる」', pos)
        await snap(page, 'card_button')

        async def open_card():
            await page.click('#menuBtn'); await page.wait_for_timeout(400)
            await page.click('#mCard'); await page.wait_for_timeout(1500)
            return await page.query_selector('.levelup .cardprev')

        async def send_card(wait=2500):
            await page.click('.levelup [data-close="send"]'); await page.wait_for_timeout(wait)
            return await page.evaluate("() => ({ shared: (window.__shared || []).length, toast: document.getElementById('toast').textContent, left: LineServer.card && LineServer.card.left })")

        await page.click('#mCard'); await page.wait_for_timeout(1500)
        pv = await page.evaluate("""() => { const i = document.querySelector('.levelup .cardprev .cardimg img');
            return i ? { w: i.naturalWidth, h: i.naturalHeight, png: i.src.startsWith('data:image/png;base64,'), left: (document.getElementById('cdLeft') || {}).textContent || '' } : null; }""")
        ok(pv and pv['w'] == 768 and pv['h'] == 1024 and pv['png'] and 'あと3まい' in pv['left'], '見本：この端末で作った たて長の PNG と のこりの枚数（まだ送らない）', pv)
        ok(not cards()['rows'] and not any(x.startswith('POST /card') for x in calls), '見本のあいだは サーバーに 送らない', calls[-3:])
        await snap(page, 'card_preview')
        r = await send_card()
        shared = await page.evaluate('window.__shared')
        c = cards()
        m = shared[0]['m'][0] if shared else {}
        cont = m.get('contents', {})
        hero, body, foot = cont.get('hero', {}), cont.get('body', {}), cont.get('footer', {})
        texts = json.dumps(body, ensure_ascii=False)
        url = hero.get('url', '')
        ok(r['shared'] == 1 and m.get('type') == 'flex' and m.get('altText') == 'カードのこの うちのこカードが とどいたよ' and cont.get('type') == 'bubble',
           'おくる → シェアターゲットピッカーに Flex Message（バブル1つ・トークの一覧の文）', m.get('altText'))
        ok(url.startswith('https://ftakgswltcavwixqxpzi.supabase.co/storage/v1/object/public/cards/') and hero.get('aspectRatio') == '3:4' and hero.get('size') == 'full'
           and hero.get('aspectMode') == 'cover' and 'action' not in hero, 'ヒーローに カードの絵（Storage の公開URL、3:4、アクションなし）', hero)
        ok('カードのこ' in texts and 'ポメラニアン' in texts and 'なかよし' in texts and 'Lv 1・はじめまして' in texts and 'きてから' in texts and '"1日"' in texts,
           '本文：名前・種類・なかよし・（れんぞくが1日までは）きてから', texts[:300])
        btn = body.get('contents', [{}])[-1].get('contents', [{}])[0]
        ok(btn.get('style') == 'primary' and btn.get('height') == 'md' and btn.get('color') == '#2A7F6D'
           and btn.get('action', {}).get('uri') == 'https://miniapp.line.me/2012410265-PutgsCLS' and btn['action'].get('label') == 'うちのこ日和で あそぶ',
           'ボタンは こい みどり（白い字との差 4.8。5-8）で 本番用の LIFF URL（開発用から送っても）', btn)
        frow = (foot.get('contents') or [{}, {}])[1].get('contents', [])
        ok(len(frow) == 3 and frow[0].get('url') == 'https://uchinoko-biyori.pages.dev/line-icon.png' and frow[1].get('text') == 'うちのこ日和'
           and frow[2].get('url') == 'https://vos.line-scdn.net/service-notifier/footer_go_btn.png' and frow[2].get('action', {}).get('uri') == 'https://miniapp.line.me/2012410265-PutgsCLS',
           '下の行：アイコン・名前・矢印（本番用）', frow)
        obj = c['objects'][0] if c['objects'] else {}
        ok(len(c['rows']) == 1 and c['rows'][0]['member'] == me['id'] and len(c['objects']) == 1 and obj.get('w') == 768 and obj.get('h') == 1024 and not obj.get('text')
           and url.endswith('/' + obj.get('name', '-')) and c['key'] == 'sb_secret_e2e', 'サーバーが PNG を確かめて Storage に置く（768×1024、文字のチャンクなし）', c)
        ok(r['left'] == 2 and 'おくったよ' in r['toast'], 'おくったら「カードを おくったよ」・のこり2まい', r)
        await snap(page, 'card_sent')
        await open_card()
        r = await send_card()
        shared = await page.evaluate('window.__shared')
        c = cards()
        ok(r['shared'] == 2 and shared[1]['m'][0]['contents']['hero']['url'] == url and len(c['rows']) == 1 and c['puts'] == 1 and r['left'] == 2,
           '同じ絵は つくりなおさず、枚数にも 数えない（前の URL）', {'puts': c['puts'], 'left': r['left']})
        cards({'mode': 'down'})
        await page.evaluate("() => { S.room.rug = 'stripe'; }")
        await open_card()
        r = await send_card()
        cards({'mode': 'ok'})
        ok(r['shared'] == 2 and 'おくれませんでした' in r['toast'] and r['left'] == 2 and len(cards()['rows']) == 1,
           'Storage に 置けないときは「いまは カードを おくれませんでした」（送らない・枚数は もどる）', r)
        for rug in ('pink', 'mint'):
            await page.evaluate("rug => { S.room.rug = rug; }", rug)   # ちがう絵にする（この端末の S だけ）
            await open_card()
            r = await send_card()
        c = cards()
        ok(len(c['rows']) == 3 and r['left'] == 0 and r['shared'] == 4, 'ちがう絵は 1まいずつ 数える（1日3まい）', {'rows': len(c['rows']), 'left': r['left']})
        await page.evaluate("() => { S.room.rug = 'sun'; }")
        pv = await open_card()
        lt = await page.evaluate("(document.getElementById('cdLeft') || {}).textContent || ''")
        r = await send_card()
        ok(pv is not None and 'つかいきりました' in lt and r['shared'] == 4 and 'つかいきりました' in r['toast'] and len(cards()['rows']) == 3,
           '4まいめは「つかいきりました」（送らない）', {'left': lt, 'toast': r['toast']})
        await snap(page, 'card_limit')
        await page.evaluate("() => { S.room.rug = 'mint'; window.__stpCancel = true; }")   # 前に作った絵なら、上限のあとも送れる
        await open_card()
        r = await send_card()
        ok(r['shared'] == 5 and 'おくったよ' not in r['toast'] and len(cards()['rows']) == 3, '前に作った絵は 上限のあとも送れる／えらばずに とじたら なにも言わない', r)
        await open_card()
        await page.click('.levelup [data-close]'); await page.wait_for_timeout(600)
        r = await page.evaluate("(window.__shared || []).length")
        ok(r == 5, '「やめておく」なら 送らない', r)
        await page.evaluate("() => { window.__stpCancel = false; window.__noStp = true; }")
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        ok(await page.query_selector('#mCard') is None, 'この LINE で シェアが使えないときは ボタンを出さない')
        await page.click('#sheet [data-close]'); await page.wait_for_timeout(300)
        await page.evaluate("() => { window.__noStp = false; }")
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        await page.click('#sheet .line-leave'); await page.wait_for_timeout(600)
        await page.click('.levelup [data-close="next"]'); await page.wait_for_timeout(600)
        await page.click('.levelup [data-close="yes"]'); await page.wait_for_timeout(2500)
        c = cards()
        ok(state('Ucard') is None and not c['rows'] and not c['objects'], '「LINEの データを けす」と カードの画像も すぐ消える', c)
        await page.click('.levelup [data-close]'); await page.wait_for_timeout(500)
        await close_popups(page)   # ゲストに もどった 子の 季節の イベントの お知らせ（ためしの 日が イベントの 期間の とき）
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        ok(await page.query_selector('#mCard') is None, 'けしたあと（ゲスト）は ボタンを出さない')
        all_errs += errs; await ctx.close()
        ctx, page, errs, calls = await open_page('Ucard2', local=sample('そとのこ'), external=True)
        await close_popups(page)
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        ok(await page.query_selector('#mCard') is None, 'LINEの外では ボタンを出さない')
        all_errs += errs; await ctx.close()

        print('16. IDトークンが 切れたら、LIFF の とっておきを けして LIFF URL から 1回だけ ひらきなおす（3-1・4-3）')
        reopens = lambda calls: [c for c in calls if c.startswith('REOPEN')]
        good, stale = json.dumps(token('Uexp')), json.dumps(token('Uexp', 'expired'))
        ctx, page, errs, calls = await open_page('Uexp', id_token="(location.search.indexOf('fresh')>=0&&localStorage.getItem('e2e-logout'))?%s:%s" % (good, stale))
        await page.wait_for_timeout(2500)
        i = await info(page)
        logout = await page.evaluate("localStorage.getItem('e2e-logout')")
        ok(len(reopens(calls)) == 1 and reopens(calls)[0].endswith('miniapp.line.me/2012410265-PutgsCLS'), 'LIFF URL（この画面の LIFF ID）から 1回 ひらきなおす', calls)
        ok(logout == '1' and i['server'] == 'on', 'liff.logout で とっておきを けしてから ひらき、新しいトークンで つながる', {'logout': logout, 'info': i})
        all_errs += errs; await ctx.close()

        bad = json.dumps(token('Ubad', 'bad'))
        ctx, page, errs, calls = await open_page('Ubad', local=sample('たしかめ'), id_token=bad, path='/dev/')
        await page.wait_for_timeout(2500)
        i = await info(page)
        ok(len(reopens(calls)) == 1 and reopens(calls)[0].endswith('miniapp.line.me/2012410263-cuCI7vQS') and i['server'] == 'failed' and i['mode'] == 'local',
           'ひらきなおしても とおらないときは くりかえさない（開発用の LIFF ID・この端末で あそべる）', {'calls': calls, 'info': i})
        await close_popups(page)
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        st = await page.evaluate("(()=>{const p=document.querySelector('#sheet .line-status')||{};return [p.textContent||'', (p.dataset||{}).why||'']})()")
        ok('badtoken' not in st[0] and 'ひらきなおして' in st[0] and st[1] == 'badtoken', 'プロフィールの1行は やさしい ことば（合図は data-why に）', st)
        await snap(page, 'token_bad')
        all_errs += errs; await ctx.close()

        # ひらいたまま つぎの日：セッション（24時間）が切れ、IDトークン（1時間）も切れている
        one = state('Uone')
        good1, stale1 = json.dumps(token('Uone')), json.dumps(token('Uone', 'expired'))
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'],
                                                 id_token="(localStorage.getItem('e2e-stale')&&location.search.indexOf('fresh')<0)?%s:%s" % (stale1, good1))
        await close_popups(page)
        i = await info(page)
        dbg('/__debug/drop-sessions', {})
        await page.evaluate("localStorage.setItem('e2e-stale','1')")
        await page.click('#actFeed'); await page.wait_for_timeout(4500)
        i2 = await info(page)
        ok(i['server'] == 'on' and len(reopens(calls)) == 1 and i2['server'] == 'on' and i2['name'] == one['name'],
           'ひらいたまま セッションが切れても、1回 ひらきなおして また つながる', {'before': i, 'after': i2, 'calls': calls[-6:]})
        all_errs += errs; await ctx.close()

        keep_js = """(()=>{const c=document.querySelector('#sheet .keepcard');return c?{text:c.innerText,bring:!!c.querySelector('[data-kbring]'),save:!!c.querySelector('#kp0Save'),kids:c.querySelectorAll('.keepkid').length}:null})()"""
        kids_js = "(JSON.parse(localStorage.getItem('uchinoko-biyori:line-guest')||'{}').kids||[]).map(k=>[k.st.pet.name,k.b])"

        print('17. 引っこし・バックアップの「この端末に とっておいた子」（3-2）')
        ctx, page, errs, calls = await open_page('Ukeep')
        await page.click('#obManual'); await page.wait_for_timeout(300)
        await page.click('[data-g="shiba"]'); await page.fill('#edName', 'ラインのこ')
        await page.click('#edGo'); await page.wait_for_timeout(2600)
        await close_popups(page)
        all_errs += errs; await ctx.close()
        # べつの端末：この端末に いた子（と、前の形で とっておいた子）。「やめておく」で とっておく
        old_guest = json.dumps(sample('むかしの子', created_days=60), ensure_ascii=False)
        ctx, page, errs, calls = await open_page('Ukeep', local=sample('とっておく子', created_days=20, photo=True), keys={'uchinoko-biyori:line-guest': old_guest})
        m = await find_modal(page, '.levelup [data-close="take"]')
        if m:
            no = await page.query_selector('.levelup [data-close=""]')
            await no.click(); await page.wait_for_timeout(700)
        await close_popups(page)
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        await page.click('#mMove'); await page.wait_for_timeout(600)
        card = await page.evaluate(keep_js)
        ok(m is not None and card and card['kids'] == 2 and 'とっておく子' in card['text'] and 'むかしの子' in card['text'] and card['bring'] and '1回だけ' in card['text']
           and not card['save'] and '保存できません' in card['text'],
           'とっておいた子が 出る（前の形の子も 上書きされずに のこる。つれてくる。共有の メニューが ない LINEでは 保存できないと 書く）', card)
        await snap(page, 'keep_card_off')
        # 共有の メニューが ある 端末：とっておいた子ごとに「ファイルで保存」（写真の控えも入る ふつうの 引っこしファイル）
        await page.evaluate(MOVE_SHARE_JS)
        await page.click('#sheet [data-close]'); await page.wait_for_timeout(400)
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        await page.click('#mMove'); await page.wait_for_timeout(600)
        card = await page.evaluate(keep_js)
        await snap(page, 'keep_card')
        await page.click('#kp0Save'); await page.wait_for_timeout(600)
        cp = await page.evaluate("(()=>{const k=document.querySelector('#sheet .keepkid');return {msg:k.querySelector('.keepmsg').textContent, hidden:k.querySelector('.keepmsg').hidden, shared:window.__shared}})()")
        code_ok = len(cp['shared']) == 1 and cp['shared'][0]['name'] == 'uchinoko-hikkoshi.txt' and cp['shared'][0]['text'].startswith('UCHINOKO2:')
        if code_ok:
            body = json.loads(base64.b64decode(cp['shared'][0]['text'].split(':', 2)[2]).decode())
            code_ok = body['pet']['name'] == 'とっておく子' and bool(body['pet']['photo']) and 'srv' not in body
        ok(card and card['save'] and card['bring'] and code_ok and '保存しました' in cp['msg'] and not cp['hidden'],
           'ファイルで 保存（写真の控えも入る ふつうの 引っこしファイル）', {'card': card, 'msg': cp['msg']})
        await page.click('#sheet [data-kbring="0"]'); await page.wait_for_timeout(700)
        txt = await page.evaluate("(document.querySelector('.levelup .card')||{}).innerText||''")
        ok('LINEに つれてくる？' in txt and 'ラインのこ' in txt and '1回だけ' in txt, 'つれてくる前に たしかめる', txt)
        await snap(page, 'keep_bring_confirm')
        await page.click('.levelup [data-close="take"]'); await page.wait_for_timeout(2600)
        await close_popups(page)
        s, i = state('Ukeep'), await info(page)
        ok(s['name'] == 'とっておく子' and s['imported'] and i['name'] == 'とっておく子', 'LINEに つれてこられる（取りこみの1回）', {'state': s, 'info': i})
        await page.click('#menuBtn'); await page.wait_for_timeout(400)
        await page.click('#mMove'); await page.wait_for_timeout(600)
        card = await page.evaluate(keep_js)
        kl = await page.evaluate(kids_js)
        ok(card and card['kids'] == 2 and 'ラインのこ' in card['text'] and 'むかしの子' in card['text'] and 'とっておく子' not in card['text']
           and not card['bring'] and card['save'] and 'もう つかいました' in card['text'], 'いれかわった LINEの子も とっておく（1回は もう つかったので 保存だけ）', card)
        ok(['とっておく子', 1] in kl and len(kl) == 3, 'つれていった子は 一覧に 出さないだけ（セーブは のこる）', kl)
        await snap(page, 'keep_card_used')
        all_errs += errs; await ctx.close()

        print('18. 新しい子が サーバーに とどかないまま とじても、つぎに ひらいたとき きく（3-8）')
        for sub, choice in (('Ulost', 'back'), ('Ulost2', 'send')):
            flaky = {'/act': 0}
            ctx, page, errs, calls = await open_page(sub, fail=flaky)
            await page.click('#obManual'); await page.wait_for_timeout(300)
            await page.click('[data-g="shiba"]'); await page.fill('#edName', 'もとのこ')
            await page.click('#edGo'); await page.wait_for_timeout(2600)
            await close_popups(page)
            flaky['/act'] = 99
            await page.click('#menuBtn'); await page.wait_for_timeout(400)
            await page.click('#mNew'); await page.wait_for_timeout(300)
            await page.click('#mYes'); await page.wait_for_timeout(600)
            await page.click('#obManual'); await page.wait_for_timeout(300)
            await page.click('[data-g="pomeranian"]'); await page.fill('#edName', 'ビスケ')
            await page.click('#edGo'); await page.wait_for_timeout(4000)
            await close_popups(page)
            i = await info(page)
            ok(i['name'] == 'ビスケ' and state(sub)['name'] == 'もとのこ', f'{sub}：新しい子は まだ サーバーに とどいていない', {'info': i, 'state': state(sub)})
            flaky['/act'] = 0
            await page.reload(); await page.wait_for_timeout(2800)
            txt = await page.evaluate("(document.querySelector('.levelup .unsent')||{}).innerText||''")
            ok('ビスケは' in txt and 'とどいていませんでした' in txt and 'もとのこに もどる' in txt and 'ビスケを おくる' in txt, f'{sub}：つぎに ひらくと きく', txt)
            if choice == 'back':
                await snap(page, 'unsent_ask')
            btn = await page.query_selector(f'.levelup [data-close="{choice}"]')
            if btn:
                await btn.click(); await page.wait_for_timeout(2600)
            await close_popups(page)
            s, i = state(sub), await info(page)
            kl = await page.evaluate(kids_js)
            unsent = await page.evaluate("localStorage.getItem('uchinoko-biyori:line-unsent')")
            if choice == 'back':
                ok(s['name'] == 'もとのこ' and i['name'] == 'もとのこ' and ['ビスケ', 0] in kl and not unsent, 'もどる：LINEの子のまま、ビスケは とっておく', {'state': s, 'info': i, 'kids': kl})
                await page.reload(); await page.wait_for_timeout(2600)
                again = await page.query_selector('.levelup .unsent')
                ok(again is None, 'もう きかない', calls[-3:])
            else:
                ok(s['name'] == 'ビスケ' and s['love'] == 0 and i['name'] == 'ビスケ' and ['もとのこ', 0] in kl and not unsent, 'おくる：ビスケが LINEの子に（もとのこは とっておく）', {'state': s, 'info': i, 'kids': kl})
            all_errs += errs; await ctx.close()

        print('18b. 新しい子が とどいたのに 返事が 2回とも なくなっても、つなぎなおし・ひらきなおしで 2回 作らない（さいごのチェック F3-2）')
        for sub, how in (('Ulose', 'retry'), ('Ulose2', 'reopen')):
            lose = {}
            ctx, page, errs, calls = await open_page(sub, lose=lose)
            await page.click('#obManual'); await page.wait_for_timeout(300)
            await page.click('[data-g="shiba"]'); await page.fill('#edName', 'もとのこ')
            await page.click('#edGo'); await page.wait_for_timeout(2600)
            await close_popups(page)
            lose['/act'] = 2
            await page.click('#menuBtn'); await page.wait_for_timeout(400)
            await page.click('#mNew'); await page.wait_for_timeout(300)
            await page.click('#mYes'); await page.wait_for_timeout(600)
            await page.click('#obManual'); await page.wait_for_timeout(300)
            await page.click('[data-g="pomeranian"]'); await page.fill('#edName', 'ビスケ')
            await page.click('#edGo'); await page.wait_for_timeout(4000)
            await close_popups(page)
            s1, i = state(sub), await info(page)
            ok(calls.count('LOST /act') == 2 and s1['name'] == 'ビスケ' and s1['backup'] == 'もとのこ' and i['server'] == 'failed' and i['name'] == 'ビスケ',
               f'{sub}：ビスケは サーバーに とどいたが、返事が 2回とも なくなった', {'state': s1, 'info': i, 'calls': calls[-6:]})
            if how == 'retry':
                await page.click('#actFeed'); await page.wait_for_timeout(900)
                btn = await page.query_selector('.levelup [data-close="retry"]')
                if btn:
                    await btn.click(); await page.wait_for_timeout(2600)
            else:
                await page.reload(); await page.wait_for_timeout(2800)
            await close_popups(page)
            s2, i = state(sub), await info(page)
            g = await page.evaluate("() => ({ unsentModal: !!document.querySelector('.levelup .unsent'), unsent: localStorage.getItem('uchinoko-biyori:line-unsent'), kids: %s })" % kids_js)
            ok(s2['created'] == s1['created'] and s2['name'] == 'ビスケ' and s2['backup'] == 'もとのこ' and i['name'] == 'ビスケ' and i['server'] == 'on' and i['owner'] == s2['id']
               and not g['unsentModal'] and not g['unsent'] and not any(k[0] == 'ビスケ' for k in g['kids']),
               f'{sub}（{"もういちど つなぐ" if how == "retry" else "ひらきなおす"}）：とどいていた ビスケの まま（サーバーは 作りなおさず〈created が 同じ〉、ひかえも もとのこの まま・「とどいていませんでした」も 出ない）',
               {'before': s1, 'after': s2, 'info': i, **g})
            all_errs += errs; await ctx.close()

        print('19. おせわの返事だけ とどかなくても、おくりなおしで 2回 数えない（3-3）')
        lose = {}
        one = state('Uone')
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'], lose=lose)
        await close_popups(page)
        dbg('/__debug/patch', {'sub': 'Uone', 'full': 40})
        before = state('Uone')['meals']
        lose['/act'] = 1
        await page.click('#actFeed'); await page.wait_for_timeout(7500)
        await close_popups(page)
        after, i = state('Uone')['meals'], await info(page)
        ok('LOST /act' in calls and after == before + 1 and i['meals'] == after and i['server'] == 'on', 'とどいたのに 返事が なくても、おくりなおしは 1回と 数える', {'before': before, 'after': after, 'info': i, 'calls': calls[-5:]})
        all_errs += errs; await ctx.close()

        print('22. パズル（2026-11-15）：「あそぶ」で えらぶ → ページごと パズルの 画面 → さいごまで → サーバーが 再生して ほうび。とどかなくても 2回 数えない')
        PZ_PLAY = '''async () => {
            const U = PuzzleUI;
            for (let guard = 0; guard < 40 && !U.g.end; guard++){
              let best = -1, bn = 0;
              for (let c = 0; c < 2 * PUZZLE.w * PUZZLE.w; c++){ const p = Puzzle.pair(c); if (!p) continue; const n = Puzzle.lines(Puzzle.swapped(U.g.b, p[0], p[1])).length; if (n > bn){ bn = n; best = c; } }
              const p = Puzzle.pair(best); await U.tryMove(p[0], p[1]);
            }
            for (let i = 0; i < 80 && !document.querySelector('#pzEnd .btnrow'); i++) await new Promise(r => setTimeout(r, 100));
            return { clear: U.g.clear, score: U.g.score, moves: U.moves.length, text: document.querySelector('#pzEnd').textContent.trim(), local: JSON.parse(JSON.stringify(S.puzzle)), love: S.stats.love,
                     resend: !!document.querySelector('#pzEnd [data-pz="resend"]'), state: LineSync.state };
        }'''
        PZ_NOW = '''({ text: document.querySelector('#pzEnd').textContent.trim(), local: JSON.parse(JSON.stringify(S.puzzle)), love: S.stats.love, resend: !!document.querySelector('#pzEnd [data-pz="resend"]'), state: LineSync.state, modal: !!document.querySelector('.levelup [data-close="retry"]') })'''
        lose = {}
        one = state('Uone')
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'], lose=lose)
        await close_popups(page)
        p0 = state('Uone')['puzzle']
        await page.click('#actPlay'); await page.wait_for_timeout(450)
        await page.click('[data-play="puzzle"]'); await page.wait_for_timeout(600)
        seed_ok = await page.evaluate('PuzzleUI.seed === Puzzle.seed(S)')
        fit = await page.evaluate("(() => { const pg = document.querySelector('#pzPage'), b = document.querySelector('#pzBoard').getBoundingClientRect(); return { page: !!pg, sheet: document.querySelector('#sheetWrap').classList.contains('open'), bottom: Math.round(b.bottom), vh: innerHeight, scroll: pg.scrollHeight <= pg.clientHeight }; })()")
        ok(fit['page'] and not fit['sheet'] and fit['bottom'] <= fit['vh'] and fit['scroll'], 'パズルの 画面は ページごと うつり、盤が スクロールなしで 入る', fit)
        await snap(page, 'puzzle')
        lose['/act'] = 1   # さいしょの 返事だけ なくす（とどいてはいる）→ 同じ rid で おくりなおし
        r = await page.evaluate(PZ_PLAY)
        await page.wait_for_timeout(1500); await close_popups(page)
        p1 = state('Uone')['puzzle']
        acts = [c for c in calls if c.endswith('/act')]
        ok(seed_ok and 'LOST /act' in calls and p1['games'] == p0['games'] + 1 and p1['best'] == max(p0['best'], r['score']) and r['local'] == p1,
           'たねは サーバーの セーブから・返事を なくしても 1回と 数える・画面の きろくは サーバーと 同じ', {'p0': p0, 'p1': p1, 'r': r, 'calls': calls[-6:]})
        ok((p1['n'] == p0['n'] + 1) == r['clear'] and r['text'].startswith('クリア！') == r['clear'], 'ほうびは クリアした ときだけ（サーバーが 数える）', {'p0': p0, 'p1': p1, 'r': r})
        await snap(page, 'puzzle_end')
        # ちがう たね（ほかの端末で あそんだ）→ きろく されない（なにも かわらない）
        await page.click('#pzPage [data-pz="again"]'); await page.wait_for_timeout(500)
        dbg('/__debug/puzzle', {'sub': 'Uone', 'games': p1['games'] + 5})
        r2 = await page.evaluate(PZ_PLAY)
        p2 = state('Uone')['puzzle']
        ok('きろく されなかった' in r2['text'] and p2['games'] == p1['games'] + 5 and p2['n'] == p1['n'], 'ほかの端末で あそんで たねが かわっていたら きろく しない（stale）', {'r2': r2['text'], 'p2': p2})
        await page.click('#pzPage [data-pz="close"]'); await page.wait_for_timeout(500)
        ok(await page.evaluate("!document.querySelector('#pzPage')"), '「おわる」で パズルの 画面が とじる')
        # サーバーに つながらないときは はじめない（LINEの子は まってもらう）
        await page.evaluate("() => { LineSync.state = 'failed'; LineSync.error = 'unavailable'; }")
        await page.click('#actPlay'); await page.wait_for_timeout(450)
        await page.click('[data-play="puzzle"]'); await page.wait_for_timeout(600)
        has_board = await page.evaluate("!!document.querySelector('#pzBoard')")
        ok(not has_board, 'つながらない ときは パズルを はじめない', has_board)
        all_errs += errs; await ctx.close()

        print('22b. パズルの おわりで サーバーに とどかない：この端末だけで 数えない → つなぎなおして「もういちど おくる」で 1回だけ（パズルの レビュー P4-1）')
        fail = {}
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'], fail=fail)
        await close_popups(page)
        p0, love0 = state('Uone')['puzzle'], state('Uone')['love']
        await page.click('#actPlay'); await page.wait_for_timeout(450)
        await page.click('[data-play="puzzle"]'); await page.wait_for_timeout(600)
        fail['/act'] = 2   # 2回とも とどかない（おくりなおしも）
        r = await page.evaluate(PZ_PLAY)
        ok('きろく できなかったよ' in r['text'] and r['resend'] and r['local'] == p0 and r['love'] == love0 and state('Uone')['puzzle'] == p0,
           'とどかないとき：「きろく できなかったよ」・この端末の きろくも なかよしも ふえない', {'r': r, 'p0': p0})
        await snap(page, 'puzzle_offline')
        await page.click('#pzPage [data-pz="resend"]'); await page.wait_for_timeout(800)
        n1 = await page.evaluate(PZ_NOW)
        ok(n1['modal'] and n1['local'] == p0 and n1['love'] == love0 and state('Uone')['puzzle'] == p0, 'つながっていない あいだの「もういちど おくる」：「つながっていません」が 出て、なにも 数えない', n1)
        await page.click('.levelup [data-close="retry"]'); await page.wait_for_timeout(3000)
        await close_popups(page)
        await page.click('#pzPage [data-pz="resend"]'); await page.wait_for_timeout(2500)
        await close_popups(page)
        n2, p1 = await page.evaluate(PZ_NOW), state('Uone')['puzzle']
        ok(n2['state'] == 'on' and p1['games'] == p0['games'] + 1 and n2['local'] == p1 and n2['text'].startswith('クリア！') == r['clear'] and not n2['resend'],
           'つなぎなおして「もういちど おくる」：サーバーが 1回 きろく・画面も 同じ', {'n2': n2, 'p1': p1})
        await page.click('#pzPage [data-pz="close"]'); await page.wait_for_timeout(400)
        all_errs += errs; await ctx.close()

        print('22c. とどいたのに 返事が 2回とも なくなった：つなぎなおして「もういちど おくる」→ 同じ番号なので 前の答え（2回 数えない）')
        lose = {}
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'], lose=lose)
        await close_popups(page)
        p0 = state('Uone')['puzzle']
        await page.click('#actPlay'); await page.wait_for_timeout(450)
        await page.click('[data-play="puzzle"]'); await page.wait_for_timeout(600)
        lose['/act'] = 2
        r = await page.evaluate(PZ_PLAY)
        p1 = state('Uone')['puzzle']
        ok('きろく できなかったよ' in r['text'] and r['resend'] and p1['games'] == p0['games'] + 1 and r['local'] == p0, 'サーバーには とどいた（1回）が、画面は まだ「きろく できなかったよ」', {'r': r, 'p0': p0, 'p1': p1})
        await page.click('#pzPage [data-pz="resend"]'); await page.wait_for_timeout(800)
        await page.click('.levelup [data-close="retry"]'); await page.wait_for_timeout(3000)
        await close_popups(page)
        await page.click('#pzPage [data-pz="resend"]'); await page.wait_for_timeout(2500)
        await close_popups(page)
        n2, p2 = await page.evaluate(PZ_NOW), state('Uone')['puzzle']
        ok(p2 == p1 and n2['local'] == p1 and (n2['text'].startswith('クリア！') if r['clear'] else 'けしたよ' in n2['text']) and not n2['resend'],
           '同じ番号の おくりなおし：サーバーは 数えなおさず、画面に ほんとうの 結果が 出る', {'n2': n2, 'p1': p1, 'p2': p2})
        await page.click('#pzPage [data-pz="close"]'); await page.wait_for_timeout(400)
        all_errs += errs; await ctx.close()

        print('22d. あそんでいる あいだに つながりが 切れた：おわっても この端末だけで 数えない')
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'])
        await close_popups(page)
        p0, love0 = state('Uone')['puzzle'], state('Uone')['love']
        await page.click('#actPlay'); await page.wait_for_timeout(450)
        await page.click('[data-play="puzzle"]'); await page.wait_for_timeout(600)
        await page.evaluate("LineSync.fail({ code:'unavailable' })")
        r = await page.evaluate(PZ_PLAY)
        ok('きろく できなかったよ' in r['text'] and r['resend'] and r['local'] == p0 and r['love'] == love0 and state('Uone')['puzzle'] == p0,
           'つながりが 切れた あとの おわり：「きろく できなかったよ」・なにも ふえない', {'r': r, 'p0': p0})
        await page.click('#pzQuit'); await page.wait_for_timeout(400)
        ok(await page.evaluate("!document.querySelector('#pzPage')"), 'おわったあとの × は すぐ とじる')
        all_errs += errs; await ctx.close()

        print('23. うちのこラン（2026-11-22 P6）：はしりだしで runStart → ゴールで run（番号 rid）。サーバーが 走りだしの 時刻を 見て ほうび。返事を なくしても 2回 数えない')
        RUN_OPEN = """async (c) => { document.querySelectorAll('.levelup').forEach(e => e.remove()); Modal.q = []; Modal.busy = false;
            RunUI.open(); for (let i = 0; i < 600 && !document.querySelector('#runPage .run-sel'); i++) await new Promise(r => setTimeout(r, 100));
            RunUI.start(c); for (let i = 0; i < 600 && !(RunUI.ctl && RunUI.ctl.frames > 0); i++) await new Promise(r => setTimeout(r, 100));
            return { ctl: !!(RunUI.ctl && RunUI.ctl.frames > 0), src: typeof RUN_SRC !== 'undefined' && RUN_SRC }; }"""
        RUN_GO = """async () => { document.querySelector('#runPage [data-m="go"]').click(); const sim = RunUI.ctl.sim;
            for (let i = 0; i < 200 && sim.status === 'countdown'; i++) sim.step(1 / 60);
            await new Promise(r => setTimeout(r, 1200)); return sim.status; }"""
        RUN_GOAL = """async () => { const sim = RunUI.ctl.sim; sim.player.s = sim.layout.length - 1.5; sim.waitingTurn = null;
            for (let i = 0; i < 900 && sim.status === 'running'; i++) sim.step(1 / 60);
            for (let i = 0; i < 200 && !document.querySelector('#runPage .run-rec .run-rec-h'); i++) await new Promise(r => setTimeout(r, 100));
            await new Promise(r => setTimeout(r, 500));
            return { status: sim.status, rec: ((document.querySelector('#runPage .run-rec') || {}).textContent || '').replace(/\\s+/g, ' ').trim(),
                     resend: !!document.querySelector('#runPage [data-line-run="resend"]'), local: JSON.parse(JSON.stringify(S.run)), love: S.stats.love, state: LineSync.state }; }"""
        RUN_NOW = """({ rec: ((document.querySelector('#runPage .run-rec') || {}).textContent || '').replace(/\\s+/g, ' ').trim(), resend: !!document.querySelector('#runPage [data-line-run="resend"]'),
            local: JSON.parse(JSON.stringify(S.run)), love: S.stats.love, state: LineSync.state, modal: !!document.querySelector('.levelup [data-close="retry"]') })"""
        park_min = 29620
        lose = {}
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'], lose=lose)
        await close_popups(page)
        u0 = state('Uone')
        o = await page.evaluate(RUN_OPEN, 'park')
        ok(o['ctl'] and o['src'] and o['src'].startswith('/run-'), 'LINE版で ランが ひらく（ゲームの ファイルは いちばん上の /run-…js・CSP に とめられない）', o)
        await snap(page, 'run_ready')
        n_act = len([c for c in calls if c.endswith('/act')])
        st = await page.evaluate(RUN_GO)
        u1 = state('Uone')
        ok(st == 'running' and u1['run_start'] and u1['run_start']['c'] == 'park' and len([c for c in calls if c.endswith('/act')]) == n_act + 1 and u1['run'] == u0['run'],
           '「はしる」で runStart：サーバーが 走りだしの 時刻を のこす（数字は かわらない）', {'start': u1['run_start'], 'run': u1['run']})
        dbg('/__debug/run', {'sub': 'Uone', 'ms': park_min + 5000})   # 走りだしから はやすぎない 時間が たった ことに
        lose['/act'] = 1   # ゴールの 返事だけ なくす（とどいてはいる）→ 同じ rid で おくりなおし
        g = await page.evaluate(RUN_GOAL)
        await close_popups(page)
        u2 = state('Uone')
        ok(g['status'] == 'finished' and 'LOST /act' in calls and u2['run']['games'] == u0['run']['games'] + 1 and u2['run']['n'] == u0['run']['n'] + 1
           and u2['run']['best'].get('park') == park_min and not u2['run_start'] and abs(u2['love'] - u0['love'] - 2) < 1e-6,
           'ゴール：サーバーが ほうび（1回）・ベストは いちばん はやい タイムに 切る・走りだしは つかいおわる・返事を なくしても 2回 数えない', {'u0': u0['run'], 'u2': u2['run'], 'calls': calls[-5:]})
        g2 = await page.evaluate(RUN_NOW)
        ok('ごきげん+5' in g2['rec'] and 'はじめての きろく' in g2['rec'] and g2['local'] == u2['run'] and not g2['resend'], 'ゴールの カード：ほうびと きろく・画面の きろくは サーバーと 同じ', g2)
        await snap(page, 'run_goal')
        # はやすぎる（走りだしから いちばん はやい タイムより 前）：きろく するが ほうびなし
        await page.click('#runPage [data-m="again"]'); await page.wait_for_timeout(1500)
        g = await page.evaluate(RUN_GOAL)
        await close_popups(page)
        u3 = state('Uone')
        ok('この回は ほうび なし' in g['rec'] and u3['run']['games'] == u2['run']['games'] + 1 and u3['run']['n'] == u2['run']['n'] and g['local'] == u3['run'] and abs(u3['love'] - u2['love']) < 1e-6,
           '「もういちど」で すぐ ゴール（はやすぎる）：きろく するが ほうびなし・「この回は ほうび なし」', {'rec': g['rec'], 'u3': u3['run']})
        await snap(page, 'run_fast')
        await page.evaluate('() => RunUI.close()'); await page.wait_for_timeout(300)
        all_errs += errs; await ctx.close()

        print('23b. 走りだしが とどかない・ゴールで つながっていない：この端末だけで 数えない → つなぎなおして「もういちど おくる」（走りだしが ないので ほうびなし）。あそびかたから もどっても')
        fail = {}
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'], fail=fail)
        await close_popups(page)
        u0 = state('Uone')
        await page.evaluate(RUN_OPEN, 'beach')
        fail['/act'] = 2   # 走りだし（おくりなおしも）が とどかない → つながっていない
        await page.evaluate(RUN_GO)
        await page.wait_for_timeout(1500)
        g = await page.evaluate(RUN_GOAL)
        ok(g['state'] == 'failed' and 'きろく できなかったよ' in g['rec'] and g['resend'] and g['local'] == u0['run'] and abs(g['love'] - u0['love']) < 1e-6 and state('Uone')['run'] == u0['run'],
           'つながっていない ゴール：「きろく できなかったよ」・この端末の きろくも なかよしも ふえない', g)
        await snap(page, 'run_offline')
        await page.click('#runPage [data-line-run="resend"]'); await page.wait_for_timeout(800)
        n1 = await page.evaluate(RUN_NOW)
        ok(n1['modal'] and n1['local'] == u0['run'] and state('Uone')['run'] == u0['run'], 'つながっていない あいだの「もういちど おくる」：「つながっていません」が 出て、なにも 数えない', n1)
        await page.click('.levelup [data-close="retry"]'); await page.wait_for_timeout(3000)
        await close_popups(page)
        await page.click('#runPage [data-line-run="resend"]'); await page.wait_for_timeout(2500)
        await close_popups(page)
        n2, u1 = await page.evaluate(RUN_NOW), state('Uone')
        ok(n2['state'] == 'on' and u1['run']['games'] == u0['run']['games'] + 1 and u1['run']['n'] == u0['run']['n'] and n2['local'] == u1['run']
           and 'この回は ほうび なし' in n2['rec'] and not n2['resend'] and u1['run']['best'].get('beach'),
           'つなぎなおして「もういちど おくる」：サーバーが 1回 きろく（走りだしが とどいていないので ほうびなし）・画面も 同じ', {'n2': n2, 'u1': u1['run']})
        await snap(page, 'run_resent')
        await page.click('#runPage [data-run="help"]'); await page.wait_for_timeout(400)
        await page.click('#runPage [data-m="ok"]'); await page.wait_for_timeout(400)
        n3 = await page.evaluate(RUN_NOW)
        ok('この回は ほうび なし' in n3['rec'] and not n3['resend'], 'あそびかたから もどっても、おくりなおした きろくの まま', n3)
        await page.evaluate('() => RunUI.close()'); await page.wait_for_timeout(300)
        all_errs += errs; await ctx.close()

        print('23c. LINEの 外（ゲスト）：うちのこランは 端末の ルールで（サーバーには おくらない）')
        ctx, page, errs, calls = await open_page('Ugst23', local=sample('ゲスト'), external=True)
        await close_popups(page)
        await page.evaluate(RUN_OPEN, 'park')
        await page.evaluate(RUN_GO)
        g = await page.evaluate(RUN_GOAL)
        ok('ごきげん+5' in g['rec'] and g['local']['n'] == 1 and not any(c.endswith('/act') for c in calls), 'ゲストは この端末で ほうび（サーバーには おくらない）', {'g': g, 'calls': calls})
        await page.evaluate('() => RunUI.close()'); await page.wait_for_timeout(300)
        all_errs += errs; await ctx.close()

        print('20. おしらせ（ポリシー・規約の 大事な変更など。まだ見ていない人に 1回だけ。5-6）')
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'])
        await close_popups(page)
        g = await page.evaluate('''() => { const l = LineNotice.later; window.__later = 0; LineNotice.later = () => { window.__later++; };
            Game.start('ただいま！'); LineNotice.later = l; return { later: window.__later, list: LineNotice.list.length,
            seen: localStorage.getItem('uchinoko-biyori:line-notice') }; }''')
        ok(g['later'] == 1 and g['list'] == len(NOTICE_IDS) and json.loads(g['seen'] or '[]') == NOTICE_IDS, 'おへやが出ると おしらせを 見にいく（もう見た おしらせは 出ない）', g)
        await close_popups(page)
        await page.evaluate('''() => { window.__opened = null; LineDocs.open = n => { window.__opened = n; };
            LineNotice.list = [{ id:'t-old', title:'おわった おしらせ', until:'2000-01-01' }, { id:'t-future', title:'まだの おしらせ', from:'2999-01-01' },
              { id:'t-1', title:'プライバシーポリシーを かえます', when:'12月1日から', text:'ためしの おしらせです。くわしくは プライバシーポリシーを 見てね。', link:'privacy' },
              { id:'t-2', title:'つぎの おしらせ' }];
            LineNotice.shown = false; LineNotice.check(); }''')
        await page.wait_for_timeout(700)
        g = await page.evaluate('''() => { const c = document.querySelector('.levelup .card');
            return { text: c ? c.textContent.replace(/\\s+/g, ' ') : '', more: !!(c && c.querySelector('[data-close="more"]')), n: document.querySelectorAll('.levelup .card').length }; }''')
        ok('ためしの おしらせです' in g['text'] and '12月1日から' in g['text'] and 'おわった' not in g['text'] and 'まだの' not in g['text'] and g['more'] and g['n'] == 1,
           '期間の中の いちばん上の おしらせが 1つ出る（おわった・まだの ものは 出ない）', g)
        await snap(page, 'notice')
        await page.click('.levelup [data-close="more"]'); await page.wait_for_timeout(700)
        g = await page.evaluate('''() => { LineNotice.check(); return { opened: window.__opened, seen: JSON.parse(localStorage.getItem('uchinoko-biyori:line-notice') || '[]'),
            open: !!document.querySelector('.levelup .card') }; }''')
        ok(g['opened'] == 'privacy' and g['seen'] == ['t-1'] + NOTICE_IDS and not g['open'], '「くわしく」で ポリシーを ひらき、見たことになる（この回は もう出さない）', g)
        await page.reload(); await page.wait_for_timeout(2600)
        await close_popups(page)
        await page.evaluate('''() => { LineNotice.list = [{ id:'t-1', title:'プライバシーポリシーを かえます' }, { id:'t-2', title:'つぎの おしらせ' }];
            LineNotice.shown = false; LineNotice.check(); }''')
        await page.wait_for_timeout(700)
        g = await page.evaluate('''() => { const c = document.querySelector('.levelup .card'); return { text: c ? c.textContent : '', more: !!(c && c.querySelector('[data-close="more"]')) }; }''')
        ok('つぎの おしらせ' in g['text'] and 'プライバシーポリシーを かえます' not in g['text'] and not g['more'], 'つぎに ひらくと、見た おしらせは出ず つぎの おしらせ（link なしは「くわしく」なし）', g)
        await page.click('.levelup .btn.primary'); await page.wait_for_timeout(600)
        seen = await page.evaluate("JSON.parse(localStorage.getItem('uchinoko-biyori:line-notice') || '[]')")
        ok(seen == ['t-2', 't-1'] + NOTICE_IDS, '「わかった」でも 見たことになる', seen)
        await page.evaluate("() => { LineNotice.list = [{ id:'t-3', title:'はじめての画面の あとの おしらせ' }]; LineNotice.shown = false; Onboard.openNew(true); LineNotice.check(); }")
        await page.wait_for_timeout(700)
        during = await page.evaluate("() => !!document.querySelector('.levelup .card')")
        await page.evaluate("() => { Onboard.close(); LineNotice.check(); }")
        await page.wait_for_timeout(700)
        after_ob = await page.evaluate("() => { const c = document.querySelector('.levelup .card'); return c ? c.textContent : ''; }")
        ok(not during and 'はじめての画面の あとの おしらせ' in after_ob, 'はじめての画面の 上には 出さず、とじてから 出す', {'during': during, 'after': after_ob[:80]})
        all_errs += errs; await ctx.close()
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'], notice_seen=False)
        await page.wait_for_timeout(1800)
        g = await page.evaluate('''() => ({ list: LineNotice.list.length, card: !!document.querySelector('.levelup .card'),
            seen: localStorage.getItem('uchinoko-biyori:line-notice') })''')
        ok(g['list'] == len(NOTICE_IDS) and not g['card'] and g['seen'] is None, 'いまは 出す おしらせが ない（まだ見ていない人にも 出ない。F3-3）', g)
        all_errs += errs; await ctx.close()

        print('21. よるの おしらせ（LINE の メッセージ：プロフィールの スイッチ・1回だけの さそい・友だち追加）')
        notif = lambda: next((r['notify'] for r in dbg('/__debug/notify')['rows'] if r['sub'] == 'Uone'), 'none')
        dbg('/__debug/notify', {'sub': 'Uone', 'on': None})
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'])
        await close_popups(page)
        await page.click('#menuBtn'); await page.wait_for_timeout(500)
        # ボタンの ならびの すぐ 上。3D の おへやが 入って いる ページ（build.sh の ROOM3D_LINE=1 の /・dev の /dev/）では、あいだに「3D の おへや」の スイッチ #m3d が
        # 1つ 入る（オーナーから 2026-12-04：3D の スイッチは「よるの おしらせ」の 近くに。#m3d は WebGL 2 の 下見の あとに 出る＝まだ 出て いない ことも ある）
        row_js = '''() => { const r = document.querySelector('#sheet #mNotify'); if (!r) return null; const sw = r.querySelector('.nsw'), n = r.nextElementSibling, m = n && n.id === 'm3d' ? n.nextElementSibling : n;
            return { checked: sw.getAttribute('aria-checked'), small: r.querySelector('small').textContent, note: !r.querySelector('.nnote').hidden,
              before: n && n.id, above: m && m.id, r3d: typeof Room3D !== 'undefined', friend: window.__friend || 0, toast: document.querySelector('#toast').textContent }; }'''
        g = await page.evaluate(row_js)
        ok(g and g['checked'] == 'false' and g['small'] == 'おねがいが のこっている 日の 21時に' and not g['note'] and g['above'] == 'menuBtns'
           and (g['before'] == 'menuBtns' or (g['before'] == 'm3d' and g['r3d'])),
           'プロフィールに スイッチ（はじめは オフ、ボタンの上＝3D の おへやが 入って いる ページでは「3D の おへや」の スイッチの すぐ 上）', g)
        await page.click('#sheet #mNotify .nsw'); await page.wait_for_timeout(900)
        g = await page.evaluate(row_js)
        ok(g['checked'] == 'true' and g['note'] and g['friend'] == 1 and 'オンに したよ' in g['toast'] and notif() is True,
           'オンに すると サーバーに のこり、公式アカウントの 友だち追加を うながす（requestFriendship）', {**g, 'server': notif()})
        await snap(page, 'notify_switch')
        await page.click('#sheet #mNotify .nfriend'); await page.wait_for_timeout(400)
        ok((await page.evaluate('window.__friend')) == 2, '「友だちに する」で もう一度 うながせる')
        await page.wait_for_timeout(1100)
        await page.click('#sheet #mNotify .nsw'); await page.wait_for_timeout(900)
        g = await page.evaluate(row_js)
        ok(g['checked'] == 'false' and not g['note'] and notif() is False and 'オフに したよ' in g['toast'], 'もう一度 押すと オフ', {**g, 'server': notif()})
        await page.click('#sheet [data-close]'); await page.wait_for_timeout(400)
        all_errs += errs; await ctx.close()
        for choice, want in (('yes', True), ('no', False)):
            dbg('/__debug/notify', {'sub': 'Uone', 'on': None})
            ctx, page, errs, calls = await open_page('Uone', owner=one['id'])
            await close_popups(page)
            await page.evaluate("() => allDoneModal({})"); await page.wait_for_timeout(1800)
            first = await page.evaluate("() => (document.querySelector('.levelup .card') || {}).textContent || ''")
            await page.click('.levelup .btn.primary'); await page.wait_for_timeout(700)
            ask = await page.evaluate("() => { const c = document.querySelector('.levelup .notifyask'); return c ? c.textContent.replace(/\\s+/g, ' ') : ''; }")
            ok('ぜんぶかなえた' in first and 'LINEで うけとる？' in ask and '21時に LINEで おしらせします' in ask, f'{choice}：ぜんぶ かなえた ポップアップの あとに 1回だけ さそう', {'first': first[:40], 'ask': ask})
            if choice == 'yes':
                await snap(page, 'notify_invite')
            await page.click(f'.levelup [data-close="{choice}"]'); await page.wait_for_timeout(1000)
            friend = await page.evaluate('window.__friend || 0')
            ok(notif() is want and friend == (1 if want else 0), f'{choice}：サーバーは {want}（うけとる なら 友だち追加を うながす）', {'server': notif(), 'friend': friend})
            await page.evaluate("() => allDoneModal({})"); await page.wait_for_timeout(1800)
            await page.click('.levelup .btn.primary'); await page.wait_for_timeout(700)
            again = await page.evaluate("() => !!document.querySelector('.levelup .notifyask')")
            ok(not again, f'{choice}：もう さそわない', again)
            all_errs += errs; await ctx.close()
        # LINEの外・サーバーが おくれない（トークンが ない）ときは スイッチを 出さない
        ctx, page, errs, calls = await open_page('Ugst21', local=sample('ゲスト'), external=True)
        await close_popups(page)
        await page.click('#menuBtn'); await page.wait_for_timeout(500)
        ok(await page.evaluate(row_js) is None, 'LINEの外では スイッチなし')
        all_errs += errs; await ctx.close()
        dbg('/__debug/notify', {'token': ''})
        ctx, page, errs, calls = await open_page('Uone', owner=one['id'])
        await close_popups(page)
        await page.click('#menuBtn'); await page.wait_for_timeout(500)
        ok(await page.evaluate(row_js) is None, 'サーバーに トークンが ないときも スイッチなし')
        all_errs += errs; await ctx.close()
        dbg('/__debug/notify', {'token': 'e2e-push'})

        print('24. プロフィールで 名前・みためを かえる（「これでOK」の あとの open で もどらない。2026-11-27 オーナー）')
        async def edit_pet(page, name, breed):
            await close_popups(page)
            await page.click('#menuBtn'); await page.wait_for_timeout(500)
            await page.click('#mEdit'); await page.wait_for_timeout(500)
            await page.click('[data-sp="dog"]'); await page.wait_for_timeout(200)
            await page.click(f'[data-g="{breed}"]'); await page.fill('#edName', name)
            await page.click('#edGo')

        async def tap_kid(page, no):
            """多頭飼い（2026-12-14）：おへやの その子を 指で タップして、その子の おせわに する（えらぶ 丸は 出さない＝オーナー）"""
            pt = await page.evaluate("""no => { Room.setZoom(0, 0); Mates.stopAll(); const m = Mates.list.find(x => x.no === no); if (!m) return null;
              m.el.style.transition = 'none'; m.apply(); const r = m.art.getBoundingClientRect();
              const hits = [];
              for (const [fx, fy] of [[.5, .5], [.5, .38], [.5, .62], [.36, .5], [.64, .5], [.5, .25], [.5, .75]]){
                const x = r.left + r.width * fx, y = r.top + r.height * fy, at = document.elementFromPoint(x, y);
                if (at && m.el.contains(at)) return { x, y };
                const o = at && (at.closest('[id]') || at); hits.push(o ? (o.id || o.tagName) + '.' + String(at.getAttribute('class') || '') : null); }
              return { miss: hits, sel: Kids.sel, at: [m.x, m.y], pet: [Pet.x, Pet.y], r: [r.left, r.top, r.width, r.height].map(Math.round) }; }""", no)
            ok(pt is not None and 'x' in pt, f'{no}ばんめの 子を タップできる', pt)
            if pt is not None and 'x' not in pt:
                await snap(page, f'kid_tap_miss_{no}')
            if pt and 'x' in pt:
                await page.touchscreen.tap(pt['x'], pt['y'])   # 指で（touchstart を とめて いるので click では ない。2026-12-15）
            await page.wait_for_timeout(900)
        look_js = "() => [S.pet.name, S.pet.breedId, document.getElementById('petName').textContent]"
        ctx, page, errs, calls = await open_page('Uedit')
        await page.click('#obManual'); await page.wait_for_timeout(300)
        await page.click('[data-g="shiba"]'); await page.fill('#edName', 'まえのこ')
        await page.click('#edGo'); await page.wait_for_timeout(2600)
        await close_popups(page)
        n0 = len(calls)
        await edit_pet(page, 'あとのこ', 'pomeranian')
        seen = []
        for _ in range(8):
            await page.wait_for_timeout(500); seen.append(await page.evaluate(look_js))
        s = state('Uedit')
        ok(all(v == ['あとのこ', 'pomeranian', 'あとのこ'] for v in seen), 'かえた 名前・みためが おへやで もどらない', seen)
        ok(s['name'] == 'あとのこ', 'サーバーにも とどく', s)
        mine = [c for c in calls[n0:] if c.startswith('POST ')]
        ok(mine[:2] == ['POST /save', 'POST /act'], '名前・みための /save が ひらいた ときの /act より 先', mine)
        edited = state('Uedit')
        all_errs += errs; await ctx.close()
        ctx, page, errs, calls = await open_page('Uedit', owner=edited['id'])
        await close_popups(page)
        v = await page.evaluate(look_js)
        ok(v == ['あとのこ', 'pomeranian', 'あとのこ'], 'ひらきなおしても かえた まま', v)
        # 耳・しっぽの えらび方（2026-12-04）：えらんだ 形が /save で サーバーに とどく・ひらきなおしても その まま・えらびなおすと もどる（名前と 種類は そのまま）
        shape_js = "() => [S.pet.look.ear, S.pet.look.tail, S.pet.name, S.pet.breedId]"
        async def pick_shape(page, ear, tail):
            await close_popups(page)
            await page.click('#menuBtn'); await page.wait_for_timeout(500)
            await page.click('#mEdit'); await page.wait_for_timeout(500)
            await page.click(f'#edEar [data-v="{ear}"]'); await page.click(f'#edTail [data-v="{tail}"]')
            await page.click('#edGo'); await page.wait_for_timeout(3000)
        v0, s0 = await page.evaluate(shape_js), state('Uedit')
        ok(v0 == ['small', 'plume', 'あとのこ', 'pomeranian'] and [s0['ear'], s0['tail']] == ['small', 'plume'], '耳・しっぽ：はじめは 種類の 見本の 形（サーバーも）', {'page': v0, 'server': [s0['ear'], s0['tail']]})
        n1 = len(calls)
        await pick_shape(page, 'pointy', 'curl')
        v1, s1 = await page.evaluate(shape_js), state('Uedit')
        ok(v1 == ['pointy', 'curl', 'あとのこ', 'pomeranian'] and [s1['ear'], s1['tail'], s1['name']] == ['pointy', 'curl', 'あとのこ'] and 'POST /save' in calls[n1:],
           '耳・しっぽ：えらんだ 形が /save で サーバーに とどく（名前・種類は そのまま）', {'page': v1, 'server': [s1['ear'], s1['tail'], s1['name']], 'calls': calls[n1:]})
        all_errs += errs; await ctx.close()
        ctx, page, errs, calls = await open_page('Uedit', owner=edited['id'])
        await close_popups(page)
        v2 = await page.evaluate(shape_js)
        ok(v2 == ['pointy', 'curl', 'あとのこ', 'pomeranian'], '耳・しっぽ：ひらきなおしても えらんだ 形の まま', v2)
        await pick_shape(page, 'small', 'plume')
        v3, s3 = await page.evaluate(shape_js), state('Uedit')
        ok(v3 == v0 and [s3['ear'], s3['tail']] == ['small', 'plume'], '耳・しっぽ：えらびなおすと 前の 形に もどる（サーバーも）', {'page': v3, 'server': [s3['ear'], s3['tail']]})
        # とちゅうで つながらなく なった：画面は かえた まま（だまって もどさない）→ つなぎなおすと おくる
        flaky = {'/save': 2}
        all_errs += errs; await ctx.close()
        ctx, page, errs, calls = await open_page('Uedit', owner=edited['id'], fail=flaky)
        await edit_pet(page, 'みっつめ', 'chihuahua')
        await page.wait_for_timeout(3500)
        v, i = await page.evaluate(look_js), await info(page)
        ok(v == ['みっつめ', 'chihuahua', 'みっつめ'] and i['server'] == 'failed' and state('Uedit')['name'] == 'あとのこ',
           'とどかない ときも 画面は かえた まま（サーバーは まだ 前の 名前）', {'look': v, 'info': i})
        await page.evaluate('() => LineSync.retry()'); await page.wait_for_timeout(3000)
        await close_popups(page)
        v, s = await page.evaluate(look_js), state('Uedit')
        ok(v == ['みっつめ', 'chihuahua', 'みっつめ'] and s['name'] == 'みっつめ', 'つなぎなおすと かえた 名前・みためを おくる', {'look': v, 'state': s})
        await snap(page, 'edit_kept')
        all_errs += errs; await ctx.close()
        # 24b. かえた すぐあと とどかないまま とじた（ひらきなおす）：つぎに ひらいた とき サーバーの 名前に もどさず おくる（診断 C2-1）
        flaky = {'/save': 2}   # LineSync.send は 900ms あとに 1回 おくりなおすので 2回 とどかなく する
        ctx, page, errs, calls = await open_page('Uedit', owner=state('Uedit')['id'], fail=flaky)
        await edit_pet(page, 'よっつめ', 'shiba')
        await page.wait_for_timeout(3000)
        mark = await page.evaluate("() => JSON.parse(localStorage.getItem('uchinoko-biyori:line-edit') || 'null')")
        ok(bool(mark) and state('Uedit')['name'] == 'みっつめ' and 'よっつめ' in (mark or {}).get('k', ''), 'とどかなかった へんこうの しるしが 端末に のこる', {'mark': mark, 'server': state('Uedit')['name']})
        n0 = len(calls)
        await page.reload(); await page.wait_for_timeout(3200)
        await close_popups(page)
        v, s = await page.evaluate(look_js), state('Uedit')
        mark = await page.evaluate("() => localStorage.getItem('uchinoko-biyori:line-edit')")
        mine = [c for c in calls[n0:] if c.startswith('POST ')]
        ok(v == ['よっつめ', 'shiba', 'よっつめ'] and s['name'] == 'よっつめ' and not mark and 'POST /save' in mine,
           'ひらきなおすと サーバーの 名前に もどさず おくる（しるしは 空に）', {'look': v, 'state': s, 'mark': mark, 'calls': mine})
        # しるしが あっても サーバーで もう かわっていた（ほかの 端末で かえた）ときは サーバーに そろえる
        await page.evaluate("() => localStorage.setItem('uchinoko-biyori:line-edit', JSON.stringify({ m:LineServer.member, c:Number(S.created), k:'{\"name\":\"べつ\"}' }))")
        await page.reload(); await page.wait_for_timeout(3200)
        await close_popups(page)
        v = await page.evaluate(look_js)
        ok(v == ['よっつめ', 'shiba', 'よっつめ'] and not await page.evaluate("() => localStorage.getItem('uchinoko-biyori:line-edit')"),
           'しるしが いまの 子と あわない ときは サーバーの まま（しるしは 空に）', v)
        all_errs += errs; await ctx.close()

        print('25. 多頭飼い（2026-12-14）：2ひきめを むかえる（/act kid は 名前・みためだけ）・えらんだ 子の おせわ（who）・名前を かえる（/save who）・写真の 控えは 端末だけ')
        PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=='
        big = sample('おおきい'); big['stats']['love'] = 1500
        bodies = []
        ctx, page, errs, calls = await open_page('Ukids', local=big)
        page.on('request', lambda r: bodies.append((r.url.replace(API, ''), r.post_data)) if r.url.startswith(API) and r.method == 'POST' else None)
        m = await find_modal(page, '.levelup [data-close="take"]')
        if m:
            await m.click(); await page.wait_for_timeout(2000)
        k = None
        for _ in range(10):
            k = await page.query_selector('.levelup [data-close="kid"]')
            if k: break
            btn = await page.query_selector('.levelup .btn.primary')
            if btn: await btn.click()
            await page.wait_for_timeout(500)
        ok(k is not None and (state('Ukids') or {}).get('name') == 'おおきい', 'Lv20 の 子が いると「いっしょに くらす 子を むかえられるよ」', state('Ukids'))
        if k:
            await snap(page, 'kid_open')
            await k.click(); await page.wait_for_timeout(600)
        await page.click('#obManual'); await page.wait_for_timeout(300)
        await page.click('[data-g="shiba"]'); await page.fill('#edName', 'にばん')
        await page.click('#edGo'); await page.wait_for_timeout(2600)
        await close_popups(page)
        s = state('Ukids')
        kids = s and s['kids'] or []
        sent = [json.loads(b) for (u, b) in bodies if u == '/act' and b and json.loads(b).get('type') == 'kid']
        ok(len(kids) == 1 and kids[0]['no'] == 2 and kids[0]['pet']['name'] == 'にばん' and kids[0]['pet']['photo'] is None and kids[0]['stats']['love'] == 0 and s['name'] == 'おおきい',
           'サーバーが 2ひきめを 作る（なかよし 0・写真なし・1ぴきめは そのまま）', kids)
        ok(len(sent) == 1 and set(sent[0]['pet'].keys()) <= {'name', 'species', 'breedId', 'look', 'colorName'}, 'むかえる ときに おくるのは 名前・みためだけ', sent)
        v = await page.evaluate("() => ({ sel: Kids.sel, name: document.getElementById('petName').textContent, mates: Mates.list.map(m => m.no), pick: !!document.querySelector('#kidPick, .kp') })")
        ok(v == {'sel': 2, 'name': 'にばん', 'mates': [1], 'pick': False}, 'むかえた 子の おせわから（1ぴきめも おへやに いる・えらぶ 丸は 出さない）', v)
        await snap(page, 'kid_room')
        # えらんだ 子の ごはん（who）＝サーバーは その子に 数える
        m0 = s['meals']
        await page.click('#actFeed'); await page.wait_for_timeout(7600)
        await close_popups(page)
        s = state('Ukids'); kids = s['kids']
        feeds = [json.loads(b) for (u, b) in bodies if u == '/act' and b and json.loads(b).get('type') == 'feed']
        ok(kids[0]['counts']['meals'] == 1 and s['meals'] == m0 and feeds and feeds[-1].get('who') == 2, 'えらんだ 子の ごはんは その子に 数える（who 2）', {'kid': kids[0]['counts'], 'root': s['meals'], 'body': feeds[-1:] })
        # ごはん皿（2026-12-15）：えらんだ 子の 皿を えらぶ（/act room cat bowl who 2）＝サーバーの セーブにも その子の ぶんだけ。おへやには 2まい
        await page.click('#actDress'); await page.wait_for_timeout(450)
        await page.click('[data-slot="room"]'); await page.wait_for_timeout(300)
        await page.click('[data-rc="bowl"]'); await page.wait_for_timeout(300)
        await page.click('[data-rb="sky"]'); await page.wait_for_timeout(1500)
        v = await page.evaluate("() => ({ on: [...document.querySelectorAll('[data-rb][aria-pressed=\"true\"]')].map(b => b.dataset.rb), bw: [...document.querySelectorAll('#world .bowl')].map(e => e.dataset.bw), save: S.room.bowls })")
        await page.click('#sheet [data-close]'); await page.wait_for_timeout(450)
        s = state('Ukids')
        rooms = [json.loads(b) for (u, b) in bodies if u == '/act' and b and json.loads(b).get('type') == 'room']
        ok(v == {'on': ['sky'], 'bw': ['mint', 'sky'], 'save': {'2': 'sky'}} and s['bowls'] == {'2': 'sky'} and rooms and rooms[-1].get('who') == 2 and rooms[-1].get('cat') == 'bowl',
           'えらんだ 子の ごはん皿を えらぶ（/act room bowl who 2・サーバーにも その子の ぶんだけ・おへやに 2まい）', {'page': v, 'server': s['bowls'], 'body': rooms[-1:]})
        # 写真の 控え（この 端末だけ）：サーバーの 返事で 入れかえても のこる・サーバーには おくらない
        await page.evaluate("p => { S.kids[0].pet.photo = p; Persist.saveLocal(); }", PNG)
        await tap_kid(page, 1)
        await page.click('#actFeed'); await page.wait_for_timeout(7600)
        await close_popups(page)
        v = await page.evaluate("() => ({ sel: Kids.sel, kidPhoto: !!S.kids[0].pet.photo, code: (() => { const c = lineEncodeCode(S); const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.split(':')[2]), ch => ch.charCodeAt(0)))); return [o.pet.photo, o.kids[0].pet.photo]; })() })")
        s = state('Ukids')
        ok(v['sel'] == 1 and v['kidPhoto'] and v['code'] == [None, None] and s['kids'][0]['pet']['photo'] is None and s['meals'] == m0 + 1,
           '1ぴきめの ごはん・2ひきめの 写真の 控えは 端末に のこり サーバーには おくらない', {'page': v, 'server': s['kids'][0]['pet']['photo'], 'meals': s['meals']})
        # 2ひきめの 名前・みためを かえる（/save who）
        await tap_kid(page, 2)
        await edit_pet(page, 'にばんめ', 'pomeranian'); await page.wait_for_timeout(2600)
        await close_popups(page)
        s = state('Ukids')
        saves = [json.loads(b) for (u, b) in bodies if u == '/save' and b]
        v = await page.evaluate("() => [S.pet.name, S.kids[0].pet.name, S.kids[0].pet.breedId, !!S.kids[0].pet.photo, document.getElementById('petName').textContent]")
        ok(s['kids'][0]['pet']['name'] == 'にばんめ' and s['kids'][0]['pet']['breedId'] == 'pomeranian' and s['name'] == 'おおきい' and saves and saves[-1].get('who') == 2 and 'photo' not in saves[-1]['pet'],
           '2ひきめの 名前・みためは /save who 2（1ぴきめは そのまま・写真は おくらない）', {'server': [s['name'], s['kids'][0]['pet']['name']], 'body': saves[-1:]})
        ok(v == ['おおきい', 'にばんめ', 'pomeranian', True, 'にばんめ'], '画面も かえた まま（写真の 控えも のこる）', v)
        all_errs += errs; await ctx.close()
        # ひらきなおす：サーバーの 2ひき（えらぶのは 1ぴきめから）
        ctx, page, errs, calls = await open_page('Ukids', owner=state('Ukids')['id'])
        await close_popups(page)
        v = await page.evaluate("() => ({ sel: Kids.sel, kids: (S.kids || []).map(k => k.pet.name), mates: Mates.list.map(m => m.no), pick: !!document.querySelector('#kidPick, .kp') })")
        ok(v == {'sel': 1, 'kids': ['にばんめ'], 'mates': [2], 'pick': False}, 'ひらきなおしても 2ひき（1ぴきめの おせわから）', v)
        all_errs += errs; await ctx.close()

        await browser.close()
    httpd.shutdown()
    print(f'page errors: {len(all_errs)}')
    for e in all_errs:
        print('  ' + e)
    return not fails and not all_errs


def main():
    if not os.path.exists(os.path.join(BIN, 'deno')):
        raise SystemExit('tools/server で npm install をしてください（Deno と PGlite）')
    if not os.path.exists(os.path.join(ROOT, 'src', 'out', 'line', 'index.html')):
        raise SystemExit('先に sh src/build.sh をしてください')
    with open(CFG, 'w') as fh:   # ためしでは game.js を手元のファイルから読む
        json.dump({'imports': {'uchinoko-game': './game.js'}}, fh)
    try:
        print('ルールの確認（rules_test.mjs）')
        r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'rules_test.mjs')], capture_output=True, text=True, timeout=120)
        rules_ok = r.returncode == 0
        print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr[-2000:])
        if not rules_ok:
            print(r.stdout[-4000:], r.stderr[-2000:])
        print('サーバーの確認（api_test.ts）')
        api_ok = run_api_test() and rules_ok
        print('LINE版の画面とサーバーの通し確認')
        db, db_port = start_db()
        srv_port = free_port()
        srv = subprocess.Popen(deno(os.path.join(TOOLS, 'e2e_server.ts'), FN, MIG, str(srv_port)), env=env(db_port),
                               stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
        try:
            for line in srv.stdout:
                if 'e2e server ready' in line:
                    break
            else:
                raise SystemExit('e2e のサーバーが起動しませんでした')
            threading.Thread(target=lambda: [print('  [server] ' + l.rstrip()) for l in srv.stdout if 'error' in l.lower()], daemon=True).start()
            e2e_ok = asyncio.run(browser_tests(srv_port))
        finally:
            srv.terminate(); db.terminate()
    finally:
        os.remove(CFG)
    print('\nall passed' if api_ok and e2e_ok else '\nFAILED')
    return 0 if api_ok and e2e_ok else 1


if __name__ == '__main__':
    sys.exit(main())
