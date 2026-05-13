import { layout } from "./layout.js";
import { escapeHtml } from "../middleware/security.js";

export function programmePage(programme, modules, registered = false, flash = null) {
  // Group modules by year
  const byYear = {};
  for (const mod of modules) {
    const yr = mod.year_of_study;
    if (!byYear[yr]) byYear[yr] = [];
    byYear[yr].push(mod);
  }

  const yearSections = Object.keys(byYear).sort().map(yr => `
    <div class="year-section">
      <h3 class="year-label">Year ${escapeHtml(yr)}</h3>
      <ul class="modules-list" role="list">
        ${byYear[yr].map(m => `
          <li class="module-item">
            <div class="module-info">
              <span class="module-code">${escapeHtml(m.code)}</span>
              <span class="module-title">${escapeHtml(m.title)}</span>
              ${m.leader_name ? `<span class="module-leader">👤 ${escapeHtml(m.leader_name)}</span>` : ""}
            </div>
            <span class="module-credits">${escapeHtml(String(m.credits))} credits</span>
          </li>
        `).join("")}
      </ul>
    </div>
  `).join("");

  const flashHtml = flash
    ? `<div class="alert alert-${flash.type}" role="alert" aria-live="polite">${escapeHtml(flash.message)}</div>`
    : "";

  const interestForm = registered
    ? `
      <div class="interest-registered" aria-live="polite">
        <p>✅ You have registered your interest in this programme.</p>
        <form action="/interest/withdraw" method="POST" class="interest-form" novalidate>
          <input type="hidden" name="programme_id" value="${programme.id}" />
          <div class="form-group">
            <label for="withdraw_email">Your Email Address <span aria-hidden="true">*</span></label>
            <input id="withdraw_email" name="email" type="email" required
                   autocomplete="email" placeholder="jane@example.com" />
          </div>
          <button type="submit" class="btn btn-outline">Withdraw Interest</button>
        </form>
      </div>
    `
    : `
      <div class="interest-form-wrap">
        <h2>Register Your Interest</h2>
        <p>Fill in your details and we'll keep you updated about this programme.</p>
        ${flashHtml}
        <form action="/interest/register" method="POST" class="interest-form" novalidate>
          <input type="hidden" name="programme_id" value="${programme.id}" />
          <div class="form-group">
            <label for="first_name">First Name <span aria-hidden="true">*</span></label>
            <input id="first_name" name="first_name" type="text" required
                   autocomplete="given-name" placeholder="Jane" />
          </div>
          <div class="form-group">
            <label for="last_name">Last Name <span aria-hidden="true">*</span></label>
            <input id="last_name" name="last_name" type="text" required
                   autocomplete="family-name" placeholder="Smith" />
          </div>
          <div class="form-group">
            <label for="email">Email Address <span aria-hidden="true">*</span></label>
            <input id="email" name="email" type="email" required
                   autocomplete="email" placeholder="jane@example.com" />
          </div>
          <button type="submit" class="btn btn-primary">Register Interest</button>
        </form>
        <div class="withdraw-section">
          <details>
            <summary>Want to withdraw a previous registration?</summary>
            <form action="/interest/withdraw" method="POST" class="interest-form" novalidate style="margin-top:1rem">
              <input type="hidden" name="programme_id" value="${programme.id}" />
              <div class="form-group">
                <label for="withdraw_email">Your Email Address <span aria-hidden="true">*</span></label>
                <input id="withdraw_email" name="email" type="email" required
                       autocomplete="email" placeholder="jane@example.com" />
              </div>
              <button type="submit" class="btn btn-outline">Withdraw Interest</button>
            </form>
          </details>
        </div>
      </div>
    `;

  const content = `
    <article class="programme-detail" aria-labelledby="programme-title">

      <div class="programme-hero"
           style="background-image: url('${escapeHtml(programme.image_url || "/static/images/default.jpg")}')">
        <div class="programme-hero-overlay">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <ol role="list">
                <li><a href="/">Home</a></li>
                <li><a href="/programmes">Programmes</a></li>
                <li aria-current="page">${escapeHtml(programme.title)}</li>
              </ol>
            </nav>
            <span class="badge badge-${programme.level === "Undergraduate" ? "ug" : "pg"} badge-lg">
              ${escapeHtml(programme.level)}
            </span>
            <h1 id="programme-title">${escapeHtml(programme.title)}</h1>
          </div>
        </div>
      </div>

      <div class="container programme-body">
        <div class="programme-main">
          <section aria-labelledby="overview-heading">
            <h2 id="overview-heading">Programme Overview</h2>
            <p>${escapeHtml(programme.description || "Full programme details coming soon.")}</p>
          </section>

          <section aria-labelledby="structure-heading">
            <h2 id="structure-heading">Programme Structure</h2>
            <p>${modules.length} modules across ${programme.duration_years} year${programme.duration_years !== 1 ? "s" : ""} of study.</p>
            ${yearSections || "<p>Module information coming soon.</p>"}
          </section>

          ${programme.leader_name ? `
            <section class="leader-section" aria-labelledby="leader-heading">
              <h2 id="leader-heading">Programme Leader</h2>
              <div class="staff-card">
                <div class="staff-info">
                  <h3>${escapeHtml(programme.leader_name)}</h3>
                  ${programme.leader_email ? `<a href="mailto:${escapeHtml(programme.leader_email)}" class="staff-email">✉️ ${escapeHtml(programme.leader_email)}</a>` : ""}
                  ${programme.leader_bio   ? `<p>${escapeHtml(programme.leader_bio)}</p>` : ""}
                </div>
              </div>
            </section>
          ` : ""}
        </div>

        <aside class="programme-sidebar" aria-label="Programme details and registration">
          <div class="sidebar-card">
            <h2 class="sidebar-title">Quick Facts</h2>
            <dl class="quick-facts">
              <dt>Level</dt>      <dd>${escapeHtml(programme.level)}</dd>
              <dt>Duration</dt>   <dd>${escapeHtml(String(programme.duration_years))} year${programme.duration_years !== 1 ? "s" : ""}</dd>
              <dt>Modules</dt>    <dd>${modules.length} modules</dd>
              ${programme.leader_name ? `<dt>Programme Leader</dt><dd>${escapeHtml(programme.leader_name)}</dd>` : ""}
            </dl>
          </div>

          <div class="sidebar-card interest-card">
            ${flashHtml}
            ${interestForm}
          </div>
        </aside>
      </div>
    </article>
  `;

  return layout(programme.title, content);
}