import { layout } from "../layout.js";
import { escapeHtml } from "../../middleware/security.js";

export function studentsPage(user, registrations, programmes, selectedProgrammeId = null, flash = null) {
  const flashHtml = flash
    ? `<div class="alert alert-${flash.type}" role="alert" aria-live="polite">${escapeHtml(flash.message)}</div>`
    : "";

  const rows = registrations.map(r => `
    <tr>
      <td>${escapeHtml(r.first_name)} ${escapeHtml(r.last_name)}</td>
      <td><a href="mailto:${escapeHtml(r.email)}">${escapeHtml(r.email)}</a></td>
      <td>${escapeHtml(r.programme_title)}</td>
      <td>${escapeHtml(r.registered_at?.split("T")[0] || "")}</td>
      <td>
        <form action="/admin/students/${r.id}/delete" method="POST" class="inline-form"
              onsubmit="return confirm('Remove this registration?')">
          <button type="submit" class="btn btn-danger btn-sm">Remove</button>
        </form>
      </td>
    </tr>
  `).join("");

  const exportParam = selectedProgrammeId ? `?programme_id=${encodeURIComponent(selectedProgrammeId)}` : "";

  const content = `
    <div class="container admin-layout">
      <nav class="admin-sidebar" aria-label="Admin navigation">
        <ul role="list">
          <li><a href="/admin">📊 Dashboard</a></li>
          <li><a href="/admin/programmes">🎓 Programmes</a></li>
          <li><a href="/admin/modules">📚 Modules</a></li>
          <li><a href="/admin/staff">👤 Staff</a></li>
          <li><a href="/admin/students" class="active" aria-current="page">📋 Student Interests</a></li>
          <li><a href="/admin/logout">🚪 Logout</a></li>
        </ul>
      </nav>
      <main class="admin-main" id="admin-main">
        <div class="admin-page-header">
          <h1>Student Interest Registrations</h1>
          <a href="/admin/students/export${exportParam}" class="btn btn-outline" aria-label="Export mailing list as CSV">
            📥 Export CSV
          </a>
        </div>
        ${flashHtml}

        <!-- Filter by programme -->
        <form action="/admin/students" method="GET" class="filter-bar" aria-label="Filter by programme">
          <label for="programme-filter" class="sr-only">Filter by programme</label>
          <select id="programme-filter" name="programme_id" class="select-input" onchange="this.form.submit()"
                  aria-label="Filter registrations by programme">
            <option value="">All Programmes</option>
            ${programmes.map(p => `
              <option value="${p.id}" ${String(selectedProgrammeId) === String(p.id) ? "selected" : ""}>
                ${escapeHtml(p.title)}
              </option>
            `).join("")}
          </select>
          <button type="submit" class="btn btn-outline">Filter</button>
          ${selectedProgrammeId ? `<a href="/admin/students" class="btn btn-outline">Clear</a>` : ""}
        </form>

        <p class="result-count" aria-live="polite">${registrations.length} registration${registrations.length !== 1 ? "s" : ""}</p>

        <div class="table-wrap">
          <table class="admin-table" aria-label="Student interest registrations">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Programme</th>
                <th scope="col">Date</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>${rows || '<tr><td colspan="5">No registrations found.</td></tr>'}</tbody>
          </table>
        </div>
      </main>
    </div>
  `;

  return layout("Student Interests", content, user);
}