// Escape HTML special characters to prevent XSS
export function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g,  "&amp;")
    .replace(/</g,  "&lt;")
    .replace(/>/g,  "&gt;")
    .replace(/"/g,  "&quot;")
    .replace(/'/g,  "&#x27;");
}

// Validate and sanitise a plain-text field (strips tags, trims whitespace)
export function sanitiseText(str) {
  if (!str) return "";
  return String(str).replace(/<[^>]*>/g, "").trim();
}

// Validate email format
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(String(email).trim().toLowerCase());
}

// Validate that a string is non-empty after trimming
export function isNonEmpty(str) {
  return str && String(str).trim().length > 0;
}

// Generate a URL-safe slug from a title
export function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

// Set security headers on every response
export async function securityHeaders(ctx, next) {
  await next();
  ctx.response.headers.set("X-Content-Type-Options",  "nosniff");
  ctx.response.headers.set("X-Frame-Options",          "DENY");
  ctx.response.headers.set("X-XSS-Protection",         "1; mode=block");
  ctx.response.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: https://images.unsplash.com;; script-src 'self' 'unsafe-inline';"
  );
  ctx.response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
}