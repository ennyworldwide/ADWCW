import db from "../db/database.js";

export const Programme = {
  getAll(publishedOnly = false) {
    const sql = publishedOnly
      ? `SELECT p.*, s.name AS leader_name FROM programmes p
         LEFT JOIN staff s ON p.programme_leader_id = s.id
         WHERE p.published = 1 ORDER BY p.level, p.title`
      : `SELECT p.*, s.name AS leader_name FROM programmes p
         LEFT JOIN staff s ON p.programme_leader_id = s.id
         ORDER BY p.level, p.title`;
    return db.prepare(sql).all();
  },

  getBySlug(slug) {
    return db.prepare(`
      SELECT p.*, s.name AS leader_name, s.email AS leader_email, s.bio AS leader_bio
      FROM programmes p
      LEFT JOIN staff s ON p.programme_leader_id = s.id
      WHERE p.slug = ?
    `).get(slug);
  },

  getById(id) {
    return db.prepare(`
      SELECT p.*, s.name AS leader_name
      FROM programmes p
      LEFT JOIN staff s ON p.programme_leader_id = s.id
      WHERE p.id = ?
    `).get(id);
  },

  getModules(programmeId) {
    return db.prepare(`
      SELECT m.*, s.name AS leader_name
      FROM modules m
      JOIN programme_modules pm ON m.id = pm.module_id
      LEFT JOIN staff s ON m.module_leader_id = s.id
      WHERE pm.programme_id = ?
      ORDER BY m.year_of_study, m.title
    `).all(programmeId);
  },

  search(keyword, level = null) {
    let sql = `
      SELECT p.*, s.name AS leader_name FROM programmes p
      LEFT JOIN staff s ON p.programme_leader_id = s.id
      WHERE p.published = 1 AND (p.title LIKE ? OR p.description LIKE ?)
    `;
    const params = [`%${keyword}%`, `%${keyword}%`];
    if (level) {
      sql += ` AND p.level = ?`;
      params.push(level);
    }
    sql += ` ORDER BY p.level, p.title`;
    return db.prepare(sql).all(...params);
  },

  filterByLevel(level) {
    return db.prepare(`
      SELECT p.*, s.name AS leader_name FROM programmes p
      LEFT JOIN staff s ON p.programme_leader_id = s.id
      WHERE p.published = 1 AND p.level = ?
      ORDER BY p.title
    `).all(level);
  },

  create({ title, slug, level, description, image_url, duration_years, published, programme_leader_id }) {
    return db.prepare(`
      INSERT INTO programmes (title, slug, level, description, image_url, duration_years, published, programme_leader_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(title, slug, level, description || null, image_url || null, duration_years || 3, published ? 1 : 0, programme_leader_id || null);
  },

  update(id, { title, slug, level, description, image_url, duration_years, published, programme_leader_id }) {
    return db.prepare(`
      UPDATE programmes SET title=?, slug=?, level=?, description=?, image_url=?, duration_years=?, published=?, programme_leader_id=?
      WHERE id=?
    `).run(title, slug, level, description || null, image_url || null, duration_years || 3, published ? 1 : 0, programme_leader_id || null, id);
  },

  togglePublished(id) {
    return db.prepare(`
      UPDATE programmes SET published = CASE WHEN published = 1 THEN 0 ELSE 1 END WHERE id = ?
    `).run(id);
  },

  delete(id) {
    return db.prepare(`DELETE FROM programmes WHERE id = ?`).run(id);
  },

  slugExists(slug, excludeId = null) {
    const row = excludeId
      ? db.prepare(`SELECT id FROM programmes WHERE slug = ? AND id != ?`).get(slug, excludeId)
      : db.prepare(`SELECT id FROM programmes WHERE slug = ?`).get(slug);
    return !!row;
  },
};