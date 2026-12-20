/* ============================================================
   TRIP TALES — Authentication UI & Profile Management
   js/auth.js
   Note: Passwords are NEVER stored in localStorage.
   Prepared for backend session authentication (php/auth.php).
   ============================================================ */

'use strict';

window.TT = window.TT || {};

TT.initAuthPage = function () {
  const loginForm = TT.qs('#login-form');
  const regForm = TT.qs('#register-form');
  const forgotForm = TT.qs('#forgot-form');
  const profileView = TT.qs('#profile-panel');

  // Password visibility toggles
  TT.qsa('.pw-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const inp = TT.qs(`#${targetId}`);
      if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
    });
  });

  // Tab switching on login.html
  function showPanel(name) {
    TT.qsa('.auth-panel').forEach(p => p.classList.remove('active'));
    TT.qsa('.auth-tab').forEach(t => t.classList.remove('active'));
    TT.qs(`#auth-${name}-panel`)?.classList.add('active');
    TT.qs(`#tab-${name}-btn`)?.classList.add('active');
  }

  TT.qs('#tab-login-btn')?.addEventListener('click', () => showPanel('login'));
  TT.qs('#tab-forgot-btn')?.addEventListener('click', () => showPanel('forgot'));
  TT.qs('#open-forgot-link')?.addEventListener('click', () => showPanel('forgot'));
  TT.qs('#back-to-login-link')?.addEventListener('click', () => showPanel('login'));

  // Show profile if signed in and on login.html
  function renderProfileState() {
    const user = TT.lsGet('tt-user', null);
    const authCard = TT.qs('#auth-forms-wrap');
    if (user && profileView) {
      authCard?.classList.add('hidden');
      profileView.classList.remove('hidden');
      if (TT.qs('#prof-name')) TT.qs('#prof-name').textContent = user.name;
      if (TT.qs('#prof-email')) TT.qs('#prof-email').textContent = user.email;
      if (TT.qs('#prof-avatar')) TT.qs('#prof-avatar').textContent = user.name.charAt(0).toUpperCase();
      const trips = TT.lsGet('tt-trips', []);
      const favs = TT.lsGet('tt-favs', []);
      if (TT.qs('#prof-trips-count')) TT.qs('#prof-trips-count').textContent = String(trips.length);
      if (TT.qs('#prof-favs-count')) TT.qs('#prof-favs-count').textContent = String(favs.length);
    } else if (profileView) {
      authCard?.classList.remove('hidden');
      profileView.classList.add('hidden');
    }
  }

  TT.qs('#prof-logout-btn')?.addEventListener('click', () => {
    TT.lsSet('tt-user', null);
    TT.STATE.user = null;
    TT.syncNavAuthUI?.();
    renderProfileState();
    TT.showToast('Signed out', 'Your saved trips remain safe in this browser.', 'info');
  });

  // Login submit
  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = TT.qs('#li-email')?.value.trim() || '';
    const pass = TT.qs('#li-pass')?.value || '';
    const errBox = TT.qs('#login-error');
    errBox?.classList.add('hidden');

    let valid = true;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    TT.qs('#li-email-err').textContent = emailOk ? '' : 'Enter a valid email address';
    TT.qs('#li-pass-err').textContent = pass.trim().length > 0 ? '' : 'Enter your password';
    if (!emailOk || pass.trim().length === 0) valid = false;
    if (!valid) return;

    if (!TT.CONFIG.DEMO_MODE) {
      try {
        const res = await fetch(`${TT.CONFIG.PHP_BASE}/auth.php?action=login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ email, password: pass })
        });
        const j = await res.json();
        if (!j.success) throw new Error(j.message || 'Authentication failed');
        TT.lsSet('tt-user', { id: j.data.id, name: j.data.name, email: j.data.email });
      } catch (err) {
        if (errBox) { errBox.textContent = err.message; errBox.classList.remove('hidden'); }
        return;
      }
    } else {
      // Demo session (stores ONLY non-sensitive display metadata, never password)
      const displayName = email.split('@')[0].replace(/[._-]+/g, ' ');
      TT.lsSet('tt-user', {
        id: 'demo-' + Date.now(),
        name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
        email
      });
    }

    TT.STATE.user = TT.lsGet('tt-user', null);
    TT.syncNavAuthUI?.();
    TT.showToast('Welcome back!', 'Signed in to Trip Tales.', 'success');
    if (profileView) renderProfileState();
    else setTimeout(() => { window.location.href = 'dashboard.html'; }, 550);
  });

  // Clear Terms warning immediately when checkbox is checked
  const regTermsEl = TT.qs('#reg-terms');
  regTermsEl?.addEventListener('change', () => {
    if (regTermsEl.checked) {
      const termsErr = TT.qs('#reg-terms-err');
      if (termsErr) termsErr.textContent = '';
    }
  });

  // Track explicit Create Account button click vs typing inside inputs
  let allowTermsWarning = false;
  TT.qs('#reg-submit-btn')?.addEventListener('click', () => {
    allowTermsWarning = true;
  });

  ['#reg-name', '#reg-email', '#reg-pass', '#reg-confirm'].forEach(sel => {
    TT.qs(sel)?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
      }
    });
  });

  // Register submit
  regForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const shouldWarnTerms = allowTermsWarning;
    allowTermsWarning = false;

    const name = TT.qs('#reg-name')?.value.trim() || '';
    const email = TT.qs('#reg-email')?.value.trim() || '';
    const pass = TT.qs('#reg-pass')?.value || '';
    const conf = TT.qs('#reg-confirm')?.value || '';
    const terms = Boolean(TT.qs('#reg-terms')?.checked);
    const errBox = TT.qs('#register-error');
    errBox?.classList.add('hidden');

    let ok = true;
    const setErr = (id, msg) => {
      const el = TT.qs(`#${id}`);
      if (el) el.textContent = msg;
      if (msg) ok = false;
    };

    setErr('reg-name-err', name.length >= 2 ? '' : 'Enter at least 2 characters');
    setErr('reg-email-err', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Enter a valid email address');
    setErr('reg-pass-err', pass.trim().length > 0 ? '' : 'Password is required');
    if (!conf) {
      setErr('reg-confirm-err', 'Please confirm your password');
    } else if (pass !== conf) {
      setErr('reg-confirm-err', 'Passwords do not match');
    } else {
      setErr('reg-confirm-err', '');
    }

    if (!terms) {
      ok = false;
      if (shouldWarnTerms) {
        setErr('reg-terms-err', 'Please accept the Terms of Use and Privacy Policy.');
      }
    } else {
      setErr('reg-terms-err', '');
    }
    if (!ok) return;

    if (!TT.CONFIG.DEMO_MODE) {
      try {
        const res = await fetch(`${TT.CONFIG.PHP_BASE}/auth.php?action=register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ name, email, password: pass, confirm: conf })
        });
        const j = await res.json();
        if (!j.success) throw new Error(j.message || 'Registration failed');
        TT.lsSet('tt-user', { id: j.data.id, name: j.data.name, email: j.data.email });
      } catch (err) {
        if (errBox) { errBox.textContent = err.message; errBox.classList.remove('hidden'); }
        return;
      }
    } else {
      // Never store password in localStorage
      TT.lsSet('tt-user', { id: 'demo-' + Date.now(), name, email });
    }

    TT.STATE.user = TT.lsGet('tt-user', null);
    TT.syncNavAuthUI?.();
    TT.launchConfetti?.();
    TT.showToast(`Welcome, ${name}!`, 'Account created successfully.', 'success');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 700);
  });

  // Forgot password submit
  forgotForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = TT.qs('#fg-email')?.value.trim() || '';
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    TT.qs('#fg-email-err').textContent = ok ? '' : 'Enter a valid email address';
    if (!ok) return;
    const succ = TT.qs('#forgot-success');
    if (succ) {
      succ.textContent = 'Demo mode: Password reset email simulated. Configure PHP/SMTP to deliver live reset links.';
      succ.classList.remove('hidden');
    }
    TT.showToast('Reset request received', 'Check your inbox instructions.', 'info');
  });

  renderProfileState();
};
