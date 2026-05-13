import bcrypt               from "npm:bcryptjs";
import { User }             from "../models/user.js";
import { Session }          from "../models/session.js";
import { Programme }        from "../models/programme.js";
import { Module }           from "../models/module.js";
import { Staff }            from "../models/staff.js";
import { Interest }         from "../models/interest.js";
import { loginPage }        from "../views/admin/login.js";
import { dashboardPage }    from "../views/admin/dashboard.js";
import { adminProgrammesPage, programmeFormPage } from "../views/admin/programmes.js";
import { adminStaffPage, staffFormPage } from "../views/admin/staff.js";
import { adminModulesPage, moduleFormPage } from "../views/admin/modules.js";
import { studentsPage }     from "../views/admin/students.js";
import { sanitiseText, isNonEmpty } from "../middleware/security.js";

export const adminController = {

  // ---- Auth ----

  loginGet(ctx) {
    if (ctx.state.user) { ctx.response.redirect("/admin"); return; }
    ctx.response.body = loginPage();
    ctx.response.type = "text/html";
  },

  async loginPost(ctx) {
    const body     = await ctx.request.body.formData();
    const username = sanitiseText(body.get("username") || "");
    const password = sanitiseText(body.get("password") || "");

    const user = User.getByUsername(username);
    if (!user) {
      ctx.response.body = loginPage("Invalid username or password.");
      ctx.response.type = "text/html";
      return;
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      ctx.response.body = loginPage("Invalid username or password.");
      ctx.response.type = "text/html";
      return;
    }

    const sessionId = Session.create(user.id);
    await ctx.cookies.set("session_id", sessionId, {
      httpOnly: true,
      sameSite: "Lax",
      maxAge: 24 * 60 * 60,
    });
    ctx.response.redirect("/admin");
  },

  async logout(ctx) {
    const sessionId = await ctx.cookies.get("session_id");
    if (sessionId) {
      Session.delete(sessionId);
      await ctx.cookies.delete("session_id");
    }
    ctx.response.redirect("/admin/login");
  },

  // ---- Dashboard ----

  dashboard(ctx) {
    const programmes = Programme.getAll();
    const modules    = Module.getAll();
    const interests  = Interest.getAll();
    const stats = {
      programmes:  programmes.length,
      published:   programmes.filter(p => p.published).length,
      modules:     modules.length,
      interests:   interests.length,
      byProgramme: Interest.countByProgramme(),
    };
    ctx.response.body = dashboardPage(ctx.state.user, stats);
    ctx.response.type = "text/html";
  },

  // ---- Programmes ----

  programmesIndex(ctx) {
    const programmes = Programme.getAll();
    ctx.response.body = adminProgrammesPage(ctx.state.user, programmes);
    ctx.response.type = "text/html";
  },

  programmeNew(ctx) {
    const staff = Staff.getAll();
    ctx.response.body = programmeFormPage(ctx.state.user, staff);
    ctx.response.type = "text/html";
  },

  async programmeCreate(ctx) {
    const body  = await ctx.request.body.formData();
    const data  = extractProgrammeData(body);
    const errors = validateProgramme(data);

    if (Programme.slugExists(data.slug)) errors.push("That URL slug is already in use.");

    if (errors.length) {
      const staff = Staff.getAll();
      ctx.response.body = programmeFormPage(ctx.state.user, staff, null, errors);
      ctx.response.type = "text/html";
      return;
    }

    Programme.create(data);
    ctx.response.redirect("/admin/programmes");
  },

  programmeEdit(ctx) {
    const id   = parseInt(ctx.params.id, 10);
    const prog = Programme.getById(id);
    if (!prog) { ctx.response.status = 404; ctx.response.body = "Not found"; return; }
    const staff = Staff.getAll();
    ctx.response.body = programmeFormPage(ctx.state.user, staff, prog);
    ctx.response.type = "text/html";
  },

  async programmeUpdate(ctx) {
    const id   = parseInt(ctx.params.id, 10);
    const prog = Programme.getById(id);
    if (!prog) { ctx.response.status = 404; ctx.response.body = "Not found"; return; }

    const body   = await ctx.request.body.formData();
    const data   = extractProgrammeData(body);
    const errors = validateProgramme(data);

    if (Programme.slugExists(data.slug, id)) errors.push("That URL slug is already in use.");

    if (errors.length) {
      const staff = Staff.getAll();
      ctx.response.body = programmeFormPage(ctx.state.user, staff, { ...prog, ...data }, errors);
      ctx.response.type = "text/html";
      return;
    }

    Programme.update(id, data);
    ctx.response.redirect("/admin/programmes");
  },

  async programmeToggle(ctx) {
    const id = parseInt(ctx.params.id, 10);
    Programme.togglePublished(id);
    ctx.response.redirect("/admin/programmes");
  },

  async programmeDelete(ctx) {
    const id = parseInt(ctx.params.id, 10);
    Programme.delete(id);
    ctx.response.redirect("/admin/programmes");
  },

  // ---- Students ----

  studentsIndex(ctx) {
    const params      = ctx.request.url.searchParams;
    const programmeId = params.get("programme_id") ? parseInt(params.get("programme_id"), 10) : null;
    const registrations = programmeId ? Interest.getByProgramme(programmeId) : Interest.getAll();
    const programmes  = Programme.getAll();
    ctx.response.body = studentsPage(ctx.state.user, registrations, programmes, programmeId);
    ctx.response.type = "text/html";
  },

  async studentDelete(ctx) {
    const id = parseInt(ctx.params.id, 10);
    Interest.delete(id);
    ctx.response.redirect("/admin/students");
  },

  studentsExport(ctx) {
    const params      = ctx.request.url.searchParams;
    const programmeId = params.get("programme_id") ? parseInt(params.get("programme_id"), 10) : null;
    const rows        = programmeId ? Interest.getByProgramme(programmeId) : Interest.getAll();

    const csv = [
      ["First Name", "Last Name", "Email", "Programme", "Registered At"].join(","),
      ...rows.map(r => [
        `"${r.first_name}"`, `"${r.last_name}"`, `"${r.email}"`,
        `"${r.programme_title}"`, `"${r.registered_at}"`,
      ].join(","))
    ].join("\n");

    ctx.response.headers.set("Content-Disposition", `attachment; filename="mailing-list.csv"`);
    ctx.response.body = csv;
    ctx.response.type = "text/csv";
  },

  // ---- Staff ----

  staffIndex(ctx) {
    const staffList = Staff.getAll();
    ctx.response.body = adminStaffPage(ctx.state.user, staffList);
    ctx.response.type = "text/html";
  },

  staffNew(ctx) {
    ctx.response.body = staffFormPage(ctx.state.user);
    ctx.response.type = "text/html";
  },

  async staffCreate(ctx) {
    const body = await ctx.request.body.formData();
    const data = extractStaffData(body);
    const errors = validateStaff(data);
    if (errors.length) {
      ctx.response.body = staffFormPage(ctx.state.user, null, errors);
      ctx.response.type = "text/html";
      return;
    }
    Staff.create(data);
    ctx.response.redirect("/admin/staff");
  },

  staffEdit(ctx) {
    const id = parseInt(ctx.params.id, 10);
    const staff = Staff.getById(id);
    if (!staff) { ctx.response.status = 404; ctx.response.body = "Not found"; return; }
    ctx.response.body = staffFormPage(ctx.state.user, staff);
    ctx.response.type = "text/html";
  },

  async staffUpdate(ctx) {
    const id = parseInt(ctx.params.id, 10);
    const staff = Staff.getById(id);
    if (!staff) { ctx.response.status = 404; ctx.response.body = "Not found"; return; }
    const body = await ctx.request.body.formData();
    const data = extractStaffData(body);
    const errors = validateStaff(data);
    if (errors.length) {
      ctx.response.body = staffFormPage(ctx.state.user, { ...staff, ...data }, errors);
      ctx.response.type = "text/html";
      return;
    }
    Staff.update(id, data);
    ctx.response.redirect("/admin/staff");
  },

  async staffDelete(ctx) {
    const id = parseInt(ctx.params.id, 10);
    Staff.delete(id);
    ctx.response.redirect("/admin/staff");
  },

  // ---- Modules ----

  modulesIndex(ctx) {
    const modules = Module.getAll();
    ctx.response.body = adminModulesPage(ctx.state.user, modules);
    ctx.response.type = "text/html";
  },

  moduleNew(ctx) {
    const staffList = Staff.getAll();
    ctx.response.body = moduleFormPage(ctx.state.user, staffList);
    ctx.response.type = "text/html";
  },

  async moduleCreate(ctx) {
    const body = await ctx.request.body.formData();
    const data = extractModuleData(body);
    const errors = validateModule(data);
    if (Module.codeExists(data.code)) errors.push("That module code is already in use.");
    if (errors.length) {
      const staffList = Staff.getAll();
      ctx.response.body = moduleFormPage(ctx.state.user, staffList, null, errors);
      ctx.response.type = "text/html";
      return;
    }
    Module.create(data);
    ctx.response.redirect("/admin/modules");
  },

  moduleEdit(ctx) {
    const id = parseInt(ctx.params.id, 10);
    const module = Module.getById(id);
    if (!module) { ctx.response.status = 404; ctx.response.body = "Not found"; return; }
    const staffList = Staff.getAll();
    ctx.response.body = moduleFormPage(ctx.state.user, staffList, module);
    ctx.response.type = "text/html";
  },

  async moduleUpdate(ctx) {
    const id = parseInt(ctx.params.id, 10);
    const module = Module.getById(id);
    if (!module) { ctx.response.status = 404; ctx.response.body = "Not found"; return; }
    const body = await ctx.request.body.formData();
    const data = extractModuleData(body);
    const errors = validateModule(data);
    if (Module.codeExists(data.code, id)) errors.push("That module code is already in use.");
    if (errors.length) {
      const staffList = Staff.getAll();
      ctx.response.body = moduleFormPage(ctx.state.user, staffList, { ...module, ...data }, errors);
      ctx.response.type = "text/html";
      return;
    }
    Module.update(id, data);
    ctx.response.redirect("/admin/modules");
  },

  async moduleDelete(ctx) {
    const id = parseInt(ctx.params.id, 10);
    Module.delete(id);
    ctx.response.redirect("/admin/modules");
  },
};

// ---- Helpers ----

function extractProgrammeData(body) {
  return {
    title:                sanitiseText(body.get("title")                || ""),
    slug:                 sanitiseText(body.get("slug")                 || ""),
    level:                sanitiseText(body.get("level")                || "Undergraduate"),
    description:          sanitiseText(body.get("description")          || ""),
    image_url:            sanitiseText(body.get("image_url")            || ""),
    duration_years:       parseInt(body.get("duration_years") || "3", 10),
    published:            body.get("published") === "1",
    programme_leader_id:  body.get("programme_leader_id") ? parseInt(body.get("programme_leader_id"), 10) : null,
  };
}

function validateProgramme(data) {
  const errors = [];
  if (!isNonEmpty(data.title))  errors.push("Title is required.");
  if (!isNonEmpty(data.slug))   errors.push("Slug is required.");
  if (!/^[a-z0-9-]+$/.test(data.slug)) errors.push("Slug may only contain lowercase letters, numbers, and hyphens.");
  if (!["Undergraduate", "Postgraduate"].includes(data.level)) errors.push("Level must be Undergraduate or Postgraduate.");
  if (isNaN(data.duration_years) || data.duration_years < 1) errors.push("Duration must be at least 1 year.");
  return errors;
}

function extractStaffData(body) {
  return {
    name:      sanitiseText(body.get("name")      || ""),
    email:     sanitiseText(body.get("email")     || ""),
    bio:       sanitiseText(body.get("bio")       || ""),
    image_url: sanitiseText(body.get("image_url") || ""),
  };
}

function validateStaff(data) {
  const errors = [];
  if (!isNonEmpty(data.name)) errors.push("Name is required.");
  return errors;
}

function extractModuleData(body) {
  return {
    title:            sanitiseText(body.get("title")            || ""),
    code:             sanitiseText(body.get("code")             || "").toUpperCase(),
    description:      sanitiseText(body.get("description")      || ""),
    image_url:        sanitiseText(body.get("image_url")        || ""),
    year_of_study:    parseInt(body.get("year_of_study") || "1", 10),
    credits:          parseInt(body.get("credits")       || "20", 10),
    module_leader_id: body.get("module_leader_id") ? parseInt(body.get("module_leader_id"), 10) : null,
  };
}

function validateModule(data) {
  const errors = [];
  if (!isNonEmpty(data.title)) errors.push("Title is required.");
  if (!isNonEmpty(data.code))  errors.push("Module code is required.");
  if (isNaN(data.year_of_study) || data.year_of_study < 1) errors.push("Year of study must be at least 1.");
  return errors;
}