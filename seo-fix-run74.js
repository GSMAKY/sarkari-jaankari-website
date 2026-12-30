// SEO Run 74 (30 Dec 2026): rajya (state) page hash URL (#/state/up) par the —
// Google unhe alag page nahi samajhta tha, sitemap me bhi nahi the. Saath me
// state code gadbad: kuch post 'uttar-pradesh'/'madhya-pradesh'/'BR'/'RJ'
// jaise code par the, isliye rajya page par dikhte hi nahi the.
// Sudhaar: /state + /state/<code> saaf URL + prerender + sitemap (17 URL),
// alias normalize (app.js + api/render.js), rajya ke apne post pehle.
// Ek-baari script: dobara chalane par ruk jata hai.
const fs = require("fs");
const path = require("path");
const root = __dirname;
function edit(file, pairs) {
  let s = fs.readFileSync(path.join(root, file), "utf8");
  for (const [from, to] of pairs) {
    const n = s.split(from).length - 1;
    if (n !== 1) throw new Error(file + ": expected 1 match, got " + n + " for: " + from.slice(0, 90));
    s = s.replace(from, to);
  }
  fs.writeFileSync(path.join(root, file), s);
  console.log("edited", file);
}
if (fs.readFileSync(path.join(root, "app.js"), "utf8").includes("STATE_ALIASES")) {
  console.log("Run 74 pehle se laga hai — ruk gaya."); process.exit(0);
}

/* ---------- app.js ---------- */
edit("app.js", [
  // 1) alias map STATES ke baad
  [`const stateName = code => { const st = STATES.find(x => x[0] === code); return st ? st[lang === "hi" ? 1 : 2] : code; };`,
   `const stateName = code => { const st = STATES.find(x => x[0] === code); return st ? st[lang === "hi" ? 1 : 2] : code; };
/* Run 74: kuch post alag state code par hain (uttar-pradesh, BR, RJ...) —
   normalize karke rajya page par sahi jagah dikhao. */
const STATE_ALIASES = { "uttar-pradesh": "up", "madhya-pradesh": "mp", "br": "bihar", "rj": "rajasthan", "hr": "haryana", "dl": "delhi", "jh": "jharkhand", "cg": "chhattisgarh", "uk": "uttarakhand" };
const normState = code => { const c = String(code || "").toLowerCase(); return STATE_ALIASES[c] || c; };
const postState = p => normState(p && p.state);`],
  // 2) home big button + dropdown saaf URL
  [`<a href="#/state">\${esc(t().bigRajya)}</a>`, `<a href="/state">\${esc(t().bigRajya)}</a>`],
  [`if (e.target.value) location.hash = "#/state/" + e.target.value;`,
   `if (e.target.value) { history.pushState(null, "", "/state/" + e.target.value); route(); }`],
]);

// 3) renderState poora badlo (alias + apne post pehle + meta/schema + saaf link)
{
  const file = path.join(root, "app.js");
  let s = fs.readFileSync(file, "utf8");
  const start = s.indexOf("function renderState(code) {");
  const end = s.indexOf("\n/* posts1.js", start);
  if (start < 0 || end < 0) throw new Error("renderState nahi mila");
  const fn = `function renderState(code) {
  ensureExtraPosts();
  if (code) code = normState(code);
  if (code && !STATES.some(st => st[0] === code)) code = null;
  const setStateMeta = (title, desc, url, ld) => {
    document.title = title;
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", desc);
    const canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute("href", url);
    const setM = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute("content", val); };
    setM('meta[property="og:title"]', title);
    setM('meta[property="og:description"]', desc);
    setM('meta[property="og:url"]', url);
    setM('meta[name="twitter:title"]', title);
    setM('meta[name="twitter:description"]', desc);
    if (ld) setPageLd(ld);
  };
  if (!code) {
    const counts = {};
    allPosts().forEach(p => { const c = postState(p); if (c && c !== "all") counts[c] = (counts[c] || 0) + 1; });
    $("#app").innerHTML = \`
      \${breadcrumbHtml([{ label: t().home, href: "/" }, { label: t().stateTitle }])}
      <h1 class="band-title">📍 \${esc(t().stateTitle)}</h1>
      <p class="muted state-sub">\${esc(t().stateSub)}</p>
      <div class="state-grid">
        \${STATES.filter(st => st[0] !== "all").map(st => \`<a href="/state/\${esc(st[0])}">📍 \${esc(st[lang === "hi" ? 1 : 2])}\${counts[st[0]] ? " (" + counts[st[0]] + ")" : ""}</a>\`).join("")}
      </div>\`;
    setStateMeta(
      (lang === "hi" ? "राज्यवार सरकारी योजना, नौकरी और छात्रवृत्ति" : "State-wise Govt Schemes, Jobs and Scholarships") + " — Sarkari Jankari",
      lang === "hi" ? "अपने राज्य की सरकारी योजना, नौकरी भर्ती, छात्रवृत्ति और दस्तावेज़ जानकारी एक जगह — हर पोस्ट में आधिकारिक पोर्टल link के साथ।" : "Government schemes, job recruitments, scholarships and document information for your state in one place, with official portal links in every post.",
      "https://sarkarijaankari.vercel.app/state",
      { "@context": "https://schema.org", "@graph": [
        { "@type": "CollectionPage", name: t().stateTitle, url: "https://sarkarijaankari.vercel.app/state", inLanguage: lang === "hi" ? "hi" : "en", isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", url: "https://sarkarijaankari.vercel.app/" } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkarijaankari.vercel.app/" },
          { "@type": "ListItem", position: 2, name: t().stateTitle, item: "https://sarkarijaankari.vercel.app/state" } ] } ] });
    return;
  }
  const own = allPosts().filter(p => postState(p) === code);
  const allIndia = allPosts().filter(p => !p.state || postState(p) === "all");
  const posts = own.concat(allIndia);
  const name = stateName(code);
  const faq = lang === "hi" ? [
    [name + " ki sarkari yojana aur bharti ki jaankari kahan milegi?", "Is page par " + name + " ki " + own.length + " rajya-vishesh post pehle dikhti hain, uske baad poore Bharat wali jaankari. Har post me aadhikarik (official) portal ka link diya hai — aavedan wahi se karein."],
    ["Kya har yojana ke liye sab patra hote hain?", "Nahi, har yojana aur bharti ki patrata alag hoti hai — aay, aayu, shiksha jaisi shartein hoti hain. Post me patrata dhyaan se padhein aur official portal par pushti karein."],
    ["Form ki antim tithi aur shulk kaise pakka karein?", "Antim tithi aur shulk badal sakte hain, isliye form bharne se pehle post me diye official link par taaza jaankari zaroor dekhein."]
  ] : [
    ["Where can I find " + name + " government scheme and job information?", "This page first shows " + own.length + " " + name + "-specific posts, followed by all-India information. Every post links to the official portal — apply only from there."],
    ["Is everyone eligible for every scheme?", "No, eligibility differs for each scheme and recruitment — conditions like income, age and education apply. Read the eligibility in the post and confirm on the official portal."],
    ["How do I confirm the last date and fee?", "Last dates and fees can change, so always check the latest details on the official link given in the post before applying."]
  ];
  $("#app").innerHTML = \`
    \${breadcrumbHtml([{ label: t().home, href: "/" }, { label: t().stateTitle, href: "/state" }, { label: name }])}
    <h1 class="band-title">📍 \${esc(name)} — \${esc(t().stateTitle)}</h1>
    <p class="cat-intro">\${lang === "hi"
      ? esc(name) + " ki sarkari yojana, naukri bharti, chhatravritti aur dastavej jaankari — kul " + own.length + " rajya-vishesh post, har post me official portal link ke saath. Uske baad poore Bharat wali jaankari bhi di hai."
      : esc(name) + " government schemes, job recruitments, scholarships and document information — " + own.length + " state-specific posts, each with the official portal link, followed by all-India information."}</p>
    <p class="muted state-sub">\${own.length ? "" : esc(t().allIndia) + " · "}\${posts.length} \${esc(t().postsWord)}</p>
    \${grid(posts)}
    <h2 class="section-title">\${lang === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Frequently asked questions"}</h2>
    <div class="faq-list">\${faq.map(f => \`<details class="faq-item"><summary>\${esc(f[0])}</summary><p>\${esc(f[1])}</p></details>\`).join("")}</div>
    <h2 class="section-title">\${lang === "hi" ? "दूसरे राज्य भी देखें" : "Browse other states"}</h2>
    <div class="state-grid">\${STATES.filter(st => st[0] !== "all" && st[0] !== code).map(st => \`<a href="/state/\${esc(st[0])}">📍 \${esc(st[lang === "hi" ? 1 : 2])}</a>\`).join("")}</div>\`;
  bindBookmarks();
  const stateUrl = "https://sarkarijaankari.vercel.app/state/" + code;
  setStateMeta(
    name + (lang === "hi" ? " सरकारी योजना, नौकरी, छात्रवृत्ति" : " Govt Schemes, Jobs, Scholarships") + " — Sarkari Jankari",
    lang === "hi"
      ? name + " ki sarkari yojana, naukri bharti, chhatravritti aur dastavej jaankari — kul " + own.length + " rajya-vishesh post, har post me official portal link ke saath."
      : name + " government schemes, job recruitments, scholarships and document information — " + own.length + " state-specific posts, each with the official portal link.",
    stateUrl,
    { "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", name: name + " — " + t().stateTitle, url: stateUrl, inLanguage: lang === "hi" ? "hi" : "en", isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", url: "https://sarkarijaankari.vercel.app/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkarijaankari.vercel.app/" },
        { "@type": "ListItem", position: 2, name: t().stateTitle, item: "https://sarkarijaankari.vercel.app/state" },
        { "@type": "ListItem", position: 3, name: name, item: stateUrl } ] },
      { "@type": "FAQPage", mainEntity: faq.map(f => ({ "@type": "Question", name: f[0], acceptedAnswer: { "@type": "Answer", text: f[1] } })) } ] });
}
`;
  s = s.slice(0, start) + fn + s.slice(end);
  fs.writeFileSync(file, s);
  console.log("renderState badla");
}

edit("app.js", [
  // 4) route: /state saaf URL pehchano, purana hash bhi chale
  [`const cleanRoute = (pathParts[0] === "post" || pathParts[0] === "category" || pathParts[0] === "tools" || STATIC_PAGE_IDS.includes(pathParts[0])) ? pathParts : null;`,
   `const cleanRoute = (pathParts[0] === "post" || pathParts[0] === "category" || pathParts[0] === "tools" || pathParts[0] === "state" || STATIC_PAGE_IDS.includes(pathParts[0])) ? pathParts : null;`],
  [`if (oldLd && parts[0] !== "post" && parts[0] !== "category") oldLd.remove();`,
   `if (oldLd && parts[0] !== "post" && parts[0] !== "category" && parts[0] !== "state") oldLd.remove();`],
  // 5) nav saaf URL + active highlight
  [`{ href: "#/state", label: t().menuRajya + " ▾" },`, `{ href: "/state", label: t().menuRajya + " ▾" },`],
  [`} else if (activeHref.startsWith("#/state")) { activeHref = "#/state"; exact = hash === "#/state"; }`,
   `} else if (activeHref.startsWith("/state") || activeHref.startsWith("#/state")) { exact = activeHref === "/state" || activeHref === "#/state"; activeHref = "/state"; }`],
]);

/* ---------- api/render.js ---------- */
{
  const file = path.join(root, "api/render.js");
  let s = fs.readFileSync(file, "utf8");
  const anchor = "// AdSense taiyaari pages (Run 21)";
  if (!s.includes(anchor)) throw new Error("render anchor nahi mila");
  const stateCode = `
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
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", url: SITE + "/" } },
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
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", url: SITE + "/" } },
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

`;
  s = s.replace(anchor, stateCode + anchor);
  const pairs = [
    [`else if (type === "tools") html = await renderTools(host);`,
     `else if (type === "tools") html = await renderTools(host);
    else if (type === "state-index") html = await renderStateIndex(host);
    else if (type === "state") html = await renderState(url.searchParams.get("id") || "", host);`],
    [`if (!html && (type === "post" || type === "category" || type === "page")) {`,
     `if (!html && (type === "post" || type === "category" || type === "page" || type === "state")) {`],
  ];
  for (const [from, to] of pairs) {
    const n = s.split(from).length - 1;
    if (n !== 1) throw new Error("api/render.js: expected 1, got " + n + " for " + from.slice(0, 60));
    s = s.replace(from, to);
  }
  fs.writeFileSync(file, s);
  console.log("edited api/render.js");
}

/* ---------- vercel.json rewrites ---------- */
edit("vercel.json", [[
  `    {
      "source": "/tools",`,
  `    {
      "source": "/state",
      "destination": "/api/render?type=state-index"
    },
    {
      "source": "/state/:id",
      "destination": "/api/render?type=state&id=:id"
    },
    {
      "source": "/tools",`,
]]);

/* ---------- index.html footer state link ---------- */
edit("index.html", [[
  `<a href="/tools">मुफ़्त टूल्स</a></span> ·`,
  `<a href="/tools">मुफ़्त टूल्स</a> · <a href="/state">राज्यवार जानकारी</a></span> ·`,
]]);

/* ---------- sitemap: /state + 16 rajya ---------- */
{
  const file = path.join(root, "sitemap.xml");
  let s = fs.readFileSync(file, "utf8");
  if (!s.includes("/state</loc>")) {
    const codes = ["up","bihar","mp","rajasthan","delhi","maharashtra","jharkhand","haryana","uttarakhand","chhattisgarh","karnataka","west-bengal","odisha","tamil-nadu","assam","gujarat"];
    const block = ["  <url>\n    <loc>https://sarkarijaankari.vercel.app/state</loc>\n    <lastmod>2026-12-30</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>"]
      .concat(codes.map(c => "  <url>\n    <loc>https://sarkarijaankari.vercel.app/state/" + c + "</loc>\n    <lastmod>2026-12-30</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>"))
      .join("\n") + "\n";
    const marker = "  <url>\n    <loc>https://sarkarijaankari.vercel.app/tools</loc>";
    if (!s.includes(marker)) throw new Error("sitemap marker nahi mila");
    s = s.replace(marker, block + marker);
    fs.writeFileSync(file, s);
    console.log("sitemap me 17 state URL jode");
  }
}

/* ---------- cache version seo81 -> seo82 ---------- */
for (const f of ["index.html", "app.js"]) {
  const file = path.join(root, f);
  let s = fs.readFileSync(file, "utf8");
  s = s.split("20261230-seo81").join("20261230-seo82");
  fs.writeFileSync(file, s);
  console.log("cache seo82:", f);
}
console.log("Run 74 script poora.");
