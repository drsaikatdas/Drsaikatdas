/* ============================================================
   3D Visual Engine — Dr. Saikat Das Pediatric Healthcare
   Handles parallax, scroll reveal, lazy loading, and
   responsive behavior for 3D medical illustrations.
   ============================================================ */

(function () {
  'use strict';

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // === Parallax Mouse Effect ===
  function initParallax() {
    if (prefersReducedMotion || !isDesktop) return;

    const heroSection = document.querySelector('.sd-hero');
    if (!heroSection) return;

    const parallaxItems = heroSection.querySelectorAll('.sd-hero-3d-item');
    if (!parallaxItems.length) return;

    heroSection.classList.add('sd-parallax-enabled');

    let ticking = false;
    let mouseX = 0;
    let mouseY = 0;

    heroSection.addEventListener('mousemove', function (e) {
      const rect = heroSection.getBoundingClientRect();
      // Normalize to -1 to 1 range
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    });

    heroSection.addEventListener('mouseleave', function () {
      mouseX = 0;
      mouseY = 0;
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    });

    function updateParallax() {
      parallaxItems.forEach(function (item) {
        const depth = parseFloat(item.dataset.parallaxDepth) || 1;
        const maxShift = 15 * depth; // pixels
        const x = mouseX * maxShift;
        const y = mouseY * maxShift;
        item.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0)';
      });
      ticking = false;
    }
  }

  // === Scroll Reveal with Intersection Observer ===
  function initScrollReveal() {
    if (prefersReducedMotion) {
      // If reduced motion, just make everything visible
      document.querySelectorAll('.sd-3d-reveal').forEach(function (el) {
        el.classList.add('sd-3d-visible');
      });
      return;
    }

    if (!('IntersectionObserver' in window)) {
      // Fallback: just show everything
      document.querySelectorAll('.sd-3d-reveal').forEach(function (el) {
        el.classList.add('sd-3d-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('sd-3d-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.sd-3d-reveal').forEach(function (el) {
      observer.observe(el);
    });
  }

  // === Lazy Load 3D Images ===
  function initLazyLoad() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: load everything immediately
      document.querySelectorAll('.sd-3d-lazy').forEach(function (img) {
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
      });
      return;
    }

    const imageObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            img.addEventListener('load', function () {
              img.classList.remove('sd-3d-loading');
              img.classList.add('sd-3d-loaded');
            });
          }
          imageObserver.unobserve(img);
        }
      });
    }, {
      rootMargin: '200px 0px' // Start loading 200px before visible
    });

    document.querySelectorAll('.sd-3d-lazy').forEach(function (img) {
      imageObserver.observe(img);
    });
  }

  // === Pause Animations When Off Screen ===
  function initVisibilityOptimization() {
    if (!('IntersectionObserver' in window)) return;

    const animatedElements = document.querySelectorAll(
      '.sd-float-slow, .sd-float-gentle, .sd-float-horizontal, .sd-rotate-slow, .sd-pulse-subtle, .sd-heartbeat'
    );

    if (!animatedElements.length) return;

    const visObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
        } else {
          entry.target.style.animationPlayState = 'paused';
        }
      });
    }, {
      threshold: 0
    });

    animatedElements.forEach(function (el) {
      visObserver.observe(el);
    });
  }

  // === Inject 3D Elements into Sections ===
  function injectHero3DElements() {
    var hero = document.querySelector('.sd-hero');
    if (!hero || hero.querySelector('.sd-hero-3d-composition')) return;

    var composition = document.createElement('div');
    composition.className = 'sd-hero-3d-composition';
    composition.setAttribute('aria-hidden', 'true');

    composition.innerHTML = [
      // Stethoscope
      '<div class="sd-hero-3d-item sd-hero-stethoscope sd-float-slow" data-parallax-depth="1.5">' +
        '<img src="assets/images/3d/medical/stethoscope.png" alt="" loading="eager" width="180" height="180">' +
      '</div>',
      // Medical cross
      '<div class="sd-hero-3d-item sd-hero-cross sd-float-gentle sd-float-delay-2" data-parallax-depth="2">' +
        '<img src="assets/images/3d/medical/medical-cross.png" alt="" loading="eager" width="80" height="80">' +
      '</div>',
      // Medical heart
      '<div class="sd-hero-3d-item sd-hero-heart sd-heartbeat" data-parallax-depth="1.2">' +
        '<img src="assets/images/3d/medical/medical-heart.png" alt="" loading="eager" width="90" height="90">' +
      '</div>',
      // Decorative spheres
      '<div class="sd-hero-3d-item sd-hero-sphere-1 sd-float-horizontal sd-float-delay-1" data-parallax-depth="0.8">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/decorative/floating-spheres.png" alt="" loading="lazy" width="60" height="60">' +
      '</div>',
      '<div class="sd-hero-3d-item sd-hero-sphere-2 sd-float-gentle sd-float-delay-3" data-parallax-depth="0.6">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/decorative/floating-spheres.png" alt="" loading="lazy" width="45" height="45">' +
      '</div>',
      '<div class="sd-hero-3d-item sd-hero-sphere-3 sd-pulse-subtle sd-float-delay-4" data-parallax-depth="0.5">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/decorative/medical-floating.png" alt="" loading="lazy" width="35" height="35">' +
      '</div>',
      // Abstract shapes
      '<div class="sd-hero-3d-item sd-hero-shape-1 sd-float-slow sd-float-delay-2" data-parallax-depth="0.7">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/decorative/abstract-shapes.png" alt="" loading="lazy" width="70" height="70">' +
      '</div>',
      '<div class="sd-hero-3d-item sd-hero-shape-2 sd-float-horizontal sd-float-delay-1" data-parallax-depth="0.4">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/decorative/abstract-shapes.png" alt="" loading="lazy" width="50" height="50">' +
      '</div>'
    ].join('');

    hero.insertBefore(composition, hero.firstChild);
  }

  function injectProfile3DElements() {
    var profileSection = document.getElementById('profile');
    if (!profileSection || profileSection.querySelector('.sd-profile-3d-elements')) return;

    var container = document.createElement('div');
    container.className = 'sd-profile-3d-elements sd-3d-reveal';
    container.setAttribute('aria-hidden', 'true');

    container.innerHTML = [
      '<div class="sd-hero-3d-item sd-profile-cross sd-float-gentle">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/medical/medical-cross.png" alt="" loading="lazy" width="65" height="65">' +
      '</div>',
      '<div class="sd-hero-3d-item sd-profile-stethoscope sd-float-slow sd-float-delay-2">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/medical/stethoscope.png" alt="" loading="lazy" width="120" height="120">' +
      '</div>',
      '<div class="sd-hero-3d-item sd-profile-sphere sd-pulse-subtle sd-float-delay-3">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/decorative/floating-spheres.png" alt="" loading="lazy" width="50" height="50">' +
      '</div>'
    ].join('');

    profileSection.insertBefore(container, profileSection.firstChild);
  }

  function injectService3DIllustrations() {
    var cards = document.querySelectorAll('.sd-service-card');
    if (!cards.length) return;

    // Map of service index to illustration
    var illustrations = {
      0: { src: 'assets/images/3d/babies/baby-care.png', alt: 'Newborn care' },
      1: { src: 'assets/images/3d/medical/thermometer.png', alt: 'Fever treatment' },
      2: { src: 'assets/images/3d/medical/capsule.png', alt: 'Medicine' },
      3: { src: 'assets/images/3d/medical/first-aid.png', alt: 'Digestive care' },
      4: { src: 'assets/images/3d/nutrition/healthy-food.png', alt: 'Child nutrition' },
      5: { src: 'assets/images/3d/babies/vaccination.png', alt: 'Vaccination' }
    };

    cards.forEach(function (card, index) {
      if (card.querySelector('.sd-service-3d-illustration')) return;
      var ill = illustrations[index];
      if (!ill) return;

      var div = document.createElement('div');
      div.className = 'sd-service-3d-illustration sd-3d-reveal';
      div.setAttribute('aria-hidden', 'true');
      div.innerHTML = '<img class="sd-3d-lazy" data-src="' + ill.src + '" alt="" loading="lazy" width="100" height="100">';
      card.appendChild(div);
    });
  }

  function injectChambers3DElements() {
    var chambersSection = document.getElementById('chambers');
    if (!chambersSection || chambersSection.querySelector('.sd-chambers-3d-bg')) return;

    var container = document.createElement('div');
    container.className = 'sd-chambers-3d-bg sd-3d-reveal';
    container.setAttribute('aria-hidden', 'true');

    container.innerHTML = [
      '<div class="sd-hero-3d-item sd-chambers-cross sd-float-gentle">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/medical/medical-cross.png" alt="" loading="lazy" width="55" height="55">' +
      '</div>',
      '<div class="sd-hero-3d-item sd-chambers-sphere sd-pulse-subtle sd-float-delay-2">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/decorative/floating-spheres.png" alt="" loading="lazy" width="70" height="70">' +
      '</div>'
    ].join('');

    chambersSection.insertBefore(container, chambersSection.firstChild);
  }

  function injectBooking3DElements() {
    var bookingSection = document.getElementById('booking');
    if (!bookingSection || bookingSection.querySelector('.sd-booking-3d-elements')) return;

    var container = document.createElement('div');
    container.className = 'sd-booking-3d-elements sd-3d-reveal';
    container.setAttribute('aria-hidden', 'true');

    container.innerHTML = [
      '<div class="sd-hero-3d-item sd-booking-shield sd-float-slow">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/medical/medical-shield.png" alt="" loading="lazy" width="80" height="80">' +
      '</div>',
      '<div class="sd-hero-3d-item sd-booking-cross sd-float-gentle sd-float-delay-3">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/medical/medical-cross.png" alt="" loading="lazy" width="50" height="50">' +
      '</div>'
    ].join('');

    bookingSection.insertBefore(container, bookingSection.firstChild);
  }

  function injectFooter3DElements() {
    var footer = document.querySelector('.sd-footer');
    if (!footer || footer.querySelector('.sd-footer-3d-elements')) return;

    var container = document.createElement('div');
    container.className = 'sd-footer-3d-elements sd-3d-reveal';
    container.setAttribute('aria-hidden', 'true');

    container.innerHTML = [
      '<div class="sd-hero-3d-item sd-footer-cross sd-float-gentle">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/medical/medical-cross.png" alt="" loading="lazy" width="40" height="40">' +
      '</div>',
      '<div class="sd-hero-3d-item sd-footer-sphere sd-pulse-subtle sd-float-delay-2">' +
        '<img class="sd-3d-lazy" data-src="assets/images/3d/decorative/floating-spheres.png" alt="" loading="lazy" width="35" height="35">' +
      '</div>'
    ].join('');

    footer.insertBefore(container, footer.firstChild);
  }

  // === Initialize Everything ===
  function init() {
    // Inject 3D elements into the DOM
    injectHero3DElements();
    injectProfile3DElements();
    injectService3DIllustrations();
    injectChambers3DElements();
    injectBooking3DElements();
    injectFooter3DElements();

    // Initialize interactive features
    initParallax();
    initScrollReveal();
    initLazyLoad();
    initVisibilityOptimization();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
