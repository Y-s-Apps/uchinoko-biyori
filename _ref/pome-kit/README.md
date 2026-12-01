# 『ポメと風の帰り道』移植キット（2026-12-01 に 組みこんだ 版）

うちのこ日和の リポジトリの 外で 作られた ゲーム（スマホ横持ちの 2D 横スクロール。全32面・8体の 番人）の 移植キット `pome-integration.zip` を、オーナーが チャットに 添付して くれた もの。

- **出どころ（2026-12-01 オーナーに 確かめた。診断 D-9）：** キットは **オーナーが AI で 作った もの**（コード・絵とも その 生成物。仕様書 `handoff/01-spec.md` の 公開先は ChatGPT の サイト）。人から もらった 素材・よその 作品の 写しは 入っていない（オーナーの 説明）。
- **つかって よい 条件：** オーナー自身の 作った もの として、うちのこ日和（無料・広告なしの ホーム画面版）で つかっている。**お金に かかわる 形（LINE版の 広告・課金など）で つかう 前に、作った AI サービスの 利用規約（生成物を 商用に つかえるか・表示が いるか）を オーナーが 確かめ、専門家にも きく**（`docs/PROJECT.md` 5章「ぼうけん」）。

`_` の フォルダなので GitHub Pages にも プロジェクトの ナレッジにも 出ない（読むだけ）。

| 場所 | 中身 |
| --- | --- |
| ルートの `games/pome/` | キットの `dist/`（ゲームの 実ファイル 41こ）が もと。公開 URL は https://y-s-apps.github.io/uchinoko-biyori/games/pome/ 。**2026-12-01 から うちのこ日和で 直している**（`tools/pome/CHANGES.md`・`tools/pome/SHA256SUMS`・`tools/pome/routes.json`）。`build.sh` は 作らない・さわらない |
| `handoff/01-spec.md`〜`05-verification.md` | キットの 仕様書（01 操作・保存・物理・組みこみ方〈8節〉、02 全32面の データ、03 全ソース、04 画像の 一覧、05 検証）。`handoff/assets/`（画像の Base64、約3.3MB）は `games/pome/art/` と 同じ 中身なので 入れていない |
| `checks/`・`routes.json` | キットの ためし（Node・Playwright）と 32面の 入力の 記録 |
| `SHA256SUMS` | キットの 中身の ハッシュ（`dist/…` の 行は `games/pome/…` と 同じ） |
| `CLAUDE-PROMPT.md` | キットに ついていた 移植の 依頼文 |

- ZIP：`pome-integration.zip`（5,265,485 バイト、sha256 `1b280c15e02329b88f9b724b5f998291484b72e87e62fa7585c1132b33db8fa2`）。85 ファイル ぜんぶ `SHA256SUMS` と 同じだった。
- 入口（うちのこ日和の 側）は `src/js_pome.js`・`src/pome.css`・`src/build.sh` の `POME_HOME`（ホーム画面版だけ）。決めた ことは `docs/PROJECT.md` 5章「ぼうけん（ポメと風の帰り道）」。

## たしかめ方

```sh
python3 tools/pome_check.py           # games/pome/ を SHA256SUMS と 照合・語の 検査（P-1）・キットの Node の ためし 6つ（ice ほか）
python3 tools/pome_check.py --hard    # ＋ W6 の しかけ ごとの かたさ（tools/pome/w6_hardness.mjs。10分ほど）
python3 tools/pome_check.py --touch   # ＋ キットの touch_campaign.py（routes.json で 32面を 2本の 指で 再生）
python3 tools/pome_check.py --app     # ＋ うちのこ日和の 中で（iframe）：氷・風・回転・クリアの 記録・ホーム画面に 追加・親へ もどる
python3 tools/pome_check.py --app --url https://y-s-apps.github.io/uchinoko-biyori/   # 公開 URL で
python3 tools/pome_check.py --app --url https://y-s-apps.github.io/uchinoko-biyori/ --mirror   # 公開 URL に とどかない 作業環境（オリジンは 公開の まま・ファイルは 手元）
```

## 新しい キットが 来たら

1. ZIP を あたらしい 空の フォルダに 展開して、`sha256sum -c SHA256SUMS` で 照合する。**置きかえる 前に 語の 検査を 新しい `dist/` に かける**（`python3 -c "import sys; sys.path.insert(0,'tools'); import pome_check; sys.exit(0 if pome_check.words('<展開した フォルダ>/dist') else 1)"`。2026-12-01 診断 P-1：ゲームは うちのこ日和と 同じ オリジンで うごくので、親の ページ・セーブ・外への 通信に さわる 語が ない ことを 見る。ひっかかったら その 行を 読んでから。`docs/PROJECT.md` 6章「ぼうけん」）。
2. `games/pome/` を 新しい `dist/` で まるごと 置きかえる（ファイルが へる ことも あるので 先に 消してから コピー）。この フォルダ（`_ref/pome-kit/`）の `handoff/0*.md`・`checks/`・`routes.json`・`SHA256SUMS`・`CLAUDE-PROMPT.md` も 置きかえる。**そのあと `tools/pome/CHANGES.md` の 直しを 入れなおす**（キットの 新しい 版で 同じ 直しが いるかを 見て。W6 の しかけを 入れなおしたら `node tools/pome/ice_design.mjs` と `node tools/pome/make_routes.mjs 6-1 6-2 6-3 6-4`）→ `python3 tools/pome_check.py --write-sums`。
3. **保存の キー（`pome.courses`・`pome.clear.<id>`）が かわっていないか** 仕様書 01 の 4節で 見る（かわっていたら 古い 記録の 移行が キットに あるか）。うちのこ日和は この キーを 読むだけ（入口の「クリア ◯ / 32」）。
4. `#home`・`#ending`（よこむきの「×」を 出す ため 親が 見る）と、manifest・アイコンの 場所が かわっていないか。
5. `python3 tools/pome_check.py --touch --app` → `sh src/build.sh` → `python3 tools/smoke.py`。
