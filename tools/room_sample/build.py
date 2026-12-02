#!/usr/bin/env python3
"""おへやを ななめ見下ろし（箱庭ふう）に する 案の 見本 6 を 1まいの HTML に する（2026-12-02）。

  python3 tools/room_sample/build.py      # → smoke-out/room-sample/index.html（アーティファクトに そのまま 出せる）

うちのこの 絵と CSS は src/ の いまの コード（js_data*.js・js_pet.js・js_wear.js と head.html の うちのこの CSS。#petArt は .art に）。
かべ・ゆか・家具の 色は いまの もようがえの データ（DECOR）。ななめの おへやの 絵と うごかし方 main.js・template.html は 下書き。
"""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
src = lambda n: open(os.path.join(ROOT, 'src', n), encoding='utf-8').read()
own = lambda n: open(os.path.join(HERE, n), encoding='utf-8').read()

def pet_css():
    h = src('head.html')
    css = h[h.index('.pet .pet-svg{'):h.index('.bubble{')]
    return css.replace('#petArt', '.art')

esc = lambda s: s.replace('</script', '<\\/script')
pet_js = '\n'.join(src(f) for f in ['js_data.js', 'js_data2.js', 'js_data3.js', 'js_pet.js', 'js_wear.js'])
t = own('template.html')
t = t.replace('/*PET_CSS*/', pet_css()).replace('/*PET_JS*/', esc(pet_js)).replace('/*MAIN_JS*/', esc(own('main.js')))
out = os.path.join(ROOT, 'smoke-out', 'room-sample')
os.makedirs(out, exist_ok=True)
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(t)
print(os.path.join(out, 'index.html'), len(t.encode()), 'bytes')
