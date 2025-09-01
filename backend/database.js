const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcryptjs");

const db = new sqlite3.Database("./oralvis.db");

// Helpers to use Promises
const run = (sql, params=[]) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });

const get = (sql, params=[]) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => (err ? reject(err) : resolve(row)));
  });

const all = (sql, params=[]) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => (err ? reject(err) : resolve(rows)));
  });

// Initialize tables + seed users
(async () => {
  await run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT CHECK(role IN ('Technician','Dentist')) NOT NULL
  )`);

  await run(`CREATE TABLE IF NOT EXISTS scans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patientName TEXT NOT NULL,
    patientId TEXT NOT NULL,
    scanType TEXT,
    region TEXT,
    imageUrl TEXT NOT NULL,
    uploadDate TEXT NOT NULL
  )`);

  // seed default users if missing
  const tech = await get(`SELECT * FROM users WHERE email = ?`, ["tech@oralvis.com"]);
  if (!tech) {
    await run(
      `INSERT INTO users (email, password, role) VALUES (?, ?, 'Technician')`,
      ["tech@oralvis.com", bcrypt.hashSync("tech123", 10)]
    );
  }
  const dentist = await get(`SELECT * FROM users WHERE email = ?`, ["dentist@oralvis.com"]);
  if (!dentist) {
    await run(
      `INSERT INTO users (email, password, role) VALUES (?, ?, 'Dentist')`,
      ["dentist@oralvis.com", bcrypt.hashSync("dentist123", 10)]
    );
  }
  console.log("🗄️  SQLite ready. Seed users: tech@oralvis.com/tech123, dentist@oralvis.com/dentist123");
})().catch(console.error);

module.exports = { db, run, get, all };
