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
  const title = `${cat.hi} — Sarkari Jaankari`;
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
        isPartOf: { "@type": "WebSite", name: "Sarkari Jaankari", url: SITE + "/" },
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
