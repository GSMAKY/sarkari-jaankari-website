// Sarkari Jaankari — prerender (SEO Run 13, 26 Dec 2026)
// /post/<slug> aur /category/<id> par server se poora HTML milta hai,
// taaki Google bina JavaScript render kiye title/meta/body/links padh sake.
// Page me wahi index.html shell + scripts bhi rehte hain, isliye browser me
// app.js pehle jaisa hi chalta hai (search, admin, language, chat sab same).
// Content posts.js se aata hai — wahi jo SPA dikhata hai, kuch alag nahi.
const fs = require("fs");
const path = require("path");

const SITE = "https://sarkarijaankari.vercel.app";
let cache = null;

async function load(host) {
  if (cache) return cache;
  const root = process.cwd();
  let code, shell;
  try {
    code = fs.readFileSync(path.join(root, "posts.js"), "utf8");
    try { code += "\n" + fs.readFileSync(path.join(root, "posts2.js"), "utf8"); } catch (_) {}
    try { code += "\n" + fs.readFileSync(path.join(root, "posts3.js"), "utf8"); } catch (_) {}
    shell = fs.readFileSync(path.join(root, "index.html"), "utf8");
  } catch (_) {
    // Bundle me file na aayi ho to apni hi site ke static file se padho —
    // prerender kabhi page tode nahi.
    const base = "https://" + (host || "sarkarijaankari.vercel.app");
    code = await (await fetch(base + "/posts.js")).text();
    try { code += "\n" + (await (await fetch(base + "/posts2.js")).text()); } catch (_) {}
    try { code += "\n" + (await (await fetch(base + "/posts3.js")).text()); } catch (_) {}
    shell = await (await fetch(base + "/index.html")).text();
  }
  const win = {};
  // posts.js sirf window.SITE_CATEGORIES / window.SITE_POSTS set karta hai.
  new Function("window", code)(win);
  cache = { posts: win.SITE_POSTS || [], cats: win.SITE_CATEGORIES || [], shell };
  return cache;
}

const esc = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Body apni hi posts.js se hai; phir bhi script/iframe/event-handler hata do.
function cleanBody(html) {
  return String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "")
    .replace(/href="javascript:[^"]*"/gi, 'href="#"');
}

function page(shell, { title, desc, canonical, type, jsonLd, mainHtml }) {
  let html = shell;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${esc(desc)}">`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${esc(canonical)}">`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*">/,
    `<meta property="og:title" content="${esc(title)}">`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*">/,
    `<meta property="og:description" content="${esc(desc)}">`
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*">/,
    `<meta property="og:type" content="${esc(type || "website")}">`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*">/,
    `<meta property="og:url" content="${esc(canonical)}">`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*">/,
    `<meta name="twitter:title" content="${esc(title)}">`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*">/,
    `<meta name="twitter:description" content="${esc(desc)}">`
  );
  if (jsonLd) {
    html = html.replace(
      "</head>",
      `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>\n</head>`
    );
  }
  // index.html me homepage ka static content pehle se hai — poora main badlo.
  html = html.replace(
    /<main id="app" class="container" tabindex="-1">[\s\S]*?<\/main>/,
    `<main id="app" class="container" tabindex="-1">${mainHtml}</main>`
  );
  return html;
}

function related(post, posts) {
  const tags = new Set(post.tags || []);
  return posts
    .filter((p) => p.id !== post.id)
    .map((p) => ({
      p,
      score:
        (p.tags || []).filter((t) => tags.has(t)).length * 3 +
        (p.category === post.category ? 1 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((x) => x.p);
}

async function renderPost(slug, host) {
  const { posts, cats, shell } = await load(host);
  const post = posts.find((p) => p.id === slug);
  if (!post) return null; // Supabase-only post ho sakti hai — SPA shell do.
  const cat = cats.find((c) => c.id === post.category) || { id: post.category, hi: post.category };
  const seo = (post.meta && post.meta.seo) || {};
  const title = seo.title || `${post.title.hi} | Sarkari Jaankari`;
  const desc = seo.description || post.excerpt.hi;
  const canonical = `${SITE}/post/${post.id}`;
  const rel = related(post, posts);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title.hi,
        description: desc,
        inLanguage: "hi",
        datePublished: post.date,
        dateModified: (post.meta && post.meta.lastVerified) || post.date,
        mainEntityOfPage: canonical,
        author: { "@type": "Organization", name: "Sarkari Jaankari", url: SITE + "/" },
        publisher: { "@id": SITE + "/#org" },
        keywords: (post.tags || []).join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: cat.hi, item: `${SITE}/category/${cat.id}` },
          { "@type": "ListItem", position: 3, name: post.title.hi, item: canonical },
        ],
      },
      ...((seo.hiFaq || []).length
        ? [{
            "@type": "FAQPage",
            mainEntity: seo.hiFaq.map((f) => ({
              "@type": "Question",
              name: f[0],
              acceptedAnswer: { "@type": "Answer", text: f[1] },
            })),
          }]
        : []),
    ],
  };
  const mainHtml =
    `<nav aria-label="breadcrumb"><p><a href="/">Home</a> › ` +
    `<a href="/category/${esc(cat.id)}">${esc(cat.hi)}</a> › ${esc(post.title.hi)}</p></nav>` +
    `<article><h1>${esc(post.title.hi)}</h1>` +
    `<p>${esc(post.excerpt.hi)}</p>` +
    cleanBody(post.body && post.body.hi) +
    ((seo.hiFaq || []).length
      ? `<section><h2>Aksar poochhe jaane wale sawaal</h2>` +
        seo.hiFaq
          .map((f) => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`)
          .join("") +
        `</section>`
      : "") +
    (post.official && post.official.url
      ? `<p><b>Official website:</b> <a href="${esc(post.official.url)}" rel="noopener" target="_blank">${esc(post.official.name || post.official.url)}</a></p>`
      : "") +
    `</article>` +
    (rel.length
      ? `<section><h2>Sambandhit jaankari</h2><ul>` +
        rel
          .map(
            (r) =>
              `<li><a href="/post/${esc(r.id)}">${esc(r.title.hi)}</a> — ${esc(r.excerpt.hi)}</li>`
          )
          .join("") +
        `</ul></section>`
      : "");
  return page(shell, { title, desc, canonical, type: "article", jsonLd, mainHtml });
}

async function renderCategory(id, host) {
  const { posts, cats, shell } = await load(host);
  const cat = cats.find((c) => c.id === id);
  if (!cat) return null;
  const list = posts.filter((p) => p.category === id);
  const title = `${cat.hi} — Sarkari Jaankari`;
  const desc = cat.hiDesc || `${cat.hi} ki saral Hindi jaankari, official link ke saath.`;
  const canonical = `${SITE}/category/${cat.id}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: title,
        description: desc,
        url: canonical,
        inLanguage: "hi",
        isPartOf: { "@type": "WebSite", name: "Sarkari Jaankari", url: SITE + "/" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: cat.hi, item: canonical },
        ],
      },
    ],
  };
  const mainHtml =
    `<nav aria-label="breadcrumb"><p><a href="/">Home</a> › ${esc(cat.hi)}</p></nav>` +
    `<h1>${esc(cat.hi)}</h1><p>${esc(desc)}</p><ul>` +
    list
      .map(
        (p) =>
          `<li><a href="/post/${esc(p.id)}">${esc(p.title.hi)}</a> — ${esc(p.excerpt.hi)}</li>`
      )
      .join("") +
    `</ul><h2>Dusri shreniyan</h2><p>` +
    cats
      .filter((c) => c.id !== id)
      .map((c) => `<a href="/category/${esc(c.id)}">${esc(c.hi)}</a>`)
      .join(" · ") +
    `</p>`;
  return page(shell, { title, desc, canonical, type: "website", jsonLd, mainHtml });
}

async function renderTools(host) {
  const { shell } = await load(host);
  // Tool ke naam tools.js se hi nikalo — alag list maintain nahi karni.
  let names = [];
  try {
    let code;
    try { code = fs.readFileSync(path.join(process.cwd(), "tools.js"), "utf8"); }
    catch (_) { code = await (await fetch("https://" + (host || "sarkarijaankari.vercel.app") + "/tools.js")).text(); }
    const seen = new Set();
    // card(cat, icon, hindiNaam, englishNaam, ...) aur pdfCard(icon, hindiNaam, englishNaam, ...)
    for (const re of [/\bcard\("[^"]*",\s*"[^"]*",\s*"([^"]+)"/g, /\bpdfCard\("[^"]*",\s*"([^"]+)"/g]) {
      let m;
      while ((m = re.exec(code))) { if (!seen.has(m[1])) { seen.add(m[1]); names.push(m[1]); } }
    }
  } catch (_) { /* naam na mile to bhi page bane */ }
  const title = "फ्री टूल्स — EMI, SIP, GST, PDF, Photo Calculator | Sarkari Jaankari";
  const desc = "41 मुफ़्त online tool — EMI, SIP, GST, PDF, photo resize, उम्र और प्रतिशत calculator, बिना किसी शुल्क और बिना signup के।";
  const canonical = SITE + "/tools";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: title, description: desc, url: canonical, inLanguage: "hi",
        isPartOf: { "@type": "WebSite", name: "Sarkari Jaankari", url: SITE + "/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "फ्री टूल्स", item: canonical } ] },
    ],
  };
  const mainHtml =
    `<nav aria-label="breadcrumb"><p><a href="/">Home</a> › फ्री टूल्स</p></nav>` +
    `<h1>🧮 फ्री टूल्स (41)</h1><p>${esc(desc)}</p>` +
    (names.length ? `<ul>` + names.map(n => `<li>${esc(n)}</li>`).join("") + `</ul>` : "") +
    `<p><a href="/category/yojana">सरकारी योजना</a> · <a href="/category/naukri">नौकरी / भर्ती</a> · <a href="/category/documents">दस्तावेज़</a></p>`;
  return page(shell, { title, desc, canonical, type: "website", jsonLd, mainHtml });
}

module.exports = async (req, res) => {
  const host = req.headers && req.headers.host;
  try {
    const url = new URL(req.url, SITE);
    const type = url.searchParams.get("type");
    let html = null;
    if (type === "post") html = await renderPost(url.searchParams.get("slug") || "", host);
    else if (type === "category") html = await renderCategory(url.searchParams.get("id") || "", host);
    else if (type === "tools") html = await renderTools(host);
    if (!html) html = (await load(host)).shell; // SPA shell — app.js route sambhalega.
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).send(html);
  } catch (e) {
    // Prerender fail ho to bhi site na toote — shell bhejo, wo bhi na mile to saada jawab.
    try {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.status(200).send((await load(host)).shell);
    } catch (_) {
      res.status(500).send("Server error");
    }
  }
};
