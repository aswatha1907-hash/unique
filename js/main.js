/* ============================================================
   TRIP TALES — Shared Core Utilities & State
   js/main.js
   ============================================================ */

'use strict';

window.TT = window.TT || {};

TT.CONFIG = {
  PHP_BASE: 'php',
  DEMO_MODE: true, // Preserved local-first mode; set false when PHP + MySQL are active
  AI_API_CONFIGURED: false // Ready for backend AI endpoint integration (/api/ai-plan)
};

TT.lsGet = function (key, fallback = null) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
};

TT.lsSet = function (key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota exceeded or unavailable
  }
};

TT.qs = (sel, ctx = document) => ctx.querySelector(sel);
TT.qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

TT.el = function (tag, cls = '', html = '') {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (html) node.innerHTML = html;
  return node;
};

TT.sanitize = function (str) {
  const d = document.createElement('div');
  d.textContent = str ?? '';
  return d.innerHTML;
};

TT.fmtDate = function (s) {
  if (!s) return '';
  const d = new Date(s + 'T00:00:00');
  if (isNaN(d.getTime())) return s;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

TT.fmtINR = function (n) {
  return '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');
};

TT.STATE = {
  favs: new Set(TT.lsGet('tt-favs', []).map(String)),
  user: TT.lsGet('tt-user', null),
  packing: TT.lsGet('tt-packing', {}),
  trips: TT.lsGet('tt-trips', [])
};

TT.showToast = function (title, msg = '', type = 'info') {
  let wrap = TT.qs('#toast-wrap');
  if (!wrap) {
    wrap = TT.el('div', 'toast-wrap');
    wrap.id = 'toast-wrap';
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-live', 'polite');
    document.body.appendChild(wrap);
  }
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: '✦' };
  const t = TT.el('div', `toast ${type}`);
  t.innerHTML = `
    <span class="toast-icon">${icons[type] || '✦'}</span>
    <div class="toast-body">
      <div class="toast-title">${TT.sanitize(title)}</div>
      ${msg ? `<div class="toast-msg">${TT.sanitize(msg)}</div>` : ''}
    </div>`;
  wrap.appendChild(t);
  requestAnimationFrame(() => t.classList.add('in'));
  const close = () => {
    t.classList.add('out');
    setTimeout(() => t.remove(), 320);
  };
  setTimeout(close, 3600);
  t.addEventListener('click', close);
};

TT.launchConfetti = function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let canvas = TT.qs('#confetti-c');
  if (!canvas) {
    canvas = TT.el('canvas', 'confetti-c');
    canvas.id = 'confetti-c';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
  }
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const colors = ['#61D9E8', '#4C8DFF', '#9B8AFF', '#34D399', '#FBBF24'];
  const pieces = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: -12,
    vx: (Math.random() - 0.5) * 4,
    vy: Math.random() * 4 + 2,
    w: Math.random() * 9 + 4,
    h: Math.random() * 5 + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.14
  }));
  let raf;
  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.vy += 0.06;
    });
    if (pieces.some(p => p.y < canvas.height)) {
      raf = requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(raf);
    }
  }
  requestAnimationFrame(step);
};

TT.initScrollAndReveal = function () {
  const bar = TT.qs('#scroll-prog');
  const header = TT.qs('#site-header');
  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    if (bar && max > 0) bar.style.width = ((doc.scrollTop / max) * 100) + '%';
    if (header) header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const preloader = TT.qs('#preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('done');
      setTimeout(() => preloader.remove(), 600);
    }, 850);
  }

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '120px 0px 120px 0px' });

  TT.observeReveal = () => {
    TT.qsa('.rv:not(.vis)').forEach(el => revealObs.observe(el));
  };
  TT.observeReveal();

  // Safety fallback: ensure no section stays invisible after scrolling or fast jumps
  setTimeout(() => {
    TT.qsa('.rv:not(.vis)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 200) {
        el.classList.add('vis');
      }
    });
  }, 600);

  if (window.gsap && window.ScrollTrigger && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero-anim', {
      y: 26, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity'
    });
  }
};

TT.initHeroSlideshow = function () {
  const slides = TT.qsa('.hero-slide');
  if (slides.length < 2) return;
  let idx = 0;
  setInterval(() => {
    slides[idx].classList.remove('active');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('active');
  }, 6500);
};

TT.initStatsCounter = function () {
  const strip = TT.qs('.stats-strip');
  if (!strip) return;
  const obs = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    TT.qsa('.ss-item', strip).forEach(item => {
      const numEl = item.querySelector('.ss-num');
      const target = parseInt(item.dataset.target || '0', 10);
      const suffix = item.dataset.suffix || '';
      const dec = parseInt(item.dataset.dec || '0', 10);
      const start = performance.now();
      const dur = 1600;
      function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        numEl.textContent = dec ? (val / 10).toFixed(1) + suffix : Math.floor(val).toLocaleString('en-IN') + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
    obs.disconnect();
  }, { threshold: 0.4 });
  obs.observe(strip);
};

document.addEventListener('DOMContentLoaded', () => {
  TT.initScrollAndReveal();
  TT.initHeroSlideshow();
  TT.initStatsCounter();
  if (window.lucide) lucide.createIcons();
});
