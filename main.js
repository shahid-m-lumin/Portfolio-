/* ============================================================
   MAIN.JS — Portfolio interactions
   ============================================================ */

// ─── THEME ──────────────────────────────────────────────────

const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

const savedTheme = localStorage.getItem('theme') ||
  (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ─── NAV SCROLL ─────────────────────────────────────────────

const navbar = document.getElementById('navbar');

const onScroll = () => {
  if (window.scrollY > 20) {
    navbar.classList.add('nav--scrolled');
  } else {
    navbar.classList.remove('nav--scrolled');
  }
  highlightNav();
};

window.addEventListener('scroll', onScroll, { passive: true });

// ─── ACTIVE NAV LINK ────────────────────────────────────────

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

function highlightNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top    = sec.offsetTop;
    const height = sec.offsetHeight;
    const id     = sec.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}

// ─── MOBILE NAV ─────────────────────────────────────────────

const navBurger = document.getElementById('navBurger');
const navLinksEl = document.getElementById('navLinks');

navBurger.addEventListener('click', () => {
  const isOpen = navLinksEl.classList.toggle('open');
  navBurger.classList.toggle('open', isOpen);
  navBurger.setAttribute('aria-expanded', isOpen);
});

// Close on link click
navLinksEl.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    navBurger.classList.remove('open');
  });
});

// ─── INTERSECTION OBSERVER — SCROLL REVEAL ──────────────────

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── SKILL CARDS OBSERVER ───────────────────────────────────

const cardObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        cardObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
);

document.querySelectorAll('.skill-card').forEach(card => cardObserver.observe(card));

// ─── ADD REVEAL CLASS TO SECTIONS ───────────────────────────

document.querySelectorAll('.section__header, .about__body, .contact__body').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ─── COPY EMAIL ─────────────────────────────────────────────

const copyBtn = document.getElementById('copyBtn');
const toast   = document.getElementById('toast');
let toastTimer;

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText('mhdshahimkl@gmail.com').then(() => {
    showToast('Email address copied!');
  }).catch(() => {
    // Fallback for older browsers
    const ta = document.createElement('textarea');
    ta.value = 'mhdshahimkl@gmail.com';
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('Email address copied!');
  });
});

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ─── FOOTER YEAR ────────────────────────────────────────────

document.getElementById('year').textContent = new Date().getFullYear();

// ─── SMOOTH SCROLL FOR ANCHOR LINKS ─────────────────────────

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
