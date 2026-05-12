import { Database } from "jsr:@db/sqlite";

const db = new Database("./db/course_hub.db");

// Enable WAL mode for better performance
db.exec("PRAGMA journal_mode=WAL;");
db.exec("PRAGMA foreign_keys=ON;");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin',
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    expires_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS staff (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE,
    bio TEXT,
    image_url TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS programmes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    level TEXT NOT NULL CHECK(level IN ('Undergraduate', 'Postgraduate')),
    description TEXT,
    image_url TEXT,
    duration_years INTEGER DEFAULT 3,
    published INTEGER NOT NULL DEFAULT 0,
    programme_leader_id INTEGER,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (programme_leader_id) REFERENCES staff(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS modules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    year_of_study INTEGER NOT NULL,
    credits INTEGER DEFAULT 20,
    module_leader_id INTEGER,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (module_leader_id) REFERENCES staff(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS programme_modules (
    programme_id INTEGER NOT NULL,
    module_id INTEGER NOT NULL,
    PRIMARY KEY (programme_id, module_id),
    FOREIGN KEY (programme_id) REFERENCES programmes(id) ON DELETE CASCADE,
    FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS interest_registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    programme_id INTEGER NOT NULL,
    registered_at TEXT DEFAULT (datetime('now')),
    UNIQUE(email, programme_id),
    FOREIGN KEY (programme_id) REFERENCES programmes(id) ON DELETE CASCADE
  );
`);

export default db;