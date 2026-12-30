/* ============================================================
   Premium 3D Visual System — Lightweight & Professional
   Dr. Saikat Das | Pediatric Healthcare
   ============================================================
   No WebGL. No heavy libraries. Just elegant CSS animations
   with beautiful PNG illustrations.
   ============================================================ */

(function () {
  'use strict';

  // Check for reduced motion preference
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Image Path Configuration ---------- */
  var IMAGES = {
    stethoscope: 'assets/images/3d/medical/stethoscope.png',
    cross: 'assets/images/3d/medical/medical-cross.png',
    heart: 'assets/images/3d/medical/medical-heart.png',
    shield: 'assets/images/3d/medical/medical-shield.png',
    spheres: 'assets/images/3d/decorative/floating-spheres.png',
    babyCare: 'assets/images/3d/babies/baby-care.png',
  };

  /* ---------- Helper: Create 3D Image Element ---------- */
  function create3DImage(src, className, animationClass) {
    var div = document.createElement('div');
    div.className = 'sd-3d-img ' + className;
    if (animationClass) div.classList.add(animationClass);
    div.setAttribute('aria-hidden', 'true');

    var img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';

    div.appendChild(img);
    return div;
  }

  /* ---------- Inject Hero 3D Elements ---------- */
  function injectHero3D() {
    var hero = document.querySelector('.sd-hero');
    if (!hero || hero.querySelector('.sd-hero-3d-canvas')) return;

    var container = document.createElement('div');
    container.className = 'sd-hero-3d-canvas';
    container.setAttribute('aria-hidden', 'true');

    // Only add animations if user doesn't prefer reduced motion
    var animClass = prefersReducedMotion ? '' : 'sd3d-float-slow';
    var animClassGentle = prefersReducedMotion ? '' : 'sd3d-float-gentle';
    var animClassHorizontal = prefersReducedMotion ? '' : 'sd3d-float-horizontal';
    var animClassHeartbeat = prefersReducedMotion ? '' : 'sd3d-heartbeat';

    container.innerHTML = [
      '<div class="sd-3d-img sd-hero-stethoscope ' + animClass + ' sd3d-delay-1">' +
        '<img src="' + IMAGES.stethoscope + '" alt="" loading="eager" width="160" height="160">' +
      '</div>',
      '<div class="sd-3d-img sd-hero-cross ' + animClassGentle + ' sd3d-delay-2">' +
        '<img src="' + IMAGES.cross + '" alt="" loading="eager" width="70" height="70">' +
      '</div>',
      '<div class="sd-3d-img sd-hero-heart ' + animClassHeartbeat + '">' +
        '<img src="' + IMAGES.heart + '" alt="" loading="eager" width="80" height="80">' +
      '</div>',
      '<div class="sd-3d-img sd-hero-sphere-1 ' + animClassHorizontal + ' sd3d-delay-3">' +
        '<img src="' + IMAGES.spheres + '" alt="" loading="lazy" width="50" height="50">' +
      '</div>',
      '<div class="sd-3d-img sd-hero-sphere-2 ' + animClassGentle + ' sd3d-delay-4">' +
        '<img src="' + IMAGES.spheres + '" alt="" loading="lazy" width="40" height="40">' +
      '</div>',
      '<div class="sd-3d-img sd-hero-baby-care ' + animClassGentle + ' sd3d-delay-5">' +
        '<img src="' + IMAGES.babyCare + '" alt="" loading="lazy" width="120" height="120">' +
      '</div>'
    ].join('');

    hero.insertBefore(container, hero.firstChild);
  }

  /* ---------- Inject Service Card 3D Elements ---------- */
  function injectServiceCard3D() {
    var cardMap = {
      0: IMAGES.babyCare,
      1: 'assets/images/3d/medical/thermometer.png',
      2: 'assets/images/3d/medical/capsule.png',
      3: IMAGES.cross,
      4: 'assets/images/3d/nutrition/healthy-food.png',
      5: 'assets/images/3d/babies/vaccination.png',
    };

    var cards = document.querySelectorAll('.sd-service-card');
    cards.forEach(function (card, index) {
      if (card.querySelector('.sd-card-3d-canvas')) return;
      var src = cardMap[index];
      if (!src) return;

      var canvas = document.createElement('div');
      canvas.className = 'sd-card-3d-canvas';
      canvas.setAttribute('aria-hidden', 'true');

      var img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.loading = 'lazy';

      canvas.appendChild(img);
      card.appendChild(canvas);
    });
  }

  /* ---------- Inject Profile Section 3D ---------- */
  function injectProfile3D() {
    var profile = document.getElementById('profile');
    if (!profile || profile.querySelector('.sd-profile-3d')) return;

    var container = document.createElement('div');
    container.className = 'sd-profile-3d sd3d-reveal';
    container.setAttribute('aria-hidden', 'true');

    var animClass = prefersReducedMotion ? '' : 'sd3d-float-gentle';

    container.innerHTML = [
      '<div class="sd-3d-img sd-profile-cross ' + animClass + '">' +
        '<img src="' + IMAGES.cross + '" alt="" loading="lazy" width="60" height="60">' +
      '</div>'
    ].join('');

    profile.style.position = 'relative';
    profile.insertBefore(container, profile.firstChild);
  }

  /* ---------- Inject Chambers Section 3D ---------- */
  function injectChambers3D() {
    var chambers = document.getElementById('chambers');
    if (!chambers || chambers.querySelector('.sd-chambers-3d')) return;

    var container = document.createElement('div');
    container.className = 'sd-chambers-3d sd3d-reveal';
    container.setAttribute('aria-hidden', 'true');

    container.innerHTML = [
      '<div class="sd-3d-img sd-chambers-shield">' +
        '<img src="' + IMAGES.shield + '" alt="" loading="lazy" width="70" height="70">' +
      '</div>'
    ].join('');

    chambers.style.position = 'relative';
    chambers.insertBefore(container, chambers.firstChild);
  }

  /* ---------- Inject Booking Section 3D ---------- */
  function injectBooking3D() {
    var booking = document.getElementById('booking');
    if (!booking || booking.querySelector('.sd-booking-3d')) return;

    var container = document.createElement('div');
    container.className = 'sd-booking-3d sd3d-reveal';
    container.setAttribute('aria-hidden', 'true');

    container.innerHTML = [
      '<div class="sd-3d-img sd-booking-shield">' +
        '<img src="' + IMAGES.shield + '" alt="" loading="lazy" width="80" height="80">' +
      '</div>'
    ].join('');

    booking.style.position = 'relative';
    booking.insertBefore(container, booking.firstChild);
  }

  /* ---------- Inject Footer 3D ---------- */
  function injectFooter3D() {
    var footer = document.querySelector('.sd-footer');
    if (!footer || footer.querySelector('.sd-footer-3d')) return;

    var container = document.createElement('div');
    container.className = 'sd-footer-3d';
    container.setAttribute('aria-hidden', 'true');

    container.innerHTML = [
      '<div class="sd-3d-img sd-footer-cross">' +
        '<img src="' + IMAGES.cross + '" alt="" loading="lazy" width="40" height="40">' +
      '</div>'
    ].join('');

    footer.style.position = 'relative';
    footer.insertBefore(container, footer.firstChild);
  }

  /* ---------- Scroll Reveal with IntersectionObserver ---------- */
  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.sd3d-reveal').forEach(function (el) {
        el.classList.add('sd3d-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('sd3d-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.sd3d-reveal').forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Initialize Everything ---------- */
  function init() {
    injectHero3D();
    injectServiceCard3D();
    injectProfile3D();
    injectChambers3D();
    injectBooking3D();
    injectFooter3D();
    initScrollReveal();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
