#!/usr/bin/env python3
"""（2026-12-14 に src/ へ 入れた＝いまは 記録。src/ の roomSize が 子の 数を とる 形に なったので、いまの src/ では ためさない）
多頭飼い だんかい 4 の 見本 7：おへやに 置く「おきもの」（家具）を ふやす 見本と、9×9 の おへや（2026-12-14。docs/TATOU_DESIGN.md 8章）。

  sh src/build.sh && python3 tools/tatou_try.py && python3 tools/oki_sample.py   →  smoke-out/oki-sample/index.html と room3d-<ハッシュ>.js

中身は 多頭飼いの ためし版（tools/tatou_try.py の 出力）に、見本の ための 2つを 足した もの（src/ は かえない＝見た目だけの 下書き）：
  1. おきもの 8こ（ソファ・キャットタワー・おもちゃばこ・ほんだな・まるい テーブル・くまの ぬいぐるみ・おおきな うえき・ペットハウス）を
     2D の おへやに 置く（家具と 同じ 正面の 絵・場所は ゆかの マス〈Room.pt〉＝おへやを まわしても その マスに）。上の バーで 1こずつ 出す／しまう
  2. おへやの ひろさ：8×8 と 9×9（おすすめ案「2ひき いじょうで +1マス」の 9×9 を 見る）
はじめて ひらいた ときは 3びきの おうち。3D の あいだは おきものを 出さない（3D の 形は まだ ない）。うちのこは おきものを よけない（見た目の 見本）。
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'smoke-out', 'tatou-try')
OUT = os.path.join(ROOT, 'smoke-out', 'oki-sample')

SHADOW = '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="rgba(58,40,60,.16)"/>'

# [id, 名前, はば（マス）, 場所 [u, v]（マイナスは おくから かぞえた n＋その 値）, viewBox, 絵]
OKI = [
    ('sofa', 'ソファ', 1.75, [.8, 2.7], '0 0 160 104', SHADOW % (80, 100, 72, 4.5) + '''
<path d="M26 88v10M134 88v10" stroke="#8A5A3B" stroke-width="5" stroke-linecap="round"/>
<rect x="18" y="20" width="124" height="48" rx="18" fill="#F2A7A0" stroke="#B9665F" stroke-width="2.6"/>
<rect x="14" y="58" width="132" height="32" rx="12" fill="#F6BDB6" stroke="#B9665F" stroke-width="2.6"/>
<path d="M80 61v27" stroke="#B9665F" stroke-width="2.2" stroke-linecap="round"/>
<rect x="4" y="44" width="26" height="46" rx="12" fill="#F2A7A0" stroke="#B9665F" stroke-width="2.6"/>
<rect x="130" y="44" width="26" height="46" rx="12" fill="#F2A7A0" stroke="#B9665F" stroke-width="2.6"/>
<rect x="36" y="33" width="30" height="24" rx="9" fill="#FFF3D6" stroke="#C9A97A" stroke-width="2.2" transform="rotate(-8 51 45)"/>'''),
    ('tower', 'キャットタワー', .9, [.75, .75], '0 0 90 160', SHADOW % (45, 156, 38, 4) + '''
<rect x="20" y="58" width="12" height="84" fill="#E9CFA0" stroke="#B08A55" stroke-width="2.2"/>
<rect x="58" y="96" width="12" height="46" fill="#E9CFA0" stroke="#B08A55" stroke-width="2.2"/>
<path d="M20 70h12M20 80h12M20 90h12M20 100h12M20 110h12M20 120h12M20 130h12M58 106h12M58 116h12M58 126h12" stroke="#B08A55" stroke-width="1.6"/>
<rect x="8" y="140" width="74" height="14" rx="5" fill="#C9B3E8" stroke="#8C74B8" stroke-width="2.4"/>
<rect x="44" y="70" width="40" height="28" rx="6" fill="#C9B3E8" stroke="#8C74B8" stroke-width="2.4"/>
<circle cx="64" cy="86" r="8" fill="#6E5A92"/>
<rect x="6" y="48" width="44" height="12" rx="5" fill="#C9B3E8" stroke="#8C74B8" stroke-width="2.4"/>
<path d="M14 60v18" stroke="#8C7A86" stroke-width="1.6"/>
<circle cx="14" cy="82" r="5" fill="#F0728E" stroke="#B5577A" stroke-width="1.8"/>'''),
    ('toybox', 'おもちゃばこ', .8, [-1.1, -2.5], '0 0 100 86', SHADOW % (50, 82, 42, 4) + '''
<circle cx="32" cy="30" r="11" fill="#6FABE3" stroke="#3F74A8" stroke-width="2.2"/>
<path d="M27 22c3 4 3 12 0 16M37 22c-3 4-3 12 0 16" stroke="#FFFFFF" stroke-width="2" fill="none"/>
<path d="M54 36L72 22" stroke="#C9A97A" stroke-width="10" stroke-linecap="round"/>
<circle cx="56.1" cy="38.8" r="5" fill="#C9A97A"/><circle cx="51.9" cy="33.2" r="5" fill="#C9A97A"/><circle cx="74.1" cy="24.8" r="5" fill="#C9A97A"/><circle cx="69.9" cy="19.2" r="5" fill="#C9A97A"/>
<path d="M54 36L72 22" stroke="#FFF6E6" stroke-width="6" stroke-linecap="round"/>
<circle cx="56.1" cy="38.8" r="3.4" fill="#FFF6E6"/><circle cx="51.9" cy="33.2" r="3.4" fill="#FFF6E6"/><circle cx="74.1" cy="24.8" r="3.4" fill="#FFF6E6"/><circle cx="69.9" cy="19.2" r="3.4" fill="#FFF6E6"/>
<rect x="8" y="34" width="84" height="46" rx="6" fill="#F5C562" stroke="#B98A2E" stroke-width="2.6"/>
<rect x="8" y="34" width="84" height="10" rx="4" fill="#F8D584" stroke="#B98A2E" stroke-width="2.4"/>
<g fill="#E0A63C"><ellipse cx="50" cy="65" rx="7" ry="6"/><circle cx="41" cy="56" r="3"/><circle cx="47" cy="53" r="3"/><circle cx="53" cy="53" r="3"/><circle cx="59" cy="56" r="3"/></g>'''),
    ('shelf', 'ほんだな', 1.05, [2.3, .6], '0 0 110 116', SHADOW % (55, 112, 50, 4) + '''
<rect x="8" y="10" width="94" height="100" rx="5" fill="#E0B07A" stroke="#8A5A3B" stroke-width="2.6"/>
<rect x="15" y="17" width="80" height="38" rx="2" fill="#B98552"/>
<rect x="15" y="62" width="80" height="40" rx="2" fill="#B98552"/>
<rect x="19" y="24" width="9" height="31" fill="#F0728E" stroke="#A64A63" stroke-width="1.6"/>
<rect x="29" y="20" width="8" height="35" fill="#6FABE3" stroke="#3F74A8" stroke-width="1.6"/>
<rect x="38" y="27" width="10" height="28" fill="#7CC28F" stroke="#3F8A57" stroke-width="1.6"/>
<rect x="49" y="22" width="7" height="33" fill="#F5C562" stroke="#B98A2E" stroke-width="1.6"/>
<path d="M58 55l10-30 8 3-10 30z" fill="#B8A6EC" stroke="#7D68B8" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M82 45h10l-2 10h-6z" fill="#F1A889" stroke="#B46B50" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M87 45c-4-6-6-10-4-14 4 2 5 8 4 14zM87 45c2-6 5-9 8-10 0 5-3 8-8 10z" fill="#7CC28F" stroke="#3F8A57" stroke-width="1.4" stroke-linejoin="round"/>
<rect x="20" y="78" width="34" height="24" rx="4" fill="#F3D9A4" stroke="#B08A55" stroke-width="1.8"/>
<path d="M20 86h34M20 94h34" stroke="#B08A55" stroke-width="1.2"/>
<circle cx="74" cy="92" r="10" fill="#F0728E" stroke="#B5577A" stroke-width="1.8"/>
<path d="M66 88c6 3 10 3 16 0" stroke="#FFFFFF" stroke-width="1.6" fill="none"/>'''),
    ('table', 'まるい テーブル', .72, [1.5, 4.3], '0 0 84 84', SHADOW % (42, 80, 24, 3.5) + '''
<path d="M42 38v38M30 78h24" stroke="#8A5A3B" stroke-width="4.5" stroke-linecap="round"/>
<ellipse cx="42" cy="37" rx="38" ry="11" fill="#E0B07A" stroke="#8A5A3B" stroke-width="2.6"/>
<ellipse cx="42" cy="34" rx="38" ry="11" fill="#F0C997" stroke="#8A5A3B" stroke-width="2.6"/>
<path d="M24 20h14l-2 11h-10z" fill="#FFFFFF" stroke="#C9B8A6" stroke-width="2" stroke-linejoin="round"/>
<path d="M38 23c4 0 4 6 0 6" stroke="#C9B8A6" stroke-width="2" fill="none"/>
<path d="M52 18h10l-1 13h-8z" fill="#A6E0D2" stroke="#3C8C7A" stroke-width="2" stroke-linejoin="round"/>
<path d="M57 18V9" stroke="#3F8A57" stroke-width="2"/>
<circle cx="57" cy="7" r="4.5" fill="#F0728E" stroke="#B5577A" stroke-width="1.6"/>'''),
    ('bear', 'くまの ぬいぐるみ', .5, [3.5, .6], '0 0 64 66', SHADOW % (32, 63, 22, 3) + '''
<ellipse cx="32" cy="46" rx="17" ry="15" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.4"/>
<ellipse cx="32" cy="49" rx="9" ry="8" fill="#F0D2B0"/>
<ellipse cx="20" cy="58" rx="7" ry="5" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.2"/>
<ellipse cx="44" cy="58" rx="7" ry="5" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.2"/>
<circle cx="18" cy="12" r="6.5" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.2"/>
<circle cx="46" cy="12" r="6.5" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.2"/>
<circle cx="32" cy="22" r="14" fill="#C98A5C" stroke="#8A5A3B" stroke-width="2.4"/>
<ellipse cx="32" cy="27" rx="6.5" ry="5" fill="#F0D2B0"/>
<circle cx="26.5" cy="20" r="1.9" fill="#3A2F3A"/><circle cx="37.5" cy="20" r="1.9" fill="#3A2F3A"/>
<ellipse cx="32" cy="25.5" rx="2.2" ry="1.6" fill="#3A2F3A"/>
<path d="M24 35l8 3 8-3-2 6-6-2-6 2z" fill="#F0728E" stroke="#B5577A" stroke-width="1.6" stroke-linejoin="round"/>'''),
    ('bigplant', 'おおきな うえき', .9, [.6, -1.9], '0 0 90 150', SHADOW % (45, 146, 26, 3.6) + '''
<g fill="#5DAE74" stroke="#2F7446" stroke-width="2.4" stroke-linejoin="round">
<path d="M45 100C30 92 10 80 8 56c16 0 30 14 37 44z"/>
<path d="M45 100c6-26 20-44 38-46-2 22-18 38-38 46z"/>
<path d="M45 100C36 76 34 50 44 18c12 22 12 52 1 82z"/>
</g>
<g fill="#3F8A57"><ellipse cx="24" cy="70" rx="3" ry="2"/><ellipse cx="66" cy="70" rx="3" ry="2"/><ellipse cx="44" cy="48" rx="2" ry="3"/></g>
<path d="M24 100h42l-5 42a5 5 0 0 1-5 4H34a5 5 0 0 1-5-4z" fill="#EDE3D6" stroke="#9C8B7A" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M22 100h46" stroke="#9C8B7A" stroke-width="5" stroke-linecap="round"/>'''),
    ('house', 'ペットハウス', 1.1, [-1.3, 3.7], '0 0 120 104', SHADOW % (60, 100, 54, 4.5) + '''
<path d="M10 92C10 40 32 14 60 14s50 26 50 78z" fill="#B8D9F2" stroke="#4F86B8" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M34 90C34 50 44 24 60 14M86 90C86 50 76 24 60 14" stroke="#4F86B8" stroke-width="2" fill="none"/>
<path d="M40 92c0-26 9-40 20-40s20 14 20 40z" fill="#3F5C80"/>
<ellipse cx="60" cy="88" rx="17" ry="5" fill="#F3B9C6"/>
<rect x="4" y="88" width="112" height="10" rx="5" fill="#9CC5E8" stroke="#4F86B8" stroke-width="2.4"/>
<circle cx="60" cy="12" r="4.5" fill="#F5C562" stroke="#B98A2E" stroke-width="1.6"/>'''),
]

CSS = '''<style>
.oki{position:absolute;transform:translate(-50%,-96%);overflow:visible;pointer-events:none}
.oki[hidden]{display:none}
.stage.r3d .oki{display:none !important}
.okibar{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;margin:0 0 8px;padding:8px 10px;border-radius:16px;background:var(--surface);color:var(--ink);font-size:12px;font-weight:700;box-shadow:var(--lift)}
.okibar .row{display:flex;flex-wrap:wrap;gap:6px}
.okibar button{min-height:34px;padding:2px 9px;border:0;border-radius:12px;background:var(--ground);color:var(--ink);font:inherit;cursor:pointer}
.okibar button[aria-pressed="true"]{background:var(--mint);color:var(--on-mint)}
</style>
'''

JS = '''<script>(function(){
  /* 見本 7（だんかい 4）：おきもの 8こ と 9×9 の おへや。ためし版だけ＝src/ には ない */
  var OKI = %s, on = {}, big = true;
  var orig = roomSize;
  roomSize = function(lv){ var n = orig(lv); return big && n >= 8 ? 9 : n; };   /* おすすめ案：2ひき いじょうで +1（見本は 8×8 の おへやを 9×9 に） */
  var world = document.getElementById('world');
  OKI.forEach(function(o){
    on[o[0]] = true;
    world.insertAdjacentHTML('beforeend', '<svg class="oki" data-oki="' + o[0] + '" viewBox="' + o[4] + '" aria-hidden="true" style="width:calc(var(--cw) * ' + o[2] + ')">' + o[5] + '</svg>');
  });
  function paint(){
    if (!S || typeof Room === 'undefined' || !Room.n) return;
    var n = Room.n;
    OKI.forEach(function(o){
      var el = world.querySelector('[data-oki="' + o[0] + '"]'); if (!el) return;
      el.hidden = !on[o[0]];
      var u = o[3][0] < 0 ? n + o[3][0] : o[3][0], v = o[3][1] < 0 ? n + o[3][1] : o[3][1], p = Room.pt(u, v);
      el.style.left = p.x.toFixed(3) + '%%'; el.style.top = p.y.toFixed(3) + '%%'; el.style.zIndex = String(Room.zi(p.y));
    });
  }
  var place = Room.place;
  Room.place = function(){ var r = place.apply(this, arguments); paint(); return r; };
  var bar = document.createElement('div'); bar.className = 'okibar';
  bar.innerHTML = '<b>見本：おきもの（タップで 出す／しまう）</b><div class="row">'
    + OKI.map(function(o){ return '<button type="button" data-k="' + o[0] + '" aria-pressed="true">' + o[1] + '</button>'; }).join('')
    + '</div><b>見本：おへやの ひろさ（Lv40 いじょう）</b><div class="row"><button type="button" data-n="8" aria-pressed="false">8×8（1ぴき）</button><button type="button" data-n="9" aria-pressed="true">9×9（2ひき いじょう）</button></div>';
  var st = document.getElementById('stage'); st.parentNode.insertBefore(bar, st);
  bar.addEventListener('click', function(e){
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k){ on[b.dataset.k] = !on[b.dataset.k]; b.setAttribute('aria-pressed', String(on[b.dataset.k])); paint(); return; }
    big = b.dataset.n === '9';
    Array.prototype.forEach.call(bar.querySelectorAll('[data-n]'), function(x){ x.setAttribute('aria-pressed', String(x === b)); });
    if (S){ renderStats(); Game.start(); }
  });
  setInterval(paint, 1000);
  (function first(){ if (!S || !Game.started){ setTimeout(first, 200); return; } renderStats(); paint(); })();   /* はじめから 9×9 に（アプリは もう 8×8 で ならべて いる） */
})();</script>
'''


def js_array():
    import json
    return json.dumps([[i, ja, w, at, vb, svg.replace('\n', '')] for i, ja, w, at, vb, svg in OKI], ensure_ascii=False)


def main():
    import shutil
    s = open(os.path.join(SRC, 'index.html'), encoding='utf-8').read()
    s2 = s.replace('<title>うちのこ日和 多頭飼い ためし</title>', '<title>うちのこ日和 おきもの 見本</title>', 1)
    assert s2 != s, 'title'
    s = re.sub(r'<meta name="claude:search" content="[^"]*">',
               '<meta name="claude:search" content="スマホ向けの ペット育成アプリ「うちのこ日和」で、おへやに 置く 家具（ソファ・キャットタワー・おもちゃばこ・ほんだな・テーブル・ぬいぐるみ・おおきな うえき・ペットハウス）と ひろい おへやを ためす 見本。'
               '上の ボタンで 家具を 1こずつ 出したり しまったり、おへやの ひろさを かえたり できる。ななめの おへやに 犬や ねこが いる、やさしい 色の 画面。">', s2, count=1)
    # はじめて ひらいた ときは 3びきの おうち
    s3 = s.replace("localStorage.setItem(K, JSON.stringify(tryHome('one')));", "localStorage.setItem(K, JSON.stringify(tryHome('three')));", 1)
    assert s3 != s, 'seed'
    s = s3
    i = s.rindex('</body>') if '</body>' in s else len(s)
    s = s[:i] + CSS + (JS % js_array()) + s[i:]
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(OUT)
    open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(s)
    for f in os.listdir(SRC):
        if re.fullmatch(r'room3d-[0-9a-f]{12}\.js', f):
            shutil.copyfile(os.path.join(SRC, f), os.path.join(OUT, f))
    print(os.path.join(OUT, 'index.html'), len(s))


if __name__ == '__main__':
    main()
