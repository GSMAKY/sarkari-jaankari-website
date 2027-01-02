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
    try { code += "\n" + fs.readFileSync(path.join(root, "posts1.js"), "utf8"); } catch (_) {}
    try { code += "\n" + fs.readFileSync(path.join(root, "posts2.js"), "utf8"); } catch (_) {}
    try { code += "\n" + fs.readFileSync(path.join(root, "posts3.js"), "utf8"); } catch (_) {}
    try { code += "\n" + fs.readFileSync(path.join(root, "posts-meta.js"), "utf8"); } catch (_) {}
    shell = fs.readFileSync(path.join(root, "index.html"), "utf8");
  } catch (_) {
    // Bundle me file na aayi ho to apni hi site ke static file se padho —
    // prerender kabhi page tode nahi.
    const base = "https://" + (host || "sarkarijaankari.vercel.app");
    code = await (await fetch(base + "/posts.js")).text();
    try { code += "\n" + (await (await fetch(base + "/posts1.js")).text()); } catch (_) {}
    try { code += "\n" + (await (await fetch(base + "/posts2.js")).text()); } catch (_) {}
    try { code += "\n" + (await (await fetch(base + "/posts3.js")).text()); } catch (_) {}
    try { code += "\n" + (await (await fetch(base + "/posts-meta.js")).text()); } catch (_) {}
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

// Run 84: body me H2 na ho to H3 ko H2 karo (H1 ke baad star na chhoote).
function normalizeHeadings(html) {
  const s = String(html || "");
  if (/<h2[\s>]/i.test(s) || !/<h3[\s>]/i.test(s)) return s;
  return s.replace(/<h3(?=[\s>])/gi, "<h2").replace(/<\/h3>/gi, "</h2>");
}
// Body apni hi posts.js se hai; phir bhi script/iframe/event-handler hata do.
function cleanBody(html) {
  return normalizeHeadings(String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "")
    .replace(/href="javascript:[^"]*"/gi, 'href="#"'));
}


// Run 70 (30 Dec 2026): 5,411/7,186 posts ki meta description 165 akshar
// se lambi thi (adhiktam 318) — Google use beech me kaat deta tha.
// Stored content nahi badla; sirf dikhne wali description vaakya/shabd
// seema par ~158 akshar tak chhoti hoti hai. Trim ke baad bhi duplicate
// description 0 (sab 7,186 par test).
function trimDesc(s, max) {
  max = max || 158;
  s = String(s || "").replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const sent = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("\u0964 "), cut.lastIndexOf("? "));
  if (sent >= 100) return cut.slice(0, sent + 1).trim();
  const sp = cut.lastIndexOf(" ");
  return (sp > 80 ? cut.slice(0, sp) : cut).replace(/[,;:—-]+$/, "").trim() + "…";
}

// Run 71 (30 Dec 2026): 5,664/7,186 posts ka title tag 68 akshar se lamba
// tha (seo.title median 93, adhiktam 151) — Google snippet me beech se kat
// jata tha. Stored title/H1 nahi badla; sirf <title> shabd seema par
// ~68 akshar tak chhota hota hai (keyword shuruaat me hi rehta hai).
// Trim ke baad bhi duplicate title 0 (sab 7,186 par test).
function trimTitle(s, max) {
  max = max || 68;
  s = String(s || "").replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const sp = cut.lastIndexOf(" ");
  return (sp > 35 ? cut.slice(0, sp) : cut).replace(/[,;:—-]+$/, "").trim();
}

function page(shell, { title, desc, canonical, type, jsonLd, mainHtml, robots, article }) {
  let html = shell;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${esc(desc)}">`
  );
  html = html.replace(
    /<meta name="robots" content="[^"]*">/,
    `<meta name="robots" content="${esc(robots || "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1")}">`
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
    /<meta name="twitter:url" content="[^"]*">/,
    `<meta name="twitter:url" content="${esc(canonical)}">`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*">/,
    `<meta name="twitter:title" content="${esc(title)}">`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*">/,
    `<meta name="twitter:description" content="${esc(desc)}">`
  );
  if (article) {
    // Run 81: article meta — tareekh/section/tag post ke apne data se.
    html = html.replace(
      /<meta property="og:image:alt" content="[^"]*">/,
      `<meta property="og:image:alt" content="${esc(title)}">`
    );
    const tags = (article.tags || []).slice(0, 8)
      .map((t) => `<meta property="article:tag" content="${esc(t)}">`).join("\n");
    html = html.replace(
      "</head>",
      `<meta property="article:published_time" content="${esc(article.published)}">\n` +
      `<meta property="article:modified_time" content="${esc(article.modified)}">\n` +
      `<meta property="article:section" content="${esc(article.section)}">\n` +
      `<meta property="article:author" content="Sarkari Jankari">\n` +
      (tags ? tags + "\n" : "") +
      "</head>"
    );
  }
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

// Run 69 (30 Dec 2026) internal-linking audit: purana deep-boost (+4)
// ek shared tag (+3) se bada tha, isliye wahi ~90 gehre post har
// sambandhit list me aa jate the (ek post 1,146 baar) aur 2,634 post
// kabhi sambandhit link me aate hi nahi the. Naya kram: shared tag
// sabse bada sanket, category/deep sirf tie-break, barabar score par
// post-id hash se rotation; aakhiri 2 jagah usi category ke ghumte
// hue posts ke liye, taaki har post ko internal link mile.
// Simulation: bina-link post 2,634 -> 46, adhiktam 1,146 -> 19.
function isDeep(p) {
  return p.meta && p.meta.seo && (p.meta.seo.hiFaq || []).length >= 5;
}
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function related(post, posts) {
  const tags = new Set(post.tags || []);
  const scored = posts
    .filter((p) => p.id !== post.id)
    .map((p) => ({
      p,
      shared: (p.tags || []).filter((t) => tags.has(t)).length,
    }))
    .filter((x) => x.shared > 0)
    .map((x) => ({
      p: x.p,
      score:
        x.shared * 10 +
        (x.p.category === post.category ? 2 : 0) +
        (isDeep(x.p) ? 1 : 0),
      h: hashStr(post.id + "|" + x.p.id),
    }))
    .sort((a, b) => b.score - a.score || a.h - b.h)
    .slice(0, 6)
    .map((x) => x.p);
  const chosen = new Set(scored.map((p) => p.id));
  const sameCat = posts.filter(
    (p) => p.id !== post.id && p.category === post.category && !chosen.has(p.id)
  );
  if (sameCat.length) {
    const start = hashStr(post.id) % sameCat.length;
    for (let k = 0; k < sameCat.length && scored.length < 8; k++) {
      scored.push(sameCat[(start + k) % sameCat.length]);
    }
  }
  return scored;
}

// Run 81: ek hi FAQ sawaal do baar ho to lamba jawab rakho, kram pehla.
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

async function renderPost(slug, host) {
  const { posts, cats, shell } = await load(host);
  const post = posts.find((p) => p.id === slug);
  if (!post) return null; // Supabase-only post ho sakti hai — SPA shell do.
  const cat = cats.find((c) => c.id === post.category) || { id: post.category, hi: post.category };
  const seo = (post.meta && post.meta.seo) || {};
  const title = trimTitle(seo.title || post.title.hi);
  const desc = trimDesc(seo.description || post.excerpt.hi);
  const canonical = `${SITE}/post/${post.id}`;
  const rel = related(post, posts);
  const faq = dedupeFaq(seo.hiFaq);
  // Run 86: rajya-vishesh post se uske /state page ka internal link.
  const st = STATES.find((x) => x[0] === normState(post.state));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title.hi,
        description: desc,
        inLanguage: "hi",
        datePublished: post.date,
        dateModified: [post.date, post.meta && post.meta.lastVerified, post.meta && post.meta.modified, seo.verified].filter(Boolean).sort().pop(),
        mainEntityOfPage: canonical,
        author: { "@type": "Organization", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: SITE + "/" },
        publisher: { "@id": SITE + "/#org" },
        keywords: (post.tags || []).join(", "),
        image: SITE + "/og-image.png",
        articleSection: cat.hi,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: cat.hi, item: `${SITE}/category/${cat.id}` },
          { "@type": "ListItem", position: 3, name: post.title.hi, item: canonical },
        ],
      },
      ...(faq.length
        ? [{
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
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
    (faq.length
      ? `<section><h2>Aksar poochhe jaane wale sawaal</h2>` +
        faq
          .map((f) => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`)
          .join("") +
        `</section>`
      : "") +
    (post.official && post.official.url
      ? `<p><b>Official website:</b> <a href="${esc(post.official.url)}" rel="noopener" target="_blank">${esc(post.official.name || post.official.url)}</a></p>`
      : "") +
    (st
      ? `<p>📍 <b>${esc(st[1])} (${esc(st[2])})</b> — <a href="/state/${esc(st[0])}">${esc(st[1])} ki saari sarkari yojana, naukri aur chhatravritti jaankari</a></p>`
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
  return page(shell, {
    title, desc, canonical, type: "article", jsonLd, mainHtml,
    article: {
      published: post.date,
      modified: [post.date, post.meta && post.meta.lastVerified, post.meta && post.meta.modified, seo.verified].filter(Boolean).sort().pop(),
      section: cat.hi,
      tags: post.tags || [],
    },
  });
}

// Category intro + FAQ (Run 20) — app.js CAT_SEO ka Hindi hissa, crawler ke liye.
const CAT_SEO = {
 "yojana": {
  "hiIntro": "सरकारी योजना की सही जानकारी एक जगह — PM Kisan, Ayushman Card, आवास, पेंशन और दूसरी केंद्र व राज्य योजनाओं में कौन पात्र है, कौन से दस्तावेज़ लगते हैं, आवेदन कैसे होता है और स्थिति (status) कैसे देखें। हर पोस्ट में आधिकारिक पोर्टल का link दिया है, ताकि आप आवेदन या जानकारी हमेशा सरकारी website से ही पक्की कर सकें।",
  "hiFaq": [
   [
    "किसी योजना के लिए आवेदन कहाँ करें?",
    "हर पोस्ट में उस योजना के आधिकारिक पोर्टल का link दिया है। आवेदन हमेशा आधिकारिक website या नज़दीकी जन सेवा केंद्र (CSC) से करें, किसी अनजान link पर पैसे या OTP न दें।"
   ],
   [
    "योजना की स्थिति (status) कैसे देखें?",
    "पोस्ट में बताए गए आधिकारिक पोर्टल पर अपना पंजीकरण नंबर, मोबाइल नंबर या आधार नंबर डालकर स्थिति देखी जा सकती है। तरीका हर योजना का अलग होता है, इसलिए संबंधित पोस्ट पढ़ें।"
   ],
   [
    "क्या यहाँ दी जानकारी अंतिम है?",
    "नहीं। योजना के नियम समय-समय पर बदल सकते हैं। अंतिम और सही जानकारी के लिए पोस्ट में दिए आधिकारिक पोर्टल पर ज़रूर जाँच करें।"
   ]
  ]
 },
 "naukri": {
  "hiIntro": "सरकारी नौकरी और भर्ती की जानकारी — नई vacancy, पदों की संख्या, योग्यता, आयु सीमा, आवेदन शुल्क, अंतिम तारीख और आवेदन का तरीका। हर भर्ती पोस्ट में आधिकारिक notification का link है; form भरने से पहले अंतिम तारीख और योग्यता आधिकारिक website पर ज़रूर मिलाएँ।",
  "hiFaq": [
   [
    "सरकारी भर्ती का form कहाँ भरें?",
    "हर पोस्ट में भर्ती बोर्ड या विभाग की आधिकारिक website का link दिया है। Form केवल वहीं भरें; नौकरी दिलाने के नाम पर पैसे माँगने वालों से सावधान रहें।"
   ],
   [
    "अंतिम तारीख कैसे पता करें?",
    "पोस्ट में अंतिम तारीख दी होती है, लेकिन तारीख बढ़ या बदल सकती है। Form भरने से पहले आधिकारिक notification में तारीख पक्की करें।"
   ],
   [
    "Admit card और result कहाँ मिलेगा?",
    "Admit card और result उसी आधिकारिक website पर जारी होते हैं जहाँ से form भरा था। संबंधित पोस्ट में link दिया रहता है।"
   ]
  ]
 },
 "documents": {
  "hiIntro": "आधार कार्ड, PAN कार्ड, राशन कार्ड, वोटर ID, जन्म प्रमाण पत्र और दूसरे सरकारी दस्तावेज़ बनवाने, सुधारने और download करने की आसान जानकारी। हर काम का सही आधिकारिक link पोस्ट में दिया है, ताकि आप फर्जी website से बच सकें।",
  "hiFaq": [
   [
    "दस्तावेज़ में नाम या पता कैसे सुधारें?",
    "सुधार का तरीका हर दस्तावेज़ का अलग है — कुछ online होते हैं, कुछ के लिए केंद्र जाना पड़ता है। संबंधित पोस्ट में पूरा तरीका और आधिकारिक link दिया है।"
   ],
   [
    "क्या दस्तावेज़ download करना मुफ़्त है?",
    "ज़्यादातर सरकारी दस्तावेज़ आधिकारिक पोर्टल से मुफ़्त या मामूली शुल्क में download होते हैं। किसी अनजान website को ज़्यादा पैसे न दें।"
   ],
   [
    "OTP किसी को देना चाहिए?",
    "नहीं। आधार या बैंक से जुड़ा OTP कभी किसी को न दें, चाहे वह खुद को अधिकारी ही क्यों न बताए।"
   ]
  ]
 },
 "finance": {
  "hiIntro": "लोन, EMI, बैंक खाता, क्रेडिट स्कोर और पैसों से जुड़ी सावधानी की जानकारी — कौन सा लोन सही है, ब्याज कैसे समझें, और फर्जी loan app व ठगी से कैसे बचें। कोई भी लोन लेने से पहले शर्तें और कुल चुकौती ज़रूर समझें।",
  "hiFaq": [
   [
    "लोन लेने से पहले क्या जाँचें?",
    "ब्याज दर, कुल चुकौती, processing fee और देर से भुगतान का जुर्माना ज़रूर देखें। केवल RBI से पंजीकृत बैंक या NBFC से ही लोन लें।"
   ],
   [
    "फर्जी loan app कैसे पहचानें?",
    "जो app पहले पैसे माँगे, OTP माँगे या बिना जाँच तुरंत लोन का वादा करे, उससे सावधान रहें। कंपनी का पंजीकरण जाँचकर ही आगे बढ़ें।"
   ],
   [
    "क्रेडिट स्कोर क्यों ज़रूरी है?",
    "अच्छा क्रेडिट स्कोर होने पर लोन आसानी से और कम ब्याज पर मिलता है। समय पर EMI और bill भरने से स्कोर सुधरता है।"
   ]
  ]
 },
 "shiksha": {
  "hiIntro": "छात्रवृत्ति (scholarship), शिक्षा योजना, परीक्षा और पढ़ाई से जुड़ी सरकारी मदद की जानकारी — कौन आवेदन कर सकता है, कौन से दस्तावेज़ लगते हैं और आवेदन कहाँ करना है। हर पोस्ट में आधिकारिक पोर्टल का link दिया है।",
  "hiFaq": [
   [
    "छात्रवृत्ति के लिए आवेदन कहाँ करें?",
    "केंद्र की छात्रवृत्ति National Scholarship Portal पर और राज्य की छात्रवृत्ति राज्य के पोर्टल पर भरी जाती है। संबंधित पोस्ट में सही link दिया है।"
   ],
   [
    "छात्रवृत्ति में कौन से दस्तावेज़ लगते हैं?",
    "आमतौर पर आधार, बैंक खाता, पिछली परीक्षा की marksheet, आय और जाति प्रमाण पत्र लगते हैं। सही सूची पोस्ट और आधिकारिक पोर्टल पर देखें।"
   ],
   [
    "छात्रवृत्ति की स्थिति कैसे देखें?",
    "जिस पोर्टल पर आवेदन किया था, वहीं login करके आवेदन की स्थिति देखी जा सकती है।"
   ]
  ]
 },
 "mahila": {
  "hiIntro": "महिलाओं और बेटियों के लिए सरकारी योजनाओं की जानकारी — लाडली, सुकन्या, मातृत्व सहायता, स्वरोज़गार और दूसरी महिला योजनाओं में पात्रता, दस्तावेज़ और आवेदन का तरीका। हर पोस्ट में आधिकारिक link दिया है।",
  "hiFaq": [
   [
    "महिला योजना के लिए आवेदन कहाँ करें?",
    "हर पोस्ट में योजना के आधिकारिक पोर्टल या विभाग का link दिया है। कई योजनाओं का आवेदन आंगनवाड़ी या जन सेवा केंद्र से भी होता है।"
   ],
   [
    "क्या हर महिला हर योजना के लिए पात्र है?",
    "नहीं, हर योजना की पात्रता अलग होती है — आय, आयु या परिवार की स्थिति जैसी शर्तें होती हैं। पोस्ट में पात्रता ध्यान से पढ़ें।"
   ],
   [
    "योजना का पैसा कहाँ आता है?",
    "ज़्यादातर योजनाओं का पैसा सीधे लाभार्थी के बैंक खाते में आता है, इसलिए खाता आधार से जुड़ा और चालू रखें।"
   ]
  ]
 },
 "kisan": {
  "hiIntro": "किसानों के लिए सरकारी योजना, फसल बीमा, किसान क्रेडिट कार्ड (KCC), सब्सिडी और कृषि मदद की जानकारी — पात्रता, दस्तावेज़, आवेदन और स्थिति देखने का तरीका। हर पोस्ट में आधिकारिक पोर्टल का link दिया है।",
  "hiFaq": [
   [
    "किसान योजना के लिए आवेदन कहाँ करें?",
    "हर पोस्ट में योजना के आधिकारिक पोर्टल का link है। कई काम जन सेवा केंद्र (CSC) और कृषि विभाग के कार्यालय से भी होते हैं।"
   ],
   [
    "फसल बीमा का दावा कैसे करें?",
    "फसल नुकसान की सूचना तय समय में बीमा कंपनी या कृषि विभाग को देनी होती है। सही तरीका संबंधित पोस्ट और आधिकारिक पोर्टल पर देखें।"
   ],
   [
    "भूमि record सही क्यों ज़रूरी है?",
    "PM Kisan जैसी योजनाओं में भूमि record और आधार का मिलान होता है। Record गलत हो तो किस्त रुक सकती है, इसलिए पहले उसे ठीक कराएँ।"
   ]
  ]
 }
};

async function renderCategory(id, host) {
  const { posts, cats, shell } = await load(host);
  const cat = cats.find((c) => c.id === id);
  if (!cat) return null;
  const list = posts.filter((p) => p.category === id);
  const title = `${cat.hi} — Sarkari Jankari`;
  const seoCat = CAT_SEO[id] || {};
  const faq = seoCat.hiFaq || [];
  const desc = `${cat.hiDesc || cat.hi + " ki saral Hindi jaankari"} — kul ${list.length} post, har post me official link ke saath.`;
  const canonical = `${SITE}/category/${cat.id}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: title,
        description: seoCat.hiIntro || desc,
        url: canonical,
        inLanguage: "hi",
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: SITE + "/" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: cat.hi, item: canonical },
        ],
      },
      ...(faq.length
        ? [{
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f[0],
              acceptedAnswer: { "@type": "Answer", text: f[1] },
            })),
          }]
        : []),
    ],
  };
  const mainHtml =
    `<nav aria-label="breadcrumb"><p><a href="/">Home</a> › ${esc(cat.hi)}</p></nav>` +
    `<h1>${esc(cat.hi)}</h1>` +
    (seoCat.hiIntro ? `<p>${esc(seoCat.hiIntro)}</p>` : `<p>${esc(desc)}</p>`) +
    `<p>Kul ${list.length} post</p><ul>` +
    // Run 63: category prerender me pehle gehre flagship, fir naye post —
    // adhiktam 120 link. Pehle 700-1,400 link ek page par the, jo crawl
    // value baant-te aur page bhaari karte the. Baaki posts sitemap +
    // sambandhit-link + site search se milte hain; SPA me poori list same.
    list
      .slice()
      .sort(
        (a, b) =>
          (isDeep(b) ? 1 : 0) - (isDeep(a) ? 1 : 0) ||
          String(b.date || "").localeCompare(String(a.date || ""))
      )
      .slice(0, 120)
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
    `</p>` +
    (faq.length
      ? `<section><h2>Aksar poochhe jaane wale sawaal</h2>` +
        faq.map((f) => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("") +
        `</section>`
      : "");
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
  const title = "फ्री टूल्स — EMI, SIP, GST, PDF, Photo Calculator | Sarkari Jankari";
  const desc = "41 मुफ़्त online tool — EMI, SIP, GST, PDF, photo resize, उम्र और प्रतिशत calculator, बिना किसी शुल्क और बिना signup के।";
  const canonical = SITE + "/tools";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: title, description: desc, url: canonical, inLanguage: "hi",
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: SITE + "/" } },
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



// Run 74 (30 Dec 2026): rajya page prerender. Pehle /state sirf hash URL
// (#/state/up) tha — Google ke liye alag page hi nahi tha. Ab /state aur
// /state/<code> server se poora HTML dete hain (title/meta/canonical,
// CollectionPage+Breadcrumb+FAQ schema, rajya ke apne post ke link).
// State code alias (uttar-pradesh, BR, RJ...) app.js jaise hi normalize.
const STATES = [
  ["up", "उत्तर प्रदेश", "Uttar Pradesh"], ["bihar", "बिहार", "Bihar"],
  ["mp", "मध्य प्रदेश", "Madhya Pradesh"], ["rajasthan", "राजस्थान", "Rajasthan"],
  ["delhi", "दिल्ली", "Delhi"], ["maharashtra", "महाराष्ट्र", "Maharashtra"],
  ["jharkhand", "झारखंड", "Jharkhand"], ["haryana", "हरियाणा", "Haryana"],
  ["uttarakhand", "उत्तराखंड", "Uttarakhand"], ["chhattisgarh", "छत्तीसगढ़", "Chhattisgarh"],
  ["karnataka", "कर्नाटक", "Karnataka"], ["west-bengal", "पश्चिम बंगाल", "West Bengal"],
  ["odisha", "ओडिशा", "Odisha"], ["tamil-nadu", "तमिलनाडु", "Tamil Nadu"],
  ["assam", "असम", "Assam"], ["gujarat", "गुजरात", "Gujarat"],
  ["telangana", "तेलंगाना", "Telangana"], ["kerala", "केरल", "Kerala"],
  ["punjab", "पंजाब", "Punjab"], ["andhra-pradesh", "आंध्र प्रदेश", "Andhra Pradesh"],
  ["himachal-pradesh", "हिमाचल प्रदेश", "Himachal Pradesh"], ["jammu-kashmir", "जम्मू-कश्मीर", "Jammu and Kashmir"],
  ["goa", "गोवा", "Goa"], ["arunachal-pradesh", "अरुणाचल प्रदेश", "Arunachal Pradesh"],
  ["sikkim", "सिक्किम", "Sikkim"],
];
const STATE_ALIASES = { "uttar-pradesh": "up", "madhya-pradesh": "mp", "br": "bihar", "rj": "rajasthan", "hr": "haryana", "dl": "delhi", "jh": "jharkhand", "cg": "chhattisgarh", "uk": "uttarakhand" };
const normState = (code) => { const c = String(code || "").toLowerCase(); return STATE_ALIASES[c] || c; };

function stateFaq(hiName, enName, ownCount) {
  return [
    [hiName + " ki sarkari yojana aur bharti ki jaankari kahan milegi?",
     "Is page par " + hiName + " (" + enName + ") ki " + ownCount + " rajya-vishesh post ke link diye hain. Har post me aadhikarik (official) portal ka link hai — aavedan wahi se karein."],
    ["Kya har yojana ke liye sab patra hote hain?",
     "Nahi, har yojana aur bharti ki patrata alag hoti hai — aay, aayu, shiksha jaisi shartein hoti hain. Post me patrata dhyaan se padhein aur official portal par pushti karein."],
    ["Form ki antim tithi aur shulk kaise pakka karein?",
     "Antim tithi aur shulk badal sakte hain, isliye form bharne se pehle post me diye official link par taaza jaankari zaroor dekhein."],
  ];
}

async function renderStateIndex(host) {
  const { posts, shell } = await load(host);
  const counts = {};
  posts.forEach((p) => { const c = normState(p.state); if (c && c !== "all") counts[c] = (counts[c] || 0) + 1; });
  const title = "राज्यवार सरकारी योजना, नौकरी और छात्रवृत्ति — Sarkari Jankari";
  const desc = "Apne rajya ki sarkari yojana, naukri bharti, chhatravritti aur dastavej jaankari ek jagah — har post me official portal link ke saath.";
  const canonical = SITE + "/state";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: title, description: desc, url: canonical, inLanguage: "hi",
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: SITE + "/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "राज्यवार सरकारी काम", item: canonical } ] },
      { "@type": "ItemList", itemListElement: STATES.map((st, i) => ({
        "@type": "ListItem", position: i + 1, name: st[1], url: SITE + "/state/" + st[0] })) },
    ],
  };
  const mainHtml =
    '<nav aria-label="breadcrumb"><p><a href="/">Home</a> › राज्यवार सरकारी काम</p></nav>' +
    "<h1>📍 राज्यवार सरकारी काम</h1>" +
    "<p>Apna rajya chunein — us rajya ki sarkari yojana, naukri bharti, chhatravritti aur dastavej jaankari ke saath poore Bharat wali jaankari bhi milegi. Har post me aadhikarik (official) portal ka link diya hai.</p><ul>" +
    STATES.map((st) =>
      '<li><a href="/state/' + esc(st[0]) + '">📍 ' + esc(st[1]) + " (" + esc(st[2]) + ")</a>" +
      (counts[st[0]] ? " — " + counts[st[0]] + " rajya-vishesh post" : "") + "</li>"
    ).join("") +
    '</ul><p><a href="/category/yojana">सरकारी योजना</a> · <a href="/category/naukri">नौकरी / भर्ती</a> · <a href="/category/documents">दस्तावेज़</a> · <a href="/tools">मुफ़्त टूल्स</a></p>';
  return page(shell, { title, desc, canonical, type: "website", jsonLd, mainHtml });
}

async function renderState(code, host) {
  const { posts, shell } = await load(host);
  const st = STATES.find((x) => x[0] === normState(code));
  if (!st) return null;
  const own = posts.filter((p) => normState(p.state) === st[0]);
  const faq = stateFaq(st[1], st[2], own.length);
  const title = st[1] + " सरकारी योजना, नौकरी, छात्रवृत्ति — Sarkari Jankari";
  const desc = st[2] + " sarkari yojana, naukri bharti, chhatravritti aur dastavej jaankari — kul " + own.length + " rajya-vishesh post, har post me official portal link ke saath.";
  const canonical = SITE + "/state/" + st[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: title, description: desc, url: canonical, inLanguage: "hi",
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: SITE + "/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "राज्यवार सरकारी काम", item: SITE + "/state" },
        { "@type": "ListItem", position: 3, name: st[1], item: canonical } ] },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({
        "@type": "Question", name: f[0],
        acceptedAnswer: { "@type": "Answer", text: f[1] } })) },
    ],
  };
  const mainHtml =
    '<nav aria-label="breadcrumb"><p><a href="/">Home</a> › <a href="/state">राज्यवार सरकारी काम</a> › ' + esc(st[1]) + "</p></nav>" +
    "<h1>📍 " + esc(st[1]) + " (" + esc(st[2]) + ") — सरकारी योजना, नौकरी, छात्रवृत्ति</h1>" +
    "<p>" + esc(st[1]) + " ki sarkari yojana, naukri bharti, chhatravritti aur dastavej jaankari — kul " + own.length +
    " rajya-vishesh post, har post me official portal link ke saath. Neeche pehle gehre aur taaza post diye hain; poori list website par khulti hai.</p><ul>" +
    own.slice()
      .sort((a, b) => (isDeep(b) ? 1 : 0) - (isDeep(a) ? 1 : 0) || String(b.date || "").localeCompare(String(a.date || "")))
      .slice(0, 120)
      .map((p) => '<li><a href="/post/' + esc(p.id) + '">' + esc(p.title.hi) + "</a> — " + esc(p.excerpt.hi) + "</li>")
      .join("") +
    "</ul><h2>Dusre rajya</h2><p>" +
    STATES.filter((x) => x[0] !== st[0]).map((x) => '<a href="/state/' + esc(x[0]) + '">' + esc(x[1]) + "</a>").join(" · ") +
    "</p>" +
    "<section><h2>Aksar poochhe jaane wale sawaal</h2>" +
    faq.map((f) => "<details><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>").join("") +
    "</section>";
  return page(shell, { title, desc, canonical, type: "website", jsonLd, mainHtml });
}


// Run 75 (30 Dec 2026): Job Alert prerender. Pehle ye page sirf hash
// URL (#/job-alert/last-date) par the — Google ke liye alag page hi
// nahi tha. Ab /job-alert aur /job-alert/<kind> server se poora HTML
// dete hain. Post wahi hain jo SPA tag se dikhata hai; margdarshan
// aam hai, koi figure/date yahan nahi likha — woh har post me hai
// aur official notification se pushti karni hai.
const JOB_ALERTS = {
  "last-date": {
    hi: "Last Date Alert — antim tithi nazdeek wali bharti",
    en: "Last Date Alert",
    desc: "Jin sarkari bhartiyon ki antim tithi nazdeek hai, unki jaankari ek jagah — yogyata, shulk, dastavej aur official aavedan link har post me.",
    intro: "Is page par woh bharti posts hain jinki antim tithi (last date) nazdeek batayi gayi hai. Antim din server par bheed hoti hai aur form atak sakta hai, isliye aavedan aakhiri din par na chhodein. Har post me yogyata, shulk, dastavej aur official portal ka link diya hai — form bharne se pehle official notification me antim tithi aur shulk ki pushti zaroor karein, kyunki tithi badal bhi sakti hai.",
    steps: [
      "Pehle post me yogyata (shiksha, umar, category) dhyaan se padhein — patra na hon to form na bharein, shulk wapas nahi milta.",
      "Photo, signature, marksheet aur pehchan patra ki saaf scan copy pehle se taiyaar rakhein; size/format notification ke hisaab se rakhein.",
      "Aavedan sirf post me diye official portal se karein — kisi dusri website ya vyakti ko OTP, password ya bank jaankari na dein.",
      "Form submit karke registration number aur print/PDF sambhal kar rakhein; shulk bhugtan ki raseed bhi rakhein.",
    ],
    faq: [
      ["Antim tithi ke baad form bhar sakte hain kya?", "Aam taur par nahi. Kuch bhartiyon me tithi badhai jati hai, lekin ye sirf official notification se hi pata chalta hai. Post me diye official link par taaza sthiti dekhein."],
      ["Form me galti ho jaye to sudhaar kaise hoga?", "Kai bhartiyon me correction window khulti hai, kuch me nahi. Isliye submit se pehle naam, janm tithi aur category jaanch lein. Sudhaar ki jaankari official portal par hi milegi."],
      ["Shulk kitna lagega aur kaise bharein?", "Shulk har bharti aur category ke hisaab se alag hota hai. Sahi rakam post aur official notification me dekhein; bhugtan sirf official portal ke bhugtan page se karein."],
    ],
  },
  "form-open": {
    hi: "Form Bhar Rahe Hain — abhi khuli sarkari bharti",
    en: "Forms Open",
    desc: "Abhi aavedan khuli sarkari bhartiyon ki jaankari ek jagah — yogyata, shulk, dastavej, steps aur official aavedan link har post me.",
    intro: "Is page par woh bharti posts hain jinke form abhi bhare ja rahe hain. Har post me pad, yogyata, umar seema, shulk, dastavej aur aavedan ke steps diye hain, saath me official portal ka link bhi hai. Form bharne se pehle official notification poora padhein — yogyata ya umar ki shart poori na ho to aavedan radd ho sakta hai aur shulk wapas nahi milta.",
    steps: [
      "Notification me pad, yogyata, umar seema aur category-wise shulk jaanchein; apni category ka praman patra vaidh hai ya nahi, ye bhi dekhein.",
      "Photo, signature, marksheet, pehchan patra aur (lage to) jaati/aay praman patra ki scan copy taiyaar rakhein.",
      "Official portal par panjikaran karke form bharein, preview me sab jaankari jaanchein, fir shulk bhugtan karein.",
      "Registration number, bhara form ka print/PDF aur bhugtan raseed sambhal kar rakhein — admit card ke samay kaam aayenge.",
    ],
    faq: [
      ["Form kahan se bharein — is website se ya official portal se?", "Aavedan hamesha official portal se hota hai. Ye website sirf jaankari deti hai; har post me official portal ka link diya hai, form wahi se bharein."],
      ["Ek se zyada pad ke liye aavedan kar sakte hain kya?", "Ye har bharti ke niyam par nirbhar hai — kuch me ek hi form me pad preference milti hai, kuch me alag aavedan hota hai. Notification ke nirdesh padhein."],
      ["Admit card kab aur kaise milega?", "Admit card aam taur par pariksha se kuch din pehle official portal par registration number aur janm tithi se download hota hai. Tareekh notification/portal par hi ghoshit hoti hai."],
    ],
  },
  "upcoming": {
    hi: "Aane Wali Naukri — aagami sarkari bharti jaankari",
    en: "Upcoming Jobs",
    desc: "Aane wali sarkari bhartiyon ki jaankari ek jagah — yogyata, chayan prakriya aur taiyaari ke liye margdarshan, official link har post me.",
    intro: "Is page par un bhartiyon ki posts hain jo aam taur par samay-samay par aati hain ya jinka agla charan aane wala hai. Form khulne se pehle yogyata, syllabus aur chayan prakriya samajh lene se taiyaari sahi disha me hoti hai. Dhyaan dein: kisi bharti ki pakki tareekh sirf official notification se hi tay hoti hai — afwaah ya purani tareekh par bharosa na karein, post me diye official link se pushti karein.",
    steps: [
      "Post me yogyata aur chayan ke charan (likhit pariksha, sharirik, dastavej jaanch aadi) samjhein aur usi hisaab se taiyaari shuru karein.",
      "Zaroori dastavej — marksheet, pehchan patra, category praman patra — pehle se sahi aur vaidh rakhein, taaki form khulte hi deri na ho.",
      "Official portal par samay-samay par notification dekhein; form khulne ki jaankari wahi sabse pehle aati hai.",
      "Kisi ko naukri dilane ke naam par paise na dein — sarkari bharti me chayan sirf nirdharit prakriya se hota hai.",
    ],
    faq: [
      ["Aane wali bharti ki pakki tareekh kab pata chalegi?", "Pakki tareekh sirf official notification jaari hone par pata chalti hai. Is page ki posts taiyaari ke liye hain; form ki sthiti official link se jaanchein."],
      ["Taiyaari kab se shuru karni chahiye?", "Yogyata poori hai to form ka intezaar kiye bina syllabus ke hisaab se taiyaari shuru karna behtar hai, kyunki form aur pariksha ke beech samay kam mil sakta hai."],
      ["Purani bharti ki jaankari nayi bharti me kaam aayegi kya?", "Yogyata aur chayan prakriya aksar milti-julti rehti hai, lekin pad, shulk aur tareekhein har baar badal sakti hain. Naya notification aane par sab kuch dobara jaanchein."],
    ],
  },
};
function jobAlertPosts(posts, kind) {
  return posts
    .filter((p) => p.category === "naukri" && (p.tags || []).includes(kind))
    .slice()
    .sort((a, b) => (isDeep(b) ? 1 : 0) - (isDeep(a) ? 1 : 0) || String(b.date || "").localeCompare(String(a.date || "")));
}
async function renderJobAlertIndex(host) {
  const { posts, shell } = await load(host);
  const title = "नौकरी अलर्ट (Job Alert) — Sarkari Jankari";
  const desc = "Sarkari bharti alert ek jagah: antim tithi nazdeek wali bharti, abhi khule form aur aane wali naukri — har post me yogyata, shulk, dastavej aur official link.";
  const canonical = SITE + "/job-alert";
  const kinds = Object.keys(JOB_ALERTS);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: title, description: desc, url: canonical, inLanguage: "hi",
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: SITE + "/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "नौकरी अलर्ट", item: canonical } ] },
      { "@type": "ItemList", itemListElement: kinds.map((k, i) => ({
        "@type": "ListItem", position: i + 1, name: JOB_ALERTS[k].hi, url: SITE + "/job-alert/" + k })) },
    ],
  };
  const mainHtml =
    '<nav aria-label="breadcrumb"><p><a href="/">Home</a> › नौकरी अलर्ट</p></nav>' +
    "<h1>🔔 नौकरी अलर्ट (Job Alert)</h1>" +
    "<p>Sarkari bharti ki jaankari teen hisso me baanti gayi hai, taaki aapko wahi mile jo abhi kaam ka hai. Har post me yogyata, shulk, dastavej, aavedan ke steps aur official portal ka link diya hai. Form hamesha official portal se hi bharein aur antim tithi/shulk ki pushti notification se karein.</p><ul>" +
    kinds.map((k) =>
      '<li><a href="/job-alert/' + esc(k) + '">' + esc(JOB_ALERTS[k].hi) + "</a> — " +
      jobAlertPosts(posts, k).length + " post. " + esc(JOB_ALERTS[k].desc) + "</li>"
    ).join("") +
    '</ul><p><a href="/category/naukri">सभी नौकरी / भर्ती पोस्ट</a> · <a href="/state">राज्यवार जानकारी</a> · <a href="/category/yojana">सरकारी योजना</a> · <a href="/tools">मुफ़्त टूल्स</a></p>';
  return page(shell, { title, desc, canonical, type: "website", jsonLd, mainHtml });
}
async function renderJobAlert(kind, host) {
  const cfg = JOB_ALERTS[kind];
  if (!cfg) return null;
  const { posts, shell } = await load(host);
  const list = jobAlertPosts(posts, kind);
  const title = cfg.hi + " — Sarkari Jankari";
  const canonical = SITE + "/job-alert/" + kind;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: title, description: cfg.desc, url: canonical, inLanguage: "hi",
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: SITE + "/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "नौकरी अलर्ट", item: SITE + "/job-alert" },
        { "@type": "ListItem", position: 3, name: cfg.hi, item: canonical } ] },
      { "@type": "FAQPage", mainEntity: cfg.faq.map((f) => ({
        "@type": "Question", name: f[0],
        acceptedAnswer: { "@type": "Answer", text: f[1] } })) },
    ],
  };
  const mainHtml =
    '<nav aria-label="breadcrumb"><p><a href="/">Home</a> › <a href="/job-alert">नौकरी अलर्ट</a> › ' + esc(cfg.hi) + "</p></nav>" +
    "<h1>🔔 " + esc(cfg.hi) + "</h1>" +
    "<p>" + esc(cfg.intro) + "</p>" +
    "<p>Kul " + list.length + " post</p><ul>" +
    list.map((p) => '<li><a href="/post/' + esc(p.id) + '">' + esc(p.title.hi) + "</a> — " + esc(p.excerpt.hi) + "</li>").join("") +
    "</ul><h2>Dhyaan dene wali baatein</h2><ol>" +
    cfg.steps.map((s) => "<li>" + esc(s) + "</li>").join("") +
    "</ol><h2>Dusre Job Alert</h2><p>" +
    Object.keys(JOB_ALERTS).filter((k) => k !== kind)
      .map((k) => '<a href="/job-alert/' + esc(k) + '">' + esc(JOB_ALERTS[k].hi) + "</a>").join(" · ") +
    ' · <a href="/category/naukri">सभी नौकरी पोस्ट</a></p>' +
    "<section><h2>Aksar poochhe jaane wale sawaal</h2>" +
    cfg.faq.map((f) => "<details><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>").join("") +
    "</section>";
  return page(shell, { title, desc: cfg.desc, canonical, type: "website", jsonLd, mainHtml });
}

// AdSense taiyaari pages (Run 21) — app.js STATIC_PAGES ka prerender roop.
// Crawler ko Hindi + English dono samagri milti hai, JS par SPA bhasha chunata hai.
const STATIC_PAGES = {
  "about": {
    hiTitle: "हमारे बारे में — Sarkari Jankari",
    enTitle: "About Us — Sarkari Jankari",
    hiDesc: "Sarkari Jankari ek swatantra jaankari website hai — sarkari yojana, naukri, dastavej aur finance ki aasan Hindi jaankari, har post me official portal link ke saath.",
    enDesc: "Sarkari Jankari is an independent information website covering government schemes, jobs, documents and finance in simple Hindi and English, with official portal links in every post.",
    hiBody: `<p><b>Sarkari Jankari</b> ek swatantra (independent) jaankari website hai. Iska maksad hai ki aam aadmi ko sarkari yojana, naukri-bharti, dastavej (Aadhaar, PAN, ration card, voter ID), shiksha-chhatravritti, mahila aur kisan yojanaon ki jaankari aasan Hindi aur English me ek jagah mil jaye.</p>
<p>Ye website <b>sarkari website nahi hai</b> aur kisi sarkari vibhag se judi hui nahi hai. Har post me us vishay ke <b>aadhikarik (official) portal ka link</b> diya jata hai, taaki aavedan, shulk aur antim tithi ki pushti aap hamesha official website par kar saken.</p>
<h3>Hum jaankari kaise taiyaar karte hain</h3>
<ul>
<li>Post apne shabdon me likhi jati hai — kisi dusri website se copy nahi ki jati.</li>
<li>Rakam, tithi aur shulk jaise tathya official srot se milane ki koshish ki jati hai; jahan pushti na ho, wahan saaf likha jata hai ki official portal par check karein.</li>
<li>Band ho chuki yojana ya bharti ki sthiti chhupai nahi jati, saaf batayi jati hai.</li>
<li>Galti mile to <a href="/contact">sampark page</a> se batayein — sudhaar kiya jayega.</li>
</ul>
<h3>Website par kya-kya hai</h3>
<ul>
<li><a href="/category/yojana">Sarkari Yojana</a>, <a href="/category/naukri">Naukri / Bharti</a>, <a href="/category/documents">Dastavej</a>, <a href="/category/finance">Loan / Finance</a>, <a href="/category/shiksha">Shiksha / Chhatravritti</a>, <a href="/category/mahila">Mahila Yojana</a> aur <a href="/category/kisan">Kisan Yojana</a> — saat shreniyan.</li>
<li><a href="/tools">41 muft online tool</a> — EMI, SIP, GST, PDF, photo aur calculator, bina signup ke.</li>
<li>Hindi aur English — dono bhashaon me jaankari.</li>
</ul>
<p>Website ke sanchaalak: <b>Ankit Yadav</b>. Sampark ke liye <a href="/contact">Contact page</a> dekhein. Adhik jaankari ke liye <a href="/privacy-policy">Privacy Policy</a> aur <a href="/disclaimer">Disclaimer</a> bhi padhein.</p>`,
    enBody: `<p><b>Sarkari Jankari</b> is an independent information website. Its purpose is to give ordinary readers simple Hindi and English guidance on government schemes, job recruitments, documents (Aadhaar, PAN, ration card, voter ID), education and scholarships, and women and farmer schemes — all in one place.</p>
<p>This is <b>not a government website</b> and is not affiliated with any government department. Every post links to the <b>official portal</b> for that topic, so you can always confirm applications, fees and last dates on the official website.</p>
<h3>How we prepare information</h3>
<ul>
<li>Posts are written in our own words — nothing is copied from other websites.</li>
<li>Figures, dates and fees are checked against official sources where possible; where a fact cannot be confirmed, the post clearly says to check the official portal.</li>
<li>Closed schemes and recruitments are labelled as closed, not hidden.</li>
<li>Found a mistake? Tell us via the <a href="/contact">contact page</a> and we will correct it.</li>
</ul>
<p>Site operator: <b>Ankit Yadav</b>. See our <a href="/privacy-policy">Privacy Policy</a> and <a href="/disclaimer">Disclaimer</a>.</p>`
  },
  "contact": {
    hiTitle: "Sampark Karein — Sarkari Jankari",
    enTitle: "Contact Us — Sarkari Jankari",
    hiDesc: "Sarkari Jankari se sampark karein — galti sudhaar, sujhaav ya jaankari ke baare me sawaal ke liye email karein.",
    enDesc: "Contact Sarkari Jankari — email us about corrections, suggestions or questions about the information on this site.",
    hiBody: `<p>Kisi post me galti dikhe, jaankari purani lage, ya koi sujhaav ho to hamein email karein. Hum sudhaar ko prathmikta dete hain.</p>
<p><b>Email:</b> <a href="mailto:akyyadavji420@gmail.com">akyyadavji420@gmail.com</a></p>
<h3>Email karte samay</h3>
<ul>
<li>Post ka link ya shirshak zaroor likhein, taaki hum sahi post tak jaldi pahunchein.</li>
<li>Galti ho to sahi jaankari ka official srot (link) bhi bhej dein.</li>
<li><b>Apna Aadhaar number, OTP, PIN, password ya bank jaankari email me kabhi na bhejein</b> — hamein iski zaroorat nahi hai aur hum kabhi maangte bhi nahi.</li>
</ul>
<p><b>Dhyaan dein:</b> Hum sarkari vibhag nahi hain. Kisi yojana ya bharti ke aavedan, status ya shikayat ke liye us post me diye gaye official portal par hi sampark karein — hum aavedan bharne ya status badalne ka kaam nahi karte.</p>
<p>Website ke baare me adhik jaankari: <a href="/about">Hamare Baare Me</a> · <a href="/privacy-policy">Privacy Policy</a> · <a href="/disclaimer">Disclaimer</a></p>`,
    enBody: `<p>If you spot a mistake in a post, find outdated information, or have a suggestion, email us. Corrections are our priority.</p>
<p><b>Email:</b> <a href="mailto:akyyadavji420@gmail.com">akyyadavji420@gmail.com</a></p>
<ul>
<li>Include the post link or title so we can find it quickly.</li>
<li>For a correction, please also send the official source link.</li>
<li><b>Never email your Aadhaar number, OTP, PIN, password or bank details</b> — we do not need them and will never ask for them.</li>
</ul>
<p><b>Please note:</b> We are not a government department. For applications, status or complaints about any scheme or recruitment, contact the official portal linked in that post — we cannot submit applications or change their status.</p>`
  },
  "privacy-policy": {
    hiTitle: "Privacy Policy — Sarkari Jankari",
    enTitle: "Privacy Policy — Sarkari Jankari",
    hiDesc: "Sarkari Jankari ki privacy policy — hum kya jaankari lete hain, cookies aur vigyapan ke baare me, aur aapke adhikar.",
    enDesc: "Privacy policy of Sarkari Jankari — what information we collect, cookies and advertising, and your rights.",
    hiBody: `<p><i>Antim update: 27 December 2026</i></p>
<p>Sarkari Jankari (sarkarijaankari.vercel.app) pathakon ki gopniyata ka samman karti hai. Ye policy batati hai ki website istemal karne par kaun si jaankari ikatthi hoti hai aur uska upyog kaise hota hai.</p>
<h3>Hum kya jaankari lete hain</h3>
<ul>
<li><b>Pathak account nahi hai:</b> Jaankari padhne ke liye signup ya login nahi chahiye. Hum pathakon se naam, mobile number, Aadhaar, PAN ya bank jaankari nahi maangte.</li>
<li><b>Page views:</b> Kaun sa page kitni baar khula, ye ginti (path aur post ka naam) hamare database (Supabase) me darj hoti hai, taaki hum samajh saken ki kaun si jaankari zyada upyogi hai. Isme aapki pehchan nahi hoti.</li>
<li><b>Browser me save setting:</b> Bhasha (Hindi/English), dark mode, akshar ka aakar aur save ki hui post aapke apne browser ke local storage me rehti hain. Ye jaankari hamare paas nahi aati; browser ki setting se aap ise kabhi bhi mita sakte hain.</li>
<li><b>Tool:</b> Website ke muft tool (PDF, photo, calculator) aapke browser me hi chalte hain — aapki file hamare server par upload nahi hoti.</li>
<li><b>Email sampark:</b> Agar aap hamein email karte hain to aapka email pata aur sandesh sirf jawab dene aur sudhaar karne ke liye istemal hota hai.</li>
</ul>
<h3>Cookies aur vigyapan (advertising)</h3>
<p>Website par bhavishya me Google AdSense jaise vigyapan dikhai de sakte hain. Us sthiti me:</p>
<ul>
<li>Google sahit teesre-paksh ke vigyapankarta (third-party vendors) cookies ka upyog karke aapki is aur dusri websiteon par ki gayi yatra ke aadhar par vigyapan dikha sakte hain.</li>
<li>Google ki DART cookie Google ko aapki yatra ke aadhar par vigyapan dikhane me saksham banati hai. Aap <a href="https://adssettings.google.com" rel="noopener" target="_blank">Google Ads Settings</a> par jaakar personalized vigyapan band kar sakte hain.</li>
<li>Teesre-paksh ke vigyapankartaon ki cookies ko aap <a href="https://www.aboutads.info/choices/" rel="noopener" target="_blank">aboutads.info</a> par jaakar bhi band kar sakte hain.</li>
<li>Aap apne browser ki setting se cookies band bhi kar sakte hain; isse website ki jaankari padhne me koi rukawat nahi aayegi.</li>
</ul>
<h3>Bahari link</h3>
<p>Post me diye gaye official portal aur dusri websiteon ke link unki apni privacy policy ke adheen hain. Kisi bhi bahari website par jaankari dene se pehle uska pata (URL) dhyaan se jaanchein.</p>
<h3>Bachchon ki gopniyata</h3>
<p>Ye website aam pathakon ke liye hai. Hum jaan-bujhkar 13 varsh se kam umr ke bachchon se koi vyaktigat jaankari ikatthi nahi karte.</p>
<h3>Policy me badlaav</h3>
<p>Is policy me badlaav ho to naya sanskaran isi page par antim update ki tithi ke saath prakashit hoga.</p>
<h3>Sampark</h3>
<p>Privacy se juda sawaal ho to <a href="/contact">sampark page</a> se email karein: <a href="mailto:akyyadavji420@gmail.com">akyyadavji420@gmail.com</a></p>`,
    enBody: `<p><i>Last updated: 27 December 2026</i></p>
<p>Sarkari Jankari (sarkarijaankari.vercel.app) respects readers' privacy. This policy explains what information is collected when you use this website and how it is used.</p>
<h3>What we collect</h3>
<ul>
<li><b>No reader accounts:</b> Reading information needs no signup or login. We do not ask readers for name, mobile number, Aadhaar, PAN or bank details.</li>
<li><b>Page views:</b> We record how often each page is opened (path and post name) in our database (Supabase) to understand which information is most useful. This does not identify you.</li>
<li><b>Settings in your browser:</b> Language (Hindi/English), dark mode, font size and saved posts stay in your own browser's local storage. This never reaches us, and you can clear it anytime in your browser settings.</li>
<li><b>Tools:</b> Our free tools (PDF, photo, calculators) run in your browser — your files are not uploaded to our server.</li>
<li><b>Email contact:</b> If you email us, your address and message are used only to reply and make corrections.</li>
</ul>
<h3>Cookies and advertising</h3>
<p>This website may show advertising such as Google AdSense in the future. In that case:</p>
<ul>
<li>Third-party vendors, including Google, may use cookies to serve ads based on your visits to this and other websites.</li>
<li>Google's DART cookie enables it to serve ads based on your visits. You can opt out of personalised advertising at <a href="https://adssettings.google.com" rel="noopener" target="_blank">Google Ads Settings</a>.</li>
<li>You can also opt out of third-party vendor cookies at <a href="https://www.aboutads.info/choices/" rel="noopener" target="_blank">aboutads.info</a>.</li>
<li>You can disable cookies in your browser settings; reading information on this site will still work.</li>
</ul>
<h3>External links</h3>
<p>Official portals and other websites linked from posts have their own privacy policies. Always check the address (URL) before entering information on any external site.</p>
<h3>Children's privacy</h3>
<p>This website is for general readers. We do not knowingly collect personal information from children under 13.</p>
<h3>Changes to this policy</h3>
<p>Any change will be published on this page with a new last-updated date.</p>
<h3>Contact</h3>
<p>Privacy questions: email us via the <a href="/contact">contact page</a> — <a href="mailto:akyyadavji420@gmail.com">akyyadavji420@gmail.com</a></p>`
  },
  "disclaimer": {
    hiTitle: "Disclaimer — Sarkari Jankari",
    enTitle: "Disclaimer — Sarkari Jankari",
    hiDesc: "Sarkari Jankari ka disclaimer — ye sarkari website nahi hai; jaankari samanya margdarshan hai, antim pushti official portal par karein.",
    enDesc: "Disclaimer of Sarkari Jankari — this is not a government website; information is general guidance, always verify on the official portal.",
    hiBody: `<p><b>Sarkari Jankari sarkari website nahi hai</b> aur kisi sarkari vibhag, mantralaya ya board se iska koi sambandh nahi hai.</p>
<ul>
<li>Website par di gayi jaankari samanya margdarshan ke liye hai. Yojana aur bharti ke niyam, patrata, shulk aur antim tithi samay-samay par badal sakte hain.</li>
<li>Aavedan karne se pehle har jaankari ki pushti post me diye gaye <b>official portal</b> par zaroor karein. Antim nirnay official notification ke aadhar par hi lein.</li>
<li>Hum jaankari sahi rakhne ki poori koshish karte hain, phir bhi kisi purani ya galat jaankari se hue nuksan ki zimmedari website ki nahi hogi. Galti dikhe to <a href="/contact">hamein batayein</a>, sudhaar kiya jayega.</li>
<li>Loan aur finance wali jaankari salah nahi hai. Koi bhi loan lene se pehle byaaj dar, kul chukauti aur shartein khud samjhein aur keval RBI-panjikrit bank ya NBFC se hi len-den karein.</li>
<li>Kisi ko bhi OTP, PIN, password ya bank jaankari na dein — chahe woh khud ko adhikari hi kyun na bataye. Sarkari kaam ke naam par paise maangne walon se savdhaan rahein.</li>
<li>Bahari websiteon ke link keval suvidha ke liye diye gaye hain; unki samagri ke liye hum zimmedar nahi hain.</li>
</ul>
<p>Adhik jaankari: <a href="/about">Hamare Baare Me</a> · <a href="/privacy-policy">Privacy Policy</a> · <a href="/contact">Sampark</a></p>`,
    enBody: `<p><b>Sarkari Jankari is not a government website</b> and has no connection with any government department, ministry or board.</p>
<ul>
<li>Information on this website is general guidance. Scheme and recruitment rules, eligibility, fees and last dates can change over time.</li>
<li>Before applying, always confirm every detail on the <b>official portal</b> linked in the post. Take final decisions only on the basis of the official notification.</li>
<li>We work hard to keep information correct, but the website is not liable for loss caused by outdated or incorrect information. If you find an error, <a href="/contact">tell us</a> and we will correct it.</li>
<li>Loan and finance information is not advice. Before taking any loan, understand the interest rate, total repayment and terms yourself, and deal only with RBI-registered banks or NBFCs.</li>
<li>Never share OTP, PIN, password or bank details with anyone — even if they claim to be an official. Beware of people asking for money in the name of government work.</li>
<li>External links are provided for convenience only; we are not responsible for their content.</li>
</ul>
<p>More: <a href="/about">About Us</a> · <a href="/privacy-policy">Privacy Policy</a> · <a href="/contact">Contact</a></p>`
  }
};

async function renderStaticPage(id, host) {
  const pg = STATIC_PAGES[id];
  if (!pg) return null;
  const { shell } = await load(host);
  const canonical = SITE + "/" + id;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": id === "about" ? "AboutPage" : id === "contact" ? "ContactPage" : "WebPage",
        name: pg.hiTitle, description: pg.hiDesc, url: canonical, inLanguage: ["hi", "en"],
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: SITE + "/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: pg.hiTitle.replace(/ — Sarkari Jankari$/, ""), item: canonical } ] },
    ],
  };
  const mainHtml =
    `<nav aria-label="breadcrumb"><p><a href="/">Home</a> › ${esc(pg.hiTitle.replace(/ — Sarkari Jankari$/, ""))}</p></nav>` +
    `<article><h1>${esc(pg.hiTitle.replace(/ — Sarkari Jankari$/, ""))}</h1>` +
    normalizeHeadings(pg.hiBody) +
    `<hr><h2>${esc(pg.enTitle.replace(/ — Sarkari Jankari$/, ""))} (English)</h2>` +
    pg.enBody +
    `</article><p><a href="/about">About</a> · <a href="/contact">Contact</a> · <a href="/privacy-policy">Privacy Policy</a> · <a href="/disclaimer">Disclaimer</a> · <a href="/tools">Free Tools</a></p>`;
  return page(shell, { title: pg.hiTitle, desc: pg.hiDesc, canonical, type: "website", jsonLd, mainHtml });
}


// Run 76 (30 Dec 2026): Search + Saved prerender. /search landing
// indexable hai (lokpriya vishay/category/FAQ ke saath); /search?q=
// parinaam noindex,follow hai kyunki andar ki khoj ke parinaam
// index karna duplicate/patle page banata hai. /saved sirf is
// device ki list hai, isliye noindex aur sitemap me nahi.
const SEARCH_POPULAR = [
  ["pm-kisan-samman-nidhi", "PM Kisan Samman Nidhi — status aur eKYC"],
  ["ayushman-bharat-card", "Ayushman Card — patra kaise check karein"],
  ["aadhaar-update", "Aadhaar Update — naam, pata, mobile"],
  ["pan-card-banayein", "PAN Card — Instant e-PAN aur aavedan"],
  ["ration-card-up", "Ration Card UP — naya card aur naam jodna"],
  ["up-police-si-bharti", "UP Police SI Bharti — form aur yogyata"],
  ["up-scholarship", "UP Scholarship — aavedan aur dastavej"],
  ["pm-awas-yojana", "PM Awas Yojana — ghar banane me madad"],
];
const SEARCH_FAQ = [
  ["Khoj me kya likhein?", "Yojana, bharti ya dastavej ka naam likhein — jaise PM Kisan, Ayushman, Aadhaar update, ration card. Hindi ya English, dono me khoj sakte hain."],
  ["Khoj me sahi jaankari na mile to kya karein?", "Shabd chhota karke dobara khojein, ya upar category (Yojana, Naukri, Dastavej, Finance, Shiksha, Mahila, Kisan) se apna vishay chunein. Rajyavar jaankari ke liye /state page bhi hai."],
  ["Kya aavedan is website se hota hai?", "Nahi. Ye website sirf jaankari deti hai. Har post me sambandhit vibhag ke official portal ka link diya hai — aavedan, shulk aur antim tithi ki pushti wahi se karein."],
];
function searchLinksHtml() {
  return "<h2>Lokpriya vishay</h2><ul>" +
    SEARCH_POPULAR.map((x) => '<li><a href="/post/' + x[0] + '">' + esc(x[1]) + "</a></li>").join("") +
    "</ul><p>Category se dekhein: " +
    '<a href="/category/yojana">सरकारी योजना</a> · <a href="/category/naukri">नौकरी / भर्ती</a> · ' +
    '<a href="/category/documents">दस्तावेज़</a> · <a href="/category/finance">लोन / वित्त</a> · ' +
    '<a href="/category/shiksha">शिक्षा / छात्रवृत्ति</a> · <a href="/category/mahila">महिला योजना</a> · ' +
    '<a href="/category/kisan">किसान योजना</a> · <a href="/state">राज्यवार जानकारी</a> · ' +
    '<a href="/job-alert">नौकरी अलर्ट</a> · <a href="/tools">मुफ़्त टूल्स</a></p>';
}
async function renderSearchPage(q, host) {
  const { shell } = await load(host);
  const query = String(q || "").trim().slice(0, 80);
  const canonical = SITE + "/search";
  if (!query) {
    const title = "खोजें (Search) — Sarkari Jankari";
    const desc = "Sarkari yojana, naukri bharti, Aadhaar, PAN, ration card aur scholarship ki jaankari khojein — Hindi ya English me, har post me official portal link ke saath.";
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "WebPage", name: title, description: desc, url: canonical, inLanguage: ["hi", "en"],
          isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: SITE + "/" } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "खोजें", item: canonical } ] },
        { "@type": "FAQPage", mainEntity: SEARCH_FAQ.map((f) => ({
          "@type": "Question", name: f[0],
          acceptedAnswer: { "@type": "Answer", text: f[1] } })) },
      ],
    };
    const mainHtml =
      '<nav aria-label="breadcrumb"><p><a href="/">Home</a> › खोजें</p></nav>' +
      "<article><h1>जानकारी खोजें</h1>" +
      "<p>Sarkari yojana, naukri bharti, dastavej (Aadhaar, PAN, ration card), scholarship aur loan jaankari — vishay ka naam Hindi ya English me likhkar khojein. Har post me aavedan ke steps, dastavej aur official portal ka link milta hai.</p>" +
      '<form action="/search" method="get" role="search"><label>खोजें <input type="search" name="q" placeholder="PM Kisan, Aadhaar, नौकरी…"></label> <button type="submit">खोजें</button></form>' +
      searchLinksHtml() +
      "<h2>अक्सर पूछे जाने वाले सवाल</h2>" +
      SEARCH_FAQ.map((f) => "<h3>" + esc(f[0]) + "</h3><p>" + esc(f[1]) + "</p>").join("") +
      "<hr><h2>Search (English)</h2><p>Search government schemes, job recruitments, documents (Aadhaar, PAN, ration card), scholarships and finance guidance in Hindi or English. Every post links to the official portal — always confirm fees and last dates there.</p></article>";
    return page(shell, { title, desc, canonical, type: "website", jsonLd, mainHtml });
  }
  const title = "\"" + query + "\" khoj — Sarkari Jankari";
  const desc = "Sarkari Jankari par khoj ke parinaam — yojana, naukri, dastavej aur scholarship ki jaankari official portal link ke saath.";
  const mainHtml =
    '<nav aria-label="breadcrumb"><p><a href="/">Home</a> › <a href="/search">खोजें</a></p></nav>' +
    "<article><h1>\"" + esc(query) + "\" — khoj parinaam</h1>" +
    "<p>Is vishay se judi jaankari neeche dikhegi. Sahi post na mile to shabd chhota karke dobara khojein ya lokpriya vishayon se chunein.</p>" +
    '<form action="/search" method="get" role="search"><label>खोजें <input type="search" name="q" value="' + esc(query) + '"></label> <button type="submit">खोजें</button></form>' +
    searchLinksHtml() +
    "</article>";
  return page(shell, { title, desc, canonical, type: "website", jsonLd: null, mainHtml, robots: "noindex, follow" });
}
async function renderSavedPage(host) {
  const { shell } = await load(host);
  const title = "सेव की हुई जानकारी (Saved) — Sarkari Jankari";
  const desc = "Aapki save ki hui sarkari jaankari — ye list sirf is device ke browser me rehti hai.";
  const canonical = SITE + "/saved";
  const mainHtml =
    '<nav aria-label="breadcrumb"><p><a href="/">Home</a> › सेव की हुई</p></nav>' +
    "<article><h1>सेव की हुई जानकारी</h1>" +
    "<p>Kisi post par ☆ सेव करें dabane se woh jaankari yahan dikhti hai. Ye list sirf is device ke browser me save hoti hai — hamare server par nahi jati, aur dusre phone/computer par nahi dikhegi.</p>" +
    '<p><a href="/search">जानकारी खोजें</a> · <a href="/category/yojana">सरकारी योजना</a> · <a href="/category/naukri">नौकरी / भर्ती</a> · <a href="/category/documents">दस्तावेज़</a> · <a href="/tools">मुफ़्त टूल्स</a></p></article>';
  return page(shell, { title, desc, canonical, type: "website", jsonLd: null, mainHtml, robots: "noindex, follow" });
}
// Run 72 (30 Dec 2026): soft-404 sudhaar. Pehle na-maujood post/category
// par bhi 200 + homepage canonical + index,follow milta tha — Google ke
// liye har galat URL homepage ki copy jaisa tha. Ab sahi 404 status,
// noindex,follow, bina canonical ke madadgaar page milta hai. Shell ke
// scripts bane rehte hain, isliye browser me app.js chalta rehta hai
// (Supabase-only admin post user ko dikhti rahegi, crawler ko 404 milega
// — aisi post sitemap me hoti bhi nahi).
function notFoundHtml(shell) {
  let html = shell;
  html = html.replace(/<title>[\s\S]*?<\/title>/, "<title>Page nahi mila — Sarkari Jankari</title>");
  html = html.replace(
    /<meta name="description" content="[^"]*">/,
    '<meta name="description" content="Ye page nahi mila. Sarkari yojana, naukri, dastavej aur loan jaankari ke liye homepage ya category dekhein.">'
  );
  html = html.replace(
    /<meta name="robots" content="[^"]*">/,
    '<meta name="robots" content="noindex, follow">'
  );
  html = html.replace(/\s*<link rel="canonical" href="[^"]*">/, "");
  html = html.replace(/\s*<meta property="og:url" content="[^"]*">/, "");
  html = html.replace(
    /<main id="app" class="container" tabindex="-1">[\s\S]*?<\/main>/,
    '<main id="app" class="container" tabindex="-1">' +
      "<article><h1>Page nahi mila</h1>" +
      "<p>Aap jis page ko khoj rahe hain woh nahi mila — link purana ya galat ho sakta hai.</p>" +
      '<p><a href="/">Homepage</a> · <a href="/category/yojana">सरकारी योजना</a> · ' +
      '<a href="/category/naukri">नौकरी / भर्ती</a> · <a href="/category/documents">दस्तावेज़</a> · ' +
      '<a href="/category/finance">लोन / वित्त</a> · <a href="/category/shiksha">शिक्षा / छात्रवृत्ति</a> · ' +
      '<a href="/category/mahila">महिला योजना</a> · <a href="/category/kisan">किसान योजना</a> · ' +
      '<a href="/tools">मुफ़्त टूल्स</a></p></article></main>'
  );
  return html;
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
    else if (type === "state-index") html = await renderStateIndex(host);
    else if (type === "state") html = await renderState(url.searchParams.get("id") || "", host);
    else if (type === "job-alert-index") html = await renderJobAlertIndex(host);
    else if (type === "job-alert") html = await renderJobAlert(url.searchParams.get("id") || "", host);
    else if (type === "page") html = await renderStaticPage(url.searchParams.get("id") || "", host);
    else if (type === "search") html = await renderSearchPage(url.searchParams.get("q") || "", host);
    else if (type === "saved") html = await renderSavedPage(host);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    if (!html && (type === "post" || type === "category" || type === "page" || type === "state" || type === "job-alert")) {
      res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=3600");
      res.status(404).send(notFoundHtml((await load(host)).shell));
      return;
    }
    if (!html) html = (await load(host)).shell; // SPA shell — app.js route sambhalega.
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
