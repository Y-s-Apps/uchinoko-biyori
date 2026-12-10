#!/usr/bin/env python3
"""ためし版で オーナーの 子に 出る 絵と、アプリで 同じ みための 子に 出る 絵が 同じかを たしかめる（2026-12-04）。

  sh src/build.sh && python3 tools/room3d/try.py && python3 tools/room3d/try_check.py

わけ：ためし版は「アプリで その 子に 出る 絵」を 出す 前に 見て もらう ための もの。種類の 見本の 子（小さい 耳の ポメラニアン）だけを 出して いたので、
アプリで だいず 本人（写真から 作った 子＝立ち耳・まいた しっぽ）に 出た 3D が、ためしで 見た ものと ちがった。
ためし版は オーナーの 子の みため（tools/room3d/looks.json の 1こめ）で 出し、ここで アプリ（LINE版の 3D が 入って いる ページ）と くらべる。

見る もの（1つでも ちがえば 終了コード 1）：
  1. 3D の ファイルが 同じ：ためし版の room3d-<ハッシュ>.js ＝ LINE版の room3d-<ハッシュ>.js（中身と integrity）
  2. ためし版を はじめて ひらくと、うちのこは オーナーの 子の みため（名前も）
  3. 2D：2つの ページで renderPet・renderPetSide・renderPetBack が 返す 絵（SVG の 文字列。id の 通し番号は 0 から）が 同じ
  4. 3D：2つの ページを 3D に して、できた うちのこの 形の 指紋（メッシュごとの 頂点の 位置・法線・色・ほねの 重み・三角形の ならび・材料の 色〈時刻に よらない〉）が 同じ
     （きせかえは 2つ とも はずして くらべる。ポーズ・おへやには よらない）
  5. 指紋が きいて いる こと：ためし版で 種類を かえると 指紋が かわる
  6. アプリは みためを かえずに 3D へ わたして いる：アプリ（LINE版）の 3D の うちのこの 指紋 ＝ 同じ ページで 3D の 部品（window.UchinokoRoom3D）に
     オーナーの 子の みためを じかに わたして 作った うちのこの 指紋（＝tools/room3d/same.py が 出て いる 版と くらべる 絵は、アプリに 出る 形）
  7. 前の 版の ためし版の セーブ（見本の 子「ためしのこ」・3D に した まま）が のこって いる 端末で この 版を はじめて ひらいても、オーナーの 子に なり
     （きせかえは そのまま）、3D の 形の 指紋も 2〜4 と 同じ（オーナーの 端末は 前の 版を ひらいた ことが ある）
  8. オーナーが みためを かえる 前の 版で オーナーの 子（前の みため＝looks.json の「daizu before …」）を 見て いた 端末（しるしは 前の 形 '1'・3D に した まま）で
     この 版を ひらいても、いまの みための オーナーの 子に なり、3D の 形の 指紋も 同じ（2026-12-10。しるしが '1' だけの ときは 前の みための まま だった）

LINE版は ゲストで ひらく（LIFF は 読ませない＝tools/smoke.py と 同じ）。3D は SwiftShader（重い）＝smoke.py の 3D の ためし・view.py・same.py と 同時に 走らせない。
必要なもの：pip install playwright。"""
import asyncio, hashlib, importlib, json, os, re, shutil, sys, tempfile, time
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
sys.path.insert(0, HERE)
import smoke
from playwright.async_api import async_playwright

ROOT = smoke.ROOT
TRY = os.path.join(ROOT, 'smoke-out', 'room3d-try')
LINE = os.path.join(ROOT, 'src', 'out', 'line')
LOOKS = os.path.join(HERE, 'looks.json')

# うちのこの 3D の 形の 指紋（ページの 中で）。ポーズ（ほねの むき）と きせかえは 入れない。
# 光に たよらない 部品（目の ハイライト・ほっぺ）の 色は、おへやの あかるさ（ひる・ゆうがた・よる）を かける 前の 色で 見る
# ＝ためしを 走らせる 時刻で 指紋が かわらない（よるに 走らせると、おへやを 作って いない 6 の 形と 色が ちがって 出た）
FINGER_JS = r"""async o => {
  let lib = null, root;
  if (o && o.look){   // 3D の 部品に みためを じかに わたして 作る（アプリの js_room3d.js を 通さない）
    lib = window.UchinokoRoom3D.create({ canvas: document.createElement('canvas') });
    lib.setPet(normalizeLook(o.look), { head:null, face:null, neck:null });
    root = lib._ && lib._.P && lib._.P.m;
  } else root = Room3D.api && Room3D.api._ && Room3D.api._.P && Room3D.api._.P.m;
  if (!root){ if (lib) lib.dispose(); return null; }
  const parts = [], enc = new TextEncoder(); let meshes = 0, verts = 0;
  const base = new Map(); for (const f of (root.userData.flats || [])) base.set(f.mat, f.base);   // setPetTint が 色を かえる 材料 → もとの 色
  const per = [];   // メッシュごとの 指紋（ちがった ときに どの 部品かを 出す）
  const join = ps => { let n = 0; for (const p of ps) n += p.length; const all = new Uint8Array(n); let at = 0; for (const p of ps){ all.set(p, at); at += p.length; } return all; };
  const hex = async u8 => [...new Uint8Array(await crypto.subtle.digest('SHA-256', u8))].map(b => b.toString(16).padStart(2, '0')).join('');
  root.traverse(o => {
    if (!o.isMesh) return;
    meshes++;
    const g = o.geometry, m = o.material, mine = [];
    mine.push(enc.encode('|' + o.name + '|' + (m && m.color ? (base.get(m) || m.color).getHexString() : '') + '|'));
    for (const k of ['position', 'normal', 'color', 'skinIndex', 'skinWeight']){
      const a = g.attributes[k]; if (!a) continue;
      if (k === 'position') verts += a.count;
      mine.push(new Uint8Array(a.array.buffer.slice(a.array.byteOffset, a.array.byteOffset + a.array.byteLength)));
    }
    if (g.index) mine.push(new Uint8Array(g.index.array.buffer.slice(g.index.array.byteOffset, g.index.array.byteOffset + g.index.array.byteLength)));
    for (const x of mine) parts.push(x);
    per.push([o.name || (o.parent && o.parent.name) || '?', mine]);
  });
  const hash = await hex(join(parts));
  for (const e of per) e[1] = (await hex(join(e[1]))).slice(0, 10);
  if (lib) lib.dispose();
  return { hash, meshes, verts, per };
}"""
# 2D の 絵の 指紋。絵の 中の id は 通し番号（js_pet.js の PET_SEQ）から 作る＝その ページで それまでに 描いた 回数で かわるので、0 から 描いて もどす
ART_JS = """() => { const L = normalizeLook(S.pet.look), h = s => { let a = 2166136261; for (let i = 0; i < s.length; i++){ a ^= s.charCodeAt(i); a = Math.imul(a, 16777619); } return (a >>> 0).toString(16) + ':' + s.length; };
  const one = f => { const keep = PET_SEQ; PET_SEQ = 0; try { return h(f(L, {})); } finally { PET_SEQ = keep; } };
  return { look: JSON.stringify(L), name: S.pet.name, front: one(renderPet), side: one(renderPetSide), back: one(renderPetBack) }; }"""
NO_WEAR_JS = "() => { S.pet.wear = { head:null, face:null, neck:null }; if (Room3D.on) Room3D.setPet(); }"


def brief(f):
    """指紋を みじかく（出力用）"""
    return None if not f else {'hash': f['hash'][:16], 'meshes': f['meshes'], 'verts': f['verts']}


def differ(a, b):
    """2つの 指紋で ちがう 部品（メッシュの 名前と なん番目か）"""
    if not a or not b: return '（指紋が とれない）'
    pa, pb = a.get('per') or [], b.get('per') or []
    out = [f'{i}:{x[0]}' for i, (x, y) in enumerate(zip(pa, pb)) if x != y]
    if len(pa) != len(pb): out.append(f'メッシュの 数 {len(pa)}／{len(pb)}')
    return 'ちがう 部品 ' + (', '.join(out[:12]) if out else '（なし）')


async def ready(pg):
    await smoke.poll(pg, "() => typeof Game !== 'undefined' && Game.started && !!S", 20000)
    await pg.evaluate("() => { if (typeof Nudge !== 'undefined'){ clearTimeout(Nudge.t); Nudge.shown = dayKey(); } }")
    for _ in range(6):   # はじめの ポップアップ（季節の イベント など）を とじる
        await pg.wait_for_timeout(500)
        if not await pg.evaluate("!!document.querySelector('.levelup')"): break
        await pg.keyboard.press('Escape')


async def on3d(pg):
    """右上の メニューの スイッチ「3D の おへや」を おす（アプリと 同じ 道）"""
    await pg.click('#menuBtn')
    await smoke.poll(pg, "() => !!document.querySelector('#sheet #m3d .nsw')", 8000)
    await pg.wait_for_timeout(450)
    await pg.click('#m3d .nsw')
    await smoke.poll(pg, "() => Room3D.on", 40000)
    await smoke.poll(pg, "() => !document.getElementById('sheetWrap').classList.contains('open')", 8000)
    await pg.wait_for_timeout(400)


async def main():
    fails = []
    ng = lambda *a: (fails.append(' '.join(str(x) for x in a)), print('  NG：', *a))
    looks = json.load(open(LOOKS, encoding='utf-8'))
    own = looks[0]
    T = importlib.import_module('try')
    tag_js = "() => { try { return localStorage.getItem('uchinoko-biyori:try-own') === %s; } catch(e){ return false; } }" % json.dumps(T.own_tag(own['look']))   # ためし版が「この みために そろえた」と 書く しるし
    sub = smoke.room3d_sub()
    if sub is None: sys.exit('LINE版に 3D の おへやが 入って いません（sh src/build.sh の ROOM3D_LINE が 0）')
    if not os.path.isfile(os.path.join(TRY, 'index.html')): sys.exit('ためし版が ありません：python3 tools/room3d/try.py')
    # 1. 3D の ファイル
    tj = [f for f in os.listdir(TRY) if re.fullmatch(r'room3d-[0-9a-f]{12}\.js', f)]
    lj = [f for f in os.listdir(LINE) if re.fullmatch(r'room3d-[0-9a-f]{12}\.js', f)]
    sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest()
    if len(tj) != 1 or len(lj) != 1 or tj != lj or sha(os.path.join(TRY, tj[0])) != sha(os.path.join(LINE, lj[0])):
        ng('3D の ファイルが ためし版と LINE版で ちがう：', tj, lj, '（sh src/build.sh → python3 tools/room3d/try.py を やりなおす）')
    else:
        thtml, lhtml = open(os.path.join(TRY, 'index.html'), encoding='utf-8').read(), open(os.path.join(LINE, sub, 'index.html'), encoding='utf-8').read()
        sri = lambda s: sorted(set(re.findall(r"ROOM3D_SRI = '([^']+)'", s)))
        if sri(thtml) != sri(lhtml) or len(sri(thtml)) != 1: ng('3D の ファイルの integrity が ちがう：', sri(thtml), sri(lhtml))
        else: print(f'1. 3D の ファイル：ためし版と LINE版（/{sub}）は 同じ {tj[0]}（{sri(thtml)[0][:24]}…）')
    # ためし版は アーティファクトの 道具が 包む 形（src/claude_head.html）で ひらく
    tmp = tempfile.mkdtemp(prefix='uchinoko-try-')
    head = open(os.path.join(ROOT, 'src', 'claude_head.html'), encoding='utf-8').read().rstrip('\n')
    open(os.path.join(tmp, 'index.html'), 'w', encoding='utf-8').write(head + '\n' + open(os.path.join(TRY, 'index.html'), encoding='utf-8').read() + '\n</body></html>\n')
    for f in tj: shutil.copy(os.path.join(TRY, f), os.path.join(tmp, f))
    h_try, p_try = smoke.serve(tmp)
    h_line, p_line = smoke.serve(LINE)
    errs = []
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(args=smoke.CHROMIUM_ARGS)
            mk = lambda: b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=1, is_mobile=True, has_touch=True, timezone_id='Asia/Tokyo', locale='ja-JP', service_workers='block')
            # ためし版（はじめて ひらく）
            c1 = await mk(); await c1.add_init_script(smoke.NO_TITLE_JS)
            t = await c1.new_page(); t.on('pageerror', lambda e: errs.append(f'ためし版: {e}'))
            await t.goto(f'http://127.0.0.1:{p_try}/'); await ready(t)
            await smoke.poll(t, tag_js, 8000)
            await t.wait_for_timeout(600); await ready(t)
            a_try = await t.evaluate(ART_JS)
            want = await t.evaluate('o => JSON.stringify(normalizeLook(o))', own['look'])
            sel = await t.evaluate("() => { const s = document.querySelector('.trybar select'); return s ? s.value : null; }")
            if a_try['look'] != want or a_try['name'] != 'だいず' or sel != '@own': ng('ためし版を はじめて ひらいた ときの 子が オーナーの 子で ない：', a_try['name'], sel, a_try['look'][:160])
            else: print('2. ためし版を はじめて ひらくと：', a_try['name'], '（オーナーの 子の みため。「しゅるい」は', sel, '）')
            # LINE版（ゲスト。同じ みための 子）
            st = smoke.sample_state(); st['pet'].update({'name': 'だいず', 'species': own['look']['species'], 'breedId': own['look']['breedId'], 'look': own['look'], 'photo': None})
            c2 = await mk(); await c2.add_init_script(smoke.NO_TITLE_JS)
            await c2.route('https://static.line-scdn.net/**', lambda r: r.abort())
            await c2.add_init_script("if(!sessionStorage.getItem('smoke')){localStorage.setItem('uchinoko-biyori:v1', %s);sessionStorage.setItem('smoke','1')}" % json.dumps(json.dumps(st)))
            l = await c2.new_page(); l.on('pageerror', lambda e: errs.append(f'LINE版: {e}'))
            await l.goto(f'http://127.0.0.1:{p_line}/{sub}'); await ready(l)
            a_line = await l.evaluate(ART_JS)
            if a_line['look'] != want: ng('LINE版の 子の みためが オーナーの 子で ない：', a_line['look'][:160])
            # 3. 2D
            bad2 = [k for k in ('front', 'side', 'back') if a_try[k] != a_line[k]]
            if bad2: ng('2D の 絵が ためし版と LINE版で ちがう：', bad2)
            else: print('3. 2D の 絵（正面・よこ・うしろ）：ためし版と LINE版で 同じ', a_try['front'])
            # 4. 3D
            for pg in (t, l):
                await pg.evaluate(NO_WEAR_JS); await on3d(pg); await pg.evaluate(NO_WEAR_JS); await pg.wait_for_timeout(300)
            f_try, f_line = await t.evaluate(FINGER_JS), await l.evaluate(FINGER_JS)
            if not f_try or not f_line or f_try != f_line: ng('3D の うちのこの 形が ためし版と LINE版で ちがう：', brief(f_try), brief(f_line), differ(f_try, f_line))
            else: print(f'4. 3D の うちのこ（メッシュ {f_try["meshes"]}・頂点 {f_try["verts"]}）：ためし版と LINE版で 同じ 形と 色 {f_try["hash"][:16]}…')
            # 5. 指紋が きいて いるか（種類を かえると かわる）
            await t.select_option('.trybar select', 'shiba'); await t.wait_for_timeout(1200)
            await t.evaluate(NO_WEAR_JS); await t.wait_for_timeout(400)
            f2 = await t.evaluate(FINGER_JS)
            if not f2 or not f_try or f2['hash'] == f_try['hash']: ng('種類を かえても 3D の 指紋が かわらない（たしかめが きいて いない）：', brief(f2))
            else: print('5. 種類を しばに かえると 指紋が かわる（たしかめは きいて いる）')
            # 6. アプリは みためを かえずに 3D へ わたして いるか
            f_lib = await l.evaluate(FINGER_JS, {'look': own['look']})
            if not f_lib or not f_line or f_lib != f_line: ng('アプリ（LINE版）の 3D の うちのこが、3D の 部品に オーナーの 子の みためを じかに わたして 作った 形と ちがう（js_room3d.js が みためを かえて いる？）：', brief(f_line), brief(f_lib), differ(f_line, f_lib))
            else: print('6. アプリ（LINE版）の 3D の うちのこ ＝ 3D の 部品に オーナーの 子の みためを じかに わたして 作った 形（アプリは みためを かえずに わたして いる）')
            # 7. 前の 版の セーブ（見本の 子・3D に した まま）が のこって いる 端末で、この 版を はじめて ひらく
            old = json.loads(json.dumps(T.SEED)); ms = int(time.time() * 1000)   # try.py が はじめに 入れる 見本の 子（前の 版でも 同じ 形）
            old['stats']['love'] = sum(20 + (lv - 1) * 5 for lv in range(1, 12)); old['last'] = old['updated'] = ms; old['created'] = ms - 10 * 86400000
            c3 = await mk(); await c3.add_init_script(smoke.NO_TITLE_JS)
            await c3.add_init_script("if(!sessionStorage.getItem('smoke')){localStorage.setItem('uchinoko-biyori:v1', %s);localStorage.setItem('uchinoko-biyori:room3d','1');localStorage.setItem('uchinoko-biyori:room3d-hint','2');localStorage.setItem('uchinoko-biyori:room3d-gl','1');sessionStorage.setItem('smoke','1')}" % json.dumps(json.dumps(old)))
            r = await c3.new_page(); r.on('pageerror', lambda e: errs.append(f'ためし版（前の セーブ）: {e}'))
            await r.goto(f'http://127.0.0.1:{p_try}/'); await ready(r)
            await smoke.poll(r, tag_js, 8000)
            await r.wait_for_timeout(600); await ready(r)
            a_old = await r.evaluate(ART_JS)
            wear = await r.evaluate("() => JSON.stringify([S.pet.wear.head, S.pet.wear.face, S.pet.wear.neck])")
            sel = await r.evaluate("() => { const s = document.querySelector('.trybar select'); return s ? s.value : null; }")
            await smoke.poll(r, "() => Room3D.on", 40000)
            await r.evaluate(NO_WEAR_JS); await r.wait_for_timeout(400)
            f_old = await r.evaluate(FINGER_JS)
            if a_old['look'] != want or a_old['name'] != 'だいず' or sel != '@own' or wear != '["beret_red",null,"scarf_tri"]' or not f_old or f_old != f_try:
                ng('前の 版の セーブが のこって いる 端末で ひらいた ときの 子が オーナーの 子で ない／3D の 形が ちがう：', a_old['name'], sel, wear, brief(f_old), differ(f_old, f_try), a_old['look'][:120])
            else: print('7. 前の 版の セーブ（見本の 子・3D の まま）が のこって いても：はじめて ひらくと', a_old['name'], '（きせかえは そのまま', wear, '）・3D の 形も 同じ')
            # 8. オーナーが みためを かえる 前の 版で オーナーの 子（前の みため）を 見て いた 端末（しるし '1'・3D の まま）で、この 版を ひらく
            prev = [o for o in looks[1:] if o['name'].startswith('daizu before')]
            if not prev: print('8. 前の みための オーナーの 子（looks.json の「daizu before …」）は ない＝とばす')
            else:
                was = json.loads(json.dumps(old)); was['pet'].update({'name': 'だいず', 'look': prev[-1]['look'], 'colorName': 'クリーム'})
                c4 = await mk(); await c4.add_init_script(smoke.NO_TITLE_JS)
                await c4.add_init_script("if(!sessionStorage.getItem('smoke')){localStorage.setItem('uchinoko-biyori:v1', %s);localStorage.setItem('uchinoko-biyori:try-own','1');localStorage.setItem('uchinoko-biyori:room3d','1');localStorage.setItem('uchinoko-biyori:room3d-hint','2');localStorage.setItem('uchinoko-biyori:room3d-gl','1');sessionStorage.setItem('smoke','1')}" % json.dumps(json.dumps(was)))
                q = await c4.new_page(); q.on('pageerror', lambda e: errs.append(f'ためし版（前の みため）: {e}'))
                await q.goto(f'http://127.0.0.1:{p_try}/'); await ready(q)
                await smoke.poll(q, tag_js, 8000)
                await q.wait_for_timeout(600); await ready(q)
                a_was = await q.evaluate(ART_JS)
                wear = await q.evaluate("() => JSON.stringify([S.pet.wear.head, S.pet.wear.face, S.pet.wear.neck])")
                sel = await q.evaluate("() => { const s = document.querySelector('.trybar select'); return s ? s.value : null; }")
                await smoke.poll(q, "() => Room3D.on", 40000)
                await q.evaluate(NO_WEAR_JS); await q.wait_for_timeout(400)
                f_was = await q.evaluate(FINGER_JS)
                same_look = await q.evaluate('o => JSON.stringify(normalizeLook(o))', prev[-1]['look']) == want
                if same_look: ng('looks.json の「daizu before …」が いまの みためと 同じ（たしかめが きいて いない）')
                elif a_was['look'] != want or a_was['name'] != 'だいず' or sel != '@own' or wear != '["beret_red",null,"scarf_tri"]' or not f_was or f_was != f_try or a_was['front'] != a_try['front']:
                    ng('前の みための オーナーの 子が のこって いる 端末で ひらいた ときに、いまの みために そろわない：', a_was['name'], sel, wear, brief(f_was), differ(f_was, f_try), a_was['look'][:160])
                else: print('8. 前の みための オーナーの 子（', prev[-1]['name'], '・しるし 1・3D の まま）が のこって いても：ひらくと いまの みために そろう（2D の 絵・3D の 形も 同じ）')
            await b.close()
    finally:
        h_try.shutdown(); h_line.shutdown(); shutil.rmtree(tmp, ignore_errors=True)
    if errs: ng('ページの エラー：', errs[:6])
    print('NG %d：ためし版と アプリの 絵が そろって いない' % len(fails) if fails else 'all ok：ためし版で オーナーの 子に 出る 絵は、アプリ（LINE版）で 同じ みための 子に 出る 絵と 同じ')
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    asyncio.run(main())
