// Run 87 (31 Dec 2026): Article schema dateModified aur sitemap
// lastmod ka mel.
// Audit: 836/7,186 post me sitemap lastmod (27/28/30 Dec — jab un
// post me FAQ/meta/deepening sudhaar hua tha) schema ke dateModified
// (sirf post date / lastVerified, adhiktam 27 Dec) se naya tha.
// Google ko do alag "aakhiri badlaav" tareekhein mil rahi thi, isliye
// freshness sanket kamzor/aspasht tha.
// Sudhaar: un 836 post ke liye meta.modified = sitemap lastmod
// (posts3.js ke ant me append block — niyam ke hisaab se wahi jagah),
// aur api/render.js + app.js dateModified/article:modified_time me
// meta.modified bhi gin te hain. lastVerified (official jaanch ki
// tareekh, page par dikhti hai) bilkul nahi badla — koi tareekh
// invent nahi, sirf pehle se maujood sitemap tareekh istemal hui.
// Cache seo94 -> seo95.
const fs = require("fs");
const path = require("path");
const root = __dirname;
const MARKER = "Run 87 dateModified mel";

// 1) posts + sitemap lastmod padho, mismatch nikalo
let code = "";
for (const f of ["posts.js", "posts1.js", "posts2.js", "posts3.js"])
  code += fs.readFileSync(path.join(root, f), "utf8") + "\n";
const win = {};
new Function("window", code)(win);
const posts = win.SITE_POSTS || [];

const sm = {};
for (const f of fs.readdirSync(root)) {
  if (!/^sitemap-(yojana|naukri|documents|finance|shiksha|mahila|kisan)\.xml$/.test(f)) continue;
  const s = fs.readFileSync(path.join(root, f), "utf8");
  for (const m of s.matchAll(/\/post\/([a-z0-9\-]+)<\/loc>\s*<lastmod>([^<]+)/g))
    sm[m[1]] = m[2];
}

const byDate = {};
let mismatch = 0;
for (const p of posts) {
  const dm = [p.date, p.meta && p.meta.lastVerified, p.meta && p.meta.modified,
    p.meta && p.meta.seo && p.meta.seo.verified].filter(Boolean).sort().pop();
  if (sm[p.id] && sm[p.id] > dm) {
    (byDate[sm[p.id]] = byDate[sm[p.id]] || []).push(p.id);
    mismatch++;
  }
}
console.log("posts", posts.length, "sitemap lastmod", Object.keys(sm).length,
  "mismatch", mismatch,
  Object.entries(byDate).map(([d, ids]) => d + ":" + ids.length).join(" "));

// 2) posts3.js ke ant me append block (ek hi baar)
const p3 = path.join(root, "posts3.js");
let p3s = fs.readFileSync(p3, "utf8");
if (p3s.includes(MARKER)) {
  console.log("posts3.js append block already present");
} else if (mismatch) {
  const block =
    "\n/* " + MARKER + " (31 Dec 2026): jin post ka sitemap lastmod\n" +
    "   schema dateModified se naya tha, unka meta.modified wahi\n" +
    "   sitemap tareekh hai. lastVerified nahi badla. */\n" +
    "(function () {\n" +
    "  var BY_DATE = " + JSON.stringify(byDate) + ";\n" +
    "  var byId = {};\n" +
    "  (window.SITE_POSTS || []).forEach(function (p) { byId[p.id] = p; });\n" +
    "  Object.keys(BY_DATE).forEach(function (d) {\n" +
    "    BY_DATE[d].forEach(function (id) {\n" +
    "      var p = byId[id]; if (!p) return;\n" +
    "      p.meta = p.meta || {};\n" +
    "      if (!p.meta.modified || d > p.meta.modified) p.meta.modified = d;\n" +
    "    });\n" +
    "  });\n" +
    "})();\n";
  fs.writeFileSync(p3, p3s + block);
  console.log("posts3.js append block joda, bytes", block.length);
}

// 3) api/render.js + app.js: dateModified me meta.modified gino
function patchAll(file, from, to) {
  const fp = path.join(root, file);
  let s = fs.readFileSync(fp, "utf8");
  if (s.includes(to)) { console.log(file, "already ok"); return; }
  if (!s.includes(from)) throw new Error(file + ": anchor nahi mila: " + from.slice(0, 80));
  const n = s.split(from).length - 1;
  fs.writeFileSync(fp, s.split(from).join(to));
  console.log(file, "patched x" + n);
}
patchAll("api/render.js",
  "[post.date, post.meta && post.meta.lastVerified, seo.verified]",
  "[post.date, post.meta && post.meta.lastVerified, post.meta && post.meta.modified, seo.verified]");
patchAll("app.js",
  "[p.date, p.meta && p.meta.lastVerified, p.meta && p.meta.seo && p.meta.seo.verified]",
  "[p.date, p.meta && p.meta.lastVerified, p.meta && p.meta.modified, p.meta && p.meta.seo && p.meta.seo.verified]");

// 4) Cache version seo94 -> seo95 (index.html + app.js)
for (const file of ["index.html", "app.js"]) {
  const fp = path.join(root, file);
  const s = fs.readFileSync(fp, "utf8");
  if (s.includes("20261231-seo94")) {
    fs.writeFileSync(fp, s.split("20261231-seo94").join("20261231-seo95"));
    console.log(file, "cache -> 20261231-seo95");
  } else {
    console.log(file, "cache already bumped");
  }
}
