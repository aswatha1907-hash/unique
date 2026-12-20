/* ============================================================
   TRIP TALES — My Trips Dashboard & Packing Checklist
   js/dashboard.js
   ============================================================ */

'use strict';

window.TT = window.TT || {};

TT.initDashboard = function () {
  const grid = TT.qs('#mytrips-grid');
  if (!grid) return;

  const emptyEl = TT.qs('#mytrips-empty');
  const filterSearch = TT.qs('#trip-search-input');
  let activeTab = 'all';
  let query = '';
  let confirmCallback = null;

  function openConfirm(title, msg, cb) {
    const modal = TT.qs('#confirm-modal');
    if (!modal) {
      if (confirm(`${title}\n${msg}`)) cb();
      return;
    }
    TT.qs('#cm-title').textContent = title;
    TT.qs('#cm-msg').textContent = msg;
    confirmCallback = cb;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeConfirm() {
    const modal = TT.qs('#confirm-modal');
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    confirmCallback = null;
  }

  TT.qs('#cm-cancel')?.addEventListener('click', closeConfirm);
  TT.qs('#cm-ok')?.addEventListener('click', () => {
    const fn = confirmCallback;
    closeConfirm();
    fn?.();
  });

  function renderTrips() {
    let trips = TT.lsGet('tt-trips', []);

    if (activeTab === 'favourites') {
      const favIds = new Set(TT.lsGet('tt-favs', []).map(String));
      const favDests = TT.DESTINATIONS.filter(d => favIds.has(String(d.id)));
      grid.innerHTML = '';
      if (!favDests.length) {
        emptyEl?.classList.remove('hidden');
        return;
      }
      emptyEl?.classList.add('hidden');
      favDests.forEach(dest => {
        const card = TT.el('article', 'trip-card');
        card.innerHTML = `
          <div class="tc-img-wrap">
            <img src="${dest.img}" alt="${TT.sanitize(dest.name)}" class="tc-img" loading="lazy"/>
            <div class="tc-ov"></div>
            <div class="tc-dest">${dest.flag} ${TT.sanitize(dest.name)}</div>
            <span class="tc-status saved">Saved Place</span>
          </div>
          <div class="tc-body">
            <div class="tc-meta">
              <div class="tcm-item"><span class="tcm-lbl">Country</span><span class="tcm-val">${TT.sanitize(dest.country)}</span></div>
              <div class="tcm-item"><span class="tcm-lbl">Best Season</span><span class="tcm-val">${TT.sanitize(dest.bestTime.split('·')[0].trim())}</span></div>
            </div>
            <div class="tc-actions">
              <a href="destination.html?dest=${encodeURIComponent(dest.slug)}" class="tca-btn">Explore</a>
              <a href="planner.html?dest=${encodeURIComponent(dest.slug)}" class="tca-btn">Plan Trip</a>
              <button type="button" class="tca-btn del remove-fav-btn">Remove</button>
            </div>
          </div>`;
        card.querySelector('.remove-fav-btn').addEventListener('click', () => {
          TT.toggleFav(dest.id);
          renderTrips();
        });
        grid.appendChild(card);
      });
      return;
    }

    if (activeTab !== 'all') {
      trips = trips.filter(t => (t.status || 'upcoming') === activeTab);
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      trips = trips.filter(t =>
        (t.destination || '').toLowerCase().includes(q) ||
        (t.departure || '').toLowerCase().includes(q) ||
        (t.travel_style || '').toLowerCase().includes(q)
      );
    }

    grid.innerHTML = '';
    if (!trips.length) {
      emptyEl?.classList.remove('hidden');
      return;
    }
    emptyEl?.classList.add('hidden');

    trips.forEach(trip => {
      const dest = TT.getDestBySlug(trip.destination);
      const img = trip.img || dest.img;
      const days = trip.start_date && trip.end_date
        ? Math.max(1, Math.round((new Date(trip.end_date) - new Date(trip.start_date)) / 86400000))
        : (trip.planPayload?.daysCount || 3);
      const status = trip.status || 'upcoming';

      const card = TT.el('article', 'trip-card');
      card.innerHTML = `
        <div class="tc-img-wrap">
          <img src="${img}" alt="${TT.sanitize(trip.destination)}" class="tc-img" loading="lazy"/>
          <div class="tc-ov"></div>
          <div class="tc-dest">${dest.flag} ${TT.sanitize(trip.destination)}</div>
          <span class="tc-status ${status}">${TT.sanitize(status)}</span>
        </div>
        <div class="tc-body">
          <div class="tc-meta">
            <div class="tcm-item"><span class="tcm-lbl">Dates</span><span class="tcm-val">${TT.fmtDate(trip.start_date)} – ${TT.fmtDate(trip.end_date)}</span></div>
            <div class="tcm-item"><span class="tcm-lbl">Duration</span><span class="tcm-val">${days} Days · ${trip.travellers || 1} Pax</span></div>
            <div class="tcm-item"><span class="tcm-lbl">Style</span><span class="tcm-val">${TT.sanitize(trip.travel_style || 'Adventure')}</span></div>
            <div class="tcm-item"><span class="tcm-lbl">Est. Budget</span><span class="tcm-val">${TT.fmtINR(trip.total_budget || 0)}</span></div>
          </div>
          <div class="tc-actions">
            <a href="planner.html?edit=${encodeURIComponent(trip.id)}" class="tca-btn">✏️ View / Edit</a>
            <button type="button" class="tca-btn complete-btn">${status === 'completed' ? '↺ Reopen' : '✓ Complete'}</button>
            <button type="button" class="tca-btn del delete-btn">🗑 Delete</button>
          </div>
        </div>`;

      card.querySelector('.complete-btn').addEventListener('click', () => {
        const all = TT.lsGet('tt-trips', []);
        const target = all.find(t => String(t.id) === String(trip.id));
        if (target) {
          target.status = target.status === 'completed' ? 'upcoming' : 'completed';
          TT.lsSet('tt-trips', all);
          renderTrips();
          TT.showToast('Trip status updated', `${trip.destination} marked ${target.status}`, 'success');
        }
      });

      card.querySelector('.delete-btn').addEventListener('click', () => {
        openConfirm(`Delete ${trip.destination}?`, 'This trip and its saved itinerary will be removed.', () => {
          const updated = TT.lsGet('tt-trips', []).filter(t => String(t.id) !== String(trip.id));
          TT.lsSet('tt-trips', updated);
          if (!TT.CONFIG.DEMO_MODE && TT.STATE.user) {
            fetch(`${TT.CONFIG.PHP_BASE}/trips.php?id=${trip.id}`, { method: 'DELETE', credentials: 'include' }).catch(() => {});
          }
          renderTrips();
          TT.showToast('Trip deleted', '', 'info');
        });
      });

      grid.appendChild(card);
    });
  }

  TT.qsa('.mt-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      TT.qsa('.mt-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeTab = tab.dataset.tab;
      renderTrips();
    });
  });

  filterSearch?.addEventListener('input', () => {
    query = filterSearch.value;
    renderTrips();
  });

  renderTrips();
};

TT.initPackingList = function () {
  const container = TT.qs('#pack-list');
  if (!container) return;

  const PACKING_DATA = {
    '🧳 Travel Documents': ['Passport / National ID', 'Travel Insurance Policy', 'Flight & Stay Confirmations', 'Emergency Contact Card'],
    '🧥 Weather & Gear': ['Breathable Layering Tops', 'Waterproof Outer Shell', 'Trail / Walking Shoes', 'Sunglasses & Sunscreen'],
    '🔌 Tech & Navigation': ['Power Bank (20,000mAh)', 'Universal Travel Adapter', 'Offline Maps Downloaded', 'Camera & Spare SD Card']
  };

  let state = TT.lsGet('tt-packing', {});

  function updateProgress() {
    const boxes = TT.qsa('.pack-item input', container);
    const total = boxes.length;
    const checked = boxes.filter(b => b.checked).length;
    const pct = total ? Math.round((checked / total) * 100) : 0;
    if (TT.qs('#pack-count')) TT.qs('#pack-count').textContent = `${checked} / ${total} packed`;
    if (TT.qs('#ppb-fill')) TT.qs('#ppb-fill').style.width = `${pct}%`;
  }

  container.innerHTML = '';
  Object.entries(PACKING_DATA).forEach(([cat, items]) => {
    const block = TT.el('div', 'pack-cat');
    block.innerHTML = `<div class="pack-cat-title">${cat}</div><div class="pack-items"></div>`;
    const listEl = block.querySelector('.pack-items');
    items.forEach(item => {
      const key = item.toLowerCase().replace(/[^a-z0-9]/g, '-');
      const isChecked = !!state[key];
      const lbl = TT.el('label', `pack-item ${isChecked ? 'on' : ''}`);
      lbl.innerHTML = `<input type="checkbox" ${isChecked ? 'checked' : ''}/> <span class="pack-lbl">${TT.sanitize(item)}</span>`;
      lbl.querySelector('input').addEventListener('change', (e) => {
        state[key] = e.target.checked;
        lbl.classList.toggle('on', e.target.checked);
        TT.lsSet('tt-packing', state);
        updateProgress();
      });
      listEl.appendChild(lbl);
    });
    container.appendChild(block);
  });

  TT.qs('#pack-clear-btn')?.addEventListener('click', () => {
    state = {};
    TT.lsSet('tt-packing', {});
    TT.qsa('.pack-item', container).forEach(lbl => {
      lbl.classList.remove('on');
      lbl.querySelector('input').checked = false;
    });
    updateProgress();
    TT.showToast('Checklist cleared', '', 'info');
  });

  updateProgress();
};
