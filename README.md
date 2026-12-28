# ডাঃ সৈকত দাস — অফিসিয়াল ওয়েবসাইট | Dr. Saikat Das

সুনামগঞ্জের নবজাতক ও শিশুরোগ চিকিৎসক **ডাঃ সৈকত দাস**-এর জন্য তৈরি সম্পূর্ণ ওয়েবসাইট।
Static site (HTML + CSS + JavaScript) — GitHub Pages-এ সরাসরি deploy হয়, কোনো build step লাগে না।

**Live:** এই repo-এর `main` branch-এ push করলেই GitHub Pages workflow (`.github/workflows/deploy-pages.yml`) সাইটটি publish করে দেয়।

---

## ✨ যা যা আছে

11টি পেজের সম্পূর্ণ multi-page ওয়েবসাইট:

| পেজ | বিষয় |
|---|---|
| `index.html` | হোম — hero, live status, symptom helper, সিরিয়াল ফর্ম, সেবা, টিপস, FAQ, explore মেনু |
| `about.html` | শিক্ষা, credentials, কর্মজীবন timeline, সংগঠনিক ভূমিকা, প্রকাশিত লেখা |
| `services.html` | ১২টি সেবার বিস্তারিত বিবরণ, লক্ষণ ও বিপদ-সতর্কতা |
| `chamber.html` | দুই চেম্বারের ঠিকানা, সাপ্তাহিক timetable (আজকের দিন highlight), ধাপ ও checklist |
| `appointment.html` | পূর্ণ সিরিয়াল বুকিং পেজ (smart slots + WhatsApp) |
| `health.html` | ৩৬টি টিপসের library — search, category filter, sort |
| `articles.html` + `article.html` | ১০টি পূর্ণ নিবন্ধ (Haor24-এ প্রকাশিত ২টি লেখাসহ, মূল লিংকসহ) |
| `vaccine.html` | EPI টিকা সূচি — বয়স কার্ড, সূচি টেবিল, রোগ প্রতিরোধ টেবিল, আগে-পরে করণীয়, print option |
| `faq.html` | ২৪টি FAQ (5 ক্যাটাগরি, searchable) |
| `contact.html` | যোগাযোগ কার্ড, মানচিত্র লিংক, WhatsApp বার্তা ফর্ম |
| `resources.html` | DGHS, BMDC যাচাই, 999, 16263সহ অফিসিয়াল লিংক |

মূল ফিচারসমূহ:

- **বাংলা / English toggle** — UI-writing দুই ভাষায়, পছন্দ মনে থাকে (localStorage)
- **Dark mode** toggle
- **Live chamber status** — প্রতিটি চেম্বারের আজকের অবস্থা ("এখন খোলা আছে / বন্ধ") ডিভাইসের সময় অনুযায়ী স্বয়ংক্রিয়ভাবে দেখায়
- **Smart appointment form** — চেম্বার ও তারিখ বাছলেই সেই দিনের প্রকৃত সময়-স্লট আসে (যেমন জামালগঞ্জে শুধু রবিবার); WhatsApp-এ সিরিয়ালের বার্তা পাঠায়, BD মোবাইল নম্বর validation সহ
- **Symptom helper** — লক্ষণ বাছলেই সাধারণ পরামর্শ ও জরুরিতার নির্দেশনা
- **Searchable library** — টিপস, নিবন্ধ ও FAQ খোঁজা/ফিল্টার করা যায়
- Share/copy-link, scroll progress, animated counters, print stylesheet (টিকা সূচি/সময়সূচী ছাপা যায়)
- Mobile sticky call bar, floating WhatsApp button, সম্পূর্ণ responsive ও accessible (skip-link, ARIA, reduced-motion)
- SEO meta + Schema.org `Physician` structured data, `favicon.svg`, installable `manifest.webmanifest`, custom `404.html`, `sitemap.xml`, `robots.txt`

## 🗂️ ফাইলের গঠন

| ফাইল | কাজ |
|---|---|
| `index.html` ও অন্যান্য `*.html` | ১১টি পেজের markup ও content |
| `style.css` | মূল design system (light + dark theme) |
| `assets/css/pages.css` | inner-page components (page hero, timetable, cards, profile) |
| `assets/css/library.css` | tips/articles/FAQ library ও article detail-এর style |
| `assets/css/print.css` | ছাপার জন্য stylesheet |
| `script.js` | ভাষা, theme, live status, slots, booking form, symptom helper, counters |
| `assets/js/data-tips.js` | ৩৬টি স্বাস্থ্য টিপসের data |
| `assets/js/data-articles.js` | ১০টি নিবন্ধের পূর্ণ data |
| `assets/js/data-faq.js` | ২৪টি FAQ-এর data |
| `assets/js/library.js` | library search/filter/render, article page, FAQ page, contact form |
| `dr-saikat-das-sunamganj-info.md` | তথ্যের উৎস-সংকলন (research notes) — সাইটের তথ্য এখান থেকে নেওয়া |

## ✏️ কীভাবে বদলাবেন

### চেম্বারের সময় / WhatsApp নম্বর
`script.js`-এর একদম উপরে `CONFIG` অবজেক্টে:
- `dl` = ডক্টর'স ল্যাব, সুনামগঞ্জ — শুক্রবার 9–20, বাকি দিন 15–22
- `med` = মেডিকো ডিজিটাল, জামালগঞ্জ — শুধু রবিবার (day 0) 14–19

> ⚠️ ফোন নম্বর `index.html`-এও লেখা আছে (call buttons)। নম্বর বদলালে **দুই জায়গাতেই** মিলিয়ে বদলান।

### আসল ছবি (যোগ করা হয়েছে ✅)
স্যারের ছবি `doctor.jpg` হিসেবে repo-র root-এ আছে (স্যারের Facebook থেকে নেওয়া) এবং homepage hero কার্ড ও about page-এ বসানো হয়েছে:

```html
<figure class="doctor-frame">
  <img class="doctor-photo" src="doctor.jpg" alt="ডাঃ সৈকত দাস — নবজাতক ও শিশুরোগ চিকিৎসক, সুনামগঞ্জ" width="750" height="1000">
</figure>
```

ছবি বদলাতে চাইলে একই নামে নতুন ফাইল আপলোড করলেই হবে। স্যারের Facebook: https://www.facebook.com/somudro.saikat2

### লেখা/অনুবাদ বদলানো
`script.js`-এর `I18N.bn` ও `I18N.en` dictionary-তে। `index.html`-এর বাংলা লেখা হলো no-JS অবস্থার default — দুটো মিলিয়ে রাখুন।

## 🔍 প্রকাশের আগে যাচাই checklist

`dr-saikat-das-sunamganj-info.md`-এর §8 অনুযায়ী নিচের বিষয়গুলো চেম্বার/ডাক্তারের সঙ্গে নিশ্চিত করে নিন:

- [ ] বর্তমান কর্মস্থল ও পদ (সাইটে অতীতের দায়িত্ব হিসেবে লেখা আছে — "প্রাক্তন" অবস্থা)
- [ ] FCPS-এর অবস্থা (সাইটে দাবি করা হয়নি — সম্পূর্ণ হলে যোগ করা যাবে)
- [ ] দুই চেম্বারের বর্তমান সময় ও visit fee
- [ ] BMDC Reg. No. 81395 — BMDC portal-এ যাচাই
- [ ] ব্যক্তিগত মোবাইল (01726-701012) সাইটে **ইচ্ছাকৃতভাবে দেওয়া হয়নি** — দিতে চাইলে নিশ্চিত হয়ে যোগ করুন
- [x] প্রোফাইলের আসল ছবি — `doctor.jpg` যোগ করা হয়েছে (ব্যবহারের অনুমতি আলাদা যাচাই প্রয়োজন)
- [ ] প্রোফাইলের ছবি ও Facebook profile ব্যবহারের permission confirm করা

> **বর্তমান local QA report:** [VERIFICATION-QA.md](VERIFICATION-QA.md) — completed browser checks এবং বাকি real-world verification items রেকর্ড আছে।

## 💻 Local-এ দেখা

```bash
python3 -m http.server 8000
# তারপর browser-এ http://localhost:8000
```

## 🚀 Deploy

`main`-এ push → GitHub Actions → GitHub Pages-এ publish। অন্য কোনো static host (Netlify, Vercel, Cloudflare Pages) হলেও একইভাবে চলবে — শুধু পুরো repo/folder-টি upload করলেই হবে।
