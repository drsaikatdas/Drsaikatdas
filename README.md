# ডাঃ সৈকত দাস — অফিসিয়াল ওয়েবসাইট | Dr. Saikat Das

সুনামগঞ্জের নবজাতক ও শিশুরোগ চিকিৎসক **ডাঃ সৈকত দাস**-এর জন্য তৈরি সম্পূর্ণ ওয়েবসাইট।
Static site (HTML + CSS + JavaScript) — GitHub Pages-এ সরাসরি deploy হয়, কোনো build step লাগে না।

**Live:** এই repo-এর `main` branch-এ push করলেই GitHub Pages workflow (`.github/workflows/deploy-pages.yml`) সাইটটি publish করে দেয়।

---

## ✨ যা যা আছে

- **বাংলা / English toggle** — পুরো সাইট দুই ভাষায়, পছন্দ মনে থাকে (localStorage)
- **Dark mode** toggle
- **Live chamber status** — প্রতিটি চেম্বারের আজকের অবস্থা ("এখন খোলা আছে / বন্ধ") ডিভাইসের সময় অনুযায়ী স্বয়ংক্রিয়ভাবে দেখায়
- **Smart appointment form** — চেম্বার ও তারিখ বাছলেই সেই দিনের প্রকৃত সময়-স্লট আসে (যেমন জামালগঞ্জে শুধু রবিবার); WhatsApp-এ সিরিয়ালের বার্তা পাঠায়, BD মোবাইল নম্বর validation সহ
- **Symptom helper** — লক্ষণ বাছলেই সাধারণ পরামর্শ ও জরুরিতার নির্দেশনা
- **Health tips + তাঁর published articles** (Haor24) ও **EPI টিকাদান সূচি** টেবিল
- Services, credentials, timeline, FAQ (accordion), share/copy-link, scroll progress, animated counters
- Mobile sticky call bar, floating WhatsApp button, সম্পূর্ণ responsive ও accessible (skip-link, ARIA, reduced-motion)
- SEO meta + Schema.org `Physician` structured data, `favicon.svg`, installable `manifest.webmanifest`, custom `404.html`

## 🗂️ ফাইলের গঠন

| ফাইল | কাজ |
|---|---|
| `index.html` | পেজের সব markup ও content |
| `style.css` | পুরো design system (light + dark theme) |
| `script.js` | ভাষা, theme, live status, slots, form, symptom helper, counters |
| `dr-saikat-das-sunamganj-info.md` | তথ্যের উৎস-সংকলন (research notes) — সাইটের তথ্য এখান থেকে নেওয়া |

## ✏️ কীভাবে বদলাবেন

### চেম্বারের সময় / WhatsApp নম্বর
`script.js`-এর একদম উপরে `CONFIG` অবজেক্টে:
- `dl` = ডক্টর'স ল্যাব, সুনামগঞ্জ — শুক্রবার 9–20, বাকি দিন 15–22
- `med` = মেডিকো ডিজিটাল, জামালগঞ্জ — শুধু রবিবার (day 0) 14–19

> ⚠️ ফোন নম্বর `index.html`-এও লেখা আছে (call buttons)। নম্বর বদলালে **দুই জায়গাতেই** মিলিয়ে বদলান।

### আসল ছবি যোগ করা
`index.html`-এ hero কার্ডে `.avatar` ব্লকের জায়গায় (comment-এ নির্দেশনা দেওয়া আছে):

```html
<img class="doctor-photo" src="doctor.jpg" alt="ডাঃ সৈকত দাস" width="150" height="150">
```

ছবিটি repo-র root-এ রেখে এইভাবে বসান। **ছবির অনুমতি/মালিকানা নিশ্চিত করে তারপরই যোগ করুন** — বর্তমানে পরিচয় বোঝাতে monogram (সৈ) ব্যবহার করা হয়েছে, কোনো ভুয়া ছবি নয়।

### লেখা/অনুবাদ বদলানো
`script.js`-এর `I18N.bn` ও `I18N.en` dictionary-তে। `index.html`-এর বাংলা লেখা হলো no-JS অবস্থার default — দুটো মিলিয়ে রাখুন।

## 🔍 প্রকাশের আগে যাচাই checklist

`dr-saikat-das-sunamganj-info.md`-এর §8 অনুযায়ী নিচের বিষয়গুলো চেম্বার/ডাক্তারের সঙ্গে নিশ্চিত করে নিন:

- [ ] বর্তমান কর্মস্থল ও পদ (সাইটে অতীতের দায়িত্ব হিসেবে লেখা আছে — "প্রাক্তন" অবস্থা)
- [ ] FCPS-এর অবস্থা (সাইটে দাবি করা হয়নি — সম্পূর্ণ হলে যোগ করা যাবে)
- [ ] দুই চেম্বারের বর্তমান সময় ও visit fee
- [ ] BMDC Reg. No. 81395 — BMDC portal-এ যাচাই
- [ ] ব্যক্তিগত মোবাইল (01726-701012) সাইটে **ইচ্ছাকৃতভাবে দেওয়া হয়নি** — দিতে চাইলে নিশ্চিত হয়ে যোগ করুন
- [ ] প্রোফাইলের আসল ছবি ও ব্যবহারের অনুমতি

## 💻 Local-এ দেখা

```bash
python3 -m http.server 8000
# তারপর browser-এ http://localhost:8000
```

## 🚀 Deploy

`main`-এ push → GitHub Actions → GitHub Pages-এ publish। অন্য কোনো static host (Netlify, Vercel, Cloudflare Pages) হলেও একইভাবে চলবে — শুধু পুরো repo/folder-টি upload করলেই হবে।
