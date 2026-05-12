import { layout } from "../layout.js";
import { escapeHtml } from "../../middleware/security.js";

export function loginPage(flash = null) {
  const flashHtml = flash
    ? `<div class="alert alert-${flash.type}" role="alert" aria-live="polite">${escapeHtml(flash.message)}</div>`
    : "";

  const content = `
    <section class="auth-section">
      <div class="container">
        <div class="auth-card">
          <h1>Admin Login</h1>
          ${flashHtml}
          <form method="POST" action="/admin/login">
            <div class="form-group">
              <label for="username">Username</label>
              <input type="text" id="username" name="username" required autocomplete="username" />
            </div>
            <div class="form-group">
              <label for="password">Password</label>
              <input type="password" id="password" name="password" required autocomplete="current-password" />
            </div>
            <button type="submit" class="btn btn-primary">Login</button>
          </form>
        </div>
      </div>
    </section>
  `;

  return layout("Admin Login", content );
}