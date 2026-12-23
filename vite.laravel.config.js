import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import laravel from "laravel-vite-plugin";
import tailwindcss from "@tailwindcss/vite";

// Build khusus Laravel + Inertia. Build statis GitHub Pages tetap memakai vite.config.js.
export default defineConfig({
  plugins: [
    laravel({
      input: ["resources/css/app.css", "resources/js/app.js", "resources/js/inertia.jsx"],
      publicDirectory: "laravel-public",
    }),
    react(),
    tailwindcss(),
  ],
});
