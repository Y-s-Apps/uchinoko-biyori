# うちのこ日和

写真の犬や猫をそっくりなペットにして、ごはん・おやつ・なでなででのんびり育てるWebアプリです。

いちばんのおすすめは LINE です。LINE のアプリで https://miniapp.line.me/2012410265-PutgsCLS をひらくと、そのまま遊べます。データは本人確認のうえサーバーに保存されます。

ホーム画面版もあります。iPhone の Safari で https://y-s-apps.github.io/uchinoko-biyori/ を開き、共有ボタンから「ホーム画面に追加」を選ぶと、アプリのように全画面で使えます。
データはその端末の中に保存されます。

## 中身

- `CLAUDE.md` … 開発の進め方と、毎回守ること（Claude向けのメモ）
- `docs/notes/` … ファイルごとの細かい注意（さわるところの分だけ読む）
- `docs/product.md`・`docs/design.md`・`docs/guardrails.md` … 3つの基準書（目的と成功基準／見た目と操作／越えない線）
- `docs/PROJECT.md` … 仕様、数値、決めたこと、更新履歴
- `src/` … アプリのもとになるファイル。`sh src/build.sh` を実行すると、公開用の `index.html` と `sw.js` を組み立てます
- `src/icons/` … アイコンの元データ（1024px）と、描き直すときのスクリプト
- `tools/smoke.py` … スマホ幅での動作確認（スクリーンショットとエラーの確認）
