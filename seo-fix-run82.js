/* Run 82 (30 Dec 2026): bade preview ki anumati wala robots meta.
   Audit me mila: indexable page par sirf "index, follow" tha.
   Google ka default image preview chhota hota hai aur snippet ki
   lambai bhi seemit rehti hai; max-image-preview:large se badi
   tasveer wala preview (Discover/search card) sambhav hota hai aur
   max-snippet:-1 / max-video-preview:-1 se poora snippet dikh sakta
   hai. Ye sirf anumati hai — rank ka daava nahi, Google khud tay
   karta hai kya dikhayega.
   Lagu teen jagah, taaki teeno raaste ek jaise rahen:
   index.html (homepage static), api/render.js ka default (post/
   category/state/job-alert/search-landing/tools/static prerender),
   app.js route() ka reset (SPA navigation).
   noindex wale page (search?q= parinaam, /saved, galat slug 404)
   bilkul nahi badle — wo pehle jaise noindex,follow rahenge.
   Saath me shell head me og:locale:alternate en_IN (site Hindi+
   English dono hai) aur twitter:image:alt joda; prerender shell se
   hi banta hai isliye har page par apne aap aayega.
   Cache seo89 -> seo90. Naye post nahi, figure/content nahi badla,
   admin powers same. Idempotent. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);

const RICH = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

function patch(file, pairs) {
  let s = read(file);
  for (const [from, to] of pairs) {
    if (s.includes(to)) continue; // pehle se lagu — idempotent
    if (!s.includes(from)) throw new Error(file + " me pattern nahi mila: " + from.slice(0, 80));
    s = s.split(from).join(to);
  }
  write(file, s);
}

/* ---------- index.html ---------- */
patch("index.html", [
  [
    '<meta name="robots" content="index, follow">',
    `<meta name="robots" content="${RICH}">`,
  ],
  [
    '<meta property="og:locale" content="hi_IN">',
    '<meta property="og:locale" content="hi_IN">\n<meta property="og:locale:alternate" content="en_IN">',
  ],
  [
    '<meta name="twitter:image" content="https://sarkarijaankari.vercel.app/og-image.png">',
    '<meta name="twitter:image" content="https://sarkarijaankari.vercel.app/og-image.png">\n<meta name="twitter:image:alt" content="Sarkari Jankari — yojana, naukri, dastavej aur loan jaankari">',
  ],
]);

/* ---------- api/render.js (sirf default; noindex wale untouched) ---------- */
patch("api/render.js", [
  [
    '`<meta name="robots" content="${esc(robots || "index, follow")}">`',
    `\`<meta name="robots" content="\${esc(robots || "${RICH}")}">\``,
  ],
]);

/* ---------- app.js (route reset) ---------- */
patch("app.js", [
  [
    'setRobotsMeta("index, follow");',
    `setRobotsMeta("${RICH}");`,
  ],
]);

/* ---------- cache seo89 -> seo90 ---------- */
for (const f of ["index.html", "app.js"]) {
  const s = read(f);
  if (s.includes("20261230-seo89")) write(f, s.split("20261230-seo89").join("20261230-seo90"));
}
console.log("run82 patch done");
