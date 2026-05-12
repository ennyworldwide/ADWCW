import { Application } from "jsr:@oak/oak";
import router               from "./router.js";
import { securityHeaders }  from "./middleware/security.js";
import { sessionMiddleware } from "./middleware/auth.js";

const app  = new Application();
const PORT = 8000;

// Global error handler
app.use(async (ctx, next) => {
  try {
    await next();
  } catch (err) {
    console.error("Unhandled error:", err);
    ctx.response.status = 500;
    ctx.response.body   = `
      <!DOCTYPE html><html lang="en"><head><title>Error</title></head>
      <body><h1>Something went wrong</h1><p>Please try again later.</p></body>
      </html>`;
    ctx.response.type = "text/html";
  }
});

// Security headers
app.use(securityHeaders);

// Session middleware (runs on every request)
app.use(sessionMiddleware);

// Static file serving
app.use(async (ctx, next) => {
  if (ctx.request.url.pathname.startsWith("/static/")) {
    try {
      await ctx.send({
        root:  Deno.cwd(),
        index: "index.html",
      });
    } catch {
      await next();
    }
  } else {
    await next();
  }
});

// Routes
app.use(router.routes());
app.use(router.allowedMethods());

// 404 handler
app.use((ctx) => {
  ctx.response.status = 404;
  ctx.response.type   = "text/html";
  ctx.response.body   = `
    <!DOCTYPE html><html lang="en">
    <head><title>Not Found</title><link rel="stylesheet" href="/static/style.css" /></head>
    <body>
      <div style="text-align:center;padding:4rem">
        <h1>404 – Page Not Found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <a href="/" class="btn btn-primary">Go Home</a>
      </div>
    </body></html>`;
});

console.log(`🚀 Course Hub running at http://localhost:${PORT}`);
await app.listen({ port: PORT });