import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Runs the Vercel functions in api/ inside `npm run dev`, so local dev
// matches production without the Vercel CLI.
const ROUTES = ["posts", "post"];

const apiRoutes = () => ({
  name: "api-routes",
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (!req.url.startsWith("/api/")) return next();
      const name = req.url.match(/^\/api\/([a-z-]+)(?:\?|$)/)?.[1];
      // Anything else under /api (e.g. _sanity.js source) is not a route.
      if (!ROUTES.includes(name)) {
        res.statusCode = 404;
        return res.end();
      }
      try {
        const mod = await server.ssrLoadModule(`/api/${name}.js`);
        await mod.default(req, res);
      } catch (err) {
        next(err);
      }
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Expose server-only vars (no VITE_ prefix) to the dev API handlers.
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
  return { plugins: [react(), apiRoutes()] };
});
