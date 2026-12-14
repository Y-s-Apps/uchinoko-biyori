#!/usr/bin/env python3
"""多頭飼いの「ためし版」を 作る（2026-12-14。docs/TATOU_DESIGN.md）。本番に 出す 前に、オーナーの iPhone で さわって もらう ための ページ。

  sh src/build.sh && python3 tools/tatou_try.py   →  smoke-out/tatou-try/index.html（アーティファクトに 出す。本番の Claude版とは べつの URL）

  （3D も：node tools/room3d/build_room3d.mjs を 先に。となりに room3d-<ハッシュ>.js も 出す＝アーティファクトには 2つとも）

中身は いまの Claude版（src/out/claude/index.html）に、ためしの ための 3つを 足した もの：
  1. はじめて ひらいた ときだけ、見本の おうちの セーブを その ページの localStorage に 入れる
     （アーティファクトは ページごとに べつの オリジン＝だいずの セーブには さわらない。権限〈capabilities〉なしで 出す＝クラウドにも つながない）
     1ぴきめは オーナーの 子の みため（tools/room3d/looks.json の 1こめ）で、名前は「ためしのこ」（見本の 子を オーナーの 子の 名前で よばない）
  2. 上の バー「はじめから」の ボタン 3つ：その おうちに 入れかえる（ためし版だけ）
       1ぴき：なかよし Lv20 の すこし 手前（おせわを 1回 すると 2ひきめを むかえられる おしらせ）
       2ひき：1ぴきめが Lv50 の すこし 手前・2ひきめ「こむぎ」（しばいぬ）が いる
       3びき：3びき そろった ところ（2ひきめ「こむぎ」・3びきめ「みけ」〈みけねこ〉）
  3. 3D の おへや（LINE版と 同じ もの。tools/room3d/try.py と 同じ 入れ方）：右上の メニューの スイッチ「3D の おへや」で、なかまの 子も 3D に
ラン・ぼうけんの ファイルは 入れない（「あそぶ」の シートに タイルを 出さない）。src/ は かえない。
"""
import base64, hashlib, json, os, re, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'out', 'claude', 'index.html')
OUT = os.path.join(ROOT, 'smoke-out', 'tatou-try')
LOOKS = os.path.join(ROOT, 'tools', 'room3d', 'looks.json')   # 1こめ ＝ オーナーの 子の みため
BUNDLE = os.path.join(ROOT, 'src', 'room3d_bundle.js')


def owner_look():
    return json.load(open(LOOKS, encoding='utf-8'))[0]['look']


def pet(name, species, breed, color, look=None, neck=None):
    return {'name': name, 'species': species, 'breedId': breed, 'colorName': color,
            'look': look or {'species': species, 'breedId': breed}, 'photo': None,
            'wear': {'head': None, 'face': None, 'neck': neck}}


def kid(no, p, love, days):
    return {'no': no, 'pet': p, 'stats': {'full': 60, 'mood': 70, 'love': love},
            'counts': {'meals': 3, 'treats': 1, 'pets': 4, 'plays': 0}, 'recentTreats': [],
            'tricks': {}, 'trickDay': {'day': None, 'love': 0}, 'days': days}


def kits():
    me = pet('ためしのこ', 'dog', 'pomeranian', 'クリーム', owner_look(), 'scarf_tri')
    komugi = pet('こむぎ', 'dog', 'shiba', '赤')
    mike = pet('みけ', 'cat', 'mike', '')
    return {
        'one': {'lv': 20, 'kids': [], 'firsts': {}},
        'two': {'lv': 50, 'kids': [kid(2, komugi, 300, 6)], 'firsts': {'k2': True}},
        'three': {'lv': 60, 'kids': [kid(2, komugi, 700, 12), kid(3, mike, 40, 2)], 'firsts': {'k2': True, 'k3': True}, 'over': True},
        'me': me,
    }


# アーティファクトの 説明（だれでも 読める＝名前・セーブの 中身は 書かない）
SEARCH = ('<meta name="claude:search" content="スマホ向けの ペット育成アプリ「うちのこ日和」の、多頭飼い（さいだい 3びき）を ためす 版。'
          '上の ボタンで 1ぴき・2ひき・3びきの おうちから はじめて、ごはんや なでなで、おせわする 子の 切りかえ、2ひきめを むかえる ながれ、3D の おへやを ためせる。'
          'ななめの おへやに 犬や ねこの イラストが ならぶ、やさしい 色の 画面。">')


# lv の すこし 手前（over なら その Lv ちょうど）の なかよしで おうちを 作る。日にちは ひらいた ときの 時刻から
MAKE = '''function tryHome(k){ var K = %s, c = K[k], t = Date.now(), lv = 1, acc = 0;
  while (lv < c.lv){ acc += 20 + (lv - 1) * 5; lv++; }
  var s = { v:1, pet:JSON.parse(JSON.stringify(K.me)), stats:{ full:60, mood:80, love:c.over ? acc : acc - 1 },
    counts:{ meals:40, treats:12, pets:60, plays:8 }, recentTreats:[], firsts:JSON.parse(JSON.stringify(c.firsts)) };
  s.last = s.updated = t; s.created = t - 40 * 864e5;
  if (c.kids.length) s.kids = c.kids.map(function(x){ var o = JSON.parse(JSON.stringify(x)), d = o.days; delete o.days;
    o.last = t - 3600e3; o.since = t - d * 864e5; return o; });
  return s; }'''

BEFORE = '''<script>(function(){ try { var K = 'uchinoko-biyori:v1'; if (!localStorage.getItem(K)){ %s
  localStorage.setItem(K, JSON.stringify(tryHome('one'))); } } catch(e){} })();</script>
'''

AFTER = '''<style>
.trybar{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;margin:0 0 8px;padding:8px 10px;border-radius:16px;background:var(--surface);color:var(--ink);font-size:12px;font-weight:700;box-shadow:var(--lift)}
.trybtns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.trybar button{min-width:0;min-height:40px;padding:2px 4px;border:0;border-radius:12px;background:var(--ground);color:var(--ink);font:inherit;line-height:1.3;cursor:pointer}
.trybar button span{display:block;font-size:11px;font-weight:600;opacity:.8}
</style>
<script>(function(){
  /* ためし版だけ：ラン・ぼうけんは 入れていないので タイルを 出さない */
  try { RunUI.addTile = function(){}; } catch(e){}
  try { PomeUI.addTile = function(){}; } catch(e){}
  %s
  var bar = document.createElement('div'); bar.className = 'trybar';
  bar.innerHTML = '<b>ためし版：はじめから</b><div class="trybtns">'
    + '<button type="button" data-k="one">1ぴき<span>もうすぐ Lv20</span></button>'
    + '<button type="button" data-k="two">2ひき<span>もうすぐ Lv50</span></button>'
    + '<button type="button" data-k="three">3びき<span>そろった ところ</span></button></div>';
  var st = document.getElementById('stage'); st.parentNode.insertBefore(bar, st);
  bar.addEventListener('click', function(e){ var b = e.target.closest('button'); if (!b) return;
    try { if (Onboard.busy) Onboard.close(); } catch(x){}
    try { closeSheet(); } catch(x){}
    S = tryHome(b.dataset.k); ensureState(S); Kids.sel = 1; Persist.saveLocal(); Game.start('ただいま！'); });
})();</script>
'''


def room3d():
    """3D の おへや（tools/room3d/try.py と 同じ）：CSS・スイッチの CSS（line_head.html の .nrow・.nsw）・js_room3d.js。返すのは 足す 中身と ファイルの 名前"""
    raw = open(BUNDLE, 'rb').read()
    name = 'room3d-%s.js' % hashlib.sha256(raw).hexdigest()[:12]
    sri = 'sha256-' + base64.b64encode(hashlib.sha256(raw).digest()).decode()
    css = open(os.path.join(ROOT, 'src', 'room3d.css'), encoding='utf-8').read()
    lh = open(os.path.join(ROOT, 'src', 'line_head.html'), encoding='utf-8').read().split('\n')
    sw = [l for l in lh if re.match(r'\.(nrow|nsw)\b', l) or ('.nsw:not(' in l and 'data-theme' in l)]
    assert len(sw) >= 12, 'スイッチの CSS（.nrow・.nsw）が line_head.html に 見つかりません'
    css += '\n'.join(sw) + '\n'
    js = open(os.path.join(ROOT, 'src', 'js_room3d.js'), encoding='utf-8').read()
    assert '</script' not in js and '</style' not in css
    return "<style>\n%s</style>\n<script>\nconst ROOM3D_SRC = '%s', ROOM3D_SRI = '%s';\n%s</script>\n" % (css, name, sri, js), name


def main():
    s = open(SRC, encoding='utf-8').read()
    s2 = s.replace('<title>うちのこ日和</title>', '<title>うちのこ日和 多頭飼い ためし</title>' + SEARCH, 1)
    assert s2 != s, 'title'
    s = s2
    scripts = list(re.finditer(r'<script(?:\s[^>]*)?>.*?</script>', s, flags=re.S))
    main_js = max(scripts, key=lambda m: len(m.group(0)))
    make = MAKE % json.dumps(kits(), ensure_ascii=False)
    r3d, name = room3d()
    out = (s[:main_js.start()] + (BEFORE % make) + s[main_js.start():main_js.end()] + '\n'
           + r3d + (AFTER % make) + s[main_js.end():])
    if os.path.isdir(OUT):
        for f in os.listdir(OUT):
            if re.fullmatch(r'room3d-[0-9a-f]{12}\.js', f):
                os.remove(os.path.join(OUT, f))
    os.makedirs(OUT, exist_ok=True)
    p = os.path.join(OUT, 'index.html')
    open(p, 'w', encoding='utf-8').write(out)
    shutil.copyfile(BUNDLE, os.path.join(OUT, name))
    print(p, len(out))
    print(os.path.join(OUT, name))


if __name__ == '__main__':
    main()
