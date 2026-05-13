import { layout } from "../layout.js";
import { escapeHtml } from "../../middleware/security.js";

export function adminStaffPage(user, staffList) {
  const rows = staffList.length
    ? staffList.map(s => `
        <tr>
          <td>${escapeHtml(s.name)}</td>
          <td>${escapeHtml(s.email || "—")}</td>
          <td>${escapeHtml(s.bio ? s.bio.substring(0, 80) + (s.bio.length > 80 ? "…" : "") : "—")}</td>
          <td>
            <a href="/admin/staff/${s.id}/edit" class="btn btn-outline btn-sm">Edit</a>
            <form method="POST" action="/admin/staff/${s.id}/delete" style="display:inline"
                  onsubmit="return confirm('Delete this staff member?')">
              <button type="submit" class="btn btn-danger btn-sm">Delete</button>
            </form>
          </td>
        </tr>`).join("")
    : `<tr><td colspan="4" class="text-center">No staff members found.</td></tr>`;

  const content = `
    <section class="admin-hero" aria-labelledby="staff-heading">
      <div class="container">
        <h1 id="staff-heading">Staff Members</h1>
        <p>Manage programme leaders and module leaders.</p>
      </div>
    </section>
    <div class="container admin-layout">
      <nav class="admin-sidebar" aria-label="Admin navigation">
        <ul role="list">
          <li><a href="/admin">📊 Dashboard</a></li>
          <li><a href="/admin/programmes">🎓 Programmes</a></li>
          <li><a href="/admin/modules">📚 Modules</a></li>
          <li><a href="/admin/staff" class="active" aria-current="page">👤 Staff</a></li>
          <li><a href="/admin/students">📋 Student Interests</a></li>
          <li><a href="/admin/logout">🚪 Logout</a></li>
        </ul>
      </nav>
      <main class="admin-main" id="main-content">
        <div class="admin-toolbar">
          <h2>All Staff (${staffList.length})</h2>
          <a href="/admin/staff/new" class="btn btn-primary">+ Add Staff Member</a>
        </div>
        <div class="table-wrap">
          <table class="admin-table" aria-label="Staff members list">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Bio</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </main>
    </div>`;

  return layout("Staff Members", content, user);
}

export function staffFormPage(user, staff = null, errors = []) {
  const isEdit = !!staff;
  const val = (field) => escapeHtml(staff ? (staff[field] || "") : "");

  const errorHtml = errors.length
    ? `<div class="alert alert-error" role="alert"><ul>${errors.map(e => `<li>${escapeHtml(e)}</li>`).join("")}</ul></div>`
    : "";

  const content = `
    <section class="admin-hero" aria-labelledby="staff-form-heading">
      <div class="container">
        <h1 id="staff-form-heading">${isEdit ? "Edit Staff Member" : "Add Staff Member"}</h1>
      </div>
    </section>
    <div class="container admin-layout">
      <nav class="admin-sidebar" aria-label="Admin navigation">
        <ul role="list">
          <li><a href="/admin">📊 Dashboard</a></li>
          <li><a href="/admin/programmes">🎓 Programmes</a></li>
          <li><a href="/admin/modules">📚 Modules</a></li>
          <li><a href="/admin/staff" class="active" aria-current="page">👤 Staff</a></li>
          <li><a href="/admin/students">📋 Student Interests</a></li>
          <li><a href="/admin/logout">🚪 Logout</a></li>
        </ul>
      </nav>
      <main class="admin-main" id="main-content">
        ${errorHtml}
        <form method="POST" action="${isEdit ? `/admin/staff/${staff.id}` : "/admin/staff"}" class="admin-form" novalidate>
          <div class="form-group">
            <label for="name">Full Name <span aria-hidden="true">*</span></label>
            <input type="text" id="name" name="name" value="${val("name")}" required />
          </div>
          <div class="form-group">
            <label for="email">Email Address</label>
            <input type="email" id="email" name="email" value="${val("email")}" />
          </div>
          <div class="form-group">
            <label for="bio">Biography</label>
            <textarea id="bio" name="bio" rows="4">${val("bio")}</textarea>
          </div>
          <div class="form-group">
            <label for="image_url">Image URL</label>
            <input type="text" id="image_url" name="image_url" value="${val("image_url")}" placeholder="/static/images/staff.jpg" />
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${isEdit ? "Update Staff Member" : "Add Staff Member"}</button>
            <a href="/admin/staff" class="btn btn-outline">Cancel</a>
          </div>
        </form>
      </main>
    </div>`;

  return layout(isEdit ? "Edit Staff Member" : "Add Staff Member", content, user);
}