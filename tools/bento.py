"""Small helpers that write Bento-style 1280x720 slides in the format of books-bento.html.

Each slide is a list of absolutely positioned boxes, texts, lines and pictures on a 1280x720
stage. The page shell (CSS, navigation, notes, print) is copied from books-bento.html so every
deck behaves the same.
"""
import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

INK = "#111827"
MUTED = "#4B5563"
LIGHT = "#D1D5DB"
PEACH = "#FAD4C0"
BLUE = "#80A1C1"
PALE = "#DCE6F0"
CREAM = "#FFF5E6"
LINE = "#E9DCC9"
WHITE = "#FFFFFF"
RED = "#DC2626"
GREEN = "#16A34A"
FONT = "'Yu Gothic','YuGothic',sans-serif"

_uid = [0]


def R(x, y, w, h, fill=WHITE, border=None, bw=1.3333, r=11.5):
    b = f"border:{bw}px solid {border};" if border else ""
    return (f'<div style="position:absolute;left:{x:.1f}px;top:{y:.1f}px;width:{w:.1f}px;height:{h:.1f}px;'
            f'background:{fill};border-radius:{r}px;box-sizing:border-box;{b}"></div>')


def T(x, y, w, h, text, pt, color=INK, weight=700, align="left", valign="flex-start", lh=1.15, ls=0):
    t = html.escape(text)
    return (f'<div style="position:absolute;left:{x:.1f}px;top:{y:.1f}px;width:{w:.1f}px;height:{h:.1f}px;'
            f'display:flex;flex-direction:column;justify-content:{valign};"><div style="font-family:{FONT};'
            f'font-size:{pt}pt;font-weight:{weight};color:{color};text-align:{align};line-height:{lh};'
            f'white-space:pre-wrap;letter-spacing:{ls}pt">{t}</div></div>')


def IMG(src, x=77.1, y=36.5, w=1125.8, h=633.6):
    return f'<img src="{src}" alt="" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:11.5px">'


def ARROW(x1, y1, x2, y2, color=INK, width=3.3333, dash=None):
    _uid[0] += 1
    mid = f"m{_uid[0]:04d}"
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<defs><marker id="{mid}" markerWidth="4" markerHeight="4" refX="2.2" refY="2" orient="auto" '
            f'markerUnits="strokeWidth"><path d="M0,0 L4,2 L0,4 z" fill="{color}"/></marker></defs>'
            f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{width}"{d} '
            f'marker-end="url(#{mid})"/>')


def LINE_(x1, y1, x2, y2, color=INK, width=2, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{width}"{d}/>'


# ---- composite blocks -------------------------------------------------------------------

def card(x, y, w, h, label, body, fill=WHITE, pt=20, lh=1.25, sub=None, sub_pt=13, valign="flex-start"):
    """A card with a small label and a body. fill=INK makes a dark card."""
    dark = fill == INK
    border = None if fill not in (WHITE,) else LINE
    lab_c = PEACH if dark else (INK if fill in (PEACH, BLUE, PALE) else MUTED)
    body_c = WHITE if dark else INK
    out = [R(x, y, w, h, fill, border)]
    if label:
        out.append(T(x + 28.8, y + 26.9, w - 57.6, 28.8, label, 12, lab_c))
    top = y + (62.4 if label else 26.9)
    sub_h = 0
    if sub:
        sub_h = 30 + 22 * sub.count("\n")
    out.append(T(x + 28.8, top, w - 57.6, y + h - top - 24 - sub_h, body, pt, body_c, lh=lh, valign=valign))
    if sub:
        out.append(T(x + 28.8, y + h - 24 - sub_h, w - 57.6, sub_h, sub, sub_pt,
                     LIGHT if dark else MUTED, weight=500, lh=1.3))
    return "".join(out)


def pill(x, y, w, h, text, fill=CREAM, pt=16, color=INK, border=None):
    return R(x, y, w, h, fill, border, r=h / 2) + T(x, y, w, h, text, pt, color, align="center", valign="center")


def header(kicker, title):
    return (T(48, 40.3, 768, 28.8, kicker, 12, MUTED, ls=1)
            + T(48, 74.9, 1184, 67.2, title, 30))


def rows(items, x=48, y=168, w=1184, row_h=None, mark_w=170):
    """NG / OK rows: items = [(mark, text, why), ...]; mark starts with NG or OK."""
    row_h = row_h or (504 / len(items))
    out, svg = [], [LINE_(x, y, x + w, y, INK, 1.3333)]
    for k, (mark, text, why) in enumerate(items):
        yy = y + k * row_h
        c = RED if mark.startswith("NG") else GREEN
        out.append(T(x, yy, mark_w, row_h, mark, 17, c, valign="center"))
        out.append(T(x + mark_w, yy, w - mark_w - 380, row_h, text, 19, INK, valign="center", lh=1.3))
        out.append(T(x + w - 370, yy, 370, row_h, why, 13, MUTED, weight=500, valign="center", lh=1.35))
        svg.append(LINE_(x, yy + row_h, x + w, yy + row_h, INK, 1.3333))
    return "".join(out), "".join(svg)


def book_slide(kicker, title, about, credit, num, num_text, how, question, fill):
    """The four-card book introduction used in books-bento.html."""
    out = [header(kicker, title)]
    out.append(R(48, 168, 499.2, 504, fill, INK if fill == WHITE else None, bw=2))
    out.append(T(76.8, 194.9, 441.6, 28.8, "どんな本", 12))
    out.append(T(76.8, 235.2, 441.6, 300, about, 28, lh=1.25))
    out.append(T(76.8, 571.2, 441.6, 76.8, credit, 13, weight=500, lh=1.35, valign="flex-end"))
    out.append(card(566.4, 168, 323.2, 244.8, "数字で見る", "", WHITE))
    out.append(T(595.2, 206.4, 268.8, 105.6, num, 60))
    out.append(T(595.2, 316.8, 268.8, 76.8, num_text, 14, MUTED, weight=500))
    out.append(card(908.8, 168, 323.1, 244.8, "読み方", how, WHITE, pt=22))
    out.append(R(566.4, 432, 665.6, 240, INK))
    out.append(T(595.2, 458.9, 608, 28.8, "この本の問い", 12, PEACH))
    out.append(T(595.2, 484.8, 604.8, 115.2, question, 44, WHITE, valign="center"))
    return "".join(out), ""


def cover(kicker, title, sub, current, parts):
    """Dark title panel on the left, the three questions on the right; `current` is 0..2 or None."""
    out = [R(48, 48, 729.6, 624, INK),
           T(91.2, 91.2, 643.2, 33.6, kicker, 14, PEACH),
           T(91.2, 211.2, 643.2, 230.4, title, 54, WHITE, lh=1.1),
           T(91.2, 571.2, 643.2, 48, sub, 16, LIGHT, weight=500)]
    fills = [PEACH, BLUE, WHITE]
    for k, (lab, q) in enumerate(parts):
        y = 48 + k * 211.2
        on = current is None or k == current
        f = fills[k] if on else CREAM
        out.append(R(796.8, y, 435.2, 192, f, INK if (f == WHITE) else None, bw=2))
        out.append(T(825.6, y + 26.9, 377.6, 28.8, lab, 12, INK if on else MUTED))
        out.append(T(825.6, y + 81.6, 384, 76.8, q, 30, INK if on else MUTED))
        if current is not None and k == current:
            out.append(pill(1110, y + 20, 96, 36, "今回", INK, 12, WHITE))
    return "".join(out), ""


def closing(kicker, title, items, nxt):
    out = [R(48, 48, 1184, 624, INK),
           T(91.2, 91.2, 1000, 33.6, kicker, 14, PEACH),
           T(91.2, 153.6, 1094.4, 120, title, 40, WHITE, lh=1.2)]
    n = len(items)
    gap = 24
    w = (1094.4 - gap * (n - 1)) / n
    for k, (fill, text) in enumerate(items):
        x = 91.2 + k * (w + gap)
        out.append(R(x, 321.6, w, 134.4, fill))
        out.append(T(x + 12, 321.6, w - 24, 134.4, text, 24 if n > 3 else 26, INK, align="center", valign="center", lh=1.2))
    out.append(T(91.2, 552, 1094.4, 48, nxt, 18, LIGHT))
    return "".join(out), ""


# ---- page shell -------------------------------------------------------------------------

def _shell():
    src = (ROOT / "tools" / "source" / "books-bento.html").read_text(encoding="utf-8")
    head = src[: src.index("<main>")]
    tail = src[src.index("</main>"):]
    return head, tail


def page_num(k, n):
    return T(1113.6, 679.7, 118.4, 28.8, f"{k} / {n}", 10, MUTED, weight=500, align="right")


def build(out_name, title, slides, nav_links):
    """slides: list of (elements_html, svg_html, script_paragraphs). nav_links: [(href, label), ...]."""
    head, tail = _shell()
    head = re.sub(r"<title>.*?</title>", f"<title>{html.escape(title)}</title>", head)
    nav = "".join(f'<a class="pill opt" href="{h}">{html.escape(l)}</a>' for h, l in nav_links)
    tail = re.sub(r'<a class="pill opt" href="index.html">.*?</a>(<a class="pill opt"[^>]*>.*?</a>)*\n', nav + "\n", tail, count=1)
    n = len(slides)
    parts = ["<main>\n"]
    for k, (els, svg, script) in enumerate(slides, 1):
        num = page_num(k, n) if k > 1 else ""
        ps = "".join(f"<p>{html.escape(p)}</p>" for p in script)
        parts.append(
            f'<section class="slide deck" aria-label="スライド {k}">\n'
            f'  <div class="fit"><div class="stage">{num}{els}<svg class="lines" width="1279.968" height="720">{svg}</svg></div></div>\n'
            f'  <div class="script"><h3>読み上げ原稿</h3>{ps}</div>\n</section>\n\n')
    (ROOT / out_name).write_text(head + "".join(parts) + tail, encoding="utf-8")
    print(f"wrote {out_name}: {n} slides")


def reuse(src_name, index, script=None):
    """Take slide `index` (1-based) of an existing deck: its stage content without the page number."""
    src = (ROOT / src_name).read_text(encoding="utf-8")
    secs = re.findall(r'<section class="slide deck".*?</section>', src, re.S)
    s = secs[index - 1]
    stage = re.search(r'<div class="stage">(.*)<svg class="lines"[^>]*>(.*?)</svg></div></div>', s, re.S)
    els, svg = stage.group(1), stage.group(2)
    els = re.sub(r'^<div style="position:absolute;left:1113\.6px;top:679\.7px;.*?\d+ / \d+</div></div>', "", els)
    if script is None:
        sc = re.search(r'<div class="script"><h3>読み上げ原稿</h3>(.*?)</div>', s, re.S).group(1)
        script = [html.unescape(p) for p in re.findall(r"<p>(.*?)</p>", sc, re.S)]
    return els, svg, script
