# Sarkari Jaankari — SEO Rank Log

Domain: https://sarkarijaankari.vercel.app (purana: sarkari-jaankari-website.vercel.app, dono live)
Search Console: user ko khud setup karna hai — bina uske rank/index ka pakka data nahi, jhootha daava nahi.

## Run 1 — 24 Dec 2026, 08:12 IST (pehla SEO run)
- Pehle ki sthiti: saari posts hash URL (#/post/...) par thi, sitemap.xml me sirf 1 URL (homepage), robots/canonical purane domain par. Google search `site:sarkarijaankari.vercel.app` me koi result nahi mila (index nahi dikha).
- Posts kul: 811 (posts.js), 7 category. posts.js ~3.78 MB (speed kaam baaki, priority 5).
- Kiya gaya (priority 1 + 2 ka hissa + 6 ka hissa):
  1. Clean URL: /post/<slug>, /category/<id>, /tools — vercel.json rewrites se index.html, app.js router pathname padhta hai; purane hash link (#/post/..., #/admin, #/search) ab bhi chalte hain. Internal links (card, ticker, column, category card, nav, chat bot, related) ab clean URL par, click par pushState (page reload nahi), back button (popstate) kaam karta hai.
  2. sitemap.xml: 820 URL (home + tools + 7 category + 811 post), lastmod post ki date/lastVerified se, XML valid check pass. Note: Supabase (admin) se aayi posts sitemap me nahi hain — baad me jodna hai.
  3. robots.txt: naye domain ka sitemap, /admin disallow.
  4. Canonical/OG/Twitter naye domain sarkarijaankari.vercel.app par; post canonical/share URL ab clean /post/<slug>; category page ka title/meta/canonical set hota hai.
  5. Schema: homepage WebSite + Organization @graph; post par Article + BreadcrumbList @graph (dateModified, keywords, author/publisher URL ke saath).
  6. Related posts 3 se 6 (internal linking).
  7. Cache version: 20261224-extra500seo -> 20261224-seo1.
- Test: node --check app.js pass, sitemap XML parse pass, duplicate post id nahi.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (app.js, index.html, vercel.json, robots.txt, sitemap.xml, seo-rank-log.md).
- Upload commit: bc7df6f. Pehla live test: sitemap 820 URL live, robots/canonical sahi, lekin /post/... 404 (cleanUrls ke saath rewrite destination /index.html kaam nahi kiya) — destination "/" karke commit 29d871a, phir clean URL 200.
- Dusra live test (browser): homepage se click par clean URL + post + back button PASS, lekin direct /post/... kholne par page blank/unstyled — wajah index.html me relative asset path (styles.css, app.js) jo /post/ ke andar dhundhe ja rahe the. Fix: saare asset path absolute (/styles.css, /app.js, /logo.svg), cache 20261224-seo2. Commit 664ff54. Final live verify PASS (24 Dec 08:22 IST): /post/pm-kisan-samman-nidhi seedha khula, sahi title/body/styling/related posts; /category/naukri seedha khula, naukri list dikhi; /, /tools, /sitemap.xml (820 URL), /robots.txt sab 200.

## Baaki kaam (priority kram me)
1. ~~Clean URL + sitemap + robots~~ (Run 1) — lekin prerender/static HTML ab bhi nahi hai; Google ko JS render karna padega. Agar index na aaye to static prerender agla bada kadam.
2. Internal linking aur: category page par description/FAQ text, post body ke andar sambandhit post links, breadcrumb dikhai dene wala (visible) hissa.
3. Purani posts SEO: kamzor title/meta/tags wali 25-25 posts keyword-first theek karna.
4. Content freshness: band form/yojana sthiti, last-date guzri posts par note.
5. Speed: posts.js 3.78 MB lazy/split, tools.js sirf tools page par.
6. Schema: FAQ schema jahan sawal-jawab hain.
7. Index check har run: site:sarkarijaankari.vercel.app — Run 1 me 0 result.
8. Fresh trending posts 5-10 (official verify) jab upar ka kaam ho jaye.
- User ka kaam: Google Search Console me property jodkar sitemap submit karna (https://sarkarijaankari.vercel.app/sitemap.xml) — isse index tez hoga.

## Run 2 — 24 Dec 2026, ~08:23 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result (clean URL/sitemap Run 1 me kuch minute pehle hi live hue, index me samay lagega; Search Console user ko khud setup karna hai).
- Kiya gaya (priority 2 internal linking + 6 schema ka bacha hissa):
  1. Har category page (/category/<id>) par keyword-rich intro paragraph (Hindi/English dono), 3 FAQ (details/summary) aur "dusri shreniyan" ke internal link cards.
  2. Category schema: CollectionPage + BreadcrumbList + FAQPage JSON-LD; category OG/Twitter meta bhi set.
  3. Visible breadcrumb: post page par Home › Category › Title, category page par Home › Category (schema pehle se tha, ab dikhai bhi deta hai).
  4. Related posts ab sirf category nahi, shared tags ke score se chune jaate hain (tag match zyada bhaari), taaki sambandhit post upar aaye.
  5. Post ke neeche tag chips — sambandhit khoj (search) ke internal link.
  6. Cache version 20261224-seo2 -> 20261224-seo3 (app.js, styles.css, index.html).
- Test: node --check app.js pass.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (app.js, styles.css, index.html, seo-rank-log.md), phir live verify.
- Agla kadam: priority 3 — kamzor title/meta/tags wali 25 purani posts keyword-first theek karna; ya priority 5 speed (posts.js 3.78 MB split/lazy). Index ke liye Search Console sabse bada kadam hai (user ka kaam).
- Upload commit: 3bd4d03. Live verify PASS (24 Dec ~08:28 IST): /category/naukri par breadcrumb+intro+FAQ+dusri shreniyan, /post/pm-kisan-samman-nidhi par breadcrumb+tag chips+related, homepage sahi load. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 3 — 24 Dec 2026, ~11:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result (clean URL/sitemap aaj subah hi live hue; Search Console setup user ko khud karna hai — wahi index tez karega).
- Posts kul: 836 (sitemap 845 URL). Kamzori mili: exactly 25 Rajasthan posts ka excerpt ek hi template par tha ("X ki yogyata, dastavej aur aavedan ki saral jaankari", 67-87 akshar) aur meta.seo.description bhi ek jaisa templated tha — Google ke liye duplicate/kamzor meta.
- Kiya gaya (priority 3): unhi 25 posts ka excerpt (hi+en) aur meta.seo.description unique, keyword-first, 131-157 akshar me likha — rakam/tathya sirf post ke apne title/tags se, kuch invent nahi. Posts: MAA Chiranjeevi, RGHS, Lado Protsahan, Mukhyamantri Kisan Samman, Vridhjan/Ekal Nari/Divyang pension, Nishulk Bijli, Rasoi Gas, Jan Aadhaar, Post Matric Scholarship, Anuprati Coaching, Palanhar, Patwari, CET, REET, RPSC RAS, VDO, LDC, Ration NFSA, Praman Patra, Jamabandi, Raj Kisan Saathi, Kali Bai Scooter, SSO ID.
- Cache version 20261224-roz2 -> 20261224-seo4 (index.html).
- Test: node --check posts.js + app.js pass, 836 posts, 836 unique id, templated excerpt 0 bacha, excerpt hi <90 wali posts 59 se 35.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, seo-rank-log.md), phir live verify.
- Agla kadam: priority 3 ka agla batch (excerpt hi <90 wali bachi 35 posts me se 25) ya priority 5 speed (posts.js ~3.88 MB lazy/split, tools.js sirf tools page par). Index ke liye Search Console sabse bada kadam hai (user ka kaam).
- Upload commit: 0461e57. Live verify PASS (24 Dec ~11:39 IST): /post/rajasthan-maa-chiranjeevi-yojana par naya excerpt "25 lakh tak muft cashless ilaaj..." dikha, purana templated text nahi; homepage (836+ posts) aur sitemap.xml sahi. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 4 — 24 Dec 2026, ~15:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result (clean URL/sitemap aaj subah live hue; Search Console setup user ko khud karna hai — wahi index tez karega).
- Posts kul: 836. Kamzori mili: exactly 25 finance posts (ITR/TDS/HRA/80C/tax regime/NPS/EPF/EPS/gratuity/DLC/insurance/PMFBY/LIC/PPF/Sukanya/SIP/fraud/bima shikayat/DICGC) ka excerpt 72-87 akshar ka tha aur meta.seo.description sabka ek hi template tha ("...Official website, dastavej aur step-by-step jaankari yahan saral Hindi me.") — duplicate/kamzor meta.
- Kiya gaya (priority 3, agla batch): unhi 25 posts ka excerpt (hi+en) aur meta.seo.description unique, keyword-first, 120-165 akshar me likha — tathya sirf post ke apne title/tags/purane excerpt se, kuch invent nahi. Script: seo-fix-run4.js (local).
- Cache version 20261224-seo4 -> 20261224-seo5 (index.html).
- Test: node --check posts.js pass, 836 posts, 836 unique id, templated seo description 0 bacha, duplicate excerpt/seo 0, excerpt hi <90 wali posts 35 se 10.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, seo-rank-log.md), phir live verify.
- Agla kadam: excerpt hi <90 wali bachi 10 posts + meta.seo.description bina wali 161 posts ka batch, ya priority 5 speed (posts.js ~3.88 MB lazy/split, tools.js sirf tools page par). Index ke liye Search Console sabse bada kadam hai (user ka kaam).
- Upload commit: 8396d38. Live verify PASS (24 Dec ~15:35 IST): /post/itr-refund-status-check-online par naya excerpt "bank validation kyun atakta hai..." dikha, homepage aur sitemap.xml sahi. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 5 — 24 Dec 2026, ~19:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Note: index.html me google-site-verification meta tag maujood hai (Search Console verification ki taiyari dikhti hai); sitemap submit user ko Search Console me khud karna hai — wahi index tez karega.
- Posts kul: 836.
- Kiya gaya (priority 3 ka agla batch + priority 5 speed ka hissa):
  1. Excerpt hi <90 wali bachi aakhri 10 posts (PUC, ration naam jodna, Bhu Naksha, UP Shadi Anudan, HAL apprentice, UP bus pass, RTI, PM JANMAN, Van Dhan, Orunodoi) ka excerpt hi+en unique keyword-first 120-165 akshar — ab excerpt hi <90 wali posts 0.
  2. meta.seo.description bina wali sabse badi 25 flagship posts (PM Kisan, Ayushman, ration card, Aadhaar, PAN, UP Police SI, UP scholarship, personal loan, voter ID, PM Awas, SSC GD/CGL, RRB NTPC, IBPS Clerk, UPSSSC PET, Agniveer, CTET, Sukanya, Matru Vandana, Kanya Sumangala, Lakhpati Didi, Fasal Bima, KCC, PM-KUSUM, Soil Health) + upar wali 3 posts me meta.seo (title/description/keywords) joda — description 120-165 akshar, tathya sirf post ke title/tags/excerpt se. Script: seo-fix-run5.js (local). No-seo posts 161 se 133.
  3. Speed: tools.js (60 KB) ab index.html me nahi load hota; sirf /tools page khulne par app.js use lazy load karta hai (load hone tak 3 basic tool dikhte hain, phir poore 41 tool). Cache-Control versioned assets par max-age 3600 se 604800 + stale-while-revalidate (cache version ?v= se bust hota hai).
  4. Cache version 20261224-sec1 -> 20261224-seo6 (index.html + app.js ke tools loader me; aage bump karte samay dono jagah badalna hai).
- Test: node --check posts.js + app.js pass, 836 posts, 836 unique id, duplicate excerpt/seo 0, vercel.json valid, local server par index me tools.js nahi aur tools.js seedha 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, app.js, index.html, vercel.json, seo-rank-log.md), phir live verify.
- Agla kadam: no-seo bachi 133 posts ka agla 25 batch, ya priority 5 ka bada hissa (posts.js 3.88 MB split/lazy — app.js ka bada refactor, dhyaan se), ya priority 4 freshness (band form wali posts par note). Index ke liye Search Console me sitemap submit sabse bada kadam hai (user ka kaam).
- Upload commit: 88882ea. Live verify PASS (24 Dec ~19:40 IST): homepage 836+ posts, /post/pm-kisan-samman-nidhi poora khula, /tools par lazy load se 41 tool aaye aur EMI calculator test pass (1,00,000/12%/3 saal = 3,321 EMI), sitemap.xml sahi. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 6 — 24 Dec 2026, ~23:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console me sitemap submit user ko khud karna hai — wahi index tez karega.
- Posts kul: 836.
- Kiya gaya (priority 3 ka agla batch): meta.seo.description bina wali agli 25 posts (PM Vishwakarma, PM SVANidhi, Mudra, Atal Pension, Jan Dhan, Ujjwala, Driving Licence, Passport, Aay Praman Patra, DigiLocker, EPFO UAN, PM Surya Ghar, e-Shram, UPSC, SSC MTS, NSP, Ayushman Vay Vandana, PMJJBY, PMSBY, Janm Praman Patra, SSC CHSL, PM Internship, PMEGP, Jan Aushadhi, Jaati Praman Patra) me meta.seo (title/description/keywords) joda — description unique, keyword-first, 120-165 akshar, tathya sirf post ke title/tags/excerpt se. Script: seo-fix-run6.js (local). No-seo posts 133 se 108.
- Cache version 20261224-seo6 -> 20261224-seo7 (index.html + app.js tools loader).
- Test: node --check posts.js + app.js pass, 836 posts, 836 unique id, duplicate seo description 0.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, seo-rank-log.md), phir live verify.
- Agla kadam: no-seo bachi 108 posts ka agla 25 batch, ya priority 5 speed (posts.js ~3.9 MB split/lazy), ya priority 4 freshness. Index ke liye Search Console me sitemap submit sabse bada kadam hai (user ka kaam).
- Upload commit: 360212f. Live verify PASS (24 Dec ~23:36 IST): homepage 836+ posts, /post/pm-vishwakarma sahi title ke saath khula, live app.js me seo7 cache version (seo6 kahin nahi). (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 7 — 25 Dec 2026, ~03:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console me sitemap submit user ko khud karna hai — wahi index tez karega.
- Posts kul: 836.
- Kiya gaya (priority 3 ka agla batch): meta.seo.description bina wali agli 25 posts (SSC Stenographer, PM Shram Yogi Maandhan, Stand-Up India, Niwas Praman Patra UP, PMKVY, RRB Group D, VB-G RAM G, UP Police Constable 2026, PPF, Udyam Registration, UP Vidhva Pension, IBPS PO, SBI Clerk, RRB ALP, RRB Technician, Delhi Police Constable, Agniveer Vayu, Ladli Behna MP, Maiya Samman Jharkhand, One Stop Centre Sakhi, e-NAM, Agriculture Infrastructure Fund, PM Matsya Sampada, ABHA Health ID, APAAR ID) me meta.seo (title/description/keywords) joda — description unique, keyword-first, 120-165 akshar, tathya sirf post ke title/tags/excerpt se. Script: seo-fix-run7.js (local). No-seo posts 108 se 83.
- Cache version 20261224-seo7 -> 20261225-seo8 (index.html + app.js tools loader).
- Test: node --check posts.js + app.js pass, 836 posts, 836 unique id, duplicate seo description 0 (753 unique).
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, seo-rank-log.md), phir live verify.
- Agla kadam: no-seo bachi 83 posts ka agla 25 batch, ya priority 5 speed (posts.js ~3.9 MB split/lazy), ya priority 4 freshness. Index ke liye Search Console me sitemap submit sabse bada kadam hai (user ka kaam).
- Upload commit: c87943d. Live verify PASS (25 Dec ~03:35 IST): homepage 836+ posts, /post/ssc-stenographer sahi title ke saath khula, live app.js me seo8 cache version (seo7 kahin nahi). (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 8 — 25 Dec 2026, ~07:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console me sitemap submit user ko khud karna hai — wahi index tez karega.
- Posts kul: 836.
- Kiya gaya (priority 3 ka agla batch): meta.seo.description bina wali agli 25 posts (UDID Card, UP Bhulekh Khatauni, NPS, Mahila Samman Savings, CIBIL muft check, Navodaya JNVST, Vidya Lakshmi, PM YASASVI, Jal Jeevan, Swachh Bharat Shauchalay, One Nation One Ration Card, SSC JE, IBPS RRB, RBI Assistant, Navy Agniveer SSR/MR, UPSSSC Lekhpal, PM POSHAN, Janani Suraksha, Mission Indradhanush, PM SHRI, Samagra Shiksha, EWS, OBC Non-Creamy Layer, Vivah Panjikaran UP, Mrityu Praman Patra) me meta.seo (title/description/keywords) joda — description unique, keyword-first, 120-165 akshar, tathya sirf post ke title/tags/excerpt se. Script: seo-fix-run8.js (local). No-seo posts 83 se 58.
- Cache version 20261225-seo8 -> 20261225-seo9 (index.html + app.js tools loader).
- Test: node --check posts.js + app.js pass, 836 posts, 836 unique id, duplicate seo description 0 (778 unique).
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, seo-rank-log.md), phir live verify.
- Agla kadam: no-seo bachi 58 posts ka agla 25 batch, ya priority 5 speed (posts.js ~3.9 MB split/lazy), ya priority 4 freshness. Index ke liye Search Console me sitemap submit sabse bada kadam hai (user ka kaam).
- Upload commit: 2da9f0f. Live verify PASS (25 Dec ~07:35 IST): homepage 836+ posts, /post/udid-disability-card sahi title/body ke saath khula, live app.js me seo9 cache version (seo8 kahin nahi). (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 9 — 25 Dec 2026, ~11:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console me sitemap submit user ko khud karna hai — wahi index tez karega. Note: Memory ke anusaar Search Console verified aur sitemap Success submit 24 Dec ko ho chuka hai; Google index me samay lag raha hai, jhootha rank daava nahi.
- Posts kul: 861 (roz wale naye posts ke baad; sitemap alag run se update hota hai).
- Kiya gaya (priority 3 ka agla batch): meta.seo.description bina wali agli 25 posts (Aadhaar PVC, NSC, KVP, SCSS, Post Office RD, ITR e-filing, PM Krishi Sinchai, PKVY, DAY-NRLM, Mission Shakti, Nikshay Poshan, SSC CPO, UPSC NDA, UPSC CDS, AFCAT, Coast Guard Navik, RRB JE, India Post GDS, SBI PO, LIC AAO, FCI, PM Garib Kalyan Anna, eSanjeevani, Tele-MANAS, JSSK) me meta.seo (title/description/keywords) joda — description unique, keyword-first, 120-165 akshar, tathya sirf post ke title/tags/excerpt se. NDA/CDS description me antim tithi 24 Dec 2026 beet chuki saaf likha (freshness). Script: seo-fix-run9.js (local). No-seo posts 58 se 33.
- Cache version 20261225-roz3 -> 20261225-seo10 (index.html + app.js tools loader).
- Test: node --check posts.js + app.js pass, 861 posts, 861 unique id, duplicate seo description 0 (828 unique).
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, seo-rank-log.md), phir live verify.
- Agla kadam: no-seo bachi 33 posts ka agla batch (25 + 8), phir priority 4 freshness / priority 5 speed (posts.js ~4 MB split/lazy).
- Upload commit: 9631e96. Live verify PASS (25 Dec ~11:35 IST): homepage 861+ posts, /post/aadhaar-pvc-card-order sahi title/body ke saath khula, live app.js me seo10 cache version (roz3 kahin nahi). (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 10 — 25 Dec 2026, ~15:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified aur sitemap Success submit 24 Dec ko ho chuka hai (memory ke anusaar); Google index me samay lag raha hai, jhootha rank daava nahi.
- Posts kul: 861.
- Kiya gaya (priority 3 ka agla batch): meta.seo.description bina wali agli 25 posts (PM Surakshit Matritva, Rashtriya Arogya Nidhi, PM National Dialysis, Mission Vatsalya, DDU-GKY, PM-DAKSH, Voter ID Form 8, PAN Sudhar, RC Transfer, UP Police Satyapan, Charitra Praman Patra, Uttaradhikari, Janm Praman Patra Sudhar, Post Matric SC, AICTE Pragati, INSPIRE SHE, PM Research Fellowship, Begum Hazrat Mahal, Post Office MIS, Post Office Time Deposit, RBI Retail Direct, PM Vaya Vandana, Floating Rate Savings Bond, PM AASHA, RKVY) me meta.seo (title/description/keywords) joda — description unique, keyword-first, 120-165 akshar, tathya sirf post ke title/tags/excerpt se. Band/merger wali sthiti (PM Vaya Vandana band, Begum Hazrat Mahal mili hui) description me saaf likhi (freshness). Script: seo-fix-run10.js (local). No-seo posts 33 se 8.
- Cache version 20261225-seo10 -> 20261225-seo11 (index.html + app.js tools loader).
- Test: node --check posts.js + app.js pass, 861 posts, 861 unique id, duplicate seo description 0 (853 unique).
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, seo-rank-log.md), phir live verify.
- Agla kadam: no-seo bachi aakhri 8 posts (kisan/mahila) ka batch khatm karke priority 4 freshness / priority 5 speed (posts.js ~4 MB split/lazy) par jana.
- Upload commit: b226b4b. Live verify PASS (25 Dec ~15:33 IST): homepage 861+ posts, /post/pm-surakshit-matritva-abhiyan sahi title/body ke saath khula, live app.js me seo11 cache version (seo10 kahin nahi). (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 11 — 25 Dec 2026, ~19:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified aur sitemap Success submit 24 Dec ko ho chuka hai (memory ke anusaar); Google index me samay lag raha hai, jhootha rank daava nahi.
- Posts kul: 861.
- Kiya gaya (priority 3 ka aakhri batch — poora): meta.seo.description bina wali aakhri 8 posts (Krishi Yantra SMAM, PMFME, Madhumakkhi Honey Mission, PM Kisan Maandhan, Kisan FPO, Beti Bachao Beti Padhao, Sakhi Niwas, Mahila E-Haat) me meta.seo (title/description/keywords) joda — description unique, keyword-first, 120-165 akshar, tathya sirf post ke title/tags/excerpt se. Script: seo-fix-run11.js (local). No-seo posts 8 se 0 — ab saari 861 posts me unique meta description hai.
- Cache version 20261225-seo11 -> 20261225-seo12 (index.html + app.js tools loader).
- Test: node --check posts.js + app.js pass, 861 posts, 861 unique id, duplicate seo description 0 (861 unique), seo description <90 akshar wali 0.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, seo-rank-log.md), phir live verify.
- Agla kadam: priority 3 poora. Ab priority 4 freshness (band form/last-date guzri posts par saaf note, official source se) ya priority 5 speed (posts.js ~4 MB split/lazy — app.js ka bada refactor, dhyaan se), ya priority 1 ka bacha prerender/static HTML agar index na aaye.
- Upload commit: 954477f. Live verify PASS (25 Dec ~19:37 IST): homepage 861+ posts, /post/krishi-yantra-subsidy-smam sahi title/body ke saath khula, live app.js me seo12 cache version (seo11 kahin nahi). (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 12 — 25 Dec 2026, ~23:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified aur sitemap Success submit 24 Dec ko ho chuka hai (memory ke anusaar); Google index me samay lag raha hai, jhootha rank daava nahi.
- Posts kul: 861. Priority 3 poora ho chuka tha, is run me priority 4 freshness + priority 2 internal linking ka bacha hissa.
- Kiya gaya:
  1. Freshness: UPSC NDA aur CDS (I) 2027 ki antim tithi 24 Dec 2026 shaam 6 baje beet chuki thi, par title/excerpt/body ab bhi "aaj antim tithi / turant form bharein" keh rahe the — dono posts ka title (hi+en), excerpt, seo title, jobInfo lastDate/dates aur body ki shuruaat "form band" sthiti par saaf ki, body ke upar 25 Dec sthiti-update note joda (likhit pariksha 11 April 2027 prastavit, agla vigyapan official site par). Tathya sirf post ke apne diye hue, kuch invent nahi. Script: seo-fix-run12.js (local).
  2. Internal linking (crawlable): index.html footer me 7 category + /tools ke seedhe link (har page par dikhte hain, JS bina bhi Google follow kar sakta hai) aur noscript block me category + 18 flagship post (PM Kisan, Ayushman, UP Police SI/Constable, Aadhaar, PAN, ration, PM Awas, SSC GD, RRB NTPC, scholarship, voter ID, Vishwakarma, Ladli Behna, KCC, driving licence, Surya Ghar, NSP) ke seedhe /post/ link.
  3. Sitemap lastmod: homepage + NDA + CDS post 2026-12-25.
  4. Cache version 20261225-seo12 -> 20261225-seo13 (index.html + app.js tools loader).
- Note (agli freshness): PPF Oct-Dec 2026 dar, Floating Rate Bond Jul-Dec 2026 dar aur RoDTEP vistar 31 Dec 2026 tak hain — 1 Jan 2027 ke aas-paas inki sthiti official source se check karke update karni hai. UP Police SI (4 Jan 2027) aur Constable (10 Jan 2027) form abhi khule hain.
- Test: node --check posts.js + app.js pass, 861 posts, 861 unique id, duplicate seo description 0, sitemap XML parse pass, local server par footer links + seo13 dikhe.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: priority 5 speed (posts.js ~4 MB split/lazy — app.js ka bada refactor, dhyaan se) ya priority 1 ka bacha prerender/static HTML agar index na aaye; 31 Dec ke baad PPF/bond/RoDTEP freshness.
- Upload commit: 3f80758. Live verify PASS (25 Dec ~23:37 IST): homepage footer category links, /post/upsc-nda-bharti "form band" title + sthiti note, sitemap lastmod 2026-12-25, live app.js seo13. Verify me body ke andar ek bachi line mili ("Antim tithi aaj hi hai...") — use bhi "24 December 2026 beet chuki, form band" karke posts.js dobara upload kiya gaya. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)
- Run 12b commit: 36cd7b8. Live par "aaj hi hai" line phir bhi dikhi — wajah cache: 12b me cache version nahi badla tha, browser purana posts.js (seo13 URL) cache se utha raha tha. Cache version seo13 -> seo14 karke index.html + app.js dobara upload kiye gaye taaki naya posts.js sabko mile.
- Run 12c commit: db0bc33. Live verify PASS (25 Dec ~23:43 IST): /post/upsc-nda-bharti par "aaj hi hai" gaya, "Dhyaan dein: Antim tithi (24 December 2026) beet chuki hai aur form band hai" dikha; homepage 861+ posts, NDA/CDS "form band" listing, footer category links sahi. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 13 — 26 Dec 2026, ~03:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai; sabse badi rukawat JS-only SPA thi — Google ko har post ke liye JavaScript render karna padta tha.
- Posts kul: 861.
- Kiya gaya (priority 1 ka bacha prerender — sabse bada kadam):
  1. `api/render.js` Vercel serverless prerender: /post/<slug> aur /category/<id> par server se poora HTML — sahi title/meta description/canonical/OG/Twitter, Article+Breadcrumb (post) / CollectionPage+Breadcrumb (category) JSON-LD, breadcrumb, H1, excerpt, poora body, official link, 6 sambandhit post link; category par us shreni ki saari post ke link. Content posts.js se hi aata hai (SPA jo dikhata hai wahi), kuch alag/invent nahi.
  2. Page me index.html shell + scripts bhi rehte hain, isliye browser me app.js pehle jaisa chalta hai — search, admin login/powers, language, chat, tools sab same. Unknown slug (Supabase-only post) par SPA shell milta hai, 404 nahi. Bundle me file na aaye to function apni site ke static posts.js/index.html se padh leta hai — page tootega nahi.
  3. vercel.json: /post aur /category rewrite ab /api/render par, /tools pehle jaisa; functions includeFiles posts.js+index.html. Cache-Control prerender par s-maxage 3600 + stale-while-revalidate.
  4. Cache version 20261225-seo14 -> 20261226-seo15 (index.html + app.js tools loader).
- Test (local): node --check api/render.js + app.js pass, vercel.json valid; saari 861 post prerender 200 + H1 + body (bad 0), 7 category sahi link-count ke saath, unknown/XSS slug par shell aur koi reflection nahi, admin box + scripts page me maujood.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (api/render.js naya, vercel.json, index.html, app.js, seo-rank-log.md), phir live verify (view-source me body dikhna chahiye).
- Agla kadam: index aana shuru ho to rank keywords note karna; priority 5 speed (posts.js ~4 MB split/lazy) ya 31 Dec ke baad PPF/bond/RoDTEP freshness. Search Console me sitemap dobara submit / URL inspection se kuch post request-indexing user kare to tez hoga.
- Upload commits: b9bc6a6 (root files), 2066f30 (api/render.js placeholder), e9b43ee (asli api/render.js). Live verify PASS (26 Dec ~03:39 IST): /post/pm-kisan-samman-nidhi poora body+6 related, /category/naukri list, homepage 861+, /tools 41 tool. Crawler-text check me bhi post ka poora body, sambandhit link aur Article schema (name/description/published) bina JS ke dikha — prerender kaam kar raha hai. Chhoti dikkat note: post page par top-nav "होम" link #/ par jaata hai aur page nahi badalta (logo link sahi kaam karta hai) — agle run me nav home link "/" karna hai. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 14 — 26 Dec 2026, ~07:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai; prerender Run 13 me live hua, index me samay lagega, jhootha rank daava nahi.
- Posts kul: 861.
- Kiya gaya (priority 1/2 ka bacha hissa — homepage + tools prerender):
  1. Homepage static prerender: index.html ke <main> me pehle se H1, intro, 861+/7/₹0 stats, 7 category + tools link (count ke saath) aur taaza 30 post ke link+excerpt — bina JS crawler ko poora homepage content milta hai; browser me app.js load hote hi apna home render kar deta hai (search/admin/chat same). Script: seo-fix-run14.js (local, roz ke naye posts ke baad dobara chalane se taaza list update hogi).
  2. /tools prerender: vercel.json rewrite ab /api/render?type=tools par; server se sahi title/meta/canonical/OG, CollectionPage+Breadcrumb schema, H1 aur tools.js se nikle 32 tool-naam ki list (kul 41 tool site par hain, baaki photo aadi tool JS se bante hain). Browser me app.js tools page pehle jaisa render karta hai.
  3. api/render.js: main-content replace ab regex se (homepage static content ke baad bhi post/category prerender sahi), includeFiles me tools.js joda.
  4. Run 13 ka note fix: top-nav "होम" link #/ se "/" — post page se home ab sahi khulta hai.
  5. Sitemap homepage + /tools lastmod 2026-12-26. Cache version 20261226-seo15 -> 20261226-seo16 (index.html + app.js tools loader).
- Test (local): node --check app.js + api/render.js pass, vercel.json valid; render handler se post (6 related, home-static leak nahi), category naukri (183 post link), tools (32 naam, sahi canonical), unknown slug par shell — sab 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (index.html, app.js, api/render.js, vercel.json, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: index aana shuru ho to rank keywords note karna; priority 5 speed (posts.js ~4 MB split/lazy — bada refactor, dhyaan se) ya 31 Dec ke baad PPF/bond/RoDTEP freshness. Search Console me URL inspection se homepage + kuch post request-indexing user kare to tez hoga.
- Upload commits: b0de1ba (root files), fe28730 (api/render.js). Live verify PASS (26 Dec ~07:40 IST): homepage 861+ posts + nav home "/", /tools 41 tool EMI calculator ke saath, /post/pm-kisan-samman-nidhi poora body+related, sitemap lastmod 2026-12-26. Crawler-text check me bhi homepage par H1+7 category+taaza 30 post link aur /tools par sahi title+32 tool-naam bina JS ke dikhe — prerender kaam kar raha hai. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 15 — 26 Dec 2026, ~11:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai; prerender Run 13-14 me live hua, index me samay lagega, jhootha rank daava nahi.
- Posts kul: 886 (roz ke 25 naye posts ke baad; nayi posts me meta description pehle se hai, duplicate 0; homepage static + sitemap 895 URL roz run se update mile).
- Kiya gaya (priority 6 schema — post FAQ):
  1. 15 flagship posts (PM Kisan, Ayushman, UP Police SI/Constable, Aadhaar, PAN, ration UP, PM Awas, SSC GD, RRB NTPC, UP scholarship, voter ID, Vishwakarma, Ladli Behna, KCC) par 3-3 FAQ hi+en meta.seo.hiFaq/enFaq me — tathya sirf post ke title/excerpt se. Script: seo-fix-run15.js (local).
  2. app.js renderPost: post ke neeche visible FAQ (details/summary) + Article/Breadcrumb ke saath FAQPage JSON-LD.
  3. api/render.js prerender: bina JS wale crawler ko bhi visible FAQ + FAQPage schema milta hai.
  4. Sitemap me in 15 post ka lastmod 2026-12-26. Cache version 20261226-roz4 -> 20261226-seo17 (index.html + app.js tools loader).
- Test (local): node --check posts.js + app.js + api/render.js pass, sitemap XML parse pass; render handler se PM Kisan post 200 + visible FAQ + FAQPage, bina-FAQ post par FAQPage nahi, category/tools/unknown slug 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, app.js, index.html, api/render.js, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: FAQ agle 15-25 bade posts par badhana, ya priority 5 speed (posts.js ~4.1 MB split/lazy — roz wale post script ke saath taal-mel zaroori), ya 31 Dec ke baad PPF/bond/RoDTEP freshness. Search Console me homepage + kuch post URL inspection/request-indexing user kare to index tez hoga.
- Upload commits: 74866ab (root files), c2ae409 (api/render.js). Live verify PASS (26 Dec ~11:47 IST): /post/pm-kisan-samman-nidhi par FAQ section 3 sawaal ke saath, homepage 886+, /tools 41 tool, sitemap.xml sahi. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 16 — 26 Dec 2026, ~15:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai; prerender Run 13-14 me live hua, index me samay lagega, jhootha rank daava nahi.
- Posts kul: 886.
- Kiya gaya (priority 6 schema — FAQ agla batch):
  1. Agle 25 bade posts (Driving Licence, Passport, Jan Dhan, Ujjwala, Mudra, Atal Pension, Sukanya, Surya Ghar, DigiLocker, EPFO UAN, SSC CGL, IBPS Clerk, UPSSSC PET, Agniveer Army, CTET, PM SVANidhi, PMEGP, Jan Aushadhi, Aay/Niwas/Jaati Praman Patra UP, Janm Praman Patra, Kanya Sumangala, Matru Vandana, Fasal Bima) par 3-3 FAQ hi+en meta.seo.hiFaq/enFaq me — tathya sirf post ke title/excerpt se. Script: seo-fix-run16.js (local). FAQ wali posts 15 se 40.
  2. app.js + api/render.js pehle se FAQ dikhate aur FAQPage JSON-LD banate hain (Run 15), isliye in 25 par bhi visible FAQ + schema apne aap aayega.
  3. Sitemap me in 25 post ka lastmod 2026-12-26. Cache version 20261226-seo17 -> 20261226-seo18 (index.html + app.js tools loader).
- Test (local): node --check posts.js + app.js + api/render.js pass, 886 posts, 886 unique id, duplicate seo description 0, FAQ wali 40 posts sab me 3-3 sawaal, sitemap XML parse pass (895 URL); render handler se Jan Dhan post 200 + visible FAQ + FAQPage, bina-FAQ post par FAQPage nahi, category/tools/unknown slug 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, app.js, index.html, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: FAQ agle 25 bade posts par badhana (ab 40/886), ya priority 5 speed (posts.js ~4.2 MB split/lazy — roz wale post script ke saath taal-mel zaroori), ya 31 Dec ke baad PPF/bond/RoDTEP freshness. Search Console me homepage + kuch post URL inspection/request-indexing user kare to index tez hoga.
- Upload commit: f78b90c. Live verify PASS (26 Dec ~15:35 IST): /post/jan-dhan-khata par FAQ section 3 sawaal ke saath, homepage 886+, /tools 41 tool, sitemap.xml sahi. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 17 — 26 Dec 2026, ~19:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai; prerender Run 13-14 me live hua, index me samay lagega, jhootha rank daava nahi.
- Posts kul: 886.
- Kiya gaya (priority 6 schema — FAQ agla batch):
  1. Agle 25 bade posts (Personal Loan savdhani, Lakhpati Didi, PM-KUSUM, Soil Health Card, e-Shram, UPSC, SSC MTS, NSP, Ayushman Vay Vandana, PMJJBY, PMSBY, SSC CHSL, PM Internship, SSC Stenographer, PM Shram Yogi Maandhan, Stand-Up India, PMKVY, RRB Group D, VB-G RAM G, PPF, Udyam, UP Vidhva Pension, IBPS PO, SBI Clerk, RRB ALP) par 3-3 FAQ hi+en meta.seo.hiFaq/enFaq me — tathya sirf post ke title/excerpt se. Script: seo-fix-run17.js (local). FAQ wali posts 40 se 65.
  2. app.js + api/render.js pehle se FAQ dikhate aur FAQPage JSON-LD banate hain (Run 15), isliye in 25 par bhi visible FAQ + schema apne aap aayega.
  3. Sitemap me in 25 post ka lastmod 2026-12-26. Cache version 20261226-seo18 -> 20261226-seo19 (index.html + app.js tools loader).
- Test (local): node --check posts.js + app.js + api/render.js pass, 886 posts, 886 unique id, duplicate seo description 0, FAQ wali 65 posts sab me 3-3 sawaal, sitemap XML parse pass (895 URL); render handler se e-Shram/PPF/Soil Health post 200 + visible FAQ + FAQPage, category/unknown slug 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, app.js, index.html, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: FAQ agle 25 bade posts par badhana (ab 65/886), ya priority 5 speed (posts.js ~4.2 MB split/lazy — roz wale post script ke saath taal-mel zaroori), ya 31 Dec ke baad PPF/bond/RoDTEP freshness. Search Console me homepage + kuch post URL inspection/request-indexing user kare to index tez hoga.
- Upload commit: 374d01d. Live verify PASS (26 Dec ~19:36 IST): /post/eshram-card par FAQ section 3 sawaal ke saath, homepage 886+, sitemap.xml sahi. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 18 — 26 Dec 2026, ~23:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai; prerender Run 13-14 me live hua, index me samay lagega, jhootha rank daava nahi.
- Posts kul: 886.
- Kiya gaya (priority 6 schema — FAQ agla batch):
  1. Agle 25 bade posts (RRB Technician, Delhi Police Constable, Agniveer Vayu, Maiya Samman Jharkhand, One Stop Centre Sakhi, e-NAM, Agriculture Infrastructure Fund, PM Matsya Sampada, ABHA, APAAR, UDID, UP Bhulekh, NPS, Mahila Samman Savings (naya khata band saaf likha), CIBIL muft check, Navodaya JNVST, Vidya Lakshmi, PM YASASVI, Jal Jeevan, Swachh Bharat Shauchalay, One Nation One Ration Card, SSC JE, IBPS RRB, RBI Assistant, Navy Agniveer SSR/MR — band form wali sthiti saaf) par 3-3 FAQ hi+en meta.seo.hiFaq/enFaq me — tathya sirf post ke title/excerpt se. Script: seo-fix-run18.js (local). FAQ wali posts 65 se 90.
  2. app.js + api/render.js pehle se FAQ dikhate aur FAQPage JSON-LD banate hain (Run 15), isliye in 25 par bhi visible FAQ + schema apne aap aayega.
  3. Sitemap me in 25 post ka lastmod 2026-12-26. Cache version 20261226-seo19 -> 20261226-seo20 (index.html + app.js tools loader).
- Test (local): node --check posts.js + app.js + api/render.js pass, 886 posts, 886 unique id, duplicate seo description 0, FAQ wali 90 posts sab me 3-3 sawaal, sitemap XML parse pass (895 URL); render handler se e-NAM/UDID post 200 + FAQPage, category/unknown slug 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, app.js, index.html, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: FAQ agle 25 bade posts par badhana (ab 90/886), ya priority 5 speed (posts.js ~4.2 MB split/lazy — roz wale post script ke saath taal-mel zaroori), ya 31 Dec ke baad PPF/bond/RoDTEP freshness. Search Console me homepage + kuch post URL inspection/request-indexing user kare to index tez hoga.
- Upload commit: bf89e76. Live verify PASS (26 Dec ~23:36 IST): /post/e-nam par FAQ section 3 sawaal ke saath, homepage 886+ posts. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## 100 naye SEO posts — 26 Dec 2026, ~23:46 IST (user order)
- User: "Es pr 100 past kr do new sco keywords ke sath".
- 100 nayi original posts jodi gayin (886 -> 986): batch1 documents/status-check (25), batch2 syllabus/physical-test/exam guide (25), batch3 yojana status-check/account-open (25), batch4 kisan/mahila subsidy-status (25). Source JSON: new100seo/batch1-4.json, assemble script new100seo/assemble.js.
- SEO: keyword-first title, meta description (duplicate 0), tags/keywords, har nayi post par 3-3 FAQ hi+en (FAQ wali posts 90 -> 190), 200 internal link (bad 0), official link har post par. Rakam/date invent nahi — "official portal par check karein".
- Sitemap 895 -> 995 URL, homepage static prerender 986+ (seo-fix-run14.js), cache 20261226-seo20 -> seo21 (index.html + app.js).
- Test local PASS: node --check posts.js/app.js/api/render.js, 986 posts/986 unique id, sitemap XML parse 995, render handler se 4 nayi post 200 + FAQPage, category kisan 200, unknown slug shell 200.
- Upload: GitHub connector connected nahi hai, isliye files taiyaar karke parent ko di gayin — posts.js, index.html, app.js, sitemap.xml, seo-rank-log.md browser se upload karne hain, phir live verify.

## 500 naye SEO posts — 26 Dec 2026, ~23:52 IST (user order)
- User: "500 or dal do".
- 500 nayi original posts jodi gayin (986 -> 1486): batch1 documents/digital (50), batch2 rajya naukri (50), batch3 kendriya naukri (50), batch4 shiksha (50), batch5 finance (50), batch6 mahila (50), batch7 kisan (50), batch8 kendriya yojana (50), batch9 UP (50), batch10 anya rajya/sevaein (50). Source JSON: new500seo2/batch1-10.json, assemble script new500seo2/assemble.js.
- SEO: keyword-first title, meta description (duplicate 0), tags/keywords, har nayi post par 3-3 FAQ hi+en (FAQ wali posts 190 -> 690), 2 internal link har post (bad 0), official link har post par. Rakam/date invent nahi — "official portal par check karein". Duplicate id/title/existing overlap 0.
- Category kul: yojana 228, documents 278, naukri 301, shiksha 198, finance 178, mahila 150, kisan 153.
- Sitemap 995 -> 1495 URL, homepage static prerender 1486+, cache 20261226-seo21 -> seo22 (index.html + app.js). posts.js ab ~8.7 MB — speed split aage ka kaam.
- Test local PASS: node --check posts.js/app.js/api/render.js, 1486 posts/1486 unique id, duplicate description 0, sitemap XML parse 1495, render handler se nayi post 200 + FAQPage, category kisan 200, unknown slug shell 200.
- Upload: files taiyaar karke parent ko di gayin — posts.js, index.html, app.js, sitemap.xml, seo-rank-log.md browser se GitHub upload karne hain, phir live verify (homepage 1486+, nayi post FAQ).

## 700 naye SEO posts — 27 Dec 2026, ~00:02 IST (user order)
- User: "700 or dal do".
- 700 nayi original posts jodi gayin (1486 -> 2186): 14 batch x 50 — documents/digital, kendriya naukri, rajya naukri, shiksha, finance, mahila, kisan, kendriya yojana, UP, anya rajya, swasthya/samajik suraksha, vyapaar/udyam, parivahan/nagrik seva, kanoon/suraksha. Source JSON: new700seo3/batch1-14.json, assemble script new700seo3/assemble.js.
- SEO: keyword-first title, meta description (duplicate 0), tags/keywords, har nayi post par 3-3 FAQ hi+en (FAQ wali posts 690 -> 1390), 2 internal link har post (bad 0), official link har post par. Rakam/date invent nahi — "official portal par check karein". Duplicate id/title/existing overlap 0 (ek cross-batch id takraav rename kiya).
- Category kul: yojana 321, documents 408, naukri 418, shiksha 267, finance 315, mahila 246, kisan 211.
- Sitemap 1495 -> 2195 URL, homepage static prerender 2186+, cache 20261226-seo22 -> 20261227-seo23 (index.html + app.js). posts.js ab ~13 MB — speed split aage ka zaroori kaam.
- Test local PASS: node --check posts.js/app.js/api/render.js, 2186 posts/2186 unique id, sitemap XML parse 2195, render handler se nayi post 200 + FAQPage schema, category kisan 200, unknown slug shell 200.
- Upload: files taiyaar karke parent ko di gayin — posts.js, index.html, app.js, sitemap.xml, seo-rank-log.md browser se GitHub upload karne hain, phir live verify (homepage 2186+, nayi post FAQ).

## 5000 naye SEO posts — 27 Dec 2026, ~00:10 IST (user order)
- User: "5000 pr dal do" -> kul 7186 confirm karke "Ha".
- 5000 nayi original posts jodi gayin (2186 -> 7186): 10 batch x 500 — documents, naukri kendriya, naukri rajya, shiksha, finance, mahila, kisan, yojana kendriya, yojana rajya+UP, vyapaar/parivahan/kanoon/digital. Source JSON: new5000seo4/batch1-10.json, generator gen1-10.js, assemble new5000seo4/assemble.js.
- SEO: keyword-first title, meta description (duplicate 0), 4 tags/keywords, har nayi post par 3-3 FAQ hi+en (FAQ wali posts 1390 -> 6390), 2 internal link har post (bad 0), official sarkari link har post par. Rakam/date/fees/vacancy invent nahi — "official portal par check karein". Duplicate id/title/existing overlap 0, cross-batch takraav 0.
- Category kul: naukri 1418, yojana 1351, documents 1248, finance 945, shiksha 767, mahila 746, kisan 711.
- File split: naye posts posts.js me nahi, nayi files posts2.js (2500 posts, ~14.4 MB) + posts3.js (2500 posts, ~13.8 MB) me hain kyunki ek file ~28 MB GitHub web upload limit (25 MB) se upar thi. index.html dono ko posts.js ke baad load karta hai, api/render.js prerender me teeno padhta hai, vercel.json includeFiles + cache header update. Sitemap 2195 -> 7195 URL, homepage static prerender 7186+, cache 20261227-seo23 -> seo24.
- Test local PASS: node --check posts.js/posts2.js/posts3.js/app.js/api/render.js, 7186 posts/7186 unique id/7186 unique title, sitemap XML parse 7195, render handler se nayi posts (aadhaar-card-online-aavedan, pm-ujjwala-yojana-patraata-shartein-guide, upi-fraud-saavdhani-bhugtan-aam-galtiyan) 200 + FAQPage + FAQ section, category kisan 200, unknown slug shell 200, vercel.json valid.
- Speed note: kul post data ab ~41 MB JS hai — homepage load bhaari hoga, aage lazy-load/category split ka kaam zaroori hai.
- Upload: files taiyaar karke parent ko di gayin — posts2.js, posts3.js (nayi), index.html, app.js, sitemap.xml, api/render.js, vercel.json, seo-rank-log.md browser se GitHub upload karne hain, phir live verify (homepage 7186+, nayi post FAQ). posts.js badla nahi, upload zaroori nahi.

## Run 19 — 27 Dec 2026, ~03:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai; prerender 26 Dec se live hai, index me samay lag raha hai, jhootha rank daava nahi.
- Posts kul: 7186 (posts.js 2186 + posts2.js 2500 + posts3.js 2500). Kul post data ~41 MB JS — pehla page khulne se pehle teeno file download+parse hoti thi, mobile par bhaari.
- Kiya gaya (priority 5 speed — lazy load):
  1. index.html se posts2.js + posts3.js (~29 MB) ke blocking script tag hataye. Pehla render ab sirf posts.js (2186 post, ~13 MB) se hota hai.
  2. app.js background lazy loader: pehle render ke baad idle me posts2.js phir posts3.js load hote hain; poora hote hi current page taaza hota hai (count 2186+ se 7186+, search/category poore) — scroll jagah bani rehti hai, input/admin form me likh rahe user ka page nahi badalta.
  3. Seedha posts2/posts3 wali post khule to prerender content dikhta rehta hai (mitaya nahi jaata), data aate hi asli post render hoti hai; galat slug load ke baad home par jaata hai (pehle jaisa).
  4. Save-data ya 2G connection par auto-load band — category/search/post/admin khulne par hi baaki post load hote hain, taaki data barbaad na ho.
  5. Prerender (crawler) pehle jaisa: api/render.js server par teeno file padhta hai, Google ko poora content milta hai. Admin powers/search/chat/tools same.
  6. Sitemap homepage lastmod 2026-12-27. Cache version 20261227-seo24 -> seo25 (index.html + app.js tools/lazy loader). Script: seo-fix-run19.js (local).
- Test (local): node --check app.js + api/render.js pass, sitemap XML parse 7195 URL; fake-DOM test pass — homepage pehle 2186+ phir lazy ke baad 7186+, posts2 wali post par prerender bana raha phir SPA post render, galat slug home gaya; render handler se posts2 post 200 + FAQPage, category kisan 200 (729 post link), unknown slug shell 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (index.html, app.js, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: posts.js (~13 MB) ka split/lazy ya FAQ bachi ~796 purani posts par; 31 Dec ke baad PPF/bond/RoDTEP freshness. Search Console me homepage + kuch post URL inspection/request-indexing user kare to index tez hoga.
- Upload commit: 620dce6. Live verify PASS (27 Dec ~03:37 IST): homepage 7186+ posts, /post/aadhaar-card-online-aavedan (posts2 wali post) poora body+FAQ ke saath, live app.js me loadExtraPosts lazy loader + seo25 cache version. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 20 — 27 Dec 2026, ~07:31 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai; prerender 26 Dec se live hai, index me samay lag raha hai, jhootha rank daava nahi.
- Posts kul: 7186 (posts.js 2186 + posts2.js 2500 + posts3.js 2500), FAQ wali 6390, bina FAQ purani 796.
- Kamzori mili: category page ka prerender (crawler wala HTML) patla tha — sirf chhota description + post list; app.js wala keyword intro, 3 FAQ aur FAQPage schema crawler ko nahi milta tha (Run 2 ka kaam sirf JS render me tha).
- Kiya gaya (priority 1/2/6 — category prerender parity):
  1. api/render.js me CAT_SEO Hindi intro+FAQ (app.js se hi liya, ek source) — 7 category prerender me ab intro paragraph, kul post count, visible 3 FAQ, FAQPage JSON-LD, CollectionPage description=intro, meta description me post count.
  2. Post Article schema me image (og-image) + articleSection joda.
  3. app.js category meta/OG/Twitter description me bhi post count (prerender se parity).
  4. Sitemap homepage + 7 category lastmod 2026-12-27. Cache version 20261227-seo26 -> seo27 (index.html + app.js loader). Script: seo-fix-run20.js (local).
- Test (local): node --check app.js + api/render.js pass, sitemap XML parse 7195 URL; render handler se 7 category 200 + FAQPage + 3 visible FAQ + saare post link, PM Kisan + posts2 post 200 + FAQPage + image/section, tools/unknown/bad category 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (app.js, index.html, sitemap.xml, seo-rank-log.md, api/render.js), phir live verify.
- Agla kadam: FAQ bina wali 796 purani posts ka agla 25 batch, ya posts.js (~13 MB) split/lazy; 31 Dec ke baad PPF/bond/RoDTEP freshness. Search Console me homepage + kuch post URL inspection/request-indexing user kare to index tez hoga.
- Upload commits: dc993f2 (root files), f1bb43f (api/render.js). Live verify PASS (27 Dec ~07:41 IST): /category/naukri intro+FAQ+list, homepage 7186+, /post/pm-kisan-samman-nidhi poora body+FAQ, sitemap lastmod 2026-12-27. Crawler-text check me bhi category intro + "Kul 1418 post" bina JS ke dikha — prerender kaam kar raha hai. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## AdSense Run 21 — 27 Dec 2026, ~08:07 IST
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai; homepage indexed report hua tha, baaki index me samay lagega, jhootha rank/ads daava nahi.
- AdSense taiyaari me sabse badi kami mili: Privacy Policy, About, Contact, Disclaimer page hi nahi the — AdSense review ke liye ye buniyaadi shart hai.
- Kiya gaya:
  1. Chaar naye page: /about, /contact, /privacy-policy, /disclaimer — Hindi + English, original samagri. About me swatantra site + sarkari nahi + sampadakiya tareeka + sanchaalak ka naam; Contact me email (akyyadavji420@gmail.com — user chahe to badal sakta hai) + OTP/Aadhaar na bhejne ki chetaavni; Privacy me asal tathya (pathak account nahi, page-view ginti Supabase me, localStorage setting, tool browser me, file upload nahi) + bhavishya ke AdSense cookies/DART/opt-out (Google Ads Settings + aboutads.info) ka khulasa; Disclaimer me sarkari nahi + official pushti + loan savdhani.
  2. Prerender: api/render.js renderStaticPage (title/meta/canonical, AboutPage/ContactPage/WebPage + Breadcrumb schema, Hindi+English samagri bina JS ke) + vercel.json rewrites.
  3. SPA: app.js STATIC_PAGES + renderStaticPage, clean route + hash route + click interceptor, bhasha ke hisaab se page.
  4. Footer me chaaro page ke crawlable link (har page se). Sitemap 7195 -> 7199 URL. Cache seo27 -> seo28.
  5. ads.txt abhi nahi lagaya — AdSense publisher ID abhi hai hi nahi, nakli ID invent nahi karna. Approval ke samay asal ID se lagega.
- Test (local): node --check app.js + api/render.js pass, vercel.json valid, sitemap XML parse 7199; render handler se chaaro page 200 + sahi canonical + footer link + ek H1, privacy me DART/AdSense/email, post PM Kisan FAQPage, category naukri Kul 1418, tools 200, galat page id par shell 200. Admin/post data touch nahi.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (app.js, index.html, sitemap.xml, vercel.json, seo-rank-log.md, api/render.js), phir live verify.
- Agla kadam: index aana shuru ho to Search Console me chaaro naye page + flagship post request-indexing; FAQ bina wali 796 purani posts; AdSense aavedan tabhi jab kuch page index + kuch asal traffic dikhe — abhi aavedan jaldi hoga, reject ka khatra.
- Upload commits: 37aab95 (root files), e50ce18 (api/render.js). Live verify PASS (27 Dec ~08:16 IST): /about, /contact, /privacy-policy, /disclaimer chaaro page poori Hindi+English samagri ke saath bina JS ke khule (crawler-text check), privacy me AdSense/DART/opt-out khulasa dikha. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## AdSense Run 22 — 27 Dec 2026, ~10:07 IST (top-100 deepening batch 1)
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec, impressions 25 Dec se shuru report hue the; jhootha rank/ads daava nahi.
- User faisla lagu: naye post band. Top-100 flagship posts (pehli 100 asal posts) ko official data se gehra karna shuru — tracker: goals/sarkari-jaankari-website/hidden_files/top100-deepening-tracker.md (merge/noindex plan bhi wahi).
- Batch 1 me 10 posts gehre hue (10/100): PM Kisan, Ayushman Card, Ration Card UP, Aadhaar Update, PAN Card, UP Police SI, UP Scholarship, Personal Loan savdhani, Voter ID, PM Awas. Har post me patraata/apatraata, dastavej, steps, shulk, aam galtiyaan, internal links aur 2 naye FAQ hi+en (FAQ 3 se 5); body hi lagbhag 2,760-3,500 akshar. Tathya 27 Dec 2026 ko official portal (pmkisan.gov.in, NHA/Sansad uttar, fcs.up.gov.in, UIDAI, Income Tax/Protean, UPPRPB vigyapan 25/2026, scholarship.up.gov.in, RBI digital lending nirdesh, voters.eci.gov.in, pmayg.dord.gov.in) se verify; figure invent nahi.
- Taaza sthiti saaf ki: UP Scholarship 2026-27 aavedan band (keval sthiti/sudhaar/bhugtan), UP Police SI antim tareekh 4 Jan 2027, Ayushman Vay Vandana 70+ cover, Aadhaar shulk ₹75/₹125 aur dastavej update 14 Jun 2027 tak muft, PM Awas official link pmayg.dord.gov.in par taaza.
- Sitemap me in 10 post ka lastmod 2026-12-27, cache seo28 -> seo29. Script: deepen-run22.js (append-block pattern, baaki posts achhoote).
- Test (local): node --check posts.js/app.js/api/render.js pass, 2186 posts/2186 unique, sitemap XML parse 7199 URL; render handler se PM Kisan/UP Scholarship/PM Awas 200 + FAQPage + 27 Dec satyaapan note, category/privacy 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: batch 2 — agle 10 flagship posts (SSC GD se Soil Health Card tak) isi tareeke se; 4 Jan ke baad UP Police SI post band-form sthiti me badalna.

## Run 23 — 27 Dec 2026, ~11:31 IST (top-100 deepening batch 2)
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai, impressions 25 Dec se report hue the; jhootha rank daava nahi.
- Batch 2 me agle 10 flagship posts gehre hue (20/100): SSC GD, SSC CGL, RRB NTPC, IBPS Clerk, UPSSSC PET, Agniveer Army, CTET, Sukanya Samriddhi, PM Matru Vandana, Kanya Sumangala. Har post me taaza sthiti, charan/dastavej/steps, aam galtiyaan, internal links aur 2 naye FAQ hi+en (FAQ 3 se 5); body hi lagbhag 2,400-2,750 akshar. Script: deepen-run23.js (append-block pattern).
- Taaza sthiti official notice se verify (27 Dec 2026): SSC GD PET/PST result 24 Dec — 47,295 DME/DV ke liye, karyakram CRPF par; SSC CGL Tier-I parinaam/Tier-II tareekh abhi ghoshit nahi (tentative Dec tha); RRB NTPC UG CBT-1 2,4,5,6,7,8,9,11 Jan 2027, city slip ~10 din/e-call letter ~4 din pehle; IBPS Clerk pad 23 Dec corrigendum se 11,663 se 14,353, mains 27 Dec, sirf mains ank par allotment (March 2027 tentative), prelims score 30 Dec tak; UPSSSC PET parinaam abhi nahi, score 3 saal maanya; Agniveer final merit ARO-wise jaari, 4 saal seva/25% tak niyamit; CTET 22va sanskaran hua, answer key/parinaam tareekh ghoshit nahi, 90/150 pass, certificate lifetime; Sukanya dar Oct-Dec 2026 me 8.2% (30 Sep 2026 Vitt Mantralaya aadesh); Matru Vandana kist shartein/270 din/Odisha-Telangana sthiti; Kanya Sumangala har charan me aay praman patra anivarya, charan samay. Figure/date invent nahi.
- 5 posts (SSC GD, CGL, NTPC, IBPS, PET, Agniveer, CTET) ke excerpt taaza sthiti par update. Sitemap me in 10 post ka lastmod 2026-12-27 (7199 URL), cache seo29 -> seo30.
- Test (local): node --check posts.js/app.js/api/render.js pass, 2186 posts/2186 unique, duplicate seo description 0, sitemap XML parse 7199; render handler se SSC GD/IBPS/Kanya Sumangala 200 + FAQPage + taaza tathya, category naukri 200, unknown slug shell 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: batch 3 — posts 21-30 (Lakhpati Didi se Jan Dhan tak); 31 Dec ke baad PPF/Sukanya/bond dar freshness; 4 Jan ke baad UP Police SI band-form sthiti.
- Upload commit: b63e66f. Live verify PASS (27 Dec ~11:38 IST): /post/ibps-clerk par 14,353 pad + taaza sthiti + 5 FAQ, /post/ssc-gd-constable par PET/PST result 47,295 + DME/DV jaankari bina JS ke dikhi. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 24 — 27 Dec 2026, ~12:07 IST (top-100 deepening batch 3)
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai, impressions 25 Dec se report hue the; jhootha rank/ads daava nahi.
- Batch 3 me agle 10 flagship posts gehre hue (30/100): Lakhpati Didi, PM Fasal Bima, Kisan Credit Card, PM-KUSUM, Soil Health Card, PM Vishwakarma, PM SVANidhi, PM Mudra, Atal Pension, Jan Dhan. Har post me taaza sthiti, steps/dastavej, aam galtiyaan, internal links aur 2 naye FAQ hi+en (FAQ 3 se 5); body hi lagbhag 2,200-2,700 akshar. Script: deepen-run24.js (append-block pattern, naye post nahi jode).
- Taaza sthiti official source se verify (27 Dec 2026): Lakhpati Didi 3.76 crore (June 2026), lakshya 6 crore March 2029 (PIB 15 Nov 2026); PMFBY Rabi antim tareekh rajya/jila/fasal-wise, helpline 14447, sthaniya nuksan 72 ghante me; KCC seema Rs 3 se 5 lakh ghoshna + 7%/samay par lagbhag 4% + bina guarantee Rs 2 lakh (PIB Mar 2026), 4% kis hisse par bank se pushti ki chetaavni; PM-KUSUM Component-B kendra 30% + rajya kam se kam 30% + kisan adhiktam 40%, 7.5 HP tak, taaza window rajya agency se pushti (MNRE); Soil Health Card 12 mapdand, soilhealth.dac.gov.in (PIB); PM Vishwakarma 18 vyavasay, Rs 15,000 toolkit, Rs 500/roz, Rs 1+2 lakh 5% par; PM SVANidhi punargathan 27 Aug 2025 — Rs 15,000/25,000/50,000, rin 31 March 2030 tak, 7% subsidy (Cabinet/PIB); Mudra Tarun Plus Rs 10-20 lakh sirf chukaye Tarun rin walon ko (24 Oct 2024 se, PIB); Atal Pension 18-40, aaykar dene wale 1 Oct 2022 se apatra, kist udaharan (PIB); Jan Dhan overdraft Rs 10,000, RuPay bima Rs 2 lakh (28.8.2018 ke baad khule khate). Figure/date invent nahi.
- Kuch excerpt taaza sthiti par update. Sitemap me in 10 post ka lastmod 2026-12-27 (7199 URL), cache seo30 -> seo31.
- Test (local): node --check posts.js/app.js/api/render.js pass, 2186 posts/2186 unique, duplicate seo description 0, sitemap XML parse 7199; render handler se Lakhpati Didi/PM SVANidhi 200 + FAQPage + taaza tathya, category kisan 200, privacy 200, unknown slug shell 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: batch 4 — posts 31-40 (Ujjwala se SSC MTS tak); 31 Dec ke baad PPF/Sukanya/bond dar freshness; 4 Jan ke baad UP Police SI band-form sthiti. Bulk templated posts ka merge/noindex plan tracker me hai — Search Console impressions dekhe bina hazaaron URL noindex nahi karna.
- Upload commit: 874073c. Live verify PASS (27 Dec ~12:29 IST, crawler-text check): /post/lakhpati-didi par 3.76 crore + 27 December 2026 taaza sthiti + 5 FAQ bina JS ke dikha. Homepage pehle render par 2186+ dikhta hai (lazy-load ke baad kul 7186). (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 25 — 27 Dec 2026 ~14:07 IST (AdSense team, top-100 batch 4)
- Naye post band rahe. Posts 31-40 gehre hue (kul 40/100): Ujjwala, Driving Licence, Passport, Aay Praman Patra UP, DigiLocker, EPFO UAN, PM Surya Ghar, e-Shram, UPSC Civil Services, SSC MTS/Havaldar. Har post me taaza sthiti/steps/dastavej-shulk/aam galti/internal link + 2 naye FAQ (hi+en, kul 5 FAQ/post), kuch excerpt taaza.
- Tathya verify (27 Dec 2026): Ujjwala 25 lakh aur connection FY2025-26, 1 Jan 2026 tak 10.35 lakh jaari, Rs 300 refill subsidy DBT (Sansad/PIB); Driving Licence kendra shulk LL Rs 150+50, test Rs 300, licence Rs 200, LL 6 mahine/30 din niyam (Parivahan); Passport shulk 1 Jul 2026 se vayask 36 panne Rs 2,500/Tatkal Rs 5,000, 60 panne Rs 3,500/6,000, nabalig Rs 1,750 (Passports Amendment Rules 2026); DigiLocker 78.38 crore upyogkarta, 912 crore+ dastavej (MeitY Year End Review 22 Dec 2026); EPFO UAN 1 Aug 2025 se UMANG face authentication, website OTP activation band; PM Surya Ghar naye aavedan 18 Dec 2026 se ruke (72 lakh + ~28 lakh ULA = 1 crore lakshya, subsidy Rs 30k/60k/78k, seema 31 Mar 2027, MNRE/PIB); e-Shram 31.89 crore panjikaran 18 Aug 2026, card se mahina paisa nahi (PIB); UPSC CSE 2027 calendar — vigyapan 13 Jan, antim tareekh 2 Feb, Prarambhik 23 May, Mukhya 20 Aug 2027. Aay Praman/SSC MTS me taaza figure ka daava nahi — portal/vigyapan pushti ki chetaavni likhi. Figure invent nahi.
- Sitemap me in 10 post ka lastmod 2026-12-27 (7199 URL), cache seo31 -> seo32.
- Test (local): node --check posts.js/app.js/api/render.js pass, 2186 posts/2186 unique, duplicate description 0, sitemap XML parse 7199; render handler se Passport/PM Surya Ghar 200 + FAQPage + taaza tathya, privacy page 200.
- Index sthiti: site:sarkarijaankari.vercel.app khoj me abhi 0 result (Search Console impressions 25 Dec se shuru hone ki email pehle aa chuki hai — dono me antar hai, rank/index ka jhootha daava nahi).
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: batch 5 — posts 41-50 (NSP se Jaati Praman Patra UP tak); 31 Dec ke baad PPF/Sukanya/bond dar freshness; 4 Jan ke baad UP Police SI band-form sthiti. Bulk templated posts ka merge/noindex plan tracker me hai — Search Console impressions dekhe bina hazaaron URL noindex nahi karna.
- Upload commit: bf624d9. Live verify PASS (27 Dec ~14:25 IST): /post/passport-banayein par 1 July 2026 naya shulk Rs 2,500/Tatkal Rs 5,000 aur /post/pm-surya-ghar par naye aavedan ruke hue (1 crore lakshya) dikha. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 26 — 27 Dec 2026, ~15:31 IST (top-100 deepening batch 5)
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai, impressions 25 Dec se report hue the; jhootha rank daava nahi.
- Batch 5 me agle 10 flagship posts gehre hue (50/100): NSP, Ayushman Vay Vandana, PMJJBY, PMSBY, Janm Praman Patra, SSC CHSL, PM Internship, PMEGP, Jan Aushadhi, Jaati Praman Patra UP. Har post me taaza sthiti, steps/dastavej/shulk, aam galtiyaan, internal links aur 2 naye FAQ hi+en (FAQ 3 se 5); body hi lagbhag 2,700-3,660 akshar. Script: deepen-run26.js (append-block pattern, naye post nahi jode).
- Taaza sthiti official source se verify (27 Dec 2026): NSP adhikansh kendriya yojana antim tareekh 31 Dec 2026, sansthan satyaapan 15 Jan 2027, L2 31 Jan 2027, kuchh Top Class 11 Dec band; Ayushman Vay Vandana 1.41 crore card/25.61 lakh bharti 30 Nov tak (PIB 22 Dec), 70+ top-up sajha; PMJJBY Rs 436/18-50/cover 55 tak/30 din lien/December me Rs 228 pro-rata, PMSBY Rs 20/18-70, dono 1 June-31 May, ek khata; Janm panjikaran 21 din muft, 1 Oct 2026 sanshodhan — 1-2 saal DM/SDM, 2 saal se upar Nyayik Magistrate; SSC CHSL 2026 form band, Tier-I 3-31 Dec chal raha, ~2,536 asthayi pad, Tier-II tareekh ghoshit nahi; PM Internship pilot Dec 2026 tak, Rs 9,000 (8,100 DBT + 900 company), ek baar Rs 6,000, 18-25, 6/9 mahine; PMEGP manufacturing Rs 50 lakh/service Rs 20 lakh, subsidy 15-35%, apna 5-10%; Jan Aushadhi 21,960 kendra 30 Nov tak, 2,110 dawai, 50-80% kam daam (PIB Year End Review 16 Dec). Jaati UP me taaza figure ka daava nahi — post ke Rs 15/20 din aur rajya-kendra suchi antar. Figure invent nahi.
- Kuch excerpt taaza sthiti par update. Sitemap me in 10 post ka lastmod 2026-12-27 (7199 URL), cache seo32 -> seo33.
- Test (local): node --check posts.js/app.js/api/render.js pass, kul 7186 posts/7186 unique id, duplicate seo description 0, sitemap XML parse 7199; render handler se NSP/Jan Aushadhi/SSC CHSL 200 + FAQPage + taaza tathya, category/privacy/unknown slug 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: batch 6 — posts 51-60 (SSC Stenographer se Udyam Registration tak); 31 Dec ke baad PPF/Sukanya/bond dar + NSP band-form sthiti; 4 Jan ke baad UP Police SI band-form sthiti. Bulk templated posts ka merge/noindex plan tracker me hai — Search Console impressions dekhe bina hazaaron URL noindex nahi karna.
- Upload commit: 7f8d0c0. Live verify PASS (27 Dec ~15:38 IST): /post/national-scholarship-portal par 31 December 2026 antim tareekh + 5 FAQ, /post/pm-jan-aushadhi par 21,960 kendra tathya, homepage sahi khula. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 27 — 27 Dec 2026, ~16:07 IST (top-100 deepening batch 6)
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai, impressions 25 Dec se report hue the; jhootha rank/ads daava nahi.
- Batch 6 me agle 10 flagship posts gehre hue (60/100): SSC Stenographer, PM Shram Yogi Maandhan, Stand-Up India, Niwas Praman Patra UP, PMKVY, RRB Group D, VB-G RAM G, UP Police Constable 2026, PPF, Udyam Registration. Har post me taaza sthiti, steps/dastavej/shulk, aam galtiyaan, internal links aur 2 naye FAQ hi+en (FAQ 3 se 5); body hi lagbhag 3,130-3,910 akshar. Script: deepen-run27.js (append-block pattern, naye post nahi jode).
- Taaza sthiti official source se verify (27 Dec 2026): SSC Stenographer CBE parinaam 23 Dec — 24,410 skill test ke liye, pad 731 se badhkar 1,170, skill test Jan 2027 aakhiri saptah tentative, Hindi Mangal font; PM-SYM 52,54,217 sadasya 12 Mar 2026 tak (Sansad jawab), exit/mrityu niyam, revival 3 saal; Stand-Up India Cabinet 11 Nov 2026 se 31 Mar 2031 tak, seema Rs 1 crore hi, 2.75 lakh+ loan; Niwas UP validity/renewal nahi naya aavedan, Rs 15 shulk; PMKVY 4.0 28.17 lakh trained 30 Jun 2026 tak (PIB), stipend nahi, 70% upasthiti; RRB Group D CEN 09/2025 22,195 pad, PET suchi 12 Nov 2026, 35,600 wali khabar official nahi — chetaavni likhi; VB-G RAM G Rs 300 kam se kam majdoori, bhatta 1/4 phir 1/2, purana card naye card tak, 5 rajyon ke sookha ilaakon me 175 din; UP Police Constable form 10 Jan 2027 tak, pariksha tareekh ghoshit nahi, maap/daud; PPF 7.1% Oct-Dec 2026 (Vitt Mantralaya 30 Sep aadesh), loan/nikasi/band khata niyam, 5 tareekh niyam; Udyam 7,41,95,939 panjikaran 31 Dec 2025 tak (Sansad), nayi MSME seemayein 1 Apr 2025 se, Udyam Assist. Figure invent nahi; unverified aankde (RRB 35,600, Udyam live counter) fact ke roop me nahi likhe.
- Kuch excerpt taaza sthiti par update. Sitemap me in 10 post ka lastmod 2026-12-27 (7199 URL), cache seo33 -> seo34.
- Test (local): node --check posts.js/app.js/api/render.js pass, 2186 posts/2186 unique id, sitemap XML parse 7199; render handler se SSC Stenographer/UP Police Constable/Udyam 200 + FAQPage + 27 Dec taaza tathya, category/privacy/unknown slug 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: batch 7 — posts 61-70 (UP Vidhva Pension se One Stop Centre tak); 31 Dec ke baad PPF/Sukanya/bond dar + NSP band-form sthiti; 4 Jan ke baad UP Police SI, 10 Jan ke baad UP Police Constable band-form sthiti. Bulk templated posts ka merge/noindex plan tracker me hai — Search Console impressions dekhe bina hazaaron URL noindex nahi karna.
- Upload commit: c549af0. Live verify PASS (27 Dec ~16:19 IST): /post/ssc-stenographer par 23 December 2026 parinaam + 24,410 ummeedwar, /post/up-police-constable-2026 par form 10 January 2027 tak + pariksha tareekh ghoshit nahi — dono live dikhe. (Ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Run 28 — 27 Dec 2026, ~18:07 IST (top-100 deepening batch 7)
- Index check: `site:sarkarijaankari.vercel.app` search me ab bhi 0 result. Search Console verified + sitemap Success 24 Dec ko ho chuka hai, impressions 25 Dec se report hue the; jhootha rank/ads daava nahi.
- Batch 7 me agle 10 flagship posts gehre hue (70/100): UP Vidhva Pension, IBPS PO, SBI Clerk, RRB ALP, RRB Technician, Delhi Police Constable, Agniveer Vayu, Ladli Behna MP, Maiya Samman Jharkhand, One Stop Centre Sakhi. Har post me taaza sthiti, steps/dastavej/shulk, aam galtiyaan, internal links aur 2 naye FAQ hi+en (FAQ 3 se 5); excerpt taaza. Script: deepen-run28.js (append-block pattern, naye post nahi jode).
- Taaza sthiti official source se verify (27 Dec 2026): UP Vidhva Pension dar Rs 1,000 hi, Rs 1,500 ka aadesh nahi mila, budget Rs 3,500 crore/38.59 lakh; IBPS PO XVI mains parinaam ke baad sakshatkar, aabantan Jan 2027 tentative; SBI Clerk 2026 chakr 7,680 pad, mains ho chuka, December naye-form ki khabar official vigyapan se pakki nahi — chetaavni likhi; RRB ALP CEN 01/2025 CBAT parinaam 16-18 Dec, 10,970 pad, DV/medical agla, scorecard 15 din; RRB Technician CEN 02/2025 6,238 pad, Dec me ADV/part-panel; Delhi Police Constable antim parinaam 21 Dec — 6,907/7,201, DME agla, representation 1 mahina; Agniveervayu 02/2027 Phase-I parinaam 18 Dec login-only; Ladli Behna 43vi kist 13 Dec Rs 1,500 x 1,24,78,937, panjikaran band; Maiya Samman Dec 28vi kist ki tareekh 19 Dec tak ghoshit nahi, sarvajanik sthiti khoj nahi, helpline 1800-890-0215; One Stop Centre 991 chal rahe (Aug 2026, Sansad Q.2070), 181/112. Figure invent nahi; takraane wale aankde (SBI naya form, RRB Technician 2026 pad) fact ke roop me nahi likhe.
- Sitemap me in 10 post ka lastmod 2026-12-27 (7199 URL), cache seo34 -> seo35.
- Test (local): node --check posts.js/app.js/api/render.js pass, kul 7186 posts/7186 unique id, duplicate seo description 0, sitemap XML parse 7199; render handler se Delhi Police/Ladli Behna/One Stop Centre 200 + FAQPage + taaza tathya, category mahila/privacy/unknown slug 200.
- Upload: GitHub GSMAKY/sarkari-jaankari-website (posts.js, index.html, app.js, sitemap.xml, seo-rank-log.md), phir live verify.
- Agla kadam: batch 8 — posts 71-80 (e-NAM se CIBIL muft check tak); 31 Dec ke baad PPF/Sukanya/bond dar + NSP band-form sthiti; 4 Jan ke baad UP Police SI, 10 Jan ke baad UP Police Constable band-form sthiti. Bulk templated posts ka merge/noindex plan tracker me hai — Search Console impressions dekhe bina hazaaron URL noindex nahi karna.
