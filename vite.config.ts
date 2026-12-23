import react from "@vitejs/plugin-react";
import { copyFileSync, existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin, type ProxyOptions } from "vite";
import { VitePWA } from "vite-plugin-pwa";

const REPO_NAME = "assessment-of-dehydration-frontend";
const BASE_PATH = `/${REPO_NAME}/`;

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

const certPath = (name: string) =>
  fileURLToPath(new URL(`./${name}`, import.meta.url));
const keyPath = certPath("cert.key");
const certPathValue = certPath("cert.crt");
const httpsConfig =
  existsSync(keyPath) && existsSync(certPathValue)
    ? { key: readFileSync(keyPath), cert: readFileSync(certPathValue) }
    : undefined;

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
  base: BASE_PATH,
  plugins: [
    react(),
    spaFallback(),
    VitePWA({
      registerType: "autoUpdate",
      devOptions: {
        enabled: true,
      },
      manifest: {
        name: "Оценка обезвоживания",
        short_name: "Обезвоживание",
        description: "Просмотр признаков обезвоживания",
        lang: "ru",
        start_url: BASE_PATH,
        scope: BASE_PATH,
        display: "standalone",
        background_color: "#d9d9d9",
        theme_color: "#1ca7d2",
        orientation: "portrait-primary",
        icons: [
          {
            src: `${BASE_PATH}logo192.png`,
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: `${BASE_PATH}logo512.png`,
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: `${BASE_PATH}logo512.png`,
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,svg,ico}"],
        navigateFallback: `${BASE_PATH}index.html`,
      },
    }),
  ],
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    https: httpsConfig,
    proxy,
  },
  preview: {
    host: true,
    port: 3000,
    strictPort: true,
    https: httpsConfig,
    proxy,
  },
});
