# 問題解決8ステップ 説明スライド

仕事に効く考え方（本の紹介）と、問題解決8ステップ（8回）の説明用スライドです。1回5分です。事例と数値はすべて説明用の架空のものです。

## まず読むもの

**[`eight-step-slides.pdf`](eight-step-slides.pdf)**（89ページ）に全部が入っています。しおり（目次）から各パートへ飛べます。

| ページ | 内容 |
|---|---|
| 1〜16 | 仕事に効く3冊（エッセンシャル思考、イシューからはじめよ、トヨタ生産方式）と、トヨタの問題解決 |
| 17〜22 | 問題解決8ステップ　全体ガイド |
| 23〜89 | ステップ1〜8（スライドと読み上げ原稿） |

## 発表に使うファイル

| ファイル | 内容 |
|---|---|
| `pptx/books-illustrated.pptx` | 本の紹介のPowerPoint（16枚、発表者ノートに読み上げ原稿） |
| `index.html` | 8ステップの全体ガイド |
| `step1.html` 〜 `step8.html` | 各ステップのスライド |
| `essential.html` `issue.html` `tps.html` | 本の紹介のHTML版（3回、PowerPoint版より前に作ったもの） |

HTMLはブラウザで開き、`←` `→` キーでスライドを移動、`N` キーで読み上げ原稿を表示します。

## 作り直すとき

| ファイル | 内容 |
|---|---|
| `tools/build_pptx.js` | PowerPoint版を作る（`NODE_PATH=<pptxgenjsのnode_modules> node tools/build_pptx.js`）。「仕事ではこう効く」と「取り戻せる時間」は `tools/value_slides.js` |
| `tools/build_all_pdf.sh` | `eight-step-slides.pdf` を作る（LibreOffice、Google Chrome、uv が必要。`sh tools/build_all_pdf.sh`） |
| `tools/build_books.py` | HTML版の本の紹介を作る（`python3 tools/build_books.py`）。作成元は `tools/source/books-bento.html` |
| `tools/print_pdf.sh` | HTML版の本の紹介を1枚ずつPDFにする（`sh tools/print_pdf.sh essential issue tps`、出力は `pdf/`） |
| `img/` | 図解（`img/books/`、Codexで生成、プロンプトは同じ名前の `.prompt.txt`）、表紙（`img/covers/`、書影：版元ドットコム）、ステップの挿絵 |
