#!/usr/bin/env python3
"""3D の うちのこ（と きせかえ）を いくつかの むきから ならべた 絵に する（作業の ときの 目の たしかめ。2026-12-04。docs/ROOM3D_DESIGN.md）。

  python3 tools/room3d/view.py NAME [えらぶ もの …] [--views front,q,side,back] [--size 300] [--per 6] [--d 7.2] [--ty .74] [--pose sit] [--expr happy] [--gest ear] [--combo]
    →  smoke-out/room3d-view/NAME.png（行が 多い ときは NAME-0.png, NAME-1.png …）

  えらぶ もの：きせかえの id（beanie_stripe）・形（beanie）・場所（head・face・neck）・none（きせかえ なし）。なにも 書かなければ きせかえ ぜんぶ
  1行 ＝ 1ぴき（きせかえ 1つ）。--combo は えらんだ もの ぜんぶを 1ぴきに（あたま・かお・くび 1つずつ）
  --views：front・q（ななめ前）・side（うちのこの 左から）・sideL・bq（ななめ うしろ）・back・top・low　 --d：カメラの 遠さ（小さいほど 大きく）　 --ty：見る 高さ
  --pose：sit・stand・down・sleep・beg・bow …（src/room3d/director.js）

  うごきを 時間の じゅんに ならべる（よこ＝時間・たて＝むき）：--span か --times を つける
  python3 tools/room3d/view.py NAME [きせかえの id …] --trick roll --span 0:1.6:9        げい（sit・paw・down・spin・bigjump・high・roll・bow・dance・bang）
  python3 tools/room3d/view.py NAME --gest scratch --span 0:1.8:7                      しぐさ（ear・look・yawn・shake・scratch・tailup・pant・lick・stretch・sniff・lookup）
  python3 tools/room3d/view.py NAME --pose sit --to side --back 2 --times 0,.3,.6,1,2,2.3,2.8   体勢の うつりかわり（--to：0秒で なる 体勢・--back：もどる 秒）
    --span はじめ:おわり:こま数　 --times 秒,秒,…　 --end げい・しぐさが おわる 秒（書かなければ アプリと 同じ 長さ）

うちのこは 見本の 子（クリームの ポメラニアン）。3D の 絵は src/room3d/ の いまの ファイル（まとめなおす＝src/room3d_bundle.js は さわらない）。
3D は SwiftShader で 描く（重い。smoke.py の 3D の ためしと 同時に 走らせない）。"""
import asyncio, base64, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import smoke
from playwright.async_api import async_playwright

OUT = os.path.join(smoke.ROOT, 'smoke-out', 'room3d-view')
FLAGS = ('views', 'size', 'per', 'd', 'ty', 'pose', 'expr', 'gest', 'trick', 'to', 'back', 'end', 'times', 'span')


async def main():
    a = sys.argv[1:]
    opt = {'views': 'front,q,side,back', 'size': '300', 'per': '6'}
    if '--span' in a or '--times' in a: opt.update(views='q,side', size='220')
    combo, rest, i = False, [], 0
    while i < len(a):
        if a[i] == '--combo': combo = True
        elif a[i].startswith('--') and a[i][2:] in FLAGS and i + 1 < len(a): opt[a[i][2:]] = a[i + 1]; i += 1
        elif a[i].startswith('--'): sys.exit(f'しらない 指定：{a[i]}')
        else: rest.append(a[i])
        i += 1
    if not rest: sys.exit(__doc__)
    name, picks = rest[0], rest[1:]
    os.makedirs(OUT, exist_ok=True)
    r = subprocess.run(['node', os.path.join(HERE, 'build_room3d.mjs'), '--dev', os.path.join(OUT, 'room3d_dev.js')])
    if r.returncode: sys.exit(r.returncode)
    httpd, port = smoke.serve(smoke.ROOT)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=smoke.CHROMIUM_ARGS)
        pg = await b.new_page(viewport={'width': 1200, 'height': 800}, device_scale_factor=1)
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        await pg.goto(f'http://127.0.0.1:{port}/tools/room3d/view.html')
        wears = await pg.evaluate('wearIds()')
        if 'span' in opt or 'times' in opt:
            # うごきを 時間の じゅんに（よこ＝時間・たて＝むき）
            if 'span' in opt:
                t0, t1, k = opt['span'].split(':'); k = max(2, int(k)); times = [float(t0) + (float(t1) - float(t0)) * j / (k - 1) for j in range(k)]
            else: times = [float(x) for x in opt['times'].split(',')]
            o = {'times': times, 'views': opt['views'].split(','), 'size': int(opt['size']), 'wear': [x for x in picks if x != 'none']}
            for key in ('pose', 'expr', 'gest', 'trick', 'to'):
                if key in opt: o[key] = opt[key]
            for key in ('d', 'ty', 'back', 'end'):
                if key in opt: o[key] = float(opt[key])
            await pg.evaluate('o => strip(o)', o)
            url = await pg.evaluate("document.getElementById('sheet').toDataURL('image/png')")
            path = os.path.join(OUT, f'{name}.png')
            with open(path, 'wb') as f: f.write(base64.b64decode(url.split(',')[1]))
            print(path, [round(x, 2) for x in times])
            await b.close(); httpd.shutdown()
            if errs: print('ページの エラー：', errs[:8]); sys.exit(1)
            return
        ids = [w['id'] for w in wears if not picks or w['id'] in picks or w['kind'] in picks or w['slot'] in picks]   # なにも 書かなければ ぜんぶ・none だけなら きせかえ なしの 1ぴき
        if 'none' in picks: ids.insert(0, '')
        rows = [ids] if combo else [[x] for x in ids]
        per, n = max(1, int(opt['per'])), 0
        for k in range(0, len(rows), per):
            part = rows[k:k + per]
            o = {'rows': part, 'views': opt['views'].split(','), 'size': int(opt['size'])}
            for key in ('pose', 'expr', 'gest'):
                if key in opt: o[key] = opt[key]
            for key in ('d', 'ty'):
                if key in opt: o[key] = float(opt[key])
            await pg.evaluate('o => render(o)', o)
            url = await pg.evaluate("document.getElementById('sheet').toDataURL('image/png')")
            path = os.path.join(OUT, f'{name}-{n}.png' if len(rows) > per else f'{name}.png')
            with open(path, 'wb') as f: f.write(base64.b64decode(url.split(',')[1]))
            print(path, ['+'.join(x) or 'なし' for x in part])
            n += 1
        await b.close()
    httpd.shutdown()
    if errs:
        print('ページの エラー：', errs[:8])
        sys.exit(1)


asyncio.run(main())
