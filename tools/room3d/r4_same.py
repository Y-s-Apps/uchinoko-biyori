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

**2026-12-11 から：1px で くらべるのは、くびの きせかえ（マフラー・バンダナ・すず …）を つけた 行だけ。**
くびに なにも つけて いない ときの えりの 毛は、r4 と ちがう 形に した（頭の 下まで もり上げた＝src/room3d/pet/shape3d.js の BARE。
オーナーの 声「マフラーを外した時の首が気になるね」から）。その 行は「r4 と ちがって よい 行」と して 数える だけで、NG に しない
（その 行が 出て いる 版と 同じかは same.py --ref origin/main が 見る）。絵の 中の 行（1行 ＝ きせかえ 1つ・うごきは むき）ごとに くらべる。
3D は SwiftShader（重い）＝smoke.py の 3D の ためし・view.py・same.py・try_check.py と 同時に 走らせない。"""
import hashlib, json, os, re, shutil, subprocess, sys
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


def wear_list():
    """きせかえの [id, slot, kind]（src/js_data*.js の WEAR の ならび＝view.py が 行に ならべる じゅん）"""
    js = ("const fs=require('fs'),vm=require('vm'),c={};vm.createContext(c);"
          "vm.runInContext(process.argv.slice(1).map(f=>fs.readFileSync(f,'utf8')).join('\\n')+';globalThis.__w=WEAR.map(w=>[w.id,w.slot,w.kind])',c);"
          "console.log(JSON.stringify(c.__w))")
    files = [os.path.join(same.ROOT, 'src', f) for f in ('js_data.js', 'js_data2.js', 'js_data3.js')]
    return json.loads(subprocess.run(['node', '-e', js, *files], check=True, capture_output=True, text=True).stdout)


def sheet_rows(sc, wears):
    """場面 sc の 絵の 行：{ ファイル名: (行の 高さ, [(くびに なにも つけて いないか, 行の 名前) …]) }。ならべ方は view.py と 同じ（かえたら ここも）"""
    a, opt, combo, picks, i = sc[1:], {}, False, [], 0
    while i < len(a):
        if a[i] == '--combo': combo = True
        elif a[i].startswith('--'): opt[a[i][2:]] = a[i + 1]; i += 1
        else: picks.append(a[i])
        i += 1
    if 'breeds' in opt or 'looks' in opt or 'decor' in opt: return {}
    slot = {w[0]: w[1] for w in wears}
    bare = lambda ids: not any(slot.get(x) == 'neck' for x in ids)
    if 'span' in opt or 'times' in opt:   # うごき：よこ＝時間・たて＝むき（どの 行も 同じ きせかえ）
        views = opt.get('views', 'q,side').split(',')
        return {sc[0] + '.png': (int(opt.get('size', 220)), [(bare(picks), v) for v in views])}
    ids = [w[0] for w in wears if not picks or w[0] in picks or w[2] in picks or w[1] in picks]
    if 'none' in picks: ids.insert(0, '')
    rows = [ids] if combo else [[x] for x in ids]
    per, size, out = max(1, int(opt.get('per', 6))), int(opt.get('size', 300)), {}
    for n, k in enumerate(range(0, len(rows), per)):
        out[f'{sc[0]}-{n}.png' if len(rows) > per else f'{sc[0]}.png'] = (size, [(bare(r), '+'.join(x for x in r if x) or 'きせかえ なし') for r in rows[k:k + per]])
    return out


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
# 行ごとに くらべる（2026-12-11）：くびの きせかえを つけた 行は 1px も ちがわない・くびに なにも つけて いない 行は ちがって よい
from PIL import Image, ImageChops
wears, rows = wear_list(), {}
for sc in todo: rows.update(sheet_rows(sc, wears))
same_n, ng, meant, worn, bare_rows, bare_diff = 0, len(bad), [], 0, 0, 0
for f in sorted(set(a) | set(b)):
    if f not in a or f not in b: ng += 1; print('NG：かたほうに ない', f); continue
    pa, pb = os.path.join(ref_dir, f), os.path.join(now_dir, f)
    why = same.differ(pa, pb, os.path.join(now_dir, f[:-4] + '.diff.png'))
    spec = rows.get(f)
    if spec:
        worn += sum(1 for bare, _ in spec[1] if not bare); bare_rows += sum(1 for bare, _ in spec[1] if bare)
    if not why: same_n += 1; continue
    ia, ib = Image.open(pa).convert('RGB'), Image.open(pb).convert('RGB')
    if not spec or ia.size != ib.size or ia.size[1] != spec[0] * len(spec[1]):
        ng += 1; print('NG：ちがう', f, why); continue
    h, wrong, n = spec[0], [], 0
    for r, (bare, label) in enumerate(spec[1]):
        box = (0, r * h, ia.size[0], (r + 1) * h)
        if not ImageChops.difference(ia.crop(box), ib.crop(box)).getbbox(): continue
        if bare: n += 1
        else: wrong.append(label)
    bare_diff += n
    if wrong: ng += 1; print(f'NG：ちがう {f}：くびの きせかえを つけた 行が r4 と ちがう {wrong}（{why}）')
    else: meant.append(f)
print(f'{len(b)} まい・同じ {same_n}・くびに なにも つけて いない 行だけ ちがう {len(meant)}・NG {ng}（描けなかった 場面 {bad}）　{out}')
print(f'  行：くびの きせかえを つけた 行 {worn}（1px で くらべた）・くびに なにも つけて いない 行 {bare_rows}（その うち r4 と ちがう {bare_diff}＝2026-12-11 の えりの 毛）')
if meant: print('  くびに なにも つけて いない 行だけ ちがう 絵：' + ' '.join(meant))
sys.exit(1 if ng else 0)
