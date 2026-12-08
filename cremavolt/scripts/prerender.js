/**
 * Build step 3/3: renders every route to static HTML (dist/<route>/index.html) so Google,
 * AdsBot and visitors get the full page before JavaScript runs (faster paint, better
 * landing-page experience). The client then hydrates it (src/main.jsx).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { headTags } from "./seo.js";
import { launchIssues } from "./launch-check.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const data = JSON.parse(fs.readFileSync(path.join(root, "src/data/product.json"), "utf8"));

const entry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f));
const { render, routes, resolveRoute } = await import(pathToFileURL(path.join(ssrDir, entry)).href);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
if (!template.includes("<!--SEO-->") || !template.includes("<!--app-->")) {
  throw new Error("dist/index.html is missing the <!--SEO--> or <!--app--> markers");
}

for (const route of routes) {
  const html = template
    .replace("<!--SEO-->", headTags(data, resolveRoute(route)))
    .replace("<!--app-->", render(route));
  const file = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`  prerendered ${route.padEnd(20)} → ${path.relative(root, file)}`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });

const issues = launchIssues(data);
if (issues.length) {
  console.warn(`\n⚠ ${issues.length} launch item(s) still open in product.json — run "npm run check:launch" for the list.`);
}
