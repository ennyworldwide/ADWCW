import { escapeHtml } from "../middleware/security.js";

export function layout(title, content, user = null) {
  const navUser = user
    ? `<span class="nav-user">👤 ${escapeHtml(user.username)}</span>
       <a href="/admin/logout" class="btn btn-outline btn-sm">Log out</a>`
    : `<a href="/admin/login" class="btn btn-outline btn-sm">Admin</a>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Explore undergraduate and postgraduate programmes at University Course Hub." />
  <title>${escapeHtml(title)} | Course Hub</title>
  <link rel="stylesheet" href="/static/style.css" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header" role="banner">
    <div class="container header-inner">
      <a href="/" class="site-logo" aria-label="Course Hub – home">
        <span class="logo-icon" aria-hidden="true">🎓</span>
        <span class="logo-text">Course<strong>Hub</strong></span>
      </a>
      <nav class="site-nav" aria-label="Primary navigation">
        <ul role="list">
          <li><a href="/">Home</a></li>
          <li><a href="/programmes">Programmes</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>
      <div class="header-actions">
        ${navUser}
        <button class="nav-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Toggle navigation">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <main id="main-content" tabindex="-1">
    ${content}
  </main>

  <footer class="site-footer" role="contentinfo">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="logo-icon" aria-hidden="true">🎓</span>
        <span class="logo-text">Course<strong>Hub</strong></span>
        <p>Helping students find their perfect programme.</p>
      </div>
      <nav class="footer-nav" aria-label="Footer navigation">
        <ul role="list">
          <li><a href="/programmes">Browse Programmes</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <p>&copy; ${new Date().getFullYear()} Course Hub. All rights reserved.</p>
      </div>
    </div>
  </footer>

  <script src="/static/client.js" defer></script>
</body>
</html>`;
}