import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '../instant_connect.db');

export const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Connected to SQLite database');
  }
});

export function initializeDatabase() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Users table
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          username TEXT UNIQUE NOT NULL,
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          name TEXT NOT NULL,
          bio TEXT,
          avatar_url TEXT,
          location TEXT,
          latitude REAL,
          longitude REAL,
          verified BOOLEAN DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) reject(err);
      });

      // Plans table (activities/meetups)
      db.run(`
        CREATE TABLE IF NOT EXISTS plans (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL,
          title TEXT NOT NULL,
          description TEXT,
          activity_type TEXT,
          location TEXT,
          latitude REAL,
          longitude REAL,
          start_time DATETIME,
          end_time DATETIME,
          max_participants INTEGER DEFAULT 5,
          status TEXT DEFAULT 'active',
          expires_at DATETIME,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
      `, (err) => {
        if (err) reject(err);
      });

      // Participants in plans
      db.run(`
        CREATE TABLE IF NOT EXISTS plan_participants (
          id TEXT PRIMARY KEY,
          plan_id TEXT NOT NULL,
          user_id TEXT NOT NULL,
          joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          status TEXT DEFAULT 'joined',
          FOREIGN KEY (plan_id) REFERENCES plans(id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          UNIQUE(plan_id, user_id)
        )
      `, (err) => {
        if (err) reject(err);
      });

      // Connections/Matches
      db.run(`
        CREATE TABLE IF NOT EXISTS connections (
          id TEXT PRIMARY KEY,
          user_id_1 TEXT NOT NULL,
          user_id_2 TEXT NOT NULL,
          status TEXT DEFAULT 'pending',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          accepted_at DATETIME,
          FOREIGN KEY (user_id_1) REFERENCES users(id) ON DELETE CASCADE,
          FOREIGN KEY (user_id_2) REFERENCES users(id) ON DELETE CASCADE,
          UNIQUE(user_id_1, user_id_2)
        )
      `, (err) => {
        if (err) reject(err);
      });

      // Messages
      db.run(`
        CREATE TABLE IF NOT EXISTS messages (
          id TEXT PRIMARY KEY,
          connection_id TEXT NOT NULL,
          sender_id TEXT NOT NULL,
          receiver_id TEXT NOT NULL,
          content TEXT NOT NULL,
          read BOOLEAN DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (connection_id) REFERENCES connections(id) ON DELETE CASCADE,
          FOREIGN KEY (sender_id) REFERENCES users(id),
          FOREIGN KEY (receiver_id) REFERENCES users(id)
        )
      `, (err) => {
        if (err) reject(err);
      });

      // User interests
      db.run(`
        CREATE TABLE IF NOT EXISTS user_interests (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL,
          interest TEXT NOT NULL,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          UNIQUE(user_id, interest)
        )
      `, (err) => {
        if (err) reject(err);
      });

      db.all("SELECT name FROM sqlite_master WHERE type='table'", (err, tables) => {
        if (err) {
          reject(err);
        } else {
          console.log('Database tables initialized:', tables.map(t => t.name).join(', '));
          resolve();
        }
      });
    });
  });
}

export function runAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

export function getAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

export function allAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows || []);
    });
  });
}
