import db from "../db/database.js";

export const Module = {
  getAll() {
    return db.prepare(`
      SELECT m.*, s.name AS leader_name
      FROM modules m
      LEFT JOIN staff s ON m.module_leader_id = s.id
      ORDER BY m.year_of_study, m.title
    `).all();
  },

  getById(id) {
    return db.prepare(`
      SELECT m.*, s.name AS leader_name, s.email AS leader_email
      FROM modules m
      LEFT JOIN staff s ON m.module_leader_id = s.id
      WHERE m.id = ?
    `).get(id);
  },

  getProgrammesForModule(moduleId) {
    return db.prepare(`
      SELECT p.title, p.slug, p.level FROM programmes p
      JOIN programme_modules pm ON p.id = pm.programme_id
      WHERE pm.module_id = ? AND p.published = 1
    `).all(moduleId);
  },

  create({ title, code, description, image_url, year_of_study, credits, module_leader_id }) {
    return db.prepare(`
      INSERT INTO modules (title, code, description, image_url, year_of_study, credits, module_leader_id)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(title, code, description || null, image_url || null, year_of_study, credits || 20, module_leader_id || null);
  },

  update(id, { title, code, description, image_url, year_of_study, credits, module_leader_id }) {
    return db.prepare(`
      UPDATE modules SET title=?, code=?, description=?, image_url=?, year_of_study=?, credits=?, module_leader_id=?
      WHERE id=?
    `).run(title, code, description || null, image_url || null, year_of_study, credits || 20, module_leader_id || null, id);
  },

  delete(id) {
    return db.prepare(`DELETE FROM modules WHERE id = ?`).run(id);
  },

  codeExists(code, excludeId = null) {
    const row = excludeId
      ? db.prepare(`SELECT id FROM modules WHERE code = ? AND id != ?`).get(code, excludeId)
      : db.prepare(`SELECT id FROM modules WHERE code = ?`).get(code);
    return !!row;
  },

  linkToProgramme(programmeId, moduleId) {
    return db.prepare(`
      INSERT OR IGNORE INTO programme_modules (programme_id, module_id) VALUES (?, ?)
    `).run(programmeId, moduleId);
  },

  unlinkFromProgramme(programmeId, moduleId) {
    return db.prepare(`
      DELETE FROM programme_modules WHERE programme_id = ? AND module_id = ?
    `).run(programmeId, moduleId);
  },
};