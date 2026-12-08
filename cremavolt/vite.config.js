import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { headTags } from "./scripts/seo.js";
import { resolveRoute } from "./src/routes.js";

const DATA = path.resolve(__dirname, "src/data/product.json");

/**
 * Dev server: injects the SEO <head> (title, meta, canonical, Open Graph, Twitter, JSON-LD) for the
 * requested route. Production: the <!--SEO--> marker is kept and filled per route by
 * scripts/prerender.js, which also writes the prerendered page HTML.
 */
function seoFromProductJson() {
  return {
    name: "cremavolt-seo",
    apply: "serve",
    transformIndexHtml(html, ctx) {
      const d = JSON.parse(fs.readFileSync(DATA, "utf8"));
      return html.replace("<!--SEO-->", headTags(d, resolveRoute(ctx.originalUrl?.split("?")[0] || "/")));
    },
    handleHotUpdate({ file, server }) {
      if (file === DATA) server.ws.send({ type: "full-reload" });
    },
  };
}

/** `vite preview`: serve /car → dist/car/index.html like Vercel/Netlify do. */
function prerenderedRoutesInPreview() {
  return {
    name: "cremavolt-preview-routes",
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const [p, q] = req.url.split("?");
        const file = path.resolve(__dirname, "dist", p.replace(/^\/|\/$/g, ""), "index.html");
        if (p !== "/" && !path.extname(p) && fs.existsSync(file)) req.url = `${p.replace(/\/$/, "")}/index.html${q ? `?${q}` : ""}`;
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFromProductJson(), prerenderedRoutesInPreview()],
  server: { allowedHosts: true },
  build: { target: "es2019", cssCodeSplit: false },
});
