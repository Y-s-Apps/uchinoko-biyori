# Claude版（アーティファクト）の出し方と注意

**いつ読むか：** Claude版を出しなおす前と、`src/claude_head.html` をさわる前。ぼうけんの Claude版だけの注意は `pome.md`、ランは `run.md`。

毎回守る決まりは `CLAUDE.md`、仕様と数値は `docs/PROJECT.md` が正です。ここには、ファイルごとの注意と、直すときに引っかかりやすいところだけを書きます。2026-12-28 に `CLAUDE.md` と `docs/HANDOFF.md` から文をそのまま移しました（「◯回目」は、その注意が生まれた作業の番号）。


## ファイルごとの注意

| 場所 | 中身 |
| --- | --- |
| `src/claude_head.html` | Claude版の アーティファクトの 1行目（いまの 版と 同じ `<!doctype html>…<body>`。`build.sh` が `out/claude/index.html` を これと `</body></html>` で 包む。2026-11-22 P5） |

## 出し方と決まり

- **Claude版。** **2026-12-03 から 出す 道具は `Artifact` の publish**（`url` に 下の URL・`file_path` に 中身 `src/out/uchinoko-claude.html` の 写し。道具が `src/claude_head.html` と 同じ 1行目で 包む。`capabilities`・`contract`・`files` は はぶく＝権限と ほかの ファイルは のこる。出す 前に `list`〈`scope: files`〉と `read` で 前の 版が 記録どおりか。くわしくは すぐ下の「いまの道具での手順」・記録は `docs/HANDOFF.md`）。下は 前の 道具（`publish_files`）の 書き方で、守る ことは 同じ。https://claude.ai/artifact/AwQ68i8D2TL3L2vfC9Bnqs に `src/out/claude/` の 中（`index.html`＝`build.sh` が いまの 版と 同じ 1行目 `src/claude_head.html` と うしろの 行 `</body></html>` で 包んだ もの、うちのこランの `run-<ハッシュ>.js`、ぼうけんの `games/pome/` の 41ファイル〈2026-12-02。`as` は `games/pome/…`〉）を `publish_files` で 同じURLのまま公開し直します（slug は UUID `507aa3eb-87ee-4ddc-80e3-61638a697f56`。ゲームが かわって ファイルの 名前が かわったら 前の `run-*.js` を `remove` に。`contract` も はぶく。**files は かわった ものだけ**〈patch〉＝ふだんは `index.html` だけ、`games/pome/` を 直した ときは その ファイルも。出す 前に `list_files` の sha256 が 記録と 同じか 確かめる）。**ぼうけんの ファイルを 出す 前に、その チャットで 出す ファイルを ぜんぶ 読みます**（ゲームは オーナーが AI で 作った キットが もと＝出す ものは 見てから 出す）。ゲームは アーティファクトの ページと 同じ オリジンの iframe で うごくので、`python3 tools/pome_check.py` の 語の 検査を 通してから（`docs/PROJECT.md` 6章）。`capabilities` ははぶいて、いまの宣言（db のルール、user・sample・downloads）を引きつぎます。権限を足すときは、`docs/PROJECT.md` の「安全のための決まり」にある宣言を全部書いたうえで足します。

- **いまの道具（`Artifact` の publish）での手順：** **48回目から 出す 道具が かわった＝`Artifact` の publish（`url` に この URL・`file_path` に 中身 `src/out/uchinoko-claude.html` の 写し。`capabilities`・`contract`・`files` は はぶく＝ほかの ファイルと 権限は のこる）。道具が `src/claude_head.html` と 同じ 1行目で 包む＝のった `index.html` は `src/out/claude/index.html` と 中身が 同じで、さいごの 改行の 場所だけ ちがう（`…</script>\n\n</body></html>`。だから sha256 は 手元の `3b46bc7d…` と ちがう。くらべる ときは 1行目 531バイトの あとの 中身を `uchinoko-claude.html` と）。** 出す 前に：`list`（`scope: files`）で 前の 版が 記録どおりか → `read`（`path: index.html`）で 手元の 前の ビルドと 同じか → publish（はじめは「見ていない」と ことわられて ちがいが 出る → ちがいが ぜんぶ 自分の 直しなのを 確かめて もう 1回）。

- **前の道具（`publish_files`）での手順：** **出し方：** `sh src/build.sh` が `src/out/claude/` に そのまま 出せる 形（`index.html`＝いまの 版と 同じ 1行目 `src/claude_head.html`＋中身＋`</body></html>`、`run-<ハッシュ>.js`、`games/pome/`〈ルートの 写し〉）を 作る → `publish_files`（slug は UUID `507aa3eb-87ee-4ddc-80e3-61638a697f56`。短い id は ことわられる。`base_version` は `get_artifact` の version。**files は かわった ものだけ**〈patch。ふだんは `index.html` だけ・`games/pome/` を 直した ときは その ファイルも＝`as` は `games/pome/…`〉、`capabilities`・`contract`・`title` は はぶく。ランの ゲームが かわって 名前が かわったら 前の `run-*.js` を `remove`）。出す 前に `list_files` の sha256 が 記録と 同じか 確かめる。**ゲームの ファイルを 出す ときは、その チャットで 出す ファイルを ぜんぶ 読んでから**

## ためしのアーティファクト（消さない）

- **ためしの アーティファクト「うちのこ日和 ぼうけん ためし」（45回目）：https://claude.ai/artifact/RMWrQSJJPTHnp6LjXLEBj6** （slug `c538999d-a3fb-47a0-bee3-430159244ee9`・version `1796136571-cfd2`・自分だけ）。**役目は おわった**（46回目：オーナーの iPhone の Claude アプリで 6つ とも ○ → Claude版に 入れた）。記録として のこしている（`delete_artifact` は オーナーが たのんだ ときだけ）。もとは `tools/pome/claude_probe/`
- ためしの アーティファクト「うちのこ日和 P5 ためし」：https://claude.ai/artifact/G6JjwCoMcYMZ96pctVrYQF （slug `7a36bb48-06ef-452f-8c27-c7e849d00828`。ほんものとは べつ。セーブの キーは `uchinoko-p5test:`、ためしの 子「ためし」、db だけ 宣言）。**2026-11-27 オーナー決定：のこす**（`delete_artifact` は オーナーが たのんだ ときだけ）
- 見本 5（slug `81f73f8f-…`）・見本 4（slug `11962d6f-…`）・見本 3（slug `fc7cec86-…`）・見本 2 も 記録として のこしている。
