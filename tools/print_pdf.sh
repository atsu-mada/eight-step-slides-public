#!/bin/sh
# Print Bento decks to PDF, one 1280x720 slide per page (written to pdf/, which is not kept in the repository).
# Usage (from the repository root): sh tools/print_pdf.sh essential issue tps
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
CSS='<style>@page{size:1280px 720px;margin:0}@media print{html,body{margin:0}.js .slide,.js .slide.deck{display:block!important;padding:0!important;min-height:0!important;break-after:page;border:0!important}.fit{width:1280px!important;max-width:none!important;height:720px;border-radius:0!important}.stage{transform:none!important}.script,#notes,.bar-ctl{display:none!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style></head>'
mkdir -p pdf
for f in "$@"; do
  tmp="._print_$f.html"
  CSS="$CSS" python3 -c 'import os,sys; t=open(sys.argv[1],encoding="utf-8").read(); open(sys.argv[2],"w",encoding="utf-8").write(t.replace("</head>", os.environ["CSS"], 1))' "$f.html" "$tmp"
  "$CH" --headless=new --disable-gpu --virtual-time-budget=5000 --no-pdf-header-footer --print-to-pdf="pdf/$f.pdf" "file://$PWD/$tmp" >/dev/null 2>&1
  rm -f "$tmp"
  echo "pdf/$f.pdf"
done
