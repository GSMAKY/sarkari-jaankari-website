/* SEO Run 68 — 29 Dec 2026: posts.js speed split.
   posts.js (~14 MB, 2186 post) pehle page ke saath blocking load hota tha.
   Ab posts.js me sirf pehle 500 flagship post rehte hain; baaki 1686
   posts1.js me jaate hain jo app.js background me lazy load karta hai
   (posts2/posts3 wala hi pattern). Prerender (api/render.js) chaaro
   file padhta hai, isliye Google ko poora content milta rehta hai.
   ZAROORI: aage ke sudhaar/append block posts.js ke ant me MAT jodo —
   wahan sirf pehle 500 post hain. Naya append block posts3.js ke ant
   me jodo (sabse aakhir me load hota hai, saari post maujood hoti hain).
   Ye script ek hi baar chalti hai; posts1.js maujood ho to ruk jaati hai. */
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const dir = __dirname;

if (fs.existsSync(path.join(dir, "posts1.js"))) {
  console.error("posts1.js pehle se hai — split ho chuka hai, script band.");
  process.exit(1);
}

const win = {};
const ctx = { window: win, console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, "posts.js"), "utf8"), ctx);
const posts = win.SITE_POSTS;
const cats = win.SITE_CATEGORIES;
if (!Array.isArray(posts) || posts.length !== 2186) {
  console.error("Umeed 2186 post thi, mile:", posts && posts.length);
  process.exit(1);
}
const head = posts.slice(0, 500);
const rest = posts.slice(500);
const ids = new Set(posts.map((p) => p.id));
if (ids.size !== 2186) { console.error("Duplicate id mile, band."); process.exit(1); }

const headCode =
  "/* Sarkari Jankari — post data (hissa 1: pehle 500 flagship post).\n" +
  "   SEO Run 68 (29 Dec 2026) split: baaki post posts1.js (1686) +\n" +
  "   posts2.js + posts3.js me hain, app.js unhe background me lazy load\n" +
  "   karta hai taaki pehla page tez khule. Kul 7186 post.\n" +
  "   ZAROORI: naya sudhaar/append block is file ke ant me MAT jodo —\n" +
  "   yahan sirf pehle 500 post hain. Append block posts3.js ke ant me\n" +
  "   jodo, wahan saari post maujood hoti hain. */\n" +
  "window.SITE_CATEGORIES = " + JSON.stringify(cats, null, 1) + ";\n" +
  "window.SITE_POSTS = " + JSON.stringify(head) + ";\n";

const restCode =
  "/* Sarkari Jankari — post data hissa 2 (1686 post, SEO Run 68 split).\n" +
  "   posts.js (pehle 500) ke baad app.js background me lazy load karta\n" +
  "   hai; prerender me api/render.js ise posts.js ke turant baad padhta\n" +
  "   hai. Naya append block yahan nahi, posts3.js ke ant me jodo. */\n" +
  "(function () {\n" +
  "  var byId = {};\n" +
  "  (window.SITE_POSTS || []).forEach(function (p) { byId[p.id] = p; });\n" +
  "  var NEW = " + JSON.stringify(rest) + ";\n" +
  "  NEW.forEach(function (p) { if (!byId[p.id]) window.SITE_POSTS.push(p); });\n" +
  "})();\n";

fs.writeFileSync(path.join(dir, "posts.js"), headCode);
fs.writeFileSync(path.join(dir, "posts1.js"), restCode);
console.log("posts.js:", head.length, "post,", headCode.length, "bytes");
console.log("posts1.js:", rest.length, "post,", restCode.length, "bytes");
