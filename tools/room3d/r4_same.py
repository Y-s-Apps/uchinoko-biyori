#!/usr/bin/env python3
"""ポメラニアンの 3D が r4（だんかい 2 まで＝main a519cc4。オーナーが 見て よいと 言った 形）の ままかを、ある みためで 54まい くらべる（1px。2026-12-04）。

  python3 tools/room3d/r4_same.py [みための JSON の ファイル] [場面の 名前の はじめ, …] [--out 名前]
    みためを 書かなければ tools/room3d/looks.json の 1こめ＝オーナーの 子 だいず 本人の みため（5分ほど。r4 の 絵は 前に 描いた ものを つかう）
    れい：python3 tools/room3d/r4_same.py                      だいず 本人の みためで 54まい
          python3 tools/room3d/r4_same.py look.json st,pose     その みためで きせかえと 体勢だけ

わけ：だんかい 3（r5）で 3D の うちのこを みため look から 作る 形に した とき、だいず（写真の 読みとりで 立ち耳・まいた しっぽ）の 3D が
ことわりなく かわった。r6 で「ポメラニアンは 耳・毛・しっぽ・足の 値に かかわらず r4 の 形」に もどした＝その たしかめ。
ふだんの 見はりは tools/room3d/same.py --ref origin/main --breeds --looks（出て いる 版と）。これは「r4 の 形の まま」を じかに 見る とき。

r4 の src/ は いまの 道具で まとめられない（ファイルの ならびが ちがう）ので、r4 は その 版の 道具で 描く。その 道具に 足す もの（絵の 形は さわらない）：
  ・見本の 子（LOOK）を くらべる みために さしかえる（r4 の 道具は --look を 知らない）
  ・ばらつきと とけいを とめる 行（いまの view.html と 同じ もの。耳ぴくの 間は「なんこま目か」だけで きまる）
  ・--walk（あるかせる。いまの view.html・view.py と 同じ 1行ずつ）
いまの 版は いまの 道具の --look。ちがえば 終了コード 1 と smoke-out/room3d-same/<名前>/now/NAME.diff.png。
3D は SwiftShader（重い）＝smoke.py の 3D の ためし・view.py・same.py・try_check.py と 同時に 走らせない。"""
import hashlib, json, os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import same

R4 = 'a519cc4'   # r4 の うちのこの 3D が 入って いる main の コミット
argv = sys.argv[1:]
name = 'r4-vs-now'
if '--out' in argv: k = argv.index('--out'); name = argv[k + 1]; del argv[k:k + 2]
src = argv[0] if argv else None
raw = json.load(open(src, encoding='utf-8')) if src else json.load(open(os.path.join(HERE, 'looks.json'), encoding='utf-8'))[0]['look']
look = json.dumps(raw, ensure_ascii=False)
if not (raw.get('species') == 'dog' and raw.get('breedId') == 'pomeranian'): sys.exit('r4 の 3D は ポメラニアン だけ（ほかの 種類の 3D は r5 から）')
only = [x for x in (argv[1].split(',') if len(argv) > 1 else []) if x]
todo = [s for s in same.scenes() if not only or any(s[0] == x or s[0].startswith(x + '-') for x in only)]
sha = same.git('rev-parse', '--verify', R4 + '^{commit}').decode().strip()
out = os.path.join(same.OUT, name)
ref_dir, now_dir = os.path.join(out, 'r4'), os.path.join(out, 'now')
now_tree = same.make_tree(None, False)          # いまの ファイルは 先に 写す（走らせて いる あいだに かえても くらべる ものは かわらない）
ref_tree = same.make_tree(sha, True)


def sub1(s, old, new, what):
    assert s.count(old) == 1, f'r4 の 道具に「{what}」が {s.count(old)} こ'
    return s.replace(old, new)


cur = open(os.path.join(same.ROOT, 'tools', 'room3d', 'view.html'), encoding='utf-8').read().split('\n')
pick = lambda head: [l for l in cur if l.startswith(head)]
rand = pick('let rseed = 1, fno = 0, fk = -1;') + pick('const mix32 = ') + pick('Math.random = () => { if (fk >= 0)') + pick('const frameRand = ') + pick('{ const D0 = Date, fixed')
walk = pick('    if (o.walk && !started){')
assert len(rand) == 5 and len(walk) == 1, (rand, walk)   # いまの view.html の その 行の 形を かえたら ここも
p = os.path.join(ref_tree, 'tools', 'room3d', 'view.html')
s = open(p, encoding='utf-8').read()
s, n = re.subn(r"const LOOK = normalizeLook\(\{.*?\}\);", lambda m: '\n'.join(rand) + '\nconst LOOK = normalizeLook(' + look + ');', s, count=1)
assert n == 1, 'r4 の view.html に LOOK が ない'
s = sub1(s, "  cv = document.createElement('canvas');\n  api = lib.create({ canvas:cv });\n", "  rseed = 1; fno = 0;\n  cv = document.createElement('canvas');\n  api = frameRand(lib.create({ canvas:cv }));\n", 'make')
s = sub1(s, "  const tick = dt => {\n    if (o.trick && !started){", "  const tick = dt => {\n" + walk[0] + "\n    if (o.trick && !started){", 'tick')
open(p, 'w', encoding='utf-8').write(s)
p = os.path.join(ref_tree, 'tools', 'room3d', 'view.py')
s = open(p, encoding='utf-8').read()
s = sub1(s, "'decor', 'hd', 't')", "'decor', 'hd', 't', 'walk')", 'FLAGS')
s = sub1(s, "            for key in ('d', 'ty', 'back', 'end'):\n                if key in opt: o[key] = float(opt[key])\n",
         "            for key in ('d', 'ty', 'back', 'end'):\n                if key in opt: o[key] = float(opt[key])\n            if 'walk' in opt: o['walk'] = [float(x) for x in opt['walk'].split(',')]\n", 'walk')
open(p, 'w', encoding='utf-8').write(s)
print('r4', sha[:12], '・場面', len(todo), '・みため', look[:90], flush=True)
# r4 の 絵：道具（なおした view.html・view.py）・みため・場面が 同じなら 前に 描いた ものを つかう
key = hashlib.sha256((repr(todo) + look + open(os.path.join(ref_tree, 'tools', 'room3d', 'view.html'), encoding='utf-8').read() + s).encode()).hexdigest()
key_file = os.path.join(ref_dir, 'key.txt')
have = os.path.isdir(ref_dir) and len([f for f in os.listdir(ref_dir) if f.endswith('.png')])
if have and os.path.exists(key_file) and open(key_file).read().strip() == key:
    print(f'  r4 の 絵は 前に 描いた もの（{have}まい）', flush=True); bad = []
else:
    if os.path.exists(key_file): os.remove(key_file)
    bad = same.capture(ref_tree, todo, '', ref_dir, 'r4')
    if not bad: open(key_file, 'w').write(key + '\n')
bad = bad + same.capture(now_tree, todo, '', now_dir, 'いま', look)
for t in (ref_tree, now_tree): shutil.rmtree(t, ignore_errors=True)
a = sorted(f for f in os.listdir(ref_dir) if f.endswith('.png'))
b = sorted(f for f in os.listdir(now_dir) if f.endswith('.png') and not f.endswith('.diff.png'))
same_n, ng = 0, len(bad)
for f in sorted(set(a) | set(b)):
    if f not in a or f not in b: ng += 1; print('NG：かたほうに ない', f); continue
    why = same.differ(os.path.join(ref_dir, f), os.path.join(now_dir, f), os.path.join(now_dir, f[:-4] + '.diff.png'))
    if why: ng += 1; print('NG：ちがう', f, why)
    else: same_n += 1
print(f'{len(b)} まい・同じ {same_n}・NG {ng}（描けなかった 場面 {bad}）　{out}')
sys.exit(1 if ng else 0)
