# 第5部　完成レビューと全検証コード

対象は『ポメと風の帰り道』完成版。初版のゲーム本体37ファイルと、この部に収録する開発検証コードをレビューした。プレイ中にアクセスするパス、ダイアログに入るデータ、保存データを使う箇所、公開設定を追い、コードの読み取りと実行検証を併用した。配信者の非公開管理画面・ホスティング業者の内部設備・移植先の未提供コードは対象外。

## 確認結果と対応

| 領域 | 観点・手法 | 結果 |
|---|---|---|
| 匿名公開 | Sitesの公開範囲と外部アプリ接続の要否、HTTPSの入口、新規ブラウザコンテキスト | 公開範囲はpublic、接続アカウント不要。Cookieのない状態から案内、ワールド選択、1-1開始、ジャンプ、ポーズ・再開まで操作する試験を実施 |
| 供給元と秘密情報 | 配信ファイルのインベントリ、script・ES import・画像参照、ネットワーク呼び出し、ランタイムの依存・設定を点検 | 配信アプリは静的ファイルのみで、秘密鍵、認証トークン、ユーザーデータベース、外部CDN依存、外部JavaScriptの取り込みは見当たらない。配信業者への書込資格情報をゲームや移植キットに含めない |
| DOM・保存値の取り扱い | innerHTMLの唯一の出力先であるpanelと全呼び出し元、イベント委譲、テキスト・属性代入、localStorageからの経路を確認 | パネルHTMLは同梱の定型文、コース・ワールド定義、数値から構成。保存値は既知IDとの一致判定に使い、生の保存文字列をHTMLとして表示しない。現行データの流れで任意HTMLをゲーム画面に持ち込む入口は確認されなかった |
| ブラウザの制限 | CSPとreferrer policyを追加し、通常起動・メニュー・音声始動・タッチ中のpolicy violationとページエラーを監視 | default-src none、script/style/imgはself、connect/object/base/formはnone。通常プレイに外部通信許可やunsafe-evalは不要。参照先へのRefererは送らない |
| ストレージ | 旧配列、未記録、壊れたJSON、未知ID、型違い、保存利用拒否、タブ間で一覧の後書きが起きた状態 | 読取不能でも開始可能。クリアごとに面別フラグも書き、一覧の後書きで別コースの新規記録が欠けても両方復元。進捗は端末内の利便機能として扱う |
| 入力と画面 | 2点同時タッチ、左右間のスライド、パッド外、キャンセル、ジャンプ解放・再押下、画面回転、離席・再開 | 指ごとの解放を確認。回転とアプリ非表示相当で入力・進行を停止。対応／非対応、通常固定成功、全画面成功・拒否の模擬経路を確認 |
| コースの整合性 | Nodeで全32面の入力を探索し、Chromiumで2本のタッチに変換して、タイトルから32面を順に踏破 | 8番人の戦闘と撃破、8-4の帰宅、全32件の保存、再プレイに合格。攻略を成立させるための本番側ショートカットを追加していない |
| 地形・復帰 | 坂の両方向42走、接続部42走、着地126例、足場を横から出る254例、崩落板の検査22例、復帰候補チェック | 2-1の坂頂上と花の逆方向降下、地面の側面、落下、地表に埋まる足場の検査に合格。44体の巡回敵、723地点、44の可動足場と176通りの乗降も検証 |
| 仕掛け・番人 | 落石9・氷柱6の全周期、風、氷、つぼみ、甲羅への誘導、羽の下の走行、体力で変わる二連波 | 予告・落下時だけの接触、番人門、全快再戦、入口での待機、4つの上段到達、8種の追従ゲージと撃破時消去に合格 |
| 描画・画角 | 全8砦、3画面寸法、背景3,003フレーム、6-4付近の往復。ボスの紹介と画面寸法を確認 | 砦の背景が1枚で画面全体を覆う。320×180、568×320、844×390で正式名とヒントが表示され、ゲーム領域を縮めない |
| ロード・性能 | 背景キャッシュ、節約モード、固定刻み、画面外処理を確認。模擬回線で次面への切替を計測 | 背景画像へ80ms＋2Mbps相当の遅延を加え、前面で3.3秒待った場合、次の面を選んでから洞窟背景の初回Canvas描画まで3回の中央値1ms。これは先読み済み時の合成検査で実機FPS・初回ロードの保証値ではない |
| 埋め込み | 同じサイトの親テストページからサブパスのゲームHTMLをiframeで起動 | ヘルプ、カード、未クリアのロック、初回開始、ジャンプ、ポーズ、再開に合格。子に出たエラーとCSP違反も検査 |
| アクセシビリティ・端末 | 日本語lang、見出し、ボタンの役割・名前、メニューのdisabled、画像代替、Canvasラベル、セーフエリア、タップ領域を確認 | 指と視覚を使うスマホ用アクションとして確認。Webコンテンツ全体のWCAG適合認証、読み上げのみの攻略、iOS/Android実機での全機能試験は行っていない |

HTTP応答のヘッダーはホスティングに依存する。移植先がnosniff、HSTS、frame-ancestorsを必要とする場合はサーバーで設定する。HSTSのサブドメインへの適用は親ドメイン全体のHTTPS運用に照らして決める。ゲームのmeta CSPとホスト側のHTTP CSPを併用すると双方の許可範囲でのみ動く。親アプリの汎用ログインCookieや権限付きAPIを子の新しい入力源にする場合は再レビューが必要。

## 氷床と最新版キットの追加検証

同じ初速・入力で停止と反転を計測する checks/ice.mjs を追加。通常床・氷・重なった枝・空中・境界・復帰後の挙動を確認する。6-1に安全な試走区間を設け、W6の全4面の入力を再生成した。現行版のマニフェスト、ホーム画面アイコン3サイズ、専用の移植プロンプトも同梱する。実機での操作感は試遊待ち。

## 再試験手順

ZIPのルートで実行する。Python側はPython 3.12とPlaywright 1.62.0、PATH上のchromiumを使用。Nodeの検査は24.22.3で実行した。環境に応じてChromiumの実行ファイルを指定するか、そのコマンド名を解決できるようにする。検証では公開サーバーへの変更、侵入試験、第三者に対するリクエストの大量送信を行わない。

```sh
node checks/ice.mjs
node checks/terrain.mjs
node checks/recovery.mjs
node checks/falling.mjs
node checks/guardians.mjs
node checks/variety.mjs
node checks/campaign.mjs /tmp/pome-new-routes.json
python3 -m pip install playwright==1.62.0
python3 checks/touch_campaign.py /tmp/pome-new-routes.json
python3 checks/fortress_wall.py
python3 checks/rotation.py
python3 checks/transition.py dist
python3 checks/release.py --public-url https://pome-wind-home.fabledpheasant4.chatgpt.site/
```

`routes.json` は完成版で実行した入力をそのまま同梱したもの。各コースに `frames:number, seconds:number, actions:[direction,jump][]` がある。各行の方向とボタン押下をframes固定ステップ維持する。探索を省く再生は `python3 checks/touch_campaign.py routes.json`。Chromiumのリプレイは試験専用に仮想時計と読み取り用の観測点を加える。匿名起動・埋め込みのrelease.pyは実時間と配信するゲームファイルを使う。完成時の管理環境ではブラウザの外向きHTTPS経路に証明書プロキシがあるため、公開URLのブラウザ試験に限って検査環境の公開鍵フィンガープリントを指定した。配信物と一般プレイヤーのブラウザにこの設定は不要。公開ファイルの照合には通常のTLS検証付きのHTTPSクライアントも用いた。

## 検証ソース全文

## checks/browser_wait.py

277 bytes · SHA-256 `b903174404947aa7869601963438cf27f84f6739492ff207d9221ba0c1fe6e9f`

````python
"""Poll a trusted test predicate from Playwright without evaluating strings inside the game."""
import asyncio


async def wait_until(page, expression):
    async with asyncio.timeout(15):
        while not await page.evaluate(expression):
            await asyncio.sleep(.04)
````

## checks/campaign.mjs

2,801 bytes · SHA-256 `bb0a72c844a18127ed9211f84d021df994db46d4265e13fdbc16f3aa784cd6ff`

````javascript
// Replayable physics check. Each decision uses the same 2-thumb inputs as the game.
// Usage: node checks/campaign.mjs /absolute/path/routes.json [course ids ...]
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {courses,worlds,tuning} from '../dist/courses.js';
import {advance,newRun} from '../dist/physics.js';
const [out,...ids]=process.argv.slice(2);
const routes=out&&fs.existsSync(out)?JSON.parse(fs.readFileSync(out,'utf8')):{};
assert.equal(courses.length,32);
for(const w of worlds)assert.deepEqual(courses.filter(c=>c.world===w.id).map(c=>c.id),[1,2,3,4].map(n=>w.id+'-'+n));
function clone(p){return {...p,keeper:p.keeper?{...p.keeper}:null,collapseAt:p.collapseAt.slice(),picked:new Set(p.picked),surfaces:p.surfaces.slice(),enemies:p.enemies.map(e=>({...e}))}}
function solve(course,width,frames){
 let layer=[{p:newRun(course),parent:null,j:false,changes:0}];
 for(let depth=0;depth<380;depth++){
   const buckets=new Map();
   for(const prev of layer){
     for(const d of (prev.p.keeper?.active&&prev.p.keeper.hp?[1,0,-1]:[1,0]))for(const j of [false,true]){
       const p=clone(prev.p);let safe=true;
       for(let i=0;i<frames;i++){
         const ev=advance(p,{direction:d,jump:j,pressed:j&&!prev.j&&i===0},tuning.step);
         if(ev.includes('bump')||ev.includes('return')){safe=false;break}
         if(p.finished)break;
       }
       if(!safe)continue;
       const node={p,parent:prev,d,j,changes:prev.changes+(j!==prev.j?1:0)+(d!==prev.d?.3:0)};
       if(p.finished){
         const actions=[];let cur=node;
         while(cur.parent){actions.push([cur.d,+cur.j]);cur=cur.parent}
         return {frames,actions:actions.reverse(),seconds:+p.time.toFixed(2)};
       }
       const duel=p.keeper,arena=course.arena;
       let progress=p.x;
       if(duel?.active){
         progress=arena.entry+(arena.hits-duel.hp)*280;
         progress+=duel.hp?140-Math.abs(p.x-duel.x):p.x-arena.entry;
       }
       node.score=progress-node.changes*.18+(p.grounded?1:0);
       const key=[p.keeper?.hp,Math.round((p.keeper?.retreat||0)*5),Math.round(p.x/7),Math.round(p.y/6),Math.round(p.vy/42),Math.round(p.vx/36),+j,p.grounded?1:0,Math.round(p.hold*4)].join('/');
       const old=buckets.get(key);
       if(!old||old.score<node.score)buckets.set(key,node);
     }
   }
   layer=[...buckets.values()].sort((a,b)=>b.score-a.score).slice(0,width);
   if(!layer.length)break;
 }
}
let failures=[];
for(const c of courses.filter(c=>!ids.length||ids.includes(c.id))){
 const route=solve(c,22,18)||solve(c,64,12);
 if(!route){console.log('FAIL',c.id,c.title);failures.push(c.id);continue}
 routes[c.id]=route;console.log('PASS',c.id,c.title,route.seconds+'s');
 if(out)fs.writeFileSync(out,JSON.stringify(routes));
}
if(failures.length)process.exitCode=1;
````

## checks/falling.mjs

2,218 bytes · SHA-256 `612658999b242677240b1092ff0d44973335759dbd1a66b0af52e53ca730bbde`

````javascript
// Each authored drop must land on the drawn bank, with a non-damaging warning
// and time to cross after the impact. Test at the same fixed step used on phones.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {floorHeight,trapPose,trapTouches} from '../dist/terrain.js';
import {advance,newRun} from '../dist/physics.js';
const idle={direction:0,pressed:false,jump:false};
const counts={rock:0,icicle:0};
for(const c of courses){
 for(const h of c.hazards||[]){
   if(!(h.kind in counts))continue;
   const bank=c.surfaces.find(s=>s.kind==='ground'&&s.x<=h.x&&s.end>h.x);
   assert.ok(bank,c.id+' missing bank');
   assert.equal(h.impactY,floorHeight(bank,h.x));
   const origin=h.period*(1-h.phase/(2*Math.PI));
   const stages=[];let previous,velocity=0,contact,impact,clearTime=0;
   for(let tick=0;tick*tuning.step+.000001<h.period;tick++){
     const time=origin+tick*tuning.step+.000001;
     const q=trapPose(h,time);
     if(stages.at(-1)!==q.stage)stages.push(q.stage);
     if(q.stage==='fall'){
       if(previous?.stage==='fall'){
         const displacement=q.y-previous.y;
         assert.ok(displacement>velocity,'fall should accelerate');
         velocity=displacement;
       }
       assert.ok(q.y+h.radius<h.impactY);
       if(trapTouches(h,q,{x:h.x,y:h.impactY}))contact=time;
     }else{
       assert.ok(!trapTouches(h,q,{x:h.x,y:q.y+10}));
       if(q.stage==='impact'&&!impact)impact=time;
       if(q.stage==='rest')clearTime+=tuning.step;
     }
     previous=q;
   }
   assert.deepEqual(stages,['warning','fall','impact','rest'],c.id);
   assert.ok(contact&&impact&&clearTime>.42,c.id+' insufficient crossing window');
   const p=newRun(c);
   Object.assign(p,{x:h.x,y:h.impactY,support:c.surfaces.indexOf(bank),time:contact-tuning.step});
   assert.ok(advance(p,idle,tuning.step).includes('return'),c.id+' missed falling body');
   Object.assign(p,{x:h.x,y:h.impactY,support:c.surfaces.indexOf(bank),time:impact-tuning.step,recovery:0});
   assert.ok(!advance(p,idle,tuning.step).includes('return'),c.id+' harmful fragments');
   counts[h.kind]++;
 }
}
assert.ok(counts.rock&&counts.icicle);
console.log('PASS falling hazards',counts);
````

## checks/fortress_wall.py

4,184 bytes · SHA-256 `5cdd54a0ec2ef2d7051b2477a01a0e23e0f6183aacfc7f88ba1ddaa829844eb5`

````python
"""Check fortress backdrop coverage while moving, turning, and fighting at phone widths."""
import asyncio
import mimetypes
import os
import shutil
from pathlib import Path
from urllib.parse import urlsplit

from playwright.async_api import async_playwright

root = Path(__file__).resolve().parents[1] / 'dist'


async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
        page = await browser.new_page(has_touch=True, viewport={'width': 932, 'height': 430})

        async def serve(route):
            name = urlsplit(route.request.url).path.lstrip('/')
            if not name:
                return await route.fulfill(content_type='text/html', body='<body style="margin:0"><canvas></canvas>')
            file = root / name
            await route.fulfill(content_type=mimetypes.guess_type(name)[0], body=file.read_bytes())

        await page.route('https://pome.test/**', serve)
        await page.goto('https://pome.test/')
        results = await page.evaluate("""async () => {
          const {courses} = await import('./courses.js');
          const {newRun} = await import('./physics.js');
          const {renderer, prepareBackground} = await import('./render.js');
          const canvas = document.querySelector('canvas');
          const view = renderer(canvas), ctx = canvas.getContext('2d');
          if (!await prepareBackground('fortress')) throw Error('missing fortress art');
          const drawImage = ctx.drawImage.bind(ctx);
          let images = [];
          ctx.drawImage = (img, ...args) => {
            if (img.src?.endsWith('/fortress.webp')) {
              const [x,y,w,h] = args.slice(4);
              const transform = ctx.getTransform();
              const left = transform.transformPoint({x,y});
              const right = transform.transformPoint({x:x+w,y:y+h});
              images.push([Math.min(left.x,right.x),left.y,Math.max(left.x,right.x),right.y]);
            }
            drawImage(img, ...args);
          };
          const results = [];
          const forts = courses.filter(c => c.art === 'fortress');
          if (forts.length !== 8) throw Error('expected eight fortresses');
          for (const [width,height] of [[667,375],[844,390],[915,412]]) {
            canvas.style.width = width+'px';
            canvas.style.height = height+'px';
            let frames = 0, errors = 0, splitAt = null;
            for (const course of forts) {
              const run = newRun(course);
              view.reset();
              const paint = x => {
                images = [];
                run.x=x; run.time+=1/60; run.keeper.time+=1/60;
                view.draw(run);
                frames++;
                const [l,t,r,b] = images[0] || [];
                if (images.length !== 1 || !images[0]?.every(Number.isInteger)
                    || l>0 || t>0 || r<canvas.width || b<canvas.height) errors++;
                if (course.id==='6-4' && images.length>1 && r>0 && r<canvas.width && !Number.isInteger(r)) splitAt ??= r;
                return images[0];
              };
              for (const x of [0,course.arena.entry-80,course.arena.gate,course.end]) {
                view.reset(); paint(x);
              }
              if (course.id !== '6-4') continue;
              run.keeper.active=true; run.y=course.arena.floor;
              view.reset();
              for (let x=course.arena.entry-80;x<=course.arena.gate;x++) paint(x);
              for (let x=course.arena.gate;x>=course.arena.entry;x--) paint(x);
              const atRest=JSON.stringify(paint(course.arena.entry));
              for (let i=0;i<60;i++) {
                if (JSON.stringify(paint(course.arena.entry))!==atRest) throw Error('wall moved at rest');
              }
            }
            results.push({width,height,frames,errors,splitAt});
          }
          return results;
        }""")
        await browser.close()
        print(results, flush=True)
        assert all(row['errors'] == 0 for row in results), 'Backdrop must cover every frame with one integer-aligned image'


asyncio.run(main())
````

## checks/guardians.mjs

2,756 bytes · SHA-256 `02b46cf1d9e2c526ee9b6a4cc8022a9740ab3b3833e0d29c163fd2b5fab16f6b`

````javascript
// Probe the fortress lock, rematch and attack windows independently of successful routes.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {newRun,advance} from '../dist/physics.js';
import {keeperStep,keeperIntroVisible,drawKeeper} from '../dist/guardians.js';
const idle={direction:0,jump:false,pressed:false};
const forts=courses.filter(c=>c.arena);
assert.deepEqual(forts.map(c=>c.id),Array.from({length:8},(_,i)=>(i+1)+'-4'));
assert.equal(new Set(forts.map(c=>c.arena.name)).size,8);
for(const c of forts){
 const a=c.arena,p=newRun(c),ground=c.surfaces.findIndex(s=>s.kind==='ground'&&s.x<=a.entry&&s.end>a.gate);
 Object.assign(p,{x:a.gate+40,y:a.floor,support:ground});
 advance(p,idle,tuning.step);
 assert.ok(!p.finished&&p.x<a.gate&&p.keeper.active,c.id+' crossed a locked gate');
 const start=p.keeper.x;
 p.x=start;p.y=a.floor;
 assert.ok(advance(p,idle,tuning.step).includes('return'));
 assert.equal(p.x,a.entry);assert.equal(p.keeper.hp,a.hits);
 for(let i=0;i<720;i++){
   const events=advance(p,idle,tuning.step);
   assert.ok(!events.includes('return')&&p.grounded&&p.x===a.entry,c.id+' unsafe rematch');
 }
 if(a.opening){
   const k=p.keeper;k.time=0;k.y=a.floor;k.x=start;
   p.x=start;p.y=a.floor-35;
   const events=[];
   keeperStep(p,p.y-1,events,tuning.step);
   assert.ok(events.includes('armor')&&k.hp===a.hits,c.id+' closed armor');
 }
 // Walking away after hitting the boss must not release the gate or save the win.
 const k=p.keeper;k.hp=1;k.time=0;k.retreat=0;
 p.x=a.entry+134+(a.hits-1)*94;p.y=a.floor;p.grounded=true;p.vx=p.vy=0;
 assert.ok(advance(p,idle,tuning.step).includes('return'));
 assert.equal(p.keeper.hp,a.hits);assert.equal(p.x,a.entry);
}
console.log('PASS 8 distinct fortress keepers, gate locks, armor, full-health rematches and safe waiting');

// The introductory timer uses gameplay time, independent of the keeper attack cycle.
for(const c of forts){
 const p=newRun(c),a=c.arena,k=p.keeper;
 p.x=a.entry;p.y=a.floor;p.time=10;
 keeperStep(p,p.y,[],tuning.step);
 assert.equal(k.startedAt,10);
 const bars=[];
 const g={fillStyle:'',fillRect(x,y,w,h){
   if(this.fillStyle==='#26353a'||this.fillStyle==='#efb958')bars.push([x,y,w,h]);
 }};
 const paint=()=>{bars.length=0;drawKeeper(g,p);return bars.length};
 p.time=12.99;assert.ok(keeperIntroVisible(p));assert.equal(paint(),0);
 k.time=0;p.time=13;assert.ok(!keeperIntroVisible(p));assert.equal(paint(),1+k.hp);
 const [x,y]=bars[0];k.x+=37;k.y-=16;k.hp--;
 assert.equal(paint(),1+k.hp);assert.deepEqual(bars[0].slice(0,2),[x+37,y-16]);
 k.hp=0;assert.equal(paint(),0);
}
console.log('PASS introductions expire at 3s, gauges follow the eight keepers, lose segments and disappear on victory');
````

## checks/ice.mjs

2,832 bytes · SHA-256 `a9ea7b5ad7111a1b2f46b79bc1ca214a730c9709ebee827006f02029fb3e642e`

````javascript
// Compare the same two-thumb inputs on a level surface at the fixed game tick.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {advance,newRun} from '../dist/physics.js';
import {isIceAt} from '../dist/terrain.js';

const flat={x:0,end:1800,y:194,kind:'ground'};
const deck={x:500,end:900,y:145,kind:'snowbough'};
const course={...courses.find(c=>c.id==='6-1'),surfaces:[flat,deck],ice:[[400,1100]],
  enemies:[],hazards:[],biscuits:[],end:1800,goal:1650};
const tick=(p,d,j=false,pressed=false)=>advance(p,{direction:d,jump:j,pressed},tuning.step);
const at=(x,vx,support=0)=>Object.assign(newRun(course),{x,vx,support,y:course.surfaces[support].y});
function coast(x,dir,support=0){
  const p=at(x,tuning.runSpeed,support);
  let ticks=0;
  do{tick(p,dir);ticks++;assert.ok(ticks<180)}while(p.vx>0);
  return {distance:p.x-x,ticks};
}
const normal=coast(100,0),ice=coast(650,0),counter=coast(650,-1);
assert.ok(normal.distance<15&&ice.distance>78&&ice.distance<85);
assert.ok(counter.distance>35&&counter.distance<ice.distance*.55);
const wooden=coast(650,0,1);
assert.equal(wooden.ticks,normal.ticks);
assert.ok(Math.abs(wooden.distance-normal.distance)<1e-7);
const reverse=at(650,-tuning.runSpeed);
for(let i=0;i<ice.ticks;i++)tick(reverse,0);
assert.ok(Math.abs((650-reverse.x)-ice.distance)<1e-7);
assert.equal(reverse.vx,0);
const snowStart=at(100,0),iceStart=at(650,0);
for(let i=0;i<36;i++){tick(snowStart,1);tick(iceStart,1)}
assert.ok(iceStart.vx>0&&iceStart.vx<.65*snowStart.vx);
const boundary=at(1099,177);
tick(boundary,0);
assert.ok(boundary.x>=1100&&!boundary.skidding);
const before=boundary.vx;
tick(boundary,0);
assert.ok(Math.abs(before-boundary.vx-tuning.brake*tuning.step)<1e-9);
assert.equal(isIceAt(course,flat,400),true);
assert.equal(isIceAt(course,flat,1100),false);
assert.equal(isIceAt(course,deck,680),false);
assert.equal(isIceAt({ice:[[0,1800]]},flat,1804),true);
const jumper=at(650,177);
tick(jumper,0);
assert.equal(jumper.skidding,true);
tick(jumper,1,true,true);
assert.ok(!jumper.grounded&&!jumper.skidding&&jumper.vy<0);
const inAir=jumper.vx;
tick(jumper,0,true);
assert.ok(Math.abs(inAir-jumper.vx-tuning.brake*tuning.step)<1e-9);
const landing=at(650,177);
Object.assign(landing,{y:135,vy:190,grounded:false,support:-1});
for(let i=0;i<30&&!landing.grounded;i++)tick(landing,1);
assert.equal(landing.support,1);
tick(landing,0);
assert.ok(!landing.skidding);
const fallen=at(650,125);
Object.assign(fallen,{grounded:false,support:-1,y:290,vy:210,skidding:true});
assert.ok(tick(fallen,0).includes('return'));
assert.equal(fallen.vx,0);
assert.equal(fallen.skidding,false);
console.log('PASS stopping distance (game px): ordinary',normal.distance.toFixed(1),'ice',ice.distance.toFixed(1),'ice countersteer',counter.distance.toFixed(1));
````

## checks/recovery.mjs

3,377 bytes · SHA-256 `fc1eb1492ea1fc0a034449c5e8ff08773b45216d7c1dc9a31228a1eaf9836602`

````javascript
// Exercise the waiting and reversing paths which forward-only campaign clears miss.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {advance,newRun} from '../dist/physics.js';
import {floorHeight,movingPose,crosswind} from '../dist/terrain.js';

const idle={direction:0,jump:false,pressed:false};
const counts={patrols:0,checkpoints:0,platforms:0,landings:0};
function waitSafely(p,seconds,where){
  const x=p.x;
  for(let i=0;i<Math.ceil(seconds/tuning.step);i++){
    const events=advance(p,idle,tuning.step);
    assert.ok(!events.includes('bump')&&!events.includes('return'),where+' repeated penalty at '+p.time);
    assert.ok(p.grounded&&Math.abs(p.x-x)<.001,where+' unstable footing at '+p.x);
  }
}

for(const c of courses){
  for(let i=0;i<c.enemies.length;i++){
    const p=newRun(c),enemy=p.enemies[i];
    const bank=c.surfaces.findIndex(s=>s.kind==='ground'&&s.x<=enemy.x&&enemy.x<=s.end);
    Object.assign(p,{x:enemy.x,y:floorHeight(c.surfaces[bank],enemy.x),support:bank});
    assert.ok(advance(p,idle,tuning.step).includes('bump'),c.id+' contact');
    waitSafely(p,2*(enemy.right-enemy.left)/enemy.speed+1,c.id+' enemy '+i);
    counts.patrols++;
  }
  for(const [i,s] of c.surfaces.entries()){
    if(s.kind==='ground'){
      for(let x=Math.max(80,s.x+36);x<Math.min(c.goal-5,s.end-35);x+=41){
        const p=newRun(c);
        Object.assign(p,{x,y:floorHeight(s,x),support:i});
        advance(p,idle,tuning.step);
        if(x!==80&&p.checkpoint.x===80)continue;
        assert.equal(crosswind(c,p.checkpoint.x),0,c.id+' wind at checkpoint');
        // Drop below the map after the candidate was selected by the normal play loop.
        Object.assign(p,{y:300,vy:100,support:-1,grounded:false});
        assert.ok(advance(p,idle,tuning.step).includes('return'),c.id+' fall');
        waitSafely(p,12,c.id+' checkpoint '+x);
        counts.checkpoints++;
      }
    }
    if(!s.motion)continue;
    counts.platforms++;
    // Isolate the carrier's displacement from the deliberately applied crosswind.
    const carrierCourse={...c,gusts:[],enemies:[],hazards:[]};
    for(const fraction of [0,.25,.5,.75]){
      const p=newRun(carrierCourse);
      p.time=s.motion.period*fraction;
      p.surfaces=c.surfaces.map(v=>v.motion?movingPose(v,p.time):v);
      const pose=p.surfaces[i];
      Object.assign(p,{x:(pose.x+pose.end)/2,y:pose.y-8,vy:55,support:-1,grounded:false});
      for(let tick=0;tick<45&&!p.grounded;tick++)advance(p,idle,tuning.step);
      assert.equal(p.support,i,c.id+' failed to board platform '+i);
      const offset=p.x-p.surfaces[i].x;
      for(let tick=0;tick<Math.ceil(s.motion.period/tuning.step);tick++){
        advance(p,idle,tuning.step);
        assert.equal(p.support,i,c.id+' lost a stationary rider');
        assert.ok(Math.abs(p.x-p.surfaces[i].x-offset)<.001,c.id+' slipped');
      }
      for(const direction of [-1,1]){
        for(let tick=0;tick<15;tick++){
          advance(p,{...idle,direction},tuning.step);
          assert.equal(p.support,i,c.id+' lost footing on direction change');
        }
      }
      assert.ok(advance(p,{direction:0,pressed:true,jump:true},tuning.step).includes('jump'));
      assert.ok(!p.grounded&&p.support===-1,c.id+' failed to jump from a carrier');
      counts.landings++;
    }
  }
}
console.log('PASS',counts);
````

## checks/release.py

6,581 bytes · SHA-256 `bf81843bcb3bae6a5ec2a50cf8363a22821911aee2925968475e2990a0044e12`

````python
"""Exercise anonymous play and the documented iframe integration with the real static files."""
import argparse
import asyncio
import os
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
from threading import Thread
from urllib.parse import urlsplit

from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1] / 'dist'


class Handler(SimpleHTTPRequestHandler):
    def translate_path(self,path):
        if path.startswith('/games/pome/'):
            path=path[len('/games/pome'):]
        return super().translate_path(path)

    def log_message(self, *args):
        pass


@contextmanager
def serve():
    http = ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(ROOT)))
    thread = Thread(target=http.serve_forever, daemon=True)
    thread.start()
    try:
        yield f'http://127.0.0.1:{http.server_port}/'
    finally:
        http.shutdown()
        http.server_close()
        thread.join()


async def journey(browser, url, embedded=False, denied=False):
    context = await browser.new_context(is_mobile=True, has_touch=True, viewport={'width':844,'height':390})
    assert not await context.cookies()
    await context.add_init_script("""window.policyErrors=[];document.addEventListener('securitypolicyviolation',
        e=>window.policyErrors.push(e.effectiveDirective));""")
    if denied:
        await context.add_init_script("""Object.defineProperty(window,'localStorage',{get(){
            throw new DOMException('unavailable','SecurityError')}})""")
    page=await context.new_page()
    errors, requests=[],[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.on('request',lambda req:requests.append((req.method,urlsplit(req.url).netloc)))
    if embedded:
        await page.route(url+'host.html',lambda r:r.fulfill(content_type='text/html',
            body=f'<meta name="viewport" content="width=device-width,initial-scale=1"><style>*{{margin:0}}iframe{{width:100vw;height:100dvh;border:0}}</style><iframe src="{url}" title="ポメと風の帰り道" allow="fullscreen" allowfullscreen></iframe>'))
        await page.goto(url+'host.html')
        frame=page.frames[1]
    else:
        await page.goto(url)
        frame=page.main_frame
    await frame.locator('#help').tap()
    await frame.get_by_role('button',name='タイトルへ').tap()
    await frame.locator('#choose').tap()
    await frame.locator('[data-world="1"]').tap()
    assert await frame.locator('[data-course="1-1"]').is_disabled()
    await frame.get_by_role('button',name='ワールド選択へ').tap()
    await frame.get_by_role('button',name='タイトルへ').tap()
    await frame.locator('#begin').tap()
    if not embedded:
        cdp=await context.new_cdp_session(page)
        async def point(selector,pointer):
            box=await frame.locator(selector).bounding_box()
            return {'id':pointer,'x':box['x']+box['width']/2,'y':box['y']+box['height']/2}
        left=await point('#left',1)
        right=await point('#right',1)
        jump=await point('#jump',2)
        async def contacts(kind,points):
            await cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':points})
        await contacts('touchStart',[right])
        await contacts('touchStart',[right,jump])
        await contacts('touchMove',[left,jump])
        await frame.locator('#left.held').wait_for()
        await frame.locator('#jump.held').wait_for()
        await contacts('touchMove',[{**left,'y':left['y']-120},jump])
        await frame.locator('#pad .held').wait_for(state='hidden',timeout=3000)
        assert await frame.locator('#jump.held').count()
        await contacts('touchCancel',[])
        await frame.locator('.controls .held').wait_for(state='hidden',timeout=3000)
    await frame.locator('#jump').tap()
    await frame.locator('#pause').tap()
    await frame.get_by_role('button',name='つづける').tap()
    assert await frame.evaluate("document.querySelector('#hudnum').textContent==='1-1' && !document.querySelector('#dialog').open")
    assert not await frame.evaluate('window.policyErrors'),await frame.evaluate('window.policyErrors')
    assert not errors,errors
    assert all(m=='GET' and origin==urlsplit(url).netloc for m,origin in requests),requests
    print('PASS',url,'embedded' if embedded else 'direct','storage denied' if denied else 'fresh profile',len(requests),'requests',flush=True)
    await context.close()


async def storage_contract(browser,url):
    context=await browser.new_context(has_touch=True,viewport={'width':844,'height':390})
    page=await context.new_page()
    await page.goto(url)
    await page.evaluate("localStorage.setItem('pome.courses','broken')")
    await page.reload()
    assert await page.locator('#begin').inner_text()=='はじめから'
    # Last aggregate writer wins, but both course-specific completion records survive.
    await page.evaluate("""() => {
        localStorage.setItem('pome.clear.1-1','true');
        localStorage.setItem('pome.clear.1-2','true');
        localStorage.setItem('pome.courses',JSON.stringify(['1-2','unrecognised',123]));
    }""")
    await page.reload()
    assert await page.locator('#begin').get_attribute('aria-label')=='つづきから 1-3'
    await page.locator('#choose').tap()
    await page.locator('[data-world="1"]').tap()
    assert await page.locator('[data-course="1-1"]').is_enabled()
    assert await page.locator('[data-course="1-2"]').is_enabled()
    assert await page.locator('[data-course="1-3"]').is_disabled()
    await context.close()
    print('PASS damaged aggregate, independent completions, IDs outside campaign ignored',flush=True)


async def main(url):
    async with async_playwright() as pw:
        proxy_key=os.environ.get('POME_TEST_PROXY_SPKI')
        flags=['--ignore-certificate-errors-spki-list='+proxy_key] if proxy_key else []
        browser=await pw.chromium.launch(executable_path=shutil.which('chromium'),args=flags)
        with serve() as local:
            await journey(browser,local)
            await journey(browser,local,denied=True)
            await journey(browser,local+'games/pome/',embedded=True)
            await storage_contract(browser,local)
        if url:
            await journey(browser,url)
        await browser.close()


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--public-url')
    asyncio.run(main(parser.parse_args().public_url))
````

## checks/rotation.py

6,877 bytes · SHA-256 `5b7270a2ff19af1b523f729ee9033e77c7856952e013b531690232bca091c6e1`

````python
"""Repeat a portrait interruption with live touch input and intermediate toolbar heights."""
import argparse
import asyncio
import mimetypes
import shutil
from pathlib import Path
from urllib.parse import urlparse
from browser_wait import wait_until
from playwright.async_api import async_playwright

async def serve_game(context, root):
    async def serve(route):
        name = urlparse(route.request.url).path.lstrip('/') or 'index.html'
        target = root / name
        if not target.is_file():
            return await route.abort()
        body = target.read_bytes()
        if name == 'render.js':
            body = body.replace(b'const lo=Math.round(cam)', b'window.leftEdge=Math.round(cam);const lo=Math.round(cam)')
        if name == 'game.js':
            body += b"""
            window.rotationState=()=>({mode,time:run?.time,x:run?.x,y:run?.y,cam:window.leftEdge,
              direction:input.direction,jump:input.jump,hp:run?.keeper?.hp,duelTime:run?.keeper?.time});
            window.setupBattle=()=>{start(courses.findIndex(c=>c.id==='4-4'));run.x=run.course.arena.entry+5;screen.reset();screen.draw(run)};
            """
        await route.fulfill(body=body, content_type=mimetypes.guess_type(name)[0])
    await context.route('https://pome.test/**',serve)

async def check(browser, root):
    context = await browser.new_context(has_touch=True, is_mobile=True, viewport={'width':844,'height':390})
    page = await context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    await serve_game(context,root)
    await page.goto('https://pome.test/')
    await page.locator('#begin').tap()
    cdp = await context.new_cdp_session(page)
    async def hold(selectors):
        points=[]
        for finger,selector in enumerate(selectors,1):
            box=await page.locator(selector).bounding_box()
            points.append({'id':finger,'x':box['x']+box['width']/2,'y':box['y']+box['height']/2})
            await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':points})
    async def resize(w,h):
        await page.set_viewport_size({'width':w,'height':h})
        await page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
    failures=[]
    for scene in ['grass','boss']:
        if scene=='boss':
            await page.evaluate('setupBattle()')
        await hold(['#right','#jump'])
        await wait_until(page,'rotationState().x>290 && rotationState().direction===1 && rotationState().jump')
        await resize(390,844)
        await page.locator('#rotate').wait_for()
        paused=await page.evaluate('rotationState()')
        assert paused['mode']=='pause' and not paused['direction'] and not paused['jump'],paused
        if scene=='boss':
            assert paused['duelTime']>0
        await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
        for _ in range(2):
            await resize(931,225)
            await resize(844,390)
            await resize(390,844)
        await resize(844,390)
        after=await page.evaluate('rotationState()')
        if abs(after['cam']-paused['cam'])>1:
            failures.append(f"{scene} camera moved {paused['cam']} -> {after['cam']}")
        for key in ['time','x','y','hp','duelTime','mode','jump','direction']:
            assert after[key]==paused[key],(key,after,paused)
        await page.evaluate("window.resumeNode=[...document.querySelectorAll('#actions button')][0]")
        await resize(844,358)
        if not await page.evaluate('resumeNode===document.querySelector("#actions button")'):
            failures.append(scene+' resume button replaced during toolbar resize')
        await resize(844,390)
        await page.get_by_role('button',name='つづける').tap()
        await wait_until(page,"rotationState().mode==='play'")
        assert not await page.evaluate('rotationState().jump || rotationState().direction')
    await context.close()
    assert not errors and not failures,(errors,failures)
    print('PASS repeat portrait rotations, frozen encounter, camera framing, stable resume and independent inputs')

async def check_lock(browser,root,scenario):
    # Exercise the site's policy paths with controlled OS lock responses.
    # Fullscreen requests and exits still use the browser's real gesture-gated API.
    context=await browser.new_context(has_touch=True,is_mobile=True,viewport={'width':844,'height':390})
    await serve_game(context,root)
    await context.add_init_script("""
    window.requests=[];window.releases=0;
    const scenario='SCENARIO';
    Object.defineProperties(screen.orientation,{
      lock:{value:scenario==='absent'?undefined:async direction=>{
        requests.push(direction);
        if(scenario==='inline'||(scenario==='fullscreen'&&document.fullscreenElement))return;
        throw new DOMException('Policy test','SecurityError');
      }},
      unlock:{value:()=>{releases++}}
    });
    """.replace('SCENARIO',scenario))
    page=await context.new_page()
    await page.goto('https://pome.test/')
    await page.locator('#begin').tap()
    await page.locator('#pause').tap()
    assert not await page.evaluate('!!document.fullscreenElement')
    await page.get_by_role('button',name='つづける').wait_for()
    option=page.get_by_role('button',name='全画面で横向きに固定')
    if scenario in ('inline','absent'):
        assert not await option.is_visible()
        assert await page.evaluate('requests')==(['landscape'] if scenario=='inline' else [])
    else:
        await option.tap()
        if scenario=='fullscreen':
            await wait_until(page,"document.fullscreenElement && requests.length===2")
            await page.get_by_role('button',name='つづける').tap(timeout=4000)
            await page.evaluate('document.exitFullscreen()')
            await wait_until(page,"rotationState().mode==='pause'")
        else:
            await wait_until(page,"!document.fullscreenElement && requests.length===2")
            assert await page.locator('#lock-note').is_visible()
    await page.get_by_role('button',name='タイトルへ').tap()
    if scenario=='inline':
        assert await page.evaluate('releases===1')
    await context.close()
    print('PASS landscape lock path',scenario)

async def main(root):
    async with async_playwright() as p:
        browser=await p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
        await check(browser,root)
        for scenario in ["absent","inline","fullscreen","denied"]:
            await check_lock(browser,root,scenario)
        await browser.close()

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('root',type=Path,nargs='?',default=Path(__file__).resolve().parents[1]/'dist')
    asyncio.run(main(parser.parse_args().root))
````

## checks/terrain.mjs

4,988 bytes · SHA-256 `287656be1303cf5823abc746a2f6ae2760bc9441d43828c627de9a39e1b45744`

````javascript
// Regression probes for paths a successful start-to-goal run can skip.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {advance,newRun} from '../dist/physics.js';
import {floorHeight,movingPose} from '../dist/terrain.js';

const counts={courses:0, slopeWalks:0, joins:0, landings:0, platformExits:0,crumblingBoards:0};
const walk=(run,direction)=>advance(run,{direction,jump:false,pressed:false},tuning.step);
function place(course,index,x){
  const p=newRun(course);
  p.support=index;p.x=x;p.y=floorHeight(p.surfaces[index],x);
  return p;
}
function walkTo(p,end,dir,label){
  for(let i=0;i<1800&&(end-p.x)*dir>0;i++){
    walk(p,dir);
    assert.ok(p.grounded&&!p.returns,label+' lost support at '+p.x);
  }
  assert.ok((p.x-end)*dir>=0,label+' blocked at '+p.x);
}
for(const source of courses){
  // Probe geometry in isolation. The separate campaign replay includes every enemy and trap.
  const c={...source,goal:Infinity,enemies:[],hazards:[]};
  counts.courses++;
  const groundAt=x=>c.surfaces.find(g=>g.kind==='ground'&&x>=g.x&&x<=g.end);
  for(const [i,s] of c.surfaces.entries()){
    if(s.kind!=='ground'){
      const phases=s.motion?96:1;
      for(let phase=0;phase<phases;phase++){
        const pos=s.motion?movingPose(s,s.motion.period*phase/phases):s;
        for(const bank of c.surfaces.filter(b=>b.kind==='ground')){
          const left=Math.max(pos.x,bank.x),right=Math.min(pos.end,bank.end);
          if(left>=right)continue;
          const top=Math.min(floorHeight(bank,left),floorHeight(bank,right));
          assert.ok(pos.y+12<=top,c.id+' platform intersects bank at '+left);
        }
        for(const ceiling of c.branches){
          if(pos.x<ceiling.end&&pos.end>ceiling.x){
            assert.ok(pos.y-ceiling.bottom>=tuning.bodyHeight+2,c.id+' ceiling covers platform');
          }
        }
      }
      if(s.kind==='crumble'){
        const x=(s.x+s.end)/2,p=place(c,i,x);
        walk(p,0);
        assert.ok(p.collapseAt[i]>p.time);
        while(p.time+tuning.step<p.collapseAt[i]){walk(p,0);assert.equal(p.support,i)}
        walk(p,0);assert.notEqual(p.support,i);
        for(let tick=0;tick<300;tick++)walk(p,0);
        assert.equal(p.collapseAt[i],0,c.id+' board did not return');
        Object.assign(p,{x,y:s.y-8,support:-1,grounded:false,vy:45});
        for(let j=0;j<35&&!p.grounded;j++)walk(p,0);
        assert.equal(p.support,i,c.id+' restored board cannot be used');
        counts.crumblingBoards++;
      }
      for(const dir of [-1,1]){
        const p=newRun(c),start=p.surfaces[i];
        p.x=(start.x+start.end)/2;p.y=start.y;p.support=i;
        let passedVoid=false;
        for(let tick=0;tick<420;tick++){
          const oldX=p.x,oldY=p.y;
          walk(p,dir);
          if(!groundAt(oldX)||!groundAt(p.x))passedVoid=true;
          if(p.returns){assert.ok(passedVoid,c.id+' fell through ground leaving '+s.x);break}
          const before=groundAt(oldX),after=groundAt(p.x);
          if(before&&before===after&&oldY<=floorHeight(before,oldX)+.015){
            assert.ok(p.y<=floorHeight(after,p.x)+.015,c.id+' passed through a bank at '+p.x);
          }
          if(p.grounded&&p.support!==i&&Math.abs(p.x-(start.x+start.end)/2)>8)break;
        }
        counts.platformExits++;
      }
      continue;
    }
    const next=c.surfaces.findIndex(b=>b.kind==='ground'&&b.x===s.end&&b.y===(s.to??s.y));
    if(next>=0){
      for(const dir of [-1,1]){
        const p=place(c,dir===1?i:next,s.end-35*dir);
        walkTo(p,s.end+35*dir,dir,c.id+' join '+s.end);counts.joins++;
      }
    }
    if(s.to===undefined||s.to===s.y)continue;
    for(const dir of [-1,1]){
      const p=place(c,i,dir===1?s.x+2:s.end-2);
      walkTo(p,dir===1?s.end-2:s.x+2,dir,c.id+' slope '+s.x);counts.slopeWalks++;
      for(const speed of [55,120,tuning.runSpeed]){
        const x=(s.x+s.end)/2,air=place(c,i,x);
        air.support=-1;air.grounded=false;air.y-=12;air.vx=dir*speed;air.vy=65;
        for(let tick=0;tick<30&&!air.grounded;tick++)walk(air,dir);
        assert.equal(air.support,i,c.id+' missed landing at '+air.x);counts.landings++;
      }
    }
  }
}
const plaza=courses.find(c=>c.id==='1-1');
const step=newRun(plaza);
for(let i=0;i<500;i++)walk(step,1);
assert.equal(step.x,545-tuning.halfWidth,'the raised bank still needs a jump');
const hill=courses.find(c=>c.id==='2-1');
const hillRun=newRun(hill);
walkTo(hillRun,645,1,'2-1 from spawn');
const flower=hill.surfaces.findIndex(s=>s.kind==='flower');
const drop=place(hill,flower,835);
for(let i=0;i<160;i++)walk(drop,-1);
assert.ok(drop.x<645&&drop.grounded&&drop.returns===0,'first flower to uphill terrain');
const pit=place(hill,3,898);
pit.x=918;pit.y=191;pit.grounded=false;pit.support=-1;
for(let i=0;i<200&&!pit.returns;i++)walk(pit,0);
assert.equal(pit.returns,1,'the real gap must still trigger recovery');
console.log('PASS',counts,'2-1 hill and first flower, real bank wall and pit');
````

## checks/touch_campaign.py

15,142 bytes · SHA-256 `4939c072adfd43a5a58c65ea9fdeebea7701a26f3a1cce65ab6d3a81744f5be3`

````python
"""Touch emulation for campaign routes from checks/campaign.mjs. Requires Python Playwright and Chromium."""
import argparse, asyncio, json, mimetypes, os, shutil
from pathlib import Path
from urllib.parse import urlparse
from browser_wait import wait_until
from playwright.async_api import async_playwright
root = Path(__file__).resolve().parents[1] / 'dist'
parser = argparse.ArgumentParser(description='Replay the routes from campaign.mjs with two Chromium touch contacts.')
parser.add_argument('routes', type=Path)
parser.add_argument('--screenshots', type=Path)
args = parser.parse_args()
routes = json.loads(args.routes.read_text())
assert set(routes) == {f'{w}-{c}' for w in range(1, 9) for c in range(1, 5)}
work = args.screenshots
if work:
    work.mkdir(parents=True, exist_ok=True)

async def test():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'), headless=True, args=['--no-sandbox'])
        ctx = await b.new_context(has_touch=True, is_mobile=True, viewport={'width': 844, 'height': 390})
        await ctx.add_init_script("(()=>{\n  const raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window);\n  let cb=null,id=0,clock=1000;\n  window.requestAnimationFrame=f=>{if(f.name!=='loop'&&f.name!=='walk')return raf(f);cb=f;return --id};\n  window.cancelAnimationFrame=n=>{if(n===id)cb=null;else if(n>0)caf(n)};\n  window.elapse=(ticks)=>{for(let i=0;i<ticks;i+=6){const f=cb;cb=null;clock+=50.00000003;if(f)f(clock)}};\n  })()")
        page = await ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))

        async def route(r):
            name = urlparse(r.request.url).path.lstrip('/') or 'index.html'
            f = root / name
            if not f.is_file():
                return await r.abort()
            data = f.read_bytes()
            if name == 'game.js':
                data += b'\nwindow.state=()=>({mode,id:run?.course.id,x:run?.x,vx:run?.vx,skidding:run?.skidding,y:run?.y,t:run?.time,returns:run?.returns,recovery:run?.recovery,picked:run?.picked.size,hp:run?.keeper?.hp,bossName:run?.course.arena?.name,duel:run?.keeper?.active,direction:input.direction,jump:input.jump,wind:run?.wind,grounded:run?.grounded,foot:run?.surfaces[run.support]?.kind});'
            await r.fulfill(body=data, content_type=mimetypes.guess_type(str(f))[0])
        await ctx.route('https://pome.test/**', route)
        await page.goto('https://pome.test/')
        await wait_until(page,'typeof state==="function"')
        cdp = await ctx.new_cdp_session(page)
        held = {}

        async def touch(pid, sel):
            if sel:
                box = await page.locator(sel).bounding_box()
                assert box, sel
                held[pid] = {'x': box['x'] + box['width'] / 2, 'y': box['y'] + box['height'] / 2, 'id': pid}
                await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': list(held.values())})
            else:
                finger = held.pop(pid)
                await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': [finger]})

        async def tap(sel):
            await touch(3, sel)
            await touch(3, None)
        # Reach both surfaces through the real movement pad, then release at full speed.
        await page.evaluate("localStorage.setItem('pome.courses',JSON.stringify(['6-1']))")
        for ticks, minimum, maximum in [(84,12,14),(174,80,83)]:
            await page.reload()
            await tap('#choose')
            await page.get_by_role('button',name='ワールド 5〜8 へ').tap()
            await tap('[data-world="6"]')
            await tap('[data-course="6-1"]')
            await page.evaluate('elapse(6)')
            await touch(1,'#right')
            await page.evaluate('ticks=>elapse(ticks)',ticks)
            start=await page.evaluate('state()')
            assert start['vx']==177, start
            await touch(1,None)
            await page.evaluate('elapse(6)')
            assert (await page.evaluate('state().skidding')) == (minimum>14)
            await page.evaluate('elapse(120)')
            stop=await page.evaluate('state()')
            assert stop['vx']==0 and minimum<stop['x']-start['x']<maximum, (start,stop)
        print('PASS 6-1 touch release on snow and ice',flush=True)
        await page.evaluate("localStorage.setItem('pome.courses',JSON.stringify(['2-2']))")
        await page.reload()
        await tap('#choose')
        await tap('[data-world="2"]')
        assert await page.locator('[data-course="2-1"]').is_disabled()
        await tap('[data-course="2-2"]')
        await touch(1, '#right')
        await page.evaluate('elapse(174)')
        assert await page.evaluate('state().wind')
        await touch(1, None)
        await touch(2, '#jump')
        await page.evaluate('elapse(120)')
        high = await page.evaluate('state().y')
        await touch(2, None)
        await page.evaluate('elapse(144)')
        low = await page.evaluate('state().y')
        await touch(2, '#jump')
        await page.evaluate('elapse(48)')
        risen = await page.evaluate('state().y')
        assert low > high and risen < low, (high, low, risen)
        await touch(1, '#right')
        await page.set_viewport_size({'width': 390, 'height': 844})
        await wait_until(page,"state().mode==='pause' && state().direction===0 && !state().jump")
        for pid in list(held):
            await touch(pid, None)
        await page.set_viewport_size({'width': 844, 'height': 390})
        await page.get_by_role('button', name='つづける').tap()
        await touch(1, '#right')
        await touch(2, '#jump')
        await page.evaluate("window.dispatchEvent(new Event('pagehide'))")
        assert await page.evaluate("state().mode==='pause' && !state().jump && state().direction===0")
        for pid in list(held):
            await touch(pid, None)
        await page.get_by_role('button', name='つづける').tap()
        await page.reload()
        await tap('#begin')
        assert await page.evaluate("state().id==='1-1'")
        await page.evaluate('localStorage.clear()')
        await page.reload()
        await tap('#begin')
        print('PASS legacy save, locked menu, wind release and repress, rotation and pagehide', flush=True)
        # Replay the two reported paths before testing the normal complete campaign.
        await page.evaluate("localStorage.setItem('pome.courses',JSON.stringify(['2-1']))")
        await page.reload()
        await tap('#choose')
        await tap('[data-world="2"]')
        await tap('[data-course="2-1"]')
        await page.evaluate('elapse(6)')
        await touch(1, '#right')
        await page.evaluate('elapse(408)')
        assert await page.evaluate("state().x>645 && state().grounded && state().returns===0")
        await page.evaluate('elapse(54)')
        await touch(2, '#jump')
        await page.evaluate('elapse(66)')
        await touch(2, None)
        await touch(1, None)
        await page.evaluate('elapse(48)')
        assert await page.evaluate("state().foot==='flower'")
        await touch(1, '#left')
        await page.evaluate('elapse(174)')
        assert await page.evaluate("state().x<645 && state().foot==='ground' && state().returns===0")
        await touch(1, None)
        print('PASS 2-1 crest with no jump and first flower reverse drop without penalty', flush=True)
        async def open_cleared(course):
            world = course.split('-')[0]
            await page.evaluate("id=>localStorage.setItem('pome.courses',JSON.stringify([id]))",course)
            await page.reload()
            await tap('#choose')
            if int(world)>4:
                await page.get_by_role('button',name='ワールド 5〜8 へ').tap()
            await tap(f'[data-world="{world}"]')
            await tap(f'[data-course="{course}"]')
            await page.evaluate('elapse(6)')

        await open_cleared('1-2')
        previous = (0,0)
        for movement, jump in routes['1-2']['actions']:
            if movement != previous[0]:
                await touch(1,'#right' if movement else None)
            if jump != previous[1]:
                await touch(2,'#jump' if jump else None)
            previous = movement,jump
            await page.evaluate('n=>elapse(n)',routes['1-2']['frames'])
            if await page.evaluate("state().foot==='crumble'"):
                break
        assert await page.evaluate("state().foot==='crumble'")
        for pid in list(held):
            await touch(pid,None)
        await page.evaluate('elapse(48)')
        assert await page.evaluate("state().foot==='crumble'")
        if work:
            await page.screenshot(path=str(work/'cracking-board.png'))
        await page.evaluate('elapse(48)')
        assert await page.evaluate("!state().grounded && state().returns===0")
        await page.evaluate('elapse(180)')
        assert await page.evaluate("state().foot==='ground' && state().returns===1")
        print('PASS 1-2 board warning, collapse and safe recovery',flush=True)
        await open_cleared('5-3')
        await touch(1,'#right')
        await page.evaluate('elapse(168)')
        await touch(2,'#jump')
        await page.evaluate('elapse(66)')
        await touch(2,None)
        await touch(1,None)
        await page.evaluate('elapse(48)')
        on_lift = await page.evaluate('state()')
        assert on_lift['foot']=='lift'
        for _ in range(8):
            await page.evaluate('elapse(48)')
            assert await page.evaluate("state().foot==='lift' && state().returns===0")
        for button in ['#left','#right']:
            await touch(1,button)
            await page.evaluate('elapse(24)')
            await touch(1,None)
            assert await page.evaluate("state().foot==='lift'")
        await touch(2,'#jump')
        await page.evaluate('elapse(12)')
        assert await page.evaluate('!state().grounded')
        await touch(2,None)
        await open_cleared('8-1')
        await touch(1,'#right')
        await page.evaluate('elapse(246)')
        await touch(2,'#jump')
        await page.evaluate('elapse(30)')
        await touch(2,None)
        await page.evaluate('elapse(30)')
        await touch(1,None)
        await page.evaluate('elapse(72)')
        await touch(1,'#right')
        await page.evaluate('elapse(24)')
        await touch(1,None)
        assert await page.evaluate("state().grounded && state().x===521 && state().recovery>0")
        await page.evaluate('elapse(72)')
        for _ in range(30):
            await page.evaluate('elapse(36)')
            assert await page.evaluate("state().recovery===0 && state().x===521 && state().returns===0")
        print('PASS 5-3 board, ride, turn and jump; 8-1 safe hands-off recovery',flush=True)
        await page.evaluate('localStorage.clear()')
        await page.reload()
        await tap('#begin')
        for id in sorted(routes):
            r = routes[id]
            s = await page.evaluate('state()')
            assert s['id'] == id, (id, s, errors)
            await page.evaluate('elapse(6)')
            last = (0, 0)
            n = 0
            actions = r['actions']
            saw_duel = False
            for i, action in enumerate(actions):
                d, j = action
                if d != last[0]:
                    if last[0]:
                        await touch(1,None)
                    if d:
                        await touch(1,'#right' if d>0 else '#left')
                if j != last[1]:
                    await touch(2, '#jump' if j else None)
                last = (d, j)
                n += r['frames']
                if id.endswith('-4') or i + 1 == len(actions) or actions[i + 1] != action or i == len(actions) // 2:
                    await page.evaluate('n=>elapse(n)', n)
                    n = 0
                if work and i == len(actions) // 2 and (id in ['1-2', '3-3', '4-4', '5-3', '6-2', '7-2', '7-3', '8-4']):
                    await page.screenshot(path=str(work / ('campaign-' + id + '.png')))
                if id.endswith('-4') and (n == 0) and not saw_duel:
                    battle = await page.evaluate('state()')
                    if battle.get('duel') and battle.get('hp',0)>0:
                        saw_duel = True
                        for width,height in [(320,180),(568,320),(844,390)]:
                            await page.set_viewport_size({'width':width,'height':height})
                            assert await page.evaluate("""name => {
                              const el=id=>document.querySelector(id), box=id=>el(id).getBoundingClientRect();
                              const canvas=box('#worldcanvas'), frame=box('#game'), intro=box('#duel');
                              const range=document.createRange();
                              range.selectNodeContents(el('#keeper-name'));
                              const text=range.getBoundingClientRect();
                              return canvas.top===frame.top && canvas.height===frame.height && canvas.width===frame.width
                                && !el('#duel').hidden && el('#keeper-name').textContent===name
                                && text.width>0 && text.left>=intro.left && text.right<=intro.right
                                && box('#keeper-tip').bottom<=intro.bottom && intro.right<=box('#pause').left
                                && !el('#hint').textContent;
                            }""",battle['bossName']), (id,width,height,'full-size canvas and unabridged introduction')
                        if work:
                            await page.screenshot(path=str(work/('boss-'+id+'.png')))
            for finger in list(held):
                await touch(finger, None)
            s = await page.evaluate('state()')
            assert s['mode'] in ('clear', 'homeward') and s['returns'] == 0, (id, s, errors)
            if id.endswith('-4'):
                assert saw_duel and s['hp']==0, (id,s)
            print('TOUCH PASS', id, s['t'], s['picked'], flush=True)
            if id != '8-4':
                await tap('#actions button:first-child')
            else:
                await page.evaluate('elapse(300)')
                assert await page.locator('#ending').is_visible()
                if work:
                    await page.screenshot(path=str(work / 'campaign-ending.png'))
                await tap('#endcourses')
                assert await page.locator('[data-world="8"]').is_visible()
                await tap('[data-world="8"]')
                await tap('[data-course="8-4"]')
                assert await page.evaluate("state().id==='8-4' && state().mode==='play'")
        saved = await page.evaluate("JSON.parse(localStorage.getItem('pome.courses'))")
        assert len(saved) == 32 and len(set(saved)) == 32 and (not errors), (len(saved), errors)
        print('PASS ending, all 32 saved, W8 replay. Page errors:', errors, flush=True)
        await b.close()
asyncio.run(test())
````

## checks/transition.py

2,671 bytes · SHA-256 `b5c4f044a65fae95bbe0c6e4f236b719d7be735004a9026df233484f2365ce55`

````python
"""Time a normal next-course tap after a 3.3s prefetch window. Delayed image responses model 2 Mbps + 80ms."""
import argparse, asyncio, mimetypes, statistics, shutil
from pathlib import Path
from urllib.parse import urlparse
from browser_wait import wait_until
from playwright.async_api import async_playwright

async def sample(browser, root):
    ctx = await browser.new_context(has_touch=True,is_mobile=True,viewport={'width':844,'height':390})
    await ctx.add_init_script("""document.addEventListener('click',e=>{
      if(e.target.closest('#actions button')?.textContent==='次のコースへ')window.tTap=performance.now()
    },true);
    const draw=CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage=function(img,...args){
      const result=draw.call(this,img,...args);
      if(window.tTap && !window.elapsed && img.src?.endsWith('/art/cavern.webp'))window.elapsed=performance.now()-tTap;
      return result;
    }""")
    async def serve(route):
        path=urlparse(route.request.url).path.lstrip('/') or 'index.html'
        f=root/path
        if not f.is_file():
            await route.abort()
            return
        data=f.read_bytes()
        if path.endswith('.webp'):
            await asyncio.sleep(.08+len(data)/250000)
        if path=='game.js':
            data+=b"\nwindow.nearGoal=()=>{const s=run.course.surfaces.find(s=>s.kind==='ground'&&s.x<=run.course.goal&&s.end>=run.course.goal);run.x=run.course.goal;run.y=s.y;run.support=run.course.surfaces.indexOf(s);run.grounded=true;run.vx=run.vy=0};"
        await route.fulfill(body=data,content_type=mimetypes.guess_type(path)[0])
    await ctx.route('https://pome.test/**',serve)
    page=await ctx.new_page()
    await page.goto('https://pome.test/')
    await page.locator('#begin').tap()
    await page.wait_for_timeout(3300)
    await page.evaluate('nearGoal()')
    await page.get_by_role('button',name='次のコースへ').tap()
    await wait_until(page,'window.elapsed>0')
    result=await page.evaluate('Math.round(elapsed)')
    await ctx.close()
    return result

async def main():
    async with async_playwright() as p:
        browser=await p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
        for root in args.roots:
            times=[await sample(browser,root) for i in range(3)]
            print(root,times,'median',statistics.median(times),flush=True)
        await browser.close()
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('roots',type=Path,nargs='*',default=[Path(__file__).resolve().parents[1]/'dist'])
args=parser.parse_args()
asyncio.run(main())
````

## checks/variety.mjs

2,267 bytes · SHA-256 `27e4c1ef087e61f6e9430b5c16252fd88e167e18a350c8a7fbdc1b037cac685b`

````javascript
// Optional high routes are skippable in a full clear. Exercise their takeoffs separately.
import assert from 'node:assert/strict';
import {courses,tuning} from '../dist/courses.js';
import {advance,newRun} from '../dist/physics.js';
import {keeperAttack,keeperStep} from '../dist/guardians.js';
const springRoutes=courses.filter(c=>c.surfaces.some(s=>s.kind==='spring'));
assert.equal(springRoutes.length,4);
for(const course of springRoutes){
 const index=course.surfaces.findIndex(s=>s.kind==='spring'),bud=course.surfaces[index];
 const target=index+1;
 let landed=false;
 for(const start of [.25,.5,.8]){
   for(const speed of [0,100,160]){
     const p=newRun(course);
     Object.assign(p,{x:bud.x+(bud.end-bud.x)*start,y:bud.y,grounded:true,support:index,vx:speed});
     advance(p,{direction:1,jump:true,pressed:true},tuning.step);
     assert.ok(-p.vy>tuning.jumpSpeed,course.id+' takeoff');
     for(let i=0;i<160&&!p.grounded;i++)advance(p,{direction:1,jump:true,pressed:false},tuning.step);
     if(p.support===target)landed=true;
   }
 }
 assert.ok(landed,course.id+' high route');
}
const arena=world=>courses.find(c=>c.id===world+'-4').arena;
const sample=(world,hp,fraction,index=0)=>{const a=arena(world);return keeperAttack(a,{time:a.period*fraction,hp},index)};
assert.ok(sample(5,3,.25).warning);
assert.ok(!sample(5,3,.46).warning&&sample(5,3,.46).y>sample(5,3,.39).y);
assert.ok(sample(7,4,.52).y+5<arena(7).floor-34,'feather must clear a running dog');
assert.equal(sample(8,4,.64,1),null);
assert.equal(sample(8,2,.64,1).kind,'wave');
// A player can win a whole round by baiting all three falling rocks, without stomping.
const shellCourse=courses.find(c=>c.id==='5-4'),p=newRun(shellCourse),a=shellCourse.arena;
p.y=a.floor;
for(let hp=a.hits;hp>0;hp--){
 const k=p.keeper,home=a.entry+134+(a.hits-hp)*94;
 while(k.retreat>0){p.x=a.entry;keeperStep(p,p.y,[],tuning.step)}
 p.x=home-34;
 for(let i=0;i<240&&k.rockX===null;i++)assert.ok(!keeperStep(p,p.y,[],tuning.step));
 assert.equal(k.rockX,p.x);
 p.x=a.entry;
 for(let i=0;i<240&&k.hp===hp;i++)assert.ok(!keeperStep(p,p.y,[],tuning.step));
 assert.equal(k.hp,hp-1);
}
console.log('PASS four spring-to-high-route landings, warning before rockfall, run under feather, final double wave');
````

以上で全てです
