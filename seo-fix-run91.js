/* SEO Run 91 (1 Jan 2027): 25 flagship post ki lambi meta description
   (160+ akshar) chhoti ki — boilerplate tail hata kar keyword-first
   pehla vaakya barkarar, koi figure/date nahi badla. Territorial Army
   ki adhoori kati description ("samay par.") bhi poori ki.
   Idempotent. Deploy nahi — 19:00 batch ke liye pending. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);
const MARKER = "Run 91 meta trim (1 Jan 2027)";
const DESC = {
 "gobardhan-cbg-yojana": "Gobar aur krishi kachre se compressed biogas (CBG) plant lagane par punji sahayata, nishchit daam aur kharid ki guarantee milti hai. Yogyata, dastavej aur aavedan Hindi me.",
 "startup-india-seed-fund-sisfs": "DPIIT manyata prapt naye startup ko incubator ke dwara Rs 20 lakh grant aur Rs 50 lakh tak nivesh milta tha; naye aavedan band hain. Yogyata, dastavej aur aavedan Hindi me.",
 "credit-guarantee-startups-cgss": "DPIIT manyata prapt startup ke rin par sarkar bank ko Rs 20 crore tak guarantee deti hai, jisse bina girvi rin aasan hota hai. Yogyata, dastavej aur aavedan Hindi me.",
 "lic-bima-sakhi-yojana": "10th pass mahila LIC agent bankar pehle saal Rs 7,000, dusre saal Rs 6,000, teesre saal Rs 5,000 mahina stipend pa sakti hai. Yogyata, dastavej aur aavedan Hindi me.",
 "msme-zed-certification": "Udyam panjikrit MSME ko quality-environment ZED certificate par micro ko 80%, small ko 60%, medium ko 50% subsidy milti hai. Yogyata, dastavej aur aavedan Hindi me.",
 "succession-certificate-court": "Nominee na ho to mrityu ke baad bank jama, FD aur share lene ke liye jila adalat se succession certificate lena padta hai. Yogyata, dastavej aur aavedan Hindi me.",
 "palna-anganwadi-creche": "Kaamkaji maaon ke 6 mahine se 6 saal ke bachcho ko Palna creche me din bhar dekhbhal, poshan aur pre-school milta hai. Yogyata, dastavej aur aavedan Hindi me.",
 "upsc-ese-engineering-services-bharti": "UPSC ESE se Civil, Mechanical, Electrical aur Electronics shakhaon me kendra sarkar ke engineer adhikari bante hain. Yogyata, dastavej aur aavedan Hindi me.",
 "pm-pranam-yojana": "PM-PRANAM me khad upyog kam karne wale rajya ko bachi subsidy ka 50% anudan milta hai, kisan ko seedha paisa nahi. Yogyata, dastavej aur aavedan Hindi me.",
 "kanyashree-kanyaratna-west-bengal": "Padhai jaari rakhne wali avivahit ladkiyon ko K1 me saal ke Rs 1,000 aur 18 saal par K2 me Rs 25,000 milte hain. Yogyata, dastavej aur aavedan Hindi me.",
 "partnership-firm-registration-up": "UP me sajhedari firm ka panjikaran Nivesh Mitra portal se Registrar, Firms Societies and Chits ke paas hota hai. Yogyata, dastavej aur aavedan Hindi me.",
 "annapurna-bhandar-west-bengal": "West Bengal me Lakshmir Bhandar ki jagah Annapurna Bhandar se patra mahilaon ko Rs 3,000 mahina mil raha hai. Yogyata, dastavej aur aavedan Hindi me.",
 "nmeo-oil-palm-mission": "Tel taad (oil palm) lagane par paudha samagri aur 4 saal dekhbhal ke liye prati hectare sahayata milti hai. Yogyata, dastavej aur aavedan Hindi me.",
 "magalir-urimai-thogai-tamil-nadu": "Tamil Nadu me patra parivar ki mahila mukhiya ko Rs 1,000 mahina milta hai, ek ration card par ek mahila. Yogyata, dastavej aur aavedan Hindi me.",
 "nmms-national-means-merit-scholarship": "Sarkari school ke pratibhashali garib chhatra ko NMMS me kaksha 9 se 12 tak saal ke Rs 12,000 milte hain. Yogyata, dastavej aur aavedan Hindi me.",
 "vahli-dikri-gujarat": "Gujarat me beti ko kaksha 1 par Rs 4,000, kaksha 9 par Rs 6,000 aur 18 saal par Rs 1,00,000 milte hain. Yogyata, dastavej aur aavedan Hindi me.",
 "company-llp-registration-mca": "Private limited company SPICe+ form se aur LLP FiLLiP form se MCA portal par online panjikrit hoti hai. Yogyata, dastavej aur aavedan Hindi me.",
 "rent-agreement-registration-up": "UP me 12 mahine tak ke rent agreement ka registration vaikalpik hai, lekin stamp duty dena zaroori hai. Yogyata, dastavej aur aavedan Hindi me.",
 "national-mission-natural-farming": "Prakritik kheti apnane wale kisan ko 2 saal tak Rs 4,000 prati acre prati varsh protsahan milta hai. Yogyata, dastavej aur aavedan Hindi me.",
 "inspire-manak-award": "School chhatra ke maulik vigyan idea chune jaane par model banane ke liye Rs 10,000 DBT milta hai. Yogyata, dastavej aur aavedan Hindi me.",
 "iec-import-export-code-dgft": "Aayat-niryaat ke liye IEC code DGFT portal par ANF-2A form se banta hai, sarkari fees Rs 500 hai. Yogyata, dastavej aur aavedan Hindi me.",
 "ssc-jht-hindi-translator-bharti": "SSC Combined Hindi Translators pariksha se kendra sarkar me Hindi anuvaadak ke pad bharte hain. Yogyata, dastavej aur aavedan Hindi me.",
 "territorial-army-officer-bharti": "Territorial Army Officer Bharti: yogyata, umar seema, chayan prakriya aur form bharne ka sahi tarika. Official notification padhkar samay par aavedan karein.",
 "uppsc-pcs-bharti": "UPPSC PCS Bharti: yogyata, umar seema, chayan prakriya aur form bharne ka sahi tarika. Official notification padhkar samay par aavedan karein.",
 "eaadhaar-download-online": "eAadhaar download myAadhaar se Aadhaar number aur OTP se karein. PDF password, masked Aadhaar aur bina mobile link ke upaay step by step jaanein."
};
let meta = read("posts-meta.js");
if (!meta.includes(MARKER)) {
  meta += "\n/* " + MARKER + ": 25 flagship post meta description trim. */\n" +
    "(function () { var D = " + JSON.stringify(DESC) + ";\n" +
    "  (window.SITE_POSTS || []).forEach(function (p) {\n" +
    "    if (D[p.id] && p.meta && p.meta.seo) { p.meta.seo.description = D[p.id]; p.meta.modified = \"2027-01-01\"; }\n" +
    "  });\n})();\n";
  write("posts-meta.js", meta);
}
for (const f of ["index.html", "app.js"]) {
  const s = read(f);
  if (s.includes("seo99")) write(f, s.split("seo99").join("seo100"));
}
console.log("Run 91 done:", Object.keys(DESC).length, "posts");
