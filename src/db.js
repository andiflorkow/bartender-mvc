const Database = require('better-sqlite3');
const db = new Database('database.sqlite');
db.pragma('journal_mode = WAL');

// Tables
db.exec(`
CREATE TABLE IF NOT EXISTS cocktails (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price REAL NOT NULL,
  description TEXT
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cocktailId INTEGER NOT NULL,
  customerName TEXT NOT NULL,
  notes TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Queued',
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (cocktailId) REFERENCES cocktails(id)
);
`);

// Seed cocktails once
const count = db.prepare(`SELECT COUNT(*) as c FROM cocktails`).get().c;
if (count === 0) {
  const seed = db.prepare(`INSERT INTO cocktails (name, price, description) VALUES (?,?,?)`);
  [
    ['Mojito', 9.50, 'White rum, mint, lime, soda'],
    ['Old Fashioned', 11.00, 'Bourbon, bitters, sugar, orange twist'],
    ['Margarita', 10.00, 'Tequila, triple sec, lime'],
    ['Cosmopolitan', 10.50, 'Vodka, triple sec, cranberry, lime'],
    ['Whiskey Sour', 10.00, 'Whiskey, lemon, simple syrup']
  ].forEach(r => seed.run(...r));
  console.log('✓ Seeded cocktails');
}

module.exports = db;
