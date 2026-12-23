-- ============================================================
-- Sarkari Jankari — Supabase schema (Admin + Posts + Traffic)
-- Supabase Dashboard > SQL Editor me poori file ek baar chalao.
--
-- Suraksha ka saar:
--  * Aam visitor (anon) sirf published post padh sakta hai.
--  * Post jodna / edit / delete sirf wahi login user kar sakta
--    hai jiska email neeche admin_users table me hai.
--  * Page view visitor sirf jod (insert) sakta hai, padh sirf
--    admin sakta hai.
--  * Browser me sirf anon public key jaati hai.
--    service_role key kabhi website me mat daalo.
-- ============================================================

create table if not exists public.admin_users (
  email text primary key,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id text primary key,
  category text not null default 'yojana',
  date date not null default current_date,
  title_hi text not null default '',
  title_en text not null default '',
  excerpt_hi text not null default '',
  excerpt_en text not null default '',
  body_hi text not null default '',
  body_en text not null default '',
  tags text[] not null default '{}',
  official_name text not null default '',
  official_url text not null default '',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  path text not null default '/',
  post_id text,
  viewed_at timestamptz not null default now()
);
create index if not exists idx_page_views_viewed_at on public.page_views(viewed_at);
create index if not exists idx_posts_date on public.posts(date desc);

-- Login user admin hai ya nahi (RLS ke andar use hota hai)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

alter table public.admin_users enable row level security;
alter table public.posts enable row level security;
alter table public.page_views enable row level security;

-- admin_users: login user sirf apni row dekh sakta hai
-- (website yehi check karke dashboard kholti hai).
-- Naya admin jodna sirf SQL Editor se hoga, website se nahi.
drop policy if exists admin_users_select_own on public.admin_users;
create policy admin_users_select_own on public.admin_users
  for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- posts: visitor sirf published padhe, admin sab kuch kare
drop policy if exists posts_public_read on public.posts;
create policy posts_public_read on public.posts
  for select to anon, authenticated
  using (is_published = true or public.is_admin());

drop policy if exists posts_admin_insert on public.posts;
create policy posts_admin_insert on public.posts
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists posts_admin_update on public.posts;
create policy posts_admin_update on public.posts
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists posts_admin_delete on public.posts;
create policy posts_admin_delete on public.posts
  for delete to authenticated
  using (public.is_admin());

-- page_views: visitor sirf jode, admin padhe
drop policy if exists page_views_public_insert on public.page_views;
create policy page_views_public_insert on public.page_views
  for insert to anon, authenticated
  with check (true);

drop policy if exists page_views_admin_read on public.page_views;
create policy page_views_admin_read on public.page_views
  for select to authenticated
  using (public.is_admin());

-- GRANTs (RLS ke saath ye bhi zaroori hain)
grant usage on schema public to anon, authenticated;
grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.posts to authenticated;
grant insert on public.page_views to anon, authenticated;
grant select on public.page_views to authenticated;
grant select on public.admin_users to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- updated_at apne aap badle
create or replace function public.touch_posts_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
drop trigger if exists trg_posts_updated_at on public.posts;
create trigger trg_posts_updated_at before update on public.posts
  for each row execute function public.touch_posts_updated_at();

-- ============================================================
-- ADMIN EMAIL YAHAN BADLO (apna asal email likho, fir chalao):
-- insert into public.admin_users (email) values ('aapka-email@example.com')
--   on conflict (email) do nothing;
-- ============================================================

-- Maujooda 10 post database me (seed) — dobara chalane par
-- purani post overwrite nahi hongi (on conflict do nothing).
insert into public.posts (id, category, date, title_hi, title_en, excerpt_hi, excerpt_en, body_hi, body_en, tags, official_name, official_url, is_published) values ('pm-kisan-samman-nidhi', 'yojana', '2026-12-22', 'PM Kisan Samman Nidhi: ₹6,000 saalana kise milta hai, status kaise dekhein', 'PM Kisan Samman Nidhi: Who gets ₹6,000 a year and how to check status', 'Kisan parivaron ko saal me ₹6,000 teen kishton me milte hain. eKYC, bhumi record aur bank details sahi hona zaroori hai.', 'Farmer families receive ₹6,000 a year in three instalments. eKYC, land records and bank details must be correct.', '<h3>Yojana kya hai?</h3><p>Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) me patra kisan parivaron ko saal me <b>₹6,000</b> diye jate hain. Ye paisa <b>₹2,000 ki teen kishton</b> me seedha bank account me aata hai.</p>
<h3>Kise milta hai?</h3><ul><li>Chhote aur seemant kisan parivar jinke naam bhumi record hai.</li><li>Naam, Aadhaar, bank account aur bhumi record me jaankari mili honi chahiye.</li><li>Kuchh shreniyon ke log (jaise bade pad par rahe vyakti, aaykar dene wale) iske patra nahi hote — poori suchi official portal par dekhein.</li></ul>
<h3>Kist rukne ki aam wajah</h3><ul><li><b>eKYC</b> poora na hona.</li><li>Bank account me Aadhaar seed (NPCI mapping) na hona.</li><li>Bhumi record (khatauni) me naam ki galti ya record update na hona.</li></ul>
<h3>Status kaise dekhein?</h3><ol><li>Official portal <b>pmkisan.gov.in</b> kholein.</li><li>"Know Your Status" par jayein.</li><li>Registration number ya mobile number daalkar OTP se dekhein ki kist kahan atki hai.</li></ol>
<p><b>Dhyaan dein:</b> Kist ki tareekh aur niyam badal sakte hain. Aavedan ya sudhaar hamesha official portal ya najdeeki CSC / krishi vibhag se hi karein, kisi anjaan link par OTP na dein.</p>', '<h3>What is the scheme?</h3><p>Under PM-KISAN, eligible farmer families receive <b>₹6,000 per year</b> in <b>three instalments of ₹2,000</b>, paid directly into the bank account.</p>
<h3>Who is eligible?</h3><ul><li>Small and marginal farmer families with land records in their name.</li><li>Name, Aadhaar, bank account and land records must match.</li><li>Some categories are excluded — see the full list on the official portal.</li></ul>
<h3>Common reasons an instalment stops</h3><ul><li><b>eKYC</b> not completed.</li><li>Aadhaar not seeded with the bank account (NPCI mapping).</li><li>Errors in land records.</li></ul>
<h3>How to check status</h3><ol><li>Open the official portal <b>pmkisan.gov.in</b>.</li><li>Go to "Know Your Status".</li><li>Enter your registration or mobile number and verify with OTP.</li></ol>
<p><b>Note:</b> Dates and rules can change. Always use the official portal or your nearest CSC / agriculture office, and never share an OTP on an unknown link.</p>', ARRAY['pm kisan','kisan','samman nidhi','kist','ekyc','farmer']::text[], 'pmkisan.gov.in', 'https://pmkisan.gov.in', true) on conflict (id) do nothing;

insert into public.posts (id, category, date, title_hi, title_en, excerpt_hi, excerpt_en, body_hi, body_en, tags, official_name, official_url, is_published) values ('ayushman-bharat-card', 'yojana', '2026-12-22', 'Ayushman Card: ₹5 lakh tak muft ilaaj, patra kaise check karein', 'Ayushman Card: Free treatment up to ₹5 lakh, how to check eligibility', 'PM-JAY me patra parivar ko saal me ₹5 lakh tak ka cashless ilaaj milta hai. Apna naam suchi me hai ya nahi, ghar baithe check karein.', 'Under PM-JAY, eligible families get cashless treatment up to ₹5 lakh a year. Check whether your name is on the list from home.', '<h3>Yojana kya hai?</h3><p>Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY) me patra parivar ko <b>saal me ₹5 lakh tak</b> ka cashless ilaaj suchibaddh (empanelled) aspatalon me milta hai. Parivar ke sadasyon ki sankhya par koi seema nahi hai.</p>
<h3>Patra kaise check karein?</h3><ol><li>Official portal <b>beneficiary.nha.gov.in</b> kholein.</li><li>Mobile number par OTP lekar login karein.</li><li>Apna rajya aur jila chunein, fir naam / Aadhaar / ration card number se khojein.</li><li>Naam mil jaye to wahi se Ayushman card download ya banwa sakte hain.</li></ol>
<h3>Card kahan banta hai?</h3><ul><li>Najdeeki CSC kendra par.</li><li>Sarkari aspatal me Ayushman mitra ke paas.</li><li>Khud portal se eKYC karke bhi card ban sakta hai.</li></ul>
<p><b>Dhyaan dein:</b> Ilaaj sirf suchibaddh aspatal me hi cashless hota hai. Jaane se pehle portal par aspatal ki suchi check kar lein. Koi bhi vyakti card banane ke naam par zyada paisa maange to savdhaan rahein — aadhikarik shulk ki jaankari portal par dekhein.</p>', '<h3>What is the scheme?</h3><p>Under Ayushman Bharat PM-JAY, eligible families get cashless treatment of up to <b>₹5 lakh per year</b> at empanelled hospitals, with no limit on family size.</p>
<h3>How to check eligibility</h3><ol><li>Open the official portal <b>beneficiary.nha.gov.in</b>.</li><li>Log in with an OTP on your mobile number.</li><li>Select your state and district, then search by name, Aadhaar or ration card number.</li><li>If your name appears, you can download or create the Ayushman card there.</li></ol>
<h3>Where to make the card</h3><ul><li>Nearest CSC centre.</li><li>Ayushman Mitra desk at a government hospital.</li><li>Self eKYC on the portal.</li></ul>
<p><b>Note:</b> Cashless treatment is available only at empanelled hospitals. Check the hospital list on the portal before going.</p>', ARRAY['ayushman','pmjay','health','card','ilaaj','hospital','5 lakh']::text[], 'beneficiary.nha.gov.in', 'https://beneficiary.nha.gov.in', true) on conflict (id) do nothing;

insert into public.posts (id, category, date, title_hi, title_en, excerpt_hi, excerpt_en, body_hi, body_en, tags, official_name, official_url, is_published) values ('ration-card-up', 'documents', '2026-12-21', 'Ration Card UP: naya card, naam jodna aur eKYC ki poori jaankari', 'Ration Card UP: New card, adding names and eKYC explained', 'UP me ration card ke liye aavedan, parivar ke sadasya ka naam jodna aur eKYC kyun zaroori hai — sab aasan bhasha me.', 'How to apply for a ration card in UP, add family members and why eKYC matters — in simple language.', '<h3>Ration card kiske kaam aata hai?</h3><p>Ration card se patra parivar ko sarkari dukaan se sasta anaj milta hai. "One Nation One Ration Card" ke tahat aap desh me kahin bhi apna hissa le sakte hain.</p>
<h3>Naya card ya naam jodna</h3><ol><li>UP ke official portal <b>fcs.up.gov.in</b> par jayein, ya najdeeki CSC / jan seva kendra se aavedan karein.</li><li>Parivar ke mukhiya aur sadasyon ke Aadhaar, photo, pata ka praman aur bank jaankari taiyaar rakhein.</li><li>Aavedan ke baad jaanch hoti hai, fir card jaari hota hai.</li></ol>
<h3>eKYC kyun zaroori hai?</h3><p>Sarkar samay-samay par ration card dharakon ki Aadhaar eKYC karati hai taaki galat naam hat jayein. eKYC na karane par anaj ruk sakta hai. eKYC sarkari dukaan (kotedar) ke paas ya nirdharit kendron par hoti hai.</p>
<p><b>Dhyaan dein:</b> Aavedan ki antim tareekh, shulk aur niyam badalte rehte hain. Koi bhi jaankari bharne se pehle official portal par taaza nirdesh zaroor padhein.</p>', '<h3>What is a ration card for?</h3><p>Eligible families get subsidised food grains from government fair-price shops. Under "One Nation One Ration Card" you can draw your share anywhere in India.</p>
<h3>New card or adding a name</h3><ol><li>Use the UP official portal <b>fcs.up.gov.in</b> or visit a CSC / Jan Seva Kendra.</li><li>Keep Aadhaar of all members, photos, address proof and bank details ready.</li><li>After verification, the card is issued.</li></ol>
<h3>Why eKYC matters</h3><p>The government periodically asks ration card holders to complete Aadhaar eKYC to remove incorrect entries. Without it, your grain supply may stop. eKYC is done at the fair-price shop or notified centres.</p>
<p><b>Note:</b> Deadlines, fees and rules change. Always read the latest instructions on the official portal before applying.</p>', ARRAY['ration card','up','ekyc','anaj','nfsa','parivar']::text[], 'fcs.up.gov.in', 'https://fcs.up.gov.in', true) on conflict (id) do nothing;

insert into public.posts (id, category, date, title_hi, title_en, excerpt_hi, excerpt_en, body_hi, body_en, tags, official_name, official_url, is_published) values ('aadhaar-update', 'documents', '2026-12-21', 'Aadhaar Update: naam, pata, mobile number kaise badlein', 'Aadhaar Update: How to change name, address and mobile number', 'Pata online badal sakte hain, lekin mobile number ke liye Aadhaar kendra jana padega. Kaun sa kaam kahan hoga, yahan samjhein.', 'Address can be updated online, but a mobile number change needs an Aadhaar centre visit. Here is what happens where.', '<h3>Online kya badal sakte hain?</h3><p>UIDAI ke official portal <b>myaadhaar.uidai.gov.in</b> par login karke aap <b>pata (address)</b> update kar sakte hain, uske liye pata ka praman (bijli bill, bank passbook aadi) upload karna hota hai. Aadhaar download, PVC card order aur status check bhi yahi se hota hai.</p>
<h3>Kendra par kya hoga?</h3><ul><li><b>Mobile number</b> badalna ya jodna — sirf Aadhaar kendra par.</li><li><b>Photo, ungliyon ke nishan (biometric)</b> update — kendra par.</li><li>Naam aur janm tithi me sudhaar — dastavej ke saath kendra par, seema ke niyam lagte hain.</li></ul>
<h3>Shulk</h3><p>Update par UIDAI dwara tay shulk lagta hai, jo samay ke saath badal sakta hai. Shulk ki taaza jaankari portal par dekhein aur rasid zaroor lein.</p>
<p><b>Savdhani:</b> Aadhaar number aur OTP kisi ke saath sajha na karein. UIDAI kabhi phone karke OTP ya bank jaankari nahi maangta.</p>', '<h3>What can be updated online?</h3><p>On UIDAI''s official portal <b>myaadhaar.uidai.gov.in</b> you can update your <b>address</b> by uploading address proof. Aadhaar download, PVC card orders and status checks are also available there.</p>
<h3>What needs a centre visit?</h3><ul><li><b>Mobile number</b> change or addition — Aadhaar centre only.</li><li><b>Photo and biometrics</b> update — at a centre.</li><li>Name and date-of-birth corrections — at a centre with documents, subject to limits.</li></ul>
<h3>Fees</h3><p>UIDAI charges a fixed fee for updates, which may change over time. Check the current fee on the portal and always take a receipt.</p>
<p><b>Safety:</b> Never share your Aadhaar number or OTP with anyone. UIDAI never calls to ask for OTP or bank details.</p>', ARRAY['aadhaar','update','mobile number','pata','uidai','naam sudhaar']::text[], 'myaadhaar.uidai.gov.in', 'https://myaadhaar.uidai.gov.in', true) on conflict (id) do nothing;

insert into public.posts (id, category, date, title_hi, title_en, excerpt_hi, excerpt_en, body_hi, body_en, tags, official_name, official_url, is_published) values ('pan-card-banayein', 'documents', '2026-12-20', 'PAN Card kaise banayein: Instant e-PAN aur aam aavedan', 'How to get a PAN Card: Instant e-PAN and regular application', 'Aadhaar hai to Instant e-PAN jaldi ban sakta hai. PAN-Aadhaar link aur sudhaar ki jaankari bhi yahan hai.', 'With Aadhaar, an Instant e-PAN can be issued quickly. PAN-Aadhaar linking and correction details are covered too.', '<h3>PAN kyun chahiye?</h3><p>PAN (Permanent Account Number) bank account, aaykar (ITR), bade len-den aur kai sarkari kaamon me lagta hai. Ek vyakti ka ek hi PAN hona chahiye — do PAN rakhna niyam ke khilaf hai.</p>
<h3>Instant e-PAN</h3><p>Aaykar vibhag ke portal <b>incometax.gov.in</b> par Aadhaar aadharit <b>Instant e-PAN</b> ki suvidha hai, jisme Aadhaar OTP se eKYC hota hai aur e-PAN email par aa jata hai. Iske liye Aadhaar se mobile number juda hona chahiye aur pehle se PAN na bana ho.</p>
<h3>Aam aavedan / sudhaar</h3><ul><li>Protean (purana NSDL) ya UTIITSL ke official portal se naya PAN, sudhaar ya dobara card ke liye aavedan karein.</li><li>Photo, hastakshar aur dastavej ki saaf copy taiyaar rakhein.</li></ul>
<h3>PAN-Aadhaar link</h3><p>PAN ko Aadhaar se link karna zaroori hai, warna PAN nishkriya (inoperative) ho sakta hai aur kai kaam ruk sakte hain. Link ki sthiti aaykar portal par check karein.</p>
<p><b>Dhyaan dein:</b> Shulk aur niyam badal sakte hain. Sirf official portal ka istemal karein, nakli website se bachein.</p>', '<h3>Why do you need a PAN?</h3><p>PAN is required for bank accounts, income-tax returns, large transactions and many government services. One person should have only one PAN.</p>
<h3>Instant e-PAN</h3><p>The Income Tax portal <b>incometax.gov.in</b> offers Aadhaar-based <b>Instant e-PAN</b>: eKYC through Aadhaar OTP, and the e-PAN arrives by email. Your mobile must be linked to Aadhaar and you should not already have a PAN.</p>
<h3>Regular application / correction</h3><ul><li>Apply through the official Protean (formerly NSDL) or UTIITSL portals for a new PAN, correction or reprint.</li><li>Keep clear copies of your photo, signature and documents ready.</li></ul>
<h3>PAN-Aadhaar linking</h3><p>PAN must be linked with Aadhaar, otherwise it can become inoperative. Check your link status on the Income Tax portal.</p>
<p><b>Note:</b> Fees and rules can change. Use only official portals and avoid look-alike websites.</p>', ARRAY['pan card','e-pan','income tax','pan aadhaar link']::text[], 'incometax.gov.in', 'https://www.incometax.gov.in', true) on conflict (id) do nothing;

insert into public.posts (id, category, date, title_hi, title_en, excerpt_hi, excerpt_en, body_hi, body_en, tags, official_name, official_url, is_published) values ('up-police-si-bharti', 'naukri', '2026-12-22', 'UP Police SI Bharti 2026: form, yogyata aur antim tareekh', 'UP Police SI Recruitment 2026: Form, eligibility and last date', 'UP me Sub-Inspector ke padon par bharti hai. Graduation zaroori hai, form sirf official website se bharein aur antim tareekh se pehle jama karein.', 'Sub-Inspector posts are open in UP. Graduation is required; apply only on the official website before the last date.', '<h3>Bharti ki mukhya baatein</h3><p>Uttar Pradesh Police me Sub-Inspector (SI) ke padon par bharti nikli hai, jisme Civil Police, PAC Platoon Commander aur Special Security Force ke pad shamil hain. Kul padon, aarakshan aur chayan prakriya ki sahi jaankari <b>official vigyapan</b> me hi dekhein.</p>
<h3>Yogyata (aam taur par)</h3><ul><li>Kisi manyata prapt vishvavidyalaya se <b>graduation</b> poora ho.</li><li>Aayu seema vigyapan me di gayi tareekh ke hisaab se hoti hai; aarakshit vargon ko niyamanusar chhoot milti hai.</li><li>Sharirik mapdand (lambai, chhati, daud) bhi hote hain.</li></ul>
<h3>Form bharte samay dhyaan dein</h3><ul><li>Form sirf <b>uppbpb.gov.in</b> par bharein. OTR (One Time Registration) pehle karna pad sakta hai.</li><li>Photo live li ja sakti hai, isliye chehra saaf dikhe, topi/mask na ho.</li><li><b>Post preference</b> aur jaankari dhyaan se bharein — submit ke baad sudhaar ka mauka nahi mil sakta.</li><li>Shulk online jama karein aur form ki copy save karke rakhein.</li></ul>
<p><b>Zaroori:</b> Antim tareekh, shulk aur niyam badal sakte hain. Form bharne se pehle official vigyapan poora padhein aur kisi ke kehne par paisa na dein — sarkari naukri me sifarish ke naam par paisa maangna dhokha hai.</p>', '<h3>Key points</h3><p>Uttar Pradesh Police has announced Sub-Inspector (SI) recruitment covering Civil Police, PAC Platoon Commander and Special Security Force posts. Always confirm total posts, reservation and the selection process in the <b>official notification</b>.</p>
<h3>Eligibility (general)</h3><ul><li><b>Graduation</b> from a recognised university.</li><li>Age limits apply as on the date given in the notification, with relaxations for reserved categories as per rules.</li><li>Physical standards (height, chest, running) also apply.</li></ul>
<h3>While filling the form</h3><ul><li>Apply only on <b>uppbpb.gov.in</b>. One Time Registration (OTR) may be required first.</li><li>A live photo may be captured, so keep your face clearly visible without cap or mask.</li><li>Fill <b>post preference</b> and all details carefully — corrections may not be allowed after submission.</li><li>Pay the fee online and save a copy of the form.</li></ul>
<p><b>Important:</b> Last dates, fees and rules can change. Read the full official notification before applying, and never pay anyone promising a government job.</p>', ARRAY['up police','si','sub inspector','bharti','vacancy','naukri','uppbpb']::text[], 'uppbpb.gov.in', 'https://uppbpb.gov.in', true) on conflict (id) do nothing;

insert into public.posts (id, category, date, title_hi, title_en, excerpt_hi, excerpt_en, body_hi, body_en, tags, official_name, official_url, is_published) values ('up-scholarship', 'shiksha', '2026-12-20', 'UP Scholarship: chhatron ke liye aavedan aur zaroori dastavej', 'UP Scholarship: How students can apply and documents needed', 'Pre-matric aur post-matric scholarship ke liye aavedan official portal se hota hai. Aay praman patra aur bank jaankari sahi rakhein.', 'Pre-matric and post-matric scholarship applications are made on the official portal. Keep income certificate and bank details correct.', '<h3>Scholarship kya hai?</h3><p>UP sarkar patra chhatron ko padhai ke liye chhatravritti (scholarship) aur shulk pratipurti deti hai. Ye aam taur par <b>pre-matric</b> (kaksha 9-10) aur <b>post-matric</b> (kaksha 11 se upar) shreniyon me hoti hai.</p>
<h3>Aavedan kaise karein?</h3><ol><li>Official portal <b>scholarship.up.gov.in</b> par registration karein.</li><li>Apni kaksha, sansthan aur bank jaankari dhyaan se bharein.</li><li>Form ka print nikaalkar sansthan (school/college) me jama karein, jahan se aage jaanch hoti hai.</li></ol>
<h3>Zaroori dastavej</h3><ul><li>Aadhaar card</li><li>Aay praman patra (income certificate)</li><li>Jati praman patra (yadi lagu ho)</li><li>Pichli kaksha ki marksheet</li><li>Bank passbook (khata Aadhaar se juda ho to bhugtan aasan hota hai)</li></ul>
<p><b>Dhyaan dein:</b> Har saal ki antim tareekh aur aay seema alag ho sakti hai. Portal par taaza samay-sarini (time table) zaroor dekhein aur form antim din ka intezaar kiye bina bharein.</p>', '<h3>What is the scholarship?</h3><p>The UP government gives scholarships and fee reimbursement to eligible students, generally in <b>pre-matric</b> (classes 9-10) and <b>post-matric</b> (class 11 and above) categories.</p>
<h3>How to apply</h3><ol><li>Register on the official portal <b>scholarship.up.gov.in</b>.</li><li>Fill in your class, institution and bank details carefully.</li><li>Print the form and submit it to your school/college for verification.</li></ol>
<h3>Documents needed</h3><ul><li>Aadhaar card</li><li>Income certificate</li><li>Caste certificate (if applicable)</li><li>Previous class marksheet</li><li>Bank passbook (Aadhaar-seeded account helps payment)</li></ul>
<p><b>Note:</b> Deadlines and income limits can change every year. Check the latest timetable on the portal and do not wait for the last day.</p>', ARRAY['scholarship','chhatravritti','up','student','padhai']::text[], 'scholarship.up.gov.in', 'https://scholarship.up.gov.in', true) on conflict (id) do nothing;

insert into public.posts (id, category, date, title_hi, title_en, excerpt_hi, excerpt_en, body_hi, body_en, tags, official_name, official_url, is_published) values ('personal-loan-savdhani', 'finance', '2026-12-19', 'Personal Loan lene se pehle ye 7 baatein zaroor samjhein', '7 things to understand before taking a personal loan', 'Sirf EMI nahi, kul wapas dene wali rakam dekhein. Nakli loan app aur OTP dhokhe se bachein.', 'Look at the total repayment, not just the EMI. Beware of fake loan apps and OTP fraud.', '<h3>Loan se pehle ye samjhein</h3><ol>
<li><b>Kul rakam:</b> EMI chhoti lag sakti hai, lekin byaj milakar kul kitna wapas dena padega, ye pehle gin lein.</li>
<li><b>Byaj dar:</b> Saalana byaj dar (interest rate) likhit me lein, sirf mahine ka hisaab na dekhein.</li>
<li><b>Chhupe shulk:</b> Processing fee, late payment charge aur foreclosure charge poochhein.</li>
<li><b>Samay:</b> Zyada lambe samay ka loan EMI kam karta hai, lekin kul byaj badha deta hai.</li>
<li><b>Lender kaun hai?</b> Sirf bank ya RBI me panjikrit NBFC se loan lein. App ka naam RBI ki suchi me check karein.</li>
<li><b>Advance paisa na dein:</b> Loan dene se pehle "file charge / security" ke naam par paisa maangna aam dhokha hai.</li>
<li><b>OTP kabhi na dein:</b> Bank ya loan company OTP, PIN ya CVV kabhi nahi maangti.</li></ol>
<h3>Aadhaar/PAN se loan?</h3><p>Aadhaar ya PAN sirf pehchan ke dastavej hain, inse apne aap loan nahi milta. Loan aapki aay, credit history aur lender ke niyamon par nirbhar karta hai.</p>
<p><b>Savdhani:</b> Ye jaankari sirf samjhane ke liye hai, loan lene ki salah nahi. Koi bhi samjhota karne se pehle shartein padhein aur zaroorat pade to bank jaakar baat karein.</p>', '<h3>Understand these before borrowing</h3><ol>
<li><b>Total repayment:</b> The EMI may look small; calculate the total amount you will repay including interest.</li>
<li><b>Interest rate:</b> Get the annual interest rate in writing, not just a monthly figure.</li>
<li><b>Hidden charges:</b> Ask about processing fees, late-payment charges and foreclosure charges.</li>
<li><b>Tenure:</b> A longer tenure lowers the EMI but increases total interest.</li>
<li><b>Who is the lender?</b> Borrow only from a bank or an RBI-registered NBFC. Check the app/lender on RBI''s list.</li>
<li><b>No advance payment:</b> Demanding money upfront as "file charge" or "security" is a common fraud.</li>
<li><b>Never share OTP:</b> Banks and lenders never ask for OTP, PIN or CVV.</li></ol>
<h3>Loan on Aadhaar/PAN?</h3><p>Aadhaar and PAN are only identity documents; they do not by themselves get you a loan. Approval depends on income, credit history and the lender''s rules.</p>
<p><b>Caution:</b> This is general information, not advice to borrow. Read all terms before signing anything.</p>', ARRAY['personal loan','emi','byaj','interest','dhokha','fraud','app loan']::text[], 'rbi.org.in', 'https://www.rbi.org.in', true) on conflict (id) do nothing;

insert into public.posts (id, category, date, title_hi, title_en, excerpt_hi, excerpt_en, body_hi, body_en, tags, official_name, official_url, is_published) values ('voter-id-banayein', 'documents', '2026-12-19', 'Voter ID: naya naam jodna, sudhaar aur card download', 'Voter ID: New registration, corrections and card download', '18 saal poore hone par matdata suchi me naam judwa sakte hain. Form 6 aur e-EPIC download ki jaankari yahan hai.', 'Once you turn 18, you can register as a voter. Form 6 and e-EPIC download details are here.', '<h3>Naam kab jud sakta hai?</h3><p>18 saal ki aayu poori karne par aap matdata suchi me naam judwa sakte hain. Iske liye <b>Form 6</b> bhara jata hai.</p>
<h3>Aavedan kaise karein?</h3><ol><li>Chunav Aayog ke official portal <b>voters.eci.gov.in</b> par jayein.</li><li>Mobile number se login karke Form 6 bharein.</li><li>Photo, aayu praman aur pata praman upload karein.</li><li>Jaanch ke baad naam suchi me jud jata hai aur EPIC card banta hai.</li></ol>
<h3>Sudhaar aur download</h3><ul><li>Naam, pata aadi me sudhaar ke liye portal par sambandhit form bharein.</li><li>e-EPIC (digital voter card) portal se download kiya ja sakta hai.</li><li>Apna naam suchi me hai ya nahi, portal par khoj kar check karein.</li></ul>
<p><b>Dhyaan dein:</b> Chunav se pehle suchi band hone ki tareekh hoti hai, isliye samay rehte aavedan karein.</p>', '<h3>When can you register?</h3><p>You can register as a voter after turning 18 by filling <b>Form 6</b>.</p>
<h3>How to apply</h3><ol><li>Go to the Election Commission''s official portal <b>voters.eci.gov.in</b>.</li><li>Log in with your mobile number and fill Form 6.</li><li>Upload photo, age proof and address proof.</li><li>After verification your name is added and the EPIC card is issued.</li></ol>
<h3>Corrections and download</h3><ul><li>Use the relevant form on the portal for name or address corrections.</li><li>The e-EPIC (digital voter card) can be downloaded from the portal.</li><li>Search the electoral roll on the portal to confirm your name.</li></ul>
<p><b>Note:</b> Electoral rolls close before elections, so apply in time.</p>', ARRAY['voter id','matdata','form 6','e-epic','chunav']::text[], 'voters.eci.gov.in', 'https://voters.eci.gov.in', true) on conflict (id) do nothing;

insert into public.posts (id, category, date, title_hi, title_en, excerpt_hi, excerpt_en, body_hi, body_en, tags, official_name, official_url, is_published) values ('pm-awas-yojana', 'yojana', '2026-12-18', 'PM Awas Yojana: ghar banane me sarkari madad kise milti hai', 'PM Awas Yojana: Who gets government help to build a house', 'Gramin aur shahari, dono ke liye alag vyavastha hai. Patra suchi aur aavedan ki sahi jaankari official portal par hi milti hai.', 'There are separate arrangements for rural and urban areas. Eligibility lists and applications are only on the official portals.', '<h3>Yojana kya hai?</h3><p>Pradhan Mantri Awas Yojana ke tahat patra parivaron ko pakka ghar banane me aarthik madad milti hai. <b>Gramin</b> kshetra ke liye PMAY-G aur <b>shahari</b> kshetra ke liye PMAY-U alag-alag chalte hain, dono ke niyam alag hain.</p>
<h3>Patra kaun hota hai?</h3><ul><li>Aam taur par ve parivar jinke paas pakka ghar nahi hai.</li><li>Gramin me chayan samajik-arthik janganna aur sthaniya jaanch ke aadhar par suchi banti hai.</li><li>Madad ki rakam kishton me, nirmaan ke charan ke hisaab se milti hai.</li></ul>
<h3>Jaankari kahan dekhein?</h3><p>Gramin ke liye <b>pmayg.nic.in</b> par labharthi suchi aur sthiti dekhi ja sakti hai. Shahari ke liye apne nagar nikay ya PMAY-U portal par sampark karein.</p>
<p><b>Savdhani:</b> Suchi me naam judwane ke naam par paisa maangne walon se bachein. Koi shikayat ho to block / jila karyalaya me likhit me dein.</p>', '<h3>What is the scheme?</h3><p>Under Pradhan Mantri Awas Yojana, eligible families receive financial assistance to build a pucca house. <b>Rural</b> areas are covered by PMAY-G and <b>urban</b> areas by PMAY-U, with different rules.</p>
<h3>Who is eligible?</h3><ul><li>Generally, families without a pucca house.</li><li>In rural areas, lists are prepared from socio-economic census data and local verification.</li><li>Assistance is paid in instalments linked to construction stages.</li></ul>
<h3>Where to check</h3><p>For rural areas, beneficiary lists and status are on <b>pmayg.nic.in</b>. For urban areas, contact your municipal body or the PMAY-U portal.</p>
<p><b>Caution:</b> Beware of anyone demanding money to add your name to a list. Report complaints in writing at the block/district office.</p>', ARRAY['pm awas','ghar','awas yojana','pmay','makan']::text[], 'pmayg.nic.in', 'https://pmayg.nic.in', true) on conflict (id) do nothing;
-- ============================================================
-- Sarkari Jankari — Admin Control Center migration
-- Supabase Dashboard > SQL Editor me poori file EK BAAR chalao.
-- Iske baad admin panel ki poori powers chalu hongi:
-- draft / archive / trash / recover, pin, schedule, expiry,
-- job/scheme/SEO extra fields (meta), audit log, site settings.
-- File dobara chalane par bhi koi nuksan nahi (idempotent hai).
-- ============================================================

-- Posts me naye column
alter table public.posts add column if not exists status text not null default 'published';
alter table public.posts add column if not exists is_pinned boolean not null default false;
alter table public.posts add column if not exists schedule_at date;
alter table public.posts add column if not exists expires_at date;
alter table public.posts add column if not exists meta jsonb not null default '{}'::jsonb;
alter table public.posts add column if not exists updated_by text not null default '';

-- Purani post ka status is_published se milao
update public.posts set status = case when is_published then 'published' else 'draft' end
where status is null or status = '';

-- Visitor sirf live post padhe: published + schedule aa gaya + expiry nahi hui
drop policy if exists posts_public_read on public.posts;
create policy posts_public_read on public.posts
  for select to anon, authenticated
  using (
    public.is_admin()
    or (
      is_published = true
      and status = 'published'
      and (schedule_at is null or schedule_at <= current_date)
      and (expires_at is null or expires_at >= current_date)
    )
  );

-- Audit log: kis admin ne kab kya badla
create table if not exists public.admin_audit (
  id bigint generated always as identity primary key,
  admin_email text not null default '',
  action text not null default '',
  post_id text,
  detail text not null default '',
  created_at timestamptz not null default now()
);
alter table public.admin_audit enable row level security;
drop policy if exists admin_audit_admin_all on public.admin_audit;
create policy admin_audit_admin_all on public.admin_audit
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());
grant select, insert on public.admin_audit to authenticated;

-- Site settings: website naam, tagline, nayi category (sab visitor ko dikhe)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
drop policy if exists site_settings_public_read on public.site_settings;
create policy site_settings_public_read on public.site_settings
  for select to anon, authenticated
  using (true);
drop policy if exists site_settings_admin_write on public.site_settings;
create policy site_settings_admin_write on public.site_settings
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());
grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;
