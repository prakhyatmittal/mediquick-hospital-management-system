const fs = require('fs');
const path = require('path');
const initSqlJs = require('sql.js');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, '..', 'data', 'mediquick.db');

let sqlDb = null; // the raw sql.js Database instance, set once initDb() resolves

function persist() {
  const data = sqlDb.export();
  fs.writeFileSync(dbPath, Buffer.from(data));
}

// Adapter that mimics the small slice of the better-sqlite3 API this app
// uses (.prepare(sql).get/.all/.run), so route files don't need to know
// which SQLite engine is underneath.
function prepare(sql) {
  return {
    get(...params) {
      const stmt = sqlDb.prepare(sql);
      try {
        stmt.bind(params);
        return stmt.step() ? stmt.getAsObject() : undefined;
      } finally {
        stmt.free();
      }
    },
    all(...params) {
      const stmt = sqlDb.prepare(sql);
      const rows = [];
      try {
        stmt.bind(params);
        while (stmt.step()) rows.push(stmt.getAsObject());
      } finally {
        stmt.free();
      }
      return rows;
    },
    run(...params) {
      const stmt = sqlDb.prepare(sql);
      try {
        stmt.bind(params);
        stmt.step();
      } finally {
        stmt.free();
      }
      persist();
      return { changes: sqlDb.getRowsModified() };
    },
  };
}

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS patients (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    phone TEXT DEFAULT '',
    dob TEXT DEFAULT '',
    gender TEXT DEFAULT '',
    blood_group TEXT DEFAULT '',
    address TEXT DEFAULT '',
    emergency_contact TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS doctors (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    specialization TEXT NOT NULL,
    experience INTEGER NOT NULL,
    rating REAL NOT NULL,
    color TEXT NOT NULL,
    days TEXT NOT NULL,
    bio TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS appointments (
    id TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id TEXT NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    reason TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'confirmed',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS prescriptions (
    id TEXT PRIMARY KEY,
    appointment_id TEXT NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
    patient_id TEXT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id TEXT NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
    diagnosis TEXT NOT NULL,
    symptoms TEXT DEFAULT '',
    medicines TEXT NOT NULL,
    notes TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );
`;

function seedDoctorsIfEmpty() {
  const countRow = prepare('SELECT COUNT(*) AS c FROM doctors').get();
  if (countRow.c > 0) return;

  const seedDoctors = [
    { id: 'DOC-01', name: 'Anya Okafor', email: 'anya.okafor@mediquick.example', specialization: 'General Medicine', experience: 11, rating: 4.8, color: '#0E7C66', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], bio: 'Focuses on preventive care and everyday illnesses, from colds to chronic condition check-ins.' },
    { id: 'DOC-02', name: 'Marcus Chen', email: 'marcus.chen@mediquick.example', specialization: 'Orthopedics', experience: 15, rating: 4.9, color: '#C87F19', days: ['Mon', 'Wed', 'Fri'], bio: 'Treats joint, bone, and sports injuries, with a focus on non-surgical recovery plans.' },
    { id: 'DOC-03', name: 'Priya Nair', email: 'priya.nair@mediquick.example', specialization: 'Dermatology', experience: 8, rating: 4.7, color: '#E14F41', days: ['Tue', 'Thu', 'Sat'], bio: 'Sees patients for skin, hair, and nail concerns, including routine skin checks.' },
    { id: 'DOC-04', name: 'Daniel Wren', email: 'daniel.wren@mediquick.example', specialization: 'Cardiology', experience: 19, rating: 4.9, color: '#0B5C4C', days: ['Mon', 'Tue', 'Thu'], bio: 'Specializes in hypertension, cholesterol management, and heart-health screening.' },
    { id: 'DOC-05', name: 'Sofia Marquez', email: 'sofia.marquez@mediquick.example', specialization: 'Pediatrics', experience: 10, rating: 4.8, color: '#FF6B5D', days: ['Mon', 'Tue', 'Wed', 'Fri'], bio: 'Cares for infants through teens, including vaccinations and growth check-ups.' },
    { id: 'DOC-06', name: 'Rohan Iyer', email: 'rohan.iyer@mediquick.example', specialization: 'Neurology', experience: 13, rating: 4.6, color: '#5A6ACF', days: ['Wed', 'Thu', 'Fri'], bio: 'Manages migraines, nerve conditions, and general neurological concerns.' },
  ];

  // Demo credential, published in the README — not a secret. Real deployments
  // should force each doctor to set their own password on first login.
  const defaultHash = bcrypt.hashSync('doctor123', 10);
  const insert = prepare(`
    INSERT INTO doctors (id, name, email, password_hash, specialization, experience, rating, color, days, bio)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const d of seedDoctors) {
    insert.run(d.id, d.name, d.email, defaultHash, d.specialization, d.experience, d.rating, d.color, JSON.stringify(d.days), d.bio);
  }
}

let readyPromise = null;

function initDb() {
  if (readyPromise) return readyPromise;

  readyPromise = (async () => {
    const SQL = await initSqlJs({
      locateFile: () => require.resolve('sql.js/dist/sql-wasm.wasm'),
    });

    fs.mkdirSync(path.dirname(dbPath), { recursive: true });

    if (fs.existsSync(dbPath)) {
      const fileBuffer = fs.readFileSync(dbPath);
      sqlDb = new SQL.Database(fileBuffer);
    } else {
      sqlDb = new SQL.Database();
    }

    sqlDb.exec(SCHEMA);
    persist();
    seedDoctorsIfEmpty();

    return { prepare };
  })();

  return readyPromise;
}

module.exports = { initDb };
