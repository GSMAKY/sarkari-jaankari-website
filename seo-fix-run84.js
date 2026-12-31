// Run 84 (31 Dec 2026): heading kram sudhaar.
// Audit: 3,736/7,186 posts ke body me sirf <h3> the, <h2> ek bhi nahi —
// page par H1 ke baad seedha H3 aata tha (heading star chhoota tha).
// 3,400 posts me sirf <h2>, 50 me koi heading nahi. Stored content nahi
// badla; dikhate samay (prerender + SPA dono) jahan body me H2 hai hi
// nahi, wahan H3 ko H2 kiya jata hai. Static page (about/contact/
// privacy/disclaimer) ke Hindi hisse par bhi yahi niyam. CSS me
// .post-body h2 ko h3 wala hi style, taaki dikhai na badle.
const fs = require("fs");
const path = require("path");
const root = __dirname;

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

const helper = [
  "// Run 84: body me H2 na ho to H3 ko H2 karo (H1 ke baad star na chhoote).",
  "function normalizeHeadings(html) {",
  '  const s = String(html || "");',
  "  if (/<h2[\\s>]/i.test(s) || !/<h3[\\s>]/i.test(s)) return s;",
  '  return s.replace(/<h3(?=[\\s>])/gi, "<h2").replace(/<\\/h3>/gi, "</h2>");',
  "}",
  "",
].join("\n");

// 1) Prerender: cleanBody ke baad normalize + static Hindi body
patch("api/render.js", [
  [
    "// Body apni hi posts.js se hai; phir bhi script/iframe/event-handler hata do.\nfunction cleanBody(html) {\n  return String(html || \"\")",
    helper +
      "// Body apni hi posts.js se hai; phir bhi script/iframe/event-handler hata do.\nfunction cleanBody(html) {\n  return normalizeHeadings(String(html || \"\")",
  ],
  [
    "    .replace(/href=\"javascript:[^\"]*\"/gi, 'href=\"#\"');\n}",
    "    .replace(/href=\"javascript:[^\"]*\"/gi, 'href=\"#\"'));\n}",
  ],
  ["    pg.hiBody +", "    normalizeHeadings(pg.hiBody) +"],
]);

// 2) SPA: helper + post body (TOC se pehle) + static page body
patch("app.js", [
  ["function renderPost(id) {", helper + "function renderPost(id) {"],
  [
    'const bodyWithIds = String(p.body[lang] || "").replace(',
    "const bodyWithIds = normalizeHeadings(p.body[lang]).replace(",
  ],
  [
    '<div class="post-body">${lang === "hi" ? pg.hiBody : pg.enBody}</div>',
    '<div class="post-body">${normalizeHeadings(lang === "hi" ? pg.hiBody : pg.enBody)}</div>',
  ],
]);

// 3) CSS: h2 ko h3 wala style (dikhai waisa hi)
patch("styles.css", [
  [
    ".post-body h3{\n  margin:28px 0 10px;",
    ".post-body h2,.post-body h3{\n  margin:28px 0 10px;",
  ],
  ["body.dark .post-body h3{", "body.dark .post-body h2,body.dark .post-body h3{"],
]);

// 4) Cache version seo91 -> seo92 (31 Dec)
for (const file of ["index.html", "app.js"]) {
  const fp = path.join(root, file);
  const s = fs.readFileSync(fp, "utf8");
  if (s.includes("20261230-seo91")) {
    fs.writeFileSync(fp, s.split("20261230-seo91").join("20261231-seo92"));
    console.log(file, "cache -> 20261231-seo92");
  } else {
    console.log(file, "cache already bumped");
  }
}
console.log("Run 84 patch complete");
