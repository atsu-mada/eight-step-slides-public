// Slides that show how the books help at work: A (before / after, one per book) and C (time won back).
// Shared by build_pptx.js (the main deck) and build_value_samples.js (the sample deck). All cases and numbers are fictional.
const path = require("path");

const FONT = "Yu Gothic";
const COL = { ink: "111827", peach: "FAD4C0", blue: "80A1C1", pale: "DCE6F0", cream: "FFF5E6", muted: "4B5563", light: "D1D5DB", white: "FFFFFF", line: "E5E7EB",
  work: "3B5BA9", muda: "D9774A" }; // chart pair checked with the dataviz palette validator (light surface)
const COVER = { essential: ["essential.jpg", 600 / 873], issue: ["issue.jpg", 600 / 940], tps: ["tps.jpg", 352 / 500] };

const T = (s, text, o) => s.addText(text, Object.assign({ margin: 0, isTextBox: true, color: COL.ink, fontFace: FONT }, o));
const box = (pres, s, x, y, w, h, color, radius) => s.addShape(radius ? pres.shapes.ROUNDED_RECTANGLE : pres.shapes.RECTANGLE,
  Object.assign({ x, y, w, h, fill: { color }, line: { color } }, radius ? { rectRadius: radius } : {}));
const fictional = (s) => T(s, "事例と数字は、すべて架空の例です", { x: 8.5, y: 7.0, w: 3.6, h: 0.3, fontSize: 10, color: COL.muted, align: "right" });

const BEFORE_AFTER = {
  essential: {
    part: "第1部", book: "エッセンシャル思考", title: "全部「至急」でも、大事な1つを守れる",
    before: ["5件の依頼が、ぜんぶ「至急」", "全部に少しずつ手をつけた結果、どれも予定より遅れる。夜と週末で取り返す。"],
    idea: ["見極める：大事なことは少ない", "依頼した人に「いちばん大事なのはどれですか」と聞き返し、選ぶ材料をそろえる。"],
    after: ["大事な1件が、予定どおり終わる", "2件は来週に回すと合意。残り2件は、ほかの人に頼むか、やめる。"],
    gain: "「できません」ではなく「どれを先にしますか」と言える",
    notes: "1冊目が効く場面です。架空の例ですが、5件の依頼がぜんぶ至急で来たとします。全部に手をつけると、全部が少しずつ遅れます。\nエッセンシャル思考では、まず見極めます。依頼した人に、いちばん大事なのはどれかを聞き返します。\nすると、大事な1件を守れて、残りは来週に回すか、ほかの人に頼むか、やめるかを決められます。得られるのは、できませんではなく、どれを先にしますかと言える力です。",
  },
  issue: {
    part: "第2部", book: "イシューからはじめよ", title: "作り込む前に、問いと答えの形をそろえる",
    before: ["2週間かけた30ページの資料", "会議で「で、何を決めたいの？」と聞かれ、作り直しになる。"],
    idea: ["答えの形（絵コンテ）を先に描く", "初日に「〜ではないか」の1文と、1枚の絵コンテを作り、上司とすり合わせる。"],
    after: ["8ページの資料が、1回で通る", "調べるのは、答えに要るところだけ。作り直しの1週間がなくなる。"],
    gain: "がんばる量ではなく、答えまでの近道",
    notes: "2冊目が効く場面です。架空の例ですが、2週間かけて30ページの資料を作ったのに、会議で、で、何を決めたいのと聞かれて作り直しになる。よくある話です。\nイシューからはじめよでは、作り込む前に、答えの形を描きます。初日に、〜ではないか、の1文と、1枚の絵コンテを作って、上司とすり合わせます。\nすると、調べるのは答えに要るところだけになり、資料は短く、1回で通ります。",
  },
  tps: {
    part: "第3部", book: "トヨタ生産方式", title: "止まっている時間を、ムダとして見る",
    before: ["作業は終わったのに、3日止まる", "レビュー待ちで止まり、戻ってきたら直しが入る。そのあいだ別の仕事に手を出し、切り替えで疲れる。"],
    idea: ["7つのムダで見る：手待ちと不良", "待ちの日数をボードに書き出す。レビューは毎日決まった時間に行う。"],
    after: ["止まる日数が、3日から1日へ", "早めに小さく見せるので、直しも小さくて済む。"],
    gain: "忙しさの正体が「待ち」と「直し」だと分かる",
    notes: "3冊目が効く場面です。架空の例ですが、作業は終わったのに、レビュー待ちで3日止まり、戻ってきたら直しが入る。\nトヨタ生産方式の7つのムダで見ると、これは手待ちと不良です。待ちの日数を書き出して見えるようにし、レビューを毎日決まった時間にします。\nすると、止まる日数が3日から1日になり、早めに小さく見せるので、直しも小さく済みます。",
  },
};

// A: the slide must use a master with "kicker" and "title" placeholders.
function fillBeforeAfter(pres, s, root, key) {
  const d = BEFORE_AFTER[key];
  s.addText(`仕事ではこう効く　${d.part}　${d.book}`, { placeholder: "kicker" });
  s.addText(d.title, { placeholder: "title" });
  const [file, ratio] = COVER[key];
  const h = 1.15, w = h * ratio;
  s.addImage({ path: path.join(root, "img", "covers", file), x: 12.83 - w, y: 0.25, w, h, altText: d.book + "の表紙" });
  const cards = [["いま（困りごと）", d.before, COL.cream, COL.ink, COL.muted], ["本の考え方", d.idea, COL.ink, COL.white, COL.peach], ["こう変わる", d.after, COL.pale, COL.ink, COL.muted]];
  const cw = 3.65, gap = 0.69;
  cards.forEach(([label, [head, body], bg, fg, lc], k) => {
    const x = 0.5 + k * (cw + gap);
    box(pres, s, x, 1.65, cw, 4.15, bg, 0.12);
    T(s, label, { x: x + 0.3, y: 1.9, w: cw - 0.6, h: 0.35, fontSize: 13, bold: true, color: lc });
    T(s, head, { x: x + 0.3, y: 2.35, w: cw - 0.6, h: 1.3, fontSize: 21, bold: true, color: fg, valign: "top" });
    T(s, body, { x: x + 0.3, y: 3.75, w: cw - 0.6, h: 1.9, fontSize: 15, color: fg, valign: "top", lineSpacingMultiple: 1.15 });
    if (k < 2) s.addShape(pres.shapes.RIGHT_ARROW, { x: x + cw + 0.14, y: 3.5, w: 0.42, h: 0.5, fill: { color: COL.muted }, line: { color: COL.muted } });
  });
  box(pres, s, 0.5, 6.05, 12.33, 0.75, COL.peach, 0.12);
  T(s, [{ text: "得られるもの　", options: { fontSize: 14, color: COL.muted } }, { text: d.gain, options: { fontSize: 20 } }],
    { x: 0.8, y: 6.05, w: 11.8, h: 0.75, bold: true, valign: "middle" });
  fictional(s);
  s.addNotes(d.notes);
}

// C: time won back.
function fillTimeWonBack(pres, s) {
  s.addText("取り戻せる時間　架空の試算", { placeholder: "kicker" });
  s.addText("1週間40時間のうち、9時間が戻ってくる", { placeholder: "title" });
  const x0 = 2.1, full = 6.9, per = full / 40;
  [["本来の仕事", COL.work], ["ムダ", COL.muda]].forEach(([t, c], k) => {
    box(pres, s, x0 + k * 1.9, 1.6, 0.22, 0.22, c);
    T(s, t, { x: x0 + k * 1.9 + 0.32, y: 1.52, w: 1.5, h: 0.38, fontSize: 13, color: COL.muted, valign: "middle" });
  });
  [["いま", 22, 18], ["3冊のあと", 31, 9]].forEach(([label, work, muda], k) => {
    const y = 2.1 + k * 1.05, h = 0.75;
    T(s, label, { x: 0.5, y, w: 1.5, h, fontSize: 18, bold: true, valign: "middle" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x0, y, w: work * per, h, fill: { color: COL.work }, line: { color: COL.work }, rectRadius: 0.05 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x0 + work * per + 0.03, y, w: muda * per - 0.03, h, fill: { color: COL.muda }, line: { color: COL.muda }, rectRadius: 0.05 });
    T(s, `本来の仕事　${work}時間`, { x: x0 + 0.15, y, w: work * per - 0.3, h, fontSize: 15, bold: true, color: COL.white, valign: "middle" });
    T(s, `ムダ　${muda}時間`, { x: x0 + work * per + 0.15, y, w: muda * per - 0.2, h, fontSize: 15, bold: true, color: COL.white, valign: "middle" });
  });
  const head = { bold: true, color: COL.muted, fontSize: 12, fill: { color: "F3F4F6" } };
  const rows = [
    [{ text: "ムダの中身（1週間）", options: head }, { text: "いま", options: Object.assign({ align: "right" }, head) }, { text: "あと", options: Object.assign({ align: "right" }, head) }, { text: "効く本", options: head }],
    ["やらなくていい仕事", "6時間", "2時間", "エッセンシャル思考"],
    ["作り直し・手戻り", "5時間", "3.5時間", "イシューからはじめよ"],
    ["返事やレビューの待ち", "4時間", "2時間", "トヨタ生産方式"],
    ["情報を探し回る", "3時間", "1.5時間", "トヨタ生産方式"],
    [{ text: "合計", options: { bold: true } }, { text: "18時間", options: { bold: true, align: "right" } }, { text: "9時間", options: { bold: true, align: "right" } }, ""],
  ].map((r, i) => i === 0 ? r : r.map((c, j) => typeof c === "string" ? { text: c, options: (j === 1 || j === 2) ? { align: "right" } : {} } : c));
  s.addTable(rows, { x: 0.5, y: 4.4, w: 8.5, colW: [2.9, 1.2, 1.2, 3.2], fontSize: 14, fontFace: FONT, color: COL.ink, rowH: 0.36,
    border: { type: "solid", pt: 0.75, color: COL.line }, margin: [0, 0.1, 0, 0.1], valign: "middle" });
  box(pres, s, 9.5, 1.6, 3.33, 5.2, COL.ink, 0.12);
  T(s, "1週間で戻る時間", { x: 9.8, y: 1.9, w: 2.8, h: 0.4, fontSize: 14, bold: true, color: COL.peach });
  T(s, [{ text: "9", options: { fontSize: 96, bold: true } }, { text: "時間", options: { fontSize: 28, bold: true } }],
    { x: 9.8, y: 2.4, w: 2.8, h: 1.6, color: COL.white, valign: "middle" });
  T(s, "1日分より多い時間を、本来の仕事に使える", { x: 9.8, y: 4.2, w: 2.8, h: 1.0, fontSize: 17, bold: true, color: COL.white, valign: "top" });
  T(s, "ムダを半分にしただけの、控えめな試算", { x: 9.8, y: 5.6, w: 2.8, h: 0.9, fontSize: 13, color: COL.light, valign: "top" });
  fictional(s);
  s.addNotes("3冊の効き目を、時間で見てみます。数字は架空の試算です。\n1週間40時間のうち、やらなくていい仕事、作り直し、待ち、探し物で、18時間がムダになっているとします。3冊の考え方で、それぞれを半分くらいにできると、9時間が戻ってきます。1日分より多い時間を、本来の仕事に使えます。\nムダを半分にしただけの、控えめな見積もりです。");
}

module.exports = { COL, FONT, T, box, fillBeforeAfter, fillTimeWonBack };
