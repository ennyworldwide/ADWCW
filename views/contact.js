import { layout } from "./layout.js";
import { escapeHtml } from "../middleware/security.js";

export function contactPage(flash = null) {
  const flashHtml = flash
    ? `<div class="alert alert-${flash.type}" role="alert" aria-live="polite">${escapeHtml(flash.message)}</div>`
    : "";

  const content = `
    <section class="page-hero" aria-labelledby="contact-heading">
      <div class="container">
        <h1 id="contact-heading">Contact Us</h1>
        <p>Have a question? Our admissions team is here to help.</p>
      </div>
    </section>

    <section class="contact-section" aria-label="Contact information and form">
      <div class="container contact-grid">

        <!-- Contact Info -->
        <div class="contact-info">
          <h2>Get in Touch</h2>
          <p>Whether you want to know more about a specific programme, have a question about
             the application process, or need accessibility support — we're happy to help.</p>

          <ul class="contact-details" role="list">
            <li>
              <span class="contact-icon" aria-hidden="true">📍</span>
              <div>
                <strong>Address</strong>
                <address>The Gateway, Leicester, LE1 9BH, United Kingdom</address>
              </div>
            </li>
            <li>
              <span class="contact-icon" aria-hidden="true">📞</span>
              <div>
                <strong>Phone</strong>
                <a href="tel:+441162551551">+44 (0)116 255 1551</a>
              </div>
            </li>
            <li>
              <span class="contact-icon" aria-hidden="true">✉️</span>
              <div>
                <strong>Email</strong>
                <a href="mailto:admissions@coursehub.ac.uk">admissions@coursehub.ac.uk</a>
              </div>
            </li>
            <li>
              <span class="contact-icon" aria-hidden="true">🕐</span>
              <div>
                <strong>Office Hours</strong>
                <p>Monday – Friday, 9:00 AM – 5:00 PM</p>
              </div>
            </li>
          </ul>
        </div>

        <!-- Contact Form -->
        <div class="contact-form-wrap">
          <h2>Send Us a Message</h2>
          ${flashHtml}
          <form action="/contact" method="POST" class="contact-form" novalidate>
            <div class="form-row">
              <div class="form-group">
                <label for="contact-first-name">First Name <span aria-hidden="true">*</span></label>
                <input id="contact-first-name" name="first_name" type="text" required
                       autocomplete="given-name" placeholder="Jane" />
              </div>
              <div class="form-group">
                <label for="contact-last-name">Last Name <span aria-hidden="true">*</span></label>
                <input id="contact-last-name" name="last_name" type="text" required
                       autocomplete="family-name" placeholder="Smith" />
              </div>
            </div>
            <div class="form-group">
              <label for="contact-email">Email Address <span aria-hidden="true">*</span></label>
              <input id="contact-email" name="email" type="email" required
                     autocomplete="email" placeholder="jane@example.com" />
            </div>
            <div class="form-group">
              <label for="contact-subject">Subject <span aria-hidden="true">*</span></label>
              <select id="contact-subject" name="subject" required>
                <option value="">Select a topic…</option>
                <option value="Programme Enquiry">Programme Enquiry</option>
                <option value="Application Support">Application Support</option>
                <option value="Open Day">Open Day</option>
                <option value="Accessibility Support">Accessibility Support</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div class="form-group">
              <label for="contact-message">Message <span aria-hidden="true">*</span></label>
              <textarea id="contact-message" name="message" required rows="5"
                        placeholder="Type your message here…"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Send Message</button>
          </form>
        </div>

      </div>
    </section>
  `;

  return layout("Contact", content);
}