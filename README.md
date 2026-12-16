# 問題解決8ステップ 説明スライド

仕事に効く考え方（本の紹介3回）と、問題解決8ステップ（8回）の説明用スライドです。1回5分です。事例と数値はすべて説明用の架空のものです。

## 使い方

1. このページ右上の **Code → Download ZIP** でダウンロードし、展開します。
2. `index.html` をブラウザで開きます（全体ガイド）。本の紹介は `essential.html` → `issue.html` → `tps.html`、続いて `step1.html` 〜 `step8.html` です。
3. `←` `→` キーでスライドを移動、`N` キーで読み上げ原稿を表示します。

## 中身

| ファイル | 内容 |
|---|---|
| `index.html` | 全体ガイド |
| `essential.html` | 第1部　エッセンシャル思考（何をやる？、12枚） |
| `issue.html` | 第2部　イシューからはじめよ（何に答える？、11枚） |
| `tps.html` | 第3部　トヨタ生産方式とトヨタの問題解決（どう解く？、12枚） |
| `step1.html` 〜 `step8.html` | 各ステップのスライド |
| `pdf/` | 同じ内容のPDF（スライドと読み上げ原稿） |
| `books-bento.html` | 以前の3冊紹介（13枚）。第1部〜第3部の作成元として残している |
| `img/books/` | 本の紹介スライドの図解（Codexで生成、プロンプトは同じ名前の `.prompt.txt`） |
| `pdf/books-bento.pdf` | 以前の3冊紹介スライドのPDF |
| `pdf/essential.pdf` `pdf/issue.pdf` `pdf/tps.pdf` | 第1部〜第3部のPDF（スライドのみ） |
| `pptx/books-illustrated.pptx` | 3冊の1枚絵を中心にしたPowerPoint版（16枚、各本の扉に表紙、各本の「仕事ではこう効く」と「取り戻せる時間」入り、発表者ノートに読み上げ原稿） |
| `pptx/value-samples.pptx` | 「仕事にどう効くか」のサンプル（自己診断、本ごとの困りごと→変化、取り戻せる時間。事例と数字は架空。作るのは `tools/build_value_samples.js`。困りごと→変化と取り戻せる時間は `tools/value_slides.js` を本番と共有） |
| `img/covers/` | 4冊の表紙画像（書影：版元ドットコム） |
| `tools/` | 第1部〜第3部を作るスクリプト（`python3 tools/build_books.py`、PDFは `sh tools/print_pdf.sh essential issue tps`、PowerPoint版は `NODE_PATH=<pptxgenjsのnode_modules> node tools/build_pptx.js`） |
