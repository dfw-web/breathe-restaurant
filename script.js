// ===== BREATHE RESTAURANT & LOUNGE =====

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Floating particles
function createParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (Math.random() * 8 + 6) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
    p.style.opacity = Math.random() * 0.6;
    container.appendChild(p);
  }
}
createParticles();

// Scroll reveal
const reveals = document.querySelectorAll('section > .container, .hero-content');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.menu-card, .review-card, .feature-item, .lounge-feat, .gallery-item').forEach((el, i) => {
        el.style.transitionDelay = (i * 0.08) + 's';
        el.classList.add('visible');
      });
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
  const items = section.querySelectorAll('.menu-card, .review-card, .feature-item, .gallery-item, .lounge-feat');
  items.forEach(item => item.classList.add('reveal'));
  observer.observe(section);
});

// Menu tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const menuCards = document.querySelectorAll('.menu-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    menuCards.forEach(card => {
      if (tab === 'drinks' && card.dataset.category === 'drinks') {
        card.classList.remove('hidden');
      } else if (tab === 'food' && card.dataset.category === 'food') {
        card.classList.remove('hidden');
      } else if (tab === 'all') {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Init: show only drinks
menuCards.forEach(card => {
  if (card.dataset.category !== 'drinks') card.classList.add('hidden');
});

// Reservation form
const form = document.getElementById('reservationForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('.btn-primary');
  btn.textContent = '✅ Reservation Confirmed!';
  btn.style.background = '#27AE60';
  btn.style.borderColor = '#27AE60';
  setTimeout(() => {
    btn.textContent = 'Confirm Reservation';
    btn.style.background = '';
    btn.style.borderColor = '';
    form.reset();
  }, 4000);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const pos = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (pos >= top && pos < bottom) link.style.color = '#C9A84C';
      else link.style.color = '';
    }
  });
});
