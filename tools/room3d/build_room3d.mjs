/* 3D の おへや：src/room3d/ と Three.js を 1つの ファイル src/room3d_bundle.js に まとめる（docs/ROOM3D_DESIGN.md 9章）。
 *
 *   node tools/room3d/build_room3d.mjs           # src/room3d_bundle.js を 作りなおす
 *   node tools/room3d/build_room3d.mjs --check   # 作りなおして いまの src/room3d_bundle.js と 同じか（ちがえば 終了コード 1）
 *
 * Three.js・esbuild は うちのこランの ものを そのまま つかう（はじめに cd tools/run && npm install。lockfile で 固定）。
 * src/room3d_bundle.js は コミットする（Cloudflare・GitHub Pages の ビルドで npm を 動かさない ため。run_bundle.js と 同じ 考え方）。手で 直さない。
 * build.sh が これを room3d-<ハッシュ>.js として 出す（ROOM3D_LINE=1）。
 * - iife（名前は ぜんぶ 中に とじる。外に 出すのは window.UchinokoRoom3D だけ）・minify・target safari14.1（うちのこランと 同じ。WebGL 2＝iOS 15 から）
 * - Three.js の 著作権と ライセンス（MIT）の 表示は ファイルの さいごに のこす（legalComments: eof） */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const here = path.dirname(new URL(import.meta.url).pathname), root = path.join(here, '..', '..');
const out = path.join(root, 'src', 'room3d_bundle.js');
const mod = path.join(root, 'tools', 'run', 'node_modules');
if (!fs.existsSync(path.join(mod, 'esbuild')) || !fs.existsSync(path.join(mod, 'three'))){
  console.error('esbuild・three が ありません：cd tools/run && npm install');
  process.exit(2);
}
const esbuild = await import(pathToFileURL(path.join(mod, 'esbuild', 'lib', 'main.js')).href).then(m => m.default || m);
const three = JSON.parse(fs.readFileSync(path.join(mod, 'three', 'package.json'), 'utf8')).version;
const banner = `/* うちのこ日和：3D の おへや（src/room3d/）と Three.js ${three}（MIT。ライセンスの 表示は さいご）を まとめた もの。
 * tools/room3d/build_room3d.mjs が 作る。手で 直さない（docs/ROOM3D_DESIGN.md）。 */`;

const res = await esbuild.build({
  entryPoints:[path.join(root, 'src', 'room3d', 'main.js')],
  bundle:true, format:'iife', globalName:'UchinokoRoom3D', minify:true, target:['safari14.1'],
  nodePaths:[mod], legalComments:'eof', banner:{ js:banner }, write:false, logLevel:'warning',
});
const code = res.outputFiles[0].text;
if (process.argv.includes('--check')){
  const now = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
  if (now !== code){
    console.error('src/room3d_bundle.js が src/room3d/ と あっていません：node tools/room3d/build_room3d.mjs で 作りなおして コミットしてね');
    process.exit(1);
  }
  console.log(`ok：src/room3d_bundle.js は src/room3d/ と 同じ（${(code.length / 1024).toFixed(0)} KB）`);
} else {
  fs.writeFileSync(out, code);
  console.log(`src/room3d_bundle.js（${(code.length / 1024).toFixed(0)} KB・Three.js ${three}）`);
}
