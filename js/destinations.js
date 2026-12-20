/* ============================================================
   TRIP TALES — Curated Global Destinations (34+) & Explorer
   js/destinations.js
   ============================================================ */

'use strict';

window.TT = window.TT || {};

TT.DESTINATIONS = [
  /* ==================== ASIA ==================== */
  {
    id: 1,
    slug: 'japan',
    name: 'Japan',
    region: 'Tokyo, Kyoto & Mount Fuji',
    country: 'Japan',
    continent: 'Asia',
    flag: '🇯🇵',
    coords: [35.0116, 135.7681],
    globeMarker: true,
    category: 'Cities',
    tags: ['Cities', 'Nature', 'Historical Places', 'Mountains'],
    experiences: ['Solo', 'Luxury', 'Family'],
    collections: ['popular', 'trending', 'recommended'],
    duration: '8 – 12 Days',
    img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Where neon skylines meet tranquil cedar shrines, bamboo forests, Mount Fuji, and bullet trains.',
    intro: 'Japan balances futuristic cities with thousand-year-old craftsmanship. Experience Tokyo’s electric districts, Kyoto’s vermilion torii trails, and Mount Fuji’s volcanic silhouette.',
    foodAndCulture: 'Savour multi-course seasonal Kaiseki dining, Tsukiji sushi counters, Kyoto Uji matcha tea ceremonies, and overnight ryokan hospitality rooted in omotenashi.',
    bestTime: 'Mar – May · Oct – Nov',
    weather: { summer: '24°C – 32°C · Festive & lush', winter: '2°C – 10°C · Crisp skies & snow on Fuji', tip: 'Cherry blossoms peak late March to mid-April.' },
    budget: 145000,
    budgetLabel: '₹95,000 – ₹1.9L / person',
    attractions: [
      { name: 'Fushimi Inari Taisha, Kyoto', coords: [34.9671, 135.7727], note: 'Thousands of vermilion gates winding up Mt. Inari' },
      { name: 'Shibuya & Shinjuku, Tokyo', coords: [35.6595, 139.7004], note: 'Iconic crossings, skydecks & lantern alleys' },
      { name: 'Arashiyama Bamboo Grove', coords: [35.0168, 135.6713], note: 'Towering emerald bamboo forest at dawn' },
      { name: 'Mount Fuji & Hakone', coords: [35.3606, 138.7274], note: 'Volcanic hot springs & iconic snow-capped peak' }
    ],
    localExperiences: ['Sunrise walk through Fushimi Inari before crowds', 'Traditional Ryokan stay with Kaiseki & onsen', 'Matcha tea ceremony in historic Gion'],
    tips: ['Add an IC transit card (Suica/Pasmo) to your phone.', 'Reserve oversized luggage seats on Shinkansen trains.', 'Carry yen cash for local shrines and ramen alleys.'],
    plannerData: { stays: ['Kyoto Boutique Ryokan', 'Shinjuku Design Hotel', 'Hakone Onsen Villa'], foods: ['Seasonal Kaiseki', 'Tokyo Sushi & Ramen', 'Uji Matcha Sweets'], transport: ['Tokaido Shinkansen Bullet Train', 'Tokyo Metro'] }
  },
  {
    id: 2,
    slug: 'india',
    name: 'India',
    region: 'Kerala, Kashmir, Ladakh, Jaipur & Manali',
    country: 'India',
    continent: 'Asia',
    flag: '🇮🇳',
    coords: [20.5937, 78.9629],
    globeMarker: true,
    category: 'Historical Places',
    tags: ['Historical Places', 'Mountains', 'Beaches', 'Adventure', 'Nature'],
    experiences: ['Adventure', 'Solo', 'Family', 'Budget', 'Luxury'],
    collections: ['popular', 'recommended'],
    duration: '7 – 14 Days',
    img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Snowy Himalayan passes in Ladakh & Kashmir, royal Jaipur palaces, Manali valleys, and emerald Kerala backwaters.',
    intro: 'A continent within a country—India spans high-altitude monasteries in Ladakh, Dal Lake houseboats in Kashmir, sandstone forts in Jaipur, pine valleys in Manali, and tranquil palm-fringed Kerala backwaters.',
    foodAndCulture: 'Discover centuries of regional spice traditions—from saffron Kashmiri Kahwa and royal Rajasthani thalis to banana-leaf Kerala Sadya and vibrant heritage festivals.',
    bestTime: 'Oct – Mar (Plains) · May – Sep (Ladakh/Kashmir)',
    weather: { summer: '25°C – 38°C (Plains) · 12°C – 22°C (Himalayas)', winter: '10°C – 26°C · Ideal sightseeing weather', tip: 'Pair Jaipur heritage with Kerala backwaters in winter.' },
    budget: 32000,
    budgetLabel: '₹15,000 – ₹55,000 / person',
    attractions: [
      { name: 'Taj Mahal, Agra', coords: [27.1751, 78.0421], note: 'Sunrise marble monument along the Yamuna' },
      { name: 'Pangong Lake & Ladakh Passes', coords: [33.7595, 78.6674], note: 'High-altitude cobalt lake & Himalayan monasteries' },
      { name: 'Jaipur Amber Fort & Pink City', coords: [26.9855, 75.8513], note: 'Rajput hilltop citadels & ornate palaces' },
      { name: 'Alleppey Backwaters & Kashmir', coords: [9.4981, 76.3388], note: 'Serene houseboat canals & alpine Dal Lake' }
    ],
    localExperiences: ['Houseboat cruise on Kerala backwaters', 'Shikara glide across Srinagar Dal Lake', 'Heritage haveli stay in Jaipur'],
    tips: ['Book domestic flights or Vande Bharat rail early.', 'Keep UPI alongside cash for local artisan markets.', 'Begin monument visits at sunrise for calm light.'],
    plannerData: { stays: ['Jaipur Heritage Haveli', 'Kerala Backwater Houseboat', 'Leh Boutique Mountain Lodge'], foods: ['Rajasthani Dal Baati Churma', 'Kerala Banana-Leaf Sadya', 'Kashmiri Rogan Josh & Kahwa'], transport: ['Domestic Flights & Vande Bharat Express', 'Private AC Touring Vehicle'] }
  },
  {
    id: 3,
    slug: 'maldives',
    name: 'Maldives',
    region: 'North & South Malé Atolls',
    country: 'Maldives',
    continent: 'Asia',
    flag: '🇲🇻',
    coords: [3.2028, 73.2207],
    globeMarker: true,
    category: 'Islands',
    tags: ['Islands', 'Beaches', 'Nature'],
    experiences: ['Luxury', 'Relaxation', 'Family'],
    collections: ['popular', 'trending', 'recommended'],
    duration: '4 – 6 Days',
    img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Bioluminescent lagoons, private coral atolls, overwater glass-floor villas, and manta ray reefs.',
    intro: 'Scattered across the Indian Ocean like turquoise jewels, the Maldives delivers unmatched marine biodiversity and serene island horizons.',
    foodAndCulture: 'Island life revolves around fresh reef fish, coconut-infused Mas Huni breakfasts, dhoni boat craftsmanship, and tranquil ocean horizons.',
    bestTime: 'Nov – Apr (Dry Monsoon)',
    weather: { summer: '27°C – 31°C · Tropical breeze', winter: '26°C – 30°C · Crystal visibility', tip: 'Dec–Mar offers the calmest seas for seaplanes & diving.' },
    budget: 135000,
    budgetLabel: '₹85,000 – ₹2.4L / person',
    attractions: [
      { name: 'Baa Atoll Biosphere Reserve', coords: [5.1128, 73.0631], note: 'UNESCO marine sanctuary famous for manta rays' },
      { name: 'Vaadhoo Sea of Stars', coords: [5.8555, 72.9885], note: 'Bioluminescent plankton glowing along the tide' },
      { name: 'Maafushi Coral Reefs', coords: [3.9423, 73.4907], note: 'Vibrant house reefs ideal for snorkelling' },
      { name: 'Ari Atoll Whale Shark Point', coords: [3.5015, 72.8390], note: 'Year-round pelagics & drift diving' }
    ],
    localExperiences: ['Sunset dhoni sail with dolphin spotting', 'Guided coral reef snorkelling', 'Private sandbank stargazing dinner'],
    tips: ['Confirm speedboat or seaplane transfers beforehand.', 'Pack reef-safe mineral sunscreen.', 'Local islands like Maafushi offer great boutique value.'],
    plannerData: { stays: ['Overwater Lagoon Pool Villa', 'Maafushi Boutique Stay', 'Eco Island Sanctuary'], foods: ['Maldivian Mas Huni', 'Grilled Reef Catch', 'Coconut Curries'], transport: ['Scenic Seaplane Transfer', 'Speedboat & Dhoni'] }
  },
  {
    id: 4,
    slug: 'bali',
    name: 'Bali',
    region: 'Ubud, Uluwatu & Nusa Penida',
    country: 'Indonesia',
    continent: 'Asia',
    flag: '🇮🇩',
    coords: [-8.4095, 115.1889],
    globeMarker: false,
    category: 'Islands',
    tags: ['Islands', 'Beaches', 'Nature', 'Adventure'],
    experiences: ['Relaxation', 'Adventure', 'Budget', 'Luxury'],
    collections: ['popular', 'trending', 'nature-escapes'],
    duration: '6 – 8 Days',
    img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Emerald terraced rice valleys, volcanic sunrise treks, sea-cliff temples, and soulful tropical retreats.',
    intro: 'Bali connects misty highland jungles and waterfalls in Ubud with dramatic surf cliffs in Uluwatu and turquoise coves on Nusa Penida.',
    foodAndCulture: 'Balinese Hindu temple rituals, Kecak fire dances, intricate woodcarving, Babi Guling feasts, and artisan coffee estates in Kintamani.',
    bestTime: 'Apr – Oct (Dry Season)',
    weather: { summer: '26°C – 31°C · Sunny & dry', winter: '25°C – 30°C · Tropical showers', tip: 'May, June & September offer golden light with fewer crowds.' },
    budget: 58000,
    budgetLabel: '₹38,000 – ₹85,000 / person',
    attractions: [
      { name: 'Tegallalang Rice Terraces', coords: [-8.4312, 115.2792], note: 'Cascading emerald paddies in central Ubud' },
      { name: 'Uluwatu Cliff Temple', coords: [-8.8291, 115.0849], note: 'Oceanfront sanctuary & sunset Kecak dance' },
      { name: 'Mount Batur Volcano', coords: [-8.2421, 115.3752], note: 'Above-the-clouds volcanic crater sunrise' },
      { name: 'Kelingking Beach, Nusa Penida', coords: [-8.7509, 115.4733], note: 'Limestone headland above azure surf' }
    ],
    localExperiences: ['Mount Batur dawn hike', 'Ubud bamboo jungle retreat', 'Nusa Penida island-hopping boat'],
    tips: ['Hire a private local driver for day circuits.', 'Carry a sarong for temple visits.', 'Split nights between Ubud and the southern coast.'],
    plannerData: { stays: ['Ubud Jungle Pool Villa', 'Uluwatu Cliff Resort', 'Canggu Coastal Loft'], foods: ['Nasi Campur', 'Jimbaran Grilled Seafood', 'Kintamani Coffee'], transport: ['Private Chauffeur Car', 'Fast Boat Ferry'] }
  },
  {
    id: 5,
    slug: 'thailand',
    name: 'Thailand',
    region: 'Phuket, Bangkok & Krabi',
    country: 'Thailand',
    continent: 'Asia',
    flag: '🇹🇭',
    coords: [13.7563, 100.5018],
    globeMarker: false,
    category: 'Beaches',
    tags: ['Beaches', 'Cities', 'Islands', 'Historical Places'],
    experiences: ['Budget', 'Adventure', 'Family', 'Relaxation'],
    collections: ['popular', 'trending'],
    duration: '6 – 9 Days',
    img: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Gilded Bangkok spires, floating night markets, limestone karst bays in Phuket, and emerald Andaman coves.',
    intro: 'Thailand blends Bangkok’s glittering river temples and street-food energy with southern island-hopping across Phuket, Phi Phi, and Phang Nga Bay.',
    foodAndCulture: 'World-celebrated street food—Pad Thai, Som Tum, Mango Sticky Rice, Tom Yum—paired with warm Buddhist hospitality and floating markets.',
    bestTime: 'Nov – Mar (Cool & Dry)',
    weather: { summer: '28°C – 35°C · Warm tropical', winter: '24°C – 31°C · Sunny Andaman seas', tip: 'Book morning longtail boats to Maya Bay before mid-day.' },
    budget: 48000,
    budgetLabel: '₹32,000 – ₹75,000 / person',
    attractions: [
      { name: 'Grand Palace & Wat Arun, Bangkok', coords: [13.7500, 100.4913], note: 'Gilded riverfront royal temples' },
      { name: 'Phang Nga Bay & James Bond Island', coords: [8.2752, 98.5012], note: 'Towering emerald limestone sea stacks' },
      { name: 'Phi Phi Islands, Phuket', coords: [7.7407, 98.7784], note: 'Crystal lagoons & coral reefs' },
      { name: 'Chatuchak & Chinatown Night Market', coords: [13.7999, 100.5508], note: 'Vibrant lantern-lit street cuisine' }
    ],
    localExperiences: ['Longtail boat tour through limestone sea caves', 'Chao Phraya sunset dinner cruise', 'Authentic Thai cooking class'],
    tips: ['Use BTS Skytrain and river boats to beat Bangkok traffic.', 'Carry small baht notes for night markets.', 'Respect dress codes at royal temples.'],
    plannerData: { stays: ['Phuket Oceanfront Villa', 'Bangkok Riverside Hotel', 'Krabi Cliffside Resort'], foods: ['Pad Thai & Tom Yum Goong', 'Mango Sticky Rice', 'Yaowarat Seafood'], transport: ['Bangkok BTS & Chao Phraya Ferry', 'Andaman Speedboat'] }
  },
  {
    id: 6,
    slug: 'singapore',
    name: 'Singapore',
    region: 'Marina Bay & Sentosa',
    country: 'Singapore',
    continent: 'Asia',
    flag: '🇸🇬',
    coords: [1.3521, 103.8198],
    globeMarker: false,
    category: 'Cities',
    tags: ['Cities', 'Nature', 'Islands'],
    experiences: ['Family', 'Luxury', 'Solo'],
    collections: ['trending', 'recommended'],
    duration: '4 – 5 Days',
    img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509233725247-49e657c54213?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Futuristic biophilic Supertrees, iconic Marina Bay architecture, lush cloud domes, and UNESCO hawker culture.',
    intro: 'A visionary garden metropolis where futuristic steel-and-glass skylines intertwine with rainforest conservatories and multicultural heritage districts.',
    foodAndCulture: 'Savour Michelin-recognized hawker favourites—Hainanese Chicken Rice, Laksa, and Chilli Crab—across Chinatown, Kampong Glam, and Little India.',
    bestTime: 'Feb – Apr · Jul – Sep',
    weather: { summer: '26°C – 32°C · Equatorial warmth', winter: '25°C – 30°C · Lush afternoon showers', tip: 'Catch the Gardens by the Bay Supertree light show at 7:45 PM.' },
    budget: 78000,
    budgetLabel: '₹55,000 – ₹1.1L / person',
    attractions: [
      { name: 'Gardens by the Bay & Cloud Forest', coords: [1.2816, 103.8636], note: 'Biophilic glass domes & Supertree Grove' },
      { name: 'Marina Bay Sands SkyPark', coords: [1.2834, 103.8607], note: '360° harbour skyline panorama' },
      { name: 'Jewel Changi Rain Vortex', coords: [1.3602, 103.9897], note: 'World’s tallest indoor waterfall' },
      { name: 'Sentosa & Kampong Glam', coords: [1.2494, 103.8303], note: 'Island beaches & colourful heritage shophouses' }
    ],
    localExperiences: ['Evening Supertree Rhapsody light show', 'Hawker food crawl at Maxwell & Lau Pa Sat', 'Night Safari wildlife tram'],
    tips: ['Tap contactless bank cards directly on MRT gates.', 'Book Cloud Forest & SkyPark tickets ahead.', 'Carry a light umbrella for tropical breezes.'],
    plannerData: { stays: ['Marina Bay Design Hotel', 'Orchard Boutique Stay', 'Sentosa Cove Resort'], foods: ['Hainanese Chicken Rice', 'Katong Laksa', 'Chilli Crab & Kaya Toast'], transport: ['Singapore MRT Metro', 'Sentosa Express'] }
  },
  {
    id: 7,
    slug: 'vietnam',
    name: 'Vietnam',
    region: 'Ha Long Bay, Hoi An & Hanoi',
    country: 'Vietnam',
    continent: 'Asia',
    flag: '🇻🇳',
    coords: [20.9101, 107.1839],
    globeMarker: false,
    category: 'Nature',
    tags: ['Nature', 'Islands', 'Historical Places', 'Adventure'],
    experiences: ['Budget', 'Adventure', 'Solo', 'Family'],
    collections: ['hidden-gems', 'nature-escapes', 'trending'],
    duration: '7 – 10 Days',
    img: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1555921015-5532091f6026?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509233725247-49e657c54213?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Emerald Ha Long Bay limestone karsts, lantern-lit Hoi An rivers, misty terraced valleys, and vibrant street cafés.',
    intro: 'Sail past 1,600 limestone pillars rising from emerald waters in Ha Long Bay, wander lantern-strung alleys in Hoi An, and explore Hanoi’s Old Quarter.',
    foodAndCulture: 'Rich French-Indochine heritage meets aromatic Pho, crispy Banh Mi, egg coffee in Hanoi, and floating lantern traditions along the Thu Bon River.',
    bestTime: 'Feb – Apr · Sep – Nov',
    weather: { summer: '26°C – 34°C', winter: '15°C – 24°C · Crisp northern bay mist', tip: 'Choose an overnight boutique junk cruise in Bai Tu Long or Ha Long.' },
    budget: 52000,
    budgetLabel: '₹35,000 – ₹78,000 / person',
    attractions: [
      { name: 'Ha Long Bay Limestone Karsts', coords: [20.9101, 107.1839], note: 'UNESCO emerald bay & sea-kayak lagoons' },
      { name: 'Hoi An Ancient Lantern Town', coords: [15.8801, 108.3380], note: '16th-century merchant canals & silk lanterns' },
      { name: 'Ninh Binh Tam Coc Caves', coords: [20.2147, 105.9288], note: 'Rowboat rivers beneath towering karst cliffs' },
      { name: 'Golden Bridge, Da Nang', coords: [15.9951, 107.9964], note: 'Cloud-high pedestrian span held by stone hands' }
    ],
    localExperiences: ['Overnight cruise & kayaking in Ha Long Bay', 'Hanoi Old Quarter egg coffee tasting', 'Lantern boat ride in Hoi An'],
    tips: ['Check regional weather—north and central Vietnam peak differently.', 'Domestic flights save long overnight transit.', 'Book reputable eco-cruises in Ha Long Bay.'],
    plannerData: { stays: ['Ha Long Bay Boutique Cruise Cabin', 'Hoi An Riverside Villa', 'Hanoi Old Quarter Hotel'], foods: ['Hanoi Pho Bo & Bun Cha', 'Banh Mi & Egg Coffee', 'Hoi An Cao Lau'], transport: ['Domestic Air Hop', 'Private Cruise & Cyclo'] }
  },
  {
    id: 8,
    slug: 'south-korea',
    name: 'South Korea',
    region: 'Seoul, Gyeongju & Jeju',
    country: 'South Korea',
    continent: 'Asia',
    flag: '🇰🇷',
    coords: [37.5665, 126.9780],
    globeMarker: false,
    category: 'Cities',
    tags: ['Cities', 'Historical Places', 'Nature'],
    experiences: ['Solo', 'Luxury', 'Family'],
    collections: ['trending', 'recommended'],
    duration: '6 – 8 Days',
    img: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Joseon royal hanok villages beside futuristic Seoul towers, neon design districts, and volcanic Jeju trails.',
    intro: 'Seoul blends 600-year-old Gyeongbokgung Palace courtyards with cutting-edge architecture, Bukchon hanok rooftops, and vibrant K-culture districts.',
    foodAndCulture: 'Interactive Korean BBQ, Myeongdong night street stalls, traditional hanbok heritage, tea houses in Insadong, and lively café culture.',
    bestTime: 'Apr – Jun · Sep – Nov',
    weather: { summer: '23°C – 30°C', winter: '-4°C – 5°C · Crisp skies & ski resorts', tip: 'October autumn foliage transforms Bukhansan and Nami Island.' },
    budget: 120000,
    budgetLabel: '₹85,000 – ₹1.6L / person',
    attractions: [
      { name: 'Gyeongbokgung & Bukchon Hanok', coords: [37.5796, 126.9770], note: 'Royal Joseon palace & traditional tiled village' },
      { name: 'N Seoul Tower & Namsan', coords: [37.5512, 126.9882], note: 'Panoramic city skyline overlook' },
      { name: 'Hongdae & Myeongdong', coords: [37.5563, 126.9237], note: 'Street fashion, cafés & glowing night markets' },
      { name: 'Seongsan Ilchulbong, Jeju', coords: [33.4581, 126.9425], note: 'Volcanic sunrise tuff cone island crater' }
    ],
    localExperiences: ['Sunset hike along Seoul City Wall', 'Traditional tea tasting in Bukchon Hanok', 'KTX high-speed rail day trip to Gyeongju'],
    tips: ['Download Naver Map or KakaoMap for turn-by-turn navigation.', 'Pick up a T-Money card at Incheon Airport.', 'Try traditional markets like Gwangjang Market.'],
    plannerData: { stays: ['Bukchon Hanok Heritage Stay', 'Myeongdong Design Hotel', 'Jeju Coastal Retreat'], foods: ['Korean BBQ & Bibimbap', 'Gwangjang Market Bindaetteok', 'Bingsu & Specialty Coffee'], transport: ['Seoul Metro & T-Money', 'KTX Bullet Rail'] }
  },
  {
    id: 9,
    slug: 'nepal',
    name: 'Nepal',
    region: 'Kathmandu, Pokhara & Himalayas',
    country: 'Nepal',
    continent: 'Asia',
    flag: '🇳🇵',
    coords: [28.2096, 83.9856],
    globeMarker: false,
    category: 'Mountains',
    tags: ['Mountains', 'Adventure', 'Nature', 'Historical Places'],
    experiences: ['Adventure', 'Budget', 'Solo'],
    collections: ['adventure-top', 'nature-escapes', 'hidden-gems'],
    duration: '7 – 12 Days',
    img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544735716-ea9ef790f501?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Towering Himalayan peaks, serene Phewa Lake reflections in Pokhara, prayer-flag trails, and ancient stupas.',
    intro: 'Home to eight of the world’s fourteen highest summits, Nepal pairs awe-inspiring Annapurna and Everest vistas with warm Sherpa and Newari heritage.',
    foodAndCulture: 'Hearty Dal Bhat power meals, Himalayan butter tea, steamed momos, centuries-old Boudhanath prayer wheels, and mountain monastery serenity.',
    bestTime: 'Oct – Dec · Mar – May',
    weather: { summer: '18°C – 28°C (Valleys)', winter: '4°C – 18°C · Crystal-clear mountain mornings', tip: 'Autumn October–November offers the clearest Himalayan visibility.' },
    budget: 35000,
    budgetLabel: '₹22,000 – ₹55,000 / person',
    attractions: [
      { name: 'Pokhara & Sarangkot Sunrise', coords: [28.2439, 83.9486], note: 'Annapurna Machapuchare reflections over Phewa Lake' },
      { name: 'Boudhanath & Swayambhunath', coords: [27.7215, 85.3620], note: 'Ancient UNESCO Buddhist stupas in Kathmandu' },
      { name: 'Poon Hill & Annapurna Trails', coords: [28.4002, 83.6894], note: 'Accessible rhododendron & glacier panoramas' },
      { name: 'Chitwan Wildlife Reserve', coords: [27.5291, 84.3542], note: 'Subtropical jungle & one-horned rhino habitat' }
    ],
    localExperiences: ['Sunrise panorama from Sarangkot Ridge', 'Boating on Phewa Lake at golden hour', 'Guided cultural walk in Bhaktapur Durbar Square'],
    tips: ['Always carry cash NPR in mountain villages.', 'Acclimatize gradually on high-altitude treks.', 'Book morning mountain flights for clearest peaks.'],
    plannerData: { stays: ['Pokhara Lakeside Boutique Lodge', 'Kathmandu Heritage Courtyard Hotel', 'Mountain Teahouse'], foods: ['Nepali Dal Bhat Tarkari', 'Hand-Folded Momos', 'Himalayan Masala Tea'], transport: ['Domestic Mountain Flights', 'Private Jeep & Trekking Trails'] }
  },
  {
    id: 10,
    slug: 'sri-lanka',
    name: 'Sri Lanka',
    region: 'Ella, Kandy & South Coast',
    country: 'Sri Lanka',
    continent: 'Asia',
    flag: '🇱🇰',
    coords: [6.8667, 81.0466],
    globeMarker: false,
    category: 'Nature',
    tags: ['Nature', 'Mountains', 'Beaches', 'Islands'],
    experiences: ['Adventure', 'Relaxation', 'Budget', 'Family'],
    collections: ['hidden-gems', 'nature-escapes'],
    duration: '6 – 9 Days',
    img: 'https://images.unsplash.com/photo-1588598198321-9735fd52455b?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1588598198321-9735fd52455b?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546708973-b339540b5162?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Iconic Nine Arch Bridge trains through misty Ella tea ridges, ancient rock fortresses, and palm-lined southern coves.',
    intro: 'An emerald teardrop island where highland blue trains wind across cloud forests in Ella before descending to Galle’s colonial ramparts and surf beaches.',
    foodAndCulture: 'Fragrant Ceylon tea estates, crispy egg hoppers, fiery coconut sambol, ancient Sigiriya frescoes, and welcoming island communities.',
    bestTime: 'Dec – Apr (West/South/Hills) · May – Sep (East)',
    weather: { summer: '26°C – 32°C (Coast)', winter: '18°C – 28°C · Cool misty highlands', tip: 'Ride the Kandy-to-Ella scenic train in observation class.' },
    budget: 45000,
    budgetLabel: '₹30,000 – ₹68,000 / person',
    attractions: [
      { name: 'Nine Arch Bridge, Ella', coords: [6.8768, 81.0608], note: 'Viaduct bridge framed by tea hills & rainforest' },
      { name: 'Little Adam’s Peak', coords: [6.8634, 81.0626], note: 'Breezy sunrise ridge hike above Ella Gap' },
      { name: 'Sigiriya Lion Rock', coords: [7.9570, 80.7603], note: '5th-century sky citadel rising from jungle' },
      { name: 'Galle Dutch Fort & Mirissa', coords: [6.0305, 80.2170], note: 'Oceanfront bastion & whale-watching waters' }
    ],
    localExperiences: ['Kandy–Ella scenic blue mountain railway', 'Ceylon tea plantation tasting walk', 'Sunset walk along Galle Fort ramparts'],
    tips: ['Book Kandy–Ella reserved train tickets 30 days ahead.', 'Hire a private car-driver for effortless highland loops.', 'Visit Sigiriya at 7 AM to beat midday heat.'],
    plannerData: { stays: ['Ella Misty Ridge Chalet', 'Galle Fort Heritage Villa', 'Kandy Lake Retreat'], foods: ['Ceylon Rice & Curry', 'Crispy Egg Hoppers & Pol Sambol', 'Fresh King Coconut'], transport: ['Kandy–Ella Scenic Train', 'Private Chauffeur Sedan'] }
  },

  /* ==================== EUROPE ==================== */
  {
    id: 11,
    slug: 'switzerland',
    name: 'Switzerland',
    region: 'Swiss Alps & Interlaken',
    country: 'Switzerland',
    continent: 'Europe',
    flag: '🇨🇭',
    coords: [46.8182, 8.2275],
    globeMarker: true,
    category: 'Mountains',
    tags: ['Mountains', 'Adventure', 'Nature'],
    experiences: ['Adventure', 'Luxury', 'Family'],
    collections: ['popular', 'nature-escapes', 'adventure-top', 'recommended'],
    duration: '6 – 9 Days',
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Glacier-carved alpine valleys, cogwheel mountain railways, emerald lakes, and timeless Swiss precision.',
    intro: 'Switzerland fuses dramatic high-altitude peaks with effortless rail connectivity. From the Jungfraujoch ice ridge to Lake Lucerne and Lauterbrunnen, every valley frames a postcard.',
    foodAndCulture: 'Alpine Gruyère fondue, crispy Bernese rösti, artisan chocolatiers, watchmaking heritage, and pristine mountain villages.',
    bestTime: 'Jun – Sep · Dec – Feb',
    weather: { summer: '16°C – 24°C · Crisp alpine sun', winter: '-6°C – 3°C · Powder snow', tip: 'Bring layers—high glacier peaks stay sub-zero year-round.' },
    budget: 185000,
    budgetLabel: '₹1.2L – ₹2.5L / person',
    attractions: [
      { name: 'Jungfraujoch — Top of Europe', coords: [46.5475, 7.9851], note: '3,454m glacier plateau & ice palace' },
      { name: 'Zermatt & Matterhorn', coords: [46.0207, 7.7491], note: 'Car-free alpine village below the iconic pyramid peak' },
      { name: 'Lake Lucerne & Mount Pilatus', coords: [47.0502, 8.3093], note: 'Steamboat cruises & cogwheel railway' },
      { name: 'Lauterbrunnen Valley', coords: [46.5935, 7.9091], note: '72 waterfalls cascading down sheer limestone cliffs' }
    ],
    localExperiences: ['Scenic Glacier Express panoramic rail journey', 'Artisanal cheese & fondue tasting', 'Paragliding tandem flight over Interlaken'],
    tips: ['Get a Swiss Travel Pass for trains, buses, and lake steamers.', 'Book Jungfraujoch early morning slots for clear skies.', 'Village fountain water is pure glacial spring water.'],
    plannerData: { stays: ['Interlaken Alpine Chalet', 'Lucerne Lakeside Design Hotel', 'Zermatt Mountain Lodge'], foods: ['Cheese Fondue & Raclette', 'Bernese Rösti', 'Swiss Chocolates'], transport: ['Swiss Federal Railways (SBB)', 'Panoramic Cableways'] }
  },
  {
    id: 12,
    slug: 'italy',
    name: 'Italy',
    region: 'Rome, Venice & Amalfi Coast',
    country: 'Italy',
    continent: 'Europe',
    flag: '🇮🇹',
    coords: [41.9028, 12.4964],
    globeMarker: true,
    category: 'Historical Places',
    tags: ['Historical Places', 'Cities', 'Beaches', 'Mountains'],
    experiences: ['Luxury', 'Family', 'Solo'],
    collections: ['popular', 'recommended'],
    duration: '8 – 11 Days',
    img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1552832231-c57ed94366b7?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1533676802871-eca1ae998cd5?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Cliffside Amalfi villages, ancient Roman amphitheatres, Venice canals, and Renaissance masterpieces.',
    intro: 'Italy transforms every sense—from ancient marble plazas in Rome and Venetian lagoon bridges to pastel Positano cliffside homes above the sea.',
    foodAndCulture: 'Wood-fired Neapolitan pizza, Roman Cacio e Pepe, Tuscan olive groves, espresso bars, and living Renaissance art.',
    bestTime: 'Apr – Jun · Sep – Oct',
    weather: { summer: '24°C – 33°C · Sun-drenched coasts', winter: '6°C – 14°C · Quiet museums', tip: 'May and September offer warm light and calmer coastal towns.' },
    budget: 140000,
    budgetLabel: '₹95,000 – ₹1.9L / person',
    attractions: [
      { name: 'Positano & Amalfi Coast', coords: [40.6281, 14.4850], note: 'Cliff-clinging pastel homes & lemon groves' },
      { name: 'Colosseum & Roman Forum', coords: [41.8902, 12.4922], note: 'Monumental heart of ancient Rome' },
      { name: 'Venice Grand Canal', coords: [45.4408, 12.3155], note: 'Historic lagoon bridges & twilight gondolas' },
      { name: 'Seceda Ridge, Dolomites', coords: [46.6006, 11.7244], note: 'Jagged limestone peaks in northern Italy' }
    ],
    localExperiences: ['Handmade pasta class in Tuscany', 'Twilight boat cruise along Amalfi cliffs', 'Early-access Vatican tour'],
    tips: ['Book Colosseum and Uffizi timed tickets weeks ahead.', 'Ride Frecciarossa high-speed trains between major cities.', 'Validate regional train tickets before boarding.'],
    plannerData: { stays: ['Amalfi Cliffside Hotel', 'Rome Historic Suite', 'Venice Lagoon Boutique'], foods: ['Neapolitan Pizza', 'Roman Cacio e Pepe', 'Artisanal Gelato'], transport: ['Frecciarossa High-Speed Rail', 'Coastal Ferry'] }
  },
  {
    id: 13,
    slug: 'paris',
    name: 'France',
    region: 'Paris, Île-de-France',
    country: 'France',
    continent: 'Europe',
    flag: '🇫🇷',
    coords: [48.8566, 2.3522],
    globeMarker: false,
    category: 'Cities',
    tags: ['Cities', 'Historical Places'],
    experiences: ['Luxury', 'Solo', 'Family'],
    collections: ['popular', 'recommended'],
    duration: '5 – 7 Days',
    img: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Haussmann boulevards, illuminated Eiffel twilight, world-renowned Louvre art, and café mornings in Paris.',
    intro: 'Paris rewards unhurried wandering—from dawn pastries along the Seine to Impressionist galleries in Musée d’Orsay and Montmartre’s hilltop vistas.',
    foodAndCulture: 'Artisanal boulangeries, café terraces, haute patisserie, Impressionist art heritage, and twilight jazz in Saint-Germain.',
    bestTime: 'Apr – Jun · Sep – Oct',
    weather: { summer: '19°C – 27°C · Long golden evenings', winter: '3°C – 9°C · Cozy bistros', tip: 'Book Louvre and Eiffel Tower timed entry 2–3 weeks early.' },
    budget: 145000,
    budgetLabel: '₹1L – ₹2.1L / person',
    attractions: [
      { name: 'Eiffel Tower & Trocadéro', coords: [48.8584, 2.2945], note: 'Sparkling hourly light show after dusk' },
      { name: 'Louvre Museum', coords: [48.8606, 2.3376], note: 'Iconic glass pyramid & global art treasures' },
      { name: 'Montmartre & Sacré-Cœur', coords: [48.8867, 2.3431], note: 'Artists’ hill overlooking the city' },
      { name: 'Seine River & Île de la Cité', coords: [48.8530, 2.3499], note: 'Historic UNESCO riverfront heart' }
    ],
    localExperiences: ['Sunset cruise along the Seine', 'Morning pastry walk in Le Marais', 'Day trip to Versailles gardens'],
    tips: ['Use a Navigo Easy pass for seamless Metro rides.', 'Watch the Eiffel sparkle from Pont de Bir-Hakeim.', 'Visit museums during Friday late evenings.'],
    plannerData: { stays: ['Le Marais Heritage Hotel', 'Saint-Germain Suite', 'Montmartre Loft'], foods: ['Warm Butter Croissants', 'French Onion Soup', 'Macarons & Cheese'], transport: ['Paris Metro & RER', 'Seine River Shuttle'] }
  },
  {
    id: 14,
    slug: 'iceland',
    name: 'Iceland',
    region: 'Reykjavík, Ring Road & Golden Circle',
    country: 'Iceland',
    continent: 'Europe',
    flag: '🇮🇸',
    coords: [64.9631, -19.0208],
    globeMarker: true,
    category: 'Nature',
    tags: ['Nature', 'Adventure', 'Mountains', 'Islands'],
    experiences: ['Adventure', 'Solo', 'Luxury'],
    collections: ['trending', 'nature-escapes', 'adventure-top'],
    duration: '6 – 9 Days',
    img: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Northern Lights dancing over volcanic black-sand beaches, roaring waterfalls, and glacier ice lagoons.',
    intro: 'A surreal frontier of fire and ice. Drive the Ring Road past thundering waterfalls, steaming rift valleys, and diamond-strewn glacial lagoons.',
    foodAndCulture: 'Nordic geothermal baking, fresh Arctic char, cozy Reykjavík cafés, and centuries-old sagas shaped by volcanic landscapes.',
    bestTime: 'Sep – Mar (Aurora) · Jun – Aug (Midnight Sun)',
    weather: { summer: '9°C – 15°C · 22h daylight', winter: '-3°C – 4°C · Prime Aurora Borealis', tip: 'Pack waterproof windproof shells in every season.' },
    budget: 175000,
    budgetLabel: '₹1.3L – ₹2.4L / person',
    attractions: [
      { name: 'Jökulsárlón Glacier Lagoon', coords: [64.0784, -16.2306], note: 'Blue icebergs drifting to Diamond Beach' },
      { name: 'Skógafoss & Seljalandsfoss', coords: [63.5321, -19.5114], note: 'Iconic waterfalls along the south coast' },
      { name: 'Blue Lagoon Geothermal Spa', coords: [63.8804, -22.4495], note: 'Silica-rich mineral waters in lava fields' },
      { name: 'Kirkjufell Mountain', coords: [64.9417, -23.3069], note: 'Snæfellsnes Peninsula’s arrowhead peak' }
    ],
    localExperiences: ['Aurora Borealis night expedition', 'Vatnajökull blue ice cave hike', 'Geothermal lagoon soak under stars'],
    tips: ['Check road.is and vedur.is daily before driving.', 'Rent a 4x4 SUV between October and April.', 'Respect safety barriers near Reynisfjara waves.'],
    plannerData: { stays: ['Glass-Roof Aurora Cabin', 'Reykjavík Nordic Hotel', 'South Coast Lodge'], foods: ['Icelandic Lamb Soup', 'Fresh Arctic Char', 'Skyr Bowls'], transport: ['4x4 Ring Road SUV', 'Super-Jeep Glacier Tours'] }
  },
  {
    id: 15,
    slug: 'norway',
    name: 'Norway',
    region: 'Lofoten, Bergen & Geirangerfjord',
    country: 'Norway',
    continent: 'Europe',
    flag: '🇳🇴',
    coords: [62.1015, 7.0941],
    globeMarker: false,
    category: 'Nature',
    tags: ['Nature', 'Mountains', 'Adventure'],
    experiences: ['Adventure', 'Luxury', 'Solo'],
    collections: ['hidden-gems', 'nature-escapes'],
    duration: '6 – 9 Days',
    img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1520769669658-f07657f5a307?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Deep emerald fjords, Arctic Lofoten granite peaks, scenic mountain railways, and northern coastal cabins.',
    intro: 'Norway sculptures nature at colossal scale. Glide silently on electric fjord ferries, ride the Flåm railway, and hike above Arctic fishing villages.',
    foodAndCulture: 'Nordic coastal cuisine featuring fresh Arctic salmon, brown cheese (brunost), Bergen wooden wharves, and friluftsliv outdoor heritage.',
    bestTime: 'Jun – Aug · Nov – Feb (Aurora)',
    weather: { summer: '12°C – 21°C · Endless northern twilight', winter: '-5°C – 2°C · Tromsø Aurora season', tip: 'Pair the Oslo–Bergen train with the Flåm branch.' },
    budget: 180000,
    budgetLabel: '₹1.3L – ₹2.4L / person',
    attractions: [
      { name: 'Geirangerfjord', coords: [62.1008, 7.2059], note: 'UNESCO deep-blue fjord & Seven Sisters falls' },
      { name: 'Lofoten Islands', coords: [68.2086, 13.8825], note: 'Red rorbuer cabins beneath jagged peaks' },
      { name: 'Flåm Scenic Railway', coords: [60.8632, 7.1136], note: 'Mountain descent past Kjosfossen waterfall' },
      { name: 'Bergen Bryggen Wharf', coords: [60.3971, 5.3245], note: 'Historic colourful wooden harbor' }
    ],
    localExperiences: ['Electric fjord cruise through Nærøyfjord', 'Arctic rorbu cabin stay in Reine', 'Reinebringen ridge hike'],
    tips: ['Book Flåmsbana seats early in summer.', 'Waterproof hiking boots keep fjord trails comfortable.', 'Check seasonal ferry timetables.'],
    plannerData: { stays: ['Reine Rorbu Cabin', 'Flåm Fjord Hotel', 'Bergen Harbor Stay'], foods: ['Arctic Salmon & King Crab', 'Cinnamon Skillingsbolle', 'Nordic Tasting Menu'], transport: ['Vy Scenic Rail & Flåmsbana', 'Electric Fjord Ferries'] }
  },
  {
    id: 16,
    slug: 'greece',
    name: 'Greece',
    region: 'Santorini, Cyclades & Athens',
    country: 'Greece',
    continent: 'Europe',
    flag: '🇬🇷',
    coords: [36.3932, 25.4615],
    globeMarker: false,
    category: 'Islands',
    tags: ['Islands', 'Beaches', 'Historical Places'],
    experiences: ['Luxury', 'Relaxation', 'Family'],
    collections: ['popular', 'trending', 'recommended'],
    duration: '6 – 8 Days',
    img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Whitewashed Santorini caldera cliffs, cobalt-domed chapels, Aegean sunsets, and ancient Acropolis marble.',
    intro: 'Perched above a submerged volcanic caldera, Santorini shines with sugar-cube villages in Oia and Fira, paired effortlessly with classical Athens.',
    foodAndCulture: 'Mediterranean mezze, sun-ripened Greek salads, grilled octopus at seaside tavernas, olive oil tastings, and classical philosophy.',
    bestTime: 'May – Jun · Sep – Oct',
    weather: { summer: '25°C – 33°C · Bright Aegean sun', winter: '11°C – 16°C · Mild & peaceful', tip: 'Walk the Fira-to-Oia caldera cliff trail at golden hour.' },
    budget: 130000,
    budgetLabel: '₹90,000 – ₹1.8L / person',
    attractions: [
      { name: 'Oia Caldera Cliffside, Santorini', coords: [36.4618, 25.3753], note: 'Blue domes & legendary Aegean sunsets' },
      { name: 'Acropolis & Parthenon, Athens', coords: [37.9715, 23.7257], note: 'Iconic classical marble citadel' },
      { name: 'Red Beach & Volcanic Hot Springs', coords: [36.3484, 25.3946], note: 'Crimson sea cliffs & caldera sailing' },
      { name: 'Milos Sarakiniko Lunar Cove', coords: [36.7426, 24.4586], note: 'Sculpted white volcanic rock shoreline' }
    ],
    localExperiences: ['Catamaran sail across the Santorini caldera', 'Fira to Oia scenic cliff walk', 'Sunset dinner overlooking Plaka in Athens'],
    tips: ['Book Cyclades high-speed ferries ahead in summer.', 'Wear gripped sandals on polished cobblestone lanes.', 'Stay in Imerovigli for serene caldera panoramas.'],
    plannerData: { stays: ['Oia Caldera Cave Suite', 'Imerovigli Boutique Villa', 'Athens Acropolis View Hotel'], foods: ['Greek Mezze & Fava', 'Grilled Aegean Seafood', 'Baklava & Greek Coffee'], transport: ['Cyclades Fast Ferries', 'Domestic Aegean Flights'] }
  },
  {
    id: 17,
    slug: 'netherlands',
    name: 'Netherlands',
    region: 'Amsterdam & Countryside',
    country: 'Netherlands',
    continent: 'Europe',
    flag: '🇳🇱',
    coords: [52.3676, 4.9041],
    globeMarker: false,
    category: 'Cities',
    tags: ['Cities', 'Historical Places', 'Nature'],
    experiences: ['Solo', 'Family', 'Relaxation'],
    collections: ['popular'],
    duration: '4 – 6 Days',
    img: 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'UNESCO concentric canals, gabled Golden Age townhouses, cycling boulevards, and vibrant tulip fields.',
    intro: 'Amsterdam charms visitors with tranquil tree-lined waterways, Van Gogh and Rijksmuseum masterworks, and windmill-dotted countryside minutes away.',
    foodAndCulture: 'Warm caramel stroopwafels, aged Gouda cheese markets, cycling-first city design, and centuries of Dutch Golden Age artistry.',
    bestTime: 'Apr – May (Tulips) · Jun – Sep',
    weather: { summer: '17°C – 24°C · Breezy canal light', winter: '2°C – 7°C · Festive reflections', tip: 'Visit Keukenhof tulip gardens between mid-April and early May.' },
    budget: 125000,
    budgetLabel: '₹88,000 – ₹1.6L / person',
    attractions: [
      { name: 'Jordaan & Canal Ring', coords: [52.3752, 4.8840], note: '17th-century UNESCO bridges & cafés' },
      { name: 'Rijksmuseum & Van Gogh Museum', coords: [52.3599, 4.8852], note: 'Rembrandt & Van Gogh masterpieces' },
      { name: 'Zaanse Schans Windmills', coords: [52.4731, 4.8165], note: 'Historic wooden windmills & artisan workshops' },
      { name: 'Keukenhof Tulip Gardens', coords: [52.2697, 4.5469], note: 'Seasonal explosion of 7 million spring blooms' }
    ],
    localExperiences: ['Twilight electric canal boat cruise', 'Guided bicycle tour across Jordaan & Vondelpark', 'Spring tulip fields excursion'],
    tips: ['Reserve Rijksmuseum and Anne Frank House tickets online early.', 'Watch for dedicated red bike lanes when crossing streets.', 'Use OV-chipkaart or contactless tap on trams.'],
    plannerData: { stays: ['Canal-House Boutique Hotel', 'Jordaan Design Loft', 'Museumplein Stay'], foods: ['Warm Stroopwafels', 'Dutch Pancakes & Cheese', 'Indonesian Rijsttafel'], transport: ['Amsterdam Trams & Bikes', 'NS Sprinter Rail'] }
  },
  {
    id: 18,
    slug: 'spain',
    name: 'Spain',
    region: 'Barcelona & Andalusia',
    country: 'Spain',
    continent: 'Europe',
    flag: '🇪🇸',
    coords: [41.3874, 2.1686],
    globeMarker: false,
    category: 'Cities',
    tags: ['Cities', 'Historical Places', 'Beaches'],
    experiences: ['Solo', 'Family', 'Luxury'],
    collections: ['popular', 'trending'],
    duration: '6 – 8 Days',
    img: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Gaudí’s soaring Sagrada Família, mosaic Park Güell terraces, Gothic Quarter tapas bars, and Mediterranean beaches.',
    intro: 'Barcelona radiates architectural imagination—blending Antoni Gaudí’s surreal modernism with sun-warmed Mediterranean shores and lively Catalan plazas.',
    foodAndCulture: 'Late-evening tapas hopping, saffron seafood paella, La Boqueria market stalls, Catalan modernism, and flamenco rhythms.',
    bestTime: 'May – Jun · Sep – Oct',
    weather: { summer: '24°C – 31°C · Sunny beaches', winter: '10°C – 16°C · Pleasant city walks', tip: 'Book Sagrada Família tower slots for afternoon stained-glass light.' },
    budget: 130000,
    budgetLabel: '₹90,000 – ₹1.7L / person',
    attractions: [
      { name: 'La Sagrada Família', coords: [41.4036, 2.1744], note: 'Gaudí’s iconic stone & stained-glass basilica' },
      { name: 'Park Güell Terraces', coords: [41.4145, 2.1527], note: 'Mosaic colonnades overlooking Barcelona & sea' },
      { name: 'Gothic Quarter (Barri Gòtic)', coords: [41.3833, 2.1761], note: 'Medieval stone alleys & hidden plazas' },
      { name: 'Barceloneta Coastline', coords: [41.3792, 2.1895], note: 'Palm-lined Mediterranean boardwalk' }
    ],
    localExperiences: ['Architectural walk through Passeig de Gràcia', 'Tapas & La Boqueria tasting tour', 'Sunset from Bunkers del Carmel'],
    tips: ['Pre-book Sagrada Família & Park Güell weeks in advance.', 'Use T-Casual metro cards for city travel.', 'Dinner in Spain typically starts after 8:30 PM.'],
    plannerData: { stays: ['Eixample Modernist Hotel', 'Gothic Quarter Boutique', 'Barceloneta Sea View'], foods: ['Seafood Paella & Patatas Bravas', 'Churros con Chocolate', 'Catalan Crema'], transport: ['Barcelona Metro', 'Renfe AVE High-Speed Rail'] }
  },
  {
    id: 19,
    slug: 'austria',
    name: 'Austria',
    region: 'Hallstatt, Salzburg & Tyrol',
    country: 'Austria',
    continent: 'Europe',
    flag: '🇦🇹',
    coords: [47.5622, 13.6493],
    globeMarker: false,
    category: 'Mountains',
    tags: ['Mountains', 'Nature', 'Historical Places'],
    experiences: ['Relaxation', 'Luxury', 'Family'],
    collections: ['hidden-gems', 'nature-escapes'],
    duration: '5 – 7 Days',
    img: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Fairytale lakeside village of Hallstatt mirrored in Dachstein waters, imperial Vienna palaces, and alpine passes.',
    intro: 'Tucked between sheer Salzkammergut peaks and glassy Lake Hallstätter, Austria blends UNESCO alpine serenity with baroque music heritage.',
    foodAndCulture: 'Classical Viennese coffeehouse culture, warm apple strudel, Mozart concerts in Salzburg, and centuries-old alpine salt-mine history.',
    bestTime: 'May – Oct · Dec (Winter Markets)',
    weather: { summer: '17°C – 25°C · Clear lake views', winter: '-3°C – 4°C · Snow-dusted chalets', tip: 'Arrive in Hallstatt before 9 AM or stay overnight for quiet lakeside reflections.' },
    budget: 145000,
    budgetLabel: '₹1L – ₹1.85L / person',
    attractions: [
      { name: 'Hallstatt Lakeside Village', coords: [47.5622, 13.6493], note: '16th-century alpine houses above Lake Hallstätter' },
      { name: 'Five Fingers Skywalk, Dachstein', coords: [47.5236, 13.7044], note: 'Dramatic cliffside viewing platform' },
      { name: 'Salzburg Old Town & Fortress', coords: [47.7954, 13.0475], note: 'Baroque spires & Mozart’s birthplace' },
      { name: 'Schönbrunn Palace, Vienna', coords: [48.1858, 16.3128], note: 'Imperial gardens & classical halls' }
    ],
    localExperiences: ['Electric boat glide across Lake Hallstätter', 'Ride the historic Hallstatt Skywalk funicular', 'Viennese coffeehouse & Mozart evening'],
    tips: ['Take the ÖBB train + lake ferry directly to Hallstatt.', 'Explore nearby Gosausee for quieter alpine trails.', 'Reserve concert tickets in Salzburg or Vienna ahead.'],
    plannerData: { stays: ['Hallstatt Heritage Lake Hotel', 'Salzburg Old Town Boutique', 'Tyrol Alpine Chalet'], foods: ['Warm Apfelstrudel & Melange Coffee', 'Austrian Kaiserschmarrn', 'Alpine Lake Trout'], transport: ['ÖBB Railjet & Lake Ferry', 'Mountain Cableways'] }
  },
  {
    id: 20,
    slug: 'united-kingdom',
    name: 'United Kingdom',
    region: 'London, Cotswolds & Scottish Highlands',
    country: 'United Kingdom',
    continent: 'Europe',
    flag: '🇬🇧',
    coords: [51.5072, -0.1276],
    globeMarker: false,
    category: 'Cities',
    tags: ['Cities', 'Historical Places'],
    experiences: ['Solo', 'Family', 'Luxury'],
    collections: ['popular', 'recommended'],
    duration: '6 – 8 Days',
    img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Tower Bridge along the Thames, historic Westminster landmarks, world-class free museums, and West End culture.',
    intro: 'London bridges royal pageantry and contemporary creativity—from Big Ben and Borough Market to Shoreditch galleries and day trips to Stonehenge or Edinburgh.',
    foodAndCulture: 'Traditional afternoon tea, Borough Market street food, historic West End theatre, and multicultural culinary neighbourhoods.',
    bestTime: 'May – Sep',
    weather: { summer: '16°C – 24°C · Long park evenings', winter: '4°C – 10°C · Festive lights', tip: 'Many national museums including the British Museum offer free entry.' },
    budget: 155000,
    budgetLabel: '₹1.1L – ₹2.1L / person',
    attractions: [
      { name: 'Tower Bridge & Tower of London', coords: [51.5055, -0.0754], note: 'Victorian Thames icon & Crown Jewels' },
      { name: 'Big Ben & Westminster Abbey', coords: [51.5007, -0.1246], note: 'Gothic parliamentary skyline' },
      { name: 'British Museum & National Gallery', coords: [51.5194, -0.1270], note: 'Centuries of global art & antiquities' },
      { name: 'Covent Garden & Soho', coords: [51.5117, -0.1240], note: 'West End theatres & lively dining' }
    ],
    localExperiences: ['Thames clipper cruise past illuminated bridges', 'Borough Market artisanal food tasting', 'West End evening show'],
    tips: ['Tap contactless card directly on the London Underground.', 'Walk along the South Bank from Westminster to Tower Bridge.', 'Always carry a compact umbrella.'],
    plannerData: { stays: ['Covent Garden Boutique Hotel', 'South Bank Design Stay', 'Kensington Townhouse'], foods: ['Borough Market Street Food', 'Classic Afternoon Tea', 'Fish & Chips'], transport: ['London Underground & River Bus', 'National Rail'] }
  },

  /* ==================== AMERICA ==================== */
  {
    id: 21,
    slug: 'usa',
    name: 'USA',
    region: 'New York & Grand Canyon',
    country: 'United States',
    continent: 'America',
    flag: '🇺🇸',
    coords: [40.7128, -74.0060],
    globeMarker: false,
    category: 'Cities',
    tags: ['Cities', 'Adventure', 'Nature'],
    experiences: ['Adventure', 'Family', 'Luxury', 'Solo'],
    collections: ['popular', 'adventure-top', 'recommended'],
    duration: '8 – 12 Days',
    img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Electric Manhattan skylines, Central Park horizons, and the monumental red-rock chasms of the Grand Canyon.',
    intro: 'Pair the unmistakable skyline energy of New York City—from Brooklyn Bridge to Broadway—with the awe-inspiring desert geology of Arizona’s Grand Canyon.',
    foodAndCulture: 'New York classic bagels, wood-fired pizza slices, Broadway stagecraft, Jazz clubs in Greenwich Village, and Southwest Navajo canyon heritage.',
    bestTime: 'Apr – Jun · Sep – Oct',
    weather: { summer: '24°C – 33°C', winter: '0°C – 9°C (NYC) · Crisp canyon rims', tip: 'Watch Grand Canyon sunrise from Mather Point or Hopi Point.' },
    budget: 210000,
    budgetLabel: '₹1.5L – ₹2.9L / person',
    attractions: [
      { name: 'Manhattan Skyline & Central Park', coords: [40.7829, -73.9654], note: 'Top of the Rock, Fifth Ave & green oasis' },
      { name: 'Brooklyn Bridge & DUMBO', coords: [40.7061, -73.9969], note: 'Historic suspension walk & skyline views' },
      { name: 'Grand Canyon South Rim', coords: [36.0544, -112.1401], note: 'Mile-deep Colorado River canyon panorama' },
      { name: 'Times Square & Broadway', coords: [40.7580, -73.9855], note: 'World capital of live musical theatre' }
    ],
    localExperiences: ['Sunset walk across Brooklyn Bridge', 'Grand Canyon rim trail & stargazing', 'Evening Broadway theatre performance'],
    tips: ['Use OMNY contactless tap on the NYC Subway.', 'Reserve Grand Canyon lodge stays months ahead.', 'Carry layers for desert sunset temperature drops.'],
    plannerData: { stays: ['Midtown Manhattan Boutique Hotel', 'Brooklyn DUMBO Loft', 'Grand Canyon Rim Lodge'], foods: ['NY Artisanal Bagels & Pizza', 'Chelsea Market Street Food', 'Southwest Grill'], transport: ['NYC Subway & Domestic Flight', 'Arizona Scenic SUV'] }
  },
  {
    id: 22,
    slug: 'canada',
    name: 'Canada',
    region: 'Banff & Lake Louise, Rockies',
    country: 'Canada',
    continent: 'America',
    flag: '🇨🇦',
    coords: [51.1784, -115.5708],
    globeMarker: false,
    category: 'Mountains',
    tags: ['Mountains', 'Nature', 'Adventure'],
    experiences: ['Adventure', 'Nature', 'Family', 'Relaxation'],
    collections: ['nature-escapes', 'adventure-top', 'hidden-gems'],
    duration: '6 – 8 Days',
    img: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Glacial turquoise Lake Louise and Moraine Lake framed by towering Canadian Rockies pine ridges.',
    intro: 'In the heart of Banff National Park, mineral-fed glacial lakes glow brilliant emerald beneath snow-dusted spires and wildlife-rich alpine passes.',
    foodAndCulture: 'Cozy mountain lodge dining, maple treats, Indigenous Stoney Nakoda stories, and warm Canadian wilderness hospitality.',
    bestTime: 'Jun – Sep (Lakes) · Dec – Mar (Ski)',
    weather: { summer: '14°C – 23°C · Thawed turquoise lakes', winter: '-12°C – -2°C · Frozen lakes & powder', tip: 'Book Parks Canada shuttle tickets early for Moraine Lake access.' },
    budget: 185000,
    budgetLabel: '₹1.3L – ₹2.4L / person',
    attractions: [
      { name: 'Moraine Lake & Valley of Ten Peaks', coords: [51.3217, -116.1860], note: 'Iconic glacial-blue basin in Banff' },
      { name: 'Lake Louise & Plain of Six Glaciers', coords: [51.4254, -116.1773], note: 'Emerald lake & high alpine teahouse trail' },
      { name: 'Icefields Parkway', coords: [52.2206, -117.2244], note: 'One of Earth’s most scenic glacier highways' },
      { name: 'Banff Gondola, Sulphur Mountain', coords: [51.1483, -115.5572], note: '360° boardwalk overlooking Bow Valley' }
    ],
    localExperiences: ['Sunrise canoe paddle on Lake Louise', 'Drive the Icefields Parkway to Columbia Icefield', 'Soak in Banff Upper Hot Springs'],
    tips: ['Private cars are restricted at Moraine Lake—reserve shuttles early.', 'Always carry bear spray on backcountry trails.', 'Purchase a Parks Canada Discovery Pass.'],
    plannerData: { stays: ['Banff Alpine Timber Lodge', 'Lake Louise Mountain Chalet', 'Canmore Cabin'], foods: ['Alberta Bison & Mountain Fare', 'Fresh Salmon & Maple Pastries', 'Lodge Hot Chocolate'], transport: ['Calgary (YYC) Rental SUV', 'Parks Canada Roam Shuttles'] }
  },
  {
    id: 23,
    slug: 'brazil',
    name: 'Brazil',
    region: 'Rio de Janeiro',
    country: 'Brazil',
    continent: 'America',
    flag: '🇧🇷',
    coords: [-22.9068, -43.1729],
    globeMarker: false,
    category: 'Beaches',
    tags: ['Beaches', 'Cities', 'Mountains', 'Adventure'],
    experiences: ['Adventure', 'Solo', 'Relaxation'],
    collections: ['trending', 'recommended'],
    duration: '6 – 8 Days',
    img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Dramatic Sugarloaf granite peaks, lush Tijuca rainforest, golden Copacabana crescents, and samba rhythms.',
    intro: 'Rio de Janeiro unfolds where jungle-clad mountains plunge straight into Atlantic surf—crowned by Christ the Redeemer and sunset views from Sugarloaf.',
    foodAndCulture: 'Samba rhythms in Lapa, fresh açaí bowls along Ipanema, traditional Feijoada, and vibrant street art on the Selarón Steps.',
    bestTime: 'May – Oct (Mild & Clear) · Feb (Carnival)',
    weather: { summer: '26°C – 34°C · Energetic beach season', winter: '20°C – 26°C · Clear skies', tip: 'Take the Sugarloaf cable car 90 minutes before sunset.' },
    budget: 165000,
    budgetLabel: '₹1.15L – ₹2.2L / person',
    attractions: [
      { name: 'Christ the Redeemer, Corcovado', coords: [-22.9519, -43.2105], note: 'Art Deco summit monument above Guanabara Bay' },
      { name: 'Sugarloaf Mountain Cableway', coords: [-22.9492, -43.1546], note: 'Two-stage glass cable car over ocean cliffs' },
      { name: 'Ipanema & Copacabana Beaches', coords: [-22.9868, -43.2044], note: 'Iconic mosaic promenades & surf' },
      { name: 'Escadaria Selarón & Santa Teresa', coords: [-22.9153, -43.1792], note: 'Hand-tiled mosaic staircase & bohemian tram' }
    ],
    localExperiences: ['Sunset at Arpoador Rock in Ipanema', 'Tijuca National Park waterfall hike', 'Live samba evening in Lapa'],
    tips: ['Book Corcovado cog-train tickets online early.', 'Use licensed ride-hailing apps at night.', 'Leave valuables in hotel safes before heading to the beach.'],
    plannerData: { stays: ['Ipanema Oceanfront Hotel', 'Santa Teresa Boutique Mansion', 'Copacabana Design Stay'], foods: ['Açaí na Tigela & Pão de Queijo', 'Brazilian Churrasco & Feijoada', 'Fresh Coconut Water'], transport: ['Rio Metro & Ride-Hailing', 'Corcovado Rack Railway'] }
  },
  {
    id: 24,
    slug: 'mexico',
    name: 'Mexico',
    region: 'Cancun, Tulum & Yucatán',
    country: 'Mexico',
    continent: 'America',
    flag: '🇲🇽',
    coords: [21.1619, -86.8515],
    globeMarker: false,
    category: 'Beaches',
    tags: ['Beaches', 'Historical Places', 'Islands', 'Nature'],
    experiences: ['Relaxation', 'Adventure', 'Family', 'Luxury'],
    collections: ['popular', 'trending'],
    duration: '6 – 8 Days',
    img: 'https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Turquoise Caribbean shores in Cancun, subterranean limestone cenotes, and ancient Mayan coastal ruins.',
    intro: 'The Yucatán coastline pairs Cancun’s luminous Caribbean waters and Isla Mujeres reefs with jungle cenotes and clifftop Mayan temples at Tulum and Chichén Itzá.',
    foodAndCulture: 'Authentic Yucatán Cochinita Pibil, handmade corn tacos, fresh guacamole, vibrant Mayan textiles, and warm coastal hospitality.',
    bestTime: 'Dec – Apr (Dry Caribbean Season)',
    weather: { summer: '26°C – 33°C · Warm sea waters', winter: '22°C – 28°C · Sunny & breezy', tip: 'Visit Chichén Itzá and cenotes early at 8 AM.' },
    budget: 155000,
    budgetLabel: '₹1.1L – ₹2.1L / person',
    attractions: [
      { name: 'Chichén Itzá El Castillo', coords: [20.6843, -88.5678], note: 'UNESCO Mayan pyramid complex' },
      { name: 'Isla Mujeres Coral Reefs', coords: [21.2322, -86.7341], note: 'Playa Norte powder sand & clear lagoons' },
      { name: 'Cenote Ik Kil & Suytun', coords: [20.6610, -88.5503], note: 'Sunlit freshwater limestone sinkholes' },
      { name: 'Tulum Cliffside Ruins', coords: [20.2149, -87.4293], note: 'Mayan temples overlooking turquoise surf' }
    ],
    localExperiences: ['Swim in crystal-clear jungle cenotes', 'Catamaran crossing to Isla Mujeres', 'Sunrise tour of Tulum Mayan citadel'],
    tips: ['Use biodegradable sunscreen before entering cenotes.', 'Carry Mexican pesos for small local taco stands.', 'Combine coastal relaxation with a Yucatán heritage day trip.'],
    plannerData: { stays: ['Cancun Oceanfront Resort', 'Isla Mujeres Boutique Stay', 'Tulum Eco-Jungle Lodge'], foods: ['Street Tacos al Pastor & Ceviche', 'Yucatán Cochinita Pibil', 'Fresh Churros & Horchata'], transport: ['ADO Coach & Private Transfer', 'Ultramar Island Ferry'] }
  },
  {
    id: 25,
    slug: 'peru',
    name: 'Peru',
    region: 'Machu Picchu, Cusco & Sacred Valley',
    country: 'Peru',
    continent: 'America',
    flag: '🇵🇪',
    coords: [-13.1631, -72.5450],
    globeMarker: false,
    category: 'Historical Places',
    tags: ['Historical Places', 'Mountains', 'Adventure'],
    experiences: ['Adventure', 'Solo', 'Luxury'],
    collections: ['hidden-gems', 'adventure-top', 'recommended'],
    duration: '7 – 10 Days',
    img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Cloud-wrapped Inca stone citadel of Machu Picchu, cobblestone Cusco plazas, and rainbow Andean ridges.',
    intro: 'High in the Peruvian Andes, Inca stone terraces cling to mist-shrouded peaks at Machu Picchu—connected via the scenic Sacred Valley and historic Cusco.',
    foodAndCulture: 'Peru’s acclaimed gastronomy—zesty Lima ceviche, Sacred Valley purple corn, handwoven alpaca textiles, and living Quechua traditions.',
    bestTime: 'May – Sep (Dry Andean Season)',
    weather: { summer: '14°C – 22°C (Andes)', winter: '4°C – 19°C · Clear dry skies', tip: 'Spend 2 nights in the Sacred Valley first to acclimatize smoothly.' },
    budget: 175000,
    budgetLabel: '₹1.25L – ₹2.3L / person',
    attractions: [
      { name: 'Machu Picchu Citadel', coords: [-13.1631, -72.5450], note: '15th-century Inca sky sanctuary' },
      { name: 'Cusco Plaza de Armas & Sacsayhuamán', coords: [-13.5167, -71.9788], note: 'Monumental Inca stonework & colonial arcades' },
      { name: 'Maras Salt Mines & Moray', coords: [-13.3036, -72.1558], note: 'Terraced Andean agricultural circles' },
      { name: 'Vinicunca Rainbow Mountain', coords: [-13.8694, -71.3031], note: 'Mineral-striped 5,000m Andean ridge' }
    ],
    localExperiences: ['Glass-domed Vistadome train to Aguas Calientes', 'Weaving workshop with Sacred Valley artisans', 'Lima culinary & ceviche tour'],
    tips: ['Book Machu Picchu Circuit 2 entry tickets months ahead.', 'Hydrate well and rest on day 1 in Cusco/Sacred Valley.', 'Carry your original passport for train & citadel entry.'],
    plannerData: { stays: ['Sacred Valley Mountain Sanctuary', 'Cusco Historic Courtyard Hotel', 'Lima Miraflores Boutique'], foods: ['Fresh Peruvian Ceviche', 'Lomo Saltado & Quinoa', 'Andean Coca Tea'], transport: ['PeruRail Vistadome', 'Domestic Flight Lima–Cusco'] }
  },

  /* ==================== AFRICA & OCEANIA ==================== */
  {
    id: 26,
    slug: 'egypt',
    name: 'Egypt',
    region: 'Giza Pyramids, Cairo & Nile',
    country: 'Egypt',
    continent: 'Africa & Oceania',
    flag: '🇪🇬',
    coords: [29.9792, 31.1342],
    globeMarker: false,
    category: 'Historical Places',
    tags: ['Historical Places', 'Adventure'],
    experiences: ['Adventure', 'Family', 'Luxury'],
    collections: ['popular', 'recommended'],
    duration: '6 – 9 Days',
    img: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1552832231-c57ed94366b7?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Monumental Giza Pyramids & Great Sphinx, golden Nile felucca sails, and Luxor’s ancient temple colonnades.',
    intro: 'Walk among 4,500-year-old pharaonic wonders—from the Great Pyramids on the Giza plateau to Aswan’s tranquil river islands and Luxor’s Karnak temples.',
    foodAndCulture: 'Aromatic Egyptian Koshari, warm pita & falafel, mint tea in Khan el-Khalili bazaar, and Nubian riverside hospitality.',
    bestTime: 'Oct – Apr (Cool Desert Season)',
    weather: { summer: '30°C – 41°C · Intense desert sun', winter: '14°C – 24°C · Ideal temple exploration', tip: 'Visit Giza Plateau at 8 AM opening for golden light.' },
    budget: 95000,
    budgetLabel: '₹65,000 – ₹1.4L / person',
    attractions: [
      { name: 'Pyramids of Giza & Great Sphinx', coords: [29.9792, 31.1342], note: 'Last standing Wonder of the Ancient World' },
      { name: 'Karnak & Luxor Temples', coords: [25.7188, 32.6573], note: 'Towering sandstone hypostyle halls' },
      { name: 'Valley of the Kings', coords: [25.7402, 32.6014], note: 'Painted royal tombs carved into desert cliffs' },
      { name: 'Aswan Nile Felucca Islands', coords: [24.0889, 32.8998], note: 'Granite boulders & colourful Nubian villages' }
    ],
    localExperiences: ['3-night Nile cruise between Luxor and Aswan', 'Sunset felucca sail past Elephantine Island', 'Evening lantern walk in Khan el-Khalili'],
    tips: ['Hire a certified Egyptologist guide for Luxor and Giza.', 'Carry sunhat, breathable linen, and bottled water.', 'Fly Cairo–Aswan/Luxor to save long overland hours.'],
    plannerData: { stays: ['Giza Pyramid-View Boutique Hotel', 'Nile River Cruise Cabin', 'Aswan Nubian Eco-Lodge'], foods: ['Egyptian Koshari & Taameya', 'Nile Grilled Kebabs', 'Fresh Hibiscus & Mint Tea'], transport: ['Domestic Flight Cairo–Luxor', 'Nile Felucca & Cruise'] }
  },
  {
    id: 27,
    slug: 'south-africa',
    name: 'South Africa',
    region: 'Cape Town & Cape Peninsula',
    country: 'South Africa',
    continent: 'Africa & Oceania',
    flag: '🇿🇦',
    coords: [-33.9249, 18.4241],
    globeMarker: false,
    category: 'Nature',
    tags: ['Nature', 'Mountains', 'Beaches', 'Cities'],
    experiences: ['Adventure', 'Luxury', 'Family'],
    collections: ['popular', 'nature-escapes', 'trending'],
    duration: '7 – 10 Days',
    img: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Flat-topped Table Mountain towering over Cape Town, Atlantic Chapman’s Peak drives, and coastal penguin coves.',
    intro: 'Cape Town crowns the meeting of two oceans with dramatic sandstone cliffs, Stellenbosch vineyards, Bo-Kaap’s colourful streets, and Boulders Beach penguins.',
    foodAndCulture: 'Cape Malay spiced cuisine in Bo-Kaap, waterfront seafood dining, world-class winelands, and vibrant design markets.',
    bestTime: 'Nov – Apr (Summer) · May – Sep (Whales/Safari)',
    weather: { summer: '20°C – 28°C · Sunny coastal days', winter: '11°C – 18°C · Lush green mountains', tip: 'Ride the Table Mountain Aerial Cableway on the first clear morning.' },
    budget: 145000,
    budgetLabel: '₹1L – ₹1.95L / person',
    attractions: [
      { name: 'Table Mountain Aerial Cableway', coords: [-33.9628, 18.4098], note: '1,085m flat-topped plateau above city & sea' },
      { name: 'Cape of Good Hope & Chapman’s Peak', coords: [-34.3568, 18.4740], note: 'Dramatic coastal headland & ocean drive' },
      { name: 'Boulders Beach Penguin Colony', coords: [-34.1972, 18.4511], note: 'Granite-sheltered cove home to African penguins' },
      { name: 'Bo-Kaap & V&A Waterfront', coords: [-33.9209, 18.4146], note: 'Vibrant heritage neighbourhood & harbour' }
    ],
    localExperiences: ['Scenic drive along Chapman’s Peak at sunset', 'Kirstenbosch Botanical Gardens treetop canopy walk', 'Cape Peninsula wildlife & vineyard tour'],
    tips: ['Table Mountain cableway closes during high winds—keep a flexible morning.', 'Book Robben Island ferry tickets early.', 'Pair Cape Town with a Kruger or Garden Route extension.'],
    plannerData: { stays: ['Camps Bay Oceanfront Suite', 'V&A Waterfront Design Hotel', 'Stellenbosch Vineyard Lodge'], foods: ['Cape Malay Bobotie', 'Fresh Harbour Seafood', 'Artisan Rooibos & Pastries'], transport: ['Scenic Self-Drive / Chauffeur', 'MyCiTi & Cableway'] }
  },
  {
    id: 28,
    slug: 'kenya',
    name: 'Kenya',
    region: 'Maasai Mara & Amboseli',
    country: 'Kenya',
    continent: 'Africa & Oceania',
    flag: '🇰🇪',
    coords: [-1.4061, 35.0172],
    globeMarker: false,
    category: 'Adventure',
    tags: ['Adventure', 'Nature'],
    experiences: ['Adventure', 'Luxury', 'Family'],
    collections: ['adventure-top', 'nature-escapes', 'recommended'],
    duration: '6 – 8 Days',
    img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Golden acacia savannahs of Maasai Mara, Mount Kilimanjaro backdrops in Amboseli, and sunrise wildlife safaris.',
    intro: 'Witness Earth’s greatest wildlife theatre across Kenya’s endless grasslands—spotting elephants beneath Kilimanjaro in Amboseli and big cats across the Maasai Mara.',
    foodAndCulture: 'Maasai warrior beadwork and storytelling, Kenyan AA single-origin coffee, Nyama Choma bush dinners under star-filled skies.',
    bestTime: 'Jul – Oct (Great Migration) · Jan – Feb',
    weather: { summer: '16°C – 27°C · Dry savannah mornings', winter: '15°C – 26°C · Clear Kilimanjaro views', tip: 'Early 6 AM game drives offer peak predator activity and golden light.' },
    budget: 170000,
    budgetLabel: '₹1.2L – ₹2.4L / person',
    attractions: [
      { name: 'Maasai Mara National Reserve', coords: [-1.4061, 35.0172], note: 'Rolling savannahs & Big Five wildlife' },
      { name: 'Amboseli Elephant Plains', coords: [-2.6527, 37.2606], note: 'Herds framed by snow-capped Kilimanjaro' },
      { name: 'Lake Nakuru Flamingo Shores', coords: [-0.3672, 36.0922], note: 'Rift Valley rhino sanctuary & birdlife' },
      { name: 'Nairobi Giraffe Centre', coords: [-1.3761, 36.7443], note: 'Endangered Rothschild giraffe conservation' }
    ],
    localExperiences: ['Sunrise hot-air balloon safari over Maasai Mara', 'Cultural visit to a Maasai manyatta village', 'Bush breakfast beside Amboseli wetlands'],
    tips: ['Pack neutral khaki/olive layers and binoculars.', 'Soft duffel bags are required for small bush flights.', 'Bring warm fleece for chilly 6 AM open-jeep drives.'],
    plannerData: { stays: ['Maasai Mara Tented Eco-Camp', 'Amboseli Kilimanjaro-View Lodge', 'Nairobi Karen Boutique'], foods: ['Kenyan Nyama Choma & Ugali', 'Mandazi & Single-Origin Coffee', 'Bush Sunset Platters'], transport: ['4x4 Pop-Top Safari Land Cruiser', 'Bush Air Charter'] }
  },
  {
    id: 29,
    slug: 'australia',
    name: 'Australia',
    region: 'Sydney, Great Barrier Reef & Outback',
    country: 'Australia',
    continent: 'Africa & Oceania',
    flag: '🇦🇺',
    coords: [-25.2744, 133.7751],
    globeMarker: true,
    category: 'Beaches',
    tags: ['Beaches', 'Cities', 'Adventure', 'Nature'],
    experiences: ['Adventure', 'Family', 'Luxury'],
    collections: ['popular', 'adventure-top'],
    duration: '8 – 12 Days',
    img: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Iconic Sydney Harbour sails, Great Barrier Reef coral cays, Great Ocean Road cliffs, and Uluru red desert.',
    intro: 'From Sydney’s sun-drenched Bondi coastal walk to snorkelling the Great Barrier Reef and watching Uluru glow crimson at dusk.',
    foodAndCulture: 'World-class specialty coffee in Melbourne laneways, fresh Sydney rock oysters, Indigenous Dreamtime heritage, and laid-back coastal surf culture.',
    bestTime: 'Sep – Nov · Mar – May',
    weather: { summer: '22°C – 32°C · Reef & beach season', winter: '12°C – 21°C · Ideal Outback & Cairns', tip: 'Seasons are reversed in the Southern Hemisphere.' },
    budget: 175000,
    budgetLabel: '₹1.25L – ₹2.3L / person',
    attractions: [
      { name: 'Sydney Opera House & Harbour', coords: [-33.8568, 151.2153], note: 'Architectural icon & ferry-lined bay' },
      { name: 'Great Barrier Reef, Cairns', coords: [-16.9186, 145.7781], note: 'World’s largest coral reef ecosystem' },
      { name: 'Great Ocean Road', coords: [-38.6659, 143.1045], note: 'Twelve Apostles limestone sea stacks' },
      { name: 'Uluru-Kata Tjuta', coords: [-25.3444, 131.0369], note: 'Sacred sandstone monolith in the Red Centre' }
    ],
    localExperiences: ['Scenic flight over Whitsundays & Heart Reef', 'Bondi to Coogee cliffside coastal walk', 'Sunset dinner under Outback stars'],
    tips: ['Use domestic flights to bridge Sydney, Cairns, and Melbourne.', 'Use high-SPF reef-safe sun protection.', 'Apply for your Australian ETA well in advance.'],
    plannerData: { stays: ['Sydney Harbour View Hotel', 'Whitsunday Island Resort', 'Melbourne Design Loft'], foods: ['Fresh Rock Oysters & Barramundi', 'Specialty Espresso Brunch', 'Coastal Seafood'], transport: ['Domestic Air Hop', 'Sydney Harbour Ferries'] }
  },
  {
    id: 30,
    slug: 'new-zealand',
    name: 'New Zealand',
    region: 'Milford Sound & Queenstown',
    country: 'New Zealand',
    continent: 'Africa & Oceania',
    flag: '🇳🇿',
    coords: [-45.0312, 168.6626],
    globeMarker: true,
    category: 'Nature',
    tags: ['Nature', 'Adventure', 'Mountains', 'Islands'],
    experiences: ['Adventure', 'Solo', 'Family'],
    collections: ['popular', 'nature-escapes', 'adventure-top', 'recommended'],
    duration: '8 – 12 Days',
    img: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1469521669194-babb45599def?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1531804055935-76f44d7c3621?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Dramatic Milford Sound fiords, Southern Alps glaciers, stargazing sanctuaries, and Queenstown adventures.',
    intro: 'Aotearoa offers raw planetary grandeur—glacial lakes reflecting jagged peaks in Queenstown, misty waterfalls in Milford Sound, and geothermal wonders.',
    foodAndCulture: 'Māori manaakitanga hospitality, Central Otago wines, green-lipped mussels, artisan flat whites, and Dark Sky wilderness preservation.',
    bestTime: 'Nov – Apr · Jul – Sep (Ski)',
    weather: { summer: '17°C – 25°C · Crisp alpine sun', winter: '1°C – 10°C · Snow-dusted Southern Alps', tip: 'Fiordland rain creates hundreds of dramatic temporary waterfalls.' },
    budget: 190000,
    budgetLabel: '₹1.4L – ₹2.6L / person',
    attractions: [
      { name: 'Milford Sound, Fiordland', coords: [-44.6414, 167.8974], note: 'Towering Mitre Peak & cascading fjord cliffs' },
      { name: 'Queenstown & Lake Wakatipu', coords: [-45.0312, 168.6626], note: 'Skydiving, jet boating & alpine trails' },
      { name: 'Aoraki / Mount Cook', coords: [-43.5950, 170.1418], note: 'Dark-sky reserve & Tasman Glacier lake' },
      { name: 'Lake Tekapo', coords: [-44.0047, 170.4771], note: 'Turquoise glacial waters & stargazing' }
    ],
    localExperiences: ['Overnight Milford Sound wilderness cruise', 'Hooker Valley glacier bridge trek', 'Aoraki Mackenzie Dark Sky stargazing'],
    tips: ['Allocate 7–10 days for the South Island loop.', 'Book Milford Sound morning cruises for calm reflections.', 'Drive on the left and allow time on mountain passes.'],
    plannerData: { stays: ['Lake Wakatipu Alpine Villa', 'Mount Cook Wilderness Lodge', 'Tekapo Stargazing Cabin'], foods: ['Green-Lipped Mussels & Lamb', 'Central Otago Pinot', 'Artisan Flat White'], transport: ['South Island Self-Drive', 'Fiordland Cruises'] }
  },

  /* ==================== PRESERVED INDIAN REGIONAL FAVORITES ==================== */
  {
    id: 31,
    slug: 'goa',
    name: 'Goa',
    region: 'North & South Goa',
    country: 'India',
    continent: 'Asia',
    flag: '🇮🇳',
    coords: [15.2993, 74.1240],
    globeMarker: false,
    category: 'Beaches',
    tags: ['Beaches', 'Islands', 'Adventure'],
    experiences: ['Relaxation', 'Budget', 'Solo', 'Family'],
    collections: ['popular'],
    duration: '4 – 5 Days',
    img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1587922546307-776227941871?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Golden Arabian Sea beaches, Portuguese Latin quarters, lush spice plantations, and coastal sunsets.',
    intro: 'Goa blends laid-back palm-fringed coves in South Goa with vibrant markets, historic cathedrals in Old Goa, and misty Dudhsagar waterfalls.',
    foodAndCulture: 'Indo-Portuguese heritage in Fontainhas, coastal Goan fish curry rice, freshly baked poi bread, and relaxed beach-shack evenings.',
    bestTime: 'Nov – Feb',
    weather: { summer: '28°C – 34°C', winter: '21°C – 31°C · Breezy & sunny', tip: 'Visit Palolem & Agonda for tranquil palm-lined beaches.' },
    budget: 14000,
    budgetLabel: '₹8,000 – ₹20,000 / person',
    attractions: [
      { name: 'Fontainhas Latin Quarter', coords: [15.4989, 73.8295], note: 'Colourful Portuguese heritage lanes' },
      { name: 'Palolem & Agonda Beaches', coords: [15.0100, 74.0232], note: 'Crescent bays framed by coconut palms' },
      { name: 'Dudhsagar Waterfalls', coords: [15.3144, 74.3143], note: 'Four-tiered jungle cascade' },
      { name: 'Fort Aguada', coords: [15.4922, 73.7736], note: '17th-century coastal lighthouse' }
    ],
    localExperiences: ['Mandovi sunset river cruise', 'Heritage walk in Fontainhas', 'Kayaking through Sal backwaters'],
    tips: ['Rent transport early in Dec–Jan.', 'Visit Old Goa UNESCO basilicas in the morning.', 'Try authentic Goan bebinca dessert.'],
    plannerData: { stays: ['Fontainhas Boutique Stay', 'South Goa Eco Cottage', 'North Goa Villa'], foods: ['Goan Prawn Curry', 'Poi Bread & Bebinca', 'Grilled Snapper'], transport: ['Scooter / Private Cab', 'Konkan Rail'] }
  },
  {
    id: 32,
    slug: 'manali',
    name: 'Manali',
    region: 'Kullu Valley, Himachal Pradesh',
    country: 'India',
    continent: 'Asia',
    flag: '🇮🇳',
    coords: [32.2432, 77.1892],
    globeMarker: false,
    category: 'Mountains',
    tags: ['Mountains', 'Adventure', 'Nature'],
    experiences: ['Adventure', 'Budget', 'Solo'],
    collections: ['adventure-top'],
    duration: '4 – 6 Days',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1593181629936-11c609b8db9b?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Deodar cedar forests, high-altitude Atal Tunnel vistas, paragliding valleys, and Himalayan rivers.',
    intro: 'Nestled at 2,050m in Himachal Pradesh, Manali opens the gateway to Solang Valley, Rohtang Pass, and Lahaul’s dramatic mountain desert.',
    foodAndCulture: 'Himachali Siddu, riverside cafés in Old Manali, cedarwood Hadimba temple traditions, and mountain apple orchards.',
    bestTime: 'Oct – Jun',
    weather: { summer: '12°C – 24°C · Cool mountain air', winter: '-4°C – 9°C · Snowfall season', tip: 'Cross Atal Tunnel for Sissu’s pristine snow peaks.' },
    budget: 15000,
    budgetLabel: '₹10,000 – ₹22,000 / person',
    attractions: [
      { name: 'Solang Valley', coords: [32.3168, 77.1566], note: 'Paragliding, skiing & mountain cableway' },
      { name: 'Rohtang Pass & Atal Tunnel', coords: [32.3716, 77.2466], note: 'High-altitude snow pass & gateway to Lahaul' },
      { name: 'Hadimba Devi Temple', coords: [32.2484, 77.1806], note: '16th-century cedarwood shrine' },
      { name: 'Old Manali Cafés', coords: [32.2564, 77.1835], note: 'Riverside trails & mountain bakeries' }
    ],
    localExperiences: ['Tandem paragliding in Solang Valley', 'Drive through Atal Tunnel to Sissu Waterfall', 'Beas River rafting'],
    tips: ['Book Rohtang permits online in advance.', 'Carry warm layers even in summer.', 'Stay in Old Manali or Vashisht for calm views.'],
    plannerData: { stays: ['Old Manali Pinewood Cabin', 'Riverside Boutique Resort', 'Vashisht Lodge'], foods: ['Himalayan River Trout', 'Tibetan Thukpa & Momos', 'Himachali Siddu'], transport: ['Volvo Coach / Flight', '4x4 Mountain Taxi'] }
  },
  {
    id: 33,
    slug: 'munnar',
    name: 'Munnar',
    region: 'Western Ghats, Kerala',
    country: 'India',
    continent: 'Asia',
    flag: '🇮🇳',
    coords: [10.0889, 77.0595],
    globeMarker: false,
    category: 'Nature',
    tags: ['Nature', 'Mountains'],
    experiences: ['Relaxation', 'Family'],
    collections: ['nature-escapes', 'hidden-gems'],
    duration: '3 – 4 Days',
    img: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'Velvet emerald tea plantations, cloud-kissed Western Ghats peaks, and cascading forest waterfalls.',
    intro: 'High in Kerala’s Idukki hills, Munnar greets travellers with aromatic mist, rare Nilgiri Tahr wildlife, and endless undulating tea ridges.',
    foodAndCulture: 'Plantation-fresh cardamom tea, Kerala Appam and stew, banana-leaf Sadya feasts, and Western Ghats spice gardens.',
    bestTime: 'Sep – Mar',
    weather: { summer: '16°C – 25°C', winter: '10°C – 20°C · Crisp misty mornings', tip: 'Reach Kolukkumalai before 6 AM for the cloud-sea sunrise.' },
    budget: 11000,
    budgetLabel: '₹7,000 – ₹15,000 / person',
    attractions: [
      { name: 'Eravikulam National Park', coords: [10.1973, 77.0439], note: 'Endangered Nilgiri Tahr & shola grasslands' },
      { name: 'Kolukkumalai Tea Estate', coords: [10.0806, 77.2233], note: 'World’s highest organic tea plantation' },
      { name: 'Top Station', coords: [10.1235, 77.2452], note: 'Panoramic ridge overlooking Tamil Nadu' },
      { name: 'Attukad Waterfalls', coords: [10.0564, 77.0543], note: 'Lush forest cascade' }
    ],
    localExperiences: ['4x4 sunrise jeep ride to Kolukkumalai', 'Guided tea-tasting walk', 'Spice garden exploration'],
    tips: ['Book Eravikulam Park slots online ahead.', 'Allow extra time for winding ghat roads.', 'Pair Munnar with Alleppey backwaters.'],
    plannerData: { stays: ['Tea Valley Mist Resort', 'Plantation Bungalow', 'Treehouse Eco-Retreat'], foods: ['Kerala Sadya', 'Appam & Stew', 'Cardamom Tea'], transport: ['Private Cab from Kochi', '4x4 Estate Jeep'] }
  },
  {
    id: 34,
    slug: 'andaman',
    name: 'Andaman Islands',
    region: 'Havelock & Neil Island',
    country: 'India',
    continent: 'Asia',
    flag: '🇮🇳',
    coords: [11.9761, 92.9876],
    globeMarker: false,
    category: 'Islands',
    tags: ['Islands', 'Beaches', 'Adventure', 'Nature'],
    experiences: ['Adventure', 'Relaxation', 'Family'],
    collections: ['hidden-gems', 'nature-escapes'],
    duration: '5 – 6 Days',
    img: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=900&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&auto=format&fit=crop&q=80'
    ],
    desc: 'White powder beaches, coral reefs, bioluminescent mangrove kayaking, and turquoise lagoons.',
    intro: 'Anchored in the Bay of Bengal, the Andaman archipelago is India’s premier island paradise—featuring Radhanagar Beach and vivid coral walls off Havelock.',
    foodAndCulture: 'Fresh coastal seafood, serene island slow living, maritime heritage at Port Blair, and coral conservation eco-tours.',
    bestTime: 'Nov – Apr',
    weather: { summer: '26°C – 32°C', winter: '23°C – 30°C · Calm clear diving waters', tip: 'Pre-book Makruzz or Nautika inter-island ferries.' },
    budget: 24000,
    budgetLabel: '₹16,000 – ₹32,000 / person',
    attractions: [
      { name: 'Radhanagar Beach, Havelock', coords: [11.9844, 92.9513], note: 'Celebrated white-sand sunset crescent' },
      { name: 'Elephant Beach Coral Reef', coords: [12.0086, 92.9436], note: 'Snorkelling & shallow reefs' },
      { name: 'Cellular Jail, Port Blair', coords: [11.6742, 92.7463], note: 'Historic monument & light show' },
      { name: 'Natural Bridge, Neil Island', coords: [11.8323, 93.0352], note: 'Coral rock arch at low tide' }
    ],
    localExperiences: ['Night bioluminescent mangrove kayaking', 'PADI discover scuba dive', 'Sunset walk along Radhanagar'],
    tips: ['Download offline maps before ferry crossings.', 'Carry cash for local island rentals.', 'Stay 2–3 nights on Havelock Island.'],
    plannerData: { stays: ['Havelock Eco-Villa', 'Neil Island Coral Resort', 'Port Blair Sea-View'], foods: ['Andaman Grilled Red Snapper', 'Coconut Prawn Curry', 'Tropical Fruits'], transport: ['Port Blair (IXZ) Flight', 'Makruzz Catamaran'] }
  }
];

TT.getDestBySlug = function (slugOrName) {
  if (!slugOrName) return TT.DESTINATIONS[0];
  const q = String(slugOrName).toLowerCase().trim();
  return (
    TT.DESTINATIONS.find(d => d.slug === q || d.name.toLowerCase() === q || String(d.id) === q) ||
    TT.DESTINATIONS.find(d => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q) || d.region.toLowerCase().includes(q)) ||
    TT.DESTINATIONS[0]
  );
};

TT.getRelatedDestinations = function (dest, limit = 4) {
  if (!dest) return TT.DESTINATIONS.slice(0, limit);
  return TT.DESTINATIONS
    .filter(d => d.slug !== dest.slug)
    .sort((a, b) => {
      const aScore = (a.category === dest.category ? 2 : 0) + (a.continent === dest.continent ? 1 : 0);
      const bScore = (b.category === dest.category ? 2 : 0) + (b.continent === dest.continent ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
};

TT.toggleFav = function (id, btnEl) {
  const sid = String(id);
  const added = !TT.STATE.favs.has(sid);
  if (added) {
    TT.STATE.favs.add(sid);
    TT.showToast('Saved to Favourites', 'Added to your collection', 'success');
  } else {
    TT.STATE.favs.delete(sid);
    TT.showToast('Removed from Favourites', '', 'info');
  }
  TT.lsSet('tt-favs', [...TT.STATE.favs]);

  TT.qsa(`.dc-fav[data-id="${sid}"], #dm-fav-btn[data-id="${sid}"]`).forEach(el => {
    el.textContent = added ? '❤️' : '🤍';
    el.classList.toggle('on', added);
    el.setAttribute('aria-pressed', String(added));
  });

  if (TT.STATE.user && !TT.CONFIG.DEMO_MODE) {
    fetch(`${TT.CONFIG.PHP_BASE}/favourites.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ slug: sid })
    }).catch(() => {});
  }
};

TT.buildDestCard = function (dest, extraClass = '') {
  const isFav = TT.STATE.favs.has(String(dest.id));
  const card = TT.el('article', `dest-card ${extraClass}`.trim());
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `${dest.name}, ${dest.country}`);

  card.innerHTML = `
    <div class="dc-img-wrap">
      <img src="${dest.img}" alt="${TT.sanitize(dest.name)} travel photography" class="dc-img" loading="lazy"
           onerror="this.onerror=null;this.src='images/hero-bg.jpg'"/>
      <div class="dc-overlay"></div>
      <span class="dc-badge">${TT.sanitize(dest.category)}</span>
      <button type="button" class="dc-fav ${isFav ? 'on' : ''}" data-id="${dest.id}" aria-label="Save ${TT.sanitize(dest.name)} to favourites" aria-pressed="${isFav}">
        ${isFav ? '❤️' : '🤍'}
      </button>
      <div class="dc-img-caption">
        <div>
          <div class="dc-country-pill">
            <svg class="dc-pin-ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>${TT.sanitize(dest.country)} · ${TT.sanitize(dest.region.split(',')[0])}</span>
          </div>
          <h3 class="dc-name">${TT.sanitize(dest.name)}</h3>
        </div>
      </div>
    </div>
    <div class="dc-body">
      <p class="dc-desc">${TT.sanitize(dest.desc)}</p>
      <div class="dc-meta-row">
        <span class="dc-season">🌤 ${TT.sanitize(dest.bestTime.split('·')[0].trim())}</span>
        <a href="destination.html?dest=${encodeURIComponent(dest.slug)}" class="btn btn-glass btn-sm dc-explore-btn">Explore →</a>
      </div>
    </div>`;

  const favBtn = card.querySelector('.dc-fav');
  favBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    TT.toggleFav(dest.id, favBtn);
  });

  card.addEventListener('mousemove', (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });

  card.addEventListener('click', (e) => {
    if (e.target.closest('button') || e.target.closest('a')) return;
    window.location.href = `destination.html?dest=${encodeURIComponent(dest.slug)}`;
  });

  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      window.location.href = `destination.html?dest=${encodeURIComponent(dest.slug)}`;
    }
  });

  return card;
};

TT.initCuratedSlugs = function (gridSel, slugs) {
  const grid = TT.qs(gridSel);
  if (!grid) return;
  grid.innerHTML = '';
  slugs.forEach(slug => {
    const dest = TT.DESTINATIONS.find(d => d.slug === slug);
    if (dest) grid.appendChild(TT.buildDestCard(dest));
  });
};

TT.initHomepageCuratedSections = function () {
  TT.initCuratedSlugs('#car-popular', ['switzerland', 'japan', 'maldives', 'italy']);
  TT.initCuratedSlugs('#car-trending', ['iceland', 'greece', 'singapore', 'brazil']);
  TT.initCuratedSlugs('#car-hidden-gems', ['austria', 'vietnam', 'sri-lanka', 'norway']);
  TT.initCuratedSlugs('#car-nature', ['canada', 'new-zealand', 'munnar', 'south-africa']);
  TT.initCuratedSlugs('#car-adventure', ['peru', 'kenya', 'nepal', 'usa']);
  TT.initCuratedSlugs('#car-recommended', ['paris', 'thailand', 'spain', 'egypt']);
};

TT.initExplorer = function (opts = {}) {
  const grid = TT.qs(opts.gridSel || '#dest-grid');
  if (!grid) return;

  const searchInput = TT.qs('#exp-search');
  const sortSelect = TT.qs('#fb-sort');
  const continentSelect = TT.qs('#fb-continent');
  const chips = TT.qsa('.fb-chips .chip');
  const countEl = TT.qs('#res-count');
  const emptyEl = TT.qs('#dest-empty');
  const resetBtn = TT.qs('#reset-filters-btn');

  const params = new URLSearchParams(window.location.search);
  let state = {
    filter: params.get('category') || 'all',
    tag: params.get('tag') || '',
    continent: params.get('continent') || 'all',
    query: params.get('q') || '',
    sort: 'default'
  };

  if (searchInput && state.query) searchInput.value = state.query;
  if (continentSelect && state.continent) continentSelect.value = state.continent;

  chips.forEach(chip => {
    const active = chip.dataset.f.toLowerCase() === state.filter.toLowerCase();
    chip.classList.toggle('active', active);
    chip.setAttribute('aria-pressed', String(active));
  });

  function getFiltered() {
    let list = [...TT.DESTINATIONS];
    const q = state.query.trim().toLowerCase();
    if (q) {
      list = list.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.continent.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.desc.toLowerCase().includes(q) ||
        d.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    if (state.continent && state.continent !== 'all') {
      list = list.filter(d => d.continent.toLowerCase() === state.continent.toLowerCase());
    }
    if (state.filter && state.filter !== 'all') {
      const f = state.filter.toLowerCase();
      list = list.filter(d =>
        d.category.toLowerCase() === f ||
        d.tags.some(t => t.toLowerCase() === f)
      );
    }
    if (state.tag) {
      const tg = state.tag.toLowerCase();
      list = list.filter(d => d.tags.some(t => t.toLowerCase() === tg));
    }
    if (state.sort === 'budget-asc') list.sort((a, b) => a.budget - b.budget);
    else if (state.sort === 'budget-desc') list.sort((a, b) => b.budget - a.budget);
    else if (state.sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name));

    if (opts.maxItems && !q && state.filter === 'all' && !state.tag && state.continent === 'all') {
      list = list.slice(0, opts.maxItems);
    }
    return list;
  }

  function render() {
    const items = getFiltered();
    grid.innerHTML = '';
    if (countEl) countEl.textContent = String(items.length);

    if (!items.length) {
      grid.classList.add('hidden');
      emptyEl?.classList.remove('hidden');
      return;
    }
    grid.classList.remove('hidden');
    emptyEl?.classList.add('hidden');
    items.forEach(d => grid.appendChild(TT.buildDestCard(d)));
    TT.observeReveal?.();
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => { c.classList.remove('active'); c.setAttribute('aria-pressed', 'false'); });
      chip.classList.add('active');
      chip.setAttribute('aria-pressed', 'true');
      state.filter = chip.dataset.f;
      state.tag = '';
      render();
    });
  });

  let timer;
  searchInput?.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.query = searchInput.value;
      render();
    }, 180);
  });

  sortSelect?.addEventListener('change', () => {
    state.sort = sortSelect.value;
    render();
  });

  continentSelect?.addEventListener('change', () => {
    state.continent = continentSelect.value;
    render();
  });

  resetBtn?.addEventListener('click', () => {
    state = { filter: 'all', tag: '', continent: 'all', query: '', sort: 'default' };
    if (searchInput) searchInput.value = '';
    if (sortSelect) sortSelect.value = 'default';
    if (continentSelect) continentSelect.value = 'all';
    chips.forEach(c => {
      const isAll = c.dataset.f === 'all';
      c.classList.toggle('active', isAll);
      c.setAttribute('aria-pressed', String(isAll));
    });
    render();
  });

  render();
};
