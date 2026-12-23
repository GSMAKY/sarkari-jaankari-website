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
