/* SEO Run 97 (2 Jan 2027): sabse chhoti meta description (127-129 akshar)
   wali 25 post ka excerpt hi+en aur meta description keyword-first
   140-155 akshar me. Tathya sirf post ke title/excerpt se, figure invent nahi.
   Idempotent. Deploy nahi — 19:00 batch ke liye pending. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const MARKER = "Run 97 short meta fix (2 Jan 2027)";
// [category, hi, en]
const DATA = {
 "antyodaya-ration-card-patrata-aavedan-up": ["documents", "Antyodaya ration card patrata UP: sabse garib parivaron ke liye ye card aam patra grihasti card se alag hai; chayan aur aavedan ka tarika jaanein.", "Antyodaya ration card eligibility in UP: this card for the poorest families differs from the general household card; learn selection and how to apply."],
 "gstin-verify-asli-vyapari-check": ["documents", "GSTIN verify asli vyapari check: badi kharid ya vyaparik len-den se pehle GST number ka satyapan farzi bill ka jokhim ghatata hai; tarika jaanein.", "Verify GSTIN before a big purchase or business deal: checking the GST number reduces fake-bill risk; learn the portal verification method step by step."],
 "bank-savings-current-account-antar-chunav": ["finance", "Savings aur current account antar: byaj, len-den seema aur shulk me farak samajhkar dukaan ya vyaktigat kaam ke liye sahi khata kaise chunein, jaanein.", "Savings vs current account difference: compare interest, transaction limits and charges to choose the right account for shop or personal use."],
 "aadhaar-qr-code-verify-kaise-karein": ["documents", "Aadhaar QR code verify kaise karein: card ka QR scan karke asli-nakli pehchan aur mAadhaar app se offline satyapan ka tarika aasan bhasha me jaanein.", "How to verify an Aadhaar QR code: scan the card QR to spot a fake and learn offline verification through the mAadhaar app in simple language."],
 "voter-id-photo-badalna-online": ["documents", "Voter ID photo badalna online: voter card par purani ya galat photo hai to Form 8 se nayi photo lagwane ka tarika aur zaroori kagaz yahan jaanein.", "Change voter ID photo online: if the voter card has an old or wrong photo, learn how Form 8 updates it and which documents are needed."],
 "ration-card-naam-hatana-up": ["documents", "Ration card naam hatana UP: sadasya ki mrityu ya beti ki shadi ke baad card se naam katwane ka aavedan, zaroori kagaz aur prakriya yahan jaanein.", "Remove a name from a UP ration card: after a member's death or a daughter's marriage, learn the application, documents and process in detail."],
 "mparivahan-me-virtual-dl-download": ["documents", "mParivahan virtual DL download: app me driving licence jodkar mobile me rakhein, taaki kagaz licence bhool jane par bhi pehchan dikhana aasan ho.", "Virtual DL in mParivahan: add and download your driving licence in the app so identity proof stays on your phone even if the paper licence is forgotten."],
 "sukanya-khata-default-revive": ["finance", "Sukanya khata default revive: nyoonatam jama chhootne par khata band jaisa ho jata hai; jurmana dekar dobara chalu karne ki prakriya samjhein.", "Revive a defaulted Sukanya account: missing the minimum deposit makes the account inactive; learn the penalty and process to restart it properly."],
 "gst-registration-radd-karna": ["finance", "GST registration radd karna: vyapar band ho jaye to raddikaran ki prakriya, antim return aur bakaaya ki jaanch pehle karna kyun zaroori hai, jaanein.", "Cancel GST registration: when business closes, learn the cancellation process and why the final return and dues check must be done first."],
 "kcc-purana-karz-npa-samjhauta-savdhani": ["kisan", "KCC purana karz NPA samjhauta: bakaya badhne par bank se samjhauta karne se pehle shartein, likhit pushti aur credit asar samajhna kisan ke liye zaroori.", "KCC old loan NPA settlement: before settling dues with the bank, farmers must understand terms, written confirmation and the credit impact."],
 "rotavator-subsidy-aavedan-yantra": ["kisan", "Rotavator subsidy aavedan: krishi yantra anudan ke liye patra kisan, aavedan ka samay, kharid se pehle ki manjuri aur dastavej ki jaankari jaanein.", "Rotavator subsidy application: learn eligible farmers, application timing, approval before purchase and documents needed for the farm machinery grant."],
 "power-weeder-subsidy-chhoti-machine": ["kisan", "Power weeder subsidy: chhoti kheti me nirai machine par anudan chahiye to patra kisan, aavedan tarika aur kharid se pehle ki savdhani yahan jaanein.", "Power weeder subsidy: for a weeding machine grant on small farms, learn eligible farmers, the application method and precautions before buying."],
 "pm-awas-shahari-aavedan-dastavej-pmay-u": ["yojana", "PM Awas shahari aavedan dastavej PMAY-U: shahar me form bharne se pehle pehchan, aay aur nivaas se jude kaun se kagaz taiyar rakhein, jaanein.", "PM Awas urban application documents under PMAY-U: before filling the form in a city, learn which identity, income and residence papers to keep ready."],
 "niwas-praman-patra-validity-kitne-saal": ["documents", "Niwas praman patra validity: domicile certificate kitne saal chalta hai aur rajya badalne par naukri-pravesh me purana praman kab aswikar hota hai.", "Domicile certificate validity: how long a residence certificate stays valid and when an old domicile is rejected for jobs or admission after moving state."],
 "fastag-annual-pass-rajmarg-yatra": ["documents", "FASTag annual pass rajmarg yatra: niji gaadiyon ke liye ye pass kiske liye hai, kin toll par lagu hai aur sakriya karne se pehle kya jaanchein.", "FASTag annual pass for highway travel: who it suits for private vehicles, which tolls it covers and what to check before activating it."],
 "passport-jumbo-booklet-60-page-kiske-liye": ["documents", "Passport jumbo booklet 60 page: zyada yatra karne walon ke liye aam booklet se antar aur aavedan ke samay sahi vikalp chunne ki jaankari yahan jaanein.", "Passport jumbo booklet with 60 pages: how it differs from the normal booklet for frequent travellers and how to choose right while applying."],
 "bank-nominee-badalna-form-prakriya": ["finance", "Bank nominee badalna form prakriya: shadi, mrityu ya parivarik badlav ke baad khate me nominee change ya hatana aur nominee ke adhikar samjhein.", "Change a bank nominee: after marriage, death or family change, learn the form process to change or remove a nominee and what rights a nominee has."],
 "notary-attestation-dastavej-kab-chahiye": ["documents", "Notary attestation dastavej kab chahiye: har kagaz par notary zaroori nahi; halafnama, prati satyapan aur mool dastavej ki maang ka antar samjhein.", "When is notary attestation needed: not every paper needs a notary; understand affidavits, copy attestation and demands for original documents."],
 "atal-pension-kist-miss-bounce": ["finance", "Atal Pension kist miss ya bounce: khate me paisa na ho to kist rukne ka asar, vilamb shulk aur pension khata chalu rakhne ka tarika yahan jaanein.", "Atal Pension instalment missed or bounced: learn the effect of a stopped instalment, late charges and how to keep the pension account active."],
 "up-ganna-panjikaran-e-ganna-parchi": ["kisan", "UP ganna panjikaran e-ganna parchi: ganna utpadak kisan calendar, parchi aur aapoorti ki jaankari kaise samjhe, taaki mill par pareshaani na ho.", "UP sugarcane registration and e-ganna slip: how cane farmers should read the calendar, slip and supply details to avoid trouble at the mill."],
 "ujjwala-bank-khata-badalna-subsidy": ["yojana", "Ujjwala bank khata badalna subsidy: purana khata band ho to subsidy atak sakti hai; agency aur bank dono jagah naya khata vivaran update karein.", "Change the bank account for Ujjwala subsidy: a closed account can stall the subsidy; update the new account details with both agency and bank."],
 "jal-jeevan-nal-connection-aavedan-panchayat": ["yojana", "Jal Jeevan nal connection aavedan: ghar tak nal ke liye panchayat me kya karein, kaun se kagaz lagein aur connection na mile to shikayat kahan karein.", "Jal Jeevan tap connection application: what to do at the panchayat for a household tap, which papers are needed and where to complain if delayed."],
 "mgnrega-job-card-banwana-aavedan": ["yojana", "MGNREGA job card banwana aavedan: gaon me rozgar ke liye job card pehli shart hai; gram panchayat me aavedan karein, card muft banta hai, jaanein.", "Apply for an MGNREGA job card: the job card is the first condition for village employment; apply at the gram panchayat and the card is free."],
 "eshram-card-mobile-number-update": ["yojana", "e-Shram card mobile number update: purana number band ho jaye to naya number jodna kyun zaroori hai aur portal ya CSC se sudhar ka tarika jaanein.", "Update the mobile number on the e-Shram card: why adding a new number matters when the old one stops, and how to correct it via portal or CSC."],
 "ration-card-ekyc-bachcho-ka-niyam": ["yojana", "Ration card eKYC bachcho ka niyam: chhote bachcho ki eKYC kaise hoti hai, ungli ke nishan na aaye to kya karein aur parivar ka ration kaise bache.", "Ration card eKYC rules for children: how small children's eKYC is done, what to do if fingerprints fail and how to protect the family's ration."]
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
  if (s.includes("seo105")) write(f, s.split("seo105").join("seo106"));
}
console.log("Run 97 done:", Object.keys(DATA).length, "posts", JSON.stringify(Object.fromEntries(Object.entries(byCat).map(([k, v]) => [k, v.length]))));
