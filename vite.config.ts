import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages project-site path. Update if a custom domain is configured.
  base: "/punyalan-uk-mini-erp/",
  plugins: [react(), tailwindcss()],
});