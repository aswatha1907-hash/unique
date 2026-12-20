/* ============================================================
   TRIP TALES — Complete Vanilla JS v3.0
   script.js — Premium UI interactions, PHP API integration,
   multi-step planner, auth, budget calculator, confetti
   ============================================================ */

'use strict';

/* ============================================================
   CONFIGURATION
   ============================================================ */
const PHP_BASE = 'php'; // Relative path to PHP folder
const DEMO_MODE = true; // Set false when XAMPP+MySQL is running

/* ============================================================
   DESTINATION DATA — India + International
   ============================================================ */
const DESTINATIONS = [
  {
    id:1, name:'Ooty', region:'Tamil Nadu', country:'India', flag:'🇮🇳',
    desc:'The "Queen of Hill Stations" perched in the Nilgiri Mountains with rolling tea gardens, a UNESCO toy train, and misty valleys straight out of a painting.',
    img:'https://images.unsplash.com/photo-1580181283979-c51d2a2b2e98?w=600&q=80',
    budget:6000, budgetLabel:'₹4,000–₹8,000/person (est.)', season:'Oct – Jun', type:'Hills', tags:['Hills','Nature'],
    attractions:['Ooty Lake','Botanical Gardens','Nilgiri Toy Train','Doddabetta Peak']
  },
  {
    id:2, name:'Munnar', region:'Kerala', country:'India', flag:'🇮🇳',
    desc:'An emerald paradise of rolling tea estates, mist-draped mountains, and shimmering waterfalls — Kerala\'s crown jewel for nature lovers.',
    img:'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=600&q=80',
    budget:9000, budgetLabel:'₹6,000–₹12,000/person (est.)', season:'Sep – Mar', type:'Nature', tags:['Hills','Nature'],
    attractions:['Tea Museum','Eravikulam National Park','Attukad Waterfalls','Mattupetty Dam']
  },
  {
    id:3, name:'Goa', region:'Goa', country:'India', flag:'🇮🇳',
    desc:'India\'s beloved beach paradise with golden sands, Portuguese heritage, vibrant nightlife, and the freshest seafood you\'ll ever taste.',
    img:'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80',
    budget:13000, budgetLabel:'₹8,000–₹18,000/person (est.)', season:'Nov – Feb', type:'Beach', tags:['Beach','Heritage'],
    attractions:['Calangute Beach','Old Goa Churches','Dudhsagar Falls','Anjuna Flea Market']
  },
  {
    id:4, name:'Manali', region:'Himachal Pradesh', country:'India', flag:'🇮🇳',
    desc:'The adventure capital of India in the majestic Kullu Valley — ski on Rohtang Pass, go rafting, or soak in sublime Himalayan grandeur.',
    img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    budget:15000, budgetLabel:'₹10,000–₹20,000/person (est.)', season:'Oct – Jun', type:'Adventure', tags:['Hills','Adventure'],
    attractions:['Rohtang Pass','Solang Valley','Hadimba Temple','Old Manali']
  },
  {
    id:5, name:'Bali', region:'Bali', country:'Indonesia', flag:'🇮🇩',
    desc:'Island of the Gods — ancient terraced rice fields, spiritual temples, world-class surf beaches, and a vibrant arts & wellness scene.',
    img:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
    budget:55000, budgetLabel:'~₹35,000–₹80,000/person (est.)', season:'Apr – Oct', type:'Beach', tags:['Beach','Culture','Nature'],
    attractions:['Tanah Lot Temple','Ubud Rice Terraces','Uluwatu Temple','Seminyak Beach']
  },
  {
    id:6, name:'Switzerland', region:'Swiss Alps', country:'Switzerland', flag:'🇨🇭',
    desc:'Alpine grandeur beyond compare — snow-capped peaks, pristine glacier lakes, Michelin-starred cuisine, and world-famous watchmaking heritage.',
    img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    budget:185000, budgetLabel:'~₹1.2L–₹2.5L/person (est.)', season:'Jun – Sep, Dec – Feb', type:'Adventure', tags:['Adventure','Nature','Culture'],
    attractions:['Jungfraujoch','Lake Geneva','Interlaken','Zurich Old Town']
  },
  {
    id:7, name:'Paris', region:'Île-de-France', country:'France', flag:'🇫🇷',
    desc:'The eternal City of Light — Impressionist art, haute couture fashion, legendary cuisine, and timeless romantic boulevards that enchant every visitor.',
    img:'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80',
    budget:150000, budgetLabel:'~₹1L–₹2L/person (est.)', season:'Apr – Oct', type:'Heritage', tags:['Culture','Heritage'],
    attractions:['Eiffel Tower','Louvre Museum','Palace of Versailles','Montmartre']
  },
  {
    id:8, name:'Kyoto', region:'Kansai', country:'Japan', flag:'🇯🇵',
    desc:'Japan\'s ancient cultural soul — geishas in silk kimonos, zen rock gardens, 1,600 Buddhist temples, and cherry blossom festivals that stop time.',
    img:'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80',
    budget:135000, budgetLabel:'~₹90,000–₹1.8L/person (est.)', season:'Mar – May, Oct – Nov', type:'Heritage', tags:['Culture','Heritage','Nature'],
    attractions:['Fushimi Inari Shrine','Arashiyama Bamboo Grove','Kinkaku-ji','Gion District']
  },
  {
    id:9, name:'Jaipur', region:'Rajasthan', country:'India', flag:'🇮🇳',
    desc:'The magnificent "Pink City" — a living museum of Rajput royalty with towering forts, ornate palaces, vibrant bazaars, and unrivalled hospitality.',
    img:'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=600&q=80',
    budget:10000, budgetLabel:'₹6,000–₹14,000/person (est.)', season:'Oct – Mar', type:'Heritage', tags:['Heritage','Adventure'],
    attractions:['Amber Fort','Hawa Mahal','City Palace','Jantar Mantar']
  },
  {
    id:10, name:'Rishikesh', region:'Uttarakhand', country:'India', flag:'🇮🇳',
    desc:'The "Yoga Capital of the World" on the banks of the sacred Ganges — exhilarating river rafting by day, celestial Ganga Aarti by evening.',
    img:'https://images.unsplash.com/photo-1591648284-6cb62be9e85b?w=600&q=80',
    budget:8000, budgetLabel:'₹5,000–₹12,000/person (est.)', season:'Sep – Jun', type:'Adventure', tags:['Adventure','Nature'],
    attractions:['Laxman Jhula','River Rafting','Ganga Aarti','Beatles Ashram']
  },
  {
    id:11, name:'Udaipur', region:'Rajasthan', country:'India', flag:'🇮🇳',
    desc:'The "City of Lakes" — shimmering lake palaces, sunset-painted waters, flower-filled gardens, and an old-world romance that lingers forever.',
    img:'https://images.unsplash.com/photo-1512431128-2823-9b5d0c3a7e8e?w=600&q=80',
    budget:12000, budgetLabel:'₹8,000–₹16,000/person (est.)', season:'Sep – Mar', type:'Heritage', tags:['Heritage','Nature'],
    attractions:['City Palace','Lake Pichola','Jag Mandir','Saheliyon-ki-Bari']
  },
  {
    id:12, name:'Andaman Islands', region:'Andaman & Nicobar', country:'India', flag:'🇮🇳',
    desc:'A tropical paradise of crystal-clear turquoise waters, brilliant coral reefs, and pristine white-sand beaches — India\'s best-kept secret.',
    img:'https://images.unsplash.com/photo-1573483588893-6b7ce8fe2b77?w=600&q=80',
    budget:20000, budgetLabel:'₹14,000–₹25,000/person (est.)', season:'Nov – Apr', type:'Beach', tags:['Beach','Adventure'],
    attractions:['Radhanagar Beach','Cellular Jail','Havelock Island','Scuba Diving']
  }
];

/* ============================================================
   ACTIVITY TEMPLATES (rule-based itinerary generator)
   ============================================================ */
const ACTIVITIES = {
  'Ooty': [
    {time:'07:00',title:'Sunrise at Doddabetta Peak',category:'sightseeing',notes:'Highest Nilgiri peak — arrive early!'},
    {time:'09:30',title:'Breakfast at local café — try Nilgiri tea',category:'food',notes:'Famous for fresh-brewed tea'},
    {time:'11:00',title:'Botanical Gardens walk',category:'sightseeing',notes:'Over 650 plant species'},
    {time:'13:30',title:'Ooty Lake boating & lunch',category:'relaxation',notes:'Row boats and pedal boats available'},
    {time:'16:00',title:'Nilgiri Toy Train ride',category:'adventure',notes:'UNESCO World Heritage railway'},
    {time:'19:00',title:'Shop for chocolates & Nilgiri tea',category:'shopping',notes:'Ooty chocolate — must-buy souvenir'}
  ],
  'Munnar': [
    {time:'06:00',title:'Sunrise at Top Station',category:'sightseeing',notes:'Spectacular views over Kerala and TN'},
    {time:'09:00',title:'Tea Museum & tea tasting',category:'sightseeing',notes:'Learn the full tea-making process'},
    {time:'11:30',title:'Walk through rolling tea estates',category:'sightseeing',notes:'Guided trails available'},
    {time:'13:00',title:'Traditional Kerala sadya lunch',category:'food',notes:'Banana-leaf meal with 20+ dishes'},
    {time:'15:00',title:'Eravikulam NP — Nilgiri Tahr',category:'adventure',notes:'Spot the endangered mountain goat'},
    {time:'18:00',title:'Attukad Waterfalls visit',category:'sightseeing',notes:'Cascading falls through dense forest'}
  ],
  'Goa': [
    {time:'08:00',title:'Morning at Calangute Beach',category:'relaxation',notes:'Most popular beach in North Goa'},
    {time:'11:00',title:'Old Goa churches tour',category:'sightseeing',notes:'Basilica of Bom Jesus — UNESCO site'},
    {time:'13:30',title:'Seafood lunch at a beach shack',category:'food',notes:'Fish curry rice — the Goan staple!'},
    {time:'16:00',title:'Sunset cruise on the Mandovi River',category:'relaxation',notes:'Live music and traditional dance'},
    {time:'19:30',title:'Anjuna Night Market shopping',category:'shopping',notes:'Crafts, jewellery and local art'},
    {time:'21:00',title:'Dinner at Beach Road restaurant',category:'food',notes:'Try sorpotel or Goan xacuti'}
  ],
  'Manali': [
    {time:'07:00',title:'Rohtang Pass snow excursion',category:'adventure',notes:'Book permit in advance — stunning views'},
    {time:'11:00',title:'Solang Valley adventure activities',category:'adventure',notes:'Paragliding, zorbing, ATV rides'},
    {time:'14:00',title:'Lunch at Drifters Café',category:'food',notes:'Famous for wood-fired pizza and momos'},
    {time:'16:00',title:'Hadimba Devi Temple visit',category:'sightseeing',notes:'Unique wooden pagoda in cedar forest'},
    {time:'18:00',title:'Old Manali market stroll',category:'shopping',notes:'Warm woollens and Tibetan crafts'},
    {time:'20:00',title:'Riverside bonfire & dinner at camp',category:'relaxation',notes:'Himalayan camp experience'}
  ],
  'Bali': [
    {time:'06:30',title:'Mount Batur sunrise trek',category:'adventure',notes:'Active volcano — magical sunrise views'},
    {time:'10:00',title:'Ubud Sacred Monkey Forest',category:'sightseeing',notes:'Ancient temple in lush jungle'},
    {time:'12:30',title:'Nasi goreng & satay lunch in Ubud',category:'food',notes:'Try authentic Balinese cuisine'},
    {time:'14:30',title:'Tegallalang Rice Terrace walk',category:'nature',notes:'UNESCO-listed cascading terraces'},
    {time:'17:00',title:'Tanah Lot Temple at sunset',category:'sightseeing',notes:'Most iconic temple in Bali'},
    {time:'19:30',title:'Kecak fire dance performance',category:'sightseeing',notes:'Traditional Balinese dance drama'}
  ],
  'Switzerland': [
    {time:'08:00',title:'Jungfraujoch — Top of Europe',category:'adventure',notes:'Cogwheel train to 3,454m — breathtaking!'},
    {time:'12:00',title:'Swiss fondue & rösti lunch',category:'food',notes:'Traditional mountain cuisine'},
    {time:'14:00',title:'Lake Thun boat cruise',category:'relaxation',notes:'Serene alpine lake with castle views'},
    {time:'16:30',title:'Interlaken paragliding',category:'adventure',notes:'Tandem flight over snow-capped Alps'},
    {time:'19:00',title:'Zurich Old Town evening stroll',category:'sightseeing',notes:'Cobblestone lanes and waterfront'},
    {time:'21:00',title:'Swiss chocolate & cheese tasting',category:'food',notes:'Famous Swiss chocolate shops'}
  ],
  'Paris': [
    {time:'08:00',title:'Eiffel Tower — early morning visit',category:'sightseeing',notes:'Buy tickets online — skip queues!'},
    {time:'10:30',title:'Café au lait & croissant breakfast',category:'food',notes:'Any Parisian café will be perfect'},
    {time:'11:30',title:'Louvre Museum — top highlights',category:'sightseeing',notes:'3+ hours for key works — plan ahead'},
    {time:'14:30',title:'Stroll along the Seine River',category:'relaxation',notes:'UNESCO World Heritage riverbanks'},
    {time:'16:00',title:'Montmartre & Sacré-Cœur',category:'sightseeing',notes:'Artists\' quarter with panoramic views'},
    {time:'19:30',title:'French dinner in Saint-Germain',category:'food',notes:'Try steak frites or coq au vin'}
  ],
  'Kyoto': [
    {time:'06:00',title:'Fushimi Inari — thousand torii gates',category:'sightseeing',notes:'Visit at dawn to beat the crowds'},
    {time:'09:00',title:'Arashiyama Bamboo Grove walk',category:'nature',notes:'Otherworldly towering bamboo forest'},
    {time:'11:00',title:'Tenryu-ji Zen Garden visit',category:'sightseeing',notes:'UNESCO site — stunning raked gravel garden'},
    {time:'13:00',title:'Kaiseki lunch — traditional Kyoto cuisine',category:'food',notes:'Multi-course seasonal menu — a true art form'},
    {time:'15:00',title:'Gion District geisha spotting',category:'culture',notes:'Late afternoon for best chance of sighting'},
    {time:'18:00',title:'Kinkaku-ji Golden Pavilion at dusk',category:'sightseeing',notes:'Temple of the Golden Pavilion — icon of Japan'}
  ],
  'Jaipur': [
    {time:'06:30',title:'Amber Fort guided tour',category:'sightseeing',notes:'Book a guide for the best stories'},
    {time:'10:00',title:'Hawa Mahal photo stop',category:'sightseeing',notes:'Best shot from the street opposite'},
    {time:'12:00',title:'Thali lunch at Chokhi Dhani',category:'food',notes:'Authentic Rajasthani village cuisine'},
    {time:'14:30',title:'City Palace museum',category:'sightseeing',notes:'Royal collections and stunning architecture'},
    {time:'17:00',title:'Jantar Mantar observatory',category:'sightseeing',notes:'UNESCO — world\'s largest sundial'},
    {time:'19:00',title:'Johari Bazaar for gems & jewellery',category:'shopping',notes:'Jaipur is world-famous for precious stones'}
  ],
  'Rishikesh': [
    {time:'05:30',title:'Ganga Aarti at Parmarth Niketan',category:'sightseeing',notes:'Divine experience — arrive early'},
    {time:'08:00',title:'Yoga & meditation class',category:'relaxation',notes:'Multiple ashrams offer drop-in classes'},
    {time:'10:00',title:'River rafting on the Ganges',category:'adventure',notes:'Grade 3–4 rapids — truly thrilling!'},
    {time:'13:00',title:'Maggi and chai at Chotiwala',category:'food',notes:'Famous riverside restaurant since 1958'},
    {time:'15:00',title:'Laxman Jhula & Beatles Ashram',category:'sightseeing',notes:'Where the Beatles stayed in 1968'},
    {time:'19:00',title:'Evening Ganga Aarti',category:'sightseeing',notes:'Hundreds of lit diyas on the holy river'}
  ],
  'Udaipur': [
    {time:'07:30',title:'Sunrise boat ride on Lake Pichola',category:'relaxation',notes:'City Palace mirrored in still water'},
    {time:'10:00',title:'City Palace museum tour',category:'sightseeing',notes:'Largest palace complex in Rajasthan'},
    {time:'13:00',title:'Royal Thali lunch — dal baati churma',category:'food',notes:'Authentic Rajasthani feast'},
    {time:'15:00',title:'Saheliyon-ki-Bari garden',category:'sightseeing',notes:'Garden of the Maids of Honour'},
    {time:'17:00',title:'Jag Mandir Island visit',category:'sightseeing',notes:'Palace island on Lake Pichola'},
    {time:'19:00',title:'Bagore ki Haveli folk dance show',category:'sightseeing',notes:'Traditional Rajasthani folk performances'}
  ],
  'Andaman Islands': [
    {time:'08:00',title:'Cellular Jail tour & light show',category:'sightseeing',notes:'Powerful reminder of India\'s freedom struggle'},
    {time:'11:00',title:'Radhanagar Beach swim',category:'relaxation',notes:'Consistently ranked among Asia\'s best'},
    {time:'13:30',title:'Seafood lunch — fresh lobster & fish',category:'food',notes:'Port Blair seafood market is excellent'},
    {time:'15:30',title:'Scuba diving or snorkelling',category:'adventure',notes:'Vivid coral reefs teeming with sea life'},
    {time:'18:00',title:'Sunset at Chidiya Tapu',category:'sightseeing',notes:'Bird sanctuary with dramatic sunsets'},
    {time:'20:00',title:'Night market — shell craft shopping',category:'shopping',notes:'Andamani jewellery and sea-shell crafts'}
  ]
};

/* ============================================================
   STATIC DATA: TIPS, PACKING, FAQS
   ============================================================ */
const TIPS_DATA = [
  {icon:'🛡️',title:'Buy Travel Insurance',text:'Always purchase travel insurance before your trip. It covers medical emergencies, trip cancellations, and lost luggage.'},
  {icon:'💊',title:'Pack a First Aid Kit',text:'Include ORS packets, paracetamol, antacids, band-aids, antiseptic cream, and all personal medications.'},
  {icon:'🌧️',title:'Check the Weather',text:'India has diverse microclimates. Always check the local forecast 3–4 days before departure and pack accordingly.'},
  {icon:'📱',title:'Download Offline Maps',text:'Download your destination on Google Maps before leaving. Mobile data can be unreliable in hill stations and remote areas.'},
  {icon:'💰',title:'Carry Cash + UPI',text:'Rural areas and small vendors may not accept cards. Keep ₹2,000–₹5,000 cash and make sure UPI apps are ready.'},
  {icon:'🎒',title:'Pack Light & Smart',text:'Use a 40-litre backpack for trips up to 5 days. Roll clothes, use packing cubes, and leave space for souvenirs.'},
  {icon:'🍽️',title:'Eat Local & Safely',text:'Eat at busy, well-reviewed local restaurants. Avoid raw salads in unfamiliar places. Street food with high turnover is usually safe.'},
  {icon:'🚌',title:'Book Transport Early',text:'Book trains on IRCTC 60–120 days ahead. Buses fill up quickly in peak season. Use RedBus for state bus bookings.'},
  {icon:'📸',title:'Respect Photography Rules',text:'Ask before photographing people or religious sites. Many temples prohibit cameras inside. Always respect local customs.'}
];

const PACKING_DATA = {
  '🧳 Essentials': ['Passport / Aadhar Card','Travel Insurance docs','Tickets & bookings printout','Emergency contact list','Power bank (20,000mAh)','Universal adapter'],
  '👕 Clothing': ['T-shirts / Shirts (×3)','Trousers / Shorts (×2)','Light jacket or fleece','Rain poncho / Umbrella','Comfortable walking shoes','Flip-flops / Sandals','Warm socks (×3)','Sunglasses & hat'],
  '🏥 Health & Hygiene': ['Personal medicines','ORS Sachets','Sunscreen SPF 50+','Mosquito repellent','Hand sanitiser','Tissue paper / Wet wipes','Band-aids & antiseptic','Antacid tablets'],
  '📱 Tech & Gadgets': ['Smartphone + charger','Camera (optional)','Earphones / Headphones','Offline maps downloaded','Emergency SOS enabled','Portable speaker (optional)'],
  '💼 Day Pack Items': ['Water bottle (1L+)','Healthy snacks','Trail map / guidebook','Plastic bags (for wet items)','Notebook & pen','Small torch / headlamp']
};

const FAQ_DATA = [
  {q:'Is Trip Tales free to use?',a:'Yes! Trip Tales is completely free. All features — planning, budgeting, saving trips — are available at no cost. Your data is saved locally in your browser unless a PHP+MySQL backend is connected.'},
  {q:'How do I save a trip to access it later?',a:'After generating your itinerary, click "Save Trip". Your trip is saved to the database (if XAMPP is running) or localStorage, and appears in "My Trips".'},
  {q:'Can I plan a trip for a large group?',a:'Absolutely! The planner supports up to 50 travellers. The budget calculator auto-divides costs per person and per day for group trips.'},
  {q:'Does the website work offline?',a:'The core planning and budgeting features work fully offline once the page is loaded. Images and live features require an internet connection.'},
  {q:'How accurate are the budget estimates?',a:'Estimates are based on average mid-season costs for 2025–26. Actual costs vary based on travel style, season, accommodation choice, and personal spending.'},
  {q:'Can I edit a saved trip?',a:'Yes! In "My Trips", click "View/Edit" on any trip card. This loads your trip back into the planner where you can modify and save again.'},
  {q:'What is the best time to visit India?',a:'It depends on the region! Generally Oct–Mar is ideal for most of India. Hill stations are best May–Jun and Sep–Oct. Kerala is magical during and after monsoon (Jun–Sep).'},
  {q:'How do I set up the PHP backend?',a:'Install XAMPP, start Apache and MySQL, create the database using database.sql in phpMyAdmin, then place all project files in htdocs/travel_planner. See README.md for full steps.'}
];

const CHART_COLORS = ['#2563EB','#F59E0B','#10B981','#EF4444','#8B5CF6','#EC4899','#06B6D4','#84CC16'];

/* ============================================================
   APP STATE
   ============================================================ */
const S = {
  filter: 'all',
  query:  '',
  sort:   'default',
  favs:   new Set(lsGet('tt-favs', [])),
  itin:   null,
  currentStep: 1,
  totalSteps:  5,
  modalDest:  null,
  lbIdx:      0,
  confirmCb:  null,
  packing:    lsGet('tt-packing', {}),
  heroSlide:  0,
  heroTimer:  null,
  user:       lsGet('tt-user', null),
  myTripsTab: 'all'
};

/* ============================================================
   HELPERS
   ============================================================ */
function lsGet(k, d=null) { try { const v=localStorage.getItem(k); return v!==null?JSON.parse(v):d; } catch { return d; } }
function lsSet(k,v) { try { localStorage.setItem(k,JSON.stringify(v)); } catch {} }
function fmtDate(s) { if (!s) return ''; const d=new Date(s+'T00:00:00'); return d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}); }
function fmtINR(n) { return '₹'+Number(n).toLocaleString('en-IN'); }
function sanitize(s) { const d=document.createElement('div'); d.textContent=s; return d.innerHTML; }
function qs(sel,ctx=document) { return ctx.querySelector(sel); }
function qsa(sel,ctx=document) { return [...ctx.querySelectorAll(sel)]; }
function el(tag,cls='',html='') { const e=document.createElement(tag); if(cls)e.className=cls; if(html)e.innerHTML=html; return e; }
function srAnnounce(msg) { const a=qs('#sr-announce'); if(a){a.textContent='';requestAnimationFrame(()=>{a.textContent=msg;});} }

function addRipple(btn) {
  btn.addEventListener('click', function(e) {
    const r=el('span','ripple'); const rect=this.getBoundingClientRect();
    const size=Math.max(rect.width,rect.height);
    r.style.cssText=`width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`;
    this.appendChild(r); setTimeout(()=>r.remove(),600);
  });
}

function filterDestinations(q='', type='all', sort='default', intlOnly=false) {
  let list = [...DESTINATIONS];
  const lq = q.toLowerCase().trim();
  if (lq) list = list.filter(d =>
    d.name.toLowerCase().includes(lq) || d.region.toLowerCase().includes(lq) ||
    d.country.toLowerCase().includes(lq) || d.type.toLowerCase().includes(lq) ||
    d.desc.toLowerCase().includes(lq)
  );
  if (type === 'International') list = list.filter(d => d.country !== 'India');
  else if (type !== 'all') list = list.filter(d => d.tags.includes(type));
  if (intlOnly) list = list.filter(d => d.country !== 'India');
  if (sort === 'budget-asc')  list.sort((a,b) => a.budget - b.budget);
  else if (sort === 'budget-desc') list.sort((a,b) => b.budget - a.budget);
  else if (sort === 'az') list.sort((a,b) => a.name.localeCompare(b.name));
  return list;
}

/* ============================================================
   TOAST NOTIFICATIONS
   ============================================================ */
function showToast(title, msg='', type='info') {
  const icons = {success:'✅', error:'❌', warning:'⚠️', info:'💡'};
  const wrap = qs('#toast-wrap');
  const t = el('div', `toast ${type}`);
  t.innerHTML = `<span class="toast-icon">${icons[type]||'💡'}</span>
    <div class="toast-body"><div class="toast-title">${sanitize(title)}</div>${msg?`<div class="toast-msg">${sanitize(msg)}</div>`:''}</div>
    <div class="toast-prog"></div>`;
  wrap.appendChild(t);
  requestAnimationFrame(() => t.classList.add('in'));
  const hide = () => { t.classList.add('out'); setTimeout(()=>t.remove(),400); };
  setTimeout(hide, 3200);
  t.addEventListener('click', hide);
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

function observeReveal() { qsa('.rv').forEach(el => revealObserver.observe(el)); }

/* ============================================================
   PRELOADER
   ============================================================ */
function hidePreloader() {
  setTimeout(() => { const p=qs('#preloader'); if(p){p.classList.add('done'); setTimeout(()=>p.remove(),700);} }, 1600);
}

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */
function initScrollProgress() {
  const bar = qs('#scroll-prog');
  const header = qs('#site-header');
  window.addEventListener('scroll', () => {
    const scrolled = (document.documentElement.scrollTop / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    if (bar) bar.style.width = scrolled + '%';
    if (header) header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive:true });
}

/* ============================================================
   HERO SLIDESHOW
   ============================================================ */
function initHeroSlideshow() {
  const slides = qsa('.hero-slide');
  const dots = qsa('.hero-dots .hd');
  if (!slides.length) return;

  function goToSlide(idx) {
    slides[S.heroSlide]?.classList.remove('active');
    dots[S.heroSlide]?.classList.remove('active');
    S.heroSlide = idx % slides.length;
    slides[S.heroSlide]?.classList.add('active');
    dots[S.heroSlide]?.classList.add('active');
  }

  S.heroTimer = setInterval(() => goToSlide(S.heroSlide + 1), 6000);

  dots.forEach((d, i) => d.addEventListener('click', () => {
    clearInterval(S.heroTimer);
    goToSlide(i);
    S.heroTimer = setInterval(() => goToSlide(S.heroSlide + 1), 6000);
  }));
}

/* ============================================================
   DARK MODE
   ============================================================ */
function initDarkMode() {
  const isDark = lsGet('tt-dark', false);
  if (isDark) document.body.classList.add('dark');
  qs('#dark-btn')?.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    lsSet('tt-dark', document.body.classList.contains('dark'));
  });
}

/* ============================================================
   NAVBAR ACTIVE LINK
   ============================================================ */
function initNavActive() {
  const sections = qsa('section[id]');
  const links = qsa('.nav-lnk');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        links.forEach(l => {
          l.classList.toggle('active', l.dataset.sec === id);
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));
}

/* ============================================================
   MOBILE DRAWER
   ============================================================ */
function initMobileNav() {
  const ham = qs('#ham-btn');
  const drawer = qs('#mobile-nav');
  const overlay = qs('#mob-overlay');
  const close = qs('#mob-close');

  function openDrawer() {
    drawer?.classList.add('open');
    overlay?.classList.add('open');
    drawer?.removeAttribute('aria-hidden');
    ham?.classList.add('open');
    ham?.setAttribute('aria-expanded','true');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    drawer?.classList.remove('open');
    overlay?.classList.remove('open');
    drawer?.setAttribute('aria-hidden','true');
    ham?.classList.remove('open');
    ham?.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
  }

  ham?.addEventListener('click', openDrawer);
  close?.addEventListener('click', closeDrawer);
  overlay?.addEventListener('click', closeDrawer);
  qsa('.mob-lnk').forEach(l => l.addEventListener('click', closeDrawer));
  qs('#mob-login-btn')?.addEventListener('click', () => { closeDrawer(); openAuthModal('login'); });
}

/* ============================================================
   STATS COUNTER ANIMATION
   ============================================================ */
function animateStats() {
  const strip = qs('.stats-strip');
  if (!strip) return;
  const obs = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    qsa('.ss-item', strip).forEach(item => {
      const el = item.querySelector('.ss-num');
      const target = parseInt(item.dataset.target, 10);
      const suffix = item.dataset.suffix || '';
      const dec = parseInt(item.dataset.dec || '0', 10);
      const duration = 2000;
      const start = performance.now();
      function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = target * eased;
        if (dec) el.textContent = (val / 10).toFixed(1) + suffix;
        else      el.textContent = Math.floor(val) + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    });
    obs.disconnect();
  }, { threshold:0.5 });
  obs.observe(strip);
}

/* ============================================================
   DESTINATION CARDS
   ============================================================ */
function buildDestCard(dest, mini=false) {
  const isFav = S.favs.has(String(dest.id));
  const isIntl = dest.country !== 'India';
  const card = el('article', `dest-card${isIntl?' intl':''} rv`);
  card.setAttribute('tabindex','0');
  card.setAttribute('aria-label', `${dest.name}, ${dest.region}`);
  card.innerHTML = `
    <div class="dc-img-wrap">
      <img src="${dest.img}" alt="${dest.name}" class="dc-img" loading="lazy"
           onerror="this.src='https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600&q=80'"/>
      <div class="dc-overlay"></div>
      <span class="dc-badge">${dest.type}</span>
      <button class="dc-fav${isFav?' on':''}" data-id="${dest.id}" aria-label="Toggle favourite for ${dest.name}" title="Favourite">
        ${isFav?'❤️':'🤍'}
      </button>
      <span class="dc-budget">${dest.budgetLabel}</span>
      <span class="dc-country-flag" title="${dest.country}">${dest.flag}</span>
    </div>
    <div class="dc-body">
      <div class="dc-name">${sanitize(dest.name)}</div>
      <div class="dc-state"><span>${sanitize(dest.region)}, ${sanitize(dest.country)}</span></div>
      <div class="dc-desc">${sanitize(dest.desc)}</div>
      <div class="dc-tags">${dest.tags.map(t=>`<span class="dc-tag">${sanitize(t)}</span>`).join('')}</div>
      <div class="dc-footer">
        <span class="dc-season">🌤 ${sanitize(dest.season)}</span>
        <button class="dc-detail-btn" data-id="${dest.id}">Explore →</button>
      </div>
    </div>`;

  card.querySelector('.dc-fav').addEventListener('click', e => {
    e.stopPropagation(); toggleFav(dest.id, card.querySelector('.dc-fav'));
  });
  card.querySelector('.dc-detail-btn').addEventListener('click', e => {
    e.stopPropagation(); openDestModal(dest);
  });
  card.addEventListener('click', () => openDestModal(dest));
  card.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();openDestModal(dest);} });
  return card;
}

function toggleFav(id, btn) {
  const sid = String(id);
  if (S.favs.has(sid)) { S.favs.delete(sid); btn.innerHTML='🤍'; btn.classList.remove('on'); showToast('Removed from favourites','','info'); }
  else { S.favs.add(sid); btn.innerHTML='❤️'; btn.classList.add('on'); showToast('Added to favourites ❤️','','success'); }
  lsSet('tt-favs', [...S.favs]);

  // Also update modal fav button
  const dmFav = qs('#dm-fav-btn');
  if (dmFav && S.modalDest && String(S.modalDest.id) === sid) {
    dmFav.textContent = S.favs.has(sid) ? '❤️' : '🤍';
  }

  if (S.user && !DEMO_MODE) {
    fetch(`${PHP_BASE}/favourites.php`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      credentials:'include', body:JSON.stringify({slug:sid})
    }).catch(()=>{});
  }
}

function renderDestGrid() {
  const grid = qs('#dest-grid');
  const empty = qs('#dest-empty');
  const count = qs('#res-count');
  if (!grid) return;
  const list = filterDestinations(S.query, S.filter, S.sort);
  grid.innerHTML = '';
  if (!list.length) {
    grid.classList.add('hidden');
    empty?.classList.remove('hidden');
    return;
  }
  grid.classList.remove('hidden');
  empty?.classList.add('hidden');
  if (count) count.textContent = list.length;
  list.forEach((d,i) => { const c=buildDestCard(d); c.style.transitionDelay=`${Math.min(i,.6)*0.08}s`; grid.appendChild(c); });
  observeReveal();
  if (window.lucide) lucide.createIcons();
}

function renderPopGrid() {
  const grid = qs('#pop-grid');
  if (!grid) return;
  const popular = DESTINATIONS.slice(0, 4);
  popular.forEach(d => { grid.appendChild(buildDestCard(d)); });
  observeReveal();
}

/* ============================================================
   FILTER BAR
   ============================================================ */
function initFilterBar() {
  const search = qs('#exp-search');
  const sort = qs('#fb-sort');
  const chips = qsa('.fb-chips .chip');
  const resetBtn = qs('#reset-filters-btn');

  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => { c.classList.remove('active'); c.setAttribute('aria-pressed','false'); });
    chip.classList.add('active'); chip.setAttribute('aria-pressed','true');
    S.filter = chip.dataset.f; renderDestGrid();
  }));

  let debounce;
  search?.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => { S.query = search.value; renderDestGrid(); }, 280);
  });

  sort?.addEventListener('change', () => { S.sort = sort.value; renderDestGrid(); });

  resetBtn?.addEventListener('click', () => {
    search && (search.value = '');
    sort && (sort.value = 'default');
    chips.forEach(c => { c.classList.toggle('active', c.dataset.f==='all'); c.setAttribute('aria-pressed', c.dataset.f==='all'?'true':'false'); });
    S.query = ''; S.filter = 'all'; S.sort = 'default';
    renderDestGrid();
  });
}

/* ============================================================
   HERO SEARCH
   ============================================================ */
function initHeroSearch() {
  const btn = qs('#hs-search-btn');
  const input = qs('#hs-dest');
  const doSearch = () => {
    const q = input?.value.trim();
    if (!q) { showToast('Enter a destination','e.g. Goa, Bali, Paris…','warning'); return; }
    S.query = q;
    const expSearch = qs('#exp-search');
    if (expSearch) { expSearch.value = q; }
    renderDestGrid();
    qs('#explore')?.scrollIntoView({ behavior:'smooth', block:'start' });
  };
  btn?.addEventListener('click', doSearch);
  input?.addEventListener('keydown', e => { if(e.key==='Enter') doSearch(); });
}

/* ============================================================
   DESTINATION MODAL
   ============================================================ */
function openDestModal(dest) {
  S.modalDest = dest;
  const modal = qs('#dest-modal');
  qs('#dm-img').src = dest.img;
  qs('#dm-img').alt = dest.name;
  qs('#dm-name').textContent = dest.name;
  qs('#dm-state').textContent = `${dest.region}, ${dest.country} ${dest.flag}`;
  qs('#dm-desc').textContent = dest.desc;
  qs('#dm-budget').textContent = dest.budgetLabel;
  qs('#dm-season').textContent = dest.season;
  qs('#dm-type').textContent = dest.type;
  qs('#dm-tags').innerHTML = dest.tags.map(t=>`<span class="dc-tag">${sanitize(t)}</span>`).join('');
  qs('#dm-attr').innerHTML = (dest.attractions||[]).map(a=>`<li>${sanitize(a)}</li>`).join('');
  const isFav = S.favs.has(String(dest.id));
  qs('#dm-fav-btn').textContent = isFav ? '❤️' : '🤍';
  modal.classList.add('open');
  modal.removeAttribute('aria-hidden');
  setTimeout(() => qs('.modal-close', modal)?.focus(), 120);
  document.body.style.overflow = 'hidden';
  if (window.lucide) lucide.createIcons();
}

function closeDestModal() {
  const modal = qs('#dest-modal');
  modal?.classList.remove('open');
  modal?.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
  S.modalDest = null;
}

function initDestModal() {
  qs('#dm-close')?.addEventListener('click', closeDestModal);
  qs('#dm-close2')?.addEventListener('click', closeDestModal);
  qs('#dest-modal')?.addEventListener('click', e => { if(e.target===e.currentTarget) closeDestModal(); });
  qs('#dm-fav-btn')?.addEventListener('click', () => {
    if (!S.modalDest) return;
    const favBtns = qsa(`.dc-fav[data-id="${S.modalDest.id}"]`);
    toggleFav(S.modalDest.id, qs('#dm-fav-btn'));
    favBtns.forEach(b => toggleFav(S.modalDest.id, b));
  });
  qs('#dm-plan-btn')?.addEventListener('click', () => {
    closeDestModal();
    const sel = qs('#pf-dest');
    if (sel && S.modalDest) { sel.value = S.modalDest.name; updateDestPreview(S.modalDest.name); }
    qs('#planner')?.scrollIntoView({ behavior:'smooth' });
  });
}

/* ============================================================
   MULTI-STEP PLANNER
   ============================================================ */
function initPlanner() {
  // Populate destination select
  const sel = qs('#pf-dest');
  if (sel) {
    DESTINATIONS.forEach(d => {
      const o = document.createElement('option');
      o.value = d.name; o.textContent = `${d.flag} ${d.name} — ${d.region}, ${d.country}`;
      sel.appendChild(o);
    });
    // Populate aa-day select when itinerary is shown
    sel.addEventListener('change', () => updateDestPreview(sel.value));
  }

  // Date defaults
  const today = new Date().toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 7*86400000).toISOString().split('T')[0];
  const nextWeekPlus = new Date(Date.now() + 10*86400000).toISOString().split('T')[0];
  qs('#pf-start') && (qs('#pf-start').min = today);
  qs('#pf-start') && (qs('#pf-start').value = nextWeek);
  qs('#pf-end')   && (qs('#pf-end').value   = nextWeekPlus);
  calcDuration();

  qs('#pf-start')?.addEventListener('change', calcDuration);
  qs('#pf-end')?.addEventListener('change', calcDuration);

  // Traveller counter
  qs('#trav-minus')?.addEventListener('click', () => { const i=qs('#pf-trav'); i.value=Math.max(1,parseInt(i.value)-1); });
  qs('#trav-plus')?.addEventListener('click',  () => { const i=qs('#pf-trav'); i.value=Math.min(50,parseInt(i.value)+1); });

  // Step navigation
  qs('#step-next-btn')?.addEventListener('click', () => advanceStep(1));
  qs('#step-prev-btn')?.addEventListener('click', () => advanceStep(-1));
  qs('#plan-form')?.addEventListener('submit', e => { e.preventDefault(); generateItinerary(); });

  // Save trip
  qs('#save-trip-btn')?.addEventListener('click', saveTrip);
  qs('#print-itin-btn')?.addEventListener('click', printItinerary);

  // Add activity
  qs('#aa-add-btn')?.addEventListener('click', addCustomActivity);

  renderStepUI();
}

function updateDestPreview(destName) {
  const dest = DESTINATIONS.find(d => d.name === destName);
  const previewEl = qs('#dest-preview');
  const tipBox = qs('#date-tip-box');
  const tipText = qs('#date-tip-text');
  if (!previewEl) return;
  if (dest) {
    previewEl.classList.remove('hidden');
    previewEl.innerHTML = `
      <img src="${dest.img}" alt="${dest.name}" class="dpc-img" loading="lazy"/>
      <div class="dpc-info">
        <div class="dpc-name">${dest.flag} ${dest.name}, ${dest.region}</div>
        <div class="dpc-season">🌤 Best: ${dest.season} · Est. ${dest.budgetLabel}</div>
      </div>`;
    if (tipText) tipText.textContent = `Best time to visit ${dest.name}: ${dest.season}`;
  } else {
    previewEl.classList.add('hidden');
    if (tipText) tipText.textContent = 'Select your destination first to see the best time to visit.';
  }
}

function calcDuration() {
  const s = qs('#pf-start')?.value;
  const e = qs('#pf-end')?.value;
  const display = qs('#dur-display');
  if (!display) return;
  if (s && e) {
    const days = Math.round((new Date(e) - new Date(s)) / 86400000);
    if (days > 0) { display.textContent = `${days} day${days>1?'s':''} · ${days-1} night${days>1?'s':''}`; display.classList.add('ok'); }
    else { display.textContent = 'Return date must be after departure date'; display.classList.remove('ok'); }
  } else { display.textContent = 'Select both dates to calculate'; display.classList.remove('ok'); }
}

function advanceStep(dir) {
  const newStep = S.currentStep + dir;
  if (newStep < 1 || newStep > S.totalSteps) return;
  if (dir > 0 && !validateStep(S.currentStep)) return;
  S.currentStep = newStep;
  renderStepUI();
}

function validateStep(step) {
  if (step === 1) {
    const dest = qs('#pf-dest')?.value;
    if (!dest) { showFieldErr('pf-dest-err','Please select a destination'); return false; }
    clearFieldErr('pf-dest-err');
  }
  if (step === 2) {
    const s = qs('#pf-start')?.value, e = qs('#pf-end')?.value;
    if (!s) { showFieldErr('pf-start-err','Select a start date'); return false; }
    if (!e) { showFieldErr('pf-end-err','Select an end date'); return false; }
    if (new Date(e) <= new Date(s)) { showFieldErr('pf-end-err','Return date must be after departure'); return false; }
    clearFieldErr('pf-start-err'); clearFieldErr('pf-end-err');
  }
  if (step === 3) {
    const t = parseInt(qs('#pf-trav')?.value);
    if (!t || t < 1 || t > 50) { showFieldErr('pf-trav-err','Enter 1–50 travellers'); return false; }
    clearFieldErr('pf-trav-err');
  }
  return true;
}

function showFieldErr(id, msg) { const e=qs(`#${id}`); if(e){e.textContent=msg;} }
function clearFieldErr(id) { const e=qs(`#${id}`); if(e){e.textContent='';} }

function renderStepUI() {
  // Show/hide panes
  qsa('.step-pane').forEach((p,i) => p.classList.toggle('active', i+1 === S.currentStep));

  // Step dots
  qsa('.sdot').forEach((d,i) => {
    d.classList.toggle('active', i+1 === S.currentStep);
    d.classList.toggle('done', i+1 < S.currentStep);
  });

  // Progress bar
  const fill = qs('#step-progress-fill');
  if (fill) fill.style.width = ((S.currentStep/S.totalSteps)*100) + '%';

  // Navigation buttons
  const prev = qs('#step-prev-btn');
  const next = qs('#step-next-btn');
  const gen  = qs('#gen-btn');
  if (prev) prev.style.display = S.currentStep > 1 ? '' : 'none';
  if (next) next.classList.toggle('hidden', S.currentStep === S.totalSteps);
  if (gen)  gen.classList.toggle('hidden', S.currentStep !== S.totalSteps);

  // Generate summary on step 5
  if (S.currentStep === S.totalSteps) renderTripPreviewSummary();
}

function renderTripPreviewSummary() {
  const container = qs('#trip-preview-summary');
  if (!container) return;
  const dest = qs('#pf-dest')?.value || '—';
  const depart = qs('#pf-departure')?.value || 'Not specified';
  const s = qs('#pf-start')?.value;
  const e = qs('#pf-end')?.value;
  const travellers = qs('#pf-trav')?.value || '2';
  const style = qs('input[name="pf-style"]:checked')?.value || 'Budget';
  const group = qs('input[name="pf-group"]:checked')?.value || 'Couple';
  const days = s && e ? Math.round((new Date(e)-new Date(s))/86400000) : 0;
  const interests = [...qs('#plan-form').querySelectorAll('input[name="pf-prefs"]:checked')].map(i=>i.value).join(', ') || 'Not selected';

  container.innerHTML = `
    <div class="tsp-row"><span class="tsp-lbl">📍 Destination</span><span class="tsp-val">${sanitize(dest)}</span></div>
    <div class="tsp-row"><span class="tsp-lbl">🏠 Departure</span><span class="tsp-val">${sanitize(depart)}</span></div>
    <div class="tsp-row"><span class="tsp-lbl">📅 Dates</span><span class="tsp-val">${fmtDate(s)} → ${fmtDate(e)}</span></div>
    <div class="tsp-row"><span class="tsp-lbl">⏱️ Duration</span><span class="tsp-val">${days} day${days!==1?'s':''}</span></div>
    <div class="tsp-row"><span class="tsp-lbl">👥 Travellers</span><span class="tsp-val">${sanitize(travellers)} (${sanitize(group)})</span></div>
    <div class="tsp-row"><span class="tsp-lbl">🧭 Style</span><span class="tsp-val">${sanitize(style)}</span></div>
    <div class="tsp-row"><span class="tsp-lbl">🎯 Interests</span><span class="tsp-val">${sanitize(interests)}</span></div>`;
}

/* ============================================================
   ITINERARY GENERATOR (Rule-based, clearly labelled)
   ============================================================ */
function generateItinerary() {
  const destName = qs('#pf-dest')?.value;
  const start    = qs('#pf-start')?.value;
  const end      = qs('#pf-end')?.value;
  const travellers = parseInt(qs('#pf-trav')?.value||'2');
  const style    = qs('input[name="pf-style"]:checked')?.value || 'Budget';
  const prefs    = [...qs('#plan-form').querySelectorAll('input[name="pf-prefs"]:checked')].map(i=>i.value);
  const days     = Math.round((new Date(end)-new Date(start))/86400000);

  const dest = DESTINATIONS.find(d => d.name === destName);

  // Loading state
  const genBtn = qs('#gen-btn');
  if (genBtn) {
    genBtn.disabled = true;
    qs('.btn-spinner',genBtn).classList.remove('hidden');
    qs('.btn-txt',genBtn).textContent = 'Generating…';
  }

  setTimeout(() => {
    // Restore button
    if (genBtn) {
      genBtn.disabled = false;
      qs('.btn-spinner',genBtn).classList.add('hidden');
      qs('.btn-txt',genBtn).textContent = '✨ Generate Itinerary';
    }

    const activities = ACTIVITIES[destName] || generateGenericActivities(destName, prefs);
    const itinDays = [];
    for (let d=1; d<=days; d++) {
      const date = new Date(start + 'T00:00:00');
      date.setDate(date.getDate() + d - 1);
      itinDays.push({
        day: d,
        date: date.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'}),
        activities: activities.map((a,i) => ({...a, id:`act-${d}-${i}`}))
      });
    }

    const multiplier = { Budget:1, Comfort:1.5, Luxury:2.5, Adventure:1.2, Nature:1.1, Cultural:1.3 };
    const basePerDay = dest ? (dest.budget / 3) : 3000;
    const totalEst = Math.round(basePerDay * days * travellers * (multiplier[style]||1));

    S.itin = { destName, dest, start, end, days, travellers, style, prefs, days:itinDays, totalEst };

    renderItinerary();
    launchConfetti();
    showToast('Itinerary Ready! 🎉', `${days}-day trip to ${destName} generated`, 'success');
    qs('#itin-panel')?.scrollIntoView({ behavior:'smooth', block:'start' });
  }, 1200);
}

function generateGenericActivities(destName, prefs=[]) {
  return [
    {time:'08:00',title:`Morning arrival in ${destName}`,category:'travel',notes:'Check into accommodation'},
    {time:'10:00',title:'Local city tour',category:'sightseeing',notes:'Explore the main highlights'},
    {time:'13:00',title:'Lunch at a local restaurant',category:'food',notes:'Try local cuisine'},
    {time:'15:00',title:'Afternoon exploration',category:'sightseeing',notes:'Visit popular attractions'},
    {time:'18:00',title:'Sunset viewpoint',category:'relaxation',notes:'Catch the golden hour'},
    {time:'20:00',title:'Dinner & local market',category:'food',notes:'Explore the evening food scene'}
  ];
}

const CATEGORY_ICONS = {sightseeing:'🏛️',food:'🍜',adventure:'🧗',relaxation:'🛀',shopping:'🛍️',travel:'🚌',culture:'🎭',nature:'🌿'};

function renderItinerary() {
  qs('#itin-empty').classList.add('hidden');
  qs('#itin-content').classList.remove('hidden');

  const itin = S.itin;
  qs('#itin-title').textContent = `${itin.destName} Trip`;
  qs('#itin-meta').textContent = `${fmtDate(itin.start)} – ${fmtDate(itin.end)} · ${itin.days.length} days · ${itin.travellers} traveller${itin.travellers>1?'s':''} · ${itin.style}`;

  // Day select for add activity
  const daySelect = qs('#aa-day');
  if (daySelect) {
    daySelect.innerHTML = itin.days.map(d => `<option value="${d.day}">Day ${d.day} — ${d.date}</option>`).join('');
  }

  buildTimeline();
  buildTripSummary();
  if (window.lucide) lucide.createIcons();
}

function buildTimeline() {
  const timeline = qs('#timeline');
  if (!timeline || !S.itin) return;
  timeline.innerHTML = '';
  S.itin.days.forEach(day => {
    const dayEl = el('div','tl-day');
    dayEl.innerHTML = `
      <div class="tl-day-dot" aria-hidden="true">${day.day}</div>
      <div class="tl-day-title">Day ${day.day} — ${day.date}</div>`;
    day.activities.forEach(act => {
      const actEl = buildActivityEl(act, day.day);
      dayEl.appendChild(actEl);
    });
    timeline.appendChild(dayEl);
  });
}

function buildActivityEl(act, dayNum) {
  const icon = CATEGORY_ICONS[act.category] || '📍';
  const item = el('div', `act-item rv`);
  item.dataset.id = act.id || `${dayNum}-${Date.now()}`;
  item.innerHTML = `
    <div class="act-icon ${act.category}">${icon}</div>
    <div class="act-info">
      <div class="act-time">${act.time}</div>
      <div class="act-title">${sanitize(act.title)}</div>
      ${act.notes?`<div class="act-notes">${sanitize(act.notes)}</div>`:''}
    </div>
    <div class="act-btns">
      <button class="act-btn del" aria-label="Delete activity" title="Delete">🗑</button>
    </div>`;
  item.querySelector('.act-btn.del').addEventListener('click', () => {
    item.style.transform = 'translateX(100%)';
    item.style.opacity = '0';
    setTimeout(() => item.remove(), 300);
    showToast('Activity removed','','info');
  });
  revealObserver.observe(item);
  return item;
}

function addCustomActivity() {
  const day = parseInt(qs('#aa-day')?.value || '1');
  const time = qs('#aa-time')?.value || '10:00';
  const title = qs('#aa-title')?.value.trim();
  const cat = qs('#aa-cat')?.value || 'sightseeing';
  const notes = qs('#aa-notes')?.value.trim();

  if (!title) { showToast('Activity name required','','warning'); return; }

  const dayEls = qsa('.tl-day', qs('#timeline'));
  const dayEl = dayEls[day-1];
  if (dayEl) {
    const act = buildActivityEl({time,title,category:cat,notes,id:`custom-${Date.now()}`}, day);
    dayEl.appendChild(act);
    qs('#aa-title').value = '';
    qs('#aa-notes').value = '';
    showToast('Activity added ✅', title, 'success');
  }
}

function buildTripSummary() {
  const container = qs('#trip-sum-content');
  if (!container || !S.itin) return;
  const itin = S.itin;
  const perPerson = Math.round(itin.totalEst / itin.travellers);
  const perDay = Math.round(itin.totalEst / itin.days.length);
  container.innerHTML = `
    <div class="sum-grid">
      <div class="sum-item"><span class="sum-lbl">Duration</span><span class="sum-val">${itin.days.length} days</span></div>
      <div class="sum-item"><span class="sum-lbl">Travellers</span><span class="sum-val">${itin.travellers}</span></div>
      <div class="sum-item"><span class="sum-lbl">Est. Total</span><span class="sum-val hi">${fmtINR(itin.totalEst)}</span></div>
      <div class="sum-item"><span class="sum-lbl">Per Person</span><span class="sum-val hi">${fmtINR(perPerson)}</span></div>
      <div class="sum-item"><span class="sum-lbl">Per Day</span><span class="sum-val">${fmtINR(perDay)}</span></div>
      <div class="sum-item"><span class="sum-lbl">Style</span><span class="sum-val">${itin.style}</span></div>
    </div>
    <p style="font-size:var(--fs-xs);color:var(--clr-text-2);margin-top:var(--sp-3)">
      ⚠️ Budget estimates are based on curated sample data and may vary significantly by season, accommodation, and personal spending.
    </p>`;
}

function printItinerary() {
  window.print();
  showToast('Opening print dialog…','','info');
}

/* ============================================================
   SAVE TRIP
   ============================================================ */
function saveTrip() {
  if (!S.itin) return;
  const btn = qs('#save-trip-btn');
  if (btn) { qs('.btn-spinner',btn).classList.remove('hidden'); btn.disabled = true; }

  const tripData = {
    id: Date.now(),
    destination: S.itin.destName,
    start_date:  S.itin.start,
    end_date:    S.itin.end,
    travellers:  S.itin.travellers,
    travel_style:S.itin.style,
    total_budget:S.itin.totalEst,
    status:      'upcoming',
    createdAt:   new Date().toISOString(),
    img: S.itin.dest?.img || ''
  };

  setTimeout(() => {
    if (btn) { qs('.btn-spinner',btn).classList.add('hidden'); qs('.btn-txt',btn).textContent='✓ Saved!'; btn.style.background='var(--mint)'; }

    if (!DEMO_MODE && S.user) {
      fetch(`${PHP_BASE}/trips.php`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        credentials:'include', body:JSON.stringify(tripData)
      }).then(r=>r.json()).then(j=>{
        if (!j.success) throw new Error(j.message);
        tripData.id = j.data.id;
        saveTripLocally(tripData);
        renderMyTrips();
        showToast('Trip saved to cloud! ☁️', S.itin.destName, 'success');
        launchConfetti();
      }).catch(()=>{
        saveTripLocally(tripData);
        renderMyTrips();
        showToast('Saved locally','Cloud unavailable — saved to browser','warning');
      });
    } else {
      saveTripLocally(tripData);
      renderMyTrips();
      showToast('Trip saved! ✅', S.itin.destName, 'success');
      launchConfetti();
    }
  }, 800);
}

function saveTripLocally(trip) {
  const trips = lsGet('tt-trips',[]);
  trips.unshift(trip);
  lsSet('tt-trips', trips.slice(0,50));
}

/* ============================================================
   MY TRIPS DASHBOARD
   ============================================================ */
function renderMyTrips() {
  const grid  = qs('#mytrips-grid');
  const empty = qs('#mytrips-empty');
  if (!grid) return;

  let trips = lsGet('tt-trips',[]);
  const tab = S.myTripsTab;

  if (tab === 'favourites') {
    const favDests = DESTINATIONS.filter(d => S.favs.has(String(d.id)));
    grid.innerHTML = '';
    if (!favDests.length) { grid.innerHTML=''; empty?.classList.remove('hidden'); return; }
    empty?.classList.add('hidden');
    favDests.forEach(d => grid.appendChild(buildFavCard(d)));
    observeReveal();
    return;
  }

  if (tab !== 'all') trips = trips.filter(t => t.status === tab);

  grid.innerHTML = '';
  if (!trips.length) { empty?.classList.remove('hidden'); return; }
  empty?.classList.add('hidden');

  trips.forEach(trip => grid.appendChild(buildTripCard(trip)));
  observeReveal();
  if (window.lucide) lucide.createIcons();
}

function buildTripCard(trip) {
  const dest = DESTINATIONS.find(d => d.name === trip.destination);
  const img = trip.img || dest?.img || 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600&q=80';
  const days = trip.start_date && trip.end_date ? Math.round((new Date(trip.end_date)-new Date(trip.start_date))/86400000) : '?';
  const card = el('article','trip-card rv');
  card.innerHTML = `
    <div class="tc-img-wrap">
      <img src="${img}" alt="${sanitize(trip.destination)}" class="tc-img" loading="lazy"/>
      <div class="tc-ov"></div>
      <div class="tc-dest">${sanitize(trip.destination)}</div>
      <span class="tc-status ${trip.status||'upcoming'}">${trip.status||'Upcoming'}</span>
    </div>
    <div class="tc-body">
      <div class="tc-meta">
        <div class="tcm-item"><span class="tcm-lbl">Dates</span><span class="tcm-val">${fmtDate(trip.start_date)} – ${fmtDate(trip.end_date)}</span></div>
        <div class="tcm-item"><span class="tcm-lbl">Duration</span><span class="tcm-val">${days} days</span></div>
        <div class="tcm-item"><span class="tcm-lbl">Travellers</span><span class="tcm-val">${trip.travellers||1}</span></div>
        <div class="tcm-item"><span class="tcm-lbl">Est. Budget</span><span class="tcm-val">${fmtINR(trip.total_budget||0)}</span></div>
      </div>
      <div class="tc-actions">
        <button class="tca-btn" data-id="${trip.id}" data-action="view">✏️ Edit</button>
        <button class="tca-btn" data-id="${trip.id}" data-action="print">🖨️ Print</button>
        <button class="tca-btn del" data-id="${trip.id}" data-action="delete">🗑️ Delete</button>
      </div>
    </div>`;

  card.querySelector('[data-action="view"]').addEventListener('click', () => {
    showToast('Edit mode','Trip loaded into planner','info');
    qs('#planner')?.scrollIntoView({behavior:'smooth'});
  });
  card.querySelector('[data-action="print"]').addEventListener('click', () => window.print());
  card.querySelector('[data-action="delete"]').addEventListener('click', () => {
    openConfirmModal(`Delete "${trip.destination}" trip?`, 'This cannot be undone.', () => {
      const trips = lsGet('tt-trips',[]).filter(t => t.id !== trip.id);
      lsSet('tt-trips', trips);
      if (!DEMO_MODE && S.user) {
        fetch(`${PHP_BASE}/trips.php?id=${trip.id}`,{method:'DELETE',credentials:'include'}).catch(()=>{});
      }
      card.remove();
      renderMyTrips();
      showToast('Trip deleted','','info');
    });
  });
  return card;
}

function buildFavCard(dest) {
  const card = el('article','trip-card rv');
  card.innerHTML = `
    <div class="tc-img-wrap">
      <img src="${dest.img}" alt="${dest.name}" class="tc-img" loading="lazy"/>
      <div class="tc-ov"></div>
      <div class="tc-dest">${sanitize(dest.name)}</div>
      <span class="tc-status upcoming">Favourite</span>
    </div>
    <div class="tc-body">
      <div class="tc-meta">
        <div class="tcm-item"><span class="tcm-lbl">Region</span><span class="tcm-val">${sanitize(dest.region)}</span></div>
        <div class="tcm-item"><span class="tcm-lbl">Best Season</span><span class="tcm-val">${sanitize(dest.season)}</span></div>
      </div>
      <div class="tc-actions">
        <button class="tca-btn explore-btn">🗺️ Explore</button>
        <button class="tca-btn plan-btn">✈️ Plan Trip</button>
      </div>
    </div>`;
  card.querySelector('.explore-btn').addEventListener('click', () => openDestModal(dest));
  card.querySelector('.plan-btn').addEventListener('click', () => {
    const sel = qs('#pf-dest');
    if (sel) sel.value = dest.name;
    updateDestPreview(dest.name);
    qs('#planner')?.scrollIntoView({behavior:'smooth'});
  });
  return card;
}

function initMyTrips() {
  renderMyTrips();
  qsa('.mt-tab').forEach(tab => tab.addEventListener('click', () => {
    qsa('.mt-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
    tab.classList.add('active'); tab.setAttribute('aria-selected','true');
    S.myTripsTab = tab.dataset.tab;
    renderMyTrips();
  }));
  qs('#trips-login-btn')?.addEventListener('click', () => openAuthModal('login'));
}

/* ============================================================
   BUDGET CALCULATOR
   ============================================================ */
function initBudget() {
  const inputs = qsa('.bc-input');
  inputs.forEach(inp => {
    inp.addEventListener('input', () => { validateBudgetInput(inp); updateBudget(); });
  });
  qs('#bt')?.addEventListener('input', updateBudget);
  qs('#bd')?.addEventListener('input', updateBudget);
  qs('#bud-reset-btn')?.addEventListener('click', () => {
    const defaults = [3000,4500,2000,1500,2000,1000];
    inputs.forEach((inp,i) => { inp.value = defaults[i]; });
    qs('#bt').value=2; qs('#bd').value=3;
    updateBudget();
    showToast('Budget reset','','info');
  });
  qs('#bud-attach-btn')?.addEventListener('click', () => {
    if (!S.itin) { showToast('No active trip','Generate an itinerary first','warning'); return; }
    showToast('Budget attached! 📎', 'Expenses saved with your trip','success');
  });
  updateBudget();
}

function validateBudgetInput(inp) {
  const errId = inp.id + '-err';
  const err = qs('#' + errId);
  const val = parseFloat(inp.value);
  if (isNaN(val) || val < 0) {
    inp.classList.add('shake');
    if (err) err.textContent = 'Enter a valid amount (≥ 0)';
    setTimeout(()=>inp.classList.remove('shake'),450);
    inp.value = 0;
  } else {
    if (err) err.textContent = '';
  }
}

function updateBudget() {
  const inputs = qsa('.bc-input');
  const travellers = Math.max(1, parseInt(qs('#bt')?.value||1));
  const days = Math.max(1, parseInt(qs('#bd')?.value||1));
  const cats = inputs.map(inp => ({ label: inp.dataset.cat, val: Math.max(0,parseFloat(inp.value)||0) }));
  const total = cats.reduce((s,c) => s + c.val, 0);
  const perTrav = total / travellers;
  const perDay = total / days;
  const perPPD = total / (travellers * days);

  qs('#bud-total').textContent = fmtINR(Math.round(total));
  qs('#bud-per-trav').textContent = fmtINR(Math.round(perTrav));
  qs('#bud-per-day').textContent = fmtINR(Math.round(perDay));
  qs('#bud-per-ppd').textContent = fmtINR(Math.round(perPPD));

  // Donut chart
  drawDonut(cats, total);

  // Bars
  const bars = qs('#bud-bars');
  if (bars) {
    bars.innerHTML = cats.map((c,i) => `
      <div class="bud-bar-item">
        <div class="bb-hd"><span class="bb-lbl">${sanitize(c.label)}</span><span class="bb-val">${fmtINR(c.val)}</span></div>
        <div class="bb-track"><div class="bb-fill" style="width:${total?((c.val/total)*100).toFixed(1):0}%;background:${CHART_COLORS[i%CHART_COLORS.length]}"></div></div>
      </div>`).join('');
  }

  // Donut center
  const dominant = cats.reduce((a,b) => a.val>b.val?a:b, {val:0, label:''});
  qs('#donut-pct').textContent = total ? Math.round((dominant.val/total)*100)+'%' : '0%';
}

function drawDonut(cats, total) {
  const canvas = qs('#donut-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cx = 100, cy = 100, outer = 90, inner = 60;
  ctx.clearRect(0,0,200,200);
  if (!total) {
    ctx.beginPath(); ctx.arc(cx,cy,outer,0,Math.PI*2);
    ctx.strokeStyle='var(--clr-border)'; ctx.lineWidth=outer-inner; ctx.stroke();
    // Legend
    const lg = qs('#donut-legend');
    if (lg) lg.innerHTML = cats.map((c,i)=>`<div class="dleg-item"><div class="dleg-dot" style="background:${CHART_COLORS[i%CHART_COLORS.length]}"></div><span class="dleg-lbl">${sanitize(c.label)}</span><span class="dleg-val">${fmtINR(0)}</span></div>`).join('');
    return;
  }
  let start = -Math.PI/2;
  cats.forEach((c,i) => {
    if (!c.val) return;
    const slice = (c.val/total) * Math.PI*2;
    ctx.beginPath();
    ctx.moveTo(cx,cy);
    ctx.arc(cx,cy,outer,start,start+slice);
    ctx.arc(cx,cy,inner,start+slice,start,true);
    ctx.closePath();
    ctx.fillStyle = CHART_COLORS[i%CHART_COLORS.length];
    ctx.fill();
    start += slice;
  });
  const lg = qs('#donut-legend');
  if (lg) {
    lg.innerHTML = cats.map((c,i)=>`
      <div class="dleg-item">
        <div class="dleg-dot" style="background:${CHART_COLORS[i%CHART_COLORS.length]}"></div>
        <span class="dleg-lbl">${sanitize(c.label)}</span>
        <span class="dleg-val">${fmtINR(c.val)}</span>
        <span class="dleg-pct">${total?Math.round((c.val/total)*100)+'%':'-'}</span>
      </div>`).join('');
  }
}

/* ============================================================
   PACKING LIST
   ============================================================ */
function initPackingList() {
  const container = qs('#pack-list');
  if (!container) return;
  container.innerHTML = '';
  Object.entries(PACKING_DATA).forEach(([cat, items]) => {
    const catEl = el('div','pack-cat');
    catEl.innerHTML = `<div class="pack-cat-title">${sanitize(cat)}</div><div class="pack-items"></div>`;
    const itemsEl = catEl.querySelector('.pack-items');
    items.forEach(item => {
      const key = `pack-${item.replace(/\s/g,'-')}`;
      const checked = S.packing[key] || false;
      const label = el('label',`pack-item${checked?' on':''}`);
      label.innerHTML = `<input type="checkbox" ${checked?'checked':''}/><div class="pack-chk"></div><span class="pack-lbl">${sanitize(item)}</span>`;
      label.querySelector('input').addEventListener('change', function() {
        label.classList.toggle('on', this.checked);
        S.packing[key] = this.checked;
        lsSet('tt-packing', S.packing);
        updatePackProgress();
      });
      itemsEl.appendChild(label);
    });
    container.appendChild(catEl);
  });
  updatePackProgress();
  qs('#pack-clear-btn')?.addEventListener('click', () => {
    S.packing = {}; lsSet('tt-packing',{});
    qsa('.pack-item').forEach(i => { i.classList.remove('on'); i.querySelector('input').checked=false; });
    updatePackProgress();
    showToast('Packing list cleared','','info');
  });
}

function updatePackProgress() {
  const items = qsa('.pack-item');
  const total = items.length;
  const packed = qsa('.pack-item.on').length;
  const pct = total ? Math.round((packed/total)*100) : 0;
  const count = qs('#pack-count');
  const fill = qs('#ppb-fill');
  const bar = qs('.pack-prog-bar');
  if (count) count.textContent = `${packed} / ${total} packed`;
  if (fill)  fill.style.width = pct + '%';
  if (bar)   bar.setAttribute('aria-valuenow', pct);
}

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
function initFAQ() {
  const container = qs('#faq-list');
  if (!container) return;
  FAQ_DATA.forEach((faq,i) => {
    const item = el('div','faq-item');
    item.innerHTML = `
      <button class="faq-q" aria-expanded="false" aria-controls="faq-ans-${i}" id="faq-q-${i}">
        ${sanitize(faq.q)}<span class="faq-arr">▾</span>
      </button>
      <div class="faq-a" id="faq-ans-${i}" aria-labelledby="faq-q-${i}" role="region">${sanitize(faq.a)}</div>`;
    item.querySelector('.faq-q').addEventListener('click', function() {
      const open = item.classList.toggle('open');
      this.setAttribute('aria-expanded', open);
    });
    container.appendChild(item);
  });
}

/* ============================================================
   TIPS
   ============================================================ */
function initTips() {
  const container = qs('#tips-grid');
  if (!container) return;
  TIPS_DATA.forEach(tip => {
    const card = el('div','tip-card rv');
    card.innerHTML = `<div class="tip-icon">${tip.icon}</div><div class="tip-title">${sanitize(tip.title)}</div><div class="tip-text">${sanitize(tip.text)}</div>`;
    container.appendChild(card);
  });
  observeReveal();
}

/* ============================================================
   MAP SECTION
   ============================================================ */
function initMap() {
  const pillContainer = qs('#map-dest-pills');
  if (!pillContainer) return;
  const highlights = ['Goa', 'Manali', 'Bali', 'Jaipur', 'Paris', 'Kyoto', 'Ooty', 'Andaman Islands', 'Switzerland'];
  highlights.forEach(name => {
    const dest = DESTINATIONS.find(d => d.name === name);
    if (!dest) return;
    const pill = el('button','mdp');
    pill.textContent = `${dest.flag} ${name}`;
    pill.addEventListener('click', () => openDestModal(dest));
    pillContainer.appendChild(pill);
  });
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
function initContactForm() {
  const form = qs('#contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = qs('#cf-name').value.trim();
    const email = qs('#cf-email').value.trim();
    const msg   = qs('#cf-msg').value.trim();
    let valid = true;
    if (!name) { qs('#cf-name-err').textContent='Name is required'; valid=false; } else qs('#cf-name-err').textContent='';
    if (!email||!email.includes('@')) { qs('#cf-email-err').textContent='Enter a valid email'; valid=false; } else qs('#cf-email-err').textContent='';
    if (!msg||msg.length<10) { qs('#cf-msg-err').textContent='Message must be at least 10 characters'; valid=false; } else qs('#cf-msg-err').textContent='';
    if (!valid) return;

    const btn = qs('#contact-submit-btn');
    qs('.btn-spinner',btn).classList.remove('hidden');
    btn.disabled = true;
    setTimeout(() => {
      qs('.btn-spinner',btn).classList.add('hidden');
      qs('.btn-txt',btn).textContent = '✓ Sent!';
      btn.style.background = 'var(--clr-mint)';
      form.reset();
      showToast('Message sent!','We\'ll respond within 24 hours','success');
      setTimeout(()=>{ qs('.btn-txt',btn).textContent='Send Message 📬'; btn.style.background=''; btn.disabled=false; },3000);
    },1000);
  });
}

/* ============================================================
   AUTH MODAL
   ============================================================ */
function openAuthModal(tab='login') {
  const modal = qs('#auth-modal');
  modal?.classList.add('open');
  modal?.removeAttribute('aria-hidden');
  document.body.style.overflow = 'hidden';
  switchAuthTab(tab);
  setTimeout(()=>qs('.auth-close, .modal-close',modal)?.focus(),120);
}

function closeAuthModal() {
  const modal = qs('#auth-modal');
  modal?.classList.remove('open');
  modal?.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

function switchAuthTab(tab) {
  qsa('.auth-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
  qsa('.auth-panel').forEach(p => p.classList.remove('active'));
  qs(`#tab-${tab}-btn`)?.classList.add('active');
  qs(`#tab-${tab}-btn`)?.setAttribute('aria-selected','true');
  qs(`#auth-${tab}-panel`)?.classList.add('active');
}

function initAuth() {
  // Modal triggers
  qs('#login-nav-btn')?.addEventListener('click', () => openAuthModal('login'));
  qs('#foot-login-btn')?.addEventListener('click', () => openAuthModal('login'));
  qs('#trips-login-btn')?.addEventListener('click', () => openAuthModal('login'));
  qs('#auth-modal-close')?.addEventListener('click', closeAuthModal);
  qs('#auth-modal')?.addEventListener('click', e => { if(e.target===e.currentTarget) closeAuthModal(); });
  qs('#tab-login-btn')?.addEventListener('click', () => switchAuthTab('login'));
  qs('#tab-register-btn')?.addEventListener('click', () => switchAuthTab('register'));
  qs('#forgot-pw-btn')?.addEventListener('click', () => { qsa('.auth-panel').forEach(p=>p.classList.remove('active')); qs('#auth-forgot-panel')?.classList.add('active'); });
  qs('#back-to-login-btn')?.addEventListener('click', () => switchAuthTab('login'));

  // Password toggles
  [['li-pw-toggle','li-pass'],['reg-pw-toggle','reg-pass'],['reg-confirm-toggle','reg-confirm']].forEach(([btnId,inputId]) => {
    qs(`#${btnId}`)?.addEventListener('click', () => {
      const input = qs(`#${inputId}`);
      if (input) input.type = input.type === 'password' ? 'text' : 'password';
    });
  });

  // Password strength
  qs('#reg-pass')?.addEventListener('input', function() { updatePasswordStrength(this.value); });

  // Login form
  qs('#login-form')?.addEventListener('submit', async e => {
    e.preventDefault(); await handleLogin();
  });

  // Register form
  qs('#register-form')?.addEventListener('submit', async e => {
    e.preventDefault(); await handleRegister();
  });

  // Forgot password
  qs('#forgot-form')?.addEventListener('submit', async e => {
    e.preventDefault(); await handleForgotPassword();
  });

  // Logout
  qs('#nav-logout-btn')?.addEventListener('click', handleLogout);

  // Update UI for existing session
  updateAuthUI();

  // Check session with backend
  if (!DEMO_MODE) checkBackendSession();
}

function updatePasswordStrength(password) {
  const fill = qs('#pws-fill');
  const label = qs('#pw-strength-label');
  if (!fill || !label) return;
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;
  const colors = ['#EF4444','#F59E0B','#10B981','#2563EB'];
  const labels = ['Too short','Weak','Good','Strong'];
  fill.style.width = ((strength/4)*100)+'%';
  fill.style.background = colors[strength-1] || '#EF4444';
  label.textContent = labels[strength-1] || 'Enter a password';
}

async function handleLogin() {
  const email = qs('#li-email')?.value.trim();
  const pass  = qs('#li-pass')?.value;
  const errEl = qs('#login-error');
  errEl?.classList.add('hidden');

  let valid = true;
  if (!email || !email.includes('@')) { qs('#li-email-err').textContent='Enter a valid email'; valid=false; } else qs('#li-email-err').textContent='';
  if (!pass) { qs('#li-pass-err').textContent='Password required'; valid=false; } else qs('#li-pass-err').textContent='';
  if (!valid) return;

  const btn = qs('#login-submit-btn');
  qs('.btn-spinner',btn).classList.remove('hidden');
  btn.disabled = true;

  if (DEMO_MODE) {
    // Demo: create a local "user"
    setTimeout(() => {
      const user = { id:'demo-1', name: email.split('@')[0], email };
      S.user = user; lsSet('tt-user', user);
      updateAuthUI(); closeAuthModal();
      showToast(`Welcome, ${user.name}! 👋`, 'Demo mode — data saved locally', 'success');
      qs('.btn-spinner',btn).classList.add('hidden'); btn.disabled=false;
    }, 800);
    return;
  }

  try {
    const res = await fetch(`${PHP_BASE}/auth.php?action=login`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      credentials:'include', body:JSON.stringify({email, password:pass})
    });
    const j = await res.json();
    if (j.success) {
      S.user = j.data; lsSet('tt-user', j.data);
      updateAuthUI(); closeAuthModal();
      showToast(`Welcome back, ${j.data.name}!`, '', 'success');
    } else {
      if (errEl) { errEl.textContent = j.message || 'Login failed'; errEl.classList.remove('hidden'); }
    }
  } catch {
    if (errEl) { errEl.textContent = 'Connection failed. Is XAMPP running?'; errEl.classList.remove('hidden'); }
  } finally {
    qs('.btn-spinner',btn).classList.add('hidden'); btn.disabled=false;
  }
}

async function handleRegister() {
  const name  = qs('#reg-name')?.value.trim();
  const email = qs('#reg-email')?.value.trim();
  const pass  = qs('#reg-pass')?.value;
  const conf  = qs('#reg-confirm')?.value;
  const terms = qs('#reg-terms')?.checked;
  const errEl = qs('#register-error');
  errEl?.classList.add('hidden');

  let valid = true;
  if (name.length < 2)    { qs('#reg-name-err').textContent='Enter at least 2 characters'; valid=false; } else qs('#reg-name-err').textContent='';
  if (!email.includes('@')){ qs('#reg-email-err').textContent='Enter a valid email'; valid=false; } else qs('#reg-email-err').textContent='';
  if (pass.length < 8)    { qs('#reg-pass-err').textContent='Min 8 characters'; valid=false; } else qs('#reg-pass-err').textContent='';
  if (pass !== conf)      { qs('#reg-confirm-err').textContent='Passwords do not match'; valid=false; } else qs('#reg-confirm-err').textContent='';
  if (!valid) return;
  if (!terms) { showToast('Please accept the terms','','warning'); return; }

  const btn = qs('#register-submit-btn');
  qs('.btn-spinner',btn).classList.remove('hidden'); btn.disabled=true;

  if (DEMO_MODE) {
    setTimeout(() => {
      const user = {id:'demo-'+Date.now(), name, email};
      S.user = user; lsSet('tt-user', user);
      updateAuthUI(); closeAuthModal();
      showToast(`Welcome, ${name}! 🎉`, 'Account created in demo mode', 'success');
      launchConfetti();
      qs('.btn-spinner',btn).classList.add('hidden'); btn.disabled=false;
    }, 900);
    return;
  }

  try {
    const res = await fetch(`${PHP_BASE}/auth.php?action=register`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      credentials:'include', body:JSON.stringify({name, email, password:pass, confirm:conf})
    });
    const j = await res.json();
    if (j.success) {
      S.user = j.data; lsSet('tt-user', j.data);
      updateAuthUI(); closeAuthModal();
      showToast(`Welcome, ${name}! 🎉`, 'Your account is ready', 'success');
      launchConfetti();
    } else {
      if (errEl) { errEl.textContent = j.message || 'Registration failed'; errEl.classList.remove('hidden'); }
    }
  } catch {
    if (errEl) { errEl.textContent = 'Connection failed. Is XAMPP running?'; errEl.classList.remove('hidden'); }
  } finally {
    qs('.btn-spinner',btn).classList.add('hidden'); btn.disabled=false;
  }
}

async function handleForgotPassword() {
  const email = qs('#fg-email')?.value.trim();
  if (!email.includes('@')) { qs('#fg-email-err').textContent='Enter a valid email'; return; }
  qs('#fg-email-err').textContent='';

  const btn = qs('#forgot-submit-btn');
  qs('.btn-spinner',btn).classList.remove('hidden'); btn.disabled=true;

  setTimeout(() => {
    const succ = qs('#forgot-success');
    if (succ) { succ.textContent = 'Reset link sent! Check your inbox. (Demo mode — no email actually sent.)'; succ.classList.remove('hidden'); }
    qs('.btn-spinner',btn).classList.add('hidden'); btn.disabled=false;
  }, 1000);
}

function handleLogout() {
  S.user = null; lsSet('tt-user', null);
  if (!DEMO_MODE) fetch(`${PHP_BASE}/auth.php?action=logout`, {credentials:'include'}).catch(()=>{});
  updateAuthUI();
  showToast('Logged out','See you next time! ✈️','info');
}

function updateAuthUI() {
  const loginBtn = qs('#login-nav-btn');
  const userPill = qs('#user-nav-pill');
  const userAvatar = qs('#user-avatar');
  const userName = qs('#user-nav-name');
  const apiDot = qs('#api-status-dot');
  const apiTxt = qs('#api-status-txt');

  if (S.user) {
    loginBtn?.classList.add('hidden');
    userPill?.classList.remove('hidden');
    if (userAvatar) userAvatar.textContent = S.user.name.charAt(0).toUpperCase();
    if (userName) userName.textContent = S.user.name.split(' ')[0];
    if (apiDot) { apiDot.classList.remove('offline'); apiDot.classList.add('online'); }
    if (apiTxt) apiTxt.textContent = DEMO_MODE ? 'Demo mode (localStorage)' : 'Connected to MySQL';
  } else {
    loginBtn?.classList.remove('hidden');
    userPill?.classList.add('hidden');
    if (apiDot) { apiDot.classList.remove('online'); apiDot.classList.add('offline'); }
    if (apiTxt) apiTxt.textContent = DEMO_MODE ? 'Demo mode (localStorage)' : 'Storage: Browser localStorage';
  }
}

async function checkBackendSession() {
  try {
    const res = await fetch(`${PHP_BASE}/auth.php?action=me`, {credentials:'include'});
    const j = await res.json();
    if (j.success && j.data) { S.user = j.data; lsSet('tt-user',j.data); updateAuthUI(); }
  } catch {}
}

/* ============================================================
   CONFIRM MODAL
   ============================================================ */
function openConfirmModal(title, msg, cb) {
  const modal = qs('#confirm-modal');
  qs('#cm-title').textContent = title;
  qs('#cm-msg').textContent = msg;
  S.confirmCb = cb;
  modal?.classList.add('open');
  modal?.removeAttribute('aria-hidden');
  document.body.style.overflow = 'hidden';
  qs('#cm-ok')?.focus();
}

function initConfirmModal() {
  qs('#cm-cancel')?.addEventListener('click', () => {
    qs('#confirm-modal')?.classList.remove('open');
    qs('#confirm-modal')?.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  });
  qs('#cm-ok')?.addEventListener('click', () => {
    qs('#confirm-modal')?.classList.remove('open');
    qs('#confirm-modal')?.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    S.confirmCb?.();
  });
  qs('#confirm-modal')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) { e.currentTarget.classList.remove('open'); document.body.style.overflow = ''; }
  });
}

/* ============================================================
   FAB
   ============================================================ */
function initFAB() {
  const fab = qs('#fab-btn');
  const menu = qs('#fab-menu');
  fab?.addEventListener('click', () => {
    const open = menu?.classList.toggle('hidden') === false;
    fab.classList.toggle('open', open);
    fab.setAttribute('aria-expanded', open);
  });
  qsa('.fab-item').forEach(item => item.addEventListener('click', () => {
    menu?.classList.add('hidden');
    fab?.classList.remove('open');
  }));
  // Show FAB after scrolling
  const fabWrap = qs('#fab-wrap');
  if (fabWrap) {
    window.addEventListener('scroll', () => {
      fabWrap.style.opacity = window.scrollY > 300 ? '1' : '0';
      fabWrap.style.pointerEvents = window.scrollY > 300 ? '' : 'none';
    }, {passive:true});
    fabWrap.style.opacity = '0';
    fabWrap.style.transition = 'opacity 0.3s ease';
  }
}

/* ============================================================
   CONFETTI
   ============================================================ */
function launchConfetti() {
  const canvas = qs('#confetti-c');
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const pieces = [];
  const colors = ['#2563EB','#F59E0B','#10B981','#EF4444','#8B5CF6','#EC4899','#06B6D4'];
  for (let i=0;i<120;i++) {
    pieces.push({
      x:Math.random()*canvas.width, y:-10,
      vx:(Math.random()-.5)*4, vy:Math.random()*4+2,
      w:Math.random()*10+5, h:Math.random()*5+3,
      color:colors[Math.floor(Math.random()*colors.length)],
      rot:Math.random()*Math.PI*2, vr:(Math.random()-.5)*0.15
    });
  }
  let frame;
  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p => {
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot);
      ctx.fillStyle=p.color; ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore();
      p.x+=p.vx; p.y+=p.vy; p.rot+=p.vr; p.vy+=0.05;
    });
    if (pieces.some(p=>p.y<canvas.height)) frame=requestAnimationFrame(draw);
    else { ctx.clearRect(0,0,canvas.width,canvas.height); cancelAnimationFrame(frame); }
  }
  requestAnimationFrame(draw);
}

/* ============================================================
   KEYBOARD NAVIGATION & ACCESSIBILITY
   ============================================================ */
function initAccessibility() {
  // Close modals on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDestModal();
      closeAuthModal();
      qs('#confirm-modal')?.classList.remove('open');
      qs('#lightbox')?.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
  // Ripple on all primary buttons
  qsa('.btn-primary, .btn-hero-primary').forEach(addRipple);
}

/* ============================================================
   SMOOTH SCROLL for anchor links
   ============================================================ */
function initSmoothScroll() {
  qsa('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) { e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
    });
  });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  hidePreloader();
  initScrollProgress();
  initDarkMode();
  initHeroSlideshow();
  initNavActive();
  initMobileNav();
  renderPopGrid();
  renderDestGrid();
  initFilterBar();
  initHeroSearch();
  initDestModal();
  initPlanner();
  initMyTrips();
  initBudget();
  initPackingList();
  initFAQ();
  initTips();
  initMap();
  initContactForm();
  initAuth();
  initConfirmModal();
  initFAB();
  initAccessibility();
  initSmoothScroll();
  animateStats();
  observeReveal();

  if (window.lucide) lucide.createIcons();

  console.log('%c✈ Trip Tales v3.0 loaded', 'color:#2563EB;font-weight:bold;font-size:14px;');
  console.log('%cPHP + MySQL mode:', 'color:#64748B', DEMO_MODE ? 'DISABLED (demo mode)' : 'ENABLED');
});

// Re-create Lucide icons after dynamic content updates
const _origObserve = revealObserver.observe.bind(revealObserver);
