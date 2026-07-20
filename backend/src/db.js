import Database from 'better-sqlite3';

const db = new Database(process.env.DB_PATH || 'todo.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    priority INTEGER NOT NULL DEFAULT 5 CHECK (priority BETWEEN 1 AND 10),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

export default db;
