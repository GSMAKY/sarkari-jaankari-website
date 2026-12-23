"use strict";
/* Sarkari Jankari — static app: home, category, post, search, bookmark,
   Hindi/English, dark mode, chat assistant, local admin. No server needed. */

const $ = (s, r) => (r || document).querySelector(s);
/* Panel pakka band/khula: hidden attribute aur inline display dono saath badlo,
   taaki purani cached CSS bhi panel ko khula na dikha sake. */
function setPanel(el, open) {
  if (!el) return;
  el.hidden = !open;
  el.style.display = open ? "flex" : "none";
}
const panelOpen = el => !!el && !el.hidden && el.style.display !== "none";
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
    botNotFound: "Maaf kijiye, is sawal ki pakki jaankari mere paas nahi hai, aur main galat jaankari nahi dunga. Aap in vishayon par poochh sakte hain: PM Kisan, Ayushman, ration card, Aadhaar, PAN, voter ID, UP Police bharti, NREGA, PPF, Udyam, pension, scholarship, loan savdhani, Ladli Behna, Maiya Samman, IBPS PO, SBI Clerk, railway bharti, khatauni, CIBIL score, Navodaya admission. Ya upar search me likhkar dekhein.",
    botOpen: "Post kholein", botOfficial: "Official site",
    botThanks: "Dhanyavaad! Aur kuch poochhna ho to likh dijiye.",
    botHelloReply: "Namaste! Kaise madad karun? Yojana, naukri ya document — jo chahiye likh dijiye.",
    menuHome:"होम", menuKaam:"सरकारी काम", menuNaukri:"नौकरी", menuYojana:"सरकारी योजना", menuFinance:"फाइनेंस", menuRajya:"राज्यवार", menuTools:"फ्री टूल्स",
    bigKaam:"✓ सभी सरकारी काम", bigYojana:"✓ नई सरकारी योजना", bigNaukri:"✓ सभी सरकारी नौकरी", bigRajya:"✓ राज्यवार सरकारी काम",
    liveNow:"LIVE NOW", chooseState:"अपना राज्य चुनें", allIndia:"पूरे भारत की जानकारी",
    latestArticles:"Latest Articles & Schemes 👇", jobAlert:"नौकरी अलर्ट - Job Alert 👇",
    lastDateAlert:"Last Date Alert", formApplying:"Form भर रहे हैं", upcomingJobs:"आने वाली नौकरी",
    colJobs:"Latest Jobs", colGovt:"Govt Scheme", colWomen:"Women Scheme", colFarmer:"Farmer Scheme",
    latestJobsSchemes:"Latest Jobs & Schemes 👇", viewAll:"सभी देखें →",
    infoBoxes:{posts:"कुल पद",salary:"वेतन",qualification:"योग्यता",lastDate:"अंतिम तारीख़"},
    impDates:"महत्वपूर्ण तारीख़", appFee:"आवेदन शुल्क", vacancyDetail:"पद का विवरण",
    officialCheck:"Official site पर check करें", dateRows:["आवेदन शुरू","अंतिम तारीख़","परीक्षा / अगला चरण"],
    feeRows:["General / OBC / EWS","SC / ST / PwBD","शुल्क भरने की विधि: Online (official site पर देखें)"],
    vacancyRows:["पद का नाम","विवरण"], jobType:"नौकरी का प्रकार", jobPlace:"नौकरी का स्थान",
    stateTitle:"राज्यवार सरकारी काम", stateSub:"अपना राज्य चुनें — उस राज्य की जानकारी के साथ पूरे भारत वाली जानकारी भी दिखेगी।",
    toolsTitle:"फ्री टूल्स", toolsSub:"EMI, उम्र और प्रतिशत — बिना किसी शुल्क के, यहीं गिनें।",
    emiTitle:"EMI Calculator", loanAmt:"Loan राशि (₹)", interest:"ब्याज दर (% सालाना)", years:"समय (साल)", calc:"गिनें",
    ageTitle:"उम्र Calculator", dob:"जन्म तारीख़", pctTitle:"प्रतिशत Calculator", obtained:"प्राप्त अंक", totalMarks:"कुल अंक",
    result:"परिणाम", monthlyEmi:"मासिक EMI", totalPay:"कुल भुगतान", totalInterest:"कुल ब्याज", yourAge:"आपकी उम्र", yearsWord:"साल", monthsWord:"महीने", daysWord:"दिन",
    adminTitle: "एडमिन लॉगिन", adminDashTitle: "एडमिन डैशबोर्ड",
    adminSetup: "एडमिन setup अभी बाकी है। नया Supabase project बनाकर config.js में URL और anon key डालें और supabase-schema.sql चलाएँ — पूरा तरीका README में है। तब तक वेबसाइट posts.js वाली पोस्ट दिखा रही है और एडमिन लॉगिन बंद है।",
    adminOnly: "यह हिस्सा सिर्फ़ एडमिन के लिए है। पोस्ट जोड़ना, edit और delete सिर्फ़ एडमिन लॉगिन से होगा।",
    adminEmail: "Email", adminPassword: "Password", adminLogin: "लॉगिन करें", adminLogout: "लॉगआउट",
    adminNotAdmin: "यह email एडमिन सूची में नहीं है, इसलिए डैशबोर्ड नहीं खुला।",
    adminLoginFail: "लॉगिन नहीं हुआ। Email/password जाँचकर दोबारा कोशिश करें।",
    adminLoading: "लोड हो रहा है…",
    statTotalPosts: "कुल पोस्ट", statViewsToday: "आज के views", statViewsTotal: "कुल views", statDrafts: "Draft पोस्ट",
    adminNewPost: "➕ नई पोस्ट", adminEditPost: "पोस्ट edit करें", adminSavePost: "पोस्ट save करें", adminCancel: "Cancel",
    adminEdit: "Edit", adminDelete: "Delete", adminPublished: "Published (सबको दिखे)", adminDraft: "Draft (सिर्फ़ एडमिन को दिखे)",
    adminDeleteConfirm: "यह पोस्ट हमेशा के लिए delete हो जाएगी। पक्का delete करें?",
    adminSaved: "पोस्ट save हो गई ✓", adminDeleted: "पोस्ट delete हो गई ✓",
    adminCatCounts: "Category-wise पोस्ट", adminPostList: "सारी पोस्ट",
    adminViewsNote: "Views हर page खुलने पर गिने जाते हैं।",
    adminSlug: "Post ID / link नाम (English, छोटे अक्षर, - से)", adminDate: "तारीख़",
    adminFields: { titleHi:"शीर्षक (Hindi)", titleEn:"शीर्षक (English)", category:"श्रेणी", excerptHi:"छोटा सार (Hindi)", excerptEn:"छोटा सार (English)", bodyHi:"पूरी जानकारी (Hindi, HTML चलेगा)", bodyEn:"पूरी जानकारी (English, HTML चलेगा)", tags:"Tags (comma से अलग)", officialName:"आधिकारिक site का नाम", officialUrl:"आधिकारिक site का link" }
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
    botNotFound: "Sorry, I do not have confirmed information on that, and I will not guess. You can ask about: PM Kisan, Ayushman, ration card, Aadhaar, PAN, voter ID, UP Police recruitment, NREGA, PPF, Udyam, pension, scholarship, loan safety. Or try the search above.",
    botOpen: "Open post", botOfficial: "Official site",
    botThanks: "Thank you! Ask me anything else.",
    botHelloReply: "Hello! How can I help? Type a scheme, job or document you need.",
    menuHome:"Home", menuKaam:"Govt Work", menuNaukri:"Jobs", menuYojana:"Schemes", menuFinance:"Finance", menuRajya:"State-wise", menuTools:"Free Tools",
    bigKaam:"✓ All Govt Work", bigYojana:"✓ New Govt Schemes", bigNaukri:"✓ All Govt Jobs", bigRajya:"✓ State-wise Govt Work",
    liveNow:"LIVE NOW", chooseState:"Choose your state", allIndia:"All India information",
    latestArticles:"Latest Articles & Schemes 👇", jobAlert:"Job Alert 👇",
    lastDateAlert:"Last Date Alert", formApplying:"Forms Open", upcomingJobs:"Upcoming Jobs",
    colJobs:"Latest Jobs", colGovt:"Govt Scheme", colWomen:"Women Scheme", colFarmer:"Farmer Scheme",
    latestJobsSchemes:"Latest Jobs & Schemes 👇", viewAll:"View all →",
    infoBoxes:{posts:"Total Posts",salary:"Salary",qualification:"Qualification",lastDate:"Last Date"},
    impDates:"Important Dates", appFee:"Application Fee", vacancyDetail:"Vacancy Details",
    officialCheck:"Check on the official site", dateRows:["Application starts","Last date","Exam / next stage"],
    feeRows:["General / OBC / EWS","SC / ST / PwBD","Payment mode: Online (see official site)"],
    vacancyRows:["Post name","Details"], jobType:"Job type", jobPlace:"Job location",
    stateTitle:"State-wise Govt Work", stateSub:"Choose your state — state information is shown along with all-India information.",
    toolsTitle:"Free Tools", toolsSub:"EMI, age and percentage — calculate here, free.",
    emiTitle:"EMI Calculator", loanAmt:"Loan amount (₹)", interest:"Interest rate (% per year)", years:"Time (years)", calc:"Calculate",
    ageTitle:"Age Calculator", dob:"Date of birth", pctTitle:"Percentage Calculator", obtained:"Marks obtained", totalMarks:"Total marks",
    result:"Result", monthlyEmi:"Monthly EMI", totalPay:"Total payment", totalInterest:"Total interest", yourAge:"Your age", yearsWord:"years", monthsWord:"months", daysWord:"days",
    adminTitle: "Admin Login", adminDashTitle: "Admin Dashboard",
    adminSetup: "Admin setup is not finished yet. Create a new Supabase project, put its URL and anon key in config.js and run supabase-schema.sql — full steps are in the README. Until then the website shows the posts.js posts and admin login stays off.",
    adminOnly: "This area is for the admin only. Adding, editing and deleting posts requires admin login.",
    adminEmail: "Email", adminPassword: "Password", adminLogin: "Log in", adminLogout: "Log out",
    adminNotAdmin: "This email is not on the admin list, so the dashboard did not open.",
    adminLoginFail: "Login failed. Check the email and password and try again.",
    adminLoading: "Loading…",
    statTotalPosts: "Total posts", statViewsToday: "Views today", statViewsTotal: "Total views", statDrafts: "Draft posts",
    adminNewPost: "➕ New post", adminEditPost: "Edit post", adminSavePost: "Save post", adminCancel: "Cancel",
    adminEdit: "Edit", adminDelete: "Delete", adminPublished: "Published (visible to everyone)", adminDraft: "Draft (admin only)",
    adminDeleteConfirm: "This post will be deleted permanently. Delete it for sure?",
    adminSaved: "Post saved ✓", adminDeleted: "Post deleted ✓",
    adminCatCounts: "Posts by category", adminPostList: "All posts",
    adminViewsNote: "Views are counted each time a page opens.",
    adminSlug: "Post ID / link name (English, lowercase, with -)", adminDate: "Date",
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
let dbPosts = null;      // null = database nahi mila, array = database se aayi post
let adminUser = null;    // login admin (null = visitor)
function allPosts() {
  if (dbPosts && dbPosts.length) {
    // Database wali post pehle (admin edit wahi dikhe), posts.js wali baaki post
    // bhi dikhti rahein taaki ek admin post aane se saari post gayab na hon.
    const db = dbPosts.filter(p => p.is_published !== false || adminUser);
    const ids = new Set(db.map(p => p.id));
    return db.concat((window.SITE_POSTS || []).filter(p => !ids.has(p.id)).slice().reverse())
      .slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  }
  // Database na mile to posts.js wali post (+ is browser ki purani local post)
  const local = store.get("localPosts", []);
  const base = window.SITE_POSTS || [];
  const ids = new Set(local.map(p => p.id));
  return local.concat(base.filter(p => !ids.has(p.id)).slice().reverse())
    .slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
}
const postById = id => allPosts().find(p => p.id === id);
function postColumn(p) {
  if (p.column) return p.column;
  if (p.category === "naukri") return "jobs";
  if (p.category === "mahila") return "women";
  if (p.category === "kisan") return "farmer";
  const tags = (p.tags || []).join(" ").toLowerCase();
  if (/mahila|women|beti|garbhavati/.test(tags)) return "women";
  if (/kisan|farmer|fasal/.test(tags)) return "farmer";
  return "govt";
}
const STATES = [
  ["up", "उत्तर प्रदेश", "Uttar Pradesh"], ["bihar", "बिहार", "Bihar"],
  ["mp", "मध्य प्रदेश", "Madhya Pradesh"], ["rajasthan", "राजस्थान", "Rajasthan"],
  ["delhi", "दिल्ली", "Delhi"], ["maharashtra", "महाराष्ट्र", "Maharashtra"],
  ["jharkhand", "झारखंड", "Jharkhand"],
  ["all", "पूरे भारत", "All India"]
];
const stateName = code => { const st = STATES.find(x => x[0] === code); return st ? st[lang === "hi" ? 1 : 2] : code; };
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
  return `<article class="post-card" data-cat="${esc(p.category)}">
    <div class="post-meta"><span class="badge" data-cat="${esc(p.category)}">${c ? esc(c.icon + " " + c[lang]) : ""}</span><span class="post-date">📅 ${esc(fmtDate(p.date))}</span></div>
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
    `<button type="button" class="chip ${active === i.id ? "active" : ""}" data-chip="${esc(i.id)}" data-cat="${esc(i.id)}">${esc(i.label)}</button>`).join("")}</div>`;
}

const OFFICIAL = [
  ["PM Kisan", "pmkisan.gov.in", "https://pmkisan.gov.in"],
  ["Ayushman Bharat", "beneficiary.nha.gov.in", "https://beneficiary.nha.gov.in"],
  ["Aadhaar (UIDAI)", "myaadhaar.uidai.gov.in", "https://myaadhaar.uidai.gov.in"],
  ["PAN / Income Tax", "incometax.gov.in", "https://www.incometax.gov.in"],
  ["UP Police Bharti", "uppbpb.gov.in", "https://uppbpb.gov.in"],
  ["Voter ID (ECI)", "voters.eci.gov.in", "https://voters.eci.gov.in"]
];

let liveClockTimer = null;
function tickLiveClock() {
  const el = $("#liveClock");
  if (!el) return;
  const now = new Date();
  const datePart = now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();
  const timePart = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).toUpperCase();
  const dayPart = now.toLocaleDateString("en-IN", { weekday: "short" });
  el.textContent = datePart + "  " + timePart + "  " + dayPart;
}
function columnList(col, posts) {
  const list = posts.filter(p => postColumn(p) === col).slice(0, 6);
  return list.length ? list.map(p =>
    `<a class="col-item" href="#/post/${esc(p.id)}"><span>${esc(p.title[lang])}</span><small>📅 ${esc(fmtDate(p.date))}</small></a>`).join("")
    : `<div class="col-item muted">${esc(t().noResult)}</div>`;
}
function renderHome(activeCat) {
  const posts = allPosts();
  const tickerPosts = posts.slice(0, 8);
  const articleColors = ["#1e3a8a", "#c026d3", "#b91c1c", "#ea580c", "#dc2626", "#15803d", "#db2777", "#0284c7"];
  $("#app").innerHTML = `
    <section class="hero hero-compact">
      <h1>${esc(t().heroTitle)}</h1>
      <p>${esc(t().heroSub)}</p>
      <div class="hero-stats">
        <div><b>${posts.length}+</b><small>${esc(t().statPosts)}</small></div>
        <div><b>${cats().length}</b><small>${esc(t().statCats)}</small></div>
        <div><b>₹0</b><small>${esc(t().statFree)}</small></div>
      </div>
    </section>

    <nav class="big-btns" aria-label="${lang === "hi" ? "Jaldi link" : "Quick links"}">
      <a href="#/category/documents">${esc(t().bigKaam)}</a>
      <a href="#/category/yojana">${esc(t().bigYojana)}</a>
      <a href="#/category/naukri">${esc(t().bigNaukri)}</a>
      <a href="#/state">${esc(t().bigRajya)}</a>
    </nav>

    <div class="live-bar">
      <span class="live-brand">SARKARI JANKARI</span>
      <span class="live-now">${esc(t().liveNow)} <i class="live-dot"></i></span>
      <span class="live-clock" id="liveClock"></span>
    </div>
    <div class="home-search-row">
      <label class="state-select">📍
        <select id="homeState" aria-label="${esc(t().chooseState)}">
          <option value="">${esc(t().chooseState)}</option>
          ${STATES.map(st => `<option value="${esc(st[0])}">${esc(st[lang === "hi" ? 1 : 2])}</option>`).join("")}
        </select>
      </label>
      <form class="search-box home-search" id="heroSearch">
        <input id="heroSearchInput" type="search" placeholder="${esc(t().searchPh)}" aria-label="${esc(t().searchBtn)}">
        <button type="submit">🔍 ${esc(t().searchBtn)}</button>
      </form>
    </div>

    <div class="ticker" aria-label="${lang === "hi" ? "Taaza jaankari" : "Latest updates"}"><div class="ticker-track">
      ${tickerPosts.concat(tickerPosts).map(p => `<a href="#/post/${esc(p.id)}">🔔 ${esc(p.title[lang])}</a>`).join("")}
    </div></div>

    <h2 class="band-title">${esc(t().latestArticles)}</h2>
    <div class="article-boxes">
      ${posts.slice(0, 8).map((p, i) => `<a href="#/post/${esc(p.id)}" style="background:linear-gradient(135deg,${articleColors[i % articleColors.length]},${articleColors[(i + 3) % articleColors.length]})">${esc(p.title[lang])}</a>`).join("")}
    </div>

    <h2 class="band-title">${esc(t().jobAlert)}</h2>
    <div class="job-alert-btns">
      <a class="ja-red" href="#/job-alert/last-date">${esc(t().lastDateAlert)}</a>
      <a class="ja-green" href="#/job-alert/form-open">${esc(t().formApplying)}</a>
      <a class="ja-blue" href="#/job-alert/upcoming">${esc(t().upcomingJobs)}</a>
    </div>

    <h2 class="band-title">${esc(t().latestJobsSchemes)}</h2>
    <div class="four-cols">
      <section class="info-col"><h3>${esc(t().colJobs)}</h3>${columnList("jobs", posts)}<a class="col-more" href="#/category/naukri">${esc(t().viewAll)}</a></section>
      <section class="info-col"><h3>${esc(t().colGovt)}</h3>${columnList("govt", posts)}<a class="col-more" href="#/category/yojana">${esc(t().viewAll)}</a></section>
      <section class="info-col"><h3>${esc(t().colWomen)}</h3>${columnList("women", posts)}<a class="col-more" href="#/category/mahila">${esc(t().viewAll)}</a></section>
      <section class="info-col"><h3>${esc(t().colFarmer)}</h3>${columnList("farmer", posts)}<a class="col-more" href="#/category/kisan">${esc(t().viewAll)}</a></section>
    </div>

    <h2 class="section-title">${esc(t().categories)}</h2>
    <div class="cat-grid">
      ${cats().map(c => `<a class="cat-card" data-cat="${esc(c.id)}" href="#/category/${esc(c.id)}">
        <span class="icon">${esc(c.icon)}</span><b>${esc(c[lang])}</b>
        <small>${esc(lang === "hi" ? c.hiDesc : c.enDesc)}</small>
        <span class="count">${posts.filter(p => p.category === c.id).length} ${esc(t().postsWord)}</span>
      </a>`).join("")}
    </div>

    <h2 class="section-title">${esc(t().latest)}</h2>
    ${chips(activeCat || "all")}
    <div id="postList">${grid(!activeCat || activeCat === "all" ? posts.slice(0, 9) : posts.filter(p => p.category === activeCat))}</div>

    <h2 class="section-title">${esc(t().officialLinks)}</h2>
    <div class="official-strip">
      ${OFFICIAL.map(o => `<a href="${esc(o[2])}" target="_blank" rel="noopener">${esc(o[0])}<small>${esc(o[1])} ↗</small></a>`).join("")}
    </div>`;
  tickLiveClock();
  if (liveClockTimer) clearInterval(liveClockTimer);
  liveClockTimer = setInterval(tickLiveClock, 1000);
  $("#homeState").addEventListener("change", e => {
    if (e.target.value) location.hash = "#/state/" + e.target.value;
  });
  $("#heroSearch").addEventListener("submit", e => {
    e.preventDefault();
    const q = $("#heroSearchInput").value.trim();
    if (q) location.hash = "#/search/" + encodeURIComponent(q);
  });
  bindChips();
  bindBookmarks();
}

function renderJobAlert(kind) {
  const titles = { "last-date": t().lastDateAlert, "form-open": t().formApplying, "upcoming": t().upcomingJobs };
  const posts = allPosts().filter(p => p.category === "naukri" && (p.tags || []).includes(kind));
  $("#app").innerHTML = `
    <a class="back-link" href="#/">${esc(t().back)}</a>
    <h2 class="band-title">🔔 ${esc(titles[kind] || t().jobAlert)}</h2>
    <div class="job-alert-btns">
      <a class="ja-red" href="#/job-alert/last-date">${esc(t().lastDateAlert)}</a>
      <a class="ja-green" href="#/job-alert/form-open">${esc(t().formApplying)}</a>
      <a class="ja-blue" href="#/job-alert/upcoming">${esc(t().upcomingJobs)}</a>
    </div>
    ${grid(posts)}`;
  bindBookmarks();
  document.title = (titles[kind] || "Job Alert") + " — Sarkari Jankari";
}

function renderState(code) {
  if (code && !STATES.some(st => st[0] === code)) code = null;
  if (!code) {
    $("#app").innerHTML = `
      <a class="back-link" href="#/">${esc(t().back)}</a>
      <h2 class="band-title">📍 ${esc(t().stateTitle)}</h2>
      <p class="muted state-sub">${esc(t().stateSub)}</p>
      <div class="state-grid">
        ${STATES.map(st => `<a href="#/state/${esc(st[0])}">📍 ${esc(st[lang === "hi" ? 1 : 2])}</a>`).join("")}
      </div>`;
    document.title = t().stateTitle + " — Sarkari Jankari";
    return;
  }
  const posts = allPosts().filter(p => !p.state || p.state === "all" || p.state === code);
  const own = allPosts().filter(p => p.state === code);
  $("#app").innerHTML = `
    <a class="back-link" href="#/state">${esc(t().back)}</a>
    <h2 class="band-title">📍 ${esc(stateName(code))} — ${esc(t().stateTitle)}</h2>
    <p class="muted state-sub">${own.length ? "" : esc(t().allIndia) + " · "}${posts.length} ${esc(t().postsWord)}</p>
    ${grid(posts)}`;
  bindBookmarks();
  document.title = stateName(code) + " — Sarkari Jankari";
}

function renderTools() {
  $("#app").innerHTML = `
    <a class="back-link" href="#/">${esc(t().back)}</a>
    <h2 class="band-title">🧮 ${esc(t().toolsTitle)}</h2>
    <p class="muted state-sub">${esc(t().toolsSub)}</p>
    <div class="tools-grid">
      <section class="tool-card"><h3>💰 ${esc(t().emiTitle)}</h3>
        <label>${esc(t().loanAmt)}<input id="emiAmt" type="number" min="0" value="100000"></label>
        <label>${esc(t().interest)}<input id="emiRate" type="number" min="0" step="0.1" value="12"></label>
        <label>${esc(t().years)}<input id="emiYears" type="number" min="0" step="0.5" value="3"></label>
        <button type="button" class="btn primary" id="emiBtn">${esc(t().calc)}</button>
        <p class="tool-result" id="emiResult"></p>
      </section>
      <section class="tool-card"><h3>🎂 ${esc(t().ageTitle)}</h3>
        <label>${esc(t().dob)}<input id="ageDob" type="date"></label>
        <button type="button" class="btn primary" id="ageBtn">${esc(t().calc)}</button>
        <p class="tool-result" id="ageResult"></p>
      </section>
      <section class="tool-card"><h3>📊 ${esc(t().pctTitle)}</h3>
        <label>${esc(t().obtained)}<input id="pctGot" type="number" min="0" value="334"></label>
        <label>${esc(t().totalMarks)}<input id="pctTotal" type="number" min="1" value="500"></label>
        <button type="button" class="btn primary" id="pctBtn">${esc(t().calc)}</button>
        <p class="tool-result" id="pctResult"></p>
      </section>
    </div>`;
  const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
  $("#emiBtn").addEventListener("click", () => {
    const P = parseFloat($("#emiAmt").value) || 0, annual = parseFloat($("#emiRate").value) || 0;
    const months = Math.round((parseFloat($("#emiYears").value) || 0) * 12);
    if (!(P > 0) || !(months > 0) || annual < 0) { $("#emiResult").textContent = "—"; return; }
    const r = annual / 1200;
    const emi = r ? P * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1) : P / months;
    $("#emiResult").innerHTML = esc(t().monthlyEmi) + ": <b>" + inr(emi) + "</b><br>" +
      esc(t().totalPay) + ": <b>" + inr(emi * months) + "</b><br>" +
      esc(t().totalInterest) + ": <b>" + inr(emi * months - P) + "</b>";
  });
  $("#ageBtn").addEventListener("click", () => {
    const v = $("#ageDob").value;
    if (!v) { $("#ageResult").textContent = "—"; return; }
    const dob = new Date(v + "T00:00:00"), now = new Date();
    if (isNaN(dob) || dob > now) { $("#ageResult").textContent = "—"; return; }
    let y = now.getFullYear() - dob.getFullYear(), m = now.getMonth() - dob.getMonth(), d = now.getDate() - dob.getDate();
    if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    $("#ageResult").innerHTML = esc(t().yourAge) + ": <b>" + y + " " + esc(t().yearsWord) + ", " + m + " " + esc(t().monthsWord) + ", " + d + " " + esc(t().daysWord) + "</b>";
  });
  $("#pctBtn").addEventListener("click", () => {
    const got = parseFloat($("#pctGot").value) || 0, total = parseFloat($("#pctTotal").value) || 0;
    $("#pctResult").innerHTML = (total > 0 && got >= 0) ? esc(t().result) + ": <b>" + (got / total * 100).toFixed(2) + "%</b>" : "—";
  });
  document.title = t().toolsTitle + " — Sarkari Jankari";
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
      <div class="post-meta"><span class="badge" data-cat="${esc(p.category)}">${c ? esc(c.icon + " " + c[lang]) : ""}</span><span class="post-date">📅 ${esc(fmtDate(p.date))}</span></div>
      <h1>${esc(p.title[lang])}</h1>
      <p class="muted">${esc(p.excerpt[lang])}</p>
      <div class="post-body">${p.body[lang]}</div>
      ${p.category === "naukri" ? (() => {
        const j = p.jobInfo || {};
        const chk = t().officialCheck;
        const box = (cls, val, label) => `<div class="info-box ${cls}"><b>${esc(val || chk)}</b><small>${esc(label)}</small></div>`;
        return `<div class="info-boxes">
          ${box("ib-blue", j.posts, t().infoBoxes.posts)}
          ${box("ib-green", j.salary, t().infoBoxes.salary)}
          ${box("ib-orange", j.qualification, t().infoBoxes.qualification)}
          ${box("ib-purple", j.lastDate, t().infoBoxes.lastDate)}
        </div>
        <div class="job-tables">
          <section class="job-table-card"><h3 class="jt-blue">${esc(t().impDates)}</h3>
            <table class="info-table"><tbody>
              ${t().dateRows.map((r, i) => `<tr><td>${i === 1 ? "<b>" + esc(r) + "</b>" : esc(r)}</td><td>${esc((j.dates && j.dates[i]) || (i === 1 ? (j.lastDate || chk) : chk))}</td></tr>`).join("")}
            </tbody></table>
          </section>
          <section class="job-table-card"><h3 class="jt-green">${esc(t().appFee)}</h3>
            <table class="info-table"><tbody>
              ${t().feeRows.map((r, i) => `<tr><td>${esc(r)}</td><td>${esc((j.fees && j.fees[i]) || (i < 2 ? chk : ""))}</td></tr>`).join("")}
            </tbody></table>
          </section>
        </div>
        <h3 class="table-heading">${esc(t().vacancyDetail)}</h3>
        <table class="info-table vacancy-table">
          <thead><tr><th>${esc(t().vacancyRows[0])}</th><th>${esc(t().vacancyRows[1])}</th></tr></thead>
          <tbody>
            <tr><td>${esc(p.title[lang])}</td><td>${esc(j.posts || chk)}</td></tr>
            <tr><td><b>${esc(t().infoBoxes.posts)}</b></td><td><b>${esc(j.posts || chk)}</b></td></tr>
          </tbody>
        </table>
        <p class="job-meta-line"><b>${esc(t().jobType)}:</b> ${esc(j.jobType || chk)}<br>
        <b>${esc(t().jobPlace)}:</b> ${esc(j.place || (p.state && p.state !== "all" ? stateName(p.state) : t().allIndia))}</p>`;
      })() : ""}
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
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", p.excerpt[lang]);
  const setMeta = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute("content", val); };
  setMeta('meta[property="og:title"]', p.title[lang] + " — Sarkari Jankari");
  setMeta('meta[property="og:description"]', p.excerpt[lang]);
  setMeta('meta[property="og:url"]', url);
  setMeta('meta[name="twitter:title"]', p.title[lang] + " — Sarkari Jankari");
  setMeta('meta[name="twitter:description"]', p.excerpt[lang]);
  setMeta('meta[property="og:type"]', "article");
  const canon = document.querySelector('link[rel="canonical"]');
  if (canon) canon.setAttribute("href", url);
  window.scrollTo(0, 0);
}

let lastTrackedHash = null;
/* ---------- Router ---------- */
function route() {
  const hash = location.hash || "#/";
  document.title = "Sarkari Jankari — सरकारी योजना, नौकरी, दस्तावेज़ और लोन जानकारी";
  const md0 = document.querySelector('meta[name="description"]');
  if (md0) md0.setAttribute("content", t().heroSub);
  const setMeta0 = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute("content", val); };
  setMeta0('meta[property="og:title"]', "Sarkari Jankari — सरकारी योजना, नौकरी और दस्तावेज़");
  setMeta0('meta[property="og:description"]', t().heroSub);
  setMeta0('meta[property="og:type"]', "website");
  setMeta0('meta[property="og:url"]', "https://sarkari-jaankari-website.vercel.app/");
  setMeta0('meta[name="twitter:title"]', "Sarkari Jankari — सरकारी योजना, नौकरी और दस्तावेज़");
  setMeta0('meta[name="twitter:description"]', t().heroSub);
  const canon0 = document.querySelector('link[rel="canonical"]');
  if (canon0) canon0.setAttribute("href", "https://sarkari-jaankari-website.vercel.app/");
  const parts = hash.replace(/^#\//, "").split("/");
  if (parts[0] === "post" && parts[1]) renderPost(decodeURIComponent(parts[1]));
  else if (parts[0] === "category" && parts[1]) renderCategory(decodeURIComponent(parts[1]));
  else if (parts[0] === "search" && parts[1]) renderSearch(decodeURIComponent(parts.slice(1).join("/")));
  else if (parts[0] === "saved") renderSaved();
  else if (parts[0] === "job-alert" && parts[1]) renderJobAlert(decodeURIComponent(parts[1]));
  else if (parts[0] === "state") renderState(parts[1] ? decodeURIComponent(parts[1]) : null);
  else if (parts[0] === "tools") renderTools();
  else if (parts[0] === "admin") { renderHome("all"); openAdmin(); }
  else renderHome("all");
  renderNav(hash);
  if (hash !== lastTrackedHash) { lastTrackedHash = hash; trackView(hash); }
}
function renderNav(hash) {
  const items = [
    { href: "#/", label: t().menuHome },
    { href: "#/category/documents", label: t().menuKaam + " ▾" },
    { href: "#/category/naukri", label: t().menuNaukri + " ▾" },
    { href: "#/category/yojana", label: t().menuYojana + " ▾" },
    { href: "#/category/finance", label: t().menuFinance + " ▾" },
    { href: "#/state", label: t().menuRajya + " ▾" },
    { href: "#/tools", label: t().menuTools + " ▾" },
    { href: "#/saved", label: "★ " + t().saved }
  ];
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
const skipLink = document.querySelector(".skip-link");
if (skipLink) skipLink.addEventListener("click", e => {
  e.preventDefault();
  const main = $("#app");
  if (main) { main.focus({ preventScroll: true }); main.scrollIntoView(); }
});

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
    if (l.postId) a.addEventListener("click", () => setPanel(chatBox, false));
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
  const open = !panelOpen(chatBox);
  setPanel(chatBox, open);
  if (open && !chatStarted) { chatStarted = true; addMsg(t().botHello, "bot"); }
  if (open) $("#chatInput").focus();
});
$("#chatClose").addEventListener("click", () => setPanel(chatBox, false));
document.addEventListener("keydown", e => { if (e.key === "Escape") { setPanel(chatBox, false); setPanel($("#adminBox"), false); } });
$("#chatForm").addEventListener("submit", e => {
  e.preventDefault();
  const v = $("#chatInput").value;
  $("#chatInput").value = "";
  askBot(v);
});

/* ---------- Supabase: posts, admin login, traffic ---------- */
const CFG = window.SITE_CONFIG || {};
const supaConfigured = !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY &&
  !String(CFG.SUPABASE_URL).includes("YOUR-") &&
  !String(CFG.SUPABASE_ANON_KEY).includes("YOUR-"));
let sb = null, sbReady = null;
function loadSupabase() {
  if (sbReady) return sbReady;
  sbReady = new Promise(resolve => {
    if (!supaConfigured) return resolve(null);
    // Library peeche se load hoti hai taaki slow network par page na atke
    const el = document.createElement("script");
    el.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
    el.async = true;
    const timer = setTimeout(() => resolve(null), 6000);
    el.onload = () => {
      clearTimeout(timer);
      try { sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY); resolve(sb); }
      catch (e) { resolve(null); }
    };
    el.onerror = () => { clearTimeout(timer); resolve(null); };
    document.head.appendChild(el);
  });
  return sbReady;
}
const mapDbPost = r => ({
  id: r.id, category: r.category, date: String(r.date || "").slice(0, 10),
  title: { hi: r.title_hi || "", en: r.title_en || "" },
  excerpt: { hi: r.excerpt_hi || "", en: r.excerpt_en || "" },
  body: { hi: r.body_hi || "", en: r.body_en || "" },
  tags: r.tags || [],
  official: { name: r.official_name || "", url: r.official_url || "" },
  is_published: r.is_published !== false
});
async function fetchDbPosts() {
  const client = await loadSupabase();
  if (!client) return false;
  try {
    const { data, error } = await client.from("posts").select("*").order("date", { ascending: false });
    if (error || !data) return false;
    dbPosts = data.map(mapDbPost);
    return true;
  } catch (e) { return false; }
}
async function trackView(hash) {
  if (!hash || hash.startsWith("#/admin")) return;
  const client = await loadSupabase();
  if (!client) return;
  const postId = hash.startsWith("#/post/") ? decodeURIComponent(hash.slice(7)) : null;
  try { await client.from("page_views").insert({ path: hash, post_id: postId }); } catch (e) {}
}
async function verifyAdmin(client, user) {
  if (!user || !user.email) return false;
  try {
    const { data, error } = await client.from("admin_users").select("email").ilike("email", user.email);
    return !error && data && data.length > 0;
  } catch (e) { return false; }
}
async function checkSession() {
  const client = await loadSupabase();
  if (!client) return;
  try {
    const { data } = await client.auth.getSession();
    const user = data && data.session && data.session.user;
    if (user && await verifyAdmin(client, user)) {
      adminUser = user;
      await fetchDbPosts();   // ab draft post bhi aayengi
      applyAdminLabels();
      route();
    }
  } catch (e) {}
}

/* ---------- Admin login + dashboard (sirf admin) ---------- */
const adminBox = $("#adminBox");
let editingId = null;      // null = nayi post, warna edit ho rahi post ki id
let adminFormOpen = false;

function applyAdminLabels() {
  $("#adminTitle").textContent = adminUser ? t().adminDashTitle : t().adminTitle;
  $("#adminOpen").textContent = adminUser ? t().adminDashTitle : t().adminTitle;
  if (panelOpen(adminBox) && !adminFormOpen) renderAdmin();
}
function openAdmin() {
  setPanel(adminBox, true);
  applyAdminLabels();
  renderAdmin();
}
$("#adminOpen").addEventListener("click", openAdmin);
$("#adminClose").addEventListener("click", () => { setPanel(adminBox, false); adminFormOpen = false; });

function renderAdmin() {
  const body = $("#adminBody");
  $("#adminTitle").textContent = adminUser ? t().adminDashTitle : t().adminTitle;
  if (!supaConfigured) {
    body.innerHTML = `<p class="notice">⚠️ ${esc(t().adminSetup)}</p>`;
    return;
  }
  if (!adminUser) {
    body.innerHTML = `
      <p class="muted">${esc(t().adminOnly)}</p>
      <form id="adminLoginForm">
        <label>${esc(t().adminEmail)}<input name="email" type="email" required autocomplete="username"></label>
        <label>${esc(t().adminPassword)}<input name="password" type="password" required autocomplete="current-password"></label>
        <p class="admin-error" id="adminLoginError" hidden></p>
        <div class="admin-actions"><button type="submit" class="btn primary">🔐 ${esc(t().adminLogin)}</button></div>
      </form>`;
    $("#adminLoginForm").addEventListener("submit", async e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const errBox = $("#adminLoginError");
      errBox.hidden = true;
      const client = await loadSupabase();
      if (!client) { errBox.textContent = t().adminLoginFail; errBox.hidden = false; return; }
      const { data, error } = await client.auth.signInWithPassword({
        email: String(f.get("email")).trim(), password: String(f.get("password"))
      });
      if (error || !data.user) { errBox.textContent = t().adminLoginFail; errBox.hidden = false; return; }
      if (!await verifyAdmin(client, data.user)) {
        await client.auth.signOut();
        errBox.textContent = t().adminNotAdmin; errBox.hidden = false; return;
      }
      adminUser = data.user;
      await fetchDbPosts();
      applyAdminLabels(); renderAdmin(); route();
    });
    return;
  }
  renderDashboard();
}

async function renderDashboard() {
  const body = $("#adminBody");
  body.innerHTML = `<p class="muted">${esc(t().adminLoading)}</p>`;
  await fetchDbPosts();
  const posts = dbPosts || [];
  let viewsToday = "—", viewsTotal = "—";
  const client = await loadSupabase();
  if (client) {
    try {
      const total = await client.from("page_views").select("*", { count: "exact", head: true });
      if (!total.error && total.count != null) viewsTotal = total.count;
      const start = new Date(); start.setHours(0, 0, 0, 0);
      const today = await client.from("page_views").select("*", { count: "exact", head: true })
        .gte("viewed_at", start.toISOString());
      if (!today.error && today.count != null) viewsToday = today.count;
    } catch (e) {}
  }
  const drafts = posts.filter(p => p.is_published === false).length;
  body.innerHTML = `
    <div class="admin-top">
      <span class="muted">👤 ${esc(adminUser.email)}</span>
      <button type="button" class="btn" id="adminLogoutBtn">${esc(t().adminLogout)}</button>
    </div>
    <div class="admin-stats">
      <div><b>${posts.length}</b><small>${esc(t().statTotalPosts)}</small></div>
      <div><b>${drafts}</b><small>${esc(t().statDrafts)}</small></div>
      <div><b>${esc(viewsToday)}</b><small>${esc(t().statViewsToday)}</small></div>
      <div><b>${esc(viewsTotal)}</b><small>${esc(t().statViewsTotal)}</small></div>
    </div>
    <p class="muted admin-note">${esc(t().adminViewsNote)}</p>
    <h3>${esc(t().adminCatCounts)}</h3>
    <div class="admin-cat-counts">
      ${cats().map(c => `<span>${esc(c.icon + " " + c[lang])}: <b>${posts.filter(p => p.category === c.id).length}</b></span>`).join("")}
    </div>
    <div class="admin-actions">
      <button type="button" class="btn primary" id="adminNewBtn">${esc(t().adminNewPost)}</button>
    </div>
    <div id="adminFormWrap"></div>
    <h3>${esc(t().adminPostList)} (${posts.length})</h3>
    <div id="adminPostList">
      ${posts.map(p => {
        const c = catById(p.category);
        return `<div class="admin-item">
          <span><b>${esc(p.title[lang] || p.title.en || p.id)}</b><br>
          <small class="muted">${c ? esc(c.icon + " " + c[lang]) : esc(p.category)} · ${esc(fmtDate(p.date))} · ${p.is_published === false ? "📝 " + esc(t().adminDraft) : "✅ " + esc(t().adminPublished)}</small></span>
          <button type="button" class="btn" data-edit="${esc(p.id)}">✏️ ${esc(t().adminEdit)}</button>
          <button type="button" class="btn danger" data-del="${esc(p.id)}">🗑️ ${esc(t().adminDelete)}</button>
        </div>`;
      }).join("")}
    </div>`;
  $("#adminLogoutBtn").addEventListener("click", async () => {
    const c = await loadSupabase();
    if (c) { try { await c.auth.signOut(); } catch (e) {} }
    adminUser = null; editingId = null; adminFormOpen = false;
    await fetchDbPosts();
    applyAdminLabels(); renderAdmin(); route();
  });
  $("#adminNewBtn").addEventListener("click", () => showPostForm(null));
  body.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () =>
    showPostForm(posts.find(p => p.id === b.getAttribute("data-edit")))));
  body.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", async () => {
    if (!confirm(t().adminDeleteConfirm)) return;
    const c = await loadSupabase();
    if (!c) return;
    const { error } = await c.from("posts").delete().eq("id", b.getAttribute("data-del"));
    if (error) { alert(error.message); return; }
    alert(t().adminDeleted);
    await fetchDbPosts(); renderDashboard(); route();
  }));
}

function showPostForm(post) {
  editingId = post ? post.id : null;
  adminFormOpen = true;
  const f = t().adminFields;
  const v = (a, b) => esc(post ? (post[a] && post[a][b]) || "" : "");
  $("#adminFormWrap").innerHTML = `
    <h3>${esc(post ? t().adminEditPost : t().adminNewPost)}</h3>
    <form id="adminPostForm">
      <label>${esc(t().adminSlug)}<input name="slug" value="${esc(post ? post.id : "")}" ${post ? "readonly" : ""} placeholder="pm-kisan-nayi-jaankari"></label>
      <label>${esc(f.titleHi)}<input name="titleHi" required value="${v("title", "hi")}"></label>
      <label>${esc(f.titleEn)}<input name="titleEn" required value="${v("title", "en")}"></label>
      <label>${esc(f.category)}<select name="category">
        ${cats().map(c => `<option value="${esc(c.id)}" ${post && post.category === c.id ? "selected" : ""}>${esc(c.icon + " " + c[lang])}</option>`).join("")}
      </select></label>
      <label>${esc(t().adminDate)}<input name="date" type="date" value="${esc(post ? post.date : new Date().toISOString().slice(0, 10))}"></label>
      <label>${esc(f.excerptHi)}<textarea name="excerptHi" rows="2" required>${v("excerpt", "hi")}</textarea></label>
      <label>${esc(f.excerptEn)}<textarea name="excerptEn" rows="2" required>${v("excerpt", "en")}</textarea></label>
      <label>${esc(f.bodyHi)}<textarea name="bodyHi" rows="7" required>${v("body", "hi")}</textarea></label>
      <label>${esc(f.bodyEn)}<textarea name="bodyEn" rows="7" required>${v("body", "en")}</textarea></label>
      <label>${esc(f.tags)}<input name="tags" value="${esc(post ? (post.tags || []).join(", ") : "")}" placeholder="pm kisan, ekyc"></label>
      <label>${esc(f.officialName)}<input name="officialName" value="${esc(post && post.official ? post.official.name : "")}" placeholder="pmkisan.gov.in"></label>
      <label>${esc(f.officialUrl)}<input name="officialUrl" value="${esc(post && post.official ? post.official.url : "")}" placeholder="https://"></label>
      <label class="admin-check"><input type="checkbox" name="isPublished" ${!post || post.is_published !== false ? "checked" : ""}> ${esc(t().adminPublished)}</label>
      <div class="admin-actions">
        <button type="submit" class="btn primary">💾 ${esc(t().adminSavePost)}</button>
        <button type="button" class="btn" id="adminFormCancel">${esc(t().adminCancel)}</button>
      </div>
    </form>`;
  $("#adminFormWrap").scrollIntoView({ behavior: "smooth", block: "start" });
  $("#adminFormCancel").addEventListener("click", () => {
    adminFormOpen = false; editingId = null; $("#adminFormWrap").innerHTML = "";
  });
  $("#adminPostForm").addEventListener("submit", async e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const slug = editingId || norm(fd.get("slug") || fd.get("titleEn")).replace(/\s+/g, "-").slice(0, 80);
    const row = {
      id: slug,
      category: fd.get("category"),
      date: fd.get("date") || new Date().toISOString().slice(0, 10),
      title_hi: fd.get("titleHi"), title_en: fd.get("titleEn"),
      excerpt_hi: fd.get("excerptHi"), excerpt_en: fd.get("excerptEn"),
      body_hi: fd.get("bodyHi"), body_en: fd.get("bodyEn"),
      tags: String(fd.get("tags") || "").split(",").map(x => x.trim()).filter(Boolean),
      official_name: fd.get("officialName") || "",
      official_url: fd.get("officialUrl") || "",
      is_published: fd.get("isPublished") === "on"
    };
    const client = await loadSupabase();
    if (!client || !adminUser) return;
    const res = editingId
      ? await client.from("posts").update(row).eq("id", editingId)
      : await client.from("posts").insert(row);
    if (res.error) { alert(res.error.message); return; }
    adminFormOpen = false; editingId = null;
    alert(t().adminSaved);
    await fetchDbPosts(); renderDashboard(); route();
  });
}

window.addEventListener("hashchange", route);
setPanel(chatBox, false);
setPanel(adminBox, false);
applyChrome();
route();
// Database ki post aate hi page taaza ho jayega; na mile to
// posts.js wali post hi dikhti rahengi. Login session bhi check hoga.
fetchDbPosts().then(ok => { if (ok) route(); });
checkSession();
