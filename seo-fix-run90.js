/* SEO Run 90 (1 Jan 2027): 31 Dec 2026 guzarne ke baad 5 flagship post
   ki sthiti taaza — NSP/YASASVI chhatra aavedan band (satyaapan charan),
   RoDTEP vartaman adhisoochna 31 Dec tak (aage ka vistar DGFT par
   pakka karein), SSC CHSL Tier-I samapt, CIBIL muft report nayi
   calendar-saala ginati. Tathya: NSP portal scheme list (31 Dec band,
   institute/defective 15 Jan 2027, L2 adhikansh 31 Jan), DGFT
   Notification 41/2026-27 (RoDTEP 31 Dec 2026 tak), SSC CHSL Tier-I
   3-31 Dec 2026 schedule. Koi nayi tareekh/figure invent nahi.
   Idempotent: dobara chalane par kuch nahi badalta. Deploy nahi —
   19:00 batch ke liye pending. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);

const MARKER = "Run 90 freshness (1 Jan 2027)";
let meta = read("posts-meta.js");
if (!meta.includes(MARKER)) {
  meta += `
/* ${MARKER}: 31 Dec 2026 ke baad ki sthiti.
   NSP/YASASVI aavedan band, satyaapan charan chalu; RoDTEP adhisoochna
   31 Dec tak thi, aage ka vistar DGFT par pakka karein; SSC CHSL
   Tier-I samapt; CIBIL muft report ki 2027 ginati shuru. */
(function () {
  var NOTE_HI = function (txt) {
    return "<h3>Taaza sthiti (1 January 2027)</h3><p>" + txt + "</p>";
  };
  var NOTE_EN = function (txt) {
    return "<h3>Latest update (1 January 2027)</h3><p>" + txt + "</p>";
  };
  var U = {
    "national-scholarship-portal": {
      exHi: "Adhikansh kendriya chhatravrittiyon ke liye chhatra aavedan 31 December 2026 ko band ho gaya; ab sansthan satyaapan aur defective form sudhaar ka charan hai (adhikansh yojanaon me 15 January 2027 tak). Apni yojana ki tareekh scholarships.gov.in par scheme card me dekhein.",
      exEn: "Student applications for most central scholarships closed on 31 December 2026; institute verification and defective-form correction are now under way (till 15 January 2027 for most schemes). Check your scheme card on scholarships.gov.in.",
      hi: "Adhikansh kendriya yojanaon ke liye chhatra aavedan <b>31 December 2026 ko band</b> ho gaya hai. Ab sansthan (school/college) satyaapan aur defective form sudhaar ka charan chal raha hai — adhikansh yojanaon me ye <b>15 January 2027</b> tak hai, uske baad agla satyaapan star hota hai. Har yojana ki tareekh alag ho sakti hai, isliye apni yojana ka card scholarships.gov.in par zaroor dekhein aur apne sansthan se satyaapan pakka karein.",
      en: "Student applications for most central schemes <b>closed on 31 December 2026</b>. Institute verification and defective-form correction are now under way — till <b>15 January 2027</b> for most schemes, followed by the next verification level. Dates differ by scheme, so check your scheme card on scholarships.gov.in and confirm verification with your institute.",
      faqHi: [["Adhikansh kendriya yojanaon ke liye 31 December 2026.", "Adhikansh kendriya yojanaon ke liye chhatra aavedan 31 December 2026 ko band ho gaya. Ab sansthan satyaapan 15 January 2027 tak hai; apni yojana ki tareekh scholarships.gov.in par dekhein."]],
      faqEn: [["31 December 2026 for most central schemes.", "Student applications for most central schemes closed on 31 December 2026. Institute verification runs till 15 January 2027; check your scheme date on scholarships.gov.in."]]
    },
    "pm-yasasvi-scholarship": {
      exHi: "PM YASASVI Top Class School (kaksha 9-12) ke liye chhatra aavedan 31 December 2026 ko band ho gaya; ab school satyaapan ka charan hai (15 January 2027 tak). Top Class College ka form 11 December 2026 ko band ho chuka tha. Ye OBC, EBC aur DNT chhatron ke liye hai, parivar ki aay \\u20B92.5 lakh tak.",
      exEn: "PM YASASVI Top Class School (Classes 9-12) student applications closed on 31 December 2026; school verification is now under way (till 15 January 2027). Top Class College had closed on 11 December 2026. It is for OBC, EBC and DNT students with family income up to \\u20B92.5 lakh.",
      hi: "Top Class School ke liye chhatra aavedan <b>31 December 2026 ko band</b> ho gaya hai. Ab school satyaapan ka charan hai, jo <b>15 January 2027</b> tak hai — apne school se form ka satyaapan pakka karein. Top Class College ka form pehle hi 11 December 2026 ko band ho chuka tha.",
      en: "Top Class School student applications <b>closed on 31 December 2026</b>. School verification is now under way till <b>15 January 2027</b> — confirm your form's verification with your school. Top Class College had already closed on 11 December 2026.",
      faqHi: [["Top Class School 2026-27 ke liye chhatra aavedan 31 December 2026 tak hai.", "Top Class School 2026-27 ke liye chhatra aavedan 31 December 2026 ko band ho gaya; ab school satyaapan 15 January 2027 tak hai."]],
      faqEn: [["Student applications for Top Class School 2026-27 are open till 31 December 2026.", "Student applications for Top Class School 2026-27 closed on 31 December 2026; school verification runs till 15 January 2027."]]
    },
    "rodtep-scheme-export": {
      titleHi: "RoDTEP Scheme: Niryat Par Tax Vapsi e-Scrip aur Vistar Sthiti",
      titleEn: "RoDTEP Scheme: Tax Refund e-Scrip on Exports and Extension Status",
      exHi: "Niryat par na lautne wale tax ki bharpai RoDTEP e-scrip se milti hai. Vartaman adhisoochna se yojana 31 December 2026 tak thi; uske baad ke niryat par labh DGFT ki nayi adhisoochna se pakka karke hi jodein.",
      exEn: "RoDTEP refunds unrefunded taxes on exports as e-scrip. The notified extension ran till 31 December 2026; for later exports, count the benefit only after confirming a fresh DGFT notification.",
      seo: "RoDTEP Scheme me niryat par na lautne wale tax ki bharpai e-scrip se milti hai: adhisoochna 31 December 2026 tak thi, aage ka vistar DGFT par pakka karein.",
      hi: "DGFT ki adhisoochna se RoDTEP yojana <b>31 December 2026 tak</b> chali. Uske baad ke niryat ke liye vistar ki nayi adhisoochna DGFT ki official website par pakki kiye bina apni keemat ya laagat me RoDTEP labh na jodein — yojana samay-samay par adhisoochna se badhti rahi hai, isliye taaza sthiti wahi se dekhein.",
      en: "By DGFT notification, RoDTEP ran <b>till 31 December 2026</b>. For later exports, do not count the RoDTEP benefit in your price or costing until a fresh extension notification is confirmed on the official DGFT website — the scheme has been extended by periodic notifications, so check the latest position there.",
      faqHi: [["vartaman vistar 31 December 2026 tak hai.", "adhisoochna 31 December 2026 tak thi; aage ka vistar DGFT par pakka karein."]],
      faqEn: [["the current extension runs till 31 December 2026.", "the notification ran till 31 December 2026; confirm any further extension on DGFT."]]
    },
    "ssc-chsl": {
      exHi: "CHSL 2026: form band, Tier-I pariksha 3-31 December 2026 me samapt, lagbhag 2,536 asthayi pad. Tier-II tareekh abhi ghoshit nahi — ssc.gov.in par dekhein.",
      exEn: "CHSL 2026: applications closed, Tier-I exam held 3-31 December 2026, about 2,536 tentative vacancies. Tier-II date not yet announced — check ssc.gov.in.",
      hi: "CHSL 2026 ki Tier-I pariksha <b>3-31 December 2026 me samapt</b> ho gayi hai. Tier-II ki tareekh SSC ne abhi ghoshit nahi ki hai — taaza suchna ke liye ssc.gov.in hi dekhein, kisi afwah wali tareekh par bharosa na karein.",
      en: "The CHSL 2026 Tier-I exam was <b>held from 3 to 31 December 2026</b>. SSC has not announced the Tier-II date yet — check ssc.gov.in for the official notice and do not rely on rumoured dates.",
      faqHi: [["Tier-I pariksha chal rahi hai.", "Tier-I pariksha 3-31 December 2026 me samapt ho gayi hai."]],
      faqEn: [["the Tier-I exam is under way.", "the Tier-I exam was held from 3 to 31 December 2026."]]
    },
    "cibil-score-free-check": {
      exHi: "RBI niyam se har bureau ko calendar saal me ek baar muft poori credit report score sahit deni hoti hai — chaar bureau se saal me chaar muft report. 1 January 2027 se nayi saal ki ginati shuru ho gayi hai, is saal ki muft report le sakte hain.",
      exEn: "Under RBI rules each bureau must give one free full credit report with score per calendar year — four free reports a year across four bureaus. Counting reset on 1 January 2027, so this year's free reports are available again.",
      hi: "Calendar saal badalte hi muft credit report ki ginati dobara shuru ho jati hai — <b>1 January 2027 se nayi ginati shuru</b> hai, isliye 2027 ki muft report har bureau se ek baar phir le sakte hain.",
      en: "The free credit report count resets with the calendar year — <b>counting reset on 1 January 2027</b>, so you can take the 2027 free report once from each bureau again.",
      faqHi: [["2026 ki report 31 December 2026 tak le lein.", "1 January 2027 se nayi ginati shuru hai, 2027 ki muft report le sakte hain."]],
      faqEn: [["Take the 2026 report by 31 December 2026.", "Counting reset on 1 January 2027; the 2027 free report is available again."]]
    }
  };
  var byId = {};
  (window.SITE_POSTS || []).forEach(function (p) { byId[p.id] = p; });
  Object.keys(U).forEach(function (id) {
    var p = byId[id]; if (!p) return;
    var u = U[id];
    if (u.titleHi) { p.title = p.title || {}; p.title.hi = u.titleHi; p.title.en = u.titleEn; }
    p.excerpt = p.excerpt || {}; p.excerpt.hi = u.exHi; p.excerpt.en = u.exEn;
    p.meta = p.meta || {}; p.meta.seo = p.meta.seo || {};
    if (u.seo) p.meta.seo.description = u.seo;
    if (u.titleHi) p.meta.seo.title = u.titleHi;
    p.meta.modified = "2027-01-01";
    p.body = p.body || {};
    if (p.body.hi && p.body.hi.indexOf("Taaza sthiti (1 January 2027)") === -1)
      p.body.hi = NOTE_HI(u.hi) + p.body.hi;
    if (p.body.en && p.body.en.indexOf("Latest update (1 January 2027)") === -1)
      p.body.en = NOTE_EN(u.en) + p.body.en;
    [["hiFaq", u.faqHi], ["enFaq", u.faqEn]].forEach(function (pair) {
      (p.meta.seo[pair[0]] || []).forEach(function (qa) {
        if (!qa || !qa[1]) return;
        (pair[1] || []).forEach(function (rep) {
          qa[1] = qa[1].split(rep[0]).join(rep[1]);
        });
      });
    });
  });
})();
`;
  write("posts-meta.js", meta);
  console.log("posts-meta.js: Run 90 block joda");
} else {
  console.log("posts-meta.js: Run 90 block pehle se hai");
}

// Sitemap lastmod: 5 post -> 2027-01-01
const SITEMAPS = {
  "sitemap-shiksha.xml": ["national-scholarship-portal", "pm-yasasvi-scholarship"],
  "sitemap-finance.xml": ["rodtep-scheme-export", "cibil-score-free-check"],
  "sitemap-naukri.xml": ["ssc-chsl"]
};
for (const [file, ids] of Object.entries(SITEMAPS)) {
  let s = read(file);
  for (const id of ids) {
    const re = new RegExp("(<loc>https://sarkarijaankari\\.vercel\\.app/post/" + id + "</loc>\\s*<lastmod>)[^<]*(</lastmod>)");
    if (!re.test(s)) throw new Error(file + " me " + id + " nahi mila");
    s = s.replace(re, "$12027-01-01$2");
  }
  write(file, s);
  console.log(file + ": lastmod 2027-01-01 (" + ids.length + " post)");
}

// Feed: purani 31 Dec wali description taaza sthiti se badlo
let feed = read("feed.xml");
feed = feed
  .split("Adhikansh kendriya chhatravrittiyon ki antim tareekh 31 December 2026; college satyaapan 15 January 2027 tak. Pehle 14 ank ka OTR banta hai.")
  .join("Adhikansh kendriya chhatravrittiyon ke liye chhatra aavedan 31 December 2026 ko band; ab sansthan satyaapan ka charan hai (adhikansh me 15 January 2027 tak).")
  .split("CHSL 2026: form band, Tier-I pariksha 3–31 December 2026 tak, lagbhag 2,536 asthayi pad. Tier-II tareekh abhi ghoshit nahi.")
  .join("CHSL 2026: form band, Tier-I pariksha 3-31 December 2026 me samapt, lagbhag 2,536 asthayi pad. Tier-II tareekh abhi ghoshit nahi.");
write("feed.xml", feed);
console.log("feed.xml: 2 description taaza");

// Cache version seo98 -> seo99
for (const f of ["index.html", "app.js"]) {
  const s = read(f);
  const n = s.split("20270101-seo98").join("20270101-seo99");
  write(f, n);
  console.log(f + ": cache " + (s === n ? "pehle se seo99" : "seo98 -> seo99"));
}
console.log("Run 90 taiyaar (deploy nahi — 19:00 batch).");
