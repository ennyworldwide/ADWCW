import { layout } from "../layout.js";
import { escapeHtml } from "../../middleware/security.js";

export function adminProgrammesPage(user, programmes, flash = null) {
  const flashHtml = flash
    ? `<div class="alert alert-${flash.type}" role="alert" aria-live="polite">${escapeHtml(flash.message)}</div>`
    : "";

  const rows = programmes.map(p => `
    <tr>
      <td>${escapeHtml(p.title)}</td>
      <td><span class="badge badge-${p.level === "Undergraduate" ? "ug" : "pg"}">${escapeHtml(p.level)}</span></td>
      <td>${escapeHtml(p.leader_name || "—")}</td>
      <td>
        <span class="status-badge ${p.published ? "status-published" : "status-draft"}">
          ${p.published ? "Published" : "Draft"}
        </span>
      </td>
      <td class="actions-cell">
        <a href="/admin/programmes/${p.id}/edit" class="btn btn-outline btn-sm">Edit</a>
        <form action="/admin/programmes/${p.id}/toggle" method="POST" class="inline-form">
          <button type="submit" class="btn btn-outline btn-sm">
            ${p.published ? "Unpublish" : "Publish"}
          </button>
        </form>
        <form action="/admin/programmes/${p.id}/delete" method="POST" class="inline-form"
              onsubmit="return confirm('Delete this programme? This cannot be undone.')">
          <button type="submit" class="btn btn-danger btn-sm">Delete</button>
        </form>
      </td>
    </tr>
  `).join("");

  const content = `
    <div class="container admin-layout">
      <nav class="admin-sidebar" aria-label="Admin navigation">
        <ul role="list">
          <li><a href="/admin">📊 Dashboard</a></li>
          <li><a href="/admin/programmes" class="active" aria-current="page">🎓 Programmes</a></li>
          <li><a href="/admin/modules">📚 Modules</a></li>
          <li><a href="/admin/staff">👤 Staff</a></li>
          <li><a href="/admin/students">📋 Student Interests</a></li>
          <li><a href="/admin/logout">🚪 Logout</a></li>
        </ul>
      </nav>
      <main class="admin-main" id="admin-main">
        <div class="admin-page-header">
          <h1>Programmes</h1>
          <a href="/admin/programmes/new" class="btn btn-primary">+ New Programme</a>
        </div>
        ${flashHtml}
        <div class="table-wrap">
          <table class="admin-table" aria-label="Programme management">
            <thead>
              <tr>
                <th scope="col">Title</th>
                <th scope="col">Level</th>
                <th scope="col">Leader</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>${rows || '<tr><td colspan="5">No programmes yet.</td></tr>'}</tbody>
          </table>
        </div>
      </main>
    </div>
  `;

  return layout("Manage Programmes", content, user);
}

export function programmeFormPage(user, staff, programme = null, errors = []) {
  const isEdit = !!programme;
  const title = isEdit ? `Edit: ${programme.title}` : "New Programme";

  const errorsHtml = errors.length
    ? `<div class="alert alert-error" role="alert"><ul>${errors.map(e => `<li>${escapeHtml(e)}</li>`).join("")}</ul></div>`
    : "";

  const v = (field) => programme ? escapeHtml(String(programme[field] ?? "")) : "";

  const content = `
    <div class="container admin-layout">
      <nav class="admin-sidebar" aria-label="Admin navigation">
        <ul role="list">
          <li><a href="/admin">📊 Dashboard</a></li>
          <li><a href="/admin/programmes" class="active" aria-current="page">🎓 Programmes</a></li>
          <li><a href="/admin/modules">📚 Modules</a></li>
          <li><a href="/admin/staff">👤 Staff</a></li>
          <li><a href="/admin/students">📋 Student Interests</a></li>
          <li><a href="/admin/logout">🚪 Logout</a></li>
        </ul>
      </nav>
      <main class="admin-main" id="admin-main">
        <div class="admin-page-header">
          <h1>${escapeHtml(title)}</h1>
          <a href="/admin/programmes" class="btn btn-outline">← Back</a>
        </div>
        ${errorsHtml}
        <form action="${isEdit ? `/admin/programmes/${programme.id}` : "/admin/programmes"}" method="POST" class="admin-form">
          <div class="form-group">
            <label for="prog-title">Title <span aria-hidden="true">*</span></label>
            <input id="prog-title" name="title" type="text" required value="${v("title")}" />
          </div>
          <div class="form-group">
            <label for="prog-slug">URL Slug <span aria-hidden="true">*</span></label>
            <input id="prog-slug" name="slug" type="text" required value="${v("slug")}"
                   pattern="[a-z0-9-]+" title="Lowercase letters, numbers, hyphens only" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="prog-level">Level <span aria-hidden="true">*</span></label>
              <select id="prog-level" name="level" required>
                <option value="Undergraduate" ${v("level") === "Undergraduate" ? "selected" : ""}>Undergraduate</option>
                <option value="Postgraduate"  ${v("level") === "Postgraduate"  ? "selected" : ""}>Postgraduate</option>
              </select>
            </div>
            <div class="form-group">
              <label for="prog-duration">Duration (years) <span aria-hidden="true">*</span></label>
              <input id="prog-duration" name="duration_years" type="number" min="1" max="6" required value="${v("duration_years") || "3"}" />
            </div>
          </div>
          <div class="form-group">
            <label for="prog-desc">Description</label>
            <textarea id="prog-desc" name="description" rows="4">${v("description")}</textarea>
          </div>
          <div class="form-group">
            <label for="prog-image">Image URL</label>
            <input id="prog-image" name="image_url" type="text" value="${v("image_url")}" />
          </div>
          <div class="form-group">
            <label for="prog-leader">Programme Leader</label>
            <select id="prog-leader" name="programme_leader_id">
              <option value="">— None —</option>
              ${staff.map(s => `
                <option value="${s.id}" ${v("programme_leader_id") == s.id ? "selected" : ""}>${escapeHtml(s.name)}</option>
              `).join("")}
            </select>
          </div>
          <div class="form-group form-check">
            <label>
              <input type="checkbox" name="published" value="1" ${programme?.published ? "checked" : ""} />
              Publish programme (visible to students)
            </label>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${isEdit ? "Save Changes" : "Create Programme"}</button>
            <a href="/admin/programmes" class="btn btn-outline">Cancel</a>
          </div>
        </form>
      </main>
    </div>
  `;

  return layout("Admin Programmes", content, user);
}