/* =================================================================
   Course Hub – client.js
   Handles: mobile nav, interest check (fetch/JSON), slug generation
   ================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initSlugGenerator();
  initInterestCheck();
  initAutoSubmitSelects();
});

// ---- Mobile nav toggle ----
function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav    = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
  });

  // Close nav when clicking outside
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
      toggle.focus();
    }
  });
}

// ---- Auto-generate slug from title (admin form) ----
function initSlugGenerator() {
  const titleInput = document.getElementById("prog-title");
  const slugInput  = document.getElementById("prog-slug");
  if (!titleInput || !slugInput) return;

  // Only auto-fill if slug is currently empty (not on edit)
  titleInput.addEventListener("input", () => {
    if (slugInput.dataset.manual === "true") return;
    slugInput.value = slugify(titleInput.value);
  });

  slugInput.addEventListener("input", () => {
    slugInput.dataset.manual = "true";
  });
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

// ---- Async interest status check ----
// Demonstrates fetch API + JSON response + DOM manipulation
// When a user enters their email on a programme page, we check
// (without a page reload) whether they are already registered.
function initInterestCheck() {
  const emailInput    = document.getElementById("email");
  const programmeInput = document.querySelector("input[name='programme_id']");
  const submitBtn     = document.querySelector(".interest-form button[type='submit']");
  const statusEl      = document.getElementById("interest-status");

  if (!emailInput || !programmeInput) return;

  let debounceTimer;

  emailInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    const email       = emailInput.value.trim();
    const programmeId = programmeInput.value;

    if (!isValidEmail(email) || !programmeId) {
      clearStatus();
      return;
    }

    debounceTimer = setTimeout(() => {
      checkInterest(email, programmeId);
    }, 500);
  });

  async function checkInterest(email, programmeId) {
    try {
      const url      = `/interest/check?email=${encodeURIComponent(email)}&programme_id=${encodeURIComponent(programmeId)}`;
      const response = await fetch(url, { headers: { Accept: "application/json" } });

      if (!response.ok) throw new Error("Network error");

      const data = await response.json(); // JSON response from server

      // Manipulate the DOM based on the JSON result
      if (data.registered) {
        showStatus("✅ You are already registered for this programme.", "info");
        if (submitBtn) submitBtn.disabled = true;
      } else {
        clearStatus();
        if (submitBtn) submitBtn.disabled = false;
      }
    } catch (err) {
      console.warn("Interest check failed:", err.message);
      clearStatus();
    }
  }

  function showStatus(message, type) {
    let el = document.getElementById("interest-status");
    if (!el) {
      el = document.createElement("p");
      el.id = "interest-status";
      emailInput.insertAdjacentElement("afterend", el);
    }
    el.textContent = message;
    el.className   = `alert alert-${type}`;
    el.setAttribute("aria-live", "polite");
  }

  function clearStatus() {
    const el = document.getElementById("interest-status");
    if (el) el.remove();
    if (submitBtn) submitBtn.disabled = false;
  }
}

// ---- Auto-submit select filters (admin tables) ----
function initAutoSubmitSelects() {
  document.querySelectorAll("[data-autosubmit]").forEach(select => {
    select.addEventListener("change", () => select.closest("form").submit());
  });
}

// ---- Simple email validation (client-side only) ----
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}