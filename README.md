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

検索には出しません（`noindex` ＋ `robots.txt`）。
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
│       └─ matsusaka-otsu/
│           ├─ index.html
│           ├─ style.css
│           └─ images/  01.jpg〜10.jpg
├─ _社内メモ/                       ★GitHubに上がりません
│   ├─ _salt.txt
│   └─ matsusaka-otsu_交渉メモ.md
├─ 1-初回設定.bat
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
