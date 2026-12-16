// Sample slides for "how the books help at work": D (self check), A (before / after, one per book), C (time won back).
// All cases and numbers are fictional. Run from the repository root:
//   NODE_PATH=<folder with node_modules> node tools/build_value_samples.js [out.pptx] [only-slide-number]
const pptxgen = require("pptxgenjs");
const { fillBeforeAfter, fillTimeWonBack } = require("./value_slides");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = process.argv[2] || path.join(ROOT, "pptx", "value-samples.pptx");
const ONLY = process.argv[3] ? parseInt(process.argv[3], 10) : null;

const COL = { ink: "111827", peach: "FAD4C0", blue: "80A1C1", pale: "DCE6F0", cream: "FFF5E6", muted: "4B5563", light: "D1D5DB", white: "FFFFFF", line: "E5E7EB",
  work: "3B5BA9", muda: "D9774A" }; // chart pair checked with the dataviz palette validator (light surface)
const FONT = "Yu Gothic";
const COVER = { essential: ["essential.jpg", 600 / 873], issue: ["issue.jpg", 600 / 940], tps: ["tps.jpg", 352 / 500] };

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "仕事にどう効くか　サンプル";
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };

pres.defineSlideMaster({
  title: "ILLUST",
  background: { color: COL.white },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.5, y: 0.3, w: 10, h: 0.35, fontSize: 12, bold: true, color: COL.muted, margin: 0, align: "left" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.62, w: 10.5, h: 0.7, fontSize: 30, bold: true, color: COL.ink, margin: 0, valign: "middle", align: "left" }, text: "" } },
  ],
  slideNumber: { x: 12.3, y: 7.0, w: 0.6, h: 0.3, fontSize: 10, color: COL.muted, align: "right" },
});

let n = 0;
function add(fill, notes) {
  n += 1;
  if (ONLY && n !== ONLY) return;
  const s = pres.addSlide({ masterName: "ILLUST" });
  fill(s);
  s.addNotes(notes);
}
const T = (s, text, o) => s.addText(text, Object.assign({ margin: 0, isTextBox: true, color: COL.ink, fontFace: FONT }, o));
const box = (s, x, y, w, h, color, radius) => s.addShape(radius ? pres.shapes.ROUNDED_RECTANGLE : pres.shapes.RECTANGLE,
  Object.assign({ x, y, w, h, fill: { color }, line: { color } }, radius ? { rectRadius: radius } : {}));
const fictional = (s) => T(s, "事例と数字は、すべて架空の例です", { x: 8.5, y: 7.0, w: 3.6, h: 0.3, fontSize: 10, color: COL.muted, align: "right" });

// ---- D: self check ---------------------------------------------------------------------
add((s) => {
  s.addText("はじめに　1分の自己診断", { placeholder: "kicker" });
  s.addText("こんなこと、ありませんか？", { placeholder: "title" });
  const rows = [
    ["依頼がぜんぶ「至急」で、どれから手をつけるか迷う", "第1部　何をやる？", COL.peach],
    ["「やらない」と言えずに、予定が埋まっていく", "第1部　何をやる？", COL.peach],
    ["資料を作り込んだのに「で、結論は？」と言われる", "第2部　何に答える？", COL.blue],
    ["調べ始めると、どこまでやればいいか決められない", "第2部　何に答える？", COL.blue],
    ["レビューや返事を待つ時間と、手戻りが多い", "第3部　どう解く？", COL.pale],
  ];
  rows.forEach(([q, tag, c], k) => {
    const y = 1.6 + k * 0.86;
    box(s, 0.5, y, 12.33, 0.72, k % 2 ? COL.white : "F9FAFB");
    s.addShape(pres.shapes.RECTANGLE, { x: 0.75, y: y + 0.18, w: 0.36, h: 0.36, fill: { color: COL.white }, line: { color: COL.ink, width: 1.5 } });
    T(s, q, { x: 1.35, y, w: 8.1, h: 0.72, fontSize: 20, bold: true, valign: "middle" });
    box(s, 9.75, y + 0.13, 2.9, 0.46, c, 0.23);
    T(s, tag, { x: 9.75, y: y + 0.13, w: 2.9, h: 0.46, fontSize: 14, bold: true, align: "center", valign: "middle" });
  });
  box(s, 0.5, 6.05, 12.33, 0.8, COL.ink, 0.12);
  T(s, [{ text: "1つでも当てはまったら、", options: { color: COL.peach } }, { text: "今日の話は、あなたの話です。", options: { color: COL.white } }],
    { x: 0.8, y: 6.05, w: 11.8, h: 0.8, fontSize: 22, bold: true, valign: "middle" });
}, "最初に、1分だけ自己診断をします。5つのうち、当てはまるものを心の中で数えてください。\n上の2つはエッセンシャル思考、真ん中の2つはイシューからはじめよ、最後の1つはトヨタ生産方式で扱います。\n1つでも当てはまったら、今日の話はあなたの話です。");

// ---- A and C come from value_slides.js (also used by the main deck) ----------------------
for (const key of ["essential", "issue", "tps"]) {
  n += 1;
  if (!ONLY || n === ONLY) fillBeforeAfter(pres, pres.addSlide({ masterName: "ILLUST" }), ROOT, key);
}
n += 1;
if (!ONLY || n === ONLY) fillTimeWonBack(pres, pres.addSlide({ masterName: "ILLUST" }));

pres.writeFile({ fileName: OUT }).then((f) => console.log("wrote " + f + (ONLY ? "" : " (" + n + " slides)")));
