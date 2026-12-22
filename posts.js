/* Sarkari Jankari — post data.
   Nayi post jodne ke liye is list me ek aur { ... } block jodo.
   Har post me: id, category, date, title (hi/en), excerpt (hi/en),
   body (hi/en, HTML), tags, official (naam + link). */
window.SITE_CATEGORIES = [
  { id: "yojana",    icon: "🏛️", hi: "सरकारी योजना",   en: "Government Schemes", hiDesc: "PM Kisan, Ayushman, आवास और दूसरी योजनाओं की जानकारी", enDesc: "PM Kisan, Ayushman, housing and other schemes" },
  { id: "naukri",    icon: "💼", hi: "नौकरी / भर्ती",   en: "Jobs / Vacancy",     hiDesc: "सरकारी भर्ती, फॉर्म, अंतिम तारीख और योग्यता",        enDesc: "Government recruitment, forms and last dates" },
  { id: "documents", icon: "🪪", hi: "दस्तावेज़",       en: "Documents",          hiDesc: "Aadhaar, PAN, राशन कार्ड, वोटर ID के काम",              enDesc: "Aadhaar, PAN, ration card and voter ID services" },
  { id: "finance",   icon: "💰", hi: "लोन / वित्त",    en: "Loan / Finance",     hiDesc: "लोन, EMI और पैसों से जुड़ी सावधानी और जानकारी",        enDesc: "Loans, EMI and money safety guidance" },
  { id: "shiksha",   icon: "🎓", hi: "शिक्षा / छात्रवृत्ति", en: "Education / Scholarship", hiDesc: "छात्रवृत्ति और पढ़ाई से जुड़ी योजनाएँ",     enDesc: "Scholarships and education schemes" },
  { id: "mahila",    icon: "👩", hi: "महिला योजना",   en: "Women Schemes",      hiDesc: "महिलाओं और बेटियों के लिए योजनाएँ",              enDesc: "Schemes for women and daughters" },
  { id: "kisan",     icon: "🌾", hi: "किसान योजना",   en: "Farmer Schemes",     hiDesc: "किसानों के लिए योजना, बीमा और ऋण जानकारी",       enDesc: "Schemes, insurance and credit for farmers" }
];

window.SITE_POSTS = [
{
  id: "pm-kisan-samman-nidhi",
  category: "yojana",
  date: "2026-12-22",
  title: { hi: "PM Kisan Samman Nidhi: ₹6,000 saalana kise milta hai, status kaise dekhein", en: "PM Kisan Samman Nidhi: Who gets ₹6,000 a year and how to check status" },
  excerpt: { hi: "Kisan parivaron ko saal me ₹6,000 teen kishton me milte hain. eKYC, bhumi record aur bank details sahi hona zaroori hai.", en: "Farmer families receive ₹6,000 a year in three instalments. eKYC, land records and bank details must be correct." },
  tags: ["pm kisan", "kisan", "samman nidhi", "kist", "ekyc", "farmer"],
  official: { name: "pmkisan.gov.in", url: "https://pmkisan.gov.in" },
  body: {
    hi: `<h3>Yojana kya hai?</h3><p>Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) me patra kisan parivaron ko saal me <b>₹6,000</b> diye jate hain. Ye paisa <b>₹2,000 ki teen kishton</b> me seedha bank account me aata hai.</p>
<h3>Kise milta hai?</h3><ul><li>Chhote aur seemant kisan parivar jinke naam bhumi record hai.</li><li>Naam, Aadhaar, bank account aur bhumi record me jaankari mili honi chahiye.</li><li>Kuchh shreniyon ke log (jaise bade pad par rahe vyakti, aaykar dene wale) iske patra nahi hote — poori suchi official portal par dekhein.</li></ul>
<h3>Kist rukne ki aam wajah</h3><ul><li><b>eKYC</b> poora na hona.</li><li>Bank account me Aadhaar seed (NPCI mapping) na hona.</li><li>Bhumi record (khatauni) me naam ki galti ya record update na hona.</li></ul>
<h3>Status kaise dekhein?</h3><ol><li>Official portal <b>pmkisan.gov.in</b> kholein.</li><li>"Know Your Status" par jayein.</li><li>Registration number ya mobile number daalkar OTP se dekhein ki kist kahan atki hai.</li></ol>
<p><b>Dhyaan dein:</b> Kist ki tareekh aur niyam badal sakte hain. Aavedan ya sudhaar hamesha official portal ya najdeeki CSC / krishi vibhag se hi karein, kisi anjaan link par OTP na dein.</p>`,
    en: `<h3>What is the scheme?</h3><p>Under PM-KISAN, eligible farmer families receive <b>₹6,000 per year</b> in <b>three instalments of ₹2,000</b>, paid directly into the bank account.</p>
<h3>Who is eligible?</h3><ul><li>Small and marginal farmer families with land records in their name.</li><li>Name, Aadhaar, bank account and land records must match.</li><li>Some categories are excluded — see the full list on the official portal.</li></ul>
<h3>Common reasons an instalment stops</h3><ul><li><b>eKYC</b> not completed.</li><li>Aadhaar not seeded with the bank account (NPCI mapping).</li><li>Errors in land records.</li></ul>
<h3>How to check status</h3><ol><li>Open the official portal <b>pmkisan.gov.in</b>.</li><li>Go to "Know Your Status".</li><li>Enter your registration or mobile number and verify with OTP.</li></ol>
<p><b>Note:</b> Dates and rules can change. Always use the official portal or your nearest CSC / agriculture office, and never share an OTP on an unknown link.</p>`
  }
},
{
  id: "ayushman-bharat-card",
  category: "yojana",
  date: "2026-12-22",
  title: { hi: "Ayushman Card: ₹5 lakh tak muft ilaaj, patra kaise check karein", en: "Ayushman Card: Free treatment up to ₹5 lakh, how to check eligibility" },
  excerpt: { hi: "PM-JAY me patra parivar ko saal me ₹5 lakh tak ka cashless ilaaj milta hai. Apna naam suchi me hai ya nahi, ghar baithe check karein.", en: "Under PM-JAY, eligible families get cashless treatment up to ₹5 lakh a year. Check whether your name is on the list from home." },
  tags: ["ayushman", "pmjay", "health", "card", "ilaaj", "hospital", "5 lakh"],
  official: { name: "beneficiary.nha.gov.in", url: "https://beneficiary.nha.gov.in" },
  body: {
    hi: `<h3>Yojana kya hai?</h3><p>Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY) me patra parivar ko <b>saal me ₹5 lakh tak</b> ka cashless ilaaj suchibaddh (empanelled) aspatalon me milta hai. Parivar ke sadasyon ki sankhya par koi seema nahi hai.</p>
<h3>Patra kaise check karein?</h3><ol><li>Official portal <b>beneficiary.nha.gov.in</b> kholein.</li><li>Mobile number par OTP lekar login karein.</li><li>Apna rajya aur jila chunein, fir naam / Aadhaar / ration card number se khojein.</li><li>Naam mil jaye to wahi se Ayushman card download ya banwa sakte hain.</li></ol>
<h3>Card kahan banta hai?</h3><ul><li>Najdeeki CSC kendra par.</li><li>Sarkari aspatal me Ayushman mitra ke paas.</li><li>Khud portal se eKYC karke bhi card ban sakta hai.</li></ul>
<p><b>Dhyaan dein:</b> Ilaaj sirf suchibaddh aspatal me hi cashless hota hai. Jaane se pehle portal par aspatal ki suchi check kar lein. Koi bhi vyakti card banane ke naam par zyada paisa maange to savdhaan rahein — aadhikarik shulk ki jaankari portal par dekhein.</p>`,
    en: `<h3>What is the scheme?</h3><p>Under Ayushman Bharat PM-JAY, eligible families get cashless treatment of up to <b>₹5 lakh per year</b> at empanelled hospitals, with no limit on family size.</p>
<h3>How to check eligibility</h3><ol><li>Open the official portal <b>beneficiary.nha.gov.in</b>.</li><li>Log in with an OTP on your mobile number.</li><li>Select your state and district, then search by name, Aadhaar or ration card number.</li><li>If your name appears, you can download or create the Ayushman card there.</li></ol>
<h3>Where to make the card</h3><ul><li>Nearest CSC centre.</li><li>Ayushman Mitra desk at a government hospital.</li><li>Self eKYC on the portal.</li></ul>
<p><b>Note:</b> Cashless treatment is available only at empanelled hospitals. Check the hospital list on the portal before going.</p>`
  }
},
{
  id: "ration-card-up",
  category: "documents",
  date: "2026-12-21",
  title: { hi: "Ration Card UP: naya card, naam jodna aur eKYC ki poori jaankari", en: "Ration Card UP: New card, adding names and eKYC explained" },
  excerpt: { hi: "UP me ration card ke liye aavedan, parivar ke sadasya ka naam jodna aur eKYC kyun zaroori hai — sab aasan bhasha me.", en: "How to apply for a ration card in UP, add family members and why eKYC matters — in simple language." },
  tags: ["ration card", "up", "ekyc", "anaj", "nfsa", "parivar"],
  official: { name: "fcs.up.gov.in", url: "https://fcs.up.gov.in" },
  body: {
    hi: `<h3>Ration card kiske kaam aata hai?</h3><p>Ration card se patra parivar ko sarkari dukaan se sasta anaj milta hai. "One Nation One Ration Card" ke tahat aap desh me kahin bhi apna hissa le sakte hain.</p>
<h3>Naya card ya naam jodna</h3><ol><li>UP ke official portal <b>fcs.up.gov.in</b> par jayein, ya najdeeki CSC / jan seva kendra se aavedan karein.</li><li>Parivar ke mukhiya aur sadasyon ke Aadhaar, photo, pata ka praman aur bank jaankari taiyaar rakhein.</li><li>Aavedan ke baad jaanch hoti hai, fir card jaari hota hai.</li></ol>
<h3>eKYC kyun zaroori hai?</h3><p>Sarkar samay-samay par ration card dharakon ki Aadhaar eKYC karati hai taaki galat naam hat jayein. eKYC na karane par anaj ruk sakta hai. eKYC sarkari dukaan (kotedar) ke paas ya nirdharit kendron par hoti hai.</p>
<p><b>Dhyaan dein:</b> Aavedan ki antim tareekh, shulk aur niyam badalte rehte hain. Koi bhi jaankari bharne se pehle official portal par taaza nirdesh zaroor padhein.</p>`,
    en: `<h3>What is a ration card for?</h3><p>Eligible families get subsidised food grains from government fair-price shops. Under "One Nation One Ration Card" you can draw your share anywhere in India.</p>
<h3>New card or adding a name</h3><ol><li>Use the UP official portal <b>fcs.up.gov.in</b> or visit a CSC / Jan Seva Kendra.</li><li>Keep Aadhaar of all members, photos, address proof and bank details ready.</li><li>After verification, the card is issued.</li></ol>
<h3>Why eKYC matters</h3><p>The government periodically asks ration card holders to complete Aadhaar eKYC to remove incorrect entries. Without it, your grain supply may stop. eKYC is done at the fair-price shop or notified centres.</p>
<p><b>Note:</b> Deadlines, fees and rules change. Always read the latest instructions on the official portal before applying.</p>`
  }
},
{
  id: "aadhaar-update",
  category: "documents",
  date: "2026-12-21",
  title: { hi: "Aadhaar Update: naam, pata, mobile number kaise badlein", en: "Aadhaar Update: How to change name, address and mobile number" },
  excerpt: { hi: "Pata online badal sakte hain, lekin mobile number ke liye Aadhaar kendra jana padega. Kaun sa kaam kahan hoga, yahan samjhein.", en: "Address can be updated online, but a mobile number change needs an Aadhaar centre visit. Here is what happens where." },
  tags: ["aadhaar", "update", "mobile number", "pata", "uidai", "naam sudhaar"],
  official: { name: "myaadhaar.uidai.gov.in", url: "https://myaadhaar.uidai.gov.in" },
  body: {
    hi: `<h3>Online kya badal sakte hain?</h3><p>UIDAI ke official portal <b>myaadhaar.uidai.gov.in</b> par login karke aap <b>pata (address)</b> update kar sakte hain, uske liye pata ka praman (bijli bill, bank passbook aadi) upload karna hota hai. Aadhaar download, PVC card order aur status check bhi yahi se hota hai.</p>
<h3>Kendra par kya hoga?</h3><ul><li><b>Mobile number</b> badalna ya jodna — sirf Aadhaar kendra par.</li><li><b>Photo, ungliyon ke nishan (biometric)</b> update — kendra par.</li><li>Naam aur janm tithi me sudhaar — dastavej ke saath kendra par, seema ke niyam lagte hain.</li></ul>
<h3>Shulk</h3><p>Update par UIDAI dwara tay shulk lagta hai, jo samay ke saath badal sakta hai. Shulk ki taaza jaankari portal par dekhein aur rasid zaroor lein.</p>
<p><b>Savdhani:</b> Aadhaar number aur OTP kisi ke saath sajha na karein. UIDAI kabhi phone karke OTP ya bank jaankari nahi maangta.</p>`,
    en: `<h3>What can be updated online?</h3><p>On UIDAI's official portal <b>myaadhaar.uidai.gov.in</b> you can update your <b>address</b> by uploading address proof. Aadhaar download, PVC card orders and status checks are also available there.</p>
<h3>What needs a centre visit?</h3><ul><li><b>Mobile number</b> change or addition — Aadhaar centre only.</li><li><b>Photo and biometrics</b> update — at a centre.</li><li>Name and date-of-birth corrections — at a centre with documents, subject to limits.</li></ul>
<h3>Fees</h3><p>UIDAI charges a fixed fee for updates, which may change over time. Check the current fee on the portal and always take a receipt.</p>
<p><b>Safety:</b> Never share your Aadhaar number or OTP with anyone. UIDAI never calls to ask for OTP or bank details.</p>`
  }
},
{
  id: "pan-card-banayein",
  category: "documents",
  date: "2026-12-20",
  title: { hi: "PAN Card kaise banayein: Instant e-PAN aur aam aavedan", en: "How to get a PAN Card: Instant e-PAN and regular application" },
  excerpt: { hi: "Aadhaar hai to Instant e-PAN jaldi ban sakta hai. PAN-Aadhaar link aur sudhaar ki jaankari bhi yahan hai.", en: "With Aadhaar, an Instant e-PAN can be issued quickly. PAN-Aadhaar linking and correction details are covered too." },
  tags: ["pan card", "e-pan", "income tax", "pan aadhaar link"],
  official: { name: "incometax.gov.in", url: "https://www.incometax.gov.in" },
  body: {
    hi: `<h3>PAN kyun chahiye?</h3><p>PAN (Permanent Account Number) bank account, aaykar (ITR), bade len-den aur kai sarkari kaamon me lagta hai. Ek vyakti ka ek hi PAN hona chahiye — do PAN rakhna niyam ke khilaf hai.</p>
<h3>Instant e-PAN</h3><p>Aaykar vibhag ke portal <b>incometax.gov.in</b> par Aadhaar aadharit <b>Instant e-PAN</b> ki suvidha hai, jisme Aadhaar OTP se eKYC hota hai aur e-PAN email par aa jata hai. Iske liye Aadhaar se mobile number juda hona chahiye aur pehle se PAN na bana ho.</p>
<h3>Aam aavedan / sudhaar</h3><ul><li>Protean (purana NSDL) ya UTIITSL ke official portal se naya PAN, sudhaar ya dobara card ke liye aavedan karein.</li><li>Photo, hastakshar aur dastavej ki saaf copy taiyaar rakhein.</li></ul>
<h3>PAN-Aadhaar link</h3><p>PAN ko Aadhaar se link karna zaroori hai, warna PAN nishkriya (inoperative) ho sakta hai aur kai kaam ruk sakte hain. Link ki sthiti aaykar portal par check karein.</p>
<p><b>Dhyaan dein:</b> Shulk aur niyam badal sakte hain. Sirf official portal ka istemal karein, nakli website se bachein.</p>`,
    en: `<h3>Why do you need a PAN?</h3><p>PAN is required for bank accounts, income-tax returns, large transactions and many government services. One person should have only one PAN.</p>
<h3>Instant e-PAN</h3><p>The Income Tax portal <b>incometax.gov.in</b> offers Aadhaar-based <b>Instant e-PAN</b>: eKYC through Aadhaar OTP, and the e-PAN arrives by email. Your mobile must be linked to Aadhaar and you should not already have a PAN.</p>
<h3>Regular application / correction</h3><ul><li>Apply through the official Protean (formerly NSDL) or UTIITSL portals for a new PAN, correction or reprint.</li><li>Keep clear copies of your photo, signature and documents ready.</li></ul>
<h3>PAN-Aadhaar linking</h3><p>PAN must be linked with Aadhaar, otherwise it can become inoperative. Check your link status on the Income Tax portal.</p>
<p><b>Note:</b> Fees and rules can change. Use only official portals and avoid look-alike websites.</p>`
  }
},
{
  id: "up-police-si-bharti",
  category: "naukri",
  date: "2026-12-22",
  title: { hi: "UP Police SI Bharti 2026: form, yogyata aur antim tareekh", en: "UP Police SI Recruitment 2026: Form, eligibility and last date" },
  excerpt: { hi: "UP me Sub-Inspector ke padon par bharti hai. Graduation zaroori hai, form sirf official website se bharein aur antim tareekh se pehle jama karein.", en: "Sub-Inspector posts are open in UP. Graduation is required; apply only on the official website before the last date." },
  tags: ["up police", "si", "sub inspector", "bharti", "vacancy", "naukri", "uppbpb"],
  official: { name: "uppbpb.gov.in", url: "https://uppbpb.gov.in" },
  body: {
    hi: `<h3>Bharti ki mukhya baatein</h3><p>Uttar Pradesh Police me Sub-Inspector (SI) ke padon par bharti nikli hai, jisme Civil Police, PAC Platoon Commander aur Special Security Force ke pad shamil hain. Kul padon, aarakshan aur chayan prakriya ki sahi jaankari <b>official vigyapan</b> me hi dekhein.</p>
<h3>Yogyata (aam taur par)</h3><ul><li>Kisi manyata prapt vishvavidyalaya se <b>graduation</b> poora ho.</li><li>Aayu seema vigyapan me di gayi tareekh ke hisaab se hoti hai; aarakshit vargon ko niyamanusar chhoot milti hai.</li><li>Sharirik mapdand (lambai, chhati, daud) bhi hote hain.</li></ul>
<h3>Form bharte samay dhyaan dein</h3><ul><li>Form sirf <b>uppbpb.gov.in</b> par bharein. OTR (One Time Registration) pehle karna pad sakta hai.</li><li>Photo live li ja sakti hai, isliye chehra saaf dikhe, topi/mask na ho.</li><li><b>Post preference</b> aur jaankari dhyaan se bharein — submit ke baad sudhaar ka mauka nahi mil sakta.</li><li>Shulk online jama karein aur form ki copy save karke rakhein.</li></ul>
<p><b>Zaroori:</b> Antim tareekh, shulk aur niyam badal sakte hain. Form bharne se pehle official vigyapan poora padhein aur kisi ke kehne par paisa na dein — sarkari naukri me sifarish ke naam par paisa maangna dhokha hai.</p>`,
    en: `<h3>Key points</h3><p>Uttar Pradesh Police has announced Sub-Inspector (SI) recruitment covering Civil Police, PAC Platoon Commander and Special Security Force posts. Always confirm total posts, reservation and the selection process in the <b>official notification</b>.</p>
<h3>Eligibility (general)</h3><ul><li><b>Graduation</b> from a recognised university.</li><li>Age limits apply as on the date given in the notification, with relaxations for reserved categories as per rules.</li><li>Physical standards (height, chest, running) also apply.</li></ul>
<h3>While filling the form</h3><ul><li>Apply only on <b>uppbpb.gov.in</b>. One Time Registration (OTR) may be required first.</li><li>A live photo may be captured, so keep your face clearly visible without cap or mask.</li><li>Fill <b>post preference</b> and all details carefully — corrections may not be allowed after submission.</li><li>Pay the fee online and save a copy of the form.</li></ul>
<p><b>Important:</b> Last dates, fees and rules can change. Read the full official notification before applying, and never pay anyone promising a government job.</p>`
  }
},
{
  id: "up-scholarship",
  category: "shiksha",
  date: "2026-12-20",
  title: { hi: "UP Scholarship: chhatron ke liye aavedan aur zaroori dastavej", en: "UP Scholarship: How students can apply and documents needed" },
  excerpt: { hi: "Pre-matric aur post-matric scholarship ke liye aavedan official portal se hota hai. Aay praman patra aur bank jaankari sahi rakhein.", en: "Pre-matric and post-matric scholarship applications are made on the official portal. Keep income certificate and bank details correct." },
  tags: ["scholarship", "chhatravritti", "up", "student", "padhai"],
  official: { name: "scholarship.up.gov.in", url: "https://scholarship.up.gov.in" },
  body: {
    hi: `<h3>Scholarship kya hai?</h3><p>UP sarkar patra chhatron ko padhai ke liye chhatravritti (scholarship) aur shulk pratipurti deti hai. Ye aam taur par <b>pre-matric</b> (kaksha 9-10) aur <b>post-matric</b> (kaksha 11 se upar) shreniyon me hoti hai.</p>
<h3>Aavedan kaise karein?</h3><ol><li>Official portal <b>scholarship.up.gov.in</b> par registration karein.</li><li>Apni kaksha, sansthan aur bank jaankari dhyaan se bharein.</li><li>Form ka print nikaalkar sansthan (school/college) me jama karein, jahan se aage jaanch hoti hai.</li></ol>
<h3>Zaroori dastavej</h3><ul><li>Aadhaar card</li><li>Aay praman patra (income certificate)</li><li>Jati praman patra (yadi lagu ho)</li><li>Pichli kaksha ki marksheet</li><li>Bank passbook (khata Aadhaar se juda ho to bhugtan aasan hota hai)</li></ul>
<p><b>Dhyaan dein:</b> Har saal ki antim tareekh aur aay seema alag ho sakti hai. Portal par taaza samay-sarini (time table) zaroor dekhein aur form antim din ka intezaar kiye bina bharein.</p>`,
    en: `<h3>What is the scholarship?</h3><p>The UP government gives scholarships and fee reimbursement to eligible students, generally in <b>pre-matric</b> (classes 9-10) and <b>post-matric</b> (class 11 and above) categories.</p>
<h3>How to apply</h3><ol><li>Register on the official portal <b>scholarship.up.gov.in</b>.</li><li>Fill in your class, institution and bank details carefully.</li><li>Print the form and submit it to your school/college for verification.</li></ol>
<h3>Documents needed</h3><ul><li>Aadhaar card</li><li>Income certificate</li><li>Caste certificate (if applicable)</li><li>Previous class marksheet</li><li>Bank passbook (Aadhaar-seeded account helps payment)</li></ul>
<p><b>Note:</b> Deadlines and income limits can change every year. Check the latest timetable on the portal and do not wait for the last day.</p>`
  }
},
{
  id: "personal-loan-savdhani",
  category: "finance",
  date: "2026-12-19",
  title: { hi: "Personal Loan lene se pehle ye 7 baatein zaroor samjhein", en: "7 things to understand before taking a personal loan" },
  excerpt: { hi: "Sirf EMI nahi, kul wapas dene wali rakam dekhein. Nakli loan app aur OTP dhokhe se bachein.", en: "Look at the total repayment, not just the EMI. Beware of fake loan apps and OTP fraud." },
  tags: ["personal loan", "emi", "byaj", "interest", "dhokha", "fraud", "app loan"],
  official: { name: "rbi.org.in", url: "https://www.rbi.org.in" },
  body: {
    hi: `<h3>Loan se pehle ye samjhein</h3><ol>
<li><b>Kul rakam:</b> EMI chhoti lag sakti hai, lekin byaj milakar kul kitna wapas dena padega, ye pehle gin lein.</li>
<li><b>Byaj dar:</b> Saalana byaj dar (interest rate) likhit me lein, sirf mahine ka hisaab na dekhein.</li>
<li><b>Chhupe shulk:</b> Processing fee, late payment charge aur foreclosure charge poochhein.</li>
<li><b>Samay:</b> Zyada lambe samay ka loan EMI kam karta hai, lekin kul byaj badha deta hai.</li>
<li><b>Lender kaun hai?</b> Sirf bank ya RBI me panjikrit NBFC se loan lein. App ka naam RBI ki suchi me check karein.</li>
<li><b>Advance paisa na dein:</b> Loan dene se pehle "file charge / security" ke naam par paisa maangna aam dhokha hai.</li>
<li><b>OTP kabhi na dein:</b> Bank ya loan company OTP, PIN ya CVV kabhi nahi maangti.</li></ol>
<h3>Aadhaar/PAN se loan?</h3><p>Aadhaar ya PAN sirf pehchan ke dastavej hain, inse apne aap loan nahi milta. Loan aapki aay, credit history aur lender ke niyamon par nirbhar karta hai.</p>
<p><b>Savdhani:</b> Ye jaankari sirf samjhane ke liye hai, loan lene ki salah nahi. Koi bhi samjhota karne se pehle shartein padhein aur zaroorat pade to bank jaakar baat karein.</p>`,
    en: `<h3>Understand these before borrowing</h3><ol>
<li><b>Total repayment:</b> The EMI may look small; calculate the total amount you will repay including interest.</li>
<li><b>Interest rate:</b> Get the annual interest rate in writing, not just a monthly figure.</li>
<li><b>Hidden charges:</b> Ask about processing fees, late-payment charges and foreclosure charges.</li>
<li><b>Tenure:</b> A longer tenure lowers the EMI but increases total interest.</li>
<li><b>Who is the lender?</b> Borrow only from a bank or an RBI-registered NBFC. Check the app/lender on RBI's list.</li>
<li><b>No advance payment:</b> Demanding money upfront as "file charge" or "security" is a common fraud.</li>
<li><b>Never share OTP:</b> Banks and lenders never ask for OTP, PIN or CVV.</li></ol>
<h3>Loan on Aadhaar/PAN?</h3><p>Aadhaar and PAN are only identity documents; they do not by themselves get you a loan. Approval depends on income, credit history and the lender's rules.</p>
<p><b>Caution:</b> This is general information, not advice to borrow. Read all terms before signing anything.</p>`
  }
},
{
  id: "voter-id-banayein",
  category: "documents",
  date: "2026-12-19",
  title: { hi: "Voter ID: naya naam jodna, sudhaar aur card download", en: "Voter ID: New registration, corrections and card download" },
  excerpt: { hi: "18 saal poore hone par matdata suchi me naam judwa sakte hain. Form 6 aur e-EPIC download ki jaankari yahan hai.", en: "Once you turn 18, you can register as a voter. Form 6 and e-EPIC download details are here." },
  tags: ["voter id", "matdata", "form 6", "e-epic", "chunav"],
  official: { name: "voters.eci.gov.in", url: "https://voters.eci.gov.in" },
  body: {
    hi: `<h3>Naam kab jud sakta hai?</h3><p>18 saal ki aayu poori karne par aap matdata suchi me naam judwa sakte hain. Iske liye <b>Form 6</b> bhara jata hai.</p>
<h3>Aavedan kaise karein?</h3><ol><li>Chunav Aayog ke official portal <b>voters.eci.gov.in</b> par jayein.</li><li>Mobile number se login karke Form 6 bharein.</li><li>Photo, aayu praman aur pata praman upload karein.</li><li>Jaanch ke baad naam suchi me jud jata hai aur EPIC card banta hai.</li></ol>
<h3>Sudhaar aur download</h3><ul><li>Naam, pata aadi me sudhaar ke liye portal par sambandhit form bharein.</li><li>e-EPIC (digital voter card) portal se download kiya ja sakta hai.</li><li>Apna naam suchi me hai ya nahi, portal par khoj kar check karein.</li></ul>
<p><b>Dhyaan dein:</b> Chunav se pehle suchi band hone ki tareekh hoti hai, isliye samay rehte aavedan karein.</p>`,
    en: `<h3>When can you register?</h3><p>You can register as a voter after turning 18 by filling <b>Form 6</b>.</p>
<h3>How to apply</h3><ol><li>Go to the Election Commission's official portal <b>voters.eci.gov.in</b>.</li><li>Log in with your mobile number and fill Form 6.</li><li>Upload photo, age proof and address proof.</li><li>After verification your name is added and the EPIC card is issued.</li></ol>
<h3>Corrections and download</h3><ul><li>Use the relevant form on the portal for name or address corrections.</li><li>The e-EPIC (digital voter card) can be downloaded from the portal.</li><li>Search the electoral roll on the portal to confirm your name.</li></ul>
<p><b>Note:</b> Electoral rolls close before elections, so apply in time.</p>`
  }
},
{
  id: "pm-awas-yojana",
  category: "yojana",
  date: "2026-12-18",
  title: { hi: "PM Awas Yojana: ghar banane me sarkari madad kise milti hai", en: "PM Awas Yojana: Who gets government help to build a house" },
  excerpt: { hi: "Gramin aur shahari, dono ke liye alag vyavastha hai. Patra suchi aur aavedan ki sahi jaankari official portal par hi milti hai.", en: "There are separate arrangements for rural and urban areas. Eligibility lists and applications are only on the official portals." },
  tags: ["pm awas", "ghar", "awas yojana", "pmay", "makan"],
  official: { name: "pmayg.nic.in", url: "https://pmayg.nic.in" },
  body: {
    hi: `<h3>Yojana kya hai?</h3><p>Pradhan Mantri Awas Yojana ke tahat patra parivaron ko pakka ghar banane me aarthik madad milti hai. <b>Gramin</b> kshetra ke liye PMAY-G aur <b>shahari</b> kshetra ke liye PMAY-U alag-alag chalte hain, dono ke niyam alag hain.</p>
<h3>Patra kaun hota hai?</h3><ul><li>Aam taur par ve parivar jinke paas pakka ghar nahi hai.</li><li>Gramin me chayan samajik-arthik janganna aur sthaniya jaanch ke aadhar par suchi banti hai.</li><li>Madad ki rakam kishton me, nirmaan ke charan ke hisaab se milti hai.</li></ul>
<h3>Jaankari kahan dekhein?</h3><p>Gramin ke liye <b>pmayg.nic.in</b> par labharthi suchi aur sthiti dekhi ja sakti hai. Shahari ke liye apne nagar nikay ya PMAY-U portal par sampark karein.</p>
<p><b>Savdhani:</b> Suchi me naam judwane ke naam par paisa maangne walon se bachein. Koi shikayat ho to block / jila karyalaya me likhit me dein.</p>`,
    en: `<h3>What is the scheme?</h3><p>Under Pradhan Mantri Awas Yojana, eligible families receive financial assistance to build a pucca house. <b>Rural</b> areas are covered by PMAY-G and <b>urban</b> areas by PMAY-U, with different rules.</p>
<h3>Who is eligible?</h3><ul><li>Generally, families without a pucca house.</li><li>In rural areas, lists are prepared from socio-economic census data and local verification.</li><li>Assistance is paid in instalments linked to construction stages.</li></ul>
<h3>Where to check</h3><p>For rural areas, beneficiary lists and status are on <b>pmayg.nic.in</b>. For urban areas, contact your municipal body or the PMAY-U portal.</p>
<p><b>Caution:</b> Beware of anyone demanding money to add your name to a list. Report complaints in writing at the block/district office.</p>`
  }
}
];

/* ---- Aur post: asal jaankari, official link ke saath.
   Tareekh/fees pakki na ho to post me official site par check likha hai. */
(function () {
  var columns = {
    "pm-kisan-samman-nidhi": "farmer", "ayushman-bharat-card": "govt",
    "up-police-si-bharti": "jobs", "up-scholarship": "govt",
    "pm-awas-yojana": "women", "ration-card-up": "govt",
    "aadhaar-update": "govt", "pan-card-banayein": "govt",
    "voter-id-banayein": "govt", "personal-loan-savdhani": "govt"
  };
  window.SITE_POSTS.forEach(function (p) { p.column = columns[p.id] || "govt"; p.state = /up|uttar/i.test(p.id + " " + (p.tags || []).join(" ")) ? "up" : "all"; });

  // [id, category, column, state, date, titleHi, titleEn, excerptHi, excerptEn, tags, officialName, officialUrl, pointsHi[], pointsEn[], jobInfo?]
  var X = [
  ["ssc-gd-constable","naukri","jobs","all","2026-12-22","SSC GD Constable Bharti: 10th pass ke liye form aur yogyata","SSC GD Constable Recruitment: Form and eligibility for 10th pass",
   "CAPF aur Assam Rifles me constable padon ke liye SSC GD bharti hoti hai. Form, tareekh aur fees official SSC website par check karein.","SSC conducts GD Constable recruitment for CAPF and Assam Rifles. Check form, dates and fees on the official SSC website.",
   ["ssc gd","constable","10th pass","bharti","capf","form-open"],"ssc.gov.in","https://ssc.gov.in",
   ["Yogyata aam taur par 10th pass hoti hai; aayu seema aur chhoot vigyapan me dekhein.","Chayan me computer pariksha, sharirik mapdand aur medical hota hai.","Form sirf ssc.gov.in par bharein, photo/signature ke size ka dhyaan rakhein."],
   ["Eligibility is generally 10th pass; check age limits and relaxations in the notification.","Selection includes a computer test, physical standards and medical examination.","Apply only on ssc.gov.in and follow photo/signature size rules."],
   {posts:"Official vigyapan me dekhein",salary:"Official vigyapan me dekhein",qualification:"10th pass (vigyapan anusar)",lastDate:"Official site par check karein"}],
  ["ssc-cgl","naukri","jobs","all","2026-12-22","SSC CGL: Graduate ke liye sarkari naukri, form kaise bharein","SSC CGL: Government jobs for graduates, how to apply",
   "SSC CGL se kendra sarkar ke kai pad bhare jate hain. Graduation zaroori hai, poori jaankari official vigyapan me padhein.","SSC CGL fills many central government posts. Graduation is required; read the official notification for full details.",
   ["ssc cgl","graduate","sarkari naukri","bharti","upcoming"],"ssc.gov.in","https://ssc.gov.in",
   ["Kisi manyata prapt vishvavidyalaya se graduation poora ho.","Pariksha ke charan aur pad-wise yogyata vigyapan me di hoti hai.","OTR aur form sirf official SSC portal par karein."],
   ["Graduation from a recognised university is required.","Exam stages and post-wise eligibility are given in the notification.","Complete OTR and the form only on the official SSC portal."],
   {posts:"Official vigyapan me dekhein",salary:"Pad ke anusar, vigyapan me dekhein",qualification:"Graduation",lastDate:"Official site par check karein"}],
  ["rrb-ntpc","naukri","jobs","all","2026-12-21","Railway RRB NTPC Bharti: form, yogyata aur chayan","Railway RRB NTPC Recruitment: Form, eligibility and selection",
   "Railway me NTPC padon ke liye RRB bharti nikalti hai. 12th/graduate pad alag hote hain, official RRB site par dekhein.","RRB recruits for NTPC posts in Railways. 12th-pass and graduate posts differ; check the official RRB website.",
   ["railway","rrb ntpc","bharti","naukri","form-open"],"indianrailways.gov.in","https://indianrailways.gov.in",
   ["Pad ke hisaab se 12th ya graduation maanga jata hai.","Form apne RRB zone ki official website se bharein.","Ek se zyada aavedan se bachein, niyam vigyapan me padhein."],
   ["Posts require 12th pass or graduation depending on the post.","Apply through your RRB zone's official website.","Avoid multiple applications; read the rules in the notification."],
   {posts:"Official vigyapan me dekhein",salary:"Pad ke anusar, vigyapan me dekhein",qualification:"12th / Graduation (pad anusar)",lastDate:"Official site par check karein"}],
  ["ibps-clerk","naukri","jobs","all","2026-12-21","IBPS Clerk Bharti: bank me naukri, yogyata aur form","IBPS Clerk Recruitment: Bank jobs, eligibility and form",
   "Sarkari bankon me clerk padon ke liye IBPS pariksha hoti hai. Graduation aur computer jaankari aam taur par chahiye.","IBPS conducts the clerk exam for public sector banks. Graduation and computer knowledge are generally required.",
   ["ibps clerk","bank bharti","graduate","naukri","upcoming"],"ibps.in","https://www.ibps.in",
   ["Graduation poora ho, sthaniya bhasha ki jaankari faydemand hai.","Prelims aur mains pariksha hoti hai.","Form aur fees sirf ibps.in par check karke bharein."],
   ["Graduation is required; local language knowledge helps.","Selection has prelims and mains exams.","Check the form and fees only on ibps.in before applying."],
   {posts:"Official vigyapan me dekhein",salary:"Bank niyamanusar, vigyapan me dekhein",qualification:"Graduation",lastDate:"Official site par check karein"}],
  ["upsssc-pet","naukri","jobs","up","2026-12-20","UPSSSC PET: UP ke group C padon ke liye pehli pariksha","UPSSSC PET: First exam for UP Group C posts",
   "UP me kai group C bhartiyon ke liye PET score chahiye. Aavedan aur tareekh UPSSSC ki official site par dekhein.","PET score is needed for many UP Group C recruitments. Check applications and dates on the official UPSSSC website.",
   ["upsssc pet","up bharti","group c","naukri","up","last-date"],"upsssc.gov.in","https://upsssc.gov.in",
   ["PET ke liye aam taur par 10th pass hona chahiye.","PET score se aage ki bhartiyon me shortlist hota hai.","Form sirf upsssc.gov.in par bharein."],
   ["PET generally requires 10th pass.","PET score is used to shortlist for later recruitments.","Apply only on upsssc.gov.in."],
   {posts:"PET score aadharit bhartiyan",salary:"Pad ke anusar",qualification:"10th pass (vigyapan anusar)",lastDate:"Official site par check karein"}],
  ["agniveer-army","naukri","jobs","all","2026-12-20","Agniveer Army Bharti: yogyata, rally aur online form","Agniveer Army Recruitment: Eligibility, rally and online form",
   "Bharatiya Sena me Agniveer bharti online aavedan se shuru hoti hai. Aayu aur yogyata official vigyapan me dekhein.","Agniveer recruitment in the Indian Army starts with an online application. Check age and eligibility in the official notification.",
   ["agniveer","army bharti","rally","naukri","upcoming"],"joinindianarmy.nic.in","https://joinindianarmy.nic.in",
   ["Pad ke hisaab se 10th/12th yogyata hoti hai.","Online pariksha ke baad rally, sharirik aur medical hota hai.","Form sirf joinindianarmy.nic.in par bharein, kisi ko paisa na dein."],
   ["Eligibility is 10th/12th depending on the post.","After the online test there is rally, physical and medical.","Apply only on joinindianarmy.nic.in and never pay anyone."],
   {posts:"Official vigyapan me dekhein",salary:"Official vigyapan me dekhein",qualification:"10th / 12th (pad anusar)",lastDate:"Official site par check karein"}],
  ["ctet","naukri","jobs","all","2026-12-19","CTET: Teacher banne ke liye pariksha ki jaankari","CTET: Exam information to become a teacher",
   "Kendriya vidyalayon aur kai rajyon me teacher bharti ke liye CTET certificate chahiye. Form CBSE ki official site par dekhein.","CTET certificate is needed for teacher recruitment in Kendriya Vidyalayas and many states. Check the form on CBSE's official website.",
   ["ctet","teacher bharti","cbse","naukri","form-open"],"ctet.nic.in","https://ctet.nic.in",
   ["Paper 1 kaksha 1-5 aur Paper 2 kaksha 6-8 ke liye hota hai.","Yogyata me D.El.Ed/B.Ed jaise prashikshan shamil hote hain.","Tareekh aur fees ctet.nic.in par check karein."],
   ["Paper 1 is for classes 1-5 and Paper 2 for classes 6-8.","Eligibility includes training such as D.El.Ed/B.Ed.","Check dates and fees on ctet.nic.in."],
   {posts:"Certificate pariksha hai",salary:"Bharti ke pad anusar",qualification:"D.El.Ed / B.Ed (niyam anusar)",lastDate:"Official site par check karein"}],
  ["sukanya-samriddhi","mahila","women","all","2026-12-22","Sukanya Samriddhi Yojana: beti ke liye bachat khata","Sukanya Samriddhi Yojana: Savings account for your daughter",
   "Beti ke naam par post office ya bank me khata khulta hai, byaj aur tax labh sarkari niyamon se milta hai.","An account is opened in a daughter's name at a post office or bank, with interest and tax benefits under government rules.",
   ["sukanya samriddhi","beti","mahila","bachat","ssy"],"nsiindia.gov.in","https://www.nsiindia.gov.in",
   ["Khata beti ki chhoti aayu me khola jata hai, aayu seema niyamon me dekhein.","Saalana jama ki nyuntam aur adhiktam seema hoti hai.","Byaj dar sarkar samay-samay par tay karti hai, taaza dar official site par dekhein."],
   ["The account is opened while the daughter is young; check the age limit in the rules.","There are minimum and maximum yearly deposit limits.","Interest is set by the government from time to time; check the latest rate officially."]],
  ["pm-matru-vandana","mahila","women","all","2026-12-21","PM Matru Vandana Yojana: garbhavati mahilaon ko aarthik madad","PM Matru Vandana Yojana: Financial help for pregnant women",
   "Pehle bachche par patra garbhavati aur stanpan karane wali mahilaon ko kishton me madad milti hai. Aavedan Anganwadi se hota hai.","Eligible pregnant and lactating women receive instalment assistance for the first child. Apply through the Anganwadi centre.",
   ["matru vandana","mahila","garbhavati","pmmvy"],"wcd.nic.in","https://wcd.nic.in",
   ["Panjikaran Anganwadi kendra ya sambandhit vibhag se karayein.","Bank khata aur Aadhaar jaankari sahi rakhein taaki kist na ruke.","Rakam aur shartein taaza nirdeshon me check karein."],
   ["Register at the Anganwadi centre or the concerned department.","Keep bank and Aadhaar details correct so instalments do not stop.","Check the amount and conditions in the latest guidelines."]],
  ["kanya-sumangala-up","mahila","women","up","2026-12-20","Kanya Sumangala Yojana UP: betiyon ko charan-wise madad","Kanya Sumangala Yojana UP: Stage-wise help for daughters",
   "UP me beti ke janm se padhai tak alag-alag charanon me aarthik madad milti hai. Aavedan official portal se karein.","In UP, daughters receive financial help at different stages from birth to education. Apply on the official portal.",
   ["kanya sumangala","up","beti","mahila","up"],"mksy.up.gov.in","https://mksy.up.gov.in",
   ["Parivar ki aay aur anya shartein portal par padhein.","Har charan ke liye samay par aavedan karna zaroori hai.","Bank khata mata-pita/beti ke naam sahi rakhein."],
   ["Read family income and other conditions on the portal.","Apply in time for each stage.","Keep the bank account details correct."]],
  ["lakhpati-didi","mahila","women","all","2026-12-19","Lakhpati Didi Yojana: swayam sahayata samooh se aay badhayein","Lakhpati Didi Yojana: Raise income through self-help groups",
   "Mahila swayam sahayata samooh ki sadasyon ko prashikshan aur aajeevika madad milti hai. Jaankari DAY-NRLM se lein.","Women self-help group members get training and livelihood support. Get details from DAY-NRLM.",
   ["lakhpati didi","mahila","shg","swayam sahayata"],"aajeevika.gov.in","https://aajeevika.gov.in",
   ["Pehle apne kshetra ke swayam sahayata samooh se juden.","Prashikshan aur rin ki jaankari block karyalaya se milegi.","Koi bhi shulk maange to pehle aadhikarik jaankari jaanchein."],
   ["First join a self-help group in your area.","Training and loan details are available at the block office.","Verify officially before paying any fee to anyone."]],
  ["pm-fasal-bima","kisan","farmer","all","2026-12-22","PM Fasal Bima Yojana: fasal kharab ho to bima ka sahara","PM Fasal Bima Yojana: Insurance support if crops are damaged",
   "Fasal nuksan par bima daava mil sakta hai. Panjikaran ki antim tareekh har mausam me official portal par check karein.","Insurance claims can help after crop loss. Check the registration last date each season on the official portal.",
   ["fasal bima","kisan","pmfby","crop insurance"],"pmfby.gov.in","https://pmfby.gov.in",
   ["Rin lene wale aur bina rin wale, dono kisan jud sakte hain.","Fasal katne ke prayog aur daave ki prakriya niyamon se hoti hai.","Nuksan ho to turant bima company/bank ko soochit karein."],
   ["Both loanee and non-loanee farmers can join.","Crop-cutting experiments and claims follow the rules.","Report damage immediately to the insurer/bank."]],
  ["kisan-credit-card","kisan","farmer","all","2026-12-21","Kisan Credit Card (KCC): kheti ke liye rin ki jaankari","Kisan Credit Card (KCC): Loan information for farming",
   "KCC se kheti ke kharch ke liye bank se rin mil sakta hai. Byaj aur seema bank ke niyamon par nirbhar hai.","KCC helps farmers get bank credit for farming expenses. Interest and limits depend on bank rules.",
   ["kisan credit card","kcc","kisan loan","farmer"],"pmkisan.gov.in","https://pmkisan.gov.in",
   ["Bhumi record, Aadhaar aur bank jaankari taiyaar rakhein.","Samay par bhugtan par byaj me chhoot ke niyam ho sakte hain.","Rin lene se pehle kul wapas rakam samajh lein."],
   ["Keep land records, Aadhaar and bank details ready.","Timely repayment may get interest benefits under rules.","Understand total repayment before borrowing."]],
  ["pm-kusum","kisan","farmer","all","2026-12-20","PM-KUSUM Yojana: khet me solar pump par subsidy","PM-KUSUM Yojana: Subsidy for solar pumps in fields",
   "Kisan solar pump lagane par kendra aur rajya se subsidy mil sakti hai. Aavedan rajya ke official portal se hota hai.","Farmers may get central and state subsidy for solar pumps. Applications are through the state official portal.",
   ["pm kusum","solar pump","kisan","subsidy"],"mnre.gov.in","https://mnre.gov.in",
   ["Subsidy ka pratishat rajya aur shreni ke hisaab se badalta hai.","Pehle apne rajya ki taaza suchi aur antim tareekh dekhein.","Vendor ko paisa dene se pehle aadhikarik pushti karein."],
   ["Subsidy percentage varies by state and category.","First check your state's latest list and last date.","Confirm officially before paying any vendor."]],
  ["soil-health-card","kisan","farmer","all","2026-12-19","Soil Health Card: mitti jaanch se sahi khaad ka upyog","Soil Health Card: Use the right fertiliser with soil testing",
   "Mitti ki jaanch se pata chalta hai ki khet ko kaun si khaad kitni chahiye. Card krishi vibhag se banta hai.","Soil testing shows which fertiliser your field needs and how much. The card is issued through the agriculture department.",
   ["soil health card","mitti jaanch","kisan","khaad"],"soilhealth.dac.gov.in","https://soilhealth.dac.gov.in",
   ["Mitti ka namuna sahi tareeke se lein, krishi adhikari se poochhein.","Report ke hisaab se khaad daalne se kharch aur nuksan dono bachte hain.","Card ki jaankari official portal par dekhi ja sakti hai."],
   ["Take the soil sample correctly; ask the agriculture officer.","Fertilising as per the report saves cost and avoids damage.","Card details can be seen on the official portal."]],
  ["pm-vishwakarma","yojana","govt","all","2026-12-22","PM Vishwakarma Yojana: karigaron ko prashikshan aur rin madad","PM Vishwakarma Yojana: Training and loan support for artisans",
   "Paramparik karigaron ko prashikshan, toolkit aur rin me madad milti hai. Panjikaran CSC se hota hai.","Traditional artisans get training, toolkit and loan support. Registration is through CSC centres.",
   ["pm vishwakarma","karigar","yojana","toolkit"],"pmvishwakarma.gov.in","https://pmvishwakarma.gov.in",
   ["Patra vyavasayon ki suchi official portal par dekhein.","Panjikaran ke liye Aadhaar aur bank jaankari chahiye.","Rin ki shartein bank ke niyamon se tay hoti hain."],
   ["Check the list of eligible trades on the official portal.","Aadhaar and bank details are needed for registration.","Loan terms are decided by bank rules."]],
  ["pm-svanidhi","yojana","govt","all","2026-12-21","PM SVANidhi: rehdi-patri walon ke liye chhota rin","PM SVANidhi: Small loans for street vendors",
   "Street vendor ko kaam ke liye chhota rin mil sakta hai, samay par bhugtan par aage badi rakam ka mauka milta hai.","Street vendors can get a small working loan, with a chance of a larger amount after timely repayment.",
   ["pm svanidhi","street vendor","rehdi patri","loan"],"pmsvanidhi.mohua.gov.in","https://pmsvanidhi.mohua.gov.in",
   ["Vendor certificate ya nagar nikay ki suchi me naam madad karta hai.","Aavedan official portal ya bank se karein.","Byaj subsidy ke niyam portal par padhein."],
   ["A vendor certificate or municipal list entry helps.","Apply on the official portal or through a bank.","Read interest subsidy rules on the portal."]],
  ["pm-mudra-loan","finance","govt","all","2026-12-20","PM Mudra Loan: chhota vyavasay shuru karne ke liye rin","PM Mudra Loan: Loans to start a small business",
   "Chhote vyavasay ke liye bank/NBFC se Mudra rin mil sakta hai. Rin manzoori aapke vyavasay aur dastavejon par nirbhar hai.","Mudra loans from banks/NBFCs can support a small business. Approval depends on your business and documents.",
   ["mudra loan","vyavasay","pmmy","finance"],"mudra.org.in","https://www.mudra.org.in",
   ["Vyavasay yojana aur kharch ka hisaab taiyaar rakhein.","Byaj dar lender tay karta hai, likhit me lein.","Loan ke naam par advance paisa maangne walon se bachein."],
   ["Keep a business plan and cost estimate ready.","The lender sets the interest rate; get it in writing.","Beware of anyone demanding advance money for a loan."]],
  ["atal-pension","finance","govt","all","2026-12-19","Atal Pension Yojana: budhape ke liye mahina pension","Atal Pension Yojana: Monthly pension for old age",
   "Bank khate se har mahine chhoti rakam katkar 60 saal ke baad pension ka pravdhan hai. Rakam aayu aur chuni pension par nirbhar hai.","A small monthly amount from your bank account provides pension after age 60. The amount depends on age and chosen pension.",
   ["atal pension","apy","pension","finance"],"npscra.nsdl.co.in","https://npscra.nsdl.co.in",
   ["Khata bank ya post office se khulta hai.","Kist rukne par late shulk lag sakta hai.","Pension vikalp aur niyam official jaankari me padhein."],
   ["The account opens at a bank or post office.","Late instalments may attract charges.","Read pension options and rules in official information."]],
  ["jan-dhan-khata","finance","govt","all","2026-12-18","Jan Dhan Khata: bina minimum balance ke bank khata","Jan Dhan Account: Bank account without minimum balance",
   "PM Jan Dhan Yojana me aam aadmi ke liye saral bank khata khulta hai. Overdraft aur bima ke niyam sharton ke saath hote hain.","PM Jan Dhan Yojana offers simple bank accounts for everyone. Overdraft and insurance have conditions.",
   ["jan dhan","bank khata","pmjdy","finance"],"pmjdy.gov.in","https://pmjdy.gov.in",
   ["Aadhaar aur photo se khata khul sakta hai.","RuPay card aur mobile banking ki suvidha mil sakti hai.","Khata sakriya rakhein taaki sarkari labh seedha aaye."],
   ["An account can be opened with Aadhaar and photo.","RuPay card and mobile banking facilities may be available.","Keep the account active so government benefits arrive directly."]],
  ["ujjwala-yojana","mahila","women","all","2026-12-18","PM Ujjwala Yojana: mahilaon ko muft LPG connection","PM Ujjwala Yojana: Free LPG connection for women",
   "Patra parivar ki mahila ke naam par LPG connection milta hai. Aavedan gas agency ya official portal se karein.","Eligible families get an LPG connection in a woman's name. Apply through a gas agency or the official portal.",
   ["ujjwala","lpg","gas connection","mahila"],"pmuy.gov.in","https://www.pmuy.gov.in",
   ["Aadhaar, ration card aur bank jaankari taiyaar rakhein.","Refill par subsidy ke niyam samay ke saath badalte hain.","Connection ke naam par zyada paisa maange to agency se rasid maangein."],
   ["Keep Aadhaar, ration card and bank details ready.","Refill subsidy rules change over time.","Ask for a receipt if anyone demands extra money."]],
  ["driving-licence","documents","govt","all","2026-12-22","Driving Licence: learner aur permanent licence kaise banayein","Driving Licence: How to get learner and permanent licence",
   "Pehle learner licence, fir test ke baad permanent licence banta hai. Aavedan Parivahan portal se hota hai.","First a learner licence, then a permanent licence after the test. Apply on the Parivahan portal.",
   ["driving licence","parivahan","learner","dl"],"parivahan.gov.in","https://parivahan.gov.in",
   ["Aayu aur dastavej ke niyam rajya ke hisaab se dekhein.","Online test/appointment ki tareekh portal par milti hai.","Fees ki taaza jaankari portal par hi check karein."],
   ["Check age and document rules for your state.","Online test/appointment dates are on the portal.","Check current fees only on the portal."]],
  ["passport-banayein","documents","govt","all","2026-12-21","Passport kaise banayein: aavedan, appointment aur dastavej","How to get a Passport: Application, appointment and documents",
   "Passport ke liye online form, fees aur Passport Seva Kendra par appointment hota hai. Dastavej ki suchi portal par dekhein.","Passport needs an online form, fee and an appointment at a Passport Seva Kendra. See the document list on the portal.",
   ["passport","passport seva","documents"],"passportindia.gov.in","https://www.passportindia.gov.in",
   ["Naam, janm tithi aur pata ke dastavej me jaankari mili ho.","Appointment par asal dastavej le jayein.","Fees aur samay ki jaankari official portal par check karein."],
   ["Name, date of birth and address documents should match.","Carry original documents to the appointment.","Check fees and timelines on the official portal."]],
  ["aay-praman-patra-up","documents","govt","up","2026-12-20","Aay Praman Patra UP: online aavedan kaise karein","Income Certificate UP: How to apply online",
   "Scholarship aur yojanaon ke liye aay praman patra lagta hai. UP me aavedan e-District portal se hota hai.","Income certificate is needed for scholarships and schemes. In UP, apply on the e-District portal.",
   ["aay praman patra","income certificate","up","edistrict","up"],"edistrict.up.gov.in","https://edistrict.up.gov.in",
   ["Aadhaar, photo aur aay ki jaankari taiyaar rakhein.","Jaanch ke baad praman patra online download hota hai.","Vaigta (validity) ki jaankari praman patra par dekhein."],
   ["Keep Aadhaar, photo and income details ready.","After verification, download the certificate online.","Check validity printed on the certificate."]],
  ["digilocker","documents","govt","all","2026-12-19","DigiLocker: sarkari dastavej mobile me surakshit rakhein","DigiLocker: Keep government documents safe on mobile",
   "DigiLocker me Aadhaar, driving licence, marksheet jaise dastavej digital roop me milte hain.","DigiLocker provides digital documents like Aadhaar, driving licence and marksheets.",
   ["digilocker","digital document","aadhaar"],"digilocker.gov.in","https://www.digilocker.gov.in",
   ["Aadhaar se juda mobile number se khata khulta hai.","Jaari kiye gaye dastavej asal ke barabar maane ja sakte hain, niyam dekhein.","Password aur OTP kisi ke saath sajha na karein."],
   ["The account opens with the Aadhaar-linked mobile number.","Issued documents may be treated like originals; check the rules.","Never share your password or OTP."]],
  ["epfo-uan","finance","govt","all","2026-12-18","EPFO UAN: PF khata, balance aur KYC ki jaankari","EPFO UAN: PF account, balance and KYC information",
   "Naukri karne walon ka PF UAN number se judta hai. Balance aur KYC EPFO portal par check karein.","Employees' PF is linked with a UAN number. Check balance and KYC on the EPFO portal.",
   ["epfo","uan","pf balance","finance"],"epfindia.gov.in","https://www.epfindia.gov.in",
   ["UAN activate karke Aadhaar, PAN aur bank KYC poora karein.","Naukri badalne par purana PF naye khate me transfer karein.","PF nikaalne ke niyam EPFO portal par padhein."],
   ["Activate UAN and complete Aadhaar, PAN and bank KYC.","Transfer old PF to the new account when changing jobs.","Read PF withdrawal rules on the EPFO portal."]]
  ];

  X.forEach(function (r) {
    var p = {
      id: r[0], category: r[1], column: r[2], state: r[3], date: r[4],
      title: { hi: r[5], en: r[6] }, excerpt: { hi: r[7], en: r[8] },
      tags: r[9], official: { name: r[10], url: r[11] },
      body: {
        hi: "<h3>Mukhya baatein</h3><ul>" + r[12].map(function (x) { return "<li>" + x + "</li>"; }).join("") +
          "</ul><p><b>Dhyaan dein:</b> Tareekh, fees aur niyam badal sakte hain. Aavedan se pehle official website <b>" + r[10] + "</b> par taaza jaankari zaroor check karein. Kisi ko OTP, PIN ya advance paisa na dein.</p>",
        en: "<h3>Key points</h3><ul>" + r[13].map(function (x) { return "<li>" + x + "</li>"; }).join("") +
          "</ul><p><b>Note:</b> Dates, fees and rules can change. Always check the latest information on the official website <b>" + r[10] + "</b> before applying. Never share OTP, PIN or advance money with anyone.</p>"
      }
    };
    if (r[14]) p.jobInfo = r[14];
    window.SITE_POSTS.push(p);
  });
})();
