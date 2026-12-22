"use strict";
/* Sarkari Jankari — static app: home, category, post, search, bookmark,
   Hindi/English, dark mode, chat assistant, local admin. No server needed. */

const $ = (s, r) => (r || document).querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const I18N = {
  hi: {
    brand: "सरकारी जानकारी", tag: "योजना • नौकरी • दस्तावेज़ • लोन",
    home: "होम", saved: "सेव की हुई", all: "सभी",
    heroTitle: "सरकारी योजना, नौकरी और दस्तावेज़ की जानकारी — आसान भाषा में",
    heroSub: "PM Kisan, Ayushman, Aadhaar, PAN, राशन कार्ड, भर्ती और लोन सावधानी — हर जानकारी आधिकारिक पोर्टल के लिंक के साथ।",
    searchPh: "खोजें: PM Kisan, Aadhaar, नौकरी…", searchBtn: "खोजें",
    statPosts: "जानकारी पोस्ट", statCats: "श्रेणियाँ", statFree: "बिल्कुल मुफ़्त",
    categories: "श्रेणियाँ चुनें", latest: "ताज़ा जानकारी", officialLinks: "आधिकारिक पोर्टल",
    readMore: "पूरी जानकारी पढ़ें →", postsWord: "पोस्ट",
    resultsFor: "के लिए परिणाम", noResult: "कोई पोस्ट नहीं मिली। दूसरा शब्द लिखकर देखें, या नीचे सहायक से पूछें।",
    back: "← वापस", officialSite: "आधिकारिक वेबसाइट खोलें", share: "साझा करें",
    whatsapp: "WhatsApp पर भेजें", copyLink: "लिंक कॉपी करें", copied: "लिंक कॉपी हो गया ✓",
    print: "प्रिंट करें", save: "सेव करें", savedBtn: "सेव है ✓",
    related: "इसी श्रेणी की और जानकारी",
    notice: "महत्वपूर्ण: यह जानकारी केवल समझाने के लिए है। आवेदन, शुल्क और अंतिम तारीख की पुष्टि हमेशा आधिकारिक वेबसाइट पर करें। किसी को OTP, PIN या बैंक जानकारी न दें।",
    disclaimer: "यह वेबसाइट सरकारी वेबसाइट नहीं है। यहाँ दी गई जानकारी सामान्य मार्गदर्शन के लिए है; हर योजना/भर्ती के नियम बदल सकते हैं, इसलिए आवेदन से पहले आधिकारिक पोर्टल पर ज़रूर जाँचें।",
    chatFab: "सहायक से पूछें", chatTitle: "जानकारी सहायक", chatSub: "योजना, नौकरी, दस्तावेज़ — कुछ भी पूछें",
    chatPh: "अपना सवाल लिखें…",
    chips: ["PM Kisan status", "Ayushman card", "Aadhaar mobile update", "UP Police SI", "Loan savdhani", "ताज़ा पोस्ट"],
    botHello: "Namaste! Main Sarkari Jankari ka sahayak hoon. Aap yojana, naukri, Aadhaar, PAN, ration card ya loan ke baare me poochh sakte hain. Neeche diye sawal bhi daba sakte hain.",
    botLatest: "Ye rahi taaza jaankari:",
    botCats: "Website par ye shreniyan hain:",
    botFound: "Aapke sawal se milti jaankari mili hai:",
    botNotFound: "Maaf kijiye, is sawal ki pakki jaankari mere paas nahi hai, aur main galat jaankari nahi dunga. Aap in vishayon par poochh sakte hain: PM Kisan, Ayushman, ration card, Aadhaar, PAN, voter ID, UP Police SI, scholarship, loan savdhani. Ya upar search me likhkar dekhein.",
    botOpen: "Post kholein", botOfficial: "Official site",
    botThanks: "Dhanyavaad! Aur kuch poochhna ho to likh dijiye.",
    botHelloReply: "Namaste! Kaise madad karun? Yojana, naukri ya document — jo chahiye likh dijiye.",
    adminTitle: "Admin — Nayi Post Jodein",
    adminNote: "Ye admin sirf is browser me kaam karta hai (local). Yahan jodi post turant website par dikhegi. Hamesha ke liye sabko dikhane ke liye 'posts.js ke liye copy karein' dabakar code posts.js file me jodein — poora tarika README me hai.",
    adminSave: "Post jodein", adminExport: "posts.js ke liye copy karein", adminClear: "Local post hatayein",
    adminAdded: "Post jud gayi ✓", adminCopied: "Code copy ho gaya — posts.js me jod dein ✓",
    adminFields: { titleHi:"Title (Hindi)", titleEn:"Title (English)", category:"Shreni", excerptHi:"Chhota saar (Hindi)", excerptEn:"Chhota saar (English)", bodyHi:"Poori jaankari (Hindi, HTML chalega)", bodyEn:"Poori jaankari (English, HTML chalega)", tags:"Tags (comma se alag)", officialName:"Official site ka naam", officialUrl:"Official site ka link" }
  },
  en: {
    brand: "Sarkari Jankari", tag: "Schemes • Jobs • Documents • Loans",
    home: "Home", saved: "Saved", all: "All",
    heroTitle: "Government schemes, jobs and documents — in simple language",
    heroSub: "PM Kisan, Ayushman, Aadhaar, PAN, ration card, recruitment and loan safety — every topic with its official portal link.",
    searchPh: "Search: PM Kisan, Aadhaar, jobs…", searchBtn: "Search",
    statPosts: "Information posts", statCats: "Categories", statFree: "Completely free",
    categories: "Choose a category", latest: "Latest information", officialLinks: "Official portals",
    readMore: "Read full details →", postsWord: "posts",
    resultsFor: "results for", noResult: "No post found. Try another word, or ask the assistant below.",
    back: "← Back", officialSite: "Open official website", share: "Share",
    whatsapp: "Send on WhatsApp", copyLink: "Copy link", copied: "Link copied ✓",
    print: "Print", save: "Save", savedBtn: "Saved ✓",
    related: "More in this category",
    notice: "Important: This information is for guidance only. Always confirm applications, fees and last dates on the official website. Never share OTP, PIN or bank details with anyone.",
    disclaimer: "This is not a government website. Information here is general guidance; scheme and recruitment rules can change, so always verify on the official portal before applying.",
    chatFab: "Ask assistant", chatTitle: "Information Assistant", chatSub: "Schemes, jobs, documents — ask anything",
    chatPh: "Type your question…",
    chips: ["PM Kisan status", "Ayushman card", "Aadhaar mobile update", "UP Police SI", "Loan safety", "Latest posts"],
    botHello: "Hello! I am the Sarkari Jankari assistant. Ask me about schemes, jobs, Aadhaar, PAN, ration card or loans. You can also tap a question below.",
    botLatest: "Here is the latest information:",
    botCats: "This website has these categories:",
    botFound: "I found information matching your question:",
    botNotFound: "Sorry, I do not have confirmed information on that, and I will not guess. You can ask about: PM Kisan, Ayushman, ration card, Aadhaar, PAN, voter ID, UP Police SI, scholarship, loan safety. Or try the search above.",
    botOpen: "Open post", botOfficial: "Official site",
    botThanks: "Thank you! Ask me anything else.",
    botHelloReply: "Hello! How can I help? Type a scheme, job or document you need.",
    adminTitle: "Admin — Add a New Post",
    adminNote: "This admin works only in this browser (local). A post added here appears on the website immediately. To publish it for everyone permanently, use 'Copy for posts.js' and add the code to the posts.js file — full steps are in the README.",
    adminSave: "Add post", adminExport: "Copy for posts.js", adminClear: "Remove local posts",
    adminAdded: "Post added ✓", adminCopied: "Code copied — add it to posts.js ✓",
    adminFields: { titleHi:"Title (Hindi)", titleEn:"Title (English)", category:"Category", excerptHi:"Short summary (Hindi)", excerptEn:"Short summary (English)", bodyHi:"Full details (Hindi, HTML allowed)", bodyEn:"Full details (English, HTML allowed)", tags:"Tags (comma separated)", officialName:"Official site name", officialUrl:"Official site link" }
  }
};

const store = {
  get(k, d) { try { const v = localStorage.getItem("sj_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("sj_" + k, JSON.stringify(v)); } catch (e) {} }
};

let lang = store.get("lang", "hi");
if (lang !== "hi" && lang !== "en") lang = "hi";
const t = () => I18N[lang];
const cats = () => window.SITE_CATEGORIES || [];
const catById = id => cats().find(c => c.id === id);
function allPosts() {
  const local = store.get("localPosts", []);
  const base = window.SITE_POSTS || [];
  const ids = new Set(local.map(p => p.id));
  return local.concat(base.filter(p => !ids.has(p.id)))
    .slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
}
const postById = id => allPosts().find(p => p.id === id);
const bookmarks = () => store.get("bookmarks", []);
function toggleBookmark(id) {
  let b = bookmarks();
  b = b.includes(id) ? b.filter(x => x !== id) : b.concat(id);
  store.set("bookmarks", b);
  return b.includes(id);
}
function fmtDate(d) {
  try { return new Date(d + "T00:00:00").toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" }); }
  catch (e) { return d; }
}

/* ---------- Search ---------- */
const norm = s => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
function searchPosts(q) {
  const words = norm(q).split(" ").filter(w => w.length > 1);
  if (!words.length) return [];
  return allPosts().map(p => {
    const hayTitle = norm(p.title.hi + " " + p.title.en + " " + (p.tags || []).join(" "));
    const hayBody = norm(p.excerpt.hi + " " + p.excerpt.en + " " + p.body.hi.replace(/<[^>]+>/g, " ") + " " + p.body.en.replace(/<[^>]+>/g, " "));
    let score = 0;
    words.forEach(w => {
      if (hayTitle.includes(w)) score += 5;
      if ((p.tags || []).some(tag => norm(tag).includes(w))) score += 4;
      if (hayBody.includes(w)) score += 1;
    });
    return { p, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).map(x => x.p);
}

/* ---------- Rendering ---------- */
function postCard(p) {
  const c = catById(p.category);
  const saved = bookmarks().includes(p.id);
  return `<article class="post-card">
    <div class="post-meta"><span class="badge">${c ? esc(c.icon + " " + c[lang]) : ""}</span><span>${esc(fmtDate(p.date))}</span></div>
    <h3><a href="#/post/${esc(p.id)}">${esc(p.title[lang])}</a></h3>
    <p>${esc(p.excerpt[lang])}</p>
    <div class="card-foot">
      <button type="button" class="bookmark-btn ${saved ? "saved" : ""}" data-bookmark="${esc(p.id)}">${saved ? "★ " + esc(t().savedBtn) : "☆ " + esc(t().save)}</button>
      <a class="read-btn" href="#/post/${esc(p.id)}">${esc(t().readMore)}</a>
    </div>
  </article>`;
}
const grid = list => list.length
  ? `<div class="post-grid">${list.map(postCard).join("")}</div>`
  : `<div class="empty-box">${esc(t().noResult)}</div>`;

function chips(active) {
  const items = [{ id: "all", label: t().all }].concat(cats().map(c => ({ id: c.id, label: c.icon + " " + c[lang] })));
  return `<div class="chips">${items.map(i =>
    `<button type="button" class="chip ${active === i.id ? "active" : ""}" data-chip="${esc(i.id)}">${esc(i.label)}</button>`).join("")}</div>`;
}

const OFFICIAL = [
  ["PM Kisan", "pmkisan.gov.in", "https://pmkisan.gov.in"],
  ["Ayushman Bharat", "beneficiary.nha.gov.in", "https://beneficiary.nha.gov.in"],
  ["Aadhaar (UIDAI)", "myaadhaar.uidai.gov.in", "https://myaadhaar.uidai.gov.in"],
  ["PAN / Income Tax", "incometax.gov.in", "https://www.incometax.gov.in"],
  ["UP Police Bharti", "uppbpb.gov.in", "https://uppbpb.gov.in"],
  ["Voter ID (ECI)", "voters.eci.gov.in", "https://voters.eci.gov.in"]
];

function renderHome(activeCat) {
  const posts = allPosts();
  const shown = !activeCat || activeCat === "all" ? posts : posts.filter(p => p.category === activeCat);
  $("#app").innerHTML = `
    <section class="hero">
      <h1>${esc(t().heroTitle)}</h1>
      <p>${esc(t().heroSub)}</p>
      <form class="search-box" id="heroSearch">
        <input id="heroSearchInput" type="search" placeholder="${esc(t().searchPh)}" aria-label="Search">
        <button type="submit">🔍 ${esc(t().searchBtn)}</button>
      </form>
      <div class="hero-stats">
        <div><b>${posts.length}+</b><small>${esc(t().statPosts)}</small></div>
        <div><b>${cats().length}</b><small>${esc(t().statCats)}</small></div>
        <div><b>₹0</b><small>${esc(t().statFree)}</small></div>
      </div>
    </section>

    <h2 class="section-title">${esc(t().categories)}</h2>
    <div class="cat-grid">
      ${cats().map(c => `<a class="cat-card" href="#/category/${esc(c.id)}">
        <span class="icon">${esc(c.icon)}</span><b>${esc(c[lang])}</b>
        <small>${esc(lang === "hi" ? c.hiDesc : c.enDesc)}</small>
        <span class="count">${posts.filter(p => p.category === c.id).length} ${esc(t().postsWord)}</span>
      </a>`).join("")}
    </div>

    <h2 class="section-title">${esc(t().latest)}</h2>
    ${chips(activeCat || "all")}
    <div id="postList">${grid(shown)}</div>

    <h2 class="section-title">${esc(t().officialLinks)}</h2>
    <div class="official-strip">
      ${OFFICIAL.map(o => `<a href="${esc(o[2])}" target="_blank" rel="noopener">${esc(o[0])}<small>${esc(o[1])} ↗</small></a>`).join("")}
    </div>`;
  $("#heroSearch").addEventListener("submit", e => {
    e.preventDefault();
    const q = $("#heroSearchInput").value.trim();
    if (q) location.hash = "#/search/" + encodeURIComponent(q);
  });
  bindChips();
  bindBookmarks();
}

function bindChips() {
  document.querySelectorAll("[data-chip]").forEach(btn => btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-chip");
    location.hash = id === "all" ? "#/" : "#/category/" + id;
  }));
}
function bindBookmarks() {
  document.querySelectorAll("[data-bookmark]").forEach(btn => btn.addEventListener("click", () => {
    const saved = toggleBookmark(btn.getAttribute("data-bookmark"));
    btn.classList.toggle("saved", saved);
    btn.textContent = saved ? "★ " + t().savedBtn : "☆ " + t().save;
    if (location.hash === "#/saved" && !saved) route();
  }));
}

function renderCategory(id) {
  const c = catById(id);
  if (!c) { location.hash = "#/"; return; }
  const posts = allPosts().filter(p => p.category === id);
  $("#app").innerHTML = `
    <a class="back-link" href="#/">${esc(t().back)}</a>
    <h2 class="section-title">${esc(c.icon + " " + c[lang])}</h2>
    ${chips(id)}
    ${grid(posts)}`;
  bindChips(); bindBookmarks();
  document.title = c[lang] + " — Sarkari Jankari";
}

function renderSearch(q) {
  const results = searchPosts(q);
  $("#app").innerHTML = `
    <a class="back-link" href="#/">${esc(t().back)}</a>
    <h2 class="section-title">🔍 "${esc(q)}" — ${results.length} ${esc(t().resultsFor)}</h2>
    ${grid(results)}`;
  bindBookmarks();
  document.title = q + " — Sarkari Jankari";
}

function renderSaved() {
  const posts = allPosts().filter(p => bookmarks().includes(p.id));
  $("#app").innerHTML = `
    <a class="back-link" href="#/">${esc(t().back)}</a>
    <h2 class="section-title">★ ${esc(t().saved)}</h2>
    ${grid(posts)}`;
  bindBookmarks();
  document.title = t().saved + " — Sarkari Jankari";
}

function renderPost(id) {
  const p = postById(id);
  if (!p) { location.hash = "#/"; return; }
  const c = catById(p.category);
  const saved = bookmarks().includes(p.id);
  const related = allPosts().filter(x => x.category === p.category && x.id !== p.id).slice(0, 3);
  const url = location.href;
  $("#app").innerHTML = `
    <a class="back-link" href="#/category/${esc(p.category)}">${esc(t().back)}</a>
    <article class="post-page">
      <div class="post-meta"><span class="badge">${c ? esc(c.icon + " " + c[lang]) : ""}</span><span>${esc(fmtDate(p.date))}</span></div>
      <h1>${esc(p.title[lang])}</h1>
      <p class="muted">${esc(p.excerpt[lang])}</p>
      <div class="post-body">${p.body[lang]}</div>
      <div class="notice">⚠️ ${esc(t().notice)}</div>
      <div class="post-actions">
        ${p.official && p.official.url ? `<a class="btn accent" href="${esc(p.official.url)}" target="_blank" rel="noopener">🌐 ${esc(t().officialSite)}: ${esc(p.official.name)} ↗</a>` : ""}
        <button type="button" class="bookmark-btn ${saved ? "saved" : ""}" data-bookmark="${esc(p.id)}">${saved ? "★ " + esc(t().savedBtn) : "☆ " + esc(t().save)}</button>
        <a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(p.title[lang] + "\n" + url)}">💬 ${esc(t().whatsapp)}</a>
        <button type="button" class="btn" id="copyBtn">🔗 ${esc(t().copyLink)}</button>
        <button type="button" class="btn" id="printBtn">🖨️ ${esc(t().print)}</button>
      </div>
    </article>
    ${related.length ? `<h2 class="section-title">${esc(t().related)}</h2>${grid(related)}` : ""}`;
  bindBookmarks();
  $("#printBtn").addEventListener("click", () => window.print());
  $("#copyBtn").addEventListener("click", async e => {
    try { await navigator.clipboard.writeText(url); e.target.textContent = "✓ " + t().copied; }
    catch (err) { e.target.textContent = url; }
  });
  document.title = p.title[lang] + " — Sarkari Jankari";
  window.scrollTo(0, 0);
}

/* ---------- Router ---------- */
function route() {
  const hash = location.hash || "#/";
  document.title = "Sarkari Jankari — सरकारी योजना, नौकरी, दस्तावेज़ और लोन जानकारी";
  const parts = hash.replace(/^#\//, "").split("/");
  if (parts[0] === "post" && parts[1]) renderPost(decodeURIComponent(parts[1]));
  else if (parts[0] === "category" && parts[1]) renderCategory(decodeURIComponent(parts[1]));
  else if (parts[0] === "search" && parts[1]) renderSearch(decodeURIComponent(parts.slice(1).join("/")));
  else if (parts[0] === "saved") renderSaved();
  else renderHome("all");
  renderNav(hash);
}
function renderNav(hash) {
  const items = [{ href: "#/", label: "🏠 " + t().home }]
    .concat(cats().map(c => ({ href: "#/category/" + c.id, label: c.icon + " " + c[lang] })))
    .concat([{ href: "#/saved", label: "★ " + t().saved }]);
  $("#topNav").innerHTML = items.map(i =>
    `<a href="${esc(i.href)}" class="${hash === i.href ? "active" : ""}">${esc(i.label)}</a>`).join("");
}

/* ---------- Language / theme / font ---------- */
function applyChrome() {
  document.documentElement.lang = lang === "hi" ? "hi" : "en";
  $("#brandName").textContent = t().brand;
  $("#brandTag").textContent = t().tag;
  $("#langHi").classList.toggle("active", lang === "hi");
  $("#langEn").classList.toggle("active", lang === "en");
  $("#footerDisclaimer").textContent = t().disclaimer;
  $("#footHome").textContent = t().home;
  $("#chatFabText").textContent = t().chatFab;
  $("#chatTitle").textContent = t().chatTitle;
  $("#chatSub").textContent = t().chatSub;
  $("#chatInput").placeholder = t().chatPh;
  renderChips();
  applyAdminLabels();
}
function setLang(l) {
  lang = l; store.set("lang", l);
  applyChrome(); route();
}
$("#langHi").addEventListener("click", () => setLang("hi"));
$("#langEn").addEventListener("click", () => setLang("en"));

if (store.get("dark", false)) document.body.classList.add("dark");
$("#themeBtn").addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  store.set("dark", dark);
  $("#themeBtn").textContent = dark ? "☀️" : "🌙";
});
if (document.body.classList.contains("dark")) $("#themeBtn").textContent = "☀️";

let fontScale = store.get("fontScale", 1);
const applyFont = () => document.documentElement.style.setProperty("--font-scale", fontScale);
applyFont();
$("#fontBtn").addEventListener("click", () => {
  fontScale = fontScale >= 1.25 ? 0.95 : Math.round((fontScale + 0.1) * 100) / 100;
  store.set("fontScale", fontScale); applyFont();
});
$("#year").textContent = new Date().getFullYear();

/* ---------- Chat assistant ---------- */
const chatBox = $("#chatBox"), chatMsgs = $("#chatMsgs");
let chatStarted = false;
function addMsg(text, who, links) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  (links || []).forEach(l => {
    const a = document.createElement("a");
    a.className = "msg-link"; a.href = l.href; a.textContent = l.label;
    if (l.external) { a.target = "_blank"; a.rel = "noopener"; }
    if (l.postId) a.addEventListener("click", () => { chatBox.hidden = true; });
    div.appendChild(document.createElement("br"));
    div.appendChild(a);
  });
  chatMsgs.appendChild(div);
  chatMsgs.scrollTop = chatMsgs.scrollHeight;
}
function renderChips() {
  $("#chatChips").innerHTML = "";
  t().chips.forEach(label => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = label;
    b.addEventListener("click", () => askBot(label));
    $("#chatChips").appendChild(b);
  });
}
function detectLang(text) {
  if (/[\u0900-\u097F]/.test(text)) return "hi";
  const romanHindi = /\b(kya|kaise|kab|kahan|mujhe|mera|meri|hai|hain|chahiye|batao|karna|hoga|nahi|aur|ke|ki|ka)\b/i;
  return romanHindi.test(text) ? "hi" : "en";
}
function botAnswer(question) {
  const q = norm(question);
  const L = I18N[detectLang(question)];
  if (/^(hi|hello|hey|namaste|namaskar|ram ram)\b/.test(q)) return { text: L.botHelloReply };
  if (/(thank|dhanyavaad|shukriya|धन्यवाद|शुक्रिया)/.test(q)) return { text: L.botThanks };
  if (/(latest|taaza|taza|nayi post|new post|ताज़ा|नई पोस्ट)/.test(q)) {
    return { text: L.botLatest, links: allPosts().slice(0, 4).map(p => ({ label: "📄 " + p.title[lang], href: "#/post/" + p.id, postId: p.id })) };
  }
  if (/(categor|shreni|kya kya hai|website me kya|श्रेणी)/.test(q)) {
    return { text: L.botCats, links: cats().map(c => ({ label: c.icon + " " + c[lang], href: "#/category/" + c.id })) };
  }
  const results = searchPosts(question).slice(0, 3);
  if (!results.length) return { text: L.botNotFound };
  const top = results[0];
  const links = results.map(p => ({ label: "📄 " + L.botOpen + ": " + p.title[lang], href: "#/post/" + p.id, postId: p.id }));
  if (top.official && top.official.url) links.push({ label: "🌐 " + L.botOfficial + ": " + top.official.name, href: top.official.url, external: true });
  return { text: L.botFound + "\n\n" + top.title[lang] + "\n" + top.excerpt[lang], links };
}
function askBot(text) {
  const q = String(text || "").trim();
  if (!q) return;
  addMsg(q, "user");
  setTimeout(() => { const a = botAnswer(q); addMsg(a.text, "bot", a.links); }, 250);
}
$("#chatFab").addEventListener("click", () => {
  chatBox.hidden = !chatBox.hidden;
  if (!chatBox.hidden && !chatStarted) { chatStarted = true; addMsg(t().botHello, "bot"); }
  if (!chatBox.hidden) $("#chatInput").focus();
});
$("#chatClose").addEventListener("click", () => { chatBox.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") { chatBox.hidden = true; $("#adminBox").hidden = true; } });
$("#chatForm").addEventListener("submit", e => {
  e.preventDefault();
  const v = $("#chatInput").value;
  $("#chatInput").value = "";
  askBot(v);
});

/* ---------- Local admin ---------- */
const adminBox = $("#adminBox");
function applyAdminLabels() {
  $("#adminTitle").textContent = t().adminTitle;
  $("#adminNote").textContent = t().adminNote;
  $("#adminSave").textContent = t().adminSave;
  $("#adminExport").textContent = t().adminExport;
  $("#adminClear").textContent = t().adminClear;
  document.querySelectorAll("[data-admin]").forEach(el => {
    el.textContent = t().adminFields[el.getAttribute("data-admin")] || "";
  });
  $("#adminCategory").innerHTML = cats().map(c => `<option value="${esc(c.id)}">${esc(c.icon + " " + c[lang])}</option>`).join("");
  renderAdminList();
}
function renderAdminList() {
  const local = store.get("localPosts", []);
  $("#adminList").innerHTML = local.map(p =>
    `<div class="admin-item"><span>${esc(p.title[lang])}</span><button type="button" data-del="${esc(p.id)}">✕</button></div>`).join("");
  document.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => {
    store.set("localPosts", store.get("localPosts", []).filter(p => p.id !== b.getAttribute("data-del")));
    renderAdminList(); route();
  }));
}
$("#adminOpen").addEventListener("click", () => { adminBox.hidden = false; applyAdminLabels(); });
$("#adminClose").addEventListener("click", () => { adminBox.hidden = true; });
$("#adminForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const slug = norm(f.get("titleEn")).replace(/\s+/g, "-").slice(0, 60) || ("post-" + Date.now());
  const post = {
    id: slug, category: f.get("category"), date: new Date().toISOString().slice(0, 10),
    title: { hi: f.get("titleHi"), en: f.get("titleEn") },
    excerpt: { hi: f.get("excerptHi"), en: f.get("excerptEn") },
    body: { hi: f.get("bodyHi"), en: f.get("bodyEn") },
    tags: String(f.get("tags") || "").split(",").map(s => s.trim()).filter(Boolean),
    official: { name: f.get("officialName") || "", url: f.get("officialUrl") || "" }
  };
  const local = store.get("localPosts", []).filter(p => p.id !== post.id);
  local.unshift(post);
  store.set("localPosts", local);
  e.target.reset(); renderAdminList(); route();
  alert(t().adminAdded);
});
$("#adminExport").addEventListener("click", async () => {
  const local = store.get("localPosts", []);
  const code = local.map(p => JSON.stringify(p, null, 2)).join(",\n");
  try { await navigator.clipboard.writeText(code); alert(t().adminCopied); }
  catch (e) { prompt("posts.js code:", code); }
});
$("#adminClear").addEventListener("click", () => {
  store.set("localPosts", []); renderAdminList(); route();
});

window.addEventListener("hashchange", route);
applyChrome();
route();
