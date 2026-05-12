import { layout } from "./layout.js";
import { escapeHtml } from "../middleware/security.js";

export function programmesPage(programmes, query = "", level = "") {
  const cards = programmes.length
    ? programmes.map(p => `
        <article class="programme-card" aria-label="${escapeHtml(p.title)}">
          <div class="card-image">
            <img src="${escapeHtml(p.image_url || "/static/images/default.jpg")}"
                 alt="${escapeHtml(p.title)} programme"
                 loading="lazy" width="400" height="240" />
            <span class="badge badge-${p.level === "Undergraduate" ? "ug" : "pg"}">
              ${escapeHtml(p.level)}
            </span>
          </div>
          <div class="card-body">
            <h2 class="card-title">${escapeHtml(p.title)}</h2>
            <p class="card-desc">${escapeHtml(p.description || "")}</p>
            ${p.leader_name ? `<p class="card-meta">🎓 Led by ${escapeHtml(p.leader_name)}</p>` : ""}
            <a href="/programmes/${escapeHtml(p.slug)}" class="btn btn-primary" aria-label="View ${escapeHtml(p.title)}">
              View Details
            </a>
          </div>
        </article>
      `).join("")
    : `<p class="no-results">No programmes found matching your search. <a href="/programmes">Clear filters</a></p>`;

  const content = `
    <section class="page-hero" aria-labelledby="programmes-heading">
      <div class="container">
        <h1 id="programmes-heading">Our Programmes</h1>
        <p>Discover undergraduate and postgraduate degrees tailored to your ambitions.</p>
      </div>
    </section>

    <section class="programmes-section" aria-label="Programme listings">
      <div class="container">

        <!-- Filter / Search bar -->
        <div class="filter-bar">
          <form action="/programmes" method="GET" role="search" aria-label="Filter programmes">
            <div class="filter-group">
              <label for="q" class="sr-only">Search programmes</label>
              <input id="q" type="search" name="q" value="${escapeHtml(query)}"
                     placeholder="Search programmes…" class="search-input" autocomplete="off" />
            </div>
            <div class="filter-group">
              <label for="level" class="sr-only">Filter by level</label>
              <select id="level" name="level" class="select-input" aria-label="Filter by study level">
                <option value="" ${!level ? "selected" : ""}>All Levels</option>
                <option value="Undergraduate" ${level === "Undergraduate" ? "selected" : ""}>Undergraduate</option>
                <option value="Postgraduate"  ${level === "Postgraduate"  ? "selected" : ""}>Postgraduate</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary">Filter</button>
            ${(query || level) ? `<a href="/programmes" class="btn btn-outline">Clear</a>` : ""}
          </form>
          <p class="result-count" aria-live="polite">${programmes.length} programme${programmes.length !== 1 ? "s" : ""} found</p>
        </div>

        <div class="programmes-grid" id="programmes-list">
          ${cards}
        </div>
      </div>
    </section>
  `;

  return layout("Programmes", content);
}