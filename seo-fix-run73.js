// Run 73 (30 Dec 2026): homepage static list + verified-date schema sudhaar.
// 1) index.html ke static "taaza jaankari" hisse me 30 bulk templated
//    milti-julti posts (UPI Fraud x10, Online Sarkari Seva x10, CSC x10)
//    dikh rahi thi — crawler/AdSense reviewer ki pehli jhalak low-value
//    thi. Ab wahan top-100 gehre (verified 2026-12-27) posts me se
//    category-wise ghumakar 30 flagship posts hain.
// 2) Top-100 ki verified tareekh meta.seo.verified me hai, lekin code
//    meta.lastVerified padhta tha (kisi post me nahi) — isliye
//    dateModified hamesha purani post date rehti thi aur "aakhiri baar
//    jaanchi" line kabhi dikhti hi nahi thi. Ab dono jagah
//    lastVerified || seo.verified padha jata hai (admin audit samet).
const fs = require("fs");
const path = require("path");
const root = __dirname;

// --- flagship list posts data se ---
let code = "";
for (const f of ["posts.js", "posts1.js", "posts2.js", "posts3.js"])
  code += fs.readFileSync(path.join(root, f), "utf8") + "\n";
const win = {};
new Function("window", code)(win);
const posts = win.SITE_POSTS || [];
const deep = posts.filter((p) => p.meta && p.meta.seo && p.meta.seo.verified);
if (deep.length !== 100) throw new Error("verified deep posts = " + deep.length + ", 100 expected");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// category round-robin, har category me asli kram bana rahe
const byCat = {};
deep.forEach((p) => { (byCat[p.category] = byCat[p.category] || []).push(p); });
const cats = Object.keys(byCat);
const picked = [];
for (let i = 0; picked.length < 30; i++) {
  let added = false;
  for (const c of cats) {
    if (byCat[c][i] && picked.length < 30) { picked.push(byCat[c][i]); added = true; }
  }
  if (!added) break;
}
if (picked.length !== 30) throw new Error("picked " + picked.length);
const items = picked.map((p) =>
  `<li><a href="/post/${esc(p.id)}">${esc(p.title.hi)}</a> — ${esc(p.excerpt.hi)}</li>`).join("");

// --- index.html ---
let index = fs.readFileSync(path.join(root, "index.html"), "utf8");
const section = `<h2 class="band-title">मुख्य जानकारी — सबसे उपयोगी पोस्ट</h2><ul>${items}</ul>`;
const re = /<h2 class="band-title">(?:ताज़ा जानकारी|मुख्य जानकारी — सबसे उपयोगी पोस्ट)<\/h2><ul>[\s\S]*?<\/ul>(?=<\/main>)/;
if (!re.test(index)) throw new Error("homepage static section nahi mila");
index = index.replace(re, section);
index = index.replace(/20261230-seo80-team7/g, "20261230-seo81");
fs.writeFileSync(path.join(root, "index.html"), index);

// --- api/render.js: dateModified verified fallback ---
let render = fs.readFileSync(path.join(root, "api/render.js"), "utf8");
const renderOld = "dateModified: (post.meta && post.meta.lastVerified) || post.date,";
const renderNew = "dateModified: [post.date, post.meta && post.meta.lastVerified, seo.verified].filter(Boolean).sort().pop(),";
if (render.includes(renderOld)) render = render.replace(renderOld, renderNew);
else if (!render.includes(renderNew)) throw new Error("render dateModified line nahi mili");
fs.writeFileSync(path.join(root, "api/render.js"), render);

// --- app.js: display + schema + admin audit verified fallback, cache ---
let app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const swaps = [
  ['${p.meta && p.meta.lastVerified ? `<p class="muted">✔️ ${esc(at("lastVerified"))}: ${esc(fmtDate(p.meta.lastVerified))}</p>` : ""}',
   '${(() => { const vd = (p.meta && (p.meta.lastVerified || (p.meta.seo && p.meta.seo.verified))) || ""; return vd ? `<p class="muted">✔️ ${esc(at("lastVerified"))}: ${esc(fmtDate(vd))}</p>` : ""; })()}'],
  ["datePublished: p.date, dateModified: (p.meta && p.meta.lastVerified) || p.date,",
   'datePublished: p.date, dateModified: [p.date, p.meta && p.meta.lastVerified, p.meta && p.meta.seo && p.meta.seo.verified].filter(Boolean).sort().pop(),'],
  ['if (!(p.meta && p.meta.lastVerified)) list.push(at("noVerified"));',
   'if (!(p.meta && (p.meta.lastVerified || (p.meta.seo && p.meta.seo.verified)))) list.push(at("noVerified"));'],
];
for (const [oldS, newS] of swaps) {
  if (app.includes(oldS)) app = app.replace(oldS, newS);
  else if (!app.includes(newS)) throw new Error("app.js line nahi mili: " + oldS.slice(0, 60));
}
app = app.replace(/20261230-seo80-team7/g, "20261230-seo81");
fs.writeFileSync(path.join(root, "app.js"), app);

console.log("Run 73 done. Flagship homepage posts:", picked.length,
  "| categories:", cats.map((c) => c + ":" + picked.filter((p) => p.category === c).length).join(" "));
console.log(picked.map((p) => p.id).join("\n"));
