# 09_bukken　物件紹介ページ（社員・パートナー共有用）

社員やビジネスパートナーに、在宅でも出張先でも見てもらうための物件紹介ページです。
GitHub Pages で公開します。

**この保存先は Public です。**
GitHub 上では誰でも中身を見られます。交渉に関わる情報は置かないでください。

---

## URLは2つあります

### ① 物件一覧（★これを送ってください）

```
https://minobordo49-ship-it.github.io/bukken-share/
```

取り扱い物件が並びます。**社員・パートナーにはこの短いURLを送ってください。**
物件が増えても、このURLは変わりません。

### ② 物件ごとの直リンク

```
https://minobordo49-ship-it.github.io/bukken-share/b-yk7ftbzbxtdq/matsusaka-otsu/
                                                   ^^^^^^^^^^^^^^
                                                   推測しにくい文字列
```

特定の物件だけを見せたいときに使います。

この `b-yk7ftbzbxtdq` は `_社内メモ/_salt.txt` に控えてあります。
**変えると、配ったURLが全部切れます。** 消さないでください。

### 注意

検索には出しません（各ページの `noindex`）。
`robots.txt` は読み取りを許可しています（2026-12-05 変更）。断ってしまうと、LINEでリンクを送ったときの写真付きプレビューが作れず、検索エンジンも `noindex` の指示を読めなくなるためです。
LINEのプレビュー用の画像は `docs/ogp.png`（一覧）と、各物件の `images/01.jpg` です。物件を足すときは、ページの `og:` で始まる行も書き換えてください。
ただし**URLを知られたら見られますし、取り消すことはできません。**
見られて困る情報は載せないでください。
（交渉メモは `_社内メモ/` に置いてあり、GitHub には上がりません）

---

## フォルダ

```
09_bukken/
├─ .gitignore                      _社内メモ/ を除外
├─ docs/                           ここがそのまま公開されます
│   ├─ index.html                  入口。物件の情報は載せていません
│   ├─ robots.txt                  検索よけ
│   └─ b-yk7ftbzbxtdq/
│       ├─ matsusaka-otsu/          Easykiya（仮）
│       │   ├─ index.html           日本語・ベトナム語
│       │   ├─ en/index.html        日本語・英語
│       │   ├─ style.css
│       │   └─ images/  01.jpg〜10.jpg
│       ├─ suzuka-jike/             Rekiya
│       │   ├─ index.html
│       │   ├─ en/index.html
│       │   ├─ style.css
│       │   └─ images/  01.jpg〜10.jpg
│       └─ tsu-misato/              Easykiya
│           ├─ index.html
│           ├─ en/index.html
│           ├─ style.css
│           └─ images/  01.jpg〜10.jpg
├─ _社内メモ/                       ★GitHubに上がりません
│   ├─ _salt.txt
│   ├─ matsusaka-otsu_交渉メモ.md
│   ├─ suzuka-jike_交渉メモ.md
│   └─ tsu-misato_交渉メモ.md
└─ 2-公開.bat
```

---

## 公開の設定（2026-12-01 設定済み）

もう済んでいます。記録として残しておきます。

| 項目 | 設定 |
|---|---|
| 保存先 | https://github.com/minobordo49-ship-it/bukken-share |
| 公開範囲 | Public |
| Pages の Source | **Deploy from a branch** |
| Branch | `main` |
| Folder | **`/docs`** |

設定画面：https://github.com/minobordo49-ship-it/bukken-share/settings/pages

**GitHub Actions は使っていません。** `main` に送れば `docs/` の中身がそのまま公開されます。

### 公開されているURL

```
https://minobordo49-ship-it.github.io/bukken-share/b-yk7ftbzbxtdq/matsusaka-otsu/
```

これを社員・パートナーに送ってください。**アカウントは要りません。**

---

## 2回目以降の更新

`2-公開.bat` をダブルクリックするだけです。

---

## 困ったとき

### ページが 404 になる

まず https://github.com/minobordo49-ship-it/bukken-share/settings/pages を開いて、
次のとおりになっているか確認してください。

| 項目 | 正しい設定 |
|---|---|
| Source | **Deploy from a branch** |
| Branch | **main** |
| Folder | **/docs** |

違っていたら直して **Save**。1分から2分で直ります。

### 送ったのに内容が古いまま

GitHub が反映するまで1分から2分かかります。
そのあとも古いままなら、**Ctrl を押しながら F5** を押してください。
ブラウザが古い内容を覚えています。

### ブラウザが古い画面を覚えている

一度 404 を見たあとは、ブラウザが404を覚えていることがあります。
**Ctrl キーを押しながら F5** を押すと、読み直します。

---

## 3つの区分（2026-12-05 決定）

一覧ページは、物件を3つの区分に分けて並べています。

| 区分 | 読み | ベトナム語 | 意味 | 一覧での場所 |
|---|---|---|---|---|
| **Neokiya** | ネオキヤ | An tâm | 状態がよく、安心して持てる家。価格は高め | `#neo` |
| **Easykiya** | イージーキヤ | Dễ cho thuê | 手をかけずに、そのまま貸せる家 | `#easy` |
| **Rekiya** | レキヤ | Tiềm năng | 手を入れる・建て替えることで価値を伸ばせる家。価格はいちばん手頃 | `#re` |

区分ごとに見せたいときは、URLの最後に付けて送ります。

```
https://minobordo49-ship-it.github.io/bukken-share/#re
```

2026-12-05 時点：松阪＝Easykiya（仮）、鈴鹿市寺家＝Rekiya、津市美里町南長野＝Easykiya（井村さん指示）。

物件を足すときは、その区分の `<section class="grade">` の中の `<ul class="cards">` にカードを貼り、
上の入口（`.gnav`）の「◯件」も書き換えます。区分に物件が1件もないときは「準備中」の文（`grade-empty`）を出しておきます。

Akiyaサイト（空き家の管理人）の物件一覧も、同じ3つの区分のタブで分けています（`07_property-lp/data/_書き方.md`）。

---

## 物件の段階と価格の出し方（3段階）

物件ごとに、いまどの段階にあるかでバッジと価格の出し方を変えます。

| 段階 | バッジ | 価格の出し方 | 使う場面 |
|---|---|---|---|
| ① 紹介中 | 紹介中（白地に黒枠） | 市場での掲載価格を表示 | 市場に出ている物件を投資家に紹介する。問い合わせが来たら交渉に入る |
| ② 価格応相談 | 価格応相談（黒） | **載せない**。「価格はお問い合わせください」 | 当社が売主と交渉している間 |
| ③ 販売中 | 販売中（赤） | **当社の販売価格**を表示 | 当社が所有している物件 |

物件が①→②→③と進んだら、バッジと価格の行を書き換えてください。

2026-12-05 から、価格を出す方針に変えました（井村さんの指示）。

| 物件 | 段階 | 表示している価格 |
|---|---|---|
| 松阪市大津町 | ① 紹介中 | 10万円（掲載価格） |
| 鈴鹿市寺家 | ① 紹介中 | 28万円（掲載価格） |
| 津市美里町南長野 | ① 紹介中 | 98万円（掲載価格） |

掲載元の「表面利回り」は載せていません。楽待では「想定30%以上は一律30%と表記」とされていて、根拠のある数字ではないためです。

ベトナム語は「100.000 yên」、英語は「¥100,000」のように書いています。
Akiyaサイトでは `data/properties.json` の `price` に数字を入れ、`priceOnRequest` を `false` にしています。

### 書き換える場所

**一覧ページ**（`docs/index.html`）のカードの中

```html
<!-- 価格応相談 -->
<span class="status status-soudan"><span class="ja">価格応相談</span><span class="vi">Giá thương lượng</span></span>

<!-- 販売中 -->
<span class="status status-hanbai"><span class="ja">販売中</span><span class="vi">Đang bán</span></span>

<!-- 紹介中 -->
<span class="status status-shoukai"><span class="ja">紹介中</span><span class="vi">Đang giới thiệu</span></span>
```

販売中にしたら、カードの価格の行も書き換えます。

```html
<p class="price">
  <span class="ja">販売価格　380万円</span>
  <span class="vi">Giá bán: 3.800.000 yên</span>
</p>
```

ベトナム語では「万円」の単位がなじまないため、**円で全部の桁を書きます**（桁区切りはベトナム式の「.」）。

**物件ページ**（`docs/b-.../物件名/index.html`）は2か所です。

- 写真の上（`MIE / MATSUSAKA` の右）のバッジ
- 物件概要の表の「販売状況」と「賃料・価格」の行

### 一覧ページの説明欄

一覧ページの上にある「バッジの意味」の説明には、**紹介中・販売中・価格応相談** の3つを載せています。

### ①・②の段階で気をつけること

①と②は、当社がまだ所有していない物件を、売る・貸す相手を探す形で見せることになります。
宅建業の免許があるかどうかで、載せてよい内容や必要な表示が変わる可能性があります。
投資家に本格的にURLを回す前に、免許の有無と広告のルールを確認してください。
③の自社所有の物件は、この心配はありません。

---

## 物件を追加するとき

2か所を直します。

### 1. 物件ページを作る

`docs/b-yk7ftbzbxtdq/matsusaka-otsu/` を**フォルダごとコピー**して、
物件名のフォルダを作ります。

```
docs/b-yk7ftbzbxtdq/
├─ matsusaka-otsu/
└─ tsu-shinmachi/      ← 例
```

フォルダ名は**英数字とハイフンだけ**。日本語は使えません。
中の `index.html` と `images/` を差し替えます。

### 2. 一覧にカードを足す

`docs/index.html` を開くと、次のコメントで囲まれた部分があります。

```html
<!-- ▼ 物件をふやすときは、この <li> ごとコピーしてください -->
<li class="card">
  ...
</li>
<!-- ▲ ここまでが1物件 -->
```

この `<li>` を丸ごとコピーして、下に貼り付け、
リンク先・写真・物件名・諸元を書き換えます。

### 3. `2-公開.bat` をダブルクリック

1分から2分で反映されます。

---

## 社内メモ入りの版について

交渉メモと「売主に確認すること」が入った版は、
`03_web/bukken/matsusaka-otsu/` にあります。**GitHubには上げていません。**

井村さんの確認用アーティファクトは、そちらを公開したものです。
https://claude.ai/artifact/LP6PQLPrRSgqDgQvbtg2Br

| | 置き場所 | 社内メモ | 見られる人 |
|---|---|---|---|
| 社内版 | `03_web/bukken/matsusaka-otsu/` | あり | 井村さんのみ（アーティファクト） |
| 共有版 | `09_bukken/docs/b-.../matsusaka-otsu/` | なし | URLを知っている人 |

両方を直すときは、`index.html` の違いが**社内メモのブロックだけ**である点に注意してください。
