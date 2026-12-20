/* ============================================================
   TRIP TALES — AI Smart Trip Planner Engine
   js/planner.js
   ============================================================ */

'use strict';

window.TT = window.TT || {};

TT.PLANNER = {
  currentTrip: null,
  editingTripId: null
};

TT.initPlanner = function () {
  const form = TT.qs('#ai-plan-form');
  if (!form) return;

  const destSel = TT.qs('#pf-dest');
  const startEl = TT.qs('#pf-start');
  const endEl = TT.qs('#pf-end');
  const travEl = TT.qs('#pf-trav');
  const budgetEl = TT.qs('#pf-budget');
  const durBadge = TT.qs('#dur-display');

  // Populate destination selector
  if (destSel && destSel.options.length <= 1) {
    TT.DESTINATIONS.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.slug;
      opt.textContent = `${d.flag} ${d.name} — ${d.country}`;
      destSel.appendChild(opt);
    });
  }

  // Apply URL query parameters (?dest=, ?style=, ?edit=, ?q=)
  const params = new URLSearchParams(window.location.search);
  const paramDest = params.get('dest') || params.get('q');
  const paramStyle = params.get('style');
  const editId = params.get('edit');

  // Default dates
  const today = new Date();
  const fmtIso = (d) => d.toISOString().split('T')[0];
  const d1 = new Date(today.getTime() + 7 * 86400000);
  const d2 = new Date(today.getTime() + 11 * 86400000);

  if (startEl) {
    startEl.min = fmtIso(today);
    if (!startEl.value) startEl.value = fmtIso(d1);
  }
  if (endEl && !endEl.value) endEl.value = fmtIso(d2);

  if (paramDest && destSel) {
    const found = TT.getDestBySlug(paramDest);
    if (found) destSel.value = found.slug;
  }
  if (paramStyle) {
    const radio = form.querySelector(`input[name="pf-style"][value="${paramStyle}"]`);
    if (radio) radio.checked = true;
  }

  function updateDuration() {
    if (!startEl || !endEl || !durBadge) return;
    if (!startEl.value || !endEl.value) {
      durBadge.textContent = 'Select departure and return dates';
      return 0;
    }
    const diff = Math.round((new Date(endEl.value) - new Date(startEl.value)) / 86400000);
    if (diff > 0) {
      durBadge.textContent = `⏱ ${diff} Day${diff > 1 ? 's' : ''} · ${Math.max(0, diff - 1)} Night${diff - 1 !== 1 ? 's' : ''}`;
      return diff;
    }
    durBadge.textContent = '⚠ Return date must be after departure date';
    return 0;
  }

  startEl?.addEventListener('change', updateDuration);
  endEl?.addEventListener('change', updateDuration);
  updateDuration();

  // Traveller stepper buttons
  TT.qs('#trav-minus')?.addEventListener('click', () => {
    if (travEl) travEl.value = String(Math.max(1, (parseInt(travEl.value, 10) || 1) - 1));
  });
  TT.qs('#trav-plus')?.addEventListener('click', () => {
    if (travEl) travEl.value = String(Math.min(50, (parseInt(travEl.value, 10) || 1) + 1));
  });

  // Load saved trip for editing if ?edit=<id>
  if (editId) {
    const trips = TT.lsGet('tt-trips', []);
    const existing = trips.find(t => String(t.id) === String(editId));
    if (existing) {
      TT.PLANNER.editingTripId = existing.id;
      if (TT.qs('#pf-start-loc')) TT.qs('#pf-start-loc').value = existing.departure || '';
      if (destSel) destSel.value = TT.getDestBySlug(existing.destination).slug;
      if (startEl) startEl.value = existing.start_date;
      if (endEl) endEl.value = existing.end_date;
      if (travEl) travEl.value = existing.travellers || 2;
      if (budgetEl) budgetEl.value = existing.total_budget || '';
      const styleRadio = form.querySelector(`input[name="pf-style"][value="${existing.travel_style}"]`);
      if (styleRadio) styleRadio.checked = true;
      updateDuration();
      if (existing.planPayload) {
        TT.PLANNER.currentTrip = existing.planPayload;
        renderAIDashboard(existing.planPayload);
      }
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleGenerateTrip();
  });

  TT.qs('#save-trip-btn')?.addEventListener('click', () => saveCurrentTrip('upcoming'));
  TT.qs('#bookmark-trip-btn')?.addEventListener('click', () => saveCurrentTrip('saved'));
  TT.qs('#print-itin-btn')?.addEventListener('click', () => window.print());
  TT.qs('#aa-add-btn')?.addEventListener('click', addCustomActivity);

  function validateForm() {
    let ok = true;
    const setErr = (id, msg) => {
      const el = TT.qs(`#${id}`);
      if (el) el.textContent = msg;
      if (msg) ok = false;
    };

    const startLoc = TT.qs('#pf-start-loc')?.value.trim() || '';
    const destSlug = destSel?.value || '';
    const s = startEl?.value || '';
    const e = endEl?.value || '';
    const trav = parseInt(travEl?.value || '0', 10);

    setErr('pf-start-loc-err', startLoc.length < 2 ? 'Enter your starting city' : '');
    setErr('pf-dest-err', !destSlug ? 'Select a destination' : '');
    setErr('pf-start-err', !s ? 'Select departure date' : '');
    if (!e) {
      setErr('pf-end-err', 'Select return date');
    } else if (s && new Date(e) <= new Date(s)) {
      setErr('pf-end-err', 'Return date must be after departure');
    } else {
      setErr('pf-end-err', '');
    }
    setErr('pf-trav-err', !trav || trav < 1 || trav > 50 ? 'Enter 1–50 travellers' : '');
    return ok;
  }

  function buildDayActivities(dest, daysCount, style, interests) {
    const attractions = dest.attractions || [];
    const baseActivities = [
      { time: '08:30', category: 'sightseeing', title: attractions[0]?.name || `${dest.name} Scenic Overlook`, notes: attractions[0]?.note || 'Arrive early for calm light.' },
      { time: '12:30', category: 'food', title: dest.plannerData?.foods?.[0] || `Local culinary tasting in ${dest.name}`, notes: 'Curated regional dining spot.' },
      { time: '15:00', category: 'adventure', title: dest.localExperiences?.[0] || `Guided exploration in ${dest.region}`, notes: `Tailored for ${style} pacing.` },
      { time: '18:30', category: 'relaxation', title: 'Golden hour viewpoint & evening promenade', notes: 'Sunset panorama and leisure time.' }
    ];

    const interestBonus = {
      Photography: { time: '06:30', category: 'sightseeing', title: `${dest.name} Sunrise Photo Spot`, notes: 'Golden light composition session.' },
      Food: { time: '20:00', category: 'food', title: dest.plannerData?.foods?.[1] || 'Night Food Market Walk', notes: 'Authentic street & regional plates.' },
      Shopping: { time: '17:00', category: 'shopping', title: 'Artisan Craft & Souvenir Quarter', notes: 'Local markets and independent studios.' },
      Culture: { time: '11:00', category: 'culture', title: 'Heritage & Cultural District Walk', notes: 'Museums, temples, or local architecture.' },
      Nature: { time: '09:30', category: 'nature', title: attractions[2]?.name || `${dest.region} Nature Trail`, notes: attractions[2]?.note || 'Scenic outdoor reserve.' },
      Adventure: { time: '14:30', category: 'adventure', title: attractions[1]?.name || 'Outdoor Expedition Activity', notes: 'Active exploration segment.' },
      'Historical places': { time: '10:30', category: 'sightseeing', title: attractions[3]?.name || 'Historic Landmark Tour', notes: attractions[3]?.note || 'Guided heritage deep dive.' }
    };

    const days = [];
    const startDate = new Date(startEl.value + 'T00:00:00');
    for (let i = 1; i <= daysCount; i++) {
      const d = new Date(startDate.getTime() + (i - 1) * 86400000);
      const dayActs = [];

      if (i === 1) {
        dayActs.push({
          id: `d${i}-arr`,
          time: '09:00',
          category: 'travel',
          title: `Arrival in ${dest.name} & Check-in`,
          notes: `Via ${dest.plannerData?.transport?.[0] || 'regional transfer'} from ${TT.qs('#pf-start-loc')?.value.trim() || 'Origin'}`
        });
      }

      const rotated = baseActivities[(i - 1) % baseActivities.length];
      dayActs.push({ ...rotated, id: `d${i}-core1` });

      const att = attractions[(i - 1) % Math.max(1, attractions.length)];
      if (att) {
        dayActs.push({
          id: `d${i}-att`,
          time: '13:30',
          category: 'sightseeing',
          title: att.name,
          notes: att.note
        });
      }

      const matchingInterest = interests[(i - 1) % Math.max(1, interests.length)];
      if (matchingInterest && interestBonus[matchingInterest]) {
        dayActs.push({ ...interestBonus[matchingInterest], id: `d${i}-int` });
      } else {
        dayActs.push({
          id: `d${i}-eve`,
          time: '19:30',
          category: 'food',
          title: dest.plannerData?.foods?.[i % (dest.plannerData?.foods?.length || 1)] || 'Evening Signature Dinner',
          notes: 'Relaxed dinner featuring local specialities.'
        });
      }

      dayActs.sort((a, b) => a.time.localeCompare(b.time));
      days.push({
        day: i,
        dateLabel: d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
        activities: dayActs
      });
    }
    return days;
  }

  function handleGenerateTrip() {
    if (!validateForm()) {
      TT.showToast('Check form fields', 'Please fix the highlighted details.', 'warning');
      return;
    }

    const genBtn = TT.qs('#gen-btn');
    const spinner = genBtn?.querySelector('.btn-spinner');
    const btnTxt = genBtn?.querySelector('.btn-txt');
    if (genBtn) genBtn.disabled = true;
    spinner?.classList.remove('hidden');
    if (btnTxt) btnTxt.textContent = 'Generating Smart Itinerary…';

    const startLoc = TT.qs('#pf-start-loc')?.value.trim() || 'Your City';
    const dest = TT.getDestBySlug(destSel.value);
    const start = startEl.value;
    const end = endEl.value;
    const daysCount = Math.max(1, Math.round((new Date(end) - new Date(start)) / 86400000));
    const travellers = Math.max(1, parseInt(travEl?.value || '2', 10));
    const userBudget = parseFloat(budgetEl?.value || '0');
    const style = form.querySelector('input[name="pf-style"]:checked')?.value || 'Adventure';
    const interests = [...form.querySelectorAll('input[name="pf-prefs"]:checked')].map(c => c.value);

    const styleMultiplier = { Budget: 0.78, Relaxation: 1.15, Luxury: 1.85, Adventure: 1.1, Family: 1.2, Solo: 0.95 };
    const baseEst = Math.round((dest.budget / 4) * daysCount * travellers * (styleMultiplier[style] || 1));
    const totalEst = userBudget > 0 ? Math.round(userBudget) : baseEst;

    const expenses = {
      accommodation: Math.round(totalEst * 0.36),
      food: Math.round(totalEst * 0.20),
      transport: Math.round(totalEst * 0.24),
      activities: Math.round(totalEst * 0.14),
      other: Math.round(totalEst * 0.06)
    };

    const payload = {
      destSlug: dest.slug,
      destName: dest.name,
      country: dest.country,
      flag: dest.flag,
      img: dest.img,
      startLoc,
      start,
      end,
      daysCount,
      travellers,
      style,
      interests: interests.length ? interests : ['Nature', 'Culture'],
      totalEst,
      expenses,
      overview: `${daysCount}-day ${style.toLowerCase()} expedition from ${startLoc} to ${dest.name} (${dest.region}). ${dest.intro}`,
      recommendedPlaces: (dest.attractions || []).map(a => `${a.name} — ${a.note}`),
      suggestedActivities: dest.localExperiences || [],
      stays: dest.plannerData?.stays || [`Boutique Stay in ${dest.name}`],
      foods: dest.plannerData?.foods || [`Local dining in ${dest.name}`],
      transport: dest.plannerData?.transport || ['Regional Transfers & Walking Routes'],
      days: buildDayActivities(dest, daysCount, style, interests),
      sourceLabel: TT.CONFIG.AI_API_CONFIGURED ? 'Live AI Engine' : 'Curated Sample AI Engine (Demo Mode — Ready for API)'
    };

    setTimeout(() => {
      if (genBtn) genBtn.disabled = false;
      spinner?.classList.add('hidden');
      if (btnTxt) btnTxt.textContent = '✨ GENERATE MY TRIP';

      TT.PLANNER.currentTrip = payload;
      renderAIDashboard(payload);

      // Sync budget calculator if present on page
      if (typeof TT.syncBudgetFromPlanner === 'function') {
        TT.syncBudgetFromPlanner(payload);
      }

      TT.launchConfetti();
      TT.showToast('Personalized Journey Ready', `${daysCount}-day ${dest.name} itinerary generated`, 'success');
      TT.qs('#ai-output-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 650);
  }

  function renderAIDashboard(plan) {
    TT.qs('#itin-empty')?.classList.add('hidden');
    const out = TT.qs('#itin-content');
    if (!out) return;
    out.classList.remove('hidden');

    const bg = TT.qs('#aob-bg');
    if (bg) bg.style.backgroundImage = `url('${plan.img}')`;
    if (TT.qs('#itin-title')) TT.qs('#itin-title').textContent = `${plan.flag} ${plan.startLoc} → ${plan.destName}`;
    if (TT.qs('#itin-meta')) TT.qs('#itin-meta').textContent = `${TT.fmtDate(plan.start)} – ${TT.fmtDate(plan.end)} · ${plan.daysCount} Days · ${plan.travellers} Traveller${plan.travellers > 1 ? 's' : ''} · ${plan.style}`;
    if (TT.qs('#itin-overview')) TT.qs('#itin-overview').textContent = plan.overview;
    if (TT.qs('#itin-source-badge')) TT.qs('#itin-source-badge').textContent = plan.sourceLabel;

    // KPIs
    if (TT.qs('#kpi-total')) TT.qs('#kpi-total').textContent = TT.fmtINR(plan.totalEst);
    if (TT.qs('#kpi-pp')) TT.qs('#kpi-pp').textContent = TT.fmtINR(plan.totalEst / plan.travellers);
    if (TT.qs('#kpi-days')) TT.qs('#kpi-days').textContent = `${plan.daysCount} Days`;
    if (TT.qs('#kpi-style')) TT.qs('#kpi-style').textContent = plan.style;

    // Recommendations
    const fillList = (sel, arr) => {
      const ul = TT.qs(sel);
      if (ul) ul.innerHTML = arr.map(item => `<li>${TT.sanitize(item)}</li>`).join('');
    };
    fillList('#reco-places', plan.recommendedPlaces);
    fillList('#reco-activities', plan.suggestedActivities);
    fillList('#reco-stays', plan.stays);
    fillList('#reco-foods', plan.foods);
    fillList('#reco-transport', plan.transport);
    fillList('#reco-expenses', [
      `Accommodation: ${TT.fmtINR(plan.expenses.accommodation)}`,
      `Transportation: ${TT.fmtINR(plan.expenses.transport)}`,
      `Food & Dining: ${TT.fmtINR(plan.expenses.food)}`,
      `Activities & Entry: ${TT.fmtINR(plan.expenses.activities)}`,
      `Buffer / Other: ${TT.fmtINR(plan.expenses.other)}`
    ]);

    // Populate Add Activity day selector
    const aaDay = TT.qs('#aa-day');
    if (aaDay) {
      aaDay.innerHTML = plan.days.map(d => `<option value="${d.day}">Day ${d.day} (${d.dateLabel})</option>`).join('');
    }

    renderTimeline(plan);
  }

  function renderTimeline(plan) {
    const tl = TT.qs('#timeline');
    if (!tl) return;
    const icons = { sightseeing: '🏛️', food: '🍜', adventure: '🧗', relaxation: '🌅', shopping: '🛍️', travel: '✈️', culture: '🎭', nature: '🌲' };
    tl.innerHTML = '';

    plan.days.forEach(day => {
      const dayBox = TT.el('div', 'tl-day');
      dayBox.innerHTML = `
        <div class="tl-day-hd">
          <div class="tl-day-dot">${day.day}</div>
          <div>
            <div class="tl-day-title">Day ${day.day} — ${TT.sanitize(day.dateLabel)}</div>
          </div>
        </div>
      `;

      day.activities.forEach(act => {
        const row = TT.el('div', 'act-item');
        row.innerHTML = `
          <div class="act-icon">${icons[act.category] || '📍'}</div>
          <div class="act-info">
            <div class="act-time">${TT.sanitize(act.time)} · ${TT.sanitize(act.category)}</div>
            <div class="act-title">${TT.sanitize(act.title)}</div>
            ${act.notes ? `<div class="act-notes">${TT.sanitize(act.notes)}</div>` : ''}
          </div>
          <div class="act-btns">
            <button type="button" class="act-btn edit" title="Edit activity" aria-label="Edit activity">✏️</button>
            <button type="button" class="act-btn del" title="Delete activity" aria-label="Delete activity">🗑</button>
          </div>
        `;

        row.querySelector('.act-btn.edit').addEventListener('click', () => {
          const nextTitle = prompt('Edit activity title:', act.title);
          if (nextTitle && nextTitle.trim()) {
            act.title = nextTitle.trim();
            renderTimeline(plan);
            TT.showToast('Activity updated', act.title, 'success');
          }
        });

        row.querySelector('.act-btn.del').addEventListener('click', () => {
          day.activities = day.activities.filter(a => a.id !== act.id);
          renderTimeline(plan);
          TT.showToast('Activity removed', '', 'info');
        });

        dayBox.appendChild(row);
      });

      tl.appendChild(dayBox);
    });
  }

  function addCustomActivity() {
    const plan = TT.PLANNER.currentTrip;
    if (!plan) return;
    const dayNum = parseInt(TT.qs('#aa-day')?.value || '1', 10);
    const time = TT.qs('#aa-time')?.value || '11:00';
    const title = TT.qs('#aa-title')?.value.trim();
    const cat = TT.qs('#aa-cat')?.value || 'sightseeing';
    const notes = TT.qs('#aa-notes')?.value.trim();

    if (!title) {
      TT.showToast('Activity title required', 'Enter an activity name first.', 'warning');
      return;
    }

    const dayObj = plan.days.find(d => d.day === dayNum);
    if (dayObj) {
      dayObj.activities.push({ id: `custom-${Date.now()}`, time, category: cat, title, notes });
      dayObj.activities.sort((a, b) => a.time.localeCompare(b.time));
      renderTimeline(plan);
      if (TT.qs('#aa-title')) TT.qs('#aa-title').value = '';
      if (TT.qs('#aa-notes')) TT.qs('#aa-notes').value = '';
      TT.showToast('Custom activity added', title, 'success');
    }
  }

  function saveCurrentTrip(status) {
    const plan = TT.PLANNER.currentTrip;
    if (!plan) {
      TT.showToast('Generate a trip first', 'Click GENERATE MY TRIP before saving.', 'warning');
      return;
    }

    const trips = TT.lsGet('tt-trips', []);
    const tripRecord = {
      id: TT.PLANNER.editingTripId || Date.now(),
      destination: plan.destName,
      departure: plan.startLoc,
      start_date: plan.start,
      end_date: plan.end,
      travellers: plan.travellers,
      travel_style: plan.style,
      total_budget: plan.totalEst,
      status: status || 'upcoming',
      img: plan.img,
      createdAt: new Date().toISOString(),
      planPayload: plan
    };

    const existingIdx = trips.findIndex(t => String(t.id) === String(tripRecord.id));
    if (existingIdx >= 0) trips[existingIdx] = tripRecord;
    else trips.unshift(tripRecord);

    TT.lsSet('tt-trips', trips.slice(0, 50));
    TT.PLANNER.editingTripId = tripRecord.id;

    if (!TT.CONFIG.DEMO_MODE && TT.STATE.user) {
      fetch(`${TT.CONFIG.PHP_BASE}/trips.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(tripRecord)
      }).catch(() => {});
    }

    TT.launchConfetti();
    TT.showToast(
      status === 'saved' ? 'Trip Saved to Bookmarks' : 'Trip Saved to My Trips',
      `${plan.destName} (${plan.daysCount} days) is stored in your dashboard.`,
      'success'
    );
  }
};
