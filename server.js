const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, 'db.json');

function readDB() {
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return { vehicles: [] };
  }
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

// Serve static frontend
app.use('/', express.static(path.join(__dirname, 'public')));

// API routes
app.get('/api/vehicles', (req, res) => {
  const db = readDB();
  const q = (req.query.q || '').toLowerCase();
  let items = db.vehicles;
  if (q) {
    items = items.filter(v =>
      v.noRegistrasi.toLowerCase().includes(q) ||
      (v.namaPemilik || '').toLowerCase().includes(q) ||
      (v.merk || '').toLowerCase().includes(q)
    );
  }
  res.json(items);
});

app.get('/api/vehicles/:id', (req, res) => {
  const db = readDB();
  const v = db.vehicles.find(x => x.noRegistrasi === req.params.id);
  if (!v) return res.status(404).json({ error: 'Not found' });
  res.json(v);
});

app.post('/api/vehicles', (req, res) => {
  const body = req.body;
  if (!body.noRegistrasi || !body.namaPemilik) {
    return res.status(400).json({ error: 'noRegistrasi and namaPemilik are required' });
  }
  const db = readDB();
  if (db.vehicles.find(x => x.noRegistrasi === body.noRegistrasi)) {
    return res.status(400).json({ error: 'Duplicate noRegistrasi' });
  }
  // sanitize and basic validation
  if (body.tahun && String(body.tahun).length > 4) {
    return res.status(400).json({ error: 'tahun must be max 4 digits' });
  }
  db.vehicles.push(body);
  writeDB(db);
  res.status(201).json(body);
});

app.put('/api/vehicles/:id', (req, res) => {
  const id = req.params.id;
  const body = req.body;
  const db = readDB();
  const idx = db.vehicles.findIndex(x => x.noRegistrasi === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  if (body.noRegistrasi && body.noRegistrasi !== id) {
    // prevent changing primary key
    return res.status(400).json({ error: 'Cannot change noRegistrasi' });
  }
  const updated = Object.assign({}, db.vehicles[idx], body);
  db.vehicles[idx] = updated;
  writeDB(db);
  res.json(updated);
});

app.delete('/api/vehicles/:id', (req, res) => {
  const id = req.params.id;
  const db = readDB();
  const idx = db.vehicles.findIndex(x => x.noRegistrasi === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const removed = db.vehicles.splice(idx, 1)[0];
  writeDB(db);
  res.json({ removed });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
