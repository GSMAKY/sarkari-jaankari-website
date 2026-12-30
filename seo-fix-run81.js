/* Run 81 (30 Dec 2026): duplicate FAQ sawaal safai + article meta.
   Audit me mila: 5 flagship posts me ek hi FAQ sawaal do baar tha
   (hi me 5, en me 3 duplicate) alag-alag jawab ke saath — pathak ko
   do baar wahi sawaal dikhta tha aur FAQPage schema me bhi duplicate
   Question jata tha. Stored content nahi badla; dikhne/schema wala
   FAQ ab dedupe hota hai (lamba/zyada jaankari wala jawab rehta hai,
   kram pehli jagah ka). Prerender (api/render.js) aur SPA (app.js)
   dono par lagu.
   Saath me: post prerender me article:published_time / modified_time
   / section / author / tag meta aur og:image:alt me post ka title —
   pehle og:type=article tha lekin article ki tareekh/section meta
   nahi the, share preview aur crawler ko freshness ka sanket nahi
   milta tha. SPA me bhi post khulne par yahi meta bante hain.
   Cache seo88 -> seo89. Naye post nahi, figure nahi badla,
   admin powers same. Idempotent. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);

function patch(file, pairs) {
  let s = read(file);
  for (const [from, to, marker] of pairs) {
    if (s.includes(to)) continue; // pehle se lagu — idempotent
    if (!s.includes(from)) throw new Error(file + " me pattern nahi mila: " + from.slice(0, 80));
    s = s.split(from).join(to);
  }
  write(file, s);
}

/* ---------- api/render.js ---------- */
patch("api/render.js", [
  [
    "function page(shell, { title, desc, canonical, type, jsonLd, mainHtml, robots }) {",
    "function page(shell, { title, desc, canonical, type, jsonLd, mainHtml, robots, article }) {",
    "robots, article })",
  ],
  [
    `  if (jsonLd) {
    html = html.replace(
      "</head>",`,
    `  if (article) {
    // Run 81: article meta — tareekh/section/tag post ke apne data se.
    html = html.replace(
      /<meta property="og:image:alt" content="[^"]*">/,
      \`<meta property="og:image:alt" content="\${esc(title)}">\`
    );
    const tags = (article.tags || []).slice(0, 8)
      .map((t) => \`<meta property="article:tag" content="\${esc(t)}">\`).join("\\n");
    html = html.replace(
      "</head>",
      \`<meta property="article:published_time" content="\${esc(article.published)}">\\n\` +
      \`<meta property="article:modified_time" content="\${esc(article.modified)}">\\n\` +
      \`<meta property="article:section" content="\${esc(article.section)}">\\n\` +
      \`<meta property="article:author" content="Sarkari Jaankari">\\n\` +
      (tags ? tags + "\\n" : "") +
      "</head>"
    );
  }
  if (jsonLd) {
    html = html.replace(
      "</head>",`,
    "article:published_time",
  ],
  [
    "async function renderPost(slug, host) {",
    `// Run 81: ek hi FAQ sawaal do baar ho to lamba jawab rakho, kram pehla.
function dedupeFaq(faq) {
  const out = [];
  const at = new Map();
  for (const f of faq || []) {
    if (!f || !f[0]) continue;
    if (at.has(f[0])) {
      const i = at.get(f[0]);
      if (String(f[1] || "").length > String(out[i][1] || "").length) out[i] = f;
    } else {
      at.set(f[0], out.length);
      out.push(f);
    }
  }
  return out;
}

async function renderPost(slug, host) {`,
    "function dedupeFaq",
  ],
  [
    "  const rel = related(post, posts);",
    "  const rel = related(post, posts);\n  const faq = dedupeFaq(seo.hiFaq);",
    "const faq = dedupeFaq(seo.hiFaq)",
  ],
  [
    `          { "@type": "ListItem", position: 3, name: post.title.hi, item: canonical },
        ],
      },
      ...((seo.hiFaq || []).length
        ? [{
            "@type": "FAQPage",
            mainEntity: seo.hiFaq.map((f) => ({`,
    `          { "@type": "ListItem", position: 3, name: post.title.hi, item: canonical },
        ],
      },
      ...(faq.length
        ? [{
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({`,
    "post.title.hi, item: canonical },\n        ],\n      },\n      ...(faq.length",
  ],
  [
    `    cleanBody(post.body && post.body.hi) +
    ((seo.hiFaq || []).length
      ? \`<section><h2>Aksar poochhe jaane wale sawaal</h2>\` +
        seo.hiFaq`,
    `    cleanBody(post.body && post.body.hi) +
    (faq.length
      ? \`<section><h2>Aksar poochhe jaane wale sawaal</h2>\` +
        faq`,
    "cleanBody(post.body && post.body.hi) +\n    (faq.length",
  ],
  [
    `  return page(shell, { title, desc, canonical, type: "article", jsonLd, mainHtml });`,
    `  return page(shell, {
    title, desc, canonical, type: "article", jsonLd, mainHtml,
    article: {
      published: post.date,
      modified: [post.date, post.meta && post.meta.lastVerified, seo.verified].filter(Boolean).sort().pop(),
      section: cat.hi,
      tags: post.tags || [],
    },
  });`,
    "article: {\n      published: post.date",
  ],
]);

/* ---------- app.js ---------- */
patch("app.js", [
  [
    "function trimDesc(s, max) {",
    `// Run 81: ek hi FAQ sawaal do baar ho to lamba jawab rakho, kram pehla.
function dedupeFaq(faq) {
  const out = [];
  const at = new Map();
  for (const f of faq || []) {
    if (!f || !f[0]) continue;
    if (at.has(f[0])) {
      const i = at.get(f[0]);
      if (String(f[1] || "").length > String(out[i][1] || "").length) out[i] = f;
    } else {
      at.set(f[0], out.length);
      out.push(f);
    }
  }
  return out;
}
function trimDesc(s, max) {`,
    "function dedupeFaq",
  ],
  [
    `      ${"${(() => { const faq = (p.meta && p.meta.seo && (lang === \"hi\" ? p.meta.seo.hiFaq : p.meta.seo.enFaq)) || [];"}`,
    `      ${"${(() => { const faq = dedupeFaq(p.meta && p.meta.seo && (lang === \"hi\" ? p.meta.seo.hiFaq : p.meta.seo.enFaq));"}`,
    "const faq = dedupeFaq(p.meta",
  ],
  [
    `      ...(((p.meta && p.meta.seo && (lang === "hi" ? p.meta.seo.hiFaq : p.meta.seo.enFaq)) || []).length
        ? [{ "@type": "FAQPage", mainEntity: (lang === "hi" ? p.meta.seo.hiFaq : p.meta.seo.enFaq).map(f => ({`,
    `      ...(dedupeFaq(p.meta && p.meta.seo && (lang === "hi" ? p.meta.seo.hiFaq : p.meta.seo.enFaq)).length
        ? [{ "@type": "FAQPage", mainEntity: dedupeFaq(lang === "hi" ? p.meta.seo.hiFaq : p.meta.seo.enFaq).map(f => ({`,
    "mainEntity: dedupeFaq(lang",
  ],
  [
    `  setMeta('meta[property="og:type"]', "article");`,
    `  setMeta('meta[property="og:type"]', "article");
  // Run 81: article meta SPA me bhi (prerender jaisa) — tareekh/section/tag.
  const setArticleMeta = (prop, val) => {
    let el = document.querySelector('meta[property="' + prop + '"]');
    if (!el) { el = document.createElement("meta"); el.setAttribute("property", prop); document.head.appendChild(el); }
    el.setAttribute("content", val);
  };
  setArticleMeta("article:published_time", p.date || "");
  setArticleMeta("article:modified_time", [p.date, p.meta && p.meta.lastVerified, p.meta && p.meta.seo && p.meta.seo.verified].filter(Boolean).sort().pop() || "");
  setArticleMeta("article:section", c ? c[lang] : p.category);
  setArticleMeta("article:author", "Sarkari Jaankari");
  document.querySelectorAll('meta[property="article:tag"]').forEach(el => el.remove());
  (p.tags || []).slice(0, 8).forEach(tg => {
    const el = document.createElement("meta");
    el.setAttribute("property", "article:tag");
    el.setAttribute("content", tg);
    document.head.appendChild(el);
  });
  setMeta('meta[property="og:image:alt"]', p.title[lang]);`,
    "setArticleMeta",
  ],
]);

/* ---------- cache seo88 -> seo89 ---------- */
for (const f of ["index.html", "app.js"]) {
  const s = read(f);
  if (s.includes("20261230-seo88")) write(f, s.split("20261230-seo88").join("20261230-seo89"));
}
console.log("run81 patch done");
