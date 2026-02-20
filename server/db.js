import Database from 'better-sqlite3';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, 'summit.db');

let db;

export function getDB() {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
  }
  return db;
}

export function initDB() {
  const database = getDB();

  database.exec(`
    CREATE TABLE IF NOT EXISTS delegates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      country TEXT NOT NULL,
      organization TEXT NOT NULL,
      category TEXT NOT NULL,
      topic TEXT NOT NULL,
      ideaSubmitted TEXT DEFAULT '',
      ideaDomain TEXT DEFAULT '',
      status TEXT DEFAULT 'Present',
      summitDay TEXT NOT NULL,
      email TEXT DEFAULT '',
      phone TEXT DEFAULT '',
      createdAt TEXT DEFAULT (datetime('now'))
    )
  `);

  // Seed with mock data if empty
  const row = database.prepare('SELECT COUNT(*) as count FROM delegates').get();
  if (row.count === 0) {
    console.log('  Seeding database with mock delegates...');
    const seedPath = join(__dirname, 'seed.json');
    const seedData = JSON.parse(readFileSync(seedPath, 'utf-8'));

    const insert = database.prepare(`
      INSERT INTO delegates (id, name, country, organization, category, topic, ideaSubmitted, ideaDomain, status, summitDay)
      VALUES (@id, @name, @country, @organization, @category, @topic, @ideaSubmitted, @ideaDomain, @status, @summitDay)
    `);

    const insertMany = database.transaction((delegates) => {
      for (const d of delegates) {
        insert.run(d);
      }
    });

    insertMany(seedData);
    console.log(`  Seeded ${seedData.length} delegates.`);
  }

  console.log('✓ Database initialized');
  return database;
}
