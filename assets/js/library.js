/* ============================================================
   Library Engine — health tips, articles, article detail,
   FAQ page, contact form (works with script.js i18n/theme)
   ============================================================ */
(function () {
  'use strict';

  function curLang() {
    if (typeof LANG !== 'undefined' && LANG) return LANG;
    try { return localStorage.getItem('sd-lang') || 'bn'; } catch (e) { return 'bn'; }
  }
  const L = () => (curLang() === 'en' ? 'en' : 'bn');
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  const STR = {
    bn: {
      all: 'সব', searchPh: 'টিপস খুঁজুন… (যেমন: জ্বর, ORS, টিকা)', results: 'টি টিপস পাওয়া গেছে',
      reset: 'ফিল্টার রিসেট করুন', emptyT: 'কোনো টিপস পাওয়া যায়নি', emptyD: 'অন্য শব্দ দিয়ে খুঁজে দেখুন, অথবা ক্যাটাগরি বদলে দিন।',
      sortLabel: 'সাজান:', sortDefault: 'ডিফল্ট ক্রম', sortAz: 'নাম অনুযায়ী (A–Z)',
      readFull: 'পূর্ণ নিবন্ধ পড়ুন', readMins: 'মিনিট পড়া', publishedIn: 'মূলত প্রকাশিত:',
      websiteArticle: 'ওয়েবসাইট নিবন্ধ', backToArticles: '← সব নিবন্ধে ফিরে যান',
      summaryNote: 'এই পাতাটি মূল লেখাটির সারসংক্ষেপ ও সচেতনতামূলক তথ্য। পূর্ণ মূল লেখাটি পড়তে নিচের বোতামে ক্লিক করুন।',
      readOriginal: 'মূল লেখাটি পড়ুন', related: 'সম্পর্কিত আরও নিবন্ধ',
      notFound: 'নিবন্ধটি পাওয়া যায়নি', notFoundD: 'দুঃখিত, এই লিংকটি ভুল বা নিবন্ধটি সরানো হয়েছে।',
      goArticles: 'নিবন্ধের তালিকায় যান',
      disclaimer: 'এই তথ্য সাধারণ সচেতনতার জন্য। ব্যক্তিগত চিকিৎসার জন্য চেম্বারে চিকিৎসককে দেখান।',
      bookSerial: 'সিরিয়ালের জন্য বার্তা পাঠান',
      artSearchPh: 'নিবন্ধ খুঁজুন… (যেমন: জ্বর, লিচু, টিকা)',
      artResults: 'টি নিবন্ধ পাওয়া গেছে', artEmptyT: 'কোনো নিবন্ধ মিলল না', artEmptyD: 'অন্য শব্দ দিয়ে খুঁজে দেখুন।',
      faqSearchPh: 'প্রশ্ন খুঁজুন… (যেমন: সিরিয়াল, টিকা, ফি)',
      contactErr: 'অনুগ্রহ করে নাম, সঠিক মোবাইল নম্বর ও বার্তা দিন।',
      contactFallback: 'WhatsApp খুলেছে কি না দেখুন। না খুললে নিরাপদ লিংকটি ব্যবহার করুন:',
      contactOpenWhatsApp: 'WhatsApp আবার খুলুন'
    },
    en: {
      all: 'All', searchPh: 'Search tips… (e.g. fever, ORS, vaccine)', results: 'tips found',
      reset: 'Reset filters', emptyT: 'No tips found', emptyD: 'Try different words, or change the category.',
      sortLabel: 'Sort:', sortDefault: 'Default order', sortAz: 'By name (A–Z)',
      readFull: 'Read full article', readMins: 'min read', publishedIn: 'Originally published:',
      websiteArticle: 'Website article', backToArticles: '← Back to all articles',
      summaryNote: 'This page is a summary and awareness information about the original article. Tap the button below to read the full original.',
      readOriginal: 'Read the original article', related: 'Related articles',
      notFound: 'Article not found', notFoundD: 'Sorry, this link is wrong or the article was removed.',
      goArticles: 'Go to article list',
      disclaimer: 'This information is for general awareness. For personal treatment, please see a doctor at the chamber.',
      bookSerial: 'Send a serial message',
      artSearchPh: 'Search articles… (e.g. fever, lychee, vaccine)',
      artResults: 'articles found', artEmptyT: 'No articles matched', artEmptyD: 'Try different words.',
      faqSearchPh: 'Search questions… (e.g. serial, vaccine, fee)',
      contactErr: 'Please enter your name, a valid mobile number and a message.',
      contactFallback: 'Check whether WhatsApp opened. If it did not, use this safe link:',
      contactOpenWhatsApp: 'Open WhatsApp again'
    }
  };
  const s = () => STR[L()];

  const TIP_CATS = {
    fever: { bn: 'জ্বর ও সংক্রমণ', en: 'Fever & Infection' },
    stomach: { bn: 'পেট ও হজম', en: 'Stomach & Digestion' },
    nutrition: { bn: 'পুষ্টি ও খাবার', en: 'Nutrition & Food' },
    vaccine: { bn: 'টিকা', en: 'Vaccination' },
    newborn: { bn: 'নবজাতক', en: 'Newborn' },
    'eye-skin': { bn: 'চোখ ও ত্বক', en: 'Eye & Skin' },
    safety: { bn: 'নিরাপত্তা', en: 'Safety' },
    growth: { bn: 'বৃদ্ধি ও বিকাশ', en: 'Growth & Development' }
  };
  const FAQ_CATS = {
    serial: { bn: 'সিরিয়াল ও চেম্বার', en: 'Serial & Chamber' },
    visit: { bn: 'চেম্বারে আসা', en: 'Visiting the Chamber' },
    illness: { bn: 'অসুস্থতা ও চিকিৎসা', en: 'Illness & Treatment' },
    vaccine: { bn: 'টিকা', en: 'Vaccination' },
    emergency: { bn: 'জরুরি অবস্থা', en: 'Emergencies' }
  };

  let tipCat = 'all';
  function once(el, evt, fn) {
    if (!el || el.dataset['bound_' + evt]) return;
    el.dataset['bound_' + evt] = '1';
    el.addEventListener(evt, fn);
  }
  let artQuery = '';
  let faqQuery = '';

  /* ---------- HEALTH TIPS PAGE ---------- */
  function renderTipFilters() {
    const wrap = $('#tipFilters');
    if (!wrap) return;
    const lang = L();
    wrap.innerHTML = '';
    const cats = ['all'].concat(Object.keys(TIP_CATS));
    cats.forEach((cat) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter-chip' + (cat === tipCat ? ' active' : '');
      b.textContent = cat === 'all' ? s().all : TIP_CATS[cat][lang];
      b.addEventListener('click', () => { tipCat = cat; renderTips(); });
      wrap.appendChild(b);
    });
  }

  function renderTips() {
    const grid = $('#tipsGrid');
    if (!grid || typeof TIPS_DATA === 'undefined') return;
    const lang = L();
    const q = ($('#tipSearch') ? $('#tipSearch').value : '').trim().toLowerCase();
    const sortMode = $('#tipSort') ? $('#tipSort').value : 'default';

    let list = TIPS_DATA.filter((tip) => {
      if (tipCat !== 'all' && tip.cat !== tipCat) return false;
      if (!q) return true;
      const hay = (tip.bn.t + ' ' + tip.bn.d + ' ' + tip.en.t + ' ' + tip.en.d).toLowerCase();
      return hay.includes(q);
    });
    if (sortMode === 'az') {
      list = list.slice().sort((a, b) => a[lang].t.localeCompare(b[lang].t, lang === 'bn' ? 'bn' : 'en'));
    }

    grid.innerHTML = list.map((tip) => {
      const c = tip[lang];
      return '<article class="tip-lib-card reveal visible">' +
        '<div class="tip-head"><span class="tip-emoji" aria-hidden="true">' + tip.emoji + '</span>' +
        '<span class="cat-badge">' + TIP_CATS[tip.cat][lang] + '</span></div>' +
        '<h3>' + c.t + '</h3><p>' + c.d + '</p>' +
        (tip.warn && (lang === 'bn' || tip.warnEn) ? '<div class="tip-warn">⚠️ ' + (lang === 'bn' ? tip.warn : tip.warnEn) + '</div>' : '') +
        '</article>';
    }).join('');

    const empty = $('#tipsEmpty');
    if (empty) empty.hidden = list.length > 0;
    const meta = $('#tipsCount');
    if (meta) meta.textContent = list.length + ' ' + s().results;
  }

  function initTipsPage() {
    const search = $('#tipSearch');
    if (search) {
      search.setAttribute('placeholder', s().searchPh);
      once(search, 'input', renderTips);
    }
    const sort = $('#tipSort');
    if (sort) {
      sort.innerHTML = '<option value="default">' + s().sortDefault + '</option><option value="az">' + s().sortAz + '</option>';
      once(sort, 'change', renderTips);
    }
    const reset = $('#tipReset');
    if (reset) {
      reset.textContent = s().reset;
      reset.addEventListener('click', () => {
        tipCat = 'all';
        if (search) search.value = '';
        if (sort) sort.value = 'default';
        renderTips();
      });
    }
    $$('#tipFiltersSection .filter-label').forEach((el) => { el.textContent = L() === 'bn' ? 'ক্যাটাগরি:' : 'Category:'; });
    renderTipFilters();
    renderTips();
  }

  /* ---------- ARTICLES LIST PAGE ---------- */
  function articleCard(a) {
    const lang = L();
    const c = a[lang] || a.bn;
    const isPub = a.source && a.source.type === 'published';
    const srcBadge = isPub
      ? '<span class="src-badge">' + s().publishedIn + ' ' + a.source.label + '</span>'
      : '<span class="src-badge">' + s().websiteArticle + '</span>';
    return '<article class="article-lib-card reveal visible">' +
      '<div class="article-lib-thumb thumb-grad-' + (a.grad || 2) + '" aria-hidden="true"><span>' + a.emoji + '</span></div>' +
      '<div class="article-lib-body">' +
        '<div class="article-lib-meta">' + srcBadge +
          '<span>📅 ' + (a.date[lang] || a.date.bn) + '</span>' +
          '<span>⏱ ' + a.mins + ' ' + s().readMins + '</span>' +
        '</div>' +
        '<h3>' + c.title + '</h3><p>' + c.excerpt + '</p>' +
        '<a class="read-more" href="article.html?slug=' + encodeURIComponent(a.slug) + '">' + s().readFull + ' →</a>' +
      '</div></article>';
  }

  function renderArticles() {
    const grid = $('#articlesGrid');
    if (!grid || typeof ARTICLES_DATA === 'undefined') return;
    const lang = L();
    let list = ARTICLES_DATA.slice();
    if (artQuery) {
      const q = artQuery.toLowerCase();
      list = list.filter((a) => ((a.bn.title + ' ' + a.bn.excerpt + ' ' + a.en.title + ' ' + a.en.excerpt).toLowerCase().includes(q)));
    }
    grid.innerHTML = list.map(articleCard).join('');
    const empty = $('#articlesEmpty');
    if (empty) empty.hidden = list.length > 0;
    const meta = $('#articlesCount');
    if (meta) meta.textContent = list.length + ' ' + s().artResults;
  }

  function initArticlesPage() {
    const search = $('#artSearch');
    if (search) {
      search.setAttribute('placeholder', s().artSearchPh);
      once(search, 'input', () => { artQuery = search.value.trim(); renderArticles(); });
    }
    renderArticles();
  }

  /* ---------- ARTICLE DETAIL PAGE ---------- */
  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>'"]/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[character]);
  }
  function blockHTML(block) {
    if (typeof block === 'string') return '<p>' + escapeHTML(block) + '</p>';
    if (block.h) return '<h2>' + escapeHTML(block.h) + '</h2>';
    if (block.ul) return '<ul>' + block.ul.map((li) => '<li>' + escapeHTML(li) + '</li>').join('') + '</ul>';
    if (block.key) return '<div class="key-box">' + escapeHTML(block.key) + '</div>';
    return '';
  }

  function initArticlePage() {
    const prose = $('#articleProse');
    if (!prose || typeof ARTICLES_DATA === 'undefined') return;
    const lang = L();
    const params = new URLSearchParams(location.search);
    const slug = params.get('slug') || '';
    const art = ARTICLES_DATA.find((a) => a.slug === slug);

    const heroEmoji = $('#articleHeroEmoji');
    const heroTitle = $('#articleTitle');
    const metaEl = $('#articleMeta');
    const noteEl = $('#articleSourceNote');

    if (!art) {
      if (heroEmoji) heroEmoji.innerHTML = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>';
      if (heroTitle) heroTitle.textContent = s().notFound;
      prose.innerHTML = '<p>' + escapeHTML(s().notFoundD) + '</p>';
      if (noteEl) noteEl.hidden = true;
      const missingByline = $('#articleByline');
      if (missingByline) missingByline.hidden = true;
      return;
    }

    const c = art[lang] || art.bn;
    document.title = c.title + ' | ডাঃ সৈকত দাস';
    if (heroEmoji) heroEmoji.textContent = art.emoji;
    if (heroTitle) heroTitle.textContent = c.title;

    const isPub = art.source && art.source.type === 'published';
    if (metaEl) {
      const calSvg = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>';
      const clockSvg = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>';
      metaEl.innerHTML =
        (isPub ? '<span>' + calSvg + (art.date[lang] || art.date.bn) + '</span>' : '') +
        '<span>' + clockSvg + art.mins + ' ' + s().readMins + '</span>' +
        '<span>' + (isPub ? s().publishedIn + ' ' + art.source.label : s().websiteArticle) + '</span>';
    }
    if (noteEl) {
      if (isPub) {
        const sourceUrl = window.SDUtils ? window.SDUtils.safeUrl(art.source.url) : '';
        noteEl.hidden = !sourceUrl;
        if (sourceUrl) {
          noteEl.innerHTML = '<p>' + escapeHTML(s().summaryNote) + '</p>' +
            '<p style="margin-top:12px"><a class="btn btn-primary" href="' + escapeHTML(sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHTML(s().readOriginal + ' (' + art.source.label + ') ↗') + '</a></p>';
        }
      } else {
        noteEl.hidden = true;
      }
    }
    const byline = $('#articleByline');
    if (byline) {
      byline.textContent = isPub
        ? (lang === 'bn' ? 'উৎস: ' + art.source.label + ' · এই ওয়েবসাইটে মূল লেখার সারাংশ' : 'Source: ' + art.source.label + ' · Summary of the original on this website')
        : (lang === 'bn' ? 'প্রকাশনা: ডাঃ সৈকত দাসের ওয়েবসাইট · শিশুস্বাস্থ্য সচেতনতা' : 'Published on Dr. Saikat Das’s website · Child health awareness');
    }
    const localizedBody = c.body || art.bn.body || [];
    prose.innerHTML = localizedBody.map(blockHTML).join('');

    const back = $('#articleBackLink');
    if (back) back.textContent = s().backToArticles;
    const disc = $('#articleDisclaimer');
    if (disc) disc.textContent = '⚠️ ' + s().disclaimer;

    // Related
    const rel = $('#relatedGrid');
    if (rel) {
      const related = ARTICLES_DATA.filter((a) => a.slug !== art.slug && a.cat === art.cat)
        .concat(ARTICLES_DATA.filter((a) => a.slug !== art.slug && a.cat !== art.cat))
        .slice(0, 3);
      rel.innerHTML = related.map((a) => {
        const rc = a[lang] || a.bn;
        return '<a class="related-card" href="article.html?slug=' + encodeURIComponent(a.slug) + '">' +
          '<span class="rel-emoji" aria-hidden="true">' + a.emoji + '</span>' +
          '<h3>' + rc.title + '</h3>' +
          '<p>⏱ ' + a.mins + ' ' + s().readMins + ' · ' + (a.date[lang] || a.date.bn) + '</p></a>';
      }).join('');
    }
    const relTitle = $('#relatedTitle');
    if (relTitle) relTitle.textContent = s().related;
  }

  /* ---------- FAQ PAGE ---------- */
  function renderFaqPage() {
    const wrap = $('#faqLibrary');
    if (!wrap || typeof FAQ_DATA === 'undefined') return;
    const lang = L();
    const q = faqQuery.toLowerCase();
    let html = '';
    Object.keys(FAQ_CATS).forEach((cat) => {
      const items = FAQ_DATA.filter((f) => f.cat === cat &&
        (!q || (f.bn.q + ' ' + f.bn.a + ' ' + f.en.q + ' ' + f.en.a).toLowerCase().includes(q)));
      if (!items.length) return;
      html += '<h2 class="faq-cat-title">' + FAQ_CATS[cat][lang] + '</h2><div class="faq-page-list">';
      items.forEach((f) => {
        const c = f[lang] || f.bn;
        html += '<details><summary>' + c.q + '</summary><p>' + c.a + '</p></details>';
      });
      html += '</div>';
    });
    wrap.innerHTML = html || '<div class="empty-state"><span class="empty-icon">🔍</span><strong>' + s().artEmptyT + '</strong><p>' + s().artEmptyD + '</p></div>';
  }

  function initFaqPage() {
    const search = $('#faqSearch');
    if (search) {
      search.setAttribute('placeholder', s().faqSearchPh);
      once(search, 'input', () => { faqQuery = search.value.trim(); renderFaqPage(); });
    }
    renderFaqPage();
  }

  /* ---------- CONTACT FORM (WhatsApp) ---------- */
  function initContactForm() {
    const form = $('#contactForm');
    if (!form) return;
    once(form, 'submit', (e) => {
      e.preventDefault();
      const name = $('#contactName').value.trim();
      const phone = $('#contactPhone').value.trim();
      const topicSel = $('#contactTopic');
      const topic = topicSel ? topicSel.options[topicSel.selectedIndex].textContent : '';
      const msg = $('#contactMsg').value.trim();
      const phoneClean = window.SDUtils ? window.SDUtils.normalizePhone(phone) : phone.replace(/[\s\-()]/g, '');
      const phoneOk = window.SDUtils ? window.SDUtils.isValidPhone(phone) : /^\+8801[3-9]\d{8}$/.test(phoneClean);
      const chamber = window.SD_CHAMBERS && window.SD_CHAMBERS.dl;
      if (name.length < 2 || !phoneOk || msg.length < 3 || !chamber) {
        if (typeof toast === 'function') toast(s().contactErr, true);
        return;
      }
      const lines = L() === 'en'
        ? ['Assalamu Alaikum, Dr. Saikat Das chamber.', '', 'Name: ' + name, 'Mobile: ' + phoneClean, 'Topic: ' + topic, '', 'Message:', msg]
        : ['আসসালামু আলাইকুম, ডাঃ সৈকত দাসের চেম্বার।', '', 'নাম: ' + name, 'মোবাইল: ' + phoneClean, 'বিষয়: ' + topic, '', 'বার্তা:', msg];
      const url = 'https://wa.me/' + chamber.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'));
      const popup = window.open(url, '_blank', 'noopener,noreferrer');
      if (popup) popup.opener = null;
      const note = form.querySelector('.form-note');
      if (note) {
        note.textContent = s().contactFallback + ' ';
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = s().contactOpenWhatsApp;
        note.appendChild(link);
      }
    });
  }

  /* ---------- Init all present sections ---------- */
  function initAll() {
    initTipsPage();
    initArticlesPage();
    initArticlePage();
    initFaqPage();
    initContactForm();
  }

  initAll();

  // script.js emits this after applying shared and inline translations.
  document.addEventListener('sd:languagechange', initAll);
})();
