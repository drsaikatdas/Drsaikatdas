/* ============================================================
   Homepage enhancements — weekly chamber schedule and searchable
   article previews. Vanilla JS only; no data leaves the browser.
   ============================================================ */
(function () {
  'use strict';

  const $ = (selector, context) => (context || document).querySelector(selector);
  const $$ = (selector, context) => Array.from((context || document).querySelectorAll(selector));
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'bn';
  const copy = {
    bn: {
      days: ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'],
      today: 'আজ', closed: 'বন্ধ', open: 'খোলা', noPatients: 'রোগী দেখা হয় না',
      articles: 'টি নিবন্ধ পাওয়া গেছে', library: 'টি নিবন্ধ লাইব্রেরিতে', search: 'নিবন্ধ খুঁজুন…',
      noArticles: 'কোনো নিবন্ধ পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন।',
      read: 'নিবন্ধ পড়ুন →', website: 'ওয়েবসাইট নিবন্ধ', minutes: 'মিনিট পড়া',
      scheduleNote: 'চেম্বারের সময় পরিবর্তন হতে পারে — ফোনে নিশ্চিত করুন।'
    },
    en: {
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      today: 'Today', closed: 'Closed', open: 'Open', noPatients: 'No patients',
      articles: 'articles found', library: 'articles in the library', search: 'Search articles…',
      noArticles: 'No articles found. Try a different search.',
      read: 'Read article →', website: 'Website article', minutes: 'min read',
      scheduleNote: 'Chamber hours may change — please confirm by phone.'
    }
  };
  const categories = {
    fever: { bn: 'Fever & infection', en: 'Fever & infection', icon: 'i-lungs' },
    stomach: { bn: 'Stomach & digestion', en: 'Stomach & digestion', icon: 'i-drop' },
    nutrition: { bn: 'Nutrition & food', en: 'Nutrition & food', icon: 'i-growth' },
    vaccine: { bn: 'Vaccination', en: 'Vaccination', icon: 'i-syringe' },
    newborn: { bn: 'Newborn', en: 'Newborn', icon: 'i-baby' },
    'eye-skin': { bn: 'Eye & skin', en: 'Eye & skin', icon: 'i-eye' },
    safety: { bn: 'Safety', en: 'Safety', icon: 'i-shield' },
    growth: { bn: 'Growth & development', en: 'Growth & development', icon: 'i-growth' }
  };

  let scheduleChamber = 'dl';
  let articleQuery = '';

  function text(key) { return copy[lang()][key]; }
  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>'"]/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[character]);
  }
  function pad(number) { return String(number).padStart(2, '0'); }
  function formatTime(hour) {
    const suffix = lang() === 'bn'
      ? (hour < 5 ? 'রাত' : hour < 12 ? 'সকাল' : hour < 15 ? 'দুপুর' : hour < 18 ? 'বিকাল' : hour < 20 ? 'সন্ধ্যা' : 'রাত')
      : (hour < 12 ? 'AM' : 'PM');
    const displayHour = hour % 12 || 12;
    return lang() === 'bn' ? suffix + ' ' + displayHour + ':00' : displayHour + ':00 ' + suffix;
  }
  function formatRange(hours) { return formatTime(hours[0]) + ' – ' + formatTime(hours[1]); }

  /* ---------- Interactive weekly schedule ---------- */
  function renderSchedule() {
    const wrap = $('#homeSchedule');
    if (!wrap || typeof CONFIG === 'undefined' || !CONFIG.chambers[scheduleChamber]) return;
    const chamber = CONFIG.chambers[scheduleChamber];
    const today = new Date().getDay();
    const order = [6, 0, 1, 2, 3, 4, 5]; // Saturday first, matching the detailed chamber page.
    wrap.innerHTML = order.map((day) => {
      const hours = chamber.hoursForDay(day);
      const isToday = day === today;
      const classes = 'sd-day-card' + (isToday ? ' today' : '') + (!hours ? ' closed' : '');
      return '<div class="' + classes + '">' +
        '<span class="sd-day-name">' + escapeHTML(text('days')[day]) + '</span>' +
        '<span class="sd-day-hours">' + (hours ? escapeHTML(formatRange(hours)) : escapeHTML(text('noPatients'))) + '</span>' +
        (isToday ? '<span class="sd-day-today">' + escapeHTML(text('today')) + '</span>' : '') +
        '</div>';
    }).join('');
    $$('[data-schedule-chamber]').forEach((button) => {
      const active = button.getAttribute('data-schedule-chamber') === scheduleChamber;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  $$('[data-schedule-chamber]').forEach((button) => {
    button.addEventListener('click', () => {
      scheduleChamber = button.getAttribute('data-schedule-chamber');
      renderSchedule();
    });
    button.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const buttons = $$('[data-schedule-chamber]');
      const current = buttons.indexOf(button);
      const next = event.key === 'ArrowRight' ? (current + 1) % buttons.length : (current - 1 + buttons.length) % buttons.length;
      buttons[next].focus();
      buttons[next].click();
    });
  });

  /* ---------- Searchable article previews ---------- */
  function articleIcon(category) {
    return categories[category] ? categories[category].icon : 'i-file';
  }
  function articleCard(article) {
    const currentLang = lang();
    const content = article[currentLang] || article.bn;
    const category = categories[article.cat] || { bn: 'Child health', en: 'Child health' };
    const source = article.source && article.source.type === 'published' ? article.source.label : text('website');
    const date = article.date[currentLang] || article.date.bn;
    return '<article class="sd-article-card">' +
      '<div class="sd-article-visual"><svg class="sd-icon" aria-hidden="true"><use href="#' + articleIcon(article.cat) + '"></use></svg><span class="sd-article-category">' + escapeHTML(category[currentLang] || category.bn) + '</span></div>' +
      '<div class="sd-article-body"><div class="sd-article-meta"><span>' + escapeHTML(source) + '</span><span>' + escapeHTML(date) + '</span><span>' + article.mins + ' ' + escapeHTML(text('minutes')) + '</span></div>' +
      '<h3>' + escapeHTML(content.title) + '</h3><p>' + escapeHTML(content.excerpt) + '</p>' +
      '<a class="text-link" href="article.html?slug=' + encodeURIComponent(article.slug) + '">' + escapeHTML(text('read')) + '</a></div></article>';
  }
  function renderArticles() {
    const grid = $('#homeArticlesGrid');
    if (!grid || typeof ARTICLES_DATA === 'undefined') return;
    const currentLang = lang();
    const query = articleQuery.trim().toLowerCase();
    const featured = ['unripe-lychee-danger', 'conjunctivitis-guide', 'child-fever-care'];
    let list = ARTICLES_DATA.slice();
    if (query) {
      list = list.filter((article) => {
        const searchable = [article.bn.title, article.bn.excerpt, article.en.title, article.en.excerpt].join(' ').toLowerCase();
        return searchable.includes(query);
      });
    } else {
      list = featured.map((slug) => ARTICLES_DATA.find((article) => article.slug === slug)).filter(Boolean);
    }
    grid.innerHTML = list.length ? list.map(articleCard).join('') : '<div class="sd-article-empty">' + escapeHTML(text('noArticles')) + '</div>';
    const count = $('#homeArticleCount');
    if (count) count.textContent = list.length + ' ' + (query ? text('articles') : text('library'));
    const search = $('#homeArticleSearch');
    if (search) search.setAttribute('placeholder', text('search'));
    // Keep the document language and article language in sync after a toggle.
    if (currentLang === 'en') grid.setAttribute('lang', 'en');
    else grid.removeAttribute('lang');
  }

  const search = $('#homeArticleSearch');
  if (search) {
    search.addEventListener('input', () => {
      articleQuery = search.value;
      renderArticles();
    });
  }

  function refresh() {
    if (typeof document === 'undefined' || !document.documentElement) return;
    renderSchedule();
    renderArticles();
  }
  document.addEventListener('sd:languagechange', refresh);
  let previousLang = document.documentElement.lang;
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(() => {
      if (typeof document === 'undefined' || !document.documentElement) return;
      if (document.documentElement.lang !== previousLang) {
        previousLang = document.documentElement.lang;
        refresh();
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  refresh();
})();
