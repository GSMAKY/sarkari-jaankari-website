/* Run 80 (30 Dec 2026): RSS feed (priority 1/2 discovery).
   Site par koi feed nahi tha — feed reader, aggregator aur kuch
   crawler nayi/taaza jaankari feed se pakadte hain. feed.xml me
   top-100 verified (gehre) posts me se pehle 50 flagship post hain:
   title/excerpt/category post ke apne data se, pubDate verified
   tareekh se, kuch invent nahi. Bulk templated posts feed me nahi
   rakhe taaki feed ki quality bani rahe.
   Saath me: index.html head me RSS alternate link, footer me feed
   link, llms.txt me feed, vercel.json me feed cache header
   (1 ghanta), cache seo87 -> seo88.
   Naye post nahi, content/figure nahi badla, admin powers same.
   Idempotent: dobara chalane par feed wahi banta hai. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const SITE = "https://sarkarijaankari.vercel.app";

/* ---------- posts load (chaaro file) ---------- */
global.window = {};
for (const f of ["posts.js", "posts1.js", "posts2.js", "posts3.js"]) {
  eval(read(f));
}
const posts = window.SITE_POSTS || [];
const cats = {};
for (const c of window.SITE_CATEGORIES || []) cats[c.id] = c.hi || c.id;

const verified = posts.filter(
  (p) => p.meta && p.meta.seo && p.meta.seo.verified
);
const items = verified.slice(0, 50);
if (items.length < 10) throw new Error("verified posts kam mile: " + items.length);

const esc = (s) =>
  String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const rfc822 = (iso) => new Date(iso + "T09:00:00+05:30").toUTCString();

const latest = items
  .map((p) => p.meta.seo.verified)
  .sort()
  .pop();

let feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Sarkari Jankari — सरकारी योजना, नौकरी और दस्तावेज़</title>
<link>${SITE}/</link>
<description>Aasan Hindi me sarkari yojana, bharti, documents aur loan jaankari, official link ke saath. Ye koi sarkari website nahi hai; aavedan hamesha official portal par karein.</description>
<language>hi-IN</language>
<lastBuildDate>${rfc822(latest)}</lastBuildDate>
<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
<image><url>${SITE}/og-image.png</url><title>Sarkari Jankari</title><link>${SITE}/</link></image>
`;
for (const p of items) {
  const url = `${SITE}/post/${p.id}`;
  feed += `<item>
<title>${esc(p.title.hi)}</title>
<link>${url}</link>
<guid isPermaLink="true">${url}</guid>
<pubDate>${rfc822(p.meta.seo.verified)}</pubDate>
<category>${esc(cats[p.category] || p.category)}</category>
<description>${esc(p.excerpt.hi)}</description>
</item>
`;
}
feed += `</channel>
</rss>
`;
write("feed.xml", feed);
console.log("feed.xml: " + items.length + " item, lastBuild " + latest);

/* ---------- index.html: RSS alternate + footer link ---------- */
let index = read("index.html");
if (!index.includes('type="application/rss+xml"')) {
  index = index.replace(
    '<link rel="manifest" href="/manifest.webmanifest">',
    '<link rel="manifest" href="/manifest.webmanifest">\n<link rel="alternate" type="application/rss+xml" title="Sarkari Jankari RSS Feed" href="/feed.xml">'
  );
  console.log("index.html: RSS alternate link joda");
}
if (!index.includes('href="/feed.xml"')) throw new Error("feed link nahi laga");
if (!index.includes(">RSS Feed</a>")) {
  index = index.replace(
    '<a href="/disclaimer">Disclaimer</a> ·',
    '<a href="/disclaimer">Disclaimer</a> · <a href="/feed.xml">RSS Feed</a> ·'
  );
  console.log("index.html: footer feed link joda");
}

/* ---------- cache bump seo87 -> seo88 ---------- */
index = index.split("20261230-seo87-team8").join("20261230-seo88");
index = index.split("20261230-seo87").join("20261230-seo88");
write("index.html", index);
let app = read("app.js");
if (app.includes("20261230-seo87")) {
  write("app.js", app.split("20261230-seo87").join("20261230-seo88"));
  console.log("app.js: cache seo88");
}

/* ---------- llms.txt: feed line ---------- */
let llms = read("llms.txt");
if (!llms.includes("/feed.xml")) {
  llms = llms.replace(
    "- [Sitemap](",
    "- [RSS Feed](https://sarkarijaankari.vercel.app/feed.xml): 50 mukhya verified posts ki feed\n- [Sitemap]("
  );
  write("llms.txt", llms);
  console.log("llms.txt: feed joda");
}

/* ---------- vercel.json: feed cache header ---------- */
const vercel = JSON.parse(read("vercel.json"));
const hasFeedHeader = vercel.headers.some((h) => h.source === "/feed.xml");
if (!hasFeedHeader) {
  vercel.headers.push({
    headers: [
      {
        key: "Cache-Control",
        value: "public, max-age=3600, stale-while-revalidate=86400",
      },
      { key: "Content-Type", value: "application/rss+xml; charset=utf-8" },
    ],
    source: "/feed.xml",
  });
  write("vercel.json", JSON.stringify(vercel, null, 2) + "\n");
  console.log("vercel.json: feed header joda");
}
console.log("Run 80 script poora");
