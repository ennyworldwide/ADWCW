import db from "../db/database.js";

export const Interest = {
  register({ first_name, last_name, email, programme_id }) {
    try {
      db.prepare(`
        INSERT INTO interest_registrations (first_name, last_name, email, programme_id)
        VALUES (?, ?, ?, ?)
      `).run(first_name, last_name, email, programme_id);
      return { success: true };
    } catch (e) {
      if (e.message && e.message.includes("UNIQUE")) {
        return { success: false, error: "already_registered" };
      }
      throw e;
    }
  },

  withdraw({ email, programme_id }) {
    const result = db.prepare(`
      DELETE FROM interest_registrations WHERE email = ? AND programme_id = ?
    `).run(email, programme_id);
    return result.changes > 0;
  },

  checkRegistered(email, programmeId) {
    return !!db.prepare(`
      SELECT id FROM interest_registrations WHERE email = ? AND programme_id = ?
    `).get(email, programmeId);
  },

  getByProgramme(programmeId) {
    return db.prepare(`
      SELECT ir.*, p.title AS programme_title FROM interest_registrations ir
      JOIN programmes p ON ir.programme_id = p.id
      WHERE ir.programme_id = ?
      ORDER BY ir.registered_at DESC
    `).all(programmeId);
  },

  getAll() {
    return db.prepare(`
      SELECT ir.*, p.title AS programme_title, p.level FROM interest_registrations ir
      JOIN programmes p ON ir.programme_id = p.id
      ORDER BY p.title, ir.last_name, ir.first_name
    `).all();
  },

  delete(id) {
    return db.prepare(`DELETE FROM interest_registrations WHERE id = ?`).run(id);
  },

  countByProgramme() {
    return db.prepare(`
      SELECT p.id, p.title, COUNT(ir.id) AS count
      FROM programmes p
      LEFT JOIN interest_registrations ir ON p.id = ir.programme_id
      GROUP BY p.id
      ORDER BY count DESC
    `).all();
  },
};