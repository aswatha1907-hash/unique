/* ============================================================
   TRIP TALES — Realistic 3D Planet Earth (Three.js)
   js/globe.js
   Markers: India, Japan, Switzerland, Italy, Maldives,
            Iceland, New Zealand, Australia
   ============================================================ */

'use strict';

window.TT = window.TT || {};

TT.initGlobe = function () {
  const wrap = TT.qs('#globe-canvas-wrap');
  const stage = TT.qs('.hero-globe-stage');
  if (!wrap || !stage) return;

  const fallbackEl = TT.qs('#globe-fallback');
  const tooltipEl = TT.qs('#globe-tooltip');
  const cardEl = TT.qs('#globe-info-card');

  function showFallback() {
    wrap.classList.add('hidden');
    if (fallbackEl) {
      fallbackEl.classList.remove('hidden');
      const pills = fallbackEl.querySelector('.globe-fallback-pills');
      if (pills && !pills.children.length) {
        TT.DESTINATIONS.filter(d => d.globeMarker).forEach(d => {
          const a = TT.el('a', 'hfs-chip', `${d.flag} ${d.name}`);
          a.href = `destination.html?dest=${encodeURIComponent(d.slug)}`;
          pills.appendChild(a);
        });
      }
    }
  }

  let webglOk = false;
  try {
    const testCanvas = document.createElement('canvas');
    webglOk = !!(window.WebGLRenderingContext && (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl')));
  } catch {
    webglOk = false;
  }

  if (!webglOk || typeof THREE === 'undefined') {
    showFallback();
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const width = wrap.clientWidth || 500;
  const height = wrap.clientHeight || 500;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(0, 0.1, 3.08);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    showFallback();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0);
  if ('outputEncoding' in renderer && THREE.sRGBEncoding) {
    renderer.outputEncoding = THREE.sRGBEncoding;
  }
  wrap.innerHTML = '';
  // Re-attach UI overlays inside wrap
  if (tooltipEl) wrap.appendChild(tooltipEl);
  if (cardEl) wrap.appendChild(cardEl);
  const hintPill = TT.el('div', 'globe-hint-pill', '<span>Drag to rotate · Click marker</span>');
  wrap.appendChild(hintPill);
  wrap.insertBefore(renderer.domElement, wrap.firstChild);

  // Deterministic PRNG for detailed organic land/cloud textures
  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Detailed real-world continent polygons [lon, lat]
  const LANDMASSES = [
    // North America
    {
      pts: [[-168,65],[-162,70],[-150,71],[-138,70],[-126,71],[-110,73],[-95,74],[-82,70],[-64,65],[-55,52],[-60,46],[-67,44],[-70,41],[-75,36],[-81,30],[-80,25],[-82,27],[-88,29],[-94,29],[-97,26],[-96,19],[-90,21],[-87,21],[-84,14],[-83,10],[-78,8],[-80,7],[-85,10],[-92,15],[-104,19],[-106,23],[-112,28],[-110,23],[-115,28],[-117,32],[-122,37],[-124,43],[-124,48],[-132,55],[-140,60],[-152,60],[-162,56],[-166,60]],
      biome: 'temperate'
    },
    // Greenland
    {
      pts: [[-52,60],[-43,60],[-32,68],[-20,71],[-16,78],[-24,82],[-46,83],[-64,78],[-68,76],[-57,69]],
      biome: 'ice'
    },
    // Cuba / Caribbean
    { pts: [[-85,22],[-78,22],[-74,20],[-79,20]], biome: 'tropical' },
    // South America
    {
      pts: [[-78,9],[-73,11],[-68,11],[-61,10],[-52,5],[-49,0],[-41,-3],[-35,-6],[-36,-11],[-39,-16],[-40,-21],[-45,-24],[-49,-28],[-53,-34],[-58,-38],[-64,-42],[-66,-48],[-68,-54],[-73,-53],[-75,-46],[-73,-38],[-71,-30],[-70,-20],[-77,-12],[-81,-5],[-79,2]],
      biome: 'tropical'
    },
    // Europe
    {
      pts: [[-9,37],[-9,43],[-2,43],[1,43],[3,42],[5,43],[8,44],[9,44],[8,42],[12,44],[14,45],[14,41],[18,40],[16,38],[12,38],[15,40],[19,40],[22,37],[24,38],[26,41],[29,41],[28,44],[33,45],[38,46],[46,45],[50,48],[58,54],[60,64],[55,68],[42,67],[31,70],[25,71],[18,69],[12,65],[6,61],[5,59],[10,59],[11,56],[8,55],[8,54],[4,52],[1,51],[-4,48],[-2,44]],
      biome: 'temperate'
    },
    // UK & Ireland
    { pts: [[-6,50],[1,51],[1,53],[-1,56],[-3,58],[-6,58],[-5,54],[-4,51]], biome: 'temperate' },
    { pts: [[-10,52],[-6,52],[-6,55],[-9,55]], biome: 'temperate' },
    // Iceland
    { pts: [[-24,65],[-21,66],[-15,66],[-14,64],[-20,63],[-23,64]], biome: 'tundra' },
    // Africa
    {
      pts: [[-17,15],[-16,21],[-12,28],[-6,36],[3,37],[10,37],[12,33],[20,32],[25,31],[33,31],[36,24],[41,15],[43,12],[51,12],[49,5],[42,-1],[40,-10],[40,-16],[35,-22],[32,-28],[26,-34],[19,-35],[16,-29],[14,-20],[12,-12],[12,-5],[9,4],[3,6],[-5,5],[-11,6],[-16,12]],
      biome: 'africa'
    },
    // Madagascar
    { pts: [[44,-25],[47,-25],[50,-16],[49,-12],[45,-16]], biome: 'tropical' },
    // Eurasia / Asia + Middle East + India + SE Asia
    {
      pts: [[27,41],[35,36],[35,31],[34,29],[38,22],[43,13],[52,16],[59,22],[56,26],[50,29],[48,30],[54,25],[59,25],[67,25],[72,21],[73,16],[77,8],[80,13],[85,19],[89,22],[92,21],[96,16],[98,10],[103,2],[104,2],[104,10],[109,12],[108,18],[106,21],[114,22],[120,25],[122,31],[120,35],[122,38],[125,39],[128,35],[130,38],[135,43],[141,51],[140,56],[148,59],[158,60],[162,53],[156,51],[162,59],[172,62],[178,66],[168,69],[145,72],[125,73],[105,76],[85,73],[72,71],[60,69],[58,56],[52,47],[46,44],[39,42],[30,41]],
      biome: 'asia'
    },
    // Japan
    { pts: [[130,31],[132,33],[136,34],[140,36],[141,40],[140,42],[144,44],[141,45],[139,41],[137,37],[132,35],[130,33]], biome: 'temperate' },
    // Sri Lanka
    { pts: [[80,9],[82,8],[81,6],[79,7]], biome: 'tropical' },
    // Sumatra, Java, Borneo, Philippines
    { pts: [[95,5],[100,1],[106,-5],[104,-6],[97,1]], biome: 'tropical' },
    { pts: [[105,-6],[114,-8],[114,-7],[106,-6]], biome: 'tropical' },
    { pts: [[109,2],[117,6],[118,1],[115,-3],[110,-3]], biome: 'tropical' },
    { pts: [[120,18],[123,14],[126,7],[122,7],[120,13]], biome: 'tropical' },
    // Australia
    {
      pts: [[114,-22],[119,-20],[124,-16],[130,-12],[136,-12],[136,-15],[141,-17],[142,-11],[146,-18],[151,-23],[153,-28],[150,-36],[146,-39],[140,-38],[135,-34],[129,-32],[122,-34],[115,-34],[114,-27]],
      biome: 'australia'
    },
    // New Zealand
    { pts: [[173,-35],[178,-38],[176,-41],[172,-43],[168,-46],[166,-45],[170,-42],[173,-39],[174,-37]], biome: 'temperate' }
  ];

  // Build Realistic Albedo + Specular Ocean Mask + Cloud Textures
  function createPlanetTextures() {
    const W = 2048;
    const H = 1024;
    const rand = mulberry32(4207);

    // 1. Albedo Canvas (Oceans + Continents + Biomes + Mountain Chains + Ice)
    const albedo = document.createElement('canvas');
    albedo.width = W;
    albedo.height = H;
    const ctx = albedo.getContext('2d');

    // 2. Specular Canvas (White = Ocean water reflection, Dark = Matte land)
    const spec = document.createElement('canvas');
    spec.width = W;
    spec.height = H;
    const sctx = spec.getContext('2d');

    const toXY = (lon, lat) => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H];

    // Deep blue realistic ocean bathymetry
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, H);
    oceanGrad.addColorStop(0, '#16456d');
    oceanGrad.addColorStop(0.25, '#0b3d73');
    oceanGrad.addColorStop(0.5, '#083366');
    oceanGrad.addColorStop(0.75, '#0a3a70');
    oceanGrad.addColorStop(1, '#15446b');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle oceanic currents / depth variation
    for (let i = 0; i < 240; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const r = 35 + rand() * 140;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rand() > 0.5 ? 'rgba(20, 108, 178, 0.14)' : 'rgba(5, 32, 68, 0.18)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Specular base: reflective oceans
    sctx.fillStyle = '#686868';
    sctx.fillRect(0, 0, W, H);

    // Shallow turquoise coastal shelves around continents
    ctx.save();
    LANDMASSES.forEach(land => {
      ctx.beginPath();
      land.pts.forEach(([lon, lat], i) => {
        const [x, y] = toXY(lon, lat);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.strokeStyle = 'rgba(38, 166, 209, 0.42)';
      ctx.lineWidth = 14;
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.strokeStyle = 'rgba(64, 196, 224, 0.25)';
      ctx.lineWidth = 26;
      ctx.stroke();
    });
    ctx.restore();

    // Draw Continents with rich greens, browns, deserts & mountain detail
    LANDMASSES.forEach(land => {
      ctx.save();
      ctx.beginPath();
      land.pts.forEach(([lon, lat], i) => {
        const [x, y] = toXY(lon, lat);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();

      // Matte land in specular mask
      sctx.beginPath();
      land.pts.forEach(([lon, lat], i) => {
        const [x, y] = toXY(lon, lat);
        if (i === 0) sctx.moveTo(x, y);
        else sctx.lineTo(x, y);
      });
      sctx.closePath();
      sctx.fillStyle = '#0e0e0e';
      sctx.fill();

      // Base continent fill
      if (land.biome === 'ice') {
        ctx.fillStyle = '#e2eef8';
      } else if (land.biome === 'australia') {
        ctx.fillStyle = '#8b734b';
      } else if (land.biome === 'tropical') {
        ctx.fillStyle = '#2d6e3e';
      } else {
        ctx.fillStyle = '#387444';
      }
      ctx.fill();

      // Clip interior for organic biome mottling (forests, plains, deserts, mountains)
      ctx.clip();

      const xs = land.pts.map(p => toXY(p[0], p[1])[0]);
      const ys = land.pts.map(p => toXY(p[0], p[1])[1]);
      const minX = Math.min(...xs), maxX = Math.max(...xs);
      const minY = Math.min(...ys), maxY = Math.max(...ys);

      if (land.biome !== 'ice') {
        // Organic forest & grassland patches
        const patchCount = Math.max(25, Math.floor(((maxX - minX) * (maxY - minY)) / 420));
        for (let i = 0; i < patchCount; i++) {
          const px = minX + rand() * (maxX - minX);
          const py = minY + rand() * (maxY - minY);
          const pr = 10 + rand() * 38;
          const lat = 90 - (py / H) * 180;
          const lon = (px / W) * 360 - 180;

          let color = '#2f6e3b';
          // Subtropical desert belts (Sahara, Arabia, Central Asia, Outback, SW US)
          const isSaharaArabia = lat > 14 && lat < 34 && lon > -14 && lon < 62;
          const isCentralAsia = lat > 34 && lat < 47 && lon > 54 && lon < 105;
          const isOutback = lat < -18 && lat > -32 && lon > 116 && lon < 142;
          const isHimalayaAlps = (lat > 27 && lat < 37 && lon > 72 && lon < 98) || (lat > 45 && lat < 48 && lon > 5 && lon < 14);
          const isTundra = Math.abs(lat) > 58;

          if (isHimalayaAlps) {
            color = rand() > 0.45 ? '#8f7d6a' : '#cfdbe6';
          } else if (isSaharaArabia || isOutback) {
            color = rand() > 0.35 ? '#b8945f' : '#9c7847';
          } else if (isCentralAsia) {
            color = rand() > 0.45 ? '#9e8458' : '#657a49';
          } else if (isTundra) {
            color = rand() > 0.5 ? '#596e54' : '#7b8772';
          } else {
            const greens = ['#235a32', '#2f6f3d', '#3f8449', '#55874a', '#6d7c4c'];
            color = greens[Math.floor(rand() * greens.length)];
          }

          const rg = ctx.createRadialGradient(px, py, 0, px, py, pr);
          rg.addColorStop(0, color);
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = 0.72;
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // Crisp natural coastline edge
      ctx.strokeStyle = 'rgba(214, 232, 200, 0.32)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    });

    // Polar Ice Caps (Antarctica + High Arctic)
    const northIce = ctx.createLinearGradient(0, 0, 0, H * 0.085);
    northIce.addColorStop(0, '#eef5fc');
    northIce.addColorStop(0.7, 'rgba(226, 239, 250, 0.85)');
    northIce.addColorStop(1, 'rgba(226, 239, 250, 0)');
    ctx.fillStyle = northIce;
    ctx.fillRect(0, 0, W, H * 0.085);

    const southIce = ctx.createLinearGradient(0, H * 0.87, 0, H);
    southIce.addColorStop(0, 'rgba(235, 243, 252, 0)');
    southIce.addColorStop(0.35, 'rgba(235, 243, 252, 0.9)');
    southIce.addColorStop(1, '#f4f8fc');
    ctx.fillStyle = southIce;
    ctx.fillRect(0, H * 0.87, W, H * 0.13);

    sctx.fillStyle = '#1a1a1a';
    sctx.fillRect(0, 0, W, H * 0.06);
    sctx.fillRect(0, H * 0.90, W, H * 0.10);

    // 3. Soft White Cloud Layer Texture
    const clouds = document.createElement('canvas');
    clouds.width = W;
    clouds.height = H;
    const cctx = clouds.getContext('2d');
    cctx.clearRect(0, 0, W, H);

    for (let i = 0; i < 420; i++) {
      const cx = rand() * W;
      const cy = H * 0.06 + rand() * (H * 0.88);
      const rx = 18 + rand() * 75;
      const ry = 7 + rand() * 22;
      const angle = (rand() - 0.5) * 0.55;
      cctx.save();
      cctx.translate(cx, cy);
      cctx.rotate(angle);
      const cg = cctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      cg.addColorStop(0, `rgba(255, 255, 255, ${0.14 + rand() * 0.24})`);
      cg.addColorStop(0.6, 'rgba(244, 248, 255, 0.08)');
      cg.addColorStop(1, 'rgba(255, 255, 255, 0)');
      cctx.fillStyle = cg;
      cctx.scale(1, ry / rx);
      cctx.beginPath();
      cctx.arc(0, 0, rx, 0, Math.PI * 2);
      cctx.fill();
      cctx.restore();
    }

    const albedoTex = new THREE.CanvasTexture(albedo);
    albedoTex.anisotropy = 8;
    const specTex = new THREE.CanvasTexture(spec);
    const cloudTex = new THREE.CanvasTexture(clouds);
    cloudTex.anisotropy = 4;

    return { albedoTex, specTex, cloudTex };
  }

  const { albedoTex, specTex, cloudTex } = createPlanetTextures();

  // Earth Root Group
  const earthGroup = new THREE.Group();
  scene.add(earthGroup);

  // Subtle axial tilt (23.4° feel, restrained for balanced hero view)
  earthGroup.rotation.z = 0.12;

  // Main Earth Sphere
  const earthGeo = new THREE.SphereGeometry(1, 72, 72);
  const earthMat = new THREE.MeshPhongMaterial({
    map: albedoTex,
    specularMap: specTex,
    specular: new THREE.Color('#6fb5ff'),
    shininess: 22,
    bumpMap: albedoTex,
    bumpScale: 0.012
  });
  const earthMesh = new THREE.Mesh(earthGeo, earthMat);
  earthGroup.add(earthMesh);

  // Moving White Cloud Layer Sphere
  const cloudGeo = new THREE.SphereGeometry(1.016, 64, 64);
  const cloudMat = new THREE.MeshPhongMaterial({
    map: cloudTex,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });
  const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
  earthGroup.add(cloudMesh);

  // Attempt optional upgrade to NASA photographic Earth textures when CDN allows CORS
  const texLoader = new THREE.TextureLoader();
  texLoader.setCrossOrigin('anonymous');
  texLoader.load(
    'https://unpkg.com/three-globe@2.31.1/example/img/earth-blue-marble.jpg',
    (photoTex) => {
      photoTex.anisotropy = 8;
      earthMat.map = photoTex;
      earthMat.bumpMap = photoTex;
      earthMat.needsUpdate = true;
    },
    undefined,
    () => {
      // Keep vibrant procedural Earth texture seamlessly
    }
  );
  texLoader.load(
    'https://unpkg.com/three-globe@2.31.1/example/img/earth-clouds.png',
    (realClouds) => {
      cloudMat.map = realClouds;
      cloudMat.opacity = 0.42;
      cloudMat.needsUpdate = true;
    },
    undefined,
    () => {}
  );

  // Natural Atmospheric Blue Limb Glow (tight rim, no oversized cyan halo)
  const atmosGeo = new THREE.SphereGeometry(1.065, 64, 64);
  const atmosMat = new THREE.ShaderMaterial({
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPositionNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPositionNormal = normalize((modelViewMatrix * vec4(position, 1.0)).xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vPositionNormal;
      void main() {
        float rim = clamp(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
        float intensity = pow(rim, 3.6);
        gl_FragColor = vec4(0.32, 0.68, 1.0, 1.0) * intensity * 0.72;
      }
    `,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false
  });
  scene.add(new THREE.Mesh(atmosGeo, atmosMat));

  // Subtle Space Stars & Dust Particles
  const starCount = 700;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 7 + Math.random() * 16;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    starPos[i * 3 + 2] = r * Math.cos(phi);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xE8EDF2,
    size: 0.036,
    transparent: true,
    opacity: 0.7
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Soft Sunlight + Cinematic Space Fill Lighting
  scene.add(new THREE.AmbientLight(0x9fb8d8, 0.62));
  const sunLight = new THREE.DirectionalLight(0xfff7e6, 1.48);
  sunLight.position.set(4.5, 2.2, 3.8);
  scene.add(sunLight);
  const rimLight = new THREE.DirectionalLight(0x61a5ff, 0.45);
  rimLight.position.set(-4, -1.5, -2.5);
  scene.add(rimLight);

  // Convert Lat/Lon to 3D Sphere Position
  function latLonToVec3(lat, lon, radius = 1.022) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    return new THREE.Vector3(
      -radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    );
  }

  // Destination Markers (India, Japan, Switzerland, Italy, Maldives, Iceland, New Zealand, Australia)
  const markerMeshes = [];
  const pulseRings = [];
  const markersBySlug = {};
  const globeDests = TT.DESTINATIONS.filter(d => d.globeMarker);

  globeDests.forEach((dest) => {
    const pos = latLonToVec3(dest.coords[0], dest.coords[1], 1.024);

    // Core glowing pin
    const dotGeo = new THREE.SphereGeometry(0.021, 16, 16);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xFFD166 });
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.copy(pos);
    dot.userData = { dest, baseScale: 1 };
    earthGroup.add(dot);
    markerMeshes.push(dot);
    markersBySlug[dest.slug] = { dest, pos, dot };

    // Subtle outer pulse ring
    const ringGeo = new THREE.RingGeometry(0.027, 0.04, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x61D9E8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.78
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.copy(pos);
    ring.lookAt(pos.clone().multiplyScalar(2));
    ring.userData = { phase: Math.random() * Math.PI * 2 };
    earthGroup.add(ring);
    pulseRings.push(ring);
  });

  // Animated Flight Connection Arcs Between Selected Destinations
  const arcRoutes = [
    ['switzerland', 'italy'],
    ['switzerland', 'iceland'],
    ['switzerland', 'india'],
    ['india', 'maldives'],
    ['india', 'japan'],
    ['japan', 'australia'],
    ['australia', 'new-zealand']
  ];
  const arcTravelers = [];

  arcRoutes.forEach(([fromSlug, toSlug], idx) => {
    const a = markersBySlug[fromSlug];
    const b = markersBySlug[toSlug];
    if (!a || !b) return;

    const start = a.pos.clone().normalize();
    const end = b.pos.clone().normalize();
    const dist = start.distanceTo(end);
    const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1.04 + dist * 0.24);

    const curve = new THREE.QuadraticBezierCurve3(
      start.clone().multiplyScalar(1.022),
      mid,
      end.clone().multiplyScalar(1.022)
    );
    const points = curve.getPoints(48);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.36
    });
    const arcLine = new THREE.Line(lineGeo, lineMat);
    earthGroup.add(arcLine);

    // Animated pulse dot travelling along the arc
    const pGeo = new THREE.SphereGeometry(0.011, 10, 10);
    const pMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const pMesh = new THREE.Mesh(pGeo, pMat);
    earthGroup.add(pMesh);
    arcTravelers.push({
      mesh: pMesh,
      curve,
      lineMat,
      fromSlug,
      toSlug,
      t: (idx * 0.17) % 1,
      speed: 0.0032
    });
  });

  // Initial orientation showcasing Europe, Africa, India & Asia
  earthGroup.rotation.y = -2.25;
  earthGroup.rotation.x = 0.24;

  // Interactive Drag + Raycasting + Smooth Auto-Rotation Resume
  let isDragging = false;
  let dragDistance = 0;
  let prevX = 0, prevY = 0;
  let velX = 0, velY = 0;
  let targetRotX = earthGroup.rotation.x;
  let targetRotY = earthGroup.rotation.y;
  let focusAnimating = false;
  let activeSlug = null;

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  function updatePointer(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  function shortestAngleDelta(current, target) {
    const twoPi = Math.PI * 2;
    let delta = (target - current) % twoPi;
    if (delta > Math.PI) delta -= twoPi;
    if (delta < -Math.PI) delta += twoPi;
    return delta;
  }

  function showDestCard(dest) {
    if (!cardEl || !dest) return;
    cardEl.innerHTML = `
      <button type="button" class="gic-close" aria-label="Close destination card">✕</button>
      <img src="${dest.img}" alt="${TT.sanitize(dest.name)}" class="gic-img"/>
      <div class="gic-body">
        <span class="gic-country">${dest.flag} ${TT.sanitize(dest.country)}</span>
        <div class="gic-title">${TT.sanitize(dest.name)}</div>
        <p class="gic-desc">${TT.sanitize(dest.desc)}</p>
        <div class="gic-actions">
          <a href="destination.html?dest=${encodeURIComponent(dest.slug)}" class="btn btn-primary btn-sm">Explore →</a>
          <a href="planner.html?dest=${encodeURIComponent(dest.slug)}" class="dc-explore-link">Plan Trip</a>
        </div>
      </div>
    `;
    cardEl.classList.remove('hidden');
    cardEl.querySelector('.gic-close')?.addEventListener('click', () => {
      cardEl.classList.add('hidden');
      activeSlug = null;
      updateSelectedHighlights();
    });
  }

  function updateSelectedHighlights() {
    markerMeshes.forEach(m => {
      const isSelected = m.userData.dest.slug === activeSlug;
      m.material.color.setHex(isSelected ? 0xFFFFFF : 0xFFD166);
      m.userData.baseScale = isSelected ? 1.55 : 1;
    });
    arcTravelers.forEach(a => {
      const connected = activeSlug && (a.fromSlug === activeSlug || a.toSlug === activeSlug);
      a.lineMat.opacity = connected ? 0.85 : 0.34;
      a.lineMat.color.setHex(connected ? 0xFFD166 : 0x7dd3fc);
    });
  }

  function focusOnDestination(dest) {
    const [lat, lon] = dest.coords;
    const theta = (lon + 180) * (Math.PI / 180);
    const desiredY = theta - Math.PI / 2;
    targetRotY = earthGroup.rotation.y + shortestAngleDelta(earthGroup.rotation.y, desiredY);
    targetRotX = Math.max(-0.85, Math.min(0.85, (lat * Math.PI) / 180 * 0.6));
    focusAnimating = true;
    activeSlug = dest.slug;
    updateSelectedHighlights();
    showDestCard(dest);
  }

  TT.focusGlobeDestination = (slug) => {
    const dest = TT.getDestBySlug(slug);
    if (dest) focusOnDestination(dest);
  };

  renderer.domElement.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragDistance = 0;
    prevX = e.clientX;
    prevY = e.clientY;
    focusAnimating = false;
  });

  window.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      dragDistance += Math.abs(dx) + Math.abs(dy);
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.0052;
      velX = dy * 0.0042;
      earthGroup.rotation.y += velY;
      earthGroup.rotation.x = Math.max(-0.88, Math.min(0.88, earthGroup.rotation.x + velX));
      return;
    }

    const local = updatePointer(e.clientX, e.clientY);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(markerMeshes, false);

    if (hits.length > 0) {
      const dest = hits[0].object.userData.dest;
      renderer.domElement.style.cursor = 'pointer';
      if (tooltipEl) {
        tooltipEl.textContent = `${dest.flag} ${dest.name}`;
        tooltipEl.style.left = `${local.x}px`;
        tooltipEl.style.top = `${local.y}px`;
        tooltipEl.classList.remove('hidden');
      }
    } else {
      renderer.domElement.style.cursor = 'grab';
      tooltipEl?.classList.add('hidden');
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    if (dragDistance < 7) {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(markerMeshes, false);
      if (hits.length > 0) {
        focusOnDestination(hits[0].object.userData.dest);
      }
    }
  });

  const onResize = () => {
    const w = wrap.clientWidth || 420;
    const h = wrap.clientHeight || 420;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', onResize);

  // Continuous 360° smooth rotation loop
  let clock = 0;
  function animate() {
    requestAnimationFrame(animate);
    clock += 0.02;

    if (!isDragging) {
      if (focusAnimating) {
        earthGroup.rotation.y += (targetRotY - earthGroup.rotation.y) * 0.075;
        earthGroup.rotation.x += (targetRotX - earthGroup.rotation.x) * 0.075;
        if (Math.abs(targetRotY - earthGroup.rotation.y) < 0.004 && Math.abs(targetRotX - earthGroup.rotation.x) < 0.004) {
          focusAnimating = false;
        }
      } else {
        // Auto-resume smooth continuous 360° rotation after drag inertia settles
        const autoSpeed = reducedMotion ? 0 : 0.0018;
        earthGroup.rotation.y += velY + autoSpeed;
        earthGroup.rotation.x = Math.max(-0.88, Math.min(0.88, earthGroup.rotation.x + velX));
        velX *= 0.93;
        velY *= 0.93;
      }
    }

    if (!reducedMotion) {
      // Gentle cloud drift & slow space starfield drift
      cloudMesh.rotation.y += 0.00045;
      stars.rotation.y += 0.00025;

      // Marker pulse & selection scale animation
      markerMeshes.forEach(m => {
        const targetS = m.userData.baseScale || 1;
        m.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), 0.12);
      });

      pulseRings.forEach((ring) => {
        const s = 1 + 0.65 * (0.5 + 0.5 * Math.sin(clock * 2.1 + ring.userData.phase));
        ring.scale.set(s, s, 1);
        ring.material.opacity = 0.8 - 0.52 * (s - 1);
      });

      // Route pulse dots travelling along curved arcs
      arcTravelers.forEach(a => {
        a.t = (a.t + a.speed) % 1;
        a.mesh.position.copy(a.curve.getPoint(a.t));
      });
    }

    renderer.render(scene, camera);
  }
  animate();
};
