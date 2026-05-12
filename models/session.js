import db from "../db/database.js";
import { crypto } from "jsr:@std/crypto";

export const Session = {
  create(userId) {
    const id = crypto.randomUUID();
    // Sessions expire after 24 hours
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    db.prepare(`
      INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)
    `).run(id, userId, expiresAt);
    return id;
  },

  get(sessionId) {
    return db.prepare(`
      SELECT s.*, u.id AS user_id, u.username, u.role
      FROM sessions s
      JOIN users u ON s.user_id = u.id
      WHERE s.id = ? AND s.expires_at > datetime('now')
    `).get(sessionId);
  },

  delete(sessionId) {
    return db.prepare(`DELETE FROM sessions WHERE id = ?`).run(sessionId);
  },

  deleteExpired() {
    return db.prepare(`DELETE FROM sessions WHERE expires_at <= datetime('now')`).run();
  },
};