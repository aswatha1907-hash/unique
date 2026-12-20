# ✈️ Trip Tales – Travel Planner

> **Explore More. Worry Less. Travel Better.**

A premium, fully responsive travel planning web application for India — built with HTML5, CSS3, and Vanilla JavaScript, with an optional Node.js + Express + SQLite backend.

---

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Quick Start (Frontend Only)](#quick-start-frontend-only)
- [Backend Setup (Node.js)](#backend-setup-nodejs)
- [API Endpoints](#api-endpoints)
- [Colour Themes](#colour-themes)
- [Testing Checklist](#testing-checklist)
- [Known Limitations](#known-limitations)

---

## ✨ Features

### Frontend
| Feature | Status |
|---------|--------|
| Premium Deep Teal / Coral design theme | ✅ |
| 6 switchable colour themes | ✅ |
| Dark mode (remembers preference) | ✅ |
| Fully responsive (320px → 1440px+) | ✅ |
| Hero with parallax, typewriter, animated clouds | ✅ |
| Hero search with validation + keyboard support | ✅ |
| 12 Indian destination cards with 3D hover | ✅ |
| Live filter (type, budget, sort, keyword) | ✅ |
| Destination detail modal | ✅ |
| Favourites (persisted) | ✅ |
| Day-by-day itinerary builder | ✅ |
| Add / Edit / Delete activities | ✅ |
| Save / View / Edit / Delete trips | ✅ |
| Budget calculator with donut chart | ✅ |
| Per-traveller & per-day breakdown | ✅ |
| Travel tips grid | ✅ |
| Packing checklist (progress saved) | ✅ |
| Masonry photo gallery + lightbox | ✅ |
| FAQ accordion | ✅ |
| Scroll-reveal animations | ✅ |
| Stats count-up animation | ✅ |
| Confetti on trip save | ✅ |
| Toast notifications | ✅ |
| Floating Action Button | ✅ |
| Scroll progress bar | ✅ |

### Backend (when Node.js installed)
| Feature | Status |
|---------|--------|
| REST API — trips CRUD | ✅ |
| REST API — activities CRUD | ✅ |
| REST API — budget save/retrieve | ✅ |
| REST API — destination search | ✅ |
| SQLite database (persistent) | ✅ |
| Input validation & sanitisation | ✅ |
| Proper HTTP status codes | ✅ |
| Automatic localStorage fallback | ✅ |

---

## 📁 Project Structure

```
travel_planner/
├── index.html          ← Main HTML (frontend entry)
├── style.css           ← Complete design system
├── script.js           ← All JS logic + API layer
├── server.js           ← Node.js Express backend
├── package.json        ← Backend dependencies
├── data/
│   └── triptales.db    ← SQLite database (auto-created)
└── README.md           ← This file
```

---

## 🚀 Quick Start (Frontend Only — No Node.js required)

### Option A: Using XAMPP (recommended — already set up)

1. Ensure XAMPP Apache is running
2. Open your browser and go to:
   ```
   http://localhost/travel_planner/
   ```
3. That's it! The website works fully with localStorage.

### Option B: Using VS Code Live Server

1. Open the `travel_planner` folder in VS Code
2. Right-click `index.html` → **Open with Live Server**

### Option C: Direct file open

1. Open `index.html` directly in any modern browser
   > Note: Some images may not load due to CORS restrictions with `file://` protocol.
   > Use XAMPP or Live Server for full experience.

---

## 🔧 Backend Setup (Node.js)

> Skip this section if you just want to use the frontend with localStorage.

### Prerequisites

- [Node.js 16+](https://nodejs.org/en/download) installed
- npm (comes with Node.js)

### Installation

```bash
# Navigate to project directory
cd c:\xampp\htdocs\travel_planner

# Install dependencies
npm install

# Start the backend server
npm start
```

### Start with auto-reload (development)

```bash
npm run dev
```

### Connect Frontend to Backend

Open `script.js` and change line 12:

```js
// Before (localStorage mode):
const BACKEND_URL = '';

// After (backend mode):
const BACKEND_URL = 'http://localhost:3000';
```

Then open the website at:
```
http://localhost:3000
```

The server serves the frontend files AND the API from the same port.

### Verify Backend is Running

```bash
# Health check
curl http://localhost:3000/api/health

# Expected response:
# {"success":true,"status":"ok","timestamp":"..."}
```

---

## 📡 API Endpoints

Base URL: `http://localhost:3000/api`

### Trips

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/trips` | List all trips |
| `POST` | `/trips` | Create a new trip |
| `GET` | `/trips/:id` | Get trip with activities & budget |
| `PUT` | `/trips/:id` | Update trip metadata |
| `DELETE` | `/trips/:id` | Delete trip and all its data |

**POST /api/trips — Request body:**
```json
{
  "destination": "Goa",
  "start_date": "2025-12-20",
  "end_date": "2025-12-25",
  "travellers": 2,
  "style": "Comfort",
  "prefs": ["Sightseeing", "Food"],
  "notes": "Anniversary trip"
}
```

### Activities

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/trips/:id/activities` | List activities for a trip |
| `POST` | `/trips/:id/activities` | Add activity |
| `PUT` | `/trips/:id/activities/:actId` | Update activity |
| `DELETE` | `/trips/:id/activities/:actId` | Delete activity |

**POST /api/trips/:id/activities — Request body:**
```json
{
  "day_index": 0,
  "day_date": "2025-12-20",
  "time": "09:00",
  "title": "Visit Calangute Beach",
  "category": "relaxation",
  "notes": "Most popular beach in North Goa",
  "cost": 500
}
```

### Budget

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/budget/:tripId` | Get budget for a trip |
| `POST` | `/budget/:tripId` | Save or update budget |

### Search

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/search?q=&type=&budget=` | Search destinations |

**Query parameters:**
- `q` — keyword (name, state, type)
- `type` — `Hills`, `Beach`, `Heritage`, `Adventure`, `Nature`
- `budget` — `budget` (< ₹5K), `mid` (₹5K–₹15K), `luxury` (> ₹15K)

---

## 🎨 Colour Themes

Click the 🎨 icon in the navbar to switch themes:

| Theme | Primary | Accent |
|-------|---------|--------|
| 🟢 Teal (default) | `#0F766E` | `#FF7F50` |
| 🟠 Coral | `#D9534F` | `#F59E0B` |
| 🟣 Purple | `#7C3AED` | `#EC4899` |
| 🟩 Green | `#059669` | `#84CC16` |
| 🔵 Blue | `#2563EB` | `#38BDF8` |
| 🌹 Rose | `#E11D48` | `#F97316` |

---

## ✅ Testing Checklist

### Frontend Tests (open browser → DevTools Console)

```
✅ Preloader disappears after ~2 seconds
✅ Hero background image loads (Taj Mahal)
✅ Typewriter effect cycles through words
✅ Clouds and plane animate across hero
✅ Hero search: empty input shows validation error
✅ Hero search: valid query scrolls to Explore section
✅ Hero search: Enter key works same as button click
✅ Nav links scroll to correct sections
✅ Dark mode toggle works; preference saved
✅ Theme switcher changes colours site-wide
✅ Hamburger menu opens/closes on mobile
✅ Stats strip animates numbers on scroll
✅ Destination cards render with images
✅ Filter chips filter correctly
✅ Budget filter works
✅ Sort A→Z works
✅ Keyword search in explore section works
✅ Reset filters restores all defaults
✅ Heart button toggles favourites (persisted)
✅ Destination modal opens with correct data
✅ "Plan a Trip Here" button prefills planner
✅ Planner: empty submit shows validation errors
✅ Planner: date duration calculates correctly
✅ Planner: end date before start shows error
✅ Planner: Generate Itinerary creates timeline
✅ Planner: Add Activity appends to correct day
✅ Planner: Edit activity updates title
✅ Planner: Delete activity removes from list
✅ Save Trip shows confetti and toast
✅ My Trips section shows saved trip card
✅ View trip loads itinerary back into planner
✅ Edit trip prefills form with saved data
✅ Delete trip shows confirm dialog
✅ Budget calculator updates totals in real-time
✅ Donut chart renders with correct proportions
✅ Category bars match percentages
✅ Budget reset restores default values
✅ Tips grid renders all 9 cards
✅ Packing checklist: items toggle checked state
✅ Packing progress bar updates
✅ Clear All resets packing list
✅ Gallery renders 12 images in masonry layout
✅ Gallery click opens lightbox
✅ Lightbox prev/next navigation works
✅ Lightbox keyboard navigation (←/→) works
✅ FAQ accordion opens/closes correctly
✅ Scroll-reveal animations trigger on scroll
✅ Toast notifications appear and auto-dismiss
✅ FAB opens mini-menu
✅ Scroll progress bar fills as you scroll
✅ Page works at 320px mobile width (no overflow)
✅ Page works at 768px tablet
✅ Page works at 1440px desktop
```

### Backend Tests (when Node.js running)

```bash
# Health check
curl http://localhost:3000/api/health

# Create trip
curl -X POST http://localhost:3000/api/trips \
  -H "Content-Type: application/json" \
  -d '{"destination":"Goa","start_date":"2025-12-20","end_date":"2025-12-24","travellers":2,"style":"Comfort"}'

# List trips
curl http://localhost:3000/api/trips

# Get specific trip (replace 1 with actual ID)
curl http://localhost:3000/api/trips/1

# Add activity
curl -X POST http://localhost:3000/api/trips/1/activities \
  -H "Content-Type: application/json" \
  -d '{"day_index":0,"time":"09:00","title":"Calangute Beach","category":"relaxation"}'

# Save budget
curl -X POST http://localhost:3000/api/budget/1 \
  -H "Content-Type: application/json" \
  -d '{"transport":3000,"accommodation":4500,"food":2000,"sightseeing":1500,"shopping":2000,"other":1000,"travellers":2,"days":4}'

# Search
curl "http://localhost:3000/api/search?q=goa&type=Beach"

# Delete trip
curl -X DELETE http://localhost:3000/api/trips/1
```

---

## ⚠️ Known Limitations

| Limitation | Notes |
|-----------|-------|
| No user authentication | Trips are not user-specific |
| Images from Unsplash | Require internet connection to load |
| localStorage quota | ~5MB; large datasets may fail silently |
| SQLite | Not suitable for production multi-user use; use PostgreSQL/MySQL instead |
| No Node.js on this system | Backend needs Node.js 16+ installed; see nodejs.org |
| XAMPP serves on port 80 | Backend (when enabled) uses port 3000 — they don't conflict |

---

## 🛠️ Tech Stack

```
Frontend:  HTML5 · CSS3 · Vanilla JavaScript (ES2022)
Backend:   Node.js · Express.js · better-sqlite3
Database:  SQLite (file: data/triptales.db)
Fonts:     Google Fonts (Poppins + Inter)
Images:    Unsplash (free, high-quality travel photography)
```

---

## 📞 Support

Built for the **Prompt-to-App Technical Event** 🏆

*Explore More. Worry Less. Travel Better.* ✈️
