// Builds web/preview into dist-preview. It never touches docs/, so nothing here is published.
import { cpSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const previewFiles: Plugin = {
  name: "preview-files",
  enforce: "pre",
  transform(code, id) {
    if (id.endsWith("/brand/Pattern.tsx")) return code.replaceAll('"/patterns/', '"./patterns/');
    // The site is light only, whatever theme the preview is opened in.
    if (id.endsWith("/src/styles.css")) return code.replaceAll('[data-theme="dark"]', '[data-theme="unused"]').replace('@source "../src";', '@source "../src"; @source "../preview";');
    return undefined;
  },
  closeBundle() { cpSync("public/patterns", "dist-preview/patterns", { recursive: true }); },
};

export default defineConfig({
  root: "preview",
  base: "./",
  publicDir: false,
  plugins: [previewFiles, react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: { outDir: "../dist-preview", emptyOutDir: true, assetsDir: "app" },
});
