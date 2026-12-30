/* ============================================================
   Premium 3D Visual System — Lightweight & Professional
   Dr. Saikat Das | Pediatric Healthcare
   ============================================================ */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var IMAGES = {
    stethoscope: 'assets/images/3d/medical/stethoscope.png',
    cross: 'assets/images/3d/medical/medical-cross.png',
    heart: 'assets/images/3d/medical/medical-heart.png',
    shield: 'assets/images/3d/medical/medical-shield.png',
    spheres: 'assets/images/3d/decorative/floating-spheres.png',
    babyCare: 'assets/images/3d/babies/baby-care.png',
  };

  function img(src, w, h) {
    return '<img src="' + src + '" alt="" loading="lazy" width="' + w + '" height="' + h + '">';
  }

  /* ---------- Hero ---------- */
  function injectHero() {
    var hero = document.querySelector('.sd-hero');
    if (!hero || hero.querySelector('.sd-hero-3d-canvas')) return;

    var c = document.createElement('div');
    c.className = 'sd-hero-3d-canvas';
    c.setAttribute('aria-hidden', 'true');

    var f = prefersReducedMotion ? '' : 'sd3d-float';
    var fa = prefersReducedMotion ? '' : 'sd3d-float-alt';

    c.innerHTML = [
      '<div class="sd-3d-img sd-hero-stethoscope ' + f + ' sd3d-delay-1">' + img(IMAGES.stethoscope, 120, 120) + '</div>',
      '<div class="sd-3d-img sd-hero-cross ' + fa + ' sd3d-delay-2">' + img(IMAGES.cross, 50, 50) + '</div>',
      '<div class="sd-3d-img sd-hero-heart ' + f + ' sd3d-delay-3">' + img(IMAGES.heart, 60, 60) + '</div>',
      '<div class="sd-3d-img sd-hero-sphere-1 ' + fa + ' sd3d-delay-4">' + img(IMAGES.spheres, 35, 35) + '</div>',
      '<div class="sd-3d-img sd-hero-sphere-2 ' + f + ' sd3d-delay-5">' + img(IMAGES.spheres, 28, 28) + '</div>',
      '<div class="sd-3d-img sd-hero-baby-care ' + fa + ' sd3d-delay-2">' + img(IMAGES.babyCare, 90, 90) + '</div>'
    ].join('');

    hero.insertBefore(c, hero.firstChild);
  }

  /* ---------- Service Cards ---------- */
  function injectCards() {
    var map = {
      0: IMAGES.babyCare,
      1: 'assets/images/3d/medical/thermometer.png',
      2: 'assets/images/3d/medical/capsule.png',
      3: IMAGES.cross,
      4: 'assets/images/3d/nutrition/healthy-food.png',
      5: 'assets/images/3d/babies/vaccination.png',
    };

    document.querySelectorAll('.sd-service-card').forEach(function (card, i) {
      if (card.querySelector('.sd-card-3d-canvas') || !map[i]) return;
      var c = document.createElement('div');
      c.className = 'sd-card-3d-canvas';
      c.setAttribute('aria-hidden', 'true');
      c.innerHTML = img(map[i], 70, 70);
      card.appendChild(c);
    });
  }

  /* ---------- Profile ---------- */
  function injectProfile() {
    var el = document.getElementById('profile');
    if (!el || el.querySelector('.sd-profile-3d')) return;
    var c = document.createElement('div');
    c.className = 'sd-profile-3d sd3d-reveal';
    c.setAttribute('aria-hidden', 'true');
    var cls = prefersReducedMotion ? '' : 'sd3d-float-alt';
    c.innerHTML = '<div class="sd-3d-img sd-profile-cross ' + cls + '">' + img(IMAGES.cross, 45, 45) + '</div>';
    el.style.position = 'relative';
    el.insertBefore(c, el.firstChild);
  }

  /* ---------- Chambers ---------- */
  function injectChambers() {
    var el = document.getElementById('chambers');
    if (!el || el.querySelector('.sd-chambers-3d')) return;
    var c = document.createElement('div');
    c.className = 'sd-chambers-3d sd3d-reveal';
    c.setAttribute('aria-hidden', 'true');
    c.innerHTML = '<div class="sd-3d-img sd-chambers-shield">' + img(IMAGES.shield, 55, 55) + '</div>';
    el.style.position = 'relative';
    el.insertBefore(c, el.firstChild);
  }

  /* ---------- Booking ---------- */
  function injectBooking() {
    var el = document.getElementById('booking');
    if (!el || el.querySelector('.sd-booking-3d')) return;
    var c = document.createElement('div');
    c.className = 'sd-booking-3d sd3d-reveal';
    c.setAttribute('aria-hidden', 'true');
    c.innerHTML = '<div class="sd-3d-img sd-booking-shield">' + img(IMAGES.shield, 65, 65) + '</div>';
    el.style.position = 'relative';
    el.insertBefore(c, el.firstChild);
  }

  /* ---------- Footer ---------- */
  function injectFooter() {
    var el = document.querySelector('.sd-footer');
    if (!el || el.querySelector('.sd-footer-3d')) return;
    var c = document.createElement('div');
    c.className = 'sd-footer-3d';
    c.setAttribute('aria-hidden', 'true');
    c.innerHTML = '<div class="sd-3d-img sd-footer-cross">' + img(IMAGES.cross, 35, 35) + '</div>';
    el.style.position = 'relative';
    el.insertBefore(c, el.firstChild);
  }

  /* ---------- Scroll Reveal ---------- */
  function initReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.sd3d-reveal').forEach(function (e) { e.classList.add('sd3d-visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('sd3d-visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.sd3d-reveal').forEach(function (e) { obs.observe(e); });
  }

  /* ---------- Init ---------- */
  function init() {
    injectHero();
    injectCards();
    injectProfile();
    injectChambers();
    injectBooking();
    injectFooter();
    initReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
