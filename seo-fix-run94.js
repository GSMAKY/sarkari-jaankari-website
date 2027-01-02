/* SEO Run 94 (1 Jan 2027): 119-123 akshar wali sabse chhoti meta
   description ki 25 post ka excerpt hi+en aur meta description keyword-first
   125-155 akshar me. Tathya sirf post ke title/excerpt se, figure invent nahi.
   Idempotent. Deploy nahi — 19:00 batch ke liye pending. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const MARKER = "Run 94 short meta fix (1 Jan 2027)";
// [category, hi, en]
const DATA = {
 "baccho-ka-passport-minor-apply": ["documents", "Baccho ka passport minor apply: chhote bacche ka passport banwane ka aavedan, mata-pita ke dastavej aur appointment par bacche ko le jaane ki jaankari.", "Minor passport for children: how to apply for a small child's passport, parents' documents needed and taking the child to the appointment."],
 "ration-card-bantwara-alag-card-up": ["documents", "Ration card bantwara alag card UP: bhaiyon ka parivar alag ho gaya hai to ration card bantwara karke alag card kaise banwayein, UP prakriya jaanein.", "Ration card split for a separate card in UP: if brothers' families have separated, learn the UP process and documents to get a separate card."],
 "digilocker-me-dl-rc-add-kaise-karein": ["documents", "DigiLocker me DL aur RC add kaise karein: driving licence aur gaadi ki RC mobile me jodein, taaki kagaz ghar bhool jane par bhi digital copy dikha sakein.", "Add DL and RC in DigiLocker: link your driving licence and vehicle RC in the mobile app so digital copies work even if papers are left at home."],
 "vivah-praman-patra-sudhar-up": ["documents", "Vivah praman patra sudhar UP: marriage certificate me naam ya vivah tithi galat hai to sudhaar ke liye kahan aavedan karein, dastavej kya lagein.", "Marriage certificate correction in UP: if the name or marriage date is wrong, learn where to apply for correction and which documents are needed."],
 "up-edistrict-praman-patra-verify-kaise-karein": ["documents", "UP eDistrict praman patra verify kaise karein: aay, jaati ya niwas praman patra asli hai ya nakli, portal par praman patra number se khud jaanch karein.", "Verify certificates on UP eDistrict: check whether an income, caste or domicile certificate is genuine using its certificate number on the portal."],
 "ration-card-naam-hatana-mrityu-shadi": ["yojana", "Ration card naam hatana: sadasya ki mrityu ya beti ki shadi ke baad naam nikalne se record sahi rehta hai; saboot ke saath aavedan karein.", "Remove a name from the ration card: after a member's death or a daughter's marriage, deleting the name keeps records correct; apply with proof."],
 "rc-me-naam-sudhaar-vahan-portal": ["documents", "RC me naam sudhaar Vahan portal se: gaadi ki RC me malik ke naam ki spelling galat hai to online sudhaar ka aavedan aur dastavej jaanein.", "Correct the name in vehicle RC via Vahan portal: if the owner's name spelling is wrong, learn the online correction application and documents."],
 "passport-appointment-reschedule-cancel": ["documents", "Passport appointment reschedule ya cancel: appointment wale din kaam pad gaya hai to tariq aage kaise badhayein ya appointment radd karein, jaanein.", "Reschedule or cancel a passport appointment: if work comes up on the appointment day, learn how to shift the date or cancel it, step by step."],
 "esic-ashrit-parivar-jodna": ["finance", "ESIC me ashrit parivar jodna: ilaaj ka labh karmchari ke saath patni, bachcho aur mata-pita ko bhi mil sakta hai, basharte vivaran ESIC record me darj ho.", "Add dependent family in ESIC: medical benefit can extend to the spouse, children and parents if their details are recorded in the ESIC record."],
 "mgnrega-job-card-banwana-aavedan": ["yojana", "MGNREGA job card banwana: gaon me rozgar ke liye job card pehli shart hai; gram panchayat me aavedan karein, card muft banta hai.", "Get an MGNREGA job card: the card is the first condition for rural employment; apply at the gram panchayat, adult family members are listed, it is free."],
 "minor-bank-account-kholna-dastavej": ["finance", "Minor bank account kholna: bacche ke naam bachat khata kholne me abhibhavak ki bhumika, zaroori dastavej aur vayask hone par khata badlav samjhein.", "Open a minor bank account: understand the guardian's role, documents needed and how the account changes when the child becomes an adult."],
 "tan-number-apply-kiske-liye-zaroori": ["documents", "TAN number apply kiske liye zaroori: PAN aur TAN alag hain; vyapar ya sanstha ko TDS ke liye TAN kyun chahiye, aavedan tarika jaanein.", "Who needs a TAN number: PAN and TAN are different; learn why a business or institution needs TAN to deduct TDS and the official application route."],
 "duplicate-pan-surrender-kaise-karein": ["documents", "Duplicate PAN surrender kaise karein: galti se do PAN card ban gaye hain to ek ko surrender karke band kaise karein, aavedan kahan karein.", "Surrender a duplicate PAN: if two PAN cards were made by mistake, learn how to surrender and close one, why it matters and where to apply."],
 "nsc-girvi-loan-suraksha": ["finance", "NSC girvi rakhkar loan: ye sarkari bachat pramaandpatra hai, isliye bank me suraksha rakhkar loan mil sakta hai; shartein jaanein.", "Loan against NSC: the National Savings Certificate is a government savings certificate, so it can be pledged with a bank as security for a loan."],
 "abha-card-delete-band-karna-niyam": ["documents", "ABHA account delete ya band karna: health ID band karne ka asar jude record aur anumati par kya padta hai; band karne se pehle vikalp samjhein.", "Delete or close an ABHA account: how closing the health ID affects linked records and consent; understand alternatives and the process first."],
 "pan-card-naam-sudhaar-online": ["documents", "PAN card naam sudhaar online: naam ki spelling galat hai ya shadi ke baad upnaam badla hai to online sudhaar ka tarika aur dastavej jaanein.", "PAN card name correction online: if the name spelling is wrong or the surname changed after marriage, learn the online process and documents."],
 "dl-test-slot-book-reschedule": ["documents", "DL test slot book aur reschedule: driving test ka slot Sarathi portal par kaise book karein aur kaam pade to tariq kaise badhayein, jaanein.", "Book and reschedule a DL test slot: how to book the driving test slot on the Sarathi portal and shift the date if something comes up."],
 "aam-bag-lagana-bagwani-sahayata": ["kisan", "Aam bag lagana bagwani sahayata: naye aam bag par milne wali sahayata, patra kisan, aavedan ka tarika, dastavej aur savdhani samjhein.", "Mango orchard horticulture assistance: support available for a new mango orchard, eligible farmers, application process, documents and cautions."],
 "ujjwala-bank-khata-badalna-subsidy": ["yojana", "Ujjwala bank khata badalna: khata band ho to subsidy atak sakti hai; agency aur bank dono jagah naya khata vivaran update karein.", "Change the bank account for Ujjwala subsidy: if the account closes, subsidy can stay stuck; update details at both the agency and the bank."],
 "jan-aushadhi-kendra-khojna-nazdiki": ["yojana", "Jan Aushadhi kendra khojna: sasti generic dawai ke liye har dukaan aadhikarik kendra nahi hoti; apne jile me nazdiki kendra kaise dhundhein.", "Find a Jan Aushadhi centre: identifying the correct centre for affordable generic medicine matters, as every shop is not an official centre."],
 "atm-pin-bhool-gaye-reset-tarike": ["finance", "ATM PIN bhool gaye to naya PIN kaise banayein: galat PIN baar-baar dalne se card band ho sakta hai; surakshit tarike se PIN reset karein.", "Forgot your ATM PIN: repeated wrong attempts can block the card, so generate a new PIN only through the bank's safe methods. Learn how."],
 "upi-payment-pending-status-kya-karein": ["finance", "UPI payment pending status: paisa kata par samne wale ko nahi mila to dobara paisa bhejna galti hai; status jaanch aur shikayat ka kram jaanein.", "UPI payment pending: if money was debited but not received, paying again is a mistake; learn status checks, bank contact and complaint order."],
 "vivah-praman-patra-duplicate-copy-up": ["documents", "Vivah praman patra duplicate copy UP: marriage certificate kho jaye to panjikaran karyalaya se pramanit prati kaise milegi, jaanein.", "Duplicate marriage certificate copy in UP: if the certificate is lost, get a certified copy from the registration office, even without the number."],
 "pan-card-form-49a-kaise-bharein": ["documents", "PAN card Form 49A kaise bharein: Bharatiya nagrik ke liye naya PAN banwane ka form step by step bharein, dastavej aur galtiyon se bachein.", "Fill PAN Form 49A: step-by-step guide to the new PAN application form for Indian citizens, documents needed and mistakes to avoid."],
 "voter-id-photo-badalna-online": ["documents", "Voter ID photo badalna online: voter card par purani ya galat photo hai to Form 8 se online nayi photo kaise lagwayein, jaanein.", "Change voter ID photo online: if the voter card has an old or wrong photo, update it through Form 8 and know the photo rules."]
};
for (const [id, [cat, hi, en]] of Object.entries(DATA)) {
  if (hi.length < 125 || hi.length > 155) throw new Error(id + " hi length " + hi.length);
  if (en.length < 100 || en.length > 160) throw new Error(id + " en length " + en.length);
}
const flat = {};
for (const [id, [cat, hi, en]] of Object.entries(DATA)) flat[id] = [hi, en];
let meta = read("posts-meta.js");
if (!meta.includes(MARKER)) {
  meta += "\n/* " + MARKER + ": 25 short-meta post excerpt+description fix. */\n" +
    "(function () { var D = " + JSON.stringify(flat) + ";\n" +
    "  (window.SITE_POSTS || []).forEach(function (p) {\n" +
    "    if (D[p.id] && p.meta && p.meta.seo) { p.excerpt.hi = D[p.id][0]; p.excerpt.en = D[p.id][1]; p.meta.seo.description = D[p.id][0]; p.meta.modified = \"2027-01-01\"; }\n" +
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
    sm = sm.replace(re, "$12027-01-01");
  }
  write(f, sm);
}
for (const f of ["index.html", "app.js"]) {
  const s = read(f);
  if (s.includes("seo102")) write(f, s.split("seo102").join("seo103"));
}
console.log("Run 94 done:", Object.keys(DATA).length, "posts", JSON.stringify(Object.fromEntries(Object.entries(byCat).map(([k, v]) => [k, v.length]))));
