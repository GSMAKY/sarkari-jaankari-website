/* SEO Run 99 (2 Jan 2027): sabse chhoti meta description (132-133 akshar)
   wali 25 post ka excerpt hi+en aur meta description keyword-first
   140-155 akshar me. Tathya sirf post ke title/excerpt se, figure invent nahi.
   Idempotent. Deploy nahi — 19:00 batch ke liye pending. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const MARKER = "Run 99 short meta fix (2 Jan 2027)";
// [category, hi, en]
const DATA = {
 "epfo-passbook-download-check": ["finance", "EPFO passbook download aur check karein: karmchari aur niyokta ka hissa, byaaj aur kul jama kaise padhein, galti mile to sudhaar ke liye kya karein.", "EPFO passbook download and check: how to read employee and employer share, interest and total balance, and what to do if you find a mistake."],
 "itr-u-updated-return-samjhein": ["finance", "ITR-U updated return samjhein: kisi varsh return bharna chhoot gaya ho ya aay kam dikhayi gayi ho to updated return se sudhaar kaise karein, jaanein.", "Understand ITR-U updated return: if filing was missed for a year or income was shown less, learn how the updated return helps correct it properly."],
 "up-dhan-kharid-panjikaran-msp": ["kisan", "UP dhan kharid panjikaran: MSP par dhan bechne ke liye registration kaise karein, dhan utpadak kisan ke liye zaroori dastavej aur savdhani jaanein.", "UP paddy procurement registration: how to register to sell paddy at MSP, and the documents and precautions a paddy-growing farmer should know."],
 "nafed-dalhan-tilhan-msp-kharid-panjikaran": ["kisan", "NAFED dalhan tilhan kharid panjikaran: MSP par dalhan aur tilhan bechne ke liye registration, ugane wale kisan ke dastavej aur savdhani yahan jaanein.", "NAFED pulses and oilseeds procurement registration: how to register for selling at MSP, with documents and precautions for growing farmers."],
 "backyard-poultry-desi-murgi-sahayata": ["kisan", "Backyard poultry desi murgi palan sahayata: ghar pichhwade murgi palan se aay kaise badhayein, grameen mahila aur chhote parivar ke liye jaankari.", "Backyard poultry desi hen rearing support: how home-based poultry can add income, with guidance for rural women and small families explained."],
 "pm-awas-gramin-kist-status-fto-check": ["yojana", "PM Awas Gramin kist status FTO check: paisa khate me kab aayega ye kaise dekhein, kist atki ho to wajah aur aage ka kadam yahan samjhein aaram se.", "PM Awas Gramin instalment status FTO check: how to see when money will reach the account, and what to do if an instalment is stuck midway."],
 "pm-svanidhi-cashback-digital-payment": ["yojana", "PM SVANidhi cashback digital payment: UPI se len-den par cashback labh kaise milega, street vendor ke liye shartein aur aam galtiyan yahan jaanein.", "PM SVANidhi cashback on digital payment: how UPI transactions earn cashback benefit, with conditions and common mistakes for street vendors."],
 "pm-internship-stipend-bhugtan-status": ["yojana", "PM Internship stipend bhugtan status: mahina bhata khate me kaise aata hai, bhugtan me deri ho to sthiti kahan dekhein aur kya jaanch karein, jaanein.", "PM Internship stipend payment status: how the monthly stipend reaches the account, where to check status if payment is delayed and what to verify."],
 "abha-id-parivar-member-profile-jodna": ["yojana", "ABHA ID parivar member profile jodna: bachcho aur buzurgon ka health record ek jagah kaise rakhein, har sadasya ki profile banane ka tarika jaanein.", "Add family member profiles in ABHA ID: how to keep health records of children and elders together and create a profile for every member."],
 "pm-shram-yogi-maandhan-nominee-niyam": ["yojana", "PM Shram Yogi Maandhan nominee niyam: parivar ko pension kab aur kise milegi, nominee darj karne ka mahatva aur badlav ka tarika yahan samjhein.", "PM Shram Yogi Maandhan nominee rules: when and to whom family pension is paid, why registering a nominee matters and how to change it later."],
 "vivah-praman-patra-duplicate-copy-up": ["documents", "Vivah praman patra duplicate copy UP: marriage certificate kho jaye to panjikaran karyalaya se pramanit dusri prati kaise milegi, poora tarika jaanein.", "Duplicate marriage certificate copy in UP: if the certificate is lost, learn how to get a certified second copy from the registration office."],
 "voter-id-pvc-card-ghar-delivery-status": ["documents", "Voter ID PVC card ghar delivery status: EPIC card ghar kab aayega, delivery me deri ya galat pata ho to BLO se sampark ka kram yahan jaanein.", "Voter ID PVC card home delivery status: when the EPIC card reaches home, and the steps to contact the BLO if delivery is delayed or address is wrong."],
 "voter-id-form-7-naam-hatana": ["documents", "Voter ID Form 7 naam hatana: parivar ke sadasya ki mrityu ho gayi ho ya koi dusri jagah bas gaya ho to matdata soochi se naam kaise hatwayein.", "Voter ID Form 7 name removal: if a family member has died or someone has settled elsewhere, learn how to remove the name from the voter list."],
 "passport-naam-sudhaar-reissue": ["documents", "Passport naam sudhaar re-issue: naam ki spelling galat hai to re-issue aavedan se sudhaar kaise karein, kaun se dastavej lagein aur savdhani jaanein.", "Passport name correction re-issue: if the name spelling is wrong, learn how to correct it through re-issue, documents needed and precautions."],
 "naam-badalna-gazette-notification-process": ["documents", "Naam badalna gazette notification process: shapath patra, akhbaar vigyapan aur gazette notification se kanooni naam parivartan ka poora tarika jaanein.", "Name change gazette notification process: learn the full legal name change method through affidavit, newspaper advertisement and gazette notice."],
 "ssc-chsl-typing-test-speed-guide": ["naukri", "SSC CHSL typing test speed guide: LDC aur JSA ke liye typing speed kaise badhayein, abhyaas ka sahi tarika aur aam galtiyan yahan samjhein aaram se.", "SSC CHSL typing test speed guide: how to improve typing speed for LDC and JSA posts, the right practice method and common mistakes to avoid."],
 "esic-udc-typing-test-guide": ["naukri", "ESIC UDC typing test guide: computer typing test ki taiyaari kaise karein, speed aur shuddhta ka santulan aur dastavej jaanch ki taiyaari jaanein.", "ESIC UDC typing test guide: how to prepare for the computer typing test, balance speed with accuracy and get ready for document verification."],
 "epfo-ssa-typing-test-guide": ["naukri", "EPFO SSA typing test guide: Social Security Assistant skill test ki taiyaari, typing speed badhane ke tarike aur pariksha din ki savdhani jaanein.", "EPFO SSA typing test guide: preparation for the Social Security Assistant skill test, ways to raise typing speed and exam-day precautions."],
 "pm-kusum-component-a-solar-plant-bhoomi-lease": ["kisan", "PM KUSUM Component A solar plant bhoomi lease: banjar zameen par solar plant ke liye zameen lease par kaise dein, kisan ke liye shartein samjhein.", "PM KUSUM Component A solar plant land lease: how to lease barren land for a solar plant and understand the conditions that apply to farmers."],
 "alu-pyaz-bhandaran-storage-sahayata": ["kisan", "Alu pyaz bhandaran storage sahayata: storage banane par sahayata kaise milegi aur fasal ka nuksan kaise bachaayein, utpadak aur samooh ke liye jaankari.", "Potato onion storage support: how assistance is given for building storage and how to prevent crop loss, guidance for producers and groups."],
 "ayushman-dusre-rajya-me-ilaaj-portability": ["yojana", "Ayushman card se dusre rajya me ilaaj portability: ghar se door bhi muft ilaaj ka labh kaise milega, aspatal chunein aur card ka upyog samjhein.", "Ayushman card treatment in another state portability: how free treatment benefit works away from home, choosing a hospital and using the card."],
 "ayushman-card-parivar-member-jodna": ["yojana", "Ayushman card me parivar member jodna: naya sadasya kaise shamil hoga, naam chhoota ho to sudhaar ka tarika aur zaroori dastavej yahan jaanein.", "Add a family member in Ayushman card: how a new member gets included, the correction method if a name is missing and documents required."],
 "pm-surya-ghar-bijli-bill-bachat-hisab": ["yojana", "PM Surya Ghar bijli bill bachat hisab: rooftop solar se bill kitna kam hoga ye kaise samjhein, khapat ke hisab se sahi aakaar chunna seekhein.", "PM Surya Ghar electricity bill saving calculation: understand how much rooftop solar can cut the bill and choose the right size for your usage."],
 "mgnrega-mazdoori-bhugtan-status-check": ["yojana", "MGNREGA mazdoori bhugtan status check: kaam ka paisa khate me kab aayega ye kaise dekhein, bhugtan atka ho to wajah aur shikayat ka tarika jaanein.", "MGNREGA wage payment status check: how to see when work payment will reach the account, and reasons and complaint method if payment is stuck."],
 "pmkvy-certificate-download-verify": ["yojana", "PMKVY certificate download aur verify: skill praman patra kaise nikalein aur uski satyata kaise jaanchein, certificate kho jaye to kya karein jaanein.", "PMKVY certificate download and verify: how to get the skill certificate and check its authenticity, and what to do if the certificate is lost."]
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
  if (s.includes("seo107")) write(f, s.split("seo107").join("seo108"));
}
console.log("Run 99 done:", Object.keys(DATA).length, "posts", JSON.stringify(Object.fromEntries(Object.entries(byCat).map(([k, v]) => [k, v.length]))));
