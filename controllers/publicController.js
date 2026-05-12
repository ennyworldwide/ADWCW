import { Programme } from "../models/programme.js";
import { homePage }       from "../views/home.js";
import { programmesPage } from "../views/programmes.js";
import { programmePage }  from "../views/programme.js";
import { aboutPage }      from "../views/about.js";
import { contactPage }    from "../views/contact.js";
import { sanitiseText, isValidEmail, isNonEmpty } from "../middleware/security.js";

export const publicController = {

  async home(ctx) {
    const programmes = Programme.getAll(true);
    ctx.response.body    = homePage(programmes);
    ctx.response.type    = "text/html";
  },

  async programmes(ctx) {
    const params  = ctx.request.url.searchParams;
    const query   = sanitiseText(params.get("q") || "");
    const level   = sanitiseText(params.get("level") || "");

    let programmes;
    if (query) {
      programmes = Programme.search(query, level || null);
    } else if (level) {
      programmes = Programme.filterByLevel(level);
    } else {
      programmes = Programme.getAll(true);
    }

    ctx.response.body = programmesPage(programmes, query, level);
    ctx.response.type = "text/html";
  },

  async programme(ctx) {
    const slug = sanitiseText(ctx.params.slug);
    const prog = Programme.getBySlug(slug);

    if (!prog || !prog.published) {
      ctx.response.status = 404;
      ctx.response.body   = "<h1>Programme not found</h1>";
      return;
    }

    const modules = Programme.getModules(prog.id);
    ctx.response.body = programmePage(prog, modules);
    ctx.response.type = "text/html";
  },

  async about(ctx) {
    ctx.response.body = aboutPage();
    ctx.response.type = "text/html";
  },

  async contactGet(ctx) {
    ctx.response.body = contactPage();
    ctx.response.type = "text/html";
  },

  async contactPost(ctx) {
    const body = await ctx.request.body.formData();
    const firstName = sanitiseText(body.get("first_name") || "");
    const lastName  = sanitiseText(body.get("last_name")  || "");
    const email     = sanitiseText(body.get("email")      || "");
    const subject   = sanitiseText(body.get("subject")    || "");
    const message   = sanitiseText(body.get("message")    || "");

    const errors = [];
    if (!isNonEmpty(firstName)) errors.push("First name is required.");
    if (!isNonEmpty(lastName))  errors.push("Last name is required.");
    if (!isValidEmail(email))   errors.push("A valid email address is required.");
    if (!isNonEmpty(subject))   errors.push("Please select a subject.");
    if (!isNonEmpty(message))   errors.push("Message is required.");

    if (errors.length) {
      ctx.response.body = contactPage({ type: "error", message: errors.join(" ") });
      ctx.response.type = "text/html";
      return;
    }

    // In a real application we would send an email here.
    // For the purposes of this coursework we just show a success message.
    ctx.response.body = contactPage({ type: "success", message: "Thank you! Your message has been received. We'll be in touch shortly." });
    ctx.response.type = "text/html";
  },
};