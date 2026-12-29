/* ============================================================
   Central chamber information + safe shared utilities.
   Values are retained from the existing site/research notes. They are
   deliberately marked as listing-based: the chamber must confirm them.
   ============================================================ */
(function (global) {
  'use strict';

  const chambers = {
    dl: {
      id: 'dl',
      name: { bn: "ডক্টর'স ল্যাব, সুনামগঞ্জ", en: 'Doctors Lab, Sunamganj' },
      shortName: { bn: "ডক্টর'স ল্যাব", en: 'Doctors Lab' },
      location: { bn: 'সুনামগঞ্জ সদর', en: 'Sunamganj Sadar' },
      address: {
        bn: 'প্রমা ভিউ, পূর্বি-৬১, হাসপাতাল রোড, হাছন নগর, সুনামগঞ্জ ৩০০০',
        en: 'Proma View, Purbi-61, Hospital Road, Hasnanagar, Sunamganj 3000'
      },
      schedule: { 0: [15, 22], 1: [15, 22], 2: [15, 22], 3: [15, 22], 4: [15, 22], 5: [9, 20], 6: [15, 22] },
      scheduleVerified: false,
      visitingDays: [6, 0, 1, 2, 3, 4, 5],
      phone: '+8801791526158',
      phoneDisplay: '01791-526158',
      phones: [
        { number: '+8801791526158', display: '01791-526158' },
        { number: '+8801868527205', display: '01868-527205' },
        { number: '+8801310720538', display: '01310-720538' }
      ],
      whatsapp: '8801791526158',
      maps: 'https://www.google.com/maps/search/?api=1&query=Doctors+Lab+Sunamganj+Hospital+Road',
      email: 'doctorslabsunam67@gmail.com',
      instructions: {
        bn: 'আসার আগে ফোন করে সিরিয়াল নিশ্চিত করুন। টিকাদান কার্ড ও আগের প্রেসক্রিপশন/রিপোর্ট সঙ্গে আনুন।',
        en: 'Please call to confirm your serial before visiting. Bring the immunisation card and previous prescriptions/reports.'
      },
      sourceNote: {
        bn: 'তথ্য বিদ্যমান পাবলিক তালিকা থেকে নেওয়া; বর্তমান সময়, ঠিকানা ও নম্বর চেম্বারে ফোন করে নিশ্চিত করুন।',
        en: 'Details are retained from existing public listings; please confirm current hours, address and phone numbers with the chamber.'
      }
    },
    med: {
      id: 'med',
      name: { bn: 'মেডিকো ডিজিটাল ডায়াগনস্টিক, জামালগঞ্জ', en: 'Medico Digital Diagnostic, Jamalganj' },
      shortName: { bn: 'মেডিকো ডিজিটাল', en: 'Medico Digital' },
      location: { bn: 'জামালগঞ্জ', en: 'Jamalganj' },
      address: {
        bn: 'সি অ্যান্ড বি রোড, সাচনা বাজার, জামালগঞ্জ, সুনামগঞ্জ',
        en: 'C & B Road, Sachna Bazar, Jamalganj, Sunamganj'
      },
      schedule: { 0: [14, 19] },
      scheduleVerified: false,
      visitingDays: [0],
      phone: '+8801741852610',
      phoneDisplay: '01741-852610',
      phones: [{ number: '+8801741852610', display: '01741-852610' }],
      whatsapp: '8801741852610',
      maps: 'https://www.google.com/maps/search/?api=1&query=Sachna+Bazar+Jamalganj+Sunamganj',
      email: 'medicodc2020@gmail.com',
      instructions: {
        bn: 'শুধু রবিবারে রোগী দেখা হয়। আসার আগে ফোন করে সিরিয়াল ও সময় নিশ্চিত করুন।',
        en: 'Patients are seen on Sundays only. Please call to confirm your serial and time before visiting.'
      },
      sourceNote: {
        bn: 'তথ্য বিদ্যমান পাবলিক তালিকা থেকে নেওয়া; বর্তমান সময়, ঠিকানা ও নম্বর চেম্বারে ফোন করে নিশ্চিত করুন।',
        en: 'Details are retained from existing public listings; please confirm current hours, address and phone numbers with the chamber.'
      }
    }
  };

  const days = {
    bn: ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };
  const labels = {
    bn: {
      address: 'ঠিকানা', hours: 'রোগী দেখার সময়', contact: 'যোগাযোগ', email: 'ইমেইল',
      call: 'কল করুন', map: 'মানচিত্র', book: 'সিরিয়াল বার্তা পাঠান', instructions: 'চেম্বারে আসার নির্দেশনা',
      open: 'খোলা', closed: 'বন্ধ', noPatients: 'রোগী দেখা হয় না', today: 'আজ',
      whatsapp: 'WhatsApp', source: 'তথ্য যাচাই', home: 'হোম'
    },
    en: {
      address: 'Address', hours: 'Visiting hours', contact: 'Contact', email: 'Email',
      call: 'Call', map: 'Map', book: 'Appointment request', instructions: 'Before your visit',
      open: 'Open', closed: 'Closed', noPatients: 'No patients', today: 'Today',
      whatsapp: 'WhatsApp', source: 'Information source', home: 'Home'
    }
  };

  function lang() {
    if (typeof document !== 'undefined' && document.documentElement.lang === 'en') return 'en';
    try { return global.localStorage && global.localStorage.getItem('sd-lang') === 'en' ? 'en' : 'bn'; }
    catch (e) { return 'bn'; }
  }
  function text(value, language) {
    const l = language || lang();
    return value && typeof value === 'object' ? (value[l] || value.bn || '') : (value == null ? '' : String(value));
  }
  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>'"]/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[character]);
  }
  function safeUrl(value) {
    const url = String(value == null ? '' : value).trim();
    if (!url) return '';
    if (/^(https?:\/\/|mailto:|tel:)/i.test(url)) return url;
    // Relative links are allowed; protocol-relative and script/data URLs are not.
    if (/^\/\//.test(url) || /^[a-z][a-z0-9+.-]*:/i.test(url)) return '';
    return /^[a-z0-9._~!$&'()*+,;=:@%/?#\[\]-]+$/i.test(url) ? url : '';
  }
  function sanitizeHTML(value) {
    if (typeof document === 'undefined') return escapeHTML(value);
    const template = document.createElement('template');
    template.innerHTML = String(value == null ? '' : value);
    const allowed = new Set(['A', 'STRONG', 'EM', 'B', 'I', 'U', 'UL', 'OL', 'LI', 'P', 'BR', 'H2', 'H3']);
    const remove = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'SVG', 'MATH', 'IMG', 'VIDEO', 'AUDIO', 'FORM', 'INPUT', 'BUTTON', 'TEXTAREA', 'SELECT', 'LINK', 'META']);
    Array.from(template.content.querySelectorAll('*')).forEach((element) => {
      if (remove.has(element.tagName)) { element.remove(); return; }
      const href = element.getAttribute('href');
      if (!allowed.has(element.tagName)) { element.replaceWith(...element.childNodes); return; }
      Array.from(element.attributes).forEach((attribute) => element.removeAttribute(attribute.name));
      if (element.tagName === 'A') {
        const url = safeUrl(href);
        if (url) {
          element.setAttribute('href', url);
          if (/^https?:\/\//i.test(url)) {
            element.setAttribute('target', '_blank');
            element.setAttribute('rel', 'noopener noreferrer');
          }
        }
      }
    });
    return template.innerHTML;
  }
  function normalizeDigits(value) {
    return String(value == null ? '' : value).replace(/[০-৯]/g, (digit) => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)));
  }
  function normalizePhone(value) {
    let clean = normalizeDigits(value).replace(/[\s\-()]/g, '');
    if (/^00880/.test(clean)) clean = '+880' + clean.slice(5);
    else if (/^0/.test(clean)) clean = '+880' + clean.slice(1);
    else if (/^880/.test(clean)) clean = '+' + clean;
    return clean;
  }
  function isValidPhone(value) {
    return /^\+8801[3-9]\d{8}$/.test(normalizePhone(value));
  }
  function pad(number) { return String(number).padStart(2, '0'); }
  function formatTime(hour, minute, language) {
    const l = language || lang();
    const h = Number(hour) || 0;
    const m = Number(minute) || 0;
    if (l === 'bn') {
      const suffix = h < 5 ? 'রাত' : h < 12 ? 'সকাল' : h < 15 ? 'দুপুর' : h < 18 ? 'বিকাল' : h < 20 ? 'সন্ধ্যা' : 'রাত';
      return suffix + ' ' + (h % 12 || 12) + ':' + pad(m);
    }
    return (h % 12 || 12) + ':' + pad(m) + ' ' + (h < 12 ? 'AM' : 'PM');
  }
  function formatRange(range, language) {
    return range ? formatTime(range[0], 0, language) + ' – ' + formatTime(range[1], 0, language) : '';
  }
  function hoursForDay(id, day) {
    const chamber = chambers[id];
    return chamber && chamber.schedule[day] ? chamber.schedule[day].slice() : null;
  }
  function scheduleLines(chamber, language) {
    const l = language || lang();
    const groups = new Map();
    Object.keys(chamber.schedule).map(Number).sort((a, b) => a - b).forEach((day) => {
      const hours = chamber.schedule[day];
      const key = hours.join(',');
      if (!groups.has(key)) groups.set(key, { hours, days: [] });
      groups.get(key).days.push(day);
    });
    /* Compress runs of 3+ consecutive days (week starting Saturday,
       as in Bangladesh) into a range such as "Saturday–Thursday". */
    const weekOrder = [6, 0, 1, 2, 3, 4, 5];
    function dayRange(dayList) {
      const ordered = weekOrder.filter((day) => dayList.includes(day));
      const runs = [];
      ordered.forEach((day) => {
        const last = runs[runs.length - 1];
        if (last && weekOrder.indexOf(day) === weekOrder.indexOf(last[last.length - 1]) + 1) last.push(day);
        else runs.push([day]);
      });
      return runs.map((run) => run.length >= 3
        ? days[l][run[0]] + '–' + days[l][run[run.length - 1]]
        : run.map((day) => days[l][day]).join(', ')).join(', ');
    }
    return Array.from(groups.values()).map((group) =>
      dayRange(group.days) + ': ' + formatRange(group.hours, l)
    );
  }
  function phoneLinks(chamber, language) {
    const l = language || lang();
    return chamber.phones.map((phone, index) =>
      '<a data-chamber-phone="' + chamber.id + '" data-phone-index="' + index + '" href="tel:' + escapeHTML(phone.number) + '">' + escapeHTML(phone.display) + '</a>'
    ).join(language === 'en' ? ' · ' : ' · ');
  }
  function actionLinks(chamber, language) {
    const l = language || lang();
    const label = labels[l];
    return '<a class="btn btn-primary" data-chamber-phone="' + chamber.id + '" data-phone-index="0" href="tel:' + escapeHTML(chamber.phone) + '">' + escapeHTML(label.call) + '</a>' +
      '<a class="btn btn-outline" data-chamber-whatsapp="' + chamber.id + '" href="https://wa.me/' + escapeHTML(chamber.whatsapp) + '" target="_blank" rel="noopener noreferrer">' + escapeHTML(label.whatsapp) + '</a>' +
      '<a class="btn btn-outline" data-chamber-map="' + chamber.id + '" href="' + escapeHTML(safeUrl(chamber.maps)) + '" target="_blank" rel="noopener noreferrer">' + escapeHTML(label.map) + ' ↗</a>' +
      '<a class="btn btn-outline" href="appointment.html?chamber=' + encodeURIComponent(chamber.id) + '#bookingForm">' + escapeHTML(label.book) + '</a>';
  }
  function statusHTML(id) {
    return '<span class="live-dot" id="dot-' + id + '" aria-hidden="true"></span><span id="status-' + id + '">…</span>';
  }
  function detailCard(chamber, language) {
    const l = language || lang();
    const label = labels[l];
    const id = chamber.id;
    return '<article class="chamber-card ' + (id === 'med' ? 'chamber-card-alt ' : '') + 'reveal visible" data-chamber-card="' + id + '">' +
      '<div class="chamber-card-head"><span class="chamber-badge ' + (id === 'med' ? 'chamber-badge-alt' : '') + '">' + escapeHTML(text(chamber.location, l)) + '</span><h3>' + escapeHTML(text(chamber.name, l)) + '</h3></div>' +
      '<p class="status-line" role="status">' + statusHTML(id) + '</p>' +
      '<dl class="chamber-meta">' +
        '<div><dt>' + escapeHTML(label.address) + '</dt><dd>' + escapeHTML(text(chamber.address, l)) + '</dd></div>' +
        '<div><dt>' + escapeHTML(label.hours) + '</dt><dd>' + scheduleLines(chamber, l).map(escapeHTML).join('<br>') + '</dd></div>' +
        '<div><dt>' + escapeHTML(label.contact) + '</dt><dd>' + phoneLinks(chamber, l) + '</dd></div>' +
        (chamber.email ? '<div><dt>' + escapeHTML(label.email) + '</dt><dd><a href="mailto:' + escapeHTML(chamber.email) + '">' + escapeHTML(chamber.email) + '</a></dd></div>' : '') +
      '</dl>' +
      '<p class="chamber-instructions"><strong>' + escapeHTML(label.instructions) + ':</strong> ' + escapeHTML(text(chamber.instructions, l)) + '</p>' +
      '<div class="chamber-actions">' + actionLinks(chamber, l) + '</div>' +
      '<p class="chamber-source-note">' + escapeHTML(text(chamber.sourceNote, l)) + '</p>' +
      '</article>';
  }
  function homeCard(chamber, language) {
    const l = language || lang();
    const label = labels[l];
    const id = chamber.id;
    return '<article class="sd-chamber-card ' + (id === 'med' ? 'medico ' : '') + 'reveal visible" data-chamber-card="' + id + '">' +
      '<div class="sd-chamber-top"><span class="sd-location-tag">' + escapeHTML(text(chamber.location, l)) + '</span><span class="sd-status-pill">' + statusHTML(id) + '</span></div>' +
      '<h3>' + escapeHTML(text(chamber.shortName, l)) + '</h3><p class="sd-chamber-subtitle">' + escapeHTML(text(chamber.location, l)) + '</p>' +
      '<dl class="sd-chamber-meta">' +
        '<div><dt>' + escapeHTML(label.address) + '</dt><dd>' + escapeHTML(text(chamber.address, l)) + '</dd></div>' +
        '<div><dt>' + escapeHTML(label.hours) + '</dt><dd>' + scheduleLines(chamber, l).map(escapeHTML).join('<br>') + '</dd></div>' +
        '<div><dt>' + escapeHTML(label.contact) + '</dt><dd>' + phoneLinks(chamber, l) + '</dd></div>' +
      '</dl>' +
      '<div class="sd-chamber-actions">' + actionLinks(chamber, l) + '</div>' +
      '</article>';
  }
  const cardRenderKeys = { home: '', detail: '' };
  function renderCards(language) {
    if (typeof document === 'undefined') return;
    const l = language || lang();
    const renderKey = l + JSON.stringify(chambers);
    const home = document.querySelector('.sd-chamber-grid');
    if (home && renderKey !== cardRenderKeys.home) {
      home.innerHTML = Object.values(chambers).map((chamber) => homeCard(chamber, l)).join('');
      cardRenderKeys.home = renderKey;
    }
    const detail = document.querySelector('.chamber-grid');
    if (detail && renderKey !== cardRenderKeys.detail) {
      detail.innerHTML = Object.values(chambers).map((chamber) => detailCard(chamber, l)).join('');
      cardRenderKeys.detail = renderKey;
    }
  }
  const scheduleRenderKeys = new WeakMap();
  function renderScheduleTables(language) {
    if (typeof document === 'undefined') return;
    const l = language || lang();
    const renderKey = l + JSON.stringify(chambers);
    const label = labels[l];
    const order = [6, 0, 1, 2, 3, 4, 5];
    const today = new Date().getDay();
    document.querySelectorAll('.schedule-table').forEach((table, index) => {
      const id = table.getAttribute('data-chamber-schedule') || (index === 0 ? 'dl' : 'med');
      const chamber = chambers[id];
      const body = table.tBodies && table.tBodies[0];
      if (!chamber || !body || scheduleRenderKeys.get(table) === renderKey) return;
      table.setAttribute('data-chamber-schedule', id);
      const headRow = table.tHead && table.tHead.rows[0];
      if (headRow) {
        headRow.innerHTML = '<th scope="col">' + escapeHTML(l === 'bn' ? 'বার' : 'Day') + '</th>' +
          '<th scope="col">' + escapeHTML(label.hours) + '</th>' +
          '<th scope="col">' + escapeHTML(l === 'bn' ? 'অবস্থা' : 'Status') + '</th>';
      }
      body.innerHTML = order.map((day) => {
        const hours = chamber.schedule[day];
        const isToday = day === today;
        return '<tr data-day="' + day + '"' + (isToday ? ' class="today-row" aria-current="date"' : '') + '>' +
          '<td>' + escapeHTML(days[l][day]) + '</td>' +
          '<td>' + (hours ? escapeHTML(formatRange(hours, l)) : '—') + '</td>' +
          '<td class="' + (hours ? 'open-cell' : 'closed-cell') + '">' + (isToday ? escapeHTML(label.today) + ' · ' : '') + escapeHTML(hours ? label.open : label.closed) + '</td></tr>';
      }).join('');
      scheduleRenderKeys.set(table, renderKey);
    });
  }

  // Legacy URLs let existing static fallback links follow a future data edit.
  const legacyPhones = {
    '8801791526158': ['dl', 0], '01791526158': ['dl', 0],
    '8801868527205': ['dl', 1], '01868527205': ['dl', 1],
    '8801310720538': ['dl', 2], '01310720538': ['dl', 2],
    '8801741852610': ['med', 0], '01741852610': ['med', 0]
  };
  const legacyDisplays = {
    'dl': [['01791-526158', '+880 1791-526158', '+8801791526158', '01791526158'], ['01868-527205', '+880 1868-527205', '+8801868527205', '01868527205'], ['01310-720538', '+880 1310-720538', '+8801310720538', '01310720538']],
    'med': [['01741-852610', '+880 1741-852610', '+8801741852610', '01741852610']]
  };
  function replacePhoneText(anchor, chamber, index) {
    const current = chamber.phones[index] && chamber.phones[index].display;
    if (!current || typeof document === 'undefined') return;
    const walker = document.createTreeWalker(anchor, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const oldValues = (legacyDisplays[chamber.id] && legacyDisplays[chamber.id][index]) || [];
    const pattern = new RegExp(oldValues.concat(current).map((value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length).join('|'), 'g');
    nodes.forEach((node) => {
      if (pattern.test(node.nodeValue)) {
        node.nodeValue = node.nodeValue.replace(pattern, current);
        pattern.lastIndex = 0;
      }
    });
  }
  function hydrate(root) {
    if (typeof document === 'undefined') return;
    const scope = root || document;
    const anchors = [];
    if (scope.nodeType === 1 && scope.tagName === 'A') anchors.push(scope);
    if (scope.querySelectorAll) anchors.push(...scope.querySelectorAll('a[href]'));
    anchors.forEach((anchor) => {
      const href = anchor.getAttribute('href') || '';
      let id = anchor.getAttribute('data-chamber-phone') || anchor.getAttribute('data-chamber-whatsapp') || anchor.getAttribute('data-chamber-map');
      let phoneIndex = Number(anchor.getAttribute('data-phone-index') || 0);
      if (!id && href.indexOf('tel:') === 0) {
        const digits = href.slice(4).replace(/\D/g, '');
        const match = legacyPhones[digits];
        if (match) { id = match[0]; phoneIndex = match[1]; }
      }
      if (!id && href.indexOf('https://wa.me/') === 0) {
        const digits = href.slice('https://wa.me/'.length).split(/[/?]/)[0];
        const match = legacyPhones[digits];
        if (match) id = match[0];
      }
      if (!id && href.indexOf('google.com/maps/') !== -1) {
        const query = decodeURIComponent(href).toLowerCase();
        if (query.indexOf('doctors') !== -1 || query.indexOf('proma') !== -1) id = 'dl';
        if (query.indexOf('sachna') !== -1 || query.indexOf('jamalganj') !== -1) id = 'med';
      }
      if (!id || !chambers[id]) return;
      const chamber = chambers[id];
      if (anchor.hasAttribute('data-chamber-phone') || href.indexOf('tel:') === 0) {
        const phone = chamber.phones[phoneIndex] || chamber.phones[0];
        anchor.setAttribute('data-chamber-phone', id);
        anchor.setAttribute('data-phone-index', String(phoneIndex));
        const next = 'tel:' + phone.number;
        if (anchor.getAttribute('href') !== next) anchor.setAttribute('href', next);
        replacePhoneText(anchor, chamber, phoneIndex);
      }
      if (anchor.hasAttribute('data-chamber-whatsapp') || href.indexOf('https://wa.me/') === 0) {
        anchor.setAttribute('data-chamber-whatsapp', id);
        const query = href.indexOf('?') === -1 ? '' : href.slice(href.indexOf('?'));
        const next = 'https://wa.me/' + chamber.whatsapp + query;
        if (anchor.getAttribute('href') !== next) anchor.setAttribute('href', next);
        anchor.setAttribute('rel', 'noopener noreferrer');
      }
      if (anchor.hasAttribute('data-chamber-map') || href.indexOf('google.com/maps/') !== -1) {
        anchor.setAttribute('data-chamber-map', id);
        const next = safeUrl(chamber.maps);
        if (next && anchor.getAttribute('href') !== next) anchor.setAttribute('href', next);
        anchor.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }
  function renderAll() {
    const language = lang();
    renderCards(language);
    renderScheduleTables(language);
    hydrate(document);
  }

  global.SD_CHAMBERS = chambers;
  global.SDUtils = { escapeHTML, safeUrl, sanitizeHTML, normalizeDigits, normalizePhone, isValidPhone };
  global.SDChamberUtils = {
    data: chambers, lang, text, days, labels, hoursForDay, formatTime, formatRange,
    scheduleLines, renderCards, renderScheduleTables, renderAll, hydrate
  };

  if (typeof document !== 'undefined') {
    renderAll();
    document.addEventListener('sd:languagechange', renderAll);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderAll, { once: true });
  }
})(typeof window !== 'undefined' ? window : globalThis);
