/* SEO Run 95 (1 Jan 2027): sabse chhoti meta description (123-125 akshar)
   wali 25 post ka excerpt hi+en aur meta description keyword-first
   130-155 akshar me. Tathya sirf post ke title/excerpt se, figure invent nahi.
   Idempotent. Deploy nahi — 19:00 batch ke liye pending. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const MARKER = "Run 95 short meta fix (1 Jan 2027)";
// [category, hi, en]
const DATA = {
 "mera-ration-app-se-ration-check": ["documents", "Mera Ration app se ration check: apna ration card, parivar ke sadasya aur mila hua anaaj ghar baithe kaise dekhein; app ka sahi istemal jaanein.", "Check ration on the Mera Ration app: view your ration card, family members and grain received from home, and learn the correct use of the app."],
 "digilocker-account-delete-band-kaise-karein": ["documents", "DigiLocker account delete ya band kaise karein: khata band karne se pehle dastavejon ka kya hoga, kya kho sakta hai aur sahi tarika kya hai, jaanein.", "Delete or close a DigiLocker account: before closing, know what happens to your documents, what you may lose and the correct process to follow."],
 "bank-rekyc-samay-par-update": ["finance", "Bank Re-KYC samay par update karein: dastavej taaza na ho to khata seemit ya band kyun hota hai, update kahan se karein aur band hone se kaise bachein.", "Update bank Re-KYC on time: if documents are not refreshed the account can be restricted or closed; learn where to update and how to avoid it."],
 "pm-awas-naam-sudhar-gram-panchayat": ["yojana", "PM Awas list me naam sudhar: naam ki vartani, pati-patni ka naam ya bank khata galat ho to kist atakti hai; gram panchayat aur block star se sudhar karein.", "Correct the name in the PM Awas list: wrong spelling, spouse name or bank account can stop instalments; get it corrected via gram panchayat and block."],
 "ujjwala-connection-transfer-dusre-pate": ["yojana", "Ujjwala connection transfer dusre pate par: dusri jagah jaane par connection band na karein, agency se transfer voucher lekar gas le jayein.", "Transfer an Ujjwala connection to another address: moving for marriage or work need not close it; take a transfer voucher from the agency and shift."],
 "pm-surya-ghar-vendor-chunna-savdhani": ["yojana", "PM Surya Ghar vendor chunna savdhani: solar se pehle portal par panjikrit vendor jaanchein, likhit anumaan lein aur company chunne me galti na karein.", "Choose a PM Surya Ghar vendor carefully: before installing solar, verify the vendor is registered on the portal and take a written estimate first."],
 "pan-card-address-change-online-aavedan": ["documents", "PAN card address change online aavedan: ghar badalne par PAN me naya pata kaise darj karein, taaki card galat jagah na jaye; saboot aur tarika jaanein.", "Change the address on a PAN card online: after moving house, update the new address so the card does not go to the wrong place; learn the proof needed."],
 "blo-se-sampark-voter-list-sudhar": ["documents", "BLO se sampark voter list sudhar ke liye: matdata soochi me naam, pata ya photo ki galti hai to apne kshetra ke BLO se kaise milein aur kya madad milegi.", "Contact the BLO for voter list correction: if your name, address or photo is wrong in the electoral roll, learn how to reach your area BLO for help."],
 "passport-ecr-ecnr-status-check": ["documents", "Passport ECR ECNR status check: aapke passport par kya darj hai, ECR ya ECNR ka matlab kya hai aur videsh naukri me iska asar kya padta hai, jaanein.", "Check passport ECR or ECNR status: what is marked on your passport, what ECR and ECNR mean and how it affects foreign employment, explained simply."],
 "police-clearance-certificate-pcc-apply": ["documents", "Police Clearance Certificate PCC apply: videsh visa ya naukri ke liye PCC chahiye to Passport Seva se aavedan kaise karein, dastavej aur prakriya jaanein.", "Apply for a Police Clearance Certificate: if a foreign visa or job needs a PCC, learn how to apply through Passport Seva and which documents to carry."],
 "ration-card-duplicate-copy-up": ["documents", "Ration card duplicate copy UP me: card kho gaya hai ya phat gaya hai to dusri prati kaise lein; online download aur karyalaya dono tarike jaanein.", "Get a duplicate ration card copy in UP: if the card is lost or torn, learn both the online download route and the office process for a second copy."],
 "mrityu-praman-patra-sudhar-kaise-karein": ["documents", "Mrityu praman patra sudhar kaise karein: death certificate me naam ya tithi galat hai to sudhaar ke liye kahan aavedan karein aur kaun se dastavej lagein.", "Correct a death certificate: if the name or date is wrong in the mrityu praman patra, learn where to apply for correction and which documents are needed."],
 "demand-draft-kaise-banwayein": ["finance", "Demand draft kaise banwayein: DD bank dwara jaari bhugtan sadhan hai jisme rakam pehle bank ko di jaati hai; pay order aur cheque se antar samjhein.", "How to get a demand draft made: a DD is a bank-issued payment instrument paid in advance, so payment is assured; understand pay order and cheque too."],
 "dairy-sahkarita-sadasyata-doodh-sangrah": ["kisan", "Dairy sahkarita sadasyata aur doodh sangrah: doodh sangrah kendra se judkar doodh kaise bechein; patra kisan, sadasyata ka tarika aur savdhani jaanein.", "Dairy cooperative membership and milk collection: join a milk collection centre to sell milk; learn eligible farmers, the membership process and cautions."],
 "bakri-palan-teekakaran-krimi-nashak-schedule": ["kisan", "Bakri teekakaran schedule aur krimi nashak: bakri palan me teeka, pet ke keede ki dawa aur bimari bachav ka sahi samay kya hai, palak kisan jaanein.", "Goat vaccination and deworming schedule: in goat rearing, learn the right timing for vaccines, deworming medicine and disease prevention for the herd."],
 "mgnrega-kaam-maangna-aavedan-rozgar": ["yojana", "MGNREGA kaam maangna aavedan rozgar ke liye: sirf job card kaafi nahi, panchayat me likhit arzi dein taaki kaam maang ki tareekh record ho jaye.", "Apply for work under MGNREGA: a job card alone is not enough, give a written application at the panchayat so the date of your work demand is recorded."],
 "aadhaar-pvc-card-delivery-status-track": ["documents", "Aadhaar PVC card delivery status track karein: order ke baad SRN se dispatch aur delivery ki sthiti myAadhaar par dekhein; card na mile to kya karein.", "Track Aadhaar PVC card delivery status: after ordering, check dispatch and delivery on myAadhaar using the SRN; learn what to do if the card is delayed."],
 "digilocker-naam-mismatch-sudhar": ["documents", "DigiLocker naam mismatch sudhar: Aadhaar se naam na mile to dastavej kyun nahi khulta; pehle kahan sudhar karein, sahi kram aur kaaran samjhein.", "Fix DigiLocker name mismatch: if the name does not match Aadhaar, documents may not open; learn the reason and the correct order of correction."],
 "nre-nro-account-antar-pravasi": ["finance", "NRE aur NRO account antar pravasi Bharatiya ke liye: dono khate ka kaam, paisa bhejne ke niyam aur kar sambandhi savdhani aasan bhasha me samjhein.", "Difference between NRE and NRO accounts for non-resident Indians: the purpose of each account, money transfer rules and tax-related cautions explained."],
 "dl-me-naya-vehicle-class-jodna": ["documents", "DL me naya vehicle class jodna: driving licence me sirf bike hai aur car chalani hai to Sarathi portal se naya class jodne ka aavedan kaise karein.", "Add a new vehicle class to your DL: if the licence covers only a bike and you want to drive a car, apply through the Sarathi portal to add the class."],
 "commercial-dl-badge-kaise-banwayein": ["documents", "Commercial DL badge kaise banwayein: taxi, auto ya truck chalakar rozgar karna hai to commercial licence ke saath badge kyun chahiye aur kaise milega.", "How to get a commercial DL badge: to earn by driving a taxi, auto or truck, learn why a badge is needed with the commercial licence and how to get it."],
 "gst-e-invoice-eway-bill-antar": ["finance", "GST e-invoice aur e-way bill antar: e-invoice bikri invoice ko portal par panjikrit karta hai, e-way bill maal parivahan ke liye hai; kab kaun sa zaroori.", "Difference between GST e-invoice and e-way bill: e-invoice registers the sales invoice on the portal, e-way bill is for goods transport; know when each applies."],
 "savings-account-kholna-prakar": ["finance", "Savings account kholna aur uske prakar: bachat khata kholne ke dastavej, khate ke prakar aur minimum balance niyam samjhein, taaki baad me shulk na lage.", "Open a savings account and know its types: documents needed, account types and minimum balance rules, so that charges are not levied later on."],
 "ujjwala-refill-booking-tarika-agency": ["yojana", "Ujjwala refill booking tarika agency ke alawa: cylinder book karne ke liye company ke phone, app aur online vikalp bhi hain; sahi booking number jaanein.", "Book an Ujjwala refill without visiting the agency: gas companies offer phone, app and online booking options; learn the correct booking number to use."],
 "jal-jeevan-paani-quality-test-report": ["yojana", "Jal Jeevan paani quality test report: nal ka paani milna hi kaafi nahi, gunvatta bhi sahi ho; prayogshala aur sthaniya jaanch aur report ka matlab jaanein.", "Jal Jeevan water quality test report: tap water must also be safe in quality; learn laboratory and local testing and what the report means for your home."]
};
for (const [id, [cat, hi, en]] of Object.entries(DATA)) {
  if (hi.length < 130 || hi.length > 155) throw new Error(id + " hi length " + hi.length);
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
  if (s.includes("seo103")) write(f, s.split("seo103").join("seo104"));
}
console.log("Run 95 done:", Object.keys(DATA).length, "posts", JSON.stringify(Object.fromEntries(Object.entries(byCat).map(([k, v]) => [k, v.length]))));
