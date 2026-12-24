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
- Dusra live test (browser): homepage se click par clean URL + post + back button PASS, lekin direct /post/... kholne par page blank/unstyled — wajah index.html me relative asset path (styles.css, app.js) jo /post/ ke andar dhundhe ja rahe the. Fix: saare asset path absolute (/styles.css, /app.js, /logo.svg), cache 20261224-seo2. Iske baad direct post link dobara verify karna hai.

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
