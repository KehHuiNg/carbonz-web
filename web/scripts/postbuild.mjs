// GitHub Pages serves static files only. Copy the SPA shell to each route
// folder so deep links load, and to 404.html for anything else.
import { copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "docs");
const routes = readdirSync(join(dirname(fileURLToPath(import.meta.url)), "..", "src", "routes"))
  .filter((f) => f.endsWith(".tsx") && !f.startsWith("__") && f !== "index.tsx")
  .map((f) => f.replace(/\.tsx$/, ""));

const shell = join(out, "index.html");
copyFileSync(shell, join(out, "404.html"));
for (const route of routes) {
  mkdirSync(join(out, route), { recursive: true });
  copyFileSync(shell, join(out, route, "index.html"));
}
console.log(`postbuild: 404.html + ${routes.length} route shells (${routes.join(", ")})`);

import { writeFileSync } from "node:fs";
const urls = ["", ...routes].map((r) => `  <url><loc>https://www.carbon-z.app/${r ? r + "/" : ""}</loc></url>`).join("\n");
writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

// Pages taken down on 29 December 2026. Old links lead home instead of to a 404.
for (const gone of ["business", "developers", "pricing"]) {
  mkdirSync(join(out, gone), { recursive: true });
  writeFileSync(join(out, gone, "index.html"), `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>CarbonZ</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=/"></head><body><p>This page has moved. <a href="/">Go to the CarbonZ homepage</a>.</p></body></html>\n`);
}
