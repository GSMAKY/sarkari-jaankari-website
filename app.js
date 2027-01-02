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
/* Sirf http/https link hi chale — javascript:/data: wala link (galti se ya
   import file se aaya ho) click par code nahi chala sakta. ECC security-review. */
// Run 70 (30 Dec 2026): 5,411/7,186 posts ki meta description 165 akshar
// se lambi thi (adhiktam 318) — Google use beech me kaat deta tha.
// Stored content nahi badla; sirf dikhne wali description vaakya/shabd
// seema par ~158 akshar tak chhoti hoti hai. Trim ke baad bhi duplicate
// description 0 (sab 7,186 par test).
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
const safeUrl = u => {
  const s = String(u || "").trim();
  return /^https?:\/\/[^\s"'<>]+$/i.test(s) ? s : "";
};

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
    showMore: "और जानकारी दिखाएँ", showingOf: "दिख रही हैं", backTop: "ऊपर जाएँ",
    listen: "सुनें", stopListen: "रोकें", listenNote: "आवाज़ आपके फ़ोन/ब्राउज़र से आएगी",
    recentSearches: "हाल की खोज", clearRecent: "साफ़ करें", popularSearches: "लोकप्रिय खोज",
    recentViewed: "हाल में देखी गई जानकारी", clearViewed: "सूची साफ़ करें",
    savedCount: "सेव की हुई जानकारी", clearSaved: "सभी हटाएँ",
    clearSavedConfirm: "सभी सेव की हुई जानकारी हटा दें?",
    savedEmpty: "अभी कुछ सेव नहीं है। किसी जानकारी पर ☆ सेव करें दबाएँ, वह यहाँ दिखेगी।",
    searchAgain: "दूसरा शब्द खोजें", clearSearch: "खोज साफ़ करें",
    tocTitle: "इस जानकारी में क्या है", minRead: "मिनट में पढ़ें",
    faqOpenAll: "सभी जवाब खोलें", faqCloseAll: "सभी जवाब बंद करें",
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
    toolsTitle:"फ्री टूल्स", toolsSub:"41 मुफ़्त tool — EMI, SIP, GST, PDF, photo, उम्र, प्रतिशत और बहुत कुछ, बिना किसी शुल्क के।",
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
    showMore: "Show more", showingOf: "showing", backTop: "Back to top",
    listen: "Listen", stopListen: "Stop", listenNote: "Voice comes from your phone/browser",
    recentSearches: "Recent searches", clearRecent: "Clear", popularSearches: "Popular searches",
    recentViewed: "Recently viewed", clearViewed: "Clear list",
    savedCount: "saved items", clearSaved: "Remove all",
    clearSavedConfirm: "Remove all saved items?",
    savedEmpty: "Nothing saved yet. Tap ☆ Save on any post and it will appear here.",
    searchAgain: "Search another word", clearSearch: "Clear search",
    tocTitle: "In this guide", minRead: "min read",
    faqOpenAll: "Open all answers", faqCloseAll: "Close all answers",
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
    toolsTitle:"Free Tools", toolsSub:"41 free tools — EMI, SIP, GST, PDF, photo, age, percentage and more, completely free.",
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

let siteSettings = store.get("siteSettings", {});
let lang = store.get("lang", "hi");
if (lang !== "hi" && lang !== "en") lang = "hi";
const t = () => I18N[lang];
const cats = () => (window.SITE_CATEGORIES || []).concat((siteSettings.categories || []).filter(c => !(window.SITE_CATEGORIES || []).some(x => x.id === c.id)));
const catById = id => cats().find(c => c.id === id);
let dbPosts = null;      // null = database nahi mila, array = database se aayi post
let adminUser = null;    // login admin (null = visitor)
function allPosts() {
  // Public ko sirf live post: published + schedule aa gaya + expiry nahi hui.
  // Database wali copy posts.js wali par bhaari padti hai (edit/trash wahi se).
  return mergedPosts().filter(isLivePost);
}
const postById = id => { const p = mergedPosts().find(x => x.id === id); return (p && (isLivePost(p) || adminUser)) ? p : undefined; };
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
  ["all", "पूरे भारत", "All India"]
];
const stateName = code => { const st = STATES.find(x => x[0] === code); return st ? st[lang === "hi" ? 1 : 2] : code; };
/* Run 74: kuch post alag state code par hain (uttar-pradesh, BR, RJ...) —
   normalize karke rajya page par sahi jagah dikhao. */
const STATE_ALIASES = { "uttar-pradesh": "up", "madhya-pradesh": "mp", "br": "bihar", "rj": "rajasthan", "hr": "haryana", "dl": "delhi", "jh": "jharkhand", "cg": "chhattisgarh", "uk": "uttarakhand" };
const normState = code => { const c = String(code || "").toLowerCase(); return STATE_ALIASES[c] || c; };
const postState = p => normState(p && p.state);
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

/* ---------- Recent / popular searches (sirf is device par) ---------- */
const POPULAR_SEARCHES = {
  hi: ["PM Kisan स्थिति", "Ayushman कार्ड", "Aadhaar अपडेट", "UP Police SI", "राशन कार्ड", "छात्रवृत्ति"],
  en: ["PM Kisan status", "Ayushman card", "Aadhaar update", "UP Police SI", "Ration card", "Scholarship"]
};
const recentSearches = () => {
  const r = store.get("recentSearches", []);
  return Array.isArray(r) ? r.filter(x => typeof x === "string" && x.trim()).slice(0, 6) : [];
};
function rememberSearch(q) {
  const clean = String(q || "").trim().slice(0, 80);
  if (!clean) return;
  const rest = recentSearches().filter(x => x.toLowerCase() !== clean.toLowerCase());
  store.set("recentSearches", [clean].concat(rest).slice(0, 6));
}
function searchChipsHtml() {
  const recent = recentSearches();
  const chip = q => `<a class="tag-chip" href="/search?q=${encodeURIComponent(q)}">${esc(q)}</a>`;
  return `<div class="search-help">
    ${recent.length ? `<p class="search-help-row"><b>${esc(t().recentSearches)}:</b> ${recent.map(chip).join(" ")}
      <button type="button" class="linklike clear-recent" id="clearRecent">${esc(t().clearRecent)}</button></p>` : ""}
    <p class="search-help-row"><b>${esc(t().popularSearches)}:</b> ${POPULAR_SEARCHES[lang].map(chip).join(" ")}</p>
  </div>`;
}
function bindSearchHelp() {
  const btn = $("#clearRecent");
  if (btn) btn.addEventListener("click", () => { store.set("recentSearches", []); route(); });
}

/* ---------- Haal me dekhi gayi jaankari (sirf is device par, max 8) ---------- */
const recentViewedIds = () => {
  const r = store.get("recentViewed", []);
  return Array.isArray(r) ? r.filter(x => typeof x === "string" && x).slice(0, 8) : [];
};
function rememberViewed(id) {
  if (!id) return;
  store.set("recentViewed", [id].concat(recentViewedIds().filter(x => x !== id)).slice(0, 8));
}
function recentViewedHtml() {
  const posts = recentViewedIds().map(id => postById(id)).filter(Boolean).slice(0, 4);
  if (!posts.length) return "";
  return `<h2 class="section-title">🕘 ${esc(t().recentViewed)}</h2>
    <p class="saved-bar"><button type="button" class="btn saved-clear" id="clearViewed">${esc(t().clearViewed)}</button></p>
    ${grid(posts)}`;
}
function bindRecentViewed() {
  const btn = $("#clearViewed");
  if (btn) btn.addEventListener("click", () => { store.set("recentViewed", []); route(); });
}

/* ---------- Rendering ---------- */
/* Padhne ka samay: shabd gin kar, lagbhag 180 shabd/mint, kam se kam 1. */
function readMinsOf(post) {
  return Math.max(1, Math.round(
    (String(post.excerpt[lang] || "") + " " + String(post.body[lang] || "").replace(/<[^>]+>/g, " "))
      .split(/\s+/).filter(Boolean).length / 180));
}
function postCard(p) {
  const c = catById(p.category);
  const saved = bookmarks().includes(p.id);
  return `<article class="post-card" data-cat="${esc(p.category)}">
    <div class="post-meta"><span class="badge" data-cat="${esc(p.category)}">${c ? esc(c.icon + " " + c[lang]) : ""}</span>${(() => { const sc = postState(p); return sc && sc !== "all" && STATES.some(x => x[0] === sc) ? `<a class="badge" href="/state/${esc(sc)}">📍 ${esc(stateName(sc))}</a>` : ""; })()}<span class="post-date">📅 ${esc(fmtDate(p.date))}</span><span class="post-read">⏱ ${readMinsOf(p)} ${esc(t().minRead)}</span></div>
    <h3><a href="/post/${esc(p.id)}">${p.is_pinned ? "📌 " : ""}${esc(p.title[lang])}</a></h3>
    <p>${esc(p.excerpt[lang])}</p>
    <div class="card-foot">
      <button type="button" class="bookmark-btn ${saved ? "saved" : ""}" data-bookmark="${esc(p.id)}" aria-pressed="${saved ? "true" : "false"}">${saved ? "★ " + esc(t().savedBtn) : "☆ " + esc(t().save)}</button>
      <a class="read-btn" href="/post/${esc(p.id)}">${esc(t().readMore)}</a>
    </div>
  </article>`;
}
/* Badi list (category me 1400 tak post) ek saath render karne se mobile
   atakta tha — pehle 24 card, phir button se 48-48 aur. Prerender
   (crawler) par asar nahi, woh server se poora page deta hai. */
const GRID_FIRST = 24, GRID_STEP = 48;
let gridSeq = 0;
const gridStore = new Map();
function grid(list) {
  if (!list.length) return `<div class="empty-box">${esc(t().noResult)}</div>`;
  if (list.length <= GRID_FIRST)
    return `<div class="post-grid">${list.map(postCard).join("")}</div>`;
  const id = "g" + (++gridSeq);
  gridStore.set(id, { list, shown: GRID_FIRST });
  return `<div class="post-grid" data-grid="${id}">${list.slice(0, GRID_FIRST).map(postCard).join("")}</div>
  <div class="show-more-row">
    <button type="button" class="btn show-more-btn" data-show-more="${id}">${esc(t().showMore)} ↓</button>
    <span class="show-more-count" data-grid-count="${id}" aria-live="polite">${GRID_FIRST} / ${list.length} ${esc(t().showingOf)}</span>
  </div>`;
}

function chips(active) {
  const items = [{ id: "all", label: t().all }].concat(cats().map(c => ({ id: c.id, label: c.icon + " " + c[lang] })));
  return `<div class="chips">${items.map(i =>
    `<button type="button" class="chip ${active === i.id ? "active" : ""}" data-chip="${esc(i.id)}" data-cat="${esc(i.id)}" aria-pressed="${active === i.id ? "true" : "false"}">${esc(i.label)}</button>`).join("")}</div>`;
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
    `<a class="col-item" href="/post/${esc(p.id)}"><span>${esc(p.title[lang])}</span><small>📅 ${esc(fmtDate(p.date))}</small></a>`).join("")
    : `<div class="col-item muted">${esc(t().noResult)}</div>`;
}

// Run 78: antim tareekh nazdeek strip — tareekhein top-100 gehre posts
// (27 Dec 2026 verified) se; beet chuki tareekh apne aap hat jati hai.
const DEADLINE_STRIP = [
  {
    "id": "national-scholarship-portal",
    "date": "2026-12-31",
    "hi": "NSP kendriya chhatravritti — aavedan ki antim tareekh 31 December 2026",
    "en": "NSP central scholarships — last date to apply 31 December 2026"
  },
  {
    "id": "cibil-score-free-check",
    "date": "2026-12-31",
    "hi": "2026 ki muft credit report — 31 December 2026 tak le lein",
    "en": "Free 2026 credit report — claim by 31 December 2026"
  },
  {
    "id": "up-police-si-bharti",
    "date": "2027-01-04",
    "hi": "UP Police SI form — antim tareekh 4 January 2027",
    "en": "UP Police SI form — last date 4 January 2027"
  },
  {
    "id": "up-police-constable-2026",
    "date": "2027-01-10",
    "hi": "UP Police Constable form — antim tareekh 10 January 2027",
    "en": "UP Police Constable form — last date 10 January 2027"
  }
];
function deadlineStripHtml() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const live = DEADLINE_STRIP.filter(d => new Date(d.date + "T23:59:59") >= today);
  if (!live.length) return "";
  const head = lang === "hi" ? "⏰ Antim tareekh nazdeek — aakhiri din ka intezaar na karein" : "⏰ Closing soon — do not wait for the last day";
  return `<section class="deadline-strip" aria-label="${esc(head)}"><h2>${esc(head)}</h2><ul>${live.map(d => `<li><a href="/post/${esc(d.id)}">${esc(lang === "hi" ? d.hi : d.en)}</a></li>`).join("")}</ul></section>`;
}

/* ---- Live strip 1 Jan 2027: mausam + sona-chaandi (free API, bina key) ----
   Mausam: Open-Meteo (public-apis list me hai, bina API key).
   Sona-chaandi: Currency-api (public-apis list me hai, bina key, roz ka bhav).
   Data na mile/purana ho to number nahi, "abhi uplabdh nahi" dikhta hai. */
function liveStripHtml() {
  const hi = lang === "hi";
  const wait = hi ? "जानकारी आ रही है…" : "Loading…";
  return `<section class="live-strip" aria-label="${hi ? "आज का मौसम और सोना-चाँदी भाव" : "Today's weather and gold-silver rates"}">
    <h2>${hi ? "🌤️ आज का मौसम • 🪙 सोना-चाँदी भाव" : "🌤️ Today's Weather • 🪙 Gold-Silver Rates"}</h2>
    <div class="live-strip-grid">
      <div class="live-card"><small>${hi ? "मौसम — बाराबंकी" : "Weather — Barabanki"}</small><b id="liveWeather">${wait}</b><span id="liveWeatherSub"></span></div>
      <div class="live-card"><small>${hi ? "सोना (24 कैरेट, प्रति 10 ग्राम)" : "Gold (24K, per 10 gram)"}</small><b id="liveGold">${wait}</b><span id="liveGoldSub"></span></div>
      <div class="live-card"><small>${hi ? "चाँदी (प्रति किलो)" : "Silver (per kg)"}</small><b id="liveSilver">${wait}</b><span id="liveSilverSub"></span></div>
    </div>
    <p class="live-strip-note" id="liveStripNote">${hi ? "स्रोत: मौसम Open-Meteo, भाव Currency-api (रोज़ का अंतरराष्ट्रीय भाव)।" : "Source: weather Open-Meteo, rates Currency-api (daily international rate)."}</p>
  </section>`;
}
function liveFetchJson(url) {
  const ctrl = ("AbortController" in window) ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), 8000) : null;
  return fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
    .then(r => { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
    .finally(() => { if (timer) clearTimeout(timer); });
}
function wmoText(code, hi) {
  const m = {
    0: ["साफ़ आसमान", "Clear sky"], 1: ["ज़्यादातर साफ़", "Mainly clear"],
    2: ["आंशिक बादल", "Partly cloudy"], 3: ["बादल छाए", "Overcast"],
    45: ["कोहरा", "Fog"], 48: ["कोहरा", "Fog"],
    51: ["हल्की बूंदाबांदी", "Light drizzle"], 53: ["बूंदाबांदी", "Drizzle"], 55: ["तेज़ बूंदाबांदी", "Heavy drizzle"],
    61: ["हल्की बारिश", "Light rain"], 63: ["बारिश", "Rain"], 65: ["तेज़ बारिश", "Heavy rain"],
    80: ["हल्की बौछार", "Light showers"], 81: ["बौछार", "Showers"], 82: ["तेज़ बौछार", "Heavy showers"],
    95: ["गरज के साथ बारिश", "Thunderstorm"], 96: ["ओलों के साथ गरज", "Thunderstorm with hail"], 99: ["ओलों के साथ गरज", "Thunderstorm with hail"]
  };
  const v = m[code];
  return v ? v[hi ? 0 : 1] : (hi ? "मौसम" : "Weather");
}
function loadLiveStrip() {
  const wEl = $("#liveWeather"); if (!wEl) return;
  const hi = lang === "hi";
  const na = hi ? "अभी उपलब्ध नहीं" : "Not available now";
  const inrFmt = n => "₹" + Math.round(n).toLocaleString("en-IN");
  // Mausam: Barabanki + Lucknow ek hi call me
  liveFetchJson("https://api.open-meteo.com/v1/forecast?latitude=26.92,26.85&longitude=81.18,80.91&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKolkata&forecast_days=1")
    .then(data => {
      const list = Array.isArray(data) ? data : [data];
      const b = list[0], l = list[1];
      const temp = b && b.current && b.current.temperature_2m;
      if (!isFinite(temp) || temp < -15 || temp > 60) throw new Error("bad weather");
      wEl.textContent = Math.round(temp) + "°C • " + wmoText(b.current.weather_code, hi);
      const sub = [];
      if (b.daily && isFinite(b.daily.temperature_2m_max[0]) && isFinite(b.daily.temperature_2m_min[0]))
        sub.push((hi ? "आज " : "Today ") + Math.round(b.daily.temperature_2m_min[0]) + "°–" + Math.round(b.daily.temperature_2m_max[0]) + "°C");
      if (isFinite(b.current.relative_humidity_2m)) sub.push((hi ? "नमी " : "Humidity ") + Math.round(b.current.relative_humidity_2m) + "%");
      if (b.daily && isFinite(b.daily.precipitation_probability_max[0]))
        sub.push((hi ? "बारिश की संभावना " : "Rain chance ") + Math.round(b.daily.precipitation_probability_max[0]) + "%");
      if (l && l.current && isFinite(l.current.temperature_2m))
        sub.push((hi ? "लखनऊ " : "Lucknow ") + Math.round(l.current.temperature_2m) + "°C");
      const time = (b.current.time || "").slice(11, 16);
      if (time) sub.push((hi ? "समय " : "At ") + time + " IST");
      $("#liveWeatherSub").textContent = sub.join(" • ");
    })
    .catch(() => { wEl.textContent = na; });
  // Sona-chaandi: Currency-api roz ka bhav, date jaanch ke saath
  const metalUrls = [
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.min.json",
    "https://latest.currency-api.pages.dev/v1/currencies/inr.min.json"
  ];
  const tryMetal = i => liveFetchJson(metalUrls[i]).catch(e => {
    if (i + 1 < metalUrls.length) return tryMetal(i + 1);
    throw e;
  });
  tryMetal(0)
    .then(data => {
      const rates = data && data.inr;
      const date = data && data.date;
      const ageDays = date ? (Date.now() - new Date(date + "T00:00:00Z").getTime()) / 86400000 : 99;
      if (!rates || !isFinite(rates.xau) || !isFinite(rates.xag) || rates.xau <= 0 || rates.xag <= 0 || ageDays > 4)
        throw new Error("bad/stale metal rate");
      const ozGram = 31.1034768; // 1 troy ounce = 31.1034768 gram
      const gold10 = (1 / rates.xau) * (10 / ozGram);
      const silverKg = (1 / rates.xag) * (1000 / ozGram);
      if (gold10 < 20000 || gold10 > 500000 || silverKg < 10000 || silverKg > 1000000)
        throw new Error("metal rate out of range");
      $("#liveGold").textContent = inrFmt(gold10);
      $("#liveGoldSub").textContent = (hi ? "प्रति ग्राम " : "Per gram ") + inrFmt(gold10 / 10);
      $("#liveSilver").textContent = inrFmt(silverKg);
      $("#liveSilverSub").textContent = (hi ? "प्रति 10 ग्राम " : "Per 10 gram ") + inrFmt(silverKg / 100);
      const d = new Date(date + "T00:00:00Z").toLocaleDateString(hi ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      $("#liveStripNote").textContent = hi
        ? "स्रोत: मौसम Open-Meteo • भाव Currency-api, " + d + " का अंतरराष्ट्रीय भाव। बाज़ार भाव ड्यूटी/GST से अलग हो सकता है — खरीद से पहले दुकान से पुष्टि करें।"
        : "Source: weather Open-Meteo • rates Currency-api, international rate of " + d + ". Market price may differ due to duty/GST — confirm with the shop before buying.";
    })
    .catch(() => { $("#liveGold").textContent = na; $("#liveSilver").textContent = na; });
}

function renderHome(activeCat) {
  const posts = allPosts();
  const pinnedFirst = posts.slice().sort((a, b) => (b.is_pinned ? 1 : 0) - (a.is_pinned ? 1 : 0));
  const tickerPosts = pinnedFirst.slice(0, 8);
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
      <a href="/category/documents">${esc(t().bigKaam)}</a>
      <a href="/category/yojana">${esc(t().bigYojana)}</a>
      <a href="/category/naukri">${esc(t().bigNaukri)}</a>
      <a href="/state">${esc(t().bigRajya)}</a>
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
        <input id="heroSearchInput" type="search" placeholder="${esc(t().searchPh)}" aria-label="${esc(t().searchBtn)}" enterkeyhint="search" autocomplete="off" aria-keyshortcuts="/">
        <button type="button" class="search-clear" id="heroSearchClear" aria-label="${esc(t().clearSearch)}" title="${esc(t().clearSearch)}" hidden>×</button>
        <button type="submit">🔍 ${esc(t().searchBtn)}</button>
      </form>
    </div>

    ${searchChipsHtml()}
    <div class="ticker" aria-label="${lang === "hi" ? "Taaza jaankari" : "Latest updates"}"><div class="ticker-track">
      ${tickerPosts.concat(tickerPosts).map(p => `<a href="/post/${esc(p.id)}">🔔 ${esc(p.title[lang])}</a>`).join("")}
    </div></div>

    ${deadlineStripHtml()}
    ${liveStripHtml()}
    ${recentViewedHtml()}
    <h2 class="band-title">${esc(t().latestArticles)}</h2>
    <div class="article-boxes">
      ${pinnedFirst.slice(0, 8).map((p, i) => `<a href="/post/${esc(p.id)}" style="background:linear-gradient(135deg,${articleColors[i % articleColors.length]},${articleColors[(i + 3) % articleColors.length]})">${esc(p.title[lang])}</a>`).join("")}
    </div>

    <h2 class="band-title">${esc(t().jobAlert)}</h2>
    <div class="job-alert-btns">
      <a class="ja-red" href="/job-alert/last-date">${esc(t().lastDateAlert)}</a>
      <a class="ja-green" href="/job-alert/form-open">${esc(t().formApplying)}</a>
      <a class="ja-blue" href="/job-alert/upcoming">${esc(t().upcomingJobs)}</a>
    </div>

    <h2 class="band-title">${esc(t().latestJobsSchemes)}</h2>
    <div class="four-cols">
      <section class="info-col"><h3>${esc(t().colJobs)}</h3>${columnList("jobs", posts)}<a class="col-more" href="/category/naukri">${esc(t().viewAll)}</a></section>
      <section class="info-col"><h3>${esc(t().colGovt)}</h3>${columnList("govt", posts)}<a class="col-more" href="/category/yojana">${esc(t().viewAll)}</a></section>
      <section class="info-col"><h3>${esc(t().colWomen)}</h3>${columnList("women", posts)}<a class="col-more" href="/category/mahila">${esc(t().viewAll)}</a></section>
      <section class="info-col"><h3>${esc(t().colFarmer)}</h3>${columnList("farmer", posts)}<a class="col-more" href="/category/kisan">${esc(t().viewAll)}</a></section>
    </div>

    <h2 class="section-title">${esc(t().categories)}</h2>
    <div class="cat-grid">
      ${cats().map(c => `<a class="cat-card" data-cat="${esc(c.id)}" href="/category/${esc(c.id)}">
        <span class="icon">${esc(c.icon)}</span><b>${esc(c[lang])}</b>
        <small>${esc(lang === "hi" ? c.hiDesc : c.enDesc)}</small>
        <span class="count">${posts.filter(p => p.category === c.id).length} ${esc(t().postsWord)}</span>
      </a>`).join("")}
    </div>

    <h2 class="section-title">${esc(t().latest)}</h2>
    ${chips(activeCat || "all")}
    <div id="postList">${grid(!activeCat || activeCat === "all" ? pinnedFirst.slice(0, 9) : posts.filter(p => p.category === activeCat))}</div>

    <h2 class="section-title">${esc(t().officialLinks)}</h2>
    <div class="official-strip">
      ${OFFICIAL.map(o => `<a href="${esc(o[2])}" target="_blank" rel="noopener noreferrer">${esc(o[0])}<small>${esc(o[1])} ↗</small></a>`).join("")}
    </div>`;
  tickLiveClock();
  if (liveClockTimer) clearInterval(liveClockTimer);
  liveClockTimer = setInterval(tickLiveClock, 1000);
  $("#homeState").addEventListener("change", e => {
    if (e.target.value) { history.pushState(null, "", "/state/" + e.target.value); route(); }
  });
  bindSearchClear("#heroSearchInput", "#heroSearchClear");
  $("#heroSearch").addEventListener("submit", e => {
    e.preventDefault();
    const q = $("#heroSearchInput").value.trim();
    if (q) { history.pushState(null, "", "/search?q=" + encodeURIComponent(q)); route(); }
  });
  bindChips();
  bindBookmarks();
  bindSearchHelp();
  bindRecentViewed();
  loadLiveStrip();
}

// Run 75: Job Alert saaf URL (/job-alert/<kind>) — prerender api/render.js
// me hai, SPA me wahi meta/schema/FAQ. Purana hash link ab bhi chalta hai.
const JOB_ALERT_INFO = {
  "last-date": {
    hi: "Last Date Alert — antim tithi nazdeek wali bharti", en: "Last Date Alert — closing soon",
    hiDesc: "Jin sarkari bhartiyon ki antim tithi nazdeek hai, unki jaankari ek jagah — yogyata, shulk, dastavej aur official aavedan link har post me.",
    enDesc: "Government recruitments whose last date is near, in one place — eligibility, fee, documents and the official application link in every post.",
    hiIntro: "Is page par woh bharti posts hain jinki antim tithi nazdeek batayi gayi hai. Antim din server par bheed hoti hai, isliye aavedan aakhiri din par na chhodein. Form bharne se pehle official notification me antim tithi aur shulk ki pushti zaroor karein.",
    enIntro: "This page lists recruitment posts whose last date is near. Servers get crowded on the final day, so do not leave the application for the last day. Always confirm the last date and fee in the official notification before applying.",
    hiFaq: [
      ["Antim tithi ke baad form bhar sakte hain kya?", "Aam taur par nahi. Kuch bhartiyon me tithi badhai jati hai, lekin ye sirf official notification se pata chalta hai."],
      ["Form me galti ho jaye to sudhaar kaise hoga?", "Kai bhartiyon me correction window khulti hai, kuch me nahi. Submit se pehle naam, janm tithi aur category jaanch lein."],
      ["Shulk kitna lagega?", "Shulk har bharti aur category ke hisaab se alag hota hai. Sahi rakam post aur official notification me dekhein."]
    ],
    enFaq: [
      ["Can I apply after the last date?", "Usually not. Some recruitments extend the date, but that is known only from the official notification."],
      ["How can I correct a mistake in the form?", "Many recruitments open a correction window, some do not. Check name, date of birth and category before submitting."],
      ["How much is the fee?", "The fee differs by recruitment and category. See the exact amount in the post and the official notification."]
    ]
  },
  "form-open": {
    hi: "Form Bhar Rahe Hain — abhi khuli sarkari bharti", en: "Forms Open — ongoing recruitments",
    hiDesc: "Abhi aavedan khuli sarkari bhartiyon ki jaankari ek jagah — yogyata, shulk, dastavej, steps aur official aavedan link har post me.",
    enDesc: "Government recruitments open for application right now — eligibility, fee, documents, steps and the official application link in every post.",
    hiIntro: "Is page par woh bharti posts hain jinke form abhi bhare ja rahe hain. Har post me pad, yogyata, shulk, dastavej aur steps diye hain. Form bharne se pehle official notification poora padhein.",
    enIntro: "This page lists recruitment posts whose forms are open now. Every post gives posts, eligibility, fee, documents and steps. Read the full official notification before applying.",
    hiFaq: [
      ["Form kahan se bharein?", "Aavedan hamesha official portal se hota hai. Har post me official portal ka link diya hai, form wahi se bharein."],
      ["Ek se zyada pad ke liye aavedan kar sakte hain kya?", "Ye har bharti ke niyam par nirbhar hai. Notification ke nirdesh padhein."],
      ["Admit card kaise milega?", "Admit card aam taur par pariksha se kuch din pehle official portal se download hota hai."]
    ],
    enFaq: [
      ["Where do I fill the form?", "Applications are always on the official portal. Every post links to it — apply from there."],
      ["Can I apply for more than one post?", "That depends on each recruitment's rules. Read the notification instructions."],
      ["How will I get the admit card?", "The admit card is usually downloadable from the official portal a few days before the exam."]
    ]
  },
  "upcoming": {
    hi: "Aane Wali Naukri — aagami sarkari bharti jaankari", en: "Upcoming Jobs — forthcoming recruitments",
    hiDesc: "Aane wali sarkari bhartiyon ki jaankari ek jagah — yogyata, chayan prakriya aur taiyaari ke liye margdarshan, official link har post me.",
    enDesc: "Upcoming government recruitments in one place — eligibility, selection process and preparation guidance, with the official link in every post.",
    hiIntro: "Is page par un bhartiyon ki posts hain jo samay-samay par aati hain ya jinka agla charan aane wala hai. Pakki tareekh sirf official notification se tay hoti hai — post me diye official link se pushti karein.",
    enIntro: "This page lists recruitments that come periodically or whose next stage is due. Exact dates are fixed only by the official notification — confirm from the official link in the post.",
    hiFaq: [
      ["Pakki tareekh kab pata chalegi?", "Pakki tareekh sirf official notification jaari hone par pata chalti hai."],
      ["Taiyaari kab se shuru karni chahiye?", "Yogyata poori hai to form ka intezaar kiye bina syllabus ke hisaab se taiyaari shuru karna behtar hai."],
      ["Purani jaankari nayi bharti me kaam aayegi kya?", "Yogyata aur chayan aksar milte-julte rehte hain, lekin pad, shulk aur tareekhein badal sakti hain."]
    ],
    enFaq: [
      ["When will the exact date be known?", "Only when the official notification is issued."],
      ["When should I start preparing?", "If you are eligible, start with the syllabus without waiting for the form."],
      ["Will old information help in the new recruitment?", "Eligibility and selection often stay similar, but posts, fee and dates can change."]
    ]
  }
};
function renderJobAlert(kind) {
  ensureExtraPosts();
  const btns = `
    <div class="job-alert-btns">
      <a class="ja-red" href="/job-alert/last-date">${esc(t().lastDateAlert)}</a>
      <a class="ja-green" href="/job-alert/form-open">${esc(t().formApplying)}</a>
      <a class="ja-blue" href="/job-alert/upcoming">${esc(t().upcomingJobs)}</a>
    </div>`;
  const setMeta = (title, desc, url, ld) => {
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
  const cfg = kind ? JOB_ALERT_INFO[kind] : null;
  if (!cfg) {
    const counts = {};
    Object.keys(JOB_ALERT_INFO).forEach(k => {
      counts[k] = allPosts().filter(p => p.category === "naukri" && (p.tags || []).includes(k)).length;
    });
    $("#app").innerHTML = `
      ${breadcrumbHtml([{ label: t().home, href: "/" }, { label: lang === "hi" ? "नौकरी अलर्ट" : "Job Alert" }])}
      <h1 class="band-title">🔔 ${lang === "hi" ? "नौकरी अलर्ट (Job Alert)" : "Job Alert"}</h1>
      <p class="cat-intro">${lang === "hi"
        ? "Sarkari bharti ki jaankari teen hisso me: antim tithi nazdeek wali bharti, abhi khule form aur aane wali naukri. Har post me yogyata, shulk, dastavej aur official portal ka link diya hai."
        : "Government recruitment information in three parts: closing soon, forms open now, and upcoming jobs. Every post gives eligibility, fee, documents and the official portal link."}</p>
      ${btns}
      <div class="state-grid">${Object.keys(JOB_ALERT_INFO).map(k =>
        `<a href="/job-alert/${esc(k)}">🔔 ${esc(lang === "hi" ? JOB_ALERT_INFO[k].hi : JOB_ALERT_INFO[k].en)} (${counts[k]})</a>`).join("")}</div>`;
    setMeta(
      (lang === "hi" ? "नौकरी अलर्ट (Job Alert)" : "Job Alert") + " — Sarkari Jankari",
      lang === "hi" ? "Sarkari bharti alert ek jagah: antim tithi nazdeek wali bharti, abhi khule form aur aane wali naukri — har post me official link." : "Government job alerts in one place: closing soon, forms open and upcoming jobs — official link in every post.",
      "https://sarkarijaankari.vercel.app/job-alert",
      { "@context": "https://schema.org", "@graph": [
        { "@type": "CollectionPage", name: "Job Alert", url: "https://sarkarijaankari.vercel.app/job-alert", inLanguage: lang === "hi" ? "hi" : "en", isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: "https://sarkarijaankari.vercel.app/" } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkarijaankari.vercel.app/" },
          { "@type": "ListItem", position: 2, name: "Job Alert", item: "https://sarkarijaankari.vercel.app/job-alert" } ] } ] });
    return;
  }
  const posts = allPosts().filter(p => p.category === "naukri" && (p.tags || []).includes(kind));
  const name = lang === "hi" ? cfg.hi : cfg.en;
  const faq = lang === "hi" ? cfg.hiFaq : cfg.enFaq;
  $("#app").innerHTML = `
    ${breadcrumbHtml([{ label: t().home, href: "/" }, { label: lang === "hi" ? "नौकरी अलर्ट" : "Job Alert", href: "/job-alert" }, { label: name }])}
    <h1 class="band-title">🔔 ${esc(name)}</h1>
    <p class="cat-intro">${esc(lang === "hi" ? cfg.hiIntro : cfg.enIntro)}</p>
    ${btns}
    ${grid(posts)}
    <h2 class="section-title">${lang === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Frequently asked questions"}</h2>
    <div class="faq-list">${faq.map(f => `<details class="faq-item"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("")}</div>`;
  bindBookmarks();
  const url = "https://sarkarijaankari.vercel.app/job-alert/" + kind;
  setMeta(name + " — Sarkari Jankari", lang === "hi" ? cfg.hiDesc : cfg.enDesc, url,
    { "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", name: name, description: lang === "hi" ? cfg.hiDesc : cfg.enDesc, url: url, inLanguage: lang === "hi" ? "hi" : "en", isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: "https://sarkarijaankari.vercel.app/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkarijaankari.vercel.app/" },
        { "@type": "ListItem", position: 2, name: "Job Alert", item: "https://sarkarijaankari.vercel.app/job-alert" },
        { "@type": "ListItem", position: 3, name: name, item: url } ] },
      { "@type": "FAQPage", mainEntity: faq.map(f => ({ "@type": "Question", name: f[0], acceptedAnswer: { "@type": "Answer", text: f[1] } })) } ] });
}

function renderState(code) {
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
    $("#app").innerHTML = `
      ${breadcrumbHtml([{ label: t().home, href: "/" }, { label: t().stateTitle }])}
      <h1 class="band-title">📍 ${esc(t().stateTitle)}</h1>
      <p class="muted state-sub">${esc(t().stateSub)}</p>
      <div class="state-grid">
        ${STATES.filter(st => st[0] !== "all").map(st => `<a href="/state/${esc(st[0])}">📍 ${esc(st[lang === "hi" ? 1 : 2])}${counts[st[0]] ? " (" + counts[st[0]] + ")" : ""}</a>`).join("")}
      </div>`;
    setStateMeta(
      (lang === "hi" ? "राज्यवार सरकारी योजना, नौकरी और छात्रवृत्ति" : "State-wise Govt Schemes, Jobs and Scholarships") + " — Sarkari Jankari",
      lang === "hi" ? "अपने राज्य की सरकारी योजना, नौकरी भर्ती, छात्रवृत्ति और दस्तावेज़ जानकारी एक जगह — हर पोस्ट में आधिकारिक पोर्टल link के साथ।" : "Government schemes, job recruitments, scholarships and document information for your state in one place, with official portal links in every post.",
      "https://sarkarijaankari.vercel.app/state",
      { "@context": "https://schema.org", "@graph": [
        { "@type": "CollectionPage", name: t().stateTitle, url: "https://sarkarijaankari.vercel.app/state", inLanguage: lang === "hi" ? "hi" : "en", isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: "https://sarkarijaankari.vercel.app/" } },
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
  $("#app").innerHTML = `
    ${breadcrumbHtml([{ label: t().home, href: "/" }, { label: t().stateTitle, href: "/state" }, { label: name }])}
    <h1 class="band-title">📍 ${esc(name)} — ${esc(t().stateTitle)}</h1>
    <p class="cat-intro">${lang === "hi"
      ? esc(name) + " ki sarkari yojana, naukri bharti, chhatravritti aur dastavej jaankari — kul " + own.length + " rajya-vishesh post, har post me official portal link ke saath. Uske baad poore Bharat wali jaankari bhi di hai."
      : esc(name) + " government schemes, job recruitments, scholarships and document information — " + own.length + " state-specific posts, each with the official portal link, followed by all-India information."}</p>
    <p class="muted state-sub">${own.length ? "" : esc(t().allIndia) + " · "}${posts.length} ${esc(t().postsWord)}</p>
    ${grid(posts)}
    <h2 class="section-title">${lang === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Frequently asked questions"}</h2>
    <div class="faq-list">${faq.map(f => `<details class="faq-item"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("")}</div>
    <h2 class="section-title">${lang === "hi" ? "दूसरे राज्य भी देखें" : "Browse other states"}</h2>
    <div class="state-grid">${STATES.filter(st => st[0] !== "all" && st[0] !== code).map(st => `<a href="/state/${esc(st[0])}">📍 ${esc(st[lang === "hi" ? 1 : 2])}</a>`).join("")}</div>`;
  bindBookmarks();
  const stateUrl = "https://sarkarijaankari.vercel.app/state/" + code;
  setStateMeta(
    name + (lang === "hi" ? " सरकारी योजना, नौकरी, छात्रवृत्ति" : " Govt Schemes, Jobs, Scholarships") + " — Sarkari Jankari",
    lang === "hi"
      ? name + " ki sarkari yojana, naukri bharti, chhatravritti aur dastavej jaankari — kul " + own.length + " rajya-vishesh post, har post me official portal link ke saath."
      : name + " government schemes, job recruitments, scholarships and document information — " + own.length + " state-specific posts, each with the official portal link.",
    stateUrl,
    { "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", name: name + " — " + t().stateTitle, url: stateUrl, inLanguage: lang === "hi" ? "hi" : "en", isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: "https://sarkarijaankari.vercel.app/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkarijaankari.vercel.app/" },
        { "@type": "ListItem", position: 2, name: t().stateTitle, item: "https://sarkarijaankari.vercel.app/state" },
        { "@type": "ListItem", position: 3, name: name, item: stateUrl } ] },
      { "@type": "FAQPage", mainEntity: faq.map(f => ({ "@type": "Question", name: f[0], acceptedAnswer: { "@type": "Answer", text: f[1] } })) } ] });
}

/* posts1.js + posts2.js + posts3.js (~40 MB, 6686 post) pehle render
   ke baad background me load hote hain, taaki pehla page sirf
   posts.js (500 flagship post, SEO Run 68 split) se jaldi khul jaaye. Load poora hote hi current page taaza hota hai —
   lekin admin form/input me likh rahe user ka kaam nahi bigadta aur
   scroll jagah bani rehti hai. Cache version index.html ke ?v= ke
   saath badalna hai. */
let extraPostsLoaded = false;
let extraPostsLoading = false;
function loadExtraPosts() {
  if (extraPostsLoaded || extraPostsLoading) return;
  extraPostsLoading = true;
  const files = ["/posts1.js?v=20270101-seo108", "/posts2.js?v=20270101-seo108", "/posts3.js?v=20270101-seo108", "/posts-meta.js?v=20270101-seo108"];
  const next = i => {
    if (i >= files.length) {
      extraPostsLoading = false;
      extraPostsLoaded = true;
      const ae = document.activeElement;
      const typing = ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName);
      if (typing || editingPost) return;
      const y = window.scrollY || 0;
      route();
      if (y > 0) window.scrollTo(0, y);
      return;
    }
    const s = document.createElement("script");
    s.src = files[i];
    s.onload = () => next(i + 1);
    s.onerror = () => { extraPostsLoading = false; };
    document.head.appendChild(s);
  };
  next(0);
}
function ensureExtraPosts() { loadExtraPosts(); }

/* tools.js (60 KB) sirf tools page par lazy load hota hai — baaki pages tez.
   Cache version index.html ke ?v= ke saath badalna hai. */
let toolsLoading = false;
function loadToolsJs() {
  if (window.SJTools || toolsLoading) return;
  toolsLoading = true;
  const s = document.createElement("script");
  s.src = "/tools.js?v=20270101-seo108";
  s.onload = () => {
    toolsLoading = false;
    const onTools = location.pathname.replace(/\/$/, "") === "/tools" || location.hash.startsWith("#/tools");
    if (onTools && window.SJTools) renderTools();
  };
  s.onerror = () => { toolsLoading = false; };
  document.head.appendChild(s);
}

function renderTools() {
  if (!window.SJTools) loadToolsJs();
  if (window.SJTools) {
    $("#app").innerHTML = `
    <a class="back-link" href="/">${esc(t().back)}</a>
    <h2 class="band-title">🧮 ${esc(t().toolsTitle)} (${window.SJTools.count})</h2>
    <p class="muted state-sub">${esc(t().toolsSub)}</p>
    ${window.SJTools.render(lang)}`;
    window.SJTools.bind();
    document.title = t().toolsTitle + " — Sarkari Jankari";
    return;
  }
  $("#app").innerHTML = `
    <a class="back-link" href="/">${esc(t().back)}</a>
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
    if (id === "all") { history.pushState(null,"","/"); route(); } else { history.pushState(null,"","/category/" + id); route(); }
  }));
}
function bindBookmarks(root) {
  (root || document).querySelectorAll("[data-bookmark]").forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      const saved = toggleBookmark(btn.getAttribute("data-bookmark"));
      btn.classList.toggle("saved", saved);
      btn.setAttribute("aria-pressed", saved ? "true" : "false");
      btn.textContent = saved ? "★ " + t().savedBtn : "☆ " + t().save;
      if ((location.pathname === "/saved" || location.hash === "#/saved") && !saved) route();
    });
  });
  document.querySelectorAll("[data-show-more]").forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      const st = gridStore.get(btn.getAttribute("data-show-more"));
      const box = document.querySelector('[data-grid="' + btn.getAttribute("data-show-more") + '"]');
      if (!st || !box) { btn.remove(); return; }
      const next = st.list.slice(st.shown, st.shown + GRID_STEP);
      st.shown += next.length;
      const tmp = document.createElement("div");
      tmp.innerHTML = next.map(postCard).join("");
      const firstNew = tmp.firstElementChild;
      while (tmp.firstElementChild) box.appendChild(tmp.firstElementChild);
      bindBookmarks(box);
      const count = document.querySelector('[data-grid-count="' + btn.getAttribute("data-show-more") + '"]');
      if (count) count.textContent = st.shown + " / " + st.list.length + " " + t().showingOf;
      if (st.shown >= st.list.length) btn.remove();
      /* Keyboard/screen-reader user naye hisse par pahunche */
      const link = firstNew && firstNew.querySelector("h3 a");
      if (link) link.focus({ preventScroll: true });
    });
  });
}


/* ---------- Category SEO intro + FAQ (priority 2/6, Run 2) ---------- */
const CAT_SEO = {
  yojana: {
    hiIntro: "सरकारी योजना की सही जानकारी एक जगह — PM Kisan, Ayushman Card, आवास, पेंशन और दूसरी केंद्र व राज्य योजनाओं में कौन पात्र है, कौन से दस्तावेज़ लगते हैं, आवेदन कैसे होता है और स्थिति (status) कैसे देखें। हर पोस्ट में आधिकारिक पोर्टल का link दिया है, ताकि आप आवेदन या जानकारी हमेशा सरकारी website से ही पक्की कर सकें।",
    enIntro: "Government scheme information in one place — who is eligible for PM Kisan, Ayushman Card, housing, pension and other central and state schemes, which documents are needed, how to apply and how to check status. Every post links to the official portal so you can always confirm details on the government website.",
    hiFaq: [["किसी योजना के लिए आवेदन कहाँ करें?", "हर पोस्ट में उस योजना के आधिकारिक पोर्टल का link दिया है। आवेदन हमेशा आधिकारिक website या नज़दीकी जन सेवा केंद्र (CSC) से करें, किसी अनजान link पर पैसे या OTP न दें।"],
            ["योजना की स्थिति (status) कैसे देखें?", "पोस्ट में बताए गए आधिकारिक पोर्टल पर अपना पंजीकरण नंबर, मोबाइल नंबर या आधार नंबर डालकर स्थिति देखी जा सकती है। तरीका हर योजना का अलग होता है, इसलिए संबंधित पोस्ट पढ़ें।"],
            ["क्या यहाँ दी जानकारी अंतिम है?", "नहीं। योजना के नियम समय-समय पर बदल सकते हैं। अंतिम और सही जानकारी के लिए पोस्ट में दिए आधिकारिक पोर्टल पर ज़रूर जाँच करें।"]],
    enFaq: [["Where should I apply for a scheme?", "Every post links to that scheme's official portal. Always apply on the official website or at a nearby Common Service Centre (CSC); never pay money or share an OTP on an unknown link."],
            ["How can I check my scheme status?", "On the official portal named in the post, using your registration number, mobile number or Aadhaar number. The method differs by scheme, so read the related post."],
            ["Is the information here final?", "No. Scheme rules can change over time. Always confirm the latest details on the official portal linked in the post."]]
  },
  naukri: {
    hiIntro: "सरकारी नौकरी और भर्ती की जानकारी — नई vacancy, पदों की संख्या, योग्यता, आयु सीमा, आवेदन शुल्क, अंतिम तारीख और आवेदन का तरीका। हर भर्ती पोस्ट में आधिकारिक notification का link है; form भरने से पहले अंतिम तारीख और योग्यता आधिकारिक website पर ज़रूर मिलाएँ।",
    enIntro: "Government job and recruitment information — new vacancies, number of posts, eligibility, age limit, application fee, last date and how to apply. Every recruitment post links to the official notification; always confirm the last date and eligibility on the official website before filling the form.",
    hiFaq: [["सरकारी भर्ती का form कहाँ भरें?", "हर पोस्ट में भर्ती बोर्ड या विभाग की आधिकारिक website का link दिया है। Form केवल वहीं भरें; नौकरी दिलाने के नाम पर पैसे माँगने वालों से सावधान रहें।"],
            ["अंतिम तारीख कैसे पता करें?", "पोस्ट में अंतिम तारीख दी होती है, लेकिन तारीख बढ़ या बदल सकती है। Form भरने से पहले आधिकारिक notification में तारीख पक्की करें।"],
            ["Admit card और result कहाँ मिलेगा?", "Admit card और result उसी आधिकारिक website पर जारी होते हैं जहाँ से form भरा था। संबंधित पोस्ट में link दिया रहता है।"]],
    enFaq: [["Where should I fill a government job form?", "Every post links to the recruiting board or department's official website. Fill the form only there, and beware of anyone asking for money in the name of a job."],
            ["How do I know the last date?", "The post shows the last date, but dates can be extended or changed. Confirm the date in the official notification before applying."],
            ["Where will the admit card and result appear?", "On the same official website where the form was filled. The related post carries that link."]]
  },
  documents: {
    hiIntro: "आधार कार्ड, PAN कार्ड, राशन कार्ड, वोटर ID, जन्म प्रमाण पत्र और दूसरे सरकारी दस्तावेज़ बनवाने, सुधारने और download करने की आसान जानकारी। हर काम का सही आधिकारिक link पोस्ट में दिया है, ताकि आप फर्जी website से बच सकें।",
    enIntro: "Simple guidance for making, correcting and downloading Aadhaar card, PAN card, ration card, voter ID, birth certificate and other government documents. Each post gives the correct official link so you can avoid fake websites.",
    hiFaq: [["दस्तावेज़ में नाम या पता कैसे सुधारें?", "सुधार का तरीका हर दस्तावेज़ का अलग है — कुछ online होते हैं, कुछ के लिए केंद्र जाना पड़ता है। संबंधित पोस्ट में पूरा तरीका और आधिकारिक link दिया है।"],
            ["क्या दस्तावेज़ download करना मुफ़्त है?", "ज़्यादातर सरकारी दस्तावेज़ आधिकारिक पोर्टल से मुफ़्त या मामूली शुल्क में download होते हैं। किसी अनजान website को ज़्यादा पैसे न दें।"],
            ["OTP किसी को देना चाहिए?", "नहीं। आधार या बैंक से जुड़ा OTP कभी किसी को न दें, चाहे वह खुद को अधिकारी ही क्यों न बताए।"]],
    enFaq: [["How do I correct a name or address in a document?", "The process differs by document — some corrections are online, others need a visit to a centre. The related post gives the full process and official link."],
            ["Is downloading documents free?", "Most government documents can be downloaded free or for a small fee from the official portal. Do not pay extra to unknown websites."],
            ["Should I share an OTP with anyone?", "No. Never share an Aadhaar or bank OTP with anyone, even if they claim to be an official."]]
  },
  finance: {
    hiIntro: "लोन, EMI, बैंक खाता, क्रेडिट स्कोर और पैसों से जुड़ी सावधानी की जानकारी — कौन सा लोन सही है, ब्याज कैसे समझें, और फर्जी loan app व ठगी से कैसे बचें। कोई भी लोन लेने से पहले शर्तें और कुल चुकौती ज़रूर समझें।",
    enIntro: "Guidance on loans, EMI, bank accounts, credit score and money safety — which loan suits you, how to understand interest, and how to avoid fake loan apps and fraud. Always understand the terms and total repayment before taking any loan.",
    hiFaq: [["लोन लेने से पहले क्या जाँचें?", "ब्याज दर, कुल चुकौती, processing fee और देर से भुगतान का जुर्माना ज़रूर देखें। केवल RBI से पंजीकृत बैंक या NBFC से ही लोन लें।"],
            ["फर्जी loan app कैसे पहचानें?", "जो app पहले पैसे माँगे, OTP माँगे या बिना जाँच तुरंत लोन का वादा करे, उससे सावधान रहें। कंपनी का पंजीकरण जाँचकर ही आगे बढ़ें।"],
            ["क्रेडिट स्कोर क्यों ज़रूरी है?", "अच्छा क्रेडिट स्कोर होने पर लोन आसानी से और कम ब्याज पर मिलता है। समय पर EMI और bill भरने से स्कोर सुधरता है।"]],
    enFaq: [["What should I check before taking a loan?", "Check the interest rate, total repayment, processing fee and late-payment penalty. Borrow only from an RBI-registered bank or NBFC."],
            ["How do I spot a fake loan app?", "Be careful with any app that asks for money or an OTP first, or promises an instant loan without checks. Verify the company's registration before proceeding."],
            ["Why does credit score matter?", "A good credit score makes loans easier to get and cheaper. Paying EMIs and bills on time improves your score."]]
  },
  shiksha: {
    hiIntro: "छात्रवृत्ति (scholarship), शिक्षा योजना, परीक्षा और पढ़ाई से जुड़ी सरकारी मदद की जानकारी — कौन आवेदन कर सकता है, कौन से दस्तावेज़ लगते हैं और आवेदन कहाँ करना है। हर पोस्ट में आधिकारिक पोर्टल का link दिया है।",
    enIntro: "Information on scholarships, education schemes, exams and government support for studies — who can apply, which documents are needed and where to apply. Every post links to the official portal.",
    hiFaq: [["छात्रवृत्ति के लिए आवेदन कहाँ करें?", "केंद्र की छात्रवृत्ति National Scholarship Portal पर और राज्य की छात्रवृत्ति राज्य के पोर्टल पर भरी जाती है। संबंधित पोस्ट में सही link दिया है।"],
            ["छात्रवृत्ति में कौन से दस्तावेज़ लगते हैं?", "आमतौर पर आधार, बैंक खाता, पिछली परीक्षा की marksheet, आय और जाति प्रमाण पत्र लगते हैं। सही सूची पोस्ट और आधिकारिक पोर्टल पर देखें।"],
            ["छात्रवृत्ति की स्थिति कैसे देखें?", "जिस पोर्टल पर आवेदन किया था, वहीं login करके आवेदन की स्थिति देखी जा सकती है।"]],
    enFaq: [["Where should I apply for a scholarship?", "Central scholarships are filled on the National Scholarship Portal and state scholarships on the state portal. The related post gives the correct link."],
            ["Which documents are needed for a scholarship?", "Usually Aadhaar, bank account, previous exam marksheet, income and caste certificates. See the exact list in the post and on the official portal."],
            ["How can I check scholarship status?", "Log in to the same portal where you applied to see your application status."]]
  },
  mahila: {
    hiIntro: "महिलाओं और बेटियों के लिए सरकारी योजनाओं की जानकारी — लाडली, सुकन्या, मातृत्व सहायता, स्वरोज़गार और दूसरी महिला योजनाओं में पात्रता, दस्तावेज़ और आवेदन का तरीका। हर पोस्ट में आधिकारिक link दिया है।",
    enIntro: "Government schemes for women and daughters — eligibility, documents and how to apply for Ladli, Sukanya, maternity support, self-employment and other women-focused schemes. Every post carries the official link.",
    hiFaq: [["महिला योजना के लिए आवेदन कहाँ करें?", "हर पोस्ट में योजना के आधिकारिक पोर्टल या विभाग का link दिया है। कई योजनाओं का आवेदन आंगनवाड़ी या जन सेवा केंद्र से भी होता है।"],
            ["क्या हर महिला हर योजना के लिए पात्र है?", "नहीं, हर योजना की पात्रता अलग होती है — आय, आयु या परिवार की स्थिति जैसी शर्तें होती हैं। पोस्ट में पात्रता ध्यान से पढ़ें।"],
            ["योजना का पैसा कहाँ आता है?", "ज़्यादातर योजनाओं का पैसा सीधे लाभार्थी के बैंक खाते में आता है, इसलिए खाता आधार से जुड़ा और चालू रखें।"]],
    enFaq: [["Where should I apply for a women scheme?", "Every post links to the scheme's official portal or department. Many schemes also accept applications through Anganwadi or Common Service Centres."],
            ["Is every woman eligible for every scheme?", "No, eligibility differs by scheme — conditions such as income, age or family status apply. Read the eligibility in the post carefully."],
            ["Where does the scheme money come?", "For most schemes the money goes directly to the beneficiary's bank account, so keep the account Aadhaar-linked and active."]]
  },
  kisan: {
    hiIntro: "किसानों के लिए सरकारी योजना, फसल बीमा, किसान क्रेडिट कार्ड (KCC), सब्सिडी और कृषि मदद की जानकारी — पात्रता, दस्तावेज़, आवेदन और स्थिति देखने का तरीका। हर पोस्ट में आधिकारिक पोर्टल का link दिया है।",
    enIntro: "Government schemes, crop insurance, Kisan Credit Card (KCC), subsidies and farming support for farmers — eligibility, documents, how to apply and how to check status. Every post links to the official portal.",
    hiFaq: [["किसान योजना के लिए आवेदन कहाँ करें?", "हर पोस्ट में योजना के आधिकारिक पोर्टल का link है। कई काम जन सेवा केंद्र (CSC) और कृषि विभाग के कार्यालय से भी होते हैं।"],
            ["फसल बीमा का दावा कैसे करें?", "फसल नुकसान की सूचना तय समय में बीमा कंपनी या कृषि विभाग को देनी होती है। सही तरीका संबंधित पोस्ट और आधिकारिक पोर्टल पर देखें।"],
            ["भूमि record सही क्यों ज़रूरी है?", "PM Kisan जैसी योजनाओं में भूमि record और आधार का मिलान होता है। Record गलत हो तो किस्त रुक सकती है, इसलिए पहले उसे ठीक कराएँ।"]],
    enFaq: [["Where should I apply for a farmer scheme?", "Every post links to the scheme's official portal. Many services are also available at Common Service Centres (CSC) and agriculture department offices."],
            ["How do I claim crop insurance?", "Crop loss must be reported to the insurer or agriculture department within the fixed time. See the exact process in the related post and on the official portal."],
            ["Why must land records be correct?", "Schemes like PM Kisan match land records with Aadhaar. Wrong records can stop instalments, so get them corrected first."]]
  }
};
function breadcrumbHtml(items) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${items.map((it, i) =>
    `<li>${it.href ? `<a href="${esc(it.href)}">${esc(it.label)}</a>` : `<span aria-current="page">${esc(it.label)}</span>`}</li>`).join('<li class="bc-sep" aria-hidden="true">›</li>')}</ol></nav>`;
}
function setPageLd(obj) {
  let ld = document.getElementById("postLd");
  if (!ld) { ld = document.createElement("script"); ld.type = "application/ld+json"; ld.id = "postLd"; document.head.appendChild(ld); }
  ld.textContent = JSON.stringify(obj);
}

function renderCategory(id) {
  ensureExtraPosts();
  const c = catById(id);
  if (!c) { history.pushState(null,"","/"); route(); return; }
  const posts = allPosts().filter(p => p.category === id);
  const seo = CAT_SEO[id] || {};
  const intro = lang === "hi" ? seo.hiIntro : seo.enIntro;
  const faq = (lang === "hi" ? seo.hiFaq : seo.enFaq) || [];
  const otherCats = cats().filter(x => x.id !== id);
  $("#app").innerHTML = `
    ${breadcrumbHtml([{ label: t().home, href: "/" }, { label: c[lang] }])}
    <h1 class="section-title">${esc(c.icon + " " + c[lang])}</h1>
    ${intro ? `<p class="cat-intro">${esc(intro)}</p>` : ""}
    ${chips(id)}
    ${grid(posts)}
    ${faq.length ? `<h2 class="section-title">${lang === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Frequently asked questions"}</h2>
    <div class="faq-list">${faq.map(f => `<details class="faq-item"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("")}</div>` : ""}
    <h2 class="section-title">${lang === "hi" ? "दूसरी श्रेणियाँ भी देखें" : "Browse other categories"}</h2>
    <div class="cat-grid">${otherCats.map(x => `<a class="cat-card" data-cat="${esc(x.id)}" href="/category/${esc(x.id)}">
        <span class="cat-icon">${esc(x.icon)}</span><strong>${esc(x[lang])}</strong>
        <small>${esc((lang === "hi" ? x.hiDesc : x.enDesc) || "")}</small>
        <span class="count">${allPosts().filter(p => p.category === x.id).length} ${esc(t().postsWord)}</span>
      </a>`).join("")}</div>`;
  bindChips(); bindBookmarks();
  document.title = c[lang] + " — Sarkari Jankari";
  const catUrl = "https://sarkarijaankari.vercel.app/category/" + c.id;
  const mdC = document.querySelector('meta[name="description"]');
  const catDesc = ((lang === "hi" ? c.hiDesc : c.enDesc) || c[lang]) + (lang === "hi" ? " — kul " + posts.length + " post, har post me official link ke saath." : " — " + posts.length + " posts, each with the official link.");
  if (mdC) mdC.setAttribute("content", catDesc);
  const canonC = document.querySelector('link[rel="canonical"]');
  if (canonC) canonC.setAttribute("href", catUrl);
  const ogC = document.querySelector('meta[property="og:url"]');
  if (ogC) ogC.setAttribute("content", catUrl);
  const setMetaC = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute("content", val); };
  setMetaC('meta[property="og:title"]', c[lang] + " — Sarkari Jankari");
  setMetaC('meta[property="og:description"]', catDesc);
  setMetaC('meta[name="twitter:title"]', c[lang] + " — Sarkari Jankari");
  setMetaC('meta[name="twitter:description"]', catDesc);
  setPageLd({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: c[lang], description: intro || c[lang], url: catUrl,
        inLanguage: lang === "hi" ? "hi" : "en",
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: "https://sarkarijaankari.vercel.app/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkarijaankari.vercel.app/" },
        { "@type": "ListItem", position: 2, name: c[lang], item: catUrl }
      ] },
      ...(faq.length ? [{ "@type": "FAQPage", mainEntity: faq.map(f => ({
        "@type": "Question", name: f[0],
        acceptedAnswer: { "@type": "Answer", text: f[1] } })) }] : [])
    ]
  });
  window.scrollTo(0, 0);
}

/* Website team 29 Dec 2026 (12:07): khoj box saaf (x) button.
   Sirf tab dikhta hai jab kuch likha ho; dabane par likha saaf, focus wapas box me. */
function bindSearchClear(inputSel, btnSel) {
  const inp = $(inputSel), btn = $(btnSel);
  if (!inp || !btn) return;
  const sync = () => { btn.hidden = !inp.value; };
  inp.addEventListener("input", sync);
  inp.addEventListener("keydown", e => { if (e.key === "Escape" && inp.value) { e.preventDefault(); inp.value = ""; sync(); } });
  btn.addEventListener("click", () => { inp.value = ""; sync(); inp.focus(); });
  sync();
}

function setRobotsMeta(val) {
  const el = document.querySelector('meta[name="robots"]');
  if (el) el.setAttribute("content", val);
}
function renderSearchLanding() {
  ensureExtraPosts();
  const popularIds = ["pm-kisan-samman-nidhi", "ayushman-bharat-card", "aadhaar-update", "pan-card-banayein", "ration-card-up", "up-police-si-bharti", "up-scholarship", "pm-awas-yojana"];
  const popular = popularIds.map(id => postById(id)).filter(Boolean);
  $("#app").innerHTML = `
    <a class="back-link" href="/">${esc(t().back)}</a>
    <h2 class="section-title">🔍 ${lang === "hi" ? "जानकारी खोजें" : "Search information"}</h2>
    <p class="muted state-sub">${lang === "hi" ? "Yojana, bharti ya dastavej ka naam Hindi ya English me likhkar khojein — har post me official portal ka link milta hai." : "Search schemes, recruitments or documents in Hindi or English — every post links to the official portal."}</p>
    <form class="search-box search-refine" id="refineSearch" role="search">
      <input id="refineSearchInput" type="search" placeholder="${esc(t().searchPh)}"
        aria-label="${esc(t().searchAgain)}" enterkeyhint="search" autocomplete="off">
      <button type="button" class="search-clear" id="refineSearchClear" aria-label="${esc(t().clearSearch)}" title="${esc(t().clearSearch)}" hidden>×</button>
      <button type="submit">🔍 ${esc(t().searchBtn)}</button>
    </form>
    ${searchChipsHtml()}
    <h2 class="section-title">${lang === "hi" ? "लोकप्रिय विषय" : "Popular topics"}</h2>
    ${grid(popular)}
    <p class="search-help-row">${cats().map(c => `<a class="tag-chip" href="/category/${esc(c.id)}">${esc(c.icon + " " + c[lang])}</a>`).join(" ")}</p>`;
  bindBookmarks();
  bindSearchHelp();
  bindSearchClear("#refineSearchInput", "#refineSearchClear");
  $("#refineSearch").addEventListener("submit", e => {
    e.preventDefault();
    const nq = $("#refineSearchInput").value.trim();
    if (nq) { history.pushState(null, "", "/search?q=" + encodeURIComponent(nq)); route(); }
  });
  document.title = (lang === "hi" ? "खोजें (Search)" : "Search") + " — Sarkari Jankari";
  const canon = document.querySelector('link[rel="canonical"]');
  if (canon) canon.setAttribute("href", "https://sarkarijaankari.vercel.app/search");
}
function renderSearch(q) {
  if (!String(q || "").trim()) { renderSearchLanding(); return; }
  ensureExtraPosts();
  rememberSearch(q);
  const results = searchPosts(q);
  $("#app").innerHTML = `
    <a class="back-link" href="/">${esc(t().back)}</a>
    <h2 class="section-title">🔍 "${esc(q)}" — ${results.length} ${esc(t().resultsFor)}</h2>
    <form class="search-box search-refine" id="refineSearch" role="search">
      <input id="refineSearchInput" type="search" value="${esc(q)}" placeholder="${esc(t().searchPh)}"
        aria-label="${esc(t().searchAgain)}" enterkeyhint="search" autocomplete="off">
      <button type="button" class="search-clear" id="refineSearchClear" aria-label="${esc(t().clearSearch)}" title="${esc(t().clearSearch)}" hidden>×</button>
      <button type="submit">🔍 ${esc(t().searchBtn)}</button>
    </form>
    ${searchChipsHtml()}
    ${grid(results)}`;
  bindBookmarks();
  bindSearchHelp();
  bindSearchClear("#refineSearchInput", "#refineSearchClear");
  $("#refineSearch").addEventListener("submit", e => {
    e.preventDefault();
    const nq = $("#refineSearchInput").value.trim();
    if (nq && nq !== q) { history.pushState(null, "", "/search?q=" + encodeURIComponent(nq)); route(); }
  });
  document.title = q + " — Sarkari Jankari";
  setRobotsMeta("noindex, follow");
  const canon = document.querySelector('link[rel="canonical"]');
  if (canon) canon.setAttribute("href", "https://sarkarijaankari.vercel.app/search");
}

function renderSaved() {
  ensureExtraPosts();
  const posts = allPosts().filter(p => bookmarks().includes(p.id));
  $("#app").innerHTML = `
    <a class="back-link" href="/">${esc(t().back)}</a>
    <h2 class="section-title">★ ${esc(t().saved)}</h2>
    <p class="saved-bar"><span aria-live="polite"><b>${posts.length}</b> ${esc(t().savedCount)}</span>
    ${posts.length ? `<button type="button" class="btn saved-clear" id="clearSaved">${esc(t().clearSaved)}</button>` : ""}</p>
    ${posts.length ? grid(posts) : `<div class="empty-box">${esc(t().savedEmpty)}
      <p class="search-help-row">${cats().map(c => `<a class="tag-chip" href="/category/${esc(c.id)}">${esc(c.icon + " " + c[lang])}</a>`).join(" ")}</p></div>`}`;
  bindBookmarks();
  const clearBtn = $("#clearSaved");
  if (clearBtn) clearBtn.addEventListener("click", () => {
    if (window.confirm(t().clearSavedConfirm)) { store.set("bookmarks", []); route(); }
  });
  document.title = t().saved + " — Sarkari Jankari";
  setRobotsMeta("noindex, follow");
  const canon = document.querySelector('link[rel="canonical"]');
  if (canon) canon.setAttribute("href", "https://sarkarijaankari.vercel.app/saved");
}

// Run 84: body me H2 na ho to H3 ko H2 karo (H1 ke baad star na chhoote).
function normalizeHeadings(html) {
  const s = String(html || "");
  if (/<h2[\s>]/i.test(s) || !/<h3[\s>]/i.test(s)) return s;
  return s.replace(/<h3(?=[\s>])/gi, "<h2").replace(/<\/h3>/gi, "</h2>");
}
function renderPost(id) {
  const p = postById(id);
  if (!p) {
    if (!extraPostsLoaded) {
      /* Post posts2/posts3 me ho sakti hai — load karke dobara render
         hoga. Seedha khule prerender page par server wala content
         tab tak dikhta rahe, use mitao mat. */
      ensureExtraPosts();
      const pre = document.querySelector("#app > article:not(.post-page)");
      if (!pre) {
        $("#app").innerHTML = '<div class="empty-box">' +
          (lang === "hi" ? "जानकारी लोड हो रही है…" : "Loading information…") + "</div>";
      }
      return;
    }
    history.pushState(null,"","/"); route(); return;
  }
  rememberViewed(p.id);
  const c = catById(p.category);
  const saved = bookmarks().includes(p.id);
  const myTags = new Set((p.tags || []).map(x => String(x).toLowerCase()));
  /* Run 69: api/render.js jaisa sambandhit kram — shared tag pehle,
     barabar score par id-hash rotation, aakhiri 2 usi category ke
     ghumte hue post, taaki har post ko internal link mile. */
  const hashStr = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const related = allPosts().filter(x => x.id !== p.id)
    .map(x => ({ x, shared: (x.tags || []).filter(tg => myTags.has(String(tg).toLowerCase())).length }))
    .filter(r => r.shared > 0)
    .map(r => ({ x: r.x, score: r.shared * 10 + (r.x.category === p.category ? 2 : 0) + ((r.x.meta && r.x.meta.seo && (r.x.meta.seo.hiFaq || []).length >= 5) ? 1 : 0), h: hashStr(p.id + "|" + r.x.id) }))
    .sort((a, b) => b.score - a.score || a.h - b.h)
    .slice(0, 4).map(r => r.x);
  const relIds = new Set(related.map(x => x.id));
  const sameCat = allPosts().filter(x => x.id !== p.id && x.category === p.category && !relIds.has(x.id));
  if (sameCat.length) {
    const start = hashStr(p.id) % sameCat.length;
    for (let k = 0; k < sameCat.length && related.length < 6; k++) related.push(sameCat[(start + k) % sameCat.length]);
  }
  const url = "https://sarkarijaankari.vercel.app/post/" + p.id;
  /* Website team 29 Dec (20:07): lambe post ke liye vishay suchi (TOC)
     body ke h2/h3 se apne aap banti hai; 3 se kam heading ho to nahi dikhti.
     Padhne ka samay shabd gin kar (lagbhag 180 shabd/mint). */
  const tocItems = [];
  const bodyWithIds = normalizeHeadings(p.body[lang]).replace(/<h([23])(\s[^>]*)?>([\s\S]*?)<\/h\1>/gi,
    (m, lvl, attrs, inner) => {
      const label = inner.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      if (!label || tocItems.length >= 14) return m;
      const id = "sec-" + (tocItems.length + 1);
      tocItems.push({ id, lvl, label });
      const cleanAttrs = String(attrs || "").replace(/\sid\s*=\s*("[^"]*"|'[^']*')/i, "");
      return `<h${lvl}${cleanAttrs} id="${id}">${inner}</h${lvl}>`;
    });
  const tocHtml = tocItems.length >= 3
    ? `<nav class="post-toc" aria-label="${esc(t().tocTitle)}"><p class="post-toc-title">${esc(t().tocTitle)}</p><ol>${
        tocItems.map(i => `<li class="toc-l${i.lvl}"><a href="#${i.id}">${esc(i.label)}</a></li>`).join("")
      }</ol></nav>` : "";
  const readMins = readMinsOf(p);
  $("#app").innerHTML = `
    ${breadcrumbHtml([{ label: t().home, href: "/" }, { label: c ? c[lang] : p.category, href: "/category/" + p.category }, { label: p.title[lang] }])}
    <article class="post-page">
      <div class="post-meta"><span class="badge" data-cat="${esc(p.category)}">${c ? esc(c.icon + " " + c[lang]) : ""}</span><span class="post-date">📅 ${esc(fmtDate(p.date))}</span><span class="post-read">⏱ ${readMins} ${esc(t().minRead)}</span></div>
      <h1>${esc(p.title[lang])}</h1>
      <p class="muted">${esc(p.excerpt[lang])}</p>
      ${tocHtml}
      <div class="post-body">${bodyWithIds}</div>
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
      ${(() => { const sc = (p.meta && p.meta.scheme) || {}; const rows = [
        [at("benefit"), sc.benefit], [at("eligibility"), sc.eligibility],
        [at("documentsNeeded"), sc.documents], [at("applyProcess"), sc.apply]
      ].filter(r => r[1]);
        return rows.length ? `<h3 class="table-heading">🏛️ ${esc(at("schemeInfo"))}</h3>
        <table class="info-table"><tbody>${rows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table>` : ""; })()}
      ${p.meta && safeUrl(p.meta.image) ? `<p><img src="${esc(safeUrl(p.meta.image))}" alt="${esc(p.title[lang])}" loading="lazy" style="max-width:100%;border-radius:14px"></p>` : ""}
      ${(() => { const vd = (p.meta && (p.meta.lastVerified || (p.meta.seo && p.meta.seo.verified))) || ""; return vd ? `<p class="muted">✔️ ${esc(at("lastVerified"))}: ${esc(fmtDate(vd))}</p>` : ""; })()}
      ${(() => { const faq = dedupeFaq(p.meta && p.meta.seo && (lang === "hi" ? p.meta.seo.hiFaq : p.meta.seo.enFaq));
        return faq.length ? `<h2 class="section-title">${lang === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Frequently asked questions"}</h2>
        ${faq.length >= 2 ? `<p class="faq-toggle-row"><button type="button" class="btn faq-toggle" id="faqToggle" aria-expanded="false">${esc(t().faqOpenAll)}</button></p>` : ""}
        <div class="faq-list">${faq.map(f => `<details class="faq-item"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("")}</div>` : ""; })()}
      <div class="notice">⚠️ ${esc(t().notice)}</div>
      <div class="post-actions">
        ${p.official && safeUrl(p.official.url) ? `<a class="btn accent" href="${esc(safeUrl(p.official.url))}" target="_blank" rel="noopener noreferrer">🌐 ${esc(t().officialSite)}: ${esc(p.official.name)} ↗</a>` : ""}
        <button type="button" class="bookmark-btn ${saved ? "saved" : ""}" data-bookmark="${esc(p.id)}" aria-pressed="${saved ? "true" : "false"}">${saved ? "★ " + esc(t().savedBtn) : "☆ " + esc(t().save)}</button>
        <a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(p.title[lang] + "\n" + url)}">💬 ${esc(t().whatsapp)}</a>
        <button type="button" class="btn" id="copyBtn">🔗 ${esc(t().copyLink)}</button>
        <button type="button" class="btn" id="printBtn">🖨️ ${esc(t().print)}</button>
        <button type="button" class="btn" id="listenBtn" aria-pressed="false" title="${esc(t().listenNote)}">🔊 ${esc(t().listen)}</button>
      </div>
      ${(p.tags || []).length ? `<p class="tag-row"><b>${lang === "hi" ? "संबंधित खोज" : "Related searches"}:</b> ${(p.tags || []).slice(0, 8).map(tg => `<a class="tag-chip" href="/search?q=${encodeURIComponent(tg)}">${esc(tg)}</a>`).join(" ")}</p>` : ""}
    </article>
    ${related.length ? `<h2 class="section-title">${esc(t().related)}</h2>${grid(related)}` : ""}`;
  bindBookmarks();
  const faqToggle = $("#faqToggle");
  if (faqToggle) faqToggle.addEventListener("click", () => {
    const items = document.querySelectorAll(".faq-item");
    const open = faqToggle.getAttribute("aria-expanded") !== "true";
    items.forEach(d => { d.open = open; });
    faqToggle.setAttribute("aria-expanded", String(open));
    faqToggle.textContent = open ? t().faqCloseAll : t().faqOpenAll;
  });
  /* TOC link: hash router se takraye bina us hisse tak scroll */
  document.querySelectorAll(".post-toc a").forEach(a => a.addEventListener("click", e => {
    const target = document.getElementById(a.getAttribute("href").slice(1));
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }));
  $("#printBtn").addEventListener("click", () => window.print());
  /* Sunne ka button: browser ki awaaz, koi paid service nahi. Lambi
     jaankari tukdon me boli jaati hai taaki beech me na ruke. */
  const listenBtn = $("#listenBtn");
  if (listenBtn) {
    if (!("speechSynthesis" in window)) listenBtn.hidden = true;
    listenBtn.addEventListener("click", () => {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
        listenBtn.setAttribute("aria-pressed", "false");
        listenBtn.textContent = "🔊 " + t().listen;
        return;
      }
      const plain = (p.title[lang] + ". " + p.excerpt[lang] + ". " +
        String(p.body[lang] || "").replace(/<[^>]+>/g, " "))
        .replace(/\s+/g, " ").trim().slice(0, 6000);
      const chunks = plain.match(/[^.!?।]{1,180}[.!?।]?/g) || [plain];
      listenBtn.setAttribute("aria-pressed", "true");
      listenBtn.textContent = "⏹ " + t().stopListen;
      chunks.forEach((chunk, i) => {
        const u = new SpeechSynthesisUtterance(chunk.trim());
        u.lang = lang === "hi" ? "hi-IN" : "en-IN";
        u.rate = 0.95;
        if (i === chunks.length - 1) u.onend = u.onerror = () => {
          listenBtn.setAttribute("aria-pressed", "false");
          listenBtn.textContent = "🔊 " + t().listen;
        };
        window.speechSynthesis.speak(u);
      });
    });
  }
  $("#copyBtn").addEventListener("click", async e => {
    try { await navigator.clipboard.writeText(url); e.target.textContent = "✓ " + t().copied; }
    catch (err) { e.target.textContent = url; }
  });
  document.title = trimTitle((p.meta && p.meta.seo && p.meta.seo.title) || p.title[lang]);
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", trimDesc((p.meta && p.meta.seo && p.meta.seo.description) || p.excerpt[lang]));
  const setMeta = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute("content", val); };
  setMeta('meta[property="og:title"]', p.title[lang] + " — Sarkari Jankari");
  setMeta('meta[property="og:description"]', p.excerpt[lang]);
  setMeta('meta[property="og:url"]', url);
  setMeta('meta[name="twitter:title"]', p.title[lang] + " — Sarkari Jankari");
  setMeta('meta[name="twitter:description"]', p.excerpt[lang]);
  setMeta('meta[property="og:type"]', "article");
  // Run 81: article meta SPA me bhi (prerender jaisa) — tareekh/section/tag.
  const setArticleMeta = (prop, val) => {
    let el = document.querySelector('meta[property="' + prop + '"]');
    if (!el) { el = document.createElement("meta"); el.setAttribute("property", prop); document.head.appendChild(el); }
    el.setAttribute("content", val);
  };
  setArticleMeta("article:published_time", p.date || "");
  setArticleMeta("article:modified_time", [p.date, p.meta && p.meta.lastVerified, p.meta && p.meta.modified, p.meta && p.meta.seo && p.meta.seo.verified].filter(Boolean).sort().pop() || "");
  setArticleMeta("article:section", c ? c[lang] : p.category);
  setArticleMeta("article:author", "Sarkari Jankari");
  document.querySelectorAll('meta[property="article:tag"]').forEach(el => el.remove());
  (p.tags || []).slice(0, 8).forEach(tg => {
    const el = document.createElement("meta");
    el.setAttribute("property", "article:tag");
    el.setAttribute("content", tg);
    document.head.appendChild(el);
  });
  setMeta('meta[property="og:image:alt"]', p.title[lang]);
  const canon = document.querySelector('link[rel="canonical"]');
  if (canon) canon.setAttribute("href", url);
  /* Post ka Article schema (ECC seo skill) — Google ko post ki pehchan mile */
  let ld = document.getElementById("postLd");
  if (!ld) {
    ld = document.createElement("script");
    ld.type = "application/ld+json"; ld.id = "postLd";
    document.head.appendChild(ld);
  }
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article",
        headline: p.title[lang], description: p.excerpt[lang],
        datePublished: p.date, dateModified: [p.date, p.meta && p.meta.lastVerified, p.meta && p.meta.modified, p.meta && p.meta.seo && p.meta.seo.verified].filter(Boolean).sort().pop(),
        inLanguage: lang === "hi" ? "hi" : "en",
        mainEntityOfPage: url, url: url,
        keywords: (p.tags || []).join(", "),
        author: { "@type": "Organization", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: "https://sarkarijaankari.vercel.app/" },
        publisher: { "@type": "Organization", name: "Sarkari Jankari", alternateName: ["Sarkari Jaankari", "सरकारी जानकारी"], url: "https://sarkarijaankari.vercel.app/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkarijaankari.vercel.app/" },
        { "@type": "ListItem", position: 2, name: c ? c[lang] : p.category, item: "https://sarkarijaankari.vercel.app/category/" + p.category },
        { "@type": "ListItem", position: 3, name: p.title[lang], item: url }
      ] },
      ...(dedupeFaq(p.meta && p.meta.seo && (lang === "hi" ? p.meta.seo.hiFaq : p.meta.seo.enFaq)).length
        ? [{ "@type": "FAQPage", mainEntity: dedupeFaq(lang === "hi" ? p.meta.seo.hiFaq : p.meta.seo.enFaq).map(f => ({
            "@type": "Question", name: f[0],
            acceptedAnswer: { "@type": "Answer", text: f[1] } })) }]
        : [])
    ]
  });
  window.scrollTo(0, 0);
}


/* ---------- AdSense taiyaari: About / Contact / Privacy / Disclaimer ----------
   Ye chaar page AdSense review aur pathak ke bharose ke liye zaroori hain.
   Crawler ko yahi content api/render.js prerender se milta hai. */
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
<li>Google ki DART cookie Google ko aapki yatra ke aadhar par vigyapan dikhane me saksham banati hai. Aap <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Google Ads Settings</a> par jaakar personalized vigyapan band kar sakte hain.</li>
<li>Teesre-paksh ke vigyapankartaon ki cookies ko aap <a href="https://www.aboutads.info/choices/" rel="noopener noreferrer" target="_blank">aboutads.info</a> par jaakar bhi band kar sakte hain.</li>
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
<li>Google's DART cookie enables it to serve ads based on your visits. You can opt out of personalised advertising at <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Google Ads Settings</a>.</li>
<li>You can also opt out of third-party vendor cookies at <a href="https://www.aboutads.info/choices/" rel="noopener noreferrer" target="_blank">aboutads.info</a>.</li>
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
const STATIC_PAGE_IDS = Object.keys(STATIC_PAGES);
function renderStaticPage(id) {
  const pg = STATIC_PAGES[id];
  if (!pg) { renderHome("all"); return; }
  const title = lang === "hi" ? pg.hiTitle : pg.enTitle;
  const desc = lang === "hi" ? pg.hiDesc : pg.enDesc;
  $("#app").innerHTML = `
    <a class="back-link" href="/">${esc(t().back)}</a>
    <article class="post-detail">
      <h1>${esc(title.replace(/ — Sarkari Jankari$/, ""))}</h1>
      <div class="post-body">${normalizeHeadings(lang === "hi" ? pg.hiBody : pg.enBody)}</div>
    </article>`;
  document.title = title;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", desc);
  const canon = document.querySelector('link[rel="canonical"]');
  if (canon) canon.setAttribute("href", "https://sarkarijaankari.vercel.app/" + id);
  window.scrollTo(0, 0);
}

let lastTrackedHash = null;
/* ---------- Router ---------- */
function route() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  const hash = location.hash || "#/";
  document.title = "Sarkari Jankari — सरकारी योजना, नौकरी, दस्तावेज़ और लोन जानकारी";
  const md0 = document.querySelector('meta[name="description"]');
  if (md0) md0.setAttribute("content", t().heroSub);
  const setMeta0 = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute("content", val); };
  setMeta0('meta[property="og:title"]', "Sarkari Jankari — सरकारी योजना, नौकरी और दस्तावेज़");
  setMeta0('meta[property="og:description"]', t().heroSub);
  setMeta0('meta[property="og:type"]', "website");
  setMeta0('meta[property="og:url"]', "https://sarkarijaankari.vercel.app/");
  setMeta0('meta[name="twitter:title"]', "Sarkari Jankari — सरकारी योजना, नौकरी और दस्तावेज़");
  setMeta0('meta[name="twitter:description"]', t().heroSub);
  setRobotsMeta("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
  const canon0 = document.querySelector('link[rel="canonical"]');
  if (canon0) canon0.setAttribute("href", "https://sarkarijaankari.vercel.app/");
  const pathParts = location.pathname.replace(/^\//, "").replace(/\/$/, "").split("/").filter(Boolean);
  const cleanRoute = (pathParts[0] === "post" || pathParts[0] === "category" || pathParts[0] === "tools" || pathParts[0] === "state" || pathParts[0] === "job-alert" || pathParts[0] === "search" || pathParts[0] === "saved" || STATIC_PAGE_IDS.includes(pathParts[0])) ? pathParts : null;
  const hashParts = hash.replace(/^#\//, "").split("/");
  const parts = (hash.length > 2 ? hashParts : (cleanRoute || hashParts));
  const oldLd = document.getElementById("postLd");
  if (oldLd && parts[0] !== "post" && parts[0] !== "category" && parts[0] !== "state" && parts[0] !== "job-alert") oldLd.remove();
  if (parts[0] === "post" && parts[1]) renderPost(decodeURIComponent(parts[1]));
  else if (parts[0] === "category" && parts[1]) renderCategory(decodeURIComponent(parts[1]));
  else if (parts[0] === "search") renderSearch(parts[1] ? decodeURIComponent(parts.slice(1).join("/")) : (new URLSearchParams(location.search).get("q") || ""));
  else if (parts[0] === "saved") renderSaved();
  else if (parts[0] === "job-alert") renderJobAlert(parts[1] ? decodeURIComponent(parts[1]) : null);
  else if (parts[0] === "state") renderState(parts[1] ? decodeURIComponent(parts[1]) : null);
  else if (parts[0] === "tools") renderTools();
  else if (STATIC_PAGE_IDS.includes(parts[0])) renderStaticPage(parts[0]);
  else if (parts[0] === "admin") renderAdminPage();
  else renderHome("all");
  renderNav(cleanRoute ? "/" + cleanRoute.join("/") : hash);
  const trackKey = cleanRoute ? "/" + cleanRoute.join("/") : hash;
  if (trackKey !== lastTrackedHash) { lastTrackedHash = trackKey; trackView(trackKey); }
}
function renderNav(hash) {
  const items = [
    { href: "/", label: t().menuHome },
    { href: "/category/documents", label: t().menuKaam + " ▾" },
    { href: "/category/naukri", label: t().menuNaukri + " ▾" },
    { href: "/category/yojana", label: t().menuYojana + " ▾" },
    { href: "/category/finance", label: t().menuFinance + " ▾" },
    { href: "/state", label: t().menuRajya + " ▾" },
    { href: "/tools", label: t().menuTools + " ▾" },
    { href: "/saved", label: "★ " + t().saved }
  ];
  /* Active nav: home (khaali hash), post page par uski category, state/tools ke andar ke page bhi highlight hon.
     Exact page par aria-current="page", parent section par aria-current="true". */
  let activeHref = hash || "/";
  if (activeHref === "#/" || activeHref === "#") activeHref = "/";
  let exact = true;
  const postMatch = activeHref.match(/^\/post\/([^/?#]+)/);
  if (postMatch) {
    const post = postById(decodeURIComponent(postMatch[1]));
    activeHref = post ? "/category/" + post.category : "";
    exact = false;
  } else if (activeHref.startsWith("/state") || activeHref.startsWith("#/state")) { exact = activeHref === "/state" || activeHref === "#/state"; activeHref = "/state"; }
  else if (activeHref.startsWith("/tools")) { activeHref = "/tools"; exact = hash === "/tools"; }
  else if (activeHref.startsWith("/job-alert") || activeHref.startsWith("#/job-alert")) { activeHref = "/category/naukri"; exact = false; }
  else if (activeHref === "/saved" || activeHref === "#/saved") { activeHref = "/saved"; }
  const nav = $("#topNav");
  nav.setAttribute("aria-label", lang === "hi" ? "मुख्य मेनू" : "Main menu");
  nav.innerHTML = items.map(i => {
    const on = i.href === activeHref;
    return `<a href="${esc(i.href)}" class="${on ? "active" : ""}"${on ? ` aria-current="${exact ? "page" : "true"}"` : ""}>${esc(i.label)}</a>`;
  }).join("");
}

/* ---------- Language / theme / font ---------- */
function applyChrome() {
  document.documentElement.lang = lang === "hi" ? "hi" : "en";
  const brandCfg = siteSettings.brand || {};
  $("#brandName").textContent = (lang === "hi" ? brandCfg.nameHi : brandCfg.nameEn) || t().brand;
  $("#brandTag").textContent = (lang === "hi" ? brandCfg.tagHi : brandCfg.tagEn) || t().tag;
  $("#langHi").classList.toggle("active", lang === "hi");
  $("#langEn").classList.toggle("active", lang === "en");
  $("#langHi").setAttribute("aria-pressed", lang === "hi" ? "true" : "false");
  $("#langEn").setAttribute("aria-pressed", lang === "en" ? "true" : "false");
  const darkNow = document.body.classList.contains("dark");
  $("#themeBtn").setAttribute("aria-pressed", darkNow ? "true" : "false");
  $("#themeBtn").setAttribute("aria-label", lang === "hi" ? "Dark mode चालू/बंद करें" : "Toggle dark mode");
  $("#themeBtn").title = $("#themeBtn").getAttribute("aria-label");
  updateFontBtn();
  const topBtn = $("#backTop");
  if (topBtn) { topBtn.setAttribute("aria-label", t().backTop); topBtn.title = t().backTop; }
  $("#chatFab").setAttribute("aria-label", t().chatFab);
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
  $("#themeBtn").setAttribute("aria-pressed", dark ? "true" : "false");
});
if (document.body.classList.contains("dark")) $("#themeBtn").textContent = "☀️";

let fontScale = store.get("fontScale", 1);
if (!(fontScale >= 0.9 && fontScale <= 1.3)) fontScale = 1;
const applyFont = () => document.documentElement.style.setProperty("--font-scale", fontScale);
function updateFontBtn(announce) {
  const btn = $("#fontBtn"); if (!btn) return;
  const pct = Math.round(fontScale * 100);
  btn.textContent = fontScale >= 1.15 ? "A++" : fontScale > 1 ? "A+" : "A";
  const label = lang === "hi" ? "अक्षर का आकार बदलें (अभी " + pct + "%)" : "Change font size (now " + pct + "%)";
  btn.setAttribute("aria-label", label); btn.title = label;
  if (announce) { const m = $("#fontMsg"); if (m) m.textContent = lang === "hi" ? "अक्षर का आकार " + pct + "%" : "Font size " + pct + "%"; }
}
applyFont(); updateFontBtn(false);
$("#fontBtn").addEventListener("click", () => {
  fontScale = fontScale >= 1.25 ? 0.95 : Math.round((fontScale + 0.1) * 100) / 100;
  store.set("fontScale", fontScale); applyFont(); updateFontBtn(true);
});
/* Lambhi jaankari padhte samay upar patli progress patti — kitna padha, pata chale.
   Sirf dikhawa hai (aria-hidden), print me band, scroll passive + rAF. */
(function readProgressInit() {
  const bar = $("#readProgressBar"); if (!bar) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 400 ? Math.min(1, Math.max(0, (window.scrollY || 0) / max)) : 0;
    bar.style.transform = "scaleX(" + p + ")";
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
})();
/* Keyboard: "/" dabane se khoj box par jayein (likhte samay nahi). */
document.addEventListener("keydown", e => {
  if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
  const a = document.activeElement;
  if (a && (/INPUT|TEXTAREA|SELECT/.test(a.tagName) || a.isContentEditable)) return;
  const inp = $("#heroSearchInput");
  if (inp) { e.preventDefault(); inp.focus(); inp.scrollIntoView({ block: "center" }); }
});
$("#year").textContent = new Date().getFullYear();
/* Lambi list/post me upar jaane ka button — 600px scroll ke baad dikhta
   hai, chat button se takrata nahi (baayein taraf hai). */
(function backTopInit() {
  const btn = $("#backTop");
  if (!btn) return;
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      btn.classList.toggle("show", (window.scrollY || 0) > 600);
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  btn.addEventListener("click", () => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
})();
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
    if (l.external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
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
    return { text: L.botLatest, links: allPosts().slice(0, 4).map(p => ({ label: "📄 " + p.title[lang], href: "/post/" + p.id, postId: p.id })) };
  }
  if (/(categor|shreni|kya kya hai|website me kya|श्रेणी)/.test(q)) {
    return { text: L.botCats, links: cats().map(c => ({ label: c.icon + " " + c[lang], href: "/category/" + c.id })) };
  }
  const results = searchPosts(question).slice(0, 3);
  if (!results.length) return { text: L.botNotFound };
  const top = results[0];
  const links = results.map(p => ({ label: "📄 " + L.botOpen + ": " + p.title[lang], href: "/post/" + p.id, postId: p.id }));
  if (top.official && safeUrl(top.official.url)) links.push({ label: "🌐 " + L.botOfficial + ": " + top.official.name, href: safeUrl(top.official.url), external: true });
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
  $("#chatFab").setAttribute("aria-expanded", open ? "true" : "false");
  if (open && !chatStarted) { chatStarted = true; addMsg(t().botHello, "bot"); }
  if (open) $("#chatInput").focus();
});
$("#chatClose").addEventListener("click", () => { setPanel(chatBox, false); $("#chatFab").setAttribute("aria-expanded", "false"); $("#chatFab").focus(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { setPanel(chatBox, false); $("#chatFab").setAttribute("aria-expanded", "false"); setPanel($("#adminBox"), false); } });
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
    el.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.47.10/dist/umd/supabase.min.js";
    el.integrity = "sha384-z4iWwfGok6nwo14qorcgp9QHDhY0q4kM3S2mWKmdxg/N9+jiyxlx6oqp6vHl3t8V"; el.crossOrigin = "anonymous";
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
  is_published: r.is_published !== false,
  status: r.status || (r.is_published === false ? "draft" : "published"),
  is_pinned: !!r.is_pinned,
  schedule_at: r.schedule_at || null,
  expires_at: r.expires_at || null,
  meta: r.meta || {},
  jobInfo: (r.meta && r.meta.jobInfo) || undefined,
  state: (r.meta && r.meta.state) || undefined,
  column: (r.meta && r.meta.column) || undefined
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
  const postId = hash.startsWith("#/post/") ? decodeURIComponent(hash.slice(7)) : (hash.startsWith("/post/") ? decodeURIComponent(hash.slice(6)) : null);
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

/* ---------- Admin Control Center (sirf admin login par) ---------- */
const SITE_VERSION = "2026-12-23-admin1";
const ADMIN_I18N = {
  hi: {
    ccTitle:"एडमिन कंट्रोल सेंटर", dashboard:"डैशबोर्ड", allPosts:"सारी पोस्ट", jobs:"नौकरी", schemes:"सरकारी योजना",
    documents:"दस्तावेज़", loan:"लोन / वित्त", education:"शिक्षा", news:"नई अपडेट", categories:"श्रेणियाँ",
    seo:"SEO", media:"मीडिया", users:"एडमिन यूज़र", analytics:"एनालिटिक्स", activity:"एक्टिविटी लॉग",
    backup:"बैकअप / Import-Export", settings:"वेबसाइट सेटिंग", technical:"टेक्निकल जानकारी", trash:"ट्रैश",
    totalPosts:"कुल पोस्ट", livePosts:"लाइव पोस्ट", activeJobs:"चालू नौकरी फॉर्म", totalSchemes:"कुल योजना",
    visitorsToday:"आज के विज़िटर (views)", visitorsTotal:"कुल views", pending:"Pending / Draft", publishedToday:"आज प्रकाशित",
    quickActions:"Quick Actions", addPost:"नई पोस्ट", addJob:"नई नौकरी", addScheme:"नई योजना", addDocument:"नया दस्तावेज़",
    recentPosts:"ताज़ा पोस्ट", pinnedPosts:"📌 Homepage पर Pin", catCounts:"Category-wise पोस्ट",
    searchPh:"पोस्ट खोजें (नाम / ID)…", edit:"Edit", del:"Delete", publish:"Publish", draft:"Draft", archive:"Archive",
    trashBtn:"Trash में डालें", recover:"Recover", pin:"Pin करें", unpin:"Pin हटाएँ", view:"देखें",
    statusPublished:"Published", statusDraft:"Draft", statusArchived:"Archived", statusTrash:"Trash",
    scheduled:"Scheduled", expired:"Expiry हो गई", sourceDb:"Database", sourceBuiltin:"posts.js", sourceLocal:"Local",
    save:"Save करें", cancel:"Cancel", newPost:"नई पोस्ट", editPost:"पोस्ट Edit करें",
    basicInfo:"मूल जानकारी", jobInfo:"नौकरी की जानकारी", schemeInfo:"योजना की जानकारी", seoInfo:"SEO जानकारी",
    publishControl:"प्रकाशन नियंत्रण", status:"स्थिति", scheduleDate:"Schedule तारीख़ (इस दिन से दिखे)",
    expiryDate:"Expiry तारीख़ (इसके बाद छिपे)", pinHome:"Homepage पर Pin करें",
    lastVerified:"आधिकारिक जानकारी आख़िरी बार जाँची (तारीख़)", state:"राज्य", imageUrl:"Photo का link (URL, चाहें तो)",
    department:"विभाग", totalVacancy:"कुल पद", salary:"वेतन", qualification:"योग्यता", lastDate:"अंतिम तारीख़",
    applyStart:"आवेदन शुरू", examStage:"परीक्षा / अगला चरण", feeGeneral:"शुल्क General/OBC/EWS", feeReserved:"शुल्क SC/ST/PwBD",
    jobType:"नौकरी का प्रकार", jobPlace:"नौकरी का स्थान", benefit:"लाभ", eligibility:"पात्रता / योग्यता",
    documentsNeeded:"ज़रूरी दस्तावेज़", applyProcess:"आवेदन प्रक्रिया", seoTitle:"SEO Title", seoDesc:"Meta Description", seoKeywords:"Keywords",
    officialWarn:"Official source link ज़रूर डालें — बिना आधिकारिक link वाली पोस्ट पर भरोसा कम होता है।",
    saved:"Save हो गया ✓", deleted:"हमेशा के लिए delete हो गई ✓", movedTrash:"Trash में डाल दी ✓",
    recovered:"Recover हो गई ✓", confirmTrash:"यह पोस्ट Trash में जाएगी और website से छिप जाएगी। पक्का?",
    confirmPermanent:"यह पोस्ट database से हमेशा के लिए delete हो जाएगी। पक्का delete करें?",
    builtinNote:"यह पोस्ट posts.js file में है। Edit/Save करने पर इसकी copy database में बन जाएगी और वही दिखेगी। Trash में डालने से यह website से छिप जाएगी, लेकिन file से हटाना code से होगा।",
    migrationWarn:"⚠️ Database migration अभी नहीं चली है, इसलिए Archive/Trash/Pin/Schedule/Expiry और job-scheme-SEO extra fields database में save नहीं होंगे। Supabase SQL Editor में admin-control-center-migration.sql एक बार चलाएँ, फिर यह panel पूरी power से चलेगा। तब तक Draft/Publish और बाकी काम चलता रहेगा।",
    importAll:"सारी posts.js पोस्ट database में Import करें", importDone:"Import हो गया ✓",
    exportJson:"सारी पोस्ट JSON Export (Backup)", importJson:"JSON Import करें",
    backupNote:"यह Export आपकी पोस्ट का backup है। Database का असली backup Supabase Dashboard से होता है — free plan में automatic backup की guarantee नहीं है, इसलिए समय-समय पर Export लेकर संभालकर रखें।",
    analyticsNote:"Views हर page खुलने पर गिने जाते हैं (page_views)। यह असली visitor की पहचान नहीं है, सिर्फ़ page खुलने की गिनती है।",
    topPosts:"सबसे ज़्यादा देखी गई पोस्ट", last7:"पिछले 7 दिन के views", viewsWord:"views",
    seoAudit:"SEO जाँच — सुधार वाली पोस्ट", missingOfficial:"Official link नहीं है", missingExcerpt:"छोटा सार (excerpt) खाली है",
    longTitle:"शीर्षक बहुत लंबा है", noVerified:"Last verified तारीख़ नहीं है", seoOk:"सब ठीक है ✓",
    sitemap:"Sitemap देखें", robots:"Robots.txt देखें",
    mediaNote:"Website की photo: logo और share photo (og-image) नीचे हैं। Photo upload की storage अभी setup नहीं है — पोस्ट में photo का link (URL) डाल सकते हैं, वह editor में है।",
    usersNote:"अभी सिर्फ़ Super Admin चलता है — जिसका email admin_users table में है, वही पूरा panel चला सकता है। नया admin जोड़ने के लिए Supabase SQL Editor में admin_users में email जोड़ें और Authentication में उसका user बनाएँ। Editor/Author अलग role और 2FA इस free setup में अभी configure नहीं हैं — ये झूठा button बनाकर नहीं दिखाए गए हैं।",
    currentAdmin:"आप (Super Admin)", role:"Role",
    settingsNote:"Website का नाम, tagline और नई category यहाँ से बदल सकते हैं। Migration चली हो तो बदलाव सब visitor को दिखेगा, वरना सिर्फ़ इस browser में रहेगा।",
    siteNameHi:"Website नाम (Hindi)", siteNameEn:"Website नाम (English)", tagHi:"Tagline (Hindi)", tagEn:"Tagline (English)",
    addCategory:"नई Category जोड़ें", catId:"Category ID (English, छोटे अक्षर)", catIcon:"Icon (emoji)", catHi:"नाम (Hindi)", catEn:"नाम (English)",
    techNote:"Website की पूरी technical जानकारी — जो असल में है वही दिखाया गया है।",
    activityNote:"किस admin ने कब क्या बदला। Migration चली हो तो यह database में save होता है, वरना सिर्फ़ इस browser में।",
    noActivity:"अभी कोई activity नहीं है।", loginAs:"Login", logout:"लॉगआउट",
    emptyList:"इसमें कोई पोस्ट नहीं है।", loading:"लोड हो रहा है…", backSite:"← Website देखें",
    newsNote:"सबसे ताज़ा अपडेट पहले — Pin की हुई पोस्ट सबसे ऊपर।",
    catNote:"हर category की पोस्ट गिनती। Category पर click करने से उसकी पोस्ट खुलेंगी।",
    importConfirm:"JSON file की पोस्ट database में Import होंगी, एक ही ID वाली पोस्ट update हो जाएगी। आगे बढ़ें?",
    importAllConfirm:"posts.js की सारी पोस्ट database में copy होंगी ताकि सब edit/delete हो सकें। आगे बढ़ें?",
    fileError:"File पढ़ नहीं पाया। सही JSON file चुनें।", dbError:"Database में save नहीं हुआ: ",
    onlyAdmin:"यह हिस्सा सिर्फ़ एडमिन के लिए है। पोस्ट जोड़ना, edit और delete सिर्फ़ एडमिन लॉगिन से होगा।",
    loginFail:"लॉगिन नहीं हुआ। Email/password जाँचकर दोबारा कोशिश करें।",
    notAdmin:"यह email एडमिन सूची में नहीं है, इसलिए डैशबोर्ड नहीं खुला।"
  },
  en: {
    ccTitle:"Admin Control Center", dashboard:"Dashboard", allPosts:"All Posts", jobs:"Jobs", schemes:"Govt Schemes",
    documents:"Documents", loan:"Loan / Finance", education:"Education", news:"Latest Updates", categories:"Categories",
    seo:"SEO", media:"Media", users:"Admin Users", analytics:"Analytics", activity:"Activity Log",
    backup:"Backup / Import-Export", settings:"Website Settings", technical:"Technical Info", trash:"Trash",
    totalPosts:"Total Posts", livePosts:"Live Posts", activeJobs:"Open Job Forms", totalSchemes:"Total Schemes",
    visitorsToday:"Views Today", visitorsTotal:"Total Views", pending:"Pending / Draft", publishedToday:"Published Today",
    quickActions:"Quick Actions", addPost:"Add Post", addJob:"Add Job", addScheme:"Add Scheme", addDocument:"Add Document",
    recentPosts:"Recent Posts", pinnedPosts:"📌 Pinned on Homepage", catCounts:"Posts by Category",
    searchPh:"Search posts (name / ID)…", edit:"Edit", del:"Delete", publish:"Publish", draft:"Draft", archive:"Archive",
    trashBtn:"Move to Trash", recover:"Recover", pin:"Pin", unpin:"Unpin", view:"View",
    statusPublished:"Published", statusDraft:"Draft", statusArchived:"Archived", statusTrash:"Trash",
    scheduled:"Scheduled", expired:"Expired", sourceDb:"Database", sourceBuiltin:"posts.js", sourceLocal:"Local",
    save:"Save", cancel:"Cancel", newPost:"New Post", editPost:"Edit Post",
    basicInfo:"Basic Information", jobInfo:"Job Information", schemeInfo:"Scheme Information", seoInfo:"SEO Information",
    publishControl:"Publishing Controls", status:"Status", scheduleDate:"Schedule date (visible from)",
    expiryDate:"Expiry date (hidden after)", pinHome:"Pin on homepage",
    lastVerified:"Official info last verified (date)", state:"State", imageUrl:"Photo link (URL, optional)",
    department:"Department", totalVacancy:"Total posts", salary:"Salary", qualification:"Qualification", lastDate:"Last date",
    applyStart:"Application starts", examStage:"Exam / next stage", feeGeneral:"Fee General/OBC/EWS", feeReserved:"Fee SC/ST/PwBD",
    jobType:"Job type", jobPlace:"Job location", benefit:"Benefit", eligibility:"Eligibility",
    documentsNeeded:"Documents needed", applyProcess:"How to apply", seoTitle:"SEO Title", seoDesc:"Meta Description", seoKeywords:"Keywords",
    officialWarn:"Always add the official source link — posts without it are trusted less.",
    saved:"Saved ✓", deleted:"Permanently deleted ✓", movedTrash:"Moved to trash ✓",
    recovered:"Recovered ✓", confirmTrash:"This post will move to trash and hide from the website. Sure?",
    confirmPermanent:"This post will be permanently deleted from the database. Delete for sure?",
    builtinNote:"This post lives in the posts.js file. Saving it creates a database copy that will be shown instead. Moving it to trash hides it from the website, but removing it from the file needs a code change.",
    migrationWarn:"⚠️ The database migration has not run yet, so Archive/Trash/Pin/Schedule/Expiry and job-scheme-SEO extra fields will not save to the database. Run admin-control-center-migration.sql once in the Supabase SQL Editor for full power. Draft/Publish and everything else keeps working meanwhile.",
    importAll:"Import all posts.js posts into the database", importDone:"Import done ✓",
    exportJson:"Export all posts as JSON (Backup)", importJson:"Import JSON",
    backupNote:"This export is your post backup. Real database backups happen in the Supabase Dashboard — the free plan does not guarantee automatic backups, so export from time to time and keep the file safe.",
    analyticsNote:"Views are counted each time a page opens (page_views). This is a page-open count, not identified visitors.",
    topPosts:"Most viewed posts", last7:"Views in the last 7 days", viewsWord:"views",
    seoAudit:"SEO check — posts to improve", missingOfficial:"No official link", missingExcerpt:"Short summary (excerpt) is empty",
    longTitle:"Title is very long", noVerified:"No last-verified date", seoOk:"All good ✓",
    sitemap:"View sitemap", robots:"View robots.txt",
    mediaNote:"Site images: the logo and share image (og-image) are below. Photo-upload storage is not set up yet — you can add a photo link (URL) to a post in the editor.",
    usersNote:"Only Super Admin works right now — any email in the admin_users table can run the full panel. To add an admin, insert the email into admin_users in the Supabase SQL Editor and create their Authentication user. Separate Editor/Author roles and 2FA are not configured in this free setup, so no fake buttons are shown for them.",
    currentAdmin:"You (Super Admin)", role:"Role",
    settingsNote:"Change the site name, tagline and add categories here. With the migration run, changes show to every visitor; otherwise they stay in this browser only.",
    siteNameHi:"Site name (Hindi)", siteNameEn:"Site name (English)", tagHi:"Tagline (Hindi)", tagEn:"Tagline (English)",
    addCategory:"Add a new category", catId:"Category ID (English, lowercase)", catIcon:"Icon (emoji)", catHi:"Name (Hindi)", catEn:"Name (English)",
    techNote:"Full technical information about the website — only what is real is shown.",
    activityNote:"Who changed what and when. With the migration run this saves in the database, otherwise in this browser only.",
    noActivity:"No activity yet.", loginAs:"Logged in as", logout:"Log out",
    emptyList:"No posts here.", loading:"Loading…", backSite:"← View website",
    newsNote:"Latest updates first — pinned posts on top.",
    catNote:"Post count per category. Click a category to open its posts.",
    importConfirm:"Posts from the JSON file will be imported into the database; posts with the same ID will be updated. Continue?",
    importAllConfirm:"All posts.js posts will be copied into the database so every post can be edited or deleted. Continue?",
    fileError:"Could not read the file. Choose a valid JSON file.", dbError:"Could not save to the database: ",
    onlyAdmin:"This area is for the admin only. Adding, editing and deleting posts requires admin login.",
    loginFail:"Login failed. Check the email and password and try again.",
    notAdmin:"This email is not on the admin list, so the dashboard did not open."
  }
};
const at = k => (ADMIN_I18N[lang] && ADMIN_I18N[lang][k]) || ADMIN_I18N.en[k] || k;
let adminView = "dashboard";
let adminSearch = "";
let adminStatusFilter = "all";
let editingPost = null;   // edit ho rahi post (null = nayi)
let editorPresetCat = null;
let dbHasNewCols = false; // migration chali hai ya nahi
/* siteSettings upar store ke paas declare hai */

const todayStr = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const postStatus = p => p.status || (p.is_published === false ? "draft" : "published");
function isLivePost(p) {
  const today = todayStr();
  return postStatus(p) === "published" &&
    (!p.schedule_at || p.schedule_at <= today) &&
    (!p.expires_at || p.expires_at >= today);
}
function mergedPosts() {
  const db = (dbPosts || []).map(p => Object.assign({}, p, { _source: "db" }));
  const ids = new Set(db.map(p => p.id));
  const builtin = (window.SITE_POSTS || []).filter(p => !ids.has(p.id))
    .map(p => Object.assign({}, p, { _source: "builtin" }));
  const local = store.get("localPosts", []).filter(p => !ids.has(p.id) && !builtin.some(b => b.id === p.id))
    .map(p => Object.assign({}, p, { _source: "local" }));
  return db.concat(builtin, local).slice()
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}
async function logAudit(action, postId, detail) {
  const entry = { at: new Date().toISOString(), email: adminUser ? adminUser.email : "", action, post_id: postId || "", detail: detail || "" };
  const local = store.get("auditLog", []);
  local.unshift(entry);
  store.set("auditLog", local.slice(0, 200));
  const client = await loadSupabase();
  if (client && dbHasNewCols) {
    try { await client.from("admin_audit").insert({ admin_email: entry.email, action, post_id: postId || null, detail: entry.detail }); } catch (e) {}
  }
}
function postToRow(p) {
  const meta = Object.assign({}, p.meta || {});
  if (meta.image) meta.image = safeUrl(meta.image);
  if (p.jobInfo) meta.jobInfo = p.jobInfo;
  if (p.state) meta.state = p.state;
  if (p.column) meta.column = p.column;
  const row = {
    id: p.id, category: p.category, date: p.date || todayStr(),
    title_hi: (p.title && p.title.hi) || "", title_en: (p.title && p.title.en) || "",
    excerpt_hi: (p.excerpt && p.excerpt.hi) || "", excerpt_en: (p.excerpt && p.excerpt.en) || "",
    body_hi: (p.body && p.body.hi) || "", body_en: (p.body && p.body.en) || "",
    tags: p.tags || [],
    official_name: (p.official && p.official.name) || "",
    official_url: safeUrl(p.official && p.official.url),
    is_published: postStatus(p) === "published"
  };
  if (dbHasNewCols) {
    row.status = postStatus(p);
    row.is_pinned = !!p.is_pinned;
    row.schedule_at = p.schedule_at || null;
    row.expires_at = p.expires_at || null;
    row.meta = meta;
    row.updated_by = adminUser ? adminUser.email : "";
  }
  return row;
}
async function savePostRow(p) {
  const client = await loadSupabase();
  if (!client || !adminUser) return { error: { message: "no client" } };
  let res = await client.from("posts").upsert(postToRow(p));
  if (res.error && dbHasNewCols) {
    // Migration aadhi ho to bina naye column ke dobara koshish
    const keep = dbHasNewCols; dbHasNewCols = false;
    res = await client.from("posts").upsert(postToRow(p));
    dbHasNewCols = keep;
  }
  return res;
}
async function refreshAdminData() {
  await fetchDbPosts();
  const client = await loadSupabase();
  if (client) {
    try {
      const probe = await client.from("posts").select("status").limit(1);
      dbHasNewCols = !probe.error;
    } catch (e) { dbHasNewCols = false; }
  }
}
async function fetchSiteSettings() {
  const client = await loadSupabase();
  if (!client) return;
  try {
    const { data, error } = await client.from("site_settings").select("key,value");
    if (!error && data && data.length) {
      const obj = {};
      data.forEach(r => { obj[r.key] = r.value; });
      siteSettings = Object.assign({}, siteSettings, obj);
      store.set("siteSettings", siteSettings);
      applyChrome(); route();
    }
  } catch (e) {}
}
async function saveSiteSetting(key, value) {
  siteSettings[key] = value;
  store.set("siteSettings", siteSettings);
  const client = await loadSupabase();
  if (client && adminUser && dbHasNewCols) {
    try { await client.from("site_settings").upsert({ key, value }); } catch (e) {}
  }
  await logAudit("settings", "", key);
}

/* ---------- Admin page (full page, sidebar ke saath) ---------- */
function applyAdminLabels() {
  const btn = $("#adminOpen");
  if (btn) btn.textContent = adminUser ? at("ccTitle") : t().adminTitle;
  const title = $("#adminTitle");
  if (title) title.textContent = adminUser ? at("ccTitle") : t().adminTitle;
}
function openAdmin() { location.hash = "#/admin"; }
$("#adminOpen").addEventListener("click", openAdmin);
const adminCloseBtn = $("#adminClose");
if (adminCloseBtn) adminCloseBtn.addEventListener("click", () => setPanel($("#adminBox"), false));

function statusBadge(p) {
  const st = postStatus(p);
  const today = todayStr();
  let extra = "";
  if (st === "published" && p.schedule_at && p.schedule_at > today) extra = " · ⏰ " + at("scheduled") + " " + fmtDate(p.schedule_at);
  if (st === "published" && p.expires_at && p.expires_at < today) extra = " · ⌛ " + at("expired");
  const label = { published: "✅ " + at("statusPublished"), draft: "📝 " + at("statusDraft"), archived: "🗄️ " + at("statusArchived"), trash: "🗑️ " + at("statusTrash") }[st] || st;
  return `<span class="cc-badge st-${esc(st)}">${esc(label)}${esc(extra)}</span>`;
}
function adminPostRow(p) {
  const c = catById(p.category);
  const st = postStatus(p);
  const src = p._source === "db" ? at("sourceDb") : p._source === "local" ? at("sourceLocal") : at("sourceBuiltin");
  return `<div class="cc-row">
    <div class="cc-row-main">
      <b>${p.is_pinned ? "📌 " : ""}${esc(p.title[lang] || p.title.en || p.id)}</b>
      <small class="muted">${c ? esc(c.icon + " " + c[lang]) : esc(p.category)} · 📅 ${esc(fmtDate(p.date))} · ${esc(src)} · <code>${esc(p.id)}</code></small>
      <span>${statusBadge(p)}</span>
    </div>
    <div class="cc-row-actions">
      <a class="btn" href="/post/${esc(p.id)}">👁️ ${esc(at("view"))}</a>
      <button type="button" class="btn" data-cc-edit="${esc(p.id)}">✏️ ${esc(at("edit"))}</button>
      ${st !== "published" ? `<button type="button" class="btn" data-cc-status="published" data-cc-id="${esc(p.id)}">✅ ${esc(at("publish"))}</button>` : ""}
      ${st === "published" ? `<button type="button" class="btn" data-cc-status="draft" data-cc-id="${esc(p.id)}">📝 ${esc(at("draft"))}</button>` : ""}
      ${st !== "archived" && st !== "trash" ? `<button type="button" class="btn" data-cc-status="archived" data-cc-id="${esc(p.id)}">🗄️ ${esc(at("archive"))}</button>` : ""}
      ${st === "trash" || st === "archived" ? `<button type="button" class="btn" data-cc-status="draft" data-cc-id="${esc(p.id)}">♻️ ${esc(at("recover"))}</button>` : ""}
      <button type="button" class="btn" data-cc-pin="${esc(p.id)}">${p.is_pinned ? "📌 " + esc(at("unpin")) : "📌 " + esc(at("pin"))}</button>
      ${st !== "trash" ? `<button type="button" class="btn danger" data-cc-trash="${esc(p.id)}">🗑️ ${esc(at("trashBtn"))}</button>` : ""}
      ${st === "trash" && p._source === "db" ? `<button type="button" class="btn danger" data-cc-permanent="${esc(p.id)}">❌ ${esc(at("del"))}</button>` : ""}
    </div>
  </div>`;
}
function bindAdminRows(root) {
  const find = id => mergedPosts().find(p => p.id === id);
  root.querySelectorAll("[data-cc-edit]").forEach(b => b.addEventListener("click", () => {
    editingPost = find(b.getAttribute("data-cc-edit"));
    editorPresetCat = null;
    adminView = "editor";
    renderAdminPage();
  }));
  root.querySelectorAll("[data-cc-status]").forEach(b => b.addEventListener("click", async () => {
    const p = find(b.getAttribute("data-cc-id"));
    if (!p) return;
    const next = Object.assign({}, p, { status: b.getAttribute("data-cc-status") });
    next.is_published = next.status === "published";
    const res = await savePostRow(next);
    if (res.error) { alert(at("dbError") + res.error.message); return; }
    await logAudit("status:" + next.status, p.id, p.title.en || p.id);
    await refreshAdminData(); renderAdminPage(); route();
  }));
  root.querySelectorAll("[data-cc-pin]").forEach(b => b.addEventListener("click", async () => {
    const p = find(b.getAttribute("data-cc-pin"));
    if (!p) return;
    const next = Object.assign({}, p, { is_pinned: !p.is_pinned });
    const res = await savePostRow(next);
    if (res.error) { alert(at("dbError") + res.error.message); return; }
    await logAudit(next.is_pinned ? "pin" : "unpin", p.id, p.title.en || p.id);
    await refreshAdminData(); renderAdminPage();
  }));
  root.querySelectorAll("[data-cc-trash]").forEach(b => b.addEventListener("click", async () => {
    if (!confirm(at("confirmTrash"))) return;
    const p = find(b.getAttribute("data-cc-trash"));
    if (!p) return;
    const next = Object.assign({}, p, { status: "trash", is_published: false });
    const res = await savePostRow(next);
    if (res.error) { alert(at("dbError") + res.error.message); return; }
    await logAudit("trash", p.id, p.title.en || p.id);
    alert(at("movedTrash"));
    await refreshAdminData(); renderAdminPage();
  }));
  root.querySelectorAll("[data-cc-permanent]").forEach(b => b.addEventListener("click", async () => {
    if (!confirm(at("confirmPermanent"))) return;
    const client = await loadSupabase();
    if (!client) return;
    const id = b.getAttribute("data-cc-permanent");
    const { error } = await client.from("posts").delete().eq("id", id);
    if (error) { alert(at("dbError") + error.message); return; }
    await logAudit("permanent-delete", id, "");
    alert(at("deleted"));
    await refreshAdminData(); renderAdminPage();
  }));
}
function postListHtml(list) {
  let rows = list;
  if (adminStatusFilter !== "all") rows = rows.filter(p => postStatus(p) === adminStatusFilter);
  if (adminSearch) {
    const q = norm(adminSearch);
    rows = rows.filter(p => norm(p.id + " " + p.title.hi + " " + p.title.en).includes(q));
  }
  const chips = ["all", "published", "draft", "archived", "trash"].map(s =>
    `<button type="button" class="chip ${adminStatusFilter === s ? "active" : ""}" data-cc-filter="${s}">${s === "all" ? esc(t().all) : esc(at("status" + s[0].toUpperCase() + s.slice(1)))}</button>`).join("");
  return `<div class="cc-list-tools">
      <input type="search" id="ccSearch" placeholder="${esc(at("searchPh"))}" value="${esc(adminSearch)}">
      <div class="chips">${chips}</div>
    </div>
    ${rows.length ? rows.map(adminPostRow).join("") : `<div class="empty-box">${esc(at("emptyList"))}</div>`}`;
}
function bindListTools(root) {
  const search = $("#ccSearch", root);
  if (search) search.addEventListener("input", () => {
    adminSearch = search.value;
    const pos = search.selectionStart;
    renderAdminPage();
    const again = $("#ccSearch");
    if (again) { again.focus(); again.setSelectionRange(pos, pos); }
  });
  root.querySelectorAll("[data-cc-filter]").forEach(b => b.addEventListener("click", () => {
    adminStatusFilter = b.getAttribute("data-cc-filter");
    renderAdminPage();
  }));
  bindAdminRows(root);
}
async function viewCounts() {
  let today = "—", total = "—", rows = [];
  const client = await loadSupabase();
  if (!client) return { today, total, rows };
  try {
    const t0 = await client.from("page_views").select("*", { count: "exact", head: true });
    if (!t0.error && t0.count != null) total = t0.count;
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const t1 = await client.from("page_views").select("*", { count: "exact", head: true }).gte("viewed_at", start.toISOString());
    if (!t1.error && t1.count != null) today = t1.count;
    const recent = await client.from("page_views").select("path,post_id,viewed_at").order("viewed_at", { ascending: false }).limit(1000);
    if (!recent.error && recent.data) rows = recent.data;
  } catch (e) {}
  return { today, total, rows };
}

const CC_MODULES = [
  ["dashboard", "🏠"], ["all", "🗂️"], ["naukri", "💼"], ["schemes", "🏛️"], ["documents", "🪪"],
  ["finance", "💰"], ["shiksha", "🎓"], ["news", "🔔"], ["categories", "🧩"], ["seo", "🔍"],
  ["media", "🖼️"], ["users", "👥"], ["analytics", "📊"], ["activity", "🧾"], ["backup", "💾"],
  ["settings", "⚙️"], ["technical", "🛠️"], ["trash", "🗑️"]
];
const ccModuleLabel = id => ({
  dashboard: at("dashboard"), all: at("allPosts"), naukri: at("jobs"), schemes: at("schemes"),
  documents: at("documents"), finance: at("loan"), shiksha: at("education"), news: at("news"),
  categories: at("categories"), seo: at("seo"), media: at("media"), users: at("users"),
  analytics: at("analytics"), activity: at("activity"), backup: at("backup"),
  settings: at("settings"), technical: at("technical"), trash: at("trash")
}[id] || id);
function ccModulePosts(id, posts) {
  if (id === "all") return posts.filter(p => postStatus(p) !== "trash");
  if (id === "trash") return posts.filter(p => postStatus(p) === "trash");
  if (id === "schemes") return posts.filter(p => ["yojana", "mahila", "kisan"].includes(p.category) && postStatus(p) !== "trash");
  if (id === "news") return posts.filter(p => postStatus(p) !== "trash")
    .slice().sort((a, b) => (b.is_pinned ? 1 : 0) - (a.is_pinned ? 1 : 0) || String(b.date).localeCompare(String(a.date)));
  return posts.filter(p => p.category === id && postStatus(p) !== "trash");
}
async function renderAdminPage() {
  ensureExtraPosts();
  document.title = at("ccTitle") + " — Sarkari Jankari";
  const app = $("#app");
  if (!supaConfigured) {
    app.innerHTML = `<a class="back-link" href="/">${esc(at("backSite"))}</a><p class="notice">⚠️ ${esc(t().adminSetup)}</p>`;
    return;
  }
  if (!adminUser) {
    app.innerHTML = `<a class="back-link" href="/">${esc(at("backSite"))}</a>
      <section class="cc-login">
        <h1>🔐 ${esc(t().adminTitle)}</h1>
        <p class="muted">${esc(at("onlyAdmin"))}</p>
        <form id="adminLoginForm">
          <label>${esc(t().adminEmail)}<input name="email" type="email" required autocomplete="username"></label>
          <label>${esc(t().adminPassword)}<input name="password" type="password" required autocomplete="current-password"></label>
          <p class="admin-error" id="adminLoginError" hidden></p>
          <div class="admin-actions"><button type="submit" class="btn primary">🔐 ${esc(t().adminLogin)}</button></div>
        </form>
      </section>`;
    $("#adminLoginForm").addEventListener("submit", async e => {
      e.preventDefault();
      const lockUntil = +(sessionStorage.getItem("sj_login_lock") || 0);
      if (Date.now() < lockUntil) { const eb = $("#adminLoginError"); eb.textContent = "Bahut baar galat koshish hui. 5 minute baad dobara try karein."; eb.hidden = false; return; }
      const f = new FormData(e.target);
      const errBox = $("#adminLoginError");
      errBox.hidden = true;
      const client = await loadSupabase();
      if (!client) { errBox.textContent = at("loginFail"); errBox.hidden = false; return; }
      const { data, error } = await client.auth.signInWithPassword({
        email: String(f.get("email")).trim(), password: String(f.get("password"))
      });
      if (error || !data.user) {
        const n = +(sessionStorage.getItem("sj_login_fails") || 0) + 1;
        sessionStorage.setItem("sj_login_fails", n);
        if (n >= 5) { sessionStorage.setItem("sj_login_lock", Date.now() + 5 * 60 * 1000); sessionStorage.removeItem("sj_login_fails"); }
        errBox.textContent = at("loginFail"); errBox.hidden = false; return;
      }
      sessionStorage.removeItem("sj_login_fails"); sessionStorage.removeItem("sj_login_lock");
      if (!await verifyAdmin(client, data.user)) {
        await client.auth.signOut();
        errBox.textContent = at("notAdmin"); errBox.hidden = false; return;
      }
      adminUser = data.user;
      await logAudit("login", "", "");
      await refreshAdminData();
      applyAdminLabels(); renderAdminPage();
    });
    return;
  }
  app.innerHTML = `<p class="muted">${esc(at("loading"))}</p>`;
  await refreshAdminData();
  const posts = mergedPosts();
  const counts = {};
  CC_MODULES.forEach(([id]) => { counts[id] = ["all", "naukri", "schemes", "documents", "finance", "shiksha", "news", "trash"].includes(id) ? ccModulePosts(id, posts).length : null; });
  app.innerHTML = `
    <div class="cc-head">
      <div><h1>🦾 ${esc(at("ccTitle"))}</h1>
      <small class="muted">${esc(at("loginAs"))}: ${esc(adminUser.email)} · ${esc(at("role"))}: Super Admin</small></div>
      <div class="cc-head-actions">
        <a class="btn" href="#/">${esc(at("backSite"))}</a>
        <button type="button" class="btn" id="ccLogout">${esc(at("logout"))}</button>
      </div>
    </div>
    ${dbHasNewCols ? "" : `<p class="notice">⚠️ ${esc(at("migrationWarn"))}</p>`}
    <div class="cc-layout">
      <nav class="cc-side" aria-label="Admin modules">
        ${CC_MODULES.map(([id, icon]) => `<button type="button" class="cc-side-btn ${adminView === id ? "active" : ""}" data-cc-view="${id}">${icon} ${esc(ccModuleLabel(id))}${counts[id] != null ? ` <span class="cc-count">${counts[id]}</span>` : ""}</button>`).join("")}
      </nav>
      <section class="cc-main" id="ccMain"></section>
    </div>`;
  $("#ccLogout").addEventListener("click", async () => {
    await logAudit("logout", "", "");
    const c = await loadSupabase();
    if (c) { try { await c.auth.signOut(); } catch (e) {} }
    adminUser = null; editingPost = null; adminView = "dashboard";
    await fetchDbPosts();
    applyAdminLabels(); renderAdminPage();
  });
  app.querySelectorAll("[data-cc-view]").forEach(b => b.addEventListener("click", () => {
    adminView = b.getAttribute("data-cc-view");
    adminSearch = ""; adminStatusFilter = "all";
    renderAdminPage();
  }));
  const main = $("#ccMain");
  if (adminView === "editor") { renderEditor(main); return; }
  if (adminView === "dashboard") return renderCcDashboard(main, posts);
  if (["all", "naukri", "schemes", "documents", "finance", "shiksha", "news", "trash"].includes(adminView)) {
    main.innerHTML = `<h2>${esc(ccModuleLabel(adminView))} (${ccModulePosts(adminView, posts).length})</h2>
      ${adminView === "news" ? `<p class="muted">${esc(at("newsNote"))}</p>` : ""}
      <div class="admin-actions"><button type="button" class="btn primary" id="ccNewPost">➕ ${esc(at("addPost"))}</button></div>
      ${postListHtml(ccModulePosts(adminView, posts))}`;
    $("#ccNewPost").addEventListener("click", () => {
      editingPost = null;
      editorPresetCat = { naukri: "naukri", schemes: "yojana", documents: "documents", finance: "finance", shiksha: "shiksha" }[adminView] || null;
      adminView = "editor"; renderAdminPage();
    });
    bindListTools(main);
    return;
  }
  if (adminView === "categories") return renderCcCategories(main, posts);
  if (adminView === "seo") return renderCcSeo(main, posts);
  if (adminView === "media") return renderCcMedia(main, posts);
  if (adminView === "users") {
    main.innerHTML = `<h2>👥 ${esc(at("users"))}</h2><p class="notice">${esc(at("usersNote"))}</p>
      <div class="cc-row"><div class="cc-row-main"><b>${esc(adminUser.email)}</b><small class="muted">${esc(at("currentAdmin"))} · ${esc(at("role"))}: Super Admin</small></div></div>`;
    return;
  }
  if (adminView === "analytics") return renderCcAnalytics(main, posts);
  if (adminView === "activity") return renderCcActivity(main);
  if (adminView === "backup") return renderCcBackup(main, posts);
  if (adminView === "settings") return renderCcSettings(main);
  if (adminView === "technical") return renderCcTechnical(main, posts);
}
async function renderCcDashboard(main, posts) {
  const views = await viewCounts();
  const today = todayStr();
  const live = posts.filter(isLivePost);
  const activeJobs = live.filter(p => p.category === "naukri" && ((p.tags || []).includes("form-open") || (p.tags || []).includes("last-date")));
  const schemes = posts.filter(p => ["yojana", "mahila", "kisan"].includes(p.category) && postStatus(p) !== "trash");
  const pending = posts.filter(p => ["draft", "archived"].includes(postStatus(p)) || (postStatus(p) === "published" && p.schedule_at && p.schedule_at > today));
  const publishedToday = posts.filter(p => p.date === today && postStatus(p) === "published");
  const pinned = posts.filter(p => p.is_pinned && postStatus(p) !== "trash");
  const stat = (v, label) => `<div><b>${esc(v)}</b><small>${esc(label)}</small></div>`;
  main.innerHTML = `
    <div class="admin-stats cc-stats">
      ${stat(posts.filter(p => postStatus(p) !== "trash").length, at("totalPosts"))}
      ${stat(live.length, at("livePosts"))}
      ${stat(activeJobs.length, at("activeJobs"))}
      ${stat(schemes.length, at("totalSchemes"))}
      ${stat(views.today, at("visitorsToday"))}
      ${stat(views.total, at("visitorsTotal"))}
      ${stat(pending.length, at("pending"))}
      ${stat(publishedToday.length, at("publishedToday"))}
    </div>
    <h3>${esc(at("quickActions"))}</h3>
    <div class="admin-actions">
      <button type="button" class="btn primary" data-cc-new="">➕ ${esc(at("addPost"))}</button>
      <button type="button" class="btn primary" data-cc-new="naukri">💼 ${esc(at("addJob"))}</button>
      <button type="button" class="btn primary" data-cc-new="yojana">🏛️ ${esc(at("addScheme"))}</button>
      <button type="button" class="btn primary" data-cc-new="documents">🪪 ${esc(at("addDocument"))}</button>
    </div>
    <h3>${esc(at("catCounts"))}</h3>
    <div class="admin-cat-counts">
      ${cats().map(c => `<span>${esc(c.icon + " " + c[lang])}: <b>${posts.filter(p => p.category === c.id && postStatus(p) !== "trash").length}</b></span>`).join("")}
    </div>
    ${pinned.length ? `<h3>${esc(at("pinnedPosts"))}</h3>${pinned.map(adminPostRow).join("")}` : ""}
    <h3>${esc(at("recentPosts"))}</h3>
    ${posts.filter(p => postStatus(p) !== "trash").slice(0, 8).map(adminPostRow).join("")}`;
  main.querySelectorAll("[data-cc-new]").forEach(b => b.addEventListener("click", () => {
    editingPost = null;
    editorPresetCat = b.getAttribute("data-cc-new") || null;
    adminView = "editor"; renderAdminPage();
  }));
  bindAdminRows(main);
}
function renderCcCategories(main, posts) {
  main.innerHTML = `<h2>🧩 ${esc(at("categories"))}</h2><p class="muted">${esc(at("catNote"))}</p>
    <div class="cat-grid">
      ${cats().map(c => `<button type="button" class="cat-card cc-cat-btn" data-cat="${esc(c.id)}" data-cc-cat="${esc(c.id)}">
        <span class="icon">${esc(c.icon)}</span><b>${esc(c[lang])}</b>
        <small>${esc(lang === "hi" ? c.hiDesc : c.enDesc)}</small>
        <span class="count">${posts.filter(p => p.category === c.id && postStatus(p) !== "trash").length} ${esc(t().postsWord)}</span>
      </button>`).join("")}
    </div>
    <p class="muted">${esc(at("settingsNote"))}</p>`;
  main.querySelectorAll("[data-cc-cat]").forEach(b => b.addEventListener("click", () => {
    const id = b.getAttribute("data-cc-cat");
    adminView = ["naukri", "documents", "finance", "shiksha"].includes(id) ? id : "all";
    adminSearch = "";
    renderAdminPage().then(() => {
      if (adminView === "all") {
        const m = $("#ccMain");
        m.innerHTML = `<h2>${esc(catById(id) ? catById(id)[lang] : id)}</h2>` + postListHtml(posts.filter(p => p.category === id && postStatus(p) !== "trash"));
        bindListTools(m);
      }
    });
  }));
}

function renderCcSeo(main, posts) {
  const live = posts.filter(p => postStatus(p) !== "trash");
  const issues = [];
  live.forEach(p => {
    const list = [];
    if (!p.official || !p.official.url) list.push(at("missingOfficial"));
    if (!p.excerpt.hi || !p.excerpt.en) list.push(at("missingExcerpt"));
    if ((p.title.hi || "").length > 90 || (p.title.en || "").length > 90) list.push(at("longTitle"));
    if (!(p.meta && (p.meta.lastVerified || (p.meta.seo && p.meta.seo.verified)))) list.push(at("noVerified"));
    if (list.length) issues.push({ p, list });
  });
  main.innerHTML = `<h2>🔍 ${esc(at("seo"))}</h2>
    <div class="admin-actions">
      <a class="btn" href="sitemap.xml" target="_blank" rel="noopener noreferrer">${esc(at("sitemap"))}</a>
      <a class="btn" href="robots.txt" target="_blank" rel="noopener noreferrer">${esc(at("robots"))}</a>
    </div>
    <h3>${esc(at("seoAudit"))} (${issues.length})</h3>
    ${issues.length ? issues.slice(0, 40).map(({ p, list }) => `<div class="cc-row">
      <div class="cc-row-main"><b>${esc(p.title[lang] || p.id)}</b><small class="muted">${list.map(esc).join(" · ")}</small></div>
      <div class="cc-row-actions"><button type="button" class="btn" data-cc-edit="${esc(p.id)}">✏️ ${esc(at("edit"))}</button></div>
    </div>`).join("") : `<div class="empty-box">${esc(at("seoOk"))}</div>`}`;
  bindAdminRows(main);
}
function renderCcMedia(main, posts) {
  const withImage = posts.filter(p => p.meta && p.meta.image);
  main.innerHTML = `<h2>🖼️ ${esc(at("media"))}</h2><p class="notice">${esc(at("mediaNote"))}</p>
    <div class="cc-media-grid">
      <figure><img src="/logo.svg" alt="logo"><figcaption>logo.svg</figcaption></figure>
      <figure><img src="og-image.png" alt="og image"><figcaption>og-image.png (1200×630)</figcaption></figure>
    </div>
    ${withImage.length ? withImage.map(p => `<div class="cc-row"><div class="cc-row-main"><b>${esc(p.title[lang] || p.id)}</b><small class="muted">${esc(p.meta.image)}</small></div></div>`).join("") : ""}`;
}
async function renderCcAnalytics(main, posts) {
  main.innerHTML = `<p class="muted">${esc(at("loading"))}</p>`;
  const views = await viewCounts();
  const byPost = {};
  views.rows.forEach(r => { if (r.post_id) byPost[r.post_id] = (byPost[r.post_id] || 0) + 1; });
  const top = Object.entries(byPost).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const key = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    days.push({ key, label: d.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { weekday: "short" }),
      count: views.rows.filter(r => String(r.viewed_at).slice(0, 10) === key).length });
  }
  const max = Math.max(1, ...days.map(d => d.count));
  main.innerHTML = `<h2>📊 ${esc(at("analytics"))}</h2><p class="muted">${esc(at("analyticsNote"))}</p>
    <div class="admin-stats cc-stats">
      <div><b>${esc(views.today)}</b><small>${esc(at("visitorsToday"))}</small></div>
      <div><b>${esc(views.total)}</b><small>${esc(at("visitorsTotal"))}</small></div>
      <div><b>${posts.filter(isLivePost).length}</b><small>${esc(at("livePosts"))}</small></div>
    </div>
    <h3>${esc(at("last7"))}</h3>
    <div class="cc-bars">${days.map(d => `<div class="cc-bar"><span style="height:${Math.round(d.count / max * 100)}%"></span><small>${esc(d.label)}<br>${d.count}</small></div>`).join("")}</div>
    <h3>${esc(at("topPosts"))}</h3>
    ${top.length ? top.map(([id, n]) => {
      const p = posts.find(x => x.id === id);
      return `<div class="cc-row"><div class="cc-row-main"><b>${esc(p ? (p.title[lang] || id) : id)}</b><small class="muted">${n} ${esc(at("viewsWord"))}</small></div>
      <div class="cc-row-actions"><a class="btn" href="/post/${esc(id)}">👁️ ${esc(at("view"))}</a></div></div>`;
    }).join("") : `<div class="empty-box">${esc(at("emptyList"))}</div>`}`;
}
async function renderCcActivity(main) {
  main.innerHTML = `<p class="muted">${esc(at("loading"))}</p>`;
  let rows = null;
  const client = await loadSupabase();
  if (client && dbHasNewCols) {
    try {
      const { data, error } = await client.from("admin_audit").select("*").order("created_at", { ascending: false }).limit(100);
      if (!error && data) rows = data.map(r => ({ at: r.created_at, email: r.admin_email, action: r.action, post_id: r.post_id || "", detail: r.detail || "" }));
    } catch (e) {}
  }
  if (!rows) rows = store.get("auditLog", []);
  main.innerHTML = `<h2>🧾 ${esc(at("activity"))}</h2><p class="muted">${esc(at("activityNote"))}</p>
    ${rows.length ? rows.map(r => `<div class="cc-row"><div class="cc-row-main">
      <b>${esc(r.action)}${r.post_id ? " · " + esc(r.post_id) : ""}</b>
      <small class="muted">${esc(new Date(r.at).toLocaleString(lang === "hi" ? "hi-IN" : "en-IN"))} · ${esc(r.email)}${r.detail ? " · " + esc(r.detail) : ""}</small>
    </div></div>`).join("") : `<div class="empty-box">${esc(at("noActivity"))}</div>`}`;
}
function renderCcBackup(main, posts) {
  main.innerHTML = `<h2>💾 ${esc(at("backup"))}</h2><p class="notice">${esc(at("backupNote"))}</p>
    <div class="admin-actions">
      <button type="button" class="btn primary" id="ccExport">⬇️ ${esc(at("exportJson"))}</button>
      <label class="btn cc-file-btn">⬆️ ${esc(at("importJson"))}<input type="file" id="ccImportFile" accept="application/json,.json" hidden></label>
      <button type="button" class="btn" id="ccImportAll">📥 ${esc(at("importAll"))}</button>
    </div>`;
  $("#ccExport").addEventListener("click", async () => {
    const data = { exportedAt: new Date().toISOString(), site: "Sarkari Jankari", posts: posts.map(p => {
      const copy = Object.assign({}, p); delete copy._source; return copy;
    }) };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "sarkari-jankari-backup-" + todayStr() + ".json";
    a.click();
    URL.revokeObjectURL(a.href);
    await logAudit("export", "", posts.length + " posts");
  });
  $("#ccImportFile").addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { alert("Backup file 10 MB se badi hai, import roka gaya."); e.target.value = ""; return; }
    if (!confirm(at("importConfirm"))) return;
    try {
      const parsed = JSON.parse(await file.text());
      const list = Array.isArray(parsed) ? parsed : parsed.posts;
      if (!Array.isArray(list)) throw new Error("bad");
      let ok = 0;
      for (const p of list) {
        if (!p.id || !p.title) continue;
        const res = await savePostRow(p);
        if (!res.error) ok++;
      }
      await logAudit("import-json", "", ok + " posts");
      alert(at("importDone") + " (" + ok + ")");
      await refreshAdminData(); renderAdminPage();
    } catch (err) { alert(at("fileError")); }
  });
  $("#ccImportAll").addEventListener("click", async () => {
    if (!confirm(at("importAllConfirm"))) return;
    let ok = 0;
    for (const p of (window.SITE_POSTS || [])) {
      const existing = posts.find(x => x.id === p.id && x._source === "db");
      if (existing) continue;
      const res = await savePostRow(p);
      if (!res.error) ok++;
    }
    await logAudit("import-posts-js", "", ok + " posts");
    alert(at("importDone") + " (" + ok + ")");
    await refreshAdminData(); renderAdminPage();
  });
}
function renderCcSettings(main) {
  const brand = siteSettings.brand || {};
  main.innerHTML = `<h2>⚙️ ${esc(at("settings"))}</h2><p class="muted">${esc(at("settingsNote"))}</p>
    <form id="ccBrandForm" class="cc-form-grid">
      <label>${esc(at("siteNameHi"))}<input name="nameHi" value="${esc(brand.nameHi || "")}" placeholder="सरकारी जानकारी"></label>
      <label>${esc(at("siteNameEn"))}<input name="nameEn" value="${esc(brand.nameEn || "")}" placeholder="Sarkari Jankari"></label>
      <label>${esc(at("tagHi"))}<input name="tagHi" value="${esc(brand.tagHi || "")}"></label>
      <label>${esc(at("tagEn"))}<input name="tagEn" value="${esc(brand.tagEn || "")}"></label>
      <div class="admin-actions"><button type="submit" class="btn primary">💾 ${esc(at("save"))}</button></div>
    </form>
    <h3>${esc(at("addCategory"))}</h3>
    <form id="ccCatForm" class="cc-form-grid">
      <label>${esc(at("catId"))}<input name="id" required placeholder="result"></label>
      <label>${esc(at("catIcon"))}<input name="icon" value="📌"></label>
      <label>${esc(at("catHi"))}<input name="hi" required></label>
      <label>${esc(at("catEn"))}<input name="en" required></label>
      <div class="admin-actions"><button type="submit" class="btn primary">➕ ${esc(at("addCategory"))}</button></div>
    </form>`;
  $("#ccBrandForm").addEventListener("submit", async e => {
    e.preventDefault();
    const f = new FormData(e.target);
    await saveSiteSetting("brand", { nameHi: f.get("nameHi"), nameEn: f.get("nameEn"), tagHi: f.get("tagHi"), tagEn: f.get("tagEn") });
    applyChrome();
    alert(at("saved"));
  });
  $("#ccCatForm").addEventListener("submit", async e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const id = norm(f.get("id")).replace(/\s+/g, "-");
    if (!id || cats().some(c => c.id === id)) { alert(at("fileError")); return; }
    const custom = (siteSettings.categories || []).concat([{ id, icon: f.get("icon") || "📌", hi: f.get("hi"), en: f.get("en"), hiDesc: "", enDesc: "" }]);
    await saveSiteSetting("categories", custom);
    alert(at("saved"));
    renderAdminPage();
  });
}
async function renderCcTechnical(main, posts) {
  const views = await viewCounts();
  const supaHost = (() => { try { return new URL(CFG.SUPABASE_URL).host; } catch (e) { return "—"; } })();
  const lastUpdate = posts.map(p => p.date).sort().pop() || "—";
  const rows = [
    [lang === "hi" ? "Website नाम" : "Website name", (siteSettings.brand && (lang === "hi" ? siteSettings.brand.nameHi : siteSettings.brand.nameEn)) || t().brand],
    ["Live link", "https://sarkari-jaankari-website.vercel.app"],
    ["GitHub", "GSMAKY/sarkari-jaankari-website"],
    ["Hosting", "Vercel (free Hobby)"],
    ["Database", "Supabase — " + supaHost],
    [lang === "hi" ? "Database migration" : "Database migration", dbHasNewCols ? "✅ " + (lang === "hi" ? "चल चुकी है" : "Done") : "⚠️ " + (lang === "hi" ? "बाकी है — admin-control-center-migration.sql चलाएँ" : "Pending — run admin-control-center-migration.sql")],
    [at("totalPosts"), String(posts.filter(p => postStatus(p) !== "trash").length)],
    [lang === "hi" ? "Database में पोस्ट" : "Posts in database", String((dbPosts || []).length)],
    [lang === "hi" ? "posts.js में पोस्ट" : "Posts in posts.js", String((window.SITE_POSTS || []).length)],
    [at("categories"), String(cats().length) + " — " + cats().map(c => c[lang]).join(", ")],
    [lang === "hi" ? "आख़िरी update (post date)" : "Last update (post date)", lastUpdate],
    [at("visitorsTotal"), String(views.total)],
    ["Version", SITE_VERSION],
    [lang === "hi" ? "मुख्य files" : "Main files", "index.html, app.js, posts.js, styles.css, config.js, supabase-schema.sql, admin-control-center-migration.sql, sitemap.xml, robots.txt"],
    [lang === "hi" ? "Login admin" : "Logged-in admin", adminUser.email]
  ];
  main.innerHTML = `<h2>🛠️ ${esc(at("technical"))}</h2><p class="muted">${esc(at("techNote"))}</p>
    <table class="info-table cc-tech-table"><tbody>
      ${rows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join("")}
    </tbody></table>`;
}

function renderEditor(main) {
  const p = editingPost;
  const f = t().adminFields;
  const meta = (p && p.meta) || {};
  const job = (p && (p.jobInfo || meta.jobInfo)) || {};
  const scheme = meta.scheme || {};
  const seo = meta.seo || {};
  const v = (a, b) => esc(p ? (p[a] && p[a][b]) || "" : "");
  const mv = x => esc(x || "");
  const cat = p ? p.category : (editorPresetCat || "yojana");
  main.innerHTML = `
    <h2>${esc(p ? at("editPost") : at("newPost"))}</h2>
    ${p && p._source === "builtin" ? `<p class="notice">ℹ️ ${esc(at("builtinNote"))}</p>` : ""}
    <form id="ccPostForm">
      <h3>${esc(at("basicInfo"))}</h3>
      <div class="cc-form-grid">
        <label>${esc(t().adminSlug)}<input name="slug" value="${esc(p ? p.id : "")}" ${p ? "readonly" : ""} placeholder="pm-kisan-nayi-jaankari"></label>
        <label>${esc(f.category)}<select name="category">
          ${cats().map(c => `<option value="${esc(c.id)}" ${cat === c.id ? "selected" : ""}>${esc(c.icon + " " + c[lang])}</option>`).join("")}
        </select></label>
        <label>${esc(f.titleHi)}<input name="titleHi" required value="${v("title", "hi")}"></label>
        <label>${esc(f.titleEn)}<input name="titleEn" required value="${v("title", "en")}"></label>
        <label>${esc(t().adminDate)}<input name="date" type="date" value="${esc(p ? p.date : todayStr())}"></label>
        <label>${esc(at("state"))}<select name="state">
          ${STATES.map(st => `<option value="${esc(st[0])}" ${(p && (p.state || meta.state) === st[0]) || (!p && st[0] === "all") ? "selected" : ""}>${esc(st[lang === "hi" ? 1 : 2])}</option>`).join("")}
        </select></label>
        <label class="cc-wide">${esc(f.excerptHi)}<textarea name="excerptHi" rows="2" required>${v("excerpt", "hi")}</textarea></label>
        <label class="cc-wide">${esc(f.excerptEn)}<textarea name="excerptEn" rows="2" required>${v("excerpt", "en")}</textarea></label>
        <label class="cc-wide">${esc(f.bodyHi)}<textarea name="bodyHi" rows="7" required>${v("body", "hi")}</textarea></label>
        <label class="cc-wide">${esc(f.bodyEn)}<textarea name="bodyEn" rows="7" required>${v("body", "en")}</textarea></label>
        <label>${esc(f.tags)}<input name="tags" value="${esc(p ? (p.tags || []).join(", ") : "")}" placeholder="pm kisan, ekyc"></label>
        <label>${esc(at("imageUrl"))}<input name="image" value="${mv(meta.image)}" placeholder="https://"></label>
        <label>${esc(f.officialName)}<input name="officialName" value="${esc(p && p.official ? p.official.name : "")}" placeholder="pmkisan.gov.in"></label>
        <label>${esc(f.officialUrl)}<input name="officialUrl" value="${esc(p && p.official ? p.official.url : "")}" placeholder="https://"></label>
      </div>
      <p class="muted">⚠️ ${esc(at("officialWarn"))}</p>
      <h3>💼 ${esc(at("jobInfo"))}</h3>
      <div class="cc-form-grid">
        <label>${esc(at("department"))}<input name="jobDepartment" value="${mv(job.department)}"></label>
        <label>${esc(at("totalVacancy"))}<input name="jobPosts" value="${mv(job.posts)}"></label>
        <label>${esc(at("salary"))}<input name="jobSalary" value="${mv(job.salary)}"></label>
        <label>${esc(at("qualification"))}<input name="jobQualification" value="${mv(job.qualification)}"></label>
        <label>${esc(at("applyStart"))}<input name="jobDate0" value="${mv(job.dates && job.dates[0])}"></label>
        <label>${esc(at("lastDate"))}<input name="jobLastDate" value="${mv(job.lastDate)}"></label>
        <label>${esc(at("examStage"))}<input name="jobDate2" value="${mv(job.dates && job.dates[2])}"></label>
        <label>${esc(at("feeGeneral"))}<input name="jobFee0" value="${mv(job.fees && job.fees[0])}"></label>
        <label>${esc(at("feeReserved"))}<input name="jobFee1" value="${mv(job.fees && job.fees[1])}"></label>
        <label>${esc(at("jobType"))}<input name="jobType" value="${mv(job.jobType)}"></label>
        <label>${esc(at("jobPlace"))}<input name="jobPlace" value="${mv(job.place)}"></label>
      </div>
      <h3>🏛️ ${esc(at("schemeInfo"))}</h3>
      <div class="cc-form-grid">
        <label class="cc-wide">${esc(at("benefit"))}<textarea name="schemeBenefit" rows="2">${mv(scheme.benefit)}</textarea></label>
        <label class="cc-wide">${esc(at("eligibility"))}<textarea name="schemeEligibility" rows="2">${mv(scheme.eligibility)}</textarea></label>
        <label class="cc-wide">${esc(at("documentsNeeded"))}<textarea name="schemeDocuments" rows="2">${mv(scheme.documents)}</textarea></label>
        <label class="cc-wide">${esc(at("applyProcess"))}<textarea name="schemeApply" rows="2">${mv(scheme.apply)}</textarea></label>
      </div>
      <h3>🔍 ${esc(at("seoInfo"))}</h3>
      <div class="cc-form-grid">
        <label>${esc(at("seoTitle"))}<input name="seoTitle" value="${mv(seo.title)}"></label>
        <label>${esc(at("seoKeywords"))}<input name="seoKeywords" value="${mv(seo.keywords)}"></label>
        <label class="cc-wide">${esc(at("seoDesc"))}<textarea name="seoDesc" rows="2">${mv(seo.description)}</textarea></label>
      </div>
      <h3>🚦 ${esc(at("publishControl"))}</h3>
      <div class="cc-form-grid">
        <label>${esc(at("status"))}<select name="status">
          ${["published", "draft", "archived", "trash"].map(s => `<option value="${s}" ${(p ? postStatus(p) : "published") === s ? "selected" : ""}>${esc(at("status" + s[0].toUpperCase() + s.slice(1)))}</option>`).join("")}
        </select></label>
        <label>${esc(at("scheduleDate"))}<input name="scheduleAt" type="date" value="${esc(p && p.schedule_at ? p.schedule_at : "")}"></label>
        <label>${esc(at("expiryDate"))}<input name="expiresAt" type="date" value="${esc(p && p.expires_at ? p.expires_at : "")}"></label>
        <label>${esc(at("lastVerified"))}<input name="lastVerified" type="date" value="${esc(meta.lastVerified || "")}"></label>
        <label class="admin-check"><input type="checkbox" name="isPinned" ${p && p.is_pinned ? "checked" : ""}> 📌 ${esc(at("pinHome"))}</label>
      </div>
      <div class="admin-actions">
        <button type="submit" class="btn primary">💾 ${esc(at("save"))}</button>
        <button type="button" class="btn" id="ccEditorCancel">${esc(at("cancel"))}</button>
      </div>
    </form>`;
  $("#ccEditorCancel").addEventListener("click", () => { adminView = "all"; editingPost = null; renderAdminPage(); });
  $("#ccPostForm").addEventListener("submit", async e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const slug = (p && p.id) || norm(fd.get("slug") || fd.get("titleEn")).replace(/\s+/g, "-").slice(0, 80);
    const jobInfo = {
      department: fd.get("jobDepartment") || "", posts: fd.get("jobPosts") || "",
      salary: fd.get("jobSalary") || "", qualification: fd.get("jobQualification") || "",
      lastDate: fd.get("jobLastDate") || "",
      dates: [fd.get("jobDate0") || "", fd.get("jobLastDate") || "", fd.get("jobDate2") || ""],
      fees: [fd.get("jobFee0") || "", fd.get("jobFee1") || ""],
      jobType: fd.get("jobType") || "", place: fd.get("jobPlace") || ""
    };
    const hasJob = Object.values(jobInfo).some(x => Array.isArray(x) ? x.some(Boolean) : x);
    const newMeta = Object.assign({}, meta, {
      image: fd.get("image") || "",
      lastVerified: fd.get("lastVerified") || "",
      scheme: { benefit: fd.get("schemeBenefit") || "", eligibility: fd.get("schemeEligibility") || "", documents: fd.get("schemeDocuments") || "", apply: fd.get("schemeApply") || "" },
      seo: { title: fd.get("seoTitle") || "", description: fd.get("seoDesc") || "", keywords: fd.get("seoKeywords") || "" }
    });
    if (hasJob) newMeta.jobInfo = jobInfo;
    const status = fd.get("status");
    const post = {
      id: slug, category: fd.get("category"), date: fd.get("date") || todayStr(),
      title: { hi: fd.get("titleHi"), en: fd.get("titleEn") },
      excerpt: { hi: fd.get("excerptHi"), en: fd.get("excerptEn") },
      body: { hi: fd.get("bodyHi"), en: fd.get("bodyEn") },
      tags: String(fd.get("tags") || "").split(",").map(x => x.trim()).filter(Boolean),
      official: { name: fd.get("officialName") || "", url: fd.get("officialUrl") || "" },
      state: fd.get("state"), column: p ? p.column : undefined,
      jobInfo: hasJob ? jobInfo : undefined,
      status, is_published: status === "published",
      is_pinned: fd.get("isPinned") === "on",
      schedule_at: fd.get("scheduleAt") || null,
      expires_at: fd.get("expiresAt") || null,
      meta: newMeta
    };
    const res = await savePostRow(post);
    if (res.error) { alert(at("dbError") + res.error.message); return; }
    await logAudit(p ? "edit" : "create", slug, post.title.en);
    alert(at("saved"));
    editingPost = null;
    adminView = "all";
    await refreshAdminData(); renderAdminPage();
  });
}

document.addEventListener("click", e => {
  const link = e.target.closest && e.target.closest('a[href^="/post/"], a[href^="/category/"], a[href="/tools"], a[href="/about"], a[href="/contact"], a[href="/privacy-policy"], a[href="/disclaimer"], a[href^="/search"], a[href="/saved"], a[href^="/state"], a[href^="/job-alert"], a[href="/"]');
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === "_blank") return;
  e.preventDefault();
  if (location.pathname !== link.getAttribute("href")) history.pushState(null, "", link.getAttribute("href"));
  if (location.hash) history.replaceState(null, "", link.getAttribute("href"));
  route();
});
window.addEventListener("popstate", route);
window.addEventListener("hashchange", route);
setPanel(chatBox, false);
setPanel($("#adminBox"), false);
applyChrome();
route();
// Database ki post aate hi page taaza ho jayega; na mile to
// posts.js wali post hi dikhti rahengi. Login session bhi check hoga.
fetchDbPosts().then(ok => { if (ok) route(); });
(function scheduleExtraPosts() {
  const conn = navigator.connection || {};
  if (conn.saveData || /^(slow-)?2g$/.test(conn.effectiveType || "")) return;
  if (window.requestIdleCallback) requestIdleCallback(loadExtraPosts, { timeout: 3000 });
  else setTimeout(loadExtraPosts, 800);
})();
fetchSiteSettings();
checkSession().then(() => { if ((location.hash || "").startsWith("#/admin")) renderAdminPage(); });


/* Website team 27 Dec 2026: internet band/wapas aane par saaf sandesh.
   Sirf sandesh hai — koi data nahi bhejta, admin/billing se koi lena-dena nahi. */
(function netStatusBanner() {
  const banner = document.createElement("div");
  banner.id = "netBanner";
  banner.setAttribute("role", "status");
  banner.setAttribute("aria-live", "polite");
  banner.hidden = true;
  document.body.appendChild(banner);
  let hideTimer = null;
  const isHindi = () => (document.documentElement.lang || "hi").startsWith("hi");
  function show(online) {
    clearTimeout(hideTimer);
    banner.classList.toggle("online", online);
    banner.textContent = online
      ? (isHindi() ? "इंटरनेट वापस आ गया है।" : "You are back online.")
      : (isHindi() ? "इंटरनेट बंद है — पहले से खुली जानकारी पढ़ सकते हैं, नई जानकारी के लिए इंटरनेट चाहिए।"
                   : "You are offline — pages already loaded can be read; new information needs internet.");
    banner.hidden = false;
    if (online) hideTimer = setTimeout(() => { banner.hidden = true; }, 4000);
  }
  window.addEventListener("offline", () => show(false));
  window.addEventListener("online", () => show(true));
  if (navigator.onLine === false) show(false);
})();


/* Website team 28 Dec 2026 (04:07): footer share + PWA install.
   Share text me saaf hai ki ye jaankari website hai, sarkari portal nahi.
   Install button sirf tab dikhta hai jab browser khud prompt de. */
(function shareAndInstall() {
  const shareBtn = document.getElementById("shareSiteBtn");
  const installBtn = document.getElementById("installAppBtn");
  const msg = document.getElementById("shareSiteMsg");
  if (shareBtn) shareBtn.addEventListener("click", async () => {
    const url = location.origin + "/";
    const data = { title: "Sarkari Jankari", text: "सरकारी योजना, नौकरी और दस्तावेज़ की जानकारी आसान भाषा में — यह जानकारी वेबसाइट है, सरकारी पोर्टल नहीं। / Government scheme, job and document information in simple language — an information website, not a government portal.", url };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(url);
      if (msg) msg.textContent = "लिंक कॉपी हो गया। / Link copied.";
    } catch (e) {
      if (e && e.name === "AbortError") return;
      if (msg) msg.textContent = url;
    }
  });
  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); deferredPrompt = e;
    if (installBtn) installBtn.hidden = false;
  });
  if (installBtn) installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try { await deferredPrompt.userChoice; } catch (e) {}
    deferredPrompt = null; installBtn.hidden = true;
  });
  window.addEventListener("appinstalled", () => { if (installBtn) installBtn.hidden = true; });
})();
