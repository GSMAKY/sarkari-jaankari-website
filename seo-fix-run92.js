/* SEO Run 92 (1 Jan 2027): sabse chhoti meta description wali 25 finance
   post (43-108 akshar) ka excerpt hi+en aur meta description keyword-first
   120-155 akshar me. Tathya sirf post ke title/body se, figure invent nahi.
   Idempotent. Deploy nahi — 19:00 batch ke liye pending. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const MARKER = "Run 92 short meta fix (1 Jan 2027)";
const DATA = {
 "epf-form-19-10c-31-antar": ["EPF Form 19 antim nikasi, Form 10C pension dava aur Form 31 advance ke liye hota hai. Galat form se dava radd ho sakta hai, sahi chunav jaanein.", "EPF Form 19 is for final withdrawal, Form 10C for pension claims and Form 31 for advance during service. Choose the right form to avoid rejection."],
 "nps-pran-kho-jaye-kya-karein": ["NPS PRAN card kho jaye to khata aur jama rakam surakshit rehti hai. CRA portal ya POP se PRAN number aur duplicate card ki prakriya jaanein.", "If your NPS PRAN card is lost, the account and money stay safe. Learn how to find the PRAN and get a duplicate card via CRA or POP."],
 "joint-bank-account-prakar": ["Joint bank account ke prakar aur Either-or-Survivor ka matlab samjhein: kaun len-den kar sakta hai aur ek khatedhar ke baad khata kaise chalta hai.", "Understand joint bank account types and Either-or-Survivor: who can transact and how the account continues after one holder."],
 "nps-auto-choice-active-choice": ["NPS Auto Choice aur Active Choice me antar samjhein: paisa kin sampatti vargon me lagta hai aur umar ke saath jokhim kaise badalta hai.", "NPS Auto Choice vs Active Choice explained: where the money is invested and how risk changes with age in each option."],
 "imps-fail-paisa-kata": ["IMPS fail ho jaye aur paisa kat jaye to rakam wapas kab aati hai, shikayat kahan karein aur sandarbh number kyun sambhal kar rakhein, jaanein.", "IMPS failed but money debited? Learn when the amount returns, where to complain and why the reference number matters."],
 "itr-form-itr1-itr4-chunav": ["ITR-1, ITR-2, ITR-3 aur ITR-4 me antar samjhein: aay ke srot ke hisaab se kaun sa income tax return form chunein, galat form se bachein.", "ITR-1, ITR-2, ITR-3 or ITR-4? Understand which income tax return form fits your income sources and avoid a wrong filing."],
 "ppf-nabalik-khata-niyam": ["PPF nabalik khata niyam: mata-pita ya abhibhavak bachche ke naam khata kaise kholein aur kul jama seema me nabalik ki rakam kaise ginni jaati hai.", "PPF minor account rules: how a parent or guardian opens it for a child and how the deposit limit counts the minor's amount."],
 "pmjjby-auto-debit-fail-renewal": ["PMJJBY auto-debit fail ho jaye to bima cover ruk sakta hai. Renewal kaise karein, khate me rakam aur sahmati kaise jaanchein, jaanein.", "If PMJJBY auto-debit fails, cover can stop. Learn how to renew and check balance and consent in your bank account."],
 "atal-pension-kist-miss-bounce": ["Atal Pension kist miss ya bounce ho jaye to khate par kya asar padta hai aur use chalu kaise rakhein, vilamb shulk samet jaanein.", "Missed or bounced Atal Pension instalment? Learn the effect on your account, late charges and how to keep it active."],
 "epfo-joint-declaration-sudhar": ["EPFO Joint Declaration se PF record me naam, janm tithi ya pita ke naam ki galti kaise sudharti hai, taaki dava na atke, prakriya jaanein.", "EPFO Joint Declaration: how name, date of birth or father's name errors in PF records are corrected so claims do not get stuck."],
 "credit-card-grace-period-billing": ["Credit card billing cycle aur grace period samjhein: bhugtan ki antim tareekh, byaaj kab lagta hai aur poora bill bharne se bachat kaise hoti hai.", "Credit card billing cycle and grace period explained: due date, when interest applies and why paying in full saves money."],
 "upi-pin-suraksha-galtiyan": ["UPI PIN suraksha: paisa paane ke liye PIN kabhi nahi dalna padta. Ye aam galtiyan khata khali kar sakti hain, savdhani jaanein.", "UPI PIN safety: you never enter a PIN to receive money. Learn the common mistakes that can empty your bank account."],
 "bank-fd-samay-se-pahle-todna": ["Bank FD samay se pehle todne par penalty aur kam byaaj kaise lagta hai, auto-renewal kya hota hai aur maturity nirdesh kyun zaroori hai.", "Breaking a bank FD early: penalty, lower interest, auto-renewal and why maturity instructions matter, explained simply."],
 "mrityu-baad-bank-khata-dava": ["Mrityu ke baad bank khata dava: nominee aur varis ko paisa kaise milta hai, kaun se dastavej lagte hain aur prakriya kahan se shuru karein.", "Bank account claim after death: how nominee and heirs receive the money, documents needed and where to start."],
 "upi-autopay-mandate-band-karna": ["UPI autopay mandate band kaise karein: subscription aur bill ke liye apne aap katne wala paisa rokein aur mandate ki sthiti jaanchein.", "How to cancel a UPI autopay mandate: stop automatic subscription and bill debits and check mandate status."],
 "galat-account-paisa-transfer-wapas": ["Galat account me paisa transfer ho jaye to wapas kaise milega: turant bank ko batana, shikayat aur sandarbh number ka sahi upyog jaanein.", "Money transferred to a wrong account? Learn how to get it back: inform the bank at once and use the reference number."],
 "sukanya-khata-default-revive": ["Sukanya khata default ho jaye to revive kaise karein: nyoonatam jama, jurmana aur khata dobara chalu karne ki prakriya samjhein.", "Sukanya account in default? Learn how to revive it: minimum deposit, penalty and the process to restart the account."],
 "cibil-hard-inquiry-asar": ["CIBIL hard inquiry ka asar samjhein: baar-baar loan aavedan se score kyun girta hai aur apni report me inquiry kaise jaanchein.", "CIBIL hard inquiry impact: why repeated loan applications lower your score and how to check inquiries in your report."],
 "savings-account-kholna-prakar": ["Savings account kholna: khate ke prakar, zaroori dastavej aur minimum balance ke niyam samjhein, taaki baad me shulk na lage.", "Opening a savings account: account types, documents required and minimum balance rules to avoid charges later."],
 "gst-registration-radd-karna": ["GST registration radd karna: vyapar band ho to raddikaran ki prakriya, antim return aur bakaaya ki jaanch kaise karein, jaanein.", "Cancelling GST registration when business closes: process, final return and checking dues before applying."],
 "epfo-passbook-download-check": ["EPFO passbook download aur check karein: karmchari aur niyokta ka hissa, byaaj aur kul jama kaise padhein, galti mile to kya karein.", "Download and check your EPFO passbook: employee and employer share, interest, total balance and what to do on errors."],
 "atal-pension-pati-patni-nominee": ["Atal Pension me pati-patni aur nominee ke adhikar samjhein: khatedhar ke baad pension kise milti hai aur nominee kaise darj karein.", "Atal Pension spouse and nominee rights: who receives pension after the subscriber and how to register a nominee."],
 "itr-e-verify-kaise-karein": ["ITR e-verify kaise karein: return bharne ke baad ka zaroori kadam, bina satyapan return adhoora kyun rehta hai aur tarike jaanein.", "How to e-verify your ITR: the essential step after filing, why an unverified return stays incomplete and the options."],
 "bank-rekyc-samay-par-update": ["Bank Re-KYC samay par update karein: dastavej taaza na ho to khata seemit ya band kyun hota hai aur update kahan se karein.", "Update bank Re-KYC on time: why outdated documents can restrict or freeze your account and where to update them."],
 "esic-pehchan-card-ip-number": ["ESIC pehchan card aur IP number ilaaj ke samay kaise kaam aata hai: parivar vivaran sahi rakhein aur naukri badalne par number wahi rehta hai.", "ESIC Pehchan card and IP number during treatment: keep family details correct; the number stays on job change."]
};
for (const [id, [hi, en]] of Object.entries(DATA)) {
  if (hi.length < 120 || hi.length > 155) throw new Error(id + " hi length " + hi.length);
  if (en.length < 100 || en.length > 160) throw new Error(id + " en length " + en.length);
}
let meta = read("posts-meta.js");
if (!meta.includes(MARKER)) {
  meta += "\n/* " + MARKER + ": 25 short-meta finance post excerpt+description fix. */\n" +
    "(function () { var D = " + JSON.stringify(DATA) + ";\n" +
    "  (window.SITE_POSTS || []).forEach(function (p) {\n" +
    "    if (D[p.id] && p.meta && p.meta.seo) { p.excerpt.hi = D[p.id][0]; p.excerpt.en = D[p.id][1]; p.meta.seo.description = D[p.id][0]; p.meta.modified = \"2027-01-01\"; }\n" +
    "  });\n})();\n";
  write("posts-meta.js", meta);
}
let sm = read("sitemap-finance.xml");
for (const id of Object.keys(DATA)) {
  const re = new RegExp("(<loc>https://sarkarijaankari\\.vercel\\.app/post/" + id + "</loc>\\s*<lastmod>)[^<]+");
  if (!re.test(sm)) throw new Error("sitemap me nahi: " + id);
  sm = sm.replace(re, "$12027-01-01");
}
write("sitemap-finance.xml", sm);
for (const f of ["index.html", "app.js"]) {
  const s = read(f);
  if (s.includes("seo100")) write(f, s.split("seo100").join("seo101"));
}
console.log("Run 92 done:", Object.keys(DATA).length, "posts");
