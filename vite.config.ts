import react from "@vitejs/plugin-react";
import { defineConfig, type ProxyOptions } from "vite";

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
  plugins: [react()],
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
