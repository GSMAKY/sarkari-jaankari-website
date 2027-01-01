/* SEO Run 93 (1 Jan 2027): 108-118 akshar wali sabse chhoti meta
   description ki 25 post ka excerpt hi+en aur meta description keyword-first
   120-155 akshar me. Tathya sirf post ke title/excerpt se, figure invent nahi.
   Idempotent. Deploy nahi — 19:00 batch ke liye pending. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const MARKER = "Run 93 short meta fix (1 Jan 2027)";
// [category, hi, en]
const DATA = {
 "bank-statement-kaise-nikalein": ["finance", "Bank statement kaise nikalein: passbook, mobile app aur email se khate ke saare len-den ka vivaran paayein, jo loan, visa aur hisab me kaam aata hai.", "How to get a bank statement: download all account transactions via passbook, mobile app or email, useful for loans, visa and accounting."],
 "gst-gstr1-return-kaise-bharein": ["finance", "GST GSTR-1 return kaise bharein: bikri ka vivaran sahi bharne ke kadam samjhein, taaki khariddar ko input tax credit samay par mil sake.", "How to file GST GSTR-1 return: steps to report sales correctly so buyers can claim input tax credit on time without mismatch."],
 "upi-id-badalna-bank-link-sudhar": ["finance", "UPI ID badalna aur bank link sudhar: galat khata jud jaye ya mobile number badal jaye to UPI app me sahi khata kaise jodein, bina paisa atke.", "Change UPI ID and fix bank link: if the wrong account is linked or your number changed, link the right account without money getting stuck."],
 "e-pan-dobara-download-kaise-karein": ["documents", "e-PAN dobara download kaise karein: Instant e-PAN ki PDF kho gayi ya email delete ho gaya ho to PAN number se phir se PDF nikalein, tarika jaanein.", "Download e-PAN again: if the instant e-PAN PDF is lost or the email deleted, get the PDF again using your PAN number. Steps inside."],
 "form-16-salary-tds-samjhein": ["finance", "Form 16 samjhein: niyokta se mile is praman patra me saal bhar ka vetan, katauti aur kata gaya TDS kaise padhein, ITR bharne se pehle jaanein.", "Understand Form 16: how to read yearly salary, deductions and TDS deducted in the certificate from your employer before filing ITR."],
 "ifsc-code-bank-branch-kaise-khojein": ["finance", "IFSC code kaise khojein: galat IFSC se paisa atak sakta hai, isliye cheque, passbook aur bank ki aadhikarik site se shakha ka sahi code jaanchein.", "Find the correct IFSC code: a wrong IFSC can hold up money, so verify your branch code from cheque, passbook or the bank's official site."],
 "rc-me-pata-badalna-vahan-portal": ["documents", "RC me pata badalna Vahan portal se: ghar badalne par gaadi ki RC me naya address update karne ka tarika, zaroori dastavej aur savdhani jaanein.", "Change address in RC via Vahan portal: how to update the new home address on your vehicle RC, documents needed and cautions."],
 "voter-id-epic-number-bhool-gaye": ["documents", "Voter ID EPIC number bhool gaye: voter card kho gaya ho to naam aur vivaran se EPIC number kaise khojein aur naya card kaise mangwayein, jaanein.", "Forgot your voter ID EPIC number? If the voter card is lost, find the EPIC number by name and details and apply for a new card."],
 "ais-tis-statement-check-karein": ["finance", "AIS aur TIS statement check karein: aaykar portal par bank byaaj, vetan aur share len-den ka vivaran ITR se pehle apni aay se milayein.", "Check AIS and TIS statements: match bank interest, salary and share transactions on the income tax portal with your income before ITR."],
 "digital-arrest-fraud-savdhani": ["finance", "Digital arrest fraud savdhani: police, CBI ya court adhikari bankar video call par dar dikhakar paisa maangne wali thagi pehchanein aur bachein.", "Digital arrest fraud warning: recognise scammers posing as police, CBI or court officials on video calls to demand money, and stay safe."],
 "india-post-payments-bank-account-kholna": ["finance", "India Post Payments Bank account: dakghar network se khata kholne ki jaankari, khata prakar, dastavej aur aam bachat khate se antar samjhein.", "India Post Payments Bank account: how to open an account through the post office network, account types, documents and key differences."],
 "stand-up-india-greenfield-shart": ["finance", "Stand-Up India greenfield shart samjhein: loan sirf naye karobar ke liye milta hai, matlab aavedak ka us kshetra me pehla udyam hona chahiye.", "Stand-Up India greenfield condition explained: the loan is only for a new enterprise, meaning the applicant's first venture in that sector."],
 "aadhaar-janm-tithi-sudhaar": ["documents", "Aadhaar janm tithi sudhaar: Aadhaar me galat date of birth darj ho to use theek karne ka tarika, lage wale dastavej aur zaroori savdhani samjhein.", "Aadhaar date of birth correction: how to fix a wrong date of birth in Aadhaar, which documents are accepted and what to be careful about."],
 "voter-id-ghar-shift-pata-badalna": ["documents", "Voter ID ghar shift pata badalna: ghar badalne par Form 8 se voter ID ka pata naye ghar, booth ya shahr me transfer karne ka tarika jaanein.", "Voter ID address shift: how to transfer your voter ID address to the new home, booth or city through Form 8 after shifting house."],
 "kela-tissue-culture-paudh-sahayata": ["kisan", "Kela tissue culture paudh sahayata: bimari mukt paudh par milne wali sahayata, patra kisan, aavedan ka tarika, dastavej aur savdhani samjhein.", "Banana tissue culture plant assistance: support for disease-free plants, eligible farmers, application process, documents and cautions."],
 "driving-licence-smart-card-delivery-status": ["documents", "Driving licence smart card delivery status: test pass ke baad DL chhapkar post hota hai, Sarathi par dispatch sthiti aur tracking kaise dekhein.", "Driving licence smart card delivery status: after passing the test the DL is printed and posted; check dispatch and tracking on Sarathi."],
 "vehicle-insurance-renewal-lapse-kya-karein": ["documents", "Vehicle insurance renewal lapse: policy khatm hone par bina bima gaadi chalana jokhim hai; lapse ke baad renewal, jaanch aur claim asar samjhein.", "Vehicle insurance renewal after lapse: driving uninsured is a legal and financial risk; understand renewal, inspection and claim impact."],
 "aadhaar-update-history-download": ["documents", "Aadhaar update history download: Aadhaar me kab naam, pata ya mobile badla gaya, poori history myAadhaar se kaise dekhein aur download karein.", "Download Aadhaar update history: see when your Aadhaar name, address or mobile was changed and download the full history from myAadhaar."],
 "umang-app-se-gas-cylinder-booking": ["documents", "UMANG app se gas cylinder booking: LPG refill ghar baithe kaise mangwayein, booking ki sthiti kaise dekhein aur kaun si jaankari chahiye hogi.", "Gas cylinder booking on UMANG app: how to order an LPG refill from home, check booking status and what information you will need."],
 "ppf-anshik-nikasi-niyam": ["finance", "PPF anshik nikasi niyam: PPF lambi avadhi ki bachat hai, lekin niyamon ke tahat kuch saalon ke baad seemit rakam beech me nikali ja sakti hai.", "PPF partial withdrawal rules: PPF is long-term savings, but rules allow limited withdrawal after some years. Know when and how much."],
 "epfo-uan-activate-kaise-karein": ["finance", "EPFO UAN activate kaise karein: naukri shuru hone par mila UAN activate karne ke baad hi PF passbook, KYC aur online dava ki suvidha milti hai.", "How to activate EPFO UAN: only after activating the UAN received on joining a job do PF passbook, KYC and online claim facilities open."],
 "cci-kapas-kharid-msp-panjikaran": ["kisan", "CCI kapas kharid MSP panjikaran: MSP par kapas bechne ke liye panjikaran ka tarika, patra kisan, zaroori dastavej aur savdhani saral shabdon me.", "CCI cotton procurement at MSP registration: how to register to sell cotton at MSP, eligible farmers, documents needed and cautions."],
 "jan-dhan-rupay-debit-card-delivery-status": ["finance", "Jan Dhan RuPay card delivery status: khata khulne ke baad card na mile to bank shakha me sthiti jaanch aur naya card mangwane ka tarika jaanein.", "Jan Dhan RuPay card delivery: if the card does not arrive after opening the account, check status at the branch and request a new card."],
 "udyam-registration-update-sudhar": ["finance", "Udyam registration update aur sudhar: panjikaran ke baad pata, mobile, bank vivaran ya vyavasay gatividhi badalne par portal par update karein.", "Udyam registration update and correction: update address, mobile, bank details or business activity on the portal after any change."],
 "ration-card-mobile-number-update-up": ["documents", "Ration card mobile number update UP: galat number ho to OTP aur suchna nahi milti; UP me number sudhar ka aavedan, saboot aur prakriya jaanein.", "Ration card mobile number update in UP: a wrong number blocks OTP and alerts; learn the correction application, proof and process."]
};
for (const [id, [cat, hi, en]] of Object.entries(DATA)) {
  if (hi.length < 120 || hi.length > 155) throw new Error(id + " hi length " + hi.length);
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
  if (s.includes("seo101")) write(f, s.split("seo101").join("seo102"));
}
console.log("Run 93 done:", Object.keys(DATA).length, "posts", JSON.stringify(Object.fromEntries(Object.entries(byCat).map(([k, v]) => [k, v.length]))));
