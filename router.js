import { Router } from "jsr:@oak/oak";
import { publicController }   from "./controllers/publicController.js";
import { interestController } from "./controllers/interestController.js";
import { adminController }    from "./controllers/adminController.js";
import { requireAuth }        from "./middleware/auth.js";

const router = new Router();

// ---- Public routes ----
router.get("/",                       publicController.home);
router.get("/programmes",             publicController.programmes);
router.get("/programmes/:slug",       publicController.programme);
router.get("/about",                  publicController.about);
router.get("/contact",                publicController.contactGet);
router.post("/contact",               publicController.contactPost);

// ---- Interest registration routes ----
router.post("/interest/register",     interestController.register);
router.post("/interest/withdraw",     interestController.withdraw);
router.get("/interest/check",         interestController.checkJson);   // JSON API

// ---- Admin auth routes ----
router.get("/admin/login",            adminController.loginGet);
router.post("/admin/login",           adminController.loginPost);
router.get("/admin/logout",           adminController.logout);

// ---- Admin protected routes ----
router.get("/admin",                  requireAuth, adminController.dashboard);

// Programmes CRUD
router.get("/admin/programmes",             requireAuth, adminController.programmesIndex);
router.get("/admin/programmes/new",         requireAuth, adminController.programmeNew);
router.post("/admin/programmes",            requireAuth, adminController.programmeCreate);
router.get("/admin/programmes/:id/edit",    requireAuth, adminController.programmeEdit);
router.post("/admin/programmes/:id",        requireAuth, adminController.programmeUpdate);
router.post("/admin/programmes/:id/toggle", requireAuth, adminController.programmeToggle);
router.post("/admin/programmes/:id/delete", requireAuth, adminController.programmeDelete);

// Students / interest management
router.get("/admin/students",               requireAuth, adminController.studentsIndex);
router.post("/admin/students/:id/delete",   requireAuth, adminController.studentDelete);
router.get("/admin/students/export",        requireAuth, adminController.studentsExport);

// Staff CRUD
router.get("/admin/staff",                requireAuth, adminController.staffIndex);
router.get("/admin/staff/new",            requireAuth, adminController.staffNew);
router.post("/admin/staff",               requireAuth, adminController.staffCreate);
router.get("/admin/staff/:id/edit",       requireAuth, adminController.staffEdit);
router.post("/admin/staff/:id",           requireAuth, adminController.staffUpdate);
router.post("/admin/staff/:id/delete",    requireAuth, adminController.staffDelete);

// Modules CRUD
router.get("/admin/modules",              requireAuth, adminController.modulesIndex);
router.get("/admin/modules/new",          requireAuth, adminController.moduleNew);
router.post("/admin/modules",             requireAuth, adminController.moduleCreate);
router.get("/admin/modules/:id/edit",     requireAuth, adminController.moduleEdit);
router.post("/admin/modules/:id",         requireAuth, adminController.moduleUpdate);
router.post("/admin/modules/:id/delete",  requireAuth, adminController.moduleDelete);

export default router;