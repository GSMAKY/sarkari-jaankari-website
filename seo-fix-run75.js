// Run 75 (30 Dec 2026) — Job Alert page saaf URL + prerender.
// Pehle /job-alert/* sirf hash URL (#/job-alert/last-date) par the —
// Google ke liye alag page hi nahi tha, sitemap me bhi nahi. Ab
// /job-alert + teen kind page server se poora HTML dete hain
// (title/meta/canonical, CollectionPage+Breadcrumb+FAQ schema,
// margdarshan, FAQ aur us kind ke post link). Purana hash link ab
// bhi chalta hai. Naye post nahi, figure/date nahi badla.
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
if (!vercel.includes("/job-alert")) {
  vercel = mustReplace(vercel,
    `    {
      "source": "/tools",`,
    `    {
      "source": "/job-alert",
      "destination": "/api/render?type=job-alert-index"
    },
    {
      "source": "/job-alert/:id",
      "destination": "/api/render?type=job-alert&id=:id"
    },
    {
      "source": "/tools",`,
    "vercel job-alert rewrite");
  JSON.parse(vercel);
  write("vercel.json", vercel);
}

/* ---------- 2. api/render.js prerender ---------- */
let render = read("api/render.js");
if (!render.includes("renderJobAlert")) {
  const block = `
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
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", url: SITE + "/" } },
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
        isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", url: SITE + "/" } },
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

`;
  render = mustReplace(render, "// AdSense taiyaari pages", block + "// AdSense taiyaari pages", "render job-alert block");
  render = mustReplace(render,
    '    else if (type === "state") html = await renderState(url.searchParams.get("id") || "", host);',
    '    else if (type === "state") html = await renderState(url.searchParams.get("id") || "", host);\n    else if (type === "job-alert-index") html = await renderJobAlertIndex(host);\n    else if (type === "job-alert") html = await renderJobAlert(url.searchParams.get("id") || "", host);',
    "render handler job-alert");
  render = mustReplace(render,
    'if (!html && (type === "post" || type === "category" || type === "page" || type === "state"))',
    'if (!html && (type === "post" || type === "category" || type === "page" || type === "state" || type === "job-alert"))',
    "render 404 job-alert");
  write("api/render.js", render);
}

/* ---------- 3. app.js SPA route + page ---------- */
let app = read("app.js");
app = app.split('href="#/job-alert/').join('href="/job-alert/');
if (!app.includes("JOB_ALERT_INFO")) {
  const start = app.indexOf("function renderJobAlert(kind) {");
  const end = app.indexOf("\nfunction renderState(code) {");
  if (start < 0 || end < 0) throw new Error("renderJobAlert function nahi mila");
  const fn = `// Run 75: Job Alert saaf URL (/job-alert/<kind>) — prerender api/render.js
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
  const btns = \`
    <div class="job-alert-btns">
      <a class="ja-red" href="/job-alert/last-date">\${esc(t().lastDateAlert)}</a>
      <a class="ja-green" href="/job-alert/form-open">\${esc(t().formApplying)}</a>
      <a class="ja-blue" href="/job-alert/upcoming">\${esc(t().upcomingJobs)}</a>
    </div>\`;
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
    $("#app").innerHTML = \`
      \${breadcrumbHtml([{ label: t().home, href: "/" }, { label: lang === "hi" ? "नौकरी अलर्ट" : "Job Alert" }])}
      <h1 class="band-title">🔔 \${lang === "hi" ? "नौकरी अलर्ट (Job Alert)" : "Job Alert"}</h1>
      <p class="cat-intro">\${lang === "hi"
        ? "Sarkari bharti ki jaankari teen hisso me: antim tithi nazdeek wali bharti, abhi khule form aur aane wali naukri. Har post me yogyata, shulk, dastavej aur official portal ka link diya hai."
        : "Government recruitment information in three parts: closing soon, forms open now, and upcoming jobs. Every post gives eligibility, fee, documents and the official portal link."}</p>
      \${btns}
      <div class="state-grid">\${Object.keys(JOB_ALERT_INFO).map(k =>
        \`<a href="/job-alert/\${esc(k)}">🔔 \${esc(lang === "hi" ? JOB_ALERT_INFO[k].hi : JOB_ALERT_INFO[k].en)} (\${counts[k]})</a>\`).join("")}</div>\`;
    setMeta(
      (lang === "hi" ? "नौकरी अलर्ट (Job Alert)" : "Job Alert") + " — Sarkari Jankari",
      lang === "hi" ? "Sarkari bharti alert ek jagah: antim tithi nazdeek wali bharti, abhi khule form aur aane wali naukri — har post me official link." : "Government job alerts in one place: closing soon, forms open and upcoming jobs — official link in every post.",
      "https://sarkarijaankari.vercel.app/job-alert",
      { "@context": "https://schema.org", "@graph": [
        { "@type": "CollectionPage", name: "Job Alert", url: "https://sarkarijaankari.vercel.app/job-alert", inLanguage: lang === "hi" ? "hi" : "en", isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", url: "https://sarkarijaankari.vercel.app/" } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkarijaankari.vercel.app/" },
          { "@type": "ListItem", position: 2, name: "Job Alert", item: "https://sarkarijaankari.vercel.app/job-alert" } ] } ] });
    return;
  }
  const posts = allPosts().filter(p => p.category === "naukri" && (p.tags || []).includes(kind));
  const name = lang === "hi" ? cfg.hi : cfg.en;
  const faq = lang === "hi" ? cfg.hiFaq : cfg.enFaq;
  $("#app").innerHTML = \`
    \${breadcrumbHtml([{ label: t().home, href: "/" }, { label: lang === "hi" ? "नौकरी अलर्ट" : "Job Alert", href: "/job-alert" }, { label: name }])}
    <h1 class="band-title">🔔 \${esc(name)}</h1>
    <p class="cat-intro">\${esc(lang === "hi" ? cfg.hiIntro : cfg.enIntro)}</p>
    \${btns}
    \${grid(posts)}
    <h2 class="section-title">\${lang === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Frequently asked questions"}</h2>
    <div class="faq-list">\${faq.map(f => \`<details class="faq-item"><summary>\${esc(f[0])}</summary><p>\${esc(f[1])}</p></details>\`).join("")}</div>\`;
  bindBookmarks();
  const url = "https://sarkarijaankari.vercel.app/job-alert/" + kind;
  setMeta(name + " — Sarkari Jankari", lang === "hi" ? cfg.hiDesc : cfg.enDesc, url,
    { "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", name: name, description: lang === "hi" ? cfg.hiDesc : cfg.enDesc, url: url, inLanguage: lang === "hi" ? "hi" : "en", isPartOf: { "@type": "WebSite", name: "Sarkari Jankari", url: "https://sarkarijaankari.vercel.app/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sarkarijaankari.vercel.app/" },
        { "@type": "ListItem", position: 2, name: "Job Alert", item: "https://sarkarijaankari.vercel.app/job-alert" },
        { "@type": "ListItem", position: 3, name: name, item: url } ] },
      { "@type": "FAQPage", mainEntity: faq.map(f => ({ "@type": "Question", name: f[0], acceptedAnswer: { "@type": "Answer", text: f[1] } })) } ] });
}
`;
  app = app.slice(0, start) + fn + app.slice(end);
}
app = mustReplace(app,
  'const cleanRoute = (pathParts[0] === "post" || pathParts[0] === "category" || pathParts[0] === "tools" || pathParts[0] === "state" || STATIC_PAGE_IDS.includes(pathParts[0])) ? pathParts : null;',
  'const cleanRoute = (pathParts[0] === "post" || pathParts[0] === "category" || pathParts[0] === "tools" || pathParts[0] === "state" || pathParts[0] === "job-alert" || STATIC_PAGE_IDS.includes(pathParts[0])) ? pathParts : null;',
  "app cleanRoute job-alert");
app = mustReplace(app,
  'if (oldLd && parts[0] !== "post" && parts[0] !== "category" && parts[0] !== "state") oldLd.remove();',
  'if (oldLd && parts[0] !== "post" && parts[0] !== "category" && parts[0] !== "state" && parts[0] !== "job-alert") oldLd.remove();',
  "app oldLd job-alert");
app = mustReplace(app,
  'else if (parts[0] === "job-alert" && parts[1]) renderJobAlert(decodeURIComponent(parts[1]));',
  'else if (parts[0] === "job-alert") renderJobAlert(parts[1] ? decodeURIComponent(parts[1]) : null);',
  "app route job-alert");
app = mustReplace(app,
  '  else if (activeHref.startsWith("/tools")) { activeHref = "/tools"; exact = hash === "/tools"; }',
  '  else if (activeHref.startsWith("/tools")) { activeHref = "/tools"; exact = hash === "/tools"; }\n  else if (activeHref.startsWith("/job-alert") || activeHref.startsWith("#/job-alert")) { activeHref = "/category/naukri"; exact = false; }',
  "app nav job-alert");
write("app.js", app);

/* ---------- 4. index.html cache + footer link ---------- */
let index = read("index.html");
index = index.split("20261230-seo82").join("20261230-seo83");
if (!index.includes('href="/job-alert"')) {
  index = mustReplace(index,
    '<a href="/state">राज्यवार जानकारी</a></span>',
    '<a href="/state">राज्यवार जानकारी</a> · <a href="/job-alert">नौकरी अलर्ट</a></span>',
    "index footer job-alert");
}
write("index.html", index);

/* ---------- 5. sitemap.xml naye URL ---------- */
let sitemap = read("sitemap.xml");
if (!sitemap.includes("/job-alert")) {
  const urls = [["/job-alert", "0.8"], ["/job-alert/last-date", "0.7"], ["/job-alert/form-open", "0.7"], ["/job-alert/upcoming", "0.7"]]
    .map(([u, pr]) => `  <url>\n    <loc>https://sarkarijaankari.vercel.app${u}</loc>\n    <lastmod>2026-12-30</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>${pr}</priority>\n  </url>\n`)
    .join("");
  const marker = "  </url>\n";
  const at = sitemap.indexOf(marker);
  if (at < 0) throw new Error("sitemap homepage url nahi mila");
  sitemap = sitemap.slice(0, at + marker.length) + urls + sitemap.slice(at + marker.length);
  write("sitemap.xml", sitemap);
}

/* ---------- 6. llms.txt ---------- */
let llms = read("llms.txt");
if (!llms.includes("/job-alert")) {
  llms = mustReplace(llms,
    "- [Rajyavar Jaankari](https://sarkarijaankari.vercel.app/state): Har rajya ki yojana, naukri aur chhatravritti jaankari\n",
    "- [Rajyavar Jaankari](https://sarkarijaankari.vercel.app/state): Har rajya ki yojana, naukri aur chhatravritti jaankari\n- [Job Alert](https://sarkarijaankari.vercel.app/job-alert): Antim tithi nazdeek wali bharti, abhi khule form aur aane wali naukri\n- [Last Date Alert](https://sarkarijaankari.vercel.app/job-alert/last-date): Antim tithi nazdeek wali sarkari bharti\n- [Form Bhar Rahe Hain](https://sarkarijaankari.vercel.app/job-alert/form-open): Abhi aavedan khuli sarkari bharti\n- [Aane Wali Naukri](https://sarkarijaankari.vercel.app/job-alert/upcoming): Aagami sarkari bharti jaankari\n",
    "llms job-alert");
  write("llms.txt", llms);
}
console.log("Run 75 sudhaar lag gaya: job-alert saaf URL + prerender, cache seo83");
