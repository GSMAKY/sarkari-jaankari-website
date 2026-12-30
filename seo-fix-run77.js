// Run 77 (30 Dec 2026) — Sitemap index: category-wise split.
// Pehle ek hi sitemap.xml (7,221 URL, ~1.5 MB) tha. Search Console me
// ye pata nahi chalta tha ki kaunsi shreni (naukri/yojana/...) index
// ho rahi hai aur kaunsi nahi — merge/noindex faisle ke liye ye
// jaankari zaroori hai. Ab:
//   /sitemap.xml            sitemap index (Search Console me yahi
//                           pehle se submit hai, dobara submit nahi)
//   /sitemap-pages.xml      home/category/state/job-alert/search/tools
//                           + static page (35 URL)
//   /sitemap-<category>.xml har shreni ke post URL (7 file)
// Kul URL bilkul wahi 7,221 — koi URL joda/hataya nahi, lastmod,
// changefreq, priority sab pehle jaise. Script dobara chalane par
// child file se padhkar wahi grouping banata hai (idempotent).
// AAGE KE RUN: kisi post ka lastmod badalna ho to uski category wali
// sitemap-<category>.xml me badlo, sitemap.xml (index) me nahi.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const SITE = "https://sarkarijaankari.vercel.app";

/* ---------- post -> category map ---------- */
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["posts.js", "posts1.js", "posts2.js", "posts3.js"]) {
  vm.runInContext(read(f), ctx, { filename: f });
}
const posts = ctx.window.SITE_POSTS;
const catOf = new Map(posts.map((p) => [p.id, p.category]));
const cats = ctx.window.SITE_CATEGORIES.map((c) => c.id);

/* ---------- maujooda URL entries ikattha karo ---------- */
function parseEntries(xml) {
  const out = [];
  const re = /<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g;
  let m;
  while ((m = re.exec(xml))) {
    const lastmod = (m[2].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || "";
    const changefreq = (m[2].match(/<changefreq>([^<]+)<\/changefreq>/) || [])[1] || "";
    const priority = (m[2].match(/<priority>([^<]+)<\/priority>/) || [])[1] || "";
    out.push({ loc: m[1].trim(), lastmod, changefreq, priority });
  }
  return out;
}
let entries = [];
const main = read("sitemap.xml");
if (main.includes("<urlset")) {
  entries = parseEntries(main);
} else {
  // pehle se index hai — child file se padho
  for (const name of ["sitemap-pages.xml", ...cats.map((c) => `sitemap-${c}.xml`)]) {
    entries.push(...parseEntries(read(name)));
  }
}
if (!entries.length) throw new Error("sitemap me koi URL nahi mila");
const seen = new Set();
for (const e of entries) {
  if (seen.has(e.loc)) throw new Error("duplicate URL: " + e.loc);
  seen.add(e.loc);
}

/* ---------- group karo ---------- */
const groups = new Map();
groups.set("sitemap-pages.xml", []);
for (const c of cats) groups.set(`sitemap-${c}.xml`, []);
for (const e of entries) {
  const m = e.loc.match(/\/post\/([a-z0-9-]+)$/);
  if (m) {
    const cat = catOf.get(m[1]);
    if (!cat) throw new Error("post category nahi mili: " + m[1]);
    groups.get(`sitemap-${cat}.xml`).push(e);
  } else {
    groups.get("sitemap-pages.xml").push(e);
  }
}

/* ---------- child file + index likho ---------- */
function urlsetXml(list) {
  const body = list
    .map(
      (e) =>
        "  <url>\n" +
        `    <loc>${e.loc}</loc>\n` +
        (e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>\n` : "") +
        (e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>\n` : "") +
        (e.priority ? `    <priority>${e.priority}</priority>\n` : "") +
        "  </url>"
    )
    .join("\n");
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    body +
    "\n</urlset>\n"
  );
}
const indexParts = [];
for (const [name, list] of groups) {
  if (!list.length) throw new Error("khaali group: " + name);
  write(name, urlsetXml(list));
  const maxLastmod = list.map((e) => e.lastmod).filter(Boolean).sort().pop();
  indexParts.push(
    "  <sitemap>\n" +
      `    <loc>${SITE}/${name}</loc>\n` +
      (maxLastmod ? `    <lastmod>${maxLastmod}</lastmod>\n` : "") +
      "  </sitemap>"
  );
  console.log(name, list.length, "URL, lastmod", maxLastmod);
}
write(
  "sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    indexParts.join("\n") +
    "\n</sitemapindex>\n"
);
console.log("kul URL", entries.length, "— sitemap.xml ab index hai");

/* ---------- cache version + llms.txt ---------- */
for (const f of ["index.html", "app.js"]) {
  const s = read(f);
  if (s.includes("20261230-seo84")) write(f, s.split("20261230-seo84").join("20261230-seo85"));
}
const llms = read("llms.txt");
const oldLine = "- [Sitemap](https://sarkarijaankari.vercel.app/sitemap.xml): Sabhi posts ki poori suchi";
const newLine =
  "- [Sitemap](https://sarkarijaankari.vercel.app/sitemap.xml): Sitemap index — category-wise sitemap (sitemap-pages.xml, sitemap-yojana.xml, sitemap-naukri.xml, sitemap-documents.xml, sitemap-finance.xml, sitemap-shiksha.xml, sitemap-mahila.xml, sitemap-kisan.xml) me sabhi posts ki poori suchi";
if (llms.includes(oldLine)) write("llms.txt", llms.replace(oldLine, newLine));
console.log("cache seo85, llms.txt update");
