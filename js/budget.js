/* ============================================================
   TRIP TALES — Smart Travel Budget Calculator
   js/budget.js
   ============================================================ */

'use strict';

window.TT = window.TT || {};

TT.initBudget = function () {
  const form = TT.qs('#bud-form');
  if (!form) return;

  const destSel = TT.qs('#bud-dest');
  const travEl = TT.qs('#bt');
  const daysEl = TT.qs('#bd');
  const accEl = TT.qs('#bc-hotel');
  const foodEl = TT.qs('#bc-food');
  const transEl = TT.qs('#bc-transport');
  const actEl = TT.qs('#bc-sight');
  const otherEl = TT.qs('#bc-other');

  if (destSel && destSel.options.length <= 1) {
    TT.DESTINATIONS.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.slug;
      opt.textContent = `${d.flag} ${d.name}`;
      destSel.appendChild(opt);
    });
  }

  const CHART_COLORS = ['#61D9E8', '#4C8DFF', '#9B8AFF', '#34D399', '#FBBF24'];
  let chartInstance = null;
  let lastTotal = 0;

  function animateValue(el, startVal, endVal) {
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = TT.fmtINR(endVal);
      return;
    }
    const startTime = performance.now();
    const dur = 320;
    function frame(now) {
      const p = Math.min(1, (now - startTime) / dur);
      const val = startVal + (endVal - startVal) * (1 - Math.pow(1 - p, 2));
      el.textContent = TT.fmtINR(val);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderChart(cats, total) {
    const canvas = TT.qs('#donut-canvas');
    if (!canvas) return;

    if (typeof Chart !== 'undefined') {
      if (chartInstance) {
        chartInstance.data.labels = cats.map(c => c.label);
        chartInstance.data.datasets[0].data = cats.map(c => c.val);
        chartInstance.update();
      } else {
        chartInstance = new Chart(canvas.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: cats.map(c => c.label),
            datasets: [{
              data: cats.map(c => c.val),
              backgroundColor: CHART_COLORS,
              borderColor: '#111820',
              borderWidth: 3
            }]
          },
          options: {
            responsive: false,
            cutout: '68%',
            plugins: { legend: { display: false } }
          }
        });
      }
      return;
    }

    // Native Canvas Fallback
    const ctx = canvas.getContext('2d');
    const cx = 100, cy = 100, outer = 90, inner = 60;
    ctx.clearRect(0, 0, 200, 200);
    if (!total) {
      ctx.beginPath();
      ctx.arc(cx, cy, 75, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 28;
      ctx.stroke();
      return;
    }
    let startAngle = -Math.PI / 2;
    cats.forEach((c, i) => {
      if (!c.val) return;
      const slice = (c.val / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, outer, startAngle, startAngle + slice);
      ctx.arc(cx, cy, inner, startAngle + slice, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = CHART_COLORS[i % CHART_COLORS.length];
      ctx.fill();
      startAngle += slice;
    });
  }

  function updateBudget() {
    const travellers = Math.max(1, parseInt(travEl?.value || '1', 10));
    const days = Math.max(1, parseInt(daysEl?.value || '1', 10));

    const valOf = (el) => {
      const n = parseFloat(el?.value || '0');
      return isNaN(n) || n < 0 ? 0 : n;
    };

    const cats = [
      { label: 'Accommodation', val: valOf(accEl) },
      { label: 'Food', val: valOf(foodEl) },
      { label: 'Transportation', val: valOf(transEl) },
      { label: 'Activities', val: valOf(actEl) },
      { label: 'Other', val: valOf(otherEl) }
    ];

    const total = cats.reduce((sum, c) => sum + c.val, 0);
    const perPerson = total / travellers;
    const perDay = total / days;

    animateValue(TT.qs('#bud-total'), lastTotal, total);
    lastTotal = total;

    if (TT.qs('#bud-per-trav')) TT.qs('#bud-per-trav').textContent = TT.fmtINR(perPerson);
    if (TT.qs('#bud-per-day')) TT.qs('#bud-per-day').textContent = TT.fmtINR(perDay);
    if (TT.qs('#bud-acc-tot')) TT.qs('#bud-acc-tot').textContent = TT.fmtINR(cats[0].val);
    if (TT.qs('#bud-food-tot')) TT.qs('#bud-food-tot').textContent = TT.fmtINR(cats[1].val);
    if (TT.qs('#bud-trans-tot')) TT.qs('#bud-trans-tot').textContent = TT.fmtINR(cats[2].val);
    if (TT.qs('#bud-act-tot')) TT.qs('#bud-act-tot').textContent = TT.fmtINR(cats[3].val);

    renderChart(cats, total);

    const dominant = cats.reduce((a, b) => (a.val > b.val ? a : b), { val: 0 });
    if (TT.qs('#donut-pct')) {
      TT.qs('#donut-pct').textContent = total ? Math.round((dominant.val / total) * 100) + '%' : '0%';
    }

    const lg = TT.qs('#donut-legend');
    if (lg) {
      lg.innerHTML = cats.map((c, i) => `
        <div class="dleg-item">
          <div class="dleg-dot" style="background:${CHART_COLORS[i]}"></div>
          <span class="dleg-lbl">${c.label}</span>
          <span class="dleg-val">${TT.fmtINR(c.val)}</span>
          <span class="dleg-pct">${total ? Math.round((c.val / total) * 100) + '%' : '0%'}</span>
        </div>`).join('');
    }

    const bars = TT.qs('#bud-bars');
    if (bars) {
      bars.innerHTML = cats.map((c, i) => `
        <div class="bud-bar-item">
          <div class="bb-hd"><span>${c.label}</span><span>${TT.fmtINR(c.val)}</span></div>
          <div class="bb-track"><div class="bb-fill" style="width:${total ? ((c.val / total) * 100).toFixed(1) : 0}%;background:${CHART_COLORS[i]}"></div></div>
        </div>`).join('');
    }
  }

  // Auto-populate suggested destination budget when destination changes
  destSel?.addEventListener('change', () => {
    if (!destSel.value) return;
    const dest = TT.getDestBySlug(destSel.value);
    const trav = Math.max(1, parseInt(travEl?.value || '2', 10));
    const days = Math.max(1, parseInt(daysEl?.value || '4', 10));
    const estTotal = Math.round((dest.budget / 4) * days * trav);
    if (accEl) accEl.value = Math.round(estTotal * 0.36);
    if (foodEl) foodEl.value = Math.round(estTotal * 0.20);
    if (transEl) transEl.value = Math.round(estTotal * 0.24);
    if (actEl) actEl.value = Math.round(estTotal * 0.14);
    if (otherEl) otherEl.value = Math.round(estTotal * 0.06);
    updateBudget();
  });

  [travEl, daysEl, accEl, foodEl, transEl, actEl, otherEl].forEach(inp => {
    inp?.addEventListener('input', () => {
      if (parseFloat(inp.value) < 0) inp.value = '0';
      updateBudget();
    });
  });

  TT.qs('#bud-reset-btn')?.addEventListener('click', () => {
    if (destSel) destSel.value = '';
    if (travEl) travEl.value = '2';
    if (daysEl) daysEl.value = '5';
    if (accEl) accEl.value = '24000';
    if (foodEl) foodEl.value = '12000';
    if (transEl) transEl.value = '18000';
    if (actEl) actEl.value = '9000';
    if (otherEl) otherEl.value = '4000';
    updateBudget();
    TT.showToast('Budget reset', 'Default values restored.', 'info');
  });

  TT.syncBudgetFromPlanner = function (plan) {
    if (!plan) return;
    if (destSel) destSel.value = plan.destSlug;
    if (travEl) travEl.value = String(plan.travellers);
    if (daysEl) daysEl.value = String(plan.daysCount);
    if (accEl) accEl.value = String(plan.expenses.accommodation);
    if (foodEl) foodEl.value = String(plan.expenses.food);
    if (transEl) transEl.value = String(plan.expenses.transport);
    if (actEl) actEl.value = String(plan.expenses.activities);
    if (otherEl) otherEl.value = String(plan.expenses.other);
    updateBudget();
  };

  updateBudget();
};
