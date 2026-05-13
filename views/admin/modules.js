import { layout } from "../layout.js";
import { escapeHtml } from "../../middleware/security.js";

export function adminModulesPage(user, modules) {
  const rows = modules.length
    ? modules.map(m => `
        <tr>
          <td><strong>${escapeHtml(m.code)}</strong></td>
          <td>${escapeHtml(m.title)}</td>
          <td>Year ${escapeHtml(String(m.year_of_study))}</td>
          <td>${escapeHtml(m.credits ? String(m.credits) : "20")}</td>
          <td>${escapeHtml(m.leader_name || "—")}</td>
          <td>
            <a href="/admin/modules/${m.id}/edit" class="btn btn-outline btn-sm">Edit</a>
            <form method="POST" action="/admin/modules/${m.id}/delete" style="display:inline"
                  onsubmit="return confirm('Delete this module?')">
              <button type="submit" class="btn btn-danger btn-sm">Delete</button>
            </form>
          </td>
        </tr>`).join("")
    : `<tr><td colspan="6" class="text-center">No modules found.</td></tr>`;

  const content = `
    <section class="admin-hero" aria-labelledby="modules-heading">
      <div class="container">
        <h1 id="modules-heading">Modules</h1>
        <p>Manage all modules and their leaders.</p>
      </div>
    </section>
    <div class="container admin-layout">
      <nav class="admin-sidebar" aria-label="Admin navigation">
        <ul role="list">
          <li><a href="/admin">📊 Dashboard</a></li>
          <li><a href="/admin/programmes">🎓 Programmes</a></li>
          <li><a href="/admin/modules" class="active" aria-current="page">📚 Modules</a></li>
          <li><a href="/admin/staff">👤 Staff</a></li>
          <li><a href="/admin/students">📋 Student Interests</a></li>
          <li><a href="/admin/logout">🚪 Logout</a></li>
        </ul>
      </nav>
      <main class="admin-main" id="main-content">
        <div class="admin-toolbar">
          <h2>All Modules (${modules.length})</h2>
          <a href="/admin/modules/new" class="btn btn-primary">+ Add Module</a>
        </div>
        <div class="table-wrap">
          <table class="admin-table" aria-label="Modules list">
            <thead>
              <tr>
                <th scope="col">Code</th>
                <th scope="col">Title</th>
                <th scope="col">Year</th>
                <th scope="col">Credits</th>
                <th scope="col">Module Leader</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </main>
    </div>`;

  return layout("Modules", content, user);
}

export function moduleFormPage(user, staffList, module = null, errors = []) {
  const isEdit = !!module;
  const val = (field) => escapeHtml(module ? (module[field] !== undefined ? String(module[field]) : "") : "");

  const errorHtml = errors.length
    ? `<div class="alert alert-error" role="alert"><ul>${errors.map(e => `<li>${escapeHtml(e)}</li>`).join("")}</ul></div>`
    : "";

  const staffOptions = staffList.map(s => `
    <option value="${s.id}" ${module && module.module_leader_id == s.id ? "selected" : ""}>
      ${escapeHtml(s.name)}
    </option>`).join("");

  const yearOptions = [1, 2, 3, 4].map(y => `
    <option value="${y}" ${module && module.year_of_study == y ? "selected" : ""}>Year ${y}</option>
  `).join("");

  const content = `
    <section class="admin-hero" aria-labelledby="module-form-heading">
      <div class="container">
        <h1 id="module-form-heading">${isEdit ? "Edit Module" : "Add Module"}</h1>
      </div>
    </section>
    <div class="container admin-layout">
      <nav class="admin-sidebar" aria-label="Admin navigation">
        <ul role="list">
          <li><a href="/admin">📊 Dashboard</a></li>
          <li><a href="/admin/programmes">🎓 Programmes</a></li>
          <li><a href="/admin/modules" class="active" aria-current="page">📚 Modules</a></li>
          <li><a href="/admin/staff">👤 Staff</a></li>
          <li><a href="/admin/students">📋 Student Interests</a></li>
          <li><a href="/admin/logout">🚪 Logout</a></li>
        </ul>
      </nav>
      <main class="admin-main" id="main-content">
        ${errorHtml}
        <form method="POST" action="${isEdit ? `/admin/modules/${module.id}` : "/admin/modules"}" class="admin-form" novalidate>
          <div class="form-group">
            <label for="title">Module Title <span aria-hidden="true">*</span></label>
            <input type="text" id="title" name="title" value="${val("title")}" required />
          </div>
          <div class="form-group">
            <label for="code">Module Code <span aria-hidden="true">*</span></label>
            <input type="text" id="code" name="code" value="${val("code")}" required placeholder="e.g. CS101" />
          </div>
          <div class="form-group">
            <label for="description">Description</label>
            <textarea id="description" name="description" rows="4">${val("description")}</textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="year_of_study">Year of Study <span aria-hidden="true">*</span></label>
              <select id="year_of_study" name="year_of_study" required>
                ${yearOptions}
              </select>
            </div>
            <div class="form-group">
              <label for="credits">Credits</label>
              <input type="number" id="credits" name="credits" value="${val("credits") || "20"}" min="1" max="120" />
            </div>
          </div>
          <div class="form-group">
            <label for="module_leader_id">Module Leader</label>
            <select id="module_leader_id" name="module_leader_id">
              <option value="">— None —</option>
              ${staffOptions}
            </select>
          </div>
          <div class="form-group">
            <label for="image_url">Image URL</label>
            <input type="text" id="image_url" name="image_url" value="${val("image_url")}" placeholder="/static/images/module.jpg" />
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${isEdit ? "Update Module" : "Add Module"}</button>
            <a href="/admin/modules" class="btn btn-outline">Cancel</a>
          </div>
        </form>
      </main>
    </div>`;

  return layout(isEdit ? "Edit Module" : "Add Module", content, user);
}