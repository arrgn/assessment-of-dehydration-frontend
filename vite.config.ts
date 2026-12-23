import react from "@vitejs/plugin-react";
import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin, type ProxyOptions } from "vite";

const REPO_NAME = "assessment-of-dehydration-frontend";

/** GitHub Pages отдаёт 404 для неизвестных путей, поэтому копируем index.html. */
function spaFallback(): Plugin {
  let outDir = "dist";

  return {
    name: "spa-fallback",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      copyFileSync(resolve(outDir, "index.html"), resolve(outDir, "404.html"));
    },
  };
}

const proxy: Record<string, ProxyOptions> = {
  "/api": {
    target: "http://localhost:8080",
    changeOrigin: true,
  },
  "^/media/": {
    target: "http://localhost:9000",
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/media/, ""),
  },
};

export default defineConfig({
  base: `/${REPO_NAME}/`,
  plugins: [react(), spaFallback()],
  server: {
    port: 3000,
    strictPort: true,
    proxy,
  },
  preview: {
    port: 3000,
    strictPort: true,
    proxy,
  },
});
