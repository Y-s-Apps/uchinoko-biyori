#!/usr/bin/env python3
"""ななめの おへやの「ためし版」を 作る（2026-12-03）。本番に 出す 前に、オーナーの iPhone で さわって もらう ための ページ。

  sh src/build.sh && python3 tools/room_try.py   →  smoke-out/room-try/index.html（アーティファクトに 出す。本番の Claude版とは べつの URL）

中身は いまの Claude版の 中身（src/out/uchinoko-claude.html。アーティファクトの 道具が <html> で 包む）に、ためしの ための 2つを 足した もの：
  1. はじめて ひらいた ときだけ、見本の 子（クリームの ポメラニアン「ためしの こ」）の セーブを その ページの localStorage に 入れる
     （アーティファクトは ページごとに べつの オリジン＝だいずの セーブには さわらない。権限〈capabilities〉なしで 出す＝クラウドにも つながない）
  2. 上に「おへやの ひろさ」の ボタン（5×5〜8×8）：その 広さに なる Lv の なかよしに 入れかえる（ためし版だけ）
ラン・ぼうけんの ファイルは 入れない（「あそぶ」の シートに タイルを 出さない）。src/ は かえない。
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'out', 'uchinoko-claude.html')
OUT = os.path.join(ROOT, 'smoke-out', 'room-try')

SEED = {
    'v': 1,
    'pet': {'name': 'ためしのこ', 'species': 'dog', 'breedId': 'pomeranian', 'colorName': 'クリーム',
            'look': {'species': 'dog', 'breedId': 'pomeranian'}, 'photo': None,
            'wear': {'head': None, 'face': None, 'neck': 'scarf_tri'}},
    'stats': {'full': 60, 'mood': 80, 'love': 0},
    'counts': {'meals': 10, 'treats': 5, 'pets': 20, 'plays': 4},
    'recentTreats': [],
}

BEFORE = '''<script>(function(){ try { var K = 'uchinoko-biyori:v1'; if (!localStorage.getItem(K)){ var s = %s, t = Date.now(), lv = 1, acc = 0;
  while (lv < 12){ acc += 20 + (lv - 1) * 5; lv++; }
  s.stats.love = acc; s.last = s.updated = t; s.created = t - 10 * 864e5; localStorage.setItem(K, JSON.stringify(s)); } } catch(e){} })();</script>
'''

AFTER = '''<style>
.trybar{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0 0 8px;padding:8px 10px;border-radius:16px;background:var(--surface);color:var(--ink);font-size:12px;font-weight:700;box-shadow:var(--lift)}
.trybar b{margin-right:auto}
.trybar button{min-width:44px;min-height:36px;padding:0 8px;border:0;border-radius:12px;background:var(--ground);color:var(--ink);font:inherit;cursor:pointer}
.trybar button[aria-pressed="true"]{background:var(--mint);color:var(--on-mint)}
</style>
<script>(function(){
  /* ためし版だけ：ラン・ぼうけんは 入れていないので タイルを 出さない */
  try { RunUI.addTile = function(){}; } catch(e){}
  try { PomeUI.addTile = function(){}; } catch(e){}
  var bar = document.createElement('div'); bar.className = 'trybar';
  bar.innerHTML = '<b>ためし版：おへやの ひろさ</b>' + ROOM_SIZES.map(function(r){ return '<button type="button" data-lv="' + r[0] + '">' + r[1] + '×' + r[1] + '</button>'; }).join('');
  var st = document.getElementById('stage'); st.parentNode.insertBefore(bar, st);
  function mark(){ if (!S) return; var n = Room.sizeFor(levelInfo(S.stats.love).lv);
    Array.prototype.forEach.call(bar.querySelectorAll('button'), function(b){ b.setAttribute('aria-pressed', String(b.textContent === n + '×' + n)); }); }
  bar.addEventListener('click', function(e){ var b = e.target.closest('button'); if (!b || !S) return;
    var want = +b.dataset.lv, lv = 1, acc = 0; while (lv < want){ acc += 20 + (lv - 1) * 5; lv++; }
    S.stats.love = acc; renderStats(); Persist.saveLocal(); mark(); });
  setInterval(mark, 1000); mark();
})();</script>
'''


def main():
    s = open(SRC, encoding='utf-8').read()
    scripts = list(re.finditer(r'<script(?:\s[^>]*)?>.*?</script>', s, flags=re.S))
    main_js = max(scripts, key=lambda m: len(m.group(0)))
    s2 = s.replace('<title>うちのこ日和</title>', '<title>うちのこ日和 おへや ためし</title>', 1)
    assert s2 != s, 'title'
    s = s2
    scripts = list(re.finditer(r'<script(?:\s[^>]*)?>.*?</script>', s, flags=re.S))
    main_js = max(scripts, key=lambda m: len(m.group(0)))
    out = s[:main_js.start()] + (BEFORE % json.dumps(SEED, ensure_ascii=False)) + s[main_js.start():main_js.end()] + '\n' + AFTER + s[main_js.end():]
    os.makedirs(OUT, exist_ok=True)
    p = os.path.join(OUT, 'index.html')
    open(p, 'w', encoding='utf-8').write(out)
    print(p, len(out))


if __name__ == '__main__':
    main()
