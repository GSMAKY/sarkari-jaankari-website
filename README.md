# Sarkari Jankari Website — मुफ़्त वेबसाइट

सरकारी योजना, नौकरी/भर्ती, दस्तावेज़ (Aadhaar, PAN, ration, voter), लोन/वित्त और
छात्रवृत्ति की जानकारी वाली वेबसाइट। Hindi/English दोनों, search, category filter,
bookmark, dark mode, font size, share/print और **chat assistant bot** के साथ —
bot हर post खोजकर जवाब और link देता है।

कोई server, database या paid service नहीं चाहिए। सिर्फ static files हैं,
इसलिए **Vercel free (Hobby) plan पर बिना एक रुपया खर्च किए** चलेगी।

## Files

| File | Kaam |
|---|---|
| `index.html` | Page ka dhancha, SEO meta |
| `styles.css` | Design (mobile-friendly, dark mode, print) |
| `app.js` | Search, filter, post page, bookmark, chat bot, admin login/dashboard |
| `config.js` | Supabase URL + anon key (setup ke baad bharein) |
| `supabase-schema.sql` | Database table, suraksha (RLS) aur 10 post ka seed |
| `posts.js` | **Saari post yahi hain** — nayi post yahan jodein |
| `logo.svg` | Logo / favicon |
| `vercel.json` | Vercel settings (cache, security header) |

## Vercel par free me live kaise karein

### Tarika 1 — GitHub se (sahi tarika, aage update aasan)
1. GitHub par ek naya repository banayein, jaise `sarkari-jankari-website`.
2. Is folder ki saari files us repository me upload karke commit karein.
3. [vercel.com](https://vercel.com) par GitHub se sign in karein (free Hobby plan).
4. **Add New → Project** → apna repository chunein → **Deploy** dabayein.
   Koi setting badalne ki zaroorat nahi, ye static site hai.
5. Kuch second me `https://aapka-naam.vercel.app` jaisa free link mil jayega.
6. Aage jab bhi GitHub par file badlegi, website apne aap update ho jayegi.

### Tarika 2 — Seedha drag & drop
1. [vercel.com/new](https://vercel.com/new) kholein.
2. Is folder ko drag karke chhodein, Deploy dabayein.
   (Is tarike me har update par dobara upload karna padega.)

### Apna domain (baad me, chahein to)
Vercel project → **Settings → Domains** me apna kharida hua domain jod sakte hain.
Domain kharidna paid hota hai; `vercel.app` wala link hamesha free rahega.

## Admin setup (ek baar, bilkul free — Supabase)

Website static hai, isliye asal surakshit admin login ke liye peeche
**Supabase free** database lagta hai (hospital website jaisa hi).
Post sirf admin daal/edit/delete kar sakega; aam visitor ko sirf
published post dikhengi. Database na mile to website `posts.js`
wali 10 post dikhati rahegi.

1. [supabase.com](https://supabase.com) par **naya project** banayein
   (free plan, region Mumbai / ap-south-1 achha rahega).
2. **SQL Editor** kholein, `supabase-schema.sql` ki poori file paste
   karein. File ke aakhir me admin email wali line me **apna asal
   email** likhkar us line ko uncomment karein, fir **Run** dabayein.
   Isse `posts`, `page_views`, `admin_users` table, suraksha niyam
   (RLS) aur maujooda 10 post database me ban jayengi.
3. **Authentication → Users → Add user** se apna admin user banayein
   (wahi email jo step 2 me likha, apna password khud rakhein,
   "Auto Confirm User" on rakhein).
4. **Authentication → Sign In / Providers** me **"Allow new users to
   sign up" band (off)** kar dein, taaki bahar wala account na bana sake.
5. **Project Settings → API** se **Project URL** aur **anon public
   key** lekar `config.js` me daalein.
   ⚠️ `service_role` key kabhi website me mat daalein — wo secret hai.
6. Badli hui files GitHub par upload/commit karein — Vercel apne aap
   live kar dega.

### Admin login aur dashboard
1. Website ke sabse neeche chhote **Admin Login** par click karein
   (ya link ke aakhir me `#/admin` jodein).
2. Apna email/password daalkar login karein. Sirf wahi email chalega
   jo `admin_users` table me hai.
3. Dashboard me dikhega: kul post, draft post, **aaj ke views, kul
   views**, category-wise post ginti aur saari post ki list.
4. **➕ Nayi post** se post jodein, har post par **Edit** aur
   **Delete** (confirm ke saath) hai. "Published" band karne par post
   draft ho jayegi — sirf admin ko dikhegi, visitor ko nahi.
5. Body me HTML chalega, jaise `<h3>Heading</h3><p>Text</p><ul><li>Point</li></ul>`.

### posts.js wali post (fallback)
Database setup se pehle ya database na milne par website `posts.js`
wali 10 post dikhati hai. Setup ke baad wahi 10 post database se
aati hain (seed se), isliye aage ki saari post dashboard se hi
jodein/edit karein.

### Post likhte samay niyam
- Jaankari sahi rakhein, jhootha daava na karein.
- Har post me **official portal ka link** dein.
- Antim tareekh/shulk jaisi badalne wali baat par "official site par check karo" likhein.
- Tags me wo shabd dein jo log khojte hain (jaise "pm kisan", "kist", "ekyc") —
  chat bot inhi tags se sahi post dhoondhta hai.

## Chat assistant bot kaise kaam karta hai

- Bot website ki saari post (title, tags, saar, body) me khoj karke sabse milti
  post ka saar, post ka link aur official site ka link deta hai.
- Hindi (Devanagari ya Roman) me poochhne par Hindi jawab, English me English jawab.
- "Taaza post" aur "shreniyan" jaise sawal bhi samajhta hai.
- Jo jaankari nahi hai, us par saaf mana karta hai — galat jaankari nahi banata.
- Nayi post jodte hi bot use bhi khojne lagta hai, alag se kuch nahi karna.

## Local test

```bash
cd ~/workspace/sarkari-website
python3 -m http.server 8000
# browser me http://localhost:8000 kholein
```

## Dhyaan dein

- Ye sarkari website **nahi** hai; footer aur har post par ye saaf likha hai.
- Kisi bhi yojana/bharti ke niyam badal sakte hain — post samay par update karein.
- Vercel free plan ki seemaon (bandwidth aadi) ke andar ye halki static site
  aaram se chalegi.

## Admin Control Center (23 Dec 2026)

Website ke neeche **Admin Login** ya `#/admin` kholne par poora
**Admin Control Center** page khulta hai (sirf admin login par):

- Dashboard: kul/live post, chaloo naukri form, yojana, views (aaj/kul),
  pending/draft, aaj prakashit, quick actions
- Sidebar modules: Naukri, Yojana, Dastavej, Loan, Shiksha, Nayi Update,
  Categories, SEO, Media, Users, Analytics, Activity Log,
  Backup/Import-Export, Settings, Technical, Trash
- Har post: edit, publish, draft, archive, trash, recover, pin,
  schedule date, expiry date, permanent delete (sirf trash se, confirmation ke saath)
- Editor me job fields (pad/vibhag/vetan/yogyata/fees/tareekh),
  scheme fields (labh/yogyata/dastavej/aavedan), SEO fields,
  official source link + last verified date
- posts.js wali post bhi edit hoti hai — save par database copy ban jati hai
  aur wahi dikhti hai; Backup module se saari post ek saath import bhi hoti hain

**Ek baar migration chalana hai:** Supabase Dashboard → SQL Editor me
`admin-control-center-migration.sql` poori file ek baar chalao.
Iske bina panel chalega, lekin archive/trash/pin/schedule/expiry aur
job-scheme-SEO extra fields database me save nahi honge (panel me
warning dikhegi). Migration dobara chalane par nuksan nahi hai.

Sach ye bhi hai: Editor/Author alag role, 2FA aur automatic database
backup is free setup me configure nahi hain — panel me inke jhoothe
button nahi hain. Backup ke liye panel se JSON Export lete raho.
