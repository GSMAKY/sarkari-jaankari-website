// Run 89 (31 Dec 2026 raat): priority 4 freshness — chhoti bachat dar
// Jan-Mar 2027. Vitt Mantralaya (DEA) ke 31 Dec 2026 aadesh se Q4
// FY2026-27 (1 Jan-31 Mar 2027) me saari chhoti bachat darein bina
// badlav: PPF 7.1%, Sukanya/SCSS 8.2%, NSC 7.7%, KVP 7.5% (115
// mahine), MIS 7.4%, RD 6.7%, TD 6.9/7.0/7.1/7.5%, bachat khata 4%.
// Floating Rate Bond: RBI ki Jan-Jun 2027 ghoshna abhi nahi mili,
// isliye sirf sutra (NSC + 0.35%) aur NSC 7.7% likha, dar pakka
// ghoshit nahi kiya. Sudhaar posts-meta.js ke ant me append block
// se (posts3.js dobara upload nahi), sitemap lastmod 2026-12-31,
// cache seo97 -> seo98. Deploy NAHI — 1 Jan 19:00 batch.
const fs = require("fs");
const path = require("path");
const root = __dirname;

const BLOCK = `
/* Run 89 freshness (31 Dec 2026): Jan-Mar 2027 chhoti bachat dar.
   DEA 31 Dec 2026 aadesh — darein bina badlav. Bond par RBI ghoshna
   baaki, sirf sutra likha hai. */
(function () {
  var NOTE_HI = function (txt) {
    return "<h3>Taaza sthiti (31 December 2026)</h3><p>" + txt + "</p>";
  };
  var NOTE_EN = function (txt) {
    return "<h3>Latest update (31 December 2026)</h3><p>" + txt + "</p>";
  };
  var DEA_HI = "Vitt Mantralaya ke 31 December 2026 ke aadesh se January-March 2027 timahi me chhoti bachat yojanaon ki byaj darein bina badlav rakhi gayi hain. ";
  var DEA_EN = "By the Finance Ministry order of 31 December 2026, small savings interest rates stay unchanged for January-March 2027. ";
  var U = {
    "ppf-khata": {
      exHi: "Public Provident Fund me saal me \\u20B9500 se \\u20B91,50,000 tak jama hota hai. January-March 2027 me byaaj dar 7.1% hai aur khata 15 saal me pakta hai, fir 5-5 saal badhaya ja sakta hai.",
      exEn: "In the Public Provident Fund you deposit \\u20B9500 to \\u20B91,50,000 a year. The interest rate for January-March 2027 is 7.1% and the account matures in 15 years, extendable in 5-year blocks.",
      seo: "PPF Khata sarkari bachat yojana hai: saal me 500 se 1,50,000 tak jama, Jan-Mar 2027 byaaj dar 7.1% aur khata 15 saal me pakta hai, fir 5-5 saal badhaya ja sakta hai.",
      hi: DEA_HI + "PPF dar <b>7.1% saalana</b> bani hui hai.",
      en: DEA_EN + "The PPF rate stays <b>7.1% a year</b>."
    },
    "sukanya-samriddhi": {
      exHi: "Beti ke naam par saal me \\u20B9250 se \\u20B91.5 lakh tak jama karein, byaj sarkar tay karti hai (Jan-Mar 2027 me 8.2%).",
      exEn: "Deposit \\u20B9250 to \\u20B91.5 lakh a year in your daughter's name; interest is set by the government (8.2% for Jan-Mar 2027).",
      seo: "Sukanya Samriddhi Yojana beti ke liye bachat khata: saal me 250 se 1.5 lakh tak jama karein, Jan-Mar 2027 byaj dar 8.2%; khata kholne ke niyam jaanein.",
      hi: DEA_HI + "Sukanya Samriddhi dar <b>8.2% saalana</b> bani hui hai.",
      en: DEA_EN + "The Sukanya Samriddhi rate stays <b>8.2% a year</b>."
    },
    "national-savings-certificate-nsc-2026": {
      exHi: "NSC post office se milne wala 5 saal ka praman-patra hai, Jan-Mar 2027 me byaj dar 7.7% saalana hai. Byaj har saal judta hai aur maturity par ek saath milta hai.",
      exEn: "NSC is a 5-year certificate from post offices, at 7.7% a year for Jan-Mar 2027. Interest accrues yearly and is paid at maturity.",
      seo: "National Savings Certificate NSC post office ki 5 saal ki sarkari bachat yojana hai: Jan-Mar 2027 dar 7.7%, byaj har saal judkar maturity par ek saath milta hai.",
      hi: DEA_HI + "NSC dar <b>7.7% saalana</b> bani hui hai.",
      en: DEA_EN + "The NSC rate stays <b>7.7% a year</b>."
    },
    "kisan-vikas-patra-kvp-2026": {
      exHi: "KVP me jama rakam maturity par dugni hoti hai. Jan-Mar 2027 me byaj dar 7.5% saalana hai aur rakam 115 mahine me dugni hoti hai.",
      exEn: "In KVP the deposit doubles at maturity. For Jan-Mar 2027 the rate is 7.5% a year and the money doubles in 115 months.",
      seo: "Kisan Vikas Patra KVP me jama rakam maturity par dugni hoti hai: Jan-Mar 2027 dar 7.5% saalana, rakam 115 mahine me dugni, poori jaankari yahan.",
      hi: DEA_HI + "KVP dar <b>7.5% saalana</b> hai aur rakam <b>115 mahine</b> me dugni hoti hai.",
      en: DEA_EN + "The KVP rate is <b>7.5% a year</b> and money doubles in <b>115 months</b>."
    },
    "senior-citizens-savings-scheme-scss-2026": {
      exHi: "60 saal ya usse adhik umr ke logon ke liye SCSS me ek-mushth jama par har timahi byaj milta hai. Avadhi 5 saal hai, Jan-Mar 2027 me dar 8.2% saalana hai.",
      exEn: "For people aged 60 or above, SCSS pays quarterly interest on a lump-sum deposit. The term is 5 years; the Jan-Mar 2027 rate is 8.2% a year.",
      seo: "Senior Citizens Savings Scheme SCSS 60 saal ya adhik umr walon ke liye hai: ek-mushth jama par har timahi byaj, avadhi 5 saal, Jan-Mar 2027 dar 8.2%.",
      hi: DEA_HI + "SCSS dar <b>8.2% saalana</b> bani hui hai.",
      en: DEA_EN + "The SCSS rate stays <b>8.2% a year</b>."
    },
    "post-office-recurring-deposit-rd-2026": {
      exHi: "Post Office RD me har mahine nishchit kist jama karke 5 saal me ek badi rakam jodi ja sakti hai. Jan-Mar 2027 me byaj dar 6.7% saalana hai.",
      exEn: "With Post Office RD, a fixed monthly instalment builds a lump sum in 5 years. The Jan-Mar 2027 rate is 6.7% a year.",
      seo: "Post Office Recurring Deposit RD me har mahine nishchit kist jama karke 5 saal me badi rakam jodi ja sakti hai: Jan-Mar 2027 byaj dar 6.7% saalana.",
      hi: DEA_HI + "Post Office RD dar <b>6.7% saalana</b> bani hui hai.",
      en: DEA_EN + "The Post Office RD rate stays <b>6.7% a year</b>."
    },
    "post-office-monthly-income-scheme": {
      exHi: "Ek baar jama karke har mahine byaj paane ki sarkari bachat yojana. Jan-Mar 2027 me byaj dar 7.4 percent saalana hai, seema single Rs 9 lakh aur joint Rs 15 lakh.",
      exEn: "A government savings scheme paying interest every month on a one-time deposit. Rate is 7.4 percent a year in Jan-Mar 2027; limits Rs 9 lakh single, Rs 15 lakh joint.",
      seo: "Post Office Monthly Income Scheme me ek baar jama karke har mahine byaj milta hai: Jan-Mar 2027 dar 7.4%, seema single 9 lakh, joint 15 lakh.",
      hi: DEA_HI + "MIS dar <b>7.4% saalana</b> bani hui hai.",
      en: DEA_EN + "The MIS rate stays <b>7.4% a year</b>."
    },
    "post-office-time-deposit": {
      exHi: "Post office me 1, 2, 3 ya 5 saal ke liye paisa rakhne ki yojana. Jan-Mar 2027 me dar 6.9 percent se 7.5 percent saalana ke beech hai.",
      exEn: "Keep money at the post office for 1, 2, 3 or 5 years. Rates in Jan-Mar 2027 range from 6.9 percent to 7.5 percent a year.",
      seo: "Post Office Time Deposit bank FD jaisi bachat hai, 1 se 5 saal ke vikalp ke saath: Jan-Mar 2027 me byaj dar 6.9% se 7.5% saalana ke beech hai, jaanein.",
      hi: DEA_HI + "Time Deposit darein 1 saal <b>6.9%</b>, 2 saal <b>7.0%</b>, 3 saal <b>7.1%</b> aur 5 saal <b>7.5%</b> saalana bani hui hain.",
      en: DEA_EN + "Time Deposit rates stay 1 year <b>6.9%</b>, 2 years <b>7.0%</b>, 3 years <b>7.1%</b> and 5 years <b>7.5%</b> a year."
    },
    "floating-rate-savings-bond": {
      exHi: "Bond ki byaj dar NSC dar se 0.35 percent zyada ke sutra se har chhah mahine tay hoti hai. NSC dar Jan-Mar 2027 me 7.7 percent hai; nayi bond dar RBI ghoshna par pakka karein.",
      exEn: "The bond rate is set every six months at 0.35 percent above the NSC rate. NSC is 7.7 percent for Jan-Mar 2027; confirm the new bond rate from the RBI announcement.",
      seo: "Floating Rate Savings Bond 7 saal ka sarkari bond hai: dar NSC se 0.35% zyada ke sutra se har 6 mahine tay hoti hai, NSC Jan-Mar 2027 me 7.7%, jaankari yahan.",
      hi: DEA_HI + "NSC dar <b>7.7% saalana</b> hai. Is bond ki dar NSC se 0.35% zyada ke sutra se 1 January ko dobara tay hoti hai — Jan-Jun 2027 ki pakki dar RBI ki ghoshna se pusht karein.",
      en: DEA_EN + "The NSC rate is <b>7.7% a year</b>. This bond resets on 1 January at NSC plus 0.35% — confirm the Jan-Jun 2027 rate from the RBI announcement."
    }
  };
  var byId = {};
  (window.SITE_POSTS || []).forEach(function (p) { byId[p.id] = p; });
  Object.keys(U).forEach(function (id) {
    var p = byId[id]; if (!p) return;
    var u = U[id];
    p.excerpt = p.excerpt || {}; p.excerpt.hi = u.exHi; p.excerpt.en = u.exEn;
    p.meta = p.meta || {}; p.meta.seo = p.meta.seo || {};
    p.meta.seo.description = u.seo;
    p.meta.modified = "2026-12-31";
    p.body = p.body || {};
    if (p.body.hi && p.body.hi.indexOf("Taaza sthiti (31 December 2026)") === -1)
      p.body.hi = NOTE_HI(u.hi) + p.body.hi;
    if (p.body.en && p.body.en.indexOf("Latest update (31 December 2026)") === -1)
      p.body.en = NOTE_EN(u.en) + p.body.en;
    ["hiFaq", "enFaq"].forEach(function (k) {
      (p.meta.seo[k] || []).forEach(function (qa) {
        if (qa && qa[1]) qa[1] = qa[1]
          .split("Oct\\u2013Dec 2026").join("Jan-Mar 2027")
          .split("October\\u2013December 2026").join("January-March 2027")
          .split("October-December 2026").join("January-March 2027")
          .split("Oct-Dec 2026").join("Jan-Mar 2027");
      });
    });
  });
})();
`;

// 1) posts-meta.js ke ant me block (idempotent)
const metaFp = path.join(root, "posts-meta.js");
let meta = fs.readFileSync(metaFp, "utf8");
if (meta.includes("Run 89 freshness")) console.log("posts-meta.js block already ok");
else { fs.writeFileSync(metaFp, meta + BLOCK); console.log("posts-meta.js Run 89 block appended"); }

// 2) Sitemap lastmod in 9 post ke liye 2026-12-31
const ids = ["ppf-khata","sukanya-samriddhi","national-savings-certificate-nsc-2026",
  "kisan-vikas-patra-kvp-2026","senior-citizens-savings-scheme-scss-2026",
  "post-office-recurring-deposit-rd-2026","post-office-monthly-income-scheme",
  "post-office-time-deposit","floating-rate-savings-bond"];
for (const f of fs.readdirSync(root).filter(x => /^sitemap.*\.xml$/.test(x))) {
  const fp = path.join(root, f);
  let s = fs.readFileSync(fp, "utf8"), changed = 0;
  for (const id of ids) {
    const re = new RegExp("(<loc>https://sarkarijaankari\\.vercel\\.app/post/" + id + "</loc>\\s*<lastmod>)[^<]+(</lastmod>)");
    if (re.test(s)) { s = s.replace(re, "$12026-12-31$2"); changed++; }
  }
  if (changed) { fs.writeFileSync(fp, s); console.log(f, "lastmod updated x" + changed); }
}

// 3) Cache bump seo97 -> seo98 (index.html + app.js)
for (const f of ["index.html", "app.js"]) {
  const fp = path.join(root, f);
  let s = fs.readFileSync(fp, "utf8");
  const n = (s.match(/20270101-seo97/g) || []).length;
  if (n) { fs.writeFileSync(fp, s.split("20270101-seo97").join("20270101-seo98")); console.log(f, "cache seo97->seo98 x" + n); }
  else console.log(f, "cache already seo98");
}
console.log("Run 89 done");
