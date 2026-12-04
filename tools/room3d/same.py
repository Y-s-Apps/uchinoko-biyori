#!/usr/bin/env python3
"""3D の うちのこの 絵が 前の 版と 同じかを 1px で くらべる（2026-12-04 だんかい 3。docs/ROOM3D_DESIGN.md 9章）。

きまり「だいず（クリームの ポメラニアン）の 3D の 見た目は かえない」を 確かめる 道具。src/room3d/pet/・director.js を かえたら 走らせる。
くらべる 版（--ref。既定は HEAD）の src/ と いまの src/ を べつべつの 入れものに 写し、同じ 道具（いまの tools/room3d/view.py・view.html・
build_room3d.mjs）で 同じ 場面を 描いて、1画素でも ちがえば しらせる。2つ とも この 端末の 同じ Chromium（SwiftShader）で 描くので、
端末や ブラウザが かわっても くらべられる（絵の ばらつきと とけいは view.html が とめて いる）。

  python3 tools/room3d/same.py                      # HEAD と くらべる（見本の 子＝クリームの ポメラニアンの 54まい。10分ほど）
  python3 tools/room3d/same.py --ref main           # くらべる 版（git の コミット）
  python3 tools/room3d/same.py --quick              # 7まい だけ（1分ほど。とちゅうの 目やす）
  python3 tools/room3d/same.py --only st,pose       # 名前の はじめで しぼる（st・pose・expr・tr・g・to・walk・br）
  python3 tools/room3d/same.py --breed shiba        # 見本の 子の かわりに その 種類で（同じ 場面）
  python3 tools/room3d/same.py --breeds             # 41種を ならべた 絵（br-*）も くらべる（種類・みための 値を 足した ときに）
  python3 tools/room3d/same.py --changed tr-roll    # 見た目を かえる つもりの 絵（ちがっても NG に しない。diff の 絵を 目で 見る）
  python3 tools/room3d/same.py --ref-tools          # くらべる 版は その 版の 道具で 描く（いまの 道具で その 版の src/ を まとめられない とき）
  python3 tools/room3d/same.py --keep               # 写した 入れものを のこす（場所を 出す）

場面：きせかえ なし（6つの むき）・きせかえ 52こを 1つずつ・あたま／かお／くびの 組み合わせ 4つ・体勢 11・表情 4・げい 12・しぐさ 11・
      体勢の うつりかわり 5・あるく 2（うごきは 時間の じゅんに ならべた 絵）。
絵は smoke-out/room3d-same/<くらべる 版の SHA>/ と smoke-out/room3d-same/now/（ちがう 絵は now/ に NAME.diff.png＝ちがう 画素が 白）。
くらべる 版の 絵は、場面と 道具が 同じなら つぎも つかう（描きなおさない）。
ちがい・足りない 絵・描けなかった 場面が 1つでも あれば 終了コード 1。

必要なもの：pip install playwright pillow（Chromium）・cd tools/run && npm install。
3D は SwiftShader で 描く（重い）＝tools/smoke.py の 3D の ためし・view.py と 同時に 走らせない。走らせて いる あいだ src/room3d/ を かえない。"""
import argparse, hashlib, os, shutil, subprocess, sys, tempfile, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(ROOT, 'smoke-out', 'room3d-same')
TOOLS = ['tools/smoke.py', 'tools/room3d/view.py', 'tools/room3d/view.html', 'tools/room3d/build_room3d.mjs']   # 絵を 描く 道具（これが かわると 絵が かわる かもしれない）


def scenes(breeds=False):
    """場面の 表：[名前, view.py に わたす ことば…]。名前の はじめ（st・pose…）で しぼれる"""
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


def capture(tree, todo, breed, dest, label):
    """入れもの tree で 場面を 1つずつ 描いて、PNG を dest へ うつす。描けなかった 場面の 名前を 返す"""
    os.makedirs(dest, exist_ok=True)
    for f in os.listdir(dest):
        if f.endswith('.png'): os.remove(os.path.join(dest, f))
    view, shots, bad, t0 = os.path.join(tree, 'tools', 'room3d', 'view.py'), os.path.join(tree, 'smoke-out', 'room3d-view'), [], time.time()
    for k, sc in enumerate(todo):
        a = list(sc) + (['--breed', breed] if breed and '--breeds' not in sc else [])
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
    ap.add_argument('--changed', default='', help='見た目を かえる つもりの 絵（名前の はじめ。ちがっても NG に しない）')
    ap.add_argument('--ref-tools', action='store_true', help='くらべる 版は その 版の 道具で 描く')
    ap.add_argument('--keep', action='store_true', help='写した 入れものを のこす')
    o = ap.parse_args()
    if not os.path.isdir(os.path.join(ROOT, 'tools', 'run', 'node_modules', 'three')): sys.exit('three・esbuild が ありません：cd tools/run && npm install')
    try: sha = git('rev-parse', '--verify', o.ref + '^{commit}').decode().strip()
    except subprocess.CalledProcessError: sys.exit(f'しらない コミット：{o.ref}')
    only = [x for x in o.only.split(',') if x]
    todo = [s for s in scenes(o.breeds) if (not o.quick or s[0] in QUICK) and (not only or any(s[0] == x or s[0].startswith(x + '-') for x in only))]
    if not todo: sys.exit('場面が ありません（--only の 名前：st・pose・expr・tr・g・to・walk・br）')
    changed = [x for x in o.changed.split(',') if x]
    is_changed = lambda f: any(f == x + '.png' or f.startswith(x + '-') or f.startswith(x + '.') for x in changed)

    # くらべる 版の 絵：場面・種類・道具が 同じなら 前に 描いた ものを つかう
    h = hashlib.sha256(repr((todo, o.breed, o.ref_tools)).encode())
    for f in ([] if o.ref_tools else TOOLS): h.update(open(os.path.join(ROOT, f), 'rb').read())
    key, ref_dir, now_dir = h.hexdigest(), os.path.join(OUT, sha[:12] + ('-' + o.breed if o.breed else '')), os.path.join(OUT, 'now')
    key_file, trees, fails = os.path.join(ref_dir, 'key.txt'), [], 0
    print(f'くらべる 版：{o.ref}（{sha[:12]}）・場面 {len(todo)}' + (f'・種類 {o.breed}' if o.breed else ''), flush=True)
    try:
        if os.path.exists(key_file) and open(key_file).read().strip() == key:
            print(f'  くらべる 版の 絵は 前に 描いた もの（{ref_dir}）', flush=True)
        else:
            if os.path.exists(key_file): os.remove(key_file)
            trees.append(make_tree(sha, o.ref_tools))
            bad = capture(trees[-1], todo, o.breed, ref_dir, 'くらべる 版')
            if bad: fails += len(bad); print(f'NG：くらべる 版で 描けなかった 場面 {bad}（いまの 道具で まとめられない 版なら --ref-tools）')
            else: open(key_file, 'w').write(key + '\n')
        trees.append(make_tree(None, False))
        bad = capture(trees[-1], todo, o.breed, now_dir, 'いま')
        if bad: fails += len(bad); print(f'NG：いまの 版で 描けなかった 場面 {bad}')
    finally:
        for t in trees:
            if o.keep: print('入れもの：', t)
            else: shutil.rmtree(t, ignore_errors=True)

    ref_png = sorted(f for f in os.listdir(ref_dir) if f.endswith('.png'))
    now_png = sorted(f for f in os.listdir(now_dir) if f.endswith('.png') and not f.endswith('.diff.png'))
    same = meant = 0
    for f in sorted(set(ref_png) | set(now_png)):
        if f not in now_png: fails += 1; print(f'NG：いまの 版に ない 絵 {f}'); continue
        if f not in ref_png: fails += 1; print(f'NG：くらべる 版に ない 絵 {f}'); continue
        why = differ(os.path.join(ref_dir, f), os.path.join(now_dir, f), os.path.join(now_dir, f[:-4] + '.diff.png'))
        if not why: same += 1
        elif is_changed(f): meant += 1; print(f'かえる つもりの 絵 {f}：{why}')
        else: fails += 1; print(f'NG：ちがう {f}：{why}')
    print(f'{len(now_png)} まい・同じ {same}' + (f'・かえる つもり {meant}' if meant else '') + f'・NG {fails}　（{ref_dir} ／ {now_dir}）')
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
