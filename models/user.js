import db from "../db/database.js";

export const User = {
  getByUsername(username) {
    return db.prepare(`SELECT * FROM users WHERE username = ?`).get(username);
  },

  getById(id) {
    return db.prepare(`SELECT id, username, role, created_at FROM users WHERE id = ?`).get(id);
  },

  create({ username, password_hash, role = "admin" }) {
    return db.prepare(`
      INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)
    `).run(username, password_hash, role);
  },
};