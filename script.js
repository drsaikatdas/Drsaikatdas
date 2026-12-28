// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Appointment form -> WhatsApp message to the chamber
const bookingForm = document.getElementById('bookingForm');
const CHAMBER_WHATSAPP = {
  'Doctors Lab Sunamganj': '8801791526158',
  'Medico Digital Diagnostic, Jamalganj': '8801741852610'
};
if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('patientName').value.trim();
    const age = document.getElementById('patientAge').value.trim();
    const chamber = document.getElementById('chamberSelect').value;
    const problem = document.getElementById('problemText').value.trim();
    const phone = document.getElementById('guardianPhone').value.trim();

    const lines = [
      'আসসালামু আলাইকুম, ডাঃ সৈকত দাসের চেম্বারে সিরিয়াল নিতে চাই।',
      '',
      'রোগীর নাম: ' + name,
      'শিশুর বয়স: ' + age,
      'চেম্বার: ' + chamber
    ];
    if (problem) lines.push('সমস্যা: ' + problem);
    if (phone) lines.push('যোগাযোগের নম্বর: ' + phone);

    const number = CHAMBER_WHATSAPP[chamber] || CHAMBER_WHATSAPP['Doctors Lab Sunamganj'];
    const url = 'https://wa.me/' + number + '?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
  });
}
