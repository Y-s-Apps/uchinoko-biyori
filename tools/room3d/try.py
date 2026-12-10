#!/usr/bin/env python3
"""3D の おへやの「ためし版」を 作る（2026-12-03。docs/ROOM3D_DESIGN.md）。本番に 出す 前に、オーナーの iPhone で さわって もらう ための ページ。

  node tools/room3d/build_room3d.mjs && sh src/build.sh && python3 tools/room3d/try.py
    →  smoke-out/room3d-try/index.html と room3d-<ハッシュ>.js（アーティファクトに 出す。本番の Claude版とは べつの URL）

中身は いまの Claude版の 中身（src/out/uchinoko-claude.html。アーティファクトの 道具が <html> で 包む）に、ためしの ための 3つを 足した もの：
  1. はじめて ひらいた ときだけ、見本の 子（クリームの ポメラニアン「ためしのこ」）の セーブを その ページの localStorage に 入れる
     （アーティファクトは ページごとに べつの オリジン＝だいずの セーブには さわらない。権限〈capabilities〉なしで 出す＝クラウドにも つながない）
  2. 3D の おへや：CSS（src/room3d.css）と アプリの 側の コード（src/js_room3d.js）を うしろに 足す。3D の 絵の ファイル（src/room3d_bundle.js）は
     となりの room3d-<ハッシュ>.js（integrity つきで 読む＝LINE版と 同じ 読み方）。切りかえは 右上の メニューの スイッチ「3D の おへや」
     （その 見た目の CSS〈.nrow・.nsw〉は src/line_head.html から 写す）
  3. 上の バーの 1行目「ひろさ」の ボタン（5×5〜8×8）：その 広さに なる Lv の なかよしに 入れかえる（ためし版だけ）
  4. きせかえは Lv・イベントに かかわらず ぜんぶ えらべる（ためし版だけ。3D の きせかえを ぜんぶ 見て もらう ため。2026-12-04 だんかい 2）
  5. 上の バーの 2行目「しゅるい」の えらぶ ところ（41種。犬 22・ねこ 19。バーは スマホの はば 320〜390 で はみ出さない ように 2行の ます目）：見本の 子を その 種類の 見本の 色に かえる（ためし版だけ。きせかえ・なかよしは そのまま。
     2026-12-04 だんかい 3＝41種の 3D を 見て もらう ため）。色や もようを かえたい ときは アプリの「みための へんこう」が そのまま つかえる
  6. 「しゅるい」の いちばん 上に **オーナーの 子「だいず（本人の みため）」**（2026-12-04）：サーバーの セーブから 読んだ だいずの みための 値（tools/room3d/looks.json の 1こめ。
     オーナーの ゆるしを もらって 読んだ＝耳・毛・色の 値だけ）で 2D と 3D を 出す。この 版を はじめて ひらいた ときは、見本の 子を じどうで だいずに する。
     **わけ**：種類の 見本（小さい 耳の ポメラニアン）だけで ためして もらったので、アプリで だいず 本人（立ち耳・まいた しっぽ）に 出た 3D が、ためしで 見た 形と ちがった。
     ためしは「アプリで その 子に 出る 絵」を 見て もらう ための もの＝**オーナーの 子は いつも 本人の みためで 出す**（docs/PROJECT.md 5章「3D の おへや」）
     **オーナーが みためを かえたら**（2026-12-05：耳・しっぽを えらびなおして 小さい 耳・ふさふさに）looks.json の 1こめを 直して 出しなおす。
     その 版を はじめて ひらいた ときも、じどうで いまの みための だいずに そろえる（2026-12-10：端末の しるし uchinoko-biyori:try-own の 値を
     みための 指紋〈own_tag〉に した。前は '1' だけで、前の みための だいずが のこって いる 端末では そろわなかった）
ラン・ぼうけんの ファイルは 入れない（「あそぶ」の シートに タイルを 出さない）。src/ は かえない。
"""
import base64, hashlib, json, os, re, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'src', 'out', 'uchinoko-claude.html')
BUNDLE = os.path.join(ROOT, 'src', 'room3d_bundle.js')
OUT = os.path.join(ROOT, 'smoke-out', 'room3d-try')
LOOKS = os.path.join(ROOT, 'tools', 'room3d', 'looks.json')   # 1こめ ＝ オーナーの 子（だいず 本人の みため）

SEED = {
    'v': 1,
    'pet': {'name': 'ためしのこ', 'species': 'dog', 'breedId': 'pomeranian', 'colorName': 'クリーム',
            'look': {'species': 'dog', 'breedId': 'pomeranian', 'ear': 'small', 'coat': 'fluffy', 'muzzle': 'short', 'tail': 'plume', 'face': 'lower',
                     'colors': {'main': '#F3DDB3', 'face': '#FBF1DD', 'chest': '#FBF1DD'}},
            'photo': None, 'wear': {'head': 'beret_red', 'face': None, 'neck': 'scarf_tri'}},
    'stats': {'full': 60, 'mood': 80, 'love': 0},
    'counts': {'meals': 10, 'treats': 5, 'pets': 20, 'plays': 4},
    'recentTreats': [],
}

BEFORE = '''<script>(function(){ try { var K = 'uchinoko-biyori:v1'; if (!localStorage.getItem(K)){ var s = %s, t = Date.now(), lv = 1, acc = 0;
  while (lv < 12){ acc += 20 + (lv - 1) * 5; lv++; }
  s.stats.love = acc; s.last = s.updated = t; s.created = t - 10 * 864e5; localStorage.setItem(K, JSON.stringify(s)); } } catch(e){} })();</script>
'''

AFTER = '''<style>
.trybar{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;margin:0 0 8px;padding:8px 10px;border-radius:16px;background:var(--surface);color:var(--ink);font-size:12px;font-weight:700;box-shadow:var(--lift)}
.tryrow{display:grid;grid-template-columns:4.4em minmax(0,1fr);align-items:center;gap:6px}
.trybtns{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.trybar button{min-width:0;min-height:36px;padding:0 4px;border:0;border-radius:12px;background:var(--ground);color:var(--ink);font:inherit;cursor:pointer}
.trybar button[aria-pressed="true"]{background:var(--mint);color:var(--on-mint)}
.trybar select{display:block;width:100%;min-width:0;min-height:40px;padding:0 8px;border:0;border-radius:12px;background:var(--ground);color:var(--ink);font:inherit;font-size:16px}
</style>
<script>(function(){
  /* ためし版だけ：ラン・ぼうけんは 入れていないので タイルを 出さない */
  try { RunUI.addTile = function(){}; } catch(e){}
  try { PomeUI.addTile = function(){}; } catch(e){}
  /* ためし版だけ：きせかえを ぜんぶ えらべる（なかよしLv・イベントに かかわらず） */
  try { Rules.wearOwned = function(){ return true; }; } catch(e){}
  var bar = document.createElement('div'); bar.className = 'trybar';
  bar.innerHTML = '<div class="tryrow"><span>ひろさ</span><div class="trybtns" role="group" aria-label="おへやの ひろさ">'
    + ROOM_SIZES.map(function(r){ return '<button type="button" data-lv="' + r[0] + '">' + r[1] + '×' + r[1] + '</button>'; }).join('') + '</div></div>';
  var st = document.getElementById('stage'); st.parentNode.insertBefore(bar, st);
  function mark(){ if (!S) return; var n = roomSize(levelInfo(S.stats.love).lv);
    Array.prototype.forEach.call(bar.querySelectorAll('button'), function(b){ b.setAttribute('aria-pressed', String(b.textContent === n + '×' + n)); }); }
  bar.addEventListener('click', function(e){ var b = e.target.closest('button'); if (!b || !S) return;
    var want = +b.dataset.lv, lv = 1, acc = 0; while (lv < want){ acc += 20 + (lv - 1) * 5; lv++; }
    S.stats.love = acc; renderStats(); Persist.saveLocal(); mark(); });
  /* ためし版だけ：しゅるいを えらぶ（41種。その 種類の 見本の 色に なる。きせかえ・なかよしは そのまま）。アプリの「みための へんこう」と 同じ 道（S.pet を 入れかえて Game.start） */
  var lab = document.createElement('label'), cap = document.createElement('span'), sel = document.createElement('select');
  lab.className = 'tryrow'; cap.textContent = 'しゅるい'; lab.appendChild(cap); sel.setAttribute('aria-label', 'しゅるい');
  /* オーナーの 子（だいず 本人の みため）：種類の 見本とは ちがう 値（からだの 色・白い 足先。2026-12-05 までは 耳・しっぽも＝立ち耳・まいた しっぽ）。アプリで だいずに 出る 絵を ここで 見られる ように */
  var OWN = normalizeLook(__OWN_LOOK__), OWN_KEY = JSON.stringify(OWN), OWN_TAG = '__OWN_TAG__', isOwn = function(){ return !!S && JSON.stringify(normalizeLook(S.pet.look)) === OWN_KEY; };
  (function(){ var og = document.createElement('optgroup'), o = document.createElement('option'); og.label = 'オーナーの 子'; o.value = '@own'; o.textContent = 'だいず（本人の みため）'; og.appendChild(o); sel.appendChild(og); })();
  [['dog', '犬'], ['cat', 'ねこ']].forEach(function(g){ var og = document.createElement('optgroup'); og.label = g[1];
    BREEDS.forEach(function(b){ if (b.sp !== g[0]) return; var o = document.createElement('option'); o.value = b.id; o.textContent = b.ja; og.appendChild(o); });
    sel.appendChild(og); });
  lab.appendChild(sel); bar.appendChild(lab);
  function setOwn(say){ var look = normalizeLook(OWN);
    S.pet = { name:'だいず', species:look.species, breedId:look.breedId, look:look, photo:null, colorName:'クリーム', wear:wearFrom(S.pet) };
    Persist.saveLocal(); Game.start(say); }
  sel.addEventListener('change', function(){ if (!S) return;
    if (sel.value === '@own'){ setOwn('どうかな？'); mark(); return; }
    var b = BREED_BY_ID[sel.value]; if (!b) return;
    var look = normalizeLook({ species:b.sp, breedId:b.id });
    S.pet = { name:S.pet.name === 'だいず' ? 'ためしのこ' : S.pet.name, species:look.species, breedId:look.breedId, look:look, photo:null, colorName:'', wear:wearFrom(S.pet) };
    Persist.saveLocal(); Game.start('どうかな？'); mark(); });
  var mark0 = mark; mark = function(){ mark0(); if (!S || document.activeElement === sel) return; var v = isOwn() ? '@own' : S.pet.breedId; if (sel.value !== v) sel.value = v; };
  /* この 版を はじめて ひらいた ときは、見本の 子を じどうで だいず（本人の みため）に する（前の 版の 見本の 子＝小さい 耳の ポメラニアンの セーブが のこって いても）。
     しるしは オーナーの 子の みためごと（OWN_TAG）＝オーナーが みためを かえて ためし版を 出しなおしたら、前の みための だいずが のこって いる 端末でも
     もう いちど そろえる（2026-12-10。その 前の しるしは '1'） */
  (function once(){ if (!S){ setTimeout(once, 200); return; }
    try { if (localStorage.getItem('uchinoko-biyori:try-own') === OWN_TAG) return; localStorage.setItem('uchinoko-biyori:try-own', OWN_TAG); } catch(e){ return; }
    if (!isOwn()) setOwn('どうかな？'); mark(); })();
  setInterval(function(){ mark(); }, 1000); mark();
})();</script>
'''


def own_tag(look):
    """オーナーの 子の みための 指紋（端末の しるし uchinoko-biyori:try-own の 値）。みためが かわると 値も かわる＝つぎに ひらいた ときに もう いちど そろえる"""
    return 'own:' + hashlib.sha256(json.dumps(look, ensure_ascii=False, sort_keys=True).encode('utf-8')).hexdigest()[:12]


def main():
    s = open(SRC, encoding='utf-8').read()
    s2 = s.replace('<title>うちのこ日和</title>', '<title>うちのこ日和 3D ためし</title>', 1)
    assert s2 != s, 'title'
    s = s2
    raw = open(BUNDLE, 'rb').read()
    name = 'room3d-%s.js' % hashlib.sha256(raw).hexdigest()[:12]
    sri = 'sha256-' + base64.b64encode(hashlib.sha256(raw).digest()).decode()
    css = open(os.path.join(ROOT, 'src', 'room3d.css'), encoding='utf-8').read()
    # プロフィールの スイッチ（#m3d）の 見た目は LINE版の「よるの おしらせ」と 同じ クラス（.nrow・.nsw）＝CSS は src/line_head.html に ある。
    # ためし版は Claude版の 中身なので、その 行だけ ここで 足す（1か所に 書いた ものを つかう）
    lh = open(os.path.join(ROOT, 'src', 'line_head.html'), encoding='utf-8').read().split('\n')
    sw = [l for l in lh if re.match(r'\.(nrow|nsw)\b', l) or ('.nsw:not(' in l and 'data-theme' in l)]
    assert len(sw) >= 12 and any(l.startswith('.nsw[aria-checked="true"]::after') for l in sw), 'スイッチの CSS（.nrow・.nsw）が line_head.html に 見つかりません'
    css += '\n'.join(sw) + '\n'
    js = open(os.path.join(ROOT, 'src', 'js_room3d.js'), encoding='utf-8').read()
    assert '</script' not in js and '</style' not in css
    room3d = "<style>\n%s</style>\n<script>\nconst ROOM3D_SRC = '%s', ROOM3D_SRI = '%s';\n%s</script>\n" % (css, name, sri, js)
    scripts = list(re.finditer(r'<script(?:\s[^>]*)?>.*?</script>', s, flags=re.S))
    main_js = max(scripts, key=lambda m: len(m.group(0)))
    own = json.load(open(LOOKS, encoding='utf-8'))[0]
    assert own['name'].startswith('daizu') and own['look'].get('breedId') == 'pomeranian', 'tools/room3d/looks.json の 1こめが オーナーの 子（daizu）で ない'
    after = AFTER.replace('__OWN_LOOK__', json.dumps(own['look'], ensure_ascii=False)).replace('__OWN_TAG__', own_tag(own['look']))
    assert '__OWN_LOOK__' not in after and '__OWN_TAG__' not in after and '</script' not in json.dumps(own['look'])
    out = s[:main_js.start()] + (BEFORE % json.dumps(SEED, ensure_ascii=False)) + s[main_js.start():main_js.end()] + '\n' + room3d + after + s[main_js.end():]
    if os.path.isdir(OUT):
        for f in os.listdir(OUT):
            if re.fullmatch(r'room3d-[0-9a-f]{12}\.js', f):
                os.remove(os.path.join(OUT, f))
    os.makedirs(OUT, exist_ok=True)
    p = os.path.join(OUT, 'index.html')
    open(p, 'w', encoding='utf-8').write(out)
    shutil.copyfile(BUNDLE, os.path.join(OUT, name))
    print(p, len(out))
    print(os.path.join(OUT, name), len(raw), sri)


if __name__ == '__main__':
    main()
