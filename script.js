/* =============================================
   script.js — Global Portfolio Logic
   Runs on every page
   ============================================= */

// ── Custom Cursor ─────────────────────────────
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursor-trail');

if (cursor && window.matchMedia('(pointer: fine)').matches) {
  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
    setTimeout(() => {
      if (cursorTrail) {
        cursorTrail.style.left = mx + 'px';
        cursorTrail.style.top  = my + 'px';
      }
    }, 80);
  });

  document.querySelectorAll('a, button, .proj-card, .feat-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '24px';
      cursor.style.height = '24px';
      cursor.style.background = 'var(--violet)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '12px';
      cursor.style.height = '12px';
      cursor.style.background = 'var(--p1)';
    });
  });
}

// ── Navbar: scroll class + hamburger ──────────
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
});

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });
}

// ── Dark / Light Mode ─────────────────────────
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  const icon = document.querySelector('.theme-icon');
  if (icon) icon.textContent = isDark ? '☀️' : '🌙';
}

applyTheme(localStorage.getItem('theme') === 'dark');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark-mode');
    applyTheme(dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  });
}

// ── Scroll Reveal ─────────────────────────────
const revealSelectors = '.reveal, .reveal-left, .reveal-right';

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(revealSelectors).forEach(el => {
  revealObserver.observe(el);
});

// ── Skill Bar Animation ───────────────────────
const skillBars = document.querySelectorAll('.sbi-fill, .skill-bar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const w = e.target.dataset.width;
      if (w) e.target.style.width = w + '%';
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(b => barObserver.observe(b));

// ── Contact Form Validation ───────────────────
const form       = document.getElementById('contact-form');
const nameInput  = document.getElementById('name');
const emailInput = document.getElementById('email');
const msgInput   = document.getElementById('message');
const nameError  = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const msgError   = document.getElementById('message-error');
const successMsg = document.getElementById('success-msg');

function showErr(input, el, msg) {
  if (!el) return;
  el.textContent = msg;
  input.classList.add('invalid');
}
function clearErr(input, el) {
  if (!el) return;
  el.textContent = '';
  input.classList.remove('invalid');
}
function validEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

if (nameInput)  nameInput.addEventListener('input',  () => clearErr(nameInput, nameError));
if (emailInput) emailInput.addEventListener('input', () => clearErr(emailInput, emailError));
if (msgInput)   msgInput.addEventListener('input',   () => clearErr(msgInput, msgError));

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (successMsg) successMsg.textContent = '';
    let hasErrors = false;

    const nv = nameInput?.value.trim();
    const ev = emailInput?.value.trim();
    const mv = msgInput?.value.trim();

    if (!nv)             { showErr(nameInput, nameError, 'Name is required.'); hasErrors = true; }
    else clearErr(nameInput, nameError);

    if (!ev)             { showErr(emailInput, emailError, 'Email is required.'); hasErrors = true; }
    else if (!validEmail(ev)) { showErr(emailInput, emailError, 'Enter a valid email address.'); hasErrors = true; }
    else clearErr(emailInput, emailError);

    if (!mv)             { showErr(msgInput, msgError, 'Message cannot be empty.'); hasErrors = true; }
    else clearErr(msgInput, msgError);

    if (!hasErrors) {
      form.reset();
      if (successMsg) {
        successMsg.textContent = '✅ Message sent! I\'ll get back to you within 24 hours.';
        setTimeout(() => { successMsg.textContent = ''; }, 6000);
      }
    }
  });
}

// ── 3D Card Tilt (Projects) ───────────────────
document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) scale(1.01)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .4s var(--ease)';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform .1s ease';
  });
});
