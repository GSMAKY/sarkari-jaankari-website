/* Run 79 (30 Dec 2026): crawl safai.
   1) robots.txt me /api/ band — /api/render?... wale duplicate URL
      crawl/index na hon; asal saaf URL (/post/..., /category/...)
      pehle jaise khule hain. /saved ko band NAHI kiya (band karne se
      Google uska noindex padh hi nahi payega), aur /search landing
      indexable hai (sirf ?q= parinaam noindex hain) isliye woh
      sitemap me sahi hai — audit me ye jaanch karke chhoda gaya.
   2) manifest.webmanifest ka "saved" shortcut purane hash URL
      (/#/saved) par tha, saaf URL (/saved) kiya.
   Naye post nahi, content/figure nahi badla, admin powers same.
   Idempotent: dobara chalane par kuch nahi badalta. */
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);

/* ---------- robots.txt: /api/ crawl band ---------- */
let robots = read("robots.txt");
if (!/^Disallow: \/api\/$/m.test(robots)) {
  robots = robots.replace(
    "Disallow: /admin\n",
    "Disallow: /admin\nDisallow: /api/\n"
  );
  write("robots.txt", robots);
  console.log("robots.txt: Disallow /api/ joda");
} else {
  console.log("robots.txt: /api/ pehle se band hai, chhoda");
}

/* ---------- manifest: saved shortcut saaf URL ---------- */
let manifest = read("manifest.webmanifest");
if (manifest.includes('"/#/saved"')) {
  write("manifest.webmanifest", manifest.split('"/#/saved"').join('"/saved"'));
  console.log("manifest.webmanifest: saved shortcut /saved kiya");
} else {
  console.log("manifest.webmanifest: shortcut pehle se saaf hai, chhoda");
}

/* ---------- cache bump seo86 -> seo87 ---------- */
for (const f of ["index.html", "app.js"]) {
  const s = read(f);
  if (s.includes("20261230-seo86")) {
    write(f, s.split("20261230-seo86").join("20261230-seo87"));
    console.log(f + ": cache seo87");
  }
}
console.log("Run 79 script poora");
