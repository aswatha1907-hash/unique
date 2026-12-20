/* ============================================================
   TRIP TALES — Navigation, Dropdowns, Auth Header & Mobile Drawer
   js/navigation.js
   ============================================================ */

'use strict';

(function () {
  function buildHeaderHTML() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    const isActive = (target) => (page === target ? 'active' : '');

    return `
      <nav class="nav-inner" aria-label="Main navigation">
        <a href="index.html" class="nav-brand" aria-label="Trip Tales homepage">
          <div class="brand-symbol" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9.5" stroke="url(#ttGlobe)" stroke-width="1.6"/>
              <ellipse cx="12" cy="12" rx="4.5" ry="9.5" stroke="url(#ttGlobe)" stroke-width="1.2"/>
              <path d="M3 12H21" stroke="url(#ttGlobe)" stroke-width="1.2"/>
              <circle cx="16.5" cy="7.5" r="1.8" fill="#61D9E8"/>
              <defs>
                <linearGradient id="ttGlobe" x1="2" y1="2" x2="22" y2="22">
                  <stop stop-color="#61D9E8"/>
                  <stop offset="1" stop-color="#9B8AFF"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div class="brand-wordmark">
            <span class="brand-name">TRIP <span>TALES</span></span>
            <span class="brand-sub">AI EXPEDITIONS</span>
          </div>
        </a>

        <ul class="nav-menu" role="list">
          <li class="nav-item">
            <a href="index.html" class="nav-lnk ${isActive('index.html')}">Home</a>
          </li>

          <li class="nav-item has-dropdown">
            <button type="button" class="nav-lnk" aria-expanded="false" aria-haspopup="true">
              Discover <i data-lucide="chevron-down" class="nav-chevron"></i>
            </button>
            <div class="nav-dropdown" role="menu">
              <a href="explore.html?category=Mountains" class="dd-link" role="menuitem">
                <span class="dd-ico">⛰️</span>
                <span class="dd-meta"><span>Mountains</span><span class="dd-sub">Alpine & Himalayan peaks</span></span>
              </a>
              <a href="explore.html?category=Beaches" class="dd-link" role="menuitem">
                <span class="dd-ico">🏖️</span>
                <span class="dd-meta"><span>Beaches</span><span class="dd-sub">Turquoise lagoons & coastlines</span></span>
              </a>
              <a href="explore.html?category=Nature" class="dd-link" role="menuitem">
                <span class="dd-ico">🌲</span>
                <span class="dd-meta"><span>Forests</span><span class="dd-sub">Misty rainforests & valleys</span></span>
              </a>
              <a href="explore.html?tag=Islands" class="dd-link" role="menuitem">
                <span class="dd-ico">🏝️</span>
                <span class="dd-meta"><span>Islands</span><span class="dd-sub">Private atolls & archipelagos</span></span>
              </a>
            </div>
          </li>

          <li class="nav-item has-dropdown">
            <button type="button" class="nav-lnk ${isActive('destination.html') || isActive('explore.html') ? 'active' : ''}" aria-expanded="false" aria-haspopup="true">
              Destinations <i data-lucide="chevron-down" class="nav-chevron"></i>
            </button>
            <div class="nav-dropdown dd-wide" role="menu">
              <a href="destination.html?dest=india" class="dd-link" role="menuitem">
                <span class="dd-ico">🇮🇳</span>
                <span class="dd-meta"><span>India</span><span class="dd-sub">Himalayas, Heritage & Goa</span></span>
              </a>
              <a href="destination.html?dest=japan" class="dd-link" role="menuitem">
                <span class="dd-ico">🇯🇵</span>
                <span class="dd-meta"><span>Japan</span><span class="dd-sub">Kyoto temples & Tokyo</span></span>
              </a>
              <a href="destination.html?dest=switzerland" class="dd-link" role="menuitem">
                <span class="dd-ico">🇨🇭</span>
                <span class="dd-meta"><span>Switzerland</span><span class="dd-sub">Glacier peaks & lakes</span></span>
              </a>
              <a href="destination.html?dest=maldives" class="dd-link" role="menuitem">
                <span class="dd-ico">🇲🇻</span>
                <span class="dd-meta"><span>Maldives</span><span class="dd-sub">Overwater coral villas</span></span>
              </a>
              <a href="destination.html?dest=italy" class="dd-link" role="menuitem">
                <span class="dd-ico">🇮🇹</span>
                <span class="dd-meta"><span>Italy</span><span class="dd-sub">Amalfi, Dolomites & Rome</span></span>
              </a>
              <a href="destination.html?dest=iceland" class="dd-link" role="menuitem">
                <span class="dd-ico">🇮🇸</span>
                <span class="dd-meta"><span>Iceland</span><span class="dd-sub">Aurora, fjords & waterfalls</span></span>
              </a>
            </div>
          </li>

          <li class="nav-item">
            <a href="planner.html" class="nav-lnk ${isActive('planner.html')}">AI Planner</a>
          </li>

          <li class="nav-item has-dropdown">
            <button type="button" class="nav-lnk" aria-expanded="false" aria-haspopup="true">
              Experiences <i data-lucide="chevron-down" class="nav-chevron"></i>
            </button>
            <div class="nav-dropdown" role="menu">
              <a href="planner.html?style=Solo" class="dd-link" role="menuitem">
                <span class="dd-ico">🧭</span>
                <span class="dd-meta"><span>Solo Travel</span><span class="dd-sub">Independent curated routes</span></span>
              </a>
              <a href="planner.html?style=Adventure" class="dd-link" role="menuitem">
                <span class="dd-ico">🧗</span>
                <span class="dd-meta"><span>Adventure</span><span class="dd-sub">Treks, glaciers & expeditions</span></span>
              </a>
              <a href="planner.html?style=Family" class="dd-link" role="menuitem">
                <span class="dd-ico">👨‍👩‍👧‍👦</span>
                <span class="dd-meta"><span>Family Trips</span><span class="dd-sub">Balanced multi-gen pacing</span></span>
              </a>
              <a href="planner.html?style=Luxury" class="dd-link" role="menuitem">
                <span class="dd-ico">✦</span>
                <span class="dd-meta"><span>Luxury Travel</span><span class="dd-sub">Boutique stays & private guides</span></span>
              </a>
            </div>
          </li>

          <li class="nav-item">
            <a href="index.html#about" class="nav-lnk">About</a>
          </li>
        </ul>

        <div class="nav-actions">
          <a href="dashboard.html" class="nav-login-link ${isActive('dashboard.html')}" title="My Trips Dashboard">My Trips</a>
          <a href="login.html" id="login-nav-link" class="nav-login-link">Login</a>
          <a href="planner.html" id="get-started-btn" class="btn btn-primary nav-cta-btn">Get Started</a>

          <div id="user-nav-pill" class="user-pill hidden">
            <div class="up-avatar" id="user-avatar">T</div>
            <a href="login.html#profile" class="up-name" id="user-nav-name">Traveller</a>
            <a href="dashboard.html" class="up-dash-link">Trips</a>
            <button type="button" class="up-logout" id="nav-logout-btn" aria-label="Logout" title="Logout">↩</button>
          </div>

          <button id="ham-btn" class="ham-btn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
    `;
  }

  function buildMobileDrawerHTML() {
    return `
      <div id="mob-overlay" class="mob-overlay" aria-hidden="true"></div>
      <aside id="mobile-nav" class="mob-drawer" aria-hidden="true" role="navigation" aria-label="Mobile navigation">
        <div class="mob-hd">
          <div class="brand-wordmark">
            <span class="brand-name">TRIP <span>TALES</span></span>
            <span class="brand-sub">YOUR WORLD. YOUR JOURNEY.</span>
          </div>
          <button id="mob-close" class="mob-close" aria-label="Close menu">✕</button>
        </div>

        <ul class="mob-links" role="list">
          <li><a href="index.html" class="mob-lnk">🏠 Home</a></li>
          <li><a href="explore.html" class="mob-lnk">🌍 Explore Destinations</a></li>
          <li><a href="planner.html" class="mob-lnk">✨ AI Trip Planner</a></li>
          <li><a href="planner.html#budget" class="mob-lnk">💰 Smart Budget Calculator</a></li>
          <li><a href="dashboard.html" class="mob-lnk">🧳 My Trips Dashboard</a></li>
          <li><a href="index.html#about" class="mob-lnk">ℹ️ About Trip Tales</a></li>
        </ul>

        <div class="mob-group-lbl">Discover</div>
        <ul class="mob-links" role="list">
          <li><a href="explore.html?category=Mountains" class="mob-lnk">⛰️ Mountains</a></li>
          <li><a href="explore.html?category=Beaches" class="mob-lnk">🏖️ Beaches</a></li>
          <li><a href="explore.html?category=Nature" class="mob-lnk">🌲 Forests & Nature</a></li>
          <li><a href="explore.html?tag=Islands" class="mob-lnk">🏝️ Islands</a></li>
        </ul>

        <div class="mob-group-lbl">Featured Countries</div>
        <ul class="mob-links" role="list">
          <li><a href="destination.html?dest=india" class="mob-lnk">🇮🇳 India</a></li>
          <li><a href="destination.html?dest=japan" class="mob-lnk">🇯🇵 Japan</a></li>
          <li><a href="destination.html?dest=switzerland" class="mob-lnk">🇨🇭 Switzerland</a></li>
          <li><a href="destination.html?dest=maldives" class="mob-lnk">🇲🇻 Maldives</a></li>
          <li><a href="destination.html?dest=italy" class="mob-lnk">🇮🇹 Italy</a></li>
          <li><a href="destination.html?dest=iceland" class="mob-lnk">🇮🇸 Iceland</a></li>
        </ul>

        <div class="mob-auth">
          <a href="login.html" id="mob-login-link" class="btn btn-glass btn-full">Login / Profile</a>
          <a href="register.html" class="btn btn-primary btn-full">Get Started Free</a>
        </div>
        <div class="mob-footer">YOUR WORLD. YOUR JOURNEY. YOUR STORY.</div>
      </aside>
    `;
  }

  TT.syncNavAuthUI = function () {
    const user = TT.lsGet('tt-user', null);
    const loginLink = TT.qs('#login-nav-link');
    const getStarted = TT.qs('#get-started-btn');
    const pill = TT.qs('#user-nav-pill');
    const avatar = TT.qs('#user-avatar');
    const nameEl = TT.qs('#user-nav-name');
    const mobLogin = TT.qs('#mob-login-link');
    const apiDot = TT.qs('#api-status-dot');
    const apiTxt = TT.qs('#api-status-txt');

    if (user) {
      loginLink?.classList.add('hidden');
      getStarted?.classList.add('hidden');
      pill?.classList.remove('hidden');
      if (avatar) avatar.textContent = (user.name || 'T').charAt(0).toUpperCase();
      if (nameEl) nameEl.textContent = (user.name || 'Traveller').split(' ')[0];
      if (mobLogin) mobLogin.textContent = `👤 ${user.name.split(' ')[0]} (Profile)`;
      if (apiDot) { apiDot.classList.remove('offline'); apiDot.classList.add('online'); }
      if (apiTxt) apiTxt.textContent = `Signed in · localStorage synced`;
    } else {
      loginLink?.classList.remove('hidden');
      getStarted?.classList.remove('hidden');
      pill?.classList.add('hidden');
      if (mobLogin) mobLogin.textContent = 'Login / Profile';
      if (apiDot) { apiDot.classList.remove('online'); apiDot.classList.add('offline'); }
      if (apiTxt) apiTxt.textContent = 'Storage: Browser localStorage';
    }
  };

  function initDropdowns() {
    const items = TT.qsa('.nav-item.has-dropdown');
    items.forEach(item => {
      const btn = item.querySelector('.nav-lnk');
      btn?.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !item.classList.contains('open');
        items.forEach(i => {
          i.classList.remove('open');
          i.querySelector('.nav-lnk')?.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    document.addEventListener('click', () => {
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.nav-lnk')?.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        items.forEach(i => i.classList.remove('open'));
        closeDrawer();
      }
    });
  }

  let closeDrawer = () => {};

  function initDrawer() {
    const ham = TT.qs('#ham-btn');
    const drawer = TT.qs('#mobile-nav');
    const overlay = TT.qs('#mob-overlay');
    const closeBtn = TT.qs('#mob-close');

    function open() {
      drawer?.classList.add('open');
      overlay?.classList.add('open');
      drawer?.setAttribute('aria-hidden', 'false');
      ham?.classList.add('open');
      ham?.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
    closeDrawer = function () {
      drawer?.classList.remove('open');
      overlay?.classList.remove('open');
      drawer?.setAttribute('aria-hidden', 'true');
      ham?.classList.remove('open');
      ham?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    ham?.addEventListener('click', open);
    closeBtn?.addEventListener('click', closeDrawer);
    overlay?.addEventListener('click', closeDrawer);
    TT.qsa('.mob-lnk', drawer).forEach(a => a.addEventListener('click', closeDrawer));
  }

  function initLogout() {
    TT.qs('#nav-logout-btn')?.addEventListener('click', () => {
      TT.lsSet('tt-user', null);
      TT.STATE.user = null;
      if (!TT.CONFIG.DEMO_MODE) {
        fetch(`${TT.CONFIG.PHP_BASE}/auth.php?action=logout`, { credentials: 'include' }).catch(() => {});
      }
      TT.syncNavAuthUI();
      TT.showToast('Signed out', 'See you on your next journey.', 'info');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const header = TT.qs('#site-header');
    if (header) header.innerHTML = buildHeaderHTML();

    if (!TT.qs('#mobile-nav')) {
      const div = document.createElement('div');
      div.innerHTML = buildMobileDrawerHTML();
      document.body.appendChild(div);
    }

    initDropdowns();
    initDrawer();
    initLogout();
    TT.syncNavAuthUI();
    if (window.lucide) lucide.createIcons();
  });
})();
