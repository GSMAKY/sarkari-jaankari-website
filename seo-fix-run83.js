/* Run 83 (30 Dec 2026): schema alternateName + naam ki ekroopata.
   Audit me mila: homepage/app.js me site ka naam "Sarkari Jankari"
   hai, lekin api/render.js ke kuch schema/title me "Sarkari Jaankari"
   tha, aur kahin alternateName nahi tha. Google site-name pehchan ke
   liye WebSite schema ka name + alternateName padhta hai — dono
   spelling aur Hindi naam ek saath dene se pehchan saaf hoti hai.
   Canonical naam wahi rakha jo homepage/title/manifest me hai:
   "Sarkari Jankari"; alternateName: "Sarkari Jaankari",
   "सरकारी जानकारी" (brand Hindi naam, header me dikhta hai).
   Lagu: index.html WebSite+Organization @graph (har page ka shell),
   api/render.js ke isPartOf/author schema + article:author meta +
   category/tools title, app.js ke isPartOf/author/publisher schema +
   article:author meta. llms.txt ke pehle heading me bhi dono naam.
   Cache seo90 -> seo91. Naye post nahi, content/figure nahi badla,
   admin powers same. Idempotent. Ye sirf pehchan ka sanket hai,
   rank ka daava nahi. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);

const ALT_JS = 'alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"]';

function patch(file, pairs) {
  let s = read(file);
  for (const [from, to] of pairs) {
    if (!s.includes(from)) {
      if (s.includes(to)) continue; // pehle se lagu — idempotent
      throw new Error(file + " me pattern nahi mila: " + from.slice(0, 90));
    }
    s = s.split(from).join(to);
  }
  write(file, s);
}

/* ---------- index.html: WebSite + Organization @graph ---------- */
// Safai: dohraaya hua alternateName ek hi rakho (purani daud ki galti).
{
  const s = read("index.html");
  const clean = s.replace(/("alternateName":\[[^\]]*\],)\1+/g, "$1");
  if (clean !== s) write("index.html", clean);
}
patch("index.html", [
  [
    '{"@type":"WebSite","name":"Sarkari Jankari",',
    '{"@type":"WebSite","@id":"https://sarkarijaankari.vercel.app/#website","name":"Sarkari Jankari","alternateName":["Sarkari Jaankari","सरकारी जानकारी"],',
  ],
  [
    '{"@type":"Organization","@id":"https://sarkarijaankari.vercel.app/#org","name":"Sarkari Jankari","url":',
    '{"@type":"Organization","@id":"https://sarkarijaankari.vercel.app/#org","name":"Sarkari Jankari","alternateName":["Sarkari Jaankari","सरकारी जानकारी"],"url":',
  ],
]);

/* ---------- api/render.js: naam ekroop + alternateName ---------- */
patch("api/render.js", [
  // pehle Jaankari wale schema canonical karo, phir sab par alternateName
  [
    'author: { "@type": "Organization", name: "Sarkari Jaankari", url: SITE + "/" }',
    `author: { "@type": "Organization", name: "Sarkari Jankari", ${ALT_JS}, url: SITE + "/" }`,
  ],
  [
    'isPartOf: { "@type": "WebSite", name: "Sarkari Jaankari", url: SITE + "/" }',
    `isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", ${ALT_JS}, url: SITE + "/" }`,
  ],
  [
    'isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", url: SITE + "/" }',
    `isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", ${ALT_JS}, url: SITE + "/" }`,
  ],
  [
    '<meta property="article:author" content="Sarkari Jaankari">',
    '<meta property="article:author" content="Sarkari Jankari">',
  ],
  [
    'const title = `${cat.hi} — Sarkari Jaankari`;',
    'const title = `${cat.hi} — Sarkari Jankari`;',
  ],
  [
    'Calculator | Sarkari Jaankari"',
    'Calculator | Sarkari Jankari"',
  ],
]);

/* ---------- app.js: isPartOf/author/publisher + article:author ---------- */
patch("app.js", [
  [
    'isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", url: "https://sarkarijaankari.vercel.app/" }',
    `isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", ${ALT_JS}, url: "https://sarkarijaankari.vercel.app/" }`,
  ],
  [
    'author: { "@type": "Organization", name: "Sarkari Jankari", url: "https://sarkarijaankari.vercel.app/" }',
    `author: { "@type": "Organization", name: "Sarkari Jankari", ${ALT_JS}, url: "https://sarkarijaankari.vercel.app/" }`,
  ],
  [
    'publisher: { "@type": "Organization", name: "Sarkari Jankari", url: "https://sarkarijaankari.vercel.app/" }',
    `publisher: { "@type": "Organization", name: "Sarkari Jankari", ${ALT_JS}, url: "https://sarkarijaankari.vercel.app/" }`,
  ],
  [
    'setArticleMeta("article:author", "Sarkari Jaankari");',
    'setArticleMeta("article:author", "Sarkari Jankari");',
  ],
]);

/* ---------- llms.txt: dono naam pehle heading me ---------- */
patch("llms.txt", [
  ["# Sarkari Jaankari\n", "# Sarkari Jankari (Sarkari Jaankari / सरकारी जानकारी)\n"],
]);

/* ---------- cache seo90 -> seo91 ---------- */
for (const f of ["index.html", "app.js"]) {
  const s = read(f);
  if (s.includes("20261230-seo90")) write(f, s.split("20261230-seo90").join("20261230-seo91"));
}
console.log("run83 patch done");
