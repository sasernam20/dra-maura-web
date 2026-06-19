/* ══════════════════════════════════════════════════════════
   DRA. MAURA NAICIPA · script.js — Ultra Premium Edition
══════════════════════════════════════════════════════════ */
'use strict';

/* ── NAVBAR ─────────────────────────────────────────────── */
(function () {
  const nav    = document.getElementById('navbar');
  const burger = document.getElementById('navBurger');
  const links  = document.getElementById('navLinks');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('up', window.scrollY > 50);
  }, { passive: true });
  if (window.scrollY > 50) nav.classList.add('up');

  burger && burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    const spans = burger.querySelectorAll('span');
    if (open) {
      spans[0].style.cssText = 'transform:rotate(45deg) translate(4px,4px)';
      spans[1].style.cssText = 'opacity:0;transform:scaleX(0)';
      spans[2].style.cssText = 'transform:rotate(-45deg) translate(4px,-4px)';
    } else {
      spans.forEach(s => s.removeAttribute('style'));
    }
  });

  document.querySelectorAll('.nav-link, .nav-cta-btn').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      burger && burger.querySelectorAll('span').forEach(s => s.removeAttribute('style'));
    });
  });

  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) links.classList.remove('open');
  });
})();

/* ── SCROLL REVEAL ───────────────────────────────────────── */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = document.querySelectorAll('.reveal, .reveal-l, .reveal-r');
  const io  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });
  els.forEach(el => io.observe(el));
})();

/* ── SLIDER ──────────────────────────────────────────────── */
let currentSlide = 0;
const sliderTrack = document.getElementById('sliderTrack');
const allDots     = document.querySelectorAll('.sl-dot');

function slideTo(n) {
  const slides = sliderTrack ? sliderTrack.querySelectorAll('.slide') : [];
  if (!slides.length) return;
  currentSlide = (n + slides.length) % slides.length;
  sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  allDots.forEach((d, i) => d.classList.toggle('on', i === currentSlide));
}

(function () {
  if (!sliderTrack) return;
  const prev = document.getElementById('sliderPrev');
  const next = document.getElementById('sliderNext');
  prev && prev.addEventListener('click', () => slideTo(currentSlide - 1));
  next && next.addEventListener('click', () => slideTo(currentSlide + 1));
  allDots.forEach(d => d.addEventListener('click', () => slideTo(parseInt(d.dataset.i, 10))));

  // Touch swipe
  let tx = 0;
  sliderTrack.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  sliderTrack.addEventListener('touchend',   e => {
    const diff = tx - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 44) slideTo(currentSlide + (diff > 0 ? 1 : -1));
  }, { passive: true });

  // Auto
  let timer = setInterval(() => slideTo(currentSlide + 1), 5000);
  sliderTrack.addEventListener('mouseenter', () => clearInterval(timer));
  sliderTrack.addEventListener('mouseleave', () => { timer = setInterval(() => slideTo(currentSlide + 1), 5000); });
})();

/* ── CONTACT FORM → WHATSAPP ─────────────────────────────── */
(function () {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  const WA = '573000000000'; // ← Actualiza con tu número real

  form.addEventListener('submit', e => {
    e.preventDefault();

    const get = id => (document.getElementById(id)?.value || '').trim();
    const nombre     = get('nombre');
    const telefono   = get('telefono');
    const email      = get('email');
    const tratamiento = get('tratamiento');
    const mensaje    = get('mensaje');

    // Validation
    let valid = true;
    ['nombre', 'telefono'].forEach(id => {
      const el = document.getElementById(id);
      const empty = !get(id);
      if (el) {
        el.style.borderColor = empty ? '#e05050' : '';
        el.style.boxShadow   = empty ? '0 0 0 3px rgba(224,80,80,0.12)' : '';
      }
      if (empty) valid = false;
    });
    if (!valid) {
      document.getElementById(nombre ? 'telefono' : 'nombre')?.focus();
      return;
    }

    const msg = [
      '✨ *Solicitud de Valoración — Dra. Maura Naicipa*',
      '',
      `👤 *Nombre:* ${nombre}`,
      `📱 *WhatsApp:* ${telefono}`,
      email        ? `📧 *Email:* ${email}` : null,
      tratamiento  ? `💆 *Tratamiento:* ${tratamiento}` : null,
      mensaje      ? `💬 *Mensaje:* ${mensaje}` : null,
      '',
      '¡Hola Dra. Maura! Me gustaría agendar mi valoración gratuita. 🙏'
    ].filter(Boolean).join('\n');

    form.style.display    = 'none';
    success.style.display = 'block';
    setTimeout(() => window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener'), 700);
  });
})();

/* ── SMOOTH SCROLL ───────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id  = a.getAttribute('href');
    const el  = id && id !== '#' && document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    const nav = document.getElementById('navbar');
    const h   = nav ? nav.offsetHeight : 80;
    window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - h, behavior: 'smooth' });
  });
});

/* ── WA FLOAT: hide near footer ─────────────────────────── */
(function () {
  const wa = document.getElementById('waFloat');
  const ft = document.querySelector('.footer');
  if (!wa || !ft) return;
  window.addEventListener('scroll', () => {
    wa.style.opacity = ft.getBoundingClientRect().top < window.innerHeight + 40 ? '0' : '1';
  }, { passive: true });
})();
