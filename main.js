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

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      active?.classList.add('active');
    }
  });
}, { threshold: 0.45 });

sections.forEach(s => observer.observe(s));
