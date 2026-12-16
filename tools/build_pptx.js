// Build the PowerPoint version of the three book parts, with the illustrations as the main visual.
// Run from the repository root:
//   NODE_PATH=<folder with node_modules> node tools/build_pptx.js [out.pptx] [only-slide-number]
// The second argument writes a one-slide deck (used to check each slide with Quick Look).
const pptxgen = require("pptxgenjs");
const { fillBeforeAfter, fillTimeWonBack } = require("./value_slides");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = process.argv[2] || path.join(ROOT, "pptx", "books-illustrated.pptx");
const ONLY = process.argv[3] ? parseInt(process.argv[3], 10) : null;
const IMG = (n) => path.join(ROOT, "img", "books", n);
// Book covers (img/covers, from the hanmoto.com book database) with their width / height ratio.
const COVER = {
  essential: ["essential.jpg", 600 / 873], issue: ["issue.jpg", 600 / 940],
  tps: ["tps.jpg", 352 / 500], mondai: ["toyota_mondai.jpg", 600 / 878],
};

const COL = { ink: "111827", navy: "1E2A8C", peach: "FAD4C0", blue: "80A1C1", pale: "DCE6F0", muted: "4B5563", light: "D1D5DB", white: "FFFFFF", line: "E5E7EB" };
const FONT = "Yu Gothic";

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pres.title = "仕事に効く考え方　3冊の1枚絵";
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };

// ---- layouts --------------------------------------------------------------------------
pres.defineSlideMaster({
  title: "DARK_TITLE",
  background: { color: COL.ink },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.7, y: 0.7, w: 11.9, h: 0.5, fontSize: 16, bold: true, color: COL.peach, margin: 0, align: "left" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.7, y: 2.2, w: 11.9, h: 2.0, fontSize: 44, bold: true, color: COL.white, margin: 0, valign: "top", align: "left" }, text: "" } },
    { placeholder: { options: { name: "sub", type: "body", x: 0.7, y: 4.4, w: 11.9, h: 0.8, fontSize: 20, color: COL.light, margin: 0, valign: "top", align: "left" }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "ILLUST",
  background: { color: COL.white },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.5, y: 0.3, w: 9, h: 0.35, fontSize: 12, bold: true, color: COL.muted, margin: 0, align: "left" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.62, w: 12.3, h: 0.7, fontSize: 30, bold: true, color: COL.ink, margin: 0, valign: "middle", align: "left" }, text: "" } },
  ],
  slideNumber: { x: 12.3, y: 7.0, w: 0.6, h: 0.3, fontSize: 10, color: COL.muted, align: "right" },
});

let n = 0;
function add(master, section, fill) {
  n += 1;
  if (ONLY && n !== ONLY) return null;
  const s = pres.addSlide({ masterName: master, sectionTitle: section });
  fill(s);
  return s;
}

// illustration + right column of points
function illustSlide(section, kicker, title, img, label, points, stepText, notes) {
  const s = add("ILLUST", section, (s) => {
    s.addText(kicker, { placeholder: "kicker" });
    s.addText(title, { placeholder: "title" });
    s.addImage({ path: IMG(img), x: 0.5, y: 1.5, w: 8.9, h: 5.01, objectName: "illustration",
      altText: title });
    const x = 9.7, w = 3.13;
    s.addText(label, { x, y: 1.5, w, h: 0.35, fontSize: 12, bold: true, color: COL.muted, margin: 0, isTextBox: true });
    points.forEach((p, k) => {
      const y = 1.95 + k * 1.05;
      s.addShape(pres.shapes.OVAL, { x, y: y + 0.05, w: 0.42, h: 0.42, fill: { color: k === 0 ? COL.peach : (k === 1 ? COL.blue : COL.pale) }, line: { color: k === 0 ? COL.peach : (k === 1 ? COL.blue : COL.pale) } });
      s.addText(String(k + 1), { x, y: y + 0.05, w: 0.42, h: 0.42, fontSize: 14, bold: true, color: COL.ink, align: "center", valign: "middle", margin: 0, isTextBox: true });
      s.addText(p, { x: x + 0.55, y, w: w - 0.55, h: 0.9, fontSize: 15, bold: true, color: COL.ink, valign: "top", margin: 0, isTextBox: true });
    });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 5.15, w, h: 1.36, fill: { color: COL.ink }, line: { color: COL.ink }, rectRadius: 0.12 });
    s.addText([{ text: "明日からの1歩", options: { fontSize: 11, bold: true, color: COL.peach, breakLine: true } },
               { text: stepText, options: { fontSize: 14, bold: true, color: COL.white } }],
      { x: x + 0.22, y: 5.25, w: w - 0.44, h: 1.16, valign: "top", margin: 0, paraSpaceAfter: 4, isTextBox: true });
  });
  if (s) s.addNotes(notes);
}

function sectionSlide(section, kicker, title, sub, notes, cover) {
  const s = add("DARK_TITLE", section, (s) => {
    s.addText(kicker, { placeholder: "kicker" });
    s.addText(title, { placeholder: "title" });
    s.addText(sub, { placeholder: "sub" });
    if (cover) {
      const [file, ratio] = COVER[cover];
      const h = 5.2, w = h * ratio, x = 12.63 - w, y = 1.0;
      s.addShape(pres.shapes.RECTANGLE, { x: x + 0.12, y: y + 0.12, w, h, fill: { color: "000000", transparency: 55 }, line: { color: "000000", transparency: 100 } });
      s.addImage({ path: path.join(ROOT, "img", "covers", file), x, y, w, h, objectName: "book cover", altText: title + "の表紙" });
      s.addText("書影：版元ドットコム", { x: x, y: y + h + 0.2, w, h: 0.3, fontSize: 10, color: COL.light, align: "right", margin: 0, isTextBox: true });
    }
  });
  if (s) s.addNotes(notes);
}

// "how it helps at work" slides (A: before / after per book, C: time won back); notes are added inside.
const valueSlide = (section, fill) => add("ILLUST", section, (s) => fill(pres, s));

// ---- slides ---------------------------------------------------------------------------
pres.addSection({ title: "はじめに" });
const s1 = add("DARK_TITLE", "はじめに", (s) => {
  s.addText("仕事に効く考え方　3冊の1枚絵", { placeholder: "kicker" });
  s.addText("手を動かす前に、\n3つの問い", { placeholder: "title" });
  s.addText("何をやる？　何に答える？　どう解く？", { placeholder: "sub" });
  const qs = [["何をやる？", COL.peach], ["何に答える？", COL.blue], ["どう解く？", COL.pale]];
  qs.forEach(([t, c], k) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7 + k * 4.05, y: 5.6, w: 3.8, h: 1.1, fill: { color: c }, line: { color: c }, rectRadius: 0.12 });
    s.addText(t, { x: 0.7 + k * 4.05, y: 5.6, w: 3.8, h: 1.1, fontSize: 24, bold: true, color: COL.ink, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });
});
if (s1) s1.addNotes("今日は、仕事の考え方を3冊の本で紹介します。それぞれの本を、1枚の絵にまとめました。\n順番は3つの問いです。何をやる？何に答える？どう解く？そのあと、問題解決8ステップにつなげます。");

const s2 = add("ILLUST", "はじめに", (s) => {
  s.addText("全体の地図", { placeholder: "kicker" });
  s.addText("3冊は、1つずつ問いに答える", { placeholder: "title" });
  s.addImage({ path: IMG("three_questions_v01.png"), x: 1.78, y: 1.5, w: 9.77, h: 5.5, objectName: "illustration", altText: "3つの問いと3冊、その先の8ステップ" });
});
if (s2) s2.addNotes("何をやる？はエッセンシャル思考。何に答える？はイシューからはじめよ。どう解く？はトヨタ生産方式。その先に、問題解決の8ステップがあります。\n1冊ずつ、1枚の絵で見ていきます。");

pres.addSection({ title: "第1部 エッセンシャル思考" });
sectionSlide("第1部 エッセンシャル思考", "第1部　何をやる？", "エッセンシャル思考",
  "グレッグ・マキューン 著／高橋璃子 訳／かんき出版／2014年",
  "1冊目は、グレッグ・マキューンの「エッセンシャル思考」です。やることを全部こなそうとせず、大事なことを選んで、そこに力を注ぐための本です。", "essential");
illustSlide("第1部 エッセンシャル思考", "エッセンシャル思考を1枚で", "より少なく、しかしより良く", "essential_full_v01.png",
  "この本のポイント",
  ["見極める：大事なことは少ない。迷ったら、やらない", "捨てる：断る、やめる、削る、線を引く", "しくみ化：余裕と習慣で、がんばらずに続ける"],
  "今週の予定で、本当に大事な1つに印をつける",
  "全部やろうとすると、矢印は四方に伸びますが、どれも短い。選んでやると、1本の矢印が遠くまで届きます。\n選ぶための技術が3つです。見極める。大事なことは少なく、迷ったらやらない側に倒します。捨てる。断る、やめる、削る、線を引く。しくみ化。余裕をもち、詰まりを取り、小さく進め、習慣にします。\n明日からの1歩は、今週の予定を見て、本当に大事な1つに印をつけることです。");

valueSlide("第1部 エッセンシャル思考", (p, s) => fillBeforeAfter(p, s, ROOT, "essential"));

pres.addSection({ title: "第2部 イシューからはじめよ" });
sectionSlide("第2部 イシューからはじめよ", "第2部　何に答える？", "イシューからはじめよ",
  "安宅和人 著／英治出版／2024年（改訂版）",
  "2冊目は、安宅和人さんの「イシューからはじめよ」です。がんばって解く前に、そもそも何に答えるべきかを選ぶ本です。", "issue");
illustSlide("第2部 イシューからはじめよ", "イシューからはじめよを1枚で", "解く前に、問いを選ぶ", "issue_full_v01.png",
  "この本のポイント",
  ["量をこなす「犬の道」では、価値に届かない", "良いイシュー：答えで動きが変わる、仮説がある、答えを出せる", "答えの形（絵コンテ）を、作業の前に描く"],
  "いまの仕事の問いを「〜ではないか」の1文で書く",
  "左は、価値のある仕事とは何かです。解の質だけを上げようとする犬の道では、なかなか届きません。まず、いま答えを出す必要の高い問いを選びます。\n真ん中は、良いイシューの3つの条件。答えで動きが変わる、深い仮説がある、答えを出せる。右は進め方の5段階で、特に絵コンテ、つまり答えの形を先に描くことが役立ちます。\n明日からの1歩は、いまの仕事の問いを「〜ではないか」の1文で書くことです。");

valueSlide("第2部 イシューからはじめよ", (p, s) => fillBeforeAfter(p, s, ROOT, "issue"));

pres.addSection({ title: "第3部 トヨタ生産方式" });
sectionSlide("第3部 トヨタ生産方式", "第3部　どう解く？", "トヨタ生産方式",
  "大野耐一 著／ダイヤモンド社／1978年",
  "3冊目は、大野耐一さんの「トヨタ生産方式」です。工場の話が中心ですが、ムダを見つけてなくす考え方は、事務や開発の仕事にもそのまま使えます。", "tps");
illustSlide("第3部 トヨタ生産方式", "トヨタ生産方式を1枚で", "ムダを見て、流れをつくる", "tps_full_v01.png",
  "この本のポイント",
  ["2本の柱：ジャスト・イン・タイムと自働化", "7つのムダを見つけて、なくす", "なぜを繰り返して、仕組みの原因まで掘る"],
  "おかしいと思ったら、流さずに止める",
  "左は、よく家の形で描かれる全体像です。屋根がねらいの、ムダをなくす。2本の柱、ジャスト・イン・タイムと自働化が支え、土台が標準作業と改善です。\n右上は、なくしたいムダを7つに分けたもの。右下は、原因を掘る道具の、なぜを5回です。人のせいではなく、自分たちで手を打てる仕組みまで掘ります。\n明日からの1歩は、おかしいと思ったら、流さずに止めることです。");
illustSlide("第3部 トヨタ生産方式", "仕事に置きかえる", "仕事の中にも、7つのムダ", "muda_seven_v01.png",
  "事務や開発では",
  ["手待ち：承認やレビューの返事を待つ", "動作：情報を探し回る", "不良：手戻り、やり直し"],
  "7つのうち1つを選び、1週間で使う時間を測る",
  "7つのムダは、私たちの仕事にもあります。つくりすぎは誰も読まない資料。手待ちは承認やレビューの返事待ち。運搬は何度もの引き継ぎ。加工そのものは必要以上の作り込み。在庫はたまった未対応のチケット。動作は情報を探し回ること。不良は手戻りです。\n明日からの1歩は、7つのうち1つを選び、それに1週間でどれくらい時間を使っているかを測ることです。");

valueSlide("第3部 トヨタ生産方式", (p, s) => fillBeforeAfter(p, s, ROOT, "tps"));
valueSlide("第3部 トヨタ生産方式", (p, s) => fillTimeWonBack(p, s));

pres.addSection({ title: "8ステップへ" });
sectionSlide("8ステップへ", "もう1冊　8ステップの教科書", "トヨタの問題解決",
  "OJTソリューションズ 著／KADOKAWA／2014年",
  "最後にもう1冊。トヨタ生産方式の考え方を、誰でもたどれる手順にまとめたのが「トヨタの問題解決」です。次回から使う8ステップは、この本がもとになっています。", "mondai");
illustSlide("8ステップへ", "トヨタの問題解決を1枚で", "考え方を、8つの手順で解く", "toyota_one_v01.png",
  "8ステップの見方",
  ["問題とは、あるべき姿といまの差", "1〜5は、手を動かす前に考える", "6で実行し、7で確かめ、8で決まりにする"],
  "困りごとを「あるべき姿といまの差」で1文にする",
  "問題とは、あるべき姿と、いまの差です。1から5は考えるステップ、6で実行し、7で効果を確かめ、8で標準にします。半分以上が、手を動かす前に考えるステップです。\n次回から、1つずつ見ていきます。");

const last = add("DARK_TITLE", "8ステップへ", (s) => {
  s.addText("まとめ", { placeholder: "kicker" });
  s.addText("選ぶ。問う。ムダを見て解く。", { placeholder: "title" });
  s.addText("次回から　問題解決8ステップ　ステップ1　問題の明確化", { placeholder: "sub" });
  const qs = [["何をやる？", "エッセンシャル思考", COL.peach], ["何に答える？", "イシューからはじめよ", COL.blue], ["どう解く？", "トヨタ生産方式", COL.pale]];
  qs.forEach(([t, b, c], k) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7 + k * 4.05, y: 5.4, w: 3.8, h: 1.4, fill: { color: c }, line: { color: c }, rectRadius: 0.12 });
    s.addText([{ text: t, options: { fontSize: 24, bold: true, breakLine: true } }, { text: b, options: { fontSize: 14 } }],
      { x: 0.7 + k * 4.05, y: 5.4, w: 3.8, h: 1.4, color: COL.ink, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });
});
if (last) last.addNotes("まとめです。何をやるかを選ぶ。何に答えるかを決める。そして、ムダを見つけて、手順で解く。\n次回からは、問題解決8ステップを1つずつ見ていきます。ステップ1は、問題の明確化です。");

pres.writeFile({ fileName: OUT }).then((f) => console.log("wrote " + f + (ONLY ? "" : " (" + n + " slides)")));
