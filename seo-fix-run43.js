// Run 43 (28 Dec 2026, 14:07 IST): FAQ agla batch — bina-FAQ agli 25 posts par 3-3 FAQ hi+en.
// Run 42 (seo50) + website-team (seo50-team1) live verify ho chuka; ye batch is run ke ek production deploy me jayega.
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
"mp-kanya-vivah-nikah-yojana": faq("MP Kanya Vivah Nikah Yojana","Samuhik vivah sahayata ke aavedan ki jaankari post me hai.","MP Kanya Vivah Nikah Yojana","Application for mass marriage assistance is explained in this post.",rakamHi,rakamEn),
"mp-deendayal-antyodaya-upchar": faq("MP Deendayal Antyodaya Upchar","Sarkari aspatal me muft ilaaj ki jaankari post me hai.","MP Deendayal Antyodaya Upchar","Free treatment in government hospital is explained in this post.",rakamHi,rakamEn),
"mp-mukhyamantri-awas-mission": faq("MP Mukhyamantri Awas Mission","Ghar sahayata ki sthiti jaanne ki jaankari post me hai.","MP Mukhyamantri Awas Mission","How to know house assistance status is in this post.",rakamHi,rakamEn),
"mp-kisan-kalyan-yojana": faq("MP Kisan Kalyan Yojana","Kisan ko kist, status aur yogyata ki jaankari post me hai.","MP Kisan Kalyan Yojana","Instalment, status and eligibility for farmers are in this post.",rakamHi,rakamEn),
"mp-bhavantar-bhugtan-yojana": faq("MP Bhavantar Bhugtan Yojana","Yojana ki sthiti aur aavedan kab khulta hai, ye post me hai.","MP Bhavantar Bhugtan Yojana","Scheme status and when application opens are in this post.",rakamHi,rakamEn),
"mp-e-krishi-yantra-anudan": faq("MP e Krishi Yantra Anudan","Machine subsidy form kaise bharein, ye post me hai.","MP e Krishi Yantra Anudan","How to fill machine subsidy form is in this post.",rakamHi,rakamEn),
"mp-samagra-id": faq("MP Samagra ID","Parivar ID, eKYC aur sudhar guide post me hai.","MP Samagra ID","Family ID, eKYC and correction guide is in this post.",["Sudhar kaise karein?","Naam ya jaankari sudhar ka tarika post me hai."],["How do I correct details?","The method to correct name or details is in this post."]),
"mp-ration-card-patrata-parchi": faq("MP Ration Card Patrata Parchi","Naam jodna, eKYC aur sudhar ki jaankari post me hai.","MP Ration Card Patrata Parchi","Name addition, eKYC and correction details are in this post.",["Naam kaise jodein?","Parivar me naam jodne ka tarika post me hai."],["How do I add a name?","The method to add a family name is in this post."]),
"mp-aay-jaati-niwas-praman-patra": faq("MP Aay Jaati Niwas Praman Patra","Online aavedan kaise karein, ye post me hai.","MP Income Caste Residence Certificate","How to apply online is in this post.",["Kaun-kaun se praman patra bante hain?","Aay, jaati aur niwas — teeno praman patra ki jaankari post me hai."],["Which certificates are made?","Income, caste and residence — all three are explained in this post."]),
"mp-bhu-abhilekh-khasra-khatauni": faq("MP Bhu Abhilekh","Khasra khatauni nakal online kaise nikalein, ye post me hai.","MP Bhu Abhilekh","How to get khasra khatauni copy online is in this post.",["Nakal kahan se nikalein?","Online nakal nikaalne ka tarika post me hai."],["Where do I get the copy?","The method to get the copy online is in this post."]),
"mp-udyam-kranti-yojana": faq("MP Udyam Kranti Yojana","Karobar loan par byaj sahayata guide post me hai.","MP Udyam Kranti Yojana","Interest assistance guide on business loan is in this post.",rakamHi,rakamEn),
"rajasthan-maa-chiranjeevi-yojana": faq("Rajasthan MAA Chiranjeevi Yojana","25 lakh tak muft cashless ilaaj aur Jan Aadhaar health card ki jaankari post me hai.","Rajasthan MAA Chiranjeevi Yojana","Free cashless treatment up to 25 lakh and Jan Aadhaar health card details are in this post.",rakamHi,rakamEn),
"rajasthan-rghs-card": faq("Rajasthan RGHS Card","Sarkari karmchari aur pensioner ko cashless ilaaj, e-card download aur hospital list ki jaankari post me hai.","Rajasthan RGHS Card","Cashless treatment for government employees and pensioners, e-card download and hospital list are in this post.",["E-card kaise download karein?","E-card download ka tarika post me hai."],["How do I download e-card?","The method to download e-card is in this post."]),
"rajasthan-lado-protsahan-yojana": faq("Rajasthan Lado Protsahan Yojana","Beti ko 1.5 lakh rupaye 7 kiston me kaise milte hain, ye post me hai.","Rajasthan Lado Protsahan Yojana","How a girl gets 1.5 lakh rupees in 7 instalments is in this post.",rakamHi,rakamEn),
"rajasthan-mukhyamantri-kisan-samman-nidhi": faq("Rajasthan Kisan Samman Nidhi","PM Kisan ke upar 3000 rupaye extra, status check aur eKYC ki jaankari post me hai.","Rajasthan Kisan Samman Nidhi","Extra 3000 rupees over PM Kisan, status check and eKYC details are in this post.",rakamHi,rakamEn),
"rajasthan-vridhjan-samman-pension": faq("Rajasthan Vridhjan Pension","Budhape me 1350 rupaye mahina pension, RajSSP status aur eMitra aavedan ki jaankari post me hai.","Rajasthan Vridhjan Pension","1350 rupees monthly pension in old age, RajSSP status and eMitra application are in this post.",rakamHi,rakamEn),
"rajasthan-ekal-nari-samman-pension": faq("Rajasthan Ekal Nari Pension","Vidhwa mahila ko mahina pension aur RajSSP aavedan ki jaankari post me hai.","Rajasthan Ekal Nari Pension","Monthly pension for widowed women and RajSSP application are in this post.",rakamHi,rakamEn),
"rajasthan-vishesh-yogyajan-pension": faq("Rajasthan Divyang Pension","Mahina pension, UDID card, RajSSP aavedan aur status ki jaankari post me hai.","Rajasthan Divyang Pension","Monthly pension, UDID card, RajSSP application and status are in this post.",rakamHi,rakamEn),
"rajasthan-nishulk-bijli-yojana": faq("Rajasthan Nishulk Bijli Yojana","100 unit muft bijli aur bill zero kab hota hai, ye post me hai.","Rajasthan Nishulk Bijli Yojana","100 units free electricity and when bill becomes zero are in this post.",rakamHi,rakamEn),
"rajasthan-rasoi-gas-subsidy": faq("Rajasthan Rasoi Gas Subsidy","450 rupaye me LPG cylinder, Jan Aadhaar seeding aur subsidy DBT status ki jaankari post me hai.","Rajasthan Rasoi Gas Subsidy","LPG cylinder at 450 rupees, Jan Aadhaar seeding and subsidy DBT status are in this post.",rakamHi,rakamEn),
"rajasthan-jan-aadhaar-card": faq("Rajasthan Jan Aadhaar Card","Naya enrolment, naam jodna, e-card download aur status check ki jaankari post me hai.","Rajasthan Jan Aadhaar Card","New enrolment, name addition, e-card download and status check are in this post.",["E-card kaise download karein?","E-card download ka tarika post me hai."],["How do I download e-card?","The method to download e-card is in this post."]),
"rajasthan-post-matric-scholarship": faq("Rajasthan Post Matric Scholarship","SJMS portal par form, yogyata, dastavej aur status ki jaankari post me hai.","Rajasthan Post Matric Scholarship","Form on SJMS portal, eligibility, documents and status are in this post.",["Status kahan dekhein?","Status dekhne ka tarika post me hai; taaza tareekh official portal se pakki karein."],["Where do I see status?","The method to see status is in this post; confirm latest dates from official portal."]),
"rajasthan-anuprati-coaching-yojana": faq("Rajasthan Anuprati Coaching Yojana","Muft coaching aur 40000 rupaye bhatta, NEET JEE RAS taiyari ke form ki jaankari post me hai.","Rajasthan Anuprati Coaching Yojana","Free coaching and 40000 rupees allowance, form for NEET JEE RAS preparation are in this post.",rakamHi,rakamEn),
"rajasthan-palanhar-yojana": faq("Rajasthan Palanhar Yojana","Anath aur zarooratmand bachche ko 2500 rupaye mahina tak sahayata, navinikaran aur status ki jaankari post me hai.","Rajasthan Palanhar Yojana","Assistance up to 2500 rupees a month for orphan and needy children, renewal and status are in this post.",rakamHi,rakamEn),
"rajasthan-patwari-bharti": faq("Rajasthan Patwari Bharti","RSSB form, yogyata, CET score ka kaam aur chayan prakriya ki jaankari post me hai.","Rajasthan Patwari Recruitment","RSSB form, eligibility, role of CET score and selection process are in this post.",bhartiHi,bhartiEn)
};
let src = fs.readFileSync("posts.js","utf8");
if (src.includes("SEO-FIX-RUN43")) throw new Error("run43 pehle se hai");
for (const id of Object.keys(F)) {
  if (!byId[id]) throw new Error("post nahi mili: "+id);
  if ((byId[id].meta?.seo?.hiFaq||[]).length) throw new Error("FAQ pehle se hai: "+id);
}
src += "\n/* SEO-FIX-RUN43 (28 Dec 2026): FAQ agla batch — bina-FAQ 25 posts par 3-3 FAQ hi+en. Tathya sirf post ke title/excerpt se. */\n" +
"(function () {\n  var F = " + JSON.stringify(F,null,2) + ";\n" +
"  window.SITE_POSTS.forEach(function (p) { if (!F[p.id]) return;\n" +
"    p.meta = p.meta || {}; p.meta.seo = p.meta.seo || {};\n" +
"    p.meta.seo.hiFaq = (p.meta.seo.hiFaq || []).concat(F[p.id].hi);\n" +
"    p.meta.seo.enFaq = (p.meta.seo.enFaq || []).concat(F[p.id].en); });\n})();\n";
fs.writeFileSync("posts.js",src);
for (const f of ["index.html","app.js"]) {
  let s = fs.readFileSync(f,"utf8");
  if (!s.includes("20261228-seo50-team1")) throw new Error(f+" me seo50-team1 nahi mila");
  s = s.replace(/20261228-seo50-team1/g,"20261228-seo51");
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
console.log("FAQ joda:",Object.keys(F).length,"posts; cache 20261228-seo51; sitemap lastmod 2026-12-28");
