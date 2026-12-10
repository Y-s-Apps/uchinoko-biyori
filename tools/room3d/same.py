#!/usr/bin/env python3
"""3D の うちのこの 絵が 前の 版と 同じかを 1px で くらべる（2026-12-04 だんかい 3。docs/ROOM3D_DESIGN.md 9章）。

きまり「すでに 見せた 子の 3D の 見た目は かえない」を 確かめる 道具。src/room3d/pet/・director.js を かえたら 走らせる。
**くらべるのは 種類の 見本だけでは ない**（2026-12-04）：種類の 見本と ちがう みため（写真から 作った 子＝だいず も そう）は --looks・--look で くらべる。
見本の ポメラニアンだけを くらべて「だいずは かわって いない」と 言って しまった（だいずは 耳が 立ち耳の みためで、3D の 形が かわって いた）。
「かわって いない」と 言えるのは、ここで くらべた みため・場面だけ。
くらべる 版（--ref。既定は HEAD）の src/ と いまの src/ を べつべつの 入れものに 写し、同じ 道具（いまの tools/room3d/view.py・view.html・
build_room3d.mjs）で 同じ 場面を 描いて、1画素でも ちがえば しらせる。2つ とも この 端末の 同じ Chromium（SwiftShader）で 描くので、
端末や ブラウザが かわっても くらべられる（絵の ばらつきと とけいは view.html が とめて いる）。

  python3 tools/room3d/same.py                      # HEAD と くらべる（見本の 子＝クリームの ポメラニアンの 54まい。10分ほど）
  python3 tools/room3d/same.py --ref main           # くらべる 版（git の コミット）
  python3 tools/room3d/same.py --quick              # 7まい だけ（1分ほど。とちゅうの 目やす）
  python3 tools/room3d/same.py --only st,pose       # 名前の はじめで しぼる（st・pose・expr・tr・g・to・walk・br）
  python3 tools/room3d/same.py --breed shiba        # 見本の 子の かわりに その 種類で（同じ 場面）
  python3 tools/room3d/same.py --breeds             # 41種を ならべた 絵（br-*）も くらべる（種類・みための 値を 足した ときに）
  python3 tools/room3d/same.py --looks              # 種類の 見本に ない みため（tools/room3d/looks.json）を ならべた 絵（lk-*）も くらべる＝**pet/ を かえたら かならず**
  python3 tools/room3d/same.py --looks FILE         # その JSON の みためで（[{ "name":…, "look":{…} }, …]）
  python3 tools/room3d/same.py --look @FILE         # 見本の 子の かわりに その みため（JSON か @ファイル）で 同じ 54 場面
  python3 tools/room3d/same.py --changed tr-roll    # 見た目を かえる つもりの 絵（ちがっても NG に しない。diff の 絵を 目で 見る）。.png まで 書けば その 1まい だけ（lk-sit.png）
  python3 tools/room3d/same.py --ref-tools          # くらべる 版は その 版の 道具で 描く（いまの 道具で その 版の src/ を まとめられない とき）
  python3 tools/room3d/same.py --keep               # 写した 入れものを のこす（場所を 出す）

場面：きせかえ なし（6つの むき）・きせかえ 52こを 1つずつ・あたま／かお／くびの 組み合わせ 4つ・体勢 11・表情 4・げい 12・しぐさ 11・
      体勢の うつりかわり 5・あるく 2（うごきは 時間の じゅんに ならべた 絵）。
絵は smoke-out/room3d-same/<くらべる 版の SHA>/ と smoke-out/room3d-same/now/（ちがう 絵は now/ に NAME.diff.png＝ちがう 画素が 白）。
くらべる 版の 絵は、場面と 道具が 同じなら つぎも つかう（描きなおさない）。
ちがい・足りない 絵・描けなかった 場面が 1つでも あれば 終了コード 1。

**くらべた しるし**（smoke-out/room3d-same/ok.json）：ぜんぶの 場面（--quick・--only・--breed・--look なし）を --breeds --looks つきで くらべて NG が 0 なら、
くらべた src/room3d/ の 中身の ハッシュ・くらべた 版・くらべた みための 表（looks.json）の ハッシュ・かえる つもりの 絵（--changed）を 書く。
tools/smoke.py は、src/room3d/ が 出て いる 版（origin/main）と ちがうのに この しるしが ない（中身が ちがう・くらべた 版が ちがう・みための 表が ちがう）と
ページエラーに 数える＝**くらべずに 出せない**。
  python3 tools/room3d/same.py --ref origin/main --breeds --looks        # 出す 前の 形（15分ほど）

必要なもの：pip install playwright pillow（Chromium）・cd tools/run && npm install。
3D は SwiftShader で 描く（重い）＝tools/smoke.py の 3D の ためし・view.py と 同時に 走らせない。走らせて いる あいだ src/room3d/ を かえない。"""
import argparse, hashlib, json, os, shutil, subprocess, sys, tempfile, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(ROOT, 'smoke-out', 'room3d-same')
TOOLS = ['tools/smoke.py', 'tools/room3d/view.py', 'tools/room3d/view.html', 'tools/room3d/build_room3d.mjs']   # 絵を 描く 道具（これが かわると 絵が かわる かもしれない）
LOOKS = os.path.join(HERE, 'looks.json')   # 種類の 見本に ない みため（はじめの 8こは ポメラニアン＝1まい目の 7こと 2まい目の 1こめ。2026-12-10 に だいずの 前の みためを 足した）
STAMP = os.path.join(OUT, 'ok.json')       # くらべた しるし（tools/smoke.py が 見る）


def src_hash(root=ROOT):
    """src/room3d/ の 中身（ファイルの 名前と 中身 ぜんぶ）の ハッシュ。「この 中身の 絵を くらべたか」の しるしに つかう"""
    base, h, files = os.path.join(root, 'src', 'room3d'), hashlib.sha256(), []
    for d, _, names in os.walk(base):
        files += [os.path.join(d, n) for n in names]
    for f in sorted(files):
        h.update(os.path.relpath(f, base).replace(os.sep, '/').encode() + b'\0')
        h.update(open(f, 'rb').read() + b'\0')
    return h.hexdigest()


def looks_hash(path=LOOKS):
    """くらべる みための 表（looks.json）の 中身の ハッシュ。しるしに 入れる＝表を かえたら（オーナーの 子の みためを 直した・足した・へらした）くらべなおす"""
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()


def scenes(breeds=False, looks=''):
    """場面の 表：[名前, view.py に わたす ことば…]。名前の はじめ（st・pose…）で しぼれる。looks＝みための JSON の ファイル（lk-* の 場面を 足す）"""
    L = [['st-none', 'none', '--views', 'front,q,side,back,top,low', '--size', '260'],
         ['st-wear', '--size', '170', '--per', '13'],
         ['st-c1', '--combo', 'beanie_stripe', 'glasses_brown', 'bell_blue', '--size', '240'],
         ['st-c2', '--combo', 'crown', 'shades_heart', 'bandana_red', '--size', '240'],
         ['st-c3', '--combo', 'straw', 'lei', '--size', '240'],
         ['st-c4', '--combo', 'scarf_tri', 'ribbon_pink', '--size', '240']]
    for p in ('sit', 'stand', 'down', 'sleep', 'beg', 'side', 'bow', 'bsit', 'bup', 'bdown', 'cheer'):
        L.append([f'pose-{p}', 'none', 'scarf_tri', '--pose', p, '--size', '200'])
    for e in ('happy', 'sad', 'eat', 'sleep'):
        L.append([f'expr-{e}', 'none', '--expr', e, '--size', '200'])
    for t, end in (('sit', 1.1), ('paw', 1.6), ('down', 1.5), ('spin', 1), ('bigjump', .9), ('high', 1.6), ('roll', 1.3), ('bow', 1.4), ('dance', 1.8), ('bang', 2.2),
                   ('stretch', 1.6), ('punch', 1.5)):
        L.append([f'tr-{t}', 'scarf_tri', '--trick', t, '--span', f'0:{end:g}:8'])
    for g, end in (('ear', .75), ('look', 1.8), ('yawn', 1.6), ('shake', .8), ('scratch', 1.7), ('tailup', 1.4), ('pant', 1.6), ('lick', 1), ('stretch', 1.9), ('sniff', 1.6),
                   ('lookup', 1.3)):
        L.append([f'g-{g}', '--gest', g, '--span', f'0:{end:g}:7'])
    L += [['to-down', 'scarf_tri', '--pose', 'sit', '--to', 'down', '--back', '1.5', '--times', '0,.2,.5,1,1.6,2,2.6'],
          ['to-stand', 'scarf_tri', '--pose', 'sit', '--to', 'stand', '--back', '1.2', '--times', '0,.2,.5,1,1.4,1.8,2.4'],
          ['to-side', 'scarf_tri', '--pose', 'sit', '--to', 'side', '--back', '2.2', '--times', '0,.2,.5,1,2,2.3,2.8,3.4'],
          ['to-beg', 'scarf_tri', '--pose', 'sit', '--to', 'beg', '--back', '1.4', '--times', '0,.2,.5,1,1.5,1.8,2.4'],
          ['to-sleep', '--pose', 'sit', '--to', 'sleep', '--back', '1.6', '--times', '0,.3,.8,1.5,1.9,2.6'],
          ['walk-a', 'scarf_tri', '--pose', 'stand', '--walk', '0,1.6,2', '--span', '0:2.6:10', '--d', '9'],
          ['walk-b', '--walk', '1.2,-1,1.6', '--span', '0:2.4:9', '--d', '9']]
    if breeds:
        L += [['br-stand', '--breeds', 'all', '--views', 'front,q,side,back', '--size', '180', '--per', '7'],
              ['br-sit', '--breeds', 'all', '--views', 'front,camq,back', '--size', '180', '--per', '7', '--pose', 'sit', 'bandana_red']]
    if looks:
        # 種類の 見本に ない みため：1行 ＝ 1つの みため（左＝2D の 絵・右＝3D）。立つ／すわって しょんぼり（耳・まゆが うごく）＋くびの きせかえ
        L += [['lk-stand', '--looks', looks, '--views', 'front,q,side,back', '--size', '180', '--per', '7'],
              ['lk-sit', '--looks', looks, '--views', 'front,cam,camq,back', '--size', '180', '--per', '7', '--pose', 'sit', '--expr', 'sad', 'scarf_tri']]
    return L


QUICK = ('st-none', 'st-c1', 'pose-sit', 'pose-stand', 'tr-roll', 'g-scratch', 'walk-a')


def git(*a):
    return subprocess.run(['git', '-C', ROOT, *a], check=True, capture_output=True).stdout


def make_tree(ref, ref_tools):
    """src/ と 道具を 新しい 入れものに 写す。ref が None なら いまの ファイル、そうで なければ その コミットの src/（道具は いまの もの。ref_tools なら その 版の もの）"""
    t = tempfile.mkdtemp(prefix='uchinoko-same-')
    if ref is None:
        shutil.copytree(os.path.join(ROOT, 'src'), os.path.join(t, 'src'), ignore=shutil.ignore_patterns('out'))
    else:
        paths = ['src'] + (TOOLS if ref_tools else [])
        tar = subprocess.run(['git', '-C', ROOT, 'archive', ref, *paths], check=True, capture_output=True).stdout
        subprocess.run(['tar', '-x', '-C', t], input=tar, check=True)
    if ref is None or not ref_tools:
        for f in TOOLS:
            os.makedirs(os.path.dirname(os.path.join(t, f)), exist_ok=True)
            shutil.copy(os.path.join(ROOT, f), os.path.join(t, f))
    os.makedirs(os.path.join(t, 'tools', 'run'), exist_ok=True)
    os.symlink(os.path.join(ROOT, 'tools', 'run', 'node_modules'), os.path.join(t, 'tools', 'run', 'node_modules'))   # Three.js・esbuild は この リポジトリの もの
    return t


def capture(tree, todo, breed, dest, label, look=''):
    """入れもの tree で 場面を 1つずつ 描いて、PNG を dest へ うつす。描けなかった 場面の 名前を 返す。look＝見本の 子の かわりの みため（view.py の --look）"""
    os.makedirs(dest, exist_ok=True)
    for f in os.listdir(dest):
        if f.endswith('.png'): os.remove(os.path.join(dest, f))
    view, shots, bad, t0 = os.path.join(tree, 'tools', 'room3d', 'view.py'), os.path.join(tree, 'smoke-out', 'room3d-view'), [], time.time()
    for k, sc in enumerate(todo):
        sheet = '--breeds' in sc or '--looks' in sc   # ならべた 絵は その 行の みためで 描く
        a = list(sc) + (['--breed', breed] if breed and not sheet else []) + (['--look', look] if look and not sheet else [])
        r = subprocess.run([sys.executable, '-u', view, *a], cwd=tree, capture_output=True, text=True)
        if r.returncode:
            bad.append(sc[0])
            print(f'  {label}：{sc[0]} を 描けませんでした\n    ' + '\n    '.join((r.stdout + r.stderr).strip().splitlines()[-6:]), flush=True)
        if os.path.isdir(shots):
            for f in sorted(os.listdir(shots)):
                if f.endswith('.png'): shutil.move(os.path.join(shots, f), os.path.join(dest, f))
        print(f'  {label} {k + 1}/{len(todo)} {sc[0]}（{time.time() - t0:.0f}秒）', flush=True)
    return bad


def differ(pa, pb, save):
    """2まいの PNG を 1画素ずつ くらべる。同じなら None、ちがえば わけの 文字列（ちがう 画素を 白く した 絵を save に）"""
    from PIL import Image, ImageChops
    a, b = Image.open(pa).convert('RGB'), Image.open(pb).convert('RGB')
    if a.size != b.size: return f'大きさが ちがう {a.size} → {b.size}'
    d = ImageChops.difference(a, b)
    box = d.getbbox()
    if not box: return None
    r, g, bl = d.split()
    m = ImageChops.lighter(ImageChops.lighter(r, g), bl)
    n = sum(m.histogram()[1:])
    m.point(lambda v: 255 if v else 0).save(save)
    return f'{n} 画素（いちばん 大きい 差 {m.getextrema()[1]}）x {box[0]}..{box[2] - 1} y {box[1]}..{box[3] - 1}'


def main():
    ap = argparse.ArgumentParser(description='3D の うちのこの 絵が 前の 版と 同じかを 1px で くらべる')
    ap.add_argument('--ref', default='HEAD', help='くらべる 版（git の コミット。既定 HEAD）')
    ap.add_argument('--only', default='', help='名前の はじめで しぼる（, で 区切る。st,pose など）')
    ap.add_argument('--quick', action='store_true', help='7まい だけ')
    ap.add_argument('--breed', default='', help='見本の 子の かわりに その 種類で')
    ap.add_argument('--breeds', action='store_true', help='41種を ならべた 絵（br-*）も')
    ap.add_argument('--looks', nargs='?', const=LOOKS, default='', help='種類の 見本に ない みためを ならべた 絵（lk-*）も。FILE を 書かなければ tools/room3d/looks.json')
    ap.add_argument('--look', default='', help='見本の 子の かわりに その みため（JSON か @ファイル）で')
    ap.add_argument('--changed', default='', help='見た目を かえる つもりの 絵（名前の はじめ。ちがっても NG に しない）')
    ap.add_argument('--ref-tools', action='store_true', help='くらべる 版は その 版の 道具で 描く')
    ap.add_argument('--keep', action='store_true', help='写した 入れものを のこす')
    o = ap.parse_args()
    if not os.path.isdir(os.path.join(ROOT, 'tools', 'run', 'node_modules', 'three')): sys.exit('three・esbuild が ありません：cd tools/run && npm install')
    try: sha = git('rev-parse', '--verify', o.ref + '^{commit}').decode().strip()
    except subprocess.CalledProcessError: sys.exit(f'しらない コミット：{o.ref}')
    only = [x for x in o.only.split(',') if x]
    if o.breed and o.look: sys.exit('--breed と --look は どちらか 1つ')
    looks = os.path.abspath(o.looks) if o.looks else ''
    if looks and not os.path.isfile(looks): sys.exit(f'みための ファイルが ありません：{looks}')
    looks_h = looks_hash(looks) if looks else ''   # 走らせる 前の 中身（とちゅうで かわったら しるしを 書かない）
    look = o.look
    if look.startswith('@'):   # ファイルは 中身に して わたす（写した 入れものからも 同じ みため）
        try: look = open(look[1:], encoding='utf-8').read().strip()
        except OSError as e: sys.exit(f'--look が 読めません：{e}')
    todo = [s for s in scenes(o.breeds, looks) if (not o.quick or s[0] in QUICK or looks and s[0].startswith('lk-')) and (not only or any(s[0] == x or s[0].startswith(x + '-') for x in only))]
    if not todo: sys.exit('場面が ありません（--only の 名前：st・pose・expr・tr・g・to・walk・br・lk）')
    changed = [x for x in o.changed.split(',') if x]
    is_changed = lambda f: any(f == x if x.endswith('.png') else (f == x + '.png' or f.startswith(x + '-') or f.startswith(x + '.')) for x in changed)

    # くらべる 版の 絵：場面・種類・道具が 同じなら 前に 描いた ものを つかう
    h = hashlib.sha256(repr((todo, o.breed, o.ref_tools, look)).encode())
    for f in ([] if o.ref_tools else TOOLS): h.update(open(os.path.join(ROOT, f), 'rb').read())
    if looks: h.update(open(looks, 'rb').read())
    tag = ('-' + o.breed if o.breed else '') + ('-look' + hashlib.sha256(look.encode()).hexdigest()[:8] if look else '')
    key, ref_dir, now_dir = h.hexdigest(), os.path.join(OUT, sha[:12] + tag), os.path.join(OUT, 'now')
    key_file, trees, fails = os.path.join(ref_dir, 'key.txt'), [], 0
    print(f'くらべる 版：{o.ref}（{sha[:12]}）・場面 {len(todo)}' + (f'・種類 {o.breed}' if o.breed else '') + (f'・みため {look[:80]}' if look else ''), flush=True)
    try:
        if os.path.exists(key_file) and open(key_file).read().strip() == key:
            print(f'  くらべる 版の 絵は 前に 描いた もの（{ref_dir}）', flush=True)
        else:
            if os.path.exists(key_file): os.remove(key_file)
            trees.append(make_tree(sha, o.ref_tools))
            bad = capture(trees[-1], todo, o.breed, ref_dir, 'くらべる 版', look)
            if bad: fails += len(bad); print(f'NG：くらべる 版で 描けなかった 場面 {bad}（いまの 道具で まとめられない 版なら --ref-tools）')
            else: open(key_file, 'w').write(key + '\n')
        trees.append(make_tree(None, False))
        now_hash = src_hash(trees[-1])   # 描いた 中身（写した 入れもの）の ハッシュ
        bad = capture(trees[-1], todo, o.breed, now_dir, 'いま', look)
        if bad: fails += len(bad); print(f'NG：いまの 版で 描けなかった 場面 {bad}')
    finally:
        for t in trees:
            if o.keep: print('入れもの：', t)
            else: shutil.rmtree(t, ignore_errors=True)

    ref_png = sorted(f for f in os.listdir(ref_dir) if f.endswith('.png'))
    now_png = sorted(f for f in os.listdir(now_dir) if f.endswith('.png') and not f.endswith('.diff.png'))
    same, meant, meant_files = 0, 0, []
    for f in sorted(set(ref_png) | set(now_png)):
        if f not in now_png: fails += 1; print(f'NG：いまの 版に ない 絵 {f}'); continue
        if f not in ref_png: fails += 1; print(f'NG：くらべる 版に ない 絵 {f}'); continue
        why = differ(os.path.join(ref_dir, f), os.path.join(now_dir, f), os.path.join(now_dir, f[:-4] + '.diff.png'))
        if not why: same += 1
        elif is_changed(f): meant += 1; meant_files.append(f); print(f'かえる つもりの 絵 {f}：{why}')
        else: fails += 1; print(f'NG：ちがう {f}：{why}')
    print(f'{len(now_png)} まい・同じ {same}' + (f'・かえる つもり {meant}' if meant else '') + f'・NG {fails}　（{ref_dir} ／ {now_dir}）')
    # くらべた しるし：ぜんぶの 場面を 種類（--breeds）と 見本に ない みため（--looks。既定の looks.json）つきで くらべて NG が 0 の ときだけ
    whole = not o.quick and not only and not o.breed and not look and o.breeds and looks == os.path.abspath(LOOKS)
    if whole and not fails and looks_hash(looks) != looks_h:
        print('NG：走らせて いる あいだに みための 表（looks.json）が かわりました。もう いちど'); fails += 1
    if whole and not fails:
        with open(STAMP, 'w', encoding='utf-8') as f:
            json.dump({'hash': now_hash, 'ref': sha, 'looks': looks_h, 'pictures': len(now_png), 'same': same, 'meant': meant_files, 'time': time.strftime('%Y-%m-%d %H:%M:%S')}, f, ensure_ascii=False)
        print(f'くらべた しるしを 書きました（{STAMP}）' + (f'：かえる つもりの 絵 {meant_files}＝前と 後の 絵を オーナーに 見せて OK を もらった もの だけ' if meant_files else ''))
    elif whole and os.path.exists(STAMP): os.remove(STAMP)
    elif not fails: print('（しるしは 書きません：出す 前は --ref origin/main --breeds --looks で ぜんぶの 場面を）')
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
