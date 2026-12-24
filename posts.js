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

/* ---- Asal jaankari update (22 Dec 2026): official vigyapan/portal se check karke
   bhari gayi hai. Jahan pakki jaankari nahi mili, wahan official site par
   check karne ko likha hai. Tareekh/fees badal sakti hain. */
(function () {
  var byId = {};
  window.SITE_POSTS.forEach(function (p) { byId[p.id] = p; });
  function set(id, data) {
    var p = byId[id]; if (!p) return;
    if (data.excerpt) p.excerpt = data.excerpt;
    if (data.body) p.body = data.body;
    if (data.jobInfo) p.jobInfo = data.jobInfo;
    p.date = "2026-12-22";
  }

  /* ===== NAUKRI POST ===== */

  set("up-police-si-bharti", {
    excerpt: { hi: "1,668 pad, form 5 Dec 2026 se 4 Jan 2027 tak khula hai. Graduation zaroori, vetan Pay Level 6 (₹35,400–1,12,400).", en: "1,668 posts, applications open 5 Dec 2026 to 4 Jan 2027. Graduation required, Pay Level 6 (₹35,400–1,12,400)." },
    jobInfo: { posts: "1,668 pad", salary: "₹35,400–1,12,400 (Level 6)", qualification: "Graduation", lastDate: "4 Jan 2027",
      dates: ["5 Dec 2026", "4 Jan 2027", "Pariksha tareekh baad me (official site dekhein)"],
      fees: ["₹500", "₹400"], jobType: "Sarkari naukri (UP Police)", place: "Uttar Pradesh" },
    body: {
      hi: `<h3>Mukhya jaankari</h3><ul><li><b>Kul pad: 1,668</b> — SI Civil Police 115, Platoon Commander PAC / SI Armed Police 1,513, SI Special Security Force 40.</li><li><b>Vetan:</b> Pay Level 6, ₹35,400 se ₹1,12,400 tak, saath me sarkari bhatte.</li><li><b>Form:</b> 5 December 2026 se <b>4 January 2027</b> tak, sirf uppbpb.gov.in par. Pehle OTR (One Time Registration) karna zaroori hai.</li></ul>
<h3>Yogyata aur umar</h3><ul><li>Manyata prapt vishvavidyalaya se <b>graduation</b> poora ho (4 Jan 2027 tak).</li><li><b>Umar 21 se 28 saal</b> (1 July 2026 ko); UP ke aarakshit vargon ko niyamanusar chhoot.</li><li>Sharirik mapdand (lambai, chhati) aur daud bhi hogi.</li></ul>
<h3>Fees</h3><ul><li>General / EWS / OBC: <b>₹500</b></li><li>SC / ST: <b>₹400</b> (online bhugtan, antim tareekh 4 Jan 2027)</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>uppbpb.gov.in par OTR karein (email/mobile baad me badla nahi jata, sahi daalein).</li><li>Form me post preference soch-samajhkar bharein — submit ke baad sudhaar nahi hota.</li><li>Live photo li ja sakti hai, chehra saaf rakhein, topi/mask na ho.</li><li>Fees jama karke form ki copy save kar lein.</li></ol>
<p><b>Dhyaan dein:</b> Vigyapan sankhya PRPB-B (SI Cadre)-25/2026 hai. Pariksha ki tareekh abhi ghoshit nahi hai, official site par dekhein. Naukri ke naam par paisa maangne walon se bachein.</p>`,
      en: `<h3>Key details</h3><ul><li><b>Total posts: 1,668</b> — SI Civil Police 115, Platoon Commander PAC / SI Armed Police 1,513, SI Special Security Force 40.</li><li><b>Salary:</b> Pay Level 6, ₹35,400 to ₹1,12,400, plus government allowances.</li><li><b>Form:</b> 5 December 2026 to <b>4 January 2027</b>, only on uppbpb.gov.in. One Time Registration (OTR) is mandatory first.</li></ul>
<h3>Eligibility and age</h3><ul><li><b>Graduation</b> from a recognised university, completed by 4 Jan 2027.</li><li><b>Age 21 to 28 years</b> as on 1 July 2026; relaxations for UP reserved categories as per rules.</li><li>Physical standards (height, chest) and running test also apply.</li></ul>
<h3>Fees</h3><ul><li>General / EWS / OBC: <b>₹500</b></li><li>SC / ST: <b>₹400</b> (online payment, last date 4 Jan 2027)</li></ul>
<h3>How to apply</h3><ol><li>Complete OTR on uppbpb.gov.in (email/mobile cannot be changed later, enter carefully).</li><li>Fill post preference thoughtfully — no correction after submission.</li><li>A live photo may be captured; keep your face clear, no cap/mask.</li><li>Pay the fee and save a copy of the form.</li></ol>
<p><b>Note:</b> Advertisement No. PRPB-B (SI Cadre)-25/2026. Exam date is not announced yet; check the official site. Never pay anyone promising this job.</p>`
    }
  });

  set("ssc-gd-constable", {
    excerpt: { hi: "2026 cycle ke 25,487 padon ka form band ho chuka hai, sharirik pariksha ho rahi hai. Agli bharti ka vigyapan ssc.gov.in par aayega.", en: "The 2026 cycle for 25,487 posts is closed and physical tests are under way. The next notification will appear on ssc.gov.in." },
    jobInfo: { posts: "25,487 (2026 cycle)", salary: "Pay Level 3 (₹21,700 se shuru)", qualification: "10th pass", lastDate: "Form band — agli bharti official site par dekhein",
      dates: ["1 Dec 2025 (2026 cycle)", "31 Dec 2025 (band)", "Sharirik pariksha Nov–Dec 2026"],
      fees: ["₹100", "Mahila / SC / ST / ESM: muft"], jobType: "Sarkari naukri (CAPF / Assam Rifles)", place: "Poora Bharat" },
    body: {
      hi: `<h3>Abhi ki sthiti</h3><p>SSC GD Constable 2026 cycle me <b>25,487 pad</b> the (BSF, CISF, CRPF, SSB, ITBP, Assam Rifles, SSF). Form December 2025 me band ho gaya, computer pariksha April–May 2026 me hui aur sharirik pariksha (PET/PST) November–December 2026 me chal rahi hai. <b>Agli bharti ka vigyapan abhi nahi aaya hai</b> — ssc.gov.in par hi aayega, coaching/social media ki tareekhon par bharosa na karein.</p>
<h3>Yogyata aur umar (2026 cycle ke anusar)</h3><ul><li><b>10th pass</b> (manyata prapt board se).</li><li><b>Umar 18 se 23 saal</b>; aarakshit vargon ko chhoot.</li><li><b>Vetan:</b> Pay Level 3, mool vetan ₹21,700 se shuru, saath me bhatte.</li></ul>
<h3>Fees (2026 cycle)</h3><ul><li>General / OBC / EWS (purush): <b>₹100</b></li><li>Mahila, SC, ST aur yogya poorv sainik: <b>koi fees nahi</b></li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>ssc.gov.in par One Time Registration (OTR) pehle se karke rakhein.</li><li>Vigyapan aane par wahi se form bharein, photo/signature tay size me rakhein.</li><li>Chayan: computer pariksha, fir sharirik mapdand aur medical.</li></ol>
<p><b>Dhyaan dein:</b> Agli cycle me pad, umar aur fees badal sakte hain. Sirf official vigyapan padhkar form bharein.</p>`,
      en: `<h3>Current status</h3><p>The SSC GD Constable 2026 cycle had <b>25,487 posts</b> (BSF, CISF, CRPF, SSB, ITBP, Assam Rifles, SSF). Applications closed in December 2025, the computer exam was held in April–May 2026 and physical tests (PET/PST) are running in November–December 2026. <b>The next notification is not out yet</b> — it will appear on ssc.gov.in; do not trust dates circulating on coaching sites or social media.</p>
<h3>Eligibility and age (as per 2026 cycle)</h3><ul><li><b>10th pass</b> from a recognised board.</li><li><b>Age 18 to 23 years</b>; relaxations for reserved categories.</li><li><b>Salary:</b> Pay Level 3, basic pay starting at ₹21,700, plus allowances.</li></ul>
<h3>Fees (2026 cycle)</h3><ul><li>General / OBC / EWS (male): <b>₹100</b></li><li>Women, SC, ST and eligible ex-servicemen: <b>no fee</b></li></ul>
<h3>How to apply</h3><ol><li>Complete One Time Registration (OTR) on ssc.gov.in in advance.</li><li>When the notification comes, fill the form there; keep photo/signature in the prescribed size.</li><li>Selection: computer exam, then physical standards and medical.</li></ol>
<p><b>Note:</b> Posts, age and fees can change in the next cycle. Apply only after reading the official notification.</p>`
    }
  });

  set("ssc-cgl", {
    excerpt: { hi: "2026 cycle me lagbhag 12,256 pad the, form band hai, Tier-I pariksha ho chuki hai. Agla vigyapan ssc.gov.in par aayega.", en: "The 2026 cycle had about 12,256 posts; applications are closed and Tier-I is done. The next notification will appear on ssc.gov.in." },
    jobInfo: { posts: "Lagbhag 12,256 (2026 cycle)", salary: "Pay Level 4–8 (pad anusar)", qualification: "Graduation", lastDate: "Form band — agli bharti official site par dekhein",
      dates: ["21 May 2026 (2026 cycle)", "22 June 2026 (band)", "Tier-II: Dec 2026 (sambhavit)"],
      fees: ["₹100", "Mahila / SC / ST / PwBD / ESM: muft"], jobType: "Sarkari naukri (Kendra sarkar)", place: "Poora Bharat" },
    body: {
      hi: `<h3>Abhi ki sthiti</h3><p>SSC CGL 2026 ka vigyapan 21 May 2026 ko aaya tha, lagbhag <b>12,256 pad</b> (baad ki suchi me 10,731) kendra sarkar ke Group B aur C padon ke liye. Form 22 June 2026 ko band ho gaya, Tier-I pariksha September–October 2026 me hui, Tier-II December 2026 me sambhavit hai. <b>Agli bharti ka vigyapan ssc.gov.in par aayega.</b></p>
<h3>Yogyata aur umar</h3><ul><li>Manyata prapt vishvavidyalaya se <b>graduation</b>; kuch padon ke liye vishesh yogyata hoti hai.</li><li>Umar pad ke hisaab se alag hoti hai (aam taur par 18–32 saal ke beech), aarakshit vargon ko chhoot.</li><li><b>Vetan:</b> Pay Level 4 se 8 tak, pad ke anusar.</li></ul>
<h3>Fees (2026 cycle)</h3><ul><li>General / OBC / EWS: <b>₹100</b></li><li>Mahila, SC, ST, PwBD aur yogya poorv sainik: <b>koi fees nahi</b></li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>ssc.gov.in par OTR pehle se karke rakhein.</li><li>Vigyapan aane par pad ki yogyata aur umar dhyaan se padhkar form bharein.</li><li>Chayan mukhya roop se Tier-I aur Tier-II computer pariksha se hota hai.</li></ol>
<p><b>Dhyaan dein:</b> Padon ki sankhya antim parinaam tak badal sakti hai. Sirf official vigyapan par bharosa karein.</p>`,
      en: `<h3>Current status</h3><p>The SSC CGL 2026 notification came on 21 May 2026 with about <b>12,256 posts</b> (10,731 in the later list) for Group B and C posts in the central government. Applications closed on 22 June 2026, Tier-I was held in September–October 2026 and Tier-II is tentatively in December 2026. <b>The next notification will appear on ssc.gov.in.</b></p>
<h3>Eligibility and age</h3><ul><li><b>Graduation</b> from a recognised university; some posts need specific qualifications.</li><li>Age limits differ by post (generally between 18 and 32 years), with relaxations for reserved categories.</li><li><b>Salary:</b> Pay Level 4 to 8, depending on the post.</li></ul>
<h3>Fees (2026 cycle)</h3><ul><li>General / OBC / EWS: <b>₹100</b></li><li>Women, SC, ST, PwBD and eligible ex-servicemen: <b>no fee</b></li></ul>
<h3>How to apply</h3><ol><li>Complete OTR on ssc.gov.in in advance.</li><li>When the notification comes, read post-wise eligibility and age carefully before applying.</li><li>Selection is mainly through Tier-I and Tier-II computer exams.</li></ol>
<p><b>Note:</b> Vacancy numbers can change until the final result. Trust only the official notification.</p>`
    }
  });

  set("rrb-ntpc", {
    excerpt: { hi: "NTPC Undergraduate (CEN 07/2026) ke 1,688 padon ka form 15 Nov 2026 ko band ho gaya, CBT-1 Jan 2027 me hai.", en: "Applications for 1,688 NTPC Undergraduate posts (CEN 07/2026) closed on 15 Nov 2026; CBT-1 is in Jan 2027." },
    jobInfo: { posts: "1,688 (NTPC UG, CEN 07/2026)", salary: "₹19,900–21,700 mool vetan", qualification: "12th pass", lastDate: "Form band (15 Nov 2026)",
      dates: ["15 Oct 2026", "15 Nov 2026 (band)", "CBT-1: 2–11 Jan 2027"],
      fees: ["₹500 (CBT-1 dene par ₹400 wapas)", "₹250 (CBT-1 dene par poori wapas)"], jobType: "Sarkari naukri (Railway)", place: "Poora Bharat" },
    body: {
      hi: `<h3>Abhi ki sthiti</h3><p>Railway RRB NTPC Undergraduate bharti (CEN 07/2026) me <b>1,688 pad</b> hain — Commercial Cum Ticket Clerk 700, Junior Clerk Cum Typist 600, Accounts Clerk Cum Typist 200, Trains Clerk 188. Form 15 October se <b>15 November 2026</b> tak bhara gaya, ab band hai. CBT-1 pariksha <b>2 se 11 January 2027</b> ke beech hogi. Graduate padon ki bharti alag CEN se aati hai, official RRB site par dekhein.</p>
<h3>Yogyata aur vetan</h3><ul><li><b>12th pass</b> (manyata prapt board se).</li><li><b>Mool vetan</b> pad ke hisaab se ₹19,900 (Level 2) se ₹21,700 (Level 3), saath me bhatte.</li><li>Umar seema aur chhoot vigyapan me di hoti hai.</li></ul>
<h3>Fees</h3><ul><li>General / OBC / EWS: <b>₹500</b> (CBT-1 dene par ₹400 wapas)</li><li>SC / ST / PwBD / mahila / ESM aadi: <b>₹250</b> (CBT-1 dene par poori wapas)</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Form sirf official RRB aavedan portal (rrbapply.gov.in) se bhara jata hai.</li><li>Ek RRB zone chunna hota hai, ek se zyada aavedan se bachein.</li><li>Chayan: CBT-1, CBT-2, fir pad ke hisaab se typing/aptitude test aur dastavej jaanch.</li></ol>
<p><b>Dhyaan dein:</b> Padon ki sankhya badal sakti hai. Agli bharti ki jaankari sirf official RRB website par dekhein.</p>`,
      en: `<h3>Current status</h3><p>Railway RRB NTPC Undergraduate recruitment (CEN 07/2026) has <b>1,688 posts</b> — Commercial Cum Ticket Clerk 700, Junior Clerk Cum Typist 600, Accounts Clerk Cum Typist 200, Trains Clerk 188. Applications ran from 15 October to <b>15 November 2026</b> and are now closed. CBT-1 will be held between <b>2 and 11 January 2027</b>. Graduate-level posts come through a separate CEN; check the official RRB website.</p>
<h3>Eligibility and salary</h3><ul><li><b>12th pass</b> from a recognised board.</li><li><b>Basic pay</b> ₹19,900 (Level 2) to ₹21,700 (Level 3) depending on the post, plus allowances.</li><li>Age limits and relaxations are given in the notification.</li></ul>
<h3>Fees</h3><ul><li>General / OBC / EWS: <b>₹500</b> (₹400 refunded after appearing in CBT-1)</li><li>SC / ST / PwBD / women / ESM etc.: <b>₹250</b> (fully refunded after appearing in CBT-1)</li></ul>
<h3>How to apply</h3><ol><li>Forms are filled only on the official RRB application portal (rrbapply.gov.in).</li><li>You must choose one RRB zone; avoid multiple applications.</li><li>Selection: CBT-1, CBT-2, then typing/aptitude test as per post and document verification.</li></ol>
<p><b>Note:</b> Vacancy numbers can change. Check the next recruitment only on the official RRB website.</p>`
    }
  });

  set("ibps-clerk", {
    excerpt: { hi: "IBPS Clerk 2026 (CRP CSA-XVI) ke 11,663 padon ka form band hai, mains pariksha 27 Dec 2026 ko hai.", en: "Applications for 11,663 IBPS Clerk 2026 posts (CRP CSA-XVI) are closed; the mains exam is on 27 Dec 2026." },
    jobInfo: { posts: "11,663 (CRP CSA-XVI)", salary: "Bank ke niyamanusar (vigyapan dekhein)", qualification: "Graduation", lastDate: "Form band (28 Aug 2026)",
      dates: ["1 Aug 2026", "28 Aug 2026 (band)", "Mains: 27 Dec 2026"],
      fees: ["₹850", "₹175 (SC/ST/PwBD/ESM)"], jobType: "Sarkari bank naukri", place: "Poora Bharat (rajya-wise pad)" },
    body: {
      hi: `<h3>Abhi ki sthiti</h3><p>IBPS Clerk 2026 (CRP CSA-XVI) me 11 sarkari bankon me <b>11,663 pad</b> hain (vigyapan me 11,403 the, baad me badhe). Form 1 se <b>28 August 2026</b> tak bhara gaya, ab band hai. Prelims October 2026 me hui, <b>mains pariksha 27 December 2026</b> ko hai.</p>
<h3>Yogyata aur umar</h3><ul><li>Manyata prapt vishvavidyalaya se <b>graduation</b>; computer chalana aana chahiye.</li><li><b>Umar 20 se 28 saal</b> (1 August 2026 ko); SC/ST ko 5 saal, OBC ko 3 saal ki chhoot.</li><li>Jis rajya ke liye form bharein, wahan ki bhasha padhna-likhna-bolna aana chahiye.</li></ul>
<h3>Fees</h3><ul><li>General / OBC / EWS: <b>₹850</b></li><li>SC / ST / PwBD / poorv sainik: <b>₹175</b></li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Form sirf ibps.in par bhara jata hai, har saal aam taur par July–August me aata hai.</li><li>Chayan: prelims, fir mains; interview nahi hota, mains ke number par bank milta hai.</li></ol>
<p><b>Dhyaan dein:</b> Agli bharti ki tareekh aur pad ibps.in par hi dekhein. Bank naukri ke naam par paisa maangna dhokha hai.</p>`,
      en: `<h3>Current status</h3><p>IBPS Clerk 2026 (CRP CSA-XVI) has <b>11,663 posts</b> in 11 public sector banks (11,403 in the notification, revised later). Applications ran from 1 to <b>28 August 2026</b> and are closed. Prelims were held in October 2026 and the <b>mains exam is on 27 December 2026</b>.</p>
<h3>Eligibility and age</h3><ul><li><b>Graduation</b> from a recognised university; computer operating knowledge is needed.</li><li><b>Age 20 to 28 years</b> as on 1 August 2026; 5 years relaxation for SC/ST, 3 years for OBC.</li><li>You should be able to read, write and speak the language of the state you apply for.</li></ul>
<h3>Fees</h3><ul><li>General / OBC / EWS: <b>₹850</b></li><li>SC / ST / PwBD / ex-servicemen: <b>₹175</b></li></ul>
<h3>How to apply</h3><ol><li>Forms are filled only on ibps.in, usually every year around July–August.</li><li>Selection: prelims, then mains; there is no interview, allotment is on mains marks.</li></ol>
<p><b>Note:</b> Check the next recruitment dates and posts only on ibps.in. Anyone demanding money for a bank job is a fraud.</p>`
    }
  });

  set("upsssc-pet", {
    excerpt: { hi: "PET 2026 ka form band ho chuka hai, pariksha Oct–Nov 2026 me hui. PET score 3 saal tak maanya rahega.", en: "PET 2026 applications are closed and the exam was held in Oct–Nov 2026. The PET score stays valid for 3 years." },
    jobInfo: { posts: "PET score se Group B/C bhartiyan", salary: "Pad ke anusar", qualification: "10th pass", lastDate: "Form band (7 Sep 2026)",
      dates: ["3 Aug 2026", "7 Sep 2026 (band)", "Pariksha: 25 Oct, 30 Oct, 1 Nov 2026"],
      fees: ["₹185", "₹95 (SC/ST), PwD ₹25"], jobType: "UP sarkari bharti pariksha", place: "Uttar Pradesh" },
    body: {
      hi: `<h3>Abhi ki sthiti</h3><p>UPSSSC PET 2026 (Vigyapan 16-Exam/2026) ka form 3 August se <b>7 September 2026</b> tak bhara gaya, ab band hai. Pariksha 25 October, 30 October aur 1 November 2026 ko hui. PET score parinaam ke baad <b>3 saal tak maanya</b> rahega aur isi score se UP ki kai Group B/C bhartiyon me shortlist hota hai.</p>
<h3>Yogyata aur umar</h3><ul><li><b>10th pass</b> ya usse upar ki yogyata.</li><li><b>Umar 18 se 40 saal</b> (1 July 2026 ko); aarakshit vargon ko chhoot.</li></ul>
<h3>Fees</h3><ul><li>General / OBC / EWS: <b>₹185</b></li><li>SC / ST: <b>₹95</b>, PwD: <b>₹25</b></li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>upsssc.gov.in par OTR (One Time Registration) pehle karna zaroori hai.</li><li>PET ke baad jab kisi pad ki bharti aaye, to uske liye alag se aavedan karna hota hai.</li></ol>
<p><b>Dhyaan dein:</b> Agla PET aur pad-wise bhartiyan upsssc.gov.in par hi dekhein.</p>`,
      en: `<h3>Current status</h3><p>UPSSSC PET 2026 (Advertisement 16-Exam/2026) applications ran from 3 August to <b>7 September 2026</b> and are closed. The exam was held on 25 October, 30 October and 1 November 2026. The PET score remains <b>valid for 3 years</b> after the result and is used to shortlist for many UP Group B/C recruitments.</p>
<h3>Eligibility and age</h3><ul><li><b>10th pass</b> or higher qualification.</li><li><b>Age 18 to 40 years</b> as on 1 July 2026; relaxations for reserved categories.</li></ul>
<h3>Fees</h3><ul><li>General / OBC / EWS: <b>₹185</b></li><li>SC / ST: <b>₹95</b>, PwD: <b>₹25</b></li></ul>
<h3>How to apply</h3><ol><li>One Time Registration (OTR) on upsssc.gov.in is mandatory first.</li><li>After PET, you apply separately when a post-wise recruitment is announced.</li></ol>
<p><b>Note:</b> Check the next PET and post-wise recruitments only on upsssc.gov.in.</p>`
    }
  });

  set("agniveer-army", {
    excerpt: { hi: "2026 bharti me 25,000 se zyada pad the, form April 2026 me band ho gaya. Agli bharti joinindianarmy.nic.in par aayegi.", en: "The 2026 recruitment had over 25,000 posts and closed in April 2026. The next one will appear on joinindianarmy.nic.in." },
    jobInfo: { posts: "25,000 se zyada (2026 bharti)", salary: "₹30,000/mahina se shuru package", qualification: "8th / 10th / 12th (pad anusar)", lastDate: "Form band (10 Apr 2026)",
      dates: ["13 Feb 2026", "10 Apr 2026 (band)", "Online pariksha: June 2026"],
      fees: ["₹250 (sabhi ke liye)", "₹250 (sabhi ke liye)"], jobType: "Bharatiya Sena (Agnipath, 4 saal)", place: "Poora Bharat" },
    body: {
      hi: `<h3>Abhi ki sthiti</h3><p>Bharatiya Sena Agniveer 2026 bharti me <b>25,000 se zyada pad</b> the. Online form 13 February se <b>10 April 2026</b> tak bhara gaya, ab band hai. Online pariksha June 2026 me hui. Agli bharti ka vigyapan joinindianarmy.nic.in par aayega.</p>
<h3>Yogyata aur umar</h3><ul><li>General Duty: <b>10th pass</b> kam se kam 45% ankon ke saath.</li><li>Technical: 12th Science (Physics, Maths, English) 50% ke saath. Clerk/Store Keeper: 12th kisi bhi stream me 60% ke saath. Tradesman: 8th/10th pass.</li><li><b>Umar 17.5 se 22 saal</b> (pad ke hisaab se alag ho sakti hai).</li><li>Lambai kam se kam 170 cm, chhati 77 cm (5 cm phulav ke saath) — kshetra ke hisaab se mapdand badal sakta hai.</li><li><b>Vetan package:</b> pehle saal ₹30,000 mahina se shuru, har saal badhta hai; 4 saal baad Seva Nidhi milti hai.</li></ul>
<h3>Fees</h3><ul><li>Sabhi shreniyon ke liye <b>₹250</b> online (wapas nahi hoti).</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>joinindianarmy.nic.in par profile banakar form bharein, Aadhaar number zaroori hai.</li><li>Chayan: online pariksha (CEE), fir rally me sharirik aur medical, dastavej jaanch.</li></ol>
<p><b>Savdhani:</b> Sena me bharti sirf yogyata (merit) se hoti hai. Koi paisa maange to turant shikayat karein, paisa kabhi na dein.</p>`,
      en: `<h3>Current status</h3><p>Indian Army Agniveer 2026 recruitment had <b>over 25,000 posts</b>. Online forms ran from 13 February to <b>10 April 2026</b> and are closed. The online exam was held in June 2026. The next notification will appear on joinindianarmy.nic.in.</p>
<h3>Eligibility and age</h3><ul><li>General Duty: <b>10th pass</b> with at least 45% marks.</li><li>Technical: 12th Science (Physics, Maths, English) with 50%. Clerk/Store Keeper: 12th in any stream with 60%. Tradesman: 8th/10th pass.</li><li><b>Age 17.5 to 22 years</b> (may differ by post).</li><li>Height at least 170 cm, chest 77 cm with 5 cm expansion — standards may vary by region.</li><li><b>Pay package:</b> starts at ₹30,000 per month in the first year and rises yearly; Seva Nidhi is paid after 4 years.</li></ul>
<h3>Fees</h3><ul><li><b>₹250</b> online for all categories (non-refundable).</li></ul>
<h3>How to apply</h3><ol><li>Create a profile and apply on joinindianarmy.nic.in; Aadhaar number is required.</li><li>Selection: online exam (CEE), then physical and medical at the rally, document verification.</li></ol>
<p><b>Caution:</b> Army recruitment is purely on merit. If anyone demands money, complain immediately and never pay.</p>`
    }
  });

  set("ctet", {
    excerpt: { hi: "CTET ka 22va sanskaran 12–13 Dec 2026 ko ho gaya, form band hai. Agla vigyapan ctet.nic.in par aayega.", en: "The 22nd CTET edition was held on 12–13 Dec 2026 and applications are closed. The next notification will appear on ctet.nic.in." },
    jobInfo: { posts: "Certificate pariksha hai", salary: "Bharti ke pad anusar", qualification: "D.El.Ed / B.Ed (niyam anusar)", lastDate: "Form band (1 Sep 2026)",
      dates: ["11 May 2026", "1 Sep 2026 (dobara khula, band)", "Pariksha: 12–13 Dec 2026 (ho gayi)"],
      fees: ["₹1,000 (ek paper) / ₹1,200 (dono)", "₹500 (ek paper) / ₹600 (dono)"], jobType: "Teacher yogyata pariksha (CBSE)", place: "Poora Bharat" },
    body: {
      hi: `<h3>Abhi ki sthiti</h3><p>CTET ka 22va sanskaran <b>12–13 December 2026</b> ko ho gaya hai. Form pehle 11 May se 10 June 2026 tak, fir dobara 25 August se <b>1 September 2026</b> tak bhara gaya. Agle sanskaran ka vigyapan ctet.nic.in par aayega.</p>
<h3>Yogyata</h3><ul><li><b>Paper I</b> kaksha 1–5 aur <b>Paper II</b> kaksha 6–8 ke teacher ke liye hota hai.</li><li>Yogyata me 12th/graduation ke saath D.El.Ed, B.El.Ed ya B.Ed jaisa prashikshan shamil hota hai — sahi shartein vigyapan me padhein.</li><li>CTET certificate kendriya vidyalayon aur kai rajyon ki teacher bharti me maanga jata hai.</li></ul>
<h3>Fees (22va sanskaran)</h3><ul><li>General / OBC: ek paper <b>₹1,000</b>, dono paper <b>₹1,200</b></li><li>SC / ST / Divyang: ek paper <b>₹500</b>, dono paper <b>₹600</b></li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Form sirf ctet.nic.in par online bhara jata hai.</li><li>Photo aur signature tay size me rakhein, fees online jama karein.</li></ol>
<p><b>Dhyaan dein:</b> Agli tareekh aur fees badal sakti hain, official vigyapan hi dekhein.</p>`,
      en: `<h3>Current status</h3><p>The 22nd edition of CTET was held on <b>12–13 December 2026</b>. Applications ran first from 11 May to 10 June 2026, then reopened from 25 August to <b>1 September 2026</b>. The next edition's notification will appear on ctet.nic.in.</p>
<h3>Eligibility</h3><ul><li><b>Paper I</b> is for classes 1–5 and <b>Paper II</b> for classes 6–8 teachers.</li><li>Eligibility includes 12th/graduation with training such as D.El.Ed, B.El.Ed or B.Ed — read the exact conditions in the notification.</li><li>The CTET certificate is required for teacher recruitment in Kendriya Vidyalayas and many states.</li></ul>
<h3>Fees (22nd edition)</h3><ul><li>General / OBC: one paper <b>₹1,000</b>, both papers <b>₹1,200</b></li><li>SC / ST / Differently abled: one paper <b>₹500</b>, both papers <b>₹600</b></li></ul>
<h3>How to apply</h3><ol><li>Forms are filled online only on ctet.nic.in.</li><li>Keep photo and signature in the prescribed size and pay the fee online.</li></ol>
<p><b>Note:</b> Next dates and fees can change; check the official notification.</p>`
    }
  });
})();

/* ---- Yojana post: labh, yogyata, dastavej, aavedan (22 Dec 2026 update) ---- */
(function () {
  var byId = {};
  window.SITE_POSTS.forEach(function (p) { byId[p.id] = p; });
  function set(id, excerpt, body) {
    var p = byId[id]; if (!p) return;
    if (excerpt) p.excerpt = excerpt;
    p.body = body; p.date = "2026-12-22";
  }
  var noteHi = function (site) { return `<p><b>Dhyaan dein:</b> Rakam aur niyam badal sakte hain. Aavedan se pehle official website <b>${site}</b> par taaza jaankari check karein. Kisi ko OTP, PIN ya advance paisa na dein.</p>`; };
  var noteEn = function (site) { return `<p><b>Note:</b> Amounts and rules can change. Check the latest information on the official website <b>${site}</b> before applying. Never share OTP, PIN or advance money with anyone.</p>`; };

  set("sukanya-samriddhi",
    { hi: "Beti ke naam par saal me ₹250 se ₹1.5 lakh tak jama karein, byaj sarkar tay karti hai (Oct–Dec 2026 me 8.2%).", en: "Deposit ₹250 to ₹1.5 lakh a year in your daughter's name; interest is set by the government (8.2% for Oct–Dec 2026)." },
    { hi: `<h3>Labh kya hai?</h3><ul><li>Beti ke naam par post office ya adhikrit bank me khata khulta hai.</li><li>Saal me <b>₹250 se ₹1,50,000</b> tak jama kar sakte hain, jama 15 saal tak hota hai.</li><li>Byaj dar sarkar har timahi tay karti hai (Oct–Dec 2026 me <b>8.2% saalana</b>); jama, byaj aur paripakvata rakam par tax chhoot milti hai.</li><li>Khata khulne ke <b>21 saal</b> baad paripakv hota hai. Beti ke 18 saal ya 10th pass hone par padhai ke liye 50% tak rakam nikaal sakte hain.</li></ul>
<h3>Yogyata</h3><ul><li>Beti ki umar khata kholte samay <b>10 saal se kam</b> ho.</li><li>Ek parivar me adhiktam 2 betiyon ke khate (judwa ki sthiti me chhoot).</li></ul>
<h3>Dastavej</h3><ul><li>Beti ka janm praman patra</li><li>Mata-pita/abhibhavak ka Aadhaar aur PAN</li><li>Pata praman aur photo</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Najdeeki post office ya adhikrit bank shakha jayein.</li><li>Form bharkar kam se kam ₹250 jama karke khata kholein.</li><li>Har saal kam se kam ₹250 jama zaroor karein, warna khata band jaisa ho jata hai (jurmane ke saath dobara chalu hota hai).</li></ol>` + noteHi("nsiindia.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li>An account in your daughter's name at a post office or authorised bank.</li><li>Deposit <b>₹250 to ₹1,50,000</b> per year, for 15 years.</li><li>Interest is set by the government every quarter (<b>8.2% per year</b> for Oct–Dec 2026); deposits, interest and maturity amount are tax-exempt.</li><li>The account matures <b>21 years</b> after opening. Up to 50% can be withdrawn for education after the girl turns 18 or passes Class 10.</li></ul>
<h3>Eligibility</h3><ul><li>The girl must be <b>below 10 years</b> of age when the account is opened.</li><li>Maximum two accounts per family (exception for twins).</li></ul>
<h3>Documents</h3><ul><li>Girl's birth certificate</li><li>Parent/guardian Aadhaar and PAN</li><li>Address proof and photo</li></ul>
<h3>How to apply</h3><ol><li>Visit the nearest post office or authorised bank branch.</li><li>Fill the form and open the account with at least ₹250.</li><li>Deposit at least ₹250 every year, otherwise the account becomes discontinued (can be revived with a penalty).</li></ol>` + noteEn("nsiindia.gov.in") });

  set("pm-matru-vandana",
    { hi: "Pehle bachche par ₹5,000 (₹3,000 + ₹2,000) aur dusri beti par ₹6,000 seedha bank khate me milta hai.", en: "₹5,000 for the first child (₹3,000 + ₹2,000) and ₹6,000 for a second girl child, paid directly into the bank account." },
    { hi: `<h3>Labh kya hai?</h3><ul><li><b>Pehle bachche par kul ₹5,000</b> — pehli kist ₹3,000 garbhavastha ka panjikaran aur jaanch par, dusri kist ₹2,000 janm panjikaran aur 14 hafte tak ke teekakaran ke baad.</li><li><b>Dusra bachcha beti ho to ₹6,000</b> ek kist me (1 April 2022 ke baad janmi betiyon par).</li><li>Paisa maa ke Aadhaar se jude bank/post office khate me seedha aata hai.</li></ul>
<h3>Yogyata</h3><ul><li>Garbhavati aur stanpan karane wali patra mahilayein; sarkari naukri wali mahilaon ko aam taur par ye labh nahi milta.</li><li>Bank khata Aadhaar se juda (DBT sakriya) hona chahiye.</li></ul>
<h3>Dastavej</h3><ul><li>Maa ka Aadhaar card aur bank passbook</li><li>MCP (Mata-Bachcha Suraksha) card / garbhavastha panjikaran</li><li>Bachche ka janm praman patra (dusri kist ke liye)</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Najdeeki Anganwadi kendra ya ASHA karyakarta se sampark karein, ya official portal pmmvy.wcd.gov.in par aavedan karein.</li><li>Garbhavastha ka panjikaran samay par karayein, jaanch aur teekakaran poora karayein.</li></ol>` + noteHi("pmmvy.wcd.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li><b>₹5,000 for the first child</b> — first instalment ₹3,000 on pregnancy registration and check-ups, second instalment ₹2,000 after birth registration and immunisation up to 14 weeks.</li><li><b>₹6,000 in one instalment if the second child is a girl</b> (for girls born on or after 1 April 2022).</li><li>Money goes directly into the mother's Aadhaar-seeded bank/post office account.</li></ul>
<h3>Eligibility</h3><ul><li>Eligible pregnant and lactating women; women in government service generally do not get this benefit.</li><li>The bank account must be Aadhaar-seeded (DBT active).</li></ul>
<h3>Documents</h3><ul><li>Mother's Aadhaar card and bank passbook</li><li>MCP (Mother and Child Protection) card / pregnancy registration</li><li>Child's birth certificate (for the second instalment)</li></ul>
<h3>How to apply</h3><ol><li>Contact the nearest Anganwadi centre or ASHA worker, or apply on the official portal pmmvy.wcd.gov.in.</li><li>Register the pregnancy in time and complete check-ups and immunisation.</li></ol>` + noteEn("pmmvy.wcd.gov.in") });

  set("kanya-sumangala-up",
    { hi: "UP me beti ko janm se graduation tak 6 charanon me kul ₹25,000 milte hain. Parivar ki aay ₹3 lakh tak ho.", en: "In UP, a daughter gets ₹25,000 in six stages from birth to graduation. Family income must be up to ₹3 lakh." },
    { hi: `<h3>Labh kya hai?</h3><p>Beti ko 6 charanon me kul <b>₹25,000</b> milte hain:</p><ul><li>Janm par: <b>₹5,000</b></li><li>Ek saal me poora teekakaran: <b>₹2,000</b></li><li>Kaksha 1 me pravesh: <b>₹3,000</b></li><li>Kaksha 6 me pravesh: <b>₹3,000</b></li><li>Kaksha 9 me pravesh: <b>₹5,000</b></li><li>10th/12th ke baad degree ya 2 saal ke diploma me pravesh: <b>₹7,000</b></li></ul>
<h3>Yogyata</h3><ul><li>Parivar UP ka sthayi nivasi ho.</li><li>Parivar ki saalana aay <b>₹3 lakh tak</b> ho.</li><li>Ek parivar me adhiktam 2 betiyon ko labh; parivar me kul bachche 2 se zyada na hon.</li></ul>
<h3>Dastavej</h3><ul><li>Aay praman patra (ab har charan me zaroori, number online jaancha jata hai)</li><li>Nivas praman (ration card / Aadhaar / voter ID / bijli bill)</li><li>Beti ka janm praman patra, teekakaran card, school pravesh praman (charan anusar)</li><li>Maa ka bank khata jaankari</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Official portal mksy.up.gov.in par Citizen Service Portal me registration karein.</li><li>Har charan ke liye alag aavedan karna hota hai, samay par karein.</li></ol>` + noteHi("mksy.up.gov.in"),
      en: `<h3>What is the benefit?</h3><p>A daughter receives a total of <b>₹25,000</b> in six stages:</p><ul><li>At birth: <b>₹5,000</b></li><li>Full immunisation within one year: <b>₹2,000</b></li><li>Admission to Class 1: <b>₹3,000</b></li><li>Admission to Class 6: <b>₹3,000</b></li><li>Admission to Class 9: <b>₹5,000</b></li><li>Admission to a degree or 2-year diploma after Class 10/12: <b>₹7,000</b></li></ul>
<h3>Eligibility</h3><ul><li>The family must be a permanent resident of UP.</li><li>Annual family income up to <b>₹3 lakh</b>.</li><li>Benefit for at most two girls per family; total children in the family not more than two.</li></ul>
<h3>Documents</h3><ul><li>Income certificate (now compulsory for every stage, number verified online)</li><li>Residence proof (ration card / Aadhaar / voter ID / electricity bill)</li><li>Girl's birth certificate, immunisation card, school admission proof (as per stage)</li><li>Mother's bank account details</li></ul>
<h3>How to apply</h3><ol><li>Register on the Citizen Service Portal at mksy.up.gov.in.</li><li>A separate application is needed for each stage; apply in time.</li></ol>` + noteEn("mksy.up.gov.in") });

  set("lakhpati-didi",
    { hi: "Swayam sahayata samooh ki mahilaon ki parivarik aay saal me ₹1 lakh se upar le jaane ka lakshya hai.", en: "The goal is to raise self-help group women's household income above ₹1 lakh a year." },
    { hi: `<h3>Labh kya hai?</h3><ul><li>Ye koi seedhi rakam dene wali yojana nahi hai — swayam sahayata samooh (SHG) ki mahilaon ko prashikshan, aajeevika aur bank rin se jodkar parivar ki saalana aay <b>₹1 lakh se upar</b> le jaane ka lakshya hai.</li><li>Samooh ke madhyam se sasta bank rin, kaushal prashikshan aur utpad bechne me madad milti hai.</li></ul>
<h3>Yogyata</h3><ul><li>Gramin kshetra ki mahila jo swayam sahayata samooh ki sadasya ho (DAY-NRLM ke tahat).</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card, bank khata jaankari</li><li>Samooh sadasyata ki jaankari</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Apne gaon/kshetra ke swayam sahayata samooh se juden; samooh na ho to block karyalaya (NRLM) me sampark karein.</li><li>Samooh ki baithak aur bachat niyamit rakhein, prashikshan lein, fir rin ke liye bank me aavedan karein.</li></ol>` + noteHi("aajeevika.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li>This is not a direct cash scheme — through self-help groups (SHGs), training, livelihood support and bank credit, the goal is to raise household income above <b>₹1 lakh a year</b>.</li><li>Through the group, women get cheaper bank loans, skill training and help in selling products.</li></ul>
<h3>Eligibility</h3><ul><li>Rural women who are members of a self-help group (under DAY-NRLM).</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card, bank account details</li><li>Group membership details</li></ul>
<h3>How to apply</h3><ol><li>Join a self-help group in your village/area; if none exists, contact the block office (NRLM).</li><li>Attend group meetings and save regularly, take training, then apply to the bank for a loan.</li></ol>` + noteEn("aajeevika.gov.in") });

  set("ujjwala-yojana",
    { hi: "Patra mahila ko bina jama rashi ke LPG connection, pehla refill aur chulha muft; refill par ₹300 subsidy ke niyam hain.", en: "Eligible women get a deposit-free LPG connection, free first refill and stove; ₹300 refill subsidy rules apply." },
    { hi: `<h3>Labh kya hai?</h3><ul><li>Patra parivar ki vayask mahila ke naam par <b>bina security deposit ke LPG connection</b> — cylinder, regulator, pipe, card aur lagane ka kharch sarkar/company deti hai.</li><li><b>Pehla refill aur chulha (hotplate) bhi muft</b> milta hai.</li><li>Refill par <b>₹300 prati cylinder subsidy</b> ke niyam hain (saal me seemit refill tak), paisa bank khate me aata hai — taaza niyam official portal par dekhein.</li></ul>
<h3>Yogyata</h3><ul><li>Garib parivar ki vayask mahila, jiske parivar me pehle se LPG connection na ho.</li></ul>
<h3>Dastavej</h3><ul><li>Mahila ka Aadhaar card</li><li>Ration card / parivar ke sadasyon ke Aadhaar</li><li>Bank khata jaankari aur pata praman</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Official portal pmuy.gov.in par online aavedan karein, ya najdeeki LPG distributor (gas agency) par form bharein.</li><li>Jaanch ke baad connection lagaya jata hai; connection ke naam par koi paisa na dein.</li></ol>` + noteHi("pmuy.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li>A <b>deposit-free LPG connection</b> in the name of an adult woman of an eligible family — cylinder, regulator, hose, card and installation are borne by the government/company.</li><li>The <b>first refill and stove (hotplate) are also free</b>.</li><li>Refill subsidy of <b>₹300 per cylinder</b> applies under rules (up to a limited number of refills a year), paid into the bank account — check the latest rules on the official portal.</li></ul>
<h3>Eligibility</h3><ul><li>Adult woman of a poor household with no existing LPG connection in the family.</li></ul>
<h3>Documents</h3><ul><li>Woman's Aadhaar card</li><li>Ration card / Aadhaar of family members</li><li>Bank account details and address proof</li></ul>
<h3>How to apply</h3><ol><li>Apply online at pmuy.gov.in, or fill the form at the nearest LPG distributor (gas agency).</li><li>After verification the connection is installed; do not pay anyone for the connection.</li></ol>` + noteEn("pmuy.gov.in") });

  set("pm-fasal-bima",
    { hi: "Kharif par 2%, Rabi par 1.5% aur vyavasayik fasal par 5% premium kisan deta hai, baaki sarkar deti hai.", en: "Farmers pay 2% premium for Kharif, 1.5% for Rabi and 5% for commercial crops; the government pays the rest." },
    { hi: `<h3>Labh kya hai?</h3><ul><li>Fasal ka bima hota hai — sookha, baadh, ola, keet-bimari aadi se nuksan par daava mil sakta hai.</li><li>Kisan ko sirf itna premium dena hota hai: <b>Kharif fasal 2%</b>, <b>Rabi fasal 1.5%</b>, <b>vyavasayik/bagwani fasal 5%</b> (beema rashi ka). Baaki premium kendra aur rajya sarkar deti hain.</li></ul>
<h3>Yogyata</h3><ul><li>Rin lene wale aur bina rin wale, dono kisan jud sakte hain (yojana ab swaichhik hai).</li><li>Sirf adhisoochit fasal aur kshetra ke liye bima hota hai.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card, bank passbook</li><li>Bhumi record (khatauni) aur fasal ki jaankari</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Har mausam ki antim tareekh se pehle bank, CSC ya official portal pmfby.gov.in se panjikaran karein.</li><li>Fasal nuksan ho to turant bima company/bank ko soochit karein (samay seema hoti hai, der na karein).</li><li>Daava fasal katai prayog aur niyamon ke hisaab se tay hota hai.</li></ol>` + noteHi("pmfby.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li>Crop insurance against drought, flood, hail, pests and disease; claims can be paid on loss.</li><li>The farmer pays only: <b>Kharif crops 2%</b>, <b>Rabi crops 1.5%</b>, <b>commercial/horticultural crops 5%</b> of the sum insured. The rest of the premium is paid by the central and state governments.</li></ul>
<h3>Eligibility</h3><ul><li>Both loanee and non-loanee farmers can join (the scheme is voluntary).</li><li>Insurance is only for notified crops and areas.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card, bank passbook</li><li>Land records (khatauni) and crop details</li></ul>
<h3>How to apply</h3><ol><li>Register before each season's last date through your bank, CSC or the official portal pmfby.gov.in.</li><li>If the crop is damaged, inform the insurer/bank immediately (there is a time limit).</li><li>Claims are decided through crop-cutting experiments and scheme rules.</li></ol>` + noteEn("pmfby.gov.in") });

  set("kisan-credit-card",
    { hi: "Kheti ke liye bank se rin; samay par bhugtan par byaj lagbhag 4% padta hai (seema bank se poochhein).", en: "Bank credit for farming; with timely repayment interest works out to about 4% (ask your bank for the current limit)." },
    { hi: `<h3>Labh kya hai?</h3><ul><li>Kheti, pashupalan aur machhli palan ke kharch ke liye bank se ghumta hua (revolving) rin milta hai.</li><li>Alpakaalin fasal rin par byaj 7% hota hai; <b>samay par bhugtan karne par 3% ki chhoot</b> milkar byaj lagbhag <b>4%</b> pad jata hai. Ye suvidha ek seema tak ke rin par milti hai — taaza seema apne bank se poochhein.</li></ul>
<h3>Yogyata</h3><ul><li>Kisan, bataidar aur kheti se jude kaam karne wale; bhumi record ke hisaab se seema tay hoti hai.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card, PAN (yadi ho), photo</li><li>Bhumi record (khatauni) ki copy</li><li>Bank khata jaankari</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Apni bank shakha, sahkari bank ya kshetriya gramin bank me KCC ke liye aavedan karein.</li><li>Rin lene se pehle kul wapas rakam aur bhugtan ki tareekh samajh lein; samay par bhugtan se byaj chhoot milti hai.</li></ol>` + noteHi("pmkisan.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li>Revolving bank credit for farming, animal husbandry and fisheries expenses.</li><li>Interest on short-term crop loans is 7%; with a <b>3% incentive for timely repayment</b>, the effective interest is about <b>4%</b>. This applies up to a loan limit — ask your bank for the current limit.</li></ul>
<h3>Eligibility</h3><ul><li>Farmers, sharecroppers and those in allied activities; the limit is decided from land records.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card, PAN (if available), photo</li><li>Copy of land records (khatauni)</li><li>Bank account details</li></ul>
<h3>How to apply</h3><ol><li>Apply for KCC at your bank branch, cooperative bank or regional rural bank.</li><li>Understand the total repayment and due date before borrowing; timely repayment earns the interest incentive.</li></ol>` + noteEn("pmkisan.gov.in") });

  set("pm-kusum",
    { hi: "Khet me solar pump lagane par kendra aur rajya sarkar se subsidy mil sakti hai, aavedan rajya portal se hota hai.", en: "Subsidy from central and state governments may be available for solar pumps; apply through the state portal." },
    { hi: `<h3>Labh kya hai?</h3><ul><li>Khet ki sinchai ke liye solar pump lagane par <b>kendra aur rajya sarkar dono se subsidy</b> mil sakti hai, baaki hissa kisan ko dena hota hai (kuchh hissa rin se bhi ho sakta hai).</li><li>Diesel/bijli ka kharch bachta hai aur din me sinchai aasan hoti hai.</li></ul>
<h3>Yogyata</h3><ul><li>Kisan ke paas apni bhumi aur paani ka srot ho; rajya ke niyam alag-alag hote hain.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card, bank passbook</li><li>Bhumi record (khatauni)</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Apne rajya ke official portal/krishi vibhag se taaza suchi, subsidy pratishat aur antim tareekh check karein.</li><li>Vendor ko paisa dene se pehle aadhikarik chayan ki pushti zaroor karein.</li></ol>` + noteHi("mnre.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li><b>Subsidy from both central and state governments</b> may be available for installing a solar pump for irrigation; the farmer bears the remaining share (part may be through a loan).</li><li>Saves diesel/electricity cost and makes daytime irrigation easier.</li></ul>
<h3>Eligibility</h3><ul><li>The farmer should have land and a water source; state rules differ.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card, bank passbook</li><li>Land records (khatauni)</li></ul>
<h3>How to apply</h3><ol><li>Check the latest list, subsidy percentage and last date on your state official portal/agriculture department.</li><li>Confirm official selection before paying any vendor.</li></ol>` + noteEn("mnre.gov.in") });

  set("soil-health-card",
    { hi: "Mitti jaanch ki report se pata chalta hai kaun si khaad kitni daalein — kharch bhi bachta hai, fasal bhi sudharti hai.", en: "A soil test report tells you which fertiliser to use and how much — saving cost and improving the crop." },
    { hi: `<h3>Labh kya hai?</h3><ul><li>Khet ki mitti ki jaanch karke card milta hai, jisme poshak tatvon ki sthiti aur khaad ki sifarish likhi hoti hai.</li><li>Sahi khaad sahi matra me daalne se kharch kam hota hai aur mitti kharab nahi hoti.</li></ul>
<h3>Yogyata</h3><ul><li>Sabhi kisan apne khet ki mitti jaanch kara sakte hain.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card aur bhumi ki jaankari (khasra number)</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Najdeeki krishi vibhag / mitti jaanch prayogshala se sampark karein.</li><li>Mitti ka namuna sahi tareeke se lein (khet ke kai sthanon se, adhikari se poochhkar).</li><li>Report/card ki jaankari official portal soilhealth.dac.gov.in par bhi dekhi ja sakti hai.</li></ol>` + noteHi("soilhealth.dac.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li>Your field's soil is tested and a card is issued with nutrient status and fertiliser recommendations.</li><li>Using the right fertiliser in the right quantity cuts cost and protects the soil.</li></ul>
<h3>Eligibility</h3><ul><li>All farmers can get their field soil tested.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card and land details (khasra number)</li></ul>
<h3>How to apply</h3><ol><li>Contact the nearest agriculture department / soil testing laboratory.</li><li>Take the soil sample correctly (from several spots in the field, ask the officer).</li><li>Report/card details can also be seen on the official portal soilhealth.dac.gov.in.</li></ol>` + noteEn("soilhealth.dac.gov.in") });
})();

/* ---- Yojana/vitt/dastavej post update (22 Dec 2026) ---- */
(function () {
  var byId = {};
  window.SITE_POSTS.forEach(function (p) { byId[p.id] = p; });
  function set(id, excerpt, body) {
    var p = byId[id]; if (!p) return;
    if (excerpt) p.excerpt = excerpt;
    p.body = body; p.date = "2026-12-22";
  }
  var noteHi = function (site) { return `<p><b>Dhyaan dein:</b> Rakam aur niyam badal sakte hain. Aavedan se pehle official website <b>${site}</b> par taaza jaankari check karein. Kisi ko OTP, PIN ya advance paisa na dein.</p>`; };
  var noteEn = function (site) { return `<p><b>Note:</b> Amounts and rules can change. Check the latest information on the official website <b>${site}</b> before applying. Never share OTP, PIN or advance money with anyone.</p>`; };

  set("pm-vishwakarma",
    { hi: "18 paramparik vyavasayon ke karigaron ko ₹15,000 toolkit, prashikshan me ₹500/roz aur 5% byaj par ₹3 lakh tak rin.", en: "Artisans in 18 traditional trades get ₹15,000 toolkit support, ₹500/day training stipend and loans up to ₹3 lakh at 5% interest." },
    { hi: `<h3>Labh kya hai?</h3><ul><li>PM Vishwakarma praman patra aur ID card.</li><li>5–7 din ka buniyadi prashikshan, <b>₹500 prati din</b> bhatta; chahein to aage ka prashikshan bhi.</li><li><b>₹15,000 tak toolkit</b> ke liye e-voucher (ye anudaan hai, wapas nahi karna).</li><li>Bina guarantee ke rin: pehle <b>₹1 lakh</b> (18 mahine), fir <b>₹2 lakh</b> (30 mahine), byaj sirf <b>5%</b>.</li><li>Digital len-den par ₹1 prati len-den protsahan (mahine me 100 tak).</li></ul>
<h3>Yogyata</h3><ul><li>18 chune hue paramparik vyavasayon (jaise badhai, lohar, kumhar, darzi, nai, sunar aadi) me haath ke kaam se jude karigar.</li><li>Umar 18 saal se upar; parivar me ek hi sadasya ko labh.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card, bank khata jaankari, mobile number</li><li>Vyavasay ki jaankari</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Najdeeki CSC (Jan Seva Kendra) se panjikaran karayein.</li><li>Jaanch ke baad prashikshan, toolkit aur rin ki prakriya aage badhti hai.</li></ol>` + noteHi("pmvishwakarma.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li>PM Vishwakarma certificate and ID card.</li><li>5–7 days basic training with <b>₹500 per day</b> stipend; advanced training is also available.</li><li><b>Toolkit support up to ₹15,000</b> as e-voucher (a grant, not repayable).</li><li>Collateral-free loans: first <b>₹1 lakh</b> (18 months), then <b>₹2 lakh</b> (30 months), at only <b>5%</b> interest.</li><li>₹1 incentive per digital transaction (up to 100 per month).</li></ul>
<h3>Eligibility</h3><ul><li>Artisans working with hands and tools in 18 recognised traditional trades (such as carpenter, blacksmith, potter, tailor, barber, goldsmith).</li><li>Age above 18; only one member per family gets the benefit.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card, bank account details, mobile number</li><li>Details of your trade</li></ul>
<h3>How to apply</h3><ol><li>Register at the nearest CSC (Jan Seva Kendra).</li><li>After verification, training, toolkit and loan processes move forward.</li></ol>` + noteEn("pmvishwakarma.gov.in") });

  set("pm-svanidhi",
    { hi: "Rehdi-patri walon ko bina guarantee pehle ₹15,000, fir ₹25,000 aur fir ₹50,000 tak rin; samay par bhugtan par 7% byaj subsidy.", en: "Street vendors get collateral-free loans of ₹15,000, then ₹25,000 and ₹50,000; 7% interest subsidy on timely repayment." },
    { hi: `<h3>Labh kya hai?</h3><ul><li>Bina guarantee ke kaam-kaaj ke liye rin: pehla <b>₹15,000 tak</b> (12 mahine), samay par chukane par dusra <b>₹25,000 tak</b> (18 mahine), fir teesra <b>₹50,000 tak</b> (36 mahine).</li><li>Samay par bhugtan par <b>7% saalana byaj subsidy</b> khate me wapas aati hai.</li><li>Yojana me rin dene ki avadhi 31 March 2030 tak badhai gayi hai.</li></ul>
<h3>Yogyata</h3><ul><li>Shahar/kshetra me rehdi-patri lagane wale vikreta, jinka naam nagar nikay ki suchi me ho ya vendor certificate ho.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card, bank khata jaankari</li><li>Vendor certificate / nagar nikay suchi me naam ka praman</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Official portal pmsvanidhi.mohua.gov.in par aavedan karein ya apne bank jayein.</li><li>Rin manzoori bank ke niyamon par hoti hai; byaj dar lender tay karta hai, subsidy uske upar milti hai.</li></ol>` + noteHi("pmsvanidhi.mohua.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li>Collateral-free working capital loans: first up to <b>₹15,000</b> (12 months), after timely repayment second up to <b>₹25,000</b> (18 months), then third up to <b>₹50,000</b> (36 months).</li><li><b>7% yearly interest subsidy</b> is credited back on timely repayment.</li><li>The lending period of the scheme has been extended to 31 March 2030.</li></ul>
<h3>Eligibility</h3><ul><li>Street vendors in urban areas whose name is in the municipal list or who hold a vendor certificate.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card, bank account details</li><li>Vendor certificate / proof of name in the municipal list</li></ul>
<h3>How to apply</h3><ol><li>Apply on the official portal pmsvanidhi.mohua.gov.in or visit your bank.</li><li>Loan approval follows bank rules; the lender sets the interest rate and subsidy comes over and above it.</li></ol>` + noteEn("pmsvanidhi.mohua.gov.in") });

  set("pm-mudra-loan",
    { hi: "Chhote vyavasay ke liye bina guarantee ₹20 lakh tak rin — Shishu, Kishor, Tarun aur Tarun Plus shreniyan hain.", en: "Collateral-free loans up to ₹20 lakh for small businesses — Shishu, Kishor, Tarun and Tarun Plus categories." },
    { hi: `<h3>Labh kya hai?</h3><p>Chhote vyavasay (dukaan, marammat, silai, dairy aadi) ke liye bank/NBFC se bina guarantee rin mil sakta hai. Shreniyan rakam ke hisaab se hain:</p><ul><li><b>Shishu:</b> ₹50,000 tak</li><li><b>Kishor:</b> ₹50,000 se ₹5 lakh tak</li><li><b>Tarun:</b> ₹5 lakh se ₹10 lakh tak</li><li><b>Tarun Plus:</b> ₹10 lakh se ₹20 lakh tak (sirf unke liye jinhone pehle Tarun rin lekar safaltapurvak chukaya ho)</li></ul>
<h3>Yogyata</h3><ul><li>Aay dene wala chhota vyavasay chalane ya shuru karne wala vyakti.</li><li>Rin manzoori vyavasay yojana, aay aur bank ke niyamon par nirbhar hai; byaj dar lender tay karta hai.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar, PAN, photo, pata praman</li><li>Vyavasay ki jaankari aur kharch ka hisaab, bank statement (yadi maanga jaye)</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Apni bank shakha me jaakar Mudra rin ke liye aavedan karein, ya Jan Samarth portal se online aavedan karein.</li><li>Loan ke naam par advance paisa maangne walon se bachein — bank aisa paisa nahi maangta.</li></ol>` + noteHi("mudra.org.in"),
      en: `<h3>What is the benefit?</h3><p>Collateral-free loans from banks/NBFCs for small businesses (shop, repair work, tailoring, dairy etc.). Categories are by amount:</p><ul><li><b>Shishu:</b> up to ₹50,000</li><li><b>Kishor:</b> above ₹50,000 up to ₹5 lakh</li><li><b>Tarun:</b> above ₹5 lakh up to ₹10 lakh</li><li><b>Tarun Plus:</b> above ₹10 lakh up to ₹20 lakh (only for those who earlier took and successfully repaid a Tarun loan)</li></ul>
<h3>Eligibility</h3><ul><li>A person running or starting a small income-generating business.</li><li>Approval depends on the business plan, income and bank rules; the lender sets the interest rate.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar, PAN, photo, address proof</li><li>Business details and cost estimate, bank statement (if asked)</li></ul>
<h3>How to apply</h3><ol><li>Apply for a Mudra loan at your bank branch, or online through the Jan Samarth portal.</li><li>Beware of anyone demanding advance money for a loan — banks do not ask for it.</li></ol>` + noteEn("mudra.org.in") });

  set("atal-pension",
    { hi: "18–40 saal ki umar me juden, 60 saal ke baad har mahine ₹1,000 se ₹5,000 tak nishchit pension milegi.", en: "Join between age 18–40 and get a guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60." },
    { hi: `<h3>Labh kya hai?</h3><ul><li>60 saal ki umar ke baad har mahine <b>₹1,000, ₹2,000, ₹3,000, ₹4,000 ya ₹5,000</b> pension, jo vikalp aap chunein.</li><li>Pension jeevan bhar milti hai, uske baad jeevan saathi ko, aur fir jama poonji namit (nominee) ko wapas milti hai.</li><li>Har mahine ki kist umar aur chuni pension par nirbhar hai — jitni kam umar me judenge, kist utni kam hogi.</li></ul>
<h3>Yogyata</h3><ul><li>Umar <b>18 se 40 saal</b>, bank/post office me bachat khata ho.</li><li>Aaykar (income tax) dene wale naye khate ke patra nahi hain.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card, bank khata jaankari, mobile number</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Apni bank shakha ya post office me Atal Pension ka form bharein.</li><li>Kist khate se apne aap kat ti hai, khate me paisa rakhein taaki kist na ruke (der par jurmana lagta hai).</li></ol>` + noteHi("npscra.nsdl.co.in"),
      en: `<h3>What is the benefit?</h3><ul><li>Monthly pension of <b>₹1,000, ₹2,000, ₹3,000, ₹4,000 or ₹5,000</b> after age 60, as per the option you choose.</li><li>Pension is lifelong, then to the spouse, and finally the corpus is returned to the nominee.</li><li>The monthly contribution depends on entry age and chosen pension — the younger you join, the lower the instalment.</li></ul>
<h3>Eligibility</h3><ul><li>Age <b>18 to 40 years</b>, with a savings account in a bank/post office.</li><li>Income-tax payers are not eligible for new accounts.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card, bank account details, mobile number</li></ul>
<h3>How to apply</h3><ol><li>Fill the Atal Pension form at your bank branch or post office.</li><li>Instalments are auto-debited; keep balance in the account so instalments do not bounce (late charges apply).</li></ol>` + noteEn("npscra.nsdl.co.in") });

  set("jan-dhan-khata",
    { hi: "Bina minimum balance ke bank khata, muft RuPay card, ₹2 lakh durghatna bima aur ₹10,000 tak overdraft ki suvidha.", en: "Bank account with no minimum balance, free RuPay card, ₹2 lakh accident insurance and overdraft up to ₹10,000." },
    { hi: `<h3>Labh kya hai?</h3><ul><li><b>Bina minimum balance</b> ke bachat khata, sarkari yojanaon ka paisa seedha isi me aata hai.</li><li>Muft <b>RuPay debit card</b>; naye khate par card ke saath <b>₹2 lakh tak durghatna bima</b> ke niyam hain.</li><li>Khata achhe se chalane par <b>₹10,000 tak overdraft</b> (udhaar) ki suvidha mil sakti hai.</li></ul>
<h3>Yogyata</h3><ul><li>10 saal se upar ka koi bhi vyakti khata khol sakta hai; jinke paas pehle se khata hai ve bhi Jan Dhan khata khol sakte hain, lekin ek hi Jan Dhan khata rakhein.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card aur photo (Aadhaar na ho to anya pehchan praman bank se poochhein)</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Najdeeki bank shakha ya bank mitra (BC) ke paas form bharkar khata kholein.</li><li>Khata sakriya rakhein taaki DBT aur bima ka labh milta rahe.</li></ol>` + noteHi("pmjdy.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li>Savings account with <b>no minimum balance</b>; government scheme money comes directly into it.</li><li>Free <b>RuPay debit card</b>; new accounts carry <b>accident insurance up to ₹2 lakh</b> under rules.</li><li><b>Overdraft up to ₹10,000</b> may be available if the account is operated well.</li></ul>
<h3>Eligibility</h3><ul><li>Anyone above 10 years of age can open an account; keep only one Jan Dhan account.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card and photo (if no Aadhaar, ask the bank for other identity proof)</li></ul>
<h3>How to apply</h3><ol><li>Fill the form at the nearest bank branch or banking correspondent (BC) and open the account.</li><li>Keep the account active so DBT and insurance benefits continue.</li></ol>` + noteEn("pmjdy.gov.in") });

  set("driving-licence", null,
    { hi: `<h3>Labh / prakriya</h3><ul><li>Pehle <b>learner licence</b> banta hai, fir test pass karne par <b>permanent licence</b> milta hai.</li><li>Bina gear wali 50cc tak ki gaadi ke liye 16 saal, anya gaadiyon ke liye aam taur par 18 saal ki umar chahiye.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card, pata praman, umar praman, photo</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Official portal parivahan.gov.in par online aavedan karein, fees online jama karein.</li><li>Learner test online/kendra par hota hai (rajya anusar); learner ke kuchh samay baad permanent ke liye driving test dein.</li><li>Fees ki taaza jaankari portal par hi check karein.</li></ol>` + noteHi("parivahan.gov.in"),
      en: `<h3>Process</h3><ul><li>First a <b>learner licence</b> is issued, then a <b>permanent licence</b> after passing the test.</li><li>Age 16 for gearless vehicles up to 50cc, generally 18 for other vehicles.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card, address proof, age proof, photo</li></ul>
<h3>How to apply</h3><ol><li>Apply online on the official portal parivahan.gov.in and pay the fee online.</li><li>The learner test is online/at a centre (as per state); after the learner period, give the driving test for the permanent licence.</li><li>Check current fees only on the portal.</li></ol>` + noteEn("parivahan.gov.in") });

  set("passport-banayein", null,
    { hi: `<h3>Prakriya</h3><ul><li>Online form, fees aur Passport Seva Kendra par appointment — yahi teen kadam hain.</li><li>Police jaanch ke baad passport dak se ghar aata hai.</li></ul>
<h3>Dastavej</h3><ul><li>Janm tithi ka praman (janm praman patra / 10th marksheet aadi)</li><li>Pata praman (Aadhaar, bijli bill, bank passbook aadi)</li><li>Naam, janm tithi aur pate ki jaankari sab dastavejon me mili ho</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Official portal passportindia.gov.in par registration karke form bharein.</li><li>Fees online jama karke appointment lein, asal dastavej lekar kendra jayein.</li><li>Fees aur samay ki taaza jaankari portal par check karein; agent ko paisa na dein.</li></ol>` + noteHi("passportindia.gov.in"),
      en: `<h3>Process</h3><ul><li>Online form, fee payment and an appointment at a Passport Seva Kendra — these are the three steps.</li><li>After police verification, the passport is delivered by post.</li></ul>
<h3>Documents</h3><ul><li>Date of birth proof (birth certificate / Class 10 marksheet etc.)</li><li>Address proof (Aadhaar, electricity bill, bank passbook etc.)</li><li>Name, date of birth and address should match across documents</li></ul>
<h3>How to apply</h3><ol><li>Register and fill the form on the official portal passportindia.gov.in.</li><li>Pay the fee online, book an appointment and visit the centre with original documents.</li><li>Check current fees and timelines on the portal; do not pay agents.</li></ol>` + noteEn("passportindia.gov.in") });

  set("aay-praman-patra-up", null,
    { hi: `<h3>Kaam kya hai?</h3><p>Scholarship, Kanya Sumangala aur kai yojanaon me parivar ki aay ka praman patra lagta hai. UP me ye e-District portal se banta hai.</p>
<h3>Dastavej</h3><ul><li>Aadhaar card, photo</li><li>Parivar ki aay ki jaankari, ration card (yadi ho)</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Official portal edistrict.up.gov.in par registration karke aay praman patra ke liye aavedan karein, ya CSC se karayein.</li><li>Jaanch (lekhpal/tehsil star) ke baad praman patra online download hota hai.</li><li>Vaigta (validity) praman patra par likhi hoti hai, samay par naya banwa lein.</li></ol>` + noteHi("edistrict.up.gov.in"),
      en: `<h3>What is it for?</h3><p>Income certificate is needed for scholarships, Kanya Sumangala and many schemes. In UP it is made through the e-District portal.</p>
<h3>Documents</h3><ul><li>Aadhaar card, photo</li><li>Family income details, ration card (if available)</li></ul>
<h3>How to apply</h3><ol><li>Register on the official portal edistrict.up.gov.in and apply for the income certificate, or get it done through a CSC.</li><li>After verification (lekhpal/tehsil level), download the certificate online.</li><li>Validity is printed on the certificate; renew it in time.</li></ol>` + noteEn("edistrict.up.gov.in") });

  set("digilocker", null,
    { hi: `<h3>Labh kya hai?</h3><ul><li>Aadhaar, driving licence, gaadi RC, marksheet jaise sarkari dastavej mobile me digital roop me milte hain.</li><li>DigiLocker se jaari dastavej asal dastavej ke barabar maane ja sakte hain (niyam dekhein).</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Official website digilocker.gov.in ya DigiLocker app par Aadhaar se jude mobile number se khata kholein.</li><li>"Issued Documents" me apne dastavej jodein.</li><li>Password aur OTP kisi ke saath sajha na karein.</li></ol>` + noteHi("digilocker.gov.in"),
      en: `<h3>What is the benefit?</h3><ul><li>Government documents like Aadhaar, driving licence, vehicle RC and marksheets are available digitally on mobile.</li><li>Documents issued through DigiLocker may be treated like originals (check the rules).</li></ul>
<h3>How to apply</h3><ol><li>Open an account on the official website digilocker.gov.in or the DigiLocker app using your Aadhaar-linked mobile number.</li><li>Add your documents under "Issued Documents".</li><li>Never share your password or OTP with anyone.</li></ol>` + noteEn("digilocker.gov.in") });

  set("epfo-uan", null,
    { hi: `<h3>Labh / jaankari</h3><ul><li>Naukri karne walon ka PF (Provident Fund) UAN number se judta hai; naukri badalne par UAN wahi rehta hai.</li><li>Balance, passbook aur KYC ki sthiti EPFO portal par dekhi ja sakti hai.</li></ul>
<h3>Dastavej / KYC</h3><ul><li>Aadhaar, PAN aur bank khata — teeno ki jaankari mili honi chahiye.</li></ul>
<h3>Kaise karein?</h3><ol><li>Official portal epfindia.gov.in par UAN activate karein.</li><li>Aadhaar, PAN aur bank KYC poora karein taaki PF nikaalne/transfer me dikkat na ho.</li><li>Naukri badalne par purana PF naye khate me transfer karein; PF nikaalne ke niyam portal par padhein.</li></ol>` + noteHi("epfindia.gov.in"),
      en: `<h3>Information</h3><ul><li>Employees' PF (Provident Fund) is linked to a UAN number; the UAN stays the same when you change jobs.</li><li>Balance, passbook and KYC status can be seen on the EPFO portal.</li></ul>
<h3>Documents / KYC</h3><ul><li>Aadhaar, PAN and bank account — details must match across all three.</li></ul>
<h3>How to do it</h3><ol><li>Activate your UAN on the official portal epfindia.gov.in.</li><li>Complete Aadhaar, PAN and bank KYC so PF withdrawal/transfer is smooth.</li><li>Transfer old PF to the new account when changing jobs; read PF withdrawal rules on the portal.</li></ol>` + noteEn("epfindia.gov.in") });

  /* Pehle se vistrit post me asal rakam/shartein jodi gayin */
  var ay = byId["ayushman-bharat-card"];
  if (ay) {
    ay.body.hi = ay.body.hi.replace("seema nahi hai.</p>",
      "seema nahi hai.</p><p><b>70 saal se upar ke buzurgon</b> ke liye bhi ₹5 lakh tak ke muft ilaaj ka alag card banta hai, chahe parivar pehle se yojana me ho ya na ho — patra portal par check karein.</p>");
    ay.body.en = ay.body.en.replace("no limit on family size.</p>",
      "no limit on family size.</p><p><b>Senior citizens above 70 years</b> also get a separate card for free treatment up to ₹5 lakh, whether or not the family is already covered — check eligibility on the portal.</p>");
    ay.date = "2026-12-22";
  }
  var aw = byId["pm-awas-yojana"];
  if (aw) {
    aw.body.hi = aw.body.hi.replace("<li>Madad ki rakam kishton me, nirmaan ke charan ke hisaab se milti hai.</li>",
      "<li>Gramin kshetra me madad aam taur par <b>₹1.20 lakh</b> (pahadi/durgam kshetra me ₹1.30 lakh) hoti hai, saath me shauchalay ke liye alag madad aur MGNREGA mazdoori ke niyam hain.</li><li>Madad ki rakam kishton me, nirmaan ke charan ke hisaab se milti hai.</li>");
    aw.body.en = aw.body.en.replace("<li>Assistance is paid in instalments linked to construction stages.</li>",
      "<li>In rural areas assistance is generally <b>₹1.20 lakh</b> (₹1.30 lakh in hilly/difficult areas), with separate support for toilets and MGNREGA wage rules.</li><li>Assistance is paid in instalments linked to construction stages.</li>");
    aw.date = "2026-12-22";
  }
  var sc = byId["up-scholarship"];
  if (sc) {
    sc.body.hi = sc.body.hi.replace("<p><b>Dhyaan dein:</b> Har saal ki antim tareekh aur aay seema alag ho sakti hai.",
      "<p><b>Aay seema (aam taur par):</b> Pre-matric ke liye parivar ki saalana aay ₹1 lakh tak aur post-matric ke liye ₹2 lakh tak hoti hai — taaza niyam portal par check karein.</p>\n<p><b>Dhyaan dein:</b> Har saal ki antim tareekh aur aay seema alag ho sakti hai.");
    sc.body.en = sc.body.en.replace("<p><b>Note:</b> Deadlines and income limits can change every year.",
      "<p><b>Income limit (generally):</b> up to ₹1 lakh a year for pre-matric and ₹2 lakh for post-matric — check the latest rules on the portal.</p>\n<p><b>Note:</b> Deadlines and income limits can change every year.");
    sc.date = "2026-12-22";
  }
})();

/* ---- Raat update (23 Dec 2026): 5 nayi asal post, official portal se
   check ki hui jaankari apne shabdon me. Saath me band ho chuke formon
   ke galat Job Alert tag theek kiye gaye hain. */
(function () {
  var byId = {};
  window.SITE_POSTS.forEach(function (p) { byId[p.id] = p; });
  function fixTags(id, remove, add) {
    var p = byId[id]; if (!p) return;
    p.tags = (p.tags || []).filter(function (x) { return remove.indexOf(x) === -1; });
    (add || []).forEach(function (x) { if (p.tags.indexOf(x) === -1) p.tags.push(x); });
  }
  // Form band ho chuke hain — "form khula hai" wala tag hataya
  fixTags("ssc-gd-constable", ["form-open"], ["upcoming"]);
  fixTags("rrb-ntpc", ["form-open"], ["upcoming"]);
  fixTags("ctet", ["form-open"], ["upcoming"]);
  fixTags("upsssc-pet", ["last-date"], ["upcoming"]);
  fixTags("ibps-clerk", ["upcoming"], []);
  // UP Police SI ka form asal me khula hai (antim tareekh 4 Jan 2027)
  fixTags("up-police-si-bharti", [], ["form-open", "last-date"]);

  var NEW = [
  {
    id: "pm-surya-ghar", category: "yojana", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "PM Surya Ghar Muft Bijli Yojana: chhat par solar, ₹78,000 tak subsidy", en: "PM Surya Ghar Muft Bijli Yojana: Rooftop solar with subsidy up to ₹78,000" },
    excerpt: { hi: "Ghar ki chhat par solar lagane par kendra sarkar subsidy deti hai — 2 kW tak ₹30,000 prati kW, kul adhiktam ₹78,000. Naya panjikaran abhi ruka ho sakta hai, portal par sthiti dekhein.", en: "The Centre subsidises rooftop solar for homes — ₹30,000 per kW up to 2 kW, maximum ₹78,000 in all. New registration may be paused, so check the portal status." },
    tags: ["pm surya ghar", "solar", "muft bijli", "rooftop solar", "subsidy", "bijli bill"],
    official: { name: "pmsuryaghar.gov.in", url: "https://pmsuryaghar.gov.in" },
    body: {
      hi: `<h3>Labh kya hai?</h3><p>Is yojana me ghar ki chhat par solar plant lagane par kendra sarkar ki subsidy seedha bank khate me aati hai, aur sahi aakar ka plant lagne par mahine me <b>300 unit tak</b> bijli ka kharch bach sakta hai.</p>
<table class="info-table"><thead><tr><th>Plant aakar</th><th>Subsidy (aam rajya)</th></tr></thead><tbody>
<tr><td>1 kW</td><td>₹30,000</td></tr>
<tr><td>2 kW</td><td>₹60,000</td></tr>
<tr><td>3 kW ya zyada</td><td>₹78,000 (adhiktam)</td></tr>
</tbody></table>
<p>Vishesh shreni ke rajyon me prati kW 10% adhik subsidy ka pravdhan hai. Mahine me 0–150 unit kharch par 1–2 kW, 150–300 unit par 2–3 kW aur 300 se zyada par 3 kW se bada plant upyukt mana jata hai.</p>
<h3>Yogyata</h3><ul><li>Ghar ke naam par bijli connection ho aur chhat par plant lagane ki jagah ho.</li><li>Aavedan bijli upbhokta ke naam se hi hota hai.</li></ul>
<h3>Dastavej</h3><ul><li>Bijli bill / upbhokta sankhya</li><li>Aadhaar aur bank khata jaankari</li><li>Ghar ke swamitva se sambandhit kagaz (portal par maanga jaye to)</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Official portal <b>pmsuryaghar.gov.in</b> par panjikaran karein.</li><li>Apni bijli company (DISCOM) aur upbhokta sankhya daalkar aavedan bharein.</li><li>Manzoori ke baad portal par suchibaddh vendor se hi plant lagwayein.</li><li>Net meter aur jaanch ke baad subsidy bank khate me aati hai.</li></ol>
<p><b>Dhyaan dein:</b> December 2026 me khabron ke anusar naye panjikaran kuch samay ke liye roke gaye the kyunki aavedan seema poori ho gayi thi. Aavedan se pehle portal par taaza sthiti zaroor dekhein. Kisi vendor ko subsidy ke naam par advance paisa na dein; helpline 15555 hai.</p>`,
      en: `<h3>What is the benefit?</h3><p>Under this scheme, the central subsidy for a rooftop solar plant is paid directly into your bank account, and a correctly sized plant can save up to <b>300 units</b> of electricity a month.</p>
<table class="info-table"><thead><tr><th>Plant size</th><th>Subsidy (general states)</th></tr></thead><tbody>
<tr><td>1 kW</td><td>₹30,000</td></tr>
<tr><td>2 kW</td><td>₹60,000</td></tr>
<tr><td>3 kW or more</td><td>₹78,000 (maximum)</td></tr>
</tbody></table>
<p>Special-category states get 10% extra subsidy per kW. A 1–2 kW plant suits 0–150 units a month, 2–3 kW suits 150–300 units, and above 300 units a plant larger than 3 kW is suitable.</p>
<h3>Eligibility</h3><ul><li>An electricity connection in the household's name and roof space for the plant.</li><li>The application is made in the electricity consumer's name.</li></ul>
<h3>Documents</h3><ul><li>Electricity bill / consumer number</li><li>Aadhaar and bank account details</li><li>House ownership papers, if asked on the portal</li></ul>
<h3>How to apply</h3><ol><li>Register on the official portal <b>pmsuryaghar.gov.in</b>.</li><li>Apply with your electricity company (DISCOM) and consumer number.</li><li>After approval, get the plant installed only by a vendor listed on the portal.</li><li>After net metering and inspection, the subsidy reaches your bank account.</li></ol>
<p><b>Note:</b> In December 2026, news reports said new registrations were paused for some time because the application limit was reached. Always check the current status on the portal before applying. Never pay any vendor advance money in the name of subsidy; the helpline is 15555.</p>`
    }
  },
  {
    id: "eshram-card", category: "documents", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "e-Shram Card: mazdooron ke liye muft panjikaran, UAN card kaise banayein", en: "e-Shram Card: Free registration for workers, how to make your UAN card" },
    excerpt: { hi: "Asangathit kshetra ke kaamgar muft me panjikaran karke 12 ank ka UAN card pa sakte hain, jisse kai yojanaon se judna aasan hota hai.", en: "Unorganised-sector workers can register free and get a 12-digit UAN card, making it easier to join many welfare schemes." },
    tags: ["eshram", "e-shram card", "mazdoor", "uan card", "shramik", "worker"],
    official: { name: "eshram.gov.in", url: "https://eshram.gov.in" },
    body: {
      hi: `<h3>e-Shram kya hai?</h3><p>e-Shram kendra sarkar ka asangathit kaamgaron ka rashtriya database hai. Panjikaran <b>bilkul muft</b> hai aur aapko <b>12 ank ka UAN (Universal Account Number)</b> card milta hai, jo naukri ya rajya badalne par bhi wahi rehta hai.</p>
<h3>Labh</h3><ul><li>Ek hi jagah se kai kalyan yojanaon ki jaankari aur aavedan ka rasta milta hai.</li><li>Portal se PMSBY durghatna bima (₹2 lakh tak ka cover, saalana premium ke saath) aur PMJJBY jeevan bima jaisi yojanaon me jud sakte hain — ye bima card se apne aap nahi milta, alag se judna padta hai.</li><li>Aapat sthiti me sarkar tak aapki jaankari pahunchti hai.</li></ul>
<h3>Yogyata</h3><ul><li>16 saal ya usse adhik aayu ke asangathit kshetra ke kaamgar — jaise mazdoor, mistri, thela-rehdi wale, ghar kaamgar, driver, kisan mazdoor.</li><li>EPFO/ESIC ke sadasya aur aaykar dene wale iske liye patra nahi maane jate.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card</li><li>Aadhaar se juda mobile number (OTP ke liye)</li><li>Bank khata jaankari</li></ul>
<h3>Panjikaran kaise karein?</h3><ol><li>Official portal <b>eshram.gov.in</b> par "Register" chunein, ya najdeeki CSC se karwayein.</li><li>Mobile number par OTP aur Aadhaar eKYC poora karein.</li><li>Apna kaam/ pesha aur bank jaankari bharein.</li><li>UAN card wahi se download ho jata hai.</li></ol>
<p><b>Savdhani:</b> Panjikaran muft hai. Koi paisa maange ya "₹2 lakh muft bima" ka lalach de to savdhaan rahein — bima ke liye alag se judna aur premium bharna padta hai.</p>`,
      en: `<h3>What is e-Shram?</h3><p>e-Shram is the central government's national database of unorganised workers. Registration is <b>completely free</b> and you get a <b>12-digit UAN (Universal Account Number)</b> card that stays the same even if you change jobs or states.</p>
<h3>Benefits</h3><ul><li>One place to find and apply for many welfare schemes.</li><li>Through the portal you can join schemes such as PMSBY accident insurance (cover up to ₹2 lakh, with a yearly premium) and PMJJBY life insurance — this cover does not come automatically with the card; you must enrol separately.</li><li>In an emergency, the government can reach you with help.</li></ul>
<h3>Eligibility</h3><ul><li>Unorganised-sector workers aged 16 or above — such as labourers, masons, street vendors, domestic workers, drivers and farm workers.</li><li>EPFO/ESIC members and income-tax payers are not treated as eligible.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card</li><li>Mobile number linked to Aadhaar (for OTP)</li><li>Bank account details</li></ul>
<h3>How to register</h3><ol><li>Choose "Register" on the official portal <b>eshram.gov.in</b>, or get it done at a CSC.</li><li>Complete mobile OTP and Aadhaar eKYC.</li><li>Fill in your occupation and bank details.</li><li>Download the UAN card from there.</li></ol>
<p><b>Caution:</b> Registration is free. Beware of anyone demanding money or promising "₹2 lakh free insurance" — insurance needs separate enrolment and premium payment.</p>`
    }
  },
  {
    id: "upsc-civil-services", category: "naukri", column: "jobs", state: "all", date: "2026-12-23",
    title: { hi: "UPSC Civil Services (IAS/IPS) Pariksha: yogyata, aayu aur prayas", en: "UPSC Civil Services (IAS/IPS) Examination: Eligibility, age and attempts" },
    excerpt: { hi: "IAS, IPS jaise padon ke liye UPSC har saal pariksha leti hai. Graduation zaroori hai; aayu 21 se 32 saal ke beech (aam shreni) hoti hai.", en: "UPSC holds this exam every year for posts like IAS and IPS. Graduation is required; age is 21 to below 32 years for the general category." },
    tags: ["upsc", "ias", "ips", "civil services", "graduate", "upcoming"],
    official: { name: "upsc.gov.in", url: "https://upsc.gov.in" },
    jobInfo: { posts: "Vigyapan me dekhein (2026 me lagbhag 933 the)", salary: "Pad ke anusar (IAS/IPS aadi)", qualification: "Graduation (kisi bhi vishay me)", lastDate: "Agla vigyapan official site par dekhein",
      dates: ["Vigyapan aane par (aam taur par saal ki shuruaat me)", "Vigyapan me di gayi tareekh", "Prarambhik pariksha vigyapan anusar"],
      fees: ["₹100 (pichhle vigyapan anusar)", "Mahila / SC / ST / PwBD: muft (pichhle vigyapan anusar)"],
      jobType: "Kendra sarkar (IAS, IPS, IFS aadi)", place: "Poora Bharat" },
    body: {
      hi: `<h3>Pariksha kya hai?</h3><p>Sangh Lok Seva Aayog (UPSC) har saal Civil Services Pariksha se IAS, IPS, IFS samet kai kendriya sevaon ke pad bharta hai. Chayan teen charanon me hota hai — prarambhik pariksha, mukhya pariksha aur sakshatkar.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari (pichhle vigyapan ke anusar)</th></tr></thead><tbody>
<tr><td>Yogyata</td><td>Manyata prapt vishvavidyalaya se graduation, kisi bhi vishay me; nyuntam pratishat ki shart nahi</td></tr>
<tr><td>Aayu (aam/EWS)</td><td>Pariksha varsh ke 1 August ko 21 saal poore, 32 saal se kam</td></tr>
<tr><td>Aayu chhoot</td><td>OBC 3 saal, SC/ST 5 saal, PwBD 10 saal (niyam anusar)</td></tr>
<tr><td>Prayas (attempts)</td><td>Aam/EWS 6, OBC 9, SC/ST aayu seema ke andar aseemit</td></tr>
<tr><td>Shulk</td><td>₹100; mahila, SC, ST aur PwBD ke liye muft</td></tr>
</tbody></table>
<h3>Form kaise bharein?</h3><ul><li>Vigyapan aane par form sirf <b>upsc.gov.in</b> se bharein.</li><li>Janm tithi wahi maani jati hai jo 10th ke praman patra me hai.</li><li>Antim varsh ke chhatra bhi sharton ke saath aavedan kar sakte hain.</li></ul>
<p><b>Dhyaan dein:</b> Padon ki sankhya, tareekh aur niyam har saal ke vigyapan me badal sakte hain. Taiyaari se pehle official vigyapan poora padhein.</p>`,
      en: `<h3>What is this exam?</h3><p>The Union Public Service Commission (UPSC) fills IAS, IPS, IFS and other central services through the Civil Services Examination every year. Selection has three stages — preliminary exam, main exam and interview.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details (as per the last notification)</th></tr></thead><tbody>
<tr><td>Qualification</td><td>Graduation in any subject from a recognised university; no minimum percentage</td></tr>
<tr><td>Age (General/EWS)</td><td>21 years completed and below 32 on 1 August of the exam year</td></tr>
<tr><td>Age relaxation</td><td>OBC 3 years, SC/ST 5 years, PwBD 10 years (as per rules)</td></tr>
<tr><td>Attempts</td><td>General/EWS 6, OBC 9, SC/ST unlimited within the age limit</td></tr>
<tr><td>Fee</td><td>₹100; free for women, SC, ST and PwBD candidates</td></tr>
</tbody></table>
<h3>How to apply</h3><ul><li>When the notification comes, apply only on <b>upsc.gov.in</b>.</li><li>The date of birth on your Class 10 certificate is the one that counts.</li><li>Final-year students may also apply, subject to conditions.</li></ul>
<p><b>Note:</b> Vacancies, dates and rules can change in each year's notification. Read the full official notification before preparing.</p>`
    }
  },
  {
    id: "ssc-mts-havaldar", category: "naukri", column: "jobs", state: "all", date: "2026-12-23",
    title: { hi: "SSC MTS / Havaldar Bharti: 10th pass ke liye kendra sarkar ki naukri", en: "SSC MTS / Havaldar Recruitment: Central government jobs for 10th pass" },
    excerpt: { hi: "10th pass yuvaon ke liye SSC MTS aur Havaldar ke pad aate hain. Vetan Pay Level-1 (₹18,000 mool vetan se shuru) hota hai.", en: "SSC MTS and Havaldar posts open for 10th-pass youth. Pay is Level-1, starting at ₹18,000 basic pay." },
    tags: ["ssc mts", "havaldar", "10th pass", "bharti", "naukri", "upcoming"],
    official: { name: "ssc.gov.in", url: "https://ssc.gov.in" },
    jobInfo: { posts: "Vigyapan me dekhein", salary: "Pay Level-1 (₹18,000–56,900)", qualification: "10th pass", lastDate: "Agla vigyapan official site par dekhein",
      dates: ["Vigyapan aane par", "Vigyapan me di gayi tareekh", "Computer pariksha vigyapan anusar"],
      fees: ["₹100 (pichhle vigyapan anusar)", "Mahila / SC / ST / PwBD / ESM: muft (pichhle vigyapan anusar)"],
      jobType: "Kendra sarkar (Group C)", place: "Poora Bharat" },
    body: {
      hi: `<h3>Bharti kya hai?</h3><p>Karmchari Chayan Aayog (SSC) Multi-Tasking Staff (MTS) aur CBIC/CBN me Havaldar ke padon ke liye ek hi pariksha leta hai. Ye kendra sarkar ke Group C pad hain.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari (pichhle vigyapan ke anusar)</th></tr></thead><tbody>
<tr><td>Yogyata</td><td>Manyata prapt board se 10th pass</td></tr>
<tr><td>Aayu</td><td>MTS ke adhikansh pad 18–25 saal; Havaldar aur kuch MTS pad 18–27 saal</td></tr>
<tr><td>Vetan</td><td>Pay Level-1, mool vetan ₹18,000–56,900, upar se bhatte</td></tr>
<tr><td>Chayan</td><td>Computer pariksha; Havaldar ke liye paidal chalne ki sharirik pariksha bhi</td></tr>
<tr><td>Shulk</td><td>₹100; mahila, SC, ST, PwBD aur ESM ke liye muft</td></tr>
</tbody></table>
<h3>Form kaise bharein?</h3><ul><li>Pehle <b>ssc.gov.in</b> par One Time Registration (OTR) karein.</li><li>Vigyapan aane par wahi se form bharein, photo/signature ke niyam dhyaan se padhein.</li></ul>
<p><b>Dhyaan dein:</b> Is samay naya form khula hona pakka nahi hai — pichhli bharti ke parinaam/vacancy ki soochnaein SSC site par aa rahi hain. Naye vigyapan ki tareekh official site par hi check karein, kisi ke kehne par paisa na dein.</p>`,
      en: `<h3>What is this recruitment?</h3><p>The Staff Selection Commission (SSC) holds one examination for Multi-Tasking Staff (MTS) and Havaldar posts in CBIC/CBN. These are central government Group C posts.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details (as per the last notification)</th></tr></thead><tbody>
<tr><td>Qualification</td><td>Class 10 pass from a recognised board</td></tr>
<tr><td>Age</td><td>Most MTS posts 18–25 years; Havaldar and some MTS posts 18–27 years</td></tr>
<tr><td>Salary</td><td>Pay Level-1, basic pay ₹18,000–56,900, plus allowances</td></tr>
<tr><td>Selection</td><td>Computer-based exam; Havaldar also has a walking physical test</td></tr>
<tr><td>Fee</td><td>₹100; free for women, SC, ST, PwBD and ESM candidates</td></tr>
</tbody></table>
<h3>How to apply</h3><ul><li>First complete One Time Registration (OTR) on <b>ssc.gov.in</b>.</li><li>When the notification comes, apply from there and follow photo/signature rules carefully.</li></ul>
<p><b>Note:</b> A new form may not be open right now — result and vacancy notices of the previous cycle are appearing on the SSC website. Check the new notification date only on the official site, and never pay anyone for a job.</p>`
    }
  },
  {
    id: "national-scholarship-portal", category: "shiksha", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "National Scholarship Portal (NSP): kendriya chhatravritti ke liye OTR aur aavedan", en: "National Scholarship Portal (NSP): OTR and application for central scholarships" },
    excerpt: { hi: "Kendra sarkar ki chhatravrittiyon ke liye ek hi portal hai. Pehle OTR number banta hai, fir yojana chun kar aavedan hota hai.", en: "There is one portal for central government scholarships. First you create an OTR number, then apply for a scheme." },
    tags: ["nsp", "national scholarship portal", "scholarship", "otr", "chhatravritti", "student"],
    official: { name: "scholarships.gov.in", url: "https://scholarships.gov.in" },
    body: {
      hi: `<h3>NSP kya hai?</h3><p>National Scholarship Portal (NSP) kendra sarkar ki chhatravritti yojanaon ke liye ek hi official website hai — <b>scholarships.gov.in</b>. Isi naam ki nakli websiteon se bachein.</p>
<h3>Labh</h3><ul><li>Kai kendriya chhatravrittiyon ke liye ek jagah aavedan hota hai.</li><li>Paisa seedha Aadhaar se jude bank khate me DBT se aata hai.</li></ul>
<h3>Yogyata</h3><ul><li>Har yojana ki shartein alag hoti hain — kaksha, aay seema aur varg ke hisaab se portal par dekhein.</li><li>2024-25 se aavedan ke liye <b>OTR (One Time Registration)</b> number zaroori hai, jo poori padhai ke dauraan wahi rehta hai.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card (ya Aadhaar panjikaran raseed)</li><li>Aadhaar se juda mobile number</li><li>Aadhaar-seeded bank khata</li><li>Aay / jati praman patra aur marksheet (yojana anusar)</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>Portal par pehle OTR banayein — ye muft hai; CSC se karwane par nirdharit shulk lag sakta hai.</li><li>OTR se login karke apni patra yojana chunein aur form bharein.</li><li>Form jama karne ke baad sansthan (school/college) se jaanch karwana zaroori hai.</li></ol>
<p><b>Dhyaan dein:</b> Har yojana ki antim tareekh alag hoti hai. Apni yojana ki tareekh portal par check karke samay par aavedan karein, aur ek se zyada OTR na banayein.</p>`,
      en: `<h3>What is NSP?</h3><p>The National Scholarship Portal (NSP) is the single official website for central government scholarship schemes — <b>scholarships.gov.in</b>. Beware of look-alike websites using the same name.</p>
<h3>Benefits</h3><ul><li>Apply for many central scholarships in one place.</li><li>Money is paid by DBT directly into your Aadhaar-seeded bank account.</li></ul>
<h3>Eligibility</h3><ul><li>Each scheme has its own conditions — class, income limit and category; check them on the portal.</li><li>Since 2024-25, an <b>OTR (One Time Registration)</b> number is required to apply, and it stays the same throughout your studies.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card (or Aadhaar enrolment slip)</li><li>Mobile number linked to Aadhaar</li><li>Aadhaar-seeded bank account</li><li>Income / caste certificate and marksheet, as per the scheme</li></ul>
<h3>How to apply</h3><ol><li>First create your OTR on the portal — it is free; a CSC may charge a fixed fee.</li><li>Log in with the OTR, choose a scheme you are eligible for and fill the form.</li><li>After submitting, verification by your school/college is essential.</li></ol>
<p><b>Note:</b> Every scheme has a different last date. Check your scheme's date on the portal, apply in time, and do not create more than one OTR.</p>`
    }
  }
  ,
  {
    id: "ayushman-vay-vandana", category: "yojana", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "Ayushman Vay Vandana Card: 70 saal se upar sabko ₹5 lakh ka muft ilaaj cover", en: "Ayushman Vay Vandana Card: Free treatment cover of ₹5 lakh for everyone aged 70 and above" },
    excerpt: { hi: "70 saal ya usse adhik aayu ke har nagrik ko, aay chahe kitni bhi ho, Ayushman Bharat ke tahat saal me ₹5 lakh tak ka cashless ilaaj cover milta hai.", en: "Every citizen aged 70 or above, whatever their income, gets cashless treatment cover of up to ₹5 lakh a year under Ayushman Bharat." },
    tags: ["ayushman vay vandana", "senior citizen", "70 saal", "muft ilaaj", "pmjay", "buzurg"],
    official: { name: "beneficiary.nha.gov.in", url: "https://beneficiary.nha.gov.in" },
    body: {
      hi: `<h3>Ye card kya hai?</h3><p>Ayushman Bharat (PM-JAY) ko October 2024 me badha kar <b>70 saal ya usse adhik aayu ke sabhi varishth nagrikon</b> ko shamil kiya gaya, chahe unki aay ya samajik sthiti kuch bhi ho. Inke liye alag <b>Ayushman Vay Vandana Card</b> banta hai.</p>
<h3>Labh</h3><ul><li>Suchibaddh (empanelled) aspatal me <b>saal me ₹5 lakh tak</b> ka cashless ilaaj.</li><li>Jo parivar pehle se PM-JAY me hai, uske 70+ sadasyon ko parivar ke cover ke upar <b>alag se ₹5 lakh tak ka top-up</b> milta hai, jo 70 se kam umr walon ke saath saajha nahi hota.</li><li>Jo parivar pehle PM-JAY me nahi tha, uske 70+ sadasya milkar ₹5 lakh ka cover saajha karte hain.</li></ul>
<h3>Yogyata</h3><ul><li>Aayu 70 saal ya adhik — aayu Aadhaar ke anusar maani jati hai.</li><li>Aay ki koi seema nahi hai.</li><li>CGHS/ECHS jaisi yojana ke sadasyon ko dono me se ek chunna padta hai.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar card</li><li>Aadhaar se juda mobile number (OTP ke liye)</li></ul>
<h3>Card kaise banayein?</h3><ol><li>Official portal <b>beneficiary.nha.gov.in</b> ya Ayushman App par mobile number se login karein.</li><li>70+ wala vikalp chun kar Aadhaar eKYC poora karein.</li><li>Card wahi se download ho jata hai; chahein to najdeeki suchibaddh aspatal ya CSC se bhi banwa sakte hain.</li></ol>
<p><b>Dhyaan dein:</b> Card aur panjikaran muft hai. Koi paisa maange to savdhaan rahein. Jaankari ke liye rashtriya helpline <b>14555</b> hai.</p>`,
      en: `<h3>What is this card?</h3><p>In October 2024, Ayushman Bharat (PM-JAY) was expanded to cover <b>all senior citizens aged 70 years and above</b>, whatever their income or socio-economic status. They get a separate <b>Ayushman Vay Vandana Card</b>.</p>
<h3>Benefits</h3><ul><li>Cashless treatment of up to <b>₹5 lakh a year</b> at empanelled hospitals.</li><li>If the family is already covered under PM-JAY, its members aged 70+ get an <b>additional top-up of up to ₹5 lakh</b>, not shared with members below 70.</li><li>If the family was not covered before, its members aged 70+ share the ₹5 lakh cover between them.</li></ul>
<h3>Eligibility</h3><ul><li>Age 70 years or above, as recorded in Aadhaar.</li><li>There is no income limit.</li><li>Members of schemes like CGHS/ECHS must choose one of the two.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar card</li><li>Mobile number linked to Aadhaar (for OTP)</li></ul>
<h3>How to get the card</h3><ol><li>Log in with your mobile number on the official portal <b>beneficiary.nha.gov.in</b> or the Ayushman App.</li><li>Choose the 70+ option and complete Aadhaar eKYC.</li><li>Download the card from there; you can also get it made at a nearby empanelled hospital or CSC.</li></ol>
<p><b>Note:</b> The card and registration are free. Beware of anyone demanding money. The national helpline is <b>14555</b>.</p>`
    }
  },
  {
    id: "pm-jeevan-jyoti-bima", category: "finance", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "PM Jeevan Jyoti Bima Yojana (PMJJBY): saal ke ₹436 me ₹2 lakh ka jeevan bima", en: "PM Jeevan Jyoti Bima Yojana (PMJJBY): Life cover of ₹2 lakh for ₹436 a year" },
    excerpt: { hi: "18 se 50 saal ke bank khata dharkon ke liye sarkari jeevan bima — kisi bhi karan se mrityu par parivar ko ₹2 lakh milte hain.", en: "Government life insurance for bank account holders aged 18 to 50 — the family gets ₹2 lakh on death due to any reason." },
    tags: ["pmjjby", "jeevan jyoti bima", "life insurance", "bima", "436"],
    official: { name: "jansuraksha.gov.in", url: "https://jansuraksha.gov.in" },
    body: {
      hi: `<h3>Yojana kya hai?</h3><p>Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY) ek saal ka jeevan bima hai jo har saal renew hota hai. Bima avadhi <b>1 June se 31 May</b> tak hoti hai aur premium bank khate se apne aap kat jata hai.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Bima rakam</td><td>₹2 lakh (kisi bhi karan se mrityu par namankit vyakti ko)</td></tr>
<tr><td>Saalana premium</td><td>₹436 prati vyakti</td></tr>
<tr><td>Aayu</td><td>Judne ke samay 18 se 50 saal</td></tr>
<tr><td>Zaroori</td><td>Bank ya dakghar khata aur auto-debit ki sahmati</td></tr>
</tbody></table>
<h3>Yogyata aur dastavej</h3><ul><li>18–50 saal ka koi bhi bank/dakghar khata dharak jud sakta hai.</li><li>Aadhaar aur khate se juda mobile number rakhein; namankit (nominee) ka naam zaroor dein.</li><li>Saal ke beech me judne par premium kam (pro-rata) lagta hai.</li></ul>
<h3>Kaise judein?</h3><ol><li>Apne bank, dakghar ya bank mitra (BC) ke paas jayein, ya net-banking/mobile app me ye vikalp dekhein.</li><li>Sahmati form bhar kar auto-debit ki anumati dein.</li><li>Har saal khate me premium jitna paisa rakhein, warna bima band ho sakta hai.</li></ol>
<p><b>Dhyaan dein:</b> Ye sirf mrityu par milne wala bima hai — jeevit rehne par koi rakam wapas nahi milti. Ek se zyada jagah judne par bhi cover ₹2 lakh hi rehta hai, isliye ek hi khate se judein.</p>`,
      en: `<h3>What is the scheme?</h3><p>Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY) is a one-year life cover that renews every year. The cover period runs from <b>1 June to 31 May</b> and the premium is auto-debited from your bank account.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Cover amount</td><td>₹2 lakh to the nominee on death due to any reason</td></tr>
<tr><td>Yearly premium</td><td>₹436 per person</td></tr>
<tr><td>Age</td><td>18 to 50 years at the time of joining</td></tr>
<tr><td>Required</td><td>A bank or post office account and consent for auto-debit</td></tr>
</tbody></table>
<h3>Eligibility and documents</h3><ul><li>Any bank/post office account holder aged 18–50 can join.</li><li>Keep your Aadhaar and the mobile number linked to the account ready; do name a nominee.</li><li>Joining in the middle of the year costs a lower, pro-rata premium.</li></ul>
<h3>How to join</h3><ol><li>Visit your bank, post office or banking correspondent (BC), or look for the option in net-banking/mobile app.</li><li>Fill the consent form and allow auto-debit.</li><li>Keep enough balance for the premium every year, or the cover may stop.</li></ol>
<p><b>Note:</b> This pays only on death — there is no money back for surviving the term. Joining from more than one account still gives only ₹2 lakh cover, so join from just one account.</p>`
    }
  },
  {
    id: "pm-suraksha-bima", category: "finance", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "PM Suraksha Bima Yojana (PMSBY): saal ke ₹20 me ₹2 lakh ka durghatna bima", en: "PM Suraksha Bima Yojana (PMSBY): Accident cover of ₹2 lakh for ₹20 a year" },
    excerpt: { hi: "18 se 70 saal ke khata dharkon ke liye durghatna bima — durghatna me mrityu ya poori viklangta par ₹2 lakh, aanshik viklangta par ₹1 lakh.", en: "Accident insurance for account holders aged 18 to 70 — ₹2 lakh on accidental death or total disability, ₹1 lakh on partial disability." },
    tags: ["pmsby", "suraksha bima", "accident insurance", "durghatna bima", "20 rupaye"],
    official: { name: "jansuraksha.gov.in", url: "https://jansuraksha.gov.in" },
    body: {
      hi: `<h3>Yojana kya hai?</h3><p>Pradhan Mantri Suraksha Bima Yojana (PMSBY) ek saal ka durghatna bima hai jo har saal renew hota hai. Bima avadhi <b>1 June se 31 May</b> tak hoti hai aur premium khate se apne aap kat jata hai.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Durghatna me mrityu / poori viklangta</td><td>₹2 lakh</td></tr>
<tr><td>Aanshik viklangta (ek aankh/haath/pair)</td><td>₹1 lakh</td></tr>
<tr><td>Saalana premium</td><td>₹20 prati vyakti</td></tr>
<tr><td>Aayu</td><td>18 se 70 saal</td></tr>
</tbody></table>
<h3>Yogyata aur dastavej</h3><ul><li>18–70 saal ka bank/dakghar khata dharak jud sakta hai.</li><li>Aadhaar, khate se juda mobile aur namankit (nominee) ka naam zaroori rakhein.</li></ul>
<h3>Kaise judein?</h3><ol><li>Bank, dakghar, bank mitra (BC) ya net-banking/mobile app se judein.</li><li>Sahmati dekar auto-debit chalu karein aur har saal khate me paisa rakhein.</li><li>Durghatna hone par bank ke dwara daava (claim) karein — kagaz bank se hi milte hain.</li></ol>
<p><b>Dhyaan dein:</b> Ye bima sirf <b>durghatna</b> par milta hai, bimari se mrityu par nahi. Jeevan bima ke liye PMJJBY alag hai — dono ek saath liye ja sakte hain, kul premium saal ka ₹456 banta hai.</p>`,
      en: `<h3>What is the scheme?</h3><p>Pradhan Mantri Suraksha Bima Yojana (PMSBY) is a one-year accident cover that renews every year. The cover period runs from <b>1 June to 31 May</b> and the premium is auto-debited from your account.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Accidental death / total disability</td><td>₹2 lakh</td></tr>
<tr><td>Partial disability (one eye/hand/foot)</td><td>₹1 lakh</td></tr>
<tr><td>Yearly premium</td><td>₹20 per person</td></tr>
<tr><td>Age</td><td>18 to 70 years</td></tr>
</tbody></table>
<h3>Eligibility and documents</h3><ul><li>Any bank/post office account holder aged 18–70 can join.</li><li>Keep Aadhaar, the mobile number linked to the account and a nominee's name ready.</li></ul>
<h3>How to join</h3><ol><li>Join through your bank, post office, banking correspondent (BC) or net-banking/mobile app.</li><li>Give consent for auto-debit and keep balance in the account every year.</li><li>If an accident happens, claim through the bank — the papers come from the bank itself.</li></ol>
<p><b>Note:</b> This cover pays only for <b>accidents</b>, not death due to illness. PMJJBY is the separate life cover — both can be taken together for a total premium of ₹456 a year.</p>`
    }
  },
  {
    id: "janm-praman-patra", category: "documents", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "Janm Praman Patra (Birth Certificate): 21 din ke andar muft panjikaran kaise karein", en: "Birth Certificate: How to register free within 21 days" },
    excerpt: { hi: "Bachche ke janm ki soochna 21 din ke andar dene par panjikaran aur pehla praman patra muft milta hai. Der hone par prakriya lambi ho jati hai.", en: "Reporting a birth within 21 days makes registration and the first certificate free. Delay makes the process longer." },
    tags: ["birth certificate", "janm praman patra", "crs portal", "bachcha", "panjikaran"],
    official: { name: "dc.crsorgi.gov.in", url: "https://dc.crsorgi.gov.in" },
    body: {
      hi: `<h3>Niyam kya hai?</h3><p>Har janm ka panjikaran kanoonan zaroori hai. Janm ke <b>21 din ke andar</b> soochna dene par panjikaran <b>muft</b> hota hai aur pehla praman patra bhi muft milta hai. Panjikaran usi jagah ke Registrar ke paas hota hai jahan bachche ka janm hua ho.</p>
<h3>Kahan aur kaise karein?</h3><ul><li><b>Aspatal me janm:</b> Aam taur par aspatal hi soochna bhej deta hai — discharge ke samay poochh lein ki panjikaran hua ya nahi.</li><li><b>Ghar par janm:</b> Nagar palika / gram panchayat ke Registrar ke paas jayein, ya official CRS portal <b>dc.crsorgi.gov.in</b> par General Public Signup karke soochna dein (sabhi rajyon me online suvidha ek jaisi nahi hai).</li><li>Naam tay na ho to bina naam ke bhi panjikaran ho jata hai; naam baad me joda ja sakta hai.</li></ul>
<h3>Dastavej / jaankari</h3><ul><li>Mata-pita ka naam, pata aur Aadhaar</li><li>Janm ki tareekh aur jagah; aspatal ki discharge slip (agar ho)</li><li>Soochna dene wale ka mobile number</li></ul>
<h3>Der ho jaye to?</h3><ul><li>21 din ke baad der shulk aur adhik kagazi prakriya lagti hai; zyada der par adhikari/magistrate ke aadesh tak ki naubat aa sakti hai.</li><li>Isliye janm ke turant baad panjikaran karwana sabse aasan aur sasta padta hai.</li></ul>
<p><b>Savdhani:</b> Praman patra sirf sarkari Registrar ya official portal se milta hai. Kisi agent ko badi rakam na dein, aur praman patra ki digital copy DigiLocker me bhi surakshit rakhein.</p>`,
      en: `<h3>What is the rule?</h3><p>Every birth must be registered by law. If the birth is reported <b>within 21 days</b>, registration is <b>free</b> and the first certificate is also free. Registration is done with the Registrar of the place where the child was born.</p>
<h3>Where and how</h3><ul><li><b>Birth in a hospital:</b> The hospital usually sends the report itself — ask at discharge whether registration is done.</li><li><b>Birth at home:</b> Go to the Registrar of your municipality / gram panchayat, or report through General Public Signup on the official CRS portal <b>dc.crsorgi.gov.in</b> (online facility is not the same in every state).</li><li>If the name is not decided, registration can be done without a name; the name can be added later.</li></ul>
<h3>Documents / details</h3><ul><li>Parents' names, address and Aadhaar</li><li>Date and place of birth; hospital discharge slip, if any</li><li>Mobile number of the person reporting</li></ul>
<h3>If you are late</h3><ul><li>After 21 days a late fee and more paperwork apply; a long delay can even need an officer's/magistrate's order.</li><li>Registering soon after birth is therefore the easiest and cheapest route.</li></ul>
<p><b>Caution:</b> A birth certificate is issued only by a government Registrar or the official portal. Do not pay an agent a large sum, and keep a digital copy safe in DigiLocker too.</p>`
    }
  },
  {
    id: "ssc-chsl", category: "naukri", column: "jobs", state: "all", date: "2026-12-23",
    title: { hi: "SSC CHSL Bharti: 12th pass ke liye LDC, JSA aur Data Entry Operator ke pad", en: "SSC CHSL Recruitment: LDC, JSA and Data Entry Operator posts for 12th pass" },
    excerpt: { hi: "Kendra sarkar ke vibhagon me clerk aur data entry ke padon ke liye SSC har saal CHSL pariksha leti hai. Yogyata 12th pass, aayu 18–27 saal (aam shreni).", en: "SSC holds the CHSL exam every year for clerk and data entry posts in central government departments. Qualification is 12th pass, age 18–27 years (general category)." },
    tags: ["ssc chsl", "ldc", "jsa", "data entry operator", "12th pass", "clerk", "upcoming"],
    official: { name: "ssc.gov.in", url: "https://ssc.gov.in" },
    jobInfo: { posts: "Vigyapan me dekhein", salary: "Pad ke anusar (Pay Level vigyapan me)", qualification: "12th pass (kuch DEO padon ke liye Science + Maths)", lastDate: "Agla vigyapan official site par dekhein",
      dates: ["Vigyapan aane par", "Vigyapan me di gayi tareekh", "Pariksha vigyapan anusar"],
      fees: ["₹100 (pichhle vigyapan anusar)", "Mahila / SC / ST / PwBD / poorv sainik: muft (pichhle vigyapan anusar)"],
      jobType: "Kendra sarkar (LDC, JSA, DEO)", place: "Poora Bharat" },
    body: {
      hi: `<h3>Pariksha kya hai?</h3><p>Staff Selection Commission (SSC) har saal Combined Higher Secondary Level (CHSL) pariksha se kendra sarkar ke vibhagon me <b>Lower Division Clerk (LDC), Junior Secretariat Assistant (JSA) aur Data Entry Operator (DEO)</b> ke pad bharta hai. Chayan computer aadharit pariksha (Tier-I, Tier-II) se hota hai.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari (pichhle vigyapan ke anusar)</th></tr></thead><tbody>
<tr><td>Yogyata</td><td>12th pass; kuch DEO padon ke liye Science stream me Maths zaroori</td></tr>
<tr><td>Aayu (aam shreni)</td><td>18 se 27 saal (vigyapan me di gayi tareekh par)</td></tr>
<tr><td>Aayu chhoot</td><td>OBC 3 saal, SC/ST 5 saal (niyam anusar)</td></tr>
<tr><td>Shulk</td><td>₹100; mahila, SC, ST, PwBD aur poorv sainikon ke liye muft</td></tr>
<tr><td>Vetan</td><td>Pad ke Pay Level ke anusar — vigyapan me diya jata hai</td></tr>
</tbody></table>
<h3>Form kaise bharein?</h3><ul><li>Vigyapan aane par form sirf <b>ssc.gov.in</b> se bharein; ek baar ka panjikaran (OTR) pehle karna padta hai.</li><li>Photo aur hastakshar vigyapan ke niyam anusar hi lagayein, warna form radd ho sakta hai.</li><li>12th ki pariksha de chuke chhatra bhi sharton ke saath aavedan kar sakte hain.</li></ul>
<p><b>Dhyaan dein:</b> Padon ki sankhya, tareekh aur niyam har saal badal sakte hain. Is samay naya form khula hona pakka nahi hai — taaza vigyapan official site par hi check karein, aur naukri ke naam par kisi ko paisa na dein.</p>`,
      en: `<h3>What is the exam?</h3><p>Every year the Staff Selection Commission (SSC) fills <b>Lower Division Clerk (LDC), Junior Secretariat Assistant (JSA) and Data Entry Operator (DEO)</b> posts in central government departments through the Combined Higher Secondary Level (CHSL) exam. Selection is through computer-based tests (Tier-I and Tier-II).</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details (as per the previous notification)</th></tr></thead><tbody>
<tr><td>Qualification</td><td>12th pass; Science stream with Mathematics for some DEO posts</td></tr>
<tr><td>Age (general category)</td><td>18 to 27 years on the date given in the notification</td></tr>
<tr><td>Age relaxation</td><td>OBC 3 years, SC/ST 5 years, as per rules</td></tr>
<tr><td>Fee</td><td>₹100; free for women, SC, ST, PwBD and ex-servicemen</td></tr>
<tr><td>Salary</td><td>As per the post's Pay Level, given in the notification</td></tr>
</tbody></table>
<h3>How to apply</h3><ul><li>When the notification comes, apply only on <b>ssc.gov.in</b>; one-time registration (OTR) is needed first.</li><li>Upload photo and signature exactly as the notification says, or the form can be rejected.</li><li>Students who have appeared in Class 12 can also apply, subject to conditions.</li></ul>
<p><b>Note:</b> Vacancies, dates and rules can change every year. A new form may not be open right now — check the latest notification only on the official site, and never pay anyone for a job.</p>`
    }
  }

  ];

  NEW.forEach(function (p) {
    if (!byId[p.id]) window.SITE_POSTS.push(p);
  });
})();

/* ---- Raat kaam run 2 (23 Dec 2026, 02:07 IST): 5 nayi post.
   Jaankari PIB / Sansad jawab / official portal FAQ se check ki gayi,
   apne shabdon me. Rakam/tareekh jahan badal sakti hai wahan
   official site par check likha hai. */
(function () {
  var byId = {};
  window.SITE_POSTS.forEach(function (p) { byId[p.id] = p; });
  var NEW = [
  {
    id: "pm-internship-scheme", category: "naukri", column: "jobs", state: "all", date: "2026-12-23",
    title: { hi: "PM Internship Scheme: badi company me 6–9 mahine internship, ₹9,000 mahina", en: "PM Internship Scheme: 6–9 month internship in a top company, ₹9,000 a month" },
    excerpt: { hi: "18–25 saal ke yuvaon ko badi companiyon me internship milti hai. March 2026 ke naye niyamon me mahina ₹9,000 aur ek baar ₹6,000 grant hai. Form sirf official portal par, bilkul muft.", en: "Youth aged 18–25 get internships in top companies. Under the March 2026 revised rules, monthly assistance is ₹9,000 plus a one-time ₹6,000 grant. Apply only on the official portal, completely free." },
    tags: ["pm internship", "internship", "pmis", "yuva", "stipend", "upcoming"],
    official: { name: "pminternship.mca.gov.in", url: "https://pminternship.mca.gov.in" },
    jobInfo: { posts: "Portal par company-wise avsar", salary: "₹9,000 mahina + ₹6,000 ek baar grant", qualification: "10th / 12th / ITI / diploma / degree", lastDate: "Portal par har avsar ki tareekh dekhein",
      dates: ["Portal par lagatar avsar aate hain", "Har avsar ki apni antim tareekh", "Chayan company karti hai"],
      fees: ["Muft (koi shulk nahi)", "Sabhi ke liye muft"],
      jobType: "Internship (naukri nahi hai)", place: "Poora Bharat" },
    body: {
      hi: `<h3>Yojana kya hai?</h3><p>Pradhan Mantri Internship Yojana (PMIS) me yuvaon ko desh ki badi companiyon me asal kaam seekhne ka mauka milta hai. Ye <b>sarkari naukri nahi hai</b> aur isse naukri pakki nahi hoti, lekin kaam ka anubhav aur praman patra milta hai. March 2026 me niyam badle gaye hain, isliye purani khabron wale ₹5,000 aur 12 mahine wale aankde ab lagu nahi hain.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari (March 2026 ke naye niyam)</th></tr></thead><tbody>
<tr><td>Aayu</td><td>18 se 25 saal (aavedan ki tareekh par)</td></tr>
<tr><td>Avadhi</td><td>6 ya 9 mahine</td></tr>
<tr><td>Mahina sahayata</td><td>₹9,000 (₹8,100 tak sarkar DBT se + ₹900 company se)</td></tr>
<tr><td>Ek baar grant</td><td>₹6,000 (judne par, aakasmik kharch ke liye)</td></tr>
<tr><td>Yogyata</td><td>10th, 12th, ITI, polytechnic diploma ya degree (BA, BSc, BCom, BCA, BTech aadi)</td></tr>
<tr><td>Shulk</td><td>Bilkul muft</td></tr>
</tbody></table>
<h3>Kaun aavedan kar sakta hai?</h3><ul><li>Bharatiya nagrik ho.</li><li>Poore samay ki naukri me na ho aur poore samay ki padhai me na ho (online/distance padhai chalegi; antim varsh ke chhatra sharton ke saath patra hain).</li><li>Parivar ki aay aur anya apatratayein portal ke FAQ me di hain — form bharne se pehle padh lein.</li></ul>
<h3>Form kaise bharein?</h3><ol><li>Sirf official portal <b>pminternship.mca.gov.in</b> par panjikaran karein.</li><li>Aadhaar e-KYC poora karke apni profile (yogyata, kshetra, pasandeeda jagah) bharein.</li><li>Portal par aaye avsaron me se chunein aur aavedan karein; antim chayan company karti hai.</li><li>Bank khata Aadhaar se juda (seeded) rakhein, warna DBT ruk sakta hai.</li></ol>
<p><b>Dhyaan dein:</b> Pilot charan December 2026 tak badhaya gaya tha; aage ka charan aur niyam portal par hi pakke honge. Internship ke naam par paisa maangne wala farzi hai — aavedan bilkul muft hai.</p>`,
      en: `<h3>What is the scheme?</h3><p>The Prime Minister's Internship Scheme (PMIS) gives young people a chance to learn real work inside India's top companies. It is <b>not a government job</b> and does not guarantee one, but it gives work experience and a certificate. The rules changed in March 2026, so the older ₹5,000 and 12-month figures in old reports no longer apply.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details (revised rules, March 2026)</th></tr></thead><tbody>
<tr><td>Age</td><td>18 to 25 years on the date of application</td></tr>
<tr><td>Duration</td><td>6 or 9 months</td></tr>
<tr><td>Monthly assistance</td><td>₹9,000 (up to ₹8,100 from the government by DBT + ₹900 from the company)</td></tr>
<tr><td>One-time grant</td><td>₹6,000 on joining, for incidental expenses</td></tr>
<tr><td>Qualification</td><td>Class 10, Class 12, ITI, polytechnic diploma or a degree (BA, BSc, BCom, BCA, BTech etc.)</td></tr>
<tr><td>Fee</td><td>Completely free</td></tr>
</tbody></table>
<h3>Who can apply?</h3><ul><li>Indian citizens.</li><li>Not in full-time employment and not in full-time education (online/distance study is allowed; final-year students are eligible with conditions).</li><li>Family income and other exclusions are listed in the portal FAQ — read them before applying.</li></ul>
<h3>How to apply</h3><ol><li>Register only on the official portal <b>pminternship.mca.gov.in</b>.</li><li>Complete Aadhaar e-KYC and fill your profile (qualification, sector, preferred location).</li><li>Choose from the opportunities listed on the portal and apply; the company makes the final selection.</li><li>Keep your bank account Aadhaar-seeded, or the DBT can be held up.</li></ol>
<p><b>Note:</b> The pilot phase was extended till December 2026; the next phase and its rules will be confirmed only on the portal. Anyone demanding money for an internship is a fraud — applying is completely free.</p>`
    }
  },
  {
    id: "pmegp-yojana", category: "finance", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "PMEGP Yojana: naya karobar shuru karne par 15%–35% subsidy wala loan", en: "PMEGP Scheme: 15%–35% subsidy-linked loan to start a new business" },
    excerpt: { hi: "Nayi micro unit (factory ya service) ke liye bank loan par sarkar margin money subsidy deti hai — aam shreni ko 15%–25%, vishesh shreni ko 25%–35%. Aavedan KVIC portal se hota hai.", en: "For a new micro unit (manufacturing or service), the government gives margin money subsidy on a bank loan — 15%–25% for general category, 25%–35% for special category. Apply through the KVIC portal." },
    tags: ["pmegp", "subsidy", "karobar", "business loan", "kvic", "udyog"],
    official: { name: "kviconline.gov.in", url: "https://www.kviconline.gov.in" },
    body: {
      hi: `<h3>Yojana kya hai?</h3><p>Pradhan Mantri Rozgar Srijan Karyakram (PMEGP) me naya chhota karobar (micro enterprise) shuru karne ke liye bank se loan milta hai aur project lagat ka ek hissa sarkar <b>margin money subsidy</b> ke roop me deti hai. Subsidy haath me nakad nahi milti; wo loan khate me rakhi jaakar samay ke baad samayojit hoti hai. Ye sirf <b>naye</b> karobar ke liye hai, purani unit ke liye nahi (vistaar ke liye dusra loan alag niyamon se milta hai).</p>
<table class="info-table"><thead><tr><th>Shreni</th><th>Apna hissa</th><th>Subsidy (shahari)</th><th>Subsidy (gramin)</th></tr></thead><tbody>
<tr><td>Aam shreni</td><td>10%</td><td>15%</td><td>25%</td></tr>
<tr><td>Vishesh shreni (SC/ST/OBC, mahila, alp-sankhyak, poorv sainik, divyang aadi)</td><td>5%</td><td>25%</td><td>35%</td></tr>
</tbody></table>
<table class="info-table"><thead><tr><th>Kshetra</th><th>Subsidy ke liye adhiktam project lagat</th></tr></thead><tbody>
<tr><td>Utpadaan (manufacturing)</td><td>₹50 lakh</td></tr>
<tr><td>Seva / vyapaar (service)</td><td>₹20 lakh</td></tr>
</tbody></table>
<h3>Yogyata</h3><ul><li>Aayu 18 saal se zyada ho.</li><li>Bade project ke liye kam se kam 8th pass ki shart lagti hai (seema portal par dekhein).</li><li>Zameen ki keemat project lagat me nahi judti.</li></ul>
<h3>Dastavej</h3><ul><li>Aadhaar, PAN, photo</li><li>Shiksha / jaati praman patra (lagu ho to)</li><li>Project report (karobar ki yojana aur lagat ka hisaab)</li><li>Bank khata jaankari</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li>KVIC ke PMEGP e-portal <b>kviconline.gov.in</b> par online aavedan karein.</li><li>Aavedan bank tak jata hai; bank project jaanch karke loan manzoor karta hai.</li><li>Loan ke baad prashikshan (EDP) aur phir subsidy ki prakriya hoti hai.</li></ol>
<p><b>Dhyaan dein:</b> Loan bank ke niyamon se milta hai, subsidy ka matlab muft paisa nahi hai — kisht samay par bharni hogi. Project report banwane ya form bharne ke naam par badi rakam maangne walon se savdhaan rahein, aur taaza niyam portal par check karein.</p>`,
      en: `<h3>What is the scheme?</h3><p>Under the Prime Minister's Employment Generation Programme (PMEGP), you get a bank loan to start a new micro enterprise and the government pays part of the project cost as <b>margin money subsidy</b>. The subsidy is not cash in hand; it is held against the loan account and adjusted after a lock-in period. It is only for a <b>new</b> enterprise, not an existing unit (a second loan for expansion follows separate rules).</p>
<table class="info-table"><thead><tr><th>Category</th><th>Your contribution</th><th>Subsidy (urban)</th><th>Subsidy (rural)</th></tr></thead><tbody>
<tr><td>General category</td><td>10%</td><td>15%</td><td>25%</td></tr>
<tr><td>Special category (SC/ST/OBC, women, minorities, ex-servicemen, differently-abled etc.)</td><td>5%</td><td>25%</td><td>35%</td></tr>
</tbody></table>
<table class="info-table"><thead><tr><th>Sector</th><th>Maximum project cost for subsidy</th></tr></thead><tbody>
<tr><td>Manufacturing</td><td>₹50 lakh</td></tr>
<tr><td>Service / business</td><td>₹20 lakh</td></tr>
</tbody></table>
<h3>Eligibility</h3><ul><li>Age above 18 years.</li><li>At least Class 8 pass is required for larger projects (check the limit on the portal).</li><li>Land cost is not counted in the project cost.</li></ul>
<h3>Documents</h3><ul><li>Aadhaar, PAN, photograph</li><li>Education / caste certificate, if applicable</li><li>Project report (business plan and cost estimate)</li><li>Bank account details</li></ul>
<h3>How to apply</h3><ol><li>Apply online on KVIC's PMEGP e-portal, <b>kviconline.gov.in</b>.</li><li>The application goes to the bank, which appraises the project and sanctions the loan.</li><li>After the loan comes training (EDP) and then the subsidy process.</li></ol>
<p><b>Note:</b> The loan follows bank rules; subsidy does not mean free money — instalments must be paid on time. Beware of anyone charging a large sum to make a project report or fill the form, and check the latest rules on the portal.</p>`
    }
  },
  {
    id: "pm-jan-aushadhi", category: "yojana", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "Jan Aushadhi Kendra: branded se 50%–90% sasti generic dawai kahan milegi", en: "Jan Aushadhi Kendra: Where to get generic medicines 50%–90% cheaper than branded" },
    excerpt: { hi: "Pradhan Mantri Bhartiya Jan Aushadhi Kendron par quality generic dawaiyan branded ke muqable aam taur par 50%–90% kam daam par milti hain. Nazdeeki kendra official site ya Janaushadhi Sugam app par khojein.", en: "Pradhan Mantri Bhartiya Jan Aushadhi Kendras sell quality generic medicines generally 50%–90% cheaper than branded ones. Find your nearest kendra on the official site or the Janaushadhi Sugam app." },
    tags: ["jan aushadhi", "generic dawai", "sasti dawai", "pmbjp", "dawai"],
    official: { name: "janaushadhi.gov.in", url: "https://janaushadhi.gov.in" },
    body: {
      hi: `<h3>Yojana kya hai?</h3><p>Pradhan Mantri Bhartiya Jan Aushadhi Pariyojana (PMBJP) ke tahat desh bhar me Jan Aushadhi Kendra khule hain, jahan <b>generic dawaiyan</b> milti hain. Sarkar ke anusar in dawaiyon ke daam branded dawaiyon ke muqable aam taur par <b>50% se 90% tak kam</b> hote hain. Dawaiyan WHO-GMP pramanit nirmataon se li jati hain.</p>
<h3>Labh kise hai?</h3><ul><li>Har nagrik kendra se dawai kharid sakta hai; koi card ya panjikaran zaroori nahi.</li><li>Lambi bimari (sugar, BP aadi) ki roz ki dawai par sabse zyada bachat hoti hai.</li></ul>
<h3>Kendra kaise khojein?</h3><ol><li>Official site <b>janaushadhi.gov.in</b> par apne jile/shahar ke kendra dekhein.</li><li><b>Janaushadhi Sugam</b> mobile app se nazdeeki kendra, dawai ki uplabdhata aur daam ki tulna bhi ho sakti hai.</li><li>Doctor ki parchi (prescription) saath le jayein, khaaskar schedule dawaiyon ke liye.</li></ol>
<h3>Dhyaan dein</h3><ul><li>Dawai wahi lein jo doctor ne likhi ho; salt (generic naam) aur taakat (mg) mila kar lein.</li><li>Kendra par har branded dawai ka vikalp mile, ye zaroori nahi — pehle app/site par check kar lein.</li><li>Daam aur uplabdhata badal sakte hain; bill zaroor lein.</li></ul>`,
      en: `<h3>What is the scheme?</h3><p>Under the Pradhan Mantri Bhartiya Jan Aushadhi Pariyojana (PMBJP), Jan Aushadhi Kendras across the country sell <b>generic medicines</b>. According to the government, their prices are generally <b>50% to 90% lower</b> than branded medicines. Medicines are procured only from WHO-GMP certified manufacturers.</p>
<h3>Who benefits?</h3><ul><li>Any citizen can buy from a kendra; no card or registration is needed.</li><li>Savings are biggest on daily medicines for long-term conditions such as diabetes and blood pressure.</li></ul>
<h3>How to find a kendra</h3><ol><li>See kendras in your district/city on the official site <b>janaushadhi.gov.in</b>.</li><li>The <b>Janaushadhi Sugam</b> mobile app shows the nearest kendra, medicine availability and price comparison.</li><li>Carry the doctor's prescription, especially for schedule medicines.</li></ol>
<h3>Keep in mind</h3><ul><li>Take only what the doctor prescribed; match the salt (generic name) and strength (mg).</li><li>An alternative for every branded medicine may not be available — check the app/site first.</li><li>Prices and availability can change; always take the bill.</li></ul>`
    }
  },
  {
    id: "jaati-praman-patra-up", category: "documents", column: "govt", state: "up", date: "2026-12-23",
    title: { hi: "Jaati Praman Patra UP: e-District se online aavedan, dastavej aur shulk", en: "Caste Certificate UP: Online application on e-District, documents and fee" },
    excerpt: { hi: "UP me SC/ST/OBC jaati praman patra e-District (e-Sathi) portal se banta hai. Khud online aavedan par user charge ₹15 hai aur nirdharit samay seema 20 din hai. Jaanch Lekhpal aur jaari Tehsildar karte hain.", en: "In UP, the SC/ST/OBC caste certificate is made through the e-District (e-Sathi) portal. Applying yourself online costs a ₹15 user charge and the prescribed time limit is 20 days. The Lekhpal verifies and the Tehsildar issues it." },
    tags: ["jaati praman patra", "caste certificate", "up", "edistrict", "esathi", "obc", "sc", "st"],
    official: { name: "edistrict.up.gov.in", url: "https://edistrict.up.gov.in" },
    body: {
      hi: `<h3>Kaam kya hai?</h3><p>Jaati praman patra (caste certificate) se ye pramanit hota hai ki aavedak UP ki suchi me shamil SC, ST ya OBC jaati se hai. Ye naukri, scholarship aur yojanaon me aarakshan/category labh ke liye maanga jata hai. Dhyaan dein: kendra sarkar ki naukri ke liye aksar <b>kendra format</b> ka praman patra alag se maanga jata hai, isliye vigyapan ki shart pehle padh lein.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Kahan aavedan karein</td><td>e-District UP portal, Citizen Login (e-Sathi)</td></tr>
<tr><td>Shulk (khud online)</td><td>₹15 user charge</td></tr>
<tr><td>Jan Seva Kendra (CSC) se</td><td>₹30 user charge</td></tr>
<tr><td>Nirdharit samay seema</td><td>20 din</td></tr>
<tr><td>Jaari karne wale adhikari</td><td>Tehsildar (Lekhpal ki jaanch ke baad)</td></tr>
</tbody></table>
<h3>Dastavej</h3><ul><li>Swa-ghoshna patra (self-declaration), bhara aur hastaksharit</li><li>Gram Pradhan / Ward Parshad ka praman patra</li><li>Niwas praman patra ya niwas ka saboot</li><li>Aadhaar aur photo (aavedan Aadhaar e-KYC se judta hai)</li><li>Pita ya pariwar ke sadasya ka purana jaati praman patra ho to jaanch aasan hoti hai</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li><b>edistrict.up.gov.in</b> kholkar Citizen Login (e-Sathi) chunein.</li><li>Rajaswa vibhag ki sevaon me <b>Caste Certificate</b> chunein.</li><li>Jaankari bharkar dastavej upload karein aur ₹15 online bhugtan karein.</li><li>Aavedan sankhya surakshit rakhein; usi se sthiti dekhi jati hai aur praman patra download hota hai.</li></ol>
<p><b>Dhyaan dein:</b> Naam, jaati ki vartani (spelling) aur pata sab dastavejon me ek jaisa rakhein, warna aavedan ruk sakta hai. Shulk se zyada paisa maangne wale ko paisa na dein; taaza shulk aur dastavej suchi portal par hi pakki karein.</p>`,
      en: `<h3>What is it?</h3><p>A caste certificate proves that the applicant belongs to an SC, ST or OBC caste listed in Uttar Pradesh. It is asked for reservation/category benefits in jobs, scholarships and schemes. Note that central government jobs often ask for the <b>central format</b> certificate separately, so read the notification condition first.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Where to apply</td><td>e-District UP portal, Citizen Login (e-Sathi)</td></tr>
<tr><td>Fee (applying yourself online)</td><td>₹15 user charge</td></tr>
<tr><td>Through Jan Seva Kendra (CSC)</td><td>₹30 user charge</td></tr>
<tr><td>Prescribed time limit</td><td>20 days</td></tr>
<tr><td>Issuing officer</td><td>Tehsildar (after Lekhpal verification)</td></tr>
</tbody></table>
<h3>Documents</h3><ul><li>Self-declaration form, filled and signed</li><li>Certificate from the Gram Pradhan / Ward Councillor</li><li>Domicile certificate or residence proof</li><li>Aadhaar and photograph (the application is linked to Aadhaar e-KYC)</li><li>An old caste certificate of your father or a family member, if available, makes verification easier</li></ul>
<h3>How to apply</h3><ol><li>Open <b>edistrict.up.gov.in</b> and choose Citizen Login (e-Sathi).</li><li>Select <b>Caste Certificate</b> under Revenue Department services.</li><li>Fill the details, upload documents and pay ₹15 online.</li><li>Keep the application number safe; it is used to track status and download the certificate.</li></ol>
<p><b>Note:</b> Keep the name, caste spelling and address identical across all documents, or the application can be held up. Do not pay anyone more than the official charge; confirm the latest fee and document list on the portal.</p>`
    }
  },
  {
    id: "ssc-stenographer", category: "naukri", column: "jobs", state: "all", date: "2026-12-23",
    title: { hi: "SSC Stenographer Bharti: 12th pass, shorthand 80–100 shabd prati minute", en: "SSC Stenographer Recruitment: 12th pass, shorthand 80–100 words per minute" },
    excerpt: { hi: "Kendra sarkar ke vibhagon me Stenographer Grade C aur D ke pad SSC bharta hai. Yogyata 12th pass hai, lekin asal chayan shorthand ki gati par tikta hai — Grade C ke liye 100 aur Grade D ke liye 80 shabd prati minute.", en: "SSC fills Stenographer Grade C and D posts in central government departments. Qualification is 12th pass, but selection really rests on shorthand speed — 100 words per minute for Grade C and 80 for Grade D." },
    tags: ["ssc stenographer", "steno", "shorthand", "12th pass", "grade c", "grade d", "upcoming"],
    official: { name: "ssc.gov.in", url: "https://ssc.gov.in" },
    jobInfo: { posts: "Vigyapan me dekhein (2026 me lagbhag 731 asthayi)", salary: "Pad ke Pay Level anusar, vigyapan me dekhein", qualification: "12th pass + shorthand gati", lastDate: "Agla vigyapan official site par dekhein",
      dates: ["Vigyapan aane par", "Vigyapan me di gayi tareekh", "Computer pariksha, phir skill test"],
      fees: ["₹100 (pichhle vigyapan anusar)", "Mahila / SC / ST / PwBD / poorv sainik: muft (pichhle vigyapan anusar)"],
      jobType: "Kendra sarkar (Stenographer Grade C/D)", place: "Poora Bharat" },
    body: {
      hi: `<h3>Pariksha kya hai?</h3><p>Staff Selection Commission (SSC) kendra sarkar ke mantralayon aur vibhagon ke liye <b>Stenographer Grade C</b> (Group B, araajpatrit) aur <b>Grade D</b> (Group C) ke pad bharta hai. Chayan do charanon me hota hai: pehle computer aadharit pariksha, phir shorthand skill test. Skill test sirf <b>qualifying</b> hota hai, lekin use paas kiye bina chayan nahi hota — isliye shorthand ka abhyaas form se pehle shuru karna chahiye.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari (2026 vigyapan ke anusar)</th></tr></thead><tbody>
<tr><td>Yogyata</td><td>12th pass (manyata prapt board se)</td></tr>
<tr><td>Aayu — Grade C</td><td>18 se 30 saal</td></tr>
<tr><td>Aayu — Grade D</td><td>18 se 27 saal</td></tr>
<tr><td>Computer pariksha</td><td>200 prashn, 200 ank, 2 ghante; galat jawab par 0.25 ank kat-te hain</td></tr>
<tr><td>Skill test — Grade C</td><td>10 minute dictation, 100 shabd prati minute (Hindi ya English)</td></tr>
<tr><td>Skill test — Grade D</td><td>10 minute dictation, 80 shabd prati minute (Hindi ya English)</td></tr>
<tr><td>Shulk</td><td>₹100; mahila, SC, ST, PwBD aur poorv sainikon ke liye muft</td></tr>
</tbody></table>
<h3>Form kaise bharein?</h3><ul><li>Vigyapan aane par form sirf <b>ssc.gov.in</b> se bharein; ek baar ka panjikaran (OTR) pehle karna padta hai.</li><li>Dictation ki bhasha (Hindi/English) form me soch-samajh kar chunein, baad me badalna mushkil hota hai.</li><li>Hindi shorthand wale computer par type karne ka abhyaas bhi saath-saath karein, kyunki dictation ko computer par hi likhna hota hai.</li></ul>
<p><b>Dhyaan dein:</b> 2026 ka form band ho chuka hai; agle vigyapan ki tareekh, pad aur niyam official site par hi pakke karein. Naukri ke naam par kisi ko paisa na dein.</p>`,
      en: `<h3>What is the exam?</h3><p>The Staff Selection Commission (SSC) fills <b>Stenographer Grade C</b> (Group B, non-gazetted) and <b>Grade D</b> (Group C) posts in central government ministries and departments. Selection has two stages: a computer-based test, then a shorthand skill test. The skill test is only <b>qualifying</b>, but there is no selection without passing it — so shorthand practice should start before the form.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details (as per the 2026 notification)</th></tr></thead><tbody>
<tr><td>Qualification</td><td>12th pass from a recognised board</td></tr>
<tr><td>Age — Grade C</td><td>18 to 30 years</td></tr>
<tr><td>Age — Grade D</td><td>18 to 27 years</td></tr>
<tr><td>Computer test</td><td>200 questions, 200 marks, 2 hours; 0.25 marks deducted per wrong answer</td></tr>
<tr><td>Skill test — Grade C</td><td>10-minute dictation at 100 words per minute (Hindi or English)</td></tr>
<tr><td>Skill test — Grade D</td><td>10-minute dictation at 80 words per minute (Hindi or English)</td></tr>
<tr><td>Fee</td><td>₹100; free for women, SC, ST, PwBD and ex-servicemen</td></tr>
</tbody></table>
<h3>How to apply</h3><ul><li>When the notification comes, apply only on <b>ssc.gov.in</b>; one-time registration (OTR) is needed first.</li><li>Choose the dictation language (Hindi/English) carefully in the form; changing it later is difficult.</li><li>Hindi shorthand candidates should also practise typing on a computer, because the dictation has to be transcribed on one.</li></ul>
<p><b>Note:</b> The 2026 form is closed; confirm the next notification's dates, vacancies and rules only on the official site. Never pay anyone for a job.</p>`
    }
  }
  ];
  NEW.forEach(function (p) {
    if (!byId[p.id]) window.SITE_POSTS.push(p);
  });
})();

/* Raat kaam run 3 — 23 Dec 2026, 04:07 IST */
(function () {
  var byId = {};
  (window.SITE_POSTS || []).forEach(function (p) { byId[p.id] = true; });
  var NEW = [
  {
    id: "pm-shram-yogi-maandhan", category: "yojana", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "PM Shram Yogi Maandhan: mazdooron ko 60 saal ke baad ₹3,000 mahina pension", en: "PM Shram Yogi Maandhan: ₹3,000 monthly pension after 60 for workers" },
    excerpt: { hi: "Asangathit kshetra ke mazdoor 18–40 saal ki umar me jud sakte hain. Mahina yogdan ₹55 se ₹200 tak hai, utna hi kendra sarkar deti hai, aur 60 saal ke baad ₹3,000 mahina pension milti hai.", en: "Unorganised-sector workers aged 18–40 can join. Monthly contribution is ₹55 to ₹200, matched equally by the central government, for a pension of ₹3,000 a month after age 60." },
    tags: ["pm sym", "shram yogi", "maandhan", "pension", "mazdoor", "worker", "3000 pension"],
    official: { name: "maandhan.in", url: "https://maandhan.in" },
    body: {
      hi: `<h3>Yojana kya hai?</h3><p>Pradhan Mantri Shram Yogi Maan-dhan (PM-SYM) asangathit kshetra ke mazdooron ke liye budhape ki pension yojana hai. Ye <b>swechha se judne wali aur yogdan wali</b> yojana hai — har mahine chhota yogdan dena hota hai, kendra sarkar utna hi yogdan apni taraf se jodti hai, aur <b>60 saal ki umar ke baad ₹3,000 mahina</b> ki nishchit pension milti hai.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Pension</td><td>60 saal ke baad ₹3,000 prati mahina</td></tr>
<tr><td>Judne ki umar</td><td>18 se 40 saal</td></tr>
<tr><td>Mahina aay seema</td><td>₹15,000 ya usse kam</td></tr>
<tr><td>Mahina yogdan</td><td>₹55 (18 saal par) se ₹200 (40 saal par) tak; umar jitni kam, yogdan utna kam</td></tr>
<tr><td>Sarkar ka yogdan</td><td>Utna hi, jitna mazdoor deta hai (1:1)</td></tr>
<tr><td>Kahan judein</td><td>Nazdeeki CSC (Jan Seva Kendra) ya maandhan.in par khud</td></tr>
</tbody></table>
<h3>Kaun jud sakta hai?</h3><ul><li>Asangathit kshetra ka mazdoor ho — jaise khet mazdoor, nirman mazdoor, ghar kaamgar, rehdi-patri wala, chhota dukaan sahayak aadi.</li><li>Mahina aay ₹15,000 ya kam ho.</li><li>EPFO, ESIC ya sarkari NPS ka sadasya na ho aur aaykar (income tax) dene wala na ho.</li></ul>
<h3>Dastavej aur tarika</h3><ol><li>Aadhaar card aur bank khata (IFSC ke saath) lekar CSC jayein, ya <b>maandhan.in</b> par khud panjikaran karein.</li><li>Pehla yogdan wahi se kata jata hai; aage ke yogdan bank khate se auto-debit hote hain, isliye khate me paisa rakhein.</li><li>Panjikaran ke baad pension khata number milta hai, use surakshit rakhein.</li></ol>
<p><b>Dhyaan dein:</b> Pension 60 saal ke baad hi shuru hoti hai, beech me yogdan band karne par niyam ke hisaab se paisa wapas milne ki shartein lagti hain — judne se pehle portal par shartein padh lein. Kisi ko nakad paisa na dein; yogdan sirf bank khate se katna chahiye.</p>`,
      en: `<h3>What is the scheme?</h3><p>Pradhan Mantri Shram Yogi Maan-dhan (PM-SYM) is an old-age pension scheme for unorganised-sector workers. It is <b>voluntary and contributory</b>: you pay a small monthly contribution, the central government adds an equal amount, and after age 60 you receive an assured pension of <b>₹3,000 per month</b>.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Pension</td><td>₹3,000 per month after age 60</td></tr>
<tr><td>Entry age</td><td>18 to 40 years</td></tr>
<tr><td>Monthly income limit</td><td>₹15,000 or less</td></tr>
<tr><td>Monthly contribution</td><td>₹55 (at age 18) to ₹200 (at age 40); younger entry means a lower contribution</td></tr>
<tr><td>Government contribution</td><td>Equal to the worker's contribution (1:1)</td></tr>
<tr><td>Where to join</td><td>Nearest CSC, or self-enrol on maandhan.in</td></tr>
</tbody></table>
<h3>Who can join?</h3><ul><li>An unorganised-sector worker — farm labourer, construction worker, domestic worker, street vendor, small shop helper and similar.</li><li>Monthly income of ₹15,000 or less.</li><li>Not a member of EPFO, ESIC or government-funded NPS, and not an income-tax payer.</li></ul>
<h3>Documents and process</h3><ol><li>Visit a CSC with your Aadhaar and bank account details (with IFSC), or register yourself on <b>maandhan.in</b>.</li><li>The first contribution is taken at enrolment; later contributions are auto-debited from the bank account, so keep balance in it.</li><li>You receive a pension account number after enrolment; keep it safe.</li></ol>
<p><b>Note:</b> The pension starts only after age 60, and stopping contributions midway has refund conditions — read them on the portal before joining. Never pay cash to anyone; contributions should only be debited from your bank account.</p>`
    }
  },
  {
    id: "stand-up-india-loan", category: "finance", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "Stand-Up India Loan: mahila aur SC/ST ke pehle karobar ke liye ₹10 lakh–₹1 crore", en: "Stand-Up India Loan: ₹10 lakh–₹1 crore for a first business by women and SC/ST entrepreneurs" },
    excerpt: { hi: "Mahila ya SC/ST udyami apna pehla (greenfield) karobar shuru karne ke liye bank se ₹10 lakh se ₹1 crore tak ka loan le sakte hain. Ye loan hai, subsidy nahi — byaj ke saath wapas karna hota hai.", en: "Women and SC/ST entrepreneurs can get a bank loan of ₹10 lakh to ₹1 crore to start their first (greenfield) enterprise. It is a loan, not a subsidy, and must be repaid with interest." },
    tags: ["stand up india", "standupmitra", "mahila loan", "sc st loan", "business loan", "women entrepreneur"],
    official: { name: "standupmitra.in", url: "https://www.standupmitra.in" },
    body: {
      hi: `<h3>Yojana kya hai?</h3><p>Stand-Up India ka maksad hai ki har bank shakha kam se kam ek <b>SC ya ST</b> udyami aur ek <b>mahila</b> udyami ko naya karobar shuru karne ke liye loan de. Loan <b>₹10 lakh se ₹1 crore</b> tak ka hota hai aur naya (greenfield) udyam — yani pehla karobar — manufacturing, service, trading ya kheti se judi gatividhi me ho sakta hai.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Loan rashi</td><td>₹10 lakh se ₹1 crore tak (project cost ke 85% tak)</td></tr>
<tr><td>Kaun le sakta hai</td><td>Mahila udyami, ya SC/ST udyami; umar 18 saal se upar</td></tr>
<tr><td>Karobar</td><td>Pehla naya (greenfield) udyam</td></tr>
<tr><td>Wapsi ka samay</td><td>7 saal tak, shuruaat me 18 mahine tak ki moratorium suvidha (bank niyam anusar)</td></tr>
<tr><td>Aavedan kahan</td><td>standupmitra.in portal, bank shakha, ya jansamarth.in</td></tr>
</tbody></table>
<h3>Kaise aavedan karein?</h3><ol><li>Pehle project report banayein — karobar kya hoga, kul kharch kitna, apna paisa kitna lagega.</li><li><b>standupmitra.in</b> par panjikaran karke aavedan bharein, ya seedha nazdeeki bank shakha jayein.</li><li>Bank jaanch ke baad loan manzoor karta hai; byaj dar bank ke niyam anusar lagti hai.</li></ol>
<h3>Dastavej</h3><ul><li>Aadhaar, PAN aur photo</li><li>Jaati praman patra (SC/ST ke liye)</li><li>Project report aur karobar ki jagah ka saboot</li><li>Bank khata aur pata saboot</li></ul>
<p><b>Dhyaan dein:</b> Ye <b>loan hai, muft paisa ya subsidy nahi</b>. Kisht samay par na dene se credit score kharab hota hai. Loan dilane ke naam par kisi dalal ko paisa na dein; aavedan seedha portal ya bank se karein aur taaza niyam bank se pakke karein.</p>`,
      en: `<h3>What is the scheme?</h3><p>Stand-Up India aims for every bank branch to lend to at least one <b>SC or ST</b> entrepreneur and one <b>woman</b> entrepreneur to set up a new enterprise. The loan ranges from <b>₹10 lakh to ₹1 crore</b> for a greenfield (first) venture in manufacturing, services, trading or agriculture-allied activities.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Loan amount</td><td>₹10 lakh to ₹1 crore (up to 85% of project cost)</td></tr>
<tr><td>Who can apply</td><td>Women entrepreneurs, or SC/ST entrepreneurs, aged 18 or above</td></tr>
<tr><td>Enterprise</td><td>First, new (greenfield) venture</td></tr>
<tr><td>Repayment</td><td>Up to 7 years, with a moratorium of up to 18 months (as per bank rules)</td></tr>
<tr><td>Where to apply</td><td>standupmitra.in, a bank branch, or jansamarth.in</td></tr>
</tbody></table>
<h3>How to apply</h3><ol><li>First prepare a project report — what the business is, total cost, and your own contribution.</li><li>Register and apply on <b>standupmitra.in</b>, or go directly to a nearby bank branch.</li><li>The bank sanctions after appraisal; interest is charged as per bank rules.</li></ol>
<h3>Documents</h3><ul><li>Aadhaar, PAN and photograph</li><li>Caste certificate (for SC/ST applicants)</li><li>Project report and proof of business premises</li><li>Bank account and address proof</li></ul>
<p><b>Note:</b> This is a <b>loan, not free money or a subsidy</b>. Missing instalments damages your credit score. Never pay a middleman to get the loan; apply directly through the portal or bank and confirm the latest terms with the bank.</p>`
    }
  },
  {
    id: "niwas-praman-patra-up", category: "documents", column: "govt", state: "up", date: "2026-12-23",
    title: { hi: "Niwas Praman Patra UP (Domicile): e-District se online aavedan, shulk ₹15", en: "Domicile Certificate UP: Online application on e-District, fee ₹15" },
    excerpt: { hi: "UP ka niwas (adhivas) praman patra e-District ke e-Sathi portal se banta hai. Khud online aavedan par ₹15 aur Jan Seva Kendra se ₹30 user charge hai, nirdharit samay seema 20 din hai.", en: "The UP domicile (residence) certificate is made through the e-Sathi portal of e-District. Applying yourself online costs ₹15 and through a Jan Seva Kendra ₹30, with a prescribed time limit of 20 days." },
    tags: ["niwas praman patra", "domicile certificate", "adhivas", "up", "edistrict", "esathi", "residence certificate"],
    official: { name: "edistrict.up.gov.in", url: "https://edistrict.up.gov.in" },
    body: {
      hi: `<h3>Kaam kya hai?</h3><p>Niwas praman patra (domicile / adhivas praman patra) se ye sabit hota hai ki aap Uttar Pradesh ke niwasi hain. Ye UP ki naukri, scholarship, pravesh aur yojanaon me maanga jata hai. Aavedan Aadhaar e-KYC se judta hai.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Kahan aavedan karein</td><td>e-District UP portal, Citizen Login (e-Sathi)</td></tr>
<tr><td>Shulk (khud online)</td><td>₹15 user charge</td></tr>
<tr><td>Jan Seva Kendra (CSC) se</td><td>₹30 user charge</td></tr>
<tr><td>Nirdharit samay seema</td><td>20 din</td></tr>
<tr><td>Jaari karne wale</td><td>Tehsil star ke adhikari, Lekhpal ki jaanch ke baad</td></tr>
</tbody></table>
<h3>Dastavej</h3><ul><li>Swa-ghoshna patra (self-declaration), bhara aur hastaksharit</li><li>Ration card ya bijli bill ki copy (niwas ka saboot)</li><li>Voter ID card ki copy</li><li>Aadhaar (e-KYC ke liye) aur photo</li><li>Padhai kar rahe hain to shaikshanik praman patra bhi lag sakta hai</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li><b>edistrict.up.gov.in</b> kholkar Citizen Login (e-Sathi) chunein.</li><li>Rajaswa vibhag ki sevaon me <b>Niwas / Adhivas Praman Patra</b> chunein.</li><li>Jaankari bharkar dastavej upload karein aur ₹15 online bhugtan karein.</li><li>Aavedan sankhya surakshit rakhein; usi se sthiti dekhi jati hai aur praman patra download hota hai.</li></ol>
<p><b>Dhyaan dein:</b> Kuchh bharti aur scholarship me haal me bana praman patra maanga jata hai, isliye vigyapan ki shart padh lein. Naam aur pata sab dastavejon me ek jaisa rakhein. Shulk se zyada paisa maangne wale ko paisa na dein; taaza shulk aur dastavej suchi portal par hi pakki karein.</p>`,
      en: `<h3>What is it?</h3><p>The domicile (niwas / adhivas) certificate proves that you are a resident of Uttar Pradesh. It is asked for in UP jobs, scholarships, admissions and schemes. The application is linked to Aadhaar e-KYC.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Where to apply</td><td>e-District UP portal, Citizen Login (e-Sathi)</td></tr>
<tr><td>Fee (applying yourself online)</td><td>₹15 user charge</td></tr>
<tr><td>Through Jan Seva Kendra (CSC)</td><td>₹30 user charge</td></tr>
<tr><td>Prescribed time limit</td><td>20 days</td></tr>
<tr><td>Issued by</td><td>Tehsil-level officer, after Lekhpal verification</td></tr>
</tbody></table>
<h3>Documents</h3><ul><li>Self-declaration form, filled and signed</li><li>Copy of ration card or electricity bill (residence proof)</li><li>Copy of Voter ID card</li><li>Aadhaar (for e-KYC) and photograph</li><li>Educational certificate may also be needed if you are studying</li></ul>
<h3>How to apply</h3><ol><li>Open <b>edistrict.up.gov.in</b> and choose Citizen Login (e-Sathi).</li><li>Select <b>Domicile / Residence Certificate</b> under Revenue Department services.</li><li>Fill the details, upload documents and pay ₹15 online.</li><li>Keep the application number safe; it is used to track status and download the certificate.</li></ol>
<p><b>Note:</b> Some recruitments and scholarships ask for a recently issued certificate, so read the notification condition. Keep the name and address identical across documents. Do not pay anyone more than the official charge; confirm the latest fee and document list on the portal.</p>`
    }
  },
  {
    id: "pmkvy-kaushal-vikas", category: "shiksha", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "PMKVY: muft skill training aur sarkari certificate, 15–45 saal ke liye", en: "PMKVY: Free skill training and government certificate for ages 15–45" },
    excerpt: { hi: "Pradhan Mantri Kaushal Vikas Yojana me chhoti avadhi ka muft prashikshan milta hai — electrician, data entry, beautician jaise kaam. Panjikaran Skill India Digital Hub (skillindiadigital.gov.in) se hota hai.", en: "Under PMKVY you get free short-term training in trades like electrician, data entry and beautician. Registration is through the Skill India Digital Hub (skillindiadigital.gov.in)." },
    tags: ["pmkvy", "kaushal vikas", "skill training", "muft course", "skill india", "certificate", "rozgar"],
    official: { name: "skillindiadigital.gov.in", url: "https://www.skillindiadigital.gov.in" },
    body: {
      hi: `<h3>Yojana kya hai?</h3><p>Pradhan Mantri Kaushal Vikas Yojana (PMKVY) Skill India ki mukhya yojana hai. Isme <b>muft chhoti avadhi ka prashikshan</b> milta hai aur paas hone par sarkar dwara manyata prapt <b>certificate</b> milta hai, jo naukri me kaam aata hai. Prashikshan ka kharch sarkar uthati hai, chhatra se fees nahi li jati.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Fees</td><td>Muft (prashikshan, pariksha aur certificate)</td></tr>
<tr><td>Naya prashikshan (Short-Term)</td><td>Umar 15–45 saal; aam taur par 300–600 ghante ka course</td></tr>
<tr><td>Pehle se seekha kaam (RPL)</td><td>Umar 18–59 saal; tajurbe ke aadhar par certificate</td></tr>
<tr><td>Yogyata</td><td>Bharatiya nagrik, Aadhaar; course ke hisaab se padhai ki shart</td></tr>
<tr><td>Panjikaran</td><td>skillindiadigital.gov.in (Skill India Digital Hub)</td></tr>
</tbody></table>
<h3>Kaise judein?</h3><ol><li><b>skillindiadigital.gov.in</b> par apna panjikaran karein.</li><li>Apne jile me chal rahe course aur prashikshan kendra khojein.</li><li>Course ki umar/padhai shart dekhkar kendra par Aadhaar aur dastavej ke saath dakhila lein.</li><li>Prashikshan ke baad mulyankan (assessment) hota hai; paas hone par certificate milta hai.</li></ol>
<p><b>Dhyaan dein:</b> Batch seemit hote hain, isliye pehle portal par dekhein ki aapke paas kaun sa course chal raha hai. Koi kendra ya agent dakhile ke naam par paisa maange to savdhaan rahein — PMKVY prashikshan muft hai. Naukri ki guarantee koi nahi de sakta, certificate aur kaam seekhna hi asal labh hai.</p>`,
      en: `<h3>What is the scheme?</h3><p>Pradhan Mantri Kaushal Vikas Yojana (PMKVY) is the flagship Skill India scheme. It provides <b>free short-term training</b> and, on passing, a government-recognised <b>certificate</b> that helps in getting work. The government bears the training cost; no fee is charged to the candidate.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Fee</td><td>Free (training, assessment and certificate)</td></tr>
<tr><td>Fresh training (Short-Term)</td><td>Age 15–45; typically a 300–600 hour course</td></tr>
<tr><td>Existing skills (RPL)</td><td>Age 18–59; certification based on experience</td></tr>
<tr><td>Eligibility</td><td>Indian citizen with Aadhaar; education condition depends on the course</td></tr>
<tr><td>Registration</td><td>skillindiadigital.gov.in (Skill India Digital Hub)</td></tr>
</tbody></table>
<h3>How to join</h3><ol><li>Register on <b>skillindiadigital.gov.in</b>.</li><li>Search for courses and training centres running in your district.</li><li>Check the course's age/education condition and enrol at the centre with Aadhaar and documents.</li><li>After training there is an assessment; on passing you receive the certificate.</li></ol>
<p><b>Note:</b> Batches are limited, so first check on the portal which course is running near you. If any centre or agent asks for money for admission, be careful — PMKVY training is free. Nobody can guarantee a job; the certificate and the skill itself are the real benefit.</p>`
    }
  },
  {
    id: "rrb-group-d", category: "naukri", column: "jobs", state: "all", date: "2026-12-23",
    title: { hi: "RRB Group D (Level 1) Bharti: 10th pass ke liye railway ki naukri", en: "RRB Group D (Level 1) Recruitment: Railway jobs for 10th pass" },
    excerpt: { hi: "Railway me Track Maintainer, Pointsman aur Assistant jaise Level 1 pad RRB bharta hai. Yogyata 10th pass ya ITI hai aur shuruaati basic vetan ₹18,000 hai. Chayan computer pariksha aur sharirik pariksha se hota hai.", en: "RRB fills Level 1 railway posts such as Track Maintainer, Pointsman and Assistant. Qualification is 10th pass or ITI and starting basic pay is ₹18,000. Selection is through a computer test and physical test." },
    tags: ["rrb group d", "railway group d", "level 1", "10th pass", "track maintainer", "pointsman", "upcoming"],
    official: { name: "indianrailways.gov.in", url: "https://indianrailways.gov.in" },
    jobInfo: { posts: "Vigyapan me dekhein (pichhle CEN 09/2025 me lagbhag 22,195)", salary: "Level 1, shuruaati basic ₹18,000", qualification: "10th pass ya ITI / NAC", lastDate: "Agla vigyapan official site par dekhein",
      dates: ["Vigyapan aane par", "Vigyapan me di gayi tareekh", "Computer pariksha, phir sharirik pariksha (PET)"],
      fees: ["₹500 (CBT me baithne par ₹400 wapas, pichhle vigyapan anusar)", "SC / ST / mahila / PwBD / poorv sainik / EBC: ₹250 (CBT me baithne par wapas)"],
      jobType: "Railway (Level 1 / Group D)", place: "Poora Bharat" },
    body: {
      hi: `<h3>Bharti kya hai?</h3><p>Railway Recruitment Board (RRB) <b>Level 1 (Group D)</b> ke pad bharta hai — Track Maintainer, Pointsman, Assistant (Electrical, Mechanical, Signal aadi) jaise pad. Ye railway ki sabse badi bhartiyon me se ek hoti hai aur 10th pass ummeedwar iske liye aavedan kar sakte hain.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari (pichhle vigyapan ke anusar)</th></tr></thead><tbody>
<tr><td>Yogyata</td><td>10th pass, ya ITI, ya NCVT ka National Apprenticeship Certificate (NAC)</td></tr>
<tr><td>Aayu</td><td>18 se 33 saal (aarakshit varg ko niyam anusar chhoot)</td></tr>
<tr><td>Vetan</td><td>Level 1, shuruaati basic ₹18,000; bhatte alag se</td></tr>
<tr><td>Chayan</td><td>Computer pariksha (CBT), phir sharirik pariksha (PET), dastavej jaanch aur medical</td></tr>
<tr><td>Shulk</td><td>₹500 (CBT me baithne par ₹400 wapas); SC/ST/mahila/PwBD/poorv sainik/EBC ke liye ₹250 (wapas)</td></tr>
</tbody></table>
<h3>Form kaise bharein?</h3><ul><li>Vigyapan aane par form sirf RRB ki official website se bharein; apne kshetra ka RRB soch-samajh kar chunein.</li><li>Photo, hastakshar aur dastavej pehle se taiyar rakhein.</li><li>Sharirik pariksha ke liye daud aur wazan uthane ka abhyaas pehle se shuru karein.</li></ul>
<p><b>Dhyaan dein:</b> Pad, aayu aur tareekh har vigyapan me badal sakte hain — form bharne se pehle official vigyapan zaroor padhein. Naukri ke naam par kisi ko paisa na dein.</p>`,
      en: `<h3>What is the recruitment?</h3><p>Railway Recruitment Boards (RRB) fill <b>Level 1 (Group D)</b> posts — Track Maintainer, Pointsman, Assistant (Electrical, Mechanical, Signal and others). It is one of the largest railway recruitments and 10th-pass candidates can apply.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details (as per the previous notification)</th></tr></thead><tbody>
<tr><td>Qualification</td><td>10th pass, or ITI, or National Apprenticeship Certificate (NAC) from NCVT</td></tr>
<tr><td>Age</td><td>18 to 33 years (relaxation for reserved categories as per rules)</td></tr>
<tr><td>Pay</td><td>Level 1, starting basic ₹18,000; allowances extra</td></tr>
<tr><td>Selection</td><td>Computer test (CBT), then physical test (PET), document verification and medical</td></tr>
<tr><td>Fee</td><td>₹500 (₹400 refunded on appearing in CBT); ₹250 for SC/ST/women/PwBD/ex-servicemen/EBC (refunded)</td></tr>
</tbody></table>
<h3>How to apply</h3><ul><li>When the notification comes, apply only on the official RRB website; choose your RRB zone carefully.</li><li>Keep photograph, signature and documents ready in advance.</li><li>Start practising running and weight lifting early for the physical test.</li></ul>
<p><b>Note:</b> Vacancies, age and dates can change in every notification — read the official notification before applying. Never pay anyone for a job.</p>`
    }
  }
  ];
  NEW.forEach(function (p) {
    if (!byId[p.id]) window.SITE_POSTS.push(p);
  });
})();

/* Run 4 (23 Dec 2026, 06:07 IST) me jodi gayi post */
(function () {
  var byId = {};
  (window.SITE_POSTS || []).forEach(function (p) { byId[p.id] = p; });
  var NEW = [
  {
    id: "vb-gram-g-rozgar", category: "yojana", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "NREGA ab VB-G RAM G: gaon me 125 din kaam ki guarantee, UP me ₹300 roz", en: "NREGA is now VB-G RAM G: 125 days of guaranteed village work, ₹300 a day in UP" },
    excerpt: { hi: "1 July 2026 se MGNREGA ki jagah VB-G RAM G kanoon lagu hai. Gramin parivar ko saal me 125 din kaam ki guarantee hai aur UP me majdoori ₹300 roz hai. Purana eKYC wala job card abhi chalega.", en: "From 1 July 2026 the VB-G RAM G Act has replaced MGNREGA. A rural household is guaranteed 125 days of work a year and the wage in UP is ₹300 a day. The old eKYC job card still works for now." },
    tags: ["nrega", "mgnrega", "vb-g ram g", "job card", "rozgar guarantee", "125 din", "majdoori", "gram panchayat"],
    official: { name: "rural.gov.in", url: "https://rural.gov.in" },
    body: {
      hi: `<h3>Kya badla hai?</h3><p>1 July 2026 se purana <b>MGNREGA (NREGA)</b> kanoon khatm ho gaya hai aur uski jagah <b>Viksit Bharat – Guarantee for Rozgar and Ajeevika Mission (Gramin)</b>, yani <b>VB-G RAM G</b> kanoon lagu hai. Kaam ka tarika lagbhag wahi hai, lekin guarantee badh gayi hai.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Kaam ki guarantee</td><td>Saal me <b>125 din</b> prati gramin parivar (pehle 100 din thi)</td></tr>
<tr><td>Majdoori (UP)</td><td>₹300 roz (1 July 2026 se lagu dar; har rajya ki dar alag hai)</td></tr>
<tr><td>Card</td><td>Naya Gramin Rozgar Guarantee Card banega; tab tak eKYC poora wala purana job card chalega</td></tr>
<tr><td>Kaam kab milega</td><td>Aavedan ke 15 din ke andar kaam dena hai</td></tr>
<tr><td>Kaam na mile to</td><td>Berojgari bhatta — pehle 30 din majdoori ka chautha hissa, uske baad aadha</td></tr>
</tbody></table>
<h3>Yogyata</h3><ul><li>Gaon me rehne wala parivar, jiske vayask sadasya bina hunar wala sharirik kaam karne ko taiyar hon.</li><li>125 din ki guarantee poore parivar ke liye hai, har vyakti ke liye alag nahi.</li></ul>
<h3>Kaam kaise maangein?</h3><ol><li>Apni <b>Gram Panchayat</b> me job card / naya card pakka karein aur eKYC poora rakhein.</li><li>Kaam ke liye Panchayat me likhit aavedan dein aur uski raseed lein — 15 din ki ginati isi se hoti hai.</li><li>Majdoori seedha bank khate me aati hai; muster roll aur bhugtan ki jaankari Panchayat aur official portal par dekhi ja sakti hai.</li></ol>
<p><b>Dhyaan dein:</b> Majdoori ki dar rajya ke hisaab se alag hai, apne rajya ki taaza dar Panchayat se pakki karein. Card banwane ya kaam dilane ke naam par kisi ko paisa na dein — panjikaran muft hai.</p>`,
      en: `<h3>What has changed?</h3><p>From 1 July 2026 the old <b>MGNREGA (NREGA)</b> law has ended and the <b>Viksit Bharat – Guarantee for Rozgar and Ajeevika Mission (Gramin)</b>, or <b>VB-G RAM G</b>, Act is in force instead. The way work is given is much the same, but the guarantee is bigger.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Work guarantee</td><td><b>125 days</b> a year per rural household (earlier it was 100 days)</td></tr>
<tr><td>Wage (UP)</td><td>₹300 a day (rate from 1 July 2026; each state has its own rate)</td></tr>
<tr><td>Card</td><td>A new Gramin Rozgar Guarantee Card will be issued; till then the old job card with completed eKYC remains valid</td></tr>
<tr><td>When work is given</td><td>Within 15 days of applying</td></tr>
<tr><td>If work is not given</td><td>Unemployment allowance — one-fourth of the wage for the first 30 days, half after that</td></tr>
</tbody></table>
<h3>Eligibility</h3><ul><li>A household living in a village whose adult members are willing to do unskilled manual work.</li><li>The 125-day guarantee is for the whole household, not separately for each person.</li></ul>
<h3>How to ask for work</h3><ol><li>Confirm your job card / new card at your <b>Gram Panchayat</b> and keep eKYC complete.</li><li>Give a written application for work at the Panchayat and take its receipt — the 15 days are counted from that date.</li><li>Wages come directly into the bank account; muster rolls and payment details can be seen at the Panchayat and on the official portal.</li></ol>
<p><b>Note:</b> Wage rates differ by state, so confirm your state's latest rate at the Panchayat. Do not pay anyone for a card or for getting work — registration is free.</p>`
    }
  },
  {
    id: "up-police-constable-2026", category: "naukri", column: "jobs", state: "up", date: "2026-12-23",
    title: { hi: "UP Police Constable Bharti 2026: 2,954 pad, 12th pass, antim tareekh 10 January 2027", en: "UP Police Constable Recruitment 2026: 2,954 posts, 12th pass, last date 10 January 2027" },
    excerpt: { hi: "UPPRPB ne Constable Civil Police ke 2,060 aur Special Security Force ke 894 pad nikale hain. Form 11 December 2026 se 10 January 2027 tak uppbpb.gov.in par bharega. Vetan Level 3, ₹21,700–₹69,100 hai.", en: "UPPRPB has announced 2,060 Constable Civil Police and 894 Special Security Force posts. Apply online at uppbpb.gov.in from 11 December 2026 to 10 January 2027. Pay is Level 3, ₹21,700–₹69,100." },
    tags: ["up police constable", "constable bharti", "upprpb", "12th pass naukri", "police bharti", "form-open", "last-date"],
    official: { name: "uppbpb.gov.in", url: "https://uppbpb.gov.in" },
    jobInfo: { posts: "2,954 (Civil Police 2,060 + Special Security Force 894)", salary: "Level 3, ₹21,700–₹69,100", qualification: "12th (Intermediate) pass", lastDate: "10 January 2027",
      dates: ["11 December 2026", "10 January 2027", "Pariksha ki tareekh board baad me batayega"],
      fees: ["General / EWS / OBC: ₹500", "SC / ST: ₹400"],
      jobType: "UP Police (Constable)", place: "Uttar Pradesh" },
    body: {
      hi: `<h3>Bharti kya hai?</h3><p>Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB) ne vigyapan sankhya <b>PRPB-B (Constable Cadre)-18/2026</b> (10 December 2026) se kul <b>2,954 pad</b> nikale hain — Constable Civil Police ke 2,060 pad (mahila aur purush dono) aur Constable Special Security Force ke 894 pad (sirf purush).</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Pad</td><td>2,954 (Civil Police 2,060 + SSF 894)</td></tr>
<tr><td>Yogyata</td><td>12th (Intermediate) pass, manyata prapt board se</td></tr>
<tr><td>Aayu (1 July 2026 ko)</td><td>Purush 18–22 saal, mahila 18–25 saal (UP ke SC/ST/OBC ko niyam anusar chhoot)</td></tr>
<tr><td>Lambai</td><td>Purush 168 cm, mahila 152 cm (ST ke liye 160 / 147 cm)</td></tr>
<tr><td>Vetan</td><td>Pay Level 3, ₹21,700–₹69,100, bhatte alag se</td></tr>
<tr><td>Shulk</td><td>General/EWS/OBC ₹500, SC/ST ₹400 (online)</td></tr>
<tr><td>Form ki tareekh</td><td>11 December 2026 se <b>10 January 2027</b> tak</td></tr>
</tbody></table>
<h3>Form kaise bharein?</h3><ol><li>Official website <b>uppbpb.gov.in</b> par pehle One Time Registration (OTR) karein.</li><li>Constable 2026 ke aavedan link se form bharein, photo aur hastakshar sahi aakar me lagayein.</li><li>Shulk online jama karke form aur raseed ka print nikaal kar rakhein.</li></ol>
<p><b>Dhyaan dein:</b> Aayu aur aarakshan ke niyam vigyapan me dhyaan se padhein, galat jaankari par form radd ho sakta hai. Naukri ke naam par kisi ko paisa na dein — chayan sirf pariksha se hota hai.</p>`,
      en: `<h3>What is the recruitment?</h3><p>The Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB), through notice <b>PRPB-B (Constable Cadre)-18/2026</b> dated 10 December 2026, has announced <b>2,954 posts</b> — 2,060 Constable Civil Police posts (men and women) and 894 Constable Special Security Force posts (men only).</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Posts</td><td>2,954 (Civil Police 2,060 + SSF 894)</td></tr>
<tr><td>Qualification</td><td>12th (Intermediate) pass from a recognised board</td></tr>
<tr><td>Age (on 1 July 2026)</td><td>Men 18–22 years, women 18–25 years (relaxation for UP SC/ST/OBC as per rules)</td></tr>
<tr><td>Height</td><td>Men 168 cm, women 152 cm (160 / 147 cm for ST)</td></tr>
<tr><td>Pay</td><td>Pay Level 3, ₹21,700–₹69,100, allowances extra</td></tr>
<tr><td>Fee</td><td>General/EWS/OBC ₹500, SC/ST ₹400 (online)</td></tr>
<tr><td>Application dates</td><td>11 December 2026 to <b>10 January 2027</b></td></tr>
</tbody></table>
<h3>How to apply</h3><ol><li>First complete One Time Registration (OTR) on the official website <b>uppbpb.gov.in</b>.</li><li>Fill the form from the Constable 2026 application link and upload photograph and signature in the correct size.</li><li>Pay the fee online and keep a print of the form and receipt.</li></ol>
<p><b>Note:</b> Read the age and reservation rules in the notice carefully; wrong information can get the form rejected. Never pay anyone for the job — selection is only through the examination.</p>`
    }
  },
  {
    id: "ppf-khata", category: "finance", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "PPF Khata: ₹500 saal se shuru, 7.1% byaaj aur 15 saal ki sarkari bachat", en: "PPF Account: Start with ₹500 a year, 7.1% interest, 15-year government saving" },
    excerpt: { hi: "Public Provident Fund me saal me ₹500 se ₹1,50,000 tak jama hota hai. October–December 2026 me byaaj dar 7.1% hai aur khata 15 saal me pakta hai, fir 5-5 saal badhaya ja sakta hai.", en: "In the Public Provident Fund you deposit ₹500 to ₹1,50,000 a year. The interest rate for October–December 2026 is 7.1% and the account matures in 15 years, extendable in 5-year blocks." },
    tags: ["ppf", "public provident fund", "bachat", "post office", "7.1 percent", "tax bachat"],
    official: { name: "indiapost.gov.in", url: "https://www.indiapost.gov.in" },
    body: {
      hi: `<h3>PPF kya hai?</h3><p>Public Provident Fund (PPF) Bharat sarkar ki lambi avadhi ki bachat yojana hai. Khata dakghar (post office) ya adhikrit bank shakha me khulta hai aur paisa sarkar ke paas surakshit rehta hai.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Byaaj dar</td><td>7.1% saalana (October–December 2026); sarkar har teen mahine me dar tay karti hai</td></tr>
<tr><td>Jama rakam</td><td>Saal me kam se kam ₹500, zyada se zyada ₹1,50,000</td></tr>
<tr><td>Avadhi</td><td>15 saal (khata khulne wale vitt varsh ke ant se); fir 5-5 saal badhaya ja sakta hai</td></tr>
<tr><td>Khata</td><td>Ek vyakti ka poore desh me ek hi PPF khata</td></tr>
<tr><td>Kar labh</td><td>Jama rakam par dhara 80C ke tahat chhoot ka pravdhan hai; byaaj par kar nahi lagta</td></tr>
</tbody></table>
<h3>Khata kaise kholein?</h3><ol><li>Najdeeki dakghar ya bank shakha me PPF khata kholne ka form bharein.</li><li>Aadhaar, PAN aur photo ke saath kam se kam ₹500 jama karein.</li><li>Har vitt varsh me kam se kam ₹500 jama karte rahein, varna khata band (inactive) ho jata hai.</li></ol>
<p><b>Dhyaan dein:</b> Byaaj dar badal sakti hai, isliye koi pakki rakam ka vaada karne wale agent se savdhaan rahein — PPF ka koi agent nahi hota. Taaza dar indiapost.gov.in ya vitt mantralaya ki website par dekhein.</p>`,
      en: `<h3>What is PPF?</h3><p>The Public Provident Fund (PPF) is a long-term savings scheme of the Government of India. The account is opened at a post office or an authorised bank branch and the money stays safe with the government.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Interest rate</td><td>7.1% a year (October–December 2026); the government fixes the rate every quarter</td></tr>
<tr><td>Deposit</td><td>Minimum ₹500 and maximum ₹1,50,000 in a financial year</td></tr>
<tr><td>Term</td><td>15 years (from the end of the financial year of opening); then extendable in blocks of 5 years</td></tr>
<tr><td>Account</td><td>Only one PPF account per person in the whole country</td></tr>
<tr><td>Tax benefit</td><td>Deduction under section 80C on deposits; interest is tax-free</td></tr>
</tbody></table>
<h3>How to open</h3><ol><li>Fill the PPF account opening form at your nearest post office or bank branch.</li><li>Deposit at least ₹500 with Aadhaar, PAN and photograph.</li><li>Keep depositing at least ₹500 every financial year, otherwise the account becomes inactive.</li></ol>
<p><b>Note:</b> The interest rate can change, so be careful of any agent promising a fixed amount — PPF has no agents. Check the latest rate on indiapost.gov.in or the Finance Ministry website.</p>`
    }
  },
  {
    id: "udyam-registration", category: "documents", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "Udyam Registration: dukaan/karobar ka MSME panjikaran bilkul muft", en: "Udyam Registration: Free MSME registration for your shop or business" },
    excerpt: { hi: "Chhote karobar ko sarkari pehchan dene wala Udyam Registration udyamregistration.gov.in par muft hota hai. Sirf Aadhaar OTP aur PAN chahiye, koi dastavej upload nahi hota.", en: "Udyam Registration, which gives a small business its government MSME identity, is free on udyamregistration.gov.in. You only need Aadhaar OTP and PAN; no documents are uploaded." },
    tags: ["udyam", "msme registration", "udyog aadhaar", "karobar panjikaran", "dukaan", "muft registration"],
    official: { name: "udyamregistration.gov.in", url: "https://udyamregistration.gov.in" },
    body: {
      hi: `<h3>Udyam Registration kya hai?</h3><p>Udyam Registration Bharat sarkar ka online panjikaran hai jisse aapke karobar ko <b>MSME</b> (sukshm, laghu ya madhyam udyam) ki sarkari pehchan milti hai. Isse bank loan, sarkari yojanaon aur tender me labh milne me aasani hoti hai.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Shulk</td><td>Bilkul muft, koi renewal shulk bhi nahi</td></tr>
<tr><td>Kya chahiye</td><td>Malik ka Aadhaar (mobile juda ho), karobar ka PAN, GSTIN sirf jahan GST lagu ho</td></tr>
<tr><td>Dastavej</td><td>Koi kagaz upload nahi hota, sw-ghoshna par panjikaran hota hai</td></tr>
<tr><td>Sukshm (micro) seema</td><td>Nivesh ₹2.5 crore tak aur turnover ₹10 crore tak (1 April 2025 se)</td></tr>
<tr><td>Official portal</td><td>udyamregistration.gov.in</td></tr>
</tbody></table>
<h3>Panjikaran kaise karein?</h3><ol><li><b>udyamregistration.gov.in</b> kholkar New Registration chunein.</li><li>Aadhaar number aur naam daalkar OTP se satyapan karein.</li><li>Karobar ka PAN aur jaankari bharkar submit karein.</li><li>Udyam number aur e-certificate portal se mil jayega.</li></ol>
<p><b>Dhyaan dein:</b> Internet par kai nakli website Udyam ke naam par paisa maangti hain. Panjikaran sirf official portal par muft hai — kisi ko shulk na dein.</p>`,
      en: `<h3>What is Udyam Registration?</h3><p>Udyam Registration is the Government of India's online registration that gives your business an official <b>MSME</b> (micro, small or medium enterprise) identity. It helps in getting bank loans, government scheme benefits and tenders.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Fee</td><td>Completely free, with no renewal fee</td></tr>
<tr><td>What you need</td><td>Owner's Aadhaar (with linked mobile), business PAN, GSTIN only where GST applies</td></tr>
<tr><td>Documents</td><td>No papers are uploaded; registration is on self-declaration</td></tr>
<tr><td>Micro limit</td><td>Investment up to ₹2.5 crore and turnover up to ₹10 crore (from 1 April 2025)</td></tr>
<tr><td>Official portal</td><td>udyamregistration.gov.in</td></tr>
</tbody></table>
<h3>How to register</h3><ol><li>Open <b>udyamregistration.gov.in</b> and choose New Registration.</li><li>Enter the Aadhaar number and name and verify with OTP.</li><li>Fill the business PAN and details and submit.</li><li>The Udyam number and e-certificate are issued on the portal.</li></ol>
<p><b>Note:</b> Many fake websites ask for money in the name of Udyam. Registration is free only on the official portal — do not pay anyone a fee.</p>`
    }
  },
  {
    id: "up-vidhva-pension", category: "mahila", column: "women", state: "up", date: "2026-12-23",
    title: { hi: "UP Vidhva Pension: mahila ko ₹1,000 mahina, aavedan sspy-up.gov.in par", en: "UP Widow Pension: ₹1,000 a month for women, apply on sspy-up.gov.in" },
    excerpt: { hi: "Uttar Pradesh ki Nirashrit Mahila Pension me vidhva mahila ko ₹1,000 mahina milta hai, jo har teen mahine me ₹3,000 bank khate me aata hai. Parivar ki saalana aay ₹2 lakh se zyada na ho.", en: "Under Uttar Pradesh's Nirashrit Mahila Pension, a widow gets ₹1,000 a month, paid as ₹3,000 every quarter into her bank account. Family annual income must not exceed ₹2 lakh." },
    tags: ["vidhva pension", "nirashrit mahila pension", "up pension", "mahila pension", "sspy", "1000 mahina"],
    official: { name: "sspy-up.gov.in", url: "https://sspy-up.gov.in" },
    body: {
      hi: `<h3>Yojana kya hai?</h3><p>Uttar Pradesh sarkar ki <b>Nirashrit Mahila Pension</b> (vidhva pension) me patra mahila ko <b>₹1,000 mahina</b> pension milti hai. Paisa har mahine nahi, har <b>teen mahine me ₹3,000</b> ki kist me mahila ke apne Aadhaar-jude bank khate me aata hai.</p>
<table class="info-table"><thead><tr><th>Baatein</th><th>Jaankari</th></tr></thead><tbody>
<tr><td>Pension</td><td>₹1,000 mahina (teen mahine me ₹3,000)</td></tr>
<tr><td>Umar</td><td>18 saal ya zyada</td></tr>
<tr><td>Aay seema</td><td>Parivar ki saalana aay ₹2 lakh tak</td></tr>
<tr><td>Aavedan</td><td>sspy-up.gov.in par online, muft</td></tr>
</tbody></table>
<h3>Yogyata</h3><ul><li>Mahila Uttar Pradesh ki sthayi niwasi ho aur pati ka nidhan ho chuka ho.</li><li>Doosri sarkari pension na mil rahi ho; punarvivah par pension band ho jati hai.</li><li>Apne naam ka bank khata Aadhaar se juda ho.</li></ul>
<h3>Dastavej</h3><ul><li>Pati ka mrityu praman patra</li><li>Aay praman patra (tehsil se)</li><li>Aadhaar, photo aur bank khata jaankari</li><li>Niwas ka saboot (ration card / voter ID / niwas praman patra)</li></ul>
<h3>Aavedan kaise karein?</h3><ol><li><b>sspy-up.gov.in</b> kholkar Nirashrit Mahila Pension wala hissa chunein.</li><li>Jaankari bharkar dastavej upload karein aur aavedan sankhya sambhal kar rakhein.</li><li>Har saal satyapan hota hai, isliye jaankari taaza rakhein.</li></ol>
<p><b>Dhyaan dein:</b> Aay seema aur niyam badal sakte hain, aavedan se pehle portal ya block karyalaya se taaza jaankari pakki karein. Pension dilane ke naam par kisi ko paisa na dein.</p>`,
      en: `<h3>What is the scheme?</h3><p>Under the Uttar Pradesh government's <b>Nirashrit Mahila Pension</b> (widow pension), an eligible woman gets a pension of <b>₹1,000 a month</b>. The money comes not monthly but as <b>₹3,000 every quarter</b> into her own Aadhaar-seeded bank account.</p>
<table class="info-table"><thead><tr><th>Item</th><th>Details</th></tr></thead><tbody>
<tr><td>Pension</td><td>₹1,000 a month (₹3,000 every quarter)</td></tr>
<tr><td>Age</td><td>18 years or above</td></tr>
<tr><td>Income limit</td><td>Family annual income up to ₹2 lakh</td></tr>
<tr><td>Application</td><td>Online on sspy-up.gov.in, free</td></tr>
</tbody></table>
<h3>Eligibility</h3><ul><li>The woman is a permanent resident of Uttar Pradesh and her husband has died.</li><li>She is not receiving any other government pension; the pension stops on remarriage.</li><li>She has a bank account in her own name seeded with Aadhaar.</li></ul>
<h3>Documents</h3><ul><li>Husband's death certificate</li><li>Income certificate (from the tehsil)</li><li>Aadhaar, photograph and bank account details</li><li>Residence proof (ration card / voter ID / domicile certificate)</li></ul>
<h3>How to apply</h3><ol><li>Open <b>sspy-up.gov.in</b> and choose the Nirashrit Mahila Pension section.</li><li>Fill the details, upload documents and keep the application number safe.</li><li>Verification happens every year, so keep your details updated.</li></ol>
<p><b>Note:</b> The income limit and rules can change, so confirm the latest position on the portal or at the block office before applying. Do not pay anyone to get the pension started.</p>`
    }
  }
  ];
  NEW.forEach(function (p) {
    if (!byId[p.id]) window.SITE_POSTS.push(p);
  });
})();

/* ---- Roz ki 25 nayi post (23 Dec 2026): official vigyapan/portal aadharit
   jaankari check karke apne shabdon me Hindi+English. Band formon ko
   band hi likha hai, rakam/tareekh invent nahi ki gayi. ---- */
(function () {
  var byId = {};
  window.SITE_POSTS.forEach(function (p) { byId[p.id] = p; });
  var NEW = [
  {
    id: "ibps-po", category: "naukri", column: "jobs", state: "all", date: "2026-12-23",
    title: { hi: "IBPS PO Bharti: bank me Probationary Officer, yogyata, vetan aur fees", en: "IBPS PO Recruitment: Probationary Officer in banks, eligibility, salary and fees" },
    excerpt: { hi: "Sarkari bankon me PO pad ke liye IBPS har saal pariksha leta hai. Graduation zaroori hai, aayu 20-30 saal aur mool vetan ₹48,480 se shuru hota hai (pichhle vigyapan anusar).", en: "IBPS holds the PO exam for public sector banks every year. Graduation is required, age is 20-30 years and basic pay starts at ₹48,480 (as per the last notification)." },
    tags: ["ibps po", "bank po", "probationary officer", "graduate", "bank bharti", "upcoming"],
    official: { name: "ibps.in", url: "https://www.ibps.in" },
    jobInfo: {"posts": "Vigyapan me dekhein", "salary": "Mool vetan ₹48,480 se shuru", "qualification": "Graduation", "lastDate": "Agla vigyapan ibps.in par dekhein", "dates": ["Vigyapan aane par", "Vigyapan me di gayi tareekh", "Pariksha vigyapan anusar"], "fees": ["₹850 (pichhle vigyapan anusar)", "SC/ST/PwBD: ₹175 (pichhle vigyapan anusar)"], "jobType": "Sarkari bank (PO/Management Trainee)", "place": "Poora Bharat"},
    body: {
      hi: "<p>Banking Karmik Chayan Sansthan (IBPS) sarkari bankon me Probationary Officer (PO) / Management Trainee padon ke liye saalana pariksha leta hai. December 2026 me pichhla form band ho chuka tha, isliye agle vigyapan ka intezaar karein aur taaza jaankari ibps.in par dekhein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Yogyata</td><td>Kisi bhi vishay me graduation, parinaam vigyapan ki tareekh tak ghoshit ho</td></tr><tr><td>Aayu</td><td>20-30 saal (SC/ST ko 5, OBC ko 3, PwBD ko 10 saal ki chhoot)</td></tr><tr><td>Vetan</td><td>Mool vetan ₹48,480-₹85,920, upar se bank ke bhatte</td></tr><tr><td>Shulk</td><td>Aam/OBC/EWS ₹850, SC/ST/PwBD ₹175 (pichhle vigyapan anusar)</td></tr><tr><td>Chayan</td><td>Prarambhik pariksha, mukhya pariksha (varnanatmak paper sahit), personality test aur sakshatkar</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Graduation poora ho, nyuntam pratishat ki shart aam taur par nahi hoti.</li><li>Computer jaankari aur sthaniya bhasha ka gyaan kaam aata hai.</li></ul><h3>Dastavej</h3><ul><li>Graduation ki marksheet/degree</li><li>Photo, signature aur pehchan patra</li><li>Shreni praman patra (lagu ho to)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Vigyapan aane par form sirf ibps.in se bharein.</li><li>Shulk online jama karke form ki copy sambhal kar rakhein.</li><li>Admit card aur parinaam bhi wahi se milte hain.</li></ol><p><b>Dhyaan dein:</b> Padon ki sankhya, tareekh aur shulk har vigyapan me badal sakte hain. Naukri dilane ke naam par kisi ko paisa na dein.</p>",
      en: "<p>The Institute of Banking Personnel Selection (IBPS) conducts a yearly exam for Probationary Officer (PO) / Management Trainee posts in public sector banks. The last form had closed by December 2026, so wait for the next notification and check ibps.in for updates.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Qualification</td><td>Graduation in any discipline, result declared by the date in the notification</td></tr><tr><td>Age</td><td>20-30 years (relaxation: SC/ST 5, OBC 3, PwBD 10 years)</td></tr><tr><td>Salary</td><td>Basic pay ₹48,480-₹85,920 plus bank allowances</td></tr><tr><td>Fee</td><td>General/OBC/EWS ₹850, SC/ST/PwBD ₹175 (as per last notification)</td></tr><tr><td>Selection</td><td>Preliminary exam, main exam (with descriptive paper), personality test and interview</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Graduation must be complete; there is generally no minimum percentage condition.</li><li>Computer knowledge and local language skills help.</li></ul><h3>Documents</h3><ul><li>Graduation marksheet/degree</li><li>Photograph, signature and ID proof</li><li>Category certificate, if applicable</li></ul><h3>How to apply / proceed</h3><ol><li>When the notification comes, apply only on ibps.in.</li><li>Pay the fee online and keep a copy of the form.</li><li>Admit card and results are also issued there.</li></ol><p><b>Note:</b> Vacancies, dates and fees can change in each notification. Never pay anyone who promises you the job.</p>"
    }
  },
  {
    id: "sbi-clerk", category: "naukri", column: "jobs", state: "all", date: "2026-12-23",
    title: { hi: "SBI Clerk Bharti: Junior Associate pad, graduation, vetan aur fees", en: "SBI Clerk Recruitment: Junior Associate posts, graduation, salary and fees" },
    excerpt: { hi: "State Bank of India me Clerk (Junior Associate) ke liye graduation chahiye. Aayu 20-28 saal, shulk ₹750 aur SC/ST/PwBD ke liye muft (pichhle vigyapan anusar).", en: "SBI Clerk (Junior Associate) requires graduation. Age is 20-28 years, fee ₹750 and free for SC/ST/PwBD (as per the last notification)." },
    tags: ["sbi clerk", "junior associate", "bank bharti", "graduate", "clerk", "upcoming"],
    official: { name: "sbi.bank.in", url: "https://sbi.bank.in/web/careers/current-openings" },
    jobInfo: {"posts": "Vigyapan me dekhein", "salary": "Mool vetan ₹26,730 se shuru (graduate)", "qualification": "Graduation", "lastDate": "Agla vigyapan SBI site par dekhein", "dates": ["Vigyapan aane par", "Vigyapan me di gayi tareekh", "Pariksha vigyapan anusar"], "fees": ["₹750 (pichhle vigyapan anusar)", "SC/ST/PwBD/poorva sainik: muft (pichhle vigyapan anusar)"], "jobType": "State Bank of India (Clerk)", "place": "Poora Bharat"},
    body: {
      hi: "<p>State Bank of India (SBI) apne Clerk padon ko Junior Associate (Customer Support and Sales) ke naam se bharta hai. December 2026 me pichhla form band ho chuka tha, agla vigyapan SBI ke career page par aayega.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Yogyata</td><td>Kisi bhi vishay me graduation</td></tr><tr><td>Aayu</td><td>20-28 saal, aarakshit shreniyon ko niyamanusar chhoot</td></tr><tr><td>Vetan</td><td>Vetanman ₹24,050-₹64,480, graduate ki shuruaati mool vetan ₹26,730 (do advance increment sahit), upar se bhatte</td></tr><tr><td>Shulk</td><td>Aam/OBC/EWS ₹750, SC/ST/PwBD/poorva sainik muft (pichhle vigyapan anusar)</td></tr><tr><td>Chayan</td><td>Prarambhik pariksha, mukhya pariksha aur sthaniya bhasha pariksha; sakshatkar nahi hota</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Jis rajya ke liye aavedan karein, wahan ki sthaniya bhasha padhna-likhna aana chahiye.</li><li>Computer par kaam karne ki jaankari zaroori hai.</li></ul><h3>Dastavej</h3><ul><li>Graduation ki marksheet/degree</li><li>Photo, signature aur pehchan patra</li><li>Shreni praman patra (lagu ho to)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Vigyapan aane par form SBI ke career page se bharein.</li><li>Rajya/chhetra soch-samajhkar chunein, baad me badalna mushkil hota hai.</li><li>Shulk online jama karke rasid sambhal kar rakhein.</li></ol><p><b>Dhyaan dein:</b> Pad, tareekh aur shulk har vigyapan me badal sakte hain. Form sirf aadhikarik SBI website se bharein.</p>",
      en: "<p>State Bank of India (SBI) recruits its clerks as Junior Associate (Customer Support and Sales). The last form had closed by December 2026; the next notification will appear on SBI's careers page.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Qualification</td><td>Graduation in any discipline</td></tr><tr><td>Age</td><td>20-28 years, with relaxation for reserved categories as per rules</td></tr><tr><td>Salary</td><td>Pay scale ₹24,050-₹64,480, starting basic ₹26,730 for graduates (with two advance increments) plus allowances</td></tr><tr><td>Fee</td><td>General/OBC/EWS ₹750, SC/ST/PwBD/ex-servicemen free (as per last notification)</td></tr><tr><td>Selection</td><td>Preliminary exam, main exam and local language test; no interview</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>You should be able to read and write the local language of the state you apply for.</li><li>Computer working knowledge is necessary.</li></ul><h3>Documents</h3><ul><li>Graduation marksheet/degree</li><li>Photograph, signature and ID proof</li><li>Category certificate, if applicable</li></ul><h3>How to apply / proceed</h3><ol><li>When the notification comes, apply from SBI's careers page.</li><li>Choose the state/circle carefully; changing later is difficult.</li><li>Pay the fee online and keep the receipt.</li></ol><p><b>Note:</b> Vacancies, dates and fees can change in each notification. Apply only on the official SBI website.</p>"
    }
  },
  {
    id: "rrb-alp", category: "naukri", column: "jobs", state: "all", date: "2026-12-23",
    title: { hi: "RRB ALP Bharti: Assistant Loco Pilot, ITI yogyata, vetan aur fees", en: "RRB ALP Recruitment: Assistant Loco Pilot, ITI eligibility, salary and fees" },
    excerpt: { hi: "Railway me Assistant Loco Pilot ke liye 10th ke saath ITI ya sambandhit diploma/degree chahiye. Vetan Pay Level-2, mool vetan ₹19,900 se shuru.", en: "Railway Assistant Loco Pilot needs 10th pass with ITI or a relevant diploma/degree. Pay is Level-2, basic pay starting at ₹19,900." },
    tags: ["rrb alp", "assistant loco pilot", "railway bharti", "iti", "loco pilot", "upcoming"],
    official: { name: "rrbapply.gov.in", url: "https://www.rrbapply.gov.in" },
    jobInfo: {"posts": "Vigyapan me dekhein", "salary": "Pay Level-2, ₹19,900 mool vetan", "qualification": "10th + ITI / diploma", "lastDate": "Agla vigyapan rrbapply.gov.in par dekhein", "dates": ["Vigyapan aane par", "Vigyapan me di gayi tareekh", "CBT vigyapan anusar"], "fees": ["₹500, CBT-1 par ₹400 wapas (pichhle vigyapan anusar)", "SC/ST/mahila aadi: ₹250, CBT-1 par wapas"], "jobType": "Indian Railways (Group C)", "place": "Poora Bharat"},
    body: {
      hi: "<p>Railway Recruitment Board (RRB) Assistant Loco Pilot (ALP) ke pad bharta hai, jo train chalane me Loco Pilot ki madad karte hain. December 2026 me pichhla form band ho chuka tha, agla vigyapan rrbapply.gov.in par aayega.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Yogyata</td><td>10th pass ke saath vigyapan me diye trade me ITI ya Act Apprenticeship; ya Mechanical/Electrical/Electronics/Automobile me diploma/degree</td></tr><tr><td>Aayu</td><td>18-30 saal (aam/EWS), aarakshit shreniyon ko chhoot</td></tr><tr><td>Vetan</td><td>Pay Level-2, mool vetan ₹19,900 se shuru, upar se bhatte</td></tr><tr><td>Shulk</td><td>Aam/OBC/EWS ₹500 (CBT-1 me baithne par ₹400 wapas), SC/ST/mahila/poorva sainik aadi ₹250 (CBT-1 par wapas) — pichhle vigyapan anusar</td></tr><tr><td>Chayan</td><td>CBT-1, CBT-2, computer aptitude test, dastavej jaanch aur medical (A-1 standard)</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Aankhon ki jaanch A-1 medical standard ki hoti hai, isliye chashme wale pehle niyam padh lein.</li><li>Trade wahi maanya hoga jo vigyapan ki suchi me ho.</li></ul><h3>Dastavej</h3><ul><li>10th aur ITI/diploma ke praman patra</li><li>Photo, signature aur pehchan patra</li><li>Shreni praman patra (lagu ho to)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Vigyapan aane par form rrbapply.gov.in se bharein.</li><li>Ek hi RRB chunein, do jagah form bharne se aavedan radd ho sakta hai.</li><li>Shulk wapas paane ke liye bank khata jaankari sahi bharein.</li></ol><p><b>Dhyaan dein:</b> Pad, tareekh aur shulk har vigyapan me badal sakte hain. Railway naukri ke naam par paisa maangne walon se bachein.</p>",
      en: "<p>Railway Recruitment Boards (RRB) recruit Assistant Loco Pilots (ALP), who assist the Loco Pilot in running trains. The last form had closed by December 2026; the next notification will come on rrbapply.gov.in.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Qualification</td><td>10th pass with ITI or Act Apprenticeship in a notified trade, or diploma/degree in Mechanical/Electrical/Electronics/Automobile</td></tr><tr><td>Age</td><td>18-30 years (General/EWS), relaxation for reserved categories</td></tr><tr><td>Salary</td><td>Pay Level-2, basic pay starting ₹19,900 plus allowances</td></tr><tr><td>Fee</td><td>General/OBC/EWS ₹500 (₹400 refunded after CBT-1), SC/ST/women/ex-servicemen etc. ₹250 (refunded after CBT-1) — as per last notification</td></tr><tr><td>Selection</td><td>CBT-1, CBT-2, computer aptitude test, document verification and medical (A-1 standard)</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Eyesight is checked to the strict A-1 medical standard, so spectacle users should read the rules first.</li><li>Only trades listed in the notification are accepted.</li></ul><h3>Documents</h3><ul><li>10th and ITI/diploma certificates</li><li>Photograph, signature and ID proof</li><li>Category certificate, if applicable</li></ul><h3>How to apply / proceed</h3><ol><li>When the notification comes, apply on rrbapply.gov.in.</li><li>Choose only one RRB; applying to two can cancel your application.</li><li>Fill bank details correctly to receive the fee refund.</li></ol><p><b>Note:</b> Vacancies, dates and fees can change in each notification. Beware of anyone demanding money for a railway job.</p>"
    }
  },
  {
    id: "rrb-technician", category: "naukri", column: "jobs", state: "all", date: "2026-12-23",
    title: { hi: "RRB Technician Bharti: Grade I aur Grade III pad, yogyata aur vetan", en: "RRB Technician Recruitment: Grade I and Grade III posts, eligibility and salary" },
    excerpt: { hi: "Railway Technician Grade I Signal ke liye B.Sc./engineering aur Grade III ke liye 10th ke saath ITI chahiye. Mool vetan ₹29,200 aur ₹19,900 se shuru.", en: "Railway Technician Grade I Signal needs B.Sc./engineering and Grade III needs 10th pass with ITI. Basic pay starts at ₹29,200 and ₹19,900." },
    tags: ["rrb technician", "railway technician", "iti bharti", "technician grade 3", "upcoming"],
    official: { name: "rrbapply.gov.in", url: "https://www.rrbapply.gov.in" },
    jobInfo: {"posts": "Vigyapan me dekhein", "salary": "₹19,900 / ₹29,200 mool vetan (grade anusar)", "qualification": "10th + ITI / B.Sc.", "lastDate": "Agla vigyapan rrbapply.gov.in par dekhein", "dates": ["Vigyapan aane par", "Vigyapan me di gayi tareekh", "CBT vigyapan anusar"], "fees": ["₹500, CBT par ₹400 wapas (pichhle vigyapan anusar)", "SC/ST/mahila/PwBD aadi: ₹250, CBT par wapas"], "jobType": "Indian Railways (Group C)", "place": "Poora Bharat"},
    body: {
      hi: "<p>RRB Technician bharti me do prakar ke pad hote hain — Technician Grade I Signal aur Technician Grade III. December 2026 me pichhla form band ho chuka tha, agla vigyapan rrbapply.gov.in par dekhein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Grade I Signal yogyata</td><td>Physics/Electronics/Computer Science/IT/Instrumentation me B.Sc. ya sambandhit engineering diploma/degree</td></tr><tr><td>Grade III yogyata</td><td>10th pass ke saath sambandhit trade me ITI ya Act Apprenticeship; kuch padon par 12th (Physics+Maths)</td></tr><tr><td>Aayu</td><td>Grade I: 18-33 saal, Grade III: 18-30 saal, chhoot niyamanusar</td></tr><tr><td>Vetan</td><td>Grade I: Pay Level-5, mool vetan ₹29,200; Grade III: Pay Level-2, mool vetan ₹19,900</td></tr><tr><td>Shulk</td><td>Aam/OBC/EWS ₹500 (CBT me baithne par ₹400 wapas), SC/ST/mahila/PwBD aadi ₹250 (CBT par wapas) — pichhle vigyapan anusar</td></tr><tr><td>Chayan</td><td>Ek charan ki computer pariksha (CBT), dastavej jaanch aur medical</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Trade/department ka milan vigyapan ki table se karke hi pad chunein.</li><li>Medical standard pad ke hisaab se alag hota hai.</li></ul><h3>Dastavej</h3><ul><li>10th, ITI/B.Sc./diploma ke praman patra</li><li>Photo, signature aur pehchan patra</li><li>Shreni praman patra (lagu ho to)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Vigyapan aane par form rrbapply.gov.in se bharein.</li><li>Padon ki pasand (preference) soch-samajhkar bharein.</li><li>Shulk wapas ke liye bank jaankari sahi dein.</li></ol><p><b>Dhyaan dein:</b> Pad, tareekh aur shulk har vigyapan me badal sakte hain. Form sirf aadhikarik RRB portal se bharein.</p>",
      en: "<p>RRB Technician recruitment has two kinds of posts — Technician Grade I Signal and Technician Grade III. The last form had closed by December 2026; watch rrbapply.gov.in for the next notification.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Grade I Signal qualification</td><td>B.Sc. in Physics/Electronics/Computer Science/IT/Instrumentation or relevant engineering diploma/degree</td></tr><tr><td>Grade III qualification</td><td>10th pass with ITI or Act Apprenticeship in the relevant trade; 12th (Physics+Maths) for some posts</td></tr><tr><td>Age</td><td>Grade I: 18-33 years, Grade III: 18-30 years, relaxation as per rules</td></tr><tr><td>Salary</td><td>Grade I: Pay Level-5, basic ₹29,200; Grade III: Pay Level-2, basic ₹19,900</td></tr><tr><td>Fee</td><td>General/OBC/EWS ₹500 (₹400 refunded after CBT), SC/ST/women/PwBD etc. ₹250 (refunded after CBT) — as per last notification</td></tr><tr><td>Selection</td><td>Single-stage computer test (CBT), document verification and medical</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Match your trade/department with the notification table before choosing posts.</li><li>Medical standards differ by post.</li></ul><h3>Documents</h3><ul><li>10th, ITI/B.Sc./diploma certificates</li><li>Photograph, signature and ID proof</li><li>Category certificate, if applicable</li></ul><h3>How to apply / proceed</h3><ol><li>When the notification comes, apply on rrbapply.gov.in.</li><li>Fill post preferences carefully.</li><li>Give correct bank details for the fee refund.</li></ol><p><b>Note:</b> Vacancies, dates and fees can change in each notification. Apply only on the official RRB portal.</p>"
    }
  },
  {
    id: "delhi-police-constable", category: "naukri", column: "jobs", state: "delhi", date: "2026-12-23",
    title: { hi: "Delhi Police Constable Bharti (SSC): 12th pass, vetan aur fees", en: "Delhi Police Constable Recruitment (SSC): 12th pass, salary and fees" },
    excerpt: { hi: "Delhi Police me Constable (Executive) ke liye 12th pass chahiye, purush ummeedwar ke paas LMV driving licence bhi. Vetan Pay Level-3, ₹21,700-₹69,100.", en: "Delhi Police Constable (Executive) needs 12th pass, and male candidates also need an LMV driving licence. Pay is Level-3, ₹21,700-₹69,100." },
    tags: ["delhi police constable", "ssc delhi police", "12th pass", "police bharti", "upcoming"],
    official: { name: "ssc.gov.in", url: "https://ssc.gov.in" },
    jobInfo: {"posts": "Vigyapan me dekhein", "salary": "Pay Level-3, ₹21,700-₹69,100", "qualification": "12th pass", "lastDate": "Agla vigyapan ssc.gov.in par dekhein", "dates": ["Vigyapan aane par", "Vigyapan me di gayi tareekh", "Pariksha vigyapan anusar"], "fees": ["₹100 (pichhle vigyapan anusar)", "Mahila/SC/ST/poorva sainik: muft"], "jobType": "Delhi Police (Group C)", "place": "Delhi"},
    body: {
      hi: "<p>Delhi Police Constable (Executive) ki bharti Karmchari Chayan Aayog (SSC) leta hai. December 2026 tak naya vigyapan nahi aaya tha, isliye agle vigyapan ke liye ssc.gov.in dekhte rahein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Yogyata</td><td>Manyata prapt board se 12th pass</td></tr><tr><td>Aayu</td><td>18-25 saal (pichhle vigyapan anusar), chhoot sarkari niyamon se</td></tr><tr><td>Vetan</td><td>Pay Level-3, ₹21,700-₹69,100, upar se bhatte</td></tr><tr><td>Shulk</td><td>Aam/OBC/EWS ₹100, mahila/SC/ST/poorva sainik muft (pichhle vigyapan anusar)</td></tr><tr><td>Chayan</td><td>Computer pariksha, sharirik sahanshakti aur mapdand pariksha (PE&MT), dastavej jaanch aur medical</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Purush ummeedwar ke paas sharirik pariksha ke samay tak valid LMV (car) driving licence hona chahiye.</li><li>Daud aur sharirik mapdand ki taiyaari pehle se karein.</li></ul><h3>Dastavej</h3><ul><li>12th ki marksheet</li><li>Driving licence (purush ummeedwar)</li><li>Photo, signature aur pehchan patra</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Vigyapan aane par form ssc.gov.in se bharein, pehle OTR poora karein.</li><li>Photo live capture ke niyam dhyaan se padhein.</li><li>Admit card aur parinaam SSC website par milte hain.</li></ol><p><b>Dhyaan dein:</b> Pad, tareekh aur shulk har vigyapan me badal sakte hain. Police bharti ke naam par paisa maangne walon ki shikayat karein, paisa na dein.</p>",
      en: "<p>Delhi Police Constable (Executive) recruitment is conducted by the Staff Selection Commission (SSC). No new notification had come by December 2026, so keep checking ssc.gov.in.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Qualification</td><td>12th pass from a recognised board</td></tr><tr><td>Age</td><td>18-25 years (as per last notification), relaxation under government rules</td></tr><tr><td>Salary</td><td>Pay Level-3, ₹21,700-₹69,100 plus allowances</td></tr><tr><td>Fee</td><td>General/OBC/EWS ₹100, women/SC/ST/ex-servicemen free (as per last notification)</td></tr><tr><td>Selection</td><td>Computer exam, physical endurance and measurement test (PE&MT), document verification and medical</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Male candidates must hold a valid LMV (car) driving licence by the physical test stage.</li><li>Prepare for the race and physical standards in advance.</li></ul><h3>Documents</h3><ul><li>12th marksheet</li><li>Driving licence (male candidates)</li><li>Photograph, signature and ID proof</li></ul><h3>How to apply / proceed</h3><ol><li>When the notification comes, apply on ssc.gov.in after completing OTR.</li><li>Read the live photo capture rules carefully.</li><li>Admit cards and results come on the SSC website.</li></ol><p><b>Note:</b> Vacancies, dates and fees can change in each notification. Report anyone demanding money for police recruitment; never pay.</p>"
    }
  },
  {
    id: "agniveer-vayu", category: "naukri", column: "jobs", state: "all", date: "2026-12-23",
    title: { hi: "Agniveer Vayu Bharti: Vayu Sena me 4 saal ki seva, vetan aur yogyata", en: "Agniveer Vayu Recruitment: 4-year service in the Air Force, pay and eligibility" },
    excerpt: { hi: "Bharatiya Vayu Sena me Agniveer Vayu ke liye 12th me 50% ank chahiye. Pehle saal package ₹30,000 mahina, 4 saal baad lagbhag ₹10.04 lakh Seva Nidhi.", en: "Agniveer Vayu in the Indian Air Force needs 50% marks in 12th. First-year package is ₹30,000 a month, with about ₹10.04 lakh Seva Nidhi after 4 years." },
    tags: ["agniveer vayu", "air force bharti", "agnipath", "12th pass", "vayu sena", "upcoming"],
    official: { name: "agnipathvayu.cdac.in", url: "https://agnipathvayu.cdac.in" },
    jobInfo: {"posts": "Intake vigyapan me dekhein", "salary": "₹30,000-₹40,000 mahina package", "qualification": "12th me 50% ank", "lastDate": "Agla intake portal par dekhein", "dates": ["Intake vigyapan aane par", "Vigyapan me di gayi tareekh", "Online pariksha vigyapan anusar"], "fees": ["₹550 + 18% GST (pichhle intake anusar)", "Sabhi shreniyon ke liye ek samaan"], "jobType": "Indian Air Force (Agniveer, 4 saal)", "place": "Poora Bharat"},
    body: {
      hi: "<p>Agnipath yojana ke tahat Bharatiya Vayu Sena me Agniveer Vayu ki bharti 4 saal ki seva ke liye hoti hai. December 2026 me pichhla form band ho chuka tha, agle intake ki jaankari aadhikarik portal par aayegi.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Yogyata (Science)</td><td>12th me Physics, Maths aur English ke saath kul 50% aur English me 50% ank, ya sambandhit diploma/vocational</td></tr><tr><td>Yogyata (anya vishay)</td><td>Kisi bhi vishay me 12th, kul 50% aur English me 50% ank</td></tr><tr><td>Aayu</td><td>Bharti ke samay 17.5 se 22 saal ke beech (janm tithi ki seema har intake me di jati hai)</td></tr><tr><td>Package</td><td>Saal 1: ₹30,000, Saal 2: ₹33,000, Saal 3: ₹36,500, Saal 4: ₹40,000 mahina (30% Corpus Fund me jata hai)</td></tr><tr><td>Seva Nidhi</td><td>4 saal poore hone par lagbhag ₹10.04 lakh (byaaj alag)</td></tr><tr><td>Shulk</td><td>₹550 + 18% GST, sabhi shreniyon ke liye (pichhle intake anusar)</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Avivahit Bharatiya mahila aur purush aavedan kar sakte hain, seva ke dauraan avivahit rehna hota hai.</li><li>Nyuntam unchai 152 cm (pichhle intake anusar) aur medical standard poora karna hota hai.</li></ul><h3>Dastavej</h3><ul><li>12th/diploma ke praman patra</li><li>Photo, signature aur pehchan patra</li><li>Vigyapan me diye gaye anya dastavej</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Form sirf agnipathvayu.cdac.in par online bharein.</li><li>Chayan online pariksha se shuru hota hai, fir aage ke charan hote hain.</li><li>Intake ki tareekh aadhikarik portal par hi pakki karein.</li></ol><p><b>Dhyaan dein:</b> 4 saal baad sabhi Agniveer sthayi nahi hote, niyam vigyapan me padhein. Bharti ke naam par kisi ko paisa na dein.</p>",
      en: "<p>Under the Agnipath scheme, Agniveer Vayu recruitment in the Indian Air Force is for 4 years of service. The last form had closed by December 2026; the next intake will be announced on the official portal.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Qualification (Science)</td><td>12th with Physics, Maths and English, 50% aggregate and 50% in English, or relevant diploma/vocational</td></tr><tr><td>Qualification (other streams)</td><td>12th in any stream, 50% aggregate and 50% in English</td></tr><tr><td>Age</td><td>17.5 to 22 years at enrolment (date-of-birth block given in each intake)</td></tr><tr><td>Package</td><td>Year 1: ₹30,000, Year 2: ₹33,000, Year 3: ₹36,500, Year 4: ₹40,000 a month (30% goes to Corpus Fund)</td></tr><tr><td>Seva Nidhi</td><td>About ₹10.04 lakh on completing 4 years (interest extra)</td></tr><tr><td>Fee</td><td>₹550 + 18% GST for all categories (as per last intake)</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Unmarried Indian men and women can apply and must remain unmarried during service.</li><li>Minimum height 152 cm (as per last intake) and medical standards must be met.</li></ul><h3>Documents</h3><ul><li>12th/diploma certificates</li><li>Photograph, signature and ID proof</li><li>Other documents listed in the notification</li></ul><h3>How to apply / proceed</h3><ol><li>Apply online only on agnipathvayu.cdac.in.</li><li>Selection starts with an online test, followed by further stages.</li><li>Confirm intake dates only on the official portal.</li></ol><p><b>Note:</b> Not all Agniveers become permanent after 4 years; read the rules in the notification. Never pay anyone for recruitment.</p>"
    }
  },
  {
    id: "ladli-behna-mp", category: "mahila", column: "women", state: "mp", date: "2026-12-23",
    title: { hi: "Ladli Behna Yojana MP: mahilaon ko ₹1,500 mahina, patra aur sthiti", en: "Ladli Behna Yojana MP: ₹1,500 a month for women, eligibility and status" },
    excerpt: { hi: "Madhya Pradesh ki Ladli Behna Yojana me patra mahila ko ₹1,500 mahina bank khate me milta hai. Naya panjikaran abhi band hai, sthiti portal par dekhein.", en: "Under Madhya Pradesh Ladli Behna Yojana, eligible women get ₹1,500 a month in their bank account. New registration is currently closed; check status on the portal." },
    tags: ["ladli behna", "mp yojana", "mahila", "1500 mahina", "madhya pradesh"],
    official: { name: "cmladlibahna.mp.gov.in", url: "https://cmladlibahna.mp.gov.in" },
    body: {
      hi: "<p>Mukhyamantri Ladli Behna Yojana Madhya Pradesh ki mahilaon ke liye hai. November 2025 se rakam badhkar ₹1,500 mahina (saal ke ₹18,000) ho gayi hai aur paisa mahila ke apne Aadhaar-jude bank khate me seedha aata hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Labh</td><td>₹1,500 mahina, DBT se bank khate me</td></tr><tr><td>Aayu</td><td>21 saal se 60 saal se kam</td></tr><tr><td>Aay seema</td><td>Parivar ki saalana aay ₹2.5 lakh tak (sw-ghoshna)</td></tr><tr><td>Panjikaran</td><td>Naya panjikaran abhi band hai, sarkar ki ghoshna par hi khulega</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Mahila Madhya Pradesh ki niwasi ho — vivahit, vidhva, talaqshuda ya parityakta; avivahit patra nahi hain.</li><li>Parivar me aaykar dene wala ya sarkari karmchari ho, 5 acre se zyada zameen ya chaar-pahiya vahan ho to patra nahi maana jata (anya shartein portal par dekhein).</li></ul><h3>Dastavej</h3><ul><li>Parivar aur sadasya ki Samagra ID</li><li>Aadhaar card (Samagra me eKYC poora ho)</li><li>Apne naam ka Aadhaar-juda DBT bank khata</li><li>Samagra me darj mobile number (OTP ke liye)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Kist ki sthiti cmladlibahna.mp.gov.in par Aavedan aur Bhugtan Sthiti me panjikaran/Samagra ID aur OTP se dekhein.</li><li>Kist ruke to pehle bank khate ki DBT/Aadhaar seeding aur Samagra eKYC jaanchein.</li><li>Madad ke liye helpline 0755-2700800 ya CM Helpline 181 par sampark karein.</li></ol><p><b>Dhyaan dein:</b> ₹3,000 mahina ki baat bhavishya ka vaada hai, abhi ki rakam ₹1,500 hai. Panjikaran khulne ki afwaah par kisi ko paisa na dein.</p>",
      en: "<p>Mukhyamantri Ladli Behna Yojana is for women of Madhya Pradesh. From November 2025 the amount is ₹1,500 a month (₹18,000 a year), paid directly into the woman's own Aadhaar-linked bank account.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Benefit</td><td>₹1,500 a month by DBT into the bank account</td></tr><tr><td>Age</td><td>21 years to below 60 years</td></tr><tr><td>Income limit</td><td>Family annual income up to ₹2.5 lakh (self-declared)</td></tr><tr><td>Registration</td><td>New registration is currently closed and will open only on government announcement</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>The woman must be a Madhya Pradesh resident — married, widowed, divorced or abandoned; unmarried women are not eligible.</li><li>Families with an income-tax payer or government employee, land over 5 acres or a four-wheeler are not eligible (see other conditions on the portal).</li></ul><h3>Documents</h3><ul><li>Family and member Samagra ID</li><li>Aadhaar card (eKYC completed in Samagra)</li><li>Own Aadhaar-linked DBT bank account</li><li>Mobile number registered in Samagra (for OTP)</li></ul><h3>How to apply / proceed</h3><ol><li>Check instalment status on cmladlibahna.mp.gov.in under Application and Payment Status with registration/Samagra ID and OTP.</li><li>If an instalment stops, first check DBT/Aadhaar seeding of the bank account and Samagra eKYC.</li><li>For help, call helpline 0755-2700800 or CM Helpline 181.</li></ol><p><b>Note:</b> ₹3,000 a month is a future promise; the current amount is ₹1,500. Do not pay anyone on rumours of registration opening.</p>"
    }
  },
  {
    id: "maiya-samman-jharkhand", category: "mahila", column: "women", state: "jharkhand", date: "2026-12-23",
    title: { hi: "Maiya Samman Yojana Jharkhand: mahilaon ko ₹2,500 mahina", en: "Maiya Samman Yojana Jharkhand: ₹2,500 a month for women" },
    excerpt: { hi: "Jharkhand ki Mukhyamantri Maiya Samman Yojana me 18-50 saal ki patra mahila ko ₹2,500 mahina milta hai. Naya panjikaran abhi band hai.", en: "Under Jharkhand Mukhyamantri Maiya Samman Yojana, eligible women aged 18-50 get ₹2,500 a month. New registration is currently closed." },
    tags: ["maiya samman", "jharkhand yojana", "mahila", "2500 mahina", "mmmsy"],
    official: { name: "mmmsy.jharkhand.gov.in", url: "https://mmmsy.jharkhand.gov.in" },
    body: {
      hi: "<p>Mukhyamantri Maiya Samman Yojana Jharkhand ki mahilaon ke liye hai. December 2024 se rakam ₹2,500 mahina (saal ke ₹30,000) hai aur paisa mahila ke apne ekal Aadhaar-jude bank khate me aata hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Labh</td><td>₹2,500 mahina, DBT se bank khate me</td></tr><tr><td>Aayu</td><td>18 saal poore se 50 saal se kam</td></tr><tr><td>Ration card</td><td>Parivar ke paas Jharkhand ka peela/gulabi/safed/hara ration card ho</td></tr><tr><td>Panjikaran</td><td>Naya panjikaran abhi band hai, taaza sthiti portal/block karyalaya se pakki karein</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Mahila Jharkhand ki niwasi ho aur uske naam ration card me ho.</li><li>Sarkari naukri/pension, aaykar dene wale parivar aadi shreniyan patra nahi maani jati.</li><li>Har saal satyapan (verification) karana zaroori hai, warna bhugtan ruk sakta hai.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar card</li><li>Jharkhand ration card</li><li>Ekal Aadhaar-jude bank khate ki passbook</li><li>Voter ID, photo aur mobile number</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Panjikaran khulne par form muft me shivir/Anganwadi/block karyalaya me bhara jata hai.</li><li>Kist ruke to satyapan, Aadhaar seeding aur bank khata jaanchein.</li><li>Madad ke liye toll-free helpline 1800-890-0215 hai.</li></ol><p><b>Dhyaan dein:</b> Form bharne ke naam par kisi ko paisa na dein, form muft hota hai. Taaza niyam aadhikarik portal par dekhein.</p>",
      en: "<p>Mukhyamantri Maiya Samman Yojana is for women of Jharkhand. From December 2024 the amount is ₹2,500 a month (₹30,000 a year), paid into the woman's own single Aadhaar-linked bank account.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Benefit</td><td>₹2,500 a month by DBT into the bank account</td></tr><tr><td>Age</td><td>18 completed to below 50 years</td></tr><tr><td>Ration card</td><td>Family holds a Jharkhand yellow/pink/white/green ration card</td></tr><tr><td>Registration</td><td>New registration is currently closed; confirm the latest status on the portal or block office</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>The woman must be a Jharkhand resident with her name on the ration card.</li><li>Categories such as government job/pension and income-tax-paying families are not eligible.</li><li>Annual verification is necessary, otherwise payment may stop.</li></ul><h3>Documents</h3><ul><li>Aadhaar card</li><li>Jharkhand ration card</li><li>Passbook of the single Aadhaar-linked bank account</li><li>Voter ID, photograph and mobile number</li></ul><h3>How to apply / proceed</h3><ol><li>When registration opens, the free form is filled at camps, Anganwadi centres or block offices.</li><li>If an instalment stops, check verification, Aadhaar seeding and the bank account.</li><li>The toll-free helpline is 1800-890-0215.</li></ol><p><b>Note:</b> Do not pay anyone to fill the form; it is free. See the latest rules on the official portal.</p>"
    }
  },
  {
    id: "one-stop-centre-sakhi", category: "mahila", column: "women", state: "all", date: "2026-12-23",
    title: { hi: "One Stop Centre (Sakhi): hinsa peedit mahila ko muft madad, helpline 181", en: "One Stop Centre (Sakhi): Free help for women facing violence, helpline 181" },
    excerpt: { hi: "Hinsa ka saamna kar rahi mahila ko One Stop Centre par ilaaj, police, kanooni madad aur asthayi aashray ek hi jagah muft milta hai. Koi dastavej zaroori nahi.", en: "Women facing violence get medical, police, legal help and temporary shelter free at one place — the One Stop Centre. No documents are needed." },
    tags: ["one stop centre", "sakhi", "mahila helpline 181", "mission shakti", "mahila suraksha"],
    official: { name: "missionshakti.wcd.gov.in", url: "https://missionshakti.wcd.gov.in" },
    body: {
      hi: "<p>One Stop Centre (Sakhi) Mission Shakti ke Sambal hisse ke tahat chalta hai. Ghar, samaj, kaam ki jagah ya sarvajanik sthan par hinsa ka saamna kar rahi koi bhi mahila ya ladki yahan muft madad pa sakti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Sevayein</td><td>Chikitsa madad, police sahayata, kanooni madad aur paramarsh, manovaigyanik paramarsh, asthayi aashray</td></tr><tr><td>Shulk</td><td>Bilkul muft</td></tr><tr><td>Dastavej</td><td>Koi dastavej, appointment ya pehle police shikayat zaroori nahi</td></tr><tr><td>Helpline</td><td>Mahila Helpline 181 (24x7, muft), aapat sthiti me 112, bachchon ke liye 1098</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Koi bhi mahila/ladki jo hinsa se peedit hai, chahe umar ya aay kuch bhi ho.</li><li>Kendra aam taur par jila aspatal ke paas hota hai.</li></ul><h3>Dastavej</h3><ul><li>Madad ke liye koi kagaz laana zaroori nahi</li><li>Pehchan patra ho to saath rakh sakti hain, na ho to bhi madad milegi</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Turant khatra ho to 112 par call karein.</li><li>181 par call karke najdeeki One Stop Centre se juden, ya seedha kendra chali jayein.</li><li>Police, aspatal ya adalat ke dwara bhi kendra bheja ja sakta hai.</li></ol><p><b>Dhyaan dein:</b> Ye jaankari suraksha ke liye hai — zaroorat padne par bina dare 181 ya 112 par call karein. Aapki jaankari gopniya rakhi jati hai.</p>",
      en: "<p>One Stop Centres (Sakhi) run under the Sambal component of Mission Shakti. Any woman or girl facing violence at home, in the community, at work or in public places can get free help here.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Services</td><td>Medical aid, police assistance, legal aid and counselling, psycho-social counselling, temporary shelter</td></tr><tr><td>Fee</td><td>Completely free</td></tr><tr><td>Documents</td><td>No documents, appointment or prior police complaint needed</td></tr><tr><td>Helplines</td><td>Women Helpline 181 (24x7, free), emergency 112, child helpline 1098</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Any woman or girl affected by violence, whatever her age or income.</li><li>The centre is usually at or near the district hospital.</li></ul><h3>Documents</h3><ul><li>No papers are needed to get help</li><li>You may carry an ID if you have one, but help is given without it too</li></ul><h3>How to apply / proceed</h3><ol><li>In immediate danger, call 112.</li><li>Call 181 to connect to the nearest One Stop Centre, or walk in directly.</li><li>Police, hospitals and courts can also refer you to the centre.</li></ol><p><b>Note:</b> This information is for your safety — call 181 or 112 without fear when needed. Your information is kept confidential.</p>"
    }
  },
  {
    id: "e-nam", category: "kisan", column: "farmer", state: "all", date: "2026-12-23",
    title: { hi: "e-NAM Portal: mandi me fasal ki online boli, muft panjikaran", en: "e-NAM Portal: Online bidding for crops in mandis, free registration" },
    excerpt: { hi: "e-NAM se kisan apni fasal judi hui mandiyon me pardarshi online boli se bech sakta hai, paisa seedha bank khate me aata hai. Panjikaran muft hai.", en: "Through e-NAM, farmers can sell produce by transparent online bidding in linked mandis, with payment directly into the bank account. Registration is free." },
    tags: ["e-nam", "enam", "mandi", "fasal bechna", "kisan", "online mandi"],
    official: { name: "enam.gov.in", url: "https://enam.gov.in/web/" },
    body: {
      hi: "<p>e-NAM (Rashtriya Krishi Bazaar) kendra sarkar ka online portal hai jo desh bhar ki APMC mandiyon ko jodta hai. Isse kisan ko zyada kharidaron ke beech boli se behtar daam milne ka mauka milta hai. Ye koi subsidy yojana nahi hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Labh</td><td>Pardarshi e-boli, gunvatta jaanch, bhugtan seedha bank khate me</td></tr><tr><td>Shulk</td><td>Panjikaran aur portal par vyapaar muft</td></tr><tr><td>Kaun jud sakta hai</td><td>Kisan, vyapari, commission agent aur FPO/FPC</td></tr><tr><td>Helpline</td><td>1800-270-0224 (muft)</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Fasal bechne wala koi bhi kisan, zameen ki seema ki shart nahi hai.</li><li>Aapki mandi e-NAM se judi honi chahiye, suchi portal par dekhein.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar card</li><li>Bank khata jaankari (passbook/cancel cheque)</li><li>Mobile number, email aur photo</li><li>Bhumi kagaz/kisan pehchan (mandi maange to)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>enam.gov.in par Registration me Kisan chunein, rajya aur mandi chunein.</li><li>Email par aaye login se profile/KYC poora karein.</li><li>Mandi ki manzoori ke baad sthayi e-NAM ID milti hai, fir boli me fasal bech sakte hain.</li><li>Online na ho to mandi ke e-NAM help desk se madad lein.</li></ol><p><b>Dhyaan dein:</b> Daam boli par nirbhar karta hai, koi guarantee nahi hoti. Panjikaran ke naam par paisa maangne walon se bachein.</p>",
      en: "<p>e-NAM (National Agriculture Market) is the central government's online portal linking APMC mandis across the country. It gives farmers a chance of better prices through bidding among more buyers. It is not a subsidy scheme.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Benefit</td><td>Transparent e-bidding, quality assaying, payment directly into the bank account</td></tr><tr><td>Fee</td><td>Registration and trading on the portal are free</td></tr><tr><td>Who can join</td><td>Farmers, traders, commission agents and FPOs/FPCs</td></tr><tr><td>Helpline</td><td>1800-270-0224 (free)</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Any farmer with produce to sell; there is no landholding limit.</li><li>Your mandi must be linked to e-NAM; check the list on the portal.</li></ul><h3>Documents</h3><ul><li>Aadhaar card</li><li>Bank account details (passbook/cancelled cheque)</li><li>Mobile number, email and photograph</li><li>Land papers/farmer ID, if the mandi asks</li></ul><h3>How to apply / proceed</h3><ol><li>On enam.gov.in, choose Farmer under Registration and select state and mandi.</li><li>Complete profile/KYC with the login sent to your email.</li><li>After mandi approval you get a permanent e-NAM ID and can sell through bidding.</li><li>If online is difficult, take help from the mandi e-NAM help desk.</li></ol><p><b>Note:</b> Price depends on bidding; there is no guarantee. Beware of anyone demanding money for registration.</p>"
    }
  },
  {
    id: "agriculture-infrastructure-fund", category: "kisan", column: "farmer", state: "all", date: "2026-12-23",
    title: { hi: "Agriculture Infrastructure Fund: godam/cold storage loan par 3% byaaj chhoot", en: "Agriculture Infrastructure Fund: 3% interest subsidy on warehouse/cold storage loans" },
    excerpt: { hi: "Kheti se jude godam, cold chain, pack-house jaise kaam ke bank loan par ₹2 crore tak 3% saalana byaaj chhoot 7 saal tak milti hai.", en: "Bank loans for farm infrastructure like warehouses, cold chains and pack-houses get 3% yearly interest subsidy up to ₹2 crore for up to 7 years." },
    tags: ["agriculture infrastructure fund", "aif", "godam loan", "cold storage", "kisan loan"],
    official: { name: "agriinfra.dac.gov.in", url: "https://agriinfra.dac.gov.in" },
    body: {
      hi: "<p>Agriculture Infrastructure Fund (AIF) fasal ke baad ke dhanche — godam, silo, pack-house, cold chain, primary processing — ke liye bank loan ki suvidha hai. Ye anudaan (grant) nahi, byaaj chhoot wala loan hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Byaaj chhoot</td><td>₹2 crore tak ke loan par 3% saalana, adhiktam 7 saal tak</td></tr><tr><td>Guarantee</td><td>₹2 crore tak ke loan par credit guarantee, uska shulk sarkar deti hai</td></tr><tr><td>Kaun le sakta hai</td><td>Kisan, FPO, PACS, sahkari samiti, SHG, krishi udyami, start-up</td></tr><tr><td>Aavedan</td><td>agriinfra.dac.gov.in portal se, bank manzoori deta hai</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Parivahan yogya aur labhdayak pariyojana honi chahiye, bank uski jaanch karta hai.</li><li>Loan ki antim tareekh portal par pakki karke hi aage badhein.</li></ul><h3>Dastavej</h3><ul><li>Pariyojana report (DPR) — kaam, jagah, laagat, loan rakam</li><li>Aadhaar aur mobile number</li><li>Bank maange to zameen/KYC ke kagaz</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Portal par mobile/Aadhaar OTP se panjikaran karein.</li><li>Shreni chunein, pariyojana ki jaankari bharkar DPR upload karein.</li><li>Apna bank chunein, aavedan bank ke paas manzoori ke liye jata hai.</li></ol><p><b>Dhyaan dein:</b> Loan wapas karna hota hai, isliye pariyojana ka hisaab pehle samajh lein. Koi aavedan shulk nahi bataya gaya hai, bank ki aam shartein lag sakti hain.</p>",
      en: "<p>The Agriculture Infrastructure Fund (AIF) is a bank-loan facility for post-harvest infrastructure — warehouses, silos, pack-houses, cold chains and primary processing. It is a loan with interest subsidy, not a grant.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Interest subsidy</td><td>3% per year on loans up to ₹2 crore, for up to 7 years</td></tr><tr><td>Guarantee</td><td>Credit guarantee on loans up to ₹2 crore, its fee paid by the government</td></tr><tr><td>Who can apply</td><td>Farmers, FPOs, PACS, co-operative societies, SHGs, agri-entrepreneurs, start-ups</td></tr><tr><td>Application</td><td>Through agriinfra.dac.gov.in portal; the bank sanctions the loan</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>The project must be viable; the bank appraises it.</li><li>Confirm the current application window on the portal before proceeding.</li></ul><h3>Documents</h3><ul><li>Detailed Project Report (DPR) — activity, location, cost, loan amount</li><li>Aadhaar and mobile number</li><li>Land/KYC papers if the bank asks</li></ul><h3>How to apply / proceed</h3><ol><li>Register on the portal with mobile/Aadhaar OTP.</li><li>Choose your category, fill project details and upload the DPR.</li><li>Choose your bank; the application goes to the bank for sanction.</li></ol><p><b>Note:</b> The loan must be repaid, so understand the project economics first. No application fee is stated; normal bank terms may apply.</p>"
    }
  },
  {
    id: "pm-matsya-sampada", category: "kisan", column: "farmer", state: "all", date: "2026-12-23",
    title: { hi: "PM Matsya Sampada Yojana: machhli palan par 40%-60% tak subsidy", en: "PM Matsya Sampada Yojana: 40%-60% subsidy on fish farming" },
    excerpt: { hi: "Machhli palan, talab, biofloc, naav-jaal jaise kaamon par aam shreni ko 40% aur SC/ST/mahila ko 60% tak sarkari sahayata mil sakti hai.", en: "Fish farming, ponds, biofloc, boats and nets can get government assistance up to 40% for general category and 60% for SC/ST/women." },
    tags: ["pm matsya sampada", "pmmsy", "machhli palan", "fisheries subsidy", "biofloc"],
    official: { name: "pmmsy.dof.gov.in", url: "https://pmmsy.dof.gov.in/" },
    body: {
      hi: "<p>Pradhan Mantri Matsya Sampada Yojana (PMMSY) machhli palan aur machhuaaron ke liye hai — talab, hatchery, biofloc, RAS, naav-jaal, cold storage jaise kai kaam isme aate hain. Baaki rakam khud ya bank loan se lagani hoti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Sahayata</td><td>Aam shreni: laagat ka 40% tak, SC/ST/mahila: 60% tak (kendra+rajya milakar)</td></tr><tr><td>Kaun le sakta hai</td><td>Machhuaare, machhli kisan, sahkari samiti, SHG, FPO, udyami</td></tr><tr><td>Aavedan</td><td>Rajya Matsya Vibhag / jila matsya karyalaya ke dwara</td></tr><tr><td>Shulk</td><td>Koi aavedan shulk nahi bataya gaya hai</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Kaam yojana ki manzoor suchi me hona chahiye, har kaam ki unit laagat alag tay hoti hai.</li><li>Aavedan ki taaza khidki jila matsya karyalaya se pakki karein.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar aur bank jaankari</li><li>Pariyojana prastaav (DPR)</li><li>Zameen/paani ke kagaz (kaam ke anusar)</li><li>Jaati praman patra (SC/ST dar ke liye)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Jila matsya karyalaya jakar apne kaam ki yogyata aur unit laagat poochhein.</li><li>Prastaav jama karein, vibhag jaanch karke manzoori deta hai.</li><li>Kaam poora aur satyapan ke baad subsidy milti hai.</li></ol><p><b>Dhyaan dein:</b> Subsidy ke lalach me pehle paisa lagane se pehle likhit manzoori lein. Unit laagat ke aankde rajya ke taaza nirdesh se hi pakke karein.</p>",
      en: "<p>Pradhan Mantri Matsya Sampada Yojana (PMMSY) supports fish farming and fishers — ponds, hatcheries, biofloc, RAS, boats and nets, cold storage and more. The remaining share must come from your own funds or a bank loan.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Assistance</td><td>General category: up to 40% of cost, SC/ST/women: up to 60% (Centre plus State)</td></tr><tr><td>Who can apply</td><td>Fishers, fish farmers, co-operatives, SHGs, FPOs, entrepreneurs</td></tr><tr><td>Application</td><td>Through the State Fisheries Department / district fisheries office</td></tr><tr><td>Fee</td><td>No application fee is stated</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>The activity must be on the approved list; unit cost is fixed separately for each activity.</li><li>Confirm the current application window with the district fisheries office.</li></ul><h3>Documents</h3><ul><li>Aadhaar and bank details</li><li>Project proposal (DPR)</li><li>Land/water papers as per the activity</li><li>Caste certificate for the SC/ST rate</li></ul><h3>How to apply / proceed</h3><ol><li>Visit the district fisheries office and ask about eligibility and unit cost for your activity.</li><li>Submit the proposal; the department appraises and approves it.</li><li>Subsidy is released after completion and verification.</li></ol><p><b>Note:</b> Take written approval before spending money in hope of subsidy. Confirm unit-cost figures from the state's latest guidelines.</p>"
    }
  },
  {
    id: "abha-health-id", category: "documents", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "ABHA Health ID: 14 ank ka muft swasthya khata, card kaise banayein", en: "ABHA Health ID: Free 14-digit health account, how to make the card" },
    excerpt: { hi: "ABHA number se aapki report, parchi aur discharge summary ek jagah jud jate hain. Card muft banta hai, lekin ye bima ya muft ilaaj nahi hai.", en: "An ABHA number links your reports, prescriptions and discharge summaries in one place. The card is free, but it is not insurance or free treatment." },
    tags: ["abha card", "abha health id", "health id", "abdm", "swasthya khata"],
    official: { name: "abha.abdm.gov.in", url: "https://abha.abdm.gov.in" },
    body: {
      hi: "<p>ABHA (Ayushman Bharat Health Account) 14 ank ka muft number hai jisse ABDM se jude aspatal/lab ki report aur parchi aapke khate me jud sakti hain, aur aapki anumati se hi sajha hoti hain. Dhyaan dein — ye Ayushman card (PM-JAY) se alag hai, isse muft ilaaj nahi milta.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Shulk</td><td>Bilkul muft</td></tr><tr><td>Kaun bana sakta hai</td><td>Bharat ka koi bhi niwasi, aayu/aay ki shart nahi</td></tr><tr><td>Labh</td><td>Report ek jagah, Scan and Share se tez OPD panjikaran (jude aspatalon me)</td></tr><tr><td>Zaroori</td><td>Aadhaar se juda mobile number (OTP ke liye)</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Banana apni marzi se hai, koi majboori nahi.</li><li>Driving licence se bhi rasta hai, usme jude kendra par satyapan lag sakta hai.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar number aur usse juda mobile</li><li>Ya driving licence aur chalu mobile number</li></ul><h3>Kaise karein / aavedan</h3><ol><li>abha.abdm.gov.in ya ABHA app kholein, Create ABHA Number chunein.</li><li>Aadhaar ya driving licence chunein, OTP se satyapan karein.</li><li>ABHA address banakar QR wala card download karein.</li></ol><p><b>Dhyaan dein:</b> ABHA banane ke naam par paisa maangne walon se bachein. OTP kisi ke saath sajha na karein.</p>",
      en: "<p>ABHA (Ayushman Bharat Health Account) is a free 14-digit number that links reports and prescriptions from ABDM-enabled hospitals and labs to your account, shared only with your consent. Note — it is different from the Ayushman card (PM-JAY) and does not give free treatment.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Fee</td><td>Completely free</td></tr><tr><td>Who can make it</td><td>Any resident of India, no age or income condition</td></tr><tr><td>Benefit</td><td>Reports in one place, faster OPD registration by Scan and Share at enabled hospitals</td></tr><tr><td>Needed</td><td>Mobile number linked to Aadhaar (for OTP)</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Creating it is voluntary, not compulsory.</li><li>There is also a driving-licence route, which may need verification at an enabled facility.</li></ul><h3>Documents</h3><ul><li>Aadhaar number and its linked mobile</li><li>Or driving licence and a working mobile number</li></ul><h3>How to apply / proceed</h3><ol><li>Open abha.abdm.gov.in or the ABHA app and choose Create ABHA Number.</li><li>Choose Aadhaar or driving licence and verify with OTP.</li><li>Create an ABHA address and download the QR card.</li></ol><p><b>Note:</b> Beware of anyone demanding money to make an ABHA card. Never share your OTP.</p>"
    }
  },
  {
    id: "apaar-id", category: "shiksha", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "APAAR ID: chhatron ki 12 ank ki sthayi pehchan, school se banti hai", en: "APAAR ID: 12-digit permanent student ID, created through school" },
    excerpt: { hi: "APAAR ID me chhatra ki marksheet, degree aur praman patra digital roop me judte hain. Ye school ke dwara banti hai, khud aavedan nahi hota.", en: "APAAR ID digitally links a student's marksheets, degrees and certificates. It is created through the school; students do not apply directly." },
    tags: ["apaar id", "student id", "one nation one student id", "school", "digilocker"],
    official: { name: "apaar.education.gov.in", url: "https://apaar.education.gov.in/" },
    body: {
      hi: "<p>APAAR (Automated Permanent Academic Account Registry) chhatron ki 12 ank ki sthayi pehchan hai — One Nation, One Student ID. Isse marksheet aur praman patra DigiLocker me surakshit rehte hain aur admission/transfer me baar-baar kagaz nahi dena padta.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Kaun pa sakta hai</td><td>UDISE+ se jude school ke chhatra, PEN number zaroori</td></tr><tr><td>Kaise banti hai</td><td>School mata-pita ki anumati lekar UDISE system se banata hai</td></tr><tr><td>Kahan dikhti hai</td><td>Chhatra ke DigiLocker ke Issued Documents me</td></tr><tr><td>Helpline</td><td>18008893511</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>School record me naam Aadhaar wale naam se milna chahiye.</li><li>Naabalig chhatra ke liye mata-pita ki anumati lagti hai.</li></ul><h3>Dastavej</h3><ul><li>PEN (Permanent Education Number)</li><li>Chhatra ka naam, janm tithi, mata-pita ka naam</li><li>Aadhaar number aur mobile number</li></ul><h3>Kaise karein / aavedan</h3><ol><li>School anumati patra de to use bharkar jama karein.</li><li>Naam me galti ho to pehle school record/Aadhaar sudharwayein.</li><li>ID banne ke baad DigiLocker me jaanch lein.</li></ol><p><b>Dhyaan dein:</b> APAAR ID ke naam par koi shulk maange to school se pakka karein. Afwaahon par dhyaan na dein, jaankari school se hi lein.</p>",
      en: "<p>APAAR (Automated Permanent Academic Account Registry) is a 12-digit permanent student ID — One Nation, One Student ID. Marksheets and certificates stay safe in DigiLocker, so papers need not be submitted again and again for admission or transfer.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Who gets it</td><td>Students of UDISE+-covered schools; PEN number is mandatory</td></tr><tr><td>How it is made</td><td>School takes parental consent and generates it through the UDISE system</td></tr><tr><td>Where it appears</td><td>In the student's DigiLocker under Issued Documents</td></tr><tr><td>Helpline</td><td>18008893511</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>The name in school records must match the Aadhaar name.</li><li>Parental consent is needed for minor students.</li></ul><h3>Documents</h3><ul><li>PEN (Permanent Education Number)</li><li>Student name, date of birth, parents' names</li><li>Aadhaar number and mobile number</li></ul><h3>How to apply / proceed</h3><ol><li>Fill and submit the consent form when the school gives it.</li><li>If the name has an error, get school records/Aadhaar corrected first.</li><li>After creation, check the ID in DigiLocker.</li></ol><p><b>Note:</b> If anyone demands a fee for APAAR ID, confirm with the school. Ignore rumours and take information from the school.</p>"
    }
  },
  {
    id: "udid-disability-card", category: "documents", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "UDID Card: divyangjan ke liye rashtriya pehchan card, muft aavedan", en: "UDID Card: National identity card for persons with disabilities, free application" },
    excerpt: { hi: "UDID card poore Bharat me maanya divyang pehchan card hai. Aavedan swavlambancard.gov.in par muft hota hai, 40% ya zyada divyangta benchmark maani jati hai.", en: "The UDID card is a disability identity card valid across India. Application on swavlambancard.gov.in is free; 40% or more disability is the benchmark." },
    tags: ["udid card", "divyang card", "disability certificate", "swavlamban card"],
    official: { name: "swavlambancard.gov.in", url: "https://www.swavlambancard.gov.in/" },
    body: {
      hi: "<p>UDID (Unique Disability ID) card aur divyang praman patra ek hi rashtriya pehchan hai, jisse yojanaon aur suvidhaon ka labh lene me aasani hoti hai. Card se apne aap paisa nahi milta, labh sambandhit yojana ke niyamon se milta hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Shulk</td><td>Bilkul muft</td></tr><tr><td>Kaun aavedan kare</td><td>RPwD Adhiniyam 2016 ki 21 maanya divyangtaon me se koi ho, kisi bhi aayu ke</td></tr><tr><td>Benchmark</td><td>40% ya zyada divyangta par kai labh/aarakshan milte hain</td></tr><tr><td>Card</td><td>e-UDID card online download ho jata hai</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Bachchon ke liye mata-pita/abhibhavak aavedan karte hain.</li><li>Pehle se praman patra na ho to nirdharit chikitsa adhikari jaanch karte hain.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar number</li><li>Haal ki photo aur pata saboot</li><li>Mobile number, signature/angootha nishan</li><li>Purana divyang praman patra (ho to)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>swavlambancard.gov.in par Apply for Disability Certificate and UDID Card chunein.</li><li>Mobile/Aadhaar OTP se panjikaran karke jaankari aur dastavej bharein.</li><li>Zaroorat ho to jila aspatal/nirdharit adhikari ke paas chikitsa jaanch ke liye jayein.</li><li>Sthiti dekhkar e-card download karein.</li></ol><p><b>Dhyaan dein:</b> Samay har rajya me alag lag sakta hai. Card banwane ke naam par paisa maangne walon se bachein, aavedan muft hai.</p>",
      en: "<p>The UDID (Unique Disability ID) card and disability certificate form one national identity that makes it easier to claim scheme benefits and concessions. The card itself gives no cash; benefits follow each scheme's rules.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Fee</td><td>Completely free</td></tr><tr><td>Who can apply</td><td>Persons with any of the 21 disabilities recognised under the RPwD Act 2016, any age</td></tr><tr><td>Benchmark</td><td>40% or more disability qualifies for many benefits and reservations</td></tr><tr><td>Card</td><td>The e-UDID card can be downloaded online</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Parents or guardians apply for children.</li><li>If there is no existing certificate, the designated medical authority assesses the person.</li></ul><h3>Documents</h3><ul><li>Aadhaar number</li><li>Recent photograph and address proof</li><li>Mobile number, signature or thumb impression</li><li>Existing disability certificate, if any</li></ul><h3>How to apply / proceed</h3><ol><li>On swavlambancard.gov.in choose Apply for Disability Certificate and UDID Card.</li><li>Register with mobile/Aadhaar OTP and fill details and documents.</li><li>Attend medical assessment at the district hospital/designated authority if required.</li><li>Track status and download the e-card.</li></ol><p><b>Note:</b> Processing time varies by state. Beware of anyone demanding money for the card; application is free.</p>"
    }
  },
  {
    id: "up-bhulekh-khatauni", category: "documents", column: "govt", state: "up", date: "2026-12-23",
    title: { hi: "UP Bhulekh Khatauni: ghar baithe muft dekhein, pramanit prati kaise lein", en: "UP Bhulekh Khatauni: View free from home, how to get a certified copy" },
    excerpt: { hi: "upbhulekh.gov.in par bina login khatauni ki nakal muft dekhi ja sakti hai. Bank/court ke liye pramanit prati online bhugtan ya tehsil/CSC se milti hai.", en: "On upbhulekh.gov.in you can view the khatauni copy free without login. For bank or court use, get a certified copy by online payment or from tehsil/CSC." },
    tags: ["up bhulekh", "khatauni", "khasra", "zameen record", "up"],
    official: { name: "upbhulekh.gov.in", url: "https://upbhulekh.gov.in" },
    body: {
      hi: "<p>Uttar Pradesh ke bhumi record (khatauni/adhikar abhilekh) Rajswa Parishad ke portal upbhulekh.gov.in par online dekhe ja sakte hain. Muft wali prati apraamanit hoti hai — jaanch ke liye theek hai, lekin bank, registry ya court me pramanit prati lagti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Muft nakal</td><td>Bina login, apraamanit prati</td></tr><tr><td>Pramanit prati</td><td>Portal par online bhugtan, ya tehsil/CSC/Lokvani kendra se</td></tr><tr><td>Khoj</td><td>Jila, tehsil, gaon chunein, fir khasra/gata, khata number ya khatedar ke naam se</td></tr><tr><td>Sudhaar</td><td>Naam/hisse ka sudhaar portal se nahi hota, tehsil/Lekhpal se hota hai</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Koi bhi vyakti khatauni dekh sakta hai, login zaroori nahi.</li><li>Pramanit prati ka shulk bhugtan ke samay portal par dikhta hai, wahi pakka maanein.</li></ul><h3>Dastavej</h3><ul><li>Dekhne ke liye koi dastavej nahi</li><li>Gaon, khasra/gata ya khata number ki jaankari</li></ul><h3>Kaise karein / aavedan</h3><ol><li>upbhulekh.gov.in kholkar khatauni ki nakal dekhein wala vikalp chunein.</li><li>Captcha bharkar jila, tehsil aur gaon chunein.</li><li>Khasra/khata/naam se khojkar uddharan dekhein aur print karein.</li><li>Pramanit prati chahiye to online bhugtan wala vikalp chunein.</li></ol><p><b>Dhyaan dein:</b> Zameen kharidne se pehle sirf khatauni par bharosa na karein, registry aur kabze ki jaanch bhi karein. Nakli website par bhugtan na karein.</p>",
      en: "<p>Uttar Pradesh land records (khatauni) can be seen online on the Board of Revenue portal upbhulekh.gov.in. The free copy is uncertified — fine for checking, but bank, registry or court work needs a certified copy.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Free copy</td><td>Without login, uncertified copy</td></tr><tr><td>Certified copy</td><td>Online payment on the portal, or from tehsil/CSC/Lokvani centre</td></tr><tr><td>Search</td><td>Select district, tehsil, village, then search by khasra/gata, khata number or owner name</td></tr><tr><td>Correction</td><td>Name/share correction is not done on the portal; it goes through tehsil/Lekhpal</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Anyone can view the khatauni; no login is needed.</li><li>The certified-copy fee is shown on the portal at payment; treat that as final.</li></ul><h3>Documents</h3><ul><li>No documents needed to view</li><li>Village, khasra/gata or khata number details</li></ul><h3>How to apply / proceed</h3><ol><li>Open upbhulekh.gov.in and choose the khatauni copy option.</li><li>Fill the captcha and select district, tehsil and village.</li><li>Search by khasra/khata/name, view the extract and print it.</li><li>For a certified copy, choose the online payment option.</li></ol><p><b>Note:</b> Before buying land, do not rely only on the khatauni; also verify registry and possession. Never pay on a fake website.</p>"
    }
  },
  {
    id: "nps-pension", category: "finance", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "NPS Pension: budhape ke liye bazaar-juda bachat, ₹250 se khata shuru", en: "NPS Pension: Market-linked retirement saving, account from ₹250" },
    excerpt: { hi: "National Pension System me 18-85 saal ke Bharatiya khata khol sakte hain. Tier-I khata ₹250 se khulta hai, return bazaar par nirbhar hai, guarantee nahi.", en: "In the National Pension System, Indians aged 18-85 can open an account. Tier-I opens with ₹250; returns depend on the market and are not guaranteed." },
    tags: ["nps", "national pension system", "pension", "retirement", "pran"],
    official: { name: "npscra.nsdl.co.in", url: "https://npscra.nsdl.co.in" },
    body: {
      hi: "<p>NPS PFRDA ke niyaman me chalne wali swaichhik pension bachat hai. Paisa share aur bond bazaar me lagta hai, isliye return tay nahi hota. Ye Atal Pension se alag hai — wahan pension tay hoti hai, yahan bazaar ke hisaab se badhti-ghatti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Aayu</td><td>18-85 saal (Bharatiya niwasi, NRI aur OCI)</td></tr><tr><td>Tier-I</td><td>Mukhya pension khata, ₹250 se khulta hai, saal me kam se kam ₹1,000</td></tr><tr><td>Tier-II</td><td>Vaikalpik bachat khata, ₹1,000 se khulta hai, Tier-I hona zaroori</td></tr><tr><td>Tax labh</td><td>Purane tax niyam me 80CCD ke tahat chhoot, naye niyam me aam taur par nahi (niyam dekhein)</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>KYC poora karna hota hai, PRAN number milta hai.</li><li>Tier-I se paisa nikaalne ke niyam sakht hain, ye lambi avadhi ki bachat hai.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar aur PAN</li><li>Bank khata jaankari</li><li>Photo aur signature</li></ul><h3>Kaise karein / aavedan</h3><ol><li>eNPS portal ya bank/post office se khata kholein.</li><li>Apni jokhim kshamata ke hisaab se nivesh vikalp chunein.</li><li>Har saal kam se kam ₹1,000 jama karke khata sakriya rakhein.</li></ol><p><b>Dhyaan dein:</b> Koi agent tay return ka vaada kare to savdhaan rahein, NPS me guarantee nahi hoti. Niyam PFRDA ki website par pakke karein.</p>",
      en: "<p>NPS is a voluntary pension saving regulated by PFRDA. Money is invested in equity and bond markets, so returns are not fixed. It differs from Atal Pension, where the pension is fixed; here it moves with the market.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Age</td><td>18-85 years (Indian residents, NRIs and OCIs)</td></tr><tr><td>Tier-I</td><td>Main pension account, opens with ₹250, minimum ₹1,000 a year</td></tr><tr><td>Tier-II</td><td>Optional savings account, opens with ₹1,000, Tier-I required</td></tr><tr><td>Tax benefit</td><td>Deduction under 80CCD in the old tax regime, generally not in the new regime (check rules)</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>KYC must be completed and a PRAN number is issued.</li><li>Tier-I withdrawal rules are strict; this is long-term saving.</li></ul><h3>Documents</h3><ul><li>Aadhaar and PAN</li><li>Bank account details</li><li>Photograph and signature</li></ul><h3>How to apply / proceed</h3><ol><li>Open the account through the eNPS portal or a bank/post office.</li><li>Choose the investment option as per your risk capacity.</li><li>Deposit at least ₹1,000 every year to keep the account active.</li></ol><p><b>Note:</b> Beware of agents promising fixed returns; NPS has no guarantee. Confirm rules on the PFRDA website.</p>"
    }
  },
  {
    id: "mahila-samman-savings", category: "finance", column: "women", state: "all", date: "2026-12-23",
    title: { hi: "Mahila Samman Savings Certificate: naya khata band, purane khate ki jaankari", en: "Mahila Samman Savings Certificate: New accounts closed, details for existing holders" },
    excerpt: { hi: "Mahila Samman yojana me naya khata 31 March 2025 ke baad band hai. Purane khate par 7.5% byaaj milta hai aur 2 saal me paripakv hota hai.", en: "New Mahila Samman accounts closed after 31 March 2025. Existing accounts earn 7.5% interest and mature in 2 years." },
    tags: ["mahila samman savings", "mssc", "post office", "mahila bachat", "7.5 byaaj"],
    official: { name: "indiapost.gov.in", url: "https://www.indiapost.gov.in" },
    body: {
      hi: "<p>Mahila Samman Savings Certificate mahilaon aur ladkiyon ke liye post office/bank ki bachat yojana thi. Isme jama ki antim tareekh 31 March 2025 thi aur December 2026 tak naye khate ki koi ghoshna nahi hui hai — isliye naya khata khulwane ke naam par kisi ko paisa na dein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Sthiti</td><td>Naya khata band, purane khate paripakvta tak chalte hain</td></tr><tr><td>Byaaj</td><td>7.5% saalana, timahi chakravriddhi</td></tr><tr><td>Avadhi</td><td>Jama se 2 saal</td></tr><tr><td>Jama seema</td><td>₹1,000 se ₹2,00,000 tak thi</td></tr><tr><td>Aanshik nikasi</td><td>1 saal baad yogya rakam ka 40% tak ek baar</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Khata mahila ya naabalig ladki (abhibhavak ke dwara) ke naam par tha.</li><li>Byaaj par tax lagta hai, jama par alag se tax chhoot nahi thi.</li></ul><h3>Dastavej</h3><ul><li>Khata passbook/praman patra</li><li>Pehchan patra (paripakvta par)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Paripakvta ki tareekh passbook par dekhein, aakhri khate 31 March 2027 tak paripakv honge.</li><li>Paripakvta par usi post office/bank se rakam lein jahan khata hai.</li><li>Nayi bachat ke liye Sukanya Samriddhi/PPF jaise khule vikalp official jaankari se chunein.</li></ol><p><b>Dhyaan dein:</b> Agar sarkar yojana dobara kholegi to ghoshna aadhikarik roop se hogi. Tab tak naya khata kholne ka daava karne walon se bachein.</p>",
      en: "<p>Mahila Samman Savings Certificate was a post office/bank savings scheme for women and girls. Deposits closed on 31 March 2025 and no reopening had been announced by December 2026 — so do not pay anyone promising a new account.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Status</td><td>New accounts closed; existing accounts run till maturity</td></tr><tr><td>Interest</td><td>7.5% per year, compounded quarterly</td></tr><tr><td>Tenure</td><td>2 years from deposit</td></tr><tr><td>Deposit limit</td><td>Was ₹1,000 to ₹2,00,000</td></tr><tr><td>Partial withdrawal</td><td>Up to 40% of eligible balance once after 1 year</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Accounts were in the name of a woman or minor girl (through guardian).</li><li>Interest is taxable; there was no separate tax deduction on deposits.</li></ul><h3>Documents</h3><ul><li>Account passbook/certificate</li><li>ID proof at maturity</li></ul><h3>How to apply / proceed</h3><ol><li>Check the maturity date on the passbook; the last accounts mature by 31 March 2027.</li><li>Claim the amount at maturity from the same post office/bank.</li><li>For new saving, choose open options like Sukanya Samriddhi/PPF from official information.</li></ol><p><b>Note:</b> If the government reopens the scheme, it will be announced officially. Till then, beware of anyone claiming to open a new account.</p>"
    }
  },
  {
    id: "cibil-score-free-check", category: "finance", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "CIBIL Score Muft Check: saal me ek baar poori report bilkul muft", en: "Free CIBIL Score Check: Full report free once a year" },
    excerpt: { hi: "RBI ke niyam se har credit bureau saal me ek baar muft poori credit report aur score deta hai. Chaar bureau se saal me chaar muft report mil sakti hain.", en: "Under RBI rules, every credit bureau gives one free full credit report with score each year. From four bureaus you can get four free reports a year." },
    tags: ["cibil score", "credit score free", "credit report", "loan", "rbi"],
    official: { name: "cibil.com", url: "https://www.cibil.com/freecibilscore" },
    body: {
      hi: "<p>Credit score 300 se 900 ke beech ka ank hai jo batata hai ki aap loan/kist samay par chukate hain ya nahi. RBI ke nirdesh se TransUnion CIBIL, Experian, Equifax aur CRIF — chaaron bureau ko har calendar saal me ek muft poori report (score sahit) deni hoti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Muft report</td><td>Har bureau se saal me ek baar, kul chaar</td></tr><tr><td>Score seema</td><td>300-900, zyada ank behtar</td></tr><tr><td>CIBIL rasta</td><td>cibil.com/freecibilscore par panjikaran karke</td></tr><tr><td>Dhyaan dein</td><td>App me dikhne wala muft score, bureau ki poori muft report se alag hai</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Jiska credit itihaas bureau ke paas hai, wahi muft report pa sakta hai.</li><li>Pehchan satyapan ke baad report online milti hai.</li></ul><h3>Dastavej</h3><ul><li>Naam, janm tithi aur PAN</li><li>Mobile number aur email</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Sirf bureau ki aadhikarik website kholein, jaise cibil.com/freecibilscore.</li><li>Panjikaran karke pehchan satyapan poora karein.</li><li>Score ke saath poori report padhein — galat loan/khata dikhe to bureau me vivaad (dispute) karein.</li></ol><p><b>Dhyaan dein:</b> Muft report ke naam par paisa maangne walon aur anjaan link se bachein. Score sudharne ka koi shortcut nahi, kist samay par bharein.</p>",
      en: "<p>A credit score between 300 and 900 shows whether you repay loans and instalments on time. Under RBI directions, all four bureaus — TransUnion CIBIL, Experian, Equifax and CRIF — must give one free full report (with score) every calendar year.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Free report</td><td>Once a year from each bureau, four in total</td></tr><tr><td>Score range</td><td>300-900, higher is better</td></tr><tr><td>CIBIL route</td><td>Register on cibil.com/freecibilscore</td></tr><tr><td>Note</td><td>A free score shown in an app is not the same as the bureau's free full report</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Only those whose credit history is with the bureau can get the free report.</li><li>The report is given online after identity authentication.</li></ul><h3>Documents</h3><ul><li>Name, date of birth and PAN</li><li>Mobile number and email</li></ul><h3>How to apply / proceed</h3><ol><li>Open only the bureau's official website, such as cibil.com/freecibilscore.</li><li>Register and complete identity authentication.</li><li>Read the full report with the score — if a wrong loan/account appears, raise a dispute with the bureau.</li></ol><p><b>Note:</b> Beware of anyone demanding money for the free report and of unknown links. There is no shortcut to improve the score; pay instalments on time.</p>"
    }
  },
  {
    id: "jnvst-navodaya-admission", category: "shiksha", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "Navodaya Vidyalaya Admission (JNVST): kaksha 6 me muft padhai, pariksha jaankari", en: "Navodaya Vidyalaya Admission (JNVST): Free study from Class 6, exam details" },
    excerpt: { hi: "Jawahar Navodaya Vidyalaya me kaksha 6 me pravesh JNVST pariksha se hota hai. Form muft hai, padhai, rehna-khana aur kitabein muft milti hain.", en: "Admission to Class 6 in Jawahar Navodaya Vidyalaya is through the JNVST exam. The form is free, and education, boarding and books are free." },
    tags: ["jnvst", "navodaya admission", "kaksha 6", "muft padhai", "jawahar navodaya"],
    official: { name: "navodaya.gov.in", url: "https://navodaya.gov.in" },
    body: {
      hi: "<p>Jawahar Navodaya Vidyalaya har jile me kendra sarkar ka awasiya vidyalaya hai. Kaksha 6 me pravesh ke liye JNVST pariksha hoti hai aur bachcha apne niwas wale jile ke vidyalaya ke liye aavedan karta hai. December 2026 me chalu cycle ka form band ho chuka tha, agle cycle ki jaankari navodaya.gov.in par aayegi.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Form shulk</td><td>Bilkul muft</td></tr><tr><td>Yogyata</td><td>Kaksha 5 me padh raha bachcha, kaksha 3, 4, 5 poori padhi ho (cycle ke niyam dekhein)</td></tr><tr><td>Pariksha</td><td>80 prashn, 100 ank, 2 ghante, nakaratmak ank nahi</td></tr><tr><td>Aarakshan</td><td>Kam se kam 75% seat grameen bachchon ke liye, kam se kam ek-tihaai ladkiyon ke liye</td></tr><tr><td>Suvidha</td><td>Padhai, rehna-khana, uniform aur kitabein muft (kaksha 9-12 me kuch yogdaan ke niyam hain)</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Bachcha usi jile ka niwasi ho jiske vidyalaya ke liye aavedan hai.</li><li>JNVST me sirf ek baar baith sakte hain, aayu seema har cycle ke prospectus me hoti hai.</li></ul><h3>Dastavej</h3><ul><li>Bachche ki photo aur janm praman</li><li>School ka praman patra (kaksha 3-5 ki padhai)</li><li>Niwas aur shreni praman patra (chayan ke baad)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Vigyapan aane par form navodaya.gov.in se muft bharein.</li><li>Admit card download karke pariksha dein.</li><li>Chayan ke baad dastavej jaanch par pravesh pakka hota hai.</li></ol><p><b>Dhyaan dein:</b> Pravesh sirf pariksha aur merit se hota hai, paisa dekar seat ka daava karne walon se bachein. Aayu aur tareekh har cycle me badalti hain.</p>",
      en: "<p>Jawahar Navodaya Vidyalaya is a central government residential school in each district. Admission to Class 6 is through the JNVST exam, and the child applies for the school of the home district. The current cycle's form had closed by December 2026; the next cycle will be announced on navodaya.gov.in.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Form fee</td><td>Completely free</td></tr><tr><td>Eligibility</td><td>Child studying in Class 5, having completed Classes 3, 4 and 5 (see cycle rules)</td></tr><tr><td>Exam</td><td>80 questions, 100 marks, 2 hours, no negative marking</td></tr><tr><td>Reservation</td><td>At least 75% seats for rural children, at least one-third for girls</td></tr><tr><td>Facilities</td><td>Education, boarding, uniform and books free (some contribution rules in Classes 9-12)</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>The child must be a resident of the district applied for.</li><li>A candidate can appear in JNVST only once; the age limit is given in each cycle's prospectus.</li></ul><h3>Documents</h3><ul><li>Child's photograph and birth proof</li><li>School certificate (Classes 3-5 study)</li><li>Residence and category certificates after selection</li></ul><h3>How to apply / proceed</h3><ol><li>When the notification comes, fill the free form on navodaya.gov.in.</li><li>Download the admit card and take the exam.</li><li>After selection, admission is confirmed on document verification.</li></ol><p><b>Note:</b> Admission is only by exam and merit; beware of anyone promising a seat for money. Age limits and dates change each cycle.</p>"
    }
  },
  {
    id: "vidya-lakshmi-education-loan", category: "shiksha", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "Vidya Lakshmi / PM-Vidyalaxmi: padhai ke liye bina guarantee education loan", en: "Vidya Lakshmi / PM-Vidyalaxmi: Education loan without guarantor" },
    excerpt: { hi: "Vidya Lakshmi portal se ek form bhar kar teen bankon tak education loan ke liye aavedan hota hai. PM-Vidyalaxmi me chune hue sansthanon ke chhatron ko bina collateral loan milta hai.", en: "On the Vidya Lakshmi portal, one form lets you apply for an education loan to up to three banks. Under PM-Vidyalaxmi, students of selected institutions get collateral-free loans." },
    tags: ["vidya lakshmi", "education loan", "pm vidyalaxmi", "padhai loan", "student loan"],
    official: { name: "vidyalakshmi.co.in", url: "https://www.vidyalakshmi.co.in" },
    body: {
      hi: "<p>Vidya Lakshmi portal bankon ke education loan aur sarkari chhatravritti ki jaankari ek jagah deta hai — ek saajha form (CELAF) bharkar adhiktam teen bank/yojanaon me aavedan hota hai, loan bank deta hai. Isse alag PM-Vidyalaxmi yojana chune hue gunvatta sansthanon me merit par pravesh paane wale chhatron ke liye hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>PM-Vidyalaxmi loan</td><td>Rakam ki koi upari seema nahi, fees aur kharch ke hisaab se; bina collateral aur bina guarantor</td></tr><tr><td>Guarantee</td><td>₹7.5 lakh tak ke loan par sarkar ki 75% credit guarantee</td></tr><tr><td>Byaaj chhoot</td><td>Parivar aay ₹8 lakh tak ho to ₹10 lakh tak ke loan par 3% byaaj chhoot (moratorium avadhi me)</td></tr><tr><td>Wapsi</td><td>Moratorium ke baad adhiktam 15 saal tak</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>PM-Vidyalaxmi ke liye sansthan chuni hui suchi me hona chahiye, suchi portal par jaanchein.</li><li>Aam education loan ki shartein har bank ki alag hoti hain.</li></ul><h3>Dastavej</h3><ul><li>Pravesh patra aur fees ki jaankari</li><li>Pehchan, pata aur aay praman patra</li><li>Bank maange to anya dastavej</li></ul><h3>Kaise karein / aavedan</h3><ol><li>vidyalakshmi.co.in par panjikaran karke CELAF form bharein.</li><li>Teen tak bank/yojana chunein, aavedan bank ke paas jata hai.</li><li>PM-Vidyalaxmi ke liye uske aadhikarik portal par sansthan jaanchkar aavedan karein.</li></ol><p><b>Dhyaan dein:</b> Loan wapas karna hota hai, byaaj aur kul wapsi pehle samajh lein. Loan dilane ke naam par advance paisa na dein.</p>",
      en: "<p>The Vidya Lakshmi portal brings bank education loans and government scholarships to one place — one common form (CELAF) applies to up to three banks/schemes, and the bank gives the loan. Separately, PM-Vidyalaxmi is for students admitted on merit to selected quality institutions.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>PM-Vidyalaxmi loan</td><td>No upper limit, based on fees and expenses; collateral-free and guarantor-free</td></tr><tr><td>Guarantee</td><td>75% government credit guarantee on loans up to ₹7.5 lakh</td></tr><tr><td>Interest subsidy</td><td>3% interest subvention on loans up to ₹10 lakh if family income is up to ₹8 lakh (during moratorium)</td></tr><tr><td>Repayment</td><td>Up to 15 years after the moratorium</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>For PM-Vidyalaxmi the institution must be on the selected list; check it on the portal.</li><li>Normal education loan terms differ by bank.</li></ul><h3>Documents</h3><ul><li>Admission letter and fee details</li><li>ID, address and income proof</li><li>Other documents if the bank asks</li></ul><h3>How to apply / proceed</h3><ol><li>Register on vidyalakshmi.co.in and fill the CELAF form.</li><li>Choose up to three banks/schemes; the application goes to the bank.</li><li>For PM-Vidyalaxmi, check your institution on its official portal and apply there.</li></ol><p><b>Note:</b> The loan must be repaid; understand interest and total repayment first. Never pay advance money for a loan.</p>"
    }
  },
  {
    id: "pm-yasasvi-scholarship", category: "shiksha", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "PM YASASVI Scholarship: OBC/EBC/DNT chhatron ke liye chhatravritti", en: "PM YASASVI Scholarship: Scholarship for OBC/EBC/DNT students" },
    excerpt: { hi: "PM YASASVI me OBC, EBC aur DNT chhatron ko school aur college star par chhatravritti milti hai. Parivar ki saalana aay ₹2.5 lakh tak honi chahiye.", en: "PM YASASVI gives scholarships to OBC, EBC and DNT students at school and college level. Family annual income must be up to ₹2.5 lakh." },
    tags: ["pm yasasvi", "scholarship", "obc scholarship", "chhatravritti", "nsp"],
    official: { name: "scholarships.gov.in", url: "https://scholarships.gov.in" },
    body: {
      hi: "<p>PM YASASVI (Young Achievers Scholarship Award Scheme for Vibrant India) Samajik Nyaya Mantralaya ki yojana hai jisme Pre-Matric, Post-Matric, Top Class School aur Top Class College jaise hisse hain. Aavedan aam taur par National Scholarship Portal se hota hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Kaun pa sakta hai</td><td>OBC, EBC aur DNT shreni ke chhatra, parivar aay ₹2.5 lakh saalana tak</td></tr><tr><td>Top Class School</td><td>Kaksha 9-10: ₹75,000 saalana tak, kaksha 11-12: ₹1,25,000 saalana tak (chune hue schoolon me)</td></tr><tr><td>Top Class College</td><td>Fees aur anya shulk, rehne ke liye ₹3,000 mahina, kitabon ke liye ₹5,000 saalana (seemaon ke saath)</td></tr><tr><td>Aavedan</td><td>scholarships.gov.in (NSP) par, antim tareekh portal par dekhein</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>School/college yojana ki sharton me aana chahiye, Top Class ke liye chune hue sansthan hote hain.</li><li>Pre-Matric/Post-Matric hisse rajyon ke dwara chalte hain, rakam taaza nirdesh se pakki karein.</li></ul><h3>Dastavej</h3><ul><li>Jaati praman patra</li><li>Aay praman patra</li><li>Marksheet aur bank khata jaankari</li><li>School/college ka praman</li></ul><h3>Kaise karein / aavedan</h3><ol><li>NSP par OTR karke sahi yojana chunein.</li><li>Dastavej upload karke sansthan se satyapan karwayein.</li><li>Sthiti NSP par dekhte rahein, galti sudhaar ka samay na chhookein.</li></ol><p><b>Dhyaan dein:</b> Antim tareekh har saal badalti hai, sirf NSP par dikhne wali tareekh maanein. Scholarship ke naam par kisi ko paisa na dein.</p>",
      en: "<p>PM YASASVI (Young Achievers Scholarship Award Scheme for Vibrant India) is a Social Justice Ministry scheme with Pre-Matric, Post-Matric, Top Class School and Top Class College components. Applications are generally through the National Scholarship Portal.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Who can get it</td><td>OBC, EBC and DNT students, family income up to ₹2.5 lakh a year</td></tr><tr><td>Top Class School</td><td>Classes 9-10: up to ₹75,000 a year, Classes 11-12: up to ₹1,25,000 a year (in identified schools)</td></tr><tr><td>Top Class College</td><td>Tuition and other charges, ₹3,000 a month for living, ₹5,000 a year for books (with ceilings)</td></tr><tr><td>Application</td><td>On scholarships.gov.in (NSP); check the last date on the portal</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>The school/college must meet scheme conditions; Top Class is for identified institutions.</li><li>Pre-Matric/Post-Matric components run through states; confirm amounts from the latest guidelines.</li></ul><h3>Documents</h3><ul><li>Caste certificate</li><li>Income certificate</li><li>Marksheet and bank account details</li><li>School/college certificate</li></ul><h3>How to apply / proceed</h3><ol><li>Complete OTR on NSP and choose the correct scheme.</li><li>Upload documents and get institute verification done.</li><li>Keep checking status on NSP so correction windows are not missed.</li></ol><p><b>Note:</b> The last date changes every year; trust only the date shown on NSP. Never pay anyone for a scholarship.</p>"
    }
  },
  {
    id: "jal-jeevan-mission", category: "yojana", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "Jal Jeevan Mission: har grameen ghar me nal se paani, kaise milega", en: "Jal Jeevan Mission: Tap water in every rural home, how to get it" },
    excerpt: { hi: "Jal Jeevan Mission me har grameen parivar ko ghar par nal connection se roz prati vyakti kam se kam 55 litre saaf paani dene ka lakshya hai.", en: "Jal Jeevan Mission aims to give every rural household a tap connection with at least 55 litres of safe water per person per day." },
    tags: ["jal jeevan mission", "har ghar jal", "nal ka paani", "grameen paani"],
    official: { name: "jaljeevanmission.gov.in", url: "https://jaljeevanmission.gov.in" },
    body: {
      hi: "<p>Jal Jeevan Mission ke tahat gaon ke har ghar me nal connection (FHTC) diya jata hai. Ye nakad rakam ki yojana nahi hai — connection aur paani ki vyavastha gaon star par banti hai, aur dekh-rekh ke liye panchayat mahina shulk tay kar sakti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Labh</td><td>Ghar par nal connection, prati vyakti roz kam se kam 55 litre paani</td></tr><tr><td>Kharch</td><td>Kendra-rajya sajha kharch, gaon ka samudaay yogdaan 5%-10% tak (shram/vastu/nakad)</td></tr><tr><td>Mahina shulk</td><td>Dekh-rekh ke liye gram panchayat/VWSC tay karti hai, jagah ke hisaab se alag</td></tr><tr><td>Aavedan</td><td>Koi rashtriya online form nahi, gram panchayat/VWSC se sampark karein</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Grameen kshetra ke parivar iske dayre me aate hain.</li><li>Garib, divyang, vidhva aadi ko samudaay yogdaan me chhoot mil sakti hai, panchayat se poochhein.</li></ul><h3>Dastavej</h3><ul><li>Ghar/parivar ki jaankari panchayat record me</li><li>Aadhaar/ration card (panchayat maange to)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Apne ghar ka naam gaon ki yojana (Village Action Plan) me hai ya nahi, panchayat/VWSC se jaanchein.</li><li>Naam na ho to panchayat me likhit me dein.</li><li>Connection ke baad paani ki gunvatta aur shulk ki jaankari panchayat se lein.</li></ol><p><b>Dhyaan dein:</b> Ise bilkul muft na samjhein — samudaay yogdaan aur dekh-rekh shulk lag sakta hai. Connection ke naam par niji vyakti ko paisa na dein.</p>",
      en: "<p>Under Jal Jeevan Mission, every village household gets a tap connection (FHTC). It is not a cash scheme — the connection and water system are built at village level, and the panchayat may fix a monthly charge for maintenance.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Benefit</td><td>Household tap connection, at least 55 litres per person per day</td></tr><tr><td>Cost</td><td>Centre-State shared cost, village community contribution 5%-10% (labour/kind/cash)</td></tr><tr><td>Monthly charge</td><td>Fixed by Gram Panchayat/VWSC for maintenance, varies by place</td></tr><tr><td>Application</td><td>No national online form; contact the Gram Panchayat/VWSC</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Rural households are covered.</li><li>Poor, divyang and widow households may be exempted from community contribution; ask the panchayat.</li></ul><h3>Documents</h3><ul><li>Household details in panchayat records</li><li>Aadhaar/ration card if the panchayat asks</li></ul><h3>How to apply / proceed</h3><ol><li>Check with the panchayat/VWSC whether your household is in the Village Action Plan.</li><li>If not, give it in writing to the panchayat.</li><li>After connection, take water-quality and charge details from the panchayat.</li></ol><p><b>Note:</b> Do not treat it as completely free — community contribution and maintenance charges may apply. Do not pay private persons for a connection.</p>"
    }
  },
  {
    id: "swachh-bharat-shauchalay", category: "yojana", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "Swachh Bharat Shauchalay: grameen parivar ko ₹12,000 tak ki sahayata", en: "Swachh Bharat Toilet: Assistance up to ₹12,000 for rural households" },
    excerpt: { hi: "Grameen kshetra me shauchalay banane par patra parivar ko ₹12,000 tak ki protsahan rakam DBT se milti hai. Aavedan gram panchayat/block se hota hai.", en: "Eligible rural households get incentive up to ₹12,000 by DBT for building a toilet. Apply through the Gram Panchayat or block office." },
    tags: ["swachh bharat", "shauchalay subsidy", "toilet yojana", "sbm gramin"],
    official: { name: "sbm.gov.in", url: "https://sbm.gov.in" },
    body: {
      hi: "<p>Swachh Bharat Mission (Grameen) me jinke ghar shauchalay nahi hai, un patra parivaron ko ek shauchalay banane par ₹12,000 tak ki protsahan rakam milti hai. Ye grameen yojana hai, shahar ke niyam alag hote hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Rakam</td><td>₹12,000 tak, satyapan ke baad DBT se</td></tr><tr><td>Pehle patra</td><td>BPL parivar, fir SC/ST, divyang, bhoomiheen mazdoor, chhote/seemant kisan, mahila-mukhiya parivar (APL me)</td></tr><tr><td>Shart</td><td>Ghar me pehle se shauchalay na ho</td></tr><tr><td>Aavedan</td><td>Gram panchayat/block karyalaya, ya sbm.gov.in par nagrik panjikaran</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Chayan gram sabha me pehchan aur block/jila manzoori se hota hai.</li><li>Rajya apne kharch se atirikt rakam de sakta hai, sthaniya jaankari lein.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar aur bank khata jaankari</li><li>Ration card/parivar pehchan</li><li>Shreni saboot (lagu ho to)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Gram panchayat me naam darj karwayein ya sbm.gov.in par mobile OTP se panjikaran karein.</li><li>Manzoori ke baad shauchalay banayein, geo-tagging aur satyapan hota hai.</li><li>Satyapan ke baad rakam bank khate me aati hai.</li></ol><p><b>Dhyaan dein:</b> Panjikaran ka matlab manzoori nahi hai. Manzoori se pehle kharch karne par rakam ruk sakti hai, pehle panchayat se pakka karein.</p>",
      en: "<p>Under Swachh Bharat Mission (Grameen), eligible households without a toilet get incentive up to ₹12,000 for building one toilet. This is the rural scheme; urban rules are separate.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Amount</td><td>Up to ₹12,000 by DBT after verification</td></tr><tr><td>Priority</td><td>BPL households, then SC/ST, divyang, landless labourers, small/marginal farmers, women-headed households (among APL)</td></tr><tr><td>Condition</td><td>The household must not already have a toilet</td></tr><tr><td>Application</td><td>Gram Panchayat/block office, or citizen registration on sbm.gov.in</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>Selection is by identification in Gram Sabha and block/district approval.</li><li>States may add extra amount from their own funds; check locally.</li></ul><h3>Documents</h3><ul><li>Aadhaar and bank account details</li><li>Ration card/household identity</li><li>Category proof, if applicable</li></ul><h3>How to apply / proceed</h3><ol><li>Get your name recorded at the Gram Panchayat or register on sbm.gov.in with mobile OTP.</li><li>Build the toilet after approval; geo-tagging and verification follow.</li><li>After verification, the amount reaches the bank account.</li></ol><p><b>Note:</b> Registration does not mean approval. Spending before approval may block the amount, so confirm with the panchayat first.</p>"
    }
  },
  {
    id: "one-nation-one-ration-card", category: "yojana", column: "govt", state: "all", date: "2026-12-23",
    title: { hi: "One Nation One Ration Card: desh me kahin bhi ration, kaise kaam karta hai", en: "One Nation One Ration Card: Ration anywhere in India, how it works" },
    excerpt: { hi: "NFSA ration card wala parivar desh ki kisi bhi ePoS wali sarkari dukaan se apna ration le sakta hai. Alag se koi panjikaran ya shulk nahi hai.", en: "NFSA ration card holders can lift their ration from any ePoS fair price shop anywhere in India. There is no separate registration or fee." },
    tags: ["one nation one ration card", "onorc", "ration card portability", "nfsa", "mera ration"],
    official: { name: "nfsa.gov.in", url: "https://nfsa.gov.in" },
    body: {
      hi: "<p>One Nation One Ration Card (ONORC) se pravasi mazdoor aur parivar dusre rajya me rehte hue bhi apna ration le sakte hain, aur ghar par bache sadasya baaki ration wahi se le sakte hain. Naya card banwane ki zaroorat nahi padti.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tbody><tr><td>Kaun le sakta hai</td><td>NFSA ke Antyodaya (AAY) aur Prathmikta (PHH) card wale</td></tr><tr><td>Haqdaari</td><td>PHH: prati vyakti 5 kg mahina, AAY: parivar ko 35 kg mahina (vartaman vyavastha anusar)</td></tr><tr><td>Kya chahiye</td><td>Ration card ya Aadhaar number, Aadhaar card se juda ho, angootha/iris satyapan</td></tr><tr><td>Shulk</td><td>Koi panjikaran ya shulk nahi</td></tr></tbody></table><h3>Yogyata / shartein</h3><ul><li>Rajya ke apne (non-NFSA) card par ye suvidha nahi milti.</li><li>Parivar ke sabhi sadasyon ka Aadhaar ration card se juda hona chahiye.</li></ul><h3>Dastavej</h3><ul><li>Ration card ya Aadhaar number</li><li>Aadhaar se juda mobile (jaankari ke liye)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Najdeeki ePoS wali sarkari dukaan par jayein, Mera Ration app se dukaan khoj sakte hain.</li><li>Card/Aadhaar number dekar angootha satyapan karein.</li><li>Poora ya kuch hissa ration lein, baaki ghar wale le sakenge.</li></ol><p><b>Dhyaan dein:</b> Dukaan wala mana kare to jila aapoorti karyalaya ya rajya helpline par shikayat karein. Aadhaar seeding pehle ghar ki dukaan se pakki kar lein.</p>",
      en: "<p>With One Nation One Ration Card (ONORC), migrant workers and families can lift their ration while living in another state, and members back home can lift the balance there. No new card is needed.</p><h3>Key information</h3><table class=\"info-table\"><tbody><tr><td>Who can use it</td><td>NFSA Antyodaya (AAY) and Priority Household (PHH) card holders</td></tr><tr><td>Entitlement</td><td>PHH: 5 kg per person per month, AAY: 35 kg per household per month (as per current arrangement)</td></tr><tr><td>What is needed</td><td>Ration card or Aadhaar number, Aadhaar seeded with the card, fingerprint/iris authentication</td></tr><tr><td>Fee</td><td>No registration or fee</td></tr></tbody></table><h3>Eligibility / conditions</h3><ul><li>State-only (non-NFSA) cards do not get this facility.</li><li>Aadhaar of all family members should be seeded with the ration card.</li></ul><h3>Documents</h3><ul><li>Ration card or Aadhaar number</li><li>Aadhaar-linked mobile for information</li></ul><h3>How to apply / proceed</h3><ol><li>Go to a nearby ePoS fair price shop; the Mera Ration app helps find one.</li><li>Give the card/Aadhaar number and complete fingerprint authentication.</li><li>Lift the full or part ration; family back home can lift the balance.</li></ol><p><b>Note:</b> If a shop refuses, complain to the district supply office or state helpline. Get Aadhaar seeding confirmed at your home shop first.</p>"
    }
  },
  ];
  NEW.forEach(function (p) {
    if (!byId[p.id]) window.SITE_POSTS.push(p);
  });
})();

/* ---- Extra update (24 Dec 2026): user ke kehne par 25 nayi asal post,
   official portal se check ki hui jaankari apne shabdon me. ---- */
(function () {
  var byId = {};
  window.SITE_POSTS.forEach(function (p) { byId[p.id] = p; });
  var NEW = [
{
  id: "ssc-je-junior-engineer",
  category: "naukri", column: "govt", state: "all", date: "2026-12-24",
  title: { hi: "SSC JE Junior Engineer Bharti: Diploma/Degree walon ke liye yogyata aur aavedan", en: "SSC JE Junior Engineer Recruitment: Eligibility and How to Apply for Diploma/Degree Holders" },
  excerpt: { hi: "SSC har saal Civil, Electrical aur Mechanical ke Junior Engineer padon ke liye pariksha karata hai. Pichhle cycle ka form band ho chuka hai; naya notification aane par ssc.gov.in par hi aavedan hoga.", en: "SSC conducts the Junior Engineer exam for Civil, Electrical and Mechanical posts. The last cycle is closed; apply on ssc.gov.in when the new notification arrives." },
  tags: ["ssc je", "junior engineer", "ssc", "diploma naukri", "engineering bharti"],
  official: { name: "ssc.gov.in", url: "https://ssc.gov.in" },
  body: {
    hi: `<p>Staff Selection Commission (SSC) kendra sarkar ke vibhagon — jaise CPWD, Military Engineer Services (MES), Central Water Commission aur Border Roads Organisation — me Junior Engineer (JE) ke padon par bharti karta hai. Ye Group B pad hote hain. Pichhle cycle (JE 2026) ke liye aavedan September 2026 me band ho chuke hain, isliye ab agle notification ka intezaar karein aur taiyaari jaari rakhein.</p><h3>Mukhya jaankari</h3><table class="info-table"><tr><td>Aayojak</td><td>Staff Selection Commission (SSC)</td></tr><tr><td>Pad</td><td>Junior Engineer — Civil, Electrical, Mechanical (kuchh cycle me JE Telecom aur Scientific Assistant bhi)</td></tr><tr><td>Yogyata</td><td>Sambandhit branch me Engineering Degree ya 3 saal ka Diploma (pad ke hisaab se)</td></tr><tr><td>Aayu</td><td>Aam taur par 18 se 30 saal tak, kuchh padon par 32 saal tak (notification ke hisaab se)</td></tr><tr><td>Chayan</td><td>Computer based pariksha (Paper-I, Paper-II) aur dastavej jaanch</td></tr><tr><td>Aavedan</td><td>Online, sirf ssc.gov.in par — notification aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Civil JE ke liye Civil Engineering, Electrical JE ke liye Electrical aur Mechanical JE ke liye Mechanical branch ki degree/diploma chahiye; branch notification me pad-wise di hoti hai.</li><li>Kuchh vibhagon me sirf diploma se kaam chalta hai, kuchh me diploma ke saath 2-3 saal ka anubhav manga jata hai, jabki degree walon ko anubhav ki shart nahi hoti — ye har pad ke saamne notification me likha hota hai.</li><li>Aayu seema aam taur par adhiktam 30 saal hoti hai, kuchh padon (jaise CPWD) par 32 saal tak; SC/ST ko 5 saal, OBC ko 3 saal aur PwBD ko niyamanusaar chhoot milti hai.</li><li>Yogyata aavedan ki antim tithi tak poori honi chahiye; result baad me aane wala ho to aavedan na karein.</li></ul><h3>Dastavej</h3><ul><li>10vi ka praman patra (janm tithi ke liye)</li><li>Diploma/Degree ki marksheet aur praman patra</li><li>Aadhaar ya anya photo pehchan patra, haal ki photo aur hastakshar</li><li>Aarakshan shreni ka praman patra (yadi lagu ho), anubhav praman patra (jahan manga gaya ho)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Notification aane par ssc.gov.in kholein aur JE ka poora vigyapan PDF padhein.</li><li>Website par One Time Registration (OTR) poora karein, agar pehle se nahi kiya hai.</li><li>JE form bharein, pad/vibhag ki pasand dhyaan se bharein, photo-hastakshar upload karein.</li><li>Shulk online jama karke form submit karein aur print/PDF surakshit rakhein.</li></ol><p><b>Dhyaan dein:</b> Vacancy, tithi aur shulk har cycle me badalte hain. Kisi teesri website ke bharose form na bharein; sirf ssc.gov.in par diye gaye notification ko hi antim maanein.</p>`,
    en: `<p>The Staff Selection Commission (SSC) recruits Junior Engineers (JE) for central government organisations such as CPWD, Military Engineer Services (MES), the Central Water Commission and the Border Roads Organisation. These are Group B posts. Applications for the last cycle (JE 2026) closed in September 2026, so wait for the next notification and keep preparing.</p><h3>Key information</h3><table class="info-table"><tr><td>Conducted by</td><td>Staff Selection Commission (SSC)</td></tr><tr><td>Posts</td><td>Junior Engineer — Civil, Electrical, Mechanical (some cycles also include JE Telecom and Scientific Assistant)</td></tr><tr><td>Qualification</td><td>Engineering degree or 3-year diploma in the relevant branch (post-wise)</td></tr><tr><td>Age</td><td>Generally 18 to 30 years, up to 32 for some posts (as per notification)</td></tr><tr><td>Selection</td><td>Computer-based examination (Paper-I, Paper-II) and document verification</td></tr><tr><td>Application</td><td>Online only at ssc.gov.in, when the notification arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Civil JE needs Civil Engineering, Electrical JE needs Electrical, and Mechanical JE needs Mechanical — the branch is specified post-wise in the notification.</li><li>Some departments accept a diploma alone, some ask diploma holders for 2-3 years of experience, while degree holders usually need no experience; this is stated against each post.</li><li>The upper age limit is generally 30 years, and up to 32 for some posts (such as CPWD); SC/ST get 5 years, OBC 3 years and PwBD relaxation as per rules.</li><li>The qualification must be complete by the closing date of applications.</li></ul><h3>Documents</h3><ul><li>Class 10 certificate (for date of birth)</li><li>Diploma/degree marksheets and certificate</li><li>Aadhaar or other photo ID, recent photo and signature</li><li>Category certificate if applicable, experience certificate where asked</li></ul><h3>How to apply</h3><ol><li>When the notification arrives, open ssc.gov.in and read the full JE advertisement PDF.</li><li>Complete One Time Registration (OTR) if not done already.</li><li>Fill the JE form, choose post/department preferences carefully, upload photo and signature.</li><li>Pay the fee online, submit, and keep a printout/PDF safely.</li></ol><p><b>Note:</b> Vacancies, dates and fees change every cycle. Do not rely on third-party sites; treat only the notification on ssc.gov.in as final.</p>`
  }
},
{
  id: "ibps-rrb-office-assistant-officer",
  category: "naukri", column: "govt", state: "all", date: "2026-12-24",
  title: { hi: "IBPS RRB Bharti: Gramin Bank me Office Assistant aur Officer pad, yogyata samjhein", en: "IBPS RRB Recruitment: Office Assistant and Officer Posts in Regional Rural Banks" },
  excerpt: { hi: "IBPS har saal Regional Rural Banks (Gramin Bankon) ke liye Office Assistant aur Officer Scale I, II, III ki bharti karata hai. Pichhle cycle ka form band hai; naya notification aane par ibps.in par aavedan hoga.", en: "IBPS recruits Office Assistants and Officers Scale I, II and III for Regional Rural Banks every year. The last cycle is closed; apply on ibps.in when the new notification arrives." },
  tags: ["ibps rrb", "gramin bank", "office assistant", "officer scale", "bank naukri"],
  official: { name: "ibps.in", url: "https://www.ibps.in" },
  body: {
    hi: `<p>Institute of Banking Personnel Selection (IBPS) desh bhar ke Regional Rural Banks (RRB, Gramin Bank) ke liye ek saath bharti pariksha karata hai, jise CRP RRB kaha jata hai. Isme Office Assistant (Multipurpose) aur Officer Scale I, II aur III ke pad hote hain. Pichhle cycle (CRP RRBs-XV) ke aavedan September 2026 me band ho chuke hain; agla notification aane par hi form bharein.</p><h3>Mukhya jaankari</h3><table class="info-table"><tr><td>Aayojak</td><td>IBPS (Institute of Banking Personnel Selection)</td></tr><tr><td>Pad</td><td>Office Assistant (Multipurpose), Officer Scale I, II aur III</td></tr><tr><td>Yogyata</td><td>Office Assistant aur Scale I: kisi bhi vishay me Graduation; Scale II/III: Graduation ke saath anubhav</td></tr><tr><td>Aayu</td><td>Office Assistant 18-28, Scale I 18-30, Scale II 21-32, Scale III 21-40 saal (notification ke hisaab se)</td></tr><tr><td>Chayan</td><td>Online pariksha (Prelims + Mains); Officer padon par interview bhi</td></tr><tr><td>Aavedan</td><td>Online, sirf ibps.in par — notification aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Office Assistant aur Officer Scale I ke liye manyata prapt vishvavidyalaya se kisi bhi vishay me bachelor's degree chahiye; result aavedan ki antim tithi tak ghoshit hona chahiye.</li><li>Officer Scale II (General Banking) ke liye kam se kam 50% ankon ke saath graduation aur bank/vittiya sansthan me officer ke roop me anubhav manga jata hai; Scale III ke liye isse zyada anubhav chahiye. Specialist padon (IT, Law, CA, Agriculture aadi) ke liye sambandhit yogyata lagti hai.</li><li>Jis rajya ke Gramin Bank ke liye aavedan karein, wahan ki sthaniya bhasha me dakshata (padhna-likhna-bolna) zaroori hoti hai.</li><li>Aayu me SC/ST ko 5 saal, OBC (non-creamy layer) ko 3 saal aur PwBD ko 10 saal tak ki chhoot niyamanusaar milti hai.</li><li>Ek ummeedvaar Officer cadre ke keval ek pad (Scale I, II ya III) ke liye aavedan kar sakta hai, saath me Office Assistant ke liye alag se aavedan kar sakta hai.</li></ul><h3>Dastavej</h3><ul><li>Graduation ki marksheet aur degree praman patra</li><li>10vi ka praman patra (janm tithi ke liye), photo pehchan patra</li><li>Haal ki photo, hastakshar, baayein angoothe ka nishan aur haath se likhi ghoshna (notification ke format me)</li><li>Aarakshan/anubhav sambandhi praman patra, yadi lagu ho</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Notification aane par ibps.in par CRP RRB ka vigyapan poora padhein.</li><li>Apni yogyata ke hisaab se pad chunein aur rajya ka chayan sthaniya bhasha dekhkar karein.</li><li>Online form bharein, photo-hastakshar upload karein aur shulk jama karein.</li><li>Submit ke baad form ka print aur shulk raseed surakshit rakhein; admit card ibps.in se hi download hoga.</li></ol><p><b>Dhyaan dein:</b> Vacancy rajya aur bank ke hisaab se har cycle me badalti hai. Sthaniya bhasha ki shart ko halke me na lein, aur sirf ibps.in ke notification ko hi sahi maanein.</p>`,
    en: `<p>The Institute of Banking Personnel Selection (IBPS) conducts a common recruitment exam, CRP RRB, for Regional Rural Banks across India. It covers Office Assistant (Multipurpose) and Officer Scale I, II and III posts. Applications for the last cycle (CRP RRBs-XV) closed in September 2026; apply only when the next notification arrives.</p><h3>Key information</h3><table class="info-table"><tr><td>Conducted by</td><td>IBPS (Institute of Banking Personnel Selection)</td></tr><tr><td>Posts</td><td>Office Assistant (Multipurpose), Officer Scale I, II and III</td></tr><tr><td>Qualification</td><td>Office Assistant and Scale I: graduation in any discipline; Scale II/III: graduation with experience</td></tr><tr><td>Age</td><td>Office Assistant 18-28, Scale I 18-30, Scale II 21-32, Scale III 21-40 years (as per notification)</td></tr><tr><td>Selection</td><td>Online examination (Prelims + Mains); interview also for officer posts</td></tr><tr><td>Application</td><td>Online only at ibps.in, when the notification arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Office Assistant and Officer Scale I need a bachelor's degree in any discipline from a recognised university, with the result declared by the closing date.</li><li>Officer Scale II (General Banking) generally needs graduation with at least 50% marks plus experience as an officer in a bank or financial institution; Scale III needs longer experience. Specialist posts (IT, Law, CA, Agriculture etc.) need the relevant qualification.</li><li>Proficiency in the local language of the state whose RRB you apply to is essential.</li><li>Age relaxation: 5 years for SC/ST, 3 years for OBC (non-creamy layer) and up to 10 years for PwBD, as per rules.</li><li>A candidate may apply for only one officer post (Scale I, II or III), and separately for Office Assistant.</li></ul><h3>Documents</h3><ul><li>Graduation marksheets and degree certificate</li><li>Class 10 certificate (for date of birth), photo ID</li><li>Recent photo, signature, left thumb impression and handwritten declaration in the notified format</li><li>Category/experience certificates, if applicable</li></ul><h3>How to apply</h3><ol><li>When the notification arrives, read the full CRP RRB advertisement on ibps.in.</li><li>Choose the post as per your qualification and pick the state keeping the local-language rule in mind.</li><li>Fill the online form, upload photo and signature, and pay the fee.</li><li>Keep a printout of the form and fee receipt; the admit card is downloaded from ibps.in.</li></ol><p><b>Note:</b> Vacancies vary by state and bank every cycle. Do not ignore the local-language condition, and treat only the ibps.in notification as authoritative.</p>`
  }
},
{
  id: "rbi-assistant-bharti",
  category: "naukri", column: "govt", state: "all", date: "2026-12-24",
  title: { hi: "RBI Assistant Bharti: Graduate ke liye yogyata, umar aur chayan prakriya", en: "RBI Assistant Recruitment: Eligibility, Age Limit and Selection Process for Graduates" },
  excerpt: { hi: "Reserve Bank of India apne karyalayon ke liye Assistant pad par bharti karta hai. Pichhle cycle ka form band ho chuka hai; naya vigyapan aane par rbi.org.in par aavedan hoga.", en: "The Reserve Bank of India recruits Assistants for its offices. The last cycle is closed; apply on rbi.org.in when the new advertisement arrives." },
  tags: ["rbi assistant", "rbi", "bank naukri", "graduate naukri", "reserve bank"],
  official: { name: "rbi.org.in", url: "https://www.rbi.org.in" },
  body: {
    hi: `<p>Reserve Bank of India (RBI) desh bhar ke apne karyalayon ke liye Assistant pad par bharti karta hai. Ye clerical star ka pad hai aur graduate ummeedvaaron me bahut lokpriya hai. Pichhle cycle (Panel Year 2025, vigyapan February 2026) ke aavedan March 2026 me band ho chuke hain, isliye agle vigyapan ka intezaar karein.</p><h3>Mukhya jaankari</h3><table class="info-table"><tr><td>Aayojak</td><td>Reserve Bank of India (RBI)</td></tr><tr><td>Pad</td><td>Assistant (RBI ke alag-alag karyalayon me)</td></tr><tr><td>Yogyata</td><td>Kisi bhi vishay me Graduation, aam taur par kam se kam 50% ank (SC/ST/PwBD ke liye pass shreni)</td></tr><tr><td>Aayu</td><td>Aam taur par 20 se 28 saal (notification ke hisaab se)</td></tr><tr><td>Chayan</td><td>Prelims, Mains aur Bhasha Dakshata Pariksha (LPT)</td></tr><tr><td>Aavedan</td><td>Online, sirf rbi.org.in par — vigyapan aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Manyata prapt vishvavidyalaya se kisi bhi vishay me bachelor's degree, aam taur par kam se kam 50% ankon ke saath; SC/ST aur PwBD ummeedvaaron ke liye pass shreni paryaapt hoti hai.</li><li>Computer par word processing ka gyaan hona chahiye.</li><li>Jis karyalaya/rajya ke liye aavedan karein, wahan ki sthaniya bhasha padhne, likhne, bolne aur samajhne me dakshata zaroori hai; LPT me asafal hone par chayan radd ho jata hai.</li><li>Aayu aam taur par 20-28 saal hoti hai; SC/ST ko 5 saal, OBC ko 3 saal aur PwBD ko niyamanusaar adhik chhoot milti hai.</li><li>Ummeedvaar keval ek karyalaya ke liye aavedan kar sakta hai, isliye rajya/bhasha soch-samajhkar chunein.</li></ul><h3>Dastavej</h3><ul><li>Graduation ki marksheet aur degree praman patra</li><li>10vi ka praman patra (janm tithi ke liye), photo pehchan patra</li><li>Haal ki photo aur hastakshar</li><li>Aarakshan shreni ka praman patra, yadi lagu ho</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Vigyapan aane par rbi.org.in ke Opportunities/Recruitment section me poora notification padhein.</li><li>Apni bhasha-dakshata ke hisaab se ek karyalaya chunein.</li><li>Online form bharein, photo-hastakshar upload karein aur shulk jama karein.</li><li>Form ka print surakshit rakhein; admit card aur result bhi rbi.org.in par hi aayenge.</li></ol><p><b>Dhyaan dein:</b> Vacancy aur tithi har cycle me alag hoti hain. RBI kabhi bhi naukri ke liye paise nahi mangta — koi aisa call/message aaye to use fraud samjhein aur sirf rbi.org.in par bharosa karein.</p>`,
    en: `<p>The Reserve Bank of India (RBI) recruits Assistants for its offices across the country. It is a clerical-level post and is very popular among graduates. Applications for the last cycle (Panel Year 2025, advertised in February 2026) closed in March 2026, so wait for the next advertisement.</p><h3>Key information</h3><table class="info-table"><tr><td>Conducted by</td><td>Reserve Bank of India (RBI)</td></tr><tr><td>Post</td><td>Assistant (in various RBI offices)</td></tr><tr><td>Qualification</td><td>Graduation in any discipline, generally with at least 50% marks (pass class for SC/ST/PwBD)</td></tr><tr><td>Age</td><td>Generally 20 to 28 years (as per notification)</td></tr><tr><td>Selection</td><td>Prelims, Mains and Language Proficiency Test (LPT)</td></tr><tr><td>Application</td><td>Online only at rbi.org.in, when the advertisement arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>A bachelor's degree in any discipline from a recognised university, generally with at least 50% marks; a pass class is enough for SC/ST and PwBD candidates.</li><li>Knowledge of word processing on a computer is required.</li><li>You must be proficient in reading, writing, speaking and understanding the local language of the office/state you apply to; failing the LPT disqualifies you.</li><li>Age is generally 20-28 years; SC/ST get 5 years, OBC 3 years and PwBD more relaxation as per rules.</li><li>You can apply for only one office, so choose the state/language carefully.</li></ul><h3>Documents</h3><ul><li>Graduation marksheets and degree certificate</li><li>Class 10 certificate (for date of birth), photo ID</li><li>Recent photo and signature</li><li>Category certificate, if applicable</li></ul><h3>How to apply</h3><ol><li>When the advertisement arrives, read the full notification in the Opportunities/Recruitment section of rbi.org.in.</li><li>Choose one office based on your language proficiency.</li><li>Fill the online form, upload photo and signature, and pay the fee.</li><li>Keep a printout; the admit card and result also appear on rbi.org.in.</li></ol><p><b>Note:</b> Vacancies and dates differ every cycle. RBI never asks for money for a job — treat any such call or message as fraud and trust only rbi.org.in.</p>`
  }
},
{
  id: "indian-navy-agniveer-ssr-mr",
  category: "naukri", column: "govt", state: "all", date: "2026-12-24",
  title: { hi: "Indian Navy Agniveer SSR/MR: 10vi-12vi pass ke liye yogyata aur bharti prakriya", en: "Indian Navy Agniveer SSR/MR: Eligibility and Recruitment Process for Class 10-12 Pass" },
  excerpt: { hi: "Agnipath yojana ke tahat Indian Navy me Agniveer SSR (12vi Maths-Physics) aur MR (10vi pass) ki bharti hoti hai. Pichhle batch ka form band hai; naya notification joinindiannavy.gov.in par aayega.", en: "Under the Agnipath scheme, the Indian Navy recruits Agniveer SSR (Class 12 Maths-Physics) and MR (Class 10 pass). The last batch is closed; the next notification will appear on joinindiannavy.gov.in." },
  tags: ["indian navy", "agniveer", "ssr", "mr", "navy bharti", "agnipath"],
  official: { name: "joinindiannavy.gov.in", url: "https://www.joinindiannavy.gov.in" },
  body: {
    hi: `<p>Agnipath yojana ke tahat Indian Navy me naavik (sailor) ke roop me Agniveer ki bharti hoti hai. Do mukhya entry hain — SSR (Senior Secondary Recruit) 12vi pass ke liye aur MR (Matric Recruit) 10vi pass ke liye. Seva avadhi 4 saal ki hoti hai. Pichhle batch (01/2027 aur 02/2027) ke aavedan April 2026 me band ho chuke hain; agla notification aane par hi aavedan karein.</p><h3>Mukhya jaankari</h3><table class="info-table"><tr><td>Aayojak</td><td>Indian Navy</td></tr><tr><td>Entry</td><td>Agniveer SSR aur Agniveer MR (kuchh batch me SSR Medical Assistant bhi)</td></tr><tr><td>Yogyata</td><td>SSR: 12vi Maths-Physics ke saath; MR: 10vi pass (dono me aam taur par kam se kam 50% ank)</td></tr><tr><td>Aayu</td><td>Batch ke hisaab se janm tithi ki seema notification me di jati hai (aam taur par 17.5-21 saal)</td></tr><tr><td>Chayan</td><td>INET computer pariksha, fir sharirik/medical jaanch (Stage-II)</td></tr><tr><td>Aavedan</td><td>Online, sirf joinindiannavy.gov.in par — notification aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Keval avivahit Bharatiya purush aur mahila ummeedvaar aavedan kar sakte hain; 4 saal ki seva ke dauraan vivah ki anumati nahi hoti.</li><li>SSR ke liye manyata prapt board se Maths aur Physics ke saath 12vi, aam taur par kam se kam 50% ankon ke saath; 3 saal ka engineering diploma ya Physics-Maths wala 2 saal ka vocational course bhi notification ke hisaab se maanya hota hai.</li><li>MR ke liye manyata prapt board se 10vi pass, aam taur par kam se kam 50% ankon ke saath.</li><li>Aayu janm tithi ki seema se tai hoti hai jo har batch ke liye alag hoti hai; notification me di gayi tithi-seema ke bahar wale aavedan na karein.</li><li>Sharirik maanak (jaise nyoonatam lambai) aur medical fitness notification ke hisaab se zaroori hain.</li></ul><h3>Dastavej</h3><ul><li>10vi ki marksheet/praman patra (MR ke liye) aur 12vi ki marksheet (SSR ke liye)</li><li>Aadhaar ya anya photo pehchan patra, haal ki photo</li><li>Nivas praman patra aur avivahit hone ka praman patra (chayan ke samay, notification ke format me)</li><li>NCC praman patra, yadi ho (kuchh mamlo me INET se chhoot ka pravdhaan notification me hota hai)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Notification aane par joinindiannavy.gov.in par poora vigyapan padhein aur apni entry (SSR/MR) tai karein.</li><li>Portal par registration karke online form bharein, dastavej upload karein.</li><li>Shulk (yadi lagu ho) online jama karke form submit karein aur print surakshit rakhein.</li><li>INET pariksha aur Stage-II ki jaankari ke liye portal aur apna email/mobile niyamit roop se check karein.</li></ol><p><b>Dhyaan dein:</b> Vacancy ki sankhya aam taur par pehle se ghoshit nahi hoti aur chayan rajya-wise merit par hota hai. Bharti ke naam par paise mangne walon se savdhaan rahein; sirf joinindiannavy.gov.in hi aadhikarik portal hai.</p>`,
    en: `<p>Under the Agnipath scheme, the Indian Navy recruits Agniveers as sailors. There are two main entries — SSR (Senior Secondary Recruit) for Class 12 pass candidates and MR (Matric Recruit) for Class 10 pass candidates. The tenure is 4 years. Applications for the last batches (01/2027 and 02/2027) closed in April 2026; apply only when the next notification arrives.</p><h3>Key information</h3><table class="info-table"><tr><td>Conducted by</td><td>Indian Navy</td></tr><tr><td>Entries</td><td>Agniveer SSR and Agniveer MR (some batches also include SSR Medical Assistant)</td></tr><tr><td>Qualification</td><td>SSR: Class 12 with Maths-Physics; MR: Class 10 pass (generally at least 50% marks in both)</td></tr><tr><td>Age</td><td>Date-of-birth window fixed batch-wise in the notification (generally 17.5-21 years)</td></tr><tr><td>Selection</td><td>INET computer-based test, then physical/medical tests (Stage-II)</td></tr><tr><td>Application</td><td>Online only at joinindiannavy.gov.in, when the notification arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Only unmarried Indian men and women can apply; marriage is not allowed during the 4-year tenure.</li><li>SSR needs Class 12 with Mathematics and Physics from a recognised board, generally with at least 50% marks; a 3-year engineering diploma or a 2-year vocational course with Physics-Maths may also be accepted as per the notification.</li><li>MR needs Class 10 pass from a recognised board, generally with at least 50% marks.</li><li>Age is decided by a date-of-birth window that changes with every batch; do not apply if your birth date falls outside the notified window.</li><li>Physical standards (such as minimum height) and medical fitness as per the notification are mandatory.</li></ul><h3>Documents</h3><ul><li>Class 10 marksheet/certificate (for MR) and Class 12 marksheet (for SSR)</li><li>Aadhaar or other photo ID, recent photo</li><li>Domicile certificate and unmarried certificate (at selection stage, in the notified format)</li><li>NCC certificate, if any (the notification may provide INET exemption in some cases)</li></ul><h3>How to apply</h3><ol><li>When the notification arrives, read the full advertisement on joinindiannavy.gov.in and decide your entry (SSR/MR).</li><li>Register on the portal, fill the online form and upload documents.</li><li>Pay the fee if applicable, submit, and keep a printout safely.</li><li>Check the portal and your email/mobile regularly for INET and Stage-II updates.</li></ol><p><b>Note:</b> A fixed vacancy total is generally not announced in advance and shortlisting is state-wise on merit. Beware of anyone asking for money in the name of recruitment; joinindiannavy.gov.in is the only official portal.</p>`
  }
},
{
  id: "upsssc-lekhpal-bharti",
  category: "naukri", column: "govt", state: "up", date: "2026-12-24",
  title: { hi: "UPSSSC Lekhpal Bharti: 12vi pass + PET score se aavedan, poori jaankari", en: "UPSSSC Lekhpal Recruitment: Apply with Class 12 + PET Score, Full Details" },
  excerpt: { hi: "Uttar Pradesh me Rajasva Lekhpal ki bharti UPSSSC karta hai. 12vi pass ke saath valid PET scorecard zaroori hai. Pichhle cycle ka form band hai; naya vigyapan upsssc.gov.in par aayega.", en: "UPSSSC recruits Revenue Lekhpals in Uttar Pradesh. Class 12 pass with a valid PET scorecard is mandatory. The last cycle is closed; the next advertisement will appear on upsssc.gov.in." },
  tags: ["upsssc", "lekhpal", "up lekhpal", "pet", "uttar pradesh naukri"],
  official: { name: "upsssc.gov.in", url: "https://upsssc.gov.in" },
  body: {
    hi: `<p>Uttar Pradesh Adhinasth Seva Chayan Aayog (UPSSSC) Rajya ke Rajasva Parishad ke antargat Lekhpal (Rajasva Lekhpal) padon par bharti karta hai. Lekhpal gaon star par bhoomi record aur rajasva sambandhi kaam sambhalta hai. Pichhle cycle ke aavedan band ho chuke hain aur uski prakriya aage badh chuki hai; agla vigyapan aane par hi aavedan karein. Tab tak PET ki taiyaari par dhyaan dein, kyunki bina PET score ke Lekhpal form nahi bhar sakte.</p><h3>Mukhya jaankari</h3><table class="info-table"><tr><td>Aayojak</td><td>UPSSSC (Uttar Pradesh Adhinasth Seva Chayan Aayog)</td></tr><tr><td>Pad</td><td>Lekhpal (Rajasva Lekhpal), Rajasva Parishad, Uttar Pradesh</td></tr><tr><td>Yogyata</td><td>12vi (Intermediate) pass + valid UPSSSC PET scorecard</td></tr><tr><td>Aayu</td><td>Aam taur par 18 se 40 saal (vigyapan ke hisaab se)</td></tr><tr><td>Chayan</td><td>PET score se shortlist, fir Lekhpal Mukhya Pariksha aur dastavej jaanch (interview nahi)</td></tr><tr><td>Aavedan</td><td>Online, sirf upsssc.gov.in par — vigyapan aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>UP Board se Intermediate (12vi) ya sarkar dwara maanya samkaksh pariksha pass honi chahiye.</li><li>Vigyapan me bataye gaye varsh ka UPSSSC Prarambhik Arhata Pariksha (PET) scorecard hona anivarya hai; PET score ke aadhaar par hi Mukhya Pariksha ke liye shortlist hota hai, isliye PET me achha score laana sabse zaroori hai.</li><li>Aayu aam taur par 18-40 saal hoti hai; SC/ST/OBC aur anya shreniyon ko niyamanusaar chhoot milti hai.</li><li>Barabari ki sthiti me Territorial Army me seva ya NCC 'B' praman patra walo ko vareeyata ka pravdhaan vigyapan me hota hai.</li></ul><h3>Dastavej</h3><ul><li>10vi aur 12vi ki marksheet/praman patra</li><li>UPSSSC PET scorecard aur PET registration number</li><li>Aadhaar ya anya photo pehchan patra, haal ki photo aur hastakshar</li><li>Jati, nivas aur aay praman patra (yadi aarakshan ka laabh lena ho)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Pehle UPSSSC PET dein aur achha score laayein; PET ka vigyapan bhi upsssc.gov.in par aata hai.</li><li>Lekhpal ka vigyapan aane par upsssc.gov.in par PET registration number se login karein.</li><li>Apni jaankari jaanchkar form bharein aur shulk online jama karein.</li><li>Shortlist hone par Mukhya Pariksha ka shulk/admit card sambandhi nirdesh website par check karein aur form ka print surakshit rakhein.</li></ol><p><b>Dhyaan dein:</b> Vacancy, PET varsh aur tithi har cycle me badalte hain. Bina valid PET scorecard ke Lekhpal ke liye aavedan sambhav nahi hai, aur sirf upsssc.gov.in ke vigyapan ko hi sahi maanein.</p>`,
    en: `<p>The Uttar Pradesh Subordinate Services Selection Commission (UPSSSC) recruits Lekhpals (Revenue Lekhpals) under the Board of Revenue, Uttar Pradesh. A Lekhpal handles land records and revenue work at the village level. Applications for the last cycle are closed and its process has moved ahead; apply only when the next advertisement arrives. Till then, focus on PET preparation, because without a PET score you cannot fill the Lekhpal form.</p><h3>Key information</h3><table class="info-table"><tr><td>Conducted by</td><td>UPSSSC (Uttar Pradesh Subordinate Services Selection Commission)</td></tr><tr><td>Post</td><td>Lekhpal (Revenue Lekhpal), Board of Revenue, Uttar Pradesh</td></tr><tr><td>Qualification</td><td>Class 12 (Intermediate) pass + valid UPSSSC PET scorecard</td></tr><tr><td>Age</td><td>Generally 18 to 40 years (as per advertisement)</td></tr><tr><td>Selection</td><td>Shortlisting by PET score, then Lekhpal Main Examination and document verification (no interview)</td></tr><tr><td>Application</td><td>Online only at upsssc.gov.in, when the advertisement arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Intermediate (Class 12) from the UP Board, or an equivalent examination recognised by the government.</li><li>A valid UPSSSC Preliminary Eligibility Test (PET) scorecard of the year specified in the advertisement is mandatory; shortlisting for the Main Examination is based on the PET score, so a good PET score matters most.</li><li>Age is generally 18-40 years; SC/ST/OBC and other categories get relaxation as per rules.</li><li>In case of a tie, preference for Territorial Army service or an NCC 'B' certificate is provided in the advertisement.</li></ul><h3>Documents</h3><ul><li>Class 10 and Class 12 marksheets/certificates</li><li>UPSSSC PET scorecard and PET registration number</li><li>Aadhaar or other photo ID, recent photo and signature</li><li>Caste, domicile and income certificates if claiming reservation</li></ul><h3>How to apply</h3><ol><li>First appear in UPSSSC PET and score well; the PET advertisement also appears on upsssc.gov.in.</li><li>When the Lekhpal advertisement arrives, log in on upsssc.gov.in with your PET registration number.</li><li>Verify your details, fill the form and pay the fee online.</li><li>If shortlisted, follow the Main Examination fee/admit card instructions on the website and keep a printout of the form.</li></ol><p><b>Note:</b> Vacancies, the PET year and dates change every cycle. Applying for Lekhpal is not possible without a valid PET scorecard, and only the advertisement on upsssc.gov.in should be treated as correct.</p>`
  }
},
{id:"pm-poshan-mid-day-meal",category:"yojana",column:"govt",state:"all",date:"2026-12-24",title:{hi:"PM POSHAN Yojana: Balvatika se Class 8 tak muft garam khana",en:"PM POSHAN Scheme: Free Hot Cooked Meal from Balvatika to Class 8"},excerpt:{hi:"Sarkari aur aided school ke bachcho ko har school din ek garam poshtik khana milta hai. Primary me 450 calorie/12g protein aur upper primary me 700 calorie/20g protein ka norm hai.",en:"Children in government and aided schools get one hot nutritious meal on every school day, with norms of 450 calories/12g protein for primary and 700 calories/20g protein for upper primary."},tags:["PM POSHAN","mid day meal","school khana","Balvatika","Class 8"],official:{name:"PM POSHAN, Ministry of Education",url:"https://pmposhan.education.gov.in"},body:{hi:"<p>Pradhan Mantri Poshan Shakti Nirman (PM POSHAN) pehle wali Mid-Day Meal yojana ka naya roop hai. Iske tahat sarkari aur sarkar se sahayata praapt (aided) schoolon me padhne wale bachcho ko har school kaamkaji din me ek garam, paka hua poshtik khana diya jata hai. Iska maksad bachcho ki sehat sudharna, school me haziri badhana aur bhookh ki wajah se padhai me rukawat kam karna hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Vivaran</th><th>Jaankari</th></tr><tr><td>Labharthi</td><td>Balvatika (Class 1 se pehle) aur Class 1 se 8 tak ke bachche</td></tr><tr><td>School</td><td>Sarkari aur government-aided school</td></tr><tr><td>Khana</td><td>Har school din ek garam paka hua khana, muft</td></tr><tr><td>Primary norm</td><td>450 calorie aur 12 gram protein prati bachcha prati din</td></tr><tr><td>Upper primary norm</td><td>700 calorie aur 20 gram protein prati bachcha prati din</td></tr><tr><td>Official website</td><td>pmposhan.education.gov.in</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Bachcha sarkari ya government-aided school me Balvatika ya Class 1-8 me padh raha ho.</li><li>Khana sirf school ke kaamkaji dinon me milta hai, chhuttiyon me nahi.</li><li>Iske liye alag se koi aay ya jaati ki shart nahi hai; school me dakhila hi aadhar hai.</li></ul><h3>Dastavej</h3><ul><li>Alag se koi form ya dastavej nahi lagta.</li><li>Bachche ka naam school ke register me hona chahiye.</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Bachche ka dakhila najdeeki sarkari ya aided school me karayein.</li><li>Dakhile ke baad bachcha apne aap khane ka hakdaar ho jata hai.</li><li>Khane ki quality ya matra me dikkat ho to pehle school ke pradhanacharya/SMC se baat karein.</li><li>Samadhan na mile to block/jila shiksha adhikari ya official website par shikayat ka rasta dekhein.</li></ol><p><b>Dhyaan dein:</b> Menu rajya ke hisaab se sthaniya khane ke anusaar banta hai, lekin calorie aur protein ke upar diye gaye rashtriya norm sab jagah lagu hote hain. Koi vyakti khane ke badle paise maange to turant school prashasan ko batayein.</p>",en:"<p>Pradhan Mantri Poshan Shakti Nirman (PM POSHAN) is the renamed Mid-Day Meal scheme. Under it, children studying in government and government-aided schools receive one hot, cooked, nutritious meal on every school working day. Its aim is to improve children's health, raise school attendance and reduce hunger as a barrier to learning.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Detail</th><th>Information</th></tr><tr><td>Beneficiaries</td><td>Children in Balvatika (just before Class 1) and Classes 1 to 8</td></tr><tr><td>Schools</td><td>Government and government-aided schools</td></tr><tr><td>Meal</td><td>One free hot cooked meal on every school day</td></tr><tr><td>Primary norm</td><td>450 calories and 12 grams protein per child per day</td></tr><tr><td>Upper primary norm</td><td>700 calories and 20 grams protein per child per day</td></tr><tr><td>Official website</td><td>pmposhan.education.gov.in</td></tr></table><h3>Eligibility / conditions</h3><ul><li>The child must study in Balvatika or Classes 1-8 in a government or government-aided school.</li><li>The meal is served only on school working days, not on holidays.</li><li>There is no separate income or caste condition; enrolment in the school is the basis.</li></ul><h3>Documents</h3><ul><li>No separate form or document is needed.</li><li>The child's name must be on the school register.</li></ul><h3>How to avail / apply</h3><ol><li>Enrol the child in a nearby government or aided school.</li><li>After enrolment, the child automatically becomes entitled to the meal.</li><li>If there is a problem with meal quality or quantity, first speak to the head teacher or School Management Committee.</li><li>If it is not resolved, approach the block/district education officer or check the complaint route on the official website.</li></ol><p><b>Note:</b> The menu is decided by each State using local food, but the national calorie and protein norms above apply everywhere. If anyone asks for money in exchange for the meal, inform the school administration at once.</p>"}},
{id:"janani-suraksha-yojana",category:"mahila",column:"govt",state:"all",date:"2026-12-24",title:{hi:"Janani Suraksha Yojana: Aspatal me delivery par maa ko nakad sahayata",en:"Janani Suraksha Yojana: Cash Assistance for Institutional Delivery"},excerpt:{hi:"UP jaise LPS rajyon me gramin maa ko ₹1,400 aur shahri maa ko ₹1,000 milte hain. HPS rajyon me ₹700/₹600 aur ASHA ko ₹600/₹400 ka protsahan milta hai.",en:"In LPS states like UP, a rural mother gets Rs 1,400 and an urban mother Rs 1,000. In HPS states it is Rs 700/Rs 600, and the ASHA receives an incentive of Rs 600/Rs 400."},tags:["Janani Suraksha Yojana","JSY","delivery","ASHA","NHM"],official:{name:"National Health Mission (NHM)",url:"https://nhm.gov.in"},body:{hi:"<p>Janani Suraksha Yojana (JSY) National Health Mission ke tahat chalti hai. Iska maksad garbhvati mahilaon ko ghar ke bajay sarkari ya manyata praapt (accredited) aspatal me delivery ke liye protsahit karna hai, taaki maa aur navjaat dono surakshit rahein. Delivery aspatal me hone par maa ko nakad sahayata aur saath le jaane wali ASHA ko alag se protsahan rashi milti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Shreni</th><th>Gramin</th><th>Shahri</th></tr><tr><td>LPS rajya (UP, Bihar, MP, Rajasthan aadi) - maa ko</td><td>₹1,400</td><td>₹1,000</td></tr><tr><td>HPS rajya - maa ko</td><td>₹700</td><td>₹600</td></tr><tr><td>ASHA ko protsahan</td><td>₹600</td><td>₹400</td></tr><tr><td>Official website</td><td colspan=\"2\">nhm.gov.in</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Delivery sarkari swasthya kendra/aspatal ya manyata praapt niji aspatal me honi chahiye.</li><li>UP jaise Low Performing States (LPS) me sabhi garbhvati mahilayein patra hain, umar ya bachcho ki sankhya ki shart nahi hai.</li><li>High Performing States (HPS) me ye sahayata BPL/SC/ST mahilaon ko milti hai.</li></ul><h3>Dastavej</h3><ul><li>Maa ka Aadhaar card aur bank khata vivaran (paise seedhe khate me aane ke liye).</li><li>Garbhavastha jaanch (ANC) card / Mamta card.</li><li>HPS rajya me BPL/SC/ST praman, jahan lagu ho.</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Garbhavastha ki jaankari najdeeki ASHA/ANM ko dein aur samay par ANC jaanch karayein.</li><li>ASHA ke saath delivery ke liye sarkari ya manyata praapt aspatal chunein.</li><li>Delivery ke baad aspatal me JSY form bharwayein aur bank vivaran dein.</li><li>Sahayata rashi niyamon ke anusaar maa ke khate me bheji jati hai; raseed/acknowledgement sambhal kar rakhein.</li></ol><p><b>Dhyaan dein:</b> Rashi aur prakriya rajya ke hisaab se thodi badal sakti hai. Sahi jaankari ke liye apne najdeeki swasthya kendra, ASHA ya nhm.gov.in par pushti karein. Kisi ko form bharne ke naam par paise na dein.</p>",en:"<p>Janani Suraksha Yojana (JSY) runs under the National Health Mission. Its aim is to encourage pregnant women to deliver in a government or accredited hospital instead of at home, so that both mother and newborn stay safe. For an institutional delivery, the mother receives cash assistance and the ASHA who accompanies her receives a separate incentive.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Category</th><th>Rural</th><th>Urban</th></tr><tr><td>LPS states (UP, Bihar, MP, Rajasthan etc.) - to mother</td><td>Rs 1,400</td><td>Rs 1,000</td></tr><tr><td>HPS states - to mother</td><td>Rs 700</td><td>Rs 600</td></tr><tr><td>Incentive to ASHA</td><td>Rs 600</td><td>Rs 400</td></tr><tr><td>Official website</td><td colspan=\"2\">nhm.gov.in</td></tr></table><h3>Eligibility / conditions</h3><ul><li>The delivery must take place in a government health facility or an accredited private hospital.</li><li>In Low Performing States (LPS) such as UP, all pregnant women are eligible, with no condition on age or number of children.</li><li>In High Performing States (HPS), the assistance is for BPL/SC/ST women.</li></ul><h3>Documents</h3><ul><li>Mother's Aadhaar card and bank account details (for direct transfer).</li><li>Antenatal care (ANC) card / Mamta card.</li><li>BPL/SC/ST proof in HPS states, where applicable.</li></ul><h3>How to avail / apply</h3><ol><li>Inform the nearby ASHA/ANM about the pregnancy and get ANC check-ups on time.</li><li>With the ASHA's help, choose a government or accredited hospital for delivery.</li><li>After delivery, get the JSY form filled at the hospital and provide bank details.</li><li>The assistance is sent to the mother's account as per rules; keep the receipt/acknowledgement safe.</li></ol><p><b>Note:</b> Amounts and procedure may vary slightly by State. Confirm at your nearest health centre, with the ASHA, or on nhm.gov.in. Do not pay anyone for filling the form.</p>"}},
{id:"mission-indradhanush",category:"yojana",column:"govt",state:"all",date:"2026-12-24",title:{hi:"Mission Indradhanush: Chhoote hue bachcho aur garbhvati mahilaon ka muft teekakaran",en:"Mission Indradhanush: Free Vaccination for Missed Children and Pregnant Women"},excerpt:{hi:"December 2014 se chala ye abhiyan un bachcho aur garbhvati mahilaon tak muft teeke pahunchata hai jo niyamit teekakaran se chhoot gaye hon.",en:"Running since December 2014, this campaign takes free vaccines to children and pregnant women who were missed by routine immunisation."},tags:["Mission Indradhanush","teekakaran","vaccination","bachche","NHM"],official:{name:"National Health Mission (NHM)",url:"https://nhm.gov.in"},body:{hi:"<p>Mission Indradhanush Swasthya Mantralaya ka vishesh teekakaran abhiyan hai, jo December 2014 me shuru hua tha. Niyamit teekakaran (Universal Immunisation Programme) ke bawjud kuch bachche aur garbhvati mahilayein teekon se chhoot jati hain. Ye abhiyan unhi chhoote hue aur aadhe teeke lage logo ko dhoondh kar muft teekakaran poora karata hai, khaaskar un ilako me jahan coverage kam hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Vivaran</th><th>Jaankari</th></tr><tr><td>Shuruaat</td><td>December 2014</td></tr><tr><td>Kiske liye</td><td>Teeke se chhoote/aadhe teeke lage bachche aur garbhvati mahilayein</td></tr><tr><td>Kharch</td><td>Muft (sarkari teekakaran satro par)</td></tr><tr><td>Lakshya</td><td>Poora teekakaran coverage badhana, khaaskar kam coverage wale ilako me</td></tr><tr><td>Official website</td><td>nhm.gov.in</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Bachcha niyamit teekakaran se chhoota ho ya uske kuch teeke bache hon.</li><li>Garbhvati mahila ke teeke (jaise tetanus sambandhi) bache hon.</li><li>Iske liye aay ki koi shart nahi hai.</li></ul><h3>Dastavej</h3><ul><li>Bachche/mahila ka teekakaran card (MCP card), agar bana ho.</li><li>Card na ho to bhi satra par jaakar jaankari dein, swasthya karmi aage ki prakriya batayenge.</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Najdeeki ASHA, ANM, anganwadi ya swasthya kendra se agle teekakaran satra ki tareekh aur jagah poochhein.</li><li>Satara wale din bachche ko teekakaran card ke saath le jayein.</li><li>Swasthya karmi umar ke hisaab se bache hue teeke lagayenge aur card me darj karenge.</li><li>Agli tareekh card par likhi hoti hai, us din phir jayein taaki teekakaran poora ho.</li></ol><p><b>Dhyaan dein:</b> Teeke hamesha sarkari satra ya manyata praapt kendra par hi lagwayein aur card sambhal kar rakhein. Halka bukhaar jaise aam asar par ghabrayein nahi, lekin koi pareshaani lage to turant swasthya kendra se sampark karein.</p>",en:"<p>Mission Indradhanush is a special immunisation campaign of the Ministry of Health and Family Welfare, launched in December 2014. Despite routine immunisation under the Universal Immunisation Programme, some children and pregnant women miss their vaccines. This campaign finds those left-out and partially vaccinated people and completes their vaccination free of cost, especially in areas where coverage is low.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Detail</th><th>Information</th></tr><tr><td>Launched</td><td>December 2014</td></tr><tr><td>For whom</td><td>Children missed by or partially covered under immunisation, and pregnant women</td></tr><tr><td>Cost</td><td>Free at government immunisation sessions</td></tr><tr><td>Goal</td><td>Raise full immunisation coverage, especially in low-coverage areas</td></tr><tr><td>Official website</td><td>nhm.gov.in</td></tr></table><h3>Eligibility / conditions</h3><ul><li>The child has missed routine immunisation or some doses are due.</li><li>The pregnant woman has pending vaccine doses (such as tetanus-related doses).</li><li>There is no income condition.</li></ul><h3>Documents</h3><ul><li>The immunisation card (MCP card) of the child/woman, if issued.</li><li>Even without a card, visit the session and give details; health workers will guide the next steps.</li></ul><h3>How to avail / apply</h3><ol><li>Ask the nearby ASHA, ANM, anganwadi or health centre for the date and place of the next immunisation session.</li><li>On the session day, take the child along with the immunisation card.</li><li>Health workers will give the due vaccines as per age and record them on the card.</li><li>The next date is written on the card; visit again on that day so immunisation is completed.</li></ol><p><b>Note:</b> Always get vaccines at a government session or accredited centre and keep the card safe. Do not panic over common effects like mild fever, but contact the health centre at once if anything worries you.</p>"}},
{id:"pm-shri-schools",category:"shiksha",column:"govt",state:"all",date:"2026-12-24",title:{hi:"PM SHRI Schools: 14,500 se zyada school NEP 2020 ke model school banenge",en:"PM SHRI Schools: Over 14,500 Schools to Become NEP 2020 Exemplar Schools"},excerpt:{hi:"2022-23 se 2026-27 tak chune hue sarkari schoolon ko behtar suvidha aur padhai ke saath aas-paas ke schoolon ke liye model banaya ja raha hai.",en:"From 2022-23 to 2026-27, selected government schools are being strengthened with better facilities and teaching to serve as models for nearby schools."},tags:["PM SHRI","school","NEP 2020","shiksha"],official:{name:"PM SHRI, Ministry of Education",url:"https://pmshri.education.gov.in"},body:{hi:"<p>PM SHRI (Pradhan Mantri Schools for Rising India) kendra sarkar ki yojana hai jisme maujooda sarkari schoolon me se chune hue 14,500 se zyada schoolon ko majboot karke Rashtriya Shiksha Neeti (NEP) 2020 ka jeeta-jagta model banaya ja raha hai. Ye school apne aas-paas ke schoolon ke liye udaharan aur margdarshak ka kaam bhi karenge. Yojana 2022-23 se 2026-27 tak ke liye hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Vivaran</th><th>Jaankari</th></tr><tr><td>Lakshya</td><td>14,500 se zyada maujooda schoolon ko exemplar (model) school banana</td></tr><tr><td>Avadhi</td><td>2022-23 se 2026-27</td></tr><tr><td>Aadhar</td><td>NEP 2020 ke sabhi mukhya tatva school me dikhayi dein</td></tr><tr><td>Chayan</td><td>Challenge mode se, school khud online aavedan karte hain</td></tr><tr><td>Official website</td><td>pmshri.education.gov.in</td></tr></table><h3>Yogyata / shartein</h3><ul><li>School kendra/rajya/UT sarkar ya sthaniya nikay dwara chalaya jata ho aur uska UDISE+ code ho.</li><li>Chayan challenge mode me hota hai, jisme school ko tay mankon par khara utarna hota hai.</li><li>Ye yojana naye school kholne ke liye nahi, chune hue maujooda schoolon ko behtar banane ke liye hai.</li></ul><h3>Dastavej</h3><ul><li>Abhibhavak/bachche ko alag se koi dastavej nahi dena hota.</li><li>School ke star par UDISE+ data aur online aavedan lagta hai.</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Apne jile/block ke PM SHRI schoolon ki soochi official website pmshri.education.gov.in par dekhein.</li><li>Dakhile ke niyam aam sarkari school jaise hi hote hain; school se sampark karke tareekh aur prakriya jaanein.</li><li>School prashasan ke liye: portal khulne par challenge mode me online aavedan karein.</li></ol><p><b>Dhyaan dein:</b> PM SHRI school me dakhile ke naam par koi alag fees ya agent ko paise dene ki baat kare to savdhaan rahein aur jila shiksha adhikari ko batayein. Chune gaye schoolon ki pushti sirf official website se karein.</p>",en:"<p>PM SHRI (Pradhan Mantri Schools for Rising India) is a Central Government scheme under which more than 14,500 selected existing government schools are being strengthened to become living models of the National Education Policy (NEP) 2020. These schools will also act as exemplars and mentors for other schools in their vicinity. The scheme runs from 2022-23 to 2026-27.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Detail</th><th>Information</th></tr><tr><td>Target</td><td>Develop over 14,500 existing schools as exemplar schools</td></tr><tr><td>Period</td><td>2022-23 to 2026-27</td></tr><tr><td>Basis</td><td>Showcase all key components of NEP 2020 in the school</td></tr><tr><td>Selection</td><td>Through challenge mode; schools apply online themselves</td></tr><tr><td>Official website</td><td>pmshri.education.gov.in</td></tr></table><h3>Eligibility / conditions</h3><ul><li>The school must be managed by the Central/State/UT Government or a local body and have a UDISE+ code.</li><li>Selection is through challenge mode, where the school must meet prescribed benchmarks.</li><li>The scheme is not for opening new schools, but for upgrading selected existing schools.</li></ul><h3>Documents</h3><ul><li>Parents/students do not need to submit any separate document.</li><li>At the school level, UDISE+ data and the online application are required.</li></ul><h3>How to avail / apply</h3><ol><li>Check the list of PM SHRI schools in your district/block on the official website pmshri.education.gov.in.</li><li>Admission rules are the same as in regular government schools; contact the school for dates and procedure.</li><li>For school administrations: apply online in challenge mode when the portal opens.</li></ol><p><b>Note:</b> Be cautious if anyone demands a separate fee or payment to an agent for admission to a PM SHRI school, and inform the district education officer. Confirm selected schools only from the official website.</p>"}},
{id:"samagra-shiksha",category:"shiksha",column:"govt",state:"all",date:"2026-12-24",title:{hi:"Samagra Shiksha: Pre-school se Class 12 tak ek hi shiksha karyakram",en:"Samagra Shiksha: One School Education Programme from Pre-school to Class 12"},excerpt:{hi:"2018-19 se chala ye karyakram SSA, RMSA aur Teacher Education ko jodkar poori school shiksha ko ek saath majboot karta hai.",en:"Running since 2018-19, this programme merges SSA, RMSA and Teacher Education to strengthen the whole of school education together."},tags:["Samagra Shiksha","school shiksha","Class 12","shiksha"],official:{name:"Samagra Shiksha, Ministry of Education",url:"https://samagra.education.gov.in"},body:{hi:"<p>Samagra Shiksha school shiksha ka bada karyakram hai jo pre-school se lekar Class 12 tak ko ek hi nirantar vyavastha ke roop me dekhta hai. Ye 2018-19 se lagu hai aur isme pehle ki teen yojanayein — Sarva Shiksha Abhiyan (SSA), Rashtriya Madhyamik Shiksha Abhiyan (RMSA) aur Teacher Education — ek saath jod di gayi hain. Iska lakshya hai ki har bachche ko barabar avsar ke saath achhi shiksha mile aur seekhne ke parinaam behtar hon.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Vivaran</th><th>Jaankari</th></tr><tr><td>Dayra</td><td>Pre-school se Class 12 tak</td></tr><tr><td>Shuruaat</td><td>2018-19</td></tr><tr><td>Jodi gayi yojanayein</td><td>SSA, RMSA aur Teacher Education</td></tr><tr><td>Lakshya</td><td>Barabar avsar, samaveshi aur gunvatta wali shiksha</td></tr><tr><td>Official website</td><td>samagra.education.gov.in</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Ye mukhya roop se sarkari school vyavastha ko sahayata dene wala karyakram hai, kisi vyakti ko seedha nakad labh dene wali yojana nahi hai.</li><li>Iske tahat schoolon ko buniyadi suvidha, shikshak prashikshan, digital shiksha, vyavasayik shiksha aur samaveshi shiksha jaise kaamo me sahayata milti hai.</li><li>Bachcho ko labh school ke madhyam se milta hai, jaise behtar suvidha aur padhai ka mahaul.</li></ul><h3>Dastavej</h3><ul><li>Abhibhavak/bachche ko iske liye alag se koi form ya dastavej nahi dena hota.</li><li>Dakhile ke liye school ke aam niyam lagu hote hain.</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Bachche ka dakhila najdeeki sarkari school me karayein, wahi se karyakram ka labh milega.</li><li>School ki suvidha ya padhai se judi dikkat ho to pradhanacharya/SMC se baat karein.</li><li>Karyakram ki vistarit jaankari ke liye samagra.education.gov.in dekhein.</li></ol><p><b>Dhyaan dein:</b> Samagra Shiksha ke naam par koi vyakti scholarship ya paise dilane ka vaada karke fees maange to savdhaan rahein. Sahi jaankari hamesha school ya official website se hi lein.</p>",en:"<p>Samagra Shiksha is the overarching school education programme that treats education from pre-school to Class 12 as one continuum. It has been in place since 2018-19 and merges three earlier schemes — Sarva Shiksha Abhiyan (SSA), Rashtriya Madhyamik Shiksha Abhiyan (RMSA) and Teacher Education. Its goal is that every child gets quality education with equal opportunity and better learning outcomes.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Detail</th><th>Information</th></tr><tr><td>Coverage</td><td>Pre-school to Class 12</td></tr><tr><td>Started</td><td>2018-19</td></tr><tr><td>Schemes merged</td><td>SSA, RMSA and Teacher Education</td></tr><tr><td>Goal</td><td>Equal opportunity, inclusive and quality education</td></tr><tr><td>Official website</td><td>samagra.education.gov.in</td></tr></table><h3>Eligibility / conditions</h3><ul><li>This programme mainly supports the government school system; it is not a scheme giving direct cash benefit to an individual.</li><li>Under it, schools receive support for infrastructure, teacher training, digital education, vocational education and inclusive education.</li><li>Children benefit through the school, such as better facilities and a better learning environment.</li></ul><h3>Documents</h3><ul><li>Parents/students do not need any separate form or document for this.</li><li>Normal school admission rules apply.</li></ul><h3>How to avail / apply</h3><ol><li>Enrol the child in a nearby government school; the programme's benefits reach through the school.</li><li>For issues related to school facilities or teaching, speak to the head teacher or SMC.</li><li>For detailed programme information, visit samagra.education.gov.in.</li></ol><p><b>Note:</b> Be cautious if anyone promises a scholarship or money in the name of Samagra Shiksha and asks for a fee. Always take correct information from the school or the official website.</p>"}},
{ id:"ews-praman-patra", category:"documents", column:"govt", state:"all", date:"2026-12-24",
title:{hi:"EWS Praman Patra: ₹8 lakh aay seema, yogyata aur aavedan kaise karein",en:"EWS Certificate: ₹8 lakh income limit, eligibility and how to apply"},
excerpt:{hi:"Aarthik roop se kamzor varg (EWS) ke liye Income and Asset Certificate chahiye. Parivar ki kul saalana aay ₹8 lakh se kam honi chahiye.",en:"EWS reservation needs an Income and Asset Certificate. Family gross annual income must be below ₹8 lakh."},
tags:["ews","ews praman patra","income asset certificate","aay seema","reservation"],
official:{name:"PIB / DoPT (pib.gov.in)",url:"https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1703825&reg=3&lang=2"},
body:{hi:`<p>EWS (Economically Weaker Section) aarakshan ka laabh lene ke liye aavedak ko Income and Asset Certificate banana padta hai. Ye praman patra sarkari naukri aur shikshan sansthanon me EWS shreni ka daava karne ke kaam aata hai.</p><h3>Mukhya jaankari</h3><table class="info-table"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Praman patra ka naam</td><td>Income and Asset Certificate (EWS)</td></tr><tr><td>Aay seema</td><td>Parivar ki kul (gross) saalana aay ₹8 lakh se kam, aavedan wale varsh se pehle ke vittiya varsh ki</td></tr><tr><td>Aay ke srot</td><td>Vetan, krishi, vyapaar, pesha aadi sabhi srot</td></tr><tr><td>Fees</td><td>Rajya/portal ke hisaab se alag ho sakti hai, portal par check karein</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Aavedak SC, ST ya OBC aarakshan ke dayre me na aata ho.</li><li>Parivar ki kul saalana aay ₹8 lakh se kam ho.</li><li>Parivar ke paas 5 acre ya usse adhik krishi bhoomi na ho.</li><li>1000 varg feet ya usse bada aawasiya flat na ho.</li><li>Adhisuchit nagar palika kshetra me 100 varg gaj ya usse bada, aur anya kshetra me 200 varg gaj ya usse bada aawasiya plot na ho.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar card aur photo</li><li>Aay sambandhi dastavej / swaghoshna patra</li><li>Nivaas praman aur parivar ka vivaran</li><li>Sampatti se sambandhit jaankari, jaisa portal/tehsil maange</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Apne rajya ke e-District / rajya seva portal par jaayein, UP me edistrict.up.gov.in dekhein.</li><li>Aay / EWS praman patra seva chunein aur registration karke login karein.</li><li>Form me parivar, aay aur sampatti ki sahi jaankari bharein.</li><li>Dastavej upload karke aavedan submit karein aur aavedan sankhya note karein.</li><li>Jaach ke baad praman patra portal se download karein.</li></ol><p><b>Dhyaan dein:</b> Kendriya naukri ke liye praman patra nirdharit format me aur adhikrit adhikari dwara jaari hona chahiye. Bharti vigyapan me maanga gaya vittiya varsh aur format zaroor check karein.</p>`,
en:`<p>To claim EWS (Economically Weaker Section) reservation, an applicant needs an Income and Asset Certificate. It is used for EWS claims in government jobs and educational admissions.</p><h3>Key information</h3><table class="info-table"><tr><th>Point</th><th>Detail</th></tr><tr><td>Certificate name</td><td>Income and Asset Certificate (EWS)</td></tr><tr><td>Income limit</td><td>Family gross annual income below ₹8 lakh, for the financial year before the year of application</td></tr><tr><td>Income sources</td><td>Salary, agriculture, business, profession and all other sources</td></tr><tr><td>Fee</td><td>May differ by state/portal, check on the portal</td></tr></table><h3>Eligibility / conditions</h3><ul><li>The applicant should not be covered under SC, ST or OBC reservation.</li><li>Family gross annual income must be below ₹8 lakh.</li><li>The family should not own 5 acres or more of agricultural land.</li><li>No residential flat of 1000 sq ft or more.</li><li>No residential plot of 100 sq yards or more in notified municipalities, or 200 sq yards or more elsewhere.</li></ul><h3>Documents</h3><ul><li>Aadhaar card and photograph</li><li>Income documents / self-declaration</li><li>Residence proof and family details</li><li>Asset details as asked by the portal/tehsil</li></ul><h3>How to apply</h3><ol><li>Go to your state's e-District / state services portal; in UP, see edistrict.up.gov.in.</li><li>Choose the income / EWS certificate service, register and log in.</li><li>Fill correct family, income and asset details in the form.</li><li>Upload documents, submit and note the application number.</li><li>After verification, download the certificate from the portal.</li></ol><p><b>Note:</b> For central jobs the certificate must be in the prescribed format and issued by an authorised officer. Always check the financial year and format asked in the recruitment notice.</p>`}},
{ id:"obc-non-creamy-layer-praman-patra", category:"documents", column:"govt", state:"all", date:"2026-12-24",
title:{hi:"OBC Non-Creamy Layer Praman Patra: kise milega, online aavedan kaise karein",en:"OBC Non-Creamy Layer Certificate: who can get it and how to apply online"},
excerpt:{hi:"OBC aarakshan ke liye jaati praman patra ke saath non-creamy layer ki sthiti zaroori hai. UP me aavedan e-District/e-Sathi portal se hota hai.",en:"OBC reservation needs a caste certificate with non-creamy layer status. In UP, apply through e-District/e-Sathi."},
tags:["obc","non creamy layer","jati praman patra","edistrict","caste certificate"],
official:{name:"e-District UP (edistrict.up.gov.in)",url:"https://edistrict.up.gov.in"},
body:{hi:`<p>OBC (Other Backward Classes) shreni ke aavedakon ko sarkari naukri aur pravesh me aarakshan ke liye jaati praman patra chahiye, jisme non-creamy layer ki sthiti spasht ho. Creamy layer me aane wale parivaron ko OBC aarakshan ka laabh nahi milta.</p><h3>Mukhya jaankari</h3><table class="info-table"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Seva</td><td>Jaati praman patra (OBC non-creamy layer)</td></tr><tr><td>UP portal</td><td>edistrict.up.gov.in / e-Sathi citizen login</td></tr><tr><td>Jaari karne wala adhikari</td><td>Tehsildar (jaach ke baad)</td></tr><tr><td>Fees / samay</td><td>Portal par check karein</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Aavedak ki jaati sambandhit rajya/kendra ki OBC soochi me shamil ho.</li><li>Parivar creamy layer ki sharton me na aata ho; aay aur mata-pita ke pad sambandhi niyam laagu hote hain.</li><li>UP ke aavedak ke liye UP ka nivaasi hona chahiye.</li><li>Kendriya naukri ke liye kendriya format aur kendriya OBC soochi dekhein, rajya format har jagah nahi chalta.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar card aur photo (Aadhaar e-KYC ke liye mobile number link ho)</li><li>Swaghoshna patra (self-declaration)</li><li>Gram Pradhan / Ward Councillor ka praman ya jaati sambandhi dastavej</li><li>Nivaas praman</li></ul><h3>Kaise karein / aavedan</h3><ol><li>edistrict.up.gov.in par Citizen Login (e-Sathi) chunein aur registration karein.</li><li>Login karke Aadhaar e-KYC poora karein.</li><li>Revenue vibhag ki sevaon me Jaati Praman Patra chunein aur OBC shreni select karein.</li><li>Form bharein, dastavej upload karein aur shulk online jama karein.</li><li>Aavedan sankhya se status dekhein; jaach ke baad praman patra download karein.</li></ol><p><b>Dhyaan dein:</b> Non-creamy layer ki sthiti aay ke saath badal sakti hai, isliye bharti/pravesh ke samay haal me jaari praman patra maanga ja sakta hai. Vigyapan ki shart zaroor padhein.</p>`,
en:`<p>OBC (Other Backward Classes) applicants need a caste certificate showing non-creamy layer status for reservation in government jobs and admissions. Families in the creamy layer do not get OBC reservation benefit.</p><h3>Key information</h3><table class="info-table"><tr><th>Point</th><th>Detail</th></tr><tr><td>Service</td><td>Caste certificate (OBC non-creamy layer)</td></tr><tr><td>UP portal</td><td>edistrict.up.gov.in / e-Sathi citizen login</td></tr><tr><td>Issuing officer</td><td>Tehsildar (after verification)</td></tr><tr><td>Fee / time</td><td>Check on the portal</td></tr></table><h3>Eligibility / conditions</h3><ul><li>The applicant's caste must be in the relevant state/central OBC list.</li><li>The family must not fall in the creamy layer; income and parents' post related rules apply.</li><li>UP applicants should be residents of Uttar Pradesh.</li><li>For central jobs, check the central format and central OBC list; a state format may not be accepted everywhere.</li></ul><h3>Documents</h3><ul><li>Aadhaar card and photograph (mobile linked for Aadhaar e-KYC)</li><li>Self-declaration</li><li>Certificate from Gram Pradhan / Ward Councillor or caste related document</li><li>Residence proof</li></ul><h3>How to apply</h3><ol><li>Choose Citizen Login (e-Sathi) on edistrict.up.gov.in and register.</li><li>Log in and complete Aadhaar e-KYC.</li><li>Select Caste Certificate under Revenue services and choose OBC category.</li><li>Fill the form, upload documents and pay the fee online.</li><li>Track status with the application number and download the certificate after verification.</li></ol><p><b>Note:</b> Non-creamy layer status can change with income, so a recently issued certificate may be asked at recruitment/admission. Always read the notice conditions.</p>`}},
{ id:"vivah-panjikaran-up", category:"documents", column:"govt", state:"up", date:"2026-12-24",
title:{hi:"Vivah Panjikaran UP: Marriage Certificate online kaise banwayein",en:"Marriage Registration UP: How to get a marriage certificate online"},
excerpt:{hi:"UP me vivah panjikaran IGRS UP portal se online shuru hota hai. Form ke baad dono pati-patni aur do gavaahon ko karyalaya jaana pad sakta hai.",en:"In UP, marriage registration starts online on the IGRS UP portal. After the form, the couple and two witnesses may need to visit the office."},
tags:["vivah panjikaran","marriage certificate","igrsup","up","shaadi certificate"],
official:{name:"IGRS UP (igrsup.gov.in)",url:"https://igrsup.gov.in"},
body:{hi:`<p>Vivah panjikaran se shaadi ka sarkari record banta hai aur marriage certificate milta hai. Ye dastavej passport, visa, bank, naam badalne aur anya sarkari kaamon me kaam aata hai. UP me ye seva Stamp and Registration vibhag ke IGRS UP portal par uplabdh hai.</p><h3>Mukhya jaankari</h3><table class="info-table"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Portal</td><td>igrsup.gov.in (Marriage Registration)</td></tr><tr><td>Niyam</td><td>Uttar Pradesh Vivah Panjikaran Niyamavali, 2017</td></tr><tr><td>Karyalaya</td><td>Chuna gaya Sub-Registrar karyalaya</td></tr><tr><td>Fees</td><td>Portal par check karein</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Shaadi ho chuki ho aur vivah ki taarikh, sthan sahi bhara jaaye.</li><li>Var ki umar kam se kam 21 varsh aur vadhu ki umar kam se kam 18 varsh honi chahiye.</li><li>Dono pakshon aur do gavaahon ki pehchan, umar aur pate ka praman chahiye.</li><li>Galat dastavej ya shapath patra milne par panjikaran radd ho sakta hai.</li></ul><h3>Dastavej</h3><ul><li>Var-vadhu ki haal ki photo</li><li>Dono ke pehchan, umar aur pate ke praman (jaise Aadhaar)</li><li>Do gavaahon ke pehchan, umar aur pate ke praman</li><li>Portal par diye format me notarised shapath patra (affidavit)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>igrsup.gov.in kholein aur Marriage Registration me naya aavedan shuru karein.</li><li>Var, vadhu, vivah aur gavaahon ka vivaran Hindi aur English dono me bharein.</li><li>Sub-Registrar karyalaya chunein aur photo, praman aur shapath patra upload karein.</li><li>Preview dhyaan se check karke form save karein; aavedan sankhya aur password sambhal kar rakhein.</li><li>Shulk online jama karein aur nirdharit samay me mool dastavejon ke saath karyalaya jaakar jaach/sign poora karein.</li></ol><p><b>Dhyaan dein:</b> Naam ki spelling, janm taarikh aur vivah taarikh har dastavej se milakar bharein, kyunki certificate me wahi chhapega. Fees aur karyalaya jaane ki prakriya portal par check karein.</p>`,
en:`<p>Marriage registration creates an official record of marriage and gives a marriage certificate. It is useful for passport, visa, bank, name change and other official work. In UP this service is on the Stamp and Registration Department's IGRS UP portal.</p><h3>Key information</h3><table class="info-table"><tr><th>Point</th><th>Detail</th></tr><tr><td>Portal</td><td>igrsup.gov.in (Marriage Registration)</td></tr><tr><td>Rules</td><td>Uttar Pradesh Marriage Registration Rules, 2017</td></tr><tr><td>Office</td><td>Chosen Sub-Registrar office</td></tr><tr><td>Fee</td><td>Check on the portal</td></tr></table><h3>Eligibility / conditions</h3><ul><li>The marriage should already have taken place, with correct date and place.</li><li>The groom should be at least 21 years and the bride at least 18 years old.</li><li>Identity, age and address proofs of both spouses and two witnesses are needed.</li><li>Registration can be cancelled if any proof or affidavit is found wrong.</li></ul><h3>Documents</h3><ul><li>Recent photographs of bride and groom</li><li>Identity, age and address proofs of both (such as Aadhaar)</li><li>Identity, age and address proofs of two witnesses</li><li>Notarised affidavit in the format given on the portal</li></ul><h3>How to apply</h3><ol><li>Open igrsup.gov.in and start a new application under Marriage Registration.</li><li>Fill groom, bride, marriage and witness details in both Hindi and English.</li><li>Choose the Sub-Registrar office and upload photos, proofs and affidavits.</li><li>Check the preview carefully, save the form and keep the application number and password safe.</li><li>Pay the fee online and visit the office with original documents within the given time for verification and signatures.</li></ol><p><b>Note:</b> Match name spelling, dates of birth and marriage date with every document, as the same will be printed on the certificate. Check the fee and office-visit process on the portal.</p>`}},
{ id:"mrityu-praman-patra-up", category:"documents", column:"govt", state:"up", date:"2026-12-24",
title:{hi:"Mrityu Praman Patra: 21 din me panjikaran, online aavedan aur download",en:"Death Certificate: registration within 21 days, online application and download"},
excerpt:{hi:"Mrityu ka panjikaran aam taur par 21 din ke andar karana chahiye. Der hone par late fee aur anumati ki zaroorat pad sakti hai.",en:"A death should normally be registered within 21 days. Delay may need a late fee and permission."},
tags:["mrityu praman patra","death certificate","crsorgi","edistrict","panjikaran"],
official:{name:"CRS Portal (crsorgi.gov.in)",url:"https://crsorgi.gov.in"},
body:{hi:`<p>Mrityu praman patra kisi vyakti ki mrityu ka sarkari record hai. Ye varasat, bank khata, bima claim, pension aur sampatti ke kaamon me zaroori hota hai. Panjikaran usi kshetra me hota hai jahan mrityu hui ho.</p><h3>Mukhya jaankari</h3><table class="info-table"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Panjikaran samay</td><td>Aam taur par mrityu ke 21 din ke andar</td></tr><tr><td>Portal</td><td>crsorgi.gov.in, UP me e-District/e-Sathi aur shahari kshetra me nagar nikay seva bhi dekhein</td></tr><tr><td>Jaari karne wala</td><td>Sthaniya Registrar (Gram Panchayat / Nagar Palika / Nagar Nigam)</td></tr><tr><td>Fees</td><td>Portal par check karein</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Asptal me mrityu ho to asptal dwara soochna di jaati hai.</li><li>Ghar par mrityu ho to parivar ke mukhiya ya nikat sambandhi ko sthaniya registrar ko soochna deni chahiye.</li><li>21 din ke baad late fee, aur adhik der hone par sambandhit adhikari/magistrate ki anumati lag sakti hai.</li><li>Naam, taarikh aur sthan bilkul sahi bharein, sudhaar me samay lagta hai.</li></ul><h3>Dastavej</h3><ul><li>Asptal/doctor ka mrityu kaaran praman, yadi uplabdh ho</li><li>Mritak ka pehchan praman, jaise Aadhaar</li><li>Soochna dene wale ka pehchan praman</li><li>Mrityu ki taarikh aur sthan se sambandhit jaankari</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Pehle mrityu ka panjikaran sthaniya registrar ke paas karayein, yadi asptal ne na kiya ho.</li><li>Online ke liye crsorgi.gov.in ya UP e-District/e-Sathi portal par jaayein.</li><li>Mrityu praman patra seva chunein, form bharein aur dastavej upload karein.</li><li>Shulk, yadi laagu ho, online jama karke aavedan sankhya note karein.</li><li>Jaach ke baad praman patra portal se download karein ya registrar karyalaya se lein.</li></ol><p><b>Dhyaan dein:</b> Kaun sa portal aapke kshetra ke liye laagu hai, ye nagar nikay/Gram Panchayat ya portal par check karein. Purane record ke liye e-Sathi par bhi seva dekhein.</p>`,
en:`<p>A death certificate is the official record of a person's death. It is needed for succession, bank accounts, insurance claims, pension and property work. Registration is done in the area where the death occurred.</p><h3>Key information</h3><table class="info-table"><tr><th>Point</th><th>Detail</th></tr><tr><td>Registration time</td><td>Normally within 21 days of death</td></tr><tr><td>Portal</td><td>crsorgi.gov.in; in UP also check e-District/e-Sathi and municipal services in urban areas</td></tr><tr><td>Issued by</td><td>Local Registrar (Gram Panchayat / Nagar Palika / Nagar Nigam)</td></tr><tr><td>Fee</td><td>Check on the portal</td></tr></table><h3>Eligibility / conditions</h3><ul><li>If death occurs in a hospital, the hospital reports it.</li><li>For a death at home, the head of household or a close relative should inform the local registrar.</li><li>After 21 days a late fee, and for longer delay permission of the concerned officer/magistrate, may be needed.</li><li>Fill name, date and place exactly correctly, as correction takes time.</li></ul><h3>Documents</h3><ul><li>Medical certificate of cause of death from hospital/doctor, if available</li><li>Identity proof of the deceased, such as Aadhaar</li><li>Identity proof of the informant</li><li>Details of date and place of death</li></ul><h3>How to apply</h3><ol><li>First get the death registered with the local registrar, if the hospital has not done it.</li><li>For online service, go to crsorgi.gov.in or the UP e-District/e-Sathi portal.</li><li>Choose the death certificate service, fill the form and upload documents.</li><li>Pay the fee online if applicable and note the application number.</li><li>After verification, download the certificate from the portal or collect it from the registrar office.</li></ol><p><b>Note:</b> Check with your municipal body/Gram Panchayat or on the portal which portal applies to your area. For older records, also check the service on e-Sathi.</p>`}},
{ id:"aadhaar-pvc-card-order", category:"documents", column:"govt", state:"all", date:"2026-12-24",
title:{hi:"Aadhaar PVC Card order: myAadhaar se ghar baithe kaise mangwayein",en:"Aadhaar PVC Card order: How to order it home from myAadhaar"},
excerpt:{hi:"PVC Aadhaar card wallet me rakhne layak mazboot plastic card hai. UIDAI ke myAadhaar portal se online order hota hai, fees ₹75 dikhayi gayi hai.",en:"The PVC Aadhaar card is a durable wallet-size plastic card. Order it online from UIDAI's myAadhaar portal; the fee shown is ₹75."},
tags:["aadhaar pvc","pvc card","myaadhaar","uidai","aadhaar order"],
official:{name:"myAadhaar UIDAI (myaadhaar.uidai.gov.in)",url:"https://myaadhaar.uidai.gov.in"},
body:{hi:`<p>Aadhaar PVC card kagaz wale Aadhaar ka mazboot plastic roop hai, jo wallet me aasani se rakha ja sakta hai. Is par photo, jansankhyik vivaran aur secure QR code hota hai. Order sirf UIDAI ke official portal/app se karein.</p><h3>Mukhya jaankari</h3><table class="info-table"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Portal</td><td>myaadhaar.uidai.gov.in (Order Aadhaar PVC Card)</td></tr><tr><td>Fees</td><td>₹75 (UIDAI myAadhaar page par dikhayi gayi fees; bhugtan se pehle portal par check karein)</td></tr><tr><td>Delivery</td><td>Aadhaar me darj pate par Speed Post se</td></tr><tr><td>OTP</td><td>Mobile OTP ki zaroorat padti hai</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Aavedak ke paas Aadhaar number hona chahiye.</li><li>Card usi pate par bheja jaata hai jo Aadhaar me darj hai, alag delivery pata nahi diya ja sakta.</li><li>Pata galat ho to pehle Aadhaar me pata update karayein, phir PVC order karein.</li><li>Har vyakti ke card ke liye alag order karna hota hai.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar number / VID / enrolment ID, jaisa portal maange</li><li>OTP ke liye mobile number</li><li>Online bhugtan ke liye UPI/card/net banking</li></ul><h3>Kaise karein / aavedan</h3><ol><li>myaadhaar.uidai.gov.in kholein aur Order Aadhaar PVC Card chunein.</li><li>Aadhaar number aur captcha bharkar OTP mangwayein.</li><li>OTP daalkar apna vivaran aur pata check karein.</li><li>Fees online jama karein aur Service Request Number (SRN) note karein.</li><li>SRN se portal par order status check karein; card Speed Post se darj pate par aayega.</li></ol><p><b>Dhyaan dein:</b> Nakli website se bachein. Sirf uidai.gov.in aur myaadhaar.uidai.gov.in ka upyog karein, aur kisi ko OTP na batayein.</p>`,
en:`<p>The Aadhaar PVC card is a durable plastic form of Aadhaar that fits easily in a wallet. It carries the photograph, demographic details and a secure QR code. Order only from UIDAI's official portal/app.</p><h3>Key information</h3><table class="info-table"><tr><th>Point</th><th>Detail</th></tr><tr><td>Portal</td><td>myaadhaar.uidai.gov.in (Order Aadhaar PVC Card)</td></tr><tr><td>Fee</td><td>₹75 (fee shown on UIDAI's myAadhaar page; check on the portal before paying)</td></tr><tr><td>Delivery</td><td>By Speed Post to the address recorded in Aadhaar</td></tr><tr><td>OTP</td><td>Mobile OTP is required</td></tr></table><h3>Eligibility / conditions</h3><ul><li>The applicant must have an Aadhaar number.</li><li>The card is sent to the address recorded in Aadhaar; a different delivery address cannot be given.</li><li>If the address is wrong, update it in Aadhaar first, then order the PVC card.</li><li>A separate order is needed for each person's card.</li></ul><h3>Documents</h3><ul><li>Aadhaar number / VID / enrolment ID, as asked on the portal</li><li>Mobile number for OTP</li><li>UPI/card/net banking for online payment</li></ul><h3>How to apply</h3><ol><li>Open myaadhaar.uidai.gov.in and choose Order Aadhaar PVC Card.</li><li>Enter the Aadhaar number and captcha and request the OTP.</li><li>Enter the OTP and check your details and address.</li><li>Pay the fee online and note the Service Request Number (SRN).</li><li>Check order status on the portal with the SRN; the card will arrive by Speed Post at the recorded address.</li></ol><p><b>Note:</b> Avoid fake websites. Use only uidai.gov.in and myaadhaar.uidai.gov.in, and never share your OTP with anyone.</p>`}},
{ id:"national-savings-certificate-nsc-2026", category:"finance", column:"govt", state:"all", date:"2026-12-24", title:{hi:"National Savings Certificate (NSC): 5 Saal Ki Sarkari Bachat Yojana", en:"National Savings Certificate (NSC): 5-Year Government Savings Scheme"}, excerpt:{hi:"NSC post office se milne wala 5 saal ka praman-patra hai. Byaj har saal judta hai aur maturity par ek saath milta hai. Vartaman dar official site par check karein.", en:"NSC is a 5-year certificate available at post offices. Interest accrues yearly and is paid at maturity. Check the current rate on the official site."}, tags:["NSC","National Savings Certificate","post office","bachat yojana","finance"], official:{name:"India Post - National Savings Certificates (VIII Issue) Scheme, 2019", url:"https://www.indiapost.gov.in/documents/offerings/schemesandservices/posb/NationalSavingsCertificates(VIIIthIssue)Scheme2019English.pdf"}, body:{hi:"<p>National Savings Certificate, jise aam bol-chaal me NSC kaha jata hai, kendra sarkar ki chhoti bachat yojanaon me se ek hai. Isme ek baar paisa jama karke praman-patra liya jata hai aur poori rakam byaj ke saath maturity par milti hai, beech me har mahine ya har timahi byaj nahi milta.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Yojana</th><td>National Savings Certificate (VIII Issue)</td></tr><tr><th>Maturity avadhi</th><td>Jama ki tareekh se 5 saal</td></tr><tr><th>Byaj</th><td>Har saal judta hai, maturity par bhugtan hota hai; vartaman dar official site par check karein</td></tr><tr><th>Kahan milega</th><td>Post office</td></tr><tr><th>Samay se pehle band karna</th><td>Aam taur par nahi; keval vishesh paristhitiyon me niyamo ke anusaar</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Yojana ke niyamo ke anusaar patra vyakti apne naam, sanyukt naam ya nabalig ke liye abhibhavak ke madhyam se khata khol sakta hai.</li><li>Nyuntam jama aur uske gunank ki jaankari khata kholte samay post office se pusht kar lein.</li><li>Paisa 5 saal ke liye bandha rehta hai, isliye wahi rakam lagayein jiski beech me zaroorat na pade.</li><li>Kar sambandhi labh aapke chune gaye tax regime aur vartaman niyamo par nirbhar karta hai.</li></ul><h3>Dastavej</h3><ul><li>Pahchan aur pate ka praman (KYC dastavej)</li><li>PAN sambandhi jaankari, yadi post office maange</li><li>Photo, yadi aavedan form me aavashyak ho</li><li>Nominee ki jaankari</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Nikat ke post office jayein aur NSC ke liye aavedan form lein.</li><li>Form me naam, jama rakam aur nominee ki sahi jaankari bharein.</li><li>KYC dastavej jama karke rakam ka bhugtan karein.</li><li>Passbook ya praman-patra sambandhi raseed sambhal kar rakhein aur maturity tareekh note kar lein.</li><li>Maturity par nirdharit form ke saath sambandhit post office me bhugtan ke liye aavedan karein.</li></ol><p><b>Dhyaan dein:</b> Chhoti bachat yojanaon ki byaj dar samay-samay par badalti hai. Khata kholne se pehle vartaman dar official site par check karein aur kisi agent ke vaade par bharosa na karein.</p>", en:"<p>The National Savings Certificate, commonly called NSC, is one of the Central Government's small savings schemes. You make a one-time deposit and receive the full amount with interest at maturity; there is no monthly or quarterly interest payout in between.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Scheme</th><td>National Savings Certificate (VIII Issue)</td></tr><tr><th>Maturity period</th><td>5 years from the date of deposit</td></tr><tr><th>Interest</th><td>Accrues every year and is paid at maturity; check the current rate on the official site</td></tr><tr><th>Where available</th><td>Post offices</td></tr><tr><th>Early closure</th><td>Not ordinarily allowed; only in specified situations under the rules</td></tr></table><h3>Eligibility / conditions</h3><ul><li>An eligible individual may open an account in a single name, jointly, or for a minor through a guardian, as per scheme rules.</li><li>Confirm the minimum deposit and its multiples at the post office before opening.</li><li>The money stays locked for 5 years, so invest only an amount you will not need midway.</li><li>Tax benefits depend on your chosen tax regime and the rules in force.</li></ul><h3>Documents</h3><ul><li>Identity and address proof (KYC documents)</li><li>PAN details, if asked by the post office</li><li>Photograph, if required in the application form</li><li>Nominee details</li></ul><h3>How to apply</h3><ol><li>Visit a nearby post office and collect the NSC application form.</li><li>Fill in your name, deposit amount and nominee details correctly.</li><li>Submit KYC documents and pay the deposit amount.</li><li>Keep the passbook or certificate receipt safely and note the maturity date.</li><li>At maturity, apply for payment at the concerned post office in the prescribed form.</li></ol><p><b>Note:</b> Interest rates on small savings schemes change from time to time. Check the current rate on the official site before opening an account and do not rely on promises made by any agent.</p>"} },
{ id:"kisan-vikas-patra-kvp-2026", category:"finance", column:"govt", state:"all", date:"2026-12-24", title:{hi:"Kisan Vikas Patra (KVP): Jama Rakam Maturity Par Dugni", en:"Kisan Vikas Patra (KVP): Deposit Doubles at Maturity"}, excerpt:{hi:"KVP me jama rakam maturity par dugni hoti hai. Dugna hone ki avadhi khata kholte samay ki byaj dar par nirbhar karti hai, isliye vartaman dar official site par check karein.", en:"In KVP the deposit doubles at maturity. The doubling period depends on the interest rate at account opening, so check the current rate on the official site."}, tags:["KVP","Kisan Vikas Patra","post office","bachat","finance"], official:{name:"National Savings Institute - Kisan Vikas Patra Scheme", url:"https://www.nsiindia.gov.in/writereaddata/SchemeRules/KisanVikasPatra.pdf"}, body:{hi:"<p>Kisan Vikas Patra, arthath KVP, kendra sarkar ki lambe samay wali bachat yojana hai. Iska mukhya aakarshan saral hai: jama ki gayi rakam maturity par dugni ho jati hai. Naam me kisan hone ke bawjud yah keval kisano ke liye seemit nahi hai, patra vyakti isme nivesh kar sakta hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Yojana</th><td>Kisan Vikas Patra</td></tr><tr><th>Maturity par rakam</th><td>Jama rakam ki dugni</td></tr><tr><th>Maturity avadhi</th><td>Khata kholte samay lagu byaj dar se tay hoti hai; avadhi khata kholte samay batayi jati hai</td></tr><tr><th>Byaj dar</th><td>Vartaman dar official site par check karein</td></tr><tr><th>Kahan milega</th><td>Post office aur adhikrit bank shakhaein, niyamo ke anusaar</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Patra vyakti apne naam, sanyukt naam ya nabalig ke liye abhibhavak ke roop me khata khol sakta hai.</li><li>Nyuntam jama aur uske gunank ki jaankari khata kholte samay pusht kar lein.</li><li>Samay se pehle bhugtan niyamo me di gayi avadhi aur sharton ke baad hi sambhav hota hai; shuru ke varsho me keval vishesh paristhitiyon me band ho sakta hai.</li><li>Yah lambe samay ka nivesh hai, isliye roz-marra ke kharch ke liye rakha paisa isme na lagayein.</li></ul><h3>Dastavej</h3><ul><li>Pahchan aur pate ka praman (KYC dastavej)</li><li>PAN sambandhi jaankari, yadi maangi jaye</li><li>Photo, yadi aavedan form me aavashyak ho</li><li>Nominee ki jaankari</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Post office ya adhikrit bank shakha me jakar KVP ka aavedan form lein.</li><li>Vartaman byaj dar aur paisa dugna hone ki avadhi adhikari se pusht karein.</li><li>Form bharkar KYC dastavej ke saath jama rakam ka bhugtan karein.</li><li>Passbook ya praman-patra aur maturity tareekh sambhal kar rakhein.</li><li>Maturity par nirdharit form se sambandhit karyalaya me bhugtan ke liye aavedan karein.</li></ol><p><b>Dhyaan dein:</b> Dugna hone ki avadhi har samay ek jaisi nahi rehti, kyunki vah byaj dar par nirbhar karti hai. Nivesh se pehle vartaman dar official site par check karein.</p>", en:"<p>Kisan Vikas Patra, or KVP, is a long-term Central Government savings scheme. Its main attraction is simple: the amount deposited doubles at maturity. Despite the word Kisan in its name, it is not limited to farmers; any eligible individual can invest.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Scheme</th><td>Kisan Vikas Patra</td></tr><tr><th>Amount at maturity</th><td>Double the deposit</td></tr><tr><th>Maturity period</th><td>Determined by the interest rate applicable when the account is opened; the period is stated at opening</td></tr><tr><th>Interest rate</th><td>Check the current rate on the official site</td></tr><tr><th>Where available</th><td>Post offices and authorised bank branches, as per rules</td></tr></table><h3>Eligibility / conditions</h3><ul><li>An eligible individual may open an account in a single name, jointly, or for a minor as guardian.</li><li>Confirm the minimum deposit and its multiples at the time of opening.</li><li>Early encashment is possible only after the period and on the conditions laid down in the rules; in the initial years it is allowed only in specified situations.</li><li>This is a long-term investment, so do not put money meant for daily expenses into it.</li></ul><h3>Documents</h3><ul><li>Identity and address proof (KYC documents)</li><li>PAN details, if asked</li><li>Photograph, if required in the application form</li><li>Nominee details</li></ul><h3>How to apply</h3><ol><li>Visit a post office or authorised bank branch and collect the KVP application form.</li><li>Confirm the current interest rate and the doubling period with the official.</li><li>Fill the form, submit KYC documents and pay the deposit amount.</li><li>Keep the passbook or certificate and the maturity date safely.</li><li>At maturity, apply for payment at the concerned office in the prescribed form.</li></ol><p><b>Note:</b> The doubling period is not always the same because it depends on the interest rate. Check the current rate on the official site before investing.</p>"} },
{ id:"senior-citizens-savings-scheme-scss-2026", category:"finance", column:"govt", state:"all", date:"2026-12-24", title:{hi:"Senior Citizens Savings Scheme (SCSS): Buzurgon Ke Liye Timahi Byaj", en:"Senior Citizens Savings Scheme (SCSS): Quarterly Interest for Seniors"}, excerpt:{hi:"60 saal ya usse adhik umr ke logon ke liye SCSS me ek-mushth jama par har timahi byaj milta hai. Avadhi 5 saal hai, vartaman dar official site par check karein.", en:"For people aged 60 or above, SCSS pays quarterly interest on a lump-sum deposit. The term is 5 years; check the current rate on the official site."}, tags:["SCSS","senior citizen","varishth nagrik","post office","pension bachat"], official:{name:"National Savings Institute - Senior Citizens Savings Scheme", url:"https://www.nsiindia.gov.in/(S(efopy32xvnvs4155guiiuz55))/InternalPage.aspx?Id_Pk=62"}, body:{hi:"<p>Senior Citizens Savings Scheme, arthath SCSS, varishth nagrikon ko niyamit aay dene ke uddeshya se banayi gayi sarkari bachat yojana hai. Isme ek-mushth rakam jama ki jati hai aur byaj har timahi me milta hai, jisse ghar kharch ke liye sthir aay bani rehti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Yojana</th><td>Senior Citizens Savings Scheme (SCSS)</td></tr><tr><th>Samanya yogyata</th><td>Khata kholne ki tareekh par 60 saal ya usse adhik umr</td></tr><tr><th>Avadhi</th><td>5 saal; niyamo ke anusaar aage badhayi ja sakti hai</td></tr><tr><th>Byaj bhugtan</th><td>Har timahi me</td></tr><tr><th>Byaj dar</th><td>Vartaman dar official site par check karein</td></tr><tr><th>Jama seema</th><td>Nyuntam aur adhiktam seema official jaankari se pusht karein</td></tr></table><h3>Yogyata / shartein</h3><ul><li>60 saal ya usse adhik umr ka vyakti khata khol sakta hai.</li><li>55 saal se 60 saal ke beech ke kuchh seva-nivritt vyaktiyon aur raksha sevaon ke seva-nivritt karmiyon ke liye vishesh pravdhan hain, jin par samay-seema samet shartein lagu hoti hain.</li><li>Ek vyakti ke sabhi SCSS khaton me kul jama nirdharit adhiktam seema se adhik nahi hona chahiye.</li><li>Samay se pehle khata band karne par niyamo ke anusaar katauti ho sakti hai.</li></ul><h3>Dastavej</h3><ul><li>Umr ka praman</li><li>Pahchan aur pate ka praman (KYC dastavej)</li><li>PAN sambandhi jaankari</li><li>Seva-nivritti sambandhi praman, yadi 60 saal se kam umr me vishesh pravdhan ke tahat aavedan ho</li><li>Nominee aur bank khate ki jaankari, byaj bhugtan ke liye</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Post office ya adhikrit bank shakha me jakar SCSS ka aavedan form lein.</li><li>Vartaman byaj dar, jama seema aur timahi bhugtan ki tareekhein pusht karein.</li><li>Form bharkar umr praman aur KYC dastavej ke saath jama rakam dein.</li><li>Byaj kis khate me aayega, yah sahi-sahi darj karayein aur passbook sambhal kar rakhein.</li><li>5 saal poore hone par bhugtan lein ya niyamo ke anusaar samay par vistaar ke liye aavedan karein.</li></ol><p><b>Dhyaan dein:</b> SCSS ka byaj kar ke dayre me aata hai aur dar samay-samay par badalti hai. Khata kholne se pehle vartaman dar official site par check karein.</p>", en:"<p>The Senior Citizens Savings Scheme, or SCSS, is a government savings scheme meant to give senior citizens a regular income. A lump sum is deposited and interest is paid every quarter, providing a steady income for household expenses.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Scheme</th><td>Senior Citizens Savings Scheme (SCSS)</td></tr><tr><th>General eligibility</th><td>Age 60 years or above on the date of opening the account</td></tr><tr><th>Term</th><td>5 years; extendable as per rules</td></tr><tr><th>Interest payment</th><td>Every quarter</td></tr><tr><th>Interest rate</th><td>Check the current rate on the official site</td></tr><tr><th>Deposit limits</th><td>Confirm the minimum and maximum limits from official information</td></tr></table><h3>Eligibility / conditions</h3><ul><li>An individual aged 60 years or above can open an account.</li><li>Special provisions exist for certain retired persons aged 55 to below 60 and for retired defence personnel, subject to conditions including time limits.</li><li>The total deposit across all SCSS accounts of one person must not exceed the prescribed maximum limit.</li><li>Premature closure may attract a deduction as per rules.</li></ul><h3>Documents</h3><ul><li>Proof of age</li><li>Identity and address proof (KYC documents)</li><li>PAN details</li><li>Proof of retirement, if applying below age 60 under the special provision</li><li>Nominee and bank account details for interest payment</li></ul><h3>How to apply</h3><ol><li>Visit a post office or authorised bank branch and collect the SCSS application form.</li><li>Confirm the current interest rate, deposit limits and quarterly payment dates.</li><li>Fill the form and deposit the amount along with age proof and KYC documents.</li><li>Ensure the account for interest credit is recorded correctly and keep the passbook safely.</li><li>On completion of 5 years, take payment or apply in time for extension as per rules.</li></ol><p><b>Note:</b> SCSS interest is taxable and the rate changes from time to time. Check the current rate on the official site before opening an account.</p>"} },
{ id:"post-office-recurring-deposit-rd-2026", category:"finance", column:"govt", state:"all", date:"2026-12-24", title:{hi:"Post Office Recurring Deposit (RD): Har Mahine Chhoti Bachat", en:"Post Office Recurring Deposit (RD): Small Monthly Savings"}, excerpt:{hi:"Post Office RD me har mahine nishchit kist jama karke 5 saal me ek badi rakam jodi ja sakti hai. Vartaman dar official site par check karein.", en:"With Post Office RD, a fixed monthly instalment builds a lump sum in 5 years. Check the current rate on the official site."}, tags:["post office RD","recurring deposit","mahina bachat","dak ghar","finance"], official:{name:"India Post - Post Office Savings Schemes", url:"https://www.indiapost.gov.in"}, body:{hi:"<p>Post Office Recurring Deposit, jise RD kaha jata hai, un logon ke liye upyukt hai jo ek-mushth badi rakam nahi laga sakte lekin har mahine thoda-thoda bacha sakte hain. Har mahine ek nishchit kist jama hoti hai aur avadhi poori hone par byaj samet rakam milti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Yojana</th><td>National Savings Recurring Deposit Account (Post Office RD)</td></tr><tr><th>Avadhi</th><td>5 saal, arthath 60 mahine ki kistein</td></tr><tr><th>Kist</th><td>Har mahine nishchit rakam; nyuntam kist official jaankari se pusht karein</td></tr><tr><th>Byaj</th><td>Niyamo ke anusaar samay-antaral par judta hai; vartaman dar official site par check karein</td></tr><tr><th>Kahan khulega</th><td>Post office; patra grahakon ke liye online suvidha bhi uplabdh ho sakti hai</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Patra vyakti akele ya sanyukt roop se, tatha nabalig ke liye abhibhavak khata khol sakta hai.</li><li>Kist ki rakam khata kholte samay tay hoti hai aur samanya roop se beech me badli nahi jati.</li><li>Kist samay par na jama karne par niyamo ke anusaar shulk lag sakta hai aur lagatar chook par khata prabhavit ho sakta hai.</li><li>Kuchh samay baad jama rakam ke aadhar par rin ki suvidha niyamo ke anusaar mil sakti hai.</li></ul><h3>Dastavej</h3><ul><li>Pahchan aur pate ka praman (KYC dastavej)</li><li>Photo, yadi aavedan form me aavashyak ho</li><li>Nominee ki jaankari</li><li>Post office bachat khate ki jaankari, yadi online kist deni ho</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Nikat ke post office jakar RD khata kholne ka form lein.</li><li>Apni mahine ki bachat kshamata ke anusaar kist ki rakam chunein.</li><li>Form aur KYC dastavej jama karke pehli kist dein.</li><li>Har mahine nirdharit tareekh se pehle kist jama karein; yadi suvidha uplabdh ho to auto-debit lagwa lein.</li><li>60 kistein poori hone par maturity rakam lein ya niyamo ke anusaar khata aage badhayein.</li></ol><p><b>Dhyaan dein:</b> RD ki byaj dar samay-samay par badalti hai aur RD par mila byaj kar ke dayre me aata hai. Khata kholne se pehle vartaman dar official site par check karein.</p>", en:"<p>The Post Office Recurring Deposit, called RD, suits people who cannot invest a large lump sum but can save a little every month. A fixed instalment is deposited each month and the amount with interest is paid when the term ends.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Scheme</th><td>National Savings Recurring Deposit Account (Post Office RD)</td></tr><tr><th>Term</th><td>5 years, that is, 60 monthly instalments</td></tr><tr><th>Instalment</th><td>A fixed amount every month; confirm the minimum instalment from official information</td></tr><tr><th>Interest</th><td>Credited at intervals as per rules; check the current rate on the official site</td></tr><tr><th>Where to open</th><td>Post office; online facility may also be available for eligible customers</td></tr></table><h3>Eligibility / conditions</h3><ul><li>An eligible individual can open an account singly or jointly, and a guardian can open one for a minor.</li><li>The instalment amount is fixed at opening and ordinarily cannot be changed midway.</li><li>Late instalments may attract a fee under the rules, and repeated defaults can affect the account.</li><li>A loan facility against deposits may be available after some time, as per rules.</li></ul><h3>Documents</h3><ul><li>Identity and address proof (KYC documents)</li><li>Photograph, if required in the application form</li><li>Nominee details</li><li>Post office savings account details, if instalments are to be paid online</li></ul><h3>How to apply</h3><ol><li>Visit a nearby post office and collect the RD account opening form.</li><li>Choose an instalment amount according to your monthly saving capacity.</li><li>Submit the form and KYC documents and pay the first instalment.</li><li>Deposit the instalment before the due date every month; set up auto-debit if the facility is available.</li><li>After 60 instalments, take the maturity amount or continue the account as per rules.</li></ol><p><b>Note:</b> The RD interest rate changes from time to time and interest earned on RD is taxable. Check the current rate on the official site before opening an account.</p>"} },
{ id:"income-tax-return-itr-e-filing-2026", category:"finance", column:"govt", state:"all", date:"2026-12-24", title:{hi:"Income Tax Return (ITR) E-Filing: Ghar Baithe Online Return Bharein", en:"Income Tax Return (ITR) E-Filing: File Your Return Online from Home"}, excerpt:{hi:"ITR aaykar vibhag ke official e-filing portal par muft me bhara ja sakta hai. Sahi form chunein, pehle se bhari jaankari jaanchein aur samay par e-verify zaroor karein.", en:"ITR can be filed free of cost on the Income Tax Department's official e-filing portal. Choose the right form, check pre-filled details and e-verify in time."}, tags:["ITR","income tax return","e-filing","aaykar","tax"], official:{name:"Income Tax Department - File Income Tax Return Online", url:"https://www.incometaxindia.gov.in/tax-services/file-income-tax-return"}, body:{hi:"<p>Income Tax Return, arthath ITR, ke madhyam se aap ek vitt varsh me apni aay, katautiyan aur diya gaya kar aaykar vibhag ko batate hain. Yah kaam aaykar vibhag ke official e-filing portal par online aur muft me kiya ja sakta hai, kisi daftar ke chakkar ki zaroorat nahi padti.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Seva</th><td>Income Tax Return e-filing</td></tr><tr><th>Official portal</th><td>incometax.gov.in e-filing portal</td></tr><tr><th>Shulk</th><td>Portal par return bharna muft hai</td></tr><tr><th>Login</th><td>Aam taur par PAN hi user ID hota hai</td></tr><tr><th>E-verification</th><td>Return jama karne ke baad nirdharit samay-seema ke andar verify karna zaroori hai</td></tr><tr><th>Antima tareekh</th><td>Har saal ki adhisoochna ke anusaar; official portal par jaanchein</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Aapki aay ke prakar ke anusaar sahi ITR form chunna zaroori hai, jaise vetan, vyapaar ya anya aay ke liye alag-alag form hote hain.</li><li>Kar slab, chhoot aur katauti ke niyam samay-samay par badalte hain; vartaman niyam official portal par jaanchein, andaze se rakam na bharein.</li><li>Portal par pehle se bhari gayi jaankari ko apne dastavejon se milakar hi aage badhein.</li><li>Return verify kiye bina prakriya poori nahi mani jati.</li></ul><h3>Dastavej</h3><ul><li>PAN aur Aadhaar sambandhi jaankari</li><li>Form 16, yadi vetanbhogi hain</li><li>Form 26AS aur Annual Information Statement (AIS) ki jaankari</li><li>Bank khaton ke byaj aur anya aay ke vivaran</li><li>Katauti ke daavon ke praman, yadi lagu hon</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Browser me khud official portal ka pata likhkar kholein aur PAN se login karein; pehli baar hai to pehle panjikaran karein.</li><li>Form 26AS aur AIS dekhkar vetan, byaj aur kata gaya kar (TDS) apne record se milayein.</li><li>E-File vibhag me jakar sahi varsh aur sahi ITR form chunein.</li><li>Pehle se bhari jaankari jaanchein, chhooti hui aay jodein aur ganana ki pushti karke return jama karein.</li><li>Jama karne ke turant baad Aadhaar OTP, net banking ya anya uplabdh madhyam se e-verify karein aur acknowledgement sambhal kar rakhein.</li></ol><p><b>Dhyaan dein:</b> Aaykar vibhag phone, email ya message par bank vivaran, PIN ya OTP nahi maangta. Refund ya notice ke naam par aaye sandigdh link par click na karein, keval official portal par hi login karein.</p>", en:"<p>Through an Income Tax Return, or ITR, you declare your income, deductions and tax paid in a financial year to the Income Tax Department. This can be done online and free of cost on the department's official e-filing portal, without visiting any office.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Service</th><td>Income Tax Return e-filing</td></tr><tr><th>Official portal</th><td>incometax.gov.in e-filing portal</td></tr><tr><th>Fee</th><td>Filing a return on the portal is free</td></tr><tr><th>Login</th><td>PAN is generally the user ID</td></tr><tr><th>E-verification</th><td>The return must be verified within the prescribed time limit after submission</td></tr><tr><th>Due date</th><td>As notified for each year; check on the official portal</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Choose the correct ITR form according to the type of your income; different forms apply to salary, business and other income.</li><li>Tax slabs, exemptions and deduction rules change from time to time; check the current rules on the official portal and do not enter figures by guesswork.</li><li>Proceed only after matching the pre-filled information on the portal with your own documents.</li><li>The process is not treated as complete until the return is verified.</li></ul><h3>Documents</h3><ul><li>PAN and Aadhaar details</li><li>Form 16, if you are a salaried person</li><li>Form 26AS and Annual Information Statement (AIS) details</li><li>Interest and other income details from bank accounts</li><li>Proof for deduction claims, if applicable</li></ul><h3>How to file</h3><ol><li>Type the official portal address yourself in the browser and log in with your PAN; register first if you are a first-time filer.</li><li>Check Form 26AS and AIS and match salary, interest and tax deducted (TDS) with your records.</li><li>Go to the e-File section and select the correct year and the correct ITR form.</li><li>Review the pre-filled details, add any missing income, confirm the computation and submit the return.</li><li>E-verify immediately after submission through Aadhaar OTP, net banking or another available mode, and keep the acknowledgement safely.</li></ol><p><b>Note:</b> The Income Tax Department does not ask for bank details, PIN or OTP over phone, email or message. Do not click suspicious links in the name of a refund or notice; log in only on the official portal.</p>"} },
{ id:"pm-krishi-sinchai-yojana-per-drop-more-crop", category:"kisan", column:"govt", state:"all", date:"2026-12-24", title:{hi:"PM Krishi Sinchai Yojana: Drip-Sprinkler par 55% tak subsidy, Per Drop More Crop me kaise milegi",en:"PM Krishi Sinchai Yojana: Up to 55% subsidy for drip-sprinkler under Per Drop More Crop"}, excerpt:{hi:"Chhote aur seemant kisaanon ko micro-irrigation par 55% aur anya kisaanon ko 45% sahayata milti hai. Jaaniye yogyata, dastavej aur aavedan ka sahi tarika.",en:"Small and marginal farmers get 55% and other farmers 45% assistance for micro-irrigation. Check eligibility, documents and how to apply."}, tags:["PMKSY","Per Drop More Crop","drip irrigation subsidy","sprinkler","kisan yojana"], official:{name:"PMKSY / Ministry of Agriculture and Farmers Welfare",url:"https://pmksy.gov.in/"}, body:{hi:"<p>Paani kam hai lekin fasal achhi chahiye, to khet me baadh ki tarah paani bharne ke bajaye boond-boond paani jad tak pahunchana zyada samajhdari hai. Pradhan Mantri Krishi Sinchai Yojana ke Per Drop More Crop (PDMC) hisse ka yahi maksad hai — drip aur sprinkler jaise micro-irrigation system lagane par sarkar kharch ka bada hissa sahayata ke roop me deti hai, taaki kam paani me zyada upaj ho sake.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Yojana</td><td>PM Krishi Sinchai Yojana — Per Drop More Crop (PDMC), ab PM-RKVY ke tahat chal rahi hai</td></tr><tr><td>Sahayata</td><td>Chhote/seemant kisaan: 55%, anya kisaan: 45% (manzoor unit cost par)</td></tr><tr><td>Adhiktam kshetra</td><td>Prati labharthi 5 hectare tak</td></tr><tr><td>System</td><td>Drip irrigation aur sprinkler irrigation</td></tr><tr><td>Phir kab milegi</td><td>Usi zameen par 7 saal baad dobara sahayata mil sakti hai</td></tr><tr><td>Aavedan</td><td>Rajya krishi/udyyan vibhag ya rajya ke micro-irrigation portal se</td></tr></table><p>Kuch rajya apne budget se iske upar extra top-up subsidy bhi dete hain, isliye kul sahayata rajya ke hisaab se alag ho sakti hai. Subsidy vendor ke bole hue daam par nahi, sarkar ke tay unit cost par banti hai.</p><h3>Yogyata / shartein</h3><ul><li>Aavedak kisaan ho aur uske paas kheti yogya zameen ka record ho.</li><li>System usi zameen par lage jiske liye aavedan kiya gaya hai, adhiktam 5 hectare tak.</li><li>Paani ka strot uplabdh hona chahiye, kyunki bina paani ke drip/sprinkler kaam nahi karega.</li><li>System rajya me panjikrit/manzoor company ka aur tay manak ke anusaar hona chahiye.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar card aur mobile number</li><li>Zameen ke kagaz — khatauni / bhulekh record</li><li>Bank passbook (DBT ke liye Aadhaar se juda khata behtar rehta hai)</li><li>Photo aur rajya portal par maangi gayi anya jaankari</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Apne rajya ke krishi ya udyyan vibhag ke micro-irrigation portal par jaakar panjikaran karein, ya jila/block karyalaya se sampark karein.</li><li>Zameen, fasal aur system (drip ya sprinkler) ki jaankari bhar kar aavedan jama karein.</li><li>Manzoori ke baad manzoor company/dealer se system lagwayein aur bill sambhal kar rakhein.</li><li>Vibhag ke adhikari sthal par jaanch (verification) karenge.</li><li>Jaanch sahi paaye jaane par subsidy DBT se seedha bank khate me bheji jaati hai.</li></ol><p><b>Dhyaan dein:</b> Pehle system kharid lene aur baad me aavedan karne par subsidy atke sakti hai, isliye pehle rajya portal/vibhag se prakriya aur us saal ki unit cost confirm karein. Koi bhi vyakti subsidy dilane ke naam par alag se paise maange to savdhaan rahein.</p>",en:"<p>If water is scarce but you still want a good crop, delivering water drop by drop to the roots works better than flooding the field. That is the idea behind Per Drop More Crop (PDMC), the micro-irrigation component linked to Pradhan Mantri Krishi Sinchai Yojana — the government bears a large share of the cost of drip and sprinkler systems so farmers get more crop per drop.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Scheme</td><td>PM Krishi Sinchai Yojana — Per Drop More Crop (PDMC), now implemented under PM-RKVY</td></tr><tr><td>Assistance</td><td>Small/marginal farmers: 55%, other farmers: 45% of approved unit cost</td></tr><tr><td>Maximum area</td><td>Up to 5 hectares per beneficiary</td></tr><tr><td>Systems</td><td>Drip irrigation and sprinkler irrigation</td></tr><tr><td>Repeat benefit</td><td>Assistance can be taken again for the same land after 7 years</td></tr><tr><td>Apply through</td><td>State agriculture/horticulture department or the state micro-irrigation portal</td></tr></table><p>Some states add a top-up subsidy from their own budget, so the total can differ by state. The subsidy is calculated on the government-approved unit cost, not on any price a vendor quotes.</p><h3>Eligibility / conditions</h3><ul><li>Applicant should be a farmer with records of cultivable land.</li><li>The system must be installed on the land applied for, up to 5 hectares.</li><li>A water source should be available, as drip/sprinkler cannot work without water.</li><li>The system should be from a state-registered/approved company and meet prescribed standards.</li></ul><h3>Documents</h3><ul><li>Aadhaar card and mobile number</li><li>Land papers — khatauni / land record</li><li>Bank passbook (an Aadhaar-linked account helps for DBT)</li><li>Photograph and any other details asked on the state portal</li></ul><h3>How to apply</h3><ol><li>Register on your state agriculture or horticulture department's micro-irrigation portal, or contact the district/block office.</li><li>Fill in land, crop and system (drip or sprinkler) details and submit the application.</li><li>After approval, get the system installed through an approved company/dealer and keep the bill safe.</li><li>Department officials will verify the installation on site.</li><li>Once verified, the subsidy is sent by DBT directly to your bank account.</li></ol><p><b>Note:</b> Buying the system first and applying later can stall the subsidy, so confirm the process and that year's unit cost with the state portal/department first. Be careful if anyone asks for extra money to get the subsidy released.</p>"} },
{ id:"paramparagat-krishi-vikas-yojana-jaivik-kheti", category:"kisan", column:"govt", state:"all", date:"2026-12-24", title:{hi:"Paramparagat Krishi Vikas Yojana: Jaivik kheti par 3 saal me Rs 31,500 prati hectare sahayata",en:"Paramparagat Krishi Vikas Yojana: Rs 31,500 per hectare over 3 years for organic farming"}, excerpt:{hi:"PKVY me jaivik kheti apnane wale kisaanon ko cluster ke zariye sahayata, prashikshan aur PGS pramanikaran milta hai. Poori jaankari padhein.",en:"Under PKVY, farmers adopting organic farming get assistance, training and PGS certification through clusters. Read the full details."}, tags:["PKVY","jaivik kheti","organic farming","PGS","kisan yojana"], official:{name:"PGS-India / Ministry of Agriculture and Farmers Welfare",url:"https://pgsindia-ncof.gov.in/"}, body:{hi:"<p>Rasayanik khaad aur keetnashak ka kharch badhta ja raha hai aur mitti ki sehat bhi bigad rahi hai. Paramparagat Krishi Vikas Yojana (PKVY) kisaanon ko jaivik kheti ki taraf le jaane ke liye hai — isme akele aavedan ki bajaye kisaan samuh/cluster bana kar judte hain, aur unhe jaivik input, prashikshan, pramanikaran aur bechne tak ki madad milti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Yojana</td><td>Paramparagat Krishi Vikas Yojana (PKVY)</td></tr><tr><td>Kul sahayata</td><td>Rs 31,500 prati hectare, 3 saal me</td></tr><tr><td>Seedha kisaan ko</td><td>Rs 15,000 prati hectare DBT se, jaivik input ke liye</td></tr><tr><td>Baaki sahayata</td><td>Marketing/packaging/branding Rs 4,500, pramanikaran Rs 3,000, prashikshan Rs 9,000 prati hectare</td></tr><tr><td>Tarika</td><td>Cluster (samuh) ke roop me, rajya krishi vibhag ke zariye</td></tr><tr><td>Pramanikaran</td><td>PGS (Participatory Guarantee System) ke tahat</td></tr></table><p>Dhyaan rahe, poore Rs 31,500 nakad nahi milte — Rs 15,000 prati hectare DBT se input ke liye milta hai, baaki rakam prashikshan, pramanikaran aur marketing jaise kaamon par cluster ke zariye kharch hoti hai.</p><h3>Yogyata / shartein</h3><ul><li>Kisaan jaivik kheti apnane ke liye taiyaar ho aur cluster me judne ko raazi ho.</li><li>Cluster rajya krishi vibhag dwara chune gaye kshetra me banta hai, isliye har gaon me turant shuru hona zaroori nahi.</li><li>Jaivik paddhati ke niyam manne honge — rasayanik khaad/keetnashak se doori aur record rakhna.</li><li>Utter-purvi rajyon ke liye alag yojana (MOVCDNER) chalti hai.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar card aur mobile number</li><li>Zameen ke kagaz — khatauni / bhulekh record</li><li>Bank passbook (DBT ke liye)</li><li>Photo</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Apne jile ke krishi vibhag ya block karyalaya se poochhein ki aapke kshetra me PKVY cluster ban raha hai ya nahi.</li><li>Cluster bane to kisaan samuh ke saath judkar panjikaran karwayein.</li><li>Prashikshan me bhaag lein aur jaivik input ki yojana banayein.</li><li>PGS pramanikaran ki prakriya cluster ke saath poori karein.</li><li>Upaj ko jaivik ke roop me bechne ke liye Jaivik Kheti portal jaise madhyam ka upyog kiya ja sakta hai.</li></ol><p><b>Dhyaan dein:</b> Ye vyaktigat online form wali yojana nahi hai; bina cluster ke akele aavedan se labh nahi milega. Apne rajya me is saal ke cluster aur niyam krishi vibhag/portal par check karein.</p>",en:"<p>Chemical fertiliser and pesticide costs keep rising and soil health keeps falling. Paramparagat Krishi Vikas Yojana (PKVY) is meant to move farmers towards organic farming — instead of applying alone, farmers join as a cluster, and receive support for organic inputs, training, certification and even marketing.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Scheme</td><td>Paramparagat Krishi Vikas Yojana (PKVY)</td></tr><tr><td>Total assistance</td><td>Rs 31,500 per hectare over 3 years</td></tr><tr><td>Directly to farmer</td><td>Rs 15,000 per hectare by DBT for organic inputs</td></tr><tr><td>Remaining support</td><td>Marketing/packaging/branding Rs 4,500, certification Rs 3,000, training Rs 9,000 per hectare</td></tr><tr><td>Mode</td><td>Through clusters, via the state agriculture department</td></tr><tr><td>Certification</td><td>Under PGS (Participatory Guarantee System)</td></tr></table><p>Note that the full Rs 31,500 is not paid in cash — Rs 15,000 per hectare comes by DBT for inputs, while the rest is spent through the cluster on training, certification and marketing.</p><h3>Eligibility / conditions</h3><ul><li>The farmer should be willing to adopt organic farming and join a cluster.</li><li>Clusters are formed in areas selected by the state agriculture department, so it may not start in every village immediately.</li><li>Organic practices must be followed — staying away from chemical fertilisers/pesticides and maintaining records.</li><li>A separate scheme (MOVCDNER) runs for the North-Eastern states.</li></ul><h3>Documents</h3><ul><li>Aadhaar card and mobile number</li><li>Land papers — khatauni / land record</li><li>Bank passbook (for DBT)</li><li>Photograph</li></ul><h3>How to apply</h3><ol><li>Ask your district agriculture department or block office whether a PKVY cluster is being formed in your area.</li><li>If a cluster is formed, register along with the farmer group.</li><li>Attend training and plan your organic inputs.</li><li>Complete the PGS certification process with the cluster.</li><li>Platforms like the Jaivik Kheti portal can be used to sell produce as organic.</li></ol><p><b>Note:</b> This is not an individual online-form scheme; applying alone without a cluster will not bring the benefit. Check this year's clusters and rules with your state agriculture department/portal.</p>"} },
{ id:"day-nrlm-mahila-swayam-sahayata-samooh", category:"mahila", column:"govt", state:"all", date:"2026-12-24", title:{hi:"DAY-NRLM: Mahila swaym sahayata samooh se judkar bachat, rin aur rozgaar ka mauka",en:"DAY-NRLM: Join a women's self-help group for savings, credit and livelihood opportunities"}, excerpt:{hi:"Deendayal Antyodaya Yojana ke tahat grameen mahilayein SHG bana kar bachat, bank rin aur aajeevika se jud sakti hain. Jaaniye kaise judein.",en:"Under Deendayal Antyodaya Yojana, rural women can form SHGs to access savings, bank credit and livelihoods. Learn how to join."}, tags:["DAY-NRLM","SHG","mahila samooh","Aajeevika","swayam sahayata samooh"], official:{name:"DAY-NRLM / Ministry of Rural Development",url:"https://aajeevika.gov.in/"}, body:{hi:"<p>Akele mahila ke liye bank se rin lena ya chhota kaam shuru karna aksar mushkil hota hai, lekin 10-20 mahilayein milkar samooh bana lein to tasveer badal jaati hai. Deendayal Antyodaya Yojana – Rashtriya Grameen Aajeevika Mission (DAY-NRLM) ka yahi model hai — grameen garib parivaron ki mahilaon ko swaym sahayata samooh (SHG) me jodkar bachat, bank se jodav aur aajeevika ke avsar diye jaate hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Yojana</td><td>Deendayal Antyodaya Yojana – DAY-NRLM (Aajeevika Mission)</td></tr><tr><td>Mantralaya</td><td>Grameen Vikas Mantralaya, Bharat Sarkar</td></tr><tr><td>Samooh</td><td>Mahila swaym sahayata samooh (SHG), phir gaon sangathan aur cluster sangh</td></tr><tr><td>Labh</td><td>Niyamit bachat, samooh ko sahayata nidhi, bank rin se jodav, prashikshan aur aajeevika madad</td></tr><tr><td>Rakam</td><td>Sahayata/rin ki seema samay-samay par badalti hai — rajya/portal par check karein</td></tr><tr><td>Jodne ka tarika</td><td>Gaon ke SHG ya block Aajeevika karyalaya ke zariye, offline</td></tr></table><p>Samooh ki mahilayein Krishi Sakhi, Pashu Sakhi, Bank Sakhi jaise kaamon ka prashikshan lekar apne gaon me hi seva dekar kama bhi sakti hain. Yuvaon ke liye kaushal prashikshan jaise karyakram bhi mission se jude hain.</p><h3>Yogyata / shartein</h3><ul><li>Mahila grameen kshetra se ho, visheshtah garib/vanchit parivar se.</li><li>Ek parivar se aam taur par ek mahila sadasya samooh se judti hai.</li><li>Niyamit baithak aur bachat ke niyam manne ke liye taiyaar ho.</li><li>Samooh ke bank khate aur record ki prakriya poori karni hoti hai.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar card</li><li>Photo</li><li>Bank khata jaankari (samooh ka sanyukt khata khulta hai)</li><li>Mobile number</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Apne gaon me chal rahe mahila samooh ke baare me pata karein, ya gram panchayat/block Aajeevika karyalaya se sampark karein.</li><li>Samooh nahi hai to aas-paas ki mahilaon ke saath naya samooh banane ki baat block team se karein.</li><li>Samooh ki baithak, bachat aur record shuru karein aur samooh ka bank khata khulwayein.</li><li>Samooh ke sakriya hone par sahayata nidhi aur bank rin ke liye aavedan ki prakriya aage badhti hai.</li><li>Prashikshan lekar kheti, pashupalan, chhota vyapaar ya Sakhi ke kaam se aajeevika shuru karein.</li></ol><p><b>Dhyaan dein:</b> DAY-NRLM me judne ke liye kisi ko fees dene ki zaroorat nahi hai. Rin samooh ke record aur bank ke niyamon par nirbhar karta hai, isliye kisi ke jhoothe vaade par bharosa na karein; sahi jaankari block/jila Aajeevika karyalaya se lein.</p>",en:"<p>For a woman alone, getting a bank loan or starting a small enterprise is often difficult, but when 10-20 women form a group, the picture changes. That is the model of Deendayal Antyodaya Yojana – National Rural Livelihoods Mission (DAY-NRLM) — women from rural poor households are organised into self-help groups (SHGs) and linked to savings, banks and livelihood opportunities.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Scheme</td><td>Deendayal Antyodaya Yojana – DAY-NRLM (Aajeevika Mission)</td></tr><tr><td>Ministry</td><td>Ministry of Rural Development, Government of India</td></tr><tr><td>Group</td><td>Women's self-help group (SHG), then village organisation and cluster federation</td></tr><tr><td>Benefits</td><td>Regular savings, support funds for the group, bank credit linkage, training and livelihood support</td></tr><tr><td>Amounts</td><td>Support/credit limits change from time to time — check on the state/portal</td></tr><tr><td>How to join</td><td>Through the village SHG or block Aajeevika office, offline</td></tr></table><p>SHG women can also train as Krishi Sakhi, Pashu Sakhi or Bank Sakhi and earn by providing services in their own village. Skill training programmes for youth are also linked to the mission.</p><h3>Eligibility / conditions</h3><ul><li>The woman should be from a rural area, especially a poor/vulnerable household.</li><li>Generally one woman member from each household joins a group.</li><li>She should be ready to follow regular meeting and savings rules.</li><li>The group's bank account and record-keeping process must be completed.</li></ul><h3>Documents</h3><ul><li>Aadhaar card</li><li>Photograph</li><li>Bank account details (a joint group account is opened)</li><li>Mobile number</li></ul><h3>How to apply</h3><ol><li>Find out about the women's group running in your village, or contact the gram panchayat/block Aajeevika office.</li><li>If there is no group, talk to the block team about forming a new group with nearby women.</li><li>Start group meetings, savings and records, and open the group's bank account.</li><li>Once the group is active, the process for support funds and bank credit moves forward.</li><li>Take training and start a livelihood in farming, animal husbandry, a small business or Sakhi work.</li></ol><p><b>Note:</b> No fee is needed to join DAY-NRLM. Credit depends on the group's records and bank rules, so do not trust false promises; get correct information from the block/district Aajeevika office.</p>"} },
{ id:"mission-shakti-mahila-suraksha-sashaktikaran", category:"mahila", column:"govt", state:"all", date:"2026-12-24", title:{hi:"Mission Shakti: Mahila suraksha ke liye One Stop Centre, 181 helpline aur sashaktikaran ki suvidhayein",en:"Mission Shakti: One Stop Centres, 181 helpline and empowerment facilities for women's safety"}, excerpt:{hi:"Mission Shakti ke Sambal aur Samarthya hisso me mahilaon ko turant madad, aashray, helpline aur sashaktikaran ki suvidhayein milti hain.",en:"Mission Shakti's Sambal and Samarthya parts provide women immediate help, shelter, helpline and empowerment facilities."}, tags:["Mission Shakti","mahila suraksha","One Stop Centre","women helpline 181","Sambal Samarthya"], official:{name:"Ministry of Women and Child Development",url:"https://wcd.gov.in/women/mission-shakti"}, body:{hi:"<p>Mahila ya ladki ke saath hinsa, pareshaani ya sankat ho to sabse pehli zaroorat hoti hai turant aur surakshit madad. Mission Shakti Mahila evam Bal Vikas Mantralaya ki ekikrit yojana hai jisme mahila suraksha aur sashaktikaran se judi kai suvidhayein ek saath jodi gayi hain — taaki madad ke liye alag-alag daftar na bhatakna pade.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Yojana</td><td>Mission Shakti — mahila suraksha, suraksha-vyavastha aur sashaktikaran</td></tr><tr><td>Do hisse</td><td>Sambal (suraksha) aur Samarthya (sashaktikaran)</td></tr><tr><td>Sambal me</td><td>One Stop Centre, Mahila Helpline, Beti Bachao Beti Padhao, Nari Adalat</td></tr><tr><td>Samarthya me</td><td>Shakti Sadan, Sakhi Niwas, PM Matru Vandana Yojana, Palna (creche), SANKALP Hub</td></tr><tr><td>Helpline</td><td>Mahila Helpline 181 — toll-free, 24 ghante</td></tr><tr><td>Kahan milegi madad</td><td>Jila star ke One Stop Centre aur rajya/jila mahila evam bal vikas karyalaya</td></tr></table><p>One Stop Centre me ek hi jagah par asthayi aashray, chikitsa madad, police sahayata, paramarsh aur kanooni madad uplabdh karayi jaati hai. Sakhi Niwas kaamkaji mahilaon ke liye hostel aur Shakti Sadan sankat me mahilaon ke liye rahat-punarvaas grih hai.</p><h3>Yogyata / shartein</h3><ul><li>Hinsa ya sankat se prabhavit mahila/ladki One Stop Centre aur 181 helpline ki madad le sakti hai.</li><li>Har ghatak (jaise PM Matru Vandana, Sakhi Niwas, Palna) ki apni alag yogyata shartein hoti hain.</li><li>Suvidha rajya/jile me uplabdhata ke anusaar milti hai.</li></ul><h3>Dastavej</h3><ul><li>Turant madad ke liye dastavej ki shart nahi — pehle suraksha, kagaz baad me</li><li>Pahchan patra (Aadhaar aadi) ho to saath rakhein</li><li>Ghatak vishesh ke liye maange jaane wale kagaz sambandhit karyalaya se confirm karein</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Sankat ho to turant Mahila Helpline 181 par call karein ya nazdeeki One Stop Centre jayein.</li><li>Aapat sthiti me police sahayata ke liye 112 par bhi call kiya ja sakta hai.</li><li>Sashaktikaran ki suvidha (hostel, creche, matritva labh aadi) ke liye jila mahila evam bal vikas karyalaya ya SANKALP Hub se jaankari lein.</li><li>Sambandhit ghatak ke form aur dastavej jama karke aavedan karein.</li></ol><p><b>Dhyaan dein:</b> Mission Shakti ek chhatri yojana hai, isme ek hi form se sab labh nahi milte. Har suvidha ki shartein aur rakam alag hai — sahi jaankari ke liye rajya/portal par check karein ya jila karyalaya se poochhein.</p>",en:"<p>When a woman or girl faces violence, distress or a crisis, the first need is immediate and safe help. Mission Shakti is the Ministry of Women and Child Development's integrated scheme that brings several women safety and empowerment facilities together — so help does not require running between offices.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Scheme</td><td>Mission Shakti — women's safety, security and empowerment</td></tr><tr><td>Two parts</td><td>Sambal (safety) and Samarthya (empowerment)</td></tr><tr><td>Under Sambal</td><td>One Stop Centres, Women Helpline, Beti Bachao Beti Padhao, Nari Adalat</td></tr><tr><td>Under Samarthya</td><td>Shakti Sadan, Sakhi Niwas, PM Matru Vandana Yojana, Palna (creches), SANKALP Hub</td></tr><tr><td>Helpline</td><td>Women Helpline 181 — toll-free, 24 hours</td></tr><tr><td>Where to get help</td><td>District-level One Stop Centre and state/district women and child development office</td></tr></table><p>At a One Stop Centre, temporary shelter, medical help, police assistance, counselling and legal support are provided under one roof. Sakhi Niwas is a hostel for working women and Shakti Sadan is a relief and rehabilitation home for women in distress.</p><h3>Eligibility / conditions</h3><ul><li>A woman/girl affected by violence or in distress can take help from a One Stop Centre and the 181 helpline.</li><li>Each component (such as PM Matru Vandana, Sakhi Niwas, Palna) has its own eligibility conditions.</li><li>Facilities are available as per availability in the state/district.</li></ul><h3>Documents</h3><ul><li>No document is a condition for immediate help — safety first, papers later</li><li>Carry an identity card (such as Aadhaar) if available</li><li>Confirm documents needed for a specific component with the concerned office</li></ul><h3>How to apply</h3><ol><li>In a crisis, immediately call Women Helpline 181 or go to the nearest One Stop Centre.</li><li>In an emergency, police assistance can also be sought on 112.</li><li>For empowerment facilities (hostel, creche, maternity benefit etc.), get information from the district women and child development office or SANKALP Hub.</li><li>Apply by submitting the form and documents of the concerned component.</li></ol><p><b>Note:</b> Mission Shakti is an umbrella scheme; all benefits do not come through one form. Each facility has different conditions and amounts — check on the state/portal or ask the district office for correct information.</p>"} },
{ id:"nikshay-poshan-yojana-tb-poshan-sahayata", category:"yojana", column:"govt", state:"all", date:"2026-12-24", title:{hi:"Nikshay Poshan Yojana: TB mareez ko ilaaj ke dauran har mahine Rs 1,000 poshan sahayata",en:"Nikshay Poshan Yojana: TB patients get Rs 1,000 per month nutrition support during treatment"}, excerpt:{hi:"Ni-kshay portal par panjikrit TB mareez ko ilaaj ki poori avadhi tak DBT se Rs 1,000 prati mahina milta hai. Alag se form nahi bharna padta.",en:"TB patients registered on the Ni-kshay portal get Rs 1,000 per month by DBT for the full treatment period. No separate form is needed."}, tags:["Nikshay Poshan Yojana","TB","poshan sahayata","DBT","swasthya yojana"], official:{name:"Central TB Division / Ministry of Health and Family Welfare",url:"https://nikshay.in/"}, body:{hi:"<p>TB ka ilaaj sirf dawa se poora nahi hota, shareer ko takat ke liye achha khana bhi chahiye — aur ilaaj ke dauran kaam rukne se ghar ka kharch bhi dabav me aa jaata hai. Nikshay Poshan Yojana isi liye hai: TB mareez ko ilaaj ki poori avadhi tak har mahine poshan ke liye paisa seedha bank khate me bheja jaata hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Yojana</td><td>Nikshay Poshan Yojana (Rashtriya TB Unmoolan Karyakram ke tahat)</td></tr><tr><td>Sahayata</td><td>Rs 1,000 prati mahina, ilaaj ki poori avadhi tak</td></tr><tr><td>Kab se badhi</td><td>1 November 2024 se Rs 500 se badhakar Rs 1,000 ki gayi</td></tr><tr><td>Bhugtan</td><td>DBT se seedha mareez ke bank khate me</td></tr><tr><td>Kaun paayega</td><td>Ni-kshay portal par soochit (notified) TB mareez — sarkari ya niji ilaaj, dono</td></tr><tr><td>Helpline</td><td>Ni-kshay Sampark 1800-11-6666 (toll-free)</td></tr></table><p>Chhah mahine ke aam ilaaj me kul lagbhag Rs 6,000 tak sahayata banti hai; ilaaj lamba chale to sahayata bhi utne samay tak milti hai. Kam vajan wale mareezon ke liye atirikt poshan sahayata ke pravdhaan bhi hain, jiski jaankari ilaaj kendra se milegi.</p><h3>Yogyata / shartein</h3><ul><li>Mareez TB se peedit ho aur uska case Ni-kshay portal par soochit/panjikrit ho.</li><li>Ilaaj sarkari aspatal me ho ya niji doctor ke paas, panjikaran hona zaroori hai.</li><li>DBT ke liye mareez ka bank khata jaankari sahi darj honi chahiye.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar card</li><li>Bank passbook / khata jaankari</li><li>Mobile number (SMS jaankari ke liye)</li><li>TB jaanch/ilaaj se jude kagaz ilaaj kendra par dikhayein</li></ul><h3>Kaise karein / aavedan</h3><ol><li>TB ke lakshan hon to nazdeeki sarkari aspatal/TB kendra par muft jaanch karwayein.</li><li>TB ki pushti par ilaaj kendra mareez ko Ni-kshay portal par panjikrit karta hai — alag se poshan yojana ka form nahi bharna padta.</li><li>Apni bank khata jaankari kendra par sahi darj karwayein aur jaanch lein.</li><li>Ilaaj shuru hone ke baad sahayata DBT se khate me aati hai; na aaye to ilaaj kendra ya 1800-11-6666 par sampark karein.</li></ol><p><b>Dhyaan dein:</b> Paisa na aane ki sabse aam wajah bank jaankari galat hona ya panjikaran adhoora hona hai. Kisi bicholiye ko paisa na dein — ye sahayata muft hai aur seedha khate me aati hai.</p>",en:"<p>TB treatment is not completed by medicine alone; the body also needs good food for strength — and when work stops during treatment, household expenses come under pressure. Nikshay Poshan Yojana exists for this: a TB patient is sent money for nutrition directly into the bank account every month for the full duration of treatment.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Scheme</td><td>Nikshay Poshan Yojana (under the National TB Elimination Programme)</td></tr><tr><td>Assistance</td><td>Rs 1,000 per month, for the entire duration of treatment</td></tr><tr><td>Since when increased</td><td>Raised from Rs 500 to Rs 1,000 from 1 November 2024</td></tr><tr><td>Payment</td><td>By DBT directly into the patient's bank account</td></tr><tr><td>Who gets it</td><td>TB patients notified on the Ni-kshay portal — government or private treatment, both</td></tr><tr><td>Helpline</td><td>Ni-kshay Sampark 1800-11-6666 (toll-free)</td></tr></table><p>For a common six-month treatment, total assistance comes to about Rs 6,000; if treatment runs longer, assistance continues for that period. There are also provisions for additional nutrition support for underweight patients, details of which are available at the treatment centre.</p><h3>Eligibility / conditions</h3><ul><li>The patient should have TB and the case should be notified/registered on the Ni-kshay portal.</li><li>Whether treatment is at a government hospital or with a private doctor, registration is necessary.</li><li>The patient's bank account details must be correctly recorded for DBT.</li></ul><h3>Documents</h3><ul><li>Aadhaar card</li><li>Bank passbook / account details</li><li>Mobile number (for SMS updates)</li><li>Show TB test/treatment papers at the treatment centre</li></ul><h3>How to apply</h3><ol><li>If there are TB symptoms, get a free test at the nearest government hospital/TB centre.</li><li>On confirmation of TB, the treatment centre registers the patient on the Ni-kshay portal — no separate form for the nutrition scheme is needed.</li><li>Get your bank account details correctly recorded at the centre and verify them.</li><li>After treatment starts, assistance comes into the account by DBT; if it does not, contact the treatment centre or 1800-11-6666.</li></ol><p><b>Note:</b> The most common reason for non-payment is wrong bank details or incomplete registration. Do not pay any middleman — this assistance is free and comes directly into the account.</p>"} },
{
  "id": "ssc-cpo-bharti",
  "category": "naukri",
  "column": "jobs",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "SSC CPO Bharti: Delhi Police aur CAPF me Sub Inspector, yogyata aur aavedan",
    "en": "SSC CPO Recruitment: Sub Inspector in Delhi Police and CAPFs, Eligibility and How to Apply"
  },
  "excerpt": {
    "hi": "SSC CPO se Delhi Police aur CAPF (BSF, CISF, CRPF, ITBP, SSB) me Sub Inspector bante hain. Pichhle cycle ka form band hai; naya notification aane par ssc.gov.in par aavedan karein.",
    "en": "SSC CPO recruits Sub Inspectors for Delhi Police and CAPFs (BSF, CISF, CRPF, ITBP, SSB). The last cycle is closed; apply on ssc.gov.in when the new notification arrives."
  },
  "tags": [
    "ssc cpo",
    "sub inspector",
    "delhi police si",
    "capf",
    "ssc bharti"
  ],
  "official": {
    "name": "ssc.gov.in",
    "url": "https://ssc.gov.in"
  },
  "jobInfo": {
    "posts": "Pichhle notification ke anusaar 1,871 tentative pad the, naya notification dekhein",
    "salary": "Pay Level 6 (pichhle notification ke anusaar Rs 35,400-1,12,400), naya notification dekhein",
    "qualification": "Graduation (kisi bhi vishay me)",
    "lastDate": "Notification aane par (form band hai)",
    "dates": [
      "Pichhla cycle: 10 se 30 September 2026 tak form bhare gaye the",
      "Naya notification aane par tareekhein official site par dekhein"
    ],
    "fees": [
      "Official notification me dekhein"
    ],
    "jobType": "Delhi Police / CAPF Sub Inspector (Group B/C)",
    "place": "Poora Bharat"
  },
  "body": {
    "hi": "<p>Staff Selection Commission (SSC) har cycle me Delhi Police me Sub Inspector (Executive) aur Kendriya Sashastra Police Balon — BSF, CISF, CRPF, ITBP aur SSB — me Sub Inspector (GD) ki bharti karta hai; kuchh cycle me CISF me Sub Inspector (Fire) ke pad bhi hote hain. Pichhle cycle ke liye aavedan 30 September 2026 ko band ho chuke hain, isliye form band hai aur ab naya notification aane par hi aavedan karein. Tab tak sharirik taiyaari aur padhai dono jaari rakhein, kyunki is bharti me likhit pariksha ke saath sharirik maapdand bhi hote hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><td>Aayojak</td><td>Staff Selection Commission (SSC)</td></tr><tr><td>Pad</td><td>Sub Inspector — Delhi Police, CAPF (GD) aur CISF (Fire, yadi notification me ho)</td></tr><tr><td>Yogyata</td><td>Kisi maanyata praapt vishvavidyalaya se graduation</td></tr><tr><td>Chayan</td><td>Computer based pariksha (Paper-I), sharirik maapdand/parikshan (PST/PET), Paper-II, medical aur dastavej jaanch</td></tr><tr><td>Aavedan</td><td>Online, sirf ssc.gov.in par — naya notification aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Delhi Police aur CAPF SI (GD) ke liye graduation anivarya hai; antim varsh ke chhatra tabhi aavedan karein jab result notification me di gayi tithi tak aa jaye.</li><li>Pichhle notification me aayu aam taur par 20 se 25 saal thi aur SI (Fire) ke liye alag seema thi; sahi aayu seema aur chhoot naye notification me hi dekhein.</li><li>Delhi Police SI ke liye driving licence sambandhi shart notification me di hoti hai, use dhyaan se padhein.</li><li>Lambai, seena aur daud jaise sharirik maapdand pad ke hisaab se hote hain; taiyaari pehle se shuru karna faydemand rehta hai.</li></ul><h3>Dastavej</h3><ul><li>10vi, 12vi aur graduation ki marksheet/praman patra</li><li>Aadhaar ya anya photo pehchan patra, haal ki photo aur hastakshar</li><li>Aarakshan shreni ka praman patra (yadi lagu ho)</li><li>Driving licence (Delhi Police pad ke liye, notification anusaar)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Naya notification aane par ssc.gov.in kholein aur poora vigyapan PDF padhein.</li><li>One Time Registration (OTR) poora karein, agar pehle se nahi kiya hai.</li><li>CPO form bharein, photo-hastakshar upload karein aur pad ki pasand dhyaan se chunein.</li><li>Shulk online jama karke form submit karein aur print/PDF surakshit rakhein.</li></ol><p><b>Dhyaan dein:</b> Padon ki sankhya, tithi aur shulk har cycle me badalte hain. Kisi teesri website ya agent ke bharose paisa na dein; sirf ssc.gov.in par diye gaye notification ko hi antim maanein.</p>",
    "en": "<p>The Staff Selection Commission (SSC) recruits Sub Inspectors (Executive) for Delhi Police and Sub Inspectors (GD) for the Central Armed Police Forces — BSF, CISF, CRPF, ITBP and SSB — in each cycle; some cycles also include Sub Inspector (Fire) posts in CISF. Applications for the last cycle closed on 30 September 2026, so the form is closed and you should apply only when a new notification arrives. Till then, keep up both physical training and studies, because this recruitment includes physical standards along with written papers.</p><h3>Key information</h3><table class=\"info-table\"><tr><td>Conducted by</td><td>Staff Selection Commission (SSC)</td></tr><tr><td>Posts</td><td>Sub Inspector — Delhi Police, CAPFs (GD) and CISF (Fire, if notified)</td></tr><tr><td>Qualification</td><td>Graduation from a recognised university</td></tr><tr><td>Selection</td><td>Computer based Paper-I, physical standards/efficiency test (PST/PET), Paper-II, medical examination and document verification</td></tr><tr><td>Application</td><td>Online only at ssc.gov.in, when the new notification arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Graduation is compulsory for Delhi Police and CAPF SI (GD); final-year students should apply only if the result will be declared by the date given in the notification.</li><li>In the last notification the age was generally 20 to 25 years, with a separate limit for SI (Fire); check the exact age limit and relaxations in the new notification.</li><li>Any driving licence condition for Delhi Police SI is stated in the notification, so read it carefully.</li><li>Physical standards such as height, chest and running differ by post; starting preparation early helps.</li></ul><h3>Documents</h3><ul><li>Class 10, Class 12 and graduation marksheets/certificates</li><li>Aadhaar or other photo ID, recent photograph and signature</li><li>Reservation category certificate, if applicable</li><li>Driving licence for the Delhi Police post, as per the notification</li></ul><h3>How to apply</h3><ol><li>When the new notification arrives, open ssc.gov.in and read the full advertisement PDF.</li><li>Complete One Time Registration (OTR) if you have not done it already.</li><li>Fill the CPO form, upload photo and signature, and choose post preferences carefully.</li><li>Pay the fee online, submit the form and keep a printout/PDF safe.</li></ol><p><b>Note:</b> Vacancies, dates and fees change every cycle. Do not pay any third-party website or agent; treat only the notification on ssc.gov.in as final.</p>"
  }
},
{
  "id": "upsc-nda-bharti",
  "category": "naukri",
  "column": "jobs",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "UPSC NDA Bharti: 12vi ke baad Army, Navy, Air Force officer entry, aaj antim tithi",
    "en": "UPSC NDA Recruitment: Officer Entry to Army, Navy and Air Force After Class 12, Last Date Today"
  },
  "excerpt": {
    "hi": "NDA aur Naval Academy Pariksha (I) 2027 ke liye UPSC ke anusaar aavedan ki antim tithi 24 December 2026 shaam 6 baje hai. Form sirf upsconline.nic.in par bharein.",
    "en": "For the NDA and Naval Academy Examination (I) 2027, UPSC lists the last date to apply as 24 December 2026, 6 PM. Apply only on upsconline.nic.in."
  },
  "tags": [
    "upsc nda",
    "nda bharti",
    "naval academy",
    "12vi ke baad naukri",
    "defence bharti"
  ],
  "official": {
    "name": "upsc.gov.in",
    "url": "https://upsc.gov.in"
  },
  "jobInfo": {
    "posts": "394 pad (NDA/NA-I 2027 notification ke anusaar)",
    "salary": "Official notification me dekhein",
    "qualification": "12vi pass (wing ke hisaab se vishay notification me dekhein)",
    "lastDate": "24 December 2026, shaam 6 baje tak",
    "dates": [
      "Notification: 2 December 2026",
      "Aavedan ki antim tithi: 24 December 2026 (shaam 6 baje)",
      "Likhit pariksha: 11 April 2027"
    ],
    "fees": [
      "Rs 100 (General/OBC/EWS purush ummeedvaar)",
      "Mahila, SC/ST aur nirdisht shreniyon ke liye shulk me chhoot (notification anusaar)"
    ],
    "jobType": "Sena adhikari prashikshan (NDA / Naval Academy)",
    "place": "Poora Bharat"
  },
  "body": {
    "hi": "<p>Sangh Lok Seva Aayog (UPSC) National Defence Academy (NDA) aur Naval Academy (NA) Pariksha ke dwara 12vi ke baad yuvaon ko Thal Sena, Nausena aur Vayu Sena me adhikari banne ka mauka deta hai. NDA/NA (I) 2027 ka notification 2 December 2026 ko aaya tha aur UPSC ki official website ke anusaar aavedan ki antim tithi badhakar 24 December 2026 shaam 6 baje tak kar di gayi hai, isliye yogy ummeedvaar turant form bharein. Likhit pariksha 11 April 2027 ko prastavit hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><td>Aayojak</td><td>Sangh Lok Seva Aayog (UPSC)</td></tr><tr><td>Pad</td><td>NDA Army, Navy, Air Force wing aur Naval Academy cadet entry (kul 394 pad)</td></tr><tr><td>Yogyata</td><td>12vi pass; wing ke hisaab se zaroori vishay notification me dekhein</td></tr><tr><td>Chayan</td><td>Likhit pariksha (Ganit aur Samanya Yogyata), SSB interview aur medical jaanch</td></tr><tr><td>Aavedan</td><td>Online, upsconline.nic.in par, 24 December 2026 shaam 6 baje tak</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Sirf avivahit purush aur mahila ummeedvaar aavedan kar sakte hain; janm tithi ki seema notification me di gayi hai, use pehle jaanch lein.</li><li>Army wing ke liye 12vi pass aur Navy/Air Force ke liye aam taur par Physics aur Ganit ke saath 12vi maangi jati hai; antim shart notification se hi pusht karein.</li><li>12vi me padh rahe chhatra bhi sharton ke saath aavedan kar sakte hain, lekin praman patra nirdharit samay par dena hota hai.</li><li>Sharirik aur medical maapdand sakht hote hain; aankh aur lambai sambandhi niyam notification me padhein.</li></ul><h3>Dastavej</h3><ul><li>10vi ka praman patra (janm tithi ke liye) aur 12vi ki marksheet</li><li>Aadhaar ya anya photo pehchan patra, haal ki photo aur hastakshar</li><li>Aarakshan/shulk chhoot sambandhi praman patra (yadi lagu ho)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>upsconline.nic.in kholein aur Universal Registration Number (URN) profile poora karein.</li><li>Common Application Form bharein, fir NDA/NA (I) 2027 ka pariksha form chunein.</li><li>Photo-hastakshar upload karein, wing ki pasand bharein aur shulk online jama karein.</li><li>Form submit karke uski jaankari aur print surakshit rakhein; antim samay ka intezaar na karein.</li></ol><p><b>Dhyaan dein:</b> Antim tithi aaj hi hai aur link shaam 6 baje band ho sakta hai. Form sirf UPSC ke official portal par bharein, kisi anya site par shulk na dein.</p>",
    "en": "<p>The Union Public Service Commission (UPSC) gives young candidates a route to become officers in the Army, Navy and Air Force after Class 12 through the National Defence Academy (NDA) and Naval Academy (NA) Examination. The NDA/NA (I) 2027 notification was issued on 2 December 2026, and as per UPSC's official website the last date to apply has been extended to 24 December 2026, 6 PM, so eligible candidates should apply immediately. The written examination is scheduled for 11 April 2027.</p><h3>Key information</h3><table class=\"info-table\"><tr><td>Conducted by</td><td>Union Public Service Commission (UPSC)</td></tr><tr><td>Posts</td><td>NDA Army, Navy and Air Force wings and Naval Academy cadet entry (394 posts in total)</td></tr><tr><td>Qualification</td><td>Class 12 pass; check subject requirements wing-wise in the notification</td></tr><tr><td>Selection</td><td>Written examination (Mathematics and General Ability), SSB interview and medical examination</td></tr><tr><td>Application</td><td>Online at upsconline.nic.in, by 24 December 2026, 6 PM</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Only unmarried male and female candidates can apply; check the date-of-birth limits given in the notification first.</li><li>Class 12 pass is required for the Army wing, while Physics and Mathematics in Class 12 are generally required for Navy/Air Force; confirm the final condition from the notification.</li><li>Students appearing in Class 12 can also apply subject to conditions, but certificates must be produced by the prescribed time.</li><li>Physical and medical standards are strict; read the rules on eyesight and height in the notification.</li></ul><h3>Documents</h3><ul><li>Class 10 certificate (for date of birth) and Class 12 marksheet</li><li>Aadhaar or other photo ID, recent photograph and signature</li><li>Certificate for reservation/fee exemption, if applicable</li></ul><h3>How to apply</h3><ol><li>Open upsconline.nic.in and complete your Universal Registration Number (URN) profile.</li><li>Fill the Common Application Form, then choose the NDA/NA (I) 2027 examination form.</li><li>Upload photo and signature, fill wing preferences and pay the fee online.</li><li>Submit the form and keep its details and a printout safe; do not wait for the last hour.</li></ol><p><b>Note:</b> The last date is today and the link may close at 6 PM. Fill the form only on UPSC's official portal and do not pay fees on any other site.</p>"
  }
},
{
  "id": "upsc-cds-bharti",
  "category": "naukri",
  "column": "jobs",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "UPSC CDS Bharti: Graduation ke baad IMA, INA, AFA, OTA officer entry, aaj antim tithi",
    "en": "UPSC CDS Recruitment: IMA, INA, AFA and OTA Officer Entry After Graduation, Last Date Today"
  },
  "excerpt": {
    "hi": "Combined Defence Services (I) 2027 ke liye UPSC ke anusaar aavedan ki antim tithi 24 December 2026 shaam 6 baje hai. Form sirf upsconline.nic.in par bharein.",
    "en": "For the Combined Defence Services (I) 2027, UPSC lists the last date to apply as 24 December 2026, 6 PM. Apply only on upsconline.nic.in."
  },
  "tags": [
    "upsc cds",
    "cds bharti",
    "ima ota",
    "defence officer",
    "graduation naukri"
  ],
  "official": {
    "name": "upsc.gov.in",
    "url": "https://upsc.gov.in"
  },
  "jobInfo": {
    "posts": "451 pad (CDS-I 2027 notification ke anusaar, tentative)",
    "salary": "Official notification me dekhein",
    "qualification": "Graduation (academy ke hisaab se vishay notification me dekhein)",
    "lastDate": "24 December 2026, shaam 6 baje tak",
    "dates": [
      "Notification: 2 December 2026",
      "Aavedan ki antim tithi: 24 December 2026 (shaam 6 baje)",
      "Likhit pariksha: 11 April 2027"
    ],
    "fees": [
      "Rs 200 (General/OBC/EWS purush ummeedvaar)",
      "Mahila, SC/ST ummeedvaaron ke liye shulk me chhoot (notification anusaar)"
    ],
    "jobType": "Sena adhikari prashikshan (IMA/INA/AFA/OTA)",
    "place": "Poora Bharat"
  },
  "body": {
    "hi": "<p>Sangh Lok Seva Aayog (UPSC) Combined Defence Services (CDS) Pariksha ke dwara graduates ko Indian Military Academy (IMA), Indian Naval Academy (INA), Air Force Academy (AFA) aur Officers Training Academy (OTA) me prashikshan ke liye chunta hai. CDS (I) 2027 ka notification 2 December 2026 ko aaya tha aur UPSC ki official website ke anusaar aavedan ki antim tithi 24 December 2026 shaam 6 baje tak hai. Likhit pariksha 11 April 2027 ko prastavit hai, isliye yogy ummeedvaar bina der kiye form bharein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><td>Aayojak</td><td>Sangh Lok Seva Aayog (UPSC)</td></tr><tr><td>Academy</td><td>IMA, INA, AFA aur OTA (kul 451 tentative pad)</td></tr><tr><td>Yogyata</td><td>Graduation; academy ke hisaab se zaroori vishay/degree notification me dekhein</td></tr><tr><td>Chayan</td><td>Likhit pariksha, SSB interview aur medical jaanch</td></tr><tr><td>Aavedan</td><td>Online, upsconline.nic.in par, 24 December 2026 shaam 6 baje tak</td></tr></table><h3>Yogyata / shartein</h3><ul><li>IMA aur OTA ke liye kisi maanyata praapt vishvavidyalaya se degree chahiye; INA aur AFA ke liye vishay sambandhi alag shartein notification me di hoti hain.</li><li>Aayu seema academy ke hisaab se alag hoti hai aur vaivahik sthiti sambandhi shartein bhi hoti hain; janm tithi seema pehle jaanch lein.</li><li>Graduation ke antim varsh ke chhatra sharton ke saath aavedan kar sakte hain, lekin degree ka praman nirdharit samay par dena hota hai.</li><li>NCC 'C' praman patra walon ke liye kuchh pad aarakshit hote hain, jiska vivaran notification me hota hai.</li></ul><h3>Dastavej</h3><ul><li>10vi ka praman patra (janm tithi ke liye) aur graduation ki marksheet/degree</li><li>Aadhaar ya anya photo pehchan patra, haal ki photo aur hastakshar</li><li>Aarakshan/shulk chhoot aur NCC praman patra (yadi lagu ho)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>upsconline.nic.in kholein aur Universal Registration Number (URN) profile poora karein.</li><li>Common Application Form bharein, fir CDS (I) 2027 ka pariksha form chunein.</li><li>Academy ki pasand dhyaan se bharein, photo-hastakshar upload karein aur shulk online dein.</li><li>Form submit karke print surakshit rakhein; submit ke baad sudhaar ka mauka aam taur par nahi milta.</li></ol><p><b>Dhyaan dein:</b> Antim tithi aaj hi hai. Academy pasand aur jaankari galat bharne par baad me badlaav mushkil hota hai, isliye form shaanti se jaanchkar hi submit karein.</p>",
    "en": "<p>The Union Public Service Commission (UPSC) selects graduates through the Combined Defence Services (CDS) Examination for training at the Indian Military Academy (IMA), Indian Naval Academy (INA), Air Force Academy (AFA) and Officers Training Academy (OTA). The CDS (I) 2027 notification was issued on 2 December 2026, and as per UPSC's official website the last date to apply is 24 December 2026, 6 PM. The written examination is scheduled for 11 April 2027, so eligible candidates should apply without delay.</p><h3>Key information</h3><table class=\"info-table\"><tr><td>Conducted by</td><td>Union Public Service Commission (UPSC)</td></tr><tr><td>Academies</td><td>IMA, INA, AFA and OTA (451 tentative posts in total)</td></tr><tr><td>Qualification</td><td>Graduation; check subject/degree requirements academy-wise in the notification</td></tr><tr><td>Selection</td><td>Written examination, SSB interview and medical examination</td></tr><tr><td>Application</td><td>Online at upsconline.nic.in, by 24 December 2026, 6 PM</td></tr></table><h3>Eligibility / conditions</h3><ul><li>A degree from a recognised university is required for IMA and OTA; INA and AFA have separate subject conditions given in the notification.</li><li>Age limits differ by academy and marital-status conditions also apply; check the date-of-birth limits first.</li><li>Final-year graduation students can apply subject to conditions, but proof of degree must be produced by the prescribed time.</li><li>Some vacancies are reserved for NCC 'C' certificate holders, as detailed in the notification.</li></ul><h3>Documents</h3><ul><li>Class 10 certificate (for date of birth) and graduation marksheet/degree</li><li>Aadhaar or other photo ID, recent photograph and signature</li><li>Reservation/fee exemption and NCC certificates, if applicable</li></ul><h3>How to apply</h3><ol><li>Open upsconline.nic.in and complete your Universal Registration Number (URN) profile.</li><li>Fill the Common Application Form, then choose the CDS (I) 2027 examination form.</li><li>Fill academy preferences carefully, upload photo and signature, and pay the fee online.</li><li>Submit the form and keep a printout safe; corrections after submission are generally not allowed.</li></ol><p><b>Note:</b> The last date is today. Wrong academy preferences or details are hard to change later, so check the form calmly before submitting.</p>"
  }
},
{
  "id": "afcat-bharti",
  "category": "naukri",
  "column": "jobs",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "AFCAT Bharti: Indian Air Force me Flying aur Ground Duty officer, yogyata aur aavedan",
    "en": "AFCAT Recruitment: Flying and Ground Duty Officers in the Indian Air Force, Eligibility and How to Apply"
  },
  "excerpt": {
    "hi": "AFCAT se Vayu Sena me Flying Branch aur Ground Duty (Technical/Non-Technical) officer bante hain. Pichhle cycle ka form band hai; naya notification aane par official portal par aavedan karein.",
    "en": "AFCAT recruits Flying Branch and Ground Duty (Technical/Non-Technical) officers for the Air Force. The last cycle is closed; apply on the official portal when the new notification arrives."
  },
  "tags": [
    "afcat",
    "indian air force",
    "flying branch",
    "ground duty",
    "defence bharti"
  ],
  "official": {
    "name": "afcat.edcil.co.in",
    "url": "https://afcat.edcil.co.in"
  },
  "jobInfo": {
    "posts": "Pichhle notification ke anusaar 284 pad the, naya notification dekhein",
    "salary": "Official notification me dekhein",
    "qualification": "Graduation (branch ke hisaab se vishay/ank notification me dekhein)",
    "lastDate": "Notification aane par (form band hai)",
    "dates": [
      "Pichhla cycle: aavedan 18 December 2026 tak liye gaye the (badhi hui tithi)",
      "Naya notification aane par tareekhein official portal par dekhein"
    ],
    "fees": [
      "Rs 550 + GST (pichhle notification ke anusaar, naya notification dekhein)",
      "NCC Special/GATE entry par shulk niyam notification anusaar"
    ],
    "jobType": "Indian Air Force adhikari (Flying/Ground Duty)",
    "place": "Poora Bharat"
  },
  "body": {
    "hi": "<p>Air Force Common Admission Test (AFCAT) Bharatiya Vayu Sena me adhikari banne ka mukhya raasta hai. Iske dwara Flying Branch aur Ground Duty (Technical aur Non-Technical) branchon me chayan hota hai; saath me NCC Special Entry aur GATE Score Entry jaise raaste bhi notification me diye jate hain. Pichhle cycle (AFCAT 01/2027) ke liye aavedan badhi hui tithi 18 December 2026 tak liye gaye the, isliye form band hai aur ab naya notification aane par hi aavedan karein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><td>Aayojak</td><td>Indian Air Force (AFCAT)</td></tr><tr><td>Branch</td><td>Flying Branch, Ground Duty Technical aur Ground Duty Non-Technical</td></tr><tr><td>Yogyata</td><td>Graduation; branch ke hisaab se vishay aur ank ki shart notification me</td></tr><tr><td>Chayan</td><td>Online likhit pariksha, AFSB interview, Flying ke liye CPSS aur medical jaanch</td></tr><tr><td>Aavedan</td><td>Online, official AFCAT portal par — naya notification aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Flying Branch ke liye aam taur par Physics aur Ganit ke saath 12vi aur graduation me nirdharit ank maange jate hain; sahi shart notification se pusht karein.</li><li>Ground Duty Technical ke liye sambandhit engineering degree aur Non-Technical ke liye graduation sambandhi shartein hoti hain.</li><li>Pichhle notification me Flying ke liye aayu 20-24 saal aur Ground Duty ke liye 20-26 saal thi; nayi seema notification me dekhein.</li><li>Lambai, vajan, aankh aur sharirik maapdand branch ke hisaab se sakht hote hain.</li></ul><h3>Dastavej</h3><ul><li>10vi, 12vi aur graduation ki marksheet/praman patra</li><li>Aadhaar, haal ki photo aur hastakshar</li><li>NCC/GATE sambandhi praman (yadi us entry se aavedan ho)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Naya notification aane par official AFCAT portal kholein aur poora vigyapan padhein.</li><li>Apni entry (AFCAT/NCC/GATE) chunein aur registration karke login banayein.</li><li>Jaankari, branch pasand aur pariksha shahar bharein, photo-hastakshar upload karein.</li><li>Shulk online jama karke form submit karein aur print surakshit rakhein.</li></ol><p><b>Dhyaan dein:</b> Pad, tithi aur shulk har cycle me badalte hain. Sirf official AFCAT portal aur Vayu Sena ke notification ko hi sahi maanein, kisi agent ko paisa na dein.</p>",
    "en": "<p>The Air Force Common Admission Test (AFCAT) is the main route to become an officer in the Indian Air Force. It recruits for the Flying Branch and Ground Duty (Technical and Non-Technical) branches; NCC Special Entry and GATE Score Entry routes are also given in the notification. Applications for the last cycle (AFCAT 01/2027) were accepted till the extended date of 18 December 2026, so the form is closed and you should apply only when a new notification arrives.</p><h3>Key information</h3><table class=\"info-table\"><tr><td>Conducted by</td><td>Indian Air Force (AFCAT)</td></tr><tr><td>Branches</td><td>Flying Branch, Ground Duty Technical and Ground Duty Non-Technical</td></tr><tr><td>Qualification</td><td>Graduation; subject and marks conditions branch-wise in the notification</td></tr><tr><td>Selection</td><td>Online written test, AFSB interview, CPSS for Flying, and medical examination</td></tr><tr><td>Application</td><td>Online on the official AFCAT portal, when the new notification arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>For the Flying Branch, Class 12 with Physics and Mathematics and prescribed marks in graduation are generally required; confirm the exact condition from the notification.</li><li>Ground Duty Technical needs a relevant engineering degree, while Non-Technical has graduation-related conditions.</li><li>In the last notification, age was 20-24 years for Flying and 20-26 years for Ground Duty; check the new limits in the notification.</li><li>Height, weight, eyesight and physical standards are strict and branch-specific.</li></ul><h3>Documents</h3><ul><li>Class 10, Class 12 and graduation marksheets/certificates</li><li>Aadhaar, recent photograph and signature</li><li>NCC/GATE proof if applying through those entries</li></ul><h3>How to apply</h3><ol><li>When the new notification arrives, open the official AFCAT portal and read the full advertisement.</li><li>Choose your entry (AFCAT/NCC/GATE), register and create a login.</li><li>Fill details, branch preferences and exam cities, and upload photo and signature.</li><li>Pay the fee online, submit the form and keep a printout safe.</li></ol><p><b>Note:</b> Vacancies, dates and fees change every cycle. Trust only the official AFCAT portal and the Air Force notification, and do not pay any agent.</p>"
  }
},
{
  "id": "indian-coast-guard-navik-bharti",
  "category": "naukri",
  "column": "jobs",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Indian Coast Guard Navik Bharti: Navik GD aur DB, yogyata aur aavedan",
    "en": "Indian Coast Guard Navik Recruitment: Navik GD and DB, Eligibility and How to Apply"
  },
  "excerpt": {
    "hi": "Coast Guard me Navik (General Duty) ke liye 12vi Physics-Ganit aur Navik (Domestic Branch) ke liye 10vi chahiye. Pichhle cycle ka form band hai; naya notification official site par dekhein.",
    "en": "Coast Guard Navik (General Duty) needs Class 12 with Physics-Maths and Navik (Domestic Branch) needs Class 10. The last cycle is closed; watch the official site for the new notification."
  },
  "tags": [
    "coast guard navik",
    "navik gd",
    "navik db",
    "cgept",
    "10vi 12vi naukri"
  ],
  "official": {
    "name": "joinindiancoastguard.cdac.in",
    "url": "https://joinindiancoastguard.cdac.in"
  },
  "jobInfo": {
    "posts": "Pichhle notification ke anusaar Navik GD 260 aur Navik DB 25 pad the (Yantrik sahit kul 365), naya notification dekhein",
    "salary": "Pay Level 3, mool vetan Rs 21,700 se shuru (pichhle notification ke anusaar), naya notification dekhein",
    "qualification": "Navik GD: 12vi Physics + Ganit; Navik DB: 10vi pass",
    "lastDate": "Notification aane par (form band hai)",
    "dates": [
      "Pichhla cycle: 6 se 21 October 2026 tak form bhare gaye the",
      "Naya notification aane par tareekhein official site par dekhein"
    ],
    "fees": [
      "Official notification me dekhein"
    ],
    "jobType": "Indian Coast Guard Navik (GD/DB)",
    "place": "Poora Bharat"
  },
  "body": {
    "hi": "<p>Bharatiya Tat Rakshak (Indian Coast Guard) samudra tat ki suraksha aur bachaav ka kaam karta hai. Isme Navik (General Duty) aur Navik (Domestic Branch) ke padon par bharti Coast Guard Enrolled Persons Test (CGEPT) ke dwara hoti hai. Pichhle cycle (Batch 01/2027 aur 02/2027) ke liye aavedan 21 October 2026 ko band ho chuke hain, isliye form band hai aur naya notification aane par hi aavedan karein. Pichhle cycle me aavedan SSC portal ke dwara liye gaye the, isliye naya raasta notification me zaroor jaanchein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><td>Aayojak</td><td>Indian Coast Guard, Raksha Mantralaya</td></tr><tr><td>Pad</td><td>Navik (General Duty) aur Navik (Domestic Branch)</td></tr><tr><td>Yogyata</td><td>GD: Physics aur Ganit ke saath 12vi; DB: 10vi pass</td></tr><tr><td>Chayan</td><td>Computer based pariksha, sharirik parikshan, dastavej jaanch aur medical</td></tr><tr><td>Aavedan</td><td>Online, notification me diye gaye official portal par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Navik GD ke liye maanyata praapt board se Physics aur Ganit ke saath 12vi pass hona chahiye.</li><li>Navik DB ke liye maanyata praapt board se 10vi pass hona chahiye.</li><li>Aayu seema batch ke hisaab se janm tithi ke roop me di jati hai; naye notification me apni janm tithi zaroor milayein.</li><li>Lambai, seena, vajan aur aankh ke maapdand pad ke hisaab se hote hain aur medical sakht hota hai.</li></ul><h3>Dastavej</h3><ul><li>10vi aur 12vi (GD ke liye) ki marksheet/praman patra</li><li>Aadhaar ya anya photo pehchan patra, haal ki photo aur hastakshar</li><li>Aarakshan shreni ka praman patra (yadi lagu ho)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Naya notification aane par joinindiancoastguard.cdac.in aur notification me diya gaya portal kholein.</li><li>Poora vigyapan padhkar pad aur batch ki yogyata jaanchein.</li><li>Online registration karke form bharein, photo-hastakshar upload karein.</li><li>Shulk (yadi ho) online jama karke form submit karein aur print surakshit rakhein.</li></ol><p><b>Dhyaan dein:</b> Pad, aayu seema aur aavedan portal har cycle me badal sakte hain. Sirf official Coast Guard/SSC notification ko hi sahi maanein.</p>",
    "en": "<p>The Indian Coast Guard protects the coastline and carries out sea rescue work. Recruitment for Navik (General Duty) and Navik (Domestic Branch) posts is done through the Coast Guard Enrolled Persons Test (CGEPT). Applications for the last cycle (Batches 01/2027 and 02/2027) closed on 21 October 2026, so the form is closed and you should apply only when a new notification arrives. In the last cycle applications were taken through the SSC portal, so always check the application route in the new notification.</p><h3>Key information</h3><table class=\"info-table\"><tr><td>Conducted by</td><td>Indian Coast Guard, Ministry of Defence</td></tr><tr><td>Posts</td><td>Navik (General Duty) and Navik (Domestic Branch)</td></tr><tr><td>Qualification</td><td>GD: Class 12 with Physics and Mathematics; DB: Class 10 pass</td></tr><tr><td>Selection</td><td>Computer based test, physical fitness test, document verification and medical</td></tr><tr><td>Application</td><td>Online, on the official portal named in the notification</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Navik GD requires Class 12 with Physics and Mathematics from a recognised board.</li><li>Navik DB requires Class 10 pass from a recognised board.</li><li>Age limits are given as date-of-birth ranges for each batch; match your date of birth in the new notification.</li><li>Height, chest, weight and eyesight standards differ by post and the medical is strict.</li></ul><h3>Documents</h3><ul><li>Class 10 and Class 12 (for GD) marksheets/certificates</li><li>Aadhaar or other photo ID, recent photograph and signature</li><li>Reservation category certificate, if applicable</li></ul><h3>How to apply</h3><ol><li>When the new notification arrives, open joinindiancoastguard.cdac.in and the portal named in the notification.</li><li>Read the full advertisement and check post and batch eligibility.</li><li>Register online, fill the form and upload photo and signature.</li><li>Pay the fee online if applicable, submit the form and keep a printout safe.</li></ol><p><b>Note:</b> Vacancies, age limits and the application portal can change every cycle. Trust only the official Coast Guard/SSC notification.</p>"
  }
},
{
  "id": "rrb-je-bharti",
  "category": "naukri",
  "column": "jobs",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "RRB JE Bharti: Railway me Junior Engineer, diploma/degree yogyata aur aavedan",
    "en": "RRB JE Recruitment: Junior Engineer in Railways, Diploma/Degree Eligibility and How to Apply"
  },
  "excerpt": {
    "hi": "Railway Recruitment Board Junior Engineer aur Depot Material Superintendent padon par bharti karta hai. Pichhle cycle ka form band hai; naya CEN aane par rrbapply.gov.in par aavedan karein.",
    "en": "Railway Recruitment Boards recruit Junior Engineers and Depot Material Superintendents. The last cycle is closed; apply on rrbapply.gov.in when the new CEN arrives."
  },
  "tags": [
    "rrb je",
    "junior engineer railway",
    "railway bharti",
    "diploma naukri",
    "rrb"
  ],
  "official": {
    "name": "rrbapply.gov.in",
    "url": "https://rrbapply.gov.in"
  },
  "jobInfo": {
    "posts": "Pichhle notification ke anusaar 4,487 pad the (sanshodhit), naya notification dekhein",
    "salary": "Pay Level 6, shuruaati mool vetan Rs 35,400 (pichhle notification ke anusaar), naya notification dekhein",
    "qualification": "Sambandhit branch me 3 saal ka diploma ya engineering degree",
    "lastDate": "Notification aane par (form band hai)",
    "dates": [
      "Pichhla cycle: 14 August se 13 September 2026 tak form bhare gaye the",
      "Naya CEN aane par tareekhein official site par dekhein"
    ],
    "fees": [
      "Rs 500 (pichhle notification ke anusaar, naya notification dekhein)",
      "SC/ST/mahila aadi ke liye Rs 250 (pichhle notification ke anusaar)"
    ],
    "jobType": "Indian Railways Junior Engineer (Group C)",
    "place": "Poora Bharat"
  },
  "body": {
    "hi": "<p>Railway Recruitment Board (RRB) Bharatiya Rail me Junior Engineer (JE) aur Depot Material Superintendent (DMS) jaise takneeki padon par bharti karta hai. Ye pad Civil, Mechanical, Electrical, Signal aur anya branchon me hote hain aur kaam rail patri, machine, bijli aur suraksha vyavastha se juda hota hai. Pichhle cycle (CEN 04/2026) ke liye aavedan 13 September 2026 ko band ho chuke hain, isliye form band hai aur naya notification aane par hi aavedan karein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><td>Aayojak</td><td>Railway Recruitment Board (RRB)</td></tr><tr><td>Pad</td><td>Junior Engineer aur Depot Material Superintendent</td></tr><tr><td>Yogyata</td><td>Sambandhit branch me 3 saal ka diploma ya BE/BTech degree</td></tr><tr><td>Chayan</td><td>CBT-1, CBT-2, dastavej jaanch aur medical parikshan</td></tr><tr><td>Aavedan</td><td>Online, rrbapply.gov.in par — naya CEN aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>JE ke liye pad ki branch se sambandhit diploma ya engineering degree chahiye; branch-wise yogyata CEN ke annexure me di hoti hai.</li><li>Pichhle notification me aayu 18 se 33 saal thi; aarakshit shreniyon ko niyamanusaar chhoot milti hai, sahi seema naye CEN me dekhein.</li><li>Ek ummeedvaar aam taur par ek hi RRB ke liye aavedan karta hai, isliye RRB aur pad pasand sochkar chunein.</li><li>Medical maapdand pad ke hisaab se hote hain, khaaskar aankh sambandhi niyam dhyaan se padhein.</li></ul><h3>Dastavej</h3><ul><li>10vi, 12vi aur diploma/degree ki marksheet/praman patra</li><li>Aadhaar ya anya photo pehchan patra, haal ki photo aur hastakshar</li><li>Aarakshan shreni ka praman patra (yadi lagu ho)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Naya CEN aane par rrbapply.gov.in ya apne kshetriya RRB ki website par vigyapan padhein.</li><li>Account banakar vyaktigat aur shaikshik jaankari bharein.</li><li>Ek RRB aur yogy pad chunein, photo-hastakshar upload karein.</li><li>Shulk online jama karke form submit karein aur print surakshit rakhein.</li></ol><p><b>Dhyaan dein:</b> Pad, branch aur tithi har CEN me badalte hain. Sirf RRB ke official CEN ko hi antim maanein aur galat branch bharne se bachein.</p>",
    "en": "<p>Railway Recruitment Boards (RRBs) recruit for technical posts such as Junior Engineer (JE) and Depot Material Superintendent (DMS) in Indian Railways. These posts are in Civil, Mechanical, Electrical, Signal and other branches, and the work relates to track, machines, power and safety systems. Applications for the last cycle (CEN 04/2026) closed on 13 September 2026, so the form is closed and you should apply only when a new notification arrives.</p><h3>Key information</h3><table class=\"info-table\"><tr><td>Conducted by</td><td>Railway Recruitment Boards (RRBs)</td></tr><tr><td>Posts</td><td>Junior Engineer and Depot Material Superintendent</td></tr><tr><td>Qualification</td><td>Three-year diploma or BE/BTech degree in the relevant branch</td></tr><tr><td>Selection</td><td>CBT-1, CBT-2, document verification and medical examination</td></tr><tr><td>Application</td><td>Online at rrbapply.gov.in, when the new CEN arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>JE requires a diploma or engineering degree in the branch of the post; branch-wise eligibility is given in the CEN annexure.</li><li>In the last notification the age was 18 to 33 years; reserved categories get relaxation as per rules, so check the exact limit in the new CEN.</li><li>A candidate generally applies to only one RRB, so choose the RRB and post preferences carefully.</li><li>Medical standards differ by post; read the eyesight rules especially carefully.</li></ul><h3>Documents</h3><ul><li>Class 10, Class 12 and diploma/degree marksheets/certificates</li><li>Aadhaar or other photo ID, recent photograph and signature</li><li>Reservation category certificate, if applicable</li></ul><h3>How to apply</h3><ol><li>When the new CEN arrives, read the advertisement on rrbapply.gov.in or your regional RRB website.</li><li>Create an account and fill personal and educational details.</li><li>Choose one RRB and eligible posts, and upload photo and signature.</li><li>Pay the fee online, submit the form and keep a printout safe.</li></ol><p><b>Note:</b> Vacancies, branches and dates change with every CEN. Treat only the RRB's official CEN as final and avoid filling a wrong branch.</p>"
  }
},
{
  "id": "india-post-gds-bharti",
  "category": "naukri",
  "column": "jobs",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "India Post GDS Bharti: 10vi pass par BPM, ABPM aur Dak Sevak, bina pariksha merit se chayan",
    "en": "India Post GDS Recruitment: BPM, ABPM and Dak Sevak for Class 10 Pass, Selection by Merit Without Exam"
  },
  "excerpt": {
    "hi": "Gramin Dak Sevak bharti me 10vi ke ankon ki merit se chayan hota hai, likhit pariksha nahi hoti. Pichhle schedule ka form band hai; naya notification official portal par dekhein.",
    "en": "Gramin Dak Sevak selection is by Class 10 marks merit, with no written exam. The last schedule is closed; watch the official portal for the new notification."
  },
  "tags": [
    "india post gds",
    "gramin dak sevak",
    "bpm abpm",
    "10vi pass naukri",
    "post office bharti"
  ],
  "official": {
    "name": "indiapostgdsonline.gov.in",
    "url": "https://indiapostgdsonline.gov.in"
  },
  "jobInfo": {
    "posts": "Official notification me dekhein (circle/division ke hisaab se pad hote hain)",
    "salary": "TRCA: BPM Rs 12,000-29,380, ABPM/Dak Sevak Rs 10,000-24,470 (pichhle notification ke anusaar), naya notification dekhein",
    "qualification": "10vi pass (Ganit aur English ke saath)",
    "lastDate": "Notification aane par (form band hai)",
    "dates": [
      "Pichhla schedule: September 2026 me form bhare gaye the",
      "Naya notification aane par tareekhein official portal par dekhein"
    ],
    "fees": [
      "Rs 100 (pichhle notification ke anusaar, naya notification dekhein)",
      "Shulk chhoot ke niyam notification anusaar"
    ],
    "jobType": "Gramin Dak Sevak (BPM/ABPM/Dak Sevak)",
    "place": "Poora Bharat (circle/division anusaar)"
  },
  "body": {
    "hi": "<p>Dak Vibhag (India Post) gaon aur kasbon ke dak gharon ke liye Gramin Dak Sevak (GDS) ki bharti karta hai, jisme Branch Postmaster (BPM), Assistant Branch Postmaster (ABPM) aur Dak Sevak ke pad hote hain. Is bharti ki sabse badi baat hai ki likhit pariksha nahi hoti; chayan 10vi ke ankon ki merit se hota hai. Pichhle schedule ke form band ho chuke hain, isliye form band hai aur naya notification aane par hi aavedan karein. Dhyaan dein, GDS niyamit kendra sarkar karmchari nahi hote aur unki seva shartein GDS niyamon se chalti hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><td>Aayojak</td><td>Dak Vibhag, India Post</td></tr><tr><td>Pad</td><td>BPM, ABPM aur Dak Sevak</td></tr><tr><td>Yogyata</td><td>Ganit aur English ke saath 10vi pass, sthaniya bhasha ka gyaan</td></tr><tr><td>Chayan</td><td>10vi ankon ki merit list aur dastavej jaanch (likhit pariksha nahi)</td></tr><tr><td>Aavedan</td><td>Online, official GDS portal par — naya notification aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Maanyata praapt board se Ganit aur English vishay ke saath 10vi pass hona anivarya hai.</li><li>Jis circle/division me aavedan karein, wahan ki sthaniya bhasha 10vi tak padhi honi chahiye.</li><li>Aayu aam taur par 18 se 40 saal hoti hai; aarakshit shreniyon ko niyamanusaar chhoot milti hai.</li><li>Computer chalane ka buniyadi gyaan aur cycle chalana aana chahiye; BPM ko dak ghar ke liye jagah ki vyavastha sambandhi shart bhi hoti hai.</li></ul><h3>Dastavej</h3><ul><li>10vi ki marksheet aur praman patra</li><li>Aadhaar, haal ki photo aur hastakshar</li><li>Jati, aay aur nivas sambandhi praman patra (yadi lagu ho)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Naya notification aane par official GDS portal kholein aur apne circle ka vigyapan padhein.</li><li>One-time registration karke login banayein.</li><li>Division aur pad ki pasand dhyaan se bharein, dastavej upload karein.</li><li>Shulk online jama karke form submit karein aur print surakshit rakhein.</li></ol><p><b>Dhyaan dein:</b> Pad circle/division ke hisaab se hote hain aur pasand galat bharne par merit me nuksaan hota hai. Sirf official portal ke notification ko hi sahi maanein.</p>",
    "en": "<p>The Department of Posts (India Post) recruits Gramin Dak Sevaks (GDS) for village and small-town post offices, covering Branch Postmaster (BPM), Assistant Branch Postmaster (ABPM) and Dak Sevak posts. The biggest feature of this recruitment is that there is no written exam; selection is by merit of Class 10 marks. Forms for the last schedule are closed, so the form is closed and you should apply only when a new notification arrives. Note that GDS are not regular central government employees and their service conditions are governed by GDS rules.</p><h3>Key information</h3><table class=\"info-table\"><tr><td>Conducted by</td><td>Department of Posts, India Post</td></tr><tr><td>Posts</td><td>BPM, ABPM and Dak Sevak</td></tr><tr><td>Qualification</td><td>Class 10 pass with Mathematics and English, knowledge of local language</td></tr><tr><td>Selection</td><td>Merit list of Class 10 marks and document verification (no written exam)</td></tr><tr><td>Application</td><td>Online on the official GDS portal, when the new notification arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Class 10 pass with Mathematics and English from a recognised board is compulsory.</li><li>The local language of the circle/division you apply for should have been studied up to Class 10.</li><li>Age is generally 18 to 40 years; reserved categories get relaxation as per rules.</li><li>Basic computer knowledge and ability to ride a bicycle are required; BPM also has a condition about arranging premises for the branch post office.</li></ul><h3>Documents</h3><ul><li>Class 10 marksheet and certificate</li><li>Aadhaar, recent photograph and signature</li><li>Caste, income and domicile certificates, if applicable</li></ul><h3>How to apply</h3><ol><li>When the new notification arrives, open the official GDS portal and read your circle's advertisement.</li><li>Do one-time registration and create a login.</li><li>Fill division and post preferences carefully and upload documents.</li><li>Pay the fee online, submit the form and keep a printout safe.</li></ol><p><b>Note:</b> Vacancies are circle/division-wise and wrong preferences can hurt your merit chances. Trust only the notification on the official portal.</p>"
  }
},
{
  "id": "sbi-po-bharti",
  "category": "naukri",
  "column": "jobs",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "SBI PO Bharti: State Bank me Probationary Officer, graduation yogyata aur aavedan",
    "en": "SBI PO Recruitment: Probationary Officer in State Bank, Graduation Eligibility and How to Apply"
  },
  "excerpt": {
    "hi": "SBI PO bank adhikari banne ka bada mauka hai, jisme prelims, mains aur interview hote hain. Pichhle cycle ka form band hai; naya vigyapan SBI careers page par dekhein.",
    "en": "SBI PO is a major route to becoming a bank officer, with prelims, mains and interview. The last cycle is closed; watch the SBI careers page for the new advertisement."
  },
  "tags": [
    "sbi po",
    "probationary officer",
    "bank bharti",
    "sbi careers",
    "graduation naukri"
  ],
  "official": {
    "name": "sbi.co.in",
    "url": "https://sbi.co.in"
  },
  "jobInfo": {
    "posts": "Pichhle notification ke anusaar 1,500 pad the, naya notification dekhein",
    "salary": "Mool vetan Rs 48,480 se shuru (pichhle notification ke anusaar), naya notification dekhein",
    "qualification": "Graduation (kisi bhi vishay me)",
    "lastDate": "Notification aane par (form band hai)",
    "dates": [
      "Pichhla cycle: 18 June se 8 July 2026 tak form bhare gaye the",
      "Naya vigyapan aane par tareekhein SBI careers page par dekhein"
    ],
    "fees": [
      "Rs 750 (pichhle notification ke anusaar, naya notification dekhein)",
      "SC/ST/PwBD ke liye shulk nahi (pichhle notification ke anusaar)"
    ],
    "jobType": "State Bank of India Probationary Officer",
    "place": "Poora Bharat"
  },
  "body": {
    "hi": "<p>State Bank of India (SBI) Probationary Officer (PO) ke padon par graduates ki bharti karta hai. PO bank ki shakhaon aur karyalayon me adhikari star ka kaam seekhta aur sambhalta hai, isliye ye bank kshetra ki sabse lokpriya bhartiyon me se ek hai. Pichhle cycle ke liye aavedan 8 July 2026 ko band ho chuke hain aur uski prakriya aage badh chuki hai, isliye form band hai aur naya vigyapan aane par hi aavedan karein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><td>Aayojak</td><td>State Bank of India (SBI)</td></tr><tr><td>Pad</td><td>Probationary Officer (Junior Management Grade Scale-I)</td></tr><tr><td>Yogyata</td><td>Kisi bhi vishay me graduation</td></tr><tr><td>Chayan</td><td>Prelims pariksha, Mains pariksha, psychometric test, group exercise aur interview</td></tr><tr><td>Aavedan</td><td>Online, SBI careers page se — naya vigyapan aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Maanyata praapt vishvavidyalaya se kisi bhi vishay me graduation chahiye; antim varsh ke chhatra sharton ke saath aavedan kar sakte hain.</li><li>Pichhle notification me aayu 21 se 30 saal thi; aarakshit shreniyon ko niyamanusaar chhoot milti hai.</li><li>Prayas (attempt) ki seema shreni ke hisaab se hoti hai, use vigyapan me zaroor jaanchein.</li><li>Chayan ke baad pariviksha (probation) avadhi aur seva sambandhi shartein vigyapan me di hoti hain.</li></ul><h3>Dastavej</h3><ul><li>10vi, 12vi aur graduation ki marksheet/degree</li><li>Aadhaar ya anya photo pehchan patra, haal ki photo aur hastakshar</li><li>Aarakshan shreni ka praman patra (yadi lagu ho)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Naya vigyapan aane par SBI ki official website ke careers section me PO vigyapan padhein.</li><li>Apply online link se registration karke form bharein.</li><li>Photo, hastakshar aur zaroori dastavej upload karein.</li><li>Shulk online jama karke form submit karein aur registration number surakshit rakhein.</li></ol><p><b>Dhyaan dein:</b> Pad, shulk aur pariksha tithi har cycle me badalte hain. Sirf SBI ki official website ke vigyapan ko hi sahi maanein.</p>",
    "en": "<p>The State Bank of India (SBI) recruits graduates for Probationary Officer (PO) posts. A PO learns and handles officer-level work in bank branches and offices, making this one of the most popular recruitments in the banking sector. Applications for the last cycle closed on 8 July 2026 and its process has moved ahead, so the form is closed and you should apply only when a new advertisement arrives.</p><h3>Key information</h3><table class=\"info-table\"><tr><td>Conducted by</td><td>State Bank of India (SBI)</td></tr><tr><td>Post</td><td>Probationary Officer (Junior Management Grade Scale-I)</td></tr><tr><td>Qualification</td><td>Graduation in any discipline</td></tr><tr><td>Selection</td><td>Prelims examination, Mains examination, psychometric test, group exercise and interview</td></tr><tr><td>Application</td><td>Online from the SBI careers page, when the new advertisement arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Graduation in any discipline from a recognised university is required; final-year students can apply subject to conditions.</li><li>In the last notification the age was 21 to 30 years; reserved categories get relaxation as per rules.</li><li>Attempt limits apply category-wise, so check them in the advertisement.</li><li>Probation period and service conditions after selection are given in the advertisement.</li></ul><h3>Documents</h3><ul><li>Class 10, Class 12 and graduation marksheets/degree</li><li>Aadhaar or other photo ID, recent photograph and signature</li><li>Reservation category certificate, if applicable</li></ul><h3>How to apply</h3><ol><li>When the new advertisement arrives, read the PO advertisement in the careers section of SBI's official website.</li><li>Register through the apply-online link and fill the form.</li><li>Upload photograph, signature and required documents.</li><li>Pay the fee online, submit the form and keep the registration number safe.</li></ol><p><b>Note:</b> Vacancies, fees and exam dates change every cycle. Trust only the advertisement on SBI's official website.</p>"
  }
},
{
  "id": "lic-aao-bharti",
  "category": "naukri",
  "column": "jobs",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "LIC AAO Bharti: Assistant Administrative Officer, graduation yogyata aur aavedan",
    "en": "LIC AAO Recruitment: Assistant Administrative Officer, Graduation Eligibility and How to Apply"
  },
  "excerpt": {
    "hi": "LIC AAO beema kshetra ka adhikari pad hai, jisme Generalist aur Specialist stream hote hain. Abhi naya notification nahi aaya hai; licindia.in ke careers section par nazar rakhein.",
    "en": "LIC AAO is an officer post in the insurance sector with Generalist and Specialist streams. No new notification is out yet; watch the careers section of licindia.in."
  },
  "tags": [
    "lic aao",
    "assistant administrative officer",
    "lic bharti",
    "insurance naukri",
    "graduation naukri"
  ],
  "official": {
    "name": "licindia.in",
    "url": "https://licindia.in"
  },
  "jobInfo": {
    "posts": "Official notification me dekhein (pichhle cycle me Generalist 350 sahit kul 841 pad the)",
    "salary": "Official notification me dekhein (pichhle notification ke anusaar mool vetan Rs 88,635 se shuru tha)",
    "qualification": "Generalist: graduation (kisi bhi vishay me); Specialist: pad anusaar yogyata",
    "lastDate": "Notification aane par (form band hai)",
    "dates": [
      "Pichhla cycle 2025 me aaya tha, uski prakriya poori ho chuki hai",
      "Naya notification aane par tareekhein licindia.in par dekhein"
    ],
    "fees": [
      "Official notification me dekhein"
    ],
    "jobType": "LIC Assistant Administrative Officer (Class I)",
    "place": "Poora Bharat"
  },
  "body": {
    "hi": "<p>Bharatiya Jeevan Beema Nigam (LIC) Assistant Administrative Officer (AAO) ke padon par bharti karta hai. Ye LIC ka pravesh star ka adhikari (Class I) pad hai, jisme prashasan, beema aur graahak seva se juda kaam hota hai. Bharti do stream me hoti hai — Generalist, jo kisi bhi vishay ke graduates ke liye hai, aur Specialist, jisme pad ke hisaab se vishesh yogyata maangi jati hai. Abhi naya notification nahi aaya hai aur form band hai, isliye naya notification aane par hi aavedan karein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><td>Aayojak</td><td>Bharatiya Jeevan Beema Nigam (LIC)</td></tr><tr><td>Pad</td><td>Assistant Administrative Officer — Generalist aur Specialist</td></tr><tr><td>Yogyata</td><td>Generalist: kisi bhi vishay me graduation; Specialist: pad anusaar</td></tr><tr><td>Chayan</td><td>Prelims pariksha, Mains pariksha, interview aur medical jaanch</td></tr><tr><td>Aavedan</td><td>Online, licindia.in ke careers section se — notification aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Generalist ke liye maanyata praapt vishvavidyalaya se graduation chahiye; result nirdharit tithi tak aana chahiye.</li><li>Specialist padon (jaise CA, actuary, legal aadi) ke liye alag peshevar yogyata hoti hai, jo vigyapan me di jati hai.</li><li>Aayu seema aur chhoot har vigyapan me di hoti hai; LIC ka koi nishchit saalana calendar nahi hota.</li><li>Aam taur par ek ummeedvaar ek hi stream/pad ke liye aavedan kar sakta hai, niyam vigyapan me jaanchein.</li></ul><h3>Dastavej</h3><ul><li>10vi, 12vi aur graduation ki marksheet/degree</li><li>Aadhaar ya anya photo pehchan patra, haal ki photo aur hastakshar</li><li>Aarakshan shreni aur specialist yogyata ka praman patra (yadi lagu ho)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Notification aane par licindia.in ke careers section me AAO vigyapan PDF padhein.</li><li>Apni stream chunein aur online registration karke form bharein.</li><li>Photo, hastakshar aur dastavej upload karein.</li><li>Shulk online jama karke form submit karein aur print surakshit rakhein.</li></ol><p><b>Dhyaan dein:</b> Bina official vigyapan ke koi pad sankhya ya tithi sahi nahi maani jayegi. Sirf licindia.in par aaye vigyapan ko hi antim maanein.</p>",
    "en": "<p>The Life Insurance Corporation of India (LIC) recruits for Assistant Administrative Officer (AAO) posts. This is LIC's entry-level officer (Class I) post, involving administration, insurance and customer service work. Recruitment is in two streams — Generalist, open to graduates of any discipline, and Specialist, which needs specific professional qualifications for each post. No new notification is out yet and the form is closed, so apply only when a new notification arrives.</p><h3>Key information</h3><table class=\"info-table\"><tr><td>Conducted by</td><td>Life Insurance Corporation of India (LIC)</td></tr><tr><td>Post</td><td>Assistant Administrative Officer — Generalist and Specialist</td></tr><tr><td>Qualification</td><td>Generalist: graduation in any discipline; Specialist: as per post</td></tr><tr><td>Selection</td><td>Prelims examination, Mains examination, interview and medical examination</td></tr><tr><td>Application</td><td>Online from the careers section of licindia.in, when the notification arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Generalist requires graduation from a recognised university; the result must be declared by the prescribed date.</li><li>Specialist posts (such as CA, actuary, legal etc.) have separate professional qualifications given in the advertisement.</li><li>Age limits and relaxations are given in each advertisement; LIC does not follow a fixed annual calendar.</li><li>Generally a candidate can apply for only one stream/post; check the rule in the advertisement.</li></ul><h3>Documents</h3><ul><li>Class 10, Class 12 and graduation marksheets/degree</li><li>Aadhaar or other photo ID, recent photograph and signature</li><li>Reservation category and specialist qualification certificates, if applicable</li></ul><h3>How to apply</h3><ol><li>When the notification arrives, read the AAO advertisement PDF in the careers section of licindia.in.</li><li>Choose your stream, register online and fill the form.</li><li>Upload photograph, signature and documents.</li><li>Pay the fee online, submit the form and keep a printout safe.</li></ol><p><b>Note:</b> Without an official advertisement, no vacancy figure or date should be treated as correct. Trust only the advertisement published on licindia.in.</p>"
  }
},
{
  "id": "fci-bharti",
  "category": "naukri",
  "column": "jobs",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "FCI Bharti: Food Corporation me Manager aur Assistant Grade III, yogyata aur aavedan",
    "en": "FCI Recruitment: Manager and Assistant Grade III in Food Corporation, Eligibility and How to Apply"
  },
  "excerpt": {
    "hi": "FCI me Manager (Category II) aur Assistant Grade III (Category III) padon par bharti hoti hai. Abhi naya official notification nahi aaya hai; viral pad sankhya par bharosa na karein.",
    "en": "FCI recruits Manager (Category II) and Assistant Grade III (Category III) posts. No fresh official notification is out yet; do not trust viral vacancy figures."
  },
  "tags": [
    "fci bharti",
    "food corporation",
    "assistant grade iii",
    "fci manager",
    "graduation naukri"
  ],
  "official": {
    "name": "fci.gov.in",
    "url": "https://fci.gov.in"
  },
  "jobInfo": {
    "posts": "Official notification me dekhein (abhi koi pad ghoshit nahi hai)",
    "salary": "Official notification me dekhein",
    "qualification": "Pad ke hisaab se graduation/diploma (official notification me dekhein)",
    "lastDate": "Notification aane par (form band hai)",
    "dates": [
      "Abhi naya official notification nahi aaya hai",
      "Notification aane par tareekhein fci.gov.in par dekhein"
    ],
    "fees": [
      "Official notification me dekhein"
    ],
    "jobType": "Food Corporation of India (Category II/III)",
    "place": "Poora Bharat (zone anusaar)"
  },
  "body": {
    "hi": "<p>Bharatiya Khadya Nigam (Food Corporation of India, FCI) desh me anaaj ki khareed, bhandaran aur vitran ka kaam karta hai. Isme Manager (Category II) aur Assistant Grade III (Category III) jaise padon par bharti hoti hai, jisme godam, gunvatta jaanch, lekha aur prashasan se juda kaam hota hai. Abhi FCI ka naya official notification nahi aaya hai aur form band hai, isliye naya notification aane par hi aavedan karein. Social media par ghoom rahi badi pad sankhyaon ko official ghoshna na maanein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><td>Aayojak</td><td>Food Corporation of India (FCI)</td></tr><tr><td>Pad</td><td>Manager (Category II), Assistant Grade III (Category III) aadi</td></tr><tr><td>Yogyata</td><td>Pad ke hisaab se graduation/diploma, notification me dekhein</td></tr><tr><td>Chayan</td><td>Online pariksha aur dastavej jaanch (pad anusaar, notification me)</td></tr><tr><td>Aavedan</td><td>Online, fci.gov.in ke recruitment section se — notification aane par</td></tr></table><h3>Yogyata / shartein</h3><ul><li>Manager padon ke liye aam taur par sambandhit vishay me graduation ya peshevar yogyata maangi jati hai.</li><li>Assistant Grade III ke alag-alag padon (General, Depot, Technical, Accounts aadi) ki yogyata alag hoti hai.</li><li>Aayu seema, zone pasand aur chhoot ke niyam vigyapan me diye jate hain; purane cycle ke niyam naye par lagu maanna sahi nahi hai.</li><li>Typing/computer sambandhi shart kuchh padon par ho sakti hai, use vigyapan me jaanchein.</li></ul><h3>Dastavej</h3><ul><li>10vi, 12vi aur graduation/diploma ki marksheet/praman patra</li><li>Aadhaar ya anya photo pehchan patra, haal ki photo aur hastakshar</li><li>Aarakshan shreni ka praman patra (yadi lagu ho)</li></ul><h3>Kaise karein / aavedan</h3><ol><li>Notification aane par fci.gov.in ke recruitment section me vigyapan number ke saath PDF padhein.</li><li>Vigyapan me diye gaye online portal par registration karein.</li><li>Pad aur zone ki pasand dhyaan se bharein, dastavej upload karein.</li><li>Shulk online jama karke form submit karein aur print surakshit rakhein.</li></ol><p><b>Dhyaan dein:</b> FCI khud farzi bharti aur agenton se savdhaan rehne ki chetavni deta hai. Naukri ke naam par kisi ko paisa na dein; sirf fci.gov.in ke vigyapan ko hi sahi maanein.</p>",
    "en": "<p>The Food Corporation of India (FCI) handles procurement, storage and distribution of food grains in the country. It recruits for posts such as Manager (Category II) and Assistant Grade III (Category III), involving warehouse, quality checking, accounts and administration work. No fresh official FCI notification is out yet and the form is closed, so apply only when a new notification arrives. Do not treat large vacancy figures circulating on social media as an official announcement.</p><h3>Key information</h3><table class=\"info-table\"><tr><td>Conducted by</td><td>Food Corporation of India (FCI)</td></tr><tr><td>Posts</td><td>Manager (Category II), Assistant Grade III (Category III) etc.</td></tr><tr><td>Qualification</td><td>Graduation/diploma as per post; see the notification</td></tr><tr><td>Selection</td><td>Online examination and document verification (as per post, in the notification)</td></tr><tr><td>Application</td><td>Online from the recruitment section of fci.gov.in, when the notification arrives</td></tr></table><h3>Eligibility / conditions</h3><ul><li>Manager posts generally require graduation in a relevant subject or a professional qualification.</li><li>Assistant Grade III posts (General, Depot, Technical, Accounts etc.) have different qualifications.</li><li>Age limits, zone preferences and relaxation rules are given in the advertisement; old-cycle rules should not be assumed for the new one.</li><li>Typing/computer conditions may apply to some posts; check them in the advertisement.</li></ul><h3>Documents</h3><ul><li>Class 10, Class 12 and graduation/diploma marksheets/certificates</li><li>Aadhaar or other photo ID, recent photograph and signature</li><li>Reservation category certificate, if applicable</li></ul><h3>How to apply</h3><ol><li>When the notification arrives, read the PDF with its advertisement number in the recruitment section of fci.gov.in.</li><li>Register on the online portal named in the advertisement.</li><li>Fill post and zone preferences carefully and upload documents.</li><li>Pay the fee online, submit the form and keep a printout safe.</li></ol><p><b>Note:</b> FCI itself warns candidates about fake recruitment and agents. Do not pay anyone in the name of a job; trust only the advertisement on fci.gov.in.</p>"
  }
},
{
  "id": "pm-garib-kalyan-anna-yojana",
  "category": "yojana",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "PM Garib Kalyan Anna Yojana: Muft Ration Kisko Aur Kitna Milta Hai",
    "en": "PM Garib Kalyan Anna Yojana: Who Gets Free Ration and How Much"
  },
  "excerpt": {
    "hi": "NFSA ration card par Antyodaya parivar ko 35 kg aur Priority parivar ke har sadasya ko 5 kg anaaj har mahine muft milta hai.",
    "en": "NFSA card holders get free foodgrains monthly: 35 kg per Antyodaya household and 5 kg per Priority Household member."
  },
  "tags": [
    "PMGKAY",
    "muft ration",
    "NFSA",
    "ration card"
  ],
  "official": {
    "name": "Department of Food and Public Distribution (DFPD)",
    "url": "https://dfpd.gov.in/pradhan-mantri-garib-kalyan-anna-yojana/en"
  },
  "body": {
    "hi": "<p>Pradhan Mantri Garib Kalyan Anna Yojana, jise PMGKAY kaha jata hai, National Food Security Act ke labharthiyon ko sarkari ration dukaan se muft anaaj dene ki yojana hai. Iska maksad hai ki garib parivar ko har mahine chawal, gehu ya mota anaaj bina paisa diye mile, taaki khane ki buniyadi zaroorat par bojh kam ho. Yojana April 2020 me shuru hui thi aur kendra sarkar ne muft anaaj ki vyavastha 1 January 2024 se December 2028 tak badha di hai. Iske liye alag se form bharne ki zaroorat nahi hoti; sahi NFSA ration card hi iska aadhar hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Baatein</th><th>Jaankari</th></tr><tr><td>Antyodaya (AAY) parivar</td><td>35 kg anaaj prati parivar prati mahina, muft</td></tr><tr><td>Priority (PHH) parivar</td><td>5 kg anaaj prati sadasya prati mahina, muft</td></tr><tr><td>Anaaj</td><td>Chawal, gehu ya mota anaaj, rajya ke hisab se</td></tr><tr><td>Avadhi</td><td>December 2028 tak muft vitran ghoshit</td></tr></table><h3>Yogyata</h3><ul><li>Parivar ke paas rajya dwara jaari valid Antyodaya ya Priority ration card ho.</li><li>Card me sadasyon ke naam sahi darj hon, kyunki PHH me anaaj sadasya ke hisab se milta hai.</li><li>Jinka card nahi hai, unhe pehle rajya ke khadya vibhag se NFSA card ke liye aavedan karna hoga.</li></ul><h3>Dastavej</h3><ul><li>Ration card</li><li>Aadhaar card, jahan e-KYC ya angutha satyapan manga jaye</li><li>Card me naam jodne ke liye janm praman ya parivar sambandhi kagaz, rajya niyam anusar</li></ul><h3>Kaise karein</h3><ol><li>Apne kshetra ki sarkari uchit mulya dukaan par mahine ke vitran samay par jayein.</li><li>Ration card dikhayein aur jahan lagu ho wahan biometric satyapan karein.</li><li>Taul kar anaaj lein aur raseed zaroor maangein.</li><li>Anaaj kam mile ya paisa manga jaye to jila khadya adhikari ya rajya ki shikayat vyavastha me shikayat karein.</li></ol><h3>Dhyaan dein</h3><p>Muft anaaj ke badle koi paisa dena nahi hai. Rajya ke hisab se anaaj ka prakar aur vitran ki tareekh alag ho sakti hai, isliye apne rajya ki jaankari official site par check karein. Card me galat naam ya purana pata ho to pehle use sudharwayein, warna labh ruk sakta hai.</p>",
    "en": "<p>The Pradhan Mantri Garib Kalyan Anna Yojana, known as PMGKAY, gives free foodgrains through fair price shops to beneficiaries covered under the National Food Security Act. Its purpose is simple: poor households should receive rice, wheat or coarse grains every month without paying, so that basic food needs do not become a burden. The scheme began in April 2020, and the central government has extended free distribution from 1 January 2024 to December 2028. There is no separate application form for PMGKAY; a valid NFSA ration card is the basis of the benefit.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Antyodaya (AAY) household</td><td>35 kg foodgrains per household per month, free</td></tr><tr><td>Priority (PHH) household</td><td>5 kg foodgrains per person per month, free</td></tr><tr><td>Grains</td><td>Rice, wheat or coarse grains, as per state allocation</td></tr><tr><td>Period</td><td>Free distribution announced till December 2028</td></tr></table><h3>Eligibility</h3><ul><li>The family must hold a valid Antyodaya or Priority ration card issued by the state.</li><li>Member names should be correctly entered, because PHH grain is calculated per person.</li><li>Families without a card must first apply for an NFSA ration card through the state food department.</li></ul><h3>Documents</h3><ul><li>Ration card</li><li>Aadhaar card, where e-KYC or fingerprint verification is asked</li><li>Birth or family documents for adding a member, as per state rules</li></ul><h3>How to avail</h3><ol><li>Visit your area fair price shop during the monthly distribution period.</li><li>Show the ration card and complete biometric verification where applicable.</li><li>Take the weighed grain and always ask for the receipt.</li><li>If grain is short or money is demanded, complain to the district food officer or the state grievance system.</li></ol><h3>Please note</h3><p>No money is to be paid for this free grain. The type of grain and distribution dates can differ by state, so check your state details on the official site. Correct any wrong name or old address on the card first, otherwise the benefit may stop.</p>"
  }
},
{
  "id": "esanjeevani-telemedicine",
  "category": "yojana",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "eSanjeevani: Ghar Baithe Muft Online Doctor Salah Kaise Lein",
    "en": "eSanjeevani: How to Consult a Doctor Online for Free from Home"
  },
  "excerpt": {
    "hi": "Swasthya Mantralaya ki eSanjeevani OPD se mobile ya computer par muft video salah aur e-prescription milta hai.",
    "en": "The Health Ministry's eSanjeevani OPD gives free video consultation and an e-prescription on mobile or computer."
  },
  "tags": [
    "eSanjeevani",
    "telemedicine",
    "online doctor",
    "muft OPD"
  ],
  "official": {
    "name": "eSanjeevani, Ministry of Health and Family Welfare",
    "url": "https://esanjeevani.mohfw.gov.in"
  },
  "body": {
    "hi": "<p>eSanjeevani Bharat sarkar ki rashtriya telemedicine seva hai, jise Swasthya aur Parivar Kalyan Mantralaya chalata hai aur C-DAC ne banaya hai. Isse mareez ghar baithe mobile ya computer par doctor se video par baat kar sakta hai aur online prescription pa sakta hai. Iske do roop hain: eSanjeevani OPD, jisme mareez seedha doctor se judta hai, aur Ayushman Arogya Mandir wala model, jisme gaon ke swasthya kendra ka karmchari mareez ko bade aspatal ke doctor se video par jodta hai. Dono me salah muft hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Baatein</th><th>Jaankari</th></tr><tr><td>Fees</td><td>Salah bilkul muft</td></tr><tr><td>Madhyam</td><td>Mobile, tablet ya computer par video call</td></tr><tr><td>Prescription</td><td>Online e-prescription milta hai</td></tr><tr><td>Portal</td><td>esanjeevani.mohfw.gov.in</td></tr></table><h3>Yogyata</h3><ul><li>Bharat ka koi bhi nagrik mobile number ke saath register kar sakta hai; aay ya card ki shart nahi hai.</li><li>Camera aur microphone wala device aur theek internet chahiye.</li><li> Kuch vishesh OPD, jaise CGHS, sirf unke labharthiyon ke liye hoti hain.</li></ul><h3>Dastavej</h3><ul><li>Mobile number, OTP ke liye</li><li>ABHA ID ho to rakhein, record judne me madad milti hai</li><li>Purani report ya prescription, upload karne ke liye</li></ul><h3>Kaise karein</h3><ol><li>Official portal kholein ya eSanjeevani app install karein.</li><li>Mobile number aur OTP se register ya login karein.</li><li>Apni takleef likhein, report upload karein aur sahi OPD chunein.</li><li>Token lekar online line me pratiksha karein; baari aane par video par doctor se baat karein.</li><li>Salah ke baad e-prescription download karke dawa lein.</li></ol><h3>Dhyaan dein</h3><p>Ye seva aapatkaal ke liye nahi hai. Seene me dard, saans ki takleef, behoshi ya gambheer chot ho to turant 108 par ambulance bulayein ya najdeeki aspatal jayein. OPD ka samay rajya ke hisab se badal sakta hai, isliye samay official site par check karein.</p>",
    "en": "<p>eSanjeevani is the Government of India's national telemedicine service, run by the Ministry of Health and Family Welfare and developed by C-DAC. It lets a patient speak to a doctor by video from home on a mobile or computer and receive an online prescription. It works in two ways: eSanjeevani OPD, where the patient connects directly with a doctor, and the Ayushman Arogya Mandir model, where a health worker at the village centre connects the patient by video to a doctor at a larger hospital. Consultation is free in both.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Fee</td><td>Consultation is completely free</td></tr><tr><td>Medium</td><td>Video call on mobile, tablet or computer</td></tr><tr><td>Prescription</td><td>Online e-prescription is given</td></tr><tr><td>Portal</td><td>esanjeevani.mohfw.gov.in</td></tr></table><h3>Eligibility</h3><ul><li>Any citizen in India can register with a mobile number; there is no income or card condition.</li><li>A device with camera and microphone and a reasonable internet connection are needed.</li><li>Some special OPDs, such as CGHS, are only for their own beneficiaries.</li></ul><h3>Documents</h3><ul><li>Mobile number for OTP</li><li>ABHA ID if available, as it helps link records</li><li>Old reports or prescriptions to upload</li></ul><h3>How to use</h3><ol><li>Open the official portal or install the eSanjeevani app.</li><li>Register or log in with your mobile number and OTP.</li><li>Write your problem, upload reports and choose the right OPD.</li><li>Take a token, wait in the online queue, and speak to the doctor by video when your turn comes.</li><li>Download the e-prescription after the consultation and buy medicines accordingly.</li></ol><h3>Please note</h3><p>This service is not for emergencies. For chest pain, breathing trouble, unconsciousness or serious injury, call 108 for an ambulance or go to the nearest hospital at once. OPD timings can differ by state, so check timings on the official site.</p>"
  }
},
{
  "id": "tele-manas-helpline",
  "category": "yojana",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Tele-MANAS 14416: Mansik Tanav Ke Liye Muft 24x7 Helpline",
    "en": "Tele-MANAS 14416: Free 24x7 Helpline for Mental Health Support"
  },
  "excerpt": {
    "hi": "Tanav, chinta ya neend ki pareshani ho to 14416 par muft aur gopniya salah din-raat milti hai.",
    "en": "For stress, anxiety or sleep problems, free and confidential counselling is available day and night on 14416."
  },
  "tags": [
    "Tele-MANAS",
    "14416",
    "mental health",
    "helpline"
  ],
  "official": {
    "name": "Tele-MANAS, Ministry of Health and Family Welfare",
    "url": "https://telemanas.mohfw.gov.in"
  },
  "body": {
    "hi": "<p>Tele-MANAS, yani Tele Mental Health Assistance and Networking Across States, Swasthya Mantralaya ki mansik swasthya seva hai. Ye 10 October 2022 ko shuru hui thi taaki door-daraz ke ilaakon me rehne wale log bhi bina aspatal gaye salah pa sakein. Rashtriya toll-free number 14416 par call karne se prashikshit counsellor baat karta hai, samasya samajhta hai aur zaroorat padne par jila mansik swasthya karyakram ya visheshagya se jodta hai. Seva muft, gopniya aur 24 ghante, saaton din uplabdh hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Baatein</th><th>Jaankari</th></tr><tr><td>Helpline</td><td>14416, toll-free</td></tr><tr><td>Samay</td><td>24x7, din-raat</td></tr><tr><td>Fees</td><td>Muft aur gopniya</td></tr><tr><td>Bhasha</td><td>Apni bhasha chunne ki suvidha, kai bhashaon me seva</td></tr></table><h3>Yogyata</h3><ul><li>Koi bhi vyakti tanav, chinta, udaasi, neend ki pareshani ya mansik dabav me call kar sakta hai.</li><li>Parivar ke sadasya aur dekhbhal karne wale bhi margdarshan ke liye call kar sakte hain.</li><li>Koi form, registration ya fees nahi hai.</li></ul><h3>Dastavej</h3><ul><li>Koi dastavej zaroori nahi hai</li><li>Sirf phone se call karna hai</li><li>Pehle se ilaaj chal raha ho to dawa ki jaankari paas rakhein</li></ul><h3>Kaise karein</h3><ol><li>Phone me 14416 number save karke call karein.</li><li>Apni pasand ki bhasha chunein, call rajya ki Tele-MANAS cell se judti hai.</li><li>Counsellor ko apni pareshani aaram se batayein.</li><li>Zaroorat ho to counsellor aage ki salah, video consultation ya najdeeki seva ka rasta batata hai.</li></ol><h3>Dhyaan dein</h3><p>Counsellor phone par dawa nahi likhta; dawa ke liye doctor ki salah alag se leni hoti hai. Agar koi vyakti turant khatre me ho ya khud ko nuksan pahunchane ki sthiti ho, to helpline ke saath-saath 112 par call karein ya najdeeki aapatkaal seva tak turant pahunchein. Madad maangna kamzori nahi hai.</p>",
    "en": "<p>Tele-MANAS, short for Tele Mental Health Assistance and Networking Across States, is the Health Ministry's mental health service. It was launched on 10 October 2022 so that people in remote areas could also get counselling without travelling to a hospital. On calling the national toll-free number 14416, a trained counsellor listens, understands the problem and, where needed, links the caller to the District Mental Health Programme or a specialist. The service is free, confidential and available 24 hours a day, seven days a week.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Helpline</td><td>14416, toll-free</td></tr><tr><td>Timing</td><td>24x7, day and night</td></tr><tr><td>Fee</td><td>Free and confidential</td></tr><tr><td>Language</td><td>Choice of language, service in many languages</td></tr></table><h3>Eligibility</h3><ul><li>Anyone facing stress, anxiety, sadness, sleep problems or mental pressure can call.</li><li>Family members and caregivers can also call for guidance.</li><li>There is no form, registration or fee.</li></ul><h3>Documents</h3><ul><li>No document is required</li><li>Only a phone call is needed</li><li>If treatment is already going on, keep medicine details nearby</li></ul><h3>How to use</h3><ol><li>Save 14416 in your phone and call.</li><li>Choose your preferred language; the call is routed to your state's Tele-MANAS cell.</li><li>Tell the counsellor your problem calmly and in your own words.</li><li>If needed, the counsellor guides you to further counselling, video consultation or a nearby service.</li></ol><h3>Please note</h3><p>A counsellor does not prescribe medicines on the phone; medicines need a doctor's advice separately. If someone is in immediate danger or may harm themselves, call 112 along with the helpline or reach the nearest emergency service at once. Asking for help is not a weakness.</p>"
  }
},
{
  "id": "janani-shishu-suraksha-karyakram",
  "category": "yojana",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Janani Shishu Suraksha Karyakram: Sarkari Aspatal Me Muft Delivery",
    "en": "Janani Shishu Suraksha Karyakram: Free Delivery in Government Hospitals"
  },
  "excerpt": {
    "hi": "Sarkari aspatal me delivery, caesarean, dawa, jaanch, khoon, khana aur transport muft milta hai; bimar shishu ko bhi 1 saal tak muft ilaaj.",
    "en": "Delivery, caesarean, medicines, tests, blood, diet and transport are free in public hospitals; sick infants up to one year also get free care."
  },
  "tags": [
    "JSSK",
    "muft delivery",
    "garbhavati",
    "NHM"
  ],
  "official": {
    "name": "National Health Mission (NHM)",
    "url": "https://nhm.gov.in/"
  },
  "body": {
    "hi": "<p>Janani Shishu Suraksha Karyakram, yani JSSK, Rashtriya Swasthya Mission ke tahat chalne wala karyakram hai. Iska uddeshya hai ki paiso ki kami ke karan koi garbhavati mahila delivery me deri na kare aur maa-bachche ki jaan jokhim me na pade. Sarkari swasthya sansthan me delivery karane wali har garbhavati mahila ko bina kharch ke seva milti hai, caesarean operation samet. Ek saal tak ke bimar navjaat aur shishu ko bhi isi tarah muft ilaaj ka adhikar hai. Iske liye aay ya jaati ki shart nahi hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Seva</th><th>Jaankari</th></tr><tr><td>Delivery aur caesarean</td><td>Sarkari sansthan me muft</td></tr><tr><td>Dawa, jaanch, khoon</td><td>Muft, zaroorat ke hisab se</td></tr><tr><td>Khana</td><td>Normal delivery par 3 din, caesarean par 7 din tak muft</td></tr><tr><td>Transport</td><td>Ghar se aspatal, referral aur wapas ghar tak muft</td></tr></table><h3>Yogyata</h3><ul><li>Sarkari swasthya sansthan me delivery karane wali har garbhavati mahila.</li><li>Garbhavastha ya delivery ke baad ki jatilta ke liye bharti mahila.</li><li>Ek saal ki umar tak ka bimar navjaat ya shishu.</li></ul><h3>Dastavej</h3><ul><li>Maa-bachcha suraksha card ya garbhavastha jaanch card</li><li>Aadhaar card, uplabdh ho to</li><li>Purani jaanch report, agar ho</li></ul><h3>Kaise karein</h3><ol><li>Garbhavastha ka panjikaran najdeeki sarkari swasthya kendra, PHC ya CHC me karayein.</li><li>Delivery ke samay sarkari aspatal jayein; transport ke liye rajya ki muft ambulance seva ka upyog karein.</li><li>Bharti ke samay JSSK ke tahat muft seva ki jaankari counter par spasht karein.</li><li>Koi paisa manga jaye to aspatal prabandhan ya jila swasthya adhikari se shikayat karein.</li></ol><h3>Dhyaan dein</h3><p>JSSK me nakad paisa nahi milta, seva muft milti hai. Nakad sahayta wali Janani Suraksha Yojana isse alag hai aur dono ka labh niyam anusar ek saath mil sakta hai. Niji aspatal me ye adhikar lagu nahi hota. Transport number rajya ke hisab se alag ho sakta hai, official site par check karein.</p>",
    "en": "<p>Janani Shishu Suraksha Karyakram, or JSSK, runs under the National Health Mission. Its aim is that no pregnant woman should delay delivery for want of money and put the life of mother and child at risk. Every pregnant woman delivering in a government health institution is entitled to zero-expense care, including caesarean section. A sick newborn or infant up to one year of age has the same right to free treatment. There is no condition of income or caste.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Service</th><th>Detail</th></tr><tr><td>Delivery and caesarean</td><td>Free in government institutions</td></tr><tr><td>Medicines, tests, blood</td><td>Free, as required</td></tr><tr><td>Diet</td><td>Free up to 3 days for normal delivery, 7 days for caesarean</td></tr><tr><td>Transport</td><td>Free from home to hospital, for referral and drop back home</td></tr></table><h3>Eligibility</h3><ul><li>Every pregnant woman delivering in a government health institution.</li><li>Women admitted for complications during pregnancy or after delivery.</li><li>Sick newborns and infants up to one year of age.</li></ul><h3>Documents</h3><ul><li>Mother and child protection card or antenatal card</li><li>Aadhaar card, if available</li><li>Previous test reports, if any</li></ul><h3>How to avail</h3><ol><li>Register the pregnancy at the nearest government health centre, PHC or CHC.</li><li>Go to a government hospital for delivery; use the state's free ambulance service for transport.</li><li>At admission, clearly mention free services under JSSK at the counter.</li><li>If money is demanded, complain to the hospital management or district health officer.</li></ol><h3>Please note</h3><p>JSSK gives free services, not cash in hand. The cash assistance scheme, Janani Suraksha Yojana, is separate, and both can be availed together as per rules. This entitlement does not apply in private hospitals. Transport numbers can differ by state, so check the official site.</p>"
  }
},
{
  "id": "pm-surakshit-matritva-abhiyan",
  "category": "yojana",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "PM Surakshit Matritva Abhiyan: Har Mahine Ki 9 Tareekh Ko Muft Garbh Jaanch",
    "en": "PM Surakshit Matritva Abhiyan: Free Pregnancy Check-up on the 9th of Every Month"
  },
  "excerpt": {
    "hi": "Garbhavastha ke dusre-teesre charan me sarkari kendra par doctor dwara muft jaanch, test aur dawa milti hai.",
    "en": "In the second and third trimesters, free check-up by a doctor, tests and medicines are given at government facilities."
  },
  "tags": [
    "PMSMA",
    "garbh jaanch",
    "matritva",
    "9 tareekh"
  ],
  "official": {
    "name": "Pradhan Mantri Surakshit Matritva Abhiyan (PMSMA)",
    "url": "https://pmsma.mohfw.gov.in/about-scheme/"
  },
  "body": {
    "hi": "<p>Pradhan Mantri Surakshit Matritva Abhiyan, yani PMSMA, Swasthya Mantralaya ka karyakram hai jo June 2016 me shuru hua. Iske tahat har mahine ki 9 tareekh ko nirdharit sarkari swasthya kendron par garbhavati mahilaon ki muft aur gunvatta wali jaanch hoti hai. Khaas dhyaan garbhavastha ke dusre aur teesre charan par hai, taaki kam se kam ek baar doctor ya visheshagya mahila ko dekhe, jokhim wali garbhavastha samay par pehchani jaye aur sahi ilaaj shuru ho sake. Ye jaanch aam garbh jaanch ke alawa hoti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Baatein</th><th>Jaankari</th></tr><tr><td>Jaanch ka din</td><td>Har mahine ki 9 tareekh</td></tr><tr><td>Fees</td><td>Bilkul muft</td></tr><tr><td>Sevayein</td><td>Doctor jaanch, khoon-peshab test, dusre charan me ek ultrasound, IFA aur calcium jaisi dawa</td></tr><tr><td>Toll-free number</td><td>1800-180-1104</td></tr></table><h3>Yogyata</h3><ul><li>Garbhavastha ke dusre ya teesre charan me har garbhavati mahila.</li><li>Koi aay seema ya card ki shart nahi hai.</li><li>Jokhim wali garbhavastha me mahila ko laal sticker se chihnit karke aage ki dekhbhal di jati hai; jokhim na ho to hara sticker milta hai.</li></ul><h3>Dastavej</h3><ul><li>Maa-bachcha suraksha card ya garbh jaanch card</li><li>Purani report aur ultrasound report, agar ho</li><li>Aadhaar card, uplabdh ho to</li></ul><h3>Kaise karein</h3><ol><li>Apne najdeeki PHC, CHC, jila aspatal ya shahari swasthya kendra par PMSMA clinic ki jaankari lein.</li><li>Mahine ki 9 tareekh ko card aur report lekar kendra pahunchein.</li><li>Doctor ki jaanch, test aur salah ek hi jagah lein.</li><li>Agli jaanch aur delivery ki yojana ASHA ya ANM se samajh kar likh lein.</li></ol><h3>Dhyaan dein</h3><p>9 tareekh ko chhutti padne par vyavastha rajya ke hisab se badal sakti hai, isliye jaane se pehle kendra ya official site par check karein. Jaanch me jokhim mile to ghabrayein nahi, doctor ke bataye samay par dobara jaanch aur bade aspatal me delivery ki yojana banana hi suraksha hai.</p>",
    "en": "<p>The Pradhan Mantri Surakshit Matritva Abhiyan, or PMSMA, is a Health Ministry programme launched in June 2016. Under it, pregnant women receive free and quality antenatal care at designated government health facilities on the 9th of every month. The focus is on the second and third trimesters, so that a doctor or specialist examines the woman at least once, high-risk pregnancy is identified in time, and correct treatment can begin. This check-up is in addition to routine antenatal care.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Check-up day</td><td>9th of every month</td></tr><tr><td>Fee</td><td>Completely free</td></tr><tr><td>Services</td><td>Doctor examination, blood and urine tests, one ultrasound in the second trimester, medicines such as IFA and calcium</td></tr><tr><td>Toll-free number</td><td>1800-180-1104</td></tr></table><h3>Eligibility</h3><ul><li>Every pregnant woman in the second or third trimester.</li><li>There is no income limit or card condition.</li><li>A high-risk pregnancy is marked with a red sticker for further care; where no risk is found, a green sticker is given.</li></ul><h3>Documents</h3><ul><li>Mother and child protection card or antenatal card</li><li>Previous reports and ultrasound report, if any</li><li>Aadhaar card, if available</li></ul><h3>How to avail</h3><ol><li>Ask your nearest PHC, CHC, district hospital or urban health facility about the PMSMA clinic.</li><li>Reach the facility on the 9th of the month with your card and reports.</li><li>Get the doctor's examination, tests and counselling at one place.</li><li>Note down the next check-up and delivery plan after discussing with the ASHA or ANM.</li></ol><h3>Please note</h3><p>If the 9th is a holiday, arrangements may change as per the state, so check with the facility or the official site before going. If a risk is found, do not panic; returning on the doctor's advised date and planning delivery at a bigger hospital is the real safety step.</p>"
  }
},
{
  "id": "rashtriya-arogya-nidhi",
  "category": "yojana",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Rashtriya Arogya Nidhi: Gambheer Bimari Ke Ilaaj Ke Liye 15 Lakh Tak Sahayta",
    "en": "Rashtriya Arogya Nidhi: Up to Rs 15 Lakh Help for Serious Illness Treatment"
  },
  "excerpt": {
    "hi": "Garibi rekha se neeche ke mareez ko sarkari super-speciality aspatal me jaanleva bimari ke ilaaj ke liye ek baar ki aarthik sahayta milti hai.",
    "en": "Poor patients below the poverty line get one-time financial help for life-threatening illness treatment in government super-speciality hospitals."
  },
  "tags": [
    "Rashtriya Arogya Nidhi",
    "RAN",
    "ilaaj sahayta",
    "BPL"
  ],
  "official": {
    "name": "Ministry of Health and Family Welfare, Poor Patients Financial Support",
    "url": "https://mohfw.gov.in/?q=Major-Programmes/poor-patients-financial-support"
  },
  "body": {
    "hi": "<p>Rashtriya Arogya Nidhi, yani RAN, Swasthya Mantralaya ki umbrella yojana hai. Iske tahat garibi rekha se neeche jeevan yapan karne wale mareez ko, jo dil, gurda, liver, cancer jaisi jaanleva bimari se peedit ho aur sarkari super-speciality aspatal me ilaaj kara raha ho, ek baar ki aarthik sahayta di jati hai. Paisa mareez ke haath me nahi milta; rakam seedha ilaaj karne wale aspatal ko jaari hoti hai. Cancer ke liye Health Minister's Cancer Patient Fund aur kuch durlabh bimariyon ke liye alag ghatak bhi isi umbrella me hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Ghatak</th><th>Adhikam sahayta</th></tr><tr><td>Rashtriya Arogya Nidhi</td><td>15 lakh rupaye tak</td></tr><tr><td>Health Minister's Cancer Patient Fund</td><td>15 lakh rupaye tak</td></tr><tr><td>Durlabh bimari ghatak</td><td>20 lakh rupaye tak, nirdharit bimariyon par</td></tr><tr><td>Bhugtan</td><td>Seedha aspatal ko, mareez ko nakad nahi</td></tr></table><h3>Yogyata</h3><ul><li>Mareez rajya ki garibi rekha se neeche ho.</li><li>Bimari jaanleva ho aur ilaaj sarkari super-speciality aspatal ya sansthan me ho raha ho.</li><li>Ayushman Bharat me cover na hone wale ilaaj ke liye bhi niyam anusar aavedan ho sakta hai.</li></ul><h3>Dastavej</h3><ul><li>Aay praman patra ya garibi sambandhi praman</li><li>Ilaaj karne wale doctor ke hastakshar aur Medical Superintendent ke prati-hastakshar wala nirdharit form</li><li>Bimari ki report aur ilaaj ka anumaanit kharch</li><li>Aadhaar aur ration card ki copy</li></ul><h3>Kaise karein</h3><ol><li>Sarkari aspatal me ilaaj shuru karke wahan ke sahayta kendra ya Medical Superintendent karyalaya se RAN form lein.</li><li>Form ke saath aay praman aur report jodkar aspatal me jama karein.</li><li>Kuch rajyon me online prakriya hai, jahan aspatal RAN ID banakar aavedan aage badhata hai.</li><li>Manzoori ke baad rakam aspatal ko jaati hai; sthiti aspatal se hi poochte rahein.</li></ol><h3>Dhyaan dein</h3><p>Niji aspatal ke ilaaj par ye sahayta nahi milti. Har bimari cover nahi hoti, isliye pehle aspatal aur official site par check karein ki bimari suchi me hai ya nahi. Kisi dalal ko paisa na dein; aavedan aspatal ke madhyam se hi hota hai.</p>",
    "en": "<p>Rashtriya Arogya Nidhi, or RAN, is an umbrella scheme of the Health Ministry. Under it, a patient living below the poverty line who suffers from a life-threatening disease relating to the heart, kidney, liver or cancer and is taking treatment in a government super-speciality hospital receives one-time financial assistance. The money is not given in cash to the patient; it is released directly to the treating hospital. The Health Minister's Cancer Patient Fund for cancer and a separate component for specified rare diseases are part of the same umbrella.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Component</th><th>Maximum assistance</th></tr><tr><td>Rashtriya Arogya Nidhi</td><td>Up to Rs 15 lakh</td></tr><tr><td>Health Minister's Cancer Patient Fund</td><td>Up to Rs 15 lakh</td></tr><tr><td>Rare diseases component</td><td>Up to Rs 20 lakh, for specified diseases</td></tr><tr><td>Payment</td><td>Directly to the hospital, no cash to patient</td></tr></table><h3>Eligibility</h3><ul><li>The patient must be below the state poverty line.</li><li>The disease must be life-threatening and treatment must be in a government super-speciality hospital or institute.</li><li>Treatment not covered under Ayushman Bharat may also be considered as per rules.</li></ul><h3>Documents</h3><ul><li>Income certificate or poverty proof</li><li>Prescribed form signed by the treating doctor and countersigned by the Medical Superintendent</li><li>Disease reports and estimated cost of treatment</li><li>Copy of Aadhaar and ration card</li></ul><h3>How to apply</h3><ol><li>Start treatment in a government hospital and take the RAN form from its help desk or the Medical Superintendent's office.</li><li>Submit the form with income proof and reports in the hospital.</li><li>In some states the process is online, where the hospital generates a RAN ID and forwards the application.</li><li>After approval the amount goes to the hospital; keep asking the hospital for status.</li></ol><h3>Please note</h3><p>This help is not available for treatment in a private hospital. Not every disease is covered, so first check with the hospital and on the official site whether the disease is in the list. Do not pay any middleman; the application moves only through the hospital.</p>"
  }
},
{
  "id": "pm-national-dialysis-programme",
  "category": "yojana",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "PM National Dialysis Programme: BPL Mareezon Ke Liye Muft Dialysis",
    "en": "PM National Dialysis Programme: Free Dialysis for BPL Patients"
  },
  "excerpt": {
    "hi": "Gurda rog ke BPL mareezon ko jila aspatal ke dialysis kendra par muft haemodialysis milta hai.",
    "en": "BPL kidney patients get free haemodialysis at district hospital dialysis centres."
  },
  "tags": [
    "PMNDP",
    "dialysis",
    "gurda rog",
    "muft ilaaj"
  ],
  "official": {
    "name": "PM National Dialysis Programme Portal, MoHFW",
    "url": "https://pmndp.mohfw.gov.in"
  },
  "body": {
    "hi": "<p>Pradhan Mantri National Dialysis Programme, yani PMNDP, 2016-17 me Rashtriya Swasthya Mission ke tahat shuru hua. Chronic kidney disease ke mareez ko baar-baar dialysis karana padta hai aur niji kendra par iska kharch garib parivar ke liye bahut bhari hota hai. Isi liye jila aspatalon me dialysis kendra banaye gaye hain, jahan garibi rekha se neeche ke mareezon ko dialysis muft milta hai. Haemodialysis ke saath 2020 se peritoneal dialysis bhi karyakram me shamil hai. Kendra sarkari vyavastha ya PPP model se chal sakte hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Baatein</th><th>Jaankari</th></tr><tr><td>Kisko muft</td><td>BPL mareezon ko sarkari kendra par</td></tr><tr><td>Seva</td><td>Haemodialysis aur peritoneal dialysis</td></tr><tr><td>Sthan</td><td>Jila aspatal aur rajya ke dialysis kendra</td></tr><tr><td>Portal</td><td>ABHA ID se panjikaran, ek jagah se dusri jagah portability</td></tr></table><h3>Yogyata</h3><ul><li>Doctor dwara dialysis ki zaroorat pramanit chronic kidney disease ka mareez.</li><li>Muft seva ke liye BPL ya rajya dwara maanya garibi praman.</li><li>Gair-BPL mareez ko rajya niyam anusar riyayati dar par seva mil sakti hai.</li></ul><h3>Dastavej</h3><ul><li>BPL card, ration card ya aay praman, rajya niyam anusar</li><li>Aadhaar card aur ABHA ID, ho to</li><li>Gurda rog ki report aur doctor ka referral</li></ul><h3>Kaise karein</h3><ol><li>Sarkari aspatal ke doctor ya nephrologist se jaanch aur dialysis ka referral lein.</li><li>Jila aspatal ke dialysis kendra par jakar slot aur panjikaran ki jaankari lein.</li><li>ABHA ID ke saath PMNDP portal par panjikaran karayein, taaki record aur portability bani rahe.</li><li>Kendra dwara diye gaye samay par niyamit dialysis karayein aur report sambhal kar rakhein.</li></ol><h3>Dhyaan dein</h3><p>Muft dialysis ka matlab session ka kharch hai; kuch dawa, jaanch ya aane-jaane ka kharch alag ho sakta hai, isliye kendra se pehle spasht pooch lein. Slot ki uplabdhata kendra ke hisab se badalti hai. Apne jile ke kendra ki sthiti official site par check karein.</p>",
    "en": "<p>The Pradhan Mantri National Dialysis Programme, or PMNDP, was launched in 2016-17 under the National Health Mission. A chronic kidney disease patient needs dialysis again and again, and at a private centre this cost is very heavy for a poor family. Dialysis centres have therefore been set up in district hospitals, where patients below the poverty line receive dialysis free of cost. Along with haemodialysis, peritoneal dialysis is also included in the programme since 2020. Centres may run in-house or through the PPP mode.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Free for whom</td><td>BPL patients at government centres</td></tr><tr><td>Services</td><td>Haemodialysis and peritoneal dialysis</td></tr><tr><td>Place</td><td>District hospitals and state dialysis centres</td></tr><tr><td>Portal</td><td>Registration with ABHA ID, portability across centres</td></tr></table><h3>Eligibility</h3><ul><li>A chronic kidney disease patient whose need for dialysis is certified by a doctor.</li><li>BPL or state-accepted poverty proof for the free service.</li><li>Non-BPL patients may get the service at subsidised rates as per state rules.</li></ul><h3>Documents</h3><ul><li>BPL card, ration card or income proof, as per state rules</li><li>Aadhaar card and ABHA ID, if available</li><li>Kidney disease reports and doctor's referral</li></ul><h3>How to avail</h3><ol><li>Get examined by a government hospital doctor or nephrologist and take a dialysis referral.</li><li>Visit the district hospital dialysis centre and ask about slots and registration.</li><li>Get registered on the PMNDP portal with ABHA ID so records and portability are maintained.</li><li>Take dialysis regularly at the time given by the centre and keep reports safely.</li></ol><h3>Please note</h3><p>Free dialysis covers the session; some medicines, tests or travel may cost separately, so ask the centre clearly in advance. Slot availability varies by centre. Check the position of your district centre on the official site.</p>"
  }
},
{
  "id": "mission-vatsalya",
  "category": "yojana",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Mission Vatsalya: Bachchon Ki Suraksha, Sponsorship Aur Child Helpline 1098",
    "en": "Mission Vatsalya: Child Protection, Sponsorship and Child Helpline 1098"
  },
  "excerpt": {
    "hi": "Dekhbhal aur suraksha ke zarooratmand bachchon ke liye sponsorship, foster care, sanstha dekhbhal aur 1098 helpline ki vyavastha hai.",
    "en": "Children in need of care and protection get sponsorship, foster care, institutional care and the 1098 helpline."
  },
  "tags": [
    "Mission Vatsalya",
    "child helpline 1098",
    "bachcha suraksha",
    "sponsorship"
  ],
  "official": {
    "name": "Ministry of Women and Child Development",
    "url": "https://wcd.gov.in/offerings/mission-vatsalya-scheme"
  },
  "body": {
    "hi": "<p>Mission Vatsalya Mahila aur Bal Vikas Mantralaya ki kendra-prayojit yojana hai, jisne purani Child Protection Services yojana ko apne me samahit kiya hai. Iska aadhar Juvenile Justice Act, 2015 hai. Yojana ka maksad hai ki dekhbhal aur suraksha ke zarooratmand bachche, aur kanoon se takraav me aaye bachche, surakshit mahaul me bade hon aur koi bachcha peeche na chhoote. Rajya sarkarein jila star par District Child Protection Unit aur Child Welfare Committee ke madhyam se isey chalati hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Seva</th><th>Jaankari</th></tr><tr><td>Child Helpline</td><td>1098, aapatkaal me 112 se judi vyavastha</td></tr><tr><td>Gair-sanstha dekhbhal</td><td>Sponsorship, foster care, god lena aur after care</td></tr><tr><td>Sanstha dekhbhal</td><td>Children Home, Open Shelter, vishesh god lene wali agency aadi</td></tr><tr><td>Sponsorship sahayta</td><td>Guidelines anusar prati bachcha prati mahina anudaan; vartaman rakam official site par check karein</td></tr></table><h3>Yogyata</h3><ul><li>Anath, besahara, shoshan ya upeksha ke shikar aur dekhbhal ke zarooratmand bachche.</li><li>Sponsorship me bachcha apne ya rishtedaar parivar ke saath rehta hai, taaki garibi ke karan use sanstha na jana pade.</li><li>Antim nirnay Child Welfare Committee aur jila ikai ki jaanch ke baad hota hai.</li></ul><h3>Dastavej</h3><ul><li>Bachche ki umar aur pehchan sambandhi kagaz, uplabdh ho to</li><li>Parivar ki aay aur sthiti sambandhi jaankari</li><li>School ya swasthya record, agar ho</li></ul><h3>Kaise karein</h3><ol><li>Bachcha turant khatre me ho to 1098 ya 112 par call karein.</li><li>Sponsorship ya dekhbhal ke liye jile ki District Child Protection Unit se sampark karein.</li><li>Ikai ghar ki sthiti ki jaanch karke mamla Child Welfare Committee ke saamne rakhti hai.</li><li>Manzoori ke baad sahayta aur dekhbhal ki vyavastha niyam anusar shuru hoti hai.</li></ol><h3>Dhyaan dein</h3><p>God lene ki prakriya sirf kanooni agency aur court ke madhyam se hoti hai; kisi vyakti ko paisa dekar bachcha lena kanoon ke khilaf hai. Sponsorship ki rakam aur aay seema guidelines se badal sakti hai, isliye aavedan se pehle official site par check karein.</p>",
    "en": "<p>Mission Vatsalya is a centrally sponsored scheme of the Ministry of Women and Child Development, which subsumed the earlier Child Protection Services scheme. Its basis is the Juvenile Justice Act, 2015. The aim is that children in need of care and protection, and children in conflict with law, grow up in a safe environment and no child is left behind. State governments run it at district level through the District Child Protection Unit and the Child Welfare Committee.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Service</th><th>Detail</th></tr><tr><td>Child Helpline</td><td>1098, integrated with emergency response 112</td></tr><tr><td>Non-institutional care</td><td>Sponsorship, foster care, adoption and after care</td></tr><tr><td>Institutional care</td><td>Children Homes, Open Shelters, specialised adoption agencies etc.</td></tr><tr><td>Sponsorship support</td><td>Monthly grant per child as per guidelines; check the current amount on the official site</td></tr></table><h3>Eligibility</h3><ul><li>Orphaned, destitute, abused or neglected children and children in need of care and protection.</li><li>Under sponsorship the child stays with their own or extended family, so poverty alone does not force the child into an institution.</li><li>The final decision is taken after enquiry by the Child Welfare Committee and the district unit.</li></ul><h3>Documents</h3><ul><li>Age and identity papers of the child, if available</li><li>Information about family income and situation</li><li>School or health records, if any</li></ul><h3>How to avail</h3><ol><li>If a child is in immediate danger, call 1098 or 112.</li><li>For sponsorship or care, contact the District Child Protection Unit of your district.</li><li>The unit enquires into the home situation and places the case before the Child Welfare Committee.</li><li>After approval, assistance and care arrangements begin as per rules.</li></ol><h3>Please note</h3><p>Adoption happens only through legal agencies and the court; taking a child by paying any person is against the law. The sponsorship amount and income limits can change with guidelines, so check the official site before applying.</p>"
  }
},
{
  "id": "ddu-gky-kaushal-rozgar",
  "category": "yojana",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "DDU-GKY: Grameen Yuvaon Ke Liye Muft Kaushal Prashikshan Aur Rozgar",
    "en": "DDU-GKY: Free Skill Training and Jobs for Rural Youth"
  },
  "excerpt": {
    "hi": "15 se 35 saal ke garib grameen yuvaon ko muft prashikshan ke saath naukri se jodne ka lakshya rakha jata hai.",
    "en": "Poor rural youth aged 15 to 35 get free training linked to placement in jobs."
  },
  "tags": [
    "DDU-GKY",
    "kaushal prashikshan",
    "grameen rozgar",
    "placement"
  ],
  "official": {
    "name": "DDU-GKY, Ministry of Rural Development",
    "url": "https://ddugky.gov.in"
  },
  "body": {
    "hi": "<p>Deen Dayal Upadhyaya Grameen Kaushalya Yojana, yani DDU-GKY, Grameen Vikas Mantralaya ka placement se juda kaushal prashikshan karyakram hai. Ye 25 September 2014 ko Rashtriya Grameen Aajeevika Mission ke tahat shuru hua. Iska maksad hai ki garib grameen yuva hunar seekhkar niyamit naukri pa sake aur parivar ki aay badhe. Prashikshan muft hota hai aur prashikshan sansthaon ko prashikshit ummeedwaron ke kam se kam 70 pratishat ko rozgar se jodne ka lakshya diya jata hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Baatein</th><th>Jaankari</th></tr><tr><td>Umar</td><td>Aam taur par 15 se 35 saal</td></tr><tr><td>Umar me chhoot</td><td>Mahilaon aur vishesh samoohon ke liye 45 saal tak</td></tr><tr><td>Fees</td><td>Prashikshan muft; aavas-bhojan vyavastha course anusar</td></tr><tr><td>Placement lakshya</td><td>Kam se kam 70 pratishat prashikshit ummeedwar</td></tr></table><h3>Yogyata</h3><ul><li>Garib grameen parivar ka yuva, jiski pehchan BPL, Antyodaya, MGNREGA, SHG ya SECC jaisi suchi se ho sakti hai.</li><li>SC/ST, mahila, alpsankhyak aur divyangjan ke liye samavesh ke lakshya nirdharit hain.</li><li>Course ke hisab se shiksha ki shart alag ho sakti hai.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar card aur photo</li><li>Shiksha praman patra, course anusar</li><li>Jaati, aay ya BPL sambandhi praman, jahan manga jaye</li><li>Bank khata jaankari</li></ul><h3>Kaise karein</h3><ol><li>Official portal par candidate registration karein ya gram panchayat, block karyalaya se prashikshan kendra ki jaankari lein.</li><li>Apni ruchi aur yogyata ke hisab se course chunein aur counselling me bhaag lein.</li><li>Dastavej satyapan ke baad batch me prashikshan shuru karein.</li><li>Prashikshan ke baad placement aur uske baad ki sahayta ke liye kendra ke sampark me rahein.</li></ol><h3>Dhyaan dein</h3><p>Registration ka matlab seat pakki nahi hai; seat course, batch aur yogyata par nirbhar hai. Kisi ko prashikshan ke naam par fees na dein. Portal aur course ki vartaman sthiti official site par check karein, kyunki panjikaran vyavastha samay ke saath badal sakti hai.</p>",
    "en": "<p>The Deen Dayal Upadhyaya Grameen Kaushalya Yojana, or DDU-GKY, is the Rural Development Ministry's placement-linked skill training programme. It was launched on 25 September 2014 under the National Rural Livelihoods Mission. Its aim is that poor rural youth learn a skill, get a regular job and raise family income. Training is free, and training agencies are given a target of placing at least 70 percent of trained candidates in employment.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Age</td><td>Normally 15 to 35 years</td></tr><tr><td>Age relaxation</td><td>Up to 45 years for women and special groups</td></tr><tr><td>Fee</td><td>Training free; boarding arrangements as per course</td></tr><tr><td>Placement target</td><td>At least 70 percent of trained candidates</td></tr></table><h3>Eligibility</h3><ul><li>Youth from a poor rural household, identified through lists such as BPL, Antyodaya, MGNREGA, SHG or SECC.</li><li>Inclusion targets are fixed for SC/ST, women, minorities and persons with disabilities.</li><li>Education requirements can differ by course.</li></ul><h3>Documents</h3><ul><li>Aadhaar card and photograph</li><li>Education certificate, as per course</li><li>Caste, income or BPL proof where asked</li><li>Bank account details</li></ul><h3>How to apply</h3><ol><li>Register as a candidate on the official portal, or ask the gram panchayat or block office about training centres.</li><li>Choose a course as per your interest and eligibility and attend counselling.</li><li>Start training in the batch after document verification.</li><li>After training, stay in touch with the centre for placement and post-placement support.</li></ol><h3>Please note</h3><p>Registration does not guarantee a seat; it depends on the course, batch and eligibility. Do not pay anyone a fee in the name of training. Check the current portal and course position on the official site, as the registration system can change over time.</p>"
  }
},
{
  "id": "pm-daksh-yojana",
  "category": "yojana",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "PM-DAKSH Yojana: SC, OBC Aur Safai Karmiyon Ke Liye Muft Kaushal Prashikshan",
    "en": "PM-DAKSH Yojana: Free Skill Training for SC, OBC and Sanitation Workers"
  },
  "excerpt": {
    "hi": "18 se 45 saal ke lakshit samoohon ko muft prashikshan aur niyam anusar stipend ki vyavastha rahi hai.",
    "en": "Target groups aged 18 to 45 have been given free training with stipend as per rules."
  },
  "tags": [
    "PM-DAKSH",
    "kaushal prashikshan",
    "SC OBC",
    "stipend"
  ],
  "official": {
    "name": "PM-DAKSH, Department of Social Justice and Empowerment",
    "url": "https://pmdaksh.dosje.gov.in/aboutus"
  },
  "body": {
    "hi": "<p>Pradhan Mantri Dakshata Aur Kushalata Sampanna Hitgrahi Yojana, yani PM-DAKSH, Samajik Nyay aur Adhikarita Mantralaya ki kendriya yojana hai, jo 2020-21 me shuru hui. Iska maksad Anusuchit Jaati, Pichda Varg, aarthik roop se kamzor varg, ghumantu-janjati samooh aur safai karmiyon samet kachra beenne walon ke kaushal ko badhakar unhe naukri ya swarozgar se jodna hai. Prashikshan trainee ke liye muft raha hai aur kharch sarkar anudaan se uthati hai. Isme up-skilling, short term training aur udyamita vikas karyakram shamil rahe hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Baatein</th><th>Jaankari</th></tr><tr><td>Umar</td><td>18 se 45 saal</td></tr><tr><td>Lakshit samooh</td><td>SC, OBC, EWS/EBC, DNT, safai karmi aur kachra beenne wale</td></tr><tr><td>Fees</td><td>Trainee ke liye muft</td></tr><tr><td>Stipend</td><td>Non-residential short term training me SC aur safai karmiyon ko 1500, OBC/EWS/DNT ko 1000 rupaye prati mahina, niyam anusar</td></tr></table><h3>Yogyata</h3><ul><li>SC, safai karmi aur DNT ummeedwaron ke liye aay seema nahi rahi hai.</li><li>OBC aur EWS ke liye parivar ki varshik aay 3 lakh rupaye se kam ki shart rahi hai.</li><li>Course ke hisab se shiksha aur anya shartein alag ho sakti hain.</li></ul><h3>Dastavej</h3><ul><li>Aadhaar card aur photo</li><li>Jaati praman patra, jahan lagu ho</li><li>Aay praman patra, OBC/EWS ke liye</li><li>Shiksha praman aur bank khata jaankari</li></ul><h3>Kaise karein</h3><ol><li>Official PM-DAKSH portal par chal rahe course aur panjikaran ki sthiti dekhein.</li><li>Apne samooh aur ruchi ke hisab se course chunein.</li><li>Online panjikaran karke dastavej satyapan ke liye prashikshan sanstha se sampark karein.</li><li>Prashikshan poora karke praman patra aur rozgar sahayta ki jaankari lein.</li></ol><h3>Dhyaan dein</h3><p>Yojana ki manzoori aur vartaman sthiti samay ke saath badal sakti hai; kuch reporton me ise aage PM Kaushal Vikas Yojana se jodne ki baat aayi hai. Isliye aavedan se pehle official site par check karein ki panjikaran khula hai ya nahi aur stipend ke vartaman niyam kya hain. Fees maangne wale se savdhaan rahein.</p>",
    "en": "<p>The Pradhan Mantri Dakshata Aur Kushalata Sampanna Hitgrahi Yojana, or PM-DAKSH, is a central sector scheme of the Ministry of Social Justice and Empowerment, launched in 2020-21. Its aim is to raise the skills of Scheduled Castes, Other Backward Classes, economically weaker sections, de-notified and nomadic tribes and sanitation workers including waste pickers, and link them to jobs or self-employment. Training has been free for the trainee, with the government bearing the cost through grants. It has included up-skilling, short term training and entrepreneurship development programmes.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Point</th><th>Detail</th></tr><tr><td>Age</td><td>18 to 45 years</td></tr><tr><td>Target groups</td><td>SC, OBC, EWS/EBC, DNT, sanitation workers and waste pickers</td></tr><tr><td>Fee</td><td>Free for the trainee</td></tr><tr><td>Stipend</td><td>In non-residential short term training, Rs 1,500 per month for SC and sanitation workers and Rs 1,000 for OBC/EWS/DNT, as per rules</td></tr></table><h3>Eligibility</h3><ul><li>There has been no income limit for SC, sanitation worker and DNT candidates.</li><li>For OBC and EWS, annual family income below Rs 3 lakh has been the condition.</li><li>Education and other conditions can differ by course.</li></ul><h3>Documents</h3><ul><li>Aadhaar card and photograph</li><li>Caste certificate, where applicable</li><li>Income certificate for OBC/EWS</li><li>Education proof and bank account details</li></ul><h3>How to apply</h3><ol><li>Check running courses and registration status on the official PM-DAKSH portal.</li><li>Choose a course as per your group and interest.</li><li>Register online and contact the training institution for document verification.</li><li>Complete the training and collect information about the certificate and employment support.</li></ol><h3>Please note</h3><p>The scheme's approval and current status can change over time; some reports mention its merger with PM Kaushal Vikas Yojana going forward. So before applying, check on the official site whether registration is open and what the current stipend rules are. Beware of anyone demanding a fee.</p>"
  }
},
{
  "id": "voter-id-sudhar-form-8",
  "category": "documents",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Voter ID Sudhar Form 8: Naam, Pata, Photo Kaise Theek Karein",
    "en": "Voter ID Correction Form 8: How to Fix Name, Address and Photo"
  },
  "excerpt": {
    "hi": "Voter ID me galti hai to Form 8 se online sudhar karein, bina fees ke. Poori prakriya yahan hai.",
    "en": "Fix errors in your voter ID free of cost with Form 8 online. Here is the complete process."
  },
  "tags": [
    "voter id",
    "form 8",
    "epic",
    "election commission"
  ],
  "official": {
    "name": "Voters' Service Portal, Election Commission of India",
    "url": "https://voters.eci.gov.in/"
  },
  "body": {
    "hi": "<p>Voter ID card par naam ki spelling, janm tithi, pata ya photo galat ho to ghabrane ki zaroorat nahi hai. Election Commission of India ne iske liye Form 8 rakha hai. Isi ek form se aap matdata soochi me sudhar, ghar badalne par pata transfer, kharab ya khoya hua card dobara mangwana aur divyangta chinhit karwana jaise kaam kar sakte hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Form</th><td>Form 8</td></tr><tr><th>Portal</th><td>voters.eci.gov.in</td></tr><tr><th>Fees</th><td>Bilkul muft</td></tr><tr><th>Kya sudhar sakta hai</th><td>Naam, janm tithi, pata, photo, mobile number, sambandhi ka naam</td></tr><tr><th>Samay</th><td>Aavedan ke baad jaanch hoti hai, samay kshetra par nirbhar hai</td></tr></table><h3>Yogyata aur shartein</h3><ul><li>Aapka naam pehle se matdata soochi me darj hona chahiye.</li><li>EPIC number pata hona chahiye, jo card par chhapa hota hai.</li><li>Online aavedan ke liye Aadhaar se juda mobile number par OTP se e-sign ki zaroorat pad sakti hai.</li></ul><h3>Zaroori dastavej</h3><ul><li>Naam sudhar ke liye Aadhaar, PAN, passport ya dasvi ka praman patra jaisa saboot.</li><li>Janm tithi ke liye janm praman patra, school praman patra ya passport.</li><li>Pata badalne ke liye bijli bill, bank passbook ya anya pata saboot.</li></ul><h3>Kaise karein</h3><ol><li>voters.eci.gov.in kholein aur mobile number se login ya sign-up karein.</li><li>Form 8 chunein aur apna EPIC number daalein.</li><li>Sudhar wala vikalp chun kar jin jaankariyon ko theek karna hai unhe tick karein.</li><li>Sahi jaankari bharein aur har sudhar ka saboot upload karein.</li><li>Ghoshna bharkar preview dekhein, e-sign karke submit karein aur reference number sambhal lein.</li></ol><h3>Dhyaan dein</h3><p>Galat ghoshna karna kanoonan dandniya hai, isliye sirf wahi jaankari bharein jo saboot se milti ho. Agar online e-sign me dikkat aaye to BLO ya ERO karyalaya me kagazi Form 8 bhi diya ja sakta hai.</p>",
    "en": "<p>If your name spelling, date of birth, address or photo is wrong on your voter ID card, there is no need to worry. The Election Commission of India provides Form 8 for this purpose. With this single form you can correct entries in the electoral roll, shift your address after moving house, get a replacement card for a lost or damaged one, and mark disability status.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Form</th><td>Form 8</td></tr><tr><th>Portal</th><td>voters.eci.gov.in</td></tr><tr><th>Fee</th><td>Completely free</td></tr><tr><th>What can be corrected</th><td>Name, date of birth, address, photo, mobile number, relative's name</td></tr><tr><th>Time</th><td>Verification follows application; time depends on the area</td></tr></table><h3>Eligibility and conditions</h3><ul><li>Your name must already be entered in the electoral roll.</li><li>You should know your EPIC number printed on the card.</li><li>Online application may need e-sign through OTP on the Aadhaar-linked mobile number.</li></ul><h3>Documents required</h3><ul><li>For name correction, proof such as Aadhaar, PAN, passport or Class 10 certificate.</li><li>For date of birth, birth certificate, school certificate or passport.</li><li>For address change, electricity bill, bank passbook or other address proof.</li></ul><h3>How to apply</h3><ol><li>Open voters.eci.gov.in and log in or sign up with your mobile number.</li><li>Choose Form 8 and enter your EPIC number.</li><li>Select the correction option and tick the entries you want to fix.</li><li>Fill the correct details and upload proof for each correction.</li><li>Complete the declaration, check the preview, e-sign and submit; keep the reference number safe.</li></ol><h3>Please note</h3><p>Making a false declaration is punishable by law, so enter only details that match your proof. If online e-sign does not work, a paper Form 8 can also be submitted to the BLO or ERO office.</p>"
  }
},
{
  "id": "pan-card-sudhar",
  "category": "documents",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "PAN Card Sudhar Online: Naam, Janm Tithi, Photo Kaise Badlein",
    "en": "PAN Card Correction Online: How to Change Name, Date of Birth and Photo"
  },
  "excerpt": {
    "hi": "PAN number wahi rahega, sirf galat jaankari theek hogi. Protean aur UTIITSL se online sudhar ki jaankari.",
    "en": "Your PAN number stays the same; only wrong details are corrected. Online correction through Protean and UTIITSL explained."
  },
  "tags": [
    "pan card",
    "pan correction",
    "protean",
    "utiitsl"
  ],
  "official": {
    "name": "Protean (PAN services)",
    "url": "https://www.protean-tinpan.com/"
  },
  "body": {
    "hi": "<p>PAN card par naam, pita ka naam, janm tithi, photo ya hastakshar galat ho to naya PAN banwane ki galti kabhi na karein. Ek vyakti ke paas ek se zyada PAN hona dandniya ho sakta hai. Sahi tarika hai sudhar ka aavedan, jisme PAN number bilkul wahi rehta hai aur sirf galat jaankari badal jati hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Form</th><td>PAN CR-01 (vyaktiyon ke liye)</td></tr><tr><th>Kahan karein</th><td>Protean ya UTIITSL portal</td></tr><tr><th>Fees</th><td>Card ke saath lagbhag Rs 101 paperless / Rs 107 kagaz sahit</td></tr><tr><th>PAN number</th><td>Wahi rehta hai, naya nahi banta</td></tr><tr><th>e-PAN</th><td>Sirf e-PAN par fees kam lagti hai</td></tr></table><h3>Yogyata aur shartein</h3><ul><li>Jiske naam PAN hai wahi sudhar ke liye aavedan kare.</li><li>Jo jaankari badalni hai uska pakka saboot hona chahiye.</li><li>Paperless tarike ke liye Aadhaar se juda mobile number chahiye.</li></ul><h3>Zaroori dastavej</h3><ul><li>Maujuda PAN card ki copy.</li><li>Naam ya janm tithi ke saboot ke roop me Aadhaar, passport, janm praman patra ya school praman patra.</li><li>Pata saboot ke liye Aadhaar, bijli bill ya bank statement.</li></ul><h3>Kaise karein</h3><ol><li>Protean ya UTIITSL ki official website par Changes or Correction wala vikalp chunein.</li><li>Apna PAN number aur vyaktigat jaankari bharein.</li><li>Jin jaankariyon ko badalna hai unke saamne tick karein aur sahi jaankari likhein.</li><li>Saboot upload karein ya paperless e-KYC aur e-sign pura karein.</li><li>Fees online bharein aur acknowledgement number sambhal lein.</li></ol><h3>Dhyaan dein</h3><p>Fees aur form ke naam samay ke saath badal sakte hain, isliye aavedan se pehle official portal par taaza jaankari padhein. Sirf card dobara chhapwana hai aur jaankari sahi hai to reprint seva alag hai, usse sudhar nahi hota.</p>",
    "en": "<p>If the name, father's name, date of birth, photo or signature on your PAN card is wrong, never make the mistake of applying for a new PAN. Holding more than one PAN can attract a penalty. The correct route is a correction request, in which the PAN number remains exactly the same and only the wrong details change.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Form</th><td>PAN CR-01 (for individuals)</td></tr><tr><th>Where to apply</th><td>Protean or UTIITSL portal</td></tr><tr><th>Fee</th><td>About Rs 101 paperless / Rs 107 with documents, with card</td></tr><tr><th>PAN number</th><td>Stays the same; no new PAN is created</td></tr><tr><th>e-PAN</th><td>Lower fee if only e-PAN is needed</td></tr></table><h3>Eligibility and conditions</h3><ul><li>The person in whose name the PAN exists should apply for correction.</li><li>You must have solid proof of the detail to be changed.</li><li>The paperless route needs a mobile number linked with Aadhaar.</li></ul><h3>Documents required</h3><ul><li>Copy of the existing PAN card.</li><li>Proof of name or date of birth such as Aadhaar, passport, birth certificate or school certificate.</li><li>Address proof such as Aadhaar, electricity bill or bank statement.</li></ul><h3>How to apply</h3><ol><li>Choose the Changes or Correction option on the official Protean or UTIITSL website.</li><li>Enter your PAN number and personal details.</li><li>Tick the details you want to change and write the correct information.</li><li>Upload proof or complete paperless e-KYC and e-sign.</li><li>Pay the fee online and keep the acknowledgement number safe.</li></ol><h3>Please note</h3><p>Fees and form names can change over time, so read the latest information on the official portal before applying. If details are correct and you only need the card reprinted, the reprint service is separate and cannot change any detail.</p>"
  }
},
{
  "id": "vahan-rc-transfer",
  "category": "documents",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Vahan RC Transfer: Dusre ke Naam Gaadi Kaise Karein",
    "en": "Vehicle RC Transfer: How to Transfer a Vehicle to Another Name"
  },
  "excerpt": {
    "hi": "Purani gaadi kharidne par RC transfer zaroor karwayein. Form 29, 30, fees aur samay seema ki jaankari.",
    "en": "Always get the RC transferred when buying a used vehicle. Forms 29 and 30, fees and time limits explained."
  },
  "tags": [
    "rc transfer",
    "parivahan",
    "vahan",
    "rto"
  ],
  "official": {
    "name": "Parivahan Sewa, Ministry of Road Transport and Highways",
    "url": "https://parivahan.gov.in/"
  },
  "body": {
    "hi": "<p>Purani bike ya car kharidne par sirf chaabi aur kagaz lena kaafi nahi hota. Jab tak Registration Certificate yani RC khariddaar ke naam transfer nahi hoti, sarkari record me gaadi purane malik ki hi rehti hai aur challan ya koi vivaad hone par dono ko pareshani hoti hai. Bechne wala Form 29 se bikri ki suchna deta hai aur khariddaar Form 30 se transfer ka aavedan karta hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Form</th><td>Bechne wala Form 29, khariddaar Form 30</td></tr><tr><th>Portal</th><td>parivahan.gov.in (Vahan seva)</td></tr><tr><th>Kendriya fees</th><td>Motorcycle lagbhag Rs 150, private car Rs 300, smart card par extra</td></tr><tr><th>Samay seema</th><td>Same rajya me jald aavedan karein, dusre rajya ke liye zyada samay milta hai</td></tr><tr><th>NOC</th><td>Dusre rajya/RTO ki gaadi par Form 28</td></tr></table><h3>Yogyata aur shartein</h3><ul><li>Gaadi par koi loan baki hai to pehle bank ki sthiti saaf karein.</li><li>Pending challan aur tax baki ho to transfer ruk sakta hai.</li><li>Beema aur PUC valid hona chahiye.</li></ul><h3>Zaroori dastavej</h3><ul><li>Asli RC aur bechne wale ke hastakshar wala Form 29.</li><li>Dono ke hastakshar wala Form 30.</li><li>Valid beema praman patra aur PUC praman patra.</li></ul><h3>Kaise karein</h3><ol><li>Paise dene se pehle Vahan par gaadi ka record, malik ka naam, loan aur challan jaanch lein.</li><li>Parivahan portal par Vehicle Related Services me apna rajya chunein.</li><li>Gaadi number daalkar Transfer of Ownership vikalp chunein.</li><li>Khariddaar ki jaankari bharein, dastavej upload karein aur fees online bharein.</li><li>Aavedan number lekar RTO me dastavej jaanch ke liye jayein jahan zaroori ho.</li></ol><h3>Dhyaan dein</h3><p>Fees, dastavej aur online prakriya rajya ke hisaab se badal sakti hai, isliye apne rajya ke Vahan page par dikhne wale nirdesh hi antim maanein. Der karne par jurmana lag sakta hai, isliye bikri ke turant baad aavedan karein.</p>",
    "en": "<p>When buying a used bike or car, taking only the keys and papers is not enough. Until the Registration Certificate, or RC, is transferred to the buyer's name, the vehicle remains the old owner's in government records, and any challan or dispute troubles both sides. The seller reports the sale through Form 29 and the buyer applies for transfer through Form 30.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Forms</th><td>Seller Form 29, buyer Form 30</td></tr><tr><th>Portal</th><td>parivahan.gov.in (Vahan services)</td></tr><tr><th>Central fee</th><td>Motorcycle about Rs 150, private car Rs 300, extra for smart card</td></tr><tr><th>Time limit</th><td>Apply promptly within the same state; more time for other states</td></tr><tr><th>NOC</th><td>Form 28 for vehicle from another state/RTO</td></tr></table><h3>Eligibility and conditions</h3><ul><li>If a loan is pending on the vehicle, clear the bank position first.</li><li>Pending challans and tax dues can stop the transfer.</li><li>Insurance and PUC should be valid.</li></ul><h3>Documents required</h3><ul><li>Original RC and Form 29 signed by the seller.</li><li>Form 30 signed by both parties.</li><li>Valid insurance certificate and PUC certificate.</li></ul><h3>How to apply</h3><ol><li>Before paying, check the vehicle record, owner name, loan and challans on Vahan.</li><li>On the Parivahan portal, choose your state under Vehicle Related Services.</li><li>Enter the vehicle number and select Transfer of Ownership.</li><li>Fill the buyer's details, upload documents and pay the fee online.</li><li>Take the application number and visit the RTO for document verification where required.</li></ol><h3>Please note</h3><p>Fees, documents and the online process can differ by state, so treat the instructions on your state's Vahan page as final. Delay can attract a penalty, so apply immediately after the sale.</p>"
  }
},
{
  "id": "puc-certificate-vahan",
  "category": "documents",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "PUC Certificate: Vahan ka Pradushan Praman Patra Kaise Banwayein",
    "en": "PUC Certificate: How to Get the Pollution Under Control Certificate"
  },
  "excerpt": {
    "hi": "PUC ki nayi validity, kahan banwayein aur online sthiti kaise dekhein, saral bhasha me.",
    "en": "New PUC validity, where to get it made and how to check status online, in simple language."
  },
  "tags": [
    "puc",
    "pollution certificate",
    "parivahan",
    "vahan"
  ],
  "official": {
    "name": "Parivahan PUC Portal",
    "url": "https://puc.parivahan.gov.in/"
  },
  "body": {
    "hi": "<p>PUC yani Pollution Under Control praman patra batata hai ki aapki gaadi se nikalne wala dhuaan nirdharit seema ke andar hai. Petrol, diesel aur CNG gaadiyon ke liye ye praman patra zaroori hai aur bina valid PUC ke gaadi chalane par bhaari jurmana ho sakta hai. November 2026 me niyam badle hain aur ab validity gaadi ke emission standard, umar aur private ya commercial hone par nirbhar karti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Kahan banwayein</th><td>Rajya dwara adhikrit PUC kendra par gaadi le jakar</td></tr><tr><th>Online sthiti</th><td>puc.parivahan.gov.in</td></tr><tr><th>Validity</th><td>Emission standard aur gaadi ki umar par nirbhar, November 2026 se naye niyam</td></tr><tr><th>Fees</th><td>Rajya aur gaadi ke prakar ke hisaab se badalti hai, kendra par pata karein</td></tr><tr><th>Jurmano ka khatra</th><td>Bina valid PUC ke bhaari jurmana ho sakta hai</td></tr></table><h3>Yogyata aur shartein</h3><ul><li>Gaadi ka registration ek saal se purana ho to valid PUC saath rakhna zaroori hai.</li><li>Test ke samay gaadi sahi haalat me ho, warna praman patra nahi milega.</li><li>Purana praman patra khatm hone se pehle naya karwana behtar hai.</li></ul><h3>Zaroori dastavej</h3><ul><li>Gaadi ki RC ya registration number.</li><li>Gaadi khud test ke liye kendra par le jani hogi.</li><li>Purana PUC praman patra ho to saath rakhein.</li></ul><h3>Kaise karein</h3><ol><li>Apne sheher ke adhikrit PUC kendra par gaadi le jayein, aksar petrol pump par ye suvidha hoti hai.</li><li>Registration number batayein aur nirdharit fees bharein.</li><li>Kendra par dhuein ki jaanch hogi aur report system me darj hogi.</li><li>Praman patra lekar us par chhapi antim tithi dhyaan se padhein.</li><li>Sthiti dekhne ke liye puc.parivahan.gov.in par gaadi number aur chassis ke antim ank daalein.</li></ol><h3>Dhyaan dein</h3><p>Fees har rajya me alag ho sakti hai, isliye kendra par pehle fees pooch lein aur raseed zaroor lein. Koi website agar bina test ke PUC banane ka dawa kare to usse bachein, aisa praman patra nakli ho sakta hai.</p>",
    "en": "<p>The PUC, or Pollution Under Control certificate, shows that the exhaust from your vehicle is within the prescribed limit. It is compulsory for petrol, diesel and CNG vehicles, and driving without a valid PUC can invite a heavy fine. Rules changed in November 2026 and validity now depends on the vehicle's emission standard, its age, and whether it is private or commercial.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Where to get it</th><td>At a state-authorised PUC centre with the vehicle</td></tr><tr><th>Online status</th><td>puc.parivahan.gov.in</td></tr><tr><th>Validity</th><td>Depends on emission standard and vehicle age; new rules from November 2026</td></tr><tr><th>Fee</th><td>Varies by state and vehicle type; confirm at the centre</td></tr><tr><th>Fine risk</th><td>Heavy fine possible without a valid PUC</td></tr></table><h3>Eligibility and conditions</h3><ul><li>If the vehicle registration is more than a year old, carrying a valid PUC is compulsory.</li><li>The vehicle should be in proper condition at test time, otherwise the certificate will not be issued.</li><li>It is better to renew before the old certificate expires.</li></ul><h3>Documents required</h3><ul><li>Vehicle RC or registration number.</li><li>The vehicle itself must be taken to the centre for testing.</li><li>Keep the old PUC certificate with you if available.</li></ul><h3>How to get it</h3><ol><li>Take the vehicle to an authorised PUC centre in your city; this facility is often available at petrol pumps.</li><li>Give the registration number and pay the prescribed fee.</li><li>The exhaust will be tested at the centre and the report entered in the system.</li><li>Take the certificate and carefully read the expiry date printed on it.</li><li>To check status, enter the vehicle number and last characters of the chassis number on puc.parivahan.gov.in.</li></ol><h3>Please note</h3><p>Fees can differ in every state, so ask the fee at the centre first and always take a receipt. Avoid any website claiming to make a PUC without a test, as such a certificate can be fake.</p>"
  }
},
{
  "id": "police-satypan-praman-patra-up",
  "category": "documents",
  "column": "govt",
  "state": "up",
  "date": "2026-12-24",
  "title": {
    "hi": "UP Police Satyapan: Kirayedaar, Karmchari aur Ghar Kamgar Verification",
    "en": "UP Police Verification: Tenant, Employee and Domestic Help Verification"
  },
  "excerpt": {
    "hi": "UP me kirayedaar, karmchari ya ghar kamgar ka police satyapan UPCOP app aur CCTNS portal se kaise karein.",
    "en": "How to do police verification of a tenant, employee or domestic help in UP through the UPCOP app and CCTNS portal."
  },
  "tags": [
    "police verification",
    "upcop",
    "cctns",
    "up police"
  ],
  "official": {
    "name": "UP Police Citizen Portal (CCTNS)",
    "url": "https://cctnsup.gov.in/"
  },
  "body": {
    "hi": "<p>Uttar Pradesh me kirayedaar, PG me rehne wale, dukaan ya daftar ke karmchari aur ghar me kaam karne wale vyakti ka police satyapan karwana aam baat hai aur kai jagah sthaniya aadesh ke tahat zaroori bhi hota hai. Isse malik ko bharosa milta hai ki vyakti ke khilaf police record me kuch pratikool nahi hai. UP Police ye seva apne nagrik portal CCTNS aur UPCOP mobile app par deti hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Sevayein</th><td>Kirayedaar/PG, karmchari, ghar kamgar satyapan</td></tr><tr><th>Portal/App</th><td>cctnsup.gov.in aur UPCOP app</td></tr><tr><th>Fees</th><td>Aam taur par Rs 50 online, portal par dikhne wali fees hi antim</td></tr><tr><th>Praman patra</th><td>Digital hastakshar sahit online</td></tr><tr><th>Shart</th><td>Satyapan wala vyakti UP ka niwasi ho</td></tr></table><h3>Yogyata aur shartein</h3><ul><li>Aavedan malik ya niyokta ki taraf se kiya jata hai.</li><li>Vyakti ka vartaman aur sthayi pata sahi-sahi bharein.</li><li>Galat jaankari dene par aavedan radd ho sakta hai.</li></ul><h3>Zaroori dastavej</h3><ul><li>Satyapan wale vyakti ki taaza passport size photo.</li><li>Pehchan saboot jaise Aadhaar, voter ID ya driving licence.</li><li>Pata saboot aur vartaman pate ki poori jaankari.</li></ul><h3>Kaise karein</h3><ol><li>cctnsup.gov.in par khata banayein ya UPCOP app me mobile number se register karein.</li><li>Login karke sahi seva chunein, jaise Tenant/PG Verification ya Employee Verification.</li><li>Vyakti ki jaankari bharein aur photo, pehchan aur pata saboot upload karein.</li><li>Portal par dikhne wali fees online bharein aur aavedan number sambhal lein.</li><li>Jaanch ke baad sthiti portal par dekhein aur praman patra download kar lein.</li></ol><h3>Dhyaan dein</h3><p>Fees aur prakriya samay ke saath badal sakti hai, isliye bhugtan se pehle portal par dikhne wali jaankari hi sahi maanein. Jan Seva Kendra se karwane par kendra ka alag shulk lag sakta hai, raseed zaroor lein.</p>",
    "en": "<p>In Uttar Pradesh, police verification of a tenant, a PG resident, a shop or office employee, and a domestic help is common and in many places compulsory under local orders. It gives the owner confidence that there is nothing adverse against the person in police records. UP Police provides this service on its citizen portal CCTNS and the UPCOP mobile app.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Services</th><td>Tenant/PG, employee, domestic help verification</td></tr><tr><th>Portal/App</th><td>cctnsup.gov.in and UPCOP app</td></tr><tr><th>Fee</th><td>Generally Rs 50 online; fee shown on portal is final</td></tr><tr><th>Certificate</th><td>Online with digital signature</td></tr><tr><th>Condition</th><td>Person to be verified should be a UP resident</td></tr></table><h3>Eligibility and conditions</h3><ul><li>The application is made by the owner or employer.</li><li>Fill the person's current and permanent address correctly.</li><li>Giving wrong information can lead to rejection.</li></ul><h3>Documents required</h3><ul><li>Recent passport-size photo of the person to be verified.</li><li>Identity proof such as Aadhaar, voter ID or driving licence.</li><li>Address proof and complete details of the current address.</li></ul><h3>How to apply</h3><ol><li>Create an account on cctnsup.gov.in or register on the UPCOP app with your mobile number.</li><li>Log in and choose the correct service, such as Tenant/PG Verification or Employee Verification.</li><li>Fill the person's details and upload photo, identity and address proof.</li><li>Pay the fee shown on the portal online and keep the application number safe.</li><li>After verification, check status on the portal and download the certificate.</li></ol><h3>Please note</h3><p>Fees and process can change with time, so treat the information shown on the portal before payment as correct. Getting it done through a Jan Seva Kendra may involve a separate centre charge; always take a receipt.</p>"
  }
},
{
  "id": "charitra-praman-patra-up",
  "category": "documents",
  "column": "govt",
  "state": "up",
  "date": "2026-12-24",
  "title": {
    "hi": "Charitra Praman Patra UP: Police Character Certificate Kaise Banwayein",
    "en": "Character Certificate UP: How to Get the Police Character Certificate"
  },
  "excerpt": {
    "hi": "Naukri aur bharti ke liye UP Police ka charitra praman patra online kaise milega, poori jaankari.",
    "en": "How to get the UP Police character certificate online for jobs and recruitment, complete information."
  },
  "tags": [
    "character certificate",
    "charitra praman patra",
    "up police",
    "cctns"
  ],
  "official": {
    "name": "UP Police Citizen Portal (CCTNS)",
    "url": "https://cctnsup.gov.in/"
  },
  "body": {
    "hi": "<p>Sarkari naukri, bharti, theka ya kuch niji naukriyon me charitra praman patra manga jata hai. Uttar Pradesh me ye praman patra tehsil ya e-District se nahi banta, ye UP Police ki seva hai kyunki apradh record police ke paas hi hota hai. Portal par is seva ka naam Character Verification hai aur aavedan CCTNS nagrik portal ya UPCOP app se hota hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Seva ka naam</th><td>Character Verification</td></tr><tr><th>Portal/App</th><td>cctnsup.gov.in aur UPCOP app</td></tr><tr><th>Fees</th><td>Aam taur par Rs 50 online</td></tr><tr><th>Jaari karta hai</th><td>Jila police adhikshak karyalaya</td></tr><tr><th>Samay</th><td>Jaanch ke baad, aam taur par kuch saptah lag sakte hain</td></tr></table><h3>Yogyata aur shartein</h3><ul><li>Aavedak Uttar Pradesh ka niwasi ho aur uska pata UP me ho.</li><li>Naam, pita ka naam aur janm tithi pehchan saboot se bilkul milni chahiye.</li><li>Dusre rajya me rahe hain to wahan ka satyapan wahi ki police karegi.</li></ul><h3>Zaroori dastavej</h3><ul><li>Pehchan saboot jaise Aadhaar card.</li><li>Pata saboot jaise ration card, bijli bill ya kirayanama.</li><li>Taaza passport size photo.</li></ul><h3>Kaise karein</h3><ol><li>uppolice.gov.in ke nagrik seva link se ya seedha cctnsup.gov.in par jayein aur khata banayein.</li><li>Login karke Character Verification seva chunein.</li><li>Jaankari bilkul pehchan saboot ke anusaar bharein aur dastavej upload karein.</li><li>Fees online bharein aur aavedan number note kar lein.</li><li>Sthiti portal par dekhte rahein, manzoori ke baad praman patra download karke print nikaal lein.</li></ol><h3>Dhyaan dein</h3><p>Fees aur samay badal sakta hai, portal par dikhne wali jaankari hi antim maanein. School ya college ka charitra praman patra isse alag hota hai aur sansthan se milta hai.</p>",
    "en": "<p>A character certificate is asked for in government jobs, recruitment, contracts and some private jobs. In Uttar Pradesh this certificate is not made at the tehsil or e-District; it is a UP Police service because criminal records are held by the police. On the portal this service is named Character Verification and application is through the CCTNS citizen portal or the UPCOP app.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Service name</th><td>Character Verification</td></tr><tr><th>Portal/App</th><td>cctnsup.gov.in and UPCOP app</td></tr><tr><th>Fee</th><td>Generally Rs 50 online</td></tr><tr><th>Issued by</th><td>District police chief's office</td></tr><tr><th>Time</th><td>After verification; generally a few weeks</td></tr></table><h3>Eligibility and conditions</h3><ul><li>The applicant should be a resident of Uttar Pradesh with an address in UP.</li><li>Name, father's name and date of birth must exactly match the identity proof.</li><li>If you lived in another state, that state's police will verify that address.</li></ul><h3>Documents required</h3><ul><li>Identity proof such as Aadhaar card.</li><li>Address proof such as ration card, electricity bill or rent agreement.</li><li>Recent passport-size photograph.</li></ul><h3>How to apply</h3><ol><li>Go through the citizen services link on uppolice.gov.in or directly to cctnsup.gov.in and create an account.</li><li>Log in and choose the Character Verification service.</li><li>Fill details exactly as per identity proof and upload documents.</li><li>Pay the fee online and note the application number.</li><li>Keep checking status on the portal; after approval download and print the certificate.</li></ol><h3>Please note</h3><p>Fee and time can change; treat information shown on the portal as final. A school or college character certificate is different and comes from the institution.</p>"
  }
},
{
  "id": "uttaradhikari-praman-patra-up",
  "category": "documents",
  "column": "govt",
  "state": "up",
  "date": "2026-12-24",
  "title": {
    "hi": "Uttaradhikari Praman Patra UP: Varis Praman Patra Kaise Banwayein",
    "en": "Legal Heir Certificate UP: How to Get the Varis Certificate"
  },
  "excerpt": {
    "hi": "Bank, pension aur beema ke daave ke liye tehsil se uttaradhikari praman patra banwane ki prakriya.",
    "en": "Process to get a legal heir certificate from the tehsil for bank, pension and insurance claims."
  },
  "tags": [
    "uttaradhikari",
    "legal heir",
    "varis",
    "tehsil"
  ],
  "official": {
    "name": "e-District Uttar Pradesh",
    "url": "https://edistrict.up.gov.in/"
  },
  "body": {
    "hi": "<p>Parivar ke kisi sadasya ke nidhan ke baad bank khata, pension, beema ya sarkari dues ke daave ke liye aksar uttaradhikari praman patra manga jata hai, jise varis praman patra bhi kehte hain. Uttar Pradesh me ye praman patra us tehsil se banta hai jahan mritak rehte the. Revenue karmchari, khaas taur par lekhpal ki report ke baad tehsildar hastakshar karte hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Kahan banta hai</th><td>Mritak ke kshetra ki tehsil</td></tr><tr><th>Online</th><td>Kuch jilon me e-District/Jan Seva Kendra se, sab jagah pakka nahi</td></tr><tr><th>Fees</th><td>Rajya bhar ki ek fees pakki nahi, jila/tehsil par nirbhar, pehle pata karein</td></tr><tr><th>Report</th><td>Lekhpal/revenue karmchari ki jaanch</td></tr><tr><th>Seema</th><td>Ye succession certificate nahi hai</td></tr></table><h3>Yogyata aur shartein</h3><ul><li>Aavedan koi bhi varis kar sakta hai, aam taur par pati-patni, beta ya beti.</li><li>Sabhi varison ke naam shamil karna zaroori hai, kisi ko chhodna galat hai.</li><li>Vivaad ho to tehsil praman patra rok sakti hai.</li></ul><h3>Zaroori dastavej</h3><ul><li>Mritak ka mrityu praman patra.</li><li>Sabhi varison ke naam, sambandh aur umar wala shapath patra.</li><li>Aavedak aur varison ke pehchan saboot.</li></ul><h3>Kaise karein</h3><ol><li>Pehle mrityu praman patra aur gaon ho to parivar register ki nakal le lein.</li><li>Sabhi varison ki soochi ke saath shapath patra taiyaar karwayein.</li><li>Tehsil me aavedan dein, ya jile me online seva ho to e-District/Jan Seva Kendra se bharein.</li><li>Lekhpal jaanch ke samay sahi jaankari dein aur zaroorat par upasthit rahein.</li><li>Report ke baad tehsildar ke hastakshar wala praman patra prapt karein aur copy sambhal lein.</li></ol><h3>Dhyaan dein</h3><p>Fees aur samay jile ke hisaab se badal sakta hai, kisi dusre jile ki rakam par bharosa na karein. Jhootha shapath patra dene par praman patra radd ho sakta hai aur kanooni karwai bhi ho sakti hai.</p>",
    "en": "<p>After the death of a family member, a legal heir certificate, also called varis praman patra, is often asked for claims related to bank accounts, pension, insurance or government dues. In Uttar Pradesh this certificate is issued by the tehsil where the deceased lived. The tehsildar signs after a report by revenue staff, mainly the lekhpal.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Where issued</th><td>Tehsil of the area where the deceased lived</td></tr><tr><th>Online</th><td>Through e-District/Jan Seva Kendra in some districts; not certain everywhere</td></tr><tr><th>Fee</th><td>No single statewide fee confirmed; depends on district/tehsil, check first</td></tr><tr><th>Report</th><td>Verification by lekhpal/revenue staff</td></tr><tr><th>Limit</th><td>This is not a succession certificate</td></tr></table><h3>Eligibility and conditions</h3><ul><li>Any heir can apply, generally the spouse, son or daughter.</li><li>Names of all heirs must be included; leaving anyone out is wrong.</li><li>If there is a dispute, the tehsil may stop the certificate.</li></ul><h3>Documents required</h3><ul><li>Death certificate of the deceased.</li><li>Affidavit listing all heirs with relationship and age.</li><li>Identity proof of the applicant and heirs.</li></ul><h3>How to apply</h3><ol><li>First obtain the death certificate and, in a village, a copy of the family register.</li><li>Get an affidavit prepared with the list of all heirs.</li><li>Apply at the tehsil, or through e-District/Jan Seva Kendra if the service is online in your district.</li><li>Give correct information during lekhpal verification and remain present if needed.</li><li>After the report, collect the certificate signed by the tehsildar and keep a copy safe.</li></ol><h3>Please note</h3><p>Fee and time can vary by district; do not rely on figures from another district. A false affidavit can lead to cancellation of the certificate and legal action.</p>"
  }
},
{
  "id": "janm-praman-patra-sudhar",
  "category": "documents",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Janm Praman Patra Sudhar: Naam aur Janm Tithi Kaise Theek Karein",
    "en": "Birth Certificate Correction: How to Fix Name and Date of Birth"
  },
  "excerpt": {
    "hi": "Janm praman patra me galti sudharne ka sahi tarika, naam jodna aur naam badalna alag-alag hai.",
    "en": "The right way to correct errors in a birth certificate; name addition and name change are different."
  },
  "tags": [
    "birth certificate",
    "janm praman patra",
    "crs",
    "correction"
  ],
  "official": {
    "name": "Civil Registration System (CRS)",
    "url": "https://dc.crsorgi.gov.in/"
  },
  "body": {
    "hi": "<p>Janm praman patra me naam ki spelling, mata-pita ke naam ya janm tithi galat ho to baad me school, passport aur sarkari kaam me dikkat aati hai. Sudhar wahi registrar kar sakta hai jiske yahan janm darj hua tha, chahe aap ab kahin aur rehte hon. Rashtriya star par Civil Registration System portal hai, lekin asal kaam rajya ya nagar nikay ke portal aur karyalaya se hota hai, isliye pehle praman patra par chhapa jaari karne wala karyalaya dekhein.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Sudhar kaun karega</th><td>Jis registrar ke yahan janm darj hua</td></tr><tr><th>Portal</th><td>dc.crsorgi.gov.in ya rajya/nagar nikay portal</td></tr><tr><th>Naam jodna</th><td>Aam taur par 12 mahine ke andar muft, baad me fees lag sakti hai</td></tr><tr><th>Fees</th><td>Rajya/karyalaya par nirbhar, pehle pata karein</td></tr><tr><th>Poora naam badalna</th><td>Shapath patra/gazette lag sakta hai</td></tr></table><h3>Yogyata aur shartein</h3><ul><li>Vayask vyakti apne liye, nabalig ke liye mata-pita aavedan karte hain.</li><li>Sudhar ke liye sahi jaankari ka pakka saboot chahiye.</li><li>Janm tithi badalna sabse kathin hota hai, hospital record majboot saboot hai.</li></ul><h3>Zaroori dastavej</h3><ul><li>Asli janm praman patra aur uski copy.</li><li>Hospital discharge summary ya janm se sambandhit record.</li><li>Mata-pita ke Aadhaar aur aavedak ka pehchan saboot.</li></ul><h3>Kaise karein</h3><ol><li>Praman patra par jaari karne wale karyalaya ka naam dekhein.</li><li>Us karyalaya ya uske portal par sudhar ka aavedan karein, registration number taiyaar rakhein.</li><li>Jo jaankari badalni hai use chunein aur saboot upload ya jama karein.</li><li>Karyalaya ki fees bharein aur raseed lein.</li><li>Jaanch ke baad sudhra hua praman patra lein aur sab jaankari milakar dekhein.</li></ol><h3>Dhyaan dein</h3><p>Fees aur samay har rajya aur nagar nikay me alag ho sakta hai, kisi website par dikhi rakam ko pakka na maanein. Asli dastavej saath le jayein, karyalaya asal dekhkar copy rakhta hai.</p>",
    "en": "<p>If the spelling of the name, parents' names or date of birth is wrong in a birth certificate, it creates problems later in school, passport and government work. Only the registrar where the birth was registered can make the correction, even if you now live elsewhere. At the national level there is the Civil Registration System portal, but actual work happens through the state or municipal portal and office, so first look at the issuing office printed on the certificate.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Who corrects</th><td>The registrar where the birth was registered</td></tr><tr><th>Portal</th><td>dc.crsorgi.gov.in or state/municipal portal</td></tr><tr><th>Name addition</th><td>Generally free within 12 months; fee may apply later</td></tr><tr><th>Fee</th><td>Depends on state/office; check first</td></tr><tr><th>Full name change</th><td>Affidavit/gazette may be needed</td></tr></table><h3>Eligibility and conditions</h3><ul><li>An adult applies for themselves; parents apply for a minor.</li><li>Solid proof of the correct detail is needed for correction.</li><li>Changing date of birth is the hardest; hospital record is strong proof.</li></ul><h3>Documents required</h3><ul><li>Original birth certificate and its copy.</li><li>Hospital discharge summary or birth-related record.</li><li>Parents' Aadhaar and applicant's identity proof.</li></ul><h3>How to apply</h3><ol><li>Look at the issuing office name on the certificate.</li><li>Apply for correction at that office or its portal; keep the registration number ready.</li><li>Choose the detail to change and upload or submit proof.</li><li>Pay the office fee and take a receipt.</li><li>After verification, collect the corrected certificate and check all details.</li></ol><h3>Please note</h3><p>Fees and time can differ in every state and municipality; do not treat amounts shown on any website as certain. Carry original documents; the office checks the original and keeps a copy.</p>"
  }
},
{
  "id": "ration-card-me-naam-jodna-up",
  "category": "documents",
  "column": "govt",
  "state": "up",
  "date": "2026-12-24",
  "title": {
    "hi": "Ration Card Me Naam Jodna UP: Baccha ya Bahu Ka Naam Kaise Jodein",
    "en": "Adding Name in Ration Card UP: How to Add a Child or Daughter-in-law"
  },
  "excerpt": {
    "hi": "UP ration card me naye sadasya ka naam jodne ki online prakriya aur zaroori kagaz.",
    "en": "Online process and required papers to add a new member to a UP ration card."
  },
  "tags": [
    "ration card",
    "fcs up",
    "naam jodna",
    "nfsa"
  ],
  "official": {
    "name": "Food and Civil Supplies Department, UP",
    "url": "https://fcs.up.gov.in/"
  },
  "body": {
    "hi": "<p>Ghar me baccha paida ho ya shaadi ke baad bahu aaye to ration card me naam jodna zaroori hai, tabhi us sadasya ke hisse ka ration milega. Uttar Pradesh me ye kaam Khadya evam Rasad Vibhag ke portal fcs.up.gov.in se hota hai, jahan login karke sanshodhan ya naya sadasya jodne ka vikalp milta hai. Jo log online nahi kar sakte ve Jan Seva Kendra, tehsil aapoorti karyalaya ya block karyalaya se bhi aavedan kar sakte hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Portal</th><td>fcs.up.gov.in</td></tr><tr><th>Kaam</th><td>Naya sadasya jodna (baccha, bahu aadi)</td></tr><tr><th>Jaanch</th><td>Aapoorti nirikshak dwara</td></tr><tr><th>Offline</th><td>Jan Seva Kendra/tehsil aapoorti karyalaya</td></tr><tr><th>Shart</th><td>Ek vyakti ka naam do cardon me na ho</td></tr></table><h3>Yogyata aur shartein</h3><ul><li>Parivar ke paas UP ka sakriya ration card hona chahiye.</li><li>Naya sadasya asal me usi parivar ka hissa ho.</li><li>Bahu ke mamle me maike ke card se naam hatne ka saboot lag sakta hai.</li></ul><h3>Zaroori dastavej</h3><ul><li>Maujuda ration card aur mukhiya ka Aadhaar.</li><li>Bacche ke liye janm praman patra aur mata-pita ke Aadhaar.</li><li>Bahu ke liye Aadhaar, vivah praman patra aur maike ke card se naam hatne ka saboot.</li></ul><h3>Kaise karein</h3><ol><li>fcs.up.gov.in par login karein, pehli baar hai to khata banayein.</li><li>Sanshodhan ya naya sadasya jodne wala vikalp chunein.</li><li>Naye sadasya ka naam Aadhaar ke anusaar, janm tithi aur mukhiya se sambandh bharein.</li><li>Zaroori dastavej upload karke aavedan submit karein aur reference number sambhal lein.</li><li>Sthiti portal par dekhte rahein, jaanch ke liye bulawa aaye to asal kagaz dikhayein.</li></ol><h3>Dhyaan dein</h3><p>Portal ke screen aur nirdesh samay ke saath badal sakte hain, isliye aavedan ke samay dikhne wale nirdesh dhyaan se padhein. Kendra se karwane par kendra shulk alag lag sakta hai, raseed zaroor lein.</p>",
    "en": "<p>When a child is born in the family or a daughter-in-law arrives after marriage, adding the name to the ration card is necessary, only then will that member's share of ration be received. In Uttar Pradesh this work is done through the Food and Civil Supplies Department portal fcs.up.gov.in, where after login the modification or add new member option is available. Those who cannot do it online can also apply through a Jan Seva Kendra, tehsil supply office or block office.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Portal</th><td>fcs.up.gov.in</td></tr><tr><th>Work</th><td>Add new member (child, daughter-in-law etc.)</td></tr><tr><th>Verification</th><td>By supply inspector</td></tr><tr><th>Offline</th><td>Jan Seva Kendra/tehsil supply office</td></tr><tr><th>Condition</th><td>One person's name should not be in two cards</td></tr></table><h3>Eligibility and conditions</h3><ul><li>The family should have an active UP ration card.</li><li>The new member should genuinely be part of that family.</li><li>For a daughter-in-law, proof of removal from parental card may be needed.</li></ul><h3>Documents required</h3><ul><li>Existing ration card and head of family's Aadhaar.</li><li>For a child, birth certificate and parents' Aadhaar.</li><li>For a daughter-in-law, Aadhaar, marriage certificate and proof of removal from parental card.</li></ul><h3>How to apply</h3><ol><li>Log in to fcs.up.gov.in; create an account if it is the first time.</li><li>Choose the modification or add new member option.</li><li>Fill the new member's name as per Aadhaar, date of birth and relation with the head.</li><li>Upload required documents, submit the application and keep the reference number safe.</li><li>Keep checking status on the portal; show original papers if called for verification.</li></ol><h3>Please note</h3><p>Portal screens and instructions can change with time, so read the instructions shown at application time carefully. Getting it done through a centre may involve a separate centre charge; always take a receipt.</p>"
  }
},
{
  "id": "bhu-naksha-up",
  "category": "documents",
  "column": "govt",
  "state": "up",
  "date": "2026-12-24",
  "title": {
    "hi": "Bhu Naksha UP: Khet Ka Naksha Online Kaise Dekhein",
    "en": "Bhu Naksha UP: How to See Your Field Map Online"
  },
  "excerpt": {
    "hi": "Gata number se apne khet ka naksha upbhunaksha.gov.in par muft dekhein, bina login ke.",
    "en": "See your field map free on upbhunaksha.gov.in using the gata number, without login."
  },
  "tags": [
    "bhu naksha",
    "upbhunaksha",
    "khasra",
    "khatauni"
  ],
  "official": {
    "name": "UP BhuNaksha Portal",
    "url": "https://upbhunaksha.gov.in/"
  },
  "body": {
    "hi": "<p>Apne khet ki aakriti, seema aur padosi gaaton ki sthiti dekhne ke liye Uttar Pradesh ka bhu naksha portal upbhunaksha.gov.in hai. Yahan gaon ke nakse par har gata yani khasra number ka plot dikhta hai. Naksha dekhna muft hai aur aam taur par login ki zaroorat nahi padti.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Portal</th><td>upbhunaksha.gov.in</td></tr><tr><th>Fees</th><td>Naksha dekhna muft</td></tr><tr><th>Login</th><td>Aam taur par zaroorat nahi</td></tr><tr><th>Chahiye</th><td>Jila, tehsil, gaon aur gata/khasra number</td></tr><tr><th>Khatauni</th><td>upbhulekh.gov.in par</td></tr></table><h3>Yogyata aur shartein</h3><ul><li>Gata number pata hona chahiye, portal naam se khoj nahi karta.</li><li>Gaon ka naksha online uplabdh ho tabhi dikhega.</li><li>Naksha sandarbh ke liye hai, paimaish ka badal nahi hai.</li></ul><h3>Zaroori dastavej</h3><ul><li>Koi dastavej upload nahi karna, sirf gata number chahiye.</li><li>Gata number na pata ho to khatauni ki nakal taiyaar rakhein.</li><li>Jila, tehsil aur gaon ka sahi naam pata rakhein.</li></ul><h3>Kaise karein</h3><ol><li>Pehle khatauni se apna gata yani khasra number note karein.</li><li>upbhunaksha.gov.in kholein, nakse wali screen aayegi.</li><li>Location me jila, phir tehsil, phir gaon chunein.</li><li>Plot No. me gata number daalkar khojein, naksha us plot par chala jayega.</li><li>Plot par click karke jaankari dekhein aur zaroorat ho to map report save ya print karein.</li></ol><h3>Dhyaan dein</h3><p>Naksha dekhne ke naam par paise maangne wali website ya app se bachein, official portal muft khulta hai. Naksha satellite tasveer se milakar bana hai, isliye chhoti galti sambhav hai aur lambai ko sarkari naap na samjhein.</p>",
    "en": "<p>To see the shape, boundary and neighbouring plots of your field, Uttar Pradesh has the bhu naksha portal upbhunaksha.gov.in. Here every gata, or khasra number plot, is shown on the village map. Viewing the map is free and generally no login is needed.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Portal</th><td>upbhunaksha.gov.in</td></tr><tr><th>Fee</th><td>Viewing the map is free</td></tr><tr><th>Login</th><td>Generally not needed</td></tr><tr><th>Needed</th><td>District, tehsil, village and gata/khasra number</td></tr><tr><th>Khatauni</th><td>On upbhulekh.gov.in</td></tr></table><h3>Eligibility and conditions</h3><ul><li>You should know the gata number; the portal does not search by name.</li><li>The map will show only if the village map is available online.</li><li>The map is for reference, not a substitute for measurement.</li></ul><h3>Documents required</h3><ul><li>No document to upload; only the gata number is needed.</li><li>If you do not know the gata number, keep a khatauni copy ready.</li><li>Know the correct names of district, tehsil and village.</li></ul><h3>How to view</h3><ol><li>First note your gata or khasra number from the khatauni.</li><li>Open upbhunaksha.gov.in; the map screen will appear.</li><li>In Location, choose district, then tehsil, then village.</li><li>Enter the gata number in Plot No. and search; the map will move to that plot.</li><li>Click the plot to see details and save or print the map report if needed.</li></ol><h3>Please note</h3><p>Avoid websites or apps asking money in the name of viewing the map; the official portal opens free. The map is made by matching with satellite imagery, so small errors are possible and lengths should not be treated as official measurement.</p>"
  }
},
{
  "id": "post-matric-sc-scholarship",
  "category": "shiksha",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Post Matric SC Scholarship: Class 10 ke baad fees aur allowance kaise mile",
    "en": "Post Matric SC Scholarship: Fees and allowance after Class 10"
  },
  "excerpt": {
    "hi": "SC chhatron ke liye Class 11 se aage ki padhai me non-refundable fees aur saalana academic allowance ki madad. Parivar aay seema aur aavedan portal jaanein.",
    "en": "Help with non-refundable fees and a yearly academic allowance for SC students studying after Class 10. Check the income limit and application portal."
  },
  "tags": [
    "post matric scholarship",
    "sc scholarship",
    "nsp",
    "scholarships.gov.in",
    "chhatravritti"
  ],
  "official": {
    "name": "National Scholarship Portal (scholarships.gov.in)",
    "url": "https://scholarships.gov.in"
  },
  "body": {
    "hi": "<p>Post Matric Scholarship for SC Students un chhatron ke liye hai jo Class 10 ke baad aage padh rahe hain. Isme course ki lazmi non-refundable fees, jaise tuition fees, ke saath saalana academic allowance mil sakta hai. Allowance ki rakam course aur hosteller ya day scholar sthiti par nirbhar karti hai, isliye apne course ki sahi rakam official site par check karein.</p>\n<h3>Mukhya jaankari</h3>\n<table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Labharthi</td><td>Class 11 se PhD tak padhne wale SC chhatra</td></tr><tr><td>Aay seema</td><td>Mata-pita ya abhibhavak ki saalana aay Rs 2.5 lakh tak</td></tr><tr><td>Madad</td><td>Non-refundable fees aur academic allowance</td></tr><tr><td>Aavedan</td><td>National Scholarship Portal ya rajya ka scholarship portal</td></tr></table>\n<h3>Yogyata</h3>\n<ul><li>Aavedak apne rajya ya kendra shasit pradesh me adhisoochit Scheduled Caste se ho.</li><li>Padhai Bharat ke manyata prapt sansthan me Class 11 ya usse upar ke course me ho.</li><li>Parivar ki kul saalana aay Rs 2.5 lakh se zyada na ho.</li><li>Pichhli pariksha pass karke agle star par badha ho aur sansthan se satyapan ho.</li></ul>\n<h3>Dastavej</h3>\n<ul><li>Jati praman patra aur aay praman patra</li><li>Pichhli class ki marksheet aur vartaman admission ki raseed</li><li>Aadhaar aur Aadhaar-seeded bank account ki jaankari</li><li>Photo aur sansthan dwara manga gaya koi aur praman</li></ul>\n<h3>Kaise karein</h3>\n<ol><li>Pehle dekhein ki aapka rajya NSP par aavedan leta hai ya apne rajya portal par.</li><li>Portal par One Time Registration karke profile aur bank jaankari sahi bharein.</li><li>Scheme chun kar form bharein, dastavej upload karein aur submit karein.</li><li>Apne school ya college se samay par verification karwayein aur status dekhte rahein.</li></ol>\n<p><b>Dhyaan dein:</b> Aay seema badhane ki khabrein aati rahi hain, lekin jab tak official notification na aaye Rs 2.5 lakh hi maanein. Antim tareekh rajya ke hisab se alag ho sakti hai, isliye official site par check karein.</p>",
    "en": "<p>The Post Matric Scholarship for SC Students supports students who continue studying after Class 10. It can cover compulsory non-refundable course fees, including tuition, along with a yearly academic allowance. The allowance depends on the course and on whether the student is a hosteller or a day scholar, so confirm the exact amount for your course on the official website before applying.</p>\n<h3>Key information</h3>\n<table class=\"info-table\"><tr><th>Point</th><th>Details</th></tr><tr><td>Who it is for</td><td>SC students from Class 11 up to PhD level</td></tr><tr><td>Income limit</td><td>Parents or guardian income up to Rs 2.5 lakh a year</td></tr><tr><td>Support</td><td>Non-refundable fees plus academic allowance</td></tr><tr><td>Where to apply</td><td>National Scholarship Portal or the state scholarship portal</td></tr></table>\n<h3>Eligibility</h3>\n<ul><li>The applicant must belong to a Scheduled Caste notified for their state or union territory.</li><li>Study must be in a recognised institution in India, in Class 11 or a higher course.</li><li>Total family income must not exceed Rs 2.5 lakh a year from all sources.</li><li>The student should have passed the previous examination and moved to the next stage, with institute verification.</li></ul>\n<h3>Documents</h3>\n<ul><li>Caste certificate and income certificate</li><li>Previous class marksheet and current admission receipt</li><li>Aadhaar and details of an Aadhaar-seeded bank account</li><li>Photograph and any other proof asked by the institution</li></ul>\n<h3>How to apply</h3>\n<ol><li>First check whether your state accepts applications on NSP or on its own portal.</li><li>Complete One Time Registration and fill your profile and bank details carefully.</li><li>Select the scheme, fill the form, upload documents and submit it.</li><li>Get verification done by your school or college in time and keep checking the status.</li></ol>\n<p><b>Please note:</b> Reports about raising the income limit keep appearing, but treat Rs 2.5 lakh as the limit until an official notification says otherwise. Last dates differ by state, so always check the official website.</p>"
  }
},
{
  "id": "aicte-pragati-scholarship",
  "category": "shiksha",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "AICTE Pragati Scholarship: Technical padhai wali ladkiyon ko Rs 50,000 saalana",
    "en": "AICTE Pragati Scholarship: Rs 50,000 a year for girls in technical courses"
  },
  "excerpt": {
    "hi": "AICTE-approved degree ya diploma course me padhne wali ladkiyon ke liye saalana Rs 50,000. Aay seema Rs 8 lakh aur ek parivar se adhiktam do ladkiyan.",
    "en": "Rs 50,000 a year for girls in AICTE-approved degree or diploma courses. Family income up to Rs 8 lakh and at most two girls per family."
  },
  "tags": [
    "aicte pragati",
    "girls scholarship",
    "technical education",
    "nsp",
    "ladkiyon ki scholarship"
  ],
  "official": {
    "name": "AICTE (aicte-india.org)",
    "url": "https://www.aicte-india.org"
  },
  "body": {
    "hi": "<p>AICTE Pragati Scholarship ka maksad ladkiyon ko technical shiksha me aage badhana hai. Ye un chhatraon ke liye hai jo AICTE-approved sansthan me degree ya diploma course ke pehle saal me admission leti hain, ya lateral entry se dusre saal me aati hain. Chayan aam taur par qualifying pariksha ke ankon ki merit par hota hai.</p>\n<h3>Mukhya jaankari</h3>\n<table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Rakam</td><td>Rs 50,000 prati varsh, DBT se</td></tr><tr><td>Seat</td><td>Degree ke liye 5,000 aur diploma ke liye 5,000 prati varsh</td></tr><tr><td>Aay seema</td><td>Parivar aay Rs 8 lakh prati varsh tak</td></tr><tr><td>Aavedan</td><td>National Scholarship Portal, scholarships.gov.in</td></tr></table>\n<h3>Yogyata</h3>\n<ul><li>Aavedak ladki ho aur AICTE-approved technical degree ya diploma me admission liya ho.</li><li>Admission pehle saal me ho, ya lateral entry se dusre saal me ho.</li><li>Parivar ki kul aay Rs 8 lakh prati varsh se zyada na ho.</li><li>Ek parivar se adhiktam do ladkiyon ko ye scholarship mil sakti hai.</li><li>Qualifying pariksha pass karne aur admission ke beech ka gap do saal se zyada na ho.</li></ul>\n<h3>Dastavej</h3>\n<ul><li>Rajya sarkar dwara jaari aay praman patra</li><li>Class 10 ya 12 ki marksheet, course ke hisab se</li><li>Admission ka praman aur fees raseed</li><li>Aadhaar aur apne naam ka Aadhaar-seeded bank account</li></ul>\n<h3>Kaise karein</h3>\n<ol><li>scholarships.gov.in par One Time Registration karein.</li><li>Pragati ki degree ya diploma scheme apne course ke hisab se chunein.</li><li>Form bhar kar dastavej upload karein aur submit karein.</li><li>College se verification karwayein aur portal par status dekhein.</li></ol>\n<p><b>Dhyaan dein:</b> 2026-27 ke liye antim tareekh ko lekar alag-alag khabrein aayi hain. Kisi purani khabar par bharosa na karein, aavedan se pehle NSP aur AICTE ki official site par check karein.</p>",
    "en": "<p>The AICTE Pragati Scholarship aims to help more girls continue into technical education. It is meant for students admitted to the first year of a degree or diploma course in an AICTE-approved institution, or entering the second year through lateral entry. Selection is generally based on merit in the qualifying examination, within the seats allotted to each state.</p>\n<h3>Key information</h3>\n<table class=\"info-table\"><tr><th>Point</th><th>Details</th></tr><tr><td>Amount</td><td>Rs 50,000 per year, paid through DBT</td></tr><tr><td>Seats</td><td>5,000 for degree and 5,000 for diploma courses each year</td></tr><tr><td>Income limit</td><td>Family income up to Rs 8 lakh a year</td></tr><tr><td>Where to apply</td><td>National Scholarship Portal, scholarships.gov.in</td></tr></table>\n<h3>Eligibility</h3>\n<ul><li>The applicant must be a girl admitted to an AICTE-approved technical degree or diploma course.</li><li>Admission should be to the first year, or to the second year through lateral entry.</li><li>Total family income must not exceed Rs 8 lakh a year from all sources.</li><li>At most two girls from one family can receive this scholarship.</li><li>The gap between passing the qualifying exam and taking admission should not exceed two years.</li></ul>\n<h3>Documents</h3>\n<ul><li>Income certificate issued by the state government</li><li>Class 10 or Class 12 marksheet, as applicable to the course</li><li>Proof of admission and fee receipt</li><li>Aadhaar and an Aadhaar-seeded bank account in the student's name</li></ul>\n<h3>How to apply</h3>\n<ol><li>Complete One Time Registration on scholarships.gov.in.</li><li>Choose the Pragati degree or diploma scheme matching your course.</li><li>Fill the form, upload the documents and submit it.</li><li>Get institute verification completed and track the status on the portal.</li></ol>\n<p><b>Please note:</b> Different reports have mentioned different last dates for 2026-27. Do not rely on an old news item; check the current date on NSP and the AICTE official website before applying.</p>"
  }
},
{
  "id": "inspire-she-scholarship",
  "category": "shiksha",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "INSPIRE SHE Scholarship: Science padhne par Rs 5,000 mahina tak madad",
    "en": "INSPIRE SHE Scholarship: Up to Rs 5,000 a month for science students"
  },
  "excerpt": {
    "hi": "Basic aur natural science me BSc ya integrated MSc karne wale pratibhashali chhatron ke liye saalana Rs 60,000 scholarship aur mentorship grant ka pravdhan.",
    "en": "Rs 60,000 a year plus a mentorship grant for talented students doing BSc or integrated MSc in basic and natural sciences."
  },
  "tags": [
    "inspire scholarship",
    "she",
    "dst",
    "science scholarship",
    "bsc scholarship"
  ],
  "official": {
    "name": "INSPIRE Portal (online-inspire.gov.in)",
    "url": "https://www.online-inspire.gov.in"
  },
  "body": {
    "hi": "<p>INSPIRE Scholarship for Higher Education, yaani SHE, Vigyan aur Praudyogiki Vibhag ki yojana hai. Iska maksad un chhatron ko basic aur natural science me aage badhana hai jinhone Class 12 ya pratiyogi parikshaon me bahut achha pradarshan kiya hai. Scholarship BSc, BS, chaar saal ke BSc Research aur integrated MSc ya MS jaise course ke liye mil sakti hai.</p>\n<h3>Mukhya jaankari</h3>\n<table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Rakam</td><td>Rs 5,000 prati mahina, yaani Rs 60,000 prati varsh</td></tr><tr><td>Mentorship grant</td><td>Rs 20,000 prati varsh tak, sharton ke saath</td></tr><tr><td>Avadhi</td><td>Adhiktam paanch saal ya course poora hone tak</td></tr><tr><td>Aavedan</td><td>online-inspire.gov.in par online</td></tr></table>\n<h3>Yogyata</h3>\n<ul><li>Umar aam taur par 17 se 22 saal ke beech ho aur Class 12 sambandhit batch me pass ki ho.</li><li>Manyata prapt sansthan me eligible science course me admission liya ho.</li><li>Class 12 board me top 1 percent me sthan, ya JEE ya NEET me top 10,000 rank, ya NTSE, JBNSTS ya International Olympiad jaisi uplabdhi ho.</li><li>Scholarship jaari rakhne ke liye padhai me nirdharit ank ya CGPA laana zaroori hai.</li></ul>\n<h3>Dastavej</h3>\n<ul><li>Class 12 ki marksheet aur board se sambandhit praman</li><li>Rank card ya talent scholarship ka praman, jo lagu ho</li><li>Admission ka praman aur sansthan ki jaankari</li><li>Aadhaar-seeded bank account aur photo</li></ul>\n<h3>Kaise karein</h3>\n<ol><li>online-inspire.gov.in par naye user ke roop me register karein.</li><li>Apni eligibility category sahi chunein aur form bharein.</li><li>Dastavej upload karke antim tareekh se pehle submit karein.</li><li>Chayan suchi aur aage ke nirdesh portal par dekhte rahein.</li></ol>\n<p><b>Dhyaan dein:</b> 2025 batch ke liye aavedan ki antim tareekh 7 December 2026 batayi gayi thi, jo ab beet chuki hai. Agle batch ki ghoshna ke liye official site par check karein aur kisi ko fees na dein.</p>",
    "en": "<p>The INSPIRE Scholarship for Higher Education, called SHE, is run by the Department of Science and Technology. It encourages students who performed very well in Class 12 or competitive examinations to continue in basic and natural sciences. Eligible courses include BSc, BS, four-year BSc with Research, and integrated MSc or MS programmes at recognised institutions in India.</p>\n<h3>Key information</h3>\n<table class=\"info-table\"><tr><th>Point</th><th>Details</th></tr><tr><td>Amount</td><td>Rs 5,000 per month, that is Rs 60,000 per year</td></tr><tr><td>Mentorship grant</td><td>Up to Rs 20,000 per year, subject to conditions</td></tr><tr><td>Duration</td><td>Maximum five years or until course completion</td></tr><tr><td>Where to apply</td><td>Online at online-inspire.gov.in</td></tr></table>\n<h3>Eligibility</h3>\n<ul><li>Age is generally between 17 and 22 years, with Class 12 passed in the relevant batch.</li><li>The student must be admitted to an eligible science course at a recognised institution.</li><li>Qualifying routes include top 1 percent in the Class 12 board, a rank within the top 10,000 in JEE or NEET, or NTSE, JBNSTS or International Olympiad achievement.</li><li>Prescribed marks or CGPA must be maintained to continue receiving the scholarship.</li></ul>\n<h3>Documents</h3>\n<ul><li>Class 12 marksheet and board-related proof</li><li>Rank card or talent scholarship certificate, whichever applies</li><li>Proof of admission and institution details</li><li>Aadhaar-seeded bank account details and photograph</li></ul>\n<h3>How to apply</h3>\n<ol><li>Register as a new user on online-inspire.gov.in.</li><li>Choose the correct eligibility category and fill the form carefully.</li><li>Upload documents and submit before the last date.</li><li>Keep checking the portal for the selection list and further instructions.</li></ol>\n<p><b>Please note:</b> For the 2025 batch, the last date was reported as 7 December 2026, which has now passed. Check the official website for the next batch announcement and never pay anyone a fee to apply.</p>"
  }
},
{
  "id": "pm-research-fellowship",
  "category": "shiksha",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "PM Research Fellowship: PhD chhatron ko Rs 70,000 se Rs 80,000 mahina",
    "en": "PM Research Fellowship: Rs 70,000 to Rs 80,000 a month for PhD scholars"
  },
  "excerpt": {
    "hi": "Science aur engineering me PhD karne wale chune hue chhatron ke liye badi fellowship aur saalana Rs 2 lakh research grant. Pehle PMRF sansthan me PhD admission zaroori hai.",
    "en": "A generous fellowship plus Rs 2 lakh yearly research grant for selected PhD scholars in science and engineering. PhD admission at a PMRF institute comes first."
  },
  "tags": [
    "pmrf",
    "pm research fellowship",
    "phd fellowship",
    "research",
    "iit phd"
  ],
  "official": {
    "name": "PMRF (pmrf.in)",
    "url": "https://pmrf.in"
  },
  "body": {
    "hi": "<p>Prime Minister's Research Fellowship, yaani PMRF, science aur engineering me PhD karne wale pratibhashali chhatron ke liye hai. Ye aam scholarship form jaisi nahi hai. Pehle kisi PMRF granting institute, jaise IIT, IISc, IISER ya chune hue kendriya sansthanon me PhD me admission lena hota hai, phir sansthan ke madhyam se namankan hota hai.</p>\n<h3>Mukhya jaankari</h3>\n<table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Fellowship</td><td>Pehle 2 saal Rs 70,000, teesre saal Rs 75,000, chauthe-paanchve saal Rs 80,000 prati mahina</td></tr><tr><td>Research grant</td><td>Rs 2 lakh prati varsh tak</td></tr><tr><td>Entry</td><td>Direct entry aur lateral entry, dono raaste</td></tr><tr><td>Official site</td><td>pmrf.in</td></tr></table>\n<h3>Yogyata</h3>\n<ul><li>PMRF granting institute me full-time PhD me admission liya ho.</li><li>Direct entry ke liye qualifying degree me kam se kam 8.0 CGPA ho; kuch raaston me GATE score ya JRF jaisi shart bhi hai.</li><li>Lateral entry ke liye PhD ke pehle do saal ke andar ho aur coursework me kam se kam 8.5 CGPA ho.</li><li>Research prastav aur sansthan ki sifarish bhi chayan me mahatvapurn hai.</li></ul>\n<h3>Dastavej</h3>\n<ul><li>Degree aur marksheet ya CGPA ka praman</li><li>GATE, JRF ya anya qualifying pariksha ka score, jo lagu ho</li><li>PhD admission ka praman</li><li>Research prastav aur sifarish patra</li></ul>\n<h3>Kaise karein</h3>\n<ol><li>Apne PMRF granting institute me PhD admission ki prakriya poori karein.</li><li>Sansthan ke PMRF convener se namankan ki samay-seema poochhein.</li><li>Portal par maangi gayi jaankari aur dastavej sansthan ke nirdesh se bharein.</li><li>Chayan aur review ki jaankari pmrf.in aur apne sansthan se lete rahein.</li></ol>\n<p><b>Dhyaan dein:</b> PMRF portal par sanctioned seats bhar jaane aur aage ke admission ki manzoori ki pratiksha ki jaankari aayi thi. Naya aavedan khula hai ya nahi, ye pmrf.in par check karein.</p>",
    "en": "<p>The Prime Minister's Research Fellowship, or PMRF, supports talented PhD scholars in science and engineering. It does not work like an ordinary scholarship form. A student must first secure PhD admission at a PMRF granting institute such as an IIT, IISc, IISER or another selected central institution, and is then nominated through that institute.</p>\n<h3>Key information</h3>\n<table class=\"info-table\"><tr><th>Point</th><th>Details</th></tr><tr><td>Fellowship</td><td>Rs 70,000 a month in years 1-2, Rs 75,000 in year 3, Rs 80,000 in years 4-5</td></tr><tr><td>Research grant</td><td>Up to Rs 2 lakh per year</td></tr><tr><td>Entry routes</td><td>Direct entry and lateral entry</td></tr><tr><td>Official website</td><td>pmrf.in</td></tr></table>\n<h3>Eligibility</h3>\n<ul><li>The scholar must hold full-time PhD admission at a PMRF granting institute.</li><li>Direct entry generally needs at least 8.0 CGPA in the qualifying degree; some routes also require a GATE score or JRF qualification.</li><li>Lateral entry is for scholars within the first two years of PhD with at least 8.5 CGPA in coursework.</li><li>The research proposal and institute recommendation also matter in selection.</li></ul>\n<h3>Documents</h3>\n<ul><li>Degree and marksheet or CGPA proof</li><li>GATE, JRF or other qualifying examination score, where applicable</li><li>Proof of PhD admission</li><li>Research proposal and recommendation letters</li></ul>\n<h3>How to apply</h3>\n<ol><li>Complete PhD admission at your PMRF granting institute.</li><li>Ask the institute PMRF convener about nomination timelines.</li><li>Submit the details and documents asked on the portal, as guided by the institute.</li><li>Follow selection and review updates on pmrf.in and through your institute.</li></ol>\n<p><b>Please note:</b> The PMRF portal had indicated that sanctioned seats were filled and further admission approval was awaited. Check pmrf.in to confirm whether fresh nominations are currently open.</p>"
  }
},
{
  "id": "begum-hazrat-mahal-scholarship",
  "category": "shiksha",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Begum Hazrat Mahal Scholarship: Sthiti pehle jaanein, purani khabar par aavedan na karein",
    "en": "Begum Hazrat Mahal Scholarship: Check the status before trusting old news"
  },
  "excerpt": {
    "hi": "Alpsankhyak samudaay ki Class 9 se 12 ki ladkiyon ke liye rahi is scholarship ko 2022-23 se anya yojanaon me milaya gaya bataya gaya hai. Taaza sthiti official site par dekhein.",
    "en": "This scholarship for minority-community girls in Classes 9 to 12 was reported subsumed into other schemes from 2022-23. Check the current status officially."
  },
  "tags": [
    "begum hazrat mahal",
    "minority girls scholarship",
    "maef",
    "class 9 12 scholarship"
  ],
  "official": {
    "name": "Maulana Azad Education Foundation (maef.nic.in)",
    "url": "https://maef.nic.in"
  },
  "body": {
    "hi": "<p>Begum Hazrat Mahal National Scholarship alpsankhyak samudaayon ki pratibhashali ladkiyon ke liye thi, jo Class 9 se 12 tak padhti thi. Ise Maulana Azad Education Foundation, Alpsankhyak Mamle Mantralaya ke antargat chalata tha. Lekin iski vartaman sthiti ko lekar savdhani zaroori hai, kyunki internet par purani guidelines aur purani antim tareekhein ab bhi ghoom rahi hain.</p>\n<h3>Mukhya jaankari</h3>\n<table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Class</td><td>Class 9 se 12 tak ki ladkiyan</td></tr><tr><td>Antimi prakashit rakam</td><td>Class 9-10 ke liye Rs 5,000, Class 11-12 ke liye Rs 6,000</td></tr><tr><td>Aay seema</td><td>Parivar aay Rs 2 lakh prati varsh tak</td></tr><tr><td>Sthiti</td><td>2022-23 se Pre-Matric aur Post-Matric yojanaon me milayi gayi batayi gayi</td></tr></table>\n<h3>Yogyata</h3>\n<ul><li>Muslim, Christian, Sikh, Buddhist, Jain ya Parsi samudaay ki ladki ho.</li><li>Class 9, 10, 11 ya 12 me manyata prapt school me padhti ho.</li><li>Pichhli class me kam se kam 50 percent ank ya barabar grade ho.</li><li>Mata-pita ya abhibhavak ki saalana aay Rs 2 lakh se zyada na ho.</li></ul>\n<h3>Dastavej</h3>\n<ul><li>Pichhli class ki marksheet</li><li>Aay praman patra aur samudaay sambandhi ghoshna ya praman</li><li>School me admission ka praman</li><li>Aadhaar-seeded bank account ki jaankari</li></ul>\n<h3>Kaise karein</h3>\n<ol><li>Pehle maef.nic.in aur scholarships.gov.in par dekhein ki is naam se taaza aavedan khula hai ya nahi.</li><li>Agar taaza scheme suchi me na dikhe, to kisi agent ko paisa na dein.</li><li>Apni class ke hisab se Pre-Matric ya Post-Matric minority scholarship ki jaankari dekhein.</li><li>Sirf official portal par hi aavedan karein aur raseed sambhal kar rakhein.</li></ol>\n<p><b>Dhyaan dein:</b> Sansad me diye gaye jawab ke anusar ye scheme 2022-23 se anya scholarship yojanaon me mila di gayi thi. Isliye purane blog ki tareekh dekh kar form na bharein, official site par check karein.</p>",
    "en": "<p>The Begum Hazrat Mahal National Scholarship was meant for meritorious girls from minority communities studying in Classes 9 to 12. It was implemented by the Maulana Azad Education Foundation under the Ministry of Minority Affairs. Its present status needs care, because old guidelines and old last dates for this scheme still circulate widely on the internet.</p>\n<h3>Key information</h3>\n<table class=\"info-table\"><tr><th>Point</th><th>Details</th></tr><tr><td>Classes</td><td>Girls studying in Classes 9 to 12</td></tr><tr><td>Last published amount</td><td>Rs 5,000 for Classes 9-10, Rs 6,000 for Classes 11-12</td></tr><tr><td>Income limit</td><td>Family income up to Rs 2 lakh a year</td></tr><tr><td>Status</td><td>Reported subsumed into Pre-Matric and Post-Matric schemes from 2022-23</td></tr></table>\n<h3>Eligibility</h3>\n<ul><li>The student should be a girl from the Muslim, Christian, Sikh, Buddhist, Jain or Parsi community.</li><li>She should study in Class 9, 10, 11 or 12 at a recognised school.</li><li>She should have at least 50 percent marks or equivalent grade in the previous class.</li><li>Parents or guardian income should not exceed Rs 2 lakh a year.</li></ul>\n<h3>Documents</h3>\n<ul><li>Previous class marksheet</li><li>Income certificate and community declaration or proof</li><li>Proof of school admission</li><li>Aadhaar-seeded bank account details</li></ul>\n<h3>How to apply</h3>\n<ol><li>First check maef.nic.in and scholarships.gov.in to see whether a fresh application under this name is open.</li><li>If it does not appear in the current scheme list, do not pay any agent.</li><li>Look at the Pre-Matric or Post-Matric minority scholarship matching your class.</li><li>Apply only on the official portal and keep the acknowledgement safe.</li></ol>\n<p><b>Please note:</b> According to a reply given in Parliament, this scheme was subsumed into other scholarship schemes from 2022-23. Do not fill a form based on an old blog date; check the official website.</p>"
  }
},
{
  "id": "post-office-monthly-income-scheme",
  "category": "finance",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Post Office Monthly Income Scheme: Har mahine byaj, 5 saal me mool rakam wapas",
    "en": "Post Office Monthly Income Scheme: Monthly interest, principal back in 5 years"
  },
  "excerpt": {
    "hi": "Ek baar jama karke har mahine byaj paane ki sarkari bachat yojana. Oct-Dec 2026 me byaj dar 7.4 percent saalana rahi, seema single Rs 9 lakh aur joint Rs 15 lakh.",
    "en": "A government savings scheme paying interest every month on a one-time deposit. Rate was 7.4 percent a year in Oct-Dec 2026; limits Rs 9 lakh single, Rs 15 lakh joint."
  },
  "tags": [
    "post office mis",
    "monthly income scheme",
    "pomis",
    "bachat yojana",
    "india post"
  ],
  "official": {
    "name": "India Post (indiapost.gov.in)",
    "url": "https://www.indiapost.gov.in"
  },
  "body": {
    "hi": "<p>Post Office Monthly Income Scheme, yaani MIS, un logon ke liye upyogi hai jo ek baar paisa jama karke har mahine niyamit byaj chahte hain. Khata paanch saal ke liye khulta hai. Har mahine byaj milta hai aur avadhi poori hone par mool rakam wapas mil jaati hai. Ye bazaar se juda nivesh nahi hai, lekin byaj par tax lag sakta hai.</p>\n<h3>Mukhya jaankari</h3>\n<table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Byaj dar</td><td>Oct-Dec 2026 me khule khate par 7.4 percent saalana, mahina bhugtan</td></tr><tr><td>Avadhi</td><td>5 saal</td></tr><tr><td>Nyuntam jama</td><td>Rs 1,000, phir Rs 1,000 ke gunank me</td></tr><tr><td>Adhiktam</td><td>Single khata Rs 9 lakh, joint khata Rs 15 lakh</td></tr></table>\n<h3>Yogyata</h3>\n<ul><li>Bharat ka vayask nagrik single ya joint khata khol sakta hai.</li><li>Joint khate me adhiktam teen vayask ho sakte hain.</li><li>Ek vyakti ke sabhi MIS khaton ki kul seema niyamon ke anusar lagu hoti hai.</li><li>Samay se pehle band karne par katauti ke niyam lagu ho sakte hain.</li></ul>\n<h3>Dastavej</h3>\n<ul><li>Aadhaar aur PAN card</li><li>Pate ka praman aur photo</li><li>Post office bachat khata ya bank khate ki jaankari, byaj ke liye</li><li>Nominee ki jaankari</li></ul>\n<h3>Kaise karein</h3>\n<ol><li>Nikat ke post office jayein aur MIS khata kholne ka form lein.</li><li>Form bhar kar dastavej aur jama rakam dein.</li><li>Byaj kis khate me aayega, ye spasht likhein.</li><li>Passbook ya raseed sambhal kar rakhein aur har mahine byaj jaanchein.</li></ol>\n<p><b>Dhyaan dein:</b> Byaj dar har timahi me badal sakti hai. Upar di gayi 7.4 percent dar Oct-Dec 2026 ke liye thi. Khata kholne se pehle official site par check karein.</p>",
    "en": "<p>The Post Office Monthly Income Scheme, or MIS, suits people who want regular monthly interest from a one-time deposit. The account runs for five years. Interest is paid every month, and the principal is returned when the term ends. It is not linked to the stock market, but the interest can be taxable in your hands.</p>\n<h3>Key information</h3>\n<table class=\"info-table\"><tr><th>Point</th><th>Details</th></tr><tr><td>Interest rate</td><td>7.4 percent a year for accounts opened in Oct-Dec 2026, paid monthly</td></tr><tr><td>Term</td><td>5 years</td></tr><tr><td>Minimum deposit</td><td>Rs 1,000, then in multiples of Rs 1,000</td></tr><tr><td>Maximum</td><td>Rs 9 lakh in a single account, Rs 15 lakh in a joint account</td></tr></table>\n<h3>Eligibility</h3>\n<ul><li>An adult resident can open a single or joint account.</li><li>A joint account can have up to three adults.</li><li>The overall limit across all MIS accounts of one person applies as per rules.</li><li>Premature closure can attract a deduction under the scheme rules.</li></ul>\n<h3>Documents</h3>\n<ul><li>Aadhaar and PAN card</li><li>Address proof and photograph</li><li>Post office savings account or bank account details for interest credit</li><li>Nominee details</li></ul>\n<h3>How to apply</h3>\n<ol><li>Visit your nearest post office and take the MIS account opening form.</li><li>Fill the form and submit documents with the deposit amount.</li><li>Clearly mention the account where monthly interest should be credited.</li><li>Keep the passbook or receipt safe and check the interest every month.</li></ol>\n<p><b>Please note:</b> Interest rates can change every quarter. The 7.4 percent rate above applied to Oct-Dec 2026. Check the current rate on the official website before opening an account.</p>"
  }
},
{
  "id": "post-office-time-deposit",
  "category": "finance",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Post Office Time Deposit: Bank FD jaisi bachat, 1 se 5 saal ke vikalp",
    "en": "Post Office Time Deposit: FD-like savings for 1 to 5 years"
  },
  "excerpt": {
    "hi": "Post office me 1, 2, 3 ya 5 saal ke liye paisa rakhne ki yojana. Oct-Dec 2026 me dar 6.9 percent se 7.5 percent saalana ke beech rahi.",
    "en": "Keep money at the post office for 1, 2, 3 or 5 years. Rates in Oct-Dec 2026 ranged from 6.9 percent to 7.5 percent a year."
  },
  "tags": [
    "post office td",
    "time deposit",
    "post office fd",
    "bachat",
    "india post"
  ],
  "official": {
    "name": "India Post (indiapost.gov.in)",
    "url": "https://www.indiapost.gov.in"
  },
  "body": {
    "hi": "<p>Post Office Time Deposit ko aam bhasha me post office ki FD bhi kaha jata hai. Isme paisa ek nishchit samay ke liye rakha jata hai aur byaj dar khata kholte samay tay ho jaati hai. Aap apni zaroorat ke hisab se ek, do, teen ya paanch saal ki avadhi chun sakte hain. Paanch saal wale vikalp par tax sambandhi labh ke niyam alag se jaanchne chahiye.</p>\n<h3>Mukhya jaankari</h3>\n<table class=\"info-table\"><tr><th>Avadhi</th><th>Byaj dar, Oct-Dec 2026</th></tr><tr><td>1 saal</td><td>6.9 percent saalana</td></tr><tr><td>2 saal</td><td>7.0 percent saalana</td></tr><tr><td>3 saal</td><td>7.1 percent saalana</td></tr><tr><td>5 saal</td><td>7.5 percent saalana</td></tr></table>\n<h3>Yogyata</h3>\n<ul><li>Vayask vyakti single ya joint khata khol sakta hai.</li><li>Nyuntam jama Rs 1,000 hai, uske baad nirdharit gunank me jama hota hai.</li><li>Adhiktam jama ki koi samanya seema nahi batayi jaati.</li><li>Samay se pehle nikaasi par byaj sambandhi katauti ho sakti hai.</li></ul>\n<h3>Dastavej</h3>\n<ul><li>Aadhaar aur PAN card</li><li>Pate ka praman aur photo</li><li>Nominee ki jaankari</li><li>Post office bachat khata ho to uski jaankari</li></ul>\n<h3>Kaise karein</h3>\n<ol><li>Post office me Time Deposit khata kholne ka form lein.</li><li>Avadhi aur rakam chun kar form bharein.</li><li>Dastavej aur paisa jama karke passbook ya raseed lein.</li><li>Maturity ki tareekh note karein aur samay par renewal ya bhugtan ka vikalp chunein.</li></ol>\n<p><b>Dhyaan dein:</b> Upar ki darein Oct-Dec 2026 me khule khaton ke liye thi aur har timahi badal sakti hain. Paisa jama karne se pehle official site par check karein.</p>",
    "en": "<p>The Post Office Time Deposit is often called the post office FD. Money is kept for a fixed period and the interest rate is locked when the account is opened. You can choose a term of one, two, three or five years according to your need. Tax benefits linked to the five-year option should be checked separately under the rules that apply to you.</p>\n<h3>Key information</h3>\n<table class=\"info-table\"><tr><th>Term</th><th>Interest rate, Oct-Dec 2026</th></tr><tr><td>1 year</td><td>6.9 percent a year</td></tr><tr><td>2 years</td><td>7.0 percent a year</td></tr><tr><td>3 years</td><td>7.1 percent a year</td></tr><tr><td>5 years</td><td>7.5 percent a year</td></tr></table>\n<h3>Eligibility</h3>\n<ul><li>An adult can open a single or joint account.</li><li>The minimum deposit is Rs 1,000, with further amounts in prescribed multiples.</li><li>No general maximum deposit limit is stated for this account.</li><li>Premature withdrawal can lead to an interest-related deduction.</li></ul>\n<h3>Documents</h3>\n<ul><li>Aadhaar and PAN card</li><li>Address proof and photograph</li><li>Nominee details</li><li>Post office savings account details, if you have one</li></ul>\n<h3>How to apply</h3>\n<ol><li>Take the Time Deposit account opening form at the post office.</li><li>Choose the term and amount and fill the form.</li><li>Submit documents and money, and collect the passbook or receipt.</li><li>Note the maturity date and choose renewal or payout in time.</li></ol>\n<p><b>Please note:</b> The rates above applied to accounts opened in Oct-Dec 2026 and can change every quarter. Check the current rate on the official website before depositing money.</p>"
  }
},
{
  "id": "rbi-retail-direct",
  "category": "finance",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "RBI Retail Direct: Sarkari bond aur T-Bill seedha RBI se kaise kharidein",
    "en": "RBI Retail Direct: Buy government bonds and T-Bills directly through RBI"
  },
  "excerpt": {
    "hi": "Aam niveshak bina beech wale ke sarkari pratibhootiyan kharid sakta hai. RDG khata kholna muft hai, nyuntam nivesh aam taur par Rs 10,000 se shuru hota hai.",
    "en": "Individual investors can buy government securities without an intermediary. The RDG account is free and investment generally starts at Rs 10,000."
  },
  "tags": [
    "rbi retail direct",
    "g-sec",
    "t-bill",
    "sarkari bond",
    "nivesh"
  ],
  "official": {
    "name": "RBI Retail Direct (rbiretaildirect.org.in)",
    "url": "https://rbiretaildirect.org.in"
  },
  "body": {
    "hi": "<p>RBI Retail Direct aam niveshakon ko sarkari pratibhootiyon me seedha nivesh ka mauka deta hai. Is portal par Retail Direct Gilt, yaani RDG khata kholkar aap Government Securities, Treasury Bills aur State Development Loans ke liye boli laga sakte hain. Khata kholna aur rakhna muft bataya gaya hai, lekin bond ki keemat aur munafa bazaar ki sthiti se badal sakta hai.</p>\n<h3>Mukhya jaankari</h3>\n<table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Khata</td><td>Retail Direct Gilt khata, RBI ke paas</td></tr><tr><td>Kya kharid sakte hain</td><td>G-Sec, T-Bill, SDL aur samay par uplabdh anya sarkari vikalp</td></tr><tr><td>Nyuntam</td><td>Aam taur par Rs 10,000 face value se</td></tr><tr><td>Portal</td><td>rbiretaildirect.org.in</td></tr></table>\n<h3>Yogyata</h3>\n<ul><li>Niveshak vyaktigat roop se khata khol sakta hai, joint khata bhi sambhav hai.</li><li>Bharat me rupee bachat bank khata hona chahiye.</li><li>PAN aur KYC ke liye manya dastavej zaroori hai.</li><li>Valid email aur mobile number hona chahiye.</li></ul>\n<h3>Dastavej</h3>\n<ul><li>PAN card</li><li>KYC ke liye officially valid document</li><li>Bank khate ki jaankari</li><li>Nominee ki jaankari</li></ul>\n<h3>Kaise karein</h3>\n<ol><li>rbiretaildirect.org.in par register karein.</li><li>KYC poora karke bank khata jodein aur nominee bharein.</li><li>Neelami ka calendar dekhein aur apni samajh ke hisab se rakam ki boli lagayein.</li><li>Bhugtan, byaj aur maturity ki jaankari portal par dekhte rahein.</li></ol>\n<p><b>Dhyaan dein:</b> Sarkari bond surakshit maane jate hain, lekin samay se pehle bechne par keemat kam ya zyada ho sakti hai. Nivesh se pehle yield, avadhi aur tax samjhein aur official site par check karein.</p>",
    "en": "<p>RBI Retail Direct lets individual investors invest directly in government securities. By opening a Retail Direct Gilt, or RDG, account on the portal, you can bid for Government Securities, Treasury Bills and State Development Loans. Opening and maintaining the account is stated to be free, but bond prices and returns can move with market conditions.</p>\n<h3>Key information</h3>\n<table class=\"info-table\"><tr><th>Point</th><th>Details</th></tr><tr><td>Account</td><td>Retail Direct Gilt account maintained with RBI</td></tr><tr><td>What you can buy</td><td>G-Secs, T-Bills, SDLs and other government options when available</td></tr><tr><td>Minimum</td><td>Generally from Rs 10,000 face value</td></tr><tr><td>Portal</td><td>rbiretaildirect.org.in</td></tr></table>\n<h3>Eligibility</h3>\n<ul><li>An individual investor can open an account, and a joint account is also possible.</li><li>A rupee savings bank account in India is required.</li><li>PAN and a valid document for KYC are necessary.</li><li>A valid email address and mobile number are needed.</li></ul>\n<h3>Documents</h3>\n<ul><li>PAN card</li><li>Officially valid document for KYC</li><li>Bank account details</li><li>Nominee details</li></ul>\n<h3>How to apply</h3>\n<ol><li>Register on rbiretaildirect.org.in.</li><li>Complete KYC, link your bank account and add nominee details.</li><li>Check the auction calendar and bid an amount you understand well.</li><li>Track payment, interest and maturity details on the portal.</li></ol>\n<p><b>Please note:</b> Government bonds are considered safe, but selling before maturity can fetch a lower or higher price. Understand yield, tenure and tax before investing, and check the official website.</p>"
  }
},
{
  "id": "pm-vaya-vandana-yojana",
  "category": "finance",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "PM Vaya Vandana Yojana band hai: Nayi policy nahi milegi, purani chalti rahegi",
    "en": "PM Vaya Vandana Yojana is closed: No new policy, old policies continue"
  },
  "excerpt": {
    "hi": "Varishth nagrikon ke liye LIC dwara chalayi gayi ye pension yojana 31 March 2023 ke baad naye grahakon ke liye band hai. Koi nayi policy ka dawa kare to savdhaan rahein.",
    "en": "This LIC pension scheme for senior citizens closed to new buyers after 31 March 2023. Be careful if anyone offers a fresh policy."
  },
  "tags": [
    "pmvvy",
    "pm vaya vandana",
    "lic pension",
    "varishth nagrik",
    "band yojana"
  ],
  "official": {
    "name": "LIC (licindia.in)",
    "url": "https://licindia.in"
  },
  "body": {
    "hi": "<p>Pradhan Mantri Vaya Vandana Yojana, yaani PMVVY, 60 saal ya usse zyada umar ke varishth nagrikon ke liye pension yojana thi. Ise sirf LIC chalata tha. Sabse zaroori baat ye hai ki ye yojana naye grahakon ke liye band ho chuki hai. LIC ke anusar plan 31 March 2023 tak hi bikri ke liye uplabdh tha, uske baad nayi policy nahi milti.</p>\n<h3>Mukhya jaankari</h3>\n<table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Sthiti</td><td>Naye aavedan ke liye band, 31 March 2023 ke baad</td></tr><tr><td>Sanchalak</td><td>LIC, Plan No. 856</td></tr><tr><td>Purani policy</td><td>10 saal ki avadhi tak pension jaari</td></tr><tr><td>Antimi dar</td><td>Antimi varshon ki policy par 7.40 percent saalana, sharton ke saath</td></tr></table>\n<h3>Yogyata</h3>\n<ul><li>Yojana chalte samay 60 saal ya usse zyada umar ke vyakti patra the.</li><li>Adhiktam kharid rakam Rs 15 lakh prati varishth nagrik thi.</li><li>Pension mahina, timahi, chhah mahina ya saalana vikalp se mil sakti thi.</li><li>Ab nayi yogyata ka koi aavedan nahi liya jata, kyunki bikri band hai.</li></ul>\n<h3>Dastavej</h3>\n<ul><li>Purani policy ke liye policy bond aur policy number</li><li>Pehchan aur pate ka praman</li><li>Bank khate ki jaankari, pension ke liye</li><li>Nominee sambandhi jaankari, sudhaar ho to</li></ul>\n<h3>Kaise karein</h3>\n<ol><li>Nayi policy kharidne ka prayas na karein, kyunki aavedan band hai.</li><li>Agar purani policy hai, to LIC branch ya licindia.in par uski sthiti dekhein.</li><li>Pension, loan ya surrender sambandhi shartein apni policy bond me padhein.</li><li>Koi vyakti nayi PMVVY policy ka dawa kare to pehle LIC se pushti karein.</li></ol>\n<p><b>Dhyaan dein:</b> PMVVY ko dobara kholne ki koi pushti jaankari nahi mili hai. Varishth nagrik aaj ke vikalpon ke liye SCSS jaise chalu sarkari vikalp official site par check karein.</p>",
    "en": "<p>Pradhan Mantri Vaya Vandana Yojana, or PMVVY, was a pension scheme for senior citizens aged 60 years and above. It was operated only by LIC. The most important point is that the scheme is closed to new buyers. According to LIC, the plan was available for sale only up to 31 March 2023, and no new policy can be bought after that date.</p>\n<h3>Key information</h3>\n<table class=\"info-table\"><tr><th>Point</th><th>Details</th></tr><tr><td>Status</td><td>Closed for new applications after 31 March 2023</td></tr><tr><td>Operator</td><td>LIC, Plan No. 856</td></tr><tr><td>Existing policies</td><td>Pension continues for the 10-year term</td></tr><tr><td>Last rate</td><td>7.40 percent a year on final-year policies, subject to terms</td></tr></table>\n<h3>Eligibility</h3>\n<ul><li>While the scheme was open, people aged 60 years and above were eligible.</li><li>The maximum purchase price was Rs 15 lakh per senior citizen.</li><li>Pension could be taken monthly, quarterly, half-yearly or yearly.</li><li>No fresh eligibility application is accepted now because sales are closed.</li></ul>\n<h3>Documents</h3>\n<ul><li>Policy bond and policy number for an existing policy</li><li>Identity and address proof</li><li>Bank account details for pension credit</li><li>Nominee details, if any correction is needed</li></ul>\n<h3>How to proceed</h3>\n<ol><li>Do not try to buy a new policy, because applications are closed.</li><li>If you hold an old policy, check its status at an LIC branch or on licindia.in.</li><li>Read pension, loan and surrender conditions in your own policy bond.</li><li>If anyone claims to sell a fresh PMVVY policy, verify with LIC first.</li></ol>\n<p><b>Please note:</b> No confirmed reopening of PMVVY was found. Senior citizens should check currently open government options such as SCSS on the official website.</p>"
  }
},
{
  "id": "floating-rate-savings-bond",
  "category": "finance",
  "column": "govt",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Floating Rate Savings Bond: 7 saal ka sarkari bond, byaj har 6 mahine badal sakta hai",
    "en": "Floating Rate Savings Bond: 7-year government bond with rate reset every 6 months"
  },
  "excerpt": {
    "hi": "July-Dec 2026 ke liye byaj dar 8.05 percent saalana rahi. Dar NSC dar se 0.35 percent zyada rakhi jaati hai aur har chhah mahine me badal sakti hai.",
    "en": "The rate for July-Dec 2026 was 8.05 percent a year. It is set 0.35 percent above the NSC rate and can change every six months."
  },
  "tags": [
    "floating rate savings bond",
    "rbi bond",
    "sarkari bond",
    "frsb",
    "nivesh"
  ],
  "official": {
    "name": "RBI Retail Direct (rbiretaildirect.org.in)",
    "url": "https://rbiretaildirect.org.in"
  },
  "body": {
    "hi": "<p>Floating Rate Savings Bonds, 2020 (Taxable) Bharat Sarkar ka saat saal ka bond hai. Iski khaas baat ye hai ki byaj dar poori avadhi ke liye tay nahi rehti. Dar National Savings Certificate, yaani NSC ki dar se 0.35 percent zyada rakhi jaati hai aur har chhah mahine me, 1 January aur 1 July ko, dobara tay hoti hai. Byaj bhi chhah mahine par milta hai.</p>\n<h3>Mukhya jaankari</h3>\n<table class=\"info-table\"><tr><th>Bindu</th><th>Jaankari</th></tr><tr><td>Byaj dar</td><td>1 July se 31 Dec 2026 tak 8.05 percent saalana</td></tr><tr><td>Formula</td><td>NSC dar 7.70 percent aur 0.35 percent adhik</td></tr><tr><td>Avadhi</td><td>7 saal</td></tr><tr><td>Nyuntam</td><td>Rs 1,000, phir Rs 1,000 ke gunank me</td></tr></table>\n<h3>Yogyata</h3>\n<ul><li>Bharat me rehne wala vyakti is bond me nivesh kar sakta hai, niyamon ke anusar.</li><li>Adhiktam nivesh ki samanya seema nahi batayi jaati.</li><li>Paisa saat saal ke liye band rehta hai; varishth nagrikon ke liye seemit samay-purv nikaasi ke niyam hain.</li><li>Byaj taxable hai aur TDS ke niyam lagu ho sakte hain.</li></ul>\n<h3>Dastavej</h3>\n<ul><li>PAN card aur pehchan ka praman</li><li>Pate ka praman</li><li>Bank khate ki jaankari, byaj aur maturity ke liye</li><li>Nominee ki jaankari</li></ul>\n<h3>Kaise karein</h3>\n<ol><li>RBI Retail Direct portal ya adhikrit bank shakha se jaankari lein.</li><li>Form bhar kar KYC aur bank jaankari dein.</li><li>Rakam jama karke bond ki raseed ya holding statement sambhalein.</li><li>Har chhah mahine me nayi dar aur byaj credit jaanchein.</li></ol>\n<p><b>Dhyaan dein:</b> 8.05 percent dar sirf July-Dec 2026 ke liye thi. Agli dar NSC dar ke hisab se kam ya zyada ho sakti hai, isliye nivesh se pehle official site par check karein.</p>",
    "en": "<p>Floating Rate Savings Bonds, 2020 (Taxable) are seven-year bonds issued by the Government of India. Their special feature is that the interest rate is not fixed for the whole term. The rate is set 0.35 percent above the National Savings Certificate, or NSC, rate and is reset every six months on 1 January and 1 July. Interest is also paid half-yearly.</p>\n<h3>Key information</h3>\n<table class=\"info-table\"><tr><th>Point</th><th>Details</th></tr><tr><td>Interest rate</td><td>8.05 percent a year from 1 July to 31 Dec 2026</td></tr><tr><td>Formula</td><td>NSC rate of 7.70 percent plus 0.35 percent</td></tr><tr><td>Term</td><td>7 years</td></tr><tr><td>Minimum</td><td>Rs 1,000, then in multiples of Rs 1,000</td></tr></table>\n<h3>Eligibility</h3>\n<ul><li>A person resident in India can invest in this bond, as per the rules.</li><li>No general maximum investment limit is stated.</li><li>Money stays locked for seven years; limited early exit rules exist for senior citizens.</li><li>Interest is taxable and TDS rules can apply.</li></ul>\n<h3>Documents</h3>\n<ul><li>PAN card and identity proof</li><li>Address proof</li><li>Bank account details for interest and maturity credit</li><li>Nominee details</li></ul>\n<h3>How to apply</h3>\n<ol><li>Get details from the RBI Retail Direct portal or an authorised bank branch.</li><li>Fill the form and submit KYC and bank details.</li><li>Deposit the amount and keep the bond receipt or holding statement safe.</li><li>Check the new rate and interest credit every six months.</li></ol>\n<p><b>Please note:</b> The 8.05 percent rate applied only to July-Dec 2026. The next rate can go down or up with the NSC rate, so check the official website before investing.</p>"
  }
},
{
  "id": "pm-aasha-yojana",
  "category": "kisan",
  "column": "farmer",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "PM AASHA Yojana: Dalhan-Tilhan par MSP ka Suraksha Kavach",
    "en": "PM AASHA Scheme: MSP Price Protection for Pulses and Oilseeds"
  },
  "excerpt": {
    "hi": "Fasal ka bhaav MSP se neeche gire to PM AASHA ke tahat kharid ya keemat ke antar ka bhugtan mil sakta hai. Janiye kaun si faslein aur kaise registration karein.",
    "en": "When market prices fall below MSP, PM AASHA supports procurement or price-difference payment. See covered crops and how to register."
  },
  "tags": [
    "PM AASHA",
    "MSP",
    "dalhan",
    "tilhan",
    "NAFED",
    "kisan"
  ],
  "official": {
    "name": "Ministry of Agriculture and Farmers Welfare",
    "url": "https://agriwelfare.gov.in"
  },
  "body": {
    "hi": "<p>Pradhan Mantri Annadata Aay Sanrakshan Abhiyan, yaani PM AASHA, 2018 me shuru hua keemat-suraksha ka bada dhancha hai. Iska maksad saaf hai: jab bazaar me dalhan, tilhan ya khopra ka bhaav ghoshit Minimum Support Price (MSP) se neeche chala jaye, to kisan ko majboori me sasti fasal na bechni pade. Iske chaar hisse hain: Price Support Scheme (PSS) me sarkari agency MSP par kharid karti hai, Price Deficiency Payment Scheme (PDPS) me kharid ke bina keemat ka antar seedha khate me aata hai, Market Intervention Scheme (MIS) jaldi kharab hone wali bagwani upaj ke liye hai, aur Price Stabilization Fund upbhoktaon ke liye bhandar rakhta hai. Kharid aam taur par NAFED aur NCCF jaisi kendriya agencies rajya sarkar ke anurodh par karti hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Shuruaat</th><td>September 2018</td></tr><tr><th>Faslein</th><td>Suchit dalhan, tilhan aur khopra</td></tr><tr><th>PDPS bhugtan</th><td>MSP aur bazaar bhaav ka antar, MSP ke 15% tak</td></tr><tr><th>Kharid agency</th><td>NAFED, NCCF aadi</td></tr><tr><th>Bhugtan</th><td>Seedha kisan ke bank khate me</td></tr></table><h3>Yogyata</h3><ul><li>Kisan pehle se registered ho aur zameen ka record sahi ho</li><li>Fasal us season ke liye suchit ho aur Fair Average Quality ki ho</li><li>Kharid usi rajya me ghoshit ho jahan fasal bechi ja rahi hai</li><li>PDPS me bikri suchit mandi me pardarshi nilami se ho</li></ul><h3>Zaroori dastavej</h3><ul><li>Aadhaar card</li><li>Zameen ka record (khatauni)</li><li>Bank passbook, khata Aadhaar se juda ho</li><li>Mobile number</li><li>Fasal aur bovaai se judi jaankari, jahan maangi jaye</li></ul><h3>Kaise karein</h3><ol><li>Season shuru hone se pehle NAFED ke e-Samridhi ya NCCF ke e-Samyukti portal par, ya najdeeki kharid kendra par registration karein</li><li>Apne rajya me us fasal ki kharid ghoshit hui hai ya nahi, yeh jila krishi karyalaya se confirm karein</li><li>Fasal saaf-suthri karke ghoshit kendra ya mandi me tay samay par le jayein</li><li>Quality jaanch ke baad tol aur rasid sambhal kar rakhein</li><li>Bhugtan bank khate me aane par SMS aur passbook se milan karein</li></ol><h3>Dhyaan dein</h3><p>Har season har rajya me har fasal ki kharid nahi hoti; yeh rajya ke anurodh aur kendra ki manjuri par nirbhar hai. Tur, urad aur masur ke liye vishesh vyavastha ki ghoshna samay-samay par hoti hai, isliye registration se pehle apne jile ki taja ghoshna zaroor dekhein. Kisi bicholiye ko registration ke naam par paise na dein.</p>",
    "en": "<p>The Pradhan Mantri Annadata Aay Sanrakshan Abhiyan, or PM AASHA, launched in 2018, is the government's main price-support framework. Its purpose is simple: when market prices of pulses, oilseeds or copra fall below the announced Minimum Support Price (MSP), farmers should not be forced into distress sales. It has four components. Under the Price Support Scheme (PSS), agencies procure at MSP. Under the Price Deficiency Payment Scheme (PDPS), the price difference is paid directly without physical procurement. The Market Intervention Scheme (MIS) covers perishable horticultural produce, and the Price Stabilization Fund maintains buffer stocks for consumers. Procurement is usually done by central agencies such as NAFED and NCCF at the request of state governments.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Launched</th><td>September 2018</td></tr><tr><th>Crops</th><td>Notified pulses, oilseeds and copra</td></tr><tr><th>PDPS payment</th><td>Difference between MSP and market price, up to 15% of MSP</td></tr><tr><th>Agencies</th><td>NAFED, NCCF and others</td></tr><tr><th>Payment</th><td>Directly into the farmer's bank account</td></tr></table><h3>Eligibility</h3><ul><li>Farmer must be pre-registered with valid land records</li><li>Crop must be notified for that season and of Fair Average Quality</li><li>Procurement must be announced in the state of sale</li><li>Under PDPS, sale must happen through transparent auction in a notified market yard</li></ul><h3>Documents needed</h3><ul><li>Aadhaar card</li><li>Land record</li><li>Bank passbook with Aadhaar-linked account</li><li>Mobile number</li><li>Crop and sowing details where asked</li></ul><h3>How to apply</h3><ol><li>Register before the season on NAFED's e-Samridhi or NCCF's e-Samyukti portal, or at the nearest procurement centre</li><li>Confirm with the district agriculture office whether procurement for your crop is announced in your state</li><li>Take cleaned produce to the notified centre or mandi within the stipulated period</li><li>Keep the weighment and quality receipt safely</li><li>Match the bank credit with SMS and passbook entries</li></ol><h3>Please note</h3><p>Procurement is not automatic for every crop in every state each season; it depends on the state's request and central approval. Special arrangements for tur, urad and masur are announced from time to time, so check your district's latest notification before registering. Never pay any middleman for registration.</p>"
  }
},
{
  "id": "rashtriya-krishi-vikas-yojana",
  "category": "kisan",
  "column": "farmer",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Rashtriya Krishi Vikas Yojana (RKVY): Rajya ke Project se Kisan ko Laabh Kaise Mile",
    "en": "Rashtriya Krishi Vikas Yojana (RKVY): How Farmers Benefit Through State Projects"
  },
  "excerpt": {
    "hi": "RKVY me kisan ko kendra se seedha paisa nahi milta; rajya sarkar project banati hai. Samjhiye iska paisa kahan lagta hai aur laabh kahan se milega.",
    "en": "RKVY does not pay farmers directly from the Centre; states design projects. Understand where the money goes and how to access benefits."
  },
  "tags": [
    "RKVY",
    "PM-RKVY",
    "krishi vikas",
    "rajya yojana",
    "kisan"
  ],
  "official": {
    "name": "RKVY Portal, Department of Agriculture and Farmers Welfare",
    "url": "https://rkvy.nic.in"
  },
  "body": {
    "hi": "<p>Rashtriya Krishi Vikas Yojana 2007 me shuru hui thi aur ab Pradhan Mantri RKVY ke roop me kai krishi karyakramon ko ek chhat ke neeche laati hai, jaise mitti swasthya, varsha-aadharit kshetra vikas, paramparagat kheti, krishi yantrikaran aur Per Drop More Crop. Is yojana ki khaasiyat yeh hai ki kendra rajyon ko paisa aur azaadi deta hai ki ve apni mitti, jalvayu aur zaroorat ke hisaab se project chunein. Aam rajyon me kharch ka anupaat kendra aur rajya ke beech 60:40 rehta hai, poorvottar aur Himalayi rajyon me 90:10, aur kendra shasit pradeshon me kendra poora kharch uthata hai. Isi liye ek rajya me jo suvidha milti hai, dusre rajya me usi naam se mile, yeh zaroori nahi.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Shuruaat</th><td>2007</td></tr><tr><th>Prakriti</th><td>Kendra-prayojit yojana, rajya project banate hain</td></tr><tr><th>Kharch anupaat</th><td>60:40 aam rajya, 90:10 poorvottar/Himalayi rajya</td></tr><tr><th>Mukhya kshetra</th><td>Mitti, sinchai, jaivik kheti, yantra, fasal vividhikaran</td></tr><tr><th>Seedha cash</th><td>Kisan ko kendra se seedha bhugtan nahi</td></tr></table><h3>Yogyata</h3><ul><li>Laabh rajya ke approved project ke hisaab se milta hai</li><li>Kisan, samooh, FPO ya agri-startup apne rajya ki sharton par shamil ho sakte hain</li><li>Agri-startup ghatak me naye vichaar aur project report zaroori hoti hai</li><li>Har ghatak ki yogyata alag hai, isliye rajya ki ghoshna padhein</li></ul><h3>Zaroori dastavej</h3><ul><li>Aadhaar aur bank vivaran</li><li>Zameen ya samooh se juda record, jahan laagu ho</li><li>Project prastaav ya DPR, startup/FPO ke liye</li><li>Rajya vibhaag dwara maange gaye anya dastavej</li></ul><h3>Kaise karein</h3><ol><li>Pehle apne rajya ke krishi vibhaag ki website ya jila krishi karyalaya se pata karein ki is saal kaun se project chal rahe hain</li><li>Apni zaroorat se milta ghatak chunein, jaise yantra, sinchai ya jaivik kheti</li><li>Block ya jila star par aavedan ki antim tithi aur form ki jaankari lein</li><li>Form ke saath maange gaye dastavej jama karke rasid lein</li><li>Chayan soochi aur subsidy ki sthiti rajya portal par dekhte rahein</li></ol><h3>Dhyaan dein</h3><p>RKVY portal rajyon ke project ki nigrani ke liye hai, kisan ke vyaktigat aavedan ke liye nahi. Koi vyakti kendra se RKVY ka paisa dilane ke naam par fees maange to savdhaan rahein. Apne rajya ki yojana, rakam aur antim tithi hi asal jaankari hai, kyunki yeh rajya ke hisaab se badalti hai.</p>",
    "en": "<p>The Rashtriya Krishi Vikas Yojana began in 2007 and now, as PM-RKVY, brings several agriculture programmes under one umbrella, including soil health, rainfed area development, organic farming, farm mechanisation and Per Drop More Crop. Its special feature is that the Centre gives states both funds and freedom to choose projects suited to their soil, climate and priorities. In general states the cost is shared 60:40 between Centre and state, 90:10 in North Eastern and Himalayan states, and fully by the Centre in Union Territories. That is why a facility available in one state may not exist under the same name in another.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Launched</th><td>2007</td></tr><tr><th>Nature</th><td>Centrally sponsored; states design projects</td></tr><tr><th>Cost sharing</th><td>60:40 general states, 90:10 NE/Himalayan states</td></tr><tr><th>Focus areas</th><td>Soil, irrigation, organic farming, machinery, crop diversification</td></tr><tr><th>Direct cash</th><td>No direct payment from Centre to farmer</td></tr></table><h3>Eligibility</h3><ul><li>Benefits depend on the state's approved projects</li><li>Farmers, groups, FPOs or agri-startups may join as per state conditions</li><li>The agri-startup component needs a new idea and project report</li><li>Each component has separate eligibility, so read the state notification</li></ul><h3>Documents needed</h3><ul><li>Aadhaar and bank details</li><li>Land or group records where applicable</li><li>Project proposal or DPR for startups/FPOs</li><li>Other documents asked by the state department</li></ul><h3>How to apply</h3><ol><li>First check your state agriculture department website or district agriculture office for projects running this year</li><li>Choose the component matching your need, such as machinery, irrigation or organic farming</li><li>Get the application form and last date at block or district level</li><li>Submit documents and keep the receipt</li><li>Track selection lists and subsidy status on the state portal</li></ol><h3>Please note</h3><p>The RKVY portal monitors state projects; it is not for individual farmer applications. Beware of anyone charging a fee to get RKVY money from the Centre. Your state's scheme, amount and last date are the real information, because they vary by state.</p>"
  }
},
{
  "id": "krishi-yantra-subsidy-smam",
  "category": "kisan",
  "column": "farmer",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Krishi Yantra Subsidy (SMAM): Tractor aur Machine par 40-50% Tak Anudan",
    "en": "Farm Machinery Subsidy (SMAM): 40-50% Assistance on Tractors and Implements"
  },
  "excerpt": {
    "hi": "Chhote, SC/ST aur mahila kisanon ko machine ki keemat par 50% tak, anya kisanon ko 40% tak subsidy mil sakti hai. Aavedan ka sahi tarika janiye.",
    "en": "Small, SC/ST and women farmers may get up to 50% subsidy on machinery, others up to 40%. Learn the correct application route."
  },
  "tags": [
    "SMAM",
    "krishi yantra",
    "tractor subsidy",
    "machine anudan",
    "agrimachinery"
  ],
  "official": {
    "name": "DBT Agri Machinery Portal",
    "url": "https://agrimachinery.nic.in"
  },
  "body": {
    "hi": "<p>Sub-Mission on Agricultural Mechanization, yaani SMAM, kisanon ko tractor, power tiller, bovaai machine, harvester aur anya krishi yantra kharidne me madad karta hai. Ab yeh PM-RKVY ke ghatak ke roop me chalta hai, lekin aavedan ka mukhya portal agrimachinery.nic.in hi hai. Vyaktigat kharid par chhote aur seemant kisan, SC/ST kisan, mahila kisan aur poorvottar/Himalayi kshetra ke kisanon ko machine ki keemat ka 50% tak, jabki anya kisanon ko 40% tak anudan mil sakta hai. Dhyaan rahe, pratishat ke saath har machine ke liye adhiktam seema bhi tay hai; jo rakam kam hogi, wahi milegi. Samooh, FPO aur panchayat ke liye Custom Hiring Centre aur Farm Machinery Bank par alag, badi sahayata ka pravdhaan hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Subsidy dar</th><td>50% vishesh varg, 40% anya kisan</td></tr><tr><th>Seema</th><td>Har machine ke liye adhiktam rakam tay</td></tr><tr><th>Portal</th><td>agrimachinery.nic.in (DBT Agri Machinery)</td></tr><tr><th>Chayan</th><td>Lakshya aur budget ke hisaab se, kai rajyon me lottery</td></tr><tr><th>Bhugtan</th><td>DBT se bank khate me</td></tr></table><h3>Yogyata</h3><ul><li>Aavedak kisan ho aur uske naam zameen ka record ho, rajya ke niyam anusaar</li><li>Machine suchit model ho aur adhikrit dealer se kharidi jaye</li><li>Pehle manjuri, phir kharid ka niyam kai rajyon me laagu hai</li><li>Ek kisan ko ek machine par ek baar hi laabh, niyamon ke anusaar</li></ul><h3>Zaroori dastavej</h3><ul><li>Aadhaar card</li><li>Zameen ka record</li><li>Bank passbook</li><li>Jaati praman patra, SC/ST varg ke liye</li><li>Machine ka quotation aur dealer vivaran</li></ul><h3>Kaise karein</h3><ol><li>agrimachinery.nic.in par kisan ke roop me registration karein</li><li>Apne rajya me aavedan khula hai ya nahi aur lakshya kitna hai, yeh dekhein</li><li>Machine aur model chun kar online aavedan karein</li><li>Chayan ya manjuri patra milne ke baad hi machine kharidein</li><li>Bill, photo aur jaanch ke baad subsidy DBT se khate me aati hai</li></ol><h3>Dhyaan dein</h3><p>Subsidy ki rakam machine, model aur rajya ke hisaab se badal sakti hai, isliye kharid se pehle jila krishi karyalaya se vartaman seema confirm karein. Manjuri se pehle kharidi gayi machine par aksar anudan nahi milta. Koi 'PM Kisan Tractor Yojana' ke naam par badi rakam ka vaada kare to pehle official portal par jaanch karein.</p>",
    "en": "<p>The Sub-Mission on Agricultural Mechanization, or SMAM, helps farmers buy tractors, power tillers, seed drills, harvesters and other farm implements. It now works as a component of PM-RKVY, but applications mainly run through agrimachinery.nic.in. For individual purchase, small and marginal farmers, SC/ST farmers, women farmers and farmers of North Eastern and Himalayan regions may get up to 50% of the machine cost, while other farmers may get up to 40%. Along with the percentage, a maximum ceiling is fixed for each machine; whichever amount is lower is paid. Groups, FPOs and panchayats have separate, larger support for Custom Hiring Centres and Farm Machinery Banks.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Subsidy rate</th><td>50% special categories, 40% other farmers</td></tr><tr><th>Ceiling</th><td>Maximum amount fixed per machine</td></tr><tr><th>Portal</th><td>agrimachinery.nic.in (DBT Agri Machinery)</td></tr><tr><th>Selection</th><td>As per target and budget; lottery in many states</td></tr><tr><th>Payment</th><td>DBT into bank account</td></tr></table><h3>Eligibility</h3><ul><li>Applicant must be a farmer with land records as per state rules</li><li>Machine must be a listed model bought from an authorised dealer</li><li>Approval first, purchase later rule applies in many states</li><li>One benefit per machine per farmer as per rules</li></ul><h3>Documents needed</h3><ul><li>Aadhaar card</li><li>Land record</li><li>Bank passbook</li><li>Caste certificate for SC/ST category</li><li>Machine quotation and dealer details</li></ul><h3>How to apply</h3><ol><li>Register as a farmer on agrimachinery.nic.in</li><li>Check whether applications are open in your state and what the target is</li><li>Select machine and model and apply online</li><li>Buy the machine only after selection or approval letter</li><li>After bill, photo and verification, subsidy reaches the account by DBT</li></ol><h3>Please note</h3><p>Subsidy amounts vary by machine, model and state, so confirm the current ceiling with the district agriculture office before buying. Machines bought before approval often do not get assistance. If anyone promises a large amount in the name of a 'PM Kisan Tractor Yojana', verify it on the official portal first.</p>"
  }
},
{
  "id": "pmfme-khadya-prasanskaran-yojana",
  "category": "kisan",
  "column": "farmer",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "PMFME Yojana: Khadya Prasanskaran Unit par 35% Subsidy, 10 Lakh Tak",
    "en": "PMFME Scheme: 35% Subsidy up to Rs 10 Lakh for Food Processing Units"
  },
  "excerpt": {
    "hi": "Achaar, masala, aata, tel ya anya khadya unit lagana hai to PMFME me credit-linked subsidy mil sakti hai. Shartein aur aavedan samjhiye.",
    "en": "Planning a pickle, spice, flour or oil unit? PMFME offers credit-linked subsidy. Understand conditions and application steps."
  },
  "tags": [
    "PMFME",
    "food processing",
    "khadya prasanskaran",
    "ODOP",
    "subsidy"
  ],
  "official": {
    "name": "Ministry of Food Processing Industries",
    "url": "https://mofpi.gov.in/schemes/pmfme"
  },
  "body": {
    "hi": "<p>Pradhan Mantri Formalisation of Micro Food Processing Enterprises, yaani PMFME, June 2020 me Khadya Prasanskaran Udyog Mantralaya dwara shuru ki gayi. Iska maksad chhoti aur asangathit khadya ikaiyon ko aupcharik banana, unhe bank loan, training aur bazaar se jodna hai. Vyaktigat ya samooh ikai ke liye eligible project cost par 35% credit-linked capital subsidy milti hai, adhiktam 10 lakh rupaye prati ikai. Isme plant-machinery aur takneeki civil kaam shamil hai, lekin zameen ki keemat shamil nahi. Labharthi ko kam se kam 10% apna yogdaan dena hota hai aur baaki rakam bank loan se aati hai. Yojana One District One Product (ODOP) drishti par chalti hai, taaki jile ke khaas utpaad ko badhava mile.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Subsidy</th><td>35% eligible cost, adhiktam 10 lakh prati ikai</td></tr><tr><th>Apna yogdaan</th><td>Kam se kam 10%</td></tr><tr><th>Sajha suvidha</th><td>35%, adhiktam 3 crore tak, samooh/FPO ke liye</td></tr><tr><th>SHG seed capital</th><td>40,000 prati sadasya, adhiktam 4 lakh prati SHG</td></tr><tr><th>Mantralaya</th><td>Khadya Prasanskaran Udyog Mantralaya</td></tr></table><h3>Yogyata</h3><ul><li>Maujuda ya nayi micro khadya prasanskaran ikai ho</li><li>Project bank loan ke yogya ho aur DPR sahi bana ho</li><li>Zameen apni ya kiraye/lease par ho, kagaz saaf hon</li><li>FSSAI aur anya panjikaran ki shartein poori karni hongi</li></ul><h3>Zaroori dastavej</h3><ul><li>Aadhaar, PAN aur bank vivaran</li><li>Project report (DPR) aur machinery quotation</li><li>Zameen/kiraya samjhauta ke kagaz</li><li>Udyam panjikaran, jahan laagu ho</li><li>Photo aur pata praman</li></ul><h3>Kaise karein</h3><ol><li>Apne jile ke ODOP utpaad aur PMFME ki vartaman sthiti jila sansadhan vyakti (DRP) se confirm karein</li><li>Online MIS portal par aavedan aur DPR jama karein</li><li>Jila star ki jaanch ke baad aavedan bank ko bheja jata hai</li><li>Bank loan manjur kare to apna yogdaan jama karke unit sthapit karein</li><li>Jaanch ke baad subsidy loan khate me samaayojit hoti hai</li></ol><h3>Dhyaan dein</h3><p>Yeh subsidy nakad haath me nahi milti; yeh bank loan se judi hai, isliye loan ki manjuri sabse badi shart hai. Yojana ki avadhi aur aavedan ki sthiti samay-samay par badalti hai, isliye DPR par kharch karne se pehle rajya nodal agency ya DRP se confirm karein ki aavedan khule hain ya nahi.</p>",
    "en": "<p>The Pradhan Mantri Formalisation of Micro Food Processing Enterprises, or PMFME, was launched in June 2020 by the Ministry of Food Processing Industries. It aims to formalise small, unorganised food units and connect them with bank credit, training and markets. Individual or group units can get 35% credit-linked capital subsidy on eligible project cost, up to Rs 10 lakh per unit. Plant, machinery and technical civil work are included, but land cost is not. The beneficiary must contribute at least 10% and the balance comes as a bank loan. The scheme follows the One District One Product (ODOP) approach to promote each district's special product.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Subsidy</th><td>35% of eligible cost, up to Rs 10 lakh per unit</td></tr><tr><th>Own contribution</th><td>Minimum 10%</td></tr><tr><th>Common infrastructure</th><td>35%, up to Rs 3 crore for groups/FPOs</td></tr><tr><th>SHG seed capital</th><td>Rs 40,000 per member, up to Rs 4 lakh per SHG</td></tr><tr><th>Ministry</th><td>Ministry of Food Processing Industries</td></tr></table><h3>Eligibility</h3><ul><li>Existing or new micro food processing unit</li><li>Project must be bankable with a sound DPR</li><li>Land owned or on rent/lease with clear papers</li><li>FSSAI and other registration conditions must be met</li></ul><h3>Documents needed</h3><ul><li>Aadhaar, PAN and bank details</li><li>Project report (DPR) and machinery quotations</li><li>Land or rent agreement papers</li><li>Udyam registration where applicable</li><li>Photo and address proof</li></ul><h3>How to apply</h3><ol><li>Confirm your district's ODOP product and current PMFME status with the District Resource Person (DRP)</li><li>Apply with DPR on the online MIS portal</li><li>After district scrutiny, the application goes to the bank</li><li>On loan sanction, deposit your contribution and set up the unit</li><li>After verification, subsidy is adjusted in the loan account</li></ol><h3>Please note</h3><p>This subsidy is not paid in cash; it is linked to a bank loan, so loan sanction is the key condition. The scheme period and application status change from time to time, so before spending on a DPR, confirm with the state nodal agency or DRP whether applications are open.</p>"
  }
},
{
  "id": "madhumakkhi-palan-honey-mission",
  "category": "kisan",
  "column": "farmer",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Madhumakkhi Palan: Honey Mission me 50-75% Tak Sahayata, Registration Kaise Karein",
    "en": "Beekeeping: 50-75% Assistance under Honey Mission and How to Register"
  },
  "excerpt": {
    "hi": "Shahad ke saath fasal ki paidavaar bhi badh sakti hai. National Beekeeping and Honey Mission ki sahayata dar aur Madhukranti registration janiye.",
    "en": "Honey plus better crop pollination. Know assistance rates under the National Beekeeping and Honey Mission and Madhukranti registration."
  },
  "tags": [
    "madhumakkhi palan",
    "honey mission",
    "NBHM",
    "shahad",
    "Madhukranti"
  ],
  "official": {
    "name": "National Bee Board",
    "url": "https://nbb.gov.in"
  },
  "body": {
    "hi": "<p>National Beekeeping and Honey Mission (NBHM) Krishi Mantralaya ki kendriya yojana hai, jise National Bee Board chalata hai. Iska uddeshya vaigyanik madhumakkhi palan, shudh shahad utpaadan aur paragan se fasal paidavaar badhana hai. Project aadharit sahayata me vyaktigat labharthi, society, firm ya company ko aam rajyon me 50%, jabki SHG, sahkari samiti, FPO jaise samoohon ko 75% tak sahayata ka pravdhaan hai. Poorvottar aur Himalayi rajyon me yeh dar 90% tak hai. Kisan ke apne bee box aur colony ke liye aksar rajya bagwani mission (MIDH) ke tahat alag sahayata milti hai, jiski dar aur seema rajya ke hisaab se hoti hai. Isliye pehle yeh tay karein ki aap vyaktigat palak hain ya samooh project lagana chahte hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Vyaktigat sahayata</th><td>50% (aam rajya, project aadhar par)</td></tr><tr><th>Samooh/FPO/SHG</th><td>75% tak</td></tr><tr><th>Poorvottar/Himalayi rajya</th><td>90% tak</td></tr><tr><th>Nodal agency</th><td>National Bee Board</td></tr><tr><th>Registration</th><td>Madhukranti portal</td></tr></table><h3>Yogyata</h3><ul><li>Vyaktigat palak, SHG, FPO, sahkari samiti ya firm aavedan kar sakte hain</li><li>Training lena laabhdayak aur kai jagah zaroori hota hai</li><li>Apiary ke liye upyukt jagah aur phoolon wala kshetra ho</li><li>Samooh project ke liye panjikaran aur prastaav zaroori hai</li></ul><h3>Zaroori dastavej</h3><ul><li>Aadhaar aur bank vivaran</li><li>Training praman patra, yadi ho</li><li>Samooh/FPO panjikaran kagaz, jahan laagu ho</li><li>Project prastaav aur lagat anumaan</li><li>Zameen ya jagah se juda kagaz</li></ul><h3>Kaise karein</h3><ol><li>Madhukranti portal par palak ke roop me registration karein</li><li>Najdeeki KVK ya jila bagwani karyalaya se training ki jaankari lein</li><li>Vyaktigat box ke liye rajya bagwani mission ki yojana aur dar confirm karein</li><li>Samooh project ho to prastaav jila/rajya samiti ke maadhyam se National Bee Board tak bheja jata hai</li><li>Manjuri ke baad hi kharid aur sthapna karein, bill sambhal kar rakhein</li></ol><h3>Dhyaan dein</h3><p>Sahayata ki dar project ke prakar aur rajya ke hisaab se badalti hai; keval pratishat dekh kar bada kharch na karein. Shahad bechne ke liye shuddhata, packing aur FSSAI se judi shartein bhi samajh lein. Yojana ki vartaman avadhi aur naye prastaav ki sthiti National Bee Board ya rajya bagwani vibhaag se confirm karein.</p>",
    "en": "<p>The National Beekeeping and Honey Mission (NBHM) is a central scheme of the Agriculture Ministry, implemented by the National Bee Board. It promotes scientific beekeeping, quality honey production and higher crop yields through pollination. Under project-based assistance, individuals, societies, firms or companies in general states may get 50%, while groups such as SHGs, cooperatives and FPOs may get up to 75%. In North Eastern and Himalayan states the rate goes up to 90%. For a farmer's own bee boxes and colonies, support often comes through the state horticulture mission (MIDH), with rates and limits varying by state. So first decide whether you are an individual beekeeper or planning a group project.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Individual assistance</th><td>50% (general states, project based)</td></tr><tr><th>Groups/FPOs/SHGs</th><td>Up to 75%</td></tr><tr><th>NE/Himalayan states</th><td>Up to 90%</td></tr><tr><th>Nodal agency</th><td>National Bee Board</td></tr><tr><th>Registration</th><td>Madhukranti portal</td></tr></table><h3>Eligibility</h3><ul><li>Individual beekeepers, SHGs, FPOs, cooperatives or firms may apply</li><li>Training is useful and required in many places</li><li>Suitable apiary site with flowering area</li><li>Group projects need registration and a proposal</li></ul><h3>Documents needed</h3><ul><li>Aadhaar and bank details</li><li>Training certificate, if any</li><li>Group/FPO registration papers where applicable</li><li>Project proposal and cost estimate</li><li>Land or site related papers</li></ul><h3>How to apply</h3><ol><li>Register as a beekeeper on the Madhukranti portal</li><li>Ask the nearest KVK or district horticulture office about training</li><li>For individual boxes, confirm the state horticulture mission scheme and rate</li><li>Group proposals go through district/state committees to the National Bee Board</li><li>Purchase and install only after approval, and keep bills safely</li></ol><h3>Please note</h3><p>Assistance rates vary by project type and state; do not spend heavily just by looking at percentages. Also understand purity, packing and FSSAI conditions for selling honey. Confirm the mission's current period and status of new proposals with the National Bee Board or state horticulture department.</p>"
  }
},
{
  "id": "pm-kisan-maandhan-yojana",
  "category": "kisan",
  "column": "farmer",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "PM Kisan Maandhan Yojana: 55-200 Rupaye Mahina Jama, 60 Saal ke Baad 3,000 Pension",
    "en": "PM Kisan Maandhan Yojana: Pay Rs 55-200 Monthly, Get Rs 3,000 Pension after 60"
  },
  "excerpt": {
    "hi": "18-40 saal ke chhote-seemant kisan ke liye swaichhik pension yojana. Anshdaan, yogyata aur CSC se namankan ka tarika janiye.",
    "en": "Voluntary pension scheme for small and marginal farmers aged 18-40. Know contribution, eligibility and CSC enrolment."
  },
  "tags": [
    "PM Kisan Maandhan",
    "kisan pension",
    "PM-KMY",
    "maandhan"
  ],
  "official": {
    "name": "Maandhan Portal",
    "url": "https://maandhan.in"
  },
  "body": {
    "hi": "<p>Pradhan Mantri Kisan Maan-Dhan Yojana chhote aur seemant kisanon ke budhape ke liye swaichhik aur anshdaan-aadharit pension yojana hai, jo 9 August 2019 se laagu hai. Isme 18 se 40 saal ki umar me judne wala kisan har mahine chhoti rakam jama karta hai aur kendra sarkar utni hi rakam apni ore se jodti hai. 60 saal poore hone par kisan ko kam se kam 3,000 rupaye mahina pension milti hai. Kisan ki mrityu ke baad jeevan saathi ko uski aadhi, yaani 1,500 rupaye mahina, parivaar pension ka pravdhaan hai. Pension fund ka prabandhan LIC karta hai. Jitni kam umar me judenge, mahina anshdaan utna kam hoga, isliye yuva kisan ke liye yeh khaas upyogi hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Pension</th><td>60 saal ke baad 3,000 rupaye mahina</td></tr><tr><th>Parivaar pension</th><td>Jeevan saathi ko 1,500 rupaye mahina</td></tr><tr><th>Anshdaan</th><td>55 se 200 rupaye mahina, umar ke hisaab se</td></tr><tr><th>Sarkar ka yogdaan</th><td>Kisan ke barabar rakam</td></tr><tr><th>Fund prabandhak</th><td>LIC</td></tr></table><h3>Yogyata</h3><ul><li>Umar 18 se 40 saal ke beech ho</li><li>Kheti yogya zameen 2 hectare tak ho</li><li>Naam rajya ke bhu-abhilekh me darj ho, niyamon ke anusaar</li><li>NPS, EPFO, ESIC, aaykar daata ya sarkari karmchari jaise bahar rakhe vargon me na ho</li></ul><h3>Zaroori dastavej</h3><ul><li>Aadhaar card</li><li>Bank passbook ya khata vivaran</li><li>Mobile number</li><li>Zameen se juda record, maange jaane par</li></ul><h3>Kaise karein</h3><ol><li>Najdeeki Common Service Centre (CSC) jayein, namankan muft hai</li><li>Aadhaar aur bank vivaran dekar umar ke hisaab se anshdaan jaanein</li><li>Auto-debit ki sahmati dein taaki har mahine rakam kat-ti rahe</li><li>Maandhan card aur rasid sambhal kar rakhein</li><li>Bank khata badle to CSC ya portal par vivaran turant update karein</li></ol><h3>Dhyaan dein</h3><p>Yeh pension rakam tay hai aur mehangai ke saath apne aap nahi badhti, isliye ise budhape ki ek sahayata samjhein, poori aay ka vikalp nahi. Anshdaan beech me rukne par niyamon ke hisaab se asar pad sakta hai, isliye judne se pehle CSC par bahar nikalne aur mrityu ki sthiti ke niyam bhi pooch lein.</p>",
    "en": "<p>The Pradhan Mantri Kisan Maan-Dhan Yojana is a voluntary, contributory old-age pension scheme for small and marginal farmers, effective from 9 August 2019. A farmer joining between 18 and 40 years pays a small monthly amount and the Central Government contributes an equal amount. On attaining 60 years, the farmer receives a minimum pension of Rs 3,000 per month. After the pensioner's death, the spouse is entitled to half of it, that is Rs 1,500 per month as family pension. LIC manages the pension fund. The younger you join, the lower the monthly contribution, which makes it especially useful for young farmers.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Pension</th><td>Rs 3,000 per month after age 60</td></tr><tr><th>Family pension</th><td>Rs 1,500 per month to spouse</td></tr><tr><th>Contribution</th><td>Rs 55 to Rs 200 per month by entry age</td></tr><tr><th>Government share</th><td>Equal to farmer's contribution</td></tr><tr><th>Fund manager</th><td>LIC</td></tr></table><h3>Eligibility</h3><ul><li>Age between 18 and 40 years</li><li>Cultivable land up to 2 hectares</li><li>Name in state land records as per rules</li><li>Not in excluded categories such as NPS, EPFO, ESIC, income-tax payer or government employee</li></ul><h3>Documents needed</h3><ul><li>Aadhaar card</li><li>Bank passbook or account details</li><li>Mobile number</li><li>Land record if asked</li></ul><h3>How to apply</h3><ol><li>Visit the nearest Common Service Centre (CSC); enrolment is free</li><li>Give Aadhaar and bank details and know contribution by your age</li><li>Give auto-debit consent so the amount is deducted monthly</li><li>Keep the Maandhan card and receipt safely</li><li>Update details at CSC or portal if your bank account changes</li></ol><h3>Please note</h3><p>The pension amount is fixed and does not rise automatically with inflation, so treat it as one support in old age, not a full income replacement. Stopping contributions midway can affect benefits as per rules, so ask at the CSC about exit and death-related provisions before joining.</p>"
  }
},
{
  "id": "kisan-fpo-gathan-yojana",
  "category": "kisan",
  "column": "farmer",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Kisan FPO Gathan Yojana: Samooh Banakar Behtar Daam aur Loan ki Suvidha",
    "en": "Farmer FPO Formation Scheme: Better Prices and Credit through Collective Strength"
  },
  "excerpt": {
    "hi": "10,000 FPO yojana me equity grant, management sahayata aur credit guarantee ka pravdhaan hai. Samjhiye FPO kaise banta hai aur vartaman sthiti kya hai.",
    "en": "The 10,000 FPO scheme provides equity grant, management support and credit guarantee. Understand how an FPO is formed and the current status."
  },
  "tags": [
    "FPO",
    "kisan samooh",
    "SFAC",
    "equity grant",
    "credit guarantee"
  ],
  "official": {
    "name": "Small Farmers' Agribusiness Consortium (SFAC)",
    "url": "https://sfacindia.com"
  },
  "body": {
    "hi": "<p>Farmer Producer Organisation, yaani FPO, kisanon ki apni company ya sahkari sanstha hoti hai. Akele kisan ko beej-khaad mehenga milta hai aur upaj sasti bikti hai, lekin samooh me kharid-bikri, grading, packing aur transport ka kharch bat jata hai aur saude ki taakat badhti hai. Kendriya yojana '10,000 FPO ka gathan aur protsahan' 29 February 2020 ko shuru hui. Isme har naye FPO ko paanch saal tak handholding, teen saal me management kharch ke liye 18 lakh rupaye tak sahayata, prati kisan sadasya 2,000 rupaye tak matching equity grant (adhiktam 15 lakh prati FPO) aur 2 crore rupaye tak ke project loan par credit guarantee ka pravdhaan hai. SFAC, NABARD aur NCDC iski mukhya karyanvayan agencies hain.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Shuruaat</th><td>29 February 2020</td></tr><tr><th>Management sahayata</th><td>18 lakh tak, 3 saal me</td></tr><tr><th>Equity grant</th><td>2,000 prati sadasya, adhiktam 15 lakh prati FPO</td></tr><tr><th>Credit guarantee</th><td>2 crore tak ke project loan par</td></tr><tr><th>Agencies</th><td>SFAC, NABARD, NCDC aadi</td></tr></table><h3>Yogyata</h3><ul><li>Kisan samooh FPO ke roop me panjikrit ho</li><li>Sadasya kisan hon aur share poonji jama karein</li><li>Board me kam se kam ek mahila sadasya ka pravdhaan hai</li><li>Vyavsay yojana aur hisaab-kitaab pardarshi ho</li></ul><h3>Zaroori dastavej</h3><ul><li>Sadasyon ke Aadhaar aur bank vivaran</li><li>Zameen se juda vivaran</li><li>FPO panjikaran kagaz</li><li>Share poonji ka record</li><li>Vyavsay yojana</li></ul><h3>Kaise karein</h3><ol><li>Apne kshetra ki karyanvayan agency ya jila krishi karyalaya se sampark karein</li><li>Pehle confirm karein ki naye FPO is yojana me liye ja rahe hain ya nahi</li><li>Samooh banakar Cluster Based Business Organisation ke margdarshan me panjikaran karein</li><li>Share poonji jama karke equity grant ke liye aavedan karein</li><li>Bank loan ke liye project report ke saath credit guarantee ki prakriya samjhein</li></ol><h3>Dhyaan dein</h3><p>10,000 FPO ka lakshya February 2025 me poora ho chuka hai aur bane hue FPO ko sahayata yojana avadhi tak jaari hai. Isliye naya samooh banane se pehle SFAC, NABARD ya jila karyalaya se confirm karein ki naye FPO liye ja rahe hain ya nahi. Equity grant aur guarantee FPO ko milti hai, kisi ek kisan ke khate me nahi.</p>",
    "en": "<p>A Farmer Producer Organisation, or FPO, is a company or cooperative owned by farmers themselves. A lone farmer buys inputs dear and sells produce cheap, but collective purchase and sale, grading, packing and transport share costs and increase bargaining power. The central scheme for formation and promotion of 10,000 FPOs was launched on 29 February 2020. Each new FPO gets handholding for five years, management-cost support up to Rs 18 lakh over three years, matching equity grant up to Rs 2,000 per farmer member (maximum Rs 15 lakh per FPO) and credit guarantee on project loans up to Rs 2 crore. SFAC, NABARD and NCDC are the main implementing agencies.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Launched</th><td>29 February 2020</td></tr><tr><th>Management support</th><td>Up to Rs 18 lakh over 3 years</td></tr><tr><th>Equity grant</th><td>Rs 2,000 per member, up to Rs 15 lakh per FPO</td></tr><tr><th>Credit guarantee</th><td>On project loan up to Rs 2 crore</td></tr><tr><th>Agencies</th><td>SFAC, NABARD, NCDC and others</td></tr></table><h3>Eligibility</h3><ul><li>Farmer group must be registered as an FPO</li><li>Members must be farmers who contribute share capital</li><li>At least one woman member on the Board as per provision</li><li>Transparent business plan and accounts</li></ul><h3>Documents needed</h3><ul><li>Members' Aadhaar and bank details</li><li>Land-related details</li><li>FPO registration papers</li><li>Share capital records</li><li>Business plan</li></ul><h3>How to apply</h3><ol><li>Contact the implementing agency for your area or district agriculture office</li><li>First confirm whether new FPOs are being taken up under the scheme</li><li>Form the group and register with guidance of the Cluster Based Business Organisation</li><li>Collect share capital and apply for equity grant</li><li>Understand credit guarantee process with project report for bank loan</li></ol><h3>Please note</h3><p>The target of 10,000 FPOs was achieved in February 2025 and support to formed FPOs continues for the scheme period. Before forming a new group, confirm with SFAC, NABARD or the district office whether new FPOs are being accepted. Equity grant and guarantee go to the FPO, not to any individual farmer's account.</p>"
  }
},
{
  "id": "beti-bachao-beti-padhao",
  "category": "mahila",
  "column": "women",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Beti Bachao Beti Padhao: Yojana ka Asli Maksad, Cash ka Vaada Kyun Galat Hai",
    "en": "Beti Bachao Beti Padhao: Real Purpose of the Scheme and Why Cash Promises Are False"
  },
  "excerpt": {
    "hi": "Yeh yojana beti ki suraksha aur shiksha ke liye jila star par chalti hai, vyaktigat cash ke liye nahi. Sahi jaankari aur madad ke number janiye.",
    "en": "This scheme works at district level for girls' protection and education, not for individual cash. Know correct facts and helpline numbers."
  },
  "tags": [
    "Beti Bachao Beti Padhao",
    "BBBP",
    "Mission Shakti",
    "beti shiksha"
  ],
  "official": {
    "name": "Ministry of Women and Child Development",
    "url": "https://wcd.gov.in"
  },
  "body": {
    "hi": "<p>Beti Bachao Beti Padhao 22 January 2015 ko Panipat, Haryana se shuru hui. Iska maksad girte bal ling anupaat ko rokna, ling-aadharit garbhpaat band karna aur beti ki suraksha, shiksha aur bhagidari badhana hai. Ab yeh Mission Shakti ke Sambal up-yojana ka hissa hai aur desh ke sabhi jilon me chalti hai. Isme kendra sarkar jila prashasan ko jagrukta, shiksha aur samnvay ke kaamon ke liye varshik rakam deti hai, jo jile ke janm ling anupaat ke hisaab se 20 lakh, 30 lakh ya 40 lakh rupaye tak hoti hai. Sabse zaroori baat: is yojana me kisi vyakti ya parivaar ko seedha cash, DBT ya form bharne par paisa dene ka koi pravdhaan nahi hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Shuruaat</th><td>22 January 2015, Panipat</td></tr><tr><th>Vartaman dhancha</th><td>Mission Shakti - Sambal</td></tr><tr><th>Jila sahayata</th><td>20-40 lakh varshik, ling anupaat ke hisaab se</td></tr><tr><th>Vyaktigat cash</th><td>Koi pravdhaan nahi</td></tr><tr><th>Helpline</th><td>Mahila 181, Childline 1098, Emergency 112</td></tr></table><h3>Yogyata</h3><ul><li>Yeh vyaktigat aavedan wali yojana nahi hai</li><li>Laabh jila star ke karyakramon se samudaay ko milta hai</li><li>Beti ki shiksha ke liye rajya ki chhatravritti aur anya yojanaen alag se dekhein</li><li>Sukanya Samriddhi jaisi bachat yojana isse alag hai</li></ul><h3>Zaroori dastavej</h3><ul><li>Is yojana ke liye koi form ya dastavej nahi chahiye</li><li>School pravesh ke liye janm praman patra upyogi hai</li><li>Chhatravritti ke liye us yojana ke dastavej alag hote hain</li></ul><h3>Kaise karein</h3><ol><li>Apne jile ke Mahila evam Bal Vikas karyalaya se sthaniya karyakramon ki jaankari lein</li><li>Beti ka janm panjikaran aur samay par teekakaran karayein</li><li>School me pravesh aur upasthiti par dhyaan dein, chhatravritti ki jaankari school se lein</li><li>Ling jaanch ya dabav ki shikayat ho to 181 ya 112 par sampark karein</li><li>Koi cash ke naam par form bharwaye to turant savdhaan ho jayein</li></ol><h3>Dhyaan dein</h3><p>Beti Bachao Beti Padhao ke naam par cash incentive ke farzi form aur website samay-samay par saamne aate rahe hain. Kisi ko fees, OTP ya bank vivaran na dein. Beti ke liye paisa jodna hai to Sukanya Samriddhi Yojana aur rajya ki beti-yojanaon ki jaankari bank, post office ya official website se alag se lein.</p>",
    "en": "<p>Beti Bachao Beti Padhao was launched on 22 January 2015 from Panipat, Haryana. It aims to stop the declining child sex ratio, prevent gender-biased sex-selective elimination and promote the survival, protection, education and participation of the girl child. It is now part of the Sambal sub-scheme of Mission Shakti and covers all districts of the country. The Centre gives district administrations annual funds for awareness, education and convergence activities, ranging from Rs 20 lakh to Rs 40 lakh depending on the district's sex ratio at birth. Most importantly, there is no provision for direct cash, DBT or money on filling a form to any individual or family under this scheme.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Launched</th><td>22 January 2015, Panipat</td></tr><tr><th>Current structure</th><td>Mission Shakti - Sambal</td></tr><tr><th>District support</th><td>Rs 20-40 lakh yearly by sex ratio</td></tr><tr><th>Individual cash</th><td>No provision</td></tr><tr><th>Helplines</th><td>Women 181, Childline 1098, Emergency 112</td></tr></table><h3>Eligibility</h3><ul><li>This is not an individual application scheme</li><li>Benefits reach the community through district programmes</li><li>For girls' education, check state scholarships separately</li><li>Savings schemes like Sukanya Samriddhi are separate</li></ul><h3>Documents needed</h3><ul><li>No form or document needed for this scheme</li><li>Birth certificate is useful for school admission</li><li>Scholarships have their own document requirements</li></ul><h3>How to apply</h3><ol><li>Ask your district Women and Child Development office about local programmes</li><li>Ensure birth registration and timely immunisation of your daughter</li><li>Focus on school enrolment and attendance; ask the school about scholarships</li><li>Report sex determination or pressure on 181 or 112</li><li>Be alert if anyone gets a form filled promising cash</li></ol><h3>Please note</h3><p>Fake forms and websites promising cash incentives in the name of Beti Bachao Beti Padhao have appeared from time to time. Do not give anyone fees, OTP or bank details. To save for your daughter, separately check Sukanya Samriddhi Yojana and state girl-child schemes at a bank, post office or official website.</p>"
  }
},
{
  "id": "sakhi-niwas-working-women-hostel",
  "category": "mahila",
  "column": "women",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Sakhi Niwas: Kaamkaji Mahilaon ke Liye Surakshit Hostel, Aay Seema aur Aavedan",
    "en": "Sakhi Niwas: Safe Hostel for Working Women, Income Limit and How to Apply"
  },
  "excerpt": {
    "hi": "Doosre shahar me naukri ya training ke liye gayi mahilaon ko Sakhi Niwas me surakshit aur sasta niwas mil sakta hai. Yogyata aur prakriya janiye.",
    "en": "Women who moved to another city for job or training can get safe, affordable stay in Sakhi Niwas. Know eligibility and process."
  },
  "tags": [
    "Sakhi Niwas",
    "working women hostel",
    "Mission Shakti",
    "mahila hostel"
  ],
  "official": {
    "name": "Ministry of Women and Child Development",
    "url": "https://wcd.gov.in/offerings/sakhi--niwas---working--women--hostel"
  },
  "body": {
    "hi": "<p>Sakhi Niwas Mission Shakti ke Samarthya up-yojana ke tahat chalne wali kaamkaji mahila hostel yojana hai. Iska maksad shahari, ardh-shahari aur grameen kshetron me, jahan mahilaon ke liye rozgaar ke avsar hain, surakshit aur suvidhajanak niwas uplabdh karana hai. Yeh un mahilaon ke liye hai jo akeli, vidhva, talaqshuda, alag reh rahi hain, ya vivahit hain lekin pati ya parivaar usi kshetra me nahi rehta, aur unke liye bhi jo naukri ke liye training le rahi hain. Hostel me rehne wali mahilaon ke bachchon ke liye day care centre bhi is yojana ka mahatvapurna hissa hai. Aavedan kendriya online portal se nahi, hostel prabandhan ya jila karyalaya se hota hai.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Yojana</th><td>Mission Shakti - Samarthya</td></tr><tr><th>Aay seema</th><td>Metro me 50,000, anya jagah 35,000 rupaye mahina tak</td></tr><tr><th>Suvidha</th><td>Niwas ke saath bachchon ke liye day care</td></tr><tr><th>Aavedan</th><td>Offline, hostel ya jila WCD karyalaya</td></tr><tr><th>Helpline</th><td>Mahila helpline 181</td></tr></table><h3>Yogyata</h3><ul><li>Kaamkaji mahila ho ya naukri ke liye training le rahi ho</li><li>Parivaar usi shahar/kshetra me na rehta ho</li><li>Sakul aay metro me 50,000 aur anya jagah 35,000 rupaye mahina se adhik na ho</li><li>Hostel ke niyam aur samay seema ka paalan karein</li></ul><h3>Zaroori dastavej</h3><ul><li>Pahchan patra, jaise Aadhaar</li><li>Naukri ya training ka praman</li><li>Aay praman patra</li><li>Photo aur sthaniya pata vivaran</li><li>Bachcha saath ho to uska vivaran</li></ul><h3>Kaise karein</h3><ol><li>Apne shahar ke jila Mahila evam Bal Vikas karyalaya se Sakhi Niwas ki soochi aur khaali jagah poochhein</li><li>Hostel prabandhan se milkar kiraya/user charge aur niyam samjhein</li><li>Form bhar kar dastavej jama karein</li><li>Chayan hone par pravesh aur day care suvidha ki pushti lein</li><li>Koi samasya ho to hostel samiti ya 181 helpline par sampark karein</li></ol><h3>Dhyaan dein</h3><p>Har shahar me Sakhi Niwas ho aur jagah khaali ho, yeh zaroori nahi; yeh maang-aadharit yojana hai aur sthiti rajya/jile ke hisaab se badalti hai. User charge aay aur kamre ke prakar ke hisaab se tay hota hai, isliye pravesh se pehle likhit me rakam aur niyam confirm karein.</p>",
    "en": "<p>Sakhi Niwas is the working women hostel scheme under the Samarthya sub-scheme of Mission Shakti. It aims to provide safe and conveniently located accommodation in urban, semi-urban and rural areas where employment opportunities for women exist. It is meant for women who are single, widowed, divorced or separated, married women whose husband or immediate family does not reside in the same area, and women undergoing training for a job. A day care centre for children of residents is an important part of the scheme. Applications are not made on a central online portal; they are handled by the hostel management or district office.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Scheme</th><td>Mission Shakti - Samarthya</td></tr><tr><th>Income limit</th><td>Up to Rs 50,000/month in metros, Rs 35,000 elsewhere</td></tr><tr><th>Facility</th><td>Stay plus day care for children</td></tr><tr><th>Application</th><td>Offline, hostel or district WCD office</td></tr><tr><th>Helpline</th><td>Women helpline 181</td></tr></table><h3>Eligibility</h3><ul><li>Working woman or undergoing job training</li><li>Family does not reside in the same city/area</li><li>Gross income not above Rs 50,000 in metros and Rs 35,000 elsewhere</li><li>Follow hostel rules and stay period</li></ul><h3>Documents needed</h3><ul><li>Identity proof such as Aadhaar</li><li>Employment or training proof</li><li>Income proof</li><li>Photo and local address details</li><li>Child's details if accompanying</li></ul><h3>How to apply</h3><ol><li>Ask the district Women and Child Development office for the list of Sakhi Niwas and vacancies</li><li>Meet hostel management and understand user charges and rules</li><li>Fill the form and submit documents</li><li>On selection, confirm admission and day care facility</li><li>For any problem, contact the hostel committee or 181 helpline</li></ol><h3>Please note</h3><p>A Sakhi Niwas may not exist or have vacancies in every city; it is a demand-driven scheme and status varies by state and district. User charges depend on income and room type, so confirm the amount and rules in writing before admission.</p>"
  }
},
{
  "id": "mahila-e-haat",
  "category": "mahila",
  "column": "women",
  "state": "all",
  "date": "2026-12-24",
  "title": {
    "hi": "Mahila E-Haat: Mahilaon ke Utpaad ke Liye Online Bazaar, Vartaman Sthiti Bhi Janiye",
    "en": "Mahila E-Haat: Online Marketplace for Women's Products, Know the Current Status"
  },
  "excerpt": {
    "hi": "Mahila E-Haat mahila udyamiyon aur SHG ke utpaad online dikhane ka manch tha. Iska tarika aur portal ki vartaman sthiti par savdhani janiye.",
    "en": "Mahila E-Haat was a platform to showcase products of women entrepreneurs and SHGs online. Know how it worked and the caution on portal status."
  },
  "tags": [
    "Mahila E-Haat",
    "mahila udyami",
    "SHG",
    "online bazaar",
    "RMK"
  ],
  "official": {
    "name": "Mahila E-Haat, Rashtriya Mahila Kosh",
    "url": "https://mahilaehaat-rmk.gov.in"
  },
  "body": {
    "hi": "<p>Mahila E-Haat 7 March 2016 ko Mahila evam Bal Vikas Mantralaya ne Rashtriya Mahila Kosh (RMK) ke tahat shuru kiya tha. Yeh mahila udyamiyon, mahila swayam sahayata samoohon aur mahila-netritva wale sangathanon ke liye seedha online vipanan manch tha, jahan ve apne utpaad ki photo, vivaran, keemat aur sampark number dikha sakti thi. Graahak seedha vikreta se sampark karke sauda karta tha aur bhugtan bhi seedha vikreta ko milta tha, isliye bicholiya aur commission ka kharch bachta tha. 18 saal se adhik umar ki Bharatiya mahila, mahila SHG aur mahila udyam isme bhaag le sakte the. Utpaad aam taur par 30 din tak dikhaya jata tha.</p><h3>Mukhya jaankari</h3><table class=\"info-table\"><tr><th>Shuruaat</th><td>7 March 2016</td></tr><tr><th>Sanstha</th><td>Rashtriya Mahila Kosh, WCD Mantralaya</td></tr><tr><th>Kiske liye</th><td>Mahila udyami, SHG, mahila sangathan</td></tr><tr><th>Bhugtan</th><td>Graahak seedha vikreta ko</td></tr><tr><th>Portal</th><td>mahilaehaat-rmk.gov.in</td></tr></table><h3>Yogyata</h3><ul><li>18 saal se adhik umar ki Bharatiya mahila ho</li><li>Mahila SHG ya mahila-netritva wala udyam ho</li><li>Utpaad ya seva kanooni ho</li><li>Sampark ke liye mobile number uplabdh ho</li></ul><h3>Zaroori dastavej</h3><ul><li>Pahchan patra</li><li>SHG/sangathan panjikaran, jahan laagu ho</li><li>Utpaad ki saaf photo aur vivaran</li><li>Bank/UPI vivaran graahak bhugtan ke liye</li><li>Undertaking, yadi portal maange</li></ul><h3>Kaise karein</h3><ol><li>Pehle official portal khul raha hai ya nahi aur naya panjikaran ho raha hai ya nahi, yeh confirm karein</li><li>Portal sakriya ho to panjikaran karke utpaad ki photo, keemat aur sampark jodein</li><li>Graahak ke sampark par keemat, delivery aur bhugtan pehle tay karein</li><li>Bhugtan surakshit madhyam se lein aur order ka record rakhein</li><li>Portal band mile to GeM, Women Entrepreneurship Platform ya rajya ke mahila bazaar jaise vikalp dekhein</li></ol><h3>Dhyaan dein</h3><p>Kuchh reporton ke anusaar Rashtriya Mahila Kosh band hone ke baad Mahila E-Haat portal sakriya nahi raha aur naya panjikaran nahi ho raha. Isliye kisi teesri website par iske naam par fees ya OTP bilkul na dein. Pehle official portal aur WCD Mantralaya ki website par vartaman sthiti confirm karein, tabhi aage badhein.</p>",
    "en": "<p>Mahila E-Haat was launched on 7 March 2016 by the Ministry of Women and Child Development under the Rashtriya Mahila Kosh (RMK). It was a direct online marketing platform for women entrepreneurs, women's self-help groups and women-led organisations to display product photos, descriptions, prices and contact numbers. Buyers contacted sellers directly and payment also went directly to the seller, saving middlemen and commission. Indian women above 18 years, women's SHGs and women-led enterprises could participate. Products were generally displayed for thirty days.</p><h3>Key information</h3><table class=\"info-table\"><tr><th>Launched</th><td>7 March 2016</td></tr><tr><th>Institution</th><td>Rashtriya Mahila Kosh, WCD Ministry</td></tr><tr><th>For whom</th><td>Women entrepreneurs, SHGs, women organisations</td></tr><tr><th>Payment</th><td>Buyer directly to seller</td></tr><tr><th>Portal</th><td>mahilaehaat-rmk.gov.in</td></tr></table><h3>Eligibility</h3><ul><li>Indian woman above 18 years</li><li>Women's SHG or women-led enterprise</li><li>Product or service must be legal</li><li>Mobile number available for contact</li></ul><h3>Documents needed</h3><ul><li>Identity proof</li><li>SHG/organisation registration where applicable</li><li>Clear product photo and description</li><li>Bank/UPI details for buyer payment</li><li>Undertaking if the portal asks</li></ul><h3>How to apply</h3><ol><li>First confirm whether the official portal opens and new registration is happening</li><li>If active, register and add product photo, price and contact</li><li>Fix price, delivery and payment with the buyer in advance</li><li>Take payment through safe means and keep order records</li><li>If the portal is closed, explore alternatives like GeM, Women Entrepreneurship Platform or state women's markets</li></ol><h3>Please note</h3><p>According to some reports, after the Rashtriya Mahila Kosh was discontinued, the Mahila E-Haat portal is no longer functional and new registrations are not being accepted. Never pay fees or share OTP on any third-party website in its name. Confirm the current status on the official portal and WCD Ministry website before proceeding.</p>"
  }
},
  ];
  NEW.forEach(function (p) {
    if (!byId[p.id]) window.SITE_POSTS.push(p);
  });
})();
