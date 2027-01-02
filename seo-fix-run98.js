/* SEO Run 98 (2 Jan 2027): sabse chhoti meta description (129-132 akshar)
   wali 25 post ka excerpt hi+en aur meta description keyword-first
   140-155 akshar me. Tathya sirf post ke title/excerpt se, figure invent nahi.
   Idempotent. Deploy nahi — 19:00 batch ke liye pending. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const MARKER = "Run 98 short meta fix (2 Jan 2027)";
// [category, hi, en]
const DATA = {
 "voter-id-form-6b-aadhaar-link-swayam": ["documents", "Voter ID Form 6B Aadhaar link: voter apna Aadhaar number swayam jodkar satyapan kaise kare, ye anivarya hai ya vaikalpik, online tarika jaanein.", "Voter ID Form 6B Aadhaar linking: how a voter can voluntarily link Aadhaar for verification, whether it is mandatory or optional, and the online method."],
 "aay-praman-patra-validity-renewal-up": ["documents", "Aay praman patra validity UP: income certificate kitne samay tak maanya rehta hai aur scholarship ya yojana ke liye naya kab banwayein, jaanein.", "Income certificate validity in UP: how long an aay praman patra stays valid and when to make a fresh one for a scholarship or scheme application."],
 "debit-card-transaction-limit-badalna": ["finance", "Debit card limit badalna: ATM aur online kharch seema kam-zyada karne se suraksha aur suvidha banti hai; app aur net banking se tarika jaanein.", "Change debit card transaction limit: raising or lowering ATM and online spending limits improves safety and convenience; learn the app and net banking method."],
 "aadhaar-seva-kendra-najdeeki-khojein": ["documents", "Aadhaar seva kendra najdeeki khojein: mobile update ya biometric kaam ke liye adhikrit kendra chunein, UIDAI par khojna aur samay jaanchna seekhein.", "Find a nearby Aadhaar seva kendra: choose an authorised centre for mobile update or biometric work, and learn how to search and check timings on UIDAI."],
 "pan-card-photo-signature-badalna": ["documents", "PAN card photo signature badalna: photo dhundli hai ya signature badal gaya hai to sudhaar aavedan me nayi photo aur signature kaise lagayein.", "Change PAN card photo and signature: if the photo is blurred or the signature has changed, learn how to add a new photo and signature in the correction form."],
 "upsc-prelims-csat-qualifying-guide": ["naukri", "UPSC Prelims CSAT qualifying guide: qualifying paper kaise pass karein, aam galti kahan hoti hai aur taiyaari me kin baaton par dhyaan dein, jaanein.", "UPSC Prelims CSAT qualifying guide: how to pass the qualifying paper, where candidates commonly go wrong and what to focus on during preparation."],
 "upsc-nda-ssb-interview-guide": ["naukri", "NDA SSB interview guide: screening, GTO aur psychology test me kya hota hai, har charan ki taiyaari kaise karein aur aam galtiyan kaise bachaayein.", "NDA SSB interview guide: what happens in screening, GTO and psychology tests, how to prepare for each stage and how to avoid common mistakes."],
 "nsc-girvi-loan-suraksha": ["finance", "NSC girvi rakhkar loan: ye sarkari bachat pramaandpatra bank me suraksha rakhkar loan kaise dilata hai, shartein aur savdhani pehle samjhein.", "Loan against NSC: how this government savings certificate works as security at a bank for a loan, and the conditions and precautions to understand first."],
 "itr-e-verify-kaise-karein": ["finance", "ITR e-verify kaise karein: return bharne ke baad ka zaroori kadam, bina satyapan return adhoora kyun rehta hai aur satyapan ke tarike jaanein.", "How to e-verify ITR: the essential step after filing the return, why an unverified return stays incomplete and the available verification methods."],
 "gst-composition-scheme-samjhein": ["finance", "GST composition scheme samjhein: chhote vyapari ke liye saral vikalp, jisme seemit dar se kar aur kam return ki suvidha milti hai, shartein jaanein.", "Understand the GST composition scheme: a simpler option for small traders with tax at a limited rate and fewer returns; learn the conditions carefully."],
 "dap-vikalp-npk-complex-khaad-chunav": ["kisan", "DAP vikalp NPK khaad chunav: DAP na mile to kaun si khaad chunein, fasal ke hisab se poshak tatva ka santulan aur galat chunav ka nuksan samjhein.", "DAP alternative NPK fertiliser choice: which fertiliser to pick when DAP is unavailable, nutrient balance by crop and the loss from a wrong choice."],
 "pm-awas-geotag-photo-upload-niyam": ["yojana", "PM Awas geo-tag photo upload niyam: nirman star ki photo kaise li jati hai, kist se iska sambandh aur photo aswikar hone ki aam wajah jaanein.", "PM Awas geo-tag photo upload rules: how construction-stage photos are taken, their link with instalments and common reasons a photo gets rejected."],
 "pm-surya-ghar-net-metering-aavedan": ["yojana", "PM Surya Ghar net metering aavedan: solar lagne ke baad meter kaise badalta hai, bijli bill me samayojan aur aavedan ki prakriya yahan jaanein.", "PM Surya Ghar net metering application: how the meter changes after solar installation, bill adjustment and the application process explained simply."],
 "passport-me-spouse-naam-jodna": ["documents", "Passport me spouse naam jodna: shadi ke baad pati ya patni ka naam jodne ke liye re-issue aavedan ka tarika aur vivah praman patra ki bhoomika.", "Add spouse name in passport: after marriage, learn the re-issue application method to add a husband or wife name and the role of the marriage certificate."],
 "psu-interview-tips-ongc-ntpc-bhel-guide": ["naukri", "PSU interview tips guide: ONGC, NTPC aur BHEL interview me kya poochha jata hai, takneeki aur vyaktigat taiyaari kaise karein, yahan jaanein.", "PSU interview tips guide: what is asked in ONGC, NTPC and BHEL interviews and how to prepare for the technical and personal rounds, explained here."],
 "atal-pension-pati-patni-nominee": ["finance", "Atal Pension pati-patni aur nominee adhikar: khatedhar ke baad pension kise milti hai, nominee kaise darj karein aur parivar suraksha samjhein.", "Atal Pension spouse and nominee rights: who receives the pension after the account holder, how to register a nominee and how family protection works."],
 "kcc-rupay-card-activate-pin": ["kisan", "KCC RuPay card activate aur PIN set: naya Kisan Credit Card milne par card chalu karke paisa nikalne ka tarika aur PIN suraksha ki savdhani.", "Activate KCC RuPay card and set PIN: after receiving a new Kisan Credit Card, learn how to activate it, withdraw money and keep the PIN safe."],
 "enam-vyapari-trader-registration": ["kisan", "eNAM vyapari trader registration: mandi trader licence aur online boli me hissa lene ke liye panjikaran, dastavej aur prakriya yahan samjhein.", "eNAM trader registration: understand registration, documents and process for a mandi trader licence and taking part in online bidding on the portal."],
 "solar-pump-rakhrakhav-panel-saaf-battery": ["kisan", "Solar pump rakhrakhav: panel saaf rakhna, battery dekhbhal aur pump lambaa chalane ke tarike, taaki sinchai ke samay machine band na pade, jaanein.", "Solar pump maintenance: cleaning panels, battery care and ways to make the pump last longer so the machine does not stop during irrigation time."],
 "ujjwala-ekyc-biometric-verification": ["yojana", "Ujjwala eKYC biometric verification: agency par angutha kyun lagwaya jata hai, eKYC na ho to refill par asar aur prakriya poori karne ka tarika.", "Ujjwala eKYC biometric verification: why a thumb impression is taken at the agency, the effect on refill if eKYC is pending and how to complete it."],
 "jan-aushadhi-dawai-list-price-check": ["yojana", "Jan Aushadhi dawai list price check: generic dawai ka daam kaise dekhein, najdeeki kendra par uplabdhata jaanchein aur bachat ka hisab samjhein.", "Jan Aushadhi medicine list price check: how to see generic medicine prices, check availability at a nearby kendra and understand the saving."],
 "jaati-praman-patra-validity-kitne-saal": ["documents", "Jaati praman patra validity: caste certificate kitne saal chalta hai, rajya aur kaam ke hisab se antar aur purana certificate kab renew karein.", "Caste certificate validity: how many years a jaati praman patra stays valid, differences by state and purpose, and when to renew an old certificate."],
 "dl-naam-sudhaar-sarathi-online": ["documents", "DL naam sudhaar Sarathi online: driving licence me naam ki spelling galat hai to Sarathi portal se sudhaar aavedan aur zaroori dastavej jaanein.", "DL name correction on Sarathi online: if the name spelling on the driving licence is wrong, learn the correction application and documents needed."],
 "digilocker-me-marksheet-download": ["documents", "DigiLocker me marksheet download: board ki 10th aur 12th marksheet kaise khojein aur download karein, asal prati kho jane par ye kaise kaam aati hai.", "Download marksheet in DigiLocker: how to find and download board 10th and 12th marksheets, and how this helps if the original copy is lost."],
 "ssc-gd-medical-test-guide": ["naukri", "SSC GD medical test guide: aankh, kaan aur sharirik jaanch me kya hota hai, kis wajah se ummeedwar bahar hota hai aur pehle kya jaanch lein.", "SSC GD medical test guide: what happens in eye, ear and physical examination, reasons candidates get rejected and what to get checked beforehand."]
};
for (const [id, [cat, hi, en]] of Object.entries(DATA)) {
  if (hi.length < 140 || hi.length > 155) throw new Error(id + " hi length " + hi.length);
  if (en.length < 110 || en.length > 160) throw new Error(id + " en length " + en.length);
}
const flat = {};
for (const [id, [cat, hi, en]] of Object.entries(DATA)) flat[id] = [hi, en];
let meta = read("posts-meta.js");
if (!meta.includes(MARKER)) {
  meta += "\n/* " + MARKER + ": 25 short-meta post excerpt+description fix. */\n" +
    "(function () { var D = " + JSON.stringify(flat) + ";\n" +
    "  (window.SITE_POSTS || []).forEach(function (p) {\n" +
    "    if (D[p.id] && p.meta && p.meta.seo) { p.excerpt.hi = D[p.id][0]; p.excerpt.en = D[p.id][1]; p.meta.seo.description = D[p.id][0]; p.meta.modified = \"2027-01-02\"; }\n" +
    "  });\n})();\n";
  write("posts-meta.js", meta);
}
const byCat = {};
for (const [id, [cat]] of Object.entries(DATA)) (byCat[cat] = byCat[cat] || []).push(id);
for (const [cat, ids] of Object.entries(byCat)) {
  const f = "sitemap-" + cat + ".xml";
  let sm = read(f);
  for (const id of ids) {
    const re = new RegExp("(<loc>https://sarkarijaankari\\.vercel\\.app/post/" + id + "</loc>\\s*<lastmod>)[^<]+");
    if (!re.test(sm)) throw new Error(f + " me nahi: " + id);
    sm = sm.replace(re, "$12027-01-02");
  }
  write(f, sm);
}
for (const f of ["index.html", "app.js"]) {
  const s = read(f);
  if (s.includes("seo106")) write(f, s.split("seo106").join("seo107"));
}
console.log("Run 98 done:", Object.keys(DATA).length, "posts", JSON.stringify(Object.fromEntries(Object.entries(byCat).map(([k, v]) => [k, v.length]))));
