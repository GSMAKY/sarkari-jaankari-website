// Run 88 (31 Dec 2026): homepage static freshness — 31 Dec ke baad
// purani padne wali lines hatayi.
// Audit: index.html ke static (bina-JS/Google) homepage me deadline
// strip me NSP + CIBIL ki "31 December 2026" wali 2 lines thi; SPA
// (app.js deadlineStripHtml) tareekh beetne par apne aap hatati hai,
// lekin static HTML nahi hatata — 1 Jan se Google ko band ho chuki
// antim tareekh "nazdeek" dikhti. Saath me Sukanya flagship excerpt
// me "Oct-Dec 2026 me 8.2%" dar thi jo 1 Jan se purani timahi ki ho
// jati; nayi timahi ka dar abhi ghoshit nahi, isliye figure invent
// kiye bina "taaza dar official portal par" likha.
// Sudhaar: static strip me sirf UP Police SI (4 Jan 2027) + UP Police
// Constable (10 Jan 2027) bache; Sukanya excerpt bina purane dar ke;
// sitemap-pages.xml me homepage lastmod 2026-12-31 (homepage aaj
// badla hai — sachhi tareekh). Post content/figure/admin same.
// Cache seo95 -> seo96.
const fs = require("fs");
const path = require("path");
const root = __dirname;

function patch(file, from, to, label) {
  const fp = path.join(root, file);
  let s = fs.readFileSync(fp, "utf8");
  if (to && s.includes(to)) { console.log(file, label, "already ok"); return; }
  if (!s.includes(from)) {
    if (!to) { console.log(file, label, "already removed"); return; }
    console.log(file, label, "NOT FOUND — check karein"); process.exitCode = 1; return;
  }
  fs.writeFileSync(fp, s.split(from).join(to));
  console.log(file, label, "patched");
}

// 1) Static deadline strip: 31 Dec wali 2 lines hatao
patch("index.html",
  '<li><a href="/post/national-scholarship-portal">NSP kendriya chhatravritti — aavedan ki antim tareekh 31 December 2026</a></li><li><a href="/post/cibil-score-free-check">2026 ki muft credit report — 31 December 2026 tak le lein</a></li>',
  "",
  "static strip 31-Dec lines");

// 2) Sukanya excerpt: purani timahi ka dar hatao, naya figure nahi
patch("index.html",
  "byaj sarkar tay karti hai (Oct–Dec 2026 me 8.2%)",
  "byaj sarkar har timahi tay karti hai, taaza dar official portal par dekhein",
  "sukanya excerpt");

// 2b) NSP flagship excerpt: 31 Dec antim tareekh beetne ke baad
// college satyaapan (15 Jan 2027) wala charan aage rakha — dono
// tareekhein pehle se verified post se hain, nayi nahi jodi.
patch("index.html",
  "Adhikansh kendriya chhatravrittiyon ki antim tareekh 31 December 2026; college satyaapan 15 January 2027 tak.",
  "Kendriya chhatravrittiyon ka aavedan NSP se hota hai; college satyaapan 15 January 2027 tak chalta hai, taaza sthiti portal par dekhein.",
  "nsp excerpt");

// 3) Sitemap homepage lastmod = aaj (homepage badla hai)
patch("sitemap-pages.xml",
  "<loc>https://sarkarijaankari.vercel.app/</loc>\n    <lastmod>2026-12-30</lastmod>",
  "<loc>https://sarkarijaankari.vercel.app/</loc>\n    <lastmod>2026-12-31</lastmod>",
  "homepage lastmod");

// 4) Cache bump seo95 -> seo96 (index.html + app.js)
for (const f of ["index.html", "app.js"]) {
  const fp = path.join(root, f);
  let s = fs.readFileSync(fp, "utf8");
  const n = (s.match(/20261231-seo95/g) || []).length;
  if (n) { fs.writeFileSync(fp, s.split("20261231-seo95").join("20261231-seo96")); console.log(f, "cache seo95->seo96 x" + n); }
  else console.log(f, "cache already seo96");
}
console.log("Run 88 done");
