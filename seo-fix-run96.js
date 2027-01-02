/* SEO Run 96 (2 Jan 2027): sabse chhoti meta description (125-127 akshar)
   wali 25 post ka excerpt hi+en aur meta description keyword-first
   140-155 akshar me. Tathya sirf post ke title/excerpt se, figure invent nahi.
   Idempotent. Deploy nahi — 19:00 batch ke liye pending. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const MARKER = "Run 96 short meta fix (2 Jan 2027)";
// [category, hi, en]
const DATA = {
 "pmkvy-rpl-purana-hunar-praman": ["yojana", "PMKVY RPL purana hunar praman: saalon se kaam kar rahe hain par certificate nahi hai to bina course kiye hunar mulyankan se praman kaise milega, jaanein.", "PMKVY RPL certificate for existing skills: working for years without a certificate? Learn how skill assessment under RPL can certify your experience."],
 "abha-id-mobile-number-badalna": ["yojana", "ABHA ID mobile number badalna: number badal jaane par ABHA khate me login aur OTP ki dikkat aati hai; naya number jodkar health record pahunch banayein.", "Change the mobile number in ABHA ID: a changed number causes login and OTP trouble; add the new number to keep access to your health record safe."],
 "eshram-card-naam-pata-sudhar": ["yojana", "e-Shram card naam pata sudhar: card me naam, pata ya vyavasay galat ho to yojanaon me milan ki dikkat aati hai; portal ya CSC se jaankari theek karein.", "Correct name and address on the e-Shram card: wrong name, address or occupation causes matching problems in schemes; fix details via portal or CSC."],
 "passport-address-change-reissue-aavedan": ["documents", "Passport address change re-issue aavedan: ghar badalne par passport me naya pata darj karana kab zaroori hai aur police verification dobara kyun hota hai.", "Passport address change through re-issue: after moving home, learn when updating the passport address is needed and why police verification is done again."],
 "abha-address-abha-number-antar": ["documents", "ABHA address aur ABHA number antar: dono ek nahi hain; aspatal me health record jodne ke liye kaun si pehchan kab deni hai, aasan bhasha me samjhein.", "Difference between ABHA address and ABHA number: they are not the same; learn which identity to share at a hospital for linking your health record."],
 "pan-card-verify-asli-naam-check": ["documents", "PAN card verify naam check: len-den se pehle PAN number se darj naam ka milan karne se galat bhugtan aur TDS samasya bachti hai; satyapan ki seema jaanein.", "Verify a PAN card name: matching the name against the PAN number before a transaction prevents wrong payments and TDS issues; know verification limits."],
 "mudra-loan-reject-wajah": ["finance", "Mudra loan reject kyun hota hai: kamzor credit, adhura project, purana bakaaya ya dastavej antar aam wajah hain; dobara aavedan se pehle sudharein.", "Why a Mudra loan gets rejected: weak credit history, incomplete project details, old dues or document mismatch are common reasons; fix them before reapplying."],
 "pm-awas-dusri-kist-shartein-nirman-star": ["yojana", "PM Awas dusri kist ki shartein: pehli kist ke baad nirman star poora kiye bina agli kist aage nahi badhti; kitna nirman aur satyapan chahiye, jaanein.", "PM Awas second instalment conditions: after the first instalment, the next does not move without completing the construction stage; learn what is checked."],
 "mgnrega-muster-roll-naam-check": ["yojana", "MGNREGA muster roll naam check: mazdoori haziri ke aadhar par banti hai, isliye naam aur din sahi hona zaroori hai; haziri galat ho to sudhar kaise ho.", "Check your name in the MGNREGA muster roll: wages depend on attendance, so name and days must be correct; learn how to correct wrong attendance in time."],
 "mgnrega-bina-kaam-berozgari-bhatta-niyam": ["yojana", "MGNREGA berozgari bhatta niyam: kaam maangne ke baad bhi rozgar na mile to bhatte ka pravdhan hai; iske liye kaam maang ka likhit saboot sabse zaroori hai.", "MGNREGA unemployment allowance rules: if work is not given after demand, an allowance provision exists; written proof of work demand is most essential."],
 "pm-svanidhi-vendor-certificate-nagar-nigam": ["yojana", "PM SVANidhi vendor certificate: rehdi-patri vikreta ke liye pehchan praman rin aur labh ki neenv hai; nagar nikay sarvekshan se praman kaise milega.", "PM SVANidhi vendor certificate: identity proof is the foundation for loans and benefits for street vendors; learn how the municipal survey helps get it."],
 "aadhaar-offline-ekyc-xml-paperless": ["documents", "Aadhaar offline eKYC XML paperless: bina Aadhaar number diye XML file aur share code se pehchan satyapit hoti hai; file kahan banti hai aur kise dein.", "Aadhaar offline eKYC XML: identity is verified through an XML file and share code without sharing the number; see where it is made and whom to share it with."],
 "bocw-card-renewal-up-shramik": ["documents", "BOCW card renewal UP: nirman shramik panjikaran samay par renew na ho to yojana labh ruk sakta hai; navinikaran prakriya aur kagaz bhi jaanein.", "BOCW card renewal in UP: if construction worker registration is not renewed on time, scheme benefits can stop; learn the renewal process and papers needed."],
 "eshram-nominee-parivar-vivaran-update": ["documents", "e-Shram nominee update parivar vivaran: panjikaran me parivar aur nominee vivaran sahi rakhne se labh ke samay pareshaani nahi hoti; tarika jaanein.", "Update e-Shram nominee and family details: keeping family and nominee information correct avoids trouble at benefit time; learn how to make the change."],
 "pan-card-aadhaar-otp-ekyc-apply": ["documents", "PAN card Aadhaar OTP eKYC apply: bina kagaz bheje paperless aavedan kaise karein, ye suvidha kise milti hai aur aavedan ke samay kya dhyaan dein, jaanein.", "Apply for a PAN card with Aadhaar OTP eKYC: learn the paperless application without sending documents, who can use this facility and what to keep in mind."],
 "voter-id-form-6-naya-naam-jodna": ["documents", "Voter ID Form 6 naya naam jodna: 18 saal pure ho gaye hain to matdata soochi me naam jodne ke liye Form 6 kaise bharein; dastavej aur tarika jaanein.", "Add a new name with Voter ID Form 6: turned 18? Learn how to fill Form 6 to join the voter list, the documents needed and the application process."],
 "cibil-hard-inquiry-asar": ["finance", "CIBIL hard inquiry ka asar: baar-baar loan aavedan se credit score kyun girta hai aur apni CIBIL report me inquiry kaise jaanchein, samjhein.", "CIBIL hard inquiry impact: why repeated loan applications lower your credit score and how to check hard inquiries in your own CIBIL report, explained."],
 "upi-pin-suraksha-galtiyan": ["finance", "UPI PIN suraksha galtiyan: paisa paane ke liye UPI PIN kabhi nahi dalna padta; ye aam galtiyan bank khata khali kar sakti hain, savdhani zaroor jaanein.", "UPI PIN safety mistakes: you never enter a UPI PIN to receive money; learn the common mistakes that can empty your bank account and how to stay safe."],
 "up-gehu-kharid-panjikaran-msp": ["kisan", "UP gehu kharid panjikaran MSP par bechne ke liye: UP ke gehu utpadak kisan ke liye registration tarika, dastavej aur savdhani Hindi me jaanein.", "UP wheat procurement registration for MSP sale: wheat farmers in UP can learn the registration process, documents needed and cautions in simple words."],
 "ujjwala-gas-suraksha-insurance-claim": ["yojana", "Ujjwala gas suraksha bima claim: LPG durghatna par gas company ki bima vyavastha se madad kaise milegi; samay par suchna aur dastavej kyun zaroori hain.", "Ujjwala LPG safety insurance claim: learn how help is available through the gas company's insurance after an accident and why timely intimation matters."],
 "pm-surya-ghar-loan-bank-aavedan": ["yojana", "PM Surya Ghar loan bank aavedan: solar ki laagat ek saath dena mushkil ho to bank rin ka vikalp dekhein; shartein, byaj aur kist ka likhit vivaran lein.", "PM Surya Ghar bank loan application: if paying the solar cost at once is hard, explore a bank loan; take written terms, interest and instalment details."],
 "pmkvy-naukri-placement-sahayata": ["yojana", "PMKVY naukri placement sahayata: maksad sirf certificate nahi, rozgar se jodna bhi hai; training centre, rozgar mela aur portal se mauke kaise khojein.", "PMKVY job placement support: the aim is not only a certificate but also employment; learn how training centres, job fairs and portals can bring opportunities."],
 "ration-card-mukhiya-badalna-up-aavedan": ["documents", "Ration card mukhiya badalna UP aavedan: mukhiya ki mrityu ya parivarik badlav par naya mukhiya darj karana zaroori hai; aavedan tarika aur kagaz jaanein.", "Change the head of family on a UP ration card: after the head's death or a family change, a new head must be recorded; learn the process and papers."],
 "cheque-book-request-online-bank-tarike": ["finance", "Cheque book request online bank tarike: cheque khatm hone par bank app, net banking, ATM ya shakha se nayi cheque book ghar kaise mangwayein, jaanein.", "Cheque book request online: when cheques run out, learn how to order a new cheque book at home through the bank app, net banking, ATM or branch safely."],
 "e-stamp-paper-online-kharidna-niyam": ["documents", "e-Stamp paper online kharidna niyam: samjhaute ke liye stamp paper lete samay nakli se kaise bachein, e-stamp satyapan kaise karein aur mulya kaise tay ho.", "Buy e-stamp paper online safely: avoid fake stamp paper for agreements, learn how to verify an e-stamp and how its value is decided before purchase."]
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
  if (s.includes("seo104")) write(f, s.split("seo104").join("seo105"));
}
console.log("Run 96 done:", Object.keys(DATA).length, "posts", JSON.stringify(Object.fromEntries(Object.entries(byCat).map(([k, v]) => [k, v.length]))));
