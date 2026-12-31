import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

// Builds the public platform showcase to dist/platform, served at /platform/
// by the demo Worker. The showcase imports the real platform pages and theme
// from src/: the Pyxis landing and Wild Workers pages, the Starwood workspace
// pages and the Wild Worker guides.
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "..");

export default defineConfig({
  root: here,
  base: "/platform/",
  plugins: [react(), tailwindcss()],
  resolve: {
    // The showcase entry sits inside demo/ while it imports platform source
    // from src/. Dedupe keeps one React and one router in the bundle.
    alias: [
      // The public demo has no Convex backend: use a signed-out session stub.
      {
        find: /^@\/hooks\/use-auth$/,
        replacement: path.join(here, "use-auth-stub.ts"),
      },
      // The real landing form writes to Convex. The demo form posts to the
      // demo Worker's /api/demo-request endpoint instead.
      {
        find: /^\.\/DemoRequestForm$/,
        replacement: path.join(here, "landing-demo-form.tsx"),
      },
      {
        find: /^@\/(.*)$/,
        replacement: path.join(repo, "src/$1"),
      },
      // The showcase bundles only the public guide copy, never internal console
      // guides from the signed-in platform.
      {
        find: /^(?:\.\.\/)+(?:src\/)?data\/starwoodGuides$/,
        replacement: path.join(repo, "src/data/starwoodGuidesPublic.ts"),
      },
    ],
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
