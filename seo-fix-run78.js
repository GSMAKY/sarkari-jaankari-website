// Run 78 (30 Dec 2026) — Homepage "Antim tareekh nazdeek" strip.
// Kamzori: NSP chhatravritti ki antim tareekh kal (31 Dec 2026) hai aur
// UP Police SI (4 Jan 2027) / Constable (10 Jan 2027) form khule hain,
// lekin homepage par ye tareekhein upar kahin nahi dikhti thi — pathak
// ko post kholna padta tha. Saari tareekhein pehle se gehre ki gayi
// top-100 posts (27 Dec verified) se li gayi hain, koi naya figure nahi.
// SPA strip tareekh beetne par apne aap hat jati hai (client date check),
// isliye purana daava homepage par nahi bachega. index.html ka static
// hissa crawler ke liye hai — 10 Jan 2027 ke baad wale band-form saaf
// run me use hatana hai (log me likha hai).
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);

const DEADLINES = [
  { id: "national-scholarship-portal", date: "2026-12-31", hi: "NSP kendriya chhatravritti — aavedan ki antim tareekh 31 December 2026", en: "NSP central scholarships — last date to apply 31 December 2026" },
  { id: "cibil-score-free-check", date: "2026-12-31", hi: "2026 ki muft credit report — 31 December 2026 tak le lein", en: "Free 2026 credit report — claim by 31 December 2026" },
  { id: "up-police-si-bharti", date: "2027-01-04", hi: "UP Police SI form — antim tareekh 4 January 2027", en: "UP Police SI form — last date 4 January 2027" },
  { id: "up-police-constable-2026", date: "2027-01-10", hi: "UP Police Constable form — antim tareekh 10 January 2027", en: "UP Police Constable form — last date 10 January 2027" },
];

/* ---------- app.js: SPA strip (tareekh beetne par auto-hide) ---------- */
let app = read("app.js");
if (!app.includes("deadlineStripHtml")) {
  const helper = `
// Run 78: antim tareekh nazdeek strip — tareekhein top-100 gehre posts
// (27 Dec 2026 verified) se; beet chuki tareekh apne aap hat jati hai.
const DEADLINE_STRIP = ${JSON.stringify(DEADLINES, null, 2)};
function deadlineStripHtml() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const live = DEADLINE_STRIP.filter(d => new Date(d.date + "T23:59:59") >= today);
  if (!live.length) return "";
  const head = lang === "hi" ? "⏰ Antim tareekh nazdeek — aakhiri din ka intezaar na karein" : "⏰ Closing soon — do not wait for the last day";
  return \`<section class="deadline-strip" aria-label="\${esc(head)}"><h2>\${esc(head)}</h2><ul>\${live.map(d => \`<li><a href="/post/\${esc(d.id)}">\${esc(lang === "hi" ? d.hi : d.en)}</a></li>\`).join("")}</ul></section>\`;
}
`;
  const anchor = "function renderHome(activeCat) {";
  if (!app.includes(anchor)) throw new Error("renderHome anchor nahi mila");
  app = app.replace(anchor, helper + "\n" + anchor);
  const slot = "${recentViewedHtml()}";
  if (!app.includes(slot)) throw new Error("recentViewed slot nahi mila");
  app = app.replace(slot, "${deadlineStripHtml()}\n    " + slot);
  write("app.js", app);
  console.log("app.js: deadline strip joda");
} else {
  console.log("app.js: strip pehle se hai, chhoda");
}

/* ---------- index.html: static hissa crawler ke liye ---------- */
let idx = read("index.html");
if (!idx.includes("deadline-strip")) {
  const items = DEADLINES.map(d => `<li><a href="/post/${d.id}">${d.hi}</a></li>`).join("");
  const block = `<section class="deadline-strip"><h2>⏰ Antim tareekh nazdeek — aakhiri din ka intezaar na karein</h2><ul>${items}</ul></section>`;
  const anchor = '<h2 class="band-title">श्रेणियाँ</h2>';
  if (!idx.includes(anchor)) throw new Error("index category anchor nahi mila");
  idx = idx.replace(anchor, block + anchor);
  write("index.html", idx);
  console.log("index.html: static deadline strip joda");
} else {
  console.log("index.html: strip pehle se hai, chhoda");
}

/* ---------- styles.css ---------- */
let css = read("styles.css");
if (!css.includes(".deadline-strip")) {
  css += `
/* Run 78: antim tareekh nazdeek strip (tiranga theme ke saath) */
.deadline-strip{margin:18px 0 4px;padding:14px 18px;border-radius:16px;background:var(--surface);border:1.5px solid rgba(249,115,22,.55);box-shadow:var(--shadow);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.deadline-strip h2{margin:0 0 8px;font-size:1.05rem;color:var(--primary-dark)}
.deadline-strip ul{margin:0;padding-left:20px}
.deadline-strip li{margin:4px 0}
.deadline-strip a{font-weight:700;color:var(--text)}
.deadline-strip a:hover{color:var(--primary)}
`;
  write("styles.css", css);
  console.log("styles.css: deadline strip style joda");
} else {
  console.log("styles.css: style pehle se hai, chhoda");
}

/* ---------- cache bump seo85 -> seo86 ---------- */
for (const f of ["index.html", "app.js"]) {
  let s = read(f);
  if (s.includes("20261230-seo85")) { write(f, s.split("20261230-seo85").join("20261230-seo86")); console.log(f + ": cache seo86"); }
}
console.log("Run 78 script poora");
