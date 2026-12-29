/* ============================================================
   Appointment request controller.
   Static-site flow: validate -> review -> open WhatsApp -> chamber confirms.
   No patient information is written to storage or sent to a server here.
   ============================================================ */
(function (global) {
  'use strict';

  const $ = (selector, context) => (context || document).querySelector(selector);
  const $$ = (selector, context) => Array.from((context || document).querySelectorAll(selector));
  const fallbackCopy = {
    bn: {
      review_title: 'সিরিয়ালের অনুরোধ পর্যালোচনা করুন', review_note: 'WhatsApp খোলার আগে তথ্য মিলিয়ে নিন। চেম্বার নিশ্চিত না করলে সিরিয়াল নিশ্চিত নয়।',
      review_open: 'WhatsApp-এ অনুরোধ খুলুন', review_edit: 'তথ্য বদলান', review_submit: 'অনুরোধ পর্যালোচনা করুন',
      quick_date_label: 'দ্রুত তারিখ বেছে নিন', quick_date_pick: '— সময়সূচীর তারিখ বেছে নিন —', quick_date_note: 'অতীতের তারিখ নিষ্ক্রিয়। চেম্বারের listing-ভিত্তিক সময়সূচী লাইভ উপলব্ধতা নয়।',
      slot_availability_note: 'এই সময়গুলো অনুরোধের জন্য; লাইভ উপলব্ধতা নয়। চেম্বার নিশ্চিত করবে।',
      err_date_closed: 'এই চেম্বারের listing অনুযায়ী নির্বাচিত দিনে রোগী দেখার সময় নেই — চেম্বারে ফোন করে নিশ্চিত করুন।',
      booking_opened: 'WhatsApp খোলা হয়েছে। বার্তাটি পাঠিয়ে চেম্বারের উত্তর অপেক্ষা করুন।',
      booking_fallback: 'WhatsApp স্বয়ংক্রিয়ভাবে খুলল না। নিচের নিরাপদ লিংকটি ব্যবহার করুন।',
      booking_error: 'WhatsApp খোলা যায়নি। নিচের লিংকটি ব্যবহার করে আবার চেষ্টা করুন।',
      booking_duplicate: 'এই অনুরোধ ইতিমধ্যে প্রস্তুত আছে। তথ্য বদলালে নতুন করে পর্যালোচনা করুন।',
      closed: 'বন্ধ', err_chamber: 'অনুগ্রহ করে একটি চেম্বার বেছে নিন।'
    },
    en: {
      review_title: 'Review your appointment request', review_note: 'Check the details before opening WhatsApp. The chamber must confirm before the appointment is final.',
      review_open: 'Open request in WhatsApp', review_edit: 'Edit details', review_submit: 'Review request',
      quick_date_label: 'Choose an upcoming schedule date', quick_date_pick: '— choose a schedule date —', quick_date_note: 'Past dates are disabled. Listing-based chamber hours are not live availability.',
      slot_availability_note: 'These are request times, not live availability. The chamber will confirm.',
      err_date_closed: 'The chamber listing shows no patient hours for this day — please confirm with the chamber.',
      booking_opened: 'WhatsApp should have opened. Send the message and wait for the chamber to reply.',
      booking_fallback: 'WhatsApp did not open automatically. Use the safe link below.',
      booking_error: 'WhatsApp could not be opened. Please try the link below.',
      booking_duplicate: 'This request is already prepared. Edit the details to start a new review.',
      closed: 'Closed', err_chamber: 'Please choose a chamber.'
    }
  };

  let elements = null;
  let pendingRequest = null;
  let submissionLock = false;
  let bound = false;

  function language() {
    return global.SDText && global.SDText.getLang ? global.SDText.getLang() : (document.documentElement.lang === 'en' ? 'en' : 'bn');
  }
  function tr(key) {
    if (global.SDText && global.SDText.t) {
      const value = global.SDText.t(key);
      if (value && value !== key) return value;
    }
    return (fallbackCopy[language()] && fallbackCopy[language()][key]) || fallbackCopy.bn[key] || key;
  }
  function chamberData() { return global.SD_CHAMBERS || {}; }
  function chamber(id) { return chamberData()[id]; }
  function hoursForDay(id, day) {
    if (global.SDChamberUtils) return global.SDChamberUtils.hoursForDay(id, day);
    const item = chamber(id);
    return item && item.schedule && item.schedule[day] ? item.schedule[day].slice() : null;
  }
  function formatTime(hour, minute) {
    if (global.SDChamberUtils) return global.SDChamberUtils.formatTime(hour, minute, language());
    const h = Number(hour) || 0;
    const m = String(minute || 0).padStart(2, '0');
    return language() === 'bn' ? (h % 12 || 12) + ':' + m : (h % 12 || 12) + ':' + m + (h < 12 ? ' AM' : ' PM');
  }
  function formatRange(range) {
    return range ? formatTime(range[0], 0) + ' – ' + formatTime(range[1], 0) : '';
  }
  function pad(number) { return String(number).padStart(2, '0'); }
  function localISODate(date) { return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()); }
  function parseDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
    if (!match) return new Date(NaN);
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    return localISODate(date) === value ? date : new Date(NaN);
  }
  function dateLabel(value) {
    const date = parseDate(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString(language() === 'bn' ? 'bn-BD' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function shortDateLabel(value) {
    const date = parseDate(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString(language() === 'bn' ? 'bn-BD' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  }
  function normalizePhone(value) { return global.SDUtils ? global.SDUtils.normalizePhone(value) : String(value || '').replace(/[\s\-()]/g, ''); }
  function isValidPhone(value) { return global.SDUtils ? global.SDUtils.isValidPhone(value) : /^\+8801[3-9]\d{8}$/.test(normalizePhone(value)); }
  function dayName(date) {
    if (global.SDChamberUtils) return global.SDChamberUtils.days[language()][date.getDay()];
    return date.toLocaleDateString(language() === 'bn' ? 'bn-BD' : 'en-GB', { weekday: 'long' });
  }

  /* Schedule slots are requestable times, never a claim of live availability. */
  function getSlots(id, dateString, now) {
    const date = parseDate(dateString);
    const current = now || new Date();
    if (Number.isNaN(date.getTime()) || localISODate(date) < localISODate(current)) return [];
    const hours = hoursForDay(id, date.getDay());
    if (!hours) return [];
    const slots = [];
    const today = localISODate(date) === localISODate(current);
    for (let minutes = hours[0] * 60; minutes < hours[1] * 60; minutes += 30) {
      if (today) {
        const slotDate = new Date(date);
        slotDate.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
        if (slotDate <= current) continue;
      }
      slots.push(pad(Math.floor(minutes / 60)) + ':' + pad(minutes % 60));
    }
    return slots;
  }
  function firstAvailableDate(id, now) {
    const current = now || new Date();
    for (let offset = 0; offset < 35; offset += 1) {
      const date = new Date(current);
      date.setDate(date.getDate() + offset);
      const value = localISODate(date);
      if (getSlots(id, value, current).length) return value;
    }
    return localISODate(current);
  }

  function setError(input, error, message) {
    if (!input || !error) return;
    const invalid = !!message;
    input.classList.toggle('invalid', invalid);
    input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    error.hidden = !invalid;
    error.textContent = invalid ? message : '';
    if (invalid) error.setAttribute('role', 'alert');
  }
  function clearError(input, error) { setError(input, error, ''); }
  function field(id) { return document.getElementById(id); }
  function errorField(id) { return document.getElementById(id); }

  function readAndValidate(focusFirst) {
    if (!elements) return null;
    const name = field('patientName').value.trim();
    const age = field('patientAge').value.trim();
    const phoneRaw = field('guardianPhone').value.trim();
    const chamberId = elements.chamber.value;
    const dateString = elements.date.value;
    const slot = elements.slot.value;
    const problem = field('problemText').value.trim();
    const date = parseDate(dateString);
    const today = localISODate(new Date());
    const slots = getSlots(chamberId, dateString);
    let firstInvalid = null;
    const check = (input, error, valid, message) => {
      setError(input, error, valid ? '' : message);
      if (!valid && !firstInvalid) firstInvalid = input;
      return valid;
    };
    let valid = true;
    valid = check(field('patientName'), errorField('err-name'), name.length >= 2 && name.length <= 80, tr('err_name')) && valid;
    valid = check(field('patientAge'), errorField('err-age'), age.length >= 1 && age.length <= 80, tr('err_age')) && valid;
    valid = check(field('guardianPhone'), errorField('err-phone'), isValidPhone(phoneRaw), tr('err_phone')) && valid;
    valid = check(elements.chamber, errorField('err-chamber'), !!chamber(chamberId), tr('err_chamber')) && valid;
    const dateValid = !!dateString && !Number.isNaN(date.getTime()) && dateString >= today && getSlots(chamberId, dateString).length > 0;
    valid = check(elements.date, errorField('err-date'), dateValid, !dateString || Number.isNaN(date.getTime()) || dateString < today ? tr('err_date') : tr('err_date_closed')) && valid;
    valid = check(elements.slot, errorField('err-slot'), !!slot && slots.includes(slot) && !elements.slot.disabled, tr('err_slot_invalid')) && valid;
    valid = check(field('problemText'), errorField('err-problem'), problem.length >= 3 && problem.length <= 300, tr('err_problem')) && valid;
    if (!valid) {
      if (focusFirst !== false && firstInvalid) firstInvalid.focus();
      if (global.toast) global.toast(tr('toast_fix'), true);
      return null;
    }
    return { name, age, phone: normalizePhone(phoneRaw), phoneDisplay: phoneRaw, chamberId, date: dateString, slot, problem };
  }

  function signature(request) {
    return JSON.stringify(request);
  }
  function buildMessage(request) {
    const item = chamber(request.chamberId);
    const chamberName = global.SDChamberUtils ? global.SDChamberUtils.text(item.name, language()) : item.name.bn;
    const [hour, minute] = request.slot.split(':').map(Number);
    return [
      tr('wa_greeting'), '',
      tr('wa_name') + ': ' + request.name,
      tr('wa_age') + ': ' + request.age,
      tr('wa_phone') + ': ' + request.phone,
      tr('wa_chamber') + ': ' + chamberName,
      tr('wa_date') + ': ' + dateLabel(request.date),
      tr('wa_time') + ': ' + formatTime(hour, minute),
      tr('wa_problem') + ': ' + request.problem,
      '', tr('wa_request_note')
    ].join('\n');
  }
  function buildWhatsAppUrl(request) {
    const item = chamber(request.chamberId);
    if (!item || !item.whatsapp) throw new Error('Unknown chamber');
    return 'https://wa.me/' + item.whatsapp + '?text=' + encodeURIComponent(buildMessage(request));
  }

  function updateBookingCall() {
    if (!elements) return;
    const call = $('#bookingCall');
    const item = chamber(elements.chamber.value);
    if (!call || !item) return;
    call.href = 'tel:' + item.phone;
    const label = call.querySelector('span');
    if (label) {
      const key = elements.chamber.value === 'med' ? 'call_med_short' : 'call_dl_short';
      label.textContent = tr(key);
      if (label.textContent === key && global.SDChamberUtils) {
        label.textContent = global.SDChamberUtils.text(item.shortName, language()) + ': ' + item.phoneDisplay;
      }
    }
  }
  function updateChamberDetails() {
    const preview = $('#chamberPreview');
    if (!preview || !elements) return;
    const item = chamber(elements.chamber.value);
    if (!item) return;
    const utils = global.SDChamberUtils;
    preview.setAttribute('data-chamber', item.id);

    const name = $('#chamberPreviewName');
    const hours = $('#chamberPreviewHours');
    if (name) name.textContent = utils ? utils.text(item.name, language()) : item.name.bn;
    if (hours) hours.textContent = utils ? utils.scheduleLines(item, language()).join('; ') : '';

    const call = $('#chamberPreviewCall');
    if (call) call.href = 'tel:' + item.phone;
    const phone = $('#chamberPreviewPhone');
    if (phone) phone.textContent = item.phoneDisplay;

    const whatsapp = $('#chamberPreviewWhatsapp');
    if (whatsapp) whatsapp.href = 'https://wa.me/' + item.whatsapp;
    const whatsappNumber = $('#chamberPreviewWhatsappNumber');
    if (whatsappNumber) whatsappNumber.textContent = item.phoneDisplay;
  }

  function renderChamberOptions() {
    if (!elements) return;
    const selected = elements.chamber.value || 'dl';
    elements.chamber.innerHTML = '';
    Object.values(chamberData()).forEach((item) => {
      const option = document.createElement('option');
      option.value = item.id;
      option.textContent = global.SDChamberUtils ? global.SDChamberUtils.text(item.name, language()) : item.name.bn;
      elements.chamber.appendChild(option);
    });
    elements.chamber.value = chamber(selected) ? selected : Object.keys(chamberData())[0];
  }
  function renderDateOptions() {
    if (!elements || !elements.quickDate) return;
    const select = elements.quickDate;
    const previous = elements.date.value;
    select.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = tr('quick_date_pick');
    select.appendChild(placeholder);
    const now = new Date();
    for (let offset = 0; offset < 28; offset += 1) {
      const date = new Date(now);
      date.setDate(date.getDate() + offset);
      const value = localISODate(date);
      const slots = getSlots(elements.chamber.value, value, now);
      const option = document.createElement('option');
      option.value = value;
      option.textContent = shortDateLabel(value) + (slots.length ? '' : ' — ' + tr('closed'));
      option.disabled = slots.length === 0;
      if (value === previous && !option.disabled) option.selected = true;
      select.appendChild(option);
    }
    select.value = previous && Array.from(select.options).some((option) => option.value === previous && !option.disabled) ? previous : '';
  }
  function syncQuickDate() {
    if (!elements || !elements.quickDate) return;
    const value = elements.date.value;
    const option = Array.from(elements.quickDate.options).find((item) => item.value === value && !item.disabled);
    elements.quickDate.value = option ? value : '';
  }
  function buildSlots() {
    if (!elements) return;
    const previous = elements.slot.value;
    const dateString = elements.date.value;
    const id = elements.chamber.value;
    elements.slot.innerHTML = '';
    elements.slot.removeAttribute('data-available');
    elements.slot.removeAttribute('data-slot-source');
    elements.slot.disabled = false;
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = dateString ? tr('slot_pick') : tr('slot_pick_date');
    elements.slot.appendChild(placeholder);
    if (elements.hint) { elements.hint.textContent = ''; elements.hint.classList.remove('warn'); }
    if (!dateString) return;
    const date = parseDate(dateString);
    const hours = !Number.isNaN(date.getTime()) ? hoursForDay(id, date.getDay()) : null;
    if (!hours) {
      elements.slot.disabled = true;
      if (elements.hint) { elements.hint.textContent = tr('err_date_closed'); elements.hint.classList.add('warn'); }
      return;
    }
    const slots = getSlots(id, dateString);
    slots.forEach((value) => {
      const [hour, minute] = value.split(':').map(Number);
      const option = document.createElement('option');
      option.value = value;
      option.textContent = formatTime(hour, minute);
      elements.slot.appendChild(option);
    });
    elements.slot.setAttribute('data-available', slots.join(','));
    elements.slot.setAttribute('data-slot-source', 'chamber-schedule');
    elements.slot.setAttribute('data-availability', 'unverified-request-times');
    if (slots.includes(previous)) elements.slot.value = previous;
    if (!slots.length) {
      elements.slot.disabled = true;
      if (elements.hint) { elements.hint.textContent = tr('slot_hint_none'); elements.hint.classList.add('warn'); }
      return;
    }
    if (elements.hint) {
      elements.hint.textContent = dayName(date) + ' · ' + global.SDChamberUtils.text(chamber(id).name, language()) + ' · ' + formatRange(hours) + ' — ' + tr('slot_availability_note');
    }
    syncQuickDate();
  }

  function resetReview() {
    pendingRequest = null;
    submissionLock = false;
    if (elements) {
      if (elements.review) elements.review.hidden = true;
      if (elements.confirm) { elements.confirm.disabled = false; elements.confirm.textContent = tr('review_open'); }
      if (elements.submit) elements.submit.disabled = false;
      if (elements.status) { elements.status.hidden = true; elements.status.classList.remove('error', 'warning'); }
    }
  }
  function invalidateReview() {
    resetReview();
  }
  function addReviewRow(list, label, value) {
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    list.append(term, description);
  }
  function renderReview(request) {
    if (!elements || !elements.reviewList) return;
    const item = chamber(request.chamberId);
    const list = elements.reviewList;
    list.innerHTML = '';
    addReviewRow(list, tr('wa_name'), request.name);
    addReviewRow(list, tr('wa_age'), request.age);
    addReviewRow(list, tr('wa_phone'), request.phone);
    addReviewRow(list, tr('wa_chamber'), global.SDChamberUtils.text(item.name, language()));
    addReviewRow(list, tr('wa_date'), dateLabel(request.date));
    const [hour, minute] = request.slot.split(':').map(Number);
    addReviewRow(list, tr('wa_time'), formatTime(hour, minute));
    addReviewRow(list, tr('wa_problem'), request.problem);
  }
  function showReview(request) {
    if (!elements || !elements.review || !elements.reviewList || !elements.confirm) return;
    pendingRequest = request;
    renderReview(request);
    elements.review.hidden = false;
    elements.confirm.disabled = false;
    elements.confirm.textContent = tr('review_open');
    if (elements.status) elements.status.hidden = true;
    const title = elements.review.querySelector('h3');
    if (title) { title.setAttribute('tabindex', '-1'); title.focus({ preventScroll: true }); }
    elements.review.scrollIntoView({ behavior: global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  }
  function showStatus(url, state) {
    const status = elements.status;
    if (!status) return;
    status.hidden = false;
    status.classList.remove('error', 'warning');
    if (state === 'error') status.classList.add('error');
    if (state === 'fallback') status.classList.add('warning');
    status.innerHTML = '';
    const strong = document.createElement('strong');
    strong.textContent = state === 'error' ? tr('booking_error') : state === 'fallback' ? tr('booking_fallback') : tr('booking_opened');
    const note = document.createElement('span');
    note.textContent = ' ' + tr('wa_request_note') + ' ';
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = tr('booking_open_whatsapp');
    status.append(strong, note);
    if (url) status.append(link);
  }
  function handleReview(event) {
    event.preventDefault();
    if (submissionLock) return;
    const request = readAndValidate(true);
    if (request) showReview(request);
  }
  function handleConfirm() {
    if (!pendingRequest || submissionLock || !elements) return;
    const current = readAndValidate(false);
    if (!current || signature(current) !== signature(pendingRequest)) {
      invalidateReview();
      if (elements.status) {
        elements.status.hidden = false;
        elements.status.classList.add('warning');
        elements.status.textContent = tr('booking_duplicate');
      }
      return;
    }
    submissionLock = true;
    elements.confirm.disabled = true;
    elements.submit.disabled = true;
    elements.confirm.textContent = tr('booking_opened');
    let url;
    try { url = buildWhatsAppUrl(pendingRequest); }
    catch (error) { showStatus('', 'error'); submissionLock = false; elements.confirm.disabled = false; elements.submit.disabled = false; return; }
    let opened = false;
    try {
      const popup = global.open(url, '_blank', 'noopener,noreferrer');
      opened = !!popup;
      if (popup) popup.opener = null;
    } catch (error) { opened = false; }
    showStatus(url, opened ? 'opened' : 'fallback');
  }
  function editReview() {
    resetReview();
    if (elements && field('patientName')) field('patientName').focus();
  }

  function bind() {
    if (!elements || bound) return;
    bound = true;
    elements.chamber.addEventListener('change', () => {
      invalidateReview();
      if (!getSlots(elements.chamber.value, elements.date.value).length) elements.date.value = firstAvailableDate(elements.chamber.value);
      renderDateOptions();
      buildSlots();
      updateBookingCall();
      updateChamberDetails();
      clearError(elements.date, errorField('err-date'));
      clearError(elements.slot, errorField('err-slot'));
    });
    elements.date.addEventListener('change', () => {
      invalidateReview();
      renderDateOptions();
      buildSlots();
      clearError(elements.date, errorField('err-date'));
      clearError(elements.slot, errorField('err-slot'));
    });
    if (elements.quickDate) elements.quickDate.addEventListener('change', () => {
      if (!elements.quickDate.value) return;
      elements.date.value = elements.quickDate.value;
      elements.date.dispatchEvent(new Event('change', { bubbles: true }));
    });
    elements.slot.addEventListener('change', () => { invalidateReview(); clearError(elements.slot, errorField('err-slot')); });
    $$('input, textarea, select', elements.form).forEach((input) => {
      input.addEventListener('input', () => {
        invalidateReview();
        const error = input.id === 'patientName' ? errorField('err-name') : input.id === 'patientAge' ? errorField('err-age') : input.id === 'guardianPhone' ? errorField('err-phone') : input.id === 'problemText' ? errorField('err-problem') : null;
        if (error) clearError(input, error);
      });
    });
    elements.form.addEventListener('submit', handleReview);
    if (elements.confirm) elements.confirm.addEventListener('click', handleConfirm);
    if (elements.edit) elements.edit.addEventListener('click', editReview);
  }

  function refresh() {
    if (!elements) return;
    const selected = elements.chamber.value;
    renderChamberOptions();
    elements.chamber.value = chamber(selected) ? selected : Object.keys(chamberData())[0];
    if (!getSlots(elements.chamber.value, elements.date.value).length) elements.date.value = firstAvailableDate(elements.chamber.value);
    renderDateOptions();
    buildSlots();
    updateBookingCall();
    updateChamberDetails();
  }
  function init() {
    const form = $('#bookingForm');
    if (!form || elements) return;
    elements = {
      form,
      chamber: $('#chamberSelect'), date: $('#visitDate'), slot: $('#slotSelect'), hint: $('#slotHint'),
      quickDate: $('#dateQuickSelect'), review: $('#bookingReview'), reviewList: $('#bookingReviewList'),
      confirm: $('#confirmWhatsApp'), edit: $('#editRequest'), submit: $('#bookingSubmit'), status: $('#bookingStatus')
    };
    if (!elements.chamber || !elements.date || !elements.slot || !elements.review || !elements.reviewList || !elements.confirm || !elements.edit || !elements.submit) { elements = null; return; }
    if (!global.SDChamberUtils || !global.SDUtils || !Object.keys(chamberData()).length) { elements = null; return; }
    const params = new URLSearchParams(global.location.search);
    const requestedChamber = params.get('chamber');
    if (requestedChamber && chamber(requestedChamber)) elements.chamber.value = requestedChamber;
    renderChamberOptions();
    const today = localISODate(new Date());
    elements.date.min = today;
    const requestedDate = params.get('date');
    elements.date.value = requestedDate && parseDate(requestedDate).getTime() && getSlots(elements.chamber.value, requestedDate).length ? requestedDate : firstAvailableDate(elements.chamber.value);
    renderDateOptions();
    buildSlots();
    updateBookingCall();
    updateChamberDetails();
    bind();
  }

  const api = { init, refresh, buildSlots, updateBookingCall, updateChamberDetails, getSlots, firstAvailableDate, buildMessage, buildWhatsAppUrl, normalizePhone, isValidPhone, parseDate, localISODate };
  global.SDBooking = api;
  init();
  document.addEventListener('sd:languagechange', () => { invalidateReview(); refresh(); });
})(typeof window !== 'undefined' ? window : globalThis);
