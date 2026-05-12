import { Interest }   from "../models/interest.js";
import { Programme }  from "../models/programme.js";
import { programmePage } from "../views/programme.js";
import { sanitiseText, isValidEmail, isNonEmpty } from "../middleware/security.js";

export const interestController = {

  async register(ctx) {
    const body        = await ctx.request.body.formData();
    const firstName   = sanitiseText(body.get("first_name")  || "");
    const lastName    = sanitiseText(body.get("last_name")   || "");
    const email       = sanitiseText(body.get("email")       || "").toLowerCase();
    const programmeId = parseInt(sanitiseText(body.get("programme_id") || ""), 10);

    // Validate inputs
    const errors = [];
    if (!isNonEmpty(firstName))      errors.push("First name is required.");
    if (!isNonEmpty(lastName))       errors.push("Last name is required.");
    if (!isValidEmail(email))        errors.push("A valid email is required.");
    if (!programmeId || isNaN(programmeId)) errors.push("Invalid programme.");

    const prog = programmeId ? Programme.getById(programmeId) : null;
    if (!prog) errors.push("Programme not found.");

    if (errors.length) {
      const modules = prog ? Programme.getModules(programmeId) : [];
      ctx.response.body = programmePage(prog, modules, false, { type: "error", message: errors.join(" ") });
      ctx.response.type = "text/html";
      return;
    }

    const result = Interest.register({ first_name: firstName, last_name: lastName, email, programme_id: programmeId });
    const modules = Programme.getModules(programmeId);

    if (result.success) {
      ctx.response.body = programmePage(prog, modules, true, {
        type: "success",
        message: "You have successfully registered your interest. We'll keep you updated!",
      });
    } else if (result.error === "already_registered") {
      ctx.response.body = programmePage(prog, modules, true, {
        type: "info",
        message: "You are already registered for this programme.",
      });
    }

    ctx.response.type = "text/html";
  },

  async withdraw(ctx) {
    const body        = await ctx.request.body.formData();
    const email       = sanitiseText(body.get("email")       || "").toLowerCase();
    const programmeId = parseInt(sanitiseText(body.get("programme_id") || ""), 10);

    const prog = programmeId ? Programme.getById(programmeId) : null;
    const modules = prog ? Programme.getModules(programmeId) : [];

    if (!isValidEmail(email) || !prog) {
      ctx.response.body = programmePage(prog, modules, false, { type: "error", message: "Invalid request." });
      ctx.response.type = "text/html";
      return;
    }

    const removed = Interest.withdraw({ email, programme_id: programmeId });
    ctx.response.body = programmePage(prog, modules, false, {
      type: removed ? "success" : "info",
      message: removed
        ? "Your interest registration has been withdrawn."
        : "No registration was found for that email address.",
    });
    ctx.response.type = "text/html";
  },

  // JSON endpoint for async interest check
  async checkJson(ctx) {
    const params      = ctx.request.url.searchParams;
    const email       = sanitiseText(params.get("email")        || "").toLowerCase();
    const programmeId = parseInt(sanitiseText(params.get("programme_id") || ""), 10);

    if (!isValidEmail(email) || !programmeId) {
      ctx.response.body   = JSON.stringify({ registered: false });
      ctx.response.type   = "application/json";
      return;
    }

    const registered = Interest.checkRegistered(email, programmeId);
    ctx.response.body    = JSON.stringify({ registered });
    ctx.response.type    = "application/json";
  },
};