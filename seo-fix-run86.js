// Run 86 (31 Dec 2026): post se uske rajya page ka internal link.
// Audit: 2,107 rajya-vishesh post hain (UP 593, Bihar 236, MP 231...),
// lekin koi post apne /state/<code> page ko link nahi karti thi —
// rajya page ko sirf state-index/footer se link milta tha, isliye
// khaaskar chhote rajya page (1-5 post wale) kamzor the.
// Sudhaar: prerender (api/render.js) me post ke ant me rajya line +
// link, SPA (app.js) me post-meta me rajya badge link. "all" (poore
// Bharat) wali 5,079 post par kuch nahi badla. Stored content/figure
// nahi badla. Cache seo93 -> seo94.
const fs = require("fs");
const path = require("path");
const root = __dirname;

function patch(file, pairs) {
  const fp = path.join(root, file);
  let s = fs.readFileSync(fp, "utf8");
  const before = s;
  for (const [from, to] of pairs) {
    if (s.includes(to)) continue; // idempotent
    if (!s.includes(from)) throw new Error(file + ": anchor nahi mila: " + from.slice(0, 80));
    s = s.replace(from, to);
  }
  if (s !== before) fs.writeFileSync(fp, s);
  console.log(file, s !== before ? "patched" : "already ok");
}

// 1) api/render.js: post ka rajya pehchano + article ke ant me rajya link
patch("api/render.js", [
  [
    "  const faq = dedupeFaq(seo.hiFaq);",
    "  const faq = dedupeFaq(seo.hiFaq);\n" +
      "  // Run 86: rajya-vishesh post se uske /state page ka internal link.\n" +
      "  const st = STATES.find((x) => x[0] === normState(post.state));",
  ],
  [
    '      : "") +\n    `</article>` +',
    '      : "") +\n' +
      "    (st\n" +
      '      ? `<p>📍 <b>${esc(st[1])} (${esc(st[2])})</b> — <a href="/state/${esc(st[0])}">${esc(st[1])} ki saari sarkari yojana, naukri aur chhatravritti jaankari</a></p>`\n' +
      '      : "") +\n' +
      "    `</article>` +",
  ],
]);

// 2) app.js: post-meta me rajya badge link (SPA me bhi wahi internal link)
patch("app.js", [
  [
    '<span class="post-date">📅 ${esc(fmtDate(p.date))}</span>',
    '${(() => { const sc = postState(p); return sc && sc !== "all" && STATES.some(x => x[0] === sc) ? `<a class="badge" href="/state/${esc(sc)}">📍 ${esc(stateName(sc))}</a>` : ""; })()}<span class="post-date">📅 ${esc(fmtDate(p.date))}</span>',
  ],
]);

// 3) styles.css: badge link par underline na aaye
patch("styles.css", [
  [
    ".post-meta{display:flex;",
    ".post-meta a.badge{text-decoration:none}\n.post-meta{display:flex;",
  ],
]);

// 4) Cache version seo93 -> seo94 (index.html + app.js)
for (const file of ["index.html", "app.js"]) {
  const fp = path.join(root, file);
  const s = fs.readFileSync(fp, "utf8");
  if (s.includes("20261231-seo93")) {
    fs.writeFileSync(fp, s.split("20261231-seo93").join("20261231-seo94"));
    console.log(file, "cache -> 20261231-seo94");
  } else {
    console.log(file, "cache already bumped");
  }
}
