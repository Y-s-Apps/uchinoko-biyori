#!/usr/bin/env python3
"""ぼうけん：W6 の 氷の しかけを 同梱の 入力（tools/pome/routes.json）で 走らせて、しかけの ところの スクリーンショットを とる（2026-12-01）。
  python3 tools/pome/w6_shots.py [--out DIR]   既定は smoke-out/pome-w6/
ゲームの 時計は キットの ためしと 同じ しかけ（loop・walk を ためしが すすめる）。844x390（スマホ よこむき）。"""
import argparse, asyncio, json, mimetypes, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
GAME = os.path.join(ROOT, 'games', 'pome')
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from pome_check import STATE_LINE  # noqa: E402

CLOCK = r'''(() => { const raf = requestAnimationFrame.bind(window), caf = cancelAnimationFrame.bind(window); let cb = null, id = 0, clock = 1000;
  window.requestAnimationFrame = f => { if (f.name !== 'loop' && f.name !== 'walk') return raf(f); cb = f; return --id; };
  window.cancelAnimationFrame = n => { if (n === id) cb = null; else if (n > 0) caf(n); };
  window.elapse = t => { for (let i = 0; i < t; i += 6){ const f = cb; cb = null; clock += 50.00000003; if (f) f(clock); } }; })()'''
# コースごとに とる 場所（ポメの x が この 値を こえた ところ）
# 2026-12-01（診断 W-1〜W-3）：しかけが 1 → 2 → 2 → 3 に ふえたので、しかけ ごとに 4まい（手前・氷の 端・荷台の 上・向こう岸）
SPOTS = {'6-1': [700, 840, 930, 1050],
         '6-2': [1300, 1400, 1480, 1600, 2323, 2400, 2480, 2620],
         '6-3': [1400, 1560, 1660, 1790, 2250, 2320, 2450, 2630],
         '6-4': [560, 660, 740, 850, 1540, 1620, 1700, 1820, 2560, 2650, 2750, 2860]}


async def main(out):
    from playwright.async_api import async_playwright
    os.makedirs(out, exist_ok=True)
    routes = json.load(open(os.path.join(ROOT, 'tools', 'pome', 'routes.json'), encoding='utf-8'))
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 844, 'height': 390}, device_scale_factor=2, is_mobile=True, has_touch=True)
        await ctx.add_init_script(CLOCK)

        async def serve(route):
            name = route.request.url.split('pome.test/', 1)[1].split('?')[0] or 'index.html'
            f = os.path.join(GAME, name)
            if not os.path.isfile(f):
                return await route.abort()
            body = open(f, 'rb').read() + (STATE_LINE if name == 'game.js' else b'')
            await route.fulfill(body=body, content_type=mimetypes.guess_type(f)[0] or 'application/octet-stream')
        await ctx.route('https://pome.test/**', serve)
        page = await ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        await page.goto('https://pome.test/')
        for cid, xs in SPOTS.items():
            await page.evaluate("id => localStorage.setItem('pome.courses', JSON.stringify([id]))", cid)
            await page.reload()
            await page.wait_for_function("typeof state === 'function'")
            await page.click('#choose')
            await page.get_by_role('button', name='ワールド 5〜8 へ').click()
            await page.click('[data-world="6"]')
            await page.click('[data-course="%s"]' % cid)
            await page.evaluate('elapse(6)')
            # 入力を じかに（ためしの ための ショートカット：ボタンの 指の かわりに input を 書く）は できないので、ボタンを タッチで
            cdp = await ctx.new_cdp_session(page)
            held = {}

            async def touch(pid, sel):
                if sel:
                    box = await page.locator(sel).bounding_box()
                    held[pid] = {'x': box['x'] + box['width'] / 2, 'y': box['y'] + box['height'] / 2, 'id': pid}
                    await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': list(held.values())})
                else:
                    f = held.pop(pid)
                    await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': [f]})
            r, last, k = routes[cid], (0, 0), 0
            for d, j in r['actions']:
                if d != last[0]:
                    if last[0]:
                        await touch(1, None)
                    if d:
                        await touch(1, '#right' if d > 0 else '#left')
                if j != last[1]:
                    await touch(2, '#jump' if j else None)
                last = (d, j)
                await page.evaluate('n => elapse(n)', r['frames'])
                s = await page.evaluate('state()')
                while k < len(xs) and s['x'] >= xs[k]:
                    path = os.path.join(out, '%s_%d_x%d.png' % (cid, k + 1, xs[k]))
                    await page.screenshot(path=path)
                    print(path, round(s['x']), s['foot'], 'skid' if s['skidding'] else '', s['mode'])
                    k += 1
            for pid in list(held):
                await touch(pid, None)
            s = await page.evaluate('state()')
            print(cid, 'おわり', s['mode'], 'もどる', s['returns'])
        await b.close()
        print('page errors:', errors)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=os.path.join(ROOT, 'smoke-out', 'pome-w6'))
    asyncio.run(main(ap.parse_args().out))
