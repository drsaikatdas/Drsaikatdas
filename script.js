/* ============================================================
   Dr. Saikat Das — Website Logic
   ------------------------------------------------------------
   চেম্বারের তথ্য বদলাতে চাইলে শুধু নিচের CONFIG অংশটি বদলান।
   (ফোন নম্বর index.html-এও আছে — দুই জায়গাতেই মিলিয়ে নিন)
   ============================================================ */

/* Decorative emoji are replaced with local vector icons. This keeps the
   interface consistent on devices without an emoji font and also covers
   content rendered later by the library and homepage scripts. */
(() => {
  'use strict';
  const paths = {
    cross: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="currentColor" stroke="none"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    map: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01M16 18h.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    baby: '<circle cx="12" cy="8" r="4"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M9 8h.01M15 8h.01"/>',
    lungs: '<path d="M12 3v9M9 8 5 13v6c0 1 1 2 2 2h2c1 0 2-1 2-2v-6M15 8l4 5v6c0 1-1 2-2 2h-2c-1 0-2-1-2-2"/>',
    drop: '<path d="M12 2.7 6.5 9.1a7 7 0 1 0 11 0z"/>',
    stomach: '<path d="M8 3v5c0 3 2 5 5 5h3a5 5 0 0 1 0 10H9a6 6 0 0 1-6-6v-2"/><path d="M8 8h5"/>',
    growth: '<path d="M4 20V4M4 20h17M7 16l4-5 4 3 5-8"/><path d="M15 6h5v5"/>',
    syringe: '<path d="m18 2 4 4M17 7l-1-1M14 4l6 6M3 21l3-3M15 5l4 4M13 7l4 4M8 12l4 4M5 15l4 4M3 21l4-4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-5"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    thermometer: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v6"/>',
    soap: '<rect x="4" y="10" width="16" height="10" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M9 4h.01M15 3h.01"/>',
    pill: '<path d="M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7z"/><path d="m8 8 8 8"/>',
    food: '<path d="M12 21c-4 0-7-3-7-7 0-5 4-9 7-11 3 2 7 6 7 11 0 4-3 7-7 7z"/><path d="M12 3c0-2 1-3 3-3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
    receipt: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    bulb: '<path d="M9 18h6M10 22h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z"/><path d="M12 2v2M4 5l1.5 1.5M20 5l-1.5 1.5"/>',
    repeat: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
    pointer: '<path d="M9 11V5a2 2 0 0 1 4 0v6M13 11V9a2 2 0 0 1 4 0v3M17 12v-1a2 2 0 0 1 4 0v5c0 4-3 6-7 6h-2c-3 0-5-1-7-4l-3-5a2 2 0 0 1 3-2l2 2"/>',
    speech: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/><path d="M8 9h8M8 13h5"/>'
  };
  const aliases = {
    menu: ['☰'],
    close: ['✕', '✖'],
    map: ['📍', '🚩', '🏛', '🧭', '🚗'],
    phone: ['☎', '📞', '📱'],
    calendar: ['📅', '🗓'],
    clock: ['⏱', '🕐'],
    search: ['🔍'],
    eye: ['👁'],
    file: ['📰', '📚', '📄', '✍'],
    receipt: ['🧾'],
    bulb: ['💡'],
    repeat: ['🔁'],
    pointer: ['👆'],
    speech: ['📢', '🗣', '💬'],
    alert: ['⚠', '🚨', '❓', '🔥'],
    check: ['✅'],
    baby: ['👶', '🧒', '🤱', '😴'],
    lungs: ['😮', '🤧'],
    drop: ['💧', '🧊', '🥛'],
    stomach: ['🤢'],
    growth: ['📏', '🎲', '☀', '⚖'],
    food: ['🥗', '🍒', '🍌', '🥚', '🍭'],
    syringe: ['💉'],
    shield: ['🦟'],
    home: ['🏠'],
    mail: ['✉', '📤'],
    globe: ['🌐'],
    link: ['🔗'],
    printer: ['🖨'],
    info: ['ℹ', 'ℹ️'],
    thermometer: ['🌡', '🤒'],
    soap: ['🧼'],
    pill: ['💊', '🧴'],
    user: ['👨'],
    cross: ['🩺', '⚕', '🩻', '🏥', '🚑', '👨‍⚕']
  };
  const iconByEmoji = {};
  Object.entries(aliases).forEach(([key, values]) => values.forEach(value => { iconByEmoji[value] = key; }));
  const emojiPattern = /(?:\p{Emoji_Presentation}|[\u{1F000}-\u{1FAFF}]|[☰☀☎⚕⚖⚠✉✍ℹ✕✖])(?:\uFE0F)?(?:\u200D(?:\p{Emoji_Presentation}|[\u{1F000}-\u{1FAFF}]|[☰☀☎⚕⚖⚠✉✍ℹ✕✖])(?:\uFE0F)?)*/gu;
  const ignoredParents = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE|PRE|SVG)$/;

  function iconKey(emoji) {
    const normalized = emoji.replace(/\uFE0F/g, '');
    return iconByEmoji[normalized] || iconByEmoji[String.fromCodePoint(normalized.codePointAt(0))] || 'cross';
  }
  function makeIcon(emoji) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'sd-inline-icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.innerHTML = paths[iconKey(emoji)] || paths.cross;
    return svg;
  }
  function replaceInText(node) {
    if (!node.isConnected) return;
    const text = node.nodeValue;
    emojiPattern.lastIndex = 0;
    const matches = Array.from(text.matchAll(emojiPattern));
    if (!matches.length) return;
    const fragment = document.createDocumentFragment();
    let last = 0;
    matches.forEach(match => {
      if (match.index > last) fragment.appendChild(document.createTextNode(text.slice(last, match.index)));
      fragment.appendChild(makeIcon(match[0]));
      last = match.index + match[0].length;
    });
    if (last < text.length) fragment.appendChild(document.createTextNode(text.slice(last)));
    node.replaceWith(fragment);
  }
  function replaceTree(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) { replaceInText(root); return; }
    if (![Node.ELEMENT_NODE, Node.DOCUMENT_NODE, Node.DOCUMENT_FRAGMENT_NODE].includes(root.nodeType)) return;
    if (root.nodeType === Node.ELEMENT_NODE && ignoredParents.test(root.tagName)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        return parent && !ignoredParents.test(parent.tagName) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(replaceInText);
  }
  function init() {
    replaceTree(document);
    if (typeof MutationObserver === 'undefined') return;
    const observer = new MutationObserver(mutations => {
      mutations.forEach(mutation => mutation.addedNodes.forEach(node => replaceTree(node)));
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

const CONFIG = {
  chambers: {
    dl: {
      whatsapp: '8801791526158',
      phone: '+8801791526158',
      phoneDisplay: '01791-526158',
      nameKey: 'chamber_dl_long',
      hoursKey: 'chamber_dl_hours',
      // JS day: 0=Sun ... 5=Fri, 6=Sat | Doctors Lab: Fri 9-20, others 15-22
      hoursForDay: (day) => (day === 5 ? [9, 20] : [15, 22])
    },
    med: {
      whatsapp: '8801741852610',
      phone: '+8801741852610',
      phoneDisplay: '01741-852610',
      nameKey: 'chamber_med_long',
      hoursKey: 'chamber_med_hours',
      // Medico Jamalganj: Sunday only 14-19
      hoursForDay: (day) => (day === 0 ? [14, 19] : null)
    }
  }
};

/* ---------------- i18n dictionary ---------------- */
const I18N = {
  bn: {
    skip: 'সরাসরি মূল বিষয়বস্তুতে যান',
    top_location: 'হাছন নগর, সুনামগঞ্জ সদর, সিলেট',
    top_specialty: 'নবজাতক ও শিশুরোগ চিকিৎসক',
    top_emergency: 'জরুরি সেবা 999',
    top_serial: 'সিরিয়াল',
    brand_name: 'ডাঃ সৈকত দাস',
    brand_sub: 'শিশুরোগ বিশেষজ্ঞ',
    nav_home: 'হোম', nav_about: 'সম্পর্কে', nav_services: 'সেবাসমূহ',
    nav_chamber: 'চেম্বার ও সময়', nav_tips: 'স্বাস্থ্য টিপস', nav_faq: 'জিজ্ঞাসা', nav_book: 'সিরিয়াল করুন',
    hero_eyebrow: 'সুনামগঞ্জের শিশু চিকিৎসক',
    hero_title1: 'আপনার শিশুর জন্য', hero_title2: 'যত্নের প্রথম ঠিকানা',
    hero_lead: 'নবজাতক থেকে কৈশোর — জ্বর, সর্দি-কাশি, ডায়রিয়া, পুষ্টি ও বৃদ্ধি সংক্রান্ত সব সমস্যায় অভিজ্ঞ শিশুরোগ চিকিৎসকের পরামর্শ পেতে আজই চেম্বারে সিরিয়াল করুন।',
    chip_chittagong: 'চট্টগ্রাম', chip_health: 'স্বাস্থ্য', chip_dhaka: 'ঢাকা',
    hero_book: 'সিরিয়াল বুক করুন',
    hero_p1: 'সরকারি হাসপাতালে শিশুচিকিৎসায় দায়িত্ব পালনের অভিজ্ঞতা',
    hero_p2: 'নবজাতক ও শিশুরোগে বিশেষ প্রশিক্ষণপ্রাপ্ত (DCH, BSMMU)',
    hero_p3: 'সুনামগঞ্জ সদর ও জামালগঞ্জে নিয়মিত চেম্বার',
    card_name: 'ডাঃ সৈকত দাস',
    card_spec_label: 'বিশেষজ্ঞতা', card_spec_val: 'নবজাতক ও শিশুরোগ',
    card_served_label: 'দায়িত্ব পালন', card_served_val: '২৫০ শয্যা জেলা সদর হাসপাতাল, সুনামগঞ্জ',
    card_org_label: 'সংগঠন', card_org_val: 'বিএমএ সুনামগঞ্জ (প্রাক্তন সাংগঠনিক সম্পাদক)',
    card_btn: 'চেম্বারের সময় দেখুন',
    quick_call_t: 'কল করে সিরিয়াল', quick_call_s: 'ডক্টর\'স ল্যাব: 01791-526158',
    quick_wa_t: 'বার্তা পাঠান', quick_wa_s: 'সরাসরি চেম্বারে বার্তা পৌঁছাবে',
    quick_book_t: 'অনলাইন সিরিয়াল বার্তা', quick_book_s: 'তারিখ ও সময় বেছে পাঠান',
    quick_map_t: 'চেম্বার ও মানচিত্র', quick_map_s: 'সুনামগঞ্জ সদর ও জামালগঞ্জ',
    stat1_label: 'চেম্বার — সুনামগঞ্জ সদর ও জামালগঞ্জ',
    stat2_unit: 'দিন', stat2_label: 'সপ্তাহে ডক্টর\'স ল্যাবে রোগী দেখা হয়',
    stat3_label: 'মূল যোগ্যতা — MBBS, BCS, DCH',
    stat4_label: 'জরুরি প্রয়োজনে জাতীয় জরুরি সেবা',
    about_eyebrow: 'পরিচিতি', about_title: 'ডাঃ সৈকত দাস সম্পর্কে',
    about_p1: 'ডাঃ সৈকত দাস সুনামগঞ্জের একজন নবজাতক ও শিশুরোগ চিকিৎসক। এমবিবিএস (চট্টগ্রাম) পাস করে বিসিএস (স্বাস্থ্য) ক্যাডারে যোগ দেন তিনি। পরবর্তীতে বঙ্গবন্ধু শেখ মুজিব মেডিকেল বিশ্ববিদ্যালয় (BSMMU), ঢাকা থেকে <strong>DCH (Diploma in Child Health)</strong> — শিশুস্বাস্থ্যে বিশেষ প্রশিক্ষণ সম্পন্ন করেন।',
    about_p2: 'বাংলাদেশ সরকারের স্বাস্থ্য সেবায় কর্মরত থাকাকালীন তিনি <strong>২৫০ শয্যা বিশিষ্ট জেলা সদর হাসপাতাল, সুনামগঞ্জ</strong>-এর জরুরি বিভাগ ও শিশু চিকিৎসা সেবায় দায়িত্ব পালন করেছেন। নিজ জেলার মানুষের কাছে সহজলভ্য চিকিৎসক হিসেবে তিনি পরিচিত।',
    about_p3: 'চিকিৎসা পেশার পাশাপাশি তিনি সংগঠনিক কাজেও সক্রিয় ছিলেন — বাংলাদেশ মেডিক্যাল অ্যাসোসিয়েশন (বিএমএ), সুনামগঞ্জ জেলা শাখার <strong>সাংগঠনিক সম্পাদক</strong> হিসেবে দায়িত্ব পালন করেছেন এবং সুনামগঞ্জ মেডিকেল স্টুডেন্টস অ্যাসোসিয়েশনের (প্রতিষ্ঠা: ২০১৫) <strong>প্রতিষ্ঠাতা আহ্বায়ক</strong> তিনি।',
    cred_mbbs_t: 'এমবিবিএস', cred_mbbs_d: 'চট্টগ্রাম',
    cred_bcs_t: 'বিসিএস (স্বাস্থ্য)', cred_bcs_d: 'বাংলাদেশ সিভিল সার্ভিস — স্বাস্থ্য ক্যাডার',
    cred_dch_t: 'ডিসিএইচ (শিশুরোগ)', cred_dch_d: 'BSMMU, ঢাকা — শিশুস্বাস্থ্যে বিশেষ প্রশিক্ষণ',
    org_title: 'সংগঠনিক ভূমিকা ও কর্মজীবন',
    tl1: 'সুনামগঞ্জ মেডিকেল স্টুডেন্টস অ্যাসোসিয়েশন প্রতিষ্ঠা — প্রতিষ্ঠাতা আহ্বায়ক',
    tl2: 'সাংগঠনিক সম্পাদক, বিএমএ সুনামগঞ্জ জেলা শাখা',
    tl3: 'মেডিকেল অফিসার, ২৫০ শয্যা জেলা সদর হাসপাতাল, সুনামগঞ্জ',
    writing_title: 'জনসচেতনতামূলক লেখা',
    writing_text: 'শিশুস্বাস্থ্য নিয়ে স্থানীয় পত্রিকায় তিনি সচেতনতামূলক লেখা প্রকাশ করেছেন — যেমন অপরিপক্ক লিচুর ঝুঁকি ও চোখ ওঠা রোগ প্রতিরোধ। নিচের “স্বাস্থ্য টিপস” অংশে লেখাগুলো দেখুন।',
    writing_link: 'লেখা ও টিপস পড়ুন',
    svc_eyebrow: 'সেবাসমূহ', svc_title: 'কোন সমস্যায় দেখাতে পারেন',
    svc_lead: 'নবজাতক থেকে কৈশোর বয়সী শিশুদের সাধারণ ও জটিল রোগের প্রাথমিক মূল্যায়ন, চিকিৎসা ও প্রয়োজনীয় ব্যবস্থাপনা।',
    s1t: 'নবজাতক সেবা', s1d: 'জন্মের পর থেকে নবজাতকের যত্ন, ওজন বৃদ্ধি পর্যবেক্ষণ, বুকের দুধ খাওয়ানো ও ঘুম–জাগরণের পরামর্শ।',
    s2t: 'জ্বর, সর্দি-কাশি ও শ্বাসকষ্ট', s2d: 'শিশুর জ্বর, সর্দি-কাশি, গলা ব্যথা, নিউমোনিয়ার লক্ষণ ও শ্বাসকষ্টের মূল্যায়ন এবং চিকিৎসা ব্যবস্থাপনা।',
    s3t: 'ডায়রিয়া ও পানিশূন্যতা', s3d: 'ডায়রিয়া, বমি ও পানিশূন্যতার লক্ষণ চিনে দ্রুত স্যালাইনসহ চিকিৎসা ব্যবস্থাপনা — শিশুর জন্য সবচেয়ে জরুরি বিষয়।',
    s4t: 'হজম ও পেটের সমস্যা', s4d: 'পেট ব্যথা, বমি, কোষ্ঠকাঠিন্য, গ্যাস ও হজমজনিত সমস্যার কারণ নির্ণয় ও পরামর্শ।',
    s5t: 'পুষ্টি, বৃদ্ধি ও বিকাশ', s5d: 'বয়স অনুযায়ী ওজন-উচ্চতা পর্যবেক্ষণ, পুষ্টিকর খাবারের পরিকল্পনা ও বিকাশজনিত পরামর্শ।',
    s6t: 'টিকাদান ও সাধারণ পরামর্শ', s6d: 'শিশুর টিকাদান সূচি অনুসরণ, চোখ ওঠা, ত্বকের রোগসহ সাধারণ শিশুরোগের পরামর্শ ও চিকিৎসা।',
    alert_note: 'শিশুর শ্বাসকষ্ট, খিঁচুনি, অচেতন ভাব, অতিরিক্ত পানিশূন্যতা বা জ্বর না কমলে দেরি না করে সরাসরি নিকটস্থ হাসপাতালের জরুরি বিভাগে নিন। জাতীয় জরুরি সেবা: 999।',
    sym_eyebrow: 'দ্রুত সহায়িকা', sym_title: 'শিশুর কী সমস্যা? বেছে নিন',
    sym_lead: 'একটি লক্ষণ বেছে নিলে সেই অবস্থায় সাধারণত কী করবেন এবং কত দ্রুত চিকিৎসককে দেখাবেন — তার ধারণা পাবেন। মনে রাখবেন: এটি চিকিৎসার বিকল্প নয়।',
    sym_chip_fever: '🌡 জ্বর', sym_chip_breathing: '😮‍💨 কাশি / শ্বাসকষ্ট',
    sym_chip_diarrhea: '💧 ডায়রিয়া / বমি', sym_chip_newborn: '👶 নবজাতক',
    sym_chip_stomach: '🤢 পেটব্যথা / হজম', sym_chip_skin: '👁 চোখ ওঠা / ত্বক',
    sym_chip_growth: '🥗 পুষ্টি / বৃদ্ধি / টিকা',
    sym_placeholder: '👆 উপরে একটি লক্ষণে ক্লিক করুন — এখানে পরামর্শ দেখা যাবে।',
    sym_book: 'সিরিয়ালের জন্য বার্তা পাঠান', sym_call: 'কল করুন',
    sym_urgent: '⚠ আজই চিকিৎসক দেখান / প্রয়োজনে হাসপাতালে যান',
    sym_normal: 'সাধারণত চেম্বারে দেখানোই যথেষ্ট — তবে অবস্থা খারাপ হলে দেরি করবেন না',
    ch_eyebrow: 'চেম্বার ও সময়সূচী', ch_title: 'কোথায়, কখন রোগী দেখেন',
    ch_lead: 'দুটি চেম্বারে নিয়মিত রোগী দেখা হয়। আসার আগে ফোন করে সিরিয়াল নিশ্চিত করুন — সময়সূচী পরিবর্তন হতে পারে।',
    ch_badge1: 'সুনামগঞ্জ সদর', ch_name1: 'ডক্টর\'স ল্যাব, সুনামগঞ্জ',
    ch_addr_label: 'ঠিকানা', ch_addr1: 'প্রমা ভিউ, পূর্বি-৬১, হাসপাতাল রোড, হাছন নগর, সুনামগঞ্জ ৩০০০',
    ch_hours_label: 'রোগী দেখার সময়',
    ch_hours1: 'শনি–বৃহস্পতিবার: বিকাল ৩:০০ – রাত ১০:০০', ch_hours1b: 'শুক্রবার: সকাল ৯:০০ – রাত ৮:০০',
    ch_serial_label: 'সিরিয়াল',
    ch_badge2: 'জামালগঞ্জ', ch_name2: 'মেডিকো ডিজিটাল ডায়াগনস্টিক',
    ch_addr_label2: 'ঠিকানা', ch_addr2: 'সি অ্যান্ড বি রোড, সাচনা বাজার, জামালগঞ্জ, সুনামগঞ্জ',
    ch_hours_label2: 'রোগী দেখার সময়',
    ch_hours2: 'প্রতি রবিবার: দুপুর ২:০০ – সন্ধ্যা ৭:০০', ch_hours2b: 'অন্যান্য দিন এই চেম্বারে রোগী দেখা হয় না',
    ch_serial_label2: 'সিরিয়াল',
    btn_call: 'কল করুন', btn_map: 'মানচিত্রে দেখুন', btn_call2: 'কল করুন', btn_map2: 'মানচিত্রে দেখুন',
    step1t: 'ফোন করুন বা বার্তা পাঠান', step1d: 'চেম্বারের নম্বরে কল করুন, অথবা নিচের ফর্ম থেকে WhatsApp বার্তা পাঠান।',
    step2t: 'নির্ধারিত সময়ে আসুন', step2d: 'শিশুর টিকাদান কার্ড ও আগের প্রেসক্রিপশন/রিপোর্ট সঙ্গে আনুন।',
    step3t: 'চিকিৎসা ও পরামর্শ নিন', step3d: 'পরীক্ষা-নিরীক্ষা শেষে ব্যবস্থাপত্র ও বাড়িতে যত্নের নির্দেশনা বুঝে নিন।',
    bk_eyebrow: 'সিরিয়াল বুকিং', bk_title: 'সিরিয়ালের জন্য বার্তা পাঠান',
    bk_text: 'নিচের ফর্মটি পূরণ করে “WhatsApp-এ পাঠান” বোতামে ক্লিক করলে আপনার বার্তা সরাসরি চেম্বারের WhatsApp নম্বরে খুলে যাবে। অথবা সরাসরি কল করুন — 01791-526158।',
    bk_p1: 'জরুরি রোগীর ক্ষেত্রে ফোন করে আগে জানান',
    bk_p2: 'শিশুর বয়স ও সমস্যার সংক্ষিপ্ত বর্ণনা লিখুন',
    bk_p3: 'পছন্দের তারিখ ও সময় বেছে নিন — চেম্বার অনুযায়ী স্লট আসবে',
    bk_p4: 'বার্তা পাঠানোর পর চেম্বার থেকে নিশ্চিতকরণ পেতে অপেক্ষা করুন',
    bk_alt_label: 'সরাসরি চেম্বারে কল:',
    bk_alt1: 'ডক্টর\'স ল্যাব', bk_alt2: 'মেডিকো ডিজিটাল (জামালগঞ্জ)',
    f_name: 'রোগীর নাম *', f_name_ph: 'যেমন: আরিফুল ইসলাম',
    f_age: 'শিশুর বয়স *', f_age_ph: 'যেমন: ২ বছর ৩ মাস',
    f_phone: 'অভিভাবকের মোবাইল *',
    f_chamber: 'কোন চেম্বার?',
    opt_dl: 'ডক্টর\'স ল্যাব, সুনামগঞ্জ', opt_med: 'মেডিকো ডিজিটাল, জামালগঞ্জ (শুধু রবিবার)',
    f_date: 'পছন্দের তারিখ *', f_slot: 'পছন্দের সময় *', slot_pick: '— সময় বেছে নিন —',
    f_problem: 'সমস্যার বিবরণ', f_problem_ph: 'যেমন: ২ দিন ধরে জ্বর, সর্দি-কাশি আছে…',
    f_submit: 'WhatsApp-এ সিরিয়ালের বার্তা পাঠান',
    f_note: 'বোতামটি আপনার WhatsApp খুলবে — এখানে কোনো তথ্য সংরক্ষণ বা পাঠানো হয় না।',
    tips_eyebrow: 'স্বাস্থ্য পরামর্শ', tips_title: 'ডাঃ সৈকত দাসের লেখা ও শিশুস্বাস্থ্য টিপস',
    tips_lead: 'পত্রিকায় প্রকাশিত তাঁর সচেতনতামূলক লেখা এবং প্রতিদিনের যত্নের জন্য দরকারি সাধারণ টিপস। এগুলো সাধারণ তথ্য — ব্যক্তিগত চিকিৎসার জন্য চেম্বারে দেখান।',
    a1date: '৩১ মে ২০১৯', a1t: 'অপরিপক্ক লিচু খেলে হতে পারে খিচুনি, সাবধান…',
    a1d: 'অপরিপক্ক লিচুতে থাকা হাইপোগ্লাইসিন এ ও মিথাইলিন সাইক্লোপ্রোপাইল গ্লাইসিন শিশুদের জন্য ক্ষতিকর হতে পারে — খিচুনি এমনকি মৃত্যু পর্যন্ত ঝুঁকি। সচেতনতামূলক এই লেখায় শিশুদের লিচু খাওয়ার সতর্কতা তুলে ধরেছেন তিনি।',
    a1link: 'লেখাটি পড়ুন',
    a2date: '২৮ সেপ্টেম্বর ২০২২', a2t: 'চোখ ওঠা রোগ নিয়ে কিছু কথা',
    a2d: 'চোখ ওঠা (কনজাংটিভাইটিস) খুবই ছোঁয়াচে। পরিবারের সবাই আলাদা তোয়ালে ব্যবহার, ঘন ঘন হাত ধোয়া ও চোখে হাত না দেওয়ার মতো প্রতিরোধমূলক পরামর্শ দিয়েছেন তিনি এই লেখায়।',
    a2link: 'লেখাটি পড়ুন',
    tip1t: 'শিশুর জ্বর হলে', tip1d: 'বয়স অনুযায়ী চিকিৎসকের পরামর্শে জ্বরের ওষুধ দিন, পর্যাপ্ত তরল খাওয়ান ও বিশ্রাম দিন। শিশু ঢুলে পড়লে, খিঁচুনি হলে, শ্বাস নিতে কষ্ট হলে বা জ্বর বারবার ফিরে এলে দেরি না করে চিকিৎসককে দেখান।',
    tip2t: 'ডায়রিয়ায় ORS', tip2d: 'ডায়রিয়া হলে স্যালাইন (ORS) ঘন ঘন অল্প অল্প করে খাওয়ান — পানিশূন্যতাই শিশুর সবচেয়ে বড় ঝুঁকি। মুখ শুকিয়ে যাওয়া, প্রস্রাব কমে যাওয়া বা ঢুলে পড়া দেখলে সঙ্গে সঙ্গে হাসপাতালে নিন।',
    tip3t: 'হাত ধোয়ার অভ্যাস', tip3d: 'খাওয়ার আগে, টয়লেটের পর ও বাইরে থেকে এলে সাবান দিয়ে হাত ধোয়া শেখান। এতে ডায়রিয়া, চোখ ওঠা ও শ্বাসতন্ত্রের সংক্রমণের ঝুঁকি অনেক কমে।',
    tip4t: 'বয়স অনুযায়ী খাবার', tip4d: '৬ মাসের পর থেকে বয়স অনুযায়ী ধীরে ধীরে বাড়তি খাবার শুরু করুন — ডিম, মাছ, ডাল, শাকসবজি ও ফল। নতুন খাবার একবারে একটি করে শুরু করুন, যাতে সমস্যা হলে কারণ বোঝা যায়।',
    vac_title: '💉 বাংলাদেশের সম্প্রসারিত টিকাদান কর্মসূচি (EPI) — সাধারণ সূচি',
    vac_lead: 'নবজাতক থেকে ১৫ মাস পর্যন্ত নিয়মিত টিকাগুলো সাধারণত এভাবে দেওয়া হয়। তবে আপনার শিশুর টিকাদান কার্ডই মূল ভিত্তি — কার্ড অনুযায়ী টিকাকেন্দ্র বা চিকিৎসকের পরামর্শে নিশ্চিত হয়ে নিন।',
    vac_th_age: 'বয়স', vac_th_vacc: 'টিকা', vac_th_note: 'মন্তব্য',
    vac_r1a: 'জন্মের সময়', vac_r1v: 'BCG, OPV-0, Hepatitis-B', vac_r1n: 'জন্মের পর যত দ্রুত সম্ভব',
    vac_wk: '৬ সপ্তাহ', vac_r2v: 'Pentavalent-1, OPV-1, PCV-1, Rotavirus-1',
    vac_wk2: '১০ সপ্তাহ', vac_r3v: 'Pentavalent-2, OPV-2, PCV-2, Rotavirus-2',
    vac_wk3: '১৪ সপ্তাহ', vac_r4v: 'Pentavalent-3, OPV-3, PCV-3, Rotavirus-3',
    vac_r5a: '৯ মাস', vac_r5v: 'MR-1 (হাম-রুবেলা)', vac_r5n: 'কিছু এলাকায় JE টিকা যোগ হতে পারে',
    vac_r6a: '১৫ মাস', vac_r6v: 'MR-2 (হাম-রুবেলা)', vac_r6n: 'দ্বিতীয় ডোজ',
    vac_note: '⚠️ টিকার সময় হালকা জ্বর বা ফোলা স্বাভাবিক হতে পারে। শিশু অসুস্থ থাকলে টিকা দেওয়ার আগে চিকিৎসকের পরামর্শ নিন। সঠিক ও হালনাগাদ সূচির জন্য EPI কেন্দ্রে যোগাযোগ করুন।',
    faq_eyebrow: 'সাধারণ প্রশ্ন', faq_title: 'জিজ্ঞাসা ও উত্তর',
    q1: 'সিরিয়াল কীভাবে নেব?', q1a: 'ডক্টর\'স ল্যাব সুনামগঞ্জের জন্য 01791-526158 নম্বরে এবং জামালগঞ্জের মেডিকো ডিজিটালের জন্য 01741-852610 নম্বরে কল করে সিরিয়াল নিন। এই পেজের ফর্ম থেকে তারিখ ও সময় বেছে WhatsApp বার্তাও পাঠাতে পারেন।',
    q2: 'প্রথমবার দেখাতে কী কী সঙ্গে আনব?', q2a: 'শিশুর টিকাদান কার্ড (যদি থাকে), আগের ব্যবস্থাপত্র ও ল্যাব রিপোর্ট সঙ্গে আনুন। শিশুর সমস্যা কবে থেকে শুরু হয়েছে তা সংক্ষেপে মনে রাখুন।',
    q3: 'শিশুর জ্বর বেশি হলে কী করব?', q3a: 'বয়স অনুযায়ী চিকিৎসকের পরামর্শমতো জ্বরের ওষুধ দিন, পর্যায়... পর্যাপ্ত তরল খাওয়ান। শিশু ঢুলে পড়লে, খিঁচুনি হলে, শ্বাসকষ্ট বা পানিশূন্যতার লক্ষণ দেখা দিলে দেরি না করে হাসপাতালের জরুরি বিভাগে নিন।',
    q4: 'চেম্বারের সময় কি পরিবর্তন হয়?', q4a: 'সময়সূচী মাঝে মাঝে পরিবর্তন হতে পারে। তাই চেম্বারে আসার আগে ফোন করে সময় নিশ্চিত করে নেওয়াই সবচেয়ে ভালো। এই পেজে প্রতিটি চেম্বারের আজকের অবস্থা (খোলা/বন্ধ) সরাসরি দেখা যায়।',
    q5: 'ভিজিট ফি কত?', q5a: 'ফি সময়ে সময়ে পরিবর্তন হতে পারে — সঠিক ও হালনাগাদ তথ্যের জন্য চেম্বারে ফোন করে জেনে নিন: ডক্টর\'স ল্যাব 01791-526158, মেডিকো ডিজিটাল 01741-852610।',
    q6: 'জরুরি অবস্থায় কী করব?', q6a: 'শ্বাসকষ্ট, খিঁচুনি, অচেতন ভাব বা অতিরিক্ত পানিশূন্যতা দেখলে চেম্বারের অপেক্ষা না করে সরাসরি নিকটস্থ হাসপাতালের জরুরি বিভাগে যান, অথবা জাতীয় জরুরি সেবা 999-এ কল করুন।',
    share_title: 'এই তথ্য পরিচিতদের সঙ্গে ভাগ করুন', share_btn: 'শেয়ার করুন', copy_btn: 'লিংক কপি করুন',
    cta_title: 'শিশুর চিকিৎসার জন্য আজই সিরিয়াল নিন',
    cta_sub: 'ডক্টর\'স ল্যাব, সুনামগঞ্জ — প্রতিদিন বিকাল ৩টা থেকে রাত ১০টা (শুক্রবার সকাল ৯টা–রাত ৮টা)',
    cta_btn2: 'অনলাইনে বার্তা পাঠান',
    brand_name2: 'ডাঃ সৈকত দাস', footer_spec: 'নবজাতক ও শিশুরোগ চিকিৎসক',
    footer_menu: 'মেনু', nav_about2: 'সম্পর্কে', nav_services2: 'সেবাসমূহ', nav_chamber2: 'চেম্বার ও সময়',
    nav_tips2: 'স্বাস্থ্য টিপস', footer_book: 'সিরিয়াল করুন', footer_contact: 'যোগাযোগ',
    footer_dl: 'ডক্টর\'স ল্যাব', footer_med: 'মেডিকো ডিজিটাল, জামালগঞ্জ',
    footer_addr: 'হাছন নগর, সুনামগঞ্জ সদর, সিলেট',
    rights: 'ডাঃ সৈকত দাস, সুনামগঞ্জ। সর্বস্বত্ব সংরক্ষিত।',
    disclaimer: 'এই ওয়েবসাইটের চেম্বার তথ্য পাবলিক listing অনুযায়ী — সময়সূচী পরিবর্তন হতে পারে, ফোন করে নিশ্চিত করুন। জরুরি চিকিৎসার জন্য সরাসরি নিকটস্থ হাসপাতালে যোগাযোগ করুন। এই সাইটের স্বাস্থ্য তথ্য সাধারণ সচেতনতার জন্য, চিকিৎসকের পরামর্শের বিকল্প নয়।',
    mb1: 'সুনামগঞ্জ সিরিয়াল', mb2: 'জামালগঞ্জ সিরিয়াল', mb3: 'সিরিয়াল নিন',
    /* dynamic / JS-only */
    status_open_until: 'এখন খোলা আছে — বন্ধ হবে {time}টায়',
    status_opens_today: 'এখন বন্ধ — আজ {time}টায় খুলবে',
    status_opens_tomorrow: 'এখন বন্ধ — আগামীকাল {time}টায় খুলবে',
    status_opens_day: 'এখন বন্ধ — {day} {time}টায় খুলবে',
    today_line: 'আজ ({day}): {range}',
    today_closed: 'আজ ({day}) এই চেম্বারে রোগী দেখা হয় না',
    clock_now: 'এখন: {day}, {time}',
    slot_hint_dl: '{day} ডক্টর\'স ল্যাবে {range} — একটি সময় বেছে নিন।',
    slot_hint_med_ok: '{day} মেডিকো ডিজিটালে {range} — একটি সময় বেছে নিন।',
    slot_hint_med_closed: 'মেডিকো ডিজিটালে শুধু রবিবার রোগী দেখা হয় — একটি রবিবারের তারিখ বেছে নিন, অথবা ডক্টর\'স ল্যাব বেছে নিন।',
    slot_hint_none: 'এই তারিখে আর কোনো স্লট খালি নেই — অন্য তারিখ বেছে নিন।',
    err_name: 'অনুগ্রহ করে রোগীর নাম লিখুন।',
    err_age: 'অনুগ্রহ করে শিশুর বয়স লিখুন।',
    err_phone: 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01XXXXXXXXX)।',
    err_date: 'অনুগ্রহ করে তারিখ বেছে নিন (আজ বা ভবিষ্যৎ)।',
    err_slot: 'অনুগ্রহ করে একটি সময় বেছে নিন।',
    toast_fix: 'অনুগ্রহ করে লাল চিহ্নিত ঘরগুলো ঠিক করুন।',
    toast_copied: 'লিংক কপি হয়েছে ✓',
    toast_copy_fail: 'লিংকটি ব্রাউজারের অ্যাড্রেস বার থেকে কপি করুন।',
    share_text: 'ডাঃ সৈকত দাস — নবজাতক ও শিশুরোগ চিকিৎসক, সুনামগঞ্জ। চেম্বার ও সিরিয়ালের তথ্য:',
    wa_greeting: 'আসসালামু আলাইকুম, ডাঃ সৈকত দাসের চেম্বারে সিরিয়াল নিতে চাই।',
    wa_name: 'রোগীর নাম', wa_age: 'শিশুর বয়স', wa_phone: 'অভিভাবকের মোবাইল',
    wa_chamber: 'চেম্বার', wa_date: 'তারিখ', wa_time: 'সময়', wa_problem: 'সমস্যা',
    chamber_dl_long: 'ডক্টর\'স ল্যাব, সুনামগঞ্জ', chamber_med_long: 'মেডিকো ডিজিটাল ডায়াগনস্টিক, জামালগঞ্জ',
    nav_articles: 'নিবন্ধ', nav_vaccine: 'টিকা', nav_contact: 'যোগাযোগ',
    nav_articles2: 'নিবন্ধ', nav_vaccine2: 'টিকা সূচি', nav_faq2: 'জিজ্ঞাসা ও উত্তর',
    footer_info: 'তথ্য ও টিপস',
    pg_about_t: 'ডাঃ সৈকত দাস সম্পর্কে',
    pg_about_lead: 'সুনামগঞ্জের নিজের মানুষের শিশুদের সেবায় নিবেদিত একজন নবজাতক ও শিশুরোগ চিকিৎসক — শিক্ষা, কর্মজীবন ও সংগঠনিক যাত্রার গল্প।',
    pg_about_card: 'নবজাতক ও শিশুরোগ চিকিৎসক। বিএমডিসি রেজিস্ট্রেশন নং: ৮১৩৯৫। সরকারি স্বাস্থ্য সেবায় অভিজ্ঞতার পাশাপাশি সুনামগঞ্জ সদর ও জামালগঞ্জে চেম্বার সেবার listing থেকে তথ্য সংকলিত; আসার আগে ফোনে বর্তমান তথ্য নিশ্চিত করুন।',
    pg_services_t: 'কোন সমস্যায় দেখাতে পারেন',
    pg_services_lead: 'নবজাতক থেকে কৈশোর — সাধারণ থেকে জটিল, প্রতিটি সমস্যার প্রাথমিক মূল্যায়ন, চিকিৎসা ও প্রয়োজনীয় ব্যবস্থাপনা। প্রতিটি সেবার বিস্তারিত নিচে দেওয়া হলো।',
    pg_chamber_t: 'কোথায়, কখন রোগী দেখেন',
    pg_chamber_lead: 'সুনামগঞ্জ সদর ও জামালগঞ্জে দুটি চেম্বার। প্রতিদিনের live অবস্থা দেখে নিকটস্থ চেম্বারে সিরিয়াল নিন — আসার আগে ফোন করে সময় নিশ্চিত করুন।',
    pg_appointment_t: 'সিরিয়াল বুকিং',
    pg_appointment_lead: 'তারিখ ও সময় বেছে WhatsApp-এ সিরিয়ালের বার্তা পাঠান — অথবা সরাসরি চেম্বারে কল করুন। কোনো তথ্য এই ওয়েবসাইটে সংরক্ষণ করা হয় না।',
    pg_health_t: 'স্বাস্থ্য টিপস লাইব্রেরি',
    pg_health_lead: 'শিশুর প্রতিদিনের যত্নের জন্য ৩৬টি ব্যবহারিক টিপস — ক্যাটাগরি অনুযায়ী ফিল্টার করুন অথবা শব্দ দিয়ে খুঁজুন।',
    pg_articles_t: 'লেখা ও নিবন্ধসমূহ',
    pg_articles_lead: 'Haor24 পত্রিকায় প্রকাশিত তাঁর সচেতনতামূলক লেখাসহ শিশুস্বাস্থ্য বিষয়ক নিবন্ধ — পড়ুন, শেয়ার করুন, সচেতন থাকুন।',
    pg_articles_note: '“মূলত প্রকাশিত” ব্যাজযুক্ত নিবন্ধগুলো প্রথমে পত্রিকায় ছাপা হয়েছিল',
    pg_faq_t: 'জিজ্ঞাসা ও উত্তর',
    pg_faq_lead: 'সিরিয়াল, চেম্বার, টিকা ও জরুরি পরিস্থিতি নিয়ে ২৪টি সাধারণ প্রশ্নের উত্তর। খুঁজে না পেলে চেম্বারে ফোন করুন।',
    pg_vaccine_t: 'EPI টিকা সূচি — সম্পূর্ণ গাইড',
    pg_vaccine_lead: 'জন্ম থেকে ১৫ মাস পর্যন্ত বাংলাদেশের সম্প্রসারিত টিকাদান কর্মসূচি (EPI)-এর সাধারণ সূচি। আপনার শিশুর টিকাদান কার্ডই মূল ভিত্তি — সর্বশেষ সূচির জন্য EPI কেন্দ্রে যাচাই করুন।',
    pg_contact_t: 'যোগাযোগ করুন',
    pg_contact_lead: 'সিরিয়াল, চেম্বারের সময় বা যেকোনো তথ্যের জন্য কল করুন অথবা বার্তা পাঠান। জরুরি প্রয়োজনে সরাসরি হাসপাতালে যান।',
    pg_resources_t: 'দরকারি লিংক ও রিসোর্স',
    pg_resources_lead: 'অফিসিয়াল স্বাস্থ্য সেবা, জরুরি ফোন নম্বর এবং এই ওয়েবসাইটের তথ্য পেজসমূহ — এক জায়গায় সাজানো।',
    ct_name: 'আপনার নাম *', ct_topic: 'বিষয়', ct_msg: 'আপনার বার্তা *',
    ct_msg_ph: 'আপনার প্রশ্ন বা বার্তা সংক্ষেপে লিখুন…', ct_submit: 'WhatsApp-এ বার্তা পাঠান',
    exp_eyebrow: 'আরও জানুন', exp_title: 'সম্পূর্ণ ওয়েবসাইট ঘুরে দেখুন',
    exp_lead: 'স্যারের পরিচিতি থেকে টিকা সূচি পর্যন্ত — প্রতিটি বিষয়ের বিস্তারিত আলাদা পেজে সাজানো আছে।',
    exp1t: 'সম্পর্কে', exp1d: 'শিক্ষা, কর্মজীবন ও সংগঠনিক যাত্রা',
    exp2t: 'সেবাসমূহ', exp2d: '১২টি সেবার বিস্তারিত বিবরণ ও সতর্কতা',
    exp3t: 'চেম্বার ও সময়সূচী', exp3d: 'সাপ্তাহিক timetable, ঠিকানা ও মানচিত্র',
    exp4t: 'স্বাস্থ্য টিপস', exp4d: '৩৬টি ব্যবহারিক টিপস — সার্চ ও ফিল্টারসহ',
    exp5t: 'নিবন্ধসমূহ', exp5d: 'পত্রিকায় প্রকাশিত লেখাসহ ১০টি নিবন্ধ',
    exp6t: 'EPI টিকা সূচি', exp6d: 'জন্ম থেকে ১৫ মাস — সম্পূর্ণ টেবিল ও গাইড',
    exp7t: 'জিজ্ঞাসা ও উত্তর', exp7d: '২৪টি সাধারণ প্রশ্নের উত্তর',
    exp8t: 'দরকারি লিংক', exp8d: 'অফিসিয়াল স্বাস্থ্য রিসোর্স ও জরুরি নম্বর',
    exp_go: 'পেজটি দেখুন',
    days: ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার']
  },
  en: {
    skip: 'Skip to main content',
    top_location: 'Hasnanagar, Sunamganj Sadar, Sylhet',
    top_specialty: 'Neonatology & Paediatrics Physician',
    top_emergency: 'Emergency service 999',
    top_serial: 'Serial',
    brand_name: 'Dr. Saikat Das',
    brand_sub: 'Child Health Specialist',
    nav_home: 'Home', nav_about: 'About', nav_services: 'Services',
    nav_chamber: 'Chamber & Hours', nav_tips: 'Health Tips', nav_faq: 'FAQ', nav_book: 'Book Serial',
    hero_eyebrow: 'Child Specialist in Sunamganj',
    hero_title1: 'The first address of care', hero_title2: 'for your child',
    hero_lead: 'From newborns to teenagers — for fever, cough & cold, diarrhoea, nutrition and growth concerns, book a serial today with an experienced paediatric physician.',
    chip_chittagong: 'Chittagong', chip_health: 'Health', chip_dhaka: 'Dhaka',
    hero_book: 'Book a Serial',
    hero_p1: 'Experience serving children at a government district hospital',
    hero_p2: 'Specially trained in child health (DCH, BSMMU)',
    hero_p3: 'Regular chambers in Sunamganj Sadar & Jamalganj',
    card_name: 'Dr. Saikat Das',
    card_spec_label: 'Specialty', card_spec_val: 'Neonatology & Paediatrics',
    card_served_label: 'Served at', card_served_val: '250-bed District Sadar Hospital, Sunamganj',
    card_org_label: 'Organisation', card_org_val: 'BMA Sunamganj (former Organising Secretary)',
    card_btn: 'See Chamber Hours',
    quick_call_t: 'Call for Serial', quick_call_s: 'Doctors Lab: 01791-526158',
    quick_wa_t: 'Message Us', quick_wa_s: 'Message goes straight to the chamber',
    quick_book_t: 'Online Serial Message', quick_book_s: 'Pick a date & time and send',
    quick_map_t: 'Chambers & Map', quick_map_s: 'Sunamganj Sadar & Jamalganj',
    stat1_label: 'Chambers — Sunamganj Sadar & Jamalganj',
    stat2_unit: 'days', stat2_label: 'a week at Doctors Lab',
    stat3_label: 'Core qualifications — MBBS, BCS, DCH',
    stat4_label: 'National emergency service for urgent needs',
    about_eyebrow: 'Profile', about_title: 'About Dr. Saikat Das',
    about_p1: 'Dr. Saikat Das is a neonatology and paediatrics physician in Sunamganj. After completing his MBBS (Chittagong), he joined the BCS (Health) cadre. Later, he completed his <strong>DCH (Diploma in Child Health)</strong> — specialised training in child health — from Bangabandhu Sheikh Mujib Medical University (BSMMU), Dhaka.',
    about_p2: 'While serving in Bangladesh government health services, he worked in the emergency department and child care services of the <strong>250-bed District Sadar Hospital, Sunamganj</strong>. He is known locally as an accessible, caring physician for families in his home district.',
    about_p3: 'Alongside medicine, he has been active in professional organisations — he served as <strong>Organising Secretary</strong> of the Bangladesh Medical Association (BMA), Sunamganj District Branch, and is the <strong>founding convener</strong> of the Sunamganj Medical Students Association (founded 2015).',
    cred_mbbs_t: 'MBBS', cred_mbbs_d: 'Chittagong',
    cred_bcs_t: 'BCS (Health)', cred_bcs_d: 'Bangladesh Civil Service — Health Cadre',
    cred_dch_t: 'DCH (Child Health)', cred_dch_d: 'BSMMU, Dhaka — specialised training in child health',
    org_title: 'Organisational Roles & Career',
    tl1: 'Founded Sunamganj Medical Students Association — Founding Convener',
    tl2: 'Organising Secretary, BMA Sunamganj District Branch',
    tl3: 'Medical Officer, 250-bed District Sadar Hospital, Sunamganj',
    writing_title: 'Public Health Writing',
    writing_text: 'He has written awareness articles on child health in local newspapers — such as the risks of unripe lychee and preventing conjunctivitis. See his articles in the "Health Tips" section below.',
    writing_link: 'Read articles & tips',
    svc_eyebrow: 'Services', svc_title: 'When you can see him',
    svc_lead: 'Initial assessment, treatment and necessary management for common and complex illnesses of children from newborn to adolescence.',
    s1t: 'Newborn Care', s1d: 'Newborn care from birth, weight-gain monitoring, breastfeeding guidance and sleep–wake advice.',
    s2t: 'Fever, Cold-Cough & Breathing Difficulty', s2d: 'Assessment and management of fever, cold-cough, sore throat, pneumonia symptoms and breathing difficulty in children.',
    s3t: 'Diarrhoea & Dehydration', s3d: 'Recognising diarrhoea, vomiting and dehydration signs with prompt saline and treatment — the most critical issue for children.',
    s4t: 'Digestion & Stomach Problems', s4d: 'Finding the cause of stomach pain, vomiting, constipation, gas and digestive problems, with advice.',
    s5t: 'Nutrition, Growth & Development', s5d: 'Age-based weight and height monitoring, nutritious food planning and developmental guidance.',
    s6t: 'Vaccination & General Advice', s6d: 'Following the childhood immunisation schedule, plus advice and treatment for conjunctivitis, skin diseases and other common childhood illnesses.',
    alert_note: 'For breathing difficulty, seizures, unconsciousness, severe dehydration or a fever that does not come down, do not delay — take your child straight to the nearest hospital emergency department. National emergency: 999.',
    sym_eyebrow: 'Quick Guide', sym_title: 'What is troubling your child? Pick one',
    sym_lead: 'Choose a symptom to see what is usually done and how quickly to see a doctor. Remember: this is not a substitute for medical care.',
    sym_chip_fever: '🌡 Fever', sym_chip_breathing: '😮‍💨 Cough / Breathing',
    sym_chip_diarrhea: '💧 Diarrhoea / Vomiting', sym_chip_newborn: '👶 Newborn',
    sym_chip_stomach: '🤢 Stomach / Digestion', sym_chip_skin: '👁 Eye / Skin',
    sym_chip_growth: '🥗 Nutrition / Growth / Vaccine',
    sym_placeholder: '👆 Tap a symptom above — advice will appear here.',
    sym_book: 'Send a serial message', sym_call: 'Call now',
    sym_urgent: '⚠ See a doctor today / go to hospital if needed',
    sym_normal: 'A chamber visit is usually enough — but do not delay if the condition worsens',
    ch_eyebrow: 'Chamber & Schedule', ch_title: 'Where & when he sees patients',
    ch_lead: 'He sees patients regularly at two chambers. Please call to confirm your serial before coming — schedules may change.',
    ch_badge1: 'Sunamganj Sadar', ch_name1: 'Doctors Lab, Sunamganj',
    ch_addr_label: 'Address', ch_addr1: 'Proma View, Purbi-61, Hospital Road, Hasnanagar, Sunamganj 3000',
    ch_hours_label: 'Patient Hours',
    ch_hours1: 'Sat–Thu: 3:00 PM – 10:00 PM', ch_hours1b: 'Friday: 9:00 AM – 8:00 PM',
    ch_serial_label: 'Serial',
    ch_badge2: 'Jamalganj', ch_name2: 'Medico Digital Diagnostic',
    ch_addr_label2: 'Address', ch_addr2: 'C & B Road, Sachna Bazar, Jamalganj, Sunamganj',
    ch_hours_label2: 'Patient Hours',
    ch_hours2: 'Every Sunday: 2:00 PM – 7:00 PM', ch_hours2b: 'No patients at this chamber on other days',
    ch_serial_label2: 'Serial',
    btn_call: 'Call Now', btn_map: 'View on Map', btn_call2: 'Call Now', btn_map2: 'View on Map',
    step1t: 'Call or Send a Message', step1d: 'Call the chamber number, or send a WhatsApp message using the form below.',
    step2t: 'Arrive at Your Scheduled Time', step2d: 'Bring your child\'s immunisation (EPI) card and any previous prescriptions or reports.',
    step3t: 'Get Treatment & Advice', step3d: 'After examination, understand the prescription and home-care instructions clearly.',
    bk_eyebrow: 'Serial Booking', bk_title: 'Send a Serial Message',
    bk_text: 'Fill in the form and tap "Send via WhatsApp" — your message will open directly in the chamber\'s WhatsApp number. Or simply call: 01791-526158.',
    bk_p1: 'For urgent patients, please call ahead',
    bk_p2: 'Briefly describe your child\'s age and problem',
    bk_p3: 'Pick a preferred date & time — slots follow the chamber schedule',
    bk_p4: 'After sending, please wait for confirmation from the chamber',
    bk_alt_label: 'Call the chamber directly:',
    bk_alt1: 'Doctors Lab', bk_alt2: 'Medico Digital (Jamalganj)',
    f_name: 'Patient Name *', f_name_ph: 'e.g. Ariful Islam',
    f_age: 'Child\'s Age *', f_age_ph: 'e.g. 2 years 3 months',
    f_phone: 'Guardian\'s Mobile *',
    f_chamber: 'Which Chamber?',
    opt_dl: 'Doctors Lab, Sunamganj', opt_med: 'Medico Digital, Jamalganj (Sundays only)',
    f_date: 'Preferred Date *', f_slot: 'Preferred Time *', slot_pick: '— pick a time —',
    f_problem: 'Describe the Problem', f_problem_ph: 'e.g. Fever and cough for 2 days…',
    f_submit: 'Send Serial Message via WhatsApp',
    f_note: 'The button opens your WhatsApp — no information is stored or sent from this website.',
    tips_eyebrow: 'Health Advice', tips_title: 'His Articles & Child-Health Tips',
    tips_lead: 'His awareness articles published in newspapers, plus practical everyday care tips. These are general information — please visit the chamber for personalised treatment.',
    a1date: '31 May 2019', a1t: 'Unripe lychee can cause seizures in children — beware…',
    a1d: 'Hypoglycin A and methylenecyclopropylglycine in unripe lychee can be harmful for children — risking seizures, even death. In this awareness article he explains the precautions for children eating lychee.',
    a1link: 'Read the article',
    a2date: '28 September 2022', a2t: 'Some words about conjunctivitis (eye infection)',
    a2d: 'Conjunctivitis ("chokh otha") is highly contagious. In this article he advises using separate towels, washing hands frequently and not rubbing the eyes.',
    a2link: 'Read the article',
    tip1t: 'When your child has fever', tip1d: 'Give fever medicine only as advised for your child\'s age, keep them hydrated and rested. If your child becomes drowsy, has a seizure, struggles to breathe, or the fever keeps returning, see a doctor without delay.',
    tip2t: 'ORS for diarrhoea', tip2d: 'During diarrhoea, give oral rehydration solution (ORS) frequently in small amounts — dehydration is the biggest risk for children. Dry mouth, reduced urine or drowsiness means go to hospital immediately.',
    tip3t: 'The hand-washing habit', tip3d: 'Teach washing hands with soap before eating, after the toilet, and after coming from outside. This greatly reduces diarrhoea, eye infections and respiratory infections.',
    tip4t: 'Age-appropriate food', tip4d: 'From 6 months, introduce complementary foods gradually by age — egg, fish, lentils, vegetables and fruit. Start one new food at a time so any problem is easy to trace.',
    vac_title: '💉 Bangladesh EPI Immunisation — General Schedule',
    vac_lead: 'The routine vaccines from birth to 15 months are usually given like this. But your child\'s immunisation card is the main reference — always confirm at the EPI centre or with your doctor.',
    vac_th_age: 'Age', vac_th_vacc: 'Vaccine', vac_th_note: 'Note',
    vac_r1a: 'At birth', vac_r1v: 'BCG, OPV-0, Hepatitis-B', vac_r1n: 'As soon as possible after birth',
    vac_wk: '6 weeks', vac_r2v: 'Pentavalent-1, OPV-1, PCV-1, Rotavirus-1',
    vac_wk2: '10 weeks', vac_r3v: 'Pentavalent-2, OPV-2, PCV-2, Rotavirus-2',
    vac_wk3: '14 weeks', vac_r4v: 'Pentavalent-3, OPV-3, PCV-3, Rotavirus-3',
    vac_r5a: '9 months', vac_r5v: 'MR-1 (Measles-Rubella)', vac_r5n: 'JE vaccine may be added in some areas',
    vac_r6a: '15 months', vac_r6v: 'MR-2 (Measles-Rubella)', vac_r6n: 'Second dose',
    vac_note: '⚠️ Mild fever or swelling after vaccination can be normal. If your child is unwell, consult a doctor before vaccinating. For the correct, up-to-date schedule, contact your EPI centre.',
    faq_eyebrow: 'Common Questions', faq_title: 'Questions & Answers',
    q1: 'How do I get a serial?', q1a: 'Call Doctors Lab Sunamganj at 01791-526158, or Medico Digital Jamalganj at 01741-852610. You can also pick a date and time and send a WhatsApp message from the form on this page.',
    q2: 'What should I bring on the first visit?', q2a: 'Bring your child\'s immunisation card (if available), previous prescriptions and lab reports. Try to remember when the problem started.',
    q3: 'What should I do if my child\'s fever is high?', q3a: 'Give fever medicine as advised for their age and plenty of fluids. If your child becomes drowsy, has a seizure, breathing difficulty or dehydration signs, go to a hospital emergency department without delay.',
    q4: 'Does the chamber schedule change?', q4a: 'Schedules can occasionally change, so it is best to call and confirm before coming. This page shows each chamber\'s live status (open/closed) for today.',
    q5: 'What is the visit fee?', q5a: 'Fees can change over time — please call the chamber for the current fee: Doctors Lab 01791-526158, Medico Digital 01741-852610.',
    q6: 'What should I do in an emergency?', q6a: 'For breathing difficulty, seizures, unconsciousness or severe dehydration, do not wait for the chamber — go straight to the nearest hospital emergency department, or call the national emergency service 999.',
    share_title: 'Share this information with others', share_btn: 'Share', copy_btn: 'Copy Link',
    cta_title: 'Book a serial for your child today',
    cta_sub: 'Doctors Lab, Sunamganj — daily 3:00 PM to 10:00 PM (Friday 9:00 AM – 8:00 PM)',
    cta_btn2: 'Send an Online Message',
    brand_name2: 'Dr. Saikat Das', footer_spec: 'Neonatology & Paediatrics Physician',
    footer_menu: 'Menu', nav_about2: 'About', nav_services2: 'Services', nav_chamber2: 'Chamber & Hours',
    nav_tips2: 'Health Tips', footer_book: 'Book Serial', footer_contact: 'Contact',
    footer_dl: 'Doctors Lab', footer_med: 'Medico Digital, Jamalganj',
    footer_addr: 'Hasnanagar, Sunamganj Sadar, Sylhet',
    rights: 'Dr. Saikat Das, Sunamganj. All rights reserved.',
    disclaimer: 'Chamber information on this website is based on public listings — schedules may change, please confirm by phone. For emergency care, contact your nearest hospital directly. Health information here is for general awareness and is not a substitute for a doctor\'s advice.',
    mb1: 'Sunamganj Serial', mb2: 'Jamalganj Serial', mb3: 'Book appointment',
    status_open_until: 'Open now — closes at {time}',
    status_opens_today: 'Closed now — opens today at {time}',
    status_opens_tomorrow: 'Closed now — opens tomorrow at {time}',
    status_opens_day: 'Closed now — opens {day} at {time}',
    today_line: 'Today ({day}): {range}',
    today_closed: 'Today ({day}) — no patients at this chamber',
    clock_now: 'Now: {day}, {time}',
    slot_hint_dl: '{day} at Doctors Lab: {range} — please pick a time.',
    slot_hint_med_ok: '{day} at Medico Digital: {range} — please pick a time.',
    slot_hint_med_closed: 'Medico Digital sees patients on Sundays only — pick a Sunday date, or choose Doctors Lab instead.',
    slot_hint_none: 'No slots left on this date — please pick another date.',
    err_name: 'Please enter the patient\'s name.',
    err_age: 'Please enter the child\'s age.',
    err_phone: 'Please enter a valid 11-digit mobile number (01XXXXXXXXX).',
    err_date: 'Please pick a date (today or later).',
    err_slot: 'Please pick a time slot.',
    toast_fix: 'Please fix the highlighted fields.',
    toast_copied: 'Link copied ✓',
    toast_copy_fail: 'Please copy the link from your browser address bar.',
    share_text: 'Dr. Saikat Das — Neonatology & Paediatrics Physician, Sunamganj. Chamber & serial info:',
    wa_greeting: 'Assalamu Alaikum, I would like to book a serial at Dr. Saikat Das\'s chamber.',
    wa_name: 'Patient name', wa_age: 'Child\'s age', wa_phone: 'Guardian mobile',
    wa_chamber: 'Chamber', wa_date: 'Date', wa_time: 'Time', wa_problem: 'Problem',
    chamber_dl_long: 'Doctors Lab, Sunamganj', chamber_med_long: 'Medico Digital Diagnostic, Jamalganj',
    nav_articles: 'Articles', nav_vaccine: 'Vaccines', nav_contact: 'Contact',
    nav_articles2: 'Articles', nav_vaccine2: 'Vaccine Schedule', nav_faq2: 'FAQ',
    footer_info: 'Info & Tips',
    pg_about_t: 'About Dr. Saikat Das',
    pg_about_lead: 'A neonatology and paediatrics physician devoted to the children of his home district Sunamganj — his education, career and organisational journey.',
    pg_about_card: 'Neonatology & Paediatrics Physician. BMDC Registration No. 81395. Along with government health-service experience, chamber listings for Sunamganj Sadar and Jamalganj are compiled from third-party sources; please confirm current details by phone.',
    pg_services_t: 'When you can see him',
    pg_services_lead: 'From newborns to teenagers — initial assessment, treatment and necessary management for every problem, common or complex. Full details of each service below.',
    pg_chamber_t: 'Where & when he sees patients',
    pg_chamber_lead: 'Two chambers — Sunamganj Sadar and Jamalganj. Check the live status for today and book at the nearest one; please confirm by phone before coming.',
    pg_appointment_t: 'Serial Booking',
    pg_appointment_lead: 'Pick a date and time and send your serial request on WhatsApp — or call the chamber directly. No information is stored on this website.',
    pg_health_t: 'Health Tips Library',
    pg_health_lead: '36 practical tips for everyday child care — filter by category or search by keyword.',
    pg_articles_t: 'Articles & Writings',
    pg_articles_lead: 'His awareness articles published in Haor24 and more child-health writings — read, share, stay informed.',
    pg_articles_note: 'Articles with the “Originally published” badge first appeared in newspapers',
    pg_faq_t: 'Questions & Answers',
    pg_faq_lead: 'Answers to 24 common questions about serials, chambers, vaccines and emergencies. Can’t find yours? Call the chamber.',
    pg_vaccine_t: 'EPI Vaccination Schedule — Complete Guide',
    pg_vaccine_lead: 'The general schedule of Bangladesh’s Expanded Programme on Immunization (EPI) from birth to 15 months. Your child’s immunisation card is the main reference — verify the latest schedule at your EPI centre.',
    pg_contact_t: 'Contact Us',
    pg_contact_lead: 'Call or message for serials, chamber timings or any information. In an emergency, go straight to a hospital.',
    pg_resources_t: 'Useful Links & Resources',
    pg_resources_lead: 'Official health services, emergency numbers and this website’s information pages — all in one place.',
    ct_name: 'Your Name *', ct_topic: 'Topic', ct_msg: 'Your Message *',
    ct_msg_ph: 'Briefly write your question or message…', ct_submit: 'Send Message via WhatsApp',
    exp_eyebrow: 'Explore More', exp_title: 'Explore the Full Website',
    exp_lead: 'From the doctor’s profile to the vaccine schedule — every topic has its own detailed page.',
    exp1t: 'About', exp1d: 'Education, career and organisational journey',
    exp2t: 'Services', exp2d: 'Details of 12 services with cautions',
    exp3t: 'Chamber & Schedule', exp3d: 'Weekly timetable, address and map',
    exp4t: 'Health Tips', exp4d: '36 practical tips with search & filters',
    exp5t: 'Articles', exp5d: '10 articles including newspaper writings',
    exp6t: 'EPI Vaccine Schedule', exp6d: 'Birth to 15 months — full tables & guide',
    exp7t: 'FAQ', exp7d: 'Answers to 24 common questions',
    exp8t: 'Useful Links', exp8d: 'Official health resources & emergency numbers',
    exp_go: 'Open page',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  }
};

/* Additional strings for the redesigned booking and navigation experience. */
Object.assign(I18N.bn, {
  err_problem: 'অনুগ্রহ করে সমস্যার সংক্ষিপ্ত বিবরণ লিখুন (কমপক্ষে ৩ অক্ষর)।',
  err_date_med: 'মেডিকো ডিজিটালে শুধু রবিবার রোগী দেখা হয় — একটি রবিবারের তারিখ বেছে নিন।',
  err_slot_invalid: 'চেম্বারের সময়সূচী অনুযায়ী একটি সময় বেছে নিন।',
  slot_pick_date: '— প্রথমে তারিখ বেছে নিন —',
  wa_request_note: 'এটি সিরিয়ালের অনুরোধ। চেম্বার থেকে নিশ্চিতকরণ পাওয়ার পরই সময় চূড়ান্ত হবে।',
  booking_request_ready: 'WhatsApp বার্তা প্রস্তুত। WhatsApp খুললে বার্তা পাঠিয়ে দিন এবং চেম্বারের উত্তর অপেক্ষা করুন।',
  booking_open_whatsapp: 'WhatsApp আবার খুলুন',
  booking_whatsapp_opened: 'WhatsApp খুলেছে। এটি নিশ্চিতকৃত সিরিয়াল নয়—চেম্বারের উত্তর অপেক্ষা করুন।',
  call_dl_short: "ডক্টর'স ল্যাব: 01791-526158",
  call_med_short: 'মেডিকো ডিজিটাল: 01741-852610',
  chamber_dl_hours: 'শনি–বৃহস্পতিবার: বিকাল ৩:০০ – রাত ১০:০০; শুক্রবার: সকাল ৯:০০ – রাত ৮:০০',
  chamber_med_hours: 'প্রতি রবিবার: দুপুর ২:০০ – সন্ধ্যা ৭:০০; অন্যান্য দিন বন্ধ',
  selected_chamber: 'নির্বাচিত চেম্বার',
  selected_chamber_hint: 'চেম্বার বদলালে সময় ও WhatsApp নম্বর স্বয়ংক্রিয়ভাবে আপডেট হবে।',
  nav_open: 'মেনু খুলুন', nav_close: 'মেনু বন্ধ করুন'
});
Object.assign(I18N.en, {
  err_problem: 'Please enter a short description of the problem (at least 3 characters).',
  err_date_med: 'Medico Digital sees patients on Sundays only — please choose a Sunday.',
  err_slot_invalid: 'Please choose a time from the selected chamber schedule.',
  slot_pick_date: '— choose a date first —',
  wa_request_note: 'This is an appointment request. The time is final only after confirmation from the chamber.',
  booking_request_ready: 'Your WhatsApp message is ready. Send it in WhatsApp and wait for the chamber to reply.',
  booking_open_whatsapp: 'Open WhatsApp again',
  booking_whatsapp_opened: 'WhatsApp should open. This is not a confirmed appointment—wait for the chamber to reply.',
  call_dl_short: 'Doctors Lab: 01791-526158',
  call_med_short: 'Medico Digital: 01741-852610',
  chamber_dl_hours: 'Sat–Thu: 3:00 PM – 10:00 PM; Friday: 9:00 AM – 8:00 PM',
  chamber_med_hours: 'Every Sunday: 2:00 PM – 7:00 PM; closed on other days',
  selected_chamber: 'Selected chamber',
  selected_chamber_hint: 'The schedule and WhatsApp number update automatically when you change chambers.',
  nav_open: 'Open navigation menu', nav_close: 'Close navigation menu'
});

/* Fix a typo guard: ensure bn q3a is clean */
I18N.bn.q3a = I18N.bn.q3a.replace('পর্যায়... ', '');

/* Symptom-helper content (bilingual, JS-rendered) */
const SYMPTOMS = {
  fever: { urgent: false, bn: { t: '🌡 জ্বর', d: 'ঘন ঘন তাপমাত্রা মাপুন। বয়স অনুযায়ী চিকিৎসকের পরামর্শে ওষুধ দিন, পর্যাপ্ত তরল (বুকের দুধ/পানি/ORS) খাওয়ান ও বিশ্রাম দিন। ৩ মাসের কম বয়সী শিশুর যেকোনো জ্বরই চিকিৎসককে দেখানো উচিত। জ্বর ৩ দিনের বেশি থাকলে, বারবার ফিরে এলে বা শিশু ঢুলে পড়লে অবশ্যই দেখান।' }, en: { t: '🌡 Fever', d: 'Check the temperature often. Give medicine only as advised for the child\'s age, keep giving fluids (breast milk/water/ORS) and rest. Any fever in a baby under 3 months must be shown to a doctor. Also see a doctor if fever lasts over 3 days, keeps returning, or the child becomes drowsy.' } },
  breathing: { urgent: true, bn: { t: '😮‍💨 কাশি / শ্বাসকষ্ট', d: 'শ্বাস নিতে কষ্ট, বুক ধুকধুক করা, ঠোঁট নীলচে হওয়া, খেতে না পারা — এগুলো বিপদ-লক্ষণ। দেরি না করে সরাসরি হাসপাতালের জরুরি বিভাগে নিন। হালকা সর্দি-কাশি হলে চেম্বারে দেখান, তবে শ্বাসকষ্ট বাড়লে সঙ্গে সঙ্গে হাসপাতালে যান।' }, en: { t: '😮‍💨 Cough / Breathing Difficulty', d: 'Struggles to breathe, chest retraction, bluish lips, or inability to feed are danger signs. Do not delay — go straight to a hospital emergency department. For a mild cold-cough, visit the chamber; but if breathing difficulty increases, go to hospital immediately.' } },
  diarrhea: { urgent: true, bn: { t: '💧 ডায়রিয়া / বমি', d: 'প্রতিবার পায়খানার পর ORS (স্যালাইন) অল্প অল্প করে ঘন ঘন খাওয়ান — এটাই সবচেয়ে জরুরি। মুখ শুকিয়ে যাওয়া, প্রস্রাব না হওয়া, চোখ বসে যাওয়া বা ঢুলে পড়া দেখলে পানিশূন্যতা ধরে নিয়ে সঙ্গে সঙ্গে হাসপাতালে নিন।' }, en: { t: '💧 Diarrhoea / Vomiting', d: 'After every stool, give ORS (saline) frequently in small amounts — this is the most important step. Dry mouth, no urine, sunken eyes or drowsiness mean dehydration: take the child to hospital immediately.' } },
  newborn: { urgent: true, bn: { t: '👶 নবজাতক (০–২৮ দিন)', d: 'নবজাতকের জ্বর, খেতে না চাওয়া, অতিরিক্ত ঘুমানো/ঢুলে পড়া, শ্বাসকষ্ট বা শরীর ঠান্ডা হয়ে যাওয়া — যেকোনোটিই জরুরি। দেরি না করে চিকিৎসক বা হাসপাতালে দেখান। নিয়মিত ওজন ও টিকার জন্য চেম্বারে আসুন।' }, en: { t: '👶 Newborn (0–28 days)', d: 'Fever, refusal to feed, excessive sleepiness, breathing difficulty or a cold body in a newborn is always urgent. See a doctor or go to hospital without delay. For routine weight checks and vaccination, visit the chamber.' } },
  stomach: { urgent: false, bn: { t: '🤢 পেটব্যথা / হজমের সমস্যা', d: 'পেটে ব্যথা, বমি, কোষ্ঠকাঠিন্য বা গ্যাস হলে চেম্বারে দেখান। প্রচণ্ড ব্যথা, রক্তবমি, পায়খানায় রক্ত, পেট ফুলে যাওয়া হলে দেরি না করে হাসপাতালে নিন।' }, en: { t: '🤢 Stomach Pain / Digestion', d: 'See the doctor for stomach pain, vomiting, constipation or gas. But severe pain, vomiting blood, blood in stool or a bloated abdomen needs hospital care without delay.' } },
  skin_eye: { urgent: false, bn: { t: '👁 চোখ ওঠা / ত্বকের সমস্যা', d: 'চোখ ওঠা ছোঁয়াচে — আলাদা তোয়ালে ব্যবহার করুন, ঘন ঘন হাত ধোন, চোখ ঘষা থেকে বিরত রাখুন। চোখের ব্যথা/দৃষ্টি কমা হলে দ্রুত দেখান। ত্বকে চুলকানি, ফুসকুড়ি বা ঘা থাকলেও চেম্বারে দেখানো ভালো।' }, en: { t: '👁 Eye Infection / Skin Problems', d: 'Conjunctivitis is contagious — use separate towels, wash hands often, and stop eye-rubbing. Eye pain or reduced vision needs prompt review. For itching, rashes or skin sores, a chamber visit is advisable.' } },
  growth: { urgent: false, bn: { t: '🥗 পুষ্টি / বৃদ্ধি / টিকা', d: 'বয়স অনুযায়ী ওজন-উচ্চতা ঠিক আছে কিনা নিয়মিত মাপিয়ে নিন। ৬ মাসের পর বাড়তি খাবার শুরু করুন। টিকাদান কার্ড অনুযায়ী EPI টিকাগুলো সময়মতো দিন — কার্ডে দেখে নিন কোন টিকা বাকি আছে।' }, en: { t: '🥗 Nutrition / Growth / Vaccination', d: 'Regularly check whether weight and height match the child\'s age. Start complementary food after 6 months. Give EPI vaccines on time following the immunisation card — check the card for doses due.' } }
};

/* ---------------- State & helpers ---------------- */
let LANG = 'bn';
try {
  const savedLang = localStorage.getItem('sd-lang');
  if (savedLang === 'en' || savedLang === 'bn') LANG = savedLang;
} catch (e) {}

const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
const t = (key) => (I18N[LANG] && I18N[LANG][key]) || I18N.bn[key] || key;
const dayName = (d) => (I18N[LANG].days || I18N.bn.days)[d.getDay()];
const pad = (n) => String(n).padStart(2, '0');

function toBnDigits(v) {
  return String(v).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
}
function fmtDigits(v) { return LANG === 'bn' ? toBnDigits(v) : String(v); }
function normalizeDigits(v) {
  return String(v).replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)));
}
function bnPeriod(h) {
  if (h < 5) return 'রাত';
  if (h < 12) return 'সকাল';
  if (h < 15) return 'দুপুর';
  if (h < 18) return 'বিকাল';
  if (h < 20) return 'সন্ধ্যা';
  return 'রাত';
}
function fmtTime(h, m) {
  m = m || 0;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  if (LANG === 'bn') return bnPeriod(h) + ' ' + h12 + ':' + pad(m);
  return h12 + ':' + pad(m) + ' ' + (h < 12 ? 'AM' : 'PM');
}
function fmtRange(range) { return fmtTime(range[0]) + ' – ' + fmtTime(range[1]); }
function localISODate(d) {
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}
function parseLocalDate(str) {
  const p = String(str || '').split('-').map(Number);
  if (p.length !== 3 || p.some((n) => !Number.isFinite(n))) return new Date(NaN);
  const date = new Date(p[0], p[1] - 1, p[2]);
  return localISODate(date) === str ? date : new Date(NaN);
}

function chamberStatus(id, now) {
  const ch = CONFIG.chambers[id];
  if (!ch) return { open: false, text: '' };
  const todayHours = ch.hoursForDay(now.getDay());
  const mins = now.getHours() * 60 + now.getMinutes();
  if (todayHours) {
    const [o, c] = todayHours;
    if (mins >= o * 60 && mins < c * 60) return { open: true, text: t('status_open_until').replace('{time}', fmtTime(c)) };
    if (mins < o * 60) return { open: false, text: t('status_opens_today').replace('{time}', fmtTime(o)) };
  }
  for (let add = 1; add <= 7; add++) {
    const d = new Date(now);
    d.setDate(d.getDate() + add);
    const hrs = ch.hoursForDay(d.getDay());
    if (hrs) {
      const key = add === 1 ? 'status_opens_tomorrow' : 'status_opens_day';
      return { open: false, text: t(key).replace('{day}', dayName(d)).replace('{time}', fmtTime(hrs[0])) };
    }
  }
  return { open: false, text: '' };
}

let toastTimer = null;
function toast(msg, isError) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.toggle('error', !!isError);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 4200);
}

/* ---------------- Language ---------------- */
function inlineTranslation(el, lang, suffix) {
  const value = el.getAttribute('data-' + lang + (suffix || ''));
  return value == null ? undefined : value;
}
function applyLanguage(lang) {
  LANG = lang === 'en' ? 'en' : 'bn';
  try { localStorage.setItem('sd-lang', LANG); } catch (e) {}
  document.documentElement.lang = LANG;
  $$('[data-i18n], [data-bn][data-en]').forEach((el) => {
    const inline = inlineTranslation(el, LANG);
    const key = el.getAttribute('data-i18n');
    const val = inline !== undefined ? inline : ((I18N[LANG] && I18N[LANG][key]) || I18N.bn[key]);
    if (val !== undefined) el.innerHTML = val;
  });
  $$('[data-i18n-ph], [data-bn-ph][data-en-ph]').forEach((el) => {
    const inline = inlineTranslation(el, LANG, '-ph');
    const key = el.getAttribute('data-i18n-ph');
    const val = inline !== undefined ? inline : ((I18N[LANG] && I18N[LANG][key]) || I18N.bn[key]);
    if (val !== undefined) el.setAttribute('placeholder', val);
  });
  const langBtn = $('#langToggle');
  if (langBtn) {
    langBtn.textContent = LANG === 'bn' ? 'EN' : 'বাংলা';
    langBtn.setAttribute('aria-label', LANG === 'bn' ? 'Switch language to English' : 'ভাষা বাংলায় বদলান');
  }
  if (navToggle && mainNav) {
    navToggle.setAttribute('aria-label', mainNav.classList.contains('open') ? t('nav_close') : t('nav_open'));
  }
  $$('.counter').forEach((el) => { el.textContent = fmtDigits(el.getAttribute('data-count')); });
  updateShareLink();
  refreshDynamic();
  document.dispatchEvent(new CustomEvent('sd:languagechange', { detail: { lang: LANG } }));
}

const langToggle = $('#langToggle');
if (langToggle) langToggle.addEventListener('click', () => applyLanguage(LANG === 'bn' ? 'en' : 'bn'));

/* ---------------- Theme ---------------- */
const themeToggle = $('#themeToggle');
function setTheme(mode) {
  const next = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('sd-theme', next); } catch (e) {}
  if (themeToggle) themeToggle.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  const themeMeta = $('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute('content', next === 'dark' ? '#0d222b' : '#123b49');
}
if (themeToggle) {
  themeToggle.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
}

/* ---------------- Mobile navigation ---------------- */
const navToggle = $('#navToggle');
const mainNav = $('#mainNav');
function setNav(open, returnFocus) {
  if (!navToggle || !mainNav) return;
  mainNav.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  navToggle.setAttribute('aria-label', open ? t('nav_close') : t('nav_open'));
  const icon = navToggle.querySelector('span');
  if (icon) icon.textContent = open ? '✕' : '☰';
  else navToggle.textContent = open ? '✕' : '☰';
  if (!open && returnFocus) navToggle.focus();
}
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => setNav(!mainNav.classList.contains('open')));
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mainNav.classList.contains('open')) setNav(false, true);
  });
  document.addEventListener('click', (event) => {
    const eventPath = event.composedPath();
    if (mainNav.classList.contains('open') && !eventPath.includes(mainNav) && !eventPath.includes(navToggle)) setNav(false);
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 1024) setNav(false); });
}

/* ---------------- Header / progress / to-top ---------------- */
const headerEl = $('.header') || $('.sd-header');
const progressEl = $('#scrollProgress');
const toTopBtn = $('#toTop');
let scrollTicking = false;
function onScroll() {
  const y = window.scrollY || 0;
  if (headerEl) headerEl.classList.toggle('scrolled', y > 8);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progressEl) progressEl.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
  if (toTopBtn) toTopBtn.classList.toggle('show', y > 600);
  scrollTicking = false;
}
window.addEventListener('scroll', () => {
  if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
if (toTopBtn) toTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* Active section navigation */
if ('IntersectionObserver' in window) {
  const navLinks = $$('#mainNav a[href^="#"]');
  const navObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle('active-nav', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  navLinks.forEach((link) => {
    const section = document.getElementById(link.getAttribute('href').slice(1));
    if (section) navObs.observe(section);
  });
}

/* Reveal is intentionally subtle; content remains visible without JS. */
const revealEls = $$('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObs.unobserve(entry.target); }
    });
  }, { threshold: 0.08 });
  revealEls.forEach((el) => revealObs.observe(el));
} else revealEls.forEach((el) => el.classList.add('visible'));

/* ---------------- Counters (legacy homepage) ---------------- */
function animateCounter(el) {
  const target = Number(el.getAttribute('data-count')) || 0;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) { el.textContent = fmtDigits(target); return; }
  const start = performance.now();
  function step(nowT) {
    const p = Math.min((nowT - start) / 900, 1);
    el.textContent = fmtDigits(Math.round(target * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
const counters = $$('.counter');
if ('IntersectionObserver' in window && counters.length) {
  const cObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { animateCounter(entry.target); cObs.unobserve(entry.target); }
    });
  }, { threshold: 0.4 });
  counters.forEach((el) => cObs.observe(el));
} else counters.forEach((el) => { el.textContent = fmtDigits(el.getAttribute('data-count')); });

/* ---------------- Live chamber status + clock ---------------- */
function refreshStatus() {
  const now = new Date();
  const dl = chamberStatus('dl', now);
  const heroText = $('#heroStatusText');
  const heroDot = $('#heroStatus .sd-status-dot') || $('#heroStatus .live-dot');
  if (heroText) heroText.textContent = dl.text;
  if (heroDot) { heroDot.classList.toggle('open', dl.open); heroDot.classList.toggle('closed', !dl.open); }

  [['dl', '#status-dl', '#dot-dl', '#today-dl'], ['med', '#status-med', '#dot-med', '#today-med']].forEach(([id, sel, dotSel, todaySel]) => {
    const st = chamberStatus(id, now);
    const el = $(sel); const dot = $(dotSel); const todayEl = $(todaySel);
    if (el) el.textContent = st.text;
    if (dot) { dot.classList.toggle('open', st.open); dot.classList.toggle('closed', !st.open); }
    if (todayEl) {
      const hrs = CONFIG.chambers[id].hoursForDay(now.getDay());
      todayEl.textContent = hrs
        ? '☀ ' + t('today_line').replace('{day}', dayName(now)).replace('{range}', fmtRange(hrs))
        : t('today_closed').replace('{day}', dayName(now));
    }
  });
  const clock = $('#liveClock');
  if (clock) clock.textContent = '🕐 ' + t('clock_now').replace('{day}', dayName(now)).replace('{time}', fmtTime(now.getHours(), now.getMinutes()));
}

function refreshDynamic() {
  refreshStatus();
  buildSlots();
  updateBookingCall();
  updateChamberDetails();
  if (activeSymptom) renderSymptom(activeSymptom);
}

/* ---------------- Symptom helper ---------------- */
let activeSymptom = null;
function symptomTitle(value) {
  // Remove the legacy leading emoji while retaining the authored title.
  return String(value).replace(/^[^\p{L}\p{N}]+\s*/u, '');
}
function renderSymptom(id) {
  const wrap = $('#symDetail');
  if (!wrap || !SYMPTOMS[id]) return;
  const s = SYMPTOMS[id];
  const c = LANG === 'bn' ? s.bn : s.en;
  wrap.classList.toggle('urgent', !!s.urgent);
  wrap.innerHTML =
    '<h3>' + symptomTitle(c.t) + '</h3>' +
    '<span class="sym-urgency">' + (s.urgent ? t('sym_urgent') : t('sym_normal')) + '</span>' +
    '<p>' + c.d + '</p>' +
    '<div class="sd-hero-actions">' +
      '<a class="btn btn-primary" href="#booking">' + t('sym_book') + ' →</a>' +
      '<a class="btn btn-secondary" href="tel:+8801791526158">☎ ' + t('sym_call') + '</a>' +
    '</div>';
}
$$('.sym-chip').forEach((chip, index, chips) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => { c.classList.remove('active'); c.setAttribute('aria-selected', 'false'); c.tabIndex = -1; });
    chip.classList.add('active');
    chip.setAttribute('aria-selected', 'true');
    chip.tabIndex = 0;
    activeSymptom = chip.getAttribute('data-symptom');
    renderSymptom(activeSymptom);
  });
  chip.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = event.key === 'ArrowRight' ? (index + 1) % chips.length : (index - 1 + chips.length) % chips.length;
    chips[next].focus(); chips[next].click();
  });
});

/* ---------------- Appointment form: slots + WhatsApp ---------------- */
const form = $('#bookingForm');
const chamberSelect = $('#chamberSelect');
const dateInput = $('#visitDate');
const slotSelect = $('#slotSelect');
const slotHint = $('#slotHint');

function updateBookingCall() {
  const call = $('#bookingCall');
  if (!call || !chamberSelect) return;
  const chamber = CONFIG.chambers[chamberSelect.value] || CONFIG.chambers.dl;
  call.href = 'tel:' + chamber.phone;
  const label = call.querySelector('span');
  if (label) label.textContent = t(chamberSelect.value === 'med' ? 'call_med_short' : 'call_dl_short');
}

function updateChamberDetails() {
  const preview = $('#chamberPreview');
  if (!preview || !chamberSelect) return;
  const chamberId = CONFIG.chambers[chamberSelect.value] ? chamberSelect.value : 'dl';
  const chamber = CONFIG.chambers[chamberId];
  preview.setAttribute('data-chamber', chamberId);

  const name = $('#chamberPreviewName');
  const hours = $('#chamberPreviewHours');
  if (name) name.textContent = t(chamber.nameKey);
  if (hours) hours.textContent = t(chamber.hoursKey);

  const call = $('#chamberPreviewCall');
  if (call) call.href = 'tel:' + chamber.phone;
  const phone = $('#chamberPreviewPhone');
  if (phone) phone.textContent = chamber.phoneDisplay;

  const whatsapp = $('#chamberPreviewWhatsapp');
  if (whatsapp) whatsapp.href = 'https://wa.me/' + chamber.whatsapp;
  const whatsappNumber = $('#chamberPreviewWhatsappNumber');
  if (whatsappNumber) whatsappNumber.textContent = chamber.phoneDisplay;
}

function buildSlots() {
  if (!slotSelect || !chamberSelect || !dateInput) return;
  const chamberId = chamberSelect.value;
  const dateStr = dateInput.value;
  const previous = slotSelect.value;
  slotSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = dateStr ? t('slot_pick') : t('slot_pick_date');
  slotSelect.appendChild(placeholder);
  slotSelect.disabled = false;
  slotSelect.removeAttribute('data-available');
  if (slotHint) { slotHint.textContent = ''; slotHint.classList.remove('warn'); }
  if (!dateStr) return;

  const date = parseLocalDate(dateStr);
  if (Number.isNaN(date.getTime())) {
    if (slotHint) { slotHint.textContent = t('err_date'); slotHint.classList.add('warn'); }
    slotSelect.disabled = true;
    return;
  }
  const hours = CONFIG.chambers[chamberId] && CONFIG.chambers[chamberId].hoursForDay(date.getDay());
  if (!hours) {
    if (slotHint) { slotHint.textContent = t('slot_hint_med_closed'); slotHint.classList.add('warn'); }
    slotSelect.disabled = true;
    return;
  }

  const now = new Date();
  const isToday = localISODate(date) === localISODate(now);
  let count = 0;
  const available = [];
  for (let mins = hours[0] * 60; mins < hours[1] * 60; mins += 30) {
    if (isToday) {
      const slotDate = new Date(date);
      slotDate.setHours(Math.floor(mins / 60), mins % 60, 0, 0);
      if (slotDate <= now) continue;
    }
    const value = pad(Math.floor(mins / 60)) + ':' + pad(mins % 60);
    available.push(value);
    const opt = document.createElement('option');
    opt.value = value;
    opt.textContent = fmtTime(Math.floor(mins / 60), mins % 60);
    slotSelect.appendChild(opt);
    count++;
  }
  slotSelect.setAttribute('data-available', available.join(','));
  if (available.includes(previous)) slotSelect.value = previous;
  if (count === 0) {
    slotSelect.disabled = true;
    if (slotHint) { slotHint.textContent = t('slot_hint_none'); slotHint.classList.add('warn'); }
  } else if (slotHint) {
    const key = chamberId === 'med' ? 'slot_hint_med_ok' : 'slot_hint_dl';
    slotHint.textContent = t(key).replace('{day}', dayName(date)).replace('{range}', fmtRange(hours));
  }
}

function setFieldError(inputId, errId, msgKey) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (input) {
    input.classList.toggle('invalid', !!msgKey);
    input.setAttribute('aria-invalid', msgKey ? 'true' : 'false');
  }
  if (err) {
    err.hidden = !msgKey;
    err.textContent = msgKey ? t(msgKey) : '';
  }
  return !msgKey;
}

function clearFieldError(input, errId) {
  if (!input) return;
  input.classList.remove('invalid');
  input.setAttribute('aria-invalid', 'false');
  const err = document.getElementById(errId);
  if (err) { err.hidden = true; err.textContent = ''; }
}

function showBookingStatus(url) {
  const status = $('#bookingStatus');
  if (!status) { toast(t('booking_whatsapp_opened')); return; }
  status.hidden = false;
  status.classList.remove('error');
  status.innerHTML = '';
  const strong = document.createElement('strong');
  strong.textContent = t('booking_request_ready');
  const note = document.createElement('span');
  note.textContent = ' ' + t('wa_request_note') + ' ';
  const fallback = document.createElement('a');
  fallback.href = url;
  fallback.target = '_blank';
  fallback.rel = 'noopener noreferrer';
  fallback.textContent = t('booking_open_whatsapp');
  status.append(strong, note, fallback);
}

if (form) {
  const requestedChamber = new URLSearchParams(window.location.search).get('chamber');
  if (chamberSelect && requestedChamber && CONFIG.chambers[requestedChamber]) {
    chamberSelect.value = requestedChamber;
  }

  const todayISO = localISODate(new Date());
  dateInput.min = todayISO;
  if (!dateInput.value) dateInput.value = todayISO;

  const refreshChamber = () => { buildSlots(); updateBookingCall(); updateChamberDetails(); };
  [chamberSelect, dateInput].forEach((el) => el.addEventListener('change', () => {
    refreshChamber();
    clearFieldError(dateInput, 'err-date');
    clearFieldError(slotSelect, 'err-slot');
  }));
  slotSelect.addEventListener('change', () => clearFieldError(slotSelect, 'err-slot'));
  [['patientName', 'err-name'], ['patientAge', 'err-age'], ['guardianPhone', 'err-phone'], ['problemText', 'err-problem']].forEach(([id, errId]) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clearFieldError(el, errId));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = $('#patientName').value.trim();
    const age = $('#patientAge').value.trim();
    const phoneRaw = $('#guardianPhone').value.trim();
    const chamberId = chamberSelect.value;
    const dateStr = dateInput.value;
    const slot = slotSelect.value;
    const problem = $('#problemText').value.trim();
    const today = localISODate(new Date());
    let ok = true;
    let firstBad = null;
    const check = (good, inputId, errId, key) => {
      const valid = setFieldError(inputId, errId, good ? null : key);
      if (!valid) { ok = false; if (!firstBad) firstBad = document.getElementById(inputId); }
    };

    check(name.length >= 2, 'patientName', 'err-name', 'err_name');
    check(age.length >= 1 && age.length <= 80, 'patientAge', 'err-age', 'err_age');
    const phoneClean = normalizeDigits(phoneRaw).replace(/[\s\-()]/g, '');
    check(/^(?:\+880|00880|0)1[3-9]\d{8}$/.test(phoneClean), 'guardianPhone', 'err-phone', 'err_phone');
    const date = parseLocalDate(dateStr);
    const dateOk = !!dateStr && !Number.isNaN(date.getTime()) && dateStr >= today;
    check(dateOk, 'visitDate', 'err-date', 'err_date');
    if (dateOk && chamberId === 'med' && date.getDay() !== 0) {
      check(false, 'visitDate', 'err-date', 'err_date_med');
    }
    const available = (slotSelect.getAttribute('data-available') || '').split(',').filter(Boolean);
    check(!!slot && available.includes(slot) && !slotSelect.disabled, 'slotSelect', 'err-slot', 'err_slot_invalid');
    check(problem.length >= 3 && problem.length <= 300, 'problemText', 'err-problem', 'err_problem');

    if (!ok) {
      toast(t('toast_fix'), true);
      if (firstBad) firstBad.focus();
      return;
    }

    const dateLabel = date.toLocaleDateString(LANG === 'bn' ? 'bn-BD' : 'en-GB', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    const [sh, sm] = slot.split(':').map(Number);
    const slotLabel = fmtTime(sh, sm);
    const chamberName = chamberId === 'med' ? t('chamber_med_long') : t('chamber_dl_long');
    const lines = [
      t('wa_greeting'), '',
      t('wa_name') + ': ' + name,
      t('wa_age') + ': ' + age,
      t('wa_phone') + ': ' + phoneRaw,
      t('wa_chamber') + ': ' + chamberName,
      t('wa_date') + ': ' + dateLabel,
      t('wa_time') + ': ' + slotLabel,
      t('wa_problem') + ': ' + problem,
      '', t('wa_request_note')
    ];
    const number = CONFIG.chambers[chamberId].whatsapp;
    const url = 'https://wa.me/' + number + '?text=' + encodeURIComponent(lines.join('\n'));
    showBookingStatus(url);
    // A user-initiated link click avoids popup-blocker surprises and keeps a fallback visible.
    const whatsappLink = document.createElement('a');
    whatsappLink.href = url;
    whatsappLink.target = '_blank';
    whatsappLink.rel = 'noopener noreferrer';
    document.body.appendChild(whatsappLink);
    whatsappLink.click();
    whatsappLink.remove();
  });
}

/* ---------------- Share / copy ---------------- */
function updateShareLink() {
  const waBtn = $('#waShareBtn');
  if (waBtn) waBtn.href = 'https://wa.me/?text=' + encodeURIComponent(t('share_text') + ' ' + location.href);
}
function copyLink() {
  const done = () => toast(t('toast_copied'));
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(location.href).then(done).catch(() => toast(t('toast_copy_fail'), true));
  } else {
    const ta = document.createElement('textarea');
    ta.value = location.href;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast(t('toast_copy_fail'), true); }
    ta.remove();
  }
}
const shareBtn = $('#shareBtn');
if (shareBtn) shareBtn.addEventListener('click', () => {
  const data = { title: document.title, text: t('share_text'), url: location.href };
  if (navigator.share) navigator.share(data).catch(() => {});
  else copyLink();
});
const copyBtn = $('#copyBtn');
if (copyBtn) copyBtn.addEventListener('click', copyLink);

/* ---------------- FAQ: one open item at a time ---------------- */
$$('.faq-list details').forEach((d) => {
  d.addEventListener('toggle', () => {
    if (d.open) $$('.faq-list details').forEach((other) => { if (other !== d) other.removeAttribute('open'); });
  });
});

/* ---------------- Init ---------------- */
(function init() {
  let storedTheme = 'light';
  try { storedTheme = localStorage.getItem('sd-theme') || 'light'; } catch (e) {}
  setTheme(storedTheme);
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = fmtDigits(new Date().getFullYear());
  applyLanguage(LANG);
  refreshStatus();
  buildSlots();
  updateBookingCall();
  updateChamberDetails();
  onScroll();
  setInterval(refreshStatus, 60000);
})();
