/**
 * DevChino — Main JavaScript
 * Handles all interactivity: navbar, FAQ, form, animations, mobile menu
 */

/* ─── UTILS ─── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ─── NAVBAR SCROLL ─── */
function initNavbar() {
  const navbar = $('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ─── MOBILE MENU ─── */
function initMobileMenu() {
  const hamburger = $('.hamburger');
  const mobileNav = $('.mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    const isOpen = mobileNav.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    // Animate lines
    const spans = $$('span', hamburger);
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => (s.style.transform = '', s.style.opacity = ''));
    }
  });

  // Close on link click
  $$('a', mobileNav).forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      const spans = $$('span', hamburger);
      spans.forEach(s => (s.style.transform = '', s.style.opacity = ''));
    });
  });
}

/* ─── FAQ ACCORDION ─── */
function initFAQ() {
  $$('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      $$('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ─── PRIORITY SELECTOR ─── */
function initPriority() {
  const dots = $$('.priority-dot');
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      dots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });
}

/* ─── TICKET FORM ─── */
function initTicketForm() {
  const form = $('#ticketForm');
  const overlay = $('#modalOverlay');
  const closeBtn = $('#modalClose');
  const ticketRef = $('#ticketRef');

  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Generate ticket ID
    const prefix = 'DC';
    const year = new Date().getFullYear();
    const rand = Math.floor(1000 + Math.random() * 9000);
    const id = `${prefix}-${year}-${rand}`;

    if (ticketRef) ticketRef.textContent = id;
    if (overlay) overlay.classList.add('active');

    form.reset();

    // Reset priority to default
    $$('.priority-dot').forEach(d => d.classList.remove('active'));
    const firstDot = $('.priority-dot.low');
    if (firstDot) firstDot.classList.add('active');
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
  }
  if (overlay) {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('active');
    });
  }

  // Escape key closes modal
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay) overlay.classList.remove('active');
  });
}

/* ─── SCROLL ANIMATIONS ─── */
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  $$('.fade-up, .fade-in').forEach((el, i) => {
    el.dataset.delay = el.dataset.delay || i * 60;
    observer.observe(el);
  });
}

/* ─── ANIMATED COUNTERS ─── */
function animateCounter(el, target, duration = 1200) {
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); // cubic ease-out
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function initCounters() {
  const statsBar = $('.stats-bar');
  if (!statsBar) return;

  const counters = [
    { id: 'cnt-satisfaction', target: 99, suffix: '%' },
    { id: 'cnt-tickets',      target: 15, suffix: 'k+' },
  ];

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(({ id, target, suffix }) => {
          const el = document.getElementById(id);
          if (el) {
            const parent = el.parentElement;
            animateCounter(el, target);
          }
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  observer.observe(statsBar);
}

/* ─── SMOOTH SCROLL ─── */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initFAQ();
  initPriority();
  initTicketForm();
  initScrollAnimations();
  initCounters();
  initSmoothScroll();

  console.log('%cDevChino Support — v1.0.0', 'color:#00bfff;font-family:monospace;font-weight:bold;font-size:14px;');
});
