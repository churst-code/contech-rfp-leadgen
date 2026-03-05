/**
 * Vite config for GitHub Pages deployment.
 * Used by the GitHub Actions workflow (deploy.yml).
 *
 * Key difference from the default config:
 * - `base` is set to the repository name so all asset paths resolve correctly
 *   on GitHub Pages (e.g. https://<user>.github.io/<repo>/).
 *   Update REPO_NAME below to match your GitHub repository name.
 */

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

// ⚠️  Update this to match your GitHub repository name exactly.
// e.g. if the repo URL is https://github.com/acme/contech-rfp-leadgen
// then REPO_NAME should be "contech-rfp-leadgen"
const REPO_NAME = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "contech-rfp-leadgen";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: `/${REPO_NAME}/`,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
});
