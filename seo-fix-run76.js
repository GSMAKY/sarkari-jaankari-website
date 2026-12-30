// Run 76 (30 Dec 2026) — Search + Saved saaf URL + prerender.
// Pehle khoj sirf hash URL (#/search/...) par thi aur SearchAction
// schema bhi hash URL par tha — Google ke liye khoj page alag page
// hi nahi tha. Saved page bhi hash (#/saved) par tha. Ab:
//   /search        indexable landing (lokpriya vishay, category, FAQ)
//   /search?q=...  khoj parinaam, noindex,follow + canonical /search
//                  (andar ki khoj ke parinaam index karna sahi nahi)
//   /saved         noindex (sirf is device ki save list), sitemap me nahi
// Purana hash link ab bhi chalta hai. Naye post nahi, figure nahi badla.
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
function mustReplace(src, from, to, label) {
  if (!src.includes(from)) throw new Error("pattern nahi mila: " + label);
  return src.split(from).join(to);
}

/* ---------- 1. vercel.json rewrites ---------- */
let vercel = read("vercel.json");
if (!vercel.includes('"/search"')) {
  vercel = mustReplace(vercel,
    '    {\n      "source": "/tools",',
    '    {\n      "source": "/search",\n      "destination": "/api/render?type=search"\n    },\n' +
    '    {\n      "source": "/saved",\n      "destination": "/api/render?type=saved"\n    },\n' +
    '    {\n      "source": "/tools",',
    "vercel search/saved rewrite");
  JSON.parse(vercel);
  write("vercel.json", vercel);
}

/* ---------- 2. api/render.js prerender ---------- */
let render = read("api/render.js");
if (!render.includes("renderSearchPage")) {
  // page() me robots param
  render = mustReplace(render,
    "function page(shell, { title, desc, canonical, type, jsonLd, mainHtml }) {",
    "function page(shell, { title, desc, canonical, type, jsonLd, mainHtml, robots }) {",
    "page robots param");
  render = mustReplace(render,
    '  html = html.replace(\n    /<link rel="canonical" href="[^"]*">/,',
    '  html = html.replace(\n    /<meta name="robots" content="[^"]*">/,\n' +
    '    `<meta name="robots" content="${esc(robots || "index, follow")}">`\n  );\n' +
    '  html = html.replace(\n    /<link rel="canonical" href="[^"]*">/,',
    "page robots meta");

  const block = [
    "",
    "// Run 76 (30 Dec 2026): Search + Saved prerender. /search landing",
    "// indexable hai (lokpriya vishay/category/FAQ ke saath); /search?q=",
    "// parinaam noindex,follow hai kyunki andar ki khoj ke parinaam",
    "// index karna duplicate/patle page banata hai. /saved sirf is",
    "// device ki list hai, isliye noindex aur sitemap me nahi.",
    "const SEARCH_POPULAR = [",
    '  ["pm-kisan-samman-nidhi", "PM Kisan Samman Nidhi — status aur eKYC"],',
    '  ["ayushman-bharat-card", "Ayushman Card — patra kaise check karein"],',
    '  ["aadhaar-update", "Aadhaar Update — naam, pata, mobile"],',
    '  ["pan-card-banayein", "PAN Card — Instant e-PAN aur aavedan"],',
    '  ["ration-card-up", "Ration Card UP — naya card aur naam jodna"],',
    '  ["up-police-si-bharti", "UP Police SI Bharti — form aur yogyata"],',
    '  ["up-scholarship", "UP Scholarship — aavedan aur dastavej"],',
    '  ["pm-awas-yojana", "PM Awas Yojana — ghar banane me madad"],',
    "];",
    "const SEARCH_FAQ = [",
    '  ["Khoj me kya likhein?", "Yojana, bharti ya dastavej ka naam likhein — jaise PM Kisan, Ayushman, Aadhaar update, ration card. Hindi ya English, dono me khoj sakte hain."],',
    '  ["Khoj me sahi jaankari na mile to kya karein?", "Shabd chhota karke dobara khojein, ya upar category (Yojana, Naukri, Dastavej, Finance, Shiksha, Mahila, Kisan) se apna vishay chunein. Rajyavar jaankari ke liye /state page bhi hai."],',
    '  ["Kya aavedan is website se hota hai?", "Nahi. Ye website sirf jaankari deti hai. Har post me sambandhit vibhag ke official portal ka link diya hai — aavedan, shulk aur antim tithi ki pushti wahi se karein."],',
    "];",
    "function searchLinksHtml() {",
    '  return "<h2>Lokpriya vishay</h2><ul>" +',
    '    SEARCH_POPULAR.map((x) => \'<li><a href="/post/\' + x[0] + \'">\' + esc(x[1]) + "</a></li>").join("") +',
    '    "</ul><p>Category se dekhein: " +',
    '    \'<a href="/category/yojana">सरकारी योजना</a> · <a href="/category/naukri">नौकरी / भर्ती</a> · \' +',
    '    \'<a href="/category/documents">दस्तावेज़</a> · <a href="/category/finance">लोन / वित्त</a> · \' +',
    '    \'<a href="/category/shiksha">शिक्षा / छात्रवृत्ति</a> · <a href="/category/mahila">महिला योजना</a> · \' +',
    '    \'<a href="/category/kisan">किसान योजना</a> · <a href="/state">राज्यवार जानकारी</a> · \' +',
    '    \'<a href="/job-alert">नौकरी अलर्ट</a> · <a href="/tools">मुफ़्त टूल्स</a></p>\';',
    "}",
    "async function renderSearchPage(q, host) {",
    '  const { shell } = await load(host);',
    '  const query = String(q || "").trim().slice(0, 80);',
    '  const canonical = SITE + "/search";',
    "  if (!query) {",
    '    const title = "खोजें (Search) — Sarkari Jankari";',
    '    const desc = "Sarkari yojana, naukri bharti, Aadhaar, PAN, ration card aur scholarship ki jaankari khojein — Hindi ya English me, har post me official portal link ke saath.";',
    "    const jsonLd = {",
    '      "@context": "https://schema.org",',
    '      "@graph": [',
    '        { "@type": "WebPage", name: title, description: desc, url: canonical, inLanguage: ["hi", "en"],',
    '          isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", url: SITE + "/" } },',
    '        { "@type": "BreadcrumbList", itemListElement: [',
    '          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },',
    '          { "@type": "ListItem", position: 2, name: "खोजें", item: canonical } ] },',
    '        { "@type": "FAQPage", mainEntity: SEARCH_FAQ.map((f) => ({',
    '          "@type": "Question", name: f[0],',
    '          acceptedAnswer: { "@type": "Answer", text: f[1] } })) },',
    "      ],",
    "    };",
    "    const mainHtml =",
    '      \'<nav aria-label="breadcrumb"><p><a href="/">Home</a> › खोजें</p></nav>\' +',
    '      "<article><h1>जानकारी खोजें</h1>" +',
    '      "<p>Sarkari yojana, naukri bharti, dastavej (Aadhaar, PAN, ration card), scholarship aur loan jaankari — vishay ka naam Hindi ya English me likhkar khojein. Har post me aavedan ke steps, dastavej aur official portal ka link milta hai.</p>" +',
    '      \'<form action="/search" method="get" role="search"><label>खोजें <input type="search" name="q" placeholder="PM Kisan, Aadhaar, नौकरी…"></label> <button type="submit">खोजें</button></form>\' +',
    "      searchLinksHtml() +",
    '      "<h2>अक्सर पूछे जाने वाले सवाल</h2>" +',
    '      SEARCH_FAQ.map((f) => "<h3>" + esc(f[0]) + "</h3><p>" + esc(f[1]) + "</p>").join("") +',
    '      "<hr><h2>Search (English)</h2><p>Search government schemes, job recruitments, documents (Aadhaar, PAN, ration card), scholarships and finance guidance in Hindi or English. Every post links to the official portal — always confirm fees and last dates there.</p></article>";',
    '    return page(shell, { title, desc, canonical, type: "website", jsonLd, mainHtml });',
    "  }",
    '  const title = "\\"" + query + "\\" khoj — Sarkari Jankari";',
    '  const desc = "Sarkari Jankari par khoj ke parinaam — yojana, naukri, dastavej aur scholarship ki jaankari official portal link ke saath.";',
    "  const mainHtml =",
    '    \'<nav aria-label="breadcrumb"><p><a href="/">Home</a> › <a href="/search">खोजें</a></p></nav>\' +',
    '    "<article><h1>\\"" + esc(query) + "\\" — khoj parinaam</h1>" +',
    '    "<p>Is vishay se judi jaankari neeche dikhegi. Sahi post na mile to shabd chhota karke dobara khojein ya lokpriya vishayon se chunein.</p>" +',
    '    \'<form action="/search" method="get" role="search"><label>खोजें <input type="search" name="q" value="\' + esc(query) + \'"></label> <button type="submit">खोजें</button></form>\' +',
    "    searchLinksHtml() +",
    '    "</article>";',
    '  return page(shell, { title, desc, canonical, type: "website", jsonLd: null, mainHtml, robots: "noindex, follow" });',
    "}",
    "async function renderSavedPage(host) {",
    '  const { shell } = await load(host);',
    '  const title = "सेव की हुई जानकारी (Saved) — Sarkari Jankari";',
    '  const desc = "Aapki save ki hui sarkari jaankari — ye list sirf is device ke browser me rehti hai.";',
    '  const canonical = SITE + "/saved";',
    "  const mainHtml =",
    '    \'<nav aria-label="breadcrumb"><p><a href="/">Home</a> › सेव की हुई</p></nav>\' +',
    '    "<article><h1>सेव की हुई जानकारी</h1>" +',
    '    "<p>Kisi post par ☆ सेव करें dabane se woh jaankari yahan dikhti hai. Ye list sirf is device ke browser me save hoti hai — hamare server par nahi jati, aur dusre phone/computer par nahi dikhegi.</p>" +',
    '    \'<p><a href="/search">जानकारी खोजें</a> · <a href="/category/yojana">सरकारी योजना</a> · <a href="/category/naukri">नौकरी / भर्ती</a> · <a href="/category/documents">दस्तावेज़</a> · <a href="/tools">मुफ़्त टूल्स</a></p></article>\';',
    '  return page(shell, { title, desc, canonical, type: "website", jsonLd: null, mainHtml, robots: "noindex, follow" });',
    "}",
    "",
  ].join("\n");
  render = mustReplace(render,
    "// Run 72 (30 Dec 2026): soft-404 sudhaar.",
    block + "// Run 72 (30 Dec 2026): soft-404 sudhaar.",
    "render search/saved block");
  render = mustReplace(render,
    '    else if (type === "page") html = await renderStaticPage(url.searchParams.get("id") || "", host);',
    '    else if (type === "page") html = await renderStaticPage(url.searchParams.get("id") || "", host);\n' +
    '    else if (type === "search") html = await renderSearchPage(url.searchParams.get("q") || "", host);\n' +
    '    else if (type === "saved") html = await renderSavedPage(host);',
    "render handler search/saved");
  write("api/render.js", render);
}

/* ---------- 3. app.js SPA route/meta ---------- */
let app = read("app.js");
if (!app.includes("renderSearchLanding")) {
  app = mustReplace(app,
    'const chip = q => `<a class="tag-chip" href="#/search/${encodeURIComponent(q)}">${esc(q)}</a>`;',
    'const chip = q => `<a class="tag-chip" href="/search?q=${encodeURIComponent(q)}">${esc(q)}</a>`;',
    "search chip clean url");
  app = mustReplace(app,
    '    if (q) location.hash = "#/search/" + encodeURIComponent(q);',
    '    if (q) { history.pushState(null, "", "/search?q=" + encodeURIComponent(q)); route(); }',
    "hero search clean url");
  app = mustReplace(app,
    '      if (location.hash === "#/saved" && !saved) route();',
    '      if ((location.pathname === "/saved" || location.hash === "#/saved") && !saved) route();',
    "bookmark saved reroute");
  app = mustReplace(app,
    '    if (nq && nq !== q) location.hash = "#/search/" + encodeURIComponent(nq);',
    '    if (nq && nq !== q) { history.pushState(null, "", "/search?q=" + encodeURIComponent(nq)); route(); }',
    "refine search clean url");
  app = mustReplace(app,
    'href="#/search/${encodeURIComponent(tg)}"',
    'href="/search?q=${encodeURIComponent(tg)}"',
    "tag chip clean url");
  app = mustReplace(app,
    '    { href: "#/saved", label: "★ " + t().saved }',
    '    { href: "/saved", label: "★ " + t().saved }',
    "nav saved clean url");

  // renderSearch: khaali q par landing, q par noindex meta
  app = mustReplace(app,
    "function renderSearch(q) {\n  ensureExtraPosts();",
    [
      "function setRobotsMeta(val) {",
      '  const el = document.querySelector(\'meta[name="robots"]\');',
      "  if (el) el.setAttribute(\"content\", val);",
      "}",
      "function renderSearchLanding() {",
      "  ensureExtraPosts();",
      '  const popularIds = ["pm-kisan-samman-nidhi", "ayushman-bharat-card", "aadhaar-update", "pan-card-banayein", "ration-card-up", "up-police-si-bharti", "up-scholarship", "pm-awas-yojana"];',
      "  const popular = popularIds.map(id => postById(id)).filter(Boolean);",
      '  $("#app").innerHTML = `',
      '    <a class="back-link" href="/">${esc(t().back)}</a>',
      '    <h2 class="section-title">🔍 ${lang === "hi" ? "जानकारी खोजें" : "Search information"}</h2>',
      '    <p class="muted state-sub">${lang === "hi" ? "Yojana, bharti ya dastavej ka naam Hindi ya English me likhkar khojein — har post me official portal ka link milta hai." : "Search schemes, recruitments or documents in Hindi or English — every post links to the official portal."}</p>',
      '    <form class="search-box search-refine" id="refineSearch" role="search">',
      '      <input id="refineSearchInput" type="search" placeholder="${esc(t().searchPh)}"',
      '        aria-label="${esc(t().searchAgain)}" enterkeyhint="search" autocomplete="off">',
      '      <button type="button" class="search-clear" id="refineSearchClear" aria-label="${esc(t().clearSearch)}" title="${esc(t().clearSearch)}" hidden>×</button>',
      '      <button type="submit">🔍 ${esc(t().searchBtn)}</button>',
      "    </form>",
      "    ${searchChipsHtml()}",
      '    <h2 class="section-title">${lang === "hi" ? "लोकप्रिय विषय" : "Popular topics"}</h2>',
      "    ${grid(popular)}",
      '    <p class="search-help-row">${cats().map(c => `<a class="tag-chip" href="/category/${esc(c.id)}">${esc(c.icon + " " + c[lang])}</a>`).join(" ")}</p>`;',
      "  bindBookmarks();",
      "  bindSearchHelp();",
      '  bindSearchClear("#refineSearchInput", "#refineSearchClear");',
      '  $("#refineSearch").addEventListener("submit", e => {',
      "    e.preventDefault();",
      '    const nq = $("#refineSearchInput").value.trim();',
      '    if (nq) { history.pushState(null, "", "/search?q=" + encodeURIComponent(nq)); route(); }',
      "  });",
      '  document.title = (lang === "hi" ? "खोजें (Search)" : "Search") + " — Sarkari Jankari";',
      '  const canon = document.querySelector(\'link[rel="canonical"]\');',
      '  if (canon) canon.setAttribute("href", "https://sarkarijaankari.vercel.app/search");',
      "}",
      "function renderSearch(q) {",
      '  if (!String(q || "").trim()) { renderSearchLanding(); return; }',
      "  ensureExtraPosts();",
    ].join("\n"),
    "renderSearch landing");
  app = mustReplace(app,
    '  document.title = q + " — Sarkari Jankari";\n}',
    '  document.title = q + " — Sarkari Jankari";\n' +
    '  setRobotsMeta("noindex, follow");\n' +
    '  const canon = document.querySelector(\'link[rel="canonical"]\');\n' +
    '  if (canon) canon.setAttribute("href", "https://sarkarijaankari.vercel.app/search");\n}',
    "renderSearch noindex");
  app = mustReplace(app,
    '  document.title = t().saved + " — Sarkari Jankari";\n}',
    '  document.title = t().saved + " — Sarkari Jankari";\n' +
    '  setRobotsMeta("noindex, follow");\n' +
    '  const canon = document.querySelector(\'link[rel="canonical"]\');\n' +
    '  if (canon) canon.setAttribute("href", "https://sarkarijaankari.vercel.app/saved");\n}',
    "renderSaved noindex");

  // route(): robots reset + clean search/saved
  app = mustReplace(app,
    '  const canon0 = document.querySelector(\'link[rel="canonical"]\');',
    '  setRobotsMeta("index, follow");\n  const canon0 = document.querySelector(\'link[rel="canonical"]\');',
    "route robots reset");
  app = mustReplace(app,
    'const cleanRoute = (pathParts[0] === "post" || pathParts[0] === "category" || pathParts[0] === "tools" || pathParts[0] === "state" || pathParts[0] === "job-alert" || STATIC_PAGE_IDS.includes(pathParts[0])) ? pathParts : null;',
    'const cleanRoute = (pathParts[0] === "post" || pathParts[0] === "category" || pathParts[0] === "tools" || pathParts[0] === "state" || pathParts[0] === "job-alert" || pathParts[0] === "search" || pathParts[0] === "saved" || STATIC_PAGE_IDS.includes(pathParts[0])) ? pathParts : null;',
    "route clean search/saved");
  app = mustReplace(app,
    '  else if (parts[0] === "search" && parts[1]) renderSearch(decodeURIComponent(parts.slice(1).join("/")));',
    '  else if (parts[0] === "search") renderSearch(parts[1] ? decodeURIComponent(parts.slice(1).join("/")) : (new URLSearchParams(location.search).get("q") || ""));',
    "route search q");

  // nav active: saved exact
  app = mustReplace(app,
    '  else if (activeHref.startsWith("/job-alert") || activeHref.startsWith("#/job-alert")) { activeHref = "/category/naukri"; exact = false; }',
    '  else if (activeHref.startsWith("/job-alert") || activeHref.startsWith("#/job-alert")) { activeHref = "/category/naukri"; exact = false; }\n' +
    '  else if (activeHref === "/saved" || activeHref === "#/saved") { activeHref = "/saved"; }',
    "nav saved active");

  // click interceptor: search/saved/state/job-alert bhi SPA me
  app = mustReplace(app,
    `const link = e.target.closest && e.target.closest('a[href^="/post/"], a[href^="/category/"], a[href="/tools"], a[href="/about"], a[href="/contact"], a[href="/privacy-policy"], a[href="/disclaimer"], a[href="/"]');`,
    `const link = e.target.closest && e.target.closest('a[href^="/post/"], a[href^="/category/"], a[href="/tools"], a[href="/about"], a[href="/contact"], a[href="/privacy-policy"], a[href="/disclaimer"], a[href^="/search"], a[href="/saved"], a[href^="/state"], a[href^="/job-alert"], a[href="/"]');`,
    "click interceptor clean routes");

  app = app.split("20261230-seo82").join("20261230-seo84");
  write("app.js", app);
}

/* ---------- 4. index.html: SearchAction + footer + cache ---------- */
let index = read("index.html");
if (index.includes("#/search/{search_term_string}")) {
  index = mustReplace(index,
    "https://sarkarijaankari.vercel.app/#/search/{search_term_string}",
    "https://sarkarijaankari.vercel.app/search?q={search_term_string}",
    "SearchAction clean url");
}
if (!index.includes('href="/search"')) {
  index = mustReplace(index,
    '<a href="/job-alert">नौकरी अलर्ट</a></span>',
    '<a href="/job-alert">नौकरी अलर्ट</a> · <a href="/search">खोजें</a></span>',
    "footer search link");
}
index = index.split("20261230-seo83").join("20261230-seo84");
write("index.html", index);

/* ---------- 5. llms.txt + sitemap ---------- */
let llms = read("llms.txt");
if (!llms.includes("/search)")) {
  llms = mustReplace(llms,
    "- [Muft Tools](https://sarkarijaankari.vercel.app/tools): Roz ke kaam ke muft online tools",
    "- [Muft Tools](https://sarkarijaankari.vercel.app/tools): Roz ke kaam ke muft online tools\n" +
    "- [Khoj / Search](https://sarkarijaankari.vercel.app/search): Yojana, naukri aur dastavej jaankari khojein",
    "llms search link");
  write("llms.txt", llms);
}
let sitemap = read("sitemap.xml");
if (!sitemap.includes("<loc>https://sarkarijaankari.vercel.app/search</loc>")) {
  sitemap = mustReplace(sitemap,
    "  <url>\n    <loc>https://sarkarijaankari.vercel.app/job-alert</loc>",
    "  <url>\n    <loc>https://sarkarijaankari.vercel.app/search</loc>\n" +
    "    <lastmod>2026-12-30</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>\n" +
    "  <url>\n    <loc>https://sarkarijaankari.vercel.app/job-alert</loc>",
    "sitemap search url");
  write("sitemap.xml", sitemap);
}
console.log("run76 ok");
