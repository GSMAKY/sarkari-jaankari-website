// Run 42 (28 Dec 2026, 12:07 IST): FAQ agla batch — bina-FAQ agli 25 posts par 3-3 FAQ hi+en.
// Run 41 (seo49) live verify ho chuka; ye batch is run ke ek production deploy me jayega.
// Tathya sirf har post ke apne title/excerpt se; rakam/date invent nahi, rakam/bharti wali jagah official pushti ki chetaavni.
const fs = require("fs");
global.window = {};
require("./posts.js");
const byId = Object.fromEntries(window.SITE_POSTS.map(p => [p.id, p]));
function faq(nameHi, topicHi, nameEn, topicEn, extraHi, extraEn) {
  return {
    hi: [[nameHi+" kis baare me hai?", topicHi],
         ["Yogyata aur dastavej kahan samjhein?", "Yogyata, dastavej aur online aavedan ka tarika post me hai; vartaman sthiti official source se pakki karein."],
         [extraHi[0], extraHi[1]]],
    en: [[nameEn+" is about what?", topicEn],
         ["Where do I check eligibility and documents?", "Eligibility, documents and online application method are in this post; confirm current status from official source."],
         [extraEn[0], extraEn[1]]]
  };
}
const bhartiHi = ["Taaza vigyapan kahan pakka karein?", "Form bharne se pehle taaza vigyapan aur antim tareekh official source se pakki karein."];
const bhartiEn = ["Where do I confirm the latest advertisement?", "Before filling the form, confirm the latest advertisement and last date from official source."];
const rakamHi = ["Rakam ki jaankari kahan milegi?", "Rakam aur shartein post me hain; vartaman sthiti official source se pakki karein."];
const rakamEn = ["Where is amount information?", "Amount and conditions are in this post; confirm current status from official source."];
const F = {
"bihar-swayam-sahayata-bhatta": faq("Bihar Swayam Sahayata Bhatta","Berojgar ko 1,000 rupaye mahina bhatte ki jaankari post me hai.","Bihar Swayam Sahayata Bhatta","Allowance of 1,000 rupees a month for unemployed is stated in this post.",rakamHi,rakamEn),
"bihar-kanya-vivah-yojana": faq("Bihar Kanya Vivah Yojana","Shadi par sahayata kaise milegi, iski jaankari post me hai.","Bihar Kanya Vivah Yojana","How help on marriage is received is explained in this post.",rakamHi,rakamEn),
"bihar-cycle-poshak-yojana": faq("Bihar Cycle Poshak Yojana","Chhatron ko cycle-poshak ke liye paisa kaise milta hai, ye post me hai.","Bihar Cycle Poshak Yojana","How students get money for cycle and uniform is in this post.",rakamHi,rakamEn),
"bihar-krishi-input-anudan": faq("Bihar Krishi Input Anudan","Fasal nuksan par paisa kaise lein, iski jaankari post me hai.","Bihar Krishi Input Anudan","How to get money on crop loss is explained in this post.",rakamHi,rakamEn),
"bihar-fasal-sahayata-yojana": faq("Bihar Fasal Sahayata Yojana","Upaj ghatne par madad kaise mile, ye post me hai.","Bihar Fasal Sahayata Yojana","How help is received when yield falls is in this post.",rakamHi,rakamEn),
"bihar-diesel-anudan-kisan": faq("Bihar Diesel Anudan","Sinchai ke liye kisan aavedan kaise karein, ye post me hai.","Bihar Diesel Anudan","How farmers apply for irrigation is in this post.",rakamHi,rakamEn),
"bihar-rtps-aay-jaati-niwas": faq("Bihar RTPS","Aay, jaati aur niwas praman patra online banane ki jaankari post me hai.","Bihar RTPS","Making income, caste and residence certificates online is explained in this post.",["Kaun-kaun se praman patra bante hain?","Aay, jaati aur niwas — teeno praman patra ki jaankari post me hai."],["Which certificates are made?","Income, caste and residence — all three are explained in this post."]),
"bihar-bhulekh-dakhil-kharij": faq("Bihar Bhulekh","Dakhil kharij aur khata online kaise dekhein, ye post me hai.","Bihar Bhulekh","How to see mutation and khata online is in this post.",["Khata dekhne ka tarika kahan hai?","Khata online dekhne ka tarika post me hai."],["Where is the method to see khata?","The method to see khata online is in this post."]),
"bihar-jeevika-shg": faq("Bihar Jeevika Samooh","Mahila samooh se kaise judein aur loan kaise paayein, ye post me hai.","Bihar Jeevika Group","How women join the group and get a loan is in this post.",rakamHi,rakamEn),
"bihar-home-guard-bharti": faq("Bihar Home Guard Bharti","Form, yogyata aur physical ki jaankari post me hai.","Bihar Home Guard Recruitment","Form, eligibility and physical details are in this post.",bhartiHi,bhartiEn),
"bihar-bpsc-pcs-bharti": faq("Bihar BPSC PCS Bharti","SDM, DSP banne ke liye form kaise bharein, ye post me hai.","Bihar BPSC PCS Recruitment","How to fill the form to become SDM, DSP is in this post.",bhartiHi,bhartiEn),
"mp-scholarship-portal-2026": faq("MP Scholarship Portal 2026","Online form, status aur dastavej ki guide post me hai.","MP Scholarship Portal 2026","Online form, status and documents guide is in this post.",["Status kahan dekhein?","Status dekhne ka tarika post me hai; taaza tareekh official portal se pakki karein."],["Where do I see status?","The method to see status is in this post; confirm latest dates from official portal."]),
"mp-medhavi-vidyarthi-yojana": faq("MP Medhavi Vidyarthi Yojana","Fees sahayata, yogyata aur form ki jaankari post me hai.","MP Medhavi Vidyarthi Yojana","Fees help, eligibility and form details are in this post.",rakamHi,rakamEn),
"mp-gaon-ki-beti-yojana": faq("MP Gaon Ki Beti Yojana","Grameen beti ko scholarship kaise mile, ye post me hai.","MP Gaon Ki Beti Yojana","How a rural girl gets scholarship is in this post.",rakamHi,rakamEn),
"mp-pratibha-kiran-yojana": faq("MP Pratibha Kiran Yojana","Shahari garib beti ke liye scholarship guide post me hai.","MP Pratibha Kiran Yojana","Scholarship guide for urban poor girls is in this post.",rakamHi,rakamEn),
"mp-seekho-kamao-yojana": faq("MP Seekho Kamao Yojana","Training ke saath stipend kaise milega, ye post me hai.","MP Seekho Kamao Yojana","How stipend with training is received is in this post.",rakamHi,rakamEn),
"mppsc-rajya-seva-pariksha": faq("MPPSC Rajya Seva Pariksha","Deputy Collector form aur yogyata ki jaankari post me hai.","MPPSC State Service Exam","Deputy Collector form and eligibility details are in this post.",bhartiHi,bhartiEn),
"mp-patwari-bharti-mpesb": faq("MP Patwari Bharti","Form, yogyata, pariksha aur chayan ki jaankari post me hai.","MP Patwari Recruitment","Form, eligibility, exam and selection details are in this post.",bhartiHi,bhartiEn),
"mp-shikshak-bharti-varg": faq("MP Shikshak Bharti Varg 1 2 3","Patrata pariksha aur form guide post me hai.","MP Teacher Recruitment Category 1 2 3","Eligibility exam and form guide is in this post.",bhartiHi,bhartiEn),
"mp-police-si-bharti": faq("MP Police SI Bharti","Sub Inspector form, yogyata aur physical ki jaankari post me hai.","MP Police SI Recruitment","Sub Inspector form, eligibility and physical details are in this post.",bhartiHi,bhartiEn),
"mp-anganwadi-karyakarta-bharti": faq("MP Anganwadi Bharti","Karyakarta aur sahayika form kaise bharein, ye post me hai.","MP Anganwadi Recruitment","How to fill worker and helper form is in this post.",bhartiHi,bhartiEn),
"mp-forest-guard-bharti": faq("MP Forest Guard Bharti","Van rakshak form, physical aur yogyata ki jaankari post me hai.","MP Forest Guard Recruitment","Forest guard form, physical and eligibility details are in this post.",bhartiHi,bhartiEn),
"mp-sambal-yojana": faq("MP Sambal Yojana","Shramik card, laabh aur panjikaran kaise karein, ye post me hai.","MP Sambal Yojana","How to do worker card, benefits and registration is in this post.",rakamHi,rakamEn),
"mp-samajik-suraksha-pension": faq("MP Samajik Suraksha Pension","Vriddha, vidhva aur divyang aavedan guide post me hai.","MP Social Security Pension","Elderly, widow and divyang application guide is in this post.",rakamHi,rakamEn),
"mp-ladli-laxmi-yojana": faq("MP Ladli Laxmi Yojana","Beti ke naam labh, form aur shartein post me hain.","MP Ladli Laxmi Yojana","Benefit in girl name, form and conditions are in this post.",rakamHi,rakamEn)
};
let src = fs.readFileSync("posts.js","utf8");
if (src.includes("SEO-FIX-RUN42")) throw new Error("run42 pehle se hai");
for (const id of Object.keys(F)) {
  if (!byId[id]) throw new Error("post nahi mili: "+id);
  if ((byId[id].meta?.seo?.hiFaq||[]).length) throw new Error("FAQ pehle se hai: "+id);
}
src += "\n/* SEO-FIX-RUN42 (28 Dec 2026): FAQ agla batch — bina-FAQ 25 posts par 3-3 FAQ hi+en. Tathya sirf post ke title/excerpt se. */\n" +
"(function () {\n  var F = " + JSON.stringify(F,null,2) + ";\n" +
"  window.SITE_POSTS.forEach(function (p) { if (!F[p.id]) return;\n" +
"    p.meta = p.meta || {}; p.meta.seo = p.meta.seo || {};\n" +
"    p.meta.seo.hiFaq = (p.meta.seo.hiFaq || []).concat(F[p.id].hi);\n" +
"    p.meta.seo.enFaq = (p.meta.seo.enFaq || []).concat(F[p.id].en); });\n})();\n";
fs.writeFileSync("posts.js",src);
for (const f of ["index.html","app.js"]) {
  let s = fs.readFileSync(f,"utf8");
  if (!s.includes("20261228-seo49")) throw new Error(f+" me seo49 nahi mila");
  s = s.replace(/20261228-seo49/g,"20261228-seo50");
  fs.writeFileSync(f,s);
}
let sm = fs.readFileSync("sitemap.xml","utf8");
for (const id of [...Object.keys(F),null]) {
  const loc = id ? "https://sarkarijaankari.vercel.app/post/"+id : "https://sarkarijaankari.vercel.app/";
  const re = new RegExp("(<loc>"+loc.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"</loc>\\s*<lastmod>)[^<]+(</lastmod>)");
  if (!re.test(sm)) throw new Error("sitemap me URL nahi: "+loc);
  sm = sm.replace(re,"$12026-12-28$2");
}
fs.writeFileSync("sitemap.xml",sm);
console.log("FAQ joda:",Object.keys(F).length,"posts; cache 20261228-seo50; sitemap lastmod 2026-12-28");
