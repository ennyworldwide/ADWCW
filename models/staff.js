import db from "../db/database.js";

export const Staff = {
  getAll() {
    return db.prepare(`SELECT * FROM staff ORDER BY name`).all();
  },

  getById(id) {
    return db.prepare(`SELECT * FROM staff WHERE id = ?`).get(id);
  },

  create({ name, email, bio, image_url }) {
    return db.prepare(`
      INSERT INTO staff (name, email, bio, image_url) VALUES (?, ?, ?, ?)
    `).run(name, email || null, bio || null, image_url || null);
  },

  update(id, { name, email, bio, image_url }) {
    return db.prepare(`
      UPDATE staff SET name=?, email=?, bio=?, image_url=? WHERE id=?
    `).run(name, email || null, bio || null, image_url || null, id);
  },

  delete(id) {
    return db.prepare(`DELETE FROM staff WHERE id = ?`).run(id);
  },
};