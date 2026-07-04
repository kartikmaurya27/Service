/* =============================================
   VARANASI AMBULANCE SERVICES — SCRIPT.JS
   ============================================= */

'use strict';

/* ---- Loader ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1600);
});

/* ---- Scroll Progress Bar ---- */
const progressBar = document.getElementById('scroll-progress');
function updateProgress() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
  if (progressBar) progressBar.style.width = progress + '%';
}

/* ---- Navbar scroll behavior ---- */
const navbar = document.getElementById('navbar');
const emergencyBar = document.getElementById('emergency-bar');

function handleScroll() {
  updateProgress();

  if (navbar) {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Back to top visibility
  const backTop = document.getElementById('back-top');
  if (backTop) {
    if (window.scrollY > 400) backTop.classList.add('visible');
    else backTop.classList.remove('visible');
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

/* ---- Mobile Hamburger ---- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.textContent = open ? '✕' : '☰';
    document.body.style.overflow = open ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.textContent = '☰';
      document.body.style.overflow = '';
    });
  });
}

/* ---- Dark Mode Toggle ---- */
const darkToggle = document.getElementById('dark-toggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  if (darkToggle) darkToggle.textContent = dark ? '☀️' : '🌙';
  localStorage.setItem('vas-theme', dark ? 'dark' : 'light');
}

// Load saved or system preference
const savedTheme = localStorage.getItem('vas-theme');
if (savedTheme) {
  applyTheme(savedTheme === 'dark');
} else {
  applyTheme(prefersDark.matches);
}

if (darkToggle) {
  darkToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(!isDark);
  });
}

/* ---- Reveal on Scroll (IntersectionObserver) ---- */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = Array.from(entry.target.parentElement.children);
        const idx = siblings.indexOf(entry.target);
        const delay = Math.min(idx * 80, 400);
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));
} else {
  // Fallback: show all immediately
  revealEls.forEach(el => el.classList.add('revealed'));
}

/* ---- Animated Counters ---- */
const counters = document.querySelectorAll('.stat-num[data-target]');

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));
}

/* ---- FAQ Accordion ---- */
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq-q');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    // Close all
    faqItems.forEach(i => i.classList.remove('open'));
    // Toggle current
    if (!isOpen) item.classList.add('open');
  });
});

/* ---- Button Ripple Effect ---- */
document.querySelectorAll('.btn, .fleet-btn, .nav-cta, .float-btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
    `;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

/* ---- Emergency Form ---- */
const emergencyForm = document.getElementById('emergency-form');
const formSuccess = document.getElementById('form-success');

if (emergencyForm) {
  emergencyForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const btn = this.querySelector('.form-submit');
    const origText = btn.innerHTML;
    btn.innerHTML = '⏳ Sending...';
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
      emergencyForm.style.display = 'none';
      if (formSuccess) formSuccess.style.display = 'block';

      // Auto-reset after 10s
      setTimeout(() => {
        emergencyForm.reset();
        emergencyForm.style.display = 'block';
        if (formSuccess) formSuccess.style.display = 'none';
        btn.innerHTML = origText;
        btn.disabled = false;
      }, 10000);
    }, 1200);
  });
}

/* ---- Active Nav Link Highlight ---- */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function highlightNav() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  navAnchors.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = navbar.classList.contains('scrolled') ? 'var(--primary)' : 'var(--secondary)';
    }
  });
}

window.addEventListener('scroll', highlightNav, { passive: true });

/* ---- Smooth Scroll for Anchors ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---- Newsletter Form ---- */
const newsletterBtn = document.querySelector('.footer-newsletter button');
const newsletterInput = document.querySelector('.footer-newsletter input');

if (newsletterBtn && newsletterInput) {
  newsletterBtn.addEventListener('click', () => {
    const email = newsletterInput.value.trim();
    if (!email || !email.includes('@')) {
      newsletterInput.style.borderColor = 'var(--emergency)';
      setTimeout(() => { newsletterInput.style.borderColor = ''; }, 2000);
      return;
    }
    newsletterBtn.textContent = '✓ Done!';
    newsletterInput.value = '';
    setTimeout(() => { newsletterBtn.textContent = 'Subscribe'; }, 3000);
  });
}

/* ---- Floating ambulance icon animation on hero ---- */
const heroIcon = document.querySelector('.loader-icon');

/* ---- Keyboard Accessibility ---- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Close mobile nav
    if (navLinks && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.textContent = '☰';
      document.body.style.overflow = '';
    }
    // Close FAQs
    faqItems.forEach(i => i.classList.remove('open'));
  }
});

/* ---- Fleet card hover sound feedback (visual only) ---- */
document.querySelectorAll('.fleet-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.borderColor = 'var(--secondary)';
  });
  card.addEventListener('mouseleave', function () {
    this.style.borderColor = '';
  });
});

/* ---- Coverage card hover ---- */
document.querySelectorAll('.cov-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    const span = this.querySelector('span');
    if (span) span.style.transform = 'scale(1.2)';
    if (span) span.style.transition = 'transform 0.3s';
  });
  card.addEventListener('mouseleave', function () {
    const span = this.querySelector('span');
    if (span) span.style.transform = '';
  });
});

/* ---- Performance: Lazy load iframes ---- */
const maps = document.querySelectorAll('iframe[loading="lazy"]');
if ('IntersectionObserver' in window) {
  const mapObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const iframe = entry.target;
        const src = iframe.getAttribute('src');
        if (src) iframe.src = src;
        mapObserver.unobserve(iframe);
      }
    });
  }, { rootMargin: '200px' });
  maps.forEach(m => mapObserver.observe(m));
}

/* ---- Init log ---- */
console.log('%c🚑 Varanasi Ambulance Services', 'font-size:16px;font-weight:bold;color:#0066CC');
console.log('%cEmergency: +91-9999-999-999 | Available 24×7', 'color:#E53935;font-weight:bold');
