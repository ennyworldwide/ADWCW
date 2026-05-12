import { Session } from "../models/session.js";

// Attach session user to ctx.state if a valid session cookie exists
export async function sessionMiddleware(ctx, next) {
  const cookies = ctx.cookies;
  const sessionId = await cookies.get("session_id");

  if (sessionId) {
    const session = Session.get(sessionId);
    if (session) {
      ctx.state.user = {
        id:       session.user_id,
        username: session.username,
        role:     session.role,
      };
    } else {
      // Clear stale/expired cookie
      await cookies.delete("session_id");
    }
  }

  await next();
}

// Protect routes: redirect to login if not authenticated
export async function requireAuth(ctx, next) {
  if (!ctx.state.user) {
    ctx.response.redirect("/admin/login");
    return;
  }
  await next();
}

// Protect routes: require admin role specifically
export async function requireAdmin(ctx, next) {
  if (!ctx.state.user || ctx.state.user.role !== "admin") {
    ctx.response.status = 403;
    ctx.response.body   = "Forbidden";
    return;
  }
  await next();
}