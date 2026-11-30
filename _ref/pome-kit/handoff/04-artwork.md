# 第4部　全画像・復元原文

ピクセルデータは元のPNG／WebPファイルのBase64で格納した。1画像ずつ分割し、コードの仕様だけを読む際に画像データまで入力コンテキストに入れる必要がないようにした。SVGは第3部に原文を収録。実ファイルはZIP内の同じパスにある。

| 配置先／Base64全文 | 寸法 | bytes | SHA-256 |
|---|---:|---:|---|
| [dist/art/cards/dusk.webp](assets/cards-dusk.webp.md) | 240×120 | 8734 | `8877d202f9f1a3f723ad520f95e539f67bb3a6cfa773579d80da137850d65bd3` |
| [dist/art/cards/gust.webp](assets/cards-gust.webp.md) | 240×80 | 5490 | `b1038807246e6c4480cd95b53b5b4773c2d5b9fe50d81c69bad04cf3c7ff344e` |
| [dist/art/cards/highland.webp](assets/cards-highland.webp.md) | 240×80 | 5114 | `f64b1d3cb302985b19bcf38f3baa4792bc834bc01a7082f7659f0bd7be431a41` |
| [dist/art/cards/meadow.webp](assets/cards-meadow.webp.md) | 232×155 | 11226 | `b7aa906aa1d1ac9da42eb47bec6a3a178fcaf0b58cfeb13fc78fece7e0d1e15c` |
| [dist/art/cards/snow.webp](assets/cards-snow.webp.md) | 240×120 | 9040 | `72b739df90d8cf88c9e0d2b953d0a293d948ac07acd24ce0798cb859137d0be3` |
| [dist/art/cards/valley.webp](assets/cards-valley.webp.md) | 232×155 | 9692 | `3497850cc460f8af0614fc77c269c4d0adc06b0a8dc66b9efe5e4a583dbe4cf8` |
| [dist/art/cards/village.webp](assets/cards-village.webp.md) | 240×120 | 6728 | `d1c0f9dafeb4c02da33b90562114dbbb21527b025823014e0e2b5079236231b4` |
| [dist/art/cards/woodland.webp](assets/cards-woodland.webp.md) | 240×80 | 7364 | `45ba6d31cd7204770b2b5a78fb13a9f96abb89243bad7c7fa7274c4a7ab62e99` |
| [dist/art/cavern.webp](assets/cavern.webp.md) | 960×540 | 68786 | `28fa6de036e5417836232701d8bfdc6ca60ae8353e7f73d58424dc4397839077` |
| [dist/art/dusk.webp](assets/dusk.webp.md) | 960×480 | 120114 | `3ac5545dbafc516eb9b854f2b51db39dedc35c79a9ef71e1210a57d8cdb85578` |
| [dist/art/fortress.webp](assets/fortress.webp.md) | 960×540 | 67096 | `a4055c3201637059eb129538cc2bf61fce46faea2605c6b23fd750c476d26081` |
| [dist/art/gust.webp](assets/gust.webp.md) | 1024×341 | 104302 | `27c9633edcb6010b7c2ed0934238a798bed4171298fe43e72300470f15629b16` |
| [dist/art/highland.webp](assets/highland.webp.md) | 1024×341 | 94498 | `fe8761b85feff323793dc42ce8456c31438237f8511dd28a40c330f4ce35523b` |
| [dist/art/homecoming.webp](assets/homecoming.webp.md) | 1600×900 | 366608 | `33edb6321ec54b00bba94c5165089184715fac1ed85b7d0bac9bd159829c9e15` |
| [dist/art/icons/pome-180.png](assets/icons-pome-180.png.md) | 180×180 | 68292 | `b7396d0d0805e77d4aa841e1580754ff3341428a83016ffc0d9d6e6624a485b1` |
| [dist/art/icons/pome-192.png](assets/icons-pome-192.png.md) | 192×192 | 76631 | `7c4c5a0d0634dc3315f6284f34ea3c600697d72ea8ada154a328c9e2be240038` |
| [dist/art/icons/pome-512.png](assets/icons-pome-512.png.md) | 512×512 | 437226 | `059bef6759b33a7221ca4d00bf598ceaca99321335c38d6b03e6faf8607a23c7` |
| [dist/art/logo.png](assets/logo.png.md) | 269×112 | 5424 | `1692f48e14ad224b4420b3f775e7c08c04a02bfc3952e1346f6987a436e43cc3` |
| [dist/art/meadow.webp](assets/meadow.webp.md) | 960×640 | 128650 | `cfe11e3a0ad3638e0a47051317c50a8ccf697b001ed16b4a3473fbc11513eccc` |
| [dist/art/snow.webp](assets/snow.webp.md) | 960×480 | 135566 | `e0bccfd2661c8f6c9bf94ddd58ab1ad179b759c720845860ccdbb6f142ae285d` |
| [dist/art/title.webp](assets/title.webp.md) | 1672×941 | 409772 | `baf9b5000b2f7632f8365086a8f7cba5113f1f518e1314d2261e127705ece2c0` |
| [dist/art/valley.webp](assets/valley.webp.md) | 960×640 | 124898 | `957caacea4448eb9f2ce0e04e26440ecad95f6567a59f32a13e05eca70929355` |
| [dist/art/village.webp](assets/village.webp.md) | 960×480 | 101800 | `382dbcd5e676d541541f969df3af55e0df3e2b127cdab79b53ed6a6d21a5cc88` |
| [dist/art/woodland.webp](assets/woodland.webp.md) | 1024×341 | 131972 | `60214ff433a44eb44fb3791759fabbe204e26dd19940ffc4275db8f11105b93a` |

復元するときは対応するコードフェンス内のBase64本文だけを連結してデコードし、左列のパスへバイナリで書き出す。UTF-8の文字列として画像ファイルに書き込まない。寸法、バイト数、SHA-256の3点を確認する。
