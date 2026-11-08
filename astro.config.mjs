import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Set SITE_URL in the deployment environment when a public domain is assigned.
// Static generation stays independent of a server-side runtime.
const siteUrl = process.env.SITE_URL?.replace(/\/+$/, "");

export default defineConfig({
  output: "static",
  ...(siteUrl ? { site: siteUrl } : {}),
  vite: {
    plugins: [tailwindcss()],
  },
});
