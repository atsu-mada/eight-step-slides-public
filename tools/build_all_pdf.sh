#!/bin/sh
# Build the single shared PDF: the book deck (pptx, 16 slides), then the guide (index.html) and steps 1-8.
# Needs LibreOffice (soffice), Google Chrome and uv. Run from the repository root
# (after `node tools/build_pptx.js` when the deck changed):
#   sh tools/build_all_pdf.sh [out.pdf]
set -e
OUT="${1:-eight-step-slides.pdf}"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
SOFFICE="${SOFFICE:-/Applications/LibreOffice.app/Contents/MacOS/soffice}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
# Headless LibreOffice looks fonts up through fontconfig, which does not know the Mac font folders
# (Yu Gothic sits in the downloaded font assets). Without this every Japanese glyph is dropped.
cat > "$TMP/fonts.conf" <<CONF
<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig><dir>/System/Library/Fonts</dir><dir>/System/Library/AssetsV2/com_apple_MobileAsset_Font8</dir><dir>/Library/Fonts</dir><dir>~/Library/Fonts</dir><cachedir>$TMP/fc-cache</cachedir></fontconfig>
CONF
FONTCONFIG_FILE="$TMP/fonts.conf" "$SOFFICE" --headless --convert-to pdf --outdir "$TMP" pptx/books-illustrated.pptx >/dev/null 2>&1
for f in index step1 step2 step3 step4 step5 step6 step7 step8; do
  "$CH" --headless=new --disable-gpu --virtual-time-budget=5000 --no-pdf-header-footer --print-to-pdf="$TMP/$f.pdf" "file://$PWD/$f.html" >/dev/null 2>&1 || true  # Chrome may exit non-zero after printing
  [ -s "$TMP/$f.pdf" ] || { echo "could not print $f.html" >&2; exit 1; }
done
uv run --quiet --with pypdf python -I - "$OUT" "$TMP" <<'PY'
import sys
from pypdf import PdfWriter
out, tmp = sys.argv[1], sys.argv[2]
steps = ["問題の明確化", "現状把握", "目標設定", "要因解析", "対策立案", "対策実行", "効果確認", "標準化・定着"]
parts = [("books-illustrated", "仕事に効く3冊"), ("index", "問題解決8ステップ　全体ガイド")]
parts += [(f"step{i}", f"ステップ{i}　{t}") for i, t in enumerate(steps, 1)]
w = PdfWriter()
for n, title in parts:  # one bookmark per part
    start = len(w.pages)
    w.append(f"{tmp}/{n}.pdf", outline_item=title)
    print(f"{n}: pages {start + 1}-{len(w.pages)}")
w.write(out)
print(f"wrote {out}: {len(w.pages)} pages")
PY
