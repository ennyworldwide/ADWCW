import { layout } from "../layout.js";
import { escapeHtml } from "../../middleware/security.js";

export function dashboardPage(user, stats) {
  const content = `
    <section class="admin-hero" aria-labelledby="dashboard-heading">
      <div class="container">
        <h1 id="dashboard-heading">Welcome, ${escapeHtml(user.username)}</h1>
        <p>Manage programmes, modules, staff, and prospective student registrations.</p>
      </div>
    </section>

    <div class="container admin-layout">
      <!-- Sidebar nav -->
      <nav class="admin-sidebar" aria-label="Admin navigation">
        <ul role="list">
          <li><a href="/admin"             class="active" aria-current="page">📊 Dashboard</a></li>
          <li><a href="/admin/programmes">  🎓 Programmes</a></li>
          <li><a href="/admin/modules">     📚 Modules</a></li>
          <li><a href="/admin/staff">       👤 Staff</a></li>
          <li><a href="/admin/students">    📋 Student Interests</a></li>
          <li><a href="/admin/logout">      🚪 Logout</a></li>
        </ul>
      </nav>

      <!-- Main content -->
      <main class="admin-main" id="admin-main">
        <!-- Stats cards -->
        <div class="stats-grid" aria-label="Summary statistics">
          <div class="stat-card-admin">
            <span class="stat-icon" aria-hidden="true">🎓</span>
            <div>
              <span class="stat-num">${escapeHtml(String(stats.programmes))}</span>
              <span class="stat-label">Programmes</span>
            </div>
          </div>
          <div class="stat-card-admin">
            <span class="stat-icon" aria-hidden="true">✅</span>
            <div>
              <span class="stat-num">${escapeHtml(String(stats.published))}</span>
              <span class="stat-label">Published</span>
            </div>
          </div>
          <div class="stat-card-admin">
            <span class="stat-icon" aria-hidden="true">📚</span>
            <div>
              <span class="stat-num">${escapeHtml(String(stats.modules))}</span>
              <span class="stat-label">Modules</span>
            </div>
          </div>
          <div class="stat-card-admin">
            <span class="stat-icon" aria-hidden="true">📋</span>
            <div>
              <span class="stat-num">${escapeHtml(String(stats.interests))}</span>
              <span class="stat-label">Registrations</span>
            </div>
          </div>
        </div>

        <!-- Quick links -->
        <section aria-labelledby="quick-actions-heading">
          <h2 id="quick-actions-heading">Quick Actions</h2>
          <div class="quick-actions">
            <a href="/admin/programmes/new" class="btn btn-primary">+ New Programme</a>
            <a href="/admin/modules/new"    class="btn btn-primary">+ New Module</a>
            <a href="/admin/staff/new"      class="btn btn-primary">+ New Staff Member</a>
            <a href="/admin/students"       class="btn btn-outline">View Registrations</a>
          </div>
        </section>

        <!-- Interest by programme table -->
        <section aria-labelledby="interest-table-heading">
          <h2 id="interest-table-heading">Registrations by Programme</h2>
          <div class="table-wrap">
            <table class="admin-table" aria-label="Interest registrations by programme">
              <thead>
                <tr>
                  <th scope="col">Programme</th>
                  <th scope="col" class="text-right">Registrations</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${stats.byProgramme.map(row => `
                  <tr>
                    <td>${escapeHtml(row.title)}</td>
                    <td class="text-right">${escapeHtml(String(row.count))}</td>
                    <td>
                      <a href="/admin/students?programme_id=${encodeURIComponent(row.id)}" class="btn btn-outline btn-sm">View</a>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  `;

return layout("Admin Dashboard", content, user);
}