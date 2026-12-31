import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

// Builds the Starwood platform showcase to dist/platform, served at /platform/
// by the demo Worker. The showcase imports the Starwood components and theme
// copied into src/ so the standalone demo and the platform share one look.
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "..");

export default defineConfig({
  root: here,
  base: "/platform/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.join(repo, "src") },
    // The showcase entry imports demo source from src/. Dedupe keeps one
    // React and one router in the bundle.
    dedupe: [
      "react",
      "react/jsx-runtime",
      "react-dom",
      "react-dom/client",
      "react-router",
      "lucide-react",
    ],
  },
  build: {
    outDir: path.join(repo, "dist/platform"),
    emptyOutDir: true,
    target: "esnext",
    minify: "esbuild",
    sourcemap: false,
  },
});
