import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/Web/", // GitHub project pages: username.github.io/Web/
  plugins: [react(), tailwindcss()],
  build: {
    sourcemap: true, // referenced via sourceMappingURL (repo is public; no secrets)
  },
  server: {
    host: true, // expose on 0.0.0.0 for the preview environment
    allowedHosts: true, // allow the sandbox preview host
  },
});
