// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const body   = document.body;

toggle?.addEventListener('click', () => {
  const isOpen = body.classList.toggle('nav-open');
  toggle.setAttribute('aria-expanded', isOpen);
  toggle.querySelector('i').className = isOpen
    ? 'fa-solid fa-xmark'
    : 'fa-solid fa-bars';
});

// Close nav on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    body.classList.remove('nav-open');
    toggle?.setAttribute('aria-expanded', 'false');
    if (toggle) toggle.querySelector('i').className = 'fa-solid fa-bars';
  });
});

// Active nav highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      active?.classList.add('active');
    }
  });
}, { threshold: 0.45 });

sections.forEach(s => activeObserver.observe(s));

// Fade-in animations on scroll using Intersection Observer
const animationElements = document.querySelectorAll('.fade-in-element');

const animationObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('appear');
      // Unobserve once animated to make it permanent and smooth
      animationObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px' // triggers slightly before entering the viewport fully
});

animationElements.forEach(el => animationObserver.observe(el));
