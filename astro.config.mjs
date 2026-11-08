import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Static-first by design: no server adapter or database is required for V1.
export default defineConfig({
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
});
