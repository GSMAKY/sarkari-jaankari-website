// Run 85 (31 Dec 2026): chhoote hue 9 rajya state list me jode.
// Audit: 11 posts ka state (telangana 2, goa 2, kerala/punjab/
// andhra-pradesh/himachal-pradesh/jammu-kashmir/arunachal-pradesh/
// sikkim 1-1) STATES list me hi nahi tha — unka /state/<rajya> page
// 404 deta tha, state index/filter me woh rajya dikhta hi nahi tha,
// aur woh posts rajya page se internal link nahi paati thi.
// Sudhaar: 9 rajya app.js + api/render.js dono ki STATES me (ek hi
// kram), sitemap-pages.xml me 9 naye /state URL (lastmod 2026-12-31),
// sitemap.xml index me sitemap-pages lastmod taaza. Stored posts nahi
// badle, koi figure/date nahi joda. Cache seo92 -> seo93.
const fs = require("fs");
const path = require("path");
const root = __dirname;

const NEW_STATES_JS =
  '  ["telangana", "तेलंगाना", "Telangana"], ["kerala", "केरल", "Kerala"],\n' +
  '  ["punjab", "पंजाब", "Punjab"], ["andhra-pradesh", "आंध्र प्रदेश", "Andhra Pradesh"],\n' +
  '  ["himachal-pradesh", "हिमाचल प्रदेश", "Himachal Pradesh"], ["jammu-kashmir", "जम्मू-कश्मीर", "Jammu and Kashmir"],\n' +
  '  ["goa", "गोवा", "Goa"], ["arunachal-pradesh", "अरुणाचल प्रदेश", "Arunachal Pradesh"],\n' +
  '  ["sikkim", "सिक्किम", "Sikkim"],\n';

function patch(file, pairs) {
  const fp = path.join(root, file);
  let s = fs.readFileSync(fp, "utf8");
  const before = s;
  for (const [from, to] of pairs) {
    if (s.includes(to)) continue; // idempotent
    if (!s.includes(from)) throw new Error(file + ": anchor nahi mila: " + from.slice(0, 80));
    s = s.replace(from, to);
  }
  if (s !== before) fs.writeFileSync(fp, s);
  console.log(file, s !== before ? "patched" : "already ok");
}

// 1) app.js: "all" se pehle naye rajya (dropdown/index/admin select teeno STATES se bante hain)
patch("app.js", [
  ['  ["all", "पूरे भारत", "All India"]', NEW_STATES_JS + '  ["all", "पूरे भारत", "All India"]'],
]);

// 2) api/render.js: gujarat wali aakhri line ke baad naye rajya
patch("api/render.js", [
  [
    '  ["assam", "असम", "Assam"], ["gujarat", "गुजरात", "Gujarat"],\n];',
    '  ["assam", "असम", "Assam"], ["gujarat", "गुजरात", "Gujarat"],\n' + NEW_STATES_JS + "];",
  ],
]);

// 3) sitemap-pages.xml: 9 naye /state URL, /state index lastmod taaza
const STATE_IDS = ["telangana", "kerala", "punjab", "andhra-pradesh", "himachal-pradesh", "jammu-kashmir", "goa", "arunachal-pradesh", "sikkim"];
{
  const fp = path.join(root, "sitemap-pages.xml");
  let s = fs.readFileSync(fp, "utf8");
  const before = s;
  const block = STATE_IDS.filter((id) => !s.includes("/state/" + id + "</loc>"))
    .map(
      (id) =>
        "  <url>\n    <loc>https://sarkarijaankari.vercel.app/state/" + id + "</loc>\n    <lastmod>2026-12-31</lastmod>\n  </url>\n"
    )
    .join("");
  if (block) s = s.replace("</urlset>", block + "</urlset>");
  // /state index ka lastmod taaza (naye rajya jude hain)
  s = s.replace(
    /(<loc>https:\/\/sarkarijaankari\.vercel\.app\/state<\/loc>\s*<lastmod>)[^<]+(<\/lastmod>)/,
    "$12026-12-31$2"
  );
  if (s !== before) fs.writeFileSync(fp, s);
  console.log("sitemap-pages.xml", s !== before ? "patched" : "already ok");
}

// 4) sitemap.xml index: sitemap-pages lastmod taaza
{
  const fp = path.join(root, "sitemap.xml");
  let s = fs.readFileSync(fp, "utf8");
  const before = s;
  s = s.replace(
    /(<loc>https:\/\/sarkarijaankari\.vercel\.app\/sitemap-pages\.xml<\/loc>\s*<lastmod>)[^<]+(<\/lastmod>)/,
    "$12026-12-31$2"
  );
  if (s !== before) fs.writeFileSync(fp, s);
  console.log("sitemap.xml", s !== before ? "patched" : "already ok");
}

// 5) Cache version seo92 -> seo93 (index.html + app.js)
for (const file of ["index.html", "app.js"]) {
  const fp = path.join(root, file);
  const s = fs.readFileSync(fp, "utf8");
  if (s.includes("20261231-seo92")) {
    fs.writeFileSync(fp, s.split("20261231-seo92").join("20261231-seo93"));
    console.log(file, "cache -> 20261231-seo93");
  } else {
    console.log(file, "cache already bumped");
  }
}
