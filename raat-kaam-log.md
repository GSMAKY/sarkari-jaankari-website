# Sarkari website — raat bhar kaam log (22-23 Dec 2026)

Baseline (22 Dec 2026, 23:33 IST, pehle run se pehle): kul 36 post live.
Live: https://sarkari-jaankari-website.vercel.app
Schedule: sarkari-website-raat-kaam, har 2 ghante, pehla run 23 Dec 00:07 IST.
23 Dec subah 8:00 IST ke baad final report dekar schedule band karna hai.

Baseline post id (in par duplicate post mat banao):
pm-kisan-samman-nidhi, ayushman-bharat-card, ration-card-up, aadhaar-update, pan-card-banayein, up-police-si-bharti, up-scholarship, personal-loan-savdhani, voter-id-banayein, pm-awas-yojana, ssc-gd-constable, ssc-cgl, rrb-ntpc, ibps-clerk, upsssc-pet, agniveer-army, ctet, sukanya-samriddhi, pm-matru-vandana, kanya-sumangala-up, lakhpati-didi, pm-fasal-bima, kisan-credit-card, pm-kusum, soil-health-card, pm-vishwakarma, pm-svanidhi, pm-mudra-loan, atal-pension, jan-dhan-khata, ujjwala-yojana, driving-licence, passport-banayein, aay-praman-patra-up, digilocker, epfo-uan

## Runs
(har run yahan likhe: samay IST, post pehle/baad, jodi gayi post, theek ki gayi kamiya, live verify hua ya sirf local)

### Run 1 — 23 Dec 2026, 00:07 IST (scheduled)
- Post pehle: 41 (baseline 36 + raat se pehle judi 5: pm-surya-ghar, eshram-card, upsc-civil-services, ssc-mts-havaldar, national-scholarship-portal)
- Post baad me: 46
- Jodi gayi 5 post: ayushman-vay-vandana (70+ ₹5 lakh cover), pm-jeevan-jyoti-bima (₹436/₹2 lakh), pm-suraksha-bima (₹20/₹2 lakh), janm-praman-patra (21 din muft panjikaran), ssc-chsl (12th pass LDC/JSA/DEO). Jaankari PIB/Jan Suraksha/SSC notification/CRS se check ki, apne shabdon me Hindi+English.
- Theek ki gayi kamiya: sitemap.xml me lastmod 2026-12-23 joda (pehle nahi tha); index.html me meta robots + og:locale joda; JSON-LD me url/inLanguage joda; cache version raat1 -> raat2. Saari 41 purani post me title/excerpt/body/official link maujood paya, duplicate id nahi.
- Test: node --check posts.js/app.js pass, kul 46 post, duplicate nahi.
- Upload: GitHub commit fc505b0 (posts.js, index.html, sitemap.xml).
- Live verify: HAAN — live posts.js?v=20261223-raat2 me 5 nayi post id mili, homepage raat2 load karta hai, sitemap lastmod live hai. https://sarkari-jaankari-website.vercel.app

### Run 2 — 23 Dec 2026, 02:07 IST (scheduled)
- Post pehle: 46
- Post baad me: 51
- Jodi gayi 5 post: pm-internship-scheme (18–25 saal, March 2026 naye niyam: ₹9,000 mahina, 6–9 mahine, ₹6,000 grant), pmegp-yojana (15%–35% margin money subsidy, manufacturing ₹50 lakh / service ₹20 lakh project seema), pm-jan-aushadhi (generic dawai branded se 50%–90% sasti), jaati-praman-patra-up (e-District e-Sathi, ₹15 online / ₹30 CSC, 20 din samay seema), ssc-stenographer (12th pass, Grade C 100 wpm / Grade D 80 wpm, shulk ₹100). Jaankari PIB/Sansad jawab/official portal FAQ se check ki, apne shabdon me Hindi+English, naukri post me pad/vetan/fees/tareekh table ke saath.
- Theek ki gayi kamiya: og:image pehle logo.svg tha (WhatsApp/Facebook SVG share preview nahi dikhate) — 1200x630 tiranga og-image.png banaya, og:image:width/height/alt joda; twitter card summary se summary_large_image kiya aur twitter title/description/image joda; post khulne par og:title/og:description/og:url aur twitter title/description ab post ke hisaab se update hote hain (pehle share preview hamesha homepage wala rehta tha); meta description/keywords me naye topic jode; cache version raat2 -> raat3.
- Test: node --check posts.js/app.js pass, kul 51 post, duplicate id nahi, saari post me title/excerpt/body/official https link maujood.
- Upload: GitHub commit 50e05e3 (posts.js, app.js, index.html, og-image.png) main branch par.
- Live verify: HAAN — live homepage raat3 cache version load karta hai, live posts.js me 5 nayi post id mili, homepage par 51+ post aur PM Internship/SSC Stenographer dikhe, og-image.png live 200 image/png. https://sarkari-jaankari-website.vercel.app

### Run 3 — 23 Dec 2026, 04:07 IST (scheduled)
- Post pehle: 51
- Post baad me: 56
- Jodi gayi 5 post: pm-shram-yogi-maandhan (60 saal ke baad ₹3,000 mahina, yogdan ₹55–₹200), stand-up-india-loan (mahila/SC/ST pehla karobar, ₹10 lakh–₹1 crore), niwas-praman-patra-up (e-District, ₹15 online / ₹30 CSC, 20 din), pmkvy-kaushal-vikas (muft skill training, 15–45 saal), rrb-group-d (10th/ITI, Level 1 basic ₹18,000, shulk ₹500/₹250). Jaankari PIB/Sansad jawab/official portal se check ki, apne shabdon me Hindi+English, naukri post me pad/vetan/fees/tareekh table ke saath.
- Theek ki gayi kamiya: post se homepage wapas aane par og/twitter share preview purani post wala reh jata tha — route() me ab og:title/description/type/url, twitter title/description aur canonical homepage par reset hote hain; post page par og:type=article aur canonical post ke URL par set hota hai (pehle canonical hamesha homepage tha); meta keywords me naye topic jode; cache version raat3 -> raat4. Official links curl se check kiye — kai sarkari site bot ko block/timeout karti hain (403/000), isliye unhe toota nahi mana gaya, koi link badla nahi.
- Test: node --check posts.js/app.js pass, kul 56 post, duplicate id nahi, saari post me title/excerpt/body/official https link maujood.
- Upload: GitHub commit 415d10b (posts.js, app.js, index.html) main branch par.
- Live verify: HAAN — live homepage par 56+ post, Latest Jobs me RRB Group D post dikhi, site search me PM Shram Yogi Maandhan post mili, committed index.html me raat4 cache version hai. https://sarkari-jaankari-website.vercel.app

### Run 4 — 23 Dec 2026, 06:07 IST (scheduled)
- Post pehle: 56
- Post baad me: 61
- Jodi gayi 5 post: vb-gram-g-rozgar (NREGA ki jagah 1 July 2026 se VB-G RAM G, 125 din guarantee, UP ₹300 roz), up-police-constable-2026 (2,954 pad, 12th pass, fee ₹500/₹400, antim tareekh 10 Jan 2027), ppf-khata (7.1% Oct–Dec 2026, ₹500–₹1,50,000 saal, 15 saal), udyam-registration (MSME panjikaran muft, Aadhaar OTP + PAN), up-vidhva-pension (₹1,000 mahina, teen mahine me ₹3,000, aay seema ₹2 lakh). Jaankari official notice/portal aadharit sroton se check ki, apne shabdon me Hindi+English, naukri post me pad/vetan/fees/tareekh table ke saath.
- Theek ki gayi kamiya: homepage ke search/quick-links/latest-updates aria-label sirf English me the — ab Hindi mode me Hindi label; chat bot ki "in vishayon par poochh sakte hain" list purani thi — NREGA/PPF/Udyam/pension/UP Police bharti jode; meta keywords me naye topic jode; ek hi tareekh wali nayi post homepage ke Latest Jobs/ticker me peeche reh jati thi (nayi Constable post pehle sirf search me dikhi) — allPosts me same-date par sabse nayi post pehle dikhne ka fix lagaya; cache version raat4 -> raat6.
- Test: node --check posts.js/app.js pass, kul 61 post, duplicate id nahi, nayi post me title/excerpt/body/official https link maujood.
- Upload: GitHub commit 301d7d7 (posts.js, app.js, index.html) aur fix commit 4ec3e43 (app.js, index.html) main branch par.
- Live verify: HAAN — live homepage par 61+ post, Latest Jobs me sabse upar UP Police Constable Bharti 2026 dikhi, live posts.js me nayi post id mili. https://sarkari-jaankari-website.vercel.app

### Final Run — 23 Dec 2026, 08:07 IST (scheduled, 8:00 ke baad)
- Nayi post nahi jodi (band karne ka niyam).
- Post kul: 61 (posts.js se verify). Baseline 36 se kul +25; raat ke 4 scheduled run me +20, usse pehle +5.
- Live verify: HAAN — https://sarkari-jaankari-website.vercel.app khula.
- Schedule band: cron.update se sarkari-website-raat-kaam enabled=false, cron.view se verify (enabled: false).
- Final report user ko is run ke result me di gayi.

## Roz ki 25 post — 23 Dec 2026, 09:58 IST (scheduled sarkari-roz-25-post)
- Post pehle: 61, baad me: 86 (+25, duplicate id nahi).
- Jodi gayi 25 post: naukri 6 (ibps-po, sbi-clerk, rrb-alp, rrb-technician, delhi-police-constable, agniveer-vayu — sab me pad/vetan/fees/tareekh table, band form band hi likha), mahila 3 (ladli-behna-mp ₹1,500, maiya-samman-jharkhand ₹2,500, one-stop-centre-sakhi helpline 181), kisan 3 (e-nam, agriculture-infrastructure-fund 3% byaaj chhoot, pm-matsya-sampada 40%-60%), documents 4 (abha-health-id, apaar-id, udid-disability-card, up-bhulekh-khatauni), finance 3 (nps-pension, mahila-samman-savings — naya khata band saaf likha, cibil-score-free-check), shiksha 3 (jnvst-navodaya-admission, vidya-lakshmi-education-loan, pm-yasasvi-scholarship), yojana 3 (jal-jeevan-mission, swachh-bharat-shauchalay ₹12,000, one-nation-one-ration-card). Jaankari official vigyapan/portal aadharit sroton se check ki, apne shabdon me Hindi+English, har post me labh/yogyata/dastavej table aur official link.
- Agency-agents tarika: engineering-frontend-developer (mobile-first, accessibility, minimal change) aur marketing-seo-specialist/content-creator (duplicate primary keyword nahi, search intent, E-E-A-T official link) padhkar lagaya, script nahi chalaya.
- Theek ki gayi kami: rajya suchi me Jharkhand nahi tha (Maiya Samman post ke liye joda), chat bot ki vishay suchi me naye topic jode, meta keywords badhaye, cache version raat6 -> roz1. Tiranga theme barkarar.
- Test: node --check posts.js/app.js pass, kul 86 post, duplicate nahi, saari post me title/excerpt/body/official https link, naukri post me jobInfo maujood.
- Upload: GitHub commit d6153e9 (posts.js, app.js, index.html, raat-kaam-log.md) main branch par.
- Live verify: HAAN — homepage 20261223-roz1 cache version load karta hai, live posts.js me kul 86 post aur nayi post id (ibps-po, ladli-behna-mp, maiya-samman-jharkhand, jnvst-navodaya-admission, one-nation-one-ration-card) mili, homepage HTTP 200. https://sarkari-jaankari-website.vercel.app

## Roz ki 25 post — 24 Dec 2026, 09:58 IST (scheduled sarkari-roz-25-post)
- Post pehle: 811 (aaj subah ke bulk kaam ke baad), baad me: 836 (+25, duplicate id nahi).
- Jodi gayi 25 post: mahila 9 (subhadra-yojana-odisha Rs 10,000/saal, annapurna-bhandar-west-bengal Rs 3,000/mahina — Lakshmir Bhandar ki jagah saaf likha, kanyashree-kanyaratna-west-bengal K1 Rs 1,000/K2 Rs 25,000, gruha-lakshmi-karnataka Rs 2,000, magalir-urimai-thogai-tamil-nadu Rs 1,000, orunodoi-assam Rs 1,250, vahli-dikri-gujarat kul Rs 1,10,000, lic-bima-sakhi-yojana stipend Rs 7,000/6,000/5,000 lakshya shart ke saath, palna-anganwadi-creche 6 mahine-6 saal), kisan 4 (national-mission-natural-farming Rs 4,000/acre, gobardhan-cbg-yojana Rs 2 crore/TPD tak, pm-pranam-yojana rajya ko 50% anudan — kisan ko seedha paisa nahi aur abhi bhugtan nahi hua, ye saaf likha, nmeo-oil-palm-mission Rs 29,000/hectare tak), finance 3 (startup-india-seed-fund-sisfs — naye aavedan 31 May 2026 se band saaf likha, credit-guarantee-startups-cgss Rs 20 crore tak, msme-zed-certification 80% tak subsidy), documents 5 (iec-import-export-code-dgft Rs 500, company-llp-registration-mca SPICe+/FiLLiP, partnership-firm-registration-up Rs 5,000, rent-agreement-registration-up Oct 2026 slab, succession-certificate-court), naukri 2 (upsc-ese-engineering-services-bharti lagbhag 480 pad form band, ssc-jht-hindi-translator-bharti 303 asthayi pad form band — dono me pad/vetan/fees/tareekh table), shiksha 2 (nmms-national-means-merit-scholarship Rs 12,000/saal, inspire-manak-award Rs 10,000). Jaankari official portal/PIB/Sansad jawab aadharit sroton se check ki, apne shabdon me Hindi+English, har post me labh/yogyata/dastavej table aur official link. Band form/khidki band hi likha, rakam/tareekh invent nahi ki.
- Agency-agents tarika: engineering-frontend-developer (minimal change, accessibility) aur marketing-seo-specialist (duplicate primary keyword nahi, search intent, E-E-A-T official link) padhkar lagaya, script nahi chalaya.
- Theek ki gayi kami: rajya suchi me Odisha, Tamil Nadu, Assam, Gujarat nahi the (nayi rajya poston ke liye jode), sitemap me 25 nayi post ke URL jode (kul 845 URL), cache version 20261224-seo3 -> 20261224-roz2. Tiranga theme barkarar.
- Test: node --check posts.js/app.js pass, kul 836 post, duplicate nahi, saari post me title/excerpt/body/official https link, nayi naukri post me jobInfo maujood.
- Upload: GitHub commit 2d6408e (posts.js, app.js, index.html, sitemap.xml, raat-kaam-log.md) main branch par.
- Live verify: HAAN — live posts.js?v=20261224-roz2 me nayi post id (subhadra-yojana-odisha, inspire-manak-award) mili, homepage khula. https://sarkarijaankari.vercel.app

## Roz ki 25 post — 25 Dec 2026, 09:58 IST (scheduled sarkari-roz-25-post)
- Post pehle: 836, baad me: 861 (+25, duplicate id nahi).
- Jodi gayi 25 post: yojana 8 (pm-awas-urban-2 Rs 2.5 lakh/byaaj chhoot, amrut-2-mission, pm-cares-for-children Rs 10 lakh, namaste-scheme-safai-karamchari Rs 5 lakh subsidy/helpline, pm-ajay-yojana, smart-cities-mission-sthiti — 31 March 2025 samapan saaf likha, pm-gati-shakti-yojana — nagad yojana nahi saaf likha), shiksha 5 (sainik-school-admission-aissee — form band, pariksha 31 Jan 2027; pm-usha-uchchatar-shiksha; samarth-textile-training March 2027 tak; national-fellowship-sc-students 2,000 slot — rakam pakki na hone par nahi likhi; national-overseas-scholarship-sc 125 slot), finance/documents 9 (msme-samadhaan-odr-portal — Samadhaan ki jagah ODR, udyam-assist-platform bina PAN/GST, pm-mitra-textile-park Lucknow sahit 7 park, national-handloom-development-programme, khadi-gramodyog-vikas-yojana, coir-vikas-yojana 2030-31, apeda-export-registration-rcmc Rs 5,900, epcg-scheme-export zero duty, rodtep-scheme-export — 31 Dec 2026 tak saaf likha, venture-capital-fund-sc 4% Rs 15 crore tak), kisan 3 (animal-husbandry-infrastructure-fund 3% — 31 March 2026 ke baad vistar apakki saaf likha, pm-kisan-sampada-yojana 35-50% EoI par, silk-samagra-2-yojana). Jaankari PIB/ministry/official portal se check ki, apne shabdon me Hindi+English, har post me labh/yogyata/dastavej table aur official link. Pakki jaankari na milne par rakam/dastavej suchi invent nahi ki.
- Agency-agents tarika: engineering-frontend-developer (minimal change, accessibility) aur marketing-seo-specialist (duplicate primary keyword nahi, search intent, E-E-A-T official link) padhkar lagaya, script nahi chalaya.
- Theek ki gayi kami: sitemap me 25 nayi post ke URL jode (kul 870 URL), cache version 20261225-seo9 -> 20261225-roz3 (index.html + app.js tools loader). Tiranga theme barkarar.
- Test: node --check posts.js/app.js pass, kul 861 post, 861 unique id, saari post me title/excerpt/body/official https link.
- Upload: GitHub commit ccd663a (posts.js, app.js, index.html, sitemap.xml, raat-kaam-log.md) main branch par.
- Live verify: HAAN — homepage par 861+ post, /post/pm-awas-urban-2 aur /post/rodtep-scheme-export poori body ke saath khule, cache 20261225-roz3 live. https://sarkarijaankari.vercel.app (ye hash wali line local log me hai; repo wale log me agle upload ke saath chali jayegi.)

## Roz ki 25 post — 26 Dec 2026, 09:58 IST (scheduled sarkari-roz-25-post)
- Post pehle: 861, baad me: 886 (+25, duplicate id nahi).
- Jodi gayi 25 post: yojana 11 (pm-e-drive-yojana Rs 2,500/kWh adhiktam Rs 5,000, 31 March 2028 tak fund seemit, L5 band saaf likha; pm-ebus-sewa 10,000 bus 116 shahar, UP shaamil nahi saaf likha; national-green-hydrogen-mission Rs 19,744 crore 5 MMT lakshya; bharatnet-phase-3 Rs 1,39,579 crore; national-ayush-mission 2026-27 Rs 1,300 crore; pm-abhim-health-infrastructure Rs 64,180 crore; day-nulm-shahari-ajeevika-sthiti — 30 Sep 2024 band saaf likha, PM SVANidhi vikalp; rashtriya-gram-swaraj-abhiyan revamped avadhi 2025-26 tak saaf likha; jal-shakti-abhiyan-catch-the-rain 2026 roop; national-clean-air-programme-ncap 130 shahar; sugamya-bharat-abhiyan-accessible-india — SIPDA me sama gaya saaf likha), kisan 6 (digital-agriculture-mission-agristack Farmer ID 11 crore, UP portal; pm-dhan-dhaanya-krishi-yojana 100 jile alag form nahi; mission-aatmanirbharta-pulses-dalhan arhar/urad/masoor 100% kharid, 2026-27 MSP; mission-organic-value-chain-ner keval poorvottar Rs 46,500/hectare; sub-mission-agricultural-mechanisation-smam 40-50% subsidy; national-mission-edible-oils-oilseeds Rs 10,103 crore), shiksha 5 (pm-setu-iti-upgradation 1,000 ITI Rs 60,000 crore; jan-shikshan-sansthan 15-45 saal fees niyam; ullas-nav-bharat-saksharta 15+; nipun-bharat-mission kaksha 3 lakshya; swayam-plus-courses muft/paid aur credit shart saaf likha), documents 2 (egramswaraj-portal panchayat paisa online; svamitva-yojana-property-card 2.72 crore card, avadhi sthiti saaf likha), finance 1 (fame-india-ev-subsidy-sthiti — FAME-II 31 March 2024 band saaf likha). UP Bhagyalakshmi ki official pushti kamzor mili, isliye woh post nahi banayi, rakam invent nahi ki. Jaankari PIB/Sansad jawab/official portal se check ki, apne shabdon me Hindi+English, har post me labh/yogyata/dastavej table aur official link.
- Agency-agents tarika: engineering-frontend-developer (minimal change, accessibility) aur marketing-seo-specialist (duplicate primary keyword nahi, search intent, E-E-A-T official link) padhkar lagaya, agency script nahi chalaya.
- Theek ki gayi kami: sitemap me 25 nayi post ke URL jode (kul 895 URL), homepage static count/taaza list 886 par update (seo-fix-run14 dobara), cache version 20261226-seo16 -> 20261226-roz4 (index.html + app.js tools loader). Tiranga theme barkarar.
- Test: node --check posts.js/app.js pass, kul 886 post, 886 unique id, saari post me title/excerpt/body/official https link.
