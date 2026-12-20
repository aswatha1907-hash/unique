/* ============================================================
   TRIP TALES — Interactive Map (Leaflet + OpenStreetMap)
   js/map.js
   ============================================================ */

'use strict';

window.TT = window.TT || {};

TT.initMap = function (focusSlug = null) {
  const mapEl = TT.qs('#leaflet-map');
  if (!mapEl) return;

  const pillsWrap = TT.qs('#map-dest-pills');
  const fallbackBox = TT.qs('#map-offline-fallback');

  if (typeof L === 'undefined') {
    mapEl.classList.add('hidden');
    fallbackBox?.classList.remove('hidden');
    return;
  }

  const initialDest = focusSlug ? TT.getDestBySlug(focusSlug) : null;
  const center = initialDest ? initialDest.coords : [26.0, 45.0];
  const zoom = initialDest ? 7 : 2;

  const map = L.map(mapEl, {
    center,
    zoom,
    scrollWheelZoom: false
  });

  // Dark-themed CartoDB Voyager/DarkMatter or OpenStreetMap tiles
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CARTO',
    subdomains: 'abcd',
    maxZoom: 18
  }).addTo(map);

  const markerIcon = (isAttraction = false) =>
    L.divIcon({
      className: 'tt-map-pin',
      html: `<div style="
        width:${isAttraction ? 12 : 16}px;
        height:${isAttraction ? 12 : 16}px;
        border-radius:50%;
        background:${isAttraction ? '#9B8AFF' : '#61D9E8'};
        border:2px solid #0B1013;
        box-shadow:0 0 14px ${isAttraction ? '#9B8AFF' : '#61D9E8'};
      "></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

  const markersBySlug = {};
  const attractionLayer = L.layerGroup().addTo(map);

  function showAttractionsFor(dest) {
    attractionLayer.clearLayers();
    (dest.attractions || []).forEach(att => {
      if (!att.coords) return;
      L.marker(att.coords, { icon: markerIcon(true) })
        .addTo(attractionLayer)
        .bindPopup(`
          <div style="min-width:170px">
            <div style="font-size:11px;color:#9B8AFF;font-weight:600;text-transform:uppercase">Nearby Attraction</div>
            <strong style="font-size:14px;color:#fff">${TT.sanitize(att.name)}</strong>
            <p style="font-size:12px;color:#94A3B8;margin-top:4px">${TT.sanitize(att.note)}</p>
          </div>
        `);
    });
  }

  TT.DESTINATIONS.forEach(dest => {
    const marker = L.marker(dest.coords, { icon: markerIcon(false) })
      .addTo(map)
      .bindPopup(`
        <div style="min-width:200px">
          <div style="font-size:11px;color:#61D9E8;font-weight:600">${dest.flag} ${TT.sanitize(dest.country)}</div>
          <strong style="font-size:15px;color:#fff">${TT.sanitize(dest.name)}</strong>
          <p style="font-size:12px;color:#94A3B8;margin:4px 0 8px">${TT.sanitize(dest.desc)}</p>
          <a href="destination.html?dest=${encodeURIComponent(dest.slug)}" style="color:#61D9E8;font-weight:600;font-size:12px">Open Destination Guide →</a>
        </div>
      `);

    marker.on('click', () => {
      showAttractionsFor(dest);
      highlightPill(dest.slug);
    });

    markersBySlug[dest.slug] = marker;
  });

  function highlightPill(slug) {
    if (!pillsWrap) return;
    TT.qsa('.mdp', pillsWrap).forEach(p => p.classList.toggle('active', p.dataset.slug === slug));
  }

  if (pillsWrap) {
    pillsWrap.innerHTML = '';
    TT.DESTINATIONS.slice(0, 10).forEach(dest => {
      const btn = TT.el('button', 'mdp', `${dest.flag} ${dest.name}`);
      btn.type = 'button';
      btn.dataset.slug = dest.slug;
      btn.addEventListener('click', () => {
        map.flyTo(dest.coords, 6, { duration: 1.1 });
        markersBySlug[dest.slug]?.openPopup();
        showAttractionsFor(dest);
        highlightPill(dest.slug);
      });
      pillsWrap.appendChild(btn);
    });
  }

  if (initialDest) {
    showAttractionsFor(initialDest);
    setTimeout(() => {
      markersBySlug[initialDest.slug]?.openPopup();
      highlightPill(initialDest.slug);
    }, 300);
  }
};
