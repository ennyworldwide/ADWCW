import { layout } from "./layout.js";
import { escapeHtml } from "../middleware/security.js";

export function homePage(programmes) {
  const featured = programmes.slice(0, 3);

  const featuredCards = featured.map(p => `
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
        <h3 class="card-title">${escapeHtml(p.title)}</h3>
        <p class="card-desc">${escapeHtml(p.description || "")}</p>
        <a href="/programmes/${escapeHtml(p.slug)}" class="btn btn-primary" aria-label="View ${escapeHtml(p.title)} details">
          View Programme
        </a>
      </div>
    </article>
  `).join("");

  const content = `
    <!-- Hero -->
    <section class="hero" aria-labelledby="hero-heading">
      <div class="container hero-inner">
        <div class="hero-text">
          <h1 id="hero-heading">Find Your <span class="highlight">Perfect Programme</span></h1>
          <p class="hero-sub">
            Explore undergraduate and postgraduate degrees designed to launch your career.
            Register your interest today and we'll keep you updated.
          </p>
          <div class="hero-actions">
            <a href="/programmes" class="btn btn-primary btn-lg">Browse Programmes</a>
            <a href="/about" class="btn btn-outline btn-lg">Learn More</a>
          </div>
        </div>
        <div class="hero-graphic" aria-hidden="true">
          <div class="hero-blob"></div>
          <div class="hero-stats">
            <div class="stat"><span class="stat-num">50+</span><span class="stat-label">Programmes</span></div>
            <div class="stat"><span class="stat-num">8000+</span><span class="stat-label">Students</span></div>
            <div class="stat"><span class="stat-num">95%</span><span class="stat-label">Graduate Employment</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Search bar -->
    <section class="search-section" aria-label="Search programmes">
      <div class="container">
        <form action="/programmes" method="GET" role="search" class="search-bar-form">
          <label for="home-search" class="sr-only">Search programmes</label>
          <input id="home-search" type="search" name="q" placeholder="Search programmes e.g. 'Cyber Security', 'AI'…"
                 class="search-input" autocomplete="off" />
          <button type="submit" class="btn btn-primary">Search</button>
        </form>
      </div>
    </section>

    <!-- Featured Programmes -->
    <section class="featured-section" aria-labelledby="featured-heading">
      <div class="container">
        <h2 id="featured-heading">Featured Programmes</h2>
        <div class="programmes-grid">
          ${featuredCards}
        </div>
        <div class="section-cta">
          <a href="/programmes" class="btn btn-outline">View All Programmes</a>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="why-section" aria-labelledby="why-heading">
      <div class="container">
        <h2 id="why-heading">Why Choose Us?</h2>
        <ul class="features-grid" role="list">
          <li class="feature-card">
            <span class="feature-icon" aria-hidden="true">🏆</span>
            <h3>World-Class Faculty</h3>
            <p>Learn from industry experts and leading researchers in their fields.</p>
          </li>
          <li class="feature-card">
            <span class="feature-icon" aria-hidden="true">💼</span>
            <h3>Career Ready</h3>
            <p>95% of our graduates are in employment or further study within six months.</p>
          </li>
          <li class="feature-card">
            <span class="feature-icon" aria-hidden="true">🌍</span>
            <h3>Diverse Community</h3>
            <p>Join a vibrant, international community of over 8,000 students.</p>
          </li>
          <li class="feature-card">
            <span class="feature-icon" aria-hidden="true">🔬</span>
            <h3>Research Focused</h3>
            <p>Access cutting-edge labs, industry partnerships, and research opportunities.</p>
          </li>
        </ul>
      </div>
    </section>
  `;

  return layout("Welcome", content);
}