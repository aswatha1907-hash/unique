/**
 * Trip Tales – Travel Planner
 * server.js — Express REST API with SQLite database
 *
 * Endpoints:
 *   GET    /api/trips              – list all trips
 *   POST   /api/trips              – create a trip
 *   GET    /api/trips/:id          – get one trip (with activities)
 *   PUT    /api/trips/:id          – update trip meta
 *   DELETE /api/trips/:id          – delete trip + activities
 *
 *   GET    /api/trips/:id/activities          – list activities for a trip
 *   POST   /api/trips/:id/activities          – add activity
 *   PUT    /api/trips/:id/activities/:actId   – update activity
 *   DELETE /api/trips/:id/activities/:actId   – delete activity
 *
 *   GET    /api/budget/:tripId     – get budget for a trip
 *   POST   /api/budget/:tripId     – save/update budget for a trip
 *
 *   GET    /api/search?q=&type=&budget= – search destinations (from static data)
 *
 * Start: node server.js
 */

'use strict';

const express = require('express');
const cors    = require('cors');
const path    = require('path');
const Database = require('better-sqlite3');

/* ---- Config ---- */
const PORT   = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'data', 'triptales.db');

/* ---- Destination master data (mirrors frontend) ---- */
const DESTINATIONS = [
  { id:1,  name:'Ooty',             state:'Tamil Nadu',        type:'Hills',    budget:6000 },
  { id:2,  name:'Kodaikanal',       state:'Tamil Nadu',        type:'Hills',    budget:7000 },
  { id:3,  name:'Goa',              state:'Goa',               type:'Beach',    budget:12000 },
  { id:4,  name:'Munnar',           state:'Kerala',            type:'Nature',   budget:8000 },
  { id:5,  name:'Manali',           state:'Himachal Pradesh',  type:'Adventure',budget:14000 },
  { id:6,  name:'Jaipur',           state:'Rajasthan',         type:'Heritage', budget:9000 },
  { id:7,  name:'Kerala Backwaters',state:'Kerala',            type:'Nature',   budget:10000 },
  { id:8,  name:'Pondicherry',      state:'Puducherry',        type:'Heritage', budget:7000 },
  { id:9,  name:'Darjeeling',       state:'West Bengal',       type:'Hills',    budget:9000 },
  { id:10, name:'Rishikesh',        state:'Uttarakhand',       type:'Adventure',budget:8000 },
  { id:11, name:'Andaman Islands',  state:'Andaman & Nicobar', type:'Beach',    budget:18000 },
  { id:12, name:'Udaipur',          state:'Rajasthan',         type:'Heritage', budget:11000 }
];

/* ========== Database Setup ========== */
const fs = require('fs');
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS trips (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    destination TEXT    NOT NULL,
    start_date  TEXT    NOT NULL,
    end_date    TEXT    NOT NULL,
    travellers  INTEGER NOT NULL DEFAULT 1,
    style       TEXT    DEFAULT 'Comfort',
    prefs       TEXT    DEFAULT '[]',
    notes       TEXT    DEFAULT '',
    created_at  TEXT    DEFAULT (datetime('now')),
    updated_at  TEXT    DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS activities (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    trip_id     INTEGER NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    day_index   INTEGER NOT NULL DEFAULT 0,
    day_date    TEXT    DEFAULT '',
    time        TEXT    DEFAULT '09:00',
    title       TEXT    NOT NULL,
    category    TEXT    DEFAULT 'sightseeing',
    notes       TEXT    DEFAULT '',
    cost        REAL    DEFAULT 0,
    sort_order  INTEGER DEFAULT 0,
    created_at  TEXT    DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS budgets (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    trip_id       INTEGER UNIQUE NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    transport     REAL DEFAULT 0,
    accommodation REAL DEFAULT 0,
    food          REAL DEFAULT 0,
    sightseeing   REAL DEFAULT 0,
    shopping      REAL DEFAULT 0,
    other         REAL DEFAULT 0,
    travellers    INTEGER DEFAULT 1,
    days          INTEGER DEFAULT 1,
    updated_at    TEXT DEFAULT (datetime('now'))
  );
`);

console.log('✅ Database initialised at', DB_PATH);

/* ========== Express App ========== */
const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.static(__dirname)); // Serve frontend files

/* ---- Input helpers ---- */
function sanitizeStr(val, fallback = '') {
  if (val === undefined || val === null) return fallback;
  return String(val).trim().slice(0, 500);
}
function sanitizeInt(val, fallback = 1, min = 1, max = 9999) {
  const n = parseInt(val, 10);
  if (isNaN(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}
function sanitizeFloat(val, fallback = 0) {
  const n = parseFloat(val);
  if (isNaN(n) || n < 0) return fallback;
  return Math.round(n * 100) / 100;
}
function isValidDate(s) {
  return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s));
}

/* ========== TRIPS ========== */

// GET /api/trips — list all trips (summary)
app.get('/api/trips', (req, res) => {
  try {
    const trips = db.prepare(`
      SELECT t.*,
             (SELECT COUNT(*) FROM activities a WHERE a.trip_id = t.id) AS activity_count
      FROM trips t
      ORDER BY t.created_at DESC
    `).all();
    res.json({ success: true, data: trips });
  } catch (err) {
    console.error('GET /api/trips error:', err);
    res.status(500).json({ success: false, error: 'Failed to retrieve trips.' });
  }
});

// POST /api/trips — create trip
app.post('/api/trips', (req, res) => {
  try {
    const { destination, start_date, end_date, travellers, style, prefs, notes } = req.body;

    if (!sanitizeStr(destination)) return res.status(400).json({ success: false, error: 'Destination is required.' });
    if (!isValidDate(start_date)) return res.status(400).json({ success: false, error: 'Invalid start_date.' });
    if (!isValidDate(end_date))   return res.status(400).json({ success: false, error: 'Invalid end_date.' });
    if (new Date(end_date) < new Date(start_date)) return res.status(400).json({ success: false, error: 'end_date must be after start_date.' });

    const result = db.prepare(`
      INSERT INTO trips (destination, start_date, end_date, travellers, style, prefs, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      sanitizeStr(destination),
      start_date, end_date,
      sanitizeInt(travellers, 1, 1, 50),
      sanitizeStr(style, 'Comfort'),
      JSON.stringify(Array.isArray(prefs) ? prefs : []),
      sanitizeStr(notes)
    );

    const trip = db.prepare('SELECT * FROM trips WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json({ success: true, data: trip });
  } catch (err) {
    console.error('POST /api/trips error:', err);
    res.status(500).json({ success: false, error: 'Failed to create trip.' });
  }
});

// GET /api/trips/:id — get one trip with its activities and budget
app.get('/api/trips/:id', (req, res) => {
  try {
    const trip = db.prepare('SELECT * FROM trips WHERE id = ?').get(req.params.id);
    if (!trip) return res.status(404).json({ success: false, error: 'Trip not found.' });

    const activities = db.prepare('SELECT * FROM activities WHERE trip_id = ? ORDER BY day_index, sort_order, time').all(trip.id);
    const budget     = db.prepare('SELECT * FROM budgets WHERE trip_id = ?').get(trip.id);

    // Group activities by day
    const dayMap = {};
    activities.forEach(a => {
      if (!dayMap[a.day_index]) dayMap[a.day_index] = { dayIndex: a.day_index, date: a.day_date, activities: [] };
      dayMap[a.day_index].activities.push(a);
    });
    const days = Object.values(dayMap).sort((a, b) => a.dayIndex - b.dayIndex);

    res.json({ success: true, data: { ...trip, days, budget: budget || null } });
  } catch (err) {
    console.error('GET /api/trips/:id error:', err);
    res.status(500).json({ success: false, error: 'Failed to retrieve trip.' });
  }
});

// PUT /api/trips/:id — update trip
app.put('/api/trips/:id', (req, res) => {
  try {
    const existing = db.prepare('SELECT * FROM trips WHERE id = ?').get(req.params.id);
    if (!existing) return res.status(404).json({ success: false, error: 'Trip not found.' });

    const { destination, start_date, end_date, travellers, style, prefs, notes } = req.body;

    if (start_date && !isValidDate(start_date)) return res.status(400).json({ success: false, error: 'Invalid start_date.' });
    if (end_date && !isValidDate(end_date))     return res.status(400).json({ success: false, error: 'Invalid end_date.' });

    const newDest   = destination ? sanitizeStr(destination) : existing.destination;
    const newStart  = start_date  || existing.start_date;
    const newEnd    = end_date    || existing.end_date;

    if (new Date(newEnd) < new Date(newStart)) return res.status(400).json({ success: false, error: 'end_date must be after start_date.' });

    db.prepare(`
      UPDATE trips SET destination=?, start_date=?, end_date=?, travellers=?, style=?, prefs=?, notes=?, updated_at=datetime('now')
      WHERE id=?
    `).run(
      newDest, newStart, newEnd,
      travellers !== undefined ? sanitizeInt(travellers, existing.travellers, 1, 50) : existing.travellers,
      style  ? sanitizeStr(style)  : existing.style,
      prefs  ? JSON.stringify(Array.isArray(prefs) ? prefs : []) : existing.prefs,
      notes  !== undefined ? sanitizeStr(notes) : existing.notes,
      req.params.id
    );

    const updated = db.prepare('SELECT * FROM trips WHERE id = ?').get(req.params.id);
    res.json({ success: true, data: updated });
  } catch (err) {
    console.error('PUT /api/trips/:id error:', err);
    res.status(500).json({ success: false, error: 'Failed to update trip.' });
  }
});

// DELETE /api/trips/:id
app.delete('/api/trips/:id', (req, res) => {
  try {
    const trip = db.prepare('SELECT id FROM trips WHERE id = ?').get(req.params.id);
    if (!trip) return res.status(404).json({ success: false, error: 'Trip not found.' });
    db.prepare('DELETE FROM trips WHERE id = ?').run(req.params.id);
    res.json({ success: true, message: 'Trip deleted.' });
  } catch (err) {
    console.error('DELETE /api/trips/:id error:', err);
    res.status(500).json({ success: false, error: 'Failed to delete trip.' });
  }
});

/* ========== ACTIVITIES ========== */

// GET /api/trips/:id/activities
app.get('/api/trips/:id/activities', (req, res) => {
  try {
    const activities = db.prepare('SELECT * FROM activities WHERE trip_id = ? ORDER BY day_index, sort_order, time').all(req.params.id);
    res.json({ success: true, data: activities });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to retrieve activities.' });
  }
});

// POST /api/trips/:id/activities
app.post('/api/trips/:id/activities', (req, res) => {
  try {
    const trip = db.prepare('SELECT id FROM trips WHERE id = ?').get(req.params.id);
    if (!trip) return res.status(404).json({ success: false, error: 'Trip not found.' });

    const { day_index, day_date, time, title, category, notes, cost, sort_order } = req.body;
    if (!sanitizeStr(title)) return res.status(400).json({ success: false, error: 'Activity title is required.' });

    const result = db.prepare(`
      INSERT INTO activities (trip_id, day_index, day_date, time, title, category, notes, cost, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      req.params.id,
      sanitizeInt(day_index, 0, 0, 365),
      sanitizeStr(day_date),
      sanitizeStr(time, '09:00'),
      sanitizeStr(title),
      sanitizeStr(category, 'sightseeing'),
      sanitizeStr(notes),
      sanitizeFloat(cost),
      sanitizeInt(sort_order, 0, 0)
    );

    const act = db.prepare('SELECT * FROM activities WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json({ success: true, data: act });
  } catch (err) {
    console.error('POST activities error:', err);
    res.status(500).json({ success: false, error: 'Failed to create activity.' });
  }
});

// PUT /api/trips/:id/activities/:actId
app.put('/api/trips/:id/activities/:actId', (req, res) => {
  try {
    const act = db.prepare('SELECT * FROM activities WHERE id = ? AND trip_id = ?').get(req.params.actId, req.params.id);
    if (!act) return res.status(404).json({ success: false, error: 'Activity not found.' });

    const { time, title, category, notes, cost, sort_order } = req.body;
    db.prepare(`
      UPDATE activities SET time=?, title=?, category=?, notes=?, cost=?, sort_order=? WHERE id=?
    `).run(
      time  ? sanitizeStr(time)  : act.time,
      title ? sanitizeStr(title) : act.title,
      category ? sanitizeStr(category) : act.category,
      notes !== undefined ? sanitizeStr(notes) : act.notes,
      cost  !== undefined ? sanitizeFloat(cost) : act.cost,
      sort_order !== undefined ? sanitizeInt(sort_order, 0, 0) : act.sort_order,
      req.params.actId
    );

    const updated = db.prepare('SELECT * FROM activities WHERE id = ?').get(req.params.actId);
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to update activity.' });
  }
});

// DELETE /api/trips/:id/activities/:actId
app.delete('/api/trips/:id/activities/:actId', (req, res) => {
  try {
    const act = db.prepare('SELECT id FROM activities WHERE id = ? AND trip_id = ?').get(req.params.actId, req.params.id);
    if (!act) return res.status(404).json({ success: false, error: 'Activity not found.' });
    db.prepare('DELETE FROM activities WHERE id = ?').run(req.params.actId);
    res.json({ success: true, message: 'Activity deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to delete activity.' });
  }
});

/* ========== BUDGET ========== */

// GET /api/budget/:tripId
app.get('/api/budget/:tripId', (req, res) => {
  try {
    const budget = db.prepare('SELECT * FROM budgets WHERE trip_id = ?').get(req.params.tripId);
    if (!budget) return res.status(404).json({ success: false, error: 'No budget saved for this trip.' });
    res.json({ success: true, data: budget });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to retrieve budget.' });
  }
});

// POST /api/budget/:tripId — upsert
app.post('/api/budget/:tripId', (req, res) => {
  try {
    const trip = db.prepare('SELECT id FROM trips WHERE id = ?').get(req.params.tripId);
    if (!trip) return res.status(404).json({ success: false, error: 'Trip not found.' });

    const { transport, accommodation, food, sightseeing, shopping, other, travellers, days } = req.body;

    db.prepare(`
      INSERT INTO budgets (trip_id, transport, accommodation, food, sightseeing, shopping, other, travellers, days)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(trip_id) DO UPDATE SET
        transport=excluded.transport, accommodation=excluded.accommodation,
        food=excluded.food, sightseeing=excluded.sightseeing,
        shopping=excluded.shopping, other=excluded.other,
        travellers=excluded.travellers, days=excluded.days,
        updated_at=datetime('now')
    `).run(
      req.params.tripId,
      sanitizeFloat(transport), sanitizeFloat(accommodation),
      sanitizeFloat(food), sanitizeFloat(sightseeing),
      sanitizeFloat(shopping), sanitizeFloat(other),
      sanitizeInt(travellers, 1, 1, 50),
      sanitizeInt(days, 1, 1, 365)
    );

    const budget = db.prepare('SELECT * FROM budgets WHERE trip_id = ?').get(req.params.tripId);
    res.json({ success: true, data: budget });
  } catch (err) {
    console.error('POST budget error:', err);
    res.status(500).json({ success: false, error: 'Failed to save budget.' });
  }
});

/* ========== SEARCH ========== */

// GET /api/search?q=goa&type=Beach&budget=mid
app.get('/api/search', (req, res) => {
  try {
    const q       = (req.query.q || '').toLowerCase().trim();
    const type    = (req.query.type || '').trim();
    const budget  = (req.query.budget || '').trim();

    let results = [...DESTINATIONS];

    if (q) {
      results = results.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q) ||
        d.type.toLowerCase().includes(q)
      );
    }
    if (type && type !== 'all') {
      results = results.filter(d => d.type.toLowerCase() === type.toLowerCase());
    }
    if (budget === 'budget') results = results.filter(d => d.budget < 5000);
    else if (budget === 'mid')    results = results.filter(d => d.budget >= 5000 && d.budget <= 15000);
    else if (budget === 'luxury') results = results.filter(d => d.budget > 15000);

    res.json({ success: true, count: results.length, data: results });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Search failed.' });
  }
});

/* ========== Health check ========== */
app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'ok', timestamp: new Date().toISOString() });
});

/* ========== Serve frontend for all unmatched routes ========== */
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

/* ========== Start ========== */
app.listen(PORT, () => {
  console.log(`
  ✈️  Trip Tales Backend is running!
  ──────────────────────────────────
  🌐  Frontend : http://localhost:${PORT}
  🔧  API Base : http://localhost:${PORT}/api
  📦  Database : ${DB_PATH}
  ──────────────────────────────────
  Endpoints:
    GET    /api/trips
    POST   /api/trips
    GET    /api/trips/:id
    PUT    /api/trips/:id
    DELETE /api/trips/:id
    POST   /api/trips/:id/activities
    PUT    /api/trips/:id/activities/:actId
    DELETE /api/trips/:id/activities/:actId
    POST   /api/budget/:tripId
    GET    /api/search?q=&type=&budget=
  `);
});

module.exports = app;
