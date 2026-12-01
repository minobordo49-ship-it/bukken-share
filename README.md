# 09_bukken　物件紹介ページ（社員・パートナー共有用）

社員やビジネスパートナーに、在宅でも出張先でも見てもらうための物件紹介ページです。
GitHub Pages で公開します。

**この保存先は Public です。**
GitHub 上では誰でも中身を見られます。交渉に関わる情報は置かないでください。

---

## URLの考え方

検索には出さず（`noindex` ＋ `robots.txt`）、
**推測しにくい文字列のフォルダ**に置くことで、
URLを知っている人だけが辿り着けるようにしています。

```
https://minobordo49-ship-it.github.io/bukken-share/b-yk7ftbzbxtdq/matsusaka-otsu/
                                                   ^^^^^^^^^^^^^^
                                                   推測しにくい文字列
```

この文字列は `_社内メモ/_salt.txt` に控えてあります。
**変えると、配ったURLが全部切れます。** 消さないでください。

### 注意

URLを知られたら見られます。**取り消すことはできません。**
見られて困る情報は、このページに載せないでください。
（交渉メモは `_社内メモ/` に置いてあり、GitHub には上がりません）

---

## フォルダ

```
09_bukken/
├─ .github/workflows/pages.yml     公開の自動化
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

## はじめての公開（1回だけ）

### 1. GitHub で空の保存先を作る

https://github.com/new を開いて、

- Repository name … `bukken-share`
- **Public** を選ぶ
- **README も .gitignore も追加しない**（空のまま作る）

作成後のURL（`https://github.com/minobordo49-ship-it/bukken-share`）をコピーしておきます。

### 2. `1-初回設定.bat` をダブルクリック

URLの貼り付けを求められるので、1でコピーしたものを貼って Enter。

### 3. GitHub で Pages を有効にする

1. `https://github.com/minobordo49-ship-it/bukken-share` を開く
2. 上の **Settings**
3. 左メニューの **Pages**
4. Build and deployment の **Source** を **GitHub Actions** にする

2〜3分で公開されます。

### 4. できあがったURL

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

**ほとんどの場合、Pages の設定がオンになっていません。**

1. https://github.com/minobordo49-ship-it/bukken-share/settings/pages を開く
2. 「Build and deployment」の **Source** が **「GitHub Actions」** になっているか確認する
3. なっていなければ、そう変える
4. そのあと `2-公開.bat` をダブルクリックして、もう一度送る
5. 2分から3分待つ

### 設定したのに、まだ 404

公開の作業が失敗しているかもしれません。

https://github.com/minobordo49-ship-it/bukken-share/actions

を開いて、一番上の行に**赤い×**が付いていたら失敗しています。その行を押すと理由が出ます。

緑のチェックなら成功しているので、あと1分ほど待ってから、もう一度URLを開いてみてください。

### ブラウザが古い画面を覚えている

一度 404 を見たあとは、ブラウザが404を覚えていることがあります。
**Ctrl キーを押しながら F5** を押すと、読み直します。

---

## 物件を追加するとき

`docs/b-yk7ftbzbxtdq/` の中に、物件ごとのフォルダを作ってください。

```
docs/b-yk7ftbzbxtdq/
├─ matsusaka-otsu/
└─ （次の物件）/
```

フォルダ名は英数字で。日本語は使えません。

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
